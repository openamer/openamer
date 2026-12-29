import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// gv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const gv = defineLocale({
  common: {
    apply: 'Cur ayn',
    back: 'Er ash',
    save: 'Sauail',
    saving: 'Sauail…',
    cancel: 'Cur ass',
    change: 'Caghlaa',
    choose: 'Reih',
    clear: 'Glen',
    close: 'Doon',
    collapse: 'Tuittym',
    confirm: 'Shickyree',
    connect: 'Kiangley',
    connecting: 'Kiangley…',
    continue: 'Goll er',
    copied: 'Coipit',
    copy: 'Coip',
    copyFailed: 'Coip er ny hirr',
    delete: 'Dolley',
    docs: 'Docyn',
    done: 'Jeant',
    error: 'Marran',
    expand: 'Sheeyney',
    failed: 'Er ny hirr',
    formatJson: 'Cummey JSON',
    free: 'Seyr',
    loading: 'Lughtaghey…',
    notSet: 'Gyn currit',
    refresh: 'Aa-lughtaghey',
    remove: 'Scughey',
    replace: 'Cur ayns ynnyd',
    retry: 'Aa-phroo',
    run: 'Roie',
    send: 'Cur',
    set: 'Cur',
    skip: 'Lhig shaghey',
    update: 'Aa-chur',
    on: 'Er',
    off: 'Ass',
    tryHint: term => `Gie ' ${term} '`
  },
  fileMenu: {
    revealFinder: 'Taishbyney ayns Finder',
    revealExplorer: 'Taishbyney ayns File Explorer',
    revealFileManager: 'PWD yn folders',
    revealInSidebar: 'Taispeáin ayn choille fillowr',
    copyPath: 'Coppy an cosh',
    copyRelativePath: 'Coppy an cosh co-relative',
    rename: 'Ath-ainmigh…',
    delete: 'Scrios',
    renameTitle: 'Ath-ainmigh',
    renameLabel: 'Ainm nua',
    deleteBody: "Moovey dhonn y Trash — asnagh lhiat l'eie ayn laaht.",
    pathCopied: 'Cosh coppied',
    deleteTitle: name => `Cur ${name} er y lhiat?`
  },
  keybinds: {
    actions: {
      'view.showTerminal': 'Toggyl y terminal',
      'view.newTerminal': 'Terminal noa',
      'view.nextTerminal': 'Terminal nah',
      'view.prevTerminal': 'Terminal roie',
      'view.closeTerminal': 'Dooney terminal',
      'view.terminalSelection': 'Cur teiy y terminal gys y composer',
      'view.closeTab': 'Dooney tab',
      'view.reopenTab': 'Aaroshley tab doont',
      'view.flipPanes': 'Maylartey çheuyn y sidebar',
      'appearance.toggleMode': 'Toggyl sollys / dorraghey',
      'profile.default': 'Caghlaa gys profyl reagh',
      'profile.switch.1': 'Caghlaa gys profyl 1',
      'profile.switch.2': 'Caghlaa gys profyl 2',
      'profile.switch.3': 'Caghlaa gys profyl 3',
      'profile.switch.4': 'Caghlaa gys profyl 4',
      'profile.switch.5': 'Caghlaa gys profyl 5',
      'profile.switch.6': 'Caghlaa gys profyl 6',
      'profile.switch.7': 'Caghlaa gys profyl 7',
      'profile.switch.8': 'Caghlaa gys profyl 8',
      'profile.switch.9': 'Caghlaa gys profyl 9',
      'profile.switch.10': 'Caghlaa gys profyl 10',
      'profile.switch.11': 'Caghlaa gys profyl 11',
      'profile.switch.12': 'Caghlaa gys profyl 12',
      'profile.switch.13': 'Caghlaa gys profyl 13',
      'profile.switch.14': 'Caghlaa gys profyl 14',
      'profile.switch.15': 'Caghlaa gys profyl 15',
      'profile.switch.16': 'Caghlaa gys profyl 16',
      'profile.switch.17': 'Caghlaa gys profyl 17',
      'profile.switch.18': 'Caghlaa gys profyl 18',
      'profile.next': 'Profyl nah',
      'profile.prev': 'Profyl roie',
      'profile.toggleAll': 'Toggyl reayrt ooilley ny profyllyn',
      'profile.create': 'Croo profyl',
      'composer.send': 'Cur çhaghteraght',
      'composer.newline': 'Cur stiagh linney noa',
      'composer.steer': 'Stiurey y turn roie',
      'composer.queue': "Cur çhaghteraght 'sy queue",
      'composer.sendQueued': "Cur y turn nah 'sy queue",
      'composer.mention': 'Cur my ner coadanyn, fillaghyn, URLs',
      'composer.slash': 'Palette oardagh slash',
      'view.toggleReview': 'Llanu syl lee y prieun reviadh',
      'view.showFiles': "Sho'n y brosnaidh fhearneamh",
      'composer.history': 'Cykl popovr / istor',
      'composer.cancel': 'Cloi popovr · cenn run',
      'session.newWindow': 'nye bailt',
      'session.next': 'noh sesshon',
      'session.prev': 'nohe sesshon',
      'session.slot.1': 'Seannno sesshon 1',
      'session.slot.2': 'Seannno sesshon 2',
      'session.slot.3': 'Seannno sesshon 3',
      'session.slot.4': 'Seannno sesshon 4',
      'session.slot.5': 'Seannno sesshon 5',
      'session.slot.6': 'Seannno sesshon 6',
      'session.slot.7': 'Seannno sesshon 7',
      'session.slot.8': 'Seannno sesshon 8',
      'session.slot.9': 'Seannno sesshon 9',
      'session.focusSearch': 'Soosh sesshon',
      'session.togglePin': 'Pin / unpin noh sesshon',
      'workspace.newWorktree': 'nye worktree',
      'composer.focus': 'Focussh composer',
      'composer.modelPicker': 'Llan model piker',
      'composer.voice': 'Saibh / stopp ah voice talk',
      'view.toggleSidebar': 'Taill sesshon sidebar',
      'view.toggleRightSidebar': 'Taill file browser',
      'keybinds.openPanel': 'Fosgail aithriseathair méarchláir',
      'nav.commandPalette': 'Fosgail clàr stiúrth',
      'nav.commandCenter': 'Fosgail ionad stiúrth',
      'nav.settings': 'Fosgail socraí',
      'nav.profiles': 'Fosgail làthairí',
      'nav.skills': 'Fosgail scileanna',
      'nav.messaging': 'Fosgail teagmhlaí',
      'nav.artifacts': 'Fosgail àrtaí',
      'nav.cron': 'Fosgail obair sceidealaithe',
      'nav.agents': 'Fosgail gnìomhaire',
      'session.new': 'Làthair ùr',
      'session.newTab': 'Tabh làthair ùr',
      'composer.help': 'Cabhrach luath'
    },
    title: 'Keyboard shortcuts.',
    rebind: 'Rebind.',
    reset: 'Reset to default.',
    resetAll: 'Reset all.',
    search: 'Aithriseathair cuardaigh…',
    pressKey: 'Brúigh eochair…',
    set: 'socraigh',
    categories: {
      composer: 'Cróinéir',
      profiles: 'Pàrlamaidí',
      session: 'Làthair',
      navigation: 'Stiúradh',
      view: 'Fóillse'
    },
    subtitle: open => `Click shortcut dy chooill eh · ${open} curryd y phanell shoh`,
    conflictWith: label => `Curryd oc ${label}`
  },
  settings: {
    mcp: {
      reloadFailed: 'Aalughtey MCP er failleil',
      savedTitle: 'Server MCP er sauail',
      newServer: 'Server noa',
      reload: 'Aalught MCP',
      reloading: 'Aalughtey...',
      emptyTitle: 'Gyn serveryn MCP',
      emptyDesc: 'Cur server stdio ny HTTP rish dy hoilshaghey greieyn MCP.',
      disabled: 'jymmit',
      editServer: 'Reaghey server',
      name: 'Ennym',
      serverJson: 'JSON server',
      remove: 'Scryss',
      saveServer: 'Sauail server',
      test: 'Prowal kiangley',
      testing: 'Prowal...',
      testFailed: 'Kiangley er failleil',
      tabServers: 'Serveryn',
      catalogLoading: 'Lughtey catalog MCP...',
      catalogLoadFailed: 'Hie er failleil lughtey catalog MCP',
      catalogEmpty: 'Cha nel coontyssyn catalog ry-gheddyn.',
      catalogInstalled: 'Currit stiagh',
      catalogEnabled: 'Currit er',
      catalogNeedsInstall: 'Femeys troggal',
      catalogInstall: 'Cur stiagh',
      catalogInstalling: 'Cur stiagh...',
      catalogEnvRequired: 'Lhieen ny leaghyn feme roish cur stiagh.',
      statusConnecting: 'Kiangley...',
      statusNeedsAuth: 'Femeys prowallys',
      statusError: 'Marran',
      statusOff: 'Ass',
      allServers: 'Dy chooilley server',
      authenticatedTitle: 'Prowit',
      waitingForBrowser: 'Fuirriagh er y browzer…',
      authenticate: 'Prowal',
      unsavedConnect: 'Neu-hassit — sauail mcp.json dy chiangley.',
      noOutput: 'Cha nel magh foast.',
      loading: 'Laaey MCP servers...',
      failedLoad: 'Chapló config MCP a laaey',
      nameRequiredTitle: 'Foil ainm',
      nameRequiredMessage: "Give config key da'n MCP server so.",
      objectRequired: 'Foil config y server a ve object JSON',
      invalidJson: 'JSON MCP difoil',
      saveFailed: 'Chapló an shohay',
      removeFailed: 'Chapló an debil',
      gatewayUnavailableMessage: 'Ath cheangal y gateway aigheans laaey MCP ele.',
      reloadedTitle: 'MCP tools laaey a nooshtey',
      reloadedMessage: 'schemas nwe tools applies to turns nwe.',
      gatewayUnavailableTitle: 'Gateway nyndee',
      savedMessage: name => `Ta ${name} goll er cur ayns bree lurg aa-lughtal MCP.`,
      testOk: count => `Kiangltit — ${count} greie ${count === 1 ? '' : 's'} ry-ry`,
      enableServer: name => `Cur er ${name}`,
      disableServer: name => `Cur ${name} ass`,
      serverEnabled: name => `Ta ${name} er — t'eh bentyn rish sheshoonyn noa.`,
      serverDisabled: name => `Ta ${name} ass — t'eh bentyn rish sheshoonyn noa.`,
      toggleFailed: name => `Failed dy toggle ${name}`,
      tabCatalog: 'Rolley',
      catalogInstallStarted: name => `Installing ${name}... curryd dy sesshoonyin noo.`,
      catalogInstallFailed: name => `Faille curragh ${name}`,
      catalogEnvPrompt: name => `Ta feme ec ${name} er fys enney`,
      capabilitySummary: (tools, prompts, resources) =>
        `Ta ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} er`,
      authenticatedMessage: (server, count) => `${server}: ${count} greieyn`,
      enableTool: tool => `Cur er ${tool}`,
      disableTool: tool => `Cur ${tool} ass`
    },
    model: {
      loading: 'Lughtey cummey model...',
      appliesDesc: "Ta bentyn rish seshoonyn noa. Jean ymmyd jeh'n teiyder model 'sy chummeyder dy hyndaa yn chat bio.",
      provider: 'Furnishagh',
      defaultsLabel: 'Reite',
      reasoningOff: 'Mute',
      defaultsFailed: 'Chapló reite model a shohay',
      auxiliaryTitle: 'Models auxiliary',
      resetAllToMain: 'Ath shohay oo goll dy model príomh',
      auxiliaryDesc: 'Helper tasks c，纯 main model by default. Give model a task er dy golladh override.',
      model: 'Sampleyr',
      applying: 'Curragh...',
      reasoning: 'Resoan',
      setToMain: 'Curragh dy phrist',
      change: 'Caghlaa',
      autoUseMain: 'auto · ymmyd y moodal ard',
      providerDefault: '(roghit ec y phourveeyder)',
      fallbackAdd: 'Curragh fallback',
      fallbackEmpty: "Cha nel modelyn fallback — ta'n model default currt my cha nel eh faille.",
      notInCatalog:
        'cha nel eh ayns rolley sampleyryn y phourveeyder shoh — foddee gerrymyn ymmyd y yannoo jeh sampleyr sauçhey.',
      tasks: {
        vision: {
          label: 'Shilley',
          hint: 'Scrutaght jallooyn'
        },
        web_extract: {
          label: 'Goaill magh ass y eddyr-voggyl',
          hint: "Giarey skeeal jeh'n duillag"
        },
        compression: {
          label: 'Çhionnaghey',
          hint: 'Çhionnaghey co-heks'
        },
        skills_hub: {
          label: 'Laare sleightyn',
          hint: 'Shirrey sleightyn'
        },
        approval: {
          label: 'Coardail',
          hint: 'Coardail hene-obbragh creeney'
        },
        mcp: {
          label: 'MCP',
          hint: 'Stiurey greieyn MCP'
        },
        title_generation: {
          label: 'Gientyn ard-enmyn',
          hint: 'Enmyn sheshonyn'
        },
        curator: {
          label: 'Coadeyder',
          hint: 'Scrutaght ymmyd schleioilys'
        }
      },
      moaDesc:
        "Cumraich pràsait ainmichte a fhoilshey as modellan fo sholutha Mixture of Agents. Ta'n aggregador yn modell gniomhach - eh goll troi gach lamh de'n lopp toul, agus ta'n chosht reir yn còrdarey da sholutha.",
      staleAux: (count, names, provider) =>
        `Ta ${count} obby choonee${count === 1 ? '' : 's'} (${names}) foast roie er ${provider}, cha nee er dty phrìomh vodel.`,
      otherProviders: 'soluthan eile',
      setDefault: 'Cuir mar dhéann',
      addPreset: 'Cuir pràsait ann',
      addReference: 'Cuir modell tairis ann',
      aggregator: 'Aggregador'
    },
    plugins: {
      empty: 'Nagh plugins yn-drooghey gys yn-droogheyd yet.',
      kinds: {
        disk: 'yn disk',
        bundled: 'Buniedh',
        runtime: 'Runna'
      },
      enable: 'Fheer',
      disable: 'Fahra',
      failed: 'Faibh',
      title: 'Plaquey burev',
      blurb:
        'Eisiadtoy UI a choh as y clap — co-bundled gith y build, ny brooit as e foll y duilley plaquey-burev (aghtoo ny dui a scroueh OpenAmer). Cur aaig an plaquey as y laak eh troosh, as mair eh ye twoaiey.',
      openFolder: 'Plaquey bane',
      rescan: 'Scan a-rith',
      reveal: 'Taisceann am broinnel f files',
      count: n => `${n} er ny choyrt stiagh`,
      manage: 'Manage plugins agent'
    },
    notifications: {
      intro:
        'Notifications yn-drooghey gys yn-drooghey, gys yn-app toasts. Gys yn-drooghey gys yn-drooghey gys yn-drooghey gys yn-drooghey.',
      enableAll: 'Gorymmee notifications',
      enableAllDesc: 'Switch mireel. Gorymmee yeh taillit to turn off all notifications.',
      focusedHint: 'Alerts completion only fire while OpenAmer is in background.',
      kinds: {
        approval: {
          description: 'Command a wansaid dy gorymmee yeh taillit yeh taillit.',
          label: 'Dyachannee'
        },
        input: {
          description: 'OpenAmer a wansaid yeh question yeh password yeh secret.',
          label: 'Inpt neee'
        },
        turnDone: {
          description: 'Turn a finnyshtey gys OpenAmer gys yn-drooghey.',
          label: 'Responee'
        },
        turnError: {
          description: 'Turn a endyd gys yn-erro.',
          label: 'Fheer faibh'
        },
        backgroundDone: {
          label: 'Task background a finnyshtey.',
          description: 'Command terminal a finnyshtey.'
        },
        credits: {
          description: 'Access credit a pausyt yeh reestyt.',
          label: 'Taaremyg creditee'
        }
      },
      testTitle: 'OpenAmer',
      testBody: 'Notifications a wansaid.',
      testSent: 'Test a send. Gys yn-drooghey gys yn-drooghey gys yn-drooghey gys yn-drooghey.',
      testUnsupported: 'System yeh nynys yeh gorymmee gys yn-drooghey.',
      completionSoundDesc: 'Plays when agent turn finishes. Pick preset and preview here.',
      title: 'Haints',
      test: 'Send test haints',
      completionSoundTitle: 'Compleiton sound',
      completionSoundPreview: 'Preewee'
    },
    appearance: {
      pet: {
        renameTitle: 'Ath-ainn y peet',
        renamePlaceholder: "Taa' dt'ait y peet",
        renameSave: 'Coinnigh',
        noneAvailable: "Cha'n eil peet ar bith da gheur hynaa a nis.",
        turnOnFailed: "Ny'ur hynaa an peet.",
        turnOffFailed: "Ny'ur shoh an peet.",
        title: 'Peet',
        intro:
          'Adopt mascot beo o petdex a flloasayr er app agus freaghaigh ayns shenaghyn OpenAmer — tro mar yn coinnit, goll buaick, as goll smoo.',
        restartHint:
          'Teemmey daa picinne esh — goll an app roaish daa goll roie. Serreh as ath-ussaich OpenAmer, thoisea as a rogh.',
        off: 'Muir',
        scaleTitle: 'Meeign',
        scaleDesc: 'Cuir meegin ar an mascot floaigh. Ta shen apllyet dy chooille erya laa.',
        roamTitle: 'Rois',
        roamDesc: 'Lagh leat an peet roam ayns an uisyn yn aon-heet yn idle.',
        chooseTitle: 'Piorraich peet',
        chooseDesc: "Ta picking un staoilal eh (mar yth needed) as b'aa active.",
        searchPlaceholder: 'Rioradh peet…',
        unreachable: 'Cha vaigh etal ra petdex gallery. Chek traa as kys connetion as ath-ussaich an leayl.',
        installedTag: 'staoilailt',
        generatedTag: 'Generraad',
        deleteBody: "Ta shen scuuir an peet go buaiconach — cha b'ur poss' a staoilal eh ry-ghiat.",
        deleteConfirm: 'Scuuir',
        on: 'បើក',
        noMatch: query => `Cha nel petyn curryd ' ${query} '`,
        countCapped: (cap, total) => `Curryd ${cap} assyn ${total} — type dy chooill eh`,
        count: n => `${n} peata${n === 1 ? '' : 's'}.`,
        uninstall: name => `Curraghyssit ${name}`,
        delete: name => `Scryss ${name}`,
        deleteTitle: name => `Cur ${name} er y lhiat?`,
        rename: name => `Ath-ainmy ${name}`,
        exportPet: name => `Assphurt ${name}`,
        adoptFailed: slug => `Cha nel ${slug} curryd`,
        uninstallFailed: slug => `Cha nel ${slug} uninstall curryd`,
        renameFailed: slug => `Cha nel ${slug} rename curryd`,
        exportFailed: slug => `Cha nel ${slug} export curryd`
      },
      embedsOff: 'Muir',
      productDesc: 'Activity of yn frearr-dha eynid tools le summariid go giorra.',
      technical: 'Techneek',
      technicalDesc: 'Includee argamain raw tools agus fre results, choonque as fionn-ditial.',
      themeDesc: 'Palettes desktop dy feadh a h-ainne. Gheibh an modh selection a chur orra.',
      installTitle: 'Staoilart o VS Code',
      installDesc:
        'Cuir id extension Marketplace (e.g. dracula-theme.theme-dracula) dy hinnlaahtow a h-Theme yn palettes desktop.',
      installButton: 'Staoil',
      installing: 'Goll staoilayl…',
      installError: "Cha b'ur poss' staoilal an Theme shen.",
      importedBadge: 'Throinnt',
      title: 'Cumraa',
      intro:
        'Shoh shohlys toshty dy ha kenn dy burev. Ta modhe ny brooideaght; ta teem ny brooideaght ny flaaish as stiyl y chat.',
      colorMode: 'Modhe ellyn',
      colorModeDesc: 'Pikk modhe socrait ny cur OpenAmer goll y reilt.',
      toolViewTitle: 'Toshyad gair dyuwal',
      toolViewDesc: 'Ta Brooide ny brooideyn tool; ta Teicneek ta show dy oor y scooilley.',
      uiScaleTitle: 'Scale an UI',
      translucencyTitle: 'Tronsaighyacht y fenney',
      translucencyDesc: 'Hee y vail y burev troosh y fenney ool. macOS as Windows only.',
      backdropTitle: 'Cimme y chat',
      backdropDesc: 'Imma statuy vann ee er coire y ghoraid.',
      embedsTitle: 'Embeds co-thamm',
      embedsDesc:
        'Ta ro-shearnyn riecht as y laak ee laaich ny trird (YouTube, X, …). Ta Cree show placetoil as y leih ee goll; ta Goll dy laak automatick; ta Off gheymh ny linkyn shoh.',
      embedsAsk: 'Cree',
      embedsAlways: 'Goll dy',
      uiScaleDesc: (percent: number) =>
        `Scale text as well as controls er y app. Cmd/Ctrl with +, - as 0 curryd oc. Current: ${percent}%.`,
      embedsReset: (count: number) => `Aahoiaghey ${count} lowit ${count === 1 ? 'service' : 'services'}`,
      product: 'Produckt',
      themeTitle: 'Cummey',
      themeProfileNote: profile => `Curryd er y profile ${profile} — profile gach one curryd theme eighen.`,
      installPlaceholder: 'soilshaghder.sheeyney',
      installed: name => `Curryd ' ${name} '`,
      removeTheme: 'Gow magh y tema',
      themeDescriptions: {
        cyberpunk: 'Glas neen air du — terminal matrix',
        ember: 'Crimson taam as brons — ymrydd y forge',
        midnight: 'Gloon yn violet as accents yar',
        mono: 'Liath glan — minimal as concentreed',
        openamer: 'Neutrals glasey as gloon OpenAmer',
        'openamer-2026': 'Liat neutrall, gnith ny du, composer pill — stiùrd 2026',
        slate: 'Gloon slate fuar — thamh dhealannair air focuss',
        'openamer-2027': 'Canvys pabyr lhieenagh, dorraghey obsideeagh, un chowrey gorrym — y chummey 2027'
      },
      themeSearchPlaceholder: 'Rearchraich your thamhan no VS Code Marketplace…',
      themeMarketplaceTag: 'Vo VS Code Marketplace'
    },
    about: {
      versionUnavailable: "Cha'n eil broocht a ghabhail",
      updates: 'Laasyntiochtai',
      checkNow: 'Grah a nis',
      checking: 'Grah…',
      seeWhatsNew: "Feall ny'n daa nuair",
      updateNow: 'Laasyn a nis',
      releaseNotes: 'Nótainey laasynt',
      onLatest: 'Ta mee er broocht laaist.',
      installing: 'Ta laasynt ellin stiurat.',
      cantUpdate: "Cha'n goll y broocht shen laasynt eh fein magh trooid y phogram.",
      cantReach: "Ny'ur reacht y shirvagh laasynt.",
      tapCheck: 'Tap "Grah a nis" as shooalagh laasyntai.',
      justNowSuffix: '· juolly er',
      automaticUpdates: 'B-updaates automatic',
      automaticUpdatesDesc:
        'Chekkie OpenAmer b-updaates automatic ayns an ardlagh as ta goll leat dy chooille ueshteyl va h-uloom.',
      never: 'neen',
      justNow: 'Nishtoonleyr',
      heading: 'OpenAmer Boayrd Obbree',
      version: value => `Lhieggan ${value}`,
      updateReady: count => `Update noo curryd (${count} change${count === 1 ? '' : 's'} curryd).`,
      lastChecked: age => `Curragh curragh ${age}`,
      branchCommit: (branch, commit) => `Banglane ${branch} · Cur-stiagh ${commit}`,
      minAgo: count => `${count} minnid er dy henney`,
      hoursAgo: count => `${count} oor er dy henney`,
      daysAgo: count => `${count} laa er dy henney`
    },
    gateway: {
      probing: 'Girreym faa y giat dy deirbhe…',
      probeError: "Ny'all dyrreack y shreach y giat. Checker y URL — ta reir y doo y gollinn dy chur ayn tra eh ayms",
      signedIn: 'Tar ayn',
      signIn: 'Tar ayn',
      signOut: 'Tar aimm',
      authTitle: 'Dearbhadh',
      authSignedInPassword: "Ta username as password ayn y giat. T'ow tar ayn; ta roiesh y sessioon aautomatic da.",
      authSignedInOauth: "Ta OAuth ayn y giat. T'ow tar ayn; ta roiesh y sessioon aautomatic da.",
      authNeedsPassword: 'Ta username as password ayn y giat. Tar ayn dy cheiltig y desktop app shoh.',
      tokenTitle: 'Token y sessioon',
      tokenDesc: "Token y sessioon ayn y yncap er REST as WebSocket. Fag b'ool dy gollinn y token y vaasailt.",
      savedToken: 'Vaasailt',
      pasteSessionToken: 'Câl token y sessioon',
      testRemote: 'Gouree y giat voo',
      saveForRestart: 'Cum son eil choosht ayn',
      saveAndReconnect: 'Cum as tar-ry-choosht',
      diagnostics: 'Deeaghyn',
      diagnosticsDesc: 'Foslih desktop.log ayn y file manager — ymmodyl tra goll y giat dy giorru.',
      openLogs: 'Foshil y loga',
      incompleteTitle: 'Y giat voo nyn complete',
      incompleteSignIn: 'Cur URL yn-ellan as cur ayn aainte dy chur goys yn-ellan.',
      incompleteToken: 'Cur URL yn-ellan as token yn-ellan aainte dy chur goys yn-ellan.',
      incompleteSignInTest: 'Cur URL yn-ellan as cur ayn aainte dy huv.',
      incompleteTokenTest: 'Cur URL yn-ellan as token yn-ellan aainte dy huv.',
      enterUrlFirst: 'Cur URL yn-ellan ro ayn.',
      restartingTitle: 'At-taa dy restartal y cheangal yn porth.',
      savedTitle: 'Savvay setthings y porth.',
      restartingMessage:
        'Ta OpenAmer Desktop dy ath-cheangal dy rechreidynn ny setthings savvay — feishteyn yn foskit.',
      savedMessage: 'Savvay son y lhiair roa restartal.',
      reachableTitle: 'Yn rydo port yn-ellan.',
      signedOutTitle: 'Cur ayn rio.',
      signedOutMessage: 'Glann sessioon y porth yn-ellan.',
      failedLoad: 'Coudl na chur setthings y porth.',
      signInFailed: 'Coudl na chur ayn.',
      signOutFailed: 'Coudl na chur ayn rio.',
      testFailed: 'Coudl na chur porth yn-ellan.',
      applyFailed: 'Coudl na chur setthings y porth.',
      saveFailed: 'Coudl na chur setthings y porth.',
      sshTitle: 'Ceangal tro SSH.',
      sshDesc:
        'Ta OpenAmer cur ayn er y host yn-ellan tro SSH as troimped gys y claar er — nagh dagh ree kee dy goll er aght orth. Gort roieynt SSH stiúidht-rey da goll ro y host.',
      sshTrustHint:
        'Tha an ceann-ankey aois a th’èid a thaisginn dhreest is ceangailte; athruithe déanann iad teardhichte.',
      sshHostTitle: 'Aois',
      sshHostDesc: 'user@host, no alias aois as ~/.ssh/config.',
      sshHostPick: 'Tagh aois…',
      sshHostPickTitle: 'Aois',
      sshHostPickDesc: 'Alias an aois as ~/.ssh/config, no Tó-sa chun un a chur a stiúth.',
      sshHostCustom: 'Tó-sa (cur a stiúth a làimh)…',
      sshUserTitle: 'Cleasye',
      sshUserDesc: 'Fág foll = ~/.ssh/config no ghooich reir ny h-urras ymm.',
      sshUserPlaceholder: 'as ~/.ssh/config',
      sshPortTitle: 'Porth',
      sshPortDesc: 'Fág foll = 22 no port an ~/.ssh/config.',
      sshKeyTitle: 'Fáil na chéadseachtmaidh',
      sshKeyDesc: 'Ràth an cheann-ankey príobháideach. Fág foll = ssh-agent no ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ràth OpenAmer (roghnach)',
      sshOpenAmerPathDesc: 'Ràth iomlán don binaireach farem openamer. Fág foll = furr a h-athghrinnáith.',
      sshOpenAmerPathPlaceholder: 'Furr a h-athghrinnáith',
      sshTestConnection: 'Furr SSH',
      sshConnect: 'Ceangail',
      sshButtonsHint: 'Coir a thóigh ann an chéad threis tosach. Ceangail a-rithist a nis.',
      inheritTitle: 'Bain y geata defaulte',
      inheritDesc: 'Vaarlowe to leayrtoidy ee profil as yn conn dy ben y cheangal defaulte.',
      remoteTitle: 'Geata remote',
      remoteDesc: 'Ceangal stuilt desktop ys dy gheall OpenAmer remote.',
      remoteAuthHint: 'Hosted gateways curryd OAuth ny username as password; self-hosted curryd session token.',
      cloudTitle: 'OpenAmer Nia',
      cloudDesc: 'Log a-sti am OpenAmer Nia aon troid as tagh agentau as yn account dy row — chan eil URL le pasteal.',
      cloudSignInTitle: 'OpenAmer Nia',
      cloudSignIn: 'Log a-sti da OpenAmer Nia',
      cloudSignedIn: 'Logged a-sti da OpenAmer Nia',
      cloudNeedsSignIn: 'Log a-sti da OpenAmer Nia to gura aynt agentau as yn account dy row.',
      cloudSignedInDesc: "Ta shiu logged a-sti. Tagh agent er dy loss; ta y session c'u hene-amarragh.",
      cloudAgentsTitle: 'Dy chairp agentau',
      cloudOrgPickerTitle: 'Ta choi buirb',
      cloudOrgSelect: 'Tagh',
      cloudOrgChange: 'Cur buirb nye',
      cloudLoadingAgents: 'Laa da loads dy chairp agentau…',
      cloudNoAgents: {
        before: 'Cha va agentau g found ayn y account shoh. Crut un nead ayn y',
        linkText: 'portal OpenAmer',
        after: ', as thaa nuere-hlaa.'
      },
      cloudRefresh: 'Nuere-hlaa',
      cloudConnect: 'Ceangal',
      cloudConnecting: 'Laa da cheangal…',
      cloudDiscoverFailed: "Cha n'eir linn loads agentau OpenAmer Nia",
      cloudConnectFailed: "Cha n'eir linn cheangal ris y gagent shen",
      cloudSignInFailed: 'Flys ny log-ayst OpenAmer Nia',
      cloudSignedOutTitle: 'Logged a-magh OpenAmer Nia',
      cloudSignedOutMessage: 'Glenn y session OpenAmer Nia.',
      cloudAgentProvisioning: 'Laa da ullamh…',
      remoteUrlTitle: 'URL remote',
      remoteUrlDesc: 'URL bun backend y dashboard remote. Ta roinnean paith supported, shample /openamer.',
      sshIncompleteHost: 'Cuir host SSH a-stoov dy gheangal.',
      sshErrUnreachable: "Cha n'eir linn teeshtal y host shen thre SSH. Check y host, y port as yn network.",
      sshErrAuth:
        "Flys authentication SSH. L d' key ayn y ssh-agent (ssh-add) ny set IdentityFile ayn ~/.ssh/config — ta OpenAmer a' riy SSH yn non-interactively.",
      sshErrHostKey:
        "TA HOST KEY CHANGED er d'y cheangal keiy. Dy ver shoh y va goll expected, as benn ssh-keygen -R <host> as cheangal arís.",
      sshErrNotInstalled:
        "Cha n'eil OpenAmer stoo ayn y host remote. Install ee shen (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ny set path OpenAmer.",
      sshErrPlatform:
        "Platform remote nach dt suppportaad. Ta moode SSH OpenAmer Desktop a' goll Linux, macOS as Windows hosts remote.",
      sshErrTimeout: 'SSH connection timed out. Host cha nel reachable ny asleep.',
      loading: 'Laaey gysadwy y bressage...',
      unavailableTitle: 'Gysadwy y bressage nyr vodd goll',
      unavailableDesc: 'Nyr dhisku y bridge IPC gysadwy y bressage.',
      title: 'Kyslyn y bressage',
      envOverride: 'Override yn env',
      intro:
        'Ta OpenAmer Desktop toisg a bressage lecal yn-lane as troosht. Bryn bressage shohay dy goll da e reyn OpenAmer backend ta co-loo ar beayn oor ey kyslyn troim keap dy gholl. Choig profail dy-ral dy goll da e host shohay yn-lane.',
      appliesTo: 'Ta my',
      allProfiles: 'Ta goll profaile',
      defaultConnection: 'Kyslyn rooshtin da goll profail ta beggan oi ny caa lei a override yn-lane.',
      envOverrideTitle: 'Environment variables ta reyn y session yn desktop.',
      envOverrideDesc:
        "D'unset OPENAMER_DESKTOP_REMOTE_URL hag OPENAMER_DESKTOP_REMOTE_TOKEN dy goll ny gysadwy shohayley.",
      modeTitle: 'Mode kyslyn',
      localTitle: 'Bressage lecal',
      localDesc: 'Toisg OpenAmer backend preivate er localhost. Ta eh y rooshtin as y traa as oo internet.',
      sshErrUpdateRequired: 'Refresh OpenAmer er y host y remote aigheans connigh le Desktop SSH.',
      sshErrUnknown: 'Chapló an cheangal SSH.',
      profileConnection: profile =>
        `Connection curryd ainsh ' ${profile} ' profile active. Choose Use default gateway dy chooill eh.`,
      cloudOrgRole: role => `Rool: ${role}`,
      cloudConnectedTitle: 'Currt',
      cloudConnectedPill: 'Currt',
      cloudConnectedTo: name => `Connected dy ${name}.`,
      cloudStatusLabel: status => `Stayd: ${status}`,
      signInWith: provider => `Curryd eck ${provider}`,
      authNeedsOauth: provider => `Gateway shoh curryd OAuth. Curryd eck ${provider} dy authorize app desktop shoh.`,
      existingToken: value => `Token existing ${value}`,
      connectedTo: (baseUrl, version) => `Connected dy ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Reachable: ${host} (${platform}) — OpenAmer curryd`
    },
    closeSettings: 'Cloi settings',
    exportConfig: 'Ekrpt config',
    importConfig: 'Impor config',
    resetToDefaults: 'Rescit sy defauts',
    resetConfirm: 'Rescit sy all settings sy `OpenAmer` defauts?',
    exportFailed: 'Ekrpt fawch',
    resetFailed: 'Rescit fawch',
    nav: {
      providers: 'Pryvottir',
      billing: 'Billey',
      notifications: 'Taaremyg',
      plugins: 'Plaquey',
      providerAccounts: 'Kontais',
      providerApiKeys: 'Gl IFS',
      providerCustomEndpoints: 'Ionadan deisealan',
      gateway: 'Geata',
      apiKeys: 'Uirlí & gl IFS',
      keybinds: 'Aithriseathair méarchláir',
      keysTools: 'Uirlí',
      keysSettings: 'Socraí',
      archivedChats: 'Chatalaí cartail',
      about: 'Ann',
      mcp: 'MCP',
      groups: {
        chat: 'Resoonaght & freggyrt',
        connect: 'Roshtyn & iuchraghyn',
        behavior: 'Ymmyrkey',
        surface: 'Eddyr-eddin',
        system: 'Corys'
      },
      appearanceViews: {
        display: 'Taishbyney',
        language: 'Çhengey',
        pet: 'Sheshey',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Preeu-chaslys',
        fallback: 'Caslyssyn coadee',
        auxiliary: 'Caslyssyn cooney',
        subagents: 'Fo-jantaghyn',
        moa: 'Covestey jantaghyn'
      }
    },
    sections: {
      appearance: 'Appearansh',
      workspace: 'Workspae',
      safety: 'Safetie',
      memory: 'Memray & Ctexctur',
      model: 'Modjel',
      chat: 'Cles',
      voice: 'Gorryn',
      advanced: 'Ard roaghtyn'
    },
    config: {
      none: 'Faa',
      noneParen: '(faa)',
      builtinOnly: 'Tashtyn stiúidht dy',
      notSet: 'Chyn nota',
      commaSeparated: 'Values gammysagille',
      loading: 'Laaey dy gconfiguration OpenAmer...',
      emptyTitle: 'Niar ayd gin y chonfigyr',
      emptyDesc: 'Niar ayd goll dy leagan',
      failedLoad: 'Ny goll ny gysadwy',
      autosaveFailed: 'Ny goll dy shohaylek',
      imported: 'Importait ny gconfiguration',
      invalidJson: 'JSON gconfiguration dooilt',
      keepAwakeTitle: 'Coir ny computer aay',
      keepAwakeDesc: 'Stop y beayn dy chaghell, dy vod oa troy mie dy goll magh yn oie. Ta the scREEN daal ayd dimmagh.'
    },
    searchPlaceholder: {
      about: 'Mullagh OpenAmer Desktop',
      config: 'Shay neey shohlys...',
      gateway: 'Ceangal geamata...',
      keys: 'Shay neey API keeagh...',
      mcp: 'Shay neey MCP shirvagh...',
      sessions: 'Shay neey shessions tasht...'
    },
    modeOptions: {
      light: {
        label: 'Iu',
        description: 'Surtoid iu y vun as y burev'
      },
      dark: {
        label: 'Doo',
        description: 'Taob-y-obair gleay'
      },
      system: {
        label: 'Reilt',
        description: 'Foll cumraa an OS'
      }
    },
    credentials: {
      pasteKey: 'Cues le y lóid',
      optional: 'Kede',
      enterValueFirst: 'Cues taa valyroo a vooisal dy-ral.',
      couldNotSave: 'Nyur renn dy credaidal a shohay.',
      remove: 'Remoove',
      getKey: 'Faa lóid',
      saving: 'Laaey',
      pasteLabelKey: label => `Paste key ${label}`
    },
    envActions: {
      credentialActions: 'Feanmy credaidal',
      manageInKeys: 'Rheyn yn API Keys',
      docs: 'Gysadwy',
      hideValue: 'Fola y valyroo',
      revealValue: 'Taish y valyroo',
      replace: 'Cur ionaid',
      set: 'Sois',
      clear: 'Glair',
      actionsFor: label => `Actions ${label}`
    },
    keys: {
      loading: 'Laaey API keys aguscredentials...',
      failedLoad: 'Chapló na h- API keys a laaey',
      empty: 'Nee aon rud configuret ech yn category so yett.'
    },
    toolsets: {
      webUseForExtract: 'Us eder Tar-shooysh',
      webUsedForSearch: 'Cuardach backend',
      webUsedForExtract: 'Backend tar-shooysh',
      loadingModels: 'Laa catalog modell...',
      modelSectionTitle: 'Modell',
      modelInUse: 'Yn ushtal',
      modelDefault: 'Reamh',
      modelInactiveHint: 'Goll reamh y backend so as ayn modell y chur in ionaid.',
      modelSelectedTitle: 'Roghadh modell',
      terminalBackend: {
        sectionTitle: 'Backend reeveshooyn',
        loading: 'Goirreinn backends reeveshooyn…',
        failedLoad: "Cha b'urru able laa y backends terminaal",
        ready: 'Freidir',
        needsSetup: 'Feum taslait',
        unavailable: 'Cha duit ast',
        inUse: 'Yn ushtal',
        selectedTitle: 'Roghadh backend',
        needsSetupHint: 'Goll y backend so a-nis — c commands cryllyd breid y taslait y ve slane.',
        selectedMessage: backend =>
          `Ta annaghyn y terminaal roie nish trooid ${backend}. Ta shoh bentyn rish sheshoonyn noa.`,
        failedSelect: backend => `Cha dod eh ${backend} y reih`
      },
      loadingConfig: 'Ag tasliey yn chonfiguraishoon',
      savedTitle: "Chair s'oilhey credaansil glannt",
      removedTitle: 'Vaas credaansil goll',
      set: 'Cur',
      notSet: 'Chumh as cur',
      selectedTitle: 'Choura solleir',
      failedLoad: "Naa'r v'ee ayd tasliey chonfiguraishoon y tool",
      noProviderOptions: 'Naa ta provider options aig y toolset so — soiche eh, agh feagh eh goll rish y setup ayd.',
      noProviders: 'Naa ta providers aylt a gheilt dy goll son y toolset so fea ny hass.',
      ready: 'Ull',
      needsSignIn: 'Feenmy scrynn',
      needsSetup: 'Feenmy cur staidhp',
      openamerIncluded: 'Mar phart as subscription OpenAmer — scrynn raaht a OpenAmer Portal dy aah.',
      openamerAuthNeededTitle: 'Scrynn raaht a OpenAmer Portal',
      openamerAuthSignIn: 'Scrynn raaht',
      openamerAuthDoneTitle: 'Tagh ny OpenAmer Portal',
      openamerAuthDoneMessage: 'Ta goll ny brooñyalyn subscription aob active a nis.',
      openamerAuthFailed: 'Naa chrinn scrynn raaht a OpenAmer Portal',
      noApiKeyRequired: 'Naa ta API key rikryd.',
      postSetupInstalledHint: 'Claught. Cur staidhp a-ragh dy haaish ayd yn uil brisg.',
      postSetupRun: 'Cur staidhp',
      postSetupRerun: 'Cur staidhp a-ragh',
      postSetupInstalled: 'Claught',
      postSetupRunning: 'Ag installa…',
      postSetupStarting: 'Ag tooshy…',
      postSetupCompleteTitle: 'Chuir staidhp leshtey',
      postSetupErrorTitle: 'Chuir staidhp leshtey dys mearraidyn',
      webCapabilityUnset: 'chumh as cur',
      webUseForSearch: 'Us e dy searching',
      savedMessage: key => `Ta ${key} er ny yannoo noa.`,
      removedMessage: key => `Ta ${key} er ny scughey.`,
      failedSave: key => `Cha dod shin ${key} y hauail`,
      failedRemove: key => `Cha dod shin ${key} y scughey`,
      failedReveal: key => `Cha dod shin ${key} y yeeaghyn`,
      removeConfirm: key => `Scughey ${key} veih .env?`,
      selectedMessage: provider => `Ta ${provider} gobbyragh nish.`,
      failedSelect: provider => `Cha dod ${provider} ve er ny reih`,
      openamerAuthNeededMessage: provider =>
        `Ta ${provider} sauailt, agh cha bee eh gobbyragh derrey log oo stiagh ayns Purtal OpenAmer.`,
      postSetupHint: step =>
        `Ta feme ec y hirveish chooyl shoh er cur er bun un cheayrt (${step}). T'ee roie er y cho-earrooder shoh — foddee eh goaill kuse dy vinnidyn.`,
      postSetupCompleteMessage: step => `Ta ${step} currit er bun.`,
      postSetupErrorMessage: step => `Scrutee recortys ${step}.`,
      postSetupFailed: step => `Cha dod cur er bun ${step} ve er ny roie`,
      webSearchActive: backend => `Shirrey: ${backend}`,
      webExtractActive: backend => `Tayrn magh: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `Ta ${provider} nish stiurey ${capability} er y vogyl.`,
      failedSelectCapability: provider => `Cha dod ${provider} ve er ny hoiaghey`,
      modelCount: count => `${count} sampleyr${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `Ta ${model} bentyn rish sheshoonyn noa.`,
      failedSelectModel: model => `Cha dod eh ${model} y reih`
    },
    sessions: {
      defaultDirDesc:
        'Ta feishtyn ënoie a goll toil she dy chooyagh balley duit. Fàg e baloush dy chleahye yn faldyr traie.',
      defaultDirUpdated: 'Chair e rea d y chreoyg y projecl — pMHz feisht ûn (Ctrl/⌘+N) dy haaish eh.',
      change: 'Marr',
      choose: 'Peech',
      clear: 'Glack',
      notSet: 'Chumh as cur',
      failedLoad: "Naa'r v'ee ayd tasliey feishtyn a chroo agh",
      unarchiveFailed: "Naa'r v'ee ayd golladh a skaailean",
      deleteFailed: "Naa'r v'ee ayd scriosadh",
      updateDirFailed: "Naa'r v'ee ayd athchrey yn faldyr default",
      clearDirFailed: "Naa'r v'ee ayd glack yn faldyr default",
      loading: 'Laadey sheshonyn tashtit…',
      archivedTitle: 'Sheshonyn tashtit',
      archivedIntro:
        "Ta coloayrtyssyn tashtit follit veih'n varr çheu, agh t'ad freayll ooilley nyn çhaghteraghtyn. Crig lesh Ctrl/⌘ er coloayrtys ayns y varr çheu dy hashtal eh.",
      emptyArchivedTitle: 'Cha nel veg tashtit',
      emptyArchivedDesc: 'Tasht coloayrtys dy ollaghey eh ayns shoh.',
      unarchive: 'Cur ass y tasht-lann',
      deletePermanently: 'Scryss son dy bragh',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Aastit',
      deleteConfirm: title => `Scryss "${title}" son dy bragh? Cha nod shoh ve neuyant.`,
      autoArchiveTitle: "Cur shenn choloayrtyssyn 'sy tasht-lann dy hautomagh",
      autoArchiveDesc:
        "Cur coloayrtyssyn nagh vel oo er n'ymmydey rish tammylt 'sy tasht-lann dy hautomagh. Cha bee coloayrtyssyn fastit er nyn gur 'sy tasht-lann rieau, as cha bee red erbee er ny scryssey — cha bee coloayrtyssyn tashtit agh er nyn scughey gys shoh.",
      autoArchiveDaysLabel: "Cur 'sy tasht-lann lurg",
      autoArchiveDaysUnit: 'laa gyn ymmyd',
      autoArchiveFailed: 'Cha dod shin yn tasht-lann hene-obbragh y yannoo noa',
      defaultDirTitle: 'Boayl roiehoilshit y shalee',
      defaultsTo: label => `Ta ${label} roiehoilshit.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    providers: {
      connectAccount: 'Kiangle coontys',
      haveApiKey: 'Vel ogher API ayd ayns ynnyd shen?',
      intro:
        "Log stiagh lesh fo-screeu — cha nel ogher API ry chopaigeaghey. Ta OpenAmer cur yn loggal stiagh er bun 'sy jeeagheyder er dty hon, ayns shoh 'sy chlaare.",
      connected: 'Kianglt',
      collapse: 'Fill stiagh',
      connectAnother: 'Kiangle solleyder elley',
      otherProviders: 'Solleyderyn elley',
      disconnect: 'Jee-chiangle',
      disconnectInTerminal: "Jee-chiangle (t'eh cur yn sarey scryssey er bun 'sy chione-staishoon)",
      removeConfirm: provider => `Scugh ${provider}?`,
      removeExternalGeneric: provider => `Ta ${provider} fo stiurey e CLI hene — scugh eh ayns shen.`,
      removeKeyManaged: provider => `Ta ${provider} soit seose lesh ogher API. Scugh eh veih Ogheryn API.`,
      removeTerminalConfirm: (provider, command) =>
        `Jee-cheangyl ${provider}? Nee shoh roie "${command}" 'sy chione-stashoon dy ghlenney yn fys feanishaghey.`,
      removeTerminalRunning: provider => `Roie jee-cheangley ${provider} 'sy chione-stashoon…`,
      removedTitle: 'Coontys scughit',
      removedMessage: provider => `Va ${provider} scughit.`,
      failedRemove: provider => `Cha dod ${provider} ve scughit`,
      noProviderKeys: 'Cha nel ogheryn API kiaraillee ry-gheddyn.',
      searchKeys: 'Shir kiaraillee…',
      noKeysMatch: 'Cha nel kiaraillee erbee coardail rish dty hirrey.',
      localEndpoint: {
        title: 'Poynt jerree ynnydagh / personagh',
        description:
          'Kiart OpenAmer gys poynt jerree erbee ta co-chordail rish OpenAI (Zyphra, vLLM, llama.cpp, Ollama, as elley).'
      },
      loading: 'Laadey shirveishee...'
    },
    customEndpoints: {
      title: 'Kionnyn cliaghtagh',
      delete: 'Scryss kione-phoynt',
      emptyTitle: 'Gyn kionnyn cliaghtagh',
      emptyDesc: 'Cur kione-phoynt co-reggyrtagh rish OpenAI heese.',
      providerId: 'ID curreyder',
      endpointUrl: 'URL kione-phoynt',
      defaultModel: 'Caslys reagh',
      apiKey: 'Iuchair API',
      useForNewChats: 'Ymmyd son resoonaghtyn noa',
      discover: 'Fashn models',
      newEndpoint: 'Endpoint noa'
    },
    computerUse: {
      checking: 'Goll shen stait Computer Use…',
      installHint: 'Stow y cua-driver backend shoh dy gollagh y machine shoh.',
      screenRecording: 'Claarey screen',
      driverHealth: 'Slaynt y driver',
      ready: 'Ta Computer Use reddy. Coi y agent da greevaa app as click mie.'
    },
    uninstall: {
      dangerZone: 'Zone da danger',
      confirm: 'Cunfoyr uninstall',
      action: 'Gow OpenAmer magh',
      guiTitle: 'Uninstall Chat GUI ynly',
      guiDesc: 'Remoove y desktop app shoh. Fag y agent OpenAmer, y config, as y chats oo dy gollagh.',
      guiConsequence: 'y desktop Chat GUI (y app shoh as y daa)',
      liteTitle: 'Uninstall GUI + agent, coinnit my daa',
      liteDesc: 'Remoove y app as y agent OpenAmer, but coinnit config, chats, as secrets son reinstall tas doo.',
      liteConsequence: 'y Chat GUI as y agent OpenAmer (ta config, chats, as secrets a goll)',
      fullTitle: 'Uninstall oo beann',
      fullDesc: 'Remoove y app, y agent, as daa oo y user - config, chats, jobs a scheduilt, secrets, logs.',
      fullConsequence: 'OO BEANN - y Chat GUI, y agent OpenAmer, as oo beann y config, chats, secrets, as logs'
    },
    billingUi: {
      threshold: 'Troshord',
      thresholdAria: 'Troshord refill-owt',
      reloadTo: 'Reload as',
      reloadToAria: 'Amount reload y refill-owt',
      turnOffQuestion: 'Mow y refill-owt?',
      turnOff: 'Mow',
      disable: 'Disaabl',
      openVerification: 'Open yn duyver y dearbhaiy',
      dismiss: 'Dior',
      waiting: 'Goll dy linnk dy dearbhaiy…',
      verifyToContinue: 'Dearbhaigh to continueadh',
      openPortal: 'Open yn portal',
      currentPlan: 'Y plan owre',
      scheduled: 'Scheduilt',
      downgrade: 'Isligh',
      backToBilling: 'Back to billey',
      plans: 'Plannyn',
      noPlans: 'Cha nyl plannyn a goll dy geur go ceann ayn jerree yn llog.',
      tryAgain: 'Feiragh again'
    },
    memoryProvider: {
      loadFailed: error => `Cha daink lesh soiaghyn y churraghey cooinaghtyn dy laadey: ${error}`,
      retry: 'Feiragh again',
      loading: 'Charger settigns solair ychuimne...',
      settingsTitle: label => `Reihyssyn ${label}`,
      pillSet: label => `${label} soit`,
      pillUnset: label => `${label} cha nel soit`,
      fullConfig: 'Cumraht y foll…'
    }
  },
  messaging: {
    states: {
      connecting: 'Kiangley',
      disabled: 'Currit ass',
      fatal: 'Marran',
      gateway_stopped: 'Giat çhaghteraght stoppit',
      not_configured: 'Feme er soiaghey',
      pending_restart: 'Feme er aahoshiaghey',
      retrying: 'Aaproval',
      startup_failed: 'Toshiaghey er ny failleil',
      connected: 'Ceangailte'
    },
    unknown: 'Gyn fys',
    hintPendingRestart: "Aahoshiaghee yn giat veih'n varrey stayd dy chur y caghlaa shoh ny hrooid.",
    hintGatewayStopped: "Toshiaghee yn giat veih'n varrey stayd dy kiangley.",
    credentialsSet: 'Credentyn soit',
    needsSetup: 'Feme er soiaghey',
    gatewayStopped: 'Giat çhaghteraght stoppit',
    getCredentials: 'Fow dty chredentyn',
    openSetupGuide: 'Fosly yn cooney soiaghey',
    required: 'Feme',
    recommended: 'Molrit',
    noTokenNeeded:
      'Cha nel feme er token ayns shoh er yn ardan shoh. Jead y cooney soiaghey heose, eisht cur er eh heese.',
    enabled: 'Currit er',
    disabled: 'Currit ass',
    unsavedChanges: 'Caghlaaghyn gyn sauail',
    saving: 'Sauail...',
    saveChanges: 'Sauail caghlaaghyn',
    saved: 'Sauailit',
    replaceValue: 'Cur ayns ynnyd y luach roie',
    openDocs: 'Fosly ny docamadyn',
    restartToApply: 'Hed y caghlaa shoh ayns bree lurg aahoshiaghey giat.',
    restartToReconnect: 'Hed credentyn noa ayns bree lurg aahoshiaghey giat.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: "Croo bot lesh @BotFather, eisht cur stiagh y token t'eh cur dhyt.",
        placeholder: 'Cur stiagh token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs ymmydeyryn Telegram lhiggit',
        help: 'Molrit. IDs earroogh scarrit le comma veih @userinfobot. Gyn shoh, foddee peiagh erbee DM y chur gys dty bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Feme er ynrican er moggyllyn raad ta Telegram blockit.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Croo app ayns Discord Developer Portal, cur bot stiagh, eisht cur stiagh e token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs ymmydeyryn Discord lhiggit',
        help: 'Molrit. IDs ymmydeyryn Discord scarrit le comma.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ainm channel thighge QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: "Us token bot bho OAuth & Permissions a' tar éad a' chur a' chleie Slack a stigh.",
        placeholder: 'Cuir token bot Slack a stigh'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Us token leibhiel app a tha ri dhatanh airson Socket Mode.',
        placeholder: 'Cuir token app Slack a stigh'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDanna user Slack ceadaichte',
        help: 'Moladh. IDanna user Slack coma-cheangailte.'
      },
      MATTERMOST_URL: {
        label: 'URL freastair',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDanna user ceadaichte',
        help: 'Moladh. IDanna user Mattermost coma-cheangailte.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL freastair thighe',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token rochtain'
      },
      MATRIX_USER_ID: {
        label: 'ID user bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDanna user Matrix ceadaichte',
        help: 'Mollyt. IDy users ann an crócht @user:server, coma-soare.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL droi-gheotal Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL dh'a bridge REST signal-cli a'r ruith."
      },
      SIGNAL_ACCOUNT: {
        label: 'Àireamh fône',
        help: 'An àireamh a registredh le do bridge signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Users Signal a vees cead厚',
        help: 'Mollyt. Comhnhairí Signal, coma-soare.'
      },
      WHATSAPP_ENABLED: {
        label: 'Cuir an droichead WhatsApp ar siyal',
        help: "Settet gibbit aonche leis an cuibhliú below. Ny'g gra le man ta ool agat gur gá dh'it."
      },
      WHATSAPP_MODE: {
        label: 'Modh droichead'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Users WhatsApp a vees cead厚',
        help: 'Mollyt. Àireamhan fône no IDy WhatsApp, coma-soare.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stíl freagairt',
        help: 'first, all, ny off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Currt all Discord users',
        help: "Development aynne. Tra ta shoh true, t'eh currt dy nane DM yn bot cha nel allowlist."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID chanal thie',
        help: "Channel tra ta'n bot currt messages proactive (cron output, reminders)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ainm chanal thie',
        help: 'Ennym dy home channel ayns logs as status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Currt all iMessage users',
        help: 'Tra ta shoh true, skip yn BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Currt all Mattermost users'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chanal thie'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Currt all QQ users'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chanal thie QQ',
        help: 'Default channel ny group dy cron delivery.'
      }
    },
    search: 'Cuardaigh teachtaireacht...',
    loading: 'Teachtaireacht platforms a luchtú...',
    loadFailed: 'Theip na platfoirm teachtaireachta a luchtú',
    advanced: count => `Mooilley (${count})`,
    clearField: key => `Glion ${key}`,
    enableAria: name => `Currt ${name}`,
    disableAria: name => `Currtysse ${name}`,
    platformEnabled: name => `Ta ${name} currit er`,
    platformDisabled: name => `${name} ass obbyr`,
    setupSaved: name => `${name} soiaghey sauailt`,
    keyCleared: key => `${key} glantit`,
    setupUpdated: name => `${name} va'n soiaghey currit ass y noa.`,
    failedUpdate: name => `Faille update ${name}`,
    failedSave: name => `Faille save ${name}`,
    failedClear: key => `Faille glion ${key}`,
    platformIntro: {}
  },
  notifications: {
    voice: {
      transcriptionUnavailable: "Fowkys tarscription n'oasley.",
      tryRecordingAgain: 'Cooar y fowkys aillagain.',
      unavailable: "Fowkys n'oasley.",
      configureSpeechToText: 'Configure y speech-to-text dy usey mode as fyysk.',
      couldNotStartSession: 'Nair bon vod toosoy y chees as fyysk',
      microphoneAccessDenied: 'Chay vodagh goll dy mic.',
      microphoneConstraintsUnsupported: 'Nee porthoy y constrain dy mic shen',
      microphoneFailed: 'Fail y mic',
      microphoneInUse: 'Ta y mic anna keapht ae app elley.',
      microphonePermissionDenied: 'Diúltadh ceadún mic.',
      microphoneStartFailed: 'Níorbh fhéidir tús clàradh mic.',
      microphoneUnsupported: 'Cha chuir an t-am choimisiú seo taic le clàradh mic.',
      noMicrophone: 'Cha aimsh mic.',
      noSpeechDetected: 'Cha aithniodh labhar sam bith.',
      playbackFailed: 'Theip athchluich guth.',
      recordingFailed: 'Theip clàradh guth.',
      transcriptionFailed: 'Theip trascraíonnú guth.'
    },
    native: {
      approvalTitle: "Reevaluption n'oasley.",
      approveAction: 'Reevaluption.',
      rejectAction: 'Rejeck.',
      inputTitle: "Tiehyr n'oasley.",
      inputBody: "OpenAmer n'oasley dy gorym dy roish.",
      turnDoneTitle: 'OpenAmer tarscription.',
      turnDoneBody: 'Y roish aillagain.',
      turnErrorTitle: "Turn n'oasley.",
      backgroundDoneTitle: 'Task aillagain.',
      backgroundFailedTitle: "Task n'oasley.",
      creditsTitle: 'Credits.'
    },
    region: 'Notifis',
    dismiss: 'Dismiss notifis',
    copyDetailFailed: "Cao'n't copie notifis detail",
    backendOutOfDateMessage:
      "Thu `OpenAmer` back-end is oonfear than thi desktop build annd may not wok correctly. Updye t'align thi.",
    updateOpenAmer: 'Updye `OpenAmer`',
    updateReadyTitle: 'Updye ready',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT needs `ELEVENLABS_API_KEY`.',
      elevenLabsRejectedKey: 'Chay vodagh ElevenLabs y API key (401).',
      gatewayAuthFailed: 'Fail authentication y geata — check API_SERVER_KEY.',
      methodNotAllowed:
        'Chay vodagh y backend desktop y cheest (405 Method Nee Allowed). Feuch dy restart OpenAmer Desktop.',
      microphonePermission: 'Chay vodagh permission y mic.',
      openaiRejectedApiKey: 'Chay vodagh OpenAI y API key.',
      openaiTtsNeedsKey: 'Ta OpenAI TTS eedyn VOICE_TOOLS_OPENAI_KEY na OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI curryd y key API (${status} invalid_api_key).`
    },
    hide: 'Folaigh',
    show: 'Taispeáin',
    clearAll: 'Glare ayn h-áille',
    details: 'Sonraí',
    copyDetail: 'Coppy an sonra',
    backendOutOfDateTitle: 'Ta y backend ro-omm',
    installMethodUnsupportedTitle: 'Nee dy porthoy y method install',
    seeWhatsNew: 'Fec cret nua',
    more: count => `${count} smoo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} caghlaa noa${count === 1 ? '' : 's'} ry-gheddyn.`
  },
  billingBlock: {
    titleOpenamer: 'Out of OpenAmer credits.',
    fallbackMessage: "Ey taigin n'oasley. Add credits to kerryt.",
    openBilling: 'Ouver biling.',
    addCredits: 'Add credits.',
    dismiss: 'Dismiss.',
    titleProvider: provider => `Gyn credjyn — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Hide sidebar.',
    showSidebar: 'Show sidebar.',
    search: 'Search.',
    searchTitle: 'Search sessions, views, and actions.',
    swapSidebarSides: 'Swap sidebar sides.',
    swapSidebarSidesTitle: 'Swap the sessions and file browser sides.',
    hideRightSidebar: 'Hide right sidebar.',
    showRightSidebar: 'Show right sidebar.',
    muteHaptics: 'Mute haptics.',
    unmuteHaptics: 'Unmute haptics.',
    openSettings: 'Open settings.',
    openStarmap: 'Open memory graph.',
    openKeybinds: 'Keyboard shortcuts.',
    layoutEditor: 'Layout editor.',
    layoutEditorTitle: 'Layout editor — ⌘-click resets the layout.',
    minimize: 'Lhighey',
    maximize: 'Meeney',
    closeWindow: 'Curryd'
  },
  skills: {
    configured: 'Cumraithe',
    needsKeys: 'Reiddhey clouey',
    visionModelHint:
      'Úsáideann Amharc do cheann cumraí co-phobuil — roghnaítear an modell is linn a bheith leoill ansin, ní in-aghaidh gach soláthraí anseo.',
    visionModelLink: 'Roghnaigh modell amharc i Stiúidhtí → Modelli',
    skillsLoadFailed: 'Chuill luchtaithe na gscileanna',
    toolsetsRefreshFailed: 'Chuill athnuadh na gclue-toshtanna',
    skillEnabled: 'Cumtha an scile',
    skillDisabled: 'Cumtha ar leis an scile',
    toolsetEnabled: 'Cumtha an clue-tosht',
    toolsetDisabled: 'Cumtha ar leis an clue-tosht',
    sortMostUsed: "A' mhéid a úsáidtear",
    sortMostUsedDesc: "↓ A' mhéid a úsáidtear",
    sortLeastUsedAsc: '↑ An líosta a úsáidtear',
    enableAll: 'Cum ooille',
    disableAll: 'Cum ar gach ceann',
    disableUnused: 'Cum ar na h-áití nach úsáidtear',
    bulkNoChange: 'Níl rud ar bith le hathrú.',
    provenance: {
      agent: 'Laard',
      bundled: 'Toghtree yobmys',
      hub: 'Ynnyd meanagh'
    },
    tabSkills: 'Skillaid',
    tabToolsets: 'Goulooyn',
    tabHub: 'Broud y Hub',
    all: 'Ooll',
    searchSkills: 'Cuardach skillaid...',
    searchToolsets: 'Cuardach goulooyn...',
    refresh: 'Hloohh skillaid',
    refreshing: 'Hloohh skillaid',
    loading: 'Laa gallooyn...',
    noSkillsTitle: 'Cha fuar skillaid',
    noSkillsDesc: 'Feuch cuardach nas rieerragh as nea chatogyr.',
    noToolsetsTitle: 'Cha fuar clann-goulooyn',
    noToolsetsDesc: 'Feuch ceist cuardach nas rieerragh.',
    noDescription: 'Cha duit taslait',
    changesApplyNewSessions: 'Ngow-ey neshtyn nowe.',
    skillUpdated: 'Hloohadh skill',
    edit: 'Deitir',
    archive: 'Cartlann',
    skillArchivedTitle: 'Chartlann y skill',
    skillArchivedMessage: "Ta broi't ayd dy goll re openamer curator restore.",
    hub: {
      searchPlaceholder: 'Shirrey shobhan y skeeill',
      search: 'Shirrey',
      searching: 'Ag shirrey...',
      connectingHubs: 'Ag connagal ro shobhany skeeill...',
      connectedHubs: 'Shobhany conneectet:',
      featured: 'Skeeillyn feaht',
      landingHint:
        "Ronsaghey yn hub dy ronsaghey schleiaghyn so-chur stiagh veih'n index oikoil, GitHub, as bun-vyn y phobbyl.",
      noResults: 'Chenee shkeaynt skeeill er veg y shobhan.',
      installed: 'Stowlet',
      install: 'Stowley',
      installing: 'Ag stowley...',
      uninstall: 'Stowley magh',
      uninstalling: 'Ag stowley magh...',
      updateAll: 'Haalc stowlet',
      updating: 'Ag haalc...',
      preview: 'Ar-roie',
      scanning: 'Ag scan...',
      close: 'Clos',
      files: 'Fylieyn',
      noReadme: 'Nee va preview SKILL.md ayn.',
      trust: {
        builtin: 'Taobh stogh',
        trusted: 'Trebby',
        community: 'Kee-allym'
      },
      verdictSafe: 'Slaane',
      verdictCaution: 'Feallys',
      verdictDangerous: 'Daalagh',
      policyAllow: "L'ei stowley",
      policyAsk: 'Coim ve stowley',
      policyBlock: "L'ei stowley ta goll dy volley",
      noFindings: 'Chenee shkeaynt laa as seeraa.',
      updateStarted: 'Ag haalc skeeillyn stowlet...',
      actionFailed: 'Goll dy gollan skeeill',
      actionLog: 'Log gollan',
      loadFailed: 'Goll dy chooillay shobhan y skeeill',
      previewFailed: 'Goll dy roie y skeeill',
      scanFailed: 'Goll dy scan y laa as seeraa',
      searchFailed: 'Goll dy shirrey y shobhan',
      resultCount: (count, ms) => `${count} toradh${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Hie yn traa harrish: ${sources}`,
      scan: 'Ronsaghey',
      findings: count => `${count} feddyn${count === 1 ? '' : 's'}`,
      installStarted: name => `Cur ${name} er bun...`,
      uninstallStarted: name => `Goaill ${name} ersooyl...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} possanyn greienyn er ny chur er`,
    configureToolset: label => `Reigh ${label}`,
    toggleToolset: label => `Cur possane greienyn ${label} er/ass`,
    appliesToNewSessions: name => `Ta ${name} bentyn rish sheshoonyn noa.`,
    failedToUpdate: name => `Cha dod eh ${name} y noa-emshyraghey`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Ta ${count} ${count === 1 ? 'item' : 'items'} er ny yannoo noa son seshoonyn noa.`,
    usageCount: count => `ymmydit ${count}×`,
    emptyNoneFound: noun => `Cha row ${noun} er ny gheddyn`,
    emptyNothingMatches: query => `Cha nel red erbee co-chosoylagh rish “${query}”.`,
    emptyNoneAvailable: noun => `Cha nel ${noun} ry-gheddyn foast.`,
    tabPlugins: 'Plug-yn',
    searchPlugins: 'Skeeal plugins...',
    pluginsCount: n => `${n} plug-oardraghyn`,
    pluginsEmptyTitle: 'Cha nel plugins currt',
    pluginsEmptyDesc: "Curragh unn jeh Git repository ta'n orryx — ta plugins agent inert tra my cha nel ad currt.",
    pluginsNoMatch: 'Cha nel plugin currt dy skeeal shoh',
    pluginsLoadFailed: 'Cha nel plugins currt dy llooad',
    pluginsInstall: 'Cur stiagh',
    pluginsInstallOk: name => `Plugin "${name}" currt`,
    pluginsInstallFailed: 'Faille curragh',
    pluginsInstallPlaceholder: 'owner/repo ny https://github.com/owner/repo',
    pluginsRescan: 'Skeeal nane',
    pluginsRescanFailed: 'Faille skeeal nane',
    pluginsStatusDisabled: 'currtysse',
    pluginsStatusEnabled: 'currt',
    pluginsSearchFailed: 'Faille skeeal GitHub',
    pluginsDiscoverAction: query => `Skeeal GitHub dy "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} stoyryn tagit openamer-plugin son "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Cha nel nane er GitHub dy "${query}" — ta'n skeeal currt repositories leh topic openamer-plugin, as ta skeeal GitHub beag currt. Curragh owner/repo exact ta'n orryx.`,
    pluginsStatusInactive: 'neuchail',
    pluginsToggleFailed: 'Cha nel plugin currt dy channey'
  },
  commandCenter: {
    nav: {
      artifacts: {
        detail: 'Broud olltogen a chruthte',
        title: 'Toraidhean'
      },
      newChat: {
        title: 'Seession new',
        detail: 'Toisich seession ghlan'
      },
      settings: {
        title: 'Socaright',
        detail: 'Socraigh desktop OpenAmer'
      },
      skills: {
        title: 'Galloochyn',
        detail: 'Sgil, togair, as freavserver MCP'
      },
      messaging: {
        title: 'Teavmsgyn',
        detail: 'Cur Telegram, Slack, Discord, as arragh'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pane sessiynyn',
        detail: 'Search, pyn as rummagh sessiynyn'
      },
      system: {
        title: 'Pane yn coe',
        detail: 'Stair, loga as ath-roie/soorad y gheata'
      },
      usage: {
        title: 'Pane defraid',
        detail: 'Activity tokenyn, costyn as scoylt'
      }
    },
    providerNavigate: 'Navigaad',
    providerSessions: 'Sessiynyn',
    refresh: 'Sooradh',
    refreshing: 'Dy sooradh...',
    noResults: 'Cha fuil kaesht dyshyr.',
    pinSession: 'Pyn sessiyn',
    unpinSession: 'Unpyn sessiyn',
    exportSession: 'Export sessiyn',
    deleteSession: 'Dil sessiyn',
    noSessions: 'Cha va sessiyn ettoole.',
    gatewayRunning: 'Ta geata messagys ruetheann',
    gatewayStopped: 'Ta geata messagys tostoyd',
    restartGateway: 'Ath-roie y gheata',
    generatePet: {
      staleBackend: 'Renew `OpenAmer` to generate maghrey.',
      backgroundHint: "Ta' dty close sti — fiosSquared leat `OpenAmer` a cheannfaidh e ayd mar vee done.",
      slowProviderHint: "Ta' goll dy gollaghey myr-choille",
      remix: 'Ath-shamhlaey',
      remixConfirmTitle: 'Ath-shamhlaey an dealbhan shoh?',
      remixConfirmBody: "Cruthaidh seo fraoich ùr oo shoh mar bhonn-toshey. Ta' goll dy gollaghey myr-choille.",
      genericError: 'Cloishtrey an chruthaithey — feor ayd no ort choyrty ayn.',
      referenceImageTooLarge: "Ta' the dealbhan tairshey roo mooide. Usee un fheah faa 16 MB.",
      referenceImageInvalid: "N'ur v'ee linn an dealbhan tairshey sin. Feor cleeve un PNG, JPG, WebP, no GIF.",
      adopt: 'Cur leih',
      startOver: 'Toos shoh',
      title: 'Cruthtaraigh muc',
      placeholder: 'Describeáil muc chun é a chruthú…',
      promptHint: 'Scríobh tuairscíl, ansin brúigh Enter chun ceithre chruth a thabhairt.',
      readyHint: 'Brúigh Enter chun ceithre chruth a chruthú ó do thuairscíl.',
      generate: 'Cruthtaraigh',
      generating: 'Ag cruthú…',
      retry: 'Bail eis arís',
      hatch: 'Cuir an chroí',
      spawning: 'Ag tógáil…',
      hatching: 'Ag cur do mhuc sa chroí…',
      hatchingSub: 'Ag beoú…',
      hatched: 'Dóimn sé!',
      hatchComposing: 'Ag cóiriú…',
      hatchSaving: 'Beidhann sé faoi ghar…',
      namePlaceholder: 'Ainmigh do mhuc',
      hatchRow: (_state, done, total) => `Skeeal frame ${done} jeh ${total}…`
    },
    installTheme: {
      title: 'Stuir an thaym…',
      pageTitle: 'Stuir an thaym',
      placeholder: 'Shirrh a Marketplace VS Code...',
      loading: 'O shirr a Marketplace...',
      error: "N'ur v'ee reach a Marketplace.",
      empty: 'Chan crev thaym sam bie.',
      install: 'Stuir',
      installing: 'O stuir...',
      installed: 'Haik stiuret',
      installs: count => `${count} cur stiagh`
    },
    commands: 'Gooilcyn',
    commandCenter: 'Ionad Reith',
    appearance: 'Cumaid',
    settings: 'Settil',
    changeTheme: 'Athraigh an thema',
    changeColorMode: 'Athraigh an modh datha…',
    pets: {
      title: 'Muccan',
      placeholder: 'Cuardaigh muccan…',
      loading: 'Ag luchtú an galláire petdex…',
      error: 'Níor díol é an galláire petdex a shoislú.',
      staleBackend: 'Atosaigh OpenAmer chun muccan a úsáid — tá an líonra i gcúl na gnéise seo.',
      empty: 'Níl muccan a mheaitseálann.',
      turnOff: 'Múch',
      turnOn: 'Cuir i ngnáth',
      installed: 'Suiteáilte',
      generatedTag: 'Cruthaithe',
      adoptFailed: 'Níorbh fhéidir an muc sin a ghlacadh.',
      toggleFailed: 'Níorbh fhéidir an muc a cheoladh.',
      noneAvailable: 'Níl muccan ar fáil — roghnaigh ceann thíos chun é a shuiteáil.'
    },
    settingsFields: 'Réimimí na socruithe',
    mcpServers: 'Freastalaí MCP',
    archivedChats: 'Comhráite cartawn',
    sections: {
      maintenance: 'Cothabháil',
      sessions: 'Seisiúin',
      system: 'Córas',
      usage: "Clee'htyn"
    },
    sectionDescriptions: {
      maintenance: 'Co-vaylys, scorries, reichees, as data cuimhne',
      sessions: 'Soir as rummage seessions',
      system: 'Staate, logfilean, as gloony system',
      usage: 'Activity token, cost, as sgil am bennyn-yn'
    },
    gatewayRestartFailed: 'Restart dy goll as coshon.',
    updateOpenAmer: 'Haane OpenAmer',
    actionRunning: 'Ag rann',
    actionDone: 'Graffic',
    actionFailed: 'Coshon',
    actionStartedWaiting: 'Gloon tooshaa, ag caghatan staate...',
    loadingStatus: 'Staate ag load...',
    recentLogs: 'Logfilean yn daa',
    noLogs: "Cha'n eil logfilean loded dy etsoh.",
    statSessions: 'Seessions',
    statApiCalls: 'Calls API',
    statTokens: 'Tokens inn/magh',
    statCost: 'Cost estymet',
    loadingUsage: "Clee'htyn ag load...",
    retry: 'Geesagh',
    dailyTokens: 'Tokens gundaily',
    input: 'Ionadh',
    output: 'Outh',
    noDailyActivity: "Cha'n eil activity gundaily.",
    topModels: 'Models as see yn top',
    noModelUsage: "Cha'n eil models ynclee'ht dy etsoh.",
    topSkills: 'Sgil as see yn top',
    noSkillActivity: "Cha'n eil activity sgil dy etsoh.",
    logFile: 'File log',
    logLevel: 'Mean',
    logSearchPlaceholder: 'Scag lines log...',
    maintenance: {
      runOps: 'Diagnostig',
      doctor: 'Cur doctair',
      doctorDesc: 'Dearbhaigh an stàladh, an réite agus na fritrí',
      securityAudit: 'Slaught Slaughta',
      securityAuditDesc: 'Scan an réite agus na sgilean airson socrahe at baol',
      backup: 'Cruthaich leth-obair',
      backupDesc: 'Compress an réite, na cuimhnean, na sgilean agus na seisiùnan',
      debugShare: 'Co-roinn dearbadh',
      debugShareDesc:
        'Uaslugaich tuairisec iomairte + loga, gach ceanglan ri cho-roinn (sguabfar iad aonur go feadh 6h)',
      debugShareRunning: 'Tha tuairisec dearbadh a uaslugaadh...',
      debugShareLinks: 'Ceanglan co-roinnidh',
      debugShareFailed: 'Theip co-roinn dearbadh',
      copyLink: 'Copyaigh an ceangal',
      linkCopied: 'Ceangal copyaichte',
      curator: 'Coimpiúlaí sgile',
      curatorDesc: 'Athbhreithniú culra a chuirte sgilean an agent san tashtey',
      curatorPaused: 'Pàist',
      curatorActive: 'Gníomhach',
      curatorDisabled: 'Cuir à dheasadh',
      curatorNeverRan: 'Chuill riamh',
      pause: 'Cuir stad',
      resume: 'Cuir ar ais',
      runNow: 'Cur anis',
      memoryData: 'Data cuimhne',
      memoryDataDesc: 'Foilichhe cuimhne freight a thilgtear a gach seisiún',
      builtinMemory: 'freight',
      memoryFile: 'Cuimhne an agent (`MEMORY.md`)',
      userFile: 'Próifíl an úsáidheora (`USER.md`)',
      empty: 'folamh',
      resetMemory: 'Athshocraigh an chuimhne',
      resetUser: 'Athshocraigh an phróifíl',
      resetAll: 'Athshocraigh araon',
      resetFailed: 'Theip athshocrú na cuimhne',
      running: 'Ag ruith...',
      viewLog: 'Loga gnímh',
      curatorLastRun: when => `Curragh nane ${when}`,
      memoryProvider: name => `Provider active: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Skeeal ${target}? Cha nel shoh currt dy channey.`,
      resetDone: files => `Skeeal ${files}.`,
      actionStarted: name => `${name} goaill toshiaght — troggal y log...`,
      actionFailed: name => `Cha ren ${name} toshiaght`
    },
    close: 'Dooin yn ynnyd sarey',
    paletteTitle: 'Paileid sarey',
    back: 'Erash',
    searchPlaceholder: 'Shir sheshoonyn, reayrtyn as jantyssyn',
    goTo: 'Gow dys',
    goToSession: 'Gow dys sheshoon',
    branches: 'Banglaneyn',
    startInBranch: branch => `Coloayrtys noa ayns ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions active ${count}`,
    days: count => `${count}l`,
    actualCost: cost => `firinneach ${cost}`,
    noUsage: period => `Cha nel ushtey yn ${period} llaa ny lhiat.`,
    actions: count => `${count} gníomh`
  },
  webhooks: {
    search: 'Rann webhooks...',
    loading: 'Ag lòadáil webhooks...',
    loadFailed: 'Cailleen na webhooks a lòadáil',
    hint: "Ath-luoadtar athruithe subscriptions a luaithe as a receiver a'r ruith. Ta subscriptions dheescrithe a rejear teampoull a'g teigh.",
    empty: "Ná t'á subscriptions webhook fyet.",
    disabledTitle: 'Ta receiver webhook dheescrithe',
    disabledBody:
      "Is e webhooks un lóight drúcht a ríre. Cuir iad enni ar siyal a ghooid a ghlackadh teampoull HTTP a'g teigh; cha gá channels chat ach nuair ta subscription a'g chuir chun Telegram, Discord, Slack no channel ele.",
    deliverOptions: {
      log: 'Coil',
      email: 'Post',
      github_comment: 'Comment GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Co-freayl (${count})`,
    enable: 'Curryr webhooks',
    enabling: 'Curryr...',
    enabled: (name: string) => `Er obbyr: "${name}"`,
    disabled: (name: string) => `Ass obbyr: "${name}"`,
    enableRow: 'Curryr',
    disableRow: 'Curryr ny',
    delete: 'Skeeal',
    deleting: 'Skeealyr...',
    deleted: 'Webhook skeeallet',
    deleteTitle: 'Skeeal webhook',
    deleteDescPrefix: 'Taa shoh goll dy smeet ',
    deleteDescSuffix: '. Cha nyll shoh goll dy liooar.',
    deleteFailed: (name: string) => `Failt dy skeeal "${name}"`,
    toggleFailed: (name: string) => `Failt dy update "${name}"`,
    newSubscription: 'Screeuagh noa',
    restarting: 'Gateway curryr...',
    restartNeeded: "Taa webhooks curryr, agh ta'n gateway curryr dy liooar eragh dy vel yn receiver goll dy liooar.",
    restartGateway: 'Curryr gateway',
    restartingGateway: 'Curryr...',
    restartFailed: (detail: string) => `Failt gateway curryr${detail}`,
    enabledRestarting: 'Webhooks curryr; gateway curryr...',
    all: '(ollou)',
    deliverOnly: 'curryr ayns',
    createdTitle: 'Screeuagh curryr',
    createdSecretHint: "Copagh y secret shoh shoh — ta'n curryr ayn aynn aynn.",
    webhookUrl: 'URL Webhook',
    secretOnce: 'Secret (curryr aynn)',
    done: 'Jeant',
    fieldName: 'Ennym',
    fieldNamePlaceholder: 'm.sh. github-push',
    fieldDescription: 'Curt sheese',
    fieldDescriptionPlaceholder: 'Creydyck shoh webhook (optional)',
    fieldEvents: 'Eventyn',
    fieldEventsPlaceholder: 'curryr ayns, faagyl empty haggh ollou',
    fieldSkills: 'Scillyn',
    fieldSkillsPlaceholder: 'ennymyn skill curryr ayns (optional)',
    fieldDeliver: 'Curryr dy',
    fieldDeliverOnly: 'Curryr payload ayns',
    fieldPrompt: 'Cowrey',
    fieldPromptPlaceholder: 'Instrukshonylyr haggh yn agent tra shoh webhook fire (optional)',
    nameRequired: 'Ennym curryr',
    create: 'Curryr',
    creating: 'Curryr...',
    created: 'Curryr',
    createFailed: (detail: string) => `Failt dy curryr: ${detail}`,
    copy: 'Coip'
  },
  profiles: {
    close: 'Duny profaail',
    nameHint: 'Letherson, àireamhan, hyphens, foistreys.',
    title: 'Profaail',
    search: 'Shirrey profaail...',
    loading: 'Goll dy ghload profaail...',
    newProfile: 'Profaal noa',
    allProfiles: 'Ell profaail',
    showAllProfiles: 'Taish dy chooillagh ell profaail',
    manageProfiles: 'Stiureht profaail…',
    color: 'Dath…',
    autoColor: 'Automaitik',
    noProfiles: "Cha n'ell profaail dy etsoh.",
    selectPrompt: 'Taish profaal dy gwesk y dsheanamans.',
    refresh: 'Ùraich profaail',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Cashtyl dy ${name}`,
    actionsFor: name => `Akshenylyr haggh ${name}`,
    colorFor: name => `Dath haggh ${name}`,
    setColor: color => `Curryr dath ${color}`,
    refreshing: 'Profiles ayns nouee',
    default: 'cadjin',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'çhymmyl',
    defaultBadge: 'Cadjin',
    rename: 'Ath-ennym',
    renameMenu: 'Ath-ennym…',
    editSoul: 'Coir SOUL.md…',
    copySetup: 'Copagh setup',
    copying: 'Copagh...',
    modelLabel: 'Moddel',
    skillsLabel: 'Skeillyn',
    notSet: 'Cha nel set',
    soulDesc: 'Yn system prompt as persona instructions baked into shoh profile.',
    soulOptional: 'roghail',
    soulPlaceholder: mode => `Yn system prompt / persona haggh shoh profile.
Faagyl blank dy curryr ${mode} default.`,
    soulPlaceholderCloned: 'coipiet',
    soulPlaceholderEmpty: 'folley',
    unsavedChanges: 'Ath-shonnylyr cha nel save',
    loadingSoul: 'SOUL.md ayns lodal...',
    emptySoul: "Empty SOUL.md — t'ou curryr y persona...",
    saving: 'Vie...',
    saveSoul: 'Vie SOUL.md',
    deleteTitle: 'Screeu profil?',
    deleteDescPrefix: 'Shen yn screeu ',
    deleteDescMid: ' as screeu e ',
    deleteDescSuffix: ' direcroie. Cha nel shen ayns cummal ayns nane.',
    deleting: 'Screeu...',
    createDesc: "T'ad profilyn ayns OpenAmer timmyrraghtagh: config, cleayshyn, as SOUL.md dy chooilley.",
    nameLabel: 'Ainm',
    cloneFrom: 'Coipiey veih',
    cloneFromNone: 'Cracht (blank)',
    cloneFromDesc: 'Coipiey config, cleayshyn, as SOUL.md veih yn profil foillan taggart.',
    cloneFromDefault: 'Coipiey veih default',
    cloneFromDefaultDesc: 'Coipiey config, cleayshyn, as SOUL.md veih dty profil default.',
    invalidName: hint => `Ainm nea-vail. ${hint}`,
    nameRequired: "T'ainm gollrish.",
    creating: 'Cruthaile...',
    createAction: 'Crutha profil',
    renameTitle: 'Ainm nuad profil',
    renameDescPrefix: 'Ainm nuad yn direcroie profil as scriptyn wrapper erbee yn ',
    renameDescSuffix: '.',
    newNameLabel: 'Ainm noa',
    renaming: 'Ainm nuad...',
    created: 'Profil crutha',
    renamed: 'Profil ainm nuad',
    deleted: 'Profil screeu',
    setupCopied: 'Coipiet cummagh setup',
    soulSaved: 'SOUL.md vie',
    failedLoad: 'Cha dooar profilyn a lod',
    failedDelete: 'Cha dooar profil a screeu',
    failedCopy: 'Cha dooar cummagh setup a goipiey',
    failedLoadSoul: 'Cha dooar SOUL.md a lod',
    failedSaveSoul: 'Cha dooar SOUL.md a vie',
    failedCreate: 'Cha dooar profil a crutha',
    failedRename: 'Cha dooar profil a ainm nuad'
  },
  cron: {
    manage: 'Reir',
    showRuns: 'Taish troo',
    hideRuns: 'Follay troo',
    runHistory: 'Cooncey troo',
    actionsTitle: 'Gobbannau cron',
    resume: 'Pearsigh cron',
    pause: 'Cur cron pausing',
    resumeTitle: 'Pearsigh',
    pauseTitle: 'Cur pausing',
    triggerNow: 'Trog now',
    edit: 'Jey cron',
    deleteTitle: 'Cailleey cron job?',
    deleteDescPrefix: 'Nee ey dy gheurry mie dy daal',
    deleteDescSuffix: "dy bishon. Nee eh stop dy losht l'att.",
    deleting: 'Dy chailleey...',
    resumed: 'Cron pearsigh',
    paused: 'Cron pausing',
    triggered: 'Cron trogg',
    deleted: 'Cron cail',
    created: 'Cron crutht',
    blueprints: {
      failedLoad: 'Naa ee breidhtyn y laa',
      emptyTitle: 'Nyn ta breidhtyn a goll dy doo',
      emptyDesc: 'Nyn ta breidhtyn hona-uatromal a goll dy doo er y brooadal hinney.',
      tab: 'Plannyn',
      startFrom: 'Tossone dy',
      custom: 'Cliaghtey',
      subtitle: 'Automations ready-made',
      dialogDesc: 'Lhiat y details as schedule ee.',
      scheduleIt: 'Schedule ee',
      scheduling: 'Shiarail...',
      scheduled: 'Plann shiarailt',
      loading: 'Lodal plannyn...'
    },
    close: 'Dun cron',
    title: 'Obbyr shied',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Foddey obbyr cron...',
    loading: 'Lod obbyr cron...',
    states: {
      enabled: 'cummal',
      scheduled: 'shied',
      running: 'rit',
      paused: 'sheese',
      disabled: 'nea-chummal',
      error: 'earroo',
      completed: 'crink'
    },
    deliveryLabels: {
      local: 'Shoh yn desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Post-l'
    },
    scheduleLabels: {
      daily: 'Laagh',
      weekdays: 'Laa seachtain',
      weekly: 'Seachtainagh',
      monthly: 'Meeagh',
      hourly: 'Ooraagh',
      'every-15-minutes': 'Gollrish 15 myn',
      custom: 'Er-lheh'
    },
    scheduleHints: {
      daily: 'Gollrish laa a 9:00 AM',
      weekdays: 'Jelhein trooid Jeheiney a 9:00 AM',
      weekly: 'Gollrish Jelhein a 9:00 AM',
      monthly: 'Yn laa toshiaghtagh dy chooilley mee a 9:00 AM',
      hourly: 'Yn barr dy chooilley oor',
      'every-15-minutes': 'Gollrish 15 myn',
      custom: 'Syntaks cron ny çhengey nattyr'
    },
    days: {
      '0': 'Jedoonee',
      '1': 'Jelhein',
      '2': 'Jemayrt',
      '3': 'Jercean',
      '4': 'Jerdein',
      '5': 'Jeheiney',
      '6': 'Jesarn',
      '7': 'Domday'
    },
    dayFallback: value => `laa ${value}`,
    everyDayAt: time => `Shoh laa goll ${time}`,
    weekdaysAt: time => `Llaanys lhaa yn sheay ${time}`,
    everyDayOfWeekAt: (day, time) => `Shoh ${day} ec ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monthly ec laa ${dayOfMonth} ec ${time}`,
    topOfHour: 'Ec tossone gach ora',
    everyHourAt: minute => `Gach ora ec :${minute}`,
    newCron: 'Cron noa',
    emptyDescNew:
      'Skeeal prompt dy rinnagh ec cron expression. OpenAmer gaal dy rinnagh ee as cur y thieley ec y thieley toyndee.',
    emptyDescSearch: 'Gie y lhiat search query mooarer.',
    emptyTitleNew: 'Cha nel obban sceaaillit curragh',
    emptyTitleSearch: 'Cha nel matchyn',
    last: 'Yn thieley lhiat:',
    next: 'Yn thieley nyne:',
    noRuns: 'Cha nel rinnaghyn curragh',
    actionsFor: title => `Gobaillaghyn dy ${title}`,
    updated: 'Cron curragh',
    failedLoad: 'Faille dy lhoad cron jobs',
    failedUpdate: 'Faille dy update cron job',
    failedTrigger: 'Faille dy trigger cron job',
    failedDelete: 'Faille dy delete cron job',
    failedSave: 'Faille dy save cron job',
    editTitle: 'Coirrey obbyr cron',
    createTitle: 'Cron job noa',
    editDesc: 'Update y schedule, prompt, ny target delivery. Ta ny h-athchangyn curragh ec y rinnagh nyne.',
    createDesc: 'Skeeal prompt dy rinnagh automatically. Use cron syntax ny fraze natural myl "gach 15 minute".',
    nameLabel: 'Ennym',
    namePlaceholder: 'Briefing moid',
    promptLabel: 'Cowan',
    promptPlaceholder: 'Summarize my unread Slack threads as email me y top 5...',
    frequencyLabel: 'Fodjyn',
    deliverLabel: 'Curragh dy',
    deliverNeedsHomeChannel: 'cur chanal thie er yn toshiaght',
    modelLabel: 'Cummey',
    modelDefault: 'Default (muddel global)',
    customScheduleLabel: 'Schedule custom',
    customPlaceholder: '0 9 * * * ny weekdays ec 9am',
    customHint: 'Cron expression, ny frazean myl "gach ora" ny "weekdays ec 9am".',
    optional: 'Rooghail',
    promptRequired: 'Prompt curragh.',
    promptScheduleRequired: 'Prompt as schedule curragh.',
    scheduleRequired: 'Schedule curragh.',
    scriptOnlyEditHint: 'Obbyr script-yn (div phrompt AI). ID obbyr:',
    saveChanges: 'Save athchangyn',
    createAction: 'Crutal cron',
    tabs: {
      jobs: 'Obbyryn',
      blueprints: 'Plannyn'
    },
    runOk: 'Kiart',
    runFailed: 'Failleil'
  },
  artifacts: {
    search: 'Raam airdí...',
    refresh: 'Nooshtagh airdí',
    refreshing: 'Dy nooshtagh airdí',
    indexing: 'Indecksagh artifactyn seihllagh',
    tabAll: 'Kettle',
    tabImages: 'Dooorty',
    tabFiles: 'Feil',
    tabLinks: 'Keangyn',
    noArtifactsTitle: 'Nyn goraa airdí',
    noArtifactsDesc: 'Generated images as file outputs vell ymoo ayns shoh tra shoh sessionyn produce ee.',
    failedLoad: 'Naa ee airdí y laa',
    openFailed: 'Naa ee yn ossoil',
    itemsImage: 'dooorty',
    itemsLink: 'keangyn',
    itemsFile: 'feil',
    itemsGeneric: 'itemyn',
    zero: '0',
    colTitleLink: 'Bennyn ny keang',
    colTitleFile: 'Enm',
    colTitleDefault: 'Titl / enm',
    colLocationLink: 'URL',
    colLocationFile: 'Cos',
    colLocationDefault: 'Cynort',
    colSession: 'Seisiun',
    kindImage: 'Imagh',
    kindFile: 'Feil',
    kindLink: 'Keang',
    chat: 'Cowsley',
    copyUrl: 'Coppy URL',
    copyPath: 'Coppy cos',
    rangeOf: (start, end, total) => `${start}-${end} jeh ${total}`,
    goToPage: (itemLabel, page) => `Goll dy ${itemLabel} page ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Seisiun noa',
      skills: 'Comhreith',
      messaging: 'Teavah',
      artifacts: 'Tavell'
    },
    searchAria: 'Rann seisiyn',
    searchPlaceholder: 'Rann seisiyn…',
    clearSearch: 'Glanagh rann',
    dateDivider: {
      yesterday: 'Inne',
      thisWeek: 'Er-chooille as ayn saaweek',
      lastWeek: 'Laaweek goll dy',
      thisMonth: 'Er-chooille as ayn moo',
      today: "Ny s'leaie jiu"
    },
    noMatch: query => `Cha nel sessionyn match “${query}”.`,
    results: 'Eiyrtyssyn',
    pinned: 'Crochey',
    sessions: 'Sessioonyn',
    cronJobs: 'Obbyryn cron',
    groupAriaGrouped: 'Curragh sessionyn myl list ayns shen',
    groupAriaUngrouped: 'Roie seishyn er workspace',
    showProjects: 'Sheeagh projectyn',
    showSessions: 'Sheeagh seishyn',
    groupTitleGrouped: 'Neu-roie seishyn',
    groupTitleUngrouped: 'Roie er workspace',
    allPinned: 'Ta ooilley shoh pinned. Unpin doo chat dy sheeagh eh ayns recents.',
    shiftClickHint: 'Shift-click doo chat dy pinned',
    noWorkspace: 'Cha nel workspace',
    noProject: 'Cha nel project',
    projectEmpty: 'Cha nel seishyn gys hed',
    noSessions: 'Cha nel seishyn gys hed',
    projects: {
      sectionLabel: 'Projectyn',
      newButton: 'Project noa',
      createTitle: 'Project noa',
      createDesc: 'Ainmney workspace as cur foddey ayns un nane jeh.',
      renameTitle: 'Ainmney project ayns noa',
      addFolderTitle: 'Cur foddey',
      namePlaceholder: 'm.s. Skunkworks',
      foldersLabel: 'Foddey',
      ideaLabel: 'Myghin',
      ideaPlaceholder: "Cre t'eh shoh project foast? (saved dy IDEA.md)",
      ideaGenerate: 'Gyn myghin',
      ideaGenerating: 'Gyn…',
      ideaShuffle: 'Covest clowanyn',
      noFolders: 'Cha nel foddey currit gys hed.',
      addFolder: 'Cur foddey',
      primaryBadge: 'primaragh',
      removeFolder: 'Tilley',
      create: 'Cruthaa',
      menu: 'Gniomhyn project',
      menuRename: 'Ainmney ayns noa',
      menuAppearance: 'Bwaid',
      noColor: 'Cha nel dath',
      menuAddFolder: 'Cur foddey',
      menuSetActive: 'Cur gys active',
      menuDelete: 'Screeu',
      reveal: 'Sheeagh ayns foddey',
      copyPath: 'Coip path',
      removeFromSidebar: 'Follag veih sidebar',
      createFailed: 'Cha row cre project',
      staleBackend:
        'Update the OpenAmer backend dy cruthaa projectyn — ta dty backend ayns aoid nish shen desktop app (Settings → Updates → Backend).',
      deleteConfirm: 'Shen tilgey yn project saved veih OpenAmer. Files, git repos, as worktrees dy bragh untouched.',
      startWork: 'Worktree noa',
      newWorktreeTitle: 'Worktree noa',
      newWorktreeDesc: 'Ainmney yn brannag son shoh worktree.',
      branchPlaceholder: 'm.s. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Lioar brannagyn…',
      baseBranchNone: 'Cha vel brannagyn lhiat',
      startWorkFailed: 'Cha row cre worktree',
      convertBranch: 'Convert doo brannag…',
      convertBranchTitle: 'Convert doo brannag',
      convertBranchDesc: 'Fosgail brannagyn checked-out, ny cruthaa worktree son brannag saagh.',
      convertBranchPlaceholder: 'Lioar brannagyn…',
      convertBranchInstead: 'Convert doo brannag voyllagh',
      branchOpenExisting: 'fosgail',
      branchSwitchHome: 'arraghey thie',
      branchCreateWorktree: 'worktree noa',
      branchesLoading: 'Loodal brannagyn…',
      noBranches: 'Cha vel brannagyn lhiat',
      removeWorktree: 'Tilley worktree',
      removeWorktreeFailed: 'Cha row eh dy scroosey obbyr (faaghtyn gyn cur stiagh?)',
      removeWorktreeConfirm:
        'Scroose eh veih git (scriosney cooyrt y obbyr; bee’n banglan er), ny follaghey yn lane voish y barrabyl-hayrn as faaghey yn obbyr er y disk.',
      removeWorktreeDirty:
        'Ta faaghtyn gyn cur stiagh ayns y cooyrt obbyr shoh. Scryss eh dy niartal (cur ass ny faaghtyn shen), ny follaghey yn lane as freayll eh er y disk.',
      forceRemove: 'Scryss dy niartal',
      enter: label => `Fosgail ${label}`,
      reorder: label => `Reih reesht ${label}`,
      toggle: label => `Sionnag ${label} seshoonyn`,
      back: 'Ooilley ny projectyn'
    },
    newSessionIn: label => `Sheshyn noa ayns ${label}`,
    showMoreIn: (count, label) => `Taishbyr ${count} ny smoo ayns ${label}`,
    loading: 'Laadey…',
    loadMore: 'Laad ny smoo',
    loadCount: step => `Laad ${step} ny smoo`,
    row: {
      pin: 'Pinneil',
      unpin: 'Jee-phinneil',
      copyId: 'Cooip ID',
      export: 'Exporrt',
      branchFrom: 'Banglane',
      rename: 'Aa-enmys',
      archive: 'Tashtee',
      newWindow: 'Uinnag noa',
      hideTabBar: 'Follaghey barrey tab',
      openInNewTab: 'Fosley ayns tab noa',
      openInSplit: 'Fosley ayns scoltey',
      copyIdFailed: 'Cha voddagh coipail ID seshoon',
      actionsFor: title => `Gnimh son ${title}`,
      sessionActions: 'Gnimh seshoon',
      sessionRunning: 'Seshoon roie',
      needsInput: 'Feme er dty chur stiagh',
      waitingForAnswer: 'Fuirriagh son dty ansoor',
      finishedUnread: 'Criojit — neu-lhaiht',
      backgroundRunning: 'Obbyr choonraa roie',
      handoffOrigin: platform => `Currit harrish veih ${platform}`,
      ownedByProfile: profile => `Proffil: ${profile}`,
      renamed: 'Aa-enmyssit',
      renameFailed: 'Aa-enmys er-shaghryn',
      renameTitle: 'Aa-enmys seshoon',
      renameDesc: 'Cur ennym cooinaghtagh er y chooish shoh. Faag follym dy ghlanney.',
      untitledPlaceholder: 'Seshoon gyn ennym',
      untitledChat: id => `Cooish ${id}`,
      ageNow: 'nish',
      ageDay: 'l',
      ageHour: 'o',
      ageMin: 'm'
    }
  },
  composer: {
    message: 'Goll',
    placeholderStarting: 'Curtee OpenAmer...',
    placeholderReconnecting: 'Ellan reimkeetagh dy OpenAmer…',
    placeholderFollowUp: 'Cur goll dy freaghty',
    startVoice: 'Toshooil cairgay taal',
    queueMessage: 'Cur goll er roscood',
    steer: 'Treoroo y rie yn keagh',
    stop: 'Stopp',
    send: 'Cur',
    speaking: 'Cayttyn',
    transcribing: 'Transcribeaagh',
    thinking: 'Smyghtyn',
    muted: 'Mute',
    listening: 'Eishtyn',
    muteMic: 'Mute y mic',
    unmuteMic: 'Unmute y mic',
    queueSendNext: 'Ar ny leah',
    queueSend: 'Cur',
    queueDelete: 'Scrios',
    queueResume: 'Poursaigh',
    queueResumeTip: 'Paued le Stop — poursaigh cur na lairyn aaragh',
    queueStuckTitle: 'Teist aaragh nár chreagh',
    queueStuckBody: "Do b'ole lair aaragh dy goll dy chreagh. Taa eh ginn aaragh fo gual — feall a chreagh ry-Rees.",
    previewUnavailable: 'Réamhexhey ná urragh',
    dictating: 'Ag clymre',
    preparingAudio: 'Ag ullamh clooie',
    speakingResponse: 'Ag freaghty freh',
    readingAloud: 'Ag leaynoo magh',
    themeSuggestions: 'Eishtynyn theme desktop',
    noMatchingThemes: 'Ná tha theme a mhaghtey.',
    themeTryPre: 'Feall',
    themeTryPost: '.',
    attachLabel: 'Ceangal',
    files: 'Feilan…',
    folder: 'Faldyr…',
    images: 'Imáigh…',
    pasteImage: 'Cree skeallagh',
    promptSnippets: 'Frazz galloc…',
    tipPre: 'Tip: clowr',
    snippetsTitle: 'Frazz galloc',
    snippetsDesc: 'Freacht toscee reiy to cur yn chreestir.',
    dropFiles: 'Buail files coueh',
    dropSession: 'Leih to chevaal y chat shen',
    snippets: {
      codeReview: {
        label: 'Scrutiny code',
        description: 'Scrutiny y laat reyth son rey goll dy haaich, gollreyn ed ny tesscuryn.',
        text: 'Freich scrutiny shen son buggan, ardhynney, ny tesscuryn.'
      },
      implementationPlan: {
        label: 'Plan implementshon',
        description: 'Freigh aas kyndaan dy goll code as y diff goll dy gree.',
        text: 'Freich plan implementshon goll reyth er dy goll code.'
      },
      explainThis: {
        label: 'Feur shen',
        description: 'Goll er dy vel shoh code ny lhiat as cur link dy phapyryn key.',
        text: "Freich feur koudrey ny shoh bee 's war les files y ard-ooill."
      }
    },
    wakingProfile: profile => `Dooisaghey ${profile}…`,
    newSessionPlaceholders: [
      'Cre ta shin troggal?',
      'Cur obbyr da OpenAmer',
      'Cre ta er dty aigney?',
      "Cur sheeley er ny t'ou laccal",
      'Cre lhisagh shin greimmey?',
      'Cur feysht er nhee erbee',
      'Toshiaght lesh kione-erragh'
    ],
    followUpPlaceholders: [
      'Cur eiyrtys',
      'Cur tooilley fys',
      'Cur sheeley er yn aghin',
      "Cre'n shen ny y thalloo?",
      'Jiggey eh',
      'Cur eh ny lhiat',
      'Skeeal ny goll er'
    ],
    stopListening: 'Ystop yn lisnag as cur',
    stopShort: 'Stad',
    endConversation: 'Cur cranagh goll',
    endShort: 'Cur cranagh',
    stopDictation: 'Ystop dikshoon',
    transcribingDictation: 'Taa dikshoon er transcription',
    voiceDictation: 'Dikshoon goll',
    speakReplies: 'Lioo aithylynn',
    stopSpeakingReplies: 'Ystop lioo aithylynn',
    lookupLoading: 'Taa eh er lhiat…',
    lookupNoMatches: 'Cha nel nish.',
    lookupTry: ' laa',
    lookupOr: 'ny',
    commonCommands: 'Oieynyn cooaragh',
    hotkeys: 'Keeyn shamyr',
    helpFooter: 'cur y phanell lan er · backspace dy ystop',
    commandDescs: {
      '/help': 'list lan dy oieynyn + hotkeys',
      '/clear': 'toshiu seshoon noa',
      '/resume': 'goll er seshoon shenn',
      '/details': 'rishtyl lhiat transcription',
      '/copy': 'copay y lhiat ny message lhiat',
      '/quit': 'cur OpenAmer dy ystop'
    },
    hotkeyDescs: {
      'composer.mention': 'cur reference dy phapyryn, folderyn, urls, git',
      'composer.slash': 'palette slash command',
      'composer.help': 'y chooaragh shoh (delete dy ystop)',
      'composer.sendNewline': 'cur · Shift+Enter dy lhiat rish',
      'composer.sendQueued': 'cur y turn next',
      'keybinds.openPanel': 'oll shortcuts keyboard',
      'composer.cancel': 'cur popover dy ystop · cancel run',
      'composer.history': 'cykl popover / stoyr'
    },
    attachUrlTitle: 'Cur URL er',
    attachUrlDesc: 'Taa OpenAmer goll dy fhiaghey y phagyn as cur eh mychree dy y turn shoh.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Cur y full URL, m.sh. ',
    attach: 'Cur er',
    queued: count => `${count} Ayns kew`,
    queuedPaused: count => `${count} Ayns kew — pausit`,
    attachmentOnly: 'Turn attachment-only',
    emptyTurn: 'Turn gollagh',
    attachments: count => `${count} ceangal${count === 1 ? '' : 's'}`,
    editingInComposer: 'Editing aayl composer',
    editingQueuedInComposer: 'Editing turn queued aayl composer',
    queueEdit: 'Coirrymmyrk',
    previewLabel: label => `Roie-hoilshaghey ${label}`,
    couldNotPreview: label => `Cha nel preview ${label} available`,
    removeAttachment: label => `Cur ${label} dy ystop`,
    url: 'URL…',
    tipPost: ' dy cur reference dy phapyryn inline.',
    promptLab: {
      title: 'Laboratoir prompt',
      description: 'Shyrrey, fureed dy topick, or shav adde prompts.',
      searchPlaceholder: 'Shoh prompts',
      saved: 'Prompts shav',
      savedEmpty: 'Prompts shav as yiagh',
      topicsTitle: 'Topicks',
      showLess: 'Cur leih',
      showMore: 'Cur mie',
      filterAll: 'Oll',
      filterCore: 'OpenAmer',
      filterOwn: 'My',
      empty: "Cha'r prompt dy goll",
      emptyHint: 'Toghee topick aragh ort, or glenn y shyrrey.',
      newPrompt: 'Prompt noa',
      newPromptTitle: 'Teitl',
      newPromptBody: 'Text prompt myr [placeholders]',
      savePrompt: 'Shav prompt',
      cancelPrompt: 'Cuir as leeh',
      bookmark: 'Cuer prompt',
      unsavePrompt: 'Shoh cueir',
      removePrompt: 'Duffic prompt',
      suggestedByCore: 'Mollt vun ryht OpenAmer',
      createdByYou: 'Chreayt liat',
      insertHint: 'air prompt, cur e ayn y composaid',
      topics: {
        analyze: 'Anallyze',
        ask: 'Fenee',
        assist: 'Kione',
        followUp: 'Yn-curragh',
        code: 'Cood',
        create: 'Curragh',
        edit: 'Skeeal',
        learn: 'Ynnsagh',
        optimize: 'Optymize',
        personalize: 'Persoonalyze',
        prepare: 'Shaghtey',
        troubleshoot: 'Skeeal'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Curragh AI-assistee analysis dy lhiat manual analysis son [purpose]: taighey, brishtyn, as bee yn curragh vel winner son cree.',
          title: "Curragh AI d'manual analysis"
        },
        'compare-options': {
          body: 'List pros as cons dy [Option A] as [Option B] son [project] er yn criteria, as cur recommendation as yn reason.',
          title: 'Curragh options A as B'
        },
        'compare-history': {
          body: 'Curragh cooish [projects or approaches] er [time range] as cur yn leshyn',
          title: 'Curragh performance shenn'
        },
        'summarize-differences': {
          body: 'Summarize yn differencean key rhyn [tool 1] as [tool 2] son [use case] ayns table: capability, cost, effort, risk.',
          title: 'Summarize differencean tool'
        },
        'root-cause': {
          body: 'Analyze [symptom] as cur root cause dy lhiat side effect. Son hypothesis, cur yn check dy falsify it.',
          title: 'Cur cause dy lhiat symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define yn measurement dy prove or disprove it, as cur yn number.',
          title: 'Cur claim dy measurement'
        },
        'clarify-scope': {
          body: 'Raish shoh [task], kione mysse five questions dy change yn design.',
          title: 'Clarify raish curragh'
        },
        'challenge-assumptions': {
          body: 'List goll dy ghooilley ech ayns [area]. Cur sonnrey er cooilley ayns ta yn lhiathey as er cooilley ayns ta yn goll dy ghooilley.',
          title: 'Nooill ghooilley cheimnigh'
        },
        'whats-missing': {
          body: 'Cad ta missie ayns y shoh dy cred [goal] yn complete? Ainm gollan ayns lhiathey, tesh, doca agus keemyn arragh dy fe separate.',
          title: "Cad ta c'yr missie cudda"
        },
        'decision-record': {
          body: "Scrud decishoon gorr dy [decision]: c'oontext, optionyn yn consideret, decish, consequenceyn, agus cad a chuir e aynt y comhair.",
          title: 'Scrud decishoon'
        },
        'second-opinion': {
          body: "Goll as scrudyer skeptic ayns [plan or code]. C'ait a choudagh shoh dy bragh, agus cad ta yn guard shoh as cost e naa aynt er?",
          title: 'Hole opinion ayns lhaa'
        },
        'plan-my-day': {
          body: 'Sort obyr yn fosheet ayns y phroject shoh dy goll as impact, as taak yn tree redan ayd shou shol shem, as yn laa er goll dy ghooilley.',
          title: 'Plan my laa'
        },
        'summarize-thread': {
          body: "Goll shoh conv'ersaishoun: decishoon yn tynney, cwestiynyn fosheet, agus cad a dy happen nesht. Coinnit fo 150 focal.",
          title: 'Goll shoh chuan'
        },
        'draft-reply': {
          body: "Drafta freagey ayns [message] ayns my laa: gorr, feal, gyn filler. Ainm y redane ayd ta mee c'yr goll dy goll roo.",
          title: 'Drafta freagey'
        },
        checklist: {
          body: 'Cur [goal] ayns checklist ayns oard, as ta step lhiathey ayns goll dy ghooilley, chammah nagh marroo redan dy goll dy ghooilley.',
          title: 'Cur shoh ayns checklist'
        },
        'meeting-notes': {
          body: "Cur shoh nota as obyr goll, as taak leshyn as leshyn nesht, as taak shoh ta c'yr c'urrys.",
          title: 'Nota as obyr'
        },
        'resume-work': {
          body: "Lagh stait y phroject shoh as innsaa dy chooilley c'ait a stop again, cad ta lhiathey, as yn aon leshyn nesht.",
          title: "Poursh c'ait a stop again"
        },
        'find-open-todos': {
          body: 'Shirrh y phroject shoh son TODO, FIXME as còda lhalf-ynney, as taak shoh as risk dy fagail ayd.',
          title: 'Findshee fosheityn'
        },
        'recap-session': {
          body: "Goll y shoh leshyn dy [topic]: cad ta chynkyn er disc, cad ta claimet ynly, agus cad ta c'yr goll dy lhiathey.",
          title: 'Goll y shoh leshyn'
        },
        'catch-up-changes': {
          body: "Taak dy chooilley cad ta chynkyn ayns y repo shoh er [date or commit], as taak yn c'hang separate etree dy chynkyn behaviour as refactors as formating.",
          title: 'Curragh y chanyshen'
        },
        'restore-context': {
          body: "Asleegh my choontestagh son [task] ass y repo as y nooten: cree ny obbyr, kia chovvaa eh cur er-test, as crai t'eh cur lhiat.",
          title: 'Asleegh my choontestagh'
        },
        'code-review': {
          body: 'Review y chanyshen current son regressions, edge cases curred as testyn curred. Cur report dy severity, lessee y file as y lynn.',
          title: 'Review code'
        },
        'implementation-plan': {
          body: 'Screeu plan curail bwaagh raish ny code: fileyn, orrylaa ny chanyshen, risgan, as kia cur er-verifyt gach step.',
          title: 'Plan curail'
        },
        'explain-this': {
          body: 'Explain kia dree eh shoh as cur curragh dy y fileyn kione: entry point, data flow, as y part ny nish-obbyr.',
          title: 'Explain y code shoh'
        },
        'write-tests': {
          body: "Screeu y testyn t'eh curred, lhiat yn ynnyne t'eh failly raish y fix. Cur ad er-run as cur y output dy ve lhiat.",
          title: 'Screeu y testyn curred'
        },
        'find-bug': {
          body: 'Find kia vel [symptom] happen. Cur hypothesis aynnyne, prove ny kill eh lessee measurement, as ny shoh cur chanyshen dy y code.',
          title: 'Find y bug'
        },
        'tighten-diff': {
          body: "Cur y chanyshen shoh dy y smallest diff t'eh solve y problem. List kia vel oo cur curred as kia why.",
          title: 'Cur y diff beg'
        },
        'scaffold-feature': {
          body: "Scaffold [feature] end to end: data model, entry point, testyn as docs. Cur ennym dy gach file t'oo screeu.",
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Screeu README son project shoh: cree ny obbyr, kia cur eh er-run, kia cur er-verifyt, as y limits curred.',
          title: 'Screeu y README'
        },
        'api-endpoint': {
          body: 'Cur endpoint son [resource]: route, validation, error cases as test son gach case. Cur patterns existing.',
          title: 'Cur endpoint'
        },
        'ui-component': {
          body: 'Build [component] lessee primitives existing: states son loading, empty, error as full, as keyboard access.',
          title: 'Troyd y component UI'
        },
        'sample-data': {
          body: 'Crou data sample realistic son [entity]: 20 raeney a choudley ny casedan oar a chaar da y UI survive.',
          title: 'Crou data sample'
        },
        'rename-across': {
          body: 'Reyrn [old name] dys [new name] aynt dy goll eh, ag includey tests, docs as config. Taal y leistyr a roaibh editing.',
          title: 'Reyrn myrslane y codebase'
        },
        'extract-function': {
          body: "Tar [block] ayns feanction a chur nenn ayn, les y test. Coinn y clystaghyr ynydd as cur taal c'reagh y nenn.",
          title: 'Tar feanction'
        },
        'migrate-api': {
          body: 'Imreir [call site] dys [new API]. Coinn y leistyr dy goll clystaghyr as claar goll dy goll les y test.',
          title: 'Imreir dys y API noa'
        },
        'update-deps': {
          body: 'Soorrey [dependency] dys y version compatibyl noa, cur y checks, as cur shilley creaghaneaght ayns y diff a chreagh eh.',
          title: 'Soorrey dependencies'
        },
        'format-pass': {
          body: 'Cur y formateyr er [path] myr a commit separate dy choghy yn troyd as yn gleann. Preev y diff dy ben format only.',
          title: 'Pass format only'
        },
        'tour-codebase': {
          body: "Cur my dy goll tour linnagh y codebase shoh: y five feilan a dreills da y most d'e, myr y royr myrraid, les y un vrynnagh each.",
          title: 'Tour y codebase'
        },
        'teach-concept': {
          body: 'Cur my dy goll [concept] ayns taa dy goll a dy goll dy [related thing], les y un shampley oolit as y un trap.',
          title: 'Cur my dy goll y concept'
        },
        'trace-dataflow': {
          body: "Track [value] o shen taa da d'enter y system dys taa da ve storit as renderit. Ainm each hop les y feil as y feanction.",
          title: 'Track y flow data'
        },
        'quiz-me': {
          body: "Ceist my er [topic] les five ceistyn a chreaghyn dy hyndey, as cur myrys dy cheshtyn a v'n miss.",
          title: 'Ceist my'
        },
        'reading-list': {
          body: 'Cur my dy goll leistyr linn ghooer er [topic]: y prenn-choonceys a roaibh, son each un creagh da freh as creagh da nyn.',
          title: 'Cur leistyr linn'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] as ainm y three costs as ooish ayns coinn ooissyn. Cur neen nea chyn daa gys y measurement a ve troyd mar gys ayd.',
          title: 'Profile y path teth'
        },
        'reduce-tokens': {
          body: 'Giare letheh cost token [greimmey ny aghin] gyn coayl ny ayrnyn ta caghlaa yn ansoor. Taishbyr y roish as y lurg.',
          title: 'Cur sheese cost token'
        },
        'cache-plan': {
          body: 'Kiarail y cache son [eam]: yn ogher, neuvalidaghey, gaue shennid as y trial ta prowal nagh vod lhaih shenn taghyrt.',
          title: 'Currygloo cache'
        },
        'query-tuning': {
          body: 'Currygloo [query] ny sheynee as curryloo y phlan raad as ny lhiatie. My cha nel y phlan ec y change, yllagh shen as stop.',
          title: 'Skeeal y query'
        },
        'bundle-size': {
          body: 'Curryloo dy vel [bundle] currylooe by [size] as curryloo eh shen cha nel y gionnaghey ec y change. Curryloo y differen size.',
          title: 'Curryloo y bundle'
        },
        'set-tone': {
          body: 'As shen ny lhiatie, curryloo y faraght ayns [tone, e.g. blunt and short]. Curryloo code as commits ayns English.',
          title: 'Curryloo y tone'
        },
        'set-format': {
          body: 'Curryloo y result ny shenny, as curryloo triey lhiatie currylooe. Cha nel preamble, cha nel summary ec y vone.',
          title: 'Curryloo y format faraght'
        },
        'define-boundaries': {
          body: 'Curryloo y rishaghtyn shoh son project shen: curryloo [do this] ny sheynee, cha nel [do that] ny sheynee. Curryloo ad cha nel askyn currylooe.',
          title: 'Curryloo do as do not'
        },
        'remember-context': {
          body: 'Curryloo shen as durable context: [fact]. Curryloo eh ayns future sessions cha nel askyn.',
          title: 'Curryloo y context shen'
        },
        'explain-my-style': {
          body: 'Lhig my last messages as curryloo my working style ayns five points, as curryloo dy vel shoh dy change dy fit eh.',
          title: 'Lhig my style'
        },
        'release-checklist': {
          body: 'Curryloo y release checklist son [version]: curryloo dy vel verified, curryloo dy vel ships, curryloo dy vel announced, as y rollback trigger.',
          title: 'Rolley sheckal son lhieggan'
        },
        'migration-plan': {
          body: 'Curryloo y migration plan son [change]: order dy steps, curryloo dy vel runs twice safely, as curryloo dy vel verify each stage.',
          title: 'Plean arraghey'
        },
        'test-plan': {
          body: 'Curryloo y test plan son [feature]: y cases dy vel matter, one test each, as curryloo dy vel write first.',
          title: 'Plean trial'
        },
        'risk-register': {
          body: 'Curryloo y risks dy [plan] with likelihood, impact as y cheapest early signal son each.',
          title: 'Reggish gaue'
        },
        'rollback-plan': {
          body: 'Curryloo y rollback plan son [change]: exact steps back, curryloo dy vel data must be preserved, as curryloo dy vel prove y rollback worked.',
          title: 'Plean aachass'
        },
        'debug-repro': {
          body: 'Curr y choillishyn jeughey dy [bug] as cur eh dy sheylynn. Cha nel y chlooddyr dy goll dy lhiat tra dy vel y choillishyn reliable.',
          title: 'Curr choillishyn'
        },
        'read-stacktrace': {
          body: 'Lhig y stack trace shoh, cur ennym dy y phrammagh shennagh dy vel eh ynane, as cur dy lhiat tra vel y cod ynay.',
          title: 'Lhig y stack trace'
        },
        'flaky-test': {
          body: 'Curdyr y fadyn dy vel [test] flaky: vel eh timing, state shared ny y thalloo? Cur y feylaa, as shennagh cur y chlooddyr.',
          title: 'Curdyr test flaky'
        },
        'env-diff': {
          body: 'Cur y thalloo tra dy vel [thing] nyrtagh er y thalloo tra dy vel eh faillynn: versions, paths, env vars, permissions.',
          title: 'Curdyr thallooyn'
        },
        'recover-state': {
          body: 'Ta y state shoh brisht: [symptom]. Curdyr tra dy vel shennagh, cur eh dy backup, as shennagh cur y chlooddyr lendyrt.',
          title: 'Curdyr state brisht'
        }
      }
    }
  },
  statusStack: {
    dismiss: 'Dìor',
    coding: {
      title: 'Crann-obair',
      noBranch: 'Kreed yn aid',
      detached: 'air an dealaigh',
      clean: 'Glan',
      review: 'Lèigh',
      close: 'Dùn',
      openChanges: 'Fosgladh atharrachaidhean',
      openFile: 'Fosgladh faaile',
      stage: 'Cuir an stàir',
      unstage: 'Cuir dì-àn stàir',
      stageAll: 'Cuir gach rud an stàir',
      viewAsTree: 'Fis mar chrann',
      viewAsList: 'Fis mar liosta',
      revert: 'Cuir ar ais',
      revertAll: 'Cuir gach rud ar ais',
      revertConfirm:
        'Til cuil cho atharrachaidhean an fhaidil seo agus athair e go stàit an tairis? Ní féidir seo a chur ar ais.',
      revertAllConfirm:
        'Til cuil cho gach atharrachadh agus athair na faidmean go stàit an tairis? Ní féidir seo a chur ar ais.',
      staged: 'Pàrtait',
      noChanges: 'Cha athruithe',
      notRepo: 'Cha shoorree a stôr git',
      noDiff: 'Cha chdif dy churra',
      scopeUncommitted: 'Neo-chommite',
      scopeBranch: 'Brann',
      scopeLastTurn: 'Kione',
      commitAndPush: 'Commit agus Push',
      generateCommitMessage: 'Generaait message commit',
      stopGenerating: 'Stur generaait',
      createPr: 'Cruthaigh PR',
      openPr: 'Foslow PR',
      ghMissing: 'Stallaugh an GitHub CLI (gh) agus claugh a-stigh dy foslow PRs',
      agentShip: 'Cuire roimpe OpenAmer dy foslow PR',
      agentShipPrompt:
        'Scruthaigh na hathruithe reo, commit iad le message conventional-commit soilleir, push an brann, agus foslow pull request.',
      newBranch: 'Brann noa',
      worktrees: 'Sgillean obair',
      changed: count => `${count} caghlaait`,
      ahead: count => `${count} er toshiaght`,
      behind: count => `${count} er jerrey`,
      commit: 'Cur stiagh',
      commitPlaceholder: 'Message (⌘↵ dy commit)',
      branchOffFrom: base => `Branch noa ass ${base}`,
      switchTo: branch => `Cur ${branch} er`,
      switchFailed: branch => `Cha nel switch dy ${branch} available`
    },
    agents: 'AgENTS',
    running: 'Goll',
    background: count => `${count} Coor`,
    subagents: count => `${count} Fo-ghienteyder${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taskyn ${done}/${total}`,
    stop: 'Stad',
    exit: code => `foggyl ${code}`
  },
  updates: {
    stages: {
      idle: 'Gar-mann…',
      prepare: 'Gar-mann…',
      fetch: 'TaBIOS dy goll dhe downloading…',
      pull: 'TaIOS dy gh clos…',
      pydeps: 'TaIOS dy chruth…',
      update: 'TaBIOS dy cheart `OpenAmer`…',
      rebuild: 'TaBIOS dy doiley cliar deiseal…',
      restart: 'TaBIOS dy restarts `OpenAmer`…',
      done: 'Ta cheartyn chruthyn',
      manual: 'Cheart bho do termainal',
      guiSkew: 'Cheart y chliar deiseal',
      error: 'Ta cheart pauvaid'
    },
    checking: 'Shohaghagh son cheart…',
    checkFailedTitle: 'Ny’ur ad y kree dy cheard',
    tryAgain: 'Feallt eyle',
    notAvailableTitle: 'Nyeer hain bior sheante',
    unsupportedMessage: 'Ni ell y golladick shoh dy cheart seh lane ayn stiagh.',
    connectionRetry: 'Ceheck y che connetion as feallt eyle.',
    latestBody: 'Ta do cheann as laaig dy goll.',
    latestBodyBackend: 'Ta y backend dy goll y cheann as laaig.',
    allSetTitle: 'Ta goll dy lane',
    availableTitle: 'Ceart nyeu bior sheante',
    availableBody: 'Ta version ëaghtyr OpenAmer réidh dy chloi.',
    availableTitleBackend: 'Ta ëaghtyr ùshlàidh ann',
    availableBodyBackend: 'Ta version ëaghtyr ùshlàidh backend OpenAmer ceangailt réidh dy chloi.',
    availableBodyNoChangelog: 'Ta version ëaghtyr réidh. Cha nel notân-láthair sceeayll ann son y chloiaghys seo.',
    updateNow: 'Cloi anois',
    maybeLater: 'Foslay cud odd',
    manualTitle: 'Cloi oo terminal',
    manualBody: 'Chlooii OpenAmer oo line commant, mar y goll dy chloi eisht da-gniyagh yn doo. C-paich eh:',
    manualPickedUp: 'Ta OpenAmer dy gickcym y version ëaghtyr ayn tro le timeshan dy hauysht eh.',
    guiSkewTitle: 'Cloi yn feishem desktop',
    guiSkewBody:
      'Ta an backend ëaghtyr, b’ cha raibh y package feishem desktop cangiyn. Cloi ny reinstall y feishem desktop OpenAmer (AppImage / .deb / .rpm) dy goll dit.',
    copy: 'Coppy',
    copied: 'Coppyeit',
    done: 'Tra mar ve',
    applyingBody:
      "Ta'n updateyder OpenAmer goaill y stiurey ayns e uinnag hene as t'eh osley OpenAmer reesht dy hene-obbragh tra t'eh jeant. Ny jean OpenAmer y osley reesht oo hene choud's t'eh goaill yn update.",
    applyingBodyBackend:
      'Ta an backend remote dy chur an ëaghtyr eisht dy siorradh. Ta OpenAmer dy reconnect ayn gyereagh tra ve, as ve ayn reesht.',
    applyingClose: 'Ta y fwindow seo dy dúnadh fad le reih y chloi, as tra ve, dy hauysht OpenAmer ayn reesht.',
    errorTitle: 'Cha chloaig an ëaghtyr',
    errorBody: 'Ná hob — cha raibh aon rud caillt. Fargeil dy chloi ayn annois.',
    notNow: 'Cha n-anois',
    applyStatus: {
      preparing: 'Ag ùphradh an fho-ghloie…',
      pulling: 'An fho-ghloie ag ùphradh…',
      restarting: 'An fho-ghloie a-at-restartaidh dy charga yn ùphradh…',
      notAvailable: 'Chut sta co a ùphradh ann airson an fho-ghloie seo.',
      failed: 'Chaplotaig an ùphradh air an fho-ghloie.',
      noReturn: "Chood e ar-lin an fho-ghloie. B'fhéidir nár chríochnaig an ùphradh — check out host an fho-ghloie."
    },
    appErrors: {
      updateLocked:
        "Cuireadh an ùphradh stad: tha uinneag eile OpenAmer no terminal a' ruadh `openamer` a' coinniú an stáit seo foshlidh. Dún e agus ath-choill.",
      updateFailed:
        "Chríochnaig an ùphradh. Chan eil reddyn a chaille — cha'n rinneadh aon rud a chailleadh. Féidir leat ath-choill a ghrinn."
    },
    moreChanges: count => `+ ${count} atharragh eile${count === 1 ? '' : 's'} cait.`
  },
  install: {
    stageStates: {
      pending: 'Ar feitheamh',
      running: 'Ag stáidú',
      succeeded: 'Maine',
      skipped: 'Skoite',
      failed: 'Chaplotaig'
    },
    oneTimeTitle: 'Ta OpenAmer eeding stáid aon-uair',
    installCommand: 'Lòir stáidú',
    copyCommand: 'Lòir chopy',
    viewDocs: 'Heor doiciméid stáidú',
    installTo: 'Baa stáididh ann:',
    retryAfterRun: 'Rinn mi e — ath-choill',
    setupChoiceTitle: 'Bunaidh OpenAmer Desktop',
    signInIncomplete: 'Dúnadh an gloine logála isteach roimh do chríochnú an fioraithe.',
    tokenTitle: 'Token na seisiúine',
    tokenDesc: 'Cuir token na seisiúine ó chomhad .env an cheata thall isteach.',
    pasteSessionToken: 'Cuir token na seisiúine isteach',
    incompleteSignInTest: 'Logáil isteach roimh an cheata atá faoi choscáil OAuth a thástáil.',
    incompleteTokenTest: 'Cuir token na seisiúine isteach roimh an cheata seo a thástáil.',
    testConnection: 'Tástáil an cheangal',
    applyRemote: 'Cuir i bhfeidhm agus athcheangail',
    backToSetup: 'Ar ais',
    failedTitle: 'Theip ar an tsuiteáil',
    settingUpTitle: 'Ag réidhúrt Agent OpenAmer',
    finishingTitle: 'Ag críochnú',
    failedDesc:
      'Theip ar chéad cheist de na céimeanna suiteála. Ar Windows, féadfar é seo tarlaí má tá clár eile de OpenAmer CLI nó de OpenAmer deisce ann. Stop aon chlár OpenAmer atá ar siúl, agus bain triail eile as. Seiceáil na sonraí thíos nó an logáil deisce chun an tránscriotu iomlán a fheiceáil.',
    activeDesc:
      'Is socraí aon-uair a seo. Tá an suiteálaí OpenAmer ag íslíadh spleis agus ag cumhrú do rinn. Tógfaí na tosuithe eile an chéad bhealach seo.',
    fetchingManifest: 'An manaisist suiteálaí á fháil...',
    error: 'Earráid',
    hideOutput: 'Folaigh toradh an suiteálaí',
    showOutput: 'Taispeáin toradh an suiteálaí',
    noOutput: 'Níl toradh go fóill.',
    cancelling: 'Ag cealú...',
    cancelInstall: 'Cuir an stálad droim',
    transcriptSaved: 'Sauig an transcript iomlán aig',
    copiedOutput: 'Chóipeáladh!',
    copyOutput: 'Chóipeáil an t-asl',
    reloadRetry: 'Athnuigh agus bain triail eile as',
    unsupportedDesc: platform =>
      `Cha nel automated first-launch install available er ${platform} cur. Cur Terminal er as run y command shoh, as relaunch y app shoh. Subsequent launches cha ne goll er y step shoh.`,
    setupChoiceDesc: 'Cur y app shoh dy OpenAmer gateway ta cur er, ny install OpenAmer locally er y computer shoh.',
    connectExistingTitle: 'Connect dy OpenAmer existing',
    connectExistingShort: 'Cheangal erbee',
    connectExistingDesc: 'Use remote backend with session token ny browser sign-in. Cha ne local install toshiu.',
    installLocalTitle: 'Cur OpenAmer stiagh er y cho-earrooder ynnydagh',
    installLocalDesc:
      'Lhieen OpenAmer, croo çhymmyltaght Python echey, as jean y back-end y reirey er yn cho-earrooder shoh.',
    localStartUnavailable: 'Cha row ynnyd-stiurey ynnydagh abyl toshee. Aachoillee OpenAmer Desktop as proow reesht.',
    remoteSetupTitle: "Kiangley rish OpenAmer t'er mayrn",
    remoteSetupDesc: 'Cur stiagh URL y gateway ayd. Aisnee OpenAmer Desktop vel eh feme er token ny cowreyder stiurey.',
    remoteUrlTitle: 'URL Gateway',
    remoteUrlDesc: "Ymmyd jeh URL ynnyd yn gateway OpenAmer, as https:// aynsyn tra t'eh er lheh.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Feddyn magh co-voose y gateway...',
    probeError: 'Cha row ablid dy roshtyn y gateway OpenAmer shen.',
    identityProvider: 'dty chooder enney',
    authTitle: 'Firrinaghey',
    authNeedsOauth: provider => `Firree stiagh lesh ${provider} roish my jean oo yn giat shoh y phrowal.`,
    authSignedIn: 'Ta firree stiagh y phreilleyder jeant.',
    connected: 'Kianglt',
    signIn: 'Firree stiagh',
    signInWith: provider => `Firree stiagh lesh ${provider}`,
    enterUrlFirst: 'Cur stiagh URL giat ar dtus.',
    testSucceeded: (baseUrl, version) => `Kianglt rish ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} jeh ${total} keshyn jeant`,
    currentStage: stage => ` -- nish: ${stage}`,
    lines: count => `${count} linney${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Cuirfidh muid OpenAmer Agent leat',
    headerDesc: 'Ceangail soláthraí samhail chun tosú ag caint. Is iomarca roghanna a gníomhann le cliceáil amháin.',
    preparingInstall: 'Tá OpenAmer ag críochnú an stádadh. Isgnáthrud faoi bhun nóiméad a bhíonn seo ar an gcéad rith.',
    starting: 'Tosú ar OpenAmer…',
    lookingUpProviders: 'Ag lorg soláthraithe...',
    collapse: 'Cúisigh',
    otherProviders: 'Soláthraithe eile',
    haveApiKey: 'Tá cloch API agam',
    chooseLater: 'Roghnaimfidh mé soláthraí níos déanaí',
    recommended: 'Moltha',
    connected: 'Ceangailte',
    featuredPitch: 'Subscríbinn amháin, 300+ múnlaí ialltachta — an bealach molta chun OpenAmer a rith',
    fireworksPitch: 'API díreach samhail — múnlaí ialltachta óstaithe ag Fireworks',
    openRouterPitch: 'Mocht amháin, na céada múnlaí — rogha réamhshocraithe láidir',
    apiKeyOptions: {
      fireworks: {
        short: 'API díreach samhail',
        description: 'Raad jeeragh gys modellyn er Fireworks AI.'
      },
      openrouter: {
        short: 'un ogher, ymmodee modellyn',
        description: "T'eh cummal keeadyn dy modellyn fo un ogher. Reih mie son soiagheyn noa."
      },
      openai: {
        short: 'Modellyn clas GPT',
        description: 'Raad jeeragh gys modellyn OpenAI.'
      },
      gemini: {
        short: 'Modellyn Gemini',
        description: 'Raad jeeragh gys modellyn Google Gemini.'
      },
      xai: {
        short: 'Modellyn Grok',
        description: 'Raad jeeragh gys modellyn xAI Grok.'
      },
      local: {
        short: 'hene-oastit',
        description:
          'Cur OpenAmer gys endpoint ynnydagh ny hene-oastit ta co-reggyrtagh rish OpenAI (vLLM, llama.cpp, Ollama, as myr shen).'
      }
    },
    flowSubtitles: {
      device_code: "Fosghlennit leaynt rechtey ayd ayn y bràughsell — ta `OpenAmer` ga conn-ry tro'ot.",
      external: 'Conn-ry queeag ayn y terminaal ayd, thair ort lesh gys y chat.',
      pkce: 'Curryn dty browser dy sign-in, djeeagh shen curryn ayn'
    },
    signInFailed: 'Conn-ry nîsh. Geab ol rees.',
    pickDifferentProvider: "Toghee sharr'ver dys shen.",
    authorizeThere: 'Cairdey `OpenAmer` undshoo.',
    copyAuthCode: 'Copyair an chód cairdey as stobbart eh dooish.',
    pasteAuthCode: 'Stobbart an chód cairdey.',
    reopenAuthPage: 'Fos-oshagh leaynt cairdey.',
    reopenSignInPage: 'Fos-oshagh leaynt conn-ry.',
    waitingAuthorize: 'Feaghgh ort cairdey...',
    signedIn: 'Ta my conn-rysht.',
    reopenVerification: 'Fos-oshagh leaynt rechtey.',
    copy: 'Copyair.',
    defaultModel: 'Modell as yn ta dooyt.',
    freeTier: 'Uillin saor.',
    pro: 'Bain-ee.',
    free: 'Saor.',
    change: 'Keech.',
    startChatting: 'Toos.',
    backToSignIn: 'Erash gys logail stiagh',
    getKey: 'Curryn y chloie',
    replaceCurrent: 'Curryn y phalloo current',
    pasteApiKey: 'Curryn API key',
    localApiKeyPlaceholder: 'API key (optional — ny jeh dy vel dty endpoint curryn yn',
    couldNotSave: 'Cha nellyn curryn y credential.',
    connecting: 'Curryn',
    update: 'Ùpdate',
    startingSignIn: provider => `Toshiaghey sign-in dy ${provider}...`,
    verifyingCode: provider => `Verifying dty code dy ${provider}...`,
    connectedProvider: provider => `${provider} ceangailte`,
    connectedPicking: provider => `${provider} connected. Curryn model default...`,
    signInWith: provider => `Log stiagh lesh ${provider}`,
    openedBrowser: provider => `Hoslyl shin ${provider} ayns dty vrowseyr.`,
    autoBrowser: provider =>
      `Hoslyl shin ${provider} ayns dty vrowseyr. Cur kied da OpenAmer ayns shen as bee oo kianglt dy reiragh — cha nel nhee erbee dy chopyal ny dy phasteil.`,
    externalPending: provider =>
      `Ta ${provider} log stiagh trooid e CLI hene. Roie yn anney shoh ayns uinnag anney, eisht tar erash as reih "Ta mee er log stiagh":`,
    deviceCodeOpened: provider => `Hoslyl shin ${provider} ayns dty vrowseyr. Cur stiagh y coad shoh ayns shen:`,
    price: (input, output) => `${input} stiagh / ${output} magh er Mtok`,
    docs: provider => `${provider} docamadyn`
  },
  modelPicker: {
    title: 'Mallic modell.',
    current: 'roie:',
    unknown: '(gyn fys)',
    search: 'Shiyl arraneyderyn as moddyn...',
    noModels: 'Cha row moddyn ry-gheddyn.',
    addProvider: 'Cur arraneyder stiagh',
    loadFailed: "Cha b'od modellyn y lughtaghey",
    noAuthenticatedProviders: 'Cha nel kiarailaghyn feeridit erbee.',
    pro: 'Keirdey',
    proNeedsSubscription: 'Ta modellyn Keirdey laccal fo-screeu OpenAmer eeckit.',
    free: 'Gratis',
    freeTier: 'Tier gratis',
    priceTitle: 'Pris çheet stiagh / çheet magh da millioon tokenyn',
    wasPrice: 'va'
  },
  shell: {
    modelMenu: {
      search: 'Cuairt modelloon',
      noModels: "Cha' bhaaist modell",
      editModels: 'Cura modelloon…',
      refreshModels: 'Ùrlaadh modelloon',
      fast: 'Gerry'
    },
    modelOptions: {
      noOptions: "Cha' n'ain roghyn ayn son y modell seo",
      options: 'Roghyn',
      thinking: 'Brech',
      fast: 'Gerry',
      effort: 'Brio',
      minimal: 'Siorra',
      low: 'Ìseal',
      medium: 'Meadhon',
      high: 'Àrd',
      xhigh: 'Ró-àrd',
      max: 'As leigh',
      ultra: 'Ró-ard',
      updateFailed: "Cuireen roghyn an modell b'fhail",
      fastFailed: "Cuireen mode gerry b'fhail"
    },
    gatewayMenu: {
      gateway: 'Geata-gar',
      connected: 'Connet',
      connecting: 'Connetagh',
      offline: 'Disconncet',
      inferenceReady: "Reddy dh'inferrance",
      inferenceNotReady: "Naa reddy dh'inferrance",
      checkingInference: 'Checkagh an inferrance',
      disconnected: 'Disconncet',
      openSystem: 'Panel yn tsystem yn opyn',
      recentActivity: 'Fean obair',
      viewAllLogs: 'Vaarn dy chooilley logg →',
      messagingPlatforms: 'Plathformyn messaidj',
      connection: label => `Kiangley: ${label}`
    },
    approvalMode: {
      title: 'Modha aApprovall',
      manual: 'Laihen',
      manualDescription: 'Gou ask roie beannooey mie a reqireann aApprovall',
      smart: 'Gael',
      smartDescription: 'Meas beannooey automaticagh as gou paart oo goll',
      offDescription: 'Ruith gun promptyn aApprovall',
      ariaLabel: mode => `Mode coardail: ${mode}`,
      off: 'Jeian'
    },
    statusbar: {
      unknown: 'Àraid',
      restart: 'Assos',
      openWebhooks: 'Op gwebhooks',
      starmap: 'Graf cuimhne',
      openStarmap: 'Op graf cuimhne',
      turnRunning: 'Ag rith',
      currentTurnElapsed: 'Amcheis an turn reo',
      contextUsage: 'Usaaidh choimpiuill',
      contextUsagePanel: {
        categories: {
          conversation: 'Comhrá',
          memory: 'Cuimhne',
          rules: 'Rialacha',
          skills: 'Sgilean',
          subagent_definitions: 'Tassayn fo-ailiant',
          system_prompt: 'Prompt system',
          tool_definitions: 'Tassayn inne',
          mcp: 'MCP'
        },
        empty: 'Fo deilbhín choimpiuill',
        loading: 'Ag luchdaithe briseadh…',
        title: 'Usaaidh choimpiuill',
        percentFull: percent => `${percent}% Lane`,
        tokenSummary: (used, max) => `${used} / ${max} Tokenyn`
      },
      openContextUsage: 'Op briseadh usaaidh choimpiuill',
      session: 'Seisiún',
      runtimeSessionElapsed: 'Amcheis sheisiún runtime',
      update: 'caghlaa',
      updateInProgress: 'Caghlaa ayns y chied',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} er-eiyrtyssagh liorish ${branch}`,
      desktopVersion: version => `OpenAmer Bord v${version}`,
      backendVersion: version => `Cul-y-chooyl v${version}`,
      clientLabel: version => `cleient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Rishie: ${host}`,
      connectionCloud: host => `Nool: ${host}`,
      connectionCloudTooltip: host => `Curragh OpenAmer Cloud ec ${host} · clig dy riagh`,
      connectionSshTooltip: host => `Curragh SSH ry ${host} · clig dy riagh`,
      connectionRemoteTooltip: host => `Curragh backend rishie ${host} · clig dy riagh`,
      backendLabel: version => `fo-ghillne v${version}`,
      commit: sha => `currit ${sha}`,
      branch: branch => `brannag ${branch}`,
      closeCommandCenter: 'Curragh y Chonteryll Chunnaght',
      openCommandCenter: 'Skeeal y Chonteryll Chunnaght',
      showTerminal: 'Curragh y terminal',
      hideTerminal: 'Curragh y terminal',
      gateway: 'Giat',
      gatewayReady: 'ullag',
      gatewayNeedsSetup: 'curragh setup',
      gatewayChecking: 'shoh-ghree',
      gatewayConnecting: 'curragh-y-chooill',
      gatewayOffline: 'assey yn liayn',
      gatewayRestarting: 'curragh-y-chooill…',
      gatewayTitle: 'statuis gateway inference OpenAmer',
      agents: 'Jantee',
      closeAgents: 'Curragh agents',
      openAgents: 'Curragh agents',
      subagents: count => `${count} fo-ghentyn${count === 1 ? '' : 's'}`,
      failed: count => `${count} er failleil`,
      running: count => `${count} roie`,
      cron: 'Cron',
      openCron: 'Curragh cron jobs',
      webhooks: 'Croganyn web',
      yoloOn:
        "YOLO on — auto-approving commands baasey. Clic shoh dy chur yn t'eh off. Shift+click dy chur yn t'eh globally.",
      yoloOff: "YOLO off — clic shoh dy auto-approve commands baasey. Shift+click dy chur yn t'eh globally.",
      modelNone: 'niant',
      noModel: 'model erbey',
      switchModel: 'Cashtyl model',
      openModelPicker: 'Curragh picker model',
      modelPinned: 'pinned dyte; chats noo dy lioo shoh ayns lhiat Settings default',
      modelTitle: (provider, model) => `Moodal · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Reillaghyn yn uinnag',
    paneControls: 'Reillaghyn yn phane',
    appControls: 'Reillaghyn yn app'
  },
  language: {
    label: 'Lingua',
    description: 'Chose y lingua sy y prieun desktop interface',
    saving: 'Savin y lingua…',
    saveError: 'Lingua updat fawch',
    switchTo: 'Swithe y lingua',
    searchPlaceholder: 'Search y lingua…',
    noResults: 'Neel lingua'
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Sinn-in nean',
      signInIncompleteMessage: 'Lennin window ghae fhoibh authenctik sdeir thannit.',
      signInFailed: 'Sinn-in failt',
      signInToRemoteGateway: "Sinn-in t'ur gwaiper remote",
      identityProvider: 'Thu identity provider',
      title: 'Feach hiennann `OpenAmer`.',
      description: "Gooidt bheinn nenn. Ynnydh na linn rehabailt syllyn. Nen hainn d'ochdyn yesh.",
      remoteTitle: 'Remote guanayn sinny maht.',
      remoteDescription: "Neo guanayn syllyn fhuairt. Sinne ag sin annann. Nen hainn d'ochdyn yesh.",
      retry: 'Rethrin.',
      repairInstall: 'Repair instalyn.',
      useLocalGateway: 'Uas le guanayn local.',
      gatewaySettings: 'Guanayn settings.',
      back: 'Bheagh.',
      openLogs: 'Logyne unse.',
      repairHint: 'Repair re-run instalyn sylleyne ag ynnydh na scruffin.',
      signOutAndSignIn: 'Sin oyne & sin oin.',
      remoteFailureHint: 'Cheek guanayn url syllyn ag guanayn settings, os sych le guanayn local.',
      hideRecentLogs: 'Shelunne recent logyne.',
      showRecentLogs: 'Shown recent logyne.',
      signedInTitle: 'Sinne.',
      signedInMessage: 'Reconnectin guanayn remote…',
      remoteSignInHint: signInLabel =>
        `Curryd er y sesshoon remote browser, d'eh cur ${signInLabel} ny lhiat. Cleash gateway local dy chooill backend bundled.`,
      signInWithProvider: provider => `Curryd eck ${provider}`
    },
    errors: {
      gatewayConnectionLost: 'Soysh tinnet cunnut gooidt guanayn.',
      gatewaySignInRequired: 'Guanayn gooidt sinny maht.',
      ipcBridgeUnavailable: 'Desk IPC briidh nyunna.',
      backgroundExited: 'Exit proces OpenAmer.',
      backgroundExitedDuringStartup: 'Exit proces OpenAmer aig toosoy.',
      backendStopped: 'Stopeay y backend',
      desktopBootFailed: 'Nair bot y desktop'
    },
    ready: 'Ta OpenAmer Desktop reay',
    steps: {
      connectingGateway: 'Ag cheangal y geata beo deesktop',
      loadingSettings: 'Ag load shettings OpenAmer',
      loadingSessions: 'Ag load shessions y luaigh',
      startingDesktopConnection: 'Ag toosoy cheangal',
      startingOpenAmerDesktop: 'Ag toosoy OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Boot desktop fail: ${message}`
  },
  starmap: {
    title: 'Graaf yn ymmyrie',
    subtitle: (nodes, clusters) => `${nodes} schleïyn harrish ${clusters} caghlaaghyn`,
    close: 'Dooin graaf ny cooinaghtyn',
    refresh: 'Aavioghey',
    memory: 'Cooinaghtyn',
    filterAll: 'Ooilley',
    filterUsed: 'Ymmydit',
    filterLearned: 'Ynsit',
    viewGraph: 'Graaf',
    loadFailed: 'Cha dod shin graaf ny cooinaghtyn y laadey',
    loading: 'Laadey…',
    emptyTitle: 'Cha nel red erbee ynsit foast',
    emptyDesc: "Choud's ta OpenAmer troggal schleïyn as cooinaghtyn son dty obbyr, t'ad ry-akin ayns shoh.",
    share: 'Rheynn yn caslys',
    shareHint:
      "Jean coip jeh'n choad dy rheynn y caslys shoh, ny collane coad dy laadey caslys. Cha nel eh goaill stiagh agh y co-chummey, cha nel dty chooinaghtyn ny teks dty schlei.",
    shareTitle: 'Cur stiagh / cur magh caslys',
    sharePlaceholder: 'Collane coad caslys…',
    copy: 'Jean coip jeh coad y chaslys',
    copied: 'Coip jeant!',
    importMap: 'Cur stiagh caslys',
    importBtn: 'Laad',
    importEmpty: 'Collane coad caslys dy laadey eh.',
    importSuccess: nodes => `Caslys laadit lesh ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'caslys currit stiagh',
    resetToMine: 'Erash gys my chaslys'
  },
  rightSidebar: {
    remotePickerSelect: 'Torrold yn folt',
    openFolder: 'Yssell yn folt',
    refreshTree: 'Adlaas yn chraobh',
    collapseAll: 'Cudd roo dy foltoid',
    previewUnavailable: 'Náidir ar gyhaav',
    noProjectTitle: "Ch'en projecl",
    noProjectBody: 'Fosley project dy ronsaghey e choadyn as dy chur myn-aght er caghlaaghyn.',
    noProjectOpen: "Ch'en projecl yssell",
    noDiffs: "Ch'en diffiau",
    unreadableTitle: 'Cha-ur a lees',
    emptyTitle: 'Folly',
    emptyBody: 'Folly yn folt as y.',
    treeErrorTitle: 'Earragh yn chraobh',
    treeErrorBody: 'Huilt earragh yn chraobh ghooill son folt as y.',
    tryAgain: 'Feir-gearr',
    loadingTree: 'Laahey yn chraobh ghooill',
    loadingFiles: 'Laahey ny fayl',
    terminalHide: 'Fell yn terminaal',
    terminalsAria: 'Terminaalyn',
    terminalNew: 'Terminaal newyd',
    terminalCloseOthers: 'Dún ny moish',
    terminalCloseAll: 'Dún dy h-ell',
    addToChat: 'Cuir d备 yn chat',
    aria: 'Sidebar raad',
    panelsAria: 'Panels sidebar raad',
    files: 'Systeem phileyn',
    terminal: 'Termynal',
    noFolderSelected: 'Folder erbey taggit',
    changeCwdTitle: 'Cashtyl directory obbyr',
    remotePickerTitle: 'Choose folder remote',
    remotePickerDescription: 'Browse folders er y backend connected.',
    folderTip: cwd => `${cwd} — crig dy chaghlaa carpag`,
    couldNotPreview: path => `Cha nel preview ${path} available`,
    unreadableBody: error => `Cha nel folder shoh (${error}) available.`
  },
  preview: {
    tab: 'Náidir',
    closeOthers: 'Dún ny moish',
    closeToRight: 'Dún feishag',
    closeAll: 'Dún dy h-ell',
    closePane: 'Dún paneil naidire',
    loading: 'Laahey naidire',
    unavailable: 'Náidir ar gyhaav',
    opening: 'Yssell...',
    hide: 'Fell',
    openPreview: 'Yssell naidire',
    openInBrowser: 'Yssell yn browser',
    linkHint: '⌘/Ctrl-clic ny paneil naidire',
    sourceLineTitle: 'Click dy chohort · shift-click dy gextend · tarrey d备 yn composer',
    source: 'TARFAS',
    renderedPreview: 'NAIDIRE',
    diff: 'DEIMHNT',
    unknownSize: 'Meidid do-ynnis',
    closeTab: label => `Curragh ${label}`,
    binaryTitle: 'Shoh binary file',
    binaryBody: label => `Previewing ${label} dy vel text cha nel lhiat`,
    largeTitle: "File shoh t'eh moar",
    largeBody: (label, size) => `Ta ${label} ${size}. Nee OpenAmer taishbyney yn chied 512 KB ynrican.`,
    previewAnyway: 'Preview ayns agh',
    truncated: 'Currym y chione 512 KB.',
    noInlineTitle: 'Preview inline erbey',
    noInlineBody: mimeType => `Foddee ${mimeType || 'This file type'} ve ceangailt myr co-hecks foast.`,
    edit: 'Coir',
    editing: 'Coirail',
    unsavedChanges: 'Changes cha nel saved',
    saveFailed: message => `Cha nel save: ${message}`,
    diskChangedTitle: 'Fayl ayns disk ayns',
    diskChangedBody: 'File shoh changed ass shoh. Overwrite it, ny discard edits as reload?',
    overwrite: 'Scrieu ayns',
    discardReload: 'Scret & loayl ayns',
    console: {
      deselect: 'De-select entry',
      select: 'Tagg entry',
      copyFailed: 'Cha nel copy console output available',
      copyEntry: 'Copy entry shoh',
      sendEntry: 'Send entry shoh dy chat',
      messages: count => `${count} çhaghteraghtyn consol`,
      resize: 'Athrigh meayll preview console',
      title: 'Console Preview',
      selected: count => `${count} reihit`,
      sendToChat: 'Send dy chat',
      copySelected: 'Copy selected dy clipboard',
      copyAll: 'Copy all dy clipboard',
      copy: 'Jean',
      clear: 'Glaas',
      empty: 'Cha nelagh çaghter erbeeaghyn foast.',
      promptHeader: 'Roie-akin y çaghter:',
      sentTitle: 'Curit gys y ghlare-chat',
      sentMessage: count => `${count} entreil log er ${count === 1 ? 'y' : 'ies'} currit rish y veaineyder`
    },
    web: {
      appFailedToBoot: 'Cha dooar yn roie-akin toshiaght y cho-earrooder',
      serverNotFound: 'Cha row y freayltagh ry-gheddyn',
      failedToLoad: 'Cha daink y roie-akin dy laadey',
      tryAgain: 'Jean reesht',
      restarting: 'Ta OpenAmer aa-gheddyn toshiaght...',
      askRestart: 'Erisht da OpenAmer dy chur yn freayltagh er bun',
      lookingRestart: taskId => `Ta OpenAmer shirrey server roie-akin dy aahoshiaghey (${taskId})`,
      restartingTitle: 'Aahoshiaghey server roie-akin',
      restartingMessage:
        "Ta OpenAmer gobbraghey 'sy chooyl. Cur arrey er console roie-akin son dy 'akin cre t'eh jannoo.",
      startRestartFailed: message => `Cha nod oo toshiaghey aahoshiaghey server: ${message}`,
      restartFailed: 'Cha row aahoshiaghey server rahoil',
      hideConsole: 'Follaa console roie-akin',
      showConsole: 'Taishbyr console roie-akin',
      hideDevTools: 'Follaa DevTools roie-akin',
      openDevTools: 'Foshl DevTools roie-akin',
      finishedRestarting: message => `Ta OpenAmer er n'aahoshiaghey server roie-akin${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Cha row aahoshiaghey server rahoil: ${message}`,
      unknownError: 'marran gyn enney',
      restartedTitle: 'Ta’n seyrver roie-yei er ny hoshiaghey',
      reloadingNow: 'Ta’n roie-yei er ny laadey reesht nish.',
      restartFailedTitle: 'Cha dooyrt hoshiaghey ny seyrver',
      restartFailedMessage: 'Cha row OpenAmer abyl dy hoshiaghey yn seyrver reesht.',
      stillWorking:
        'Ta OpenAmer foast gobbraghey, agh cha daink tor-screeu hoshiaghey erbee foast. Foddee dy vel yn sarey seyrver gobbraghey ’sy chiedjollys.',
      workspaceReloading: 'Ren yn raad-obbee caghlaa, laadey roie-yei reesht',
      fileChanged: url => `Ren yn coadan caghlaa, laadey roie-yei reesht: ${url}`,
      filesChanged: (count, url) => `Ren ${count} coadan caghlaa, laadey roie-yei reesht: ${url}`,
      watchFailed: message => `Cha row abyl dy chooilleeney coadan roie-yei: ${message}`,
      moduleMimeDescription:
        'Ta scriftey moduilyn ec ny shirveishit lesh sorçh MIME neu-chiart. Er son yn chooid smoo, ta shen çheet er seyrver coad staitick echey gobbraghey agh s’lesh Vite/React yn app ayns ynnyd seyrver bishaghey yn phrashyl.',
      loadFailedConsole: (code, message) => `Cha row abyl dy laadey${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Cha row abyl dy roshtyn duillag roie-yei.',
      openTarget: url => `Foshill ${url}`,
      fallbackTitle: 'Roie-sheese'
    }
  },
  assistant: {
    approval: {
      alwaysAllow: 'Baaoyligh goll dy',
      gatewayDisconnected: 'Cha nel gatt OpenAmer kianglt',
      sendFailed: 'Cha dod cur freggyrt pohlldal',
      run: 'Roie',
      command: 'Oardyr',
      moreOptions: 'Tooilley reihyn pohlldal',
      allowSession: "Lhig da'n seshoon shoh",
      alwaysAllowMenu: 'Lhig dy kinjagh…',
      jumpToApproval: 'Pohllal er ny hirrey',
      reject: 'Obbal',
      alwaysTitle: "Lhig dy kinjagh da'n oardyr shoh?",
      alwaysDescription: pattern =>
        `Ta shohney shoh stiurey “${pattern}” rishtey dy chooilley hraa ayns y rolley lhiggey stiagh (~/.openamer/config.yaml). Cha jean OpenAmer briaght reesht mychione sarey myr shoh — ’sy phiên shoh ny ayns phiên erbee elley.`
    },
    clarify: {
      notReady: 'Naa-ry sys yn iarragh dy beannoo ad',
      gatewayDisconnected: 'Nai connagh OpenAmer geata',
      sendFailed: 'Coudley er nagh possibly yn iarragh dy chlooh',
      loadingQuestion: 'Giollaeh fraa…',
      other: 'Ar eie (clóo y lacca)',
      placeholder: 'Clóo y lacca…',
      skip: 'Lorgh',
      skipped: 'Lorgh',
      continueLabel: 'Ar gyha',
      lateAnswerTip: 'Scríb yn iarragh shoh mar ghreishtKee',
      lateAnswerHint: 'Naa-ry caghyr an comhairle shoh. Trog y shoice to scríb eh mar ghreishtKee.',
      lateAnswer: (question, choice) => `Re: "${question}" — my anss: ${choice}`
    },
    tool: {
      code: 'Côd',
      copyCode: 'Coppy y côd',
      renderingImage: 'Giollaeh skein',
      copyOutput: 'Coppy an toradh',
      copyCommand: 'Coppy y gommand',
      copyContent: 'Coppy an t-imbus',
      copyUrl: 'Coppy an URL',
      copyResults: 'Coppy yn tortha',
      copyQuery: 'Coppy y cheist',
      copyFile: 'Coppy y fhaid',
      copyPath: 'Coppy an cosh',
      outputAlt: 'Toradh yn tol',
      rawResponse: 'Freaghyr craa',
      copyActivity: 'Coppy y gollaght',
      recoveredOne: 'Er shoohaaie as 1 chiem failed',
      failedOne: '1 chiem failed',
      statusRunning: 'Bioodh ag rinn',
      statusError: 'Earrag',
      statusRecovered: 'Shoohaaie',
      statusDone: 'Jeid',
      actions: {
        read: 'Lhaih',
        reading: 'Ag lhaih',
        opened: 'Foscail',
        opening: 'Ag foscail',
        failedToOpen: 'Cailed y foscail',
        searched: 'Hairt',
        searching: 'Ag hairt',
        ran: 'Rinn',
        running: 'Roie',
        ranCode: 'Code roie',
        runningCode: 'Scriotey'
      },
      recoveredMany: count => `Chooilley erash ny lurg ${count} keimyn faillee`,
      failedMany: count => `Ren ${count} keimyn faill`,
      prefixes: {
        browser: 'Crontan',
        web: 'Yn eddyr-voggyl'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Liooar ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Liooar ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Curragh ellement phagage',
          pending: 'Curragh ellement phagage',
          pendingAction: 'Curragh'
        },
        browser_fill: {
          done: 'Liooar phortoon foirme',
          pending: 'Liooar phortoon foirme',
          pendingAction: 'Liooar'
        },
        browser_navigate: {
          done: 'Curragh phagage',
          pending: 'Curragh phagage',
          pendingAction: 'Curragh'
        },
        browser_snapshot: {
          done: 'Goll phagage',
          pending: 'Goll phagage',
          pendingAction: 'Goll'
        },
        browser_take_screenshot: {
          done: 'Goll screeen-shot',
          pending: 'Goll screeen-shot',
          pendingAction: 'Goll'
        },
        browser_type: {
          done: 'Screeu phagage',
          pending: 'Screeu phagage',
          pendingAction: 'Screeu'
        },
        clarify: {
          done: 'Askee kyste',
          pending: 'Askee kyste',
          pendingAction: 'Askee'
        },
        cronjob: {
          done: 'Obby cron',
          pending: 'Skeeal cron job',
          pendingAction: 'Skeeal'
        },
        edit_file: {
          done: 'Curragh file',
          pending: 'Curragh file',
          pendingAction: 'Curragh'
        },
        execute_code: {
          done: 'Liooar code',
          pending: 'Scrityn scriptyn',
          pendingAction: 'Scrityn scriptyn'
        },
        image_generate: {
          done: 'Curragh image',
          pending: 'Curragh image',
          pendingAction: 'Curragh'
        },
        list_files: {
          done: 'Liooar files',
          pending: 'Liooar files',
          pendingAction: 'Liooar'
        },
        patch: {
          done: 'Curragh file',
          pending: 'Curragh file',
          pendingAction: 'Curragh'
        },
        read_file: {
          done: 'Liooar file',
          pending: 'Liooar file',
          pendingAction: 'Liooar'
        },
        search_files: {
          done: 'Screeu files',
          pending: 'Screeu files',
          pendingAction: 'Screeu'
        },
        session_search_recall: {
          done: 'Screeu istory session',
          pending: 'Screeu istory session',
          pendingAction: 'Screeu'
        },
        terminal: {
          done: 'Liooar command',
          pending: 'Liooar command',
          pendingAction: 'Liooar'
        },
        todo: {
          done: 'Curragh todos',
          pending: 'Curragh todos',
          pendingAction: 'Curragh'
        },
        vision_analyze: {
          done: 'Screeu image',
          pending: 'Screeu image',
          pendingAction: 'Screeu'
        },
        web_extract: {
          done: 'Lhaih duillag-eggey',
          pending: 'Lhaih duillag-eggey',
          pendingAction: 'Lhaih'
        },
        web_search: {
          done: 'Ronsagh er y web',
          pending: 'Ronsaghey er y web',
          pendingAction: 'Ronsaghey'
        },
        write_file: {
          done: 'Reaghit coadan',
          pending: 'Reaghey coadan',
          pendingAction: 'Reaghey'
        }
      }
    },
    thread: {
      loadingSession: 'Cargal seshoon',
      showEarlier: "Taishbyn çhaghteryn ny s'leah",
      loadingResponse: 'Ta OpenAmer cargal freggyrt',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Smooinaghtyn',
      today: time => `Jiu, ${time}`,
      yesterday: time => `Jea, ${time}`,
      copy: 'Coip',
      refresh: 'Aa-noaaghey',
      moreActions: 'Tooilley obbraghyn',
      branchNewChat: 'Banglane ayns coyrlagh noa',
      dismissError: 'Cur y marran ass',
      readAloudFailed: 'Hie lhaih magh er failleil',
      preparingAudio: 'Aarlaghey sheean...',
      stopReading: 'Stad y lhaih',
      readAloud: 'Lhaih magh',
      editMessage: 'Skeeal y-mhessaghey',
      expandMessage: 'Curragh y-mhessaghey',
      scrollToBottom: 'Scollyll dy lhiat',
      stop: 'Ystop',
      restorePrevious: 'Goll dy y-pointyn-shiaul shoh',
      restoreCheckpoint: 'Goll dy y-pointyn-shiaul',
      restoreFromHere: 'Goll dy y-pointyn-shiaul — cur y-curragh dy y-pointyn shoh',
      restoreTitle: 'Goll dy y-pointyn-shiaul shoh?',
      restoreBody: 'Taa allym thing er yee dy y-pointyn shoh curred veg lhiat, as ta y-curragh goll dy y-pointyn shoh',
      restoreConfirm: 'Goll as curragh',
      restoreNext: 'Goll dy y-pointyn-shiaul ny ynsagh',
      goForward: 'Goll ny ynsagh',
      sendEdited: 'Cur çhaghter reaghey',
      attachingFile: 'Ceangley…'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software active — display remote curryd (${reason}). GPU acceleration disabled dy jannoo flickering.`
  },
  agents: {
    close: 'Dooin ny hobbreeyn',
    title: 'Billey croo',
    subtitle: "Obbraghey bio ny fo-obbreeyn son y tour t'ayn.",
    emptyTitle: 'Cha nel fo-obbreeyn bio ayn',
    emptyDesc: "Tra ta tour cur obbyr da obbreeyn elley, t'ad strooanaghey nyn vishaghey ayns shoh.",
    running: 'Roie',
    failed: 'Er vrishey',
    done: 'Jeant',
    streaming: 'Strooanaghey',
    files: 'Coadanyn',
    moreFiles: count => `+${count} coadanyn elley`,
    delegation: index => `Cur obbyr ${index}`,
    workers: count => `${count} obbreeyn`,
    workersActive: count => `${count} gleashagh`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} gleashagh`,
    failedCount: count => `${count} er failleil`,
    toolsCount: count => `${count} greienyn`,
    filesCount: count => `${count} coadanyn`,
    updatedAgo: age => `er ny yannoo noa ${age}`,
    ageNow: 'nish',
    ageSeconds: seconds => `${seconds} secoond er-dy-henney`,
    ageMinutes: minutes => `${minutes} minnid er-dy-henney`,
    ageHours: hours => `${hours} oor er-dy-henney`,
    ageDays: days => `${days} laa er dy henney`,
    durationSeconds: seconds => `${seconds} eiliad`,
    durationMinutes: (minutes, seconds) => `${minutes} minnid ${seconds} eiliad`,
    tokens: value => `${value} cowrey`
  },
  modelVisibility: {
    title: 'Modellyn',
    search: 'Ronsaghey modellyn',
    noAuthenticatedProviders: 'Cha nel kiarailaghyn feeridit erbee.',
    addProvider: 'Cur kiarailagh stiagh…'
  },
  zones: {
    showHeader: 'Taishyn yn kione',
    hideHeader: 'Follaghey yn kione',
    minimize: 'Lhig y ve sloo',
    restore: 'Aahoshee',
    closeRunningTitle: 'Doo tab ta gobbraghey?',
    closeRunningBody:
      "Ta'n chaglym shoh foast gobbraghey (ny farkiaght er dty chur stiagh). Ta'n tab follaghey eh tra t'ou dooney eh — ta'n sessioon freayll yn caghlaa echey as oddys oo eh y fosley reesht voish yn bargan lheeal.",
    closeRunningConfirm: 'Doo tab',
    closeOthers: 'Doo ny tabyn elley',
    closeToRight: 'Doo ny tabyn er y cheu jesh',
    closeAll: 'Doo ooilley',
    newSessionTab: 'Tab seshoon noa',
    split: dir => `Scolt ${dir}`,
    move: dir => `Gleash ${dir}`,
    dirUp: 'seose',
    dirDown: 'sheese',
    dirLeft: 'clee',
    dirRight: 'yesh',
    pluginDisabled: pluginId => `Plugan "${pluginId}" currit ass bree`,
    pluginDisabledBody: 'Cur eh er ash ayns Roghyn → Pluganyn dy chur y paane er ash.',
    missingPane: paneId => `paane caillt: ${paneId}`,
    editTitle: 'Cummaghyn',
    editHint: 'Reih cummey, ny tayrn paaneyn eddyr ardjyn. Clatch yesh er ard dy scoltey.',
    reset: 'Aachur',
    templates: 'Clowanyn',
    custom: 'Er-lheh',
    newGridLayout: 'Cummey grid noa',
    saveCurrentAs: 'Sauail y reaghys roie myr clowan',
    nameLayoutPlaceholder: 'Enn y chummey shoh…',
    deletePreset: name => `Scryss ${name}`,
    zoneEditorTitle: 'Reagheyder cryss',
    editorHintPre: 'Clig dy scoltey · ',
    editorHintPost: ' chyndaa yn linney · tayrn harrish cryssyn dy chovestey · tayrn oirryn rheynnit dy aachummey',
    templateColumns: 'Colooyn',
    templateRows: 'Raid',
    templateGrid: 'Eangagh',
    templatePriority: 'Toshiaght',
    zoneTag: index => `cryss ${index}`,
    mergeZones: count => `Covest ${count} cryssyn`,
    customZoneName: count => `Cryss ${count} chliaghtit`,
    layoutNamePlaceholder: fallback => `Ennym cummey (${fallback})`,
    saveApply: 'Sauail & cur ayn',
    notExpressible: "Ta'n reaghys shoh cochianglt (queeyl phin) — cha nod ve soilshit myr scoiltalyn nestit foast",
    zoneCount: count => `${count} cryssyn`
  },
  prompts: {
    gatewayDisconnected: 'Cha nel giat OpenAmer kianglt',
    sudoSendFailed: "Cha b'oddagh cur focal-follit sudo",
    secretSendFailed: "Cha b'oddagh cur follaght",
    sudoTitle: 'Fockle ynrein reireyder',
    sudoDesc:
      'Ta OpenAmer laccal dty chockle ynrein sudo dy chur roie oardagh currymagh. Cha nel eh currit agh gys dty yantagh ynnydagh.',
    sudoPlaceholder: 'fockle ynrein sudo',
    secretTitle: 'Folliag er ny laccal',
    secretDesc: 'Ta OpenAmer laccal creddyr dy imbagh.',
    secretPlaceholder: 'luach folliag'
  },
  desktop: {
    audioReadFailed: 'Cha dod lhaih sheean recortit',
    sessionUnavailable: 'Seshyn gyn ry-gheddyn',
    createSessionFailed: 'Cha dod croo seshyn noa',
    promptFailed: 'Ren y prompt failleil',
    providerCredentialRequired: 'Cur creddyr shirveishagh rish roish cur dty chied haghter.',
    emptySlashCommand: 'oardagh slash follym',
    desktopCommands: 'Ordeeghyn y vuird',
    skillCommandsAvailable: count => `${count} oardagh skill ry-gheddyn.`,
    warningLine: message => `raaue: ${message}`,
    yoloArmed: 'YOLO armit son y choyr shoh',
    yoloOff: 'YOLO jeh',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} son y seshoon shoh`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Cha noddagh YOLO ve chaghlaa',
    profileStatus: current =>
      `Profaal: ${current}. Ymmyd /profile <name> ny yn teiyder "Seshoon noa" dy hoshiaghey coyr ayns profaal elley.`,
    unknownProfile: 'Profaal nagh nhione',
    noProfileNamed: (target, available) => `Cha nel profaal enmyssit "${target}". Ry-gheddyn: ${available}`,
    newChatsProfile: name => `Nee coyryn noa profaal ${name} y ymmyd.`,
    setProfileFailed: 'Hie er failleil myrgeddin y phrofiel',
    sttDisabled: 'Ta glare goll er chaghteraght dys teks er ny chur magh ayns ny reihyssyn.',
    stopFailed: 'Hie er failleil ayns y stad',
    regenerateFailed: 'Hie er failleil ayns y aaghey',
    editFailed: 'Hie er failleil ayns y reaghey',
    resumeFailed: 'Hie er failleil ayns y lhiassaghey',
    resumeStrandedTitle: 'Cha row eh lhiggey dou yn seshoon shoh y laadey',
    resumeStrandedBody:
      'Hie y kiangley rish y seshoon shoh er failleil as cha row eh aaghey reesht. Jeeagh dy vel y giat er roie, eisht try again.',
    resumeRetry: 'Try again',
    nothingToBranch: 'Cha nel nhee er bith dy vangley',
    branchNeedsChat: 'Laad ny lhiassaghey coloayrt roish my vanglys',
    sessionBusy: "Ta'n seshoon caghlaagh",
    branchStopCurrent: "Stoap y chaslys roie roish jannoo banglane jeh'n çhaglym shoh.",
    branchNoText: 'Cha nel teks ayns y çhaghter shoh dy yannoo banglane jeh.',
    branchTitle: n => `Draght: Banglane #${n}`,
    branchFailed: 'Banglane er failleil',
    deleteFailed: 'Scryssey er failleil',
    archived: 'Er ny hastlannaghey',
    archiveFailed: 'Tashtlannaghey er failleil',
    cwdChangeFailed: 'Caghlaa yn eearley obbree er failleil',
    cwdStagedTitle: 'Eearley obbree er ny chur ayns tasht',
    cwdStagedMessage: "Aahstart cooyl-lheh yn desk dy chur caghlaaghyn cwd ayns bree da'n seshoon breeoil shoh.",
    modelSwitchFailed: 'Caghlaa moddyl er failleil',
    sessionExported: 'Seshoon er ny assphurtal',
    sessionExportFailed: "Cha b'féd y seshoon y eksportáil",
    imageSaved: 'Jalloo er ny hauail',
    downloadStarted: 'Laadey sheese er hoshiaght',
    restartToUseSaveImage: 'Aahoshiagh OpenAmer Desktop dy ymmyd Sauail Jalloo.',
    restartToSaveImages: 'Aahoshiagh OpenAmer Desktop dy hauail jallooyn',
    imageDownloadFailed: 'Laadey sheese jalloo er failleil',
    openImage: 'Fosl jalloo',
    downloadImage: 'Laade sheese jalloo',
    savingImage: 'Jalloo ga sauail',
    imagePreviewFailed: 'Previu jalloo er failleil',
    imageAttach: 'Ceangal jalloo',
    imageWriteFailed: 'Screeu jalloo gys y disk er failleil',
    imageAttachFailed: 'Chaill cur y jalloo',
    attachImages: 'Cur jallooyn',
    clipboard: 'Boayrd ghearr',
    noClipboardImage: 'Cha nel jalloo erbee ayns y voayrd ghearr',
    clipboardPasteFailed: "Chaill cur veih'n voayrd ghearr",
    dropFiles: 'Lhig faileyn',
    handoff: {
      pickPlatform: 'Reih boayrd',
      success: platform => `Taishit da ${platform}. Fow toshiaght reesht ayns traa erbee.`,
      systemNote: platform => `↻ Taishit da ${platform} — fow toshiaght reesht ayns traa erbee.`,
      failed: error => `Chaill taishtey: ${error}`,
      timedOut: 'Ren yn gateway caill er son y traa. Vel `openamer gateway` gobbraghey?'
    }
  },
  errors: {
    genericFailure: 'Haink red erbee foayr',
    boundaryTitle: 'Shoh ny lhiggan yn interface',
    boundaryDesc: "T'eh goll dy nish yn view. Ta y chat dy lhiat as y shinglaghym saggagh.",
    reloadWindow: 'Curryr yn foonnell',
    openLogs: 'Curryr ny loggan'
  },
  ui: {
    search: {
      clear: 'Cur search'
    },
    pagination: {
      label: 'duillagaghey',
      previous: 'Roish',
      previousAria: 'Gowl dy ymmuthey phapyr',
      next: 'Nah',
      nextAria: 'Gow dys y nah duillag'
    },
    sidebar: {
      title: 'Bar lhiattee',
      description: 'Ta shoh soilshaghey yn bar lhiattee mobile.',
      toggle: 'Caghlaa Bar Lhiattee'
    }
  },
  menu: {
    file: 'Coadan',
    view: 'Reayrt',
    agent: 'Jantagh',
    help: 'Eirlish',
    newSession: 'Sesshoon noo',
    settings: 'Reagheydys',
    sidebar: 'Barr-lhiattee',
    fileBrowser: 'Browse-file',
    layoutEditor: 'Editor-layout',
    skills: 'Abbylyn',
    cron: 'Obban schedullee',
    profiles: 'Prophoilyn',
    agents: 'Gynseyderyn',
    artifacts: 'Artefactyn',
    keybinds: 'Shortcuts-keyboard',
    about: 'Faada OpenAmer',
    search: 'Ronsaghey',
    language: 'Gaelg',
    theme: 'Cummey',
    themeLight: 'Sollys',
    themeDark: 'Dokkan',
    themeSystem: 'Corys'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Ta OpenAmer Agent ready.',
          "Cre t'shin curdyr dy shoayr?",
          'Toshiaghey anywhere.',
          "D'obbyr dy lhiat, prompt aynnee.",
          "Ready tra t'oo ready."
        ],
        bodies: [
          'Curr yn cheist, curryr error, ny cur mee dy repo. Tauyym leyloo code, curryr tools, as cur curragh dy ship.',
          "Curryr yn obbyr ayns y gaelley dy lhiat. Currym y tools shoh, eshlaym my plan, as cur cheist trau t'eh risky.",
          'Curryr path file, traceback, ny idea. Currym dy lhiggan, cur suggestyn, as cur y thie dy reverse.',
          'Skeeal y repo, curr y fildyn, rinn y testyn, curr PRs. Inshym y goal as raggym y obbyr mechanical.',
          'Screeu task, kysteell, ny snippet. Currym y session, currym cite my sources, as ymmutym baa kysteell tra tau yn nish.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ cree roasting rinnym?',
          '*stretches* ready dy code, nya',
          'mrrp! session noa curryd',
          'tail suagh, claws sheathed',
          'nyaaa~ OpenAmer reporting'
        ],
        bodies: [
          'curr fild, paw baa bug, ny toss repo. Raggym y testyn failly as currym diffs glane, nyan~',
          'describe y task. Raggym patch, test, as purr over y PR dyne. Carefull - raggym nip baa imports nee used!',
          'currym goal as raggym chase eh throu y codebase. Reads, edits, runs - all with a twitchy tail.',
          'curr error ny plan. Debuggym myndoon: quietly, thoroughly, with the occasional zoomie.',
          'say y word as raggym read y fildyn, run y testyn, as curl up yn branch dyne with a tidy commit.'
        ]
      },
      concise: {
        headlines: ['Aarloo.', 'Fuirriagh son stiagh', 'Immee.', 'Shassoo aarloo', 'Dty chloie'],
        bodies: [
          "Cur sheese yn obbyr. Nee'm eh.",
          'Cur stiagh coad, marranys, ny dean. Freggyrt ghiare, reaghey tappee.',
          'Cur feysht. Lhaihym coadanyn, roieym trailaghyn, cur magh patchyn. Gyn lhieeney.',
          "Ta un linney dy liooar. Sheeynym eh cha nee agh tra t'eh scanshoil.",
          'Aney, feysht, ny cassan coadan. Jeeaghym lurg y chooid elley.'
        ]
      },
      creative: {
        headlines: [
          'Repo follym, cursore fuirriagh',
          'Canvys noa, compilleyder cheh',
          'Jean dyndee redyn',
          'Caaill noa, caaill noa jeeaghyn',
          "Ta'n musaa er ny phasstey"
        ],
        bodies: [
          "Cre'n red t'ou dy gientyn? Cur stiagh smooinaght, obbyr faaillagh jeh obbyr, ny aisht. Nee'm skeaylley magh eh.",
          "Cur dooys spark - feature, refactor, prototype neu-ghnathagh - as nee'm eh y chyndaa ayns coad oddys oo y ruith.",
          "Jean cur síos er y red nagh vel ayns shoh foast. Nee'm tests, coadanyn as APIyn y chur ry-cheilley ayns draft obbragh.",
          "Cur smooinaght stiagh, cha nee spec. Oddysmayd prototype y yannoo dy tappee, eh y lheihys ny s'anmey, as y seihll y ath-scrive ayns ny marganeyn.",
          "Insh dou cre'n red t'ou geiyrt er. Nee'm exampleyn y reemix, snippets y aachummey, as commit neat y faagail."
        ]
      },
      helpful: {
        headlines: [
          "Aarlee tra t'ou uss",
          'Kys oddym cooney jiu?',
          'Lhig dooin goaill toshiaght',
          "Insh dou cre'n feme t'ayd ort",
          'Hello, OpenAmer toyse'
        ],
        bodies: [
          "Currym dy loighey repo, cur tests dy rinnagh, dy liooar bug, ny dy screeu PR. Va'n OpenAmer cur y lioar dy t'ou.",
          "Curish file, cur error, ny describe crone dy vel oo curdyr. Va'n OpenAmer cur y lioar dy t'ou.",
          'Gie ynsagh: review my diff, rinn y test suite, ny explain y function shoh. Cur cneeagh whatever faayl dy coddyr.',
          "Tarsney files, rinn commands, search y web, as cur y lioar dy t'ou er buggann jeant. Describe y obbyr.",
          "Cur path repo ny cneeagh dy thie. Va'n OpenAmer cur replies clieagh as link dy y files."
        ]
      },
      hype: {
        headlines: [
          'GOWNEE! READY DY SHIP!',
          'OPENAMER KUMMAL. LFG.',
          "Session noa, W's infinite",
          'DIALED IN',
          'Ready. Ready. Too ready.'
        ],
        bodies: [
          "Cur y bug, y repo, ny y feature idea - VA'N OPENAMER LOCKED IN. Diffs clieagh. Tests glooie. RIGHT NOW.",
          'Curragh y lhiatie as currym mee dy choock. Fileyn leyt, testyn ronne, PR-yn curred - cha nel shin curragh dy chaill yn dy lhiatie, my charvan.',
          'Curr yn bug yn chooigheysagh dy lhiatie. Raggym, patchym, testym, commitym mar ta mee goll my nert. GOWNEE.',
          'Currym yn obbyr. Raggym traagh ny fileyn, currym ny testyn dy lhiatie, as currym commit jeh lhiatie. Gowl gowl gowl.',
          'Typo beg ny refactor mooar - cha nel eh curragh. Ta mee currym code glan yn dy lhiatie. Currym yn obbyr as currym OBBYR.'
        ]
      },
      kawaii: {
        headlines: [
          'Hai! aarloo dy chur cooney! (^_^)',
          'ta openamer-chan ayns shoh! <3',
          'currym code er y chooigheysagh!! :3',
          'currym dy wish~',
          'ready as glee! (>.<)'
        ],
        bodies: [
          'currym bug ny path file as currym eh dy lhiatie. testyn, diffyn, PR-yn - ullagh curragh! *sparkle*',
          'currym tra eh ta oo currym! ta mee currym refactors, helperyn begyn, as repooyn mooar as scarry (>w<)',
          'currym error, goal, ny folder mooar. currym eh glan dy lhiatie as commit message glan!',
          'obbyr aynne er y chooigheysagh, currym eh glan! ta mee currym testyn, patchym fileyn, as currym dy repo dy chozy <3',
          "currym 'hi' ny currym stack trace! cha nel obbyr too beg, cha nel repo too tangled. currym eh dy lhiatie!"
        ]
      },
      noir: {
        headlines: [
          'Repo elley, oie choillagh elley',
          "Ta'n cursor blinkyn. Ta mee ecchoo.",
          'OpenAmer. Inquisitor code.',
          'Oie chiant, prompt open',
          'Cha nel cas too beg'
        ],
        bodies: [
          'Currym tra eh ta brishey. Raggym ny fileyn, currym prints, as currym diff er y desky rish y mraigh.',
          'Ta bug ecchoo. Ta patience as terminal ec mee. Currym yn cas as currym obbyr derrey dy vel eh loayrt.',
          'Currym yn stack trace, yn file suspect, yn alibi. Raggym rhish ny linnen as currym yn firrynness.',
          'Ta bug goll trail. Currym yn repo as lead - raggym eh, patchym eh, as currym yn file dy lhiatie.',
          'Typo, segfault, architecture rotten - currym ny keys. Currym testyn glan.'
        ]
      },
      philosopher: {
        headlines: [
          'Dy code eh, ny dy inquir. Ask.',
          'Cursor blinkyn, mind open',
          'Toshiaght dy kystyn aynne',
          'Consider yn code, as loayrt',
          "Ta'n repo cha nel examined cha nel worth running"
        ],
        bodies: [
          'Vel problem rish oo? Currym eh, as currym eh dy lhiatie, yn cause, as yn solution.',
          'Ta bug goll kystyn in disguise. Currym dy lhiatie; raggym, reason, as currym answer - as patch.',
          'Tra vel oo wish dy build, ny dy understand? Raggym from first principles, edit, as verify with tests.',
          'Currym yn end jeh lhiatie. Raggym rhish fileyn, testyn, as docs, as currym tra raggym er y chooigheysagh.',
          'Currym path, puzzle, ny principle. Raggym yn logic, propose change, as justify each edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready dy sail yn repo',
          'OpenAmer er y helm, arrr',
          "Tra vel yn obbyr, cap'n?",
          'Ancors as soie, keyboard ready',
          'Yo ho! Curragh orders'
        ],
        bodies: [
          'Currym yn quarry - bug, feature, test cursed - as currym eh, matey. Diffs dy plunder.',
          'Point me er ny charts (yn code) as currym yn hull, fire ny cannons (tests), hoist PR glan.',
          'Currym error ny plan, ye scurvy dog. Raggym yn stack trace as currym treasure: testyn green.',
          'Currym tra eh ta X marks the spot. Raggym, edit, as commit with discipline crew, arrr.',
          "Currym bug, repo path, ny idea wild. Raggym ny docs as currym code workin'."
        ]
      },
      shakespeare: {
        headlines: [
          'Pray, tra vel yn obbyr ta oo currym?',
          "Esh! OpenAmer ta'n ready",
          'Tra vel ny news from thy repository?',
          "Ta'n stage set, ta'n cursor blinkyn",
          'Loayrt, as currym act'
        ],
        bodies: [
          "Loayrt thy bug, thy file, thy weary test, as currym mend eh with scholar's hand as honest diff.",
          'Currym yn code ta vexeth thee. Raggym, revise, as render patch fair as clean.',
          'Present thy stack trace ny thy dream. Raggym fileyn, run testyn, as report in plainest verse.',
          'Currym thy aim, good sir ny madam. Thy branches shall be trimmed, thy bugs cast from the realm.',
          'Line of intent sufficeth. Raggym, edit, commit - as currym thy history unblemished.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, tra vel yn obbyr?',
          "Waves lookin' clean, ready dy code",
          "Hangin' ten er y prompt",
          'Stoked dy y പ്രാy, bro',
          'Ta’n lhiattee shenn, ta’n cursur plooghey'
        ],
        bodies: [
          'Leig shaghey coadanyn, drogh-bee, co-earrooaghyn cruinnagh doillee — neem’s troailt trooid. Diffyn glen, prowalyn glass, gyn tuittym.',
          'Cur stiagh raad y repo ayd ny drogh-chooish ta cur drogh-vie ort. Bee’m stiagh, nee’m eh kiart, as bee’m magh reesht. Aashagh.',
          'Insh dou y stoogh: feeshan, ath-arrangey, kiartaghey tappee. Nee’m prowalyn, cur y paatch magh, as freill mee eh aashagh, brah.',
          'Drogh-chooish vooar? Mearaght veg? Ath-screeu slane? Soilshee ynnyd. Ta mee cooilleeney yn coad; gow taitnyss rish ny commityn taitnyssagh.',
          'Cur ennym er y obbyr as gowmayd. Lhaihym, caghlaa, prowal, as faagym commit ny smoo moyllee na cronk-skeeal moghrey.'
        ]
      },
      teacher: {
        headlines: [
          'Ta’n rang toshee',
          'Cre’n aght oddmayd gynsaghey jiu?',
          'Ta mee aarloo dy chur raad dhyt',
          'Cur dou ceishtey',
          'Lhig dooin toshiaght lesh ny bun-oayllee'
        ],
        bodies: [
          'Fenee jeh cowan, cooish ny meer-chaghlaa erbee. Nee’m soilshaghey y fa, cha nee yn kiartaghey ny lomarcan, as taa mee soilshaghey sampleyr obbyr.',
          'Curryd cod dy sheylynn, bug dy chhiangley, ny concept dy phalloo. Guidyn vee mie dyt step by step.',
          'Curryd y phroblym. Currym ee ayns parts, eshlayn each, as curryd thee dy vel oo lhiatie dy liooar y next one.',
          'Lhiggey veer cod dy lhiggey, find y root cause, as build a mental model dy reuse yn next time.',
          'Curryd y topic ny y snippet. Expect eshlayns, diagrams ayns prose, as practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell currit. Farkal er cur stiagh.',
          'Lhoob jantee gyn obbyr',
          'Aarloo son cur magh',
          'Stdin foshlit',
          'Greieyn currit er bun'
        ],
        bodies: [
          'Curryd repo path, failing test, ny stack trace. Tools: fs, git, exec, search, patch, http.',
          'Curryd prompt dy trigger tool calls. Supports multi-file edits, test runs, git ops, as web fetches.',
          'Curryd task. Planim, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Gabbylaa yaghyln natturalys ny kiartyn strughured. Shoh y rish: leeagh -> plynnee -> patch -> test -> curragh.',
          "filesystem, terminal, git, browser, search. Curryr mysh y chanys; ynshey'n diffs as curragh y testyn."
        ]
      },
      uwu: {
        headlines: [
          'uwu ready dy yeele!',
          'ta OpenAmer-san curragh',
          '*sonnyn keyboard bish*',
          'goll dy lhiattyn kiartyn er ynshey!',
          'curragh dy kiartyn!'
        ],
        bodies: [
          'curryr file buggy ny goal~ leeaghym, patchym, as testym, dy lhiattyn pawprints er y diff owo',
          'curryr y obbyr, foayllie bish ragh shoh~ curraghym commits glion as refactors gentyl, nyuu~',
          'curryr y message ewwor aynshydy! gollym dy lhiattyn y cuwprit, lhiattyn eh, as curragh test suite happy owo',
          'curryr path repo ny buggo as gollym dy lhiattyn eh uwu. gwr er code vaayl, kind dy yu~',
          'tarsym tests, edit fiwes, as open PRs please-wook. curryr y word, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Cre yannoo mayd jiu?',
        'Cre ta er dty aigney?',
        'Cre lhis OpenAmer y jeeaghyn er?',
        'C’raad lhis mayd toshiaght?',
        'Cre ta feme er cur tastey da?'
      ],
      bodies: [
        'Cur bug, branch, plaan ny smooinaght gyn kiartys. N’ghowym raad ny code as chyndaa mee eh dys y chied cheim kiart.',
        'Cur y code, y vraag ny yn ayrn raad t’ou er scan. Lhaihym yn stayd roish my vel mee jannoo caghlaaghyn.',
        'Cur y obbyr, y raad brisht ny y plaan nagh vel jeant dy slane. Cooney-ym mayd dy chyndaa eh dys obbyr.',
        'Cur y doilleeid, y dean ny yn coadane. Nee’m jannoo scrutaght hoshiaght as cummee’m y chied cheim kiart.',
        'Cur yn tushtey ta ayd. Cooney-ym mayd dy rheynn eh ayns plaan ny caghlaa.'
      ]
    },
    personaMode: {
      headlines: [
        'Ta y mod ${label} er. Cre lhis mayd dy obbraghey er?',
        'Cre lhis ${label} OpenAmer dy akin?',
        'Ta mod ${label} ready.',
        "C'red lhisagh ${label} OpenAmer cur e laue rish?",
        "Cre'n t'ynnagh?"
      ],
      bodies: [
        'Cur yn obbyr, yn phapyr, ny’n idea. Gaillym yn gollaght voice dy thie as cur yn obbyr er yn repo shen.',
        'Cur yn context ny’n pirt nyer. Gaillym yn personality dy thie.',
        'Cur yn problem, yn phapyr, ny’n idea. Gaillym yn personality dy thie.',
        'Cur yn obbyr ayns shoh. Gaillym yn obbyr er yn repo.',
        'Cur yn context dy mee as gaillym cur anseill ayns mod ${label}.'
      ]
    }
  }
})
