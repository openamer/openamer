import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tk = defineLocale({
  common: {
    apply: 'Ulany',
    back: 'Yza',
    save: 'Ýatda sakla',
    saving: 'Ýatda saklaýarys…',
    cancel: 'Ýatda ýok et',
    change: 'Üýtget',
    choose: 'Saýla',
    clear: 'Arassala',
    close: 'Ýap',
    collapse: 'Kiçeld',
    confirm: 'Tassykla',
    connect: 'Birleş',
    connecting: 'Birleşýär',
    continue: 'Dowam et',
    copied: 'Nusga alyndy',
    copy: 'Nusga al',
    copyFailed: 'Nusga almak başaryldy',
    delete: 'Poz',
    docs: 'Resminamalar',
    done: 'Tamam',
    error: 'Ýalňyş',
    expand: 'Giňelt',
    failed: 'Başarylmady',
    formatJson: 'JSON-y formatla',
    free: 'Mugallym',
    loading: 'Ýüklenýär…',
    notSet: 'Bellä düzülmedi',
    refresh: 'Täzele',
    remove: 'Aýyr',
    replace: 'Çalyş',
    retry: 'Gaýtala',
    run: 'Ýürt',
    send: 'Ugrad',
    set: 'Bellä düz',
    skip: 'Ötür',
    update: 'Ýenile',
    on: 'Açyk',
    off: 'Ýapyk',
    tryHint: term => `“${term}” denemek`
  },
  fileMenu: {
    revealFinder: 'Finder-de aç',
    revealExplorer: 'File Explorer-de aç',
    revealFileManager: 'Ýerleşdirilen papkany aç',
    revealInSidebar: 'Faýl sanawynda görkez',
    copyPath: 'Faýlyň ýoluny kopyala',
    copyRelativePath: 'Faýlyň göreli ýoluny kopyala',
    rename: 'Atlandyr…',
    delete: 'Öçür',
    renameTitle: 'Atlandyr',
    renameLabel: 'Täze ad',
    deleteBody: 'Ol çöp belgisine geçiriler — ony şondan dikeldip bolar.',
    pathCopied: 'Ýol kopyalandy',
    deleteTitle: name => `${name} silmek?`
  },
  boot: {
    ready: 'OpenAmer Desktop taýýar',
    steps: {
      connectingGateway: 'Canly iş stoly geçidine birleşilýär',
      loadingSettings: 'OpenAmer sazlamalary ýüklenýär',
      loadingSessions: 'Soňky sessiýalar ýüklenýär',
      startingDesktopConnection: 'İş stoly birikmesi başlaýar',
      startingOpenAmerDesktop: 'OpenAmer Desktop başlaýar…'
    },
    errors: {
      backgroundExited: 'OpenAmer fon processi ýapyldy.',
      backgroundExitedDuringStartup: 'OpenAmer fon processi başlanda ýapyldy.',
      backendStopped: 'Backend durdy',
      desktopBootFailed: 'İş stoly açylyşy şowsuz boldy',
      gatewayConnectionLost: 'Geýç bilen baglanyşyk ýitdi',
      gatewaySignInRequired: 'Geýçe giriş talap edilýär',
      ipcBridgeUnavailable: 'Iş stolynyň IPC köprüssi elýeterli däl.'
    },
    failure: {
      title: 'OpenAmer başlap bilmedi',
      description:
        'Fon geýçi işledilmedi. Aşakdaky dikeltiş ädimlerinden birini synanyň. Hiç şu ýerde çatlar ýa-da sazlamalar ýok edilmeýär.',
      remoteTitle: 'Uzak geýçe giriş talap edilýär',
      remoteDescription:
        'Uzak geýçiň seansyň möhleti gutar. Gaýtadan birikmek üçin täzeden giriň. Hiç şu ýerde çatlar ýa-da sazlamalar ýok edilmeýär.',
      retry: 'Gaýtadan synanyň',
      repairInstall: 'Gurluşy bejermek',
      useLocalGateway: 'Ýerli geýçi ulan',
      gatewaySettings: 'Geýç sazlamalary',
      back: 'Yzyna',
      openLogs: 'Loglary aç',
      repairHint: 'Bejeriş gurluşy täzeden işledýär we täze maşynda birnäçe minut alyp biler.',
      signOutAndSignIn: 'Çyk & gir',
      remoteFailureHint: 'Geýç sazlamalarynda URL we giriş barlanyň ýa-da ýerli geýçe geçiň.',
      hideRecentLogs: 'Soňky loglary gizle',
      showRecentLogs: 'Soňky loglary görkez',
      signedInTitle: 'Girildi',
      signedInMessage: 'Uzak geýçe gaýtadan birikilýär…',
      signInIncompleteTitle: 'Giriş gutarylmady',
      signInIncompleteMessage: 'Giriş penjiresi autentifikasiýa tamamlanmazdan öň ýapyldy.',
      signInFailed: 'Giriş şowsuz boldy',
      signInToRemoteGateway: 'Daşky geçelgä giriň',
      identityProvider: 'şahsyýet üpjün edijiňiz',
      remoteSignInHint: signInLabel =>
        `Saklanan uzak brauzer sessiyasyndan çykýar, soňra ${signInLabel} açýar. Birleneş backendine geçmek üçin ýerli geçiş nokadyny ulanyň.`,
      signInWithProvider: provider => `${provider} bilen giriş`
    },
    desktopBootFailedWithMessage: message => `Iş stoli başlatmakda ýalňyşlyk: ${message}`
  },
  notifications: {
    region: 'Bildirişler',
    hide: 'Ýatyr',
    show: 'Görkez',
    clearAll: 'Ählisini arassala',
    dismiss: 'Bildirişi ýatyr',
    details: 'Jikme-jiklikler',
    copyDetail: 'Jikme-jikligi kopyala',
    copyDetailFailed: 'Bildiriş jikme-jikligini kopyalap bolmady',
    backendOutOfDateTitle: 'Back-end könelipdir',
    backendOutOfDateMessage:
      'OpenAmer back-end-i bu desktop gurluşundan köne we dogry işlemek bilen biler. Olary deňleşdirmek üçin täzeläň.',
    installMethodUnsupportedTitle: 'Gurluş usuly goldamaýar',
    updateOpenAmer: 'OpenAmer-i täzeläň',
    updateReadyTitle: 'Täzeleýiş taýýar',
    seeWhatsNew: 'Täzelikleri görüň',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT üçin ELEVENLABS_API_KEY zerurdyr.',
      elevenLabsRejectedKey: 'ElevenLabs API açaryny kabul etmedi (401).',
      gatewayAuthFailed: 'Geçitde autentifikasiýa başarılmady — API_SERVER_KEY-ni barlaň.',
      methodNotAllowed:
        'Desktop backend-i şol soragy kabul etmedi (405 Görnüşi nädogry). OpenAmer Desktop-i täzeden başladyryň.',
      microphonePermission: 'Mikrofon rugsady berilmedi.',
      openaiRejectedApiKey: 'OpenAI API açaryny kabul etmedi.',
      openaiTtsNeedsKey: 'OpenAI TTS üçin VOICE_TOOLS_OPENAI_KEY ýa-da OPENAI_API_KEY zerurdyr.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API açaryny rad etdi (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'Ses transkripsiýasy heniz elýeterli däl.',
      tryRecordingAgain: 'Ýene ýazmagy synanyň.',
      unavailable: 'Ses elýeterli däl',
      configureSpeechToText: 'Ses usulyny ulanmak üçin danışyşdan tekstä öwirmegi gurnamaň.',
      couldNotStartSession: 'Ses sessiýasyny başlap bolmady',
      microphoneAccessDenied: 'Mikrofona rugsad berilmedi.',
      microphoneConstraintsUnsupported: 'Mikrofon çäklendirmeleri bu enjam tarapyndan goldamaýar.',
      microphoneFailed: 'Mikrofon işlemedi',
      microphoneInUse: 'Mikrofon başga programma tarapyndan ulanylýar.',
      microphonePermissionDenied: 'Mikrofon rugsady berilmedi.',
      microphoneStartFailed: 'Mikrofon ýazgysyny başlap bolmady.',
      microphoneUnsupported: 'Bu iş ýeri mikrofon ýazgysyny goldamaýar.',
      noMicrophone: 'Mikrofon tapylmady.',
      noSpeechDetected: 'Ses aýrylmady',
      playbackFailed: 'Sesi oýnatmak başarılmady',
      recordingFailed: 'Ses ýazgysy başarılmady',
      transcriptionFailed: 'Sesi tekstä öwirmek başarılmady'
    },
    native: {
      approvalTitle: 'Ygtyýar gerek',
      approveAction: 'Ygtyýar beriň',
      rejectAction: 'Ret et',
      inputTitle: 'Giriş gerek',
      inputBody: 'OpenAmer jogabyňyzy sýdýar.',
      turnDoneTitle: 'OpenAmer işini tamamlady',
      turnDoneBody: 'Jogap taýýar.',
      turnErrorTitle: 'Jogap başartylmady',
      backgroundDoneTitle: 'Göryň soňky wezipesi tamamlandy',
      backgroundFailedTitle: 'Göryň soňky wezipesi başartylmady',
      creditsTitle: 'Krediler'
    },
    more: count => `Ýene ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} täze üýtgeşme${count === 1 ? '' : 's'} elýeterli.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredileri tükendi',
    fallbackMessage: 'Hasabyňyzda krediler tükendi. Dowam etmek üçin krediler goşuň.',
    openBilling: 'Billing aç',
    addCredits: 'Krediler goş',
    dismiss: 'Ýap',
    titleProvider: provider => `Krediler doly — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Paneli gizle',
    showSidebar: 'Gapdal paneli görkez',
    search: 'Gözle',
    searchTitle: 'Seanslary, görnüşleri we amallary gözle',
    swapSidebarSides: 'Gapdal paneliniň taraplaryny çalyş',
    swapSidebarSidesTitle: 'Seanslaryň we faýl gözlegçisiniň taraplaryny çalyş',
    hideRightSidebar: 'Sag gapdal paneli gizle',
    showRightSidebar: 'Sag gapdal paneli görkez',
    muteHaptics: 'Haptiki sessiz et',
    unmuteHaptics: 'Haptiki sesi aç',
    openSettings: 'Sahypalary aç',
    openStarmap: 'Ýatdaş grafyny aç',
    openKeybinds: 'Klawiatura gysgaldawlary',
    layoutEditor: 'Ýerleşiş redaktory',
    layoutEditorTitle: 'Ýerleşdirijini redaktory â€” âŒ˜-click ýerleşdirmäni täzeden ýagdaýlandyrýar',
    minimize: 'Kiçelt',
    maximize: 'Ulyalt',
    closeWindow: 'Ýap'
  },
  keybinds: {
    actions: {
      'view.showTerminal': 'Terminaly çalş',
      'view.newTerminal': 'Täze terminal',
      'view.nextTerminal': 'Indiki terminal',
      'view.prevTerminal': 'Öňki terminal',
      'view.closeTerminal': 'Terminally ýapy',
      'view.terminalSelection': 'Terminal saýlamasyny ýazyjy iber',
      'view.closeTab': 'Tagy ýapy',
      'view.reopenTab': 'Ýapylan tagy täzeden aç',
      'view.flipPanes': 'Çarçuwanyň taraplaryny çalyş',
      'appearance.toggleMode': 'Ýarym / goýy çalş',
      'profile.default': 'Deslapky profile geç',
      'profile.switch.1': '1-nji profile geç',
      'profile.switch.2': '2-nji profile geç',
      'profile.switch.3': '3-nji profile geç',
      'profile.switch.4': '4-nji profile geç',
      'profile.switch.5': '5-nji profile geç',
      'profile.switch.6': '6-njy profile geç',
      'profile.switch.7': '7-nji profile geç',
      'profile.switch.8': '8-nji profile geç',
      'profile.switch.9': '9-njy profile geç',
      'profile.switch.10': '10-njy profile geç',
      'profile.switch.11': '11-nji profile geç',
      'profile.switch.12': '12-nji profile geç',
      'profile.switch.13': '13-nji profile geç',
      'profile.switch.14': '14-nji profile geç',
      'profile.switch.15': '15-nji profile geç',
      'profile.switch.16': '16-njy profile geç',
      'profile.switch.17': '17-nji profile geç',
      'profile.switch.18': '18-nji profile geç',
      'profile.next': 'Indiki profile geç',
      'profile.prev': 'Öňki profile geç',
      'profile.toggleAll': 'Ähli profiller görnüşini çalş',
      'profile.create': 'Profil döred',
      'composer.send': 'Habar iber',
      'composer.newline': 'Täze setir goş',
      'composer.steer': 'Dowam edýän ýagdaýa gönükdir',
      'composer.queue': 'Habary gyralara goş',
      'composer.sendQueued': 'Indiki gyralan ýagdaýy iber',
      'composer.mention': 'Faýllara, folderlere we URL-lere salgylanma ber',
      'composer.slash': 'Çyzyk komandasynyň paneli',
      'session.prev': 'Öňki seans',
      'session.slot.1': 'Soňky seans 1-e öýt',
      'session.slot.2': 'Soňky seans 2-e öýt',
      'session.slot.3': 'Soňky seans 3-e öýt',
      'session.slot.4': 'Soňky seans 4-e öýt',
      'session.slot.5': 'Soňky seans 5-e öýt',
      'session.slot.6': 'Soňky seans 6-e öýt',
      'session.slot.7': 'Soňky seans 7-e öýt',
      'session.slot.8': 'Soňky seans 8-e öýt',
      'session.slot.9': 'Soňky seans 9-e öýt',
      'session.focusSearch': 'Seanslary ýat',
      'session.togglePin': 'Häzirki seansy pin / aýry',
      'workspace.newWorktree': 'Täze işýüç',
      'composer.focus': 'Kompozitora üns ber',
      'composer.modelPicker': 'Model saýlaýyşyny aç',
      'composer.voice': 'Sesli ýüzedişi başla / ýaýr',
      'view.toggleSidebar': 'Seanslar çyžbyryny üýt',
      'view.toggleRightSidebar': 'Faýl brauzerini üýt',
      'view.toggleReview': 'Talap panelini üýt',
      'view.showFiles': 'Faýl brauzerini göster',
      'composer.help': 'Gysga kömek',
      'composer.history': 'Popover / istoriýa çayraňy',
      'composer.cancel': 'Popover ýap · ýürniýýäni ýatyrmak',
      'session.next': 'Indiki sessiýa',
      'keybinds.openPanel': 'Klawiatura gysgaltmalaryny aç',
      'nav.commandPalette': 'Kommanda panelini aç',
      'nav.commandCenter': 'Kommanda merkezini aç',
      'nav.settings': 'Sazlamalary aç',
      'nav.profiles': 'Profilleri aç',
      'nav.skills': 'Hörenimleri aç',
      'nav.messaging': 'Çyşyşlary aç',
      'nav.artifacts': 'Artefaktlary aç',
      'nav.cron': 'Planylanan işleri aç',
      'nav.agents': 'Agentlary aç',
      'session.new': 'Täze sesýa',
      'session.newTab': 'Täze sesýa taby',
      'session.newWindow': 'Täze penjire'
    },
    title: 'Klawiatura gysgaldawlary',
    search: 'Gysgaldawlary gözle…',
    rebind: 'Täzeden birikdir',
    reset: 'Adat ýagdaýyna gaýtarmak',
    resetAll: 'Hemmesini gaýtarmak',
    pressKey: 'Klawiata düwmesi basyň…',
    set: 'bellen',
    categories: {
      composer: 'Düzüji',
      profiles: 'Profiller',
      session: 'Sesýa',
      navigation: 'Nawigasiýa',
      view: 'Görnüş'
    },
    subtitle: open => `Kısayolu basyň, yeniden bağlamak üçin · ${open} bu paneli açýar.`,
    conflictWith: label => `Həm “${label}” bilen baglanyşykly`
  },
  skills: {
    skillArchivedTitle: 'Hünär arhiwlenildi',
    skillArchivedMessage: 'Bu hünär openamer curator restore arkaly dikeldip bolýar.',
    hub: {
      searchPlaceholder: 'Hünär merkezini gözle',
      search: 'Gözle',
      searching: 'Gözlenýär...',
      connectingHubs: 'Hünär merkezlerine birleşilýär...',
      connectedHubs: 'Birleşen merkezler:',
      featured: 'Aýratyn hünärler',
      landingHint:
        'Gurulýan hünärleri resmi indeksden, GitHub-dan we jemiýet çeşmelerinden görmek üçin merkezde gözle.',
      noResults: 'Merkezde deňeşdirilýän hünär tapylmady.',
      installed: 'Gurnuldy',
      install: 'Gur',
      installing: 'Gurulýar...',
      uninstall: 'Ýyrmak',
      uninstalling: 'Ýyrylýar...',
      updateAll: 'Gurnulanlary täzelemek',
      updating: 'Täzelenýär...',
      preview: 'Öň görnüşi',
      scan: 'Barlamak',
      scanning: 'Barlanýar...',
      close: 'Ýap',
      files: 'Faýllar',
      noReadme: 'Bu hünärde SKILL.md öň görnüşi ýok.',
      trust: {
        builtin: 'Gözbaşynda',
        trusted: 'Ygtybarly',
        community: 'Jemiýet'
      },
      verdictSafe: 'Howpsuz',
      verdictCaution: 'Seredeli',
      verdictDangerous: 'Howply',
      policyAllow: 'Gurşy rugsat berilýär',
      policyAsk: 'Gurlmazdan öň gözden geçiriň',
      policyBlock: 'Gurşyk syýasatynyň sebäpli gadagan',
      noFindings: 'Howpsuzlyk meseleleri tapylmady.',
      updateStarted: 'Gurnulan hünärler täzelenýär...',
      actionFailed: 'Hünär hereketi şowsuz boldy',
      actionLog: 'Hereket žurnaly',
      loadFailed: 'Hünär merkezi ýüklenmedi',
      previewFailed: 'Hünäriň öň görnüşi şowsuz boldy',
      scanFailed: 'Howpsuzlyk barlagy şowsuz boldy',
      searchFailed: 'Merkezde gözleme şowsuz boldy',
      resultCount: (count, ms) => `${count} netije${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Wagt gutardy: ${sources}`,
      findings: count => `${count} tapyndy${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} gurnalýar...`,
      uninstallStarted: name => `${name} aýrylýar...`
    },
    tabSkills: 'Hünärler',
    tabToolsets: 'Guralar',
    tabHub: 'Huby gözden geçir',
    all: 'Hemmesi',
    searchSkills: 'Hünärleri gözle...',
    searchToolsets: 'Guralary gözle...',
    refresh: 'Hünärleri täzelä',
    sortLeastUsedAsc: 'Iň az ulanylýan',
    enableAll: 'Ählisini işjeňleşdir',
    disableAll: 'Ählisini işjeňsizleşdir',
    disableUnused: 'Ulanylmaýanlary işjeňsizleşdir',
    bulkNoChange: 'Üýtgetmäge ýok näbelli.',
    provenance: {
      agent: 'Öwrenilen',
      bundled: 'Gurlan',
      hub: 'Merkez'
    },
    changesApplyNewSessions: 'Üýtgetmeler täze sessiýalara ulanylýar.',
    skillUpdated: 'Hünär uýdyldy',
    edit: 'Üýtget',
    archive: 'Arhiwlaşdyrmak',
    refreshing: 'Bahaşlyklar täzelenýär',
    loading: 'Mümkinçilikler ýüklenýär...',
    noSkillsTitle: 'Bahaşlyklar tapylmady',
    noSkillsDesc: 'Giň hasaplamany ýa-da başga kategoriýany synag ediň.',
    noToolsetsTitle: 'Gural toplumlary tapylmady',
    noToolsetsDesc: 'Has giň gözleg soragyny synag ediň.',
    noDescription: 'Açyklamasy ýok.',
    configured: 'Sazlanan',
    needsKeys: 'Açarlar gerek',
    visionModelHint:
      'Görüş kömekçi model sazlamanyny ulanýar — suratlary goldaýan model şu ýerde, her üpjüňçilik üçin aýratyn däl-de, saýlanýar.',
    visionModelLink: 'Görüş modelini Saýlamalar – Modeller bölüminde saýlaň.',
    skillsLoadFailed: 'Bahaşlyklar ýüklenmedi',
    toolsetsRefreshFailed: 'Gural toplumlary täzelenmedi',
    skillEnabled: 'Bahaşlyk açyldy',
    skillDisabled: 'Bahaşlyk ýapyldy',
    toolsetEnabled: 'Gural toplumy açyldy',
    toolsetDisabled: 'Gural toplumy ýapyldy',
    sortMostUsed: 'Iň köp ulanylýan',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '“ Iň köp ulanylýan',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} gural toplumy işjeň`,
    configureToolset: label => `${label} sazlamak`,
    toggleToolset: label => `${label} gurallar toplumyny aç/ýap`,
    appliesToNewSessions: name => `${name} täze sessiýalara degişlidir.`,
    failedToUpdate: name => `${name} täzelenip bilinmedi`,
    bulkUpdated: count => `Täze sessiýalar üçin ${count} ${count === 1 ? 'item' : 'items'} täzelendi.`,
    usageCount: count => `${count} gezek ulanyldy`,
    emptyNoneFound: noun => `${noun} tapylmady`,
    emptyNothingMatches: query => `“${query}” bilen gabat gelýän zat ýok.`,
    emptyNoneAvailable: noun => `Entek ${noun} ýok.`,
    tabPlugins: 'Plaginlar',
    searchPlugins: 'Plaginlary gözleg...',
    pluginsCount: n => `${n} plagin`,
    pluginsEmptyTitle: 'Plagin tapylmady',
    pluginsEmptyDesc: 'Ýokardaky Git repozitoriýasyndan gurnaň — agent plaginlary işledilýänçä işlemeýär.',
    pluginsNoMatch: 'Bu gözlege laýyk gelýän plagin ýok',
    pluginsLoadFailed: 'Plaginlar ýüklenmedi',
    pluginsInstall: 'Gurnaň',
    pluginsInstallOk: name => `Plugin "${name}" gurnaldy`,
    pluginsInstallFailed: 'Gurnamak başarylmady',
    pluginsInstallPlaceholder: 'eýe/repo ýa-da https://github.com/eýe/repo',
    pluginsRescan: 'Gaýtadan skanirle',
    pluginsRescanFailed: 'Gaýtadan skanirlemek başarylmady',
    pluginsStatusDisabled: 'öçürildi',
    pluginsStatusEnabled: 'işledildi',
    pluginsSearchFailed: 'GitHub gözlegi başarylmady',
    pluginsDiscoverAction: query => `GitHub-da "${query}" gözleg`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin bilen belliklenen ${n} ammar "${query}" üçin`,
    pluginsDiscoverEmpty: query =>
      `GitHub-da "${query}" üçin hiç zat ýok — gözleg diňe openamer-plugin temasy bolan repozitoriýalary tapýar, we awtorizasiýasyz GitHub gözlegine çäklendirme goýlan. Onuň ýerine ýokarda takyk eýe/repo ýazyň.`,
    pluginsStatusInactive: 'aktiw däl',
    pluginsToggleFailed: 'Plagin ýagdaýyny üýtgetmek başarylmady'
  },
  starmap: {
    title: 'Ýat grafik',
    close: 'Ýat grafiki ýap',
    refresh: 'Täzele',
    memory: 'Ýat',
    filterAll: 'Ähli',
    filterUsed: 'Ulanan',
    filterLearned: 'Öwrenilen',
    viewGraph: 'Grafik',
    loadFailed: 'Ýat grafik ýüklenip bilinmedi',
    loading: 'Ýüklenýär…',
    emptyTitle: 'Häzir ýat öwrenilme ýok',
    emptyDesc: 'OpenAmer siziň işiňiz üçin endikler we ýatlar döredende, olar bu ýerde görnüp başlar.',
    share: 'Mapy paýlaş',
    shareHint:
      'Bu mapy paýlaşmak üçin kodu kopyalaň ýa-da birini ýüklemek üçin goýuň. Onda diňe ýerleşiş bar, ýatyňyz ýa-da endikleriňiziň teksti ýok.',
    shareTitle: 'Mapy import/export et',
    sharePlaceholder: 'Map kodyny goýuň…',
    copy: 'Map kodyny kopyala',
    copied: 'Kopyalandy!',
    importMap: 'Map import et',
    importBtn: 'Ýükle',
    importEmpty: 'Ýüklemek üçin map kodyny goýuň.',
    importedBadge: 'import edilen map',
    resetToMine: 'Meniň mapyma dolan',
    subtitle: (nodes, clusters) => `${nodes} endik, ${clusters} kategoriýa boýunça`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} bolan karta ýüklendi.`
  },
  agents: {
    close: 'Agentleri ýap',
    title: 'Döretme şasy',
    subtitle: 'Häzirki gezek üçin janly kiçi-agent işjeňligi.',
    emptyTitle: 'Janly kiçi-agent ýok',
    emptyDesc: 'Işler çagşylykda berlende, çaga agentler öz progresslerini bu ýerde akdyrýarlar.',
    running: 'Ýürüýär',
    failed: 'Başaryksyz',
    done: 'Tamam',
    streaming: 'Akdyrylýar',
    files: 'Faýllar',
    ageNow: 'indi',
    moreFiles: count => `+${count} goşmaça faýl`,
    delegation: index => `Tabşyrmak ${index}`,
    workers: count => `${count} işçi`,
    workersActive: count => `${count} işjeň`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} işjeň`,
    failedCount: count => `${count} şowsuz`,
    toolsCount: count => `${count} gural`,
    filesCount: count => `${count} faýl`,
    updatedAgo: age => `${age} täzelendi`,
    ageSeconds: seconds => `${seconds} sek öň`,
    ageMinutes: minutes => `${minutes} min öň`,
    ageHours: hours => `${hours} sag öň`,
    ageDays: days => `${days} gün öň`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sek`,
    tokens: value => `${value} belgi`
  },
  commandCenter: {
    close: 'Buyruk merkezini ýap',
    paletteTitle: 'Buyruk saýlaýjysy',
    back: 'Yzyna',
    searchPlaceholder: 'Sessiýalary, görnüşleri we hereketleri gözle',
    goTo: 'Git',
    goToSession: 'Sessiýa git',
    pets: {
      staleBackend: 'OpenAmer-ni gaýtadan başlaň — bu aýratynlyk backend tarapyndan goldanýar.',
      empty: 'Gabat gelýän hawan ýok.',
      turnOff: 'Öçür',
      turnOn: 'Aç',
      installed: 'Gurlan',
      generatedTag: 'Döredilen',
      adoptFailed: 'Şol hawany adopt etmek mümkün bolmady.',
      toggleFailed: 'Hawaýy aç-ýap etmek mümkün bolmady.',
      noneAvailable: 'Elýeterli hawan ýok — gurmak üçin aşakdan birini saýlaň.',
      title: 'Mashynlar',
      placeholder: 'Haýwanlary gözle…',
      loading: 'petdex galereýasy ýüklenýär…',
      error: 'petdex galereýasyna ýetip bolmady.'
    },
    generatePet: {
      title: 'Hawa döret',
      placeholder: 'Hawa döretmek üçin beýan ediň…',
      promptHint: 'Beýan ýazyň, soňra dört görnüşi taslamak üçin Enter düwmesine basyň.',
      readyHint: 'Beýanňyzdan dört görnüşi taslamak üçin Enter düwmesine basyň.',
      generate: 'Döret',
      generating: 'Döredilýär…',
      retry: 'Gaýtadan syna',
      hatch: 'Ýumurtdan çykar',
      spawning: 'Ýüze çykýar…',
      hatching: 'Hawaňyzy ýumurtdan çykarýarys…',
      hatchingSub: 'Ýaşatýarys…',
      hatched: 'It döredi!',
      hatchComposing: 'Ähli ýygnalýarys…',
      hatchSaving: 'Amala ýakyn…',
      namePlaceholder: 'Haýwanýyza at beriň',
      staleBackend: 'Haýwanlar döretmek üçin OpenAmer-i täzeleň.',
      backgroundHint: 'Bu düwmäni ýapyň — tamamlananda OpenAmer sizi habar berer.',
      slowProviderHint: 'Bu birnäçe minut wagt alabiler',
      remix: 'Täzeden düz',
      remixConfirmTitle: 'Bu stil täzeden düzülälimi?',
      remixConfirmBody:
        'Bu şu birini başlangyç nokat hökmünde ulanyp, täze çykyş toplumyny döredýär. Birnäçe minut wagt alabiler.',
      genericError: 'Döretmek başarılmady — ýene denäň ýa-da maslahat saýlaň.',
      referenceImageTooLarge: 'Salgylanma suraty örän uly. 16 MB-dan kiçi ulanyň.',
      referenceImageInvalid: 'Şu salgylanma suratyny okap bolmady. PNG, JPG, WebP ýa-da GIF ulanyň.',
      adopt: 'Eýeleşdir',
      startOver: 'Başdan başla',
      hatchRow: (_state, done, total) => `Kadr ${done}/${total} çyzylýar…`
    },
    input: 'Giriş',
    output: 'Çykyş',
    noDailyActivity: 'Günlük işjeňlik ýok.',
    topModels: 'Iň köp ulanylýan modeller',
    noModelUsage: 'Model ulanylyşy ýok.',
    topSkills: 'Iň köp ulanylýan endikler',
    noSkillActivity: 'Endik işjeňligi ýok.',
    logFile: 'Log faýly',
    logLevel: 'Dereje',
    logSearchPlaceholder: 'Log çyzyklaryny süzgürle...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Barlagy geçir',
      doctorDesc: 'Gurnama, konfigurasiýany we üpjünçileri barla',
      securityAudit: 'Howpsuzlyk barlagy',
      securityAuditDesc: 'Howply konfigurasiýalary we endikleri barla',
      backup: 'ätiýaçlyk döred',
      backupDesc: 'Konfigurasiýany, ýatlamalary, endikleri we seanslary zip arkaly ätiýaçla',
      debugShare: 'Näsazlyk paýlaşy',
      debugShareDesc:
        'Redaktirlenen hasabat we loglary ýükle, paýlaşylýan baglanyşyklar al (6 sagatdan soň awtomatik ýyrylýar)',
      debugShareRunning: 'Näsazlyk hasabaty ýüklenýär...',
      debugShareLinks: 'Baglanyşmalary paýlaş',
      debugShareFailed: 'Paýlaşdyryşy şöhlelemek başarýlmady',
      copyLink: 'Baglanyşmany göter',
      linkCopied: 'Baglanyşma göterildi',
      curator: 'Hünär toparlaýjy',
      curatorDesc: 'Köne agent körenleri döreden hünärleri arhiwleýän fonulgam',
      curatorPaused: 'Wagt boýunça durýar',
      curatorActive: 'Işjeň',
      curatorDisabled: 'Öçürilen',
      curatorNeverRan: 'Hiç haçan işledilmedi',
      pause: 'Wagt boýunça dur',
      resume: 'Dowam et',
      runNow: 'Derrew işlet',
      memoryData: 'Ýat sylymatlary',
      memoryDataDesc: 'Her sessiýa goşulýan gurlan ýat faýllary',
      builtinMemory: 'gurlan',
      memoryFile: 'Agent ýady (MEMORY.md)',
      userFile: 'Ulanyşly profili (USER.md)',
      empty: 'boş',
      resetMemory: 'Ýady täzele',
      resetUser: 'Profili täzelemek',
      resetAll: 'Ikisini hem täzelemek',
      resetFailed: 'Ýatdaşy täzelemek başlamady',
      running: 'Işleýär...',
      viewLog: 'Hereket jurnaly',
      curatorLastRun: when => `Soňky gezek işledilen: ${when}`,
      memoryProvider: name => `Işjeň üpjün ediji: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} pozulsynmy? Muny yzyna gaýtaryp bolmaz.`,
      resetDone: files => `${files} pozuldy.`,
      actionStarted: name => `${name} başlady — žurnala gözegçilik edilýär...`,
      actionFailed: name => `${name} işe başlap bilmedi`
    },
    branches: 'Branşlar',
    commands: 'Kommandalar',
    commandCenter: 'Kommanda merkezi',
    appearance: 'Görnüşi',
    settings: 'Sazlamalar',
    changeTheme: 'Temany üýtget',
    changeColorMode: 'Reňk usulyny üýtget…',
    installTheme: {
      title: 'Temany ýükle…',
      pageTitle: 'Temany ýükle',
      placeholder: 'VS Code Marketplace-i gözle...',
      loading: 'Marketplace gözlenýär...',
      error: 'Marketplace-a ýetmek bolmady.',
      empty: 'Dogry temalar ýok.',
      install: 'Gurmak',
      installing: 'Gurulýar...',
      installed: 'Guruldy',
      installs: count => `${count} gurnama`
    },
    settingsFields: 'Sazlama meýdanlary',
    mcpServers: 'MCP serwerleri',
    archivedChats: 'Arhiwlenen çatlar',
    sections: {
      maintenance: 'Tehniki hyzmat',
      sessions: 'Seansiýalar',
      system: 'Ulgam',
      usage: 'Ulanyş'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, ätiýaçlyklar, kurator we ýatdaş maglumatlary',
      sessions: 'Seansiýalary gözle we dolandyyr',
      system: 'Ýagdaý, ýazgylar we ulgam hereketleri',
      usage: 'Token, çykdajy we hünär işjeňligi'
    },
    nav: {
      newChat: {
        title: 'Täze seansiýa',
        detail: 'Täze seansiýa başla'
      },
      settings: {
        title: 'Barlaglar',
        detail: 'OpenAmer iş stol programmasyny düzleşdirin'
      },
      skills: {
        title: 'Mümkinçilikler',
        detail: 'Hünärler, guralar we MCP serwerleri'
      },
      messaging: {
        title: 'Meslegenme',
        detail: 'Telegram, Slack, Discord we beýlekileri gurmak'
      },
      artifacts: {
        title: 'Artefaktlar',
        detail: 'Döredilen netijelere seredyň'
      }
    },
    unpinSession: 'Sessiýany ýerinden ýokary çykar',
    exportSession: 'Sessiýany eksportla',
    deleteSession: 'Sessiýany pozu',
    noSessions: 'Sessiýa ýok.',
    gatewayRunning: 'Habar beriş gollanasy işleýär',
    gatewayStopped: 'Habar beriş gollanasy durýar',
    restartGateway: 'Gollanany gaýtadan başla',
    gatewayRestartFailed: 'Gollanany gaýtadan başlamak şowsuz boldy.',
    updateOpenAmer: 'OpenAmer-i täzelä',
    actionRunning: 'işleýär',
    actionDone: 'tamamlandy',
    actionFailed: 'şowsuz',
    actionStartedWaiting: 'Hereket başlady, ýagdaý üçin garaşylýar...',
    loadingStatus: 'Ýagdaý ýüklenýär...',
    recentLogs: 'Soňky loglar',
    noLogs: 'Loglar ýüklenmedi.',
    statSessions: 'Sessiýalar',
    statApiCalls: 'API çylyklary',
    statTokens: 'Girýän/çykýan tokenler',
    statCost: 'Çak edilýän baha',
    loadingUsage: 'Ulanyş ýüklenýär...',
    retry: 'Gaýtadan synamak',
    dailyTokens: 'Günlük tokenler',
    sectionEntries: {
      sessions: {
        title: 'Sessii paneli',
        detail: 'Sessilere gözlemek, ýygnamak we dolandyrmak'
      },
      system: {
        title: 'Sistem paneli',
        detail: 'Geçitiň ýagdaýy, žurnallary, täzelemek/gaýtadan başlatmak'
      },
      usage: {
        title: 'Ulanyş paneli',
        detail: 'Token, baha we hünär işjeňligi'
      }
    },
    providerNavigate: 'Nawigasiýa',
    providerSessions: 'Sessii',
    refresh: 'Täzele',
    refreshing: 'Täzelenýär...',
    noResults: 'Degrişen netije tapylmady.',
    pinSession: 'Sessini ýygnamak',
    startInBranch: branch => `${branch} içinde täze söhbet`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Işjeň sessiýalar ${count}`,
    days: count => `${count} gün`,
    actualCost: cost => `hakyky ${cost}`,
    noUsage: period => `Soňky ${period} günde ulanylmady.`,
    actions: count => `${count} hereket`
  },
  statusStack: {
    coding: {
      clean: 'Arassala',
      review: 'Barla',
      close: 'Ýap',
      openChanges: 'Üýgeltmeleri aç',
      openFile: 'Faýly aç',
      stage: 'Sahnala',
      unstage: 'Sahnadan aýyr',
      stageAll: 'Älisini sahnala',
      viewAsTree: 'Daraň görnüşinde',
      viewAsList: 'Sanaw görnüşinde',
      revert: 'Gaýtar',
      revertAll: 'Älisini gaýtar',
      revertConfirm:
        'Bu faýldaky ähli üýgeltmeleri ädim we commit edilen ýagdaýyna gaýtarmak? Bu amal yzyna gaýtarylyp bilinmez.',
      revertAllConfirm:
        'Ähli üýgeltmeleri ädim we commit edilen ýagdaýyna gaýtarmak? Bu amal yzyna gaýtarylyp bilinmez.',
      staged: 'Sahnalandy',
      noChanges: 'Üýgeltme ýok',
      notRepo: 'GitDeposy ýok',
      noDiff: 'Göterilýän tapawut ýok',
      scopeUncommitted: 'Commit edilmemiş',
      scopeBranch: 'Şah',
      scopeLastTurn: 'Iň soňky gezek',
      commit: 'Commit et',
      commitAndPush: 'Commit et we Push et',
      generateCommitMessage: 'Commit mesajyny döret',
      stopGenerating: 'Döretmegi togtat',
      createPr: 'PR döret',
      openPr: 'PR aç',
      ghMissing: 'PR açmak üçin GitHub CLI (gh) gurnama we giriş et',
      agentShip: 'OpenAmer-e PR açmagyny haýsyň',
      agentShipPrompt:
        'Häzirki üýgeltmeleri barla, anyk conventional-commit mesajy bilen commit et, şahy push et we pull request aç.',
      newBranch: 'Täze şah',
      worktrees: 'Iş ýokollary',
      title: 'Işlenýän agaj',
      noBranch: 'Brýansi ýok',
      detached: 'Bölünen',
      commitPlaceholder: 'Habar (âŒ˜â†µ to tassyklamak)',
      changed: count => `${count} değişti`,
      ahead: count => `${count} önde`,
      behind: count => `${count} geride`,
      branchOffFrom: base => `Yeni dal ${base}'den`,
      switchTo: branch => `Değiştir ${branch}`,
      switchFailed: branch => `Şu şekilde değiştirilemedi: ${branch}`
    },
    agents: 'Agentlar',
    running: 'Işleýär',
    stop: 'Durdur',
    dismiss: 'Ýap',
    background: count => `${count} Fon`,
    subagents: count => `${count} Kömekçi agent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Wezipeler ${done}/${total}`,
    exit: code => `Çıkış ${code}`
  },
  updates: {
    stages: {
      idle: 'Taýýarlyň…',
      prepare: 'Taýýarlyň…',
      fetch: 'Ýüklenip barýar…',
      pull: 'Ýakyn ýerde…',
      pydeps: 'Tamamlanýar…',
      update: 'OpenAmer güncellenýär…',
      rebuild: 'Desktop programma täzelenýär…',
      restart: 'OpenAmer täzeden başladylýar…',
      done: 'Täzeleýiş tamamlandy',
      manual: 'Terminaldan täzeleň',
      guiSkew: 'Desktop programmasyny täzeleň',
      error: 'Täzeleýiş togtaldy'
    },
    checking: 'Täzeleýişler gözlenýär…',
    checkFailedTitle: 'Täzeleýişleri barlap bolmady',
    tryAgain: 'Indiki gezek synanyň',
    notAvailableTitle: 'Täzeleýiş elýeterli däl',
    unsupportedMessage: 'OpenAmer-iň bu wersiýasy programmanyň içinden özüni täzeläp bilmez.',
    connectionRetry: 'Baglanyşygyňyzy barlap, indiki gezek synanyň.',
    latestBody: 'Siz iň soňky wersiýany ulanyp durmuşyz.',
    latestBodyBackend: 'Backend iň soňky wersiýany ulanyp durýar.',
    allSetTitle: 'Hemmesi taýýar',
    availableTitle: 'Täze täzelenme elýeterli',
    availableBody: 'OpenAmer-yň täze wersiýasy gurnamaga taýýar.',
    availableTitleBackend: 'Backend üçin täzelenme elýeterli',
    availableBodyBackend: 'Birleşdirilen OpenAmer backendiniň has täze wersiýasy gurnamaga taýýar.',
    availableBodyNoChangelog: 'Has täze wersiýa taýýar. Bu gurnama görnüşi üçin körelme bellikleri elýeterli däl.',
    updateNow: 'Häzir täzele',
    maybeLater: 'Soňra',
    manualTitle: 'Terminaldan täzeläň',
    manualBody:
      'OpenAmer bu düwmä basmak arkaly gurnaldy, şonuň üçin täzelemeler hem şol ýerde amala aşyrylýar. Muny terminalyňyza göçüriň:',
    manualPickedUp: 'OpenAmer indiki gezek açylanda täze wersiýany alyar.',
    guiSkewTitle: 'Desktop programmasyny täzeläň',
    guiSkewBody:
      'Serwer gowşaldy, emma bu desktop programma paketi üýtgemedi. OpenAmer desktop programmasyny (AppImage / .deb / .rpm) laýyk gelmek üçin täzeläň ýa-da täzeden gurnaşyň.',
    copy: 'Göter',
    copied: 'Göçürildi',
    done: 'Tamam',
    applyingBody:
      'OpenAmer täzeleýjisi öz penjiresinde iş başlaýar we tamamlanan soň OpenAmer awtomatik ýagdaýda açylýar. Täzeleme dowamynda OpenAmer-iň özüni el bilen açmaň.',
    applyingBodyBackend:
      'Uzak serwer täzeleme amala aşyryp, täzeden başlaýar. Ol gaýtadan işläp başlanda OpenAmer awtomatik ýagdaýda birikýär.',
    applyingClose: 'Täzeleme amala aşyrylýanda bu penjire ýapylýar, soňra OpenAmer awtomatik ýagdaýda açylýar.',
    errorTitle: 'Täzeleme tamamlanmady',
    errorBody: 'Hamat ýok — hiç zat ýitirilmedi. Indi gaýtadan synanyp bilersiňiz.',
    notNow: 'Häzir däl',
    applyStatus: {
      preparing: 'Serwer täzelenýär…',
      pulling: 'Serweriň täzelenmegi…',
      restarting: 'Täzelemäni ýüklemek üçin serwer täzeden başlaýar…',
      notAvailable: 'Bu serwer üçin täzeleme elýeterli däl.',
      failed: 'Serweriň täzelenmesi başarylmady.',
      noReturn:
        'Serwer bölegi täzeden elýeterli bolmady. Täzelenme tamamlanmadyk bolup biler — serwer böleginiň işleýän kompýuterini barlaň.'
    },
    appErrors: {
      updateLocked:
        'Täzeleme abort edildi: başga OpenAmer penjiresi ýa-da openamer işleýän terminal bu gurnama açyk saklaýar. Ony ýapyp, täzeden synanyň.',
      updateFailed: 'Täzeleme tamamlanmady. Hiç zat ýitmedi. Indi täzeden synanyp bilersiňiz.'
    },
    moreChanges: count => `+ ${count} daha fazla değişiklik ${count === 1 ? '' : 's'} dahil.`
  },
  preview: {
    overwrite: 'Üstüne ýaz',
    discardReload: 'Poz we täzeden ýükle',
    console: {
      deselect: 'Belligi saýlamakdan aýyr',
      select: 'Belligi saýla',
      copyFailed: 'Konsol çykgysyny kopyalap bilmedik',
      copyEntry: 'Bu belligi kopyala',
      sendEntry: 'Bu belligi chat-a iber',
      resize: 'Öň görkezij konsolyň ölçegini üýtget',
      title: 'Öň görkezij konsoly',
      sendToChat: 'Chat-a iber',
      copySelected: 'Saýlanany klipborga kopyala',
      copyAll: 'Hemmesini klipborga kopyala',
      copy: 'Kopyala',
      clear: 'Arassala',
      empty: 'Konsol habarlary ýok.',
      promptHeader: 'Öň görkezij konsoly:',
      sentTitle: 'Chat-a iberildi',
      messages: count => `${count} konsol habary`,
      selected: count => `${count} saýlandy`,
      sentMessage: count => `${count} žurnal ýazgysy${count === 1 ? 'y' : 'ies'} ýazuw meýdanyna goşuldy`
    },
    web: {
      appFailedToBoot: 'Öň görkezij işe başlamady',
      serverNotFound: 'Serwer tapylmady',
      failedToLoad: 'Öň görkezij ýüklenmedi',
      tryAgain: 'Gaýtadan synanyň',
      restarting: 'OpenAmer täzeden başlanýar...',
      askRestart: 'OpenAmer-den serweri täzeden başlatmagyny haýsyň',
      restartingTitle: 'Öň görkezij serweri täzeden başlanýar',
      restartingMessage: 'OpenAmer fon işleýär. Ýagdaýy öň görkezij konsolyndan yzarlaň.',
      restartFailed: 'Serweri täzeden başlamak başarylmady',
      hideConsole: 'Öň görkezij konsolyny gizle',
      showConsole: 'Öň görkezij konsolyny görkeze',
      hideDevTools: 'Öň görkezij DevTools-lary gizle',
      openDevTools: 'Öň görkezij DevTools-lary aç',
      unknownError: 'Näbelli ýalňyşlyk',
      restartedTitle: 'Öň görkezij serweri täzeden başlandy',
      reloadingNow: 'Öň görkezij indi täzeden ýüklenýär.',
      restartFailedTitle: 'Öň görkezij täzeden başlamak başarylmady',
      restartFailedMessage: 'OpenAmer serweri täzeden başlap bilmedi.',
      stillWorking:
        'OpenAmer heniz işleýär, ýöne täzeden başlamak netijesi gelmedi. Serwer komandy öň planda işläp biler.',
      workspaceReloading: 'Iş ýeri üýtgendi, öň görkezij täzeden ýüklenýär',
      moduleMimeDescription:
        'Modul skriptleri ýalňyş MIME görnüşi bilen berilýär. Bu adatyda statik faýl serweri Vite/React programmasyna görnüşi ýaly hyzmat edýär, ýöne onuň ýerine öň görkezij serişdemesi işletilmelidir.',
      unreachableDescription: 'Öň görkezij sahypa ýetip bilmedik.',
      fallbackTitle: 'Öň görkezij',
      lookingRestart: taskId => `OpenAmer täzeden başlatmak üçin deslapky syn serwerini gözleýär (${taskId})`,
      startRestartFailed: message => `Serweri täzeden başlatmak başa barmady: ${message}`,
      finishedRestarting: message => `OpenAmer deslapky syn serwerini täzeden başlatdy${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serwer täzeden başladylyp bilinmedi: ${message}`,
      fileChanged: url => `Faýl üýtgedi, deslapky syn täzeden ýüklenýär: ${url}`,
      filesChanged: (count, url) => `${count} faýl üýtgemesi, deslapky syn täzeden ýüklenýär: ${url}`,
      watchFailed: message => `Öňünden syn faýlyny yzarlap bolmady: ${message}`,
      loadFailedConsole: (code, message) => `Ýüklemek başa barmady${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Aç ${url}`
    },
    tab: 'Öňünden gör',
    closeOthers: 'Beýlekileri ýapyň',
    closeToRight: 'Sag tarapy ýapyň',
    closeAll: 'Hemmesini ýapyň',
    closePane: 'Öňünden gör panelini ýapyň',
    loading: 'Öňünden gör ýüklenýär',
    unavailable: 'Öňünden gör elýeterli däl',
    opening: 'Açylýar...',
    hide: 'Gizle',
    openPreview: 'Öňürtü aç',
    openInBrowser: 'Brauzerde aç',
    linkHint: 'Öňürti panelini açmak üçin âŒ˜/Ctrl-ny basyň',
    sourceLineTitle: 'Saýlamak üçin basyň · Shift basmak bilen giňeltiň · düzenleyiji tarapa süýşüriň',
    source: 'ÇEŞME',
    renderedPreview: 'ÖŇÜRTÜ',
    diff: 'TAPAWUT',
    unknownSize: 'Ölçegi näbelli',
    binaryTitle: 'Bu faýl ikjikleme ýaly görünýär',
    largeTitle: 'Bu faýl uly',
    previewAnyway: 'Barsy ýene öňürt',
    truncated: 'Ilkinji 512 KB görkezilýär.',
    noInlineTitle: 'Setiriň içindäki öňürt ýok',
    edit: 'Üýtget',
    editing: 'Üýtgedilýär',
    unsavedChanges: 'Ýatlanmadyk üýtgeşmeler',
    diskChangedTitle: 'Faýl diskde üýtgedildi',
    diskChangedBody:
      'Bu faýl açylandan bäri üýtgedildi. Ony öz wersiýaňyz bilen çalyşyň ýa-da üýtgeşmeleriňizi goýup täzeden ýükläň?',
    closeTab: label => `${label} ýap`,
    binaryBody: label => `${label} deslapky görkezilende okap bolmaýan tekst görünmegi mümkin.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer diňe ilkinji 512 KB görkezer.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} henizem kontekst hökmünde birikdirilip bilner.`,
    saveFailed: message => `Ýazyp bolmady: ${message}`
  },
  desktop: {
    noClipboardImage: 'Gyrada surat tapylmady',
    clipboardPasteFailed: 'Gyrany goşdyrmak başarylmady',
    dropFiles: 'Faýllary taşlaň',
    handoff: {
      pickPlatform: 'Nidet saýlaň',
      timedOut: 'Geýit-gapak göreldeýildi. `openamer gateway` işleýärmi?',
      success: platform => `${platform}-e geçirildi. Islän wagtyňyz şu ýerden dowam ediň.`,
      systemNote: platform => `↻ ${platform}-e geçirildi — islän wagtyňyz şu ýerden dowam ediň.`,
      failed: error => `Geçiriş şowsuz: ${error}`
    },
    sessionUnavailable: 'Sessiýa elýeterli däl',
    createSessionFailed: 'Täze sessiýa döredip bilemedim',
    promptFailed: 'Sorag ýumşaldy',
    providerCredentialRequired: 'Ilkinji hatyny göndermezden öň provayderiň bellige alyş maglumatyny goşuň.',
    emptySlashCommand: 'Boş çyzykly komanda',
    desktopCommands: 'Kompýuter komandalary',
    yoloArmed: 'Bu çat üçin YOLO işledildi',
    yoloOff: 'YOLO öçürildi',
    yoloToggleFailed: 'YOLO-ny açyp-ýapyp bilemedim',
    unknownProfile: 'Näbelli profil',
    setProfileFailed: 'Profili bellenip bilemedim',
    sttDisabled: 'Nadamdan tekste öwürleme ätiýaçlykda öçürildi.',
    stopFailed: 'Duruzmak ýumşaldy',
    regenerateFailed: 'Gaýtadan döretmek ýumşaldy',
    editFailed: 'Redaktirlemek ýumşaldy',
    resumeFailed: 'Dowam etdirmek ýumşaldy',
    resumeStrandedTitle: 'Bu sessiýany ýükläp bilmedim',
    resumeStrandedBody:
      'Bu sessiýä baglanyşyk ýumşaldy we awtomatik gaýtalama synaglary gutarýar. Geýtportiň işledigini barlap, soň ýene synanyň.',
    resumeRetry: 'Gaýtala',
    archived: 'Arhiwlenen',
    archiveFailed: 'Arhiwlemek ýokarylandy',
    cwdChangeFailed: 'Iş gürlüjini üýtgetmek ýokarylandy',
    cwdStagedTitle: 'Iş gürlüjini üýtgetmek üçin taýýarlandy',
    cwdStagedMessage: 'Bu işjeňizde cwd üýtgemesini ulanmak üçin desktop backend-i täzeden başladyň.',
    modelSwitchFailed: 'Model üýtgemek ýokarylandy',
    sessionExported: 'Sessiya eksport edildi',
    sessionExportFailed: 'Sessiýany eksport etmek ýokaryldy',
    imageSaved: 'Surat ýazyldy',
    downloadStarted: 'Ýükleme başlandy',
    restartToUseSaveImage: 'Surat ýazmak üçin OpenAmer Desktop-y täzeden başladyň.',
    restartToSaveImages: 'Suratlar ýazmak üçin OpenAmer Desktop-y täzeden başladyň.',
    imageDownloadFailed: 'Suraty ýüklemek ýokarylandy',
    openImage: 'Suraty aç',
    downloadImage: 'Suraty ýükle',
    savingImage: 'Surat ýazylyp dur',
    imagePreviewFailed: 'Suratyň öňünden görkezmek ýokarylandy',
    imageAttach: 'Surat goş',
    imageWriteFailed: 'Suraty disk ýazmak ýokaryldy.',
    imageAttachFailed: 'Suraty goşmak ýokarylandy',
    attachImages: 'Suratlary goş',
    clipboard: 'Ýazgy tabligy',
    audioReadFailed: 'Ýazylan ses maglumatyny okap bolmady',
    nothingToBranch: 'Bölmek üçin hiç näme ýok',
    branchNeedsChat: 'Bölmekden öň söhbeti başlaň ýa-da dowam etdiň.',
    sessionBusy: 'Sesýa meşgul',
    branchStopCurrent: 'Bu söhbeti bölmekden öň häzirki ýagdaýy togtat.',
    branchNoText: 'Bu habarda bölmek üçin tekst ýok.',
    branchFailed: 'Bölmek bolmady',
    deleteFailed: 'Ýok etmek bolmady',
    skillCommandsAvailable: count => `${count} başarnyk buýrugy bar.`,
    warningLine: message => `duýduryş: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} şu sessiýa üçin`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Başga profilde söhbet başlatmak üçin /profile <name> ýa-da "Täze sessiýa" saýlaýjysyny ulanyň.`,
    noProfileNamed: (target, available) => `"${target}" atly profil ýok. Elýeterli: ${available}`,
    newChatsProfile: name => `Täze söhbetler ${name} profilini ulanar.`,
    branchTitle: n => `Garalama: Şaha #${n}`
  },
  errors: {
    genericFailure: 'Bir ýalňyşlyk ýüze çykty',
    boundaryTitle: 'Interfewsde bir ýalňyşlyk ýüze çykty',
    boundaryDesc: 'Görünüş çak edilmedik ýalňyşlyga duş geldi. Çatlar we sazlamalaryňyz goragly.',
    reloadWindow: 'Windowsy täzele',
    openLogs: 'Ýazgylary aç'
  },
  ui: {
    search: {
      clear: 'Gözlegi arassala'
    },
    pagination: {
      label: 'Sahypalaşdyrma',
      previous: 'Öňki',
      previousAria: 'Öňki sahypa geç',
      next: 'Indiki',
      nextAria: 'Indiki sahypa geç'
    },
    sidebar: {
      title: 'Gapdal panel',
      description: 'Mobil gapdal paneli görkezýär.',
      toggle: 'Gapdal paneli aç/ýapy'
    }
  },
  language: {
    label: 'Hýat',
    description: 'Desktopyň interfeýsiniň hýatyny saýlaň',
    saving: 'Hýat saýlanýor…',
    saveError: 'Hýat ýangylanda ýalňyşdy',
    switchTo: 'Hýaty üýtmek',
    searchPlaceholder: 'Hýatlary izlemek…',
    noResults: 'Hýatlary tapmady'
  },
  settings: {
    closeSettings: 'Aýarlary ýap',
    exportConfig: 'Konfigurasiýany eksport et',
    importConfig: 'Konfigurasiýany import et',
    resetToDefaults: 'Bashlangyçlara tarazlandyryň',
    resetConfirm: 'Bütün aýarlary OpenAmer bashlangyçlaryna tarazlandyryň?',
    exportFailed: 'Eksport ýalňyşdy',
    resetFailed: 'Tarazlandyryş ýalňyşdy',
    nav: {
      providers: 'Üpjünçiler',
      providerAccounts: 'Hesaplar',
      providerApiKeys: 'API açarlar',
      providerCustomEndpoints: 'Özgə Endpointler',
      gateway: 'Geçit',
      apiKeys: 'Sýýaşlar we Açýklar',
      keybinds: 'Klawýatura Qısayollary',
      keysTools: 'Sýýaşlar',
      keysSettings: 'Sazlamalar',
      archivedChats: 'Arhivlen Söýýetler',
      about: 'Hakýnda',
      billing: 'Öýümler',
      notifications: 'Bilýýetler',
      plugins: 'Plugýnlar',
      mcp: 'MCP',
      groups: {
        chat: 'Çat we jogaplar',
        connect: 'Giriş we açarlar',
        behavior: 'Häsiýet',
        surface: 'Interfeýs',
        system: 'Ulgam'
      },
      appearanceViews: {
        display: 'Görkeziş',
        language: 'Dil',
        pet: 'Ýoldaş',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Esasy model',
        fallback: 'Ätiýaçlyk modeller',
        auxiliary: 'Kömekçi modeller',
        subagents: 'Subagentler',
        moa: 'Agentleriň garyndysy'
      }
    },
    plugins: {
      title: 'Desktop Plugýnlar',
      blurb:
        'UI kengýýämleri app-ge ýüklenýän - ýýgnaýa girýän ýa-da desktop-plugins foldera salynýan (OpenAmer tarapyndan ýazylanlar). Ondan ýygnaýaýýp, plugin çýkýşy we gaýta ýükleýş çäkli.',
      openFolder: 'Plugýnlar folderyny aç',
      rescan: 'Gaña ýükle',
      reveal: 'Faýl menýjerinde ýerlestir',
      enable: 'Iýýar',
      disable: 'Deýýär',
      failed: 'Ýetmedi',
      empty: 'Desktop pluginleri halada oňatuly ýok.',
      kinds: {
        bundled: 'ýyralýan',
        disk: 'diskde',
        runtime: 'ýürýş wagty'
      },
      count: n => `${n} gurnaldy`,
      manage: 'Agent plaginlaryny dolandyrmak'
    },
    notifications: {
      title: 'Duýdurlar',
      intro:
        'Desktop native duýdurlar, ilatyň içindäki bildeýşlerden aýrylar. Bu qurýalyga bagyşylan — her komýuter öz sazlamalarýn saklaýar.',
      enableAll: 'Duýdurlary çalykdyryň',
      enableAllDesc: 'Baş switch. Bu ýapyklanda-da asydaky ähli duýdurlar ýumurt ediler.',
      focusedHint: 'Tamamlaýyş duýdurlary OpenAmer fon-da bolanda çalykdyryýar.',
      kinds: {
        approval: {
          label: 'Taslamaly',
          description: 'Sizden taslamak ýa-da ret etmeginiýän bir komanda gütýär.'
        },
        input: {
          label: 'Input gerek',
          description: 'OpenAmer soramaly berdi ýa-da parol ýa-da sekret talap edýär.'
        },
        turnDone: {
          label: 'Jawap hazyr',
          description: 'OpenAmer fon-da bolanda bir oýun tamamlandy.'
        },
        turnError: {
          label: 'Oýun amala ýetmedi',
          description: 'Bir oýun hatamenny tamamlandy.'
        },
        backgroundDone: {
          label: 'Fon tapşyrmasy tamamlandy',
          description: 'Fonlan terminal komandasy tamamlandy.'
        },
        credits: {
          label: 'Kredit duýdurlary',
          description: 'Kredit girişi togtaldyldy ýa-da dikeldildi.'
        }
      },
      test: 'Synag habary iber',
      testTitle: 'OpenAmer',
      testBody: 'Habarlar işleýär.',
      testSent:
        'Synag iberildi. Hiç näme görünmeýän bolsa, OS habar rugsatatlaryny we Focus/Do Not Disturb režimini barlaň.',
      testUnsupported: 'Bu ulgam öz habarlaryny natively goldamaýar.',
      completionSoundTitle: 'Tamamlanma sesi',
      completionSoundDesc: 'Agentiň nobaty gutaranda oýnadylar. Bir preýdi sowat we ony bu ýerde sylap görüň.',
      completionSoundPreview: 'Öň görkezme'
    },
    appearance: {
      pet: {
        turnOnFailed: 'Peti ýaňlandyrýp bolmady.',
        turnOffFailed: 'Peti ýapyp bolmady.',
        title: 'Mascot',
        intro:
          'OpenAmer-iň üstünde ýüzýän, OpenAmer-iň edýän zadyna görüşlişiýän animasiýaly petdex maskotyny eýele — guralar işläp durka ýüzgün, üstünlikde gutlaýar, ýalňyşlykda hümmet çekýär.',
        restartHint:
          'Mascot gaýtadan başlamagy talap edýär — işleýän program bu aýratynlyk goşulmazdan öň açylypdyr. OpenAmer-i ýapyp, täzeden açyň, soňra bu sahypa dolanyň.',
        on: 'Ýan',
        off: 'Öç',
        scaleTitle: 'Ölçeg',
        scaleDesc: 'Ýüz ölçegini üýtget. Ähli ýerde derrew ulanylýar.',
        roamTitle: 'Aýlanmak',
        roamDesc: 'Mascot işleýiş wagtynda penjirede erkin aýlansyn.',
        chooseTitle: 'Mascot saýla',
        chooseDesc: 'Birini saýlamak ony (zerur bolsa) gurnadýar we işjeň edýär.',
        searchPlaceholder: 'Mascotlar gözle…',
        unreachable: 'petdex galereýasyna ýetmäniň bolmady. Baglanyşygyňyzy barlap, bu sahypany täzeden açyň.',
        installedTag: 'gurnaldy',
        generatedTag: 'Döredildi',
        deleteBody: 'Bu mascoty hemişeliklik pozurýar — ony täzeden gurmak bolmaz.',
        deleteConfirm: 'Poz',
        renameTitle: 'Mascotyň adyny üýtget',
        renamePlaceholder: 'Öz petiňizi atlandyryň',
        renameSave: 'Ýatda sakla',
        noneAvailable: 'Häzir öçürilip bilinýän pet ýok.',
        noMatch: query => `"${query}" bilen deňeşdirilen hiç bir ýagty ýok.`,
        countCapped: (cap, total) => `${cap} / ${total} görkezilýär — azaldmak üçin ýaz.`,
        count: n => `${n} öý haýwany${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} aýyrmak`,
        delete: name => `${name} silmek`,
        deleteTitle: name => `${name} silmek?`,
        rename: name => `${name} adyny üýtgetmek`,
        exportPet: name => `${name} eksport et`,
        adoptFailed: slug => `${slug} kabul edilmedi`,
        uninstallFailed: slug => `${slug} aýyrylamady`,
        renameFailed: slug => `${slug} adyny üýtgedip bilmedi`,
        exportFailed: slug => `${slug} eksport edilmedi`
      },
      backdropTitle: 'Söhbet fony',
      backdropDesc: 'Söhbetiň aňyrsynda ýeňil heykeltaraş suraty.',
      embedsTitle: 'Gömülen goşmaçalar',
      embedsDesc:
        'Baquly öňnizlemeler üçünji tarapdaky çenlilerden ýüklenýär (YouTube, X, â€¦). Sorag: her birine rugsat berýänçä ýer tutujy görkezilýär; Hemişe: awtomatik ýüklenýär; Öçen: adaty baglanyşyklary saklaýar.',
      embedsAsk: 'Sorag',
      embedsAlways: 'Hemişe',
      embedsOff: 'Öçen',
      product: 'Önüm',
      productDesc: 'Gural işjeňligi aýdyň, gysgaça jemlemeler bilen.',
      technical: 'Tehniki',
      technicalDesc: 'Gural arglaryny we netijelerini, şeýle hem aşaky derejeli jikme-jiklikleri goşuň.',
      themeTitle: 'Tema',
      themeDesc: 'Diňe kompýuter palitralary. Saýlanan režim ýokarky gatynda ulanylýar.',
      installTitle: 'VS Code-dan gurmak',
      installDesc:
        'Reňk temasyny kompýuter palitrasyna öwürmek üçin Marketplace giňişlemesiniň id-sini goşuň (mysal üçin dracula-theme.theme-dracula).',
      installButton: 'Gurmak',
      installing: 'Gurulýarâ€¦',
      installError: 'Şol tema guralyp bilmedi.',
      removeTheme: 'Temany aýyrmak',
      importedBadge: 'Import edildi',
      title: 'Görnüş',
      intro:
        'Bular diňe desktop görkezijileri üçin görkezme sazlamalary. Režim ýagtylygy, tema bolsa vurgu reňklerini we çat üstüň bezegini dolandyrýar.',
      colorMode: 'Reňk režimi',
      colorModeDesc: 'Möhüm režimi saýlaň ýa-da OpenAmer sistemiňizi yzarlasyn.',
      toolViewTitle: 'Gurallaja çykyryş görkezilişi',
      toolViewDesc: 'Öndüriş çig gural maglumatlaryny gizlär, tehniki bolsa doly giriş/çykyşy görkezýär.',
      uiScaleTitle: 'UI ölçegi',
      translucencyTitle: 'Peneýeň çýňňallagy',
      translucencyDesc: 'Desktopy doly penere arkaly görüň. Diňe macOS we Windows-da.',
      uiScaleDesc: (percent: number) =>
        `Metin we düwmeleri ähli programma boýunda ölçer. Cmd/Ctrl +, - we 0 bilen hem işledi. Halen: ${percent}%`,
      embedsReset: (count: number) => `${count} rugsat berlen ${count === 1 ? 'service' : 'services'} täzeden düz`,
      themeProfileNote: profile => `${profile} profiline saklanýar — her profil öz temasy bilen.`,
      installPlaceholder: 'neşirçi.giňeltme',
      installed: name => `“${name}” girizildi.`,
      themeDescriptions: {
        cyberpunk: 'Gara üstünde neon ýaşyl — matrisa terminaly',
        ember: 'Ýyly gyrmyzy we bürünç — demirçi keýpi',
        midnight: 'Çuň gök-melewşe, salkyn nyşanlar bilen',
        mono: 'Arassa çal tonlar — minimal we jemlenen',
        openamer: 'Aýna newtrallary OpenAmer gök aksentleri bilen',
        'openamer-2026': 'Newtrall çal reňkler, gara ýakyn hereketler, pil görnüşli düzüji — 2026 standarty',
        slate: 'Salkyn şifer gök — işläp düzüjiler üçin ýöriteleşdirilen tema',
        'openamer-2027': 'Gatlakly kagyz kanwasy, obsidian goýy, bir gök signal — 2027-nji ýylyň standarty'
      },
      themeSearchPlaceholder: 'Temalaryňyzy ýa-da VS Code Marketplace gözläň…',
      themeMarketplaceTag: 'VS Code Marketplace-den'
    },
    about: {
      versionUnavailable: 'Wersýa ýetirilmedi',
      updates: 'Üýptirmeler',
      checkNow: 'Indi barla',
      checking: 'Barlanýor…',
      seeWhatsNew: 'Yenilikleri gor',
      updateNow: 'Indi üýptir',
      releaseNotes: 'Çykarylanma ýazylary',
      onLatest: 'Siz soňky wersýada.',
      installing: 'Üýptirme hâzir ýükleýär.',
      cantUpdate: 'Buýürtma app-dan ÿz alýan üýptire bilmeýär.',
      cantReach: 'Biz üýptirme serwerine ýetip bilmedik.',
      tapCheck: '"Check now" basyň, üýptirmeleri barlaň.',
      justNowSuffix: '· indi',
      automaticUpdates: 'Awkomatik üýptirmeler',
      automaticUpdatesDesc: 'OpenAmer öziýetänlik üýptirmeleri barlaýar we bir ýüklendikde size habar berýär.',
      never: 'heýçan',
      justNow: 'azyndan',
      heading: 'OpenAmer iş stol ýygnamasy',
      version: value => `Wersiýa ${value}`,
      updateReady: count => `Täze täzelenme taýýar (${count} üýtgeşme${count === 1 ? '' : 's'} girizildi).`,
      lastChecked: age => `Soňky barlag: ${age}`,
      branchCommit: (branch, commit) => `Şaha ${branch} · Üýtgetme ${commit}`,
      minAgo: count => `${count} minut öň`,
      hoursAgo: count => `${count} sagat öň`,
      daysAgo: count => `${count} gün öň`
    },
    config: {
      none: 'Ýok',
      noneParen: '(ýok)',
      builtinOnly: 'Daýryndan',
      notSet: 'Berilmedi',
      commaSeparated: 'weldirýän bilýän bahalar',
      loading: 'OpenAmer konfigurasiýa ýüklenýär...',
      emptyTitle: 'Konfigurasiýa ýok',
      emptyDesc: 'Bu boýumda oňlanýanýýý sazlamalar ýok.',
      failedLoad: 'Sazlamalar ýüklenip bilmedi',
      autosaveFailed: 'Avtomatik saýlama ýüklendi bilmedi',
      imported: 'Konfigurasiýa import edildi',
      invalidJson: 'Nädogry konfigurasiýa JSON',
      keepAwakeTitle: 'Komýutery uýataryň tut',
      keepAwakeDesc:
        'Bu maşyny uýamazlykdan saklaýyn, şol sebäpten gepleşikler we gepleşikler dowam edýär. Ekran sönýär bolup bilýär.'
    },
    credentials: {
      pasteKey: 'Açyklanyşy ýapyşyň',
      optional: 'Müňük',
      enterValueFirst: 'Ilkinji bahany giriz.',
      couldNotSave: 'Aýratma saýlandyrylmady.',
      remove: 'Aýryň',
      getKey: 'Açyklanyşy al',
      saving: 'Ýatda saklanýar',
      pasteLabelKey: label => `Paste key ${label}`
    },
    gateway: {
      modeTitle: 'Baglanyşyk režimi',
      localTitle: 'Yerli şlýuz',
      localDesc: 'OpenAmer backend-ini localhost-da şahsyýetliňize başlaň. Bu defaultdy we offline işläýär.',
      inheritTitle: 'Default şlýuzdan ulanyň',
      inheritDesc: 'Bu profilinýň override-ny aýryň we default baglanyşykdany ulanyň.',
      remoteTitle: 'Aýryk şlýuz',
      remoteDesc: 'Bu desktop kabini remote OpenAmer backend-e baglanyň.',
      remoteAuthHint:
        'Hosted şlýuzlar OAuth ýa-da username we password ulanyş; özi host edýän şlýuzlar session token ulanyş bilen bolup bilýär.',
      cloudDesc: 'OpenAmer Cloud bir gezek girin we account-daýy agentlerden saýlaň — URL-ny ýapýň.',
      cloudSignIn: 'OpenAmer Cloud-ä girin',
      cloudSignedIn: 'OpenAmer Cloud-ä girdiňiz',
      cloudNeedsSignIn: 'OpenAmer Cloud-ä account-daýy agentleri öňe ýüýretmek üçin girin.',
      cloudSignedInDesc: 'Siz girdiňiz. Aşakdan agent saýlaň; seýýat awtomatik ýenilýär.',
      cloudAgentsTitle: 'Sizin agentler',
      cloudOrgPickerTitle: 'Organizasiýa saýlaň',
      cloudOrgSelect: 'Saýlaň',
      cloudOrgChange: 'Org-ny üýret',
      cloudLoadingAgents: 'Sizin agentler ýüklenýär…',
      signOut: 'Çyk',
      authTitle: 'Autentifikasiya',
      authSignedInPassword:
        'Bu gateway ulanyjy ady we paroly bilen işläýär. Siz girdiňiz; sessiýa awtomatikada ýenilener.',
      authSignedInOauth: 'Bu gateway OAuth bilen işläýär. Siz girdiňiz; sessiýa awtomatikada ýenilener.',
      authNeedsPassword:
        'Bu gateway ulanyjy ady we paroly bilen işläýär. Bu desktop app-nyň autorizasiýasy üçin giriň.',
      tokenTitle: 'Sessiýa tokeni',
      tokenDesc:
        'REST we WebSocket ýetkezliýi üçin ulanylyň dashboard sessiýa tokeni. Saçylan tokeni saklamak üçin boş goý.',
      savedToken: 'Saklandy',
      pasteSessionToken: 'Sessiýa tokeni ýapışdyryň',
      testRemote: 'Uzakdan syna',
      saveForRestart: 'Täze restart üçin sakla',
      saveAndReconnect: 'Sakla we gaýtadan baglanyň',
      diagnostics: 'Diagnostika',
      diagnosticsDesc: 'File menajerinde desktop.log-yň ýerini açyň — gateway başlamazdaýnýanda gowy.',
      openLogs: 'Loglary aç',
      incompleteTitle: 'Uzak gateway ýetmez',
      incompleteSignIn: 'Uzak URL giriň we uzakdan öň giriň',
      incompleteToken: 'Uzak URL we sessiýa tokeni giriň, uzakdan öň',
      incompleteSignInTest: 'Uzak URL giriň we syna başlamazdan öň giriň',
      incompleteTokenTest: 'Uzak URL we sessiýa tokeni giriň, syna başlamazdan öň',
      enterUrlFirst: 'Birinji ýüpe URL gir.',
      restartingTitle: 'Gaplawyň baglanyşygy gaýta baýlanýar',
      savedTitle: 'Gaplawyň sazlamalary saýlandy',
      restartingMessage: 'OpenAmer Desktop saýlan sazlamalary bilen gaýta baglanýar — shell gaçyrylmän galýar.',
      savedMessage: 'Keýki gaýta baýlanmak üçin saýlandy.',
      reachableTitle: 'Ýüpe gaplawyja ýetip bilinýär',
      signedOutTitle: 'Akkaundan çykyldy',
      signedOutMessage: 'Ýüpe gaplawyň seansi arassalandy.',
      failedLoad: 'Gaplawyň sazlamalary ýüklenip bilmedi',
      signInFailed: 'Girip bilmedi',
      signOutFailed: 'Çykmak bilmedi',
      testFailed: 'Ýüpe gaplawyň testi başarmady',
      applyFailed: 'Gaplawyň sazlamalary uýdaşdyryp bilmedi',
      saveFailed: 'Gaplawyň sazlamalary saýlan bilmedi',
      sshTitle: 'SSH arkaly baglan',
      sshDesc:
        'OpenAmer SSH arkaly ýüpeýedä indirilip, bu app-ge tunnelenýär — start etmek ýa-da öňüňi ýaşyrmak ýok. Hosta işläp bilýän açyklavly SSH girisi talap edýär.',
      sshTrustHint: 'Birinji berilen host açyklavly saýlanýar we ilatyýanyň üýtgändikleri kabul etmeýär.',
      sshHostDesc: 'user@host, ýa-da ~/.ssh/config dan Host aliasy.',
      sshHostPick: 'Host saýla…',
      sshErrNotInstalled:
        'OpenAmer remote host-da oňlanmaýan. Olaryň ýerine (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) arkaly oňlaň, ýa-da OpenAmer ýolyny ber.',
      sshErrPlatform: 'Golýan platforma. OpenAmer Desktop SSH mode Linux, macOS we Windows remote hostlaryny kolýar.',
      sshErrTimeout: 'SSH ulanyşy wagt aýryldy. Host ýetimsiz bolup, ýa-da uýkuda bolup bilner.',
      sshErrUpdateRequired: 'OpenAmer Desktop SSH bilen baglanyşmanyň öňünde remote host-da OpenAmeri ýenil.',
      sshErrUnknown: 'SSH ulanyşy ýetmedi.',
      sshHostPickDesc: '~/.ssh/config-dan Host takma aty, ýa-da birini ýazmak üçin Custom.',
      sshHostCustom: 'Custom (el bilen giriň)...',
      sshUserDesc: 'Boş = ~/.ssh/config ýa-da hazyrky ulanyjy.',
      sshUserPlaceholder: '~/.ssh/config-dan',
      sshPortDesc: 'Boş = 22 ýa-da ~/.ssh/config porty.',
      sshKeyTitle: 'Identifikatoriň faýly',
      sshKeyDesc: 'Jaýryň çekiň ýoli. Boş = ssh-agent ýa-da ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer ýoli (mümkinçilik)',
      sshOpenAmerPathDesc: 'Agtyýa openamer binalyň toýýn ýoli. Boş = auto-detect.',
      sshTestConnection: 'SSH synash',
      sshConnect: 'Baglan',
      sshButtonsHint: 'Saklaň indiňräk başlamada ýääräär. Baglan indi gaýta baglan.',
      sshIncompleteHost: 'Baglanmadan SSH host girň.',
      sshErrUnreachable: 'Şol hosta SSH arkaly ýetip bilmedi. Host, port we şbejäň şbejesiň şbejesiň barada tekshiriň.',
      sshErrAuth:
        'SSH autentifikasiýa ýaýldy. ssh-agent (ssh-add) içine çekiňizi ýüklemiň ýa-da ~/.ssh/config-de IdentityFile beriň — OpenAmer ssh interaktiw däl çagyrdaşyr.',
      sshErrHostKey:
        'Host çekiň size soňraky baglandan beri ÜPGEDİ. Bu goralandygyny tekshiriň, soň ssh-keygen -R <host> çagyrdaşyň we gaýta baglaň.',
      remoteUrlDesc: 'Uzak dashboards back-endi üçin esasy URL. Ýol prefiksleri goldamaýar, mysaly /openamer.',
      probing: 'Bu geçawitiň nähili autentifikasiýa ulanýandygyny barlaýarys...',
      probeError:
        'Bu geçawite ýene ýetip bilmedik. URL-ni barlaň — ol jogap berende autentifikasiýa usuly görkezilýär.',
      signedIn: 'Giriş edildi',
      signIn: 'Giriş',
      sshHostTitle: 'Saly',
      sshHostPickTitle: 'Saly',
      sshUserTitle: 'Ulanyjy',
      sshOpenAmerPathPlaceholder: 'awtomatik kesgitlemek',
      remoteUrlTitle: 'Çalşyk URL',
      loading: 'Geçirgiň sazlamalary ýüklenýär...',
      unavailableTitle: 'Geçirgiň sazlamalary elýeterli däl.',
      unavailableDesc: 'Desktop IPC köprüsi geçirgiň sazlamalaryny açmaýar.',
      title: 'Geçirgi birikmesi',
      envOverride: 'env bilen basyp almak',
      intro:
        'OpenAmer Desktop öz ýerli geçirgisini adaty görnüşinde başladýar. Bu programanyň başga maşynada ýa-da ygtybarly proksi arkaly işleýän OpenAmer backend-sini dolandyrmak üçin uzak geçirgiden peýdalanýyň. Ona ýörite uzak host bermek üçin aşakdaky profilleriň birini saýlaň.',
      appliesTo: 'Şu ýere ulanylýar',
      cloudConnectFailed: 'Şol agent-a baglanyşdyryp bolmady',
      cloudSignInFailed: 'OpenAmer Cloud-a girizmek başarylmady',
      cloudSignedOutTitle: 'OpenAmer Cloud-dan çykdyldy',
      cloudSignedOutMessage: 'OpenAmer Cloud sessiýasy arassalandy.',
      cloudConnectedTitle: 'Baglanyşdy',
      cloudConnectedPill: 'Baglanyşdy',
      cloudAgentProvisioning: 'Düýürlenýär…',
      allProfiles: 'Ähli profiller',
      defaultConnection: 'Öz aýratyn sazlamasy bolmadyk her profil üçin çig birikme.',
      envOverrideTitle: 'Mekanyň üýtgeşänleri bu desktop sessiýasyny dolandyryp durýar.',
      envOverrideDesc: 'OPENAMER_DESKTOP_REMOTE_URL we OPENAMER_DESKTOP_REMOTE_TOKEN sazlanmagyny aýyryň.',
      cloudNoAgents: {
        before: 'Bu hasapda agent tapylmady. Birini',
        linkText: 'OpenAmer portalynda',
        after: 'döredip, soňra täzeleň.'
      },
      cloudRefresh: 'Täzele',
      cloudConnect: 'Birik',
      cloudConnecting: 'Birikýär…',
      cloudDiscoverFailed: 'OpenAmer Cloud agentlerini ýüklemäge mümkin bolmady',
      cloudTitle: 'OpenAmer bulut',
      cloudSignInTitle: 'OpenAmer bulut',
      profileConnection: profile =>
        `Baglanyşyk diňe “${profile}” aktiv profil bolanda ulanylýar. Üstünlikini aýyrmak üçin "Öňden tanalýan geçiş nokady"ni saýlaň.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `${name} bilen baglanyşykda`,
      cloudStatusLabel: status => `Ýagdaý: ${status}`,
      signInWith: provider => `${provider} bilen giriş`,
      authNeedsOauth: provider =>
        `Bu geçiş nokady OAuth ulanyşýar. Bu iş stoli programmasyny tasdiqlamak üçin ${provider} bilen giriş.`,
      existingToken: value => `Mövcud token ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} bilen baglandy${version ? ` · OpenAmer ${version}` : ''}`,
      sshPortTitle: 'Birikme porty',
      sshReachable: (host, platform) => `Ýakyn: ${host} (${platform}) — OpenAmer tapyldy`
    },
    keys: {
      loading: 'API açylary we akreditasiýalarý ýüklenýär...',
      failedLoad: 'API açylary ýüklenip bilmedi',
      empty: 'Bu kategorýada halaç heýbir nçe konfigurirlenmedi.'
    },
    mcp: {
      loading: 'MCP serverler ýüklenýär...',
      failedLoad: 'MCP konfigurasiýasy ýüklenip bilmedi',
      nameRequiredTitle: 'At ady gerek',
      nameRequiredMessage: 'Bu MCP servere konfigurasiýa açyly ber.',
      objectRequired: 'Server konfigurasiýasy JSON objekti bolmaly',
      invalidJson: 'Ýaramsyz MCP JSON',
      saveFailed: 'Saklamak ýetmedi',
      removeFailed: 'Aýryş ýetmedi',
      gatewayUnavailableTitle: 'Geçiş ýetimsiz',
      gatewayUnavailableMessage: 'MCP-iň täze ýüklenmegiň öňünde geçişi täze bagla.',
      reloadedTitle: 'MCP alatlary täze ýüklenýär',
      reloadedMessage: 'Täze alat şemalary täze oýunlara kolýar.',
      serverJson: 'Serwer JSON',
      remove: 'Aýyr',
      saveServer: 'Serweri sakla',
      test: 'Baglanyşy barla',
      testing: 'Barlanýar...',
      testFailed: 'Baglanyşyk ýönekeý boldy',
      tabServers: 'Serwerler',
      tabCatalog: 'Katalog',
      catalogLoading: 'MCP katalogy ýüklenýär...',
      catalogLoadFailed: 'MCP katalogyny ýüklemek ýönekeý boldy',
      catalogEmpty: 'Katalogda ýazgy ýok.',
      catalogInstalled: 'Guruldy',
      catalogEnabled: 'Goýberildi',
      catalogNeedsInstall: 'Gurluş talap edýär',
      catalogInstall: 'Gur',
      catalogInstalling: 'Gurulýar...',
      catalogEnvRequired: 'Gurmak üçin hökmany bahalary dolduryň.',
      statusConnecting: 'Baglanýarâ€¦',
      statusNeedsAuth: 'Awtorizasiýa talap edýär',
      statusError: 'Ýalňyşlyk',
      reloadFailed: 'MCP-y täzeden ýüklemek başarýalmady',
      savedTitle: 'MCP serweri ýatlandy',
      newServer: 'Täze serwer',
      reload: 'MCP-y täzeden ýükle',
      reloading: 'Täzeden ýüklenýär...',
      emptyTitle: 'MCP serwerleri ýok',
      emptyDesc: 'MCP serişdelerini açyş üçin stdio ýa-da HTTP serwer goşuň.',
      disabled: 'öçürildi',
      editServer: 'Serweri redakt et',
      name: 'Ady',
      statusOff: 'Öçürilen',
      allServers: 'Ähli serwerler',
      authenticatedTitle: 'Autentifikasiýa edildi',
      waitingForBrowser: 'Brauzeriň girmegini soraýarys...',
      authenticate: 'Giriş',
      unsavedConnect: 'Guralýan — birikmek üçin `mcp.json` faýlyny ýatda saklaň.',
      noOutput: 'Häzirki wagtda çykty ýok.',
      savedMessage: name => `${name} MCP täzeden ýüklenenden soň güýje girýär.`,
      testOk: count => `Birikdirildi — ${count} gural${count === 1 ? '' : 's'} elýeterli`,
      enableServer: name => `${name} aç`,
      disableServer: name => `${name} söw`,
      serverEnabled: name => `${name} işjeňleşdirildi — täze sessiýalarda güýje girýär.`,
      serverDisabled: name => `${name} öçürildi — täze sessiýalarda güýje girýär.`,
      toggleFailed: name => `${name} aç/söwmekde ýalňyşlyk`,
      catalogInstallStarted: name => `${name} girizilýär... tamamlandanda täze sessiýalara geçer.`,
      catalogInstallFailed: name => `${name} girizmekde ýalňyşlyk`,
      catalogEnvPrompt: name => `${name} üçin giriş maglumatlary gerek`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} işjeňleşdirildi`,
      authenticatedMessage: (server, count) => `${server}: ${count} gural`,
      enableTool: tool => `${tool} aç`,
      disableTool: tool => `${tool} söw`
    },
    sections: {
      chat: 'Çat',
      appearance: 'Daşky görnüş',
      workspace: 'Iş meýdany',
      safety: 'Howpsuzlyk',
      memory: 'Ýat we kontekst',
      voice: 'Ses',
      advanced: 'Giňişleşdirilen',
      model: 'Nusga'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop hakynda',
      config: 'Düzgünleri gözle...',
      gateway: 'Gateýa birikmesi...',
      keys: 'API açarlaryny gözle...',
      mcp: 'MCP serwerlerini gözle...',
      sessions: 'Arhiwlenen sessiýalary gözle...'
    },
    modeOptions: {
      light: {
        label: 'Ýagty',
        description: 'Parlak desktop ýüzleri'
      },
      dark: {
        label: 'Garaňky',
        description: 'Az parlaklykly iş meýdany'
      },
      system: {
        description: 'OS görnüşini yzarla',
        label: 'Systema'
      }
    },
    model: {
      loading: 'Model konfigurasiýasy ýüklenýär...',
      appliesDesc:
        'Täze sessiýalara ulanylýar. Işjeň gabyşdaky modeli çaltlyk çalyşmak üçin model saýlaýjysyny ulanyň.',
      provider: 'Üpjün ediji',
      applying: 'Uygulanyp durýar...',
      defaultsLabel: 'Deslapky ýagdaýlar',
      reasoning: 'Oýlama',
      reasoningOff: 'Öçürilen',
      defaultsFailed: 'Model deslapky ýagdaýlaryny ýatda saklamak başaryldy',
      auxiliaryTitle: 'Goşmaça modeller',
      resetAllToMain: 'Ählisini esasy modela dikelt',
      auxiliaryDesc:
        'Kömekçi wezipeler adatça esasy modelde ýerine ýetirilýär. Islendik wezipäni aýratyn modele barmak üçin ony bölüp berseňiz, şu ýerine ýetirilýär.',
      setToMain: 'Esasy modela barla',
      change: 'Üýtget',
      autoUseMain: 'awtomatik · esasy modeli ulan',
      providerDefault: '(üpjünçiniň standarty)',
      fallbackAdd: 'Ätiýaçlyk model goş',
      fallbackEmpty: 'Ätiýaçlyk modeller ýok — standart model diňe oňa bolmasa ulanylýar.',
      notInCatalog: 'bu üpjünçiniň model sanawynda ýok — jaýryma ätiýaçlyk modele geçilip bilner.',
      tasks: {
        vision: {
          label: 'Görüş',
          hint: 'Surat analizi'
        },
        web_extract: {
          label: 'Webden maglumat alyş',
          hint: 'Sahypany jemlemek'
        },
        compression: {
          label: 'Gysystyrmak',
          hint: 'Konteksti kompaktlaşdyrmak'
        },
        skills_hub: {
          label: 'Hünärler merkezi',
          hint: 'Hünär gözleglemek'
        },
        approval: {
          label: 'Tassyklamak',
          hint: 'Akylly awtomatik tassyklamak'
        },
        mcp: {
          hint: 'MCP gurallaryny yönlendirmek',
          label: 'MCP'
        },
        title_generation: {
          label: 'At generasiýasy',
          hint: 'Sessiya atlary'
        },
        curator: {
          label: 'Kurator',
          hint: 'Hümmür ulanyşyň barlagy'
        }
      },
      model: 'Nusga',
      moaDesc:
        'Mixture of Agents üpjün edijisiniň aşagynda model hökmünde görünýän atlandyrylan presetsleri düzüň. Agregator hereket edýän modeldir — ol gural aýlawynyň her ädimini ýerine ýetirýär we işiň çykdajysynyň köp bölegi onuň üpjün edijisine hasaplanýar.',
      staleAux: (count, names, provider) =>
        `${count} kömekçi wezipe ${count === 1 ? '' : 's'} (${names}) henizem ${provider}-de işleýär, esasy modeliňizde däl.`,
      otherProviders: 'beýleki üpjün edijiler',
      setDefault: 'Standart edip belle',
      addPreset: 'Preset goş',
      addReference: 'Salgylanma modelini goş',
      aggregator: 'Agregator'
    },
    envActions: {
      credentialActions: 'Gözlegçilik hereketleri',
      manageInKeys: 'API açarlarynda dolandyrmak',
      docs: 'Resminamalar',
      hideValue: 'Bahasyny gizle',
      revealValue: 'Bahasyny görkeze',
      replace: 'Çalyş',
      set: 'Byle',
      clear: 'Arassala',
      actionsFor: label => `${label} üçin hereketler`
    },
    providers: {
      connectAccount: 'Hasap birikdir',
      haveApiKey: 'Eýsem API açary bar bolsa?',
      intro:
        'Abone bilen gir — API açaryny götermäge mätäç bolsaňyz ýok. OpenAmer brauzeriň içindäki girişini sizin üçin şu ýerde amala aşyrar.',
      connected: 'Birikdirildi',
      collapse: 'Ýygnama',
      connectAnother: 'Başda bir üpjünçi birikdir',
      otherProviders: 'Beýleki üpjünçiler',
      disconnect: 'Baglanyşygy kes',
      disconnectInTerminal: 'Baglanyşygy kes (terminalda aýyrmak komutyny çalyşýar)',
      removedTitle: 'Hasap aýryldy',
      noProviderKeys: 'Üpjünçiniň API açary ýok.',
      searchKeys: 'Üpjünçileri gözda…',
      noKeysMatch: 'Gözlegiňize degişli üpjünçi ýok.',
      localEndpoint: {
        title: 'Ýerli / ýörite endpoint',
        description:
          'OpenAmer-y OpenAI bilen gabat gelýän islendik endpoint-a (Zyphra, vLLM, llama.cpp, Ollama, we ş.m.) salgylaň.'
      },
      loading: 'Üpjünçiler ýüklenýär...',
      removeConfirm: provider => `${provider} aýyrmak?`,
      removeExternalGeneric: provider => `${provider} öz CLI-si arkaly dolandyrylýar — ony şol ýerden aýryň.`,
      removeKeyManaged: provider => `${provider} API açary arkaly sazlanan. Ony API açarlary bölüminden aýryň.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} baglanyşygyňy aýyrmak? Bu terminalda "${command}" işläp, şahadatnamany aýyrýar.`,
      removeTerminalRunning: provider => `${provider} baglanyşygy aýyrýar terminalda…`,
      removedMessage: provider => `${provider} aýryldy.`,
      failedRemove: provider => `${provider} aýyrylamady`
    },
    sessions: {
      loading: 'Arhiwlenen sessiyalar ýüklenýärâ€¦',
      archivedTitle: 'Arhiwlenen sessiyalar',
      archivedIntro:
        'Arhiwlenen çatlar ýan panelden gizlenýär, ýöne ähli mesajlary saklanýar. Çaty arhiwlemek üçin ýan paneldäki çata Ctrl/âŒ˜-click ediň.',
      emptyArchivedTitle: 'Hiç zat arhiwlenen däl',
      emptyArchivedDesc: 'Ony gizlemek üçin çaty arhiwleň.',
      unarchive: 'Arhiwdan çykar',
      deletePermanently: 'Hemişelik öçür',
      restored: 'Dikeldildi',
      autoArchiveTitle: 'Könelen çatları awtomat arhiwle',
      autoArchiveDesc:
        'Bir wagt işlemedik çatları awtomat arhiwle. Berkidilen çatlar hiç haçan arhiwlenmeýär we hiç näme öçürilmeýär â€” arhiwlenen çatlar diňe şu ýere geçýär.',
      autoArchiveDaysLabel: 'Şondan soň arhiwle',
      autoArchiveDaysUnit: 'gün işjeňlik',
      autoArchiveFailed: 'Awtomat arhiwlemegi täzelemek bolmady',
      defaultDirTitle: 'Standart taslamanyň ýönegi',
      defaultDirDesc:
        'Täze sessiýalar bu papka içinde başlar, başga birini saýlamazdan. Başlangyç ýerini boş goýuň, öý papkasyny ulanyň.',
      defaultDirUpdated: 'Standart taslamanyň ýönegi täzelenen â€” täsirini görkezmek üçin täze çat açyň (Ctrl/âŒ˜+N)',
      change: 'Üýtget',
      choose: 'Saýla',
      clear: 'Arassala',
      notSet: 'Bellenmedik',
      failedLoad: 'Arhiwlenen sessiýalary ýüklenip bilinmedi',
      unarchiveFailed: 'Arhiwden çykarmak başarylmady',
      deleteFailed: 'Ýok etmek başarylmady',
      updateDirFailed: 'Başynky ýoly täzelemek bolmady',
      clearDirFailed: 'Başynky ýoly arassalamak bolmady',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ömür boyu silmek? Bu işlemi geri almaz.`,
      defaultsTo: label => `Öňden tanalýan ${label}.`
    },
    toolsets: {
      modelDefault: 'Standart',
      modelInactiveHint: 'Modelini üýtgemek üçin bu backendi ilki saýlaň.',
      modelSelectedTitle: 'Model saýlandy',
      terminalBackend: {
        sectionTitle: 'Ýerine ýetirmek backendi',
        loading: 'Ýerine ýetirmek backendleri barlanylýarâ€¦',
        failedLoad: 'Terminal backendlerini ýüklemek bolmady',
        ready: 'Taýýar',
        needsSetup: 'Gurluş talap edýär',
        unavailable: 'Elýeterli däl',
        inUse: 'Ulanylýar',
        selectedTitle: 'Backend saýlandy',
        needsSetupHint: 'Bu backendi indi saýlap bilersiňiz â€” gurluş tamamlanýança komandalar işlemez.',
        selectedMessage: backend =>
          `Terminal buýruglary häzirki wagtda ${backend} arkaly işlenýär. Täze sessiýalara geçer.`,
        failedSelect: backend => `${backend} saýlamakda ýalňyşlyk`
      },
      loadingConfig: 'Konfigurasiýa ýüklenýär',
      savedTitle: 'Girizijilik maglumatlar ýatladyldy',
      removedTitle: 'Girizijilik maglumatlar aýryldy',
      set: 'Bellenildi',
      notSet: 'Bellenmedi',
      selectedTitle: 'Üpjün ediji saýlandy',
      failedLoad: 'Guralyň konfigurasiýasy ýüklenmedi',
      noProviderOptions:
        'Bu gural toplumynyň üpjün ediji mümkinçilikleri ýok — ony açyň, ol indiki sazlamanyňyz bilen işleýär.',
      noProviders: 'Bu gural toplumy üçin şu wagt üpjün edijiler elýeterli däl.',
      ready: 'Taýýar',
      needsSignIn: 'Giriş talap edýär',
      needsSetup: 'Gurnama talap edýär',
      openamerIncluded: 'OpenAmer abunasyna goşulýar — işjeňlemek üçin OpenAmer Portal-a giriziň.',
      openamerAuthNeededTitle: 'OpenAmer Portal-a giriziň',
      openamerAuthSignIn: 'Giriziň',
      openamerAuthDoneTitle: 'OpenAmer Portal birikdirildi',
      openamerAuthDoneMessage: 'Siziň abuna ulgamlaryňyz indi işleýär.',
      openamerAuthFailed: 'OpenAmer Portal-a girizmek tamamlanmady',
      noApiKeyRequired: 'API açary gerek däl.',
      postSetupInstalledHint: 'Gurnaldy. Diňe bir zada nädogry bolsa gurnamany täzeden ýöriteň.',
      postSetupRun: 'Gurnama ýöriteň',
      postSetupRerun: 'Gurnamany täzeden ýöriteň',
      postSetupInstalled: 'Gurnaldy',
      postSetupRunning: 'Gurnalýar…',
      postSetupStarting: 'Başlaýar…',
      postSetupCompleteTitle: 'Gurşaw tamamlandy',
      postSetupErrorTitle: 'Gurşaw ýalňyşlyklary bilen tamamlandy',
      webCapabilityUnset: 'Bellenilmedi',
      webUseForSearch: 'Gözlemek üçin ulanyň',
      webUseForExtract: 'Alyp almak üçin ulanyň',
      webUsedForSearch: 'Gözleme yzygöteri',
      webUsedForExtract: 'Alyp almak yzygöteri',
      loadingModels: 'Model katalogy ýüklenýär...',
      modelInUse: 'Ulanylýar',
      savedMessage: key => `${key} täzelendi.`,
      removedMessage: key => `${key} aýryldy.`,
      failedSave: key => `${key} saklamakda ýalňyşlyk`,
      failedRemove: key => `${key} aýyrmakda ýalňyşlyk`,
      failedReveal: key => `${key} görkezmekde ýalňyşlyk`,
      removeConfirm: key => `.env-dan ${key} aýyrmak?`,
      selectedMessage: provider => `${provider} indi işjeň.`,
      failedSelect: provider => `${provider} saýlamakda ýalňyşlyk`,
      openamerAuthNeededMessage: provider =>
        `${provider} ýatda saklandy, ýöne OpenAmer portalyna girýänçäňiz işjeňleşmez.`,
      postSetupHint: step =>
        `Bu backend bir gezek girizilmegi gerek (${step}). Bu makine üstünde işläp, birnäçe minut alýar.`,
      postSetupCompleteMessage: step => `${step} gurnaldy.`,
      postSetupErrorMessage: step => `${step} logyny barla.`,
      postSetupFailed: step => `${step} sazlamasyny işlemekde ýalňyşlyk`,
      webSearchActive: backend => `Gözleg: ${backend}`,
      webExtractActive: backend => `Çykarmak: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} indi web ${capability} amallaryny ýerine ýetirýär.`,
      failedSelectCapability: provider => `${provider} sazlanyp bilinmedi`,
      modelSectionTitle: 'Model',
      modelCount: count => `${count} modeli${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} täze seanslara degişlidir.`,
      failedSelectModel: model => `${model} saýlamakda ýalňyşlyk`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Özleşdirilen endpointler',
      delete: 'Endpointi poz',
      emptyTitle: 'Özleşdirilen endpoint ýok',
      emptyDesc: 'Aşakda OpenAI bilen utgaşýan endpoint goşuň.',
      providerId: 'Üpjün edijiniň ID',
      endpointUrl: 'Bitiş nokta URL',
      defaultModel: 'Deslapky model',
      apiKey: 'API açar',
      useForNewChats: 'Täze söhbetler üçin ulan',
      discover: 'Modelleri tap',
      newEndpoint: 'Täze endpoint'
    },
    computerUse: {
      checking: 'Computer Use ýagdaýy barlanýar…',
      installHint: 'Bu maşyny dolandyrmak üçin aşakdaky cua-driver backend-i gurnamak.',
      screenRecording: 'Ekran ýazmak',
      driverHealth: 'Driveriň saglygy',
      ready: 'Computer Use taýýar. Agent-den bir programma ekranyny almak we tüýmeleýiş etmek barada soraň.'
    },
    uninstall: {
      dangerZone: 'Howp zolagy',
      confirm: 'Uninstall etmegi tassykla',
      action: 'OpenAmer-i uninstall et',
      guiTitle: 'Diňe Chat GUI-ny uninstall et',
      guiDesc: 'Bu desktop programmasyny aýyr. OpenAmer agenti, konfigurasiýaňyz we söhbetleriňiz galýar.',
      guiConsequence: 'desktop Chat GUI (bu programma we onuň maglumatlary)',
      liteTitle: 'GUI + agent-i uninstall et, maglumatlarym sakla',
      liteDesc:
        'Programmany we OpenAmer agentini aýyr, ýöne täzeden gurnamak üçin konfigurasiýany, söhbetleri we ýylylyklary sakla.',
      liteConsequence: 'Chat GUI we OpenAmer agenti (konfigurasiýa, söhbetler we ýylylyklar saklanýar)',
      fullTitle: 'Hemmesini uninstall et',
      fullDesc:
        'Programmany, agenti we ähli ulanyjy maglumatlary - konfigurasiýany, söhbetleri, meýilnamalaşdyrylan işleri, ýylylyklary, loglary aýyr.',
      fullConsequence:
        'HEMMESI - Chat GUI, OpenAmer agenti we ähli konfigurasiýaňyz, söhbetleriňiz, ýylylyklaryňyz we loglaryňyz'
    },
    billingUi: {
      threshold: 'Çäk',
      thresholdAria: 'Awto-doldurma çägi',
      reloadTo: 'Täzeden doldur',
      reloadToAria: 'Awto-doldurma täzeden doldurma mukdary',
      turnOffQuestion: 'Awto-doldurma öçürilsinmi?',
      turnOff: 'Öçür',
      disable: 'Işjeňsizleşdir',
      openVerification: 'Barlag sahypasyny aç',
      dismiss: 'Ýap',
      waiting: 'Barlag salgysyna garaşylýar…',
      verifyToContinue: 'Dowam etmek üçin barla',
      openPortal: 'Portaly aç',
      currentPlan: 'Häzirki meýilnama',
      scheduled: 'Meýilleşdirilen',
      downgrade: 'Pes derejä geç',
      backToBilling: 'Töleglere dolan',
      plans: 'Meýilnamalar',
      noPlans: 'Häzir üýtgetmek üçin meýilnama ýok.',
      tryAgain: 'Täzeden synanyş'
    },
    memoryProvider: {
      loadFailed: error => `Ýat üpjün edijisiniň sazlamalary ýüklenmedi: ${error}`,
      retry: 'Täzeden synanyş',
      loading: 'Ýat üpjün edijisiniň sazlamalary ýüklenýär…',
      settingsTitle: label => `${label} sazlamalary`,
      pillSet: label => `${label} bellenen`,
      pillUnset: label => `${label} bellenmedik`,
      fullConfig: 'Doly sazlama…'
    }
  },
  webhooks: {
    hint: 'Ýazgylylyk üýtgemeleri alýjy işläp başlanda bir gezek ýüklenýär. Öçürilen ýazgylylyklar gelýän hadysalary kabul etmeýär.',
    empty: 'Heniz webhook ýazgylylyk ýok.',
    disabledTitle: 'Webhook alýjy öçürildi',
    disabledBody:
      'Webhooklar aýratyn gateway platformasydyr. Gelen HTTP hadysalary kabul etmek üçin olary bu ýerde açyň; çat kanallary diňe ýazgylylyk Telegram, Discord, Slack ýa-da beýleki kanala ibberilende gerekli.',
    enable: 'Webhooklary aç',
    enabling: 'Açylýar...',
    enableRow: 'Aç',
    disableRow: 'Öçür',
    delete: 'Poz',
    deleting: 'Pozulýar...',
    deleted: 'Webhook pozuldy',
    deleteTitle: 'Webhooky poz',
    deleteDescPrefix: 'Bu',
    deleteDescSuffix: 'hemişeliklik aýrylar. Bu hereketi yza gaýtarmak bolmaýar.',
    newSubscription: 'Täze ýazgylylyk',
    restarting: 'Gateway täzeden başlaýar...',
    restartNeeded: 'Webhooklar açyldy, ýöne alýjy onlaýyn bolar üçin gateway heniz täzeden başlamaly.',
    restartGateway: 'Gatewayy täzeden başla',
    restartingGateway: 'Täzeden başlaýar...',
    enabledRestarting: 'Webhooklar açyldy; gateway täzeden başlaýar...',
    search: 'Webhook-lary gözle...',
    loading: 'Webhook-lary ýüklenýär...',
    loadFailed: 'Webhook-lary ýüklenmedi',
    all: '(hemmesi)',
    deliverOnly: 'diňe ýetir',
    createdTitle: 'Abatnama döredildi',
    createdSecretHint: 'Gizil açary indi kopyala — ol diňe bir gezek görkezilýär.',
    webhookUrl: 'Webhook URL-si',
    secretOnce: 'Gizil açar (bir gezek görkezilýär)',
    done: 'Tamam',
    fieldName: 'Ad',
    fieldNamePlaceholder: 'mysaly, github-push',
    fieldDescription: 'Beýan',
    fieldDescriptionPlaceholder: 'Bu webhook näme edýär (hökmany däl)',
    fieldEvents: 'Çyşkalar',
    fieldEventsPlaceholder: 'komma bilen bölünen, hemmesi üçin boş goýuň',
    fieldSkills: 'Aňsatlar',
    fieldSkillsPlaceholder: 'komma bilen bölünen aňsat atlary (hökmany däl)',
    fieldDeliver: 'Şuna ýetir',
    fieldDeliverOnly: 'Diňe maglumat ýetir',
    fieldPromptPlaceholder: 'Bu webhook işjän wagty agent üçin instructiýalar (maksatdaş)',
    nameRequired: 'Ad gerek',
    create: 'Döret',
    creating: 'Döredilýär...',
    created: 'Döredildi',
    copy: 'Kopyala',
    deliverOptions: {
      log: 'Ýazgy',
      email: 'Elektron poçta',
      github_comment: 'GitHub belligi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldPrompt: 'Sorag',
    subscriptions: (count: number) => `Abunalar (${count})`,
    enabled: (name: string) => `Işledildi: "${name}"`,
    disabled: (name: string) => `Öçürildi: "${name}"`,
    deleteFailed: (name: string) => `"${name}" pozulyp bilmedi`,
    toggleFailed: (name: string) => `"${name}" täzelenip bilmedi`,
    restartFailed: (detail: string) => `Şlýuz täzeden işledilip bilmedi${detail}`,
    createFailed: (detail: string) => `Döredilip bilmedi: ${detail}`
  },
  profiles: {
    autoColor: 'Awtomatik',
    noProfiles: 'Heniz profiller ýok.',
    selectPrompt: 'Profiliň jikme-jikliklerini görmek üçin profil saýlaň.',
    refresh: 'Profilleri täzelemek',
    refreshing: 'Profiller täzelenýär',
    default: 'çylşyrym',
    defaultBadge: 'Ady',
    rename: 'Atlandyr',
    renameMenu: 'Atlandyr…',
    editSoul: 'SOUL.md… redaktirläň',
    copySetup: 'Gurnamany kopyalamak',
    copying: 'Kopyalanýar...',
    skillsLabel: 'Hilişmeler',
    notSet: 'Bellenmedik',
    soulDesc: 'Bu profile gömülen ulgam prompty we persona instruksiýalary.',
    soulOptional: 'goşmaça',
    soulPlaceholderCloned: 'klonlanan',
    soulPlaceholderEmpty: 'boş',
    renameTitle: 'Profiliň adyny üýtget',
    renameDescPrefix: 'Ady üýtgetmek profil katalogyny we islendik gaplaýjy skriptleri',
    renameDescSuffix: '.',
    newNameLabel: 'Täze ad',
    renaming: 'Ady üýtgedilýär...',
    created: 'Profil döredildi',
    renamed: 'Profiliň ady üýtgedildi',
    deleted: 'Profil ýok edildi',
    setupCopied: 'Gurnama buýrugy kopyalandy',
    soulSaved: 'SOUL.md saklandy',
    failedLoad: 'Profilleri ýüklemek başaramady',
    failedDelete: 'Profili ýok etmek başaramady',
    failedCopy: 'Gurnama buýrugyny kopyalamak başaramady',
    failedLoadSoul: 'SOUL.md faýlyny ýüklemek başaramady',
    failedSaveSoul: 'SOUL.md faýlyny saklamak başaramady',
    failedCreate: 'Profil döretmek başaramady',
    failedRename: 'Profiliň adyny üýtgetmek başaramady',
    cloneFromDefault: 'Adaty profileňizden klonlaşdyryň',
    cloneFromDefaultDesc: 'Adaty profiliziň `config`, `skills` we `SOUL.md` faýllaryny göçüriň.',
    nameRequired: 'At hökmany.',
    creating: 'Döredilýär...',
    createAction: 'Profil dörediň',
    showAllProfiles: 'Ähli profilleri görkez',
    manageProfiles: 'Profilleri dolandyrmak…',
    color: 'Reňk…',
    modelLabel: 'Modela',
    unsavedChanges: 'Üýtgedilmedik üýtgeşmeler',
    loadingSoul: 'SOUL.md ýüklenýär...',
    emptySoul: 'SOUL.md boş — personany ýazmaga başla...',
    saving: 'Ýazylýar...',
    saveSoul: 'SOUL.md ýaz',
    deleteTitle: 'Profili silinsinmi?',
    deleteDescPrefix: 'Bu,',
    deleteDescMid: 'we onyň',
    deleteDescSuffix: 'katalogyny aýyrar. Bu amal yzyna gaýtarylyp bilinmez.',
    deleting: 'Silinýär...',
    createDesc: 'Profiller aýry-aýry OpenAmer gurşawlarydyr: her birinde aýratyn sazlamalar, hünärler we SOUL.md bar.',
    nameLabel: 'Ady',
    cloneFrom: 'Nusga al',
    cloneFromNone: 'Ýok (boş)',
    cloneFromDesc: 'Saýlanan çeşme profilden sazlamalary, hünärleri we SOUL.md-ni kopyalaýar.',
    close: 'Profilleri ýap',
    nameHint: 'Kiçi harpylar, sanlar, tireler we astryklar. Harp ýa-da san bilen başlamaly.',
    title: 'Profiller',
    search: 'Profilleri gözle...',
    loading: 'Profiller ýüklenýär...',
    newProfile: 'Täze profil',
    allProfiles: 'Ähli profiller',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} geç`,
    actionsFor: name => `${name} üçin amallar`,
    colorFor: name => `${name} üçin reňk`,
    setColor: color => `Reňk goý ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'gurşaw',
    soulPlaceholder: mode => `Bu profil üçin ulgam ýüzlenmesi / şahsyýet.
