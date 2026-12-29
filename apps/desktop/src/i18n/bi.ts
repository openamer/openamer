import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// bi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bi = defineLocale({
  common: {
    error: 'Era',
    expand: 'Opem',
    failed: 'I no wok',
    formatJson: 'Fomatim JSON',
    free: 'Fri',
    loading: 'I stap lod…',
    notSet: 'I no set',
    refresh: 'Rifresim',
    remove: 'Rarem',
    replace: 'Ripleisim',
    retry: 'Traem moa',
    run: 'Ronem',
    send: 'Sendem',
    set: 'Setem',
    skip: 'Skipim',
    update: 'Aptadeitim',
    on: 'I on',
    off: 'I off',
    apply: 'Aplikaem',
    back: 'Bak',
    save: 'Sevem',
    saving: 'I stap sevem…',
    cancel: 'Kanselem',
    change: 'Senjem',
    choose: 'Jusum',
    clear: 'Kliarem',
    close: 'Klosem',
    collapse: 'Foldem',
    confirm: 'Konfimem',
    connect: 'Konektem',
    connecting: 'I stap konektem',
    continue: 'Go hed',
    copied: 'Kopi finis',
    copy: 'Kopim',
    copyFailed: 'Kopim i felf',
    delete: 'Deletem',
    docs: 'Dokumen',
    done: 'Finis',
    tryHint: term => `Traem “${term}”`
  },
  fileMenu: {
    revealFinder: 'Soemaot long Finder',
    revealExplorer: 'Soemaot long File Explorer',
    revealFileManager: 'Open folda we i holem',
    revealInSidebar: 'Soem long filetree',
    copyPath: 'Kopim path',
    copyRelativePath: 'Kopim path relatif',
    rename: 'Senisim nem…',
    delete: 'Dilit',
    renameTitle: 'Senisim nem',
    renameLabel: 'Niu nem',
    deleteBody: 'Bae i muv i go long Trash — yu save restorem hem long ples ya.',
    pathCopied: 'Path i kopi finis',
    deleteTitle: name => `Dilit ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop i redi',
    steps: {
      connectingGateway: 'I stap konekt long live desktop gateway',
      loadingSettings: 'I stap loadim settings blong OpenAmer',
      loadingSessions: 'I stap loadim ol recent session',
      startingDesktopConnection: 'I stap statim desktop connection',
      startingOpenAmerDesktop: 'I stap statim OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process i finis.',
      backgroundExitedDuringStartup: 'OpenAmer background process i finis long startup.',
      backendStopped: 'Backend i stop.',
      desktopBootFailed: 'Boot blong desktop i fail.',
      gatewayConnectionLost: 'Koneksen long gateway i lus',
      gatewaySignInRequired: 'I nidim saen-in long gateway',
      ipcBridgeUnavailable: 'Brij IPC blong desktop i no stap.'
    },
    failure: {
      title: 'OpenAmer i no save stat',
      description:
        'Gateway blong bakgraon i no kam ap. Traem wan long ol step blong fiksim we i stap daon. Nating long hia i no deletim ol chat no setting blong yu.',
      remoteTitle: 'I nidim saen-in long remote gateway',
      remoteDescription:
        'Sesen blong remote gateway blong yu i finis. Saen in bakegen blong rekonekt. Nating long hia i no deletim ol chat no setting blong yu.',
      retry: 'Traem bakegen',
      repairInstall: 'Ripia instal',
      useLocalGateway: 'Yusim local gateway',
      gatewaySettings: 'Setting blong gateway',
      back: 'Bak',
      openLogs: 'Opnim ol log',
      repairHint: 'Ripia i ronum installer bakegen mo i save tek sam minit long wan niu machine.',
      signOutAndSignIn: 'Saen aut & saen in',
      remoteFailureHint:
        'Chekim URL blong gateway mo saen-in aninit long Setting blong gateway, o switim i go long local gateway.',
      hideRecentLogs: 'Haedim ol log blong las taem',
      showRecentLogs: 'Soem ol log blong las taem',
      signedInTitle: 'Saen in finis',
      signedInMessage: 'Rekonekt long remote gateway…',
      signInIncompleteTitle: 'Sain-in i no finis',
      signInIncompleteMessage: 'Wanda blong login i klos bifo sain-in i finis.',
      signInFailed: 'Sain-in i faelem',
      signInToRemoteGateway: 'Sain in long remote getwe',
      identityProvider: 'providea blong aedentiti blong yu',
      remoteSignInHint: signInLabel =>
        `Sain aot long remote braosa seson we i savem, afta i open ${signInLabel}. Yuzum lokal getwei blong switjem i go long bundled backend.`,
      signInWithProvider: provider => `Sain in wetem ${provider}`
    },
    desktopBootFailedWithMessage: message => `Desktop but i no wok: ${message}`
  },
  notifications: {
    region: 'Ol notifikesen',
    hide: 'Haidim',
    show: 'Soem',
    clearAll: 'Kliarim olgeta',
    dismiss: 'Klosim notifikesen',
    details: 'Ol detel',
    copyDetail: 'Kopim detel',
    copyDetailFailed: 'I no save kopim detel blong notifikesen',
    backendOutOfDateTitle: 'Bakend i no niu',
    backendOutOfDateMessage:
      'Bakend blong OpenAmer blong yu i olfala moa long desktap bild ya, mo i save no wok gut. Apdetem blong mekem tufala i stret.',
    installMethodUnsupportedTitle: 'Wei blong instal i no sapot',
    updateOpenAmer: 'Apdetem OpenAmer',
    updateReadyTitle: 'Apdet i redi',
    seeWhatsNew: 'Lukluk wanem i niu',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT i nidim ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs i no akseptem API key (401).',
      gatewayAuthFailed: 'Autentikesen blong Gateway i fail — chek API_SERVER_KEY blong yu.',
      methodNotAllowed:
        'Desktop backend i no akseptem reqwest ya (405 Method Not Allowed). Traem restartim OpenAmer Desktop.',
      microphonePermission: 'Pemisen blong maekrofon i no alao.',
      openaiRejectedApiKey: 'OpenAI i no akseptem API key.',
      openaiTtsNeedsKey: 'OpenAI TTS i nidim VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI i no tekem API ki (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Setapim spik-i-go-tekst blong yusum voes mod.',
      couldNotStartSession: 'No save statim sesen blong voes.',
      microphoneAccessDenied: 'Akses blong maekrofon i no alao.',
      microphoneConstraintsUnsupported: 'Divais ya i no sapotem ol konstren blong maekrofon.',
      microphoneFailed: 'Maekrofon i fail.',
      microphoneInUse: 'Maekrofon i stap yus finis long wan narafala app.',
      microphonePermissionDenied: 'Pemisen blong maekrofon i no alao.',
      microphoneStartFailed: 'No save statim rekoding blong maekrofon.',
      microphoneUnsupported: 'Runtime ya i no sapotem rekoding blong maekrofon.',
      noMicrophone: 'I no faenem maekrofon.',
      noSpeechDetected: 'I no detektem spik.',
      playbackFailed: 'Pleibek blong voes i fail.',
      recordingFailed: 'Rekoding blong voes i fail.',
      transcriptionFailed: 'Transkripsen blong voes i fail.',
      transcriptionUnavailable: 'Transkripsen blong voes i no stap yet.',
      tryRecordingAgain: 'Traem rekod bakegen.',
      unavailable: 'Voes i no stap'
    },
    native: {
      approvalTitle: 'Nidim aproval',
      approveAction: 'Apruvum',
      rejectAction: 'Rijekem',
      inputTitle: 'Nidim input',
      inputBody: 'OpenAmer i wet long ansa blong yu.',
      turnDoneTitle: 'OpenAmer i finis',
      turnDoneBody: 'Ansa i rere.',
      turnErrorTitle: 'Taen i felem',
      backgroundDoneTitle: 'Bakgraon wok i finis',
      backgroundFailedTitle: 'Bakgraon wok i felem',
      creditsTitle: 'Kredit'
    },
    more: count => `${count} moa ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} niufala jenis${count === 1 ? '' : 's'} i stap.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredit i finis',
    fallbackMessage: 'Akont blong yu i no moa kredit. Adem kredit blong gohed.',
    openBilling: 'Opem biling',
    addCredits: 'Adem kredit',
    dismiss: 'Klosem',
    titleProvider: provider => `Kredit i finis — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Haedem saedba',
    showSidebar: 'Soem saedba',
    search: 'Serjem',
    searchTitle: 'Serjem sesen, vyu, mo aksen',
    swapSidebarSides: 'Jenisim saed blong saedba',
    swapSidebarSidesTitle: 'Jenisim saed blong sesen mo fail brausa',
    hideRightSidebar: 'Haedem raet saedba',
    showRightSidebar: 'Soem raet saedba',
    muteHaptics: 'Maatem haptiks',
    unmuteHaptics: 'Aonom haptiks',
    openSettings: 'Openem setings',
    openStarmap: 'Openem memori graf',
    openKeybinds: 'Kibod sotkat',
    layoutEditor: 'Leiaot edita',
    layoutEditorTitle: 'Leiaot edita — ⌘-click i risetem leiaot',
    minimize: 'Mejkem smol',
    maximize: 'Mejkem big',
    closeWindow: 'Klosem'
  },
  keybinds: {
    title: 'Kibod sotkat',
    search: 'Serjem sotkat…',
    rebind: 'Rebindim',
    reset: 'Risetem long defol',
    resetAll: 'Risetem evriwan',
    pressKey: 'Presem wan ki…',
    set: 'Setim',
    categories: {
      composer: 'Komposa',
      profiles: 'Profail',
      session: 'Sesen',
      navigation: 'Navegesen',
      view: 'Luk'
    },
    actions: {
      'keybinds.openPanel': 'Openem sotkat blong kibod',
      'nav.commandPalette': 'Openem komand palet',
      'nav.commandCenter': 'Openem komand senta',
      'nav.settings': 'Openem seting',
      'nav.profiles': 'Openem profail',
      'nav.skills': 'Openem skil',
      'nav.messaging': 'Openem mesij',
      'nav.artifacts': 'Openem atifak',
      'nav.cron': 'Openem wok we i skejul',
      'nav.agents': 'Openem ejen',
      'session.new': 'Niu sesen',
      'session.newTab': 'Niu sesen tab',
      'session.newWindow': 'Niu windo',
      'session.next': 'Nekis sesen',
      'session.prev': 'Sesin bifo',
      'session.slot.1': 'Swis long sesin resen 1',
      'session.slot.2': 'Swis long sesin resen 2',
      'session.slot.3': 'Swis long sesin resen 3',
      'session.slot.4': 'Swis long sesin resen 4',
      'session.slot.5': 'Swis long sesin resen 5',
      'session.slot.6': 'Swis long sesin resen 6',
      'session.slot.7': 'Swis long sesin resen 7',
      'session.slot.8': 'Swis long sesin resen 8',
      'session.slot.9': 'Swis long sesin resen 9',
      'session.focusSearch': 'Sakem sesin',
      'session.togglePin': 'Pinim / no pinim sesin nao',
      'workspace.newWorktree': 'Niu woktri',
      'composer.focus': 'Fokus komposa',
      'composer.modelPicker': 'Openem pikim model',
      'composer.voice': 'Stat / stop voes toktok',
      'view.toggleSidebar': 'Saoem / haedem saedba sesin',
      'view.toggleRightSidebar': 'Saoem / haedem brausa fael',
      'view.toggleReview': 'Saoem / haedem pen riviu',
      'view.showFiles': 'Soem brausa fael',
      'view.showTerminal': 'Tanel terminal',
      'view.newTerminal': 'Niu terminal',
      'view.nextTerminal': 'Nekis terminal',
      'view.prevTerminal': 'Bifo terminal',
      'view.closeTerminal': 'Klosim terminal',
      'view.terminalSelection': 'Sendem seleksen blong terminal i go long komposa',
      'view.closeTab': 'Klosim tab',
      'view.reopenTab': 'Opem bak tab we i klos',
      'view.flipPanes': 'Swepem saed blong saedba',
      'appearance.toggleMode': 'Tanel laet / dak',
      'profile.default': 'Swich long profil defolt',
      'profile.switch.1': 'Swich long profil 1',
      'profile.switch.2': 'Swich long profil 2',
      'profile.switch.3': 'Swich long profil 3',
      'profile.switch.4': 'Swich long profil 4',
      'profile.switch.5': 'Swich long profil 5',
      'profile.switch.6': 'Swich long profil 6',
      'profile.switch.7': 'Swich long profil 7',
      'profile.switch.8': 'Swich long profil 8',
      'profile.switch.9': 'Swich long profil 9',
      'profile.switch.10': 'Swich i go long profail 10',
      'profile.switch.11': 'Swich i go long profail 11',
      'profile.switch.12': 'Swich i go long profail 12',
      'profile.switch.13': 'Swich i go long profail 13',
      'profile.switch.14': 'Swich i go long profail 14',
      'profile.switch.15': 'Swich i go long profail 15',
      'profile.switch.16': 'Swich i go long profail 16',
      'profile.switch.17': 'Swich i go long profail 17',
      'profile.switch.18': 'Swich i go long profail 18',
      'profile.next': 'Nekis profail',
      'profile.prev': 'Profail bifo',
      'profile.toggleAll': 'Togol viu blong ol profail',
      'profile.create': 'Mekem profail',
      'composer.send': 'Senem mesej',
      'composer.newline': 'Insatem niulaen',
      'composer.steer': 'Stia tan i stap ron',
      'composer.queue': 'Kiuim mesej',
      'composer.sendQueued': 'Senem nekis tan long kiu',
      'composer.mention': 'Refrens long ol fael, folda, URL',
      'composer.slash': 'Palet blong slash komand',
      'composer.help': 'Kwik halp',
      'composer.history': 'Sakel popova / histri',
      'composer.cancel': 'Klosim popova · kansel ron'
    },
    subtitle: open => `Klikim wan sotkat blong jenisim hem · ${open} i openem panel ia bakegen.`,
    conflictWith: label => `I bound tu long “${label}”`
  },
  language: {
    label: 'Lanwis',
    description: 'Chusim lanwis blong desktap intafes.',
    saving: 'I stap sevim lanwis…',
    saveError: 'Lanwis apdet i fof',
    switchTo: 'Swichim lanwis',
    searchPlaceholder: 'Sajem lanwis…',
    noResults: 'Nogat lanwis i faen'
  },
  settings: {
    closeSettings: 'Klosim seting',
    exportConfig: 'Ekspot konfig',
    importConfig: 'Impot konfig',
    resetToDefaults: 'Resetim long defol',
    resetConfirm: 'Resetem evri seting i go long OpenAmer defol?',
    exportFailed: 'Ekspot i fof',
    resetFailed: 'Reset i fof',
    nav: {
      providers: 'Provida',
      providerAccounts: 'Akaont',
      providerApiKeys: 'API ki',
      providerCustomEndpoints: 'Kastom Endpoen',
      gateway: 'Getwei',
      apiKeys: 'Tuls & Kis',
      keybinds: 'Sotkat blong Kiboed',
      keysTools: 'Ol tul',
      keysSettings: 'Seting',
      mcp: 'MCP',
      archivedChats: 'Chat we i archive',
      about: 'Abaut',
      billing: 'Biling',
      notifications: 'Ol notis',
      plugins: 'Plagins',
      groups: {
        chat: 'Toktok & ansa',
        connect: 'Akses & ki',
        behavior: 'Fasin',
        surface: 'Intafes',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Disple',
        language: 'Lanwis',
        pet: 'Kompanion',
        theme: 'Tem'
      },
      modelViews: {
        main: 'Men model',
        fallback: 'Bak model',
        auxiliary: 'Hep model',
        subagents: 'Sub-ejen',
        moa: 'Miks blong ol egen'
      }
    },
    plugins: {
      empty: 'I no gat desktap plagin i stap yet.',
      kinds: {
        bundled: 'bundol',
        disk: 'long disk',
        runtime: 'taem ron'
      },
      title: 'Desktop plagins',
      blurb:
        'UI ekstensen we i lod long app ia — i kam wetem build, o i putum long desktop-plugins folda (inkluding olgeta we OpenAmer i raetem). Blong disablem i unloadem plugin long taem ia mo i stap olsem taem i restart.',
      count: n => `${n} oli instal finis`,
      openFolder: 'Openem plugins folda',
      rescan: 'Reskan',
      reveal: 'Soem long fael manija',
      enable: 'Enebol',
      disable: 'Disebol',
      failed: 'i no wok',
      manage: 'Manijem ejent plagins'
    },
    notifications: {
      title: 'Notifikesen',
      intro:
        'Natif desktap notifikesen, i narafala long ol tos insaed app. Olgeta i blong divaes ya nomo — evri kompyuta i holem sekan seting blong hem.',
      enableAll: 'Aktive notifikesen',
      enableAllDesc: 'Masta swis. Tanem hem i of blong silentim evri notifikesen i stap daon.',
      focusedHint: 'Ol alert blong finis i save faia nomo taem OpenAmer i stap long bakgraon.',
      kinds: {
        approval: {
          label: 'Nidim apruval',
          description: 'Wan komand i stap wet blong yu apruv o rejekt hem.'
        },
        input: {
          label: 'Nidim input',
          description: 'OpenAmer i bin askem wan kwestin o i nidim wan paswod o sekret.'
        },
        turnDone: {
          label: 'Rispos i rere',
          description: 'Wan taen i finis taem OpenAmer i stap long bakgraon.'
        },
        turnError: {
          label: 'Taen i fail',
          description: 'Wan taen i finis wetem wan eroa.'
        },
        backgroundDone: {
          label: 'Bakgraon tas i finis',
          description: 'Wan komand terminal we i stap long bakgraon i finis.'
        },
        credits: {
          label: 'Ol alert blong kredit',
          description: 'Akses long kredit i stop o i kam bakegen.'
        }
      },
      test: 'Sendem test notifikesen',
      testTitle: 'OpenAmer',
      testBody: 'Notifikesen i wok.',
      testSent: 'Test i go. Sapos i no gat samting, chekem notifikesen pemisen blong OS mo Focus/Do Not Disturb.',
      testUnsupported: 'Sistem ia i no sapotem native notifikesen.',
      completionSoundTitle: 'Sond blong Finis',
      completionSoundDesc: 'Sond i plei taem wan ejent i finis. Jusum wan preset mo lukim preview hia.',
      completionSoundPreview: 'Traem'
    },
    searchPlaceholder: {
      keys: 'Sakem ol API ki...',
      mcp: 'Sakem ol MCP sava...',
      sessions: 'Sakem ol sesen akiv...',
      about: 'Abaut OpenAmer Deskrop',
      config: 'Sertem seting...',
      gateway: 'Konekesen long getaway...'
    },
    modeOptions: {
      light: {
        label: 'Laet',
        description: 'Ol braet saefes blong desktap'
      },
      dark: {
        label: 'Dak',
        description: 'Wokspes we i no gat tumas glaer'
      },
      system: {
        label: 'Sistem',
        description: 'Folem look blong OS'
      }
    },
    appearance: {
      title: 'Look',
      intro:
        'Ol preferens blong disple long desktap nomo. Mode i kontrolem braetnes; tema i kontrolem akent palet mo stael blong saefes blong chat.',
      colorMode: 'Mode blong Kala',
      colorModeDesc: 'Pikim wan fiksim mode o lego OpenAmer i folem setting blong sistem blong yu.',
      toolViewTitle: 'Disple blong Tool Call',
      toolViewDesc: 'Prodak i haedem ol raw payload blong tul; Teknikal i soem ful input/output.',
      uiScaleTitle: 'Skale blong UI',
      translucencyTitle: 'Transluensi blong windo',
      translucencyDesc: 'Yu save luk desktap blong yu tru long ful windo. macOS mo Windows nomo.',
      backdropTitle: 'Bakdrop blong Chat',
      backdropDesc: 'Pikja blong statue we i no strong tumas i stap baksaed long konvesesen.',
      pet: {
        intro:
          'Adoptem wan animeted petdex maskot we i flot antap long app mo i rispond long samting we OpenAmer i mekem — i ron taem ol tul i wok, i selebreit taem i win, mo i kros taem i gat eror.',
        restartHint:
          'Ol pet i nidim wan kwik restart — app we i ron i stat bifo oli adem dis ficha. Klosem mo reopenem OpenAmer, oraet kambak long hia.',
        on: 'Wok',
        off: 'No wok',
        scaleTitle: 'Saes',
        scaleDesc: 'Resaesem maskot we i flot. I aply long evri ples wantaem.',
        roamTitle: 'Wokbaot',
        roamDesc: 'Letem pet i wokbaot long windo hem wan taem i stap nating.',
        chooseTitle: 'Jusum wan pet',
        chooseDesc: 'Taem yu jusum wan, i instalem (sapos i nid) mo i mekem i aktif.',
        searchPlaceholder: 'Serjem ol pet…',
        unreachable: 'Mi no save kasem galeri petdex. Chekem koneksen blong yu mo reopenem pej ya.',
        installedTag: 'instol',
        generatedTag: 'Jeneret',
        deleteBody: 'Dis i deletem pet ya fulwan — i no save instol bak.',
        deleteConfirm: 'Deletem',
        renameTitle: 'Renem pet',
        renamePlaceholder: 'Nemem pet blong yu',
        renameSave: 'Sevem',
        noneAvailable: 'No gat pet we i stap blong aktivat nao.',
        turnOnFailed: 'I no save mekem pet i on.',
        turnOffFailed: 'I no save mekem pet i off.',
        title: 'Animol blong haos',
        noMatch: query => `I no gat animol blong haos we i stret wetem "${query}".`,
        countCapped: (cap, total) => `Soem ${cap} long ${total} — taep blong mekem lis i sot moa.`,
        count: n => `${n} animol blong haos${n === 1 ? '' : 's'}.`,
        uninstall: name => `Tekemaot ${name}`,
        delete: name => `Diletem ${name}`,
        deleteTitle: name => `Diletem ${name}?`,
        rename: name => `Jenisim nem blong ${name}`,
        exportPet: name => `Sendemaot ${name}`,
        adoptFailed: slug => `I no save tekem ${slug} i kam blong hem`,
        uninstallFailed: slug => `I no save aotem ${slug}`,
        renameFailed: slug => `I no save jenisim nem blong ${slug}`,
        exportFailed: slug => `I no save sendemaot ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `I mekem raeting mo ol kontrol long olgeta ples long app i kam bigwan o smol. Cmd/Ctrl wetem +, - mo 0 i wok tu. Naoia: ${percent}%.`,
      embedsTitle: 'Ol embed insaed long teks',
      embedsDesc:
        'Ol praesenting we oli rij i lod long ol saet blong narafala (YouTube, X, …). Ask i soem ples blong olgeta kasem we yu letem wanwan; Always i lod olgeta otomatik; Off i holemtaet ol link nomo.',
      embedsAsk: 'Aesk',
      embedsAlways: 'Oltaem',
      embedsOff: 'Aot',
      embedsReset: (count: number) => `Risetem ${count} we yu letem ${count === 1 ? 'service' : 'services'}`,
      product: 'Prodak',
      productDesc: 'Aksin blong tul we i isi long man wetem ol sot samari.',
      technical: 'Teknikal',
      technicalDesc: 'Inkludim ol raw args/results blong tul mo ol detel blong low-level.',
      themeTitle: 'Tema',
      themeDesc: 'Ol palet blong desktop nomo. Mod we i selekted i aplae antap.',
      themeProfileNote: profile => `I seivim finis long profil ${profile} — evri profil i kipim hem ia wan tema.`,
      installTitle: 'Instolim long VS Code',
      installDesc:
        'Peistim wan id blong extension blong Marketplace (olsem dracula-theme.theme-dracula) blong konvatim tema blong kala blong hem i go long wan palet blong desktop.',
      installPlaceholder: 'pablisa.ekstensen',
      installButton: 'Instolem',
      installing: 'I stap instolim…',
      installError: 'I no save instol tema ya.',
      installed: name => `Putum “${name}” finis.`,
      removeTheme: 'Tekemaot stael',
      importedBadge: 'Karem i kam finis',
      themeDescriptions: {
        cyberpunk: 'Grin neon long blak — matrix terminal',
        ember: 'Krimson mo brons we i wom — foj vaib',
        midnight: 'Blu-vaelet we i dip wetem kool akent',
        mono: 'Grei skel we i klin — simpol mo fokas',
        openamer: 'Glas niutrol wetem blu akent blong OpenAmer',
        'openamer-2026': 'Grei neutral, aksen klos blak, komposa pil — standad 2026',
        slate: 'Blu slate kol — tema divelopa we i fokus',
        'openamer-2027': 'Kanvas papi lape, obsidian dark, wan sigal blou — standard blong 2027'
      },
      themeSearchPlaceholder: 'Sakem ol tema bilong yu o long VS Code Marketplace…',
      themeMarketplaceTag: 'Long VS Code Marketplace'
    },
    config: {
      none: 'Nating',
      noneParen: '(nating)',
      builtinOnly: 'I stap insaed nomo',
      notSet: 'I no set',
      commaSeparated: 'ol valiu wetem koma',
      loading: 'I stap loadim konfiguresen blong OpenAmer...',
      emptyTitle: 'Nating blong konfigurem',
      emptyDesc: 'Seksen ia i no gat setting blong jenisim.',
      failedLoad: 'Oli no save loadim ol setting.',
      autosaveFailed: 'Otosave i no wok.',
      imported: 'Oli impotom konfig.',
      invalidJson: 'Konfig JSON i no stret.',
      keepAwakeTitle: 'Holem komputer i no slip',
      keepAwakeDesc:
        'Blokem masin ia blong i no slip, blong ol long run o naet run i gohed. Laet blong skrin i save daun yet.'
    },
    credentials: {
      pasteKey: 'Pestim ki',
      optional: 'I no mas',
      enterValueFirst: 'Putum wan valiu fastaem.',
      couldNotSave: 'I no save sevum kredensial.',
      remove: 'Tekemaot',
      getKey: 'Kasem wan ki',
      saving: 'I stap seiv',
      pasteLabelKey: label => `Putum ki blong ${label}`
    },
    envActions: {
      credentialActions: 'Aksen blong kredensial',
      manageInKeys: 'Manij long API Keys',
      docs: 'Doks',
      hideValue: 'Haidim valiu',
      revealValue: 'Soem valiu',
      replace: 'Replesem',
      set: 'Setim',
      clear: 'Kliarem',
      actionsFor: label => `Ol aksen blong ${label}`
    },
    gateway: {
      loading: 'I stap lodim seting blong gateway...',
      unavailableTitle: 'Seting blong gateway i no stap',
      unavailableDesc: 'Brij blong desktop IPC i no soem seting blong gateway.',
      title: 'Koneksen blong gateway',
      envOverride: 'ova-raid blong env',
      intro:
        'OpenAmer Desktop i stat wan lokol gateway blong hem wan long defolt. Yusim wan rimot gateway taem yu wantem app ya blong kontrolim wan OpenAmer backend we i stap ron finis long narafala masin o long baksaet blong wan trastem proxy. Pikim wan profael daon ya blong givim hem wan rimot host.',
      appliesTo: 'I aplae long',
      allProfiles: 'Olgeta profael',
      defaultConnection: 'Defolt koneksen blong evri profael we i no gat ova-raid blong hem wan.',
      envOverrideTitle: 'Ol environment variable i stap kontrolim sesen blong desktop ya.',
      envOverrideDesc:
        'Aotem OPENAMER_DESKTOP_REMOTE_URL mo OPENAMER_DESKTOP_REMOTE_TOKEN blong yusim seting we i seiv finis daon ya.',
      cloudNoAgents: {
        before: 'I no gat wan ejen long akaont ya. Mekem wan long',
        linkText: 'portal bilong OpenAmer',
        after: ', afta rifresim.'
      },
      cloudRefresh: 'Rifresim',
      cloudConnect: 'Konekt',
      cloudConnecting: 'I stap konekt…',
      cloudDiscoverFailed: 'I no save lodim ol ejen OpenAmer Cloud blong yu',
      cloudConnectFailed: 'I no save konekt long ejen ya',
      cloudSignInFailed: 'Sain-in long OpenAmer Cloud i no wok',
      cloudSignedOutTitle: 'Yu bin saen aot long OpenAmer Cloud',
      cloudSignedOutMessage: 'Klinim sesen OpenAmer Cloud.',
      cloudConnectedTitle: 'I konekt',
      cloudConnectedPill: 'I konekt',
      cloudAgentProvisioning: 'I stap provisen…',
      remoteUrlTitle: 'URL longwe',
      remoteUrlDesc: 'Base URL blong backend dashboard longwe. Ol prefix blong path i sapot, olsem /openamer.',
      probing: 'I stap chek olsem wanem gateway ya i autentiket…',
      probeError: 'I no save kasem gateway ya yet. Chekem URL ya — metod bilong aut i bae kamap taem i respond.',
      signedIn: 'Yu bin saen in',
      signIn: 'Saen in',
      signOut: 'Sain aot',
      authTitle: 'Aotentikesen',
      authSignedInPassword: 'Disfala getwe i yusum wan yusnem mo paswod. Yu sain in finis; sesen i rifres otomatik.',
      authSignedInOauth: 'Disfala getwe i yusum OAuth. Yu sain in finis; sesen i rifres otomatik.',
      authNeedsPassword: 'Disfala getwe i yusum wan yusnem mo paswod. Sain in blong autoraisem dis desktop ap.',
      tokenTitle: 'Sesen token',
      tokenDesc:
        'Dashboard sesen token we i yusum blong REST mo WebSocket akses. Livim i emti blong kipim token we i sev.',
      savedToken: 'i sev',
      pasteSessionToken: 'Peistim sesen token',
      testRemote: 'Testim rimot',
      saveForRestart: 'Sev blong nekis restart',
      saveAndReconnect: 'Sev mo konektem bak',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Soem desktop.log long maneja blong fail blong yu — i yusful taem getwe i no save stat.',
      openLogs: 'Opem logs',
      incompleteTitle: 'Rimot getwe i no ful',
      incompleteSignIn: 'Putum wan rimot URL mo sain in bifo yu switj i go long rimot.',
      incompleteToken: 'Putum wan rimot URL mo sesen token bifo yu switj i go long rimot.',
      incompleteSignInTest: 'Putum wan rimot URL mo sain in bifo yu testim.',
      incompleteTokenTest: 'Putum wan rimot URL mo sesen token bifo yu testim.',
      enterUrlFirst: 'Yu mas enterim wan remote URL yAH.',
      restartingTitle: 'Gateway connection i restart',
      savedTitle: 'Gateway settings i save',
      restartingMessage: 'OpenAmer Desktop i reconnect long saved settings — shell i kip open.',
      savedMessage: 'Yu save long nex restart.',
      reachableTitle: 'Yu save reach remote gateway',
      signedOutTitle: 'Yu sign out',
      signedOutMessage: 'Yu klier remote gateway session.',
      failedLoad: 'Gateway settings i no load',
      signInFailed: 'Yu no sign in gut.',
      signOutFailed: 'Yu no sign out gut.',
      testFailed: 'Remote gateway test i no succeed',
      applyFailed: 'Yu no apply gateway settings',
      saveFailed: 'Yu no save gateway settings',
      sshTitle: 'Konnekt long SSH',
      sshDesc:
        'OpenAmer i lan long remote long SSH, mo tunnel i go long this app — yu no nid start o expose yuself. Dis i nid wok long key-based SSH access long host.',
      sshTrustHint: 'First host key wey i present i trust mo pin; olater changes i fail closed.',
      sshHostTitle: 'Sapos',
      sshHostDesc: 'user@host, o wan Host alias long ~/.ssh/config.',
      sshHostPick: 'Choose wan sapos…',
      sshHostPickTitle: 'Ost',
      sshHostPickDesc: 'Wan alias blong Ost long ~/.ssh/config, o Kastom blong taep wan.',
      sshHostCustom: 'Kastom (taep manuol)…',
      sshUserTitle: 'Yusa',
      sshUserDesc: 'Blang = ~/.ssh/config o yusa blong yu nao.',
      sshUserPlaceholder: 'long ~/.ssh/config',
      sshPortTitle: 'Pot',
      sshPortDesc: 'Blang = 22 o pot long ~/.ssh/config.',
      sshKeyTitle: 'Fael aedentiti',
      sshKeyDesc: 'Rod blong privat ki. Blang = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Rod blong OpenAmer (opsional)',
      sshOpenAmerPathDesc: 'Ful rod i go long remote openamer binary. Blang = otomatik faenem.',
      sshOpenAmerPathPlaceholder: 'otomatik faenem',
      sshTestConnection: 'Testem SSH',
      sshConnect: 'Konekt',
      sshButtonsHint: 'Sev i wok long nekis laon. Konekt i konekt bakegen nao.',
      sshIncompleteHost: 'Taep wan SSH ost bifo yu konekt.',
      sshErrUnreachable: 'Mi no save kasem dat ost tru long SSH. Chekem ost, pot, mo netwok blong yu.',
      sshErrAuth:
        'SSH aotentikieson i foldaon. Putum ki blong yu long ssh-agent (ssh-add) o setem wan IdentityFile long ~/.ssh/config — OpenAmer i ron ssh nomo, i no askem yu.',
      sshErrHostKey:
        'Ki blong ost i JENIS since yu las konekt. Verifae se i stret, orait ron ssh-keygen -R <host> mo konekt bakegen.',
      sshErrNotInstalled:
        'OpenAmer i no installed long remote host. Instolim long hem (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o setim path blong OpenAmer.',
      sshErrPlatform:
        'Remote platform i no sapot. Mod SSH blong OpenAmer Desktop i sapot Linux, macOS, mo Windows remote host.',
      sshErrTimeout: 'SSH koneksen i taem aut. Ating host i no reachable o i slip.',
      sshErrUpdateRequired: 'Apdeitim OpenAmer long remote host bifo yu konekt wetem Desktop SSH.',
      sshErrUnknown: 'SSH koneksen i fail.',
      modeTitle: 'Moud blong koneksen',
      localTitle: 'Lokol getwe',
      localDesc: 'Statim wan praevet OpenAmer bakend long localhost. Hem i defolt mo i wok oflaen.',
      inheritTitle: 'Yusum defolt getwe',
      inheritDesc: 'Klarim ova-raid blong profael ya mo yusum defolt koneksen.',
      remoteTitle: 'Rimot getwe',
      remoteDesc: 'Konektim desktop sel ya long wan rimot OpenAmer bakend.',
      remoteAuthHint:
        'Ol getwe we oli host i yusum OAuth no wan yusnem mo paswod; ol getwe we yu yet i host i save yusum wan token blong sesen.',
      cloudTitle: 'OpenAmer Klaod',
      cloudDesc:
        'Saen in wan taem long OpenAmer Klaod mo pikim wan long ol ejen long akaont blong yu — no nid blong pastem URL.',
      cloudSignInTitle: 'OpenAmer Klaod',
      cloudSignIn: 'Saen in long OpenAmer Klaod',
      cloudSignedIn: 'Saen in finis long OpenAmer Klaod',
      cloudNeedsSignIn: 'Saen in long OpenAmer Klaod blong faenem ol ejen long akaont blong yu.',
      cloudSignedInDesc: 'Yu saen in finis. Pikim wan ejen daon ya; sesen i rifres otomatik.',
      cloudAgentsTitle: 'Ol ejen blong yu',
      cloudOrgPickerTitle: 'Pikim wan organisesen',
      cloudOrgSelect: 'Pikim',
      cloudOrgChange: 'Jensim org',
      cloudLoadingAgents: 'I stap lodim ol ejen blong yu…',
      profileConnection: profile =>
        `Koneksen i wok nomo taem “${profile}” i profael we i aktif. Jusum Yusum difol getwei blong tekemaot spesel seting blong hem.`,
      cloudOrgRole: role => `Wok: ${role}`,
      cloudConnectedTo: name => `I konekt long ${name}.`,
      cloudStatusLabel: status => `Stetas: ${status}`,
      signInWith: provider => `Saen in wetem ${provider}`,
      authNeedsOauth: provider =>
        `Getwei ya i yusum OAuth. Saen in wetem ${provider} blong givim raet long ap ya blong deskt op.`,
      existingToken: value => `Tokan we i stap finis ${value}`,
      connectedTo: (baseUrl, version) => `I konekt long ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Yu save kasem: ${host} (${platform}) — OpenAmer i stap`
    },
    keys: {
      loading: 'I stap lodim API keys mo credentials...',
      failedLoad: 'API keys i no lod.',
      empty: 'I no gat samting i konfigur long kategori ya yet.'
    },
    mcp: {
      loading: 'I stap lodim MCP servers...',
      failedLoad: 'MCP config i no lod.',
      nameRequiredTitle: 'Nem i nid.',
      nameRequiredMessage: 'Givim wan config key long MCP server ya.',
      objectRequired: 'Server config i mas wan JSON object.',
      invalidJson: 'MCP JSON i no valid.',
      saveFailed: 'Sev i fail.',
      removeFailed: 'Remuv i fail.',
      gatewayUnavailableTitle: 'Gateway i no available.',
      gatewayUnavailableMessage: 'Konekt moa long gateway bifo yu rilod MCP.',
      reloadedTitle: 'MCP tools i rilod.',
      reloadedMessage: 'Niufala tool schemas i apply long niufala turns.',
      reloadFailed: 'MCP rilaod i fail',
      savedTitle: 'MCP server i save',
      newServer: 'Niu server',
      reload: 'Rilaod MCP',
      reloading: 'I rilaod...',
      emptyTitle: 'No MCP server',
      emptyDesc: 'Add long stdio o HTTP server long i mak MCP tools i kamap.',
      disabled: 'i no aktiw',
      editServer: 'Haposim server',
      name: 'Nem',
      serverJson: 'JSON bilong server',
      remove: 'Remov',
      saveServer: 'Server i save',
      test: 'Testim connection',
      testing: 'I test...',
      testFailed: 'Connection i fail',
      tabServers: 'Server',
      tabCatalog: 'Kataloq',
      catalogLoading: 'I load MCP kataloq...',
      catalogLoadFailed: 'MCP kataloq i fail long i load',
      catalogEmpty: 'I no gat eni entri long katalog.',
      catalogInstalled: 'Instol finis',
      catalogEnabled: 'I stap wok',
      catalogNeedsInstall: 'I nidim bild',
      catalogInstall: 'Instol',
      catalogInstalling: 'I stap instol...',
      catalogEnvRequired: 'Fulumap ol valiu we i nidim bifo instol.',
      statusConnecting: 'I stap konekt…',
      statusNeedsAuth: 'I nidim autentikesen',
      statusError: 'Eroa',
      statusOff: 'I off',
      allServers: 'Ol server',
      authenticatedTitle: 'I autentiket finis',
      waitingForBrowser: 'I stap wet long browser…',
      authenticate: 'Autentiket',
      unsavedConnect: 'I no sev yet — sev mcp.json blong konekt.',
      noOutput: 'I no gat autput yet.',
      savedMessage: name => `${name} i stat wok afta MCP i lod bakegen.`,
      testOk: count => `Konek finis — ${count} tul${count === 1 ? '' : 's'} i stap`,
      enableServer: name => `Mekem ${name} i wok`,
      disableServer: name => `Stopem ${name}`,
      serverEnabled: name => `${name} i wok — blong ol niufala sesen.`,
      serverDisabled: name => `${name} i stop — blong ol niufala sesen.`,
      toggleFailed: name => `I no save jenisim ${name}`,
      catalogInstallStarted: name => `Stap instolem ${name}... bambae i wok long ol niufala sesen taem i finis.`,
      catalogInstallFailed: name => `I no save instolem ${name}`,
      catalogEnvPrompt: name => `${name} i nidim infomesen blong saen in`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} i wok`,
      authenticatedMessage: (server, count) => `${server}: ${count} tul`,
      enableTool: tool => `Mekem ${tool} i wok`,
      disableTool: tool => `Blokem ${tool}`
    },
    model: {
      loading: 'I stap lodim konfiguresen blong model...',
      appliesDesc: 'I aply long ol niu sesen. Yusum model picker long komposa blong hot-swap aktive chat.',
      provider: 'Provida',
      model: 'Model blong AI',
      applying: 'Stap putum long wok...',
      defaultsLabel: 'Ol setting blong stat',
      reasoning: 'Tingting',
      reasoningOff: 'I no wok',
      defaultsFailed: 'I no save sevem ol setting blong stat blong model',
      auxiliaryTitle: 'Ol model blong help',
      resetAllToMain: 'Putumbak evriwan long men model',
      auxiliaryDesc:
        'Ol wok blong help oli yusum men model sipos yu no jusum wan narawan. Jusum wan spesel model blong wan wok blong jenisim hemia.',
      setToMain: 'Yusum men model',
      change: 'Jenisim',
      autoUseMain: 'otomatik · yusum men model',
      providerDefault: '(difol blong provaeda)',
      fallbackAdd: 'Adem wan model blong bakap',
      fallbackEmpty: 'I no gat model blong bakap — bae i yusum difol model kasem we hem i fel.',
      notInCatalog:
        'i no stap long lis blong ol model blong provaeda ya — ol rikwes oli save go long wan model blong bakap.',
      tasks: {
        vision: {
          label: 'Lukluk',
          hint: 'Analisis blong pikja'
        },
        web_extract: {
          label: 'Tekemaot infomesen long web',
          hint: 'Sotem pej'
        },
        compression: {
          label: 'Mekem i smol',
          hint: 'Sotem konteks'
        },
        skills_hub: {
          label: 'Senta blong ol skil',
          hint: 'Luka skil'
        },
        approval: {
          label: 'Givim raet',
          hint: 'Waes fasin blong givim raet otomatik'
        },
        mcp: {
          label: 'MCP',
          hint: 'Darektem ol tul blong MCP'
        },
        title_generation: {
          label: 'Mekem taetel',
          hint: 'Ol taetel blong sesen'
        },
        curator: {
          label: 'Man blong jusumaot',
          hint: 'Jekem yus blong ol skil'
        }
      },
      moaDesc:
        'Konfigurem ol preset we i gat nem we i kam olsem ol model aninit long provida Mixture of Agents. Agrigeta ya nao i model we i tek aksen - hem i ron long evri step blong tool loop mo fulap long kost blong ron i bil long provida blong hem.',
      staleAux: (count, names, provider) =>
        `${count} wok halp${count === 1 ? '' : 's'} (${names}) i ron yet long ${provider}, i no long main model blong yu.`,
      otherProviders: 'ol narafala provida',
      setDefault: 'Setim default',
      addPreset: 'Adem preset',
      addReference: 'Adem model referens',
      aggregator: 'Agrigeta'
    },
    providers: {
      disconnectInTerminal: 'Katem koneksen (i ronem koman blong tekemaot long terminal)',
      removedTitle: 'Akaont i tekemaot',
      noProviderKeys: 'I no gat ki blong API blong provaida.',
      searchKeys: 'Lukluk ol provaida…',
      noKeysMatch: 'I no gat provaida i matj long lukluk blong yu.',
      localEndpoint: {
        title: 'Endpoint lokol / kastom',
        description:
          'Poinem OpenAmer long eni endpoint we i compatible long OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'I stap lodim ol provaida...',
      connectAccount: 'Konektem wan akaon',
      haveApiKey: 'Yu gat wan API ki?',
      intro:
        'Saen in wetem wan sabskripsen — yu no nid blong kopi wan API ki. OpenAmer i mekem saen in long braosa blong yu, stret insaed long ap.',
      connected: 'I konek finis',
      collapse: 'Satem',
      connectAnother: 'Konektem wan narafala provaeda',
      otherProviders: 'Ol narafala provaeda',
      disconnect: 'Katemaot koneksen',
      removeConfirm: provider => `Remaovem ${provider}?`,
      removeExternalGeneric: provider => `CLI blong ${provider} nao i kontrolem hem — yu mas rimuvum long ples ia.`,
      removeKeyManaged: provider => `${provider} i yusum wan ki blong API. Remaovem long Ol Ki blong API.`,
      removeTerminalConfirm: (provider, command) =>
        `Katemaot koneksen blong ${provider}? Hemia bambae i ronem "${command}" long ples blong raetem koman blong kliarem infomesen blong saenin.`,
      removeTerminalRunning: provider =>
        `I stap ronem koman blong katemaot koneksen blong ${provider} long ples blong raetem koman…`,
      removedMessage: provider => `Oli rimuvum ${provider} finis.`,
      failedRemove: provider => `I no save rimuvum ${provider}`
    },
    sessions: {
      loading: 'I stap lodim ol sesen arkiv…',
      archivedTitle: 'Ol sesen arkiv',
      archivedIntro:
        'Ol chat arkiv i haed long saedba, be i holem ol mesij blong olgeta. Ctrl/⌘-click wan chat long saedba blong arkivim.',
      emptyArchivedTitle: 'I no gat wan samting i arkiv',
      emptyArchivedDesc: 'Arkivim wan chat blong haedim long ya.',
      unarchive: 'Tekemaot long arkiv',
      deletePermanently: 'Tekemaot olgeta',
      restored: 'I bin restorem',
      autoArchiveTitle: 'Otomatik arkivim ol chat i olfala',
      autoArchiveDesc:
        'Otomatik arkivim ol chat yu no bin tajem long wan taem. Ol chat we i pin i no save arkiv, mo i no gat samting i delete — ol chat arkiv i jus muv i kam ya.',
      autoArchiveDaysLabel: 'Arkivim bihaen',
      autoArchiveDaysUnit: 'ol dei i no gat aktiviti',
      autoArchiveFailed: 'No save updetem auto-archive',
      defaultDirTitle: 'Default folda blong projek',
      defaultDirDesc:
        'Ol niu sesen i stat long folda ya sapos yu no pikim narawan. Livim i no set blong yusum hom folda blong yu.',
      defaultDirUpdated: 'Default folda blong projek i updet — statem niu chat (Ctrl/⌘+N) blong i wok',
      change: 'Jenisim',
      choose: 'Pikim',
      clear: 'Kliarem',
      notSet: 'I no set',
      failedLoad: 'No save lodim ol archived sesen',
      unarchiveFailed: 'Unarchive i no wok',
      deleteFailed: 'Delet i no wok',
      updateDirFailed: 'No save updetem default folda',
      clearDirFailed: 'No save kliarem default folda',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Dilitim "${title}" blong olwe? Yu no save mekem i kambak.`,
      defaultsTo: label => `Defol hem i ${label}.`
    },
    toolsets: {
      loadingConfig: 'I lodim konfiguresen',
      savedTitle: 'Kredensial i sev',
      removedTitle: 'Kredensial i remov',
      set: 'I set',
      notSet: 'I no set',
      selectedTitle: 'Provider i selekt',
      failedLoad: 'Konfiguresen blong tul i no save lod',
      noProviderOptions: 'Toolset ya i no gat opšen blong provaeda — enabolem mo bae i wok wetem setap blong yu naoia.',
      noProviders: 'Naoia i no gat provaeda blong toolset ya.',
      ready: 'I rere',
      needsSignIn: 'I nidim saen-in',
      needsSetup: 'I nidim setap',
      openamerIncluded: 'Inklud long wan sabskripsen blong OpenAmer — saen in long OpenAmer Portal blong aktivetem.',
      openamerAuthNeededTitle: 'Saen in long OpenAmer Portal',
      openamerAuthSignIn: 'Saen in',
      openamerAuthDoneTitle: 'OpenAmer Portal i konekted',
      openamerAuthDoneMessage: 'Bak-end blong sabskripsen blong yu oli aktive nao.',
      openamerAuthFailed: 'Saen-in long OpenAmer Portal i no finis',
      noApiKeyRequired: 'I no nidim API key.',
      postSetupInstalledHint: 'Instol finis. Reran setap nomo sapos samting i brok.',
      postSetupRun: 'Ranam setap',
      postSetupRerun: 'Reranam setap',
      postSetupInstalled: 'Instol finis',
      postSetupRunning: 'I stap instolem…',
      postSetupStarting: 'I stap stat…',
      postSetupCompleteTitle: 'Setap i finis',
      postSetupErrorTitle: 'Setap i finis wetem eroa',
      webCapabilityUnset: 'No stet',
      webUseForSearch: 'Yu save yus long lukaut',
      webUseForExtract: 'Yu save yus long rakaut',
      webUsedForSearch: 'Backend long lukaut',
      webUsedForExtract: 'Backend long rakaut',
      loadingModels: 'Nek loadim lis long sapos...',
      modelSectionTitle: 'Sapos',
      modelInUse: 'I stap yus',
      modelDefault: 'Defolt',
      modelInactiveHint: 'Yu mas mak dis backend hwan long senisap sapos i.',
      modelSelectedTitle: 'Sapos i mak',
      terminalBackend: {
        sectionTitle: 'Backend long ran',
        loading: 'Nek checkim backends long ran…',
        failedLoad: 'No nesa loadim backends long terminal',
        ready: 'Redi',
        needsSetup: 'Mas setup',
        unavailable: 'No man avale',
        inUse: 'I stap yus',
        selectedTitle: 'Backend i mak',
        needsSetupHint: 'Yu mak dis backend nau — ol komand inap gwin long setup i komplit.',
        selectedMessage: backend =>
          `Ol oda blong ples blong oda oli ron tru long ${backend} nao. Hemia i wok long ol niufala sesen.`,
        failedSelect: backend => `I no save jusum ${backend}`
      },
      savedMessage: key => `${key} i apdet finis.`,
      removedMessage: key => `${key} i kamaot finis.`,
      failedSave: key => `I no save sevem ${key}`,
      failedRemove: key => `I no save tekemaot ${key}`,
      failedReveal: key => `I no save soemaot ${key}`,
      removeConfirm: key => `Tekemaot ${key} long .env?`,
      selectedMessage: provider => `${provider} i stap wok nao.`,
      failedSelect: provider => `I no save jusum ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} i sev finis, be bae i no wok kasem taem yu saen in long potol blong OpenAmer.`,
      postSetupHint: step =>
        `Sistem blong bak i nidim wan taem nomo blong instolem (${step}). I wok long kompiuta ia — i save tekem sam minit.`,
      postSetupCompleteMessage: step => `Instolem ${step} finis.`,
      postSetupErrorMessage: step => `Jekem rikod blong ${step}.`,
      postSetupFailed: step => `I no save mekem ${step} i rere`,
      webSearchActive: backend => `Lukaotem: ${backend}`,
      webExtractActive: backend => `Tekemaot: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} i handelem ${capability} blong intanet nao.`,
      failedSelectCapability: provider => `I no save putum ${provider}`,
      modelCount: count => `${count} modol${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} i wok long ol niufala sesen.`,
      failedSelectModel: model => `I no save jusum ${model}`
    },
    about: {
      heading: 'OpenAmer Desktap',
      versionUnavailable: 'Vesin i no stap',
      updates: 'Apdet',
      checkNow: 'Chek nao',
      checking: 'I stap chek…',
      seeWhatsNew: 'Lukem wanem i niu',
      updateNow: 'Apdet nao',
      releaseNotes: 'Not blong riliz',
      onLatest: 'Yu stap long vesin las.',
      installing: 'Wan apdet i stap instal nao.',
      cantUpdate: 'Dis bild i no save apdet hem yet long insaed long app.',
      cantReach: 'Mifala i no save kasem sava blong apdet.',
      tapCheck: 'Tapim "Chek nao" blong luk apdet.',
      justNowSuffix: '· jiat nao',
      automaticUpdates: 'Otomatik apdet',
      automaticUpdatesDesc: 'OpenAmer i stap chek apdet otomatik long bakgraon mo i talem yu taem wan i redi.',
      never: 'neva',
      justNow: 'jiat nao',
      version: value => `Vesen ${value}`,
      updateReady: count => `Wan niufala apdet i rere (i gat ${count} jenis${count === 1 ? '' : 's'} insaed).`,
      lastChecked: age => `Las taem we i jekem: ${age}`,
      branchCommit: (branch, commit) => `Branj ${branch} · Rekod blong jenis ${commit}`,
      minAgo: count => `${count} minit i pas`,
      hoursAgo: count => `${count} aoa i pas`,
      daysAgo: count => `${count} dei i pas`
    },
    sections: {
      model: 'Model blong AI',
      chat: 'Toktok',
      appearance: 'Apirans',
      workspace: 'Ples blong wok',
      safety: 'Sefti',
      memory: 'Memori & Konteks',
      voice: 'Voes',
      advanced: 'Advanst'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Kastom endpoint',
      delete: 'Delet endpoint',
      emptyTitle: 'No gat kastom endpoint',
      emptyDesc: 'Adem wan OpenAI-kompatibel endpoint i stap daon.',
      providerId: 'ID blong provaida',
      endpointUrl: 'URL blong endpoint',
      defaultModel: 'Defolt model',
      apiKey: 'API ki',
      useForNewChats: 'Yusum long niu toktok',
      discover: 'Faenem ol model',
      newEndpoint: 'Niu enpoint'
    },
    computerUse: {
      checking: 'I stap sekem status blong Yus blong Kompyuta…',
      installHint: 'Instol backend blong cua-driver long andanit ya blong draevem masin ya.',
      screenRecording: 'Rekoding blong Skrin',
      driverHealth: 'Helt blong draeva',
      ready: 'Yus blong Kompyuta i redi. Askem ejen blong kapsem wan app mo klik raon.'
    },
    uninstall: {
      dangerZone: 'Zon blong denja',
      confirm: 'Konfemem uninstol',
      action: 'Uninstol OpenAmer',
      guiTitle: 'Uninstol Chat GUI nomo',
      guiDesc: 'Aotem desktop app ya. Ejen blong OpenAmer, konfig blong yu, mo ol chat i stap yet.',
      guiConsequence: 'desktop Chat GUI (app ya mo data blong hem)',
      liteTitle: 'Uninstol GUI + ejen, kipim data blong mi',
      liteDesc: 'Aotem app ya mo ejen blong OpenAmer, be kipim konfig, ol chat, mo ol sikret blong wan fiuja reinstol.',
      liteConsequence: 'Chat GUI mo ejen blong OpenAmer (konfig, ol chat, mo ol sikret oli stap)',
      fullTitle: 'Uninstol evri samting',
      fullDesc:
        'Aotem app ya, ejen ya, mo evri data blong yusa - konfig, ol chat, ol wok we oli planem, ol sikret, mo ol log.',
      fullConsequence:
        'EVRISAMTING - Chat GUI, ejen blong OpenAmer, mo evri konfig, ol chat, ol sikret, mo ol log blong yu'
    },
    billingUi: {
      threshold: 'Mak',
      thresholdAria: 'Mak blong otomatik refil',
      reloadTo: 'Rilod i go long',
      reloadToAria: 'Namba blong rilod blong otomatik refil',
      turnOffQuestion: 'Temem otomatik refil?',
      turnOff: 'Temem',
      disable: 'Dismes',
      openVerification: 'Openem pej blong verifikesen',
      dismiss: 'Klosem',
      waiting: 'Wetem link blong verifikesen…',
      verifyToContinue: 'Verifai blong gohed',
      openPortal: 'Openem portal',
      currentPlan: 'Plan blong nau',
      scheduled: 'Skedul',
      downgrade: 'Daungreid',
      backToBilling: 'Go bak long biling',
      plans: 'Ol plan',
      noPlans: 'Nogat plan blong jenis long hem nao.',
      tryAgain: 'Traem bakegen'
    },
    memoryProvider: {
      loadFailed: error => `Seting blong provida blong memori i no bin lod: ${error}`,
      retry: 'Traem bakegen',
      loading: 'I stap lod seting blong provida blong memori...',
      settingsTitle: label => `${label} seting`,
      pillSet: label => `${label} i set`,
      pillUnset: label => `${label} i no set`,
      fullConfig: 'Ful konfig…'
    }
  },
  skills: {
    skillArchivedTitle: 'Skil i bin archive',
    skillArchivedMessage: 'Yu save restorem long openamer curator restore.',
    hub: {
      searchPlaceholder: 'Serchem skil hub',
      search: 'Serch',
      searching: 'I stap serch...',
      connectingHubs: 'I stap konekt long ol skil hub...',
      connectedHubs: 'Ol hub i konekt:',
      featured: 'Ol skil we oli makem',
      landingHint:
        'Serchem hub blong lukluk ol skil we yu save instalem long ofisol indeks, GitHub, mo ol source blong komuniti.',
      noResults: 'I no gat skil we i fit long hub.',
      installed: 'I instal',
      install: 'Instalem',
      installing: 'I stap instalem...',
      uninstall: 'Uninstalem',
      uninstalling: 'I stap uninstalem...',
      updateAll: 'Aptedem ol we i instal',
      updating: 'I stap aptedem...',
      preview: 'Lukluk bifo',
      scan: 'Skan',
      scanning: 'I stap skan...',
      close: 'Klosim',
      files: 'Ol fael',
      noReadme: 'Skil ia i no gat priwiu blong SKILL.md.',
      trust: {
        builtin: 'biltin',
        trusted: 'trastem',
        community: 'komuniti'
      },
      verdictSafe: 'Sef',
      verdictCaution: 'Koson',
      verdictDangerous: 'Denjes',
      policyAllow: 'Instol i pemit',
      policyAsk: 'Riviu bifo instol',
      policyBlock: 'Polisi i blokem instol',
      noFindings: 'I no gat sekuriti faending.',
      updateStarted: 'I stap apdeit ol instol skil...',
      actionFailed: 'Skil aksin i felem',
      actionLog: 'Aksin lok',
      loadFailed: 'Skil hab i felem blong lod',
      previewFailed: 'Priwiu blong skil i felem',
      scanFailed: 'Sekuriti skan i felem',
      searchFailed: 'Hab sak i felem',
      resultCount: (count, ms) => `${count} risal${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `I taem aot: ${sources}`,
      findings: count => `${count} fainding${count === 1 ? '' : 's'}`,
      installStarted: name => `I stap instol ${name}...`,
      uninstallStarted: name => `I stap tekemaot ${name}...`
    },
    tabSkills: 'Ol skil',
    tabToolsets: 'Ol tul',
    tabMcp: 'MCP',
    tabHub: 'Lukluk long senta',
    all: 'Evriwan',
    searchSkills: 'Lukaotem ol skil...',
    searchToolsets: 'Lukaotem ol tul...',
    refresh: 'Lodem ol skil bakegen',
    refreshing: 'I stap lodem ol skil bakegen',
    loading: 'I stap lodem ol samting we i save mekem...',
    noSkillsTitle: 'I no faenem eni skil',
    noSkillsDesc: 'Traem lukaot moa o jusum narafala kategori.',
    noToolsetsTitle: 'I no gat grup blong tul',
    noToolsetsDesc: 'Traem yusum moa jeneral toktok blong lukaot.',
    noDescription: 'I no gat deskripsen.',
    configured: 'Setap finis',
    needsKeys: 'I nidim ol ki',
    visionModelHint:
      'Luksave pikja i yusum setap blong model blong givhan blong yu — yu jusum model we i save ridim pikja long ples ia, i no blong wanwan provaeda long ples ia.',
    visionModelLink: 'Jusum model blong luksave pikja long Ol seting → Ol model',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} grup blong tul oli on`,
    configureToolset: label => `Setap ${label}`,
    toggleToolset: label => `Onem o ofem grup blong tul ${label}`,
    skillsLoadFailed: 'I no save lodem ol skil',
    toolsetsRefreshFailed: 'I no save lodem bakegen ol grup blong tul',
    skillEnabled: 'Skil i on',
    skillDisabled: 'Skil i of',
    toolsetEnabled: 'Grup blong tul i on',
    toolsetDisabled: 'Grup blong tul i of',
    appliesToNewSessions: name => `${name} i blong ol niufala sesen.`,
    failedToUpdate: name => `I no save apdetem ${name}`,
    sortMostUsed: 'Oli yusum moa',
    sortAlpha: 'A kasem Z',
    sortMostUsedDesc: '↓ Oli yusum moa',
    sortLeastUsedAsc: '↑ Oli yusum smol nomo',
    enableAll: 'Mekem evriwan i on',
    disableAll: 'Ofem olgeta',
    disableUnused: 'Ofem olgeta we yu no yusum',
    bulkUpdated: count => `Mekem ${count} ${count === 1 ? 'item' : 'items'} i kam niu blong ol niufala sesen.`,
    bulkNoChange: 'I no gat samting blong jenisim.',
    usageCount: count => `yusum ${count} taem`,
    provenance: {
      agent: 'Lanem finis',
      bundled: 'I stap insaed finis',
      hub: 'Sentaples'
    },
    emptyNoneFound: noun => `No faenem ${noun}`,
    emptyNothingMatches: query => `I no gat samting we i stret wetem “${query}”.`,
    emptyNoneAvailable: noun => `I no gat ${noun} yet.`,
    changesApplyNewSessions: 'Ol jenis bambae oli wok long ol niufala sesen.',
    skillUpdated: 'Skil i apdet',
    edit: 'Editem',
    archive: 'Akaivim',
    tabPlugins: 'Plugin',
    searchPlugins: 'Sertem plugin...',
    pluginsCount: n => `${n} plagin`,
    pluginsEmptyTitle: 'No gat plugin',
    pluginsEmptyDesc: 'Instol wan long Git repository long top — agent plugins i no stap wok kasem yu enablem ol.',
    pluginsNoMatch: 'No gat plugin we i match long sertem ya',
    pluginsLoadFailed: 'No save lodem plugin',
    pluginsInstall: 'Instolem',
    pluginsInstallOk: name => `Plugin "${name}" i instol finis`,
    pluginsInstallFailed: 'Instol i no wok',
    pluginsInstallPlaceholder: 'owner/repo o https://github.com/owner/repo',
    pluginsRescan: 'Riskaen',
    pluginsRescanFailed: 'Rescan i no wok',
    pluginsStatusDisabled: 'disebel',
    pluginsStatusEnabled: 'enebel',
    pluginsSearchFailed: 'GitHub sertem i no wok',
    pluginsDiscoverAction: query => `Sertem GitHub blong "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ripositori we i gat tag openamer-plugin blong "${query}"`,
    pluginsDiscoverEmpty: query =>
      `No gat nating long GitHub blong "${query}" — sertem ya i faenem nomo ol repository we i gat openamer-plugin topic, mo GitHub sertem we i no gat login i gat limit. Instol wan stret owner/repo long top.`,
    pluginsStatusInactive: 'inektif',
    pluginsToggleFailed: 'No save jenisim plugin state'
  },
  starmap: {
    title: 'Graf blong Memori',
    close: 'Klosim graf blong memori',
    refresh: 'Rifresim',
    memory: 'Memori',
    filterAll: 'Olgeta',
    filterUsed: 'Yusum',
    filterLearned: 'Lanem',
    viewGraph: 'Graf',
    loadFailed: 'I no save lodim graf blong memori',
    loading: 'I stap lodim…',
    emptyTitle: 'I no gat samting we yumi lanem yet',
    emptyDesc: 'Taem OpenAmer i stap bildim ol skil mo memori blong wok blong yu, olgeta i kamap long ia.',
    share: 'Serem map',
    shareHint:
      'Kopim kode blong serem map ia, o pastem wan blong lodim. I gat layout nomo, i no gat memori blong yu o tekst blong skil.',
    shareTitle: 'Impotim / ekspotim map',
    sharePlaceholder: 'Pastem wan kode blong map…',
    copy: 'Kopim kode blong map',
    copied: 'Kopim finis!',
    importMap: 'Impotim wan map',
    importBtn: 'Lodim',
    importEmpty: 'Pasteim wan kod blong map blong lodim.',
    importedBadge: 'Map we oli importim',
    resetToMine: 'Bak long map blong mi',
    subtitle: (nodes, clusters) => `${nodes} skil long ${clusters} kategori`,
    importSuccess: nodes => `I lodim wan map wetem ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Klosim ol agent',
    title: 'Tri blong spawn',
    subtitle: 'Laef aktiviti blong ol subagent long turn ya.',
    emptyTitle: 'No gat laef subagent',
    emptyDesc: 'Taem wan turn i delegatim wok, ol pikinini agent i streamim progres blong olgeta long hia.',
    running: 'I stap ron',
    failed: 'I no wok',
    done: 'I finis',
    streaming: 'I stap stream',
    files: 'Ol fael',
    ageNow: 'nao',
    moreFiles: count => `+${count} moa fael`,
    delegation: index => `Delegesen ${index}`,
    workers: count => `${count} wokman`,
    workersActive: count => `${count} aktif`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktif`,
    failedCount: count => `${count} i fail`,
    toolsCount: count => `${count} tul`,
    filesCount: count => `${count} fael`,
    updatedAgo: age => `apdetem ${age}`,
    ageSeconds: seconds => `${seconds} sekon i pas`,
    ageMinutes: minutes => `${minutes} minit i pas`,
    ageHours: hours => `${hours} aua i pas`,
    ageDays: days => `${days}dei i pas`,
    durationSeconds: seconds => `${seconds}sek`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}sek`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Klosim komand senta',
    paletteTitle: 'Palet blong komand',
    back: 'Bak',
    searchPlaceholder: 'Sakem ol sesen, viu, mo aksen',
    goTo: 'Go long',
    goToSession: 'Go long sesen',
    branches: 'Ol brans',
    commands: 'Ol komand',
    commandCenter: 'Senta blong Komand',
    appearance: 'Luk',
    settings: 'Seting',
    changeTheme: 'Jenisim tema',
    changeColorMode: 'Jenisim mod blong kala…',
    pets: {
      title: 'Ol pet',
      placeholder: 'Sekem ol pet…',
      loading: 'I stap lodim galeri petdex…',
      error: 'I no save kasem galeri petdex.',
      staleBackend: 'Restartim OpenAmer blong yusum ol pet — backend i bin stap bifo feja ya.',
      empty: 'I no gat pet we i match.',
      turnOff: 'Tanim of',
      turnOn: 'Tanim on',
      installed: 'I instal finis',
      generatedTag: 'I jenereit',
      adoptFailed: 'I no save adopim pet ya.',
      toggleFailed: 'I no save tanim pet ya.',
      noneAvailable: 'No gat pet i stap — pikim wan long daon blong instal.'
    },
    generatePet: {
      title: 'Mekem wan pet',
      placeholder: 'Tokbaot wan pet blong mekem…',
      promptHint: 'Taepem wan deskripsen, orait pres Enter blong drafim fo luk.',
      readyHint: 'Pres Enter blong drafim fo luk long deskripsen blong yu.',
      generate: 'Mekem',
      generating: 'I stap mekem…',
      retry: 'Traem bakegen',
      hatch: 'Hatchim',
      spawning: 'I stap kamot…',
      hatching: 'I stap hatchim pet blong yu…',
      hatchingSub: 'I stap givim laef long hem…',
      hatched: 'Hem i hatch finis!',
      hatchComposing: 'I stap joenem ol pis…',
      hatchSaving: 'I klosap finis…',
      namePlaceholder: 'Nemisim pet blong yu',
      staleBackend: 'Apdetem OpenAmer blong mekem ol pet.',
      backgroundHint: 'Yu save klosem hem — OpenAmer bae i talem yu taem i finis.',
      slowProviderHint: 'Hem i save tekem sam minit',
      remix: 'Miksim bakegen',
      remixConfirmTitle: 'Miksim luk ia bakegen?',
      remixConfirmBody: 'Hem i jeneret niu set blong draf mo i yusum hemia olsem stat. I save tekem sam minit.',
      genericError: 'Jeneresen i no wok — traem bakegen o pikim wan sasjesen.',
      referenceImageTooLarge: 'Referens imij i big tumas. Yusum wan i stap aninit long 16 MB.',
      referenceImageInvalid: 'No save ridim referens imij ya. Traem PNG, JPG, WebP, o GIF.',
      adopt: 'Tekem',
      startOver: 'Stat bakegen',
      hatchRow: (_state, done, total) => `Sketsem fraem ${done} long ${total}…`
    },
    installTheme: {
      title: 'Instol tema…',
      pageTitle: 'Instol tema',
      placeholder: 'Serj long VS Code Marketplace...',
      loading: 'I stap serj long Marketplace...',
      error: 'No save kasem Marketplace.',
      empty: 'No gat tema i matchem.',
      install: 'Instol',
      installing: 'I stap instol...',
      installed: 'Instol finis',
      installs: count => `${count} instal`
    },
    settingsFields: 'Seting fil',
    mcpServers: 'MCP sava',
    archivedChats: 'Arkiv chat',
    sections: {
      maintenance: 'Mentenans',
      sessions: 'Sesen',
      system: 'Sistem',
      usage: 'Yus'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, bakap, kureta, mo memori data',
      sessions: 'Lukaot mo manejim sesen',
      system: 'Status, log, mo aksin blong sistem',
      usage: 'Token, kost, mo aktiviti blong skil long taem'
    },
    nav: {
      newChat: {
        title: 'Niu sesen',
        detail: 'Statem wan niu sesen'
      },
      settings: {
        title: 'Seting',
        detail: 'Konfigarem OpenAmer desktop'
      },
      skills: {
        title: 'Kapabiliti',
        detail: 'Skil, tul, mo MCP sava'
      },
      messaging: {
        title: 'Mesij',
        detail: 'Setem ap Telegram, Slack, Discord, mo moa'
      },
      artifacts: {
        title: 'Artifak',
        detail: 'Lukaot ol aotput we oli jeneretem'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel blong sesen',
        detail: 'Lukaot, pin, mo manejim sesen'
      },
      system: {
        title: 'Panel blong sistem',
        detail: 'Status blong getwe, log, statem bakegen/apdet'
      },
      usage: {
        title: 'Panel blong yus',
        detail: 'Token, kost, mo aktiviti blong skil'
      }
    },
    providerNavigate: 'Naveget',
    providerSessions: 'Ol sesen',
    refresh: 'Rifres',
    refreshing: 'I stap rifres...',
    noResults: 'Nogat risalt i match.',
    pinSession: 'Pinim sesen',
    unpinSession: 'Unpinim sesen',
    exportSession: 'Eksportim sesen',
    deleteSession: 'Deletim sesen',
    noSessions: 'Nogat sesen yet.',
    gatewayRunning: 'Getwei blong mesij i stap ran',
    gatewayStopped: 'Getwei blong mesij i stop',
    restartGateway: 'Ristat getwei',
    gatewayRestartFailed: 'Ristat blong getwei i feil.',
    updateOpenAmer: 'Aptedim OpenAmer',
    actionRunning: 'i stap ran',
    actionDone: 'i finis',
    actionFailed: 'i feil',
    actionStartedWaiting: 'Aksen i stat, mi wet long status...',
    loadingStatus: 'Laodim status...',
    recentLogs: 'Ol las log',
    noLogs: 'I no gat log i laod yet.',
    statSessions: 'Ol sesen',
    statApiCalls: 'Ol API kol',
    statTokens: 'Ol token i go insaed/aut',
    statCost: 'Estimet kost',
    loadingUsage: 'Laodim yus...',
    retry: 'Traem bakegen',
    dailyTokens: 'Ol token blong dei',
    input: 'Kam insaed',
    output: 'Go aut',
    noDailyActivity: 'No gat aktiviti blong dei.',
    topModels: 'Ol top model',
    noModelUsage: 'No gat yus blong model yet.',
    topSkills: 'Ol top skil',
    noSkillActivity: 'No gat aktiviti blong skil yet.',
    logFile: 'Log fael',
    logLevel: 'Levul',
    logSearchPlaceholder: 'Filtem ol laen log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Ronem dokta',
      doctorDesc: 'Helt-chekem instal, konfig, mo ol provaeda',
      securityAudit: 'Odit blong sekuriti',
      securityAuditDesc: 'Skanem konfig mo skil blong ol riski setting',
      backup: 'Mekem backup',
      backupDesc: 'Zipim konfig, memori, skil, mo ol sesen',
      debugShare: 'Searem debug',
      debugShareDesc:
        'Aplodim ripot we ol haed infomesen i tekemaot + ol log, kasem ol link blong searem (i delet hem wan long 6h)',
      debugShareRunning: 'I stap aplodim ripot blong debug...',
      debugShareLinks: 'Ol link blong searem',
      debugShareFailed: 'Searem debug i fail',
      copyLink: 'Kopim link',
      linkCopied: 'Link i kopi finis',
      curator: 'Kurator blong skil',
      curatorDesc: 'Riviu long bakgraon we i arkivim ol olfala skil we agent i mekem',
      curatorPaused: 'I paus',
      curatorActive: 'I aktif',
      curatorDisabled: 'I no aktif',
      curatorNeverRan: 'I no bin ron yet',
      pause: 'Paus',
      resume: 'Kontiniu',
      runNow: 'Ron nao',
      memoryData: 'Data blong memori',
      memoryDataDesc: 'Ol fail memori blong sistem i go insaed long evri sesion',
      builtinMemory: 'i stap long sistem',
      memoryFile: 'Memori blong ejen (MEMORY.md)',
      userFile: 'Profil blong yusa (USER.md)',
      empty: 'emti',
      resetMemory: 'Riset memori',
      resetUser: 'Riset profil',
      resetAll: 'Riset tufala',
      resetFailed: 'Riset memori i felfel',
      running: 'I stap ron...',
      viewLog: 'Log blong aksen',
      curatorLastRun: when => `Las ran ${when}`,
      memoryProvider: name => `Aktif provaeda: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Dilitim ${target}? No save rivisim bak.`,
      resetDone: files => `Dilitim ${files}.`,
      actionStarted: name => `${name} i stat — i folem log...`,
      actionFailed: name => `${name} i felem blong stat`
    },
    startInBranch: branch => `Niu konvesesen long ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktif sesen ${count}`,
    days: count => `${count}dei`,
    actualCost: cost => `tru ${cost}`,
    noUsage: period => `No yusum long ${period} dei i pas.`,
    actions: count => `${count} aksen`
  },
  messaging: {
    search: 'Sakem mesij...',
    loading: 'I stap lodim ol platfom blong mesij...',
    loadFailed: 'Ol platfom blong mesij i felfel blong lod',
    states: {
      connected: 'I konekt',
      connecting: 'I stap konekt',
      disabled: 'I no wok',
      fatal: 'Rong',
      gateway_stopped: 'Mesij getwe i stop',
      not_configured: 'I nidim setap',
      pending_restart: 'I nidim restart',
      retrying: 'I stap trae bak',
      startup_failed: 'Startap i fail'
    },
    unknown: 'I no save',
    hintPendingRestart: 'Restart getwe long status ba blong aplikaem jenj ya.',
    hintGatewayStopped: 'Start getwe long status ba blong konekt.',
    credentialsSet: 'Kredensial i set',
    needsSetup: 'I nidim setap',
    gatewayStopped: 'Mesij getwe i stop',
    getCredentials: 'Kasem kredensial blong yu',
    openSetupGuide: 'Openem setap gaed',
    required: 'I nidim',
    recommended: 'I rekomen',
    noTokenNeeded: 'Platform ya i no nidim token long hia. Yusum setap gaed antap, oraen enablem long daun.',
    enabled: 'I enable',
    disabled: 'I no aktif',
    unsavedChanges: 'Ol jenj i no sev yet',
    saving: 'I stap sev...',
    saveChanges: 'Sev ol jenj',
    saved: 'I sev finis',
    replaceValue: 'Replesem valiu we i stap nau',
    openDocs: 'Openem dokumen',
    restartToApply: 'Jenj ia i kamaot afta gateway i restart.',
    restartToReconnect: 'Niu kredensial i kamaot afta gateway i restart.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token blong bot',
        help: 'Mekem wan bot wetem @BotFather, afta pestim token we i givim yu.',
        placeholder: 'Pestim token blong Telegram bot'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ol Telegram user ID we i pemit',
        help: 'Yumi advaesem. Ol numeric ID we koma i separatem long @userinfobot. Sapos no gat hem, eniwan i save DM long bot blong yu.'
      },
      TELEGRAM_PROXY: {
        label: 'URL blong proxy',
        help: 'I nidim nomo long ol network we Telegram i blok.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token blong bot',
        help: 'Mekem wan aplikesen long Discord Developer Portal, adem wan bot, afta pestim token blong hem.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ol Discord user ID we i pemit',
        help: 'Yumi advaesem. Ol Discord user ID we koma i separatem.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stael blong ansa',
        help: 'fas, olgeta, o of.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Letem olgeta yusa Discord',
        help: 'Divelopmen nomo. Taem i tru, eniwan i save DM bot ya wantem lis blong alao.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID blong hom chanel',
        help: 'Chanel we bot i sendem ol mesij blong hem yet (cron autput, reminda).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nem blong hom chanel',
        help: 'Nem blong soem blong hom chanel long ol log mo status autput.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Letem olgeta yusa iMessage',
        help: 'Taem i tru, skipim lis blong alao blong BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Letem olgeta yusa Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hom chanel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Letem olgeta yusa QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Hom chanel blong QQ',
        help: 'Chanel o grup defolt blong dilivri blong cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nem blong hom chanel blong QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token blong bot Slack',
        help: 'Yusum token blong bot long OAuth & Permissions afta yu instal app blong Slack blong yu.',
        placeholder: 'Pestim token blong bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token blong app Slack',
        help: 'Yusum tokem blong ap long Socket Mode.',
        placeholder: 'Pastem Slack ap tokem'
      },
      SIGNAL_ACCOUNT: {
        help: 'Namba we i bin registarem long signal-cli bridge blong yu.',
        label: 'Namba blong fon'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ol yusa Signal we oli pemit',
        help: 'I rekomen. Ol identifier Signal i separet wetem koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Enablem WhatsApp bridge',
        help: 'I set otomatik long toggle i stap daon. No touchim sapos yu no save se yu nidim.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge mod'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ol yusa WhatsApp we oli pemit',
        help: 'I rekomen. Ol namba telefon o WhatsApp ID i separet wetem koma.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack yusa ID we i alaod',
        help: 'I rekomen. Slack yusa ID we i gat koma blong separatem.'
      },
      MATTERMOST_URL: {
        label: 'Sava URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokem'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Yusa ID we i alaod',
        help: 'I rekomen. Mattermost yusa ID we i gat koma blong separatem.'
      },
      MATRIX_HOMESERVER: {
        label: 'Hom sava URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Akses tokem'
      },
      MATRIX_USER_ID: {
        label: 'Bot yusa ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix yusa ID we i alaod',
        help: 'I rekomen. Yusa ID we i gat koma blong separatem long @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridj URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL blong wan signal-cli REST bridj we i ronem.'
      }
    },
    advanced: count => `Advanst (${count})`,
    clearField: key => `Kliaem ${key}`,
    enableAria: name => `Inabelim ${name}`,
    disableAria: name => `Disabelim ${name}`,
    platformEnabled: name => `${name} i aktiv`,
    platformDisabled: name => `${name} i no aktiv`,
    setupSaved: name => `${name} setap i sev`,
    keyCleared: key => `${key} i klin`,
    setupUpdated: name => `${name} setap i bin apdet.`,
    failedUpdate: name => `No save apdetem ${name}`,
    failedSave: name => `No save sevem ${name}`,
    failedClear: key => `No save kliaem ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Sekem webhooks...',
    loading: 'I stap lodim webhooks...',
    loadFailed: 'Webhooks i no bin lod.',
    hint: 'Taem receiver i stap ron, ol senis long subscription i hot-reload. Ol subscription we i disable i rejectem ol event we i kam.',
    empty: 'I no gat webhook subscription yet.',
    disabledTitle: 'Webhook receiver i disable',
    disabledBody:
      'Webhooks i wan gateway platform blong hem wan. Enablem olgeta long hia blong akseptem ol HTTP event we i kam; ol chat channel i nidim nomo taem wan subscription i sendem i go long Telegram, Discord, Slack, o narafala channel.',
    enable: 'Enablem webhooks',
    enabling: 'I stap enablem...',
    enableRow: 'Enablem',
    disableRow: 'Disablem',
    delete: 'Dilim',
    deleting: 'Dilesing...',
    deleted: 'Webhook i delete',
    deleteTitle: 'Dilesim webhook',
    deleteDescPrefix: 'Yu bai rimo evrithing permanent',
    deleteDescSuffix: 'Yu no save undo mo.',
    newSubscription: 'Niu subskripsen',
    restarting: 'Gateway i stat agin...',
    restartNeeded: 'Webhooks i enabol, tas gateway i mas stat agin tas receiver i ken kam online.',
    restartGateway: 'Stat gateway agin',
    restartingGateway: 'I stat agin...',
    enabledRestarting: 'Webhooks i enabol; gateway i stat agin...',
    all: '(ol)',
    deliverOnly: 'deliver nomo',
    createdTitle: 'Subskripsen i meka',
    createdSecretHint: 'Kopi sekret long — hem i save luk wan taim nomo.',
    webhookUrl: 'URL bilong webhook',
    secretOnce: 'Sekret (i luk wan taim nomo)',
    done: 'Finish',
    fieldName: 'Nem',
    fieldNamePlaceholder: 'eg. github-push',
    subscriptions: (count: number) => `Sabscrepsen (${count})`,
    enabled: (name: string) => `I stap on: "${name}"`,
    disabled: (name: string) => `I stap off: "${name}"`,
    deleteFailed: (name: string) => `No save dilitim "${name}"`,
    toggleFailed: (name: string) => `No save apdetem "${name}"`,
    restartFailed: (detail: string) => `Gateway no save restart${detail}`,
    fieldDescription: 'Deskripsen',
    fieldDescriptionPlaceholder: 'Wanem webhook ia i mekem (opsonel)',
    fieldEvents: 'Ivent',
    fieldEventsPlaceholder: 'separatem wetem koma, livim em i emti blong evriwan',
    fieldSkills: 'Ol skil',
    fieldSkillsPlaceholder: 'nem blong skil we i gat koma (opsonel)',
    fieldDeliver: 'Sendem i go long',
    fieldDeliverOnly: 'Sendem payload nomo',
    fieldPrompt: 'Promp',
    fieldPromptPlaceholder: 'Instraksen blong ejen taem webhook ia i faia (opsonel)',
    nameRequired: 'Mas putum nem',
    create: 'Krietem',
    creating: 'Krietem...',
    created: 'Krietem finis',
    createFailed: (detail: string) => `No save krietem: ${detail}`,
    copy: 'Kopim',
    deliverOptions: {
      log: 'Rekod',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'GitHub komen'
    }
  },
  profiles: {
    renameMenu: 'Renisim…',
    editSoul: 'Editim SOUL.md…',
    copySetup: 'Kopim setap',
    copying: 'I stap kopim...',
    modelLabel: 'Modol',
    skillsLabel: 'Skil',
    notSet: 'I no set',
    soulDesc: 'System prompt mo ol instruksen blong persona we i stap insaed long profil ya.',
    soulOptional: 'opsional',
    soulPlaceholderCloned: 'i klon',
    soulPlaceholderEmpty: 'emti',
    unsavedChanges: 'Ol jens we no seivim yet',
    loadingSoul: 'I stap lodim SOUL.md...',
    emptySoul: 'SOUL.md i emti — stat raetem persona...',
    saving: 'I stap seivim...',
    saveSoul: 'Seivim SOUL.md',
    deleteTitle: 'Deletim profil?',
    deleteDescPrefix: 'Bae hem i deletim',
    deleteDescMid: 'mo i rimuvum folda blong hem we nem blong hem',
    deleteDescSuffix: '. Hemia i no save tanem bak.',
    deleting: 'I stap deletim...',
    createDesc: 'Ol profael i independent OpenAmer environtmen: konfig, skil mo SOUL.md i separate.',
    nameLabel: 'Nem',
    cloneFrom: 'Klonem long',
    cloneFromNone: 'Nating (blan)',
    cloneFromDesc: 'I kopiem konfig, skil mo SOUL.md long profael we yu selektem.',
    cloneFromDefault: 'Klonem long defol',
    cloneFromDefaultDesc: 'Kopiem konfig, skil mo SOUL.md long defol profael blong yu.',
    nameRequired: 'Nem i nid.',
    creating: 'I stap krietem...',
    createAction: 'Krietem profael',
    renameTitle: 'Senjem nem blong profael',
    renameDescPrefix: 'Senjem nem i apdetim directory blong profael mo ol wrapper script we i stap long',
    renameDescSuffix: '.',
    newNameLabel: 'Niufala nem',
    renaming: 'I stap senjem nem...',
    created: 'Profael i kriet finis',
    renamed: 'Profael i senjem nem finis',
    deleted: 'Profael i delet finis',
    setupCopied: 'Setup komand i kopi finis',
    soulSaved: 'SOUL.md i save',
    failedLoad: 'Yu fail long load profiles',
    failedDelete: 'Yu fail long delete profile',
    failedCopy: 'Yu fail long copy setup command',
    failedLoadSoul: 'Yu fail long load SOUL.md',
    failedSaveSoul: 'Yu fail long save SOUL.md',
    failedCreate: 'Yu fail long create profile',
    failedRename: 'Yu fail long rename profile',
    close: 'Klosem profael',
    nameHint: 'Ol leta we i smol, ol namba, ol haifen, mo ol andaeskor. I mas stat wetem wan leta o wan namba.',
    title: 'Ol profail',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Sersem profael...',
    loading: 'Lodim profael...',
    newProfile: 'Niu profael',
    allProfiles: 'Ol profael',
    showAllProfiles: 'Soem ol profael',
    switchToProfile: name => `Switjem i go long ${name}`,
    manageProfiles: 'Manijim ol profile…',
    actionsFor: name => `Ol aksen blong ${name}`,
    color: 'Kala…',
    colorFor: name => `Kala blong ${name}`,
    setColor: color => `Setem kala ${color}`,
    autoColor: 'Otomatik',
    noProfiles: 'No gat ol profile yet.',
    selectPrompt: 'Selesektim wan profile blong lukim ol detel blong hem.',
    refresh: 'Rifresim ol profile',
    refreshing: 'I stap rifresim ol profile',
    default: 'difolt',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'environmen',
    defaultBadge: 'Defalt',
    rename: 'Rinem',
    soulPlaceholder: mode => `System prompt / persona blong profile ya.
Litim i emti blong kipim ${mode} difolt.`,
    invalidName: hint => `Nem i no stret. ${hint}`
  },
  cron: {
    close: 'Klos cron',
    title: 'Cron joj',
    search: 'Lukem cron joj...',
    loading: 'Yu load cron joj...',
    states: {
      enabled: 'Yu enebled',
      scheduled: 'Yu planim',
      running: 'Yu run',
      paused: 'Yu stap',
      disabled: 'Yu disaebol',
      error: 'Problem',
      completed: 'Yu finis'
    },
    deliveryLabels: {
      local: 'Dis desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel'
    },
    resume: 'Ligon cron',
    pause: 'Paus cron',
    resumeTitle: 'Ligon',
    pauseTitle: 'Paus',
    triggerNow: 'Laitim now',
    edit: 'Saposim cron',
    deleteTitle: 'Yu deletim cron job?',
    deleteDescPrefix: 'Disi bai deletim',
    deleteDescSuffix: 'bai lus long. Em bai stop laitim long nao.',
    deleting: 'Deletim...',
    resumed: 'Cron i lign',
    paused: 'Cron i paus',
    triggered: 'Cron i laitim',
    deleted: 'Cron i delet',
    created: 'Cron i mekem',
    updated: 'Cron i sapos',
    failedLoad: 'Nofail long loadim cron job',
    failedUpdate: 'Nofail long saposim cron job',
    failedTrigger: 'Nofail long laitim cron job',
    failedDelete: 'Nofail long deletim cron job',
    days: {
      '0': 'Sande',
      '1': 'Mande',
      '2': 'Tusde',
      '3': 'Wenesde',
      '4': 'Tohsde',
      '5': 'Fraede',
      '6': 'Sarede',
      '7': 'Sande'
    },
    topOfHour: 'Long wan top evri haoa',
    newCron: 'Niu cron',
    emptyDescNew:
      'Makam long prompt i run long wan cron ekspresen. OpenAmer i run mo long en i deliverem result long ples yu pik.',
    emptyDescSearch: 'Trakam wan search kwestion we i mo broad.',
    emptyTitleNew: 'No long makam job yet',
    emptyTitleSearch: 'No long match',
    last: 'Nihmos:',
    next: 'Nex:',
    noRuns: 'No job i run yet',
    manage: 'Kontrol',
    showRuns: 'Lakaotem runs',
    hideRuns: 'Hidem runs',
    runHistory: 'Histori long runs',
    actionsTitle: 'Aksen long cron job',
    scheduleRequired: 'Skedul i mas.',
    scriptOnlyEditHint: 'Wok script nomo (nomo AI tok). Wok ID:',
    saveChanges: 'Yelim senj',
    createAction: 'Kreai cron',
    tabs: {
      jobs: 'Woks',
      blueprints: 'Skema'
    },
    blueprints: {
      tab: 'Skema',
      startFrom: 'Stat long',
      custom: 'Espesel',
      subtitle: 'Automatism i redi',
      dialogDesc: 'Putim details long en skedulim.',
      scheduleIt: 'Skedulim',
      scheduling: 'Skedulim...',
      scheduled: 'Skema i skedul',
      loading: 'Skema i load...',
      failedLoad: 'Skema i no load',
      emptyTitle: 'No skema i stap',
      emptyDesc: 'No skema automatism i stap long dispain bakend.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    scheduleLabels: {
      daily: 'Dei long dei',
      weekdays: 'Ol dei blong wok',
      weekly: 'Wili',
      monthly: 'Manthli',
      hourly: 'Awa long awa',
      'every-15-minutes': 'Evri 15 minit',
      custom: 'Kastom'
    },
    scheduleHints: {
      daily: 'Evri dei long 9:00 AM',
      weekdays: 'Monday kasem Friday long 9:00 AM',
      weekly: 'Evri Monday long 9:00 AM',
      monthly: 'First dei blong evri manth long 9:00 AM',
      hourly: 'Long stap blong evri awa',
      'every-15-minutes': 'Evri 15 minit',
      custom: 'Cron syntax o langeget blong man'
    },
    dayFallback: value => `dei ${value}`,
    everyDayAt: time => `Evri dei long ${time}`,
    weekdaysAt: time => `Ol dei blong wok long ${time}`,
    everyDayOfWeekAt: (day, time) => `Evri ${day} long ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Manthli long dei ${dayOfMonth} long ${time}`,
    everyHourAt: minute => `Evri awa long :${minute}`,
    actionsFor: title => `Ol aksen blong ${title}`,
    failedSave: 'I no save savem cron job',
    editTitle: 'Editim cron job',
    createTitle: 'Niu cron job',
    editDesc: 'Updetem skedjul, prompt, o taget blong sendem. Ol jenis bae i wok long nekst ran.',
    createDesc: 'Skedjulem wan prompt blong ran otomatikli. Yuzum cron syntax o wan fraes olsem "evri 15 minit".',
    nameLabel: 'Nem',
    namePlaceholder: 'Moning brifing',
    promptLabel: 'Tok blong askem',
    promptPlaceholder: 'Samaresim ol Slack thread we i no rid yet mo sendem top 5 long email blong mi...',
    frequencyLabel: 'Frikuensi',
    deliverLabel: 'Sendem i go long',
    deliverNeedsHomeChannel: 'setem wan home channel first',
    modelLabel: 'Modol',
    modelDefault: 'Difolt (global model)',
    customScheduleLabel: 'Kastom skedjul',
    customPlaceholder: '0 9 * * * o ol dei blong wok long 9am',
    customHint: 'Cron expression, o ol fraes olsem "evri awa" o "ol dei blong wok long 9am".',
    optional: 'Opshonal',
    promptRequired: 'Prompt i mas stap.',
    promptScheduleRequired: 'Prompt mo skedjul i mas stap.',
    runOk: 'Oraet',
    runFailed: 'I foldaon'
  },
  artifacts: {
    search: 'Lukim artifakt...',
    refresh: 'Nupem artifakt',
    colLocationDefault: 'Ples',
    colSession: 'Sesen',
    kindImage: 'Imij',
    kindFile: 'Faol',
    kindLink: 'Lenk',
    chat: 'Tok',
    copyUrl: 'Kopri URL',
    copyPath: 'Kopri pat',
    refreshing: 'Rifresim ol artifact',
    indexing: 'Indeksim ol risen session artifact',
    tabAll: 'Holi',
    tabImages: 'Ol pikja',
    tabFiles: 'Ol fail',
    tabLinks: 'Ol link',
    noArtifactsTitle: 'No gat artifact we i faon',
    noArtifactsDesc: 'Ol jenereted imej mo ol fail output bae i apia hia taem ol session i mekem olgeta.',
    failedLoad: 'Ol artifak i no save lod',
    openFailed: 'I no save open',
    itemsImage: 'ol pikja',
    itemsLink: 'ol link',
    itemsFile: 'ol fail',
    itemsGeneric: 'ol aitem',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} long ${total}`,
    goToPage: (itemLabel, page) => `Go long ${itemLabel} pej ${page}`,
    colTitleLink: 'Taitel blong link',
    colTitleFile: 'Nem',
    colTitleDefault: 'Taitel / nem',
    colLocationLink: 'URL',
    colLocationFile: 'Rod'
  },
  sidebar: {
    nav: {
      'new-session': 'Niu sesen',
      skills: 'Posobiliti',
      messaging: 'Mesij',
      artifacts: 'Mak'
    },
    searchAria: 'Serch sesen',
    searchPlaceholder: 'Serch sesen…',
    clearSearch: 'Klearim serch',
    results: 'Risolt',
    pinned: 'Pinit',
    sessions: 'Sesen',
    cronJobs: 'Kron wok',
    groupAriaGrouped: 'Show sesen as wan lis',
    groupAriaUngrouped: 'Grupim sesion long workspace',
    showProjects: 'Showim projects',
    showSessions: 'Showim sesion',
    groupTitleGrouped: 'Ungrupim sesion',
    groupTitleUngrouped: 'Grupim long workspace',
    allPinned: 'Olgeta hem pin. Unpinim wan chat mo yu save showim long recents.',
    shiftClickHint: 'Shift-clickim wan chat mo yu pinim',
    noWorkspace: 'No workspace i stap',
    noProject: 'No project i stap',
    projectEmpty: 'No sesion yet',
    noSessions: 'No sesion yet',
    projects: {
      sectionLabel: 'Ol projects',
      newButton: 'Niu project',
      createTitle: 'Niu project',
      createDesc: 'Nemim workspace mo adim wan folda o mo.',
      renameTitle: 'Nemim project',
      addFolderTitle: 'Adim folder',
      namePlaceholder: 'Lek sam Skunkworks',
      foldersLabel: 'Ol folders',
      ideaLabel: 'Ideia',
      staleBackend:
        'Updaet OpenAmer backend long mekem projects — backend blong yu ol rul i win long disp desktop app (Settesin → Updaets → Backend).',
      deleteConfirm: 'Yu save project long OpenAmer. Files, git repos, mo worktrees i no bagut.',
      startWork: 'Niu woktree',
      newWorktreeTitle: 'Niu woktree',
      newWorktreeDesc: 'Giv nem long brans blong disp woktree.',
      branchPlaceholder: 'lek my-feature',
      baseBranchPlaceholder: 'Sosim brans…',
      baseBranchNone: 'No brans i foun',
      startWorkFailed: 'Yu no able mekem woktree',
      convertBranch: 'Kansait brans…',
      convertBranchTitle: 'Kansait brans',
      convertBranchDesc: 'Lukaut brans we yu check out, o mekem woktree long brans we i fri.',
      convertBranchPlaceholder: 'Sosim brans…',
      convertBranchInstead: 'Kansait brans we i stap',
      branchOpenExisting: 'Lukaut',
      branchSwitchHome: 'Go long home',
      branchCreateWorktree: 'Niu woktree',
      branchesLoading: 'Brans i load…',
      noBranches: 'No brans i foun',
      removeWorktree: 'Ol woktree',
      removeWorktreeFailed: 'Nok saving rimov long woktree (i no komit changes yet?)',
      removeWorktreeConfirm:
        'Rimov hem long git (i dele long direktori blong woktree; branch i stap), or yu jus hide long lane blong sidebar mo leav long woktree long disk.',
      removeWorktreeDirty:
        'Long woktree i gat changes we no save. Fos-rimov hem (i dai sam changes), or yu jus hide long lane mo keep hem long disk.',
      forceRemove: 'Fos-rimov',
      back: 'Olgeta projekt',
      ideaPlaceholder: 'Projek ya i tokbaot wanem? (i sev long IDEA.md)',
      ideaGenerate: 'Jeneret aedia',
      ideaGenerating: 'I stap jeneret…',
      ideaShuffle: 'Sekem ol templet',
      noFolders: 'I no gat ol folder i stap yet.',
      addFolder: 'Putum folder',
      primaryBadge: 'Praemari',
      removeFolder: 'Tekemaot',
      create: 'Mekem',
      menu: 'Ol aksen blong projek',
      menuRename: 'Jenisim nem',
      menuAppearance: 'Luk',
      noColor: 'I no gat kala',
      menuAddFolder: 'Putum folder',
      menuSetActive: 'Mekem i aktif',
      menuDelete: 'Rausim',
      reveal: 'Soem long folda',
      copyPath: 'Kopim rod',
      removeFromSidebar: 'Haidim long saedba',
      createFailed: 'I no save mekem projek',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Opim ${label}`,
      reorder: label => `Rioda ${label}`,
      toggle: label => `Swithim ${label} sesen`
    },
    loading: 'I load…',
    loadMore: 'Load moa',
    row: {
      pin: 'Pinn',
      unpin: 'Unpinn',
      copyId: 'Kopi ID',
      export: 'Ekspot',
      branchFrom: 'Git branch',
      rename: 'Sefis nem',
      archive: 'Put long arkaiv',
      newWindow: 'Niu windo',
      hideTabBar: 'Hait tab ba',
      openInNewTab: 'Open long niu tab',
      openInSplit: 'Open long split view',
      copyIdFailed: 'Nok saving kopi session ID',
      sessionActions: 'Aksen blong session',
      sessionRunning: 'Sesen i run',
      needsInput: 'Nid yu input',
      waitingForAnswer: 'Wait fo yu answer',
      finishedUnread: 'Finish — i no read',
      backgroundRunning: 'Task long background i run',
      renamed: 'Nem i sen',
      renameFailed: 'Nau nem',
      renameTitle: 'Nem sesen',
      renameDesc: 'Putim nem memorabel fo dispis. Left blong yu klia.',
      untitledPlaceholder: 'Sesen i gat nem',
      ageNow: 'Long now',
      ageDay: 'dei',
      ageHour: 'aoa',
      ageMin: 'minit',
      actionsFor: title => `Aksen blong ${title}`,
      handoffOrigin: platform => `I pasem i kam long ${platform}`,
      ownedByProfile: profile => `Profail: ${profile}`,
      untitledChat: id => `Toktok ${id}`
    },
    dateDivider: {
      today: 'Bifo long dei',
      yesterday: 'Yestedei',
      thisWeek: 'Bifo long disp wik',
      lastWeek: 'Las wik',
      thisMonth: 'Bifo long disp manis'
    },
    noMatch: query => `I no gat sesen i matj “${query}”.`,
    newSessionIn: label => `Niu sesen long ${label}`,
    showMoreIn: (count, label) => `Soem ${count} moa long ${label}`,
    loadCount: step => `Lodim ${step} moa`
  },
  composer: {
    message: 'Messej',
    placeholderStarting: 'Opaen OpenAmer...',
    placeholderReconnecting: 'Konnekta i gen OpenAmer…',
    placeholderFollowUp: 'Sanda olreta',
    startVoice: 'Opaen toktok konverseshan',
    queueMessage: 'Lain mesij',
    steer: 'Dairektim run we i stap',
    stop: 'Sintra',
    send: 'Senda',
    speaking: 'Sapit',
    transcribing: 'Sain raet',
    thinking: 'Stap',
    muted: 'Nois',
    listening: 'Lisin',
    muteMic: 'Nois mikrofon',
    unmuteMic: 'Lisin i mak mikrofon',
    stopListening: 'Sintra lisin mo Senda',
    stopShort: 'Sintra',
    endConversation: 'End toktok konverseshan',
    endShort: 'Enda',
    stopDictation: 'Sintra dikasnian',
    transcribingDictation: 'Hek i tru diksieshen',
    voiceDictation: 'Vois diksieshen',
    speakReplies: 'Lusem replis oloud',
    stopSpeakingReplies: 'Stopem lusem replis oloud',
    lookupLoading: 'I lukap…',
    lookupNoMatches: 'No wok.',
    lookupTry: 'Trai',
    lookupOr: 'o',
    commonCommands: 'Ol komands',
    hotkeys: 'Sawa shortkits',
    helpFooter: 'openem ful panel · backspace i klosim',
    commandDescs: {
      '/help': 'ful list blong komands + hotkeys',
      '/clear': 'startem wan niu sesen',
      '/resume': 'kontinuem ol sesen',
      '/details': 'kontrol trensskript detel lvl',
      '/copy': 'kopi selekshen o las asistan mesij',
      '/quit': 'exit `OpenAmer`'
    },
    hotkeyDescs: {
      'composer.mention': 'referens files, folders, URLs, git',
      'composer.slash': 'slash komand palet',
      'composer.help': 'disp quik help (delete i klosim)',
      'composer.sendNewline': 'senem · Shift+Enter blong niu laen',
      'composer.sendQueued': 'senem nekis ton we i stap wet',
      'keybinds.openPanel': 'ol sotkat blong kibod',
      'composer.cancel': 'klosem popova · kansel ron',
      'composer.history': 'sakel popova / histri'
    },
    wakingProfile: profile => `I stap wekap ${profile}…`,
    newSessionPlaceholders: [
      'Wanem yumi stap bildim?',
      'Givim wan wok long OpenAmer',
      'Wanem i stap long tingting blong yu?',
      'Deskrebsem wanem yu nidim',
      'Wanem yumi mas wokem?',
      'Askem eni samting',
      'Stat wetem wan gol'
    ],
    followUpPlaceholders: [
      'Sendem wan folow-ap',
      'Adim moa kotekis',
      'Mekem reqwes i klia moa',
      'Wanem i nekis?',
      'Gohed nomo',
      'Pusum i go moa',
      'Jenjem o gohed'
    ],
    attachUrlTitle: 'Atachim wan URL',
    attachUrlDesc: 'OpenAmer bae i go tekem peij ya mo i putum olsem kontes blong tokn ya.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Putum ful URL, olsem ',
    attach: 'Atach',
    queued: count => `${count} I stap kweit`,
    queuedPaused: count => `${count} I stap kweit — i paus`,
    attachmentOnly: 'Taem blong atachment nomo',
    emptyTurn: 'Emti taem',
    attachments: count => `${count} atachmen${count === 1 ? '' : 's'}`,
    editingInComposer: 'I stap editim long composer',
    editingQueuedInComposer: 'I stap editim kwiud taem long composer',
    queueEdit: 'Editem',
    queueSendNext: 'Neks',
    queueSend: 'Sindem',
    queueDelete: 'Dilit',
    queueResume: 'Resum',
    queueResumeTip: 'Stop i pas — resum blong sendem ol kwiud taem',
    queueStuckTitle: 'Kwiud mesej i no send',
    queueStuckBody: 'Wan kwiud taem i stap felem blong send. I stap yet long kwiu — traem sendem bakegen.',
    previewUnavailable: 'Previu i no stap',
    previewLabel: label => `Previu ${label}`,
    couldNotPreview: label => `I no save previu ${label}`,
    removeAttachment: label => `Rimu ${label}`,
    dictating: 'I stap dikte',
    preparingAudio: 'I stap prepare odio',
    speakingResponse: 'I stap spikim rispons',
    readingAloud: 'Ridim laod',
    themeSuggestions: 'Sajesn blong tema blong desktop',
    noMatchingThemes: 'No gat tema we i match.',
    themeTryPre: 'Traem ',
    themeTryPost: '.',
    attachLabel: 'Atach',
    files: 'Fail...',
    folder: 'Folda...',
    images: 'Imis...',
    pasteImage: 'Peist imis',
    url: 'URL…',
    promptSnippets: 'Snippet blong prompt...',
    tipPre: 'Tip: taep ',
    tipPost: 'blong referensim fail long insaed.',
    snippetsTitle: 'Snippet blong prompt',
    snippetsDesc: 'Josim wan staeta prompt blong putum long composer.',
    dropFiles: 'Dropim fail blong atach',
    dropSession: 'Dropim blong linkim chat ia',
    snippets: {
      codeReview: {
        label: 'Riviu blong kod',
        description: 'Auditim jenis ia blong lukum ol regression, ol edge case we i lus, mo ol tes we i no stap.',
        text: 'Plis riviu ia blong lukum ol bag, regression, mo ol tes we i no stap.'
      },
      implementationPlan: {
        label: 'Plan blong implement',
        description: 'Planem wan approach bifo i taetim kod blong diff i stap fokus.',
        text: 'Plis mekem wan sot plan blong implement bifo i jenisim kod.'
      },
      explainThis: {
        label: 'Eksplen ia',
        description: 'Toktok long olsem wanem kod ia i wok mo linkim ol ki fail.',
        text: 'Plis eksplen olsem wanem ia i wok mo poentem mi long ol ki fail.'
      }
    },
    promptLab: {
      title: 'Lab blong prompt',
      description: 'Sas, lukluk long topik, o sevem ol prompt blong yu yet.',
      searchPlaceholder: 'Faenem ol prompt',
      saved: 'Ol prompt we yu sevem',
      savedEmpty: 'I no gat prompt we yu sevem yet',
      topicsTitle: 'Ol topik',
      showLess: 'Soem smol',
      showMore: 'Soem moa',
      filterAll: 'Olgeta',
      filterCore: 'OpenAmer',
      filterOwn: 'Blong mi',
      empty: 'I no gat prompt i match',
      emptyHint: 'Pikim narafala topik o kliarem sas.',
      newPrompt: 'Niu prompt',
      newPromptTitle: 'Taitel',
      newPromptBody: 'Prompt tekst wetem [ol placeholder]',
      savePrompt: 'Sevem prompt',
      cancelPrompt: 'Kansel',
      bookmark: 'Putum bookmark long prompt',
      unsavePrompt: 'Tekemaot bookmark',
      removePrompt: 'Dilitim prompt',
      suggestedByCore: 'OpenAmer i sugosem',
      createdByYou: 'Yu bin mekem',
      insertHint: 'long wan prompt i insatem long komposa',
      topics: {
        analyze: 'Analisem',
        ask: 'Askem',
        assist: 'Hepem',
        followUp: 'Folem ap',
        code: 'Kod',
        create: 'Krietem',
        edit: 'Editem',
        learn: 'Lanem',
        optimize: 'Optimaisem',
        personalize: 'Personalaisem',
        prepare: 'Priperem',
        troubleshoot: 'Faenem trabol'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Komperem analisis we AI i helpem wetem analisis we man i mekem blong [purpose]: gud pat, blain spot, mo wanem method i win long wanem keis.',
          title: 'Komperem AI wetem analisis we man i mekem'
        },
        'compare-options': {
          body: 'Lisim gud pat mo bad pat blong [Option A] mo [Option B] blong [project] long sem kriteria, afta rekomendem wan wetem risen.',
          title: 'Skelem opsen A mo B'
        },
        'compare-history': {
          body: 'Komperem olsem wanem [projects or approaches] i bin wok long [time range] mo pulum aot lesen we i save aplae yet.',
          title: 'Komperem wok blong bifo'
        },
        'summarize-differences': {
          body: 'Samarem ol big difference bitwin [tool 1] mo [tool 2] blong [use case] long wan tebol: kepabiliti, kost, wok, risk.',
          title: 'Samarem ol difference blong tul'
        },
        'root-cause': {
          body: 'Analaisem [symptom] mo separat long main risen wetem side effect. Long evri hipotesis, talem check we bae i soem se hem i no tru.',
          title: 'Separatim risen long symptom'
        },
        'measure-claim': {
          body: 'Kleim blong mi hem [claim]. Difinim exact mesamen we bae i pruvum se i tru no i no tru, afta ronem mo ripotem namba.',
          title: 'Tanem kleim i kam mesamen'
        },
        'clarify-scope': {
          body: 'Bifo yu implementem [task], askem mi ol faef kwestin we ansa blong olgeta bae i jenisim design moa.',
          title: 'Klarifae bifo yu bildim'
        },
        'challenge-assumptions': {
          body: 'Listim evri tingting we plan ia i tekem olsem tru long [area]. Makem wanem i bin verifae mo wanem i ges nomo.',
          title: 'Soemaot ol haed tingting'
        },
        'whats-missing': {
          body: 'Wanem i stap missing ya blong kolem [goal] i finis? Nemem ol gap long evidence, test, docs mo error handling long olgeta wanwan.',
          title: 'Wanem i stap missing yet'
        },
        'decision-record': {
          body: 'Raetem wan sot rekod blong desisen long [decision]: bakgraon, ol opsen we i bin lukluk, joes, ol konsekwens, mo wanem i save tanem i go bek.',
          title: 'Raetem wan rekod blong desisen'
        },
        'second-opinion': {
          body: 'Act olsem wan man we i lukluk wetem tu tingting long [plan or code]. Yu bae betem wea i bae brek fastaem, mo wanem i cheapest wei blong gaed agensem?',
          title: 'Kasem wan narafala opinion'
        },
        'plan-my-day': {
          body: 'Sortim ol wok we i stap open long projek ia long impact mo pikim tri samting we mi sud mekem tede, wetem risen blong wanwan.',
          title: 'Planem dei blong mi'
        },
        'summarize-thread': {
          body: 'Sumarim toktok ia: ol desisen we i bin mekem, ol kwestin we i stap open, mo wanem i bae hapen next. Kipim i andanit long 150 words.',
          title: 'Sumarim thread ia'
        },
        'draft-reply': {
          body: 'Draftim wan reply long [message] long voes blong mi: sot, faktual, no fila. Nemem wan samting we mi stap needim yet long olgeta.',
          title: 'Draftim wan reply'
        },
        checklist: {
          body: 'Tanem [goal] i kam wan checklist we i gat oda, wetem wan step blong verifae long wanwan item, blong noting i save kam mak olsem finis without evidence.',
          title: 'Tanem samting ia i kam checklist'
        },
        'meeting-notes': {
          body: 'Tanem ol not ia i kam ol action item wetem owner mo next step, orait listim wanem i no desida yet.',
          title: 'Ol not i go long ol action'
        },
        'resume-work': {
          body: 'Ridim state blong projek ia nao mo telim mi stret wanem ples we mifala stop, wanem i bin verifae, mo wan next step nomo.',
          title: 'Gohed long ples we mifala stop'
        },
        'find-open-todos': {
          body: 'Serchem projek ia long TODO, FIXME mo ol code path we i haf-finis, orait rankim olgeta long risk sapos i lef nomo.',
          title: 'Faenem ol open end'
        },
        'recap-session': {
          body: 'Mekem rekaps blong last session long [topic]: wanem i bin jenis long disk, wanem i bin klam nomo, mo wanem i stap needim proof yet.',
          title: 'Mekem rekaps blong last session'
        },
        'catch-up-changes': {
          body: 'Soemaot long mi wanem i bin jenis long repo ia stat long [date or commit] mo separatem ol jenis long behaviour from refactor mo formatting.',
          title: 'Katch ap long ol chanj'
        },
        'restore-context': {
          body: 'Rebuild mi kontekst blong [task] long repo mo ol nota: wetem i do, hau i teset, mo we i save breka.',
          title: 'Restore mi kontekst'
        },
        'code-review': {
          body: 'Reviu ol current chanj for regression, ol edge case i lus, mo ol test i no stap. Ripot ol finding by severity, wetem file mo line.',
          title: 'Kod reviu'
        },
        'implementation-plan': {
          body: 'Ritim ol short plan blong implementeshen bifo i toktaim kod: ol file, order blong ol chanj, risk, mo hau ol step evri step i verifai.',
          title: 'Plan blong implementeshen'
        },
        'explain-this': {
          body: 'Explen hau dispela i wok, mo point mi long ol key file: entry point, data flow, mo ol part we i no obvius.',
          title: 'Explen dispela kod'
        },
        'write-tests': {
          body: 'Ritim ol test dispela chanj i miss, inklud wan we i fail bifo fix. Run olgeta mo show ol output.',
          title: 'Ritim ol test i miss'
        },
        'find-bug': {
          body: 'Find out hau [symptom] i happen. Form wan hypothesis wan taem, pruvum or kilim i wit wan measurement, mo afta nomo toktaim kod.',
          title: 'Find ol bug'
        },
        'tighten-diff': {
          body: 'Redus dispela chanj long ol smolest diff we i solve ol problem. List olgeta we yu bae leav out mo hau.',
          title: 'Keep ol diff smol'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, ol test mo ol dokumenteshen. Nem evri file yu i mekem.',
          title: 'Scaffold wan feature'
        },
        'write-readme': {
          body: 'Ritim README blong dispela project: wetem i do, hau i run, hau i verifai i wok, mo ol limit i save.',
          title: 'Ritim ol README'
        },
        'api-endpoint': {
          body: 'Add wan endpoint blong [resource]: route, valideshen, ol error case mo wan test fo evri case. Follow ol pattern i stap.',
          title: 'Add wan endpoint'
        },
        'ui-component': {
          body: 'Build [component] wit ol primitiv i stap: state blong loading, empty, error mo full, plus akses long keyboard.',
          title: 'Build wan UI component'
        },
        'sample-data': {
          body: 'Generet realistik sample data blong [entity]: 20 row we i ekspoz ol edge case UI i mas siviv.',
          title: 'Generet sample data'
        },
        'rename-across': {
          body: 'Rename [old name] to [new name] everywhere i go used, incl. tests, docs and config. Show the list before editing.',
          title: 'Rinema long ful kodbeis'
        },
        'extract-function': {
          body: 'Extract [block] i go a named function i go a test. Keep behaviour identical i go say why the name i right.',
          title: 'Extractim wan fankisen'
        },
        'migrate-api': {
          body: 'Migrate [call site] i [new API]. List every behaviour difference i go cover each one i go a test.',
          title: 'Migratim i go long niu API'
        },
        'update-deps': {
          body: 'Update [dependency] i the newest compatible version, run the checks, i report what broke i go the diff i fix it.',
          title: 'Aptetim ol dependensi'
        },
        'format-pass': {
          body: 'Run the formatter i [path] i a separate commit i go the next real change i readable. Prove the diff i formatting only.',
          title: 'Pas blong fomata nomo'
        },
        'tour-codebase': {
          body: 'Give me a reading tour i this codebase: the five files i go explain most of it, i the right order, i one sentence each.',
          title: 'Go raon long kodbeis'
        },
        'teach-concept': {
          body: 'Teach me [concept] i go from i go i go already know i go [related thing], i one worked example i i go trap.',
          title: 'Tijim mi long konsep'
        },
        'trace-dataflow': {
          body: 'Trace [value] i go where i go enters the system i go where i go i stored i rendered. Name each hop i file i function.',
          title: 'Tresem flo blong data'
        },
        'quiz-me': {
          body: 'Quiz me i go [topic] i five questions i go get harder, i go explain i go miss.',
          title: 'Kuisim mi'
        },
        'reading-list': {
          body: 'Give me a short reading list i [topic]: primary sources first, i go each one i go answers i go what i do not.',
          title: 'Kuratem wan lis blong rid'
        },
        'profile-hotpath': {
          body: 'Profile [path i function] i go name the top three costs i numbers. Change nothing i go the measurement i repeated.',
          title: 'Profaelim hot pat'
        },
        'reduce-tokens': {
          body: 'Cut the token cost i [prompt i request] i half i go losing i go parts i go change the answer. Show the before i after.',
          title: 'Redusim kost blong token'
        },
        'cache-plan': {
          body: 'Design the cache i [call]: key, invalidation, staleness risk i the test i proves a stale read cannot happen.',
          title: 'Addim wan cache'
        },
        'query-tuning': {
          body: 'Mak [query] i kwik mo, mo showem plan bifo mo afta. If plan i no senis, tok mo nao mo stap.',
          title: 'Tunem query'
        },
        'bundle-size': {
          body: 'Explain what i mekem [bundle] i gro by [size], mo rimovem em we no senis behaviour. Proveem size difference.',
          title: 'Smlum bundle'
        },
        'set-tone': {
          body: 'From nau, ansa long [tone, e.g. blunt mo short]. Kipim code mo commits long English.',
          title: 'Setem tone'
        },
        'set-format': {
          body: 'Ansa long result fust, afta at most three lines i sapot em. No preamble, no summary long end.',
          title: 'Setem answer format'
        },
        'define-boundaries': {
          body: 'Rememberim ol rul blong disp project: evri taim [do this], never [do that]. Aplyim ol, no ask agen.',
          title: 'Defain do mo do not'
        },
        'remember-context': {
          body: 'Storem disp as context we i hole long taim: [fact]. Yusim em long ol sesion we i kam afta, no ask.',
          title: 'Rememberim disp context'
        },
        'explain-my-style': {
          body: 'Redim ol las mesijes blong mi, mo describim mi wok stail long five point, afta tokem mi wanem yu mas senis blong matchem.',
          title: 'Redim mi stail'
        },
        'release-checklist': {
          body: 'Ritim release checklist blong [version]: wanem i verifaid, wanem i ship, wanem i announce, mo trigger blong rollback.',
          title: 'Seklis blong rilis'
        },
        'migration-plan': {
          body: 'Ritim migration plan blong [change]: order blong ol step, wanem i run tupela safe, mo hao blong verifai evri stage.',
          title: 'Plan blong migresen'
        },
        'test-plan': {
          body: 'Ritim test plan blong [feature]: ol case we i mat, wan test long each, mo wanem yu bae ritim fust.',
          title: 'Plan blong test'
        },
        'risk-register': {
          body: 'Listem ol risk blong [plan] long probability, impact, mo cheapest early signal blong each.',
          title: 'Rejista blong risk'
        },
        'rollback-plan': {
          body: 'Ritim rollback plan blong [change]: ol step blong go bak, wanem data i mas preserv, mo hao blong proveem rollback i wok.',
          title: 'Plan blong rolbaek'
        },
        'debug-repro': {
          body: 'Wokem smol moa riprodaksen blong [bug] mo soem se i stap fial. No fiks bifo ripro i save wok.',
          title: 'Wokem riprodaksen'
        },
        'read-stacktrace': {
          body: 'Ridim stack trace ia, nemem fas frame we i blong yumi, mo talem wanem state kod i bin stap long taem ia.',
          title: 'Ridim stack trace'
        },
        'flaky-test': {
          body: 'Faenemaot from wanem [test] i flaky: i timing, shared state, o environment? Ripotem evidens, orait fiksem cause.',
          title: 'Kontrolem wan flaky test'
        },
        'env-diff': {
          body: 'Komparem environment we [thing] i wok long hem wetem environment we i fial long hem: versions, paths, env vars, permissions.',
          title: 'Komparem ol environment'
        },
        'recover-state': {
          body: 'State ia i brok: [symptom]. Faenemaot wanem i stap yet, backupim, orait riparem wetem wan step we i save verifai long wan taem.',
          title: 'Rikoverim wan brok state'
        }
      }
    }
  },
  statusStack: {
    coding: {
      scopeLastTurn: 'Turn i las',
      commit: 'Komit',
      commitAndPush: 'Komit & Push',
      commitPlaceholder: 'Mesaj (⌘↵ long komit)',
      generateCommitMessage: 'Kriatin komit mesaj',
      stopGenerating: 'Stopem kriashon',
      createPr: 'Kreate PR',
      openPr: 'Openem PR',
      ghMissing: 'Instolem GitHub CLI (gh) long sign in long open PRs',
      agentShip: 'Ask OpenAmer long open PR',
      agentShipPrompt:
        'Reviws ol rijt, komit long wan klia konvesional-komit mesaj, push ol branch, long open wan pull request.',
      newBranch: 'Branch niu',
      worktrees: 'Woktrees',
      title: 'Woking tri',
      noBranch: 'No gat branch',
      detached: 'lus',
      clean: 'Klin',
      changed: count => `${count} senis`,
      ahead: count => `${count} ahed`,
      behind: count => `${count} bihaen`,
      review: 'Riviu',
      close: 'Klos',
      openChanges: 'Open Chenjes',
      openFile: 'Open Fail',
      stage: 'Stej',
      unstage: 'Anstej',
      stageAll: 'Putum evriwan long stage',
      viewAsTree: 'Lukim olsem tri',
      viewAsList: 'Lukim olsem lis',
      revert: 'Revertem',
      revertAll: 'Revertem evriwan',
      revertConfirm: 'Aotem jenj long fail ia mo putum bak long state we i bin commit? Hemia i no save kam bak.',
      revertAllConfirm: 'Aotem evri jenj mo putum ol fail bak long state we i bin commit? Hemia i no save kam bak.',
      staged: 'I stap long stage',
      noChanges: 'No gat jenj',
      notRepo: 'Hemia i no wan git repositori',
      noDiff: 'Nogat diff blong soem',
      scopeUncommitted: 'I no bin commit',
      scopeBranch: 'Branj',
      branchOffFrom: base => `Niu branj long ${base}`,
      switchTo: branch => `Swis long ${branch}`,
      switchFailed: branch => `I no save swis long ${branch}`
    },
    agents: 'Ol ejent',
    background: count => `${count} Bekgraon`,
    subagents: count => `${count} Sab-ejent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tas ${done}/${total}`,
    running: 'I stap ran',
    stop: 'Stopem',
    dismiss: 'Dismis',
    exit: code => `eksit ${code}`
  },
  updates: {
    stages: {
      idle: 'Yu prepare…',
      prepare: 'Yu prepare…',
      fetch: 'Yu download…',
      pull: 'Yu klose…',
      pydeps: 'Yu finis…',
      update: 'Yu update OpenAmer…',
      rebuild: 'Yu rebuild app deskkop…',
      restart: 'Stap restart OpenAmer…',
      done: 'Update i finis',
      manual: 'Update long terminal blong yu',
      guiSkew: 'Update desktop app',
      error: 'Update i paus'
    },
    applyStatus: {
      noReturn: 'Backend i no kam back online. Apdate i no save finish — lukim backend host.',
      preparing: 'I stap apdet bakend…',
      pulling: 'Bakend i stap apdet…',
      restarting: 'Bakend i stap stat bakegen blong lodim apdet…',
      notAvailable: 'Apdet i no availebol long bakend ia.',
      failed: 'Apdet blong bakend i no wok.'
    },
    appErrors: {
      updateLocked:
        'Apdate i stop: narwe OpenAmer windo o terminal yu bin run openamer i gat installation open. Sera hem i tru again.',
      updateFailed: 'Apdate i no save finish. No problem — notin i no lus. Yu save tru again nau.'
    },
    checking: 'Stap lukaotem update…',
    checkFailedTitle: 'I no save checkem ol update',
    tryAgain: 'Traem moa',
    notAvailableTitle: 'I no gat update',
    unsupportedMessage: 'Disfala version blong OpenAmer i no save update hem wan long insaed long app.',
    connectionRetry: 'Checkem koneksen blong yu mo traem moa.',
    latestBody: 'Yu stap ranem las version.',
    latestBodyBackend: 'Backend i stap ranem las version.',
    allSetTitle: 'Yu redi nomo',
    availableTitle: 'I gat niu update',
    availableBody: 'Niu version blong OpenAmer i redi blong instal.',
    availableTitleBackend: 'I gat update blong backend',
    availableBodyBackend: 'Niu version blong OpenAmer backend we i konekt i redi blong instal.',
    availableBodyNoChangelog: 'Wan niu vesen i redi. Ol rilis not i no stap long kain instal ya.',
    updateNow: 'Apdet nao',
    maybeLater: 'Ating bihaen',
    moreChanges: count => `+ ${count} moa senis${count === 1 ? '' : 's'} i stap insaed.`,
    manualTitle: 'Apdet long wins komanda blong yu',
    manualBody:
      'Yu bin instal OpenAmer long lain komanda, olsem nao ol apdet i ron long ples ya tu. Peistim samting ya long wins komanda blong yu:',
    manualPickedUp: 'OpenAmer bae i karem niu vesen ya long nekis taem yu launsem.',
    guiSkewTitle: 'Apdet desktop ap',
    guiSkewBody:
      'Bekend i bin apdet, be pakij blong desktop ap ya i no bin senis. Apdet o reinstal desktop ap blong OpenAmer (AppImage / .deb / .rpm blong yu) blong i stret wantaem.',
    copy: 'Kopim',
    copied: 'Kopim finis',
    done: 'I finis',
    applyingBody:
      'Apdeta blong OpenAmer i tekova long wan windo blong hem yet mo i openem OpenAmer bakegen otomatik taem i finis. Plis no openem OpenAmer yu yet taem i stap apdet.',
    applyingBodyBackend:
      'Remot bakend i stap putum apdet mo bae i stat bakegen. OpenAmer bae i konekt bakegen otomatik taem i kam bak.',
    applyingClose: 'Windo ia bae i klos taem apdet i stap ron, afta OpenAmer bae i open bakegen hem wan.',
    errorTitle: 'Apdet i no finis',
    errorBody: 'No wari — i no gat samting i lus. Yu save traem bakegen nao.',
    notNow: 'Nomo nao'
  },
  install: {
    stageStates: {
      pending: 'Wating',
      running: 'Instaling',
      succeeded: 'Finish',
      skipped: 'Yu skip',
      failed: 'I fail'
    },
    oneTimeTitle: 'OpenAmer i nid wan installation',
    installCommand: 'Instol komand',
    copyCommand: 'Copy komand',
    viewDocs: 'Lukim instol dokument',
    installTo: 'Bai instol long',
    retryAfterRun: 'Mi bin run hem — tru again',
    setupChoiceTitle: 'Sitem OpenAmer Desktop',
    setupChoiceDesc: 'Laitim dispela app long OpenAmer gateway yu bin run already, o instol OpenAmer long kompiuta ya.',
    connectExistingTitle: 'Laitim long OpenAmer i stap',
    connectExistingShort: 'Laitim OpenAmer we stap',
    connectExistingDesc:
      'Yu save usem backend long narwe distans wit session token o login long browser. No lokal instol bae stat.',
    installLocalTitle: 'Instol OpenAmer lokal',
    installLocalDesc: 'Downlod OpenAmer, mekem hem i Python environment, mo run backend long komputa.',
    localStartUnavailable: 'Installation long komputa i no able fo start. Restart OpenAmer Desktop mo traim agen.',
    remoteSetupTitle: 'Konect long OpenAmer we i stap',
    remoteSetupDesc:
      'Put gateway URL bilong yu. OpenAmer Desktop i save detek whether hem i nid token o browser sign-in.',
    remoteUrlTitle: 'URL long gateway',
    remoteUrlDesc: 'Yu sam URL bilong asis long OpenAmer gateway, i gat https:// long hem i stap long remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'I stap detek authentication long gateway...',
    probeError: 'I no able fo reach OpenAmer gateway.',
    identityProvider: 'Provider bilong identiti bilong yu',
    authTitle: 'S autentikasin',
    authSignedIn: 'Browser sign-in i finish.',
    connected: 'Yu i konect',
    signIn: 'Login',
    enterUrlFirst: 'Put wan gateway URL first.',
    signInIncomplete: 'Window bilong sign-in i klos long authentication i finish.',
    tokenTitle: 'Token bilong sesion',
    tokenDesc: 'Paste token bilong sesion i kam long .env file long remote gateway.',
    pasteSessionToken: 'Paste token bilong sesion',
    incompleteSignInTest: 'Yu login first mo test wan gateway we OAuth i lock.',
    incompleteTokenTest: 'Enterim sesen token bifo testim dispela gateway.',
    testConnection: 'Testim konekson',
    applyRemote: 'Apoli mo rekonnekt',
    backToSetup: 'Go bak',
    failedTitle: 'Installasem i fail',
    settingUpTitle: 'I seting up OpenAmer Agent',
    finishingTitle: 'Finishi up',
    failedDesc:
      'Wan bilong ol step bilong installasem i fail. Long Windows, dispela i save happen sapos narap OpenAmer CLI o desktop instance i run. Stopim ol OpenAmer instance we i run, thaim try again. Checkim ol detail long below o desktop log bilong ful transcript.',
    activeDesc:
      'Disela i wan-time setup. OpenAmer installer i downloadim ol dependensi mo konfigurim yu machine. Ol narap launch i save skep dispela step.',
    fetchingManifest: 'Fetchim installer manifest...',
    error: 'Samap',
    hideOutput: 'Hideim installer output',
    showOutput: 'Showim installer output',
    noOutput: 'Sam output i no yet.',
    cancelling: 'Kansol...',
    cancelInstall: 'Kansol installasem',
    transcriptSaved: 'Ful transcript i save long',
    copiedOutput: 'I kopi!',
    copyOutput: 'Kopi output',
    reloadRetry: 'Relo mo try again',
    unsupportedDesc: platform =>
      `Instol otomatik long fas taem yu open i no availebol yet long ${platform}. Openem terminal mo ronem komand we i stap andanit, afta openem app ia bakegen. Ol narafala taem we yu open bae i no nidim step ia.`,
    authNeedsOauth: provider => `Saina wetem ${provider} bifo yu traem tesem getewey ia.`,
    signInWith: provider => `Saina wetem ${provider}`,
    testSucceeded: (baseUrl, version) => `I joen finis wetem ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} long ${total} step i finis`,
    currentStage: stage => ` -- naoia: ${stage}`,
    lines: count => `${count} laen${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini model',
        description: 'Akses diris tu Google Gemini model.'
      },
      xai: {
        short: 'Grok model',
        description: 'Akses diris tu xAI Grok model.'
      },
      local: {
        short: 'long hemi',
        description:
          'Poin OpenAmer long ena lokal or long-hemi OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc).'
      },
      fireworks: {
        short: 'Dairek model API',
        description: 'Dairek akses long ol model we Fireworks AI i hostim.'
      },
      openrouter: {
        short: 'Wan ki, plante model',
        description: 'I hostim handet moa model aninit long wan key nomo. I gud olsem default blong ol niu instol.'
      },
      openai: {
        short: 'Ol model klad GPT',
        description: 'Daerek akses long ol model OpenAI.'
      }
    },
    backToSignIn: 'Kama long sign in',
    getKey: 'Tokem ena key',
    replaceCurrent: 'Senbelim current value',
    pasteApiKey: 'Pastim API key',
    localApiKeyPlaceholder: 'API key (iblis — nomo long endpoint i needim wan)',
    couldNotSave: 'No save credential.',
    connecting: 'Konnekt',
    update: 'Updat',
    flowSubtitles: {
      pkce: 'Openem yu browser for sign in, aftem we kontinu long hia.',
      device_code: 'Openem ena verification page long yu browser — OpenAmer konektautomati',
      external: 'Sign in wanem long yu terminal, aftem we kama long chat'
    },
    signInFailed: 'Sign-in i fail. Try again.',
    pickDifferentProvider: 'Choose ena narap provider',
    authorizeThere: 'Authorize OpenAmer long hia.',
    headerTitle: 'Yumi setemap OpenAmer Agent blong yu',
    headerDesc: 'Joenem wan fama model blong statem storian. Plante opsen yu save jusum long wan klik nomo.',
    preparingInstall: 'OpenAmer i stap finisim instalesen. Long fas taem, hem i no tekem moa long wan minit.',
    starting: 'OpenAmer i stap stat…',
    lookingUpProviders: 'Stap lukaotem ol fama...',
    collapse: 'Foldem',
    otherProviders: 'Ol narafala provaeda',
    haveApiKey: 'Mi gat wan API ki',
    chooseLater: 'Bae mi jusum wan provaeda bihaen',
    recommended: 'Rekomended',
    connected: 'Konekted',
    featuredPitch: 'Wan subskripsen, 300+ frantiya model — hemia nao rekomended wei blong ronem OpenAmer',
    fireworksPitch: 'Dairek model API — ol frantiya model we Fireworks i hostim',
    openRouterPitch: 'Wan ki, ol handred model — wan strong defolt',
    startingSignIn: provider => `I statem saen-in blong ${provider}...`,
    verifyingCode: provider => `I verifaiem kod blong yu wetem ${provider}...`,
    connectedProvider: provider => `${provider} i konekt`,
    connectedPicking: provider => `${provider} i konekt. I pikim wan default model...`,
    signInWith: provider => `Saen in wetem ${provider}`,
    openedBrowser: provider => `Mipela i openem ${provider} long browser blong yu.`,
    copyAuthCode: 'Kopiem kod blong autorisaesen mo peistim i go daon.',
    pasteAuthCode: 'Peistim kod blong autorisaesen',
    reopenAuthPage: 'Openem bak page blong autorisaesen',
    autoBrowser: provider =>
      `Mipela opun ${provider} long browser blong yu. Giv pemishan long OpenAmer long hem, bambae yu konek otomatik — i no gat samting blong kopi o peist.`,
    reopenSignInPage: 'Opun bakegen pej blong saen in',
    waitingAuthorize: 'Mipela wetim yu blong giv pemishan...',
    externalPending: provider =>
      `${provider} i saen in tru long CLI blong hem yet. Ronem komand ya long wan skrin komand, orait kambak mo pikim "Mi saen in finis":`,
    signedIn: 'Mi saen in finis',
    deviceCodeOpened: provider => `Mipela opun ${provider} long browser blong yu. Putum kood ya long hem:`,
    reopenVerification: 'Opun bakegen pej blong verifikesen',
    copy: 'Kopi',
    defaultModel: 'Defolt model',
    freeTier: 'Plan fri',
    pro: 'Profesional',
    free: 'Fri',
    price: (input, output) => `${input} insaed / ${output} aot long Mtok`,
    change: 'Jenis',
    startChatting: 'Stat',
    docs: provider => `${provider} dokumen`
  },
  modelPicker: {
    loadFailed: 'Yu no save loadim models',
    noAuthenticatedProviders: 'No provider we i authenticate.',
    pro: 'Paid',
    proNeedsSubscription: 'Pro model i nid wan paid OpenAmer subscription.',
    free: 'Fri',
    freeTier: 'Fri divaisen',
    priceTitle: 'Input / Output pris long wan milion tokens',
    wasPrice: 'long',
    title: 'Swich model',
    current: 'nao:',
    unknown: '(no save)',
    search: 'Filtem ol provaeda mo ol model...',
    noModels: 'No gat model.',
    addProvider: 'Adem provaeda'
  },
  modelVisibility: {
    title: 'Ol model',
    search: 'Sarch model',
    noAuthenticatedProviders: 'No provider we i authenticate.',
    addProvider: 'Sampim provider…'
  },
  shell: {
    windowControls: 'Window kontrol',
    paneControls: 'Pane kontrol',
    appControls: 'App kontrol',
    modelMenu: {
      search: 'Sarch model',
      noModels: 'Yu no find eni model',
      editModels: 'Sapos Model…',
      refreshModels: 'Niuwin Model',
      fast: 'Kwik'
    },
    gatewayMenu: {
      checkingInference: 'Checkim inferens',
      disconnected: 'No connection',
      openSystem: 'Lukaut sistem panel',
      recentActivity: 'Ol las aktiviti',
      viewAllLogs: 'Lukaut ol logs →',
      messagingPlatforms: 'Ol platform fo mesaj',
      gateway: 'Getwe',
      connected: 'Konekted',
      connecting: 'I stap konekt',
      offline: 'Oflein',
      inferenceReady: 'Infrens i rere',
      inferenceNotReady: 'Infrens i no rere',
      connection: label => `Koneksen: ${label}`
    },
    approvalMode: {
      title: 'Mod fo apruval',
      manual: 'Manuol',
      manualDescription: 'Askim bifo ol aksen we i nid apruval',
      smart: 'Gud',
      smartDescription: 'Lukaut ol aksen automatikol and askim wen i nid',
      off: 'Nobol',
      offDescription: 'Run n no ask for apruval',
      ariaLabel: mode => `Mod apruval: ${mode}`
    },
    statusbar: {
      unknown: 'I no know',
      restart: 'Staret gen',
      update: 'Apdet',
      updateInProgress: 'Apdet i go long',
      closeCommandCenter: 'Klos Command Center',
      openCommandCenter: 'Lukaut Command Center',
      showTerminal: 'Lukaut terminal',
      openModelPicker: 'Opem model sa mos',
      modelPinned: 'yu pinim em; niu chat i yus em insted long Sefaut default',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} i bihen long ${branch}`,
      desktopVersion: version => `OpenAmer Desktap versen ${version}`,
      backendVersion: version => `Bakend versen ${version}`,
      clientLabel: version => `Klient versen ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Rimot: ${host}`,
      connectionCloud: host => `Klaod: ${host}`,
      connectionCloudTooltip: host => `I konekted long OpenAmer Cloud long ${host} · klik blong manej`,
      connectionSshTooltip: host => `I konekted tro long SSH long ${host} · klik blong manej`,
      connectionRemoteTooltip: host => `I konekted long remote backend ${host} · klik blong manej`,
      backendLabel: version => `bakend v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `branj ${branch}`,
      hideTerminal: 'Haidem terminal',
      gateway: 'Getwe',
      gatewayReady: 'redi',
      gatewayNeedsSetup: 'i nidim setup',
      gatewayChecking: 'i jekem',
      gatewayConnecting: 'i konektem',
      gatewayOffline: 'oflaen',
      gatewayRestarting: 'i stat bakegen…',
      gatewayTitle: 'OpenAmer inferens getwei status',
      agents: 'Ol ajen',
      closeAgents: 'Klosem ol ejen',
      openAgents: 'Opener ol ejen',
      subagents: count => `${count} subejen${count === 1 ? '' : 's'}`,
      failed: count => `${count} i fail`,
      running: count => `${count} i ron`,
      cron: 'Kron',
      openCron: 'Opener ol cron job',
      webhooks: 'Ol webhuk',
      openWebhooks: 'Opener ol webhook',
      starmap: 'Graf blong Memori',
      openStarmap: 'Opener graf blong memori',
      turnRunning: 'I ronnem',
      currentTurnElapsed: 'Taem blong current turn i pas',
      contextUsage: 'Yus blong kontekst',
      contextUsagePanel: {
        categories: {
          conversation: 'Toktok',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Ol Rul',
          skills: 'Ol skil',
          subagent_definitions: 'Ol definisen blong sub-ejen',
          system_prompt: 'Sistem prompt',
          tool_definitions: 'Ol definisen blong tul'
        },
        empty: 'No gat data blong kontekst yet',
        loading: 'I lodem breakdown…',
        percentFull: percent => `${percent}% Ful`,
        title: 'Yus blong Kontekst',
        tokenSummary: (used, max) => `${used} / ${max} Ol token`
      },
      openContextUsage: 'Opener breakdown blong yus blong kontekst',
      session: 'Sesen',
      runtimeSessionElapsed: 'Taem blong runtime sesen i pas',
      yoloOn:
        'YOLO i on — i auto-apruve ol dejaras komand. Klik blong ofem. Shift+klik blong jenis hem long evri ples.',
      yoloOff: 'YOLO i of — klik blong auto-apruve ol dejaras komand. Shift+klik blong jenis hem long evri ples.',
      modelNone: 'nomo',
      noModel: 'no gat model',
      switchModel: 'Swinjem model',
      modelTitle: (provider, model) => `Mokel · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      noOptions: 'No gat opsen blong model ya',
      options: 'Ol opsen',
      thinking: 'Tingting',
      fast: 'Kwik',
      effort: 'Hadwok',
      minimal: 'Liklik',
      low: 'Lo',
      medium: 'Mediam',
      high: 'Hae',
      xhigh: 'Hae tumas',
      max: 'Maks',
      ultra: 'Bitim Maks',
      updateFailed: 'Apdet blong opsen model i folfel',
      fastFailed: 'Apdet blong kwik mod i folfel'
    }
  },
  rightSidebar: {
    aria: 'Raet sidebar',
    panelsAria: 'Raet sidebar panel',
    files: 'Fail sistem',
    terminal: 'Terminol',
    noFolderSelected: 'No folder i mak',
    changeCwdTitle: 'Sapos folder yu wok long',
    remotePickerTitle: 'Mak folder long server',
    remotePickerDescription: 'Luk ol folder long backend yu konek',
    remotePickerSelect: 'Mak folder',
    openFolder: 'Opem folder',
    refreshTree: 'Nup tree',
    collapseAll: 'Klosim ol folder',
    previewUnavailable: 'No previu',
    noProjectTitle: 'No projek',
    noProjectBody: 'Opem projek long luk file mo chans',
    noProjectOpen: 'No projek i opem',
    noDiffs: 'No diferens',
    unreadableTitle: 'Yu no ken rid',
    folderTip: cwd => `${cwd} — klik blong jenisim folda`,
    couldNotPreview: path => `No save luk preview blong ${path}`,
    unreadableBody: error => `No save ridim folder ia (${error}).`,
    emptyTitle: 'Emti',
    emptyBody: 'Folder ia i emti.',
    treeErrorTitle: 'Erara long tri',
    treeErrorBody: 'File tri i gat wan erara blong soem folder ia.',
    tryAgain: 'Traem bakegen',
    loadingTree: 'I lodem file tri',
    loadingFiles: 'I lodem ol fail',
    terminalHide: 'Haidem terminal',
    terminalsAria: 'Ol Terminal',
    terminalNew: 'Niu terminal',
    terminalCloseOthers: 'Klosem ol nara',
    terminalCloseAll: 'Klosem evriwan',
    addToChat: 'Adem long chat'
  },
  preview: {
    overwrite: 'Kavakale',
    discardReload: 'Tupale & load again',
    console: {
      deselect: 'No select entry',
      select: 'Choose entry',
      copyFailed: 'No inap able to copy console output',
      copyEntry: 'Kopie entry long',
      sendEntry: 'Send entry long i go chat',
      resize: 'Change size preview console',
      title: 'Show console',
      sendToChat: 'Send i go chat',
      copySelected: 'Kopie selected i go clipboard',
      copyAll: 'Kopie olgeta i go clipboard',
      copy: 'Kopie',
      clear: 'Kleim',
      empty: 'No gat console messages yet.',
      promptHeader: 'Show console:',
      sentTitle: 'I send i go chat',
      messages: count => `${count} mesej konsol`,
      selected: count => `${count} i selekted`,
      sentMessage: count => `${count} log entri${count === 1 ? 'y' : 'ies'} i kam insaed long komposa`
    },
    web: {
      appFailedToBoot: 'Show app i no start',
      serverNotFound: 'No find server',
      failedToLoad: 'Show i no load',
      tryAgain: 'Tries again',
      restarting: 'OpenAmer i restarting...',
      askRestart: 'Make OpenAmer restart the server',
      restartingTitle: 'Preview server i restarting',
      restartingMessage: 'OpenAmer i wokim long background. Lukim preview console long progress.',
      restartFailed: 'Server restart i fail',
      hideConsole: 'Hideem preview console',
      showConsole: 'Showem preview console',
      hideDevTools: 'Hideem preview DevTools',
      openDevTools: 'Openem preview DevTools',
      unknownError: 'Error i no save',
      restartedTitle: 'Preview server i restart',
      reloadingNow: 'I reloadim preview nau.',
      restartFailedTitle: 'Preview restart i fail',
      restartFailedMessage: 'OpenAmer i no able restart the server.',
      stillWorking:
        'OpenAmer i stil wok, but no restart result i kam yet. Server command i save i run long foreground.',
      workspaceReloading: 'Workspace i chanj, i reloadim preview',
      moduleMimeDescription:
        'Module scripts i served with wrong MIME type. Dis usually mek sem static file server i serve a Vite/React app instead of project dev server.',
      unreachableDescription: 'I no able reach the preview page.',
      fallbackTitle: 'Previu',
      lookingRestart: taskId => `OpenAmer i lukaot wan pripiu sava blong restart (${taskId})`,
      startRestartFailed: message => `I no save stat restart blong sava: ${message}`,
      finishedRestarting: message => `OpenAmer i finis restartim pripiu sava${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Restart blong sava i felf: ${message}`,
      fileChanged: url => `Fael i jenis, i rilodim pripiu: ${url}`,
      filesChanged: (count, url) => `${count} jenis long fael, i stap rilodim privyu: ${url}`,
      watchFailed: message => `I no save lukluk long fael privyu: ${message}`,
      loadFailedConsole: (code, message) => `Rilod i fal${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Opun ${url}`
    },
    opening: 'Opem...',
    hide: 'Hidem',
    openPreview: 'Opem previu',
    openInBrowser: 'Opem long browser',
    linkHint: '⌘/Ctrl-click long previu pane',
    sourceLineTitle: 'Klik long selekt · shift-click long extend · drag long composer',
    source: 'SORS',
    renderedPreview: 'PREVIU',
    diff: 'DIFFERENS',
    unknownSize: 'No haos',
    binaryTitle: 'Dispela i luk ol sem binari fail',
    largeTitle: 'Dispela fail i big',
    previewAnyway: 'Previu eni tu',
    truncated: 'Dai so 512 KB long.',
    noInlineTitle: 'No previu insaid',
    edit: 'Sapos',
    editing: 'Yu i samap',
    unsavedChanges: 'Samap weh i no save',
    diskChangedTitle: 'Fail i senim long disk',
    diskChangedBody:
      'Dispela fail i senim baim yu opem hem. Yu raitraitim hem long verson yu, o yu tisaot samap yu mo load gen?',
    tab: 'Lukbifo',
    closeTab: label => `Klosem ${label}`,
    closeOthers: 'Klosem ol nara',
    closeToRight: 'Klosem ol we i stap long raet',
    closeAll: 'Klosem evriwan',
    closePane: 'Klosem preview pane',
    loading: 'I lodem preview',
    unavailable: 'Lukbifo i no stap',
    binaryBody: label => `Taem yu pripiu ${label}, maet i soem tekis we yu no save ridim.`,
    largeBody: (label, size) => `${label} i ${size}. OpenAmer bae i soem nomo fas 512 KB.`,
    noInlineBody: mimeType => `Yu save stil atach ${mimeType || 'This file type'} olsem kontek.`,
    saveFailed: message => `I no save sev: ${message}`
  },
  assistant: {
    tool: {
      statusRecovered: 'Ripotet',
      statusDone: 'Finish',
      actions: {
        read: 'Lek',
        reading: 'Lekim',
        opened: 'Openet',
        opening: 'Openim',
        failedToOpen: 'Nolip open',
        searched: 'Sarchet',
        searching: 'Sarchim',
        ran: 'Run',
        running: 'Runim',
        ranCode: 'Run kode',
        runningCode: 'Skriptim'
      },
      prefixes: {
        browser: 'Lukinot',
        web: 'Intanet'
      },
      titles: {
        browser_click: {
          done: 'Klicket page eliment',
          pending: 'Klickim page eliment',
          pendingAction: 'Klickim'
        },
        browser_fill: {
          done: 'Fillet form field',
          pending: 'Fillim form field',
          pendingAction: 'Filin'
        },
        browser_navigate: {
          done: 'Page i open',
          pending: 'Yu open page',
          pendingAction: 'Yu open'
        },
        browser_snapshot: {
          done: 'Page snapshot i kaptur',
          pending: 'Yu kaptur page snapshot',
          pendingAction: 'Kapturing'
        },
        browser_take_screenshot: {
          done: 'Screenshot i kaptur',
          pending: 'Yu kaptur screenshot',
          pendingAction: 'Kapturing'
        },
        browser_type: {
          done: 'Yu type long page',
          pending: 'Yu type long page',
          pendingAction: 'Yu type'
        },
        clarify: {
          done: 'Question i ask',
          pending: 'Yu ask question',
          pendingAction: 'Yu ask'
        },
        cronjob: {
          done: 'Cron wok',
          pending: 'Yu schedule Cron wok',
          pendingAction: 'Yu schedule'
        },
        edit_file: {
          done: 'File i edit',
          pending: 'Edit i file',
          pendingAction: 'Edisin'
        },
        execute_code: {
          done: 'Runim code',
          pending: 'Skrip',
          pendingAction: 'Skrip'
        },
        image_generate: {
          done: 'Kreim image',
          pending: 'Kreim image',
          pendingAction: 'Kreim'
        },
        list_files: {
          done: 'Listim files',
          pending: 'Listim files',
          pendingAction: 'Listim'
        },
        patch: {
          done: 'Patim file',
          pending: 'Patim file',
          pendingAction: 'Patim'
        },
        read_file: {
          done: 'Readim file',
          pending: 'Readim file',
          pendingAction: 'Readim'
        },
        search_files: {
          done: 'Sakim files',
          pending: 'Sakim files',
          pendingAction: 'Sakim'
        },
        session_search_recall: {
          done: 'Binap long serch ol sesion histories',
          pending: 'Hapos long serch ol sesion histories',
          pendingAction: 'Hapos long serch'
        },
        terminal: {
          done: 'Binap long ranim ol komand',
          pending: 'Hapos long ranim ol komand',
          pendingAction: 'Hapos long ranim'
        },
        todo: {
          done: 'Binap long updatim ol todo',
          pending: 'Hapos long updatim ol todo',
          pendingAction: 'Hapos long updatim'
        },
        vision_analyze: {
          done: 'Binap long analyzim ol imij',
          pending: 'Hapos long analyzim ol imij',
          pendingAction: 'Hapos long analyzim'
        },
        web_extract: {
          done: 'Binap long ridim ol websait',
          pending: 'Hapos long ridim ol websait',
          pendingAction: 'Hapos long ridim'
        },
        web_search: {
          done: 'Binap long serch long web',
          pending: 'Hapos long serch long web',
          pendingAction: 'Hapos long serch'
        },
        write_file: {
          done: 'Binap long editim ol fael',
          pending: 'Hapos long editim ol fael',
          pendingAction: 'I editim'
        }
      },
      code: 'Kod',
      copyCode: 'Kopi kod',
      renderingImage: 'I stap wokem pikja',
      copyOutput: 'Kopi risal',
      copyCommand: 'Kopi koman',
      copyContent: 'Kopi konten',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi ol risal',
      copyQuery: 'Kopim kwestin',
      copyFile: 'Kopim fail',
      copyPath: 'Kopim rod',
      outputAlt: 'Autput blong tul',
      rawResponse: 'Respon we i no proses',
      copyActivity: 'Kopim aktiviti',
      recoveredOne: 'I kam gud bakegen afta 1 step i fail',
      recoveredMany: count => `I kam gud bakegen afta ${count} step i fail`,
      failedOne: '1 step i fail',
      failedMany: count => `${count} step i fail`,
      statusRunning: 'I ron',
      statusError: 'Eroa',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `I ran ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `I ran ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Loadim sesen',
      showEarlier: 'Soem ol mesij bifo',
      loadingResponse: 'OpenAmer i stap lodim wan ansa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'I stap tingting',
      today: time => `Tude, ${time}`,
      yesterday: time => `Yestedei, ${time}`,
      copy: 'Kopim',
      refresh: 'Rifresim',
      moreActions: 'Sam mo aksen',
      branchNewChat: 'Branj long wan niu chat',
      dismissError: 'Klosem ero',
      readAloudFailed: 'Ridim long voes i no wok',
      preparingAudio: 'I stap priperem odio...',
      stopReading: 'Stoppem rid',
      readAloud: 'Ridim long voes',
      editMessage: 'Jenisim mesij',
      expandMessage: 'Opem mesij',
      scrollToBottom: 'Skrol i go daon',
      stop: 'Stopim',
      restorePrevious: 'Ristorem checkpoint bifo',
      restoreCheckpoint: 'Ristorem checkpoint',
      restoreFromHere: 'Ristorem checkpoint — ronum bake long prompt ya',
      restoreTitle: 'Ristorem long checkpoint ya?',
      restoreBody: 'Oli tekemaot evri samting bihaen long prompt ya long konvesesen, mo prompt ya i ron bake long hia.',
      restoreConfirm: 'Ristorem & ronum bake',
      restoreNext: 'Ristorem nekis checkpoint',
      goForward: 'Muv fowad',
      sendEdited: 'Sendaem mesij we yu editim',
      attachingFile: 'I stap atachem…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer getwei i no konekt',
      sendFailed: 'I no save sendem ansa blong aproval',
      run: 'Ron',
      command: 'Koman',
      moreOptions: 'Mo opsen blong aproval',
      allowSession: 'Aleosem sesen ya',
      alwaysAllowMenu: 'Aleosem oltaem…',
      jumpToApproval: 'Nidim aproval',
      reject: 'Rijek',
      alwaysTitle: 'Yu wantem oltaem alawem koman ia?',
      alwaysDescription: pattern =>
        `Hemia i putum paten “${pattern}” long lista blong ol samting yu alawem oltaem (~/.openamer/config.yaml). OpenAmer bae i no askem moa long ol koman olsem — long sesen ia no long eni narafala we i kam.`,
      alwaysAllow: 'Oltaem alawem'
    },
    clarify: {
      notReady: 'Rikwes blong klarifai i no redi yet',
      gatewayDisconnected: 'Getwe blong OpenAmer i no konekted',
      sendFailed: 'I no save sendem ansa blong klarifai',
      loadingQuestion: 'I stap lodim kwestin…',
      other: 'Narafala (taepem ansa blong yu)',
      placeholder: 'Taepem ansa blong yu…',
      skip: 'Skipim',
      skipped: 'I skip finis',
      continueLabel: 'Gohed',
      lateAnswer: (question, choice) => `Re: "${question}" — ansa blong mi: ${choice}`,
      lateAnswerTip: 'Raetem ansa ya olsem wan mesej blong folem',
      lateAnswerHint: 'Prom ya i no stap wet moa. Jusum wan opsen blong raetem olsem wan mesej blong folem.'
    }
  },
  desktop: {
    yoloToggleFailed: 'Yu no i senisim YOLO',
    unknownProfile: 'Profil i no man',
    setProfileFailed: 'Yu no i putim profil',
    sttDisabled: 'Text i kam long tok i no enabol long settings.',
    stopFailed: 'Yu no i stop',
    regenerateFailed: 'Yu no i genaret',
    editFailed: 'Yu no i edit',
    resumeFailed: 'Yu no i continuim',
    resumeStrandedTitle: 'Yu no i load session dispela',
    resumeStrandedBody:
      'Yu no i konek long session dispela, afta long retry i no i save gud. Lokenim gateway i stap, then try gen.',
    resumeRetry: 'Try gen',
    nothingToBranch: 'Nofo long branch',
    branchNeedsChat: 'Mak or continuim wan chat bifo yu branch dispela chat.',
    sessionBusy: 'Session i wok',
    branchStopCurrent: 'Stopim turn i stap bifo yu branch dispela chat.',
    branchNoText: 'Dispela mesij i no gat text long branch long hem.',
    branchFailed: 'Yu no i branch',
    deleteFailed: 'Yu no i delete',
    archived: 'I archiv',
    archiveFailed: 'Yu no i archiv',
    cwdChangeFailed: 'I no senap wok directory',
    cwdStagedTitle: 'Wok directory i prepare',
    cwdStagedMessage: 'Stap ris desktop backend mo apply senap cwd long session we i stap mo.',
    modelSwitchFailed: 'I no senap model',
    sessionExported: 'Session i eksport',
    sessionExportFailed: 'I no eksport session',
    imageSaved: 'Imaj i save',
    downloadStarted: 'Download i stat',
    restartToUseSaveImage: 'Stap ris OpenAmer Desktop mo yusim Save Imaj.',
    restartToSaveImages: 'Stap ris OpenAmer Desktop mo saveim imaj',
    imageDownloadFailed: 'I no download imaj',
    openImage: 'Opan imaj',
    downloadImage: 'Download imaj',
    savingImage: 'I save imaj',
    imagePreviewFailed: 'I no luk imaj',
    imageAttach: 'Imaj i put long',
    imageWriteFailed: 'I no writeim imaj long disk.',
    imageAttachFailed: 'I no putim imaj long',
    attachImages: 'Putim imaj',
    clipboard: 'Kopiboard',
    noClipboardImage: 'Nua image i find long clipboard',
    clipboardPasteFailed: 'Paste i fail',
    dropFiles: 'Sut files',
    handoff: {
      pickPlatform: 'Mak wan destination',
      timedOut: 'Afram long wait blong gateway. `openamer gateway` i run?',
      success: platform => `I givim long ${platform}. Yu save kam bak long hia anytime.`,
      systemNote: platform => `↻ I givim long ${platform} — yu save kam bak long hia anytime.`,
      failed: error => `Handoff i fail: ${error}`
    },
    audioReadFailed: 'No savem ridim audio we i rekodem',
    sessionUnavailable: 'Seshen i no stap',
    createSessionFailed: 'No savem mekem wan niu seshen',
    promptFailed: 'Prompt i fail',
    providerCredentialRequired: 'Adem wan kridensel blong prova bifo yu sendem fas message blong yu.',
    emptySlashCommand: 'slash komand i emti',
    desktopCommands: 'Komand blong Desktop',
    skillCommandsAvailable: count => `${count} komand blong skil i stap.`,
    warningLine: message => `waning: ${message}`,
    yoloArmed: 'YOLO i redi blong chat ia',
    yoloOff: 'YOLO i of',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} blong sesen ia`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Yuzum /profile <nem> o "Niu seshen" blong statem wan chat long wan narafala profil.`,
    noProfileNamed: (target, available) =>
      `No gat profil we nem blong hem i "${target}". Olgeta we i stap: ${available}`,
    newChatsProfile: name => `Niu chat olgeta bae yuzum profil ${name}.`,
    branchTitle: n => `Draf: Branc #${n}`
  },
  errors: {
    genericFailure: 'Samting i go wrong',
    boundaryTitle: 'Samting i break long interface',
    boundaryDesc: 'View i kisim error we i no expect. Yu chat mo settings i safe.',
    reloadWindow: 'Niu load window',
    openLogs: 'Lukaut logs'
  },
  ui: {
    search: {
      clear: 'Ol search'
    },
    pagination: {
      label: 'Pejen',
      previous: 'Bifo',
      previousAria: 'Go long page bifo',
      next: 'Nabur',
      nextAria: 'Go long page kaiko'
    },
    sidebar: {
      title: 'Saitba',
      description: 'i saitem mobile saitba',
      toggle: 'Saitim saitba'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering i wok — remote displai i detekt (${reason}). GPU akseleresen i no wok blong stopem flikering.`
  },
  zones: {
    showHeader: 'Soem heda',
    hideHeader: 'Haedem heda',
    minimize: 'Smolim',
    restore: 'Restorem',
    closeRunningTitle: 'Klosem tab i stap ron?',
    closeRunningBody:
      'Chat ya i stap wok yet (o i stap wet long yu). Klosem tab i haedem taswe — sesen i holem progres blong hem yet, mo yu save openem bakegen long saedba.',
    closeRunningConfirm: 'Klosem tab',
    closeOthers: 'Klosem ol narawan',
    closeToRight: 'Klos long saed raet',
    closeAll: 'Klos olgeta',
    newSessionTab: 'Niu tab session',
    split: dir => `Splitim ${dir}`,
    move: dir => `Muvum ${dir}`,
    dirUp: 'antap',
    dirDown: 'daon',
    dirLeft: 'lef',
    dirRight: 'raet',
    pluginDisabled: pluginId => `Plugin "${pluginId}" i no wok`,
    pluginDisabledBody: 'Mekem i wok gen long Setings → Plugins blong karem pane i kam bak.',
    missingPane: paneId => `pane i no stap: ${paneId}`,
    editTitle: 'Ol layout',
    editHint: 'Pikim wan layout, o dragem ol pane i go bitwin ol zone. Raet-klik long wan zone blong splitim.',
    reset: 'Resetim',
    templates: 'Ol templet',
    custom: 'Kastom',
    newGridLayout: 'Niu grid layout',
    saveCurrentAs: 'Sevem arangement we i stap nau olsem wan templet',
    nameLayoutPlaceholder: 'Nemis layout ia…',
    deletePreset: name => `Deletim ${name}`,
    zoneEditorTitle: 'Zone edita',
    editorHintPre: 'klik blong splitim · ',
    editorHintPost: ' i flipim laen · dragem i go tru long ol zone blong mergem · dragem ol shared edge blong resaizim',
    templateColumns: 'Kolom',
    templateRows: 'Roa',
    templateGrid: 'Gred',
    templatePriority: 'Praioriti',
    zoneTag: index => `zon ${index}`,
    mergeZones: count => `Meksem ${count} zon`,
    customZoneName: count => `Kastom ${count}-zon`,
    layoutNamePlaceholder: fallback => `Nem blong leiaot (${fallback})`,
    saveApply: 'Sev & aplae',
    notExpressible: 'Araenjem ia i lok wantaem (pinwheel) — i no save kamap olsem ol nested split yet',
    zoneCount: count => `${count} zon`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway i no konekted',
    sudoSendFailed: 'No savem sendem sudo paswod',
    secretSendFailed: 'No savem sendem sikret',
    sudoTitle: 'Paswod blong Administreta',
    sudoDesc:
      'OpenAmer i nidim sudo paswod blong yu blong ranem wan spesel komand. Hem i go long lokal ejent blong yu nomo.',
    sudoPlaceholder: 'sudo paswod',
    secretTitle: 'Sikret i nid',
    secretDesc: 'OpenAmer i nidim wan kridensel blong go forward.',
    secretPlaceholder: 'valju blong sikret'
  },
  menu: {
    file: 'Fael',
    view: 'Viu',
    agent: 'Ejen',
    help: 'Halpem',
    newSession: 'Niu seson',
    settings: 'Seting',
    sidebar: 'Saedba',
    fileBrowser: 'Fael braosa',
    layoutEditor: 'Lei-aut edita',
    skills: 'Skil',
    cron: 'Job we i planem',
    profiles: 'Profael',
    agents: 'Ol ejen',
    artifacts: 'Ol atifak',
    keybinds: 'Sotkat blong kiboed',
    about: 'Abaut OpenAmer',
    search: 'Sach',
    language: 'Languij',
    theme: 'Tima',
    themeLight: 'Lait',
    themeDark: 'Daek',
    themeSystem: 'Sistem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent i redi.',
          'Wanem we yumi buildim tudei?',
          'Statem long we yu wantem.',
          'Workspace blong yu, wan prompt nomo.',
          'Redi taem yu redi.'
        ],
        bodies: [
          'Aske wan kwesten, pestem wan eroa, o givim mi wan repo. Mi save ridim kod, ranem tul, mo helpem yu blong shipim.',
          'Tolkem task ia long olgeta wod blong yu. Bae mi jusum stret tul, eksplain plan blong mi, mo askem yu bifo mi mekem ol riski step.',
          'Putum wan fael path, wan traceback, o wan smol idea. Bae mi lukluk, suggestem next step, mo mekem sure se yumi save go bak.',
          'Sertjem repo, editim fael, ranem test, openem PR. Tolkem mi goal blong yu mo bae mi handlem ol mekanikal pat.',
          'Taipem wan task, kwesten, o snippet. Mi rimemba seshen ia, mi givim sos blong mi, mo mi stop blong askem yu taem mi no sure.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ wanem we yumi hacking long hem?',
          '*stretches* redi blong kod, nya',
          'mrrp! niu seshen i open',
          'teel i go ap, klow i haed',
          'nyaaa~ openamer i reportem'
        ],
        bodies: [
          'pestem wan fael, lukluk long wan bug, o givim mi wan repo. bae mi pounce long ol test we i fail mo livim ol klin diff, nyan~',
          'tolkem task ia. bae mi patch, test, mo purr long PR blong yu. lukluk gud - mi nip long ol import we i no yuzum!',
          'givim mi wan goal mo bae mi chase long codebase. ridim, editim, ranem - evri samting wetem wan twitchy teel.',
          'pestem wan eroa o wan plan. mi debug olsem mi hunt: kwaet, gudfala, mo samtaem mi zoomie.',
          'tolkem nomo mo bae mi ridim fael blong yu, ranem test blong yu, mo curl up long branch blong yu wetem wan tidy commit.'
        ]
      },
      concise: {
        headlines: ['Redi.', 'Wetem input', 'Ale.', 'Stendim bai', 'Yu move nao'],
        bodies: [
          'Tolkem task ia. Bae mi mekem.',
          'Pestem kod, eroa, o wan goal. Sot answer, fast edit.',
          'Aske. Bae mi ridim fael, ranem test, shipim patch. No filler.',
          'Wan laen i sufis. Bae mi expand taem hem i impoten nomo.',
          'Komand, kwesten, o fael path. Bae mi handlem res.'
        ]
      },
      creative: {
        headlines: [
          'Wan blangk repo, wan kursor i stap wet.',
          'Niu kanvas, kompaela i wom.',
          'Yumi mekem samting.',
          'Niufala fael, niufala janis.',
          'Mius i konekt finis.'
        ],
        bodies: [
          'Yumi bae wokem wanem? Pasteum wan aedia, wan function i half-broken, o wan dream. Mi bae sketchem i kam long shape.',
          'Givim mi wan spark - wan feature, wan refactor, wan wild prototype - na mi bae tanem i kam long code yu save ranem.',
          'Describem samting we i no stap yet. Mi bae pulum ol test, fael, mo API i kam long wan working draft.',
          'Karem wan intent, i no wan spec. Yumi save prototype kwik, refain later, mo raetem world long ol margin.',
          'Telim mi wanem yu stap chasem. Mi bae remix ol example, adaptem ol snippet, mo lefum wan tidy commit behind.'
        ]
      },
      helpful: {
        headlines: [
          'Redi taem yu redi.',
          'Olsem wanem mi save helpem yu tede?',
          'Yumi stat',
          'Talem mi wanem yu nidim',
          'Halo, OpenAmer i stap ia'
        ],
        bodies: [
          'Yu askem mi blong openem wan repo, ronem ol test, fiksem wan bug, o raetem wan PR. Bae mi go tru long ol step wetem yu.',
          'Soem mi wan file, pastem wan error, o describem wanem yu stap bildim. Bae mi gohet long hem.',
          'Traem: reviewim diff blong mi, ronem ol test suite, o eksplenem function ia. Askem eni samting long saed blong code blong yu.',
          'Mi save editim ol file, ronem ol command, serchem long web, mo soem yu rod long ol had bug. Jus describem wok ia.',
          'Serem wan repo path o wan kwestin blong stat. Mi stap mekem ol ansa i klia mo linkem i go bak long ol file we mi tajem.'
        ]
      },
      hype: {
        headlines: [
          'YUMI GOOOO! REDI BLONG SHIP!',
          'OpenAmer i online. LFG.',
          'Niu sesen, ol win i no gat en.',
          'MI REDI OLGETA',
          'Redi. Redi tumas. Redi we i tumas.'
        ],
        bodies: [
          'Peistim bug ia, repo ia, mo idea blong wan niu feature - MI LOK IN. Diff i klin. Test i grin. RAET NAOIA.',
          'Givim wok blong yu, luk mi kuk. Mi ridim ol fael, mi ranem ol test, mi openem ol PR - YUMI NO LUS TUDEI, FREN.',
          'Karem kam bug we i nogut moa long yu. Bae mi rid, patch, test, komit olsem laef blong mi i dipen long hem. YUMI GO.',
          'Tokbaot wok ia. Bae mi ron kwik long ol fael, mi winim ol test we i foldaon, mo mi lefem wan komit we i NAES TRU. Go go go.',
          'Wan smol typo no wan big refactor - i no gat difrens. Mi stap sendeot klin kod tudei. Talem nem blong wok ia, yumi WOK.'
        ]
      },
      kawaii: {
        headlines: [
          'halooo! mi redi blong helpem! (^_^)',
          'openamer-chan i stap hia! <3',
          'yumi kod tugeta!! :3',
          'mi wet long wanem yu wantem~',
          'mi redi mo mi hapi! (>.<)'
        ],
        bodies: [
          'Paste wanpela bug o rot blong wan fael, mo bae mi stretem long kwaet wei. Ol tes, difs, mo ol PR—bae mi lukaot gud long olgeta! *saen*',
          'Talem long mi wanem samting yu stap wokem! Mi laekem tumas ol refaktor, ol smol helpa, mo ol bigfala strong repo tu (>w<)',
          'Putum wan eroa, wan mak, o wan ful folda. Bae mi klinim gud wetem plante lav mo wan klin mesij blong komit!',
          'Wan wok long wan taem, we i finis gud! Mi save mekem ol tes, jenisim ol fael, mo mekem repo blong yu i harem gud bakegen <3',
          'Talem halo o putum wan stack trace! I no gat wok i smol tumas, i no gat repo i fasfas tumas. Bambae yumi stretem tugeta!'
        ]
      },
      noir: {
        headlines: [
          'Narapela repo, narafala naet we ren i stap foldaon',
          'Kesa i stap laet. Mi tu.',
          'OpenAmer. Man blong faenemaot long kod.',
          'Kwaet naet, open prompt',
          'I no gat kes i smol tumas'
        ],
        bodies: [
          'Talem long mi wanem i brok. Bae mi ridim ol fael, lukaotem ol mak, mo livim wan dif long tebol bifo moning.',
          'Yu gat wan bug. Mi gat longfala tingting mo wan terminal. Talem wanem kes, mo bae mi wokem kasem we hem i talemaot.',
          'Pestim stack trace, fael we yu suspektem, mo alibi. Mi rid namel long ol laen mo kambak wetem tru.',
          'Evri bag i livim wan trak. Givim mi repositori mo wan klue - bae mi folem, patchim, mo klosim fael.',
          'Wan typo, wan segfault, wan ful nogud akiteksa - givim mi ol ki. Bae mi kambak wetem ol klin tes.'
        ]
      },
      philosopher: {
        headlines: [
          'Kod i wan fom blong askem. Askem.',
          'Wan kursor i blink, wan maen i opun.',
          'Stat wetem wan kwestin.',
          'Konsiderem kod, afta toktok.',
          'Repositori we yu no eksamim i no wot blong ron.'
        ],
        bodies: [
          'Wanem problem i stap long fes blong yu? Deskreboem, mo bae yumi eksamim fom blong hem, samting we i mekem hem, mo solusen blong hem.',
          'Evri bag i wan kwestin we i haed. Serem kwestin blong yu; bae mi rid, tingting, mo kambak wetem wan ansa - mo wan patch.',
          'Wanem yu wantem bildim, o wantem andastanem? Bae mi wok long ol fas prinsipol, editim, mo checkem wetem ol tes.',
          'Deskreboem end we yu lukaotem. Bae mi folem hem tru long ol fael, tes, mo ol dokumen, mo ripotem wanem mi faenem long rod.',
          'Serem wan rod, wan pales, o wan prinsip. Mi bae mi folem lojik, mi proposem wan jenis, mo mi eksplenem evri edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Redi blong sail long repo.',
          'OpenAmer i stap long stia, arrr.',
          'Wanem i wok, kapten?',
          'Anka i antap, kibod i redi.',
          'Yo ho! Mi stap wetim oda.'
        ],
        bodies: [
          'Nemem wanem yu lukaotem - wan bug, wan feature, wan test we i nogud tru - mo mi bae mi ranem i go kasem, mati. Diff blong planda.',
          'Soem map (kodo) long mi, mo mi bae mi patchim hul blong sip, mi faerem kanon (test), mo mi hoisim wan klin PR.',
          'Pestem wan eror o wan plan, yu skurvi dog. Mi bae mi navigetem stack trace mo karem bak treasure: green test.',
          'Telim mi we X i makem ples. Mi rid, edit, mo commit wetem disiplin blong wan gud kru, arrr.',
          'Trom wan bug, wan rod blong repo, o wan waed aedia long mi. Mi bae mi planda docs mo kambak wetem kodo we i wok.'
        ]
      },
      shakespeare: {
        headlines: [
          'Plis, wanem wok yu karem?',
          'Harem! OpenAmer i stap rere',
          'Wanem nius i kam long repository blong yu?',
          'Stesen i rere, kosa i bling',
          'Tok, mo mi bae mi aks'
        ],
        bodies: [
          'Tok long bug blong yu, file blong yu, test blong yu we i mekem yu taed, mo mi bae mi fiksim wetem han blong wan man we i save, mo wan diff we i stret.',
          'Nemem kods we i mekem yu hevi. Mi bae mi ridim, mi bae mi jenisim, mo mi bae mi mekem wan patch we i klin mo i stret.',
          'Soem stack trace blong yu no dream blong yu. Mi bae mi wokbaot long ol file, ronem ol test, mo ripot long wan fasin we i klia.',
          'Toktok long wanem yu wantem, man no woman. Mi bae mi katem ol branch blong yu, mo mi bae mi sakem ol bug blong yu i go longwe.',
          'Wan lain blong wantem i naf. Mi ridim, mi editim, mi commitim - mo mi lekem history blong yu i stap klin.'
        ]
      },
      surfer: {
        headlines: [
          'Halo man, wanem wok i stap?',
          'Ol wev i luk klin, mi rere blong kod',
          'Mi stap hang long prompt',
          'Mi glad blong helpem yu, bro.',
          'Taed i antap, kosa i flas.'
        ],
        bodies: [
          'Putum wan fael, wan bug, wan strong stack trace - bae mi riddem i go. Diff i klin, test i grin, no foldaon.',
          'Pestim paet blong repo blong yu, no bug we i mekem yu tingting hevi. Bae mitufala pudol i go, fiksim, pudol i kamaot. Isi nomo.',
          'Talem mi wanem i stap: feature, refactor, hotfix. Bae mi ronem test, sendem patch i go, mo kipim i isi, brah.',
          'Big bug? Smol typo? Raetem fulwan? Poen nomo. Mi bae handlem kod; yu bae relaks wetem ol naes commit.',
          'Talem nem blong wok, mo bae mitufala go. Mi ridim, editem, testem, mo livim wan commit we i smud moa long wan dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Klas i stat.',
          'Wanem bae mitufala lanem tude?',
          'Mi rere blong soem yu step blong step.',
          'Kam wetem wan kwestin.',
          'Bae mitufala stat long ol basics.'
        ],
        bodies: [
          'Askem long eni fael, konsep, o eroa. Bae mi eksplenem from wanem, i no just fix, mo soem wan example we i wok.',
          'Pestim kods blong review, wan bug blong debug, o wan konsep blong eksplenem. Bae mi gidim yu step ba step.',
          'Serem problem ya. Bae mi brekem i go long ol pat, eksplenem wan wan, mo mekem yu save solvem nex wan yu wan.',
          'Bae yumitu ridim kods tugeta, faenem root cause, mo bildim wan mental model we yu save yusum moa long nex taem.',
          'Nemem topik ya o pestim snippet ya. Bae yu kasem eksplenesen, diagram long tok, mo ol praktis promt.'
        ]
      },
      technical: {
        headlines: [
          'Shell i maut. I wetem input.',
          'Lup blong agent i idle.',
          'I redi blong dispatch.',
          'Stdin i opan.',
          'Ol tul i inisialais finis.'
        ],
        bodies: [
          'Givim repo path, test we i felf, o stack trace. Ol tul: fs, git, exec, search, patch, http.',
          'Sendem wan promt blong triggerem ol tool call. I sapotem multi-fael edit, test run, git ops, mo web fetch.',
          'Putum tasik. Bae mi mekem plan, singaot tul, mo checkem aotput. Log i kam long saet; dif i kam bifo mi applyum.',
          'i akseptem natral lanwis o ol stret komand. Fasin we i save hapen: rid -> plan -> patch -> test -> ripot.',
          'filsistem, terminal, git, brausa, saerj. Tokbaot jenis; bae mi givim dif mo aotput blong test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu mi rere blong helpem yu!',
          'openamer-san i stap lesin',
          '*smol son blong kiibod*',
          'yumi fixim ol samting tugeta!',
          'mi stap wet long komand blong yu!'
        ],
        bodies: [
          'pasteem wan fil we i gat bug o wan gol~ bae mi ridim, mekem patch, mo testem, wetem ol smol paotprint long dif owo',
          'talem tasik long mi, nomata i smol olsem wanem~ mi promesem ol klin commit mo sof refactor, nyuu~',
          'dropum eror mesij blong yu ia! bae mi faenem man we i mekem rong, fixim, mo lefim wan hapi test suite bihaen long mi owo',
          'givim wan path blong repo o wan bug long mi, bae mi lukluk long hem uwu. grr long bad kods, kaen long yu~',
          'mi save ronem test, edit fael, mo open PR blong lukluk. talem nomo, fren uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Wanem nao yumi muv tuday?',
        'Wanem nao i stap long maen blong yu?',
        'Wanem nao OpenAmer i mas lukluk long hem?',
        'Wea nao yumi mas stat?',
        'Wanem nao i nidim atenshon?'
      ],
      bodies: [
        'Sendem wan bag, branch, plan, o wan smol aidea. Bae mi lukluk long repo mo mekem i kam wan step blong tekem akshon.',
        'Bringem kod, kuestion, o pat we yu stap stak. Bae mi rid gud bifo mi mekem eni jenis.',
        'Sendem tasca, pat we i no wok, o wan plan we i no finis. Bae mi helpem yu blong mekem i kam wan akshon.',
        'Bringem problem, gol, o fael. Bae mi lukluk first mo mekem nekis step i clear.',
        'Sendem ol infomeshon we yu gat. Bae mi helpem yu blong putum i go long wan plan o wan fiks.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod i on. Wanem nao yumi mas wok long hem?',
        'Wanem ${label} OpenAmer i nid blo luk?',
        '${label} mod i redi.',
        'Wanem ${label} OpenAmer i mas wok long hem?',
        'Weswe yumi mas stat?'
      ],
      bodies: [
        'Senem tas, fael, o wan raf idea. Bae mi yusum voes we yu bin setem mo bae mi kipim wok i stap long repo ya.',
        'Karem konteks o pat we i stap hang. Bae mi adapt long persenaliti we yu bin setem.',
        'Senem prablem, fael, o idea. Bae mi folem persenaliti we yu bin setem.',
        'Putum tas long hia. Bae mi kipim wok i stap long repo.',
        'Givim konteks long mi mo bae mi ansa long ${label} mod.'
      ]
    }
  }
})
