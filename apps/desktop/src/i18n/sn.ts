import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sn = defineLocale({
  keybinds: {
    actions: {
      'session.prev': 'Sessions yemakore',
      'session.slot.1': 'Kugadzira kushandisa kwezepo la kubvika 1',
      'session.slot.2': 'Kugadzira kushandisa kwezepo la kubvika 2',
      'session.slot.3': 'Kugadzira kushandisa kwezepo la kubvika 3',
      'session.slot.4': 'Kugadzira kushandisa kwezepo la kubvika 4',
      'session.slot.5': 'Kugadzira kushandisa kwezepo la kubvika 5',
      'session.slot.6': 'Kugadzira kushandisa kwezepo la kubvika 6',
      'session.slot.7': 'Kugadzira kushandisa kwezepo la kubvika 7',
      'session.slot.8': 'Kugadzira kushandisa kwezepo la kubvika 8',
      'session.slot.9': 'Kugadzira kushandisa kwezepo la kubvika 9',
      'session.focusSearch': 'Kuvumbura sessionsi',
      'session.togglePin': 'Pina / unpina kwezepo',
      'workspace.newWorktree': 'Worktree mpakati',
      'composer.focus': 'Chapinda kompyuta',
      'composer.modelPicker': 'Chapinda model picker',
      'composer.voice': 'Chapindwa / Chachapindwa kushoma',
      'view.toggleSidebar': 'Kugadzira sessions sidebar',
      'view.toggleRightSidebar': 'Kugadzira file browser',
      'view.toggleReview': 'Kugadzira review pane',
      'view.showFiles': 'Chapinda file browser',
      'keybinds.openPanel': 'Budirira kuchinja keyboard',
      'nav.commandPalette': 'Budirira palette yemurayiro',
      'nav.commandCenter': 'Vhura senta yemamiriro',
      'nav.settings': 'Vhura maitiro',
      'nav.profiles': 'Vhura mipirofaira',
      'nav.skills': 'Vhura ruzivo',
      'nav.messaging': 'Vhura meziji',
      'nav.artifacts': 'Vhura atifekti',
      'nav.cron': 'Vhura mabasa akapangidzwa',
      'nav.agents': 'Vhura ejeni',
      'session.new': 'Seshoni itsva',
      'session.newTab': 'Tabhu itsva yeSeshoni',
      'session.newWindow': 'Windho itsva',
      'session.next': 'Seshoni inotevera',
      'view.showTerminal': 'Dandisa timinali',
      'view.newTerminal': 'Timinali itsva',
      'view.nextTerminal': 'Timinali inotevera',
      'view.prevTerminal': 'Timinali yapambere',
      'view.closeTerminal': 'Dzinga timinali',
      'view.terminalSelection': 'Tumira sarudzo yeTiminali kuComposer',
      'view.closeTab': 'Dzinga tabhu',
      'view.reopenTab': 'Vhura futi tabhu rakadzingwa',
      'view.flipPanes': 'Shandura mabhande e-sidebar',
      'appearance.toggleMode': 'Togora chiedza/dota',
      'profile.default': 'Shandura kune profile yechokwadi',
      'profile.switch.1': 'Shandura kune profile 1',
      'profile.switch.2': 'Shandura kune profile 2',
      'profile.switch.3': 'Shandura kune profile 3',
      'profile.switch.4': 'Shandura kune profile 4',
      'profile.switch.5': 'Shandura kune profile 5',
      'profile.switch.6': 'Shandura kune profile 6',
      'profile.switch.7': 'Shandura kune profile 7',
      'profile.switch.8': 'Shandura kune profile 8',
      'profile.switch.9': 'Shandura kune profile 9',
      'profile.switch.10': 'Shandura kune profile 10',
      'profile.switch.11': 'Shandura kune profile 11',
      'profile.switch.12': 'Shandura kune profile 12',
      'profile.switch.13': 'Shandura kune profile 13',
      'profile.switch.14': 'Shandura kune profile 14',
      'profile.switch.15': 'Shandura kune profile 15',
      'profile.switch.16': 'Shandura kune profile 16',
      'profile.switch.17': 'Shandura kune profile 17',
      'profile.switch.18': 'Enda ku profile 18',
      'profile.next': 'Profile inotevera',
      'profile.prev': 'Profile yapambere',
      'profile.toggleAll': 'Togora muonekwa weprofile ose',
      'profile.create': 'Tenga profile',
      'composer.send': 'Tumira nhaurwa',
      'composer.newline': 'Isa murewo mutsva',
      'composer.steer': 'Endesa mwezo unobvira',
      'composer.queue': 'Nhaurwa yequeue',
      'composer.sendQueued': 'Tumira nzvimbo inotevera yequeue',
      'composer.mention': 'Reverera faira, folda, URLs',
      'composer.slash': 'Paleti yecommand yekuslashera',
      'composer.help': 'Rubatsiro rwakakurumidza',
      'composer.history': 'Saikira popover / history',
      'composer.cancel': 'Vala popover · kanisa run'
    },
    title: 'Kuchinja keyboard',
    subtitle: open => `Kliki shortcut kuti uichinja · ${open} inobudirira panel iyi.`,
    search: 'Shanda kuchinja…',
    rebind: 'Chinja',
    reset: 'Bvisa kune default',
    resetAll: 'Bvisa zvose',
    pressKey: 'Pindura chivi…',
    set: 'seta',
    conflictWith: label => `Zvakare zvakabatanidza ne “${label}”`,
    categories: {
      composer: 'Mubvunziri',
      profiles: 'Mipiro',
      session: 'Nguva',
      navigation: 'Kushandira',
      view: 'Tarisai'
    }
  },
  settings: {
    appearance: {
      embedsTitle: 'Zvakaiswa Mukati',
      embedsDesc:
        'Maonero akapfuma anouya kubva kumasaiti evamwe (YouTube, X, …). Bvunza inoratidza nzvimbo yekumirira kusvikira wabvumira imwe neimwe; Nguva dzose inoaisa otomatiki; Kudzima inochengeta zvinongedzo zvisina kuwedzerwa.',
      embedsAsk: 'Bvunza',
      embedsAlways: 'Nguva dzose',
      embedsOff: 'Kudzima',
      product: 'Chigadzirwa',
      productDesc: 'Mabasa ezvishandiso anonzwisisika kuvanhu nemapfupi akajeka.',
      technical: 'Hunyanzvi',
      technicalDesc: 'Batanidza maargs nemhedzisiro yezvishandiso isina kugadzirwa uye ruzivo rwepasi.',
      themeTitle: 'Mavara',
      themeDesc: 'Mapaleti edesktop chete. Modhi yakasarudzwa inoiswa pamusoro.',
      installTitle: 'Isa kubva kuVS Code',
      installDesc:
        'Namira ID yekuwedzera yeMarketplace (semuenzaniso dracula-theme.theme-dracula) kuti ushandure theme yemavara kuita palette yedesktop.',
      installButton: 'Isa',
      installing: 'Kuriisa…',
      installError: 'Hazvina kukwanisa kuisa theme iyoyo.',
      removeTheme: 'Bvisa theme',
      importedBadge: 'Yakaunzwa',
      pet: {
        title: 'Chipfuyo',
        intro:
          'Tora mascot ye petdex inofamba-famba inoyangarara pamusoro peapp uye inopindura kune zvinoitwa naOpenAmer — ichimhanya kana zvishandiso zvichiitwa, ichipembera pakubudirira, ichinyunyuta pakukanganisa.',
        restartHint:
          'Zvipfuyo zvinoda kutangisazve nokukasira — app iri kushanda yakatanga chiitiko ichi chisati chawedzerwa. Buda wovhura OpenAmer zvekare, wozodzoka pano.',
        on: 'Kubatidza',
        off: 'Kudzima',
        scaleTitle: 'Hukuru',
        scaleDesc: 'Shandura hukuru hwemascot inoyangarara. Inoshanda kwese nekukasira.',
        roamTitle: 'Dzungaira',
        roamDesc: 'Rega chipfuyo chidzungaire hwindo chega pachinenge chisina basa.',
        chooseTitle: 'Sarudza chipfuyo',
        chooseDesc: 'Kusarudza chimwe kunochiisa (kana zvichida) uye kunoita kuti chishande.',
        searchPlaceholder: 'Tsvaga zvipfuyo…',
        unreachable: 'Hatina kukwanisa kusvika kugallery ye petdex. Tarisa kubatana kwako uye vhura peji rino zvekare.',
        installedTag: 'Yakaiswa',
        generatedTag: 'Yakagadzirwa',
        deleteBody: 'Ichi chinobvisa chipfuyo zvachose — hachikwanisi kuiswazve.',
        deleteConfirm: 'Bvisa',
        renameTitle: 'Shandura zita rechipfuyo',
        renamePlaceholder: 'Zita rechipfuyo chako',
        renameSave: 'Chengetedza',
        noneAvailable: 'Hapana zvipfuyo zviripo zvekubatidza parizvino.',
        turnOnFailed: 'Hatigoni kuita kuti mupethu ishandise.',
        turnOffFailed: 'Hatigoni kuita kuti mupethu imise.',
        noMatch: query => `Hakuna zvipfuyo zvinofanana ne "${query}".`,
        countCapped: (cap, total) => `Kuratidza ${cap} ye ${total} — type kuti uchenje.`,
        count: n => `${n} mhuka${n === 1 ? '' : 's'}.`,
        uninstall: name => `Bvisa ${name}`,
        delete: name => `Dziba ${name}`,
        deleteTitle: name => `Dziba ${name}?`,
        rename: name => `Mutsa zita ${name}`,
        exportPet: name => `Buditsa ${name}`,
        adoptFailed: slug => `Haifanirwe kugadzirisa ${slug}`,
        uninstallFailed: slug => `Haifanirwe kubvisa ${slug}`,
        renameFailed: slug => `Haifanirwe kumuisa zita ${slug}`,
        exportFailed: slug => `Haifanirwe kubuditsa ${slug}`
      },
      installPlaceholder: 'Mushambisi wekuwedzerwa',
      title: 'Zvinoonekwa',
      intro:
        'Izi ndizvo zvinoenderana ne desktop chete. Mode inochengeta kukwenya; theme inochengeta accent palette uye chat surface styling.',
      colorMode: 'Mode yeRangi',
      colorModeDesc: 'Sarudza mode yakasimba kana uvaite OpenAmer itevera setting yako ye system.',
      toolViewTitle: 'Kuratidza Kutaura Tool',
      toolViewDesc: 'Product inochengeta raw tool payloads; Technical inoratidza yose input/output.',
      uiScaleTitle: 'Kwedzera UI',
      uiScaleDesc: (percent: number) =>
        `Inowedzera text uye controls kumapp yose. Cmd/Ctrl ne +, - uye 0 inoita. Current: ${percent}%.`,
      translucencyTitle: 'Window Kuponesha',
      translucencyDesc: 'Ona desktop yako kupinda window yose. macOS uye Windows chete.',
      backdropTitle: 'Chat Nzvimbo yeKumira',
      backdropDesc: 'Mutsvairo womutsvairo wokuposa kumapfuura kutaurirana.',
      embedsReset: (count: number) => `Reset ${count} zvinoenderana ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile =>
        `Rakachengetedzwa ${profile} profile — rimwe ne rimwe profile rinochengeta theme rake.`,
      installed: name => `Yakagadzirwa “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neon green pamusoro pemusviba — terminal ye matrix',
        ember: 'Crimson inotanga uye bronze — mafaniro e forge',
        midnight: 'Blue-violet yakadzika ine zvinowedzeredza zvishoma',
        mono: 'Grayscale yakachena — minimalist uye inotarisa',
        openamer: 'Neutrals yeglasi ine zvinowedzeredza zve OpenAmer blue',
        'openamer-2026': 'Grey dzisina ruvara, zviito zvakada kusviba, composer yepiritsi — mwero wa2026',
        slate: 'Bhuruu yeslate inotonhorera — theme yemugadziri akatarisisa',
        'openamer-2027':
          'Kanivhasi yemapepa akaturikidzana, rima rakasviba seobsidian, chiratidzo chimwe chebhuruu — chiyero cha2027'
      },
      themeSearchPlaceholder: 'Tsvaga ma theme ako kana VS Code Marketplace…',
      themeMarketplaceTag: 'Kubva kuVS Code Marketplace'
    },
    model: {
      tasks: {
        compression: {
          label: 'Kudzvanya',
          hint: 'Kupfupisa mamiriro'
        },
        skills_hub: {
          label: 'Hub yehunyanzvi',
          hint: 'Kutsvaga hunyanzvi'
        },
        approval: {
          label: 'Mvumo',
          hint: 'Kubvumira otomatiki kwakangwara'
        },
        mcp: {
          hint: 'Kufambisa zvishandiso zveMCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kugadzira musoro',
          hint: 'Misoro yesesonzi'
        },
        curator: {
          label: 'Muchengeti',
          hint: 'Ongorora kushandiswa kwehunyanzvi'
        },
        vision: {
          label: 'Kutona',
          hint: 'Kugadzira mifananidzo'
        },
        web_extract: {
          label: 'Kubudisa paWebhu',
          hint: 'Tsananguro yepaji'
        }
      },
      loading: 'Kuchinja chigadziso chemodeli...',
      appliesDesc:
        'Inobatika kuna seshoni dzitsva. Shandisa chisanganzwa chemodeli mucomposer kuti uhindure chata chichishandisa.',
      provider: 'Munopa',
      model: 'Modeli',
      applying: 'Kuchinja...',
      defaultsLabel: 'Zvinoreva',
      reasoning: 'Kufunga',
      reasoningOff: 'Chisiya',
      defaultsFailed: 'Kushaiwa kuchengeta zvinoreva zvemodeli',
      auxiliaryTitle: 'Modeli dzekubatsira',
      resetAllToMain: 'Dzosa zvose kumutemo',
      auxiliaryDesc:
        'Mabasa ekubatsira anoshanda pamodeli mutemo nezvinoreva. Pa modeli yakavanzirwa kune chibasa chipi nechipi kuti uhindure.',
      setToMain: 'Seta kumutemo',
      change: 'Hindura',
      autoUseMain: 'auto · shandisa modeli mutemo',
      providerDefault: '(munopa zvinoreva)',
      fallbackAdd: 'Wedzera chigadziriro',
      fallbackEmpty: 'Hakuna modeli dzechigadziriro — modeli yezvinoreva inoshandiswa isati ishaya.',
      notInCatalog: 'haipo murutondwe rwemodeli rwemunopa uyu — mabvunzo anga achibva kuna chigadziriro.',
      moaDesc:
        'Gadzira ma preset ane mazita anooneka semamodeli pasi pemupi weMixture of Agents. Mubatanidzi ndiro modeli rinoita basa — rinomhanyisa nhanho dzose dzedendere rematurusi uye mutengo mukuru wekushandisa unobhadharwa kumupi waro.',
      staleAux: (count, names, provider) =>
        `${count} basa rekubatsira${count === 1 ? '' : 's'} (${names}) richiri kumhanya pa${provider}, kwete modeli yako huru.`,
      otherProviders: 'vamwe vapi',
      setDefault: 'Isa sechisarudzo',
      addPreset: 'Wedzera preset',
      addReference: 'Wedzera modeli yereferensi',
      aggregator: 'Mubatanidzi'
    },
    providers: {
      connectAccount: 'Batanidza akaunti',
      haveApiKey: 'Une API key pachinzvimbo?',
      intro: 'Pinda nekunyoresa — hapana API key yekukopa. OpenAmer inokuitira kupinda mubrowser, pano muchiapp.',
      connected: 'Yabatanidzwa',
      collapse: 'Peta',
      connectAnother: 'Batanidza mumwe mupi',
      otherProviders: 'Vamwe vapi',
      disconnect: 'Bvisa kubatana',
      disconnectInTerminal: 'Bvisa kubatana (inoita murairo wekubvisa mu terminal)',
      removedTitle: 'Akaunti yabviswa',
      noProviderKeys: 'Hapana makiyi e-API emupi aripo.',
      searchKeys: 'Tsvaga vapi…',
      noKeysMatch: 'Hapana vapi vanowirirana nekutsvaga kwako.',
      localEndpoint: {
        title: 'Endpoint yemuno / yakasarudzwa',
        description:
          'Nongedzera OpenAmer kune endpoint ipi neipi inoenderana neOpenAI (Zyphra, vLLM, llama.cpp, Ollama, nezvimwe).'
      },
      loading: 'Kurodha vapi...',
      removeConfirm: provider => `Futa ${provider}?`,
      removeExternalGeneric: provider => `${provider} inochengetedzwa neCLI yake — futa apo.`,
      removeKeyManaged: provider => `${provider} inosetenzwa neAPI key. Ibudisa muAPI Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Izvi inoita "${command}" mumterminal kuti ifute chiremerkedzo.`,
      removeTerminalRunning: provider => `Kuitira ${provider} disconnect mumterminal…`,
      removedMessage: provider => `${provider} yafutwa.`,
      failedRemove: provider => `Haifutwi ${provider}`
    },
    sessions: {
      loading: 'Kurodha masession akachengetwa…',
      archivedTitle: 'Masession akachengetwa',
      archivedIntro:
        'Kurukurirano dzakachengetwa dzakavanzwa kubva pasidebar asi dzinochengeta mameseji adzo ese. Ctrl/⌘-click kurukurirano iri pasidebar kuti uichengete.',
      emptyArchivedTitle: 'Hapana chakachengetwa',
      emptyArchivedDesc: 'Chengetedza kurukurirano kuti uivanza pano.',
      unarchive: 'Bvisa kuchengetwa',
      deletePermanently: 'Dzima zvachose',
      restored: 'Zvadzoserwa',
      autoArchiveTitle: 'Chengetedza otomatiki kurukurirano dzakasakara',
      autoArchiveDesc:
        'Chengetedza otomatiki kurukurirano dzausina kubata kwenguva. Kurukurirano dzakasungirirwa hadzichengetedzwi, uye hapana chinodzimwa — kurukurirano dzakachengetwa dzinongouya pano.',
      autoArchiveDaysLabel: 'Chengetedza mushure me',
      autoArchiveDaysUnit: 'mazuva ekusaita chinhu',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Futa kwazvo "${title}"? Hazvina kugadzirwa.`,
      autoArchiveFailed: 'Haikwanisi kuwedzera auto-archive',
      defaultDirTitle: 'Dhairekitori yeprojekiti yechokwadi',
      defaultDirDesc:
        'Seshoni dzitsva dzitanga mudhairekitori iri usati waisa mumwe. Siya isina kusetenzwa kuti uite dhairekitori yako yekumusha.',
      defaultDirUpdated:
        'Dhairekitori yeprojekiti yechokwadi yakawedzerwa — tanga chata chitsva (Ctrl/⌘+N) kuti chibatsire',
      defaultsTo: label => `Inodefaulta ku ${label}.`,
      change: 'Shandura',
      choose: 'Sarudza',
      clear: 'Futa',
      notSet: 'Haikonzwe',
      failedLoad: 'Haikwane kugadzira sesi dzakachengetedzwa',
      unarchiveFailed: 'Kubuda pakuchengetedzwa kwakwira',
      deleteFailed: 'Kusvisa kwakwira',
      updateDirFailed: 'Haikwane kugadzira derekitori yechokwadi',
      clearDirFailed: 'Haikwane kufuta derekitori yechokwadi'
    },
    about: {
      versionUnavailable: 'Verisiini hairi kuwanikwa',
      updates: 'Kuvanduka',
      checkNow: 'Tarisa iyeZvino',
      checking: 'Kutarisa…',
      seeWhatsNew: 'Ona zvitsva',
      updateNow: 'Kuvanduka iyeZvino',
      releaseNotes: 'Mashoko emitsva',
      onLatest: 'Uri pa verisiini yekupedza.',
      installing: 'Kuvanduka kuri kuenderera mberi.',
      cantUpdate: 'Iyi vakisheni haisangokwanisi kuivandukira mukati me app.',
      cantReach: 'Hatigoni kukwira kuseva yekuvanduka.',
      tapCheck: 'Dzvaita "Tarisa iyeZvino" kuti utarise kuvanduka.',
      justNowSuffix: '· zvino',
      automaticUpdates: 'Kuvanduka otomatiki',
      automaticUpdatesDesc: 'OpenAmer inotarisa kuvanduka otomatiki mumusoro uye inokujairira kana imwe yakagadzirira.',
      never: 'Usi',
      justNow: 'Zvino',
      heading: 'OpenAmer yepakombiyuta',
      version: value => `Mutauro ${value}`,
      updateReady: count => `Chinonatsira chitsva chipo (${count} chinonatsira${count === 1 ? '' : 's'} chakapindwa).`,
      lastChecked: age => `Kupedzisira kwakawanzwa ${age}`,
      branchCommit: (branch, commit) => `Gungwa ${branch} · Chengeta ${commit}`,
      minAgo: count => `${count} mizuzu yapfuura`,
      hoursAgo: count => `${count} nguva yapfuura`,
      daysAgo: count => `${count} zuva yapfuura`
    },
    config: {
      none: 'Hapana',
      noneParen: '(hapana)',
      builtinOnly: 'Zvekakafukidzwa chete',
      notSet: 'Haisi kuviswa',
      commaSeparated: 'Mavara akazarairwa nekirasi',
      loading: 'Kurodziswa kumisikidzwa kweOpenAmer…',
      emptyTitle: 'Hapana chinokumisikidzwa',
      emptyDesc: 'Chidimbu chinhasi neakachinja',
      failedLoad: 'Kumisikidzwa kwakadhlira',
      autosaveFailed: 'Kuchengetwa otomatiki kwakadhlira',
      imported: 'Kumisikidzwa kwatorogwa',
      invalidJson: 'JSON yekumisikidzwa yakaipa',
      keepAwakeTitle: 'Chengeta komputera isina kurara',
      keepAwakeDesc:
        'Mumira kuti muchina uyu urare kuti mabasa ari mamore avo usiku zvichengete kuenderera. Screen inogona kuita raka.'
    },
    credentials: {
      pasteKey: 'Namira kiyi',
      optional: 'Hapana compulsory',
      enterValueFirst: 'Isa kukosha kana kuti value.',
      couldNotSave: 'Hatigoni kuchengeta chitupa chekusimbisa.',
      remove: 'Bvisa',
      pasteLabelKey: label => `Pindisa ${label} chiregedhi`,
      getKey: 'Tora chiregedhi',
      saving: 'Kuchengeta'
    },
    closeSettings: 'Dzima mabvunzo',
    exportConfig: 'Budisa config',
    importConfig: 'Isa config',
    resetToDefaults: 'Dzokera kumamiriro ekudefolti',
    resetConfirm: 'Dzokera mamiriro ose kuOpenAmer defaults?',
    exportFailed: 'Kubudisa kwakashaiwa',
    resetFailed: 'Kudzokera kwakashaiwa',
    nav: {
      providers: 'Vapa',
      providerAccounts: 'Mikana',
      providerApiKeys: 'Mafungiro eAPI',
      providerCustomEndpoints: 'Endpoints Ekusazve',
      gateway: 'Gata',
      apiKeys: 'Zvirongwa & Mafungiro',
      keybinds: 'Kutapira Pabhodhi',
      keysTools: 'Zvirongwa',
      keysSettings: 'Mabvunzo',
      mcp: 'MCP',
      archivedChats: 'Mataurirano Akachengetedzwa',
      about: 'Nezve',
      billing: 'Kukokeredzwa',
      notifications: 'Ndinyorero',
      plugins: 'Plaginsi',
      groups: {
        chat: 'Kurukurirana nemhinduro',
        connect: 'Kupinda nemakiyi',
        behavior: 'Maitiro',
        surface: 'Chitarisiko',
        system: 'Sisitimu'
      },
      appearanceViews: {
        display: 'Chiratidziro',
        language: 'Mutauro',
        pet: 'Mufambidzani',
        theme: 'Dingindira'
      },
      modelViews: {
        main: 'Modhi huru',
        fallback: 'Modhi dzekutsiva',
        auxiliary: 'Modhi dzebetsero',
        subagents: 'Vamiriri vadiki',
        moa: 'Musanganiswa weVamiriri'
      }
    },
    plugins: {
      title: 'Plaginsi dzeDesikiti',
      blurb:
        'Kugadzirisa UI zvakawanzwa muapp iyi — zvakagadzirwa nebuild, kana zvichibviswa mufolderi desktop-plugins (zvinoita nezve OpenAmer). Kukwira kunobvisa plugin zvichiri kushanda uye kunoenderana nekuverenga.',
      count: n => `${n} zvakagadzirwa`,
      openFolder: 'Vhura folderi yepluginsi',
      rescan: 'Onesha',
      reveal: 'Ratidza muFile Manager',
      enable: 'Simudza',
      disable: 'Dzima',
      failed: 'kushaiwa',
      empty: 'Hakuna pluginsi dzeDesikiti dzakagadzirwa nhasi.',
      kinds: {
        bundled: 'zvakagadzirwa',
        disk: 'pamusoro pedhiski',
        runtime: 'nenguva yekushanda'
      },
      manage: 'Tonga maplugin eagent'
    },
    notifications: {
      title: 'Ndinyorero',
      intro:
        'Ndinyorero dzeDesikiti dzekuchena, dzisina kugadzirwa neapp. Izvi ndezve chigadzwa — mumwe guta unogona kugadzira zvake.',
      enableAll: 'Simudza ndinyorero',
      enableAllDesc: 'Chinja chikuru. Dzima ichi kuti zviziviso zvese pazasi zvinyarare.',
      focusedHint: 'Zviziviso zvekupedza zvinongouya chete kana OpenAmer iri kumashure.',
      kinds: {
        approval: {
          label: 'Mvumo inodiwa',
          description: 'Kirairo yakamirira kuti ubvumidze kana kuramba.'
        },
        input: {
          label: 'Kupinza kunodiwa',
          description: 'OpenAmer yakabvunza mubvunzo kana kuti inoda pasiwedi kana chakavanzika.'
        },
        turnDone: {
          label: 'Mhinduro yagadzirira',
          description: 'Chikamu chapera apo OpenAmer yaiva kumashure.'
        },
        turnError: {
          label: 'Chikamu chakundikana',
          description: 'Chikamu chakapera nechikanganiso.'
        },
        backgroundDone: {
          label: 'Basa rekumashure rapera.',
          description: 'Kirairo yeteminari yekumashure yapera.'
        },
        credits: {
          label: 'Zviziviso zvekiredhiti',
          description: 'Kuwana kiredhiti kwakamiswa kana kudzoserwa.'
        }
      },
      test: 'Tumira chiziviso chekuyedza',
      testTitle: 'OpenAmer',
      testBody: 'Zviziviso zviri kushanda.',
      testSent:
        'Muedzo watumirwa. Kana pasina chinooneka, tarisa mvumo dzezviziviso dzeOS yako uye Kutarisa/Usavhiringidza.',
      testUnsupported: 'Iyi sisitimu haitsigire zviziviso zvechisikigo.',
      completionSoundTitle: 'Ruzha rwekupedza',
      completionSoundDesc: 'Inobva kana chero chemuridzi chipera. Sarudza chiratidzo uye uiratidze pano.',
      completionSoundPreview: 'Ratidza'
    },
    sections: {
      model: 'Modeli',
      chat: 'Taura',
      appearance: 'Muveiro',
      workspace: 'Nzvimbo yebasa',
      safety: 'Chengeto',
      memory: 'Rukuvhute & Maitiro',
      voice: 'Inzwi',
      advanced: 'Chipindura'
    },
    searchPlaceholder: {
      about: 'Nezve OpenAmer Desktop',
      config: 'Tsoka maitiro...',
      gateway: 'Kubatanidza kwaGateway...',
      keys: 'Tsoka zviro yeAPI...',
      mcp: 'Tsoka seva dzeMCP...',
      sessions: 'Tsoka ma seshoni akachengetedzwa...'
    },
    modeOptions: {
      light: {
        label: 'Chiedza',
        description: 'Chiedza chakakwirira'
      },
      dark: {
        label: 'Chirima',
        description: 'Nzvimbo yebasa isina kukweretera'
      },
      system: {
        label: 'Sistemu',
        description: 'Tevera zvinoenderana ne OS'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    envActions: {
      actionsFor: label => `Mabasa eku ${label}`,
      credentialActions: 'Mabasa ekuvhura',
      manageInKeys: 'Chengeta mu API Keys',
      docs: 'Mapepa',
      hideValue: 'Ficha mutengo',
      revealValue: 'Ratidza mutengo',
      replace: 'Dzosa',
      set: 'Seta',
      clear: 'Paradza'
    },
    gateway: {
      loading: 'Kupakwa maitiro egateway...',
      unavailableTitle: 'Maitiro egateway haikwanise',
      unavailableDesc: 'Bhuridzi yeIPC yedesktop haichibudisire maitiro egateway.',
      title: 'Kushandira Gateway',
      envOverride: 'Mhando dzeenvironment',
      intro:
        'OpenAmer Desktop inotanga gateway yake yerusha nechokwadi. Shandisa gateway yekure kana uchida kuti app iyi igadzirise backend yeOpenAmer iri kushanda pakomana kumwe kana pakati pe proxy inokurumidza. Sarudza profile pasi kuti igamuchire remote host yayo.',
      appliesTo: 'Inobatika ku',
      allProfiles: 'Profile dzose',
      defaultConnection: 'Kushandira kwakazara nekuprofile dzose dzisingazviite override.',
      profileConnection: profile =>
        `Kushandira kunoshanda kana “${profile}” ndiye profile inoshanda. Sarudza Shandisa gateway yekuzara kuti uibvise override yacho.`,
      envOverrideTitle: 'Mhando dzeenvironment inogadzirira session iyi yedesktop.',
      envOverrideDesc:
        'Regai OPENAMER_DESKTOP_REMOTE_URL uye OPENAMER_DESKTOP_REMOTE_TOKEN kuti mushandiswe setting yakachengetedzwa pazasi.',
      modeTitle: 'Nzira yeconnection',
      localTitle: 'Gatesi yokal',
      localDesc: 'Tanga OpenAmer backend yekuvamba pa localhost. Ichi ndechokwadi uye inoshanda pasina internet.',
      inheritTitle: 'Shandisa gatesi yekudefault',
      inheritDesc: 'Bvisa override yeprofile iyi uye shandisa connection yekudefault.',
      remoteTitle: 'Gatesi yekure',
      remoteDesc: 'Unganidze desktop shell iyi ku remote OpenAmer backend.',
      remoteAuthHint:
        'Gatesi dzine host dzinoshanda OAuth kana username uye password; dzine self-hosted dzinogona kushanda session token.',
      cloudTitle: 'OpenAmer yemugore',
      cloudDesc: 'Pinda pamwe chete ku OpenAmer Cloud uye sarudza kuagents ako pakonti yako — hakuna URL kupaista.',
      cloudSignInTitle: 'OpenAmer yemugore',
      cloudSignIn: 'Pinda ku OpenAmer Cloud',
      cloudSignedIn: 'Wapinda ku OpenAmer Cloud',
      cloudNeedsSignIn: 'Pinda ku OpenAmer Cloud kuti uwanire agents ako pakonti yako.',
      cloudSignedInDesc: 'Wapinda. Sarudza agent pazasi; session inorefresh zvishoma.',
      cloudAgentsTitle: 'Agents ako',
      cloudOrgPickerTitle: 'Sarudza shirika',
      cloudOrgSelect: 'Sarudza',
      cloudOrgChange: 'Shanduka shirika',
      cloudOrgRole: role => `Nzerere: ${role}`,
      cloudLoadingAgents: 'Kuchinja magentsi ako…',
      cloudNoAgents: {
        before: 'Hakuna magentsi akawanzwa pakonti iri. Batsira mumwe mu',
        linkText: 'poital yeOpenAmer',
        after: ', zvisina kudaro ongesera.'
      },
      cloudRefresh: 'Ongesera',
      cloudConnect: 'Unganidza',
      cloudConnecting: 'Chiunganidza…',
      cloudDiscoverFailed: 'Haichakwoni kuchinja magentsi ako eOpenAmer Cloud',
      cloudConnectFailed: 'Haichakwoni kunganidza kuna agent iyo',
      cloudSignInFailed: 'Kuingira OpenAmer Cloud kwakwira',
      cloudSignedOutTitle: 'Mabudirira kuOpenAmer Cloud',
      cloudSignedOutMessage: 'Yaparadza sesi yeOpenAmer Cloud.',
      cloudConnectedTitle: 'Zvauunganidzwa',
      cloudConnectedPill: 'Zvauunganidzwa',
      cloudConnectedTo: name => `Zvauunganidzwa ku ${name}.`,
      cloudAgentProvisioning: 'Kugadzira…',
      cloudStatusLabel: status => `Maitiro: ${status}`,
      remoteUrlTitle: 'URL yekure',
      remoteUrlDesc: 'URL yepasi yeremote dashboard backend. Prefixes zepath zvinobatsirwa, se /openamer.',
      probing: 'Kutsvaga kuti gateway inobatsira sei…',
      probeError: 'Haifike gateway iyi. Ongeza URL — njira yeauth ichabuda kana ichipindura.',
      signedIn: 'Wapinda',
      signIn: 'Pinda',
      signOut: 'Buda',
      signInWith: provider => `Pinda ne ${provider}`,
      authTitle: 'Kuvheneka',
      authSignedInPassword: 'Gateway inoshanda ne username uye password. Wapinda; session inorefresh zvishoma.',
      authSignedInOauth: 'Gateway inoshanda ne OAuth. Wapinda; session inorefresh zvishoma.',
      authNeedsPassword: 'Gateway inoshanda ne username uye password. Pinda kugadzira desktop app.',
      authNeedsOauth: provider => `Gateway inoshanda ne OAuth. Pinda ne ${provider} kugadzira desktop app.`,
      tokenTitle: 'Token ye session',
      tokenDesc:
        'Token ye session ye dashboard inoshandiswa pa REST uye WebSocket. Siya blank kuti uchengete token yakachengetwa.',
      existingToken: value => `Token yakavanzika ${value}`,
      savedToken: 'yakachengetwa',
      pasteSessionToken: 'Pasta token ye session',
      testRemote: 'Testa remote',
      saveForRestart: 'Chengeta pa restart inotevera',
      saveAndReconnect: 'Chengeta uye pinda futi',
      diagnostics: 'Kuvheneka',
      diagnosticsDesc: 'Ratidza desktop.log mu file manager yako — inochengeta kana gateway haichasvika.',
      openLogs: 'Vhura logs',
      incompleteTitle: 'Gateway yekure haigone',
      incompleteSignIn: 'Isa remote URL uye sign in pamberi pekuenda kure.',
      incompleteToken: 'Isa remote URL uye session token pamberi pekuenda kure.',
      incompleteSignInTest: 'Isa remote URL uye sign in pamberi pekuita test.',
      incompleteTokenTest: 'Isa remote URL uye session token pamberi pekuita test.',
      enterUrlFirst: 'Isa remote URL pachinangwa.',
      restartingTitle: 'Gateway connection inoramba.',
      savedTitle: 'Settings dzeGateway dzakachengetwa.',
      restartingMessage: 'OpenAmer Desktop ichadzoka kushandisa settings dzakachengetwa — shell ichagara yavhura.',
      savedMessage: 'Zvakachengetwa nekuti restart inotevera.',
      connectedTo: (baseUrl, version) => `Kushandisiswa ne ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway yekure inowanikwa.',
      signedOutTitle: 'Wabuda',
      signedOutMessage: 'Session yegateway yekure yakaparadzwa.',
      failedLoad: 'Settings dzeGateway dzakashaiwa kukwira.',
      signInFailed: 'Sign-in yakashaiwa.',
      signOutFailed: 'Sign-out yakashaiwa.',
      testFailed: 'Test yegateway yekure yakashaiwa.',
      applyFailed: 'Haikwanise kuisa maitiro egateway',
      saveFailed: 'Haikwanise kuchengeta maitiro egateway',
      sshTitle: 'Enda ne SSH',
      sshDesc:
        'OpenAmer inotangira kure ne SSH ikatunnelwa kuapp iyi — hazvina chaanotangira kana kuzvivhenekera. Inoda kugona kushandisa SSH yechivi kuna host.',
      sshTrustHint: 'Chivi chehost chekutanga chinotendeka nechikonzero; mhinduro dzekutanga dzinoshaya, dzichivala.',
      sshHostTitle: 'Mutengi',
      sshHostDesc: 'user@host, kana chizita chine chinhu chaHost chiri ku~/.ssh/config.',
      sshHostPick: 'Sarudza host…',
      sshHostPickTitle: 'Mutengi',
      sshHostPickDesc: 'Chizita chine chinhu chaHost chiri ku~/.ssh/config, kana Kuzvivakira kuti utaure chimwe.',
      sshHostCustom: 'Kuzvivakira (ingiza zvako)…',
      sshUserTitle: 'Mutumiaji',
      sshUserDesc: 'Chisina = ~/.ssh/config kana mutumiaji wako wezvino.',
      sshUserPlaceholder: 'kuva ~/.ssh/config',
      sshPortTitle: 'Poti',
      sshPortDesc: 'Chisina = 22 kana poti ye~/.ssh/config.',
      sshKeyTitle: 'Fairi yechokwadi',
      sshKeyDesc: 'Nzira yechivi chisina. Chisina = ssh-agent kana ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Nzira yeOpenAmer (isina kuzvibatsira)',
      sshOpenAmerPathDesc: 'Nzira yepamwe ye binary ye openamer kure. Chisina = zvinoenderana.',
      sshOpenAmerPathPlaceholder: 'zvinoita-kuzvibvumidza',
      sshTestConnection: 'Shaya SSH',
      sshConnect: 'Unganidza',
      sshButtonsHint: 'Kuchengeta kunetsa pakutanga kwakapfuura. Unganidza unogadzirisa zvino.',
      sshReachable: (host, platform) => `Kuwana: ${host} (${platform}) — OpenAmer kwawana`,
      sshIncompleteHost: 'Pinda SSH host pamberi pekuunganidza.',
      sshErrUnreachable: 'Haikwani kukuwira host iyo paSSH. Tarisa host, port, uye netiweki yako.',
      sshErrAuth:
        'Kuvimbisa SSH kwakashaiwa. Ngodza yako key mu ssh-agent (ssh-add) kana usete IdentityFile mu ~/.ssh/config — OpenAmer inoshanda ssh pasina kukurudza.',
      sshErrHostKey:
        'Key yehost yakashanduka tangu wakati waunganidza. Vimbisa kuti izvi zvakada, apo enda ssh-keygen -R <host> uye uunganidze futi.',
      sshErrNotInstalled:
        'OpenAmer haigere kuhost yeremoti. Igere ipapo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kana usete nzira yeOpenAmer.',
      sshErrPlatform:
        'Platfomu yeremoti haigoni. Mode yeOpenAmer Desktop SSH inobatsira Linux, macOS, uye Windows remote hosts.',
      sshErrTimeout: 'Unganidzo yeSSH yakapera nguva. Host inogona kuti haikwani kana iri kugara.',
      sshErrUpdateRequired: 'Gadzirisa OpenAmer kuhost yeremoti pamberi pekuunganidza ne Desktop SSH.',
      sshErrUnknown: 'Unganidzo yeSSH yakashaiwa.'
    },
    keys: {
      loading: 'Kupakwa API keys uye credentials...',
      failedLoad: 'API keys dzakashaiwa kupakwa',
      empty: 'Hakuna zvakagadzirwa mukategori iyi nhasi.'
    },
    mcp: {
      loading: 'Kupakwa MCP servers...',
      failedLoad: 'Config yeMCP yakashaiwa kupakwa',
      nameRequiredTitle: 'Zita rinofanira',
      nameRequiredMessage: 'Pa MCP server iyi config key.',
      objectRequired: 'Server config inofanira kuva JSON object',
      invalidJson: 'MCP JSON haigone',
      saveFailed: 'Kuchengeta kwakwira',
      removeFailed: 'Kubvisa kwakwira',
      gatewayUnavailableTitle: 'Gateway haipo',
      gatewayUnavailableMessage: 'Dzokorora gateway pamberi peku-reload MCP.',
      reloadedTitle: 'MCP tools dzokororwa',
      reloadedMessage: 'New tool schemas inobata pa fresh turns.',
      reloadFailed: 'MCP reload yakwira',
      savedTitle: 'MCP server yakachengetwa',
      savedMessage: name => `${name} inobata moro pa MCP reload.`,
      newServer: 'Server itsva',
      reload: 'Rodhazve MCP',
      reloading: 'Kureload...',
      emptyTitle: 'Hakuna MCP servers',
      emptyDesc: 'Wedzera stdio kana HTTP server kureveza MCP tools.',
      disabled: 'haigoni',
      editServer: 'Sunungura server',
      name: 'Zita',
      serverJson: 'JSON yesevha',
      remove: 'Bvisa',
      saveServer: 'Chengeta server',
      test: 'Shaya muenzaniso',
      testing: 'Kushaya...',
      testOk: count => `Kuwana — ${count} chishandiso${count === 1 ? '' : 's'} chinowanikwa`,
      testFailed: 'Muenzaniso wakashaiwa',
      enableServer: name => `Sunungura ${name}`,
      disableServer: name => `Dzima ${name}`,
      serverEnabled: name => `${name} yakasunungurwa — inobatika ku sessions dzitsva.`,
      serverDisabled: name => `${name} yakadzimwa — inobatika ku sessions dzitsva.`,
      toggleFailed: name => `Kushanduka ${name} kwakashaiwa`,
      tabServers: 'Masevera',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Kupakacha MCP katalogo...',
      catalogLoadFailed: 'MCP katalogo yakashaiwa kupakachwa',
      catalogEmpty: 'Hakuna nzvimbo dzekatalogo dzinowanikwa.',
      catalogInstalled: 'Yakagadzirwa',
      catalogEnabled: 'Yakasunungurwa',
      catalogNeedsInstall: 'Inoda kugadzirwa',
      catalogInstall: 'Isa',
      catalogInstalling: 'Kuisa...',
      catalogInstallStarted: name => `Kuisa ${name}... inobatika kuna sesi dzitsva kana zvapera.`,
      catalogInstallFailed: name => `Kusaisa ${name} kwakwira`,
      catalogEnvPrompt: name => `${name} inoda zvinyorwa`,
      catalogEnvRequired: 'Dzosa zvinhu zvinodikanwa pamberi pekuisa.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} yakavhurirwa`,
      statusConnecting: 'Kushandisa…',
      statusNeedsAuth: 'Inoda kuvhimbiswa',
      statusError: 'Dambudziko',
      statusOff: 'Chisiya',
      allServers: 'Seva dzose',
      authenticatedTitle: 'Vakavhimbiswa',
      authenticatedMessage: (server, count) => `${server}: ${count} zvishandiso`,
      waitingForBrowser: 'Kumirira bhauza…',
      authenticate: 'Vhimbisa',
      unsavedConnect: 'Hausina kuchengeta — chengeta mcp.json kuti ushandise.',
      enableTool: tool => `Vhura ${tool}`,
      disableTool: tool => `Dzima ${tool}`,
      noOutput: 'Hakuna chibudiswa fambiro.'
    },
    toolsets: {
      loadingConfig: 'Kugadzira kongirigishi',
      savedTitle: 'Chivakashe chakachengetedzwa',
      savedMessage: key => `${key} yagadzirwa.`,
      removedTitle: 'Chivakashe chabudiswa',
      removedMessage: key => `${key} yabudiswa.`,
      failedSave: key => `Kuchengeta ${key} kwakwira`,
      failedRemove: key => `Kubudisa ${key} kwakwira`,
      failedReveal: key => `Kuratidza ${key} kwakwira`,
      removeConfirm: key => `Bvisa ${key} ku .env?`,
      set: 'Konzera',
      notSet: 'Haikonzwe',
      selectedTitle: 'Munopa wakasaurwa',
      selectedMessage: provider => `${provider} zvino yakashanda.`,
      failedSelect: provider => `Kusviba kuchinja ${provider}`,
      failedLoad: 'Kuseta chishandiso chakwira kupinda',
      noProviderOptions:
        'Chishandiso ichi hazvina zviitiko zvekuveza — chigadzirise uye chichashanda nechigadzwa chako.',
      noProviders: 'Hakuna vavezi vanoenderana nechishandiso ichi panguva ino.',
      ready: 'Yagadzirwa',
      needsSignIn: 'Inoda kupinda',
      needsSetup: 'Inoda kugadzirwa',
      openamerIncluded: 'Inenge yakatangwa neOpenAmer subscription — pinda muOpenAmer Portal kugadzirisa.',
      openamerAuthNeededTitle: 'Pinda muOpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} yakachengetedzwa asi haigadzirise kusvikira upinde muOpenAmer Portal.`,
      openamerAuthSignIn: 'Pinda',
      openamerAuthDoneTitle: 'OpenAmer Portal yakavandudza',
      openamerAuthDoneMessage: 'Backend dzako dzesubscription dzino dzinogadzirwa.',
      openamerAuthFailed: 'Kupinda muOpenAmer Portal hakuna kwapedziswa',
      noApiKeyRequired: 'API key haifaniri.',
      postSetupHint: step =>
        `Backend ino inoda kugadzirwa rimwe nguva (${step}). Inoshanda pamushini uyu — inogona kutorwa mazuva mana.`,
      postSetupInstalledHint: 'Yakagadzirwa. Budisa setup chete kana chinhu chakwira.',
      postSetupRun: 'Endesa setup',
      postSetupRerun: 'Budisa setup',
      postSetupInstalled: 'Yakagadzirwa',
      postSetupRunning: 'Kuinstola…',
      postSetupStarting: 'Kutanga…',
      postSetupCompleteTitle: 'Setapu yapera',
      postSetupCompleteMessage: step => `${step} yainstorwa.`,
      postSetupErrorTitle: 'Setapu yapera nezviputsa',
      postSetupErrorMessage: step => `Tarisa ${step} log.`,
      postSetupFailed: step => `Kushandisa ${step} setapu kwakashata`,
      webSearchActive: backend => `Tsoka: ${backend}`,
      webExtractActive: backend => `Kubudisa: ${backend}`,
      webCapabilityUnset: 'haigadzirwi',
      webUseForSearch: 'Shandisa kuti Tsoka',
      webUseForExtract: 'Shandisa kuti Kubudisa',
      webUsedForSearch: 'Tsoka mubhadho',
      webUsedForExtract: 'Kubudisa mubhadho',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} manje inoshanda web ${capability}.`,
      failedSelectCapability: provider => `Kugadzira ${provider} kwakashata`,
      loadingModels: 'Kupakacha orodha ye model...',
      modelSectionTitle: 'Modeli',
      modelCount: count => `${count} modeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Inoshandiswa',
      modelDefault: 'chokwadi',
      modelInactiveHint: 'Sarudza backend iyi kuti uchenje model yacho.',
      modelSelectedTitle: 'Model yasaurwa',
      modelSelectedMessage: model => `${model} inobatika kuna sessions dzitsva.`,
      failedSelectModel: model => `Haichake kusarudza ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend yeexecution',
        loading: 'Kutarisa backends dzexecution…',
        failedLoad: 'Haichakwani kugadzira backends dzterminal',
        ready: 'Yagadzirwa',
        needsSetup: 'Inoda kugadzirwa',
        unavailable: 'Haichoni',
        inUse: 'Inoshanda',
        selectedTitle: 'Backend yasaurwa',
        selectedMessage: backend => `Mavhurwa aterminal anoshanda kupinda ${backend}. Inobatika kuna sessions dzitsva.`,
        failedSelect: backend => `Haichake kusarudza ${backend}`,
        needsSetupHint: 'Uno sarudza backend iyi nhasi — mavhurwa achakwira kusvikira kugadzwa kwapera.'
      }
    },
    customEndpoints: {
      title: 'Nzvimbo dzekugumira dzakagadzirwa',
      delete: 'Dzima nzvimbo yekugumira',
      emptyTitle: 'Hapana nzvimbo dzekugumira dzakagadzirwa',
      emptyDesc: 'Wedzera nzvimbo yekugumira inoenderana neOpenAI pazasi.',
      providerId: 'ID yemupi',
      endpointUrl: 'URL yenzvimbo yekugumira',
      defaultModel: 'Modhi yekutanga',
      apiKey: 'Kiyi yeAPI',
      useForNewChats: 'Shandisa pakurukurirana kutsva',
      discover: 'Tsvaga modhi',
      newEndpoint: 'Endpoint idzva'
    },
    computerUse: {
      checking: 'Kutarisa mamiriro eComputer Use…',
      installHint: 'Isa i cua-driver backend iri pasi kuti udrive iyi muchina.',
      screenRecording: 'Kurekodha skrini',
      driverHealth: 'Utangiriro hwe driver',
      ready: 'Computer Use yakagadzira. Kumbira iagent kuti itore app uye clicke hapana.'
    },
    uninstall: {
      dangerZone: 'Nzvimbo yakakanganwa',
      confirm: 'Erusa kubvisa',
      action: 'Bvisa OpenAmer',
      guiTitle: 'Bvisa Chat GUI chete',
      guiDesc: 'Bvisa iyi desktop app. IOpenAmer agent, yako config, nematafiriro zose zvinogaramba.',
      guiConsequence: 'i desktop Chat GUI (i app iyi nedata yayo)',
      liteTitle: 'Bvisa GUI + agent, chengeta data yangu',
      liteDesc:
        'Bvisa i app ne iOpenAmer agent, asi chengeta config, matafiriro, ne secrets kuti uye reinstall mangwanani.',
      liteConsequence: 'i Chat GUI ne iOpenAmer agent (config, matafiriro, ne secrets zvinochengetwa)',
      fullTitle: 'Bvisa zvese',
      fullDesc:
        'Bvisa i app, i agent, nedata yose yemushandisi - config, matafiriro, mabasa akaschedhuled, secrets, logs.',
      fullConsequence: 'ZVOSE - i Chat GUI, i OpenAmer agent, ne yako config yose, matafiriro, secrets, ne logs'
    },
    billingUi: {
      threshold: 'Muganhu',
      thresholdAria: 'Muganhu we auto-refill',
      reloadTo: 'Dzaurira kuna',
      reloadToAria: 'Mari yeku dzaurira ye auto-refill',
      turnOffQuestion: 'Kangwa auto-refill?',
      turnOff: 'Kangwa',
      disable: 'Kumisa',
      openVerification: 'Vhura peji yekusimbisa',
      dismiss: 'Batanza',
      waiting: 'Kutarira link yekusimbisa…',
      verifyToContinue: 'Simbisa kuti uenderi mberi',
      openPortal: 'Vhura portal',
      currentPlan: 'Yakati yacho',
      scheduled: 'Yakagadzwa',
      downgrade: 'Dhaivha',
      backToBilling: 'Dzokera kune kubilling',
      plans: 'Maplano',
      noPlans: 'Hapana maplano ari kuwanikwa kuchinja kwaizvino.',
      tryAgain: 'Edza zvakare'
    },
    memoryProvider: {
      loadFailed: error => `Kutadza kurodha marongero emupi wendangariro: ${error}`,
      retry: 'Edza zvakare',
      loading: 'Kurodha seta yememory provider...',
      settingsTitle: label => `Zvigadziriso zve ${label}`,
      pillSet: label => `${label} yakaiswa`,
      pillUnset: label => `${label} haina kuiswa`,
      fullConfig: 'Config yakakwana…'
    }
  },
  composer: {
    placeholderStarting: 'Kutanga OpenAmer...',
    placeholderReconnecting: 'Kubatana patsva neOpenAmer…',
    placeholderFollowUp: 'Tumira kutevera',
    startVoice: 'Tanga hurukuro yezwi',
    queueMessage: 'Isa meseji mumutsara',
    steer: 'Tungamira kushanda kwazvino',
    stop: 'Mira',
    send: 'Tumira',
    speaking: 'Kutaura',
    transcribing: 'Kunyora mashoko',
    thinking: 'Kufunga',
    muted: 'Yakadzimwa',
    listening: 'Kuteerera',
    muteMic: 'Dzimisa maikorofoni',
    unmuteMic: 'Dzosa maikorofoni',
    stopListening: 'Mira kuteerera uye tumira',
    stopShort: 'Mira',
    endConversation: 'Pedza hurukuro yezwi',
    endShort: 'Pedza',
    stopDictation: 'Mira kunyora mashoko',
    transcribingDictation: 'Kunyora mashoko ekutaura',
    voiceDictation: 'Kunyora nezwi',
    speakReplies: 'Verenga mhinduro zvinonzwika',
    stopSpeakingReplies: 'Mira kuverenga mhinduro zvinonzwika',
    lookupLoading: 'Iri kutsvaga…',
    lookupNoMatches: 'Hapana zvakawanikwa.',
    lookupTry: 'Edza',
    lookupOr: 'kana',
    commonCommands: 'Mirairo yakajairika',
    hotkeys: 'Makiyi ekukurumidza',
    helpFooter: 'inovhura paneru yakazara · backspace inobvisa',
    commandDescs: {
      '/help': 'rondedzerwo yakazara yemirairo + makiyi ekukurumidza',
      '/clear': 'tanga chikamu chitsva',
      '/resume': 'enderera nechikamu chekare',
      '/details': 'daira mwero werondedzero',
      '/copy': 'kopa zvakasarudzwa kana meseji yekupedzisira yemubatsiri',
      '/quit': 'buda openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'reva mafaera, maforodha, maURL, git',
      'composer.slash': 'paleti yemirairo yeslash',
      'composer.help': 'rubatsiro urwu rwekukurumidza (delete yekubvisa)',
      'composer.sendNewline': 'tumira · Shift+Enter yemutsara mutsva',
      'composer.sendQueued': 'tumira chikamu chinotevera chakamirira',
      'keybinds.openPanel': 'nzira pfupi dzese dzekhibhodi',
      'composer.cancel': 'vhara bhokisi rinobuda · kanzura kumhanya',
      'composer.history': 'chinja bhokisi rinobuda / nhoroondo'
    },
    message: 'Meseji',
    wakingProfile: profile => `Kumuka ${profile}…`,
    newSessionPlaceholders: [
      'Tiri kuvaka chii?',
      'Ipa OpenAmer basa',
      'Uri kufunga nezvei?',
      'Tsanangura zvaunoda',
      'Chii chatinofanira kugadzirisa?',
      'Bvunza chero chinhu',
      'Tanga nechinangwa'
    ],
    followUpPlaceholders: [
      'Tumira chiteverero',
      'Wedzera mashoko',
      'Natsiridza chikumbiro',
      'Chii chinotevera?',
      'Enderera mberi',
      'Endesa mberi',
      'Gadzirisa kana kuenderera'
    ],
    attachUrlTitle: 'Batanidza URL',
    attachUrlDesc: 'OpenAmer ichatora peji uye ichiipinza semamiriro echikamu chino.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Isa URL yakazara, semuenzaniso ',
    attach: 'Batanidza',
    queued: count => `${count} Yakamirira`,
    queuedPaused: count => `${count} Yakamirira — yakamiswa`,
    attachmentOnly: 'Chikamu chine chakabatanidzwa chete',
    emptyTurn: 'Chikamu chisina chinhu',
    attachments: count => `${count} chakabatanidzwa${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kugadzirisa munzvimbo yekunyora',
    editingQueuedInComposer: 'Kugadzirisa chikamu chakamirira munzvimbo yekunyora',
    queueEdit: 'Gadzirisa',
    queueSendNext: 'Inotevera',
    queueSend: 'Tumira',
    queueDelete: 'Dzima',
    queueResume: 'Enderera',
    queueResumeTip: 'Yakamiswa neMisa — enderera kutumira zvikamu zvakamirira',
    queueStuckTitle: 'Meseji iri mumutsara haina kutumirwa',
    queueStuckBody:
      'Chikamu chiri mumutsara chakaramba chichitadza kutumirwa. Chichiri mumutsara — edza kuchitumira zvakare.',
    previewUnavailable: 'Kutaridza hakuripo',
    previewLabel: label => `Kutaridza ${label}`,
    couldNotPreview: label => `Hazvina kukwanisika kutaridza ${label}`,
    removeAttachment: label => `Bvisa ${label}`,
    dictating: 'Kutaura kuchinyorwa',
    preparingAudio: 'Kugadzirira odhiyo',
    speakingResponse: 'Kutaura mhinduro',
    readingAloud: 'Kuverenga zvinonzwika',
    themeSuggestions: 'Mazano emadingindira edhesikopu',
    noMatchingThemes: 'Hapana madingindira anoenderana.',
    themeTryPre: 'Edza ',
    themeTryPost: '.',
    attachLabel: 'Batanidza',
    files: 'MaFaira…',
    folder: 'Folda…',
    images: 'Mifananidzo…',
    pasteImage: 'Pinda mufananidzo',
    url: 'URL…',
    promptSnippets: 'Zvidimbu zvePrompt…',
    tipPre: 'Chirevo: nyora ',
    tipPost: ' kuti uone mafaera mukati.',
    snippetsTitle: 'Zvidimbu zvePrompt',
    snippetsDesc: 'Sarudza prompt yekutanga kuti uise mu composer.',
    dropFiles: 'Pisa mafaera kuti ubatanidze',
    dropSession: 'Pisa kuti ubatanidze nhaurirano iyi',
    snippets: {
      codeReview: {
        label: 'Ongororo yeCode',
        description: 'Ongorora shanduko iripo kuti uone regressions, ma edge cases akarasika, uye ma test asina.',
        text: 'Ndapota ongorora izvi kuti uone bugs, regressions, uye ma test asina.'
      },
      implementationPlan: {
        label: 'Chirongwa chekuisa',
        description: 'Tsanangura nzira usati wapinda mu code kuitira kuti diff irambe yakatarisana.',
        text: 'Ndapota gadzira chirongwa chekuisa chakapfupika usati washandura code.'
      },
      explainThis: {
        label: 'Tsanangura izvi',
        description: 'Tungamira maitiro ekodhi yakasarudzwa uye bata mafaera akakosha.',
        text: 'Ndapota tsanangura maitiro aya uye ndiratidze mafaera akakosha.'
      }
    },
    promptLab: {
      title: 'Lab yemirairo',
      description: 'Tsvaga, tarisa nemusoro, kana kuchengeta mirairo yako.',
      searchPlaceholder: 'Tsvaga mirairo',
      saved: 'Mirairo yakachengetwa',
      savedEmpty: 'Hapana mirairo yakachengetwa parizvino',
      topicsTitle: 'Misoro',
      showLess: 'Ratidza zvishoma',
      showMore: 'Ratidza zvakawanda',
      filterAll: 'Zvose',
      filterCore: 'OpenAmer',
      filterOwn: 'Yangu',
      empty: 'Hapana murairo unoenderana',
      emptyHint: 'Sarudza mumwe musoro kana kudzima tsvakiridzo.',
      newPrompt: 'Murairo mutsva',
      newPromptTitle: 'Musoro',
      newPromptBody: 'Chinyorwa chemurairo chine [nzvimbo dzekuzadza]',
      savePrompt: 'Chengeta murairo',
      cancelPrompt: 'Kanzura',
      bookmark: 'Isa bhukimaka pamurairo',
      unsavePrompt: 'Bvisa bhukimaka',
      removePrompt: 'Dzima murairo',
      suggestedByCore: 'Wakakurudzirwa naOpenAmer',
      createdByYou: 'Wakagadzirwa newe',
      insertHint: 'Pamurairo inoipinza mumunda wekunyora',
      topics: {
        analyze: 'Ongorora',
        ask: 'Bvunza',
        assist: 'Batsira',
        followUp: 'Tevera',
        code: 'Kodhi',
        create: 'Gadzira',
        edit: 'Chinja',
        learn: 'Dzidza',
        optimize: 'Natsiridza',
        personalize: 'Gadzirira iwe',
        prepare: 'Gadzirira',
        troubleshoot: 'Tsvaga dambudziko'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Enzanisa ongororo inobatsirwa neAI neongororo yemaoko ye [purpose]: simba, nzvimbo dzisingaonekwi, uye ndeipi nzira inokunda pachiitiko chipi.',
          title: 'Enzanisa AI neongororo yemaoko'
        },
        'compare-options': {
          body: 'Nyora zvakanaka nezvakaipa zve [Option A] ne [Option B] zve [project] pachiyero chimwechete, wozokurudzira chimwe nechikonzero.',
          title: 'Pima sarudzo A naB'
        },
        'compare-history': {
          body: 'Enzanisa kuti [projects or approaches] dzakaita sei mu [time range] uye tora zvidzidzo zvichiri kushanda.',
          title: 'Enzanisa mashandiro ekare'
        },
        'summarize-differences': {
          body: 'Pfupisa misiyano mikuru pakati pe [tool 1] ne [tool 2] ye [use case] mutafura: kugona, mutengo, kushanda, njodzi.',
          title: 'Pfupisa misiyano yezvishandiso'
        },
        'root-cause': {
          body: 'Ongorora [symptom] uye patsanura chikonzero chikuru nemhedzisiro yacho. Pafungidziro imwe neimwe, taura cheki ingaratidza kuti ifungidziro iyi ndeyenhema.',
          title: 'Patsanura chikonzero nechiratidzo'
        },
        'measure-claim': {
          body: 'Chirevo changu ndechekuti [claim]. Tsanangura chiyero chaicho chaizoratidza kana kuramba izvi, wozochiita uye wotaura nhamba.',
          title: 'Shandura chirevo kuita chiyero'
        },
        'clarify-scope': {
          body: 'Usati waita [task], ndibvunze mibvunzo mishanu iyo mhinduro dzayo dzaizonyanya kuchinja dhizaini.',
          title: 'Jekesa usati wavaka'
        },
        'challenge-assumptions': {
          body: 'Nyora maronda ega plani inoita pamusoro [area]. Cherega izvo zvakagadziriswa uye izvo zvakagadzirwa.',
          title: 'Cherega kuvakashinga kwakavakirwa'
        },
        'whats-missing': {
          body: 'Chii chinotarwa kuti [goal] yapera? Zvai zvakakanganwa muzvidzo, muedzo, mibhurodhi ne kugadzirisa zvakakanganwa.',
          title: 'Chii chinotarwa'
        },
        'decision-record': {
          body: 'Nyora rekodi pfupi yesarudzo ye [decision]: mamiriro, sarudzo dzakafanaka, sarudzo yakaitwa, mizero, uye izvo zvingachinja sarudzo iyoyo.',
          title: 'Nyora rekodi yesarudzo'
        },
        'second-opinion': {
          body: 'Shanda semudzviti we [plan or code]. Kupi waunotarisa kuti uchatyira, uye ndiyo chengetso rinoshanda rine mutengo?',
          title: 'Wana maonero echipiri'
        },
        'plan-my-day': {
          body: 'Rongoronga basa risina kuperuka mumusoro wechirimo uye sarudza zvinhu zvitatu ndinofanira kuita nhasi, pamusoro pechikomo chekwa.',
          title: 'Rongoronga basa rangu'
        },
        'summarize-thread': {
          body: 'Pungurira iyi conversation: sarudzo dzakaitwa, mibvunzo yakavakidzwa, uye zvino zvichaitika. Ita kuti isingapfuuri mashoko 150.',
          title: 'Pungurira iyi thread'
        },
        'draft-reply': {
          body: 'Gadzira mharidzo ye [message] nemutindo wangu: pfupi, zvakakwana, hapana zvakawanda. Zvai zvandinoda kubva kwawo.',
          title: 'Gadzira mharidzo'
        },
        checklist: {
          body: 'Shandura [goal] kuita checklist yakarongorwa, ine nhanho yekugadzirisa pane chimwe chinhu chinenge, kuti hapana chinhu chingagadzirwa kuti chapera pasi remuzvidzo.',
          title: 'Shandura izvi kuita checklist'
        },
        'meeting-notes': {
          body: 'Shandura mashoko aya kuita zvekuita, uye wotora mutumi uye nhanho inotevera, uye wobva wonyora izvo zvisina kusarudzwa.',
          title: 'Mashoko kuita zvekuita'
        },
        'resume-work': {
          body: 'Verenga chimiriro chechirimo chazvino uye ndizivise chaizvo kuti takatanga kupi, zvakagadziriswa zvipi, uye nhanho inotevera.',
          title: 'Komerera kwatakanga taimira'
        },
        'find-open-todos': {
          body: 'Tsvaga chirimo chazvino che TODO, FIXME nekodha dzakapera zvisingakwanisi, uye wozvonga ngozi yavo kana vachisiwa.',
          title: 'Tsvaga zvakapera'
        },
        'recap-session': {
          body: 'Dai recap yesesini yekupedziswa pa [topic]: zvakachinja mudisk, zvakanga zvichiitwa chete, uye zvichiri zvoda kusingatisirwe.',
          title: 'Dai recap yesesini yekupedziswa'
        },
        'catch-up-changes': {
          body: 'Ndionzve zvakachinja murepo iyi kubva [date or commit], uye wosarudza shanduko dzemaitiro kubva kuzvakangorongorwa nekumisanganidza.',
          title: 'Dzokorora shanduko'
        },
        'restore-context': {
          body: 'Dzorerazve mamiriro angu e [task] kubva ku repo uye zvinyorwa: chii chinoitwa, sei chiri kuyedzwa, uye kupi kunowanzo kukanganisa',
          title: 'Dzorerazve mamiriro angu'
        },
        'code-review': {
          body: 'Ongorora shanduko iripo ye regressions, dropped edge cases uye missing tests. Rondedzera zvaunowana nezve severity, pamwe ne faira uye mutsetse',
          title: 'Ongororo ye code'
        },
        'implementation-plan': {
          body: 'Nyora hurongwa diki usati watanga code: faira, hurongwa hwekushandura, njodzi, uye maitiro ekuyedza nhanho yega yega',
          title: 'Hurongwa hwekushandisa'
        },
        'explain-this': {
          body: 'Tsanangura maitiro aya uye ndiratidze faira makuru: panzvimbo yekupinda, kutakurwa kwedata, uye chikamu chisiri pachena',
          title: 'Tsanangura code iyi'
        },
        'write-tests': {
          body: 'Nyora ma test anodiwa ne shanduko iyi, kusanganisira imwe inobudirira isati yagadziriswa. Mhanya ma test uye ratidza mhinduro',
          title: 'Nyora ma test asiri'
        },
        'find-bug': {
          body: 'Tsvaga kuti sei [symptom] ichiitika. Gadzira hypothesis imwe panguva, bvunza kana kuuraya ne measurement, uye chete ipapo shandura code',
          title: 'Tsvaga bug'
        },
        'tighten-diff': {
          body: 'Dzikisa shanduko iyi kuita diff diki inogadzirisa dambudziko. Rondedzera zvauchasiya uye nei',
          title: 'Chengetedza diff diki'
        },
        'scaffold-feature': {
          body: 'Gadzira [feature] kubva pakutanga kusvika pakupedzisira: data model, panzvimbo yekupinda, ma test uye magwaro. Zita faira rega rega raunogadzira',
          title: 'Gadzira feature'
        },
        'write-readme': {
          body: 'Nyora README yeprojekti iyi: chii chinoitwa, maitiro ekumhanya, maitiro ekuyedza kuti ishande, uye zvipingamupinyi zviripo',
          title: 'Nyora README'
        },
        'api-endpoint': {
          body: 'Wedzera endpoint ye [resource]: nzira, validation, error cases uye test imwe neimwe. Tevedzera maitiro aripo',
          title: 'Wedzera endpoint'
        },
        'ui-component': {
          body: 'Gadzira [component] uchishandisa primitives aripo: mamiriro ekurodha, kusina chinhu, kukanganisa uye zvizere, pamwe nekushandisa keyboard',
          title: 'Gadzira UI component'
        },
        'sample-data': {
          body: 'Gadzira data re sample chaiyo ye [entity]: mitsara 20 inoratidza edge cases UI inofanira kubata',
          title: 'Gadzira data re sample'
        },
        'rename-across': {
          body: 'Rename [old name] kuita [new name] kune chii chiri muhurume, kusvika panyama, madokumenta ne config. Ratidza runhumbo racho usati wachinja.',
          title: 'Rename mukodha base'
        },
        'extract-function': {
          body: 'Bura [block] muita basa rine zita, usiye test. Chengeta maitiro akachengetse ndoupa kuti chii zita chakakodzera.',
          title: 'Bura basa'
        },
        'migrate-api': {
          body: 'Chengeta [call site] ku [new API]. Nyorodza mutsara wega wega wemaitiro uye wo test ne test.',
          title: 'Chengeta ku API idzva'
        },
        'update-deps': {
          body: 'Gadzirisa [dependency] kuita vhezheni idzva inoenderana, mhanya nzvimbo, uye womirira zvakap broke uye ne diff yakagadzirisa.',
          title: 'Gadzirisa zvinoenderana'
        },
        'format-pass': {
          body: 'Mhanya formatter pa [path] semutemo wega wega kuti shanduko inotevera inoshanda zvakanyore. Chenga kuti diff chete chine formatter.',
          title: 'Mutsara wega wega weformatter'
        },
        'tour-codebase': {
          body: 'Ndipa tour yekuverenga yegodha rino: mafaive anotsanangura zvakawanda, muzvinyiriro zvakakodzera, mutsara mumwe mutsara.',
          title: 'Tora tour yegodha'
        },
        'teach-concept': {
          body: 'Ndidzidzise [concept] uchiwana pane zvinoziva nezve [related thing], uchiine muenzaniso mumwe uye trapu mumwe.',
          title: 'Ndidzidzise concept'
        },
        'trace-dataflow': {
          body: 'Tsvaga [value] kubva pane inopinda muhurume kusvika pane inochengetwa uye kuratidzwa. Zvina zve hopu zvose zvefajuru ne basa.',
          title: 'Tsvaga kufamba kwemashoko'
        },
        'quiz-me': {
          body: 'Ndibvunise [topic] nemubvunzo mitatu uye mitatu inowedzerera, ipapo ndizvirise izvo zvandakakombwa.',
          title: 'Ndibvunise'
        },
        'reading-list': {
          body: 'Ndipa runhumbo rwekuverenga rurefu pa [topic]: zvakanga zvanyika zvokutanga, kune rimwe zvese kuti rinopindura chii uye zvisingapinduri.',
          title: 'Gadzira runhumbo rwekuverenga'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] uye zvina zvishoma zvinetatu zvakanyanya uye manhamba. Usachinja chinhu kusvika kana kuyera kwachakadzwa.',
          title: 'Profile nzira inotamba'
        },
        'reduce-tokens': {
          body: 'Cheudza mari yetoken ye [prompt or request] nehafu usakanganise zvinhu zvinoshanda mhinduro. Ratidza zvakanga uye zvakava.',
          title: 'Cheudza mari yetoken'
        },
        'cache-plan': {
          body: 'Yakata cache ye [call]: kiyi, kugadzirwa, njodzi yekusvika uye test inoratidza kuti kuverenga kwekare hakukone kuitika.',
          title: 'Wedzera cache'
        },
        'query-tuning': {
          body: 'Ita kuti [query] ikurumidze uye ratidza chirongwa isati yaitwa nemushure. Kana chirongwa chisina kuchinja, taura uye mira.',
          title: 'Gadzirisa query'
        },
        'bundle-size': {
          body: 'Tsanangura chakaita kuti [bundle] ikure ne [size] uye chibvise pasina kuchinja maitiro. Ratidza musiyano wehukuru.',
          title: 'Deredza bundle'
        },
        'set-tone': {
          body: 'Kubva zvino pindura ne [tone, e.g. blunt and short]. Chengetedza code nemacommit muChirungu.',
          title: 'Isa matauriro'
        },
        'set-format': {
          body: 'Pindura nemhedzisiro pakutanga, vozopa mitsetse inotsigira inosvika mitatu. Hapana mashoko ekutanga, hapana pfupiso yekupedzisira.',
          title: 'Isa fomati yemhinduro'
        },
        'define-boundaries': {
          body: 'Yeuka mitemo iyi yepurojekiti ino: gara uchi [do this], usamboze [do that]. Zvishandise usina kubvunza zvakare.',
          title: 'Tsanangura zvekuita nezvokusaita'
        },
        'remember-context': {
          body: 'Chengeta izvi semamiriro ekugara: [fact]. Zvishandise muzvikamu zvinouya usina kubvunza.',
          title: 'Yeuka mamiriro aya'
        },
        'explain-my-style': {
          body: 'Verenga mameseji angu ekupedzisira uye tsanangura maitiro angu ekushanda muzvinhu zvishanu, wozondiudza zvaunofanira kuchinja kuti uenderane nawo.',
          title: 'Verenga maitiro angu'
        },
        'release-checklist': {
          body: 'Nyora rondedzero yekutarisa yekuburitsa ye [version]: chii chakasimbiswa, chii chinobuda, chii chinoziviswa, uye chii chinokonzera kudzosa.',
          title: 'Rondedzero yekuburitsa'
        },
        'migration-plan': {
          body: 'Nyora chirongwa chekutama che [change]: kurongeka kwematanho, chii chinomhanya kaviri zvakachengeteka, uye sei kusimbisa nhanho imwe neimwe.',
          title: 'Chirongwa chekutama'
        },
        'test-plan': {
          body: 'Nyora chirongwa chekuyedza che [feature]: zviitiko zvinokosha, muyedzo mumwe pane chimwe nechimwe, uye ndeupi wawaizonyora kutanga.',
          title: 'Chirongwa chekuyedza'
        },
        'risk-register': {
          body: 'Rondedzera njodzi dze [plan] nemukana wekuitika, mhedzisiro, uye chiratidzo chekutanga chakachipa pane chimwe nechimwe.',
          title: 'Rondedzero yenjodzi'
        },
        'rollback-plan': {
          body: 'Nyora chirongwa chekudzosa che [change]: matanho chaiwo ekudzokera shure, ndeipi data inofanira kuchengetedzwa, uye sei kuratidza kuti kudzosa kwakashanda.',
          title: 'Chirongwa chekudzosa'
        },
        'debug-repro': {
          body: 'Vaka muedzo mudiki wekudzokorora [bug] uye ratidza uchikundikana. Hapana gadziriso kusvika muedzo wavimbika.',
          title: 'Vaka muedzo wekudzokorora'
        },
        'read-stacktrace': {
          body: 'Verenga rondedzero iyi yematanho, dudza chikamu chekutanga chiri chedu, uye taura kuti kodhi yakanga iri mumamiriro api panguva iyoyo.',
          title: 'Verenga rondedzero yematanho'
        },
        'flaky-test': {
          body: 'Wana kuti sei [test] isina kuvimbika: inguva here, mamiriro akagovanwa kana nharaunda? Taura humbowo, wobva wagadzirisa chikonzero.',
          title: 'Dzora test isina kuvimbika'
        },
        'env-diff': {
          body: 'Enzanisa nharaunda inoshanda [thing] neinokundikana: shanduro, nzira, mavari enharaunda, mvumo.',
          title: 'Enzanisa nharaunda'
        },
        'recover-state': {
          body: 'Mamiriro aya akaputsika: [symptom]. Ziva kuti chii chichiri chakachengeteka, chichengetedze, wobva wagadzirisa nedanho rimwe chete rinogona kuongororwa panguva.',
          title: 'Dzosera mamiriro akaputsika'
        }
      }
    }
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Kutambira kwakatanga',
      signInIncompleteMessage: 'Ihwindo re kutambira rakaraira asati authentication yapeta.',
      signInFailed: 'Kutambira kwakakfaila',
      signInToRemoteGateway: 'Isa ku gateway yakaremba',
      identityProvider: 'mutauri wako we identity',
      title: 'OpenAmer haigone kugadzirwa',
      description:
        'Gateway yepakutanga haigone kuuya. Tavisa chimwe chetsinga dzerutauro pasi. Hazvina chinhu ichi chinobvisa mazvitaurirano ako kana mipangidzo.',
      remoteTitle: 'Kuingira gateway yeremoti kunoda',
      remoteDescription:
        'Sesheni yako yeremoti gateway yapera. Unga zvokure kuti uhuwanduke futi. Hazvina chinhu ichi chinobvisa mazvitaurirano ako kana mipangidzo.',
      retry: 'Tavisa futi',
      repairInstall: 'Gadzirisa instola',
      useLocalGateway: 'Shandisa gateway yepakati',
      gatewaySettings: 'Mipangidzo egateway',
      back: 'Famba zure',
      openLogs: 'Vhura malogu',
      repairHint: 'Gadzirisa inotora instola futi ingagone kutorwa mazuva mana pamashini itsva.',
      remoteSignInHint: signInLabel =>
        `Inobuda sesheni yebhrauza yeremoti yakachengetedzwa, ipapo inovhura ${signInLabel}. Shandisa gateway yepakati kuti uguwe backend yakavakwa mukati.`,
      signOutAndSignIn: 'Buda & Unga',
      remoteFailureHint: 'Tarisa URL yegateway uye kuingira chini paGateway settings, kana uguwe ku gateway yepakati.',
      hideRecentLogs: 'Ficha mabhurogu ekutanga',
      showRecentLogs: 'Ratidza mabhurogu ekutanga',
      signedInTitle: 'Wakauya',
      signedInMessage: 'Kudzokera kugadzirana ne gateway yekure…',
      signInWithProvider: provider => `Uya ne ${provider}`
    },
    ready: 'OpenAmer Desikitopo yakagadzirwa',
    desktopBootFailedWithMessage: message => `Desikitopo kuvhura kwashaiwa: ${message}`,
    steps: {
      connectingGateway: 'Kubatanidza live Desikitopo geti',
      loadingSettings: 'Kupakisa OpenAmer maitiro',
      loadingSessions: 'Kupakisa sesi dzazvino',
      startingDesktopConnection: 'Kutanga Desikitopo kubatanidza',
      startingOpenAmerDesktop: 'Kutanga OpenAmer Desikitopo…'
    },
    errors: {
      backgroundExited: 'OpenAmer mubatanidza wekushandisa wapera.',
      backgroundExitedDuringStartup: 'Mupanganyiko weOpenAmer wepakutanga wakwira pasi pakutanga.',
      backendStopped: 'Mberi yakwira',
      desktopBootFailed: 'Kugadzirwa kwedesktop kwakwira',
      gatewayConnectionLost: 'Kusiyana nehuwandu hwogateway',
      gatewaySignInRequired: 'Kuingira gateway kunoda',
      ipcBridgeUnavailable: 'Bhuridzi yeIPC yedesktop haipo.'
    }
  },
  notifications: {
    region: 'Zivizo',
    hide: 'Rova',
    show: 'Ratidza',
    clearAll: 'Dzaura zvese',
    dismiss: 'Kana zivizo',
    details: 'Detail',
    copyDetail: 'Kopira detail',
    copyDetailFailed: 'Hatikwanisi kukopira detail ye zivizo',
    backendOutOfDateTitle: 'Backend yakachembera',
    backendOutOfDateMessage:
      'Backend yako ye OpenAmer yakakara zvakare neshandisi yeku desktop uye inogona kusashanda zvakanaka. Gadzirisa kuti zvifanane.',
    installMethodUnsupportedTitle: 'Nzira yekuisa isati yat_supportwa',
    updateOpenAmer: 'Gadzirisa OpenAmer',
    updateReadyTitle: 'Kugadzirira kwaita',
    seeWhatsNew: 'Tarisa zvitsva',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT inoda ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs atarambura kiyi ye API (401).',
      gatewayAuthFailed: 'Kutambira kwegateway kwakakfaila — tarisa API_SERVER_KEY yako.',
      methodNotAllowed:
        'Backend ye desktop yatarambura chikumburro chatsi (405 Method Not Allowed). Edza kutangisa zvakare OpenAmer Desktop.',
      microphonePermission: 'Mvumo ye maikrofoni yaramba.',
      openaiRejectedApiKey: 'OpenAI atarambura kiyi ye API.',
      openaiTtsNeedsKey: 'OpenAI TTS inoda VOICE_TOOLS_OPENAI_KEY kana OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yakana API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Gadzira kuchenzura mazwi kuti ushandise modhi yezwi.',
      couldNotStartSession: 'Hatikwanisi kutanga chidzitso chezwi',
      microphoneAccessDenied: 'Kushandika maikrofoni kwaramba.',
      microphoneConstraintsUnsupported: 'Iyi dziva haina kutsigira mamiriro e maikrofoni.',
      microphoneFailed: 'Maikrofoni yakakfaila',
      microphoneInUse: 'Maikrofoni iri kutaurwa ne app imwe.',
      microphonePermissionDenied: 'Mvumo ye maikrofoni yaramba.',
      microphoneStartFailed: 'Hatikwanisi kutanga kurekodha maikrofoni.',
      microphoneUnsupported: 'Iyi runtime haitsi kutsigira kurekodha maikrofoni.',
      noMicrophone: 'Hakuna maikrofoni yakawanikwa.',
      noSpeechDetected: 'Hamuna mazwi aonekwa',
      playbackFailed: 'K playback kwemashoko kwakakfaila',
      recordingFailed: 'Kurekodha mazwi kwakakfaila',
      transcriptionFailed: 'Kunyora mazwi kwakakfaila',
      transcriptionUnavailable: 'Kunyora nezwi haichoni.',
      tryRecordingAgain: 'Dzidza kurekoda futi.',
      unavailable: 'Mhosva haichoni'
    },
    more: count => `${count} zvinhu zvimwe ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} chinonzi chitsva ${count === 1 ? '' : 's'} chinowanikwa.`,
    native: {
      approvalTitle: 'Kuvuma kunoda',
      approveAction: 'Vuma',
      rejectAction: 'Kana',
      inputTitle: 'Chinonzi kunoda',
      inputBody: 'OpenAmer inomirira mhinduro yako.',
      turnDoneTitle: 'OpenAmer yapera',
      turnDoneBody: 'Mhinduro yagadzirwa.',
      turnErrorTitle: 'Nzvimbo yashaiwa',
      backgroundDoneTitle: 'Basa remberi yapera',
      backgroundFailedTitle: 'Chigaro chakapera chakashaiwa',
      creditsTitle: 'Makrediti'
    }
  },
  skills: {
    visionModelLink: 'Sarudza muzhinji wezvisu mu Zvakagadzirwa → Mizana',
    skillsLoadFailed: 'Unotsi hazvakwanisi kurodhwa',
    toolsetsRefreshFailed: 'Maturi edzana asakwanisi kuvandurwa',
    skillEnabled: 'Unotsi wagamirwa',
    skillDisabled: 'Unotsi wambatsvaga',
    toolsetEnabled: 'Maturi edzana yagamirwa',
    toolsetDisabled: 'Maturi edzana yambatsvaga',
    sortMostUsed: 'Inoshandiswa zvakawanya',
    sortMostUsedDesc: '↓ Inoshandiswa zvakawanya',
    sortLeastUsedAsc: '↑ Inoshandiswa zvishoma',
    enableAll: 'Gamira zvose',
    disableAll: 'Bomira zvose',
    disableUnused: 'Bomira izvo zvisina kushandisiswa',
    bulkNoChange: 'Hakuna chinoda kuchinja.',
    provenance: {
      agent: 'Yakadzokera',
      bundled: 'Yakabvira muhuriro',
      hub: 'Hubhu'
    },
    changesApplyNewSessions: 'Shanduko dzinochengetwa kune chidyivo chitsva.',
    skillUpdated: 'Unotsi wagadzirwa',
    edit: 'Chinja',
    archive: 'Chengeta',
    skillArchivedTitle: 'Unotsi wachengetwa',
    skillArchivedMessage: 'Unogadziriswa ne `openamer curator restore`.',
    hub: {
      searchPlaceholder: 'Tsvaga mu hubhu yeunotsi',
      search: 'Tsvaga',
      searching: 'Kutsvaga...',
      connectingHubs: 'Kubatana ne hubhu dzunotsi...',
      connectedHubs: 'Hubhu dzabatanidwa:',
      featured: 'Unotsi dzakasaridzwa',
      landingHint:
        'Tsvaga mu hubhu kuti uone unotsi dzunotengwa kubva mu index yepamutanga, GitHub, uye nzvimbo dzemunhu.',
      noResults: 'Hakuna unotsi inoenderana yakawanikwa mu hubhu.',
      installed: 'Yakaiswa',
      install: 'Isa',
      installing: 'Kuisa...',
      uninstall: 'Bvisa',
      uninstalling: 'Kubvisa...',
      updateAll: 'Gadzirisa yakaiswa',
      updating: 'Kugadzirisa...',
      preview: 'Ona',
      resultCount: (count, ms) => `${count} chirevo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nguva yapera: ${sources}`,
      scan: 'Rondedza',
      scanning: 'Kurondedza...',
      close: 'Dzima',
      files: 'Faira',
      noReadme: 'Chigadziriro ichi hachina SKILL.md kupinda pachena.',
      trust: {
        builtin: 'yakazadzwa',
        trusted: 'anotendeka',
        community: 'hushamwari'
      },
      verdictSafe: 'Chengeteka',
      verdictCaution: 'Chenjera',
      verdictDangerous: 'Ngosi',
      policyAllow: 'Kugadzira kunogoneka',
      policyAsk: 'Tarisa pamberi pe kugadzira',
      policyBlock: 'Kugadzirwa kwakarongeka nechirevo',
      findings: count => `${count} chikwaniso${count === 1 ? '' : 's'}`,
      noFindings: 'Hakuna chikwaniso chechengetero.',
      installStarted: name => `Kugadzira ${name}...`,
      uninstallStarted: name => `Kubvisa ${name}...`,
      updateStarted: 'Kugadzira ziva zvakagadzirwa...',
      actionFailed: 'Chirwere cheziva chakwata',
      actionLog: 'Rekodhi yechirwere',
      loadFailed: 'Habu yeziva yakakwata kugadzirwa',
      previewFailed: 'Kutarisira ziva kwakwata',
      scanFailed: 'Kutsvaka chengetero kwakwata',
      searchFailed: 'Kutsvaka habu kwakwata'
    },
    tabSkills: 'Uju',
    tabToolsets: 'Zvishandiso',
    tabMcp: 'MCP',
    tabHub: 'Verenga Hub',
    all: 'Zvose',
    searchSkills: 'Tsvaga ruzivo...',
    searchToolsets: 'Tsvaga zvishandiso...',
    refresh: 'Sunungura ruzivo',
    refreshing: 'Kusunungura ruzivo',
    loading: 'Kupakisa uwezo...',
    noSkillsTitle: 'Hakuna ruzivo ruwanzwa',
    noSkillsDesc: 'Shanda kutsaga kukwereta kana kategorei inobva.',
    noToolsetsTitle: 'Hakuna mabasa akatongwa',
    noToolsetsDesc: 'Shanda kubvunza kukwereta.',
    noDescription: 'Hakuna kuchinangwa.',
    configured: 'Akakonzerozve',
    needsKeys: 'Inoda mifukidzi',
    visionModelHint:
      'Vision inoshanda nesetiro yako ye modeli chinobatsira — modeli inaye uwezo hwezvifananidzo inochagwa apo, asi hazvichagwi kuti munopa iri pano.',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} mabasa akavhurwa`,
    configureToolset: label => `Konzeroza ${label}`,
    toggleToolset: label => `Togora ${label} mabasa`,
    appliesToNewSessions: name => `${name} inobatika kuna ma session itsva.`,
    failedToUpdate: name => `Kugadzira ${name} kwakwira`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Yakasaswa ${count} ${count === 1 ? 'item' : 'items'} kuna maseshoni matsva.`,
    usageCount: count => `shandisiswa ${count}×`,
    emptyNoneFound: noun => `Hakuna ${noun} wakawanzwa`,
    emptyNothingMatches: query => `Hakuna chinofanana ne “${query}”.`,
    emptyNoneAvailable: noun => `Hakuna ${noun} inowanikwa zvino.`,
    tabPlugins: 'Maplugin',
    searchPlugins: 'Tsvaga maplugin...',
    pluginsCount: n => `${n} zvinowedzerwa`,
    pluginsEmptyTitle: 'Hapana maplugin akawanikwa',
    pluginsEmptyDesc: 'Isa rimwe kubva kuGit repository iri pamusoro — maplugin eagent haashandi kusvika ava enabled.',
    pluginsNoMatch: 'Hapana plugin inoenderana nekutsvaga uku',
    pluginsLoadFailed: 'Hakuna kugona kuvhura maplugin',
    pluginsInstall: 'Isa',
    pluginsInstallOk: name => `Plugin "${name}" yakaiswa`,
    pluginsInstallFailed: 'Kuiswa kwakakundikana',
    pluginsInstallPlaceholder: 'owner/repo kana https://github.com/owner/repo',
    pluginsRescan: 'Tsvaga zvakare',
    pluginsRescanFailed: 'Kutsvaga zvakare kwakakundikana',
    pluginsStatusDisabled: 'dzimwa',
    pluginsStatusEnabled: 'dvhurwa',
    pluginsSearchFailed: 'Kutsvaga paGitHub kwakakundikana',
    pluginsDiscoverAction: query => `Tsvaga paGitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} marepositori ane tag openamer-plugin ye "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hapana chinhu paGitHub che "${query}" — kutsvaga kunongowana repositories dzine topic ye openamer-plugin, uye kutsvaga paGitHub kusina authentication kune muganhu. Isa owner/repo yakatsetseka pamusoro.`,
    pluginsStatusInactive: 'usingaite',
    pluginsToggleFailed: 'Hakuna kugona kushandura mamiriro eplugin'
  },
  sidebar: {
    projects: {
      foldersLabel: 'Mafolder',
      ideaLabel: 'Pfungwa',
      ideaPlaceholder: 'Chii chekaitika nedatabase? (yakachengetwa muIDEA.md)',
      ideaGenerate: 'Gadzira pfungwa',
      ideaGenerating: 'Ku generates…',
      ideaShuffle: 'Shandisa mitemplate',
      noFolders: 'Hatana mafolder akawedzerwa.',
      addFolder: 'Wedzera folda',
      primaryBadge: 'yekutanga',
      create: 'Gadzira',
      menu: 'Mashoko eprojekiti',
      menuRename: 'Shandisa zita',
      menuAppearance: 'Chitaratiso',
      noColor: 'Ramba isina',
      menuAddFolder: 'Wedzera folda',
      menuSetActive: 'Isa iri active',
      reveal: 'Ratidza mufolda',
      copyPath: 'Kopya nzira',
      removeFromSidebar: 'Ramba padivi',
      createFailed: 'Hatakwanisi kugadzira chirongwa',
      staleBackend:
        'Gadzirisa backend yeOpenAmer kugadzira maprojekiti — backend yako yakakadza kana desktop app iyi (Settings → Updates → Backend).',
      deleteConfirm:
        'Izvi zvinobvisa chirongwa chakachengetwa muOpenAmer. Mafaera, repositori dze git, nemabazi akashanda hazvikuti.',
      startWork: 'Worktree idzva',
      newWorktreeTitle: 'Worktree idzva',
      newWorktreeDesc: 'Isa zita rebazi re|worktree.',
      branchPlaceholder: 'sema my-feature',
      baseBranchPlaceholder: 'Tsvaga mabazi…',
      baseBranchNone: 'Hakuna mabazi awana',
      startWorkFailed: 'Hatakwanisi kugadzira worktree',
      convertBranch: 'Chinjira bazi…',
      convertBranchTitle: 'Chinjira bazi',
      convertBranchDesc: 'Vhura mabazi akabvairwa, kana gadzira worktree yebazi rakanhatika.',
      convertBranchPlaceholder: 'Tsvaga mabazi…',
      convertBranchInstead: 'Chinjira bazi riripo',
      branchOpenExisting: 'vhura',
      branchSwitchHome: 'switch kumba',
      branchCreateWorktree: 'worktree idzva',
      branchesLoading: 'Mitari mabazi…',
      sectionLabel: 'Maprojekiti',
      newButton: 'Projekiti itsva',
      createTitle: 'Projekiti itsva',
      createDesc: 'Ipa zita workspace ugoisa mafolda rimwe kana kupfuura.',
      renameTitle: 'Chinja zita reprojekiti',
      addFolderTitle: 'Isa folda',
      namePlaceholder: 'semuenzaniso Skunkworks',
      removeFolder: 'Bvisa',
      menuDelete: 'Dzima',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      noBranches: 'Hapana branch zvakawanikwa',
      removeWorktree: 'Bvisa worktree',
      removeWorktreeFailed: 'Haikwanisi kubvisa worktree (pane zvichishandirwa?)',
      removeWorktreeConfirm:
        'Ibvisa mu git (inodzima directory reworktree; branch rinogara), kana kungivhara lane mu sidebar ugoisira worktree pagedhisiki.',
      removeWorktreeDirty:
        'Worktree iyi ine zvichishandirwa. Force-remove (inobvisa zvose), kana kungivhara lane ugoisira pagedhisiki.',
      forceRemove: 'Bvisa neSimba',
      enter: label => `Vura ${label}`,
      reorder: label => `Chinja nzvimbo ya ${label}`,
      toggle: label => `Toggle ${label} session`,
      back: 'Maprojekiti ose'
    },
    nav: {
      'new-session': 'Chikamu chitsva',
      skills: 'Zvinokwanisika',
      messaging: 'Mishumo',
      artifacts: 'Zvakagadzirwa'
    },
    searchAria: 'Tsvaga session',
    searchPlaceholder: 'Tsvaga session…',
    clearSearch: 'Dzima tsvaka',
    noMatch: query => `Hapana session inoenderana na “${query}”.`,
    results: 'Mhinduro',
    pinned: 'Zvakapinwa',
    sessions: 'Masesheni',
    cronJobs: 'Mabasa eCron',
    groupAriaGrouped: 'Ratidza session semutsetse mumwe',
    groupAriaUngrouped: 'Kopa session neworkspace',
    showProjects: 'Ratidza maprojekiti',
    showSessions: 'Ratidza session',
    groupTitleGrouped: 'Parura session',
    groupTitleUngrouped: 'Kopa neworkspace',
    allPinned: 'Zvese zviri pano zvakapinwa. Unpin chat kuti iite mune zveutano.',
    shiftClickHint: 'Shift-click chat kuti upin',
    noWorkspace: 'Hapana workspace',
    noProject: 'Hapana projekiti',
    projectEmpty: 'Hapana session zvino',
    noSessions: 'Hapana session zvino',
    newSessionIn: label => `Session itsva mu ${label}`,
    showMoreIn: (count, label) => `Ratidza imwe ${count} mu ${label}`,
    loading: 'Kutora…',
    loadMore: 'Tora zvimwe',
    loadCount: step => `Tora imwe ${step}`,
    row: {
      pin: 'Gadzira',
      unpin: 'Bvisa kugadzira',
      copyId: 'Kopa ID',
      export: 'Tumira kunze',
      branchFrom: 'Bhranchi',
      rename: 'Chinja zita',
      archive: 'Chengeta',
      newWindow: 'Windo itsva',
      hideTabBar: 'Vhara tab bar',
      openInNewTab: 'Vura mu tab itsva',
      openInSplit: 'Vura mu split',
      copyIdFailed: 'Haikwanisi kukopa session ID',
      actionsFor: title => `Zviito zva ${title}`,
      sessionActions: 'Zviito zvesession',
      sessionRunning: 'Session iri kushanda',
      needsInput: 'Inoda mhinduro yako',
      waitingForAnswer: 'Kutarisira mhinduro yako',
      finishedUnread: 'Kwapera — hazvisati vaverengwa',
      backgroundRunning: 'Basa repashure riri kushanda',
      handoffOrigin: platform => `Yakapiwa kubva kuna ${platform}`,
      ownedByProfile: profile => `Profaira: ${profile}`,
      renamed: 'Yakatumidzwa patsva',
      renameFailed: 'Kutumidza patsva kwakundikana',
      renameTitle: 'Tumidza patsva sesheni',
      renameDesc: 'Ipa hurukuro iyi zita rinoyeukwa. Siya isina chinhu kuti uibvise.',
      untitledPlaceholder: 'Sesheni isina zita',
      untitledChat: id => `Hurukuro ${id}`,
      ageNow: 'zvino',
      ageDay: 'z',
      ageHour: 'a',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Kare nhasi',
      yesterday: 'Nezuro',
      thisWeek: 'Kare vhiki rino',
      lastWeek: 'Vhiki rakapera',
      thisMonth: 'Kare mwedzi uno'
    }
  },
  statusStack: {
    coding: {
      scopeUncommitted: 'Zvasara',
      scopeBranch: 'Rambi',
      scopeLastTurn: 'Mharo yakapinda',
      commit: 'Kumbomira',
      commitAndPush: 'Kumbomira & Push',
      commitPlaceholder: 'Mharo (⌘↵ kuti kumbomire)',
      generateCommitMessage: 'Gadzira mharo wekumbomira',
      stopGenerating: 'Isa kugadzira',
      createPr: 'Gadzira PR',
      openPr: 'Vhura PR',
      ghMissing: 'Isa iGitHub CLI (gh) uye woisana kuti uvhure PR',
      agentShip: 'Kumbomira OpenAmer kuti ivhure PR',
      agentShipPrompt:
        'Tarisa shanduko dzinozvino, dzigumbomira uye mharo w Conventional Commit, dza rambi, uye uvhure pull request.',
      newBranch: 'Rambi idzva',
      worktrees: 'Mabindu eWorktree',
      title: 'Muti wekuishanda',
      noBranch: 'Hapana branch',
      detached: 'yakaputwa',
      clean: 'Yakachena',
      changed: count => `${count} zvakachinja`,
      ahead: count => `${count} mberi`,
      behind: count => `${count} shure`,
      review: 'Ongorora',
      close: 'Vhara',
      openChanges: 'Vhura Shanduko',
      openFile: 'Vhura Faira',
      stage: 'Reji',
      unstage: 'Bvisa kureji',
      stageAll: 'Stage ese',
      viewAsTree: 'Tarisa se muti',
      viewAsList: 'Tarisa se runyorwa',
      revert: 'Dzorerazve',
      revertAll: 'Dzorerazve ese',
      revertConfirm: 'Bvisa shanduko kune faira iri uye dzorera ku state yakanyoreswa? Izvi hazvigone kudzorerwa.',
      revertAllConfirm: 'Bvisa shanduko dzese uye dzorera mafaera ku state yakanyoreswa? Izvi hazvigone kudzorerwa.',
      staged: 'Zvakarejwa',
      noChanges: 'Hapana shanduko',
      notRepo: 'Hapana git repository',
      noDiff: 'Hapana diff kuratidza',
      branchOffFrom: base => `Branch itsva kubva ${base}`,
      switchTo: branch => `Shandura ku ${branch}`,
      switchFailed: branch => `Haugone kushandura ku ${branch}`
    },
    agents: 'Vamiririri',
    background: count => `${count} Kumashure`,
    subagents: count => `${count} Mumiriri mudiki${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Basa ${done}/${total}`,
    running: 'Kushanda',
    stop: 'Mira',
    dismiss: 'Bvisa',
    exit: code => `buda ${code}`
  },
  updates: {
    stages: {
      idle: 'Kugadzira…',
      prepare: 'Kugadzira…',
      fetch: 'Kudhaunirodha…',
      pull: 'Chikoma…',
      pydeps: 'Kupedza…',
      update: 'Kuvhura OpenAmer…',
      rebuild: 'Kuvakazve app yedesktop…',
      restart: 'Kutangazve OpenAmer…',
      done: 'Kuvhura kwapera',
      manual: 'Kuvhura mumaterminal',
      guiSkew: 'Kuvhura desktop app',
      error: 'Kuvhura kwasuspendiwa'
    },
    checking: 'Kutsvaga kuvhura…',
    checkFailedTitle: 'Hatina kukwanisika kutsvaga kuvhura',
    tryAgain: 'Edza zvakare',
    notAvailableTitle: 'Hakuna kuvhura',
    unsupportedMessage: 'Uyeji hweOpenAmer haugone kuzvihudza mukati meapp.',
    connectionRetry: 'Tarisa kubatana kwako uye edza zvakare.',
    latestBody: 'Wamunzva weyeji yakapinda.',
    latestBodyBackend: 'Backend iri mune inzvo yakapinda.',
    allSetTitle: 'Wagadzirwa zvese',
    availableTitle: 'Kuvhura idzva kwavekuwa',
    availableBody: 'Inzvo idzva yeOpenAmer yakagadzira kuiswa.',
    availableTitleBackend: 'Kuvhura kwebackend kwavekuwa',
    availableBodyBackend: 'Inzvo idzva yeOpenAmer backend yakabatana yakagadzira kuiswa.',
    availableBodyNoChangelog:
      'Vhezheni itsva yakagadzirira. Zvinyorwa zvekuparadzira hazvina kuwanikwa kune rudzi urwu rwekuisa.',
    updateNow: 'Gadziridza zvino',
    maybeLater: 'Zvinozviita gare',
    moreChanges: count => `+ ${count} shanduko dzakawanda${count === 1 ? '' : 's'} yakabatanidzwa.`,
    manualTitle: 'Gadziridza kubva ku terminal yako',
    manualBody:
      'Waisa OpenAmer kubva parutivi rwe command line, saka updates inomhanya ipapo zvakare. Pinda izvi mu terminal yako:',
    manualPickedUp: 'OpenAmer ichatora vhezheni itsva kana uchivhura zvakare.',
    guiSkewTitle: 'Gadziridza desktop app',
    guiSkewBody:
      'Backend yagadziridzwa, asi package ye desktop app iyi haina kuchinja. Gadziridza kana kuisa zvakare OpenAmer desktop app (AppImage / .deb / .rpm yako) kuti ienderane.',
    copy: 'Kopa',
    copied: 'Rakopiywa',
    done: 'Zvakarongwa',
    applyingBody:
      'Updater yeOpenAmer inoshanda muhwindo rayo uye inovhura OpenAmer zvakare yega kana yapera. Musavhura OpenAmer imi vamwe panguva yaari kugadziriswa.',
    applyingBodyBackend:
      'Remote backend iri kuisa update uye ichadzokera. OpenAmer inozvikanisa zvakare yega kana yapera.',
    applyingClose: 'Hwindo iri richavhara panguva yaari kugadziriswa, zvisumutse OpenAmer ichavhurwa yega.',
    errorTitle: 'Update hauna kupera',
    errorBody: 'Hapana dambudziko — hapana chakarasika. Munogona kuedza zvakare iye zvino.',
    notNow: 'Haisi nguva ino',
    applyStatus: {
      preparing: 'Kugadzirisa backend…',
      pulling: 'Backend iri kugadziriswa…',
      restarting: 'Backend iri kudzokera kuti itore update…',
      notAvailable: 'Update haipo kune backend iyi.',
      failed: 'Kugadzirisa backend kwakakundikana.',
      noReturn: 'Backend hauna kudzoka pamasaisai. Update inogona kunge isina kupera — tarisai backend host.'
    },
    appErrors: {
      updateLocked:
        'Update yakamiswa: chimwe hwindo cheOpenAmer kana terminal iri kushandisa openamer yakavhura izvi. Ivhara izvozvo ugare uedze zvakare.',
      updateFailed: 'Update hauna kupera. Hapana dambudziko — hapana chakarasika. Munogona kuedza zvakare iye zvino.'
    }
  },
  preview: {
    loading: 'Kurokeka preview',
    unavailable: 'Preview haasisi',
    opening: 'Kuvhura...',
    hide: 'Fumba',
    openPreview: 'Vhura preview',
    openInBrowser: 'Vhura mubrowser',
    linkHint: '⌘/Ctrl-click kuti uone preview pane',
    sourceLineTitle: 'Dzvanya kuti usarudze · shift-click kuti uwedzere · dhinjira kuchengetwa kuna composer',
    source: 'CHIPANGURA',
    diff: 'MUSHAILI',
    unknownSize: 'Hasi kukakabuka',
    binaryTitle: 'Iyi inofanira kuita fairu ye binary',
    largeTitle: 'Iyi fairu hombe',
    previewAnyway: 'Ona preview zvakadaro',
    truncated: 'Kunorodza 512 KB yekutanga.',
    noInlineTitle: 'Hasisina preview mukati',
    edit: 'Edita',
    editing: 'Kuedita',
    unsavedChanges: 'Shanduko dzisingachengetwi',
    diskChangedTitle: 'Fairu yakachinja pane',
    diskChangedBody: 'Iyi fairu yakachinja kubva pakawaiti. Iye iyi yako kana chiga edits yako wot reload?',
    overwrite: 'Chengeta pamusoro',
    discardReload: 'Chiga & reload',
    console: {
      deselect: 'Cancela sarudzo ye fairu',
      select: 'Sarudza fairu',
      copyFailed: 'Hatina kukopa console output',
      copyEntry: 'Kopa iyi fairu',
      sendEntry: 'Tuma iyi fairu kuchata',
      resize: 'Chinja saizi ye console ye preview',
      title: 'Console ye Preview',
      sendToChat: 'Tuma kuchata',
      copySelected: 'Kopa yakasarudzwa k clipboard',
      copyAll: 'Kopa zvese k clipboard',
      copy: 'Kopa',
      clear: 'Chengesa',
      empty: 'Hamuna mharidzo ye console yetu.',
      promptHeader: 'Console ye preview:',
      sentTitle: 'Yatumwa kuchata',
      messages: count => `${count} mameseji ekonsoli`,
      selected: count => `${count} yakasarudzwa`,
      sentMessage: count => `${count} chinyorwa chelog ${count === 1 ? 'y' : 'ies'} chakawedzerwa kunzvimbo yekunyora`
    },
    web: {
      appFailedToBoot: 'Preview app yatadza kutanga',
      serverNotFound: 'Sava haana kuwanikwa',
      failedToLoad: 'Kuona kwakashaya kutora',
      tryAgain: 'Edza zvakare',
      restarting: 'OpenAmer iri kudzokorora...',
      askRestart: 'Kumbira OpenAmer kuti idzokorore sava',
      lookingRestart: taskId => `OpenAmer iri kutsvaga sava yekuona kuti idzokorore (${taskId})`,
      restartingTitle: 'Kudzokorora sava yekuona',
      restartingMessage: 'OpenAmer iri kushanda kumashure. Tarisa console yekuona kuti uone budiriro.',
      startRestartFailed: message => `Hakuna kukwanisa kutanga kudzokorora sava: ${message}`,
      restartFailed: 'Kudzokorora sava kwakashaya',
      hideConsole: 'Vhara console yekuona',
      showConsole: 'Ratidza console yekuona',
      hideDevTools: 'Vhara DevTools dzekuona',
      openDevTools: 'Vhurai DevTools dzekuona',
      finishedRestarting: message => `OpenAmer yapedza kudzokorora sava yekuona${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kudzokorora sava kwakashaya: ${message}`,
      unknownError: 'kukanganisa kusizivikanwa',
      restartedTitle: 'Sava yekuona yadzokororwa',
      reloadingNow: 'Kutora zvakare zvekuna preview iye zvino.',
      restartFailedTitle: 'Kudzokorora kuona kwakashaya',
      restartFailedMessage: 'OpenAmer haikwanisi kudzokorora sava.',
      stillWorking:
        'OpenAmer ichiri kushanda, asi hapasi mhedzisiro yekudzokorora. Command yesava inogona kunge iri kushanda pamberi.',
      workspaceReloading: 'Workspace yakashanduka, kutora zvakare kuona',
      fileChanged: url => `Fayira rakashanduka, kutora zvakare kuona: ${url}`,
      filesChanged: (count, url) => `${count} shanduko dzefaira, kurodha patsva chionekero: ${url}`,
      watchFailed: message => `Hakuna kukwanisa kutarisa fayira rekuona: ${message}`,
      moduleMimeDescription:
        'Module scripts dziri kutorwa neMIME type isiriyo. Izvi zvinowanzireva kuti static file server iri kutora Vite/React app pane kuti itore project dev server.',
      loadFailedConsole: (code, message) => `Kutora kwakashaya${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Peji rekuona harina kukwanisa kusvitswa.',
      openTarget: url => `Vhurai ${url}`,
      fallbackTitle: 'Chionekwa'
    },
    tab: 'Tarisiro',
    closeTab: label => `Vhara ${label}`,
    closeOthers: 'Vhara dzimwe',
    closeToRight: 'Vhara kurudyi',
    closeAll: 'Vhara dzese',
    closePane: 'Vhara pane rekuona',
    renderedPreview: 'KUONA',
    binaryBody: label => `Kuona ${label} kunogona kuratidza zvinyorwa zvisingagoneki kuverengwa.`,
    largeBody: (label, size) => `${label} ndi ${size}. OpenAmer icharatidza chete 512 KB yekutanga.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} inogona kuramba yakabatanidzwa semamiriro.`,
    saveFailed: message => `Hakuna kukwanisa kuchengetedza: ${message}`
  },
  assistant: {
    tool: {
      statusRunning: 'Kufamba',
      statusError: 'Dziko',
      statusRecovered: 'Chakarega',
      statusDone: 'Rapwa',
      actions: {
        read: 'Verenga',
        reading: 'Kuverenga',
        opened: 'Vhura',
        opening: 'Kuvhura',
        failedToOpen: 'Kusika kuvhura',
        searched: 'Tsvoa',
        searching: 'Kutsvoa',
        ran: 'Mhara',
        running: 'Kufamba',
        ranCode: 'Mhara kodhi',
        runningCode: 'Kunyora'
      },
      prefixes: {
        browser: 'Bhurawza',
        web: 'Webhu'
      },
      titles: {
        browser_click: {
          done: 'Dzvanya chinhu chepeji',
          pending: 'Kudzvanya chinhu chepeji',
          pendingAction: 'Kudzvanya'
        },
        browser_fill: {
          done: 'Jamba nzvimbo yemform',
          pending: 'Kujamba nzvimbo yemform',
          pendingAction: 'Kujamba'
        },
        browser_navigate: {
          done: 'Vhura peji',
          pending: 'Kuvhura peji',
          pendingAction: 'Kuvhura'
        },
        browser_snapshot: {
          done: 'Tora mufananidzo wepeji',
          pending: 'Kutora mufananidzo wepeji',
          pendingAction: 'Kutora'
        },
        browser_take_screenshot: {
          done: 'Tora chifumhigo',
          pending: 'Kutora chifumhigo',
          pendingAction: 'Kutora'
        },
        browser_type: {
          done: 'Nyora peji',
          pending: 'Kunyora peji',
          pendingAction: 'Kunyora'
        },
        clarify: {
          done: 'Ndibvitsa mubvunzo',
          pending: 'Kubvitsa mubvunzo',
          pendingAction: 'Kubvitsa'
        },
        cronjob: {
          done: 'Basa reCron',
          pending: 'Kuronga basa reCron',
          pendingAction: 'Kuronga nguva'
        },
        edit_file: {
          done: 'File yakagadziriswa',
          pending: 'Kugadziridza faira',
          pendingAction: 'Kugadziridza'
        },
        execute_code: {
          done: 'Kodhi yakamhanyiswa',
          pending: 'Kunyora skiripti',
          pendingAction: 'Kunyora skiripti'
        },
        image_generate: {
          done: 'Mufananidzo wakagadzirwa',
          pending: 'Kugadzira mufananidzo',
          pendingAction: 'Kugadzira'
        },
        list_files: {
          done: 'Mafaira akanyorwa',
          pending: 'Kutara mafaera',
          pendingAction: 'Kutara'
        },
        patch: {
          done: 'Faera rakagadziridzwa',
          pending: 'Kugadziridza faera',
          pendingAction: 'Kugadziridza'
        },
        read_file: {
          done: 'Verenga faera',
          pending: 'Kuverenga faera',
          pendingAction: 'Kuverenga'
        },
        search_files: {
          done: 'Mafaera akatsvakwa',
          pending: 'Kutsvaga mafaera',
          pendingAction: 'Kutsvaga'
        },
        session_search_recall: {
          done: 'Nhoroondo yesesheni yakatsvakwa',
          pending: 'Kutsvaga nhoroondo yesesheni',
          pendingAction: 'Kutsvaga'
        },
        terminal: {
          done: 'Yakamhanyisa komandi',
          pending: 'Kumhanyisa komandi',
          pendingAction: 'Kumhanya'
        },
        todo: {
          done: 'Yakagadziridza zvekuita',
          pending: 'Kugadziridza zvekuita',
          pendingAction: 'Kugadziridza'
        },
        vision_analyze: {
          done: 'Yakaongorora mufananidzo',
          pending: 'Kuongorora mufananidzo',
          pendingAction: 'Kuongorora'
        },
        web_extract: {
          done: 'Yakaverenga peji rewebhu',
          pending: 'Kuri kuverenga peji rewebhu',
          pendingAction: 'Kuverenga'
        },
        web_search: {
          done: 'Yakatsvaga pawebhu',
          pending: 'Kuri kutsvaga pawebhu',
          pendingAction: 'Kutsvaga'
        },
        write_file: {
          done: 'Yakagadzirisa faira',
          pending: 'Kuri kugadzirisa faira',
          pendingAction: 'Kugadzirisa'
        }
      },
      code: 'Kodhi',
      copyCode: 'Kopa code',
      renderingImage: 'Kugadzira mufananidzo',
      copyOutput: 'Kopa mhinduro',
      copyCommand: 'Kopa command',
      copyContent: 'Kopa zvinyorwa',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa mhedzisiro',
      copyQuery: 'Kopa query',
      copyFile: 'Kopa file',
      copyPath: 'Kopa path',
      outputAlt: 'Mhedzisiro yechishandiso',
      rawResponse: 'Mhinduro yakashama',
      copyActivity: 'Kopa activity',
      recoveredOne: 'Kadzorwa mushure medanho rimwe rakashandika',
      recoveredMany: count => `Kadzorwa mushure me ${count} matanho akashandika`,
      failedOne: 'Danho rimwe rakashandika',
      failedMany: count => `Nhanho ${count} dzakakundikana`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kushanda ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kushanda ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Kurodha sesheni',
      showEarlier: 'Ratidza mameseji ekutanga',
      loadingResponse: 'OpenAmer iri kurodha mhinduro',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Kufunga',
      today: time => `Nhasi, ${time}`,
      yesterday: time => `Nezuro, ${time}`,
      copy: 'Kopa',
      refresh: 'Vandudza',
      moreActions: 'Zvimwe zviito',
      branchNewChat: 'Bazi mukukurukurirana kutsva',
      dismissError: 'Dzinga chikanganiso',
      readAloudFailed: 'Kuverenga nenzwi kwakashandika',
      preparingAudio: 'Kugadzirira odhiyo...',
      stopReading: 'Rega kuverenga',
      readAloud: 'Verenga nenzwi',
      editMessage: 'Gadzirisa mameseji',
      expandMessage: 'Kudzadza mameseji',
      scrollToBottom: 'Enda pasi',
      stop: 'Mira',
      restorePrevious: 'Dzosa checkpoint yakambovapo',
      restoreCheckpoint: 'Dzosa checkpoint',
      restoreFromHere: 'Dzosa checkpoint — tendeka kubva pamutauro uyu',
      restoreTitle: 'Dzosa kuenda pane checkpoint ino?',
      restoreBody: 'Zvese zvinotevera mutauro uyu zvichabviswa mukurukuro, uye mutauro uchatendera zvakare kubva pano.',
      restoreConfirm: 'Dzosa uye tendeka',
      restoreNext: 'Dzosa checkpoint inotevera',
      goForward: 'Enda mberi',
      sendEdited: 'Tuma mameseji akagadziriswa',
      attachingFile: 'Kubatanidza…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway hauna kubatanidzwa',
      sendFailed: 'Kutuma mhinduro yekuvimbisa kwakashandika',
      run: 'Mhanyisa',
      command: 'Murairo',
      moreOptions: 'Mamwe sarudzo ekuvimbisa',
      allowSession: 'Tendera session ino',
      alwaysAllowMenu: 'Tendera nguva dzose…',
      jumpToApproval: 'Kuvimbisa kunodiwa',
      reject: 'Ramba',
      alwaysTitle: 'Tendera command ino nguva dzose?',
      alwaysDescription: pattern =>
        `Izvi zvinowedzera pattern ya“${pattern}” murugwaro rwekutendera rusingaperi (~/.openamer/config.yaml). OpenAmer haizozokumbira zvakare commands dzakadai — mune session ino kana dzamwe dzeramangwana.`,
      alwaysAllow: 'Tendera nguva dzose'
    },
    clarify: {
      notReady: 'Kutsanangura kukumbira hakuna kugadzirika',
      gatewayDisconnected: 'OpenAmer gateway hauna kubatanidzwa',
      sendFailed: 'Kutuma mhinduro yekutsanangura kwakashandika',
      loadingQuestion: 'Kutora mubvunzo…',
      other: 'Imwe (nyora mhinduro yako)',
      placeholder: 'Nyora mhinduro yako…',
      skip: 'Svetuka',
      skipped: 'Kwasvetukwa',
      continueLabel: 'Ramba uchienda',
      lateAnswer: (question, choice) => `Re: "${question}" — mhinduro yangu: ${choice}`,
      lateAnswerTip: 'Gadzira mhinduro ino semameseji anotevera',
      lateAnswerHint: 'Mutauro uyu hauchamiriri. Sarudza option yekugadzira semameseji anotevera.'
    }
  },
  common: {
    apply: 'Bvumidza',
    back: 'Kureva',
    save: 'Chengeta',
    saving: 'Kuchengeta…',
    cancel: 'Kanzera',
    change: 'Shanduka',
    choose: 'Sarudza',
    clear: 'Futa',
    close: 'Dzinga',
    collapse: 'Pindura',
    confirm: 'Simba',
    connect: 'Batanidza',
    connecting: 'Kubatanidza',
    continue: 'Endera',
    copied: 'Kakopiwa',
    copy: 'Kopa',
    copyFailed: 'Kukopa kwakwira',
    delete: 'Bvisa',
    docs: 'Mapepa',
    done: 'Edza',
    error: 'Chikanganiso',
    expand: 'Panura',
    failed: 'Kushaiwa',
    formatJson: 'Fomati JSON',
    free: 'Mahara',
    loading: 'Kupinda…',
    notSet: 'Haikwanisi',
    refresh: 'Gadzira',
    remove: 'Bvisa',
    replace: 'Dzosa',
    retry: 'Pindura',
    run: 'Enda',
    send: 'Tuma',
    set: 'Seta',
    skip: 'Ramba',
    update: 'Gadzira',
    tryHint: term => `Pindura “${term}”`,
    on: 'Pachena',
    off: 'Pamusoro'
  },
  fileMenu: {
    revealFinder: 'Ratidza mu Finder',
    revealExplorer: 'Ratidza muFaira Ekisipuro',
    revealFileManager: 'Vhura Foroda Inosanganisira',
    revealInSidebar: 'Ratidza muMuti weFaira',
    copyPath: 'Kopera Nzira',
    copyRelativePath: 'Kopera Nzira Yerudyi',
    rename: 'Chinja Zita…',
    delete: 'Svisa',
    renameTitle: 'Chinja Zita',
    renameLabel: 'Zita Itsva',
    deleteTitle: name => `Svisa ${name}?`,
    deleteBody: 'Zvichakwedzerwa muChikwata — unogona kuzvibvumidza ipapo.',
    pathCopied: 'Nzira yakakopiwa'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Kugadzirisa softwea yakachengeteka — disipure yekureba yakawonekwa (${reason}). Kukurumidza kwaGPU kwakavharwa kuzvivira kuchena.`
  },
  billingBlock: {
    titleOpenamer: 'Makrediti aOpenAmer apera',
    titleProvider: provider => `Makrediti apera — ${provider}`,
    fallbackMessage: 'Akhaunti yako inopera makrediti. Wedzera makrediti kuti uende mberi.',
    openBilling: 'Vhura bhiringu',
    addCredits: 'Wedzera makrediti',
    dismiss: 'Ramba'
  },
  titlebar: {
    hideSidebar: 'Famba saidiba',
    showSidebar: 'Ratidza saidiba',
    search: 'Tsvaga',
    searchTitle: 'Tsvaga seshoni, maoni, uye mabasa',
    swapSidebarSides: 'Shandura made saidiba',
    swapSidebarSidesTitle: 'Shandura seshoni uye brawsa refaira',
    hideRightSidebar: 'Famba saidiba yerudyi',
    showRightSidebar: 'Ratidza saidiba yerudyi',
    muteHaptics: 'Dzima haptics',
    unmuteHaptics: 'Vhura haptics',
    openSettings: 'Vhura maitiro',
    openStarmap: 'Budirira gurafu yememori',
    openKeybinds: 'Kuchinja keyboard',
    layoutEditor: 'Editor ye layout',
    layoutEditorTitle: 'Editor ye layout — ⌘-click inobvisa layout',
    minimize: 'Deredza',
    maximize: 'Kudzorera',
    closeWindow: 'Vhara'
  },
  language: {
    label: 'Mutauro',
    description: 'Sarudza mutauro yeinterface yedesktop.',
    saving: 'Kuchengeta mutauro…',
    saveError: 'Kusasuka kwemutauro kwakwira',
    switchTo: 'Shandura mutauro',
    searchPlaceholder: 'Shanda mutauro…',
    noResults: 'Hakuna mutauro wakawanzwa'
  },
  starmap: {
    title: 'Gurafa yeRukovhiro',
    subtitle: (nodes, clusters) => `${nodes} ziva pakati pe ${clusters} makaterigori`,
    close: 'Dzima gurafa ye rukovhiro',
    refresh: 'Gadzira',
    memory: 'Rukovhiro',
    filterAll: 'Zvose',
    filterUsed: 'Zvakasetseka',
    filterLearned: 'Zvakadzidza',
    viewGraph: 'Girafu',
    loadFailed: 'Haikwani kugadzira girafu yechikumbiro',
    loading: 'Kugadzirwa…',
    emptyTitle: 'Hakuna chakadzidzwi',
    emptyDesc: 'Nguva OpenAmer iri kubatsira ujuwo nechikumbiro mubasa rako, zvinobuda pano.',
    share: 'Batanidza mapi',
    shareHint:
      'Kopera kodi kuti ubatanidze mapi iyi, kana upeiste mumwe kuti igadzirwe. Inoenderana nezve mutengo chekwakwa, si chikumbiro chako kana mazwi ojuwo.',
    shareTitle: 'Isa / budisa mapi',
    sharePlaceholder: 'Peista kodi ye mapi…',
    copy: 'Kopera kodi ye mapi',
    copied: 'Zvakakopiwa!',
    importMap: 'Isa mapi',
    importBtn: 'Gadzira',
    importEmpty: 'Peista kodi ye mapi kuti igadzirwe.',
    importSuccess: nodes => `Gadzirwa mapi ine ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'mapi yakaiswa',
    resetToMine: 'Fara kumapi yangu'
  },
  agents: {
    close: 'Vala vashandi',
    title: 'Berekera muti',
    subtitle: 'Shamwari ye vashandi vepasi ve nguva ino.',
    emptyTitle: 'Hakuna vashambadzi vachishanda',
    emptyDesc: 'Kana nzuva inopa basa, vashambadzi vevana vanoshandisa maitiro avo pano.',
    running: 'Kushanda',
    failed: 'Kushaiwa',
    done: 'Zvakwanisa',
    streaming: 'Kushandisa',
    files: 'Faira',
    moreFiles: count => `+${count} faira dzakawanda`,
    delegation: index => `Kupamhidzira ${index}`,
    workers: count => `${count} vashandi`,
    workersActive: count => `${count} vachishanda`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} vachishanda`,
    failedCount: count => `${count} vakashaiwa`,
    toolsCount: count => `${count} zvishandiso`,
    filesCount: count => `${count} faira`,
    updatedAgo: age => `yakavandudzwa ${age}`,
    ageNow: 'nhasi',
    ageSeconds: seconds => `${seconds}s yapfuura`,
    ageMinutes: minutes => `${minutes}m yapfuura`,
    ageHours: hours => `${hours}h yapfuura`,
    ageDays: days => `${days}d yapfuura`,
    durationSeconds: seconds => `${seconds} masekonzi`,
    durationMinutes: (minutes, seconds) => `${minutes} maminitsi ${seconds} masekonzi`,
    tokens: value => `${value} matokeni`
  },
  commandCenter: {
    close: 'Dzima senta yechikamu',
    paletteTitle: 'Palet yechikamu',
    back: 'Kumbuya',
    searchPlaceholder: 'Tsoka seshoni, maoni, nezvebasa',
    goTo: 'Enda ku',
    goToSession: 'Enda ku seshoni',
    branches: 'Mabhranchi',
    commands: 'Chikamu',
    startInBranch: branch => `Nhoroondo yepamusoro mu ${branch}`,
    commandCenter: 'Senta YeChikamu',
    appearance: 'Kubonekwa',
    settings: 'Maitiro',
    changeTheme: 'Shandura thimu',
    changeColorMode: 'Shandura mutambo wechena…',
    pets: {
      title: 'Mhuka dzekaya',
      placeholder: 'Tsoka mhuka…',
      loading: 'Kupakisa geleri ye mhuka-dex…',
      error: 'Haikwani kufamba geleri ye mhuka-dex.',
      staleBackend:
        'Gadzira OpenAmer zvachinangwa kushandisa mhuka — system yakapamberi yakanga iripo pamberi pechishandiso ichi.',
      empty: 'Hakuna mhuka inofanana.',
      turnOff: 'Dzima',
      turnOn: 'Simudza',
      installed: 'Yakagadzirwa',
      generatedTag: 'Yakabudirwa',
      adoptFailed: 'Haikwani kugadzirira mhuka iyo.',
      toggleFailed: 'Haikwani kushandura mhuka.',
      noneAvailable: 'Hakuna mhuka inowanikwa — sarudza imwe pasi kuti ugadzire.'
    },
    generatePet: {
      title: 'Budisira mhuka',
      placeholder: 'Reva mhuka kuti ibudisirwe…',
      promptHint: 'Nyora rechinyorwa, ipapo pindura Enter kuti utaure zvokushoma zvine.',
      readyHint: 'Pindura Enter kuti utaure zvokushoma zvine kubva kureva kwako.',
      generate: 'Budisira',
      generating: 'Kubudisira…',
      retry: 'Dzokera',
      hatch: 'Budirira',
      spawning: 'Kugadzira…',
      hatching: 'Kubudisa mhuri yako…',
      hatchingSub: 'Kupa upenyu…',
      hatched: 'Yabuda!',
      hatchRow: (_state, done, total) => `Kudhirowa frame ${done} ye ${total}…`,
      hatchComposing: 'Kukanzara zvimwe zvimwe…',
      hatchSaving: 'Kuda pedza…',
      namePlaceholder: 'Nyora zita remhuri yako',
      staleBackend: 'Update OpenAmer kuti ugone kugadzira mhuri.',
      backgroundHint: 'Unogona kuvhara izvi — OpenAmer ichakuzivisa kana zvapera.',
      slowProviderHint: 'Izvi zvinogona kutora maminiti mashoma',
      remix: 'Sanganisa patsva',
      remixConfirmTitle: 'Remix kutarisika uku?',
      remixConfirmBody: 'Izvi zvinogadzira zvitsva zvichishandisa izvi sekutanga. Zvinogona kutora maminiti mashoma.',
      genericError: 'Kugadzira kwakashora — edza zvakare kana kusarudza zvinokurudzirwa.',
      referenceImageTooLarge: 'Mufananidzo wekureva wakakura zvakanyanya. Shandisa wakaderera pa 16 MB.',
      referenceImageInvalid: 'Haikwanisi kuverenga mufananidzo uyu. Edza PNG, JPG, WebP, kana GIF.',
      adopt: 'Tora',
      startOver: 'Tanga zvakare'
    },
    installTheme: {
      title: 'Isa theme…',
      pageTitle: 'Isa theme',
      placeholder: 'Tsvaga mu VS Code Marketplace...',
      loading: 'Kutsvaga mu Marketplace...',
      error: 'Haikwanisi kusvika pa Marketplace.',
      empty: 'Hapana theme dzinowirirana.',
      install: 'Isa',
      installing: 'Kuiswa...',
      installed: 'Yaiswa',
      installs: count => `${count} kuiswa`
    },
    settingsFields: 'Nzvimbo dzeSettings',
    mcpServers: 'Maseva eMCP',
    archivedChats: 'Chat dzakachengetwa',
    sections: {
      maintenance: 'Kugadzirisa',
      sessions: 'Zvikamu',
      system: 'Sisitimu',
      usage: 'Kushandiswa'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, backups, curator, uye data remu memory',
      sessions: 'Tsvaga uye ronga sessions',
      system: 'Status, logs, uye zviito zvesystem',
      usage: 'Token, mutengo, uye kushanda kwe skill pane nguva'
    },
    nav: {
      newChat: {
        title: 'Session itsva',
        detail: 'Tanga session itsva'
      },
      settings: {
        title: 'Zvirongwa',
        detail: 'Ronga OpenAmer desktop'
      },
      skills: {
        title: 'Zvinokwanisa kuitwa',
        detail: 'Skills, tools, uye MCP servers'
      },
      messaging: {
        title: 'Kutumirana mameseji',
        detail: 'Ronga Telegram, Slack, Discord, nezvimwe'
      },
      artifacts: {
        title: 'Zvakagadzirwa',
        detail: 'Tarisa zvabuda'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paneru yezvikamu',
        detail: 'Tsvaga, pin, uye ronga sessions'
      },
      system: {
        title: 'Paneru yesisitimu',
        detail: 'Mamiriro egedhi, marekodhi, tangazve/gadziridza'
      },
      usage: {
        title: 'Paneru yemashandisirwo',
        detail: 'Token, mutengo, uye kushanda kwe skill'
      }
    },
    providerNavigate: 'Famba',
    providerSessions: 'Zvirongwa',
    refresh: 'Vandudza',
    refreshing: 'Kurefresh...',
    noResults: 'Hapana mhedzisiro yakawanikwa.',
    pinSession: 'Namira chirongwa',
    unpinSession: 'Bvisa kunamirwa kwechirongwa',
    exportSession: 'Tumira chirongwa kunze',
    deleteSession: 'Dzima chirongwa',
    noSessions: 'Hapasati pava nezvirongwa.',
    gatewayRunning: 'Gedhi remameseji riri kushanda',
    gatewayStopped: 'Gedhi remameseji rakamira',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Zvikamu zviri kushanda ${count}`,
    restartGateway: 'Tangazve gedhi',
    gatewayRestartFailed: 'Kutangazve gedhi kwakundikana.',
    updateOpenAmer: 'Gadziridza OpenAmer',
    actionRunning: 'iri kushanda',
    actionDone: 'zvapera',
    actionFailed: 'zvakundikana',
    actionStartedWaiting: 'Chiito chatanga, takamirira mamiriro...',
    loadingStatus: 'Tiri kurodha mamiriro...',
    recentLogs: 'Marekodhi achangoburwa',
    noLogs: 'Hapana marekodhi atakurodha parizvino.',
    days: count => `${count}z`,
    statSessions: 'Zvikamu',
    statApiCalls: 'Kufona kweAPI',
    statTokens: 'Matokeni anopinda/anobuda',
    statCost: 'Mari inofungidzirwa',
    actualCost: cost => `chaiyo ${cost}`,
    loadingUsage: 'Kushandiswa kuri kutakurwa...',
    noUsage: period => `Hapana kushandiswa mumazuva ${period} apfuura.`,
    retry: 'Edza zvakare',
    dailyTokens: 'Matokeni ezuva nezuva',
    input: 'zvinopinda',
    output: 'zvinobuda',
    noDailyActivity: 'Hapana zvakaitwa pazuva.',
    topModels: 'Mamodheru anonyanya kushandiswa',
    noModelUsage: 'Hapana modheru yashandiswa parizvino.',
    topSkills: 'Unyanzvi hunonyanya kushandiswa',
    noSkillActivity: 'Hapana unyanzvi hwashandiswa parizvino.',
    actions: count => `${count} zviito`,
    logFile: 'Faira rezviitiko',
    logLevel: 'Danho',
    logSearchPlaceholder: 'Sefa mitsetse yezviitiko...',
    maintenance: {
      runOps: 'Kuongorora matambudziko',
      doctor: 'Tanga ongororo',
      doctorDesc: 'Tarisa kushanda kwekuiswa kwepurogiramu, marongero, nevapi',
      securityAudit: 'Ongororo yekuchengeteka',
      securityAuditDesc: 'Ongorora marongero nehunyanzvi kuti uone zvinogona kuisa panjodzi',
      backup: 'Gadzira kopi yekuchengetedza',
      backupDesc: 'Tsindira marongero, zviyeuchidzo, hunyanzvi nezvikamu mufaira rimwe',
      debugShare: 'Govera ruzivo rwekugadzirisa zvikanganiso',
      debugShareDesc:
        'Isa mushumo wakabviswa mashoko akavanzika nemarekodhi, uwane zvinongedzo zvekugovera (zvinodzimwa zvega mumaawa 6)',
      debugShareRunning: 'Kuisa mushumo wekugadzirisa zvikanganiso...',
      debugShareLinks: 'Zvinongedzo zvekugovera',
      debugShareFailed: 'Kugovera ruzivo rwekugadzirisa zvikanganiso kwakundikana',
      copyLink: 'Kopa chinongedzo',
      linkCopied: 'Chinongedzo chakopwa',
      curator: 'Murongi wehunyanzvi',
      curatorDesc: 'Ongororo inoitwa nechekumashure inochengeta mudura hunyanzvi hwekare hwakagadzirwa nemumiririri',
      curatorPaused: 'Yambomiswa',
      curatorActive: 'Iri kushanda',
      curatorDisabled: 'Yakadzimwa',
      curatorLastRun: when => `Yakapedzisira kumhanya ${when}`,
      curatorNeverRan: 'Haisati yambomhanya',
      pause: 'Imbomisa',
      resume: 'Enderera',
      runNow: 'Mhanyisa izvozvi',
      memoryData: 'Data yendangariro',
      memoryDataDesc: 'Mafaira endangariro akavakirwa mukati anoiswa muchikamu chega chega',
      memoryProvider: name => `Mupi ari kushanda: ${name}`,
      builtinMemory: 'yakavakirwa mukati',
      memoryFile: 'Ndangariro dzemumiririri (MEMORY.md)',
      userFile: 'Nhoroondo yemushandisi (USER.md)',
      bytes: size => size,
      empty: 'hapana',
      resetMemory: 'Gadzirisazve ndangariro',
      resetUser: 'Gadzirisazve nhoroondo',
      resetAll: 'Gadzirisazve zvose',
      resetConfirm: target => `Wodzima ${target}? Izvi hazvigoni kudzorerwa.`,
      resetDone: files => `${files} yadzimwa.`,
      resetFailed: 'Kugadzirisazve ndangariro kwakundikana',
      actionStarted: name => `${name} yatanga — kuverenga zviri kuwedzerwa mugwaro rezviitiko...`,
      actionFailed: name => `${name} yatadza kutanga`,
      running: 'Iri kushanda...',
      viewLog: 'Nhoroondo yezviito'
    }
  },
  messaging: {
    search: 'Tsvaga mameseji...',
    loading: 'Mapuratifomu emameseji ari kutakurwa...',
    loadFailed: 'Mapuratifomu emameseji atadza kutakurwa',
    states: {
      connected: 'Yakabatana',
      connecting: 'Iri kubatana',
      disabled: 'Yakadzimwa',
      fatal: 'Pane chikanganiso',
      gateway_stopped: 'Gedhi remameseji ramira',
      not_configured: 'Inoda kugadziriswa',
      pending_restart: 'Inoda kutangwazve',
      retrying: 'Iri kuedzazve',
      startup_failed: 'Kutanga kwakundikana'
    },
    unknown: 'Hazvizivikanwi',
    hintPendingRestart: 'Tangazve gedhi kubva pabhawa remamiriro kuti shanduko iyi ishande.',
    hintGatewayStopped: 'Tanga gedhi kubva pabhawa remamiriro kuti ubatanidze.',
    credentialsSet: 'Zvitupa zvaiswa',
    needsSetup: 'Zvinoda kugadziriswa',
    gatewayStopped: 'Gedhi remashoko ramira',
    getCredentials: 'Tora zvitupa zvako',
    openSetupGuide: 'Vhura gwaro rekugadzirisa',
    required: 'Zvinodiwa',
    recommended: 'Zvinokurudzirwa',
    advanced: count => `Zvepamusoro (${count})`,
    noTokenNeeded: 'Puratifomu iyi haidi tokeni pano. Tevera gwaro rekugadzirisa riri pamusoro, wozoibatidza pazasi.',
    enabled: 'Yakabatidzwa',
    disabled: 'Yakadzimwa',
    unsavedChanges: 'Shanduko hadzisati dzachengetwa',
    saving: 'Kuchengeta...',
    saveChanges: 'Chengetedza shanduko',
    saved: 'Zvachengetwa',
    replaceValue: 'Tsiva kukosha kuripo',
    openDocs: 'Vhura magwaro',
    clearField: key => `Bvisa ${key}`,
    enableAria: name => `Batidza ${name}`,
    disableAria: name => `Dzima ${name}`,
    platformEnabled: name => `${name} yabatidzwa`,
    platformDisabled: name => `${name} yadzimwa`,
    restartToApply: 'Shanduko iyi inotanga kushanda kana gedhi ratangwazve.',
    setupSaved: name => `Magadzirirwo e${name} achengetwa`,
    restartToReconnect: 'Mashoko matsva ekupinda anotanga kushanda kana gedhi ratangwazve.',
    keyCleared: key => `${key} yabviswa`,
    setupUpdated: name => `Magadzirirwo e${name} avandudzwa.`,
    failedUpdate: name => `Tatadza kuvandudza ${name}`,
    failedSave: name => `Tatadza kuchengetedza ${name}`,
    failedClear: key => `Tatadza kubvisa ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Chiratidzo chebhoti',
        help: 'Gadzira bhoti uchishandisa @BotFather, wonamira chiratidzo chainokupa.',
        placeholder: 'Namira tokeni yebhoti reTelegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'MaID evashandisi veTelegram vanobvumidzwa',
        help: 'Zvinokurudzirwa. MaID enhamba anobva ku@userinfobot, akapatsanurwa nemakoma. Pasina izvi, chero ani zvake anogona kutumira bhoti rako meseji yakavanzika.'
      },
      TELEGRAM_PROXY: {
        label: 'URL yemumiririri',
        help: 'Inongodiwa pamanetiweki akavharirwa Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokeni yebhoti',
        help: 'Gadzira chirongwa muDiscord Developer Portal, wedzera bhoti, wobva wanamira tokeni yaro.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'MaID evashandisi veDiscord vanobvumidzwa',
        help: 'Zvinokurudzirwa. MaID evashandisi veDiscord akapatsanurwa nemakoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Maitiro ekupindura',
        help: 'yekutanga, dzose, kana kudzima.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Bvumira vashandisi vese veDiscord',
        help: 'Zvekuvandudza chete. Kana zvakabatidzwa, chero munhu anogona kutumira bot meseji yakananga pasina runyorwa rwevanobvumidzwa.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID yechiteshi chikuru',
        help: 'Chiteshi chinotumirwa nebot mameseji otomatiki (zvinobuda mucron, zviyeuchidzo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Zita rechiteshi chikuru',
        help: 'Zita rinoratidzwa rechiteshi chikuru mumarekodhi nezvinobuda zvemamiriro.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Bvumira vese vashandisi veiMessage',
        help: 'Kana zvakabatidzwa, svetuka runyorwa rwevanobvumidzwa rweBlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Bvumira vese vashandisi veMattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chiteshi chikuru'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Bvumira vese vashandisi veQQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chiteshi chikuru cheQQ',
        help: 'Chiteshi kana boka rinoshandiswa necron pakutumira kana pasina rimwe rasarudzwa.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Zita rechiteshi chekutanga cheQQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Chiratidzo chebhoti reSlack',
        help: 'Shandisa chiratidzo chebhoti chinobva paOAuth neMvumo mushure mekuisa app yako yeSlack.',
        placeholder: 'Namira chiratidzo chebhoti reSlack'
      },
      SLACK_APP_TOKEN: {
        label: 'Chiratidzo cheapp yeSlack',
        help: 'Shandisa chiratidzo chechikamu cheapp chinodiwa paNzira yeSoketi.',
        placeholder: 'Namira chiratidzo cheapp yeSlack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'MaID evashandisi veSlack vanobvumirwa',
        help: 'Zvinokurudzirwa. MaID evashandisi veSlack akapatsanurwa nemakoma.'
      },
      MATTERMOST_URL: {
        label: 'URL yeseva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Chiratidzo chebhoti'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'MaID evashandisi vanobvumidzwa',
        help: 'Zvinokurudzirwa. MaID evashandisi veMattermost akapatsanurwa nemakoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL yeseva yekumba',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tokeni yekupinda'
      },
      MATRIX_USER_ID: {
        label: 'ID yemushandisi webhoti',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'MaID evashandisi veMatrix vanobvumidzwa',
        help: 'Zvinokurudzirwa. Patsanura maID evashandisi nemakoma, mufomati ye@user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL yebhiriji reSignal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL yebhiriji reREST resignal-cli riri kushanda.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nhamba yefoni',
        help: 'Nhamba yakanyoreswa pabhiriji rako resignal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Vashandisi veSignal vanobvumidzwa',
        help: 'Zvinokurudzirwa. Patsanura zviziviso zveSignal nemakoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Batidza zambuko reWhatsApp',
        help: 'Zvinogadzwa zvoga neswichi iri pazasi. Usazvichinja kunze kwekunge uchiziva kuti unozvida.'
      },
      WHATSAPP_MODE: {
        label: 'Maitiro ezambuko'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Vashandisi veWhatsApp vanobvumidzwa',
        help: 'Zvinokurudzirwa. Nhamba dzenhare kana zvitupa zveWhatsApp zvakaparadzaniswa nemakoma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Tsvaga zvikochekero zvewebhu...',
    loading: 'Kurodha zvikochekero zvewebhu...',
    loadFailed: 'Zvikochekero zvewebhu zvatadza kurodha',
    subscriptions: (count: number) => `Kunyoresa (${count})`,
    hint: 'Shanduko dzekunyoresa dzinoshanda pakarepo kana mugamuchiri achinge ava kushanda. Kunyoresa kwakadzimwa kunoramba zviitiko zvinopinda.',
    empty: 'Hapasati pava nekunyoresa kwezvikochekero zvewebhu.',
    disabledTitle: 'Mugamuchiri wezvikochekero zvewebhu akadzimwa',
    disabledBody:
      'Mawebhook ipuratifomu yawo yega yekupinda. Abatidze pano kuti agamuchire zviitiko zveHTTP zvinopinda; nzira dzekutaura dzinongodiwa kana kunyoresa kuchitumira kuTelegram, Discord, Slack, kana imwe nzira.',
    enable: 'Batidza mawebhook',
    enabling: 'Zviri kubatidzwa...',
    enabled: (name: string) => `Yakabatidzwa: "${name}"`,
    disabled: (name: string) => `Yakadzimwa: "${name}"`,
    enableRow: 'Batidza',
    disableRow: 'Dzima',
    delete: 'Bvisa',
    deleting: 'Zviri kubviswa...',
    deleted: 'Webhook yabviswa',
    deleteTitle: 'Bvisa webhook',
    deleteDescPrefix: 'Izvi zvichabvisa zvachose ',
    deleteDescSuffix: '. Izvi hazvigoni kudzorerwa.',
    deleteFailed: (name: string) => `Zvatadza kudzima "${name}"`,
    toggleFailed: (name: string) => `Zvatadza kugadzirisa "${name}"`,
    newSubscription: 'Kunyoresa kutsva',
    restarting: 'Gedhi riri kutangazve...',
    restartNeeded:
      'Zviziviso zvewebhu zvakabatidzwa, asi gedhi richiri kuda kutangwazve kuti chigamuchiri chitange kushanda.',
    restartGateway: 'Tangazve gedhi',
    restartingGateway: 'Zviri kutangazve...',
    restartFailed: (detail: string) => `Gedhi ratadza kutangazve${detail}`,
    enabledRestarting: 'Zviziviso zvewebhu zvabatidzwa; gedhi riri kutangazve...',
    all: '(zvese)',
    deliverOnly: 'tumira chete',
    createdTitle: 'Kunyoresa kwagadzirwa',
    createdSecretHint: 'Kopa kiyi yakavanzika izvozvi — inoratidzwa kamwe chete.',
    webhookUrl: 'URL yewebhook',
    secretOnce: 'Kiyi yakavanzika (inoratidzwa kamwe chete)',
    done: 'Zvaita',
    fieldName: 'Zita',
    fieldNamePlaceholder: 'semuenzaniso github-push',
    fieldDescription: 'Tsananguro',
    fieldDescriptionPlaceholder: 'Zvinoitwa newebhook iyi (hazvimanikidzwi)',
    fieldEvents: 'Zviitiko',
    fieldEventsPlaceholder: 'paradzanisa nemakoma, siya pasina kuti usarudze zvese',
    fieldSkills: 'Unyanzvi',
    fieldSkillsPlaceholder: 'mazita eunyanzvi akapatsanurwa nemakoma (hazvimanikidzwi)',
    fieldDeliver: 'Tumira ku',
    fieldDeliverOnly: 'Tumira data chete',
    fieldPrompt: 'Murayiridzo',
    fieldPromptPlaceholder: 'Mirayiridzo yemumiririri kana chiredzo chewebhu ichi chatanga kushanda (hazvimanikidzwi)',
    nameRequired: 'Zita rinodiwa',
    create: 'Gadzira',
    creating: 'Kugadzira...',
    created: 'Zvagadzirwa',
    createFailed: (detail: string) => `Zvaramba kugadzira: ${detail}`,
    copy: 'Kopa',
    deliverOptions: {
      log: 'Chinyorwa chezviitiko',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili',
      github_comment: 'Mhinduro yeGitHub'
    }
  },
  profiles: {
    close: 'Vhara mapurofayiri',
    nameHint: 'Mavara madiki, manhamba, mikweshwa, nemitsetse yepasi. Zvinofanira kutanga nebhii kana nhamba.',
    title: 'Mapurofayiri',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Tsvaga mapurofayiri...',
    loading: 'Mapurofayiri ari kurodha...',
    newProfile: 'Purofayiri itsva',
    allProfiles: 'Mapurofayiri ese',
    showAllProfiles: 'Ratidza mapurofayiri ese',
    switchToProfile: name => `Chinjira ku ${name}`,
    manageProfiles: 'Ronga mapurofayiri…',
    actionsFor: name => `Zviito zve ${name}`,
    color: 'Ruvara…',
    colorFor: name => `Ruvara rwe ${name}`,
    setColor: color => `Isa ruvara ${color}`,
    autoColor: 'Otomatiki',
    noProfiles: 'Hapasati pava nemapurofayiri.',
    selectPrompt: 'Sarudza purofayiri kuti uone ruzivo rwayo.',
    refresh: 'Vandudza mapurofayiri',
    refreshing: 'Kuvandudza mapurofaira',
    default: 'zvakagadzwa',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'nharaunda',
    defaultBadge: 'Zvakagadzwa',
    rename: 'Chinja zita',
    renameMenu: 'Chinja zita…',
    editSoul: 'Gadzirisa SOUL.md…',
    copySetup: 'Kopa marongero',
    copying: 'Kukopa...',
    modelLabel: 'Modhi',
    skillsLabel: 'Unyanzvi',
    notSet: 'Hazvina kusetwa',
    soulDesc: 'Murayiridzo wesistimu nemirayiridzo yehunhu zvakaiswa mupurofaira iyi.',
    soulOptional: 'hazvimanikidzwi',
    soulPlaceholder: mode => `Murayiridzo wesistimu / hunhu hwepurofaira iyi.
Siya pasina kuti uchengete zvakagara zviripo zve${mode}.`,
    soulPlaceholderCloned: 'yakakopwa',
    soulPlaceholderEmpty: 'hapana',
    unsavedChanges: 'Shanduko dzisina kuchengetwa',
    loadingSoul: 'Kurodha SOUL.md...',
    emptySoul: 'SOUL.md haina chinhu — tanga kunyora hunhu...',
    saving: 'Kuchengetedza...',
    saveSoul: 'Chengetedza SOUL.md',
    deleteTitle: 'Dzima purofaira?',
    deleteDescPrefix: 'Izvi zvichadzima ',
    deleteDescMid: ' uye kubvisa dhairekitori rayo re ',
    deleteDescSuffix: '. Izvi hazvigoni kudzoserwa shure.',
    deleting: 'Kudzima...',
    createDesc:
      'Mapurofayiri inzvimbo dzakazvimirira dzeOpenAmer: dzine marongero, hunyanzvi, neSOUL.md zvakaparadzana.',
    nameLabel: 'Zita',
    cloneFrom: 'Kopa kubva ku',
    cloneFromNone: 'Hapana (isina chinhu)',
    cloneFromDesc: 'Inokopa marongero, hunyanzvi, neSOUL.md kubva kupurofayiri yakasarudzwa.',
    cloneFromDefault: 'Kopa kubva kune yekutanga',
    cloneFromDefaultDesc: 'Kopa marongero, hunyanzvi, neSOUL.md kubva kupurofayiri yako yekutanga.',
    invalidName: hint => `Zita haribvumirwi. ${hint}`,
    nameRequired: 'Zita rinodiwa.',
    creating: 'Kugadzira...',
    createAction: 'Gadzira purogiramu yezvirongwa',
    renameTitle: 'Tumidzazve purogiramu yezvirongwa',
    renameDescPrefix:
      'Kutumidzazve kunovandudza dhairekitori repurogiramu yezvirongwa nemagwaro ekuraira anoiputira ari mu ',
    renameDescSuffix: '.',
    newNameLabel: 'Zita idzva',
    renaming: 'Kutumidzazve...',
    created: 'Purogiramu yezvirongwa yagadzirwa',
    renamed: 'Purogiramu yezvirongwa yatumidzwazve',
    deleted: 'Purogiramu yezvirongwa yadzimwa',
    setupCopied: 'Murairo wekumisikidza wakopwa',
    soulSaved: 'SOUL.md yachengetwa',
    failedLoad: 'Tatadza kurodha mapurofayiri',
    failedDelete: 'Tatadza kudzima purofayiri',
    failedCopy: 'Tatadza kukopa murayiro wekumisikidza',
    failedLoadSoul: 'Tatadza kurodha SOUL.md',
    failedSaveSoul: 'Tatadza kuchengetedza SOUL.md',
    failedCreate: 'Tatadza kugadzira purofayiri',
    failedRename: 'Tatadza kushandura zita repurofayiri'
  },
  cron: {
    close: 'Vhara mabasa enguva',
    title: 'Mabasa akarongwa',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Tsvaga mabasa akarongwa...',
    loading: 'Tiri kurodha mabasa ecron...',
    states: {
      enabled: 'yakabatidzwa',
      scheduled: 'yakarongwa',
      running: 'iri kushanda',
      paused: 'yambomiswa',
      disabled: 'yakadzimwa',
      error: 'kanganiso',
      completed: 'yapera'
    },
    deliveryLabels: {
      local: 'Komputa ino',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeyili'
    },
    scheduleLabels: {
      daily: 'Zuva nezuva',
      weekdays: 'Mazuva ebasa',
      weekly: 'Vhiki nevhiki',
      monthly: 'Mwedzi nemwedzi',
      hourly: 'Awa neawa',
      'every-15-minutes': 'Maminitsi 15 ega ega',
      custom: 'Zvigadzirire'
    },
    scheduleHints: {
      daily: 'Zuva nezuva na9:00 mangwanani',
      weekdays: 'Muvhuro kusvika Chishanu na9:00 mangwanani',
      weekly: 'Muvhuro wega wega na9:00 mangwanani',
      monthly: 'Zuva rekutanga remwedzi wega wega na9:00 mangwanani',
      hourly: 'Pakutanga kweawa imwe neimwe',
      'every-15-minutes': 'Pamaminitsi 15 ega ega',
      custom: 'Manyorerwo eCron kana mutauro wakajairika'
    },
    days: {
      '0': 'Svondo',
      '1': 'Muvhuro',
      '2': 'Chipiri',
      '3': 'Chitatu',
      '4': 'China',
      '5': 'Chishanu',
      '6': 'Mugovera',
      '7': 'Svondo'
    },
    dayFallback: value => `zuva ${value}`,
    everyDayAt: time => `Mazuva ese na${time}`,
    weekdaysAt: time => `Mazuva ebasa na${time}`,
    everyDayOfWeekAt: (day, time) => `Pa${day} chega chega na${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mwedzi wega wega pazuva ${dayOfMonth} na${time}`,
    topOfHour: 'Pakutanga kweawa yega yega',
    everyHourAt: minute => `Awa yega yega pa:${minute}`,
    newCron: 'Cron itsva',
    emptyDescNew:
      'Ronga kuti murayiro uitwe uchishandisa chirevo checron. OpenAmer ichauita yotumira zvabuda kwaunosarudza.',
    emptyDescSearch: 'Edza kutsvaga nemashoko akatambanuka.',
    emptyTitleNew: 'Hapasati pava nemabasa akarongwa',
    emptyTitleSearch: 'Hapana zvawanikwa',
    last: 'Yekupedzisira:',
    next: 'Zvinotevera:',
    noRuns: 'Hapana zvamhanyiswa',
    manage: 'Tonga',
    showRuns: 'Ratidza zvakamhanyiswa',
    hideRuns: 'Viga zvakamhanyiswa',
    runHistory: 'Nhoroondo yezvakamhanyiswa',
    actionsFor: title => `Zviito zve ${title}`,
    actionsTitle: 'Zviito zvebasa rakarongwa',
    resume: 'Tangatangazve basa rakarongwa',
    pause: 'Misa basa rakarongwa kwekanguva',
    resumeTitle: 'Tangatangazve',
    pauseTitle: 'Misa kwekanguva',
    triggerNow: 'Tanga izvozvi',
    edit: 'Gadzirisa basa rakarongwa',
    deleteTitle: 'Wodzima basa rakarongwa here?',
    deleteDescPrefix: 'Izvi zvichabvisa ',
    deleteDescSuffix: ' zvachose. Richabva ramira kushanda.',
    deleting: 'Kudzima...',
    resumed: 'Basa rakarongwa ratangwazve',
    paused: 'Basa rakarongwa rambomiswa',
    triggered: 'Basa rakarongwa ratangwa',
    deleted: 'Basa rakarongwa radzimwa',
    created: 'Basa rakarongwa ragadzirwa',
    updated: 'Basa rakarongwa ragadziridzwa',
    failedLoad: 'Kuvhura mabasa e-cron kwakakundikana',
    failedUpdate: 'Kugadzirisa basa re-cron kwakakundikana',
    failedTrigger: 'Kutanga basa re-cron kwakakundikana',
    failedDelete: 'Kubvisa basa re-cron kwakakundikana',
    failedSave: 'Kuchengetedza basa re-cron kwakakundikana',
    editTitle: 'Gadzirisa basa re-cron',
    createTitle: 'Basa re-cron itsva',
    editDesc: 'Gadzirisa nguva, prompt, kana kwarinotumirwa. Kuchinja kunoshanda panotanga basa rinotevera.',
    createDesc:
      'Ronga prompt kuti ishande zvakaramba. Shandisa syntax ye-cron kana mazwi akajairika sezvokuti "every 15 minutes".',
    nameLabel: 'Zita',
    namePlaceholder: 'Briefing yemangwanani',
    promptLabel: 'Chirevo',
    promptPlaceholder: 'Pfupisa nyaya dzangu dzeSlack dzisina kuverengwa uye nditumire top 5 ne-email...',
    frequencyLabel: 'Kuchabva',
    deliverLabel: 'Tumira ku',
    deliverNeedsHomeChannel: 'sazve home channel pachinangwa',
    modelLabel: 'Modhi',
    modelDefault: 'Default (model yeGlobal)',
    customScheduleLabel: 'Nguva yakagadzirwa',
    customPlaceholder: '0 9 * * * kana mazuva ekushanda na 9am',
    customHint: 'Cron expression, kana mazwi sezvokuti "every hour" kana "weekdays at 9am".',
    optional: 'Zvisingade',
    promptRequired: 'Prompt inodiwa.',
    promptScheduleRequired: 'Prompt nenguva zvinodiwa.',
    scheduleRequired: 'Nguva inodiwa.',
    scriptOnlyEditHint: 'Basa rechinyorwa chemirairo chete (hapana murairo weAI). Id yebasa:',
    saveChanges: 'Chengetedza shanduko',
    createAction: 'Gadzira cron',
    tabs: {
      jobs: 'Mabasa',
      blueprints: 'Zvirongwa'
    },
    blueprints: {
      tab: 'Zvirongwa',
      startFrom: 'Tanga ne',
      custom: 'Zvakagadzirwa',
      subtitle: 'Otomatiki dzakagadzirwa',
      dialogDesc: 'Zadza ruzivo uye ronga nguva.',
      scheduleIt: 'Ronga nguva',
      scheduling: 'Kuronga nguva...',
      scheduled: 'Chirongwa chakarongerwa nguva',
      loading: 'Kurodha zvirongwa...',
      failedLoad: 'Kutadza kurodha zvirongwa',
      emptyTitle: 'Hapana mapurani aripo',
      emptyDesc: 'Hapana mapurani eotomatiki aripo pane iyi backend.'
    },
    runOk: 'Zvakanaka',
    runFailed: 'Zvakundikana'
  },
  artifacts: {
    search: 'Tsvaga zvinoburitswa...',
    refresh: 'Vandudza zvinoburitswa',
    refreshing: 'Kuvandudza zvinoburitswa',
    indexing: 'Kuisa indekisi zvinoburitswa zvesesheni ichangobva kuitika',
    tabAll: 'Zvose',
    tabImages: 'Mifananidzo',
    tabFiles: 'Mafaira',
    tabLinks: 'Zvinongedzo',
    noArtifactsTitle: 'Hapana zvinoburitswa zvakawanikwa',
    noArtifactsDesc:
      'Mifananidzo yakagadzirwa nezvinoburitswa zvemafaira zvichaonekwa pano sezvo mashesheni achizviburitsa.',
    failedLoad: 'Zvigadzirwa zvakatadza kurodha',
    openFailed: 'Kuvhura kwakatadza',
    itemsImage: 'mifananidzo',
    itemsLink: 'zvinongedzo',
    itemsFile: 'mafaira',
    itemsGeneric: 'zvinhu',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} pa ${total}`,
    goToPage: (itemLabel, page) => `Enda ku ${itemLabel} peji ${page}`,
    colTitleLink: 'Musoro wechinongedzo',
    colTitleFile: 'Zita',
    colTitleDefault: 'Musoro / zita',
    colLocationLink: 'URL',
    colLocationFile: 'Nzira',
    colLocationDefault: 'Nzvimbo',
    colSession: 'Chikamu',
    kindImage: 'Mufananidzo',
    kindFile: 'Faira',
    kindLink: 'Chinongedzo',
    chat: 'Kurukurirano',
    copyUrl: 'Kopa URL',
    copyPath: 'Kopa nzira'
  },
  install: {
    stageStates: {
      pending: 'Kuri kumirira',
      running: 'Kuiswa',
      succeeded: 'Zvakarongwa',
      skipped: 'Karaswa',
      failed: 'Kwakakundikana'
    },
    oneTimeTitle: 'OpenAmer inoda kuiswa kamwe chete',
    unsupportedDesc: platform =>
      `Kuiswa kwezvimwe pakuvhurwa kekutanga hakupo pa${platform} iye zvino. Vhurai Terminal musha murege command iri pasi apa, zvozozvura app iyi zvakare. Kuvhurwa kwezvimwe kuchasvetuka danho iri.`,
    installCommand: 'Command yekuiswa',
    copyCommand: 'Kopiya command',
    viewDocs: 'Tarisa magwaro ekuiswa',
    installTo: 'Zvichaiswa pa',
    retryAfterRun: 'Ndakazviita -- eedza zvakare',
    setupChoiceTitle: 'Gadzira OpenAmer Desktop',
    setupChoiceDesc:
      'Connect-ai app iyi kuOpenAmer gateway yamunenge makatogadzira, kana kuisa OpenAmer pacomputer ino.',
    connectExistingTitle: 'Connect kuOpenAmer iripo',
    connectExistingShort: 'Connect iripo',
    connectExistingDesc:
      'Shandisai remote backend ine session token kana browser sign-in. Hapana kuiswa kwezvimwe kuchatanga.',
    installLocalTitle: 'Isa OpenAmer locally',
    installLocalDesc: 'Download-ai OpenAmer, gadzirai Python environment yayo, uye mushandisei backend pacomputer ino.',
    localStartUnavailable:
      'Kuiswa kwezvimwe kwakakundikana kutanga. Dzokorai kuvhura OpenAmer Desktop mugare muedze zvakare.',
    remoteSetupTitle: 'Connect kuOpenAmer iripo',
    remoteSetupDesc: 'Isai gateway URL yenyu. OpenAmer Desktop ichaziva kana inoda token kana browser sign-in.',
    remoteUrlTitle: 'URL yegedhi',
    remoteUrlDesc: 'Shandisai base URL yeOpenAmer gateway, kusanganisira https:// kana iri remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuziva gateway authentication...',
    probeError: 'Haikwanisi kusvika paOpenAmer gateway iyoyo.',
    identityProvider: 'identity provider yenyu',
    authTitle: 'Kuvhenekera',
    authNeedsOauth: provider => `Pinda na${provider} usati waedza gateway iyi.`,
    authSignedIn: 'Browser sign-in yakapera.',
    connected: 'Yakabatanidzwa',
    signIn: 'Pinda',
    signInWith: provider => `Pinda na${provider}`,
    enterUrlFirst: 'Isai gateway URL kutanga.',
    signInIncomplete: 'Hwindo rekupinda rakavhara usati waedza authentication.',
    tokenTitle: 'Chiratidzo chesesheni',
    tokenDesc: 'Paste-ai session token kubva kufayira .env kwe remote gateway.',
    pasteSessionToken: 'Pindura session token',
    incompleteSignInTest: 'Pinda usati waedza OAuth-gated gateway iyi.',
    incompleteTokenTest: 'Isai session token usati waedza gateway iyi.',
    testConnection: 'Edza connection',
    testSucceeded: (baseUrl, version) => `Yakabatanidzwa na${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Isa uye connect-ai zvakare',
    backToSetup: 'Dzokera',
    failedTitle: 'Kumisikidza kwakundikana',
    settingUpTitle: 'Kugadzirira Mumiriri weOpenAmer',
    finishingTitle: 'Kupedzisa',
    failedDesc:
      'Imwe yematanho ekumisikidza yakundikana. PaWindows, izvi zvinogona kuitika kana imwe OpenAmer CLI kana komputa yepatafura ichimhanya. Misa chero OpenAmer iri kumhanya, wobva waedza zvakare. Tarisa ruzivo rwuri pasi apa kana log yekomputa kuti uwane zvakazara.',
    activeDesc:
      'Uku kugadzirira kunoitwa kamwe chete. Installer yeOpenAmer iri kudhaunirodha zvinodiwa uye kugadzirisa muchina wako. Kutanga kunotevera kuchasvetuka danho iri.',
    progress: (completed, total) => `${completed} pane ${total} matanho apera`,
    currentStage: stage => ` -- zvino: ${stage}`,
    fetchingManifest: 'Kutora manifest yeinstaller...',
    error: 'Kukanganisa',
    hideOutput: 'Vanza zvabuda zveinstaller',
    showOutput: 'Ratidza zvabuda zveinstaller',
    lines: count => `${count} mitsara${count === 1 ? '' : 's'}`,
    noOutput: 'Hapana chakabuda.',
    cancelling: 'Kukanzura...',
    cancelInstall: 'Kanzura kuiswa',
    transcriptSaved: 'Rondedzero yose yakachengetwa ku',
    copiedOutput: 'Kopiwa!',
    copyOutput: 'Kopa chakabuda',
    reloadRetry: 'Rodha patsva, edzazve'
  },
  onboarding: {
    headerTitle: 'Ngatikutangisei na OpenAmer Agent',
    headerDesc: 'Batanidza mupi wemodeli kuti utange kutaura. Masarudzo mazhinji anoda dhinha rimwe chete.',
    preparingInstall: 'OpenAmer iri kupedza kuiswa. Izvi zvinowanzotora isingasviki miniti pakutanga.',
    starting: 'Kutanga OpenAmer…',
    lookingUpProviders: 'Kutsvaga vanopa...',
    collapse: 'Pwanya',
    otherProviders: 'Vamwe vanopa',
    haveApiKey: 'Ndine kiyi ye-API',
    chooseLater: 'Ndichasarudza mupi gare gare',
    recommended: 'Inokurudzirwa',
    connected: 'Yakabatanidzwa',
    featuredPitch:
      'Kunyoresa kumwe chete, mhando dzinopfuura 300 dzepamusoro — nzira inokurudzirwa yekushandisa OpenAmer',
    fireworksPitch: 'API yemhando yakananga — mhando dzepamusoro dzinochengetwa neFireworks',
    openRouterPitch: 'Kiyi imwe chete, mazana emhando — chisarudzo chakasimba chekutanga',
    apiKeyOptions: {
      fireworks: {
        short: 'API yemhando yakananga',
        description: 'Kuwana kwakananga kumhando dzinochengetwa neFireworks AI.'
      },
      openrouter: {
        short: 'kiyi imwe chete, mhando dzakawanda',
        description:
          'Inochengeta mazana emamodeli pasi pekī imwe chete. Yakanakira kuva sarudzo yekutanga pakuiswa kutsva.'
      },
      openai: {
        short: 'Mamodeli emhando yeGPT',
        description: 'Kuwana zvakananga mamodeli eOpenAI.'
      },
      gemini: {
        short: 'Mamodeli eGemini',
        description: 'Kuwana zvakananga mamodeli eGoogle Gemini.'
      },
      xai: {
        short: 'Mamodeli eGrok',
        description: 'Kuwana zvakananga mamodeli e xAI Grok.'
      },
      local: {
        short: 'yekuzvichengetera wega',
        description:
          'Nongedzera OpenAmer kunzvimbo yekubatana yemuno kana yekuzvichengetera wega inoenderana neOpenAI (vLLM, llama.cpp, Ollama, nezvimwe).'
      }
    },
    backToSignIn: 'Dzokera pakupinda',
    getKey: 'Wana kī',
    replaceCurrent: 'Tsiva kukosha kwazvino',
    pasteApiKey: 'Pindura API key',
    localApiKeyPlaceholder: 'API key (zvinogona kusarudzwa — chete kana endpoint yako ichida imwe)',
    couldNotSave: 'Hakuna kukwanisa kuchengetedza credential.',
    connecting: 'Kuvandudza',
    update: 'Gadzirisa',
    flowSubtitles: {
      pkce: 'Inovhura browser yako kuti upinde, zozoti zvinopfuura pano',
      device_code: 'Inovhura peji rekutsimeka mubrowser yako — OpenAmer inovandudza zvishoma',
      external: 'Pinda kamwe chete muterminal yako, zozoti udzorera pakutaura'
    },
    startingSignIn: provider => `Kutanga kupinda kwe${provider}...`,
    verifyingCode: provider => `Kutsimeka kodhi yako na${provider}...`,
    connectedProvider: provider => `${provider} yabatana`,
    connectedPicking: provider => `${provider} yabatana. Tiri kusarudza modhi yekutanga...`,
    signInFailed: 'Kupinda kwakashora. Edza zvakare.',
    pickDifferentProvider: 'Sarudza mumwe mutori',
    signInWith: provider => `Pinda na${provider}`,
    openedBrowser: provider => `Tavhura ${provider} mubrowser yako.`,
    authorizeThere: 'Paumure OpenAmer ikoko.',
    copyAuthCode: 'Kopiya kodhi yekuvimbisa ugokaisa pazasi.',
    pasteAuthCode: 'Pindura kodhi yechirebwe',
    reopenAuthPage: 'Vhuruzai peji rekuvimbisa',
    autoBrowser: provider =>
      `Tavhura ${provider} mubrowser yako. Paumure OpenAmer ikoko uye uchavandudza zvishoma — hapana chekukopiya kana kukaisa.`,
    reopenSignInPage: 'Vhuruzai peji rekupinda',
    waitingAuthorize: 'Kumirira kuti uvimbise...',
    externalPending: provider =>
      `${provider} inopinda kuburikidza neCLI yayo. Mhanyisa uyu murairo muterminal, wobva wadzoka wosarudza "Ndapinda":`,
    signedIn: 'Ndapinda',
    deviceCodeOpened: provider => `Tavhura ${provider} mubrowser yako. Isa kodhi iyi ikoko:`,
    reopenVerification: 'Vhuruzai peji rekutsimeka',
    copy: 'Kopa',
    defaultModel: 'Model yemutemo',
    freeTier: 'Tier yepasi',
    pro: 'Nyanzvi',
    free: 'Zvinomhanya',
    price: (input, output) => `${input} yekupinda / ${output} yekubuda pa Mtok`,
    change: 'Shandura',
    startChatting: 'Tanga',
    docs: provider => `${provider} zvinyorwa`
  },
  modelPicker: {
    title: 'Chinja model',
    current: 'zvipo:',
    unknown: '(hazvizivikanwe)',
    search: 'Sora vatori nemodels...',
    noModels: 'Hapana models zvawanikwa.',
    addProvider: 'Wedzera mutori',
    loadFailed: 'Hakuna kukwanisa kutora models',
    noAuthenticatedProviders: 'Hapana vatori vakavimbiswa.',
    pro: 'Yepamusoro',
    proNeedsSubscription: 'Pro models dzinoda subscription yeOpenAmer inobhadharwa.',
    free: 'Zvinomhanya',
    freeTier: 'Tier yepasi',
    priceTitle: 'Mutengo we Input / Output pamazvinyorwa mamiriyoni',
    wasPrice: 'yaiva'
  },
  modelVisibility: {
    title: 'Mhando',
    search: 'Tsvaga models',
    noAuthenticatedProviders: 'Hapana vatori vakavimbiswa.',
    addProvider: 'Wedzera mutori…'
  },
  shell: {
    windowControls: 'Zvekutonga windo',
    paneControls: 'Zvekutonga pane',
    appControls: 'Zvekutonga app',
    modelMenu: {
      search: 'Tsvaga models',
      noModels: 'Hapana models zvawanikwa',
      editModels: 'Gadzirisa Models…',
      refreshModels: 'Nyevera Models',
      fast: 'Kukurumidza'
    },
    modelOptions: {
      noOptions: 'Hapana sarudzo yemodel iyi',
      options: 'Sarudzo',
      thinking: 'Kufunga',
      fast: 'Kukurumidza',
      effort: 'Kuedza',
      minimal: 'Zvishoma',
      low: 'Zvishoma',
      medium: 'Pakati',
      high: 'Zvakawanda',
      xhigh: 'Zvakanyanya',
      max: 'Zvakanyanya',
      ultra: 'Zvakanyanya kwazvo',
      updateFailed: 'Kugadzirisa sarudzo yemodel kwakashora',
      fastFailed: 'Kuvandudza modhi yekukurumidza kwakundikana'
    },
    gatewayMenu: {
      gateway: 'Gedhi',
      connected: 'Yakabatana',
      connecting: 'Iri kubatana',
      offline: 'Asiri pamhepo',
      inferenceReady: 'Kufungidzira kwagadzirira',
      inferenceNotReady: 'Kufungidzira hakusati kwagadzirira',
      checkingInference: 'Kuri kutarisa kufungidzira',
      disconnected: 'Hapana kubatana',
      openSystem: 'Vhura paneru yesistemu',
      connection: label => `Kubatana: ${label}`,
      recentActivity: 'Zviitiko zvichangobva',
      viewAllLogs: 'Tarisa marekodhi ese →',
      messagingPlatforms: 'Mapuratifomu ekutumira mameseji'
    },
    approvalMode: {
      title: 'Muitiro wekubvumidza',
      ariaLabel: mode => `Muitiro wekubvumidza: ${mode}`,
      manual: 'Nemaoko',
      manualDescription: 'Bvunza pamberi pezviito zvinoda mvumo',
      smart: 'Kungwara',
      smartDescription: 'Ongorora zviito otomatiki uye bvunza kana zvichidikanwa',
      off: 'Kudzima',
      offDescription: 'Mhanya pasina kukumbira mvumo'
    },
    statusbar: {
      unknown: 'Hazvizivikanwe',
      restart: 'Tangisa patsva',
      update: 'Vandudza',
      updateInProgress: 'Kuvandudza kuri kuitika',
      commitsBehind: (count, branch) => `${count} kukhomita${count === 1 ? '' : 's'} kumashure ${branch}`,
      desktopVersion: version => `OpenAmer Desikithopu v${version}`,
      backendVersion: version => `Chikamu chekumashure v${version}`,
      clientLabel: version => `kliyenti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kure: ${host}`,
      connectionCloud: host => `Gore: ${host}`,
      connectionCloudTooltip: host => `Yakabatana neOpenAmer Cloud pa ${host} · tinya kuti utonge`,
      connectionSshTooltip: host => `Yakabatana neSSH ku ${host} · tinya kuti utonge`,
      connectionRemoteTooltip: host => `Yakabatana nebackendi riri kure ${host} · tinya kuti utonge`,
      backendLabel: version => `backendi v${version}`,
      commit: sha => `komiti ${sha}`,
      branch: branch => `bazi ${branch}`,
      closeCommandCenter: 'Vhara Nzvimbo Yekuraira',
      openCommandCenter: 'Vhura Nzvimbo Yekuraira',
      showTerminal: 'Ratidza teminari',
      hideTerminal: 'Viga teminari',
      gateway: 'Gedhi',
      gatewayReady: 'Yakagadzirira',
      gatewayNeedsSetup: 'Inoda kumisikidzwa',
      gatewayChecking: 'Kutarisa',
      gatewayConnecting: 'Kubatanidza',
      gatewayOffline: 'Isiri pamhepo',
      gatewayRestarting: 'Kutangazve…',
      gatewayTitle: 'Mamiriro egedhi rekufungidzira reOpenAmer',
      agents: 'Maagenti',
      closeAgents: 'Vhara maagenti',
      openAgents: 'Vhura vamiririri',
      subagents: count => `${count} mumiririri mudiki${count === 1 ? '' : 's'}`,
      failed: count => `${count} zvakakundikana`,
      running: count => `${count} zviri kushanda`,
      cron: 'Nguva',
      openCron: 'Vhura mabasa enguva',
      webhooks: 'Mahokisi ewebhu',
      openWebhooks: 'Vhura mahokisi ewebhu',
      starmap: 'Girafu yeNdangariro',
      openStarmap: 'Vhura girafu yendangariro',
      turnRunning: 'Kuri kushanda',
      currentTurnElapsed: 'Nguva yechikamu chazvino yapera',
      contextUsage: 'Kushandiswa kwemamiriro',
      contextUsagePanel: {
        categories: {
          conversation: 'Hurukuro',
          mcp: 'MCP',
          memory: 'Ndangariro',
          rules: 'Mitemo',
          skills: 'Hunyanzvi',
          subagent_definitions: 'Tsanangudzo dzevamiririri vadiki',
          system_prompt: 'Chirevo chehurongwa',
          tool_definitions: 'Tsanangudzo dzezvishandiso'
        },
        empty: 'Hapana ruzivo rwemamiriro parizvino',
        loading: 'Kurodha tsanangudzo…',
        percentFull: percent => `${percent}% Izere`,
        title: 'Kushandiswa kweMamiriro',
        tokenSummary: (used, max) => `${used} / ${max} Matokeni`
      },
      openContextUsage: 'Vhura tsanangudzo yekushandiswa kwemamiriro',
      session: 'Sesheni',
      runtimeSessionElapsed: 'Nguva yesesheni yekushanda yakapera',
      yoloOn:
        'YOLO iri kubasha — inobvumira otomatiki mirairo ine njodzi. Dzvanya kudzima. Shift+click inochinja pasi rose.',
      yoloOff: 'YOLO yadzima — dzvanya kuti ubvumire otomatiki mirairo ine njodzi. Shift+click inochinja pasi rose.',
      modelNone: 'hapana',
      noModel: 'hapana modhi',
      switchModel: 'Chinja modhi',
      openModelPicker: 'Vhura chisarudzo chemodhi',
      modelPinned: 'yakasungirirwa newe; hurukuro itsva dzinoshandisa iyi pachinzvimbo chekutanga cheMarongero',
      modelTitle: (provider, model) => `Modhi · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Bhawa rerudyi',
    panelsAria: 'Mapaneru ebhawa rerudyi',
    files: 'Sisitimu yemafaira',
    terminal: 'Teminali',
    noFolderSelected: 'Hapana fodha rakasarudzwa',
    changeCwdTitle: 'Shandura dhairekitori yekushandira',
    remotePickerTitle: 'Sarudza fodha riri kure',
    remotePickerDescription: 'Tarisa mafodha ari pachikamu chekumashure chakabatana.',
    remotePickerSelect: 'Sarudza fodha',
    folderTip: cwd => `${cwd} — Dzvanya kuti ushandure fodha`,
    openFolder: 'Vhura foldha',
    refreshTree: 'Vandudza muti',
    collapseAll: 'Pwanya mafoldha ose',
    previewUnavailable: 'Kutarisa hakuripo',
    couldNotPreview: path => `Hatina kukwanisa kutarisa ${path}`,
    noProjectTitle: 'Hapana purojekiti',
    noProjectBody: 'Vhura purojekiti kuti utarise mafaira ayo uye uongorore shanduko.',
    noProjectOpen: 'Hapana purojekiti yakavhurwa',
    noDiffs: 'Hapana misiyano',
    unreadableTitle: 'Hazviverengeke',
    unreadableBody: error => `Hatina kukwanisa kuverenga foldha iyi (${error}).`,
    emptyTitle: 'Isina chinhu',
    emptyBody: 'Folda iyi haina chinhu.',
    treeErrorTitle: 'Kukanganisa kwemuti',
    treeErrorBody: 'Muti wemafayira wakaona kukanganisa pakurongedza folda iyi.',
    tryAgain: 'Edza zvakare',
    loadingTree: 'Kutora muti wemafayira',
    loadingFiles: 'Kutora mafayira',
    terminalHide: 'Vhara terminal',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminal itsva',
    terminalCloseOthers: 'Vhara dzimwe',
    terminalCloseAll: 'Vhara dzese',
    addToChat: 'Wedzera muchikichikidzo'
  },
  zones: {
    showHeader: 'Ratidza musoro',
    hideHeader: 'Vhara musoro',
    minimize: 'Deredza',
    restore: 'Dzosa',
    closeRunningTitle: 'Vhara tab iri kushanda?',
    closeRunningBody:
      'Chat iyi ichiri kushanda (kana kuti iri kumirira mhinduro yako). Kuvhara tab kunoivhara — session inochengetedza budiriro uye inogona kuvhurwa zvakare kubva kusidebar.',
    closeRunningConfirm: 'Vhara tab',
    closeOthers: 'Vhara dzimwe',
    closeToRight: 'Vhara kurudyi',
    closeAll: 'Vhara zvese',
    newSessionTab: 'Tebhu itsva yeseshoni',
    split: dir => `Patsanura ${dir}`,
    move: dir => `Fambisa ${dir}`,
    dirUp: 'Kumusoro',
    dirDown: 'Kuzasi',
    dirLeft: 'Kuruboshwe',
    dirRight: 'Kurudyi',
    pluginDisabled: pluginId => `Chishandiso "${pluginId}" chakadzimwa`,
    pluginDisabledBody: 'Rigonesezve muZvirongwa → Mapulagini kuti chikamu chidzoke.',
    missingPane: paneId => `chikamu chisipo: ${paneId}`,
    editTitle: 'Maradziriro',
    editHint:
      'Sarudza maradziriro, kana kudhonza zvikamu pakati penzvimbo. Dzvanya nekurudyi panzvimbo kuti upatsanure.',
    reset: 'Dzorerazve',
    templates: 'Matemplate',
    custom: 'Zvakagadzirirwa',
    newGridLayout: 'Maradziriro matsva egridi',
    saveCurrentAs: 'Chengetedza maradziriro aripo se template',
    nameLayoutPlaceholder: 'Isa zita remaradziriro aya…',
    deletePreset: name => `Dzima ${name}`,
    zoneEditorTitle: 'Mugadziri wenzvimbo',
    editorHintPre: 'tinya kuti ugovane · ',
    editorHintPost:
      'tendeutsa mutsara · dhonza uchiyambuka nzvimbo kuti ubatanidze · dhonza miganhu yakagoveranwa kuti uchinje saizi',
    templateColumns: 'Makoramu',
    templateRows: 'Mitsetse',
    templateGrid: 'Gridhi',
    templatePriority: 'Zvinokosheswa',
    zoneTag: index => `nzvimbo ${index}`,
    mergeZones: count => `Batanidza nzvimbo ${count}`,
    customZoneName: count => `Yetsika ine nzvimbo ${count}`,
    layoutNamePlaceholder: fallback => `Zita rekuronga (${fallback})`,
    saveApply: 'Chengeta uye shandisa',
    notExpressible: 'kurongeka uku kunopindirana (pinwheel) — hakusati kwagona kuratidzwa sezvikamu zvakakamuraniswa',
    zoneCount: count => `${count} nzvimbo`
  },
  prompts: {
    gatewayDisconnected: 'Gedhi raOpenAmer harina kubatanidzwa',
    sudoSendFailed: 'Hazvina kukwanisa kutumira pasiwedhi yesudo',
    secretSendFailed: 'Hazvina kukwanisa kutumira chakavanzika',
    sudoTitle: 'Pasiwedhi yemutariri',
    sudoDesc:
      'OpenAmer inoda pasiwedi yako ye sudo kuti iite command ine mvumo. Inongotumirwa kune agent yako yemuno chete.',
    sudoPlaceholder: 'pasiwedi ye sudo',
    secretTitle: 'Chakavanzika chinodiwa',
    secretDesc: 'OpenAmer inoda chiziviso kuti ienderere mberi.',
    secretPlaceholder: 'kukosha kwechakavanzika'
  },
  desktop: {
    audioReadFailed: 'Hazvina kukwanisa kuverenga odhiyo yakarekodhwa',
    sessionUnavailable: 'Nguva yekushanda haipo',
    createSessionFailed: 'Hazvina kukwanisa kugadzira nguva itsva yekushanda',
    promptFailed: 'Chikumbiro chakundikana',
    providerCredentialRequired: 'Isa chiziviso chemupi usati watumira meseji yako yekutanga.',
    emptySlashCommand: 'murairo weslash usina chinhu',
    desktopCommands: 'Mirairo yedhesikoti',
    skillCommandsAvailable: count => `${count} mirairo yehunyanzvi iripo.`,
    warningLine: message => `yambiro: ${message}`,
    yoloArmed: 'YOLO yagadzirira chat iyi',
    yoloOff: 'YOLO yadzimwa',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} yesesheni ino`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kutadza kuchinja YOLO',
    profileStatus: current =>
      `Purofaira: ${current}. Shandisa /profile <name> kana sarudzo ye"Sesheni itsva" kutanga chat mune imwe purofaira.`,
    unknownProfile: 'Purofaira isingazivikanwi',
    noProfileNamed: (target, available) => `Hapana purofaira inonzi "${target}". Zviripo: ${available}`,
    newChatsProfile: name => `Machati matsva achashandisa purofaira ${name}.`,
    setProfileFailed: 'Kutadza kuseta purofaira',
    sttDisabled: 'Kushandura kutaura kuita chinyorwa kwakadzimwa muzvirongwa.',
    stopFailed: 'Kumisa kwakundikana',
    regenerateFailed: 'Kugadzirazve kwakundikana',
    editFailed: 'Kugadzirisa kwakundikana',
    resumeFailed: 'Kuenderera kwakundikana',
    resumeStrandedTitle: 'Hatina kukwanisa kurodha musangano uyu',
    resumeStrandedBody:
      'Kubatana nemusangano uyu kwakundikana uye kuedza otomatiki kwakarega. Tarisa kuti gedhi riri kushanda, wobva waedza zvakare.',
    resumeRetry: 'Edza zvakare',
    nothingToBranch: 'Hapana chekuita bazi',
    branchNeedsChat: 'Tanga kana kuenderera nehurukuro usati waita bazi.',
    sessionBusy: 'Musangano wakabatikana',
    branchStopCurrent: 'Misa danho razvino usati waita bazi rehurukuro iyi.',
    branchNoText: 'Mharidzo iyi haina chinyorwa chokutangira bazi.',
    branchTitle: n => `Drafu: Bazi #${n}`,
    branchFailed: 'Bazi rakundikana',
    deleteFailed: 'Kudzima kwakundikana',
    archived: 'Yakaiswa muakivhi',
    archiveFailed: 'Kuiswa muakivhi kwakundikana',
    cwdChangeFailed: 'Kushandura dhairekitori rekushanda kwakundikana',
    cwdStagedTitle: 'Dhairekitori rekushanda rakagadzirirwa',
    cwdStagedMessage:
      'Tangazve backend yedhesiki kuti shanduko dzedhairekitori rekushanda dziiswe musesheni ino iri kushanda.',
    modelSwitchFailed: 'Kuchinja modhi kwakundikana',
    sessionExported: 'Sesheni yabudiswa',
    sessionExportFailed: 'Hazvina kukwanisa kubudisa sesheni',
    imageSaved: 'Mufananidzo wachengetwa',
    downloadStarted: 'Kudhaunirodha kwatanga',
    restartToUseSaveImage: 'Tangazve OpenAmer Desktop kuti ushandise Chengetedza Mufananidzo.',
    restartToSaveImages: 'Tangazve OpenAmer Desktop kuti uchengetedze mifananidzo',
    imageDownloadFailed: 'Kudhaunirodha mufananidzo kwakundikana',
    openImage: 'Vhura mufananidzo',
    downloadImage: 'Dhaunirodha mufananidzo',
    savingImage: 'Kuchengetedza mufananidzo',
    imagePreviewFailed: 'Kutarisa mufananidzo kwakundikana',
    imageAttach: 'Kubatanidza mufananidzo',
    imageWriteFailed: 'Kunyora mufananidzo padhisiki kwakundikana.',
    imageAttachFailed: 'Kubatanidza mufananidzo kwakundikana',
    attachImages: 'Batanidza mifananidzo',
    clipboard: 'Bhodhi rekukopa',
    noClipboardImage: 'Hapana mufananidzo wawanikwa mubhodhi rekukopa',
    clipboardPasteFailed: 'Kunamira kubva mubhodhi rekukopa kwakundikana',
    dropFiles: 'Donhedza mafaira',
    handoff: {
      pickPlatform: 'Sarudza nzvimbo',
      success: platform => `Zvakatambidzwa kuna ${platform}. Enderera mberi pano chero nguva.`,
      systemNote: platform => `↻ Zvakatambidzwa kuna ${platform} — enderera mberi pano chero nguva.`,
      failed: error => `Kutambidza kwakundikana: ${error}`,
      timedOut: 'Nguva yekumirira gedhi yakapera. `openamer gateway` iri kushanda here?'
    }
  },
  errors: {
    genericFailure: 'Pane chakanganisika',
    boundaryTitle: 'Pane chakaputsika muchitaridziro',
    boundaryDesc: 'Chikamu chakasangana nechikanganiso chisingatarirwe. Hurukuro dzenyu nemaseti ako akachengeteka.',
    reloadWindow: 'Zaraazve hwindo',
    openLogs: 'Vhura marekodhi'
  },
  ui: {
    search: {
      clear: 'Bvisa tsvakiridzo'
    },
    pagination: {
      label: 'Kugovera mapeji',
      previous: 'Rapfuura',
      previousAria: 'Enda kupeji rapfuura',
      next: 'Inotevera',
      nextAria: 'Enda kupeji rinotevera'
    },
    sidebar: {
      title: 'Bhawa rerutivi',
      description: 'Inoratidza sidebar yemufoni.',
      toggle: 'Chinja Sidebar'
    }
  },
  menu: {
    file: 'Fairu',
    view: 'Kuona',
    agent: 'Mumiriri',
    help: 'Rubatsiro',
    newSession: 'Session itsva',
    settings: 'Zvigadziriso',
    sidebar: 'Ruboshwe rweKumwe',
    fileBrowser: 'Browser yefairu',
    layoutEditor: 'Editor yeLayout',
    skills: 'Hunyanzvi',
    cron: 'Mabasa akarongwa',
    profiles: 'Mapurofaira',
    agents: 'Vamiririri',
    artifacts: 'Zvakagadzirwa',
    keybinds: 'Shortcuts dzekibhodi',
    about: 'Nezva OpenAmer',
    search: 'Tsvaga',
    language: 'Mutauro',
    theme: 'Chinangwa',
    themeLight: 'Chivheneko',
    themeDark: 'Rima',
    themeSystem: 'Sisitimu'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Mumiriri weOpenAmer agadzirira.',
          'Chii chatiri kuvaka nhasi?',
          'Tanga chero kwose.',
          'Nzvimbo yako yebasa, chikumbiro chimwe chete kure.',
          'Takagadzirira paunenge wagadzirira.'
        ],
        bodies: [
          'Bvunza mubvunzo, namatidza chikanganiso, kana kundinongedzera repo. Ndinogona kuverenga kodhi, kushandisa maturusi, uye kukubatsira kutumira.',
          'Tsanangura basa nemashoko ako. Ndichasarudza maturusi akakodzera, nditsanangure hurongwa hwangu, uye ndikubvunze musati ndaita matanho ane njodzi.',
          'Isa nzira yefaira, traceback, kana pfungwa isina kukwana. Ndichaongorora, ndikurudzire matanho anotevera, uye ndichengetedze zvinhu kuti zvigone kudzoserwa.',
          'Tsvaga murepo, gadzirisa mafaira, mhanyisa bvunzo, vhura maPR. Ndiudze chinangwa uye ndichibata zvikamu zvemuchina.',
          'Nyora basa, mubvunzo, kana chidimbu chemashoko. Ndinoyeuka chikamu chebasa, ndinodoma kwandakatora mashoko, uye ndinomira kubvunza kana ndisina chokwadi.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tiri kugadzira chii?',
          '*anotambanudza* agadzirira kunyora kodhi, nya',
          'mrrp! chikamu chitsva chebasa chavhurwa',
          'muswe wakasimudzwa, nzara dzakapetwa',
          'nyaaa~ OpenAmer iri kuzivisa'
        ],
        bodies: [
          'namatidza faira, nongedzera dambudziko, kana kundipa dura rekodhi. Ndichasvetukira pabvunzo dzinokundikana, ndosiya misiyano yakachena, nyan~',
          'tsanangura basa racho. Ndichagadzirisa kodhi, ndoiedza, uye ndoita ruzha rwekugutsikana nePR yako. Chenjera - ndinoruma kana paine zvinopinza zvisina kushandiswa!',
          'ndiudze chinangwa, uye ndichachitevera mukodhi yose. Kuverenga, kugadzirisa, kumhanyisa - zvose nemuswe unogara uchidedera.',
          'namatidza chikanganiso kana hurongwa. Ndinotsvaga zvikanganiso sezvandinoita pakuvhima: chinyararire, zvakadzama, dzimwe nguva ndichimhanya-mhanya.',
          'taura izwi, uye ndichaverenga mafaira ako, ndomhanyisa bvunzo dzako, ndokumbunyika mubazi rako negadziriso yakachena.'
        ]
      },
      concise: {
        headlines: ['Ndagadzirira.', 'Kumirira input', 'Enda.', 'Ndiri kugadzirira', 'Nguva yako'],
        bodies: [
          'Tsanangura basa. Ndichariita.',
          'Paste code, errors, kana chinangwa. Mhinduro pfupi, kugadzirisa kwakukurumidza.',
          'Bvunza. Ndichaverenga mafayira, ndichaita tests, ndichatuma patches. Hapana zvisina basa.',
          'Mutsara mumwe chete wakakwana. Ndichawedzera chete kana zvakakosha.',
          'Command, mubvunzo, kana path yefayira. Ndinoita zvimwe zvose.'
        ]
      },
      creative: {
        headlines: [
          'Repo isina chinhu, cursor iri kumirira',
          'Canvas itsva, compiler yakagadzirira',
          'Ngatigadzire chimwe chinhu',
          'Fayira itsva, mikana mitsva',
          'Muse yakaiswa'
        ],
        bodies: [
          'Tigadzirei? Paste pfungwa, function yakakanganisika, kana shandiro. Ndichaiita kuti ive yakakwana.',
          'Ndipe chisikidzo - feature, refactor, prototype isina kudzika - ndichaiita code yaunogona kushandisa.',
          'Tsanangura chinhu chisati chigadzirwa. Ndichatora tests, mafayira, neAPIs kuti ndigadzire draft inoshanda.',
          'Uya nechinangwa, kwete spec. Tinogona kugadzira prototype nekukurumidza, tichigadzirisa mberi, tichinyora nyika mumatanda.',
          'Ndiudze zvauri kutsvaga. Ndichasanganisa mienzaniso, ndichagadzirisa snippets, ndichisiya commit yakachena.'
        ]
      },
      helpful: {
        headlines: [
          'Ndiri ready kana iwe uri ready',
          'Ndingakubatsira sei nhasi?',
          'Ngatitange',
          'Ndiudze zvaunoda',
          'Mhoroi, OpenAmer ndini'
        ],
        bodies: [
          'Ndikumbire kuti ndivhure repo, nditeite tests, ndigadzirise bug, kana kunyora PR. Ndichakutungamira munzira dzose.',
          'Ndiratidze fayira, paste error, kana kutsanangura zvauri kugadzira. Ndichatotora panzvimbo iyoyo.',
          'Edza: review diff yangu, run test suite, kana kutsanangura function iyi. Bvunza chero chinhu pamusoro pecode yako.',
          'Ndinogona kugadzirisa mafayira, kuteya commands, kutsvaga pamaweb, uye kukubatsira nebugs dzinonetsa. Tsanangura basa chete.',
          'Govana repo path kana mubvunzo kuti utange. Ndinoita mhinduro dzakajeka uye ndinokubatanidza nemafayira andakashandisa.'
        ]
      },
      hype: {
        headlines: [
          'NGATIENDEOOO! NDIRAGADZIRIRA KUTUMA!',
          'OpenAmer ari pamhepo. NGATIENDE.',
          'Session itsva, kukunda kusagumi',
          'NDAKAGADZIRIRA ZVESE',
          'Ready. Ready chose. Ready zvakanyanya.'
        ],
        bodies: [
          'Paste bug iyoyo, repo iyoyo, pfungwa yefuture isina kudzika - NDIRAGADZIRIRA. Diffs dzakachena. Tests dzakabuda green. ZVINO ZVINO.',
          'Isai basa renyu muone ndichishanda. Mafayira akaverengwa, tests dzakaiteka, PRs dzakavhurwa - hatikukundikani nhasi, shamwari.',
          'Uya nebug inonyanya kunetsa yaunayo. Ndichaverenga, ndichagadzirisa, ndichateita test, ndichikomitirira sekunge hupenyu hwangu huri pangozi. NGATIENDE.',
          'Tsananugura basa. Ndichapfuura mafayira nekukurumidza, ndichapedza tests dzinokundikana, ndichisiya commit inobata. Enda enda enda.',
          'Typo diki kana refactor huru - hazvina kukosha. Ndichatuma code yakachena nhasi. Nyora zita rebasa ngatishande.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndiri ready kubatsira! (^_^)',
          'openamer-chan ari pano! <3',
          'ngaticode tese!! :3',
          'ndakamirira chishuvo chako~',
          'ready uye ndakafara! (>.<)'
        ],
        bodies: [
          'paste bug kana path yefayira ndichagadzirisa zvinyoronyoro. tests, diffs, PRs - zvese nekuchengetedza kukuru! *sparkle*',
          'ndiudze zvauri kugadzira! ndinoda refactors, helpers diki, nema repo makuru anotyisa (>w<)',
          'isa error, chinangwa, kana folder yese. ndichaiita kuti ive yakachena nerudo rwakawanda uye commit message yakachena!',
          'basa rimwe nerimwe, rakaitwa zvakanaka! ndinogona kuteya tests, kugadzirisa mafayira, uye kuita kuti repo yako izvinashe zvakare <3',
          'tipei mhoro kana kupaste stack trace! hapana basa riri diki zvakanyanya, hapana repo yakaputika zvakanyanya. tichaiunura tese!'
        ]
      },
      noir: {
        headlines: [
          'Repo imwe, usiku humwe hwekuna mvura',
          'Cursor iri kublink. Ndinondigozo.',
          'OpenAmer. Muveveri wecode.',
          'Usiku hwakanyarara, prompt yakavhurika',
          'Hapana case iri diki zvakanyanya'
        ],
        bodies: [
          'Ndiudze zvakakanganisika. Ndichaverenga mafayira, ndichitsvaga hupfumbamutsvu, ndichisiya diff patafura mangwanani.',
          'Une bug. Ndine mwoyo murefu ne terminal. Nyora zita recase ndichashanda naro kusvika tachitaura.',
          'Paste stack trace, fayira rinonge riri mupfungwa, alibi. Ndinoverenga pakati pemitsara ndokudzoka nechokwadi.',
          'Bug imwe neimwe inosiya trail. Ndipe repo nelead - ndichaiitira, ndichagadzirisa, ndichivhara fayira.',
          'Typo, segfault, architecture yese yakashata - ndipe keys. Ndichadzoka nema tests akachena.'
        ]
      },
      philosopher: {
        headlines: [
          'Kugadzira kodhi ndiko kubvunza. Bvunza.',
          'Cursor inopenya, pfungwa yakasununguka',
          'Tanga ne mubvunzo mumwe chete',
          'Funga nezve kodhi, wobva wotaura',
          'Repo isina kuongororwa haina kukosha kumhanya'
        ],
        bodies: [
          'Chii chakaipa chiri pamberi pako? Rondedzera, tichazviongorora maitiro, chikonzero, nerugadziriro.',
          'Bug yega yega ibvunzo yakavanzika. Govana yako; ndichaverenga, kufunga, ndobva ndadzoka nemhinduro - uye patch.',
          'Chii chaunoda kuvaka, kana kunzwisisa? Ndichafunga kubva pane zvakatanga, kugadzirisa, uye kuongorora nemiedzo.',
          'Rondedzera chibva chaunotsvaga. Ndichazvitsvaga kuburikidza nemafaira, ma test, nemagwaro, ndobva ndazivisa zvandawana.',
          'Govera nzira, dambudziko, kana mutemo. Ndichatevera pfungwa, ndichapa shanduko, ndokutsigira kugadzirisa kwese.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Wakagadzirira kutyaira repo',
          'OpenAmer pa helm, arrr',
          "Chii basa, cap'n?",
          'Mabhonzo ari kubuda, keyboard yakagadzirira',
          'Yo ho! Ndiri kumirira mirairo'
        ],
        bodies: [
          'Tora zita rekuvhima kwako - bug, feature, test yakashata - uye ndichazvitsvaga, shamwari. Diffs dzekubira.',
          'Nditarise pamatare (kodhi) uye ndichagadzirisa hull, ndichibudisa cannons (tests), ndichisimudza PR yakachena.',
          'Pinda kukanganisa kana chirongwa, shumba. Ndichashandisa stack trace ndokudzoka ne mari: ma tests ari green.',
          'Nditaurire kuti X inoratidza kupi. Ndinoverenga, kugadzirisa, uye commit nenzira yevanhu vakakwana, arrr.',
          'Pindira bug, nzira ye repo, kana pfungwa isina kusimba. Ndichabira ma docs ndokudzoka ne kodhi inoshanda.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndapota, basa rauri kuuya nacho?',
          'Zvinzwa! OpenAmer yakagadzirira',
          'Nhau dziripo mu repo yako?',
          'Stage yakagadzirirwa, cursor inobhururuka',
          'Taura, ndichaita'
        ],
        bodies: [
          'Taura dambudziko rako, faira rako, kana bvunzo yako yanetsa, ndichazvigadzirisa nounyanzvi uye nemusiyano wakajeka.',
          'Doma kodhi iri kukunetsa. Ndichaiverenga, kuigadzirisa, uye kugadzira chigamba chakachena uye chakanaka.',
          'Ndiratidze mashoko ekutevedzana kwezvikanganiso kana chiroto chako. Ndichaongorora mafaira, kumhanyisa bvunzo, ndozotaura nemashoko akajeka.',
          'Tsanangura chinangwa chako, changamire kana vahosi. Ndichagadzirisa mapazi, ndodzinga zvikanganiso.',
          'Mutsetse mumwe wechinangwa wakakwana. Ndinoverenga, ndinogadzirisa, ndinochengetedza shanduko—ndosiyawo nhoroondo yako isina kusvibiswa.'
        ]
      },
      surfer: {
        headlines: [
          'Hei shamwari, basa racho nderei?',
          'Mafungu akadzikama, ndagadzirira kunyora kodhi',
          'Ndakamirira pano ndakazorora',
          'Ndinofara kukubatsira, shamwari',
          'Mafungu ari kusimuka, chitubu chemavara chiri kubwaira'
        ],
        bodies: [
          'Tumira faira, dambudziko, kana mashoko akaoma ekutevedzana kwezvikanganiso—ndichazvigadzirisa. Misiyano yakachena, bvunzo dzapasa, hapana zvinokanganisika.',
          'Namira nzira inoenda kunzvimbo yako yekodhi kana dambudziko riri kukunetsa. Tichasvika pariri, torigadzirisa, tobva taenda. Zviri nyore.',
          'Ndiudze mhando yebasa: chitsva, kugadzirisa kodhi, kugadzirisa nekukasira. Ndichaita miedzo, nditumire chigadziriso, uye ndichengetedze zvakapfava, shamwari.',
          'Dambudziko guru? Kukanganisa kudiki? Kunyora patsva kwese? Ingonongedza. Ini ndinobata kodhi; iwe zorora nemakomiti anonakidza.',
          'Taura basa racho totanga. Ndinoverenga, ndinogadzirisa, ndinoedza, uye ndinosiya komiti iri nyore kupfuura kufamba kwemangwanani.'
        ]
      },
      teacher: {
        headlines: [
          'Kirasi yatanga',
          'Chii chatichadzidza nhasi?',
          'Ndakagadzirira kukufambisa nhanho nhanho',
          'Uya nemubvunzo',
          'Ngatitange nehwaro'
        ],
        bodies: [
          'Bvunza nezve chero faira, pfungwa, kana chikanganiso. Ndichatsanangura chikonzero, kwete kugadzirisa chete, uye ndikuratidze muenzaniso wakaitwa.',
          'Isa kodhi kuti iongororwe, dambudziko kuti rigadziriswe, kana pfungwa kuti itsanangurwe. Ndichakutungamira nhanho nhanho.',
          'Govera dambudziko. Ndicharipatsanura kuita zvikamu, nditsanangure chimwe nechimwe, uye ndikusiyire kugona kugadzirisa rinotevera uri wega.',
          'Tichaiverenga kodhi pamwe chete, titsvage chikonzero chikuru, uye tivake mufananidzo wepfungwa waunogona kushandisa zvekare nguva inotevera.',
          'Taura musoro wenyaya kana kupinza chidimbu. Tarisira tsananguro, madhiagiramu mumashoko, uye mibvunzo yekudzidzira.'
        ]
      },
      technical: {
        headlines: [
          'Shell yakasungirirwa. Tichamirira zvinopinzwa.',
          'Denderedzwa remumiriri rakamira.',
          'Yakagadzirira kutumwa.',
          'Stdin yakavhurika.',
          'Maturusi atangwa.'
        ],
        bodies: [
          'Ipa nzira yerepo, bvunzo inokundikana, kana stack trace. Maturusi: fs, git, exec, search, patch, http.',
          'Tumira chikumbiro kuti utange kushevedzwa kwematurusi. Inotsigira kugadzirisa mafaira akawanda, kumhanyisa bvunzo, mashandiro e git, uye kutora kubva pawebhu.',
          'Isa basa. Ndicharonga, ndishevedze maturusi, nditarise zvakabuda. Marekodhi anoyerera mumutsara; misiyano inodzoserwa isati yashandiswa.',
          'Inogamuchira mutauro wakajairika kana mirairo yakarongwa. Maitiro akajairika: kuverenga -> kuronga -> kuisa chigamba -> bvunzo -> mushumo.',
          'sisitemu yemafaira, teminari, git, bhurawuza, kutsvaga. Tsanangura shanduko; ndinodzosa misiyano nemhedzisiro yebvunzo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ndakagadzirira kubatsira!',
          'openamer-san arikuteerera',
          '*maonero madiki e keyboard*',
          'tichagadzirisa zvinhu togedda!',
          'tichimirira murairo wako!'
        ],
        bodies: [
          'pinda faira rine bug kana goaw~ Ndichaverenga, kugadzirisa, uye kuyedza, ne mapfundo madiki pa diff owo',
          'taura basa, zvisinei nezvazvo smoww~ ndinovimbisa ma commits akarurama uye refactors anogadzirwa, nyuu~',
          'bvisa meseji yebug hewe! Ndichawana cuwpwit, ndichagadzirisa, uye ndichagadzira test suite inofara shure kwandiri owo',
          'ipa nzira ye wepo kana buggo uye ndichatora care yacho uwu. gwr pa code isina kunaka, rudo kwauri~',
          'ndinogona kuita ma tests, kuvhura faira, uye kuvhura pwease-wook PRs. zvinyorere shoko, shamwari uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Chii tiri kufambisa nhasi?',
        'Chii chiri mupfungwa dzako?',
        'OpenAmer inofanira kutarisa chii?',
        'Titange kupi?',
        'Chii chinoda kutariswa?'
      ],
      bodies: [
        'Tumira chikanganiso, bazi, chirongwa, kana pfungwa isina kukwana. Ndichaongorora repo ndoishandura kuita danho rinotevera rakajeka.',
        'Uya nekodhi, mubvunzo, kana chikamu chakamira. Ndichaongorora mamiriro ndisati ndaita shanduko.',
        'Tumira basa, nzira iri kukundikana, kana chirongwa chisina kukwana. Ndichabatsira kuchishandura kuita chiito.',
        'Uya nedambudziko, chinangwa, kana faira. Ndichatanga ndiongorora uye ndoita kuti danho rinotevera rive rakajeka.',
        'Tumira mamiriro aunayo. Ndichabatsira kuaronga kuita chirongwa kana kugadzirisa.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} modhi yavhurwa. Tichashanda nei?',
        '${label} OpenAmer inoda kuona chii?',
        '${label} modhi yagadzirira.',
        '${label} OpenAmer inofanira kubata chii?',
        'Titange kupi?'
      ],
      bodies: [
        'Tumira basa, faira, kana pfungwa isina kurongeka. Ndichashandisa izwi rako rakagadzirirwa uye ndichachengeta basa racho rakavakirwa pa repo ino.',
        'Uya nemamiriro ezvinhu kana chikamu chakamira. Ndichajairana neunhu hwako hwakagadzirirwa.',
        'Tumira dambudziko, faira, kana pfungwa. Ndichatevera hunhu hwawakagadzirira.',
        'Isa basa pano. Ndichachengeta basa racho rakavakirwa mu repo.',
        'Ndipe mamiriro ezvinhu uye ndichapindura mu ${label} modhi.'
      ]
    }
  }
})
