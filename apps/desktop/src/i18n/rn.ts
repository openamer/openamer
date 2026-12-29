import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// rn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const rn = defineLocale({
  common: {
    error: 'Ikosa',
    expand: 'Yubura',
    failed: 'Byabaye',
    formatJson: 'Imurenge JSON',
    free: 'Ubuntu',
    loading: 'Biratanganya…',
    notSet: 'Ntariho',
    refresh: 'Oza',
    retry: 'Omesa kugerageza',
    send: 'Ohereza',
    set: 'Shirikisha',
    skip: 'Eba',
    on: 'Ku',
    apply: 'Shyiramo',
    back: 'Subira',
    save: 'Bika',
    saving: 'Bika…',
    cancel: 'Hagarika',
    change: 'Hindura',
    choose: 'Hitamo',
    clear: 'Sukura',
    close: 'Funga',
    collapse: 'Funganya',
    confirm: 'Kemeza',
    connect: 'Huza',
    connecting: 'Kuzuza',
    continue: 'Komeza',
    copied: 'Byakijyanye',
    copy: 'Koporora',
    copyFailed: "Koporora nk'ntoki",
    delete: 'Soma',
    docs: 'Inyandiko',
    done: 'Imaze',
    remove: 'Kuraho',
    replace: 'Subiriza',
    run: 'Tangiza',
    update: 'Vugurura',
    tryHint: term => `Gerageza “${term}”`,
    off: 'Birazimye'
  },
  fileMenu: {
    revealFinder: 'Shereka muri Finder',
    revealExplorer: 'Shereka muri File Explorer',
    revealFileManager: 'Fungura idosiye irimwo',
    revealInSidebar: "Erekana mu rutonde rw'adosiye",
    copyPath: 'Koporora inzira',
    copyRelativePath: "Koporora inzira y'igereranyo",
    rename: 'Hindura izina…',
    delete: 'Siba',
    renameTitle: 'Hindura izina',
    renameLabel: 'Izina rishasha',
    deleteTitle: name => `Siba ${name}?`,
    deleteBody: "Kizojugunywa mu kabi k'ivyasibwe — ushobora kukigarura uhereye aho.",
    pathCopied: 'Inzira yakoporowe'
  },
  keybinds: {
    set: 'Gucenga',
    categories: {
      composer: 'Uwandishi',
      profiles: "Imy'iduniro",
      session: 'Isura',
      navigation: 'Uburyo',
      view: 'Igaragaza'
    },
    actions: {
      'keybinds.openPanel': 'Fungura imfuganyo za teclado',
      'nav.commandPalette': "Fungura uruhande rw'ibikorwa",
      'nav.commandCenter': "Fungura ikiganda cy'ibikorwa",
      'nav.settings': 'Fungura igenzura',
      'nav.profiles': "Fungura imy'iduniro",
      'nav.skills': 'Fungura ubumenyi',
      'nav.messaging': 'Fungura ubutumwa',
      'nav.artifacts': 'Fungura ibikoresho',
      'nav.cron': 'Fungura akazi gateganyijwe',
      'nav.agents': 'Fungura abakora',
      'session.new': 'Isura nshya',
      'session.newTab': "Ifishi nshya y'isura",
      'session.newWindow': 'Idirisho nshya',
      'session.next': 'Isura ikurikira',
      'view.showTerminal': 'Hindura terminali',
      'view.newTerminal': 'Terminali nshya',
      'view.nextTerminal': 'Terminali ukurikira',
      'view.prevTerminal': 'Terminali yabaye',
      'view.closeTerminal': 'Funga terminali',
      'view.terminalSelection': "Ohereza igiselectisho c'ihanduku k'umwanditse",
      'view.closeTab': 'Funga ipaji',
      'view.reopenTab': 'Ongera ipaji rifunguye',
      'view.flipPanes': "Hindura imboko z'urubavu",
      'appearance.toggleMode': 'Hindura urumuri / umwijima',
      'profile.default': "Hindura k'imfumbe isanzwe",
      'profile.switch.1': "Hindura k'imfumbe 1",
      'profile.switch.2': "Hindura k'imfumbe 2",
      'profile.switch.3': "Hindura k'imfumbe 3",
      'profile.switch.4': "Hindura k'imfumbe 4",
      'profile.switch.5': "Hindura k'imfumbe 5",
      'profile.switch.6': "Hindura k'imfumbe 6",
      'profile.switch.7': "Hindura k'imfumbe 7",
      'profile.switch.8': "Hindura k'imfumbe 8",
      'profile.switch.9': "Hindura k'imfumbe 9",
      'composer.help': 'Mbuyoburwa ho',
      'composer.history': 'Sengura popover / historie',
      'composer.cancel': 'Funga popover · hakanira run',
      'session.prev': 'Ikiringo giheruka',
      'session.slot.1': 'Ja ku kiringo ca vuba ca 1',
      'session.slot.2': 'Ja ku kiringo ca vuba ca 2',
      'session.slot.3': 'Ja ku kiringo ca vuba ca 3',
      'session.slot.4': 'Ja ku kiringo ca vuba ca 4',
      'session.slot.5': 'Ja ku kiringo ca vuba ca 5',
      'session.slot.6': 'Ja ku kiringo ca vuba ca 6',
      'session.slot.7': 'Ja ku kiganiro giheruka ca 7',
      'session.slot.8': 'Ja ku kiganiro giheruka ca 8',
      'session.slot.9': 'Ja ku kiganiro giheruka ca 9',
      'session.focusSearch': 'Rondera ibiganiro',
      'session.togglePin': 'Shirako / kurako akamenyetso ku kiganiro urimwo',
      'workspace.newWorktree': "Igiti c'akazi gishasha",
      'composer.focus': 'Shira intumbero ahandikirwa',
      'composer.modelPicker': 'Ugurura ahatorerwa imodeli',
      'composer.voice': "Tanguza / hagarika ikiganiro c'ijwi",
      'view.toggleSidebar': "Erekana / nyegeza umurongo wo ku ruhande w'ibiganiro",
      'view.toggleRightSidebar': "Erekana / nyegeza mucukumbuzi y'amadosiye",
      'view.toggleReview': 'Erekana / nyegeza igice co gusuzuma',
      'view.showFiles': "Erekana umucukumbuzi w'amadosiye",
      'profile.switch.10': 'Ja ku mwirondoro wa 10',
      'profile.switch.11': 'Ja ku mwirondoro wa 11',
      'profile.switch.12': 'Ja ku mwirondoro wa 12',
      'profile.switch.13': 'Ja ku mwirondoro wa 13',
      'profile.switch.14': 'Ja ku mwirondoro wa 14',
      'profile.switch.15': 'Ja ku mwirondoro wa 15',
      'profile.switch.16': 'Ja ku mwirondoro wa 16',
      'profile.switch.17': 'Ja ku mwirondoro wa 17',
      'profile.switch.18': 'Ja ku mwirondoro wa 18',
      'profile.next': 'Umwirondoro ukurikira',
      'profile.prev': 'Umwirondoro wabanje',
      'profile.toggleAll': 'Erekana canke uhishe imyirondoro yose',
      'profile.create': 'Rema umwirondoro',
      'composer.send': 'Rungika ubutumwa',
      'composer.newline': 'Shiramwo umurongo mushasha',
      'composer.steer': 'Yobora igikorwa kiriko kirakorwa',
      'composer.queue': 'Shira ubutumwa ku murongo wo kurindira',
      'composer.sendQueued': 'Rungika ubutumwa bukurikira ku murongo',
      'composer.mention': 'Vuga amadosiye, ububiko na URLs',
      'composer.slash': "Urutonde rw'amabwirizwa atangurwa na /"
    },
    title: 'Impfunyapfunyo za mwandikisho',
    subtitle: open => `Kanda impfunyapfunyo kugira uhindure imfunguruzo zayo · ${open} isubira gufungura aka kabaho.`,
    search: 'Rondera impfunyapfunyo…',
    rebind: 'Subira uhuze',
    reset: 'Subiza ku vyari bisanzwe',
    resetAll: 'Subiza vyose',
    pressKey: 'Kanda buto…',
    conflictWith: label => `Ihujwe kandi na “${label}”`
  },
  language: {
    label: 'Ururimi',
    description: "Hitamo ururimi rw'interface ya desktop.",
    saving: 'Kubyika ururimi…',
    saveError: 'Kubyika ururimi ntibwakwire',
    switchTo: 'Hindura ururimi',
    searchPlaceholder: 'Shakisha ururimi…',
    noResults: 'Nta ururimi rwabashize'
  },
  settings: {
    closeSettings: 'Funga ibyiporobwe',
    exportConfig: 'Soza konfigarasiyo',
    importConfig: 'Injiza konfigarasiyo',
    resetToDefaults: 'Subiriza ku byibisanzwe',
    resetConfirm: 'Subiriza ibibikiro byose ku byibisanzwe bya `OpenAmer`?',
    exportFailed: 'Kusoza ntibwakwire',
    resetFailed: 'Kusubiriza ntibwakwire',
    nav: {
      providers: 'Abatanga',
      providerAccounts: 'Imirongo',
      providerApiKeys: 'Imfungururo za API',
      providerCustomEndpoints: 'Aho guhurira hateguwe ku giti cawe',
      gateway: 'Irembo',
      apiKeys: "Ibikoresho n'imfunguruzo",
      keybinds: 'Amahinanzira ya klavye',
      keysTools: 'Ibikoresho',
      keysSettings: 'Amatunganyo',
      mcp: 'MCP',
      archivedChats: 'Ibiyago vyabitswe',
      about: 'Ivyerekeye',
      billing: 'Kwishura',
      notifications: 'Imenyesho',
      plugins: 'Inyongerabushobozi',
      groups: {
        chat: "Ikiganiro n'ibisubizo",
        connect: "Uruhushya n'impfunguruzo",
        behavior: 'Imyitwarire',
        surface: 'Uburyo bwo gukoresha',
        system: 'Sisitemu'
      },
      appearanceViews: {
        display: 'Kwerekana',
        language: 'Ururimi',
        pet: 'Umugenzi',
        theme: 'Insanganyamatsiko'
      },
      modelViews: {
        main: 'Modeli nyamukuru',
        fallback: "Modeli z'ingoboka",
        auxiliary: "Modeli z'inyongera",
        subagents: "Abakozi b'inyongera",
        moa: "Uruvange rw'Abakozi"
      }
    },
    appearance: {
      pet: {
        intro:
          "Adopta maskot y'petdex ishusho igezweho igendera hejuru ya OpenAmer igakora ibintu OpenAmer ikora — ikiruka n'ibikoresho bikora, ikurira ku by'akabarangwa, ikababuka mu makosa.",
        restartHint:
          "Inyaboko zikenewe kugira ngo azunguruke — porogaramu iratangira mbere y'iki giciro kongerwa. Funga OpenAmer uyongere, hanyuma ugaruke hano.",
        on: 'Ku',
        off: 'Kumyika',
        scaleTitle: 'Inganye',
        scaleDesc: 'Baduza maskot igendera. Ibikora ahantu hose bityeerere.',
        roamTitle: 'Zunguruka',
        roamDesc: 'Reka inyaboko igenduruka mu idirisho nayo igere ikimara.',
        chooseTitle: 'Hitamo inyaboko',
        chooseDesc: 'Guhitamo kimwe bukubika (niba ari bwako) kandi bukaba ibikora.',
        searchPlaceholder: 'Rondera inyaboko…',
        unreachable: "Ntitubonye ishabura y'inyaboko petdex. Reba interineti kandi ufungure iyi ipaji.",
        installedTag: 'Byabitswe',
        generatedTag: 'Byakorawe',
        deleteBody: 'Ubu busiba inyaboko bwa burakari — ntishobora gukyongerwa.',
        deleteConfirm: 'Siba',
        renameTitle: "Haba indimbi y'inyaboko",
        renamePlaceholder: "Baza indimbi y'inyaboko",
        renameSave: 'Bika',
        noneAvailable: 'Nta inyaboko ziriboneke ubu kuzinkuramo.',
        title: 'Inyamaswa',
        noMatch: query => `Nta nyamaswa ihuye na "${query}".`,
        countCapped: (cap, total) => `Kugaragaza ${cap} kuri ${total} — andika kugira ugabanye.`,
        count: n => `${n} dukoko${n === 1 ? '' : 's'}.`,
        uninstall: name => `Kurya ${name}`,
        delete: name => `Siba ${name}`,
        deleteTitle: name => `Siba ${name}?`,
        rename: name => `Hindura izina rya ${name}`,
        exportPet: name => `Sohora ${name}`,
        adoptFailed: slug => `Ntiyashoboye kwakira ${slug}`,
        uninstallFailed: slug => `Ntiyashoboye kurya ${slug}`,
        renameFailed: slug => `Ntiyashoboye guhindura izina rya ${slug}`,
        exportFailed: slug => `Ntiyashoboye gusohora ${slug}`,
        turnOnFailed: 'Ntiyashoboye gushira inyamaswa.',
        turnOffFailed: 'Ntiyashoboye gukuraho inyamaswa.'
      },
      title: 'Imbonerahamwe',
      intro:
        "Ibi ni ivyishirwa vy'imbonerahamwe kuri desktop gusa. Mode igenga itara; theme igenga amabara n'ishusho y'aho bavugana.",
      colorMode: "Uburyo bw'Ibara",
      colorModeDesc: 'Hitamo uburyo bumwe canke ureke OpenAmer ikurikire uburyo bwa system yawe.',
      toolViewTitle: 'Kugaragaza Tool Call',
      toolViewDesc: "Product ihisha ibintu vyose; Technical yerekana ivyo yashize n'ivyo yashize imbere.",
      uiScaleTitle: 'Ingano ya UI',
      uiScaleDesc: (percent: number) =>
        `Yongera canke ugabanye ingano y'inyandiko n'ibintu vyose muri app. Cmd/Ctrl hamwe na +, - na 0 na yo ikora. Ubu: ${percent}%.`,
      translucencyTitle: "Kureba inyuma kw'idirishanya",
      translucencyDesc: "Reba desktop yawe inyuma y'idirishanya ryose. macOS na Windows gusa.",
      backdropTitle: "Inyuma y'ikiganiro",
      backdropDesc: "Ishusho y'igishushanyo ifise inyuma y'ikiganiro.",
      embedsTitle: 'Ibyambikwa mu Rugero',
      embedsDesc:
        "Imbonerahamwe z'inyuma ziva ku mabati y'abandi (YouTube, X, …). Ask yerekana ahantu h'akarorero kugeza uhemereye; Always izishira imbere ako kanya; Off isiga links zisanzwe.",
      embedsAsk: 'Baza',
      embedsAlways: 'Byose',
      embedsOff: 'Gushiraho',
      embedsReset: (count: number) => `Subiza ${count} vyemewe ${count === 1 ? 'service' : 'services'}`,
      product: 'Urukurazwa',
      productDesc: 'Ibikorwa vya tool mu buryo bworoshe kandi bugufise.',
      technical: 'Tekinis',
      technicalDesc: "Sheranira ibintu vyose vy'ambi n'ibindi bisobanuro birambuye.",
      themeTitle: 'Iteme',
      themeDesc: 'Amabara ya desktop gusa. Uburyo bwahiritse burashirwa hejuru.',
      themeProfileNote: profile => `Byabitswe kuri profile ya ${profile} — profile yose ifise theme yayo.`,
      installTitle: 'Shira iva muri VS Code',
      installDesc:
        'Sura extension id ya Marketplace (urugero: dracula-theme.theme-dracula) kugira utureke ihindure ibara ryayo mu buryo bwa desktop.',
      installPlaceholder: 'uwutangaje.akaranga',
      installButton: 'Shiraho',
      installing: 'Kurashira…',
      installError: 'Ntiyashoboye gushira iyo theme.',
      installed: name => `Yashizwe “${name}”.`,
      removeTheme: 'Kurya theme',
      importedBadge: 'Byakuye hanze',
      themeDescriptions: {
        cyberpunk: "Igreeni nyamwe ihondo ry'umuhondo — ikirangantego ry'umatrixi",
        ember: "Umuhondo w'akare n'umub bronzi — ishusho y'ubwami",
        midnight: "Ubururu-violet n'ibintu bisanzwe",
        mono: 'Umuhondo — gusa kandi bifit umugenge',
        openamer: "Ibareera n'ibintu by'ubururu bw'OpenAmer",
        'openamer-2026': "Ibarafu z'umuhondo uhukwanye, ibintu birabukeye, umuhandisi w'ibuye — ibisanzwe bya 2026",
        slate: "Ibarafu y'umuhondo w'ubururu buke — isura y'abahinduzi ifitakaye",
        'openamer-2027':
          "Ubuso bw'impapuro zishizwe, umukara w'ibishashara, ikimenyetso kimwe c'ubururu — urugero rwa 2027"
      },
      themeSearchPlaceholder: 'Shakisha imirongo yawe cyangwa indangururamajwi ya VS Code…',
      themeMarketplaceTag: 'Kuri indangururamajwi ya VS Code'
    },
    config: {
      none: 'Nta',
      noneParen: '(nta)',
      builtinOnly: 'Gitsindayo gusa',
      notSet: 'Nta bishyikirizwe',
      commaSeparated: 'Imibare igaragara kwa koma',
      loading: 'Gupakurikirana ibigezo bya OpenAmer...',
      emptyTitle: 'Nta byashyikirizwaho',
      emptyDesc: 'Uyu ndangiro ntugabanyamo ibicuruzo bishobora guhindurwa.',
      failedLoad: 'Ibikuruzo ntibizabereka',
      autosaveFailed: 'Kwikura byikora ntibikunze',
      imported: 'Ibigezo byakiriwe',
      invalidJson: "JSON y'ibigezo ntafite imiterere",
      keepAwakeTitle: 'Rinda kompyuta ishushe',
      keepAwakeDesc:
        'Banzira iyi mashine imbere no kugaramira ngo igihe kinini cyangwa ijoro rikomeze. Uburahwe bushobora gucika.'
    },
    credentials: {
      pasteKey: 'Shyiramo umugeni',
      optional: 'Byishobora gukaba',
      enterValueFirst: 'Injiza agaragaza mbere.',
      couldNotSave: 'Ntitashobora kukunda wetekano.',
      remove: 'Kurremove',
      getKey: 'Bona umugeni',
      pasteLabelKey: label => `Sasha key ya ${label}`,
      saving: 'Kurinda'
    },
    gateway: {
      signOut: 'Sohoka',
      authTitle: 'Uyangilizo',
      authSignedInPassword:
        "Uyu gaterway ikoresha izina ry'ukuryereza n'ijambobanga. Uri mukigera wangilijwe; isesengura ry'ikigera rishyushyira ku giho.",
      authSignedInOauth:
        "Uyu gaterway ikoresha OAuth. Uri mukigera wangilijwe; isesengura ry'ikigera rishyushyira ku giho.",
      authNeedsPassword:
        "Uyu gaterway ikoresha izina ry'ukuryereza n'ijambobanga. Injira kugira n'uko uyu porogaramu y'ibiro byemerwe.",
      tokenTitle: "Ikimenyetso cy'ikigera",
      tokenDesc:
        "Ikimenyetso cy'ikigera gikoreshwa ku dashboard kugira n'ubwo no kwinjira kuri REST no WebSocket. Reka ibusa kugira n'uko ukomeze ukoresha ikimenyetso cyabitswe.",
      savedToken: 'Kubikijwa',
      pasteSessionToken: "Shyiramo ikimenyetso cy'ikigera",
      testRemote: 'Oza gaterway yo kure',
      saveForRestart: "Bika kugira n'uko uzongera uhinduke",
      saveAndReconnect: 'Bika uhinduke na guhuza',
      diagnostics: 'Ibyo kugenzura',
      diagnosticsDesc: "Show `desktop.log` mu mudugudu w'andandiko — byakora iyo gaterway ntatangira.",
      openLogs: 'Fungura inyandiko',
      incompleteTitle: 'Gaterway yo kure ntumere',
      incompleteSignIn: 'Injira URL yo kure wemeze kuyihindurira gaterway yo kure.',
      incompleteToken: "Injira URL yo kure n'ikimenyetso cy'ikigera mbere yo kujyayo kuri gaterway yo kure.",
      incompleteSignInTest: 'Injira URL yo kure wemeze wangilijwe mbere yo kwoza.',
      incompleteTokenTest: "Injira URL yo kure n'ikimenyetso cy'ikigera mbere yo kwoza.",
      enterUrlFirst: 'Shinjira URL ya kureyo mbere.',
      restartingTitle: 'Uhuungano hw’ikigateway kiratangurira',
      savedTitle: 'Amahitamo y’ikigateway yabitsi',
      restartingMessage:
        'OpenAmer Desktop uzakwigera uhuungano ukoresheje amahitamo yabitsi — ishell igahora funguranye.',
      savedMessage: 'Byabitsi kugira ngo kongera gutangurira.',
      reachableTitle: 'Ikigateway cya kureyo kirashoboka',
      signedOutTitle: 'Wafunguranye',
      signedOutMessage: 'Umurongo w’ikigateway cya kureyo woherejwe.',
      failedLoad: 'Amahitamo y’ikigateway ntashobora kukurikizwa',
      signInFailed: 'Kwinjira ntibyabise',
      signOutFailed: 'Kufunga ntibyabise',
      testFailed: 'Ikigateway cya kureyo ntikabise kugerageza',
      applyFailed: 'Ntitashobora gukoresha amahitamo y’ikigateway',
      saveFailed: 'Ntitashobora kubika amahitamo y’ikigateway',
      sshTitle: 'Huza kuri SSH',
      sshDesc:
        'OpenAmer igenzurwa kuri kureyo kuri SSH hanyuma yoherejwa kuri porogaramu hano — nta giho gukubita cyangwa guhagarara. Bisaba ko SSH ikoresha imfungu y’umugenzu washobora kugera ku mashini.',
      sshTrustHint:
        'Imfikiduro y’umushakiro yereyezwe mbere yereyezwa na gupindikwa; ibintu byose binyuzeho ihinduka ntibemerwa.',
      sshHostTitle: 'Umushakiro',
      sshHostDesc: 'user@host, cyangwa izina ly’umushakiro litari muri `~/.ssh/config`.',
      sshHostPick: 'Hitamo umushakiro…',
      sshHostPickTitle: 'Umukiri',
      sshHostPickDesc: "Umutumwa w'umukiri ukuruta kuri ~/.ssh/config, cyangwa Byabigisanyo kugira n'uwibikora.",
      sshHostCustom: "Byabigisanyo (wibikora n'igikonyi)…",
      sshUserTitle: 'Umukoresha',
      sshUserDesc: "Buto = ~/.ssh/config cyangwa umukoresha wawe w'ubu.",
      sshUserPlaceholder: 'ava kuri ~/.ssh/config',
      sshPortTitle: 'Umuhanda',
      sshPortDesc: 'Buto = 22 cyangwa umuhanda wa ~/.ssh/config.',
      sshKeyTitle: "Idosi y'igenzura",
      sshKeyDesc: "Inzira y'umugabwe. Buto = ssh-agent cyangwa ~/.ssh/config.",
      sshOpenAmerPathTitle: 'Inzira ya OpenAmer (ntabwo ari ngombwa)',
      sshOpenAmerPathDesc: 'Inzira yuzuye kuri openamer. Buto = shakisha ubwa.',
      sshOpenAmerPathPlaceholder: 'Shakisha ubwa',
      sshTestConnection: 'Gerageza SSH',
      sshConnect: 'Uhuse',
      sshButtonsHint: 'Kubika kuzakubikira ku mwije ukurikira. Uhuse kuzakomeza kuvuga nonge.',
      sshIncompleteHost: 'Ingiza umukiri wa SSH mbere yo kuhuse.',
      sshErrUnreachable: "Ntitababaje kugera ku mukiri. Reba umukiri, umuhanda n'umukinternet wowe.",
      sshErrAuth:
        "Ubutumisho bwa SSH ntibwabaye. Shyiramo igabwe ryawe muri ssh-agent (ssh-add) cyangwa usange IdentityFile muri ~/.ssh/config — OpenAmer ikoresha ssh nk'uko atabari gukandukanya.",
      sshErrHostKey:
        "Urugaragaza rw'umukiri rwahindutse since ukahuye. Reba ko byitezemo, hanyuma runte ssh-keygen -R <host> wongere uhu se.",
      loading: 'Kurinda ibigenzo vya gateway...',
      unavailableTitle: 'Ibigenzo vya gateway ntibishika',
      unavailableDesc: "Ikiraro c'IPC cya desktop ntikirerekana ibigenzo vya gateway.",
      title: 'Ishyirahamwe rya Gateway',
      envOverride: "Ihindurwa ry'ibidukikije",
      intro:
        'OpenAmer Desktop itangura gateway yayo yo hano mu buryo bwa default. Koresha gateway yo kure iyo ushaka ko iki gashapo giyobora OpenAmer backend isanzwe ikora ku mashini yindi canke inyuma ya proxy yizewe. Hitamo profile hano hepfo kugira ihabwe host yayo yo kure.',
      appliesTo: 'Birashikirizwa kuri',
      allProfiles: 'Profile zose',
      defaultConnection: 'Ishyirahamwe rya default kuri buri profile itagira override yayo bwite.',
      profileConnection: profile =>
        `Ishyirahamwe rikoreshwa gusa iyo “${profile}” ariyo profile ikora. Hitamo Use default gateway kugira usubize override.`,
      envOverrideTitle: "Imivugurure y'ibidukikije (Environment variables) irayobora iki gikorwa cya desktop.",
      envOverrideDesc:
        'Kurya OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN kugira ukoreshe ibigenzo birindirwe hano hepfo.',
      modeTitle: "Uburyo bw'ishyirahamwe",
      localTitle: 'Gateway yo hano',
      localDesc:
        "Tangura OpenAmer backend y'ibanga kuri localhost. Ibi ni byo default kandi bikora n'iyo internet itariyo.",
      inheritTitle: 'Koresha gateway ya default',
      inheritDesc: "Kurya override y'iyi profile ukoreshe ishyirahamwe rya default.",
      remoteTitle: 'Gateway yo kure',
      remoteDesc: 'Huza iki gashapo na OpenAmer backend yo kure.',
      remoteAuthHint:
        "Gateway zishyizwe hanze zikoresha OAuth canke izina n'ijambo ry'ibanga; izishyizwe n'umukoresha zishobora gukoresha session token.",
      cloudTitle: 'OpenAmer mu bicu',
      cloudDesc: 'Yinjire rimwe muri OpenAmer Cloud uhitemo agent mu muryango wawe — nta URL ugomba gusasha.',
      cloudSignInTitle: 'OpenAmer mu bicu',
      cloudSignIn: 'Yinjire muri OpenAmer Cloud',
      cloudSignedIn: 'Winjiriye muri OpenAmer Cloud',
      cloudNeedsSignIn: 'Yinjire muri OpenAmer Cloud kugira usuzume agent ziri mu muryango wawe.',
      cloudSignedInDesc: 'Winjiriye. Hitamo agent hano hepfo; session yivugurura mu buryo bwikora.',
      cloudAgentsTitle: 'Agent zawe',
      cloudOrgPickerTitle: 'Hitamo umuryango',
      cloudOrgSelect: 'Hitamo',
      cloudOrgChange: 'Hindura org',
      cloudOrgRole: role => `Urwego: ${role}`,
      cloudLoadingAgents: 'Kurinda agent zawe…',
      cloudNoAgents: {
        before: 'Nta agent zasumbuwe kuri uyu muryango. Kora imwe muri ',
        linkText: 'urubuga rwa OpenAmer',
        after: ', hanyuma ube urasubiza.'
      },
      cloudRefresh: 'Subiza',
      cloudConnect: 'Huza',
      cloudConnecting: 'Kurinda guhuza…',
      cloudDiscoverFailed: 'Ntitwashoboye kurinda agent zawe za OpenAmer Cloud',
      cloudConnectFailed: 'Ntitwashoboye guhuza na iyo agent',
      cloudSignInFailed: 'Kwiyandikisha muri OpenAmer Cloud byanze',
      cloudSignedOutTitle: 'Wasohotse muri OpenAmer Cloud',
      cloudSignedOutMessage: 'Icyiciro cya OpenAmer Cloud cyasibwe',
      cloudConnectedTitle: 'Byarushijeho',
      cloudConnectedPill: 'Byarushijeho',
      cloudConnectedTo: name => `Byarushijeho kuri ${name}.`,
      cloudAgentProvisioning: 'Gutanga…',
      cloudStatusLabel: status => `Imimerere: ${status}`,
      remoteUrlTitle: "URL y'ahandi",
      remoteUrlDesc:
        "URL y'ibanze ya backend y'ahandi. Ibisobanuro by'inyandiko birashobora gushyigikirwa, urugero /openamer.",
      probing: 'Reba uburyo iyi gateway yemeza…',
      probeError: 'Ntibashoboye kugera kuri iyi gateway. Reba URL — uburyo bwo kwemeza buzagaragara iyo yagarutse.',
      signedIn: 'Wiyandikishije',
      signIn: 'Injira',
      signInWith: provider => `Injira ukoresheje ${provider}`,
      authNeedsOauth: provider =>
        `Iyi gateway ikoresha OAuth. Injira ukoresheje ${provider} kugira ngo wemere iyi porogaramu ya desktop.`,
      existingToken: value => `Token irimo ${value}`,
      connectedTo: (baseUrl, version) => `Byihuza na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Ishobora kugerwaho: ${host} (${platform}) — OpenAmer yabonetse`,
      sshErrNotInstalled:
        "OpenAmer ntiyashyizweho kuri host y'ahandi. Shyiraho aho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) cyangwa shyiraho inzira ya OpenAmer.",
      sshErrPlatform:
        "Platform y'ahandi itashyigikiwe. OpenAmer Desktop SSH mode ishyigikira Linux, macOS, na Windows host y'ahandi.",
      sshErrTimeout: 'Ihuza rya SSH ryatangiye igihe. Host ishobora kuba itabasha kugerwaho cyangwa irahagaze.',
      sshErrUpdateRequired: "Ongeraho OpenAmer kuri host y'ahandi mbere yo kwihuza na Desktop SSH.",
      sshErrUnknown: 'Ihuza rya SSH ryanze.'
    },
    mcp: {
      catalogEmpty: 'Nta bimwandikize bya katalogi.',
      catalogInstalled: 'Byahishe',
      catalogEnabled: 'Byatandukanye',
      catalogNeedsInstall: 'Igomba kubakwa',
      catalogInstall: 'Shyira',
      catalogInstalling: 'Gushyira...',
      catalogEnvRequired: 'Uzuza ibisabwa mbusa wishyire.',
      statusConnecting: 'Guhuza…',
      statusNeedsAuth: 'Igomba kwishyira',
      statusError: 'Ikitaganzwa',
      statusOff: 'Kimye',
      allServers: 'Serveri zose',
      authenticatedTitle: 'Wamushyizwanye',
      waitingForBrowser: 'Bugaragaza indanguriro…',
      authenticate: 'Wishyira',
      unsavedConnect: 'Ntibyabitsi — Save mcp.json kugira ngo huza.',
      noOutput: 'Nta bisohoka kuri ubu.',
      loading: 'Gukora MCP servers…',
      failedLoad: 'MCP config ntizashoboye kwinjizwa',
      nameRequiredTitle: 'Izina rikeneye',
      nameRequiredMessage: 'Tanga iyi MCP server urufunguzo rwa config.',
      objectRequired: 'Config ya server igomba kuba JSON object',
      invalidJson: 'JSON ya MCP itariyo',
      saveFailed: 'Kubika byanze',
      removeFailed: 'Gukuraho byanze',
      gatewayUnavailableTitle: 'Gateway itaboneka',
      gatewayUnavailableMessage: 'Subira kwihuza gateway mbere yo kongera MCP.',
      reloadedTitle: 'Ibikoresho bya MCP byongerewe',
      reloadedMessage: "Ishusho nshya y'igikoresho ikurikira imirimo mishya.",
      reloadFailed: 'MCP kongera byanze',
      savedTitle: 'MCP server yanditswe',
      savedMessage: name => `${name} ikoreshwa nyuma yo kongera gupakira MCP.`,
      newServer: 'Server nshya',
      reload: 'Kongera MCP',
      reloading: 'Kongera…',
      emptyTitle: 'Nta MCP servers',
      emptyDesc: 'Ongeraho server ya stdio cyangwa HTTP kugira ngo ugaragaze ibikoresho bya MCP.',
      disabled: 'ntabwo',
      editServer: 'Hindura server',
      name: 'Izina',
      serverJson: 'JSON ya Seva',
      remove: 'Kuraho',
      saveServer: 'Kubika server',
      test: 'Gerageza ihuza',
      testing: 'Gukora…',
      testOk: count => `Byarushijeho — ${count} igikoresho${count === 1 ? '' : 's'} bihari`,
      testFailed: 'Ihuza ryanze',
      enableServer: name => `Koresha ${name}`,
      disableServer: name => `Kureka ${name}`,
      serverEnabled: name => `${name} yashizweho — bikoreshwa ku biganiro bishasha.`,
      serverDisabled: name => `${name} yazimijwe — bikoreshwa ku biganiro bishasha.`,
      toggleFailed: name => `Byanze guhindura ${name}`,
      tabServers: 'Seva',
      tabCatalog: 'Katalogi',
      catalogLoading: 'Burebura igitabo cya MCP...',
      catalogLoadFailed: 'Igikapu cya MCP ntashoboye kwibuka',
      catalogInstallStarted: name => `Gushyira ${name}... bigira akamaro ku mirimo mishya iyo birangiye.`,
      catalogInstallFailed: name => `Ntashoboye gushyira ${name}`,
      catalogEnvPrompt: name => `${name} isaba ibimenyetso by'ubwemererwa.`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} irakora`,
      authenticatedMessage: (server, count) => `${server}: ibikoresho ${count}`,
      enableTool: tool => `Kongerera ${tool}`,
      disableTool: tool => `Kugabanya ${tool}`
    },
    model: {
      loading: 'Biratanganyiriza ibisobanuro bya modeli...',
      appliesDesc:
        "Bikora kuri mitu miri kuze. Shyira modeli mu ihitamo rya modeli ry'ubwanditandukaniro kugira ngo uhindure iganiro kiractive.",
      provider: 'Urutangano',
      model: 'Ihinguranya',
      applying: 'Gukora...',
      defaultsLabel: 'Ibikoresho',
      reasoning: 'Ubutumwa',
      reasoningOff: 'Byatagundu',
      defaultsFailed: "Kunze kugirana guhitamo ibikoresho by'ihinguranya",
      auxiliaryTitle: "Modeli z'abafasha",
      resetAllToMain: "Sohereza byose k'ihinguranya nyamukuru",
      auxiliaryDesc:
        "Ibiro bigafasha birakora k'ihinguranya nyamukuru by default. Shyiramo ihinguranya yihariye ku kazi ko kurikora ibyo ukurikora.",
      setToMain: "Shyiramo k'ihinguranya nyamukuru",
      change: 'Hindura',
      autoUseMain: 'Gusa · ukoreshe ihinguranya nyamukuru',
      providerDefault: "(ibikoresho by'umusanzwe)",
      fallbackAdd: "Ongera modeli y'ubuzimumizi",
      fallbackEmpty: "Nta modeli y'ubuzimumizi — ihinguranya ibikoresho ikoreshwa hatagari ifunze.",
      notInCatalog: "ntiburi mu list ya modeli y'uyu musanzwe — ibisho byishobora gukoreshwa modeli y'ubuzimumizi.",
      tasks: {
        vision: {
          label: 'Igaragaza',
          hint: "isesengura ry'ishusho"
        },
        web_extract: {
          label: "Guroba k'urubuga",
          hint: 'Ishyimyitsamano ya paji'
        },
        compression: {
          label: 'Gukompressa',
          hint: 'Kufunganya ibikoresho'
        },
        skills_hub: {
          label: "Ubutumwa bw'ubumenyereza",
          hint: 'Kureka ubumenyereza'
        },
        approval: {
          label: 'Kwemera',
          hint: 'Kweregera kwa ubwisenge'
        },
        mcp: {
          hint: "Iyerekezo ry'ibikoresho bya MCP",
          label: 'MCP'
        },
        title_generation: {
          label: 'Kubyara amatitulo',
          hint: "Amatitulo y'ibiganiro"
        },
        curator: {
          label: 'Umurinzi',
          hint: "Kugenzura ikoreshwa ry'ubumenyereza"
        }
      },
      moaDesc:
        "Itegura intumbero z'amajwi abizwa n'izina zigaragara nk'imodoka muri provider ya Mixture of Agents. Ibyunzi ni imodoka ikora — ikora igice cyose cy'ijyambere ry'ibikoresho, na igiciro kinini cy'ikoresho gishyikirizwa provider yayo.",
      staleAux: (count, names, provider) =>
        `${count} umukoro w'inyongera${count === 1 ? '' : 's'} (${names}) uracyakorera kuri ${provider}, atari modeli yawe nyamukuru.`,
      otherProviders: 'abandi ba provider',
      setDefault: "Shyiramo nk'akagenzwe",
      addPreset: 'Ongero intumbero',
      addReference: "Ongero imodoka y'icyerekana",
      aggregator: 'Ibyunzi'
    },
    providers: {
      disconnectInTerminal: 'Kurambukanya (gukuruza ikiragiziga gukubana muri terminali)',
      removedTitle: 'Konti yashobonywe',
      noProviderKeys: "Nta mafungo ya API y'uduwangwa ahari.",
      searchKeys: 'Rondera uduwangwa…',
      noKeysMatch: "Nta uwuwangwa wemerewe n'igero cyawe.",
      localEndpoint: {
        title: "Iherehe ry'aho hafi / ry'akagene",
        description:
          "Erega OpenAmer kuri iherehe ryose rye OpenAI-akarangaranye (Zyphra, vLLM, llama.cpp, Ollama, n'ibindi)."
      },
      loading: 'Biratangira uduwangwa...',
      connectAccount: 'Huza konti',
      haveApiKey: 'Waba ufite ikigani cya API?',
      intro:
        "Injira hifurikano h'umunyereza — nta kigani cya API kugira ukakoporora. OpenAmer itangaza injira muri k navigateur kuri wowe, hano mu porogaramu.",
      connected: 'Ihuza',
      collapse: 'Funga',
      connectAnother: "Huza mugenga w'undi",
      otherProviders: 'Abundi bitangiye',
      disconnect: 'Kuhuza',
      removeConfirm: provider => `Gukuraho ${provider}?`,
      removeExternalGeneric: provider => `${provider} icungerwa na CLI yayo — yikureyo.`,
      removeKeyManaged: provider => `${provider} itunganywa biciye ku rufunguzo rwa API. Yikure mu Mafunguriro ya API.`,
      removeTerminalConfirm: (provider, command) =>
        `Gukuraho ${provider}? Ibi bikora "${command}" mu isanduku yo kwandika ngo bisukure uburenganzira.`,
      removeTerminalRunning: provider => `Gukora ${provider} gukuraho mu isanduku yo kwandika…`,
      removedMessage: provider => `${provider} yakuweho.`,
      failedRemove: provider => `Ntashoboye gukuraho ${provider}`
    },
    sessions: {
      loading: "Biratangira inama z'umukoro z'akare…",
      archivedTitle: "Inama z'umukoro z'akare",
      archivedIntro:
        "Ibiganiro by'akare birahishe mu mpande y'ibiri ariko birimwo ubutumwa bwabyo bwose. Ctrl/⌘-click ikiganiro mu mpande y'ibiri kugira n'ubisunike.",
      emptyArchivedTitle: 'Nta byasunikiwe',
      emptyArchivedDesc: "Sunika ikiganiro kugira n'ubihishe hano.",
      unarchive: 'Sukura ikiganiro',
      deletePermanently: 'Sibura buri ibirakare',
      restored: 'Byasubijwe',
      autoArchiveTitle: 'Wibura automatiki ibiganiro bike',
      autoArchiveDesc:
        "Wibura automatiki ibiganiro usunzikaje igihe. Ibiganiro bifunguwe ntibikwi, kandi nta icyo siburwa — ibiganiro by'akare gusa bishyira hano.",
      autoArchiveDaysLabel: "Sunika nyuma y'iminsi",
      autoArchiveDaysUnit: 'iminsi usunzikaje',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Gusiba burundu "${title}"? Ibi ntibishobora gusubirwaho.`,
      autoArchiveFailed: 'Ntashoboye kuvugurura auto-archive',
      defaultDirTitle: "Icyerekezo cy'umushinga gisanzwe",
      defaultDirDesc:
        "Imirimo mishya itangira muri iyi dosiye utabayeho ukahitamo indi. Ureke itariho ngo ukoreshe dosiye yawe y'aho uri.",
      defaultDirUpdated:
        "Icyerekezo cy'umushinga gisanzwe cyahinduwe — tangira ikiganiro gishya (Ctrl/⌘+N) ngo gikore.",
      defaultsTo: label => `Bikoresha ${label}.`,
      change: 'Hindura',
      choose: 'Hitamo',
      clear: 'Sukura',
      notSet: 'Ntibashyizweho',
      failedLoad: "Ntashoboye kwibuka imirimo y'ibitswe",
      unarchiveFailed: 'Kwibuka ntibashoboye',
      deleteFailed: 'Gusiba ntibashoboye',
      updateDirFailed: 'Ntashoboye kuvugurura icyerekezo gisanzwe',
      clearDirFailed: 'Ntashoboye gusukura icyerekezo gisanzwe'
    },
    toolsets: {
      webCapabilityUnset: 'Ntitara',
      webUseForSearch: 'Koresha ku bushakashatsi',
      webUseForExtract: 'Koresha ku gukurikirana',
      webUsedForSearch: "Backend y'ubushakashatsi",
      webUsedForExtract: "Backend y'gukurikirana",
      loadingModels: "Ikaratiro y'imodeli biratangira…",
      modelSectionTitle: 'Imodeli',
      modelInUse: 'Ikoreshwa',
      modelDefault: 'Umusanzwe',
      modelInactiveHint: 'Hitamo backend iyi mbere yo guhindura imodeli yayo.',
      modelSelectedTitle: 'Imodeli yahitamo',
      terminalBackend: {
        sectionTitle: "Backend y'ugukora",
        loading: "Turagurira backends z'ugukora…",
        failedLoad: 'Ntibishoboka kurutura backends za terminal',
        ready: 'Byibereye',
        needsSetup: 'Bifasira igisengezo',
        unavailable: 'Hataboneka',
        inUse: 'Ikoreshwa',
        selectedTitle: 'Backend yahitamo',
        needsSetupHint:
          'Ushobora guhitamo backend iyi ubu — amabcommands azakunda gukora nta backend igisengezo kiruzwe.',
        selectedMessage: backend =>
          `Amabwiriza ya terebine ubu anyura muri ${backend}. Akoreshwa ku biganiro bishasha.`,
        failedSelect: backend => `Kunaniwe guhitamwo ${backend}`
      },
      loadingConfig: 'Burebura imiterere',
      savedTitle: 'Uburenganzira bwabitswe',
      savedMessage: key => `${key} yavuguruwe.`,
      removedTitle: 'Uburenganzira bwakuweho',
      removedMessage: key => `${key} yakuweho.`,
      failedSave: key => `Ntashoboye kubika ${key}`,
      failedRemove: key => `Ntashoboye gukuraho ${key}`,
      failedReveal: key => `Ntashoboye kugaragaza ${key}`,
      removeConfirm: key => `Gukuraho ${key} muri .env?`,
      set: 'Byashyizweho',
      notSet: 'Ntibashyizweho',
      selectedTitle: 'Umukozi watoranyijwe',
      selectedMessage: provider => `${provider} ubu irakora.`,
      failedSelect: provider => `Ntashoboye guhitamo ${provider}`,
      failedLoad: "Imiterere y'igikoresho ntishoboye kwibuka",
      noProviderOptions:
        "Iyi seti y'igikoresho nta mahitamo y'umukozi ifite — uyongerere akamaro kandi ikora n'uburyo bwawe bugezweho.",
      noProviders: "Nta bakozi baboneka kuri iyi seti y'igikoresho ubu.",
      ready: 'Yiteguye',
      needsSignIn: 'Bukeneye kwinjira',
      needsSetup: 'Bukeneye gushyiraho',
      openamerIncluded: 'Birimo mu kwiyandikisha kwa OpenAmer — injira kuri OpenAmer Portal ngo ubone.',
      openamerAuthNeededTitle: 'Injira kuri OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} yabitswe ariko ntizokoreshwa kugeza winjiye kuri OpenAmer Portal.`,
      openamerAuthSignIn: 'Injira',
      openamerAuthDoneTitle: 'OpenAmer Portal yahuye',
      openamerAuthDoneMessage: "Ibikoresho byawe by'ubwoko bwa subscription biri mu bikorwa ubu.",
      openamerAuthFailed: 'Kwiyandikisha kuri OpenAmer Portal ntibyakomeje',
      noApiKeyRequired: 'Ntibisaba urufunguzo rwa API.',
      postSetupHint: step =>
        `Iyi backend ikenera gushyirwaho rimwe gusa (${step}). Ikora kuri iyi mashini — ishobora gufata iminota mike.`,
      postSetupInstalledHint: 'Byashyizweho. Ongera ushyireho gusa niba hari ikibazo.',
      postSetupRun: 'Shyiraho',
      postSetupRerun: 'Ongera ushyireho',
      postSetupInstalled: 'Byashyizweho',
      postSetupRunning: 'Gushyira…',
      postSetupStarting: 'Gutangira…',
      postSetupCompleteTitle: 'Gushyiraho birangiye',
      postSetupCompleteMessage: step => `${step} yashizweho.`,
      postSetupErrorTitle: "Gushyiraho birangiye n'ibibazo",
      postSetupErrorMessage: step => `Reba logi ya ${step}.`,
      postSetupFailed: step => `Ntashoboye gukora ${step} gushyiraho`,
      webSearchActive: backend => `Shakisha: ${backend}`,
      webExtractActive: backend => `Gusohora: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ubu ikora web ${capability}.`,
      failedSelectCapability: provider => `Ntashoboye gushyiraho ${provider}`,
      modelCount: count => `${count} modeli ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ikoreshwa ku biganiro bishasha.`,
      failedSelectModel: model => `Ntashoboye guhitamo ${model}`
    },
    plugins: {
      title: 'Inyongerabushobozi zo ku biro',
      blurb:
        "Inyongerabushobozi z'imboneko zishirwa muri iyi porogarama — zizanana na yo, canke zigashirwa mu bubiko bwa desktop-plugins (harimwo izo OpenAmer yandika). Kuzimya inyongerabushobozi bica biyikura muri porogarama igikora, kandi iguma yazimye n'inyuma yo gusubira gutanguza.",
      count: n => `${n} zashizwemwo`,
      openFolder: "Ugurura ububiko bw'inyongera",
      rescan: 'Subira gusuzuma',
      reveal: "Erekana mu mucungerezi w'amadosiye",
      enable: 'Koresha',
      disable: 'Hagarika',
      failed: 'vyanse',
      empty: 'Nta nyongera zo kuri mudasobwa zirashirwamwo.',
      kinds: {
        bundled: 'yazanywe na porogarama',
        disk: 'kuri disiki',
        runtime: 'igihe co gukora'
      },
      manage: 'Gucunga plugins za agent'
    },
    notifications: {
      title: 'Amamenyesha',
      intro:
        "Amamenyesha ya mudasobwa, atandukanye n'ubutumwa bugaragara akanya gato muri porogarama. Akora kuri iki gikoresho gusa — mudasobwa yose igumana amatunganyo yayo.",
      enableAll: 'Koresha imenyesha',
      enableAllDesc: 'Akabuto nyamukuru. Kazimye kugira uhagarike imenyesha ryose riri aha hepfo.',
      focusedHint: "Imenyesha ry'irangira riza gusa iyo OpenAmer ikorera inyuma.",
      kinds: {
        approval: {
          label: 'Kwemeza birakenewe',
          description: 'Itegeko ririndiriye ko uryemeza canke uryanka.'
        },
        input: {
          label: 'Hari ivyo ukwiye kwinjiza',
          description: 'OpenAmer yabajije ikibazo canke ikeneye ijambobanga canke ibanga.'
        },
        turnDone: {
          label: 'Inyishu irateguye',
          description: 'Igikorwa carangiye OpenAmer ikorera inyuma.'
        },
        turnError: {
          label: 'Igikorwa cananiwe',
          description: 'Igikorwa carangiye habaye ikosa.'
        },
        backgroundDone: {
          label: 'Igikorwa co mu nyuma carangiye',
          description: "Itegeko ryo ku murongo w'amabwirizwa ryakorera mu nyuma ryarangiye."
        },
        credits: {
          label: "Imburizi z'inguzanyo",
          description: 'Gukoresha inguzanyo birahagarikwa canke bigasubizwaho.'
        }
      },
      test: 'Rungika imenyesha ryo kugerageza',
      testTitle: 'OpenAmer',
      testBody: 'Imenyesha rirakora.',
      testSent:
        "Igerageza ryarungitswe. Nimba ata kigaragara, suzuma uruhusha rw'imenyesha muri OS n'uburyo bwo kwitwararika/ntumpungabanye.",
      testUnsupported: 'Ubu buryo ntibushigikira imenyesha rya sisitemu.',
      completionSoundTitle: 'Ijwi ryo kurangiza',
      completionSoundDesc: 'Rivuga iyo umukozi arangije igikorwa ciwe. Hitamwo ijwi ryateguwe uryumvirize hano.',
      completionSoundPreview: 'Umviriza'
    },
    sections: {
      model: 'Icitegererezo',
      chat: 'Ikiganiro',
      appearance: 'Imigaragarire',
      workspace: 'Ahakorerwa',
      safety: 'Umutekano',
      memory: "Ububiko n'ibijanye n'ikiganiro",
      voice: 'Ijwi',
      advanced: 'Ivyisumbuye'
    },
    searchPlaceholder: {
      about: 'Ivyerekeye OpenAmer yo kuri mudasobwa',
      config: 'Rondera amatunganyo...',
      gateway: "Kwihuza n'irembo...",
      keys: 'Rondera imfunguruzo za API...',
      mcp: 'Rondera amasereva ya MCP...',
      sessions: 'Shaka sessions zishize...'
    },
    modeOptions: {
      light: {
        label: 'Kanyamuneza',
        description: 'Imbonerahamwe iteye iteka'
      },
      dark: {
        label: 'Kanyamurema',
        description: "Imbonerahamwe itari n'itara"
      },
      system: {
        label: 'Sisitemu',
        description: 'Kurikira imbonerahamwe ya OS'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer kuri mudasobwa',
      version: value => `Verisiyo ${value}`,
      versionUnavailable: 'Version ntiyashika',
      updates: 'Ivyavuguruwe',
      checkNow: 'Reba ubu',
      checking: 'Kurareba…',
      seeWhatsNew: 'Reba ivyawe',
      updateNow: 'Update ubu',
      releaseNotes: "Amakuru y'update",
      onLatest: 'Uri kuri version ya nyuma.',
      installing: 'Update irashirwa ubu.',
      cantUpdate: 'Ubu bwinshi ntibushobora kwivugurura bwo mu gashapo.',
      cantReach: "Ntitwashoboye gushika ku iserivisi y'ivugururwa.",
      tapCheck: 'Kanda "Check now" kugira urasuzume ivugururwa.',
      updateReady: count => `Ivugururwa nshasha ryageze (${count} ihindurwa${count === 1 ? '' : 's'} zirimo).`,
      lastChecked: age => `Irasuzumwe rwa nyuma ${age}`,
      justNowSuffix: ' · ubu none',
      automaticUpdates: "Ivugururwa ry'ivyo kwikora",
      automaticUpdatesDesc: 'OpenAmer isuzuma ivugururwa mu buryo bwikora mu nyuma ikakubwira iyo ryageze.',
      branchCommit: (branch, commit) => `Ishami ${branch} · Ivugururwa ${commit}`,
      never: 'nta buzobe',
      justNow: 'ubu none',
      minAgo: count => `hashize iminota ${count}`,
      hoursAgo: count => `hashize amasaha ${count}`,
      daysAgo: count => `hashize imisi ${count}`
    },
    envActions: {
      actionsFor: label => `Ibikorwa vya ${label}`,
      credentialActions: "Ibikorwa vy'ibimenyetso",
      manageInKeys: 'Gucunga mu API Keys',
      docs: 'Imyandiko',
      hideValue: 'Hisha agaciro',
      revealValue: 'Yerekana agaciro',
      replace: 'Simbura',
      set: 'Shira',
      clear: 'Soka'
    },
    keys: {
      loading: "Gukora API keys n'ibyangombwa…",
      failedLoad: 'API keys ntizashoboye kwinjizwa',
      empty: 'Nta kintu cyashyizweho muri iyi kategoriye.'
    },
    customEndpoints: {
      title: 'Aho guhuza wihariye',
      delete: 'Siba aho guhuza',
      emptyTitle: 'Nta ho guhuza wihariye',
      emptyDesc: 'Ongeraho hepfo aho guhuza guhuye na OpenAI.',
      providerId: "ID y'utanga serivisi",
      endpointUrl: "URL y'aho guhuza",
      defaultModel: 'Modeli isanzwe',
      apiKey: 'Urufunguzo rwa API',
      useForNewChats: 'Koresha mu biganiro bishasha',
      discover: 'Menya amamodeli',
      newEndpoint: 'Aho guhuza hashasha'
    },
    computerUse: {
      checking: 'Kuraba uko Computer Use ihagaze…',
      installHint: 'Shira cua-driver backend hepfo kugira ngo iyobore iyi mudasobwa.',
      screenRecording: 'Gufata amashusho kuri ecran',
      driverHealth: 'Uko driver imeze',
      ready: 'Computer Use yiteguye. Saba umufasha gufata porogaramu no gukanda hose.'
    },
    uninstall: {
      dangerZone: 'Ahantu h’akaga',
      confirm: 'Emeza gukuraho',
      action: 'Kuraho OpenAmer',
      guiTitle: 'Kuraho Chat GUI gusa',
      guiDesc: 'Kuraho iyi porogaramu ya desktop. Umufasha wa OpenAmer, ibigenamiterere vyawe, n’ibiganiro biraguma.',
      guiConsequence: 'Chat GUI ya desktop (iyi porogaramu n’amakuru yayo)',
      liteTitle: 'Kuraho GUI + umufasha, ugumane amakuru yanje',
      liteDesc:
        'Kuraho porogaramu n’umufasha wa OpenAmer, ariko ugumane ibigenamiterere, ibiganiro, n’amabanga kugira ngo uyishireho ukundi.',
      liteConsequence: 'Chat GUI n’umufasha wa OpenAmer (ibigenamiterere, ibiganiro, n’amabanga biragumaho)',
      fullTitle: 'Kuraho vyose',
      fullDesc:
        'Kuraho porogaramu, umufasha, n’amakuru yose y’ukoresha - ibigenamiterere, ibiganiro, imirimo yategekanijwe, amabanga, n’ivyanditswe.',
      fullConsequence:
        'VYOSE - Chat GUI, umufasha wa OpenAmer, n’ibigenamiterere vyawe vyose, ibiganiro, amabanga, n’ivyanditswe'
    },
    billingUi: {
      threshold: 'Urugero',
      thresholdAria: 'Urugero rwo kwuzuza mu buryo bwikora',
      reloadTo: 'Subiza kuri',
      reloadToAria: 'Ingano yo gusubiza kuri mu kwuzuza mu buryo bwikora',
      turnOffQuestion: 'Kuzimya kwuzuza mu buryo bwikora?',
      turnOff: 'Zimya',
      disable: 'Guhindika',
      openVerification: "Fungura urupapuro rw'ugenzura",
      dismiss: 'Funga',
      waiting: "Turararira umushinga w'ugenzura…",
      verifyToContinue: 'Genzura kugirira ukomeza',
      openPortal: 'Fungura urubuga',
      currentPlan: "Urutegereza rw'ubugenge",
      scheduled: 'Iryariwe',
      downgrade: 'Gabanya',
      backToBilling: 'Subira ku kwishyura',
      plans: 'Ubugenge',
      noPlans: 'Nta bugenge buhabika guhindurwa ubuhera.',
      tryAgain: 'Ongera ugerageze'
    },
    memoryProvider: {
      loadFailed: error => `Igenamiterere ry'utanga uburyo bwo kwibuka ntirashoboye gupakurwa: ${error}`,
      retry: 'Ongera ugerageze',
      loading: "Ibyumetero by'umuhanda w'ububiko birakira...",
      settingsTitle: label => `Igenamiterere rya ${label}`,
      pillSet: label => `${label} yashyizweho`,
      pillUnset: label => `${label} ntiyashyizweho`,
      fullConfig: 'Igenzura ryose…'
    }
  },
  skills: {
    toolsetsRefreshFailed: 'Ibikoresho ntibishobora gusubirwa.',
    skillEnabled: 'Ubumwe bwarahumye',
    skillDisabled: 'Ubumwe bwarahumwe',
    toolsetEnabled: 'Ikigoresho kyahumye',
    toolsetDisabled: 'Ikigoresho kyahumwe',
    sortMostUsed: 'Byakoreshwa cyane',
    sortMostUsedDesc: '↓ Byakoreshwa cyane',
    sortLeastUsedAsc: '↑ Byakoreshwa gake',
    enableAll: 'Shyira byose mu murongo',
    disableAll: 'Kurura byose mu murongo',
    disableUnused: 'Kurura ibintu bitakoreshwa mu murongo',
    bulkNoChange: 'Nta gihinduriko.',
    provenance: {
      agent: 'Byamenyerewe',
      bundled: 'Byakubiyemo',
      hub: 'Umusangano'
    },
    changesApplyNewSessions: 'Ihinduriko rikora kuri sessi nshya.',
    skillUpdated: 'Ubumwe bwarahindurwa',
    edit: 'Hindura',
    archive: 'Kuranganya',
    skillArchivedTitle: 'Ubumenyakamata bwa kuarchivizwa',
    skillArchivedMessage: 'Bushobozishwa huyo bwakubisha openamer curator restore.',
    hub: {
      searchPlaceholder: "Shakisha hub y'ubumenyakamata",
      search: 'Shakisha',
      searching: 'Gurashakisha...',
      connectingHubs: "Guhuza na hub z'ubumenyakamata...",
      connectedHubs: "Hub z'ahuzwe:",
      featured: "Ubumenyakamata bw'ibintu bikuru",
      landingHint:
        "Shakisha hub kugira ngo ubure ubumenyakamata bwashobora gushyirwa, buva ku ndangaramentu bw'umwanzi, GitHub, n'uburyakari.",
      noResults: 'Nta bwumenyakamata bucamere ifiye muri hub.',
      installed: 'Byasanzwe',
      install: 'Shyiramo',
      installing: 'Gushyiramo...',
      uninstall: 'Kuramo',
      uninstalling: 'Gukuramo...',
      updateAll: 'Hindura ibisanzwe',
      updating: 'Guhindura...',
      preview: 'Igaragaza',
      scan: 'Skana',
      scanning: 'Guskana...',
      resultCount: (count, ms) => `${count} igisubizo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Igihe yarashize: ${sources}`,
      close: 'Funga',
      files: 'Dosiye',
      noReadme: 'Iki bushobozi nta mbonerahamwe ya SKILL.md ifise.',
      trust: {
        builtin: 'byashize mwo',
        trusted: 'byizewe',
        community: "ivy'abantu"
      },
      verdictSafe: 'Bizeye',
      verdictCaution: 'Kwirinda',
      verdictDangerous: 'Bishobora gutera akaga',
      policyAllow: 'Kugashira kwemewe',
      policyAsk: 'Sura mbere yo kugashira',
      policyBlock: 'Kugashira kwabuze uruhusha',
      findings: count => `${count} ibyasanzwe${count === 1 ? '' : 's'}`,
      noFindings: 'Nta kintu kishobora gutera akaga cavumbuwe.',
      installStarted: name => `Kurashira ${name}...`,
      uninstallStarted: name => `Kurakurura ${name}...`,
      updateStarted: "Kugira update y'ivyo bushobozi byashize mwo...",
      actionFailed: "Igikorwa c'ubushobozi cyashitse",
      actionLog: "Ibitabo vy'ibikorwa",
      loadFailed: 'Skill hub yashitse mu gutangura',
      previewFailed: "Mbonerahamwe y'ubushobozi yashitse",
      scanFailed: "Isuzuma ry'umutekano ryashitse",
      searchFailed: 'Gushashura mu hub yashitse'
    },
    tabSkills: 'Ubuhanga',
    tabToolsets: 'Ibikoresho',
    tabMcp: 'MCP',
    tabHub: 'Raba ihuriro',
    all: 'Vyose',
    searchSkills: 'Shakisha ubuhanga...',
    searchToolsets: 'Shakisha ibikoresho...',
    refresh: 'Vugurura ubuhanga',
    refreshing: 'Turiko turavugurura ubuhanga',
    loading: 'Turiko turatunganya ubushobozi...',
    noSkillsTitle: 'Nta bushobozi bwavumbuwe',
    noSkillsDesc: 'Gerageza gushashurira mu buryo bwagutse canke mu ishirahamwe rishasha.',
    noToolsetsTitle: "Nta zana z'ibikoresho zivumbuwe",
    noToolsetsDesc: 'Gerageza gushashurira mu buryo bwagutse.',
    noDescription: 'Nta bisobanuro.',
    configured: 'Byateguwe',
    needsKeys: 'Bikeneye imfunguro',
    visionModelHint:
      'Vision ikoresha igenamane ryawe ryo mu mivugire — imodeli ishobora kureba ishishwa hariyo, ntabwo ari hano ku muntu utanga serivisi.',
    visionModelLink: 'Hitamo imodeli ya vision muri Settings → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} amaseti y'ibikoresho yashizweho`,
    configureToolset: label => `Tegura ${label}`,
    toggleToolset: label => `Hindura ${label} zana z'ibikoresho`,
    skillsLoadFailed: 'Bushobozi bwashitse mu gutangura',
    appliesToNewSessions: name => `${name} ikoreshwa kuri sesiyo nshasha.`,
    failedToUpdate: name => `Byashitse mu gukora update ya ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Yavuguruwe ${count} ${count === 1 ? 'item' : 'items'} ku biganiro bishasha.`,
    usageCount: count => `byakoreshwe ${count}×`,
    emptyNoneFound: noun => `Nta ${noun} yavumbuwe`,
    emptyNothingMatches: query => `Nta kintu giherekeje “${query}”.`,
    emptyNoneAvailable: noun => `Nta ${noun} irahari ubu.`,
    tabPlugins: 'Ibyongera',
    searchPlugins: 'Shakisha porogarama zinyongera...',
    pluginsCount: n => `${n} porogarama zinyongera`,
    pluginsEmptyTitle: 'Nta porogarama zinyongera zibonetse',
    pluginsEmptyDesc:
      "Shiramwo imwe uhereye ku bubiko bwa Git bwo hejuru — porogarama zinyongera z'umukozi ntizikora kugeza zishobojwe.",
    pluginsNoMatch: "Nta porogarama yinyongera ihuye n'iri shakisha",
    pluginsLoadFailed: 'Ntivyashobotse gupakira porogarama zinyongera',
    pluginsInstall: 'Shiramwo',
    pluginsInstallOk: name => `Porogarama yinyongera "${name}" yashizwemwo`,
    pluginsInstallFailed: 'Gushiramwo byanze',
    pluginsInstallPlaceholder: 'owner/repo canke https://github.com/owner/repo',
    pluginsRescan: 'Ongera usuzume',
    pluginsRescanFailed: 'Gusubira gushakisha byanze',
    pluginsStatusDisabled: 'Birazimye',
    pluginsStatusEnabled: 'Birakora',
    pluginsSearchFailed: 'Gushakisha kuri GitHub byanze',
    pluginsDiscoverAction: query => `Shakisha "${query}" kuri GitHub`,
    pluginsDiscoverResults: (n, query) => `Depo ${n} zifise ikimenyetso openamer-plugin ku "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nta kintu kiri kuri GitHub ku "${query}" — ugushakisha kubona gusa depo zifise ikimenyetso openamer-plugin, kandi ugushakisha kuri GitHub utari winjiye bifise aho bigarukira. Ahubwo shiraho nyene/depo nyayo aho haruguru.`,
    pluginsStatusInactive: 'Ntibikora',
    pluginsToggleFailed: 'Ntivyashobotse guhindura uko plugin imeze'
  },
  starmap: {
    title: "Ishushanyiro ry'ubumemo",
    close: "Funga ishushanyiro ry'ubumemo",
    refresh: 'Sura',
    memory: 'Ubumemo',
    filterAll: 'Byose',
    filterUsed: 'Byakoreshejwe',
    filterLearned: 'Byamenyeshejwe',
    viewGraph: 'Ishushanyiro',
    loadFailed: "Ishushanyiro ry'ubumemo ntirashobora kurikizwa",
    loading: 'Biratanganyiko…',
    emptyTitle: 'Nta byamenyeshejwe kugeza ubu',
    emptyDesc: "Ku OpenAmer akubaka ubushobozi n'ubumemo bwa akazi, byagaragara hano.",
    share: 'Gushikiranya ikarita',
    shareHint:
      "Koporora kode kugira ngo usangize iyi ikarita, canke womeke iyindi kugira ngo uyikure. Irimwo gusa imiterere, si ivyo wibuka canke inyandiko y'ubuhanga.",
    shareTitle: 'Kwinjira / k exporting ikarita',
    sharePlaceholder: "Metera kode y'ikarita…",
    copy: "Koporora kode y'ikarita",
    copied: 'Byakoporowe!',
    importMap: 'Kwinjira ikarita',
    importBtn: 'Kurikiza',
    subtitle: (nodes, clusters) => `Ubuhanga ${nodes} mu vyiciro ${clusters}`,
    importEmpty: "Sura koda y'ikarita kugira uyitangure.",
    importSuccess: nodes => `Ikarita yapakiriwe irimwo ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Ikarita yinjiwe',
    resetToMine: 'Subira ku ikarita yanje'
  },
  commandCenter: {
    generatePet: {
      title: 'Shakiranya inkoplas',
      placeholder: 'Sobanura inkoplas kugishakira…',
      promptHint: 'Andika ibisobanuro, hanyuma ubande Enter kugishakira imyitangire itandukanye.',
      readyHint: 'Banda Enter kugishakira imyitangire itandukanye ukoresheje ibisobanuro.',
      generate: 'Shakira',
      generating: 'Gushakira…',
      retry: 'Ogerageza ukundi',
      hatch: 'Vumbura',
      spawning: 'Kubera…',
      hatching: 'Guvumbura inkoplas…',
      hatchingSub: 'Gukoza inkoplas…',
      hatched: 'Ivwumbuye!',
      hatchComposing: 'Gushinganya ibintu…',
      hatchSaving: 'Turi hafi…',
      namePlaceholder: 'Sura amazina y’inkoplas',
      staleBackend: 'Hindura `OpenAmer` kugishakira inkoplas.',
      backgroundHint: 'Ushobora gufunga iki — `OpenAmer` izakubira iyo ibigeze.',
      slowProviderHint: 'Ibi bisa kumara iminota menshi',
      remix: 'Yura',
      remixConfirmTitle: 'Uyuza iki ntango?',
      remixConfirmBody:
        'Uyu ubangami ubaka ibintu bitandukanye kishingo ukoresheje uyu mwisho. Bishobora gutakira iminota menshi.',
      genericError: 'Kubanga ntibyabereye — ugerage none cyangwa hitamo ihamuye.',
      referenceImageTooLarge: "Ifoto y'icyohererekano ni nini. Ikoreshe imo iri munsi ya 16 MB.",
      referenceImageInvalid: 'Ntitubashobora gusura iyo ifoto. Ugerage PNG, JPG, WebP, cyangwa GIF.',
      adopt: 'Kwakira',
      startOver: 'Anga uko',
      hatchRow: (_state, done, total) => `Gushushanya ifarame ${done} kuri ${total}…`
    },
    installTheme: {
      title: 'Kwinjiza umudundo…',
      pageTitle: 'Kwinjiza umudundo',
      placeholder: 'Shakisha mu isoko ya VS Code...',
      loading: 'Gushakisha mu isoko...',
      error: 'Ntitubashobora kwegera isoko.',
      empty: 'Nta yudundo ribiye.',
      install: 'Kwinjiza',
      installing: 'Kwinjiza...',
      installed: 'Byinjijwe',
      installs: count => `${count} ibishizweho`
    },
    settingsFields: "Ibiho by'imyicungire",
    mcpServers: 'Serevera za MCP',
    archivedChats: "Ibiganiro by'akabiri",
    sections: {
      maintenance: 'Isanzwe',
      sessions: 'Amahoro',
      system: 'Sisitemu',
      usage: 'Ukuryarika'
    },
    sectionDescriptions: {
      maintenance: "Ubumwe, ingufu, ubugereza n'ibibazo w'ubwandu",
      sessions: 'Shakisha kandi wongere imikoresho',
      system: "Ubutumwa, inyandiko n'ibikorwa by' Sisitemu",
      usage: "Ibisobanuro, ikiguzi n'ubushakashatsi mu minsi"
    },
    nav: {
      newChat: {
        title: 'Ikoresho gishya',
        detail: 'Tangira ikoresho gisha'
      },
      settings: {
        title: 'Itegereza',
        detail: 'Itegereza OpenAmer desktop'
      },
      skills: {
        title: 'Ubushobozi',
        detail: "Ubushakashatsi, ibikoresho n'abayobozi MCP"
      },
      messaging: {
        title: 'Ubutumwa',
        detail: "Shyiramo Telegram, Slack, Discord n'izindi"
      },
      artifacts: {
        title: 'Ibyasohotsi',
        detail: 'Reba ibyasohotsi byarakorewe'
      }
    },
    sectionEntries: {
      sessions: {
        title: "Umwanya w'imikoresho",
        detail: 'Shakisha, shyiramo ahagarike, kandi wongere imikoresho'
      },
      system: {
        title: "Umwanya w' Sisitemu",
        detail: "Ubutumwa bw'gateway, inyandiko, gusubiramo/guhindura"
      },
      usage: {
        title: "Ipaneli y'ikoreshwa",
        detail: "Ibimenyetso, ikiguzi n'ibikorwa vy'ubuhanga"
      }
    },
    logSearchPlaceholder: "Sesa imigani y'imyandiko...",
    maintenance: {
      runOps: 'Ubushakashatsi',
      doctor: 'Kora muganga',
      doctorDesc: 'Kora isuzo ku gahoro, ku byigero no ku bakora',
      securityAudit: 'Kugenzura umutekano',
      securityAuditDesc: "Seka imyitarugero n'ubumenyi uko hari imyitarugero y'akaga",
      backup: 'Reba indangaruramig',
      backupDesc: "Dufunganya imyitarugero, amakumbuko, ubumenyi n'inama ku mudugudu wa Zip",
      debugShare: 'Sangira ikibazo',
      debugShareDesc:
        "Ohereza raporo isimukwaya n'imyandiko, ubone amarongo yo gusangira (yohafwa automatiki mu masaha 6)",
      debugShareRunning: "Kohereza raporo y'ikibazo...",
      debugShareLinks: 'Amarongo yo gusangira',
      debugShareFailed: 'Gusangira ikibazo kwaguye',
      copyLink: 'Koporora umurongo',
      linkCopied: 'Umurongo wakoporowe',
      curator: "Umurinzi w'ubumenyi",
      curatorDesc: "Kugenzura inyuma, ubikire ubumenyi bw'udukode bumaze ubukene",
      curatorPaused: 'Yahagaramye',
      curatorActive: 'Ishira',
      curatorDisabled: 'Yasetswe',
      curatorLastRun: when => `Gukora cya nyuma ${when}`,
      curatorNeverRan: 'Ntibigeze bikorwa',
      pause: 'Hagarika',
      resume: 'Kongera',
      runNow: 'Kora ubu',
      memoryData: "Amakuru y'ububiko",
      memoryDataDesc: "Fayile z'ububiko ziri mu buryo bw'imbere zashyizwe mu buri session",
      memoryProvider: name => `Umukozi ukora: ${name}`,
      builtinMemory: "mu buryo bw'imbere",
      memoryFile: "Ububiko bw'agent (MEMORY.md)",
      userFile: "Umwirondoro w'umukoresha (USER.md)",
      bytes: size => size,
      empty: 'nta',
      resetMemory: 'Sukura ububiko',
      resetUser: 'Sukura umwirondoro',
      resetAll: 'Sukura byose',
      resetConfirm: target => `Gusiba ${target}? Ibi ntibishobora gusubizwa.`,
      resetDone: files => `Gusibwe ${files}.`,
      resetFailed: 'Sukura ububiko byataye',
      actionStarted: name => `${name} yatangira — gukurikiriza ikinyemere...`,
      actionFailed: name => `Kutangura kwa ${name} kwatongereye umucungere`,
      running: 'Irimo gukora...',
      viewLog: "Ibyanditswe by'igikorwa"
    },
    close: "Funga ikigo c'amategeko",
    paletteTitle: "Urutonde rw'amategeko",
    back: 'Subira',
    searchPlaceholder: "Rondera ibiganiro, ibyerekanwa n'ibikorwa",
    goTo: 'Jya kuri',
    goToSession: 'Jya ku kiganiro',
    branches: 'Amashami',
    commands: 'Amategeko',
    startInBranch: branch => `Ikiganiro gishasha muri ${branch}`,
    commandCenter: "Ikigo c'Amabwiriza",
    appearance: 'Isura',
    settings: 'Igenamiterere',
    changeTheme: 'Hindura ishusho',
    changeColorMode: "Hindura uburyo bw'amabara…",
    pets: {
      title: 'Ibikoko',
      placeholder: 'Shakisha ibikoko…',
      loading: 'Turategura iyerekwa rya Petdex…',
      error: 'Ntivyashobotse kugera ku iyerekwa rya Petdex.',
      staleBackend: 'Subiramo OpenAmer kugira ngo ukoreshe ibikoko — backend ni iya kera kuruta ubu bushobozi.',
      empty: 'Nta bikoko bihuye.',
      turnOff: 'Zimya',
      turnOn: 'Yatsa',
      installed: 'Yashizweho',
      generatedTag: 'Yakozwe',
      adoptFailed: 'Ntivyashobotse kwakira iyo nyamanswa.',
      toggleFailed: 'Ntivyashobotse guhindura iyo nyamanswa.',
      noneAvailable: 'Nta nyamanswa zihari — hitamwo imwe hepfo kugira ngo uyishireho.'
    },
    providerNavigate: 'Genda',
    providerSessions: 'Ibiganiro',
    refresh: 'Vugurura',
    refreshing: 'Biravugururwa...',
    noResults: 'Nta gisubizo gihuye kibonetse.',
    pinSession: 'Shira sesiyo mu bihariwe',
    unpinSession: 'Kura sesiyo mu bihariwe',
    exportSession: 'Sohora sesiyo',
    deleteSession: 'Siba sesiyo',
    noSessions: 'Nta sesiyo irahari.',
    gatewayRunning: "Irembo ry'ubutumwa rirakora",
    gatewayStopped: "Irembo ry'ubutumwa ryahagaritswe",
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesiyo zikora ${count}`,
    restartGateway: 'Ongera utangize irembo',
    gatewayRestartFailed: "Kwongera kw'ikibuga byataye.",
    updateOpenAmer: 'Oshyiraho OpenAmer',
    actionRunning: 'irimo gukora',
    actionDone: 'byarangiye',
    actionFailed: 'byataye',
    actionStartedWaiting: 'Igikorwa cyatangiye, kirategereje status...',
    loadingStatus: 'Gukora status...',
    recentLogs: "Ibyanditswe by'ubu",
    noLogs: 'Nta byanditswe byakuyeho.',
    days: count => `${count}d`,
    statSessions: 'Ivyiganiro',
    statApiCalls: 'Ibyanditswe bya API',
    statTokens: 'Tokens mu/gukora',
    statCost: "Igiciro cy'ibyo",
    actualCost: cost => `nyakuri ${cost}`,
    loadingUsage: 'Gukora ikoreshwa...',
    noUsage: period => `Nta ikoreshwa mu minsi ${period} yabanje.`,
    retry: 'Gerageza ubundi',
    dailyTokens: 'Tokens buri munsi',
    input: 'injiza',
    output: 'gusohora',
    noDailyActivity: 'Nta mirimo buri munsi.',
    topModels: "Imodèle z'ingenzi",
    noModelUsage: "Nta ikoreshwa ry'imodèle.",
    topSkills: "Ubuhanga bw'ingenzi",
    noSkillActivity: "Nta mirimo y'ubuhanga.",
    actions: count => `${count} ibikorwa`,
    logFile: "Fayile y'ibyanditswe",
    logLevel: 'Urwego'
  },
  messaging: {
    disabled: 'Imafungwa',
    unsavedChanges: 'Amahinduko atarashobora kubahishwa',
    saving: 'Kubika...',
    saveChanges: 'Bika amahinduko',
    saved: 'Byabitswe',
    replaceValue: 'Hindura ikigani gikuru',
    openDocs: 'Fungura ibandanyamigisha',
    restartToApply: 'Umuhinduro urashira inyuma yo kuzamuka kwa gateway.',
    restartToReconnect: 'Amagenzu mashya ashira inyuma yo kuzamuka kwa gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya boti',
        help: 'Shyiramo boti ukoresheje @BotFather, hanyuma ushyire token yawe.',
        placeholder: 'Shyiramo token ya boti ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Imibare y'abakoresha b' Telegram y'emewe",
        help: "Byakoporowe. Imibare y'abakoresha b' Telegram y'umwuka uhumvikwanye, uherekane kwa @userinfobot. Nega ibi, umuntu wese ashobora kohereza ubutumwa kuri boti yawe."
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: "Ikintu nk'umugenzi ku miterereyo Telegram ibarwanywe."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya boti',
        help: "Shyiramo porogaramu muri Portal y'Abagenduzi ba Discord, ongera boti, hanyuma ushyire token yawe."
      },
      DISCORD_ALLOWED_USERS: {
        label: "Imibare y'abakoresha ba Discord y'emewe",
        help: "Byakoporowe. Imibare y'abakoresha ba Discord y'umwuka uhumvikwanye."
      },
      DISCORD_REPLY_TO_MODE: {
        label: "Ubutumanya bw'igisura",
        help: 'mbere, byose, cyangwa off'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Reba abakoresha bose bwa Discord',
        help: "Gukoresha muri devonly gusa. Igiyo giyumye, umuntu wese ashobora kohereza ubutumwa kwa bot nta urwanduko rw'ibarangamashanya rwemejwe."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID y'ijambobanga ry'umusanzu",
        help: 'Ijambobanga aho bot yohereza ubutumwa ku bushake (inyandiko za cron, ibibazo)'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Izina ry'ijambobanga ry'umusanzu",
        help: "Izina ry'ijambobanga ry'umusanzu shown in logs and status output"
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Reba abakoresha bose bwa iMessage',
        help: "Igiyo giyumye, sukura urwanduko rw'ibarangamashanya rwa BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Reba abakoresha bose bwa Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Ijambobanga ry'umusanzu"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Reba abakoresha bose bwa QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: "Ijambobanga ry'umusanzu rya QQ",
        help: "Ijambobanga ry'umusanzu cyangwa itsinda ryo kugusinjira kwa cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Izina ry'ijambobanga ry'umusanzu rya QQ"
      },
      SLACK_BOT_TOKEN: {
        label: "Token y'bot ya Slack",
        help: 'Koresha token ya bot yo mu OAuth & Permissions nyuma yo gushiramwo porogaramu yawe ya Slack.',
        placeholder: "Shyiramo token y'bot ya Slack"
      },
      SLACK_APP_TOKEN: {
        label: "Token y'app ya Slack",
        help: "Koresha token y'urwego rw'porogaramu, ari yo ikenewe kuri Socket Mode.",
        placeholder: 'Shyiriza token ya porogaramu ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: "IDs z'abakiriya bemewe ba Slack",
        help: "Byakoporowe. IDs z'abakiriya za Slack zigaragare n'akoma."
      },
      MATTERMOST_URL: {
        label: 'URL ya seriveri',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "IDs z'abakiriya bemewe",
        help: "Byakoporowe. IDs z'abakiriya ba Mattermost zigaragare n'akoma."
      },
      MATRIX_HOMESERVER: {
        label: "URL ya seriveri y'aho",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token yo kwinjira'
      },
      MATRIX_USER_ID: {
        label: 'ID ya bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "IDs z'abakiriya bemewe ba Matrix",
        help: "Byakoporowe. IDs z'abakiriya zigaragare n'akoma, mu buryo bwa @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya bridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge REST ya signal-cli igaragaza.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomero ya telefone',
        help: 'Umubare wanditswe ku mushinga wa signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abakiriya b’Signal b’emewe',
        help: 'Icyifuzo. Abanditsi b’Signal b’itandukanyije comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Erema ijambobanga rya WhatsApp',
        help: 'Byashyikirizwa hakomatamo hiteye. Reka kama niba ukeneye.'
      },
      WHATSAPP_MODE: {
        label: 'Uburyo bw’ijambobanga'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abakiriya b’WhatsApp b’emewe',
        help: 'Icyifuzo. Nimero za telefone cyangwa amahitamo y’WhatsApp y’itandukanyije comma.'
      }
    },
    states: {
      connecting: 'Kulahoza',
      disabled: 'Igisobwa',
      fatal: 'Akaboko',
      gateway_stopped: "Umushinga w'ubutumwa wahoze",
      not_configured: 'Birakira gukwishura',
      pending_restart: "Ubutum bw'ukubuka",
      retrying: 'Gutesa',
      startup_failed: 'Gutangira kwanetsinze',
      connected: 'Byahujwe'
    },
    unknown: 'Kitazwi',
    hintPendingRestart: "Cereza umushinga w'ubutumwa ku bar yo imbaraga kugira n'ubeko ihindi.",
    hintGatewayStopped: "Tangira umushinga w'ubutumwa ku bar yo imbaraga kugira n'ukulahoza.",
    credentialsSet: 'Ibinyemabanga bimaze gushyikirwa',
    needsSetup: 'Birakira gukwishura',
    gatewayStopped: "Umushinga w'ubutumwa wahoze",
    getCredentials: 'Shikira ibinyemabanga bwawe',
    openSetupGuide: 'Fungura imbuyeyi yo gukurikirana',
    required: 'Bisabwe',
    recommended: 'Twagirayo',
    noTokenNeeded:
      'Iyi platforme ntibyimisha token hano. Koresha imbuyeyi yo gukurikirana isho, hanyuma yishyire hasi.',
    enabled: 'Yashyizwe',
    search: 'Gushakisha ubutumwa...',
    loading: "Gukora imbuga z'ubutumwa...",
    loadFailed: "Imbuga z'ubutumwa byataye",
    advanced: count => `Ibyiyongera (${count})`,
    clearField: key => `Sukura ${key}`,
    enableAria: name => `Koresha ${name}`,
    disableAria: name => `Kureka ${name}`,
    platformEnabled: name => `${name} vyashobowe`,
    platformDisabled: name => `${name} vyahagaritswe`,
    setupSaved: name => `${name} imyitare yahunjwe`,
    keyCleared: key => `${key} bikenewe`,
    setupUpdated: name => `${name} imyitare yahinduranywe.`,
    failedUpdate: name => `Byataye kuvugurura ${name}`,
    failedSave: name => `Byataye kubika ${name}`,
    failedClear: key => `Byataye gusukura ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Rondera webhooks...',
    loading: 'Bitangira webhooks...',
    loadFailed: 'Webhooks ntibashobora kohitwa',
    hint: 'Ihindurwa ry’indandukanamuhamwe rishyikirizwa ku buryo hashyizwemo igihe receiver ikora. Subscriptions zabafite uyu muryango zitanga.',
    empty: 'Nta subscriptions za webhook zabaye.',
    disabledTitle: 'Webhook receiver isafukirizwe',
    disabledBody:
      'Webhooks ni platform y’ihuriro ry’ihandura. Erema hano kugira ngo wemere events zinjira mu HTTP; am_CHANNEL gusa ari igihe subscription iteramo Telegram, Discord, Slack, cyangwa ikindi gahinga.',
    enable: 'Erema webhooks',
    enabling: 'Kuremya...',
    enableRow: 'Erema',
    disableRow: 'Funda',
    delete: 'Sika',
    deleting: 'Kurihoza...',
    deleted: 'Webhook yarimukijwe',
    deleteTitle: 'Riha webhook',
    deleteDescPrefix: 'Uyu uzamurimira kwa burambe',
    deleteDescSuffix: '. Uyu ntibukora.',
    newSubscription: 'Butumwa bwiza',
    restarting: 'Igigega gisubirira...',
    restartNeeded: "Webhooks zumufasha, ariko igigega gikiri gisubirira mbere y'uwuwakira ashobora kugaragara.",
    restartGateway: 'Subiriza igigega',
    restartingGateway: 'Gisubirira...',
    enabledRestarting: 'Webhooks zumufasha; igigega gisubirira...',
    all: '(byose)',
    deliverOnly: 'gutanga gusa',
    createdTitle: 'Ubutumwa bwabumwe',
    createdSecretHint: 'Koporora ikiganga uhere — gigaragara igi gusa.',
    webhookUrl: "URL y'webhook",
    secretOnce: 'Ikiganga (kigaragara igi gusa)',
    done: 'Byimaze',
    fieldName: 'Izina',
    fieldNamePlaceholder: 'urugero: github-push',
    fieldDescription: 'Ibisobano',
    fieldDescriptionPlaceholder: 'Uruhere biguhera webhook akora (ntabwo ari ngombwa)',
    fieldEvents: 'Ibirakiro',
    fieldEventsPlaceholder: 'Bigurukananyiriro, reka bihoze kuri byose',
    fieldSkills: 'Amubuga',
    fieldSkillsPlaceholder: 'Amazina y’amubuga agurukananyiriro (ntabwo ari ngombwa)',
    fieldDeliver: 'Kohereza kuri',
    fieldDeliverOnly: 'Kohereza ibikubiyemo gusa',
    fieldPrompt: 'Ikigisho',
    fieldPromptPlaceholder: 'Amabwiriza ku muhagarariye igihe webhook ikora (ntabwo ari ngombwa)',
    nameRequired: 'Izina ni ngombwa',
    create: 'Rondera',
    creating: 'Rondera...',
    created: 'Ronderwe',
    copy: 'Koporora',
    deliverOptions: {
      log: 'Andikiro',
      email: 'Imeyeri',
      github_comment: 'Igisobaniro cya GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Ibyanditswe (${count})`,
    enabled: (name: string) => `Kwakangenewe: "${name}"`,
    disabled: (name: string) => `Birazimijwe: "${name}"`,
    deleteFailed: (name: string) => `Byataye gusiba "${name}"`,
    toggleFailed: (name: string) => `Byataye kuvugurura "${name}"`,
    restartFailed: (detail: string) => `Kwongera kw'ikibuga byataye${detail}`,
    createFailed: (detail: string) => `Ntibyashobotse kurema: ${detail}`
  },
  profiles: {
    close: 'Funga insimbo',
    nameHint: "Inyuguti nto, ibibare, amagenge n'inter underscore. Lazime gutangira ku ntuguto cyangwa ku gihugu.",
    title: 'Insimbo',
    search: 'Rondora insimbo...',
    loading: 'Biratangira gukuruta insimbo...',
    newProfile: 'Insimbo nshya',
    allProfiles: 'Insimbo zose',
    showAllProfiles: 'Erekana insimbo zose',
    manageProfiles: 'Genzura insimbo…',
    color: 'Ibara…',
    autoColor: 'Byikora',
    noProfiles: 'Nta insimbo na rimwe.',
    selectPrompt: 'Hitamo insimbo kugira ngo ubone ibisobanuro byayo.',
    refresh: 'Subiriza insimbo',
    refreshing: 'Kuruta insimbo',
    default: 'ikigenderezo',
    env: 'imyerekana',
    defaultBadge: 'Ikigenderezo',
    rename: 'Hindura izina',
    renameMenu: 'Uhindura…',
    editSoul: 'Hindura SOUL.md…',
    copySetup: 'Koporora imyongororo',
    copying: 'Gukoporora...',
    modelLabel: 'Imodeli',
    skillsLabel: 'Amahoro',
    notSet: 'Ntabwo yariwe',
    soulDesc: "Umwiragizo w'ingero no mabwirira y'umunyerezi birasanzwe muri uyu mwirondoro.",
    soulOptional: 'Ntabwo ari ngombwa',
    soulPlaceholderCloned: 'Yakopororwe',
    soulPlaceholderEmpty: 'Mpande',
    unsavedChanges: 'Amahinduko yatabarekejwe',
    loadingSoul: 'Ikiraguriro SOUL.md...',
    emptySoul: 'SOUL.md mpande — tanga kwandika umunyerezi...',
    saving: 'Kubika...',
    saveSoul: 'Bika SOUL.md',
    deleteTitle: 'Kuruta umwirondoro?',
    deleteDescPrefix: 'Ibi gukubika',
    deleteDescMid: 'no gukurukanya',
    deleteDescSuffix: 'folda. Ibi ntibishobora guhindurwa.',
    deleting: 'Kugaragaza...',
    createDesc: "Umwirondoro ni urumere rw'OpenAmer rw'ubigenganye: config, skills na SOUL.md byitandukanye.",
    nameLabel: 'Izina',
    cloneFrom: 'Koporoka kuva',
    cloneFromNone: 'Nta (uwubusa)',
    cloneFromDesc: "Ikoporoka config, skills na SOUL.md ukur w'umwirondoro watoranyijwe.",
    cloneFromDefault: 'Koporoka kuva umwirondoro wa default',
    cloneFromDefaultDesc: "Ikoporoka config, skills na SOUL.md ukur w'umwirondoro wa default.",
    nameRequired: 'Izina rirumbukwa.',
    creating: 'Gukora...',
    createAction: 'Gera umwirondoro',
    renameTitle: "Hindika izina ry'umwirondoro",
    renameDescPrefix: "Uhindika igisengezo cy'umwirondoro n'inyunguranyagi zose ziri",
    renameDescSuffix: '.',
    newNameLabel: 'Izina rishya',
    renaming: 'Uhindikaza...',
    created: 'Umwirondoro wateguwe',
    renamed: 'Umwirondoro wahindikiwe',
    deleted: 'Umwirondoro wabikowe',
    setupCopied: "Amagambo y'akwiranya yahisobiwe",
    soulSaved: 'SOUL.md yabitswe',
    failedLoad: 'Byakunze gusura profay',
    failedDelete: 'Byakunze kohita profay',
    failedCopy: 'Byakunze gukoporora itumanza ryo kubyiramo',
    failedLoadSoul: 'Byakunze gusura SOUL.md',
    failedSaveSoul: 'Byakunze kubika SOUL.md',
    failedCreate: 'Byakunze gukora profay',
    failedRename: 'Byakunze guhindura izina ry’umufashany',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Hindukira kuri ${name}`,
    actionsFor: name => `Ibikorwa kuri ${name}`,
    colorFor: name => `Ibara rya ${name}`,
    setColor: color => `Shira ibara ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Ubutumwa bwa sisitemu / imico y'iyi profili.
Siga ubusa kugira ngo ugumane ${mode} isanzwe.`,
    invalidName: hint => `Izina ridakwiye. ${hint}`
  },
  cron: {
    close: 'Funga cron',
    title: 'Imirimo igaragazwa',
    search: 'Shakisha imirimo igaragazwa...',
    loading: 'Imirimo igaragazwa iratangira...',
    states: {
      enabled: 'yemejwe',
      scheduled: 'yagenewe igaragazwa',
      running: 'iratangira',
      paused: 'yahishe',
      disabled: 'yashishanywe',
      error: 'akitangaje',
      completed: 'irarangiye'
    },
    deliveryLabels: {
      local: 'Desktop uyu',
      email: 'Ubutumwa',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: "Kuri y'umunsi",
      weekdays: "Iminsi y'akazi",
      weekly: 'Buri cyumweru',
      monthly: 'Buri mware',
      hourly: 'Buri hora',
      'every-15-minutes': 'Buri minota 15',
      custom: 'Byabigitiye'
    },
    scheduleHints: {
      daily: 'Buri munsi kuva saa 9:00 asubuhi',
      weekdays: 'Kuva kuwa mbere kugeza kuwa gatanu kuva saa 9:00 asubuhi',
      weekly: 'Buri kuwa mbere kuva saa 9:00 asubuhi',
      monthly: "Umunsi wa mbere w' buri mware kuva saa 9:00 asubuhi",
      hourly: 'Kuva kurihora igaragaza',
      'every-15-minutes': 'Buri minota 15',
      custom: "Ubutumwa bw'uko Cron cyangwa ibisobanuro"
    },
    days: {
      '0': 'Kuwa cyumweru',
      '1': 'Kuwa mbere',
      '2': 'Ubwambere',
      '3': 'Ubwitatu',
      '4': 'Uwa kane',
      '5': 'Uwa gatanu',
      '6': 'Uwa gahendere',
      '7': 'Uyumweru'
    },
    topOfHour: 'Ku isaha yose',
    newCron: 'Cron nshya',
    emptyDescNew:
      'Shandura prompt kugira ngo ubukore kuri cron. OpenAmer izabukora kandi ikaguha umusanzu ahantu ushobereza.',
    emptyDescSearch: 'Shakisha ibisobanuro byuzuye.',
    emptyTitleNew: 'Nta mirimo igaragariye kigati.',
    emptyTitleSearch: 'Nta byahuye.',
    last: 'Igihera:',
    next: 'Igiye:',
    noRuns: 'Nta gukora kwagenze.',
    manage: 'Tunganya',
    showRuns: 'Egaragaza imirimo',
    hideRuns: 'Funda imirimo',
    runHistory: "Urutondoro rw'imirimo",
    actionsTitle: "Ibikorwa by'akazi ka cron",
    resume: 'Komeza cron',
    pause: 'Huumira cron',
    resumeTitle: 'Komeza',
    pauseTitle: 'Huumira',
    triggerNow: 'Kaza ubu',
    edit: 'Hindura cron',
    deleteTitle: 'Siba akazi ka cron?',
    deleteDescPrefix: 'Kugomba gukubita',
    deleteDescSuffix: 'ubutakira. Uzohereza kukora ubu.',
    deleting: 'Gukubita...',
    resumed: 'Cron yasubijwe',
    paused: 'Cron yahuumirwe',
    triggered: 'Cron yaherejwe',
    deleted: 'Cron yasibwe',
    created: 'Cron yatongowe',
    updated: 'Cron yahindurwe',
    failedLoad: 'Nshobora kuruta imigambi ya cron',
    failedUpdate: 'Nshobora kuhindura akazi ka cron',
    failedTrigger: 'Nshobora kukaza akazi ka cron',
    failedDelete: 'Nshobora kusiba akazi ka cron',
    failedSave: "Kwakura umuganda w'igihe n'ibintu byahindutse",
    editTitle: "Hindura umuganda w'igihe",
    createTitle: "Umuganda w'igihe mushya",
    editDesc: 'Hindura muganda, tamiki, cyangwa aho gutegerezwa. Ibihinduko bizakora ku rugendo rukurikira.',
    createDesc: 'Shyira tamiki ikora byihariye. Urikemura imvugire ya cron cyangwa ikigero nk\'"buri minota 15".',
    nameLabel: 'Izina',
    namePlaceholder: "Ikarango ry'umuganga",
    promptLabel: 'Tamiki',
    promptPlaceholder: "Fata ingero z'ibiganiro byanjwe n'Slack ntarasomwa kandi undushire imeyuru y'ubuju bw'5...",
    frequencyLabel: 'Igihe gukora',
    deliverLabel: 'Ohereza kuri',
    deliverNeedsHomeChannel: "Shyira kijoro g'aho mbere",
    modelLabel: 'Modeli',
    modelDefault: "Modeli y'umwuga (akayobora)",
    customScheduleLabel: 'Muganda wihariye',
    customPlaceholder: '0 9 * * * cyangwa ku Saahe kuri 9:00',
    customHint: 'Imvugire ya cron, cyangwa ibisobanuro nk\'"buri saa" cyangwa "ku Saahe kuri 9:00".',
    optional: 'Ntabwo ari ngombwa',
    promptRequired: 'Tamiki gikenewe.',
    promptScheduleRequired: "Tamiki n'umuganda birakenewe.",
    scheduleRequired: 'Gahinga ryoherekane rurishe.',
    scriptOnlyEditHint: "Akazi k'umushinga gusa (nta prompt ya AI). Umutanguriro w'akazi:",
    saveChanges: 'Bika impinduka',
    createAction: 'Kora cron',
    tabs: {
      jobs: 'Akazi',
      blueprints: 'Imyaka'
    },
    blueprints: {
      tab: 'Imyaka',
      startFrom: 'Tangira ku',
      custom: 'Kigezweho',
      subtitle: 'Automatisation ziteguye gusa',
      dialogDesc: 'Uzuza amakuru hanyuma uyoherekane.',
      scheduleIt: 'Ryoherekane',
      scheduling: 'Ryoherekana...',
      scheduled: 'Imyaka ryoherekaniwe',
      loading: 'Kohereza imyaka...',
      failedLoad: 'Byarapfuye kohereza imyaka',
      emptyTitle: 'Nta myaka iri',
      emptyDesc: "Nta myaka y'automatisation iri kuri backend kino."
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `umusi ${value}`,
    everyDayAt: time => `Buri musi kuri ${time}`,
    weekdaysAt: time => `Mu minsi y'akazi kuri ${time}`,
    everyDayOfWeekAt: (day, time) => `Buri ${day} kuri ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Buri kwezi ku musi wa ${dayOfMonth} saa ${time}`,
    everyHourAt: minute => `Buri saha kuri :${minute}`,
    actionsFor: title => `Ibikorwa kuri ${title}`,
    runOk: 'Sawa',
    runFailed: 'Byanze'
  },
  artifacts: {
    search: 'Shakisha ibikoresho...',
    refresh: 'Yunguruka ibikoresho',
    refreshing: 'Guhindura ibikoresho',
    indexing: "Kurongo ibikoresho by'umusingo uhera wanyuma",
    tabAll: 'Byose',
    tabImages: 'Amashusho',
    tabFiles: 'Dosire',
    tabLinks: 'Amahuza',
    noArtifactsTitle: 'Ntabwo ibikoresho byabonetse',
    noArtifactsDesc: "Amashusho n'ibikoresho by'udufile by'umusanzu bishira hano nk'uko imirimo igera umusanzu.",
    failedLoad: 'Ibikoresho byakemutse kubahirwa',
    openFailed: 'Kugura ntacyo',
    itemsImage: 'amashusho',
    itemsLink: 'amahuza',
    itemsFile: 'dosire',
    itemsGeneric: 'ibintu',
    zero: '0',
    colTitleLink: "Umutwe w'umahuza",
    colTitleFile: 'Izina',
    colTitleDefault: 'Umutwe / izina',
    colLocationLink: 'URL',
    colLocationFile: 'Ihera',
    colLocationDefault: 'Ahantu',
    colSession: 'Ikigero',
    kindImage: 'Ifoto',
    kindFile: 'Dosiye',
    kindLink: 'Uhushanyo',
    chat: 'Ibiganiro',
    copyUrl: 'Kopiya URL',
    copyPath: 'Kopiya umzira',
    rangeOf: (start, end, total) => `${start}-${end} kuri ${total}`,
    goToPage: (itemLabel, page) => `Genda ku ${itemLabel} rupapuro ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Ikigero gisha',
      skills: 'Inshobozi',
      messaging: 'Ubutumwa',
      artifacts: 'Ibikoresho'
    },
    searchAria: 'Shakisha amagero',
    searchPlaceholder: 'Shakisha amagero…',
    clearSearch: 'Cisha imbirano',
    results: 'Ibisubizo',
    pinned: 'Bafashe',
    sessions: 'Amagero',
    cronJobs: 'Mirimo ya Cron',
    groupAriaGrouped: "Egaragaza amagero nk'urwandenge rumwe",
    groupAriaUngrouped: 'Tonganya ibijyimbo hakurikira ikazi',
    showProjects: 'Ereka amaro',
    showSessions: 'Ereka ibijyimbo',
    groupTitleGrouped: 'Tandukanya ibijyimbo',
    groupTitleUngrouped: 'Tonganya ibijyimbo hakurikira ikazi',
    allPinned: 'Byose hapa birashimishwe. Tandukanya ikishimisho cya kiganiro kugira ngo kishire mu byakipe.',
    shiftClickHint: 'Canda ku gShift na ikiganiro kugira ngo kishimishwe.',
    noWorkspace: 'Nta kazi',
    noProject: 'Nta mwaro',
    projectEmpty: 'Nta mabijyimbo hatar',
    noSessions: 'Nta mabijyimbo hatar',
    projects: {
      sectionLabel: 'Amaro',
      newButton: 'Mwaro mpya',
      createTitle: 'Mwaro mpya',
      createDesc: "Seta izina ly'ikazi wongeremo folda imwe cyangwa nyinshi.",
      renameTitle: "Hindura izina ly'umwaro",
      addFolderTitle: 'Ongeramo folda',
      namePlaceholder: 'urugero: Skunkworks',
      foldersLabel: 'Amaze ya folda',
      ideaLabel: 'Umwaro',
      ideaPlaceholder: 'Uyu mushinga ugaragaza iki? (bwarahisanijwe mu IDEA.md)',
      ideaGenerate: 'Butsa idea',
      ideaGenerating: 'Ibutsa…',
      ideaShuffle: 'Shuffle vyiteka',
      noFolders: 'Ntafolda zibyongeyeho.',
      addFolder: 'Ongeza folda',
      primaryBadge: 'Ncyane',
      create: 'Shyiramo',
      menu: "Ibikorekwa by'umushinga",
      menuRename: 'Hindura izina',
      menuAppearance: 'Igaragaza',
      noColor: 'Nta ibara',
      menuAddFolder: 'Ongeza folda',
      menuSetActive: 'Shyira ku kazi',
      menuDelete: 'Sibika',
      reveal: 'Garagaza mu folda',
      copyPath: 'Koporisha inzira',
      removeFromSidebar: 'Pfunganya mu sidebar',
      createFailed: 'Ntitashobora kumushinga',
      staleBackend:
        'Gezura OpenAmer backend kugira ngo urebe gukora mirisho — backend yawe ni yoze kuruta iyi desktop app (Umutunganye → Gupdates → Backend).',
      deleteConfirm:
        'Ibi gutandika umushinga wabitswe muri OpenAmer. Inyandiko, za git repos, n’imiti y’akazi ntibihinduruka.',
      startWork: 'Worktree nshya',
      newWorktreeTitle: 'Worktree nshya',
      newWorktreeDesc: 'Nimera ishami y’iri worktree.',
      branchPlaceholder: 'urugero: my-feature',
      baseBranchPlaceholder: 'Rondera amashami…',
      baseBranchNone: 'Nta mashami yabonetse',
      startWorkFailed: 'Ntitushobora gukora worktree',
      convertBranch: 'Guhindura ishami…',
      convertBranchTitle: 'Guhindura ishami',
      convertBranchDesc: 'Fungura amashami y:checked out, cyangwa gukora worktree ku ishami itagira igiciro.',
      convertBranchPlaceholder: 'Rondera amashami…',
      convertBranchInstead: 'Guhindura ishami likexist',
      branchOpenExisting: 'fungura',
      branchSwitchHome: 'hindura home',
      branchCreateWorktree: 'worktree nshya',
      branchesLoading: 'Biratanganya amashami…',
      noBranches: 'Nta mashami yabonetse',
      removeWorktreeFailed: 'Ntitakaza gukirikiriza igikoresho (amahinduko ataracyemezwa?)',
      removeWorktreeConfirm:
        "Remuza mu git (nkurikiza mudugudu w'igikoresho; urubuga rukagera), cyangwa funza inzira gusa kandi ubike igikoresho ku disiki.",
      removeWorktreeDirty:
        'Igikoresho gikora igihano. Remuza byimaze (nkurikiza amahinduko), cyangwa funza inzira gusa kandi ubike ku disiki.',
      forceRemove: 'Remuza byimaze',
      back: 'Amagambi yose',
      removeFolder: 'Kuraho',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      removeWorktree: 'Kuraho ahakorerwa akazi',
      enter: label => `Fungura ${label}`,
      reorder: label => `Guhindura urutonde ${label}`,
      toggle: label => `Guhindura amasesiyo ${label}`
    },
    loading: 'Biratangira…',
    loadMore: 'Shyiramo byundi',
    row: {
      pin: 'Kwinamira',
      unpin: 'Kunagamiza',
      copyId: 'Koporora ID',
      export: 'Kohereza',
      branchFrom: 'Urubuga',
      rename: 'Guhindura izina',
      archive: 'Gufata abiziga',
      newWindow: 'Ifishi nshya',
      hideTabBar: 'Funza imbaraga za tabu',
      openInNewTab: 'Fungura muri tabu nshya',
      openInSplit: 'Fungura muri igice',
      copyIdFailed: "Ntitakaza gukoporora ID y'akiganiro",
      sessionActions: "Ibikorwa by'akiganiro",
      sessionRunning: 'Umuginga ukabera',
      needsInput: 'Ukeneye ibikigisho',
      waitingForAnswer: 'Birategereza igisubizo',
      finishedUnread: 'Byarangiye — ntibyasomwa',
      backgroundRunning: "Umuginga w'inyuma ukabera",
      renamed: 'Byahindikiye',
      renameFailed: 'Kuhindika kwanenze',
      renameTitle: 'Hindika umuginga',
      renameDesc: 'Iha iki kiganiro izina rikabera. Rondera ngo ukurisoke.',
      untitledPlaceholder: 'Umuginga usina izina',
      ageNow: 'ubu',
      ageDay: 'm',
      ageHour: 's',
      actionsFor: title => `Ibikorwa vya ${title}`,
      handoffOrigin: platform => `Vyatanzwe biva kuri ${platform}`,
      ownedByProfile: profile => `Umwirondoro: ${profile}`,
      untitledChat: id => `Ikiganiro ${id}`,
      ageMin: 'min'
    },
    dateDivider: {
      today: "Kare y'ubu",
      yesterday: 'Ejo',
      thisWeek: "Kare y'iki gice",
      lastWeek: 'Igice cagenze',
      thisMonth: "Kare y'iki kuremba"
    },
    noMatch: query => `Nta sesi zihuye na “${query}”.`,
    newSessionIn: label => `Isesiyo nshasha muri ${label}`,
    showMoreIn: (count, label) => `Kwereka ${count} vyinshi muri ${label}`,
    loadCount: step => `Kuzana ${step} vyinshi`
  },
  composer: {
    message: 'Ubutumwa',
    placeholderStarting: 'Gutangira OpenAmer...',
    placeholderReconnecting: 'Uruhuza na OpenAmer…',
    placeholderFollowUp: 'Ohereza ubutumwa bundi',
    startVoice: "Gutangira ikiganiro k'ijwi",
    queueMessage: 'Shyiriza ubutumwa mu murongo',
    steer: 'Yobora igikoresho giri',
    stop: 'Siga',
    send: 'Ohereza',
    speaking: 'Ariyumva',
    transcribing: 'Ariandika',
    thinking: 'Arikeka',
    muted: 'Iyakimwe',
    listening: 'Ariyumva',
    muteMic: 'Yimyamiza mikrofooni',
    unmuteMic: 'Yungurura mikrofooni',
    stopListening: 'Reka kumva ubohereza',
    stopShort: 'Siga',
    endConversation: "Sohereza ikiganiro k'ijwi",
    endShort: 'Sohereza',
    stopDictation: 'Reka gushyiramo amagambo',
    transcribingDictation: 'Kwandika ibwirwa',
    voiceDictation: "Ijwi ry'ibwirwa",
    speakReplies: 'Soma ibisobanuro mu makuru',
    stopSpeakingReplies: 'Reka kusoma ibisobanuro mu makuru',
    lookupLoading: 'Gushakisha…',
    lookupNoMatches: 'Nta bikwiye.',
    lookupTry: 'Gerageza',
    lookupOr: 'cyangwa',
    commonCommands: 'Amabwiriza akenera',
    hotkeys: 'Ibuto za clavieri',
    helpFooter: 'ikura urubuga rwose · backspace yohereza',
    commandDescs: {
      '/help': "urutonde rw'amabwiriza n'ibuto za clavieri",
      '/clear': 'gutangira sesheni nshya',
      '/resume': "gusubirizamo sesheni y'imbi",
      '/details': "guhuza urwego rw'ibandikiro",
      '/copy': "Koporora ibisobanuro cyangwa ubumwe bw'umufasha",
      '/quit': 'Sohoka OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referansiya idosiye, folda, urls, git',
      'composer.slash': "ikirangantego cy'amabwiriza afite slash",
      'composer.help': 'ubu bwifashisha (delete kwo guhagarara)',
      'composer.sendNewline': 'ohereza · Shift+Enter ku nyirongo',
      'composer.sendQueued': 'ohereza ikigendagende gikurikira kirindiriye',
      'keybinds.openPanel': 'imbaraga zose za clavieri',
      'composer.cancel': 'funga akabonyekanya · hagarika imirongo',
      'composer.history': 'hindura akabonyekanya / amateka'
    },
    attachUrlTitle: 'ambura URL',
    attachUrlDesc: "OpenAmer izakanda urupapuro kandi akabuganya nk'ijyamucigera k'iki gikendagende.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Includa URL yose, urugero',
    attach: 'Ambura',
    attachmentOnly: "Ikigendagende cy'igikambambaza gusa",
    emptyTurn: 'Ikigendagende kitagira ikigisanzwe',
    editingInComposer: 'Guhindura mu mwanditsi',
    editingQueuedInComposer: 'Guhindura ikigendagende kirindiriye mu mwanditsi',
    queueEdit: 'Hindura',
    queueSendNext: 'Ikurikira',
    queueSend: 'Ohereza',
    queueDelete: 'Futa',
    queueResume: 'Subira',
    queueResumeTip: 'Byimwirwe na Hagarika — subira uohereza ikigendagende kirindiriye',
    queueStuckTitle: 'Ubutumwa bwakijyenyu ntibwoherekanwa',
    queueStuckBody: 'Ikiganiro gikijyenyu cyakomeje kutarakohereza. Kiri gikijyenyu — ugerageze kukikohereza.',
    previewUnavailable: 'Igaragaza nkitaboneka',
    dictating: 'Kwandika',
    preparingAudio: 'Gutegura inzwi',
    speakingResponse: 'Kuganira igisubizo',
    readingAloud: 'Gusoma cyangwa',
    themeSuggestions: "Ambwirize y'imiterere ya desktop",
    noMatchingThemes: 'Nta bwirize zihuye.',
    themeTryPre: 'Ggerageza',
    themeTryPost: '.',
    attachLabel: 'Guhuza',
    files: 'Dosiye…',
    folder: 'Mfolda…',
    images: 'Amashusho…',
    pasteImage: 'Gushyira amashusho',
    promptSnippets: "Amasampuru y'ibibazo…",
    tipPre: 'Inama: andika',
    tipPost: 'kugaragaza dosiye mu buzaki.',
    snippetsTitle: 'Inyandiko prompt',
    snippetsDesc: "Hitamo inyandiko prompt y'umugiriro w'ukwandikira.",
    dropFiles: 'Dusa dosiye kugirira kuzamurikwa.',
    dropSession: 'Dusa kugirira iki mesekane.',
    snippets: {
      codeReview: {
        label: 'Kugenzura kodeg',
        description:
          "Audita igihinduko cya buryo kugira n'ihinduranyiriro, ibintu bike binyagoye, n'ibizamiso bigaragaza.",
        text: "Mwakize iki kugira no kubaho ibimaze, ihinduranyiriro, n'ibizamiso bigaragaza."
      },
      implementationPlan: {
        label: "Gahunda y'ubushakashatsi",
        description: "Sobanura ingero y'ukubanza mbere yo gukora kodeg kugira n'ihinduko rigaragare.",
        text: "Mwakize gahunda ingana y'ubushakashatsi mbere yo guhindura kodeg."
      },
      explainThis: {
        label: 'Sobanura iki',
        description: 'Sobanura uko kodi yatoranyijwe ikora kandi uyerekane dosiye nyamukuru.',
        text: 'Mwakize sobagarura uko iki gikora kandi ubonye dosiye nyamukuru.'
      }
    },
    wakingProfile: profile => `Kuvyuka ${profile}…`,
    newSessionPlaceholders: [
      'Turiko turubaka iki?',
      'Ha OpenAmer igikorwa',
      'Utekereza iki?',
      'Sobanura ico ukeneye',
      'Dukore iki?',
      'Baza ikintu cose',
      "Tangira n'intego"
    ],
    followUpPlaceholders: [
      'Ohereza ikurikira',
      'Ongeraho ibindi bisobanuro',
      'Nonosora ubusabe',
      'Ibikurikira ni ibiki?',
      'Komeza',
      'Komeza imbere',
      'Guhindura canke kubandanya'
    ],
    queued: count => `${count} Biri mu murongo`,
    queuedPaused: count => `${count} Biri mu murongo — vyahagaritswe`,
    attachments: count => `${count} umugereka${count === 1 ? '' : 's'}`,
    previewLabel: label => `Kuraba mbere ${label}`,
    couldNotPreview: label => `Ntivyashobotse kuraba mbere ${label}`,
    removeAttachment: label => `Kuraho ${label}`,
    url: 'URL…',
    promptLab: {
      title: "Laboratwari y'ubutumwa",
      description: 'Rondera, raba ku ngingo, canke ubike ubutumwa bwawe.',
      searchPlaceholder: 'Rondera ubutumwa',
      saved: 'Ubutumwa bwabitswe',
      savedEmpty: 'Nta butumwa bwabitswe ubu',
      topicsTitle: 'Ingingo',
      showLess: 'Erekana bike',
      showMore: 'Erekana vyinshi',
      filterAll: 'Vyose',
      filterCore: 'OpenAmer',
      filterOwn: 'Ivanjye',
      empty: 'Nta butumwa buhuye',
      emptyHint: 'Hitamwo iyindi ngingo canke ukureho ugushakisha.',
      newPrompt: 'Ubutumwa bushasha',
      newPromptTitle: 'Umutwe',
      newPromptBody: 'Ubutumwa bufise [ahantu hagenewe]',
      savePrompt: 'Bika ubutumwa',
      cancelPrompt: 'Kureka',
      bookmark: 'Shira akamenyetso ku butumwa',
      unsavePrompt: 'Kuraho akamenyetso',
      removePrompt: 'Siba ubutumwa',
      suggestedByCore: 'Ivyashikirijwe na OpenAmer',
      createdByYou: 'Vyaremwe nawe',
      insertHint: 'Kuri ubutumwa, bishira mu kiyandikiro',
      topics: {
        analyze: 'Sesengura',
        ask: 'Kubaza',
        assist: 'Gufasha',
        followUp: 'Kugenzura',
        code: 'Kode',
        create: 'Kurema',
        edit: 'Guhindura',
        learn: 'Kwiga',
        optimize: 'Gukosora',
        personalize: 'Guhindura',
        prepare: 'Gutegura',
        troubleshoot: 'Gukemura'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Kugeranya isesengura rya AI n'iryo mu buryo bw'umuntu ku [purpose]: imbaraga, ahantu hatariho amakuru, n'uburyo bwiza kuri buri kintu.",
          title: "Kugeranya AI n'isesengura ry'umuntu"
        },
        'compare-options': {
          body: "Kwerekana ibyiza n'ibibi bya [Option A] na [Option B] ku [project] hakurikijwe ibisabwa, hanyuma wemeze kimwe n'impamvu.",
          title: "Gukora isesengura ry'ibyo A na B"
        },
        'compare-history': {
          body: 'Kugeranya uko [projects or approaches] yakoze mu [time range] no gukuramo amasomo akiriho.',
          title: "Kugeranya imikorere y'ibyo byashize"
        },
        'summarize-differences': {
          body: 'Gusobanura itandukaniro rikomeye hagati ya [tool 1] na [tool 2] ku [use case] mu ishusho: ubushobozi, igiciro, imbaraga, ibyago.',
          title: "Gusobanura itandukaniro ry'ibikoresho"
        },
        'root-cause': {
          body: "Gusesengura [symptom] no gutandukanya impamvu nyamukuru n'ingaruka. Ku gitekerezo cyose, shyiramo isuzuma rizayirwanya.",
          title: "Gutandukanya impamvu n'ikimenyetso"
        },
        'measure-claim': {
          body: "Icyemezo cyanjye ni [claim]. Sobanura igipimo cy'ukuri kizagaragaza cyangwa kugaragaza, hanyuma gikore kandi usubize nimero.",
          title: 'Guhindura icyemezo mu gipimo'
        },
        'clarify-scope': {
          body: "Mbere yo gushyira mu bikorwa [task], mbaza ibibazo bitanu by'ingenzi bizahindura umushinga.",
          title: 'Sobanura mbere yo kubaka'
        },
        'challenge-assumptions': {
          body: "Tanga buri gihagararo iki gihemura gishinja ku [area]. Shyira ibimenyetso ku ibyo ryemejwe n'ibyo ryabazwe.",
          title: 'Eza ibihishe'
        },
        'whats-missing': {
          body: "Ni iki gik missing hano kugira ngo [goal] iberuhe? Tanga ibibura mu byo by'inyamakuru, ibigerageko, inyandiko n'uburyo bwo kurwanya amakosa, ukabikora separately.",
          title: 'Ni iki bigaragara'
        },
        'decision-record': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: "Andika inyandiko y'ihitamo"
        },
        'second-opinion': {
          body: "Kora nk'umuhinduzi w'ibibazo ku [plan or code]. Ni heho wobyohereza ko by breakage? Ni iki gikoresho gikomeye kurwanya ibyo?",
          title: 'Shakira igitekerezo cya kabiri'
        },
        'plan-my-day': {
          body: "Tanga imirimo itarira muri iki gihugu mu ngaruka z'akazi, uhitamo ibintu bitatu nkwiye gukora uyu munsi, n'umusanzwe wa buri kimwe.",
          title: 'Tegereza umunsi wanjye'
        },
        'summarize-thread': {
          body: "Mucunguza iki kiganiro: ibyemezwe, ibibazo bibigaze, n'iki gikuru. Niba munsi y'imibare 150.",
          title: 'Mucunguza iki kiganiro'
        },
        'draft-reply': {
          body: 'Andika igisubizo ku [message] mu ndimba wanjye: gifshorti, gikoreshe, nta filler. Tanga ikintu kimwe gikuru nkundi gukenera kuribo.',
          title: 'Andika igisubizo'
        },
        checklist: {
          body: "Hindura [goal] ubukoranyamugongo bugaragaza, ukoreshe igipimo ku gikigiti k'icyiciro, kugira ngo nta kimwe gishobora gushyirwa ku byo umeze.",
          title: 'Hindura iki kuba ikiganda'
        },
        'meeting-notes': {
          body: "Hindura aya nkuru ibintu vyo gukora, ukoreshe nyir'ubugenge n'igice gikuru, hanyuma tanga ibisariwe.",
          title: 'Nkuru zihindurwe ibintu vyo gukora'
        },
        'resume-work': {
          body: "Soma imiterere y'iki gihugu ubu, ubwire neza aho twahisemo, ibyo ryemejwe, n'igice gikuru gikuru.",
          title: 'Subira aho twahisemo'
        },
        'find-open-todos': {
          body: "Shakisha iki gihugu kugira ngo TODO, FIXME n'ibandega by'code byatangiye gukora, hanyuma uburagare mu kaga.",
          title: 'Shakira ibisigaye'
        },
        'recap-session': {
          body: "Subiramo isesengura ry'umunsi wanyuma ku [topic]: ibyahinduye ku disiki, ibyo byari gusa byasobanuriwe, n'ibyo bigaragara.",
          title: "Subiramo isesengura ry'umunsi wanyuma"
        },
        'catch-up-changes': {
          body: "Nyereka ibyahinduye muri iki repo kuva ku [date or commit], hanyuma ukoreshe ibintu byahinduye imyitwarire n'ibindi.",
          title: "Kugira amakuru y'ibihindutse"
        },
        'restore-context': {
          body: "Kongera kubaka umwanya wanjye kuri [task] uhereye kuri repo n'inyandiko: icyo gikora, uko gikoreshwa, n'aho kenshi kibura.",
          title: 'Kugarura umwanya wanjye'
        },
        'code-review': {
          body: "Soma impinduka iriho ku bijyanye n'ibibazo, ibice byabuze n'ibizamini bitariho. Tanga raporo ku mpamvu, hamwe n'inyandiko n'umurongo.",
          title: 'Soma kode'
        },
        'implementation-plan': {
          body: "Andika gahunda ntoya yo gushyira mu bikorwa mbere yo guhindura kode: dosiye, intambwe z'ibihinduka, ibyago, n'uko buri intambwe isuzumwa.",
          title: 'Gahunda yo gushyira mu bikorwa'
        },
        'explain-this': {
          body: "Sobanura uko bikora kandi unyereke dosiye zikomeye: aho itangirira, imigendekere y'amakuru, n'igice kitari cyoroshye.",
          title: 'Sobanura iyi kode'
        },
        'write-tests': {
          body: "Andika ibizamini by'ibihinduka bitariho, harimo kimwe gikora nabi mbere yo gukosora. Kora kandi wereke ibisohoka.",
          title: 'Andika ibizamini bitariho'
        },
        'find-bug': {
          body: "Menya impamvu [symptom] ibaho. Tanga igitekerezo kimwe ku gihe, kigerageze cyangwa kicime n'ubushakashatsi, hanyuma uhindure kode.",
          title: 'Menya ikosa'
        },
        'tighten-diff': {
          body: "Gabanya impinduka iyi kugera ku kibazo gito. Erekana ibyo uzasiga n'impamvu.",
          title: 'Bika impinduka ntoya'
        },
        'scaffold-feature': {
          body: "Shyiraho [feature] kuva ku ntangiriro kugeza ku musozo: imiterere y'amakuru, aho itangirira, ibizamini n'inyandiko. Vuga dosiye yose uziye.",
          title: 'Shyiraho igikorwa'
        },
        'write-readme': {
          body: "Andika README kuri uyu mushinga: icyo gikora, uko gikorerwa, uko wemeza ko gikora, n'ibibazo byamenyekanye.",
          title: 'Andika README'
        },
        'api-endpoint': {
          body: "Ongeraho endpoint kuri [resource]: inzira, igenzura, amakosa n'ikizamini kuri buri kimwe. Kurikiza imiterere iriho.",
          title: 'Ongeraho endpoint'
        },
        'ui-component': {
          body: "Shushanya [component] ukoresheje ibikoresho biriho: imiterere yo kwiyongera, ubusa, amakosa n'ibikora, hamwe no kwinjira kuri keyboard.",
          title: "Shushanya igice cy'ubugeni"
        },
        'sample-data': {
          body: "Simbura amakuru y'ukuri kuri [entity]: umurongo 20 ugaragaza ibice by'ibibazo UI igomba kwihanganira.",
          title: 'Simbura amakuru'
        },
        'rename-across': {
          body: "Hindura [old name] ugiye [new name] hose aho hakoreshwa, harimo n'ibizamini, inyandiko n'ibikoresho. Erekana urutonde mbere yo guhindura.",
          title: "Hindura hose mu isoko ry'ikode."
        },
        'extract-function': {
          body: "Soma [block] mu gikorwa gifite izina hamwe n'ikizamini. Bika imyitwarire imwe kandi usobanure impamvu izina ari ryiza.",
          title: 'Soma igikorwa.'
        },
        'migrate-api': {
          body: "Migira [call site] kuri [new API]. Erekana itandukaniro ryose ry'imyitwarire kandi ushyireho ikizamini kuri buri kimwe.",
          title: 'Migira kuri API nshya.'
        },
        'update-deps': {
          body: "Ongeraho [dependency] ku gice gishya cy'ubufatanye, kora igenzura, kandi raporo ibyo byangiritse hamwe n'ikigereranyo cyabikosoye.",
          title: 'Ongeraho ibikoresho.'
        },
        'format-pass': {
          body: "Kora formatter kuri [path] nk'igikorwa cyihariye kugira ngo impinduka ikurikira ibe isomwa. Erekana ko diff ari formatter gusa.",
          title: 'Formatter gusa.'
        },
        'tour-codebase': {
          body: "Ntegereze urugendo rwo gusoma iyi isoko ry'ikode: amafayili atanu asobanura byinshi, mu murongo ukwiye, n'ijambo rimwe kuri buri.",
          title: "Rugendo mu isoko ry'ikode."
        },
        'teach-concept': {
          body: "Nsubiza [concept] utangira n'ibyo nzi ku [related thing], hamwe n'urugero rumwe rwakozwe n'ikibazo kimwe.",
          title: 'Nsubiza igitekerezo.'
        },
        'trace-dataflow': {
          body: "Kurikira [value] kuva aho yinjira mu sisitemu kugeza aho ibikwa kandi igaragara. Vuga buri hop n'ifayili n'igikorwa.",
          title: "Kurikira imigendekere y'ibintu."
        },
        'quiz-me': {
          body: "Kora ikizamini kuri [topic] n'ibibazo bitanu byiyongera, hanyuma usobanure ibyo ntibisobanukiwe.",
          title: 'Kora ikizamini.'
        },
        'reading-list': {
          body: "Ntegereze urutonde ruto rw'ibisoma kuri [topic]: imiterere ya mbere, kuri buri kimwe gisubiza iki kandi kitari cyo.",
          title: "Tegura urutonde rw'ibisoma."
        },
        'profile-hotpath': {
          body: "Kora profiling kuri [path or function] kandi ugaragaze ibiciro bitatu by'ingenzi n'ibimenyetso. Ntukore impinduka kugeza igenzura rikorwa.",
          title: 'Kora profiling ku nzira ikomeye.'
        },
        'reduce-tokens': {
          body: "Gabanya igiciro cy'amagambo ya [prompt or request] ku kigero cya kabiri udakora igihombo ku bice bihindura igisubizo. Erekana mbere n'after.",
          title: "Gabanya igiciro cy'amagambo."
        },
        'cache-plan': {
          body: "Gushushanya cache kuri [call]: urufunguzo, kwangirika, ibyago byo kuba byarageze igihe, n'ikizamini kigaragaza ko gusoma byarageze igihe kitabaho.",
          title: 'Ongera cache'
        },
        'query-tuning': {
          body: 'Kora [query] yihute kandi urangare imigambi mbere hama hama. Nimigambi itahindutse, bivuge hanyuma uhagarare.',
          title: 'Tunganya query'
        },
        'bundle-size': {
          body: 'Sobanura icatumye [bundle] yongerere [size] kandi uyikure utahinduye uko ikora. Hitandukanye uburemere.',
          title: 'Ganza bundle'
        },
        'set-tone': {
          body: "Kuva ubu subiza mu buryo bwa [tone, e.g. blunt and short]. Ibisandura n'ibitabo vy'ishura bigume mu rurimi rw'Icongereza.",
          title: 'Seta uburyo bwo gusubiza'
        },
        'set-format': {
          body: "Subiza utanguye n'ishirizo, hanyuma ushyireze imirongo itarenga itatu ishimangira. Nta mbwiriza, nta na somo ryo mu mpera.",
          title: "Seta imiterere y'ishirizo"
        },
        'define-boundaries': {
          body: 'Ibuka aya mabwiriza kuri uyu mushinga: hama [kora ibi], ntuzigera [ukora ibi]. Bikore utabasubiza.',
          title: "Tegura ibikorwa n'ibitari kwokorwa"
        },
        'remember-context': {
          body: "Bika nk'amakuru adahinduka: [fact]. Yakoreshe mu bihe biza utabasubiza.",
          title: 'Ibuka aya makuru'
        },
        'explain-my-style': {
          body: 'Soma ubutumwa bwanje bwa nyuma usobanure uburyo nkora mu ngingo tanu, hanyuma umbwire ico ukwiye guhindura kugira uherekeze.',
          title: 'Soma uburyo nkora'
        },
        'release-checklist': {
          body: "Andika urutonde rwo kugenzura [version]: ivyo gukomeza, ivyo gutuma bisohoka, ivyo gutangaza, n'ico gituma basubiza inyuma.",
          title: 'Urutonde rwo gusohora'
        },
        'migration-plan': {
          body: "Andika igenamigambi ryo guhindura [change]: urutonde rw'intambwe, ivyo bishobora gukorwa kabiri mu mutekano, n'uko ugenzura intambwe imwe imwe.",
          title: 'Igenamigambi ryo guhindura'
        },
        'test-plan': {
          body: "Andika igenamigambi ryo gukomeza [feature]: ibintu bishobora kubaho, ikizere kimwe kuri buri kimwe, n'ico wari utangurira.",
          title: 'Igenamigambi ryo gukomeza'
        },
        'risk-register': {
          body: "Tegura ibishobora kubaho bibi kuri [plan] utangurire amahirwe yabyo, ingaruka, n'ikimenyetso cya mbere gishobora kugaragara.",
          title: "Urutonde rw'ibishobora kubaho bibi"
        },
        'rollback-plan': {
          body: "Andika igenamigambi ryo gusubiza inyuma [change]: intambwe nyayo zo gusubira inyuma, amakuru agomba kuguma, n'uko umenyereza ko gusubira inyuma vyakoreye.",
          title: 'Igenamigambi ryo gusubira inyuma'
        },
        'debug-repro': {
          body: "Kora ikigereranyo gitoyi cane c'[bug] kandi wereke ko gifata nabi. Nta gukosora imbere y'uko ikigereranyo kizigirwa.",
          title: 'Kora ikigereranyo'
        },
        'read-stacktrace': {
          body: 'Soma iyi stack trace, tangaza frame ya mbere iri iwacu, kandi uvuge ingene code yari imeze ico gihe.',
          title: 'Soma stack trace'
        },
        'flaky-test': {
          body: 'Rondera igituma [test] idahora: ni igihe, state isangijwe canke ibidukikije? Tanga ibimenyetso, hanyuma ukosore icituma.',
          title: 'Tungana test idahora'
        },
        'env-diff': {
          body: "Gereranya ibidukikije aho [thing] ikora n'aho idashobora: verisiyo, inzira, ibihinduka vy'ibidukikije, uburenganzira.",
          title: 'Gereranya ibidukikije'
        },
        'recover-state': {
          body: 'Iyi state yatomboye: [symptom]. Menya ivyagumyeho, bishire mu backup, hanyuma ukosore intambwe imwe yizigirwa ku yindi.',
          title: 'Garura state yatomboye'
        }
      }
    }
  },
  statusStack: {
    agents: 'Abakora',
    running: 'Baragendeka',
    stop: 'Hagarika',
    dismiss: 'Funga',
    coding: {
      title: 'Igiti cya kazi',
      noBranch: 'Nta muganda',
      detached: 'Ibyitandukanye',
      clean: 'Kubiyagiramo',
      review: 'Kugenzura',
      close: 'Funga',
      openChanges: 'Fungura imirongo',
      openFile: 'Fungura idosi',
      stage: 'Shyiramo',
      unstage: 'Kurushya',
      stageAll: 'Shyira byose',
      viewAsTree: 'Reba nk’igiti',
      viewAsList: 'Reba nk’urugongo',
      revert: 'Subiriza',
      revertAll: 'Subiriza byose',
      revertConfirm: 'Urutare imirongo y’idosi iki hano ubushe ku buryo bwakwinjizwe? Ibi ntibishobora guhindurwa.',
      revertAllConfirm:
        'Urutare buri mwiri w’ihinduko ubushe imyandikire ku buryo bwakwinjizwe? Ibi ntibishobora guhindurwa.',
      staged: 'Bishyizwemo',
      noChanges: 'Nta mirongo',
      notRepo: 'Iyi ndi nta mudzindzi wa Git',
      noDiff: 'Nta ndiffashobora kweretsewa',
      scopeUncommitted: 'Nta kwinjizwe',
      scopeBranch: 'Ishami',
      scopeLastTurn: 'Ihera',
      commit: 'Gitsa',
      commitAndPush: 'Gitsa no kushyereza',
      commitPlaceholder: 'Ubutumwa (⌘↵ kugitsa)',
      generateCommitMessage: 'Tunganya ubutumwa bwa gitsa',
      stopGenerating: 'Hagarika kutunganya',
      createPr: 'Shyiramo PR',
      openPr: 'Fungura PR',
      ghMissing: 'Shyiramo GitHub CLI (gh) wangire kugira ngo ufungure PR',
      agentShip: 'Saba OpenAmer afungure PR',
      agentShipPrompt:
        "Rebura ibintu bigezweho, bigitsa n'ubutumwa bwa conventional-commit bukurikira ibintu byose, ushyere muganda, wfungure pull request.",
      newBranch: 'Muganda mushya',
      worktrees: "Ibiro by'akazi",
      changed: count => `${count} vyahinduwe`,
      ahead: count => `${count} imbere`,
      behind: count => `${count} inyuma`,
      branchOffFrom: base => `Rema ishami rishasha uhereye kuri ${base}`,
      switchTo: branch => `Hindukira kuri ${branch}`,
      switchFailed: branch => `Ntivyashobotse guhindukira kuri ${branch}`
    },
    background: count => `${count} Inyuma`,
    subagents: count => `${count} Umukozi w'inyongera${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ibikorwa ${done}/${total}`,
    exit: code => `sohoka ${code}`
  },
  updates: {
    stages: {
      idle: 'Twitegereza…',
      prepare: 'Twitegereza…',
      fetch: 'Twikura…',
      pull: 'Turi hafi…',
      pydeps: 'Tuzereza…',
      update: 'Tuvugurura OpenAmer…',
      rebuild: "Tuzenga porogaramu y'desktop…",
      restart: 'OpenAmer iko kigarukirwa…',
      done: 'Kohereza kwarimwe',
      manual: 'Kohereza mu terminali yawe',
      guiSkew: 'Kohereza porogaramu ya desktop',
      error: 'Kohereza kzahitsi'
    },
    checking: 'Ibindi byo kohereza biribukwa…',
    checkFailedTitle: 'Twaburabura kohereza',
    tryAgain: 'Ongera ugerageze',
    notAvailableTitle: 'Nta kohereza ibikwiye',
    unsupportedMessage: "Uburyo bw'ubu OpenAmer ntibwobwira imbere mu porogaramu.",
    connectionRetry: 'Kugenzura ihoshe yawe hanyuma wongere ugerageze.',
    latestBody: 'Uburikwiye ihera.',
    latestBodyBackend: "Serere ya nyuma ikoresha uburyo bw'ihera.",
    allSetTitle: 'Byose birimwo',
    availableTitle: 'Kohereza gushasha kirabikwa',
    availableBody: "Uburyo gushasha bw'OpenAmer buye gusunika.",
    availableTitleBackend: "Kohereza k'iserere ya nyuma kirabikwa",
    availableBodyBackend: "Uburyo gushasha bw'iserere ya nyuma y'OpenAmer iyegeranyijwe buye gusunika.",
    availableBodyNoChangelog:
      "Uburyo gushasha buye gusunika. Ibisobanuro by'uburyo ntibiboneka kuri ubu buryo bwo gushyira.",
    updateNow: 'Kohereza ubu',
    applyStatus: {
      noReturn:
        'Serivisi ya backend ntacyo ntakabuka kumurongo. Umugenzu ntushobora kuba warangiye — rebeka mudobare wa backend.',
      preparing: 'Guhindura backend…',
      pulling: 'Backend irahindurwa…',
      restarting: 'Backend irongera gufungurwa kugira ihindurwe…',
      notAvailable: "Nta guhindura kw'iyi backend kwabonetse.",
      failed: 'Guhindura backend kwarashize.'
    },
    appErrors: {
      updateLocked:
        "Umugenzu wahisizwa: idirumbura ya OpenAmer indi cyangwa terminal ivuga openamer irifashe iryariro ry'OpenAmer ku muganda. Funga hanyuma ugerageze.",
      updateFailed: 'Umugenzu ntwarangiye. Nta mpungenge — ntacyo byari bByagiye. Ugaruke ushobora kugerageza ubu.'
    },
    maybeLater: 'Hari aho hoba hanyuma',
    moreChanges: count => `+ haracari ibindi ${count} vyahinduwe${count === 1 ? '' : 's'} birimwo.`,
    manualTitle: 'Vugurura ukoresheje terminal yawe',
    manualBody:
      "Washizeho OpenAmer ukoresheje umurongo w'amabwirizwa, rero n'ivugurura rikorerwa ngaho nyene. Shira ibi muri terminal yawe:",
    manualPickedUp: 'OpenAmer izokoresha verisiyo nshasha ubutaha igihe uzoyifungura.',
    guiSkewTitle: 'Vugurura porogaramu ya mudasobwa',
    guiSkewBody:
      "Backend yavuguruwe, ariko iyi paki y'porogaramu ya mudasobwa ntiyahinduwe. Vugurura canke wongere ushire OpenAmer yo kuri mudasobwa (AppImage / .deb / .rpm yawe) kugira ihure n'iyo nshasha.",
    copy: 'Koporora',
    copied: 'Byakoporowe',
    done: 'Byarangiye',
    applyingBody:
      'Igikoresho kivugurura OpenAmer gikora mu idirisha ryayo, hanyuma iyo birangiye gifungura OpenAmer mu buryo bwikora. Ntukongere kwifungurira OpenAmer mu gihe kivugurura.',
    applyingBodyBackend:
      'Backend iri kure iriko iravugurura kandi izosubira gutangira. OpenAmer yongera kwihuza mu buryo bwikora iyo isubiye.',
    applyingClose: 'Iri dirisha rizofunga mu gihe ivugurura rikora, hanyuma OpenAmer izongera kwifungura yonyene.',
    errorTitle: 'Ivugurura ntiryaranangiye',
    errorBody: 'Nta mpungenge — nta kintu cabuze. Ushobora kongera ugerageze ubu.',
    notNow: 'Oya ubu'
  },
  install: {
    stageStates: {
      pending: 'ITEgereza',
      running: 'GUTEGURA',
      succeeded: 'RANGIJE',
      skipped: 'CYARAHITWA',
      failed: 'YAKANGAYE'
    },
    oneTimeTitle: 'OpenAmer ikeneye kwinjizwa rimwe',
    installCommand: 'Amagambo yo kwinjiza',
    copyCommand: 'Amagambo yo koporora',
    viewDocs: 'Reba ibitabo byo kwinjiza',
    installTo: 'Bizajya kwinjizwa kuri',
    retryAfterRun: 'Nkusobye — gerageza ubu',
    setupChoiceTitle: 'Shyira OpenAmer Desktop mu bikorwa',
    setupChoiceDesc:
      "Huza porogaramu kuri OpenAmer gateway ukaba wakurikirana, cyangwa wambuke OpenAmer ku muremure w'iki g-computer.",
    connectExistingTitle: 'Huzamo ku OpenAmer ibari',
    connectExistingShort: 'Huzamo ibari',
    connectExistingDesc:
      "Koresha backend iri kure ukoresheje token y'umushinga cyangwa wiyinjira mu browser. Nta kwinjizwa k'aho ku muganda kuza gukaba.",
    installLocalTitle: 'Winjize OpenAmer ku muganda',
    incompleteTokenTest: "Injiza umugtokeni w'ihataranyiriro mbere yo kugerageza iki gitegezo.",
    testConnection: 'Gerageza ihuso',
    applyRemote: 'Garagaza kandi uhuhe',
    backToSetup: 'Subira inyuma',
    failedTitle: 'Kwinjizwa ntibyabere',
    settingUpTitle: 'Gutegeza OpenAmer Agent',
    finishingTitle: 'Gucyereza',
    failedDesc:
      "Urimwe mu mad steps yo kwinjizwa ntibyabere. Muri Windows, ibi bishoboka niba OpenAmer CLI igi runzwe cyangwa instance y'ikora iri ku mushakiro. Funda OpenAmer instances zose ziriho kandi ugaruke. Reba amakuru aha hasi cyangwa inyandiko y'ikora kugira ngo ubone umwambo wuzuye.",
    activeDesc:
      "Ibi ni igisengezo kimwe gusa. Ihinstaller ya OpenAmer iratwara dependencies kandi ikategura mashine yawe. Ibirangizamo by'ubukere bitarasubiramo iki gisengezo.",
    fetchingManifest: "Kubara imyidaho y'ihinstaller...",
    error: 'Ikosa',
    hideOutput: "Hisha ibisohotsa by'ihinstaller",
    showOutput: "Show ibisohotsa by'ihinstaller",
    noOutput: 'Nta bisohotsa bitaraboneka.',
    cancelling: 'Hagarika...',
    cancelInstall: 'Hagarika uwinjizwa',
    transcriptSaved: 'Umwambo wuzuye wabitsi kuri',
    copiedOutput: 'Byabitsi!',
    copyOutput: 'Copy ibisohotsa',
    reloadRetry: 'Subiramo maze ugerageze',
    installLocalDesc:
      'Kurikiriza OpenAmer, uhindure imbereko ya Python ye, hanyuma ukorose backend kuri kompyuta yawe.',
    localStartUnavailable: "Ubutumiro bw'umucungiiro wa hase ntiyabura. Subiramo OpenAmer Desktop wongere uko.",
    remoteSetupTitle: "Huza n'OpenAmer eyebera",
    remoteSetupDesc:
      "Injiza URL y'umunyereza wawe. OpenAmer Desktop izobona niba ari gukenera ikigambukiro cyangwa kwinjira kuri browser.",
    remoteUrlTitle: "URL y'umunyereza",
    remoteUrlDesc: "Koresha URL ishingiye y'umunyereza wa OpenAmer, ibikubiyemo https:// igihe uko ari kure.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Gurikisha uburyumexanga bw'umunyereza...",
    probeError: "Ntitubone umunyereza wa OpenAmer w'urwo.",
    identityProvider: "umucungwa w'uwukamak",
    authTitle: 'Uburenganzira',
    authSignedIn: 'Kwinjira kuri browser byarangiye.',
    connected: 'Yahujwe',
    signIn: 'Injira',
    enterUrlFirst: "Samba URL y'umunyereza mbere.",
    signInIncomplete: "Idirisho ry'okwinjira ryarafunganye mbere yo kurangira uburyumexanga.",
    tokenTitle: 'Ikigambukiro cya kiganiro',
    tokenDesc: "Shyiramo ikigambukiro cya kiganiro uko kiri mu idosiye .env y'umunyereza wikurikira.",
    pasteSessionToken: 'Shyiramo ikigambukiro cya kiganiro',
    incompleteSignInTest: 'Injira mbere yo kugerageza umunyereza wuzuzwe na OAuth.',
    unsupportedDesc: platform =>
      `Gushira mu bikoresho bwa mbere bidashikirikana ntibishoboka kuri ${platform} ubu. Fungura Terminal hanyuma ukoreshe itangazo riri hano, hanyuma ufungure iki gikoresho. Inzira zikurikira zizabanza iki kintu.`,
    authNeedsOauth: provider => `Yinjira na ${provider} mbere yo kugerageza iki gateway.`,
    signInWith: provider => `Yinjira na ${provider}`,
    testSucceeded: (baseUrl, version) => `Yishutse na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} kuri ${total} vyashize`,
    currentStage: stage => ` -- ubu: ${stage}`,
    lines: count => `${count} umurongo${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Tukotegura kukubika OpenAmer Agent',
    headerDesc: "Uhuza umushinga w'ihindano kugira ngo ukoze ikiganiro. Amahitamo menshi gifatika gusa kumwe.",
    preparingInstall:
      'OpenAmer irarangije iyinjirizano. Ibisanzwe biragera um minute imwe gusa ku kwandikwa kwa mbere.',
    starting: 'Gutangira OpenAmer…',
    lookingUpProviders: "Turahisaka umushinga w'ihindano...",
    collapse: 'Funganya',
    otherProviders: 'Abandi bashushinga',
    haveApiKey: "Ndi n'uwunyoro wa API",
    chooseLater: 'Nzatoho umushinga nyuma',
    recommended: 'Wakamezweho',
    connected: 'Uhuze',
    featuredPitch:
      "Ubutumwa bumwe, imodoka 300+ z'ihindano by'imbere — uburyo bw'inzira bwakamezweho bwo gukoresha OpenAmer",
    fireworksPitch: "API y'ihindano y'akarobuku — ibihindano by'imbere bisanzwe na Fireworks",
    openRouterPitch: "Uruhindu rumwe, imodoka n'imyaka — ahitamo ryakamezweho",
    apiKeyOptions: {
      fireworks: {
        short: "API y'ihindano y'akarobuku",
        description: 'Ufitemo mwiza ku bimodeli bisanzwe na Fireworks AI.'
      },
      openrouter: {
        short: 'Uruhindu rumwe, imodoka nyinshi',
        description: "Abihindano n'imyaka bisanzwe n'uruhindu rumwe. Hitamo ryakamezweho ku bintu bijyayo."
      },
      openai: {
        short: "Amamodeli akin'GPT",
        description: "Ufitemo mwiza ku bimodeli by'OpenAI."
      },
      gemini: {
        short: 'Imyidugudu ya Gemini',
        description: 'Ubonekano buhumiro ku imyidugudu ya Google Gemini.'
      },
      xai: {
        short: 'Imyidugudu ya Grok',
        description: 'Ubonekano buhumiro ku imyidugudu ya xAI Grok.'
      },
      local: {
        short: 'wicurukiye',
        description:
          'Yerekeza OpenAmer ku ikiganza kimurongo cyangwa gicurukiye gikora nk’OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Subira ku kwinjira',
    getKey: 'Reba agoko',
    replaceCurrent: 'Simbura ikigiti gihari',
    pasteApiKey: 'Shyiramo agoko k’API',
    localApiKeyPlaceholder: 'Agoko k’API (optional — gusa niba ikiganza cyawe gikenera kimwe)',
    couldNotSave: 'Ntibashobora gubika ubugenzinyezi.',
    connecting: 'Guhuza',
    update: 'Updateza',
    flowSubtitles: {
      pkce: 'Ivwugura inyuma wanyu kugira ngo winjire, hanyuma ugaruke hano',
      device_code: 'Ivwugura urwandeko rw’uguhemangano mu browser yawe — OpenAmer ihuza byishimye',
      external: 'Injira rimwe mu terminal yawe, hanyuma ugaruke kugira ngo ubonere'
    },
    signInFailed: 'Kwinjira ntibwashobora. Ogaruke.',
    pickDifferentProvider: 'Hitamo provider itandukanye',
    authorizeThere: 'Erega OpenAmer uburenganzira huri.',
    copyAuthCode: "Kandikiza koodi y'uburimbu hanyuma uyishyire hano.",
    pasteAuthCode: "Shyiramo koodi y'uburimbu",
    reopenAuthPage: "Fungura kongera urupapuro rw'uburimbu",
    reopenSignInPage: "Fungura kongera urupapuro rw'winjira",
    waitingAuthorize: 'Turategereza ngo wemere...',
    signedIn: 'Nwinjire',
    reopenVerification: "Fungura kongera urupapuro rw'kugenzura",
    copy: 'Kandikiza',
    defaultModel: "Modelo y'umugwira",
    freeTier: 'Gahinga bwa gratis',
    free: 'Gratis',
    change: 'Hindura',
    startChatting: 'Tangira',
    startingSignIn: provider => `Gutangira kwinjira kuri ${provider}...`,
    verifyingCode: provider => `Kugenzura kode yawe na ${provider}...`,
    connectedProvider: provider => `${provider} yahujwe`,
    connectedPicking: provider => `${provider} yahujwe. Turatora ikitegererezo gisanzwe...`,
    signInWith: provider => `Injira ukoresheje ${provider}`,
    openedBrowser: provider => `Twafunguye ${provider} muri burawuza yawe.`,
    autoBrowser: provider =>
      `Twafunguye ${provider} muri burawuza yawe. Yemerera OpenAmer aho, uce uca uhuza na yo — nta co ukeneye gukopa canke gushiramwo.`,
    externalPending: provider =>
      `Injira muri ${provider} ukoresheje CLI yayo. Koresha iri tegeko muri terminal, hanyuma ugaruke uhitemwo "Narafise injira":`,
    deviceCodeOpened: provider => `Twafunguye ${provider} muri burawuza yawe. Injiza iyi kodeyo aho:`,
    pro: "Y'umwuga",
    price: (input, output) => `${input} mu / ${output} hanze kuri Mtok`,
    docs: provider => `Inyandiko za ${provider}`
  },
  modelPicker: {
    title: 'Hindura modelo',
    current: 'ukoresha:',
    unknown: '(kitazwi)',
    search: "Shakisha abagabi n'amodelo...",
    noModels: 'Nta modelo yabonetse.',
    addProvider: 'Ongerako umugabi',
    loadFailed: 'Ntituniro gufungura imodoka',
    noAuthenticatedProviders: "Nta ushinzwe w'uwemerekanwa.",
    pro: 'Ubutumwa',
    proNeedsSubscription: "Imodoka z'ubutumwa zifunika kwiyandikishwa kwa OpenAmer kugura.",
    free: 'Busa',
    freeTier: "Urwego rw'busa",
    priceTitle: "Ibiciro by'ikigereza / ikisohoka kuri miliyoni token",
    wasPrice: 'yari'
  },
  modelVisibility: {
    title: 'Imodoka',
    search: 'Shakisha imodoka',
    noAuthenticatedProviders: "Nta ushinzwe w'uwemerekanwa.",
    addProvider: 'Ongeramo ushinzwe…'
  },
  shell: {
    windowControls: "Ibirango by'nyiraba",
    paneControls: "Ibirango by'ipane",
    appControls: "Ibirango by'porogaramu",
    modelMenu: {
      search: 'Shakisha imodoka',
      noModels: 'Nta modoka yabonetse',
      editModels: 'Hindura imodoka…',
      refreshModels: 'Tongera imodoka',
      fast: 'Byihuse'
    },
    modelOptions: {
      noOptions: 'Nta amahitamo kuri uyu modeli',
      options: 'Amahitamo',
      thinking: 'Gufuza',
      fast: 'Vuba',
      effort: 'Ikigiro',
      minimal: 'Gufunganya',
      low: 'Nke',
      medium: 'Hagati',
      high: 'Nzego',
      xhigh: 'Nzego cyane',
      max: 'Cyane',
      ultra: 'Ndangije',
      updateFailed: "Ishindura ry'amahitamo ry'umodeli ryanakwihishe",
      fastFailed: "Ishindura ry'uburyo bwa vuba ryanakwihishe"
    },
    gatewayMenu: {
      gateway: 'Ikigateway',
      connected: 'Ihuza',
      connecting: 'Ihuza',
      offline: 'Nariho interineti',
      inferenceReady: 'Isesengura bibereye',
      inferenceNotReady: 'Isesengura ntibibereye',
      checkingInference: 'Kugenzura inference',
      disconnected: 'Nagiye',
      openSystem: "Fungura urwandora rw'ubugenge",
      recentActivity: 'Ibikora vizi vya mbere',
      viewAllLogs: 'Reba ibinyandiko byose →',
      messagingPlatforms: "Imyanya y'ihumanaho",
      connection: label => `Ukwihuza: ${label}`
    },
    approvalMode: {
      title: 'Uburyo bwo kwemera',
      manual: 'Intoki',
      manualDescription: "Baza imbere y'ibikorwa bisaba kwemera",
      smart: 'Buhanga',
      smartDescription: 'Assess ibikorwa ubikora neza unabaza igihe ukeneye',
      off: 'Kumbana',
      offDescription: 'Gutanga nta ibibazo byo kwemera',
      ariaLabel: mode => `Uburyo bwo kwemeza: ${mode}`
    },
    statusbar: {
      unknown: 'Kitazwi',
      restart: 'Ongera',
      update: 'Garagaza',
      updateInProgress: 'Garagaza irimo',
      closeCommandCenter: "Funga Centre y'Command",
      openCommandCenter: "Fungura Centre y'Command",
      showTerminal: 'Egaragaza terminali',
      hideTerminal: 'Hunga terminali',
      gateway: 'Umusango',
      gatewayReady: 'Bifashike',
      gatewayNeedsSetup: 'Bimomba gushyira',
      gatewayChecking: 'Biga',
      gatewayConnecting: 'Bishyikiza',
      gatewayOffline: 'Buri',
      gatewayRestarting: 'Bikonguruka…',
      gatewayTitle: "Imimererekano y'umusango w'ubuhanuzi wa OpenAmer",
      agents: 'Abakiriya',
      closeAgents: 'Funga abakiriya',
      openAgents: 'Fungura abakiriya',
      cron: 'Kroni',
      openCron: 'Fungura akazi ka Kroni',
      webhooks: 'Vhooki',
      openWebhooks: 'Fungura vhooki',
      starmap: "Ishusho ry'ibibazo",
      openStarmap: "Fungura ishusho ry'ibibazo",
      turnRunning: 'Gutangira',
      currentTurnElapsed: "Igihe cy'ivuga rimaze",
      contextUsage: 'Ubutumiro',
      contextUsagePanel: {
        categories: {
          conversation: 'Ikiganiro',
          memory: 'Kubibira',
          rules: 'Amategeko',
          skills: 'Ubushakobe',
          subagent_definitions: "Amategeko y'abakoresha b'abafashanyayo",
          system_prompt: "Ikibazo ry'ubugenge",
          tool_definitions: "Amategeko y'ibikoresho",
          mcp: 'MCP'
        },
        empty: 'Nta butumiro buhari',
        loading: 'Biratangira…',
        title: 'Ubutumiro',
        percentFull: percent => `${percent}% byuzuye`,
        tokenSummary: (used, max) => `${used} / ${max} Amatokeni`
      },
      openContextUsage: "Open ubutumiro bw'icyo gikoreshojwe",
      session: 'Umukoro',
      runtimeSessionElapsed: 'Igihe umukoro wamaze',
      yoloOn: 'YOLO irimo — ibyemereza ibintu binyoze byose. Kanda kuyihindura. Shift+click iyihindura hose.',
      yoloOff: 'YOLO ntirimo — kanda kuyibyemereza ibintu binyoze byose. Shift+click iyihindura hose.',
      modelNone: 'nta kimwe',
      noModel: 'nta modele',
      switchModel: 'Hindura modele',
      openModelPicker: "Fungura umuhengezi w'umodeli",
      modelPinned: "wabishwewe na wowe; ibiganiro bigaisha bikoresha iki k'ubwa ikisanzwe",
      commitsBehind: (count, branch) => `${count} ihinyuma ya ${count === 1 ? '' : 's'} commit${branch}`,
      desktopVersion: version => `OpenAmer Desktop verisiyo ya ${version}`,
      backendVersion: version => `Inyuma v${version}`,
      clientLabel: version => `Umukiriya v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kure: ${host}`,
      connectionCloud: host => `Ibicu: ${host}`,
      connectionCloudTooltip: host => `Wahujwe n'ibicu vya OpenAmer kuri ${host} · kanda ugenzure`,
      connectionSshTooltip: host => `Wahujwe kuri ${host} biciye kuri SSH · kanda ugenzure`,
      connectionRemoteTooltip: host => `Wahujwe n'inyuma yo kure kuri ${host} · kanda ugenzure`,
      backendLabel: version => `inyuma v${version}`,
      commit: sha => `Icyemezo ${sha}`,
      branch: branch => `Ishami ${branch}`,
      subagents: count => `${count} umukozi muto${count === 1 ? '' : 's'}`,
      failed: count => `${count} byananiranye`,
      running: count => `${count} birakora`,
      modelTitle: (provider, model) => `Icyitegererezo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Umusidebar ukuryu',
    panelsAria: "Amabwiriro y'umusidebar ukuryu",
    files: 'Sisitemu ya faili',
    terminal: 'Teriminali',
    noFolderSelected: 'Ntafolda yatoranyijwe',
    changeCwdTitle: "Hindura ifasi y'akazi",
    remotePickerTitle: 'Hitamo folda ya kure',
    remotePickerDescription: 'Rebeza amafolda ku backend iyarihuye.',
    remotePickerSelect: 'Toranya folda',
    openFolder: 'Fungura folda',
    refreshTree: 'Oza umuhengerereko',
    collapseAll: 'Funda amafolda yose',
    previewUnavailable: 'Igaragaza ntibishoboka',
    noProjectTitle: 'Nta projeki',
    noProjectBody: "Fungura projeki kugira ngo urebe amafayili yaayo ureshe inkeka z'ihinduko.",
    noProjectOpen: 'Nta projeki igafunguwe',
    noDiffs: 'Nta ndiff',
    unreadableTitle: 'Ntibishoboye kurengwa',
    emptyTitle: 'Buto',
    emptyBody: 'Uyu folderi ni buto.',
    treeErrorTitle: "Ikosa ry'umuti",
    treeErrorBody: "Umuti w'ibibazo wabo amakosa igaragaza uyu folderi.",
    tryAgain: 'Ongera ugerageze',
    loadingTree: "Ikaragaza umuti w'ibibazo",
    loadingFiles: 'Ikaragaza ibibazo',
    terminalHide: 'Ihide terminaa',
    terminalsAria: 'Terminaa',
    terminalNew: 'Terminaa nshya',
    terminalCloseOthers: 'Funga izindi',
    terminalCloseAll: 'Funga byose',
    addToChat: 'Ongera muri chat',
    folderTip: cwd => `${cwd} — kanda uhindure ububiko`,
    couldNotPreview: path => `Ntivyashobotse kuraba mbere ${path}`,
    unreadableBody: error => `Ntivyashobotse gusoma ubu bubiko (${error}).`
  },
  preview: {
    tab: 'Igaragaza',
    closeOthers: 'Funga izindi',
    closeToRight: 'Funga ibikuru',
    closeAll: 'Funga byose',
    closePane: "Funga agapfukamunwa k'igaragaza",
    loading: 'Ikaragaza igaragaza',
    unavailable: 'Igaragaza ntibishoboka',
    overwrite: 'Simuma',
    discardReload: 'Sareka & funyereza',
    console: {
      deselect: 'Hindura intumbero',
      select: 'Hitamo intumbero',
      copyFailed: 'Ntitashobora kukoporora inyandiko ya console',
      copyEntry: 'Koporora intumbero iyi',
      sendEntry: 'Ohereza intumbero iyi kuri chat',
      resize: 'Badabura ukurasa kwa console yo kureba',
      title: 'Console yo kureba',
      sendToChat: 'Ohereza kuri chat',
      copySelected: 'Koporora byabonywe kuri clipboard',
      copyAll: 'Koporora byose kuri clipboard',
      copy: 'Koporora',
      clear: 'Cangura',
      empty: 'Ntabutumwa kuri console buhari.',
      promptHeader: 'Console yo kureba:',
      sentTitle: 'Byohowerejwe kuri chat',
      messages: count => `${count} ibimenyetso bya console`,
      selected: count => `${count} byahiswemo`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} yongerwaho mu mwanditsi`
    },
    web: {
      appFailedToBoot: 'Porogaramu yo kureba ntishobora gutangira',
      serverNotFound: 'Serivisi ntibonekere',
      failedToLoad: 'Yo kureba ntishobora kurikizwa',
      tryAgain: 'Ongera kandi',
      restarting: 'OpenAmer iratangira kongera...',
      askRestart: 'Saba OpenAmer gutangira seriveri',
      restartingTitle: "Seriveri y'igaragaza itangira kongera",
      restartingMessage: "OpenAmer ikora ino ndangurande. Reba konsooli y'igaragaza kugira ngo ubumenyengeze.",
      restartFailed: 'Kongera seriveri ntibwaboye',
      hideConsole: "Funda konsooli y'igaragaza",
      showConsole: "Eka konsooli y'igaragaza",
      hideDevTools: "Funda DevTools y'igaragaza",
      openDevTools: "Fungura DevTools y'igaragaza",
      unknownError: 'Akabazo kitagarijwiye',
      restartedTitle: "Seriveri y'igaragaza yongereye",
      reloadingNow: 'Iriba igaragaza muri ubu.',
      restartFailedTitle: 'Kongera igaragaza ntibwaboye',
      restartFailedMessage: 'OpenAmer nashobora gutangira seriveri.',
      stillWorking:
        "OpenAmer ikiyakora, kuri nta n'umusanzwe w'uko kongera kwagenze. Ubutumwa bw'iseriveri bushobora kukora imbere.",
      workspaceReloading: "Ahantu'akazi kahindutse, igaragaza iratangira kriba",
      moduleMimeDescription:
        "Ubutumwa bw'amodulo butangikwa bwoko MIME ty'amakosa. Ubu kukwera ko seriveri y'ibintu isangikira y'ihocheza Vite/React aho imfashanyiriza y'umushinga w'umusanzwe.",
      unreachableDescription: "Ipaji y'igaragaza ntishobora kugera.",
      fallbackTitle: 'Igaragaza',
      lookingRestart: taskId => `OpenAmer irashaka server yo kwerekana kugirango irindire (${taskId})`,
      startRestartFailed: message => `Ntashoboye gutangiza kongera gutangiza server: ${message}`,
      finishedRestarting: message =>
        `OpenAmer yatejeho kongera gutangiza server yo kwerekana${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kongera gutangiza server byanze: ${message}`,
      fileChanged: url => `Ifishi yahindutse, irongera kwerekana: ${url}`,
      filesChanged: (count, url) => `${count} ihinduka ry'ifishi, irongera kwerekana: ${url}`,
      watchFailed: message => `Ntivyashobotse kugenzura dosiye y'iboneza: ${message}`,
      loadFailedConsole: (code, message) => `Kupakira byanze${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fungura ${url}`
    },
    opening: 'Gufungura...',
    hide: 'Hisha',
    openPreview: 'Fungura iteka',
    openInBrowser: 'Fungura murubuga',
    linkHint: "⌘/Ctrl-kanda kugira n'agace k'iteka",
    sourceLineTitle: "Kanda kugira uhitemo · shift-kanda kugira kongeranya · kucereza k'uwandishi",
    source: 'ISUMO',
    renderedPreview: 'ITEKA',
    diff: 'IMPAMANA',
    unknownSize: 'Ubuso bumaze busanzwe',
    binaryTitle: "Iki gusa nk'ishakaza dosiye ya binaire",
    largeTitle: 'Dosiye iki ni kinene',
    previewAnyway: 'Reba nanyazo',
    truncated: 'Ikigero cya 512 KB kiragonywa.',
    noInlineTitle: 'Nta iteka imbere',
    edit: 'Hindura',
    editing: 'Kohindura',
    unsavedChanges: 'Impamana zidakarengurwa',
    diskChangedTitle: 'Dosiye yahindukye ku disiki',
    diskChangedBody: "Dosiye iki yahindukye kuva wamaze ukayifungura. Uyimurishe n'ibikore nwawe, wongere uyihunze?",
    closeTab: label => `Funga ${label}`,
    binaryBody: label => `Kuraba mbere ${label} bishobora kwerekana inyandiko idasomwa.`,
    largeBody: (label, size) => `${label} ni ${size}. OpenAmer izerekana gusa 512 KB ya mbere.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ashobora gukomeza kwiyongeraho nk'ibikubiyemo.`,
    saveFailed: message => `Ntashoboye kubika: ${message}`
  },
  zones: {
    showHeader: 'Eza ibikandiro',
    hideHeader: 'Bika ibikandiro',
    minimize: 'Gukuramoza',
    restore: 'Garukiranya',
    closeRunningTitle: 'Funga ipaji rirangira?',
    closeRunningBody:
      'Iki kiganiro kigikora kikaza (cyangwa kirategereza igisabo cyawe). Kufunga ipaji kuhisha ariko — umuganiro ubuka amakuru yayo, kandi ishobora kongera kuguruka mu nkofa.',
    closeRunningConfirm: 'Funga ipaji',
    closeOthers: 'Funga ibindi',
    closeToRight: 'Funga ibyo ku buryo',
    closeAll: 'Funga byose',
    newSessionTab: "Ipaji nshya y'umuganiro",
    dirUp: 'hejuru',
    dirDown: 'hasi',
    dirLeft: "impande y'ibumwe",
    dirRight: "impande y'iburyo",
    pluginDisabledBody: 'Ona ukayungure mu Ibigenzwa → Ibyemereza kugira ngo ipane iragaruke.',
    editTitle: 'Imyitandanyanya',
    editHint:
      "Hitamo imyitandanyanya, cyangwa uhitamo ipane ujyure hagati y'ahoze. Shyira inyuma ku buto y'umuhande ku gice kugira ngo ukibice.",
    reset: 'Seta',
    templates: 'Imyaka',
    custom: 'Byabigishawe',
    newGridLayout: 'Ubumwe bwa grid rushya',
    saveCurrentAs: "Bika uvwondo ukuriho nk'ishushanyo",
    nameLayoutPlaceholder: 'Eta iki vumo…',
    zoneEditorTitle: "Muhinduzi w'imizone",
    editorHintPre: 'Kanda kugabanya ·',
    editorHintPost:
      ' ihindura umurongo · kwegura unyuze mu duce kugira ngo uhuze · kwegura impande zisangiwe kugira ngo uhindure ingano',
    templateColumns: 'Amajyambu',
    templateRows: 'Imirongo',
    templateGrid: 'Imbaraga',
    templatePriority: 'Ubuteganyuza',
    saveApply: 'Bika & ishyireho',
    notExpressible: "Ubuvumo bw'uyu bwikoranye (nk'umushinga) — ntibushobora kuvikirwa nk'igabanyika ry'imbabare",
    split: dir => `Tandukanya ${dir}`,
    move: dir => `Imura ${dir}`,
    pluginDisabled: pluginId => `Umugereka "${pluginId}" wahagaritswe`,
    missingPane: paneId => `ikigabane kibura: ${paneId}`,
    deletePreset: name => `Siba ${name}`,
    zoneTag: index => `akarere ${index}`,
    mergeZones: count => `Huza uturere ${count}`,
    customZoneName: count => `Akarere kihariye ${count}`,
    layoutNamePlaceholder: fallback => `Izina ry'imiterere (${fallback})`,
    zoneCount: count => `${count} ibice`
  },
  assistant: {
    thread: {
      loadingSession: "Ikarashe y'akiganiro",
      showEarlier: 'Egaragaza ubutumwa bwo kambere',
      loadingResponse: 'OpenAmer iratangira igisubizo',
      thinking: 'Ikitekereza',
      copy: 'Koporora',
      refresh: 'Kura',
      moreActions: 'Ibikorwa byinshi',
      branchNewChat: 'Ganda mu kiganiro gishya',
      dismissError: 'Suhiriza ikosa',
      readAloudFailed: 'Soma ijwi: byabageze',
      preparingAudio: 'Gutegura amajwi...',
      stopReading: 'Hereza gusoma',
      readAloud: 'Soma ijwi',
      editMessage: 'Hindura ubutumwa',
      expandMessage: 'Bunura ubutumwa',
      scrollToBottom: 'Zamuka hasi',
      stop: 'Hereza',
      restorePrevious: "Subiriza ikigero cy'umwanzu",
      restoreCheckpoint: 'Subiriza ikigero',
      restoreFromHere: 'Subiriza ikigero — uhindure gutangira ku butumwa buno',
      restoreTitle: 'Subiriza kuri iki gero?',
      restoreBody: 'Byose ukurikira butumwa buno bishyirizwa mu kiganiro, kandi butumwa bwongera gukora aha.',
      restoreConfirm: 'Subiriza kandi wongere',
      restoreNext: 'Subiriza ikigero gikurikira',
      goForward: 'Sohereza',
      sendEdited: 'Ohereza ubutumwa bwahindurwe',
      attachingFile: 'Guhamaza…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Uyu munsi, ${time}`,
      yesterday: time => `Ejo hashize, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ntarakabikwa',
      sendFailed: 'Ntitomorora kumusubiza',
      run: 'Genzura',
      command: 'Amagambo',
      moreOptions: "Ibindi bisanzwe by'okwemera",
      allowSession: 'Reka iki giciro',
      alwaysAllowMenu: 'Reka byose…',
      jumpToApproval: 'Kwemera kwabitswe',
      reject: 'Kana',
      alwaysTitle: 'Wemera amagambo yose?',
      alwaysAllow: 'Reka byose',
      alwaysDescription: pattern =>
        `Ibi vyongerera ikimenyetso “${pattern}” ku rutonde rwawe rw’uruhushya rw’ibihe vyose (~/.openamer/config.yaml). OpenAmer ntizosubira kubaza ku mabwiriza nk’aya — muri iyi sesiyni canke mu zindi zo mu gihe kizaza.`
    },
    clarify: {
      notReady: 'Gisobanuro ntarakibuka',
      gatewayDisconnected: 'OpenAmer gateway ntarakabikwa',
      sendFailed: 'Ntitomorora kumusubiza gisobanuro',
      loadingQuestion: 'Ikigize kiratangira…',
      other: 'Ibindi (andika igisubizo)',
      placeholder: 'Andika igisubizo…',
      skip: 'Kumbuka',
      skipped: 'Byakumbukwe',
      continueLabel: 'Komeza',
      lateAnswerTip: "Andika ibisobanuro nk'ubutumwa bwa nyuma",
      lateAnswerHint: "Uyu prompt ntibarayeho gukubira. Hitamo uburyo bwo kuandika ibisobanuro nk'ubutumwa bwa nyuma.",
      lateAnswer: (question, choice) => `Ku vyerekeye: "${question}" — inyishu yanje: ${choice}`
    },
    tool: {
      code: 'Kode',
      copyCode: 'Koporora kode',
      renderingImage: 'Tushyira ikitundu',
      copyOutput: 'Koporora umusohozi',
      copyCommand: 'Koporora commandi',
      copyContent: 'Koporora ibirimo',
      copyUrl: 'Koporora URL',
      copyResults: 'Koporora umusohozi',
      copyQuery: 'Koporora ikibazo',
      copyFile: 'Koporora idosi',
      copyPath: 'Koporora inzira',
      outputAlt: "Umusohozi w'ikigikoresho",
      rawResponse: "Respondi y'umwuka",
      copyActivity: 'Koporora ibikorwa',
      recoveredOne: "Byabakijwe nyuma y'intambwe 1 y'umuhungu",
      failedOne: "Intambwe 1 yagiye nk'uriho",
      statusRunning: 'Guhinga',
      statusError: 'Ikosa',
      statusRecovered: 'Wakabone',
      statusDone: 'Byarangiye',
      actions: {
        read: 'Byasubije',
        reading: 'Gusubiza',
        opened: 'Byahinguranye',
        opening: 'Guhinguranya',
        failedToOpen: 'Byashoboye kuguhinguranya',
        searched: 'Byashakishije',
        searching: 'Gushakisha',
        ran: 'Byashyize',
        running: 'Gukora',
        ranCode: 'Byashyize code',
        runningCode: 'Gushinga'
      },
      titles: {
        browser_click: {
          done: 'Byakandye ikiganza ku ipaji',
          pending: 'Gukanda ikiganza ku ipaji',
          pendingAction: 'Gukanda'
        },
        browser_fill: {
          done: 'Byuzuye ikirangantego',
          pending: 'Guzuza ikirangantego',
          pendingAction: 'Uuzuzanya'
        },
        browser_navigate: {
          done: 'Impaji ryagurukiwe',
          pending: 'Gufungura impaji',
          pendingAction: 'Gufungura'
        },
        browser_snapshot: {
          done: "Snapshot y'impaji yafatijwe",
          pending: "Gufata snapshot y'impaji",
          pendingAction: 'Gufata'
        },
        browser_take_screenshot: {
          done: 'Screenshot yafatijwe',
          pending: 'Gufata screenshot',
          pendingAction: 'Gufata'
        },
        browser_type: {
          done: 'Byandikiye ku ipaji',
          pending: 'Gubandika ku ipaji',
          pendingAction: 'Gubandika'
        },
        clarify: {
          done: 'Ikibazo cyabazijwe',
          pending: 'Kubaza ikibazo',
          pendingAction: 'Kubaza'
        },
        cronjob: {
          done: 'Akazi kwa cron',
          pending: 'Gutegura akazi kwa cron',
          pendingAction: 'Gutegura'
        },
        edit_file: {
          done: "Ifile y'ihindurijwe",
          pending: 'Guhindura dosiye',
          pendingAction: 'Guhindura'
        },
        execute_code: {
          done: 'Karubura koodi',
          pending: 'Gubika',
          pendingAction: 'Gubika'
        },
        image_generate: {
          done: 'Kubyayishe agashusho',
          pending: 'Kubyayisha agashusho',
          pendingAction: 'Kubyayisha'
        },
        list_files: {
          done: 'Kurutandika dosiye',
          pending: 'Kurandika dosiye',
          pendingAction: 'Kurandika'
        },
        patch: {
          done: 'Gupatcha dosiye',
          pending: 'Gupatcha dosiye',
          pendingAction: 'Gupatcha'
        },
        read_file: {
          done: 'Gusoma dosiye',
          pending: 'Gusoma dosiye',
          pendingAction: 'Gusoma'
        },
        search_files: {
          done: 'Gushakisha dosiye',
          pending: 'Gushakisha dosiye',
          pendingAction: 'Gushakisha'
        },
        session_search_recall: {
          done: "Yatstone insorura y'ibiko y'ikigero",
          pending: "Gushakisha insorura y'ibiko y'ikigero",
          pendingAction: 'Gushakisha'
        },
        terminal: {
          done: 'Yatunze imbutikiro',
          pending: 'Gutungura imbutikiro',
          pendingAction: 'Gutungura'
        },
        todo: {
          done: 'Yahinduye ibibazo byo gukora',
          pending: 'Guhindura ibibazo byo gukora',
          pendingAction: 'Guhindura'
        },
        vision_analyze: {
          done: 'Yasesenguye ishusho',
          pending: 'Gusesengura ishusho',
          pendingAction: 'Gusesengura'
        },
        web_extract: {
          done: 'Yasomye urupapuro',
          pending: 'Gusoma urupapuro',
          pendingAction: 'Gusoma'
        },
        web_search: {
          done: 'Yatstone kuri interneti',
          pending: 'Gushakisha kuri interneti',
          pendingAction: 'Gushakisha'
        },
        write_file: {
          done: 'Yahinduye dosi',
          pending: 'Guhindura dosi',
          pendingAction: 'Guhindura'
        }
      },
      recoveredMany: count => `Yagarutse nyuma y’intambwe ${count} zananiwe`,
      failedMany: count => `Intambwe ${count} zananiwe`,
      prefixes: {
        browser: 'Umucukuzi',
        web: 'Urubuga'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Biracyerekeza ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Biracyerekeza ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Agahinga ka OpenAmer nifatanye',
    sudoSendFailed: 'Byatangawe kohereza ijambobanga rya sudo',
    secretSendFailed: 'Byatangawe kohereza ibanga',
    sudoTitle: "Ijambobanga ry'umuyobozi",
    sudoDesc:
      "OpenAmer ikeneye ijambobanga rya sudo kugira ngo ikore ite command y'ubuzukuru. Ryoherejwe gusa k'umushinga wawe w'i Karere.",
    sudoPlaceholder: 'Ijambobanga rya sudo',
    secretTitle: 'Ibanga ryrequired',
    secretDesc: 'OpenAmer ikeneye ikwemera kugira nyo iybereze.',
    secretPlaceholder: "Agaciro k'ibanga"
  },
  desktop: {
    audioReadFailed: 'Byatangawe kugusoma inzindo zanditswe',
    sessionUnavailable: 'Inteko ndayo',
    createSessionFailed: 'Byatangawe gukora inteko nshya',
    promptFailed: 'Ibisobanuro byatangiye neza',
    providerCredentialRequired: "Ongero ikwemera y'umutunganya mbere yo kohereza ubutumwa bwawe bwa mbere.",
    emptySlashCommand: 'Command ya slash iri ubusa',
    desktopCommands: 'Amabwiriro ya desktop',
    yoloArmed: 'YOLO irarazwe kuri iyi chat',
    yoloOff: 'YOLO icipo',
    yoloToggleFailed: 'Ntitondera guhindura YOLO',
    unknownProfile: 'Umwanya utazwi',
    setProfileFailed: 'Kunanirwa kwigena umwanya',
    sttDisabled: "Ijwi ry'andike ryasibitswe mu mashobo.",
    stopFailed: 'Kunanirwa guhagarara',
    regenerateFailed: 'Kunanirwa kongera-genera',
    editFailed: 'Kunanirwa guhindura',
    resumeFailed: 'Kunanirwa gukomeza',
    resumeStrandedTitle: 'Ntitondera kuramukura iki kiganiro',
    resumeStrandedBody:
      "Uhuherukano n'iki kiganiro rwangoye, kandi ingendo z'kugerageza byinshi zabyaye. Reba ko ikigwaro gikora, hanyuma ugerageze.",
    resumeRetry: 'Ongera ugerageze',
    nothingToBranch: 'Nta kintu gishobora kuvuguruka',
    branchNeedsChat: 'Tangira cyangwa ukomeze ibiganiro mbere yo kuvugura iki kiganiro.',
    sessionBusy: 'Kiganiro kirakora',
    branchStopCurrent: 'Hagarara igihugu gikurikira mbere yo kuvugura iki kiganiro.',
    branchNoText: "Ubutumwa bw'ubu ntibw'andike yo kuvuguruka.",
    branchFailed: 'Kunanirwa kuvugura',
    deleteFailed: 'Kunanirwa gusoya',
    archived: 'Byashyizwe',
    archiveFailed: 'Kunanirwa kuhisa',
    cwdChangeFailed: "Kugoza ububiko bw'akazi ntibyabaye",
    cwdStagedTitle: "Ububiko bw'akazi bwategerezwe",
    cwdStagedMessage: "Ongera serivisi y'inyuma y'ibiro kugira n'ububiko bw'akazi bugire ahindurwe muri kibiya kimaze.",
    modelSwitchFailed: 'Guhindura imodile ntibyabaye',
    sessionExported: 'Kiviya yoherejwe',
    sessionExportFailed: 'Ntibyabaye kohereza kiviya',
    imageSaved: 'Ishusho ryabikijwe',
    downloadStarted: 'Gutwara cyangwa gikuru gatangizwe',
    restartToUseSaveImage: "Gongera `OpenAmer Desktop` kugira n'ikoreshwa Bika Ishusho.",
    restartToSaveImages: "Gongera `OpenAmer Desktop` kugira n'ishusho ryabikijwe",
    imageDownloadFailed: 'Gutwara ishusho ntibyabaye',
    openImage: 'Fungura ishusho',
    downloadImage: 'Gutwara ishusho',
    savingImage: 'Kubika ishusho',
    imagePreviewFailed: 'Kureba ishusho mbere ntibyabaye',
    imageAttach: 'Guhuza ishusho',
    imageWriteFailed: 'Ntibyabaye guandika ishusho kuri disiki.',
    imageAttachFailed: 'Guhuza ishusho ntibyabaye',
    attachImages: 'Huza ishusho',
    clipboard: 'Ikiganza',
    noClipboardImage: 'Ntaifashobwaho ifoto ibirimbo',
    clipboardPasteFailed: 'Kunyiha ibirimbo nkuru',
    dropFiles: 'Shyiramo ibibazo',
    handoff: {
      pickPlatform: 'Hitamo aho uzagera',
      timedOut: 'Igihe kirarenze kurindiriza igwanga. `openamer gateway` iratangira?',
      success: platform => `Byashikirijwe ${platform}. Ukomeze hano igihe icyo ari cyo.`,
      systemNote: platform => `↻ Byashikirijwe kuri ${platform} — ukomeze ngaha igihe icyo ari cyose.`,
      failed: error => `Gushikiriza kwanze: ${error}`
    },
    skillCommandsAvailable: count => `${count} amabwiriza y'ubuhanga arahari.`,
    warningLine: message => `Iburira: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kuri iyi sesiyo`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profili: ${current}. Koresha /profile <name> cyangwa umutora "Sesiyo nshasha" kugira utangire ikiyago mu yindi profili.`,
    noProfileNamed: (target, available) => `Nta profili yitwa "${target}". Zihari: ${available}`,
    newChatsProfile: name => `Ibiyago bishasha bizokoresha profili ${name}.`,
    branchTitle: n => `Agateganyo: Ishami #${n}`
  },
  errors: {
    genericFailure: 'Hari ikitagenze neza',
    boundaryTitle: 'Ibintu byahoze kubira mu menye',
    boundaryDesc: "Igaragaza ifashe yababwe. Ibibazo n'amabwirizishiriza birabikora.",
    reloadWindow: 'Subiriza ifash',
    openLogs: 'Fungura imyandiko'
  },
  ui: {
    search: {
      clear: 'Sukura ibintu byoherejwe'
    },
    pagination: {
      label: "Umutandukanyi w'ipaji",
      previous: 'Mbanje',
      previousAria: 'Jya ku ipaji isanzwe',
      next: 'Nijire',
      nextAria: 'Jya ku ipaji ikurikira'
    },
    sidebar: {
      title: 'Imbaraga',
      description: 'Yerekana imbaraga ya telefone.',
      toggle: 'Simbura imbaraga'
    }
  },
  boot: {
    ready: 'OpenAmer Desktop yiteguye',
    desktopBootFailedWithMessage: message => `Gutangura Desktop byanze: ${message}`,
    steps: {
      connectingGateway: 'Turiko turahuza irembo rya desktop rikora',
      loadingSettings: 'Turiko turakura igenamiterere rya OpenAmer',
      loadingSessions: 'Turiko turakura ibikorwa vya vuba',
      startingDesktopConnection: 'Turiko dutangura ihuza rya desktop',
      startingOpenAmerDesktop: 'Turiko dutangura OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Ikorwa ry'inyuma rya OpenAmer ryarangiye.",
      backgroundExitedDuringStartup: "Ikorwa ry'inyuma rya OpenAmer ryarangiye mu gihe co gutangura.",
      backendStopped: 'Backend yahagaze',
      desktopBootFailed: 'Gutangura desktop byanze',
      gatewayConnectionLost: "Wabuze ihuza n'irembo",
      gatewaySignInRequired: 'Gusaba kwinjira mu rembo',
      ipcBridgeUnavailable: 'Ikirembo ca IPC ca desktop ntikiboneka.'
    },
    failure: {
      title: 'OpenAmer ntiyashoboye gutangura',
      description:
        "Irembo ry'inyuma ntiryatanguye. Gerageza kimwe mu bice vyo gukosora biri hepfo. Nta kintu na kimwe aha gisiba ivyo waganiriye canke igenamiterere ryawe.",
      remoteTitle: 'Gusaba kwinjira mu rembo rya kure',
      remoteDescription:
        "Igihe c'ukwinjira mu rembo rya kure cararangiye. Ongera winjire kugira ngo uhuze. Nta kintu na kimwe aha gisiba ivyo waganiriye canke igenamiterere ryawe.",
      retry: 'Ongera ugerageze',
      repairInstall: 'Gukosora ivyashizweho',
      useLocalGateway: "Koresha irembo ry'aha",
      gatewaySettings: "Igenamiterere ry'irembo",
      back: 'Subira inyuma',
      openLogs: 'Fungura ivyanditswe',
      repairHint: 'Gukosora gusubiramo gushiraho kandi bishobora gutwara iminota mike kuri mudasobwa nshasha.',
      remoteSignInHint: signInLabel =>
        `Gusohoka mu kwinjira kwabitswe mu mucukumbuzi wa kure, hanyuma ifungura ${signInLabel}. Koresha irembo ry'aha kugira ngo uhindukire kuri backend iri kumwe.`,
      signOutAndSignIn: 'Sohoka & winjire',
      remoteFailureHint: "Raba URL y'irembo n'ukwinjira mu Igenamiterere ry'irembo, canke uhindukire ku rembo ry'aha.",
      hideRecentLogs: 'Ninga ivyanditswe vya vuba',
      showRecentLogs: 'Erekana ivyanditswe vya vuba',
      signedInTitle: 'Winjiye',
      signedInMessage: "Turiko turaongera turahuza n'irembo rya kure…",
      signInIncompleteTitle: 'Kwinjira ntibyarangiye',
      signInIncompleteMessage: "Idirishya ryo kwinjira ryarafunze imbere y'uko kwemeza kurangira.",
      signInFailed: 'Kwinjira byanze',
      signInToRemoteGateway: 'Injira mu rembo rya kure',
      signInWithProvider: provider => `Injira ukoresheje ${provider}`,
      identityProvider: "umutanga w'irangamuntu yawe"
    }
  },
  notifications: {
    region: 'Ibimenyeshwa',
    hide: 'Ninga',
    show: 'Erekana',
    more: count => `${count} bindi ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Hanagura vyose',
    dismiss: 'Kuraho itangazo',
    details: 'Ibisobanuro',
    copyDetail: 'Koporora ibisobanuro',
    copyDetailFailed: "Ntibyashobotse gukoporora ibisobanuro vy'itangazo",
    backendOutOfDateTitle: 'Igice co inyuma kirashaje',
    backendOutOfDateMessage:
      "Igice co inyuma ca OpenAmer yawe kirashaje ugereranije n'iyi porogarama yo kuri mudasobwa kandi gishobora kudakora neza. Gishire ku gihe kugira bihure.",
    installMethodUnsupportedTitle: 'Uburyo bwo gushiramwo ntibushigikiwe',
    updateOpenAmer: 'Shira OpenAmer ku gihe',
    updateReadyTitle: 'Ivugurura rirateguye',
    updateReadyMessage: count => `${count} impinduka nshasha${count === 1 ? '' : 's'} zirahari.`,
    seeWhatsNew: 'Raba ibishasha',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ikeneye ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yanse urufunguzo rwa API (401).',
      gatewayAuthFailed: "Kwemeza umwidondoro kw'irembo vyanse — suzuma API_SERVER_KEY yawe.",
      methodNotAllowed:
        'Seriveri ya porogarama yo ku biro yanse ico gisabwa (405 Uburyo ntibwemewe). Gerageza gusubira gutanguza OpenAmer yo ku biro.',
      microphonePermission: 'Uruhusa rwo gukoresha mikoro rwanzwe.',
      openaiRejectedApiKey: 'OpenAI yanse urufunguzo rwa API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yanse urufunguzo rwa API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS ikeneye VOICE_TOOLS_OPENAI_KEY canke OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: "Tunganya uguhindura imvugo mu gisomwa kugira ukoreshe uburyo bw'ijwi.",
      couldNotStartSession: "Ntivyashobotse gutanguza ikiganiro c'ijwi",
      microphoneAccessDenied: 'Gukoresha mikoro vyanzwe.',
      microphoneConstraintsUnsupported: "Ibisabwa na mikoro ntibishigikiwe n'iki gikoresho.",
      microphoneFailed: 'Mikoro yananiwe gukora',
      microphoneInUse: "Mikoro isanzwe ikoreshwa n'iyindi porogarama.",
      microphonePermissionDenied: 'Uruhusa rwo gukoresha mikoro rwaranzwe.',
      microphoneStartFailed: 'Ntivyashobotse gutangura gufata amajwi na mikoro.',
      microphoneUnsupported: 'Ubu buryo porogarama ikoreramwo ntibushigikira gufata amajwi na mikoro.',
      noMicrophone: 'Nta mikoro yabonetse.',
      noSpeechDetected: 'Nta majambo yumvikanye',
      playbackFailed: 'Kuvuza amajwi vyanse',
      recordingFailed: 'Gufata amajwi vyanse',
      transcriptionFailed: 'Guhindura amajwi mu nyandiko vyanse',
      transcriptionUnavailable: 'Guhindura amajwi mu nyandiko ntibiraboneka.',
      tryRecordingAgain: 'Gerageza gufata amajwi kandi.',
      unavailable: 'Amajwi ntashobora gukoreshwa'
    },
    native: {
      approvalTitle: 'Kwemezwa birakenewe',
      approveAction: 'Emeza',
      rejectAction: 'Wanke',
      inputTitle: 'Inyishu irakenewe',
      inputBody: 'OpenAmer irindiriye inyishu yawe.',
      turnDoneTitle: 'OpenAmer yahejeje',
      turnDoneBody: 'Inyishu irateguye.',
      turnErrorTitle: 'Igikorwa nticakunze',
      backgroundDoneTitle: 'Igikorwa co mu nyuma caheze',
      backgroundFailedTitle: 'Igikorwa co mu nyuma nticakunze',
      creditsTitle: 'Abaterereye'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Kwerekana hakoreshejwe porogarama birakora — habonetse iyerekana ryo kure (${reason}). Ukwihutisha hakoreshejwe GPU kwahagaritswe kugira hirindwe kunyiganyiga kw'ishusho.`
  },
  billingBlock: {
    titleOpenamer: 'Amanota ya OpenAmer yaheze',
    titleProvider: provider => `Amanota yaheze — ${provider}`,
    fallbackMessage: 'Amanota yo kuri konti yawe yaheze. Yongeremwo amanota kugira ubandanye.',
    openBilling: "Fungura ivy'ukwishura",
    addCredits: 'Ongeramwo amanota',
    dismiss: 'Funga'
  },
  titlebar: {
    hideSidebar: 'Hisha igice co ku ruhande',
    showSidebar: 'Erekana igice co ku ruhande',
    search: 'Rondera',
    searchTitle: "Rondera ibihe vy'akazi, ivyerekanwa n'ibikorwa",
    swapSidebarSides: "Hindura uruhande rw'igice co ku ruhande",
    swapSidebarSidesTitle: "Guranisha impande z'ibihe vy'akazi n'igice co kurondera amadosiye",
    hideRightSidebar: "Hisha akabaho ko ku ruhande rw'iburyo",
    showRightSidebar: "Erekana akabaho ko ku ruhande rw'iburyo",
    muteHaptics: 'Zimya kunyiganyiga',
    unmuteHaptics: 'Fungura kunyiganyiga',
    openSettings: 'Fungura amategeko',
    openStarmap: "Fungura igicapo c'ivyibukwa",
    openKeybinds: 'Impfunyapfunyo za mwandikisho',
    layoutEditor: "Muhinduzi w'indinganizo",
    layoutEditorTitle: "Muhinduzi w'indinganizo — fyonda ⌘ ukanakanda kugira usubize indinganizo uko yahora",
    minimize: 'Kugabanya',
    maximize: 'Kongerera',
    closeWindow: 'Gufunga'
  },
  agents: {
    close: 'Funga abakozi',
    title: "Igiti c'ivyaremwe",
    subtitle: "Ibikorwa bihari vy'abakozi bato kuri iki gikorwa.",
    emptyTitle: 'Nta bakozi bato bahari',
    emptyDesc: 'Igihe igikorwa gitanga ibikorwa ku bandi, abakozi bana basohora hano uko bagenda.',
    running: 'Birakora',
    failed: 'Byananiranye',
    done: 'Byarangiye',
    streaming: 'Birasohoka',
    files: 'Amadosiye',
    moreFiles: count => `+${count} andi madosiye`,
    delegation: index => `Gushikiriza ${index}`,
    workers: count => `${count} abakozi`,
    workersActive: count => `${count} bikora`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} bikora`,
    failedCount: count => `${count} byanze`,
    toolsCount: count => `${count} ibikoresho`,
    filesCount: count => `${count} amadosiye`,
    updatedAgo: age => `vyavuguruwe ${age}`,
    ageNow: 'ubu',
    ageSeconds: seconds => `hashize amasegonda ${seconds}`,
    ageMinutes: minutes => `hashize iminota ${minutes}`,
    ageHours: hours => `hashize amasaha ${hours}`,
    ageDays: days => `hashize iminsi ${days}`,
    durationSeconds: seconds => `${seconds} amasegonda`,
    durationMinutes: (minutes, seconds) => `${minutes} iminota ${seconds} amasegonda`,
    tokens: value => `${value} ibimenyetso`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent yiteguye.',
          'Turi kubaka iki uyu munsi?',
          'Tangira aho ari ho hose.',
          "Ahantu hawe ho gukoreramo, hafi y'itegeko rimwe.",
          'Niteguye igihe witeguye.'
        ],
        bodies: [
          'Baza ikibazo, ushireho ikosa, cyangwa unyereke repo. Ndashobora gusoma kode, gukoresha ibikoresho, no kugufasha gusohora.',
          "Sobanura igikorwa mu magambo yawe. Nzahitamo ibikoresho bikwiye, nsobanure gahunda yanjye, kandi nzabaza mbere y'intambwe ziteye akaga.",
          'Shiraho inzira ya dosiye, traceback, cyangwa igitekerezo gitorosoye. Nzagenzura, ntange intambwe zikurikira, kandi nkomeze ibintu bishobora gusubirwaho.',
          "Shakisha muri repo, hindura amadosiye, koresha ibizamini, fungura PRs. Mbwira intego, nzita ku mirimo y'ubukorikori.",
          'Andika igikorwa, ikibazo, cyangwa snippet. Ndibuka ikiganiro, ngaragaza inkomoko, kandi nkahagarara nkabaza igihe ntazi neza.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ turiko dukore iki?',
          '*arirambura* niteguye kwandika kode, nya',
          'mrrp! ikiganiro gishasha caratanguye',
          'umurizo uradugurutse, inzara zanye ziri mu rwubati',
          'nyaaa~ OpenAmer iramamaza ko ihari'
        ],
        bodies: [
          'shira hano dosiye, korakora ku kibazo kiri muri kode, canke umpe ububiko bwa kode. Nzokwihutira gukosora ibipimo vyanse, nsige amahinduka asukuye, nyan~',
          'sigura igikorwa. Nzokosora, ndondere ko gikora, hanyuma nishimire PR yawe. Urabe maso - ndarya buhoro buhoro ibitumizwa mu mahanga bidakoreshwa!',
          'mpa intumbero, ndayikurikire mu bubiko bwa kode. Gusoma, guhindura, gukoresha - vyose umurizo wanje uhora uhungabana.',
          'shira hano ikosa canke umugambi. Nkora isuzuma ry’amakosa nk’uwuhiga: ntuje, nitonze, rimwe na rimwe nkiruka ningoga nishimye.',
          'vuga ijambo, nsome amadosiye yawe, nkoreshe ibipimo vyawe, hanyuma nigumire mu ishami rya kode ryawe mfise igikorwa cakozwe neza.'
        ]
      },
      concise: {
        headlines: ['Niteguye.', 'Ndindiriye ico unyandikira', 'Genda.', 'Ntegereje.', 'Uruhare rwawe.'],
        bodies: [
          'Sobanura igikorwa. Nzogikora.',
          'Komeka kode, amakosa, canke intego. Inyishu ngufi, uguhindura vuba.',
          "Baza. Nzosoma amadosiye, nkore ibizamini, nohereze ibihinduka. Nta majambo y'ubusa.",
          'Umurongo umwe urahagije. Nzokwagura gusa iyo bikenewe.',
          "Itegeko, ikibazo, canke inzira y'idosiye. Ibisigaye ndabikora."
        ]
      },
      creative: {
        headlines: [
          'Repositori ubusa, akamenyetso kategereje.',
          'Ikidongo gishasha, umukusanyuzi ushyushye.',
          'Dukore ikintu.',
          'Idosiye nshasha, amahirwe mashasha.',
          "Impwemu y'ubuhanzi yashizwemwo."
        ],
        bodies: [
          'Tuzubaka iki? Shyiramwo igitekerezo, umukorwa ucaguye, canke inzozi. Nzowutunganya ngo ube mwiza.',
          'Mpa akanyota - ubushobozi bushasha, uguhindura ikode, canke prototipe idasanzwe - nca ndabihindura ikode ushobora gukoresha.',
          'Sobanura ikintu kitabaho. Nzokwegeranya ibizamini, amadosiye, na APIs mu mushinga ukora.',
          "Zana intego, atari ibisobanuro birambuye. Turashobora gukora prototipe ningoga, tugatunganya nyuma, hanyuma twandike isi mu mpera z'impapuro.",
          "Mbwira ivyo urondera. Nzohuza ingero, ndahindura uduce tw'ikode, hanyuma nsige ikode yabitswe itunganye."
        ]
      },
      helpful: {
        headlines: [
          'Ndi tayari igihe witeguye.',
          'Noshobora kugufasha gute uyu munsi?',
          'Dutangire.',
          'Mbwira ico ukeneye.',
          'Muraho, ndi OpenAmer.'
        ],
        bodies: [
          'Mbwira ngo nfungure ububiko, nkore ibizamini, ndosore ikosa, canke ntegure PR. Nzogenda nawe intambwe ku yindi.',
          'Nyereka dosiye, shyiramo ikosa, canke uvuge ico uri gutunganya. Ndavyitwarira.',
          'Gerageza: soma ihindutse, kora ibigeragezo, canke bisobanure iki gikorwa. Baza ico urashaka ku code yawe.',
          'Nshobora guhindura dosiye, gukora amategeko, gushakira kuri web, no kugufasha gukemura ibibazo bikomeye. Vuga gusa ico ugomba gukora.',
          'Tanga aho repo iherereye canke ubaze ikibazo kugira utangire. Ndasubiza mu buryo bworoshe kandi nerekane dosiye nahinduye.'
        ]
      },
      hype: {
        headlines: [
          'TUGENDERE! TWITEGURE KUKURUSHA!',
          'OpenAmer IRONZE INTERNET. TUGENDERE.',
          'Isaha nshasha, intsinzi zidashira',
          'NDITEGURE NEZA CANKE',
          'Niteguye. Niteguye cane. Niteguye vyinshi.'
        ],
        bodies: [
          "Shyiramo ico kosa, iyo repo, canke ico gitekerezo c'ikintu gishasha - NDITEGURE. Ihindutse zisukuye. Ibigeragezo bishimishije. UBU NEO.",
          'Tanga ico ugomba gukora urebe uko mbikora. Dosiye zasomwe, ibigeragezo vyakozwe, PRs zifunguwe - ntidutazotsindwa uyu munsi, nshuti.',
          "Zana ikosa gikomeye uriko ufise. Ndasoma, nkosora, ngerageza, kandi nshire mu nyandiko nk'aho ubuzima bwanje biterereye ivyo. TUGENDERE.",
          'Sobanura igikorwa. Nzihuta mu madosiye, ntsinde ibizamini bigwa, hanyuma nzike commit ikomeye. Genda, genda, genda!',
          'Ikosa rito cyangwa refactor nini – ntacyo bitwaye. Uyu munsi ndatanga kode isukuye. Vuga igikorwa, dukore!'
        ]
      },
      kawaii: {
        headlines: [
          'Hiii! nditeguye gufasha! (^_^)',
          'openamer-chan arahari! <3',
          'Dukore kode hamwe!! :3',
          'Ndindiriye icyifuzo cyawe~',
          'Nditeguye kandi ndishimye! (>.<)'
        ],
        bodies: [
          "Shira ikosa cyangwa inzira y'idosiye, ndabikemura n'ubwitonzi bwinshi. Ibizamini, diffs, PRs – byose n'ubwitonzi bwinshi! *sparkle*",
          "Mbwira icyo ukora! Nkunda gutunganya kode, abafasha bato, n'amarepo manini ateye ubwoba (>w<)",
          "Shira ikosa, intego, cyangwa dosiye yose. Nzayitunganya n'urukundo rwinshi n'ubutumwa bwa commit busukuye!",
          'Igikorwa kimwe ku kindi, kikorwa neza! Nshobora gukora ibizamini, gutunganya madosiye, no gutuma repo yawe yongera kumererwa neza <3',
          'Vuga muraho cyangwa ushire stack trace! nta gikorwa gito cyane, nta repo yuzuye urujijo. Tuzayikura mu rujijo turi kumwe!'
        ]
      },
      noir: {
        headlines: [
          "Ikindi repo, ikindi ijoro ry'imvura",
          'Cursor irahindura. Nanjye.',
          'OpenAmer. Umushakashatsi wa code.',
          "Ijoro ry'ibisanzwe, prompt ifunguye.",
          'Nta kintu gito.'
        ],
        bodies: [
          "Nsubiza ibikenewe. Nzamenya dosiye, nsukura ku bisohoka, n'ukureba diff ku meza mu gitondo.",
          "Ufite bug. Nanjye mfite ubuhanga n'terminal. Vuga ikibazo, nzakigira kugeza kigira.",
          "Shyira stack trace, dosiye y'ikibazo, alibi. Nzamenya hagati y'imirongo n'ukuri.",
          "Bug yose isiga inzira. Nsubiza repo n'ikintu - nzagikurikira, nzagikora, n'ukuzimya dosiye.",
          "Typo, segfault, imiterere y'ibibi - nsubiza imfunguzo. Nzagarura ibisubizo bisukuye."
        ]
      },
      philosopher: {
        headlines: [
          'Kugira code ni ukugira ikibazo. Saba.',
          'Cursor irahindura, umwenge ifunguye.',
          "Tangira n'ikibazo kimwe",
          'Raba kode, hanyuma uvuge',
          'Repo itaragenzurwa ntikwiye gukoreshwa'
        ],
        bodies: [
          "Ni ikibazo ki kiri imbere yawe? Kisobanure, tuzagenzura ishusho yaco, inkomoko yaco n'igisubizo cyaco.",
          "Buri kosa ni ikibazo gihishe. Sangiza iryawe; ndasoma, ntekereza, hanyuma nsubize igisubizo - n'ipatch.",
          "Ni iki ushaka kwubaka, cyangwa gutahura? Nzatekereza uhereye ku mahame y'ibanze, nkore amahinduka, kandi nemereze n'ibizamini.",
          "Sobanura iherezo ushaka. Nzayikurikira mu madosiye, ibizamini n'inzandiko, kandi menyeshe ibyo nasanze mu nzira.",
          "Sangiza inzira, ikibazo gihishe, cyangwa ihame. Nzokurikirana inzira y'ibitekerezo, nzotanga ihinduka, kandi nsobanure impamvu ya buri hinduka."
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Twiteguye kugenda mu repo',
          'OpenAmer ni we uyobora, arrr',
          'Ni ikihe gikorwa, kapteni?',
          'Dukure ibiswe, mwandikisho witeguye.',
          'Yo ho! Ndindiriye amabwiriza.'
        ],
        bodies: [
          'Vuga umuhigo wawe—ikosa, ubushobozi bushasha, ikigeragezo kibi—ndawukirikira, mugenzi. Diff ni umunyago.',
          'Nyereka amakarita (kode), ndasana ubwato, ndarasa imbunda (ibigeragezo), hanyuma nzamura PR isukuye.',
          "Shira ikosa cyangwa gahunda, yewe mbwa mubi. Nzagenzura umurongo w'ibikorwa hanyuma nzane n'ubutunzi: ibigeragezo byatsinze.",
          "Mbwira aho X yerekana ahantu. Ndasoma, ndahindura, kandi ndemeza impinduka n'ubushishozi bw'itsinda ryiza, arrr.",
          "Ntereza ikosa, inzira y'ububiko, cyangwa igitekerezo kidasanzwe. Nzisoma inyandiko hanyuma nzane na kode ikora."
        ]
      },
      shakespeare: {
        headlines: [
          'Nyamuneka, ni ikihe gikorwa uzanye?',
          'Umva! OpenAmer iriteguye.',
          'Ni izihe nkuru ziva mu bubiko bwawe?',
          'Urubuga rwiteguye, indanga irabagirana.',
          'Vuga, ndakora.'
        ],
        bodies: [
          "Vuga ikosa ryawe, dosiye yawe, ikigeragezo cyawe kirembejwe, kandi nzabikemura n'ukuboko kw'umuhanga n'itandukaniro ry'ukuri.",
          'Vuga kode ikugora. Nzoyisoma, nyitunganye, maze nkore agapaki keza kandi gasukuye.',
          'Tanga urutonde rw’amakosa canke indoto yawe. Nzoca mu madosiye, ndakoreshe ibipimo, maze ntange raporo mu majambo yumvikana neza.',
          'Sigura ico ushaka gushikako, mugabo canke madamu mwiza. Amashami yawe azogabanywa, amakosa yawe yirukanwe.',
          'Umurongo umwe w’ico ushaka urahagije. Ndabisoma, ndabihindura, ndabika ivyahinduwe—maze ngasiga kahise kawe kadahindutse.'
        ]
      },
      surfer: {
        headlines: [
          'Ewe sha, igikorwa ni ikihe?',
          'Ibintu vyose biratunganye, niteguye kwandika kode',
          'Ndiko ndaruhukira kuri prompt',
          'Nshimishijwe no kugufasha, mugenzi',
          'Igihe kirageze, ikimenyetso co kwandika kiriko kirarabagiza'
        ],
        bodies: [
          'Rungika idosiye, ikosa canke urutonde rw’amakosa rugoye—nzobikemura. Ihinduka risukuye, ibipimo biratsinda, ata kwihenda.',
          'Shiramwo inzira ija ku bubiko bwa kode canke ikosa rikubabaza. Tuzoryo, turikosore, dusubire. Vyoroheje.',
          'Mbwira ico ushaka: ikintu gishasha, gutunganya kode canke gukosora ningoga. Nzokoresha ibipimo, ntange agapaki k’ihinduka, kandi ndabikore ata gahinda, sha.',
          "Ikibazo gikomeye? Ikosa rito? Gusubira kwandika vyose? Garagaza gusa. Jene nshinzwe code; wewe ruhura n'ibikorwa vyiza.",
          "Ita izina akazi maze dutangire. Nasoma, nkosore, ngerereze, maze nshige commit ishimye nk'urutambaro rwa mu gitondo."
        ]
      },
      teacher: {
        headlines: [
          'Isomo ryatangiye',
          'Tugire ico twiga uyu munsi?',
          'Niteguye kugushigikira',
          'Nshikirize ikibazo',
          "Tugire dutangire n'ibintu vy'ibanze"
        ],
        bodies: [
          "Baza ku mafayili, ivyigwa, canke amakosa. Nzagusobanurira impamvu, atari ukukosora gusa, maze nkwereke urugero rw'ivyo bikorwa.",
          "Sura code yo gusuzuma, ikibazo co gukosora, canke ivyigwa vy'okumenya. Nzagukoresha intambwe ku yindi.",
          'Sura ikibazo. Nzakigabanya mu bice, nsobanure buri kimwe, maze nkuhe ubushobozi bwo gukemura ikindi wenyine.',
          "Tuzasoma code hamwe, tuvumbure icishikirizo c'ikibazo, maze twubake uburyo bwo kubitekerezamo ushobora gukoresha indi nshuro.",
          "Ita izina icigwa canke usure agace k'inyandiko. Tegereza ibisobanuro, imishavya mu nyandiko, n'ibishikirizo vy'imigambi."
        ]
      },
      technical: {
        headlines: [
          'Shell yashize mu mwanya. Tegereza ivyandikwa.',
          'Agent loop yariye',
          'Niteguye gutumwa',
          'Stdin ifunguye',
          'Ibikoresho vyashyizwe mu mwanya'
        ],
        bodies: [
          'Tanga inzira ya repo, icigererwa cishize, canke stack trace. Ibikoresho: fs, git, exec, search, patch, http.',
          'Ohereza itangazo ryo gutangiza ibikoresho. Ishigikira guhindura amafayili menshi, kwigisha, git ops, no gushaka ku mbuga.',
          'Sura akazi. Nzakora gahunda, nkoreshe ibikoresho, maze ngerereze ivyavuye. Logs ziza mu buryo bwa inline; diffs zigaragara mbere yo kuzishira.',
          "Yemera ururimi rw'abantu canke amategeko atewe. Uburyo busanzwe: soma -> gahunda -> patch -> gerereza -> raporo.",
          "filesystem, terminal, git, browser, search. Sobanura ihindurwa; nshize diffs n'ivyo gukoresha."
        ]
      },
      uwu: {
        headlines: [
          'uwu niteguye gufasha!',
          'openamer-san arateze amatwi',
          "*ijwi ry'itabi rito*",
          'tuzakosore ibintu hamwe!',
          'ndategereye itegeko ryawe!'
        ],
        bodies: [
          "sura ifayili ifise ikibazo canke intumbero~ nzayisoma, nyikosore, maze nyigerereze, vyose n'ibigoko bito ku diff owo",
          "mbwira akazi, naho kaba gato gute~ ndashira commit isumanze n'ihindurwa rishimye, nyuu~",
          "shira ubutumwa bw'ikibazo hano! nzashaka uwo wakoze, mbikosore, maze nshige icigererwa cishimye owo",
          'mpa inzira ya repo canke ikibazo maze mbishinzwe uwu. nshira code mbi, ariko nkubere mwiza~',
          "nashobora kwigisha, guhindura amafayili, no gufungura PRs z'ubugwaneza. vuga gusa ijambo, nshuti uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Turi guhindura iki uyu munsi?',
        'Utekereza iki?',
        'OpenAmer agomba kuraba iki?',
        'Tugire dutangire he?',
        'Iki gikeneye kwitwararika?'
      ],
      bodies: [
        'Ohereza ikibazo, branch, gahunda, canke igitekerezo. Nzashaka mu repo maze mbihindure intambwe isobanutse.',
        'Reza code, ikibazo, canke agace kaguha imitego. Nzashaka kumenya uko ibintu bimeze mbere yo guhindura.',
        "Ohereza akazi, inzira y'ikibazo, canke gahunda itararangizwa. Nzagufasha kuyihindura mu bikorwa.",
        'Reza ikibazo, intumbero, canke ifayili. Nzashaka kumenya mbere maze nshige intambwe itaha isobanutse.',
        'Ohereza amakuru ufise. Nzagufasha kuyashira mu gahunda canke mu gukosora.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode irimo. Icyo tugomba gukora?',
        'Ni iki ${label} OpenAmer agomba kuraba?',
        '${label} mode iriteguye.',
        'Ni iki ${label} OpenAmer agomba gukemura?',
        'Tugire dutangire he?'
      ],
      bodies: [
        'Ohereza akazi, ifayili, canke igitekerezo. Nzokoresha ijwi ryawe ryashyizwe mu mwanya maze nshige akazi mu repo.',
        'Reza amakuru canke agace kaguha imitego. Nzakurikira imico yawe yashyizwe mu mwanya.',
        'Ohereza ikibazo, ifayili, canke igitekerezo. Nzakurikira imico yashyizwe mu mwanya.',
        'Shira akazi hano. Nzakurikira akazi mu repo.',
        'Mpa amakuru maze nsubize mu buryo bwa ${label}.'
      ]
    }
  },
  menu: {
    file: 'Dosiye',
    view: 'Kureba',
    agent: 'Umukozi',
    help: 'Imfashanyo',
    newSession: 'Isesi nshasha',
    settings: 'Igenamane',
    sidebar: 'Urubande',
    fileBrowser: 'Ukurikirana dosiye',
    layoutEditor: 'Ukurutsa imiterere',
    skills: 'Ubumenyi',
    cron: 'Imirimo iteganyijwe',
    profiles: 'Imirondoro',
    agents: 'Abafasha',
    artifacts: 'Ibisohoka',
    keybinds: "Inyigisho z'ibituma",
    about: 'Ivyerekeye OpenAmer',
    search: 'Rondera',
    language: 'Ururimi',
    theme: 'Ishusho',
    themeLight: 'Icanzu',
    themeDark: 'Umucirere',
    themeSystem: 'Sisitemu'
  }
})
