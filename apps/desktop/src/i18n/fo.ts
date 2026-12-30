import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// fo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fo = defineLocale({
  common: {
    apply: 'Brúka',
    back: 'Bak',
    save: 'Goym',
    saving: 'Goymi…',
    cancel: 'Avbryt',
    change: 'Breyta',
    choose: 'Vel',
    clear: 'Tøm',
    close: 'Loysa',
    collapse: 'Loysa',
    confirm: 'Staðfesta',
    connect: 'Tengja',
    connecting: 'Tengja…',
    continue: 'Halt áfram',
    copied: 'Kopíerað',
    copy: 'Kopíera',
    copyFailed: 'Kopíera mislykt',
    delete: 'Eyðla',
    docs: 'Dok',
    done: 'Fædd',
    error: 'Villa',
    expand: 'Útvíkka',
    failed: 'Misstókst',
    free: 'Frítt',
    loading: 'Hentar…',
    notSet: 'Einki stillt',
    refresh: 'Friskari',
    remove: 'Fjarlægja',
    replace: 'Skipta út',
    retry: 'Próva aftur',
    run: 'Koyra',
    set: 'Stilla',
    skip: 'Hopp',
    update: 'Uppdatera',
    on: 'Á',
    off: 'Af',
    formatJson: 'Skrá JSON',
    send: 'Senda',
    tryHint: term => `Próva “${term}”`
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs hafnaði API-nøkklan (401).',
      gatewayAuthFailed: 'Gateway-oyðkenning mislukin — sítt API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop-bakgrunnur hafnaði hesi roynd (405 Method Not Allowed). Reynir aftur OpenAmer Desktop.',
      microphonePermission: 'Mikrofon-leyfi var hafnað.',
      openaiRejectedApiKey: 'OpenAI hafnaði API-nøkklan.',
      openaiTtsNeedsKey: 'OpenAI TTS tørkar VOICE_TOOLS_OPENAI_KEY ella OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT tørkar ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avvísti API lyklin (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Stilla tal-til-tekst til at brúka tal-tilstand.',
      couldNotStartSession: 'Kundi ikki byrja tal-sesjón.',
      microphoneAccessDenied: 'Mikrofon-tilgongur hafnað.',
      microphoneConstraintsUnsupported: 'Mikrofon-tilsetningar eru ikki stutt av hesi tøku.',
      microphoneFailed: 'Mikrofon feilnað.',
      microphoneInUse: 'Mikrofon er alt í brúka av ein annan app.',
      microphonePermissionDenied: 'Mikrofon-leyfi var hafnað.',
      microphoneStartFailed: 'Kundi ikki byrja mikrofon-innspurn.',
      microphoneUnsupported: 'Hesi runtime stuttur ikki mikrofon-innspurn.',
      noMicrophone: 'Einki mikrofon fannst.',
      noSpeechDetected: 'Einki tal uppgátta.',
      playbackFailed: 'Tal-uppspurn feilnað.',
      recordingFailed: 'Tal-innspurn feilnað.',
      transcriptionFailed: 'Tal-umskrift feilnað.',
      transcriptionUnavailable: 'Tónleika-tekstur er ikki til tilgongd enn.',
      tryRecordingAgain: 'Prøv at taka upp aftur.',
      unavailable: 'Tónleika ikki til tilgongd'
    },
    region: 'Tilkynningar',
    hide: 'Goli',
    show: 'Vís',
    clearAll: 'Rúna alt',
    dismiss: 'Henda tilkynning',
    details: 'Detaljar',
    copyDetail: 'Kopiera detalj',
    copyDetailFailed: 'Kundi ikki kopiera tilkynning detalj',
    backendOutOfDateTitle: 'Backend er útdatert',
    backendOutOfDateMessage:
      'Dín OpenAmer backend er eldri enn hesi desktop-útgáva og kann ikki virka rætt. Uppdatera fyri at samstilla.',
    installMethodUnsupportedTitle: 'Óstøttur installasjónarmót',
    updateOpenAmer: 'Uppdatera OpenAmer',
    updateReadyTitle: 'Uppdatering fúll',
    seeWhatsNew: 'Sjá, hvussu er nýtt',
    native: {
      approvalTitle: 'Godkjenning tørkar',
      approveAction: 'Godkend',
      rejectAction: 'Hafnað',
      inputTitle: 'Input tørkar',
      inputBody: 'OpenAmer er í bið eftir yvirlit.',
      turnDoneTitle: 'OpenAmer lokið',
      turnDoneBody: 'Svarið er klárt.',
      turnErrorTitle: 'Rúð miseydnaðist',
      backgroundDoneTitle: 'Bakgrunnsgerð lokið',
      backgroundFailedTitle: 'Bakgrunnsgerð miseydnaðist',
      creditsTitle: 'Krediter'
    },
    more: count => `${count} meira ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nýr broytingur ${count === 1 ? '' : 's'} tilgjengeg.`
  },
  keybinds: {
    set: 'Setta',
    categories: {
      composer: 'Skrivar',
      profiles: 'Profilir',
      session: 'Sesión',
      navigation: 'Navigering',
      view: 'Sýn'
    },
    actions: {
      'keybinds.openPanel': 'Opna tastaturskort',
      'nav.commandPalette': 'Opna skipanir palett',
      'nav.commandCenter': 'Opna skipanir miðlar',
      'nav.settings': 'Opna stillingar',
      'nav.profiles': 'Opna profilir',
      'nav.skills': 'Opna hæfileikar',
      'nav.messaging': 'Opna skilaboð',
      'nav.artifacts': 'Opna artefakter',
      'nav.cron': 'Opna planlagdar arbeiði',
      'nav.agents': 'Opna atlar',
      'session.new': 'Ný session',
      'session.newTab': 'Ný session flipa',
      'session.newWindow': 'Ný vindu',
      'session.next': 'Næstu session',
      'view.showTerminal': 'Skipta terminal',
      'view.newTerminal': 'Ný terminal',
      'view.nextTerminal': 'Næstu terminal',
      'view.prevTerminal': 'Fyrri terminal',
      'view.closeTerminal': 'Loysa terminal',
      'view.terminalSelection': 'Send terminalval til ritari',
      'view.closeTab': 'Loysa flipa',
      'view.reopenTab': 'Opna aftur loysta flipa',
      'view.flipPanes': 'Skipta side á side',
      'appearance.toggleMode': 'Skipta ljós / dimmt',
      'profile.default': 'Skipta til standardprofil',
      'profile.switch.1': 'Skipta til profil 1',
      'profile.switch.2': 'Skipta til profil 2',
      'profile.switch.3': 'Skipta til profil 3',
      'profile.switch.4': 'Skipta til profil 4',
      'profile.switch.5': 'Skipta til profil 5',
      'profile.switch.6': 'Skipta til profil 6',
      'profile.switch.7': 'Skipta til profil 7',
      'profile.switch.8': 'Skipta til profil 8',
      'profile.switch.9': 'Skipta til profil 9',
      'composer.help': 'Snar hjálp',
      'composer.history': 'Skip popover / saga',
      'composer.cancel': 'Loysa popover · avbryta køra',
      'profile.switch.10': 'Skip til profíl 10',
      'profile.switch.11': 'Skip til profíl 11',
      'profile.switch.12': 'Skip til profíl 12',
      'profile.switch.13': 'Skip til profíl 13',
      'profile.switch.14': 'Skip til profíl 14',
      'profile.switch.15': 'Skip til profíl 15',
      'profile.switch.16': 'Skip til profíl 16',
      'profile.switch.17': 'Skip til profíl 17',
      'profile.switch.18': 'Skip til profíl 18',
      'profile.next': 'Næsta profíl',
      'profile.prev': 'Førri profíl',
      'profile.toggleAll': 'Skip á/av allir profílir',
      'profile.create': 'Stovna profíl',
      'composer.send': 'Send skilaboð',
      'composer.newline': 'Set inn nýggjar línu',
      'composer.steer': 'Stýra løgandi snúning',
      'composer.queue': 'Set skilaboð í kø',
      'composer.sendQueued': 'Send næstu skilaboð í kø',
      'composer.mention': 'Referera skjal, mappa, URL',
      'composer.slash': 'Slash-kommando palett',
      'session.prev': 'Fyrri seta',
      'session.slot.1': 'Skift til nýggja setu 1',
      'session.slot.2': 'Skift til nýggja setu 2',
      'session.slot.3': 'Skift til nýggja setu 3',
      'session.slot.4': 'Skift til nýggja setu 4',
      'session.slot.5': 'Skift til nýggja setu 5',
      'session.slot.6': 'Skift til nýggja setu 6',
      'session.slot.7': 'Skift til nýggja setu 7',
      'session.slot.8': 'Skift til nýggja setu 8',
      'session.slot.9': 'Skift til nýggja setu 9',
      'session.focusSearch': 'Leita í setum',
      'session.togglePin': 'Fest / løsfest núverandi setan',
      'workspace.newWorktree': 'Nýggjur vinnutær',
      'composer.focus': 'Sett fokus á tekstaskrivara',
      'composer.modelPicker': 'Opna modellveljar',
      'composer.voice': 'Byrja / stoppa samralóð',
      'view.toggleSidebar': 'Umskift samtalasíðu',
      'view.toggleRightSidebar': 'Umskift fílaleiðara',
      'view.toggleReview': 'Umskift yfirlitsglugga',
      'view.showFiles': 'Vís fílaleiðara'
    },
    title: 'Tastatøkur',
    search: 'Leita í tastatøkur…',
    rebind: 'Endurbind',
    reset: 'Endursetur til sjálvstilla',
    resetAll: 'Endurstilla øll',
    pressKey: 'Trýst á ein lykil…',
    subtitle: open => `Trýst á stuttur fyri at skifta hann · ${open} opnar hesi paneli aftur.`,
    conflictWith: label => `Eisini knýtt at “${label}”`
  },
  language: {
    label: 'Tungumál',
    description: 'Veldu tungumálið til stýringarviðmótsins.',
    saving: 'Geymi tungumál…',
    saveError: 'Tungumál uppfærslu mistókst',
    switchTo: 'Skip tungumál',
    searchPlaceholder: 'Leita eftir tungumálum…',
    noResults: 'Einki tungumál funnin'
  },
  settings: {
    closeSettings: 'Loysa stillingar',
    exportConfig: 'Eksportera stillingar',
    importConfig: 'Importera stillingar',
    resetToDefaults: 'Endurseta til sjálvvirkna',
    resetConfirm: 'Endurseta allar stillingar til OpenAmer sjálvvirkna?',
    exportFailed: 'Eksport mistókst',
    resetFailed: 'Endursetning mistókst',
    nav: {
      providers: 'Teylifir',
      providerAccounts: 'Reikningar',
      providerApiKeys: 'API-nøglar',
      providerCustomEndpoints: 'Serigendir endapunktir',
      gateway: 'Gátt',
      apiKeys: 'Amboð og lyklar',
      keybinds: 'Lyklaborðsstyttingar',
      keysTools: 'Amboð',
      keysSettings: 'Stillingar',
      archivedChats: 'Arkhiverðar samræði',
      about: 'Um',
      billing: 'Fakturering',
      notifications: 'Frætingar',
      plugins: 'Tíðendir',
      mcp: 'MCP',
      groups: {
        chat: 'Spjall & svar',
        connect: 'Atgongd & lyklar',
        behavior: 'Atferð',
        surface: 'Markamót',
        system: 'Skipan'
      },
      appearanceViews: {
        display: 'Skjáur',
        language: 'Mál',
        pet: 'Fylgismaður',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Høvuðsmódell',
        fallback: 'Varamódelar',
        auxiliary: 'Hjálparmódelar',
        subagents: 'Undiragentar',
        moa: 'Blanding av agentum'
      }
    },
    plugins: {
      empty: 'Einki desktop-plugins enn installerað.',
      kinds: {
        bundled: 'bundin',
        disk: 'á diski',
        runtime: 'tíðarvirkni'
      },
      title: 'Sniðartíðendir',
      blurb:
        'UI-útbøtingar eru lodnar inn í appina — innbygdar í buildinum, ella droppaðar í desktop-plugins-mappa (har á meðal tíðendir, sum OpenAmer skrivar). At gera eina tíðend óvirka tekur henni úr live og heldur fram við endurræstingar.',
      openFolder: 'Opna tíðendamappa',
      rescan: 'Skanna endur',
      reveal: 'Vís í skráastjóra',
      enable: 'Virkja',
      disable: 'Gera óvirkt',
      failed: 'Mishekkur',
      count: n => `${n} installerað`,
      manage: 'Stýra agent-pluginum'
    },
    notifications: {
      title: 'Tilkynningar',
      intro:
        'Innbyggdar desktop-tilkynningar, atskildar frá app-tilkynningar. Hetta er tænastur-álag — hvør tölva heldur sínum eigum stillingum.',
      enableAll: 'Virkja tilkynningar',
      enableAllDesc: 'Hovedskiftur. Sløttu av fyri at sløtta allar tilkynningar neðrá.',
      focusedHint: 'Fullgerð tilkynningar berast eingin ein, tá OpenAmer er í bakgrunni.',
      kinds: {
        approval: {
          label: 'Samtykkni tørv',
          description: 'Ein skipun bíður eftir at tú samtykkir ella hafnar.'
        },
        input: {
          label: 'Inngangur tørv',
          description: 'OpenAmer spurgði ein spurningar ella tørvar loyniorð ella heili.'
        },
        turnDone: {
          label: 'Svar klár',
          description: 'Ein vegin klárað, tá OpenAmer var í bakgrunni.'
        },
        turnError: {
          label: 'Vegin miseyd',
          description: 'Ein vegin lokaði við eini villa.'
        },
        backgroundDone: {
          label: 'Bakgrunnsverkandi klárað',
          description: 'Ein bakgrunns terminalskipun klárað.'
        },
        credits: {
          label: 'Kredit tilkynningar',
          description: 'Kreditágangur er haldið í hvørð ella endurheimt.'
        }
      },
      test: 'Send test notifikasjon',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasjonir virka.',
      testSent: 'Test send. Um eingin broytur, síggja OS notifikasjon tillatningar og Fokus/Do Not Disturb.',
      testUnsupported: 'Tað system støttar ikki native notifikasjonir.',
      completionSoundTitle: 'Fullføring lyti',
      completionSoundDesc: 'Spilar, tá ein agentur runde er fullførð. Vel ein forstilling og forhoyr her.',
      completionSoundPreview: 'Forhoyr'
    },
    config: {
      none: 'Einki',
      noneParen: '(ingen)',
      builtinOnly: 'Einna innbyggð',
      notSet: 'Einki',
      commaSeparated: 'komma-merkingar',
      loading: 'Hentar OpenAmer stillingar...',
      emptyTitle: 'Einki at stilla',
      emptyDesc: 'Hesi síðu hevur ikki justerbare stillingar.',
      failedLoad: 'Stillingar tóka ikki at henta',
      autosaveFailed: 'Auto-trygging tóka ikki at henta',
      imported: 'Stillingar innimportaðar',
      invalidJson: 'Ógildur stilling JSON',
      keepAwakeTitle: 'Halda tölvu vakna',
      keepAwakeDesc: 'Støðva at tölvan dør, so at naturnirðir heldur áfram. Skjárinn kann enn dýpa.'
    },
    credentials: {
      pasteKey: 'Líma lykil',
      optional: 'Valfrítt',
      enterValueFirst: 'Set inn ein gildi fyrst.',
      couldNotSave: 'Gat ikki at tryggja innskráning.',
      remove: 'Fjarlægja',
      getKey: 'Fá lykil',
      saving: 'Goymir',
      pasteLabelKey: label => `Lísta ${label} lykkel`
    },
    mcp: {
      reloadFailed: 'MCP endurloðning mislukkin',
      savedTitle: 'MCP-þjónn sparaður',
      newServer: 'Nýr tjónn',
      reload: 'Endurloð MCP',
      reloading: 'Endurloðning...',
      emptyTitle: 'Einki MCP-þjónnar',
      emptyDesc: 'Legg ein stdio- eller HTTP-þjónn til at geva MCP verk.',
      disabled: 'óvirk',
      editServer: 'Breyta tjónn',
      name: 'Nafn',
      serverJson: 'Tjónn JSON',
      remove: 'Fjarlæg',
      saveServer: 'Goym tjónn',
      test: 'Prúfa sambandi',
      testing: 'Prúva...',
      testFailed: 'Samband mislukkin',
      tabServers: 'Tjónnar',
      tabCatalog: 'Katalog',
      catalogLoading: 'Loysum MCP-katalog...',
      catalogLoadFailed: 'MCP-katalog mislukkin at loysa',
      invalidJson: 'Ógildur MCP-JSON',
      saveFailed: 'Goym miseydnaðist',
      removeFailed: 'Fjarlægja miseydnaðist',
      gatewayUnavailableTitle: 'Gateway ikki tilgongdilig',
      gatewayUnavailableMessage: 'Tengdu gateway aftur, før tú ladar MCP aftur.',
      reloadedTitle: 'MCP-verktyr endurloydnað',
      reloadedMessage: 'Nýggjar verktyr-skjema gildi á nýggjar royndir.',
      catalogEmpty: 'Einki katalog-innsløg tilgongdilig',
      catalogInstalled: 'Installerað',
      catalogEnabled: 'Virkta',
      catalogNeedsInstall: 'Bygging tørv',
      catalogInstall: 'Installera',
      catalogInstalling: 'Installera...',
      catalogEnvRequired: 'Fyll inn krevdu gildir før tú installar.',
      statusConnecting: 'Tengja...',
      statusNeedsAuth: 'Auðkenning tørv',
      statusError: 'Feil',
      statusOff: 'Av',
      allServers: 'Allir servery',
      authenticatedTitle: 'Auðkennaður',
      waitingForBrowser: 'Ventur eftir vafrara…',
      authenticate: 'Staðfesta',
      unsavedConnect: 'Ólagð — lagra mcp.json til at tengja.',
      noOutput: 'Einki úttak enn.',
      loading: 'Hleð MCP-servarum...',
      failedLoad: 'Kundi ikki hleða MCP-konfigurasjonini',
      nameRequiredTitle: 'Navn skal útfyldast',
      nameRequiredMessage: 'Gev hesum MCP-servara einum konfigurasjonsnøkli.',
      objectRequired: 'Servarakonfigurasjonen skal vera eitt JSON-objekt',
      savedMessage: name => `${name} tekur gildi eftir MCP-endurræsing.`,
      testOk: count => `Tengt — ${count} amboð${count === 1 ? '' : 's'} tøk`,
      enableServer: name => `Virkja ${name}`,
      disableServer: name => `Ovirkja ${name}`,
      serverEnabled: name => `${name} virkt — gildir fyri nýggjar setur.`,
      serverDisabled: name => `${name} sløkt — gildir fyri nýggjar setur.`,
      toggleFailed: name => `Misstukkist at skifta ${name}`,
      catalogInstallStarted: name => `Setur ${name} upp... gildir fyri nýjar sessiónir tá tað er liðugt.`,
      catalogInstallFailed: name => `Misstukkist at seta ${name} upp`,
      catalogEnvPrompt: name => `${name} krevur skilríki`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} virkt`,
      authenticatedMessage: (server, count) => `${server}: ${count} tól`,
      enableTool: tool => `Virkja ${tool}`,
      disableTool: tool => `Ovirkja ${tool}`
    },
    model: {
      model: 'Modell',
      applying: 'Teyrar...',
      defaultsLabel: 'Standardar',
      reasoning: 'Røynd',
      reasoningOff: 'Af',
      defaultsFailed: 'Gat ikki sparað standardar fyri modell',
      auxiliaryTitle: 'Yvirligar modeller',
      resetAllToMain: 'Endursettu alt til heildar',
      auxiliaryDesc:
        'Hjálparverk keyra sjálvvirkandi á heildar-modellina. Tildýð ein dedikerad modell til at yvirskrifa.',
      setToMain: 'Set til heildar',
      change: 'Breyta',
      autoUseMain: 'auto · brúka heildar-modell',
      providerDefault: '(urvalur sjálvvirkandi)',
      fallbackAdd: 'Legg til fallback',
      fallbackEmpty: 'Einki fallback-modeller — standard-modellin er brúkt nema hon fellur.',
      notInCatalog: 'er ikki í lista hjá hesi urvalur — royndir kunnu falla til backup.',
      tasks: {
        vision: {
          label: 'Sjón',
          hint: 'Mynd-analys'
        },
        web_extract: {
          label: 'Vefur-úttak',
          hint: 'Síðu-samantekt'
        },
        compression: {
          label: 'Kompresjon',
          hint: 'Samstøða samlagning'
        },
        skills_hub: {
          label: 'Færdigahópur',
          hint: 'Færdigaskur'
        },
        approval: {
          label: 'Afturkomment',
          hint: 'Snar sjálv-æftur'
        },
        mcp: {
          hint: 'MCP verktyr rútning',
          label: 'MCP'
        },
        title_generation: {
          label: 'Títulgerð',
          hint: 'Økuttítlar'
        },
        curator: {
          label: 'Kuratør',
          hint: 'Færdiganvøtnur greining'
        }
      },
      loading: 'Hleð inn modellstillingar…',
      appliesDesc: 'Gildir á nýggjar økurnar. Brúka modellvalið í samrøðarin fyri at skipta aktivt samrøð.',
      provider: 'Teyðari',
      moaDesc:
        'Set upp nevndar forstillanir sum vísast sum mótar undir Mixture of Agents-veitaranum. Aggregatorurin er virkandi mótið - tað koyrir hvørt stig í amboðslykkjuni og mestur partur av koyrikostnaðinum verður faktureraður veitaranum hansara.',
      staleAux: (count, names, provider) =>
        `${count} hjálparuppgáva${count === 1 ? '' : 's'} (${names}) koyrir framvegis á ${provider}, ikki títt høvuðsmót.`,
      otherProviders: 'aðrir veitarar',
      setDefault: 'Set sum standard',
      addPreset: 'Legg forstillan afturat',
      addReference: 'Legg referensumót afturat',
      aggregator: 'Aggregatorur'
    },
    sections: {
      appearance: 'Útseð',
      workspace: 'Arbeiðsrum',
      safety: 'Tryggð',
      memory: 'Minni & Samheng',
      voice: 'Tón',
      advanced: 'Avanzert',
      model: 'Mynstur',
      chat: 'Samtal'
    },
    searchPlaceholder: {
      about: 'Um OpenAmer Desktop',
      config: 'Leita í stillingum...',
      gateway: 'Gateway samanslutning...',
      keys: 'Leita eftir API-nøkulum...',
      mcp: 'Leita eftir MCP-tenarum...',
      sessions: 'Leita eftir arkhiverðum samtalalotum...'
    },
    appearance: {
      embedsTitle: 'Innryktar innbyggingar',
      embedsDesc:
        'Ríkar forsýnir hleðjast frá ytri síðum (YouTube, X, …). Spørg viser ein staðhal, før tú loyvir; Alltid hleðst sjálvvirk; Af heldur vanliga links.',
      embedsAsk: 'Spørg',
      embedsAlways: 'Alltid',
      embedsOff: 'Af',
      product: 'Vara',
      productDesc: 'Mannvirðilig verkstøðu við korta samantekt.',
      technical: 'Tæknilig',
      technicalDesc: 'Inkludera råverkargildi/resultat og lágstigs upplýsingar.',
      themeTitle: 'Tema',
      themeDesc: 'Buregarðspaletter einungis. Valin mód er viðmótið.',
      installTitle: 'Setta upp frá VS Code',
      installDesc:
        'Líma Marketplace-útreiðslur ID (t.d. dracula-theme.theme-dracula) til at umbreyta hans fargtema til einu buregarðspalett.',
      installButton: 'Setta upp',
      installing: 'Sett upp…',
      installError: 'Kundi ikki setta upp tað tema.',
      removeTheme: 'Fjarlægja tema',
      importedBadge: 'Innimporterað',
      pet: {
        title: 'Dýr',
        turnOnFailed: 'Kundi ikki slá petin á.',
        turnOffFailed: 'Kundi ikki slá petin av.',
        intro:
          'Tak ein hendingardygna petdex-varð, sum flýst yvir appin og svarar til tíð OpenAmer ger — rennir medan verkstoy vógu, gleðisk at sleppi, og sulur í villum.',
        restartHint:
          'Dýrini tríva ein skjótan endurstart — appið í gongu varð startað, áðrenn hesin feature varð lögd. Sítt OpenAmer og opnað tað aftur, síðan kom aftur her.',
        on: 'Tá',
        off: 'Frá',
        scaleTitle: 'Stærð',
        scaleDesc: 'Endra stærðina á fljogandi varðan. Verður økt allastað samstundis.',
        roamTitle: 'Rómsiga',
        roamDesc: 'Let dýrið vera ferðandi um gluggan á eigin hendi, tá ið er ónógv.',
        chooseTitle: 'Vel eitt dýr',
        chooseDesc: 'At velja eitt installerað (tíðar enn) og gerir tað virksamt.',
        searchPlaceholder: 'Leita eftir dýrum…',
        unreachable: 'Kundi ikki ná petdex-sýningina. Kanna sambindingina og opnað eyðina aftur.',
        installedTag: 'installerað',
        generatedTag: 'Útbúið',
        deleteBody: 'Hetta økki endaliga dýrið — tað kann ikki installerað aftur.',
        deleteConfirm: 'Sletta',
        renameTitle: 'Endra nafn á dýri',
        renamePlaceholder: 'Nevna dýrið',
        renameSave: 'Gem',
        noneAvailable: 'Eingin dýr eru í boði at tendra nú.',
        noMatch: query => `Ongin kælin passa við "${query}".`,
        countCapped: (cap, total) => `Vísir ${cap} av ${total} — skriva fyri at avgrensa`,
        count: n => `${n} gæludýr${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstallera ${name}`,
        delete: name => `Sletta ${name}`,
        deleteTitle: name => `Sletta ${name}?`,
        rename: name => `Heita ${name} øðrutrú`,
        exportPet: name => `Útflyt ${name}`,
        adoptFailed: slug => `Kundi ikki taka við ${slug}`,
        uninstallFailed: slug => `Kundi ikki deinstallera ${slug}`,
        renameFailed: slug => `Kundi ikki heita ${slug} øðrutrú`,
        exportFailed: slug => `Kundi ikki eksporta ${slug}`
      },
      title: 'Útsýni',
      intro:
        'Hetta eru skjástillingar einast á sniði. Stillingin stýrir birktu, meðan þemað stýrir accenti-litunum og útsýni samtalaflakanna.',
      colorMode: 'Litaform',
      colorModeDesc: 'Veldu fast form ella let OpenAmer fylgja systemstillingini þinni.',
      toolViewTitle: 'Kall av amboðum',
      toolViewDesc: 'Frammerandið skjulir óviðgerða verkstoydata; tekniska sýnir fullstæðiga inntak og úttak.',
      uiScaleTitle: 'UI-stærð',
      translucencyTitle: 'Gevsnið í glugga',
      translucencyDesc: 'Sjáð heimafrí gjøgnum allan gluggan. Bert macOS og Windows.',
      backdropTitle: 'Chatbakgrunnur',
      backdropDesc: 'Svørt mjóka mynd av støðuni bak fyri samrøðuna.',
      uiScaleDesc: (percent: number) =>
        `Skalar tekst og stýringum í øllum appinum. Cmd/Ctrl við +, - og 0 virkar eisini. Núverandi: ${percent}%.`,
      embedsReset: (count: number) => `Nulstilling ${count} loyvt ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Savdað fyri ${profile} profilin — hvør profil heldur sín eigið tema.`,
      installPlaceholder: 'útgevari.viðbót',
      installed: name => `Installerað “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neongrønt á svørtum — matrix-terminalur',
        ember: 'Heitt karmosin og bronsa — smiðjustemning',
        midnight: 'Djúpt bláviolet við køldum áherslum',
        mono: 'Rein grátónar — minimalt og fokuserað',
        openamer: 'Glasneutralar við OpenAmer bláum áherslum',
        'openamer-2026': 'Neutralir gráir, nær-svørt tøk, pillusamsetari — 2026 standardurin',
        slate: 'Kølin skiferblá — fokuserað mennaratema',
        'openamer-2027': 'Lagður pæpírv, ósvart, ein blá signal — 2027 standardurin'
      },
      themeSearchPlaceholder: 'Leita í temum tínum ella á VS Code Marketplace…',
      themeMarketplaceTag: 'Frá VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Útgáva ikki tilgjøng',
      updates: 'Uppdateringar',
      checkNow: 'Skoðað núna',
      checking: 'Skoðað…',
      seeWhatsNew: 'Sjá nýtt',
      updateNow: 'Uppdatera núna',
      releaseNotes: 'Framsendingar',
      onLatest: 'Tú ert á síðasti útgávi.',
      installing: 'Ein uppdatering er í gangi við installering.',
      cantUpdate: 'Hesi útgáva kann ikki uppdatera seg sjálv frá innan appi.',
      cantReach: 'Vit kunnu ikki ná til uppdateringarservarar.',
      tapCheck: 'Trykka á "Skoðað núna" fyri at leita eftir uppdateringum.',
      justNowSuffix: '· núna',
      automaticUpdates: 'Sjálvvirkandi uppdateringar',
      automaticUpdatesDesc:
        'OpenAmer letur eftir uppdateringar sjálvvirkandi í bakgrunni og lítur til at vita, hvenær ein er fúna.',
      never: 'aldrei',
      justNow: 'núna',
      heading: 'OpenAmer Skriviborð',
      version: value => `Versjón ${value}`,
      updateReady: count => `Ein nýggj dagføring er klár (${count} broyting${count === 1 ? '' : 's'} við).`,
      lastChecked: age => `Síðast kanið ${age}`,
      branchCommit: (branch, commit) => `Grein ${branch} · Commit ${commit}`,
      minAgo: count => `fyri ${count} min síðani`,
      hoursAgo: count => `fyri ${count} tímar síðani`,
      daysAgo: count => `fyri ${count} dagar síðani`
    },
    envActions: {
      credentialActions: 'Kennitala-aksjónir',
      manageInKeys: 'Stjórna API-nøglar',
      docs: 'Dok',
      hideValue: 'Goli gildið',
      revealValue: 'Sýna gildið',
      replace: 'Skipta út',
      clear: 'Tøm',
      actionsFor: label => `Handlingar fyri ${label}`,
      set: 'Setja'
    },
    gateway: {
      loading: 'Hentar gateway-innstillingar...',
      unavailableTitle: 'Gateway-innstillingar ikki tilgjengeleg',
      unavailableDesc: 'Desktop IPC-broin eksponera ikki gateway-innstillingar.',
      title: 'Gateway-tilkopling',
      envOverride: 'Umhverfis-tilbøkur',
      intro:
        'OpenAmer Desktop byrjar sjálvvirk lokál gateway. Brúka fjar-gateway, tá tú vil at appin stýra ein núverandi OpenAmer backend á ein annan maskini ella á bak við ein tryggur proxy. Vel eitt profil neðans at gefa tað sín egna fjar-host.',
      appliesTo: 'Gildir fyri',
      allProfiles: 'Allir profilar',
      defaultConnection: 'Sjálvvirk tilkopling fyri kvart profil, sum ikki hevur ein egna tilbøkur.',
      envOverrideTitle: 'Umhverfisvariablar stýra hesi desktop-sesjón.',
      envOverrideDesc:
        'Tømma OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN at brúka innstillingarnar neðans.',
      diagnosticsDesc: 'Sýna desktop.log í skráarstjóranum — gagnleg við gateway‑feil',
      openLogs: 'Opna loggar',
      incompleteTitle: 'Fjarlæg gateway ófullkomin',
      incompleteSignIn: 'Skrá fjarlæg URL og innskráning før skipting til fjarlæg',
      incompleteToken: 'Skrá fjarlæg URL og økt token før skipting til fjarlæg',
      incompleteSignInTest: 'Skrá fjarlæg URL og innskráning før test',
      incompleteTokenTest: 'Skrá fjarlæg URL og økt token før test',
      enterUrlFirst: 'Skrá fjarlæg URL fyrst',
      restartingTitle: 'Gateway‑samband endurstartar',
      savedTitle: 'Gateway‑stillingar sparaðar',
      restartingMessage: 'OpenAmer Desktop vil endurtaka sambandi við sparaðar stillingar — skallet heldur segur opinn',
      savedMessage: 'Sparaður til næstu endurstart',
      reachableTitle: 'Fjarlæg gateway tilgjengeg',
      signedOutTitle: 'Útskráður',
      signedOutMessage: 'Rensað fjarlæg gateway økt',
      failedLoad: 'Gateway‑stillingar tóka ikki at hlaða',
      signInFailed: 'Innskráning tóka ikki',
      signOutFailed: 'Útskráning tóka ikki',
      testFailed: 'Fjarlæg gateway test tóka ikki',
      applyFailed: 'Kundi ikki setta gateway‑stillingar',
      cloudSignIn: 'Log inn á OpenAmer Cloud',
      cloudSignedIn: 'Innskrivaður á OpenAmer Cloud',
      cloudNeedsSignIn: 'Log inn á OpenAmer Cloud til at finna agentarnar á kontanum.',
      cloudSignedInDesc: 'Þú ert innskrivaður. Vel eina agent niðanfyri; sessionin endurvak sjálvvirkandi.',
      cloudAgentsTitle: 'Tínar agentar',
      cloudOrgPickerTitle: 'Vel eitt felag',
      cloudOrgSelect: 'Velja',
      cloudOrgChange: 'Skift felag',
      cloudLoadingAgents: 'Hleð einhøggunum dine…',
      cloudNoAgents: {
        before: 'Ongin agentar funn á hesum konta. Skap eina í',
        linkText: 'OpenAmer-portalin',
        after: ', og endurvak ein.'
      },
      cloudRefresh: 'Endurvaka',
      cloudConnect: 'Knýta',
      cloudConnecting: 'Knýtting…',
      cloudDiscoverFailed: 'Kundi ikki hlaða inn OpenAmer Cloud-agentarnar tínar',
      cloudConnectFailed: 'Kundi ikki knýta til hesi agent',
      cloudSignInFailed: 'Innskrivning til OpenAmer Cloud mishekk',
      cloudSignedOutTitle: 'Útskrivaður úr OpenAmer Cloud',
      cloudSignedOutMessage: 'OpenAmer Cloud-sessionin er tømd.',
      cloudConnectedTitle: 'Knýttur',
      cloudConnectedPill: 'Knýttur',
      cloudAgentProvisioning: 'Útsetjing…',
      remoteUrlTitle: 'Fjarlægt URL',
      remoteUrlDesc: 'Grunn-URL fyri bakendan á fjarlæta stýriborði. Prefiks av vegum eru stuð, til dømis /openamer.',
      probing: 'Kontrollar hvussu hetta gatewayen autentiserar…',
      probeError:
        'Kundi ikki ná hetta gatewayen enn. Kannað URL-ið — autentiseringsmátreurin kemur fram, tá hon svarar.',
      signedIn: 'Innskrivaður',
      signIn: 'Log inn',
      signOut: 'Log út',
      authTitle: 'Autentisering',
      authSignedInPassword:
        'Hetta gatewayen brúkar notandanafn og lyklið. Þú ert innskrivaður; sessionin endurvak sjálvvirkandi.',
      authSignedInOauth: 'Hetta gatewayen brúkar OAuth. Þú ert innskrivaður; sessionin endurvak sjálvvirkandi.',
      authNeedsPassword:
        'Hetta gatewayen brúkar notandanafn og lyklið. Log inn til at hevja leyfi fyri hetta skrivstovaforrit.',
      tokenDesc:
        'Session-tokenurin, ið brúkast til REST- og WebSocket-aðgong, á stýriborðinu. Lat tey vera 空 fyri at halda tannoyvðna tokeninum.',
      savedToken: 'sýslt',
      pasteSessionToken: 'Set session token inn',
      testRemote: 'Testa fjarlægt',
      saveForRestart: 'Sýsla til næstu endurvaking',
      modeTitle: 'Tengingarhamur',
      localTitle: 'Lokalis gátt',
      localDesc: 'Start ein privatan OpenAmer bakenda á localhost. Hetta er sjálvgeving og virkar uttan net.',
      inheritTitle: 'Brúka gvrunar gátt',
      inheritDesc: 'Fær eyðina henda profilen bort og brúka gvrunar tengingina.',
      remoteTitle: 'Fjarlæg gátt',
      remoteDesc: 'Tengja henda desktop-shellin við ein fjarlægan OpenAmer bakenda.',
      remoteAuthHint: 'Hýsaðar gáttir brúka OAuth ella bruktarnavn og lykill; sjálv hýsta kunna brúka session-token.',
      cloudDesc:
        'Logja inn ein skapti á OpenAmer Cloud og veldu millum agentanna á konta tínum — eingin URL atlimpa inn.',
      tokenTitle: 'Sessionarbeiðið',
      saveAndReconnect: 'Halda og tengja aftur',
      diagnostics: 'Diagnostikk',
      saveFailed: 'Kunde ikki halda gátestillingarnar',
      sshTitle: 'Tengja við SSH',
      sshDesc:
        'OpenAmer verður startað á fjarlæga høvið yvir SSH og tunnelert til hesin app — tú hevur ikki atð byrja nakað ella setja sjálv út fyri tær. Krevst virkin SSH-ognanoyting við lykli á høvið.',
      sshTrustHint: 'Fyrsta høvarlykillin, ið er vístur, er festur; seinni broytingar føroya ikki.',
      sshHostTitle: 'Høvur',
      sshHostDesc: 'user@host, ella eitt Høv-alias frá ~/.ssh/config.',
      sshHostPick: 'Vel eitt høv…',
      sshHostPickTitle: 'Høvur',
      sshHostPickDesc: 'Eitt Høv-alias frá ~/.ssh/config, ella Eðalkvøldið til at skriva eitt.',
      sshHostCustom: 'Eðalkvøldið (skriva sjálv)…',
      sshUserTitle: 'Brúkari',
      sshUserDesc: 'Tómur = ~/.ssh/config ella núverandi brúkarin hjá tær.',
      sshUserPlaceholder: 'frá ~/.ssh/config',
      sshPortTitle: 'Portur',
      sshPortDesc: 'Tómur = 22 ella portin í ~/.ssh/config.',
      sshKeyTitle: 'Auðkennisfil',
      sshKeyDesc: 'Leið til privatum lykli. Tómur = ssh-agent ella ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-leið (valfrí)',
      sshOpenAmerPathDesc: 'Full leið til openamer tvípart á fjarlægum. Tómur = sjálvvit.',
      sshOpenAmerPathPlaceholder: 'sjálvvit',
      sshConnect: 'Tengja',
      sshButtonsHint: 'Halda verður nýtt á næsta starti. Tengja tengir aftur nú.',
      sshIncompleteHost: 'Skriv eitt SSH-høv áðrenn tú tengir.',
      sshErrUnreachable: 'Kunde ikki náka høvið yvir SSH. Kontrollér høvið, portin og netverkið.',
      sshErrAuth:
        'SSH-authentisering mislingdi. Slepptu lyklinum í ssh-agent (ssh-add) ella sett eitt IdentityFile í ~/.ssh/config — OpenAmer keyrir ssh uttan samrøðu.',
      sshErrHostKey:
        'Høvarlykillin hevur BROYTT síðani tú last tengjast. Víst, at hetta er økkt, og køyr síðan ssh-keygen -R <host> og tengja aftur.',
      sshErrNotInstalled:
        'OpenAmer er ikki installað á fjarlæga høvið. Installera tað har (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ella sett OpenAmer-leiðina.',
      sshErrPlatform:
        'Ónýtsam fjarlægtan pallur. SSH-háttur hjá OpenAmer Desktop stoyttar Linux, macOS og Windows høv á fjarlægum.',
      sshErrTimeout: 'SSH-tengingin tíðar út. Høvið kann vera utilnáknigt ella sova.',
      sshErrUpdateRequired: 'Uppdatér OpenAmer á fjarlæga høvið áðrenn tú tengir við Desktop SSH.',
      sshErrUnknown: 'SSH-tengingin mislingdi.',
      profileConnection: profile =>
        `Tenging brúkt bara tá “${profile}” er virkaðu profilið. Vel “Brúka default gateway” fyri at fjarna ovurskrivningini.`,
      cloudTitle: 'OpenAmer Skýggj',
      cloudSignInTitle: 'OpenAmer Skýggj',
      cloudOrgRole: role => `Rolla: ${role}`,
      cloudConnectedTo: name => `Tingið við ${name}.`,
      cloudStatusLabel: status => `Støða: ${status}`,
      signInWith: provider => `Logga inn við ${provider}`,
      authNeedsOauth: provider =>
        `Henda gateway-ið brúkar OAuth. Logga inn við ${provider} fyri at loyva hesum desktop appi.`,
      existingToken: value => `Tókni ${value}`,
      connectedTo: (baseUrl, version) => `Tingið við ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshTestConnection: 'Próva SSH',
      sshReachable: (host, platform) => `Náttruð: ${host} (${platform}) — OpenAmer funneð`
    },
    toolsets: {
      webCapabilityUnset: 'ikkje sett',
      webUseForSearch: 'Brúka til leit',
      webUseForExtract: 'Brúka til útreikning',
      webUsedForSearch: 'Leit backend',
      webUsedForExtract: 'Útreikning backend',
      loadingModels: 'Hleð inn modelkatalog...',
      modelInUse: 'Í notandi',
      modelDefault: 'Standard',
      modelInactiveHint: 'Veljið hendan backend fyrst til at skipta um model.',
      modelSelectedTitle: 'Model valdur',
      terminalBackend: {
        sectionTitle: 'Utførsla backend',
        loading: 'Sjekk utførsla backend…',
        failedLoad: 'Kundi ikki hlaða terminal backend.',
        ready: 'Klar',
        needsSetup: 'Trengur uppsetning',
        unavailable: 'Ótilgjøgt',
        inUse: 'Í notandi',
        selectedTitle: 'Backend valdur',
        needsSetupHint: 'Tú kanst velja hendan backend nú — skipanir verða mislukkað til uppsetning er fullførd.',
        selectedMessage: backend => `Terminal-kommandoir koyra nú via ${backend}. Gildir fyri nýjar sessiónir.`,
        failedSelect: backend => `Misstukkist at velja ${backend}`
      },
      loadingConfig: 'Hleði konfigurering',
      savedTitle: 'Innrittingin er goymd',
      removedTitle: 'Innrittingin er fjarlægd',
      set: 'Sett',
      notSet: 'Ikki sett',
      selectedTitle: 'Veitari valdur',
      failedLoad: 'Kundi ikki hlaða verktyaskipan',
      noProviderOptions:
        'Þetta verktysett hefur engar veitara — koyr tað á, so virkar tað við núverandi uppsetningina tær.',
      noProviders: 'Engir veitarar eru tær nú fyri hetta verktysettið.',
      ready: 'Til reiðu',
      needsSignIn: 'Krev skráning',
      needsSetup: 'Krev uppsetning',
      openamerIncluded: 'Inkludert í OpenAmer-haldsfylgjingu — skrá inn í OpenAmer Portal til at virka.',
      openamerAuthNeededTitle: 'Skrá inn í OpenAmer Portal',
      openamerAuthSignIn: 'Skrá inn',
      openamerAuthDoneTitle: 'OpenAmer Portal er tengt',
      openamerAuthDoneMessage: 'Bakendar tínar haldsfylgjingar eru nú virkir.',
      openamerAuthFailed: 'Skráningin í OpenAmer Portal varð ikki fullførd',
      noApiKeyRequired: 'API-nøkkel er ikki nødvendig.',
      postSetupInstalledHint: 'Installert. Koyr bara uppsetning aftur, um eingin ting er brotið.',
      postSetupRun: 'Koyr uppsetning',
      postSetupRerun: 'Koyr uppsetning aftur',
      postSetupInstalled: 'Installert',
      postSetupRunning: 'Installerar…',
      postSetupStarting: 'Byrjar…',
      postSetupCompleteTitle: 'Uppsetningin er fullførd',
      postSetupErrorTitle: 'Uppsetningin endaði við villum',
      savedMessage: key => `${key} dagført.`,
      removedMessage: key => `${key} fjernað.`,
      failedSave: key => `Misstukkist at geyma ${key}`,
      failedRemove: key => `Misstukkist at fjarliga ${key}`,
      failedReveal: key => `Misstukkist at vísa ${key}`,
      removeConfirm: key => `Fjarliga ${key} úr .env?`,
      selectedMessage: provider => `${provider} er nú virkið.`,
      failedSelect: provider => `Misstukkist at velja ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} er goymt, men verður ikki virkjað fyrr enn tú ritar inn á OpenAmer-portalin.`,
      postSetupHint: step =>
        `Henda backendin krevur eint einasta uppseting (${step}). Køyrir á hesum tólvinum — kann taka nøkur minuttir.`,
      postSetupCompleteMessage: step => `${step} lagt inn.`,
      postSetupErrorMessage: step => `Kanna ${step} loggin.`,
      postSetupFailed: step => `Misstukkist at køyra ${step} uppseting`,
      webSearchActive: backend => `Leita: ${backend}`,
      webExtractActive: backend => `Utdráttur: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} viðger nú vev ${capability}.`,
      failedSelectCapability: provider => `Misstukkist at seta ${provider}`,
      modelSectionTitle: 'Modell',
      modelCount: count => `${count} modell${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} er galdandi fyri nýggjar setur.`,
      failedSelectModel: model => `Misstukkist at velja ${model}`
    },
    providers: {
      connectAccount: 'Tengja ein konta',
      haveApiKey: 'Hevur tú eitt API-nøkli í staðin?',
      intro:
        'Logg inn við eini áskript — tú hevur ikki nakað API-nøkli at kopiera. OpenAmer keyrir innlogginan í brúkaranum fyri teig, beint í appini.',
      connected: 'Týnt',
      collapse: 'Fekkja saman',
      connectAnother: 'Týn annan veitara',
      otherProviders: 'Aðrir veitarar',
      disconnect: 'Frá',
      disconnectInTerminal: 'Frá (keyrir fjarlæggingarstøðið í terminalinum)',
      removedTitle: 'Kontið er fjarlagt',
      noProviderKeys: 'Hjá eingini veitara eru API-nøkli tiltæk.',
      searchKeys: 'Leita eftir veitarum…',
      noKeysMatch: 'Ongir veitarar passa til tína leiting.',
      localEndpoint: {
        title: 'Staðbundin / serstakur endapunktur',
        description: 'Rett OpenAmer á einhver OpenAI-kompatibel endapunkt (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Hleð veitarum...',
      removeConfirm: provider => `Fjarliga ${provider}?`,
      removeExternalGeneric: provider => `${provider} verður stýrt av sínum egnu CLI — strika tað har.`,
      removeKeyManaged: provider => `${provider} verður sett upp við einum API-lykli. Strika tað úr API-lyklum.`,
      removeTerminalConfirm: (provider, command) =>
        `Kopla ${provider} frá? Hetta køyrir "${command}" í terminalinum fyri at hreinsa upplýsingarnar.`,
      removeTerminalRunning: provider => `Køyrir ${provider} disconnect í terminalinum…`,
      removedMessage: provider => `${provider} var strikað.`,
      failedRemove: provider => `Kundi ikki fjarliga ${provider}`
    },
    modeOptions: {
      light: {
        label: 'Ljós',
        description: 'Björt skjáflöt'
      },
      dark: {
        label: 'Myrkur',
        description: 'Vinnustaður við lítið gler'
      },
      system: {
        description: 'Fylgja útsýni OS',
        label: 'Skipan'
      }
    },
    sessions: {
      clear: 'Streym',
      notSet: 'Ikki sett',
      failedLoad: 'Kundi ikki hlaða øktum sessjónum',
      unarchiveFailed: 'Útarkivering mislukkaði',
      deleteFailed: 'Sletting mislukkaði',
      updateDirFailed: 'Kundi ikki uppdatera standardmappu',
      clearDirFailed: 'Kundi ikki tøma standardmappu',
      loading: 'Hleð arkiveruðum sessjonum…',
      archivedTitle: 'Arkiveruðar sessjonir',
      emptyArchivedTitle: 'Eingis arkiverað',
      emptyArchivedDesc: 'Arkivera eitt samtal for at fyla tað her.',
      unarchive: 'Tak úr arkivi',
      deletePermanently: 'Sletta endakomst',
      restored: 'Endurvendt',
      autoArchiveTitle: 'Sjálvarkivera eldri samtøl',
      autoArchiveDesc:
        'Arkivera automatisk samtøl, tú hevur ikki rørt í eina tíð. Festi samtøl eru aldri arkiverað, og eingin verður slettað — arkiverð samtøl flytast bara her.',
      autoArchiveDaysLabel: 'Arkivera eftir',
      autoArchiveDaysUnit: 'dagar av óvirksemi',
      autoArchiveFailed: 'Kundi ikki uppdatera sjálvarkiveringina',
      defaultDirTitle: 'Forvalta verkefnimappa',
      defaultDirDesc:
        'Nýggjar sessjonir byrja í hesari mappu nema tú velur eina aðra. Lat tað stóð upprættat at brúka heima mappina þitt.',
      change: 'Broyt',
      choose: 'Vel',
      archivedIntro:
        'Arkiveraðir chattar eru faldir frá sidebarinum, men varðveita allar boðini. Ctrl/⌘-klikka á chat í sidebarinum fyri at arkivera hann.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Sletta "${title}" varla? Hetta kann ikki afturgerast.`,
      defaultDirUpdated:
        'Default projekt-vipan er uppdaterað — starta nýggjan chat (Ctrl/⌘+N) fyri at tað havi verknad',
      defaultsTo: label => `Default er ${label}.`
    },
    keys: {
      loading: 'Hleð upp API-lyklum og innrittingum...',
      failedLoad: 'API-lyklar kunde ikki hleðast upp',
      empty: 'Eingin er sett upp í hesini flokki enn.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Serstakir endapunktar',
      delete: 'Strika endapunkt',
      emptyTitle: 'Ongir serstakir endapunktar',
      emptyDesc: 'Legg ein OpenAI-samsvarandi endapunkt afturat niðanfyri.',
      providerId: 'Veitar-ID',
      endpointUrl: 'Endapunkt-URL',
      defaultModel: 'Sjálvsettur módell',
      apiKey: 'API-lykil',
      useForNewChats: 'Brúka til nýggj spjall',
      discover: 'Uppdag modellar',
      newEndpoint: 'Nýtt endapunkt'
    },
    computerUse: {
      checking: 'Kontrollar status for Computer Use…',
      installHint: 'Installera cua-driver backend her fyri at stýra hesa maskinu.',
      screenRecording: 'Skjáupptaka',
      driverHealth: 'Driverheilsa',
      ready: 'Computer Use er til. Bid agenten um at skápa eit app og klikka um.'
    },
    uninstall: {
      dangerZone: 'Vandaføroki',
      confirm: 'Vidd uninstallering',
      action: 'Uninstallera OpenAmer',
      guiTitle: 'Uninstallera bert Chat GUI',
      guiDesc: 'Remove hetta skjáborðsappið. OpenAmer-agenten, tínar stillingar og samrøður verða allir verðandi.',
      guiConsequence: 'skjáborðs-Chat GUI (hetta appið og dáta hans)',
      liteTitle: 'Uninstallera GUI + agent, halda dáta mína',
      liteDesc:
        'Remove appið og OpenAmer-agenten, men halda stillingar, samrøður og hemiligheitir til einari seinni reinstallering.',
      liteConsequence: 'Chat GUI og OpenAmer-agentin (stillingar, samrøður og hemiligheitir verða haldinar)',
      fullTitle: 'Uninstallera alt',
      fullDesc: 'Remove appið, agentin og øll brúkaradáta - stillingar, samrøður, álagðar jobs, hemiligheitir, loglar.',
      fullConsequence: 'ALT - Chat GUI, OpenAmer-agentin og allar tínar stillingar, samrøður, hemiligheitir og loglar'
    },
    billingUi: {
      threshold: 'Þroskmark',
      thresholdAria: 'Þroskmark fyri sjálvfylling',
      reloadTo: 'Endurvika til',
      reloadToAria: 'Upphædd at endurvika til fyri sjálvfylling',
      turnOffQuestion: 'Slíta sjálvfylling frá?',
      turnOff: 'Slíta frá',
      disable: 'Gera óvirkt',
      openVerification: 'Opna staðfestingarsíðu',
      dismiss: 'Loka',
      waiting: 'Bíður eftir staðfestingarleinkju…',
      verifyToContinue: 'Staðfest fyri at halda fram',
      openPortal: 'Opna portalin',
      currentPlan: 'Núverandi ætlan',
      scheduled: 'Tíðarsett',
      downgrade: 'Lækka',
      backToBilling: 'Aftur til gjaldingar',
      plans: 'Ætlanir',
      noPlans: 'Ongar ætlanir eru tøkar at skifta til nú.',
      tryAgain: 'Royn aftur'
    },
    memoryProvider: {
      loadFailed: error => `Stillingar fyri minnisveitara kundu ikki lesast: ${error}`,
      retry: 'Royn aftur',
      loading: 'Lesur stillingar fyri minnisveitara...',
      settingsTitle: label => `${label} stillingar`,
      pillSet: label => `${label} sett`,
      pillUnset: label => `${label} ikki sett`,
      fullConfig: 'Full uppseting…'
    }
  },
  skills: {
    hub: {
      close: 'Lukk',
      files: 'Fílur',
      noReadme: 'Tað hesi skillur hevur ikki SKILL.md forsýn.',
      trust: {
        builtin: 'innbyggd',
        trusted: 'tryggur',
        community: 'samfelag'
      },
      verdictSafe: 'Tryggur',
      verdictCaution: 'Varúð',
      verdictDangerous: 'Ótryggur',
      policyAllow: 'Installera loyvt',
      policyAsk: 'Endurskoða før installera',
      policyBlock: 'Installera blokkerað av reglu',
      noFindings: 'Einki tryggðarsøganir.',
      updateStarted: 'Uppdaterar installerað skillur...',
      actionFailed: 'Skill-aksjón mislukkin',
      actionLog: 'Aksjónarslogg',
      loadFailed: 'Skill-hub mislukkin at hlaða',
      previewFailed: 'Skill-forsýn mislukkin',
      scanFailed: 'Tryggðarskanna mislukkin',
      searchFailed: 'Hub-søgan mislukkin',
      searchPlaceholder: 'Leita í skill-hubbinum',
      search: 'Leita',
      searching: 'Leitar...',
      connectingHubs: 'Koplar til skill-hubbar...',
      connectedHubs: 'Tektir hubbar:',
      featured: 'Utvaldar skills',
      landingHint:
        'Leita í hubbinum fyri at síggja installerbar skills frá offisielum indexi, GitHub og community-keldum.',
      noResults: ' Eingin samsvarandi førleikar fundnir í hubbinum.',
      resultCount: (count, ms) => `${count} úrslit${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tíðin rann út: ${sources}`,
      installed: 'Uppsett',
      install: 'Installer',
      installing: 'Setur upp...',
      uninstall: 'Fjarlg',
      uninstalling: 'Fjarlar...',
      updateAll: 'Uppdatering uppsett',
      updating: 'Uppdaterar...',
      preview: 'Forskoða',
      scan: 'Skanna',
      scanning: 'Skannar...',
      findings: count => `${count} fundur${count === 1 ? '' : 's'}`,
      installStarted: name => `Setur ${name} upp...`,
      uninstallStarted: name => `Fjarlar ${name}...`
    },
    tabSkills: 'Færni',
    tabToolsets: 'Tól',
    tabHub: 'Blaða Hub',
    all: 'Allt',
    searchSkills: 'Leita eftir færni...',
    searchToolsets: 'Leita eftir tól...',
    refresh: 'Friskja færni',
    refreshing: 'Friskjar færni',
    loading: 'Hentir evni...',
    noSkillsTitle: 'Einki færni fundin',
    noSkillsDesc: 'Prøv ein breiðari leit ella annar kategori',
    noToolsetsTitle: 'Einki tólsett fundin',
    noToolsetsDesc: 'Prøv ein breiðari leitspørð',
    noDescription: 'Einki lýsing',
    configured: 'Stillað',
    needsKeys: 'Trengur lyklar',
    visionModelHint: 'Vision brúkar yvirlitarmálstøðu — mynd-evnið er valt hingað, ikki per-tilvísandi her.',
    visionModelLink: 'Vel vision-módel í Stillingar → Módel',
    skillsLoadFailed: 'Færni tóka ikki at henta',
    toolsetsRefreshFailed: 'Verktøysett tóka ikki at uppfrísa',
    skillEnabled: 'Færdigur virka',
    skillDisabled: 'Færdigur óvirka',
    toolsetEnabled: 'Verktøysett virka',
    toolsetDisabled: 'Verktøysett óvirka',
    sortMostUsed: 'Mest brúkt',
    sortMostUsedDesc: '↓ Mest brúkt',
    sortLeastUsedAsc: '↑ Minst brúkt',
    enableAll: 'Virka alt',
    disableAll: 'Óvirka alt',
    disableUnused: 'Óvirka óbrúkt',
    bulkNoChange: 'Ekkert at broyta.',
    provenance: {
      agent: 'Lært',
      bundled: 'Innbyggt',
      hub: 'Miðstøð'
    },
    changesApplyNewSessions: 'Breytingar gerast gjøgnum nýggjar økningar.',
    skillUpdated: 'Færdigur uppdateraður',
    edit: 'Breyta',
    archive: 'Arkiv',
    skillArchivedTitle: 'Færdighetin er økt',
    skillArchivedMessage: 'Kann endurvast við `openamer curator restore`.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} amboðssett virkin`,
    configureToolset: label => `Stilla ${label} upp`,
    toggleToolset: label => `Skifta ${label} tólset`,
    appliesToNewSessions: name => `${name} er galdandi fyri nýggjar setur.`,
    failedToUpdate: name => `Misstukkist at uppdatera ${name}`,
    sortAlpha: 'A–Ø',
    bulkUpdated: count => `Dagført ${count} ${count === 1 ? 'item' : 'items'} fyri nýggjar setur.`,
    usageCount: count => `nýtt ${count}×`,
    emptyNoneFound: noun => `Ongin ${noun} funnin`,
    emptyNothingMatches: query => `Einki samsvarar “${query}”.`,
    emptyNoneAvailable: noun => `Ongin ${noun} tøkt enn.`,
    tabPlugins: 'Ískoyti',
    searchPlugins: 'Leita eftir pluginum...',
    pluginsCount: n => `${n} ískoyti`,
    pluginsEmptyTitle: 'Ongin plugin funnin',
    pluginsEmptyDesc:
      'Set eitt upp frá einum Git-repository ovani — agent-plugin verða ikki virk til tey verða virkjað',
    pluginsNoMatch: 'Ongin plugin samsvara hesum leitini',
    pluginsLoadFailed: 'Kundi ikki lada plugins',
    pluginsInstall: 'Set inn',
    pluginsInstallOk: name => `Plugin "${name}" er sett upp`,
    pluginsInstallFailed: 'Uppseting misstukkist',
    pluginsInstallPlaceholder: 'eigari/repo ella https://github.com/eigari/repo',
    pluginsRescan: 'Leita aftur',
    pluginsRescanFailed: 'Leiting aftur misstukkist',
    pluginsStatusDisabled: 'ovirkt',
    pluginsStatusEnabled: 'virkt',
    pluginsSearchFailed: 'GitHub-leiting misstukkist',
    pluginsDiscoverAction: query => `Leita á GitHub eftir "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} goymslur merktar openamer-plugin fyri "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Einki á GitHub fyri "${query}" — leitin finnur bert repositorys við openamer-plugin topic, og óviðskilnað GitHub-leiting er takmarkað. Set eitt nákvæmt eigari/repo upp ovani í staðin.`,
    pluginsStatusInactive: 'óvirkt',
    pluginsToggleFailed: 'Kundi ikki skifta plugin-status'
  },
  starmap: {
    title: 'Minnisgraf',
    close: 'Lukk minnisgraf',
    refresh: 'Frisk',
    memory: 'Minnis',
    filterAll: 'Allt',
    filterUsed: 'Notað',
    filterLearned: 'Lærð',
    viewGraph: 'Graf',
    loadFailed: 'Kundi ikki lasta minnisgraf',
    loading: 'Lastar…',
    emptyTitle: 'Einki lærð enn',
    emptyDesc: 'Sá OpenAmer byggir ferdir og minnis fyri yvirvini, síð koma hesa.',
    share: 'Deil kort',
    shareHint:
      'Kopier kóðann fyri at deila hetta kort, ella lim inn ein til at lasta. Hetta inniheldur bert layout, ikki yvirvini ella ferdir.',
    shareTitle: 'Importera / eksportera kort',
    sharePlaceholder: 'Lim inn kortkód…',
    copy: 'Kopier kortkód',
    copied: 'Kopiert!',
    importMap: 'Importera eitt kort',
    importBtn: 'Lasta',
    importEmpty: 'Líma kortkóða til at hlaða.',
    importedBadge: 'innhlaðað kort',
    resetToMine: 'Til baka til mína kort',
    subtitle: (nodes, clusters) => `${nodes} færni í ${clusters} flokkum`,
    importSuccess: nodes => `Kort lagt inn við ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Loysa áli',
    title: 'Kalla trjá',
    subtitle: 'Lív subagent-virkni fyri núverandi vends.',
    emptyTitle: 'Einki lív subagentar',
    emptyDesc: 'Tá ein vends delegear arbeið, barnagæti streymar framvindu sína her.',
    running: 'Kørandi',
    failed: 'Mistrykt',
    done: 'Fædd',
    streaming: 'Streymandi',
    files: 'Fílur',
    ageNow: 'nú',
    moreFiles: count => `+${count} fleirit filur`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbeiðarar`,
    workersActive: count => `${count} virk`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} virk`,
    failedCount: count => `${count} feilað`,
    toolsCount: count => `${count} amboð`,
    filesCount: count => `${count} filir`,
    updatedAgo: age => `uppdaterað ${age}`,
    ageSeconds: seconds => `${seconds}s síðani`,
    ageMinutes: minutes => `${minutes}m síðani`,
    ageHours: hours => `${hours}t síðani`,
    ageDays: days => `${days}d síðani`,
    durationSeconds: seconds => `${seconds}sek`,
    durationMinutes: (minutes, seconds) => `${minutes}min ${seconds}s`,
    tokens: value => `${value} tákn`
  },
  commandCenter: {
    close: 'Loysa styrkurstøð',
    paletteTitle: 'Styrkurpalett',
    back: 'Til baka',
    searchPlaceholder: 'Leita í øktir, síður og atgerðir',
    goTo: 'Gå til',
    goToSession: 'Gå til økt',
    sectionEntries: {
      usage: {
        title: 'Notkunspane',
        detail: 'Token, kostnad og ferdigheit'
      },
      sessions: {
        title: 'Sessionapanelur',
        detail: 'Leita, festi og umseta sessionir'
      },
      system: {
        title: 'Systemapanelur',
        detail: 'Gáttarstøða, logg, endurstart/enduruppdating'
      }
    },
    providerNavigate: 'Navigera',
    providerSessions: 'Sesiónar',
    refresh: 'Friskna',
    refreshing: 'Frisknar...',
    noResults: 'Einki samsvarandi niðurstaðan fundin.',
    pinSession: 'Fest session',
    unpinSession: 'Løys session',
    exportSession: 'Eksportera session',
    deleteSession: 'Eyðla session',
    noSessions: 'Einki sessionar enn.',
    gatewayRunning: 'Messaging gateway keyrandi',
    gatewayStopped: 'Messaging gateway stutt',
    restartGateway: 'Endurtaka gateway',
    gatewayRestartFailed: 'Gateway endurtaka mislukkandi.',
    updateOpenAmer: 'Oppdater OpenAmer',
    actionRunning: 'keyrandi',
    actionDone: 'farið',
    actionFailed: 'mislykkt',
    maintenance: {
      curatorNeverRan: 'Altsíðan ikki kørt',
      pause: 'Stans',
      resume: 'Fortset',
      runNow: 'Kør núna',
      memoryData: 'Minnu gøgn',
      memoryDataDesc: 'Innbyggd minnu fílur innset í hvør session',
      builtinMemory: 'innbyggd',
      memoryFile: 'Agent minn (MEMORY.md)',
      userFile: 'Brúkarprofil (USER.md)',
      empty: 'tømt',
      resetMemory: 'Endurstilla minn',
      resetUser: 'Endurstilla profil',
      resetAll: 'Endurstilla bæði',
      resetFailed: 'Minnu endurstilling mislukknað',
      running: 'Kør...',
      viewLog: 'Aðgerð log',
      runOps: 'Diagnostikk',
      doctor: 'Koyri diagnostikk',
      doctorDesc: 'Heilsutest install, uppseting og veitarar',
      securityAudit: 'Tryggisharður',
      securityAuditDesc: 'Skanna uppseting og færi fyri ótryggum stillingum',
      backup: 'Stoðna backup',
      backupDesc: 'Zip uppseting, minni, færi og sessíónir',
      debugShare: 'Deil villufreaking',
      debugShareDesc:
        'Legja upp skýrslu við fjarlægðum upplýsingum og logg, få deililinkar (sløttar sjálv eftir 6 kl.)',
      debugShareRunning: 'Legja upp villufreakingsskýrslu...',
      debugShareLinks: 'Deililinkar',
      debugShareFailed: 'Deiling av villufreaking mislykst',
      copyLink: 'Kopiera link',
      linkCopied: 'Linkur kopiert',
      curator: 'Færaumsjónandi',
      curatorDesc: 'Helming í bakgrunni, ið arkiverar gamlar agentskapðar færi',
      curatorPaused: 'Í bið',
      curatorActive: 'Virkn',
      curatorDisabled: 'Deilt út',
      curatorLastRun: when => `Seistu køyrslan ${when}`,
      memoryProvider: name => `Aktivur veittari: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Sletta ${target}? Hetta kann ikki afturgerast.`,
      resetDone: files => `Slettað ${files}.`,
      actionStarted: name => `${name} byrjaði — fylgir logginum...`,
      actionFailed: name => `${name} miseydnaðist at byrja`
    },
    sections: {
      sessions: 'Sessionir',
      usage: 'Nýtsla',
      maintenance: 'Viðhald',
      system: 'Kerfi'
    },
    sectionDescriptions: {
      maintenance: 'Greining, backupar, kurator og minnisgögn',
      sessions: 'Leita og umseta sessionir',
      system: 'Støða, logg og systemhandlinger',
      usage: 'Token, kostnaður og hæfileikavirksemi yvir tid'
    },
    nav: {
      newChat: {
        title: 'Ný session',
        detail: 'Byrja nýja session'
      },
      settings: {
        title: 'Stillingar',
        detail: 'Sett upp OpenAmer skrivborð'
      },
      skills: {
        title: 'Hæfileikar',
        detail: 'Hæfileikar, amtøk og MCP-servarar'
      },
      messaging: {
        title: 'Boðskapar',
        detail: 'Sett upp Telegram, Slack, Discord og meira'
      },
      artifacts: {
        title: 'Útgögn',
        detail: 'Fletta framleiðslum'
      }
    },
    actionStartedWaiting: 'Verk í boði, bíði eftir støðu...',
    loadingStatus: 'Hleð støðu...',
    recentLogs: 'Nýligi logg',
    noLogs: 'Enn eru ikki løgd logg.',
    statSessions: 'Sessionir',
    statApiCalls: 'API-røringar',
    statTokens: 'Token inn/út',
    statCost: 'Áættaður kostnaður',
    loadingUsage: 'Hleð nýtslu...',
    retry: 'Royta at',
    dailyTokens: 'Daglig token',
    input: 'Inntak',
    output: 'Úttak',
    noDailyActivity: 'Engin daglig virksemi.',
    topModels: 'Mest nýttuðar modsellir',
    noModelUsage: 'Enn eru modsellir ikki nýttar.',
    topSkills: 'Mest nýttuð hæfileikar',
    noSkillActivity: 'Enn er ikki økt hæfileikavirksemi.',
    logFile: 'Loggaskrá',
    pets: {
      noneAvailable: 'Eingin húsdýr tær til — vel eitt niðanfyri at installa.',
      title: 'Kæledýr',
      placeholder: 'Leita eftir kæledýrum...',
      loading: 'Lastar kæledýrs-gallerí...',
      error: 'Kundi ikki ná kæledýrs-galleríið.',
      staleBackend: 'Starta OpenAmer aftur fyri at brúka kæledýr — backend-tútturin er eldri enn hesi funksiónin.',
      empty: ' Eingin samsvarandi kæledýr.',
      turnOff: 'Slökk',
      turnOn: 'Kveik',
      installed: 'Uppsett',
      generatedTag: 'Genererað',
      adoptFailed: 'Kundi ikki taka hesi kæledýrið.',
      toggleFailed: 'Kundi ikki skifta kæledýrið.'
    },
    generatePet: {
      title: 'Generera eitt húsdýr',
      placeholder: 'Beskrív eitt húsdýr at generera…',
      promptHint: 'Skriv eina løsingu, og trýst so Enter at gera fýra utgávur.',
      readyHint: 'Trýst Enter at gera fýra utgávur úr løsingini tinni.',
      generate: 'Generera',
      generating: 'Genererer…',
      retry: 'Royp aftur',
      hatch: 'Klekja',
      spawning: 'Klekst…',
      hatching: 'Húsdýrið títt klekst…',
      hatchingSub: 'Gera tað til lívs…',
      hatched: 'Tað klekti!',
      hatchComposing: 'Seti saman…',
      hatchSaving: 'Nær við komum…',
      namePlaceholder: 'Gev húsdýrinum títt navn',
      staleBackend: 'Uppdatera OpenAmer til at generera húsdýr.',
      backgroundHint: 'Tú kan loka hesum — OpenAmer meldar frá, tá ið er liðið.',
      slowProviderHint: 'Tað kann taka nærri minuttir',
      remix: 'Blanda um',
      remixConfirmTitle: 'Blanda um hetta útlit?',
      remixConfirmBody:
        'Hetta genererer eitt nýtt sett av uppskøtum við at bruka hetta sum upphav. Tað kann taka nærri minuttir.',
      genericError: 'Genereringin mishekk — royp aftur ella velja eitt uppskøt.',
      referenceImageTooLarge: 'Referansumyndin er ov stór. Brúka eina undir 16 MB.',
      referenceImageInvalid: 'Kundi ikki lesa referansumynda. Royp PNG, JPG, WebP ella GIF.',
      adopt: 'Adoptera',
      startOver: 'Byrja frá upptaki',
      hatchRow: (_state, done, total) => `Teiknar rammu ${done} av ${total}...`
    },
    installTheme: {
      title: 'Installa tema…',
      pageTitle: 'Installa tema',
      placeholder: 'Leita í VS Code Marketplace...',
      loading: 'Leitar í Marketplace...',
      error: 'Kundi ikki fá samband við Marketplace.',
      empty: 'Eingin tema passe.',
      install: 'Installa',
      installing: 'Installerer...',
      installed: 'Installert',
      installs: count => `${count} installeringar`
    },
    settingsFields: 'Stillingarfelter',
    mcpServers: 'MCP-servarar',
    archivedChats: 'Samrækt samtøl',
    logLevel: 'Stig',
    logSearchPlaceholder: 'Síggja loggækir...',
    branches: 'Greinar',
    commands: 'Skipanir',
    startInBranch: branch => `Ný samtala í ${branch}`,
    commandCenter: 'Stýringarsenter',
    appearance: 'Utsjá',
    settings: 'Stillingar',
    changeTheme: 'Breyti tema',
    changeColorMode: 'Breyti litamodu...',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktivar sessionir ${count}`,
    days: count => `${count}dag`,
    actualCost: cost => `verulig ${cost}`,
    noUsage: period => ` Eingin notnan í seinastu ${period} døgunum.`,
    actions: count => `${count} atgerðir`
  },
  messaging: {
    search: 'Leita í skilaboð...',
    loading: 'Hentar skilaboð platformar...',
    loadFailed: 'Skilaboð platformar mislukknað at henta',
    states: {
      connected: 'Tengd',
      connecting: 'Tengist',
      disabled: 'Deilt út',
      fatal: 'Feil',
      gateway_stopped: 'Myndingsportalur stoppaður',
      not_configured: 'Krevst uppseting',
      pending_restart: 'Endran endis',
      retrying: 'Reynir aftur',
      startup_failed: 'Uppstart mislykst'
    },
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstil',
        help: 'først, alt, eller sløttu.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Lat alt Discord-brúkar.',
        help: 'Einungis í þróun. Um tað er sannt, kann øll ein DM til botnini utan lista.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Heimskannil ID',
        help: 'Kannil, har botnini sendir proaktivar boð (cron-útgangur, minniskir).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Heimskannilnamn',
        help: 'Sýniravn fyri heimskannilin í loggar og status-útgang.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Lat alt iMessage-brúkar.',
        help: 'Um tað er sannt, slepp BlueBubbles lista.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Lat alt Mattermost-brúkar.'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Heimskannil'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Lat alt QQ-brúkar.'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ heimskannil',
        help: 'Standardkannil ella hógr fyri cron-leið.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ heimskannilnamn'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack botn-token',
        help: 'Brúgðu botn-token frá OAuth & Permissions eftir at setja upp Slack-uppsetningina.',
        placeholder: 'Líma Slack botn-token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app-token',
        help: 'Brúðu app-lykli til Socket Mode.',
        placeholder: 'Líma Slack app-lykli'
      },
      TELEGRAM_BOT_TOKEN: {
        help: 'Stovna ein bot við @BotFather, og lím tokenið tú fær.',
        placeholder: 'Lím Telegram bot token',
        label: 'Bot-token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Leytt Telegram notendauðkenni',
        help: 'Fráhent. Kommaseparerte tal-IDs frá @userinfobot. Um tú setur tað, kunnu eingin DM yvir botin.'
      },
      TELEGRAM_PROXY: {
        help: 'Berre neyðugt á netum har Telegram er blokkerað.',
        label: 'Proxy-URL'
      },
      DISCORD_BOT_TOKEN: {
        help: 'Stovna ein app í Discord Developer Portal, legg bot, og lím tokenið.',
        label: 'Bot-token'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Leytt Discord notendauðkenni',
        help: 'Fráhent. Kommaseparerte Discord notendauðkenni.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Tiltekn Slack notendadøttur',
        help: 'Ráðlagt. Komma-umskild Slack notendadøttur.'
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-lykli'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Tiltekn notendadøttur',
        help: 'Ráðlagt. Komma-umskild Mattermost notendadøttur.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Aðgangslykli'
      },
      MATRIX_USER_ID: {
        label: 'Bot notendadøttur',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Tiltekn Matrix notendadøttur',
        help: 'Ráðlagt. Komma-umskild notendadøttur í @user:server formi.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-bro-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL av eini laufandi signal-cli REST-bro.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Símanúmer',
        help: 'Nummarið, sum er skráð í signal-cli-brúgini.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Loyptir Signal-brúkarar',
        help: 'Mælt er til. Signal-ID, skild vi komma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Virkja WhatsApp-brúg',
        help: 'Verður sett automatisk av milli niðanfor. Lat vera, nema tú vitst, at tú hevur brúk fyri.'
      },
      WHATSAPP_MODE: {
        label: 'Brúgarmáður'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Loyptir WhatsApp-brúkarar',
        help: 'Mælt er til. Telefonnummar ella WhatsApp-ID, skild vi komma.'
      }
    },
    disabled: 'Óvirkt',
    unsavedChanges: 'Ólagðingar',
    saving: 'Geymir...',
    saveChanges: 'Geym breytingar',
    saved: 'Geymt',
    replaceValue: 'Skipta út núverandi gildi',
    openDocs: 'Opna skjöl',
    restartToApply: 'Hesi broytingur gerast virðiligur eftir at starta gateway aftur.',
    restartToReconnect: 'Nýir skilríkjur gerast virðiligir eftir at starta gateway aftur.',
    unknown: 'Ókent',
    hintPendingRestart: 'Endran myndingsportalin úr stiklinum fyri at gera hesa broyting.',
    hintGatewayStopped: 'Start myndingsportalin úr stiklinum fyri at tengjast.',
    credentialsSet: 'Innskráningarupplysingar settar',
    needsSetup: 'Krevst uppseting',
    gatewayStopped: 'Myndingsportalur stoppaður',
    getCredentials: 'Fá innskráningarupplysingar tær',
    openSetupGuide: 'Opna uppsetingarvegleiða',
    required: 'Kravst',
    recommended: 'Mælt við',
    noTokenNeeded:
      'Hesin platformi træn ikki token her. Brúka uppsetingarvegleiðuna oman og síðan aktivera hann niðurher.',
    enabled: 'Virkt',
    advanced: count => `Avanserað (${count})`,
    clearField: key => `Tøm ${key}`,
    enableAria: name => `Kveik ${name}`,
    disableAria: name => `Slökk ${name}`,
    platformEnabled: name => `${name} virkjað`,
    platformDisabled: name => `${name} óvirkjað`,
    setupSaved: name => `${name} uppseting goymd`,
    keyCleared: key => `${key} tømt`,
    setupUpdated: name => `${name} uppseting varð dagførd.`,
    failedUpdate: name => `Misstukkst við at uppdatera ${name}`,
    failedSave: name => `Misstukkst við at sava ${name}`,
    failedClear: key => `Misstukkst við at tøma ${key}`,
    platformIntro: {}
  },
  fileMenu: {
    revealFinder: 'Sýna í Finder',
    revealExplorer: 'Sýna í File Explorer',
    revealFileManager: 'Opna umhvørvismappa',
    revealInSidebar: 'Sýna í skráartré',
    copyPath: 'Kopiera sti',
    copyRelativePath: 'Kopiera relatív sti',
    rename: 'Endurnøma…',
    delete: 'Eyðla',
    renameTitle: 'Endurnøma',
    renameLabel: 'Nýtt navn',
    deleteBody: 'Tað verður flyttið til roskaskápin — tú kanst endurheimta tað frá hesi.',
    pathCopied: 'Sti kopiert',
    deleteTitle: name => `Sletta ${name}?`
  },
  webhooks: {
    deliverOptions: {
      github_comment: 'GitHub kommentar',
      email: 'E-póst',
      log: 'Logg',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Søk webhooks...',
    loading: 'Løsir webhooks...',
    loadFailed: 'Webhooks feilu at hlaða',
    hint: 'Ýtingar í abonnementum verða endurvísnar harðan, tá móttakarin renna. Deil abonnementum avvísa innkoma hendelser.',
    empty: 'Engin webhook-abonnement enn.',
    disabledTitle: 'Webhook-móttakari deilir',
    disabledBody:
      'Webhooks eru sín egna gateway-platforma. Virkt þær her at taka inn HTTP-hendelser; chatveðingar eru einar til at ein abonnement leverer til Telegram, Discord, Slack ella ein annor leið.',
    enable: 'Virkja webhooks',
    enabling: 'Virkjar...',
    enableRow: 'Virkja',
    disableRow: 'Deila',
    delete: 'Sletta',
    deleting: 'Sletta...',
    deleted: 'Webhook slettað',
    deleteTitle: 'Sletta webhook',
    deleteDescPrefix: 'Hetta vil endallega fjerne',
    deleteDescSuffix: '. Eta kann ikki anast vegna.',
    newSubscription: 'Nýtt abonnement',
    restarting: 'Gateway endurvís...',
    restartNeeded: 'Webhooks eru virkt, men gatewayin hevur enn at endurvísa, áðrenn móttakarin kann koma undir.',
    restartGateway: 'Endurvísa gateway',
    restartingGateway: 'Endurvís...',
    enabledRestarting: 'Webhooks virkt; gateway endurvís...',
    all: '(alt)',
    deliverOnly: 'bera til',
    createdTitle: 'Abonnement skapt',
    createdSecretHint: 'Kopiera hemilighetina nú — hana er bert sýnd ein einastani.',
    webhookUrl: 'Webhook-slóð',
    secretOnce: 'Hemili (vísin ein gongu)',
    done: 'Liðið',
    fieldName: 'Navn',
    fieldNamePlaceholder: 't.d. github-push',
    fieldDescription: 'Lýsing',
    fieldDescriptionPlaceholder: 'Hvat hetta webhook ger (valfrítt)',
    fieldEvents: 'Hendingar',
    fieldEventsPlaceholder: 'komma-skeið, lat tey vera tøm fyri øll',
    fieldSkills: 'Hørð',
    fieldSkillsPlaceholder: 'komma-skeið nøvn á hørðum (valfrítt)',
    fieldDeliver: 'Levera til',
    fieldDeliverOnly: 'Levera bert payload',
    fieldPrompt: 'Ásetning',
    fieldPromptPlaceholder: 'Fyrirmæli til agentinum tá ið hetta webhook brennur (valfrítt)',
    nameRequired: 'Navn er kravt',
    create: 'Stoða',
    creating: 'Stoða...',
    created: 'Stoðað',
    copy: 'Kopiera',
    subscriptions: (count: number) => ` assinaturair (${count})`,
    enabled: (name: string) => `Virkin: "${name}"`,
    disabled: (name: string) => `Sløkt: "${name}"`,
    deleteFailed: (name: string) => `Misstukkst við at sletta "${name}"`,
    toggleFailed: (name: string) => `Misstukkst við at uppdatera "${name}"`,
    restartFailed: (detail: string) => `Gateway-restart misstukkst${detail}`,
    createFailed: (detail: string) => `Misstukkst við at skapa: ${detail}`
  },
  profiles: {
    close: 'Lukkir profílir',
    nameHint: 'Lágstíll bókstafir, tölur, bindstreyt og undirstrik. Mús byrja á bókstavur ella tal.',
    title: 'Profílir',
    search: 'Leita eftir profílum...',
    loading: 'Hentir profílir...',
    newProfile: 'Nýr profíl',
    allProfiles: 'Allir profílir',
    showAllProfiles: 'Vís allar profílir',
    manageProfiles: 'Stjórna profílum…',
    color: 'Lit…',
    noProfiles: 'Einki profílir enn.',
    selectPrompt: 'Vel eitt profíl til at síggja detaljar.',
    refresh: 'Endurloða profílir',
    refreshing: 'Endurloðar profílir',
    default: 'standart',
    defaultBadge: 'Standart',
    rename: 'Endurnøma',
    autoColor: 'Sjálfvirk',
    env: 'Umhverfi',
    renameMenu: 'Endurnøfn…',
    editSoul: 'Breyta SOUL.md…',
    copySetup: 'Kopiera uppsetning',
    copying: 'Kopierar…',
    modelLabel: 'Modell',
    skillsLabel: 'Ferdir',
    notSet: 'Einki',
    soulDesc: 'Systemprompten og persona-leiðbeiningarnar er innbyggðar í hesi profíl.',
    soulOptional: 'Valfrígg',
    soulPlaceholderCloned: 'Klonad',
    soulPlaceholderEmpty: 'Tømt',
    unsavedChanges: 'Ólagð broytingar',
    loadingSoul: 'Hentar SOUL.md…',
    emptySoul: 'Tømt SOUL.md — byrja skriva persona…',
    saving: 'Lagrar…',
    saveSoul: 'Lagra SOUL.md',
    deleteTitle: 'Sletta profil?',
    deleteDescPrefix: 'Þetta sletter',
    deleteDescMid: 'og fjørir teyra',
    deleteDescSuffix: 'kann ikki anvera vegna.',
    deleting: 'Sletta...',
    createDesc: 'Profiler er sjálvstøðig OpenAmer umhvørvi: serstøðig stillingar, hørð og SOUL.md.',
    nameLabel: 'Navn',
    cloneFrom: 'Klona frá',
    cloneFromNone: 'Egin (tómt)',
    cloneFromDesc: 'Kopierar stillingar, hørð og SOUL.md frá valdu upprunasprofil.',
    cloneFromDefault: 'Klona frá standardprofil',
    cloneFromDefaultDesc: 'Kopierar stillingar, hørð og SOUL.md frá títtari standardprofil.',
    nameRequired: 'Navn er kravt.',
    creating: 'Stoða...',
    createAction: 'Stoða profil',
    renameTitle: 'Nýnevna profil',
    renameDescPrefix: 'Nýnevning uppdaterar profilkatal og øll wrapper-skriftir í',
    renameDescSuffix: '.',
    newNameLabel: 'Nýtt navn',
    renaming: 'Nýnevning...',
    created: 'Profil skapað',
    renamed: 'Profil nýnevnd',
    deleted: 'Profil slettað',
    setupCopied: 'Setup-kommando kopiert',
    soulSaved: 'SOUL.md gemt',
    failedLoad: 'Kunnaði ikki at høva profiler',
    failedDelete: 'Kunnaði ikki at sletta profil',
    failedCopy: 'Kunnaði ikki at kopiera setup-kommando',
    failedLoadSoul: 'Kunnaði ikki at høva SOUL.md',
    failedSaveSoul: 'Kunnaði ikki at spara SOUL.md',
    failedCreate: 'Kunnaði ikki at skapa profil',
    failedRename: 'Kunnaði ikki at nýneva profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Skifta til ${name}`,
    actionsFor: name => `Handlingar fyri ${name}`,
    colorFor: name => `Litur fyri ${name}`,
    setColor: color => `Set lit ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `System-prompt / persona fyri hesa profilin.
Lát hetta vera tómt fyri at halda ${mode} standardstillingini.`,
    invalidName: hint => `Ógilt navn. ${hint}`
  },
  cron: {
    deliveryLabels: {
      email: 'Tølva-oyggj',
      local: 'Þetta skjáborð',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Dagligur',
      weekdays: 'Vikudagar',
      weekly: 'Vikulegir',
      monthly: 'Månadslegur',
      hourly: 'Tíðarlegur',
      'every-15-minutes': 'Hvert 15 minutt',
      custom: 'Sérløg'
    },
    scheduleHints: {
      daily: 'Dagligur kl. 9:00',
      weekdays: 'Mánudagur til Fríggjadagur kl. 9:00',
      weekly: 'Hver Mánudagur kl. 9:00',
      monthly: 'Førsta dagur á hvørjum mánuð kl. 9:00',
      hourly: 'Øvst í hvørjum tíðar',
      'every-15-minutes': 'Hvert 15 minutt',
      custom: 'Cron-syntaks ella náttúrulegt mál'
    },
    days: {
      '0': 'Sunnudagur',
      '1': 'Mánudagur',
      '2': 'Týsdagur',
      '3': 'Mikudagur',
      '4': 'Hósdagur',
      '5': 'Fríggjadagur',
      '6': 'Leygardagur',
      '7': 'Sunnudagur'
    },
    close: 'Lukka cron',
    title: 'Tísettar uppgavir',
    search: 'Leita i cron-uppgavir...',
    loading: 'Hleð cron-uppgavir...',
    states: {
      enabled: 'virkin',
      scheduled: 'tísett',
      running: 'renn',
      paused: 'í bið',
      disabled: 'óvirkin',
      error: 'feil',
      completed: 'fullgilt'
    },
    topOfHour: 'Á topp av hvørjari tíma',
    newCron: 'Nýtt cron',
    emptyDescNew:
      'Set ein prompt til at koyra á ein cron-formulering. OpenAmer keyrir hann og førir úrslit til destinationina, tú velur.',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dagur ${value}`,
    everyDayAt: time => `Kvart dag kl. ${time}`,
    weekdaysAt: time => `Virkaðagar kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Kvart ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kvart mánadag ${dayOfMonth} kl. ${time}`,
    everyHourAt: minute => `Kvarðstund kl. :${minute}`,
    emptyDescSearch: 'Próva við eina breiðari leit.',
    emptyTitleNew: ' Eingintíðarlýsing enn',
    emptyTitleSearch: 'Ongin samsvar',
    last: 'Síðasta:',
    next: 'Næsta:',
    noRuns: 'Ongin køyrslur enn',
    manage: 'Stýra',
    showRuns: 'Vís køyrslur',
    hideRuns: 'Fela køyrslur',
    runHistory: 'Søga yvir køyrslur',
    actionsFor: title => `Handlingar fyri ${title}`,
    actionsTitle: 'Cron-handlingar',
    resume: 'Henda cron',
    pause: 'Stansa cron',
    resumeTitle: 'Henda',
    pauseTitle: 'Pausa',
    triggerNow: 'Køyra nú',
    edit: 'Reyða cron',
    deleteTitle: 'Sletta cron-uppgávu?',
    deleteDescPrefix: 'Hetta slettar ',
    deleteDescSuffix: ' varaktiliga. HonStringVar stopar straks.',
    deleting: 'Slettar...',
    resumed: 'Cron hendað',
    paused: 'Cron stansað',
    triggered: 'Cron køyrt',
    deleted: 'Cron slettað',
    created: 'Cron skapað',
    updated: 'Cron uppdaterað',
    failedLoad: 'Misstukkist at lada cron-uppgávur',
    failedUpdate: 'Misstukkist at uppdatera cron-uppgávu',
    failedTrigger: 'Misstukkist at køyra cron-uppgávu',
    failedDelete: 'Misstukkist at sletta cron-uppgávu',
    failedSave: 'Misstukkist at geyma cron-uppgávu',
    editTitle: 'Reyða cron-uppgávu',
    createTitle: 'Ný cron-uppgáva',
    editDesc: 'Uppdatera tíðarlýsingina, prompt-ið ella sendingarstaðin. Breytingar gilda við næstu køyrslu.',
    createDesc:
      'Set tíðarlýsing fyri prompt, so tað køyrir sjálvvirkt. Brúka cron-syntaks ella eina einfalda setning sum "kvarðan 15. minutt".',
    nameLabel: 'Navn',
    namePlaceholder: 'Morgunfrágreiðing',
    promptLabel: 'Beining',
    promptPlaceholder: 'Samandregi ólesnar Slack-tráðar og send mér top 5...',
    frequencyLabel: 'Tíðindi',
    deliverLabel: 'Send til',
    deliverNeedsHomeChannel: 'set ein heimkanal fyrst',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global modell)',
    customScheduleLabel: 'Egnað tíðarlýsing',
    customPlaceholder: '0 9 * * * ella virkaðagar kl. 9',
    customHint: 'Cron-úttrýking, ella setningar sum "kvarðstund" ella "virkaðagar kl. 9".',
    optional: 'Valfrítt',
    promptRequired: 'Prompt er kravjað.',
    promptScheduleRequired: 'Prompt og tíðarlýsing eru kravjað.',
    scheduleRequired: 'Tíðarlýsing er kravjað.',
    scriptOnlyEditHint: 'Einummiðlað uppgáva (engi AI prompt). Uppgávu-id:',
    saveChanges: 'Geyma breytingar',
    createAction: 'Skapa cron',
    tabs: {
      jobs: 'Verk',
      blueprints: 'Fyrimyndir'
    },
    blueprints: {
      tab: 'Fyrimyndir',
      startFrom: 'Byrja frá',
      custom: 'Sérsniðið',
      subtitle: 'Klárar automatiseringar',
      dialogDesc: 'Fyll út smálutirnar og set tíðarætlan.',
      scheduleIt: 'Tíðarset tað',
      scheduling: 'Tíðarset...',
      scheduled: 'Bláprønt tíðarsett',
      loading: 'Lesur bláprønt inn...',
      failedLoad: 'Innlesing av bláprøntum miseydnaðist',
      emptyTitle: 'Ongi bláprønt tøk',
      emptyDesc: 'Ongi bláprønt til sjálvvirkni eru tøk á hesum bakenda.'
    },
    runOk: 'Í lagi',
    runFailed: 'Miseydnaðist'
  },
  sidebar: {
    groupAriaUngrouped: 'Gruppera økurnar eftir arbeiðsrum',
    showProjects: 'Vís prosjekta',
    showSessions: 'Vís økurnar',
    groupTitleGrouped: 'Fjarlægja økurnar',
    groupTitleUngrouped: 'Gruppera eftir arbeiðsrum',
    allPinned: 'Allt her er fest. Fjarlægja festing av ein samrøður til at sýna í nýliga.',
    shiftClickHint: 'Shift-klikka ein samrøður til at festa',
    noWorkspace: 'Einki arbeiðsrum',
    noProject: 'Einki prosjekti',
    projectEmpty: 'Einki økurnar enn',
    noSessions: 'Einki økurnar enn',
    projects: {
      sectionLabel: 'Prosjekta',
      newButton: 'Nýtt prosjekti',
      createTitle: 'Nýtt prosjekti',
      createDesc: 'Náma eitt arbeiðsrum og legg eitt ella fleiri mappa til.',
      renameTitle: 'Endurnáma prosjekti',
      addFolderTitle: 'Legg mappa',
      namePlaceholder: 't.d. Skunkworks',
      foldersLabel: 'Mappa',
      ideaLabel: 'Ide',
      ideaPlaceholder: 'Um hvat er hetta projekt? (lagnað í IDEA.md)',
      ideaGenerate: 'Búggja hugtak',
      ideaGenerating: 'Búggja…',
      ideaShuffle: 'Blandaður skýtar',
      noFolders: 'Engar mapper viðbætur enn.',
      addFolder: 'Bæta mappa við',
      primaryBadge: 'primær',
      removeFolder: 'Fjarlægja',
      create: 'Búggja',
      menu: 'Projektgerðir',
      menuRename: 'Endurnøma',
      menuAppearance: 'Útseð',
      noColor: 'Engin lit',
      menuAddFolder: 'Bæta mappa við',
      menuSetActive: 'Gera virkar',
      menuDelete: 'Eyðla',
      reveal: 'Sýna í mappa',
      copyPath: 'Kopiera sti',
      removeFromSidebar: 'Goli frá síðublað',
      createFailed: 'Kundi ikki skapa projekt',
      removeWorktreeFailed: 'Gat ikki fjarlægja arbeiðsstræti (óinnskriftaðar broytingar?)',
      removeWorktreeConfirm:
        'Fjarlægja frá git (eyðlar arbeiðsstræti, greinin heldur seg), ella fela laneið frá sidebar og lat tað vera á disken.',
      removeWorktreeDirty:
        'Tað arbeiðsstræti hevur óinnskriftaðar broytingar. Tvinga fjarlægning (eyðlar broytingarnar), ella fela laneið og lat tað vera á disken.',
      forceRemove: 'Tvinga fjarlægning',
      back: 'Allar verk',
      staleBackend:
        'Dagfør OpenAmer-bakenduna fyri at gera verkætlanir — bakendan er eldri enn henda skrivborðsappin (Stillingar → Dagføringar → Bakenda).',
      deleteConfirm:
        'Hetta strikar goymdu verkætlanina úr OpenAmer. Fílur, git-goymslur og arbeiðstrær verða ikki rørd.',
      startWork: 'Nýtt arbeiðstræ',
      newWorktreeTitle: 'Nýtt arbeiðstræ',
      newWorktreeDesc: 'Navngev greinina fyri hetta arbeiðstræið.',
      branchPlaceholder: 't.d. mín-funka',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Leita eftir greinum…',
      baseBranchNone: 'Ongar greinar funnar',
      startWorkFailed: 'Kundi ikki gera arbeiðstræ',
      convertBranch: 'Umskift eina grein…',
      convertBranchTitle: 'Umskift eina grein',
      convertBranchDesc: 'Opna úttekna greinar, ella ger eitt arbeiðstræ fyri eina fría grein.',
      convertBranchPlaceholder: 'Leita eftir greinum…',
      convertBranchInstead: 'Umskift eina verandi grein',
      branchOpenExisting: 'opin',
      branchSwitchHome: 'skift til heim',
      branchCreateWorktree: 'nýtt arbeiðstræ',
      branchesLoading: 'Innlesur greinar…',
      noBranches: 'Ongar greinar funnar',
      removeWorktree: 'Strika arbeiðstræ',
      enter: label => `Opna ${label}`,
      reorder: label => `Umraða ${label}`,
      toggle: label => `Skift ${label} sessjónum`
    },
    loading: 'Hent…',
    loadMore: 'Hent meira',
    row: {
      pin: 'Fest',
      unpin: 'Løys',
      copyId: 'Kopiera ID',
      export: 'Eksportera',
      branchFrom: 'Grein',
      rename: 'Endurnøma',
      archive: 'Arkivera',
      newWindow: 'Nýtt vindu',
      hideTabBar: 'Fela flipa-bari',
      openInNewTab: 'Opna í nýggjum flipa',
      openInSplit: 'Opna í splitt',
      copyIdFailed: 'Gat ikki kopiera session ID',
      sessionActions: 'Session-aksjónir',
      actionsFor: title => `Gerðir fyri ${title}`,
      sessionRunning: 'Sessjón koyrir',
      needsInput: 'Tørvar títt íkast',
      waitingForAnswer: 'Bíðar eftir tínum svar',
      finishedUnread: 'Liðug — ólisin',
      backgroundRunning: 'Bakgrundaruppgáva koyrir',
      handoffOrigin: platform => `Yvirtikin frá ${platform}`,
      ownedByProfile: profile => `Profilur: ${profile}`,
      renamed: 'Umnevnt',
      renameFailed: 'Umneving miseydnaðist',
      renameTitle: 'Umnevnið sessjón',
      renameDesc: 'Geva hesum kjakinum eitt minnisvert heiti. Latið stamt fyri at strika.',
      untitledPlaceholder: 'Sessjón uttan heiti',
      untitledChat: id => `Kjak ${id}`,
      ageNow: 'nú',
      ageDay: 'd',
      ageHour: 't',
      ageMin: 'min'
    },
    nav: {
      'new-session': 'Nýggj sessjón',
      skills: 'Møguleikar',
      messaging: 'Boðsending',
      artifacts: 'Artefaktir'
    },
    searchAria: 'Leita eftir sessjónum',
    searchPlaceholder: 'Leita eftir sessjónum…',
    clearSearch: 'Strika leiting',
    noMatch: query => `Ongar sessjónir samsvara “${query}”.`,
    results: 'Úrslit',
    pinned: 'Fest',
    sessions: 'Setur',
    cronJobs: 'Cron-uppgávur',
    groupAriaGrouped: 'Vís sessjónir sum eina einstaka listu',
    newSessionIn: label => `Nýggj sessjón í ${label}`,
    showMoreIn: (count, label) => `Vís ${count} fleiri í ${label}`,
    loadCount: step => `Innles ${step} fleiri`,
    dateDivider: {
      today: 'Fyrr í dag',
      yesterday: 'Í gjár',
      thisWeek: 'Fyrr hesa vikuna',
      lastWeek: 'Í síðstu viku',
      thisMonth: 'Fyrr henda mánaðin'
    }
  },
  composer: {
    snippetsTitle: 'Prompt‑snippir',
    snippetsDesc: 'Vel ein startprompt til at leggja inn í komponistina.',
    dropFiles: 'Drop fílar til at leggja við.',
    dropSession: 'Drop til at linka hendan samrøður.',
    snippets: {
      codeReview: {
        label: 'Kóða‑skoðan',
        description: 'Reikna núverandi broytingu fyri at finna afturkalla, tapte kantfall og manglar prófunir.',
        text: 'Vinaliga skoðaður hetta fyri buggar, afturkalla og manglar prófunir.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skildur ein áferð før at berra kóða, so diffin heldur fokuserað.',
        text: 'Vinaliga ger eina korta implementeringsplan før at berra kóða.'
      },
      explainThis: {
        label: 'Útskýrðu hetta',
        description: 'Ganga gjennom valda kóða og linka til nøkkelfílar.',
        text: 'Vinaliga útskýrðu korrekte og vís til nøkkelfílar.'
      }
    },
    editingInComposer: 'Verður redigert í ritara',
    editingQueuedInComposer: 'Verður redigert í ritara í biðrøðu',
    queueEdit: 'Redigera',
    queueSendNext: 'Næsta',
    queueSend: 'Senda',
    queueDelete: 'Sletta',
    queueResume: 'Halda fram',
    queueResumeTip: 'Støðgilt við Stop — halda fram við at sendinga tey í biðrøðu',
    queueStuckTitle: 'Løg til sendingar ikki send',
    queueStuckBody:
      'Ein samrøra í biðrøðu hevur ikki klárað at senda. Hon er enn í biðrøðuni — roynd at senda hana aftur.',
    previewUnavailable: 'Forhåndssjón ikki tøk',
    dictating: 'Diktering',
    preparingAudio: 'Útbúar ljóð',
    speakingResponse: 'Týnir svarað',
    readingAloud: 'Lesur høgt',
    themeSuggestions: 'Temaprøg fyri skýborð',
    noMatchingThemes: 'Eingin tema passa.',
    themeTryPre: 'Prøv',
    themeTryPost: '.',
    attachLabel: 'Leggja ved',
    files: 'Filar…',
    folder: 'Mappu…',
    images: 'Myndir…',
    pasteImage: 'Setta mynd inn',
    promptSnippets: 'Promptasneiðar…',
    tipPre: 'Tip: skriva',
    tipPost: 'fyri at visa filar beint inn.',
    transcribing: 'Transskriberar',
    thinking: 'Hugsar',
    muted: 'Doyld',
    listening: 'Í hørdum',
    muteMic: 'Doyla mikrofon',
    unmuteMic: 'Oyggja mikrofon',
    stopListening: 'Stoppa at høra og senda',
    stopShort: 'Stoppa',
    endConversation: 'Enda talasamrøðu',
    endShort: 'Enda',
    stopDictation: 'Stoppa diktering',
    transcribingDictation: 'Transskriberar diktering',
    voiceDictation: 'Taladiktering',
    speakReplies: 'Lesa svarnir høgt',
    stopSpeakingReplies: 'Stoppa at lesa svarnir høgt',
    lookupLoading: 'Slår upp…',
    lookupNoMatches: 'Eingin samsvørtingar.',
    lookupTry: 'Royna',
    lookupOr: 'ella',
    commonCommands: 'Vanlig boð',
    hotkeys: 'Ørkeystaleiðir',
    helpFooter: 'opnar fullan panel · bakstøðan afturkallar',
    commandDescs: {
      '/help': 'full listi av boðum + ørkeystaleiðum',
      '/clear': 'byrja nýggjan sessjón',
      '/resume': 'endurvaka undanari sessjón',
      '/details': 'stýra nøgvum á frammistøðisupplýsing',
      '/copy': 'kopiera val eða seinasta assistentsvar',
      '/quit': 'lukka OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'tilvísanfilir, mappir, URL-ir, git',
      'composer.slash': 'paletta fyri skrámboð',
      'composer.help': 'dette skjótta hjálp (delete til at afturkalla)',
      'composer.sendNewline': 'senda · Shift+Enter fyri nýja løg',
      'composer.sendQueued': 'senda næsta í biðingu varmá',
      'keybinds.openPanel': 'øll ørkeystaleiðir',
      'composer.cancel': 'lukka popover · stoppa koyring',
      'composer.history': 'skipta um popover / søgu'
    },
    attachUrlTitle: 'Hengja URL við',
    attachUrlDesc: 'OpenAmer fer síðuna og tekur við henni sambúti fyri hesari.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Takka fulla URL-in, t.d.',
    message: 'Skilaboð',
    wakingProfile: profile => `Vaknar ${profile}…`,
    placeholderStarting: 'Byrjar OpenAmer...',
    placeholderReconnecting: 'Endurtengir við OpenAmer…',
    placeholderFollowUp: 'Send eftirfylgni',
    newSessionPlaceholders: [
      'Hvat byggja vit?',
      'Gev OpenAmer eina uppgávu',
      'Hvat hevur tú í huga?',
      'Lýs hvat tú hevur tørv á',
      'Hvat skulu vit takast við?',
      'Spyr um hvat sum helst',
      'Byrja við einum máli'
    ],
    followUpPlaceholders: [
      'Send eitt fylgiboð',
      'Legg meira samhengi aftrat',
      'Fínstilla umbønina',
      'Hvat kemur næst?',
      'Halt fram',
      'Drív tað longri',
      'Tillaga ella halt fram'
    ],
    startVoice: 'Byrja talusamrøðu',
    queueMessage: 'Set boð í røð',
    steer: 'Stýr núverandi koyrslu',
    stop: 'Steðga',
    send: 'Senda',
    speaking: 'Talar',
    attach: 'Legg við',
    queued: count => `${count} Í røð`,
    queuedPaused: count => `${count} Í røð — steðgað`,
    attachmentOnly: 'Umfar bert við viðhefti',
    emptyTurn: 'Tómt umfar',
    attachments: count => `${count} viðhengi${count === 1 ? '' : 's'}`,
    previewLabel: label => `Forskoða ${label}`,
    couldNotPreview: label => `Kundi ikki forskoða ${label}`,
    removeAttachment: label => `Strika ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Promptlaboratorium',
      description: 'Søg, browse eftir emni, ellað løgdu tínar eignar promptir.',
      searchPlaceholder: 'Finn promptir',
      saved: 'Løgdu promptir',
      savedEmpty: 'Ongin løgdu promptir enn',
      topicsTitle: 'Emni',
      showLess: 'Vís minna',
      showMore: 'Vís meira',
      filterAll: 'Øll',
      filterCore: 'OpenAmer',
      filterOwn: 'Mínar',
      empty: 'Ongin promptir passa',
      emptyHint: 'Vel eitt annað emni ellað tøm leitingina.',
      newPrompt: 'Nýggja prompt',
      newPromptTitle: 'Heiti',
      newPromptBody: 'Prompttekstur við [placeholders]',
      savePrompt: 'Løg prompt',
      cancelPrompt: 'Avbryt',
      bookmark: 'Bókamerkja prompt',
      unsavePrompt: 'Tak bókamerki burt',
      removePrompt: 'Sletta prompt',
      suggestedByCore: 'Mælt av OpenAmer',
      createdByYou: 'Stofnad av tí',
      insertHint: 'á eini prompt setur honina í skrivaranum',
      topics: {
        analyze: 'Greina',
        ask: 'Spyr',
        assist: 'Hjálp',
        followUp: 'Fylg upp',
        code: 'Kóði',
        create: 'Skapa',
        edit: 'Rætta',
        learn: 'Lær',
        optimize: 'Betra',
        personalize: 'Ger persónligt',
        prepare: 'Fyrireika',
        troubleshoot: 'Feilgreina'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Samanber AI-stuðlaða greining við handgreining fyri [purpose]: styrkir, blindir blettir, og hvørja hátt er best í hvørjum føri.',
          title: 'Samanber AI við handgreining'
        },
        'compare-options': {
          body: 'Set upp fyrimunir og vansar við [Option A] og [Option B] fyri [project] ímóti somu kriterium, og mæl so ein við orsøk.',
          title: 'Viga møguleika A og B'
        },
        'compare-history': {
          body: 'Samanber hvussu [projects or approaches] hava gingið yvir [time range] og tak út lærdomarnar, sum enn eiga við.',
          title: 'Samanber fyrri frammistøðu'
        },
        'summarize-differences': {
          body: 'Greið frá høvuðsmuninum millum [tool 1] og [tool 2] fyri [use case] í eini töflu: førleiki, kostnaður, arbeiði, vandi.',
          title: 'Greið frá tólsmuni'
        },
        'root-cause': {
          body: 'Greina [symptom] og skil grundorsøk frá fylgifyri. Nevn fyri hvørja tilgátu tað eftirlitið, sum kundi avsannað hana.',
          title: 'Skil orsøk frá symptomi'
        },
        'measure-claim': {
          body: 'Mín ítøka er [claim]. Ásett ta nágreiniligu mátingina, sum kundi prógvað ella avsannað hana, koyr hana so og greið frá talinum.',
          title: 'Ger ítøku til máting'
        },
        'clarify-scope': {
          body: 'Áðrenn tú setur [task] í verk, spyr meg teir fimm spurningarnar, sum svarini á teimum broyta sniðið mest.',
          title: 'Greið frá áðrenn tú byggir'
        },
        'challenge-assumptions': {
          body: 'List øllar fortreyðingar, sum henda planurin gør um [area]. Mark hvørjar eru verifiseraðar, og hvørjar eru gisk.',
          title: 'Leggja skjuldar fortreyðingar fram'
        },
        'whats-missing': {
          body: 'Hvat manglar her for at [goal] skal kunna kallast gjørt? Nevn manglin í sönnan, prófum, skjøllum og feilvirkjun hvør um seg.',
          title: 'Hvat manglar enn'
        },
        'decision-record': {
          body: 'Skriv eitt stutt skjøl um [decision]: samvør, møguleikar við skuldið, val, avleiðingar og hvat føri hana.',
          title: 'Skriv eitt skjøl'
        },
        'second-opinion': {
          body: 'Verð sum skeptiskur gjøgvi av [plan or code]. Hvar vilt tú halda, at tað brýt fyrist, og hvat er billigasta varningin móti tí?',
          title: 'Fá eina aðra opinions'
        },
        'plan-my-day': {
          body: 'Raða opna arbeiðinum í hesum projekti eftir ávirking og vel tey trý tingini, sum eg skulu gera í dag, við orsøk fyri hvørja.',
          title: 'Planlegg dagin mína'
        },
        'summarize-thread': {
          body: 'Sam summarar samtaluna: avgørdir, opnar spurningar og hvat hendir næst. Halda undir 150 orðum.',
          title: 'Sam summarar tráðin'
        },
        'draft-reply': {
          body: 'Skriv svar til [message] í míni rødd: stutt, sannfrótt, ongin fylling. Nevn eitt ting, sum eg enn týni frá teimum.',
          title: 'Skriv eitt svar'
        },
        checklist: {
          body: 'Gera [goal] til eina raðaða punktalista við einum verifiseringarsteppi fyri hvørt punkt, so eingin kann merkjast gjørdan uttan sönnan.',
          title: 'Gera hetta til eina lista'
        },
        'meeting-notes': {
          body: 'Gera hesar notatir til arbeiðspunktum við eigara og næsta skref, og list síðan hvat enn er uavgjørt.',
          title: 'Notatir til arbeið'
        },
        'resume-work': {
          body: 'Les núverandi støðu hesum projekti og fortel mær nákvægt hvar við støðdu, hvat er verifisert, og hvat eitt næsta skref er.',
          title: 'Fara fram har við støðdu'
        },
        'find-open-todos': {
          body: 'Leita í hesum projekti eftir TODO, FIXME og hálvgjørdum kóðavegum, og raða teimum síðan eftir áhættu, um tey verða eftirlatin.',
          title: 'Finn opnar endar'
        },
        'recap-session': {
          body: 'Gera sam yvirfaring um seinstu setan um [topic]: hvat broyttist á diskinum, hvat varð bara helst sagt, og hvat enn eigir at verða próvað.',
          title: 'Yvirfaring um seinstu setan'
        },
        'catch-up-changes': {
          body: 'Vís mær hvat broyttist í hesum repo síðan [date or commit] og skilja broytingar í atferð frá refaktorering og formáting.',
          title: 'Far í takt við broytingar'
        },
        'restore-context': {
          body: 'Endurreis mítt samhengi fyri [task] úr repo-inum og notunum: hvat tað ger, hvussu tað verður testað, og hvar tað vanliga brestur.',
          title: 'Endurreis mítt samhengi'
        },
        'code-review': {
          body: 'Far gjøgnum verandi broyting fyri regressionir, gloymda jaðartilfelli og manglandi testir. Rapportera funn eftir álvara, við fílu og linju.',
          title: 'Kotugjáning'
        },
        'implementation-plan': {
          body: 'Skriva eina stutta implementeringarætlan áðrenn tú rørur við kotuni: fílur, røð av broytingum, vandamøguleikar, og hvussu hvørt stig verður staðfest.',
          title: 'Implementeringarætlan'
        },
        'explain-this': {
          body: 'Forklára hvussu hetta virkar og vís mær á týdningarmiklu fílurnar: inngangspunkt, dátaflæði og tann ósjónleika partin.',
          title: 'Forklára hesa kotuna'
        },
        'write-tests': {
          body: 'Skriva tær testir, sum henda broytingin manglar, harundir eina sum fellur áðrenn rættingina. Koyr tær og vís útskrivingina.',
          title: 'Skriva tær manglandi testirnar'
        },
        'find-bug': {
          body: 'Finn út hví [symptom] hendir. Set eina hypotesu fram í senn, prógva hana ella avdraga við máting, og broyt fyrst tá kotuna.',
          title: 'Finn feilin'
        },
        'tighten-diff': {
          body: 'Minka hesa broytingina til minsta diff, sum loysir trupulleikan. Lista hvat tú vildi sleppt og hví.',
          title: 'Halt diffið lítið'
        },
        'scaffold-feature': {
          body: 'Skapa [feature] frá enda til enda: dátamodell, inngangspunkt, testir og dokumentatión. Nevn hvørja fílu tú skapar.',
          title: 'Skapa eina funksjón'
        },
        'write-readme': {
          body: 'Skriva eina README fyri hetta verkætlan: hvat tað ger, hvussu tað verður koyrt, hvussu tú vísir at tað virkar, og kendar avmarkingar.',
          title: 'Skriva README'
        },
        'api-endpoint': {
          body: 'Legg ein endapunkt aftrat fyri [resource]: ruta, váttan, feilstilfelli og ein test fyri hvørt tilfelli. Fylg verandi mynstur.',
          title: 'Legg ein endapunkt aftrat'
        },
        'ui-component': {
          body: 'Bygg [component] við verandi grundstøðum: støður fyri innlesing, tóm, feil og full, umframt atgongd við knappaborði.',
          title: 'Bygg ein UI-komponent'
        },
        'sample-data': {
          body: 'Ger realistiska sýnidáta fyri [entity]: 20 raðir, sum avdúka jaðartilfellini, sum UI má klára.',
          title: 'Ger sýnidáta'
        },
        'rename-across': {
          body: 'Endra [old name] til [new name] øllst, inkl. test, skjal og stilling. Vís lista før útskift.',
          title: 'Endra í heildar kóðabúð'
        },
        'extract-function': {
          body: 'Flyt [block] til einna heitað funksjón við test. Halda atferli jónt og segja, kvoyð heitið er rætt.',
          title: 'Flyt einna funksjón'
        },
        'migrate-api': {
          body: 'Migrera [call site] til [new API]. Listi allar atferlisbeygjur og testir hvørja.',
          title: 'Migrera til ný API'
        },
        'update-deps': {
          body: 'Oppdater [dependency] til nýsta samhæmdu útgávu, keyrra tjekk, og skrá, hvussu tað broytist við diff, ið lagaði tað.',
          title: 'Oppdater avhengingar'
        },
        'format-pass': {
          body: 'Keyr formatter á [path] sum ein særvísur commit, so næstu veruliga broyting er lesanlig. Sýna, at diff er bara formattering.',
          title: 'Formatter-berøgt pass'
        },
        'tour-codebase': {
          body: 'Gev mær lesingstur av hesi kóðabúð: fimm skrár, sum útskýrir størst, í rett rækk, ein setning hvørur.',
          title: 'Tur kóðabúð'
        },
        'teach-concept': {
          body: 'Lær meg [concept] frá, hvussu eg nú veit um [related thing], við ein arbeiðs dømi og ein fæl.',
          title: 'Lær meg konseptið'
        },
        'trace-dataflow': {
          body: 'Spor [value] frá innleiðing til lagring og framleiðing. Nøma hvør hop eftir skrá og funksjón.',
          title: 'Spor gøð'
        },
        'quiz-me': {
          body: 'Prøv meg á [topic] við fimm spurningar, økandi erfiðleika, og útskýr, hvussu eg mis.',
          title: 'Prøv meg'
        },
        'reading-list': {
          body: 'Gev mær kort lesinglista á [topic]: fyrst primærkeldur, hvørur svarar og hvørur ikki.',
          title: 'Kurera lesinglista'
        },
        'profile-hotpath': {
          body: 'Profilera [path or function] og næma topp tre kostnaðir við tal. Endra eingin, før mæling er endurtøkuð.',
          title: 'Profilera hette stíga'
        },
        'reduce-tokens': {
          body: 'Skera tokenkostnað av [prompt or request] til hald, utan at missa partur, sum broytir svar. Sýna før og eftir.',
          title: 'Skera tokenkostnað'
        },
        'cache-plan': {
          body: 'Designa cache fyri [call]: nøkkel, ugyldiggjøring, úreiðs risku og test, sum beint, at úreiður lesing ikki ger.',
          title: 'Legg ein cache inn'
        },
        'query-tuning': {
          body: 'Gera [query] skjótari og sýn planen áðrenn og eftir. Um planen ikki breytist, siggja so og stoppa.',
          title: 'Finstilla spyringina'
        },
        'bundle-size': {
          body: 'Forklár hvør gjørdi [bundle] voksi um [size] og fjerna hetta uttan at breyta atferð. Vís tann mun á stærðina.',
          title: 'Minska bundlein'
        },
        'set-tone': {
          body: 'Frá nú av svara í [tone, t.d. bein og stutt]. Halt kóða og commits á enskt.',
          title: 'Set tónin'
        },
        'set-format': {
          body: 'Svara við úrslitinum fyrst, síðan í mestað trí stuðarlínur. Ongin formáli, ongin samandragt at enda.',
          title: 'Set svarsformátið'
        },
        'define-boundaries': {
          body: 'Minstis reglarnar fyri hetta prosjekt: alltað [do this], aldri [do that]. Nýtt tey uttan at spyrja aftur.',
          title: 'Defina hvat skal og hvat skal ikki'
        },
        'remember-context': {
          body: 'Goymi hetta sum varanlegan samhengi: [fact]. Brúka tað í framtíðar setum uttan at spyrja.',
          title: 'Minstis samhengið'
        },
        'explain-my-style': {
          body: 'Les boðini mín síðani og lýst arbeðisstíl mínum í fimm punktum, og siga mér so hvørju tú eig at broyta til at passa hann.',
          title: 'Les stíl mín'
        },
        'release-checklist': {
          body: 'Skriva útgáguchecklistan fyri [version]: hvat er verifisert, hvat fer út, hvat er kunngjort, og hvat útløysir rollback.',
          title: 'Útgáguchecklisti'
        },
        'migration-plan': {
          body: 'Skriva flýtingarplanin fyri [change]: røða stiganna, hvat kann tryggja tveygildis keypt, og hvussu verðað hvør stigið.',
          title: 'Flýtingarplanur'
        },
        'test-plan': {
          body: 'Skriva testplanin fyri [feature]: tey tilfelli sum málta, eitt test fyri hvørt, og hvørja tú hevði skrivað fyst.',
          title: 'Testplanur'
        },
        'risk-register': {
          body: 'Listar vandatøkin fyri [plan] við sansi, ávirk og tann billigasti fyribyggjandi signal fyri hvørt.',
          title: 'Vandatøkaregister'
        },
        'rollback-plan': {
          body: 'Skriva rollbackplanin fyri [change]: nøggv stig til baka, hvør data skal varðveita, og hvussu á at próva at rollback virkaði.',
          title: 'Rollbackplanur'
        },
        'debug-repro': {
          body: 'Bygg ta minstu endurgerð av [bug] og vís at hon feilar. Eingin rætting fyrr enn endurgerðin er álítandi.',
          title: 'Bygg eina endurgerð'
        },
        'read-stacktrace': {
          body: 'Les hetta stakksporið, nevn fyrstu rammuna ið hoyrir okkum, og sig hvørja støðu kóðin var í á tí punkti.',
          title: 'Les stakksporið'
        },
        'flaky-test': {
          body: 'Finn út hví [test] er óstøðug: er tað tíð, deild støða ella umhvørvið? Greina frá prógvunum, og rætta so orsøkina.',
          title: 'Temj eina óstøðuga roynd'
        },
        'env-diff': {
          body: 'Ber saman umhvørvið har [thing] virkar við tað har tað feilar: versjónir, slóðir, umhvørvisbreytur, rættindi.',
          title: 'Ber umhvørvi saman'
        },
        'recover-state': {
          body: 'Henda støðan er brotin: [symptom]. Finn út hvat enn er heilt, tak eftirrit av tí, og rætta so við einum stigi ið kann sannpróvast í senn.',
          title: 'Endurheimta eina brotna støðu'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aðilar',
    running: 'Kørandi',
    stop: 'Stopp',
    dismiss: 'Henda',
    coding: {
      title: 'Virkandi tre',
      noBranch: 'Ekkert grein',
      detached: 'afskild',
      clean: 'Rens',
      review: 'Endurskoða',
      close: 'Loysa',
      openChanges: 'Opna breytingar',
      openFile: 'Opna fil',
      stage: 'Staðla',
      unstage: 'Fjarlægja staðla',
      stageAll: 'Staðla alt',
      viewAsTree: 'Skoða sum trey',
      viewAsList: 'Skoða sum lista',
      revert: 'Endursetja',
      revertAll: 'Endursetja alt',
      revertConfirm:
        'Gera frá hendi breytingar á hesi fíl og endursetja hana til innskráðrar ástand? Hetta kann ikki vera afturkast.',
      revertAllConfirm:
        'Gera frá hendi allar breytingar og endursetja fílur til innskráðrar ástand? Hetta kann ikki vera afturkast.',
      staged: 'Staðlað',
      noChanges: 'Engar breytingar',
      notRepo: 'Eitt git-repositor',
      noDiff: 'Engin diff til at vísa',
      scopeUncommitted: 'Óinnskráð',
      scopeBranch: 'Grein',
      scopeLastTurn: 'Síðsta samrøra',
      commit: 'Leggja á',
      commitAndPush: 'Leggja á og pusha',
      generateCommitMessage: 'Framleiða commit-løg',
      stopGenerating: 'Stoppa framleiðslu',
      createPr: 'Stoffa PR',
      openPr: 'Opna PR',
      ghMissing: 'Installera GitHub CLI (gh) og logg inn fyri at opna PR',
      agentShip: 'Bid OpenAmer um at opna PR',
      agentShipPrompt:
        'Skoða núverandi breytingar, leggja tær á við einum greinum conventional-commit-løgi, pusha greinina og opna pull request.',
      newBranch: 'Nýggj grein',
      changed: count => `${count} broytt`,
      ahead: count => `${count} frammanfyri`,
      behind: count => `${count} aftanfyri`,
      commitPlaceholder: 'Skilaboð (⌘↵ at goyma)',
      branchOffFrom: base => `Nýggj grein frá ${base}`,
      switchTo: branch => `Skift til ${branch}`,
      switchFailed: branch => `Kundi ikki skifta til ${branch}`,
      worktrees: 'Arbeiðstrø'
    },
    background: count => `${count} Bakgrund`,
    subagents: count => `${count} Undirumboð${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Uppgávur ${done}/${total}`,
    exit: code => `útganga ${code}`
  },
  updates: {
    applyStatus: {
      noReturn: 'Bakgrunnstøðurin kom ikki aftur á net. Uppdateringin kann vera ófullgerð — síggja bakgrunnstøðuna.',
      preparing: 'Uppdaterar backend…',
      pulling: 'Backend uppdaterar…',
      restarting: 'Backend endurtaka til at hlaða uppdateringina…',
      notAvailable: 'Oppdatering ikki tilgjøng fyri hendan backend.',
      failed: 'Backend uppdatering mislukknað.'
    },
    appErrors: {
      updateLocked:
        'Uppdatering broytt: ein annan OpenAmer-vindu ella ein terminal, ið keyrir openamer, heldur installeringu opna. Lat tað stansa og royna aftur.',
      updateFailed: 'Uppdateringin kom ikki til fullt. Orð ikki — eingin tap. Tú kanst royna aftur nú.'
    },
    stages: {
      idle: 'Fyrireikar…',
      prepare: 'Fyrireikar…',
      fetch: 'Takkar niður…',
      pull: 'Næstan klárt…',
      pydeps: 'Klárar…',
      update: 'Dagførir OpenAmer…',
      rebuild: 'Endurbygging av desktop app…',
      restart: 'Endurstartar OpenAmer…',
      done: 'Oppdatering fullførð',
      manual: 'Oppdater frá terminalin',
      guiSkew: 'Oppdater desktop appið',
      error: 'Oppdatering haldið'
    },
    checking: 'Leitar eftir uppdateringar…',
    checkFailedTitle: 'Kundi ikki hava uppdateringar',
    tryAgain: 'Prøv aftur',
    notAvailableTitle: 'Oppdatering ikki tilgjøng',
    unsupportedMessage: 'Hendan útgáva av OpenAmer kann ikki uppdaterast frá innan appin.',
    connectionRetry: 'Stilla sambandið og prøv aftur.',
    latestBody: 'Tú ert í nýjustu útgávuna.',
    latestBodyBackend: 'Backendið er í nýjustu útgávuna.',
    allSetTitle: 'Tú ert klár',
    availableTitle: 'Ný uppdatering tilgjøng',
    availableBody: 'Ein nýggja útgáva av OpenAmer er klár til at installera.',
    availableTitleBackend: 'Backend uppdatering tilgjøng',
    availableBodyBackend: 'Ein nýggjur útgáva av sambandi OpenAmer backend er klár til at installera.',
    availableBodyNoChangelog: 'Ein nýggjur útgáva er klár. Frøði upplýsingar ikki tilgjøng fyri hendan installasjón.',
    updateNow: 'Oppdater nú',
    maybeLater: 'Kanskje seinni',
    moreChanges: count => `+ ${count} fleiri broyting${count === 1 ? '' : 's'} innifalnar.`,
    manualTitle: 'Oppdater frá terminalin',
    manualBody:
      'Tú hevur installerað OpenAmer frá komandlinju, so uppdateringar keyrir eisini der. Kopíera hetta í terminalin:',
    manualPickedUp: 'OpenAmer vil taka upp nýggja útgávuna næst tú startar hana.',
    guiSkewTitle: 'Oppdater desktop appið',
    guiSkewBody:
      'Backendið var uppdaterað, men hendan desktop app pakkuna var ikki broytt. Uppdatera ella reinstallera OpenAmer desktop appið (di AppImage / .deb / .rpm) til at passa.',
    copy: 'Avrita',
    copied: 'Kopíerað',
    done: 'Fædd',
    applyingBody:
      'OpenAmer uppdatering tekur over í sínum egna vindu og opnar OpenAmer sjálvvirkandi når tað er klár. Vinaliga ikki opna OpenAmer sjálv meðan tað er uppdaterandi.',
    applyingBodyBackend:
      'Fremstunda backend er í at setta uppdateringina og vil endurtaka. OpenAmer vil sjálvvirkandi rekonektast når tað er aftur til at hava.',
    applyingClose: 'Títt vindu vil lokast meðan uppdatering keyrir, síðar vil OpenAmer opna seg sjálv.',
    errorTitle: 'Oppdatering fullførde ikki',
    errorBody: 'Ekkert áhyggju — eingin tap. Tú kanst prøva aftur nú.',
    notNow: 'Ekkert nú'
  },
  install: {
    stageStates: {
      pending: 'Í bið',
      running: 'Installerar',
      succeeded: 'Ferdig',
      skipped: 'Hoppað',
      failed: 'Miseyd'
    },
    oneTimeTitle: 'OpenAmer tørvar eina einganga-installering',
    installCommand: 'Install-kommando',
    copyCommand: 'Kopiera kommando',
    viewDocs: 'Síggja install-dokument',
    installTo: 'Vist installera til',
    retryAfterRun: 'Eg har keyrt tað — royna aftur',
    setupChoiceTitle: 'Set upp OpenAmer Desktop',
    setupChoiceDesc:
      'Tengdu hesi app til ein OpenAmer-gateway, tú hevur altíð keyrt, ella installer OpenAmer lokalt á hesi maskini.',
    connectExistingTitle: 'Tengdu til eksisterandi OpenAmer',
    connectExistingShort: 'Tengdu eksisterandi',
    connectExistingDesc:
      'Brúka ein fjartengda bakgrunnstøð við einu øktatoken ella browser-innskráning. Ein lokál installeringur startar ikki.',
    installLocalTitle: 'Installer OpenAmer lokalt',
    incompleteTokenTest: 'Skriva inn øktatoken før test.',
    testConnection: 'Testa samband',
    applyRemote: 'Geyma og tengja aftur',
    backToSetup: 'Til baka',
    failedTitle: 'Installation mislukkandi',
    settingUpTitle: 'Set upp OpenAmer Agent',
    finishingTitle: 'Fullføra',
    failedDesc:
      'Ein av installasjonstrinnunum mislukkandi. På Windows ger tað seg, um ein annan OpenAmer CLI- eller desktop-instans er í gangi. Stoppar allar kjørandi OpenAmer-instansir og prúa aftur. Skoðaðu detaljur neðrá ella desktop-loggen fyri fulla skrift.',
    activeDesc:
      'Hetta er ein ein-gongur uppsetning. OpenAmer-installerin lastar niður afhendingar og stillar upp tín maskini. Næstu startir skipar hetta stigin.',
    fetchingManifest: 'Hent installer manifest...',
    error: 'Villa',
    hideOutput: 'Goym installer-útgang',
    showOutput: 'Vís installer-útgang',
    noOutput: 'Einki útgang enn.',
    cancelling: 'Avbryta...',
    cancelInstall: 'Avbryta install',
    transcriptSaved: 'Fulla skrift lagrað til',
    copiedOutput: 'Kopíerað!',
    copyOutput: 'Kopíera útgang',
    reloadRetry: 'Endurloða og prúa aftur',
    unsupportedDesc: platform =>
      `Automatiserað fyrsta-útgáva install er ikki tilgjøng á ${platform} enn. Opna Terminal og keyra komanduna neðrá, síðar starta appin aftur. Næstu startir vil skipa hendan stegin.`,
    installLocalDesc: 'Niðurhal OpenAmer, skapa Python umhvørfið og keyra backend á hesi datavél.',
    localStartUnavailable: 'Lokale installering kundi ikki byrja. Endurtaka OpenAmer Desktop og prøv aftur.',
    remoteSetupTitle: 'Tengja til eksisterandi OpenAmer',
    remoteSetupDesc: 'Skriva inn gateway URL. OpenAmer Desktop vil kanna um tað krevur token ella browser innskriv.',
    remoteUrlTitle: 'Gátuvegur URL',
    remoteUrlDesc: 'Brúka grunn URL av OpenAmer gateway, inklusiv https:// tá fjarlæg.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kanna gateway autentisering...',
    probeError: 'Kundi ikki hava atkomma hendan OpenAmer gateway.',
    identityProvider: 'dið identity provider',
    authTitle: 'Autentisering',
    authNeedsOauth: provider => `Skriva inn við ${provider} før tú testar hendan gateway.`,
    authSignedIn: 'Browser innskriv fullførð.',
    connected: 'Tengd',
    signIn: 'Skriva inn',
    signInWith: provider => `Skriva inn við ${provider}`,
    enterUrlFirst: 'Skriva inn gateway URL fyrst.',
    signInIncomplete: 'Innskráingargluggin læt aftur áðrenn auðkenningin varð lokin.',
    tokenTitle: 'Sessjónsmerki',
    tokenDesc: 'Límdu sessjónsmerkið úr .env-fílu fjargáttarinnar.',
    pasteSessionToken: 'Límdu sessjónsmerki',
    incompleteSignInTest: 'Skrá inn áðrenn tú testar hesa OAuth-gátt.',
    testSucceeded: (baseUrl, version) => `Tengt við ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} av ${total} stigum lokið`,
    currentStage: stage => ` -- nú: ${stage}`,
    lines: count => `${count} linja${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini-Model',
        description: 'Umum tilgang til Google Gemini-Model'
      },
      xai: {
        short: 'Grok-Model',
        description: 'Umum tilgang til xAI Grok-Model'
      },
      local: {
        short: 'Sjálvvirkað',
        description:
          'Stilla OpenAmer til lokalt eller sjálvvirkt OpenAI-samsvarandi endpoint (vLLM, llama.cpp, Ollama, o.s.frv.)'
      },
      fireworks: {
        short: 'bein leið til modela-API',
        description: 'Bein atgong til modellar hýstir av Fireworks AI.'
      },
      openrouter: {
        short: 'ein lykill, margir modellar',
        description: 'Hýstir hundrað modellar aftan fyri ein lykil. Góður standardur til nýggja installeringar.'
      },
      openai: {
        short: 'GPT-flokksmodellar',
        description: 'Bein atgong til OpenAI-modellar.'
      }
    },
    backToSignIn: 'Til baka til innskrivni',
    getKey: 'Fá ein lykil',
    replaceCurrent: 'Skipta út núverandi gildi',
    pasteApiKey: 'Líma API-lykil',
    localApiKeyPlaceholder: 'API-lykil (valfrí — bara um endpointin krevur ein)',
    couldNotSave: 'Gat ikki lagraður innlogg.',
    connecting: 'Tengja',
    update: 'Uppdatera',
    flowSubtitles: {
      pkce: 'Opnar yvirvísara til innskrivni, síðar heldur áfram her',
      device_code: 'Opnar ein verifikasjónssíðu í yvirvísara — OpenAmer tengir sjálfkrafa',
      external: 'Skrá inn ein gong í terminal, síðar kom aftur til samrøður'
    },
    signInFailed: 'Innskrivning mislukkin. Reynir aftur.',
    pickDifferentProvider: 'Vel ein annan leverandør',
    authorizeThere: 'Leyfi OpenAmer hingað',
    chooseLater: 'Eg veli eitt veitaran seint',
    recommended: 'Viðmælt',
    connected: 'Tengt',
    featuredPitch: 'Eitt haldið, 300+ nýggir modellar — viðmælda leiðin at keyra OpenAmer',
    fireworksPitch: 'Bein leið til modela-API — nýggir modellar hýstir av Fireworks',
    openRouterPitch: 'Ein lykill, hundrað modellar — góður standardur',
    copyAuthCode: 'Kopiera autorisasjonskódan og lim hana inn fyri.',
    pasteAuthCode: 'Lim autorisasjonskódan inn',
    reopenAuthPage: 'Opna autorisasjonssíðuna aftan',
    reopenSignInPage: 'Opna innskráningarsíðuna aftan',
    waitingAuthorize: 'Bíðar eftir at tú autoriserar...',
    signedIn: 'Eg er skráður inn',
    reopenVerification: 'Opna verificationssíðuna aftan',
    copy: 'Kopiera',
    defaultModel: 'Vanligur modeli',
    freeTier: 'Ókyndingarstig',
    free: 'Ókyndingar',
    change: 'Broyta',
    startChatting: 'Byrja',
    headerTitle: 'Vit seta OpenAmer Agent upp',
    headerDesc: 'Teng ein módelveitara fyri at byrja at spjakka. Tey flestu valini taka eitt klikk.',
    preparingInstall:
      'OpenAmer er at vera liðugt við uppsetingina. Hetta tekur vanliga minni enn eina minuttu fyrstu ferð.',
    starting: 'OpenAmer byrjar…',
    lookingUpProviders: 'Leitar eftir veitarum...',
    collapse: 'Fald saman',
    otherProviders: 'Aðrir veitarar',
    haveApiKey: 'Eg havi ein API-lykil',
    startingSignIn: provider => `Innritan fyri ${provider} byrjar...`,
    verifyingCode: provider => `Staðfest kodað við ${provider}...`,
    connectedProvider: provider => `${provider} tengd`,
    connectedPicking: provider => `${provider} tengd. Velur smalstøð...`,
    signInWith: provider => `Skrái teg inn við ${provider}`,
    openedBrowser: provider => `Vit opnadu ${provider} í tínum browseri.`,
    autoBrowser: provider =>
      `Vit opnadu ${provider} í tínum browseri. Godkenn OpenAmer har, og tú verður tengd sjálvvirkt — einginging at kopiera ella pasta.`,
    externalPending: provider =>
      `${provider} skráir seg inn gjøgnum eiga CLI. Koyri hesa kommando í einum terminali, og vel síðan "Eg havi skráð meg inn":`,
    deviceCodeOpened: provider => `Vit opnadu ${provider} í tínum browseri. Slá hesa kodað inn har:`,
    pro: 'Fagligur',
    price: (input, output) => `${input} inn / ${output} út pr. Mtok`,
    docs: provider => `${provider} handbók`
  },
  billingBlock: {
    dismiss: 'Henda',
    titleOpenamer: 'Fekk ikki fleiri OpenAmer krediter',
    fallbackMessage: 'Talan hjá tær er uttøka. Legg til krediter at halda áfram.',
    openBilling: 'Opna greiðslu',
    addCredits: 'Legg til krediter',
    titleProvider: provider => `Engir kredittar eftir — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Goym síðublað',
    showSidebar: 'Vís síðublað',
    search: 'Leita',
    searchTitle: 'Leita í øktir, síður og atgerðir',
    swapSidebarSides: 'Skipta síðublaðarsíðurnar',
    swapSidebarSidesTitle: 'Skipta øktir og skráarvísar sider',
    hideRightSidebar: 'Goym høgre síðublað',
    showRightSidebar: 'Vís høgre síðublað',
    muteHaptics: 'Loym haptisk',
    unmuteHaptics: 'Loym haptisk aftur',
    openSettings: 'Opna stillingar',
    openStarmap: 'Opna minnisgraf',
    openKeybinds: 'Tastatøkur',
    layoutEditor: 'Layout ritari',
    layoutEditorTitle: 'Layout-redigerari — ⌘-klikk nullstillir layoutið',
    minimize: 'Minimera',
    maximize: 'Maksimera',
    closeWindow: 'Luta'
  },
  boot: {
    failure: {
      signedInTitle: 'Innskrátt',
      signedInMessage: 'Tenglar aftur til fjartengda gateway…',
      signInIncompleteTitle: 'Innskráning ófullkomin',
      signInIncompleteMessage: 'Login-vinduð lukkast før autentisering er fullførd.',
      signInFailed: 'Innskráning mislukkast',
      signInToRemoteGateway: 'Innskrá í fjartengda gateway',
      identityProvider: 'Dín identitets-tilveita',
      title: 'OpenAmer kunde ikki byrja',
      description:
        'Bakgrundsgáttin kom ikki upp. Royn eitt av endurvætingarstigunum niðanfyri. Ekkis hetta slettar tey chats ella stillingarnar tínar.',
      remoteTitle: 'Innskráning í fjarlæga gátt er neyðig',
      remoteDescription:
        'Setan á fjarlægu gáttini er útgulgin. Innskránast aftur fyri at sambandið skal endurvæðast. Ekkis hetta slettar tey chats ella stillingarnar tínar.',
      retry: 'Roya aftur',
      repairInstall: 'Viðgerð av installering',
      useLocalGateway: 'Brúka lokalu gátt',
      gatewaySettings: 'Stillingar fyri gáttina',
      back: 'Til baka',
      openLogs: 'Opna logg',
      repairHint: 'Viðgerðin rennar installeringina upp á nýggjum og kann taka nøkur minuttir á nýggjum eindarværi.',
      signOutAndSignIn: 'Útskráning og innskráning',
      remoteFailureHint:
        'Kanna URL-gáttina og innskráningina undir stillingar fyri gáttina, ella skift til lokalu gáttina.',
      hideRecentLogs: 'Skjul nýggj logg',
      showRecentLogs: 'Vís nýggj logg',
      remoteSignInHint: signInLabel =>
        `Loggar út úr savdau remote browser sesjunini, og opnar síðan ${signInLabel}. Brúka lokal gateway fyri at skifta til bundled backend í staðin.`,
      signInWithProvider: provider => `Logga inn við ${provider}`
    },
    ready: 'OpenAmer Desktop er klár',
    steps: {
      connectingGateway: 'Tengja til live desktop gateway',
      loadingSettings: 'Loysi OpenAmer stillingar',
      loadingSessions: 'Loysi nýliga øðrum øktir',
      startingDesktopConnection: 'Starta desktop samband',
      startingOpenAmerDesktop: 'Starta OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer bakgrunnsprosessur har farið út.',
      backgroundExitedDuringStartup: 'OpenAmer bakgrunnsprosessur har farið út meðan startin.',
      backendStopped: 'Bakendan er stoppaður',
      desktopBootFailed: 'Skrivstovurin startaði ikki',
      gatewayConnectionLost: 'Sambandið við gáttina mistið',
      gatewaySignInRequired: 'Innskráning í gátt er neyðig',
      ipcBridgeUnavailable: 'IPC-brúg er ikki tilgjengelig.'
    },
    desktopBootFailedWithMessage: message => `Desktop boot mislukkaði: ${message}`
  },
  assistant: {
    tool: {
      copyPath: 'Kopiera slóð',
      outputAlt: 'Útburður verkty',
      rawResponse: 'Óbeint svør',
      copyActivity: 'Kopieringsvirksemi',
      recoveredOne: 'Endurvist eftir 1 misheppnaðan skref',
      failedOne: '1 skref misheppnað',
      statusRunning: 'Í gongu',
      statusError: 'Feil',
      statusRecovered: 'Endurvist',
      statusDone: 'Liðugt',
      actions: {
        read: 'Lesa',
        reading: 'Lesur',
        opened: 'Opnað',
        opening: 'Opnar',
        failedToOpen: 'Kundi ikki opna',
        searched: 'Søkt',
        searching: 'Søkir',
        ran: 'Koyrt',
        running: 'Í gongu',
        ranCode: 'Koyrt kodu',
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Netbrýv',
        web: 'Net'
      },
      titles: {
        browser_click: {
          done: 'Klikkti á element á síðu',
          pending: 'Klikkir á element á síðu',
          pendingAction: 'Klikkir'
        },
        browser_fill: {
          done: 'Útfylti formfälti',
          pending: 'Fyldir formfälti',
          pendingAction: 'Fyldir'
        },
        browser_navigate: {
          done: 'Opnaði síðu',
          pending: 'Opnir síðu',
          pendingAction: 'Opnar'
        },
        browser_snapshot: {
          done: 'Tók mynd av síðu',
          pending: 'Tekur mynd av síðu',
          pendingAction: 'Tekur'
        },
        browser_take_screenshot: {
          done: 'Tók skjermmyndu',
          pending: 'Tekur skjermmyndu',
          pendingAction: 'Tekur'
        },
        browser_type: {
          done: 'Skrivaði á síðu',
          pending: 'Skrivar á síðu',
          pendingAction: 'Skrivar'
        },
        clarify: {
          done: 'Spurdi ein spurning',
          pending: 'Spyr ein spurning',
          pendingAction: 'Spyr'
        },
        cronjob: {
          done: 'Cron-arbeiði',
          pending: 'Planleggur Cron-arbeiði',
          pendingAction: 'Planlegging'
        },
        edit_file: {
          done: 'Rættaði fílu',
          pending: 'Rættar fílu',
          pendingAction: 'Rætting'
        },
        execute_code: {
          done: 'Koyrdi kotu',
          pending: 'Skriptgerð',
          pendingAction: 'Skriptgerð'
        },
        image_generate: {
          done: 'Framleiddi mynd',
          pending: 'Framleiðir mynd',
          pendingAction: 'Framleiðir'
        },
        list_files: {
          done: 'Listaðar skrár',
          pending: 'Listar skrár',
          pendingAction: 'Listar'
        },
        patch: {
          done: 'Bøtt skrá',
          pending: 'Bøtir skrá',
          pendingAction: 'Bøtir'
        },
        read_file: {
          done: 'Lisin skrá',
          pending: 'Lesur skrá',
          pendingAction: 'Lesur'
        },
        search_files: {
          done: 'Leitaðar skrár',
          pending: 'Leitar skrár',
          pendingAction: 'Leitar'
        },
        session_search_recall: {
          done: 'Leitaði í setusøgu',
          pending: 'Leitar í setusøgu',
          pendingAction: 'Leitar'
        },
        terminal: {
          done: 'Koyrdi skipan',
          pending: 'Koyrir skipan',
          pendingAction: 'Koyrir'
        },
        todo: {
          done: 'Dagførde uppgávur',
          pending: 'Dagførir uppgávur',
          pendingAction: 'Dagførir'
        },
        vision_analyze: {
          done: 'Greinaði mynd',
          pending: 'Greinar mynd',
          pendingAction: 'Greinir'
        },
        web_extract: {
          done: 'Les vefsíðu',
          pending: 'Lesur vefsíðu',
          pendingAction: 'Lesur'
        },
        web_search: {
          done: 'Leitaði á vefnum',
          pending: 'Leitar á vefnum',
          pendingAction: 'Leitar'
        },
        write_file: {
          done: 'Rættaði fílu',
          pending: 'Rættar fílu',
          pendingAction: 'Rættar'
        }
      },
      code: 'Kóði',
      copyCode: 'Avrita kóða',
      renderingImage: 'Framstilla mynd',
      copyOutput: 'Avrita úttak',
      copyCommand: 'Avrita kommandu',
      copyContent: 'Avrita innihald',
      copyUrl: 'Avrita URL',
      copyResults: 'Avrita úrslit',
      copyQuery: 'Avrita fyrirspurning',
      copyFile: 'Avrita fílu',
      recoveredMany: count => `Endurheimt eftir ${count} miseydnað stig`,
      failedMany: count => `${count} stig miseydnaðust`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Koyrir ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Koyrir ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Ladar sessión',
      showEarlier: 'Vís fyrri boðskapar',
      loadingResponse: 'OpenAmer ladar svar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Hugsar',
      today: time => `Í dag, ${time}`,
      yesterday: time => `Í gjár, ${time}`,
      copy: 'Avrita',
      refresh: 'Endurnýta',
      moreActions: 'Fleirit actions',
      branchNewChat: 'Grein í nýggjum chat',
      dismissError: 'Vísilka feil',
      readAloudFailed: 'Upplestur miseydnaðist',
      preparingAudio: 'Fyrireikar ljóð...',
      stopReading: 'Steðga upplestri',
      readAloud: 'Les upp',
      editMessage: 'Rætta boð',
      expandMessage: 'Víðka boð',
      scrollToBottom: 'Skrulla til botns',
      stop: 'Steðga',
      restorePrevious: 'Endurheimt fyrri kontrolstøðu',
      restoreCheckpoint: 'Endurheimt kontrolstøðu',
      restoreFromHere: 'Endurheimt kontrolstøðu — koyr aftur frá hesum fyrispurningi',
      restoreTitle: 'Endurheimta til hesa kontrolstøðu?',
      restoreBody:
        'Alt eftir hendan fyrispurning verður tikið burt úr samrøðuni, og fyrispurningurin koyrir aftur hiðani.',
      restoreConfirm: 'Endurheimt & koyr aftur',
      restoreNext: 'Endurheimt næstu kontrolstøðu',
      goForward: 'Far fram',
      sendEdited: 'Send broytta boðskap',
      attachingFile: 'Festar…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gáttin er ikki sambundin',
      sendFailed: 'Kundi ikki senda samtykkissvar',
      run: 'Koyr',
      command: 'Skipan',
      moreOptions: 'Fleiri samtykkisvalmøguleikar',
      allowSession: 'Loyv hesi økt',
      alwaysAllowMenu: 'Loyv altíð…',
      jumpToApproval: 'Samtykki krevst',
      reject: 'Nokta',
      alwaysTitle: 'Loyva altíð hesi skipan?',
      alwaysDescription: pattern =>
        `Hetta leggur mynstrið “${pattern}” í tína varandi loyvislistu (~/.openamer/config.yaml). OpenAmer spyr ikki aftur um skipanir sum hesa — hvorki í hesi setu ella nakari seinni.`,
      alwaysAllow: 'Loyva altíð'
    },
    clarify: {
      notReady: 'Beiðni um greiðing er ikki klár enn',
      gatewayDisconnected: 'OpenAmer-gáttin er ikki tengd',
      sendFailed: 'Kundi ikki senda svar um greiðing',
      loadingQuestion: 'Innlesur spurning…',
      other: 'Annað (skriva títt svar)',
      placeholder: 'Skriva títt svar…',
      skip: 'Loyp um',
      skipped: 'Loypt um',
      continueLabel: 'Halt fram',
      lateAnswer: (question, choice) => `Sv: "${question}" — mítt svar: ${choice}`,
      lateAnswerTip: 'Skriva hetta svarið sum eftirfylgjandi boð',
      lateAnswerHint: 'Hetta ákallið bíðar ikki longur. Vel ein valmøguleika at skriva tað sum eftirfylgjandi boð.'
    }
  },
  ui: {
    pagination: {
      previous: 'Fyrri',
      previousAria: 'Gá til fyrri síðu',
      next: 'Næsta',
      nextAria: 'Gá til næstu síðu',
      label: 'síðuskipting'
    },
    sidebar: {
      title: 'Sidebalk',
      description: 'Vísir mobil-sidebalkin.',
      toggle: 'Umskipt sidebalk'
    },
    search: {
      clear: 'Strika leiting'
    }
  },
  modelPicker: {
    title: 'Skrifa um model',
    current: 'núverandi:',
    unknown: '(óekkt)',
    search: 'Síkja veitarar og modellar...',
    noModels: 'Ongin modellar fundu.',
    addProvider: 'Leggja veitarum við',
    loadFailed: 'Kunde ikki hlaða inn modellar',
    noAuthenticatedProviders: 'Ongin veitarar við autentikering.',
    proNeedsSubscription: 'Pro-modellar krevja eitt gjaldalt OpenAmer-hald.',
    free: 'Ókyndingar',
    freeTier: 'Ókyndingarstig',
    priceTitle: 'Inn- og útgongspris per milljón tokens',
    wasPrice: 'var',
    pro: 'Fagligur'
  },
  preview: {
    console: {
      title: 'Forsøgskonsol',
      sendToChat: 'Send til chat',
      copySelected: 'Kopiera valið til kleypaborð',
      copyAll: 'Kopiera alt til kleypaborð',
      copy: 'Kopiera',
      clear: 'Rydda',
      empty: 'Engin konsolboðin enn.',
      promptHeader: 'Forsøgskonsol:',
      sentTitle: 'Send til chat',
      deselect: 'Avvel',
      select: 'Vel',
      copyFailed: 'Kundi ikki kopiera konsol-útgávuna',
      copyEntry: 'Kopiera hetta',
      sendEntry: 'Send hetta til chat',
      messages: count => `${count} konsoluboð`,
      resize: 'Endra stórleika á fyriskoðun',
      selected: count => `${count} vald`,
      sentMessage: count => `${count} loggførsla${count === 1 ? 'y' : 'ies'} løgd til skrivifeltið`
    },
    web: {
      appFailedToBoot: 'Forsøysappan fekk atsaka í gongu',
      serverNotFound: 'Serverin ikki funnin',
      failedToLoad: 'Forsøgið fekk atsaka í at løsa inn',
      tryAgain: 'Trey nýggjur',
      restarting: 'OpenAmer er í gongu við at enda upp...',
      askRestart: 'Bid OpenAmer um at endurbyrja serverin',
      restartingTitle: 'Endar upp forsoysserverin',
      restartingMessage: 'OpenAmer arbeðir í bakground. Fylg forsøgskonsolin við framdrætt.',
      restartFailed: 'Endurbyrjan av serverini fekk atsaka',
      hideConsole: 'Skjøla forsøgskonsol',
      showConsole: 'Vís forsøgskonsol',
      hideDevTools: 'Skjøla forsoys DevTools',
      openDevTools: 'Opna forsoys DevTools',
      unknownError: 'Ókent villu',
      restartedTitle: 'Forsøysserverin endaði upp',
      reloadingNow: 'Løsi forsøyið upp nú.',
      restartFailedTitle: 'Endurbyrjan av forsøysserverini fekk atsaka',
      restartFailedMessage: 'OpenAmer kunde ikki endurbyrja serverin.',
      stillWorking:
        'OpenAmer arbeðir enn, men úrslit av endurbyrjan er ikki komið enn. Serverommælið kann vera í gongu á framsíðuni.',
      workspaceReloading: 'Arbeidsøkið broytt, løsi forsøyið upp',
      moduleMimeDescription:
        'Modulscript eru serverað við tevri MIME-típi. Hetta merkir vanliga at ein statisk filserver serverar eina Vite/React-app í staðin fyri verkið eigin devserver.',
      unreachableDescription: 'Forsøyssíðan kunde ikki nálast.',
      fallbackTitle: 'Forsøy',
      lookingRestart: taskId => `OpenAmer leitar eftir einum fyriskoðunar-serveri at endurstarta (${taskId})`,
      startRestartFailed: message => `Kundi ikki starta endurstart av serveri: ${message}`,
      finishedRestarting: message =>
        `OpenAmer er liðugt við at endurstarta fyriskoðunar-serverin${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Endurstart av serveri mislukkaði: ${message}`,
      fileChanged: url => `Fíla broytt, endurladar fyriskoðun: ${url}`,
      filesChanged: (count, url) => `${count} fílubroytingar, endurlesur forskoðan: ${url}`,
      watchFailed: message => `Kundi ikki fylgja fyriskoðunar-fílu: ${message}`,
      loadFailedConsole: (code, message) => `Lading mislukkaði${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Opna ${url}`
    },
    tab: 'Forskoðan',
    closeTab: label => `Stong ${label}`,
    closeOthers: 'Stong onnur',
    closeToRight: 'Stong til høgru',
    closeAll: 'Stong øll',
    closePane: 'Stong forskoðanarrúðu',
    loading: 'Forskoðan verður lødd',
    unavailable: 'Forskoðan ikki tøk',
    opening: 'Opnar...',
    hide: 'Fjal',
    openPreview: 'Opna forskoðan',
    openInBrowser: 'Opna í kaga',
    linkHint: '⌘/Ctrl-klikk fyri forskoðanarglugga',
    sourceLineTitle: 'Klikk fyri at velja · shift-klikk fyri at víðka · draga til skrivirúm',
    source: 'KELDA',
    renderedPreview: 'FORSKOÐAN',
    diff: 'MUNUR',
    unknownSize: 'ókend stødd',
    binaryTitle: 'Hetta sær út sum ein binær fíla',
    binaryBody: label => `At forskoða ${label} kann vísa ólesiligan tekst.`,
    largeTitle: 'Henda fílan er stór',
    largeBody: (label, size) => `${label} er ${size}. OpenAmer vísir bert fyrstu 512 KB.`,
    previewAnyway: 'Forskoða kortini',
    truncated: 'Vísir fyrstu 512 KB.',
    noInlineTitle: 'Ongin forskoðan í linjuni',
    noInlineBody: mimeType => `${mimeType || 'This file type'} kann enn verða nýtt sum samhengi.`,
    edit: 'Broyt',
    editing: 'Ritstýring',
    unsavedChanges: 'Ógoymdar broytingar',
    saveFailed: message => `Kundi ikki goyma: ${message}`,
    diskChangedTitle: 'Fílan broyttist á diski',
    diskChangedBody:
      'Henda fílan broyttist síðan tú opnaði hana. Yvurskriva hana við tínari útgávu, ella vraka tínum broytingum og endurlesa?',
    overwrite: 'Yvirskriva',
    discardReload: 'Kasta & endurlada'
  },
  zones: {
    showHeader: 'Vís høvd',
    hideHeader: 'Skjøla høvd',
    minimize: 'Minimer',
    restore: 'Endurstilla',
    closeRunningTitle: 'Loka fíl í gongu?',
    closeRunningBody:
      'Hesin chat er enn í gongu (ella bíðar eftir innputinið þitt). At loka fílunum skjølir hana — gongin heldur framdrætt sínum og kann opnaast aftan frá sidebardin.',
    closeRunningConfirm: 'Loka fíl',
    closeOthers: 'Loka øðrum',
    closeToRight: 'Loka til høgra',
    closeAll: 'Loka allan',
    newSessionTab: 'Ný sessións-fløgg',
    split: dir => `Klyvja ${dir}`,
    move: dir => `Flytja ${dir}`,
    dirUp: 'upp',
    dirDown: 'niður',
    dirLeft: 'vinstri',
    dirRight: 'høgri',
    pluginDisabled: pluginId => `Plugin "${pluginId}" er oviklað`,
    pluginDisabledBody: 'Virkja tað aftur undir Stillingar → Plugins fyri at fáa r tínan aftur.',
    missingPane: paneId => `manglandi rúm: ${paneId}`,
    editTitle: 'Útsetningar',
    editHint: 'Vel ein útsetning, ella drag rúm millum zonur. Høgrismúka ei zonu fyri at klyvja.',
    reset: 'Endurstilla',
    templates: 'Mál',
    custom: 'Tillagað',
    newGridLayout: 'Nýt grid-útsetning',
    saveCurrentAs: 'Vinna núverandi uppseting sum mál',
    nameLayoutPlaceholder: 'Nevna hesi útsetningina…',
    deletePreset: name => `Sletta ${name}`,
    zoneEditorTitle: 'Zonu-redigering',
    editorHintPre: 'klikka fyri at klyvja · ',
    editorHintPost: 'snýr linjuni · drag yvir zonur fyri at sameina · drag felldu kantar fyri at endra stórleika',
    templateColumns: 'Kolumnur',
    templateRows: 'Røðir',
    templateGrid: 'Rist',
    templatePriority: 'Prioritet',
    zoneTag: index => `øki ${index}`,
    mergeZones: count => `Sameina ${count} zonur`,
    customZoneName: count => ` Sérstøð ${count}-zonu`,
    layoutNamePlaceholder: fallback => `Heiti á útsetning (${fallback})`,
    saveApply: 'Vinna & brúka',
    notExpressible: 'hesi uppsetingin er samantvinnað (pinwheel) — kann ikki lýsast sum klyvjaðu rúm enn',
    zoneCount: count => `${count} øki`
  },
  desktop: {
    resumeStrandedTitle: 'Kundi ikki hlaða upp hetta skeiðið',
    resumeStrandedBody:
      'Tengingin við skeiðið feilaði, og automatiskar endurtýningar gábu upp. Kannað um gatewayin kørir, og roynd so ein.',
    resumeRetry: 'Endurtýna',
    nothingToBranch: 'Ekkja at greina frá',
    branchNeedsChat: 'Byrja ellaur halda fram chat áðrenn du greinir frá.',
    sessionBusy: 'Skeiðið upptilt',
    branchStopCurrent: 'Stoppa nýggju rundu áðrenn du greinir henda chat.',
    branchNoText: 'Hetta boðið hevur eingin tekst at greina frá.',
    branchFailed: 'Greining frá feilaði',
    deleteFailed: 'Sletting feilaði',
    archived: 'Í arkiv',
    archiveFailed: 'Arkivering feilaði',
    cwdChangeFailed: 'Byrting av arbeidisstøð feilaði',
    cwdStagedTitle: 'Arbeidisstøð staðfest',
    cwdStagedMessage: 'Restart desktop-backendin fyri at nýta cwd-endringarnar í hetta virkiða skeiðið.',
    modelSwitchFailed: 'Skipt um model feilaði',
    sessionExported: 'Skeið útfløgvd',
    sessionExportFailed: 'Kundi ikki útfløgva skeiðið',
    imageSaved: 'Myndin er goldin',
    downloadStarted: 'Niðurhal byrjað',
    restartToUseSaveImage: 'Restart OpenAmer Desktop fyri at nýta Goyma mynd.',
    restartToSaveImages: 'Restart OpenAmer Desktop fyri at goyma myndir',
    imageDownloadFailed: 'Niðurhal av mynd feilaði',
    openImage: 'Opna mynd',
    downloadImage: 'Niðurhal mynd',
    savingImage: 'Goymi mynd',
    imagePreviewFailed: 'Forhending av mynd feilaði',
    imageAttach: 'Hengja mynd',
    imageWriteFailed: 'Kundi ikki skriva mynda til disk.',
    imageAttachFailed: 'Henging av mynd feilaði',
    attachImages: 'Hengja myndir',
    clipboard: 'Burtaklemma',
    noClipboardImage: 'Eingin mynd fannst í burtaklemmuni',
    clipboardPasteFailed: 'At seta inn úr burtaklemmu feilaði',
    dropFiles: 'Leggja filer',
    handoff: {
      pickPlatform: 'Vel eitt endal',
      timedOut: 'Tíðar svartaði á at bíta eftir gateway. Er `openamer gateway` kørir?',
      success: platform => `Overført til ${platform}. Áterupphev hvar sum helst.`,
      systemNote: platform => `↻ Overført til ${platform} — återupphev hvar sum helst.`,
      failed: error => `Overføring misstóðst: ${error}`
    },
    audioReadFailed: 'Kundi ikki lesa upptikið ljóð',
    sessionUnavailable: 'Setan er ikki tøk',
    createSessionFailed: 'Kundi ikki stovna eina nýggja setu',
    promptFailed: 'Fyrispurningur miseydnaðist',
    providerCredentialRequired: 'Legg eitt prógv frá veitara afturat, áðrenn tú sendir títt fyrsta boð.',
    emptySlashCommand: 'tóm skástskommando',
    desktopCommands: 'Skrivbordskommandoir',
    skillCommandsAvailable: count => `${count} førleikakommandoir til taks.`,
    warningLine: message => `ávaring: ${message}`,
    yoloArmed: 'YOLO virkjað fyri hetta spjallið',
    yoloOff: 'YOLO sløkt',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} fyri hesa setuna`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kundi ikki skifta YOLO',
    profileStatus: current =>
      `Profilur: ${current}. Brúka /profile <name> ella "Nýggj seta"-valið at byrja eitt spjall í øðrum profili.`,
    unknownProfile: 'Ókendur profilur',
    noProfileNamed: (target, available) => `Eingin profilur eitur "${target}". Til taks: ${available}`,
    newChatsProfile: name => `Nýir chattar fara at brúka profilin ${name}.`,
    setProfileFailed: 'Misstóðst at seta profil',
    sttDisabled: 'Tala-til-tekstur er oviklaður í stillingunum.',
    stopFailed: 'Stoppan misstóðst',
    regenerateFailed: 'Endurtøkan misstóðst',
    editFailed: 'Reyting misstóðst',
    resumeFailed: 'Áteruppheving misstóðst',
    branchTitle: n => `Klahvørsl: Grein #${n}`
  },
  errors: {
    genericFailure: 'Nakað gekk mis',
    boundaryTitle: 'Nakað brýt í grunninum',
    boundaryDesc: 'Síggin feil í eina serit upp. Ditt chat og tínar stillingar eru trygg.',
    reloadWindow: 'Endurlest glugga',
    openLogs: 'Opna loggar'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering virkar — remote display funneð (${reason}). GPU acceleration er sløkt fyri at sleppa undan flakkari.`
  },
  artifacts: {
    search: 'Leita eftir artefaktum...',
    refresh: 'Endurles artefaktir',
    refreshing: 'Endurlesur artefaktir',
    indexing: 'Indekserar nýggjar setu-artefaktir',
    tabAll: 'Alt',
    tabImages: 'Myndir',
    tabFiles: 'Fílur',
    tabLinks: 'Leinkjur',
    noArtifactsTitle: 'Eingi artefakt funnin',
    noArtifactsDesc: 'Framleiddar myndir og fíluúttak verða víst her, tá ið setur framleiða tey.',
    failedLoad: 'Artefakt kundu ikki innlesast',
    openFailed: 'Opning miseydnaðist',
    itemsImage: 'myndir',
    itemsLink: 'leinkjur',
    itemsFile: 'fílur',
    itemsGeneric: 'lutir',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} av ${total}`,
    goToPage: (itemLabel, page) => `Far til ${itemLabel} síðu ${page}`,
    colTitleLink: 'Leinkjutittul',
    colTitleFile: 'Navn',
    colTitleDefault: 'Tittul / navn',
    colLocationLink: 'URL',
    colLocationFile: 'Slóð',
    colLocationDefault: 'Staðseting',
    colSession: 'Seta',
    kindImage: 'mynd',
    kindFile: 'fílur',
    kindLink: 'leinkja',
    chat: 'Kjak',
    copyUrl: 'Avrita URL',
    copyPath: 'Avrita slóð'
  },
  modelVisibility: {
    title: 'Modellar',
    search: 'Leita eftir modellum',
    noAuthenticatedProviders: 'Einki innskráðir úrræðir.',
    addProvider: 'Leggja við úrræði…'
  },
  shell: {
    windowControls: 'Gluggastýringar',
    paneControls: 'Pane-stýringar',
    appControls: 'App-stýringar',
    modelMenu: {
      search: 'Leita eftir modellum',
      noModels: 'Einki modellir funnir',
      editModels: 'Breyta modellum…',
      refreshModels: 'Endurloða modellir',
      fast: 'Flýt'
    },
    modelOptions: {
      noOptions: 'Einki valkostir fyri hendan modell',
      options: 'Valmøguleikar',
      thinking: 'Tæknar',
      fast: 'Flýt',
      effort: 'Átak',
      minimal: 'Minimalt',
      low: 'Lítill',
      medium: 'Miðlungs',
      high: 'Høgt',
      xhigh: 'Surt høgt',
      max: 'Maks',
      ultra: 'Súper',
      updateFailed: 'Model valkostur uppdatering mislukkandi',
      fastFailed: 'Flýt-líking uppdatering mislukkandi'
    },
    gatewayMenu: {
      gateway: 'Gátt',
      connected: 'Tengd',
      connecting: 'Tengja',
      offline: 'Ótengdur',
      inferenceReady: 'Túgvalur klár',
      inferenceNotReady: 'Túgvalur ikki klár',
      checkingInference: 'Stigning av túgvalur',
      disconnected: 'Tengd ikki',
      openSystem: 'Opna systemspjal',
      connection: label => `Tenging: ${label}`,
      recentActivity: 'Nýliga virkni',
      viewAllLogs: 'Skoða øll loggar →',
      messagingPlatforms: 'Messaging plattformer'
    },
    approvalMode: {
      title: 'Godkendslur mód',
      ariaLabel: mode => `Godkendslur mód: ${mode}`,
      manual: 'Handvirkt',
      manualDescription: 'Spørg før atgerðir sum krevja godkendsla',
      smart: 'Klók',
      smartDescription: 'Skoða atgerðir sjálvvirk og spurgur við behov',
      off: 'Af',
      offDescription: 'Kør utan godkendslur spurningar'
    },
    statusbar: {
      unknown: 'ókenna',
      restart: 'starta aftur',
      update: 'uppdatering',
      updateInProgress: 'Uppdatering í gang',
      commitsBehind: (count, branch) => `${count} frambæri ${count === 1 ? '' : 's'} aftan fyri ${branch}`,
      desktopVersion: version => `OpenAmer skriviborð v${version}`,
      backendVersion: version => `Bakendi v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fjarstýring: ${host}`,
      connectionCloud: host => `Ský: ${host}`,
      connectionCloudTooltip: host => `Tengd til OpenAmer Cloud at ${host} · klikk til at stýra`,
      connectionSshTooltip: host => `Tengd over SSH til ${host} · klikk til at stýra`,
      connectionRemoteTooltip: host => `Tengd til fjartengda backend ${host} · klikk til at stýra`,
      backendLabel: version => `bakendi v${version}`,
      commit: sha => `innlegging ${sha}`,
      branch: branch => `grein ${branch}`,
      closeCommandCenter: 'Lukk Command Center',
      openCommandCenter: 'Opna Command Center',
      showTerminal: 'Vís terminal',
      hideTerminal: 'Goym terminal',
      gateway: 'Gátt',
      gatewayReady: 'klár',
      gatewayNeedsSetup: 'krevur uppseting',
      gatewayChecking: 'kannar',
      gatewayConnecting: 'knytur samband',
      gatewayOffline: 'uttan samband',
      gatewayRestarting: 'endurstartar…',
      gatewayTitle: 'Støða hjá OpenAmer-ályktanargátt',
      agents: 'Agentar',
      closeAgents: 'Lat agentar',
      openAgents: 'Opna agentar',
      subagents: count => `${count} undiragent${count === 1 ? '' : 's'}`,
      failed: count => `${count} miseydnað`,
      running: count => `${count} koyrir`,
      cron: 'Tíðarplan',
      openCron: 'Opna tíðarplanarbeiðir',
      webhooks: 'Vevkrókar',
      openWebhooks: 'Opna vevkrókar',
      starmap: 'Minnisgraf',
      openStarmap: 'Opna minnisgraf',
      turnRunning: 'Í gangi',
      currentTurnElapsed: 'Liðin tíð í verandi umfari',
      contextUsage: 'Samhengisnýtsla',
      contextUsagePanel: {
        categories: {
          conversation: 'Samrøða',
          mcp: 'MCP',
          memory: 'Minni',
          rules: 'Reglur',
          skills: 'Førleikar',
          subagent_definitions: 'Skilgreiningar av undiragentum',
          system_prompt: 'Kerfispmt',
          tool_definitions: 'Tólskilnaðir'
        },
        empty: 'Ongin samhengisgøgn enn',
        loading: 'Hleður sundurliðing…',
        percentFull: percent => `${percent}% Fullt`,
        title: 'Samhengisnýtsla',
        tokenSummary: (used, max) => `${used} / ${max} tekin`
      },
      openContextUsage: 'Opna lýsing av samhengisnýtslu',
      session: 'Sessión',
      runtimeSessionElapsed: 'Tíð síðan runtime sessión byrjaði',
      yoloOn:
        'YOLO tændt — sjálvvirkt góðkenning av vandaligum boðum. Klikka fyri at slökkva. Shift+klikka skiftir heilt',
      yoloOff: 'YOLO sløkt — klikka fyri at góðkenna vandalig boð sjálvvirkt. Shift+klikka skiftir heilt',
      modelNone: 'eingin',
      noModel: 'Eingin modell',
      switchModel: 'Skift modell',
      openModelPicker: 'Opna modellval',
      modelPinned: 'fest av tær; nýggjar samrøður brúka hetta í stað sjálvvalsins í Innstillingum',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Høgri síðustika',
    panelsAria: 'Panelar í høgri síðustiku',
    files: 'Fílskipan',
    terminal: 'Terminalur',
    noFolderSelected: 'Eingin mappa vald',
    changeCwdTitle: 'Broyt arbeiðsmappu',
    remotePickerTitle: 'Vel fjartøka mappu',
    remotePickerDescription: 'Kanna mappur á tengda bakendanum.',
    remotePickerSelect: 'Vel mappu',
    folderTip: cwd => `${cwd} — trýst at broyta mappu`,
    openFolder: 'Opna mappu',
    refreshTree: 'Endurles træ',
    collapseAll: 'Fell allar mappur saman',
    previewUnavailable: 'Forskoðan ikki tøk',
    couldNotPreview: path => `Kundi ikki forskoða ${path}`,
    noProjectTitle: 'Eingin verkætlan',
    noProjectBody: 'Opna eina verkætlan at kanna fílur og endurskoða broytingar.',
    noProjectOpen: 'Eingin verkætlan opin',
    noDiffs: 'Ongin munur',
    unreadableTitle: 'Ólesandi',
    unreadableBody: error => `Kundi ikki lesa hesa mappuna (${error}).`,
    emptyTitle: 'Tóm',
    emptyBody: 'Hendan mappan er tóm.',
    treeErrorTitle: 'Villa í træi',
    treeErrorBody: 'Fílutræið fekk villu við at vísa hesa mappuna.',
    tryAgain: 'Royn aftur',
    loadingTree: 'Løður fílutræ',
    loadingFiles: 'Løður fílur',
    terminalHide: 'Fjal terminalin',
    terminalsAria: 'Terminalar',
    terminalNew: 'Nýtt terminal',
    terminalCloseOthers: 'Stong onnur',
    terminalCloseAll: 'Stong øll',
    addToChat: 'Legg í kjatt'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gáttin er ikki tengd',
    sudoSendFailed: 'Kundi ikki senda sudo-loyniorð',
    secretSendFailed: 'Kundi ikki senda loyndarmál',
    sudoTitle: 'Umsitaraloyniorð',
    sudoDesc:
      'OpenAmer hevur tørv á tínum sudo-loyniorði fyri at koyra eina skipan við serrættindum. Tað verður bert sent til tann lokala agentin hjá tær.',
    sudoPlaceholder: 'sudo-loyniorð',
    secretTitle: 'Loyndarmál kravt',
    secretDesc: 'OpenAmer hevur tørv á einum innloggingarprógvi fyri at halda fram.',
    secretPlaceholder: 'loyndarmálsvirði'
  },
  menu: {
    file: 'Fíla',
    view: 'Vísing',
    agent: 'Umboðsmaður',
    help: 'Hjálp',
    newSession: 'Ný sesjun',
    settings: 'Stillingar',
    sidebar: 'Síðulista',
    fileBrowser: 'Fílabrowsari',
    layoutEditor: 'Layout-redigerari',
    skills: 'Førleikar',
    cron: 'Planlaðir uppgávir',
    profiles: 'Profilir',
    agents: 'Agentar',
    artifacts: 'Artefaktir',
    keybinds: 'Lyklastuttur',
    about: 'Um OpenAmer',
    search: 'Leita',
    language: 'Mál',
    theme: 'Tema',
    themeLight: 'Lýst',
    themeDark: 'Myrkt',
    themeSystem: 'Skipan'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agentur er til reiðar.',
          'Hvat skal vit byggja í dag?',
          'Byrja hvar sum helst.',
          'Títt arbeiðsrum, ein prompt burtur.',
          'Til reiðar tá tú ert.'
        ],
        bodies: [
          'Still eina spurning, set inn ein feil, ella vís mér eina repo. Eg kann lesa koda, koyra tól og hjálpa tær at senda út.',
          'Lýs uppgávuna við tínum egnum orðum. Eg vel rættu tólini, greiði frá plani mínum og spyr áðrenn eg geri vágnandi stig.',
          'Set inn ein fíltilvísing, ein traceback, ella eina røfta hugsan. Eg kann granska, mæla næstu stig og tryggja at alt kannst endurgeraðast.',
          'Leita í repo, reyta fíler, koyra próv, opna PRs. Seið mær málið og eg rør við tøkniligu partinum.',
          'Skriva uppgávu, spurning ella koda-stykki. Eg minnist sessjónina, vísi til keldurnar og stansa fyri at spyrja tá eg eri óviss.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ hvat skal vit hacka?',
          '*strekkir seg* til reiðar at koda, nya',
          'mrrp! ný sessjón opnað',
          'hala uppi, klórini inni',
          'nyaaa~ openamer meldar frá'
        ],
        bodies: [
          'set inn eina fíl, rør við einum bug, ella kasta mær eina repo. eg skal kasta meg yvir feilandi próv og lata rein diff, nyan~',
          'lýs uppgávuna. eg skal lapa, próva og purra yvir tínum PR. varsamt - eg bita í ónotaðar imports!',
          'gev mær eitt mál og eg skal jaga tað gjøgnum koda-basan. les, reytar, koyrar - alt við einum rørandi hala.',
          'set inn ein feil ella ein plan. eg debugga sum eg jagi: hljóðlaust, grundigt, við tí og tjaðum zoomie.',
          'seið orðið og eg skal lesa tínar fíler, koyra tínar próv og kurla meg upp í tínari grein við einum reinum commit.'
        ]
      },
      concise: {
        headlines: ['Til reiðar.', 'Venta á input', 'Far.', 'Standa til reiðar', 'Títt dróg'],
        bodies: [
          'Lýs uppgávuna. Eg geri tað.',
          'Set inn koda, feil ella eit mál. Stutt svar, skjótar reytingar.',
          'Spyr. Eg les fíler, koyri próv, sendi lapa. Ongin óumsóttur tekstur.',
          'Ein linja er nóg. Eg útvíka bara tá tað skiptir máli.',
          'Kommando, spurning ella fíltilvísing. Eg rør við restini.'
        ]
      },
      creative: {
        headlines: [
          'Ein tóm repo, ein ventandi markør',
          'Nýt lærret, varmur compiler',
          'Lat okkum gera okkurt',
          'Ný fíl, nýjar møguleikar',
          'Musan er lapað inni'
        ],
        bodies: [
          'Hvat skulu vit byggja? Set inn eina hugsan, ein hálv-brotin funksjón ella ein draum. Eg skal teikna tað upp.',
          'Gev mær ein gneisti - ein feature, ein refactor, ein villur prototype - og eg skal gera tað til koda sum tú kanst koyra.',
          'Lýs uti tað sum ikki finst enn. Eg skal draga próv, fíler og API-ar inn í eitt virkandi utkast.',
          'Komi við eini hugsan, ikki einum spec. Vit kunnu prototype skjótt, fíngera seinni og skriva heimin om í margina.',
          'Seið mær hvat tú jagar. Eg skal remixa dømi, adapta stykki og lata ein reinan commit eftir mær.'
        ]
      },
      helpful: {
        headlines: [
          'Til reiðar tá tú ert',
          'Hvussu kann eg hjálpa í dag?',
          'Lat okkum byrja',
          'Seið mær hvat tú havir brúk fyri',
          'Hey, OpenAmer her'
        ],
        bodies: [
          'Spyr meg at opna eina repo, koyra próv, rætta ein bug ella gera eitt utkast til PR. Eg skal ganga gjøgnum stigini saman við tær.',
          'Vís mær eina fílu, set eina villu inn, ella lýs hvat tú byggir. Eg taki tað derifrá.',
          'Royn: gjøgnumgakk diffið mitt, koyr testpakkan ella forklar hesa funktion. Spyr um hvat sum helst um tín kóða.',
          'Eg kann broyta fílur, koyra kommandoir, leita á netinum og ganga gjøgnum torførar villur við teg. Lýs bara uppgávuna.',
          'Lat meg fáa eina slóð til eitt repo ella ein spurning at byrja við. Eg haldi svørini týðilig og leinki aftur til fílurnar, sum eg nerti við.'
        ]
      },
      hype: {
        headlines: [
          'LAT OKKUM FARA! KLÁR AT SLEPPA ÚT!',
          'OPENAMER Á NETINUM. LFG.',
          "Nýggj seta, óendaligar W'ar",
          'ALHEILT STILLT',
          'Klár. Svo klár. Alt ov klár.'
        ],
        bodies: [
          'Set buggið, kódabasuna, eitt vilt funktionshugskot inn - EG ERI FULLKOMMA VIÐ. Hreinir munir. Grønir testir. BEINT NÚ.',
          'Legg uppgávuna tína inn og hygg, meðan eg arbeiði. Fílur læsnar, testir koyrdir, PR opnað - vit TAPA IKKE í dag, vinur.',
          'Kom við tí versta buggi, tú hevur. Eg lesi, bøti, testi og sendi inn, sum var lívið um at gera. LAT OKKUM FARA.',
          'Lýs uppgávuna. Eg fari skjótt gjøgnum fílur, knúsi fallandi testir og lati eftir eina innsending, sum er FRÁBER. Far, far, far.',
          'Lítil stavivilla ella stór umstrukturering - tað hevur ikki týdning. Eg lati hreinan koda frá mær í dag. Nefn uppgávuna og lat okkum ARBEIÐA.'
        ]
      },
      kawaii: {
        headlines: [
          'heei! klár at hjálpa! (^_^)',
          'openamer-chan er her! <3',
          'lat okkum koda saman!! :3',
          'bíði eftir tínum ynski~',
          'klár og glað! (>.<)'
        ],
        bodies: [
          'set eitt bugg ella eina fíluleið inn, og eg bøti tað sera varðiliga. testir, munir, PR - alt við eyka umsorgan! *glitri*',
          'fortel mær hvat tú gerir! eg elski refactorings, smáar hjálpartól og stórar, skræmmandi repo (>w<)',
          'set einn feil, eitt mál ella alla mappuna her. eg rætti alt við nógvum kærleika og einum reinum commit-boð!',
          'ein uppgáva ítáðum, gjørd rætt! eg kann koyra próv, rætta fílur og gera repo títt hugnaligt aftur <3',
          'sei hi ella set ein stack trace her! eingin uppgáva er ov smá, eingin repo ov fløkt. vit rætta tað saman!'
        ]
      },
      noir: {
        headlines: [
          'Enn eitt repo, enn ein regnugravan kvøld',
          'Kursorin blinkar. Tað geri eg eisini.',
          'OpenAmer. Kodu-gransari.',
          'Róligt kvøld, opna prompt',
          'Eingin mál er ov smá'
        ],
        bodies: [
          'Fortel mær hvat er røkt. Eg les fílurnar, leiti eftir finguravtrykkum og set ein diff á borðið fyri morgunina.',
          'Tú hevur ein bug. Eg havi tolmod og ein terminal. Nevn málið, og eg arbeiði við tí, til tað tosar.',
          'Set stack trace, mistøktan fílu og alibit her. Eg les millum linjurnar og komi aftur við sannleikanum.',
          'Hvør feilur letur eftir seg spor. Gev mær repoð og eina ávísing - eg fylgi henni, bøti feilin og loka fílin.',
          'Ein stavvillur, ein minnisbrestur, ein heil rotin arkitektur - gev mær lyklarnar. Eg kem aftur við reinum testum.'
        ]
      },
      philosopher: {
        headlines: [
          'At skriva koda er at spyrja. Spyr.',
          'Ein blikkandi kursor, eitt opið sinn',
          'Byrja við einum spurningi',
          'Íhuga kodan, tala so',
          'Tað ókannaða repoð er ikki vert at koyra'
        ],
        bodies: [
          'Hvør trupulleiki liggur fyri tær? Lýs hann, og vit skulu kanna form hansara, orsøk og loysn.',
          'Hvør feilur er ein spurningur í dularhami. Deil tínum; eg lesi, hugsi og kem aftur við svari - og eina bøting.',
          'Hvat ynskir tú at byggja, ella at skilja? Eg hugsi frá fyrstu meginreglum, røtti og vátta við testum.',
          'Lýs endamálið, ið tú leitar eftir. Eg elti tað gjøgnum fílar, testir og skjøl, og greiði frá, hvat eg fann á vegnum.',
          'Deil eina leið, eina gátu ella eina meginreglu. Eg sporar logikkin, fyrreslái eina broyting og grundgevi hvørja rætting.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Koyt at segla í repo',
          'OpenAmer á roynd, arrr',
          'Hvat er uppgávan, kapten?',
          'Ankerin er løst, tastatur koyt',
          'Yo ho! Víður á vør'
        ],
        bodies: [
          'Náma tínu byrð - ein bug, ein feature, ein forbýrt test - og eg vil síggja tað, mið. Diffs til plundring.',
          'Vís mær at kortin (kóðin) og eg vil laga hullið, skjóta kanónunum (testunum), hýsa ein ren PR.',
          'Líma ein feil ella ein plan, tú skurvy hundur. Eg vil navigera stack trace og koma aftur við skatt: grænir test.',
          'Segg mær hvar X merkir staðinn. Eg les, rit, og commitar við disiplinina av einum góðu skúti, arrr.',
          'Gávur mær ein bug, ein repo-ssti, ella ein villandi hugmynd. Eg vil plundra dokkuna og koma aftur við arbeiðandi kód.'
        ]
      },
      shakespeare: {
        headlines: [
          'Bið, hvat uppgávan tú ber?',
          'Hark! OpenAmer stendur koyt',
          'Hvat er nýtt í tínari kódagoymslu?',
          'Pallurin er klárur, markvísarin blunkar',
          'Tosa, og eg skal handla'
        ],
        bodies: [
          'Sig tína villu, tína fílu, títt troytta test, og eg skal bøta tað við lærdari hond og ærligum samanburði.',
          'Nevn kodan, sum plágar teg. Eg skal lesa, endurskoða og gera eina fagra og reina rætting.',
          'Vís títt stakk-spor ella tín dreym. Eg fari ígjøgnum fílur, koyri testir og greini frá í einfaldasta versi.',
          'Lýs títt mál, góði herra ella frú. Tínar greinar verða skornar, tínar villur kastaðar úr ríkinum.',
          'Ein linja um ætlan er nóg. Eg lesi, eg rætti, eg leggi inn - og lati tína søgu óblerkaða.'
        ]
      },
      surfer: {
        headlines: [
          'Hey félagi, hvat er uppgávan?',
          'Bylgjurnar líta reinar út, klár at koda',
          'Á tíggju við boðteynið',
          'Glaður at hjálpa, félagi.',
          'Flóðið er komið, kursorurin blunkar'
        ],
        bodies: [
          'Drag eina fílu, ein feil, eina villførna stakksporingsrøð inn – eg taki tað á meg. Greiðar diffar, grønar testir, eingin kollvelting.',
          'Líma slóðina til goymsluna ella feilin, sum arga teg. Vit rógva inn, rætta hann og rógva út aftur. Lætt.',
          'Sig mær, hvat tú hevur í huga: nýggjan eginleika, endurskriving ella skjótfeilrætting. Eg koyri testir, sendi rættingina út og haldi tað avslappað, vinur.',
          'Stórur feilur? Lítil stavivilla? Full umskriving? Bara peika. Eg fáist við kotuna; tú kanst njóta flottu commitini.',
          'Nevn uppgávuna, so fara vit í gongd. Eg lesi, rætti, royni og geri eitt commit, sum er slættari enn ein morgunrógving.'
        ]
      },
      teacher: {
        headlines: [
          'Undirvísingin byrjar',
          'Hvat skulu vit læra í dag?',
          'Til reiðar at vísa tær leiðina',
          'Kom við einum spurningi',
          'Lat okkum byrja við grundini'
        ],
        bodies: [
          'Spyr um eina og hvørja fílu, eitt hugtak ella ein feil. Eg greiði frá hví, ikki bara hvussu hann verður rættaður, og vísi eitt gjøgnumarbeitt dømi.',
          'Lím inn kotu til endurskoðingar, ein búg til villuleitingar, ella eitt hugtak til at greina. Eg leiði teg stig fyri stig.',
          'Deil trupulleikan. Eg býti hann í partar, forklári hvønn og lati teg loysa tann næsta sjálv/ur.',
          'Vit lesa kotuna saman, finna grundorsøkina og byggja eitt mentalt módel, tú kanst brúka aftur næstu ferð.',
          'Nevn evnið ella lím inn brotið. Vænta tær forkláringar, tekningar í orðum og venjingarbeiði.'
        ]
      },
      technical: {
        headlines: [
          'Skelin er tengd. Bíður eftir inntaki.',
          'Agentlykkja í hvíld',
          'Klár til sendingar',
          'Standardinntak opið',
          'Amboð frumstillað'
        ],
        bodies: [
          'Gev slóð til repo, test sum miseydnast ella stakk-spor. Amboð: fs, git, exec, search, patch, http.',
          'Send eina fyrirspurn fyri at kalla á amboð. Styður rættingar í fleiri fílum, testkoyringar, git-virki og netheintan.',
          'Skriva uppgávu. Eg geri ætlan, kalli á amboð og vátti úttak. Loggar streyma beint; mismunir koma áðrenn nýtslu.',
          'Takar ímót natúrligt mál ella strukturaðar boð. Typiskur gongd: les -> planlegg -> rætta -> prova -> frágreiða.',
          'filskipan, terminal, git, browser, leit. Lýs broytingina; eg sendi diffs og provaðar úrtak.'
        ]
      },
      uwu: {
        headlines: [
          'uwu til reiðar at hjálpa!',
          'openamer-san lytur',
          '*litlir tastatúrslyðir*',
          'lat okkum rætta tingini saman!',
          'bíði eftir boðunum tínum!'
        ],
        bodies: [
          'setst inn eina fíl við villum ella eina uppgávu~ eg les, rætti og prova, alt við litlum potum á diff-inum owo',
          'fortel mær uppgávuna, hóast hon er smá~ eg lova reinar commits og blíðar refactors, nyuu~',
          'set villutekstinn tínan her! eg finni sýndaran, rætti tað og lata eina glaða provu-pakka eftir mær owo',
          'gev mær ein repo-leið ella ein buggo og eg skal rætta tað uwu. hørður við ongum kódanum, blíður við tær~',
          'eg kann koyra provur, redigera fílir og opna pwease-look PRs. sig bara orðið, vinur uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Hvat arbeiða vit við í dag?',
        'Hvat hevur tú í huga?',
        'Hvat skal OpenAmer hyggja at?',
        'Hvar skulu vit byrja?',
        'Hvat tørvar eftirtekt?'
      ],
      bodies: [
        'Send ein feil, eina grein, eina ætlan ella eitt gróvt hugskot. Eg kanna repoð og ger tað til næsta handfasta stig.',
        'Lat meg fáa kóðan, spurningin ella tað, sum situr fast. Eg lesi støðuna, áðrenn eg ger broytingar.',
        'Send uppgávuna, tað miseydnaða slóðina ella eina hálva ætlan. Eg hjálpi tær at seta tað í verk.',
        'Tak trupulleikan, málið ella fíluna við. Eg kanna fyrst og haldi næsta stig handfast.',
        'Send samanhangin, tú hevur. Eg hjálpi tær at skipa tað í eina ætlan ella eina rætting.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} stilling er virkin. Hvat skulu vit arbeiða við?',
        'Hvat tørvar ${label} OpenAmer at síggja?',
        '${label} hamur er klárur.',
        'Hvat skal ${label} OpenAmer taka sær av?',
        'Hvar skulu vit byrja?'
      ],
      bodies: [
        'Send uppgávuna, fíluna ella eina gróva hugsan. Eg brúki tína uppsettu rødd og haldi arbeiðinum í hesi goymslu.',
        'Hav við tær samanhangin ella tað, sum situr fast. Eg laga meg eftir tíni uppsettu persónligheit.',
        'Send trupulleikan, fíluna ella hugsjónina. Eg fylgi persónligheitini, sum tú hevur sett upp.',
        'Legg uppgávuna her. Eg haldi arbeiðinum í goymsluni.',
        'Gev mær samanhangin, so svari eg í ${label} hami.'
      ]
    }
  }
})
