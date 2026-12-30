import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ht — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ht = defineLocale({
  keybinds: {
    set: 'Defini',
    categories: {
      composer: 'Konpozitè',
      profiles: 'Pwofil',
      session: 'Sesyon',
      navigation: 'Navigasyon',
      view: 'Afichaj'
    },
    actions: {
      'keybinds.openPanel': 'Louvri rakourci klavye',
      'nav.commandPalette': 'Louvri palèt kòmand',
      'nav.commandCenter': 'Louvri sant kòmand',
      'nav.settings': 'Louvri paramèt',
      'nav.profiles': 'Louvri pwofil',
      'nav.skills': 'Louvri konpetans',
      'nav.messaging': 'Louvri mesajri',
      'nav.artifacts': 'Louvri atifak',
      'nav.cron': 'Louvri travay pwograme',
      'nav.agents': 'Louvri ajan',
      'session.new': 'Nouvo sesyon',
      'session.newTab': 'Nouvo onglet sesyon',
      'session.newWindow': 'Nouvo fenèt',
      'session.next': 'Sesyon swivan',
      'session.prev': 'Sesyon presedan',
      'session.slot.1': 'Ale nan sesyon resan 1',
      'session.slot.2': 'Ale nan sesyon resan 2',
      'session.slot.3': 'Ale nan sesyon resan 3',
      'session.slot.4': 'Ale nan sesyon resan 4',
      'session.slot.5': 'Ale nan sesyon resan 5',
      'session.slot.6': 'Ale nan sesyon resan 6',
      'session.slot.7': 'Ale nan sesyon resan 7',
      'session.slot.8': 'Ale nan sesyon resan 8',
      'session.slot.9': 'Ale nan sesyon resan 9',
      'session.focusSearch': 'Chèche sesyon',
      'session.togglePin': 'Kloure / dekloure sesyon aktyèl',
      'workspace.newWorktree': 'Nouvo pyebwa travay',
      'composer.focus': 'Konsantre sou konpozitè',
      'composer.modelPicker': 'Louvri seleksyon modèl',
      'composer.voice': 'Kòmanse / sispann konvèsasyon vwa',
      'view.toggleSidebar': 'Afiche/maske bò-panel sesyon',
      'view.toggleRightSidebar': 'Afiche/maske navigatè fichye',
      'view.toggleReview': 'Afiche/maske panel revizyon',
      'view.showFiles': 'Montre navigatè fichye',
      'view.showTerminal': 'Baskile tèminal',
      'view.newTerminal': 'Nouvo tèminal',
      'view.nextTerminal': 'Tèminal annapre',
      'view.prevTerminal': 'Tèminal anvan',
      'view.closeTerminal': 'Fèmen tèminal',
      'view.terminalSelection': 'Voye seleksyon tèminal la nan konpozitè a',
      'view.closeTab': 'Fèmen onglè a',
      'view.reopenTab': 'Relouvri onglè ki fèmen an',
      'view.flipPanes': 'Chanje kote panèl bò a',
      'appearance.toggleMode': 'Baskile klè / fonse',
      'profile.default': 'Pase sou pwofil pa defo',
      'profile.switch.1': 'Pase sou pwofil 1',
      'profile.switch.2': 'Pase sou pwofil 2',
      'profile.switch.3': 'Pase sou pwofil 3',
      'profile.switch.4': 'Pase sou pwofil 4',
      'profile.switch.5': 'Pase sou pwofil 5',
      'profile.switch.6': 'Pase sou pwofil 6',
      'profile.switch.7': 'Pase sou pwofil 7',
      'profile.switch.8': 'Pase sou pwofil 8',
      'profile.switch.9': 'Pase sou pwofil 9',
      'profile.switch.10': 'Pase sou pwofil 10',
      'profile.switch.11': 'Pase sou pwofil 11',
      'profile.switch.12': 'Pase sou pwofil 12',
      'profile.switch.13': 'Pase sou pwofil 13',
      'profile.switch.14': 'Pase sou pwofil 14',
      'profile.switch.15': 'Pase sou pwofil 15',
      'profile.switch.16': 'Pase sou pwofil 16',
      'profile.switch.17': 'Pase sou pwofil 17',
      'profile.switch.18': 'Pase sou pwofil 18',
      'profile.next': 'Pwofil annapre',
      'profile.prev': 'Pwofil anvan',
      'profile.toggleAll': 'Baskile vi tout pwofil yo',
      'profile.create': 'Kreye pwofil',
      'composer.send': 'Voye mesaj',
      'composer.newline': 'Mete yon nouvo liy',
      'composer.steer': 'Dirije kou k ap kouri a',
      'composer.queue': 'Mete mesaj nan keu',
      'composer.sendQueued': 'Voye pwochen kou nan keu a',
      'composer.mention': 'Referans fichye, dosye, URL',
      'composer.slash': 'Palèt kòmand ak slash',
      'composer.help': 'Aide vite',
      'composer.history': 'Kikl popover / istwar',
      'composer.cancel': 'Fermer popover · annul renn'
    },
    title: 'Rakouci klavye',
    search: 'Chèche rakouci…',
    rebind: 'Reliye',
    reset: 'Reyinisyalize pa defo',
    resetAll: 'Reyinisyalize tout',
    pressKey: 'Peze yon touch…',
    subtitle: open => `Klike sou yon rakousi pou rebaile li · ${open} louvri panèl sa a ankò.`,
    conflictWith: label => `Baile tou ak “${label}”`
  },
  common: {
    apply: 'Aplike',
    back: 'Retounen',
    save: 'Sove',
    saving: 'Ap sove…',
    cancel: 'Anile',
    change: 'Chanje',
    choose: 'Chwazi',
    clear: 'Efase',
    close: 'Fèmen',
    collapse: 'Redui',
    confirm: 'Konfime',
    connect: 'Konekte',
    connecting: 'Ap konekte',
    continue: 'Kontinye',
    copied: 'Kopye',
    copy: 'Kopye',
    copyFailed: 'Kopye echwe',
    delete: 'Efase',
    docs: 'Dokimantasyon',
    done: 'Fini',
    error: 'Erè',
    expand: 'Elaji',
    failed: 'Echwe',
    formatJson: 'Fòmate JSON',
    free: 'Gratis',
    loading: 'Ap chaje…',
    notSet: 'Pa defini',
    refresh: 'Rafrechi',
    remove: 'Retire',
    replace: 'Ranplase',
    retry: 'Eseye ankò',
    run: 'Lanse',
    send: 'Voye',
    set: 'Defini',
    skip: 'Sote',
    update: 'Mete ajou',
    on: 'Sou',
    off: 'Koupe',
    tryHint: term => `Eseye “${term}”`
  },
  fileMenu: {
    revealFinder: 'Montre nan Finder',
    revealExplorer: 'Montre nan Exploratè Fichye',
    revealFileManager: 'Louvri dosye ki genyen l',
    revealInSidebar: 'Montre nan arbr dosye',
    copyPath: 'Kopye chemen',
    copyRelativePath: 'Kopye chemen relatif',
    rename: 'Chanje non…',
    delete: 'Efase',
    renameTitle: 'Chanje non',
    renameLabel: 'Nouvo non',
    deleteBody: 'Li pral deplase nan Poubèl la — ou ka retabli l depi la.',
    pathCopied: 'Chemen kopye',
    deleteTitle: name => `Efase ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop prè',
    steps: {
      connectingGateway: 'Ap konekte ak pòtay desktop an dirèk',
      loadingSettings: 'Ap chaje paramèt OpenAmer',
      loadingSessions: 'Ap chaje sesyon resan',
      startingDesktopConnection: 'Ap kòmanse koneksyon desktop',
      startingOpenAmerDesktop: 'Ap kòmanse OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Pwosesis background OpenAmer te sòti.',
      backgroundExitedDuringStartup: 'Pwosesis background OpenAmer te sòti pandan demaraj.',
      backendStopped: 'Backend kanpe',
      desktopBootFailed: 'Demaraj desktop echwe',
      gatewayConnectionLost: 'Koneksyon ak pòtay la pèdi',
      gatewaySignInRequired: 'Idantifikasyon sou pòtay obligatwa',
      ipcBridgeUnavailable: 'Pont IPC desktop pa disponib.'
    },
    failure: {
      title: 'OpenAmer pa t kapab kòmanse',
      description:
        'Pòtay background lan pa t demare. Eseye youn nan etap rekiperasyon ki anba yo. Anyen isit la pa efase konvèsasyon ou ni paramèt ou.',
      remoteTitle: 'Idantifikasyon sou pòtay aleka obligatwa',
      remoteDescription:
        'Sesyon pòtay aleka ou a ekspire. Konekte ankò pou rekonekte. Anyen isit la pa efase konvèsasyon ou ni paramèt ou.',
      retry: 'Eseye ankò',
      repairInstall: 'Repare enstalasyon',
      useLocalGateway: 'Sèvi ak pòtay lokal',
      gatewaySettings: 'Paramèt pòtay',
      back: 'Retounen',
      openLogs: 'Louvri jounal',
      repairHint: 'Reparasyon relanse enstalatè a e li ka pran kèk minit sou yon machin nèf.',
      signOutAndSignIn: 'Dekonekte & konekte',
      remoteFailureHint: 'Tcheke URL pòtay la ak koneksyon anba Paramèt pòtay, oswa pase sou pòtay lokal la.',
      hideRecentLogs: 'Kache jounal resan',
      showRecentLogs: 'Montre jounal resan',
      signedInTitle: 'Konekte',
      signedInMessage: 'Ap rekonekte ak pòtay aleka a…',
      signInIncompleteTitle: 'Koneksyon pa fini',
      signInIncompleteMessage: 'Fenèt koneksyon an fèmen anvan otantifikasyon fini.',
      signInFailed: 'Koneksyon echwe',
      signInToRemoteGateway: 'Konekte ak pòtay aleka',
      identityProvider: 'founisè idantite w',
      remoteSignInHint: signInLabel =>
        `Dekonekte sesyon navigatè distan ki anrejistre a, epi louvri ${signInLabel}. Sèvi ak pasrèl lokal la pou chanje pou backend ki enkli a.`,
      signInWithProvider: provider => `Konekte ak ${provider}`
    },
    desktopBootFailedWithMessage: message => `Demanajman boot echwe: ${message}`
  },
  notifications: {
    region: 'Notifikasyon',
    hide: 'Kache',
    show: 'Montre',
    clearAll: 'Efase tout',
    dismiss: 'Fèmen notifikasyon',
    details: 'Detay',
    copyDetail: 'Kopye detay',
    copyDetailFailed: 'Pa t kapab kopye detay notifikasyon an',
    backendOutOfDateTitle: 'Backend pa ajou',
    backendOutOfDateMessage:
      'Backend OpenAmer ou a pi ansyen pase vèsyon desktop sa a epi li ka pa mache kòrèkteman. Mete l ajou pou aliyen yo.',
    installMethodUnsupportedTitle: 'Metòd enstalasyon pa sipòte',
    updateOpenAmer: 'Mete OpenAmer ajou',
    updateReadyTitle: 'Mizajou prè',
    seeWhatsNew: 'Gade sa ki nouvo',
    errors: {
      elevenLabsNeedsKey: 'STT ElevenLabs bezwen ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rejte kle API a (401).',
      gatewayAuthFailed: 'Otantifikasyon pòtay la echwe — tcheke API_SERVER_KEY ou.',
      methodNotAllowed:
        'Backend desktop la rejte demann sa a (405 Method Not Allowed). Eseye rekòmanse OpenAmer Desktop.',
      microphonePermission: 'Pèmisyon mikwofòn refize.',
      openaiRejectedApiKey: 'OpenAI rejte kle API a.',
      openaiTtsNeedsKey: 'TTS OpenAI bezwen VOICE_TOOLS_OPENAI_KEY oswa OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rejte kle API a (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Konfigire transkripsyon lapawòl pou itilize mòd vwa.',
      couldNotStartSession: 'Pa t kapab kòmanse sesyon vwa',
      microphoneAccessDenied: 'Aksè mikwofòn refize.',
      microphoneConstraintsUnsupported: 'Kontrent mikwofòn pa sipòte pa aparèy sa a.',
      microphoneFailed: 'Mikwofòn echwe',
      microphoneInUse: 'Yon lòt aplikasyon ap deja itilize mikwofòn nan.',
      microphonePermissionDenied: 'Pèmisyon mikwofòn refize.',
      microphoneStartFailed: 'Pa t kapab kòmanse anrejistreman mikwofòn.',
      microphoneUnsupported: 'Runtime sa a pa sipòte anrejistreman mikwofòn.',
      noMicrophone: 'Pa jwenn okenn mikwofòn.',
      noSpeechDetected: 'Pa detekte lapawòl',
      playbackFailed: 'Lekti vwa echwe',
      recordingFailed: 'Anrejistreman vwa echwe',
      transcriptionFailed: 'Transkripsyon vwa echwe',
      transcriptionUnavailable: 'Transkripsyon vwa poko disponib.',
      tryRecordingAgain: 'Eseye anrejistreman ankò.',
      unavailable: 'Vwa pa disponib'
    },
    native: {
      approvalTitle: 'Apwobasyon nesesè',
      approveAction: 'Apwouve',
      rejectAction: 'Rejte',
      inputTitle: 'Antre nesesè',
      inputBody: 'OpenAmer ap tann repons ou.',
      turnDoneTitle: 'OpenAmer fini',
      turnDoneBody: 'Repons lan prè.',
      turnErrorTitle: 'Tou a echwe',
      backgroundDoneTitle: 'Tach an aryè-plan fini',
      backgroundFailedTitle: 'Tach an aryè-plan echwe',
      creditsTitle: 'Kredi'
    },
    more: count => `${count} anplis ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nouvo chanjman${count === 1 ? '' : 's'} disponib.`
  },
  billingBlock: {
    titleOpenamer: 'Pa gen kredi OpenAmer',
    fallbackMessage: 'Kont ou pa gen kredi. Ajoute kredi pou kontinye.',
    openBilling: 'Ouvri faktirasyon',
    addCredits: 'Ajoute kredi',
    dismiss: 'Fèmen',
    titleProvider: provider => `Kredi fini — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Kache bò-panèl',
    showSidebar: 'Montre bò-panèl',
    search: 'Chèche',
    searchTitle: 'Chèche sesyon, vi, ak aksyon',
    swapSidebarSides: 'Chanje kote bò-panèl yo',
    swapSidebarSidesTitle: 'Chanje kote sesyon yo ak navigatè fichye yo',
    hideRightSidebar: 'Kache bò-panèl dwa',
    showRightSidebar: 'Montre bò-panèl dwa',
    muteHaptics: 'Silansye haptik',
    unmuteHaptics: 'Aktive haptik',
    openSettings: 'Ouvri paramèt',
    openStarmap: 'Ouvri graf memwa',
    openKeybinds: 'Rakouci klavye',
    layoutEditor: 'Editè dispozisyon',
    layoutEditorTitle: 'Editè dispozisyon — ⌘-klik reyinisyalize dispozisyon an',
    minimize: 'Redui',
    maximize: 'Agrandi',
    closeWindow: 'Fèmen'
  },
  settings: {
    appearance: {
      pet: {
        intro:
          'Adopte yon maskot petdex anime ki flote sou aplikasyon an epi ki reaji a sa OpenAmer ap fè — li kouri pandan zouti yo ap egzekite, li fete lè sa reyisi, epi li boude lè gen erè.',
        restartHint:
          'Bèt kay yo bezwen yon rekòmanse rapid — aplikasyon an te kòmanse anvan yo te ajoute fonksyon sa a. Sòti epi relouvri OpenAmer, epi tounen isit.',
        on: 'Aktive',
        off: 'Dezaktive',
        scaleTitle: 'Gwosè',
        scaleDesc: 'Chanje gwosè maskot ki flote a. Sa aplike toupatou touswit.',
        roamTitle: 'Flannen',
        roamDesc: 'Kite bèt kay la flannen nan fenèt la poukont li lè li pa aktif.',
        chooseTitle: 'Chwazi yon bèt kay',
        chooseDesc: 'Chwazi youn enstale li (si sa nesesè) epi fè li aktif.',
        searchPlaceholder: 'Chèche bèt kay…',
        unreachable: 'Nou pa t ka rive jwenn galri petdex la. Verifye koneksyon w epi relouvri paj sa a.',
        installedTag: 'enstale',
        generatedTag: 'Jenere',
        deleteBody: 'Sa efase bèt kay la nèt — li pa ka reenstale.',
        deleteConfirm: 'Efase',
        renameTitle: 'Chanje non bèt kay',
        renamePlaceholder: 'Non bèt kay ou',
        renameSave: 'Sove',
        noneAvailable: 'Pa gen bèt kay ki disponib pou aktive kounye a.',
        turnOnFailed: 'Pa t ka aktive bèt kay la.',
        turnOffFailed: 'Pa t ka dezaktive bèt kay la.',
        title: 'Animèl',
        noMatch: query => `Pa gen bèt ki koresponn ak "${query}".`,
        countCapped: (cap, total) => `Ap montre ${cap} sou ${total} — tape pou redui l.`,
        count: n => `${n} bèt kay${n === 1 ? '' : 's'}.`,
        uninstall: name => `Dezenstale ${name}`,
        delete: name => `Efase ${name}`,
        deleteTitle: name => `Efase ${name}?`,
        rename: name => `Renome ${name}`,
        exportPet: name => `Ekspòte ${name}`,
        adoptFailed: slug => `Pa t kapab adopte ${slug}`,
        uninstallFailed: slug => `Pa t kapab dezenstale ${slug}`,
        renameFailed: slug => `Pa t kapab renome ${slug}`,
        exportFailed: slug => `Pa t kapab ekspòte ${slug}`
      },
      title: 'Asirans',
      intro: 'Se prèfèras desktop-only afichaj. Mode kontrôle lumiyè; tema kontrôle palèt aksen ak styling chak chat.',
      colorMode: 'Mode Kolor',
      colorModeDesc: 'Chwazi yon mode fixe osè ou let OpenAmer sèvi paramèt sistèm ou.',
      toolViewTitle: "Afichaj Appèl d'outil",
      toolViewDesc: "Prod kache charge utile d'outil brut; Teknikal afiche plen entree/sortie.",
      uiScaleTitle: 'Escala UI',
      translucencyTitle: 'Translénsen fènêt',
      translucencyDesc: 'Vizite yon tout yon fènêt dezèktop ou. Sistèm macOS ak Windows only.',
      backdropTitle: 'Fond dosal chat',
      backdropDesc: 'Image statyè fènèt deryè konversasyon.',
      embedsTitle: 'Entènèt anlè',
      embedsDesc:
        'Aperitifs riches charge soti sitès tierti (YouTube, X, …). Ask afiche yon plaseholder jiska w alowChaque yon; Chakwa load automatikman; Of gard lien plain.',
      embedsAsk: 'Demand',
      embedsAlways: 'Toujours',
      embedsOff: 'Of',
      product: 'Produit',
      productDesc: "Aktivite d'outil pou moun avèk résumès konciz.",
      technical: 'Teknik',
      technicalDesc: "Inkluye raw args/results d'outil ak detalye nivè low.",
      themeTitle: 'Tèm',
      themeDesc: 'Palèt dyske seul. Mode selekton ap aplike sou.',
      installTitle: 'Instal sòti VS Code',
      installDesc:
        "Coll yon id d'extension Marketplace (e.g. dracula-theme.theme-dracula) pou konvèti tem kolòr li ak palèt dyske.",
      installButton: 'Instal',
      installing: 'Installant…',
      installError: 'Pa kapab instal tem ki.',
      removeTheme: 'Enlevè tem',
      importedBadge: 'Importé',
      uiScaleDesc: (percent: number) =>
        `Chanje gwosè tèks ak kontwòl nan tout aplikasyon an. Cmd/Ctrl ak +, - ak 0 mache tou. Aktyèl: ${percent}%.`,
      embedsReset: (count: number) => `Reyajiste ${count} otorize ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Anrejistre pou pwofil ${profile} la — chak pwofil kenbe tèm pa li.`,
      installPlaceholder: 'editè.ekstansyon',
      installed: name => `Enstale “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Vèt nion sou nwa — tèminal matris',
        ember: 'Woul kouzon ak bronz — atmosfè forge',
        midnight: 'Ble-violet fonse ak aksan frèt',
        mono: 'Grayscale pwòp — minimal e konsantre',
        openamer: 'Neutre vè ak aksan ble OpenAmer',
        'openamer-2026': 'Gri net, aksyon prèske nwa, konpozitè an fòm pil — estanda 2026 la',
        slate: 'Ble adwaz fre — tèm devlopè konsantre',
        'openamer-2027': 'Kanva papye an kouch, nwa obsidyen, yon sèl siyal ble — estanda 2027 la'
      },
      themeSearchPlaceholder: 'Chèche nan tèm ou yo oswa nan VS Code Marketplace…',
      themeMarketplaceTag: 'Soti nan VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Vèsyon pa disponib',
      updates: 'Mizajou',
      checkNow: 'Tcheke kounye a',
      checking: 'Ap tcheke…',
      seeWhatsNew: 'Gade sa ki nouvo',
      updateNow: 'Mete ajou kounye a',
      releaseNotes: 'Nòt vèsyon',
      onLatest: 'Ou sou dènye vèsyon an.',
      installing: 'Yon mizajou ap enstale kounye a.',
      cantUpdate: 'Bild sa a pa ka mete tèt li ajou depi andedan aplikasyon an.',
      cantReach: 'Nou pa t ka rive jwenn sèvè mizajou a.',
      tapCheck: 'Tape "Tcheke kounye a" pou chèche mizajou.',
      justNowSuffix: '· kounye a',
      automaticUpdates: 'Mizajou otomatik',
      automaticUpdatesDesc: 'OpenAmer tcheke mizajou otomatikman an aryè plan epi fè w konnen lè youn pare.',
      never: 'pa janm',
      justNow: 'kounye a',
      heading: 'OpenAmer Deskòp',
      version: value => `Vèsyon ${value}`,
      updateReady: count => `Yon nouvo mizajou pare (${count} chanjman${count === 1 ? '' : 's'} enkli).`,
      lastChecked: age => `Dènye tcheke ${age}`,
      branchCommit: (branch, commit) => `Branch ${branch} · Anrejistreman ${commit}`,
      minAgo: count => `Sa gen ${count} minit`,
      hoursAgo: count => `Sa gen ${count} èdtan`,
      daysAgo: count => `Sa gen ${count} jou`
    },
    gateway: {
      sshHostPickTitle: 'Òt',
      sshHostPickDesc: 'Yon alias Òt soti nan ~/.ssh/config, oswa Pèsonalize pou antre youn.',
      sshHostCustom: 'Pèsonalize (antre manyèlman)…',
      sshUserTitle: 'Itilizatè',
      sshUserDesc: 'Vid = ~/.ssh/config oswa itilizatè aktyèl ou.',
      sshUserPlaceholder: 'soti nan ~/.ssh/config',
      sshPortTitle: 'Pò',
      sshPortDesc: 'Vid = 22 oswa pò ~/.ssh/config la.',
      sshKeyTitle: 'Fichye idantite',
      sshKeyDesc: 'Chemen kle prive. Vid = ssh-agent oswa ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Chemen OpenAmer (opsyonèl)',
      sshOpenAmerPathDesc: 'Chemen konplè pou binè openamer aleka a. Vid = deteksyon otomatik.',
      sshOpenAmerPathPlaceholder: 'deteksyon otomatik',
      sshTestConnection: 'Teste SSH',
      sshConnect: 'Konekte',
      sshButtonsHint: 'Sove aplikab nan pwochen lansman. Konekte rekonekte kounye a.',
      sshIncompleteHost: 'Antre yon òt SSH anvan ou konekte.',
      sshErrUnreachable: 'Pa t kapab rive jwenn òt sa a atravè SSH. Tcheke òt la, pò a, ak rezo ou.',
      sshErrAuth:
        'Otantifikasyon SSH echwe. Chaje kle ou nan ssh-agent la (ssh-add) oswa mete yon IdentityFile nan ~/.ssh/config — OpenAmer egzekite ssh san entèaksyon.',
      sshErrHostKey:
        'Kle òt la CHANJE depi dènye fwa ou konekte. Verifye si sa te atann, epi kouri ssh-keygen -R <host> epi rekonekte.',
      sshErrNotInstalled:
        'OpenAmer pa enstale sou òt aleka a. Enstale li la (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oswa mete chemen OpenAmer.',
      sshErrPlatform: 'Platfòm aleka pa sipòte. Mòd SSH OpenAmer Desktop sipòte òt aleka Linux, macOS, ak Windows.',
      sshErrTimeout: 'Koneksyon SSH pran twòp tan. Òt la ka pa rive jwenn oswa li nan dòmi.',
      sshErrUpdateRequired: 'Mete OpenAmer ajou sou òt aleka a anvan ou konekte ak SSH Desktop.',
      sshErrUnknown: 'Koneksyon SSH echwe.',
      allProfiles: 'Tout profil',
      defaultConnection: 'Konneksyon par dèfòt pou chak profil ki pa gen override a.',
      envOverrideTitle: 'Variablès envirònman kontrôle sesyon bòò dezòf.',
      envOverrideDesc:
        'Supprime OPENAMER_DESKTOP_REMOTE_URL ak OPENAMER_DESKTOP_REMOTE_TOKEN pou utilise paramètre sauvè anbas.',
      modeTitle: 'Mode konneksyon',
      localTitle: 'Gateway lokal',
      localDesc: 'Etebri backend OpenAmer priye sou localhost. Dèfòt ak marche hors ligne.',
      inheritTitle: 'Utilize gateway par dèfòt',
      inheritDesc: 'Retire override pou profil ak konneksyon par dèfòt.',
      remoteTitle: 'Gateway distan',
      remoteDesc: 'Konnekte yon shell dezòf ki a ki a backend OpenAmer distan.',
      remoteAuthHint:
        "Gwayeway hosted utilise OAuth ou nom d'utilisè ak mot de passe; self-hosted ka utilise token sesyon.",
      cloudDesc: "Entèn yon fwa nan OpenAmer Cloud ak piwo agent sou compte a — pa d'URL ki pastè.",
      cloudSignIn: 'Entèn nan OpenAmer Cloud',
      cloudSignedIn: 'Ou te entèn nan OpenAmer Cloud',
      cloudNeedsSignIn: 'Entèn nan OpenAmer Cloud pou decouvri agent sou compte a.',
      cloudSignedInDesc: 'Ou te entèn nan OpenAmer Cloud. Chwazi yon agent anba; sesyon rafraîchi automatiquement.',
      cloudAgentsTitle: 'Agent ou',
      loading: 'Chargement paramèt gwatewè...',
      unavailableTitle: 'Paramèt gwatewè non disponible.',
      unavailableDesc: 'Pont IPC ordinateur pa expose paramèt gwatewè.',
      title: 'Koneksyon gwatewè',
      envOverride: 'Environman ovè',
      intro:
        'OpenAmer Desktop starte yon gwatewè lokal li par default. E yon gwatewè distan ou vle ki aplikasyon sa kontrôle yon OpenAmer backend déja en cours sou machine alò oswa deryè yon proxy fè. Chwazi yon profil anba pou bay li yon hôte distan li an.',
      appliesTo: 'Ap li',
      cloudOrgPickerTitle: 'Chwazi organisasyon',
      cloudOrgSelect: 'Chwazi',
      cloudOrgChange: 'Chanje organisasyon',
      cloudLoadingAgents: 'Chargement yon agens…',
      cloudNoAgents: {
        before: 'Pa gen agens sou yon kay akònt. Kreye yon organisaison',
        linkText: 'OpenAmer portèl',
        after: ', rafraîchir.'
      },
      cloudRefresh: 'Rafraîchir',
      cloudConnect: 'Konekt',
      cloudConnecting: 'Konektan…',
      cloudDiscoverFailed: 'Pa ka chargé yon OpenAmer Cloud agens',
      cloudConnectFailed: 'Pa ka konekte agen sa',
      cloudSignInFailed: 'OpenAmer Cloud koneksyon raté',
      cloudSignedOutTitle: "Deconnecté d'OpenAmer Cloud",
      cloudSignedOutMessage: 'Effacé sesyon OpenAmer Cloud',
      cloudConnectedTitle: 'Konekté',
      cloudConnectedPill: 'Konekté',
      cloudAgentProvisioning: 'Provisionnaje…',
      remoteUrlTitle: 'URL distan',
      remoteUrlDesc: 'Baz URL pou yon dashbord distan. Präfiks chemiz ap aporte, pou eksampl /openamer.',
      applyFailed: 'Pa kapab aplike anviwònman pòtay la',
      saveFailed: 'Pa kapab sove anviwònman pòtay la',
      sshTitle: 'Konekte via SSH',
      sshDesc:
        'OpenAmer lanse sou distans via SSH epi tunelize nan aplikasyon sa a — pa gen anyen pou kòmanse oswa ekspoze tèt ou. Bezwen aksè SSH ki fonksyone sou kle pou òtè a.',
      sshTrustHint: 'Premye kle òtè a ki prezante a fè konfyans e li ankre; chanjman pita yo fèmen.',
      sshHostTitle: 'Òtè',
      sshHostDesc: 'user@host, oswa yon alias òtè soti nan ~/.ssh/config.',
      sshHostPick: 'Chwazi yon òtè…',
      profileConnection: profile =>
        `Koneksyon an itilize sèlman lè “${profile}” se pwofil aktif la. Chwazi Sèvi ak pasrèl defo a pou retire override sa a.`,
      cloudTitle: 'OpenAmer Nenep',
      cloudSignInTitle: 'OpenAmer Nenep',
      cloudOrgRole: role => `Wòl: ${role}`,
      cloudConnectedTo: name => `Konekte ak ${name}.`,
      cloudStatusLabel: status => `Estati: ${status}`,
      probing: 'Ap tcheke kijan sa gateway a afime…',
      probeError:
        'Pa mwen te ka rive ak sa gateway la ankò. Tcheke URL la — metòd nauth la ap apeprèkliye lè li reponn.',
      signedIn: 'Ou vo konekte',
      signIn: 'Konekte',
      signOut: 'Panse',
      signInWith: provider => `Konekte ak ${provider}`,
      authTitle: 'Afninite',
      authSignedInPassword:
        'Sa gateway la itilize yon itilizatè ak modè. Ou vo konekte; sesyon an ap rejwaje automatikman.',
      authSignedInOauth: 'Sa gateway la itilize OAuth. Ou vo konekte; sesyon an ap rejwaje automatikman.',
      authNeedsPassword: 'Sa gateway la itilize yon itilizatè ak modè. Konekte pou otorize app sa a.',
      authNeedsOauth: provider =>
        `Pasrèl sa a sèvi ak OAuth. Konekte ak ${provider} pou otorize aplikasyon desktop sa a.`,
      tokenTitle: 'Jeton sesyon',
      tokenDesc:
        'Jeton sesyon dashboard la itilize pou aksè REST ak WebSocket. Kite banyon an san pou kenbe jeton ki ou peye.',
      existingToken: value => `Token ki egziste ${value}`,
      savedToken: 'Enpeye',
      pasteSessionToken: 'Bije jeton sesyon',
      testRemote: 'Tcheke elwaye',
      saveForRestart: 'Anpeye pou pwochen redemaj',
      saveAndReconnect: 'Anpeye ak rekonekte',
      diagnostics: 'Diyagnòstik',
      diagnosticsDesc: 'Montre `desktop.log` nan manèj fayè ou — itil lè sa gateway la fèk kòmanse.',
      openLogs: 'Louvri jounal',
      incompleteTitle: 'Gwatway laj pa konplè',
      incompleteSignIn: 'Antre yon URL laj epi soumèt anvan w wèchwazi nan gwatway laj.',
      incompleteToken: 'Antre yon URL laj epi jwenn token session anvan w wèchwazi nan gwatway laj.',
      incompleteSignInTest: 'Antre yon URL laj epi soumèt anvan tès.',
      incompleteTokenTest: 'Antre yon URL laj epi jwenn token session anvan tès.',
      enterUrlFirst: 'Antre yon URL laj premye.',
      restartingTitle: 'Redemarre konekshon gwatway la.',
      savedTitle: 'Enpòtasyon gwatway la.',
      restartingMessage: 'OpenAmer Desktop ap rekoneksyon ak enfòmasyon ki te kenbe — kay la rete louvri.',
      savedMessage: 'Kenbe pou pwochen re-etann.',
      connectedTo: (baseUrl, version) => `Konekte ak ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gwatway laj jwenn kapasite.',
      signedOutTitle: 'Soti nan pousyè.',
      signedOutMessage: 'Effeje session gwatway laj la.',
      failedLoad: 'Enpòtasyon gwatway la pa t kapab louvri.',
      signInFailed: 'Soumèt pa t reyini.',
      signOutFailed: 'Soti nan pousyè pa t reyini.',
      testFailed: 'Tès gwatway laj la pa t reyini.',
      sshReachable: (host, platform) => `Kapasite kontakte: ${host} (${platform}) — OpenAmer jwenn`
    },
    keys: {
      loading: 'Ap chaje kle API ak idantifyan...',
      failedLoad: 'Chajman kle API echwe',
      empty: 'Pa gen anyen konfigire nan kategori sa a ankò.'
    },
    mcp: {
      loading: 'Ap chaje sèvè MCP...',
      failedLoad: 'Chajman konfig MCP echwe',
      nameRequiredTitle: 'Non obligatwa',
      nameRequiredMessage: 'Bay sèvè MCP sa a yon kle konfig.',
      objectRequired: 'Konfig sèvè a dwe yon objè JSON',
      invalidJson: 'JSON MCP pa valab',
      saveFailed: 'Sove echwe',
      removeFailed: 'Retire echwe',
      gatewayUnavailableTitle: 'Getwè pa disponib',
      gatewayUnavailableMessage: 'Rekonekte getwè a anvan ou rechaje MCP.',
      reloadedTitle: 'Zouti MCP rechaje',
      reloadedMessage: 'Nouvo eskèm zouti aplikab nan nouvo tou.',
      noOutput: 'Pa gen output ankò.',
      tabServers: 'Sèvi',
      tabCatalog: 'Katalòg',
      catalogLoading: 'Chèch katalòj MCP...',
      catalogLoadFailed: 'Katalòj MCP pa chwazi',
      catalogEmpty: 'Pa gen entènè katalòg disponib.',
      catalogInstalled: 'Instalé',
      catalogEnabled: 'Enblè',
      catalogNeedsInstall: 'Bezwen bati',
      catalogInstall: 'Instal',
      catalogInstalling: 'Instalman...',
      catalogEnvRequired: "Rempli valè reqèsman an avant d'instal.",
      statusConnecting: 'Konnektan…',
      statusNeedsAuth: 'Bezwen autentifikasyon',
      statusError: 'Erè',
      statusOff: 'Fò',
      allServers: 'Tout sèvi',
      authenticatedTitle: 'Autentifiké',
      waitingForBrowser: 'Atè pou navigatè…',
      authenticate: 'Autentifik',
      unsavedConnect: 'Non sauvè — sav mcp.json pou konekté.',
      reloadFailed: 'Rechaje MCP echwe',
      savedTitle: 'Sèvè MCP sove',
      newServer: 'Nouvo sèvè',
      reload: 'Rechaje MCP',
      reloading: 'Rechaje…',
      emptyTitle: 'Pa gen sèvè MCP',
      emptyDesc: 'Ajoute yon sèvè stdio oswa HTTP pou ekspoze zouti MCP.',
      disabled: 'dezaktye',
      editServer: 'Modifye sèvè',
      name: 'Non',
      serverJson: 'JSON sèvè',
      remove: 'Retire',
      saveServer: 'Sove sèvè',
      test: 'Teste koneksyon',
      testing: 'Tès…',
      testFailed: 'Koneksyon echwe',
      savedMessage: name => `${name} aplike apre rechajman MCP.`,
      testOk: count => `Konekte — ${count} zouti${count === 1 ? '' : 's'} disponib`,
      enableServer: name => `Aktive ${name}`,
      disableServer: name => `Dezaktive ${name}`,
      serverEnabled: name => `${name} aktive — aplike pou nouvo sesyon yo.`,
      serverDisabled: name => `${name} dezaktive — aplike pou nouvo sesyon yo.`,
      toggleFailed: name => `Echwe pou chanje ${name}`,
      catalogInstallStarted: name => `Ap enstale ${name}... aplikab pou nouvo sesyon yo lè li fini.`,
      catalogInstallFailed: name => `Echwe pou enstale ${name}`,
      catalogEnvPrompt: name => `${name} mande enfòmasyon koneksyon`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktive`,
      authenticatedMessage: (server, count) => `${server}: ${count} zouti`,
      enableTool: tool => `Aktive ${tool}`,
      disableTool: tool => `Dezaktive ${tool}`
    },
    toolsets: {
      noProviderOptions: 'Zouti sa a pa gen opsyon founisè — aktive li epi li fonksyone ak konfigirasyon ou kounye a.',
      noProviders: 'Pa gen founisè ki disponib pou zouti sa a kounye a.',
      ready: 'Prè',
      needsSignIn: 'Bezwen koneksyon',
      needsSetup: 'Bezwen konfigirasyon',
      openamerIncluded: 'Inkli nan yon abònman OpenAmer — konekte nan OpenAmer Portal pou aktive.',
      openamerAuthNeededTitle: 'Konekte nan OpenAmer Portal',
      openamerAuthSignIn: 'Konekte',
      openamerAuthDoneTitle: 'OpenAmer Portal konekte',
      openamerAuthDoneMessage: 'Backend abònman ou yo aktif kounye a.',
      openamerAuthFailed: 'Koneksyon OpenAmer Portal pa fini',
      noApiKeyRequired: 'Pa bezwen kle API.',
      postSetupInstalledHint: 'Enstale. Relanse konfigirasyon sèlman si yon bagay kase.',
      postSetupRun: 'Lanse konfigirasyon',
      postSetupRerun: 'Relanse konfigirasyon',
      postSetupInstalled: 'Enstale',
      postSetupRunning: 'Ap enstale…',
      postSetupStarting: 'Ap kòmanse…',
      postSetupCompleteTitle: 'Konfigirasyon fini',
      postSetupErrorTitle: 'Konfigirasyon fini ak erè',
      webCapabilityUnset: 'pa defini',
      webUseForSearch: 'Itilize pou rechèch',
      webUseForExtract: 'Itilize pou ekstrè',
      webUsedForSearch: 'Backend rechèch',
      webUsedForExtract: 'Backend ekstrè',
      loadingModels: 'Ap chaje katalòg modèl...',
      modelSectionTitle: 'Modèl',
      modelInUse: 'Ap itilize',
      modelDefault: 'defo',
      modelInactiveHint: 'Chwazi backend sa a an premye pou chanje modèl li.',
      modelSelectedTitle: 'Modèl chwazi',
      terminalBackend: {
        sectionTitle: 'Backend egzekisyon',
        loading: 'Ap verifye backend egzekisyon…',
        failedLoad: 'Pa t kapab chaje backend tèminal yo',
        ready: 'Prè',
        needsSetup: 'Bezwen konfigirasyon',
        unavailable: 'Pa disponib',
        inUse: 'Ap itilize',
        selectedTitle: 'Backend chwazi',
        needsSetupHint: 'Ou ka chwazi backend sa a kounye a — kòmand yo ap echwe jiskaske konfigirasyon an fini.',
        selectedMessage: backend => `Kòmand tèminal yo pase pa ${backend} kounye a. Sa aplike pou nouvo sesyon yo.`,
        failedSelect: backend => `Pa t kapab chwazi ${backend}`
      },
      loadingConfig: 'Kou chaj',
      savedTitle: 'Kredansè sipoze',
      savedMessage: key => `${key} mete ajou.`,
      removedTitle: 'Kredansè retiré',
      removedMessage: key => `${key} retire.`,
      failedSave: key => `Echwe pou anrejistre ${key}`,
      failedRemove: key => `Echwe pou retire ${key}`,
      failedReveal: key => `Echwe pou revele ${key}`,
      removeConfirm: key => `Retire ${key} nan .env?`,
      set: 'Met',
      notSet: 'Pa met',
      selectedTitle: 'Founisè seleksyone',
      selectedMessage: provider => `${provider} aktif kounye a.`,
      failedSelect: provider => `Echwe pou seleksyone ${provider}`,
      failedLoad: 'Konfigyasyon kwas te fèli pou louvri',
      openamerAuthNeededMessage: provider =>
        `${provider} sove, men li pap aktive jiskaske ou konekte sou pòtay OpenAmer.`,
      postSetupHint: step =>
        `Backend sa a bezwen yon enstalasyon yon sèl fwa (${step}). Li kouri sou machin sa a — sa ka pran kèk minit.`,
      postSetupCompleteMessage: step => `${step} enstale.`,
      postSetupErrorMessage: step => `Tcheke log ${step} la.`,
      postSetupFailed: step => `Echwe pou kouri konfigirasyon ${step}`,
      webSearchActive: backend => `Chèche: ${backend}`,
      webExtractActive: backend => `Ekstraksyon: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} jere ${capability} entènèt kounye a.`,
      failedSelectCapability: provider => `Pa t kapab defini ${provider}`,
      modelCount: count => `Modèl ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} aplike pou nouvo sesyon yo.`,
      failedSelectModel: model => `Pa t kapab chwazi ${model}`
    },
    closeSettings: 'Fermè paramèt.',
    exportConfig: 'Eksport konf.',
    importConfig: 'Import konf.',
    resetToDefaults: 'Remèt la defòlt.',
    resetConfirm: 'Remèt tout paramèt la à defòlt OpenAmer?',
    exportFailed: 'Eksport a raté.',
    resetFailed: 'Remèt a raté.',
    nav: {
      providers: 'Fournizè.',
      providerAccounts: 'Kont.',
      providerApiKeys: 'Kè API.',
      providerCustomEndpoints: 'Endpoints Personalizè',
      gateway: 'Gaten',
      apiKeys: 'Outils & Clés',
      keybinds: 'Kòbòd Klavye',
      keysTools: 'Outils',
      keysSettings: 'Paramèt',
      archivedChats: 'Chats Arkive',
      about: 'Sou',
      billing: 'Faktür',
      notifications: 'Notifikasyon',
      plugins: 'Plugin',
      mcp: 'MCP',
      groups: {
        chat: 'Chat ak repons',
        connect: 'Aksè ak kle',
        behavior: 'Konpòtman',
        surface: 'Entèfas',
        system: 'Sistèm'
      },
      appearanceViews: {
        display: 'Afichaj',
        language: 'Lang',
        pet: 'Konpayon',
        theme: 'Tèm'
      },
      modelViews: {
        main: 'Modèl prensipal',
        fallback: 'Modèl sekou',
        auxiliary: 'Modèl oksilyè',
        subagents: 'Sou-ajan',
        moa: 'Melanj Ajan'
      }
    },
    plugins: {
      title: 'Plugin Desktop',
      blurb:
        'Extansyon UI chargè nan aplikasè sa a — bundle ak biltè oswa jete nan fòlder desktop-plugins (including ones OpenAmer ekri). Desabling nonchargè plugin live ak survive restart.',
      openFolder: 'Ouvri Fòlder Plugin',
      reveal: 'Montre nan Manèfè Fayil',
      enable: 'Active',
      disable: 'Desactive',
      failed: 'Echec',
      empty: 'An plugin desktop pa instale ankò.',
      kinds: {
        bundled: 'En paket',
        disk: 'An diske',
        runtime: 'Ran-tim'
      },
      rescan: 'Re-balay',
      count: n => `${n} enstale`,
      manage: 'Jere pligin ajan yo'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Aksès kredi estopé oswa restauré.',
          label: 'Alerte krediti'
        },
        approval: {
          label: 'Bezwen approbasyon',
          description: 'En komenn ap patenou pou ou approuvè oswa ou rejeèt.'
        },
        input: {
          label: 'Bezwen entènè',
          description: 'OpenAmer te demande yon mòn oswa li bezwen mot de passe ou secret.'
        },
        turnDone: {
          label: 'Répons prèt',
          description: 'En tour fini lè OpenAmer te an fond.'
        },
        turnError: {
          label: 'Tour fèk',
          description: 'En tour fini ak erè'
        },
        backgroundDone: {
          label: 'Tâch fond fini',
          description: 'En komenn terminal fond fini.'
        }
      },
      test: 'Veye yon notifikasyon test.',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasyon yo fèni.',
      testSent: 'Test envwiye. Si w pa voye anyen, kontrolisye permisyon notifikasyon OS w ak Focus/Do Not Disturb.',
      testUnsupported: 'Sèm sysèm an pa souten notifikasyon nativ.',
      completionSoundTitle: 'Son fini.',
      completionSoundDesc: 'Jwe lè yon tour ajen fini. Chwazi preset ak prèv li wè yè.',
      completionSoundPreview: 'Prèv',
      title: 'Notifikasyon',
      intro:
        'Notifikasyon nativ desktop, sèpare de notifikasyon an-ap. Yo se locale device — cha ordinatè garde sien paramètè.',
      enableAll: 'Aktiw notifikasyon',
      enableAllDesc: 'Switche maitre. Desann sa pou silans tout notifikasyon anba.',
      focusedHint: 'Alerte kompleti tire selèk lè OpenAmer an fond.'
    },
    sections: {
      model: 'Modèl',
      chat: 'Chati',
      appearance: 'Apirans',
      workspace: 'Espace travay',
      safety: 'Sèfeti',
      memory: 'Memwa & Kontèks',
      voice: 'Vwa',
      advanced: 'Avansé'
    },
    searchPlaceholder: {
      about: 'Deskripsyon OpenAmer Desktop',
      config: 'Rechèch paramètch...',
      gateway: 'Koneksyon gwateway...',
      keys: 'Rechèch klè API...',
      mcp: 'Rechèch server MCP...',
      sessions: 'Rechèch sesyon arkevat...'
    },
    modeOptions: {
      light: {
        label: 'Lum',
        description: 'Surfaces desktop lumiyè'
      },
      dark: {
        label: 'Fòn',
        description: 'Espace piti éblouissement'
      },
      system: {
        label: 'Sistèm',
        description: 'Sèvi asirans OS'
      }
    },
    config: {
      none: 'Pa anyen',
      noneParen: '(pa anyen)',
      builtinOnly: 'Seul bati',
      notSet: 'Non defini',
      commaSeparated: 'Valeurs sépare avèk koma',
      loading: 'Chargement OpenAmer konfiğirasyon...',
      emptyTitle: 'Rien pou configire',
      emptyDesc: 'Sèksyon sa a pa gen paramètreglable.',
      failedLoad: 'Paramètreglè a pa chaje.',
      autosaveFailed: 'Enregistman automatik a pa reussit.',
      imported: 'Konfiğirasyon importé.',
      invalidJson: 'Konfiğirasyon JSON invalide.',
      keepAwakeTitle: 'Gardi ordinatè alerte.',
      keepAwakeDesc: 'Empêche machine sa dòmi anpil oswa nwit. Ekran a toujou ka dim.'
    },
    credentials: {
      pasteKey: 'Kè paste.',
      optional: 'Optionèl.',
      enterValueFirst: 'Entree yon valè anvan ou.',
      couldNotSave: 'Pa te kapab sauvegarde kredansyal.',
      remove: 'Enlev',
      getKey: 'Kòb yon kè',
      saving: 'Sove',
      pasteLabelKey: label => `Kole kle ${label}`
    },
    envActions: {
      credentialActions: 'Actions kredansyal',
      manageInKeys: 'Gere nan Kè API',
      docs: 'Dokiman',
      hideValue: 'Kache valè',
      revealValue: 'Apare valè',
      replace: 'Remplase',
      set: 'Paramèt',
      clear: 'Efface',
      actionsFor: label => `Aksyon pou ${label}`
    },
    model: {
      loading: 'Chèch model an konfigye mete.',
      appliesDesc: 'Aplike pou sesyon nouvo. Ewe pikè model an kompozè pou change chat aktif.',
      provider: 'Fournizè',
      model: 'Modèl',
      applying: 'Ap applike.',
      defaultsLabel: 'Paramèt defòlt',
      reasoning: 'Rasonnman',
      reasoningOff: 'Kòf',
      defaultsFailed: 'Pa kapab sauvegarde paramèt defòlt.',
      auxiliaryTitle: 'Modèl auxiliair',
      resetAllToMain: 'Remèt tout pou modèl men',
      auxiliaryDesc: 'Tâche dòmi sou modèl men par defòlt. Attribwi modèl dèdie pou any taref pou override.',
      setToMain: 'Mèt pou men',
      change: 'Chanje',
      autoUseMain: 'auto · ewe modèl men',
      providerDefault: '(defòlt fònye)',
      fallbackAdd: 'Adwèf fallback',
      fallbackEmpty: "Pa gen modèl fallback — modèl defòlt utilise s'il kapab.",
      notInCatalog: 'Pa gen an sou list modèl fònye — kalèl kay fallback yon backup.',
      tasks: {
        vision: {
          label: 'Vizyon',
          hint: 'Analiz imaj'
        },
        web_extract: {
          label: 'Ekstrè entènèt',
          hint: 'Rezime paj'
        },
        compression: {
          label: 'Konpresyon',
          hint: 'Konpaksyon kontèks'
        },
        skills_hub: {
          label: 'Sant konpetans',
          hint: 'Rechèch konpetans'
        },
        approval: {
          label: 'Aprobasyon',
          hint: 'Aprobasyon otomatik entelijan'
        },
        mcp: {
          hint: 'Routage zouti MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Jenere tit',
          hint: 'Tit sesyon'
        },
        curator: {
          label: 'Kuratè',
          hint: 'Revizyon itilizasyon konpetans'
        }
      },
      moaDesc:
        'Konfigire predefini nonmen yo ki parèt kòm modèl anba founisè Mixture of Agents. Agregatè a se modèl ki aji a — li kouri chak etap nan bouk zouti a epi pifò nan kou ekzekisyon an factire sou founisè li.',
      staleAux: (count, names, provider) =>
        `${count} travay oksilyè${count === 1 ? '' : 's'} (${names}) toujou kouri sou ${provider}, pa modèl prensipal ou.`,
      otherProviders: 'lòt founisè',
      setDefault: 'Mete kòm defo',
      addPreset: 'Ajoute predefini',
      addReference: 'Ajoute modèl referans',
      aggregator: 'Agregatè'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    providers: {
      connectAccount: 'Koneksyone yon kont.',
      haveApiKey: 'Gen yon API kle nan plas?',
      intro:
        'Sèviye ak yon abòn — pa gen kle API pou kopi. OpenAmer fè sitou wèp an pou ou, ri juste nan aplikasyon an.',
      connected: 'Konekte',
      collapse: 'Rajo',
      connectAnother: 'Konekte yon lòt pwovidè',
      otherProviders: 'Lòt pwovidè',
      disconnect: 'Deziye',
      disconnectInTerminal: 'Deziye (moure yon kòmand retire nan terminal la)',
      removeConfirm: provider => `Retire ${provider}?`,
      removeExternalGeneric: provider => `${provider} jere ak pwòp CLI li — retire li la.`,
      removeKeyManaged: provider => `${provider} konfigire ak yon kle API. Retire li nan Kle API.`,
      removeTerminalConfirm: (provider, command) =>
        `Dekonekte ${provider}? Sa ap kouri "${command}" nan tèminal la pou efase kridans yo.`,
      removeTerminalRunning: provider => `Ap kouri dekoneksyon ${provider} nan tèminal la…`,
      removedTitle: 'Kont retire',
      removedMessage: provider => `${provider} te retire.`,
      failedRemove: provider => `Pa t kapab retire ${provider}`,
      noProviderKeys: 'Pa gen kle API dispone pou pwovidè.',
      searchKeys: 'Chache pwovidè…',
      noKeysMatch: 'Pa gen pwovidè ki mache chache ou.',
      localEndpoint: {
        title: 'Endpoint lokal / kustom',
        description: 'Vize OpenAmer nan yon endpoint ki konbiyone OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Charg pwovidè...'
    },
    sessions: {
      loading: 'Charg sesyon ki te siv…',
      archivedTitle: 'Sesyon ki te siv',
      archivedIntro:
        'Chat ki te siv ap kache nan bòl lateral men kenbe tout mesaj yo. Ctrl/⌘-click yon chat nan bòl lateral pou li arkiv.',
      emptyArchivedTitle: 'Rien pa arkiv',
      emptyArchivedDesc: 'Arkiv yon chat pou li kache isit la.',
      unarchive: 'Retoun arkiv',
      deletePermanently: 'Supprime pwòp',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Rètore',
      deleteConfirm: title => `Efase "${title}" nèt? Aksyon sa a pa ka anile.`,
      autoArchiveTitle: 'Aro vòye chatch ki peye',
      autoArchiveDesc:
        'Kobòman vòye chatch ou pa t fè konsantrasyon ane yo. Chatch ki tache yo pa janm voye, e okenn bagay pa sispann — chatch ki voye se sèl vo move isit la.',
      autoArchiveDaysLabel: 'Vòye apre',
      autoArchiveDaysUnit: 'jour pa aktivite',
      autoArchiveFailed: 'Pa kapab mete aro vòye',
      defaultDirTitle: 'Dosye pwojè default',
      defaultDirDesc:
        'Nouvo sesyon kòmanse nan katalò sa a si ou pa chwazi yon lòt. Kite li pa mete pou itilize dosye kay ou.',
      defaultDirUpdated: 'Dosye pwojè default mete — kòmanse yon nouvo chat (Ctrl/⌘+N) pou li prese pou aji',
      defaultsTo: label => `Defo a se ${label}.`,
      change: 'Chanje',
      choose: 'Chwazi',
      clear: 'Clar',
      notSet: 'Pa mete',
      failedLoad: 'Pa kapab louvri sesyon ki te voye',
      unarchiveFailed: 'Pa kapab retounen',
      deleteFailed: 'Pa kapab supprime',
      updateDirFailed: 'Pa kapab mete dosye default',
      clearDirFailed: 'Pa kapab klar dosye default'
    },
    customEndpoints: {
      title: 'Pwen final pèsonalize',
      delete: 'Efase pwen final',
      emptyTitle: 'Pa gen pwen final pèsonalize',
      emptyDesc: 'Ajoute yon pwen final konpatib ak OpenAI anba a.',
      providerId: 'ID founisè',
      endpointUrl: 'URL pwen final',
      defaultModel: 'Modèl pa defo',
      apiKey: 'Kle API',
      useForNewChats: 'Itilize pou nouvo chat',
      discover: 'Dekouvri modèl yo',
      newEndpoint: 'Nouvo pwen final'
    },
    computerUse: {
      checking: 'Ap verifye estati Itilizasyon Òdinatè…',
      installHint: 'Enstale backend cua-driver ki anba a pou kontwole machin sa a.',
      screenRecording: 'Anrejistreman ekran',
      driverHealth: 'Sante pilòt',
      ready: 'Itilizasyon Òdinatè prè. Mande ajan an pou l kaptire yon aplikasyon epi klike toupatou.'
    },
    uninstall: {
      dangerZone: 'Zòn danje',
      confirm: 'Konfime dezenstalasyon',
      action: 'Dezenstale OpenAmer',
      guiTitle: 'Dezenstale sèlman Chat GUI',
      guiDesc: 'Retire aplikasyon desktop sa a. Ajan OpenAmer, konfigirasyon w, ak chat ou yo tout rete.',
      guiConsequence: 'Chat GUI desktop la (aplikasyon sa a ak done li)',
      liteTitle: 'Dezenstale GUI + ajan, kenbe done mwen yo',
      liteDesc:
        'Retire aplikasyon an ak ajan OpenAmer, men kenbe konfigirasyon, chat, ak sekrè pou yon reenstalasyon nan lavni.',
      liteConsequence: 'Chat GUI a ak ajan OpenAmer (konfigirasyon, chat, ak sekrè yo kenbe)',
      fullTitle: 'Dezenstale tout bagay',
      fullDesc:
        'Retire aplikasyon an, ajan an, ak tout done itilizatè - konfigirasyon, chat, travay pwograme, sekrè, jounal.',
      fullConsequence: 'TOUT BAGAY - Chat GUI a, ajan OpenAmer, ak tout konfigirasyon w, chat, sekrè, ak jounal ou'
    },
    billingUi: {
      threshold: 'Papòt',
      thresholdAria: 'Papòt rechaj otomatik',
      reloadTo: 'Rechaje jiska',
      reloadToAria: 'Montan rechaj otomatik la',
      turnOffQuestion: 'Etenn rechaj otomatik?',
      turnOff: 'Etenn',
      disable: 'Dezaktive',
      openVerification: 'Ouvri paj verifikasyon',
      dismiss: 'Fèmen',
      waiting: 'Ap tann lyen verifikasyon…',
      verifyToContinue: 'Verifye pou kontinye',
      openPortal: 'Ouvri pòtal la',
      currentPlan: 'Plan aktyèl',
      scheduled: 'Planifye',
      downgrade: 'Degrade',
      backToBilling: 'Tounen nan faktirasyon',
      plans: 'Plan',
      noPlans: 'Pa gen plan disponib pou chanje kounye a.',
      tryAgain: 'Eseye ankò'
    },
    memoryProvider: {
      loadFailed: error => `Echèk nan chajman paramèt founisè memwa: ${error}`,
      retry: 'Reeseye',
      loading: 'Chaje paramèt founisè memwa...',
      settingsTitle: label => `${label} paramèt`,
      pillSet: label => `${label} konfigire`,
      pillUnset: label => `${label} pa konfigire`,
      fullConfig: 'Konfigirasyon konplè…'
    }
  },
  messaging: {
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil repons',
        help: 'premye, tout, oswa dezaktive.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Pèmèt tout itilizatè Discord',
        help: 'Sèlman pou devlopman. Lè se vre, nenpòt moun ka DM bot la san lis otorizasyon.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID chanèl prensipal',
        help: 'Chanèl kote bot la voye mesaj proaktif (rezilta cron, rapèl).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Non chanèl prensipal',
        help: 'Non afichaj pou chanèl prensipal la nan jounal ak rezilta estati.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Pèmèt tout itilizatè iMessage',
        help: 'Lè se vre, sote lis otorizasyon BlueBubbles la.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Pèmèt tout itilizatè Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chanèl prensipal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Pèmèt tout itilizatè QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chanèl prensipal QQ',
        help: 'Chanèl oswa gwoup default pou livrezon cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Non chanèl prensipal QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Sèvi ak token bot ki soti nan OAuth & Permissions apre ou fin enstale aplikasyon Slack ou.',
        placeholder: 'Kole token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikasyon Slack',
        help: 'Sèvi ak token nivo aplikasyon ki nesesè pou Socket Mode.',
        placeholder: 'Kole token aplikasyon Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID itilizatè Slack otorize',
        help: 'Rekòmande. ID itilizatè Slack separe ak vèrgil.'
      },
      MATTERMOST_URL: {
        label: 'URL sèvè',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID itilizatè otorize',
        help: 'Rekòmande. ID itilizatè Mattermost separe ak vèrgil.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL sèvè Matrix',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token aksè'
      },
      MATRIX_USER_ID: {
        label: 'ID itilizatè bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID itilizatè Matrix otorize',
        help: 'Rekòmande. ID itilizatè separe ak vèrgil nan fòma @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pon Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL yon pon REST signal-cli k ap fonksyone.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nimewo telefòn',
        help: 'Nimew m registre avèk pont ou signal-cli.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Kreye yon bot ak @BotFather, epi kole token li ba ou a.',
        placeholder: 'Kole token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID itilizatè Telegram otreye',
        help: 'Rekòmande. ID nimerik separe ak vigil ki soti nan @userinfobot. San sa, nenpòt moun ka voye mesaj dirèk bay bot ou.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proksi',
        help: 'Sèlman nesesè sou rezo kote Telegram bloke.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Kreye yon aplikasyon nan Discord Developer Portal, ajoute yon bot, epi kole token li a.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID itilizatè Discord otreye',
        help: 'Rekòmande. ID itilizatè Discord separe ak vigil.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Itilizatè otorize Signal',
        help: 'Recommande. Identifiant Signal sépar pa kòm.'
      },
      WHATSAPP_ENABLED: {
        label: 'Active pont WhatsApp',
        help: "Met deziyalman pa bas ti a. Kite l'alone si ou konnen ou bezwen li."
      },
      WHATSAPP_MODE: {
        label: 'Mod pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Itilizatè WhatsApp otorize',
        help: 'Recommande. Nimew telefòn oswa ID WhatsApp sépar pa kòm.'
      }
    },
    states: {
      connecting: 'Ap konekte',
      disabled: 'Dezaktive',
      fatal: 'Erè',
      gateway_stopped: 'Pòtay mesaj la sispann',
      not_configured: 'Bezwen konfigirasyon',
      pending_restart: 'Bezwen rekòmanse',
      retrying: 'Ap eseye ankò',
      startup_failed: 'Demaraj echwe',
      connected: 'Connecte'
    },
    unknown: 'Enkoni',
    hintPendingRestart: 'Rekòmanse pòtay la depi ba estati a pou aplike chanjman sa a.',
    hintGatewayStopped: 'Kòmanse pòtay la depi ba estati a pou konekte.',
    credentialsSet: 'Idantifikasyon konfigire',
    needsSetup: 'Bezwen konfigirasyon',
    gatewayStopped: 'Pòtay mesaj la sispann',
    getCredentials: 'Jwenn idantifikasyon ou',
    openSetupGuide: 'Louvri gid konfigirasyon',
    required: 'Obligatwa',
    recommended: 'Rekòmande',
    noTokenNeeded:
      'Platfòm sa a pa bezwen yon token isit la. Sèvi ak gid konfigirasyon ki anwo a, epi aktive l anba a.',
    enabled: 'Aktive',
    disabled: 'Dezaktive',
    unsavedChanges: 'Chanjman ki pa sove',
    saving: 'Ap sove...',
    saveChanges: 'Sove chanjman',
    saved: 'Sove',
    replaceValue: 'Ranplase valè aktyèl la',
    openDocs: 'Louvri dokiman',
    restartToApply: 'Chanjman sa a pran efè apre yon rekòmansman pòtay.',
    restartToReconnect: 'Nouvo idantifikasyon yo pran efè apre yon rekòmansman pòtay.',
    search: 'Chache imèl...',
    loading: 'Ap louvri plazm imèl...',
    loadFailed: 'Plazm imèl te pa kapab louvri.',
    advanced: count => `Avanse (${count})`,
    clearField: key => `Efase ${key}`,
    enableAria: name => `Aktive ${name}`,
    disableAria: name => `Dezaktive ${name}`,
    platformEnabled: name => `${name} aktive`,
    platformDisabled: name => `${name} dezaktive`,
    setupSaved: name => `Konfigirasyon ${name} anrejistre`,
    keyCleared: key => `${key} efase`,
    setupUpdated: name => `Konfigirasyon ${name} mete ajou.`,
    failedUpdate: name => `Echèk pou mete ajou ${name}`,
    failedSave: name => `Echèk pou sove ${name}`,
    failedClear: key => `Echèk pou efase ${key}`,
    platformIntro: {}
  },
  sidebar: {
    row: {
      sessionRunning: 'Sesyon ap kouri',
      needsInput: 'Bezwen opinyon w',
      waitingForAnswer: 'Ap tann repons ou',
      finishedUnread: 'Fini — pa li',
      backgroundRunning: 'Tach an bak ap kouri',
      renamed: 'Chanje non',
      renameFailed: 'Chanje non echwe',
      renameTitle: 'Chanje non sesyon',
      renameDesc: 'Bay konvèsasyon sa a yon tit memorab. Kite vid pou efase.',
      untitledPlaceholder: 'Sesyon san tit',
      ageNow: 'kounye a',
      ageDay: 'j',
      ageHour: 'è',
      ageMin: 'min',
      pin: 'Pèn',
      unpin: 'Anpè',
      copyId: 'Kopi ID',
      export: 'Eksporte',
      branchFrom: 'Sèk',
      rename: 'Renom',
      archive: 'Eskiop',
      newWindow: 'Fenèt nouvo',
      hideTabBar: 'Kache tab',
      openInNewTab: 'Louvri nan nouvo tab',
      openInSplit: 'Louvri nan split',
      copyIdFailed: 'Pa kapab kopi ID sèsiyon',
      actionsFor: title => `Aksyon pou ${title}`,
      sessionActions: 'Aksyon sèsiyon',
      handoffOrigin: platform => `Depase soti nan ${platform}`,
      ownedByProfile: profile => `Pwofil: ${profile}`,
      untitledChat: id => `Chita ${id}`
    },
    dateDivider: {
      today: 'Pi bonè jodi a',
      yesterday: 'Yè',
      thisWeek: 'Pi bonè semèn sa a',
      lastWeek: 'Semèn pase a',
      thisMonth: 'Pi bonè mwa sa a'
    },
    nav: {
      'new-session': 'Nouvo sèsyon',
      skills: 'Kapasite',
      messaging: 'Souvan',
      artifacts: 'Artifakt'
    },
    searchAria: 'Chèche sèsyon',
    searchPlaceholder: 'Chèche sèsyon…',
    clearSearch: 'Netwaye chèche',
    noMatch: query => `Pa gen sesyon ki matche ak “${query}”.`,
    results: 'Résultat',
    pinned: 'Pinni',
    sessions: 'Sèsyon',
    cronJobs: 'Kron jw',
    groupAriaGrouped: 'Montre sèsyon tankou lis yon',
    groupAriaUngrouped: 'Goupe sèsyon pa woskè',
    showProjects: 'Montre pwojè',
    showSessions: 'Montre sèsyon',
    groupTitleGrouped: 'Separe sèsyon',
    groupTitleUngrouped: 'Goupe pa woskè',
    allPinned: 'Tout bagay la pi. Dilis yon chatchat pou l montre nan sèsyon rekò.',
    shiftClickHint: 'Shift-click yon konvèsasyon pou pèn',
    noWorkspace: 'Pa gen espas travay',
    noProject: 'Pa gen pwòj',
    projectEmpty: 'Pouvan pa gen sid',
    noSessions: 'Pouvan pa gen sid',
    projects: {
      sectionLabel: 'Pwòj',
      newButton: 'Nouvo pwòj',
      createTitle: 'Nouvo pwòj',
      createDesc: 'Nom yon espas travay epi ajoute yon oswa plis kateg.',
      renameTitle: 'Renom pwòj',
      addFolderTitle: 'Ajoute kateg',
      namePlaceholder: 'Egzanp Skunkworks',
      foldersLabel: 'Kateg',
      ideaLabel: 'Idye',
      ideaPlaceholder: 'Ki sa pwòj sa a? (enregistre nan IDEA.md)',
      ideaGenerate: 'Jenje idye',
      ideaGenerating: 'Jenje idye…',
      ideaShuffle: 'Mélanje modè',
      noFolders: 'Pouvan pa gen kateg ajoute ankò.',
      addFolder: 'Ajoute kateg',
      primaryBadge: 'Prensipal',
      removeFolder: 'Retire',
      create: 'Kriye',
      menu: 'Aksyon pwog',
      menuRename: 'Renomme',
      menuAppearance: 'Egzaje',
      noColor: 'Pa gen koulè',
      menuAddFolder: 'Ajoute dosye',
      menuSetActive: 'Met aktif',
      menuDelete: 'Supprime',
      reveal: 'Montre nan dosye',
      copyPath: 'Kopie chemin',
      removeFromSidebar: 'Kache nan sidebar',
      createFailed: 'Pa kapab kriye pwog',
      staleBackend:
        'Majezi backend OpenAmer pou kriye pwog — backend ou pi ta mout pase aplikasyon deskòp sa a (Settings → Updates → Backend).',
      deleteConfirm: 'Sa retire pwog ki tenn nan OpenAmer. Dosye yo, git repos, ak worktrees yo rete san adjouist.',
      startWork: 'Nouvo worktree',
      newWorktreeTitle: 'Nouvo worktree',
      newWorktreeDesc: 'Non branch lan pou worktree sa a.',
      branchPlaceholder: 'p.e. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Chèche bran…',
      baseBranchNone: 'Pa gen bran jwenn',
      startWorkFailed: 'Pa kapab kreye worktree',
      convertBranch: 'Konvète yon bran…',
      convertBranchTitle: 'Konvète yon bran',
      convertBranchDesc: 'Louv bran ki deja checkout, oswa kreye worktree pou yon bran libète.',
      convertBranchPlaceholder: 'Chèche bran…',
      convertBranchInstead: 'Konvète yon bran ki egziste',
      branchOpenExisting: 'louv',
      branchSwitchHome: 'chanje kay',
      branchCreateWorktree: 'nouvo worktree',
      branchesLoading: 'Ap charg bran…',
      noBranches: 'Pa gen bran jwenn',
      removeWorktree: 'Retire worktree',
      removeWorktreeFailed: 'Pa kapab retire worktree (chanjman ki pa ensanm?)',
      removeWorktreeConfirm:
        'Retire li nan git (supprime dosye worktree la; bran la rete), oswa pèmye fè lane a fè invis nan sidebar la epi kite worktree la sou disk la.',
      removeWorktreeDirty:
        'Worktree sa a gen chanjman ki pa ensanm. Fòs retire li (retire chanjman yo), oswa pèmye fè lane a fè invis epi kite li sou disk la.',
      forceRemove: 'Fòs retire',
      enter: label => `Louvri ${label}`,
      reorder: label => `Reòdone ${label}`,
      toggle: label => `Banje ${label} sesyon`,
      back: 'Tout pwojè'
    },
    newSessionIn: label => `Sesyon nouvo nan ${label}`,
    showMoreIn: (count, label) => `Montre ${count} plis nan ${label}`,
    loading: 'Ap charg…',
    loadMore: 'Telechaje plis',
    loadCount: step => `Chaje ${step} plis`
  },
  composer: {
    message: 'Mesaj',
    placeholderStarting: 'Ap kòmanse OpenAmer...',
    placeholderReconnecting: 'Ap rekonekte ak OpenAmer…',
    placeholderFollowUp: 'Voye swivi',
    startVoice: 'Kòmanse konvèsasyon vwa',
    queueMessage: 'Mete mesaj nan keu',
    steer: 'Gide egzekisyon aktyèl la',
    stop: 'Sispann',
    send: 'Voye',
    speaking: 'Ap pale',
    transcribing: 'Ap transkri',
    thinking: 'Ap reflechi',
    muted: 'Silansye',
    listening: 'Ap koute',
    muteMic: 'Koupe mikwo',
    unmuteMic: 'Aktive mikwo',
    stopListening: 'Sispann koute epi voye',
    stopShort: 'Sispann',
    endConversation: 'Fini konvèsasyon vwa',
    endShort: 'Fini',
    stopDictation: 'Sispann dikte',
    transcribingDictation: 'Transkripsyon dikte',
    voiceDictation: 'Dikte vokal',
    speakReplies: 'Li repons yo awotvwa',
    stopSpeakingReplies: 'Sispann li repons yo awotvwa',
    lookupLoading: 'Ap chèche…',
    lookupNoMatches: 'Pa gen okenn rezilta.',
    lookupTry: 'Eseye',
    lookupOr: 'oswa',
    commonCommands: 'Kòmandman komen',
    hotkeys: 'Rakouci',
    helpFooter: 'ouvri panno konplè a · backspace fèmen l',
    commandDescs: {
      '/help': 'lis konplè kòmandman + rakouci',
      '/clear': 'kòmanse yon nouvo sesyon',
      '/resume': 'repran yon sesyon anvan',
      '/details': 'kontwole nivo detay transkripsyon an',
      '/copy': 'kopye seleksyon an oswa dènye mesaj asistan an',
      '/quit': 'soti nan OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referans fichye, dosye, URL, git',
      'composer.slash': 'palèt kòmandman slash',
      'composer.help': 'èd rapid sa a (delete pou fèmen)',
      'composer.sendNewline': 'voye · Shift+Enter pou nouvo liy',
      'composer.sendQueued': 'voye pwochen tou ki nan ke a',
      'keybinds.openPanel': 'tout rakouci klavye',
      'composer.cancel': 'fèmen popover · anile egzekisyon',
      'composer.history': 'sikle popover / istwa'
    },
    attachUrlTitle: 'Atache yon URL',
    attachUrlDesc: 'OpenAmer ap rale paj la epi enkli l kòm kontèks pou tou sa a.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Mete URL konplè a, pa egzanp',
    attach: 'Atache',
    attachmentOnly: 'Tou atachman sèlman',
    emptyTurn: 'Tou vid',
    editingInComposer: 'Ap modifye nan konpozitè a',
    editingQueuedInComposer: 'Ap modifye tou ki nan ke a nan konpozitè a',
    queueEdit: 'Modifye',
    queueSendNext: 'Swivan',
    queueSend: 'Voye',
    queueDelete: 'Efase',
    queueResume: 'Reprann',
    queueResumeTip: 'Pòz akòz Stop — reprann voye tou ki nan ke yo',
    wakingProfile: profile => `Ap leve ${profile}…`,
    newSessionPlaceholders: [
      'Kisa nou ap bati?',
      'Bay OpenAmer yon travay',
      'Kisa ki nan tèt ou?',
      'Dekri sa ou bezwen',
      'Kisa nou ta dwe fè?',
      'Poze nenpòt kesyon',
      'Kòmanse ak yon objektif'
    ],
    followUpPlaceholders: [
      'Voye yon swivi',
      'Ajoute plis kontèks',
      'Ranfòse demann lan',
      'Kisa ki pwochen?',
      'Kontinye li',
      'Pouse li pi lwen',
      'Ajiste oswa kontinye'
    ],
    queued: count => `${count} Nan keu`,
    queuedPaused: count => `${count} Nan keu — an poz`,
    attachments: count => `${count} fichye atache${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'Mèsaj ki nan chèn pa voye',
    queueStuckBody: 'Yon turn ki te souvan echè voye. Li toujou nan chèn — eseye voye l ankò.',
    previewUnavailable: 'Alè pa disponib',
    previewLabel: label => `Apèsi ${label}`,
    couldNotPreview: label => `Pa kapab preview ${label}`,
    removeAttachment: label => `Retire ${label}`,
    dictating: 'Dikte',
    preparingAudio: 'Prepare akous',
    speakingResponse: 'Pale repons',
    readingAloud: 'Redwi byen',
    themeSuggestions: 'Sosyèman tèma bòt',
    noMatchingThemes: 'Pa gen tèma ki koresponn.',
    themeTryPre: 'Eseye',
    themeTryPost: '.',
    attachLabel: 'Beye',
    files: 'Fichy…',
    folder: 'Kataw…',
    images: 'Imaj…',
    pasteImage: 'Bype imaj',
    url: 'URL…',
    promptSnippets: 'Snippit pwompt…',
    tipPre: 'Kòman: tape',
    tipPost: 'pou reyferans fichy nan kò.',
    snippetsTitle: 'Snippit pwompt',
    snippetsDesc: 'Chwazi yon pwompt kòmanse pou bese nan kompozye.',
    dropFiles: 'Bese fichy pou biye',
    dropSession: 'Bese pou lyenchad sa a',
    snippets: {
      codeReview: {
        label: 'Revizyon kòd',
        description: 'Veyikize chanje aktuel la pou wè regrès, ka sèl ki tonbe, ak teste ki manke.',
        text: 'Pliz revew sa a pou wè bug, regrès, ak teste ki manke.'
      },
      implementationPlan: {
        label: 'Plan implantaasyon',
        description: 'Fòme yon apwòch anvan ou touche kòd pou diferans lan rete konpòtans.',
        text: 'Pliske fè yon plan implémentasyon konpòtans anvan ou chanje kòd.'
      },
      explainThis: {
        label: 'Eksplike sa a',
        description: 'Dimen kòman kòd la travay ak lyen nan fay kèk.',
        text: 'Pliske eksplike kijan sa a travay epi bay mwen lyen nan fay kèk.'
      }
    },
    promptLab: {
      title: 'Laboratwa pòmpt',
      description: 'Chèche, gade pa sijè, oswa sove pòmpt pa w.',
      searchPlaceholder: 'Jwenn pòmpt',
      saved: 'Pòmpt sove',
      savedEmpty: 'Poko gen pòmpt sove',
      topicsTitle: 'Sijè',
      showLess: 'Montre mwens',
      showMore: 'Montre plis',
      filterAll: 'Tout',
      filterCore: 'OpenAmer',
      filterOwn: 'Pa m',
      empty: 'Okenn pòmpt pa matche',
      emptyHint: 'Chwazi yon lòt sijè oswa efase rechèch la.',
      newPrompt: 'Nouvo pòmpt',
      newPromptTitle: 'Tit',
      newPromptBody: 'Tèks pòmpt ak [ranplasan]',
      savePrompt: 'Sove pòmpt',
      cancelPrompt: 'Anile',
      bookmark: 'Mete pòmpt nan favori',
      unsavePrompt: 'Retire favori',
      removePrompt: 'Efase pòmpt',
      suggestedByCore: 'Sijere pa OpenAmer',
      createdByYou: 'Kreye pa ou',
      insertHint: 'sou yon pòmpt, li mete l nan konpozitè a',
      topics: {
        analyze: 'Analize',
        ask: 'Mande',
        assist: 'Asiste',
        followUp: 'Swivi',
        code: 'Kòd',
        create: 'Kreye',
        edit: 'Modifye',
        learn: 'Aprann',
        optimize: 'Rann pi efikas',
        personalize: 'Pèsonalize',
        prepare: 'Pare',
        troubleshoot: 'Depanaj'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Konpare analiz ki gen asistans AI ak analiz manyèl pou [purpose]: fòs, pwen avèg, epi ki metòd ki pi bon nan ki ka.',
          title: 'Konpare AI ak analiz manyèl'
        },
        'compare-options': {
          body: 'Lis avantaj ak dezavantaj [Option A] ak [Option B] pou [project] dapre menm kritè yo, epi rekòmande youn ak rezon an.',
          title: 'Peze opsyon A ak B'
        },
        'compare-history': {
          body: 'Konpare jan [projects or approaches] te pèfòme sou [time range] epi retire leson ki toujou aplikab yo.',
          title: 'Konpare pèfòmans pase'
        },
        'summarize-differences': {
          body: 'Rezime prensipal diferans ki genyen ant [tool 1] ak [tool 2] pou [use case] nan yon tablo: kapasite, pri, efò, risk.',
          title: 'Rezime diferans zouti yo'
        },
        'root-cause': {
          body: 'Analize [symptom] epi separe kòz rasin ak efè segondè. Pou chak ipotèz, nonmen tès ki ta demanti li.',
          title: 'Separe kòz ak sentòm'
        },
        'measure-claim': {
          body: 'Afimasyon mwen se [claim]. Defini mezi egzak ki ta pwouve oswa demanti li, epi fè l epi rapòte chif la.',
          title: 'Konvèti yon afimasyon an mezi'
        },
        'clarify-scope': {
          body: 'Anvan ou mete [task] an aplikasyon, mande m senk kesyon ki repons yo ta chanje konsepsyon an pi plis.',
          title: 'Klarifye anvan bati'
        },
        'challenge-assumptions': {
          body: 'Liste tout sipozisyon plan sa a fè sou [area]. Make ki sa ki verifye ak ki sa ki sipozisyon.',
          title: 'Devwale sipozisyon kache yo'
        },
        'whats-missing': {
          body: 'Ki sa ki manke isit la pou nou di [goal] fini? Nonmen mank separeman nan prèv, tès, dokiman ak jesyon erè.',
          title: 'Ki sa ki toujou manke'
        },
        'decision-record': {
          body: 'Ekri yon kout dosye desizyon pou [decision]: kontèks, opsyon yo konsidere, chwa a, konsekans yo, ak sa ki ta fè yo chanje desizyon an.',
          title: 'Ekri yon dosye desizyon'
        },
        'second-opinion': {
          body: 'Aji kòm yon revizè skeptik sou [plan or code]. Ki kote ou ta pari l kase an premye, e ki pwoteksyon ki pi bon mache pou sa?',
          title: 'Jwenn yon dezyèm avi'
        },
        'plan-my-day': {
          body: 'Klase travay ki ouvè nan pwojè sa a selon enpak epi chwazi twa bagay mwen ta dwe fè jodi a, ak rezon pou chak.',
          title: 'Planifye jounen mwen'
        },
        'summarize-thread': {
          body: 'Rezime konvèsasyon sa a: desizyon ki pran, kesyon ki ouvè, ak sa k ap rive apre. Kenbe l anba 150 mo.',
          title: 'Rezime fil sa a'
        },
        'draft-reply': {
          body: 'Ekri yon repons pou [message] nan vwa mwen: kout, faktèl, san blabla. Nonmen yon sèl bagay mwen toujou bezwen nan men yo.',
          title: 'Ekri yon repons'
        },
        checklist: {
          body: 'Chanje [goal] an yon lis travay òdone ak yon etap verifikasyon pou chak eleman, pou anyen pa ka make fini san prèv.',
          title: 'Chanje sa a an lis travay'
        },
        'meeting-notes': {
          body: 'Chanje nòt sa yo an aksyon ak moun responsab ak pwochen etap, epi liste sa ki poko deside.',
          title: 'Nòt an aksyon'
        },
        'resume-work': {
          body: 'Li eta aktyèl pwojè sa a epi di m egzakteman kote nou rete, sa ki verifye, ak sèl pwochen etap la.',
          title: 'Reprann kote nou rete'
        },
        'find-open-todos': {
          body: 'Chèche nan pwojè sa a TODO, FIXME ak chemen kòd ki mwatye fini, epi klase yo selon risk si yo rete konsa.',
          title: 'Jwenn pwent ouvè'
        },
        'recap-session': {
          body: 'Rezime dènye sesyon sou [topic]: sa ki chanje sou disk, sa ki te sèlman di, ak sa ki toujou bezwen prèv.',
          title: 'Rezime dènye sesyon an'
        },
        'catch-up-changes': {
          body: 'Montre m sa ki chanje nan repo sa a depi [date or commit] epi separe chanjman konpòtman de refaktè ak fòmatay.',
          title: 'Rete sou chanjman'
        },
        'restore-context': {
          body: 'Rekonstrui kontèks mwen pou [task] soti nan depo a ak nòt yo: sa li fè, kijan li teste, kote li souvan echwe.',
          title: 'Restaure kontèks mwen'
        },
        'code-review': {
          body: 'Revize chanjman aktyèl la pou regresyon, ka kwen ki rate ak tès ki manke. Rapòte rezilta yo pa gravite, ak fichye ak liy.',
          title: 'Revizyon kòd'
        },
        'implementation-plan': {
          body: 'Ekri yon plan enplemantasyon kout anvan ou touche kòd la: fichye, lòd chanjman, risk, ak kijan chak etap verifye.',
          title: 'Plan enplemantasyon'
        },
        'explain-this': {
          body: 'Eksplike kijan sa mache epi montre m fichye kle yo: pwen antre, koule done, ak pati ki pa evidan.',
          title: 'Eksplike kòd sa a'
        },
        'write-tests': {
          body: 'Ekri tès ki manke pou chanjman sa a, enkli youn ki echwe anvan repare a. Kouri yo epi montre rezilta yo.',
          title: 'Ekri tès ki manke'
        },
        'find-bug': {
          body: 'Jwenn poukisa [symptom] rive. Fòme yon ipotèz a la fwa, pwouve oswa elimine li ak yon mezi, epi sèlman apre sa chanje kòd la.',
          title: 'Jwenn bug la'
        },
        'tighten-diff': {
          body: 'Redwi chanjman sa a nan pi piti diferans ki rezoud pwoblèm nan. Lis sa ou ta kite deyò ak poukisa.',
          title: 'Kenbe diff la piti'
        },
        'scaffold-feature': {
          body: 'Konstrui [feature] soti nan kòmansman rive nan fen: modèl done, pwen antre, tès ak dokimantasyon. Non tout fichye ou kreye.',
          title: 'Konstrui yon fonksyonalite'
        },
        'write-readme': {
          body: 'Ekri yon README pou pwojè sa a: sa li fè, kijan pou kouri li, kijan pou verifye li fonksyone, ak limit ki konnen.',
          title: 'Ekri README la'
        },
        'api-endpoint': {
          body: 'Ajoute yon pwen fen pou [resource]: wout, validasyon, ka erè ak yon tès pou chak ka. Swiv modèl ki egziste yo.',
          title: 'Ajoute yon pwen fen'
        },
        'ui-component': {
          body: 'Bati [component] ak prèmis ki egziste yo: eta pou chaje, vid, erè ak konplè, plis aksè klavye.',
          title: 'Bati yon konpozan UI'
        },
        'sample-data': {
          body: 'Jenere done egzanp reyalis pou [entity]: 20 ranje ki montre ka kwen UI a dwe siviv.',
          title: 'Jenere done egzanp'
        },
        'rename-across': {
          body: 'Chanje non [old name] an [new name] toupatou kote li itilize, inklu tès, dokiman ak konfigirasyon. Montre lis la anvan ou modifye.',
          title: 'Chanje non nan tout kòd la'
        },
        'extract-function': {
          body: 'Ekstrè [block] nan yon fonksyon ki gen yon non ak yon tès. Kenbe konpòtman an idantik epi esplike poukisa non an kòrèk.',
          title: 'Ekstrè yon fonksyon'
        },
        'migrate-api': {
          body: 'Migre [call site] nan [new API]. Lis chak diferans nan konpòtman an epi kouvri chak youn ak yon tès.',
          title: 'Migre nan nouvo API a'
        },
        'update-deps': {
          body: 'Mete [dependency] ajou nan vèsyon ki pi resan ki konpatib la, kouri tès yo, epi rapòte sa ki kase ak diff ki korije l la.',
          title: 'Mete depandans yo ajou'
        },
        'format-pass': {
          body: 'Kouri fòmatè a sou [path] kòm yon commit apa pou pwochen chanjman reyèl la ka lizib. Prèv ke diff la se fòmataj sèlman.',
          title: 'Pasaj fòmatè sèlman'
        },
        'tour-codebase': {
          body: 'Ban mwen yon vizit lekti nan kòd sa a: senk fichye ki esplike pifò nan li, nan lòd ki kòrèk la, ak yon sèl fraz pou chak.',
          title: 'Vizite kòd la'
        },
        'teach-concept': {
          body: 'Anseye m [concept] apati sa m konnen deja sou [related thing], ak yon egzanp pratik ak yon pyèj.',
          title: 'Anseye m konsèp la'
        },
        'trace-dataflow': {
          body: 'Suiv [value] depi kote li antre nan sistèm nan rive kote li estoke epi rann li. Non chak etap pa fichye ak fonksyon.',
          title: 'Suiv koule done a'
        },
        'quiz-me': {
          body: 'Fè m yon kwiz sou [topic] ak senk kesyon ki vin pi difisil, epi esplike sa m rate yo.',
          title: 'Kwiz mwen'
        },
        'reading-list': {
          body: 'Ban mwen yon ti lis lekti sou [topic]: sous primè yo an premye, pou chak, sa li reponn ak sa li pa reponn.',
          title: 'Prepare yon lis lekti'
        },
        'profile-hotpath': {
          body: 'Pwofile [path or function] epi nonmen twa pi gwo kout yo ak chif. Pa chanje anyen jiskaske mezi a repete.',
          title: 'Pwofile chemen cho a'
        },
        'reduce-tokens': {
          body: 'Koupe kout token [prompt or request] la an mwatye san pèdi pati ki chanje repons lan. Montre anvan ak apre.',
          title: 'Redwi kout token'
        },
        'cache-plan': {
          body: 'Konsevwa kach pou [call]: kle, invalidasyon, risk vye done ak tès ki pwouve yon lekti vye done pa ka rive.',
          title: 'Ajoute yon cache'
        },
        'query-tuning': {
          body: 'Fè [query] pi vit epi montre plan an anvan ak apre. Si plan an pa chanje, di sa epi kanpe.',
          title: 'Ajiste la chèche'
        },
        'bundle-size': {
          body: 'Explike sa ki fè [bundle] gwosi pa [size] epi retire l san chanje konpòtman an. Prouve diferans gwosè a.',
          title: 'Fè bundle la pi piti'
        },
        'set-tone': {
          body: 'Depi kounye a, reponn nan [tone, eg. frèt epi kout]. Koute kòd ak mesaj commit an anglè.',
          title: 'Fikse ton an'
        },
        'set-format': {
          body: 'Reponn ak rezilta a anvan, epi nan plis ke twa liy sipò. Pa gen prezantasyon, pa gen rezime nan fen.',
          title: 'Fikse fòma repons lan'
        },
        'define-boundaries': {
          body: 'Sonje règle sa yo pou pwojè sa a: toujou [fè sa], pa janm [fè sa]. Aplike yo san mande ankò.',
          title: 'Defini sa w dwe fè ak sa w pa dwe fè'
        },
        'remember-context': {
          body: 'Stoke sa kòm kontèks dirab: [fact]. Itilize l nan sesyon lavans san mande.',
          title: 'Sonje kontèks sa'
        },
        'explain-my-style': {
          body: 'Li mesaj dènye mwen yo epi dekri estil travay m nan nan senk pwen, epi di mwen sa ou ta dwe chanje pou adapte l.',
          title: 'Li estil m'
        },
        'release-checklist': {
          body: 'Ekri lis verifikasyon pou [version]: sa ki verifye, sa ki lanse, sa ki anonse, ak sa ki deklanche woulback la.',
          title: 'Lis verifikasyon vèsyon an'
        },
        'migration-plan': {
          body: 'Ekri plan migrasyon pou [change]: lòd etap yo, sa ki ka mache de fò san pwoblèm, epi kijan pou verifye chak etap.',
          title: 'Plan migrasyon'
        },
        'test-plan': {
          body: 'Ekri plan tès pou [feature]: ka sa ki enpòtan, yon tès pou chak, epi kijan ou ta ekri premye a.',
          title: 'Plan tès'
        },
        'risk-register': {
          body: 'Lis risk [plan] yo ak pwobabilite, enpò ak siyale bonè ki pi bon mache pou chak.',
          title: 'Rejis risk yo'
        },
        'rollback-plan': {
          body: 'Ekri plan woulback pou [change]: etap egzak pou tounen, ki done ki dwe prezève, epi kijan pou prouve woulback la mache.',
          title: 'Plan woulback'
        },
        'debug-repro': {
          body: 'Bati pi piti repwodiksyon [bug] la epi montre li echwe. Pa gen koriksyon anvan repwodiksyon an serye.',
          title: 'Bati yon repwodiksyon'
        },
        'read-stacktrace': {
          body: 'Li tras pil sa a, nonmen premye kad ki pou nou an, epi di nan ki eta kòd la te ye nan pwen sa a.',
          title: 'Li tras pil la'
        },
        'flaky-test': {
          body: 'Chèche konnen poukisa [test] instab: èske se tan, eta pataje oswa anviwònman an? Rapòte prèv yo, epi korije kòz la.',
          title: 'Domte yon tès instab'
        },
        'env-diff': {
          body: 'Konpare anviwònman kote [thing] fonksyone a ak sa kote li echwe a: vèsyon, chemen, varyab anviwònman, pèmisyon.',
          title: 'Konpare anviwònman yo'
        },
        'recover-state': {
          body: 'Eta sa a kase: [symptom]. Detèmine sa ki toujou entak, sovgade li, epi repare ak yon sèl etap verifyab alafwa.',
          title: 'Rekupere yon eta kase'
        }
      }
    }
  },
  shell: {
    statusbar: {
      contextUsage: 'Itilizasyon kontèks',
      contextUsagePanel: {
        categories: {
          conversation: 'Konvèsasyon',
          memory: 'Memwa',
          rules: 'Règ',
          skills: 'Konpetans',
          subagent_definitions: 'Definisyon sou-ajan',
          system_prompt: 'Prompt sistèm',
          tool_definitions: 'Definisyon zouti',
          mcp: 'MCP'
        },
        empty: 'Poko gen done kontèks',
        loading: 'Ap chaje detay…',
        title: 'Itilizasyon kontèks',
        percentFull: percent => `${percent}% plen`,
        tokenSummary: (used, max) => `${used} / ${max} jeton`
      },
      openContextUsage: 'Ouvri detay itilizasyon kontèks',
      session: 'Sesyon',
      runtimeSessionElapsed: 'Tan sesyon eksekisyon pase',
      yoloOn:
        'YOLO aktive — ap apwouve kòmand danjere otomatikman. Klike pou dezaktive. Shift+click baskile li globalman.',
      yoloOff: 'YOLO dezaktive — klike pou apwouve kòmand danjere otomatikman. Shift+click baskile li globalman.',
      modelNone: 'okenn',
      noModel: 'pa gen modèl',
      switchModel: 'Chanje modèl',
      openModelPicker: 'Ouvri seleksyon modèl',
      modelPinned: 'epingle pa ou; nouvo konvèsasyon sèvi ak sa a olye de default Paramèt yo',
      unknown: 'Inconnu',
      restart: 'Redemar',
      update: 'Chanj',
      updateInProgress: 'Chanj nan an kò',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} dèyè ${branch}`,
      desktopVersion: version => `OpenAmer pou òdinatè vèsyon ${version}`,
      backendVersion: version => `Sèvè vèsyon ${version}`,
      clientLabel: version => `Kliyan vèsyon ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `A distans: ${host}`,
      connectionCloud: host => `Nwaj: ${host}`,
      connectionCloudTooltip: host => `Konekte ak OpenAmer nan nwaj nan ${host} · klike pou jere`,
      connectionSshTooltip: host => `Konekte atravè SSH ak ${host} · klike pou jere`,
      connectionRemoteTooltip: host => `Konekte ak sèvè a distans ${host} · klike pou jere`,
      backendLabel: version => `sèvè vèsyon ${version}`,
      commit: sha => `anrejistreman ${sha}`,
      branch: branch => `sikursal ${branch}`,
      closeCommandCenter: 'Fèmen Santiman Komand',
      openCommandCenter: 'Louvri Santiman Komand',
      showTerminal: 'Montre terminal',
      hideTerminal: 'Kache terminal',
      gateway: 'Pwon',
      gatewayReady: 'Prepare',
      gatewayNeedsSetup: 'Bezwen setaj',
      gatewayChecking: 'Jweta',
      gatewayConnecting: 'Konekte',
      gatewayOffline: 'Aje',
      gatewayRestarting: 'Redemar…',
      gatewayTitle: 'Statut gateway inferans OpenAmer',
      agents: 'Ajan',
      closeAgents: 'Fèmen ajans yo',
      openAgents: 'Louvri ajans yo',
      subagents: count => `${count} sou-ajan${count === 1 ? '' : 's'}`,
      failed: count => `${count} echwe`,
      running: count => `${count} ap mache`,
      cron: 'Travay pwograme',
      openCron: 'Louvri trav cron yo',
      webhooks: 'Kwòk entènèt',
      openWebhooks: 'Louvri webhooks',
      starmap: 'Graf memor',
      openStarmap: 'Louvri graf memor',
      turnRunning: 'K ap fèt',
      currentTurnElapsed: 'Elaps tèman',
      modelTitle: (provider, model) => `Modèl · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Kontwole fenèt',
    paneControls: 'Kontwole panye',
    appControls: 'Kontwole aplikasyon',
    modelMenu: {
      search: 'Chache modèl yo',
      noModels: 'Pa gen modèl ki kouvri',
      editModels: 'Modifye modèl yo…',
      refreshModels: 'Rafraje modèl yo',
      fast: 'Rapid'
    },
    modelOptions: {
      noOptions: 'Pa gen opsyon pou modèl sa a',
      options: 'Opsyon',
      thinking: 'Panse',
      fast: 'Rapid',
      effort: 'Efort',
      minimal: 'Mènim',
      low: 'Basse',
      medium: 'Mwayen',
      high: 'Kòrè',
      xhigh: 'Kòrè ekstra',
      max: 'Mèks',
      ultra: 'Altwafè',
      updateFailed: 'Modèl opsyon pa travay',
      fastFailed: 'Modèl rapid pa travay'
    },
    gatewayMenu: {
      gateway: 'Pwon',
      connected: 'Konekt',
      connecting: 'Konekte',
      offline: 'Hèt',
      inferenceReady: 'Enfòmasyon pret',
      inferenceNotReady: 'Enfòmasyon pa pret',
      checkingInference: 'Jwèt enfòmasyon',
      disconnected: 'Separe',
      openSystem: 'Louvri panèl Sistè',
      connection: label => `Koneksyon: ${label}`,
      recentActivity: 'Aktivite rek',
      viewAllLogs: 'Wè tout jounèl →',
      messagingPlatforms: 'Platafòm mesaj'
    },
    approvalMode: {
      title: 'Modèl apwouve',
      ariaLabel: mode => `Mòd apwobasyon: ${mode}`,
      manual: 'Manuel',
      manualDescription: 'Pye apwòbasyon anvan otez la',
      smart: 'Kòmplè',
      smartDescription: 'Soufòmanman evalye otez la epi mande lè nesesè',
      off: 'Pou',
      offDescription: 'Mouri san imè apwòbasyon'
    }
  },
  rightSidebar: {
    aria: 'Bar lateral dwat',
    panelsAria: 'Panèl bar lateral dwat',
    files: 'Sistèm fichye',
    terminal: 'Tèminal',
    noFolderSelected: 'Pa gen dosye chwazi',
    changeCwdTitle: 'Chanje dosye kouran',
    remotePickerTitle: 'Chwazi dosye a distans',
    remotePickerDescription: 'Navige nan dosye sou backend konekte a.',
    remotePickerSelect: 'Chwazi dosye',
    openFolder: 'Ouvri dosye',
    refreshTree: 'Rafrachi abworesans',
    collapseAll: 'Redui tout dosye yo',
    previewUnavailable: 'Apèsi pa disponib',
    noProjectTitle: 'Pa gen pwojè',
    noProjectBody: 'Ouvri yon pwojè pou navige nan fichye li yo epi revize chanjman.',
    noProjectOpen: 'Pa gen pwojè ouvè',
    noDiffs: 'Pa gen diferans',
    unreadableTitle: 'Pa ka li',
    emptyTitle: 'Vid',
    emptyBody: 'Dosye sa a vid.',
    treeErrorTitle: 'Erè pyebwa',
    treeErrorBody: 'Pyebwa fichye a te rankontre yon erè pandan l t ap afiche dosye sa a.',
    tryAgain: 'Eseye ankò',
    loadingTree: 'Ap chaje pyebwa fichye a',
    loadingFiles: 'Ap chaje fichye yo',
    terminalHide: 'Kache tèminal la',
    terminalsAria: 'Tèminal yo',
    terminalNew: 'Nouvo tèminal',
    terminalCloseOthers: 'Fèmen lòt yo',
    terminalCloseAll: 'Fèmen tout',
    addToChat: 'Ajoute nan konvèsasyon an',
    folderTip: cwd => `${cwd} — klike pou chanje katab`,
    couldNotPreview: path => `Pa t kapab afiche apèsi ${path}`,
    unreadableBody: error => `Pa t kapab li katab sa a (${error}).`
  },
  zones: {
    showHeader: 'Montre an-tèt',
    hideHeader: 'Kache an-tèt',
    minimize: 'Redui',
    restore: 'Retabli',
    closeRunningTitle: 'Fèmen onglet k ap fonksyone a?',
    closeRunningBody:
      'Chat sa a ap kontinye travay (oswa l ap tann antre ou). Fèmen onglet la kache l — sesyon an kenbe pwogrè li epi ou ka relouvri l nan bar lateral la.',
    closeRunningConfirm: 'Fèmen onglet',
    closeOthers: 'Fèmen lòt yo',
    closeToRight: 'Fèmen sou bò dwat la',
    closeAll: 'Fèmen tout',
    newSessionTab: 'Nouvo onglet sesyon',
    dirUp: 'anwo',
    dirDown: 'anba',
    dirLeft: 'goch',
    dirRight: 'dwat',
    pluginDisabledBody: 'Reaktive li nan Paramèt → Pwogram konpleman pou fè panèl la retounen.',
    editTitle: 'Dispozisyon',
    editHint: 'Chwazi yon dispozisyon, oswa trennen panèl ant zòn yo. Klike ak bouton dwat sou yon zòn pou divize.',
    reset: 'Reyinisyalize',
    templates: 'Modèl',
    custom: 'Pèsonalize',
    newGridLayout: 'Nouvo dispozisyon kadriyaj',
    saveCurrentAs: 'Sove aranjman aktyèl la kòm yon modèl',
    nameLayoutPlaceholder: 'Nonmen dispozisyon sa a…',
    zoneEditorTitle: 'Editè zòn',
    editorHintPre: 'klike pou divize ·',
    editorHintPost: 'ranvèse liy lan · trennen atravè zòn yo pou fusionnen · trennen kwen pataje yo pou redimansyone',
    templateColumns: 'Kolòn',
    templateRows: 'Ranje',
    templateGrid: 'Kadriyaj',
    templatePriority: 'Priyorite',
    saveApply: 'Sove epi aplike',
    notExpressible: 'aranjman sa a antre youn nan lòt (tankou woulèt papye) — li poko ka eksprime kòm divizyon enbrike',
    split: dir => `Divize ${dir}`,
    move: dir => `Deplase ${dir}`,
    pluginDisabled: pluginId => `Grefon "${pluginId}" dezaktive`,
    missingPane: paneId => `panno ki manke: ${paneId}`,
    deletePreset: name => `Efase ${name}`,
    zoneTag: index => `zòn ${index}`,
    mergeZones: count => `Fizyone ${count} zòn`,
    customZoneName: count => `Pèsonalize ak ${count} zòn`,
    layoutNamePlaceholder: fallback => `Non aranjman an (${fallback})`,
    zoneCount: count => `${count} zòn`
  },
  assistant: {
    thread: {
      loadingSession: 'Chaje sesyon',
      showEarlier: 'Montre mesaj anvan yo',
      loadingResponse: 'OpenAmer ap chaje yon repons',
      thinking: 'Ap reflechi',
      copy: 'Kopye',
      refresh: 'Rafrechi',
      moreActions: 'Plis aksyon',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Jodi a, ${time}`,
      yesterday: time => `Yè, ${time}`,
      branchNewChat: 'Branch nan nouvo chat',
      dismissError: 'Met erè deyò',
      readAloudFailed: 'Lis solèy la pa t reyalize',
      preparingAudio: 'Prepare akousti...',
      stopReading: 'Anpeche lis',
      readAloud: 'Lis solèy la',
      editMessage: 'Modify mesaj la',
      expandMessage: 'Elong mesaj la',
      scrollToBottom: 'Deplase wòp ba fon',
      stop: 'Arrèt',
      restorePrevious: 'Ranplase pwen te deja a',
      restoreCheckpoint: 'Ranplase pwen a',
      restoreFromHere: 'Ranplase pwen a — relance nan kesyon sa a',
      restoreTitle: 'Ranplase nan pwen sa a?',
      restoreBody: 'Tout apre kesyon sa a retire nan konvèsasyon an, e kesyon la ap remanse nan men an.',
      restoreConfirm: 'Ranplase & relance',
      restoreNext: 'Ranplase pwochen pwen a',
      goForward: 'Ale nan avan',
      sendEdited: 'Voye mesaj edite',
      attachingFile: 'Ap apoze…'
    },
    tool: {
      titles: {
        browser_fill: {
          pendingAction: 'Ap ranpli',
          done: 'Plase champ fòm',
          pending: 'Plase champ fòm'
        },
        browser_navigate: {
          done: 'Paj ouvè',
          pending: 'Ap ouvri paj',
          pendingAction: 'Ap ouvri'
        },
        browser_snapshot: {
          done: 'Foto paj kaptire',
          pending: 'Ap kaptire foto paj',
          pendingAction: 'Ap kaptire'
        },
        browser_take_screenshot: {
          done: 'Foto ekran kaptire',
          pending: 'Ap kaptire foto ekran',
          pendingAction: 'Ap kaptire'
        },
        browser_type: {
          done: 'Te tape sou paj',
          pending: 'Ap tape sou paj',
          pendingAction: 'Ap tape'
        },
        clarify: {
          done: 'Te poze yon kesyon',
          pending: 'Ap poze yon kesyon',
          pendingAction: 'Ap poze'
        },
        cronjob: {
          done: 'Travay cron',
          pending: 'Ap pwograme travay cron',
          pendingAction: 'Ap pwograme'
        },
        edit_file: {
          done: 'Fichye modifye',
          pending: 'Ap modifye fichye',
          pendingAction: 'Ap modifye'
        },
        execute_code: {
          done: 'Kòd egzekite',
          pending: 'Ap ekzekite script',
          pendingAction: 'Ap ekzekite script'
        },
        image_generate: {
          done: 'Imaj jenere',
          pending: 'Ap jenere imaj',
          pendingAction: 'Ap jenere'
        },
        list_files: {
          done: 'Fichye liste',
          pending: 'Ap liste fichye',
          pendingAction: 'Ap liste'
        },
        patch: {
          done: 'Fichye patche',
          pending: 'Ap patche fichye',
          pendingAction: 'Ap patche'
        },
        read_file: {
          done: 'Fichye li',
          pending: 'Ap li fichye',
          pendingAction: 'Ap li'
        },
        search_files: {
          done: 'Fichye rechèche',
          pending: 'Ap rechèche fichye',
          pendingAction: 'Ap rechèche'
        },
        browser_click: {
          done: 'Klike yon eleman peje',
          pending: 'K ap klike yon eleman peje',
          pendingAction: 'K ap klike'
        },
        session_search_recall: {
          done: 'Chèche istwa sesyon',
          pending: 'K ap chèche istwa sesyon',
          pendingAction: 'K ap chèche'
        },
        terminal: {
          done: 'Fè komand',
          pending: 'K ap fè komand',
          pendingAction: 'K ap ale'
        },
        todo: {
          done: 'Petoye todo',
          pending: 'Ap petoye todo',
          pendingAction: 'Ap petoye'
        },
        vision_analyze: {
          done: 'Imaj analize',
          pending: 'Ap analize imaj',
          pendingAction: 'Ap analize'
        },
        web_extract: {
          done: 'Lis pejie',
          pending: 'Ap lis pejie',
          pendingAction: 'Ap lis'
        },
        web_search: {
          done: 'Kache web',
          pending: 'Ap kache web',
          pendingAction: 'Ap kache'
        },
        write_file: {
          done: 'Fichier edite',
          pending: 'Ap edite fichier',
          pendingAction: 'Ap edite'
        }
      },
      code: 'Kòd',
      copyCode: 'Kopie kòd',
      renderingImage: 'Wè imaj la',
      copyOutput: 'Kopie soukond',
      copyCommand: 'Kopie kòmand',
      copyContent: 'Kopie kontan',
      copyUrl: 'Kopie URL',
      copyResults: 'Kopi rezilta',
      copyQuery: 'Kopi kesyon',
      copyFile: 'Kopi fichy',
      copyPath: 'Kopi pafò',
      outputAlt: 'Sortie aparèy',
      rawResponse: 'Réponse klè',
      copyActivity: 'Kopi aktivite',
      recoveredOne: 'Rekouvre apre 1 etap ki te echè',
      recoveredMany: count => `Reprann apre ${count} etap echwe`,
      failedOne: '1 etap ki te echè',
      failedMany: count => `${count} etap echwe`,
      statusRunning: 'K ap mache',
      statusError: 'Erè',
      statusRecovered: 'Rekouvre',
      statusDone: 'Fin',
      actions: {
        read: 'Lire',
        reading: 'Ap lire',
        opened: 'Ouver',
        opening: 'Ouver',
        failedToOpen: 'Pa kapab ouvè',
        searched: 'Chache',
        searching: 'Ap chache',
        ran: 'Li te ale',
        running: 'K ap ale',
        ranCode: 'Li te ale kòd la',
        runningCode: 'Skripte'
      },
      prefixes: {
        browser: 'Navigatè',
        web: 'Wèb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ap egzekite ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ap egzekite ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway pa konekte',
      sendFailed: 'Pa kapab voye repons apwouveman',
      run: 'Lanse',
      command: 'Kòmand',
      moreOptions: 'Plis opsyon apwouveman',
      allowSession: 'Pemèt kesyon sa a',
      alwaysAllowMenu: 'Toujou pemèt…',
      jumpToApproval: 'Nesesite apwouveman',
      reject: 'Refize',
      alwaysTitle: 'Toujou fè kòmand sa a?',
      alwaysDescription: pattern =>
        `Sa ajoute modèl “${pattern}” nan lis otorizasyon pèmanan ou (~/.openamer/config.yaml). OpenAmer p ap mande w ankò pou kòmand konsa — ni nan sesyon sa a ni nan okenn lòt sesyon.`,
      alwaysAllow: 'Toujou fè'
    },
    clarify: {
      notReady: 'Kòmansman la pa pare toujou',
      gatewayDisconnected: 'OpenAmer gateway pa konekte',
      sendFailed: 'Pa kapab voye repons kòmansman',
      loadingQuestion: 'Kerek kesyon…',
      other: 'Lòt (tape repons ou)',
      placeholder: 'Tape repons ou…',
      skip: 'Sklis',
      skipped: 'Sklis',
      continueLabel: 'Kontinye',
      lateAnswer: (question, choice) => `Repons pou "${question}" — repons mwen: ${choice}`,
      lateAnswerTip: 'Prepare repons sa a kòm yon mesaj an nesesit',
      lateAnswerHint: 'Sa prompt la pa tann avè pi. Chwazi yon opsyon pou prepare l kòm yon mesaj an nesesit.'
    }
  },
  desktop: {
    noClipboardImage: 'Pa jwenn okenn imaj nan klipbòd la',
    clipboardPasteFailed: 'Kole nan klipbòd la echwe',
    dropFiles: 'Depoze fichye',
    handoff: {
      pickPlatform: 'Chwazi yon destinasyon',
      timedOut: 'Tan an pase pandan n ap tann pòtay la. Èske `openamer gateway` ap kouri?',
      success: platform => `Transfere bay ${platform}. Rekòmanse isit la nenpòt lè.`,
      systemNote: platform => `↻ Transfere bay ${platform} — rekòmanse isit la nenpòt lè.`,
      failed: error => `Transfè a echwe: ${error}`
    },
    audioReadFailed: 'Pa kapab li jere oud anrejistre',
    sessionUnavailable: 'Sesyon pa disponib',
    createSessionFailed: 'Pa kapab kreye yon nouvo sesyon',
    promptFailed: 'Prompt ech de',
    providerCredentialRequired: 'Ajoute yon sèlti pwovayè anvan ou voye premye mesaj ou.',
    emptySlashCommand: 'Kòmand slash vè',
    desktopCommands: 'Kòmand deskop',
    skillCommandsAvailable: count => `${count} kòmand konpetans disponib.`,
    warningLine: message => `avètisman: ${message}`,
    yoloArmed: 'YOLO arme pou chat sa a',
    yoloOff: 'YOLO desaktive',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pou sesyon sa a`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Pa kapab chanje YOLO',
    profileStatus: current =>
      `Pwofil: ${current}. Sèvi ak /profile <non> oswa selektè "Nouvo sesyon" an pou kòmanse yon konvèsasyon nan yon lòt pwofil.`,
    unknownProfile: 'Profile inconnou',
    noProfileNamed: (target, available) => `Pa gen pwofil ki rele "${target}". Sa ki disponib: ${available}`,
    newChatsProfile: name => `Nouvo konvèsasyon yo ap itilize pwofil ${name}.`,
    setProfileFailed: 'Echè mete profile a',
    sttDisabled: 'Souf sou tèks pa desaktive nan sekans.',
    stopFailed: 'Arret pa kapab',
    regenerateFailed: 'Renouvli pa kapab',
    editFailed: 'Edite pa kapab',
    resumeFailed: 'Repanm pa kapab',
    resumeStrandedTitle: 'Pa kapab louvri sesyon sa a',
    resumeStrandedBody:
      'Koneksyon nan sesyon sa a te ech de epi reèt automatik la te bay up. Verifyke ke gateway la ap kòmanse, lèsa eseye ankò.',
    resumeRetry: 'Esaie ankò',
    nothingToBranch: 'Pa gen bagay pou branchan',
    branchNeedsChat: 'Kòmanse oswa repwann yon chit anvan ou branchan.',
    sessionBusy: 'Sesyon an peye',
    branchStopCurrent: 'Sispann turn an kouye anvan ou branchan chit sa a.',
    branchNoText: 'Mesaj sa a pa gen tekst pou branchan.',
    branchTitle: n => `Bouyon: Branch #${n}`,
    branchFailed: 'Branchan fè pè',
    deleteFailed: 'Supprime fè pè',
    archived: 'Arkivye',
    archiveFailed: 'Arkivye fè pè',
    cwdChangeFailed: 'Chanje kote travay fè pè',
    cwdStagedTitle: 'Kote travay apeprè',
    cwdStagedMessage: 'Redemarre backend deskop pou itilize chanje kote travay nan sesyon aktif sa a.',
    modelSwitchFailed: 'Chanje modè fè pè',
    sessionExported: 'Sesyon eksporte',
    sessionExportFailed: 'Pa kapab eksporte sesyon',
    imageSaved: 'Imaj ken',
    downloadStarted: 'Telechaje kòm byen kòmanse',
    restartToUseSaveImage: 'Redemarre OpenAmer Desktop pou itilize Sann Imaj.',
    restartToSaveImages: 'Redemarre OpenAmer Desktop pou benn imaj yo',
    imageDownloadFailed: 'Imaj tél ekoul',
    openImage: 'Louvri imaj',
    downloadImage: 'Telechaje imaj',
    savingImage: 'M ap kenbe imaj',
    imagePreviewFailed: 'Imaj apery ekoul',
    imageAttach: 'Konekte imaj',
    imageWriteFailed: 'Pa kapab ekri imaj sou disk la.',
    imageAttachFailed: 'Konekte imaj ekoul',
    attachImages: 'Konekte imaj yo',
    clipboard: 'Klepre'
  },
  errors: {
    genericFailure: 'Yon bagay mal pase',
    boundaryTitle: 'Yon bagay kase nan entèfas la',
    boundaryDesc: 'Vi a rankontre yon erè inatandi. Chat ou yo ak paramèt ou yo an sekirite.',
    reloadWindow: 'Rechaje fenèt la',
    openLogs: 'Louvri jounal yo'
  },
  ui: {
    search: {
      clear: 'Efase rechèch la'
    },
    pagination: {
      label: 'pajinasyon',
      previous: 'Anvan',
      previousAria: 'Ale nan paj anvan an',
      next: 'Swivan',
      nextAria: 'Ale nan paj swivan an'
    },
    sidebar: {
      title: 'Bà lateral',
      description: 'Montre bà lateral mobil la.',
      toggle: 'Baskile bà lateral'
    }
  },
  preview: {
    tab: 'Apèsi',
    closeOthers: 'Fèmen lòt yo',
    closeToRight: 'Fèmen sou bò dwat',
    closeAll: 'Fèmen tout',
    closePane: 'Fèmen panèl apèsi a',
    loading: 'Ap chaje apèsi a',
    unavailable: 'Apèsi pa disponib',
    opening: 'Ap ouvri...',
    hide: 'Kache',
    openPreview: 'Ouvri apèsi',
    openInBrowser: 'Ouvri nan navigatè',
    sourceLineTitle: 'Klike pou chwazi · shift-click pou pwolonje · trennen nan konpozitè a',
    source: 'SOUS',
    renderedPreview: 'APÈSI',
    diff: 'DIF',
    unknownSize: 'gwosè enkoni',
    binaryTitle: 'Sa sanble ak yon fichye binè',
    largeTitle: 'Fichye sa a gwo',
    previewAnyway: 'Apèsi kanmenm',
    truncated: 'Ap montre premye 512 KB.',
    noInlineTitle: 'Pa gen apèsi an liy',
    edit: 'Modifye',
    editing: 'Ap modifye',
    unsavedChanges: 'Chanjman ki pa anrejistre',
    diskChangedTitle: 'Fichye chanje sou disk la',
    diskChangedBody:
      'Fichye sa a chanje depi ou ouvri l. Ekraze l ak vèsyon ou a, oswa abandone chanjman ou yo epi rechaje?',
    linkHint: '⌘/Ctrl-click pou panèl apèsi a',
    closeTab: label => `Fèmen ${label}`,
    binaryBody: label => `Apèsi ${label} ka montre tèks ki pa lizib.`,
    largeBody: (label, size) => `${label} se ${size}. OpenAmer ap montre sèlman premye 512 KB yo.`,
    noInlineBody: mimeType => `Ou ka toujou mete ${mimeType || 'This file type'} kòm kontèks.`,
    saveFailed: message => `Pa t kapab anrejistre: ${message}`,
    overwrite: 'Ranplase',
    discardReload: 'Jete & recharge',
    console: {
      deselect: 'Deseleksyone entrè',
      select: 'Seleksyone entrè',
      copyFailed: 'Pa kapab kopie imè konsòl',
      copyEntry: 'Kopiyè sa entrè',
      sendEntry: 'Voye sa entrè nan chit',
      messages: count => `${count} mesaj konsòl`,
      resize: 'Redim prezèn konsòl',
      title: 'Konsòl prezèn',
      selected: count => `${count} chwazi`,
      sendToChat: 'Voye nan chat',
      copySelected: 'Kopi seleksyone nan clipboard',
      copyAll: 'Kopi tout nan clipboard',
      copy: 'Kopi',
      clear: 'Netwaye',
      empty: 'Pa gen okenn mesaj sou konsòl ankò.',
      promptHeader: 'Konsòl prevwa:',
      sentTitle: 'Voye te nan chat',
      sentMessage: count => `${count} antre jounal ${count === 1 ? 'y' : 'ies'} ajoute nan editè mesaj la`
    },
    web: {
      appFailedToBoot: 'Prevwa aplikasyon te echoule pou kòmanse',
      serverNotFound: 'Servyè pa jwenn',
      failedToLoad: 'Prevwa te echoule pou chaj',
      tryAgain: 'Eseye ankò',
      restarting: 'OpenAmer ap redebrile...',
      askRestart: 'Mand OpenAmer redebrile servyè a',
      lookingRestart: taskId => `OpenAmer ap chèche yon sèvè apèsi pou rekòmanse (${taskId})`,
      restartingTitle: 'Redebrile servyè prevwa a',
      restartingMessage: 'OpenAmer ap travay nan fons. Gade konsòl prevwa a pou pwogrè.',
      startRestartFailed: message => `Pa t kapab kòmanse rekòmanse sèvè a: ${message}`,
      restartFailed: 'Redebrile servyè a te echoule',
      hideConsole: 'Kache konsòl prevwa a',
      showConsole: 'Montre konsòl prevwa a',
      hideDevTools: 'Kache DevTools prevwa a',
      openDevTools: 'Louvri DevTools Aperçu',
      finishedRestarting: message => `OpenAmer fin rekòmanse sèvè apèsi a${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Rekòmanse sèvè a echwe: ${message}`,
      unknownError: 'Erè ki konon',
      restartedTitle: 'Miserver Preview pa ravwaz',
      reloadingNow: 'Rechaje preview a kounye a.',
      restartFailedTitle: 'Preview pa t reyalize ravwaz',
      restartFailedMessage: 'OpenAmer pa t ka ravwaz server la.',
      stillWorking:
        'OpenAmer toujou travay, men pa gen yon rezilta ravwaz poko. Komanda server la ka k ap fonksyone nan vant.',
      workspaceReloading: 'Espace travay si chanje, rechaje preview a',
      fileChanged: url => `Fichye a chanje, ap rechaje apèsi a: ${url}`,
      filesChanged: (count, url) => `${count} chanjman nan fichye yo, ap rechaje apèsi a: ${url}`,
      watchFailed: message => `Pa t kapab siveye fichye apèsi a: ${message}`,
      moduleMimeDescription:
        'Module scripts yo peye ak MIME ki pa kòrèk. Sa gen anjeneral yon static file server ap peye yon Vite/React app anplis pase dev server pwojekt la.',
      loadFailedConsole: (code, message) => `Chajman echwe${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Paj preview la pa kapab yon.',
      openTarget: url => `Louvri ${url}`,
      fallbackTitle: 'Aperçu'
    }
  },
  language: {
    label: 'Langwè',
    description: 'Chwazi langwè pou antès lapo.',
    saving: 'Enregistman langwè…',
    saveError: 'Mise a jour langwè a raté.',
    switchTo: 'Chanje langwè',
    searchPlaceholder: 'Rechèch langwè…',
    noResults: 'Pa gen langwè trouvé.'
  },
  onboarding: {
    featuredPitch: 'Yon abònman, plis pase 300 modèl frontier — fason rekòmande pou kouri OpenAmer',
    fireworksPitch: 'API modèl dirèk — modèl frontier ki aloje pa Fireworks',
    openRouterPitch: 'Yon kle, plizyè santèn modèl — yon default solid',
    apiKeyOptions: {
      fireworks: {
        short: 'API modèl dirèk',
        description: 'Aksè dirèk a modèl ki aloje pa Fireworks AI.'
      },
      openrouter: {
        short: 'yon kle, anpil modèl',
        description: 'Alòje plizyè santèn modèl dèyè yon sèl kle. Bon default pou nouvo enstalasyon.'
      },
      openai: {
        short: 'Modèl klas GPT',
        description: 'Aksè dirèk a modèl OpenAI.'
      },
      gemini: {
        short: 'Modèl Gemini',
        description: 'Aksè dirèk a modèl Google Gemini.'
      },
      xai: {
        short: 'Modèl Grok',
        description: 'Aksè dirèk a modèl xAI Grok.'
      },
      local: {
        short: 'Alòje tèt ou',
        description:
          'Dirije OpenAmer sou yon pwen final lokal oswa alòje tèt ou ki konpatib ak OpenAI (vLLM, llama.cpp, Ollama, elatriye).'
      }
    },
    backToSignIn: 'Retounen pou konekte',
    getKey: 'Jwenn yon kle',
    replaceCurrent: 'Ranplase valè aktyèl la',
    pasteApiKey: 'Kole kle API a',
    localApiKeyPlaceholder: 'Kle API (opsyonèl — sèlman si pwen final ou mande youn)',
    couldNotSave: 'Pa t kapab sove kredansyèl la.',
    connecting: 'Ap konekte',
    update: 'Mizajou',
    flowSubtitles: {
      pkce: 'Li louvri navigatè ou pou konekte, epi kontinye isit la',
      device_code: 'Louvri yon paj verifikasyon nan navigatè ou — OpenAmer konekte otomatikman',
      external: 'Konekte yon sèl fwa nan tèminal ou, epi retounen pou chat'
    },
    signInFailed: 'Koneksyon echwe. Eseye ankò.',
    pickDifferentProvider: 'Chwazi yon founisè diferan',
    authorizeThere: 'Otorizasyon OpenAmer la la',
    copyAuthCode: 'Kopye kòd otorizasyon an epi kole li anba a.',
    pasteAuthCode: 'Kole kòd otorizasyon an',
    reopenAuthPage: 'Re-louvri paj otorizasyon an',
    reopenSignInPage: 'Re-louvri paj koneksyon an',
    waitingAuthorize: 'Ap tann ou pou otorize...',
    signedIn: 'Mwen konekte',
    reopenVerification: 'Re-louvri paj verifikasyon an',
    copy: 'Kopye',
    defaultModel: 'Modèl default',
    freeTier: 'Tier gratis',
    headerTitle: 'Ann fè w mete ak OpenAmer Agent',
    headerDesc: 'Konekte yon founir modè pou kòmanse chitay. Nou anpil opsyon pran yon klik.',
    preparingInstall: 'OpenAmer ap fini instalasyon. Sa anjeneral pran pase yon minit nan premye ekzekision.',
    starting: 'Kòmanse OpenAmer…',
    lookingUpProviders: 'Chèche founir modè...',
    collapse: 'Koupe',
    otherProviders: 'Lwen founir modè',
    haveApiKey: 'M gen yon kle API',
    chooseLater: 'M ap chwazi yon founir modè plus tard',
    recommended: 'Rekomande',
    connected: 'Konekte',
    startingSignIn: provider => `Kòmanse koneksyon pou ${provider}...`,
    verifyingCode: provider => `Ap verifye kòd ou avèk ${provider}...`,
    connectedProvider: provider => `${provider} konekte`,
    connectedPicking: provider => `${provider} konekte. Ap chwazi yon modèl pa defo...`,
    signInWith: provider => `Konekte avèk ${provider}`,
    openedBrowser: provider => `Nou louvri ${provider} nan navigatè w la.`,
    autoBrowser: provider =>
      `Nou louvri ${provider} nan navigatè w la. Otorize OpenAmer la epi w ap konekte otomatikman — pa gen anyen pou kopye ni kole.`,
    externalPending: provider =>
      `${provider} konekte atravè pwòp CLI li. Egzekite kòmand sa a nan yon tèminal, apre sa retounen epi chwazi "Mwen konekte":`,
    deviceCodeOpened: provider => `Nou louvri ${provider} nan navigatè w la. Antre kòd sa a la:`,
    pro: 'Pwo',
    free: 'Gratis',
    price: (input, output) => `${input} antre / ${output} sòti pou chak milyon jeton`,
    change: 'Chanje',
    startChatting: 'Kòmanse',
    docs: provider => `Dokimantasyon ${provider}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rannaj lojisyèl aktif — ekran distan detekte (${reason}). Akselerasyon GPU dezaktive pou evite flikè.`
  },
  skills: {
    tabSkills: 'Abilite',
    tabToolsets: 'Kwas',
    tabMcp: 'MCP',
    tabHub: 'Breg Kè',
    all: 'Tout',
    searchSkills: 'Chache abilite...',
    searchToolsets: 'Chache kwas...',
    refresh: 'Renouvle abilite',
    refreshing: 'Ap renouvle abilite',
    loading: 'Ap louvri kapasite...',
    noSkillsTitle: 'Pa gen abilite',
    noSkillsDesc: 'Eseye yon chache plat oswa yon kategori diferan.',
    noToolsetsTitle: 'Pa gen kwas',
    noToolsetsDesc: 'Eseye yon chache plis plat.',
    noDescription: 'Pa gen deskripsyon.',
    configured: 'Konfigire',
    needsKeys: 'Bezwen kle',
    visionModelHint:
      'Sèvi sou konfigirasyon modèl òganal ou — modèl ki kapab imaj la chwazi l la, pa paske pwovider la la.',
    visionModelLink: 'Chwazi modèl vizyon nan Paramèt → Modèl',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} gwoup zouti aktive`,
    configureToolset: label => `Konfigire ${label}`,
    toggleToolset: label => `Aktive oswa dezaktive gwoup zouti ${label}`,
    skillsLoadFailed: 'Chaj yo te echèj',
    toolsetsRefreshFailed: 'Tool yo te echèj wòpdat',
    skillEnabled: 'Chaj aktive',
    skillDisabled: 'Chaj desaktive',
    toolsetEnabled: 'Tool aktive',
    toolsetDisabled: 'Tool desaktive',
    appliesToNewSessions: name => `${name} aplike pou nouvo sesyon yo.`,
    failedToUpdate: name => `Pa t kapab mete ${name} ajou`,
    sortMostUsed: 'Pi souvan',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Pi souvan',
    sortLeastUsedAsc: '↑ Pi mal itil',
    enableAll: 'Aktive tout',
    disableAll: 'Desaktive tout',
    disableUnused: 'Desaktive sa ki pa itil',
    bulkUpdated: count => `Mete ${count} ${count === 1 ? 'item' : 'items'} ajou pou nouvo sesyon yo.`,
    bulkNoChange: 'Rien pou chanje.',
    usageCount: count => `itilize ${count}×`,
    provenance: {
      agent: 'Anvlize',
      bundled: 'Natif',
      hub: 'Kèb'
    },
    emptyNoneFound: noun => `Pa jwenn okenn ${noun}`,
    emptyNothingMatches: query => `Pa gen anyen ki koresponn ak “${query}”.`,
    emptyNoneAvailable: noun => `Pa gen ${noun} disponib ankò.`,
    changesApplyNewSessions: 'Chanj yo ap plikye pou sesyonn nouvo.',
    skillUpdated: 'Kalè te yonjik',
    edit: 'Modifye',
    archive: 'Anrejistre',
    skillArchivedTitle: 'Kalè anrejistre',
    skillArchivedMessage: 'Restorab via openamer kiltè restouer.',
    hub: {
      searchPlaceholder: 'Chèche nan kèb kalè',
      search: 'Chèche',
      searching: 'Ap chèche...',
      connectingHubs: 'Ap konekte ak kèb kalè...',
      connectedHubs: 'Kèb ki konekte :',
      featured: 'Kalè akesson',
      landingHint: 'Chèche kèb pou bwas kalè instalabl nan ofisyèl index, GitHub, ak sous komiyonè.',
      noResults: 'Pa gen kalè konbyen nan kèb.',
      resultCount: (count, ms) => `${count} rezilta${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tan an fini: ${sources}`,
      installed: 'Yonjye',
      install: 'Instale',
      installing: 'Ap instal...',
      uninstall: 'Retire',
      uninstalling: 'Retire...',
      updateAll: 'Yonjik yonjye',
      updating: 'M ap mete...',
      preview: 'Avan',
      scan: 'Eskane',
      scanning: 'Eskane...',
      close: 'Fèmen',
      files: 'Dosye',
      noReadme: 'Sa abilit la pa gen avan SKILL.md.',
      trust: {
        builtin: 'Natif',
        trusted: 'Itil',
        community: 'Kominote'
      },
      verdictSafe: 'Sekir',
      verdictCaution: 'Konfyans',
      verdictDangerous: 'Mawtif',
      policyAllow: 'Installe akè',
      policyAsk: 'Reviye anvan mete',
      policyBlock: 'Installe bloke pa politik',
      findings: count => `${count} dekouvèt${count === 1 ? '' : 's'}`,
      noFindings: 'Pa gen okenn trouvman sekirite.',
      installStarted: name => `Enstalasyon ${name}...`,
      uninstallStarted: name => `Dezenstalasyon ${name}...`,
      updateStarted: 'M ap mete abilitis ki deja mete...',
      actionFailed: 'Aksyon abilite te eche',
      actionLog: 'Jounal aksyon',
      loadFailed: 'Skill hub pa t kapab chwazi',
      previewFailed: 'Skill preview pa t kapab',
      scanFailed: 'Eseye sekirite pa t kapab',
      searchFailed: 'Chèche nan Hub pa t kapab'
    },
    tabPlugins: 'Pligin',
    searchPlugins: 'Chache pligin...',
    pluginsCount: n => `${n} plugin yo`,
    pluginsEmptyTitle: 'Pa gen okenn pligin ki jwenn',
    pluginsEmptyDesc: 'Enstale youn nan yon depo Git anwo a — pligin ajan yo rete inaktif jiskaske yo aktive.',
    pluginsNoMatch: 'Pa gen okenn pligin ki koresponn ak rechèch sa a',
    pluginsLoadFailed: 'Pa t posib chaje pligin yo',
    pluginsInstall: 'Enstale',
    pluginsInstallOk: name => `Pligin "${name}" enstale`,
    pluginsInstallFailed: 'Enstalasyon an echwe',
    pluginsInstallPlaceholder: 'pwopriyetè/repo oswa https://github.com/pwopriyetè/repo',
    pluginsRescan: 'Re-skane',
    pluginsRescanFailed: 'Re-skan an echwe',
    pluginsStatusDisabled: 'dezaktiye',
    pluginsStatusEnabled: 'aktive',
    pluginsSearchFailed: 'Rechèch GitHub la echwe',
    pluginsDiscoverAction: query => `Chache "${query}" sou GitHub`,
    pluginsDiscoverResults: (n, query) => `Depo ${n} ki gen etikèt openamer-plugin pou "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Anyen sou GitHub pou "${query}" — rechèch la jwenn sèlman depo ki gen tèm openamer-plugin nan, epi rechèch GitHub san otantifikasyon limite. Enstale yon pwopriyetè/repo egzak anwo a olye de sa.`,
    pluginsStatusInactive: 'inaktif',
    pluginsToggleFailed: 'Pa t posib chanje eta pligin nan'
  },
  starmap: {
    title: 'Mèmwa Grafi',
    subtitle: (nodes, clusters) => `${nodes} konpetans nan ${clusters} kategori`,
    close: 'Fèm Mèmwa Grafi',
    refresh: 'Rafreh',
    memory: 'Mèmwa',
    filterAll: 'Tout',
    filterUsed: 'Itilize',
    filterLearned: 'Anè',
    viewGraph: 'Grafi',
    loadFailed: 'Pa kapab chwazi mèmwa grafi',
    loading: 'K ap chwazi…',
    emptyTitle: 'Pa janm an aprann',
    emptyDesc: 'Pou OpenAmer bati fèb syans ak mèmwa pou travay ou, yo ap apare la.',
    share: 'Patije Map',
    shareHint:
      'Kopiyate kòd la pou patije map sa a, oswa pote yon pou chwazi. Li sèlman incliz layout la, pa mèmwa ou oswa tekst fèb ou.',
    shareTitle: 'I mete / eksporte Map',
    sharePlaceholder: 'Pote yon kòd map…',
    copy: 'Kopye kòd map la',
    copied: 'Kopiye!',
    importMap: 'Enpòte yon map',
    importBtn: 'Charger',
    importEmpty: 'Pèmèt yon kòd map pou li tél.',
    importSuccess: nodes => `Chaje yon kat ki gen ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Map enpòté',
    resetToMine: 'Retounen nan map mwen'
  },
  agents: {
    close: 'Fèmen ajans yo',
    title: 'Lage pye bwa',
    subtitle: 'Aktivite sub-agèn anvan pou turn kour la.',
    emptyTitle: 'Pa gen sub-agèn anvan',
    emptyDesc: 'Lè yon turn deleye travay, zan-agèn yo wè pwogès yo isit la.',
    running: 'K ap fè',
    failed: 'Echou',
    done: 'Fin',
    streaming: 'Wèt',
    files: 'Fich',
    moreFiles: count => `+${count} lòt fichye`,
    delegation: index => `Delegasyon ${index}`,
    workers: count => `${count} travayè`,
    workersActive: count => `${count} aktif`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktif`,
    failedCount: count => `${count} echwe`,
    toolsCount: count => `${count} zouti`,
    filesCount: count => `${count} fichye`,
    updatedAgo: age => `mete ajou ${age}`,
    ageNow: 'Kounye',
    ageSeconds: seconds => `sa gen ${seconds} segonn`,
    ageMinutes: minutes => `sa gen ${minutes} minit`,
    ageHours: hours => `sa gen ${hours} èdtan`,
    ageDays: days => `sa gen ${days} jou`,
    durationSeconds: seconds => `${seconds} segonn`,
    durationMinutes: (minutes, seconds) => `${minutes} minit ${seconds} segonn`,
    tokens: value => `${value} jeton`
  },
  commandCenter: {
    close: 'Fèmen santiman komand',
    paletteTitle: 'Palèt komand',
    back: 'Retounen',
    searchPlaceholder: 'Chache sesyon, wè, ak aksyon',
    goTo: 'Ale nan',
    goToSession: 'Ale nan sesyon',
    branches: 'Branje',
    commands: 'Kòmans',
    startInBranch: branch => `Nouvo konvèsasyon nan ${branch}`,
    commandCenter: 'Sant Kòmans',
    appearance: 'Apariyans',
    settings: 'Seyinyo',
    changeTheme: 'Chanje tem',
    changeColorMode: 'Chanje mod koulè…',
    pets: {
      title: 'Pwason',
      placeholder: 'Chache pwason…',
      loading: 'Telechaje galeri Petdex…',
      error: 'Pa kapab rive galeri Petdex.',
      staleBackend: 'Restarte OpenAmer pou itilize pwason — backend la t ap anvan tèsa fè.',
      empty: 'Pa gen pwason ki koresponn.',
      turnOff: 'Kantive',
      turnOn: 'Aktive',
      installed: 'Iinstalle',
      generatedTag: 'Jenere',
      adoptFailed: 'Pa kapab adopte sa pet.',
      toggleFailed: 'Pa kapab chanje sa pet.',
      noneAvailable: 'Pa gen pets dispo — chwazi yon nan anba a pou enstale.'
    },
    generatePet: {
      title: 'Jenere yon pet',
      placeholder: 'Deskriye yon pet pou jenere…',
      promptHint: 'Tape yon deskripsyon, lèsa presse Enter pou koupe kat fason.',
      readyHint: 'Prese Enter pou koupe kat fason avè deskripsyon ou.',
      generate: 'Jenere',
      generating: 'Jenere…',
      retry: 'Eseye ankò',
      hatch: 'Laje',
      spawning: 'Pote…',
      hatching: 'Pwodui pet ou…',
      hatchingSub: 'M ap mete li viv…',
      hatched: 'Li lage!',
      hatchRow: (_state, done, total) => `Ap trase imaj ${done} sou ${total}…`,
      hatchComposing: 'M ap assemble li…',
      hatchSaving: 'Presi près li…',
      namePlaceholder: 'Nom pet ou',
      staleBackend: 'Mize OpenAmer pou jenere pets.',
      backgroundHint: 'Ou ka fè klozi a — OpenAmer ap avis ou lè li fin.',
      slowProviderHint: 'Sa ka pran plizyè minit.',
      remix: 'Remiks',
      remixConfirmTitle: 'Remiks sa gade a?',
      remixConfirmBody: 'Sa jenje yon set nouvo dra itilize sa a kòm kòmansman. Li ka pran plizyè minit.',
      genericError: 'Jenere a te fèlè — eseye ankò oswa chwazi yon sugestyon.',
      referenceImageTooLarge: 'Imaj referans lan twò gwo. Sèvi ak yon imaj anba 16 MB.',
      referenceImageInvalid: 'Pa kapab li li imaj referans sa a. Eseye yon PNG, JPG, WebP, oswa GIF.',
      adopt: 'Adopte',
      startOver: 'Kòmanse ankò'
    },
    installTheme: {
      title: 'Instal tèma…',
      pageTitle: 'Instal tèma',
      placeholder: 'Chache nan Market VS Code...',
      loading: 'Chache nan Market...',
      error: 'Pa kapab rive nan Market.',
      empty: 'Pa gen tèmas ki koresponn.',
      install: 'Instal',
      installing: 'Instalasyon...',
      installed: 'Instal',
      installs: count => `${count} enstalasyon`
    },
    settingsFields: 'Zòn paramèt',
    mcpServers: 'Serwè MCP',
    archivedChats: 'Chat yo arkivye',
    sections: {
      maintenance: 'Entretènman',
      sessions: 'Sesyon',
      system: 'Sistèm',
      usage: 'Itilizasyon'
    },
    sectionDescriptions: {
      maintenance: 'Diagnòstik, pwndediksyon, kourè, ak done memorie',
      sessions: 'Chèche ak jere sesyon yo',
      system: 'Estati, jounal, ak aksyon sistèm',
      usage: 'Token, kost, ak aktivite abilite sou tan'
    },
    nav: {
      newChat: {
        title: 'Nouvo sesyon',
        detail: 'Kòmanse yon sesyon nouvo'
      },
      settings: {
        title: 'Paramèt',
        detail: 'Konfigere OpenAmer imèn'
      },
      skills: {
        title: 'Kapabilite',
        detail: 'Abilite, ensyè, ak Serwè MCP'
      },
      messaging: {
        title: 'Meseaj',
        detail: 'Prepare Telegram, Slack, Discord, ak plis'
      },
      artifacts: {
        title: 'Artifakt',
        detail: 'Breg sou otorite jenere'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panèl sesyon',
        detail: 'Chache, panye, ak jere sesyon'
      },
      system: {
        title: 'Panèl sis',
        detail: 'Status gatewè, log, redebat/chanj'
      },
      usage: {
        title: 'Panèl itil',
        detail: 'Token, kost, ak aktivite abilite'
      }
    },
    providerNavigate: 'Navige',
    providerSessions: 'Sesyon',
    refresh: 'Renouvle',
    refreshing: 'Renouvle...',
    noResults: 'Pa gen rezilta ki k apwopriye.',
    pinSession: 'Panye sesyon',
    unpinSession: 'Depanje sesyon',
    exportSession: 'Ekspòde sesyon',
    deleteSession: 'Supprann sesyon',
    noSessions: 'Pa gen sesyon ankò.',
    gatewayRunning: 'Gatewè imèl k ap fonksyone',
    gatewayStopped: 'Gatewè imèl arrèt',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesyon aktif ${count}`,
    restartGateway: 'Redebat gatewè',
    gatewayRestartFailed: 'Redebat gatewè te echèk.',
    updateOpenAmer: 'Renouvle OpenAmer',
    actionRunning: 'Kòrèk',
    actionDone: 'Fè',
    actionFailed: 'Echè',
    actionStartedWaiting: 'Aksyon an kòmanse, tann estati...',
    loadingStatus: 'Ap louvri estati...',
    recentLogs: 'Dernyer log',
    noLogs: 'Pa gen log louvri ankò.',
    days: count => `${count}j`,
    statSessions: 'Sesyon',
    statApiCalls: 'API appèl',
    statTokens: 'Token nan/sorti',
    statCost: 'Est. kos',
    actualCost: cost => `reyèl ${cost}`,
    loadingUsage: 'Ap louvri itilize...',
    noUsage: period => `Pa gen itilizasyon nan ${period} dènye jou yo.`,
    retry: 'Eseye ankò',
    dailyTokens: 'Token isan jou',
    input: 'Antre',
    output: 'Sorti',
    noDailyActivity: 'Pa gen aktivite isan jou.',
    topModels: 'Modè ki pi bon',
    noModelUsage: 'Pa gen itilize modè ankò.',
    topSkills: 'Top abilite',
    noSkillActivity: 'Pa gen aktivite abilite ankò.',
    actions: count => `${count} aksyon`,
    logFile: 'Fichy jis',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filtrè lis jis...',
    maintenance: {
      runOps: 'Diagnòstik',
      doctor: 'Kòmanse doktè',
      doctorDesc: 'Kijan sante instalasyon, konfigasyon, ak founè',
      securityAudit: 'Adit sik',
      securityAuditDesc: 'Eseye konfigasyon ak abilite pou makèt risik',
      backup: 'Kreye pwonj',
      backupDesc: 'Zip konfigasyon, memwa, abilite, ak sesyon',
      debugShare: 'Pataje dedi',
      debugShareDesc: 'Telechè yon rapò redaji + lis, jwenn lyen ki peye (li ap efface nan 6h)',
      debugShareRunning: 'Telechè rapò dedi...',
      debugShareLinks: 'Pataje lyen',
      debugShareFailed: 'Pataje dedi te echè',
      copyLink: 'Kopi lyen',
      linkCopied: 'Lyen kopiye',
      curator: 'Kiltir abilite',
      curatorDesc: 'Revizyon anvan ki arkiv fèm konpetans kreye agen',
      curatorPaused: 'Pausye',
      curatorActive: 'Aktif',
      curatorDisabled: 'Desann',
      curatorLastRun: when => `Dènye ekzekisyon ${when}`,
      curatorNeverRan: 'Tou pa fè',
      pause: 'Pausye',
      resume: 'Repanm',
      runNow: 'Lanse nou',
      memoryData: 'Done memwa',
      memoryDataDesc: 'Fichye memwa natif ki pote nan chak seziyon',
      memoryProvider: name => `Founisè aktif: ${name}`,
      builtinMemory: 'Natif',
      memoryFile: 'Memwa agen (MEMORY.md)',
      userFile: 'Profil itilizatè (USER.md)',
      bytes: size => size,
      empty: 'Vlim',
      resetMemory: 'Reini memwa',
      resetUser: 'Reini profil',
      resetAll: 'Reini tout',
      resetConfirm: target => `Efase ${target}? Ou pa ka defèt sa.`,
      resetDone: files => `Efase ${files}.`,
      resetFailed: 'Echman reini memwa',
      actionStarted: name => `${name} demare — ap swiv jounal la...`,
      actionFailed: name => `${name} pa t ka demare`,
      running: 'Kou...',
      viewLog: 'Jounal aksyon'
    }
  },
  webhooks: {
    search: 'Chache webhook...',
    loading: 'Ap louvri webhook...',
    loadFailed: 'Webhook yo te pa kapab louvri.',
    subscriptions: (count: number) => `Abònman (${count})`,
    hint: 'Chanje abònman yo hot-reload lè resevè a ap mache. Abònman ki desaktive rejekte evèn ki soti.',
    empty: 'Pa gen abònman webhook ankò.',
    disabledTitle: 'Recep webhook desaktive',
    disabledBody:
      'Webhook yo se plazm pont poukòm. Pèmèt yo iskè pou aksepte evèn HTTP ki soti; chann chat sèlman nesesè lè abònman an delivere a nan Telegram, Discord, Slack, oswa yon kanòl.',
    enable: 'Active webhook yo',
    enabling: 'Aktive...',
    enabled: (name: string) => `Aktive: "${name}"`,
    disabled: (name: string) => `Dezaktive: "${name}"`,
    enableRow: 'Aktive',
    disableRow: 'Deaktive',
    delete: 'Supprime',
    deleting: 'Supprime...',
    deleted: 'Webhook supprimé',
    deleteTitle: 'Supprime webhook',
    deleteDescPrefix: 'Sa ap retire pou kontanman',
    deleteDescSuffix: '. Sa pa ka rete.',
    deleteFailed: (name: string) => `Echèk pou efase "${name}"`,
    toggleFailed: (name: string) => `Echèk pou mete ajou "${name}"`,
    newSubscription: 'Nouvelle abònman',
    restarting: 'Gateway redebrile...',
    restartNeeded: 'Webhooks yo aktive, men gateway la toujou bezwen yon redebrile anvan resevwa a ka sòri enlaj.',
    restartGateway: 'Redebrile gateway',
    restartingGateway: 'Redebrile...',
    restartFailed: (detail: string) => `Rekòmanse pòtay echwe${detail}`,
    enabledRestarting: 'Webhooks aktive; gateway redebrile...',
    all: '(tout)',
    deliverOnly: 'Delivè sèlman',
    createdTitle: 'Abònman kreye',
    createdSecretHint: 'Kopiy sekret la pwòp — li sèlman montre yon fwa.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Sik (monte yon fwa)',
    done: 'Kòman',
    fieldName: 'Non',
    fieldNamePlaceholder: 'tankou github-push',
    fieldDescription: 'Deskripsyon',
    fieldDescriptionPlaceholder: 'Kisa sa webhook an fè (opsyonèl)',
    fieldEvents: 'Evèn',
    fieldEventsPlaceholder: 'Lis ak virgule, kite bònn pou tout',
    fieldSkills: 'Abilite',
    fieldSkillsPlaceholder: 'Lis abili ak virgule (opsyonèl)',
    fieldDeliver: 'Liv a',
    fieldDeliverOnly: 'Liv payload sèlman',
    fieldPrompt: 'Elvwa',
    fieldPromptPlaceholder: 'Enstansyon pou ag an jere lè evèn sa a pase (opsyonèl)',
    nameRequired: 'Non obligatwa',
    create: 'Kreye',
    creating: 'Kreyasyon...',
    created: 'Krey',
    createFailed: (detail: string) => `Echèk pou kreye: ${detail}`,
    copy: 'Kopi',
    deliverOptions: {
      log: 'Jounal',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imèl',
      github_comment: 'Kòman GitHub'
    }
  },
  profiles: {
    close: 'Fèmen profil yo',
    nameHint: 'Letras minusk, chiffo, kèzil, ak anplifye. Dwe kòmanse ak yon litè oswa yon chiffo.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Chèche profil yo...',
    loading: 'Ap chaje profil yo...',
    newProfile: 'Nouvè profil',
    allProfiles: 'Tout profil',
    showAllProfiles: 'Montre tout profil',
    switchToProfile: name => `Chanje pou ${name}`,
    manageProfiles: 'Jere profil yo…',
    actionsFor: name => `Aksyon pou ${name}`,
    color: 'Koulè…',
    colorFor: name => `Koulè pou ${name}`,
    setColor: color => `Mete koulè ${color}`,
    autoColor: 'Oto',
    noProfiles: 'Pa gen profil ankò.',
    selectPrompt: 'Chwazi yon profil pou wè detay li.',
    refresh: 'Renouvle profil yo',
    refreshing: 'Ap renouvle profil yo',
    default: 'défòl',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'anviwònman',
    defaultBadge: 'Défòl',
    rename: 'Renom',
    renameMenu: 'Chanje nonm…',
    editSoul: 'Edite SOUL.md…',
    copySetup: 'Kopiyè prepare',
    copying: 'Kopiyan...',
    modelLabel: 'Modèl',
    skillsLabel: 'Abilite',
    notSet: 'Pa establi',
    soulDesc: 'Pwomp sistèm la ak enstraksyon sou pwason an ki boulje nan profil sa a.',
    soulOptional: 'opsyonèl',
    soulPlaceholder: mode => `Prompt sistèm / pèsonaj pou pwofil sa a.
Lè ou kite li vid, rete ak default ${mode}.`,
    soulPlaceholderCloned: 'Klo',
    soulPlaceholderEmpty: 'vide',
    unsavedChanges: 'Chanjman pa sankone',
    loadingSoul: 'Ap chèk SOUL.md...',
    emptySoul: 'SOUL.md vide — kòmanse ekri pwason...',
    saving: 'Sape...',
    saveSoul: 'Sape SOUL.md',
    deleteTitle: 'Efface profil?',
    deleteDescPrefix: 'Sa pral eface',
    deleteDescMid: 'e elimine pwodui li',
    deleteDescSuffix: 'dosye a. Sa pa kapab eta boule.',
    deleting: 'Ap efface...',
    createDesc: 'Profily yo independan OpenAmer envitman: config, skill, ak SOUL.md sipa.',
    nameLabel: 'Non',
    cloneFrom: 'Kloane nan',
    cloneFromNone: 'Okenn (boukannen)',
    cloneFromDesc: 'Kopiy config, skill, ak SOUL.md nan profil laj ki sèlcte.',
    cloneFromDefault: 'Kloane nan default',
    cloneFromDefaultDesc: 'Kopiy config, skill, ak SOUL.md nan profil default ou.',
    invalidName: hint => `Non pa valab. ${hint}`,
    nameRequired: 'Non an obligatwa.',
    creating: 'Ap fè...',
    createAction: 'Fè profil',
    renameTitle: 'Renom profil',
    renameDescPrefix: 'Renom la mete ajou nan direktwa profil la epi nen ki script wrapper nan',
    renameDescSuffix: '.',
    newNameLabel: 'Nouvo non',
    renaming: 'Renom...',
    created: 'Profil krey',
    renamed: 'Profil renom',
    deleted: 'Profil efase',
    setupCopied: 'Kòmansman kopiy',
    soulSaved: 'SOUL.md kenbe',
    failedLoad: 'Echè pou pa kapab louvri pwofiles',
    failedDelete: 'Echè pou pa kapab dezliye pwofile',
    failedCopy: 'Echè pou pa kapab kopi kòmand konfijasyon',
    failedLoadSoul: 'Echè pou pa kapab louvri SOUL.md',
    failedSaveSoul: 'Echè pou pa kapab enregistre SOUL.md',
    failedCreate: 'Echè pou pa kapab kreye pwofile',
    failedRename: 'Echè pou pa kapab renòm pwofile'
  },
  cron: {
    close: 'Fèmen cron',
    title: 'Mèch planifye',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Chèche mèch cron...',
    loading: 'Ap louvri mèch cron...',
    states: {
      enabled: 'Aktif',
      scheduled: 'Planifye',
      running: 'Kòrèk',
      paused: 'Paus',
      disabled: 'Desaktif',
      error: 'Erè',
      completed: 'Konplè'
    },
    deliveryLabels: {
      local: 'Sa aparèy',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imèl'
    },
    scheduleLabels: {
      daily: 'Pasi',
      weekdays: 'Andedan',
      weekly: 'Choul',
      monthly: 'Mwayen',
      hourly: 'Èdtan',
      'every-15-minutes': 'Chak 15 minit',
      custom: 'Koustom'
    },
    scheduleHints: {
      daily: 'Pati jou ak 9:00 AM',
      weekdays: 'End atravè Ven ak 9:00 AM',
      weekly: 'Chak End ak 9:00 AM',
      monthly: 'Premye jou nan chak mwayen ak 9:00 AM',
      hourly: 'A chit laj chak èdtan',
      'every-15-minutes': 'Chak 15 minit',
      custom: 'Syntax Cron oswa lang natirèl'
    },
    days: {
      '0': 'Alandvit',
      '1': 'End',
      '2': 'Tè',
      '3': 'Wèd',
      '4': 'Jèd',
      '5': 'Ven',
      '6': 'Sèdi',
      '7': 'Dime'
    },
    dayFallback: value => `jou ${value}`,
    everyDayAt: time => `Chak jou a ${time}`,
    weekdaysAt: time => `Jou semèn nan a ${time}`,
    everyDayOfWeekAt: (day, time) => `Chak ${day} a ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mwa sou jou ${dayOfMonth} a ${time}`,
    topOfHour: 'Nan debaz chak èdtan',
    everyHourAt: minute => `Chak èdtan a :${minute}`,
    newCron: 'Nouvo cron',
    emptyDescNew:
      'Planifye yon prompt pou l itron sou yon eksprè cron. OpenAmer ap itron li e bay rezilta a nan destinasyon ou chwazi.',
    emptyDescSearch: 'Eseye yon kesyon rechèch ki pi gwo.',
    emptyTitleNew: 'Pa gen travay planifye poko.',
    emptyTitleSearch: 'Pa gen koresponn',
    last: 'Pè:',
    next: 'Pwochen:',
    noRuns: 'Pa gen lans poko.',
    manage: 'Jere',
    showRuns: 'Montre lans yo',
    hideRuns: 'Kache lans yo',
    runHistory: 'Istwa lans yo',
    actionsFor: title => `Aksyon pou ${title}`,
    actionsTitle: 'Aksyon travay cron',
    resume: 'Kòmanse cron',
    pause: 'Pousyè cron',
    resumeTitle: 'Kòmanse',
    pauseTitle: 'Pousyè',
    triggerNow: 'Aksyon kounye a',
    edit: 'Edite cron',
    deleteTitle: 'Sispas cron mason?',
    deleteDescPrefix: 'Sa a va retire',
    deleteDescSuffix: 'Pou tout temp. Li va sispann ap fè li imedyatman.',
    deleting: 'Sispas...',
    resumed: 'Cron kontinye',
    paused: 'Cron pa kòn',
    triggered: 'Cron depo',
    deleted: 'Cron sipas',
    created: 'Cron kreye',
    updated: 'Cron mete ajou',
    failedLoad: 'Echè chaje cron masons',
    failedUpdate: 'Echè mete ajou cron mason',
    failedTrigger: 'Echè depo cron mason',
    failedDelete: 'Echè sipas cron mason',
    failedSave: 'Echè kenbe cron mason',
    editTitle: 'Edite cron mason',
    createTitle: 'Nouv cron mason',
    editDesc:
      "Mete ajou nan kalandriye, pwomp, oswa destinasyon livry. Chanj yo pral s'applike nan kalandriye kap vini.",
    createDesc:
      'Planify yon prompt pou lanse otomatikman. Sèvi ak sintak cron oswa yon fraz natirèl tankou "chak 15 minit".',
    nameLabel: 'Non',
    namePlaceholder: 'Briefing matin',
    promptLabel: 'Sak',
    promptPlaceholder: 'Resume mwen ki pa t ap li Slack ak voye mwen top 5...',
    frequencyLabel: 'Frekans',
    deliverLabel: 'Livre a',
    deliverNeedsHomeChannel: 'Met yon kanal travay premye',
    modelLabel: 'Modèl',
    modelDefault: 'Deftè (modèl global)',
    customScheduleLabel: 'Kalandriye a',
    customPlaceholder: '0 9 * * * oswa jou makonnen nan 9am',
    customHint: 'Kron eksprèsyon, oswa fraz tankou "chak èdtan" oswa "jou makonnen nan 9am".',
    optional: 'Opsyonèl',
    promptRequired: 'Sak la obligatwa.',
    promptScheduleRequired: 'Sak ak kalandriye yo obligatwa.',
    scheduleRequired: 'Kalandriye la obligatwa.',
    scriptOnlyEditHint: 'Sak script sèl (pa gen prompt AI). ID travay:',
    saveChanges: 'Kree cron',
    createAction: 'Kriye cron',
    tabs: {
      jobs: 'Aswè',
      blueprints: 'Plannen'
    },
    blueprints: {
      tab: 'Plannen',
      startFrom: 'Kòmanse de',
      custom: 'Koustom',
      subtitle: 'Awtomat pre',
      dialogDesc: 'Pine nan detay yo epi planifye li.',
      scheduleIt: 'Planifye li',
      scheduling: 'Planifye...',
      scheduled: 'Plannen planifye',
      loading: 'Kargantize plannen...',
      failedLoad: 'Echè kargantize plannen',
      emptyTitle: 'Pa gen plannen',
      emptyDesc: 'Pa gen plannen awtomat dispozib sou serveur sa a.'
    },
    runOk: 'Dakor',
    runFailed: 'Echwe'
  },
  artifacts: {
    search: 'Chèche artefakt...',
    refresh: 'Rafrech artefakt',
    refreshing: 'Rafrechman artefakt',
    indexing: 'Enseri artefakt sesyon rekò',
    tabAll: 'Tout',
    tabImages: 'Imaj',
    tabFiles: 'Fichye',
    tabLinks: 'Lyen',
    noArtifactsTitle: 'Pa gen okenn artifi',
    noArtifactsDesc: 'Jenere imaj ak egzanp fichye yo apeprè isit la lè sesyon yo pwodui yo.',
    failedLoad: 'Artifi yo te echèk pou chaje',
    openFailed: 'Echèk louvri',
    itemsImage: 'Imaj',
    itemsLink: 'Lyen',
    itemsFile: 'Fichye',
    itemsGeneric: 'Item',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} sou ${total}`,
    goToPage: (itemLabel, page) => `Ale nan paj ${itemLabel} ${page}`,
    colTitleLink: 'Tit lyen',
    colTitleFile: 'Non',
    colTitleDefault: 'Tit / Non',
    colLocationLink: 'URL',
    colLocationFile: 'Chanj',
    colLocationDefault: 'Kote',
    colSession: 'Sesyon',
    kindImage: 'Imaj',
    kindFile: 'Fichye',
    kindLink: 'Lyen',
    chat: 'Kominote',
    copyUrl: 'Kopi URL',
    copyPath: 'Kopi chemin'
  },
  statusStack: {
    agents: 'Ajan',
    background: count => `${count} An aryè-plan`,
    subagents: count => `${count} Sou-ajan${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tach ${done}/${total}`,
    running: 'K ap fè',
    stop: 'Arrèt',
    dismiss: 'Fèmen',
    exit: code => `Sòti ${code}`,
    coding: {
      title: 'Kaj travay',
      noBranch: 'Pa gen branje',
      detached: 'Difikte',
      clean: 'Net',
      changed: count => `${count} chanje`,
      ahead: count => `${count} devan`,
      behind: count => `${count} dèyè`,
      review: 'Revizyon',
      close: 'Fèmen',
      openChanges: 'Louvri Chanj',
      openFile: 'Louvri Fay',
      stage: 'Etaj',
      unstage: 'Retire etaj',
      stageAll: 'Etaj tout',
      viewAsTree: 'Gade kòm yon pye',
      viewAsList: 'Gade kòm yon lis',
      revert: 'Retounen',
      revertAll: 'Retounen tout',
      revertConfirm: 'Pòti modifikasyon sou fichy sa a epi retabli li nan etat komisyan? Sa pa ka ranvèse.',
      revertAllConfirm: 'Pòti tout modifikasyon epi retabli fich yo nan etat komisyan? Sa pa ka ranvèse.',
      staged: 'Estaj',
      noChanges: 'Pa gen modifikasyon',
      notRepo: 'Pa se yon depozit git',
      noDiff: 'Pa gen difi pou montre',
      scopeUncommitted: 'Pa komisyan',
      scopeBranch: 'Bran',
      scopeLastTurn: 'Dernye fwa',
      commit: 'Kòmity',
      commitAndPush: 'Kòmity ak Pous',
      commitPlaceholder: 'Mesaj (⌘↵ pou kòmity)',
      generateCommitMessage: 'Jenje mesaj kòmity',
      stopGenerating: 'Sispann jenje',
      createPr: 'Kri PR',
      openPr: 'Louvri PR',
      ghMissing: 'Instale GitHub CLI (gh) ak sig in pou ouv PR',
      agentShip: 'Mandre OpenAmer pou ouv PR',
      agentShipPrompt:
        'Revize chanje aktuel yo, konvèmite yo ak yon mesaj konvansyonèl klè, pouse branch la, epi ouv yon pull request.',
      newBranch: 'Nouvo branch',
      branchOffFrom: base => `Nouvo branch soti nan ${base}`,
      switchTo: branch => `Chanje pou ${branch}`,
      switchFailed: branch => `Pa kapab chanje pou ${branch}`,
      worktrees: 'Travay'
    }
  },
  updates: {
    stages: {
      idle: 'Ap prepare…',
      prepare: 'Ap prepare…',
      fetch: 'Telecharge…',
      pull: 'Preske li…',
      pydeps: 'Konfime…',
      update: 'Mete ajou OpenAmer…',
      rebuild: 'Rebatizon app desktop…',
      restart: 'Redebri OpenAmer…',
      done: 'Mete ajou konplè',
      manual: 'Mete ajou nan terminal ou',
      guiSkew: 'Mete ajou app desktop',
      error: 'Mete ajou an paus'
    },
    checking: 'Ap chache ajou…',
    checkFailedTitle: 'Pa kapab tcheke ajou yo',
    tryAgain: 'Eseye ankò',
    notAvailableTitle: 'Mizaj pa disponyè',
    unsupportedMessage: 'Sa vèsyon OpenAmer pa ka mete li nan app.',
    connectionRetry: 'Tcheke koneksyon ou epi eseye ankò.',
    latestBody: 'Ou ap mache vènyè vèsyon la.',
    latestBodyBackend: 'Backend la ap mache vènyè vèsyon la.',
    allSetTitle: 'Ou pare deja.',
    availableTitle: 'Yon nouvo mizaj disponyè',
    availableBody: 'Yon nouvo vèsyon OpenAmer se pare pou enstale.',
    availableTitleBackend: 'Mizaj backend disponyè',
    availableBodyBackend: 'Yon pi vnou vèsyon backend OpenAmer ki konekte se pare pou enstale.',
    availableBodyNoChangelog: 'Yon pi vnou vèsyon se pare. Notis relè pa disponyè pou tout tip enstale sa a.',
    updateNow: 'Mizaj kounye',
    maybeLater: 'Pei pwòp',
    moreChanges: count => `+ ${count} chanjman plis${count === 1 ? '' : 's'} enkli.`,
    manualTitle: 'Mizaj nan terminal ou',
    manualBody:
      'Ou te enstale OpenAmer nan kòmand lè, kidonk mizaj yo pral lè nan men ou tou. Apeche sa nan terminal ou:',
    manualPickedUp: 'OpenAmer ap pral pran nouvo vèsyon nan nèt li lanvoye li.',
    guiSkewTitle: 'Mizaj app desktop',
    guiSkewBody:
      'Backend la te mete aksè, men pa mwayen pakèt app desktop sa a te chanje. Mizaj oswa enstale deziyè OpenAmer desktop app (your AppImage / .deb / .rpm) pou yo koresponn.',
    copy: 'Kopiy.',
    copied: 'Kopiye.',
    done: 'Fèm',
    applyingBody:
      'Mouvman OpenAmer pran kòlòw li nan pwòp fenèt li epi reouvre OpenAmer otoatifi lè l fini. Souple pa janm ouvri OpenAmer oumè pandan li ap mete ajou.',
    applyingBodyBackend:
      'Backend la ki elo ap applike yon moud epi li pral redemarre. OpenAmer ap rekonekte otoatifi lè li reyini.',
    applyingClose: 'Aksyon sa a pral fonkone pandan yon moud, apre sa OpenAmer ap reouvre lavi.',
    errorTitle: 'Moud la pa t fini',
    errorBody: 'Pa enpòt — rien pa pèdi. Ou ka eseye ankò kounye a.',
    notNow: 'Pa kounye',
    applyStatus: {
      preparing: 'Mete backend la…',
      pulling: 'Mete backend la…',
      restarting: 'Redemarre backend la pou louvri moud la…',
      notAvailable: 'Moud la pa disponib pou backend sa a.',
      failed: 'Mete backend la te fèk fè.',
      noReturn: 'Backend la pa t vini ankouras. Moud la ka pa t fini — jere sou mun tè backend la.'
    },
    appErrors: {
      updateLocked:
        'Moud la te annule: yon lòv OpenAmer lòt oswa yon terminal ki ap mache openamer pèdi aksyon sa a. Fèk li epi eseye ankò.',
      updateFailed: 'Moud la pa t konplè. Pa enpòt — rien pa pèdi. Ou ka eseye ankò kounye a.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pwann',
      running: 'M ap mete',
      succeeded: 'Fèm',
      skipped: 'Sklis',
      failed: 'Fèk fè'
    },
    oneTimeTitle: 'OpenAmer bezwen yon sèlman imèlasyon',
    unsupportedDesc: platform =>
      `Enstalasyon otomatik nan premye lansman an poko disponib sou ${platform}. Louvri Tèminal epi egzekite kòmand ki anba a, apre sa relanse aplikasyon sa a. Pwochen lansman yo ap sote etap sa a.`,
    installCommand: 'Kòmand instalasyon',
    copyCommand: 'Kòmand kopi',
    viewDocs: 'Gade dokiman instalasyon',
    installTo: 'Ap mete nan',
    retryAfterRun: 'Mwen lage li -- esye',
    setupChoiceTitle: 'Mamete OpenAmer Desktop',
    setupChoiceDesc:
      'Konekte app sa a ak yon gateway OpenAmer ou deja kòmanse, oswa mete OpenAmer lokalman sou òdinatè sa a.',
    connectExistingTitle: 'Konekte ak OpenAmer egziste',
    connectExistingShort: 'Konekte egziste',
    connectExistingDesc:
      'Sèvi ak yon backend ki ap avèk yon token sessyon oswa sitran navigatè. Pa egzanp lokal instalasyon ap kòmanse.',
    installLocalTitle: 'Mete OpenAmer lokalman',
    installLocalDesc: 'Telecharge OpenAmer, kreye envèyans Python li, epi kòmanse backend la sou òdinatè sa a.',
    localStartUnavailable: 'Instalasyon lokal la pa kapab kòmanse. Redemarre OpenAmer Desktop epi eseye ankò.',
    remoteSetupTitle: 'Konekte ak OpenAmer egziste',
    remoteSetupDesc: 'Antre URL gateway ou. OpenAmer Desktop ap detekte si li bezwen yon token oswa sitran navigatè.',
    remoteUrlTitle: 'URL Gateway',
    remoteUrlDesc: 'Sèvi ak baz URL OpenAmer gateway, ki gen https:// lè li eli.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detekte autentifikasyon gateway...',
    probeError: 'Pa kapab rive sa OpenAmer gateway.',
    identityProvider: 'Pwovider idantite ou',
    authTitle: 'Afilime',
    authNeedsOauth: provider => `Konekte avèk ${provider} anvan ou teste pòtay sa a.`,
    authSignedIn: 'Navigatè anrejistre kòmplete.',
    connected: 'Konekte',
    signIn: 'Antre',
    signInWith: provider => `Konekte avèk ${provider}`,
    enterUrlFirst: 'Antre yon URL gateway la premye.',
    signInIncomplete: 'Fèmen an anvan afilime kòmplete.',
    tokenTitle: 'Jeton sesyon',
    tokenDesc: 'Bije jeton sesyon ki nan fichier .env gateway la tè.',
    pasteSessionToken: 'Bije jeton sesyon',
    incompleteSignInTest: 'Antre anvan tès gwazi OAuth-gated.',
    incompleteTokenTest: 'Antre yon jeton sesyon anvan tès sa gwazi.',
    testConnection: 'Tès koneksyon',
    testSucceeded: (baseUrl, version) => `Konekte ak ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplike ak rekonekte',
    backToSetup: 'Retounen',
    failedTitle: 'Enpòtasyon an te echèk.',
    settingUpTitle: 'Ap prepare OpenAmer Agent',
    finishingTitle: 'An fini',
    failedDesc:
      'Yon nan etap yo te echèk. Nan Windows, sa ka fèt si yon lòt OpenAmer CLI oswa yon egzanp birè la ap mache. Sispann tout egzanp OpenAmer ki ap mache, lèsa re-eseye. Kontwole detay yo anba oswa logon birè a pou transkript konplè.',
    activeDesc:
      'Sa se yon sèten apèyèk. Instalasyon OpenAmer an teletele charg depannans ak konfigire machin ou. Lans ki annapre sa a ap sipoze etap sa a.',
    progress: (completed, total) => `${completed} sou ${total} etap fini`,
    currentStage: stage => ` -- kounye a: ${stage}`,
    fetchingManifest: 'Ap chèche manifest instalasyon...',
    error: 'Erè',
    hideOutput: 'Peye wòpò instalasyon',
    showOutput: 'Montre wòpò instalasyon',
    lines: count => `${count} liy${count === 1 ? '' : 's'}`,
    noOutput: 'Pa gen wòpò toujou.',
    cancelling: 'Annule...',
    cancelInstall: 'Annule instalasyon',
    transcriptSaved: 'Konplè transkripsyen ki tepte nan',
    copiedOutput: 'Kopiye!',
    copyOutput: 'Kopiye wòpò',
    reloadRetry: 'Rechaje ak eseye ankò'
  },
  modelPicker: {
    title: 'Chanje modè',
    current: 'Aktè:',
    unknown: '(Kònè)',
    search: 'Filtre founi ak modè...',
    noModels: 'Pa gen modè.',
    addProvider: 'Ajoute founi',
    loadFailed: 'Pa kapab chaje modè yo',
    noAuthenticatedProviders: 'Pa gen founi otantife.',
    pro: 'Pwo',
    proNeedsSubscription: 'Modè Pwo bezwen abonman OpenAmer ki peye.',
    free: 'Gratis',
    freeTier: 'Tier gratis',
    priceTitle: 'Pri enpò / pwazon per milyon jwèt',
    wasPrice: 'te'
  },
  modelVisibility: {
    title: 'Modèl',
    search: 'Chache modèl yo',
    noAuthenticatedProviders: 'Pa gen founis elijab.',
    addProvider: 'Ajoute founis…'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway pa konekt',
    sudoSendFailed: 'Pa kapab voye m epè sudo',
    secretSendFailed: 'Pa kapab voye sekret',
    sudoTitle: 'M epè administratè',
    sudoDesc: 'OpenAmer bezwen m epè sudo ou pou yon kanò privele. Li voye sèlman nan agen lokal ou.',
    sudoPlaceholder: 'M epè sudo',
    secretTitle: 'Sekret obligatwa',
    secretDesc: 'OpenAmer bezwen yon kredyè pou kontinye.',
    secretPlaceholder: 'Valè sekret'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Ajan OpenAmer pare.',
          'Kisa n ap bati jodi a?',
          'Kòmanse nenpòt kote.',
          'Espas travay ou a, yon sèl kòmand distan.',
          'Pare lè ou pare.'
        ],
        bodies: [
          'Poze yon kesyon, kole yon erè, oswa montre m yon repo. Mwen ka li kòd, kouri zouti, epi ede w deplwaye.',
          'Dekri travay la ak pwòp mo pa w. M ap chwazi bon zouti yo, esplike plan mwen an, epi verifye avèk ou anvan etap ki riske yo.',
          'Mete yon chemen fichye, yon traceback, oswa yon lide kout. M ap envestigasyon, sijere pwochen etap yo, epi kenbe bagay yo revèsib.',
          'Chache nan repo a, modifye fichye, kouri tès, ouvri PR. Di m objektif la epi m ap jere pati mekanik yo.',
          'Tape yon travay, yon kesyon, oswa yon moso kòd. Mwen sonje sesyon an, site sous mwen yo, epi m ap sispann pou m mande lè m pa sèten.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ kisa n ap hack jodi a?',
          '*estire* pare pou m kode, nya',
          'mrrp! nouvo sesyon louvri',
          'kèy anlè, zong kache',
          'nyaaa~ OpenAmer ap rapòte'
        ],
        bodies: [
          'kole yon fichye, gratte yon bug, oswa voye yon repo ban mwen. m ap sote sou tès ki echwe yo epi kite diff ki pwòp, nyan~',
          'dekri travay la. m ap patch, tès, epi ronronnen sou PR ou a. atansyon - mwen mòde enpòtasyon ki pa sèvi!',
          'ban mwen yon objektif epi m ap kouri dèyè l nan kòd la. li, modifye, kouri - tout sa ak yon kèy ki tranble.',
          'kole yon erè oswa yon plan. mwen debug menm jan m chase: an silans, an detay, ak yon ti kous rapid pafwa.',
          'di mo a epi m ap li fichye w yo, kouri tès ou yo, epi m ap rale kò m nan branch ou a ak yon commit byen ranje.'
        ]
      },
      concise: {
        headlines: ['Pare.', 'Ap tann antre', 'Ale.', 'Prè pou sèvi', 'Se tou pa w'],
        bodies: [
          'Dekri travay la. M ap fè l.',
          'Kole kòd, erè, oswa yon objektif. Repons kout, modifikasyon rapid.',
          'Mande. M ap li fichye, kouri tès, voye patch. Pa gen radòt.',
          'Yon sèl liy ase. M ap devlope sèlman lè sa nesesè.',
          'Kòmand, kesyon, oswa chemen fichye. M ap jere rès la.'
        ]
      },
      creative: {
        headlines: [
          'Yon repo vid, yon kiseur k ap tann',
          'Yon canvas fre, yon konpilatè cho',
          'Ann fè yon bagay',
          'Nouvo fichye, nouvo posiblite',
          'Mizik enspirasyon an konekte'
        ],
        bodies: [
          'Kisa nou pral bati? Kole yon lide, yon fonksyon ki mwatye kase, oswa yon rèv. M ap desine l pou l pran fòm.',
          'Ban mwen yon etensèl - yon karakteristik, yon refaktirasyon, yon pwototip sovaj - epi m ap transfòme l an kòd ou ka kouri.',
          'Dekri bagay ki poko egziste a. M ap rasanble tès, fichye, ak API nan yon bouyon ki fonksyone.',
          'Vini ak yon entansyon, pa yon espesifikasyon. Nou ka fè pwototip rapid, rafine apre, epi re-ekri mond lan nan maj yo.',
          'Di m kisa w ap chache. M ap remikse egzanp yo, adapte moso kòd, epi kite yon commit byen ranje dèyè m.'
        ]
      },
      helpful: {
        headlines: [
          'Pare lè ou pare',
          'Kouman mwen ka ede w jodi a?',
          'Ann kòmanse',
          'Di m sa w bezwen',
          'Bonjou, se OpenAmer'
        ],
        bodies: [
          'Mande m louvri yon repo, kouri tès, ranje yon bug, oswa prepare yon PR. M ap gide w nan chak etap.',
          'Montre m yon fichye, kole yon erè, oswa dekri sa w ap bati. M ap pran rès la.',
          'Eseye: revize diff mwen an, kouri swit tès la, oswa esplike fonksyon sa a. Poze nenpòt kesyon sou kòd ou a.',
          'Mwen ka modifye fichye, kouri kòmand, chèche sou entènèt, epi gide w nan bug ki konplike. Jis dekri travay la.',
          'Kole yon chemen repo oswa yon kesyon pou kòmanse. M ap bay repons klè epi m ap mete lyen nan fichye mwen touche yo.'
        ]
      },
      hype: {
        headlines: [
          'ANN ALEOOO! PRÈ pou voye l!',
          'OPENAMER KONEKTE. LFG.',
          'Nouvo sesyon, viktwa san limit',
          'TOTALMAN konsantre',
          'Prè. Telman prè. Twò prè.'
        ],
        bodies: [
          'Kole bug la, repo sa a, lide fonksyonalite fou sa a - MWEN LOCK-IN. Diff pwòp. Tès vèt. KONYE A.',
          'Depoze travay ou a epi gade m kwi l. Fichye li, tès kouri, PR louvri - nou PA pèdi jodi a, zanmi.',
          'Kole bug ki pi konplike ou genyen an. M ap li, ranje, tès, epi commit kòmsi lavi m depann de sa. ANN ALE.',
          'Dekri travay la. M ap pase rapid nan fichye yo, kraze tès ki echwe yo, epi kite yon commit ki KLERE. Ale ale ale.',
          'Ti erè òtograf oswa gwo refaktirasyon - sa pa gen pwoblèm. M ap voye kòd pwòp jodi a. Nonmen travay la epi ann TRAVAY.'
        ]
      },
      kawaii: {
        headlines: [
          'bonjouuu! prè pou m ede! (^_^)',
          'openamer-chan la! <3',
          'ann kòde ansanm!! :3',
          'm ap tann swè w~',
          'prè epi kontan! (>.<)'
        ],
        bodies: [
          'kole yon bug oswa yon chemen fichye epi m ap ranje l dousman. tès, diff, PR - tout ak anpil swen! *sparkle*',
          'di m sa w ap fè! mwen renmen refaktirasyon, ti èd, ak gwo repo ki fè pè yo tou (>w<)',
          'depoze yon erè, yon objektif, oswa yon dosye antye. m ap netwaye l ak anpil lanmou ak yon mesaj commit pwòp!',
          'yon travay apre yon lòt, fèt byen! mwen ka kouri tès, ranje fichye, epi fè repo w la santi l konfòtab ankò <3',
          'di bonjou oswa kole yon stack trace! pa gen travay ki twò piti, pa gen repo ki twò melanje. n ap demele l ansanm!'
        ]
      },
      noir: {
        headlines: [
          'Yon lòt repo, yon lòt nwit lapli',
          'Kiseurs la ap klignone. Mwen menm tou.',
          'OpenAmer. Envestigatè kòd.',
          'Nwit trankil, prompt louvri',
          'Pa gen dosye ki twò piti'
        ],
        bodies: [
          'Di m sa ki kase. M ap li fichye yo, chèche tras, epi kite yon diff sou biwo a anvan maten.',
          'Ou gen yon bug. Mwen gen pasyans ak yon tèminal. Nonmen dosye a epi m ap travay sou li jiskaske l pale.',
          'Kole stack trace la, fichye sispèk la, alibi a. M ap li ant liy yo epi m ap tounen ak verite a.',
          'Chak bug kite yon tras. Ban m repo a ak yon endis - m ap swiv li, ranje l, epi fèmen dosye a.',
          'Yon erè òtograf, yon segfault, yon achitekti ki pouri nèt - ban m kle yo. M ap tounen ak tès pwòp.'
        ]
      },
      philosopher: {
        headlines: [
          'Kòde se poze kesyon. Mande.',
          'Yon kiseur k ap klignone, yon lespri louvri',
          'Kòmanse ak yon sèl kesyon',
          'Konsidere kòd la, apre sa pale',
          'Yon repo ki pa egzamine pa vo lapenn pou l kouri'
        ],
        bodies: [
          'Ki pwoblèm ki devan w? Dekri l, epi n ap egzamine fòm li, kòz li, ak solisyon li.',
          'Chak bug se yon kesyon kache. Pataje pa w la; m ap li, rezone, epi tounen ak yon repons - ak yon patch.',
          'Kisa w ta vle bati, oswa konprann? M ap rezone soti nan prensip debaz, modifye, epi verifye ak tès.',
          'Dekri rezilta w ap chèche a. M ap pouswiv li nan fichye, tès, ak dokiman, epi m ap rapòte sa m jwenn nan wout la.',
          'Pataje yon chemen, yon kaskèt, oswa yon prensip. M ap swiv lojik la, pwopoze yon chanjman, epi jistifye chak modifikasyon.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prè pou n navige nan repo a',
          'OpenAmer nan gouvènay la, arrr',
          'Ki travay la, kapitèn?',
          'Ankraj yo leve, klavye a prè',
          'Yo ho! Ap tann lòd'
        ],
        bodies: [
          'Nonmen bèt ou ap chase a - yon bug, yon fonksyonalite, yon tès ki mawon - epi m ap kenbe l, matey. Diff pou plonye.',
          'Montre m kat yo (kòd la) epi m ap ranje kò bato a, tire kanon yo (tès), leve yon PR pwòp.',
          'Kole yon erè oswa yon plan, ou chen salki. M ap navige nan stack trace la epi m ap tounen ak trezò: tès vèt.',
          'Di m kote X make plas la. M ap li, modifye, epi commit ak disiplin yon ekip ki serye, arrr.',
          'Jete m yon bug, yon chemen repo, oswa yon lide fou. M ap plonye nan dokiman yo epi m ap tounen ak kòd ki mache.'
        ]
      },
      shakespeare: {
        headlines: [
          'Tanpri, ki travay ou pote vin jwenn mwen?',
          'Koute! OpenAmer kanpe pare',
          'Ki nouvèl nan repozitwa ou?',
          'Sèn nan pare, kousè a ap klijote',
          'Pale, epi m ap aji'
        ],
        bodies: [
          'Pale pwoblèm ou, fichye ou, tès fatige ou, epi m ap repare l ak men yon savan ak yon diferans onèt.',
          'Nonmen kòd ki nwi ou. M ap li, revize, epi pwodui yon koreksyon byen bèl e byen pwòp.',
          'Prezante tras pil ou oswa rèv ou. M ap pase nan fichye, kouri tès, epi rapòte nan vè ki pi senp.',
          'Dekri objektif ou, bon mesye oswa dam. Branch ou yo pral taye, pwoblèm ou yo pral chase soti nan domèn nan.',
          'Yon liy entansyon sifi. Mwen li, mwen modifye, mwen anrejistre - epi mwen kite istwa ou san tach.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, monchè, ki travay la?',
          'Vag yo sanble pwòp, pare pou kode',
          'M ap tann sou envit la',
          'Mwen kontan ede, monchè',
          'Lanmè a monte, kirsè a ap bat'
        ],
        bodies: [
          'Depoze yon fichye, yon bug, yon stack trace konplike - m ap jere l. Diffs pwòp, tès vèt, pa gen aksidan.',
          'Kole chemen repo w oswa bug ki fatige w la. N ap antre, korije l, epi soti. Fasil.',
          'Di m kalite travay la: fonksyon, refaktora, hotfix. M ap lanse tès, lage patch la, epi kenbe l dous, frè.',
          'Yon gwo bug? Yon ti typo? Yon reekri nèt? Jis lonje dwèt. Mwen jere kòd la; ou ka rilaks ak commits bèl yo.',
          'Nonmen travay la epi n ap kòmanse. Mwen li, modifye, teste, epi kite yon commit pi dous pase yon patwouy douvanjou.'
        ]
      },
      teacher: {
        headlines: [
          'Klas la kòmanse',
          'Kisa n ap aprann jodi a?',
          'Mwen prè pou m gide w etap pa etap',
          'Ban mwen yon kesyon',
          'Ann kòmanse ak baz yo'
        ],
        bodies: [
          'Poze kesyon sou nenpòt fichye, konsèp oswa erè. M ap esplike rezon an, pa sèlman solisyon an, epi montre yon egzanp konkrè.',
          'Kole kòd pou revize, yon erè pou korije, oswa yon konsèp pou eksplike. M ap gide w etap pa etap.',
          'Pataje pwoblèm nan. M ap divize l an pati, eksplike chak, epi kite w kapab rezoud pwochen an poukont ou.',
          'Nou pral li kòd la ansanm, jwenn kòz rasin lan, epi bati yon modèl mantal ou ka reitilize pwochen fwa.',
          'Nonmen sijè a oswa kole ekstrè a. Atann eksplikasyon, dyagram nan tèks, ak pwompt pratik.'
        ]
      },
      technical: {
        headlines: [
          'Koki a monte. Ap tann antre.',
          'Bouk ajan an inaktif.',
          'Pare pou voye.',
          'Antre estanda ouvè.',
          'Zouti inisyalize.'
        ],
        bodies: [
          'Bay chemen repo, tès ki echwe, oswa tras pil. Zouti: fs, git, exec, search, patch, http.',
          'Voye yon pwompt pou deklanche apèl zouti. Sipòte modifikasyon plizyè fichye, egzekisyon tès, operasyon git, ak chajman wèb.',
          'Antre travay la. M ap planifye, rele zouti, verifye rezilta. Jounal koule an liy; diff yo retounen anvan aplikasyon.',
          'Aksepte lang natirèl oswa kòmand estriktire. Etap tipik: li -> planifye -> patche -> teste -> rapòte.',
          'sistèm fichye, tèminal, git, navigatè, rechèch. Dekri chanjman an; mwen retounen diferans yo ak rezilta tès yo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pare pou ede!',
          'OpenAmer-san ap koute',
          '*ti bri klavye*',
          'Ann repare bagay yo ansanm!',
          'M ap tann kòmand ou!'
        ],
        bodies: [
          'Kole yon fichye ki gen bug oswa yon objektif~ mwen va li, patche, epi teste, tout ak ti anprent pye sou diferans lan owo',
          'Di mwen travay la, kèlkeswa jan li piti~ mwen pwomèt commit pwòp ak refaktoring dou, nyuu~',
          'Lage mesaj erè ou a isit la! Mwen ap jwenn koupab la, repare l, epi kite yon seri tès kontan dèyè m owo',
          'Ban mwen yon chemen depo oswa yon bug epi m ap okipe l uwu. Gwonde sou move kòd, janti ak ou~',
          'Mwen ka kouri tès, modifye fichye, epi ouvri PR pou gade. Jis di mo a, zanmi uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kisa nou ap avanse jodi a?',
        'Kisa ki sou lide w?',
        'Kisa OpenAmer dwe gade?',
        'Kote nou dwe kòmanse?',
        'Kisa ki bezwen atansyon?'
      ],
      bodies: [
        'Voye yon pwoblèm, yon branch, yon plan oswa yon lide ki pa fin klè. M ap enspekte depo a epi fè l tounen pwochen etap konkrè a.',
        'Pote kòd la, kesyon an oswa pati ki bloke a. M ap gade kontèks la anvan m fè chanjman.',
        'Voye travay la, chemen ki echwe a oswa yon plan ki pa fin fòme. M ap ede w transfòme l an aksyon.',
        'Pote pwoblèm nan, objektif la oswa fichye a. M ap enspekte anvan epi m ap fè pwochen etap la rete konkrè.',
        'Voye kontèks ou genyen an. M ap ede w triye l nan yon plan oswa yon reparasyon.'
      ]
    },
    personaMode: {
      headlines: [
        'Mòd ${label} limen. Kisa nou dwe travay sou li?',
        'Kisa ${label} OpenAmer bezwen wè?',
        'Mòd ${label} a pare.',
        'Kisa ${label} OpenAmer dwe atake?',
        'Kote nou kòmanse?'
      ],
      bodies: [
        'Voye travay la, fichye a, oswa yon lide brit. M ap sèvi ak vwa ou konfigire a epi kenbe travay la baze nan depo sa a.',
        'Pote kontèks la oswa pati ki bloke a. M ap adapte ak pèsonalite ou konfigire a.',
        'Voye pwoblèm nan, fichye a, oswa lide a. M ap swiv pèsonalite ou konfigire a.',
        'Depoze travay la isit. M ap kenbe travay la baze nan depo a.',
        'Ban mwen kontèks la epi m ap reponn nan mòd ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fichye',
    view: 'Afichaj',
    agent: 'Ajan',
    help: 'Èd',
    newSession: 'Nouvo sesyon',
    settings: 'Paramèt',
    sidebar: 'Bar lateral',
    fileBrowser: 'Navigatè fichye',
    layoutEditor: 'Editè dispozisyon',
    skills: 'Konpetans',
    cron: 'Travay pwograme',
    profiles: 'Pwofil',
    agents: 'Ajan',
    artifacts: 'Atifak',
    keybinds: 'Rakourci klavye',
    about: 'Konsènan OpenAmer',
    search: 'Chèche',
    language: 'Lang',
    theme: 'Tèm',
    themeLight: 'Klè',
    themeDark: 'Fonse',
    themeSystem: 'Sistèm'
  }
})
