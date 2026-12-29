import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// cy — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const cy = defineLocale({
  common: {
    apply: 'Cymhwyso',
    back: 'Yn ôl',
    save: 'Cadw',
    saving: "Wrthi'n cadw…",
    cancel: 'Canslo',
    change: 'Newid',
    choose: 'Dewis',
    clear: 'Clirio',
    close: 'Cau',
    collapse: 'Cwympo',
    confirm: 'Cadarnhau',
    connect: 'Cysylltu',
    connecting: 'Yn cysylltu',
    continue: 'Parhau',
    copied: 'Copïwyd',
    copy: 'Copïo',
    copyFailed: 'Methodd copïo',
    delete: 'Dileu',
    docs: 'Dogfennau',
    done: 'Gorffen',
    error: 'Gwall',
    expand: 'Ehangu',
    failed: 'Methwyd',
    formatJson: 'Fformatio JSON',
    free: 'Am ddim',
    loading: 'Llwytho…',
    notSet: 'Heb ei osod',
    refresh: 'Adnewyddu',
    remove: 'Tynnu',
    replace: 'Amnewid',
    retry: 'Ailgeisio',
    run: 'Rhedeg',
    send: 'Anfon',
    set: 'Gosod',
    skip: 'Hepgor',
    update: 'Diweddaru',
    tryHint: term => `Ceisiwch “${term}”`,
    on: 'Ymlaen',
    off: 'I ffwrdd'
  },
  fileMenu: {
    revealFinder: 'Dangos yn Finder',
    revealExplorer: 'Dangos yn File Explorer',
    revealFileManager: "Agor y ffolder sy'n cynnwys",
    revealInSidebar: 'Dangos yn y goeden ffeiliau',
    copyPath: "Copïo'r llwybr",
    copyRelativePath: "Copïo'r llwybr cymharol",
    rename: 'Ailenwi…',
    delete: 'Dileu',
    renameTitle: 'Ailenwi',
    renameLabel: 'Enw newydd',
    deleteTitle: name => `Dileu ${name}?`,
    deleteBody: "Bydd yn cael ei symud i'r Bin — gallwch ei adfer oddi yno.",
    pathCopied: "Llwybr wedi'i gopïo"
  },
  boot: {
    ready: 'Mae OpenAmer Desktop yn barod',
    desktopBootFailedWithMessage: message => `Methyllodd boot desctop: ${message}`,
    steps: {
      connectingGateway: 'Yn cysylltu â phorth desktop byw',
      loadingSettings: 'Yn llwytho gosodiadau OpenAmer',
      loadingSessions: 'Yn llwytho sesiynau diweddar',
      startingDesktopConnection: 'Yn dechrau cysylltiad desktop',
      startingOpenAmerDesktop: 'Yn dechrau OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Mae proses cefndir OpenAmer wedi dod i ben.',
      backgroundExitedDuringStartup: 'Mae proses cefndir OpenAmer wedi dod i ben yn ystod y cychwyn.',
      backendStopped: 'Backend wedi stopio',
      desktopBootFailed: 'Methodd cychwyn y desktop',
      gatewayConnectionLost: "Cyswllt i'r porthwr wedi'i golli",
      gatewaySignInRequired: "Mae angen mewngofn i'r porthwr",
      ipcBridgeUnavailable: "Nid yw'r brys IPC ar gyfer y bwrdd ymgymorth ar gael."
    },
    failure: {
      title: 'Ni allodd OpenAmer ddechrau',
      description:
        "Ni ddeallodd y porthwr yn y cefndir. Ceisiwch un o'r camau adfer isod. Does dim yma yn dileu eich sgwrs neu osodiadau.",
      remoteTitle: "Mae angen mewngofn i'r porthwr pell",
      remoteDescription:
        "Mae eich sesiwn porthwr pell wedi'r hafodd. Mewngofnwch eto i ailddim cysyllu. Does dim yma yn dileu eich sgwrs neu osodiadau.",
      retry: 'Ceisiwch eto',
      repairInstall: "Trwsio'r gosodiad",
      useLocalGateway: "Defnyddio'r porthwr lleol",
      gatewaySettings: "Gosodiadau'r porthwr",
      back: 'Yn ôl',
      openLogs: 'Agor logiau',
      repairHint: "Mae trwsio'r gosodiad yn rhedi'r gosodwr ac yn gallu cymryd ychydig o funud ar bwrdd newydd.",
      remoteSignInHint: signInLabel =>
        `Yn dirnoddi'r sesiwn gwelyddor pellter wedi'i chadw, yna'n agor ${signInLabel}. Defnyddiwch gât lleol i newid i'r backend bundled.`,
      signOutAndSignIn: 'Allgofnodiad a mewngofn',
      remoteFailureHint:
        "Gwirioch adres URL y porthwr a'r mewngofn dan Gosodiadau'r porthwr, neu newid i'r porthwr lleol.",
      hideRecentLogs: 'Cuddio logiau diweddar',
      showRecentLogs: 'Dangos logiau diweddar',
      signedInTitle: 'Wedi mewngofn',
      signedInMessage: "Yn ailddim i'r porthwr pell…",
      signInIncompleteTitle: 'Mewngofn angh incomplete',
      signInIncompleteMessage: "Cloesodd ffenestr mewngofn cyn i'r dilysu orffen.",
      signInFailed: 'Mewngofn wedi methu',
      signInToRemoteGateway: "Mewngofn i'r porthwr pell",
      signInWithProvider: provider => `Mewnlogia gyda ${provider}`,
      identityProvider: 'eich darparwr enw'
    }
  },
  notifications: {
    region: 'Hysbysiadau',
    hide: 'Cuddio',
    show: 'Dangos',
    more: count => `${count} yn rhagor ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: "Clirio'r cyfan",
    dismiss: "Cau'r hysbysiad",
    details: 'Manylion',
    copyDetail: 'Copïo manylion',
    copyDetailFailed: 'Methwyd copïo manylion yr hysbysiad',
    backendOutOfDateTitle: "Mae'r backend yn hen",
    backendOutOfDateMessage:
      "Mae eich backend OpenAmer yn hynach na'r adeilad hwn o'r bwrdd ymgymorth ac efallai ni fydd yn gweithio'n gywir. Diweddariwch i'w cyd-drefnu.",
    installMethodUnsupportedTitle: 'dullt gosodiadau anghydngoriol',
    updateOpenAmer: 'Diweddariwch OpenAmer',
    updateReadyTitle: "Mae'r diweddariad yn barod",
    updateReadyMessage: count => `${count} newid newydd${count === 1 ? '' : 's'} ar gael.`,
    seeWhatsNew: 'Gweld beth sydd newydd',
    errors: {
      elevenLabsNeedsKey: 'Mae angen ELEVENLABS_API_KEY ar ElevenLabs STT.',
      elevenLabsRejectedKey: 'Gwrthododd ElevenLabs yr allwedd API (401).',
      gatewayAuthFailed: "Methodd dilysu'r porth — gwiriwch eich API_SERVER_KEY.",
      methodNotAllowed:
        'Gwrthododd ôl-weinydd y bwrdd gwaith y cais hwnnw (405 Dull Heb ei Ganiatáu). Ceisiwch ailgychwyn OpenAmer Desktop.',
      microphonePermission: 'Gwrthodwyd caniatâd meicroffon.',
      openaiRejectedApiKey: 'Gwrthododd OpenAI yr allwedd API.',
      openaiRejectedApiKeyWithStatus: status => `Gwrthododd OpenAI'r allwedd API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'Mae OpenAI TTS angen VOICE_TOOLS_OPENAI_KEY neu OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Ffurfweddwch llais-i-destun i ddefnyddio modd llais.',
      couldNotStartSession: 'Ni allwyd dechrau sesiwn llais',
      microphoneAccessDenied: 'Gwrthodwyd mynediad at y meicroffon.',
      microphoneConstraintsUnsupported: "Nid yw'r ddyfais hon yn cefnogi cyfyngiadau meicroffon.",
      microphoneFailed: 'Methodd y meicroffon',
      microphoneInUse: "Mae'r meicroffon eisoes yn cael ei ddefnyddio gan ap arall.",
      microphonePermissionDenied: 'Gwrthodwyd caniatâd meicroffon.',
      microphoneStartFailed: 'Ni allwyd dechrau recordio meicroffon.',
      microphoneUnsupported: "Nid yw'r amgylchedd rhedeg hwn yn cefnogi recordio meicroffon.",
      noMicrophone: 'Ni ddarganfuwyd meicroffon.',
      noSpeechDetected: 'Ni chanfuwyd lleferydd',
      playbackFailed: 'Methodd chwarae llais',
      recordingFailed: 'Methodd recordio llais',
      transcriptionFailed: 'Methodd trawsgrifio llais',
      transcriptionUnavailable: 'Nid yw trawsgrifio llais ar gael eto.',
      tryRecordingAgain: 'Ceisiwch recordio eto.',
      unavailable: 'Llaisn di-allu'
    },
    native: {
      approvalTitle: 'Angen cymeradwyedd',
      approveAction: 'Cymeradwy',
      rejectAction: 'Gwrthod',
      inputTitle: 'Angen mewnbwn',
      inputBody: 'Mae OpenAmer yn aros am eich ymateb.',
      turnDoneTitle: 'Mae OpenAmer wedi gorffen',
      turnDoneBody: "Mae'r ymateb yn barod.",
      turnErrorTitle: 'Methyllodd tro',
      backgroundDoneTitle: 'Mae tasg cefndir wedi gorffen',
      backgroundFailedTitle: 'Methyllodd tasg cefndir',
      creditsTitle: 'Credydau'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Mae rendro meddalwedd yn weithredol — canfuwyd arddangosfa bell (${reason}). Mae cyflymu GPU wedi'i analluogi i atal fflachio.`
  },
  billingBlock: {
    titleOpenamer: 'Dim credydau OpenAmer left',
    titleProvider: provider => `Dim credydau — ${provider}`,
    fallbackMessage: 'Mae eich cyfrif heb credydau. Ychwanegwch credydau i barhau.',
    openBilling: 'Agor bilio',
    addCredits: 'Ychwanegu credydau',
    dismiss: 'Dileu'
  },
  titlebar: {
    hideSidebar: 'Cuddio bar ochr',
    showSidebar: 'Dangos bar ochr',
    search: 'Chwilio',
    searchTitle: 'Chwilio am sesiynau, gwodloedd, a gweithredoedd',
    swapSidebarSides: 'Newid ochr bar ochr',
    swapSidebarSidesTitle: "Newid ochr y sesiynau a'r gwelyddor ffail",
    hideRightSidebar: 'Cuddio bar ochr dde',
    showRightSidebar: 'Dangos bar ochr dde',
    muteHaptics: 'Tystu haptigs',
    unmuteHaptics: 'Dad-tystu haptigs',
    openSettings: 'Agor gosodiadau',
    openStarmap: 'Agor graff graffcof memory',
    openKeybinds: "Rhagoriaethau'r allweddydd",
    layoutEditor: 'Golygydd cynllun',
    layoutEditorTitle: "Golygydd cynllun — cliciwch ⌘ i ailddechrynu'r cynllun",
    minimize: 'Lleiafnu',
    maximize: 'Gwneud yn fawr',
    closeWindow: 'Cau'
  },
  keybinds: {
    title: "Rhagoriaethau'r allweddydd",
    subtitle: open => `Cliciwch rhagoriaeth i'w ail-rhannu · mae ${open} yn agor y panel hwn eto.`,
    search: 'Chwilio byrthion…',
    rebind: 'Ailgysylltu',
    reset: "Ailosod i'r rhagosodedig",
    resetAll: 'Ailosod popeth',
    pressKey: 'Pwyswch allwedd…',
    set: 'Gosod',
    conflictWith: label => `Yn hefyd gysylltiedig â “${label}”`,
    categories: {
      composer: 'Cyfansoddwr',
      profiles: 'Proffiliau',
      session: 'Sesiwn',
      navigation: 'Llywio',
      view: 'Golwg'
    },
    actions: {
      'keybinds.openPanel': 'Agor llwybrau byr y bysellfwrdd',
      'nav.commandPalette': 'Agor palet gorchmynion',
      'nav.commandCenter': 'Agor canolfan gorchmynion',
      'nav.settings': 'Agor gosodiadau',
      'nav.profiles': 'Agor proffiliau',
      'nav.skills': 'Agor sgiliau',
      'nav.messaging': 'Agor negeseua',
      'nav.artifacts': 'Agor arteffactau',
      'nav.cron': "Agor swyddi wedi'u hamserlennu",
      'nav.agents': 'Agor asiantau',
      'session.new': 'Sesiwn newydd',
      'session.newTab': 'Tab sesiwn newydd',
      'session.newWindow': 'Ffenestr newydd',
      'session.next': 'Sesiwn nesaf',
      'session.prev': 'Sesiwn flaenorol',
      'session.slot.1': 'Newid i sesiwn ddiweddar 1',
      'session.slot.2': 'Newid i sesiwn ddiweddar 2',
      'session.slot.3': 'Newid i sesiwn ddiweddar 3',
      'session.slot.4': 'Newid i sesiwn ddiweddar 4',
      'session.slot.5': 'Newid i sesiwn ddiweddar 5',
      'session.slot.6': 'Newid i sesiwn ddiweddar 6',
      'session.slot.7': 'Newid i sesiwn ddiweddar 7',
      'session.slot.8': 'Newid i sesiwn ddiweddar 8',
      'session.slot.9': 'Newid i sesiwn ddiweddar 9',
      'session.focusSearch': 'Chwilio sesiynau',
      'session.togglePin': 'Pinio / dad-binio sesiwn gyfredol',
      'workspace.newWorktree': 'Coeden waith newydd',
      'composer.focus': "Ffocysu'r cyfansoddwr",
      'composer.modelPicker': 'Agor dewisydd model',
      'composer.voice': 'Dechrau / stopio sgwrs lais',
      'view.toggleSidebar': 'Toglo bar ochr sesiynau',
      'view.toggleRightSidebar': 'Toglo porwr ffeiliau',
      'view.toggleReview': 'Toglo paen adolygu',
      'view.showFiles': 'Dangos porwr ffeiliau',
      'view.showTerminal': 'Toglo terfynell',
      'view.newTerminal': 'Terfynell newydd',
      'view.nextTerminal': 'Terfynell nesaf',
      'view.prevTerminal': 'Terfynell flaenorol',
      'view.closeTerminal': 'Cau terfynell',
      'view.terminalSelection': "Anfon detholiad terfynell i'r cyfansoddwr",
      'view.closeTab': 'Cau tab',
      'view.reopenTab': "Ailagor tab wedi'i gau",
      'view.flipPanes': "Cyfnewid ochrau'r bar ochr",
      'appearance.toggleMode': 'Toglo golau / tywyll',
      'profile.default': 'Newid i broffil rhagosodedig',
      'profile.switch.1': 'Newid i broffil 1',
      'profile.switch.2': 'Newid i broffil 2',
      'profile.switch.3': 'Newid i broffil 3',
      'profile.switch.4': 'Newid i broffil 4',
      'profile.switch.5': 'Newid i broffil 5',
      'profile.switch.6': 'Newid i broffil 6',
      'profile.switch.7': 'Newid i broffil 7',
      'profile.switch.8': 'Newid i broffil 8',
      'profile.switch.9': 'Newid i broffil 9',
      'profile.switch.10': 'Newid i broffil 10',
      'profile.switch.11': 'Newid i broffil 11',
      'profile.switch.12': 'Newid i broffil 12',
      'profile.switch.13': 'Newid i broffil 13',
      'profile.switch.14': 'Newid i broffil 14',
      'profile.switch.15': 'Newid i broffil 15',
      'profile.switch.16': 'Newid i broffil 16',
      'profile.switch.17': 'Newid i broffil 17',
      'profile.switch.18': 'Newid i broffil 18',
      'profile.next': 'Proffil nesaf',
      'profile.prev': 'Proffil blaenorol',
      'profile.toggleAll': 'Toglo golwg holl broffiliau',
      'profile.create': 'Creu proffil',
      'composer.send': 'Anfon neges',
      'composer.newline': 'Mewnosod llinell newydd',
      'composer.steer': "Llywio'r tro sy'n rhedeg",
      'composer.queue': 'Ciwiwch neges',
      'composer.sendQueued': 'Anfon y tro nesaf yn y ciw',
      'composer.mention': 'Cyfeirio at ffeiliau, ffolderi, URLs',
      'composer.slash': 'Palet gorchmynion slaes',
      'composer.help': 'Clyfyr cymdeithas',
      'composer.history': 'Cyfryntio popover ac cyfunoedd',
      'composer.cancel': 'Hiwau popover · Hiwau ei henchiwiadau'
    }
  },
  language: {
    label: 'Ymddygiad y byc',
    description: "Chwt y byc i'r ddesktop",
    saving: 'Safon y byc',
    saveError: 'Athwnad y byc gweldwyd',
    switchTo: 'Chwt y byc',
    searchPlaceholder: 'Cofh ymladd y byc',
    noResults: 'Dyflaen y byc neu yn ymladd'
  },
  settings: {
    closeSettings: 'Hiwau sylfaen',
    exportConfig: 'Effa config',
    importConfig: 'Efni config',
    resetToDefaults: "Rewain i'r arwezennau",
    resetConfirm: "Rewain all sylfaen i'r arwezennau `OpenAmer` defaults?",
    exportFailed: 'Effa config gwelded',
    resetFailed: 'Rewain gwelded',
    nav: {
      providers: 'Cystrairiau',
      providerAccounts: 'Saesnaeth',
      providerApiKeys: 'Ariadl y byc',
      providerCustomEndpoints: 'Pwyntiau Terfyn Personol',
      gateway: 'Porth',
      apiKeys: 'Offer & Allweddi',
      keybinds: 'Byrthion Bysell',
      keysTools: 'Offer',
      keysSettings: 'Gosodiadau',
      mcp: 'MCP',
      archivedChats: "Sioe wedi'u Archifo",
      about: 'Ynghylch',
      billing: 'Bilio',
      notifications: 'Hysbysiadau',
      plugins: 'Ategion',
      groups: {
        chat: 'Sgwrs ac atebion',
        connect: 'Mynediad ac allweddi',
        behavior: 'Ymddygiad',
        surface: 'Rhyngwyneb',
        system: 'System'
      },
      appearanceViews: {
        display: 'Arddangos',
        language: 'Iaith',
        pet: 'Cydymaith',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Prif fodel',
        fallback: 'Modelau wrth gefn',
        auxiliary: 'Modelau ategol',
        subagents: 'Isasiantau',
        moa: 'Cymysgedd o asiantau'
      }
    },
    plugins: {
      title: 'Ategion Penbwrdd',
      blurb:
        "Estyniadau UI wedi'u llwytho i'r ap hwn — wedi'u casglu gyda'r adeiladu, neu wedi'u rhoi i'r ffolder desktop-plugins (gan gynnwys y rhai a ysgrifennir gan OpenAmer). Analluogi yn tynnu allan ategyn yn y real a yn aros yn barhau ar ôl ailgychwyn.",
      count: n => `${n} wedi'u gosod`,
      openFolder: 'Agor ffolder ategion',
      rescan: 'Ailscanio',
      reveal: 'Dangos yn y rheolwr ffeiliau',
      enable: 'Galluogi',
      disable: 'Analluogi',
      failed: 'wedi methu',
      empty: "Dim ategion bwrdd gwaith wedi'u gosod eto.",
      kinds: {
        bundled: "wedi'i gynnwys",
        disk: 'ar ddisg',
        runtime: 'amser rhedeg'
      },
      manage: 'Rheoli ategion ymdrechwyr'
    },
    notifications: {
      title: 'Hysbysiadau',
      intro:
        "Hysbysiadau bwrdd gwaith brodorol, ar wahân i negeseuon naid yn yr ap. Mae'r rhain yn lleol i'r ddyfais — mae pob cyfrifiadur yn cadw ei osodiadau ei hun.",
      enableAll: 'Galluogi hysbysiadau',
      enableAllDesc: 'Prif switsh. Diffoddwch hwn i dawelu pob hysbysiad isod.',
      focusedHint: "Dim ond pan fydd OpenAmer yn y cefndir y bydd rhybuddion cwblhau'n ymddangos.",
      kinds: {
        approval: {
          label: 'Angen cymeradwyaeth',
          description: 'Mae gorchymyn yn aros i chi ei gymeradwyo neu ei wrthod.'
        },
        input: {
          label: 'Angen mewnbwn',
          description: 'Mae OpenAmer wedi gofyn cwestiwn neu angen cyfrinair neu gyfrinach.'
        },
        turnDone: {
          label: 'Ymateb yn barod',
          description: 'Daeth tro i ben tra oedd OpenAmer yn y cefndir.'
        },
        turnError: {
          label: 'Methodd y tro',
          description: 'Daeth tro i ben gyda gwall.'
        },
        backgroundDone: {
          label: 'Tasg gefndir wedi gorffen',
          description: 'Cwblhawyd gorchymyn terfynell yn y cefndir.'
        },
        credits: {
          label: 'Rhybuddion credyd',
          description: "Mae mynediad at gredyd wedi'i atal neu ei adfer."
        }
      },
      test: 'Anfon hysbysiad prawf',
      testTitle: 'OpenAmer',
      testBody: "Mae hysbysiadau'n gweithio.",
      testSent:
        "Anfonwyd prawf. Os nad oes dim yn ymddangos, gwiriwch ganiatadau hysbysiadau eich system weithredu a'r modd Ffocws/Peidiwch ag Aflonyddu.",
      testUnsupported: "Nid yw'r system hon yn cefnogi hysbysiadau brodorol.",
      completionSoundTitle: 'Sain Cwblhau',
      completionSoundDesc: 'Yn chwarae pan fydd tro asiant yn gorffen. Dewiswch ragosodiad a gwrandewch arno yma.',
      completionSoundPreview: 'Rhagolwg'
    },
    sections: {
      model: 'Model',
      chat: 'Sgwrs',
      appearance: 'Gwedd',
      workspace: 'Man Gwaith',
      safety: 'Diogelwch',
      memory: 'Cof a Chyd-destun',
      voice: 'Llais',
      advanced: 'Uwch'
    },
    searchPlaceholder: {
      about: 'Ynglŷn ag OpenAmer ar y Penbwrdd',
      config: 'Chwilio gosodiadau...',
      gateway: "Cysylltiad â'r porth...",
      keys: 'Chwilio allweddi API...',
      mcp: 'Chwilio gweinyddion MCP...',
      sessions: "Chwilio sesiynau wedi'u harchifo..."
    },
    modeOptions: {
      light: {
        label: 'Golau',
        description: 'Arwynebau bwrdd gwaith llachar'
      },
      dark: {
        label: 'Tywyll',
        description: 'Gweithle â llacharedd isel'
      },
      system: {
        label: 'System',
        description: 'Dilyn ymddangosiad y system'
      }
    },
    appearance: {
      title: 'Ymddangosiad',
      intro:
        "Mae'r rhain yn hoffterau arddangos ar gyfer y bwrdd gwaith yn unig. Mae'r modd yn rheoli disgleirdeb; mae'r thema yn rheoli'r palet acen a steilio arwyneb y sgwrs.",
      colorMode: 'Modd Lliw',
      colorModeDesc: 'Dewiswch fodd sefydlog neu gadewch i OpenAmer ddilyn gosodiad eich system.',
      toolViewTitle: 'Arddangos Galwad Offer',
      toolViewDesc: 'Mae Cynnyrch yn cuddio data crai offer; mae Technegol yn dangos mewnbwn/allbwn llawn.',
      uiScaleTitle: 'Graddfa UI',
      uiScaleDesc: (percent: number) =>
        `Yn graddio testun a rheolyddion ar draws yr ap cyfan. Mae Cmd/Ctrl gyda +, - a 0 yn gweithio hefyd. Cyfredol: ${percent}%.`,
      translucencyTitle: 'Tryloywder Ffenestr',
      translucencyDesc: "Gwelwch eich bwrdd gwaith drwy'r ffenestr gyfan. macOS a Windows yn unig.",
      backdropTitle: 'Cefndir Sgwrs',
      backdropDesc: "Y ddelwedd gerflun wan y tu ôl i'r sgwrs.",
      embedsTitle: 'Mewnosodiadau Mewn Llinell',
      embedsDesc:
        "Mae rhagolygon cyfoethog yn llwytho o wefannau trydydd parti (YouTube, X, …). Mae Gofyn yn dangos dalfan nes i chi ganiatáu pob un; mae Bob amser yn eu llwytho'n awtomatig; mae I ffwrdd yn cadw dolenni plaen.",
      embedsAsk: 'Gofyn',
      embedsAlways: 'Bob amser',
      embedsOff: 'I ffwrdd',
      embedsReset: (count: number) => `Caniateir ailosod ${count} ${count === 1 ? 'service' : 'services'}`,
      product: 'Cynnyrch',
      productDesc: 'Gweithgarwch offer hawdd ei ddeall gyda chrynodebau cryno.',
      technical: 'Technegol',
      technicalDesc: 'Cynnwys dadleuon/canlyniadau crai offer a manylion lefel isel.',
      themeTitle: 'Thema',
      themeDesc: "Paletau bwrdd gwaith yn unig. Mae'r modd a ddewiswyd yn cael ei gymhwyso drostynt.",
      themeProfileNote: profile => `Wedi'i gadw ar gyfer proffil ${profile} — mae pob proffil yn cadw ei thema ei hun.`,
      installTitle: 'Gosod o VS Code',
      installDesc:
        'Gludwch ddynodydd estyniad Marketplace (e.e. dracula-theme.theme-dracula) i drosi ei thema lliw yn balet bwrdd gwaith.',
      installPlaceholder: 'cyhoeddwr.estyniad',
      installButton: 'Gosod',
      installing: "Wrthi'n gosod…",
      installError: 'Methu gosod y thema honno.',
      installed: name => `Wedi gosod “${name}”.`,
      removeTheme: 'Tynnu thema',
      importedBadge: "Wedi'i fewnforio",
      pet: {
        title: 'Anifail anwes',
        intro:
          "Mabwysiadwch fasgot petdex animeiddiedig sy'n hofran dros yr ap ac yn ymateb i'r hyn y mae OpenAmer yn ei wneud — yn rhedeg tra bo offer yn gweithredu, yn dathlu ar lwyddiant, ac yn pwdu ar wallau.",
        restartHint:
          "Mae angen ailgychwyn cyflym ar anifeiliaid anwes — dechreuodd yr ap sy'n rhedeg cyn i'r nodwedd hon gael ei hychwanegu. Gadewch OpenAmer ac ailagorwch ef, yna dewch yn ôl yma.",
        on: 'Ymlaen',
        off: 'I ffwrdd',
        scaleTitle: 'Maint',
        scaleDesc: "Newid maint y masgot sy'n hofran. Yn berthnasol ym mhobman ar unwaith.",
        roamTitle: 'Crwydro',
        roamDesc: "Gadewch i'r anifail anwes grwydro'r ffenestr ar ei ben ei hun pan mae'n segur.",
        chooseTitle: 'Dewiswch anifail anwes',
        chooseDesc: 'Mae dewis un yn ei osod (os oes angen) ac yn ei wneud yn actif.',
        searchPlaceholder: 'Chwilio anifeiliaid anwes…',
        unreachable: 'Methu cyrraedd oriel petdex. Gwiriwch eich cysylltiad ac ailagorwch y dudalen hon.',
        noMatch: query => `Dim anifeiliaid anwes yn cyfateb i "${query}".`,
        installedTag: "wedi'i osod",
        generatedTag: 'Cynhyrchwyd',
        countCapped: (cap, total) => `Yn dangos ${cap} o ${total} — teipiwch i gyfyngu'r rhestr.`,
        count: n => `${n} anifail anwes${n === 1 ? '' : 's'}.`,
        uninstall: name => `Dadosod ${name}`,
        delete: name => `Dileu ${name}`,
        deleteTitle: name => `Dileu ${name}?`,
        deleteBody: "Mae hyn yn dileu'r anifail anwes yn barhaol — ni ellir ei ailosod.",
        deleteConfirm: 'Dileu',
        rename: name => `Ailenwi ${name}`,
        renameTitle: 'Ailenwi anifail anwes',
        renamePlaceholder: 'Enwch eich anifail anwes',
        renameSave: 'Cadw',
        exportPet: name => `Allforio ${name}`,
        adoptFailed: slug => `Methu mabwysiadu ${slug}`,
        uninstallFailed: slug => `Methu dadosod ${slug}`,
        renameFailed: slug => `Methu ailenwi ${slug}`,
        exportFailed: slug => `Methu allforio ${slug}`,
        noneAvailable: "Nid oes anifeiliaid anwes ar gael i'w troi ymlaen nawr.",
        turnOnFailed: "Methu troi'r anifail anwes ymlaen.",
        turnOffFailed: 'Methu diffodd yr anifail anwes.'
      },
      themeDescriptions: {
        cyberpunk: 'Gwyrdd neon ar gefndir du — terfynell matrics',
        ember: 'Rhuddgoch gynnes ac efydd — naws gefail',
        midnight: 'Glas-fioled dwfn ag acenion oer',
        mono: "Graddfa lwyd lân — minimol ac wedi'i ffocysu",
        openamer: 'Niwtralau gwydr ag acenion glas OpenAmer',
        'openamer-2026': 'Llwydiau niwtral, gweithredoedd bron yn ddu, cyfansoddwr pil — safon 2026',
        slate: 'Glas llechi oer — thema datblygwr ffocysedig',
        'openamer-2027': 'Cynfas papur haenog, tywyll obsidian, un signal glas — safon 2027'
      },
      themeSearchPlaceholder: "Chwiliwch eich themâu neu'r VS Code Marketplace…",
      themeMarketplaceTag: "O'r VS Code Marketplace"
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Bwrdd Gwaith',
      version: value => `Fersiwn ${value}`,
      versionUnavailable: 'Fersiwn ddim ar gael',
      updates: 'Diweddariadau',
      checkNow: 'Gwirio nawr',
      checking: "Wrthi'n gwirio…",
      seeWhatsNew: "Gweld beth sy'n newydd",
      updateNow: 'Diweddaru nawr',
      releaseNotes: 'Nodiadau rhyddhau',
      onLatest: 'Mae gennych y fersiwn ddiweddaraf.',
      installing: 'Mae diweddariad yn cael ei osod ar hyn o bryd.',
      cantUpdate: 'Ni all yr adeilad hwn ddiweddaru ei hun o fewn yr ap.',
      cantReach: "Nid oedd modd cysylltu â'r gweinydd diweddaru.",
      tapCheck: 'Tapiwch "Gwirio nawr" i chwilio am ddiweddariadau.',
      updateReady: count => `Mae diweddariad newydd yn barod (${count} newid${count === 1 ? '' : 's'} wedi'u cynnwys).`,
      lastChecked: age => `Gwiriwyd ddiwethaf ${age}`,
      justNowSuffix: ' · nawr',
      automaticUpdates: 'Diweddariadau awtomatig',
      automaticUpdatesDesc:
        'Mae OpenAmer yn gwirio am ddiweddariadau yn awtomatig yn y cefndir ac yn rhoi gwybod i chi pan fydd un yn barod.',
      branchCommit: (branch, commit) => `Cangen ${branch} · Cofnod ${commit}`,
      never: 'byth',
      justNow: 'nawr',
      minAgo: count => `${count} munud yn ôl`,
      hoursAgo: count => `${count} awr yn ôl`,
      daysAgo: count => `${count} diwrnod yn ôl`
    },
    config: {
      none: 'Dim',
      noneParen: '(dim)',
      builtinOnly: 'Adeiledig yn unig',
      notSet: 'Heb ei osod',
      commaSeparated: "gwerthoedd wedi'u gwahanu gan atalnodau",
      loading: 'Yn llwytho cyfluniad OpenAmer...',
      emptyTitle: "Dim byd i'w ffurfweddu",
      emptyDesc: 'Nid oes osodiadau addasadwy yn yr adran hon.',
      failedLoad: "Methwyd llwytho'r gosodiadau",
      autosaveFailed: 'Methwyd awtogadw',
      imported: 'Mewnforiwyd y cyfluniad',
      invalidJson: 'JSON cyfluniad annilys',
      keepAwakeTitle: "Cadw'r cyfrifiadur yn effro",
      keepAwakeDesc:
        'Atal y peiriant hwn rhag cysgu fel bod rhediadau hir neu dros nos yn parhau. Gall yr arddangosfa leihau disgleirdeb o hyd.'
    },
    credentials: {
      pasteKey: 'Gludo allwedd',
      pasteLabelKey: label => `Gludo allwedd ${label}`,
      optional: 'Dewisol',
      enterValueFirst: 'Rhowch werth yn gyntaf.',
      couldNotSave: "Methwyd cadw'r dystlythyr.",
      remove: 'Dileu',
      getKey: 'Cael allwedd',
      saving: "Wrthi'n cadw"
    },
    envActions: {
      actionsFor: label => `Camau gweithredu ar gyfer ${label}`,
      credentialActions: 'Camau gweithredu manylion adnabod',
      manageInKeys: 'Rheoli yn Allweddi API',
      docs: 'Dogfennaeth',
      hideValue: "Cuddio'r gwerth",
      revealValue: 'Dangos y gwerth',
      replace: 'Disodli',
      set: 'Gosod',
      clear: 'Clirio'
    },
    gateway: {
      loading: "Wrthi'n llwytho gosodiadau'r porth...",
      unavailableTitle: "Nid yw gosodiadau'r porth ar gael",
      unavailableDesc: "Nid yw pont IPC y bwrdd gwaith yn darparu gosodiadau'r porth.",
      title: "Cysylltiad â'r Porth",
      envOverride: 'diystyriad amgylchedd',
      intro:
        'Mae OpenAmer Desktop yn cychwyn ei borth lleol ei hun yn ddiofyn. Defnyddiwch borth pell i reoli ôl-wasanaeth OpenAmer sydd eisoes yn rhedeg ar beiriant arall neu y tu ôl i ddirprwy dibynadwy. Dewiswch broffil isod i roi gwesteiwr pell penodol iddo.',
      appliesTo: 'Yn berthnasol i',
      allProfiles: 'Pob proffil',
      defaultConnection: 'Cysylltiad diofyn ar gyfer pob proffil heb ei ddiystyriad ei hun.',
      profileConnection: profile =>
        `Defnyddir y cysylltiad dim ond pan mai “${profile}” yw'r proffil gweithredol. Dewiswch Defnyddio'r porth diofyn i ddileu ei ddiystyriad.`,
      envOverrideTitle: "Mae newidynnau amgylchedd yn rheoli'r sesiwn bwrdd gwaith hon.",
      envOverrideDesc:
        "Dad-osodwch OPENAMER_DESKTOP_REMOTE_URL ac OPENAMER_DESKTOP_REMOTE_TOKEN i ddefnyddio'r gosodiad sydd wedi'i gadw isod.",
      modeTitle: 'Modd cysylltu',
      localTitle: 'Porth lleol',
      localDesc:
        "Cychwyn ôl-wasanaeth OpenAmer preifat ar y gwesteiwr lleol. Dyma'r rhagosodiad ac mae'n gweithio all-lein.",
      inheritTitle: "Defnyddio'r porth diofyn",
      inheritDesc: 'Tynnwch ddiystyriad y proffil hwn a defnyddiwch y cysylltiad diofyn.',
      remoteTitle: 'Porth pell',
      remoteDesc: 'Cysylltwch y gragen bwrdd gwaith hon â gweinydd cefn OpenAmer pell.',
      remoteAuthHint:
        'Mae pyrth a letyir yn defnyddio OAuth neu enw defnyddiwr a chyfrinair; gall rhai hunanletyol ddefnyddio tocyn sesiwn.',
      cloudTitle: 'Cwmwl OpenAmer',
      cloudDesc: "Mewngofnodwch unwaith i Gwmwl OpenAmer a dewiswch o'r asiantau ar eich cyfrif — dim URL i'w ludo.",
      cloudSignInTitle: 'Cwmwl OpenAmer',
      cloudSignIn: 'Mewngofnodwch i Gwmwl OpenAmer',
      cloudSignedIn: 'Wedi mewngofnodi i Gwmwl OpenAmer',
      cloudNeedsSignIn: "Mewngofnodwch i Gwmwl OpenAmer i ddod o hyd i'r asiantau ar eich cyfrif.",
      cloudSignedInDesc: "Rydych wedi mewngofnodi. Dewiswch asiant isod; mae'r sesiwn yn adnewyddu'n awtomatig.",
      cloudAgentsTitle: 'Eich asiantau',
      cloudOrgPickerTitle: 'Dewiswch sefydliad',
      cloudOrgSelect: 'Dewis',
      cloudOrgChange: 'Newid sefydliad',
      cloudOrgRole: role => `Rôl: ${role}`,
      cloudLoadingAgents: "Wrthi'n llwytho eich asiantau…",
      cloudNoAgents: {
        before: 'Ni chanfuwyd asiantau ar y cyfrif hwn. Crëwch un ym ',
        linkText: 'mhorth OpenAmer',
        after: ', yna adnewyddwch.'
      },
      cloudRefresh: 'Adnewyddu',
      cloudConnect: 'Cysylltu',
      cloudConnecting: "Wrthi'n cysylltu…",
      cloudDiscoverFailed: 'Methu llwytho eich asiantau Cwmwl OpenAmer',
      cloudConnectFailed: "Methu cysylltu â'r asiant hwnnw",
      cloudSignInFailed: 'Methodd mewngofnodi i Gwmwl OpenAmer',
      cloudSignedOutTitle: 'Wedi allgofnodi o Gwmwl OpenAmer',
      cloudSignedOutMessage: 'Wedi clirio sesiwn Cwmwl OpenAmer.',
      cloudConnectedTitle: 'Wedi cysylltu',
      cloudConnectedPill: 'Wedi cysylltu',
      cloudConnectedTo: name => `Wedi cysylltu â ${name}.`,
      cloudAgentProvisioning: 'Yn darparu…',
      cloudStatusLabel: status => `Statws: ${status}`,
      remoteUrlTitle: 'URL pell',
      remoteUrlDesc:
        'URL sylfaenol ar gyfer pen ôl y dangosfwrdd pell. Cefnogir rhagddodiaid llwybr, er enghraifft /openamer.',
      probing: "Yn gwirio sut mae'r porth hwn yn dilysu…",
      probeError:
        "Methu cysylltu â'r porth hwn eto. Gwiriwch yr URL — bydd y dull dilysu yn ymddangos pan fydd yn ymateb.",
      signedIn: 'Wedi mewngofnodi',
      signIn: 'Mewngofnodi',
      signOut: 'Allgofnodi',
      signInWith: provider => `Mewngofnodi gyda ${provider}`,
      authTitle: 'Dilysu',
      authSignedInPassword:
        "Mae'r porth hwn yn defnyddio enw defnyddiwr a chyfrinair. Rydych wedi mewngofnodi; mae'r sesiwn yn adnewyddu'n awtomatig.",
      authSignedInOauth:
        "Mae'r porth hwn yn defnyddio OAuth. Rydych wedi mewngofnodi; mae'r sesiwn yn adnewyddu'n awtomatig.",
      authNeedsPassword:
        "Mae'r porth hwn yn defnyddio enw defnyddiwr a chyfrinair. Mewngofnodwch i awdurdodi'r ap bwrdd gwaith hwn.",
      authNeedsOauth: provider =>
        `Mae'r porth hwn yn defnyddio OAuth. Mewngofnodwch gyda ${provider} i awdurdodi'r ap bwrdd gwaith hwn.`,
      tokenTitle: 'Tocyn sesiwn',
      tokenDesc:
        "Tocyn sesiwn y dangosfwrdd ar gyfer mynediad REST a WebSocket. Gadewch yn wag i gadw'r tocyn sydd wedi'i gadw.",
      existingToken: value => `Tocyn presennol ${value}`,
      savedToken: "wedi'i gadw",
      pasteSessionToken: 'Gludwch docyn sesiwn',
      testRemote: "Profi'r cysylltiad o bell",
      saveForRestart: 'Cadw ar gyfer yr ailgychwyn nesaf',
      saveAndReconnect: 'Cadw ac ailgysylltu',
      diagnostics: 'Diagnosteg',
      diagnosticsDesc: 'Dangos desktop.log yn eich rheolwr ffeiliau — defnyddiol pan fydd y porth yn methu cychwyn.',
      openLogs: 'Agor logiau',
      incompleteTitle: 'Porth o bell yn anghyflawn',
      incompleteSignIn: 'Rhowch URL o bell a mewngofnodwch cyn newid i gysylltiad o bell.',
      incompleteToken: 'Rhowch URL o bell a thocyn sesiwn cyn newid i gysylltiad o bell.',
      incompleteSignInTest: 'Rhowch URL o bell a mewngofnodwch cyn profi.',
      incompleteTokenTest: 'Rhowch URL remote a token sesiwn cyn profi.',
      enterUrlFirst: 'Nodwch URL o bell yn gyntaf.',
      restartingTitle: 'Ailgychwyn cysylltiad y porth',
      savedTitle: "Gosodiadau'r porth wedi'u cadw",
      restartingMessage:
        "Bydd OpenAmer Desktop yn ailgysylltu gan ddefnyddio'r gosodiadau sydd wedi'u cadw — bydd y shell yn aros ar agor.",
      savedMessage: "Wedi'i gadw ar gyfer yr ailgychwyn nesaf.",
      connectedTo: (baseUrl, version) => `Wedi cysylltu â ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Porth o bell yn hygyrch',
      signedOutTitle: 'Wedi allgofnodi',
      signedOutMessage: 'Wedi clirio sesiwn y porth o bell.',
      failedLoad: "Methodd llwytho gosodiadau'r porth",
      signInFailed: 'Methodd mewngofnodi',
      signOutFailed: 'Methodd allgofnodi',
      testFailed: 'Methodd prawf y porth o bell',
      applyFailed: "Methu â chymhwyso gosodiadau'r porth",
      saveFailed: "Methu â chadw gosodiadau'r porth",
      sshTitle: 'Cysylltu drwy SSH',
      sshDesc:
        "Mae OpenAmer yn cael ei lansio ar y peiriant o bell dros SSH ac yn cael ei dwnelu i'r ap hwn — nid oes angen i chi ddechrau na datgelu unrhyw beth eich hun. Mae angen mynediad SSH gweithredol yn seiliedig ar allweddi i'r gwesteiwr.",
      sshTrustHint:
        "Mae'r allwedd gwesteiwr gyntaf a gyflwynir yn cael ei hymddiried ynddi a'i phinio; bydd newidiadau diweddarach yn methu ar gau.",
      sshHostTitle: 'Gwesteiwr',
      sshHostDesc: 'user@host, neu alias Gwesteiwr o ~/.ssh/config.',
      sshHostPick: 'Dewiswch westeiwr…',
      sshHostPickTitle: 'Gwystwr',
      sshHostPickDesc: "Alias gwystwr o ~/.ssh/config, neu Arbennig i'w teipio.",
      sshHostCustom: "Arbennig (teipio'n awtomatig)…",
      sshUserTitle: 'Defnyddiwr',
      sshUserDesc: "Gof = ~/.ssh/config neu'ch defnyddiwr presennol.",
      sshUserPlaceholder: 'o ~/.ssh/config',
      sshPortTitle: 'Porth',
      sshPortDesc: 'Gof = 22 neu bort ~/.ssh/config.',
      sshKeyTitle: 'Ffeil hunaniaeth',
      sshKeyDesc: 'Llwybr preifat allwedd. Gof = ssh-agent neu ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Llwybr OpenAmer (dewisol)',
      sshOpenAmerPathDesc: "Llwybr llawn i'r binariad openamer remote. Gof = canfod yn awtomatig.",
      sshOpenAmerPathPlaceholder: 'canfod yn awtomatig',
      sshTestConnection: 'Profi SSH',
      sshConnect: 'Cysylltu',
      sshButtonsHint: "Mae Cadw yn berthynio ar y l lansied nesaf. Mae Cysylltu'n ailgysylltu'n awr.",
      sshReachable: (host, platform) => `Hygyrch: ${host} (${platform}) — canfuwyd OpenAmer`,
      sshIncompleteHost: 'Rhowch gwystwr SSH cyn cysylltu.',
      sshErrUnreachable: "Methwyd cyrraedd at y gwystwr hwn dros SSH. Gwiriwch y gwystwr, y port a'ch rhwyd.",
      sshErrAuth:
        "Methodd dilysu SSH. Llwythwch eich chi i'r ssh-agent (ssh-add) neu osodwch IdentityFile yn ~/.ssh/config — mae OpenAmer yn rhedeg ssh heb ryngodd.",
      sshErrHostKey:
        'Mae allwedd y gwystwr wedi NEWID ers y cysylltiad diwethaf. Gwiriwch bod hyn yn ddisgwyl, yna rhedegwch ssh-keygen -R <host> ac ailgysylltwch.',
      sshErrNotInstalled:
        "Nid yw OpenAmer wedi'i osod ar y gwesteiwr o bell. Gosodwch ef yno (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) neu osodwch lwybr OpenAmer.",
      sshErrPlatform:
        'Platfform o bell heb ei gefnogi. Mae modd SSH OpenAmer Desktop yn cefnogi gwesteiwyr o bell Linux, macOS, a Windows.',
      sshErrTimeout: "Cysylltiad SSH wedi amseru allan. Efallai nad yw'r gwesteiwr ar gael neu ei fod yn cysgu.",
      sshErrUpdateRequired: 'Diweddarwch OpenAmer ar y gwesteiwr o bell cyn cysylltu â Desktop SSH.',
      sshErrUnknown: 'Methodd y cysylltiad SSH.'
    },
    keys: {
      loading: "Wrthi'n llwytho allweddi API a thystlythyrau...",
      failedLoad: 'Methodd llwytho allweddi API',
      empty: "Nid oes unrhyw beth wedi'i ffurfweddu yn y categori hwn eto."
    },
    mcp: {
      loading: "Wrthi'n llwytho gweinyddwyr MCP...",
      failedLoad: 'Methodd llwytho ffurfweddiad MCP',
      nameRequiredTitle: 'Enw yn ofynnol',
      nameRequiredMessage: "Rhowch allwedd ffurfweddiad i'r gweinydd MCP hwn.",
      objectRequired: 'Rhaid i ffurfweddiad y gweinydd fod yn wrthrych JSON',
      invalidJson: 'JSON MCP annilys',
      saveFailed: 'Methodd cadw',
      removeFailed: 'Methodd dileu',
      gatewayUnavailableTitle: 'Porth heb fod ar gael',
      gatewayUnavailableMessage: 'Ailgysylltwch y porth cyn ail-lwytho MCP.',
      reloadedTitle: 'Ail-lwythwyd offer MCP',
      reloadedMessage: 'Mae sgemâu offer newydd yn gymwys i droeon newydd.',
      reloadFailed: 'Aethpwyd i ail-lwytho MCP',
      savedTitle: 'Cafodd gweinydd MCP ei gadw',
      savedMessage: name => `Daw ${name} i rym ar ôl ail-lwytho MCP.`,
      newServer: 'Gweinydd newydd',
      reload: 'Ail-lwytho MCP',
      reloading: 'Yn ail-lwytho...',
      emptyTitle: 'Dim gweinyddion MCP',
      emptyDesc: 'Ychwanegwch weinydd stdio neu HTTP i amlygu dulliau MCP.',
      disabled: "wedi'i anablwyddog",
      editServer: 'Golygu gweinydd',
      name: 'Enw',
      serverJson: 'JSON gweinydd',
      remove: 'Tynnu',
      saveServer: 'Cadw gweinydd',
      test: 'Profi cysylltiad',
      testing: 'Yn profi...',
      testOk: count => `Wedi cysylltu — ${count} teclyn${count === 1 ? '' : 's'} ar gael`,
      testFailed: 'Methodd y cysylltiad',
      enableServer: name => `Galluogi ${name}`,
      disableServer: name => `Analluogi ${name}`,
      serverEnabled: name => `${name} wedi'i alluogi — yn berthnasol i sesiynau newydd.`,
      serverDisabled: name => `${name} wedi'i analluogi — yn berthnasol i sesiynau newydd.`,
      toggleFailed: name => `Methwyd â thoglo ${name}`,
      tabServers: 'Gweinyddion',
      tabCatalog: 'Catawl',
      catalogLoading: 'Yn llwytho gatalog MCP...',
      catalogLoadFailed: 'Methwyd â llwytho catalog MCP',
      catalogEmpty: 'Dim cofnodion catalog ar gael.',
      catalogInstalled: "Wedi'i osod",
      catalogEnabled: "Wedi'i alluogi",
      catalogNeedsInstall: 'Angen adeiladu',
      catalogInstall: 'Gosod',
      catalogInstalling: "Wrthi'n gosod...",
      catalogInstallStarted: name => `Wrthi'n gosod ${name}... yn berthnasol i sesiynau newydd ar ôl gorffen.`,
      catalogInstallFailed: name => `Methwyd â gosod ${name}`,
      catalogEnvPrompt: name => `Mae angen manylion mewngofnodi ar ${name}`,
      catalogEnvRequired: 'Llenwch y gwerthoedd gofynnol cyn gosod.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} wedi'i alluogi`,
      statusConnecting: 'Yn cysylltu…',
      statusNeedsAuth: 'Angen dilysu',
      statusError: 'Gwall',
      statusOff: 'I ffwrdd',
      allServers: 'Yr holl weinyddion',
      authenticatedTitle: 'Wedi dilysu',
      authenticatedMessage: (server, count) => `${server}: ${count} o offer`,
      waitingForBrowser: 'Yn aros am y porwr…',
      authenticate: 'Dilysu',
      unsavedConnect: 'Heb ei gadw — cadwch mcp.json i gysylltu.',
      enableTool: tool => `Galluogi ${tool}`,
      disableTool: tool => `Analluogi ${tool}`,
      noOutput: 'Dim allbwn eto.'
    },
    model: {
      loading: 'Yn llwytho cyfluniad y model...',
      appliesDesc:
        'Yn berthnasol i sesiynau newydd. Defnyddiwch y dewisydd model yn y cyfansoddwr i gyfnewid y sgwrs weithredol yn gyflym.',
      provider: 'Darparwr',
      model: 'Model',
      applying: "Wrthi'n cymhwyso...",
      defaultsLabel: 'Rhagosodiadau',
      reasoning: 'Rhesymu',
      reasoningOff: "Wedi'i ddiffodd",
      defaultsFailed: "Methu cadw rhagosodiadau'r model",
      auxiliaryTitle: 'Modelau ategol',
      resetAllToMain: "Ailosod pob un i'r prif fodel",
      auxiliaryDesc:
        'Mae tasgau ategol yn rhedeg ar y prif fodel yn ddiofyn. Neilltuwch fodel penodol i unrhyw dasg i newid hyn.',
      setToMain: "Gosod i'r prif fodel",
      change: 'Newid',
      autoUseMain: "awtomatig · defnyddio'r prif fodel",
      providerDefault: '(diofyn y darparwr)',
      fallbackAdd: 'Ychwanegu model wrth gefn',
      fallbackEmpty: 'Dim modelau wrth gefn — defnyddir y model diofyn oni bai ei fod yn methu.',
      notInCatalog: "nid yw yn rhestr modelau'r darparwr hwn — gall galwadau ddefnyddio model wrth gefn.",
      tasks: {
        vision: {
          label: 'Golwg',
          hint: 'Dadansoddi delweddau'
        },
        web_extract: {
          label: "Echdynnu o'r we",
          hint: 'Crynhoi tudalennau'
        },
        compression: {
          label: 'Cywasgu',
          hint: 'Cywasgu cyd-destun'
        },
        skills_hub: {
          label: 'Canolfan sgiliau',
          hint: 'Chwilio sgiliau'
        },
        approval: {
          label: 'Cymeradwyaeth',
          hint: 'Awtogymeradwyo clyfar'
        },
        mcp: {
          label: 'MCP',
          hint: 'Llwybro offer MCP'
        },
        title_generation: {
          label: 'Cynhyrchu teitl',
          hint: 'Teitlau sesiwn'
        },
        curator: {
          label: 'Curadur',
          hint: 'Adolygiad defnydd sgiliau'
        }
      },
      moaDesc:
        "Ffurfweddwch ragosodiadau enwir sy'n ymddangos fel modelau o dan y darparwr Mixture of Agents. Yr agregydd yw'r model gweithredol - mae'n rhedeg pob cam o ddolen yr offer ac mae'r rhan fwyaf o gost y rhediad yn cael ei bilio i'w ddarparwr.",
      staleAux: (count, names, provider) =>
        `${count} tasg ategol${count === 1 ? '' : 's'} (${names}) yn dal i redeg ar ${provider}, nid eich prif fodel.`,
      otherProviders: 'darparwyr eraill',
      setDefault: 'Gosod yn ddiofyn',
      addPreset: 'Ychwanegu rhagosodiad',
      addReference: 'Ychwanegu model cyfeirio',
      aggregator: 'Agregydd'
    },
    providers: {
      connectAccount: 'Cysylltu cyfrif',
      haveApiKey: 'Oes allwedd API gennych yn lle?',
      intro:
        "Mewngofnodi â thanysgrifiad — does dim allwedd API i'w chopïo. Mae OpenAmer yn cynnal mewngofnodi'r porwr i chi, yma yn yr ap.",
      connected: 'Wedi cysylltu',
      collapse: 'Crebachu',
      connectAnother: 'Cysylltu darparwr arall',
      otherProviders: 'Darparwyr eraill',
      disconnect: 'Datgysylltu',
      disconnectInTerminal: 'Datgysylltu (yn rhedeg y gorchymyn dileu yn y terfynell)',
      removeConfirm: provider => `Tynnu ${provider}?`,
      removeExternalGeneric: provider => `Rheolir ${provider} gan ei CLI ei hun — tynnwch ef yno.`,
      removeKeyManaged: provider => `Mae ${provider} wedi'i ffurfweddu drwy allwedd API. Tynnwch ef o Allweddi API.`,
      removeTerminalConfirm: (provider, command) =>
        `Datgysylltu ${provider}? Bydd hyn yn rhedeg "${command}" yn y derfynell i glirio'r manylyn adnabod.`,
      removeTerminalRunning: provider => `Yn rhedeg datgysylltu ${provider} yn y derfynell…`,
      removedTitle: "Cyfrif wedi'i ddileu",
      removedMessage: provider => `Tynnwyd ${provider}.`,
      failedRemove: provider => `Methu tynnu ${provider}`,
      noProviderKeys: 'Nid oes allweddi API darparwr ar gael.',
      searchKeys: 'Chwilio darparwyr…',
      noKeysMatch: "Nid oes darparwyr yn cyfateb i'ch chwiliad.",
      localEndpoint: {
        title: 'Pwynt terfyn lleol / cyfaddas',
        description:
          "Pwyntiwch OpenAmer at unrhyw bwynt terfyn sy'n gydnaws ag OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ac ati)."
      },
      loading: "Wrthi'n llwytho darparwyr..."
    },
    sessions: {
      loading: "Wrthi'n llwytho sesiynau archifedig…",
      archivedTitle: 'Sesiynau archifedig',
      archivedIntro:
        "Mae sgyrsiau archifedig yn cael eu cuddio o\\\\\\'r bar ochr ond maent yn cadw eu holl negeseuon. Ctrl/⌘-click sgwrs yn y bar ochr i\\\\\\'w harchifo.",
      emptyArchivedTitle: "Dim byd wedi'i archifo",
      emptyArchivedDesc: "Archifiwch sgwrs i'w chuddio yma.",
      unarchive: 'Dadarchifo',
      deletePermanently: "Dileu'n barhaol",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: "Wedi'i adfer",
      deleteConfirm: title => `Dileu "${title}" yn barhaol? Ni ellir dadwneud hyn.`,
      autoArchiveTitle: 'Awto-archifo sgyrsiau segur',
      autoArchiveDesc:
        "Archifio sgyrsiau yn awtomatig nad ydych wedi cyffwrdd â nhw ers tro. Ni archifir sgyrsiau wedi'u pinio byth, ac ni ddileir dim — mae sgyrsiau archifedig yn symud yma yn unig.",
      autoArchiveDaysLabel: 'Archifo ar ôl',
      autoArchiveDaysUnit: 'diwrnodau o anweithgarwch',
      autoArchiveFailed: 'Methu diweddaru archifo awtomatig',
      defaultDirTitle: 'Cyfeiriadur prosiect diofyn',
      defaultDirDesc:
        "Bydd sesiynau newydd yn dechrau yn y ffolder hon oni bai eich bod yn dewis un arall. Gadewch hwn heb ei osod i ddefnyddio'ch cyfeiriadur cartref.",
      defaultDirUpdated:
        "Diweddarwyd y cyfeiriadur prosiect diofyn — dechreuwch sgwrs newydd (Ctrl/⌘+N) i'w roi ar waith",
      defaultsTo: label => `Y rhagosodiad yw ${label}.`,
      change: 'Newid',
      choose: 'Dewis',
      clear: 'Clirio',
      notSet: 'Heb ei osod',
      failedLoad: "Methu llwytho sesiynau wedi'u harchifo",
      unarchiveFailed: 'Methodd dadarchifo',
      deleteFailed: 'Methodd dileu',
      updateDirFailed: "Methu diweddaru'r cyfeiriadur diofyn",
      clearDirFailed: "Methu clirio'r cyfeiriadur diofyn"
    },
    toolsets: {
      loadingConfig: "Wrthi'n llwytho'r ffurfweddiad",
      savedTitle: "Manylyn adnabod wedi'i gadw",
      savedMessage: key => `${key} wedi'i ddiweddaru.`,
      removedTitle: "Manylyn adnabod wedi'i dynnu",
      removedMessage: key => `Tynnwyd ${key}.`,
      failedSave: key => `Methwyd cadw ${key}`,
      failedRemove: key => `Methwyd tynnu ${key}`,
      failedReveal: key => `Methwyd dangos ${key}`,
      removeConfirm: key => `Tynnu ${key} o .env?`,
      set: "Wedi'i osod",
      notSet: 'Heb ei osod',
      selectedTitle: "Darparwr wedi'i ddewis",
      selectedMessage: provider => `Mae ${provider} bellach yn weithredol.`,
      failedSelect: provider => `Methwyd dewis ${provider}`,
      failedLoad: 'Methwyd llwytho ffurfweddiad yr offeryn',
      noProviderOptions:
        "Nid oes gan y set offer hon opsiynau darparwr — galluogwch hi a bydd yn gweithio gyda'ch gosodiadau presennol.",
      noProviders: 'Nid oes darparwyr ar gael ar gyfer y set offer hon ar hyn o bryd.',
      ready: 'Yn barod',
      needsSignIn: 'Angen mewngofnodi',
      needsSetup: 'Angen ffurfweddu',
      openamerIncluded: "Wedi'i gynnwys gyda thanysgrifiad OpenAmer — mewngofnodwch i Borth OpenAmer i'w actifadu.",
      openamerAuthNeededTitle: 'Mewngofnodi i Borth OpenAmer',
      openamerAuthNeededMessage: provider =>
        `Mae ${provider} wedi'i gadw ond ni fydd yn cael ei actifadu nes i chi fewngofnodi i Borth OpenAmer.`,
      openamerAuthSignIn: 'Mewngofnodi',
      openamerAuthDoneTitle: 'Wedi cysylltu â Phorth OpenAmer',
      openamerAuthDoneMessage: 'Mae gwasanaethau cefndir eich tanysgrifiad bellach yn weithredol.',
      openamerAuthFailed: 'Ni chwblhawyd y mewngofnodi i Borth OpenAmer',
      noApiKeyRequired: 'Nid oes angen allwedd API.',
      postSetupHint: step =>
        `Mae angen gosod y cefn-ben hwn unwaith (${step}). Mae'n rhedeg ar y peiriant hwn — gall gymryd ychydig funudau.`,
      postSetupInstalledHint: "Wedi'i osod. Ailredwch y gosodiad dim ond os oes rhywbeth wedi torri.",
      postSetupRun: 'Rhedeg y gosodiad',
      postSetupRerun: 'Ailredeg y gosodiad',
      postSetupInstalled: "Wedi'i osod",
      postSetupRunning: "Wrthi'n gosod…",
      postSetupStarting: "Wrthi'n cychwyn…",
      postSetupCompleteTitle: "Gosodiad wedi'i gwblhau",
      postSetupCompleteMessage: step => `${step} wedi'i osod.`,
      postSetupErrorTitle: 'Gorffennodd y gosodiad gyda gwallau',
      postSetupErrorMessage: step => `Gwiriwch log ${step}.`,
      postSetupFailed: step => `Methu rhedeg gosodiad ${step}`,
      webSearchActive: backend => `Chwilio: ${backend}`,
      webExtractActive: backend => `Echdynnu: ${backend}`,
      webCapabilityUnset: 'heb ei osod',
      webUseForSearch: 'Defnyddio ar gyfer Chwilio',
      webUseForExtract: 'Defnyddio ar gyfer Echdynnu',
      webUsedForSearch: 'Ôl-ben chwilio',
      webUsedForExtract: 'Ôl-ben echdynnu',
      webCapabilitySelectedMessage: (provider, capability) => `Mae ${provider} bellach yn trin ${capability} gwe.`,
      failedSelectCapability: provider => `Methu gosod ${provider}`,
      loadingModels: "Wrthi'n llwytho'r catalog modelau...",
      modelSectionTitle: 'Model',
      modelCount: count => `Model ${count}${count === 1 ? '' : 's'}`,
      modelInUse: 'Yn cael ei ddefnyddio',
      modelDefault: 'diofyn',
      modelInactiveHint: 'Dewiswch y system weithredu hon yn gyntaf i newid ei model.',
      modelSelectedTitle: "Model wedi'i ddewis",
      modelSelectedMessage: model => `Mae ${model} yn berthnasol i sesiynau newydd.`,
      failedSelectModel: model => `Methwyd â dewis ${model}`,
      terminalBackend: {
        sectionTitle: 'System weithredu',
        loading: "Wrthi'n gwirio systemau gweithredu…",
        failedLoad: 'Methu llwytho systemau terfynell',
        ready: 'Yn barod',
        needsSetup: 'Angen ei osod',
        unavailable: 'Ddim ar gael',
        inUse: 'Yn cael ei ddefnyddio',
        selectedTitle: 'Dewiswyd yr ôl-ben',
        selectedMessage: backend =>
          `Mae gorchmynion y derfynell bellach yn rhedeg drwy ${backend}. Yn berthnasol i sesiynau newydd.`,
        failedSelect: backend => `Methwyd â dewis ${backend}`,
        needsSetupHint: "Gallwch ddewis yr ôl-ben hwn nawr — bydd gorchmynion yn methu nes bod y gosod wedi'i gwblhau."
      }
    },
    customEndpoints: {
      title: 'Pwyntiau terfyn cyfaddas',
      delete: 'Dileu pwynt terfyn',
      emptyTitle: 'Dim pwyntiau terfyn cyfaddas',
      emptyDesc: "Ychwanegwch bwynt terfyn sy'n gydnaws ag OpenAI isod.",
      providerId: 'ID darparwr',
      endpointUrl: 'URL pwynt terfyn',
      defaultModel: 'Model rhagosodedig',
      apiKey: 'Allwedd API',
      useForNewChats: 'Defnyddio ar gyfer sgyrsiau newydd',
      discover: 'Darganfod modelau',
      newEndpoint: 'Terfynbwynt newydd'
    },
    computerUse: {
      checking: "Wrthi'n gwirio statws Defnyddio Cyfrifiadur…",
      installHint: "Gosodwch y backend cua-driver isod i yrru'r peiriant hwn.",
      screenRecording: "Recordio'r Sgrin",
      driverHealth: 'Iechyd y gyrrwr',
      ready: "Mae Defnyddio Cyfrifiadur yn barod. Gofynnwch i'r asiant gipio ap a chlicio o gwmpas."
    },
    uninstall: {
      dangerZone: 'Parth perygl',
      confirm: 'Cadarnhau dadosod',
      action: 'Dadosod OpenAmer',
      guiTitle: 'Dadosod GUI Sgwrs yn unig',
      guiDesc: "Tynnwch yr ap bwrdd gwaith hwn. Mae asiant OpenAmer, eich ffurfwedd, a'ch sgyrsiau i gyd yn aros.",
      guiConsequence: "GUI Sgwrs bwrdd gwaith (yr ap hwn a'i ddata)",
      liteTitle: 'Dadosod GUI + asiant, cadw fy nata',
      liteDesc:
        "Tynnwch yr ap a'r asiant OpenAmer, ond cadwch ffurfwedd, sgyrsiau, a chyfrinachau ar gyfer ailosod yn y dyfodol.",
      liteConsequence: "y GUI Sgwrs a'r asiant OpenAmer (cedwir ffurfwedd, sgyrsiau, a chyfrinachau)",
      fullTitle: 'Dadosod popeth',
      fullDesc:
        "Tynnwch yr ap, yr asiant, a holl ddata'r defnyddiwr - ffurfwedd, sgyrsiau, swyddi wedi'u hamserlennu, cyfrinachau, logiau.",
      fullConsequence: "POPETH - y GUI Sgwrs, yr asiant OpenAmer, a'ch holl ffurfwedd, sgyrsiau, cyfrinachau, a logiau"
    },
    billingUi: {
      threshold: 'Trothwy',
      thresholdAria: 'Trothwy ail-lenwi awtomatig',
      reloadTo: 'Ail-lwytho i',
      reloadToAria: 'Swm ail-lenwi awtomatig',
      turnOffQuestion: 'Diffodd ail-lenwi awtomatig?',
      turnOff: 'Diffodd',
      disable: 'Analluogi',
      openVerification: 'Agor tudalen ddilysu',
      dismiss: 'Cau',
      waiting: 'Yn aros am ddolen ddilysu…',
      verifyToContinue: 'Dilyswch i barhau',
      openPortal: 'Agor porth',
      currentPlan: 'Cynllun presennol',
      scheduled: "Wedi'i drefnu",
      downgrade: 'Israddio',
      backToBilling: 'Yn ôl i filio',
      plans: 'Cynlluniau',
      noPlans: 'Nid oes cynlluniau ar gael i newid iddynt ar hyn o bryd.',
      tryAgain: 'Ceisiwch eto'
    },
    memoryProvider: {
      loadFailed: error => `Methodd llwytho gosodiadau'r darparwr cof: ${error}`,
      retry: 'Ailgeisio',
      loading: "Yn llwytho gosodiadau'r darparwr cof...",
      settingsTitle: label => `Gosodiadau ${label}`,
      pillSet: label => `${label} wedi'i osod`,
      pillUnset: label => `${label} heb ei osod`,
      fullConfig: 'Ffurfweddiad llawn…'
    }
  },
  skills: {
    tabSkills: 'Sgiliau',
    tabToolsets: 'Offer',
    tabMcp: 'MCP',
    tabHub: "Pori'r Ganolfan",
    all: 'Pob un',
    searchSkills: 'Chwilio sgiliau...',
    searchToolsets: 'Chwilio offer...',
    refresh: 'Adnewyddu sgiliau',
    refreshing: "Wrthi'n adnewyddu sgiliau",
    loading: "Wrthi'n llwytho galluoedd...",
    noSkillsTitle: 'Heb ddod o hyd i sgiliau',
    noSkillsDesc: 'Rhowch gynnig ar chwiliad ehangach neu gategori gwahanol.',
    noToolsetsTitle: 'Heb ddod o hyd i setiau offer',
    noToolsetsDesc: 'Rhowch gynnig ar ymholiad chwilio ehangach.',
    noDescription: 'Dim disgrifiad.',
    configured: "Wedi'i ffurfweddu",
    needsKeys: 'Angen allweddi',
    visionModelHint:
      "Mae golwg yn defnyddio ffurfweddiad eich model ategol — dewisir y model sy'n gallu trin delweddau yno, nid fesul darparwr yma.",
    visionModelLink: 'Dewiswch fodel golwg yn Gosodiadau → Modelau',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} set offer wedi'u galluogi`,
    configureToolset: label => `Ffurfweddu ${label}`,
    toggleToolset: label => `Toglo set offer ${label}`,
    skillsLoadFailed: 'Methu llwytho sgiliau',
    toolsetsRefreshFailed: 'Methu adnewyddu set offer',
    skillEnabled: "Sgil wedi'i alluogi",
    skillDisabled: "Sgil wedi'i analluogi",
    toolsetEnabled: "Set offer wedi'i alluogi",
    toolsetDisabled: "Set offer wedi'i analluogi",
    appliesToNewSessions: name => `Mae ${name} yn berthnasol i sesiynau newydd.`,
    failedToUpdate: name => `Methu diweddaru ${name}`,
    sortMostUsed: 'Y mwyaf defnyddiol',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Y mwyaf defnyddiol',
    sortLeastUsedAsc: '↑ Y lleiaf defnyddiol',
    enableAll: 'Galluogi popeth',
    disableAll: 'Analluogi popeth',
    disableUnused: 'Analluogi heb ei ddefnyddio',
    bulkUpdated: count => `Diweddarwyd ${count} ${count === 1 ? 'item' : 'items'} ar gyfer sesiynau newydd.`,
    bulkNoChange: "Dim byd i'w newid.",
    usageCount: count => `defnyddiwyd ${count}×`,
    provenance: {
      agent: 'Dysgwyd',
      bundled: "Wedi'i osod",
      hub: 'Canolfan'
    },
    emptyNoneFound: noun => `Heb ganfod ${noun}`,
    emptyNothingMatches: query => `Dim byd sy'n cyd-fynd â “${query}”.`,
    emptyNoneAvailable: noun => `Nid oes ${noun} ar gael eto.`,
    changesApplyNewSessions: "Mae newidiadau'n berthnasol i sesiynau newydd.",
    skillUpdated: "Sgil wedi'i diweddaru",
    edit: 'Golygu',
    archive: 'Archiw',
    skillArchivedTitle: "Sgil wedi'i archifio",
    skillArchivedMessage: 'Gellir adfer drwy openamer curator restore.',
    hub: {
      searchPlaceholder: "Chwilio'r canolfan sgiliau",
      search: 'Chwilio',
      searching: 'Chwilio...',
      connectingHubs: 'Cysylltu â canolfannau sgiliau...',
      connectedHubs: 'Canolfannau cysylltiedig:',
      featured: 'Sgiliau nodweddion',
      landingHint:
        "Chwilio'r canolfan i brwdfryd sgiliau a allai gael eu gosod o'r mynegai swyddogol, GitHub, a ffynonellau'r gymuned.",
      noResults: 'Ni chanfuwyd sgiliau cydweddiol yn y canolfan.',
      resultCount: (count, ms) => `${count} canlyniad${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Wedi goramser: ${sources}`,
      installed: "Wedi'i gosod",
      install: 'Gosod',
      installing: 'Gosod...',
      uninstall: 'Dad-osod',
      uninstalling: 'Dad-osod...',
      updateAll: "Diweddaru'r gosodwyd",
      updating: 'Diweddaru...',
      preview: 'Rhagolwg',
      scan: 'Skanio',
      scanning: 'Skanio...',
      close: 'Cau',
      files: 'Ffeiliau',
      noReadme: 'Nid oes rhagolwg SKILL.md ar gyfer y sgil hon.',
      trust: {
        builtin: "Wedi'i mewnforio",
        trusted: 'Ymddiried',
        community: 'Cymuned'
      },
      verdictSafe: 'Diogel',
      verdictCaution: 'Rhybudd',
      verdictDangerous: 'Pelig',
      policyAllow: 'Gosod canel',
      policyAsk: 'Adolygu cyn gosod',
      policyBlock: "Gosod wedi'i rwystro gan polisi",
      findings: count => `${count} canfyddiad${count === 1 ? '' : 's'}`,
      noFindings: 'Dim canfod diogelwch.',
      installStarted: name => `Yn gosod ${name}...`,
      uninstallStarted: name => `Yn uninstallu ${name}...`,
      updateStarted: "Diweddaru sgiliau wedi'u gosod...",
      actionFailed: 'Methwyd gweithred ar y sgil',
      actionLog: 'Log gweithred',
      loadFailed: "Methwyd llwytho'r canolfan sgiliau",
      previewFailed: 'Methwyd rhagolwg y sgil',
      scanFailed: 'Methwyd y sgan diogelwch',
      searchFailed: 'Methwyd y chwiliad hub'
    },
    tabPlugins: 'Ategion',
    searchPlugins: 'Chwilio ategion…',
    pluginsCount: n => `${n} ategion`,
    pluginsEmptyTitle: 'Heb ganfod ategion',
    pluginsEmptyDesc:
      'Gosod un o storfa Git uchod — mae ategion ymdrechwyr yn aros yn anweithredol tan y bydd yn cael ei alluogi.',
    pluginsNoMatch: "Dim ategyn sy'n cyd-fynd â'r chwiliad hwn",
    pluginsLoadFailed: 'Methu llwytho ategion',
    pluginsInstall: 'Gosod',
    pluginsInstallOk: name => `Ategyn "${name}" wedi'i osod`,
    pluginsInstallFailed: 'Methu gosod',
    pluginsInstallPlaceholder: 'perchennog/repo neu https://github.com/perchennog/repo',
    pluginsRescan: 'Ailscanio',
    pluginsRescanFailed: 'Methu ailscanio',
    pluginsStatusDisabled: 'Analluogwyd',
    pluginsStatusEnabled: 'Galluogwyd',
    pluginsSearchFailed: 'Methu chwilio ar GitHub',
    pluginsDiscoverAction: query => `Chwilio GitHub am "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} storfa wedi'i thagio openamer-plugin ar gyfer "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Dim rhywbeth ar GitHub am "${query}" — mae'r chwiliad yn canfod storfeydd sy'n cynnwys pwnc openamer-plugin, ac mae chwiliad GitHub annadroddol yn cael ei gyfyngu. Gosodwch owner/repo penodol uchod yn lle hynny.`,
    pluginsStatusInactive: 'Anweithredol',
    pluginsToggleFailed: 'Methu newid statws ategyn'
  },
  starmap: {
    title: 'Graff cof',
    subtitle: (nodes, clusters) => `${nodes} sgiliau ar draws ${clusters} categorïau`,
    close: 'Close graff cof',
    refresh: 'Adnewyddu',
    memory: 'Haf',
    filterAll: 'Pob',
    filterUsed: 'Defnyddiwyd',
    filterLearned: "Wedi'u dysgu",
    viewGraph: 'Graff',
    loadFailed: "Methwyd llwytho'r graff cof",
    loading: 'Yn llwytho…',
    emptyTitle: "Dim wedi'i dysgu eto",
    emptyDesc: 'Writh i OpenAmer adeiladu sgiliau a chofion ar gyfer eich gwaith, byddant yn ymddangos yma.',
    share: "Rhannu'r map",
    shareHint:
      "Copïwch y cod i rannu'r map hwn, neu pastiwch un i'w lwytho. Mae'n cynnwys y cynlluniad yn unig, nid eich cof na thestun sgiliau.",
    shareTitle: 'Mewnow / allforfio map',
    sharePlaceholder: 'Pastiwch god map…',
    copy: 'Copïwch god y map',
    copied: "Wedi'i gopio!",
    importMap: 'Mewnow map',
    importBtn: 'Llwytho',
    importEmpty: "Pastiwch god map i'w lwytho.",
    importSuccess: nodes => `Wedi llwytho map gyda ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: "map wedi'i fewnforio",
    resetToMine: 'Yn ôl i fy map'
  },
  agents: {
    close: 'Close agentiaid',
    title: 'Deall sgìl agent',
    subtitle: 'Gweithrediad is-agents byw ar gyfer y tro presennol.',
    emptyTitle: 'Dim is-agents byw',
    emptyDesc: 'Pan fydd tro yn dirprwy gwaith, bydd asiantiaid plant yn llwybro eu cynnydd yma.',
    running: 'Yn rhedeg',
    failed: 'Wedi methu',
    done: 'Wedi gorffen',
    streaming: 'Yn llwybro',
    files: 'Ffeiliau',
    moreFiles: count => `+${count} fflies eraill`,
    delegation: index => `Delegiad ${index}`,
    workers: count => `${count} gweithwyr`,
    workersActive: count => `${count} yn gweithio`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} yn gweithio`,
    failedCount: count => `${count} wedi methu`,
    toolsCount: count => `${count} offer`,
    filesCount: count => `${count} fflies`,
    updatedAgo: age => `wedi'i ddiweddaru ${age}`,
    ageNow: 'nawr',
    ageSeconds: seconds => `${seconds} eil yn ôl`,
    ageMinutes: minutes => `${minutes} mun yn ôl`,
    ageHours: hours => `${hours} awr yn ôl`,
    ageDays: days => `${days} diwrnod yn ôl`,
    durationSeconds: seconds => `${seconds} eil`,
    durationMinutes: (minutes, seconds) => `${minutes} mun ${seconds} eil`,
    tokens: value => `${value} tocyn`
  },
  commandCenter: {
    close: 'Close canolfan gorchmynion',
    paletteTitle: 'Darlun gorchmynion',
    back: 'Yn ôl',
    searchPlaceholder: 'Chwilio sesiadau, golygfeydd a gweithredoedd',
    goTo: 'Mynd i',
    goToSession: "Mynd i'r sesiwn",
    branches: 'Canghennau',
    commands: 'Gorchmynion',
    startInBranch: branch => `Sgwrs newydd yn ${branch}`,
    commandCenter: 'Canolfan Reoli',
    appearance: 'Ymddangosiad',
    settings: 'Gosodiadau',
    changeTheme: 'Newid thema',
    changeColorMode: 'Newid modd lliw…',
    pets: {
      title: 'Anifeiliaid anwes',
      placeholder: 'Chwilio anifeiliaid anwes…',
      loading: 'Yn llwytho oriel petdex…',
      error: 'Methu cyrraedd oriel petdex.',
      staleBackend: "Ailgychwynnwch OpenAmer i ddefnyddio anifeiliaid anwes — mae'r backend yn hŷn na'r nodwedd hon.",
      empty: "Dim anifeiliaid anwes sy'n cyd-fynd.",
      turnOff: 'Diffodd',
      turnOn: 'Cynnau',
      installed: "Wedi'i osod",
      generatedTag: "Wedi'i gynhyrchu",
      adoptFailed: "Methu mabwysiadu'r anifail anwes hwnnw.",
      toggleFailed: "Methu toglo'r anifail anwes.",
      noneAvailable: "Dim anifeiliaid anwes ar gael — dewiswch un isod i'w osod."
    },
    generatePet: {
      title: 'Cynhyrchu anifail anwes',
      placeholder: "Disgrifiwch anifail anwes i'w gynhyrchu…",
      promptHint: 'Teipiwch ddisgrifiad, yna pwyswch Enter i ddrafftio pedair golwg.',
      readyHint: "Pwyswch Enter i ddrafftio pedair golwg o'ch disgrifiad.",
      generate: 'Cynhyrchu',
      generating: 'Yn cynhyrchu…',
      retry: 'Ailgynnig',
      hatch: 'Deor',
      spawning: 'Yn ymddangos…',
      hatching: 'Yn deor eich anifail anwes…',
      hatchingSub: 'Yn rhoi bywyd iddo…',
      hatched: 'Mae wedi deor!',
      hatchRow: (_state, done, total) => `Yn braslunio ffrâm ${done} o ${total}…`,
      hatchComposing: 'Yn cydosod…',
      hatchSaving: 'Bron yna…',
      namePlaceholder: 'Enwch eich anifail anwes',
      staleBackend: 'Diweddarwch OpenAmer i gynhyrchu anifeiliaid anwes.',
      backgroundHint: 'Gallwch gau hyn — bydd OpenAmer yn eich hysbysu pan fydd wedi gorffen.',
      slowProviderHint: 'Gall hyn gymryd sawl munud',
      remix: 'Ail-lleihau',
      remixConfirmTitle: "Ail-lleihau'r arfer?",
      remixConfirmBody:
        'Mae hyn yn cynhyrchu set newydd o drafiau gan ddefnyddio hwn fel y pwynt cychwyn. Gall hyn gymryd sawl munud.',
      genericError: 'Methwyd y cynhyrchu — ceisiwch eto neu dewiswch awgrym.',
      referenceImageTooLarge: 'Mae delwedd y cyfeiriad yn rhy fawr. Defnyddiwch un o dan 16 MB.',
      referenceImageInvalid: 'Methu darllen y delwedd cyfeiriad. Ceisiwch PNG, JPG, WebP, neu GIF.',
      adopt: 'Cymeradwyo',
      startOver: 'Dechrau eto'
    },
    installTheme: {
      title: 'Gosod thema…',
      pageTitle: 'Gosod thema',
      placeholder: 'Chwilio am y Farchnad VS Code...',
      loading: 'Chwilio am y Farchnad...',
      error: 'Methu cyrraedd y Farchnad.',
      empty: 'Dim themâu cydweddu.',
      install: 'Gosod',
      installing: 'Yn gosod...',
      installed: "Wedi'i gosod",
      installs: count => `${count} o osodiadau`
    },
    settingsFields: 'Meysydd Gosodiadau',
    mcpServers: 'Gweinyddion MCP',
    archivedChats: "Sioe wedi'u archifio",
    sections: {
      maintenance: 'Cynnal a chadw',
      sessions: 'Sesiynau',
      system: 'System',
      usage: 'Defnydd'
    },
    sectionDescriptions: {
      maintenance: 'Data diagnosteg, copïau wrth gefn, curadur a data cof',
      sessions: 'Chwilio a rheoli sesiynau',
      system: 'Statws, logiau a gweithredoedd system',
      usage: 'Gweithgaredd tocyn, cost a sgil dros amser'
    },
    nav: {
      newChat: {
        title: 'Sesiwn newydd',
        detail: 'Dechrau sesiwn ffres'
      },
      settings: {
        title: 'Gosodiadau',
        detail: 'Ffurfweddu bwrdd gwaith OpenAmer'
      },
      skills: {
        title: 'Galluoedd',
        detail: 'Sgiliau, offer a gweinyddion MCP'
      },
      messaging: {
        title: 'Negeseuon',
        detail: 'Sefydlu Telegram, Slack, Discord a mwy'
      },
      artifacts: {
        title: 'Arteffactau',
        detail: 'Pori allbynnau a gynhyrchwyd'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesiynau',
        detail: 'Chwilio, pinio a rheoli sesiynau'
      },
      system: {
        title: 'Panel system',
        detail: 'Statws porth, logiau, ailgychwyn/diweddaru'
      },
      usage: {
        title: 'Panel defnydd',
        detail: 'Gweithgaredd tocynnau, cost a sgiliau'
      }
    },
    providerNavigate: 'Llywio',
    providerSessions: 'Sesiynau',
    refresh: 'Adnewyddu',
    refreshing: 'Yn adnewyddu...',
    noResults: 'Dim canlyniadau cyfatebol.',
    pinSession: 'Pinio sesiwn',
    unpinSession: 'Dadbinio sesiwn',
    exportSession: 'Allforio sesiwn',
    deleteSession: 'Dileu sesiwn',
    noSessions: 'Dim sesiynau eto.',
    gatewayRunning: 'Porth negeseuon yn rhedeg',
    gatewayStopped: 'Porth negeseuon wedi stopio',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiynau gweithredol ${count}`,
    restartGateway: 'Ailgychwyn porth',
    gatewayRestartFailed: 'Methodd ailgychwyn y porth.',
    updateOpenAmer: 'Diweddaru OpenAmer',
    actionRunning: 'yn rhedeg',
    actionDone: 'wedi gorffen',
    actionFailed: 'wedi methu',
    actionStartedWaiting: 'Gweithred wedi dechrau, yn aros am statws...',
    loadingStatus: 'Yn llwytho statws...',
    recentLogs: 'Logiau diweddar',
    noLogs: "Nid oes logiau wedi'u llwytho eto.",
    days: count => `${count}d`,
    statSessions: 'Sesiynau',
    statApiCalls: 'Galwadau API',
    statTokens: 'Tocynnau mewn/allan',
    statCost: 'Cost amcangyfrif',
    actualCost: cost => `y gwir ${cost}`,
    loadingUsage: 'Yn llwytho defnydd...',
    noUsage: period => `Dim defnydd yn y ${period} diwrnod diwethaf.`,
    retry: 'Ailgeisio',
    dailyTokens: 'Tocynnau dyddiol',
    input: 'mewnbwn',
    output: 'allbwn',
    noDailyActivity: 'Dim gweithgaredd dyddiol.',
    topModels: 'Modelau gorau',
    noModelUsage: 'Nid oes defnydd model eto.',
    topSkills: 'Sgiliau gorau',
    noSkillActivity: 'Nid oes gweithgaredd sgiliau eto.',
    actions: count => `${count} gweithred`,
    logFile: 'Ffeil log',
    logLevel: 'Lefel',
    logSearchPlaceholder: "Hidlo llinellau'r log...",
    maintenance: {
      runOps: 'Diagnosteg',
      doctor: 'Rhedeg doctor',
      doctorDesc: "Gwirio iechyd y gosodiad, y ffurfweddiad a'r darparwyr",
      securityAudit: 'Archwiliad diogelwch',
      securityAuditDesc: 'Sganio ffurfweddiad a sgiliau am osodiadau peryglus',
      backup: 'Creu copi wrth gefn',
      backupDesc: 'Zipio ffurfweddiad, atgofion, sgiliau a sesiynau',
      debugShare: 'Rhannu dadfygio',
      debugShareDesc:
        "Uwchlwytho adroddiad wedi'i redactio + logiau, cael dolenni rhanadwy (yn hunanddileu mewn 6 awr)",
      debugShareRunning: "Wrthi'n uwchlwytho adroddiad dadfygio...",
      debugShareLinks: 'Dolenni rhannu',
      debugShareFailed: 'Methodd rhannu dadfygio',
      copyLink: 'Copïo dolen',
      linkCopied: "Dolen wedi'i chopïo",
      curator: 'Curadur sgiliau',
      curatorDesc: "Adolygiad cefndir sy'n archifo sgiliau hen a grëwyd gan asiantau",
      curatorPaused: "Wedi'i oedi",
      curatorActive: 'Gweithredol',
      curatorDisabled: "Wedi'i analluogi",
      curatorLastRun: when => `Gweithredu diwethaf ${when}`,
      curatorNeverRan: "Nid yw wedi'i rhedeg",
      pause: 'Seibio',
      resume: 'Ail-gychwyn',
      runNow: 'Rhedeg nawr',
      memoryData: 'Data cof',
      memoryDataDesc: 'Ffeiliau cof mewnforio mewn pob sesiwn',
      memoryProvider: name => `Gwasanaeth gweithredol: ${name}`,
      builtinMemory: 'mewnforio',
      memoryFile: 'Cof Agent (MEMORY.md)',
      userFile: 'Proffil Defnyddiwr (USER.md)',
      bytes: size => size,
      empty: 'gwag',
      resetMemory: 'Ailosod cof',
      resetUser: 'Ailosod proffil',
      resetAll: 'Ailosod y ddau',
      resetConfirm: target => `Dileu ${target}? Ni ellir dadwneud hyn.`,
      resetDone: files => `Dilewyd ${files}.`,
      resetFailed: 'Methwyd ailosod y cof',
      actionStarted: name => `${name} wedi cychwyn — yn dilyn y log...`,
      actionFailed: name => `Methodd ${name} â chychwyn`,
      running: 'Yn rhedeg...',
      viewLog: 'Log gweithrediadau'
    }
  },
  messaging: {
    search: 'Chwilio am neges...',
    loading: 'Llwytho platfformau messaging...',
    loadFailed: 'Methwyd llwytho platfformau messaging',
    states: {
      connected: 'Wedi cysylltu',
      connecting: 'Yn cysylltu',
      disabled: "Wedi'i analluogi",
      fatal: 'Gwall',
      gateway_stopped: 'Porth negeseuon wedi stopio',
      not_configured: 'Angen gosod',
      pending_restart: 'Angen ailgychwyn',
      retrying: 'Yn ceisio eto',
      startup_failed: 'Methodd cychwyn'
    },
    unknown: 'Anhysbys',
    hintPendingRestart: "Ailgychwynnwch y porth o'r bar statws i gymhwyso'r newid hwn.",
    hintGatewayStopped: "Dechreuwch y porth o'r bar statws i gysylltu.",
    credentialsSet: "Tystlythyrau wedi'u gosod",
    needsSetup: 'Angen gosod',
    gatewayStopped: 'Porth negeseuon wedi stopio',
    getCredentials: 'Cael eich tystlythyrau',
    openSetupGuide: 'Agor y canllaw gosod',
    required: 'Gofynnol',
    recommended: 'Argymhellir',
    advanced: count => `Uwch (${count})`,
    noTokenNeeded:
      'Nid oes angen tocyn ar y platfform hwn yma. Defnyddiwch y canllaw gosod uchod, yna galluogwch ef isod.',
    enabled: "Wedi'i alluogi",
    disabled: "Wedi'i analluogi",
    unsavedChanges: 'Newidiadau heb eu cadw',
    saving: 'Yn cadw...',
    saveChanges: 'Cadw newidiadau',
    saved: "Wedi'i gadw",
    replaceValue: "Disodli'r gwerth presennol",
    openDocs: 'Agor dogfennau',
    clearField: key => `Clirio ${key}`,
    enableAria: name => `Galluogi ${name}`,
    disableAria: name => `Analluogi ${name}`,
    platformEnabled: name => `${name} wedi'i alluogi`,
    platformDisabled: name => `${name} wedi'i analluogi`,
    restartToApply: 'Bydd y newid hwn yn dod i rym ar ôl ailgychwyn y porth.',
    setupSaved: name => `${name} cyfluniad wedi'i gadw`,
    restartToReconnect: 'Bydd credensialau newydd yn dod i rym ar ôl ailgychwyn y porth.',
    keyCleared: key => `${key} wedi'i glirio`,
    setupUpdated: name => `${name} diweddarwyd y cyfluniad.`,
    failedUpdate: name => `Methwyd diweddaru ${name}`,
    failedSave: name => `Methwyd cadw ${name}`,
    failedClear: key => `Methwyd clirio ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tocyn bot',
        help: "Crëwch fot gyda @BotFather, yna gludwch y tocyn y mae'n ei roi i chi.",
        placeholder: 'Gludwch docyn bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDau defnyddwyr Telegram a ganiateir',
        help: "Argymhellir. IDau rhifol wedi'u gwahanu â choma o @userinfobot. Heb hyn, gall unrhyw un anfon neges breifat at eich bot."
      },
      TELEGRAM_PROXY: {
        label: 'URL dirprwy',
        help: "Dim ond ei angen ar rwydweithiau lle mae Telegram wedi'i rwystro."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tocyn bot',
        help: 'Crëwch ap yn y Discord Developer Portal, ychwanegwch fot, yna gludwch ei docyn.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDau defnyddwyr Discord a ganiateir',
        help: "Argymhellir. IDau defnyddwyr Discord wedi'u gwahanu â choma."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Dull ymateb',
        help: 'cyntaf, i gyd, neu i ffwrdd.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Caniatáu pob defnyddiwr Discord',
        help: "Datblygu yn unig. Pan mae'n wir, gall unrhyw un DMio'r bot heb restr caniatáu."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID sianel cartref',
        help: "Sianel ble mae'r bot yn anfon negesiadau rhagflaenol (allbwn cron, atgoffio)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Enw sianel cartref',
        help: 'Enw ar gyfer y sianel cartref mewn logiau ac allbwn statws.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Caniatáu pob defnyddiwr iMessage',
        help: "Pan mae'n wir, hepgor rhestr caniatáu BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Caniatáu pob defnyddiwr Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Sianel cartref'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Caniatáu pob defnyddiwr QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Sianel cartref QQ',
        help: 'Sianel neu grwp diofel ar gyfer cludodd cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Enw sianel cartref QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Defnyddiwch y token bot o OAuth & Permissions ar ôl gosod eich Slack.',
        placeholder: 'Gludwch token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ap Slack',
        help: "Defnyddiwch y token lefel ap sy'n ofyn ar gyfer Socket Mode.",
        placeholder: 'Gludwch token ap Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID defnyddwyr Slack caeth',
        help: "Argymhellwyd. ID defnyddwyr Slack wedi'u rhannu â phumedau."
      },
      MATTERMOST_URL: {
        label: 'URL gwasanaeth',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID defnyddwyr caeth',
        help: "Argymhellwyd. ID defnyddwyr Mattermost wedi'u rhannu â phumedau."
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserwer',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token mynediad'
      },
      MATRIX_USER_ID: {
        label: 'ID defnyddiwr bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID defnyddwyr Matrix caeth',
        help: "Argymhellwyd. ID defnyddwyr wedi'u rhannu â phumedau ar ffurf @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL porth signal-cli REST sy'n rhedeg."
      },
      SIGNAL_ACCOUNT: {
        label: 'Rhif ffôn',
        help: "Y rhif a gofrestru gyda'ch porth signal-cli."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Defnyddwyr Signal a ganiateir',
        help: "Argymhellir. Dynodydd Signal wedi'u hwybod ar wahân."
      },
      WHATSAPP_ENABLED: {
        label: 'Galluogi porth WhatsApp',
        help: 'Gosod yn awtomatig gan y troi isod. Gadael yn y gysyniad oni bai eich gwybod ei fod yn angenrheidiol.'
      },
      WHATSAPP_MODE: {
        label: 'Modd porth'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Defnyddwyr WhatsApp a ganiateir',
        help: "Argymhellir. Rhifau ffôn neu IDau WhatsApp wedi'u gwahanu â choma."
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Chwilio bachau gwe...',
    loading: "Wrthi'n llwytho bachau gwe...",
    loadFailed: 'Methodd bachau gwe lwytho',
    subscriptions: (count: number) => `Tanysgrifiadau (${count})`,
    hint: "Mae newidiadau i danysgrifiadau yn ail-lwytho'n awtomatig unwaith y bydd y derbynnydd yn rhedeg. Mae tanysgrifiadau anabl yn gwrthod digwyddiadau sy'n dod i mewn.",
    empty: 'Dim tanysgrifiadau webhook eto.',
    disabledTitle: "Derbynnydd webhook wedi'i anablu",
    disabledBody:
      "Mae webhooks yn blatfform porth eu hunain. Eu galluogi yma i dderbyn digwyddiadau HTTP sy'n dod i mewn; dim ond pan fydd tanysgrifiad yn danfon i Telegram, Discord, Slack neu sianel arall y mae angen sianeli sgwrsio.",
    enable: 'Galluogi webhooks',
    enabling: 'Yn galluogi...',
    enabled: (name: string) => `Wedi'i alluogi: "${name}"`,
    disabled: (name: string) => `Wedi'i anablu: "${name}"`,
    enableRow: 'Galluogi',
    disableRow: 'Anablu',
    delete: 'Dileu',
    deleting: "Wrthi'n dileu...",
    deleted: "Webhook wedi'i ddileu",
    deleteTitle: 'Dileu webhook',
    deleteDescPrefix: "Bydd hyn yn dileu'n barhaol",
    deleteDescSuffix: '. Ni ellir dadwneud hyn.',
    deleteFailed: (name: string) => `Methu dileu "${name}"`,
    toggleFailed: (name: string) => `Methu diweddaru "${name}"`,
    newSubscription: 'Tanysgrifiad newydd',
    restarting: 'Gateway yn ailgychwyn...',
    restartNeeded:
      "Mae webhooks wedi'u galluogi, ond mae angen ailgychwyn ar y gateway o hyd cyn y gall y derbynnydd ddod ar-lein.",
    restartGateway: 'Ailgychwyn gateway',
    restartingGateway: "Wrthi'n ailgychwyn...",
    restartFailed: (detail: string) => `Methodd ailgychwyn y porth${detail}`,
    enabledRestarting: "Webhooks wedi'u galluogi; gateway yn ailgychwyn...",
    all: '(oll)',
    deliverOnly: 'danfon yn unig',
    createdTitle: "Tanysgrifiad wedi'i greu",
    createdSecretHint: 'Copïwch y gyfrinach nawr — dim ond unwaith y caiff ei dangos.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Cyfrinach (dangosir unwaith)',
    done: 'Gorffen',
    fieldName: 'Enw',
    fieldNamePlaceholder: 'e.e. github-push',
    fieldDescription: 'Disgrifiad',
    fieldDescriptionPlaceholder: "Beth mae'r webhook hwn yn ei wneud (dewisol)",
    fieldEvents: 'Digwyddiadau',
    fieldEventsPlaceholder: "wedi'u gwahanu â choma, gadewch yn wag am bob un",
    fieldSkills: 'Sgiliau',
    fieldSkillsPlaceholder: "enwau sgiliau wedi'u gwahanu â choma (dewisol)",
    fieldDeliver: 'Danfon i',
    fieldDeliverOnly: 'Danfon y payload yn unig',
    fieldPrompt: 'Anogiad',
    fieldPromptPlaceholder: "Cyfarwyddiadau i'r asiant pan fydd y webhook hwn yn tanio (dewisol)",
    nameRequired: 'Enw yn ofynnol',
    create: 'Creu',
    creating: 'Yn creu...',
    created: "Wedi'i greu",
    createFailed: (detail: string) => `Methu creu: ${detail}`,
    copy: 'Copïo',
    deliverOptions: {
      log: 'Cofnod',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-bost',
      github_comment: 'Sylwad GitHub'
    }
  },
  profiles: {
    close: 'Cau proffiliau',
    nameHint: 'Llythrennau bach, digidau, cysylltnodau a thanlinellau. Rhaid dechrau gyda llythyren neu ddigid.',
    title: 'Proffiliau',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Chwilio proffiliau...',
    loading: 'Yn llwytho proffiliau...',
    newProfile: 'Proffil newydd',
    allProfiles: 'Holl broffiliau',
    showAllProfiles: 'Dangos holl broffiliau',
    switchToProfile: name => `Newid i ${name}`,
    manageProfiles: 'Rheoli proffiliau…',
    actionsFor: name => `Gweithredoedd ar gyfer ${name}`,
    color: 'Lliw…',
    colorFor: name => `Lliw ar gyfer ${name}`,
    setColor: color => `Gosod lliw ${color}`,
    autoColor: 'Awtomatig',
    noProfiles: 'Dim proffiliau eto.',
    selectPrompt: 'Dewiswch broffil i weld ei fanylion.',
    refresh: 'Adnewyddu proffiliau',
    refreshing: 'Yn adnewyddu proffiliau',
    default: 'rhagosodedig',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'amgylchedd',
    defaultBadge: 'Rhagosodedig',
    rename: 'Ailenwi',
    renameMenu: 'Ailenwi…',
    editSoul: 'Golygu SOUL.md…',
    copySetup: 'Copïo gosodiad',
    copying: 'Yn copïo...',
    modelLabel: 'Model',
    skillsLabel: 'Sgiliau',
    notSet: 'Heb ei osod',
    soulDesc: "Y prompt system a'r cyfarwyddiadau persona sydd wedi'u hymgorffori yn y proffil hwn.",
    soulOptional: 'dewisol',
    soulPlaceholder: mode => `Y prompt system / persona ar gyfer y proffil hwn.
Gadewch yn wag i gadw'r ${mode} diofyn.`,
    soulPlaceholderCloned: "wedi'i glonio",
    soulPlaceholderEmpty: 'gwag',
    unsavedChanges: 'Newidiadau heb eu cadw',
    loadingSoul: 'Yn llwytho SOUL.md...',
    emptySoul: "SOUL.md gwag — dechreuwch ysgrifennu'r persona...",
    saving: 'Yn cadw...',
    saveSoul: 'Cadw SOUL.md',
    deleteTitle: "Dileu'r proffil?",
    deleteDescPrefix: 'Bydd hyn yn dileu',
    deleteDescMid: 'a dileu ei',
    deleteDescSuffix: 'gyfeiriadur. Ni ellir dadwneud hyn.',
    deleting: 'Yn dileu...',
    createDesc: "Mae proffiliau'n amgylcheddau OpenAmer annibynnol: cyfluniad, sgiliau a SOUL.md ar wahân.",
    nameLabel: 'Enw',
    cloneFrom: 'Clonio o',
    cloneFromNone: 'Dim (gwag)',
    cloneFromDesc: "Yn copïo cyfluniad, sgiliau a SOUL.md o'r proffil ffynhonnell a ddewiswyd.",
    cloneFromDefault: "Clonio o'r diofyn",
    cloneFromDefaultDesc: "Copïo cyfluniad, sgiliau a SOUL.md o'ch proffil diofyn.",
    invalidName: hint => `Enw annilys. ${hint}`,
    nameRequired: "Mae enw'n ofynnol.",
    creating: 'Yn creu...',
    createAction: 'Creu proffil',
    renameTitle: 'Ailenwi proffil',
    renameDescPrefix: "Mae ailenwi'n diweddaru cyfeiriadur y proffil ac unrhyw sgriptiau lapio yn",
    renameDescSuffix: '.',
    newNameLabel: 'Enw newydd',
    renaming: 'Yn ailenwi...',
    created: 'Crëwyd proffil',
    renamed: 'Ailenwyd proffil',
    deleted: 'Dilewyd proffil',
    setupCopied: 'Copïwyd y gorchymyn gosod',
    soulSaved: "SOUL.md wedi'i gadw",
    failedLoad: 'Methwyd llwytho proffiliau',
    failedDelete: 'Methwyd dileu proffil',
    failedCopy: "Methwyd copïo'r gorchymyn gosod",
    failedLoadSoul: 'Methwyd llwytho SOUL.md',
    failedSaveSoul: 'Methwyd cadw SOUL.md',
    failedCreate: 'Methwyd creu proffil',
    failedRename: 'Methwyd ailenwi proffil'
  },
  cron: {
    close: 'Cau cron',
    title: "Tasgau wedi'u hamserlennu",
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Chwilio tasgau cron...',
    loading: "Wrthi'n llwytho tasgau cron...",
    states: {
      enabled: "wedi'i alluogi",
      scheduled: "wedi'i amserlennu",
      running: 'yn rhedeg',
      paused: "wedi'i saib",
      disabled: "wedi'i analluogi",
      error: 'gwall',
      completed: "wedi'i gwblhau"
    },
    deliveryLabels: {
      local: 'Y bwrdd gwaith hwn',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-bost'
    },
    scheduleLabels: {
      daily: 'Dyddiol',
      weekdays: "Dyddiau'r wythnos",
      weekly: 'Wythnosol',
      monthly: 'Misol',
      hourly: 'Bob awr',
      'every-15-minutes': 'Bob 15 munud',
      custom: 'Cyfaddas'
    },
    scheduleHints: {
      daily: 'Bob dydd am 9:00 yb',
      weekdays: 'Dydd Llun i Ddydd Gwener am 9:00 yb',
      weekly: 'Bob Dydd Llun am 9:00 yb',
      monthly: 'Y diwrnod cyntaf o bob mis am 9:00 yb',
      hourly: 'Ar ddechrau pob awr',
      'every-15-minutes': 'Bob 15 munud',
      custom: 'Cystrawen Cron neu iaith naturiol'
    },
    days: {
      '0': 'Dydd Sul',
      '1': 'Dydd Llun',
      '2': 'Dydd Mawrth',
      '3': 'Dydd Mercher',
      '4': 'Dydd Iau',
      '5': 'Dydd Gwener',
      '6': 'Dydd Sadwrn',
      '7': 'Dydd Sul'
    },
    dayFallback: value => `diwrnod ${value}`,
    everyDayAt: time => `Bob dydd am ${time}`,
    weekdaysAt: time => `Dyddiau'r wythnos am ${time}`,
    everyDayOfWeekAt: (day, time) => `Bob ${day} am ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Yn fisol ar ddydd ${dayOfMonth} am ${time}`,
    topOfHour: 'Ar ben pob awr',
    everyHourAt: minute => `Bob awr am :${minute}`,
    newCron: 'Cron newydd',
    emptyDescNew:
      "Trefnu anogwr i redeg ar fynegiad cron. Bydd OpenAmer yn ei redeg ac yn danfon y canlyniadau i'r gyrchfan a ddewiswch.",
    emptyDescSearch: 'Rhowch gynnig ar ymholiad chwilio ehangach.',
    emptyTitleNew: "Dim tasgau wedi'u hamserlennu eto",
    emptyTitleSearch: 'Dim cyfatebiadau',
    last: 'Diwethaf:',
    next: 'Nesaf:',
    noRuns: 'Dim rhediadau eto',
    manage: 'Rheoli',
    showRuns: 'Dangos rhediadau',
    hideRuns: 'Cuddio rhediadau',
    runHistory: 'Hanes rhediadau',
    actionsFor: title => `Gweithredoedd ar gyfer ${title}`,
    actionsTitle: 'Gweithredoedd tasg cron',
    resume: 'Ailgychwyn cron',
    pause: 'Oedi cron',
    resumeTitle: 'Ailgychwyn',
    pauseTitle: 'Oedi',
    triggerNow: 'Sbarduno nawr',
    edit: 'Golygu cron',
    deleteTitle: 'Dileu tasg cron?',
    deleteDescPrefix: 'Bydd hyn yn dileu',
    deleteDescSuffix: 'yn barhaol. Bydd yn stopio tanio ar unwaith.',
    deleting: 'Yn dileu...',
    resumed: 'Ailgychwynwyd cron',
    paused: 'Oedwyd cron',
    triggered: 'Sbardunwyd cron',
    deleted: 'Dilewyd cron',
    created: 'Crëwyd cron',
    updated: 'Diweddarwyd cron',
    failedLoad: 'Methwyd llwytho tasgau cron',
    failedUpdate: 'Methwyd diweddaru tasg cron',
    failedTrigger: 'Methwyd sbarduno tasg cron',
    failedDelete: 'Methwyd dileu tasg cron',
    failedSave: 'Methwyd cadw tasg cron',
    editTitle: 'Golygu tasg cron',
    createTitle: 'Tasg cron newydd',
    editDesc:
      "Diweddarwch yr amserlen, yr anogiad, neu'r targed cyflenwi. Bydd newidiadau'n gymwys yn y rhediad nesaf.",
    createDesc:
      'Trefnwch anogiad i redeg yn awtomatig. Defnyddiwch gystrawen cron neu ymadrodd naturiol fel "bob 15 munud".',
    nameLabel: 'Enw',
    namePlaceholder: 'Briff bore',
    promptLabel: 'Anogiad',
    promptPlaceholder: 'Crynhowch fy edafedd Slack heb eu darllen ac anfonwch y 5 uchaf ataf drwy e-bost...',
    frequencyLabel: 'Amledd',
    deliverLabel: 'Cyflenwi i',
    deliverNeedsHomeChannel: 'gosodwch sianel gartref yn gyntaf',
    modelLabel: 'Model',
    modelDefault: 'Rhagosodedig (model byd-eang)',
    customScheduleLabel: "Amserlen wedi'i addasu",
    customPlaceholder: "0 9 * * * neu ddyddiau'r wythnos am 9yb",
    customHint: 'Mynegiad cron, neu ymadroddion fel "bob awr" neu "ddyddiau\'r wythnos am 9yb".',
    optional: 'Dewisol',
    promptRequired: 'Mae anogiad yn ofynnol.',
    promptScheduleRequired: 'Mae anogiad ac amserlen yn ofynnol.',
    scheduleRequired: 'Mae angen amserlen.',
    scriptOnlyEditHint: 'Swydd sgript yn unig (dim prompt AI). ID y swydd:',
    saveChanges: 'Cadw newidiadau',
    createAction: 'Creu cron',
    tabs: {
      jobs: 'Swyddi',
      blueprints: 'Cynlluniau'
    },
    blueprints: {
      tab: 'Cynlluniau',
      startFrom: 'Dechrau o',
      custom: 'Cyfaddas',
      subtitle: 'Awtomatigau wedi eu paratoi',
      dialogDesc: 'Llenwch y manylion a drefnwch y.',
      scheduleIt: 'Rheoli',
      scheduling: 'Rheoli...',
      scheduled: "Cynllun wedi'i drefnu",
      loading: 'Llwytho cynlluniau...',
      failedLoad: 'Methwyd llwytho cynlluniau',
      emptyTitle: 'Dim cynlluniau ar gael',
      emptyDesc: 'Nid oes cynlluniau awtomataidd ar gael ar y backend hwn.'
    }
  },
  artifacts: {
    search: 'Chwilio am arfau...',
    refresh: 'Ail-lwytho arfau',
    refreshing: 'Ail-lwytho arfau',
    indexing: 'Mynegi arfau sesiwn diweddar',
    tabAll: 'Pob',
    tabImages: 'Delweddau',
    tabFiles: 'Ffeiliau',
    tabLinks: 'Dolenni',
    noArtifactsTitle: 'Heb ganfod arfau',
    noArtifactsDesc:
      'Bydd delweddau a allbwn ffeiliau wedi eu cynhyrchu yn ymddangos yma wrth i sesiynau eu cynhyrchu.',
    failedLoad: 'Methwyd llwytho arfau',
    openFailed: 'Methwyd agor',
    itemsImage: 'delweddau',
    itemsLink: 'dolenni',
    itemsFile: 'ffeiliau',
    itemsGeneric: 'eitemau',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} o ${total}`,
    goToPage: (itemLabel, page) => `Ewch i dudalen ${itemLabel} ${page}`,
    colTitleLink: 'Teitl dolen',
    colTitleFile: 'Enw',
    colTitleDefault: 'Teitl / enw',
    colLocationLink: 'URL',
    colLocationFile: 'Llwybr',
    colLocationDefault: 'Lleoliad',
    colSession: 'Sesiwn',
    kindImage: 'delwedd',
    kindFile: 'ffeil',
    kindLink: 'dolen',
    chat: 'Sgwrs',
    copyUrl: 'Copïo URL',
    copyPath: 'Copïo llwybr'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesiwn newydd',
      skills: 'Galluoedd',
      messaging: 'Negeseua',
      artifacts: 'Arteffactau'
    },
    searchAria: 'Chwilio sesiynau',
    searchPlaceholder: 'Chwilio sesiynau…',
    clearSearch: 'Clirio chwilio',
    noMatch: query => `Nid oes sesiynau sy'n cyd-fynd â “${query}”.`,
    results: 'Canlyniadau',
    pinned: "Wedi'u pinio",
    sessions: 'Sesiynau',
    cronJobs: 'Swyddi cron',
    groupAriaGrouped: 'Dangos sesiynau fel un rhestr',
    groupAriaUngrouped: 'Grwpio sesiynau yn ôl maes gwaith',
    showProjects: 'Dangos prosiectau',
    showSessions: 'Dangos sesiynau',
    groupTitleGrouped: 'Dadgrwpio sesiynau',
    groupTitleUngrouped: 'Grwpio yn ôl maes gwaith',
    allPinned: "Mae popeth yma wedi'i gilydd. Dadgilyddwch sgwrs i'w dangos yn y diweddar.",
    shiftClickHint: 'Shift-clicwch sgwrs i gilydd',
    noWorkspace: 'Dim maes gwaith',
    noProject: 'Dim prosiect',
    projectEmpty: 'Dim sesiynau eto',
    noSessions: 'Dim sesiynau eto',
    projects: {
      sectionLabel: 'Prosiectau',
      newButton: 'Prosiect newydd',
      createTitle: 'Prosiect newydd',
      createDesc: 'Enwi maes gwaith a ychwanegu un neu fwy o ffolderi.',
      renameTitle: 'Ailenwi prosiect',
      addFolderTitle: 'Ychwanegu ffolder',
      namePlaceholder: 'e.e. Skunkworks',
      foldersLabel: 'Ffolderi',
      ideaLabel: 'Syniad',
      ideaPlaceholder: "Am beth mae'r prosiect hwn? (wedi'i gadw i IDEA.md)",
      ideaGenerate: 'Cynhyrchu syniad',
      ideaGenerating: "Wrthi'n cynhyrchu…",
      ideaShuffle: 'Cymysgu templedi',
      noFolders: "Nid oes ffolderi wedi'u hychwanegu eto.",
      addFolder: 'Ychwanegu ffolder',
      primaryBadge: 'cynradd',
      removeFolder: 'Tynnu',
      create: 'Creu',
      menu: 'Gweithredoedd prosiect',
      menuRename: 'Ailenwi',
      menuAppearance: 'Ymddangosiad',
      noColor: 'Dim lliw',
      menuAddFolder: 'Ychwanegu ffolder',
      menuSetActive: 'Gosod yn weithredol',
      menuDelete: 'Dileu',
      reveal: 'Dangos mewn ffolder',
      copyPath: 'Copïo llwybr',
      removeFromSidebar: "Cuddio o'r bar ochr",
      createFailed: 'Methwyd creu prosiect',
      staleBackend:
        "Diweddarwch y backend OpenAmer i greu prosiectau — mae eich backend yn hen na'r ap bwrdd gwaith hwn (Gosodiadau → Diweddariadau → Backend).",
      deleteConfirm:
        "Mae hyn yn dileu'r prosiect wedi'i gadw o OpenAmer. Mae ffeiliau, repo git, a threfi gwaith yn aros heb eu newid.",
      startWork: 'Trefi gwaith newydd',
      newWorktreeTitle: 'Trefi gwaith newydd',
      newWorktreeDesc: "Enwi'r ffrwyth ar gyfer y trefi gwaith hwn.",
      branchPlaceholder: 'e.e. fy-fnod',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Chwilio am ffrwythi…',
      baseBranchNone: 'Heb ganfod ffrwythi',
      startWorkFailed: 'Methwyd creu trefi gwaith',
      convertBranch: 'Trosi ffrwyth…',
      convertBranchTitle: 'Trosi cangen',
      convertBranchDesc: "Agor canghennau sydd wedi'u gwirio allan, neu greu coeden waith ar gyfer cangen rydd.",
      convertBranchPlaceholder: 'Chwilio canghennau…',
      convertBranchInstead: 'Trosi cangen bresennol',
      branchOpenExisting: 'agor',
      branchSwitchHome: "newid i'r cartref",
      branchCreateWorktree: 'coeden waith newydd',
      branchesLoading: "Wrthi'n llwytho canghennau…",
      noBranches: 'Heb ddod o hyd i ganghennau',
      removeWorktree: 'Tynnu coeden waith',
      removeWorktreeFailed: 'Methu tynnu coeden waith (newidiadau heb eu hymrwymo?)',
      removeWorktreeConfirm:
        "Tynnwch ef o git (yn dileu'r cyfeiriadur coeden waith; mae'r gangen yn aros), neu dim ond cuddio'r lôn o'r bar ochr a gadael y goeden waith ar y disg.",
      removeWorktreeDirty:
        "Mae newidiadau heb eu cyflwyno yn y goeden waith hon. Ei ddileu'n orfodol (yn taflu'r newidiadau hynny), neu dim ond cuddio'r lôn a'i chadw ar y disg.",
      forceRemove: "Dileu'n orfodol",
      enter: label => `Agor ${label}`,
      reorder: label => `Ail-drefnu ${label}`,
      toggle: label => `Toglu ${label} sesiynau`,
      back: 'Holl brosiectau'
    },
    newSessionIn: label => `Sesiwn newydd yn ${label}`,
    showMoreIn: (count, label) => `Dangos ${count} yn rhagor yn ${label}`,
    loading: "Wrthi'n llwytho…",
    loadMore: 'Llwytho mwy',
    loadCount: step => `Llwytho ${step} yn rhagor`,
    row: {
      pin: 'Pinio',
      unpin: 'Dad-binio',
      copyId: 'Copïo ID',
      export: 'Allforio',
      branchFrom: 'Cangen',
      rename: 'Ailenwi',
      archive: 'Archifo',
      newWindow: 'Ffenestr newydd',
      hideTabBar: "Cuddio'r bar tabiau",
      openInNewTab: 'Agor mewn tab newydd',
      openInSplit: 'Agor mewn hollt',
      copyIdFailed: 'Methu copïo ID y sesiwn',
      actionsFor: title => `Gweithredoedd ar gyfer ${title}`,
      sessionActions: 'Gweithredoedd sesiwn',
      sessionRunning: 'Sesiwn yn rhedeg',
      needsInput: 'Angen eich mewnbwn',
      waitingForAnswer: 'Yn aros am eich ateb',
      finishedUnread: 'Wedi gorffen — heb ei ddarllen',
      backgroundRunning: 'Tasg gefndir yn rhedeg',
      handoffOrigin: platform => `Wedi'i drosglwyddo o ${platform}`,
      ownedByProfile: profile => `Proffil: ${profile}`,
      renamed: 'Wedi ailenwi',
      renameFailed: 'Ailenwi wedi methu',
      renameTitle: 'Ailenwi sesiwn',
      renameDesc: "Rhowch deitl cofiadwy i'r sgwrs hon. Gadewch yn wag i glirio.",
      untitledPlaceholder: 'Sesiwn heb deitl',
      untitledChat: id => `Sgwrs ${id}`,
      ageNow: 'nawr',
      ageDay: 'd',
      ageHour: 'a',
      ageMin: 'mun'
    },
    dateDivider: {
      today: 'Yn gynharach heddiw',
      yesterday: 'Ddoe',
      thisWeek: 'Yn gynharach yr wythnos hon',
      lastWeek: 'Wythnos diwethaf',
      thisMonth: 'Yn gynharach y mis hwn'
    }
  },
  composer: {
    message: 'Neges',
    wakingProfile: profile => `Yn deffro ${profile}…`,
    placeholderStarting: 'Yn dechrau OpenAmer...',
    placeholderReconnecting: 'Yn ailgysylltu â OpenAmer…',
    placeholderFollowUp: 'Anfon neges ddilynol',
    newSessionPlaceholders: [
      "Beth ydyn ni'n ei adeiladu?",
      'Rhowch dasg i OpenAmer',
      'Beth sydd ar eich meddwl?',
      'Disgrifiwch beth sydd ei angen arnoch',
      "Beth ddylen ni fynd i'r afael ag ef?",
      'Gofyn unrhyw beth',
      'Dechrau gyda nod'
    ],
    followUpPlaceholders: [
      'Anfon dilyniant',
      'Ychwanegu mwy o gyd-destun',
      "Mireinio'r cais",
      'Beth sydd nesaf?',
      'Dal ati',
      'Gwthio ymhellach',
      'Addasu neu barhau'
    ],
    startVoice: 'Dechrau sgwrs lais',
    queueMessage: 'Ciwio neges',
    steer: "Llywio'r rhediad presennol",
    stop: 'Stopio',
    send: 'Anfon',
    speaking: 'Yn siarad',
    transcribing: 'Yn trawsgrifio',
    thinking: 'Yn meddwl',
    muted: 'Wedi tewi',
    listening: 'Yn gwrando',
    muteMic: "Tewi'r meicroffon",
    unmuteMic: "Dad-dewi'r meicroffon",
    stopListening: 'Stopio gwrando ac anfon',
    stopShort: 'Stopio',
    endConversation: 'Diweddu sgwrs lais',
    endShort: 'Gorffen',
    stopDictation: 'Stopio arddweud',
    transcribingDictation: 'Yn trawsgrifio arddweud',
    voiceDictation: 'Arddweud llais',
    speakReplies: 'Darllen atebion yn uchel',
    stopSpeakingReplies: 'Stop darllen atebion yn uchel',
    lookupLoading: 'Yn chwilio…',
    lookupNoMatches: 'Dim golitebion.',
    lookupTry: 'Ceisiwch',
    lookupOr: 'neu',
    commonCommands: 'Gorchmynion cyffredin',
    hotkeys: 'Allweddi cyrllo',
    helpFooter: 'agored y panel llawn · backspace i ddifrao',
    commandDescs: {
      '/help': 'rhestr lawn o gorchmynion + allweddi',
      '/clear': 'dechrau sesiwn newydd',
      '/resume': 'ailgymeru sesiwn flaenorol',
      '/details': 'rheoli lefel manylion transgrif',
      '/copy': 'copïo dillisawd neu neges y cynorthwyr olaf',
      '/quit': 'caogi openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'cyfeirio at ffeiliau, folderi, urliau, git',
      'composer.slash': 'palet gorchmynion slash',
      'composer.help': 'y help cyflym hwn (dileu i ddifrao)',
      'composer.sendNewline': 'anfon · Shift+Enter am linell newydd',
      'composer.sendQueued': 'anfon y tro nesaf yn y cysgod',
      'keybinds.openPanel': 'oll allweddi cyrllo',
      'composer.cancel': 'cau popover · cansla rhedeg',
      'composer.history': 'cylcho popover / hanes'
    },
    attachUrlTitle: 'Ymawsgu URL',
    attachUrlDesc: "Bydd OpenAmer yn nocio'r dudalen ac yn ei gynnwys fel cyd-destun ar gyfer y tro hwn.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Cynnwys yr URL llawn, e.e. ',
    attach: 'Ymawsgu',
    queued: count => `${count} Yn y ciw`,
    queuedPaused: count => `${count} Yn y ciw — wedi oedi`,
    attachmentOnly: 'Tro ymawsgu yn unig',
    emptyTurn: 'Tro gwag',
    attachments: count => `${count} atodiad${count === 1 ? '' : 's'}`,
    editingInComposer: 'Yn golygu yn y cyfansodwr',
    editingQueuedInComposer: 'Yn golygu tro cysgod yn y cyfansodwr',
    queueEdit: 'Golygu',
    queueSendNext: 'Nesaf',
    queueSend: 'Anfon',
    queueDelete: 'Dileu',
    queueResume: 'Ailgymeru',
    queueResumeTip: 'Ymssdainiwyd gan Stop — ailgymerwch anfon y troau cysgod',
    queueStuckTitle: 'Neges cysgod heb ei hanfon',
    queueStuckBody: "Llwyddai tro cysgod i ffail i anfon. Mae'n dal yn y cysgod — ceisiwch ei hanfon eto.",
    previewUnavailable: 'Rhagolwg ddim ar gael',
    previewLabel: label => `Rhagolwg ${label}`,
    couldNotPreview: label => `Allai rhagwelys ${label}`,
    removeAttachment: label => `Dileu ${label}`,
    dictating: 'Yn dyfarnu',
    preparingAudio: 'Yn paratoi sain',
    speakingResponse: 'Yn siarad ymateb',
    readingAloud: 'Yn darllen yn uchel',
    themeSuggestions: 'Awgrymiadau thema ddesctop',
    noMatchingThemes: "Dim themâu sy'n golygu.",
    themeTryPre: 'Ceisiwch ',
    themeTryPost: '.',
    attachLabel: 'Ymawsgu',
    files: 'Ffeiliau…',
    folder: 'Ffolder…',
    images: 'Lluniau…',
    pasteImage: 'Gludo llun',
    url: 'URL…',
    promptSnippets: 'Rhagryniadau prompt…',
    tipPre: 'Awgrym: tepex ',
    tipPost: 'i gyfeirio at ffeiliau yn y llinell.',
    snippetsTitle: 'Rhagryniadau prompt',
    snippetsDesc: "Dewiswch prompt cychwyn i'w bostio yn y cyfansodwr.",
    dropFiles: "Rhopwch ffeiliau i'w ymawsgu",
    dropSession: "Gollwng i gysylltu'r sgwrs hon",
    snippets: {
      codeReview: {
        label: 'Adolygiad cod',
        description: 'Archwiliwch y newid presennol am atchweliadau, achosion ymyl a gollwyd, a phrofion ar goll.',
        text: 'Adolygwch hwn am bygiau, atchweliadau, a phrofion ar goll.'
      },
      implementationPlan: {
        label: 'Cynllun gweithredu',
        description: "Amlinellwch ddull cyn cyffwrdd â chod er mwyn i'r diff aros yn ffocysedig.",
        text: 'Gwnewch gynllun gweithredu cryno cyn newid cod.'
      },
      explainThis: {
        label: 'Eglurwch hwn',
        description: "Ewch drwy sut mae'r cod dethol yn gweithio a chysylltwch â'r prif ffeiliau.",
        text: 'Esboniwch sut mae hyn yn gweithio a phwyntiwch fi at y prif ffeiliau.'
      }
    },
    promptLab: {
      title: 'Labordy promptiau',
      description: 'Chwiliwch, porwch yn ôl pwnc, neu gadwch eich promptiau eich hunain.',
      searchPlaceholder: 'Darganfod promptiau',
      saved: "Promptiau wedi'u cadw",
      savedEmpty: "Dim promptiau wedi'u cadw eto",
      topicsTitle: 'Pynciau',
      showLess: 'Dangos llai',
      showMore: 'Dangos mwy',
      filterAll: 'Pob un',
      filterCore: 'OpenAmer',
      filterOwn: 'Fy rhai i',
      empty: 'Dim prompt yn cyfateb',
      emptyHint: 'Dewiswch bwnc arall neu gliriwch y chwiliad.',
      newPrompt: 'Prompt newydd',
      newPromptTitle: 'Teitl',
      newPromptBody: 'Testun prompt gyda [deiliaid lle]',
      savePrompt: 'Cadw prompt',
      cancelPrompt: 'Canslo',
      bookmark: 'Nodnodi prompt',
      unsavePrompt: 'Tynnu nodnod',
      removePrompt: 'Dileu prompt',
      suggestedByCore: 'Awgrymwyd gan OpenAmer',
      createdByYou: 'Crëwyd gennych chi',
      insertHint: 'ar brompt yn ei fewnosod yn y cyfansoddwr',
      topics: {
        analyze: 'Dadansoddi',
        ask: 'Gofyn',
        assist: 'Cynorthwyo',
        followUp: 'Dilynol',
        code: 'Cod',
        create: 'Creu',
        edit: 'Golygu',
        learn: 'Dysgu',
        optimize: 'Optimeiddio',
        personalize: 'Personoli',
        prepare: 'Paratoi',
        troubleshoot: 'Achosodi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Cymharu'r dadansoddiad â chynorthwy AI â'r dadansoddiad man ar gyfer [purpose]: cryfderau, pethau a gwelir, a pha fethod sy'n gorau ar gyfer pa achos.",
          title: 'Cymharu AI â dadansoddiad man ar gyfer'
        },
        'compare-options': {
          body: "Rhestrwch rhinweddau a anfanteision [Option A] a [Option B] ar gyfer [project] yn erbyn yr un meiniadau, yna argymhellwch un gyda'r rheswm.",
          title: 'Pwysau dewisiadau A a B'
        },
        'compare-history': {
          body: "Cymharu sut y perfformiodd [projects or approaches] dros [time range] a thynnu'r gwersi sy'n dal i berthyn.",
          title: 'Cymharu perfformiad y gorffennol'
        },
        'summarize-differences': {
          body: "Crynodeb o'r gwahaniaeth allweddol rhwng [tool 1] a [tool 2] ar gyfer [use case] mewn tabl: gallu, cost, ymdrech, risg.",
          title: 'Crynodeb o wahaniaeth yr offer'
        },
        'root-cause': {
          body: "Dadansoddwch [symptom] a gwahanwch yr achos gwreiddiol oddi wrth yr effeithiau ochr. Enwch ar gyfer pob damwaith y prawf a fyddai'n ei ddadymuno.",
          title: "Gwahanu'r achos oddi wrth y symptom"
        },
        'measure-claim': {
          body: "Mwyn fy hafwl yw [claim]. Diffiniwch y mesur man union a fyddai'n ei brofi neu ei ddadymuno, yna rhedwch ef ac adroddwch y rhif.",
          title: 'Trosi hafwl yn mesur'
        },
        'clarify-scope': {
          body: "Cyn i chi roi [task] ar waith, gofynnwch y pum cwestiwn y byddai eu hatebau'n newid y dylun fwyaf.",
          title: 'Eglurwch cyn adeiladu'
        },
        'challenge-assumptions': {
          body: "Rhestrwch bob tybiaeth y mae'r cynllun hwn yn ei gwneud am [area]. Nodwch pa rai sydd wedi'u gwirio a pha rai sy'n ddyfalu.",
          title: 'Datgelwch dybiaethau cudd'
        },
        'whats-missing': {
          body: 'Beth sydd ar goll yma i alw [goal] yn gyflawn? Enwch fylchau mewn tystiolaeth, profion, dogfennau a thrin gwallau ar wahân.',
          title: 'Beth sydd dal ar goll'
        },
        'decision-record': {
          body: "Ysgrifennwch gofnod penderfyniad byr ar gyfer [decision]: cyd-destun, opsiynau a ystyriwyd, y dewis, canlyniadau, a beth fyddai'n ei wrthdroi.",
          title: 'Ysgrifennwch gofnod penderfyniad'
        },
        'second-opinion': {
          body: "Gweithredwch fel adolygydd amheugar o [plan or code]. Ble byddech chi'n betio y bydd yn torri gyntaf, a beth yw'r amddiffyniad rhataf yn erbyn hynny?",
          title: 'Cael ail farn'
        },
        'plan-my-day': {
          body: "Trefnwch y gwaith agored yn y prosiect hwn yn ôl effaith a dewiswch y tri pheth y dylwn eu gwneud heddiw, gyda'r rheswm dros bob un.",
          title: 'Cynllunio fy niwrnod'
        },
        'summarize-thread': {
          body: "Crynhowch y sgwrs hon: penderfyniadau a wnaed, cwestiynau agored, a'r hyn sy'n digwydd nesaf. Cadwch o dan 150 gair.",
          title: 'Crynhowch yr edefyn hwn'
        },
        'draft-reply': {
          body: "Drafftiwch ateb i [message] yn fy llais: byr, ffeithiol, dim llenwi. Enwch yr un peth rwy'n dal ei angen ganddynt.",
          title: 'Drafftio ateb'
        },
        checklist: {
          body: 'Trowch [goal] yn rhestr wirio â threfn gyda cham gwirio ar gyfer pob eitem, fel na ellir nodi dim byd yn gyflawn heb dystiolaeth.',
          title: 'Trowch hwn yn rhestr wirio'
        },
        'meeting-notes': {
          body: "Trowch y nodiadau hyn yn eitemau gweithredu gyda pherchennog a'r cam nesaf, yna rhestrwch yr hyn sydd heb ei benderfynu o hyd.",
          title: "Nodiadau'n weithredoedd"
        },
        'resume-work': {
          body: "Darllenwch gyflwr presennol y prosiect hwn a dweud wrthyf yn union ble wnaethom stopio, beth sydd wedi'i wirio, a'r un cam nesaf.",
          title: 'Ailgydio ble wnaethom stopio'
        },
        'find-open-todos': {
          body: 'Chwiliwch y prosiect hwn am TODO, FIXME a llwybrau cod hanner gorffenedig, yna graddiwch nhw yn ôl risg os cânt eu gadael.',
          title: 'Dod o hyd i bethau heb eu cwblhau'
        },
        'recap-session': {
          body: 'Arolygwch y sesiwn ddiwethaf ar [topic]: beth newidiodd ar y ddisg, beth oedd dim ond yn honiad, a beth sydd angen prawf o hyd.',
          title: "Arolwg o'r sesiwn ddiwethaf"
        },
        'catch-up-changes': {
          body: 'Dangoswch i mi beth newidiodd yn y repo hwn ers [date or commit] a gwahanu newidiadau ymddygiad oddi wrth ailstrwythuro a fformatio.',
          title: 'Diweddarwch ar y newidiadau'
        },
        'restore-context': {
          body: "Ailadeiladwch fy nghyd-destun ar gyfer [task] o'r repo a'r nodiadau: beth mae'n wneud, sut mae'n cael ei brofi, a ble mae'n torri fel arfer.",
          title: 'Adfer fy nghyd-destun'
        },
        'code-review': {
          body: "Adolygwch y newid presennol am gwyroiadau, achosion cyferbyniol wedi'u gadael a phrofiadau coll. Adroddwch y canfyddiadau yn ôl disgreif, gyda'r ffeil a'r llinell.",
          title: 'Adolygiad cod'
        },
        'implementation-plan': {
          body: 'Ysgrifennwch gynllun gweithredu byr cyn cyffwrdd y cod: ffeiliau, trefn y newidiadau, risgiau, a sut mae pob cam yn cael ei wirio.',
          title: 'Cynllun gweithredu'
        },
        'explain-this': {
          body: "Esboniwch sut mae hyn yn gweithio a phwyswch fi at y ffeiliau allweddol: pwynt mynd, llwybr data, a'r rhan nad yw'n amlwg.",
          title: 'Esboniwch y cod hwn'
        },
        'write-tests': {
          body: "Ysgrifennwch y profiadau sydd ar goll i'r newid hwn, gan gynnwys un sy'n methu cyn y gwaith. Rhowch nhw a dangoswch yr allbwn.",
          title: 'Ysgrifennwch y profiadau coll'
        },
        'find-bug': {
          body: 'Canfynnwch pam mae [symptom] yn digwydd. Ffurfiwch un amrybiol ar y tro, profwch neu laddwch ef gyda mesur, a dim ond wedyn newidwch y cod.',
          title: 'Canfynnwch y gwall'
        },
        'tighten-diff': {
          body: "Gwynebwch y newid hwn yn y diff lleiaf sy'n datrys y broblem. Rhestrwch beth y byddech yn ei adael ymlaen a pham.",
          title: 'Cadwch y diff yn fach'
        },
        'scaffold-feature': {
          body: 'Adeiladwch [feature] o ben i ben: model data, pwynt mynd, profiadau a dogfennau. Enwch bob ffeil yr ydych yn creu.',
          title: 'Adeiladwch nodwedd'
        },
        'write-readme': {
          body: "Ysgrifennwch README ar gyfer y prosiect hwn: beth mae'n wneud, sut i'w redeg, sut i wirio ei fod yn gweithio, a'r terfynau hysbys.",
          title: 'Ysgrifennwch y README'
        },
        'api-endpoint': {
          body: 'Ychwanegwch pwynt terfyn ar gyfer [resource]: llwybr, dilysu, achosion gwall a phrofiad ar gyfer pob achos. Dilynwch y patrymau presennol.',
          title: 'Ychwanegwch pwynt terfyn'
        },
        'ui-component': {
          body: "Adeiladwch [component] gyda'r rhannau sylfaenol presennol: cyflynnau ar gyfer llwytho, gwag, gwall a llawn, ynghyd â mynediad byfysell.",
          title: 'Adeiladwch gydran UI'
        },
        'sample-data': {
          body: "Cynhyrwch data enghraifft realistig ar gyfer [entity]: 20 rhes sy'n amlygu'r achosion cyferbyniol y mae'r UI'n rhaid eu goroesi.",
          title: 'Cynhyrwch data enghraifft'
        },
        'rename-across': {
          body: 'Ai enw [old name] yn [new name] ym mhob man y caiff ei ddefnyddio, gan gynnwys tests, docs a config. Dangoswch y rhestr cyn golygu.',
          title: 'Ai enw ar draws y codebase'
        },
        'extract-function': {
          body: "Estyn [block] i mewn i swyddogaeth enwedig gyda thest. Cadwch ymddygiad yr un fath a dywedwch pam mae'r enw'n gywir.",
          title: 'Estyn swyddogaeth'
        },
        'migrate-api': {
          body: 'Migreiddio [call site] i [new API]. Rhestriwch bob gwahaniaeth ymddygiad a choverwch bob un gyda thest.',
          title: "Migreiddio i'r API newydd"
        },
        'update-deps': {
          body: "Diweddaru [dependency] i'r fersiwn compatible newest, rhedeg y gwirio, a rhoi adroddiad ar beth a dymchwelodd gyda'r diff a gywiriodd ef.",
          title: 'Diweddaru dependencies'
        },
        'format-pass': {
          body: "Rhedeg y fformatwr ar [path] fel commit ar wahân felly mae'r newid real nesaf yn ddarnodol. Profiwch bod y diff yn fformatiad yn unig.",
          title: 'Pas fformatiad yn unig'
        },
        'tour-codebase': {
          body: "Rhowch tour darllen o'r codebase hwn i mi: y pum ffail sy'n esbonio'r rhan fwyaf ohono, yn yr order cywir, gyda sentence un ar gyfer pob un.",
          title: "Tour o'r codebase"
        },
        'teach-concept': {
          body: "Dysgwch [concept] i mi gan ddechrau o beth rwy'n ei wybod eisoes am [related thing], gyda huni enghraifft weithredol a huni trap.",
          title: "Dysgu'r concept"
        },
        'trace-dataflow': {
          body: "Olrhain [value] o ble mae'n dyngu'r system i ble mae'n cael ei storio a'i renderio. Enwch bob cam yn ôl ffail a swyddogaeth.",
          title: 'Olrhain llif y data'
        },
        'quiz-me': {
          body: "Quizwch fi ar [topic] gyda phum cwestiwn sy'n mynd yn hergyrbaid, yna esboniwch y rhai rwy'n methu eu hateb.",
          title: 'Quizwch fi'
        },
        'reading-list': {
          body: "Rhowch restr darllen fer i mi ar [topic]: ffynnonau primary yn gyntaf, ar gyfer pob un beth mae'n ei ateb a beth nid yw'n ei ateb.",
          title: 'Curate rhestr darllen'
        },
        'profile-hotpath': {
          body: "Profile [path or function] a henwiwch y tair cost uchaf gyda rhifau. Na newidwch ddim nes bod y mesuriad wedi'i ailadrodd.",
          title: "Profile'r hot path"
        },
        'reduce-tokens': {
          body: "Dattai cost tokenau [prompt or request] hanner ffordd heb golli'r rhannau sy'n newid yr ateb. Dangoswch y cyn a'r efail.",
          title: 'Lleihau cost tokenau'
        },
        'cache-plan': {
          body: "Dylunio'r cache ar gyfer [call]: allwedd, invalidation, risg staleness a'r test sy'n profi na all darllen stale ddigwydd.",
          title: 'Ychwaneg cache'
        },
        'query-tuning': {
          body: "Gwneud [query] yn gyflymach a dangos y cynllun cyn ac ar ôl. Os nad yw'r cynllun yn newid, dywed hynny a stopio.",
          title: "Tuneio'r ymholiad"
        },
        'bundle-size': {
          body: "Esboniwch beth wnaeth [bundle] dyfu [size] a'i dynnu heb newid ymddwyniad. Prawf y gwahaniaeth maint.",
          title: "Contractio'r bundle"
        },
        'set-tone': {
          body: "O'r amser ymlaen, ateb yn [tone, e.g. blunt and short]. Cadw'r cod a'r commitiau yn Saesneg.",
          title: "Sefyddu'r llais"
        },
        'set-format': {
          body: "Ateb gyda'r canlyniad yn gyntaf, yna dim mwy na thri llinell ategol. Dim rhagflor, dim crynodeb ar ddiwedd.",
          title: "Sefydlu'r fformat ateb"
        },
        'define-boundaries': {
          body: 'Cofrestrwch y rheolau hyn ar gyfer y prosiect hwn: bob amser [do this], byth [do that]. Cewch eu cymhwyso heb ofyn eto.',
          title: "Diffinio'r hyn i'w wneud a'r hyn i'w beidio"
        },
        'remember-context': {
          body: "Storiwch hyn fel cyd-destun parhaol: [fact]. Defnyddiwch ef mewn sesiynau'r dyfodol heb ofyn.",
          title: 'Cofrestrwch y cyd-destun hwn'
        },
        'explain-my-style': {
          body: "Darllenwch fy negesedd diweddaf a disgrifiwch fy ffordd o weithio mewn pum pwynt, yna dywedwch i mi beth y dylech newid i'w addio.",
          title: 'Darllenwch fy ffordd o weithio'
        },
        'release-checklist': {
          body: "Ysgrifennwch rhestr gwirio'r rhyddhau ar gyfer [version]: beth sydd wedi'i wirio, beth sy'n cael ei ryddhau, beth sy'n cael ei gyhoeddi, a'r cychwyn ymchwyth.",
          title: "Rhestr gwirio'r rhyddhau"
        },
        'migration-plan': {
          body: "Ysgrifennwch cynllun mudo ar gyfer [change]: trefn y camau, beth sy'n rhedeg ddwywaith yn ddiogel, a sut i wirio pob cam.",
          title: 'Cynllun mudo'
        },
        'test-plan': {
          body: "Ysgrifennwch cynllun profi ar gyfer [feature]: yr achosion sy'n bwysig, un prawf yr un, a phrawf yr un fyddai'n ei ysgrifennu yn gyntaf.",
          title: 'Cynllun profi'
        },
        'risk-register': {
          body: "Rhestrwch risgiau [plan] gyda tebygoldeb, effaith a'r signal cychwynnos rhad ar gyfer pob un.",
          title: 'Cofrestr risgiau'
        },
        'rollback-plan': {
          body: "Ysgrifennwch cynllun ymchwyth ar gyfer [change]: camau manwl yn ôl, pa ddata sy'n rhaid ei gadw, a sut i brawf bod yr ymchwyth wedi gweithio.",
          title: 'Cynllun ymchwyth'
        },
        'debug-repro': {
          body: 'Adeiladwch yr atgynhyrchiad lleiaf o [bug] a dangoswch ei fod yn methu. Dim trwsio nes bod yr atgynhyrchiad yn ddibynadwy.',
          title: 'Adeiladwch atgynhyrchiad'
        },
        'read-stacktrace': {
          body: "Darllenwch yr olyniad stac hwn, enwch y ffrâm gyntaf sy'n perthyn i ni, a dywedwch ym mha gyflwr yr oedd y cod ar y pwynt hwnnw.",
          title: 'Darllenwch yr olyniad stac'
        },
        'flaky-test': {
          body: "Darganfyddwch pam mae [test] yn ansad: ai amseru, cyflwr a rennir, neu'r amgylchedd? Adroddwch y dystiolaeth, yna trwsiwch yr achos.",
          title: 'Dofiwch brawf ansad'
        },
        'env-diff': {
          body: "Cymharwch yr amgylchedd lle mae [thing] yn gweithio â'r un lle mae'n methu: fersiynau, llwybrau, newidynnau amgylchedd, caniatadau.",
          title: 'Cymharwch amgylcheddau'
        },
        'recover-state': {
          body: "Mae'r cyflwr hwn wedi torri: [symptom]. Pennwch beth sy'n dal yn gyfan, gwnewch gopi wrth gefn, yna trwsiwch gydag un cam gwiriadwy ar y tro.",
          title: 'Adferwch gyflwr sydd wedi torri'
        }
      }
    }
  },
  statusStack: {
    agents: 'Asiantau',
    background: count => `${count} Cefndir`,
    subagents: count => `${count} Isasiant${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tasgau ${done}/${total}`,
    running: 'Yn rhedeg',
    stop: 'Stopio',
    dismiss: 'Cau',
    exit: code => `gadael ${code}`,
    coding: {
      title: 'Coeden waith',
      noBranch: 'Dim cangen',
      detached: 'datgysylltiedig',
      clean: 'Glân',
      changed: count => `${count} wedi newid`,
      ahead: count => `${count} ar y blaen`,
      behind: count => `${count} y tu ôl`,
      review: 'Adolygu',
      close: 'Cau',
      openChanges: 'Agor Newidiadau',
      openFile: 'Agor Ffeil',
      stage: 'Llwyfannu',
      unstage: 'Dadlwyfannu',
      stageAll: 'Llwyfannu popeth',
      viewAsTree: 'Gweld fel coeden',
      viewAsList: 'Gweld fel rhestr',
      revert: 'Gwrthdroi',
      revertAll: 'Gwrthdroi popeth',
      revertConfirm: "Dileu newidiadau i'r ffeil hon a'i hadfer i'r cyflwr ymrwymedig? Ni ellir dadwneud hyn.",
      revertAllConfirm: "Dileu pob newid ac adfer ffeiliau i'r cyflwr ymrwymedig? Ni ellir dadwneud hyn.",
      staged: "Wedi'i lwyfannu",
      noChanges: 'Dim newidiadau',
      notRepo: "Nid yw'n ystorfa git",
      noDiff: "Dim gwahaniaeth i'w ddangos",
      scopeUncommitted: 'Heb ei ymrwymo',
      scopeBranch: 'Cangen',
      scopeLastTurn: 'Tro diwethaf',
      commit: 'Ymrwymo',
      commitAndPush: 'Ymrwymo a Gwthio',
      commitPlaceholder: 'Neges (⌘↵ i ymrwymo)',
      generateCommitMessage: 'Cynhyrchu neges ymrwymo',
      stopGenerating: 'Atal cynhyrchu',
      createPr: 'Creu PR',
      openPr: 'Agor PR',
      ghMissing: 'Gosod y GitHub CLI (gh) a mewngofnodi i agor PRs',
      agentShip: 'Gofyn i OpenAmer agor PR',
      agentShipPrompt:
        "Adolygu'r newidiadau cyfredol, eu hymrwymo gyda neges ymrwymo gonfensiynol glir, gwthio'r gangen, ac agor cais tynnu.",
      newBranch: 'Cangen newydd',
      branchOffFrom: base => `Cangen newydd o ${base}`,
      switchTo: branch => `Newid i ${branch}`,
      switchFailed: branch => `Methu newid i ${branch}`,
      worktrees: 'Coedwaith'
    }
  },
  updates: {
    stages: {
      idle: 'Yn paratoi…',
      prepare: 'Yn paratoi…',
      fetch: 'Yn llwytho i lawr…',
      pull: 'Bron yno…',
      pydeps: 'Yn gorffen…',
      update: 'Yn diweddaru OpenAmer…',
      rebuild: "Yn ailadeiladu'r ap bwrdd gwaith…",
      restart: 'Ailgychwyn OpenAmer…',
      done: 'Diweddariad wedi cwblhau',
      manual: "Diweddaru o'ch terfynell",
      guiSkew: "Diweddaru'r ap bwrdd gwaith",
      error: "Diweddariad wedi'i oedi"
    },
    checking: 'Chwilio am ddiweddariadau…',
    checkFailedTitle: 'Methu gwirio am ddiweddariadau',
    tryAgain: 'Ceisio eto',
    notAvailableTitle: 'Diweddariad ddim ar gael',
    unsupportedMessage: 'Ni all y fersiwn hon o OpenAmer ddiweddaru ei hun o fewn yr ap.',
    connectionRetry: 'Gwiriwch eich cysylltiad a cheisiwch eto.',
    latestBody: 'Rydych ar y fersiwn ddiweddaraf.',
    latestBodyBackend: 'Mae’r gefnfa ar y fersiwn ddiweddaraf.',
    allSetTitle: 'Mae popeth yn barod',
    availableTitle: 'Diweddariad newydd ar gael',
    availableBody: 'Mae fersiwn newydd o OpenAmer yn barod i’w osod.',
    availableTitleBackend: 'Diweddariad i’r gefnfa ar gael',
    availableBodyBackend: 'Mae fersiwn mwy newydd o gefnfa OpenAmer gysylltiedig yn barod i’w osod.',
    availableBodyNoChangelog:
      'Mae fersiwn mwy newydd yn barod. Nid yw nodiadau rhyddhau ar gael ar gyfer y math hwn o osodiad.',
    updateNow: 'Diweddaru nawr',
    maybeLater: 'Efallai nes ymlaen',
    moreChanges: count => `+ ${count} newid ychwanegol${count === 1 ? '' : 's'} wedi'i chynnwys.`,
    manualTitle: "Diweddarwch o'ch teriminal",
    manualBody:
      "Rydych wedi gosod OpenAmer o'r llinell orchestr, felly bydd diweddariadau'n rhedeg yno hefyd. Pastiwch hyn i'ch teriminal:",
    manualPickedUp: "Bydd OpenAmer yn cymeri'r fersiwn newydd y tro nesaf y byddwch yn ei lansio.",
    guiSkewTitle: 'Diweddarwch yr ap bwrdd dros y dydd',
    guiSkewBody:
      "Diweddarwyd y system y tu ôl, ond ni chnewyddwyd y pecyn ap bwrdd dros y dydd hwn. Diweddarwch neu ailsodwch ap bwrdd dros y dydd OpenAmer (eich AppImage / .deb / .rpm) i gyd-fio â'r system y tu ôl.",
    copy: 'Copïo',
    copied: 'Copïwyd',
    done: 'Wedi gorffen',
    applyingBody:
      "Bydd diweddariwr OpenAmer yn cymryd dros mewn ffenestr ei hun ac yn ailagor OpenAmer yn awtomatig pan fydd wedi gorffen. Peidiwch â chefn ag ailagor OpenAmer eich hun tra mae'n diweddaru.",
    applyingBodyBackend:
      "Mae'r system y tu ôl pell yn cymryd y diweddariad ac yn ailddechrau. Bydd OpenAmer yn cysylltu'n awtomatig eto pan fydd y system y tu ôl wedi dechrau.",
    applyingClose: "Bydd y ffenestr hon yn cau tra mae'r diweddariad yn rhedeg, a bydd OpenAmer yn ailagor o droedd.",
    errorTitle: 'Ni orffennodd y diweddariad',
    errorBody: 'Dim problem — ni chollwyd dim. Gallwch geisio eto nawr.',
    notNow: 'Dim nawr',
    applyStatus: {
      preparing: 'Yn diweddaru’r gweinydd cefn…',
      pulling: 'Mae’r gweinydd cefn yn diweddaru…',
      restarting: 'Mae’r gweinydd cefn yn ailgychwyn i lwytho’r diweddariad…',
      notAvailable: 'Nid yw’r diweddariad ar gael ar gyfer y gweinydd cefn hwn.',
      failed: 'Methodd diweddariad y gweinydd cefn.',
      noReturn: 'Ni ddaeth y gweinydd cefn yn ôl ar-lein. Efallai na chwblhaodd y diweddariad — gwiriwch westeiwr cefn.'
    },
    appErrors: {
      updateLocked:
        'Ataliwyd y diweddariad: mae ffenestr OpenAmer arall neu derfynell sy’n rhedeg openamer yn cadw’r gosodiad hwn ar agor. Caewch hi a cheisiwch eto.',
      updateFailed: 'Ni chwblhaodd y diweddariad. Dim problem — ni chollwyd dim. Gallwch geisio eto nawr.'
    }
  },
  install: {
    stageStates: {
      pending: 'Yn aros',
      running: "Wrthi'n gosod",
      succeeded: 'Wedi gorffen',
      skipped: 'Hepgorwyd',
      failed: 'Methwyd'
    },
    oneTimeTitle: 'Mae OpenAmer angen gosodiad untro',
    unsupportedDesc: platform =>
      `Nid yw gosodiad awtomatig ar y lansiad cyntaf ar gael ar ${platform} eto. Agorwch Derfynell a rhedwch y gorchymyn isod, yna ailgychwynnwch yr ap hwn. Bydd lansiadau dilynol yn hepgor y cam hwn.`,
    installCommand: 'Gorchymyn gosod',
    copyCommand: "Copïo'r gorchymyn",
    viewDocs: 'Gweld dogfennau gosod',
    installTo: 'Gosodir i',
    retryAfterRun: "Rwyf wedi'i redeg -- ceisio eto",
    setupChoiceTitle: 'Sefydlu OpenAmer ar y Bwrdd Gwaith',
    setupChoiceDesc:
      "Cysylltwch yr ap hwn â gydwal OpenAmer yr ydych chi'n ei redeg eisoes, neu gosodwch OpenAmer yn lleol ar y cyfrifiadur hwn.",
    connectExistingTitle: 'Cysylltu â OpenAmer presennol',
    connectExistingShort: 'Cysylltu presennol',
    connectExistingDesc:
      'Defnyddiwch gefndir pellach gyda thocyn sesiwn neu fewngofnodiad porwr. Ni fydd unrhyw osodiad lleol yn cychwyn.',
    installLocalTitle: 'Gosod OpenAmer yn lleol',
    installLocalDesc:
      'Llwythwch OpenAmer i lawr, creuwch ei amgylchedd Python, a rhedegwch y gefndir ar y cyfrifiadur hwn.',
    localStartUnavailable: 'Ni ellir cychwyn yr osodiad lleol. Ail-dechreuwch OpenAmer Desktop a geisiwch eto.',
    remoteSetupTitle: 'Cysylltu â OpenAmer presennol',
    remoteSetupDesc:
      'Nodwch eich URL y gydwal. Bydd OpenAmer Desktop yn darganfod a oes angen tocyn neu fewngofnodiad porwr.',
    remoteUrlTitle: 'URL y Gydwal',
    remoteUrlDesc: "Defnyddiwch URL sylfaenol y gydwal OpenAmer, gan gynnwys https:// pan fo'n bellach.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Darganfod uwchreolaeth y gydwal...',
    probeError: 'Ni ellir cyrraedd y gydwal OpenAmer hwnnw.',
    identityProvider: 'eich darparwr hunaniaeth',
    authTitle: 'Uwchreolaeth',
    authNeedsOauth: provider => `Mewngofnodiwch gyda ${provider} cyn profi'r gydwal hwn.`,
    authSignedIn: 'Cwblhawyd fewngofnodiad y porwr.',
    connected: 'Wedi cysylltu',
    signIn: 'Mewngofnodi',
    signInWith: provider => `Mewngofnodi gyda ${provider}`,
    enterUrlFirst: 'Nodwch URL gydwal yn gyntaf.',
    signInIncomplete: 'Caewyd y ffenestr fewngofnodi cyn i uwchreolaeth gyrraedd ei phen.',
    tokenTitle: 'Tocyn sesiwn',
    tokenDesc: 'Gludwch y tocyn sesiwn o ffeil .env y gydwal pellach.',
    pasteSessionToken: 'Gludo tocyn sesiwn',
    incompleteSignInTest: "Mewngofnodiwch cyn profi'r gydwal OAuth hwn.",
    incompleteTokenTest: "Nodwch docyn sesiwn cyn profi'r gydwal hwn.",
    testConnection: 'Profi cysylltiad',
    testSucceeded: (baseUrl, version) => `Wedi cysylltu â ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Cymhwyso a chysylltu eto',
    backToSetup: 'Yn ôl',
    failedTitle: 'Methwyd yr osodiad',
    settingUpTitle: 'Gosod Agent OpenAmer',
    finishingTitle: 'Gorffen',
    failedDesc:
      "Methwyd un o gamau'r osodiad. Ar Windows, gall hyn ddigwydd os yw llun arall o OpenAmer CLI neu Desktop yn rhedeg. Stopiwch unrhyw fynediadau OpenAmer sy'n rhedeg, yna geisiwch eto. Gwiriwch y manylion isod neu log y desktop i'r trawsgrifiad llawn.",
    activeDesc:
      "Mae hwn yn osodiad unwaith. Mae'r osodiwr OpenAmer yn llwytho cymorthodau a chyfuno eich peiriant. Bydd lanceddau dilynol yn hepgor y cam hwn.",
    progress: (completed, total) => `${completed} o ${total} cam wedi'u cwblhau`,
    currentStage: stage => ` -- nawr: ${stage}`,
    fetchingManifest: 'Llwytho manifest yr osodiwr...',
    error: 'Gwall',
    hideOutput: 'Cuddio allbwn yr osodiwr',
    showOutput: 'Dangos allbwn yr osodiwr',
    lines: count => `${count} llinell${count === 1 ? '' : 's'}`,
    noOutput: 'Dim allbwn eto.',
    cancelling: 'Canslo...',
    cancelInstall: 'Canslo osod',
    transcriptSaved: 'Cofnodwyd y trawsgrifiad llawn i',
    copiedOutput: 'Copiwyd!',
    copyOutput: 'Copïo allbwn',
    reloadRetry: 'Ail-lwytho a geisio eto'
  },
  onboarding: {
    headerTitle: 'Gadewch i ni eich gosod gydag Asiant OpenAmer',
    headerDesc: "Cysylltwch ddarparwr model i ddechrau sgwrsio. Mae'r rhan fwyaf o opsiynau'n cymryd un clic.",
    preparingInstall: "Mae OpenAmer yn gorffen gosod. Fel arfer mae'n cymryd llai na munud ar y tro cyntaf.",
    starting: 'Yn cychwyn OpenAmer…',
    lookingUpProviders: 'Yn chwilio am ddarparwyr...',
    collapse: 'Crebachu',
    otherProviders: 'Darparwyr eraill',
    haveApiKey: 'Mae gen i allwedd API',
    chooseLater: 'Dewisaf ddarparwr yn ddiweddarach',
    recommended: 'A argymhellir',
    connected: 'Wedi cysylltu',
    featuredPitch: 'Un tanysgrifiad, 300+ o fodelau blaenllaw — y ffordd a argymhellir i redeg OpenAmer',
    fireworksPitch: 'API model uniongyrchol — modelau blaenllaw a gynhelir gan Fireworks',
    openRouterPitch: 'Un allwedd, cannoedd o fodelau — diofyn cadarn',
    apiKeyOptions: {
      fireworks: {
        short: 'API model uniongyrchol',
        description: 'Mynediad uniongyrchol at fodelau a gynhelir gan Fireworks AI.'
      },
      openrouter: {
        short: 'un allwedd, llawer o fodelau',
        description: 'Yn cynnal cannoedd o fodelau y tu ôl i un allwedd. Diofyn da ar gyfer gosodiadau newydd.'
      },
      openai: {
        short: 'Modelau dosbarth GPT',
        description: 'Mynediad uniongyrchol at fodelau OpenAI.'
      },
      gemini: {
        short: 'Modelau Gemini',
        description: 'Mynediad uniongyrchol i modelau Google Gemini.'
      },
      xai: {
        short: 'Modelau Grok',
        description: 'Mynediad uniongyrchol i modelau xAI Grok.'
      },
      local: {
        short: 'hunan-gostwyd',
        description:
          'Cyfeirwch OpenAmer at bwynt penodol OpenAI-cymhwysol lleol neu hunan-gostwyd (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Yn ôl i fewngofnodi',
    getKey: 'Cael allwedd',
    replaceCurrent: 'Amnewid y gwerth presennol',
    pasteApiKey: 'Gludo allwedd API',
    localApiKeyPlaceholder: 'Allwedd API (opsiynol — dim ond os yw eich pwynt penodol yn gofyn am un)',
    couldNotSave: "Methu cadw'r tystlythyr.",
    connecting: "Wrthi'n cysylltu",
    update: 'Diweddaru',
    flowSubtitles: {
      pkce: "Yn agor eich porwr i fewngofnodi, yna'n parhau yma",
      device_code: "Yn agor tudalen ddilysu yn eich porwr — mae OpenAmer yn cysylltu'n awtomatig",
      external: "Mewngofnodwch unwaith yn eich terfynell, yna dewch yn ôl i'r sgwrs"
    },
    startingSignIn: provider => `Wrthi'n dechrau mewngofnodi ar gyfer ${provider}...`,
    verifyingCode: provider => `Wrthi'n dilysu eich cod gyda ${provider}...`,
    connectedProvider: provider => `${provider} wedi cysylltu`,
    connectedPicking: provider => `${provider} wedi cysylltu. Wrthi'n dewis model diofyn...`,
    signInFailed: 'Methodd mewngofnodi. Rhowch gynnig arall arni.',
    pickDifferentProvider: 'Dewiswch ddarparwr gwahanol',
    signInWith: provider => `Mewngofnodi gyda ${provider}`,
    openedBrowser: provider => `Fe wnaethom agor ${provider} yn eich porwr.`,
    authorizeThere: 'Awdurdodwch OpenAmer yno.',
    copyAuthCode: "Copïwch y cod awdurdodi a'i gludo isod.",
    pasteAuthCode: 'Gludo cod awdurdodi',
    reopenAuthPage: 'Ail-agor tudalen awdurdodi',
    autoBrowser: provider =>
      `Fe wnaethom agor ${provider} yn eich porwr. Awdurdodwch OpenAmer yno a byddwch yn cael eich cysylltu'n awtomatig — dim i'w gopïo na'i ludo.`,
    reopenSignInPage: 'Ail-agor tudalen mewngofnodi',
    waitingAuthorize: 'Yn aros i chi awdurdodi...',
    externalPending: provider =>
      `Mae ${provider} yn mewngofnodi drwy ei CLI ei hun. Rhedwch y gorchymyn hwn mewn terfynell, yna dewch yn ôl a dewiswch "Rwyf wedi mewngofnodi":`,
    signedIn: 'Wedi mewngofnodi',
    deviceCodeOpened: provider => `Fe wnaethom agor ${provider} yn eich porwr. Rhowch y cod hwn yno:`,
    reopenVerification: 'Ail-agor tudalen ddilysu',
    copy: 'Copïo',
    defaultModel: 'Model rhagosodedig',
    freeTier: 'Haen am ddim',
    pro: 'Proffesiynol',
    free: 'Am ddim',
    price: (input, output) => `${input} i mewn / ${output} allan fesul Mtok`,
    change: 'Newid',
    startChatting: 'Dechrau',
    docs: provider => `${provider} dogfennau`
  },
  modelPicker: {
    title: 'Newid model',
    current: 'cyfredol:',
    unknown: '(anhysbys)',
    search: 'Hidlo darparwyr a modelau...',
    noModels: "Dim modelau wedi'u canfod.",
    addProvider: 'Ychwanegu darparwr',
    loadFailed: 'Methu llwytho modelau',
    noAuthenticatedProviders: "Dim darparwyr wedi'u dilysu.",
    pro: 'Proffesiynol',
    proNeedsSubscription: 'Mae modelau Pro angen tanysgrifiad OpenAmer taledig.',
    free: 'Am ddim',
    freeTier: 'Haen am ddim',
    priceTitle: 'Pris mewnbwn / allbwn fesul miliwn o docynnau',
    wasPrice: 'oedd'
  },
  modelVisibility: {
    title: 'Modelau',
    search: 'Chwilio modelau',
    noAuthenticatedProviders: "Dim darparwyr wedi'u dilysu.",
    addProvider: 'Ychwanegu darparwr…'
  },
  shell: {
    windowControls: 'Rheolaethau ffenestr',
    paneControls: 'Rheolaethau paen',
    appControls: 'Rheolaethau ap',
    modelMenu: {
      search: 'Chwilio modelau',
      noModels: "Dim modelau wedi'u canfod",
      editModels: 'Golygu Modelau…',
      refreshModels: 'Adnewyddu Modelau',
      fast: 'Cyflym'
    },
    modelOptions: {
      noOptions: 'Dim opsiynau ar gyfer y model hwn',
      options: 'Opsiynau',
      thinking: 'Meddwl',
      fast: 'Cyflym',
      effort: 'Ymdrech',
      minimal: 'Lleiaf',
      low: 'Isel',
      medium: 'Canolig',
      high: 'Uchel',
      xhigh: 'Uchel Iawn',
      max: 'Uchaf',
      ultra: 'Eithafol',
      updateFailed: 'Methodd diweddaru opsiwn y model',
      fastFailed: "Methodd diweddaru'r modd cyflym"
    },
    gatewayMenu: {
      gateway: 'Porth',
      connected: 'Wedi cysylltu',
      connecting: 'Yn cysylltu',
      offline: 'All-lein',
      inferenceReady: 'Casgliad yn barod',
      inferenceNotReady: 'Casgliad ddim yn barod',
      checkingInference: "Wrthi'n gwirio casgliad",
      disconnected: 'Wedi datgysylltu',
      openSystem: 'Agor panel system',
      connection: label => `Cysylltiad: ${label}`,
      recentActivity: 'Gweithgarwch diweddar',
      viewAllLogs: 'Gweld yr holl logiau →',
      messagingPlatforms: 'Platfformau negeseuon'
    },
    approvalMode: {
      title: 'Modd cymeradwyo',
      ariaLabel: mode => `Modd cymeradwyo: ${mode}`,
      manual: 'Â llaw',
      manualDescription: "Gofyn cyn gweithredoedd sy'n gofyn am gymeradwyaeth",
      smart: 'Clyfar',
      smartDescription: 'Asesu gweithredoedd yn awtomatig a gofyn pan fo angen',
      off: 'I ffwrdd',
      offDescription: 'Rhedeg heb anogiadau cymeradwyo'
    },
    statusbar: {
      unknown: 'anhysbys',
      restart: 'ailgychwyn',
      update: 'diweddaru',
      updateInProgress: 'Diweddariad ar y gweill',
      commitsBehind: (count, branch) => `${count} ymrwymiad${count === 1 ? '' : 's'} ar ôl ${branch}`,
      desktopVersion: version => `OpenAmer Bwrdd Gwaith v${version}`,
      backendVersion: version => `Cefnfa v${version}`,
      clientLabel: version => `cleient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Anghysbell: ${host}`,
      connectionCloud: host => `Cwmwl: ${host}`,
      connectionCloudTooltip: host => `Wedi cysylltu â OpenAmer Cwmwl yn ${host} · cliciwch i reoli`,
      connectionSshTooltip: host => `Wedi cysylltu dros SSH â ${host} · cliciwch i reoli`,
      connectionRemoteTooltip: host => `Wedi cysylltu â backend o bell ${host} · cliciwch i reoli`,
      backendLabel: version => `backend fersiwn ${version}`,
      commit: sha => `ymrwymiad ${sha}`,
      branch: branch => `cangen ${branch}`,
      closeCommandCenter: "Cau'r Ganolfan Rheoli",
      openCommandCenter: 'Agor y Ganolfan Rheoli',
      showTerminal: 'Dangos terfynell',
      hideTerminal: 'Cuddio terfynell',
      gateway: 'Porth',
      gatewayReady: 'yn barod',
      gatewayNeedsSetup: 'angen gosod',
      gatewayChecking: 'yn gwirio',
      gatewayConnecting: 'yn cysylltu',
      gatewayOffline: 'allfline',
      gatewayRestarting: 'yn ailgychwyn…',
      gatewayTitle: 'Statws gwysodInference OpenAmer',
      agents: 'Asiantiaid',
      closeAgents: 'Cau asiantiaid',
      openAgents: 'Agor asiantiaid',
      subagents: count => `${count} is-asiant${count === 1 ? '' : 's'}`,
      failed: count => `${count} wedi methu`,
      running: count => `${count} yn rhedeg`,
      cron: 'Amserlennu',
      openCron: 'Agor swyddi Cron',
      webhooks: 'Hooki gwe',
      openWebhooks: 'Agor hooki gwe',
      starmap: 'Graf cof',
      openStarmap: 'Agor graf cof',
      turnRunning: 'Yn rhediad',
      currentTurnElapsed: 'Amser y tro cyfredol wedi mynegu',
      contextUsage: 'Defnyddio cyd-destun',
      contextUsagePanel: {
        categories: {
          conversation: 'Sgwrs',
          mcp: 'MCP',
          memory: 'Cof',
          rules: 'Rheolau',
          skills: 'Sgiliau',
          subagent_definitions: 'Diffiniadau is-asiantiaid',
          system_prompt: 'Prompt system',
          tool_definitions: 'Diffiniadau offer'
        },
        empty: 'Nid oes data cyd-destun eto',
        loading: "Yn llwytho'r dadansoddiad…",
        percentFull: percent => `${percent}% Llawn`,
        title: 'Defnyddio cyd-destun',
        tokenSummary: (used, max) => `${used} / ${max} Tocynnau`
      },
      openContextUsage: 'Agor dadansoddiad defnyddio cyd-destun',
      session: 'Sesiwn',
      runtimeSessionElapsed: 'Amser sesiwn y rhediad wedi mynegu',
      yoloOn:
        "YOLO ymlaen — yn cymeradwyo gorchmynion peryglus yn awtomatig. Cliciwch i'w ddiffodd. Mae Shift+clic yn ei doglo'n fyd-eang.",
      yoloOff:
        "YOLO i ffwrdd — cliciwch i gymeradwyo gorchmynion peryglus yn awtomatig. Mae Shift+clic yn ei doglo'n fyd-eang.",
      modelNone: 'dim',
      noModel: 'dim model',
      switchModel: 'Newid model',
      openModelPicker: 'Agor dewisydd model',
      modelPinned: "wedi'i binio gennych chi; mae sgyrsiau newydd yn defnyddio hwn yn lle rhagosodiad y Gosodiadau",
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Bar ochr dde',
    panelsAria: 'Panelau bar ochr dde',
    files: 'System ffeiliau',
    terminal: 'Terfynell',
    noFolderSelected: "Dim ffolder wedi'i dewis",
    changeCwdTitle: 'Newid cyfeiriadur gwaith',
    remotePickerTitle: 'Dewis ffolder o bell',
    remotePickerDescription: 'Pori ffolderi ar y cefn cysylltiedig.',
    remotePickerSelect: 'Dewis ffolder',
    folderTip: cwd => `${cwd} — cliciwch i newid ffolder`,
    openFolder: 'Agor ffolder',
    refreshTree: "Adnewyddu'r goeden",
    collapseAll: 'Cwympo pob ffolder',
    previewUnavailable: 'Rhagolwg ddim ar gael',
    couldNotPreview: path => `Methu rhagweld ${path}`,
    noProjectTitle: 'Dim prosiect',
    noProjectBody: 'Agorwch brosiect i bori ei ffeiliau ac adolygu newidiadau.',
    noProjectOpen: 'Dim prosiect ar agor',
    noDiffs: 'Dim gwahaniaethau',
    unreadableTitle: 'Anarllenadwy',
    unreadableBody: error => `Methu darllen y ffolder hon (${error}).`,
    emptyTitle: 'Gwag',
    emptyBody: "Mae'r ffolder hwn yn wag.",
    treeErrorTitle: 'Gwall coed',
    treeErrorBody: "Cafodd coed ffeiliau wall wrth gyhoeddi'r ffolder hwn.",
    tryAgain: 'Ceisiw eto',
    loadingTree: "Yn llwytho'r coed ffeiliau",
    loadingFiles: "Wrthi'n llwytho ffeiliau",
    terminalHide: 'Cuddio terfynell',
    terminalsAria: 'Terfynellau',
    terminalNew: 'Terfynell newydd',
    terminalCloseOthers: 'Cau eraill',
    terminalCloseAll: 'Cau popeth',
    addToChat: 'Ychwanegu at y sgwrs'
  },
  preview: {
    tab: 'Rhagolwg',
    closeTab: label => `Cau ${label}`,
    closeOthers: 'Cau eraill',
    closeToRight: "Cau i'r dde",
    closeAll: 'Cau popeth',
    closePane: "Cau'r paen rhagolwg",
    loading: "Wrthi'n llwytho rhagolwg",
    unavailable: 'Rhagolwg ddim ar gael',
    opening: "Wrthi'n agor...",
    hide: 'Cuddio',
    openPreview: 'Agor rhagolwg',
    openInBrowser: 'Agor yn y porwr',
    linkHint: '⌘/Ctrl-cliciwch ar gyfer paen rhagolwg',
    sourceLineTitle: "Cliciwch i ddewis · Shift-gliciwch i estyn · llusgwch i'r cyfansoddwr",
    source: 'FFYNHONNELL',
    renderedPreview: 'RHAGOLWG',
    diff: 'GWAHANIAETH',
    unknownSize: 'maint anhysbys',
    binaryTitle: 'Mae hyn yn edrych fel ffeil ddeuaidd',
    binaryBody: label => `Gall rhagolwg o ${label} ddangos testun annarllenadwy.`,
    largeTitle: "Mae'r ffeil hon yn fawr",
    largeBody: (label, size) => `Mae ${label} yn ${size}. Bydd OpenAmer ond yn dangos y 512 KB cyntaf.`,
    previewAnyway: 'Dangos rhagolwg beth bynnag',
    truncated: 'Yn dangos y 512 KB cyntaf.',
    noInlineTitle: 'Dim rhagolwg mewnlin',
    noInlineBody: mimeType => `Gellir atodi ${mimeType || 'This file type'} fel cyd-destun o hyd.`,
    edit: 'Golygu',
    editing: 'Yn golygu',
    unsavedChanges: 'Newidiadau heb eu cadw',
    saveFailed: message => `Methu cadw: ${message}`,
    diskChangedTitle: 'Newidiodd y ffeil ar y disg',
    diskChangedBody:
      "Mae'r ffeil hon wedi newid ers i chi ei hagor. Trosysgrifennu â'ch fersiwn, neu daflu eich golygiadau ac ail-lwytho?",
    overwrite: 'Trosysgrifennu',
    discardReload: 'Taflu ac ail-lwytho',
    console: {
      deselect: 'Dad-ddewis cofnod',
      select: 'Dewis cofnod',
      copyFailed: 'Methu copïo allbwn y consol',
      copyEntry: 'Copïwch yr eitem hwn',
      sendEntry: 'Anfonwch yr eitem hwn i sgwrs',
      messages: count => `${count} negeseuon consol`,
      resize: 'Newid maint y consolf rhagolwg',
      title: 'Consolf Rhagolwg',
      selected: count => `${count} wedi’u dewis`,
      sendToChat: 'Anfon i sgwrs',
      copySelected: "Copïwch yr hyn a ddewiswyd i'r clipfwrdd",
      copyAll: "Copïwch yr holl beth i'r clipfwrdd",
      copy: 'Copïo',
      clear: 'Clirio',
      empty: 'Nid oes negeseuon consolf eto.',
      promptHeader: 'Consolf rhagolwg:',
      sentTitle: 'Anfonwyd i sgwrs',
      sentMessage: count => `${count} cofnod log${count === 1 ? 'y' : 'ies'} wedi’i ychwanegu at y cyfansoddwr`
    },
    web: {
      appFailedToBoot: "Methwyd i lansio'r app rhagolwg",
      serverNotFound: 'Gweinydd heb ei ganfod',
      failedToLoad: "Methwyd llwytho'r rhagolwg",
      tryAgain: 'Ceisio eto',
      restarting: 'Mae OpenAmer yn ailgychwyn...',
      askRestart: 'Gofynnwch i OpenAmer ailgychwyn y gweinydd',
      lookingRestart: taskId => `Mae OpenAmer yn chwilio am weinydd rhagolwg i ailgychwyn (${taskId})`,
      restartingTitle: 'Yn ailgychwyn gweinydd y rhagolwg',
      restartingMessage: 'Mae OpenAmer yn gweithio yn y cefndir. Gwyliwch gonsol y rhagolwg i weld cynnydd.',
      startRestartFailed: message => `Methu cychwyn ailgychwyn y gweinydd: ${message}`,
      restartFailed: 'Methodd ailgychwyn y gweinydd',
      hideConsole: 'Cuddio consol y rhagolwg',
      showConsole: 'Dangos consol y rhagolwg',
      hideDevTools: 'Cuddio DevTools y rhagolwg',
      openDevTools: 'Agor DevTools y rhagolwg',
      finishedRestarting: message =>
        `Mae OpenAmer wedi gorffen ailgychwyn y gweinydd rhagolwg${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Methwyd ailgychwyn y gweinydd: ${message}`,
      unknownError: 'gwall anhysbys',
      restartedTitle: 'Ailgychwynnwyd gweinydd y rhagolwg',
      reloadingNow: "Yn ail-lwytho'r rhagolwg nawr.",
      restartFailedTitle: 'Methodd ailgychwyn y rhagolwg',
      restartFailedMessage: 'Nid oedd OpenAmer yn gallu ailgychwyn y gweinydd.',
      stillWorking:
        'Mae OpenAmer yn dal i weithio, ond nid yw canlyniad ailgychwyn wedi cyrraedd eto. Efallai bod gorchymyn y gweinydd yn rhedeg yn y blaendir.',
      workspaceReloading: "Newidiodd y gweithle, yn ail-lwytho'r rhagolwg",
      fileChanged: url => `Newidwyd ffeil, yn ail-lwytho'r rhagolwg: ${url}`,
      filesChanged: (count, url) => `${count} o newidiadau ffeil, yn ail-lwytho'r rhagolwg: ${url}`,
      watchFailed: message => `Methu teimlo'r ffeil rhagolwg: ${message}`,
      moduleMimeDescription:
        "Mae sgriptiau modiwl yn cael eu cyflwyno â'r math MIME anghywir. Fel arfer mae hyn yn golygu bod gweinydd ffeil statig yn cyflwyno ap Vite/React yn lle gweinydd datblygu'r prosiect.",
      loadFailedConsole: (code, message) => `Methwyd llwytho${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Nid oedd modd cyrraedd tudalen y rhagolwg.',
      openTarget: url => `Agor ${url}`,
      fallbackTitle: 'Rhagolwg'
    }
  },
  zones: {
    showHeader: 'Dangos pennawd',
    hideHeader: 'Cuddio pennawd',
    minimize: 'Lleihau',
    restore: 'Adfer',
    closeRunningTitle: "Cau tab sy'n rhedeg?",
    closeRunningBody:
      "Mae'r sgwrs hon yn dal i weithio (neu'n aros ar eich mewnbwn). Mae cau'r tab yn ei guddio — mae'r sesiwn yn cadw ei gynnydd a gellir ei agor eto o'r bar ochr.",
    closeRunningConfirm: 'Cau tab',
    closeOthers: 'Cau eraill',
    closeToRight: "Cau i'r dde",
    closeAll: 'Cau popeth',
    newSessionTab: 'Tab sesiwn newydd',
    split: dir => `Rhannu ${dir}`,
    move: dir => `Symud ${dir}`,
    dirUp: 'i fyny',
    dirDown: 'i lawr',
    dirLeft: "i'r chwith",
    dirRight: "i'r dde",
    pluginDisabled: pluginId => `Analluogwyd y plugin "${pluginId}"`,
    pluginDisabledBody: "Ail-galluogi mewn Gosodiadau → Pluginau i ddod â'r panel yn ôl.",
    missingPane: paneId => `panel ar goll: ${paneId}`,
    editTitle: 'Cynlluniau',
    editHint: 'Dewiswch gynllun, neu lusgo paneli rhwng ardalau. Clicwch dde ar ardal i rannu.',
    reset: 'Ailosod',
    templates: 'Templedau',
    custom: 'Personol',
    newGridLayout: 'Cynllun greidd newydd',
    saveCurrentAs: "Cadw'r trefn presennol fel templed",
    nameLayoutPlaceholder: "Enw'r cynllun hwn…",
    deletePreset: name => `Dileu ${name}`,
    zoneEditorTitle: 'Golygydd ardal',
    editorHintPre: 'clic i rannu · ',
    editorHintPost: " yn troi'r llinell · lusgo dros ardalau i gyfuno · lusgo ymylon a rennir i newid maint",
    templateColumns: 'Colofnau',
    templateRows: 'Rhesi',
    templateGrid: 'Greidd',
    templatePriority: 'Blaenoriaeth',
    zoneTag: index => `parth ${index}`,
    mergeZones: count => `Cyfuno ${count} ardalau`,
    customZoneName: count => `Ardal ${count} addasiedig`,
    layoutNamePlaceholder: fallback => `Enw'r cynllun (${fallback})`,
    saveApply: 'Cadw a chymhwyso',
    notExpressible: "Mae'r trefniant hwn yn cydgloi (olwyn bin) — ni ellir ei fynegi fel holltiadau nythog eto",
    zoneCount: count => `${count} parth`
  },
  assistant: {
    thread: {
      loadingSession: 'Yn llwytho sesiwn',
      showEarlier: 'Dangos negeseuon cynharach',
      loadingResponse: 'Mae OpenAmer yn llwytho ymateb',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Yn meddwl',
      today: time => `Heddiw, ${time}`,
      yesterday: time => `Ddoe, ${time}`,
      copy: 'Copïo',
      refresh: 'Adnewyddu',
      moreActions: 'Mwy o weithredoedd',
      branchNewChat: 'Cangen mewn sgwrs newydd',
      dismissError: "Diystyru'r gwall",
      readAloudFailed: 'Methodd darllen yn uchel',
      preparingAudio: "Wrthi'n paratoi sain...",
      stopReading: 'Stopio darllen',
      readAloud: 'Darllen yn uchel',
      editMessage: "Golygu'r neges",
      expandMessage: "Ehangu'r neges",
      scrollToBottom: "Sgrolio i'r gwaelod",
      stop: 'Stopio',
      restorePrevious: 'Adfer y pwynt gwirio blaenorol',
      restoreCheckpoint: 'Adfer pwynt gwirio',
      restoreFromHere: "Adfer pwynt gwirio — ailredeg o'r anogwr hwn",
      restoreTitle: "Adfer i'r pwynt gwirio hwn?",
      restoreBody:
        "Mae popeth ar ôl yr anogwr hwn yn cael ei dynnu o'r sgwrs, ac mae'r anogwr yn rhedeg eto o'r fan hon.",
      restoreConfirm: 'Adfer ac ailredeg',
      restoreNext: 'Adfer y pwynt gwirio nesaf',
      goForward: 'Mynd ymlaen',
      sendEdited: "Anfon neges wedi'i golygu",
      attachingFile: 'Yn atodi…'
    },
    approval: {
      gatewayDisconnected: "Nid yw porth OpenAmer wedi'i gysylltu",
      sendFailed: 'Methwyd anfon ymateb cymeradwyaeth',
      run: 'Rhedeg',
      command: 'Gorchymyn',
      moreOptions: 'Mwy o opsiynau cymeradwyaeth',
      allowSession: "Caniatáu'r sesiwn hon",
      alwaysAllowMenu: 'Caniatáu bob amser…',
      jumpToApproval: 'Cymeradwyaeth angenrheidiol',
      reject: 'Gwrthod',
      alwaysTitle: "Caniatáu'r gorchymyn hwn bob amser?",
      alwaysDescription: pattern =>
        `Mae hyn yn ychwanegu patrwm “${pattern}” at eich rhestr caniatáu barhaol (~/.openamer/config.yaml). Ni fydd OpenAmer yn gofyn eto am orchmynion fel hyn — yn y sesiwn hon nac mewn unrhyw un yn y dyfodol.`,
      alwaysAllow: 'Caniatáu bob amser'
    },
    clarify: {
      notReady: "Nid yw'r cais eglur yn barod eto",
      gatewayDisconnected: "Nid yw'r porth OpenAmer wedi'i gysylltu",
      sendFailed: 'Methu anfon ymateb eglur',
      loadingQuestion: 'Llwytho cwestiwn…',
      other: 'Arall (teipiwch eich ateb)',
      placeholder: 'Teipiwch eich ateb…',
      skip: 'Hylid',
      skipped: "Wedi'i hylio",
      continueLabel: 'Parhau',
      lateAnswer: (question, choice) => `Ynghylch: "${question}" — fy ateb: ${choice}`,
      lateAnswerTip: 'Amluniwch y ateb hwn fel neges dilynol',
      lateAnswerHint: "Nid yw'r cyfleuster hon bellach yn aros. Dewiswch opsiwn i'w hmluniad fel neges dilynol."
    },
    tool: {
      code: 'Cod',
      copyCode: 'Copïo cod',
      renderingImage: 'Yn ymyrryd delwedd',
      copyOutput: 'Copïo allbwn',
      copyCommand: 'Copïo gorchymyn',
      copyContent: 'Copïo cynnwys',
      copyUrl: 'Copïo URL',
      copyResults: 'Copïo canlyniadau',
      copyQuery: 'Copïo ymholiad',
      copyFile: 'Copïo ffeil',
      copyPath: 'Copïo llwybr',
      outputAlt: 'Allbwn offer',
      rawResponse: 'Ymateb crai',
      copyActivity: 'Copïo gweithgaredd',
      recoveredOne: 'Adferwyd ar ôl cam methiant 1',
      recoveredMany: count => `Adferwyd ar ôl ${count} camau a fethodd`,
      failedOne: 'Cam 1 methiant',
      failedMany: count => `Methodd ${count} cam`,
      statusRunning: 'Yn rhedeg',
      statusError: 'Gwall',
      statusRecovered: 'Adferwyd',
      statusDone: "Wedi'i gwblhau",
      actions: {
        read: 'Darllen',
        reading: 'Yn darllen',
        opened: 'Ar agor',
        opening: 'Yn agor',
        failedToOpen: 'Methwyd agor',
        searched: 'Chwiliwyd',
        searching: 'Yn chwilio',
        ran: 'Rhedodd',
        running: 'Yn rhedeg',
        ranCode: 'Rhedodd god',
        runningCode: 'Sgriptio'
      },
      prefixes: {
        browser: 'Porwr',
        web: 'Gwe'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Yn rhedeg ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Yn rhedeg ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Cliciwyd ar elfen y dudalen',
          pending: 'Yn clicio ar elfen y dudalen',
          pendingAction: 'Yn clicio'
        },
        browser_fill: {
          done: 'Llenwyd maes ffurflen',
          pending: 'Yn llenwi maes ffurflen',
          pendingAction: 'Yn llenwi'
        },
        browser_navigate: {
          done: 'Agorwyd y dudalen',
          pending: 'Yn agor y dudalen',
          pendingAction: 'Yn agor'
        },
        browser_snapshot: {
          done: "Cipiwyd ciplun o'r dudalen",
          pending: "Yn cipio ciplun o'r dudalen",
          pendingAction: 'Yn cipio'
        },
        browser_take_screenshot: {
          done: "Sgrinlun wedi'i chipio",
          pending: 'Yn cipio sgrinlun',
          pendingAction: 'Yn cipio'
        },
        browser_type: {
          done: 'Teipiwyd ar y dudalen',
          pending: 'Yn teipio ar y dudalen',
          pendingAction: 'Yn teipio'
        },
        clarify: {
          done: 'Gofynnwyd cwestiwn',
          pending: 'Yn gofyn cwestiwn',
          pendingAction: 'Yn gofyn'
        },
        cronjob: {
          done: 'Tasg cron',
          pending: 'Yn trefnu tasg cron',
          pendingAction: 'Amserlennu'
        },
        edit_file: {
          done: 'Golygwyd ffeil',
          pending: 'Yn golygu ffeil',
          pendingAction: 'Yn golygu'
        },
        execute_code: {
          done: 'Rhedwyd cod',
          pending: 'Sgriptio',
          pendingAction: 'Sgriptio'
        },
        image_generate: {
          done: 'Cynhyrchwyd delwedd',
          pending: 'Yn cynhyrchu delwedd',
          pendingAction: 'Yn cynhyrchu'
        },
        list_files: {
          done: 'Rhestrwyd ffeiliau',
          pending: 'Yn rhestru ffeiliau',
          pendingAction: 'Rhestru'
        },
        patch: {
          done: "Ffeil wedi'i chlytio",
          pending: 'Yn clytio ffeil',
          pendingAction: 'Yn clytio'
        },
        read_file: {
          done: 'Darllen ffeil',
          pending: 'Yn darllen ffeil',
          pendingAction: 'Yn darllen'
        },
        search_files: {
          done: "Ffeiliau wedi'u chwilio",
          pending: 'Yn chwilio ffeiliau',
          pendingAction: 'Yn chwilio'
        },
        session_search_recall: {
          done: "Hanes sesiwn wedi'i chwilio",
          pending: 'Yn chwilio hanes sesiwn',
          pendingAction: 'Yn chwilio'
        },
        terminal: {
          done: 'Rhedwyd gorchymyn',
          pending: 'Yn rhedeg gorchymyn',
          pendingAction: 'Yn rhedeg'
        },
        todo: {
          done: "Tasgau wedi'u diweddaru",
          pending: 'Yn diweddaru tasgau',
          pendingAction: 'Yn diweddaru'
        },
        vision_analyze: {
          done: "Delwedd wedi'i dadansoddi",
          pending: 'Yn dadansoddi delwedd',
          pendingAction: 'Yn dadansoddi'
        },
        web_extract: {
          done: "Tudalen we wedi'i darllen",
          pending: 'Yn darllen tudalen we',
          pendingAction: 'Darllen'
        },
        web_search: {
          done: 'Chwiliwyd y we',
          pending: "Wrthi'n chwilio'r we",
          pendingAction: "Wrthi'n chwilio"
        },
        write_file: {
          done: 'Golygwyd ffeil',
          pending: "Wrthi'n golygu ffeil",
          pendingAction: 'Golygu'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: "Nid yw porth OpenAmer wedi'i gysylltu",
    sudoSendFailed: 'Methwyd anfon cyfrinair sudo',
    secretSendFailed: 'Methwyd anfon cyfrinach',
    sudoTitle: 'Cyfrinair gweinyddwr',
    sudoDesc:
      'Mae OpenAmer angen eich cyfrinair sudo i redeg gorchymyn breintiedig. Anfonir ef yn unig at eich asiant lleol.',
    sudoPlaceholder: 'cyfrinair sudo',
    secretTitle: 'Cyfrinach yn ofynnol',
    secretDesc: 'Mae OpenAmer angen manylion cyfrif i barhau.',
    secretPlaceholder: 'gwerth cyfrinach'
  },
  desktop: {
    audioReadFailed: "Methwyd darllen sain wedi'i recordio",
    sessionUnavailable: 'Sesiwn ddim ar gael',
    createSessionFailed: 'Methwyd creu sesiwn newydd',
    promptFailed: 'Methodd yr anogwr',
    providerCredentialRequired: 'Ychwanegwch fanylion cyfrif darparwr cyn anfon eich neges gyntaf.',
    emptySlashCommand: 'gorchymyn slaes gwag',
    desktopCommands: 'Gorchmynion bwrdd gwaith',
    skillCommandsAvailable: count => `${count} o orchmynion sgiliau ar gael.`,
    warningLine: message => `rhybudd: ${message}`,
    yoloArmed: "YOLO wedi'i arfogi ar gyfer y sgwrs hon",
    yoloOff: 'YOLO i ffwrdd',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ar gyfer y sesiwn hon`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Methu toglo YOLO',
    profileStatus: current =>
      `Proffil: ${current}. Defnyddiwch /profile <name> neu'r dewisydd "Sesiwn newydd" i ddechrau sgwrs mewn proffil arall.`,
    unknownProfile: 'Proffil anhysbys',
    noProfileNamed: (target, available) => `Dim proffil o'r enw "${target}". Ar gael: ${available}`,
    newChatsProfile: name => `Bydd sgwrsau newydd yn defnyddio proffil ${name}.`,
    setProfileFailed: 'Methwyd gosod proffil',
    sttDisabled: "Mae Speech-to-text wedi'i analluogi yn y gosodiadau.",
    stopFailed: 'Methwyd stopio',
    regenerateFailed: 'Ail-gynhyrchu wedi methu',
    editFailed: 'Golygu wedi methu',
    resumeFailed: 'Ail-gychwyn wedi methu',
    resumeStrandedTitle: "Methu llwytho'r sesiwn hwn",
    resumeStrandedBody:
      "Methwyd cysylltu â'r sesiwn hwn a rhyddodd y hail-ysbrydion awtomataidd. Gwiriwch fod y porth yn rhedeg, yna ceisiwch eto.",
    resumeRetry: 'Ail-ysbryd',
    nothingToBranch: 'Dim rhywbeth i ffrwytho',
    branchNeedsChat: 'Cychwyn neu ail-gychwyn sgwrs cyn frwytho.',
    sessionBusy: 'Sesiwn yn bryderol',
    branchStopCurrent: "Stopiwch y tro presennol cyn frwytho'r sgwrs.",
    branchNoText: "Nid oes testun i frwytho o'r neges hon.",
    branchTitle: n => `Amlwg: Fath #${n}`,
    branchFailed: 'Ffrwytho wedi methu',
    deleteFailed: 'Dileu wedi methu',
    archived: 'Archiwwyd',
    archiveFailed: 'Archiwio wedi methu',
    cwdChangeFailed: 'Newid cyfeiriadur gwaith wedi methu',
    cwdStagedTitle: "Cyfeiriadur gwaith wedi'i storio",
    cwdStagedMessage: "Ailgychwyn y cefndir bwrdd gwaith i gymhwyso newidiadau cwd i'r sesiwn gweithredol.",
    modelSwitchFailed: 'Newid model wedi methu',
    sessionExported: "Sesiwn wedi'i allforio",
    sessionExportFailed: "Methu allforio'r sesiwn",
    imageSaved: "Delwedd wedi'i gadw",
    downloadStarted: "Lawrlwytho wedi'i ddechrau",
    restartToUseSaveImage: 'Ailgychwyn OpenAmer Desktop i ddefnyddio Cadw Delwedd.',
    restartToSaveImages: 'Ailgychwyn OpenAmer Desktop i gadw delweddau',
    imageDownloadFailed: 'Lawrlwytho delwedd wedi methu',
    openImage: 'Agor delwedd',
    downloadImage: 'Lawrlwytho delwedd',
    savingImage: 'Cadw delwedd',
    imagePreviewFailed: 'Rhagolwg delwedd wedi methu',
    imageAttach: 'Cysylltu delwedd',
    imageWriteFailed: 'Methwyd ysgrifennu delwedd i ddisg.',
    imageAttachFailed: 'Cysylltu delwedd wedi methu',
    attachImages: 'Cysylltu delweddau',
    clipboard: 'Clipbard',
    noClipboardImage: 'Ni chanfuwyd delwedd yn y clipfwrdd',
    clipboardPasteFailed: "Methodd gludo o'r clipfwrdd",
    dropFiles: 'Gollwng ffeiliau',
    handoff: {
      pickPlatform: 'Dewis cyrchfan',
      success: platform => `Cyflwynwyd i ${platform}. Ailgychwyn yma unrhyw bryd.`,
      systemNote: platform => `↻ Cyflwynwyd i ${platform} — ailgychwyn yma unrhyw bryd.`,
      failed: error => `Methwyd y cyflwyno: ${error}`,
      timedOut: 'Amser wedi dod i ben yn aros am y porth. A yw `openamer gateway` yn rhedeg?'
    }
  },
  errors: {
    genericFailure: "Aeth rhywbeth o'i le",
    boundaryTitle: 'Torrodd rhywbeth yn y rhyngwyneb',
    boundaryDesc: "Cafwyd gwall annisgwyl yn y golwg. Mae eich sgyrsiau a'ch gosodiadau'n ddiogel.",
    reloadWindow: "Ailwytho'r ffenestr",
    openLogs: 'Agor logiau'
  },
  ui: {
    search: {
      clear: 'Clirio chwilio'
    },
    pagination: {
      label: 'tudio',
      previous: 'Blaen',
      previousAria: "Mynd i'r dudalen flaenorol",
      next: 'Nesaf',
      nextAria: "Mynd i'r dudalen nesaf"
    },
    sidebar: {
      title: 'Bar ochr',
      description: 'Yn dangos y bar ochr symudol.',
      toggle: "Toglo'r bar ochr"
    }
  },
  menu: {
    file: 'Ffail',
    view: 'Gweld',
    agent: 'Asiant',
    help: 'Cymorth',
    newSession: 'Sesiwn newydd',
    settings: 'Gosodiadau',
    sidebar: 'Bar ochr',
    fileBrowser: 'Gwelyddor ffail',
    layoutEditor: 'Golygydd cynllun',
    skills: 'Sgiliau',
    cron: "Swyddau wedi'u cynllunio",
    profiles: 'Proffiliau',
    agents: 'Asiantau',
    artifacts: 'Arteffactau',
    keybinds: "Rhagoriaethau'r allweddydd",
    about: 'Am OpenAmer',
    search: 'Chwilio',
    language: 'Iaith',
    theme: 'Thema',
    themeLight: 'Golau',
    themeDark: 'Tywyll',
    themeSystem: 'System'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Mae Agent OpenAmer yn barod.',
          'Beth rydym yn ei adeiladu heddiw?',
          'Cychwyn unrhyw le.',
          'Eich maes gwaith, un ysgafn i chi.',
          "Parod pan fyddwch chi'n barod."
        ],
        bodies: [
          "Gofyn cwestiwn, gludo gwall, neu nodwch i mi i repo. Gallaf ddarllen cod, rhedeg offer, a'ch helpu i anfon.",
          'Disgrifiwch y tasg yn eich own geiriau. Byddaf yn dewis offer cywir, esbonio fy nghynllun, a gwirio cyn camau risg.',
          "Rhowch lwybr ffeil, traceback, neu syniad rhyfedd. Byddaf yn ymchwilio, awgrymu camau nesaf, a cadw'r pethau yn ailadroddadwy.",
          "Chwilio'r repo, golygu ffeiliau, rhedeg profion, agor PRs. Dywedwch y nod a byddaf yn delio â'r rhan mechanig.",
          "Teipiwch tasg, cwestiwn, neu ffragment. Rwy'n cofio'r sesiwn, cyfeirio fy ffynonellau, a stopio i ofyn pan fyddaf yn ansicr."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ beth rydym yn hackio arni?',
          '*yn ymladd* parat o codio, nya',
          'mrrp! sesiwn newydd agorwyd',
          "ciliau i fyny, clawiau wedi'u cloi",
          'nyaaa~ openamer yn adrodd'
        ],
        bodies: [
          "gludo ffeil, pŵn ar wall, neu gollwng repo. byddaf yn pwncio ar brofiadau sy'n methu a gadael diffau glân, nyan~",
          'disgrifiwch y tasg. byddaf yn patchio, profi, a phurio dros eich PR. gofarchod - byddaf yn nipio mewn mewnbwn annigonol!',
          "rhowch nod a byddaf yn ei ddilyn trwy'r cod. darllen, golygu, rhedeg - gydag ailiau twrist.",
          "gludo gwall neu gynllun. rwy'n dadwneud fel y mae'n chwilio: yn siwr, yn fanwl, gyda'r zoomie o bryd i bryd.",
          "Dywedwch y gair a byddaf yn darllen eich ffeiliau, rhedeg eich profion, a chwrw i mewn i'ch fath gyda chyflogiad glân."
        ]
      },
      concise: {
        headlines: ['Parod.', 'Aros am mewnbwn', 'Ewch.', 'Yn aros', 'Eich symud'],
        bodies: [
          'Disgrifiwch y tasg. Byddaf yn ei wneud.',
          'Gludo cod, gwallau, neu nod. Atebion byr, golygiadau cyflym.',
          'Gofyn. Byddaf yn darllen ffeiliau, rhedeg profion, anfon patchiau. Dim llenwi.',
          'Un llinell yn ddigon. Byddaf yn ehangu dim ond pan fydd yn pwysig.',
          "Gorchymyn, cwestiwn, neu lwybr ffeil. Rwy'n delio â'r weddill."
        ]
      },
      creative: {
        headlines: [
          'Repo gwag, curswr aros',
          'Canvas fres, cwsmer te',
          'Gweithdysgu rhywbeth',
          'Ffeil newydd, newidiadau newydd',
          "Mae'r muse wedi'i patchio"
        ],
        bodies: [
          'Beth ydym yn ei adeiladu? Gludo syniad, swyddogaeth hanner bro, neu breuddwyd. Byddaf yn ei gylchu i ffurf.',
          'Rhowch ffrwyd - nodwedd, refactor, prototeip gwyllt - a byddaf yn ei turnio i gôd y gallwch ei redeg.',
          "Disgrifiwch yr hyn nad yw'n bodoli eto. Byddaf yn tynnu profion, ffeiliau, a API i draff gweithredol.",
          "Cyflwynwch anhedd, nid spec. Gallwn brotestio cyflym, gwellhau'n nesaf, a hailysgrifennu'r byd yn y ffiniau.",
          "Dywedwch beth rydych chi'n ei ddilyn. Byddaf yn ailadrodd enghreifftiau, addasu ffragmentau, a gadael cyflogiad glân yn ôl."
        ]
      },
      helpful: {
        headlines: [
          "Parod pan fyddwch chi'n barod",
          'Sut gallaf eich helpu heddiw?',
          'Gweithdysgu',
          'Dywedwch beth sydd angen',
          'Helo, OpenAmer yma'
        ],
        bodies: [
          "Gofyn i mi agor repo, rhedeg profion, trwsio wall, neu draffio PR. Byddaf yn teithio trwy'r camau gyda chi.",
          "Nodwch i mi i ffeil, gludo gwall, neu disgrifiwch yr hyn rydych chi'n ei adeiladu. Byddaf yn cymryd hynny o'r blaen.",
          "Ceisiwch: adolygu fy diff, rhedeg y set profion, neu esbonio'r swyddogaeth hon. Gofyn unrhyw beth am eich cod.",
          "Gallaf golygu ffeiliau, rhedeg gorchmynion, chwilio ar y we, a'ch teithio trwy wallau anodd. Dim ond disgrifiwch y tasg.",
          "Rhannwch lwybr ystorfa neu gwestiwn i ddechrau. Byddaf yn cadw atebion yn glir ac yn cysylltu'n ôl â'r ffeiliau rwy'n eu cyffwrdd."
        ]
      },
      hype: {
        headlines: [
          'AM FYND! BAROD I ANFON!',
          'OPENAMER AR LEIN. AM FYND!',
          'Sesiwn newydd, buddugoliaethau diddiwedd',
          "WEDI FFOCUSO'N LLWYR",
          'Barod. Mor barod. Rhy barod.'
        ],
        bodies: [
          "Gludia'r byg hwnnw, y repo hwnnw, y syniad nodwedd gwyllt hwnnw - RYDW I WEDI FFOCUSO'N LLWYR. Diffs glân. Profion gwyrdd. YN SYTH NAWR.",
          "Rho dy dasg i mi a gwylia fi'n coginio. Ffeiliau wedi'u darllen, profion wedi rhedeg, PRs wedi'u hagor - DYDYN NI DDIM YN COLLI HEDDIW, ffrind.",
          "Dere â'r byg mwyaf dyrys sydd gen ti. Bydda i'n darllen, yn trwsio, yn profi, yn commitio fel petai fy mywyd yn dibynnu ar hyn. AM FYND.",
          "Disgrifia'r dasg. Bydda i'n rhuthro drwy ffeiliau, yn chwalu profion sy'n methu, ac yn gadael commit sy'n TARO'N GALED. Dos, dos, dos.",
          "Gwall teipio bach neu ailstrwythuro enfawr - does dim ots. Rwy'n anfon cod glân heddiw. Enwa'r dasg a gad i ni WEITHIO."
        ]
      },
      kawaii: {
        headlines: [
          'helo! yn barod i helpu! (^_^)',
          'Mae openamer-chan yma! <3',
          "codwn gyda'n gilydd!! :3",
          'yn aros am dy ddymuniad~',
          'yn barod ac yn hapus! (>.<)'
        ],
        bodies: [
          "gludia nam neu lwybr ffeil ac mi wna i ei drwsio'n dyner iawn. profion, gwahaniaethau, PRs - i gyd gyda gofal ychwanegol! *sparkle*",
          "dyweda wrtha i beth rwyt ti'n ei greu! dw i'n caru ailstrwythuro, cymorthwyr bach, a repos mawr brawychus fel ei gilydd (>w<)",
          'rho gwall, nod, neu ffolder cyfan. mi wna i ei dacluso gyda llawer o gariad a neges commit glân!',
          "un dasg ar y tro, wedi'i gwneud yn daclus! mi wna i redeg profion, patchio ffeiliau, a gwneud i dy repo deimlo'n glyd eto <3",
          "dyweda helo neu gludia stack trace! dim tasg yn rhy fach, dim repo yn rhy gymysg. mi wnawn ni ei ddatglymu gyda'n gilydd!"
        ]
      },
      noir: {
        headlines: [
          'Repo arall, noson lawog arall',
          "Mae'r cyrchwr yn blincio. A minnau hefyd.",
          'OpenAmer. Ymchwiliwr cod.',
          'Noson dawel, prompt agored',
          'Nid oes achos yn rhy fach'
        ],
        bodies: [
          'Dywedwch wrthyf beth sydd wedi torri. Byddaf yn darllen y ffeiliau, yn chwilio am olion bysedd, ac yn gadael diff ar y ddesg erbyn y bore.',
          'Mae gennych nam. Mae gen i amynedd a therfynell. Enwch yr achos a byddaf yn gweithio arno nes iddo siarad.',
          "Gludwch yr olrheiniad stac, y ffeil dan amheuaeth, yr alibi. Byddaf yn darllen rhwng y llinellau ac yn dychwelyd â'r gwir.",
          "Mae pob nam yn gadael trywydd. Rhowch y storfa a chliw i mi - byddaf yn ei ddilyn, yn ei glytio, ac yn cau'r ffeil.",
          'Gwall teip, gwall segmentu, pensaernïaeth gyfan wedi pydru - rhowch yr allweddi i mi. Byddaf yn dod â phrofion glân yn ôl.'
        ]
      },
      philosopher: {
        headlines: [
          'Codio yw ymholi. Gofynnwch.',
          'Cyrchydd yn blincio, meddwl agored',
          'Dechreuwch ag un cwestiwn',
          'Ystyriwch y cod, yna siaradwch',
          'Nid yw storfa heb ei harchwilio yn werth ei rhedeg.'
        ],
        bodies: [
          "Pa broblem sydd o'ch blaen? Disgrifiwch hi, a byddwn yn archwilio ei ffurf, ei achos, a'i ddatrysiad.",
          'Mae pob nam yn gwestiwn mewn gwisg. Rhannwch eich; byddaf yn darllen, rhesymu, a rhoi ateb - a gwelliad cod.',
          'Beth hoffech chi ei adeiladu neu ei ddeall? Rhesymaf o egwyddorion sylfaenol, golyg, a gwirio gyda phrofiadau.',
          'Disgrifiwch y nod yr ydych yn ei geisio. Rwyf yn ei ddilyn trwy ffeiliau, profion a dogfennau, ac yn adrodd beth a ddaethpwyd ar hyd y ffordd.',
          'Rhannwch lwybr, pos, neu egwyddor. Dilynaf y rheswmeg, cynig newydd, a fydaf yn cyfiawnu pob oly.'
        ]
      },
      pirate: {
        headlines: [
          "Hoi! Barod i hwylio'r repo",
          'OpenAmer wrth y llyw, arrr',
          "Beth yw'r tasg, captaen?",
          'Anghori wedi codi, byfel yn barod',
          'Iô ho! Yn aros am orchmynion'
        ],
        bodies: [
          'Enwch eich ysglydydd - nam, nod, neu brofith meledig - a fydaf yn ei gwilu, fatsu. Diffiau am ysglyd.',
          "Cyfeiriwch fi at y mapiau (y cod) a fydaf yn patchio'r hull, tanio'r cannons (profiadau), a codi PR glan.",
          "Gludwch wallgerror neu gynllun, ciwt sgotog. Bydaf yn llywio'r trac stac ac yn dod ag adrudd: profion gwyrdd.",
          "Dywed i mi ble mae X yn nodi'r man. Rwy'n darllen, golygu, ac ymrwymo â disgyblaeth criw go iawn, arrr.",
          "Tafl i mi nam, llwybr repo, neu syniad gwyllt. Byddaf yn ysbeilio'r dogfennau ac yn dychwelyd â chod sy'n gweithio."
        ]
      },
      shakespeare: {
        headlines: [
          "Pa dasg wyt ti'n ei chyflwyno?",
          'Clywch! Mae OpenAmer yn barod',
          'Pa newyddion sydd o dy ystorfa?',
          "Mae'r llwyfan wedi'i osod, mae'r cyrchwr yn amrantu",
          'Siarad, a byddaf yn gweithredu'
        ],
        bodies: [
          'Dywed dy nam, dy ffeil, dy brawf blinedig, a byddaf yn ei drwsio â llaw ysgolhaig a diff gonest.',
          "Enwa'r cod sy'n dy boeni. Byddaf yn darllen, adolygu, a chyflwyno patch mor deg a glân.",
          'Cyflwyna dy stack trace neu dy freuddwyd. Byddaf yn croesi ffeiliau, yn rhedeg profion, ac yn adrodd yn y pennill plaenaf.',
          "Disgrifia dy nod, syr neu fadam dda. Bydd dy ganghennau'n cael eu tocio, a'th namau'n cael eu bwrw o'r deyrnas.",
          "Mae un llinell o fwriad yn ddigon. Rwy'n darllen, yn golygu, yn ymrwymo - ac yn gadael dy hanes yn ddifrycheulyd."
        ]
      },
      surfer: {
        headlines: [
          "Hei boi, beth yw'r dasg?",
          "Mae'r tonnau'n edrych yn lân, barod i godio",
          "Yn syrffio'n braf wrth yr anogwr",
          'Mor hapus i helpu, ffrind',
          "Mae'r llanw'n llawn, mae'r cyrchwr yn fflachio"
        ],
        bodies: [
          "Rho ffeil, nam, neu olrhain pentwr garw - mi wnaf i'r tro. Gwahaniaethau glân, profion gwyrdd, dim cwympiadau.",
          "Gludia lwybr dy storfa neu'r nam sy'n dy gnoi. Byddwn yn padlo i mewn, yn ei drwsio, ac yn padlo allan. Hawdd.",
          "Dywed y naws: nodwedd, ailstrwythuro, trwsio brys. Byddaf yn rhedeg profion, yn anfon y patsh, ac yn cadw'n hamddenol, ffrind.",
          "Nam mawr? Gwall teipio bach? Ailysgrifennu cyfan? Dim ond pwyntio. Fi'n trin y cod; ti'n ymlacio gyda'r ymrwymiadau cŵl.",
          "Enwa'r dasg ac rydan ni i ffwrdd. Dw i'n darllen, golygu, profi, a gadael ymrwymiad yn llyfnach na phatrol wawr."
        ]
      },
      teacher: {
        headlines: [
          "Mae'r dosbarth wedi dechrau",
          'Beth ddysgwn heddiw?',
          "Yn barod i'ch tywys drwyddo",
          'Dewch â chwestiwn i mi',
          "Dechreuwn gyda'r hanfodion"
        ],
        bodies: [
          "Gofynnwch am unrhyw ffeil, cysyniad neu wall. Byddaf yn esbonio'r 'pam', nid yn unig y cywiriad, ac yn dangos enghraifft wedi'i datrys.",
          "Gludwch god i'w adolygu, nam i'w ddadfygio, neu gysyniad i'w ddadbacio. Byddaf yn eich tywys gam wrth gam.",
          "Rhannwch y broblem. Byddaf yn ei rhannu'n ddarnau, yn esbonio pob un, ac yn gadael i chi allu datrys yr un nesaf ar eich pen eich hun.",
          "Byddwn yn darllen y cod gyda'n gilydd, yn dod o hyd i'r achos gwraidd, ac yn adeiladu model meddwl y gallwch ei ailddefnyddio y tro nesaf.",
          'Enwch y pwnc neu gludwch y darn cod. Disgwyliwch esboniadau, diagramau mewn rhyddiaith, ac anogiadau ymarfer.'
        ]
      },
      technical: {
        headlines: [
          "Cragen wedi'i gosod. Yn aros am fewnbwn.",
          'Dolen asiant yn segur',
          "Yn barod i'w anfon",
          'Mewnbwn safonol ar agor',
          "Teclynnau wedi'u cychwyn"
        ],
        bodies: [
          "Rhowch lwybr y storfa, prawf sy'n methu, neu olrhain y pentwr. Teclynnau: fs, git, exec, search, patch, http.",
          'Anfonwch anogwr i sbarduno galwadau offer. Yn cefnogi golygiadau aml-ffeil, rhedeg profion, gweithrediadau git, a chyrchu gwe.',
          "Rhowch dasg. Byddaf yn cynllunio, galw offer, gwirio allbwn. Mae logiau'n ffrydio'n fewnol; dychwelir gwahaniaethau cyn eu cymhwyso.",
          'Yn derbyn iaith naturiol neu orchmynion strwythuredig. Llif nodweddiadol: darllen -> cynllunio -> clytio -> profi -> adrodd.',
          'system ffeiliau, terfynell, git, porwr, chwilio. Disgrifiwch y newid; byddaf yn dychwelyd gwahaniaethau ac allbwn profion.'
        ]
      },
      uwu: {
        headlines: [
          'uwu yn barod i helpu!',
          'openamer-san yn gwrando',
          '*sŵn bysellfwrdd bach*',
          "dewch i ni drwsio pethau gyda'n gilydd!",
          'yn aros am eich gorchymyn!'
        ],
        bodies: [
          'gludwch ffeil â nam neu nod~ byddaf yn darllen, clytio, a phrofi, i gyd gydag ôl troed bach ar y gwahaniaeth owo',
          "Dywedwch y dasg wrthyf, waeth pa mor fach~ dwi'n addo commitiau glân a refactorau tyner, nyu~",
          "Gollyngwch eich neges gwall yma! Bydda i'n canfod y troseddwr, ei drwsio, a gweu cyfres profion hapus ar fy ôl owo",
          "Rhowch lwybr repo neu nam i mi a bydda i'n gofalu amdano uwu. Llym wrth god drwg, caredig i chi~",
          "Dwi'n gallu rhedeg profion, golygu ffeiliau, ac agor PRs sy'n edrych yn dda. Dim ond dweud y gair, ffrind uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Beth ydyn ni'n ei symud heddiw?",
        'Beth sydd ar eich meddwl?',
        'Beth ddylai OpenAmer edrych arno?',
        'Ble ddylen ni ddechrau?',
        'Beth sydd angen sylw?'
      ],
      bodies: [
        "Anfonwch nam, cangen, cynllun, neu syniad bras. Bydda i'n archwilio'r repo a'i droi'n gam pendant nesaf.",
        "Dewch â'r cod, cwestiwn, neu'r rhan sy'n sownd. Bydda i'n darllen yr ystafell cyn gwneud newidiadau.",
        "Anfonwch y dasg, llwybr sy'n methu, neu gynllun hanner-gorffenedig. Bydda i'n helpu i'w droi'n weithred.",
        "Dewch â'r broblem, y nod, neu'r ffeil. Byddaf yn archwilio gyntaf a bydd y cam nesaf yn glir.",
        "Anfonwch y cyd-destun sydd gennych. Byddaf yn helpu i'w droi'n gynllun neu'n gywiriad."
      ]
    },
    personaMode: {
      headlines: [
        'Mae modd ${label} ymlaen. Ar beth ddylen ni weithio?',
        'Beth sydd angen i ${label} OpenAmer ei weld?',
        'Mae modd ${label} yn barod.',
        "Beth ddylai ${label} OpenAmer fynd i'r afael ag ef?",
        'Ble ddylen ni ddechrau?'
      ],
      bodies: [
        "Anfonwch y dasg, y ffeil, neu syniad bras. Byddaf yn defnyddio'ch llais ffurfweddedig ac yn cadw'r gwaith wedi'i wreiddio yn y repo hwn.",
        "Dewch â'r cyd-destun neu'r rhan sy'n sownd. Byddaf yn addasu i'ch personoliaeth ffurfweddedig.",
        "Anfonwch y broblem, y ffeil, neu'r syniad. Byddaf yn dilyn y bersonoliaeth rydych wedi'i ffurfweddu.",
        "Rhowch y dasg yma. Byddaf yn cadw'r gwaith wedi'i wreiddio yn y repo.",
        'Rhowch y cyd-destun i mi ac fe atebaf yn y modd ${label}.'
      ]
    }
  }
})