${mode} standartyny saklamak üçin boş goýuň.`,
    invalidName: hint => `Nädogry at. ${hint}`
  },
  cron: {
    close: 'Crony ýap',
    title: 'Meýilnamalaşdyrylan işler',
    search: 'Cron işlerini gözle...',
    emptyTitleSearch: 'Hiç bir gabat gelmedi',
    last: 'Iň soňky:',
    next: 'Indiki:',
    noRuns: 'Amallar ýok',
    manage: 'Dolandyrmak',
    showRuns: 'Amallary görkez',
    hideRuns: 'Amallary gizle',
    runHistory: 'Amallaryň taryhy',
    actionsTitle: 'Cron işiniň hereketleri',
    resume: 'Crony täzeden başlat',
    pause: 'Crony togtat',
    resumeTitle: 'Täzeden başlat',
    pauseTitle: 'Togtat',
    triggerNow: 'Häzir başlat',
    edit: 'Crony redakt et',
    deleteTitle: 'Cron işini poz?',
    deleteDescPrefix: 'Bu  hemişelik aýrylar.',
    deleteDescSuffix: 'Ol derrew işlemegi togtarar.',
    deleting: 'Pozýarys...',
    resumed: 'Cron täzeden başlady',
    deliverNeedsHomeChannel: 'Ilki esasy kanalyňyzy kesgitleň',
    modelDefault: 'Adat (global model)',
    customScheduleLabel: 'Ýörite tertip',
    customPlaceholder: '0 9 * * * ýa-da iş günlerinde sagat 9-da',
    customHint: 'Cron ifadelesi ýa-da «her sagat» ýaly sözler.',
    optional: 'Opsiýaly',
    promptRequired: 'Prompt hökmany.',
    promptScheduleRequired: 'Prompt we tertip hökmany.',
    scheduleRequired: 'Tertip hökmany.',
    scriptOnlyEditHint: 'Diňe skript işi (AI promptsyz). Iş id:',
    saveChanges: 'Üýtgeşmeleri sakla',
    createAction: 'Cron döredip',
    tabs: {
      jobs: 'Işler',
      blueprints: 'Şablonlar'
    },
    blueprints: {
      tab: 'Şablonlar',
      startFrom: 'Şundan başla',
      custom: 'Ýörite',
      subtitle: 'Taýýar awtomatikadaşdyrmalar',
      dialogDesc: 'Jikme-jiklikleri dolduryň we tertipläň.',
      scheduleIt: 'Möhleýiň',
      scheduling: 'Möhlemek...',
      scheduled: 'Şablon möhlenildi',
      loading: 'Şablonlar ýüklenýär...',
      failedLoad: 'Şablonlary ýüklemek başartylmady',
      emptyTitle: 'Şablonlar ýok',
      emptyDesc: 'Bu backend-de awtomatizasiýa şablonlary ýok.'
    },
    paused: 'Cron togtaldy',
    triggered: 'Cron işledi',
    deleted: 'Cron ýok edildi',
    created: 'Cron döredildi',
    updated: 'Cron täzelenildi',
    failedLoad: 'Cron işleri ýüklenip bilinmedi',
    failedUpdate: 'Cron işi täzelenip bilinmedi',
    failedTrigger: 'Cron işini başlatyp bolmady',
    failedDelete: 'Cron işini ýok etmek bolmady',
    failedSave: 'Cron işini saklamak bolmady',
    editTitle: 'Cron işini redaktirläň',
    createTitle: 'Täze cron işi',
    editDesc: 'Grafigi, buýrugy ýa-da gönderilýän ýeri üýtgediň. Üýtgeşikler indiki gezekde ulanylýar.',
    createDesc:
      'Buýrugy awtomatik işletmek üçin wagty kesgitleň. Cron sintaksisini ýa-da "her 15 minutda" ýaly tebigy ifade ulanyň.',
    nameLabel: 'Ady',
    namePlaceholder: 'Ertirleýin gysgaça habar',
    promptLabel: 'Buýruk',
    promptPlaceholder: 'Slackdaky okaýan çyzyklarymy jemleýip iň ýokary 5-ni e-poçta iber...',
    frequencyLabel: 'Ýygylygy',
    deliverLabel: 'Gönderilýän ýer',
    loading: 'Cron işleri ýüklenýär...',
    states: {
      enabled: 'Açyk',
      scheduled: 'Meýýarlanan',
      running: 'İşleýär',
      paused: 'Togtaldyryldy',
      disabled: 'Öçürilen',
      error: 'Ýalňyş',
      completed: 'Tamamlandy'
    },
    deliveryLabels: {
      local: 'Bu desktop',
      email: 'Elektron poçta',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Her gün',
      weekdays: 'İş günleri',
      weekly: 'Her hepde',
      monthly: 'Her aý',
      hourly: 'Her sagat',
      'every-15-minutes': 'Her 15 minutda',
      custom: 'Ýörite'
    },
    scheduleHints: {
      daily: 'Her gün sagat 9:00-da',
      weekdays: 'Duşenmeden penşenbe çenli sagat 9:00-da',
      weekly: 'Her duşenbe sagat 9:00-da',
      monthly: 'Her aýyň birinji günü sagat 9:00-da',
      hourly: 'Her sagat başynda',
      'every-15-minutes': 'Her 15 minutda',
      custom: 'Cron sintaksisi ýa-da tebigy dil'
    },
    days: {
      '0': 'Ýekşenbe',
      '1': 'Duşenbe',
      '2': 'Çarşenbe',
      '3': 'Penşenbe',
      '4': 'Ýaş',
      '5': 'Şenbe',
      '6': 'Şambe',
      '7': 'Ýekşenbe'
    },
    emptyTitleNew: 'Bellenen işler ýok',
    topOfHour: 'Her sagatyn başynda',
    newCron: 'Täze cron',
    emptyDescNew:
      'Prompty cron ifadesi boýunça işletmegi meýilleşdiriň. OpenAmer ony ýerine ýetirer we netijeleri saýlanan ýere ugradar.',
    emptyDescSearch: 'Has giňişli gözleg soragyny synanyň.',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `gün ${value}`,
    everyDayAt: time => `Her gün sagat ${time}`,
    weekdaysAt: time => `Iş günleri sagat ${time}`,
    everyDayOfWeekAt: (day, time) => `Her ${day} sagat ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Her aýda ${dayOfMonth} güni ${time} wagtynda`,
    everyHourAt: minute => `Her sagat :${minute} wagtynda`,
    actionsFor: title => `${title} üçin hereketler`,
    modelLabel: 'Model',
    runOk: 'Bolýar',
    runFailed: 'Şowsuz'
  },
  artifacts: {
    search: 'Artefaktlary gözle...',
    refresh: 'Artefaktlary täzele',
    refreshing: 'Artefaktlar täzelenýär',
    indexing: 'Soňky sessiýa artefaktlary indekslenýär',
    tabAll: 'Ähli',
    tabImages: 'Suratlar',
    tabFiles: 'Faýllar',
    tabLinks: 'Baglanyşyklar',
    noArtifactsTitle: 'Artefaktlar tapylmady',
    noArtifactsDesc: 'Sessiýalar suratlary we faýl çyklaryny döredende, olar bu ýerde görkezilýär.',
    failedLoad: 'Artefaktlary ýüklemek başartylmady',
    openFailed: 'Açdyrmak başartylmady',
    itemsImage: 'suratlar',
    itemsLink: 'Baglanyşyklar',
    itemsFile: 'Faýllar',
    itemsGeneric: 'Zatlar',
    zero: '0',
    colTitleLink: 'Baglanyşyk sözbaşysy',
    colTitleFile: 'Ad',
    colTitleDefault: 'Sözbaşy / ad',
    colLocationLink: 'URL',
    colLocationFile: 'Ýol',
    colLocationDefault: 'Ýerleşdirilişi',
    colSession: 'Seans',
    kindImage: 'Surat',
    kindFile: 'Faýl',
    kindLink: 'Baglanyşyk',
    chat: 'Çat',
    copyUrl: 'URL-y kopyala',
    copyPath: 'Ýoly kopyala',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} sahypasyna geçiň ${page}`
  },
  sidebar: {
    projects: {
      menuAppearance: 'Görnüş',
      noColor: 'Reňksiz',
      menuAddFolder: 'Papka goş',
      menuSetActive: 'Aktiw et',
      menuDelete: 'Poz',
      reveal: 'Papkada görkez',
      copyPath: 'Ýoly çykyp al',
      removeFromSidebar: 'Sidebardan gizle',
      createFailed: 'Projekt döredip bolmady',
      staleBackend:
        'Projektleri döretmek üçin OpenAmer backendini täzele — backendiň bu desktop programdan köne (Sazlamalar → Täzelemeler → Backend).',
      deleteConfirm:
        'Bu, OpenAmer-da saklanan projekti aýyrýar. Faýllar, git repozitoriýalary we iş pökgeleri üýtgeşilmeýär.',
      startWork: 'Täze iş pökgesi',
      newWorktreeTitle: 'Täze iş pökgesi',
      newWorktreeDesc: 'Bu iş pökgesi üçin şahalanyň adyny görkeziň.',
      branchPlaceholder: 'mysal üçin my-feature',
      baseBranchPlaceholder: 'Şahalalary gözle…',
      baseBranchNone: 'Şahala tapylmady',
      startWorkFailed: 'İş pökgesini döredip bolmady',
      convertBranch: 'Şahalany öwür…',
      convertBranchTitle: 'Şahalany öwür',
      sectionLabel: 'Taslamalar',
      newButton: 'Täze taslama',
      createTitle: 'Täze taslama',
      createDesc: 'Iş meýdanyna ad beriň we bir ýa-da has köp papka goşuň.',
      renameTitle: 'Taslamany täzeden atlandyrmak',
      addFolderTitle: 'Papka goş',
      namePlaceholder: 'Mysaly, Skunkworks',
      foldersLabel: 'Papkalar',
      ideaPlaceholder: 'Bu taslama näme hakda? (IDEA.md faýlynda saklanýar)',
      ideaGenerate: 'Idea döret',
      ideaGenerating: 'Döredilýärâ€¦',
      ideaShuffle: 'Şablonlary garyşdyrmak',
      noFolders: 'Hiç papka goşulmady.',
      addFolder: 'Papka goş',
      primaryBadge: 'esasy',
      removeFolder: 'Aýyr',
      create: 'Döret',
      menu: 'Projeksiýanyň hereketleri',
      menuRename: 'Atlandyr',
      convertBranchDesc: 'Hasaba alnan şahalary açyň ýa-da boş şaha üçin iş ýeri dörediň.',
      convertBranchPlaceholder: 'Şahalary gözle…',
      convertBranchInstead: 'Bar bolan şahany özürtliçe üýtget',
      branchOpenExisting: 'Aç',
      branchSwitchHome: 'Öýe geç',
      branchCreateWorktree: 'Täze iş ýeri',
      branchesLoading: 'Şahalary ýüklenýär…',
      noBranches: 'Şahalar tapylmady',
      removeWorktree: 'Iş ýerini aýyr',
      removeWorktreeFailed: 'Iş ýeri aýrylyp bilinmedi (üýtgedilmedik üýtgeçmeler?)',
      removeWorktreeConfirm:
        'Ony git-den aýyryň (iş ýeriniň ýöly aýrylýar; şaha galýar), ýa-da zolaky çep paneldan gizläp, iş ýerini diskde galdyryň.',
      removeWorktreeDirty:
        'Bu iş ýerinde üýtgedilmedik üýtgeçmeler bar. Ony mecbur aýyryň (üýtgeçmeler ýitirilýär), ýa-da zolaky gizläp, iş ýerini diskde galdyryň.',
      forceRemove: 'Mecburan aýyr',
      back: 'Ähli projeksiýalar',
      ideaLabel: 'Pikir',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} açyň`,
      reorder: label => `${label} yeniden düzmek`,
      toggle: label => `${label} sesýýalary aç/ýap`
    },
    dateDivider: {
      today: 'Şu günüň öň bölegi',
      yesterday: 'Dün',
      thisWeek: 'Şu hepdeň öň bölegi',
      lastWeek: 'Geçen hepde',
      thisMonth: 'Şu aýyň öň bölegi'
    },
    row: {
      renamed: 'Atlandyryldy',
      renameFailed: 'Atlandyrmak başartyldy',
      renameTitle: 'Sessiýany atlandyr',
      renameDesc: 'Bu çatşyga ýatdaşlykly ad beriň. Aýyrmak üçin boş goýuň.',
      untitledPlaceholder: 'Adsyz sessiýa',
      ageNow: 'indi',
      ageDay: 'g',
      ageHour: 's',
      pin: 'Berkid',
      unpin: 'Berkligini aýyr',
      copyId: 'ID çalyş',
      export: 'Eksport',
      branchFrom: 'Şah',
      rename: 'Täzeden atlandyr',
      archive: 'Arhiwleşdir',
      newWindow: 'Täze penjire',
      hideTabBar: 'Tab şoltugyny gizle',
      openInNewTab: 'Täze tabda aç',
      openInSplit: 'Bölüp aç',
      copyIdFailed: 'Seksiýa ID-sini göçürmek bolmady',
      sessionActions: 'Seksiýa amallary',
      sessionRunning: 'Seksiýa işledilýär',
      needsInput: 'Siziň jogabyňyzy garaşýar',
      waitingForAnswer: 'Jogabyňyzy garaşýar',
      finishedUnread: 'Tamamlandy — okaýan',
      backgroundRunning: 'Fon tapgyry işledilýär',
      actionsFor: title => `${title} üçin hereketler`,
      handoffOrigin: platform => `${platform}-den geçirildi`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Söhbet ${id}`,
      ageMin: 'min'
    },
    nav: {
      'new-session': 'Täze seans',
      skills: 'Ýumaklylyklar',
      messaging: 'Mesajlar',
      artifacts: 'Artefaktlar'
    },
    searchAria: 'Sesiýalary gözle',
    searchPlaceholder: 'Sesiýalary gözle…',
    clearSearch: 'Gözlegi arassala',
    results: 'Netijeler',
    pinned: 'Ýerlenen',
    sessions: 'Sesiýalar',
    cronJobs: 'Cron işleri',
    groupAriaGrouped: 'Sesiýalary bir sanawda görkez',
    groupAriaUngrouped: 'Sesiýalary iş giňişligi boýunça toparla',
    showProjects: 'Taslamalary görkez',
    showSessions: 'Sesiýalary görkez',
    groupTitleGrouped: 'Sesiýalary toparlardan aýyr',
    groupTitleUngrouped: 'Iş giňişligi boýunça toparla',
    allPinned: 'Bu ýerde ähli zat ýerlenen. Çaty soňky senede görkezmek üçin ýerleýişinden aýyryň.',
    shiftClickHint: 'Çaty ýerlemek üçin Shift basyp çatyna basyň',
    noWorkspace: 'Iş giňişligi ýok',
    noProject: 'Taslama ýok',
    projectEmpty: 'Ýaryşlar ýok',
    noSessions: 'Ýaryşlar ýok',
    loading: 'Ýüklenýär…',
    loadMore: 'Has köp ýükle',
    noMatch: query => `“${query}” bilen deňeşýän sesýýalar ýok.`,
    newSessionIn: label => `Täze sessiýa ${label}-de`,
    showMoreIn: (count, label) => `${count} has ${label}-de görkez`,
    loadCount: step => `Ýene ${step} ýükle`
  },
  composer: {
    message: 'Mesaj',
    placeholderStarting: 'OpenAmer başlaýar...',
    placeholderReconnecting: 'OpenAmer-a täzelenip baglanyşylýar…',
    placeholderFollowUp: 'Yzarlamak iber',
    startVoice: 'Sesli soragy başla',
    queueMessage: 'Mesajy nöwre goý',
    steer: 'Häzirki ýagdaýa gönükdir',
    stop: 'Dur',
    send: 'Iber',
    speaking: 'Gürrüň bilen sözleşip',
    transcribing: 'Ýazgysa geçirilýär',
    thinking: 'Pikirlenýär',
    commandDescs: {
      '/help': 'ähli bukjalar we gysgalar',
      '/clear': 'täze sessiýa başlamak',
      '/resume': 'öňki sessiýany dowam etmek',
      '/details': 'transkriptiň jikme-jiklik derejesini saýlamak',
      '/copy': 'saýlanany ýa-da iň soňky kömekçi jogaby göçürmek',
      '/quit': 'OpenAmer-den çykmak'
    },
    hotkeyDescs: {
      'composer.mention': 'faýllara, papkalara, URL-lere, git-a salgylan',
      'composer.slash': 'slash komandalary palitrasy',
      'composer.help': 'şu çalt kömekçilik (ýapmak üçin öçüriň)',
      'composer.sendNewline': 'iber · täze hatir üçin Shift+Enter',
      'composer.sendQueued': 'näbelli kemsäni ibermek',
      'keybinds.openPanel': 'ähli klawiatura gysgalary',
      'composer.cancel': 'popoweri ýapmak · işlegi ýatyrmak',
      'composer.history': 'popower / taryh arasynda gezmek'
    },
    attachUrlTitle: 'URL goşmak',
    attachUrlDesc: 'OpenAmer sahypany alyp, ony bu gezek üçin kontekst hökmünde goşar.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL-i doly goşuň, mysaly',
    attach: 'Goşmak',
    attachmentOnly: 'Diňe goşundy goýberiş',
    snippets: {
      explainThis: {
        description: 'Saýlanan kodynyň nähili işleýändigini düşündiriň we esasy faýllara salgylan.',
        text: 'Munuň nähili işleýändigini düşündiriň we esasy faýllary görkez.',
        label: 'Muny düşündiriň'
      },
      codeReview: {
        label: 'Kod barlagy',
        description: 'Häzirki üýtgeşmegi öňki ýagdaýlara, ýitirilen çäkli ýagdaýlara we ýitýän synaglara görä barlaň.',
        text: 'Möhüm ýalňyşlyklary, öňki ýagdaýlary we ýitýän synaglary barlamak üçin buyny barlaň.'
      },
      implementationPlan: {
        label: 'Amaly meýilnamasy',
        description: 'Koduň üstüne degmeden öň ýönekeý çemeleşme beýan ediň.',
        text: 'Kodu üýtgetmezden öň gysga amaly meýilnama taýýarlaň.'
      }
    },
    muted: 'M',
    listening: 'Ses ýok',
    muteMic: 'Dinleýär',
    unmuteMic: 'Mikrofonu sesini öldür',
    stopListening: 'Mikrofonu aç',
    stopShort: 'Dinlemegi bes edip iber',
    endConversation: 'Bes',
    endShort: 'Sesli çatşygy gutar',
    stopDictation: 'Gutar',
    transcribingDictation: 'Diktovany togtat',
    voiceDictation: 'Diktowany ýazyň',
    dropFiles: 'Faýllary goşmak üçin süýşüriň',
    dropSession: 'Bu çat baglamak üçin süýşüriň',
    lookupNoMatches: 'Hiç gabat gelmedi.',
    lookupTry: 'Synag',
    lookupOr: 'ýa-da',
    commonCommands: 'Ýönekeý komandalar',
    hotkeys: 'Tertip klawişalary',
    helpFooter: 'doly panel açýar · backspace ýapýar',
    emptyTurn: 'Boş ýalňyş',
    editingInComposer: 'Ýazyjyda redaktirleme',
    editingQueuedInComposer: 'Navbatdaky ýalňyşy ýazyjyda redaktirleme',
    queueEdit: 'Redaktirle',
    queueSendNext: 'Indiki',
    queueSend: 'Uçat',
    queueDelete: 'Ýatyr',
    queueResume: 'Dowam et',
    queueResumeTip: 'Stop durdy — navbatdaky ýalňyşlary uçatmagy dowam etdir',
    queueStuckTitle: 'Navbatdaky habar uçatylmady',
    queueStuckBody:
      'Navbatdaky ýalňyşy uçatmaga birnäçe gezek bolsa başynyň biteýin şikildendi. Ol häzirä çenli navbatda dur — ony uçatmaga gaýtadan synag.',
    previewUnavailable: 'Öňsini görnüşi elýeterli däl',
    dictating: 'Dikte etmek',
    preparingAudio: 'Audany taýýarlaýarys',
    speakReplies: 'Jogaplary sesli oka',
    stopSpeakingReplies: 'Jogaplary sesli okamakdan dur',
    lookupLoading: 'Gözlenilýär…',
    speakingResponse: 'Çykyş jogaby',
    readingAloud: 'Okap',
    themeSuggestions: 'Iş stili maslahatlary',
    noMatchingThemes: 'Şeýle tema tapylmady.',
    themeTryPre: 'Synag',
    themeTryPost: '.',
    attachLabel: 'Goş',
    files: 'Faýllar…',
    folder: 'Papka…',
    images: 'Suratlar…',
    pasteImage: 'Surat goş',
    url: 'URL…',
    promptSnippets: 'Prompt parçalary…',
    tipPre: 'Maslahat: ýazyň',
    tipPost: 'faýllary tekstiň içinde salgylanmak üçin.',
    snippetsTitle: 'Prompt parçalary',
    snippetsDesc: 'Kompozitoriýa goşmaly başlangyç prompt saýlaň.',
    wakingProfile: profile => `${profile} oýanýar…`,
    newSessionPlaceholders: [
      'Näme gurýarys?',
      'OpenAmer-a tabşyryk ber',
      'Näme pikir edýärsiň?',
      'Näme gerekdigini beýan ediň',
      'Nämäni çözmeli?',
      'Islendik zady soraň',
      'Maksat bilen başlaň'
    ],
    followUpPlaceholders: [
      'Goşmaça habar iberiň',
      'Has köp kontekst goşuň',
      'Soragy takyklaň',
      'Indiki näme?',
      'Dowam ediň',
      'Has öňe süýşüriň',
      'Sazlaň ýa-da dowam ediň'
    ],
    queued: count => `${count} Nobatda`,
    queuedPaused: count => `${count} Nobatda — saklandy`,
    attachments: count => `${count} goşmaça${count === 1 ? '' : 's'}`,
    previewLabel: label => `Deslapdan görüş ${label}`,
    couldNotPreview: label => `Deslapdan görkezip bolmady ${label}`,
    removeAttachment: label => `Aýyr ${label}`,
    promptLab: {
      title: 'Prompt laboratoriýasy',
      description: 'Gözleg ediň, tema boýunça gözden geçiriň ýa-da öz promptlaryňyzy ýatda saklaň.',
      searchPlaceholder: 'Promptlary tap',
      saved: 'Ýatda saklanan promptlar',
      savedEmpty: 'Heniz ýatda saklanan prompt ýok',
      topicsTitle: 'Temalar',
      showLess: 'Has az görkez',
      showMore: 'Has köp görkez',
      filterAll: 'Hemmesi',
      filterCore: 'OpenAmer',
      filterOwn: 'Menim',
      empty: 'Prompt gabat gelmedi',
      emptyHint: 'Başga tema saýlaň ýa-da gözlegi arassalaň.',
      newPrompt: 'Täze prompt',
      newPromptTitle: 'At',
      newPromptBody: 'Placeholderlary bolan prompt teksti',
      savePrompt: 'Prompty ýatda sakla',
      cancelPrompt: 'Ýatyr',
      bookmark: 'Prompty bookmark et',
      unsavePrompt: 'Bookmarky aýyr',
      removePrompt: 'Prompty öçür',
      suggestedByCore: 'OpenAmer tarapyndan maslahat berilýär',
      createdByYou: 'Siz tarapynyzdan döredildi',
      insertHint: 'Prompta basylanda ol kompozitora goşulýar',
      topics: {
        analyze: 'Seljer',
        ask: 'Sor',
        assist: 'Ýardam ber',
        followUp: 'Yzarlamak',
        code: 'Kod',
        create: 'Döret',
        edit: 'Redaktirle',
        learn: 'Öwren',
        optimize: 'Optimallaşdyr',
        personalize: 'Şahsy taýýarla',
        prepare: 'Taýýarla',
        troubleshoot: 'Näsazlygy çöz'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] üçin AI kömekli seljermegi el bilen seljerme bilen deňeşdir: artykmaçlyklar, kor nokatlar we haýsy usul haýsy ýagdaýda üstünlik gazanýar.',
          title: 'AI-ny el bilen seljerme bilen deňeşdir'
        },
        'compare-options': {
          body: '[Option A] we [Option B] üçin [project] aňladyn pros we konslary birmeýeň meýilnamalar boýunça sanap, soňra sebäbi bilen birini maslahat ber.',
          title: 'A we B wariantlaryny deňeşdir'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] dowamynda nähili netije berendigini deňeşdir we häzirki wagtda degişli ähliýetleri çykaryp al.',
          title: 'Geçmiş netijeleri deňeşdir'
        },
        'summarize-differences': {
          body: '[use case] üçin [tool 1] we [tool 2] arasyndaky esasy tapawutlary tablisa jemle: mümkinçilik, maliýet, zähmet, howp.',
          title: 'Gural tapawutlaryny jemle'
        },
        'root-cause': {
          body: '[symptom] seljermek we esasy sebäbi goşmaça netijeden bölüp aýyr. Her hipoteza üçin ony ýalanlaýan barlagy ady.',
          title: 'Sebäbi simptomdan bölüp aýyr'
        },
        'measure-claim': {
          body: 'Meniň iddiam [claim]. Ony tassyklaýan ýa-da ýalanlaýan takyk ölçegi kesgitle, soňra ony geçir we sanyny habar ber.',
          title: 'Iddiany ölçe öwür'
        },
        'clarify-scope': {
          body: '[task] ýykgermezden öň, jogaplary taslama iň köp üýtgedýän bäş soragy sor.',
          title: 'Gurmazdan öň aýdyňlaşdyr'
        },
        'challenge-assumptions': {
          body: 'Bu meýilnamanyň [area] barada edýän ähli çaklamalaryny sanap çyk. Haýsysynyň tassyklanandygy we haýsysynyň çaklama bolandygyny bellä.',
          title: 'Gizlin çaklamalary ýüze çykar'
        },
        'whats-missing': {
          body: '[goal] tamamlandy diýip hasaplamak üçin bu ýerde näme ýetmeýär? Subutnamalar, testler, resminamalar we ýalňyşlyklary dolandyryşdaky boşluklary aýratyn aýt.',
          title: 'Henizem näme ýetmeýär'
        },
        'decision-record': {
          body: '[decision] üçin gysga karar ýazgysyny ýaz: kontekst, seredilen wariantlar, saýlaw, netijeler we ony yzyna öwrerjek zat.',
          title: 'Karar ýazgysyny ýaz'
        },
        'second-opinion': {
          body: '[plan or code] boýunça şübheli gözden geçiriji bol. Ilkinji nobatda nirede döwülmegine çak ederdiň we oňa garşy iň arzan gorag näme?',
          title: 'Ikinji pikiri al'
        },
        'plan-my-day': {
          body: 'Bu taslamadaky açyk işleri täsirine görä tertiple we şu gün etmeli üç zadymy saýla, her biriniň sebäbini görkez.',
          title: 'Günümi meýilleşdir'
        },
        'summarize-thread': {
          body: 'Bu söhbetdeşligi jemle: kabul edilen kararlar, açyk soraglar we indiki näme bolar. 150 sözden az sakla.',
          title: 'Bu söhbeti jemle'
        },
        'draft-reply': {
          body: '[message] üçin meniň äheňimde jogap taýýarla: gysga, faktlara esaslanan, biderek sözler ýok. Olardan henizem gerek bolan bir zady aýt.',
          title: 'Jogap taýýarla'
        },
        checklist: {
          body: '[goal] ny tertipli barlag sanawyna öwür, her madda tassyklaýyş ädimi goş, subutsyz hiç zat tamamlandy diýilip bilinmez ýaly bolsun.',
          title: 'Buny barlag sanawyna öwür'
        },
        'meeting-notes': {
          body: 'Bu bellikleri eýesi we indiki ädimi bilen hereket maddalaryna öwür, soňra henizem çözülmedik zatlary sanap çyk.',
          title: 'Bellikleri hereketlere öwür'
        },
        'resume-work': {
          body: 'Bu taslamanyň häzirki ýagdaýyny oka we nirede durandygymyzy, nämäniň tassyklanandygyny we ýekeje indiki ädimi anyk aýt.',
          title: 'Durýan ýerimizden dowam et'
        },
        'find-open-todos': {
          body: 'Bu taslamadan TODO, FIXME we ýarym galan kod ýollaryny gözle, soňra üns berilmese töwekgelçiligi boýunça tertiple.',
          title: 'Açyk uçlary tap'
        },
        'recap-session': {
          body: '[topic] boýunça soňky sessiýany gysga jemle: diskde näme üýtgedi, näme diňe aýdylan we nämä henizem subutnama gerek.',
          title: 'Soňky sessiýany jemle'
        },
        'catch-up-changes': {
          body: 'Bu kod ammarynda [date or commit] bäri nämäniň üýtgendigini görkez we özüni alyp barşyň üýtgeşmelerini refaktoringden we formatlamadan aýra aýyr.',
          title: 'Üýtgemelere gabat gelmek'
        },
        'restore-context': {
          body: '[task] wezipesini repo we belliklerden gaytadan gurmak: ol näme edýär, nähili barlanýar we haýsy ýerde köplençlik döwülýär.',
          title: 'Kontekstimi dikeltmek'
        },
        'code-review': {
          body: 'Häzirki üýtgemäni regresiýalar, ýitirilen çäk ýagdaýlary we ýoklan testsler boýunça barlamak. Tapawutlary möhümlilik derejesi boýunça, faýl we setir bilen habar bermek.',
          title: 'Kod barlagy'
        },
        'implementation-plan': {
          body: 'Koda degmezden öň gysga implementasiýa meýdanasyny ýazmak: faýllar, üýtgemeleriň tertibi, howplar we her ädimiň nähili barlanyşy.',
          title: 'Implementasiýa meýdanasy'
        },
        'explain-this': {
          body: 'Bu nähili işleýändigini düşündirmek we esasy faýllara görkezmek: giriş nokady, maglumat akymy we aňsat bolmadyk bölek.',
          title: 'Bu kody düşündirmek'
        },
        'write-tests': {
          body: 'Bu üýtgemäniň ýitirdiği testleri ýazmak, düzedişden öň ýaglyşan bir testi hem goşmak. Olary ýygnamak we netijäni görkezip bermek.',
          title: 'Ýoklan testleri ýazmak'
        },
        'find-bug': {
          body: '[symptom] nähili bolýandygyny tapmak. Her gezek bir çak etmek, ony ölçeg bilen tassyklamak ýa-da ýok etmek we diňe soň kody üýtgetmek.',
          title: 'Näsazlygy tapmak'
        },
        'tighten-diff': {
          body: 'Bu üýtgemäni meseläni çözýän iň kiçi diff-e çenli azaltmak. Nämäni goýberjek we näme üçin goýberjekligini sanap bermek.',
          title: 'Diff-i kiçi saklamak'
        },
        'scaffold-feature': {
          body: '[feature] aşakdan ýokary çenli skeletini gurmak: maglumat modeli, giriş nokady, testler we resminamalar. Dörediň ähli faýllaryny ady bilen görkezmek.',
          title: 'Funksiýanyň skeletini gurmak'
        },
        'write-readme': {
          body: 'Bu taslama üçin README ýazmak: ol näme edýär, nähili işledilýär, işleýändigi nähili barlanýar we mälim çäkler.',
          title: 'README ýazmak'
        },
        'api-endpoint': {
          body: '[resource] üçin endpoint goşmak: ýol, barlag, ýalňyş ýagdaýlary we her ýagdaýa bir test. Bar bolan ýagdaýlara laýyk gelmek.',
          title: 'Endpoint goşmak'
        },
        'ui-component': {
          body: '[component] bar bolan primitiwler bilen gurmak: ýüklenme, boş, ýalňyş we dolulyk ýagdaýlary, şeýle hem klawaturala elýeterlilik.',
          title: 'UI komponenti gurmak'
        },
        'sample-data': {
          body: '[entity] üçin hakyky nusga maglumatlary döretmek: UI-niň çydamaly bolmaly çäk ýagdaýlaryny görkezip bilýän 20 setir.',
          title: 'Nusga maglumatlary döretmek'
        },
        'rename-across': {
          body: 'Häzirki [old name] adyny [new name] ga öwrüň, testler, dokumentlar we sazlamalarda hem. Redaktirlemədən öň sanawyny görkez.',
          title: 'Kod bazasynda öwür'
        },
        'extract-function': {
          body: '[block] blokuny adyny berilen funksiýa çeýdir, test bilen. Davranışı deň tutuň we adyň nädip dogry bolandygyny aýdyň.',
          title: 'Funksiýa çeýdir'
        },
        'migrate-api': {
          body: '[call site] ni [new API] ga köçür, her bir davranış farkyny sanap, her birini test bilen ört.',
          title: 'Täze API ga köçür'
        },
        'update-deps': {
          body: '[dependency] ni iň täze laýyk sürüme güncelle, teklipleri işläp, näme ýalňyşdy we düzediş diffini bildiriň.',
          title: 'Bagyşlamalary güncelle'
        },
        'format-pass': {
          body: '[path] e formatter işläp, aýratyn commit hökmünde işläp, soňrak hakykatdanam üýtgeşiklik okylyp biljek. Diff diňe formatlama bolandygyny süýt.',
          title: 'Formatlama diňe geçiş'
        },
        'tour-codebase': {
          body: 'Bu kod bazasy üçin okamak gürleşmesi beriň: iň köp düşündirýän beş faýl, dogry tertipde, her biri üçin bir cümlä.',
          title: 'Kod bazasyny gez'
        },
        'teach-concept': {
          body: '[concept] ni, [related thing] bilen bilýän zatlarymdan başlap, bir işlenmiş mysal we bir tuzba bilen öwret.',
          title: 'Meniň konseptimi öwret'
        },
        'trace-dataflow': {
          body: '[value] ni sistemaga giren ýerden saklanýan we görkezilen ýerine çenli izle. Her bir geçişi faýl we funksiýa bilen at.',
          title: 'Märgesini izle'
        },
        'quiz-me': {
          body: '[topic] barada beş kyn sorag bilen test et, soňra ýitirilenleri açıklad.',
          title: 'Test et'
        },
        'reading-list': {
          body: '[topic] üçin gysga okamak sanawy beriň: ilkinji başlyk çeşmeler, her biri üçin näme jogap berýär we näme bermäýändigini.',
          title: 'Okamak sanawy düz'
        },
        'profile-hotpath': {
          body: '[path or function] ni profil ediň we iň ýokary üç çykdajyny sanaw bilen at. Ölçüm takyklandygyna çenli hiç hili üýtgeşiklik etmeyin.',
          title: 'Gowuk ýol profil ediň'
        },
        'reduce-tokens': {
          body: '[prompt or request] token çykdajysyny ýaryna düşür, jogap üýtgeýän bölümleri ýitirmäň. Öňünden soňundan görkez.',
          title: 'Token çykdajysyny azald'
        },
        'cache-plan': {
          body: '[call] üçin keşi dizaýn et: açar, geçersizleşme, köneleşme risk we köne okamak mümkin bolmaýandygyny süýt eden test.',
          title: 'Cache goş'
        },
        'query-tuning': {
          body: '[query]-ni çaltlaşdyr we plany öňünden hem, soň hem görkez. Eger plan üýtgemeýän bolsa, şony aýt we togtap dur.',
          title: 'Sorgyny sazla'
        },
        'bundle-size': {
          body: '[bundle]-ni [size] çalt artdyran nämesi düşündir we ony hereket edişe üýtgetmezden aýyr. Ölçeg tapawudyny subut et.',
          title: 'Bundle-i kiçeld'
        },
        'set-tone': {
          body: 'Indiden bileräk [tone, e.g. blunt and short] stilinde jogap beri. Kody we commitleri iňlis dilinde sakla.',
          title: 'Stili kesgitle'
        },
        'set-format': {
          body: 'Jogaby önce netijä bilen beri, soňra iň köp üç goldaný setir. Giriş ýok, soňunda jem ýok.',
          title: 'Jogap formatyny kesgitle'
        },
        'define-boundaries': {
          body: 'Bu ýönekeý üçin şu düzgünleri ýatla: hemişe [do this], hiç haçan [do that]. Olary gaýtadan sormazdan ulan.',
          title: 'Edil we edilmesi düzgünlerini kesgitle'
        },
        'remember-context': {
          body: 'Muny ýokary durýan kontekst hökmünde sakla: [fact]. Ony geljekki seanslarda sormazdan ulan.',
          title: 'Bu konteksti ýatla'
        },
        'explain-my-style': {
          body: 'Soňky mesajlarymy oka we iş stilimi bäş nokatda beýan et, soňra onu laýyklykda näme üýtgetmeligimi aýt.',
          title: 'Stilimi oka'
        },
        'release-checklist': {
          body: '[version] üçin release barlag sanawyny ýaz: näme barlanyldy, näme iberilýär, näme yglan edilýär we rollbackiň şerti.',
          title: 'Release barlag sanawy'
        },
        'migration-plan': {
          body: '[change] üçin migrasiýa meýilnamasyny ýaz: ädimleriň tertibi, iki gezek howpsuz çalýan zatlar we her tapgyry barlamak usuly.',
          title: 'Migrasiýa meýilnamasy'
        },
        'test-plan': {
          body: '[feature] üçin test meýilnamasyny ýaz: möhüm bolan ýagdaýlar, her birine bir test we haýsy testi öň ýazardyň.',
          title: 'Test meýilnamasy'
        },
        'risk-register': {
          body: '[plan]-niň risklerini boluplyk, täsir we her biri üçin iň arzan öňki signal bilen sanap.',
          title: 'Risk hasaby'
        },
        'rollback-plan': {
          body: '[change] üçin rollback meýilnamasyny ýaz: yzyna dolanmak üçin takyk ädimler, haýsy maglumat goralmaly we rollbackiň işledigini nähili subut etmeli.',
          title: 'Rollback meýilnamasy'
        },
        'debug-repro': {
          body: '[bug]-iň iň kiçi reproduksiýasyny gurlap, onuň şeýle işleýändigini görkeziň. Reproduksiýa durnukly bolmasa, düzediş ýok.',
          title: 'Reproduksiýa gurlap'
        },
        'read-stacktrace': {
          body: 'Bu stek yzarlamyny okaň, bize degişli ilkinji kadrany aýdyň we şu pursatda kodanyň haýsy ýagdaýda bolandygyny aýdyň.',
          title: 'Stek yzarlamyny okaň'
        },
        'flaky-test': {
          body: '[test]-iň näme üçin durnuksyz bolýandygyny tapyň: bu wagt, umumy ýagdaý ýa-da gurşaw meselesi? Subutnamany habar beriň, soň sebäbini düzediň.',
          title: 'Durnuksyz testi saklaň'
        },
        'env-diff': {
          body: '[thing] işleýän gurşawy, onuň şeýle işleýän gurşawy bilen deňeşdiriň: wersiýalar, ýollar, gurşaw üýtgeşgenleri, rugsatlar.',
          title: 'Gurşawlary deňeşdiriň'
        },
        'recover-state': {
          body: 'Bu ýagdaý zaýlanan: [symptom]. Nämesi heniz bitewi bolanyny anyklaň, ätiýatlyk göterip, soň bir wagtda barlanyp bilinýän bir ädim bilen bejeriň.',
          title: 'Zaýlanan ýagdaýy dikeltiň'
        }
      }
    }
  },
  install: {
    authSignedIn: 'Brauzer arkaly girizmek tamamlandy.',
    connected: 'Baglanyşdy',
    signIn: 'Giriz',
    enterUrlFirst: 'Ilki bilen gateway URL-sini giriziň.',
    signInIncomplete: 'Girizmek penjiresi awtentifikasiýa tamamlanmadan ýapyldy.',
    tokenTitle: 'Sesijon belgisi',
    tokenDesc: 'Uzak gateway .env faýlyndan sesijon belgisini goýuň.',
    pasteSessionToken: 'Sesijon belgisini goýuň',
    incompleteSignInTest: 'OAuth bilen goralan bu gatewayy synamazdan öň giriziň.',
    incompleteTokenTest: 'Bu gatewayy synamazdan öň sesijon belgisini giriziň.',
    testConnection: 'Baglanyşy syna',
    applyRemote: 'Goýuň we täzeden baglanyş',
    backToSetup: 'Yzyna',
    failedTitle: 'Gurnama üstünliksiz boldy',
    settingUpTitle: 'OpenAmer Agent gurnalyar',
    finishingTitle: 'Jemlenýär',
    failedDesc:
      'Gurluş ädimleriniň biri üstünliksiz boldy. Windows-da, beýleki OpenAmer CLI ýa-da çeşme programmasy işläp durýanda bu ýüze çykyp biler. Işleýän OpenAmer programmalaryny togtadyň, soňra täzeden synanyň. Doly ýazgyny aşakda ýa-da desktop logunda görüp bilersiňiz.',
    activeDesc:
      'Bu bir gezeklik gurnama. OpenAmer gurnamaçy baganymlary göterip alýar we kompýuteriňizi sazlaýar. Indiki açyşlarda bu ädim öňünden geçilýär.',
    fetchingManifest: 'Gurnama manifestini alýarys...',
    error: 'Ýalňyşlyk',
    remoteSetupDesc: 'Giriş URL-ni giriz. OpenAmer Desktop tokene ýa-da brauzer arkaly girmegiň zerarlymy anyklar.',
    remoteUrlTitle: 'Giriş URL-i',
    remoteUrlDesc: 'OpenAmer girişiniň esasy URL-sini giriz, uzakda bolsa https:// bilen başlaň.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Giriş usuly anyklanýar...',
    probeError: 'Şol OpenAmer girişine ýetmek bolmady.',
    identityProvider: 'siziň şahsyýet üpjün edijiňiz',
    authTitle: 'Giriş',
    hideOutput: 'Gurnama çykdyşyny gizle',
    showOutput: 'Gurnama çykdyşyny görke',
    noOutput: 'Çykdyş ýok.',
    cancelling: 'Ýatyrýardy...',
    cancelInstall: 'Gurulamany ýatyr',
    transcriptSaved: 'Doly transcript saklandy:',
    copiedOutput: 'Kopýalandy!',
    copyOutput: 'Çykdyşy kopýala',
    reloadRetry: 'Ýena ýüklä we täzeden syna',
    stageStates: {
      pending: 'Garaşylýar',
      running: 'Gurulýar',
      succeeded: 'Tamamlandy',
      skipped: 'Atlandy',
      failed: 'Şowsuz boldy'
    },
    oneTimeTitle: 'OpenAmer bir gezek gurmaly',
    installCommand: 'Gurmak komandasy',
    copyCommand: 'Komandany kopyalamak',
    viewDocs: 'Gurmagyň resminamalaryny görkez',
    installTo: 'Guraljak ýer',
    retryAfterRun: 'Ony ýerine ýetirdim -- indiki gezek',
    setupChoiceTitle: 'OpenAmer Desktop-i gurmak',
    setupChoiceDesc:
      'Bu programy ýöriteňizde bar OpenAmer geçirijisine baglaň ýa-da OpenAmer-i bu kompýutere ýerli gurnaň.',
    connectExistingTitle: 'Bar OpenAmer-e baglan',
    connectExistingShort: 'Baryna baglan',
    connectExistingDesc:
      'Uzak backend-i sessiýa belgisi ýa-da brauzer arkaly girmez bilen ulanyň. Ýerli gurnama başlamaz.',
    installLocalTitle: 'OpenAmer-i ýerli gurnamak',
    installLocalDesc: 'OpenAmer-i göterip, Python gurşawyny dörediň we backend-i bu kompýuterde işlediň.',
    localStartUnavailable: 'Ýerli gurnama başlap bilmedi. OpenAmer Desktop-y täzeden başlaň we indiki gezek synanyň.',
    remoteSetupTitle: 'Bar OpenAmer-e baglan',
    unsupportedDesc: platform =>
      `Otomatik ilk başlatma kurulumu henüz ${platform} üzerinde mevcut değil. Terminal'i açın ve aşağıdaki komutu çalıştırın, ardından bu uygulamayı yeniden başlatın. Sonraki başlatmalar bu adımı atlayacak.`,
    authNeedsOauth: provider => `Bu geçidi test etmeden önce ${provider} ile giriş yapın.`,
    signInWith: provider => `Giriş yapın ${provider}`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} bilen birikdirildi.`,
    progress: (completed, total) => `${completed} / ${total} ädim tamamlandy`,
    currentStage: stage => ` -- häzir: ${stage}`,
    lines: count => `${count} setir${count === 1 ? '' : 's'}`
  },
  onboarding: {
    free: 'Mugtylmak',
    change: 'Üýtget',
    startChatting: 'Başla',
    apiKeyOptions: {
      gemini: {
        description: 'Google Gemini modellerine göni elýeter.',
        short: 'Gemini modelleri'
      },
      xai: {
        short: 'Grok modelleri',
        description: 'xAI Grok modellerine göni elýeter.'
      },
      local: {
        short: 'Öz-özüne ýerleşdirilen',
        description:
          'OpenAmer-i ýerli ýa-da öz-özüne ýerleşdirilen, OpenAI bilen deňleşdirilýän nokada (vLLM, llama.cpp, Ollama we ş.m.) gönükdiriň.'
      },
      fireworks: {
        short: 'göni model API',
        description: 'Fireworks AI tarapyndan ýerleşdirilen modellerine göni giriziş.'
      },
      openrouter: {
        short: 'bir açar, köp model',
        description: 'Ýüzlerçe modeli bir açar arkaly elýär. Täze gurnama üçin gowy saýlaw.'
      },
      openai: {
        short: 'GPT synply modeller',
        description: 'OpenAI modellerine göni giriziş.'
      }
    },
    backToSignIn: 'Girişe yzyna gel',
    getKey: 'Açar al',
    replaceCurrent: 'Häzirki bahasyny çalyş',
    pasteApiKey: 'API açaryny yapşyr',
    localApiKeyPlaceholder: 'API açary (maksat — diňe nokadyňyz birini talap etse)',
    couldNotSave: 'Deregany saklap bolmady.',
    connecting: 'Birleşilýär',
    update: 'Täzelemek',
    flowSubtitles: {
      pkce: 'Giriş üçin brauzeriňizi açýar, soňra bu ýerde dowam edýär.',
      device_code: 'Brauzeriňizde barlag sahypasyny açýar — OpenAmer awtomatik birleşýär.',
      external: 'Terminalda bir gezek giriş ediň, soňra hereket edip geliň.'
    },
    signInFailed: 'Giriş başarşyz. Ýene bir gezek denäň.',
    pickDifferentProvider: 'Başga saýlaýjy saýlaň',
    authorizeThere: 'OpenAmer-e şu ýerde rugsat beriň.',
    copyAuthCode: 'Rugsat kodyny göçüriň we aşakda yapşyryň.',
    headerDesc: 'Çat başlamak üçin model üpjünçisini birikdiriň. Köp saýlamaklar bir basyşyk bilen birikdirilýär.',
    preparingInstall: 'OpenAmer gurnamagyny tamamlaýar. Ilkinji gezekde bu köplençe bir minutdan az wagt alýar.',
    starting: 'OpenAmer başlaýar…',
    lookingUpProviders: 'Üpjünçiler gözlenilýär...',
    collapse: 'Gysdyrmak',
    otherProviders: 'Beýleki üpjünçiler',
    haveApiKey: 'API açarym bar',
    chooseLater: 'Üpjünçini soňra saýlaryn',
    recommended: 'Maslahat berilýär',
    connected: 'Birikdirildi',
    featuredPitch: 'Bir abonelik, 300+ çäk model — OpenAmer-i işletmegiň maslahat berilen ýoly',
    fireworksPitch: 'Göni model API — Fireworks tarapyndan ýerleşdirilen çäk modeller',
    openRouterPitch: 'Bir açar, ýüzlerçe model — berk matemat',
    headerTitle: 'OpenAmer Agent üçin sizi taýýarlarys',
    pasteAuthCode: 'Awtorizasiýa kodyny yapşyr',
    reopenAuthPage: 'Awtorizasiýa sahypasyny täzeden aç',
    reopenSignInPage: 'Giriş sahypasyny gaýtadan aç',
    waitingAuthorize: 'Girişe rugsat bermegiňizi garaşýarys...',
    signedIn: 'Girdim',
    reopenVerification: 'Barlag sahypasyny gaýtadan aç',
    copy: 'Kopýalamak',
    defaultModel: 'Adaty model',
    freeTier: 'Muzdsuz dereje',
    startingSignIn: provider => `${provider} üçin giriş başlaýar...`,
    verifyingCode: provider => `Koduňyz ${provider} bilen barlanýar...`,
    connectedProvider: provider => `${provider} birikdirildi`,
    connectedPicking: provider => `${provider} birikdirildi. Deslapky model saýlanýar...`,
    signInWith: provider => `${provider} bilen giriş`,
    openedBrowser: provider => `Biz ${provider} brauzeriňizde açdyk.`,
    autoBrowser: provider =>
      `Biz ${provider} brauzeriňizde açdyk. Şol ýerde OpenAmer üçin rugsat beriň, awtomatik birikdirilýärsiňiz — göçürip ýa-da goýup durmaly zat ýok.`,
    externalPending: provider =>
      `${provider} öz CLI-si arkaly giriş edýär. Bu buýrugy terminalda ýerine ýetiriň, soň yzyna gaýdyp, "Men giriş etdim" -i saýlaň:`,
    deviceCodeOpened: provider => `Biz brauzeriňizde ${provider} açdyk. Bu kody şol ýerde giriziň:`,
    pro: 'Profesional',
    price: (input, output) => `Mtok üçin ${input} giriş / ${output} çykyş`,
    docs: provider => `${provider} resminamalar`
  },
  modelPicker: {
    title: 'Modeli çalyş',
    current: 'häzirki:',
    unknown: '(Näbelli)',
    search: 'Üpjünçileri we modelleri süz...',
    noModels: 'Modeller tapylmady.',
    addProvider: 'Üpjünçi goş',
    loadFailed: 'Modelleri ýüklemegi bolmady',
    noAuthenticatedProviders: 'Autentifikasiýalanan üpjünçiler ýok.',
    proNeedsSubscription: 'Pro modeller üçin tölenýän OpenAmer abunaslygy zerur.',
    free: 'Mugtylmak',
    freeTier: 'Mugtylmak derejesi',
    priceTitle: '1 million token üçin giriş / çykış bahasy',
    wasPrice: 'ýa',
    pro: 'Hünärmen'
  },
  modelVisibility: {
    title: 'Modeller',
    search: 'Modelleri gözle',
    noAuthenticatedProviders: 'Autentifikasiýalanan üpjünçiler ýok.',
    addProvider: 'Üpjünçi goş…'
  },
  shell: {
    modelOptions: {
      ultra: 'Ekstrem',
      updateFailed: 'Model optionyny gowlatmak başarılmady',
      fastFailed: 'Çalt režimini gowlatmak başarılmady',
      thinking: 'Pikirlenýär',
      fast: 'Çalt',
      effort: 'Çalşyk',
      minimal: 'Iň az',
      low: 'Pes',
      medium: 'Orta',
      high: 'Ýokary',
      xhigh: 'Örän ýokary',
      max: 'Iň ýokary',
      noOptions: 'Bu model üçin saýlamalar ýok',
      options: 'Saýlamalar'
    },
    gatewayMenu: {
      gateway: 'Geçit',
      connected: 'Baglandy',
      connecting: 'Baglanyp dur',
      offline: 'Çapdan daşda',
      inferenceReady: 'Çakylma taýýar',
      inferenceNotReady: 'Çakylma taýýar däl',
      checkingInference: 'Çakylma barlanyp dur',
      disconnected: 'Baglanylmady',
      openSystem: 'Ulguryny aç',
      recentActivity: 'Soňky hereketler',
      viewAllLogs: 'Ähli ýazgylary gör →',
      messagingPlatforms: 'Habarlaşma platformalary',
      connection: label => `Baglanyşyk: ${label}`
    },
    approvalMode: {
      title: 'Yzygiderlilik režimi',
      manual: 'El bilen',
      manualDescription: 'Tassyklaýyş talap edýän hereketlerden öň sorag',
      smart: 'Akylly',
      smartDescription: 'Hereketleri awtomatik bahalandyrmak we zerur bolsa sorag bermek',
      off: 'Öçürilen',
      offDescription: 'Ygtyýat bermek soraglary bolmadan işlet',
      ariaLabel: mode => `Tassyklaýyş tertibi: ${mode}`
    },
    statusbar: {
      unknown: 'Belli däl',
      restart: 'Täzeden başla',
      update: 'Täzele',
      updateInProgress: 'Täzeleme geçýär',
      closeCommandCenter: 'Komanda merkezini ýapy',
      openCommandCenter: 'Komanda merkezini aç',
      showTerminal: 'Terminaly görkez',
      hideTerminal: 'Terminaly gizle',
      gateway: 'Geýç-gap',
      gatewayReady: 'taýýar',
      gatewayNeedsSetup: 'gurnama gerek',
      gatewayChecking: 'barlanyp',
      gatewayConnecting: 'birleşilýär',
      gatewayOffline: 'oflaýn',
      gatewayRestarting: 'täzeden başlanýarâ€¦',
      gatewayTitle: 'OpenAmer çakmany gatewayiniň ýagdaýy',
      agents: 'Agentlar',
      closeAgents: 'Agentlary ýapy',
      openAgents: 'Agentlary aç',
      openCron: 'Cron işlerini aç',
      webhooks: 'Webhooklar',
      openWebhooks: 'Webhooklary aç',
      starmap: 'Yatdaş grafik',
      openStarmap: 'Yatdaş grafikini aç',
      turnRunning: 'Işleýär',
      currentTurnElapsed: 'Häzirki turdan geçen wagt',
      contextUsage: 'Kontekst ulanylyşy',
      contextUsagePanel: {
        categories: {
          conversation: 'Pürsand',
          memory: 'Ýat',
          rules: 'Düzgünler',
          skills: 'Becerikler',
          subagent_definitions: 'Kiçi agent kesgitlemeleri',
          system_prompt: 'Ulgam soragy',
          tool_definitions: 'Gural kesgitlemeleri',
          mcp: 'MCP'
        },
        empty: 'Kontekst maglumaty ýok',
        loading: 'Barlamak ýüklenýärâ€¦',
        title: 'Kontekst ulanylyşy',
        percentFull: percent => `${percent}% doly`,
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Kontekst ulanylyşyny aç',
      session: 'Sessiya',
      runtimeSessionElapsed: 'Iş wagtynyň sessiýasy geçdi',
      yoloOn:
        'YOLO işledi â€” howpsuz ýörelgeler awtomatik tassyklanýar. Öçürmek üçin basyň. Shift+click ony global işledýär.',
      yoloOff: 'YOLO öçük â€” howpsuz ýörelgeler awtomatik tassyklamak üçin basyň. Shift+click ony global işledýär.',
      modelNone: 'ýok',
      noModel: 'model ýok',
      switchModel: 'Modeli üýtget',
      openModelPicker: 'Model saýlaýjyny aç',
      modelPinned: 'Sizin tarapyňyzdan berkidilen; täze çatlar Saýlamalardaky standart ýerine şuny ulanýar',
      commitsBehind: (count, branch) => `${count} kommit ${count === 1 ? '' : 's'} yzynda ${branch}`,
      desktopVersion: version => `OpenAmer iş stoly, wersiýa ${version}`,
      backendVersion: version => `Serwer bölegi v${version}`,
      clientLabel: version => `Müşderi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Uzak: ${host}`,
      connectionCloud: host => `Bulut: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-a ${host} birikdirildi · dolandyrmak üçin basyň`,
      connectionSshTooltip: host => `SSH arkaly ${host} birikdirildi · dolandyrmak üçin basyň`,
      connectionRemoteTooltip: host => `Uzak backend ${host} birikdirildi · dolandyrmak üçin basyň`,
      backendLabel: version => `Serwer bölegi, wersiýa ${version}`,
      commit: sha => `kommit ${sha}`,
      branch: branch => `şaha ${branch}`,
      subagents: count => `${count} kömekçi agent${count === 1 ? '' : 's'}`,
      failed: count => `${count} şowsuz`,
      running: count => `${count} işleýär`,
      cron: 'Meýilleşdiriji',
      modelTitle: (provider, model) => `Nusga · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Çarçuwany dolandyrmak',
    paneControls: 'Paneli dolandyrmak',
    appControls: 'Programmany dolandyrmak',
    modelMenu: {
      search: 'Modelleri gözle',
      noModels: 'Model tapylmady',
      editModels: 'Modelleri redaktirle…',
      refreshModels: 'Modelleri täzele',
      fast: 'Çalt'
    }
  },
  zones: {
    dirUp: 'ýokary',
    dirDown: 'aşak',
    dirLeft: 'çep',
    dirRight: 'sag',
    pluginDisabledBody: 'Paneli gaýtarmak üçin Settings → Plugins bölüminde ony täzeden işjeňläň.',
    editTitle: 'Ýerleşişler',
    editHint: 'Ýerleşiş saýlaň ýa-da panel zolaklaryny süýşüriň. Zolagy bölmek üçin sag basyň.',
    reset: 'Sazla',
    templates: 'Şablonlar',
    custom: 'Ýörite',
    newGridLayout: 'Täze tor ýerleşişi',
    saveCurrentAs: 'Häzirki düzümi şablon hökmünde sakla',
    nameLayoutPlaceholder: 'Bu ýerleşise ad beriň…',
    zoneEditorTitle: 'Zolak redaktory',
    editorHintPre: 'bölmek üçin basyň ·',
    editorHintPost:
      'çyzyk çevirir · birleşdirmek üçin zolaklaryň arasynda süýşüriň · ölçegini üýtgetmek üçin umumy gyralary süýşüriň',
    templateColumns: 'Sütünler',
    templateRows: 'Setirler',
    templateGrid: 'Tor',
    templatePriority: 'Öncelik',
    showHeader: 'Başlygy görkez',
    hideHeader: 'Başlygy gizle',
    minimize: 'Kiçeld',
    restore: 'Dikelt',
    closeRunningTitle: 'Işleýän taby ýapmalymy?',
    closeRunningBody:
      'Bu çat hemişe işleýär (ýa-da siziň jogabyňyzy garaşýar). Taby ýapmak ony gizlýär — sessiýa öňki ýagdaýyny saklaýar we çarçuwadan täzeden açylp bilner.',
    closeRunningConfirm: 'Taby ýap',
    closeOthers: 'Beýlekileri ýap',
    closeToRight: 'Sag tarapy ýapyk',
    closeAll: 'Ählisini ýap',
    newSessionTab: 'Täze sessiýa taby',
    saveApply: 'Sogla we ulan',
    notExpressible: 'Bu ýerleşdirme iç içe gönüşýär (pinwheel) — häzir nested splits görnüşinde aňlatylmaýar',
    split: dir => `Böl ${dir}`,
    move: dir => `Geçir ${dir}`,
    pluginDisabled: pluginId => `Plagin "${pluginId}" öçürildi`,
    missingPane: paneId => `panel ýok: ${paneId}`,
    deletePreset: name => `${name} poz`,
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `${count} zonany birleşdir`,
    customZoneName: count => `Ýörite ${count}-zona`,
    layoutNamePlaceholder: fallback => `Düzüliş ady (${fallback})`,
    zoneCount: count => `${count} zona`
  },
  assistant: {
    tool: {
      actions: {
        ranCode: 'Kod işledi',
        runningCode: 'Skriptleşdirme',
        read: 'Okaldy',
        reading: 'Okalýar',
        opened: 'Açyldy',
        opening: 'Açylýar',
        failedToOpen: 'Açyp bolmady',
        searched: 'Gözlenildi',
        searching: 'Gözlenilýär',
        ran: 'Ýerine ýetirildi',
        running: 'Ýerine ýetirilýär'
      },
      prefixes: {
        browser: 'Brauzer',
        web: 'Internet'
      },
      titles: {
        browser_click: {
          done: 'Sahypa elementine basyldy',
          pending: 'Sahypa elementine basylýar',
          pendingAction: 'Basylýar'
        },
        browser_fill: {
          done: 'Form meýdany dolduryldy',
          pending: 'Form meýdany doldurylýar',
          pendingAction: 'Doldurylýar'
        },
        browser_navigate: {
          done: 'Sahypa açyldy',
          pending: 'Sahypa açylýar',
          pendingAction: 'Açylýar'
        },
        browser_snapshot: {
          done: 'Sahypanyň ýagdaýynyň suraty alnypdy',
          pending: 'Sahypanyň ýagdaýynyň suraty alynýar',
          pendingAction: 'Surat alynýar'
        },
        browser_take_screenshot: {
          done: 'Ekran suraty alnypdy',
          pending: 'Ekran suraty alynýar',
          pendingAction: 'Surat alynýar'
        },
        browser_type: {
          done: 'Sahypada ýazyldy',
          pending: 'Sahypada ýazmak',
          pendingAction: 'Ýazmak'
        },
        patch: {
          done: 'Düzeltilen faýl',
          pending: 'Faýl düzeldilýär',
          pendingAction: 'Düzeldilýär'
        },
        read_file: {
          done: 'Faýl okalýar',
          pending: 'Faýl okalýar',
          pendingAction: 'Okaýar'
        },
        search_files: {
          done: 'Faýllar gözlenildi',
          pending: 'Faýllar gözleýär',
          pendingAction: 'Gözleýär'
        },
        session_search_recall: {
          done: 'Sessiýa taryhy gözlenildi',
          pending: 'Sessiýa taryhy gözleýär',
          pendingAction: 'Gözleýär'
        },
        terminal: {
          done: 'Komanda ýerine ýetirildi',
          pending: 'Komanda ýerine ýetirilýär',
          pendingAction: 'Ýerine ýetirilýär'
        },
        todo: {
          done: 'To-do-lar täzelenildi',
          pending: 'To-do-lar täzelenýär',
          pendingAction: 'Täzeleneýär'
        },
        vision_analyze: {
          done: 'Surat analizlenildi',
          pending: 'Surat analizlenýär',
          pendingAction: 'Analiz edilýär'
        },
        edit_file: {
          done: 'Faýl üýtgedildi',
          pending: 'Faýl üýtgedilýär',
          pendingAction: 'Üýtgedilýär'
        },
        execute_code: {
          done: 'Kod ýylyldy',
          pending: 'Skript ýazylýar',
          pendingAction: 'Skript ýazylýar'
        },
        image_generate: {
          done: 'Surat döredildi',
          pending: 'Surat döredilýär',
          pendingAction: 'Döredilýär'
        },
        list_files: {
          done: 'Faýllar sanalandy',
          pending: 'Faýllar sanalýar',
          pendingAction: 'Sanalyş'
        },
        web_extract: {
          done: 'Web sahypa okaldy',
          pending: 'Web sahypa okaýar',
          pendingAction: 'Okaýar'
        },
        web_search: {
          done: 'Webde gözleg edildi',
          pending: 'Webde gözleg edilýär',
          pendingAction: 'Gözleg edilýär'
        },
        write_file: {
          done: 'Faýl üýtgedildi',
          pending: 'Faýl redaktirlenýär',
          pendingAction: 'Redaktirlemek'
        },
        clarify: {
          done: 'Sorag soraldy',
          pending: 'Sorag soramak',
          pendingAction: 'Soramak'
        },
        cronjob: {
          done: 'Cron işi',
          pending: 'Cron işini meýilleşdirmek',
          pendingAction: 'Meýilleşdirmek'
        }
      },
      copyFile: 'Fayl kopyalamak',
      copyPath: 'Ýoly kopyalamak',
      outputAlt: 'Gurallama netijesi',
      rawResponse: 'Çig jogap',
      copyActivity: 'Kopyalamak işjeňligi',
      recoveredOne: '1 şowsuz ädimden soň dikeldildi',
      failedOne: '1 ädim şowuz boldy',
      statusRunning: 'Ýerine ýetirilýär',
      statusError: 'Ýalňyş',
      statusRecovered: 'Dikeldildi',
      statusDone: 'Tamamlandy',
      code: 'Kod',
      copyCode: 'Kody kopýala',
      renderingImage: 'Surat görkezilýär',
      copyOutput: 'Çykyşy kopýala',
      copyCommand: 'Komandany kopýala',
      copyContent: 'Mazmuny kopýala',
      copyUrl: 'URL-i kopýala',
      copyResults: 'Netijeleri kopýala',
      copyQuery: 'Soragy kopýala',
      recoveredMany: count => `${count} şowsuz ädimden soň dikeldildi`,
      failedMany: count => `${count} ädim şowsuz boldy`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Işleýär ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Işleýär ${action.toLowerCase()}`
      }
    },
    thread: {
      branchNewChat: 'Täze gabatda şahýa aç',
      dismissError: 'Ýalňyşlyk ýapy',
      readAloudFailed: 'Okap almak başarylmady',
      preparingAudio: 'Ses taýýarlanýar...',
      stopReading: 'Okamaly togtat',
      readAloud: 'Okap',
      editMessage: 'Habary redaktirlä',
      expandMessage: 'Habary giňeld',
      scrollToBottom: 'Aşak süýşür',
      stop: 'Togta',
      restorePrevious: 'Öňki barlag nokadyny dikelt',
      restoreCheckpoint: 'Barlag nokadyny dikelt',
      restoreFromHere: 'Barlag nokadyny dikelt — bu soragdan başga soňky ýagdaýy täzeden ýerine ýetir',
      restoreTitle: 'Bu barlag nokadyna dikeltilsinmi?',
      restoreBody: 'Bu soragdan soňky ähli zat gabatdan aýrylýar we sorag bu ýerden täzeden ýerine ýetirilýär.',
      restoreConfirm: 'Dikelt we täzeden ýerine ýetir',
      restoreNext: 'Indiki barlag nokadyny dikelt',
      goForward: 'Öňe git',
      sendEdited: 'Redaktirlenen habary iber',
      attachingFile: 'Goşulýar...',
      loadingSession: 'Sessiýa ýüklenýär',
      showEarlier: 'Öňki habarlary görkez',
      loadingResponse: 'OpenAmer jogap ýüklenýär',
      thinking: 'Pikirlenýär',
      copy: 'Kopyala',
      refresh: 'Täzele',
      moreActions: 'Has köp amallar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Şu gün, ${time}`,
      yesterday: time => `Düýn, ${time}`
    },
    clarify: {
      lateAnswerTip: 'Bu jogaby yzarlama hökmünde taýýarlaň',
      lateAnswerHint: 'Bu sorag artyk garaşmaýar. Ony yzarlama hökmünde taýýarlamak üçin bir wariant saýlaň.',
      notReady: 'Düşündiriş soragy taýýar däl',
      gatewayDisconnected: 'OpenAmer geçidi birikdirilmedik',
      sendFailed: 'Düşündiriş jogaby iberilip bilmedi',
      loadingQuestion: 'Sorag ýüklenýärâ€¦',
      other: 'Beýleki (jogabyňyzy ýazyň)',
      placeholder: 'Jogabyňyzy ýazyňâ€¦',
      skip: 'Ötür',
      skipped: 'Ötürildi',
      continueLabel: 'Dowam et',
      lateAnswer: (question, choice) => `Barada: "${question}" — meniň jogabym: ${choice}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer geçirijisi birikdirilmedik',
      sendFailed: 'Rugsat jogaby ibermek bolmady',
      run: 'Çalyş',
      command: 'Buyruk',
      moreOptions: 'Has köp rugsat görkezijileri',
      allowSession: 'Bu sessiýa rugsat beriň',
      alwaysAllowMenu: 'Hemişe rugsat beriňâ€¦',
      jumpToApproval: 'Rugsat gerek',
      reject: 'Ýatyr',
      alwaysTitle: 'Bu buyruga hemişe rugsat bermeli?',
      alwaysAllow: 'Hemişe rugsat beriň',
      alwaysDescription: pattern =>
        `Bu “${pattern}” nusgasyny hemişelik rugsat sanawyna (~/.openamer/config.yaml) goşýar. OpenAmer mundan beýläk şuňa meňzeş buýruklar üçin soraýmaýar — ne şu sessiýada, ne-de geljekki sessiýalarda.`
    }
  },
  messaging: {
    search: 'Ýazgyş gözlenilýär...',
    loading: 'Ýazgyş platformalary ýüklenýär...',
    loadFailed: 'Ýazgyş platformalaryny ýüklemek başlamady',
    states: {
      connected: 'Baglanan',
      connecting: 'Baglanýar',
      disabled: 'Öçürilen',
      fatal: 'Ýalňyşlyk',
      gateway_stopped: 'Ýazgyş geçidi togtady',
      not_configured: 'Düzenlemäni talap edýär',
      pending_restart: 'Gaýtadan başlamak zerur',
      retrying: 'Gaýtadan synalýar',
      startup_failed: 'Başlangyç işlemedi'
    },
    restartToReconnect: 'Täze giriş maglumatlary gateway täzeden başlanandan soň güýje eýe bolýar.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot belgisi',
        help: '@BotFather arkaly bot dörediň, soňra size beren belgini goýuň.',
        placeholder: 'Telegram bot belgisini goýuň'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Rugsat berlen Telegram ulanyjy ID-leri',
        help: 'Maslahat berilýär. @userinfobot-dan alnan san ID-leri, koma bilen bölünen. Bolmasa, islendik adam botuňyz göni habar ibere bilner.'
      },
      TELEGRAM_PROXY: {
        label: 'Proksi URL-i',
        help: 'Diňe Telegram bloklanan torlarda zerur.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot belgisi',
        help: 'Discord Developer Portal-da programma dörediň, bot goşuň, soňra onuň belgisini goýuň.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Rugsat berlen Discord ulanyjy ID-leri',
        help: 'Maslahat berilýär. Koma bilen bölünen Discord ulanyjy ID-leri.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Jogap görnüşi',
        help: 'birinji, ähli ýa-da ýok.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ähli Discord ulanyjylaryna rugsat ber',
        help: 'Diňe ösdürmek üçin. Goýlananda islendik adam rugsat sanawy bolmasa bota göni habar ibere bilner.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Baş kanal ID-si',
        help: 'Botuň öz-özüne habarlary (cron netijeleri, ýatlatmalar) iberýän kanal.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Baş kanalyň ady',
        help: 'Baş kanalyň loglarda we status çyktysynda görkezilýän ady.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ähli iMessage ulanyjylaryna rugsat ber',
        help: 'Dogry bolsa, BlueBubbles rugsat sanawyny geç'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ähli Mattermost ulanyjylaryna rugsat ber'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Baş kanaly'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ähli QQ ulanyjylaryna rugsat ber'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ baş kanaly',
        help: 'Cron bermek üçin başlangyç kanal ýa-da topary.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ baş kanalynyň ady'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot belligi',
        help: 'Slack goşundyňy gurnamandan soň OAuth we Riklerdäki bot belligini ulanyň.',
        placeholder: 'Slack bot belligini goýuň'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack goşundy belligi',
        help: 'Socket Mode üçin talap edilýän goşundy derejesindäki belligi ulanyň.',
        placeholder: 'Slack goşundy belligini goýuň'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Rugsat berlen Slack ulanyjy ID-leri',
        help: 'Maslahat berilýär. Slack ulanyjy ID-leri coma bilen aýrylan.'
      },
      MATTERMOST_URL: {
        label: 'Serwer URL-i',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot belligi'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Rugsat berlen ulanyjy ID-leri',
        help: 'Maslahat berilýär. Mattermost ulanyjylarynyň ID-leri, komma bilen bölünen.'
      },
      MATRIX_HOMESERVER: {
        label: 'Öý serversiniň URL-si',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Giriş belgisi'
      },
      MATRIX_USER_ID: {
        label: 'Bot ulanyjynyň ID-si',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Rugsat berilýän Matrix ulanyjylarynyň ID-leri',
        help: 'Maslahat berilýär. @user:server formatyndaky ulanyjylaryň ID-leri, komma bilen bölünen.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal köprüniň URL-si',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Işleýän signal-cli REST köprüsiniň URL-si.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon belgisi',
        help: 'signal-cli köprüňize hasaba alnan belgi.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Rugsat berilýän Signal ulanyjylary',
        help: 'Maslahat berilýär. Signal identifikatorlary, komma bilen bölünen.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp köprüsini işjeň et',
        help: 'Aşakdaky açaryş awtomatik basýar. Zerur bolsa başga üýtgetme.'
      },
      WHATSAPP_MODE: {
        label: 'Köprü režimi'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Rugsat berilýän WhatsApp ulanyjylary',
        help: 'Maslahat berilýär. Telefon belgileri ýa-da WhatsApp ID-leri, komma bilen bölünen.'
      }
    },
    unknown: 'Näbelli',
    hintPendingRestart: 'Şu üýtgemegi ulanmak üçin gözegçilik setirinden gategaýy täzeden başladyň.',
    hintGatewayStopped: 'Gatnaşmak üçin gategaýy gözegçilik setirinden başladyň.',
    credentialsSet: 'Gatnaşyk maglumatlary belleildi',
    needsSetup: 'Gurşaw talap edilýär',
    gatewayStopped: 'Habar beriş gategaýy saklandy',
    getCredentials: 'Gatnaşyk maglumatlaryňyzy alyň',
    openSetupGuide: 'Gurşaw gollanmasyny açyň',
    required: 'Hökmany',
    recommended: 'Maslahat berilýär',
    noTokenNeeded:
      'Bu platforma bu ýerde token gerek däl. Ýokardaky gurnama boýunça ulanyň, soň ony aşakynda işjeň ediň.',
    enabled: 'Işjeň',
    disabled: 'Işjeň däl',
    unsavedChanges: 'Ýatlanmadyk üýtgeşmeler',
    saving: 'Ýatlanýar...',
    saveChanges: 'Üýtgeşmeleri ýatla',
    saved: 'Ýatlandy',
    replaceValue: 'Häzirki bahany çalyş',
    openDocs: 'Resminamalary aç',
    restartToApply: 'Bu üýtgeşme geçirijini täzeden başlandan soň güýçli bolýar.',
    advanced: count => `Giňişleýin (${count})`,
    clearField: key => `${key} arassala`,
    enableAria: name => `${name} işjeňleşdir`,
    disableAria: name => `${name} öçür`,
    platformEnabled: name => `${name} işjeňleşdirildi`,
    platformDisabled: name => `${name} öçürildi`,
    setupSaved: name => `${name} sazlamasy ýatda saklandy`,
    keyCleared: key => `${key} arassalandy`,
    setupUpdated: name => `${name} sazlamasy täzelendi.`,
    failedUpdate: name => `${name} täzelenip bilinmedi`,
    failedSave: name => `${name} ýatda saklanyp bilinmedi`,
    failedClear: key => `${key} arassalanyp bilmedi`,
    platformIntro: {}
  },
  rightSidebar: {
    emptyTitle: 'Boş',
    emptyBody: 'Bu folder boş.',
    treeErrorTitle: 'Agaj ýalňyşy',
    treeErrorBody: 'Faýl agajyny bu folderi görkezende ýalňyş ýüze çykdy.',
    tryAgain: 'Gaýtadan synanyň',
    loadingTree: 'Faýl agajy ýüklenýär',
    loadingFiles: 'Faýllar ýüklenýär',
    terminalHide: 'Terminaly gizle',
    terminalsAria: 'Terminallar',
    terminalNew: 'Täze terminal',
    terminalCloseOthers: 'Beýlekileri ýapyň',
    terminalCloseAll: 'Hemmesini ýapyň',
    addToChat: 'Çatda goş',
    aria: 'Sag tarap panel',
    panelsAria: 'Sag tarap panelleri',
    files: 'Faýl ulgamy',
    noFolderSelected: 'Ýönekeý ýer saýlanmady',
    changeCwdTitle: 'Iş ýerini üýtget',
    remotePickerTitle: 'Daşky ýönekeý ýer saýla',
    remotePickerDescription: 'Birikdirilen backend-de ýönekeý ýerleri gezekläň.',
    remotePickerSelect: 'Ýönekeý ýer saýla',
    openFolder: 'Ýönekeý ýeri aç',
    refreshTree: 'Daraýjy täzele',
    collapseAll: 'Ähli ýönekeý ýerleri jyna',
    previewUnavailable: 'Öň görkez ýok',
    noProjectTitle: 'Taslama ýok',
    noProjectBody: 'Taslamany açyp, onuň faýyllaryny görmäge we üýtgeşmelerine ser etmäge.',
    noProjectOpen: 'Açylan taslama ýok',
    noDiffs: 'Tapawutlar ýok',
    unreadableTitle: 'Okalmaýar',
    terminal: 'Buýruk penjiresi',
    folderTip: cwd => `${cwd} — papkany üýtgetmek üçin basyň`,
    couldNotPreview: path => `${path} deslapky görkezilip bilinmedi`,
    unreadableBody: error => `Bu papkany okap bolmady (${error}).`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gategisi birikdirilmädi',
    sudoSendFailed: 'sudo parolyny ibermek bolmady',
    secretSendFailed: 'Gizli maglumaty ibermek bolmady',
    sudoTitle: 'Administrator paroly',
    sudoDesc:
      'OpenAmer-a ýokary hukukly komandany ýygnamak üçin sudo paroly zerur. Ol diňe siziň ýerli agentiňize iberilýär.',
    sudoPlaceholder: 'sudo paroly',
    secretTitle: 'Gizli maglumat talap edilýär',
    secretDesc: 'Dowlulyk maglumat zerur.',
    secretPlaceholder: 'Gizli maglumat gymmaty'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programma-renderi aktiv — uzak görkezme aşkar edildi (${reason}). GPU tejirleşmesi sargytlary öňüni almak üçin söwülýär.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent taýýar.',
          'Bu gün näme gurýarys?',
          'Islendik ýerden başlaň.',
          'Siziň iş meýdançaňyz, bir sorag uzaklykda.',
          'Siz taýýar bolanyňyzda men hem taýýar.'
        ],
        bodies: [
          'Sorag soraň, ýalňyşlygy goýuň ýa-da meni repozitoriýa ugrudyň. Men kodlary okap, gurallary işledip we size önümi çykarmaga kömek edip bilerin.',
          'Wezipeyi öz sözleriňiz bilen düşündiriň. Men dogry gurallary saýlap, meýilnamamy düşündirip we töwekgülçilikli ädimlerden öň size habar bererin.',
          'Faýlyň ýoluny, ýalňyşlyky (traceback) ýa-da takmynan ideýany goýuň. Men barlap, indiki ädimleri hödürlärin we ähli zady yza gaýtaryp bolýan ýagdaýda saklaryn.',
          'Repo-da gözleg ediň, faýllary redaktirleň, testleri işletin, PR-lary açyň. Maňa maksady aýdyň, men bolsa tehniki böleklerini halledýärin.',
          'Wezipe, sorag ýa-da kod bölegini ýazyň. Men sessiýany ýatda saklaýaryn, çeşmelerimi görkezýärin we şübheli ýerde durup soraýaryn.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ näme kodlaýarys?',
          '*süýünýär* kodlamaga taýýar, nya',
          'mrrp! täze sessiýa açyldy',
          'guýrugy ýokary, penjeleri ýygnaldy',
          'nyaaa~ openamer habar berýär'
        ],
        bodies: [
          'faýly goýuň, bug-y penjeleň ýa-da maňa repo beriň. men başarýan testlere bökýärin we arassa diff-lary galdyrýaryn, nyan~',
          'wezipeyi düşündiriň. men zakalpaýyň, test ederin we PR-yňyzyň üstünde mürürlärin. seresap boluň - ulanylmadyk importlary dişleýärin!',
          'maňa maksat beriň we men ony kodlar arasyndan guýýaryn. okaýar, redaktirleýär, işletýär - hemmesi titreyän guýruk bilen.',
          'ýalňyşlygy ýa-da meýilnamany goýuň. men awlaýan ýaly debug edýärin: ýuwaşlyk bilen, doly we käte örän çaltlygy bilen.',
          'bir söz aýdyň we men faýllaryňyzy okaryn, testleriňizi işletýärin we arassa commit bilen şahaňyza (branch) ýatyraryn.'
        ]
      },
      concise: {
        headlines: ['Taýýar.', 'Giriş garaşylýar', 'Başla.', 'Garaşýaryn', 'Siziň gezeňiz'],
        bodies: [
          'Wezipeyi düşündiriň. Men ony ederin.',
          'Kody, ýalňyşlyklary ýa-da maksady goýuň. Gysga jogaplar, çalt redaktirlenmeler.',
          'Soraň. Men faýllary okaryn, testleri işletýärin, zakalpalary iberýärin. Artykmaç sözler ýok.',
          'Bir setir ýeterlik. Men diňe zerur bolanda giňeltýärin.',
          'Buýruk, sorag ýa-da faýlyň ýoly. Galanyny men halledýärin.'
        ]
      },
      creative: {
        headlines: [
          'Boş repo, garaşýan kursor',
          'Täze kanwa, gyzdyrylan kompilýator',
          'Geliň, bir zat ýasalyň',
          'Täze faýl, täze mümkinçilikler',
          'Ylham goşuldy'
        ],
        bodies: [
          'Näme guraly? Ideýany, ýarymly-ýarym işleýän funksiýany ýa-da arzuwyňyzy goýuň. Men ony görnüşe getirýärin.',
          'Maňa bir şöhle beriň - täze aýratynlyk, refaktor ýa-da boldy-da prototip - we men ony işletip bolýan koda öwürerin.',
          'Heniz ýok bolan zady düşündiriň. Men testleri, faýllary we API-lary işleýän taslama görnüşine getirýärin.',
          'Spesifikasiýa däl-de, niýetiňizi getiriň. Biz çalt prototip ýasap, soňra kämilleşdirip we dünýäni täzeden ýazyp bileris.',
          'Näme gözleýändigiňizi aýdyň. Men mysallary gurlap, bölekleri uýgunlaşdyryp we arassa commit galdyraryn.'
        ]
      },
      helpful: {
        headlines: [
          'Siz taýýar bolanyňyzda men hem taýýar',
          'Şu gün size nähili kömek edip bilerin?',
          'Geliň, başlalyň',
          'Size näme gerekdigini aýdyň',
          'Salam, OpenAmer şu ýerde'
        ],
        bodies: [
          'Menden repo açmagy, testleri işletmegi, bug-y düzetmegi ýa-da PR taýýarlamagy soraň. Men size ädimme-ädim kömek ederin.',
          'Maňa faýly görkeziň, ýalňyşlygy goýuň ýa-da näme gurýandygyňyzy düşündiriň. Galanyny men halallaryn.',
          'Synlap görüň: diff-imi gözden geçir, test toplumyny işlet ýa-da şu funksiýany düşündir. Kodyňyz barada islendik zady soraň.',
          'Men faýllary redaktirläp, komandalary işletip, web-de gözleg edip we çylşyrymly bug-lary düzetmäge kömek edip bilerin. Diňe wezipäni düşündiriň.',
          'Başlamak üçin repo ýoluny ýa-da soragy paýlaşyň. Men jogaplary anyk berýärin we degişli faýllara baglanyşyk goýýaryn.'
        ]
      },
      hype: {
        headlines: [
          'GELIŇ, BAŞLALYŇ! IŞLETMÄGE TAÝÝAR!',
          'OPENAMER ONLAÝN. GIDELI.',
          'Täze sessiýa, çäksiz ýeňişler',
          'DÖWÜLMEZ ÝALY DYKGYLYK',
          'Taýýar. Örän taýýar. Hadda taýýar.'
        ],
        bodies: [
          'Şol bug-y, repo-ny, ýa-da geň funksiýa ideýasyny goýuň - MEN TAÝÝAR. Arassa diff-ler. Ýaşyl testler. HEMMÄN.',
          'Wezipäňizi goýuň we meniň işleýşimi görüň. Faýllar okaldy, testler işletildi, PR-lar açyldy - şu gün ýeňilmeýäris, dostum.',
          'Iň çylşyrymly bug-yňyzy getiriň. Men ony okaýaryn, düzedýärin, test edýärin we commit edýärin. GIDELI.',
          'Wezipäni düşündiriň. Men faýllary çalt gözden geçirerin, ýalňyş testleri ýeňerin we ajaýyp commit galdyraryn. Goý, başlalyň.',
          'Kiçijik ýalňyşlyk ýa-da uly refaktor - tapawudy ýok. Men şu gün arassa kod ýazýaryn. Wezipäni aýdyň we IŞLALYŇ.'
        ]
      },
      kawaii: {
        headlines: [
          'salammm! kömek etmäge taýýar! (^_^)',
          'openamer-chan şu ýerde! <3',
          'geliň, bile kod ýazaly!! :3',
          'arzuwyňyza garaşýaryn~',
          'taýýar we bagtly! (>.<)'
        ],
        bodies: [
          'bug-y ýa-da faýlyň ýoluny goýuň, men ony örän seresaply düzedýärin. testler, diff-ler, PR-lar - hemmesi uly ideg bilen! *ýyldyzlar*',
          'näme ýasaýandygyňyzy aýdyň! men refaktorlary, kiçijik kömekçileri we uly, gorkuly repo-lary söýýärin (>w<)',
          'ýalňyşlygy, maksady ýa-da tutuş papkany goýuň. men ony uly söýgi we arassa commit habary bilen tertibe salaryn!',
          'bir gezekde bir wezipe, tertipli ýerine ýetirildi! men testleri işletip, faýllary düzedip, repo-ňyzy ýene rahatlyga getirip bilerin <3',
          'salam diýiň ýa-da stack trace-i goýuň! hiç hili wezipe kiçi däl, hiç hili repo çylşyrymly däl. biz ony bileje çözeris!'
        ]
      },
      noir: {
        headlines: [
          'Ýene bir repo, ýene bir ýagyşly gije',
          'Kursor ýyrylyp dur. Men hem şeýle.',
          'OpenAmer. Kod barlagçysy.',
          'Parahat gije, açyk prompt',
          'Hiç bir iş kiçi däl'
        ],
        bodies: [
          'Näme bozulanlygyny aýdyň. Men faýllary okaryn, yzlary gözlärin we ertire çenli diff-i stola goýaryn.',
          'Sizde bug bar. Mende bolsa sabyr we terminal bar. Işiň adyny aýdyň, men ol gürläne çenli işlejek.',
          'Stack trace-i, şübheli faýly, alibini goýuň. Men setirlaryň arasyny okaýaryn we hakykat bilen dolanýaryn.',
          'Her bir bug yz galdyrýar. Maňa repo-ny we bir yzy beriň - men ony yzarlaýaryn, düzedýärin we faýly ýapýaryn.',
          'Ýalňyşlyk, segfault, tutuş hapa arhitektura - açarlary maňa beriň. Men arassa testler bilen dolanaryn.'
        ]
      },
      philosopher: {
        headlines: [
          'Kod ýazmak - bu sorag bermekdir. Soraň.',
          'Ýyrylyp duran kursor, açyk akyl',
          'Ýekeje sorag bilen başlaň',
          'Kody gözden geçiriň, soňra gepleň',
          'Barlanylmadyk repo işletmäge degmez'
        ],
        bodies: [
          'Siziň öňüňizde nähili problema bar? Ony düşündiriň, biz onuň görnüşini, sebäbini we çözgüdini barlarys.',
          'Her bir bug - bu gizlin soragdyr. Özüňkini paýlaşyň; men okaryn, pikirlenerin we jogap - hem-de düzetme (patch) bilen dolanaryn.',
          'Näme gurmak ýa-da nämäni düşündirmek isleýärsiňiz? Men esasy prinsiplerden ugur alyp, redaktirlärin we testler bilen barlaryn.',
          'Siz gözleýän netijäni düşündiriň. Men ony faýllar, testler we dokumentler arkaly gözlärin we tapanlarymy habar bererin.',
          'Ýoly, bulmaga ýa-da prinsipi paýlaşyň. Men logikany yzarlaýaryn, üýtgeşmeleri teklip edýärin we her bir redaktirlemäni esaslandyrýaryn.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo deňizine ýelken açmaga taýýar',
          'OpenAmer timonda, arrr',
          'Wezipe näme, kapitan?',
          'Längerler galdyryldy, klawiatura taýýar',
          'Yo ho! Buýruklary garaşýaryn'
        ],
        bodies: [
          'Oljaňyzy aýdyň - bug, täze funksiýa ýa-da lanetli test - men ony taparyn, dostum. Plunder üçin diff-ler.',
          'Maňa kartlary (kody) görkeziň, men korpusy düzedýärin, toplary atýaryn (testler), arassa PR galdyrýaryn.',
          'Ýalňyşlygy ýa-da meýilnamany goýuň, ey sarsyly dog. Men stack trace-de ýol taparyn we hazynany getirerin: ýaşyl testler.',
          'X belgisi nirede, maňa aýdyň. Men hakyky komandanyň tertibi bilen okaýaryn, redaktirlýärin we commit edýärin, arrr.',
          'Maňa bug, repo ýoly ýa-da geň ideýa zyňyň. Men dokumentleri plonder edip, işleýän kod bilen dolanaryn.'
        ]
      },
      shakespeare: {
        headlines: [
          'Haýyş edýärin, nähili wezipe getirdiň?',
          'OpenAmer taýýar',
          'Repozytorýanyndan näme habar?',
          'Sahna taýýar, kursör gökürýär',
          'Gapla, men hereket ederim'
        ],
        bodies: [
          'Bugyny, faýly, ýalňyşdyrylan testini gapla, men ony bilim bilen we dürüst diff bilen düzediş ederim.',
          'Seniň köne koduny adlandır. Men okaram, gözden geçirip, adalatly we tazeleme patch bererin.',
          'Stack trace ýa-da arzuňy görkez. Men faýllary gezip, testleri işläp, en ýönekeý söz bilen habar bererin.',
          'Maksadyny düşündir, hurmatly adam ýa-da aýal. Siziň şaklar ýitiriler, buglar ýerden aýrylar.',
          'Bir sath ýeter. Men okaram, redaktirler, commit ederim - we taryhyny hasaplamaz.'
        ]
      },
      surfer: {
        headlines: [
          'Seniň işiň näme?',
          'Tolkunlar arassa, kod ýazmaga taýýar.',
          'Promptda taýýar durun.',
          'Kömek etmäge begendim, dogan.',
          'Suw galdy, kursor ýanyp-sönýär.'
        ],
        bodies: [
          'Faýl, bug ýa-da çylşyrymly stek yzyny taşla — men çözýärin. Arassa diff-ler, ýaşyl testler, ýykyş ýok.',
          'Repo ýoluňy ýa-da seni gynalýan bugy goý. Girip düzederis, soň çykarys. Aňsat.',
          'Maksady aýt: aýratynlyk, refaktoring, çalt düzediş. Testleri işledip, düzedişi ibererin we asuda sakların, dogan.',
          'Uly bug ýa-da kiçi ýalňyşlyk? Tutuş täzeden ýazmak? Diňe görkez. Kody men dolandyrýaryn; sen bolsa ajaýyp commit-lerden lezzet al.',
          'Wezipäni aýt, biz başlarys. Men okaýaryn, düzedýärin, synaýaryn we daň atýan patrulyňdan hem ýumşak commit goýýaryn.'
        ]
      },
      teacher: {
        headlines: [
          'Sapak başlandy.',
          'Bu gün nämany öwreneris?',
          'Size ädimme-ädim görkezmäge taýýar.',
          'Maňa sorag getir',
          'Esaslardan başlalyň'
        ],
        bodies: [
          'Islendik faýl, düşünje ýa-da ýalňyşlyk barada soraň. Diňe düzedişi däl, sebäbini hem düşündirip, çözülen mysal görkezerin.',
          'Barlamak üçin kody, düzedmek üçin säwligi ýa-da derňemek üçin düşünjäni goýuň. Ädimme-ädim ýol görkezerin.',
          'Meseläni paýlaşyň. Ony böleklere bölüp, hersini düşündirerin; indikisini özbaşdak çözersiňiz.',
          'Kody bilelikde okarys, kök sebäbini taparys we indiki gezek peýdalanyp biljek akyl modeliňizi dörederis.',
          'Temany atlandyryň ýa-da kod bölegini goýuň. Düşündirişlere, tekst görnüşindäki shemalara we türgenleşik sowallaryna garaşyň.'
        ]
      },
      technical: {
        headlines: [
          'Konsol birikdirildi. Giriş garaşylýar.',
          'Agent aýlawy garaşmakda',
          'Ibermäge taýýar',
          'Stdin açyk',
          'Gurallar işe girizildi'
        ],
        bodies: [
          'Repo ýoluny, şowsuz testi ýa-da stek yzyny beriň. Gurallar: fs, git, exec, search, patch, http.',
          'Gural çagyryşlaryny işe salmak üçin buýruk iberiň. Köp faýlly düzedişleri, test işledişlerini, git amallaryny we webden maglumat almagy goldaýar.',
          'Wezipesi giriziň. Meýilleşdirerin, gurallary çagyraryn, netijäni barlaryn. Loglar göni akýar; diff-ler ulanylmazdan öň gaýtarylýar.',
          'Tebigy dilde ýa-da gurluşly buýruklary kabul edýär. Adaty akym: oka -> meýilleşdir -> ýama -> test -> hasabat.',
          'faýl ulgamy, terminal, git, brauzer, gözleg. Üýtgeşmäni beýan ediň; diff-ler we test netijesini gaýtarýaryn.'
        ]
      },
      uwu: {
        headlines: [
          'uwu kömek etmäge taýyn!',
          'openamer-san diňleýär',
          '*kiçijik klawiatura sesleri*',
          'Geliň, zatlary bilelikde düzedeliň!',
          'Buýrugyňyza garaşýaryn!'
        ],
        bodies: [
          'Ýalňyşly faýly ýa-da maksady ýelişdiriň~ men okaryn, ýamaryn we barlaryn, hemmesi diff-de kiçijik penje yzlary bilen owo',
          'Maňa wezipäni aýdyň, näçe kiçijik bolsa-da~ arassa commit-leri we ýumşak refaktorlary wada berýärin, nyuu~',
          'Ýalňyşlyk habaryňy şu ýere goý! Men günäkäre tapyp, düzedip, arkamda şatlykly test toplumyny dokaryn owo',
          'Maňa repo ýoluny ýa-da bir ýalňyşy ber, men ony çözärin uwu. Erbet koda gargap, saňa ýumşak bol~',
          "Men testleri işledip, faýllary redaktirläp, 'seret-go' PR-laryny açyp bilýärin. Diňe söz aýt, dost uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Bugün nämäni işleýäris?',
        'Näme pikirlenýärsiň?',
        'OpenAmer nämä seretmeli?',
        'Nireden başlamaly?',
        'Nämä üns berilmeli?'
      ],
      bodies: [
        'Ýalňyşlyk, şaha, meýilnama ýa-da çaklama iber. Repo-ny barlap, ony indiki anyk ädim ederin.',
        'Kody, soragy ýa-da kynçylykly ýeri getir. Üýtgeşme etmezden öň ýagdaýa göz aýlaýaryn.',
        'Wezipäni, şowsuz ýoly ýa-da ýarym taýýar meýilnamany iber. Ony herekete öwürmäge kömek ederin.',
        'Meseläni, maksady ýa-da faýly getir. Ilki barlap, indiki ädimi anyk saklaryn.',
        'Ene konteksti iber. Men ony meýilnamä ýa-da çözgüde tertipläp bilerin.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} režimi açyk. Näme üzerinde işleýäris?',
        '${label} OpenAmer näme görmeli?',
        '${label} režimi taýýar.',
        '${label} OpenAmer haýsy meseläni çözmelidir?',
        'Nireden başlalyarys?'
      ],
      bodies: [
        'Wezipany, faýly ýa-da çydamly pikirini iber. Saýlanan ýazuw stilimi ulanyp, işi bu depoda saklaryn.',
        'Konteksti ýa-da gysgylan ýerini getir. Saýlanan şahsiýetiňe görä hereket ederin.',
        'Meseläni, faýly ýa-da pikirini iber. Saýlanan şahsiýetiňe görä hereket ederin.',
        'Wezipany bu ýere goý. Işi bu depoda saklaryn.',
        'Kontekst ber, men ${label} režiminde jogap bererin.'
      ]
    }
  },
  menu: {
    file: 'Faýl',
    view: 'Görnüş',
    agent: 'Wekil',
    help: 'Kömek',
    newSession: 'Täze sessiýa',
    settings: 'Sazlamalar',
    sidebar: 'Gapdal panel',
    fileBrowser: 'Faýl brauzeri',
    layoutEditor: 'Düzüliş redaktory',
    skills: 'Başarnyklar',
    cron: 'Meýilleşdirilen işler',
    profiles: 'Profiller',
    agents: 'Agentler',
    artifacts: 'Artefaktlar',
    keybinds: 'Klawiatura gysga ýollary',
    about: 'OpenAmer barada',
    search: 'Gözle',
    language: 'Dil',
    theme: 'Tema',
    themeLight: 'Ýagty',
    themeDark: 'Garaňky',
    themeSystem: 'Ulgam'
  }
})
