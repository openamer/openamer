import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mt — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mt = defineLocale({
  keybinds: {
    actions: {
      'composer.help': 'Għajnuna rapida',
      'composer.history': 'Iċċikla l-popover / l-istorja',
      'composer.cancel': 'Agħlaq il-popover · ikkanċella t-tħaddim',
      'keybinds.openPanel': 'Iftar l-iskurzi tal-tastiera',
      'nav.commandPalette': 'Iftar il-pallett tal-kummand',
      'nav.commandCenter': 'Iftar is-kenża tal-kummand',
      'nav.settings': 'Iftar il-preferenzi',
      'nav.profiles': 'Iftar il-profili',
      'nav.skills': 'Iftar il-ħiliet',
      'nav.messaging': 'Iftar il-messajġi',
      'nav.artifacts': 'Iftar l-artijiet',
      'nav.cron': 'Iftar il-blocco tal-lavori',
      'nav.agents': 'Iftar l-agenti',
      'session.new': 'Sessjoni Ħa',
      'session.newTab': 'Sessjoni Ħa Tab',
      'session.newWindow': 'Xuljan Ħa',
      'session.next': 'Sessjoni Għoli',
      'session.prev': 'Session taż-ċlase',
      'session.slot.1': 'Żgħa għall sessjoni riċenta 1',
      'session.slot.2': 'Żgħa għall sessjoni riċenta 2',
      'session.slot.3': 'Żgħa għall sessjoni riċenta 3',
      'session.slot.4': 'Żgħa għall sessjoni riċenta 4',
      'session.slot.5': 'Żgħa għall sessjoni riċenta 5',
      'session.slot.6': 'Żgħa għall sessjoni riċenta 6',
      'session.slot.7': 'Żgħa għall sessjoni riċenta 7',
      'session.slot.8': 'Żgħa għall sessjoni riċenta 8',
      'session.slot.9': 'Żgħa għall sessjoni riċenta 9',
      'session.focusSearch': 'Fittex sessjonijiet',
      'session.togglePin': 'Pina / unpina sessjoni attwal',
      'workspace.newWorktree': 'Worktree ħdija',
      'composer.focus': 'Ibsa kumpositor',
      'composer.modelPicker': 'Fopen model tħabija',
      'composer.voice': 'Ibda / jibla kawduzzjoni tal-għodda',
      'view.toggleSidebar': 'Bstat iskwel sessjonijiet',
      'view.toggleRightSidebar': 'Bstat browser fajlni',
      'view.toggleReview': 'Bstat rajjka pane',
      'view.showFiles': 'Tista browser fajlni',
      'view.showTerminal': 'Żgħa terminal',
      'view.newTerminal': 'Terminal Ħid',
      'view.nextTerminal': 'Seħli terminal',
      'view.prevTerminal': "Ta'ħsi terminal",
      'view.closeTerminal': 'Agħmel terminal',
      'view.terminalSelection': 'Ħall iskwahl terminal u kompozitur',
      'view.closeTab': 'Agħmel tab',
      'view.reopenTab': 'Aġġorna tab magħda',
      'view.flipPanes': 'Nġħla luqat il-sidebar',
      'appearance.toggleMode': 'Żgħa claro / ddjim',
      'profile.default': 'Żgħa għal profil għodda',
      'profile.switch.1': 'Żgħa għal profil 1',
      'profile.switch.2': 'Żgħa għal profil 2',
      'profile.switch.3': 'Żgħa għal profil 3',
      'profile.switch.4': 'Żgħa għal profil 4',
      'profile.switch.5': 'Żgħa għal profil 5',
      'profile.switch.6': 'Żgħa għal profil 6',
      'profile.switch.7': 'Żgħa għal profil 7',
      'profile.switch.8': 'Żgħa għal profil 8',
      'profile.switch.9': 'Żgħa għal profil 9',
      'profile.switch.10': 'Badal il-profil 10',
      'profile.switch.11': 'Badal il-profil 11',
      'profile.switch.12': 'Badal il-profil 12',
      'profile.switch.13': 'Badal il-profil 13',
      'profile.switch.14': 'Badal il-profil 14',
      'profile.switch.15': 'Badal il-profil 15',
      'profile.switch.16': 'Badal il-profil 16',
      'profile.switch.17': 'Badal il-profil 17',
      'profile.switch.18': 'Badal il-profil 18',
      'profile.next': "Profil ta' seghda",
      'profile.prev': "Profil ta' taħt",
      'profile.toggleAll': 'Badal il-kijja koll tal-profil',
      'profile.create': 'Oħloq profil',
      'composer.send': 'Aħbix il-messagġa',
      'composer.newline': 'Iħmit il-linja',
      'composer.steer': 'Yarb il-fenħ',
      'composer.queue': 'Telli il-messagġa',
      'composer.sendQueued': 'Aħbix il-fenħ seghda',
      'composer.mention': 'Iħsal fayji, karty, URLs',
      'composer.slash': 'Slasha kommando paletti'
    },
    title: 'Għanja tastature',
    subtitle: open => `Ikklikkja shortcut biex tibdel l-assenjazzjoni tagħha · ${open} jerġa’ jiftaħ dan il-pannell.`,
    search: 'Fittixa għanij…',
    rebind: 'Ibdel l-assenjazzjoni',
    reset: 'Wrestara default',
    resetAll: 'Wrestara koll',
    pressKey: 'Ħallel sletta…',
    set: 'Sodda',
    conflictWith: label => `Assenjat ukoll lil “${label}”`,
    categories: {
      composer: 'Kompozitur',
      profiles: 'Profili',
      session: 'Sessjoni',
      navigation: 'Navigazzjoni',
      view: 'Ahjar'
    }
  },
  language: {
    label: 'Lingwa',
    description: 'Agħżel il-lingwa għall-interfaċċa tad-desktop.',
    saving: 'Qed tiġi salvata l-lingwa…',
    saveError: 'L-aġġornament tal-lingwa falla',
    switchTo: 'Biddel il-lingwa',
    searchPlaceholder: 'Fittex lingwi…',
    noResults: 'Ma nstabet l-ebda lingwa'
  },
  settings: {
    closeSettings: 'Agħlaq l-impostazzjonijiet',
    exportConfig: 'Esporta l-konfigurazzjoni',
    importConfig: 'Importa l-konfigurazzjoni',
    resetToDefaults: 'Irrisettja għall-valuri prestabbiliti',
    resetConfirm: "Irrisettja l-impostazzjonijiet kollha għall-valuri prestabbiliti ta' OpenAmer?",
    exportFailed: 'L-esportazzjoni falliet',
    resetFailed: 'Ir-risettjar falla',
    nav: {
      providers: 'Fornituri',
      providerAccounts: 'Kontijiet',
      providerApiKeys: 'Ċwievet API',
      providerCustomEndpoints: 'Endpoint Azzjaren',
      gateway: 'Gatway',
      apiKeys: 'Għodda u Tasti',
      keybinds: 'Scurti Klavi',
      keysTools: 'Għodda',
      keysSettings: 'Isettaggi',
      mcp: 'MCP',
      archivedChats: 'Chats Arkejdit',
      about: 'Informa',
      billing: 'Fattur',
      notifications: 'Notifika',
      plugins: 'Estensjonijiet',
      groups: {
        chat: 'Taħdit u tweġibiet',
        connect: 'Aċċess u ċwievet',
        behavior: 'Imġieba',
        surface: 'Interfaċċa',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Wiri',
        language: 'Lingwa',
        pet: 'Sieħeb',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Mudell prinċipali',
        fallback: 'Mudelli alternattivi',
        auxiliary: 'Mudelli awżiljari',
        subagents: 'Sottoaġenti',
        moa: "Taħlita ta' Aġenti"
      }
    },
    plugins: {
      empty: 'Għadhom ma ġew installati l-ebda plugins tad-desktop.',
      kinds: {
        bundled: 'inklużi',
        disk: 'fuq id-diska',
        runtime: 'ambjent tal-eżekuzzjoni'
      },
      title: 'Plugins Desktop',
      blurb:
        "Estensjonij UI li nload' għandha app — bundled bl-build, jew noqda' fil-folder desktop-plugins (inkl. kelli OpenAmer jgħand). Disabling jopsq il-plugin live u jkemm jit? survives restarts.",
      count: n => `${n} installat`,
      openFolder: 'Mtabba Plugins Folder',
      rescan: 'Irskano',
      reveal: 'Turi fil File Manager',
      enable: 'Enabla',
      disable: 'Disabla',
      failed: 'Kunc',
      manage: 'Immaniġġja plugins tal-agent'
    },
    notifications: {
      title: 'Notifikazzjonijiet',
      intro:
        'Notifikazzjonijiet tad-desktop nativi, separati mit-toasts tal-app. Dawn huma lokali għall-apparat — kull kompjuter iżomm is-settings tiegħu.',
      enableAll: 'Attiva n-notifikazzjonijiet',
      enableAllDesc: 'Switċ prinċipali. Itfi dan biex tissilenzja kull notifikazzjoni hawn taħt.',
      focusedHint: 'Avviżi tat-tlestija jintwerew biss meta OpenAmer ikun fil-background.',
      kinds: {
        approval: {
          label: 'Tinħtieġ approvazzjoni',
          description: 'Kmand qed jistenna li tapprovah jew tirrifjutah.'
        },
        input: {
          label: 'Tinħtieġ input',
          description: 'OpenAmer staqsa mistoqsija jew għandu bżonn password jew sigriet.'
        },
        turnDone: {
          label: 'Risposta lesta',
          description: 'Dawra spiċċat waqt li OpenAmer kien fil-background.'
        },
        turnError: {
          label: 'Dawra falliet',
          description: 'Dawra spiċċat bi żball.'
        },
        backgroundDone: {
          label: 'Kompitu fil-background lest',
          description: 'Kmand tat-terminal fil-background ġie komplut.'
        },
        credits: {
          label: 'Avviżi dwar il-krediti',
          description: 'Kredit access hu pausa jew restaurat.'
        }
      },
      test: 'Tsend it-test notifika',
      testTitle: 'OpenAmer',
      testBody: 'Il-notifika jikbidel.',
      testSent:
        "It-test huwa imsajt. Jekk ezer wara, checka l-istrument ta' notifika kumplementari tal-OS u l-Focus/Do Not Disturb.",
      testUnsupported: "Il-system ta' dan ma sijjeb l-notifika nativa.",
      completionSoundTitle: 'Sound tal-komplet',
      completionSoundDesc: 'Ijol għandha agent turn fiha. Ispegħa preset u Xemmira fuq hawn.',
      completionSoundPreview: 'Xemmira'
    },
    searchPlaceholder: {
      keys: 'Fittex ċwievet API...',
      mcp: 'Fittex servers MCP...',
      sessions: 'Fittex sessjonijiet arkivjati...',
      about: 'Dħal OpenAmer Desktop',
      config: 'Icogħla settings...',
      gateway: 'Gateway connessjoni...'
    },
    modeOptions: {
      light: {
        label: 'Dawl',
        description: 'Uċuħ tal-desktop qawwija'
      },
      dark: {
        label: 'Skur',
        description: "Spazju tax-xogħol b'inqas tleqqija"
      },
      system: {
        label: 'Sistema',
        description: 'Segwi d-dehra tas-Sistema Operattiva'
      }
    },
    appearance: {
      title: 'Dehra',
      intro:
        'Dawn huma preferenzi tad-dehra għad-desktop biss. Il-modalità tikkontrolla l-luminożità; it-tema tikkontrolla l-paletta tal-aċċent u l-istil tal-wiċċ taċ-chat.',
      colorMode: 'Modalità tal-Kulur',
      colorModeDesc: 'Agħżel modalità fissa jew ħalli lil OpenAmer isegwi s-setting tas-sistema tiegħek.',
      toolViewTitle: 'Wiri tas-Sejħa tal-Għodda',
      toolViewDesc: 'Il-Prodott jaħbi l-payloads mhux ipproċessati tal-għodda; Tekniku juri l-input/output sħiħ.',
      uiScaleTitle: 'Skala tal-UI',
      translucencyTitle: 'Trasluċenza tat-Tieqa',
      translucencyDesc: 'Ara d-desktop tiegħek mit-tieqa kollha. macOS u Windows biss.',
      backdropTitle: 'Sfond taċ-Chat',
      backdropDesc: 'L-immaġni ħafifa tal-istatwa wara l-konversazzjoni.',
      pet: {
        turnOnFailed: 'Ma stajniex nixgħlu l-annimal.',
        turnOffFailed: 'Ma stajniex nitfi l-annimal.',
        title: 'Annimal domestiku',
        intro:
          'Adotta maskot animat ta’ petdex li jżomm f’wiċċ l-app u jirreaġixxi għal dak li jkun qed jagħmel OpenAmer — jiġri waqt li jaħdmu l-għodod, jiċċelebra meta jirnexxu u jitgeddes meta jkun hemm żbalji.',
        restartHint:
          'L-annimali domestiċi jeħtieġu li terġa’ tibda l-app — l-app li qed taħdem infetħet qabel ma żdiedet din il-funzjoni. Agħlaq u erġa’ iftaħ OpenAmer, imbagħad erġa’ lura hawn.',
        on: 'Mixgħul',
        off: 'Mitfi',
        scaleTitle: 'Dimensjoni',
        scaleDesc: 'Aqraġda l-mascott flott. Tkunse kull hawoqaftna.',
        roamTitle: 'Sruġ',
        roamDesc: 'Imħu l-pet li tawazzaq il-window riħ.',
        chooseTitle: "Tista' pet",
        chooseDesc: 'Tpinġi ważdu (jifxif) u tibajjadha.',
        searchPlaceholder: 'Fittixx il-peti…',
        unreachable: 'Ma nħakx għall-petedex gallery. Check is-ser? ...',
        noMatch: query => `Ebda annimal domestiku ma jaqbel ma' "${query}".`,
        installedTag: 'installat',
        generatedTag: 'Ġenerat',
        countCapped: (cap, total) => `Qed jintwerew ${cap} minn ${total} — ittajpja biex tnaqqas ir-riżultati.`,
        count: n => `${n} annimal domestiku${n === 1 ? '' : 's'}.`,
        uninstall: name => `Iddiżinstalla ${name}`,
        delete: name => `Ħassar ${name}`,
        deleteTitle: name => `Tħassar ${name}?`,
        deleteBody: 'Dan permanentment tiba l-pet — ma tinstalla xorta mara.',
        deleteConfirm: 'Ĩd',
        rename: name => `Ibdel isem ${name}`,
        renameTitle: 'Qinżet pet',
        renamePlaceholder: 'Ibomba l-pet',
        renameSave: 'Tajba',
        exportPet: name => `Esporta ${name}`,
        adoptFailed: slug => `Ma setax jiġi adottat ${slug}`,
        uninstallFailed: slug => `Ma setax jiġi ddiżinstallat ${slug}`,
        renameFailed: slug => `Ma setax jinbidel isem ${slug}`,
        exportFailed: slug => `Ma setax jiġi esportat ${slug}`,
        noneAvailable: 'L-ebed il-peti jiknux.'
      },
      uiScaleDesc: (percent: number) =>
        `Ibiddel id-daqs tat-test u tal-kontrolli fl-app kollha. Jaħdem ukoll Cmd/Ctrl ma’ +, - u 0. Bħalissa: ${percent}%.`,
      embedsTitle: 'Embeds inkawż',
      embedsDesc:
        'Il-rich previews jikomdu fuq siti tal-weet-parties (YouTube, X, …). It-request jiprod ix-xuffigur sa jifhamar kemm nużnu l-omma; Sempre jikomduna l-automatikament; Off iħuwa sempli links.',
      embedsAsk: 'Sagħta',
      embedsAlways: 'Aħwa',
      embedsOff: 'Laz',
      embedsReset: (count: number) => `Irrisettja ${count} permess ${count === 1 ? 'service' : 'services'}`,
      product: 'Prodott',
      productDesc: "Attivita' umanitara tal-ils bliż-? t? ri?",
      technical: 'Teknikali',
      technicalDesc: 'Ħu l-? args/results tal-ils u d? det?',
      themeTitle: 'Temi',
      themeDesc: 'Paletti desktop only. Il-m? mod? ik? appl? mf?',
      themeProfileNote: profile => `Issejvjat għall-profil ${profile} — kull profil iżomm it-tema tiegħu.`,
      installTitle: "Installa' minn VS Code",
      installDesc:
        "Paste extension id ta' Marketplace (e.g. dracula-theme.theme-dracula) biex ċ? transform? its? tema? k? desktop palette.",
      installPlaceholder: 'pubblikatur.estensjoni',
      installButton: "Installa'",
      installing: "Sta' b?",
      installError: "Mhux ninstalla' it-temi.",
      installed: name => `“${name}” ġie installat.`,
      removeTheme: 'Remove it-temi',
      importedBadge: 'A?',
      themeDescriptions: {
        cyberpunk: 'Aħdar neon fuq iswed — terminale matrix',
        ember: 'Krimżi sħun u bronż — atmosfera tal-forġa',
        midnight: "Blu-vjola profond b'aċċenti friski",
        mono: 'Skala griża nadifa — minimali u ffokata',
        openamer: "Ħġieġ newtrali b'aċċenti blu OpenAmer",
        'openamer-2026': 'Griżijiet newtrali, azzjonijiet kważi suwed, kompożitur pillola — l-istandard tal-2026',
        slate: 'Blu slate frisk — tema ffukata għall-iżviluppaturi',
        'openamer-2027': 'Kanvas tat-tipkett tat-tfal, obsidian scuro, un segnal blu — lo standard 2027'
      },
      themeSearchPlaceholder: 'Fittex it-temi tiegħek jew fil-VS Code Marketplace…',
      themeMarketplaceTag: 'Mill-VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Verżjoni mhix disponibbli',
      updates: 'Aġġornamenti',
      checkNow: 'Iċċekkja issa',
      checking: 'Qed niċċekkja…',
      seeWhatsNew: "Ara x'hemm ġdid",
      updateNow: 'Aġġorna issa',
      releaseNotes: 'Noti tar-rilaxx',
      onLatest: 'Int fuq l-aħħar verżjoni.',
      installing: 'Aġġornament qed jiġi installat bħalissa.',
      cantUpdate: 'Dan il-build ma jistax jaġġorna ruħu minn ġewwa l-app.',
      cantReach: 'Ma stajniex naslu għas-server tal-aġġornamenti.',
      tapCheck: 'Tektek "Iċċekkja issa" biex tfittex aġġornamenti.',
      justNowSuffix: '· għadu kemm',
      automaticUpdates: 'Aġġornamenti awtomatiċi',
      automaticUpdatesDesc:
        'OpenAmer jiċċekkja aġġornamenti awtomatikament fl-isfond u jgħarrfek meta wieħed ikun lest.',
      never: 'qatt',
      justNow: 'għadu kemm',
      heading: 'OpenAmer għall-kompjuter',
      version: value => `Verżjoni ${value}`,
      updateReady: count => `Aġġornament ġdid lest (${count} bidla${count === 1 ? '' : 's'} inklużi).`,
      lastChecked: age => `Iċċekkjat l-aħħar ${age}`,
      branchCommit: (branch, commit) => `Fergħa ${branch} · Reviżjoni ${commit}`,
      minAgo: count => `${count} minuti ilu`,
      hoursAgo: count => `${count} sigħat ilu`,
      daysAgo: count => `${count} jiem ilu`
    },
    credentials: {
      saving: 'Qed jiġi ffrankat',
      pasteKey: 'Waħħal iċ-ċavetta',
      pasteLabelKey: label => `Waħħal iċ-ċavetta ${label}`,
      optional: 'Mhux obbligatorju',
      enterValueFirst: 'Daħħal valur l-ewwel.',
      couldNotSave: 'Ma setgħetx tiġi ssejvjata l-kredenzjali.',
      remove: 'Neħħi',
      getKey: 'Ikseb ċavetta'
    },
    envActions: {
      credentialActions: 'Azzjonijiet tal-kredenzjali',
      manageInKeys: 'Immaniġġja fiċ-Ċwievet API',
      docs: 'Dokumenti',
      hideValue: 'Aħbi l-valur',
      revealValue: 'Uri l-valur',
      replace: 'Sostitwixxi',
      set: 'Issettja',
      clear: 'Neħħi',
      actionsFor: label => `Azzjonijiet għal ${label}`
    },
    gateway: {
      loading: 'Qed jiġu mgħobbija l-issettjar tal-gateway...',
      unavailableTitle: 'L-issettjar tal-gateway mhux disponibbli',
      unavailableDesc: 'Il-pont IPC tad-desktop ma jesponix l-issettjar tal-gateway.',
      title: 'Konnessjoni tal-Gateway',
      envOverride: 'Sostituzzjoni env',
      intro:
        "OpenAmer Desktop jibda gateway lokali tiegħu b'mod awtomatiku. Uża gateway remot meta trid li din l-app tikkontrolla backend OpenAmer li diġà qed jaħdem fuq magna oħra jew wara proxy affidabbli. Agħżel profil hawn taħt biex tagħtih host remot tiegħu.",
      appliesTo: 'Japplika għal',
      allProfiles: 'Il-profili kollha',
      defaultConnection: "Konnessjoni predefinita għal kull profil li m'għandux sostituzzjoni tiegħu stess.",
      envOverrideTitle: 'Varjabbli tal-ambjent qed jikkontrollaw din is-sessjoni tad-desktop.',
      envOverrideDesc:
        'Neħħi OPENAMER_DESKTOP_REMOTE_URL u OPENAMER_DESKTOP_REMOTE_TOKEN biex tuża l-issettjar salvat hawn taħt.',
      modeTitle: 'Mod tal-konnessjoni',
      localTitle: 'Gateway lokali',
      localDesc: 'Ibda backend OpenAmer privat fuq localhost. Dan huwa l-predefinit u jaħdem offline.',
      inheritTitle: 'Uża l-gateway predefinit',
      inheritDesc: "Neħħi l-override ta' dan il-profil u uża l-konnessjoni predefinita.",
      remoteTitle: 'Gateway remot',
      remoteDesc: "Qabbad dan is-shell tad-desktop ma' backend OpenAmer remot.",
      remoteAuthHint:
        'Il-gateways ospitati jużaw OAuth jew isem tal-utent u password; dawk awto-ospitati jistgħu jużaw token tas-sessjoni.',
      cloudDesc: "Idħol darba fl-OpenAmer Cloud u agħżel mill-aġenti fuq il-kont tiegħek — l-ebda URL x'tpejstja.",
      cloudSignIn: 'Idħol fl-OpenAmer Cloud',
      cloudSignedIn: 'Illoggjat fil-OpenAmer Cloud',
      cloudNeedsSignIn: 'Idħol fl-OpenAmer Cloud biex tiskopri l-aġenti fuq il-kont tiegħek.',
      cloudSignedInDesc: 'Inti illoggjat. Agħżel aġent hawn taħt; is-sessjoni tiġi aġġornata awtomatikament.',
      cloudAgentsTitle: 'L-aġenti tiegħek',
      cloudOrgPickerTitle: 'Agħżel organizzazzjoni',
      cloudOrgSelect: 'Agħżel',
      cloudOrgChange: 'Ibdel l-org',
      cloudLoadingAgents: 'Qed jitgħabbew l-aġenti tiegħek…',
      cloudNoAgents: {
        before: "Ma nstabux aġenti f'dan il-kont. Oħloq wieħed fil-",
        linkText: 'Portal OpenAmer',
        after: ', imbagħad aġġorna.'
      },
      cloudRefresh: 'Aġġorna',
      cloudConnect: 'Qabbad',
      cloudConnecting: 'Qed jikkonnettja…',
      cloudDiscoverFailed: 'Ma setgħux jitgħabbew l-aġenti OpenAmer Cloud tiegħek',
      cloudConnectFailed: "Ma setax jinqabad ma' dak l-aġent",
      cloudSignInFailed: 'Id-dħul fil-OpenAmer Cloud falla',
      cloudSignedOutTitle: 'Ħriġt mill-OpenAmer Cloud',
      cloudSignedOutMessage: 'Is-sessjoni tal-OpenAmer Cloud tnaddfet.',
      cloudConnectedTitle: 'Ikkonnettjat',
      cloudConnectedPill: 'Ikkonnettjat',
      cloudAgentProvisioning: 'Qed jiġi pprovdut…',
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL bażi għall-backend remota tad-dashboard. Prefissi tal-mogħdija huma appoġġjati, pereżempju /openamer.',
      probing: 'Qed jiġi ċċekkjat kif dan il-gateway jawtentika…',
      probeError:
        'Għad ma nistax nilħaq dan il-gateway. Iċċekkja l-URL — il-metodu tal-awtentikazzjoni se jidher ladarba jwieġeb.',
      signedIn: 'Idħolt',
      signIn: 'Idħol',
      signOut: 'Oħroġ',
      authTitle: 'Awtentikazzjoni',
      authSignedInPassword:
        'Dan il-gateway juża isem tal-utent u password. Inti dħalt; is-sessjoni tiġġedded awtomatikament.',
      authSignedInOauth: 'Dan il-gateway juża OAuth. Inti dħalt; is-sessjoni tiġġedded awtomatikament.',
      authNeedsPassword: 'Dan il-gateway juża isem tal-utent u password. Idħol biex tawtorizza din l-app tad-desktop.',
      tokenTitle: 'Token tas-sessjoni',
      tokenDesc:
        'It-token tas-sessjoni tad-dashboard użat għall-aċċess REST u WebSocket. Ħallih vojt biex iżżomm it-token salvat.',
      savedToken: 'salvat',
      pasteSessionToken: 'Waħħal token tas-sessjoni',
      testRemote: 'Ittestja remot',
      saveForRestart: 'Issejvja għar-restart li jmiss',
      saveAndReconnect: "Issejvja u erġa' qabbad",
      diagnostics: 'Dijanjostika',
      diagnosticsDesc: 'Uri desktop.log fil-maniġer tal-fajls tiegħek — utli meta l-gateway ma jibdax.',
      openLogs: 'Iftaħ ir-reġistri',
      incompleteTitle: 'Gateway remot mhux komplut',
      incompleteSignIn: 'Daħħal URL remot u idħol qabel ma taqleb għal remot.',
      incompleteToken: 'Daħħal URL remot u token tas-sessjoni qabel ma taqleb għal remot.',
      incompleteSignInTest: 'Daħħal URL remot u idħol qabel ma tittestja.',
      incompleteTokenTest: 'Daħħal URL remot u token tas-sessjoni qabel ma tittestja.',
      enterUrlFirst: 'Daħħal URL remot l-ewwel.',
      restartingTitle: "Il-konnessjoni tal-gateway qed terġa' tibda",
      savedTitle: 'Issettjar tal-gateway salvat',
      restartingMessage: "OpenAmer Desktop se jerġa' jikkonnettja bl-issettjar salvat — ix-shell jibqa' miftuħ.",
      savedMessage: 'Salvat għar-restart li jmiss.',
      reachableTitle: "Il-gateway remot jista' jintlaħaq",
      signedOutTitle: 'Illoggjat barra',
      signedOutMessage: 'Is-sessjoni tal-gateway remot tħassret.',
      failedLoad: 'L-issettjar tal-gateway ma ntagħbix',
      signInFailed: 'Id-dħul falla',
      signOutFailed: 'Il-ħruġ falla',
      testFailed: 'It-test tal-gateway remot falla',
      applyFailed: 'L-issettjar tal-gateway ma setax jiġi applikat',
      saveFailed: 'L-issettjar tal-gateway ma setax jiġi salvat',
      sshTitle: "Ikkonnettja permezz ta' SSH",
      sshDesc:
        "OpenAmer jinxtegħel fuq ir-remot permezz ta' SSH u jiġi tunneljat għal din l-app — xejn m'għandek tibda jew tesponi int stess. Jeħtieġ aċċess SSH b'ċavetta li jaħdem għall-host.",
      sshTrustHint:
        "L-ewwel ċavetta tal-host ippreżentata tiġi fdata u pinned; bidliet sussegwenti jfallu b'mod magħluq.",
      sshHostDesc: 'user@host, jew alias tal-Host minn ~/.ssh/config.',
      sshHostPick: 'Agħżel host…',
      sshHostPickDesc: 'Alias tal-Host minn ~/.ssh/config, jew Personalizzat biex tittajpja wieħed.',
      sshHostCustom: 'Personalizzat (daħħal manwalment)…',
      sshUserTitle: 'Utent',
      sshUserDesc: 'Vojt = ~/.ssh/config jew l-utent attwali tiegħek.',
      sshUserPlaceholder: 'minn ~/.ssh/config',
      sshPortDesc: "Vojt = 22 jew il-port ta' ~/.ssh/config.",
      sshKeyTitle: 'Fajl tal-identità',
      sshKeyDesc: 'Mogħdija tal-muftieħ privat. Vojt = ssh-agent jew ~/.ssh/config.',
      sshOpenAmerPathTitle: "Mogħdija ta' OpenAmer (mhux obbligatorja)",
      sshOpenAmerPathDesc: 'Mogħdija sħiħa għall-binary openamer remot. Vojt = awto-iskopri.',
      sshOpenAmerPathPlaceholder: 'awto-iskopri',
      sshTestConnection: 'Ittestja SSH',
      sshConnect: 'Qabbad',
      sshButtonsHint: "Salva japplika fl-istartjar li jmiss. Qabbad jerġa' jgħaqqad issa.",
      sshIncompleteHost: 'Daħħal host SSH qabel ma tqabbad.',
      sshErrUnreachable: "Ma setax jilħaq dak il-host permezz ta' SSH. Iċċekkja l-host, il-port, u n-netwerk tiegħek.",
      sshErrAuth:
        "L-awtentikazzjoni SSH falliet. Għabbi l-muftieħ tiegħek fis-ssh-agent (ssh-add) jew issettja IdentityFile f'~/.ssh/config — OpenAmer iħaddem ssh b'mod mhux interattiv.",
      sshErrHostKey:
        "Il-muftieħ tal-host INBIDEL minn meta konnejt l-aħħar. Ivverifika li dan huwa mistenni, imbagħad ħaddem ssh-keygen -R <host> u erġa' qabbad.",
      sshErrNotInstalled:
        "OpenAmer mhuwiex installat fuq il-host remot. Installah hemm (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) jew issettja l-passa ta' OpenAmer.",
      sshErrPlatform:
        "Pjattaforma remota mhux appoġġjata. Il-modalità SSH ta' OpenAmer Desktop tappoġġja hosts remoti Linux, macOS u Windows.",
      sshErrTimeout: "Il-konnessjoni SSH skadiet. Il-host jista' ma jkunx jista' jintlaħaq jew jista' jkun rieqed.",
      sshErrUpdateRequired: "Aġġorna OpenAmer fuq il-host remot qabel ma tikkonnettja b'Desktop SSH.",
      sshErrUnknown: 'Il-konnessjoni SSH falliet.',
      profileConnection: profile =>
        `Il-konnessjoni tintuża biss meta “${profile}” ikun il-profil attiv. Agħżel Uża l-gateway predefinit biex tneħħi l-eċċezzjoni tiegħu.`,
      cloudTitle: 'Is-sħaba ta’ OpenAmer',
      cloudSignInTitle: 'Is-sħaba ta’ OpenAmer',
      cloudOrgRole: role => `Rwol: ${role}`,
      cloudConnectedTo: name => `Konness ma’ ${name}.`,
      cloudStatusLabel: status => `Stat: ${status}`,
      signInWith: provider => `Idħol b'${provider}`,
      authNeedsOauth: provider =>
        `Dan il-gateway juża OAuth. Idħol b'${provider} biex tawtorizza din l-app tad-desktop.`,
      existingToken: value => `Token eżistenti ${value}`,
      connectedTo: (baseUrl, version) => `Kkonnessjonat ma' ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Ospit',
      sshHostPickTitle: 'Ospit',
      sshPortTitle: 'Porth',
      sshReachable: (host, platform) => `Aċċessibbli: ${host} (${platform}) — OpenAmer sabut`
    },
    keys: {
      loading: 'Qed jitgħabbew iċ-ċwievet API u l-kredenzjali...',
      failedLoad: 'Iċ-ċwievet API naqsu milli jitgħabbew',
      empty: "Għadu xejn mhu konfigurat f'din il-kategorija."
    },
    mcp: {
      loading: 'Qed jitgħabbew is-servers MCP...',
      failedLoad: 'Il-konfigurazzjoni MCP naqset milli titgħabba',
      nameRequiredTitle: 'Isem meħtieġ',
      nameRequiredMessage: 'Agħti dan is-server MCP ċavetta tal-konfigurazzjoni.',
      objectRequired: 'Il-konfigurazzjoni tas-server trid tkun oġġett JSON',
      invalidJson: 'JSON MCP mhux validu',
      saveFailed: 'Salvataġġ falla',
      removeFailed: 'Tneħħija falliet',
      gatewayUnavailableTitle: 'Il-gateway mhux disponibbli',
      gatewayUnavailableMessage: "Erġa' kkonnettja l-gateway qabel ma terġa' tgħabbi MCP.",
      reloadedTitle: 'L-għodod MCP ġew mgħobbija mill-ġdid',
      reloadedMessage: 'Skemi ġodda tal-għodod japplikaw għal dawriet ġodda.',
      reloadFailed: 'Ir-rikarikament tal-MCP falla',
      savedTitle: 'Server MCP salvat',
      newServer: 'Server ġdid',
      reload: "Erġa' għabbi l-MCP",
      reloading: "Qed jerġa' jgħabbi...",
      emptyTitle: "M'hemm l-ebda server MCP",
      emptyDesc: 'Żid server stdio jew HTTP biex tesponi għodod MCP.',
      disabled: 'diżattivat',
      editServer: 'Editja s-server',
      name: 'Isem',
      serverJson: 'JSON tas-server',
      remove: 'Neħħi',
      saveServer: 'Salva s-server',
      test: 'Ittestja l-konnessjoni',
      testing: 'Qed jitestja...',
      testFailed: 'Il-konnessjoni falliet',
      tabServers: 'Is-servers',
      tabCatalog: 'Katalgu',
      catalogLoading: 'Qed jgħabbi l-katalgu MCP...',
      catalogLoadFailed: 'It-tagħbija tal-katalgu MCP falliet',
      catalogEmpty: "M'hemmx entrati tal-katalgu disponibbli.",
      catalogInstalled: 'Installat',
      catalogEnabled: 'Attivat',
      catalogNeedsInstall: 'Irid jinbena',
      catalogInstall: 'Installa',
      catalogInstalling: 'Qed jinstalla...',
      catalogEnvRequired: 'Imla l-valuri meħtieġa qabel ma tinstalla.',
      statusConnecting: 'Qed jikkonnettja…',
      statusNeedsAuth: 'Jeħtieġ awtentikazzjoni',
      statusError: 'Żball',
      statusOff: 'Mitfi',
      allServers: 'Is-servers kollha',
      authenticatedTitle: 'Awtentikat',
      waitingForBrowser: 'Qed jistenna l-browser…',
      authenticate: 'Awtentika',
      unsavedConnect: 'Mhux salvata — salva mcp.json biex tikkonnettja.',
      noOutput: "Għad m'hemmx output.",
      savedMessage: name => `${name} japplika wara li jerġa' jitgħabba MCP.`,
      testOk: count => `Kkonnessjonat — għodda ${count}${count === 1 ? '' : 's'} disponibbli`,
      enableServer: name => `Abilita ${name}`,
      disableServer: name => `Deabilita ${name}`,
      serverEnabled: name => `${name} attivat — japplika għal sessjonijiet ġodda.`,
      serverDisabled: name => `${name} diżattivat — japplika għal sessjonijiet ġodda.`,
      toggleFailed: name => `Falliet biex jinbidel ${name}`,
      catalogInstallStarted: name => `Qed jinstalla ${name}... japplika għal sessjonijiet ġodda meta jkun lest.`,
      catalogInstallFailed: name => `Falliet biex jinstalla ${name}`,
      catalogEnvPrompt: name => `${name} jeħtieġ kredenzjali`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} attivat`,
      authenticatedMessage: (server, count) => `${server}: ${count} għodod`,
      enableTool: tool => `Abilita ${tool}`,
      disableTool: tool => `Deabilita ${tool}`
    },
    model: {
      model: 'Mudell',
      applying: 'Qed jiġi applikat...',
      defaultsLabel: 'Predefiniti',
      reasoning: 'Raġunament',
      reasoningOff: 'Mitfi',
      defaultsFailed: 'Ma rnexxielux isalva l-predefiniti tal-mudell',
      auxiliaryTitle: 'Mudelli awżiljari',
      resetAllToMain: 'Irrisettja kollha għall-prinċipali',
      auxiliaryDesc:
        "Il-kompiti ta' għajnuna jaħdmu fuq il-mudell prinċipali b'mod predefinit. Assenja mudell iddedikat lil kwalunkwe kompitu biex tibdel.",
      setToMain: 'Issettja għall-prinċipali',
      change: 'Ibdel',
      autoUseMain: 'awto · uża l-mudell prinċipali',
      providerDefault: '(predefinit tal-fornitur)',
      fallbackAdd: 'Żid riżerva',
      fallbackEmpty: "L-ebda mudell ta' riżerva — jintuża l-mudell predefinit sakemm ma jfallix.",
      notInCatalog: "mhux fil-lista tal-mudelli ta' dan il-fornitur — is-sejħiet jistgħu jużaw riżerva.",
      tasks: {
        vision: {
          label: 'Viżjoni',
          hint: 'Analiżi tal-immaġni'
        },
        web_extract: {
          label: 'Estratt web',
          hint: 'Sommarju tal-paġna'
        },
        compression: {
          label: 'Kompressjoni',
          hint: 'Kompattament tal-kuntest'
        },
        skills_hub: {
          label: 'Ċentru tal-ħiliet',
          hint: 'Fittxija tal-ħiliet'
        },
        approval: {
          label: 'Approvazzjoni',
          hint: 'Approvazzjoni awtomatika intelliġenti'
        },
        mcp: {
          hint: 'Instradament tal-għodod MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ġenerazzjoni tat-titlu',
          hint: 'Titli tas-sessjonijiet'
        },
        curator: {
          label: 'Kuratur',
          hint: 'Reviżjoni tal-użu tal-ħiliet'
        }
      },
      loading: 'Qed jitgħabba l-konfigurazzjoni tal-mudell...',
      appliesDesc:
        'Japplika għas-sessjonijiet ġodda. Uża l-għażla tal-mudell fil-composer biex tbiddel malajr il-chat attiv.',
      provider: 'Fornitur',
      moaDesc:
        'Ikkonfigura presets bl-isem li jidhru bħala mudelli taħt il-fornitur Mixture of Agents. L-aggregatur huwa l-mudell li jaġixxi - imexxi kull pass taċ-ċiklu tal-għodda u l-biċċa l-kbira tal-ispiża tal-eżekuzzjoni tiġi iffatturata lill-fornitur tiegħu.',
      staleAux: (count, names, provider) =>
        `${count} kompitu awżiljarju ${count === 1 ? '' : 's'} (${names}) għadu jiġi esegwit fuq ${provider}, mhux fuq il-mudell prinċipali tiegħek.`,
      otherProviders: 'fornituri oħra',
      setDefault: 'Issettja bħala predefinit',
      addPreset: 'Żid preset',
      addReference: "Żid mudell ta' referenza",
      aggregator: 'Aggregatur'
    },
    providers: {
      connectAccount: 'Qabbad kont',
      haveApiKey: 'Għandek ċavetta API minflok?',
      intro:
        "Idħol b'sottoskrizzjoni — l-ebda ċavetta API x'tikkopja. OpenAmer imexxi d-dħul fil-browser għalik, hawn stess fl-app.",
      connected: 'Imqabbad',
      collapse: 'Kollassa',
      connectAnother: 'Qabbad fornitur ieħor',
      otherProviders: 'Fornituri oħra',
      disconnect: 'Skonnettja',
      disconnectInTerminal: 'Iddisconnetti (iħaddem il-kmand tat-tneħħija fit-terminal)',
      removedTitle: 'Kont tneħħa',
      noProviderKeys: "M'hemmx ċwievet API tal-fornitur disponibbli.",
      searchKeys: 'Fittex fornituri…',
      noKeysMatch: 'L-ebda fornitur ma jaqbel mat-tfittxija tiegħek.',
      localEndpoint: {
        title: 'Endpoint lokali / personalizzat',
        description:
          "Ipponta OpenAmer lejn kwalunkwe endpoint kompatibbli ma' OpenAI (Zyphra, vLLM, llama.cpp, Ollama, eċċ)."
      },
      loading: 'Qed jitgħabbew il-fornituri...',
      removeConfirm: provider => `Rimuvi ${provider}?`,
      removeExternalGeneric: provider => `${provider} huwa ġestit mis-CLI tiegħu stess — neħħih minn hemm.`,
      removeKeyManaged: provider => `${provider} huwa kkonfigurat b'ċavetta API. Neħħih minn Ċwievet API.`,
      removeTerminalConfirm: (provider, command) =>
        `Dikkonnetta ${provider}? Dan jesaħħaħ "${command}" fit-terminal biex jiċċara l-kredenzjali.`,
      removeTerminalRunning: provider => `Qed jesaħħaħ dikkonnessjoni ${provider} fit-terminal…`,
      removedMessage: provider => `${provider} tneħħa.`,
      failedRemove: provider => `Ma setax jirrimuvi ${provider}`
    },
    sessions: {
      autoArchiveFailed: 'Ma setax jaġġorna l-awto-arkivju',
      defaultDirTitle: 'Direttorju prestabbilit tal-proġett',
      defaultDirDesc:
        "Sessjonijiet ġodda jibdew f'dan il-folder sakemm ma tagħżilx ieħor. Ħallih mhux issettjat biex tuża d-direttorju tad-dar tiegħek.",
      defaultDirUpdated:
        'Id-direttorju prestabbilit tal-proġett ġie aġġornat — ibda chat ġdid (Ctrl/⌘+N) biex jieħu effett',
      change: 'Biddel',
      choose: 'Agħżel',
      clear: 'Ħassar',
      notSet: 'Mhux issettjat',
      failedLoad: 'Ma setgħux jiġu llowdjati s-sessjonijiet arkivjati',
      unarchiveFailed: 'It-tneħħija mill-arkivju falliet',
      deleteFailed: 'It-tħassir falla',
      updateDirFailed: 'Ma setax jaġġorna d-direttorju prestabbilit',
      clearDirFailed: 'Ma setax iħassar id-direttorju prestabbilit',
      loading: 'Qed jitgħabbew is-sessjonijiet arkivjati…',
      archivedTitle: 'Sessjonijiet arkivjati',
      archivedIntro:
        'Taħditiet arkivjati huma moħbija mill-ġenb iżda jżommu l-messaġġi kollha tagħhom. Ctrl/⌘-click taħdita fil-ġenb biex tarkivjaha.',
      emptyArchivedTitle: 'Xejn arkivjat',
      emptyArchivedDesc: 'Arkivja taħdita biex taħbiha hawn.',
      unarchive: 'Neħħi mill-arkivju',
      deletePermanently: "Ħassar b'mod permanenti",
      restored: 'Restawrat',
      autoArchiveTitle: 'Awto-arkivja taħditiet mhux użati',
      autoArchiveDesc:
        'Awtoarkivja taħditiet li ma tkunx messejt għal xi żmien. Taħditiet ippinajati qatt ma jiġu arkivjati, u xejn ma jiġi mħassar — taħditiet arkivjati biss jiċċaqalqu hawn.',
      autoArchiveDaysLabel: 'Arkivja wara',
      autoArchiveDaysUnit: "jiem ta' inattività",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Iħżif permanentement "${title}"? Dan ma jistax jirtorna lura.`,
      defaultsTo: label => `Default għal ${label}.`
    },
    toolsets: {
      loadingConfig: 'Qed tiġi llowdjata l-konfigurazzjoni',
      savedTitle: 'Kredenzjali salvati',
      removedTitle: 'Kredenzjali mneħħija',
      set: 'Issettjat',
      notSet: 'Mhux issettjat',
      selectedTitle: 'Fornitur magħżul',
      failedLoad: 'Il-konfigurazzjoni tal-għodda ma setgħetx tiġi llowdjata',
      noProviderOptions:
        "Dan is-sett ta' għodda m'għandu l-ebda għażliet tal-fornituri — attivah u jaħdem mas-setup attwali tiegħek.",
      noProviders: "Bħalissa m'hemm l-ebda fornitur disponibbli għal dan is-sett ta' għodda.",
      ready: 'Lest',
      needsSignIn: 'Jeħtieġ id-dħul',
      needsSetup: 'Jeħtieġ setup',
      openamerIncluded: 'Inkluż mal-abbonament OpenAmer — idħol fil-Portal OpenAmer biex tattivah.',
      openamerAuthNeededTitle: 'Idħol fil-Portal OpenAmer',
      openamerAuthSignIn: 'Idħol',
      openamerAuthDoneTitle: 'Portal OpenAmer konness',
      openamerAuthDoneMessage: 'Il-backends tal-abbonament tiegħek issa huma attivi.',
      openamerAuthFailed: 'Id-dħul fil-Portal OpenAmer ma tlestiex',
      noApiKeyRequired: "M'hemm bżonn l-ebda API key.",
      postSetupInstalledHint: "Installat. Erġa' mexxi s-setup biss jekk xi ħaġa mhix taħdem.",
      postSetupRun: 'Mexxi s-setup',
      postSetupRerun: "Erġa' mexxi s-setup",
      postSetupInstalled: 'Installat',
      postSetupRunning: 'Qed jinstalla…',
      postSetupStarting: 'Qed jibda…',
      postSetupCompleteTitle: 'Setup komplut',
      postSetupErrorTitle: 'Is-setup spiċċa bi żbalji.',
      webCapabilityUnset: 'mhux stabbilit',
      webUseForSearch: 'Uża għat-Tiftix',
      webUseForExtract: 'Uża għall-Estrazzjoni',
      webUsedForSearch: 'Backend tat-Tiftix',
      webUsedForExtract: 'Backend tal-Estrazzjoni',
      loadingModels: 'Qed jitgħabba l-katalgu tal-mudelli...',
      modelSectionTitle: 'Mudell',
      modelInUse: 'Qed jintuża',
      modelDefault: 'predefinit',
      modelInactiveHint: 'Agħżel dan il-backend l-ewwel biex tbiddel il-mudell tiegħu.',
      modelSelectedTitle: 'Mudell magħżul',
      terminalBackend: {
        sectionTitle: 'Backend tal-eżekuzzjoni',
        loading: 'Qed jiġu ċċekkjati l-backends tal-eżekuzzjoni…',
        failedLoad: 'Ma setgħux jitgħabbew il-backends tat-terminal',
        ready: 'Lest',
        needsSetup: 'Jeħtieġ konfigurazzjoni',
        unavailable: 'Mhux disponibbli',
        inUse: 'Qed jintuża',
        selectedTitle: 'Backend magħżul',
        needsSetupHint: "Tista' tagħżel dan il-backend issa — il-kmandi se jfallu sakemm titlesta l-konfigurazzjoni.",
        selectedMessage: backend =>
          `Il-kmandi tat-terminal issa jissaħħu via ${backend}. Japplika għal sessjonijiet ġodod.`,
        failedSelect: backend => `Falliet biex iselezzjona ${backend}`
      },
      savedMessage: key => `${key} ġie aġġornat.`,
      removedMessage: key => `${key} tneħħa.`,
      failedSave: key => `Falliet biex isalva ${key}`,
      failedRemove: key => `Falliet biex jirrimuvi ${key}`,
      failedReveal: key => `Falliet biex jirrivela ${key}`,
      removeConfirm: key => `Rimuvi ${key} minn .env?`,
      selectedMessage: provider => `${provider} issa huwa attiv.`,
      failedSelect: provider => `Falliet biex iselezzjona ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} ġie ssejvjat iżda mhux se jiġi attivat qabel tidħol fil-Portal ta’ OpenAmer.`,
      postSetupHint: step =>
        `Dan il-backend jeħtieġ installazzjoni darba waħda (${step}). Jissaħħaħ fuq din il-makina — jista' jieħu ftit minuti.`,
      postSetupCompleteMessage: step => `${step} ġie installat.`,
      postSetupErrorMessage: step => `Iċċekkja l-log ta' ${step}.`,
      postSetupFailed: step => `Falliet biex jesaħħaħ is-setup ta' ${step}`,
      webSearchActive: backend => `Fittex: ${backend}`,
      webExtractActive: backend => `Estrai: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} issa jieħu ħsieb ${capability} tal-web.`,
      failedSelectCapability: provider => `Falliet biex isetja ${provider}`,
      modelCount: count => `Mudell ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} japplika għal sessjonijiet ġodda.`,
      failedSelectModel: model => `Falliet biex iselezzjona ${model}`
    },
    sections: {
      model: 'Modell',
      chat: 'Khat',
      appearance: 'Erfana',
      workspace: 'Spazio tal-lavoro',
      safety: 'Safett',
      memory: 'Memorja & Contesto',
      voice: 'Voce',
      advanced: 'Avanzat'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Nem',
      noneParen: '(lem)',
      builtinOnly: 'Bultin kel',
      notSet: 'Mhux set',
      commaSeparated: 'Valūri komi-sifrin',
      loading: 'Staġun OpenAmer konfigurazzjoni...',
      emptyTitle: "L-ebda li m'għandx koneċjoni",
      emptyDesc: 'Din sezzjoni għandha el? no',
      failedLoad: 'Settings naqal? no',
      autosaveFailed: 'Autosave neħħi',
      imported: 'Config iħtarr?',
      invalidJson: 'Konfigurazzjoni mija?',
      keepAwakeTitle: 'T? no',
      keepAwakeDesc:
        "Żomm dan il-kompjuter imqajjem biex l-eżekuzzjonijiet twal jew ta' matul il-lejl ikomplu. Id-dawl tal-iskrin xorta jista' jitbaxxa."
    },
    customEndpoints: {
      title: 'Punti tat-tmiem personalizzati',
      delete: 'Ħassar punt tat-tmiem',
      emptyTitle: 'L-ebda punt tat-tmiem personalizzat',
      emptyDesc: "Żid punt tat-tmiem kompatibbli ma' OpenAI hawn taħt.",
      providerId: 'ID tal-fornitur',
      endpointUrl: 'URL tal-punt tat-tmiem',
      defaultModel: 'Mudell predefinit',
      apiKey: 'Ċavetta API',
      useForNewChats: 'Uża għal taħditiet ġodda',
      discover: 'Skopri mudelli',
      newEndpoint: 'Punt tat-tmiem ġdid'
    },
    computerUse: {
      checking: 'Qed jiġi ċċekkjat l-istatus tal-Użu tal-Kompjuter…',
      installHint: 'Installa l-backend cua-driver hawn taħt biex tikkontrolla dan il-kompjuter.',
      screenRecording: 'Reġistrazzjoni tal-Iskrin',
      driverHealth: 'Saħħa tas-sewwieq',
      ready: 'L-Użu tal-Kompjuter huwa lest. Itlob lill-aġent biex jikkattura app u jikklikkja madwar.'
    },
    uninstall: {
      dangerZone: "Żona ta' periklu",
      confirm: 'Ikkonferma d-diżinstallazzjoni',
      action: 'Iddiżinstalla OpenAmer',
      guiTitle: 'Iddiżinstalla l-GUI tal-Chat biss',
      guiDesc: 'Neħħi din l-app tad-desktop. L-aġent OpenAmer, il-konfigurazzjoni tiegħek u ċ-ċhats kollha jibqgħu.',
      guiConsequence: 'il-GUI tal-Chat tad-desktop (din l-app u d-dejta tagħha)',
      liteTitle: 'Iddiżinstalla l-GUI + l-aġent, żomm id-dejta tiegħi',
      liteDesc:
        'Neħħi l-app u l-aġent OpenAmer, imma żomm il-konfigurazzjoni, iċ-ċhats u s-sigrieti għal installazzjoni mill-ġdid fil-futur.',
      liteConsequence: 'il-GUI tal-Chat u l-aġent OpenAmer (il-konfigurazzjoni, iċ-ċhats u s-sigrieti jinżammu)',
      fullTitle: 'Iddiżinstalla kollox',
      fullDesc:
        'Neħħi l-app, l-aġent u d-dejta kollha tal-utent - il-konfigurazzjoni, iċ-ċhats, ix-xogħlijiet skedati, is-sigrieti, ir-reġistri.',
      fullConsequence:
        'KOLLOX - il-GUI tal-Chat, l-aġent OpenAmer, u l-konfigurazzjoni, iċ-ċhats, is-sigrieti u r-reġistri kollha tiegħek'
    },
    billingUi: {
      threshold: 'Limitu',
      thresholdAria: 'Limitu tar-riforniment awtomatiku',
      reloadTo: 'Iċċarġja mill-ġdid sa',
      reloadToAria: 'Ammont tar-riforniment awtomatiku',
      turnOffQuestion: 'Titfi r-riforniment awtomatiku?',
      turnOff: 'Itfi',
      disable: 'Iddiżattiva',
      openVerification: 'Iftaħ il-paġna tal-verifika',
      dismiss: 'Warrab',
      waiting: 'Qed nistenna l-link tal-verifika…',
      verifyToContinue: 'Ivverifika biex tkompli',
      openPortal: 'Iftaħ il-portal',
      currentPlan: 'Pjan attwali',
      scheduled: 'Iskedat',
      downgrade: 'Naqqas il-pjan',
      backToBilling: 'Lura għall-ħlas',
      plans: 'Pjanijiet',
      noPlans: "Bħalissa m'hemmx pjanijiet disponibbli biex tbiddel għalihom.",
      tryAgain: "Erġa' pprova"
    },
    memoryProvider: {
      loadFailed: error => `Is-settings tal-fornitur tal-memorja ma tgħabbewx: ${error}`,
      retry: 'Ipprova mill-ġdid',
      loading: 'Qed jitgħabbew is-settings tal-fornitur tal-memorja...',
      settingsTitle: label => `Is-settings ta' ${label}`,
      pillSet: label => `${label} stabbilit`,
      pillUnset: label => `${label} mhux stabbilit`,
      fullConfig: 'Konfigurazzjoni sħiħa…'
    }
  },
  skills: {
    tabSkills: 'Ħiliet',
    tabToolsets: 'Għodda',
    tabHub: 'Esplora l-Hub',
    all: 'Kollha',
    searchSkills: 'Fittex ħiliet...',
    searchToolsets: 'Fittex għodda...',
    refresh: 'Aġġorna l-ħiliet',
    refreshing: 'Qed jiġu aġġornati l-ħiliet',
    loading: 'Qed jitgħabbew il-kapaċitajiet...',
    noSkillsTitle: 'Ma nstabu ħiliet',
    noSkillsDesc: "Ipprova fittex aktar wiesa' jew kategorija differenti.",
    noToolsetsTitle: "Ma nstabu settijiet ta' għodda",
    noToolsetsDesc: 'Ipprova tfittxija aktar wiesgħa.',
    noDescription: 'L-ebda deskrizzjoni.',
    configured: 'Ikkonfigurat',
    needsKeys: 'Jeħtieġ ċwievet',
    visionModelHint:
      'Il-Viżjoni tuża l-konfigurazzjoni tal-mudell awżiljarju tiegħek — il-mudell li jiflaħ għall-immaġni jintgħażel hemmhekk, mhux għal kull fornitur hawn.',
    visionModelLink: "Agħżel mudell tal-viżjoni f'Impostazzjonijiet → Mudelli",
    skillsLoadFailed: 'Il-ħiliet naqsu milli jitgħabbew',
    toolsetsRefreshFailed: 'Is-settijiet tal-għodda ma rnexxielhomx jitġeddu',
    skillEnabled: 'Ħila attivata',
    skillDisabled: 'Ħila diżattivata',
    toolsetEnabled: 'Sett tal-għodda attivat',
    toolsetDisabled: 'Sett tal-għodda diżattivat',
    sortMostUsed: 'L-aktar użati',
    sortMostUsedDesc: '↓ L-aktar użati',
    sortLeastUsedAsc: '↑ L-inqas użati',
    enableAll: 'Attiva kollha',
    disableAll: 'Iddiżattiva kollha',
    disableUnused: 'Iddiżattiva mhux użati',
    bulkNoChange: "Xejn x'jinbidel.",
    provenance: {
      agent: 'Mgħallma',
      bundled: 'Integrat',
      hub: 'Tabor'
    },
    changesApplyNewSessions: 'Il-bidliet japplikaw għal sessjonijiet ġodda.',
    skillUpdated: 'Ħila aġġornata',
    edit: 'Editja',
    archive: 'Arkivja',
    skillArchivedTitle: 'Ħila arkivjata',
    skillArchivedMessage: "Jista' jiġi restawrat permezz ta' openamer curator restore.",
    hub: {
      searchPlaceholder: 'Fittex fil-hub tal-ħiliet',
      search: 'Fittex',
      searching: 'Qed tfittex...',
      connectingHubs: 'Qed tikkonnettja mal-hubs tal-ħiliet...',
      connectedHubs: 'Hubs konnessi:',
      featured: 'Ħiliet prominenti',
      landingHint:
        'Fittex fil-hub biex tissfoglia ħiliet installabbli mill-indiċi uffiċjali, GitHub, u sorsi tal-komunità.',
      noResults: 'Ma nstabu l-ebda ħiliet li jaqblu fil-hub.',
      installed: 'Installati',
      install: 'Installa',
      installing: 'Qed jinstalla...',
      uninstall: 'Iddiżinstalla',
      uninstalling: 'Qed jiddiżinstalla...',
      updateAll: 'Aġġorna l-installati',
      updating: 'Qed jaġġorna...',
      preview: 'Previżjoni',
      scan: 'Skennja',
      scanning: 'Qed jiskennja...',
      close: 'Agħlaq',
      files: 'Fajls',
      noReadme: "Din il-ħila m'għandhiex preview ta' SKILL.md.",
      trust: {
        builtin: 'Integrat',
        trusted: 'Fdat',
        community: 'Komunità'
      },
      verdictSafe: 'Sigur',
      verdictCaution: 'Kawtela',
      verdictDangerous: 'Perikoluż',
      policyAllow: 'Installazzjoni permessa',
      policyAsk: 'Irrevedi qabel tinstalla',
      policyBlock: 'Installazzjoni mblukkata mill-politika',
      noFindings: "Ebda sejbiet ta' sigurtà.",
      updateStarted: 'Qed jiġu aġġornati l-ħiliet installati...',
      actionFailed: 'Azzjoni tal-ħila falliet',
      actionLog: 'Reġistru tal-azzjonijiet',
      loadFailed: 'Il-hub tal-ħiliet ma rnexxilux jitgħabba',
      previewFailed: 'Il-preview tal-ħila falla',
      scanFailed: 'L-iskann tas-sigurtà falla',
      searchFailed: 'It-tfittxija fil-hub falliet',
      resultCount: (count, ms) => `${count} riżultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Time out: ${sources}`,
      findings: count => `${count} sejba${count === 1 ? '' : 's'}`,
      installStarted: name => `Qed jinstalla ${name}...`,
      uninstallStarted: name => `Qed jiddeinstalla ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} settijiet ta’ għodod attivati`,
    configureToolset: label => `Konfigura ${label}`,
    toggleToolset: label => `Biddel il-toolset ${label}`,
    appliesToNewSessions: name => `${name} japplika għal sessjonijiet ġodda.`,
    failedToUpdate: name => `Falliet biex jaġġorna ${name}`,
    sortAlpha: 'A–Ż',
    bulkUpdated: count => `Aġġornat ${count} ${count === 1 ? 'item' : 'items'} għal sessjonijiet ġodda.`,
    usageCount: count => `użat ${count}×`,
    emptyNoneFound: noun => `Ebda ${noun} sabut`,
    emptyNothingMatches: query => `Xejn ma jkkunsenta ma' “${query}”.`,
    emptyNoneAvailable: noun => `Ebda ${noun} disponibbli għadu.`,
    tabPlugins: 'Plug-in',
    searchPlugins: 'Fitni plugins...',
    pluginsCount: n => `${n} żidiet`,
    pluginsEmptyTitle: "M'ħu plugins maħluqa",
    pluginsEmptyDesc: "Installa waħda minn repo Git hawn fuq — plugins tal-agent jibqa' inerti sakemm maħżmu.",
    pluginsNoMatch: "M'ħu plugin li jaqbel ma' din il-bidliet",
    pluginsLoadFailed: 'Ma stajtx tħallas plugins',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Plugin "${name}" installat`,
    pluginsInstallFailed: 'Installa fallita',
    pluginsInstallPlaceholder: 'owner/repo jew https://github.com/owner/repo',
    pluginsRescan: 'Skannja mill-ġdid',
    pluginsRescanFailed: 'Rescan fallita',
    pluginsStatusDisabled: 'maħżmu',
    pluginsStatusEnabled: 'maħżmu',
    pluginsSearchFailed: 'It-tfittxija fuq GitHub falliet',
    pluginsDiscoverAction: query => `Fittex fuq GitHub għal "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repożitorji bit-tikketta openamer-plugin għal "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Xejn fuq GitHub għal "${query}" — it-tfittxija ssibu biss repositories li għandhom it-topic openamer-plugin, u t-tfittxija fuq GitHub mingħajr awtentikazzjoni hija limitata. Installaw owner/repo eżatt hawn fuq minflok.`,
    pluginsStatusInactive: 'inattiv',
    pluginsToggleFailed: 'Ma setax tinbidel l-istat tal-plugin'
  },
  starmap: {
    title: 'Graff tal-Memorja',
    close: 'Agħlaq il-graff tal-memorja',
    refresh: 'Aġġorna',
    memory: 'Memorja',
    filterAll: 'Kollha',
    filterUsed: 'Użati',
    filterLearned: 'Mgħallma',
    viewGraph: 'Graff',
    loadFailed: 'Il-graff tal-memorja ma setax jitgħabba',
    loading: 'Qed jitgħabba…',
    emptyTitle: "S'issa xejn mgħallem",
    emptyDesc: 'Hekk kif OpenAmer jibni ħiliet u memorji għax-xogħol tiegħek, dawn jidhru hawn.',
    share: 'Aqsam il-mappa',
    shareHint:
      'Ikkopja l-kodiċi biex taqsam din il-mappa, jew waħħal wieħed biex titgħabba. Jinkludi biss it-tqassim, mhux il-memorja jew it-test tal-ħiliet tiegħek.',
    shareTitle: 'Importa / Esporta l-mappa',
    sharePlaceholder: 'Waħħal kodiċi tal-mappa…',
    copy: 'Ikkopja l-kodiċi tal-mappa',
    copied: 'Ikkopjat!',
    importMap: 'Importa mappa',
    importBtn: 'Għabbi',
    importEmpty: 'Waħħal kodiċi tal-mappa biex tgħabbiha.',
    importedBadge: 'mappa importata',
    resetToMine: 'Lura għall-mappa tiegħi',
    subtitle: (nodes, clusters) => `${nodes} ħiliet f’${clusters} kategoriji`,
    importSuccess: nodes => `Tgħabbiet mappa b'${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Agħlaq l-aġenti',
    title: 'Oħloq siġra',
    subtitle: "Attività f'ħin reali tas-subaġenti għad-dawra attwali.",
    emptyTitle: 'Ebda subaġenti ħajjin',
    emptyDesc: 'Meta dawra tiddelega xogħol, l-aġenti tfal jistrimjaw il-progress tagħhom hawn.',
    running: 'Qed jaħdem',
    failed: 'Falla',
    done: 'Lest',
    streaming: 'Qed jistrimja',
    files: 'Fajls',
    ageNow: 'issa',
    moreFiles: count => `+${count} aktar fajls`,
    delegation: index => `Delegazzjoni ${index}`,
    workers: count => `${count} ħaddiema`,
    workersActive: count => `${count} attivi`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} attivi`,
    failedCount: count => `${count} fallew`,
    toolsCount: count => `${count} għodod`,
    filesCount: count => `${count} fajls`,
    updatedAgo: age => `aġġurnat ${age}`,
    ageSeconds: seconds => `${seconds} sek ilu`,
    ageMinutes: minutes => `${minutes} min ilu`,
    ageHours: hours => `${hours} sigħ ilu`,
    ageDays: days => `${days} j ilu`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sek`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Agħlaq iċ-ċentru tal-kmand',
    paletteTitle: 'Paletta tal-kmandi',
    back: 'Lura',
    searchPlaceholder: 'Fittex sessjonijiet, veduti u azzjonijiet',
    goTo: 'Mur għal',
    goToSession: 'Mur għas-sessjoni',
    branches: 'Fergħat',
    commands: 'Kmandi',
    commandCenter: 'Ċentru tal-Kmandi',
    appearance: 'Dehra',
    settings: 'Impostazzjonijiet',
    changeTheme: 'Ibdel it-tema',
    changeColorMode: 'Ibdel il-modalità tal-kulur…',
    pets: {
      title: 'Annimali domestiċi',
      placeholder: 'Fittex annimali domestiċi…',
      loading: 'Qed titgħabba l-gallerija tal-petdex…',
      error: 'Ma nistax nasal għall-gallerija tal-petdex.',
      staleBackend: "Erġa' ibda OpenAmer biex tuża l-annimali domestiċi — il-backend jiġi qabel din il-karatteristika.",
      empty: 'Ebda annimali domestiċi li jaqblu.',
      turnOff: 'Itfi',
      turnOn: 'Ixgħel',
      installed: 'Installat',
      generatedTag: 'Iġġenerat',
      adoptFailed: 'Ma setax jiġi adottat dak l-annimal domestiku.',
      toggleFailed: 'Ma setax jixgħel/itfi l-annimal domestiku.',
      noneAvailable: 'Ebda annimali domestiċi disponibbli — agħżel wieħed hawn taħt biex tinstalla.'
    },
    generatePet: {
      title: 'Iġġenera pet',
      placeholder: 'Iddeskrivi pet biex tiġġenera…',
      promptHint: 'Ittajpja deskrizzjoni, imbagħad agħfas Enter biex tabbozza erba’ dehriet.',
      readyHint: 'Agħfas Enter biex tabbozza erba’ dehriet mid-deskrizzjoni tiegħek.',
      generate: 'Iġġenera',
      generating: 'Qed jiġġenera…',
      retry: 'Erġa’ pprova',
      hatch: 'Faqqas',
      spawning: 'Qed jitfaċċa…',
      hatching: 'Qed jfaqqas il-pet tiegħek…',
      hatchingSub: 'Qed nagħtih il-ħajja…',
      hatched: 'Faqqas!',
      hatchComposing: 'Qed inqabbad il-biċċiet…',
      hatchSaving: 'Kważi wasalna…',
      namePlaceholder: 'Semmi l-pet tiegħek',
      staleBackend: 'Aġġorna OpenAmer biex jiġġenera pets.',
      backgroundHint: 'Tista’ tagħlaq dan — OpenAmer javżak meta jkun lest.',
      slowProviderHint: 'Dan jista’ jieħu diversi minuti',
      remix: 'Remixja',
      remixConfirmTitle: 'Remixja din id-dehra?',
      remixConfirmBody:
        "Dan jiġġenera sett ġdid ta' abbozzi billi juża dan bħala punt tat-tluq. Jista' jieħu diversi minuti.",
      genericError: "Ġenerazzjoni falliet — erġa' pprova jew agħżel suġġeriment.",
      referenceImageTooLarge: "L-immaġni ta' referenza kbira wisq. Uża waħda taħt 16 MB.",
      referenceImageInvalid: "Ma setax jinqara dik l-immaġni ta' referenza. Ipprova PNG, JPG, WebP, jew GIF.",
      adopt: 'Adotta',
      startOver: 'Ibda mill-ġdid',
      hatchRow: (_state, done, total) => `Qed jiskessa l-frame ${done} minn ${total}…`
    },
    installTheme: {
      title: 'Installa tema…',
      pageTitle: 'Installa tema',
      placeholder: 'Fittex fil-VS Code Marketplace...',
      loading: 'Qed infittex fil-Marketplace...',
      error: 'Ma setax jintlaħaq il-Marketplace.',
      empty: 'L-ebda tema li taqbel.',
      install: 'Installa',
      installing: 'Qed jinstalla...',
      installed: 'Installat',
      installs: count => `${count} installazzjonijiet`
    },
    settingsFields: 'Oqsma tal-impostazzjonijiet',
    mcpServers: 'Servers MCP',
    archivedChats: 'Chats arkivjati',
    sections: {
      maintenance: 'Manutenzjoni',
      sessions: 'Sessjonijiet',
      system: 'Sistema',
      usage: 'Użu'
    },
    sectionDescriptions: {
      maintenance: "Dijanjostika, kopji ta' sikurezza, kuratur u data tal-memorja",
      sessions: 'Fittex u ġestixxi sessjonijiet',
      system: 'Status, reġistri u azzjonijiet tas-sistema',
      usage: 'Token, spiża u attività tal-ħiliet maż-żmien'
    },
    nav: {
      newChat: {
        title: 'Sessjoni ġdida',
        detail: 'Ibda sessjoni ġdida'
      },
      settings: {
        title: 'Impostazzjonijiet',
        detail: "Ikkonfigura d-desktop ta' OpenAmer"
      },
      skills: {
        title: 'Kapaċitajiet',
        detail: 'Ħiliet, għodod u servers MCP'
      },
      messaging: {
        title: 'Messaġġi',
        detail: 'Issettja Telegram, Slack, Discord u aktar'
      },
      artifacts: {
        title: 'Artefatti',
        detail: 'Esplora riżultati ġġenerati'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pannell tas-sessjonijiet',
        detail: 'Fittex, waħħal u ġestixxi sessjonijiet'
      },
      system: {
        title: 'Pannell tas-sistema',
        detail: "Status tal-gateway, reġistri, erġa' ibda/aġġorna"
      },
      usage: {
        title: 'Panel tal-Użu',
        detail: 'Token, spiża u attività tal-ħiliet'
      }
    },
    providerNavigate: 'Navigazzjoni',
    providerSessions: 'Sessjonijiet',
    refresh: 'Aġġorna',
    refreshing: 'Qed jaġġorna...',
    noResults: 'Ma nstabux riżultati li jaqblu.',
    pinSession: 'Ippinja s-sessjoni',
    unpinSession: 'Neħħi l-pin tas-sessjoni',
    exportSession: 'Esporta s-sessjoni',
    deleteSession: 'Ħassar is-sessjoni',
    noSessions: "Għadhom m'hemmx sessjonijiet.",
    gatewayRunning: 'Il-gateway tal-messaġġi qed jaħdem',
    gatewayStopped: 'Il-gateway tal-messaġġi waqaf',
    restartGateway: "Erġa' ibda l-gateway",
    gatewayRestartFailed: 'It-tħaddim mill-ġdid tal-gateway falla.',
    updateOpenAmer: 'Aġġorna OpenAmer',
    actionRunning: 'qed jaħdem',
    actionDone: 'komplut',
    actionFailed: 'falla',
    actionStartedWaiting: 'Azzjoni bdiet, qed jistenna l-istatus...',
    loadingStatus: 'Qed jitgħabba l-istatus...',
    recentLogs: 'Logs riċenti',
    noLogs: "Għad m'hemmx logs mgħobbija.",
    statSessions: 'Sessjonijiet',
    statApiCalls: 'Sejħiet API',
    statTokens: 'Tokens dħul/ħruġ',
    statCost: 'Kost stmat',
    loadingUsage: 'Qed jitgħabba l-użu...',
    retry: "Erġa' pprova",
    dailyTokens: "Tokens ta' kuljum",
    input: 'dħul',
    output: 'ħruġ',
    noDailyActivity: "L-ebda attività ta' kuljum.",
    topModels: 'Mudelli ewlenin',
    noModelUsage: "Għad m'hemmx użu tal-mudelli.",
    topSkills: 'Ħiliet ewlenin',
    noSkillActivity: "Għad m'hemmx attività tal-ħiliet.",
    logFile: 'Fajl tal-log',
    logLevel: 'Livell',
    logSearchPlaceholder: 'Iffiltra linji tal-log...',
    maintenance: {
      runOps: 'Dijanjostika',
      doctor: 'Mexxi doctor',
      doctorDesc: "Iċċekkja s-saħħa ta' installazzjoni, konfigurazzjoni u fornituri",
      securityAudit: 'Awdit tas-sigurtà',
      securityAuditDesc: 'Skennja l-konfigurazzjoni u l-ħiliet għal settings riskjużi',
      backup: 'Oħloq backup',
      backupDesc: 'Iżżippja l-konfigurazzjoni, il-memorji, il-ħiliet u s-sessjonijiet',
      debugShare: 'Qsim tad-debug',
      debugShareDesc: "Tella' rapport redatt + logs, ikseb links kondiviżi (jħassar awtomatikament fi 6h)",
      debugShareRunning: "Qed jitella' rapport tad-debug...",
      debugShareLinks: 'Links tal-qsim',
      debugShareFailed: 'Qsim tad-debug falla',
      copyLink: 'Ikkopja link',
      linkCopied: 'Link ikkopjat',
      curator: 'Kuratur tal-ħiliet',
      curatorDesc: 'Reviżjoni fl-isfond li tarkivja ħiliet antiki maħluqa mill-aġent',
      curatorPaused: 'Ippaużat',
      curatorActive: 'Attiv',
      curatorDisabled: 'Diżattivat',
      curatorNeverRan: 'Qatt ma tħaddem',
      pause: 'Issospendi',
      resume: 'Kompli',
      runNow: 'Mexxi issa',
      memoryData: 'Dejta tal-memorja',
      memoryDataDesc: "Fajls tal-memorja integrati jiġu injettati f'kull sessjoni",
      builtinMemory: 'integrat',
      memoryFile: 'Memorja tal-aġent (MEMORY.md)',
      userFile: 'Profil tal-utent (USER.md)',
      empty: 'vojt',
      resetMemory: 'Irrisettja l-memorja',
      resetUser: 'Irrisettja l-profil',
      resetAll: 'Irrisettja t-tnejn',
      resetFailed: 'Ir-risettjar tal-memorja falla',
      running: 'Qed jaħdem...',
      viewLog: 'Reġistru tal-azzjonijiet',
      curatorLastRun: when => `Ultim la run ${when}`,
      memoryProvider: name => `Fornitur attiv: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Iħżif ${target}? Dan ma jistax jirtorna lura.`,
      resetDone: files => `Imħażżif ${files}.`,
      actionStarted: name => `${name} beda — qed insegwu r-reġistru...`,
      actionFailed: name => `${name} ma rnexxilux jibda`
    },
    startInBranch: branch => `Konversazzjoni ġdida f'${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessjonijiet attivi ${count}`,
    days: count => `${count} j`,
    actualCost: cost => `attwali ${cost}`,
    noUsage: period => `Ebda użu fl-aħħar ${period} jiem.`,
    actions: count => `${count} azzjonijiet`
  },
  messaging: {
    search: 'Fittex fil-messaġġi...',
    loading: 'Qed jitgħabbew il-pjattaformi tal-messaġġi...',
    loadFailed: 'Il-pjattaformi tal-messaġġi naqsu milli jitgħabbew',
    states: {
      connected: 'Konness',
      connecting: 'Qed jikkonnettja',
      disabled: 'Disattivat',
      fatal: 'Żball',
      gateway_stopped: 'Gateway tal-messaġġi waqaf',
      not_configured: 'Jeħtieġ konfigurazzjoni',
      pending_restart: 'Jeħtieġ restard',
      retrying: 'Qed jipprova mill-ġdid',
      startup_failed: 'It-tnedija falliet'
    },
    unknown: 'Mhux magħruf',
    hintPendingRestart: "Erġa' ibda l-gateway mill-bar tal-istatus biex tapplika din il-bidla.",
    hintGatewayStopped: 'Ibda l-gateway mill-bar tal-istatus biex tikkonnettja.',
    credentialsSet: 'Kredenzjali stabbiliti',
    needsSetup: 'Jeħtieġ konfigurazzjoni',
    gatewayStopped: 'Gateway tal-messaġġi waqaf',
    getCredentials: 'Ikseb il-kredenzjali tiegħek',
    openSetupGuide: 'Iftaħ il-gwida tal-konfigurazzjoni',
    required: 'Meħtieġ',
    recommended: 'Rakkomandat',
    noTokenNeeded:
      "Din il-pjattaforma m'għandhiex bżonn token hawn. Uża l-gwida tal-konfigurazzjoni ta' fuq, imbagħad attivaha hawn taħt.",
    enabled: 'Attivat',
    disabled: 'Diżattivat',
    unsavedChanges: 'Bidliet mhux salvati',
    saving: 'Qed jiġi salvat...',
    saveChanges: 'Salva l-bidliet',
    saved: 'Salvat',
    replaceValue: 'Sostitwixxi l-valur attwali',
    openDocs: 'Iftaħ id-dokumentazzjoni',
    restartToApply: "Din il-bidla tidħol fis-seħħ wara li jerġa' jibda l-gateway.",
    restartToReconnect: "Kredenzjali ġodda jidħlu fis-seħħ wara li jerġa' jibda l-gateway.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token tal-bot',
        help: "Oħloq bot ma' @BotFather, imbagħad pejstja t-token li jagħtik.",
        placeholder: 'Pejstja t-token tal-bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs tal-utent Telegram permessi',
        help: "Rakkomandat. IDs numeriċi separati bil-virgola minn @userinfobot. Mingħajr dan, kulħadd jista' jibgħat DM lill-bot tiegħek."
      },
      TELEGRAM_PROXY: {
        label: 'URL tal-proxy',
        help: 'Meħtieġ biss fuq netwerks fejn Telegram huwa mblukkat.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token tal-bot',
        help: 'Oħloq applikazzjoni fil-Portal tal-Iżviluppaturi tad-Discord, żid bot, imbagħad pejstja t-token tiegħu.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs tal-utent Discord permessi',
        help: 'Rakkomandat. IDs tal-utent Discord separati bil-virgola.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stil tar-risposta',
        help: 'l-ewwel, kollha, jew mitfi.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ippermetti l-utenti kollha tad-Discord',
        help: "Żvilupp biss. Meta veru, kulħadd jista' jibgħat messaġġ dirett lill-bot mingħajr lista ta' awtorizzazzjoni."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID tal-kanal prinċipali',
        help: 'Kanal fejn il-bot jibgħat messaġġi proattivi (riżultat tal-cron, tfakkiriet).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Isem il-kanal prinċipali',
        help: 'Isem muri għall-kanal prinċipali fir-reġistri u fl-output tal-istatus.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ippermetti l-utenti kollha tal-iMessage',
        help: "Meta veru, aqbeż il-lista ta' awtorizzazzjoni ta' BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: "Ippermetti l-utenti kollha ta' Mattermost"
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanal prinċipali'
      },
      QQ_ALLOW_ALL_USERS: {
        label: "Ippermetti l-utenti kollha ta' QQ"
      },
      QQBOT_HOME_CHANNEL: {
        label: "Kanal prinċipali ta' QQ",
        help: 'Kanal jew grupp predefinit għat-twassil tal-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Isem il-kanal prinċipali ta' QQ"
      },
      SLACK_BOT_TOKEN: {
        label: "Token tal-bot ta' Slack",
        help: 'Uża t-token tal-bot minn OAuth & Permissions wara li tinstalla l-app Slack tiegħek.',
        placeholder: "Ippejstja t-token tal-bot ta' Slack"
      },
      SLACK_APP_TOKEN: {
        label: "Token tal-app ta' Slack",
        help: 'Uża t-token fil-livell tal-app meħtieġ għall-Modalità Socket.',
        placeholder: 'Ippejstja t-token tal-app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs tal-utenti Slack permessi',
        help: "Rakkomandat. IDs tal-utenti Slack separati b'virgola."
      },
      MATTERMOST_URL: {
        label: 'URL tas-server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token tal-bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs tal-utenti permessi',
        help: "Rakkomandat. IDs tal-utenti Mattermost separati b'virgola."
      },
      MATRIX_HOMESERVER: {
        label: 'URL tal-homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Token ta' aċċess"
      },
      MATRIX_USER_ID: {
        label: 'ID tal-utent tal-bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs tal-utenti Matrix permessi',
        help: "Rakkomandat. IDs tal-utenti separati b'virgola fil-format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL tal-pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL ta' pont REST signal-cli li qed jaħdem."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numru tat-telefon',
        help: 'In-numru rreġistrat mal-pont signal-cli tiegħek.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utenti Signal permessi',
        help: "Rakkomandat. Identifikaturi Signal separati b'virgola."
      },
      WHATSAPP_ENABLED: {
        label: 'Ippermetti l-pont WhatsApp',
        help: "Imposta awtomatikament mis-swiċċ ta' hawn taħt. Ħalliha kif inhi sakemm ma tkunx taf li għandek bżonnha."
      },
      WHATSAPP_MODE: {
        label: 'Modalità pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utenti WhatsApp permessi',
        help: "Rakkomandat. Numri tat-telefon jew IDs WhatsApp separati b'virgola."
      }
    },
    advanced: count => `Avanzat (${count})`,
    clearField: key => `Iċċara ${key}`,
    enableAria: name => `Abilita ${name}`,
    disableAria: name => `Iddiżattiva ${name}`,
    platformEnabled: name => `${name} attivat`,
    platformDisabled: name => `${name} diżattivat`,
    setupSaved: name => `Il-konfigurazzjoni ta' ${name} ġiet salvata`,
    keyCleared: key => `${key} tneħħa`,
    setupUpdated: name => `Il-konfigurazzjoni ta' ${name} ġiet aġġornata.`,
    failedUpdate: name => `Ma setax jiġi aġġornat ${name}`,
    failedSave: name => `Ma setax jiġi salvat ${name}`,
    failedClear: key => `Ma setax jitneħħa ${key}`,
    platformIntro: {}
  },
  webhooks: {
    deleting: 'Qed jitħassar...',
    deleted: 'Webhook imħassar',
    deleteTitle: 'Ħassar webhook',
    deleteDescPrefix: "Dan se jneħħi b'mod permanenti",
    deleteDescSuffix: '. Dan ma jistax jiġi annullat.',
    newSubscription: 'Sottoskrizzjoni ġdida',
    restarting: "Gateway qed jerġa' jibda...",
    restartNeeded:
      "Il-webhooks huma attivati, iżda l-gateway għadu jrid jerġa' jibda qabel ma r-riċevitur ikun jista' jiġi online.",
    restartGateway: "Erġa' ibda l-gateway",
    restartingGateway: "Qed jerġa' jibda...",
    enabledRestarting: "Webhooks attivati; gateway qed jerġa' jibda...",
    all: '(kollha)',
    deliverOnly: 'ikkonsenja biss',
    createdTitle: 'Sottoskrizzjoni maħluqa',
    createdSecretHint: 'Ikkopja s-secret issa — jintwera darba biss.',
    webhookUrl: 'URL tal-webhook',
    secretOnce: 'Secret (jintwera darba)',
    done: 'Lest',
    fieldName: 'Isem',
    fieldNamePlaceholder: 'eż. github-push',
    search: 'Fittex webhooks...',
    loading: 'Qed jitgħabbu l-webhooks...',
    loadFailed: 'Il-webhooks ma rnexxilhomx jitgħabbu',
    hint: 'Bidliet fis-sottoskrizzjonijiet jiġu hot-reload meta r-riċevitur ikun qed jaħdem. Sottoskrizzjonijiet diżattivati jirrifjutaw avvenimenti deħlin.',
    empty: "Għadha m'hemmx sottoskrizzjonijiet tal-webhook.",
    disabledTitle: 'Riċevitur tal-webhook diżattivat',
    disabledBody:
      'Il-webhooks huma pjattaforma gateway tagħhom stess. Ippermettihom hawn biex jirċievu avvenimenti HTTP deħlin; il-kanali taċ-chat huma meħtieġa biss meta sottoskrizzjoni twassal lil Telegram, Discord, Slack, jew kanal ieħor.',
    enable: 'Ippermetti l-webhooks',
    enabling: 'Qed jippermetti...',
    enableRow: 'Ippermetti',
    disableRow: 'Iddiżattiva',
    delete: 'Ħassar',
    fieldDescription: 'Deskrizzjoni',
    fieldDescriptionPlaceholder: "X'jagħmel dan il-webhook (mhux obbligatorju)",
    fieldEvents: 'Avvenimenti',
    fieldEventsPlaceholder: 'separati bil-virgola, ħalli vojta għal kollha',
    fieldSkills: 'Ħiliet',
    fieldSkillsPlaceholder: 'ismijiet tal-ħiliet separati bil-virgola (mhux obbligatorju)',
    fieldDeliver: 'Ibgħat lil',
    fieldDeliverOnly: 'Ibgħat biss il-payload',
    fieldPrompt: 'Messaġġ',
    fieldPromptPlaceholder: 'Istruzzjonijiet għall-aġent meta dan il-webhook jattiva (mhux obbligatorju)',
    nameRequired: 'Isem meħtieġ',
    create: 'Oħloq',
    creating: 'Qed jinħoloq...',
    created: 'Maħluq',
    copy: 'Ikkopja',
    deliverOptions: {
      log: 'Reġistru',
      github_comment: 'Kumment GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-brief'
    },
    subscriptions: (count: number) => `Abbonamenti (${count})`,
    enabled: (name: string) => `Attivat: "${name}"`,
    disabled: (name: string) => `Diżattivat: "${name}"`,
    deleteFailed: (name: string) => `Ma setax jitħassar "${name}"`,
    toggleFailed: (name: string) => `Ma setax jiġi aġġornat "${name}"`,
    restartFailed: (detail: string) => `Il-bidu mill-ġdid tal-portal falla${detail}`,
    createFailed: (detail: string) => `Ma setax jinħoloq: ${detail}`
  },
  profiles: {
    close: 'Agħlaq il-profili',
    nameHint: "Ittri żgħar, ċifri, sing u sottolinji. Jibda b'ittra jew ċifra.",
    title: 'Profili',
    search: 'Fittex profili...',
    loading: 'Qed jitgħabbew il-profili...',
    newProfile: 'Profil ġdid',
    allProfiles: 'Il-profili kollha',
    showAllProfiles: 'Uri l-profili kollha',
    manageProfiles: 'Ġestixxi l-profili…',
    color: 'Kulur…',
    autoColor: 'Awto',
    noProfiles: "Għad m'hemmx profili.",
    selectPrompt: 'Agħżel profil biex tara d-dettalji tiegħu.',
    refresh: 'Aġġorna l-profili',
    refreshing: 'Qed jiġu aġġornati l-profili',
    default: 'predefinit',
    defaultBadge: 'Predefinit',
    rename: 'Ibdel isem',
    deleting: 'Qed jitħassar...',
    createDesc: 'Profili huma ambjenti OpenAmer indipendenti: konfigurazzjoni, ħiliet, u SOUL.md separati.',
    nameLabel: 'Isem',
    cloneFrom: 'Ikkopja minn',
    cloneFromNone: 'Xejn (vojt)',
    cloneFromDesc: 'Jikkopja konfigurazzjoni, ħiliet, u SOUL.md mill-profil sors magħżul.',
    cloneFromDefault: 'Ikkopja mill-predefinit',
    cloneFromDefaultDesc: 'Ikkopja konfigurazzjoni, ħiliet, u SOUL.md mill-profil predefinit tiegħek.',
    nameRequired: 'L-isem huwa meħtieġ.',
    creating: 'Qed jinħoloq...',
    createAction: 'Oħloq profil',
    renameTitle: 'Ibdel isem il-profil',
    renameDescPrefix: 'It-tibdil tal-isem jaġġorna d-direttorju tal-profil u kwalunkwe skript wrapper fi',
    renameDescSuffix: '.',
    newNameLabel: 'Isem ġdid',
    renaming: 'Qed jinbidel l-isem...',
    created: 'Profil maħluq',
    renamed: 'Profil bidlulu isem',
    deleted: 'Profil imħassar',
    setupCopied: 'Kmand tas-setup ikkopjat',
    renameMenu: 'Semmi mill-ġdid…',
    editSoul: 'Editja SOUL.md…',
    copySetup: 'Ikkopja s-setup',
    copying: 'Qed jikkopja...',
    modelLabel: 'Mudell',
    skillsLabel: 'Ħiliet',
    notSet: 'Mhux stabbilit',
    soulDesc: "Il-prompt tas-sistema u l-istruzzjonijiet tal-persona integrati f'dan il-profil.",
    soulOptional: 'fakultattiv',
    soulPlaceholderCloned: 'klonat',
    soulPlaceholderEmpty: 'vojt',
    unsavedChanges: 'Bidliet mhux salvati',
    loadingSoul: 'Qed jillowdja SOUL.md...',
    emptySoul: 'SOUL.md vojt — ibda tikteb il-persona...',
    saving: 'Qed issalva...',
    saveSoul: 'Salva SOUL.md',
    deleteTitle: 'Tħassar il-profil?',
    deleteDescPrefix: 'Dan se jħassar',
    deleteDescMid: 'u jneħħi d-direttorju',
    deleteDescSuffix: 'tiegħu. Dan ma jistax jiġi annullat.',
    soulSaved: 'SOUL.md salvat',
    failedLoad: 'Ma rnexxiex jitgħabbew il-profili',
    failedDelete: 'Ma rnexxiex jitħassar il-profil',
    failedCopy: 'Ma rnexxiex jiġi kkupjat il-kmand tal-konfigurazzjoni',
    failedLoadSoul: 'Ma rnexxiex jillowdja SOUL.md',
    failedSaveSoul: 'Ma rnexxiex jiġi salvat SOUL.md',
    failedCreate: 'Ma rnexxiex jinħoloq il-profil',
    failedRename: 'Ma rnexxiex jinbidel l-isem tal-profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Aqleb għal ${name}`,
    actionsFor: name => `Azzjonijiet għal ${name}`,
    colorFor: name => `Kulur għal ${name}`,
    setColor: color => `Issettja l-kulur ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ambjent',
    soulPlaceholder: mode => `L-istruzzjoni tas-sistema / il-personalità għal dan il-profil.
Ħalli vojt biex iżżomm il-valur predefinit ta’ ${mode}.`,
    invalidName: hint => `Isem mhux validu. ${hint}`
  },
  cron: {
    close: 'Agħlaq cron',
    title: 'Xogħlijiet skedati',
    search: 'Fittex xogħlijiet cron...',
    loading: 'Qed jitgħabbew xogħlijiet cron...',
    states: {
      enabled: 'attivat',
      scheduled: 'skedat',
      running: 'qed jaħdem',
      paused: 'pawżat',
      disabled: 'diżattivat',
      error: 'żball',
      completed: 'kompletat'
    },
    deliveryLabels: {
      local: 'Dan id-desktop',
      email: 'Posta elettronika',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Kuljum',
      weekdays: 'Ġranet tal-ġimgħa',
      weekly: 'Kull ġimgħa',
      monthly: 'Kull xahar',
      hourly: 'Kull siegħa',
      'every-15-minutes': 'Kull 15-il minuta',
      custom: 'Personalizzat'
    },
    scheduleHints: {
      daily: "Kuljum fid-9:00 ta' filgħodu",
      weekdays: "Mit-Tnejn sal-Ġimgħa fid-9:00 ta' filgħodu",
      weekly: "Kull Tnejn fid-9:00 ta' filgħodu",
      monthly: "L-ewwel jum ta' kull xahar fid-9:00 ta' filgħodu",
      hourly: "Fil-bidu ta' kull siegħa",
      'every-15-minutes': 'Kull 15-il minuta',
      custom: 'Sintassi Cron jew lingwa naturali'
    },
    days: {
      '0': 'Il-Ħadd',
      '1': 'It-Tnejn',
      '2': 'It-Tlieta',
      '3': 'L-Erbgħa',
      '4': 'Il-Ħamis',
      '5': 'Il-Ġimgħa',
      '6': 'Is-Sibt',
      '7': 'Il-Ħadd'
    },
    topOfHour: "Fil-bidu ta' kull siegħa",
    newCron: 'Cron ġdid',
    emptyDescNew:
      'Ippjana prompt biex jaħdem fuq espressjoni cron. OpenAmer se jmexxih u jwassal ir-riżultati lid-destinazzjoni li tagħżel.',
    emptyDescSearch: 'Ipprova tfittxija aktar wiesgħa.',
    emptyTitleNew: "Għad m'hemmx xogħlijiet skedati",
    emptyTitleSearch: 'Ebda riżultati',
    last: 'L-aħħar:',
    next: 'Li jmiss:',
    noRuns: "Għad m'hemmx eżekuzzjonijiet",
    manage: 'Immaniġġja',
    showRuns: 'Uri l-eżekuzzjonijiet',
    hideRuns: 'Aħbi l-eżekuzzjonijiet',
    runHistory: 'Storja tal-eżekuzzjonijiet',
    actionsTitle: 'Azzjonijiet tax-xogħol cron',
    resume: 'Ikompli cron',
    pause: 'Issospendi cron',
    resumeTitle: 'Ikompli',
    pauseTitle: 'Issospendi',
    triggerNow: 'Attiva issa',
    edit: 'Editja cron',
    deleteTitle: 'Tħassar xogħol cron?',
    deleteDescPrefix: 'Dan se jneħħi',
    deleteDescSuffix: "b'mod permanenti. Se jieqaf jaħdem minnufih.",
    deleting: 'Qed jitħassar...',
    resumed: 'Cron imkompli',
    paused: 'Cron sospiż',
    triggered: 'Cron attivat',
    deleted: 'Cron tħassar',
    created: 'Cron maħluq',
    updated: 'Cron aġġornat',
    failedLoad: 'Ma rnexxiex jitgħabbew ix-xogħlijiet cron',
    failedUpdate: 'Ma rnexxiex jaġġorna xogħol cron',
    failedTrigger: 'Ma rnexxiex jattiva xogħol cron',
    failedDelete: 'Ma rnexxiex jitħassar xogħol cron',
    failedSave: 'Ma rnexxiex is-salvataġġ tal-cron job',
    editTitle: 'Editja cron job',
    createTitle: 'Cron job ġdid',
    editDesc: 'Aġġorna l-iskeda, il-messaġġ, jew il-mira tal-kunsinna. Il-bidliet japplikaw fit-tħaddima li jmiss.',
    createDesc:
      'Ippjana messaġġ biex jaħdem awtomatikament. Uża sintassi cron jew frażi naturali bħal "kull 15-il minuta".',
    nameLabel: 'Isem',
    namePlaceholder: "Briefing ta' filgħodu",
    promptLabel: 'Messaġġ',
    promptPlaceholder: 'Agħmel sommarju tal-ħjut Slack mhux moqrija tiegħi u ibgħatli bl-email l-aqwa 5...',
    frequencyLabel: 'Frekwenza',
    deliverLabel: 'Kunsinna lil',
    deliverNeedsHomeChannel: 'l-ewwel issettja kanal tad-dar',
    modelLabel: 'Mudell',
    modelDefault: 'Predefinit (mudell globali)',
    customScheduleLabel: 'Skeda personalizzata',
    customPlaceholder: "0 9 * * * jew fil-jiem tal-ġimgħa fid-9 ta' filgħodu",
    customHint: 'Espressjoni cron, jew frażijiet bħal "kull siegħa" jew "fil-jiem tal-ġimgħa fid-9 ta\' filgħodu".',
    optional: 'Fakultattiv',
    promptRequired: 'Il-messaġġ huwa meħtieġ.',
    promptScheduleRequired: 'Il-messaġġ u l-iskeda huma meħtieġa.',
    scheduleRequired: 'L-iskeda hija meħtieġa.',
    scriptOnlyEditHint: "Xogħol ta' skript biss (mingħajr prompt AI). ID tax-xogħol:",
    saveChanges: 'Issejvja l-bidliet',
    createAction: 'Oħloq cron',
    tabs: {
      jobs: 'Xogħlijiet',
      blueprints: 'Mudelli'
    },
    blueprints: {
      tab: 'Mudelli',
      startFrom: 'Ibda minn',
      custom: 'Personalizzat',
      subtitle: 'Awtomazzjonijiet lesti',
      dialogDesc: 'Imla d-dettalji u skedaha.',
      scheduleIt: 'Iskedaha',
      scheduling: 'Qed jiġi skedat...',
      scheduled: 'Mudell skedat',
      loading: 'Qed jitgħabbu l-mudelli...',
      failedLoad: 'Falliet it-tagħbija tal-mudelli',
      emptyTitle: "M'hemmx mudelli disponibbli",
      emptyDesc: "M'hemmx mudelli ta' awtomazzjoni disponibbli fuq dan il-backend."
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `jum ${value}`,
    everyDayAt: time => `Kull jum fl- ${time}`,
    weekdaysAt: time => `Jumilħif fl- ${time}`,
    everyDayOfWeekAt: (day, time) => `Kull ${day} fl- ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Pulimali fil-jum ${dayOfMonth} fl- ${time}`,
    everyHourAt: minute => `Kull siegħa fl- :${minute}`,
    actionsFor: title => `Azzjonijiet għal ${title}`,
    runOk: 'Tajjeb',
    runFailed: 'Ma rnexxiex'
  },
  artifacts: {
    search: 'Fittex l-artifatti...',
    refresh: 'Aġġorna l-artifatti',
    refreshing: 'Qed jiġu aġġornati l-artifatti',
    indexing: 'Qed jiġu indiċjati artifatti reċenti tas-sessjoni',
    tabAll: 'Kollha',
    tabImages: 'Immaġini',
    tabFiles: 'Fajls',
    tabLinks: 'Ħoloq',
    noArtifactsTitle: 'Ma nstabux artifatti',
    noArtifactsDesc: 'L-immaġini ġġenerati u r-riżultati tal-fajls se jidhru hawn meta s-sessjonijiet jipproduċuhom.',
    failedLoad: 'L-artifatti ma rnexxielhomx jitgħabbu',
    openFailed: 'Il-ftuħ falla',
    itemsImage: 'immaġini',
    itemsLink: 'ħoloq',
    itemsFile: 'fajls',
    itemsGeneric: 'oġġetti',
    zero: '0',
    colTitleLink: 'Titlu tal-ħolqa',
    colTitleFile: 'Isem',
    colTitleDefault: 'Titlu / isem',
    colLocationLink: 'URL',
    colLocationFile: 'Mogħdija',
    colLocationDefault: 'Lokazzjoni',
    colSession: 'Sessjoni',
    kindImage: 'Stampa',
    kindFile: 'Fajl',
    kindLink: 'Ħolqa',
    chat: 'Ċhat',
    copyUrl: 'Ikkopja URL',
    copyPath: 'Ikkopja l-mogħdija',
    rangeOf: (start, end, total) => `${start}-${end} minn ${total}`,
    goToPage: (itemLabel, page) => `Mur għall-paġna ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sessjoni ġdida',
      skills: 'Kapaċitajiet',
      messaging: 'Messaġġi',
      artifacts: 'Artefatti'
    },
    searchAria: 'Fittex sessjonijiet',
    searchPlaceholder: 'Fittex sessjonijiet…',
    clearSearch: 'Ħassar it-tfittxija',
    results: 'Riżultati',
    pinned: 'Imwaħħla',
    sessions: 'Sessjonijiet',
    cronJobs: 'Ħidmiet Cron',
    groupAriaGrouped: 'Uri s-sessjonijiet bħala lista waħda',
    groupAriaUngrouped: 'Iggruppa s-sessjonijiet skont l-ispazju tax-xogħol',
    showProjects: 'Uri proġetti',
    showSessions: 'Uri sessjonijiet',
    groupTitleGrouped: 'Neħħi l-gruppi tas-sessjonijiet',
    groupTitleUngrouped: 'Iggruppa skont l-ispazju tax-xogħol',
    allPinned: 'Kollox hawn hu ppinjat. Neħħi l-pin minn chat biex jidher fir-riċenti.',
    shiftClickHint: 'Shift-click chat biex tpoġġi l-pin',
    noWorkspace: 'L-ebda spazju tax-xogħol',
    noProject: 'L-ebda proġett',
    projectEmpty: 'Għadhom ma hemmx sessjonijiet',
    noSessions: 'Għadhom ma hemmx sessjonijiet',
    projects: {
      sectionLabel: 'Proġetti',
      newButton: 'Proġett ġdid',
      createTitle: 'Proġett ġdid',
      createDesc: 'Semmi spazju tax-xogħol u żid kartella waħda jew aktar.',
      renameTitle: 'Ibdel isem il-proġett',
      addFolderTitle: 'Żid kartella',
      namePlaceholder: 'eż. Skunkworks',
      foldersLabel: 'Kartelli',
      ideaPlaceholder: "Dan il-proġett dwar xiex? (salvat f'IDEA.md)",
      ideaGenerate: 'Iġġenera idea',
      ideaGenerating: 'Qed jiġġenera…',
      ideaShuffle: 'Ħawwad il-mudelli',
      noFolders: "L-ebda folder ma ġie miżjud s'issa.",
      addFolder: 'Żid folder',
      primaryBadge: 'primarju',
      removeFolder: 'Neħħi',
      create: 'Oħloq',
      menu: 'Azzjonijiet tal-proġett',
      menuRename: 'Ibdel l-isem',
      menuAppearance: 'Dehra',
      noColor: 'L-ebda kulur',
      menuAddFolder: 'Żid folder',
      menuSetActive: 'Issettja attiv',
      menuDelete: 'Ħassar',
      reveal: 'Uri fil-folder',
      copyPath: 'Ikkopja l-mogħdija',
      removeFromSidebar: 'Aħbi mill-ġenb',
      createFailed: 'Ma setax joħloq il-proġett',
      staleBackend:
        "Aġġorna l-backend ta' OpenAmer biex toħloq proġetti — il-backend tiegħek huwa eqdem minn din l-app desktop (Impostazzjonijiet → Aġġornamenti → Backend).",
      deleteConfirm:
        'Dan ineħħi l-proġett salvat minn OpenAmer. Il-fajls, ir-repożitorji git, u l-worktrees jibqgħu intatti.',
      startWork: 'Worktree ġdid',
      newWorktreeTitle: 'Worktree ġdid',
      newWorktreeDesc: 'Semmi l-fergħa għal dan il-worktree.',
      branchPlaceholder: 'eż. my-feature',
      baseBranchPlaceholder: 'Fittex fergħat…',
      baseBranchNone: 'Ma nstabux fergħat',
      startWorkFailed: 'Ma setax jinħoloq worktree',
      convertBranch: 'Ikkonverti fergħa…',
      convertBranchTitle: 'Ikkonverti fergħa',
      convertBranchDesc: 'Iftaħ fergħat checked-out, jew oħloq worktree għal fergħa ħielsa.',
      convertBranchPlaceholder: 'Fittex fergħat…',
      convertBranchInstead: 'Ikkonverti fergħa eżistenti',
      branchOpenExisting: 'iftaħ',
      branchSwitchHome: 'Aqleb għall-bidu',
      branchCreateWorktree: 'worktree ġdid',
      branchesLoading: 'Qed jitgħabbew il-fergħat…',
      noBranches: 'Ma nstabux fergħat',
      removeWorktree: 'Neħħi worktree',
      removeWorktreeFailed: 'Ma setax jitneħħa worktree (bidliet mhux ikkummittjati?)',
      removeWorktreeConfirm:
        'Neħħih minn git (iħassar id-direttorju tal-worktree; il-fergħa tibqa’), jew aħbi biss il-lane mis-sidebar u ħalli l-worktree fuq id-disk.',
      removeWorktreeDirty:
        'Dan il-worktree għandu bidliet mhux ikkummittjati. Neħħih bil-forza (jarmi dawk il-bidliet), jew aħbi biss il-lane u ħallih fuq id-disk.',
      forceRemove: 'Neħħi bil-forza',
      back: 'Il-proġetti kollha',
      ideaLabel: 'Ideja',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Iftaħ ${label}`,
      reorder: label => `Riorganizza ${label}`,
      toggle: label => `Biddal ta' sessjonijiet ${label}`
    },
    loading: 'Qed jitgħabba…',
    loadMore: 'Għabbi aktar',
    row: {
      pin: 'Waħħal',
      unpin: 'Neħħi l-pin',
      copyId: 'Ikkopja l-ID',
      export: 'Esporta',
      branchFrom: 'Fergħa',
      rename: 'Ibdel l-isem',
      archive: 'Arkkivja',
      newWindow: 'Tieqa ġdida',
      hideTabBar: 'Aħbi l-bar tat-tabs',
      openInNewTab: "Iftaħ f'tab ġdid",
      openInSplit: 'Iftaħ fi split',
      copyIdFailed: 'Ma setax jiġi kkopjat l-ID tas-sessjoni',
      sessionActions: 'Azzjonijiet tas-sessjoni',
      sessionRunning: 'Sessjoni qed taħdem',
      needsInput: 'Jeħtieġ il-kontribut tiegħek',
      waitingForAnswer: 'Qed jistenna tweġibtek',
      finishedUnread: 'Tlestiet — mhux moqrija',
      backgroundRunning: 'Kompitu fl-isfond għaddej',
      renamed: 'Inbidel l-isem',
      renameFailed: 'Bdil tal-isem falla',
      renameTitle: 'Ibdel isem is-sessjoni',
      renameDesc: 'Agħti lil dan iċ-chat titlu memorabbli. Ħalli vojt biex tħassar.',
      untitledPlaceholder: 'Sessjoni mingħajr titlu',
      ageNow: 'issa',
      ageDay: 'ġ',
      ageHour: 's',
      actionsFor: title => `Azzjonijiet għal ${title}`,
      handoffOrigin: platform => `Passat minn ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Ċatt ${id}`,
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Aktar kmieni llum',
      yesterday: 'Ilbieraħ',
      thisWeek: 'Aktar kmieni din il-ġimgħa',
      lastWeek: 'Il-ġimgħa li għaddiet',
      thisMonth: 'Aktar kmieni dan ix-xahar'
    },
    noMatch: query => `M'hemm xejjed ta' sessjonijiet li jkkonċernu “${query}”.`,
    newSessionIn: label => `Sessjoni ġdida f' ${label}`,
    showMoreIn: (count, label) => `Farraġ ${count} aktar f' ${label}`,
    loadCount: step => `Iċċarga ${step} aktar`
  },
  composer: {
    message: 'Messaġġ',
    placeholderStarting: 'Qed jibda OpenAmer...',
    placeholderReconnecting: "Qed jerġa' jikkonnettja ma' OpenAmer…",
    placeholderFollowUp: 'Ibgħat segwitu',
    startVoice: 'Ibda konversazzjoni bil-vuċi',
    queueMessage: 'Ikkjuwa messaġġ',
    steer: 'Idderieġi l-ġirja attwali',
    stop: 'Waqqaf',
    send: 'Ibgħat',
    speaking: 'Qed jitkellem',
    transcribing: 'Qed jittraskrivi',
    thinking: 'Qed jaħseb',
    muted: 'Mitfi',
    listening: "Qed jisma'",
    muteMic: 'Itfi l-mikrofonu',
    unmuteMic: 'Ixgħel il-mikrofonu',
    stopListening: 'Waqqaf is-smigħ u ibgħat',
    stopShort: 'Waqqaf',
    endConversation: 'Temm il-konversazzjoni bil-vuċi',
    endShort: 'Temm',
    stopDictation: 'Waqqaf id-dettatura',
    transcribingDictation: 'Traskrizzjoni tad-dettatura',
    voiceDictation: 'Dettatura bil-vuċi',
    speakReplies: "Aqra t-tweġibiet b'leħen għoli",
    stopSpeakingReplies: "Waqqaf il-qari tat-tweġibiet b'leħen għoli",
    lookupLoading: 'Qed infittex…',
    lookupNoMatches: 'L-ebda riżultat.',
    lookupTry: 'Prova',
    lookupOr: 'jew',
    commonCommands: 'Kmandi komuni',
    hotkeys: 'Tasti rapidi',
    helpFooter: 'jiftaħ il-pannell sħiħ · backspace jagħlaq',
    commandDescs: {
      '/help': "lista sħiħa ta' kmandi + tasti rapidi",
      '/clear': 'ibda sessjoni ġdida',
      '/resume': 'kompli sessjoni preċedenti',
      '/details': "ikkontrolla l-livell ta' dettall tat-traskrizzjoni",
      '/copy': 'ikkopja l-għażla jew l-aħħar messaġġ tal-assistent',
      '/quit': 'oħroġ minn openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'irreferi għal fajls, folders, URLs, git',
      'composer.slash': 'paletta tal-kmandi slash',
      'composer.help': 'din l-għajnuna rapida (delete biex tagħlaq)',
      'composer.sendNewline': 'Ibgħat · Shift+Enter għal linja ġdida',
      'composer.sendQueued': 'Ibgħat id-dawra li jmiss fil-kju',
      'keybinds.openPanel': 'Ix-xortkats kollha tat-tastiera',
      'composer.cancel': 'Agħlaq il-popover · ikkanċella l-esekuzzjoni',
      'composer.history': 'Iċċikla l-popover / l-istorja'
    },
    attachUrlTitle: 'Ittakka URL',
    attachUrlDesc: 'OpenAmer se jiġbed il-paġna u jinkludiha bħala kuntest għal din id-dawra.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkludi l-URL sħiħa, eż.',
    attach: 'Ittakka',
    attachmentOnly: "Dawra b'attakkament biss",
    emptyTurn: 'Dawra vojta',
    editingInComposer: 'Qed teditja fil-kompożitur',
    editingQueuedInComposer: 'Qed teditja dawra fil-kju fil-kompożitur',
    queueEdit: 'Editja',
    queueSendNext: 'Li jmiss',
    queueSend: 'Ibgħat',
    queueDelete: 'Ħassar',
    queueResume: 'Kompli',
    queueResumeTip: 'Imwaqqaf minn Stop — kompli ibgħat id-dawriet fil-kju',
    queueStuckTitle: 'Messaġġ fil-kju ma ntbagħatx',
    queueStuckBody: "Dawra fil-kju baqgħet ma tintbagħatx. Għadha fil-kju — erġa' pprova tibgħatha.",
    previewUnavailable: 'Dehra minn qabel mhix disponibbli',
    dictating: 'Qed tiddetta',
    preparingAudio: 'Qed jitħejja l-awdjo',
    speakingResponse: 'Qed jitkellem ir-rispons',
    readingAloud: "Qed jinqara b'leħen għoli",
    themeSuggestions: 'Suġġerimenti għat-tema tad-desktop',
    noMatchingThemes: 'Ebda tema ma taqbel.',
    themeTryPre: 'Ipprova',
    themeTryPost: '.',
    attachLabel: 'Waħħal',
    files: 'Fajls…',
    folder: 'Kartella…',
    images: 'Stampi…',
    pasteImage: 'Ippejstja stampa',
    promptSnippets: 'Siltiet tal-prompt…',
    tipPre: 'Suġġeriment: ittajpja',
    tipPost: 'biex tirreferi għall-fajls fil-linja.',
    snippetsTitle: 'Siltiet tal-prompt',
    snippetsDesc: 'Agħżel prompt tal-bidu biex tqiegħdu fil-kompożitur.',
    dropFiles: 'Ħott fajls biex tmehhom',
    dropSession: 'Ħott biex torbot dan iċ-chat',
    snippets: {
      codeReview: {
        label: 'Reviżjoni tal-kodiċi',
        description:
          "Ikkontrolla l-bidla attwali għal regressjonijiet, każijiet ta' xifer minsija, u testijiet neqsin.",
        text: 'Jekk jogħġbok irrevedi dan għal żbalji, regressjonijiet, u testijiet neqsin.'
      },
      implementationPlan: {
        label: "Pjan ta' implimentazzjoni",
        description: "Ippjana approċċ qabel ma tmiss il-kodiċi biex id-diff jibqa' ffukat.",
        text: "Jekk jogħġbok agħmel pjan ta' implimentazzjoni konċiż qabel ma tibdel il-kodiċi."
      },
      explainThis: {
        label: 'Spjega dan',
        description: 'Spjega kif jaħdem il-kodiċi magħżul u agħmel links għall-fajls ewlenin.',
        text: 'Jekk jogħġbok spjega kif jaħdem dan u urini l-fajls ewlenin.'
      }
    },
    wakingProfile: profile => `Qed tisejjaq ${profile}…`,
    newSessionPlaceholders: [
      "X'qed nibnu?",
      'Agħti taska lil OpenAmer',
      "X'hemm f'moħħek?",
      "Deskrivi x'għandek bżonn",
      "X'għandna nittakkljaw?",
      'Staqsi kull haga',
      "Ibda b'għan"
    ],
    followUpPlaceholders: [
      "Ibgħat mistoqsija ta' follow-up",
      'Żid aktar kuntest',
      'Rifina t-talba',
      "X'hu l-pass li jmiss?",
      'Kompli miegħu',
      'Imbutah aktar',
      'Aġġusta jew ikompli'
    ],
    queued: count => `${count} Fil-kju`,
    queuedPaused: count => `${count} Fil-kju — sospiż`,
    attachments: count => `${count} anness${count === 1 ? '' : 's'}`,
    previewLabel: label => `Ara minn qabel ${label}`,
    couldNotPreview: label => `Ma setax jintuża preview ta' ${label}`,
    removeAttachment: label => `Neħħi ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Lab tal-prompts',
      description: 'Fittex, esplora skont is-suġġett, jew issalva l-prompts tiegħek.',
      searchPlaceholder: 'Sib prompts',
      saved: 'Prompts salvati',
      savedEmpty: "Għad m'hemmx prompts salvati",
      topicsTitle: 'Suġġetti',
      showLess: 'Uri inqas',
      showMore: 'Uri aktar',
      filterAll: 'Kollha',
      filterCore: 'OpenAmer',
      filterOwn: 'Tiegħi',
      empty: 'L-ebda prompt ma jaqbel',
      emptyHint: 'Agħżel suġġett ieħor jew neħħi t-tfittxija.',
      newPrompt: 'Prompt ġdid',
      newPromptTitle: 'Titlu',
      newPromptBody: "Test tal-prompt b'[postijiet vojta]",
      savePrompt: 'Salva l-prompt',
      cancelPrompt: 'Ikkanċella',
      bookmark: 'Immarka l-prompt',
      unsavePrompt: 'Neħħi l-marka',
      removePrompt: 'Ħassar il-prompt',
      suggestedByCore: 'Suġġerit minn OpenAmer',
      createdByYou: 'Maħluq minnek',
      insertHint: 'fuq prompt jiddaħħlu fil-kompożitur',
      topics: {
        analyze: 'Analizza',
        ask: 'Staqsi',
        assist: 'Għin',
        followUp: 'Segwitu',
        code: 'Ikkodja',
        create: 'Oħloq',
        edit: 'Editja',
        learn: 'Tgħallem',
        optimize: 'Ottimizza',
        personalize: 'Personalizza',
        prepare: 'Ipprepara',
        troubleshoot: 'Issolvi l-problemi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Qabbel analiżi assistita mill-AI ma' analiżi manwali għal [purpose]: punti b'saħħithom, lakuni, u liema metodu jirbaħ għal liema każ.",
          title: "Qabbel l-AI ma' analiżi manwali"
        },
        'compare-options': {
          body: "Elenka l-vantaġġi u l-iżvantaġġi ta' [Option A] u [Option B] għal [project] skont l-istess kriterji, imbagħad irrakkomanda waħda bir-raġuni.",
          title: 'Iżen l-għażliet A u B'
        },
        'compare-history': {
          body: "Qabbel il-prestazzjoni ta' [projects or approaches] matul [time range] u oħroġ il-lezzjonijiet li għadhom japplikaw.",
          title: 'Qabbel il-prestazzjoni passata'
        },
        'summarize-differences': {
          body: "Agħmel sommarju tad-differenzi ewlenin bejn [tool 1] u [tool 2] għal [use case] f'tabella: kapaċità, spiża, sforz, riskju.",
          title: 'Sommarju tad-differenzi tal-għodod'
        },
        'root-cause': {
          body: "Analizza [symptom] u ssepara l-kawża ewlenija mill-effett sekondarju. Għal kull ipoteżi semmi l-verifika li tista' tikkonfutaha.",
          title: 'Issepara l-kawża mis-sintomu'
        },
        'measure-claim': {
          body: 'L-allegazzjoni tiegħi hija [claim]. Iddefinixxi l-kejl eżatt li jipprova jew jikkonfuta l-allegazzjoni, imbagħad wettaq il-kejl u rrapporta n-numru.',
          title: "Biddel allegazzjoni f'kejl"
        },
        'clarify-scope': {
          body: 'Qabel timplimenta [task], staqsini l-ħames mistoqsijiet li t-tweġibiet tagħhom jibdlu l-aktar id-disinn.',
          title: 'Iċċara qabel tibni'
        },
        'challenge-assumptions': {
          body: 'Elenkwa kull presuppożizzjoni li dan il-pjan jagħmel dwar [area]. Indika liema huma verifikati u liema huma ipotessi.',
          title: 'Esponi presuppożizzjonijiet moħbija'
        },
        'whats-missing': {
          body: 'X huwa niexistent hawn biex [goal] titqies lesta? Isem l-aktar fil-prova, it-testijiet, id-dokumentazzjoni u l-imħandlik tal-erruri kull waħda separatament.',
          title: 'X huwa għalissa niexistent'
        },
        'decision-record': {
          body: "Ibbaż rekord ta' deċiżjoni qasir għal [decision]: il-kuntest, l-għażeliet ikkunsidrati, il-għażla, il-konsegwenzi, u x kien jirreverti.",
          title: "Ibbaż rekord ta' deċiżjoni"
        },
        'second-opinion': {
          body: "Agħix bħala revizur skeptiku ta' [plan or code]. Fejn tenni li se jkiser l-ewwel, u x huwa l-aktar ħaġa rċa li tiprotetti minnha?",
          title: 'Fit opinioni oħra'
        },
        'plan-my-day': {
          body: "Ordna ix-xogħol miftuħ f'dan il-proġett skont l-impatt u agħżel it-tliet ħaġiet li għandek nagħmel illum, bir-raġoni għal kull waħda.",
          title: 'Pjanifiċjoni jgħani'
        },
        'summarize-thread': {
          body: 'Sommarij din il-konverżazzjoni: id-deċiżjonijiet li ttieħdu, il-mistoqijiet miftuħa, u x se jiġri wara. Żgħir taħt 150 kliem.',
          title: 'Sommarij dan it-tem'
        },
        'draft-reply': {
          body: 'Ħejja risposta għal [message] bil-mod tiegħi: qasra, fattwaċċali, bla imbutiment. Isem l-ħaġa waħda li għalissa għandek bżonn mingħandhom.',
          title: 'Ħejja risposta'
        },
        checklist: {
          body: "Agħmel [goal] lista ta' verifika ordnata b'pass ta' verifika għal kull element, biex xejn ma jingħuxxat lesta mingħajr prova.",
          title: "Agħmel din lista ta' verifika"
        },
        'meeting-notes': {
          body: "Agħmel dawn in-note azzjonijiet b'sid u pass li jmiss, u mbagħad elenkwa x huwa għalissa mhux deċiż.",
          title: "Note f'azzjonijiet"
        },
        'resume-work': {
          body: "Aqra l-istat attwali ta' dan il-proġett u għidni eżatt fejn waqafna, x huwa verifikat, u x huwa l-pass li jmiss.",
          title: 'Kompla min fejn waqafna'
        },
        'find-open-todos': {
          body: 'Fitja dan il-proġett għal TODO, FIXME u punti tal-kodi mhux mitl, u mbagħad rankihom skont ir-riskju jekk jħallu.',
          title: 'Fitja tmiem miftuħa'
        },
        'recap-session': {
          body: 'Riekuż l-aħħar sessjoni dwar [topic]: x inbidet fuq id-diska, x kien biss imħemm, u x għalissa għandhom bżonn prova.',
          title: 'Riekuż l-aħħar sessjoni'
        },
        'catch-up-changes': {
          body: "Wara li għidni x inbidet f'dan ir-repo min [date or commit], u qseparat il-bidlet fl-imħewwa min refactoring u formattjar.",
          title: 'Kaptura bidliet'
        },
        'restore-context': {
          body: "Bni l-kuntest tiegħi għal [task] mill-repo u n-noti: x'jagħmel, kif huwa ttestjat, u fejn jidher li jħassar.",
          title: 'Ristabbilixxi l-kuntest tiegħi'
        },
        'code-review': {
          body: 'Rivedi l-bidla attwali għal regresjonijiet, każijiet rari mnaqqas u tests nieqess. Irrapporta s-sejbiet skont is-severità, bil-fajl u l-linja.',
          title: 'Rivedi l-kodiċi'
        },
        'implementation-plan': {
          body: "Ikteb pjan ta' implementazzjoni qasir qabel ma titemmet il-kodiċi: fajls, ordni ta' bidliet, riski, u kif huwa vverifikat kull pass.",
          title: "Pjan ta' implementazzjoni"
        },
        'explain-this': {
          body: 'Spjega kif jaħdem dan u indikali l-fajls ewlenin: entry point, flow tad-data, u l-parti mhux ovvja.',
          title: 'Spjega dan il-kodiċi'
        },
        'write-tests': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Ikteb it-tests nieqess'
        },
        'find-bug': {
          body: "Isib għaliex jiġri [symptom]. Forma ipoteżi waħda f'darba, prova jew ħassarha b'kejl, u għaddejja bbeżża biddel il-kodiċi.",
          title: 'Isib il-bug'
        },
        'tighten-diff': {
          body: "Ridu din il-bidla lill-aktar diff żgħira li solve l-problema. Elenka x'tħalli barra u għaliex.",
          title: 'Żomm id-diff żgħira'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: mudell tad-data, entry point, tests u dokumentazzjoni. Ismi kull fajl li toħloq.',
          title: "Scaffold ta' feature"
        },
        'write-readme': {
          body: "Ikteb README għal dan il-proġett: x'jagħmel, kif jishagħal, kif jissaħħaħ li jaħdem, u l-limiti konoxuti.",
          title: 'Ikteb ir-README'
        },
        'api-endpoint': {
          body: "Żid endpoint għal [resource]: route, validazzjoni, każijiet ta' żball u test għal kull każ. Segwi l-mudelli eżistenti.",
          title: 'Żid endpoint'
        },
        'ui-component': {
          body: "Bni [component] bil-primitivi eżistenti: stati għal loading, vojt, żball u sħiħ, flimkien b'aċċess tal-tastiera.",
          title: 'Bni komponent UI'
        },
        'sample-data': {
          body: "Ġenera data ta' kampjon realistika għal [entity]: 20 riga li jesponu l-każijiet rari li l-UI għandu jiflaħ fihom.",
          title: "Ġenera data ta' kampjon"
        },
        'rename-across': {
          body: 'Biddel isem [old name] għal [new name] kullfejn jintuża, inklużi t-testijiet, id-dokumenti u l-konfigurazzjoni. Farraġ il-lista qabel ma tbiddel.',
          title: 'Biddel isem fil-codebase kollu'
        },
        'extract-function': {
          body: "Estrai [block] f'funzjoni b'isem u test. Żomm il-biċċa identika u spjega għaliex l-isem huwa t-tajjeb.",
          title: 'Estrai funzjoni'
        },
        'migrate-api': {
          body: "Migra [call site] għal [new API]. Enumera kull differenza fil-biċċa u kopri kull waħda b'test.",
          title: 'Migra għall-API ġdida'
        },
        'update-deps': {
          body: "Aġġorna [dependency] għall-aktar verżjoni kompatibbli, exequt iċ-ċeki, u irrapporta x'inkisra flimma mad-diff li ssolveh.",
          title: 'Aġġorna d-dipendenzi'
        },
        'format-pass': {
          body: "Exequt il-formatter fuq [path] bħala commit separat sabiex it-tibdil reali li jmiss ikun sahħari. Ppruva li d-diff huwa biss ta' formatting.",
          title: "Pass ta' formatter biss"
        },
        'tour-codebase': {
          body: "Agħtini tour ta' qris ta' dan il-codebase: il-ħamsa fajls li jispjegaw l-aktar parti tiegħu, fl-ordni t-tajjba, b'sentenza waħda għal kull wieħed.",
          title: 'Tour tal-codebase'
        },
        'teach-concept': {
          body: "Għallimni [concept] billi tibda minn dak li nżommu diġà dwar [related thing], b'eżempju wieħed u trapp wieħed.",
          title: 'Għallimni l-konċett'
        },
        'trace-dataflow': {
          body: "Traccia [value] minn fejn jidħol fis-sistema sa fejn huwa maħżun u renderizzat. Ismi kull pass b'fajl u funzjoni.",
          title: 'Traccia l-fluss tad-dejta'
        },
        'quiz-me': {
          body: "Agħmilli quiz fuq [topic] b'ħamsa mistoqsijiet li jsiru aktar diffiċli, imbagħad spjega dawk li nżala'",
          title: 'Agħmilli quiz'
        },
        'reading-list': {
          body: "Agħtini lista qasira ta' qris fuq [topic]: sorsi primarji l-ewwel, u għal kull waħda x'twiġba tagħti u x'ma tgħidx.",
          title: "Kura lista ta' qris"
        },
        'profile-hotpath': {
          body: "Profila [path or function] u ismi l-tliet kostijiet l-aktar għoljin b'numri. Tibdel xejna sakemm il-kejl ikun ripetut.",
          title: 'Profila l-hot path'
        },
        'reduce-tokens': {
          body: "Naqqas il-kost tal-token ta' [prompt or request] b'nofs mingħajr ma titlaħaq il-partijiet li jbiddlu t-twieġba. Farraġ il-qabel u l-ba'd.",
          title: 'Naqqas il-kost tat-tokens'
        },
        'cache-plan': {
          body: "Iddeżinja l-cache għal [call]: siewi, invalidazzjoni, riskju ta' staleness u t-test li jippruva li qritura stale ma tistax tkun.",
          title: 'Żid cache'
        },
        'query-tuning': {
          body: 'Agħmel [query] aktar mgħaġġel u wera l-pjan qabel u wara. Jekk il-pjan ma jinbidilx, għid hekk u waqf.',
          title: 'Agħmel tuning tal-query'
        },
        'bundle-size': {
          body: "Spjeg x' żiegħ [bundle] b'[size] u neħħuha mingħajr ma tinbidil il-ħaġa. Uri l-bdifferenza fid-daqs.",
          title: 'Imnaqqas il-bundle'
        },
        'set-tone': {
          body: "Minn hawn 'il quddiem, wieġeb f'[tone, eż. qasir u qisqir]. Żomm il-kod u l-commits bl-Ingliż.",
          title: 'Stabbil it-ton'
        },
        'set-format': {
          body: "Wieġeb bil-riżultat l-ewwel, imbagħad massimu tliet linji ta' appoġġ. L-ebda preambolu, l-ebda sommarju fl-aħħar.",
          title: 'Stabbil il-format tal-wieġba'
        },
        'define-boundaries': {
          body: 'Ftakar dawn ir-regoli għal dan il-proġett: dejjem [do this], qatt [do that]. Applikilhom mingħajr ma tgħid.',
          title: "Defini x' għandek tagħmel u x' ma tagħmelx"
        },
        'remember-context': {
          body: "Żomm dan bħala kuntest persistenti: [fact]. Użah f'sessjonijiet futuri mingħajr ma tgħid.",
          title: 'Ftakar dan il-kuntest'
        },
        'explain-my-style': {
          body: "Aqra l-msgħaġġijet tiegħi l-aħħar u ankarri l-istil ta' ħidma tiegħi f'ħames punti, imbagħad għidli x' għandek tbiddel biex tgħmalha.",
          title: 'Aqra l-istil tiegħi'
        },
        'release-checklist': {
          body: "Kitteb il-checklist tal-rilaxx għal [version]: x' huwa vverifikat, x' jippareja, x' jkun annunċjat, u x' jattiva r-rollback.",
          title: 'Checklist tal-rilaxx'
        },
        'migration-plan': {
          body: "Kitteb il-pjan tal-migrazzjoni għal [change]: l-ordni tal-passi, x' jista' jidħol mill-ġejn bla periklu, u kif tikun verifikat kull stadiju.",
          title: 'Pjan tal-migrazzjoni'
        },
        'test-plan': {
          body: 'Kitteb il-pjan tat-test għal [feature]: il-każij li jimportaw, test wieġed għal kull wieġed, u liema tipprova l-ewwel.',
          title: 'Pjan tat-test'
        },
        'risk-register': {
          body: "Elenka r-riskji ta' [plan] bil-probabilità, l-impatt u s-sinjal l-aktar rċis għal kull wieġed.",
          title: 'Reġistru tar-riskji'
        },
        'rollback-plan': {
          body: "Kitteb il-pjan tar-rollback għal [change]: il-passi preċiżi lura, x' data għandha tiġi preservata, u kif turi li r-rollback ħaġa.",
          title: 'Pjan tar-rollback'
        },
        'debug-repro': {
          body: "Ibni l-iżgħar riproduzzjoni ta' [bug] u uri li qed ifalli. L-ebda tiswija qabel ma r-riproduzzjoni tkun affidabbli.",
          title: 'Ibni riproduzzjoni'
        },
        'read-stacktrace': {
          body: "Aqra din it-traċċa tal-istack, semmi l-ewwel qafas li huwa tagħna, u għid f'liema stat kien il-kodiċi f'dak il-punt.",
          title: 'Aqra t-traċċa tal-istack'
        },
        'flaky-test': {
          body: "Skopri għaliex [test] mhux stabbli: huwa kwistjoni ta' ħin, stat kondiviż jew l-ambjent? Irrapporta l-evidenza, imbagħad solvi l-kawża.",
          title: 'Trażżan test mhux stabbli'
        },
        'env-diff': {
          body: "Qabbel l-ambjent fejn [thing] jaħdem ma' dak fejn ifalli: verżjonijiet, mogħdijiet, varjabbli tal-ambjent, permessi.",
          title: 'Qabbel l-ambjenti'
        },
        'recover-state': {
          body: "Dan l-istat huwa miksur: [symptom]. Iddetermina x'inhu għadu intatt, agħmel kopja ta' sikurezza tiegħu, imbagħad sewwi b'pass verifikabbli wieħed kull darba.",
          title: 'Irkupra stat miksur'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aġenti',
    running: 'Qed jaħdem',
    stop: 'Waqqaf',
    dismiss: 'Neħħi',
    coding: {
      title: 'Siġra tax-xogħol',
      noBranch: 'L-ebda fergħa',
      detached: 'maqlugħ',
      clean: 'Naddaf',
      review: 'Reviżjoni',
      close: 'Agħlaq',
      openChanges: 'Iftaħ Bidliet',
      openFile: 'Iftaħ Fajl',
      stage: 'Staġġa',
      unstage: 'Neħħi mill-istaġġ',
      stageAll: 'Staġġa kollha',
      viewAsTree: 'Ara bħala siġra',
      viewAsList: 'Ara bħala lista',
      revert: 'Irreverti',
      revertAll: 'Irreverti kollha',
      revertConfirm:
        "Ħassar il-bidliet f'dan il-fajl u rrestawrah għall-qagħda kkommessa? Dan ma jistax jiġi annullat.",
      revertAllConfirm: 'Ħassar kull bidla u rrestawra l-fajls għall-qagħda kkommessa? Dan ma jistax jiġi annullat.',
      staged: 'Istaġġjat',
      noChanges: 'Ebda bidliet',
      notRepo: 'Mhux repożitorju git',
      noDiff: "Ebda diff x'jintwera",
      scopeUncommitted: 'Mhux ikkommess',
      scopeBranch: 'Fergħa',
      scopeLastTurn: 'L-aħħar dawra',
      commit: 'Ikkometti',
      commitAndPush: 'Ikkometti u Imbotta',
      commitPlaceholder: 'Messaġġ (⌘↵ biex tikkometti)',
      generateCommitMessage: 'Iġġenera messaġġ tal-komett',
      stopGenerating: 'Waqqaf il-ġenerazzjoni',
      createPr: 'Oħloq PR',
      openPr: 'Iftaħ PR',
      ghMissing: 'Installa l-GitHub CLI (gh) u idħol biex tiftaħ PRs',
      agentShip: 'Staqsi lil OpenAmer biex jiftaħ PR',
      agentShipPrompt:
        "Irrevedi l-bidliet attwali, ikkomettihom b'messaġġ ċar tal-komett konvenzjonali, imbotta l-fergħa, u iftaħ pull request.",
      newBranch: 'Fergħa ġdida',
      worktrees: 'Siġar tax-xogħol',
      changed: count => `${count} mibdul`,
      ahead: count => `${count} quddiem`,
      behind: count => `${count} lura`,
      branchOffFrom: base => `Branch ġdid minn ${base}`,
      switchTo: branch => `Biddal għal ${branch}`,
      switchFailed: branch => `Ma setax isir biddal għal ${branch}`
    },
    background: count => `${count} Sfond`,
    subagents: count => `${count} Sottoaġent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taskijiet ${done}/${total}`,
    exit: code => `ħruġ ${code}`
  },
  updates: {
    stages: {
      idle: 'Qed nillestu…',
      prepare: 'Qed nillestu…',
      fetch: 'Qed jitniżżel…',
      pull: 'Kważi wasalna…',
      pydeps: 'Qed inlesti…',
      update: 'Qed naġġorna lil OpenAmer…',
      rebuild: 'Qed nibni mill-ġdid l-app tad-desktop…',
      restart: "Qed jerġa' jibda OpenAmer…",
      done: 'Aġġornament lest',
      manual: 'Aġġorna mit-terminal tiegħek',
      guiSkew: 'Aġġorna l-app tad-desktop',
      error: 'Aġġornament sospiż'
    },
    checking: 'Qed nfittxu aġġornamenti…',
    checkFailedTitle: 'Ma stajna niċċekkjaw għal aġġornamenti',
    tryAgain: "Erġa' prova",
    notAvailableTitle: 'Aġġornament mhux disponibbli',
    unsupportedMessage: "Din il-verżjoni ta' OpenAmer ma tistax taġġorna ruħha mill-app.",
    connectionRetry: "Iċċekkja l-konnessjoni tiegħek u erġa' prova.",
    latestBody: 'Qed tuża l-verżjoni l-aktar reċenti.',
    latestBodyBackend: 'Il-backend qed juża l-verżjoni l-aktar reċenti.',
    allSetTitle: 'Kollox lest',
    availableTitle: 'Aġġornament ġdid disponibbli',
    availableBody: "Verżjoni ġdida ta' OpenAmer hija lesta biex tiġi installata.",
    availableTitleBackend: 'Aġġornament tal-backend disponibbli',
    availableBodyBackend: 'Verżjoni aktar ġdida tal-backend OpenAmer konness hija lesta biex tiġi installata.',
    availableBodyNoChangelog:
      "Verżjoni aktar ġdida hija lesta. In-noti tar-rilaxx mhumiex disponibbli għal dan it-tip ta' installazzjoni.",
    updateNow: 'Aġġorna issa',
    maybeLater: 'Forsi aktar tard',
    manualTitle: 'Aġġorna mit-terminal tiegħek',
    manualBody:
      'Installejt OpenAmer mil-linja tal-kmand, għalhekk l-aġġornamenti jsiru hemmhekk ukoll. Pejstja dan fit-terminal tiegħek:',
    manualPickedUp: 'OpenAmer se jieħu l-verżjoni l-ġdida meta tniedih il-ħin li jmiss.',
    guiSkewTitle: 'Aġġorna l-app desktop',
    guiSkewBody:
      "Il-backend ġie aġġornat, iżda dan il-pakkett tal-app desktop ma nbidilx. Aġġorna jew erġa' instella l-app desktop OpenAmer (l-AppImage / .deb / .rpm tiegħek) biex taqbel.",
    copy: 'Ikkopja',
    copied: 'Ikkupjat',
    done: 'Lest',
    applyingBody:
      "L-aġġornatur ta' OpenAmer jieħu f'idejh fi tieqa tiegħu stess u jerġa' jiftaħ OpenAmer awtomatikament meta jkun lest. Jekk jogħġbok terġax tiftaħ OpenAmer int stess waqt li jkun qed jaġġorna.",
    applyingBodyBackend:
      "Il-backend remot qed japplika l-aġġornament u se jerġa' jibda. OpenAmer jerġa' jikkonnettja awtomatikament meta jerġa' lura.",
    applyingClose:
      "Din it-tieqa se tingħalaq waqt li jkun qed isir l-aġġornament, imbagħad OpenAmer jerġa' jiftaħ waħdu.",
    errorTitle: 'L-aġġornament ma tlestiex',
    errorBody: "M'hemm l-ebda problema — ma ntilifx xejn. Tista' terġa' tipprova bħalissa.",
    notNow: 'Mhux bħalissa',
    applyStatus: {
      preparing: 'Qed jaġġorna l-backend…',
      pulling: 'Backend qed jaġġorna…',
      restarting: "Il-backend qed jerġa' jibda biex jgħabbi l-aġġornament…",
      notAvailable: 'L-aġġornament mhux disponibbli għal dan il-backend.',
      failed: 'L-aġġornament tal-backend falla.',
      noReturn: "Il-backend ma reġax online. L-aġġornament jista' ma jkunx tlest — iċċekkja l-host tal-backend."
    },
    appErrors: {
      updateLocked:
        "L-aġġornament twaqqaf: tieqa oħra ta' OpenAmer jew terminal li qed iħaddem openamer qed iżomm din l-installazzjoni miftuħa. Agħlaq u erġa' pprova.",
      updateFailed: "L-aġġornament ma tlestiex. Tinkwetax — ma ntilef xejn. Tista' terġa' tipprova issa."
    },
    moreChanges: count => `+ ${count} aktar bidliet${count === 1 ? '' : 's'} inklużi.`
  },
  install: {
    stageStates: {
      pending: 'Pendenti',
      running: 'Qed jinstalla',
      succeeded: 'Lest',
      skipped: 'Maqbeż',
      failed: 'Falla'
    },
    oneTimeTitle: 'OpenAmer jeħtieġ installazzjoni darba biss',
    installCommand: 'Kmand tal-installazzjoni',
    copyCommand: 'Ikkopja l-kmand',
    viewDocs: 'Ara d-dokumenti tal-installazzjoni',
    installTo: "Se jiġi installat f'",
    retryAfterRun: "Ħaddimtu -- erġa' pprova",
    setupChoiceTitle: 'Issettja OpenAmer Desktop',
    setupChoiceDesc:
      "Qabbad din l-app ma' gateway OpenAmer li diġà qed tmexxi, jew instella OpenAmer lokalment fuq dan il-kompjuter.",
    connectExistingTitle: "Qabbad ma' OpenAmer eżistenti",
    connectExistingShort: 'Qabbad eżistenti',
    connectExistingDesc:
      "Uża backend remot b'token tas-sessjoni jew dħul fil-browser. Mhux se tibda ebda installazzjoni lokali.",
    installLocalTitle: 'Instella OpenAmer lokalment',
    installLocalDesc: 'Niżżel OpenAmer, oħloq l-ambjent Python tiegħu, u mexxi l-backend fuq dan il-kompjuter.',
    localStartUnavailable: "L-installazzjoni lokali ma setgħetx tibda. Erġa' ibda OpenAmer Desktop u erġa' pprova.",
    remoteSetupTitle: "Ikkonnettja ma' OpenAmer eżistenti",
    remoteSetupDesc:
      'Daħħal l-URL tal-gateway tiegħek. OpenAmer Desktop se jiskopri jekk għandux bżonn token jew dħul mill-browser.',
    remoteUrlTitle: 'URL tal-gateway',
    remoteUrlDesc: 'Uża l-URL bażi tal-gateway OpenAmer, inkluż https:// meta remot.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Qed niskopri l-awtentikazzjoni tal-gateway...',
    probeError: 'Ma setgħetx tintlaħaq dak il-gateway OpenAmer.',
    identityProvider: 'il-fornitur tal-identità tiegħek',
    authTitle: 'Awtentikazzjoni',
    authSignedIn: 'Id-dħul mill-browser tlesta.',
    connected: 'Ikkonnettjat',
    signIn: 'Idħol',
    enterUrlFirst: 'Daħħal URL tal-gateway l-ewwel.',
    signInIncomplete: 'It-tieqa tad-dħul ingħalqet qabel ma tlestiet l-awtentikazzjoni.',
    tokenTitle: 'Token tas-sessjoni',
    tokenDesc: 'Pejstja t-token tas-sessjoni mill-fajl .env tal-gateway remot.',
    pasteSessionToken: 'Pejstja token tas-sessjoni',
    incompleteSignInTest: 'Idħol qabel ma tittestja dan il-gateway protett bl-OAuth.',
    incompleteTokenTest: 'Daħħal token tas-sessjoni qabel tittestja dan il-gateway.',
    testConnection: 'Ittestja l-konnessjoni',
    applyRemote: "Applika u erġa' qabbad",
    backToSetup: 'Lura',
    failedTitle: 'L-installazzjoni falliet',
    settingUpTitle: 'Qed jitwaqqaf OpenAmer Agent',
    finishingTitle: 'Qed jitlesta',
    failedDesc:
      "Wieħed mill-passi tal-installazzjoni falla. Fuq Windows, dan jista' jiġri jekk ikun qed jaħdem OpenAmer CLI ieħor jew istanza deskop oħra. Waqqaf kwalunkwe istanza OpenAmer li tkun qed taħdem, imbagħad erġa' pprova. Iċċekkja d-dettalji hawn taħt jew il-log tad-desktop għat-traskrizzjoni sħiħa.",
    activeDesc:
      "Dan huwa setup ta' darba biss. L-installatur ta' OpenAmer qed jniżżel id-dipendenzi u jikkonfigura l-magna tiegħek. Il-ftuħiet li jmiss se jaqbżu dan il-pass.",
    fetchingManifest: 'Qed jittieħed il-manifest tal-installatur...',
    error: 'Żball',
    hideOutput: 'Aħbi l-ħruġ tal-installatur',
    showOutput: 'Uri l-ħruġ tal-installatur',
    noOutput: "S'issa m'hemmx ħruġ.",
    cancelling: 'Qed jiġi kkanċellat...',
    cancelInstall: 'Ikkanċella l-installazzjoni',
    transcriptSaved: 'Traskrizzjoni sħiħa salvata fi',
    copiedOutput: 'Ikkupjat!',
    copyOutput: 'Ikkopja l-ħruġ',
    reloadRetry: "Erġa' tgħabbi u erġa' pprova",
    unsupportedDesc: platform =>
      `L-installazzjoni awtomatizzata tal-ewwel launch mhix disponibbli għad fuq ${platform}. Iftaħ it-Terminal u ħaddem il-kmand ta' dawn, imbagħad itlanċja mill-ġdid din l-app. Il-lanciojijiet ta' wara se jbeżżgħu dan il-pass.`,
    authNeedsOauth: provider => `Idħol b' ${provider} qabel ma tittestja dan il-gateway.`,
    signInWith: provider => `Idħol b' ${provider}`,
    testSucceeded: (baseUrl, version) => `Kkonnessjoni ma' ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} minn ${total} passi lesti`,
    currentStage: stage => ` -- issa: ${stage}`,
    lines: count => `${count} linja${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: "Ejja nissettjawk ma' OpenAmer Agent",
    headerDesc: 'Qabbad fornitur tal-mudell biex tibda tċċettja. Ħafna għażliet jeħtieġu klikk wieħed.',
    preparingInstall:
      'OpenAmer qed jispiċċa l-installazzjoni. Dan ġeneralment idum inqas minn minuta fl-ewwel tħaddim.',
    starting: 'Qed jibda OpenAmer…',
    lookingUpProviders: 'Qed infittxu l-fornituri...',
    collapse: 'Iċċekken',
    otherProviders: 'Fornituri oħra',
    haveApiKey: 'Għandi ċavetta API',
    chooseLater: 'Nagħżel fornitur aktar tard',
    recommended: 'Rakkomandat',
    connected: 'Konness',
    featuredPitch: 'Abbonament wieħed, 300+ mudelli avvanzati — il-mod rakkomandat biex tħaddem OpenAmer',
    fireworksPitch: 'API diretta tal-mudell — mudelli avvanzati ospitati minn Fireworks',
    openRouterPitch: "Ċavetta waħda, mijiet ta' mudelli — default solidu",
    apiKeyOptions: {
      fireworks: {
        short: 'API diretta tal-mudell',
        description: 'Aċċess dirett għal mudelli ospitati minn Fireworks AI.'
      },
      openrouter: {
        short: 'ċavetta waħda, ħafna mudelli',
        description: "Jospita mijiet ta' mudelli wara ċavetta waħda. Default tajjeb għal installazzjonijiet ġodda."
      },
      openai: {
        short: 'Mudelli tal-klassi GPT',
        description: 'Aċċess dirett għal mudelli OpenAI.'
      },
      gemini: {
        short: 'Mudelli Gemini',
        description: 'Aċċess dirett għall-mudelli Google Gemini.'
      },
      xai: {
        short: 'Mudelli Grok',
        description: 'Aċċess dirett għall-mudelli xAI Grok.'
      },
      local: {
        short: 'ospitat lokalment',
        description:
          "Ipponta OpenAmer lejn endpoint lokali jew ospitat lokalment kompatibbli ma' OpenAI (vLLM, llama.cpp, Ollama, eċċ)."
      }
    },
    backToSignIn: 'Lura għall-idħul',
    getKey: 'Ikseb ċavetta',
    replaceCurrent: 'Sostitwixxi l-valur attwali',
    pasteApiKey: 'Ippejstja ċ-ċavetta API',
    localApiKeyPlaceholder: 'Ċavetta API (mhux obbligatorja — biss jekk l-endpoint tiegħek teħtieġ waħda)',
    couldNotSave: 'Ma setax jiġi salvat il-kredenzjal.',
    connecting: 'Qed jikkonnettja',
    update: 'Aġġorna',
    flowSubtitles: {
      pkce: 'Jiftaħ il-browser tiegħek biex tidħol, imbagħad ikompli hawn',
      device_code: "Jiftaħ paġna ta' verifikazzjoni fil-browser tiegħek — OpenAmer jikkonnettja awtomatikament",
      external: "Idħol darba fit-terminal tiegħek, imbagħad erġa' lura għaċ-chat"
    },
    signInFailed: "L-idħul falla. Erġa' pprova.",
    pickDifferentProvider: 'Agħżel fornitur ieħor',
    authorizeThere: 'Awtorizza lil OpenAmer hemmhekk.',
    copyAuthCode: 'Ikkopja l-kodiċi tal-awtorizzazzjoni u pejstjah hawn taħt.',
    pasteAuthCode: 'Pejstja l-kodiċi tal-awtorizzazzjoni',
    reopenAuthPage: "Erġa' iftaħ il-paġna tal-awtorizzazzjoni",
    reopenSignInPage: "Erġa' iftaħ il-paġna tad-dħul",
    waitingAuthorize: 'Qed nistenna li tawtorizza...',
    signedIn: 'Dħalt',
    reopenVerification: "Erġa' iftaħ il-paġna tal-verifika",
    copy: 'Ikkopja',
    defaultModel: 'Mudell predefinit',
    freeTier: "Livell b'xejn",
    free: "B'xejn",
    change: 'Biddel',
    startChatting: 'Ibda',
    startingSignIn: provider => `Qed jibda d-dħul għal ${provider}...`,
    verifyingCode: provider => `Qed nivverifikaw il-kodiċi tiegħek ma' ${provider}...`,
    connectedProvider: provider => `${provider} konness`,
    connectedPicking: provider => `${provider} konness. Qed jintgħażel mudell predefinit...`,
    signInWith: provider => `Idħol b' ${provider}`,
    openedBrowser: provider => `Ftaħna ${provider} fil-browser tiegħek.`,
    autoBrowser: provider =>
      `Ftaħna ${provider} fil-browser tiegħek. Awtorizza OpenAmer hemm u tkun konness automatikament — m'hemm xejjed li tkopja jew tippasta.`,
    externalPending: provider =>
      `${provider} jidħol permezz tas-CLI tiegħu stess. Ħaddem dan il-kmand f'terminal, imbagħad erġa' lura u agħżel "Dħalt":`,
    deviceCodeOpened: provider => `Ftaħna ${provider} fil-browser tiegħek. Daħħal dan il-kodiċi hemm:`,
    pro: 'Professjonali',
    price: (input, output) => `${input} għad-dħul / ${output} għall-ħruġ għal kull Mtok`,
    docs: provider => `Dokumentazzjoni ta' ${provider}`
  },
  modelPicker: {
    title: 'Ibdel il-mudell',
    current: 'attwali:',
    unknown: '(mhux magħruf)',
    search: 'Iffiltra l-fornituri u l-mudelli...',
    noModels: 'Ma nstabux mudelli.',
    addProvider: 'Żid fornitur',
    loadFailed: 'Impossibbli tgħabbi l-mudelli',
    noAuthenticatedProviders: 'Ebda fornitur awtentikat.',
    proNeedsSubscription: 'Il-mudelli Pro jeħtieġu abbonament imħallas OpenAmer.',
    free: 'Bla ħlas',
    freeTier: 'Livell bla ħlas',
    priceTitle: 'Prezz input / output għal kull miljun token',
    wasPrice: 'kien',
    pro: 'Professjonali'
  },
  modelVisibility: {
    title: 'Mudelli',
    search: 'Fittex mudelli',
    noAuthenticatedProviders: 'Ebda fornitur awtentikat.',
    addProvider: 'Żid fornitur…'
  },
  shell: {
    windowControls: 'Kontrolli tat-tieqa',
    paneControls: 'Kontrolli tal-pannell',
    appControls: 'Kontrolli tal-app',
    modelMenu: {
      search: 'Fittex mudelli',
      noModels: 'Ebda mudell misjub',
      editModels: 'Editja Mudelli…',
      refreshModels: 'Aġġorna Mudelli',
      fast: 'Mgħaġġel'
    },
    modelOptions: {
      noOptions: 'L-ebda għażliet għal dan il-mudell',
      options: 'Għażliet',
      thinking: 'Ħsieb',
      fast: 'Mgħaġġel',
      effort: 'Sforz',
      minimal: 'Minimu',
      low: 'Baxx',
      medium: 'Medju',
      high: 'Għoli',
      xhigh: 'Għoli Ħafna',
      max: 'Massimu',
      updateFailed: 'Aġġornament tal-għażla tal-mudell falla',
      fastFailed: 'Aġġornament tal-modalità mgħaġġla falla',
      ultra: 'Estrem'
    },
    gatewayMenu: {
      gateway: 'Portal',
      connected: 'Konness',
      connecting: 'Qed jikkonnettja',
      offline: 'Mhux konness',
      inferenceReady: 'Inferenza lesta',
      inferenceNotReady: 'Inferenza mhux lesta',
      checkingInference: 'Qed tiġi vverifikata l-inferenza',
      disconnected: 'Skonnessjonat',
      openSystem: 'Iftaħ il-pannell tas-sistema',
      recentActivity: 'Attività reċenti',
      viewAllLogs: 'Ara r-reġistri kollha →',
      messagingPlatforms: 'Pjattaformi tal-messaġġi',
      connection: label => `Kkonnessjoni: ${label}`
    },
    approvalMode: {
      title: "Modalità ta' approvazzjoni",
      manual: 'Manwali',
      manualDescription: 'Staqsi qabel azzjonijiet li jeħtieġu approvazzjoni',
      smart: 'Intelliġenti',
      smartDescription: 'Ivvaluta awtomatikament l-azzjonijiet u staqsi meta meħtieġ',
      off: 'Mitfi',
      offDescription: "Mexxi mingħajr avviżi ta' approvazzjoni",
      ariaLabel: mode => `Mod ta' approvazzjoni: ${mode}`
    },
    statusbar: {
      unknown: 'mhux magħruf',
      restart: "erġa' ibda",
      update: 'aġġorna',
      updateInProgress: 'Aġġornament għaddej',
      closeCommandCenter: 'Agħlaq iċ-Ċentru tal-Kmand',
      openCommandCenter: 'Iftaħ iċ-Ċentru tal-Kmand',
      showTerminal: 'Uri t-terminal',
      hideTerminal: 'Aħbi t-terminal',
      gatewayReady: 'Lest',
      gatewayNeedsSetup: 'Jeħtieġ konfigurazzjoni',
      gatewayChecking: 'Qed iċċekkja',
      gatewayConnecting: 'Qed jikkonnettja',
      gatewayOffline: 'Mhux konness',
      gatewayRestarting: "Qed jerġa' jibda…",
      gatewayTitle: "Status tal-gateway tal-inferenza ta' OpenAmer",
      agents: 'Aġenti',
      closeAgents: 'Agħlaq l-aġenti',
      openAgents: 'Iftaħ l-aġenti',
      openCron: 'Iftaħ ix-xogħlijiet Cron',
      openWebhooks: 'Iftaħ il-webhooks',
      starmap: 'Graf tal-Memorja',
      openStarmap: 'Iftaħ il-graf tal-memorja',
      turnRunning: 'Qed jaħdem',
      currentTurnElapsed: 'Ħin li għadda mid-dawra attwali',
      contextUsage: 'Użu tal-kuntest',
      contextUsagePanel: {
        categories: {
          conversation: 'Konverżazzjoni',
          memory: 'Memorja',
          rules: 'Regoli',
          skills: 'Ħiliet',
          subagent_definitions: 'Definizzjonijiet tas-sottoaġenti',
          system_prompt: 'Prompt tas-sistema',
          tool_definitions: 'Definizzjonijiet tal-għodod',
          mcp: 'MCP'
        },
        empty: 'Għadha l-ebda data tal-kuntest',
        loading: 'Qed jillowdja t-tqassim…',
        title: 'Użu tal-Kuntest',
        percentFull: percent => `${percent}% Mimli`,
        tokenSummary: (used, max) => `${used} / ${max} Unitajiet lessikali`
      },
      openContextUsage: 'Iftaħ it-tqassim tal-użu tal-kuntest',
      session: 'Sessjoni',
      runtimeSessionElapsed: 'Ħin tas-sessjoni runtime li għadda',
      yoloOn:
        'YOLO mixgħul — japprova awtomatikament kmandi perikolużi. Ikklikkja biex itfi. Shift+click jaqleb dan globalment.',
      yoloOff:
        'YOLO mitfi — ikklikkja biex tapprova awtomatikament kmandi perikolużi. Shift+click jaqleb dan globalment.',
      modelNone: 'xejn',
      noModel: 'ebda mudell',
      switchModel: 'Ibdel il-mudell',
      openModelPicker: 'Iftaħ selettur tal-mudell',
      modelPinned: 'imqabbda minnek; chats ġodda jużaw dan minflok il-predefinit tas-Settings',
      commitsBehind: (count, branch) => `${count} bidla${count === 1 ? '' : 's'} lura minn ${branch}`,
      desktopVersion: version => `OpenAmer għall-kompjuter verżjoni ${version}`,
      backendVersion: version => `Sistema ta' wara verżjoni ${version}`,
      clientLabel: version => `klijent verżjoni ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Sħaba: ${host}`,
      connectionCloudTooltip: host => `Konness mas-sħaba ta' OpenAmer fuq ${host} · ikklikkja biex timmaniġġja`,
      connectionSshTooltip: host => `Konness permezz ta' SSH ma' ${host} · ikklikkja biex timmaniġġja`,
      connectionRemoteTooltip: host => `Konness mas-sistema remota ta' wara ${host} · ikklikkja biex timmaniġġja`,
      backendLabel: version => `sistema ta' wara verżjoni ${version}`,
      commit: sha => `reġistrazzjoni ${sha}`,
      branch: branch => `fergħa ${branch}`,
      gateway: 'Porta',
      subagents: count => `${count} subaġent${count === 1 ? '' : 's'}`,
      failed: count => `${count} fallew`,
      running: count => `${count} għaddejjin`,
      cron: 'Skedar awtomatiku',
      webhooks: 'Ganċijiet tal-web',
      modelTitle: (provider, model) => `Mudell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sidebar tal-lemin',
    panelsAria: 'Pannelli tas-sidebar tal-lemin',
    files: 'Sistema tal-fajls',
    noFolderSelected: 'Ebda folder magħżul',
    changeCwdTitle: 'Ibdel id-direttorju tax-xogħol',
    remotePickerTitle: 'Agħżel folder remot',
    remotePickerDescription: 'Ibbrawżja l-folders fuq il-backend konness.',
    remotePickerSelect: 'Agħżel folder',
    openFolder: 'Iftaħ folder',
    refreshTree: 'Aġġorna s-siġra',
    collapseAll: 'Iġbor il-folders kollha',
    previewUnavailable: 'Dehra minn qabel mhix disponibbli',
    noProjectTitle: 'Ebda proġett',
    noProjectBody: 'Iftaħ proġett biex tibbrawżja l-fajls tiegħu u tirrevedi l-bidliet.',
    noProjectOpen: 'Ebda proġett miftuħ',
    noDiffs: 'Ebda differenzi',
    unreadableTitle: 'Ma jistax jinqara',
    emptyTitle: 'Voit',
    emptyBody: 'Dan il-folder huwa vojt.',
    treeErrorTitle: 'Żball fis-siġra',
    treeErrorBody: 'Is-siġra tal-fajls sabet żball meta kienet qed turi dan il-folder.',
    tryAgain: "Erġa' pprova",
    loadingTree: 'Qed titgħabba s-siġra tal-fajls',
    loadingFiles: 'Qed jitgħabbew il-fajls',
    terminalHide: 'Aħbi t-terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminal ġdid',
    terminalCloseOthers: 'Agħlaq l-oħrajn',
    terminalCloseAll: 'Agħlaq kollha',
    addToChat: 'Żid maċ-chat',
    terminal: 'Tieqa tal-kmandi',
    folderTip: cwd => `${cwd} — ikklikkja biex tibdel il-fowlder`,
    couldNotPreview: path => `Ma setgħetx tintwera previżjoni ta’ ${path}`,
    unreadableBody: error => `Ma setax jinqara dan il-folder (${error}).`
  },
  preview: {
    tab: 'Dehra minn qabel',
    closeOthers: 'Agħlaq l-oħrajn',
    closeToRight: 'Agħlaq lejn il-lemin',
    closeAll: 'Agħlaq kollha',
    closePane: 'Agħlaq il-pannell tad-dehra minn qabel',
    loading: 'Qed titgħabba d-dehra minn qabel',
    unavailable: 'Id-dehra minn qabel mhix disponibbli',
    opening: 'Qed jiftaħ...',
    hide: 'Aħbi',
    openPreview: 'Iftaħ il-ħarsa',
    openInBrowser: 'Iftaħ fil-browser',
    linkHint: 'Ikklikkja ⌘/Ctrl għall-pannell tal-ħarsa',
    sourceLineTitle: 'Ikklikkja biex tagħżel · shift-ikklikkja biex testendi · iġbed lejn il-kompożitur',
    source: 'SORS',
    renderedPreview: 'ĦARSA',
    unknownSize: 'daqs mhux magħruf',
    binaryTitle: 'Dan jidher bħala fajl binarju',
    largeTitle: 'Dan il-fajl huwa kbir',
    previewAnyway: 'Uri l-ħarsa xorta waħda',
    truncated: 'Qed jintwerew l-ewwel 512 KB.',
    noInlineTitle: 'Ebda ħarsa fil-linja',
    edit: 'Editja',
    editing: 'Qed teditja',
    unsavedChanges: 'Bidliet mhux salvati',
    diskChangedTitle: 'Il-fajl inbidel fuq id-diska',
    diskChangedBody:
      "Dan il-fajl inbidel minn meta ftaħtu. Issostitwixxih bil-verżjoni tiegħek, jew warrab il-bidliet tiegħek u erġa' għabbih?",
    overwrite: 'Issostitwixxi',
    discardReload: "Tarmix u erġa' għabbi",
    console: {
      deselect: 'Neħħi l-għażla tad-daħla',
      select: 'Agħżel id-daħla',
      copyFailed: 'Ma setax jikkopja l-output tal-console',
      copyEntry: 'Ikkopja din id-daħla',
      sendEntry: 'Ibgħat din id-daħla lill-chat',
      resize: 'Aġġusta d-daqs tal-console tal-preview',
      title: 'Console tal-Preview',
      sendToChat: 'Ibgħat lill-chat',
      copySelected: 'Ikkopja l-magħżul fil-clipboard',
      copyAll: 'Ikkopja kollox fil-clipboard',
      copy: 'Ikkopja',
      clear: 'Naddaf',
      empty: "Għad m'hemmx messaġġi tal-console.",
      promptHeader: 'Console tal-preview:',
      sentTitle: 'Mibgħut lill-chat',
      messages: count => `${count} messaġġi tal-konsola`,
      selected: count => `${count} magħżula`,
      sentMessage: count => `${count} entrat${count === 1 ? 'y' : 'ies'} tar-reġistru miżjuda mal-kompożitur`
    },
    web: {
      appFailedToBoot: 'L-app tal-preview ma rnexxiliex tibda',
      serverNotFound: 'Server ma nstabx',
      failedToLoad: 'Il-preview ma rnexxiliex tgħabbi',
      tryAgain: "Erġa' pprova",
      restarting: "OpenAmer qed jerġa' jibda...",
      askRestart: "Itlob lil OpenAmer biex jerġa' jibda s-server",
      restartingTitle: "Qed jerġa' jibda s-server tal-previżjoni",
      restartingMessage: 'OpenAmer qed jaħdem fil-isfond. Segwi l-console tal-previżjoni għall-progress.',
      restartFailed: 'Ir-restart tas-server falla',
      hideConsole: 'Aħbi l-console tal-previżjoni',
      showConsole: 'Uri l-console tal-previżjoni',
      hideDevTools: 'Aħbi d-DevTools tal-previżjoni',
      openDevTools: 'Iftaħ id-DevTools tal-previżjoni',
      unknownError: 'Żball mhux magħruf',
      restartedTitle: 'Is-server tal-previżjoni ġie restartjat',
      reloadingNow: "Qed nerġa' ngħabbi l-previżjoni issa.",
      restartFailedTitle: 'Ir-restart tal-previżjoni falla',
      restartFailedMessage: "OpenAmer ma setax jerġa' jibda s-server.",
      stillWorking:
        "OpenAmer għadu qed jaħdem, iżda għadha ma waslet ebda riżultat tar-restart. Il-kmand tas-server jista' jkun qed jaħdem fil-quddiem.",
      workspaceReloading: "Il-workspace nbidel, qed nerġa' ngħabbi l-previżjoni",
      moduleMimeDescription:
        "Skripts tal-moduli qed jiġu servuti bit-tip MIME ħażin. Dan normalment ifisser li server ta' fajls statiċi qed iservi app Vite/React minflok is-server tal-iżvilupp tal-proġett.",
      unreachableDescription: 'Il-paġna tal-previżjoni ma setgħetx tiġi aċċessata.',
      fallbackTitle: 'Previżjoni',
      lookingRestart: taskId => `OpenAmer qed ifittex server tal-previżjoni biex jerġa' jibdieh (${taskId})`,
      startRestartFailed: message => `Ma setax jinbeda l-istartjar mill-ġdid tas-server: ${message}`,
      finishedRestarting: message =>
        `OpenAmer lesta jerġa’ jibda s-server tal-previżjoni${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Is-server ma setax jerġa’ jibda: ${message}`,
      fileChanged: url => `Il-fajl inbidel, qed terġa’ titgħabba l-previżjoni: ${url}`,
      filesChanged: (count, url) => `${count} bidliet fil-fajls, qed terġa’ titgħabba l-previżjoni: ${url}`,
      watchFailed: message => `Ma setax jiġi mmonitorjat il-fajl tal-previżjoni: ${message}`,
      loadFailedConsole: (code, message) => `It-tagħbija falliet${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Iftaħ ${url}`
    },
    closeTab: label => `Agħlaq ${label}`,
    diff: 'DIFFERENZI',
    binaryBody: label => `Il-previżjoni ta' ${label} tista' turi test li ma jinqarax.`,
    largeBody: (label, size) => `${label} huwa ${size}. OpenAmer se juri biss l-ewwel 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} xorta jista' jiġi mehmuż bħala kuntest.`,
    saveFailed: message => `Ma setax jiġi ssejvjat: ${message}`
  },
  zones: {
    showHeader: 'Uri l-intestatura',
    hideHeader: 'Aħbi l-intestatura',
    minimize: 'Minimiżża',
    restore: 'Irrestawra',
    closeRunningTitle: 'Tagħlaq tab li qed jaħdem?',
    closeRunningBody:
      "Dan ix-chat għadu qed jaħdem (jew qed jistenna l-input tiegħek). L-għeluq tat-tab jaħbih — is-sessjoni żżomm il-progress tagħha u tista' terġa' tinfetaħ mill-bar tal-ġenb.",
    closeRunningConfirm: 'Agħlaq it-tab',
    closeOthers: 'Agħlaq l-oħrajn',
    closeToRight: 'Agħlaq lejn il-lemin',
    closeAll: 'Agħlaq kollha',
    newSessionTab: 'Tab sessjoni ġdida',
    dirUp: 'fuq',
    dirDown: 'isfel',
    dirLeft: 'xellug',
    dirRight: 'lemin',
    pluginDisabledBody: "Erġa' attivah f'Impostazzjonijiet → Plugins biex il-panew jerġa' lura.",
    editTitle: 'Tqassimiet',
    editHint: 'Agħżel tqassim, jew iġbed il-panewijiet bejn iż-żoni. Ikklikkja bil-lemin fuq żona biex taqsam.',
    reset: 'Irrisettja',
    templates: 'Mudelli',
    custom: 'Personalizzat',
    newGridLayout: 'Tqassim ġdid tal-grilja',
    saveCurrentAs: 'Issejvja l-arranġament attwali bħala mudell',
    nameLayoutPlaceholder: 'Semmi dan it-tqassim…',
    zoneEditorTitle: 'Editur taż-żoni',
    editorHintPre: 'ikklikkja biex taqsam ·',
    editorHintPost: 'taqleb il-linja · iġbed tul iż-żoni biex tgħaqqad · iġbed it-truf kondiviżi biex tbiddel id-daqs',
    templateColumns: 'Kolonni',
    templateRows: 'Ringieli',
    templateGrid: 'Grilja',
    templatePriority: 'Priorità',
    saveApply: 'Issejvja u applika',
    notExpressible: 'dan l-arranġament jinterlokja (pinwheel) — għadu ma jistax jiġi espress bħala qasmiet annidati',
    split: dir => `Aqsam ${dir}`,
    move: dir => `Mexxi ${dir}`,
    pluginDisabled: pluginId => `L-estensjoni "${pluginId}" ġiet diżattivata`,
    missingPane: paneId => `pannell nieqes: ${paneId}`,
    deletePreset: name => `Ħassar ${name}`,
    zoneTag: index => `żona ${index}`,
    mergeZones: count => `Għaqqad ${count} żoni`,
    customZoneName: count => `Personalizzat b'${count} żoni`,
    layoutNamePlaceholder: fallback => `Isem it-tqassim (${fallback})`,
    zoneCount: count => `${count} żoni`
  },
  assistant: {
    thread: {
      loadingSession: 'Qed titgħabba s-sessjoni',
      showEarlier: 'Uri messaġġi preċedenti',
      loadingResponse: 'OpenAmer qed jitgħabba risposta',
      thinking: 'Qed jaħseb',
      copy: 'Ikkopja',
      refresh: 'Aġġorna',
      moreActions: 'Aktar azzjonijiet',
      branchNewChat: 'Fergħa fi chat ġdid',
      dismissError: 'Neħħi l-iżball',
      readAloudFailed: "Qari b'leħen għoli falla",
      preparingAudio: 'Tħejjija tal-awdjo...',
      stopReading: 'Waqqaf il-qari',
      readAloud: "Aqra b'leħen għoli",
      editMessage: 'Editja l-messaġġ',
      expandMessage: 'Espandi l-messaġġ',
      scrollToBottom: 'Skrollja sal-qiegħ',
      stop: 'Ieqaf',
      restorePrevious: "Irrestawra l-punt ta' kontroll preċedenti",
      restoreCheckpoint: "Irrestawra l-punt ta' kontroll",
      restoreFromHere: "Irrestawra l-punt ta' kontroll — erġa' ħaddem minn dan il-messaġġ",
      restoreTitle: "Irrestawra għal dan il-punt ta' kontroll?",
      restoreBody:
        "Kull ħaġa wara dan il-messaġġ titneħħa mill-konversazzjoni, u l-messaġġ jerġa' jiġi eżegwit minn hawn.",
      restoreConfirm: "Irrestawra & erġa' ħaddem",
      restoreNext: "Irrestawra l-punt ta' kontroll li jmiss",
      goForward: "Mur 'il quddiem",
      sendEdited: 'Ibgħat il-messaġġ editjat',
      attachingFile: 'Qed jitwaħħal…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Illum, ${time}`,
      yesterday: time => `Ilbieraħ, ${time}`
    },
    approval: {
      gatewayDisconnected: 'Il-gateway OpenAmer mhux konness',
      sendFailed: 'Ir-rispons tal-approvazzjoni ma ntbagħatx',
      run: 'Mexxi',
      command: 'Kmand',
      moreOptions: "Aktar għażliet ta' approvazzjoni",
      allowSession: 'Ħalli din is-sessjoni',
      alwaysAllowMenu: 'Dejjem ħalli…',
      jumpToApproval: 'Approvazzjoni meħtieġa',
      reject: 'Irrifjuta',
      alwaysTitle: 'Dejjem ħalli dan il-kmand?',
      alwaysAllow: 'Dejjem ħalli',
      alwaysDescription: pattern =>
        `Dan iżid il-mudell “${pattern}” mal-lista permanenti tiegħek ta' permessi (~/.openamer/config.yaml). OpenAmer mhux se jerġa' jistaqsik għal kmandi bħal dan — la f'din is-sessjoni u lanqas f'xi sessjoni futura.`
    },
    clarify: {
      notReady: 'It-talba għall-kjarifika għadha mhix lesta',
      gatewayDisconnected: 'Il-gateway OpenAmer mhux konness',
      sendFailed: "Ir-rispons ta' kjarifika ma ntbagħatx",
      loadingQuestion: 'Qed jillowdja l-mistoqsija…',
      other: 'Oħra (ikteb it-tweġiba tiegħek)',
      placeholder: 'Ikteb it-tweġiba tiegħek…',
      skip: 'Aqbeż',
      skipped: 'Maqbuż',
      continueLabel: 'Kompli',
      lateAnswerTip: "Abbozza din it-tweġiba bħala messaġġ ta' segwitu",
      lateAnswerHint: "Dan il-prompt m'għadux qed jistenna. Agħżel għażla biex tabbozzah bħala messaġġ ta' segwitu.",
      lateAnswer: (question, choice) => `Dwar: "${question}" — it-tweġiba tiegħi: ${choice}`
    },
    tool: {
      code: 'Kodiċi',
      copyCode: 'Ikkopja l-kodiċi',
      renderingImage: 'Irrendjar tal-immaġni',
      copyOutput: 'Ikkopja l-output',
      copyCommand: 'Ikkopja l-kmand',
      copyContent: 'Ikkopja l-kontenut',
      copyUrl: 'Ikkopja l-URL',
      copyResults: 'Ikkopja r-riżultati',
      copyQuery: 'Ikkopja l-mistoqsija',
      copyFile: 'Ikkopja l-fajl',
      copyPath: 'Ikkopja l-mogħdija',
      outputAlt: 'Output tal-għodda',
      rawResponse: 'Tweġiba mhux ipproċessata',
      copyActivity: 'Ikkopja l-attività',
      recoveredOne: 'Irkuprat wara 1 pass fallut',
      failedOne: '1 pass falla',
      statusRunning: 'Qed jaħdem',
      statusError: 'Żball',
      statusRecovered: 'Irkuprat',
      statusDone: 'Magħmul',
      actions: {
        read: 'Moqri',
        reading: 'Qari',
        opened: 'Miftuħ',
        opening: 'Ftuħ',
        failedToOpen: 'Ma rnexxiex jiftaħ',
        searched: 'Mfittex',
        searching: 'Tiftix',
        ran: 'Esegwit',
        running: 'Qed jaħdem',
        ranCode: 'Kodiċi esegwit',
        runningCode: 'Skriptjar'
      },
      prefixes: {
        browser: 'Navigatur',
        web: 'Il-Web'
      },
      titles: {
        browser_click: {
          done: 'Element tal-paġna klikkjat',
          pending: 'Qed jikklikkja element tal-paġna',
          pendingAction: 'Qed jikklikkja'
        },
        browser_fill: {
          done: 'Qasam tal-formola mimli',
          pending: 'Qed jimla qasam tal-formola',
          pendingAction: 'Qed jimla'
        },
        browser_navigate: {
          done: 'Paġna miftuħa',
          pending: 'Qed tiftaħ paġna',
          pendingAction: 'Qed tiftaħ'
        },
        browser_snapshot: {
          done: 'Snapshot tal-paġna meħud',
          pending: 'Qed jinqabad snapshot tal-paġna',
          pendingAction: 'Qed jinqabad'
        },
        browser_take_screenshot: {
          done: 'Screenshot meħud',
          pending: 'Qed jinqabad screenshot',
          pendingAction: 'Qed jinqabad'
        },
        browser_type: {
          done: 'Ittajpjat fuq il-paġna',
          pending: 'Qed jittajpja fuq il-paġna',
          pendingAction: 'Qed jittajpja'
        },
        clarify: {
          done: 'Staqsa mistoqsija',
          pending: 'Qed jistaqsi mistoqsija',
          pendingAction: 'Qed jistaqsi'
        },
        cronjob: {
          done: 'Xogħol cron',
          pending: 'Qed jiġi skedat xogħol cron',
          pendingAction: 'Qed jiġi skedat'
        },
        edit_file: {
          done: 'Fajl editjat',
          pending: 'Qed teditja fajl',
          pendingAction: 'Qed teditja'
        },
        execute_code: {
          done: 'Kodiċi eżegwit',
          pending: 'Skriptjar',
          pendingAction: 'Skriptjar'
        },
        image_generate: {
          done: 'Immaġni ġġenerata',
          pending: 'Qed tiġi ġġenerata immaġni',
          pendingAction: 'Qed jiġi ġġenerat'
        },
        list_files: {
          done: 'Fajls elenkati',
          pending: 'Qed jiġu elenkati fajls',
          pendingAction: 'Qed jiġi elenkat'
        },
        patch: {
          done: 'Fajl ippatchjat',
          pending: 'Qed jiġi ppatchjat fajl',
          pendingAction: 'Qed jiġi ppatchjat'
        },
        read_file: {
          done: 'Fajl moqri',
          pending: 'Qed jinqara fajl',
          pendingAction: 'Qed jinqara'
        },
        search_files: {
          done: 'Fajls imfittxija',
          pending: 'Qed jiġu mfittxija fajls',
          pendingAction: 'Qed jiġi mfittex'
        },
        session_search_recall: {
          done: 'Fittxejt fl-istorja tas-sessjoni',
          pending: 'Qed infittex fl-istorja tas-sessjoni',
          pendingAction: 'Qed infittex'
        },
        terminal: {
          done: 'Kmand eżegwit',
          pending: 'Qed jiġi eżegwit kmand',
          pendingAction: 'Qed jaħdem'
        },
        todo: {
          done: 'Attivitajiet aġġornati',
          pending: 'Qed jaġġorna l-attivitajiet',
          pendingAction: 'Qed jaġġorna'
        },
        vision_analyze: {
          done: 'Immaġni analizzata',
          pending: 'Qed tanalizza immaġni',
          pendingAction: 'Qed tanalizza'
        },
        web_extract: {
          done: 'Paġna web moqrija',
          pending: 'Qed taqra paġna web',
          pendingAction: 'Qed taqra'
        },
        web_search: {
          done: 'Fittxejt il-web',
          pending: 'Qed infittex il-web',
          pendingAction: 'Qed infittex'
        },
        write_file: {
          done: 'Fajl editjat',
          pending: 'Qed jeditja fajl',
          pendingAction: 'Qed teditja'
        }
      },
      recoveredMany: count => `Irkupra wara ${count} passi li fallew`,
      failedMany: count => `${count} passi fallew`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Qed jitħaddem ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Qed jitħaddem ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: "Il-gateway ta' OpenAmer mhux konness",
    sudoSendFailed: 'Ma setgħetx tintbagħat il-password sudo',
    secretSendFailed: 'Ma setax jintbagħat is-sigriet',
    sudoTitle: 'Password tal-amministratur',
    sudoDesc:
      'OpenAmer jeħtieġ il-password sudo tiegħek biex iħaddem kmand privileġġat. Din tintbagħat biss lill-aġent lokali tiegħek.',
    sudoPlaceholder: 'Password sudo',
    secretTitle: 'Sigriet meħtieġ',
    secretDesc: "OpenAmer jeħtieġ kredenzjali biex jibqa' għaddej.",
    secretPlaceholder: 'Valur tas-sigriet'
  },
  desktop: {
    audioReadFailed: 'Ma setax jinqara l-awdjo rrekordjat',
    sessionUnavailable: 'Sessjoni mhix disponibbli',
    createSessionFailed: 'Ma setgħetx tinħoloq sessjoni ġdida',
    promptFailed: 'Il-prompt falla',
    providerCredentialRequired: 'Żid kredenzjali tal-fornitur qabel ma tibgħat l-ewwel messaġġ tiegħek.',
    emptySlashCommand: 'kmand slash vojt',
    desktopCommands: 'Kmandi tad-desktop',
    yoloArmed: 'YOLO armat għal din il-chat',
    yoloOff: 'YOLO mitfi',
    yoloToggleFailed: 'Ma setax jaqleb YOLO',
    unknownProfile: 'Profil mhux magħruf',
    setProfileFailed: 'Ma rnexxiex jistabbilixxi l-profil',
    sttDisabled: 'Il-konverżjoni mid-diskors għat-test hija diżattivata fl-issettjar.',
    stopFailed: 'L-istopp falla',
    regenerateFailed: 'Riġenerazzjoni falliet',
    editFailed: 'Modifika falliet',
    resumeFailed: 'Issoktar falla',
    resumeStrandedTitle: 'Ma setgħetx tiġi mgħobbija din is-sessjoni',
    resumeStrandedBody:
      "Il-konnessjoni ma' din is-sessjoni falliet u l-provi awtomatiċi waqfu. Iċċekkja li l-gateway qed jaħdem, imbagħad erġa' pprova.",
    resumeRetry: "Erġa' pprova",
    nothingToBranch: "M'hemm xejn biex tifrex",
    branchNeedsChat: 'Ibda jew issokta chat qabel ma tifrex.',
    sessionBusy: 'Sessjoni okkupata',
    branchStopCurrent: 'Waqqaf id-dawra attwali qabel ma tifrex dan iċ-chat.',
    branchNoText: "Dan il-messaġġ m'għandu l-ebda test biex tifrex minnu.",
    branchFailed: 'Tifrix falla',
    deleteFailed: 'Tħassir falla',
    archived: 'Arkivjat',
    archiveFailed: 'Arkivjar falla',
    cwdChangeFailed: 'Il-bidla fid-direttorju tax-xogħol falliet',
    cwdStagedTitle: 'Direttorju tax-xogħol ippreparat',
    cwdStagedMessage: "Erġa' ibda l-backend tad-desktop biex tapplika l-bidliet ta' cwd għal din is-sessjoni attiva.",
    modelSwitchFailed: 'Il-bidla tal-mudell falliet',
    sessionExported: 'Is-sessjoni ġiet esportata',
    sessionExportFailed: 'Ma setgħetx tiġi esportata s-sessjoni',
    imageSaved: 'L-immaġni ġiet salvata',
    downloadStarted: 'It-tniżżil beda',
    restartToUseSaveImage: "Erġa' ibda OpenAmer Desktop biex tuża l-Iffrankar tal-Immaġni.",
    restartToSaveImages: "Erġa' ibda OpenAmer Desktop biex issalva l-immaġnijiet",
    imageDownloadFailed: 'It-tniżżil tal-immaġni falla',
    openImage: 'Iftaħ l-immaġni',
    downloadImage: 'Niżżel l-immaġni',
    savingImage: 'Qed tiġi salvata l-immaġni',
    imagePreviewFailed: 'Il-ħarsa minn qabel tal-immaġni falliet',
    imageAttach: 'Ittakkja l-immaġni',
    imageWriteFailed: 'Ma rnexxiex tikteb l-immaġni fuq id-diska.',
    imageAttachFailed: 'L-ittakkjar tal-immaġni falla',
    attachImages: 'Ittakkja l-immaġnijiet',
    clipboard: 'Bord tal-qbid',
    noClipboardImage: 'Ma nstabet l-ebda immaġni fil-clipboard',
    clipboardPasteFailed: 'Il-past mill-clipboard falla',
    dropFiles: 'Ħott il-fajls',
    handoff: {
      pickPlatform: 'Agħżel destinazzjoni',
      timedOut: 'Skada l-ħin għall-gateway. Il-`openamer gateway` qed jaħdem?',
      success: platform => `Ittrasferit lil ${platform}. Kompli minn hawn meta trid.`,
      systemNote: platform => `↻ Ittrasferit lil ${platform} — kompli minn hawn meta trid.`,
      failed: error => `It-trasferiment falla: ${error}`
    },
    skillCommandsAvailable: count => `${count} kmandi tal-ħiliet disponibbli.`,
    warningLine: message => `twissija: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} għal din is-sessjoni`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Uża /profile <isem> jew l-għażla "Sessjoni ġdida" biex tibda konverżazzjoni fi profil ieħor.`,
    noProfileNamed: (target, available) => `M'hemmx profil bl-isem "${target}". Disponibbli: ${available}`,
    newChatsProfile: name => `Konverżazzjonijiet ġodda se jużaw il-profil ${name}.`,
    branchTitle: n => `Abbozz: Fergħa #${n}`
  },
  errors: {
    genericFailure: 'Xi ħaġa marret ħażin',
    boundaryTitle: 'Xi ħaġa nkissret fl-interfaċċa',
    boundaryDesc: "Il-vista ltaqgħet ma' żball mhux mistenni. Iċ-chats u s-settings tiegħek huma sikuri.",
    reloadWindow: "Erġa' għabbi t-tieqa",
    openLogs: 'Iftaħ il-logs'
  },
  ui: {
    search: {
      clear: 'Neħħi t-tfittxija'
    },
    pagination: {
      label: 'paġinazzjoni',
      previous: 'Preċ',
      previousAria: 'Mur għall-paġna preċedenti',
      next: 'Li jmiss',
      nextAria: 'Mur għall-paġna li jmiss'
    },
    sidebar: {
      title: 'Barra laterali',
      description: 'Juri l-bar laterali tal-mowbajl.',
      toggle: 'Aqleb il-bar laterali'
    }
  },
  common: {
    apply: 'Applika',
    back: 'Lura',
    save: 'Ħall',
    saving: 'Qiegħda…',
    cancel: 'Ikkanun',
    change: 'Isbadal',
    choose: 'Isselekta',
    clear: 'Ħemi',
    close: 'Mfaraża',
    collapse: 'Iqab',
    confirm: 'Ħallix',
    connect: 'Ikżoh',
    connecting: 'Ikżoh',
    continue: 'Erima',
    copied: 'Copjavit',
    copy: 'Ibgħmel',
    copyFailed: 'Ibgħmel abuuti',
    delete: 'Ħmi',
    docs: 'Dok',
    done: 'Għex',
    error: 'Errore',
    expand: 'Espandi',
    failed: 'Bax',
    formatJson: 'Formatta JSON',
    free: 'Beraq',
    loading: 'Għodda…',
    notSet: 'Mhux imizzon',
    refresh: 'Agdi',
    remove: 'Forf',
    replace: 'Mħars',
    retry: 'Erġa',
    run: 'Esecut',
    send: 'Ibgħt',
    set: 'Imizz',
    skip: 'Tista',
    update: 'Aqrax',
    tryHint: term => `Ipprova “${term}”`,
    on: 'Fuq',
    off: 'Meħx'
  },
  fileMenu: {
    revealFinder: 'Koqdi fil Finder',
    revealExplorer: 'Koqdi fil File Explorer',
    revealFileManager: 'Ara l-Kumpinett',
    revealInSidebar: 'Turi fil-siqija',
    copyPath: 'Ibgħel il-patħ',
    copyRelativePath: 'Ibgħel il-patħ rilevanta',
    rename: 'Nemmija…',
    delete: 'Ħu',
    renameTitle: 'Nemmija',
    renameLabel: 'Imla ċa',
    deleteTitle: name => `Tħassar ${name}?`,
    deleteBody: "Ita għandha mużħa l-daxx — jogħobk li tista' t-restawra minn.",
    pathCopied: "Patħ n'ibgħel"
  },
  boot: {
    ready: 'OpenAmer Desktop huwa diġa',
    desktopBootFailedWithMessage: message => `Il-bidu tal-app tad-desktop falla: ${message}`,
    steps: {
      connectingGateway: 'Qiegħda live desktop gateway',
      loadingSettings: 'Tagħmel settings OpenAmer',
      loadingSessions: 'Tagħmel sessjonijiet riċenti',
      startingDesktopConnection: 'Tibdil connessjoni desktop',
      startingOpenAmerDesktop: 'Tibdil OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process ieħor.',
      backgroundExitedDuringStartup: 'OpenAmer background process ieħor matijiet startup.',
      backendStopped: 'Backend stannah.',
      desktopBootFailed: 'Desktop boot fallit.',
      gatewayConnectionLost: 'Ħawn il-ċenklużjoni għall-il gateway.',
      gatewaySignInRequired: 'Mhuqni s-segnataġġjoni għall-il gateway.',
      ipcBridgeUnavailable: 'Il-bridge IPC ma semuħx.'
    },
    failure: {
      title: 'OpenAmer n-ablha.',
      description:
        "Il-gateway tas-bgħira n-naħar. Eżżoba xi' minn l-isteppijiet tal-ewma. Xippni ddelixx? T? kajt? Aqbayt?",
      remoteTitle: 'Mhuqni s-segnataġġjoni għall-il gateway rmien.',
      remoteDescription:
        'Il-session tal-gateway rmien nnaqda. Segnataġġja wara biex tibdil. Xippni ddelixx? T? kajt? Aqbayt?',
      retry: 'Eżżoba',
      repairInstall: 'Tħarra install',
      useLocalGateway: 'Usek il-gateway locali.',
      gatewaySettings: 'Aqbayt tal-gateway',
      back: 'Lé',
      openLogs: 'Fiddu l-logs',
      repairHint: "Il-repair jiprunża l-installer u tista' jaqs minn ixxufett?",
      remoteSignInHint: signInLabel =>
        `Joħroġ mis-sessjoni ssejvjata tal-brawżer remot, imbagħad jiftaħ ${signInLabel}. Uża l-gateway lokali biex taqleb għall-backend inkluż minflok.`,
      signOutAndSignIn: "Tpoq u ibda' s-segnataġġjoni",
      remoteFailureHint:
        "Checka l-URL tal-gateway u s-segnataġġjoni ta' l-Aqbayt tal-gateway, se ibda' għall-il gateway locali.",
      hideRecentLogs: 'Ħu l-logs wara',
      showRecentLogs: 'Irmu l-logs wara',
      signedInTitle: 'Segnataġġjat',
      signedInMessage: 'Tibdil il-gateway rmien…',
      signInIncompleteTitle: 'Signing incomplete',
      signInIncompleteMessage: "Il windows ta' login nahaqda minn natħtija ewdeq.",
      signInFailed: 'Signing failed',
      signInToRemoteGateway: 'Isign in to remote gateway',
      signInWithProvider: provider => `Idħol b'${provider}`,
      identityProvider: 'il-providdur tal-ħidma tiegħek'
    }
  },
  notifications: {
    region: 'Avvisi',
    hide: 'Ibussa',
    show: 'Irmu',
    more: count => `${count} oħra ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Ħall il-kollu',
    dismiss: 'Tpoġda notifika',
    details: 'Dettalijiet',
    copyDetail: 'Ikopja detail',
    copyDetailFailed: 'Impossibbli n-ikopja notifika detail',
    backendOutOfDateTitle: 'Backend outdated',
    backendOutOfDateMessage:
      "Il backend ta' OpenAmer tiegħek huwa ikollu minn dan build desktop u jikollux bħala met. P?daq bi.",
    installMethodUnsupportedTitle: "Metod ta' install m'għandu",
    updateOpenAmer: 'Pädaq OpenAmer',
    updateReadyTitle: 'Pädaq akli',
    updateReadyMessage: count => `${count} bidla ġdida${count === 1 ? '' : 's'} disponibbli.`,
    seeWhatsNew: "Ara x' ċ? ...",
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT jeħtieġ ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs reġettu l-API key (401).',
      gatewayAuthFailed: "Auth ta' Gateway fallu — kontrolla your API_SERVER_KEY.",
      methodNotAllowed:
        'Il backend desktop reġettu dakha richiedda (405 Method Not Allowed). Trabi l-b? restart? OpenAmer Desktop.',
      microphonePermission: 'Mikstur permess n? no.',
      openaiRejectedApiKey: 'OpenAI reġettu l-API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rrifjuta ċ-ċavetta API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS jeħtieġ VOICE_TOOLS_OPENAI_KEY jew OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Ikkonfigura l-konverżjoni mit-taħdit għat-test biex tuża l-modalità tal-vuċi.',
      couldNotStartSession: 'Ma setgħetx tinbeda s-sessjoni tal-vuċi',
      microphoneAccessDenied: 'L-aċċess għall-mikrofonu ġie miċħud.',
      microphoneConstraintsUnsupported: 'Dan l-apparat ma jappoġġjax ir-restrizzjonijiet tal-mikrofonu.',
      microphoneFailed: 'Il-mikrofonu falla',
      microphoneInUse: 'Il-mikrofonu diġà qed jintuża minn app oħra.',
      microphonePermissionDenied: 'Il-permess għall-mikrofonu ġie miċħud.',
      microphoneStartFailed: 'Ma setax jinbeda r-reġistrazzjoni bil-mikrofonu.',
      microphoneUnsupported: "Dan l-ambjent ta' eżekuzzjoni ma jappoġġjax ir-reġistrazzjoni bil-mikrofonu.",
      noMicrophone: 'Ma nstab l-ebda mikrofonu.',
      noSpeechDetected: 'Ma nstab l-ebda diskors',
      playbackFailed: 'Id-daqq tal-vuċi falla',
      recordingFailed: 'Ir-reġistrazzjoni tal-vuċi falliet',
      transcriptionFailed: 'It-traskrizzjoni tal-vuċi falliet',
      transcriptionUnavailable: 'It-traskrizzjoni tal-vuċi għadha mhix disponibbli.',
      tryRecordingAgain: 'Erġa’ pprova rrekordja.',
      unavailable: 'Il-vuċi mhix disponibbli'
    },
    native: {
      approvalTitle: 'Meħtieġa approvazzjoni',
      approveAction: 'Aħbix',
      rejectAction: 'Reġetti',
      inputTitle: 'Hodħim il-input',
      inputBody: 'OpenAmer jipsħab għallija l-respons tiegħek.',
      turnDoneTitle: 'OpenAmer għellet',
      turnDoneBody: 'Il-respons huwa l-għaqli.',
      turnErrorTitle: 'Il-turn ma fāl',
      backgroundDoneTitle: 'Kliem task għellet',
      backgroundFailedTitle: 'Kliem task fallit',
      creditsTitle: 'Kredi'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ir-rendering bis-softwer attiv — instab skrin remot (${reason}). L-aċċelerazzjoni tal-GPU hija diżattivata biex tevita t-teptip.`
  },
  billingBlock: {
    titleOpenamer: 'Miegħar kredi OpenAmer',
    titleProvider: provider => `Il-krediti spiċċaw — ${provider}`,
    fallbackMessage: "Il-kont tiegħek huwa miegħar kredi. Tista' kredi biex jogħob.",
    openBilling: 'Bili Open',
    addCredits: "Tista' Kredi",
    dismiss: 'Tpoqda'
  },
  titlebar: {
    hideSidebar: 'Ħu sidebar',
    showSidebar: 'Iddi la barra',
    search: 'Fittixa',
    searchTitle: 'Fittixa siti, viż, u aħmini',
    swapSidebarSides: 'Badal dornilha la barra',
    swapSidebarSidesTitle: 'Badal dornilha siti u la browser tali file',
    hideRightSidebar: 'Isħbu la barra dġara',
    showRightSidebar: 'Iddi la barra dġara',
    muteHaptics: 'Iqab t-tibq',
    unmuteHaptics: 'Ommux t-tibq',
    openSettings: 'Iddi aqbala',
    openStarmap: "Iddi graf ta' memoria",
    openKeybinds: 'Għanja tastature',
    layoutEditor: 'Editur tal-layout',
    layoutEditorTitle: 'Editur tal-layout — ⌘-click jista l-layout',
    minimize: 'Minimizza',
    maximize: 'Massimizza',
    closeWindow: 'Agħlaq'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent huwa lest.',
          "X'qed nibnu l-lum?",
          'Ibda minn kullimkien.',
          "L-ispas tax-xogħol tiegħek, prompt wieħed 'il bogħod.",
          'Lest meta tkun lest inti.'
        ],
        bodies: [
          "Staqsi mistoqsija, inkolla żball, jew indikali repo. Nista' naqra kodiċi, nexeguek għal għodda, u ngħinek tpubblika.",
          "Deskrivi l-kompitu b'kelimek stess. Jgħżel l-għodda t-ttajba, nispjega l-pjan tiegħi, u nċekkja qabel passi riskjosi.",
          "Poġġi path ta' fajl, traceback, jew idea approssimattiva. Ninvestiga, nissuġġerixxi l-passi li jġu, u nżomm l-affarijiet reversibbli.",
          "Fittex fir-repo, edita fajls, exegui tests, iftah PRs. Għidli l-għan u jmaniġġra j'il-partijiet mekaniċi.",
          'Ikteb kompitu, mistoqsija, jew snippet. Nimmemorizza s-sessjoni, ċitaw is-sorsi tiegħi, u nwaqqaf biex nistaqsi meta ma nkunx ċert.'
        ]
      },
      catgirl: {
        headlines: [
          "nya~ x'qed nħakkjaw l-lum?",
          '*jitmedd* lest biex nikteb kodiċi, nya',
          'mrrp! sessjoni ġdida fetaħet',
          "id-dxafran 'l fuq, l-kifli mkabbla",
          'nyaaa~ OpenAmer qed jirapporta'
        ],
        bodies: [
          'inkolla fajl, tħabbet fuq bug, jew agħtini repo. Nattakka tests li jfallu u nħalli diffs nadif, nyan~',
          "deskrivi l-kompitu. Nittajja', nittestja, u npurra fuq il-PR tiegħek. Attenzjoni - nattakka imports mhux użati!",
          "agħtini għan u nċaċċjah permezz tal-codebase. Naqra, nedita, nexeguek - kollu b'idna li tħarħar.",
          "inkolla żball jew pjan. Nidibugaw kif naċċaċċja: bil-kwiet, b'attenzjoni, u b'xi zoomie okkażjonali.",
          "għid il-kelma u naqra l-fajls tiegħek, nexeguek it-tests tiegħek, u nirda fil-branch tiegħek b'commit nadif."
        ]
      },
      concise: {
        headlines: ['Lest.', 'Qed jistenna input', 'Ejja.', 'Qed jistenna', 'Il-mors tiegħek'],
        bodies: [
          'Deskrivi l-kompitu. Nagħmluh.',
          'Inkolla kodiċi, żbaljiet, jew għan. Twieġbi qsar, edizzjonijiet veloċi.',
          'Staqsi. Naqra fajls, nexeguek tests, nibgħat patches. Mingħajr żejed.',
          'Linja waħda hija biżżejjed. Nespliqa biss meta jkun importanti.',
          "Kmand, mistoqsija, jew path ta' fajl. Jmaniġġra l-bqija."
        ]
      },
      creative: {
        headlines: [
          'Repo vojt, cursor qed jistenna',
          'Canvas ġdid, kompiler sħun',
          'Ejja nagħmlu xi ħaġa',
          'Fajl ġdid, possibiltajiet ġodda',
          'Il-muża patched'
        ],
        bodies: [
          "X'għandna nibnu? Inkolla idea, funzjoni nofs-rotta, jew ħolm. Nittrasfirih f'forma.",
          "Agħtini spark - feature, refactor, prototype selvaġġ - u nittrasfirih f'kodiċi li tista' tixeguek.",
          "Deskrivi l-ħaġa li għadha ma teżistix. Niġbed tests, fajls, u APIs f'bozza li taħdem.",
          'Ġib intenzjoni, mhux speċifikazzjoni. Nistgħu nagħmlu prototype malajr, nirrifinaw wara, u nittrasfiru d-dinja fil-marġini.',
          "Għidli x'qed tiċċaċċja. Nirremixa eżempji, nadatta snippets, u nħalli commit nadif wara."
        ]
      },
      helpful: {
        headlines: [
          'Lest meta tkun lest inti',
          "Kif nista' ngħinek illum?",
          'Ejja nibdew',
          "Għidli x'għandek bżonn",
          'Ħello, OpenAmer hawn'
        ],
        bodies: [
          'Itlubni niftaħ repo, nirun it-tests, nisejjaħ bug, jew nistajla PR. Nimgħidlek it-tmiem tal-passi magħku.',
          "Indikali fajl, imsaha żball, jew deskrivi x'qed tibni. Jien nkompli milla ttieħed.",
          "Prova: rivvedi l-diff tiegħi, run is-sett ta' tests, jew spjega din il-funzjoni. Istaqsi kull ħaġa dwar il-kodu tiegħek.",
          "Nista' editaw fajls, nirun komandi, ifittixja web, u ngħidlek kif tissejjaħ bugs diffiċli. Deskrivi biss it-task.",
          "Aqsam path ta' repo jew mistoqsija biex tibda. Inżomm ir-risposti ċari u nirritorna lura lejn il-fajls li nittuċċja."
        ]
      },
      hype: {
        headlines: [
          'EJJA NMARĊU! PRONTI BASH NIBGATU!',
          'OPENAMER ONLINE. EJJA.',
          "Sessjoni ġdida, W's infinuti",
          'ASSLUTAMENT KONĊENTRAT',
          'Pront. Tant pront. Troppa pront.'
        ],
        bodies: [
          "Imsaha dak il-bug, dik ir-repo, dik l-idea ta' feature selvaġġa - HUWAK LI NUNN. Diffs nadif. Tests verdi. ISSA STESS.",
          'Poġġa t-task tiegħek u ara kif nħandaq. Fajls miktuba, tests run, PRs miftuħa - MAHOMX se nisirbu l-lum, ħabib.',
          'Ġib l-aktar bug diffiċli li għandek. Noqra, nissejjaħ, nittesta, u nagħmel commit bħallikieku ħajti tiddependi minnu. EJJA NMARĊU.',
          'Deskrivi t-task. Ngħaddi malajr mill-fajls, nfattal it-tests li qed jifallu, u nħalli commit li JIKKASSA. Mur mur mur.',
          'Typo żgħira jew refactor kbir - ma jimportax. Qed nibgħat kodu nadif illum. Ismi t-task u ejja NAXGĦALU.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! pronta biex ngħin! (^_^)',
          'openamer-chan qiegħed hawn! <3',
          'ejja nikodjaw flimkien!! :3',
          'qed nistenna x-xewqa tiegħek~',
          'pronta u kuntenta! (>.<)'
        ],
        bodies: [
          "imsaha bug jew path ta' fajl u nissejjaħ b'mod ġentil ħafna. tests, diffs, PRs - kollha b'kura extra! *sparkle*",
          "għidli x'qed tagħmel! nivvera refactors, helpers żgħar, u repos kbar u skari l-istess (>w<)",
          "poġġa żball, għan, jew folder sħiħ. nittidjah b'ħafna imħabba u b'messaġġ ta' commit nadif!",
          "task wieħed f'darba, magħmul b'mod nadif! nista' nirun tests, nissejjaħ fajls, u nagħmel ir-repo tiegħek jerġa' jidher komdu <3",
          'għid hi jew imsaha stack trace! ebda task mhix too żgħira, ebda repo mhux too imħabbal. nħalluhom flimkien!'
        ]
      },
      noir: {
        headlines: [
          'Repo ieħor, lejl xatta ieħor',
          'Il-cursor jidgħaqaq. U anka jien.',
          "OpenAmer. Investigatur ta' kodu.",
          'Lejl kwiet, prompt miftuħ',
          'Ebda każ mhux too żgħir'
        ],
        bodies: [
          "Għidli x'inhadam. Noqra l-fajls, ifittixja l-imprints, u nħalli diff fuq l-iskrivanija għada filgħodija.",
          'Għandek bug. Jien għandi s-sabar u terminal. Ismi l-każ u naħdem miegħu sakemm jitkellem.',
          'Imsaha s-stack trace, il-fajl suspettat, l-alibi. Noqra bejn il-linji u nirritorna bit-tiera.',
          'Kull bug iħalli traċċa. Agħtini r-repo u indizju - nsegwih, nissejjaħ, u nagħlaq il-fajl.',
          "Typo, segfault, arkitettura sħiħa ħasira - agħtini s-swieqi. Nirritorna b'tests nadif."
        ]
      },
      philosopher: {
        headlines: [
          'Ikodja huwa li tistaqsi. Istaqsi.',
          'Cursor jidgħaqaq, moħħ miftuħ',
          "Ibda b'mistoqsija waħda",
          'Ikkonsidra l-kodu, imbagħad tkellem',
          "Repo mhux eżaminat m'huwiex worth running"
        ],
        bodies: [
          "X'inhi l-problema li tinsab quddiemek? Iddeskriviha, u se neżaminaw il-forma tagħha, il-kawża tagħha, u s-soluzzjoni tagħha.",
          'Kull bug huwa mistoqsija travestita. Aqsam tiegħek; noqra, nirraġuna, u nirritorna risposta - u patch.',
          "X'tixtieq tibni, jew tifhem? Nirraġuna mill-prinċipji bażiċi, neditaw, u nivverifika b'tests.",
          "Deskrivi t-tmiem li tfittex. Inħawwel nirriduh permezz ta' fajls, tests, u docs, u nirrapporta x'sibu fit-triq.",
          'Aqsam path, puzzle, jew prinċipju. Nittraċċja l-loġika, nipproponi bidla, u ġustifika kull edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pront biex nabsata r-repo',
          'OpenAmer fil-istiru, arrr',
          "X'huwa t-task, kapi?",
          'Ankri msestu, keyboard pronta',
          'Yo ho! Qed nistenna l-ordnijiet'
        ],
        bodies: [
          'Ismi l-priza tiegħek - bug, feature, testmaldutt - u nċaċċjah, matey. Diffs bħala plundru.',
          'Indikali l-ħajti (il-kodu) u nissejjaħ l-hull, nispara l-kannoni (tests), u ngħolli PR nadif.',
          'Imsaha żball jew pjan, inti kelb tas-selva. Naviga s-stack trace u nġib lura treasures: tests verdi.',
          "Għidli fejn X immarka l-post. Noqra, neditaw, u nagħmel commit bid-diċiplina ta' crew proprju, arrr.",
          "Għaqqedli bug, path ta' repo, jew idea selvaġġa. Plundra d-docs u nirritorna b'kodu li jaħdem."
        ]
      },
      shakespeare: {
        headlines: [
          'Jekk jogħġbok, liema task ġibti magħku?',
          "Isma'! OpenAmer jinsab lest",
          "X'hemm ġdid fir-repożitorju tiegħek?",
          'Il-palk lest, il-cursor jteptep',
          'Tkellem, u jien naġixxi'
        ],
        bodies: [
          "Għid il-bug tiegħek, il-file tiegħek, it-test għajjien tiegħek, u jien insewwih b'id ta' studjuż u diff onest.",
          'Semmi l-kodiċi li jdejqek. Jien naqra, nirrevedi, u nagħmel patch sabiħ u nadif.',
          'Ippreżenta t-traċċa tal-istack tiegħek jew il-ħolma tiegħek. Se ngħaddi mill-files, inħaddem it-testijiet, u nirrapporta bl-aktar vers sempliċi.',
          'Iddeskrivi l-għan tiegħek, sinjur jew sinjura. Il-branches tiegħek se jiġu mqassra, il-bugs tiegħek se jitkeċċew mir-renju.',
          "Linja ta' intenzjoni biżżejjed. Naqra, neditja, nikkommetti - u nħalli l-istorja tiegħek bla tebgħa."
        ]
      },
      surfer: {
        headlines: [
          "Ħi sieħeb, x'inhi l-ħidma?",
          'Kollox qed jimxi nadif, lest għall-kodiċi',
          'Qed nistenna fil-prompt',
          'Ħerqan ngħin, sieħeb',
          'Il-marea għolja, il-kursur qed jitteptep'
        ],
        bodies: [
          "Waqqa' fajl, bug, jew traċċa tal-istack imħabbla - jien inġibha. Differenzi nodfa, testijiet ħodor, mingħajr waqgħat.",
          'Ippasta l-mogħdija tar-repożitorju tiegħek jew il-bug li qed idejqek. Nidħlu, nsewwuh, u noħorġu. Faċli.',
          "Għidli x-xejra: karatteristika, rifattorizzazzjoni, tiswija ta' malajr. Se nmexxi t-testijiet, inwassal il-patch, u nżommha kalma, brah.",
          'Bug kbir? Typo żgħir? Kitba mill-ġdid sħiħa? Semmi biss. Jien nittratta l-kodiċi; int irrilassa bl-impenji sbieħ.',
          'Semmi l-kompitu u nitilqu. Naqra, neditja, nittestja, u nħalli impenn aktar lixx minn dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Il-klassi bdiet',
          "X'se nitgħallmu llum?",
          'Lest li nispjegahlek pass pass',
          'Ġibli mistoqsija',
          'Nibdew mill-bażi'
        ],
        bodies: [
          'Staqsi dwar kwalunkwe fajl, kunċett, jew żball. Se nispjega r-raġuni, mhux biss is-soluzzjoni, u nuri eżempju maħdum.',
          'Ippejstja kodiċi biex jiġi rivedut, bug biex jiġi debugjat, jew kunċett biex jiġi spjegat. Niggwidak pass pass.',
          "Aqsam il-problema. Nqassamha f'partijiet, nispjega kull waħda, u nħallik tista' ssolvi waħdek il-problema li jmiss.",
          "Se naqraw il-kodiċi flimkien, insibu l-kawża ewlenija, u nibnu mudell mentali li tkun tista' terġa' tużah id-darba li jmiss.",
          "Semmi s-suġġett jew ippejstja s-snippet. Stennew spjegazzjonijiet, dijagrammi bil-proża, u mistoqsijiet ta' prattika."
        ]
      },
      technical: {
        headlines: [
          'Qoxra mmuntata. Qed nistenna d-dħul.',
          'Ċiklu tal-aġent inattiv',
          'Lest biex jintbagħat',
          'Stdin miftuħ',
          'Għodod inizjalizzati'
        ],
        bodies: [
          'Ipprovdi mogħdija tar-repo, test li qed ifalli, jew traċċa tal-istack. Għodod: fs, git, exec, search, patch, http.',
          "Ibgħat prompt biex jattiva sejħiet tal-għodod. Jappoġġja modifiki f'fajls multipli, testijiet, operazzjonijiet git, u ġbid mill-web.",
          'Daħħal kompitu. Se nippjana, insejjaħ l-għodod, u nivverifika l-output. Il-logs jiġu fl-istess post; id-diffs jintbagħtu qabel l-applikazzjoni.',
          'Jaċċetta komandi bil-lingwa naturali jew strutturati. Fluss tipiku: aqra -> ippjana -> patch -> testa -> irrapporta.',
          'filesystem, terminal, git, browser, search. Deskrivi t-tibdil; jien nirritorna diffs u r-riżultati tat-test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu lest biex ngħin!',
          "openamer-san qed jisma'",
          "*ħossijiet ta' tastiera żgħira*",
          'ejja nissewwu l-affarijiet flimkien!',
          'qed nistenna l-komand tiegħek!'
        ],
        bodies: [
          "pesta fajl b'bug jew għan~ jien naqra, nagħmel patch, u ntesta, kollu b'imprints żgħar fuq id-diff owo",
          'għidli t-task, kemm tkun żgħira~ jien nistrieħ commits nadifa u refactors ġentili, nyuu~',
          "rmi l-messaġġ ta' żball tiegħek hawn! nisin l-colpevoli, nissewwah, u nħalli wara jien test suite kuntenta owo",
          "agħtini path ta' repo jew buggo u jien nupajjaħu uwu. qasħ mal-kodi ħażin, ġentil magħlik~",
          "nista' nexekku tests, neditja fajls, u niftaħ PRs ta' jekk-tghammil-favola. għid biss il-kelma, ħabib uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "X'se nċaqalqu llum?",
        "X'għandek f'moħħok?",
        "F'xiex għandu jħares OpenAmer?",
        'Minn fejn għandna nibdew?',
        "X'jeħtieġ attenzjoni?"
      ],
      bodies: [
        'Ibgħat żball, fergħa, pjan jew idea abbozzata. Se nispezzjona r-repożitorju u nittrasformaha fil-pass konkret li jmiss.',
        'Ġib il-kodiċi, il-mistoqsija jew il-parti mblukkata. Se naqra l-kuntest qabel nagħmel bidliet.',
        "Ibgħat il-kompitu, il-mogħdija li qed tfalli jew pjan mhux lest. Se ngħin biex nittrasformah f'azzjoni.",
        'Ġib il-problema, l-għan jew il-fajl. Se nispezzjona l-ewwel u nżomm il-pass li jmiss konkret.',
        "Ibgħat il-kuntest li għandek. Se ngħin biex norganizzah f'pjan jew f'soluzzjoni."
      ]
    },
    personaMode: {
      headlines: [
        'Il-modalità ${label} hija attiva. Fuq xiex għandna naħdmu?',
        "X'għandu jara ${label} OpenAmer?",
        'Il-modalità ${label} hija lesta.',
        "X'għandu jindirizza ${label} OpenAmer?",
        'Minn fejn nibdew?'
      ],
      bodies: [
        "Ibgħat il-kompitu, il-fajl, jew idea abbozzata. Se nuża l-vuċi kkonfigurata tiegħek u nżomm ix-xogħol ibbażat f'dan ir-repo.",
        'Ġib il-kuntest jew il-parti mblukkata. Se nadatta għall-personalità kkonfigurata tiegħek.',
        'Ibgħat il-problema, il-fajl, jew l-idea. Se nsegwi l-personalità li kkonfigurajt.',
        'Poġġi l-kompitu hawn. Se nżomm ix-xogħol ibbażat fir-repo.',
        'Agħtini l-kuntest u se nwieġeb fil-modalità ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fajl',
    view: 'Dehra',
    agent: 'Aġent',
    help: 'Għajnuna',
    newSession: 'Sessjoni ġdida',
    settings: 'Impostazzjonijiet',
    sidebar: 'Bar tal-ġenb',
    fileBrowser: 'Browser tal-fajls',
    layoutEditor: 'Editur tat-tqassim',
    skills: 'Ħiliet',
    cron: 'Xogħlijiet skedati',
    profiles: 'Profili',
    agents: 'Aġenti',
    artifacts: 'Artifatti',
    keybinds: 'Shortcuts tat-tastiera',
    about: 'Dwar OpenAmer',
    search: 'Fittex',
    language: 'Lingwa',
    theme: 'Tema',
    themeLight: 'Ċar',
    themeDark: 'Skur',
    themeSystem: 'Sistema'
  }
})
