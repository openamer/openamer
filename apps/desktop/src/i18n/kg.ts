import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kg = defineLocale({
  common: {
    apply: 'Sadila',
    back: 'Vutuka',
    save: 'Lunda',
    saving: 'Kulunda…',
    cancel: 'Bweza',
    change: 'Soba',
    choose: 'Pona',
    clear: 'Futa',
    close: 'Kanga',
    collapse: 'Fina',
    confirm: 'Kinda',
    connect: 'Kangisa',
    connecting: 'Kukangisa',
    continue: 'Landila',
    copied: 'Me kopya',
    copy: 'Kopya',
    copyFailed: 'Kopya kufwana ve',
    delete: 'Katula',
    docs: 'Mikanda',
    done: 'Me sala',
    error: 'Kifu',
    expand: 'Yalula',
    failed: 'Kufwana ve',
    formatJson: 'Longika JSON',
    free: 'Ya mpamba',
    loading: 'Kutula…',
    notSet: 'Me tulwa ve',
    refresh: 'Vutula',
    remove: 'Katula',
    replace: 'Soba',
    retry: 'Meka diaka',
    run: 'Sala',
    send: 'Tinda',
    set: 'Tula',
    skip: 'Pita',
    update: 'Yidika',
    on: 'Kusala',
    off: 'Kusala ve',
    tryHint: term => `Tebola “${term}”`
  },
  fileMenu: {
    revealFinder: 'Monisa na Finder',
    revealExplorer: 'Monisa na File Explorer',
    revealFileManager: 'Kukabula folda ya kele na kati',
    revealInSidebar: 'Kumonisa na nti ya bafisye',
    copyPath: 'Kukopa nzila',
    copyRelativePath: 'Kukopa nzila ya kiteso',
    rename: 'Kusoba zina…',
    delete: 'Kufuta',
    renameTitle: 'Kusoba zina',
    renameLabel: 'Zina ya mpa',
    deleteBody: 'Yo ta natwa na Trash — nge lenda vutula yo kuna.',
    pathCopied: 'Nzila me kopiwa',
    deleteTitle: name => `Kikoma ${name}?`
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Kukota kukompleta ve',
      signInIncompleteMessage: 'Windo ya kukota kanguka na ntwala nde kuzaba kimuntu kukompleta.',
      signInFailed: 'Kukota kukonda',
      signInToRemoteGateway: 'Kota na kielo ya ntama',
      identityProvider: 'muvambi ya kuzaba kimuntu na nge',
      title: 'OpenAmer lenda tanga ve',
      description:
        'Gateway ya nima me basika ve. Meka mosi ya ba etape ya kuvutula na nsi. Kima mosi yayi ke futa ve ba chats to baparametre na nge.',
      remoteTitle: 'Kukota na gateway ya ntama kele mfunu',
      remoteDescription:
        'Session na nge ya gateway ya ntama me mana. Kukota diaka sambu na kukangisa diaka. Kima mosi yayi ke futa ve ba chats to baparametre na nge.',
      retry: 'Meka diaka',
      repairInstall: 'Kuyidika installation',
      useLocalGateway: 'Sadila gateway ya bwala',
      gatewaySettings: 'Baparametre ya gateway',
      back: 'Vutuka',
      openLogs: 'Kukabula ba logs',
      repairHint: 'Kuyidika ke tanga diaka installer mpi lenda baka mineti ya nkaka na machine ya mpa.',
      signOutAndSignIn: 'Kubasika & kukota',
      remoteFailureHint: 'Tala URL ya gateway mpi kukota na Baparametre ya gateway, to soba na gateway ya bwala.',
      hideRecentLogs: 'Bisa ba logs ya nsuka',
      showRecentLogs: 'Monisa ba logs ya nsuka',
      signedInTitle: 'Me kota',
      signedInMessage: 'Kukangisa diaka na gateway ya ntama…',
      remoteSignInHint: signInLabel =>
        `Ekosala na seshoni ya browser ya remote eba boyami, nsima ekotola ${signInLabel}. Sala gateway ya local po balula backend ya ebandaki.`,
      signInWithProvider: provider => `Kota na ${provider}`
    },
    ready: 'OpenAmer Desktop me kikama',
    steps: {
      connectingGateway: 'Kukangisa gateway ya desktop ya ntangu',
      loadingSettings: 'Kutula baparametre ya OpenAmer',
      loadingSessions: 'Kutula ba session ya nsuka',
      startingDesktopConnection: 'Kutanga koneksio ya desktop',
      startingOpenAmerDesktop: 'Kutanga OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Mukinza ya nima ya OpenAmer me basika.',
      backgroundExitedDuringStartup: 'Mukinza ya nima ya OpenAmer me basika na ntangu ya kutanga.',
      backendStopped: 'Backend me kanga',
      desktopBootFailed: 'Kutanga desktop me fwa',
      gatewayConnectionLost: 'Koneksio na gateway me vila',
      gatewaySignInRequired: 'Kukota na gateway kele mfunu',
      ipcBridgeUnavailable: 'Bridge ya IPC ya desktop kele ve.'
    },
    desktopBootFailedWithMessage: message => `Koboka ya desktop esaluki: ${message}`
  },
  notifications: {
    region: 'Bansangu',
    hide: 'Bumba',
    show: 'Monisa',
    clearAll: 'Katula yonso',
    dismiss: 'Katula nsangu',
    details: 'Makambu',
    copyDetail: 'Kopa makambu',
    copyDetailFailed: 'Kukopa makambu ya nsangu kukonda',
    backendOutOfDateTitle: 'Backend ya ntama',
    backendOutOfDateMessage:
      'Backend ya OpenAmer na nge ya ntama kuluta build yayi ya desktop, mpe lenda sadila ve mbote. Yidika sambu yo kumana kukabana.',
    installMethodUnsupportedTitle: 'Nzila ya kukotisa kusadisa ve',
    updateOpenAmer: 'Yidika OpenAmer',
    updateReadyTitle: 'Yidika me kala',
    seeWhatsNew: 'Tala mambu ya mpa',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ke lombaka ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs me kabila kisadi ya API (401).',
      gatewayAuthFailed: 'Kuzaba na gateway kukonda — tala API_SERVER_KEY na nge.',
      methodNotAllowed:
        'Backend ya desktop me kabila lombi yina (405 Method Not Allowed). Mekisa kukatula mpe kufungula OpenAmer Desktop.',
      microphonePermission: 'Nswa ya mikrofoni me kukwa.',
      openaiRejectedApiKey: 'OpenAI me kabila kisadi ya API.',
      openaiTtsNeedsKey: 'OpenAI TTS ke lombaka VOICE_TOOLS_OPENAI_KEY to OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI eyekiti mokandishi wa API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Yidika kusonika ndinga sambu yo sadila mode ya ndinga.',
      couldNotStartSession: 'Kubanda session ya ndinga kukonda',
      microphoneAccessDenied: 'Kukota na mikrofoni me kukwa.',
      microphoneConstraintsUnsupported: 'Bibundilu ya mikrofoni ke sadisaka ve na apparayi yayi.',
      microphoneFailed: 'Mikrofoni kukonda',
      microphoneInUse: 'Mikrofoni ke sadilaka na app yankaka.',
      microphonePermissionDenied: 'Nswa ya mikrofoni me kukwa.',
      microphoneStartFailed: 'Kubanda kufilma na mikrofoni kukonda.',
      microphoneUnsupported: 'Runtime yayi ke sadisaka ve kufilma na mikrofoni.',
      noMicrophone: 'Mikrofoni monana ve.',
      noSpeechDetected: 'Ndinga monana ve.',
      playbackFailed: 'Kusadila ndinga kukonda',
      recordingFailed: 'Kufilma ndinga kukonda',
      transcriptionFailed: 'Kukonika ndinga kukonda',
      transcriptionUnavailable: 'Kusonika ndinga kele ve ntangu yai.',
      tryRecordingAgain: 'Meka kubaka ndinga diaka.',
      unavailable: 'Ndinga kele ve.'
    },
    native: {
      approvalTitle: 'Mfunu ya ndimisa.',
      approveAction: 'Ndimisa',
      rejectAction: 'Buyisa',
      inputTitle: 'Mfunu ya kukota.',
      inputBody: 'OpenAmer kele kukinga mvutu na nge.',
      turnDoneTitle: 'OpenAmer manisaka.',
      turnDoneBody: 'Mvutu kele tayari.',
      turnErrorTitle: 'Kisalu kufwidi.',
      backgroundDoneTitle: 'Kisalu ya nima manisaka.',
      backgroundFailedTitle: 'Kisalu ya nima kufwidi.',
      creditsTitle: 'Makredito'
    },
    more: count => `${count} ya nkaka ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nsobolo ya mpa${count === 1 ? '' : 's'} kele.`
  },
  keybinds: {
    set: 'Tula',
    categories: {
      composer: 'Musoniki',
      profiles: 'Baprofili',
      session: 'Sesio',
      navigation: 'Kutambula',
      view: 'Kutala'
    },
    actions: {
      'keybinds.openPanel': 'Kangula banzila ya nkufi ya kibao',
      'nav.commandPalette': 'Kangula paleti ya bantuma',
      'nav.commandCenter': 'Kangula senta ya bantuma',
      'nav.settings': 'Kangula biyidikisa',
      'nav.profiles': 'Kangula baprofili',
      'nav.skills': 'Kangula mayele',
      'nav.messaging': 'Kangula bansangu',
      'nav.artifacts': 'Kangula bima ya kubasisa',
      'nav.cron': 'Kangula misalu ya ntangu',
      'nav.agents': 'Kangula bansadi',
      'session.new': 'Sesio ya mpa',
      'session.newTab': 'Tabo ya sesio ya mpa',
      'session.newWindow': 'Windo ya mpa',
      'session.next': 'Sesio ya kulandila',
      'session.prev': 'Sesio ya ntete',
      'session.slot.1': 'Bongola ku sesio ya mpaapa 1',
      'session.slot.2': 'Bongola ku sesio ya mpaapa 2',
      'session.slot.3': 'Bongola ku sesio ya mpaapa 3',
      'session.slot.4': 'Bongola ku sesio ya mpaapa 4',
      'session.slot.5': 'Bongola ku sesio ya mpaapa 5',
      'session.slot.6': 'Bongola ku sesio ya mpaapa 6',
      'session.slot.7': 'Bongola ku sesio ya mpaapa 7',
      'session.slot.8': 'Bongola ku sesio ya mpaapa 8',
      'session.slot.9': 'Bongola ku sesio ya mpaapa 9',
      'session.focusSearch': 'Sosa basesio',
      'session.togglePin': 'Kanga / kangula sesio ya sesa',
      'workspace.newWorktree': 'Niti ya kisalu ya mpa',
      'composer.focus': 'Tadila musoniki',
      'composer.modelPicker': 'Kangula kusola modeli',
      'composer.voice': 'Yantika / yeka disolo ya mungungu',
      'view.toggleSidebar': 'Soba mbandela ya basesio',
      'view.toggleRightSidebar': 'Soba navegateri ya bifisye',
      'view.toggleReview': 'Soba paneli ya kutala diaka',
      'view.showFiles': 'Monisa navegateri ya bifisye',
      'view.showTerminal': 'Soba terminal',
      'view.newTerminal': 'Terminal ya mpa',
      'view.nextTerminal': 'Terminal ya kulanda',
      'view.prevTerminal': 'Terminal ya kuleka',
      'view.closeTerminal': 'Kanga terminal',
      'view.terminalSelection': 'Tinda nsola ya terminal na kisika ya kusonika',
      'view.closeTab': 'Kanga tab',
      'view.reopenTab': 'Fungula diaka tab ya kukangama',
      'view.flipPanes': 'Soba mbalo ya sidebar',
      'appearance.toggleMode': 'Soba ntemo / mpimpa',
      'profile.default': 'Soba na profil ya ntete',
      'profile.switch.1': 'Soba na profil 1',
      'profile.switch.2': 'Soba na profil 2',
      'profile.switch.3': 'Soba na profil 3',
      'profile.switch.4': 'Soba na profil 4',
      'profile.switch.5': 'Soba na profil 5',
      'profile.switch.6': 'Soba na profil 6',
      'profile.switch.7': 'Soba na profil 7',
      'profile.switch.8': 'Soba na profil 8',
      'profile.switch.9': 'Soba na profil 9',
      'profile.switch.10': 'Soba na profil 10',
      'profile.switch.11': 'Soba na profil 11',
      'profile.switch.12': 'Soba na profil 12',
      'profile.switch.13': 'Soba na profil 13',
      'profile.switch.14': 'Soba na profil 14',
      'profile.switch.15': 'Soba na profil 15',
      'profile.switch.16': 'Soba na profil 16',
      'profile.switch.17': 'Soba na profil 17',
      'profile.switch.18': 'Soba na profil 18',
      'profile.next': 'Profil ya kulanda',
      'profile.prev': 'Profil ya kuleka',
      'profile.toggleAll': 'Soba kumona profili nyonso',
      'profile.create': 'Vanga profil',
      'composer.send': 'Tinda nsangu',
      'composer.newline': 'Kotisa nzila ya mpa',
      'composer.steer': 'Twadisa ntangu ya ke salama',
      'composer.queue': 'Kotisa nsangu na ndonga',
      'composer.sendQueued': 'Tinda ntangu ya kulanda ya ke na ndonga',
      'composer.mention': 'Tubila bafisye, baforode, URL',
      'composer.slash': 'Paleti ya bantuma ya slash',
      'composer.help': 'Lusadisu ya nswalu',
      'composer.history': 'Balula popover / historia',
      'composer.cancel': 'Kanga popover · katula kisalu'
    },
    title: 'Banzila ya kibodi',
    search: 'Sosa banzila ya kibodi…',
    rebind: 'Binda diaka',
    reset: 'Vutula na ya mawumbu.',
    resetAll: 'Vutula yonso',
    pressKey: 'Dinda kidimbu…',
    subtitle: open => `Klika akori mba ko bindisha yango · ${open} ekotola paneli oyo.`,
    conflictWith: label => `Ebindishi naye na “${label}”`
  },
  billingBlock: {
    titleOpenamer: 'Makredito ya OpenAmer me manaka.',
    fallbackMessage: 'Konta na nge me manaka makredito. Yika makredito sambu kuenda mbele.',
    openBilling: 'Kangula kufuta',
    addCredits: 'Yika makredito',
    dismiss: 'Kufunga',
    titleProvider: provider => `Krediti ya kokota — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Bomba kibaka ya lweka',
    showSidebar: 'Monisa kibaka ya lweka',
    search: 'Sosa',
    searchTitle: 'Sosa bantangu ya kisalu, bamonekano, mpe bisalu',
    swapSidebarSides: 'Soinda balweka ya kibaka',
    swapSidebarSidesTitle: 'Soinda balweka ya bantangu ya kisalu mpe ya kutala bafile',
    hideRightSidebar: 'Bomba kibaka ya lweka ya diboko ya kitata',
    showRightSidebar: 'Monisa kibaka ya lweka ya diboko ya kitata',
    muteHaptics: 'Kanga haptics',
    unmuteHaptics: 'Kangula haptics',
    openSettings: 'Kangula makonzo',
    openStarmap: 'Kangula graph ya kuyindula',
    openKeybinds: 'Banzila ya kibodi',
    layoutEditor: 'Mungangi ya layout',
    layoutEditorTitle: 'Mungangi ya layout — ⌘-click kevutula layout.',
    minimize: 'Bitisa',
    maximize: 'Kumisa',
    closeWindow: 'Kikoma'
  },
  language: {
    label: 'Ndinga',
    description: 'Pona ndinga ya interfase ya desktop.',
    saving: 'Kubika ndinga…',
    saveError: 'Kubalula ndinga kukonda kusalema',
    switchTo: 'Balula ndinga',
    searchPlaceholder: 'Sosa bandinga…',
    noResults: 'Bandinga mosi ve'
  },
  settings: {
    closeSettings: 'Kanga mabongisi',
    exportConfig: 'Basisa konfigurasi',
    importConfig: 'Bwisa konfigurasi',
    resetToDefaults: 'Vutula na mabongisi ya yantika',
    resetConfirm: 'Vutula mabongisi yonso na mabongisi ya yantika ya OpenAmer?',
    exportFailed: 'Kubasisa kukonda kusalema',
    resetFailed: 'Kuvutula kukonda kusalema',
    nav: {
      providers: 'Bapesi',
      providerAccounts: 'Bakonte',
      providerApiKeys: 'Bafungola ya API',
      providerCustomEndpoints: 'Bisika ya endpoint ya mubeso',
      gateway: 'Kielo',
      apiKeys: 'Bisadilu & Bafungola',
      keybinds: 'Bikata ya klavye',
      keysTools: 'Bisadilu',
      keysSettings: 'Mabongisi',
      archivedChats: 'Masanu ya kubikwa',
      about: 'Mambu',
      billing: 'Kufuta',
      notifications: 'Bansangu',
      plugins: 'Bapulagine',
      mcp: 'MCP',
      groups: {
        chat: 'Kusolula & mvutulo',
        connect: 'Kukota & biyi',
        behavior: 'Kikalulu',
        surface: 'Kisika ya kusadila',
        system: 'Ngidika'
      },
      appearanceViews: {
        display: 'Kumonisa',
        language: 'Ndinga',
        pet: 'Nduku',
        theme: 'Mutu'
      },
      modelViews: {
        main: 'Modelo ya mfumu',
        fallback: 'Bamodelo ya nima',
        auxiliary: 'Bamodelo ya lusadisu',
        subagents: 'Bansadi ya nsi',
        moa: 'Kuvukisa bansadi'
      }
    },
    plugins: {
      title: 'Bapulagine ya desktop',
      blurb:
        'Mabongisi ya UI yamekaka na app yayi — yasangiswa na build, to yatulwa na folder ya desktop-plugins (tii ya OpenAmer kesonikaka). Kukangisa kelongola plugin na ntangu mosi ye kesalama na restart.',
      openFolder: 'Kangula folder ya bapulagine',
      rescan: 'Tala diaka',
      reveal: 'Monisa na mfumu ya bafisyie',
      enable: 'Kwikisa',
      disable: 'Kangisa',
      failed: 'Kukonda kusalema',
      count: n => `${n} bitulwama`,
      empty: 'Boya plugins ya desktop ezali te.',
      kinds: {
        bundled: 'ebandaki',
        disk: 'pai disiki',
        runtime: 'ntangu ya kusala'
      },
      manage: 'Yeba plugins ya agenti'
    },
    about: {
      justNow: 'ntangu yai',
      heading: 'OpenAmer ya mesa',
      version: value => `Nkadilu ${value}`,
      versionUnavailable: 'Nkadilu kele ve',
      updates: 'Mambu ma mpa',
      checkNow: 'Tala ntangu yayi',
      checking: 'Ke tala…',
      seeWhatsNew: 'Tala mambu ma mpa',
      updateNow: 'Kitula ya mpa ntangu yayi',
      releaseNotes: 'Nsangu za nkadilu',
      onLatest: 'Ngeye ke sadila nkadilu ya mpa kuluta.',
      installing: 'Nkadilu ya mpa ke tulama ntangu yayi.',
      cantUpdate: 'Nkadilu yayi lenda kudikitula ya mpa ve na kati ya kisadilu.',
      cantReach: 'Twelenge ve kukuma na nsadisi ya mbongwana.',
      tapCheck: 'Nika "Fimpa ntangu yai" sambu na kusosa mbongwana.',
      updateReady: count => `Mbongwana ya mpa kele ya kuyilama (${count} nsoba${count === 1 ? '' : 's'} kele na kati).`,
      lastChecked: age => `Tufimpaka mbala ya nsuka ${age}`,
      justNowSuffix: ' · ntangu yai kaka',
      automaticUpdates: 'Mbongwana ya yo mosi',
      automaticUpdatesDesc:
        'OpenAmer kesosaka mbongwana na yo mosi na nima ya kisalu mpi kezabisaka nge kana yo kele ya kuyilama.',
      branchCommit: (branch, commit) => `Lutayi ${branch} · Kubumba ${commit}`,
      never: 'ata mbala mosi ve',
      minAgo: count => `miniti ${count} meluta`,
      hoursAgo: count => `bangunga ${count} meluta`,
      daysAgo: count => `bilumbu ${count} meluta`
    },
    config: {
      none: 'Ve',
      noneParen: '(ve)',
      builtinOnly: 'Ya kati kaka',
      notSet: 'Yo tulwanga ko',
      commaSeparated: 'Bavalo ya kukabisa na virgule',
      loading: 'Kutula konfigurasyon ya OpenAmer...',
      emptyTitle: 'Kima ya kubongisa ve.',
      emptyDesc: 'Kitini yayi ke na bakonfigurasyon ya kubongisa ve.',
      failedLoad: 'Kutula bakonfigurasyon kufwidi.',
      autosaveFailed: 'Kusunga otomatiki kufwidi.',
      imported: 'Konfigurasyon me kotiswa.',
      invalidJson: 'JSON ya konfigurasyon ya mbi.',
      keepAwakeTitle: 'Bika ordinatere kukesana.',
      keepAwakeDesc:
        'Bika mashini yayi kulala na ntangu ya nene to ya mpimpa, sodi ba-run ya mpimpa yalanda. Ecran lenda kukuma pete kaka.'
    },
    credentials: {
      pasteKey: 'Kukota key',
      optional: 'Ya luzolo',
      enterValueFirst: 'Kota valo ntete.',
      couldNotSave: 'Kusunga credential kukuka ve.',
      remove: 'Kukatula',
      getKey: 'Baka kifungulo',
      saving: 'Kubika',
      pasteLabelKey: label => `Lambika nsapi ${label}`
    },
    envActions: {
      credentialActions: 'Mibila ya kredansiele',
      manageInKeys: 'Kuyala na API Keys',
      docs: 'Mikanda',
      hideValue: 'Bomba valere',
      revealValue: 'Monisa valere',
      replace: 'Soba',
      set: 'Tula',
      clear: 'Futa',
      actionsFor: label => `Bisalu sambu na ${label}`
    },
    gateway: {
      loading: 'Kutula mibatele ya gateway...',
      unavailableTitle: 'Mibatele ya gateway kele ve',
      unavailableDesc: 'Nsadusu ya IPC ya desktop ke monisanga ve mibatele ya gateway.',
      title: 'Kukangama ya gateway',
      envOverride: 'kubalula ya env',
      intro:
        'OpenAmer Desktop ke bandaka gateway na yo ya lokal na ntangu yonso. Sadila gateway ya ntama ntangu nge zola nde app yai kuyala OpenAmer backend ya ke salaka deja na mashini yankaka to na nima ya proxy ya kutonda. Pona profile na nsi mu kupesa yo host na yo ya ntama.',
      appliesTo: 'Ke sadilaka na',
      allProfiles: 'Baprofile yonso',
      defaultConnection: 'Kukangama ya ntete mpo na profile yonso yina kele ve ti kubalula na yo mosi.',
      envOverrideTitle: 'Bavalere ya environement ke yangelaka session yai ya desktop.',
      envOverrideDesc:
        'Kukatula OPENAMER_DESKTOP_REMOTE_URL mpi OPENAMER_DESKTOP_REMOTE_TOKEN sambu na kusadila parametre ya kubikala na nsi.',
      modeTitle: 'Mutindu ya kuwakana',
      localTitle: 'Kielo ya bwala',
      localDesc:
        'Tindika OpenAmer backend ya sekele na localhost. Yai kele ya kusadilaka mpi ke salaka kukonda intaneti.',
      inheritTitle: 'Sadila kielo ya kusadilaka',
      inheritDesc: 'Kukatula kubongola ya profil yai mpi sadila kuwakana ya kusadilaka.',
      remoteTitle: 'Kielo ya ntama',
      remoteDesc: 'Wakisa shell yai ya desktop na OpenAmer backend ya ntama.',
      remoteAuthHint:
        'Bakielo ya kulambusa ke sadilaka OAuth to zina ya musadi mpi mfumbu; ya kuyilama mosi lenda sadila token ya session.',
      cloudDesc: 'Kota mbala mosi na OpenAmer Cloud mpi pona ba-agent na akonte na nge — URL ya kukanga ve.',
      cloudSignIn: 'Kota na OpenAmer Cloud',
      cloudSignedIn: 'Me kota na OpenAmer Cloud',
      cloudNeedsSignIn: 'Kota na OpenAmer Cloud sambu na kuzwa ba-agent na akonte na nge.',
      cloudSignedInDesc: 'Nge me kota. Pona agent na nsi; session ke yelumuka yau mosi.',
      cloudAgentsTitle: 'Ba-agent na nge',
      cloudOrgPickerTitle: 'Pona kimvuka',
      cloudOrgSelect: 'Pona',
      cloudOrgChange: 'Bongola kimvuka',
      sshHostPick: 'Sola host…',
      sshHostPickDesc: 'Alias ya host katuka ~/.ssh/config, to Custom sambu na kusonika yina.',
      sshHostCustom: 'Custom (sonika na maboko)…',
      sshUserDesc: 'Mpamba = ~/.ssh/config to user na nge ya ntangu yayi.',
      sshUserPlaceholder: 'katuka ~/.ssh/config',
      sshPortDesc: 'Mpamba = 22 to port ya ~/.ssh/config.',
      sshKeyTitle: 'Fisye ya identity',
      sshKeyDesc: 'Nzila ya private key. Mpamba = ssh-agent to ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Nzila ya OpenAmer (ya luzolo)',
      sshOpenAmerPathDesc: 'Nzila ya mvimba tii na binary ya openamer ya remote. Mpamba = auto-detect.',
      sshTestConnection: 'Meka SSH',
      sshConnect: 'Kangisa',
      sshButtonsHint: 'Kubika ke salama na kubanda ya landa. Kangisa ke kangisa diaka ntangu yayi.',
      sshIncompleteHost: 'Sonika host ya SSH na ntwala ya kukangisa.',
      sshErrUnreachable: 'Kufika ve na host yina na SSH. Tala host, port, mpe réseau na nge.',
      sshErrAuth:
        'Kukota na SSH kuluta ve. Tula key na nge na ssh-agent (ssh-add) to tula IdentityFile na ~/.ssh/config — OpenAmer ke salaka ssh kukonda kutubisa.',
      profileConnection: profile =>
        `Lukanganu ke sadilama kaka kana “${profile}” kele nkadilu ya kisalu. Sola Sadila mwelo ya ntete sambu na kukatula nkadilu na yo ya kuswaswana.`,
      cloudTitle: 'Dituti ya OpenAmer',
      cloudSignInTitle: 'Dituti ya OpenAmer',
      cloudOrgRole: role => `Kisalu: ${role}`,
      cloudLoadingAgents: 'Ke kotisa bisadi na nge…',
      cloudNoAgents: {
        before: 'Bisadi kele ve na konti yai. Sala kisadi mosi na ',
        linkText: 'mwelo ya OpenAmer',
        after: ', na nima vutula mpa.'
      },
      cloudRefresh: 'Vutula mpa',
      cloudConnect: 'Kangama',
      cloudConnecting: 'Kukangama…',
      cloudDiscoverFailed: 'Tulendidi kunata bisadi bia Dituti dia OpenAmer ko',
      cloudConnectFailed: 'Tulendidi kukangama na kisadi kina ko',
      cloudSignInFailed: 'Kukota mu Dituti dia OpenAmer kunungini ko',
      cloudSignedOutTitle: 'Ubásikidi mu Dituti dia OpenAmer',
      cloudSignedOutMessage: 'Ntangu ya kisalu ya Dituti dia OpenAmer katulwe.',
      cloudConnectedTitle: 'Kangami',
      cloudConnectedPill: 'Kangami',
      cloudConnectedTo: name => `Kangami na ${name}.`,
      cloudAgentProvisioning: 'Kubongisa…',
      cloudStatusLabel: status => `Nkadilu: ${status}`,
      remoteUrlTitle: 'URL ya ntama',
      remoteUrlDesc:
        'URL ya ntete ya ndambu ya nima ya pando ya lutwadisu ya ntama. Ntonono za nzila zitambulwanga, bonso /openamer.',
      probing: 'Tala nki mutindu mwelo yai ketadilaka kimuntu…',
      probeError:
        'Mpaka ntangu yai, mwelo yai kele ve na mvutu. Tala URL — mutindu ya kutadila kimuntu tamonana kana yo pesa mvutu.',
      signedIn: 'Nge me kota',
      signIn: 'Kota',
      signOut: 'Basika',
      signInWith: provider => `Kota na ${provider}`,
      authTitle: 'Kutadila kimuntu',
      authSignedInPassword:
        'Mwelo yai kesadilaka zina ya kisadi ti mpova ya nkaka. Nge me kota; ntangu ya kukota kekumisamaka ya mpa yo mosi.',
      authSignedInOauth: 'Mwelo yai kesadilaka OAuth. Nge me kota; ntangu ya kukota kekumisamaka ya mpa yo mosi.',
      authNeedsPassword:
        'Mwelo yai kesadilaka zina ya kisadi ti mpova ya nkaka. Kota sambu na kupesa nswa na kisadilu yai ya ordinatere.',
      authNeedsOauth: provider =>
        `Mwelo yai kesadilaka OAuth. Kota na ${provider} sambu na kupesa nswa na kisadilu yai ya ordinatere.`,
      tokenTitle: 'Kidimbu ya ntangu ya kisalu',
      tokenDesc:
        'Kidimbu ya ntangu ya kisalu ya pano ya lutwadisu sambu na kukota na REST mpe WebSocket. Bika mpamba sambu na kukeba kidimbu ya kebwa.',
      existingToken: value => `Kidimbu yina kele ${value}`,
      savedToken: 'ya kebwa',
      pasteSessionToken: 'Lambika kidimbu ya ntangu ya kisalu',
      testRemote: 'Meka ya ntama',
      saveForRestart: 'Keba sambu na kubanda diaka ya nima',
      saveAndReconnect: 'Keba mpe kangama diaka',
      diagnostics: 'Nsosa ya makambu',
      diagnosticsDesc:
        'Monisa desktop.log na ntwadisi ya ba fisye na nge — yo ke sadisa kana kielo ya nzila me kuka ve kubanda.',
      openLogs: 'Fungula mikanda ya mambu',
      incompleteTitle: 'Kielo ya nzila ya ntama me lunga ve',
      incompleteSignIn: 'Tula URL ya ntama mpi kota na konti ntete na kubalula na ntama.',
      incompleteToken: 'Tula URL ya ntama mpi kidimbu kia ntangu ya kisalu ntete na kubalula na ntama.',
      incompleteSignInTest: 'Tula URL ya ntama mpi kota na konti ntete na kumeka.',
      incompleteTokenTest: 'Tula URL ya ntama mpi kidimbu kia ntangu ya kisalu ntete na kumeka.',
      enterUrlFirst: 'Tula URL ya ntama ntete.',
      restartingTitle: 'Kukangama na mwelo wa nzila ke yantika diaka',
      savedTitle: 'Mambu ma mwelo wa nzila me bumbama',
      restartingMessage:
        'OpenAmer ya mesa ta kangama diaka na kusadila mambu ma me bumbama — kifulu kia minsiku ta bikala ya kukanguka.',
      savedMessage: 'Me bumbama sambu na luyantiku ya mpa ke landa.',
      connectedTo: (baseUrl, version) => `Me kangama na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Mwelo wa nzila wa ntama lenda kumama',
      signedOutTitle: 'Me basika na konti',
      signedOutMessage: 'Ntangu ya kisalu ya ekuke ya nzila ya ntama me katuka.',
      failedLoad: 'Kulonga ya mabongisami ya ekuke ya nzila me nunga ve',
      signInFailed: 'Kukota me nunga ve',
      signOutFailed: 'Kubasika me nunga ve',
      testFailed: 'Kumeka ekuke ya nzila ya ntama me nunga ve',
      applyFailed: 'Me lenda ve kusadila mabongisami ya ekuke ya nzila',
      saveFailed: 'Me lenda ve kubumba mabongisami ya ekuke ya nzila',
      sshTitle: 'Vukana na nzila ya SSH',
      sshDesc:
        'OpenAmer ke yantika na ordinatere ya ntama na nzila ya SSH mpi ke vukana na kisadilu yai na nzila ya dibulu ya lutaninu — nge kele ve na kima ya kuyantika to ya kukangula na nganda. Yo ke lomba nzila ya SSH yina ke salaka na nsabi sambu na kukota na ordinatere yango.',
      sshTrustHint:
        'Nsabi ya ntete ya ordinatere yina bo ke pesa ke ndimama mpi ke kangama; kana yo soba na nima, kukota ke kangama.',
      sshHostTitle: 'Ordinatere ya kuyamba',
      sshHostDesc: 'sadisi@ordinatere, to zina ya nkaka ya ordinatere ya kuyamba na ~/.ssh/config.',
      sshHostPickTitle: 'Kompyuta ya ntama',
      sshUserTitle: 'Nsadili',
      sshPortTitle: 'Kielo',
      sshOpenAmerPathPlaceholder: 'sosa yo mosi',
      sshReachable: (host, platform) => `Lenda kwendama: ${host} (${platform}) — OpenAmer me monika`,
      sshErrHostKey:
        'Fungula ya kompyuta ya ntama ME SOBA tuka mbala ya nsuka nge kangamaka. Tala kana nsobolo yai kele ya nge vandaka kuvingila, na nima sadila ssh-keygen -R <host> mpi kangama diaka.',
      sshErrNotInstalled:
        'OpenAmer me tulama ve na kompyuta ya ntama. Tula yo kuna (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) to tula nzila ya OpenAmer.',
      sshErrPlatform:
        'Sisteme ya kompyuta ya ntama me ndimama ve. Mutindu ya SSH ya OpenAmer Desktop ke ndimaka bakompyuta ya ntama ya Linux, macOS mpi Windows.',
      sshErrTimeout:
        'Ntangu ya kukangama na SSH me mana. Kompyuta ya ntama lenda vanda ya kukonda kwendama to ya kulala.',
      sshErrUpdateRequired: 'Tomisa OpenAmer na kompyuta ya ntama na ntwala ya kukangama na SSH ya Desktop.',
      sshErrUnknown: 'Kukangama na SSH me nunga ve.'
    },
    model: {
      tasks: {
        web_extract: {
          hint: 'Kufinguna lukaya',
          label: 'Kutoa taarifa za tovuti'
        },
        compression: {
          label: 'Kukindisa',
          hint: 'Kukindisa mambu'
        },
        skills_hub: {
          label: 'Kisika ya mayele',
          hint: 'Kusosa mayele'
        },
        approval: {
          label: 'Kundima',
          hint: 'Kundima otomatiki ya mayele'
        },
        mcp: {
          hint: 'Kutwala bisalu ya MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kubumba nzina',
          hint: 'Banzina ya sesio'
        },
        curator: {
          label: 'Mukengi',
          hint: 'Kutala bisalu ya mayele'
        },
        vision: {
          label: 'Kumona',
          hint: 'Uchambuzi wa picha'
        }
      },
      loading: 'Kutula mbongiselo ya modelo...',
      appliesDesc:
        'Yo ke salaka na basesio ya mpa. Sadila kisola ya modelo na mukomfi sambu na kusoba nswalu disolo ya ke salaka.',
      provider: 'Mupesi',
      model: 'Modelo',
      applying: 'Kutula na kusala...',
      defaultsLabel: 'Bisadilu ya ntete',
      reasoning: 'Kuyindula',
      reasoningOff: 'Kufwa',
      defaultsFailed: 'Kukonda kubika bisadilu ya ntete ya modelo',
      auxiliaryTitle: 'Bamodelo ya lusadisu',
      resetAllToMain: 'Vutula yonso na modelo ya mfunu',
      auxiliaryDesc:
        'Bisalu ya lusadisu ke salaka na modelo ya mfunu na ntamina. Pesa modelo ya kusolama na konso kisalu sambu na kusoba.',
      setToMain: 'Seta kama kuu',
      change: 'Soba',
      autoUseMain: 'iotomatiki · tumia modeli kuu',
      providerDefault: '(mtoaji wa kawaida)',
      fallbackAdd: 'Ongeza mbadala',
      fallbackEmpty: 'Hakuna modeli mbadala — modeli wa kawaida hutumika isipokuwa ikishindwa.',
      notInCatalog: 'haipo kwenye orodha ya modeli za mtoaji huyu — miito inaweza kuangukia kwenye nakala rudufu.',
      moaDesc:
        "Configurez des préréglages nommés qui apparaissent comme modèles sous le fournisseur Mixture of Agents. L'agrégateur est le modèle actif - il exécute chaque étape de la boucle d'outils et la majeure partie du coût de l'exécution est facturée à son fournisseur.",
      staleAux: (count, names, provider) =>
        `${count} kisalu ya kusadisa${count === 1 ? '' : 's'} (${names}) ke salaka dyaka na ${provider}, ve na model ya nge ya ntete.`,
      otherProviders: "d'autres fournisseurs",
      setDefault: 'Définir par défaut',
      addPreset: 'Ajouter un préréglage',
      addReference: 'Ajouter un modèle de référence',
      aggregator: 'Agrégateur'
    },
    providers: {
      connectAccount: 'Kukangisa konti',
      haveApiKey: 'Ke nge na kiyelo ya API na kisika?',
      intro:
        'Kota na abonema — kiyelo ya API ya kukopa kele ve. OpenAmer ke salaka kota na navigatere sambu na nge, awa na app.',
      connected: 'Me kangama',
      collapse: 'Kufina',
      connectAnother: 'Kukangisa mupesi ya nkaka',
      otherProviders: 'Bamupesi ya nkaka',
      disconnect: 'Kata',
      disconnectInTerminal: 'Kata (inaendesha amri ya kuondoa kwenye terminali)',
      removeConfirm: provider => `Kutula ${provider}?`,
      removeExternalGeneric: provider => `${provider} ke twadiswa na CLI na yo mosi — katula yo kuna.`,
      removeKeyManaged: provider => `${provider} ke yidikwa na kifungulo mosi ya API. Katula yo na Bifungulo ya API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kutula ${provider}? Yayi ekutukisa "${command}" na terminal mpo na kulutula credential.`,
      removeTerminalRunning: provider => `Ekutukisa ${provider} disconnect na terminal…`,
      removedTitle: 'Akaunti imeondolewa',
      removedMessage: provider => `${provider} kakatulwa.`,
      failedRemove: provider => `Ekutukisaki ko kutula ${provider}`,
      noProviderKeys: 'Hakuna funguo za API za watoaji zinapatikana.',
      searchKeys: 'Tafuta watoaji…',
      noKeysMatch: 'Hakuna watoaji wanaolingana na utafutaji wako.',
      localEndpoint: {
        title: 'Mwisho wa ndani / wa kipekee',
        description: 'Eleza OpenAmer kwenye mwisho wowote unaotana na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, n.k.).'
      },
      loading: 'Inapakia watoaji...'
    },
    sessions: {
      autoArchiveDaysUnit: 'Bilumbu ya kukonda kusala',
      autoArchiveFailed: 'Kusoba auto-archive kukuka ve',
      defaultDirTitle: 'Direktoro ya proje ya ntete',
      defaultDirDesc:
        'Bansiku ya mpa ke bandaka na foldere yayi kana nge pona yankaka ve. Bika yo kusetika ve sambu na kusadila foldere ya nzo na nge.',
      defaultDirUpdated: 'Direktoro ya proje ya ntete me sobama — banda chat ya mpa (Ctrl/⌘+N) sambu yo sadila',
      change: 'Soba',
      choose: 'Pona',
      clear: 'Kukisa',
      notSet: 'Kusetika ve',
      failedLoad: 'Kufungula bansiku ya me bikama kukuka ve',
      unarchiveFailed: 'Kubikula archive kukuka ve',
      deleteFailed: 'Kukatula kukuka ve',
      updateDirFailed: 'Kusoba direktoro ya ntete kukuka ve',
      clearDirFailed: 'Kukisa direktoro ya ntete kukuka ve',
      loading: 'Inapakia vipindi vilivyofuniwa…',
      archivedTitle: 'Vipindi vilivyofuniwa',
      archivedIntro:
        'Mazungumzo yaliyofuniwa yanaficheka kwenye upande wa pembe lakini yatunza ujumbe wao wote. Bofya mazungumzo kwenye upande wa pembe kwa Ctrl/⌘ ili kuyafunia.',
      emptyArchivedTitle: 'Hakuna kilichofuniwa',
      emptyArchivedDesc: 'Funia mazungumzo ili kuyaficha hapa.',
      unarchive: 'Ondoa kwenye kifuniko',
      deletePermanently: 'Futa kwa kudumu',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Imerejeshwa',
      deleteConfirm: title => `Kutula "${title}" libela? Yayi ekoki ko zongisa te.`,
      autoArchiveTitle: 'Funia kiotomatiki mazungumzo madogo',
      autoArchiveDesc:
        'Funia kiotomatiki mazungumzo ambayo hujagusa kwa muda mrefu. Mazungumzo yaliyoshikiliwa hayafuniwi kamwe, na hakuna kinachofutwa — mazungumzo yaliyofuniwa yanakuja hapa tu.',
      autoArchiveDaysLabel: 'Funia baada ya',
      defaultsTo: label => `Ndonge ezali ${label}.`
    },
    toolsets: {
      loadingConfig: 'Kutula konfigirasyo',
      savedTitle: 'Kredansiale me bikama',
      removedTitle: 'Kredansiale me katulwa',
      set: 'Seti',
      notSet: 'Kusetika ve',
      selectedTitle: 'Mupesi me ponama',
      savedMessage: key => `${key} yabongiswa.`,
      removedMessage: key => `${key} katulwa.`,
      failedSave: key => `Ekutukisaki ko batela ${key}`,
      failedRemove: key => `Ekutukisaki ko kutula ${key}`,
      failedReveal: key => `Ekutukisaki ko monisa ${key}`,
      removeConfirm: key => `Kutula ${key} na .env?`,
      selectedMessage: provider => `${provider} ke sala ntangu yai.`,
      failedSelect: provider => `Ekutukisaki ko pona ${provider}`,
      failedLoad: 'Mpangilio wa zana umeshindwa kupakia',
      noProviderOptions:
        'Seti hii ya zana haina chaguo za watoaji — iwashe na itafanya kazi kwa mpangilio wako wa sasa.',
      noProviders: 'Hakuna watoaji wanaopatikana kwa seti hii ya zana kwa sasa.',
      ready: 'Kuyilama',
      needsSignIn: 'Inahitaji kuingia',
      needsSetup: 'Inahitaji kusanidiwa',
      openamerIncluded: 'Imejumuisha kwenye usajili wa OpenAmer — ingia kwenye OpenAmer Portal ili kuiwezesha.',
      openamerAuthNeededTitle: 'Ingia kwenye OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} me bikwa, kansi ta yantika ve tii nge kota na OpenAmer Portal.`,
      openamerAuthSignIn: 'Ingia',
      openamerAuthDoneTitle: 'OpenAmer Portal imeunganishwa',
      openamerAuthDoneMessage: 'Nyuma za usajili wako sasa zinafanya kazi.',
      openamerAuthFailed: 'Kuingia kwenye OpenAmer Portal hakuwakamilika',
      noApiKeyRequired: 'Hakuna ufunguo wa API unaohitajika.',
      postSetupHint: step =>
        `Backend oyo esengeli install ya mbala mosi (${step}). Ekutukisa na masini oyo — ekoki kozwa minutu moke.`,
      postSetupInstalledHint: 'Imesakinishwa. Endesha upya kusanidiwa tu kama kuna kitu kilichovuka.',
      postSetupRun: 'Endesha kusanidiwa',
      postSetupRerun: 'Endesha upya kusanidiwa',
      postSetupInstalled: 'Imesakinishwa',
      postSetupRunning: 'Inasakinisha…',
      postSetupStarting: 'Inaanza…',
      postSetupCompleteTitle: 'Kusanidiwa kumekamilika',
      postSetupCompleteMessage: step => `${step} me kotiswa.`,
      postSetupErrorTitle: 'Kusanidiwa kumekamilika kwa makosa',
      postSetupErrorMessage: step => `Tala log ya ${step}.`,
      postSetupFailed: step => `Kusaka ntaduli ya ${step} setup`,
      webSearchActive: backend => `Sosa: ${backend}`,
      webExtractActive: backend => `Kuteka: ${backend}`,
      webCapabilityUnset: 'ekangi ntalu',
      webUseForSearch: 'Yambola na Search',
      webUseForExtract: 'Yambola na Extract',
      webUsedForSearch: 'Backend ya Search',
      webUsedForExtract: 'Backend ya Extract',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} me kusala web ${capability} bubu.`,
      failedSelectCapability: provider => `Kusaka ntaduli ya koseta ${provider}`,
      loadingModels: 'Kotanga katalogo ya modolo...',
      modelSectionTitle: 'Modele',
      modelCount: count => `${count} bamodele${count === 1 ? '' : 's'}`,
      modelInUse: 'Ekosalelama',
      modelDefault: 'mokwa ya kielekelo',
      modelInactiveHint: 'Pota backend oyo ntete mokanda ya model oyo.',
      modelSelectedTitle: 'Model epotami',
      modelSelectedMessage: model => `${model} ke tadila ba session ya mpa.`,
      failedSelectModel: model => `Kusaka ntaduli ya kopota ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend ya bosalelo',
        loading: 'Kotala backends ya bosalelo…',
        failedLoad: 'Kokoka kotanga backends ya terminal',
        ready: 'Yant ready',
        needsSetup: 'Ekosungula ntaduli',
        unavailable: 'Ezali teko',
        inUse: 'Ekosalelama',
        selectedTitle: 'Backend epotami',
        selectedMessage: backend => `Miboko ya terminal sikoyi ekosala na ${backend}. Eza ntalu na sesions ya mpya.`,
        failedSelect: backend => `Kusaka ntaduli ya kopota ${backend}`,
        needsSetupHint: 'Wakati oyo wokota backend oyo — miboko ekosaka ntaduli tii ntaduli oyo ekosala.'
      }
    },
    notifications: {
      title: 'Mazayisu',
      intro:
        'Notifications ya desktop ya native, ebale na toasts ya aplikasyoni. Ezi za device ya lokal — buru kompyuta eza bobongisi yake.',
      enableAll: 'Yaba notifications',
      enableAllDesc: 'Bouton principal. Sanguza oyo mba koyimisa buru notification oyo oyo.',
      focusedHint: 'Alerte ya komisika zomo kaka OpenAmer ekala na mboko.',
      kinds: {
        approval: {
          label: 'Kondemena ebolamaka',
          description: 'Command ekotambula ko kondemena ko boya kokata.'
        },
        input: {
          label: 'Kotanga ebolamaka',
          description: 'OpenAmer asilaki motuamba toli ebolamaka password toli secret.'
        },
        turnDone: {
          label: 'Jawab iloko',
          description: 'Tourne esilisili na OpenAmer ekala na mboko.'
        },
        turnError: {
          label: 'Tourne esaluki',
          description: 'Tourne esilisili na eror.'
        },
        backgroundDone: {
          label: 'Misala ya mboko esilisili',
          description: 'Command ya terminal ya mboko esilisili.'
        },
        credits: {
          label: 'Alerte ya krediti',
          description: 'Kokota krediti kankami toli esalisili.'
        }
      },
      test: 'Tinda notification ya test',
      testTitle: 'OpenAmer',
      testBody: 'Notifications ezali kosala.',
      testSent: 'Test etindami. Sika te ezalomo mona, tala permissions ya notification ya OS yo Focus/Do Not Disturb.',
      testUnsupported: 'Système oyo esimbi notifications ya native te.',
      completionSoundTitle: 'Lokuta ya komisika',
      completionSoundDesc: 'Ezwela ekasala tour ya agenti esilisili. Sala preset yo tala yango awa.',
      completionSoundPreview: 'Meka'
    },
    sections: {
      model: 'Mbandu',
      chat: 'Mawazo',
      appearance: 'Bonenga',
      workspace: 'Kifulu ya kisalu',
      safety: 'Tekano',
      memory: 'Memori & Konteksti',
      voice: 'Үн',
      advanced: 'Koyoba'
    },
    searchPlaceholder: {
      about: 'Pele OpenAmer Desktop',
      config: 'Moninga settings...',
      gateway: 'Connexion ya gateway...',
      keys: 'Moninga maki ya API...',
      mcp: 'Moninga ba server ya MCP...',
      sessions: 'Moninga ba session oyo babombaki...'
    },
    modeOptions: {
      light: {
        label: 'Mokolo',
        description: 'Surface ya desktop oyo mokolo'
      },
      dark: {
        label: 'Mokubé',
        description: 'Espace ya travail oyo eza na glare minene'
      },
      system: {
        label: 'Nkubukulu',
        description: 'Sala appearance ya OS'
      }
    },
    appearance: {
      title: 'Kolingi',
      intro:
        'Oyo ndi préférences ya moninga, ya desktop kaka. Mode ekontroli brightness; theme ekontroli palette ya accent na style ya surface ya chat.',
      colorMode: 'Mode ya moko',
      colorModeDesc: 'Pona mode ya kogoma wala let OpenAmer esala system setting ya yo.',
      toolViewTitle: 'Moninga ya Tool Call',
      toolViewDesc: 'Product ebombi payload ya tool; Technical eyesekisi input/output full.',
      uiScaleTitle: 'Scale ya UI',
      uiScaleDesc: (percent: number) =>
        `Ke soba kiteso ya masonama mpi ya biyaluli na porograme ya mvimba. Cmd/Ctrl ti +, - mpi 0 ke sala mpi. Ntangu yayi: ${percent}%.`,
      translucencyTitle: 'Kumonika na kati ya fenetre',
      translucencyDesc: 'Tala biro na nge na ninisa ya mvimba. Na macOS ti Windows kaka.',
      backdropTitle: 'Kifwani ya nima ya masolo',
      backdropDesc: 'Kifwani ya kiteki ya ke monana fioti na nima ya masolo.',
      embedsTitle: 'Bifwani ya kukotisa na kati',
      embedsDesc:
        'Bifwani ya ntete ke katuka na basiti ya bantu ya nkaka (YouTube, X, …). Yula ke songa kisika ya mpamba tii nge pesa nswa na konso kifwani; Ntangu yonso ke kotisa yo na yo mosi; Kanga ke bika kaka banzila ya kukangama.',
      embedsAsk: 'Yula',
      embedsAlways: 'Ntangu yonso',
      embedsOff: 'Kanga',
      embedsReset: (count: number) => `Vutula ${count} ya kupesama nswa ${count === 1 ? 'service' : 'services'}`,
      product: 'Kibutwa',
      productDesc: 'Bisalu ya bisadilu ya pete na kubakisa, ti bansongolo ya nkufi.',
      technical: 'Ya tekiniki',
      technicalDesc: 'Kotisa bikuma ye mambu mebasika ya bisadilu kukonda kusoba yo, ye bansangu ya ntalu ya nsi.',
      themeTitle: 'Nkadilu',
      themeDesc: 'Bimvuka ya balangi ya mesa ya kisalu kaka. Mutindu ya nge mepona ke sadilama na zulu.',
      themeProfileNote: profile => `Mehombama sambu na profili ${profile} — konso profili ke bumbaka nkadilu na yandi.`,
      installTitle: 'Tula katuka na VS Code',
      installDesc:
        'Lambika kidimbu ya kibakisi ya Marketplace (bonso dracula-theme.theme-dracula) sambu na kubalula nkadilu na yo ya balangi na kimvuka ya balangi ya mesa ya kisalu.',
      installPlaceholder: 'menezi.kibakisi',
      installButton: 'Tula',
      installing: 'Ke tula…',
      installError: 'Menunga ve kutula nkadilu yina.',
      installed: name => `“${name}” metulama.`,
      removeTheme: 'Katula nkadilu',
      importedBadge: 'Ya kotisama',
      pet: {
        title: 'Mbisi ya nzo',
        intro:
          'Tambula kidimbu ya petdex yina ke nikana, ke tatamana na zulu ya kisadilu mpi ke landa mambu yina OpenAmer ke sala — ke tinu ntangu bisadilu ke sala, ke yangalala kana kisalu me lunga, mpi ke wa mawa kana bifu me monika.',
        restartHint:
          'Mbisi ya nzo ke lomba kuvutula kisadilu na kisalu — kisadilu yai yantikaka na ntwala nde bakotisa kisalu yai ya mpa. Kanga OpenAmer mpi zibula yo diaka, na nima vutuka awa.',
        on: 'Ya kusala',
        off: 'Ya kukangama',
        scaleTitle: 'Nene',
        scaleDesc: 'Sobula nene ya kidimbu yina ke tatamana. Nsoba ke salama bisika yonso na mbala mosi.',
        roamTitle: 'Diata-diata',
        roamDesc: 'Bika mbisi ya nzo kudiatila yo mosi na fenetre ntangu kisalu kele ve.',
        chooseTitle: 'Sola mbisi ya nzo',
        chooseDesc: 'Kusola mosi ke kotisa yo (kana kele mfunu) mpi ke yantika yo.',
        searchPlaceholder: 'Sosa bimbulu bia nzo…',
        unreachable: 'Kilendakana ko kukuma ku kiyeka kia petdex. Tala nkwatani aku, ebuna zibula diaka lukaya lolu.',
        noMatch: query => `Kadi kimbulu kia nzo ko kifwanana ye "${query}".`,
        installedTag: 'bitulama',
        generatedTag: 'Bisalamene',
        countCapped: (cap, total) => `Ke songa ${cap} mu ${total} — sonika mu kusungula.`,
        count: n => `${n} kimbulu kia nzo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Katula ntululu ya ${name}`,
        delete: name => `Katula ${name}`,
        deleteTitle: name => `Katula ${name}?`,
        deleteBody: 'Yai kekatula kimbulu kia nzo kimakulu — kilendi tulama diaka ko.',
        deleteConfirm: 'Katula',
        rename: name => `Soba nkumbu ya ${name}`,
        renameTitle: 'Soba nkumbu ya bulu ya nzo',
        renamePlaceholder: 'Pesa bulu na nge ya nzo nkumbu',
        renameSave: 'Bumba',
        exportPet: name => `Basisa ${name}`,
        adoptFailed: slug => `Ke tulendaka tambula ${slug} ko`,
        uninstallFailed: slug => `Ke tulendaka katula ${slug} ko`,
        renameFailed: slug => `Ke tulendaka soba nkumbu ya ${slug} ko`,
        exportFailed: slug => `Ke tulendaka basisa ${slug} ko`,
        noneAvailable: 'Bambisi ya nzo ya kupelisa ntangu yai kele ve.',
        turnOnFailed: 'Ke tulendaka pelisa bulu ya nzo ko.',
        turnOffFailed: 'Ke tulendaka zimisa bulu ya nzo ko.'
      },
      themeDescriptions: {
        cyberpunk: 'Kijani cha neon kwenye nyeusi — terminal ya matrix',
        ember: 'Crimson na bronze za joto — hisa ya forge',
        midnight: 'Blu-violet ya kina na mapambo baridi',
        mono: 'Grayscale safi — rahisi na iliyolenga',
        openamer: 'Neutrals za kioo na mapambo ya OpenAmer blue',
        'openamer-2026': 'Gris neutre, actions quasi noires, compositeur en pilules — la norme 2026',
        slate: 'Bleu ardoise froid — thème développeur ciblé',
        'openamer-2027': 'Kanvasi ya kagazi kichwa, obsidian goma, moja ya sinyuli ya blue — standardi ya 2027'
      },
      themeSearchPlaceholder: 'Cherchez vos thèmes ou le VS Code Marketplace…',
      themeMarketplaceTag: 'Kutoka VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    keys: {
      loading: 'Ke kotisa bafungula ya API mpi bansangu ya kundimisa...',
      failedLoad: 'Maki ya API esalaki te',
      empty: 'Kati mabombaki na catégorie oyo.'
    },
    mcp: {
      loading: 'Kotanga ba server ya MCP...',
      failedLoad: 'Config ya MCP esalaki te',
      nameRequiredTitle: 'Nom yaobligi',
      nameRequiredMessage: 'Give server oyo ya MCP config key.',
      objectRequired: 'Config ya server eshogi être objet JSON',
      invalidJson: 'JSON ya MCP esalaka mali',
      saveFailed: 'Bobongisi esalaki te',
      removeFailed: 'Removal esalaki te',
      gatewayUnavailableTitle: 'Gateway ezalaki te',
      gatewayUnavailableMessage: 'Reconnect gateway kati ya reload MCP.',
      reloadedTitle: 'Ba tool ya MCP baloadaki',
      reloadedMessage: 'Ba schema ya tool ya sika ekotambwisa na ba tour ya sika.',
      reloadFailed: 'Reload ya MCP esalaki te',
      savedTitle: 'Server ya MCP bobongisami',
      savedMessage: name => `${name} ke salaka na nima ya kuvutuka ya MCP.`,
      newServer: 'Server ya sika',
      reload: 'Tula MCP diaka',
      reloading: 'Kotanga reload...',
      emptyTitle: 'Kati server ya MCP',
      emptyDesc: 'Add server ya stdio wala HTTP to expose ba tool ya MCP.',
      disabled: 'ekangami',
      editServer: 'Bobongisa server',
      name: 'Nom',
      serverJson: 'JSON ya server',
      remove: 'Kik',
      saveServer: 'Bobongisa server',
      test: 'Tester connexion',
      testing: 'Kotester...',
      testOk: count => `Connecté — ${count} tool${count === 1 ? '' : 's'} disponible`,
      testFailed: 'Connexion esalaki te',
      enableServer: name => `Activer ${name}`,
      disableServer: name => `Désactiver ${name}`,
      serverEnabled: name => `${name} me kufunguka — kekwenda na sesio ya mpa.`,
      serverDisabled: name => `${name} me kukangama — kekwenda na sesio ya mpa.`,
      toggleFailed: name => `Esalaki te to toggle ${name}`,
      tabServers: 'Ba server',
      tabCatalog: 'Catalogue',
      catalogLoading: 'Kotanga catalogue ya MCP...',
      catalogLoadFailed: 'Catalogue ya MCP esalaki te',
      catalogEmpty: 'Kati entrée ya catalogue.',
      catalogInstalled: 'Installé',
      catalogEnabled: 'Me kupesa nzila',
      catalogNeedsInstall: 'Ekosala build',
      catalogInstall: 'Kukotisa',
      catalogInstalling: 'Kotanga installation...',
      catalogInstallStarted: name =>
        `Kotanga installation ya ${name}... ekotambwisa na ba session ya sika mbayo ekokisami.`,
      catalogInstallFailed: name => `Kukotisa ${name} kusala ve.`,
      catalogEnvPrompt: name => `${name} ke na mfunu ya makredansio.`,
      catalogEnvRequired: 'Tula bima ya mfunu na ntwala ya kukotisa.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} me kupesa nzila`,
      statusConnecting: 'Ke kukwatana…',
      statusNeedsAuth: 'Kuzikisa ke lombama',
      statusError: 'Kifu',
      statusOff: 'Kuzima',
      allServers: 'Basiervo yonso',
      authenticatedTitle: 'Kuzikiswa',
      authenticatedMessage: (server, count) => `${server}: ${count} bisalu`,
      waitingForBrowser: 'Kukinga browser…',
      authenticate: 'Zikisa',
      unsavedConnect: 'Kubiki ko — bika mcp.json sambu na kukangama.',
      enableTool: tool => `Pesa nzila ${tool}`,
      disableTool: tool => `Kanga ${tool}`,
      noOutput: 'Kubasisa ve ntangu yayi.'
    },
    customEndpoints: {
      title: 'Bansuka ya kusala',
      delete: 'Kukatula nsuka',
      emptyTitle: 'Bansuka ya kusala kele ve',
      emptyDesc: 'Yika nsuka ya kukondama ti OpenAI na nsi.',
      providerId: 'ID ya mupesi',
      endpointUrl: 'URL ya nsuka',
      defaultModel: 'Modelo ya ntete',
      apiKey: 'Kiyi ya API',
      useForNewChats: 'Sadila na masolula ya mpa',
      discover: 'Wana maboko',
      newEndpoint: 'Kizulelo mboté'
    },
    computerUse: {
      checking: 'Tala nzembo ya Computer Use…',
      installHint: 'Installa cua-driver backend oyo nse kujinga kompwatá ya motó.',
      screenRecording: 'Koyika ekran',
      driverHealth: 'Nzembo ya driver',
      ready: 'Computer Use yantawu. Soba agenti koyika app mosi kuyika awoka.'
    },
    uninstall: {
      dangerZone: 'Zone ya danger',
      confirm: 'Kondima kukabola',
      action: 'Kukabola OpenAmer',
      guiTitle: 'Kukabola Chat GUI kaka',
      guiDesc: 'Kubola app ya desktop oyo. OpenAmer agenti, config ya yo, na chats zonsala.',
      guiConsequence: 'Chat GUI ya desktop (app oyo na datá ya yo)',
      liteTitle: 'Kukabola GUI + agenti, tinda datá ya ngó',
      liteDesc: 'Kubola app oyo na OpenAmer agenti, kasi tinda config, chats, na secrets kuti reinstall futu.',
      liteConsequence: 'Chat GUI na OpenAmer agenti (config, chats, na secrets zotindama)',
      fullTitle: 'Kukabola yonsala',
      fullDesc: 'Kubola app oyo, agenti, na datá yonsala ya mosalá - config, chats, mosala ya kalendá, secrets, logs.',
      fullConsequence: 'YONSALA - Chat GUI, OpenAmer agenti, na config, chats, secrets, na logs zonsala.'
    },
    billingUi: {
      threshold: 'Kipimo',
      thresholdAria: 'Kipimo ya kupinda kwa pende',
      reloadTo: 'Pinda kwa',
      reloadToAria: 'Kiboko ya kupinda kwa pende',
      turnOffQuestion: 'Kubanza kupinda kwa pende?',
      turnOff: 'Kubanza',
      disable: 'Kubaza',
      openVerification: 'Samba page ya verification',
      dismiss: 'Funga',
      waiting: 'Ezeka link ya verification…',
      verifyToContinue: 'Verification ili kuendelea',
      openPortal: 'Samba portal',
      currentPlan: 'Plan ya sasa',
      scheduled: 'Imepangwa',
      downgrade: 'Kubaza plan',
      backToBilling: 'Subira kwa billing',
      plans: 'Mipango',
      noPlans: 'Hakuna mipango inayoweza kubadilishwa kwa sasa.',
      tryAgain: 'Jaribu tena'
    },
    memoryProvider: {
      loadFailed: error => `Kukotisa mabongisolo ya mupesi ya mazwelo kukonda kusala: ${error}`,
      retry: 'Rudia tena',
      loading: 'Inapakia mipangilio ya memory provider...',
      settingsTitle: label => `${label} mintindo`,
      pillSet: label => `${label} yatulwa`,
      pillUnset: label => `${label} yatulwa ve`,
      fullConfig: 'Mipangilio kamili…'
    }
  },
  skills: {
    skillArchivedTitle: 'Mayele me bumbukwa',
    skillArchivedMessage: 'Lenda vutukwa na nzila ya openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sosa hub ya mayele',
      search: 'Sosa',
      searching: 'Kusosa...',
      connectingHubs: 'Kukangama na ba hub ya mayele...',
      connectedHubs: 'Ba hub me kangama:',
      featured: 'Mayele ya kuzabikisa',
      landingHint:
        'Sosa na hub sambu na kutala mayele ya lenda tulama katuka na index ya officiel, GitHub, mpe ba nzila ya komunite.',
      noResults: 'Bo me mona ve mayele ya kufwanana na hub.',
      installed: 'Me tulama',
      install: 'Tula',
      installing: 'Kutula...',
      uninstall: 'Katula',
      uninstalling: 'Kukatula...',
      updateAll: 'Yidika yina me tulama',
      updating: 'Kuyidika...',
      preview: 'Tala ntete',
      scan: 'Sikena',
      scanning: 'Kusikena...',
      close: 'Kanga',
      files: 'Ba file',
      noReadme: 'Mayele yai kele ve ti kutala ntete ya SKILL.md.',
      trust: {
        builtin: 'Ya kati',
        trusted: 'Ya ntima',
        community: 'Komunite'
      },
      verdictSafe: 'Ya kigonsa ve',
      verdictCaution: 'Keba',
      verdictDangerous: 'Ya kigonsa',
      policyAllow: 'Kutula me ndingisama',
      policyAsk: 'Tala ntete na ntwala ya kutula',
      policyBlock: 'Kutula me kangama na nsiku',
      noFindings: 'Bo me mona ve mambu ya kigonsa.',
      updateStarted: 'Kuyidika mayele me tulama...',
      actionFailed: 'Kisalu ya mayele me konda',
      actionLog: 'Log ya bisalu',
      loadFailed: 'Hub ya mayele me konda na kukota',
      previewFailed: 'Kutala ntete ya mayele me konda',
      scanFailed: 'Sikena ya kigonsa me konda',
      searchFailed: 'Kusosa na hub me konda',
      resultCount: (count, ms) => `${count} nzayilu${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Esalala na ntembo: ${sources}`,
      findings: count => `${count} mfindi${count === 1 ? '' : 's'}`,
      installStarted: name => `Eko installer ${name}...`,
      uninstallStarted: name => `Eko désinstaller ${name}...`
    },
    archive: 'Bumbu',
    tabSkills: 'Bu nkasa',
    tabToolsets: 'Mbomboto',
    tabMcp: 'MCP',
    tabHub: 'Tala Hub',
    all: 'Nyonso',
    searchSkills: 'Tala skills...',
    searchToolsets: 'Tala tools...',
    refresh: 'Kobongolisa skills',
    refreshing: 'Kobongolisa skills',
    loading: 'Kotanga makakasa...',
    noSkillsTitle: 'Skills te ezalanga',
    noSkillsDesc: 'Trya search oyo ebandi to category oyo ebandi.',
    noToolsetsTitle: 'Toolsets te ezalanga',
    noToolsetsDesc: 'Trya search oyo ebandi.',
    noDescription: 'Description te ezali.',
    configured: 'Ekosungulami',
    needsKeys: 'Ekosungula keys',
    visionModelHint:
      'Vision ekosalelel configuration ya model oyo ya auxiliary — model oyo ekokoka kotanga image ekopota wapi, te na provider oyo ebandi te.',
    visionModelLink: 'Pota model ya vision na Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} bisaka ya bisadilu ya kukanguka`,
    configureToolset: label => `Sungula ${label}`,
    toggleToolset: label => `Bongola ${label} ensemble d'outils`,
    skillsLoadFailed: 'Ba skill esalala ko bongoma',
    toolsetsRefreshFailed: 'Ba toolset esalala ko seza mboka',
    skillEnabled: 'Skill ebongomami',
    skillDisabled: 'Skill ekokwe',
    toolsetEnabled: 'Toolset ebongomami',
    toolsetDisabled: 'Toolset ekokwe',
    appliesToNewSessions: name => `${name} ebanga na mikanda ya mboka.`,
    failedToUpdate: name => `Esalala ko seza mboka ${name}`,
    sortMostUsed: 'Ekosalelami mingi',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Ekosalelami mingi',
    sortLeastUsedAsc: '↑ Ekosalelami moke',
    enableAll: 'Bongoma nyonso',
    disableAll: 'Kokwe nyonso',
    disableUnused: 'Kokwe tsi kosalelami',
    bulkUpdated: count => `Me bongiswa ${count} ${count === 1 ? 'item' : 'items'} sambu na bansungi ya mpa.`,
    bulkNoChange: 'Moko te soki moko kosala.',
    usageCount: count => `kosalelami ${count}×`,
    provenance: {
      agent: 'Wekota',
      bundled: 'Ya ndako',
      hub: 'Kisika ya kuvukana'
    },
    emptyNoneFound: noun => `Te zwami ${noun}`,
    emptyNothingMatches: query => `Moko te kotalana na “${query}”.`,
    emptyNoneAvailable: noun => `Moko ${noun} te zali eteyi.`,
    changesApplyNewSessions: 'Ba mbongusu ekosala na bongo ya mpoka.',
    skillUpdated: 'Skill sezi mboka',
    edit: 'Yekola',
    tabPlugins: 'Ba plugin',
    searchPlugins: 'Tala plugins...',
    pluginsCount: n => `${n} ba plugins`,
    pluginsEmptyTitle: 'Plugins te ezalanga',
    pluginsEmptyDesc:
      'Installa oyo eza na repository ya Git ebove — plugins ya agent ekotambwisa te ekosala ntaduli tii ekopesi.',
    pluginsNoMatch: 'Plugin te ezali koyokana na search oyo',
    pluginsLoadFailed: 'Kokoka kotanga plugins',
    pluginsInstall: 'Tula',
    pluginsInstallOk: name => `Plugin "${name}" esalamisi`,
    pluginsInstallFailed: 'Installation ekosaka ntaduli',
    pluginsInstallPlaceholder: 'mukili/mboka to https://github.com/mukili/mboka',
    pluginsRescan: 'Kotala lisusu',
    pluginsRescanFailed: 'Kotala lisusu kosaka ntaduli',
    pluginsStatusDisabled: 'ekangami',
    pluginsStatusEnabled: 'ekopesi',
    pluginsSearchFailed: 'Search ya GitHub ekosaka ntaduli',
    pluginsDiscoverAction: query => `Tala GitHub ya "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} bima ya kubika ya kutulwa kidimbu openamer-plugin sambu na "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nanga te eza na GitHub ya "${query}" — search oyo ekotanga repositories oyo eza na topic openamer-plugin pe, search ya GitHub oyo ekotanga te user te ekopesi ekosala limite ya mbale. Installa owner/repo ya kprecis ebove.`,
    pluginsStatusInactive: 'ekotambwisa',
    pluginsToggleFailed: 'Kokoka kobongola mobelobeli ya plugin'
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody:
        'Yai ke basisa bima ya mpa ya kusonika, na kusadila yai bonso luyantiku. Yo lenda vanda na ntangu ya kuluta.',
      genericError: 'Kubasisa me fikama — meka diaka to sola ngindu.',
      referenceImageTooLarge: 'Kifwanisu ya ntina me lutisa nene. Sadila mosi na nsi ya 16 MB.',
      referenceImageInvalid: 'Kifwanisu yina ya ntina ke tangama ve. Sadila PNG, JPG, WebP to GIF.',
      adopt: 'Zwa',
      startOver: 'Yantika diaka',
      title: 'Bongoma banyuki',
      placeholder: 'Sakola banyuki mpo ko bongoma…',
      promptHint: 'Andika description, nsima tinda Enter mpo kosala mibayi ya appearance.',
      readyHint: 'Tinda Enter mpo kosala mibayi ya appearance na description ya yo.',
      generate: 'Bongoma',
      generating: 'Kobongoma…',
      retry: 'Koba lisusu',
      hatch: 'Kokota',
      spawning: 'Kotangwa…',
      hatching: 'Kokota banyuki ya yo…',
      hatchingSub: 'Koyala moko…',
      hatched: 'Ekotota!',
      hatchRow: (_state, done, total) => `Kobongoma frame ${done} na ${total}…`,
      hatchComposing: 'Kopangisa…',
      hatchSaving: 'Bantonde…',
      namePlaceholder: 'Bana banyuki ya yo',
      staleBackend: 'Zongisa OpenAmer mpo ko bongoma banyuki.',
      backgroundHint: 'Okotala ko banda yango — OpenAmer atoyebela yo ntango oyo ekosala.',
      slowProviderHint: 'Eshi koka kozala minutes mingi',
      remix: 'Bongoma lisusu',
      remixConfirmTitle: 'Bongoma lisusu appearance oyo?'
    },
    installTheme: {
      title: 'Tula mutindu…',
      pageTitle: 'Tula mutindu',
      placeholder: 'Sosa na VS Code Marketplace...',
      loading: 'Ke sosa na Marketplace...',
      error: 'Ke lenda kuma ve na Marketplace.',
      empty: 'Mintindu ya kufwanana kele ve.',
      install: 'Tula',
      installing: 'Ke tula...',
      installed: 'Me tulama',
      installs: count => `${count} kukotisa`
    },
    settingsFields: 'Bisika ya bisadilu',
    mcpServers: 'Basantilire ya MCP',
    archivedChats: 'Bansangu ya me bokama',
    sections: {
      maintenance: 'Kubatika',
      sessions: 'Basantinu',
      system: 'Sistemi',
      usage: 'Kusadila'
    },
    sectionDescriptions: {
      maintenance: 'Badiagnostiki, babakapu, mukuratori, mpi data ya memware',
      sessions: 'Sosa mpi yala basantinu',
      system: 'Statuti, balog, mpi bisalu ya sistemi',
      usage: 'Token, ntalu, mpi kisalu ya mayele na ntangu'
    },
    nav: {
      newChat: {
        title: 'Sesio ya mpa',
        detail: 'Yantika sesio ya mpa'
      },
      settings: {
        title: 'Bisadilu',
        detail: 'Lungisa OpenAmer desktop'
      },
      skills: {
        title: 'Makoki',
        detail: 'Mayele, bisadilu, mpi basantilire ya MCP'
      },
      messaging: {
        title: 'Kutindisa bansangu',
        detail: 'Lungisa Telegram, Slack, Discord, mpi bankaka'
      },
      artifacts: {
        title: 'Bima ya kubasisa',
        detail: 'Tala bima ya me basama'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paneli ya basantinu',
        detail: 'Sosa, kangisa, mpi yala basantinu'
      },
      system: {
        title: 'Paneli ya sistemi',
        detail: 'Statuti ya gateway, balog, yantika diaka/kulumisa'
      },
      usage: {
        title: 'Panneau ya kusadila',
        detail: 'Token, ntalu, mpe kisalu ya mayele'
      }
    },
    providerNavigate: 'Kwenda',
    providerSessions: 'Bisalu',
    refresh: 'Vutukila',
    refreshing: 'Kuvutukila...',
    noResults: 'Bidimbu ya kufwana kele ve.',
    pinSession: 'Kanga kisalu',
    unpinSession: 'Kangula kisalu',
    exportSession: 'Basisa kisalu',
    deleteSession: 'Katula kisalu',
    noSessions: 'Bisalu kele ve ntangu yayi.',
    gatewayRunning: 'Kielo ya nsangu ke na ntinu',
    gatewayStopped: 'Kielo ya nsangu me yimina',
    restartGateway: 'Yantika diaka kielo',
    gatewayRestartFailed: 'Kuvutukila kielo kuluta ve.',
    updateOpenAmer: 'Yidika OpenAmer',
    actionRunning: 'ke na ntinu',
    actionDone: 'me manisa',
    actionFailed: 'kuluta ve',
    actionStartedWaiting: 'Kisalu me yantika, kevingila mutindu...',
    loadingStatus: 'Kutula mutindu...',
    recentLogs: 'Bansangu ya mpa',
    noLogs: 'Bansangu kele ve ntangu yayi.',
    statSessions: 'Bisalu',
    statApiCalls: 'Bingogo ya API',
    statTokens: 'Token na kati/na nganda',
    statCost: 'Ntalu ya kukadila',
    loadingUsage: 'Kutula kisalu...',
    retry: 'Meka diaka',
    dailyTokens: 'Token ya kilumbu',
    input: 'kukota',
    output: 'kubasika',
    noDailyActivity: 'Kisalu ya kilumbu kele ve.',
    topModels: 'Bamodel ya ntwala',
    noModelUsage: 'Kusadila model kele ve ntangu yayi.',
    topSkills: 'Mayele ya ntwala',
    noSkillActivity: 'Kisalu ya mayele kele ve ntangu yayi.',
    logFile: 'Fisye ya bansangu',
    logLevel: 'Nivo',
    close: 'Kokwe Command Center',
    paletteTitle: 'Palette ya commande',
    back: 'Koka',
    searchPlaceholder: 'Samba bongo, ba vue, ba action',
    goTo: 'Kende na',
    goToSession: 'Kende na bongo',
    branches: 'Matavi',
    commands: 'Bantuma',
    startInBranch: branch => `Mok conversation ya mpoka na ${branch}`,
    commandCenter: 'Centre ya Kuzola',
    appearance: 'Lolenge',
    settings: 'Ba paramètre',
    changeTheme: 'Bongola theme',
    changeColorMode: 'Bongola mode ya couleur…',
    pets: {
      title: 'Banyuki',
      placeholder: 'Search banyuki…',
      loading: 'Kutulama galeri ya petdex…',
      error: 'Eshi tezeka kokota galeri ya petdex.',
      staleBackend: 'Zongisa OpenAmer mpo kosala banyuki — backend esalaka mbotale feature oyo.',
      empty: 'Banyuki oyo bayekwanana tezali.',
      turnOff: 'Simboya',
      turnOn: 'Bongola',
      installed: 'Bati',
      generatedTag: 'Bongomwa',
      adoptFailed: 'Eshi tezeka koyambwa banyuki oyo.',
      toggleFailed: 'Eshi tezeka kobongola banyuki.',
      noneAvailable: 'Banyuki tezali — chola eyi kati ya kokota mpo ko bati.'
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions actives ${count}`,
    days: count => `${count}j`,
    actualCost: cost => `sika ${cost}`,
    noUsage: period => `Usage tezali na mikolo ${period} oyo esalaka.`,
    actions: count => `${count} mosala`,
    logSearchPlaceholder: 'Chuja matalaki ya log...',
    maintenance: {
      runOps: 'Mambu ya kusosa mbi',
      doctor: 'Bongola doctor',
      doctorDesc: 'Check health ya installation, config, na providers',
      securityAudit: 'Audit ya sécurité',
      securityAuditDesc: 'Scan config na skills mpo kotanga paramètres oyo bazali na risque',
      backup: 'Bongoma backup',
      backupDesc: 'Zip config, memories, skills, na sessions',
      debugShare: 'Partage ya debug',
      debugShareDesc: 'Upload rapport ya redacted + logs, zala liens oyo ekotoma (esimbwisa na 6h)',
      debugShareRunning: 'Kotinda rapport ya debug...',
      debugShareLinks: 'Liens ya partage',
      debugShareFailed: 'Partage ya debug esalaka te',
      copyLink: 'Kopoya lien',
      linkCopied: 'Lien ekopoyi',
      curator: 'Curator ya skills',
      curatorDesc: 'Review ya background oyo ebombwa skills oyo agent esala mpe bazali te',
      curatorPaused: 'Eyeleli',
      curatorActive: 'Actif',
      curatorDisabled: 'Kukatwa',
      curatorLastRun: when => `Bokota oyo esalaki ${when}`,
      curatorNeverRan: 'Esalaka te',
      pause: 'Kuyima',
      resume: 'Kozongisa',
      runNow: 'Bongola sika',
      memoryData: 'Data ya mémoire',
      memoryDataDesc: 'Mofilingi ya memoire ya ndembu oyo bayingisoma na moloko oyo mosusu',
      memoryProvider: name => `Mopanzali oyo mosusu: ${name}`,
      builtinMemory: 'ya ndembu',
      memoryFile: 'Memoire ya mowakilisi (MEMORY.md)',
      userFile: 'Profili ya mowuzi (USER.md)',
      bytes: size => size,
      empty: 'boze',
      resetMemory: 'Sindika memoire',
      resetUser: 'Sindika profili',
      resetAll: 'Sindika yonso',
      resetConfirm: target => `Boma ${target}? Oyo ekotambwisa te.`,
      resetDone: files => `${files} ebomi.`,
      resetFailed: 'Sindika memoire ekotambwisa',
      actionStarted: name => `${name} yantikaka — ke landa log...`,
      actionFailed: name => `${name} kukonda kuyantika`,
      running: 'Ezalaka...',
      viewLog: 'Manda ya ntoko'
    }
  },
  messaging: {
    states: {
      connecting: 'Kukangama',
      disabled: 'Kusala ve',
      fatal: 'Kifu',
      gateway_stopped: 'Kielo ya nsangu kimekama',
      not_configured: 'Yau kutula',
      pending_restart: 'Yau kubanda diaka',
      retrying: 'Kumeka diaka',
      startup_failed: 'Kubanda kufwidi',
      connected: 'Kukangama'
    },
    unknown: 'Kuzebi ve',
    hintPendingRestart: 'Banda diaka kielo ya nsangu na bar ya statuso sambu kusadila mvandi yayi.',
    hintGatewayStopped: 'Banda kielo ya nsangu na bar ya statuso sambu kukangama.',
    credentialsSet: 'Bidimbu ya nzila bitulwa',
    needsSetup: 'Yau kutula',
    gatewayStopped: 'Kielo ya nsangu kimekama',
    getCredentials: 'Baka bidimbu yaku',
    openSetupGuide: 'Kangula mukanda wa kutula',
    required: 'Ya mfunu',
    recommended: 'Ya mbote',
    noTokenNeeded: 'Plataformu yayi yau zola ve tokenu awa. Sadila mukanda wa kutula na zulu, mpe kupesa nzila na nsi.',
    enabled: 'Yapeswa nzila',
    disabled: 'Kusala ve',
    unsavedChanges: 'Mvandi yasimpwa ve',
    saving: 'Kusimpa...',
    saveChanges: 'Simpa mvandi',
    saved: 'Yasimpwa',
    replaceValue: 'Soba valere ya ntangu yayi',
    openDocs: 'Kangula mikanda',
    restartToApply: 'Mvandi yayi yatadila na nima ya kubanda diaka kielo ya nsangu.',
    restartToReconnect: 'Bidimbu ya nzila ya mpa bitadila na nima ya kubanda diaka kielo ya nsangu.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokenu ya bot',
        help: 'Vanga bot na @BotFather, mpe paka tokenu yau kupesa nge.',
        placeholder: 'Paka tokenu ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID ya bakwikidi ya Telegram yapeswa nzila',
        help: 'Ya mbote. ID ya nimero yatulwa na koma, kufuma na @userinfobot. Kana ve, muntu yonso lenda tinda DM na bot yaku.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Yau zola kaka na birse ya réseau yina Telegram kukangwa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokenu ya bot',
        help: 'Vanga aplikasio na Discord Developer Portal, yika bot, mpe paka tokenu yau.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID ya bakwikidi ya Discord yapeswa nzila',
        help: 'Ya mbote. ID ya bakwikidi ya Discord yatulwa na koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mutindu ya mvutu',
        help: 'ntete, yonso, to kuzimisa.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kubika bantu yonso ya Discord',
        help: 'Kisalu ya kuyedisa mpamba. Kana kieleka, muntu yonso lenda tinda DM na bot kukonda listi ya kubika.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya kanali ya nzo',
        help: 'Kanali yina bot ke tindaka bamessage ya kusonga (cron output, bakundwadi).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Zina ya kanali ya nzo',
        help: 'Zina ya kumonisa kanali ya nzo na logs ti status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kubika bantu yonso ya iMessage',
        help: 'Kana kieleka, luta listi ya kubika ya BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kubika bantu yonso ya Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanali ya nzo'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kubika bantu yonso ya QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanali ya nzo ya QQ',
        help: 'Kanali to kimvuka ya ntete ya kutinda cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Zina ya kanali ya nzo ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Sadila token ya bot katuka OAuth & Permissions nima ya kukotisa app na nge ya Slack.',
        placeholder: 'Kumata token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Tokeni ya app ya Slack',
        help: 'Sadila tokeni ya app yina kele mfunu sambu na Socket Mode.',
        placeholder: 'Tula tokeni ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ba ID ya bakoresi ya Slack yina me ndimamaka',
        help: 'Yo ke mbote. Ba ID ya bakoresi ya Slack ya me kabwanaka na virgule.'
      },
      MATTERMOST_URL: {
        label: 'URL ya serveur',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tokeni ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ba ID ya bakoresi yina me ndimamaka',
        help: 'Yo ke mbote. Ba ID ya bakoresi ya Mattermost ya me kabwanaka na virgule.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tokeni ya kukota'
      },
      MATRIX_USER_ID: {
        label: 'ID ya koresi ya bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ba ID ya bakoresi ya Matrix yina me ndimamaka',
        help: 'Yo ke mbote. Ba ID ya bakoresi ya me kabwanaka na virgule na format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya bridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge ya REST ya signal-cli yina ke salaka.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Namba ya telefoni',
        help: 'Namba oyo ekondisami na ponti signal-cli oyo wabo.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Mowuzi ya Signal oyo balingi',
        help: 'Mekambwisi. Mowuna ya Signal oyo eyabanana na koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Yaba ponti ya WhatsApp',
        help: 'Ebwama na kipimishi oyo kati. Bika banga te soki tondingo te oyo mokwama oyo ozali na mokano ya koyoba.'
      },
      WHATSAPP_MODE: {
        label: 'Mokanda ya ponti'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Mowuzi ya WhatsApp oyo balingi',
        help: 'Mekambwisi. Namba za telefoni kana ID za WhatsApp oyo eyabanana na koma.'
      }
    },
    search: 'Tala mokanda...',
    loading: 'E-tanga maboko ya mokanda...',
    loadFailed: 'Maboko ya mokanda ekotambwisa etanga',
    advanced: count => `Ya ntalamu (${count})`,
    clearField: key => `Pimisa ${key}`,
    enableAria: name => `Yaba ${name}`,
    disableAria: name => `Bika ${name}`,
    platformEnabled: name => `${name} me funguka`,
    platformDisabled: name => `${name} me kanga`,
    setupSaved: name => `${name} Kubongisa kubikwa`,
    keyCleared: key => `${key} me katulwa`,
    setupUpdated: name => `${name} kutula me sobama.`,
    failedUpdate: name => `Bobongisa ${name} ekotambwisa`,
    failedSave: name => `Bambisa ${name} ekotambwisa`,
    failedClear: key => `Pimisa ${key} ekotambwisa`,
    platformIntro: {}
  },
  starmap: {
    title: 'Grafiki ya mabanza',
    close: 'Kanga grafiki ya mabanza',
    refresh: 'Vutukila',
    memory: 'Mabanza',
    filterAll: 'Nionso',
    filterUsed: 'Kusadilua',
    filterLearned: 'Yalongukidi',
    viewGraph: 'Grafiki',
    loadFailed: 'Kukonda kufungula grafiki ya mabanza',
    loading: 'Kufungula…',
    emptyTitle: 'Kima kilongukidi ko',
    emptyDesc: 'Ntangu OpenAmer ketunga mayele ye mabanza sambu na kisalu na nge, yo kemonanaka awa.',
    share: 'Kabula mapa',
    shareHint:
      'Kopila kode sambu na kukabula mapa yai, to pakula mosi sambu na kufungula. Yo ketula kaka mutindu ya kuyidika, kansi yo ketula ve mabanza na nge to mayele na nge.',
    shareTitle: 'Kota / Basisa mapa',
    sharePlaceholder: 'Pakula kode ya mapa…',
    copy: 'Kopila kode ya mapa',
    copied: 'Kopama!',
    importMap: 'Kota mapa',
    subtitle: (nodes, clusters) => `Mabudi ${nodes} na bitini ${clusters}`,
    importBtn: 'Bongoma',
    importEmpty: 'Pone code ya map to bongoma.',
    importSuccess: nodes => `Map ebongomami na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'map eimporté',
    resetToMine: 'Koka na map ya ngai'
  },
  profiles: {
    setupCopied: 'Ndongiselo ya kubongisa yikopami',
    soulSaved: 'SOUL.md yasungikwa',
    failedLoad: 'Kukonda kutula baprofili',
    failedDelete: 'Kukonda kukatula profili',
    failedCopy: 'Kukonda kukopa ndongiselo ya kubongisa',
    failedLoadSoul: 'Kukonda kutula SOUL.md',
    failedSaveSoul: 'Kukonda kusungika SOUL.md',
    failedCreate: 'Kukonda kubaka profili',
    failedRename: 'Kukonda kuzwisa zina ya profili',
    rename: 'Bongola zina',
    renameMenu: 'Bongola zina…',
    editSoul: 'Soba SOUL.md…',
    copySetup: 'Kopela mbandu ya kutula',
    copying: 'Kukopela...',
    modelLabel: 'Kifwanisu',
    skillsLabel: 'Mayele',
    notSet: 'Yo tulwanga ve',
    soulDesc: 'Ntuma ya sisiteme ti bantuma ya muntu yina kele na kati ya mambu yayi.',
    soulOptional: 'ya kusola',
    soulPlaceholderCloned: 'me kopelwa',
    soulPlaceholderEmpty: 'mpamba',
    unsavedChanges: 'Bambongolo ya kusungwa ve',
    loadingSoul: 'Kutula SOUL.md...',
    emptySoul: 'SOUL.md mpamba — yantika kusonika muntu...',
    saving: 'Kusunga...',
    saveSoul: 'Sunga SOUL.md',
    deleteTitle: 'Kukatula mambu ya muntu?',
    deleteDescPrefix: 'Yayi ta katula',
    deleteDescMid: 'mpe ta katula yo',
    close: 'Fika mikanda',
    nameHint: 'Mikandzo minene, diba, mihingu, na mitondo. Ebandela na mbongo.',
    title: 'Mikanda',
    search: 'Seek mikanda...',
    loading: 'Mikanda katikaoload...',
    newProfile: 'Profil mpya',
    allProfiles: 'Mikanda yonso',
    showAllProfiles: 'Show mikanda yonso',
    manageProfiles: 'Manage mikanda...',
    color: 'Boya...',
    autoColor: 'Automatic',
    noProfiles: 'Teki mikanda.',
    selectPrompt: 'Pondola profil kumona mbongo wake.',
    refresh: 'Bongisa mikanda',
    refreshing: 'Mikanda ebongiswami',
    default: 'kiluso',
    defaultBadge: 'Kiluso',
    deleteDescSuffix: 'makiyi.辞',
    deleting: 'Kokolongana...',
    createDesc: 'Mikanda mikoche mitantu ya OpenAmer: config, skills, na SOUL.md ebandana.',
    nameLabel: 'Nom',
    cloneFrom: 'Kopola na',
    cloneFromNone: 'Kati (mpaka)',
    cloneFromDesc: 'Kopola config, skills, na SOUL.md na profil oyo oyombonami.',
    cloneFromDefault: 'Kopola na kiluso',
    cloneFromDefaultDesc: 'Kopola config, skills, na SOUL.md na profil yo ya kiluso.',
    nameRequired: 'Nom ebandeli.',
    creating: 'Kobongami...',
    createAction: 'Sala profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Bikila ku ${name}`,
    actionsFor: name => `Mikolo ya ${name}`,
    colorFor: name => `Moko ya ${name}`,
    setColor: color => `Sita moko ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'mazinga',
    soulPlaceholder: mode => `Nkombo ya sistemu / persona ya profila oyo.
Sima na moke mpo na kolinga ${mode} ya moke.`,
    invalidName: hint => `Nkombo te. ${hint}`,
    renameTitle: 'Bikila profila',
    renameDescPrefix: 'Bikila kolinga koloba profila na directory mpe script ya wrapper na ',
    renameDescSuffix: '.',
    newNameLabel: 'Nkombo ya moke',
    renaming: 'Bikila kolinga...',
    created: 'Profila esalemi',
    renamed: 'Profila esalemi bikila',
    deleted: 'Profila esalemi koloba'
  },
  cron: {
    close: 'Kanga cron',
    title: 'Misala ya ntangu',
    search: 'Sosa misala ya cron...',
    loading: 'Kutula misala ya cron...',
    states: {
      enabled: 'Yikangulwa',
      scheduled: 'Yabikwa ntangu',
      running: 'Yatalantaka',
      paused: 'Yasikamiswa',
      disabled: 'Yikangwa',
      error: 'Kifu',
      completed: 'Yasilwa'
    },
    days: {
      '0': 'Dimanche',
      '1': 'Lumbu ya ntete',
      '2': 'Lumbu ya zole',
      '3': 'Lumbu ya tatu',
      '4': 'Lumbu ya iya',
      '5': 'Lumbu ya tanu',
      '6': 'Lumbu ya sambanu',
      '7': 'Lumingu'
    },
    topOfHour: 'Na ntete ya konso ora',
    newCron: 'Cron ya mpa',
    emptyDescNew:
      'Pesa ntangu ya kulomba nde yo salama na ntendulu ya cron. OpenAmer ta sala yo mpe ta tinda bima na kisika ya nge ta sola.',
    emptyDescSearch: 'Meka nsangu ya kusosa ya nene.',
    emptyTitleNew: 'Bisalu ya ntangu kele ve naino',
    emptyTitleSearch: 'Kuwakana kele ve',
    last: 'Ya nsuka:',
    next: 'Ya kulanda:',
    noRuns: 'Kusala kele ve naino',
    manage: 'Kutwala',
    showRuns: 'Monisa bisalu',
    hideRuns: 'Bumba bisalu',
    runHistory: 'Mambu ya bisalu',
    failedDelete: 'Kukonda kukatula kisalu ya cron',
    failedSave: 'Kukonda kubika kisalu ya cron',
    editTitle: 'Kusoba kisalu ya cron',
    createTitle: 'Kisalu ya cron ya mpa',
    editDesc: 'Soba ntangu, nsangu, to sika ya kutinda. Mbongwana ke wakana na ntangu ya kulanda.',
    createDesc: 'Panga nsangu na kusala yawu mosi. Sadila cron to ndonga ya mpeve bonso "konso miniti 15".',
    nameLabel: 'Nkumbu',
    namePlaceholder: 'Nsangu ya suka',
    promptLabel: 'Nsangu',
    promptPlaceholder: 'Fimpika ba fil ya Slack ya me katuka ku tanga mpi tindila mu email ya 5 ya ntwala...',
    frequencyLabel: 'Ntangu',
    deliverLabel: 'Tinda na',
    deliverNeedsHomeChannel: 'tula kanal ya nzo ntwala',
    modelDefault: 'Ya nkaka (model ya ntoto)',
    customScheduleLabel: 'Ntangu ya mpeve',
    customPlaceholder: '0 9 * * * to bilumbu ya kisalu na 9 ya suka',
    customHint: 'Ndonga ya cron, to ndonga bonso "konso ora" to "bilumbu ya kisalu na 9 ya suka".',
    optional: 'Ya luzolo',
    promptRequired: 'Nsangu kele ya tela.',
    promptScheduleRequired: 'Mambu ya kulomba mpe ndonga ya ntangu kele mfunu.',
    scheduleRequired: 'Ndonga ya ntangu kele mfunu.',
    scriptOnlyEditHint: 'Kisalu ya skripti kaka (ka lomba AI ve). ID ya kisalu:',
    saveChanges: 'Bumba mbongwana',
    createAction: 'Sala cron',
    tabs: {
      jobs: 'Misalu',
      blueprints: 'Mbandu ya kusala'
    },
    blueprints: {
      tab: 'Mbandu ya kusala',
      startFrom: 'Banda na',
      custom: 'Ya muntu',
      subtitle: 'Misala ya mpito ya kuyilama',
      dialogDesc: 'Fulusa mambu mpe ndonga yo.',
      scheduleIt: 'Ndonga yo',
      scheduling: 'Kundonga...',
      scheduled: 'Mbandu ya kusala me ndongwa',
      loading: 'Kutula mbandu ya kusala...',
      failedLoad: 'Kutula mbandu ya kusala kulunga ve',
      emptyTitle: 'Mbandu ya kusala kele ve',
      emptyDesc: 'Mbandu ya kusala ya mpito kele ve na backend yai.'
    },
    paused: 'Cron ekabimbi',
    triggered: 'Cron ekalombi',
    deleted: 'Cron ekafukua',
    created: 'Cron ekasakoma',
    updated: 'Cron ebongola',
    failedLoad: 'Koyeleza mikɔndɔ ya Cron',
    failedUpdate: 'Koyeleza kobongola kɔndɔ ya Cron',
    failedTrigger: 'Koyeleza kolombisa kɔndɔ ya Cron',
    modelLabel: 'Mɔdeli',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    deliveryLabels: {
      local: 'Desktop oyo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeli'
    },
    scheduleLabels: {
      daily: 'Mokolo',
      weekdays: 'Mokolo ya moke',
      weekly: 'Mokolo ya moke',
      monthly: 'Mokolo ya moke',
      hourly: 'Mokolo ya moke',
      'every-15-minutes': 'Mokolo ya 15 miniti',
      custom: 'Ya nge mosi'
    },
    scheduleHints: {
      daily: 'Mokolo ya mokolo na 9:00 AM',
      weekdays: 'Mokolo ya Monday to Friday na 9:00 AM',
      weekly: 'Mokolo ya Monday na 9:00 AM',
      monthly: 'Mokolo ya mokolo ya moke ya mokolo na 9:00 AM',
      hourly: 'Na mokolo ya mokolo ya moke',
      'every-15-minutes': 'Mokolo ya 15 miniti',
      custom: 'Sintaksi ya Cron to lusimi ya muntu'
    },
    dayFallback: value => `zu ${value}`,
    everyDayAt: time => `Kila zu na ${time}`,
    weekdaysAt: time => `Zuzu ya kisalu na ${time}`,
    everyDayOfWeekAt: (day, time) => `Kila ${day} na ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kila ngonda na zu ${dayOfMonth} na ${time}`,
    everyHourAt: minute => `Kila ora na :${minute}`,
    actionsFor: title => `Mikolo ya ${title}`,
    actionsTitle: 'Bikambi ya cron job',
    resume: 'Kutubula cron',
    pause: 'Kutula cron',
    resumeTitle: 'Kutubula',
    pauseTitle: 'Kunika',
    triggerNow: 'Kutumbula kota',
    edit: 'Bongola cron',
    deleteTitle: 'Fuma cron job?',
    deleteDescPrefix: 'Yayi ekufuma ',
    deleteDescSuffix: ' muna mbebe. Ekutula kusalela muna mbebe.',
    deleting: 'Kufuma...',
    resumed: 'Cron ekutubulami',
    runOk: 'Ee',
    runFailed: 'Kusala ve'
  },
  artifacts: {
    search: 'Sosa bima...',
    refresh: 'Vutukila bima',
    refreshing: 'Kuvutukila bima',
    indexing: 'Kutula ndandanda ya bima ya sesio ya mpa',
    tabAll: 'Yonso',
    tabImages: 'Bifwanisu',
    tabFiles: 'Bafisile',
    tabLinks: 'Banzila',
    noArtifactsTitle: 'Ka bima monana ve',
    noArtifactsDesc: 'Bifwanisu mpi bima ya bafisile yina me salama ta monana awa ntangu ba sesio ke basisa yo.',
    failedLoad: 'Bima ya kukota ve',
    openFailed: 'Kukangula kuluta ve',
    itemsImage: 'bifwanisu',
    itemsLink: 'banzila',
    itemsFile: 'bafisile',
    itemsGeneric: 'bima',
    zero: '0',
    colTitleLink: 'Nkombo ya nzila',
    colTitleFile: 'Nkombo',
    colTitleDefault: 'Ntu-dyambu / nkombo',
    colLocationLink: 'URL',
    colLocationFile: 'Nzila',
    colLocationDefault: 'Kisika',
    colSession: 'Lukutakanu',
    kindImage: 'Kifwanisu',
    kindFile: 'Fayilo',
    kindLink: 'Linki',
    chat: 'Kusolula',
    copyUrl: 'Kukopa URL',
    copyPath: 'Kukopa nzila',
    rangeOf: (start, end, total) => `${start}-${end} ya ${total}`,
    goToPage: (itemLabel, page) => `Kende na pajia ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Lukutakanu ya mpa',
      skills: 'Makoki',
      messaging: 'Kutuma nsangu',
      artifacts: 'Bisalu'
    },
    searchAria: 'Kusosa lukutakanu',
    searchPlaceholder: 'Kusosa lukutakanu…',
    clearSearch: 'Kukatula kusosa',
    results: 'Mvutu',
    pinned: 'Bikangama',
    sessions: 'Lukutakanu',
    cronJobs: 'Bisalu ya Cron',
    groupAriaGrouped: 'Songa basesio bonso liste mosi',
    groupAriaUngrouped: 'Vukisa basesio na kisika ya kisalu',
    showProjects: 'Songa baproje',
    showSessions: 'Songa basesio',
    groupTitleGrouped: 'Kabula basesio',
    groupTitleUngrouped: 'Vukisa na kisika ya kisalu',
    allPinned: 'Bintu yonso awa kele ya kukangama. Kangula disolo mosi sambu na kumonisa yo na ba recent.',
    shiftClickHint: 'Shift-click disolo sambu na kukanga',
    noWorkspace: 'Kisika ya kisalu ve',
    noProject: 'Proje ve',
    projectEmpty: 'Basesio ve ntete',
    noSessions: 'Basesio ve ntete',
    projects: {
      sectionLabel: 'Baproje',
      newButton: 'Proje ya mpa',
      createTitle: 'Proje ya mpa',
      createDesc: 'Pesa kisika ya kisalu zina, yika folda mosi to mingi.',
      renameTitle: 'Soba zina ya proje',
      addFolderTitle: 'Yika folda',
      namePlaceholder: 'mu mbandu, Skunkworks',
      foldersLabel: 'Bafolda',
      ideaLabel: 'Ngindu',
      ideaPlaceholder: 'Proje yayi kele na nki? (yo ke bikaniswa na IDEA.md)',
      ideaGenerate: 'Bimisa ngindu',
      ideaGenerating: 'Ke bimisa…',
      ideaShuffle: 'Kebula ba modɛlɛ',
      noFolders: 'Ba dosie me yikwa ve.',
      addFolder: 'Yika dosie',
      primaryBadge: 'ya ntete',
      removeFolder: 'Katula',
      create: 'Sala',
      menu: 'Bisalu ya proje',
      menuRename: 'Pesa zina ya mpa',
      menuAppearance: 'Kumonika',
      noColor: 'Langi ve',
      menuAddFolder: 'Yika dosie',
      menuSetActive: 'Tula ya kisalu',
      menuDelete: 'Futa',
      reveal: 'Monisa na dosie',
      copyPath: 'Kopa nzila',
      removeFromSidebar: 'Bomba na sidebar',
      createFailed: 'Koyeleza kosakoma sambwisi',
      staleBackend:
        'Bongola backend ya OpenAmer wosakoma sambwisi — backend yo baba monotanga than app yo ya desktop (Bɔzɔni → Mɔdeli → Backend).',
      deleteConfirm: 'Yayi ekufuma projekti ya kimbila muna OpenAmer. Mifila, git repos, muna worktrees ekutikala.',
      startWork: 'Sambwisi ya kosala mpya',
      newWorktreeTitle: 'Sambwisi ya kosala mpya',
      newWorktreeDesc: 'Bana lutendo ya sambwisi yo ya kosala.',
      branchPlaceholder: 'nd. my-feature',
      baseBranchPlaceholder: 'Teyisa lutendo…',
      baseBranchNone: 'Lutendo tena kongwa',
      startWorkFailed: 'Koyeleza kosakoma sambwisi ya kosala',
      convertBranch: 'Badika lutendo…',
      convertBranchTitle: 'Badika lutendo',
      convertBranchDesc: 'Yungula lutendo oyo ekotumuki, ko ndala sambwisi ya kosala ya lutendo oyo ikotumuki.',
      convertBranchPlaceholder: 'Teyisa lutendo…',
      convertBranchInstead: 'Badika lutendo oyo aloshi',
      branchOpenExisting: 'Yungula',
      branchSwitchHome: 'Yunga ndako',
      branchCreateWorktree: 'Sambwisi ya kosala mpya',
      branchesLoading: 'Lutendo loteyama…',
      noBranches: 'Lutendo tena kongwa',
      removeWorktree: 'Kipitisha sambwisi ya kosala',
      removeWorktreeFailed: 'Koyeleza kipitisha sambwisi ya kosala (mabɔkisi matombi te?)',
      removeWorktreeConfirm:
        'Kipitisha na git (ekipitisha mobambuki ya sambwisi ya kosala; lutendo elekalama), ko ntadi pemi nzila na sidebar woyisa sambwisi ya kosala na diski.',
      removeWorktreeDirty:
        'Sambwisi yo ya kosala ekotana mabɔkisi matombi te. Kipitisha ngu (ekitana mabɔkisi), ko ntadi pemi nzila woyisa sambwisi ya kosala na diski.',
      forceRemove: 'Kipitisha ngu',
      back: 'Sambwisi nyonso',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Fungula ${label}`,
      reorder: label => `Bongola mbonge ya ${label}`,
      toggle: label => `Kutumbula sesion ya ${label}`
    },
    row: {
      sessionActions: 'Bisalu ya sesio',
      sessionRunning: 'Sesio ke sala',
      needsInput: 'Ke lomba mambu na nge',
      waitingForAnswer: 'Ke vingila mvutu na nge',
      finishedUnread: 'Me mana — me tanga ve',
      backgroundRunning: 'Kisalu ya nima ke sala',
      renamed: 'Me soba zina',
      renameFailed: 'Kusoba zina me konda',
      renameTitle: 'Soba zina ya sesio',
      renameDesc: 'Pesa disolo yai zina ya kuyibuka. Bika mpamba sambu na kukatula.',
      untitledPlaceholder: 'Sesio ya zina ve',
      ageNow: 'ntangu yai',
      ageDay: 'l',
      ageHour: 'ng',
      pin: 'Pina',
      unpin: 'Kipina',
      copyId: 'Kopola ID',
      export: 'Kubasisa',
      branchFrom: 'Bwala',
      rename: 'Bongola zina',
      archive: 'Kimbila',
      newWindow: 'Fungula window ya sukulu',
      hideTabBar: 'Fima bar ya tab',
      openInNewTab: 'Kangula na tab ya mpa',
      openInSplit: 'Kangula na biteni',
      copyIdFailed: 'Kukuka ve kukopa ID ya sesio',
      actionsFor: title => `Bisalu ya ${title}`,
      handoffOrigin: platform => `Kuvana ku ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Disolo ${id}`,
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Ntete ya lumbu yai',
      yesterday: 'Make',
      thisWeek: 'Ntete ya lumingu yai',
      lastWeek: 'Lumingu ya meluta',
      thisMonth: 'Ntete ya ngonda yai'
    },
    loading: 'Koteya…',
    loadMore: 'Yuela mosala',
    noMatch: query => `Kuna sesion mosi ya “${query}”.`,
    newSessionIn: label => `Sesion ya sukulu muna ${label}`,
    showMoreIn: (count, label) => `Monisa ${count} muna ${label}`,
    loadCount: step => `Kutumbula ${step} muna mbebe`
  },
  statusStack: {
    coding: {
      scopeBranch: 'Tini',
      scopeLastTurn: 'Ntangu ya nsuka',
      commit: 'Kukotisa',
      commitAndPush: 'Kukotisa & Kutinda',
      commitPlaceholder: 'Nsangu (⌘↵ ya kukotisa)',
      generateCommitMessage: 'Yidika nsangu ya kukotisa',
      stopGenerating: 'Yeka kuyidika',
      createPr: 'Yidika PR',
      openPr: 'Kangula PR',
      ghMissing: 'Tula GitHub CLI (gh) mpe kotisa nge sambu na kukangula PRs',
      agentShip: 'Lomba OpenAmer kukangula PR',
      agentShipPrompt:
        'Tala mbongolo ya ntangu yai, kotisa yo ti nsangu ya kukotisa ya conventional-commit ya pwelele, tinda tini, mpe kangula PR.',
      newBranch: 'Tini ya mpa',
      worktrees: 'Biti ya kisalu',
      title: 'Nkita ya kusalaka',
      noBranch: 'Branch mosi mosi',
      detached: 'Yakomisaka',
      clean: 'Moke',
      changed: count => `${count} me soba`,
      ahead: count => `${count} na ntwala`,
      behind: count => `${count} na nima`,
      review: 'Kutala',
      close: 'Kufuta',
      openChanges: 'Futa Changes',
      openFile: 'Futa File',
      stage: 'Etapa',
      unstage: 'Sula etapa',
      stageAll: 'Stage nionso',
      viewAsTree: 'Tala ndenge ya tree',
      viewAsList: 'Tala ndenge ya list',
      revert: 'Kuyakisa',
      revertAll: 'Yisa lisangi tous',
      revertConfirm: 'Yobola masuku na mosusu oyo mpe komona ye mokotama ya komiti? Oyo ekotoboma te.',
      revertAllConfirm: 'Yobola masuku tous mpe komona mosusu mpe kosala mokotama ya komiti? Oyo ekotoboma te.',
      staged: 'Eyengisami',
      noChanges: 'Masuku te',
      notRepo: 'Ezanga indumba ya git',
      noDiff: 'Teza moninga ya kosala',
      scopeUncommitted: 'Ekomiti te',
      branchOffFrom: base => `Kutambisa nsona ya sambizama kuna ${base}`,
      switchTo: branch => `Kende kuna ${branch}`,
      switchFailed: branch => `Kutambisisa kuna ${branch} kimpasa`
    },
    agents: 'Bansadi',
    background: count => `${count} Nima`,
    subagents: count => `${count} Ntumwa ya nsi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Misala ${done}/${total}`,
    running: 'Kusala',
    stop: 'Kukanga',
    dismiss: 'Susa',
    exit: code => `kwiza ${code}`
  },
  updates: {
    stages: {
      idle: 'Kulungika…',
      prepare: 'Kulungika…',
      fetch: 'Kuzwa…',
      pull: 'Pene-pene…',
      pydeps: 'Kumanisa…',
      update: 'Kuvukisa OpenAmer…',
      rebuild: 'Kozongisa aplikasyon ya desktop…',
      restart: 'Kuyantika OpenAmer dyaka…',
      done: 'Kubongisa kumana',
      manual: 'Kubongisa ku kisika na nge ya kusonikina',
      guiSkew: 'Kubongisa aplikasio ya kompyuta',
      error: 'Kubongisa kuyimina'
    },
    updateNow: 'Bongisa sesa',
    maybeLater: 'Mbasi na nima',
    manualTitle: 'Bongisa tuka na terminal na nge',
    manualBody:
      'Nge tulaka OpenAmer tuka na nzila ya bamfumu, yo yina bongisa ke salaka kuna mpi. Fimba yai na terminal na nge:',
    manualPickedUp: 'OpenAmer ta baka versio ya mpa ntangu nge ta kangula yo.',
    guiSkewTitle: 'Bongisa aplikasio ya desktop',
    guiSkewBody:
      'Backend bongisamaka, kansi pakete yai ya aplikasio ya desktop sobisamaka ve. Bongisa to tula diaka aplikasio ya desktop ya OpenAmer (AppImage / .deb / .rpm) sambu yo wakana.',
    copy: 'Kopiela',
    copied: 'Me kopielama',
    done: 'Ya salama',
    applyingBody:
      'Mubongisi ya OpenAmer ke baka kisika na fenetre na yo mosi mpi ke kangula diaka OpenAmer yoyosu ntangu yo me manisa. Pona, kukangula diaka OpenAmer nge mosi ve ntangu yo ke bongisa.',
    applyingBodyBackend:
      'Backend ya ntama ke salaka bongisa mpi ta tula diaka. OpenAmer ta vukana diaka yoyosu ntangu yo me vutuka.',
    applyingClose: 'Fenetre yai ta kanga ntangu bongisa ke salama, ebuna OpenAmer ta kanguka yo mosi.',
    errorTitle: 'Bongisa manisaka ve',
    errorBody: 'Kudila ve — kima mosi vilaka ve. Nge lenda meka diaka sesa.',
    notNow: 'Sesa ve',
    applyStatus: {
      preparing: 'Ke bongisa backend…',
      pulling: 'Backend ke bongisa…',
      restarting: 'Backend ke tula diaka sambu yo tula bongisa…',
      notAvailable: 'Bongisa kele ve sambu na backend yai.',
      failed: 'Kubongisa backend kufwidi.',
      noReturn: 'Backend kuvutukidi ve na nzila. Kubongisa lenda kukonda kumanisa — tala host ya backend.'
    },
    appErrors: {
      updateLocked:
        'Kubongisa kukatukidi: windo yankaka ya OpenAmer to terminal ya openamer ke kanga kutula yayi. Kanga yo mpe meka dyaka.',
      updateFailed: 'Kubongisa kumanisidi ve. Kuyika mpasi ve — kima mosi kuvwandidi ve. Lenda meka dyaka ntangu yayi.'
    },
    checking: 'Kusosa mabongisa…',
    checkFailedTitle: 'Kukuka ve kutala mabongisa',
    tryAgain: 'Meka dyaka',
    notAvailableTitle: 'Kubongisa kele ve',
    unsupportedMessage: 'Versio yayi ya OpenAmer lenda kubongisa yau mosi ve na kati ya aplikasio.',
    connectionRetry: 'Tala konnexio na nge mpi meka dyaka.',
    latestBody: 'Nge kele na versio ya nsuka.',
    latestBodyBackend: 'Backend ekotambwisa nzete ya bomoko.',
    allSetTitle: 'Bote yobangi',
    availableTitle: 'Mboboko mpya ebiso.',
    availableBody: 'Nzete mpya ya OpenAmer ekayebana koyengama.',
    availableTitleBackend: 'Mboboko mpya ya backend ebiso.',
    availableBodyBackend: 'Nzete mpya ya backend ya OpenAmer ekayebana koyengama.',
    availableBodyNoChangelog: 'Nzete mpya ekayebana. Mbalo ya release te available na nzete ya installation oyo.',
    moreChanges: count => `+ ${count} mabialu ${count === 1 ? '' : 's'} included.`
  },
  install: {
    stageStates: {
      pending: 'Ke vingila',
      running: 'Ke kutula',
      succeeded: 'Kumaniswa',
      skipped: 'Kulutiswa',
      failed: 'Kufwa'
    },
    oneTimeTitle: 'OpenAmer ke lomba kutula mbala mosi.',
    installCommand: 'Komande ya kutula',
    copyCommand: 'Kopisa komande',
    viewDocs: 'Tala mikanda ya kutula',
    installTo: 'Ta tula na',
    retryAfterRun: 'Monu me salaki yo -- meka dyaka',
    setupChoiceTitle: 'Yidika OpenAmer Desktop',
    setupChoiceDesc:
      'Kangisa aplikasio yayi na gateway ya OpenAmer yina nge me salaka, to tula OpenAmer na kompiyuta yayi.',
    connectExistingTitle: 'Kangisa na OpenAmer yina kele',
    connectExistingShort: 'Kangisa ya kele',
    connectExistingDesc:
      'Sadila backend ya ntama na token ya session to kukota na browser. Kutula ya kisika yayi ta yantika ve.',
    installLocalTitle: 'Kota OpenAmer na kompyuta yai',
    installLocalDesc: 'Kulumusa OpenAmer, sala environment ya Python, mpe tambusa backend na kompyuta yai.',
    localStartUnavailable: 'Kukota na kompyuta yai kukukaka ve. Tanula OpenAmer Desktop mpe meka diaka.',
    remoteSetupTitle: 'Kangamana na OpenAmer ya kele',
    remoteSetupDesc:
      'Kota URL ya gateway na nge. OpenAmer Desktop ta mona kana yo ke na mfunu ya token to kukota na browser.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Sadila URL ya ntoto ya gateway ya OpenAmer; kuvila https:// kana yo ke na ntama.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuzaba kukota ya gateway...',
    probeError: 'Kukuma ve na gateway yina ya OpenAmer.',
    identityProvider: 'siti ya kuzaba muntu na nge',
    authTitle: 'Kukota',
    authSignedIn: 'Kukota na browser kumana.',
    connected: 'Kangamana',
    signIn: 'Kota',
    enterUrlFirst: 'Kota URL ya gateway ntete.',
    signInIncomplete: 'Windau ya kukota kukanguka ntete kukota kumana ve.',
    tokenTitle: 'Token ya session',
    tokenDesc: 'Peta token ya session katuka na file .env ya gateway ya ntama.',
    pasteSessionToken: 'Peta token ya session',
    unsupportedDesc: platform =>
      `Installation automatique ya premier lancement te available na ${platform} yet. Yungu terminal mpe batsa commande oyo, nsima relance app oyo. Lancements oyo elandano will skip étape oyo.`,
    authNeedsOauth: provider => `Boya na ${provider} kotombola gateway oyo.`,
    signInWith: provider => `Boya na ${provider}`,
    incompleteSignInTest: 'Kota moninga ye mbalé kati tester na gateway ya OAuth.',
    incompleteTokenTest: 'Yota token ya session ye mbalé kati tester na gateway yangi.',
    testConnection: 'Tester connexion',
    testSucceeded: (baseUrl, version) => `Kukonecta kuna ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Salisa mpi kangi lisusu',
    backToSetup: 'Kota',
    failedTitle: 'Installation ebangi',
    settingUpTitle: 'Kulungisa OpenAmer Agent',
    finishingTitle: 'Kumalisa',
    failedDesc:
      'Moko ya eto installation ebangi. Na Windows, moko yangi ekotana kana OpenAmer CLI mosala ya desktop ikufi. Soya OpenAmer mosala zose zikufi, koko nsoki. Talula details oyo ezali sima kana log ya desktop kati mona mobimba.',
    activeDesc:
      'Moko ya setup. Installer ya OpenAmer ikitoma dépendances mpi kosalisa machine ya yo. Bosalisi mosusu bakotobanga eto yangi.',
    progress: (completed, total) => `${completed} ya eto ${total} zimati`,
    currentStage: stage => ` -- ntangu yayi: ${stage}`,
    fetchingManifest: 'Kubaka manifeste ya kuyidika...',
    error: 'Kifu',
    hideOutput: 'Bomba bima ya kuyidika',
    showOutput: 'Monisa bima ya kuyidika',
    lines: count => `${count} mukila${count === 1 ? '' : 's'}`,
    noOutput: 'Bima kele ve ntete.',
    cancelling: 'Kukatula...',
    cancelInstall: 'Katula kuyidika',
    transcriptSaved: 'Mukanda wonsene ya mambu me sungama na',
    copiedOutput: 'Me kopiwa!',
    copyOutput: 'Kopa bima',
    reloadRetry: 'Yawsa monoba'
  },
  onboarding: {
    authorizeThere: 'Pesa OpenAmer ndingisa kuna.',
    copyAuthCode: 'Kopya kode ya ndingisa, paka yo na nsi.',
    pasteAuthCode: 'Paka kode ya ndingisa',
    reopenAuthPage: 'Kangula diaka lukaya ya ndingisa.',
    reopenSignInPage: 'Kangula diaka lukaya ya kukota.',
    waitingAuthorize: 'Tuvingidi nge pesa ndingisa...',
    signedIn: 'Mono me kotaka.',
    reopenVerification: 'Kangula diaka lukaya ya kukimina.',
    copy: 'Kopya',
    defaultModel: 'Modelo ya ntete',
    freeTier: 'Nivo ya mpamba',
    free: 'Mpamba',
    change: 'Soba',
    startChatting: 'Yantika',
    apiKeyOptions: {
      openai: {
        description: 'Kukota kingenga na bamodeli ya OpenAI.',
        short: 'Modelo ya kalasi ya GPT'
      },
      gemini: {
        short: 'Bamodeli ya Gemini',
        description: 'Kukota kingenga na bamodeli ya Google Gemini.'
      },
      xai: {
        short: 'Bamodeli ya Grok',
        description: 'Kukota kingenga na bamodeli ya xAI Grok.'
      },
      local: {
        short: 'ya kusadila nzo',
        description:
          'Tinda OpenAmer na nsuka ya nzila ya nzo to ya kusadila nzo yina ke wakana ti OpenAI (vLLM, llama.cpp, Ollama, mpe bwanana).'
      },
      fireworks: {
        short: 'API ya modelo ya kukonda kati',
        description: 'Kukota ya kukonda kati na modelo ya Fireworks AI me bumba'
      },
      openrouter: {
        short: 'Nsapi mosi, modelo mingi',
        description: 'Kuvanda ti modelo ya bankama na nima ya nsapi mosi. Ya kusadila ya mbote sambu na kutula ya mpa.'
      }
    },
    backToSignIn: 'Vutuka na kukota',
    getKey: 'Baka kiyelo',
    replaceCurrent: 'Soba valere ya ntangu yayi',
    pasteApiKey: 'Tula kiyelo ya API',
    localApiKeyPlaceholder: 'Kiyelo ya API (ya kusola — kaka kana nsuka na nge ke lomba mosi)',
    couldNotSave: 'Lungaki ve kubomba kredensiele.',
    connecting: 'Ke kukangisa',
    update: 'Kusoba',
    flowSubtitles: {
      pkce: 'Ke kukangula navigatere na nge sambu na kukota, ebuna ke landa kuna',
      device_code: 'Ke kukangula lutele ya kuzikisa na navigatere na nge — OpenAmer ke kukangisa yau mosi',
      external: 'Kota mbala mosi na terminal na nge, ebuna vutuka na disolo'
    },
    signInFailed: 'Kukota kulungaki ve. Mekisa diaka.',
    pickDifferentProvider: 'Pona muteki ya nkaka',
    headerTitle: 'Tukwisa yo bansa na OpenAmer Agent',
    headerDesc: 'Bokota mokandisi ya modèle koyoka kosala. Bona ntina mosala ekotambwisa moninga click.',
    preparingInstall: 'OpenAmer ekotambwisa koyebwa. Yawona ntina ekotambwisa simba ya miniti oyo mosala ya ntso.',
    starting: 'OpenAmer ekotambwisi…',
    lookingUpProviders: 'Karow mokandisi...',
    collapse: 'Fumba',
    otherProviders: 'Mokandisi mosusu',
    haveApiKey: 'Nina API key',
    chooseLater: 'Nakoyoba mokandisi nsima',
    recommended: 'Ekomonanga',
    connected: 'Ekabokota',
    featuredPitch: 'Abonema mosi, modelo ya ntwala 300+ — nzila ya kuluta ya kusala OpenAmer',
    fireworksPitch: 'API ya modelo ya kukonda kati — modelo ya ntwala ya Fireworks me bumba',
    openRouterPitch: 'Nsapi mosi, modelo ya bankama — ya kusadila ya ntete ya ngolo',
    startingSignIn: provider => `Kuyantika kukota sambu na ${provider}...`,
    verifyingCode: provider => `Kutala kode na nge ti ${provider}...`,
    connectedProvider: provider => `${provider} me kangama`,
    connectedPicking: provider => `${provider} me kangama. Kusola modelo ya ntete...`,
    signInWith: provider => `Kota na ${provider}`,
    openedBrowser: provider => `Beto tukangulaka ${provider} na navigatɛrɛ na nge.`,
    autoBrowser: provider =>
      `Beto tukangulaka ${provider} na navigatɛrɛ na nge. Pesa OpenAmer nzila kuna, mpe nge ta vukiswa na yeka — ke ve kima ya kukopa to kupaste.`,
    externalPending: provider =>
      `${provider} ke kotaka na nzila ya CLI na yau mosi. Sala ntuma yayi na terminal, ebuna vutuka mpe sola "Mono me kota":`,
    deviceCodeOpened: provider => `Beto tukangulaka ${provider} na navigatɛrɛ na nge. Kota kodi yayi kuna:`,
    pro: 'Profesionel',
    price: (input, output) => `${input} kukota / ${output} kubasika kwa Mtok`,
    docs: provider => `${provider} mikanda`
  },
  modelPicker: {
    title: 'Soba modelo',
    current: 'Ya bubu:',
    unknown: '(kuzebi ve)',
    search: 'Filtre baprovidele na bamodel...',
    noModels: 'Me kuta modelo ve.',
    addProvider: 'Yika mufurnisɛrɛ',
    loadFailed: 'Kukaka ve kukotisa bamodɛlɛ',
    noAuthenticatedProviders: 'Bamufurnisɛrɛ ya kukwikilwa kele ve.',
    pro: 'Profesionel',
    proNeedsSubscription: 'Bamodelo ya Pro kele na mfunu ya abonema ya OpenAmer ya kufuta.',
    free: 'Ya mpamba',
    freeTier: 'Nivo ya mpamba',
    priceTitle: 'Ntalu ya kukota / kubasika na milioni ya batokeni',
    wasPrice: 'vandaka'
  },
  rightSidebar: {
    unreadableTitle: 'Lenda tanga ve',
    emptyTitle: 'Mpamba',
    emptyBody: 'Fodolo yayi kele mpamba.',
    treeErrorTitle: 'Kifu ya nti',
    treeErrorBody: 'Nti ya bafile kutanaki na kifu na kumonisa fodolo yayi.',
    tryAgain: 'Meka diaka',
    loadingTree: 'Kutula nti ya bafile',
    loadingFiles: 'Kutula bafile',
    terminalHide: 'Bisa terminal',
    terminalsAria: 'Baterminal',
    terminalNew: 'Terminal ya mpa',
    terminalCloseOthers: 'Kanga yankaka',
    terminalCloseAll: 'Kanga yonso',
    addToChat: 'Yika na disolo',
    aria: 'Bar ya mokolo',
    panelsAria: 'Bitandika bya bar ya mokolo',
    files: 'Système ya fayiri',
    terminal: 'Terminé',
    noFolderSelected: 'Etandala ezali eselemami',
    changeCwdTitle: 'Eyengisa etandala ya keloba',
    remotePickerTitle: 'Pona etandala ya remote',
    remotePickerDescription: 'Tala etandala backend ekotambami.',
    remotePickerSelect: 'Pona etandala',
    openFolder: 'Samba etandala',
    refreshTree: 'Mesalisa nzembo',
    collapseAll: 'Kanga etandala nyonso',
    previewUnavailable: 'Kangeli ezali',
    noProjectTitle: 'Projet ezali',
    noProjectBody: 'Samba projet moko mba tala fayiri na kota masoya.',
    noProjectOpen: 'Projet ezali samba',
    noDiffs: 'Masoya ezali',
    folderTip: cwd => `${cwd} — dinda mu kusoba foleti`,
    couldNotPreview: path => `Kutala preview ya ${path} kimpasa`,
    unreadableBody: error => `Kutala folder oyo (${error}) kimpasa.`
  },
  preview: {
    tab: 'Mboniselo',
    closeOthers: 'Kanga yankaka',
    closeToRight: 'Kanga na diboko ya kunene',
    closeAll: 'Kanga yonso',
    closePane: 'Kanga pane ya mboniselo',
    loading: 'Kutula mboniselo',
    unavailable: 'Kangeli ezali',
    opening: 'Ekosola...',
    hide: 'Simbya',
    openPreview: 'Samba kangeli',
    openInBrowser: 'Samba na navigateur',
    linkHint: '⌘/Ctrl-click na kangeli',
    sourceLineTitle: 'Klik po kotana · shift-click po kongola · simbula na kompozitri',
    source: 'EBANDELA',
    renderedPreview: 'KANGELI',
    web: {
      hideDevTools: 'Mamina DevTools ya mataliso',
      openDevTools: 'Sola DevTools ya mataliso',
      unknownError: 'Error ebondoyi',
      restartedTitle: 'Server ya mataliso asala restart',
      reloadingNow: 'Mataliso moninga bansinga.',
      restartFailedTitle: 'Restart ya server ya mataliso ilumbu',
      restartFailedMessage: 'OpenAmer ekabanji ko restart server.',
      stillWorking:
        'OpenAmer ke sala tii bubu, kansi mvutu ya kutangisa diaka me kuma ntete ve. Nsiku ya servɛrɛ lenda vanda ke sala na ntwala.',
      workspaceReloading: 'Workspace ebongolwa, mataliso moninga bansinga',
      moduleMimeDescription:
        'Module scripts za served na MIME type ya mbote. Mataliso oyo nsima usually server ya static files esala servir app ya Vite/React, kosa server ya projet ya dev.',
      unreachableDescription: 'Page ya mataliso ekabanji te koyoka.',
      fallbackTitle: 'Mataliso',
      appFailedToBoot: 'App ya kumona ntete me konda na kubanda',
      serverNotFound: 'Sevele ke monikaka ve',
      failedToLoad: 'Kutala ntete kukotaka ve',
      tryAgain: 'Meka diaka',
      restarting: 'OpenAmer ke yantikaka diaka...',
      askRestart: 'Lomba OpenAmer na yantika diaka sevele',
      lookingRestart: taskId => `OpenAmer ke sosa sevele ya kutala ntete sambu na kuyantika diaka (${taskId})`,
      restartingTitle: 'Kuyantika diaka sevele ya kutala ntete',
      restartingMessage: 'OpenAmer ke salaka na nima. Tala konsolo ya kutala ntete sambu na kumona kuyela.',
      startRestartFailed: message => `Kukuka ve kuyantika diaka sevele: ${message}`,
      restartFailed: 'Kuyantika diaka sevele kukwayaka ve',
      hideConsole: 'Bomba konsolo ya kutala ntete',
      showConsole: 'Monisa konsolo ya kutala ntete',
      finishedRestarting: message =>
        `OpenAmer me manisa kutangisa diaka servɛrɛ ya kumonisa${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kutangisa diaka servɛrɛ kusalaka ve: ${message}`,
      fileChanged: url => `Fayile me soba, ke tula diaka kumonisa: ${url}`,
      filesChanged: (count, url) => `${count} bisobeso ya fayile, ke tula diaka kumonisa: ${url}`,
      watchFailed: message => `Kukaka ve kutala fayile ya kumonisa: ${message}`,
      loadFailedConsole: (code, message) => `Kutula kusalaka ve${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fungula ${url}`
    },
    closeTab: label => `Fimba ${label}`,
    diff: 'NSOBA',
    unknownSize: 'Ntalu ke zabanin ve',
    binaryTitle: 'Yai ke monana bonso fayile ya bainari',
    binaryBody: label => `Kumonisa ${label} lenda monisa masonama ya kutanga ve.`,
    largeTitle: 'Fayile yai ke nene',
    largeBody: (label, size) => `${label} ke ${size}. OpenAmer ta monisa kaka 512 KB ya ntete.`,
    previewAnyway: 'Monisa ata buna',
    truncated: 'Ke monisa 512 KB ya ntete.',
    noInlineTitle: 'Mboniselo ya kati ve',
    noInlineBody: mimeType => `${mimeType || 'This file type'} lenda kangisama kaka bonso mambu ya nzyunga.`,
    edit: 'Yidika',
    editing: 'Kuyidika',
    unsavedChanges: 'Kusoba ya kubika ve',
    saveFailed: message => `Kubika kukaka ve: ${message}`,
    diskChangedTitle: 'Fayile mesobama na disiki',
    diskChangedBody:
      'Fayile yayi mesobama tuka nge kuyikangula. Sonika diaka na versio na nge, to yambula masoba na nge ye zibula diaka?',
    overwrite: 'Sonika diaka',
    discardReload: 'Yambula & zibula diaka',
    console: {
      deselect: 'Yambula kusola kikota',
      select: 'Sola kikota',
      copyFailed: 'Kukopa bimvululu ya konsolo kukaka ve',
      copyEntry: 'Kopa kikota yayi',
      sendEntry: 'Tinda kikota yayi na disolo',
      messages: count => `${count} minsangu ya konsolo`,
      resize: 'Soba nene ya konsolo ya kumona',
      title: 'Konsolo ya kumona ntete',
      selected: count => `${count} me songwa`,
      sendToChat: 'Tinda na disolo',
      copySelected: 'Kopa ya me songwa na kilibodi',
      copyAll: 'Kopa yonso na kilibodi',
      copy: 'Kopa',
      clear: 'Futa',
      empty: 'Kele na bansangu ya konsolo ve tii ntangu yai.',
      promptHeader: 'Konsolo ya kumona ntete:',
      sentTitle: 'Me tindwa na disolo',
      sentMessage: count => `${count} mwanda ya logi${count === 1 ? 'y' : 'ies'} me kumiswa na kikomelo`
    }
  },
  webhooks: {
    create: 'Sala',
    creating: 'Kobongami...',
    created: 'Salamo',
    copy: 'Kopola',
    deliverOptions: {
      log: 'Kondja',
      email: 'Mokandzo',
      github_comment: 'Mokandzo GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Tala webhooks...',
    loading: 'E-tanga webhooks...',
    loadFailed: 'Webhooks ekotambwisa etanga',
    subscriptions: (count: number) => `Mbandaka (${count})`,
    hint: 'Mbandaka oyo ebongwana e-tanga mokanda mosusu kana moloko oyo mozomi ekalaka. Mbandaka oyo ekangami ekotambwisa matuku oyo bayingi.',
    empty: 'Mbandaka ya webhook te.',
    disabledTitle: 'Mozomi ya webhook ekangami',
    disabledBody:
      'Webhooks ezali platform ya ponti ya mosusu. Yaba kuna oyo okotambula matuku ya HTTP oyo bayingi; nzembo ya mokanda ezali kaka ntungu kana mbandaka ekotuma na Telegram, Discord, Slack, kana nzembo oyo mosusu.',
    enable: 'Yaba webhooks',
    enabling: 'E-yabaka...',
    enabled: (name: string) => `Kangulwa: "${name}"`,
    disabled: (name: string) => `Kangwa: "${name}"`,
    enableRow: 'Yaba',
    disableRow: 'Bika',
    delete: 'Boma',
    deleting: 'E-bomaka...',
    deleted: 'Webhook ebomi',
    deleteTitle: 'Boma webhook',
    deleteDescPrefix: 'Oyo ekoboma ntembo ',
    deleteDescSuffix: '. Oyo ekotambwisa te.',
    deleteFailed: (name: string) => `Boma "${name}" ekotambwisa`,
    toggleFailed: (name: string) => `Bobongisa "${name}" ekotambwisa`,
    newSubscription: 'Mbandaka oyo mosusu',
    restarting: 'Ponti e-tangaka na mboka...',
    restartNeeded: 'Webhooks bayabi, kasi ponti stili ekwama na tanga na mboka kati mozomi ekalaka.',
    restartGateway: 'Tanga ponti na mboka',
    restartingGateway: 'E-tangaka na mboka...',
    restartFailed: (detail: string) => `Tanga ponti na mboka ekotambwisa${detail}`,
    enabledRestarting: 'Webhooks bayabi; ponti e-tangaka na mboka...',
    all: '(yonse)',
    deliverOnly: 'Tinda kaka',
    createdTitle: 'Kusonika me salama',
    createdSecretHint: 'Kopa sekrete ntangu yai — yo ke monisama kaka mbala mosi.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Sekrete (monisama mbala mosi)',
    done: 'Me salama',
    fieldName: 'Nkumbu',
    fieldNamePlaceholder: 'ndakisa: github-push',
    fieldDescription: 'Ndesa',
    fieldDescriptionPlaceholder: 'Mambu yina webhook ke sala (kaka kana nge zola)',
    fieldEvents: 'Mambu',
    fieldEventsPlaceholder: 'kabana na virgule, bikisa mpala sambu na yonso',
    fieldSkills: 'Mekanga',
    fieldSkillsPlaceholder: 'mitu mina ya mekanga, separated na komma (optional)',
    fieldDeliver: 'Kota mboka na',
    fieldDeliverOnly: 'Kota payload kaka',
    fieldPrompt: 'Mokandamisi',
    fieldPromptPlaceholder: 'Mbandu ya agent ntoki webhook oyo yoboka (optional)',
    nameRequired: 'Ebonama ntina',
    createFailed: (detail: string) => `Koyekola kosala: ${detail}`
  },
  shell: {
    statusbar: {
      contextUsagePanel: {
        categories: {
          tool_definitions: 'Definitions ya biboko',
          conversation: 'Disolo',
          mcp: 'MCP',
          memory: 'Kuzabuka',
          rules: 'Mibeko',
          skills: 'Mayele',
          subagent_definitions: 'Definisio ya subagent',
          system_prompt: 'Kubutisa ya sisitemu'
        },
        empty: 'Endoko ya konteksti yetu',
        loading: 'Kupeta detail ya konteksti…',
        title: 'Mboko ya konteksti',
        percentFull: percent => `${percent}% Mvwama`,
        tokenSummary: (used, max) => `${used} / ${max} Bidimbu`
      },
      openContextUsage: 'Samba detail ya mboko ya konteksti',
      session: 'Seso',
      runtimeSessionElapsed: 'Nzi ya seso ya exekisyon',
      yoloOn: 'YOLO actif — kondyola nsoba za danger otomatik. Klik po kukwisa. Shift+click ezungisa ye mboko nyonso.',
      yoloOff: 'YOLO inactive — klik po kondyola nsoba za danger otomatik. Shift+click ezungisa ye mboko nyonso.',
      modelNone: 'Kimba',
      noModel: 'Modèle ezali',
      switchModel: 'Eyengisa modèle',
      openModelPicker: 'Samba ebongisi ya modèle',
      modelPinned: 'Yo opiná modèle ya; maloba ma bashema matadika modèle ya instead ya modèle ya mbayo ya mbandu.',
      unknown: 'yayi yikondana',
      restart: 'kutambisa mbala',
      update: 'Sasula',
      updateInProgress: 'Update ezali kosala',
      commitsBehind: (count, branch) => `${count} k-commit${count === 1 ? '' : 's'} kulanda ${branch}`,
      desktopVersion: version => `OpenAmer Kibiyele v${version}`,
      backendVersion: version => `Munsusu v${version}`,
      clientLabel: version => `Mukwate v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kure: ${host}`,
      connectionCloud: host => `Mawingu: ${host}`,
      connectionCloudTooltip: host => `Kukonecta kuna OpenAmer Cloud na ${host} · kanda mpo na kosala`,
      connectionSshTooltip: host => `Kukonecta na SSH kuna ${host} · kanda mpo na kosala`,
      connectionRemoteTooltip: host => `Kukonecta na remote backend ${host} · kanda mpo na kosala`,
      backendLabel: version => `nima v${version}`,
      commit: sha => `komita ${sha}`,
      branch: branch => `mwila ${branch}`,
      closeCommandCenter: 'Fungola Command Center',
      openCommandCenter: 'Fungola Command Center',
      showTerminal: 'Monisa terminal',
      hideTerminal: 'Fimba terminal',
      gateway: 'Kielo',
      gatewayReady: 'esali',
      gatewayNeedsSetup: 'esengela setup',
      gatewayChecking: 'kutala',
      gatewayConnecting: 'kokonecta',
      gatewayOffline: 'kasiyambululwa',
      gatewayRestarting: 'kutambisa mbala...',
      gatewayTitle: 'Status ya OpenAmer inference gateway',
      agents: 'Agete',
      closeAgents: 'Fimba agents',
      openAgents: 'Fungola agents',
      subagents: count => `${count} subagete${count === 1 ? '' : 's'}`,
      failed: count => `${count} kifunana`,
      running: count => `${count} koba`,
      cron: 'Ntangu',
      openCron: 'Fungola cron jobs',
      webhooks: 'Bikangulu ya web',
      openWebhooks: 'Fungola webhooks',
      starmap: 'Grafu ya Kumbukumbu',
      openStarmap: 'Fungola memory graph',
      turnRunning: 'Ezali kosala',
      currentTurnElapsed: 'Turn ya sika esila',
      contextUsage: 'Kusala context',
      modelTitle: (provider, model) => `Ndakisa · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Bakontrol ya fenetre',
    paneControls: 'Bakontrol ya pani',
    appControls: 'Bakontrol ya app',
    modelMenu: {
      search: 'Sosa bamodelo',
      noModels: 'Bamodelo ke monikaka ve',
      editModels: 'Soba bamodelo…',
      refreshModels: 'Vutula bamodelo',
      fast: 'Mbangu'
    },
    modelOptions: {
      noOptions: 'Modelo yayi ke na maphila ve',
      options: 'Maphila',
      thinking: 'Kuyindula',
      fast: 'Mbangu',
      effort: 'Kikesa',
      minimal: 'Mwa',
      low: 'Nsi',
      medium: 'Kati',
      high: 'Ya Zulu',
      xhigh: 'Ya Zulu Mingi',
      max: 'Kiteso ya Zulu',
      ultra: 'Ya Ngolo',
      updateFailed: 'Kubongisa ndongoko ya modeli kusala ve',
      fastFailed: 'Kubongisa modo ya nswalu kusala ve'
    },
    gatewayMenu: {
      gateway: 'Kielo kya nzila',
      connected: 'Me kangama',
      connecting: 'Ke kangama',
      offline: 'Kangama ve',
      inferenceReady: 'Kupesa mvutu kuyilama',
      inferenceNotReady: 'Inference bivuanda',
      checkingInference: 'Kutala inference',
      disconnected: 'Kukonecta kimpasa',
      openSystem: 'Fungola paneli ya sisteme',
      connection: label => `Koneksion: ${label}`,
      recentActivity: 'Misala ya sika',
      viewAllLogs: 'Tala logs yonso →',
      messagingPlatforms: 'Platfomu ya messaging'
    },
    approvalMode: {
      title: 'Mode ya kopesa ndemba',
      ariaLabel: mode => `Mode ya kopesa ndemba: ${mode}`,
      manual: 'Ya maboko',
      manualDescription: 'Tuna libanda ya misala ya kopesa ndemba',
      smart: 'Ya ngangu',
      smartDescription: 'Tala misala mbala mbala mpe tuna soki esengela',
      off: 'Tika',
      offDescription: 'Sala mbala mbala bila kutuna ndemba'
    }
  },
  zones: {
    showHeader: 'Sola motó',
    hideHeader: 'Mamina motó',
    closeRunningTitle: 'Kanga tab ya runtime?',
    closeRunningBody:
      'Disolo yayi ke sala tii bubu (to ke vingila mvutu na nge). Kufunga tabi ke bomba yau — sesio ke bika ntambu na yau mpi lenda fungulwa diaka na kibangu ya lweka.',
    closeRunningConfirm: 'Kanga tab',
    closeOthers: 'Kanga tab oyo mosusu',
    closeToRight: 'Kanga tabs na mbale',
    closeAll: 'Kanga tabs nyonso',
    newSessionTab: 'Tab session ya bomba',
    dirUp: 'mbembé',
    dirDown: 'nyika',
    dirLeft: 'mbale',
    dirRight: 'mbala',
    pluginDisabledBody: 'Yawula lisusu na Settings → Plugins kozongisa pane.',
    editHint: 'Poka layout, to drag panes entre zones. Right-click zone koba split.',
    newGridLayout: 'Layout grid ya bomba',
    saveCurrentAs: 'Bomba arrangement oyo ya sikangi se template',
    nameLayoutPlaceholder: 'Yana layout oyo…',
    zoneEditorTitle: 'Mwandisi ya zone',
    editorHintPre: 'klikɛ to split ·',
    templateRows: 'Mizandzi',
    templateGrid: 'Kar-grid',
    templatePriority: 'Nkulungu',
    saveApply: 'Bika & yimba',
    notExpressible: 'Mfundzu oyo botana (pinwheel) — kokwala mona splits ya mbandila',
    minimize: 'Kulumusa',
    restore: 'Vutula',
    split: dir => `Kabula ${dir}`,
    move: dir => `Kutwala ${dir}`,
    pluginDisabled: pluginId => `Kisadilu "${pluginId}" ke salaka ve`,
    missingPane: paneId => `kibanza kele ve: ${paneId}`,
    editTitle: 'Mabongisa',
    reset: 'Kuvutula',
    templates: 'Bifwanisu',
    custom: 'Ya kuyidika',
    deletePreset: name => `Kukatula ${name}`,
    editorHintPost:
      ' Kupilula nsinga · kukokota na bizunga sambu na kusangisa · kukokota bansinga ya kukabana sambu na kusoba nene',
    templateColumns: 'Makolono',
    zoneTag: index => `kizunga ${index}`,
    mergeZones: count => `Kusangisa ${count} bizunga`,
    customZoneName: count => `Kizunga ya ${count} ya nge`,
    layoutNamePlaceholder: fallback => `Zina ya ndonga (${fallback})`,
    zoneCount: count => `${count} bizunga`
  },
  assistant: {
    thread: {
      loadingSession: 'Kotunguja seshoni',
      showEarlier: 'Tombisa mbembele ya mbere',
      loadingResponse: 'OpenAmer ekotunguja ntali',
      thinking: 'Kofikisha',
      copy: 'Kopola',
      refresh: 'Tongola',
      moreActions: 'Mawanu enene',
      branchNewChat: 'Panda na chat ya mbale',
      dismissError: 'Bima nzembo',
      readAloudFailed: 'Koyeba na mongu kombo ekobimishe',
      preparingAudio: 'Kobongisa madio...',
      stopReading: 'Sima koyeba',
      readAloud: 'Yeba na mongu',
      editMessage: 'Limbisa mbembele',
      expandMessage: 'Kuna mbembele',
      scrollToBottom: 'Kengama ku ns end',
      stop: 'Sima',
      restorePrevious: 'Sebulisa checkpoint ya mbere',
      restoreCheckpoint: 'Sebulisa checkpoint',
      restoreFromHere: 'Sebulisa checkpoint — yobola mbembele oyo',
      restoreTitle: 'Sebulisa kuna checkpoint oyo?',
      restoreBody: 'Yote kima ko botala mbembele oyo ekabimiswa na mbembele oyo ekobola awoka hena.',
      restoreConfirm: 'Sebulisa & yobola',
      restoreNext: 'Sebulisa checkpoint oyo elandana',
      goForward: 'Kota mbere',
      sendEdited: 'Tuma mbembele ebalimishe',
      attachingFile: 'Kopakana…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Lelo, ${time}`,
      yesterday: time => `Mazuzi, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ekosoni te',
      sendFailed: 'Ekwala kutama ntali ya mbomboko',
      run: 'Koba',
      command: 'Mekand',
      moreOptions: 'Mawanu enene ya mbomboko',
      allowSession: 'Yeesha seshoni oyo',
      alwaysAllowMenu: 'Yeesha ntawulo…',
      jumpToApproval: 'Mbomboko yobokwama',
      reject: 'Boya',
      alwaysTitle: 'Tawola komanda oyo ntawale?',
      alwaysDescription: pattern =>
        `Yai yikidi mbandu “${pattern}” na liste ya nge ya kubaka ya mvula na mvula (~/.openamer/config.yaml). OpenAmer ta yula diaka ve na ntinu ya mutindu yai — na sesio yai to na sesio yankaka.`,
      alwaysAllow: 'Tawola ntawale'
    },
    tool: {
      titles: {
        list_files: {
          done: 'Mabana a balu',
          pending: 'Kobala mabana',
          pendingAction: 'Kobala'
        },
        patch: {
          done: 'Mbana oyo bongolwa',
          pending: 'Kobongola mbana',
          pendingAction: 'Kobongola'
        },
        read_file: {
          done: 'Mbana oyo somwa',
          pending: 'Kosoma mbana',
          pendingAction: 'Kosoma'
        },
        search_files: {
          done: 'Mabana a nsoyi',
          pending: 'Kusoya mabana',
          pendingAction: 'Kusoya'
        },
        session_search_recall: {
          done: 'Historiki ya seshoni esoyi',
          pending: 'Kusoya historiki ya seshoni',
          pendingAction: 'Kusoya'
        },
        terminal: {
          done: 'Mokoko oyo kokala',
          pending: 'Kokola mokoko',
          pendingAction: 'Kokola'
        },
        todo: {
          done: 'Viseso vo bongolwa',
          pending: 'Kobongola viseso',
          pendingAction: 'Kobongola'
        },
        vision_analyze: {
          done: 'San nkemba oyo yekoliswami',
          pending: 'Koyekolisa san nkemba',
          pendingAction: 'Koyekolisa'
        },
        web_extract: {
          done: 'Site ya webi oyo somwa',
          pending: 'Kosoma site ya webi',
          pendingAction: 'Kosoma'
        },
        web_search: {
          done: 'Webi esoyi',
          pending: 'Kusoya webi',
          pendingAction: 'Kusoya'
        },
        write_file: {
          done: 'Mbana oyo sindikwa',
          pending: 'Kosindika mbana',
          pendingAction: 'Kosindika'
        },
        browser_click: {
          done: 'Kubwaka kima ya lutiti',
          pending: 'Ke kubwaka kima ya lutiti',
          pendingAction: 'Ke kubwaka'
        },
        browser_fill: {
          done: 'Kuzalisa kima ya fomelo',
          pending: 'Ke kuzalisa kima ya fomelo',
          pendingAction: 'Ke kuzalisa'
        },
        browser_navigate: {
          done: 'Kufungula lutiti',
          pending: 'Ke kufungula lutiti',
          pendingAction: 'Ke kufungula'
        },
        browser_snapshot: {
          done: 'Kubaka foto ya lutiti',
          pending: 'Kuzwa kifwanisu ya ditini',
          pendingAction: 'Kuzwa'
        },
        browser_take_screenshot: {
          done: 'Kifwanisu ya ekrani me zwa',
          pending: 'Kuzwa kifwanisu ya ekrani',
          pendingAction: 'Kuzwa'
        },
        browser_type: {
          done: 'Kusonikaka na ditini',
          pending: 'Kusonika na ditini',
          pendingAction: 'Kusonika'
        },
        clarify: {
          done: 'Yulaka ngyuvulu',
          pending: 'Kuyula ngyuvulu',
          pendingAction: 'Kuyula'
        },
        cronjob: {
          done: 'Kisalu ya Cron',
          pending: 'Kupanga kisalu ya cron',
          pendingAction: 'Kupanga'
        },
        edit_file: {
          done: 'Fayile yabongiswa',
          pending: 'Kubongisa fayile',
          pendingAction: 'Kubongisa'
        },
        execute_code: {
          done: 'Kode yasalwa',
          pending: 'Kusala script',
          pendingAction: 'Kusala script'
        },
        image_generate: {
          done: 'Kifwanisu kivangwa',
          pending: 'Kuvanga kifwanisu',
          pendingAction: 'Kuvanga'
        }
      },
      code: 'Kode',
      copyCode: 'Kopa kode',
      renderingImage: 'Kumonisa kiteki',
      copyOutput: 'Kopa bima ya kubasika',
      copyCommand: 'Kopa nsiku',
      copyContent: 'Kopa mambu ya kati',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa mbuma',
      copyQuery: 'Kopa nsono',
      copyFile: 'Kopa fisye',
      copyPath: 'Kopa nzila',
      outputAlt: 'Bima ya kisadilu',
      rawResponse: 'Mvutu ya mbisi',
      copyActivity: 'Kopa bisalu',
      recoveredOne: 'Yavutulwa na nima ya kitini mosi ya kubula',
      recoveredMany: count => `Kuvutukidi nima ya bitambi ${count} bilembile`,
      failedOne: 'Kitambi mosi kilembile',
      failedMany: count => `Bitambi ${count} bilembile`,
      statusRunning: 'Kusala',
      statusError: 'Kifu',
      statusRecovered: 'Kuvutukidi',
      statusDone: 'Mani',
      actions: {
        read: 'Tangi',
        reading: 'Kutanga',
        opened: 'Fungudi',
        opening: 'Kufungula',
        failedToOpen: 'Kulemba kufungula',
        searched: 'Seká',
        searching: 'Bosek',
        ran: 'Bambá',
        running: 'Bambwisa',
        ranCode: 'Bambá code',
        runningCode: 'Kandá script'
      },
      prefixes: {
        browser: 'Bawusa',
        web: 'Nete'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kusala ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kusala ${action.toLowerCase()}`
      }
    },
    clarify: {
      notReady: 'Mokandalo ya clarification ebangi te',
      gatewayDisconnected: 'Gateway ya OpenAmer ebandi te',
      sendFailed: 'Esilimbwisa ko tinda esɛkisi ya clarification',
      loadingQuestion: 'Kututa ngyu…',
      other: 'Yankaka (sonika mvutulu na nge)',
      placeholder: 'Sonika mvutulu na nge…',
      skip: 'Leka',
      skipped: 'Lekwa',
      continueLabel: 'Landakana',
      lateAnswer: (question, choice) => `Ya: "${question}" — mvutulu na mono: ${choice}`,
      lateAnswerTip: 'Sonika mvutulu yayi bonso nsangu ya kulandakana',
      lateAnswerHint: 'Ngyu yayi kevingila ve. Pona mbandu mosi sambu na kusonika yo bonso nsangu ya kulandakana.'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway ezali te kabatana',
    sudoSendFailed: 'Ekomona te koma mboko ya sudo',
    secretSendFailed: 'Ekomona te koma sɛkreti',
    sudoTitle: 'Mboko ya administratori',
    sudoDesc:
      'OpenAmer ezinga mboko yako ya sudo koko na mokoko oyo koyoka nguya. Ezali komemwa kaka agenti yako ya ndako pe.',
    sudoPlaceholder: 'Mboko ya sudo',
    secretTitle: 'Sɛkreti ekyengeli',
    secretDesc: 'OpenAmer ke na mfunu ya kitebiso ya kukota sambu na kulanda.',
    secretPlaceholder: 'mbembo ya nsondo'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendu ya logiciel aktifi — moniteur ya remote ebalekomba (${reason} Accélération GPU eshingami mba koyoka moningi.`
  },
  agents: {
    close: 'Kokwe ba agent',
    title: 'Tree ya spawn',
    subtitle: 'Moyo ya subagent mooyo ya bongo oyo ezali.',
    emptyTitle: 'Te zali ba subagent mooyo',
    emptyDesc: 'Bongo ekotambwisa mosala, ba agent bana baboyokisama progression ya bango kuna.',
    running: 'Ekosala',
    failed: 'Esalala',
    done: 'Sali',
    streaming: 'Eboyokisami',
    files: 'Bafichier',
    moreFiles: count => `+${count} bafichier ba mosala`,
    delegation: index => `Délégation ${index}`,
    workers: count => `${count} bansadi`,
    workersActive: count => `${count} ya kusala`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ya kusala`,
    failedCount: count => `${count} kukonda`,
    toolsCount: count => `${count} bisalu`,
    filesCount: count => `${count} mafisye`,
    updatedAgo: age => `sezi mboka ${age}`,
    ageNow: 'sasa',
    ageSeconds: seconds => `${seconds} sekondi ya ntama`,
    ageMinutes: minutes => `${minutes} miniti ya ntama`,
    ageHours: hours => `${hours} ngunga ya ntama`,
    ageDays: days => `${days} bilumbu ya ntama`,
    durationSeconds: seconds => `${seconds} sekondi`,
    durationMinutes: (minutes, seconds) => `${minutes} miniti ${seconds} sekondi`,
    tokens: value => `${value} tokene`
  },
  composer: {
    message: 'Nsangu',
    wakingProfile: profile => `Kukanguka ${profile}…`,
    placeholderStarting: 'Kutona OpenAmer...',
    placeholderReconnecting: 'Kuvukisa koneksio na OpenAmer…',
    placeholderFollowUp: 'Tinda nsangu ya kulandila',
    newSessionPlaceholders: [
      'Tuna tunga nki?',
      'Pesa OpenAmer kisalu',
      'Nki kele na mabanza na nge?',
      'Songela nki nge ke na mfunu',
      'Tuna sala nki?',
      'Yula konso kima',
      'Banda na lukanu'
    ],
    followUpPlaceholders: [
      'Tinda nsangu ya kulandila',
      'Yika mambu mingi',
      'Yidika kulomba',
      'Nki ke landa?',
      'Landila kaka',
      'Tula yo ntwala',
      'Yidika to landila'
    ],
    startVoice: 'Banda disolo ya mongongo',
    queueMessage: 'Tula nsangu na ndonga',
    steer: 'Twadisa lutambu ya ntangu yai',
    stop: 'Yala',
    send: 'Tinda',
    speaking: 'Kutuba',
    transcribing: 'Kusonika',
    thinking: 'Kuyindula',
    muted: 'Kukangama',
    listening: 'Kuwidikila',
    muteMic: 'Kanga mikoro',
    unmuteMic: 'Kangula mikoro',
    stopListening: 'Yala kuwidikila, tinda',
    stopShort: 'Yala',
    endConversation: 'Manisa disolo ya ndinga',
    endShort: 'Nsuka',
    stopDictation: 'Kukatula kusonikisa',
    transcribingDictation: 'Kusonika mambu ya kutuba',
    voiceDictation: 'Kusonikisa na ndinga',
    speakReplies: 'Kutanga mvutu na ndinga',
    stopSpeakingReplies: 'Kukatula kutanga mvutu na ndinga',
    lookupLoading: 'Kusosa…',
    lookupNoMatches: 'Kuwakana ve.',
    lookupTry: 'Meka',
    lookupOr: 'to',
    commonCommands: 'Bantuma ya mfunu',
    hotkeys: 'Bituya ya nswalu',
    helpFooter: 'kukangula panelo ya mvimba · Backspace kukatula',
    commandDescs: {
      '/help': 'liste ya mvimba ya bantuma + banzila ya nkufi ya klavye',
      '/clear': 'kubanda sesio ya mpa',
      '/resume': 'kuzongisa sesio ya ntete',
      '/details': 'kukengila ndelo ya banzikisa ya masonikwa',
      '/copy': 'kukopa mambu ya me ponwa to nsangu ya nsuka ya mukwidi',
      '/quit': 'kubasika openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'kutubula bafile, baforodere, urls, git',
      'composer.slash': 'palette ya bantuma ya slash',
      'composer.help': 'lusadisu yayi lukufi (Delete kukatula)',
      'composer.sendNewline': 'kutinda · Shift+Enter sambu na nzila ya mpa',
      'composer.sendQueued': 'kutinda ntangu ya kulanda ya kele na ndonga',
      'keybinds.openPanel': 'nzila zonso za nkufi za klavie',
      'composer.cancel': 'kanga kabungu · katula kusala',
      'composer.history': 'balusa kabungu / disolo'
    },
    attachUrlTitle: 'Kangisa URL',
    attachUrlDesc: 'OpenAmer ta baka lutiti yai mpe ta yika yo bonso luzabu lwa ntangu yai.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Yika URL ya mvimba, ndakisa: ',
    attach: 'Kangisa',
    queued: count => `${count} Ke vingila`,
    queuedPaused: count => `${count} Ke vingila — ke yimina`,
    attachmentOnly: 'Ntangu ya kukangisa kaka',
    emptyTurn: 'Ntangu mpamba',
    attachments: count => `${count} kikangiswa${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kukosola na composer',
    editingQueuedInComposer: 'Kukosola mambu ya kanda na composer',
    queueEdit: 'Kosola',
    queueSendNext: 'Kanda',
    queueSend: 'Tumina',
    queueDelete: 'Susa',
    queueResume: 'Kutambisa',
    queueResumeTip: 'Kutambisama na Stop — kutambisa mambu ya kanda',
    queueStuckTitle: 'Message ya kanda tumisama ko',
    queueStuckBody: 'Mambu ya kanda mosi mosi tumisama ko. Ikeni kaka na kanda — yeya kutumina yayi mono',
    previewUnavailable: 'Preview ekoki ko monomiala ko',
    previewLabel: label => `Kutala ntete ${label}`,
    couldNotPreview: label => `Ekoki ko monomiala ko ${label}`,
    removeAttachment: label => `Susa ${label}`,
    dictating: 'Kutubila',
    preparingAudio: 'Kubongisa audio',
    speakingResponse: 'Kutubila mambu',
    readingAloud: 'Kutubila na kanda',
    themeSuggestions: 'Kutambisa theme ya desktop',
    noMatchingThemes: 'Bana theme mosi mosi ekoki ko',
    themeTryPre: 'Yeya ',
    themeTryPost: '.',
    attachLabel: 'Kutambisa',
    files: 'Fila…',
    folder: 'Dossier…',
    images: 'Mifoto…',
    pasteImage: 'Kutambisa foto',
    url: 'URL…',
    promptSnippets: 'Mambu ya prompt…',
    tipPre: 'Tip: tula ',
    tipPost: 'po kutambisa fila na kati.',
    snippetsTitle: 'Mambu ya prompt',
    snippetsDesc: 'Kama prompt mosi po kutula na composer.',
    dropFiles: 'Tula fila po kutambisa',
    dropSession: 'Tula po kutambisa chat yayi',
    snippets: {
      codeReview: {
        label: 'Kutala code',
        description: 'Kutala mambu ya kosola po kuta mambu ya mabe, mambu ya kanda, mpe tests ya kanda.',
        text: 'Tala yayi po kuta bugs, mambu ya kanda, mpe tests ya kanda.'
      },
      implementationPlan: {
        label: 'Plan ya kosala',
        description: 'Kutambisa plan yayi yayi mbala mosi po code ekala na mambu.',
        text: 'Sala plan ya kosala mbala mosi liboso ya kosola code.'
      },
      explainThis: {
        label: 'Kutambisa yayi',
        description: 'Tala ndenge code yayi esala mpe tambisa na fila ya ntina.',
        text: 'Tambisa ndenge yayi esala mpe talisa ngai fila ya ntina.'
      }
    },
    promptLab: {
      title: 'Labu ya bandongisila',
      description: 'Sosa, tala na mintu-dyambu, to bumba bandongisila na nge mosi.',
      searchPlaceholder: 'Sosa bandongisila',
      saved: 'Bandongisila ya kubumbwa',
      savedEmpty: 'Bandongisila ya kubumbwa kele ve.',
      topicsTitle: 'Mintu-dyambu',
      showLess: 'Songa fyoti',
      showMore: 'Songa mingi',
      filterAll: 'Yonso',
      filterCore: 'OpenAmer',
      filterOwn: 'Ya mono',
      empty: 'Ndongisila mosi ve me wakana.',
      emptyHint: 'Sola ntu-dyambu yankaka to katula sosa.',
      newPrompt: 'Ndongisila ya mpa',
      newPromptTitle: 'Zina',
      newPromptBody: 'Mambu ya ndongisila ti [bisika ya kusonika]',
      savePrompt: 'Bumba ndongisila',
      cancelPrompt: 'Leka',
      bookmark: 'Yika kidimbu',
      unsavePrompt: 'Katula kidimbu',
      removePrompt: 'Katula ndongisila',
      suggestedByCore: 'Yina OpenAmer me pesa',
      createdByYou: 'Yina nge me sala',
      insertHint: 'Kubula ndongisila ke kotisa yo na nkundu ya kusonika.',
      topics: {
        analyze: 'Tala',
        ask: 'Buka',
        assist: 'Sala nkasa',
        followUp: 'Kwelekele',
        code: 'Kode',
        create: 'Sala',
        edit: 'Bongola',
        learn: 'Yekola',
        optimize: 'Kongola',
        personalize: 'Kokula na muntu',
        prepare: 'Bopona',
        troubleshoot: 'Sala malabo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare nzembo ya AI nini na nzembo ya ntadi mpe ya [purpose]: nguvu, mabundu, na mboko oyo nkembo na mboko oyo nkembo.',
          title: 'Compare AI na nzembo ya ntadi mpe'
        },
        'compare-options': {
          body: 'Tanga nkembo na nkembo ya [Option A] na [Option B] ya [project] na mikanda mitoba, dia basika ya moko na mbanda.',
          title: 'Pimisa mikanda A na B'
        },
        'compare-history': {
          body: 'Compare ndenge [projects or approaches] ebali na [time range] dia tula mabongo mayingi.',
          title: 'Compare mbembo ya ntoki'
        },
        'summarize-differences': {
          body: 'Fungula mbembo ya ntembo kati ya [tool 1] na [tool 2] ya [use case] na tabele: nguvu, mbongo, mosala, mboko.',
          title: 'Fungula mbembo ya ntembo'
        },
        'root-cause': {
          body: 'Yekola [symptom] dia sepula ntembo ya ntembo na mbembo ya mboko. Ya hypothesis yiyo yiyo, yaya bomoko bokwisa nga yimbi.',
          title: 'Sepula ntembo na mbembo'
        },
        'measure-claim': {
          body: 'Mbembo na ngai ya [claim]. Bongola bomoko ya mbembo oyo bokwisa kana bokaboloka, dia boza mbembo yanga.',
          title: 'Bongola mbembo na mbembo'
        },
        'clarify-scope': {
          body: 'Kota [task] koyekola, buka mbali mitoba mitano oyo mayingi ebakisa dizayni.',
          title: 'Buka mbali koyekola'
        },
        'challenge-assumptions': {
          body: 'Nanga bondoki nyonso oyo planí oyo eyi na [area]. Yekusá ezotambwisa (verified) na ezo oyo ekosepela (guesses).',
          title: 'Ebola bondoki oyo ekisobano'
        },
        'whats-missing': {
          body: 'Nini ekotunguki naoyo koko [goal] ekotamala? Nanga bopotó na malembé, ba test, ba document, na bobongisi boya error na separately.',
          title: 'Nini ekotunguki kifika'
        },
        'decision-record': {
          body: 'Sala decision record moke na [decision]: contexte, options oyo eyekotambwisa, choix, conséquences, na nini oyo ekokonza yango.',
          title: 'Sala decision record'
        },
        'second-opinion': {
          body: 'Sala lokó ya mwene oyo ekotambwisa [plan or code]. Esika oyo ekobwanga ekobuka koka, na nini oyo ekotunguki malembe?',
          title: 'Sala opinion ya mboya'
        },
        'plan-my-day': {
          body: 'Panga mosala oyo ekotunguki na projetí oyo na impact. Sala mitatá oyo tokotó kosala tawa, na mbango na yango.',
          title: 'Planá mbó'
        },
        'summarize-thread': {
          body: 'Funga masolo oyo: decisions oyo esalamo, mitoto oyo ekotunguki, na nini ekosala simu. Yekota ezali malembe ya 150 mots.',
          title: 'Funga thread oyo'
        },
        'draft-reply': {
          body: 'Sala réponse na [message] na malembé ya ngambo: moke, ya fait, sans remplissage. Nanga ekotunguki ekokó na bango.',
          title: 'Sala réponse'
        },
        checklist: {
          body: 'Salá [goal] checklist oyo ebutelemi, na étape ya vérification na kila eloko, koko tawa ekotunguki marké 完成 sans preuve.',
          title: 'Salá oyo checklist'
        },
        'meeting-notes': {
          body: 'Salá bano oyo ba action items na owner na étape oyo ekotambwisa, sika nanga nini ekotunguki ekotamala.',
          title: 'Bano oyo ba actions'
        },
        'resume-work': {
          body: 'Readá etatú oyo ya projetí oyo, mbola yebula nini toto oyo twimisimis, nini ekotambwisa, na étape ekokó oyo ekotambwisa.',
          title: 'Kwendá esika oyo twimisimis'
        },
        'find-open-todos': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Searchá masolo oyo ekotunguki'
        },
        'recap-session': {
          body: 'Funga session oyo ya malembe na [topic]: nini oyo echangi na disque, nini oyo ekotambwisa kaka, na nini ekotunguki preuve.',
          title: 'Funga session oyo ya malembe'
        },
        'catch-up-changes': {
          body: 'Showá nini oyo echangi na repo oyo since [date or commit], mbola separate les changements de comportement na refactors na formatage.',
          title: 'Yeboka masusu mosusu'
        },
        'restore-context': {
          body: 'Zala moninga yango na [task] esusami na dépôt pe na bino: eloko eyi eyo, koyeba tester, pe wapi eimbuka mbale.',
          title: 'Zala moninga yango'
        },
        'code-review': {
          body: 'Tala mosusu oyo ezwami po eloko ekotambwisa, cas limites ekotambwisa, pe tester ekotambwisa. Melisa maloboo na niveau, eloko file pe ligne.',
          title: 'Tala code'
        },
        'implementation-plan': {
          body: "Sala plan d'implémentation moke kote before kosala code: fichiers, ordre des changements, risques, pe koyeba chaque étape.",
          title: "Plan d'implémentation"
        },
        'explain-this': {
          body: "Explain comment oyo eyo et pointer les fichiers clés: point d'entrée, flux de données, pe partie oyo eclair.",
          title: 'Explain ce code'
        },
        'write-tests': {
          body: 'Sala tester mosusu oyo mosusu ekotambwisa, pe moko oyo efail kote before fix. Run tester pe show output.',
          title: 'Sala tester ekotambwisa'
        },
        'find-bug': {
          body: 'Poka ndenge [symptom] ezwami. Sala hypothèse moko na mboko, prove wala kill na mesure, pe seulement alors change code.',
          title: 'Poka bug'
        },
        'tighten-diff': {
          body: 'Reduce mosusu oyo na diff moke oyo ekabolisalo problème. Boloba eloko oyo olingi koloba pe ndenge.',
          title: 'Banda diff moke'
        },
        'scaffold-feature': {
          body: "Sala [feature] ende en ende: modèle de données, point d'entrée, tests pe docs. Boloba chaque fichier oyo osala.",
          title: 'Sala fonctionnalité'
        },
        'write-readme': {
          body: 'Sala README na projet oyo: eloko eyi eyo, koyeba run, koyeba vérifier, pe limites oyo ezwami.',
          title: 'Sala README'
        },
        'api-endpoint': {
          body: "Yekola endpoint na [resource]: route, validation, cas d'erreur pe test na chaque cas. Suivre patterns oyo ezwami.",
          title: 'Yekola endpoint'
        },
        'ui-component': {
          body: 'Sala [component] na primitives oyo ezwami: états pour chargement, vide, erreur pe plein, plus accès clavier.',
          title: 'Sala composant UI'
        },
        'sample-data': {
          body: "Sala données d'exemple réalistes na [entity]: 20 lignes oyo ezali cas limites oyo UI esoboler.",
          title: "Sala données d'exemple"
        },
        'rename-across': {
          body: 'Bongola [old name] na [new name] kote oyo ebandi, pe na ba tests, docs na config. Show listi mbola kosala.',
          title: 'Bongola kote codebase'
        },
        'extract-function': {
          body: 'Bongola [block] na function ya motina pe na test. Keep behaviour yangi same na tambula nokwa why name ya right.',
          title: 'Bongola function'
        },
        'migrate-api': {
          body: 'Migrate [call site] na [new API]. List every difference ya behaviour na cover each with test.',
          title: 'Migrate na API ya mopya'
        },
        'update-deps': {
          body: 'Update [dependency] na version ya mopya compatible, run checks, na report what broke with diff that fixed it.',
          title: 'Yidika bima ya kutadila'
        },
        'format-pass': {
          body: 'Run formatter na [path] as commit ya separately bongo next change ya solo e readable. Prove diff yangi formatting kaka.',
          title: 'Pass ya formatter kaka'
        },
        'tour-codebase': {
          body: 'Give me tour ya codebase oyo: ba files mitano oyo explika mingi, molili order ya right, na sentence ya koyeke oyo.',
          title: 'Tour codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] starting from what I already know about [related thing], na example ya mosala na trap ya koyeke.',
          title: 'Teach me concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] from where it enters system to where it is stored na rendered. Name each hop by file na function.',
          title: 'Trace data flow'
        },
        'quiz-me': {
          body: 'Quiz me na [topic] mitano questions oyo ekokoka, then explain those I miss.',
          title: 'Mekisa mono'
        },
        'reading-list': {
          body: 'Give me short reading list na [topic]: primary sources first, for each one what it answers na what it does not.',
          title: 'Prepare reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] na name top three costs with numbers. Change nothing until measurement repeated.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Cut token cost ya [prompt or request] by half without losing parts oyo change answer. Show before na after.',
          title: 'Kitusa ntalu ya token'
        },
        'cache-plan': {
          body: 'Design cache ya [call]: key, invalidation, staleness risk na test oyo proves stale read ekotambula.',
          title: 'Yungisa cache'
        },
        'query-tuning': {
          body: 'Banga [query] kaisa mpe mona plan ya mbale na ya sima. Nsoke plan ezadimbana, ndelo na kima.',
          title: 'Yungisa query'
        },
        'bundle-size': {
          body: 'Sobota nzembo eyobola [bundle] eyongola [size] mpe yibimisa bila ko mona mwa ntembo. Sala difference ya bonge.',
          title: 'Yungisa bundle'
        },
        'set-tone': {
          body: 'Kutoma bazi, seza na [tone, e.g. blunt na moke]. Banda code na commits na English.',
          title: 'Banda tone'
        },
        'set-format': {
          body: 'Seza na mbale, nsima mpe mosala mitatu ya kosalisa. Nsoke ntembo ya mbale, nsoke resume na nsima.',
          title: 'Banda format ya seza'
        },
        'define-boundaries': {
          body: 'Yika maboko ma project oyo: ntawiso [do this], ntawiso moko [do that]. Yebisa bila kuloba lisusu.',
          title: 'Banda moko na ko yeba'
        },
        'remember-context': {
          body: 'Bika oyo comme contexte ya kuduruka: [fact]. Yebisa na boka yaoyo bila kuloba.',
          title: 'Yika contexte oyo'
        },
        'explain-my-style': {
          body: 'Yaya maboko ma nkembo mpe describe style ya mosala ya ngoma na mitano points, nsima loba nzembo oyo nandala ko yungisa.',
          title: 'Yaya style ya ngoma'
        },
        'release-checklist': {
          body: 'Soma checklist ya sortie pour [version]: nzembo ya kosalisa, nzembo ya kokoma, nzembo ya koyebisa, mpe condition ya rollback.',
          title: 'Checklist ya sortie'
        },
        'migration-plan': {
          body: 'Soma plan ya migration pour [change]: ordre ya etapes, nzembo ya kokoma mbale, mpe nzembo ya kosalisa chaque etape.',
          title: 'Plan ya migration'
        },
        'test-plan': {
          body: 'Soma plan ya test pour [feature]: cas ya importance, test moko na moko, mpe oyo nandala ko soma.',
          title: 'Plan ya test'
        },
        'risk-register': {
          body: 'Tanga risks ya [plan] na probabilite, impact mpe signal ya bomwami ya poko.',
          title: 'Registre ya risks'
        },
        'rollback-plan': {
          body: 'Soma plan ya rollback pour [change]: etapes ya kozongera, donnees oyo esengeli ko bika, mpe nzembo ya kosalisa rollback.',
          title: 'Plan ya rollback'
        },
        'debug-repro': {
          body: 'Sala reproduction ya mbamba ya [bug] mpe monya bolimbali. Bofunguza te kati repro ya moninga te.',
          title: 'Sala reproduction'
        },
        'read-stacktrace': {
          body: 'Soma stack trace oyo, tanga frame ya ntawaso ya boye, mpe say state ya code na yango.',
          title: 'Soma stack trace'
        },
        'flaky-test': {
          body: 'Yeba nini [test] ezalaki na mabuke: timing, state ya bomwami, to environment? Report evidence, mpe bofunza cause.',
          title: 'Kanga test ya mabuke'
        },
        'env-diff': {
          body: 'Compare environment wapi [thing] esalaka na wapi ekokoka: versions, paths, variables ya environment, permissions.',
          title: 'Fwanisa mazinga'
        },
        'recover-state': {
          body: 'State oyo ekweka: [symptom]. Determine what is still intact, back it up, mpe bofunza step by step, step oyo ekotangamisi.',
          title: 'Recover a state ya ekweka'
        }
      }
    }
  },
  modelVisibility: {
    title: 'Bamodelo',
    search: 'Sosa bamodelo',
    noAuthenticatedProviders: 'Baprovider ya kundimama kele ve.',
    addProvider: 'Yika provider…'
  },
  desktop: {
    audioReadFailed: 'Boina ko soma mbembo ya malobho',
    sessionUnavailable: 'Kifumani kya monanga',
    createSessionFailed: 'Boina ko sala kifumani kipya',
    promptFailed: 'Mokandamisi ekwangisana',
    providerCredentialRequired: 'Yunga mbembo ya kopa ya mofeti oyo ntoma bolamba yako ya ntoke.',
    emptySlashCommand: 'Mokandamisi ya slash mpambulu',
    desktopCommands: 'Mokandamisi ya tshipapu',
    skillCommandsAvailable: count => `${count} Bantuma ya mayele kele.`,
    warningLine: message => `mbote: ${message}`,
    yoloArmed: 'YOLO ebongisami na chat oyo',
    yoloOff: 'YOLO ekotami',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ya mbandu oyo`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Eshi konyola YOLO',
    profileStatus: current =>
      `Mbandu: ${current}. Yutsa /profile <name> to mosala ya "Mbandu mbola" mosala kobanda mboka na mbandu mosala.`,
    unknownProfile: 'Mbandu talingoyi',
    noProfileNamed: (target, available) => `Tena mbandu bo naam "${target}". Balingo: ${available}`,
    newChatsProfile: name => `Miboka mbola ekotambula mbandu ${name}.`,
    setProfileFailed: 'Eshi bobongisa mbandu',
    sttDisabled: 'Koyongola mboloko ekangami na mbandu.',
    stopFailed: 'Eshi kimbelisa',
    regenerateFailed: 'Eshi kozalisa lisusu',
    editFailed: 'Eshi kobamba',
    resumeFailed: 'Komesi elalé mali',
    resumeStrandedTitle: 'Esalala moninganga oyo session',
    resumeStrandedBody:
      'Koneksoni na session oyo elalé mali, mpe bakoboma bongo balanda. Vérifie que gateway ezali en marche, nsima bomela lisusu.',
    resumeRetry: 'Bomeka lisusu',
    nothingToBranch: 'Malinga moko te etandukani',
    branchNeedsChat: 'Bandá lisusu mpe komesi chat kati ya etandukani.',
    sessionBusy: 'Session ebali',
    branchStopCurrent: 'Stoppinga tour oyo ya sika kati ya etandukani chat oyo.',
    branchNoText: 'Mokano oyo moninganga moko te komo text ya etandukani.',
    branchTitle: n => `Mokandamisi: Etandukani #${n}`,
    branchFailed: 'Etandukani elalé mali',
    deleteFailed: 'Boma elalé mali',
    archived: 'Yo bikwa na arishive',
    archiveFailed: 'Kubika na arishive kusala ve',
    cwdChangeFailed: 'Kusoba kisika ya kisalu kusala ve',
    cwdStagedTitle: 'Kisika ya kisalu yo yikiswa',
    cwdStagedMessage: 'Banda diaka backend ya desktop sambu na kusoba cwd na session yayi ya kesalaka.',
    modelSwitchFailed: 'Kusoba model kusala ve',
    sessionExported: 'Session yo basiswa',
    sessionExportFailed: 'Kubasisa session kukakiswa ve',
    imageSaved: 'Kifwanisu yo bikumiswa',
    downloadStarted: 'Kukulumusa kubandidi',
    restartToUseSaveImage: 'Banda diaka OpenAmer Desktop sambu na kusadila Bika Kifwanisu.',
    restartToSaveImages: 'Banda diaka OpenAmer Desktop sambu na kubika bifwanisu',
    imageDownloadFailed: 'Kukulumusa kifwanisu kusalama ve',
    openImage: 'Kukangula kifwanisu',
    downloadImage: 'Kukulumusa kifwanisu',
    savingImage: 'Kusunga kifwanisu',
    imagePreviewFailed: 'Kumona kifwanisu yantete kusalama ve',
    imageAttach: 'Kukangisa kifwanisu',
    imageWriteFailed: 'Kusonika kifwanisu na diski kusalama ve.',
    imageAttachFailed: 'Kukangisa kifwanisu kusalama ve',
    attachImages: 'Kukangisa bifwanisu',
    clipboard: 'Klipibodi',
    noClipboardImage: 'Kifwanisu kumonana ve na klipibodi',
    clipboardPasteFailed: 'Kukutika na klipibodi kusalama ve',
    dropFiles: 'Lakisa fichiers',
    handoff: {
      pickPlatform: 'Pondá esaló',
      success: platform => `Kuteka na ${platform}. Zongisa awa nionso muna.`,
      systemNote: platform => `↻ Kuteka na ${platform} — zongisa awa nionso muna.`,
      failed: error => `Kuteka kadi: ${error}`,
      timedOut: 'Mwa tingi telema na gateway. `openamer gateway` ezali kosala?'
    }
  },
  errors: {
    genericFailure: 'Moyo moko ekosala malingi',
    boundaryTitle: 'Moyo moko ekopasola na interface',
    boundaryDesc: 'Vue ekotangi na erreur moko esepo. Maboló na paramètre ya yo te sali.',
    reloadWindow: 'Chongá fenêtre',
    openLogs: 'Sokola logs'
  },
  ui: {
    search: {
      clear: 'Sukisa mpakalo'
    },
    pagination: {
      label: 'koba mpakalo',
      previous: 'Kota',
      previousAria: 'Kota mpakalo',
      next: 'Tambula',
      nextAria: 'Kwenda na dititi dina kulanda'
    },
    sidebar: {
      title: 'Mbandu ya lweka',
      description: 'Kumonisa mbandu ya lweka ya telefone.',
      toggle: 'Kangula mbandu ya lweka'
    }
  },
  menu: {
    file: 'Mokandishi',
    view: 'Ebono',
    agent: 'Nsadi',
    help: 'Lisungi',
    newSession: 'Seshoni mpya',
    settings: 'Bobongisi',
    sidebar: 'Lokoto ya mboko',
    fileBrowser: 'Kokota makandishi',
    layoutEditor: 'Mwandishi wa dispozisyoni',
    skills: 'Mayele',
    cron: 'Misala ya kalandari',
    profiles: 'Biprofili',
    agents: 'Bantumwa',
    artifacts: 'Bima',
    keybinds: 'Bokosi ya klawyo',
    about: 'Pele OpenAmer',
    search: 'Sosa',
    language: 'Lokota',
    theme: 'Motó',
    themeLight: 'Molemole',
    themeDark: 'Moin',
    themeSystem: 'Sisteme'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ezali koka.',
          'Nki beto ke tunga bubu?',
          'Yantika na kisika yonso.',
          'Kisika na nge ya kisalu, ndongisila mosi mpamba.',
          'Me kwikama kana nge me kwikama.'
        ],
        bodies: [
          'Yula ngyufula, tula fumbu, to songisa mono depo ya kode. Mono lenda tanga kode, tambusa bisadilu, mpi sadisa nge kubasisa.',
          'Tendula kisalu na bangogo na nge. Mono ta sola bisadilu ya mbote, tendula mwango na mono, mpi yula nge na ntwala ya bametinda ya kigonsa.',
          'Tula nzila ya fisie, landa ya fumbu, to ngindu ya nkaka. Mono ta keba, pesa bangindu ya bametinda ya kulanda, mpi bika mambu lenda vutuka.',
          'Sosa na depo ya kode, yidika bafisie, sala bamesa, kangula ba-PR. Songisa mono lukanu mpi mono ta sala bima ya maboko.',
          'Sonika kisalu, ngyufula, to kitini ya kode. Mono ke yibuka kikalasa, monisa bisika na mono, mpi telama kuyula kana mono ke zaba ve.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nki beto ke sala na kode?',
          '*kuyolula* me kwikama sambu na kode, nya',
          'mrrp! kikalasa ya mpa me kanguka.',
          'Mboka oyelemu, makata makufungama',
          'Nyaaa~ openamer alobanga'
        ],
        bodies: [
          'Pasta mbongo, kosoma mbuki, to mbola repo. Ndembela tests oyo ekobwanga nanga, ndale diffs mosafi, nyan~',
          'Bambula mosala. Nd patch, nd test, nd purr liko ya PR yo. Yeba - nd nyanga imports oyo esiused!',
          'Pesa ngai goal mpe ndembela yo kati ya codebase. Koyeba, kosala, kokoba - nyonso na mboka oyo oyelelelel...',
          'Pasta mbanga to plan. Nd debug loko nd hunt: nanga, makila, na zoomie nyingi.',
          'Loba monoko mpe ndoya mbongo yo, nd run tests yo, nd curl up na branch yo na commit mosafi.'
        ]
      },
      concise: {
        headlines: ['Mboké.', 'Naiting mpokwa', 'Yenda.', 'Ndingi', 'Kobota'],
        bodies: [
          'Songa kisalu. Mono ta sala yo.',
          'Tula kodi, bifu, to lukanu. Bimvutu binkhufi, bisembo ya nswalu.',
          'Yula. Mono ta tanga mafisye, ta sala mimekano, mpe ta tinda bapatchi. Ka mambu ya mpamba te.',
          'Mukolo mosi me fwana. Mono ta kukulisa kaka ntangu yo kele mfunu.',
          'Lutumu, ngyu, to nzila ya fisye. Mono ta yidika yo yonso.'
        ]
      },
      creative: {
        headlines: [
          'Depo ya mpamba, kisoneki ke vingila',
          'Kavase ya mpa, kompilateur ya tiya',
          'Bika tu sala kima mosi',
          'Fisye ya mpa, makani ya mpa',
          'Muse me kotama'
        ],
        bodies: [
          'Tuta tunga nki? Tula ngindu, funkisio ya katikati, to ndosi. Mono ta sona yo tii yo kuma mbote.',
          'Pesa mono kake - kima ya mpa, mbongolo ya nene, to prototype ya kukonda ntalu - mpe mono ta kumisa yo kodi ya nge lenda sala.',
          'Describe nzete oyo ezalaka yetu. Nokota tests, fichiers na APIs na mosala oyo elalaka.',
          'Bring intention, pas une spec. Tokoisa prototype noki, refinement nsima, na kosala monde na marges.',
          'Tell me nzete oyo ozalaka ekota. Nokota exemples, snippets, na commit ya bomoko.'
        ]
      },
      helpful: {
        headlines: [
          'Esyekeli ntange bo oyo ozali.',
          'Ndenge nokoisa kosalisa mokolo ya lelo?',
          'Tandula',
          'Tell me nzete oyo ozalaka bos',
          'Mbote, OpenAmeroyo'
        ],
        bodies: [
          'Sambisa nga opener repo, run tests, fix bug, na draft PR. Nokota etapes na yo.',
          'Tambwisa fichier, paste erreur, na describe nzete oyo ozalaka构建. Nakoboka.',
          'Try: review diff na yo, run test suite, na explain fonction oyo. Sambisa nga nyonso na code na yo.',
          'Naka edit fichiers, run commandes, search web, na guide yo na bugs difficiles. Describe seulement la tâche.',
          'Yekola nzete ya repo to moninga. Bobongisi nzete ya mazangu ma koyekola, mpe kotambwisa makanda oyo botambwisa.'
        ]
      },
      hype: {
        headlines: [
          'TUPAMBA! TAYEKOLAMBA KOBIMISA!',
          'OPENAMER NA INTERNET. TUKWENDA!',
          "Mokanda mopya, W's ebale",
          'KOYEBA KOTALI',
          'Tayekolami. Moto tayekolami. Yawate tayekolami.'
        ],
        bodies: [
          'Kopola bogue oyo, repo oyo, ide ya fonctionnalité ya makasi - NAKIDINGI. Diff ya bobongo. Tests ya mbayo. SIMBODI.',
          'Lakisa mosala oyo mpe tala ngai kosala. Makanda oyo bayekolwa, tests bayebana, PRs bayfunguka - tolosi tongo lobi te, moninga.',
          'Yaya bogue oyo ekotambwisa malobanga. Nayekola, nopatch, netest, necommit na biso. TUPAMBA.',
          'Describe mosala. Nokota makanda, nadingisa tests oyo ekotambwisa, mpe nokotisa commit oyo eloko. Yaya yaya.',
          'Typo ya motoba to refactor monene - ekosimbi. Naimbisa code ya bobongo lobi. Bolonga mosala mpe tuboya kosala.'
        ]
      },
      kawaii: {
        headlines: [
          'Mambo! Tayekolami kosalisa! (^_^)',
          'openamer-chan eza yepo! <3',
          'Toma kosala pamba!! :3',
          'Natango wish yo~',
          'Yebani na kofela! (>.<)'
        ],
        bodies: [
          'Paste bug to path ya fichier, ngayonso bongisamo yangoya. tests, diffs, PRs - nyonso avec attention! *sparkle*',
          'Tell me what oyo ozali kosala! Boye refactors, helpers moke, repos monene ya danger (>w<)',
          'Lâchez erreur, objectif, to folder mobimba. Ngayonso tidy up na amour mpe commit message ya mopolo!',
          'Moko task na moko, esalamu! Ngaaka run tests, patch fichiers, mpe koyisa repo yo cozy again <3',
          'Saluda to paste stack trace! Aucun task trop petit, aucun repo trop embrouillé. Toko disentangle pamba!'
        ]
      },
      noir: {
        headlines: [
          'Repo oyo, nuit ya mboka oyo',
          'Cursor eblinke. Na ngai mpe.',
          'OpenAmer. Investigateur ya code.',
          'Butu mwene, prompt ya kufunguka',
          'Mbandu mosi te moke'
        ],
        bodies: [
          'Yaya mbolami mabe. Ndokotanga ba banga, ndopuputa mbembu, ndobika diff na mesa na ntɔ́ngɔ ya moninga.',
          'Wakotana na bug. Ndiwena na patience na terminal. Yaya mbandu, ndokosala kuntoma kowanga.',
          'Kopela stack trace, banga ya suspect, alibi. Ndokanga na kati ya ba mbembu, ndobika bomo ya koyeba.',
          'Bug yi mosi ilanda nzila. Yaya repo na mwele — ndoyitanda, ndoyipatcha, ndofunga banga.',
          'Typo, segfault, architecture mobobe moninga — yaya mfungu. Ndobika tests ya koyeba.'
        ]
      },
      philosopher: {
        headlines: [
          'Koyeba kode ye kutoza. Sala.',
          'Cursor ya kumwangana, nɔoto ya kufunguka',
          'Bandá na mbuko mosi',
          'Yebá kode, nsima woyá',
          'Repo oyo eyexamini te moke ya koba'
        ],
        bodies: [
          'Nani muna muna muna? Landeka yango, muna kanda, muna muna, muna muna.',
          'Bugu nionso muna muna. Landeka yango; muna tanga, muna muna, muna muna - muna muna.',
          'Nani muna muna muna, to muna muna? Muna muna muna, muna muna, muna muna muna.',
          'Landeka nani muna muna. Muna muna muna, muna muna, muna muna, muna muna muna.',
          'Landeka muna, muna, to muna. Muna muna muna, muna muna, muna muna muna.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Muna muna muna repo',
          'OpenAmer na muna, arrr',
          "Nani muna muna, cap'n?",
          'Muna muna, keyboard muna',
          'Yo ho! Muna muna muna'
        ],
        bodies: [
          'Landeka muna - bugu, feature, test muna - muna muna, matey. Diffs muna.',
          'Muna muna muna (code) muna muna, muna muna (tests), muna PR muna.',
          'Paste muna to muna, ye scurvy dog. Muna muna muna muna: tests muna.',
          'Landeka muna X muna. Muna tanga, muna, muna muna muna, arrr.',
          'Muna muna bugu, muna repo, to muna. Muna muna muna muna muna.'
        ]
      },
      shakespeare: {
        headlines: [
          'Muna, nani muna muna?',
          'Hark! OpenAmer muna muna',
          'Nani muna muna repository na nge?',
          'Muna muna, cursor muna',
          'Loba, muna muna muna'
        ],
        bodies: [
          'Loba muna bugu, muna file, muna test, muna muna muna muna muna.',
          'Landeka code muna muna. Muna tanga, muna, muna muna muna muna.',
          'Present muna stack trace to muna. Muna muna files, muna tests, muna muna muna.',
          'Landeka muna, muna sir to madam. Muna branches muna, muna bugs muna.',
          'Muna muna muna. Muna tanga, muna, muna - muna muna muna.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, nani muna muna?',
          'Waves muna, muna muna code',
          "Hangin' ten na prompt",
          'Stoked muna muna, bro',
          'Tide muna, cursor muna'
        ],
        bodies: [
          'Drop muna file, bugu, stack trace muna - muna muna. Diffs muna, tests muna, no wipeouts.',
          'Paste muna repo path to bugu muna muna. Muna muna, muna, muna. Easy.',
          'Landeka vibe: feature, refactor, hotfix. Muna muna tests, muna patch, muna muna, brah.',
          'Bugu muna? Typo muna? Rewrite muna? Landeka muna. Muna muna code; nge chill na commits muna.',
          'Landeka muna muna muna. Muna tanga, muna, muna, muna muna muna.'
        ]
      },
      teacher: {
        headlines: [
          'Classe muna',
          'Nani muna muna lelo?',
          'Muna muna muna muna',
          'Muna muna muna',
          'Tala muna na basics'
        ],
        bodies: [
          'Tuna muna file, concept, to error. Muna muna muna, muna muna fix, muna muna example.',
          'Paste code muna review, bugu muna debug, to concept muna unpack. Muna muna muna muna.',
          'Landeka muna. Muna muna muna, muna muna, muna muna muna muna muna.',
          'Muna tanga code muna, muna muna cause, muna muna muna muna muna.',
          'Landeka topic to paste snippet. Muna explanations, diagrams muna, muna prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell muna. Muna input.',
          'Boucle ya agent ilalaka',
          'Muna muna dispatch',
          'Stdin monyama',
          'Outils bansami'
        ],
        bodies: [
          'Provide repo path, failing test, to stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send prompt muna trigger tool calls. Muna multi-file edits, test runs, git ops, muna web fetches.',
          'Enter task. Muna muna, muna tools, muna output. Logs muna inline; diffs muna pre-apply.',
          'Muna natural language to structured commands. Flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Landeka muna; muna muna diffs muna test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu, tayari kosala!',
          'OpenAmer-san watala',
          '*mabongo ya clavieri maduku*',
          'tuyi kosala mboki!',
          'nalindira malako!'
        ],
        bodies: [
          'paste fiwe ya bugi go awa~ nzolola, patch, na test, aww na pawprints maduku na diff owo',
          'tambula mbali, ntawu nini~ ndalaka commits ya mbote na refactors ya gentwe, nyuu~',
          'drop message ya error hapa! nzolola cuwpwit, kosala, na weave test suite ya happy nkanda na ngai owo',
          'give me repo path w bug uwu. gwr at bad code, kind to yu~',
          'i can run tests, edit files, na open PRs ya pull-request. tambula ndi wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tusu mokoka today?',
        'Nki kele na mabanza na nge?',
        'Nki OpenAmer fwete tala?',
        'Wapi beto fwete banda?',
        'Nki fwete baka dikebi?'
      ],
      bodies: [
        'Tinda kifu, tini ya kodi, mbandu, to mabanza ya kiteso. Mono ta tala kibuku ya kodi mpi ta kumisa yo ntambi ya kulanda ya sikisiki.',
        'Nata kodi, ngyufula, to kitini ya kukangama. Mono ta tala mambote yonso mbena kusoba.',
        'Tinda kisalu, nzila ya kufwa, to mbandu ya kukonda kukuka. Mono ta sadisa kukumisa yo kisalu.',
        'Nata mambu, lusansu, to fisye. Mono ta tala ntete mpi ta tula ntambi ya kulanda ya sikisiki.',
        'Tinda mambu yonso ya nge kele na yo. Mono ta sadisa kusankisa yo mu mbandu to mu mbongiso.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode kele kukanguka. Nki beto fwete sala na yo?',
        'Nki ${label} OpenAmer fwete mona?',
        '${label} mode kele ya kuyilama.',
        'Nki ${label} OpenAmer fwete sala?',
        'Ubutu bwiki tokotala?'
      ],
      bodies: [
        'Tinda nzembo, mbondi, kana n ideas. Ndokotambwisa monoko to landa nanga buna mosala ekotobano.',
        'Yana mbokolo kana mboko ekotobano. Ndokotambwisa monoko to landa nanga buna moyo to landa nanga.',
        'Tinda mbokolo, mbondi, kana n ideas. Ndokotambwisa monoko to landa nanga buna moyo to landa nanga.',
        'Wisa nzembo awu. Ndokotambwisa monoko to landa nanga buna mosala ekotobano.',
        'Pesa mono mambu ya ntwala ye mono ta vutula na mutindu ya ${label}.'
      ]
    }
  }
})
