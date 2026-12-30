import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// nn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nn = defineLocale({
  settings: {
    providers: {
      disconnectInTerminal: 'Fråkobling (køyrar fjerningskommandoen i terminalen)',
      removedTitle: 'Konto vart fjerna',
      noProviderKeys: 'Ingen leverandør API nøklar tilgjengeleg.',
      searchKeys: 'Søk etter leverandørar…',
      noKeysMatch: 'Ingen leverandørar høver med søket ditt.',
      localEndpoint: {
        title: 'Lokal / eig avsluttnad',
        description: 'Reknar OpenAmer mot nokon OpenAI-kompatible avsluttnad (Zyphra, vLLM, llama.cpp, Ollama, m.fl.).'
      },
      loading: 'Lastar oppleverandørar...',
      connectAccount: 'Koble til ein konto',
      haveApiKey: 'Har du ein API-nøkkel i staden?',
      intro:
        'Logg på med abonnement — ingen API-nøkkel å kopiere. OpenAmer køyrer nettlesar-pålogginga for deg, rett her i appen.',
      connected: 'Kobla til',
      collapse: 'Falte saman',
      connectAnother: 'Koble til ein annan leverandør',
      otherProviders: 'Andre leverandørar',
      disconnect: 'Kopla frå',
      removeConfirm: provider => `Fjern ${provider}?`,
      removeExternalGeneric: provider => `${provider} vert handa av eige CLI — fjern det der.`,
      removeKeyManaged: provider => `${provider} er konfigurerte frå ein API-nøkkel. Fjern det frå API-nøklar.`,
      removeTerminalConfirm: (provider, command) =>
        `Kopla frå ${provider}? Dette køyrer "${command}" i terminalen for å fjerne legitimasjonen.`,
      removeTerminalRunning: provider => `Køyrer ${provider} disconnect i terminalen…`,
      removedMessage: provider => `${provider} vart fjerna.`,
      failedRemove: provider => `Kunne ikkje fjerne ${provider}`
    },
    sessions: {
      loading: 'Lastar arkiverte sesjonar…',
      archivedTitle: 'Arkiverte sesjonar',
      archivedIntro:
        'Arkiverte samtalar vert skilde frå margen men bevarer alle meldingane. Ctrl/⌘-klikk ein samtale i margen for å arkivere den.',
      emptyArchivedTitle: 'Ingenting arkivert',
      emptyArchivedDesc: 'Arkiver ein samtale for å skilde henne her.',
      unarchive: 'Frigjarr',
      deletePermanently: 'Slett permanent',
      restored: 'Gjenoppretta',
      autoArchiveTitle: 'Autark arkivering av gamle samtalar',
      autoArchiveDesc:
        'Arkiver automatisk samtalar du ikkje har rørt på på lenge. Flikka samtalar vert aldri arkiverte, og noko vert ikkje sletta — arkiverte samtalar flyttar berre hit.',
      autoArchiveDaysLabel: 'Arkiver etter',
      autoArchiveDaysUnit: 'dagar utan aktivitet',
      autoArchiveFailed: 'Kunne ikkje oppdatera autark arkivering',
      defaultDirTitle: 'Standard prosjektmappe',
      defaultDirDesc:
        'Nye sesjonar startar i denne mappa så vel som du vel ein annan. Lat den stå ute for å bruke heimemappa di.',
      defaultDirUpdated: 'Standard prosjektmappe oppdatert — start ein ny samtale (Ctrl/⌘+N) for at det skal ta effekt',
      change: 'Endre',
      choose: 'Vel',
      clear: 'Tøm',
      notSet: 'Ikke sett',
      failedLoad: 'Kunne ikkje lasta arkiverte sesjonar',
      unarchiveFailed: 'Frigjarr feila',
      deleteFailed: 'Slett feila',
      updateDirFailed: 'Kunne ikkje oppdatera standard mappe',
      clearDirFailed: 'Kunne ikkje tømme standard mappe',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Slett "${title}" permanent? Dette kan ikkje angres.`,
      defaultsTo: label => `Standard er ${label}.`
    },
    toolsets: {
      loadingConfig: 'Lastar konfigurasjon',
      savedTitle: 'Tilgangsnøkkel lagt lagret',
      removedTitle: 'Tilgangsnøkkel fjerna',
      set: 'Sett',
      notSet: 'Ikke sett',
      selectedTitle: 'Leverandør valt',
      failedLoad: 'Verktøykonfigurasjon feila med å lastast',
      noProviderOptions:
        'Dette verktøysettet har ingen tilbyderinnstillingar — aktiver den og den fungerer med ditt nåværende oppsett.',
      noProviders: 'Ingen tilbydere er tilgjengelege for dette verktøysettet no.',
      ready: 'Klar',
      needsSignIn: 'Treng pålogging',
      needsSetup: 'Treng oppsett',
      openamerIncluded: 'Inkludert med ein OpenAmer-avtale — logg inn i OpenAmer Portal for å aktivere.',
      openamerAuthNeededTitle: 'Logg inn i OpenAmer Portal',
      openamerAuthSignIn: 'Logg inn',
      openamerAuthDoneTitle: 'OpenAmer Portal knytt',
      openamerAuthDoneMessage: 'Din abonnementsbackend er no aktiv.',
      openamerAuthFailed: 'OpenAmer Portal pålogging fekk ikkje fullført',
      noApiKeyRequired: 'Ingen API-nøkkel nødvendig.',
      postSetupInstalledHint: 'Installasert. Kjør oppsett på nytt berre om noko er øydelagt.',
      postSetupRun: 'Kjør oppsett',
      postSetupRerun: 'Kjør oppsett på nytt',
      postSetupInstalled: 'Installasert',
      postSetupRunning: 'Installasjon…',
      postSetupStarting: 'Startar…',
      postSetupCompleteTitle: 'Oppsett ferdig',
      postSetupErrorTitle: 'Oppsett ferdig med feil',
      webCapabilityUnset: 'Ikkje sett',
      webUseForSearch: 'Bruk til søk',
      webUseForExtract: 'Bruk til uthenting',
      webUsedForSearch: 'Søk-backend',
      webUsedForExtract: 'Uthenting-backend',
      loadingModels: 'Lastar modellkatalogen…',
      modelSectionTitle: 'Modell',
      modelInUse: 'I bruk',
      modelDefault: 'standard',
      modelInactiveHint: 'Vel denne bakendene først for å endre modellen hans.',
      modelSelectedTitle: 'Modell valt',
      terminalBackend: {
        sectionTitle: 'Utførelse-backend',
        loading: 'Sjekkar utførelse-bakendene…',
        failedLoad: 'Kunne ikkje laste terminal-bakendene',
        ready: 'Klar',
        needsSetup: 'Treng oppsett',
        unavailable: 'Ikke tilgjengeleg',
        inUse: 'I bruk',
        selectedTitle: 'Bakendene valt',
        needsSetupHint: 'Du kan velje denne bakendene no — kommandoane vil mislykkast før oppsettet er ferdig.',
        selectedMessage: backend => `Terminalkommandoar køyrer no via ${backend}. Gjelder nye økter.`,
        failedSelect: backend => `Klarte ikkje å velja ${backend}`
      },
      savedMessage: key => `${key} oppdatert.`,
      removedMessage: key => `${key} fjerna.`,
      failedSave: key => `Klarte ikkje lagre ${key}`,
      failedRemove: key => `Klarte ikkje fjerne ${key}`,
      failedReveal: key => `Klarte ikkje vise ${key}`,
      removeConfirm: key => `Fjern ${key} frå .env?`,
      selectedMessage: provider => `${provider} er no aktiv.`,
      failedSelect: provider => `Klarte ikkje velje ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} er lagra, men blir ikkje aktivert før du loggar inn på OpenAmer-portalen.`,
      postSetupHint: step =>
        `Denne backenden treng ein einingsinstallasjon (${step}). Kjer på denne maskina — kan ta nokre minutt.`,
      postSetupCompleteMessage: step => `${step} er installert.`,
      postSetupErrorMessage: step => `Kontroller ${step}-loggen.`,
      postSetupFailed: step => `Klarte ikkje å køyre ${step}-oppsett`,
      webSearchActive: backend => `Søk: ${backend}`,
      webExtractActive: backend => `Ekstraher: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} handterer no nett-${capability}.`,
      failedSelectCapability: provider => `Klarte ikkje å setja ${provider}`,
      modelCount: count => `${count} modell${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} gjeld for nye økter.`,
      failedSelectModel: model => `Klarte ikkje å velja ${model}`
    },
    plugins: {
      empty: 'Ingen skrivebordsplugins er installert enno.',
      kinds: {
        bundled: 'bunde',
        disk: 'på disk',
        runtime: 'kjøretid'
      },
      title: 'Skrivebordsutvidelser',
      blurb:
        'Brukargrensesnitt-utvidelser lasta inn i denne appen — pakka med bygget, eller lagt i desktop-plugins-mappa (inkludert dei OpenAmer skriv). Deaktivering lastar ut ein plugin live og held fram over omstarte.',
      count: n => `${n} installert`,
      openFolder: 'Opne plugin-mappe',
      rescan: 'Skann på nytt',
      reveal: 'Vis i filbehandlar',
      enable: 'Aktiver',
      disable: 'Deaktiver',
      failed: 'mislyktes',
      manage: 'Handter agent-plugins'
    },
    notifications: {
      title: 'Varslar',
      intro:
        'Native skrivebordsvarslar, skildra frå toast-varslar i appen. Desse er lokale for enheten — kvar datamaskin har sine eigne innstillingar.',
      enableAll: 'Slå på varslar',
      enableAllDesc: 'Hovudbrytar. Slå denne av for å dempe alle varsla nedanfor.',
      focusedHint: 'Fullføringsvarslar blir berre utløyst medan OpenAmer er i bakgrunnen.',
      kinds: {
        approval: {
          label: 'Godkjenning nødvendig',
          description: 'Ein kommando ventar på at du godkjenner eller avviser ho.'
        },
        input: {
          label: 'Inndata nødvendig',
          description: 'OpenAmer stilte eit spørsmål eller treng ein passord eller hemlegheit.'
        },
        turnDone: {
          label: 'Svar klart',
          description: 'Ein runde blei ferdig medan OpenAmer var i bakgrunnen.'
        },
        turnError: {
          label: 'Runden feila',
          description: 'Ein runde enda med ein feil.'
        },
        backgroundDone: {
          label: 'Bakgrunnsoppgåve fullført',
          description: 'Ein terminalkommando i bakgrunnen blei fullført.'
        },
        credits: {
          label: 'Kredittvarslar',
          description: 'Kredittilgang er pauset eller gjenoppretta.'
        }
      },
      test: 'Send testvarsel',
      testTitle: 'OpenAmer',
      testBody: 'Varslar fungerer.',
      testSent:
        'Test sendt. Dersom ingenting kjem fram, sjekk varselrettstokkane for operativsystemet og Fokus/Ikkje forstyrr.',
      testUnsupported: 'Dette systemet støttar ikkje native varslar.',
      completionSoundTitle: 'Fullføringslyd',
      completionSoundDesc:
        'Vert spelt når ein agentrunde er ferdig. Vel ein forhåndsinnstilling og førehandsvis han her.',
      completionSoundPreview: 'Førehandsvis'
    },
    sections: {
      model: 'Modell',
      chat: 'Prat',
      appearance: 'Utsjån',
      workspace: 'Arbeidsområde',
      safety: 'Tryggheit',
      memory: 'Minne og kontekst',
      voice: 'Stemme',
      advanced: 'Avansert'
    },
    searchPlaceholder: {
      about: 'Om OpenAmer Desktop',
      config: 'Søk i innstillingar...',
      gateway: 'Gateway-tilkopling...',
      keys: 'Søk etter API-nøklar...',
      mcp: 'Søk etter MCP-tenar...',
      sessions: 'Søk etter arkiverte sesjonar...'
    },
    closeSettings: 'Lukk innstillingar',
    exportConfig: 'Eksporter konfig',
    importConfig: 'Importer konfig',
    resetToDefaults: 'Tilbakestill til standard',
    resetConfirm: 'Tilbakestill alle innstillingar til OpenAmer-standardar?',
    exportFailed: 'Eksport mislyktes',
    resetFailed: 'Tilbakestilling mislyktes',
    nav: {
      providers: 'Tilbydarar',
      providerAccounts: 'Kontoar',
      providerApiKeys: 'API-nøkklar',
      providerCustomEndpoints: 'Eigendefinerte endepunkt',
      gateway: 'Gatel',
      apiKeys: 'Verktøy & nøkklar',
      keybinds: 'Tastatursnarvegar',
      keysTools: 'Verktøy',
      keysSettings: 'Innstillingar',
      mcp: 'MCP',
      archivedChats: 'Arkiverte chatar',
      about: 'Om',
      billing: 'Fakturering',
      notifications: 'Varslar',
      plugins: 'Tillegg',
      groups: {
        chat: 'Samtale og svar',
        connect: 'Tilgang og nøklar',
        behavior: 'Åtferd',
        surface: 'Grensesnitt',
        system: 'System'
      },
      appearanceViews: {
        display: 'Visning',
        language: 'Språk',
        pet: 'Følgjesvenn',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Hovudmodell',
        fallback: 'Reservemodellar',
        auxiliary: 'Hjelpemodellar',
        subagents: 'Underagentar',
        moa: 'Blanding av agentar'
      }
    },
    modeOptions: {
      light: {
        label: 'Lys',
        description: 'Lys skrivebordsoverflatar'
      },
      dark: {
        label: 'Mørk',
        description: 'Låg-glare arbeidsflate'
      },
      system: {
        label: 'System',
        description: 'Følg OS-utseendet'
      }
    },
    appearance: {
      title: 'Utseende',
      intro:
        'Dette er skrivebordsvisningsinnstillinger. Modus styrer lysstyrke; tema styrer akkentsjargongen og chat-overflatestilen.',
      colorMode: 'Fargemodus',
      colorModeDesc: 'Velg ein fast modus eller la OpenAmer følgje systeminnstillinga di.',
      toolViewTitle: 'Verktøykallvisning',
      toolViewDesc: 'Produktet gjemmer rå verktøydata; Teknisk viser full inngang/utgang.',
      uiScaleTitle: 'Brukargrensesnitt-skala',
      uiScaleDesc: (percent: number) =>
        `Skalar tekst og kontroller i heile appen. Cmd/Ctrl med +, - og 0 fungerer òg. Nåverande: ${percent}%.`,
      translucencyTitle: 'Vindusgjennomsiktighet',
      translucencyDesc: 'Sjå skrivebordet ditt gjennom heile vindauget. Berre macOS og Windows.',
      backdropTitle: 'Chat-bakgrunn',
      backdropDesc: 'Det fage statuettbildet bak samtalen.',
      embedsTitle: 'Innebygde innbyggingar',
      embedsDesc:
        'Rike förhandsvisningar lastast frå tredjepartsnettsider (YouTube, X, …). Spør viser ein plasshalder til du godkjenner kvar ein; Alltid lastar dei automatisk; Av held plain lenker.',
      embedsAsk: 'Spør',
      embedsAlways: 'Alltid',
      embedsOff: 'Av',
      embedsReset: (count: number) => `Nullstill ${count} tillatt ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkt',
      productDesc: 'Menneskjeleg verktøysaktivitet med korte oppsummeringar.',
      technical: 'Teknisk',
      technicalDesc: 'Inkludér rå verktøyargument/resultat og låg-nivå detaljer.',
      themeTitle: 'Tema',
      themeDesc: 'Bare skrivebords-paletter. Det valde moduset vert brukt på toppen.',
      themeProfileNote: profile => `Lagra for ${profile} profilen — kvar profil held sitt eige tema.`,
      installTitle: 'Installer frå VS Code',
      installDesc:
        'Lim inn ein Marketplace-utvidelses-id (t.d. dracula-theme.theme-dracula) for å konvertere fargetemaet til ein skrivebords-palett.',
      installPlaceholder: 'utgjevar.utvidelse',
      installButton: 'Installer',
      installing: 'Installerer…',
      installError: 'Kunne ikkje installere det temaet.',
      installed: name => `Installert “${name}”.`,
      removeTheme: 'Fjern tema',
      importedBadge: 'Importert',
      pet: {
        title: 'Husdyr',
        intro:
          'Ta i bruk ein animert petdex-maskot som flyt over appen og reagerer på kva OpenAmer gjer — køyrer medan verktøy køyrer, feirar ved suksess, surrar ved feil.',
        restartHint:
          'Husdyr treng ein rask omstart — den køyrande appen starta før denne funksjonen kom. Avslutt og opna OpenAmer på nytt, så kom til baks her.',
        on: 'På',
        off: 'Av',
        scaleTitle: 'Storleik',
        scaleDesc: 'Endre storleik på flytande maskot. Gjelder overalt umiddelbart.',
        roamTitle: 'Vandre',
        roamDesc: 'La dyret vandre i vindauget sjølvt når det er inaktivt.',
        chooseTitle: 'Vel eit dyr',
        chooseDesc: 'Når du vel ein, installeres det (om nødvendig) og blir aktivt.',
        searchPlaceholder: 'Søk etter dyr…',
        unreachable: 'Kunne ikkje nå petdex-galleriet. Sjekk tilkoplinga og opne sida på nytt.',
        noMatch: query => `Ingen dyr matchar "${query}".`,
        installedTag: 'installert',
        generatedTag: 'Generert',
        countCapped: (cap, total) => `Viser ${cap} av ${total} — skriv for å begrense.`,
        count: n => `${n} dyr${n === 1 ? '' : 's'}.`,
        uninstall: name => `Avinstaller ${name}`,
        delete: name => `Slett ${name}`,
        deleteTitle: name => `Slett ${name}?`,
        deleteBody: 'Dette slettar dyret permanent — det kan ikkje installerast på nytt.',
        deleteConfirm: 'Slett',
        rename: name => `Omnamn ${name}`,
        renameTitle: 'Omnamn kjæledyr',
        renamePlaceholder: 'Namnge kjæledyret ditt',
        renameSave: 'Lagre',
        exportPet: name => `Eksporter ${name}`,
        adoptFailed: slug => `Kunne ikkje adoptere ${slug}`,
        uninstallFailed: slug => `Kunne ikkje avinstallere ${slug}`,
        renameFailed: slug => `Kunne ikkje omnamne ${slug}`,
        exportFailed: slug => `Kunne ikkje eksportere ${slug}`,
        noneAvailable: 'Ingen kjæledyr tilgjengelege for å slå på no.',
        turnOnFailed: 'Kunne ikkje slå på kjæledyret.',
        turnOffFailed: 'Kunne ikkje slå av kjæledyret.'
      },
      themeDescriptions: {
        cyberpunk: 'Neongrønt på svart — matriseterminal',
        ember: 'Varm karminsyre og bronse — smievibber',
        midnight: 'Djup blåfiolett med kjøle aksenter',
        mono: 'Ren gråskala — minimal og fokusert',
        openamer: 'Glassnøytrale farger med OpenAmer-blå aksenter',
        'openamer-2026': 'Nøytrale gråtoner, nesten svarte handlingar, pillekomponist — 2026-standarden',
        slate: 'Kjøl skiferblå — fokusert utviklartema',
        'openamer-2027': 'Lagd papirlerret, obsidiansvart, eitt blått signal — 2027-standarden'
      },
      themeSearchPlaceholder: 'Søk i temane dine eller VS Code Marketplace…',
      themeMarketplaceTag: 'Frå VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Skrivebord',
      version: value => `Versjon ${value}`,
      versionUnavailable: 'Versjon utilgjengeleg',
      updates: 'Oppdateringar',
      checkNow: 'Sjekk no',
      checking: 'Sjekkar…',
      seeWhatsNew: 'Sjå kva som er nytt',
      updateNow: 'Oppdater no',
      releaseNotes: 'Utgivelsesnotatar',
      onLatest: 'Du er på den nyaste versjonen.',
      installing: 'Ein oppdatering installerer seg no.',
      cantUpdate: 'Dette bygget kan ikkje oppdatere seg sjølv frå innan appen.',
      cantReach: 'Vi klarte ikkje nå oppdateringsserveren.',
      tapCheck: 'Trykk «Sjekk no» for å søkje etter oppdateringar.',
      updateReady: count => `Ein ny oppdatering er klar (${count} endring${count === 1 ? '' : 's'} inkludert).`,
      lastChecked: age => `Sist sjekka ${age}`,
      justNowSuffix: ' · akkurat no',
      automaticUpdates: 'Automatiske oppdateringar',
      automaticUpdatesDesc:
        'OpenAmer sjekker etter oppdateringar automatisk i bakgrunnen og gir deg beskjed når ein er klar.',
      branchCommit: (branch, commit) => `Gren ${branch} · Innsjekking ${commit}`,
      never: 'aldri',
      justNow: 'akkurat no',
      minAgo: count => `${count} min sidan`,
      hoursAgo: count => `${count} timar sidan`,
      daysAgo: count => `${count} dagar sidan`
    },
    config: {
      none: 'Ingen',
      noneParen: '(ingen)',
      builtinOnly: 'Bare innebygd',
      notSet: 'Ikkje satt',
      commaSeparated: 'kommadelte verdiar',
      loading: 'Lastar OpenAmer-konfigurasjon...',
      emptyTitle: 'Ingenting å konfigurere',
      emptyDesc: 'Denne seksjonen har ingen innstillingar som kan endrast.',
      failedLoad: 'Innstillingane klarte ikkje å lastast',
      autosaveFailed: 'Autolagring mislyktes',
      imported: 'Konfigurasjon importert',
      invalidJson: 'Ugyldig konfig-JSON',
      keepAwakeTitle: 'Hald datamaskinen vaken',
      keepAwakeDesc:
        'Stopp at denne maskinen går i sovemodus så lenge eller at nattlege kjøyrer held fram. Skjermen kan fortsatt dimmast.'
    },
    credentials: {
      pasteKey: 'Lim inn nøkkel',
      pasteLabelKey: label => `Lim inn ${label} nøkkel`,
      optional: 'Valfri',
      enterValueFirst: 'Skriv inn ein verdi fyrst.',
      couldNotSave: 'Klarte ikkje lagre legitimasjon.',
      remove: 'Fjern',
      getKey: 'Hent ein nøkkel',
      saving: 'Lagrar'
    },
    envActions: {
      actionsFor: label => `Handlingar for ${label}`,
      credentialActions: 'Legitimasjonshandlingar',
      manageInKeys: 'Administrér i API-nøklar',
      docs: 'Dokumentasjon',
      hideValue: 'Skjul verdi',
      revealValue: 'Vis verdi',
      replace: 'Erstatt',
      set: 'Sett',
      clear: 'Tøm'
    },
    gateway: {
      loading: 'Lastar inn gateway-innstillingar...',
      unavailableTitle: 'Gateway-innstillingar utilgjengelege',
      unavailableDesc: 'Skrivebords-IPC-brua eksponerer ikkje gateway-innstillingar.',
      title: 'Gateway-tilkopling',
      envOverride: 'miljøvariabel-overstyring',
      intro:
        'OpenAmer Desktop startar sin eigen lokale gateway som standard. Bruk ein fjarngateway når du vil at denne appen skal styre ein allere kjørande OpenAmer-backend på ein annan maskin eller bakom ein pålitelig proxy. Vel ein profil nedanfor for å gje den sin eigen fjarnhost.',
      appliesTo: 'Gjelder for',
      allProfiles: 'Alle profilar',
      defaultConnection: 'Standardtilkopling for kvar profil som har ingen egen overstyring.',
      profileConnection: profile =>
        `Tilkopling som berre blir brukt når “${profile}” er den aktive profilen. Velg Bruk standardgateway for å fjerne overstyringa.`,
      envOverrideTitle: 'Miljøvariablar styrer denne skrivebordssesjonen.',
      envOverrideDesc:
        'Fjern OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN for å bruke den lagrede innstillinga nedanfor.',
      modeTitle: 'Tilkoplingmodus',
      localTitle: 'Lokal gate',
      localDesc: 'Start ein privat OpenAmer-backend på localhost. Dette er standard og fungerer offline.',
      inheritTitle: 'Bruk standardgate',
      inheritDesc: 'Fjern overstyring for denne profilen og bruk standardtilkoplinga.',
      remoteTitle: 'Fjern gate',
      remoteDesc: 'Koble dette skrivebordsskalet til ein fjern OpenAmer-backend.',
      remoteAuthHint:
        'Hostede gates brukar OAuth eller brukernamn og passord; sjølvhostede kan bruke ein sesjonstoken.',
      cloudTitle: 'OpenAmer Sky',
      cloudDesc: 'Logg deg inn ein gong til OpenAmer Cloud og vel agentar på kontoen din — ingen URL å lime inn.',
      cloudSignInTitle: 'OpenAmer Sky',
      cloudSignIn: 'Logg deg inn til OpenAmer Cloud',
      cloudSignedIn: 'Inlogga til OpenAmer Cloud',
      cloudNeedsSignIn: 'Logg deg inn til OpenAmer Cloud for å oppdage agentane på kontoen din.',
      cloudSignedInDesc: 'Du er innlogga. Vel ein agent under; sesjonen oppdaterast automatisk.',
      cloudAgentsTitle: 'Dine agentar',
      cloudOrgPickerTitle: 'Vel ein organisasjon',
      cloudOrgSelect: 'Vel',
      cloudOrgChange: 'Endre organisasjon',
      cloudOrgRole: role => `Rolle: ${role}`,
      cloudLoadingAgents: 'Lastar inn agentar dine…',
      cloudNoAgents: {
        before: 'Ingen agenter funne på denne kontoen. Opprett ein i ',
        linkText: 'OpenAmer-portal',
        after: ', og oppdater.'
      },
      cloudRefresh: 'Oppdater',
      cloudConnect: 'Koble til',
      cloudConnecting: 'Koblar til…',
      cloudDiscoverFailed: 'Kunne ikkje lasta inn OpenAmer Cloud-agentar dine',
      cloudConnectFailed: 'Kunne ikkje koble til den agenten',
      cloudSignInFailed: 'OpenAmer Cloud-pålogging mislyktes',
      cloudSignedOutTitle: 'Logga ut av OpenAmer Cloud',
      cloudSignedOutMessage: 'Tømde OpenAmer Cloud-sesjonen.',
      cloudConnectedTitle: 'Kobla til',
      cloudConnectedPill: 'Kobla til',
      cloudConnectedTo: name => `Kobla til ${name}.`,
      cloudAgentProvisioning: 'Klargjer…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'Fjern-URL',
      remoteUrlDesc: 'Grunn-URL for fjern-dashboard-bakenden. Sti-prefiks er støtta, til dømes /openamer.',
      probing: 'Sjekkar korleis denne gatewayen autentiserer…',
      probeError:
        'Kunne ikkje nå denne gatewayen ennå. Sjekk URL-en — autentiseringsmetoden dukkar opp når den svarar.',
      signedIn: 'Innlogga',
      signIn: 'Logg inn',
      signOut: 'Logg ut',
      signInWith: provider => `Logg inn med ${provider}`,
      authTitle: 'Autentisering',
      authSignedInPassword:
        'Denne gatewayen brukar brukernamn og passord. Du er innlogga; sesjonen oppdaterast automatisk.',
      authSignedInOauth: 'Denne gatewayen brukar OAuth. Du er innlogga; sesjonen oppdaterast automatisk.',
      authNeedsPassword:
        'Denne gatewayen brukar brukernamn og passord. Logg inn for å autorisere denne skrivebordsappen.',
      authNeedsOauth: provider =>
        `Denne gatewayen brukar OAuth. Logg inn med ${provider} for å autorisere denne skrivebordsappen.`,
      tokenTitle: 'Sesjonstoken',
      tokenDesc:
        'Sesjonstokenet på instrumentpanelet brukt for REST- og WebSocket-tilgang. La vere tomt for å beholde det lagra tokenet.',
      existingToken: value => `Eksisterande token ${value}`,
      savedToken: 'lagra',
      pasteSessionToken: 'Lim inn sesjonstoken',
      testRemote: 'Test ekstern',
      saveForRestart: 'Lagre for neste omstart',
      saveAndReconnect: 'Lagre og koble til igjen',
      diagnostics: 'Diagnostikk',
      diagnosticsDesc: 'Vis desktop.log i filbehandlaren din — nyttig når gatewayen ikkje startar.',
      openLogs: 'Opne loggar',
      incompleteTitle: 'Fjern gate ufullstendig',
      incompleteSignIn: 'Skriv inn ein fjern URL og logg inn før du bytter til fjern.',
      incompleteToken: 'Skriv inn ein fjern URL og sesjonstoken før du bytter til fjern.',
      incompleteSignInTest: 'Skriv inn ein fjern URL og logg inn før du testar.',
      incompleteTokenTest: 'Skriv inn ein fjern URL og sesjonstoken før du testar.',
      enterUrlFirst: 'Skriv inn ein fjern URL fyrst.',
      restartingTitle: 'Gate-tilkopling startar på nytt',
      savedTitle: 'Gate-innstillingar lagra',
      restartingMessage: 'OpenAmer Desktop vil koble til att med dei lagra innstillingane — skallet held oppe.',
      savedMessage: 'Lagra for neste omstart.',
      connectedTo: (baseUrl, version) => `Kobla til ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Fjern gate nåbar',
      signedOutTitle: 'Logga ut',
      signedOutMessage: 'Fjerna fjern gate-sesjonen.',
      failedLoad: 'Gate-innstillingar kunne ikkje lastast',
      signInFailed: 'Innlogging mislyktes',
      signOutFailed: 'Utlogging mislyktes',
      testFailed: 'Test av fjern gate mislyktes',
      applyFailed: 'Kunne ikkje bruke gate-innstillingar',
      saveFailed: 'Kunne ikkje lagre gateway-innstillingar',
      sshTitle: 'Koble til via SSH',
      sshDesc:
        'OpenAmer startar på fjernmaskinen over SSH og tunnelast til denne appen — ingenting å starte eller eksponere sjølv. Krev fungerande nøkkelbasert SSH-tilgang til verten.',
      sshTrustHint: 'Den første presenterte vertnøkkelen vert truga og fest; seinare endringar feilar lukka.',
      sshHostTitle: 'Vert',
      sshHostDesc: 'brukar@vert, eller ein Vert-alias frå ~/.ssh/config.',
      sshHostPick: 'Vel ein vert…',
      sshHostPickTitle: 'Vert',
      sshHostPickDesc: 'Eit Vert-alias frå ~/.ssh/config, eller Egen for å skrive ein.',
      sshHostCustom: 'Egen (skriv manuelt)…',
      sshUserTitle: 'Brukar',
      sshUserDesc: 'Tomt = ~/.ssh/config eller din nåverande brukar.',
      sshUserPlaceholder: 'frå ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Tomt = 22 eller porten i ~/.ssh/config.',
      sshKeyTitle: 'Identitetsfil',
      sshKeyDesc: 'Sti til privat nøkkel. Tomt = ssh-agent eller ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-sti (valfri)',
      sshOpenAmerPathDesc: 'Full sti til den fjerne openamer-binæren. Tomt = auto-detektering.',
      sshOpenAmerPathPlaceholder: 'auto-detektering',
      sshTestConnection: 'Test SSH',
      sshConnect: 'Koble til',
      sshButtonsHint: 'Lagring gjelder ved neste oppstart. Koble til koblar til no.',
      sshReachable: (host, platform) => `Nåd: ${host} (${platform}) — OpenAmer funnen`,
      sshIncompleteHost: 'Skriv inn ein SSH-vert før du koblar til.',
      sshErrUnreachable: 'Kunne ikkje nå den verten over SSH. Sjekk vert, port og nettverk ditt.',
      sshErrAuth:
        'SSH-autentisering mislyktes. Last inn nøkkelen din i ssh-agent (ssh-add) eller sett ein IdentityFile i ~/.ssh/config — OpenAmer køyrer ssh uinteraktivt.',
      sshErrHostKey:
        'Vertnøkkelen har ENDRA seg sidan du kobla til sist. Verifiser at dette erventa, så køyr ssh-keygen -R <vert> og koble til att.',
      sshErrNotInstalled:
        'OpenAmer er ikkje installert på den fjerndistuerte verten. Installer det der (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) eller sett OpenAmer-stien.',
      sshErrPlatform:
        'Ustøtta fjerndistuert plattform. OpenAmer Desktop SSH-modus støttar Linux, macOS og Windows fjerndistuerte vertar.',
      sshErrTimeout: 'SSH-tilkobling tida ut. Verten kan vere uoppnåeleg eller sovande.',
      sshErrUpdateRequired: 'Oppdater OpenAmer på den fjerndistuerte verten før du koblar til med Desktop SSH.',
      sshErrUnknown: 'SSH-tilkobling mislyktes.'
    },
    keys: {
      loading: 'Lastar inn API-nøkklar og legitimasjon...',
      failedLoad: 'API-nøkklar mislyktes å lasta inn',
      empty: 'Ingenting konfigurert i denne kategorien ennå.'
    },
    mcp: {
      loading: 'Lastar inn MCP-tenestar...',
      failedLoad: 'MCP-konfig mislyktes å lasta inn',
      nameRequiredTitle: 'Namn påkrevd',
      nameRequiredMessage: 'Gje denne MCP-tenesten ein konfigurasjonsnøkkel.',
      objectRequired: 'Serverkonfig må vere eit JSON-objekt',
      invalidJson: 'Ugyldig MCP JSON',
      saveFailed: 'Lagring mislyktes',
      removeFailed: 'Fjerning mislyktes',
      gatewayUnavailableTitle: 'Gateway utilgjengelig',
      gatewayUnavailableMessage: 'Koble om gatewayen før du lastar inn MCP på nytt.',
      reloadedTitle: 'MCP-verktøy lasta inn på nytt',
      reloadedMessage: 'Nye verktøyskjema gjelder for nye turar.',
      reloadFailed: 'MCP-omlasting mislyktes',
      savedTitle: 'MCP-server lagra',
      savedMessage: name => `${name} gjelder etter MCP-omlasting.`,
      newServer: 'Ny server',
      reload: 'Last inn MCP på nytt',
      reloading: 'Lastar inn på nytt...',
      emptyTitle: 'Ingen MCP-servarar',
      emptyDesc: 'Legg til ein stdio- eller HTTP-server for å vise fram MCP-verktøy.',
      disabled: 'deaktivert',
      editServer: 'Rediger server',
      name: 'Namn',
      serverJson: 'Server-JSON',
      remove: 'Fjern',
      saveServer: 'Lagre server',
      test: 'Test tilkopling',
      testing: 'Testar...',
      testOk: count => `Tilkopla — ${count} verktøy${count === 1 ? '' : 's'} tilgjengeleg`,
      testFailed: 'Tilkopling mislyktes',
      enableServer: name => `Slå på ${name}`,
      disableServer: name => `Slå av ${name}`,
      serverEnabled: name => `${name} slått på — gjelder nye sessionar.`,
      serverDisabled: name => `${name} slått av — gjelder nye sessionar.`,
      toggleFailed: name => `Kunne ikkje veksle ${name}`,
      tabServers: 'Serverar',
      tabCatalog: 'Katalog',
      catalogLoading: 'Lastar inn MCP-katalog...',
      catalogLoadFailed: 'MCP-katalogen kunne ikkje lastast inn',
      catalogEmpty: 'Ingen katalogpostar tilgjengelege.',
      catalogInstalled: 'Installert',
      catalogEnabled: 'Slått på',
      catalogNeedsInstall: 'Treng bygge',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installerer...',
      catalogInstallStarted: name => `Installerer ${name}... gjelder nye sesjonar når ferdig.`,
      catalogInstallFailed: name => `Klarte ikkje installere ${name}`,
      catalogEnvPrompt: name => `${name} krev autentisering`,
      catalogEnvRequired: 'Fyll inn påkrevde verdiar før installasjon.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} aktivert`,
      statusConnecting: 'Koplar opp…',
      statusNeedsAuth: 'Treng autentisering',
      statusError: 'Feil',
      statusOff: 'Av',
      allServers: 'Alle serverar',
      authenticatedTitle: 'Autentisert',
      authenticatedMessage: (server, count) => `${server}: ${count} verktøy`,
      waitingForBrowser: 'Ventar på nettlesar…',
      authenticate: 'Autentiser',
      unsavedConnect: 'Ulagra — lagre mcp.json for å kople til.',
      enableTool: tool => `Aktiver ${tool}`,
      disableTool: tool => `Deaktiver ${tool}`,
      noOutput: 'Ingen utdata ennå.'
    },
    model: {
      loading: 'Lastar inn modellkonfigurasjon...',
      appliesDesc: 'Gjelder nye sessionar. Bruk modellveljaren i komponisten for å bytte aktiv chat.',
      provider: 'Tilbyder',
      model: 'Modell',
      applying: 'Tilpassar...',
      defaultsLabel: 'Standardar',
      reasoning: 'Resonnement',
      reasoningOff: 'Av',
      defaultsFailed: 'Kunne ikkje lagre standardmodellar',
      auxiliaryTitle: 'Hjelpemodellar',
      resetAllToMain: 'Nullstill alle til hovud',
      auxiliaryDesc: 'Hjelpeoppgåver køyrer på hovudmodell som standard. Tilordna eigen modell for å overstyre.',
      setToMain: 'Set til hovud',
      change: 'Endre',
      autoUseMain: 'auto · bruk hovudmodell',
      providerDefault: '(tilbyderstandard)',
      fallbackAdd: 'Legg til fallback',
      fallbackEmpty: 'Ingen fallback-modellar — standardmodellen brukes med mindre den feilar.',
      notInCatalog: 'Finnes ikkje i tilbyderens modelliste — kall kan falle til reserve.',
      tasks: {
        vision: {
          label: 'Syn',
          hint: 'Bildeanalyse'
        },
        web_extract: {
          label: 'Web-uttrekk',
          hint: 'Sidesammendrag'
        },
        compression: {
          label: 'Komprimering',
          hint: 'Kontekstkomprimering'
        },
        skills_hub: {
          label: 'Ferdighetssenter',
          hint: 'Ferdighetssøk'
        },
        approval: {
          label: 'Godkjenning',
          hint: 'Smart automatisk godkjenning'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-verktøyrouting'
        },
        title_generation: {
          label: 'Tittelgenerering',
          hint: 'Øktstitlar'
        },
        curator: {
          label: 'Kurator',
          hint: 'Ferdighetsbruksgjennomgang'
        }
      },
      moaDesc:
        'Konfigurer namngitte forhåndsinnstillingar som visast som modellar under Mixture of Agents-leverandøren. Aggregatoren er modellen som handlar — ho køyrer kvart steg i verktøysløkka, og mesteparten av kjørekostnaden blir fakturert til leverandøren hennar.',
      staleAux: (count, names, provider) =>
        `${count} hjelpeoppgåve${count === 1 ? '' : 's'} (${names}) køyrer stadig på ${provider}, ikkje på hovudmodellen din.`,
      otherProviders: 'andre leverandørar',
      setDefault: 'Sett som standard',
      addPreset: 'Legg til forhåndsinnstilling',
      addReference: 'Legg til referansemodell',
      aggregator: 'Samler'
    },
    customEndpoints: {
      title: 'Tilpassa endepunkt',
      delete: 'Slett endepunkt',
      emptyTitle: 'Ingen tilpassa endepunkt',
      emptyDesc: 'Legg til eit OpenAI-kompatibelt endepunkt nedanfor.',
      providerId: 'Leverandør-ID',
      endpointUrl: 'Endepunkt-URL',
      defaultModel: 'Standardmodell',
      apiKey: 'API-nøkkel',
      useForNewChats: 'Bruk for nye samtalar',
      discover: 'Oppdag modellar',
      newEndpoint: 'Nytt endepunkt'
    },
    computerUse: {
      checking: 'Sjekkar statusen for databruk…',
      installHint: 'Installer cua-driver-backendet nedanfor for å styre denne maskinen.',
      screenRecording: 'Skjermopptak',
      driverHealth: 'Drivarhelse',
      ready: 'Databruk er klart. Be agenten om å fange eit program og klikke rundt.'
    },
    uninstall: {
      dangerZone: 'Faresone',
      confirm: 'Stadfest avinstallering',
      action: 'Avinstaller OpenAmer',
      guiTitle: 'Avinstaller berre Chat-GUI',
      guiDesc: 'Fjern denne skrivebordsappen. OpenAmer-agenten, konfigurasjonen din og samtalane blir verande.',
      guiConsequence: 'skrivebords-Chat-GUI-en (denne appen og dataa hans)',
      liteTitle: 'Avinstaller GUI + agent, behald dataa mine',
      liteDesc:
        'Fjern appen og OpenAmer-agenten, men behald konfigurasjon, samtalar og løyndomar for ei framtidig nyinstallering.',
      liteConsequence: 'Chat-GUI-en og OpenAmer-agenten (konfigurasjon, samtalar og løyndomar blir behaldne)',
      fullTitle: 'Avinstaller alt',
      fullDesc:
        'Fjern appen, agenten og alle brukardata - konfigurasjon, samtalar, planlagde jobbar, løyndomar, loggar.',
      fullConsequence:
        'ALT - Chat-GUI-en, OpenAmer-agenten og heile konfigurasjonen, alle samtalane, løyndomane og loggane dine'
    },
    billingUi: {
      threshold: 'Terskel',
      thresholdAria: 'Terskel for automatisk påfylling',
      reloadTo: 'Fyll på til',
      reloadToAria: 'Beløp for automatisk påfyll',
      turnOffQuestion: 'Slå av automatisk påfyll?',
      turnOff: 'Slå av',
      disable: 'Deaktiver',
      openVerification: 'Opne verifiseringssida',
      dismiss: 'Avvis',
      waiting: 'Ventar på verifiseringslenke…',
      verifyToContinue: 'Verifiser for å halde fram',
      openPortal: 'Opne portalen',
      currentPlan: 'Gjeldande plan',
      scheduled: 'Planlagd',
      downgrade: 'Nedgrader',
      backToBilling: 'Tilbake til fakturering',
      plans: 'Planar',
      noPlans: 'Det er ingen planar å bytte til akkurat no.',
      tryAgain: 'Prøv igjen'
    },
    memoryProvider: {
      loadFailed: error => `Klarte ikkje å lasta innstillingane for minneleverandøren: ${error}`,
      retry: 'Prøv igjen',
      loading: 'Lastar innstillingane for minneleverandøren...',
      settingsTitle: label => `${label}-innstillingar`,
      pillSet: label => `${label} sett`,
      pillUnset: label => `${label} ikkje sett`,
      fullConfig: 'Full konfigurasjon…'
    }
  },
  skills: {
    tabSkills: 'Kunnskapar',
    tabToolsets: 'Verktøy',
    tabHub: 'Browse HUB',
    all: 'Alt',
    searchSkills: 'Søk etter kunnskapar...',
    searchToolsets: 'Søk etter verktøy...',
    refresh: 'Oppdater kunnskapar',
    refreshing: 'Oppdaterer kunnskapar',
    loading: 'Lastar kapabilitetar...',
    noSkillsTitle: 'Ingen kunnskapar funne',
    noSkillsDesc: 'Prøv ein breiare søk eller ein annan kategori.',
    noToolsetsTitle: 'Ingen verktøysett funne',
    noToolsetsDesc: 'Prøv ein breiare søkjekjede.',
    noDescription: 'Ingen beskriving.',
    configured: 'Konfigurert',
    needsKeys: 'Treng nøkkler',
    visionModelHint:
      'Synst nyttar du hjelpemodellkonfigurasjonen — bileteføraren vert valt der, ikkje her per-tilbydar.',
    visionModelLink: 'Vel synsmodell i Innstillingar → Modellar',
    skillsLoadFailed: 'Kunnskapar feila til å lasta',
    toolsetsRefreshFailed: 'Verktøysett feila til å oppdatera',
    skillEnabled: 'Kunnskapar aktivert',
    skillDisabled: 'Kunnskapar deaktivert',
    toolsetEnabled: 'Verktøysett aktivert',
    toolsetDisabled: 'Verktøysett deaktivert',
    sortMostUsed: 'Mest nytta',
    sortMostUsedDesc: '↓ Mest nytta',
    sortLeastUsedAsc: '↑ Minst nytta',
    enableAll: 'Aktiver alt',
    disableAll: 'Deaktivér alt',
    disableUnused: 'Deaktivér unytta',
    bulkNoChange: 'Ingenting å endra.',
    provenance: {
      agent: 'Lært',
      bundled: 'Innebygd',
      hub: 'HUB'
    },
    changesApplyNewSessions: 'Endringar gjeld nye sessions.',
    skillUpdated: 'Kunnskapar oppdatert',
    edit: 'Endra',
    archive: 'Arkiver',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} verktøysett er aktiverte`,
    configureToolset: label => `Konfigurer ${label}`,
    toggleToolset: label => `Veksle ${label}-verktøysett`,
    appliesToNewSessions: name => `${name} gjeld for nye økter.`,
    failedToUpdate: name => `Klarte ikkje å oppdatera ${name}`,
    sortAlpha: 'A–Å',
    bulkUpdated: count => `Oppdaterte ${count} ${count === 1 ? 'item' : 'items'} for nye økter.`,
    usageCount: count => `brukt ${count}×`,
    emptyNoneFound: noun => `Ingen ${noun} funne`,
    emptyNothingMatches: query => `Ingenting stemmer med “${query}”.`,
    emptyNoneAvailable: noun => `Ingen ${noun} tilgjengeleg enno.`,
    skillArchivedTitle: 'Arkivert',
    skillArchivedMessage: 'Kan gjenopprettast via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Søk i ferdigheitshubben',
      search: 'Søk',
      searching: 'Søkjer…',
      connectingHubs: 'Koplar til ferdigheitshubbar…',
      connectedHubs: 'Kopla hubbar:',
      featured: 'Framheva ferdigheiter',
      landingHint:
        'Søk i hubben for å bla gjennom installerbare ferdigheiter frå den offisielle indeksen, GitHub og fellesskapskjelder.',
      noResults: 'Ingen samsvarande ferdigheiter funne i hubben.',
      resultCount: (count, ms) => `${count} treff${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tidsavbrot: ${sources}`,
      installed: 'Installert',
      install: 'Installer',
      installing: 'Installerer…',
      uninstall: 'Avinstaller',
      uninstalling: 'Avinstallerer…',
      updateAll: 'Oppdater installert',
      updating: 'Oppdaterer…',
      preview: 'Førehandsvising',
      scan: 'Skann',
      scanning: 'Skannar…',
      close: 'Lukk',
      files: 'Filer',
      noReadme: 'Denne ferdigheita har ingen SKILL.md-utsikt.',
      trust: {
        builtin: 'innebygd',
        trusted: 'tillit',
        community: 'fellesskap'
      },
      verdictSafe: 'Trygg',
      verdictCaution: 'Forsiktig',
      verdictDangerous: 'Farlig',
      policyAllow: 'Installasjon tillaten',
      policyAsk: 'Gjennomgå før installasjon',
      policyBlock: 'Installasjon blokkert av policy',
      findings: count => `${count} funn${count === 1 ? '' : 's'}`,
      noFindings: 'Ingen sikkerheitsfunn.',
      installStarted: name => `Installerer ${name}…`,
      uninstallStarted: name => `Avinstallerer ${name}…`,
      updateStarted: 'Oppdaterer installerte ferdigheiter…',
      actionFailed: 'Ferdigheitshandling feila',
      actionLog: 'Handlingslogg',
      loadFailed: 'Ferdigheitshub feila ved lasting',
      previewFailed: 'Ferdigheitsutsikt feila',
      scanFailed: 'Sikkerheitsskanning feila',
      searchFailed: 'Hub-søk feila'
    },
    tabPlugins: 'Utvidingar',
    searchPlugins: 'Søk plugins...',
    pluginsCount: n => `${n} programtillegg`,
    pluginsEmptyTitle: 'Ingen plugins funne',
    pluginsEmptyDesc: 'Installer ein frå eit Git-repositorium ovanfor — agent-plugins held inert til dei er aktivert.',
    pluginsNoMatch: 'Ingen plugin passar denne søket',
    pluginsLoadFailed: 'Kunne ikkje laste plugins',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installert`,
    pluginsInstallFailed: 'Installering feila',
    pluginsInstallPlaceholder: 'owner/repo eller https://github.com/owner/repo',
    pluginsRescan: 'Skann på nytt',
    pluginsRescanFailed: 'Skanning feila',
    pluginsStatusDisabled: 'deaktivert',
    pluginsStatusEnabled: 'aktivert',
    pluginsSearchFailed: 'GitHub-søk feila',
    pluginsDiscoverAction: query => `Søk GitHub etter "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoria merkte med openamer-plugin for "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ingenting på GitHub for "${query}" — søket finn berre repositorium som har openamer-plugin-emnet, og uautentisert GitHub-søk er rate-limitt. Installer ein eksakt owner/repo ovanfor i staden.`,
    pluginsStatusInactive: 'inaktiv',
    pluginsToggleFailed: 'Kunne ikkje endre plugin-tilstanden'
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody:
        'Dette genererer eit nytt sett med forslag frå dette som utgangspunkt. Det kan ta nokre minutt.',
      genericError: 'Generasjonen feila — prøv igjen eller velg ein forslag.',
      referenceImageTooLarge: 'Referansemotstanden er for stor. Bruk ein som er under 16 MB.',
      referenceImageInvalid: 'Kunne ikkje lese referansemotstanden. Prøv ein PNG, JPG, WebP, eller GIF.',
      adopt: 'Ta over',
      startOver: 'Start på nytt',
      title: 'Generera eit hovuddyr',
      placeholder: 'Skriv ei beskriving for å generera…',
      promptHint: 'Skriv ei beskriving, trykk Enter for å teikne fire utsjått.',
      readyHint: 'Trykk Enter for å teikne fire utsjått frå beskrivinga.',
      generate: 'Generer',
      generating: 'Genererande…',
      retry: 'Prøv på nytt',
      hatch: 'Hakk opp',
      spawning: 'Frøying…',
      hatching: 'Hakkjer dyret ditt…',
      hatchingSub: 'Fører det til liv…',
      hatched: 'Det hakkte opp!',
      hatchComposing: 'Set saman det…',
      hatchSaving: 'nest der…',
      namePlaceholder: 'Gi dyret namn',
      staleBackend: 'Oppdater OpenAmer for å generera hovuddyr.',
      backgroundHint: 'Du kan lukkje dette — OpenAmer vil varsle deg når det er ferdig.',
      slowProviderHint: 'Dette kan ta fleire minutt',
      remix: 'Retime',
      hatchRow: (_state, done, total) => `Skisserer biletramme ${done} av ${total}…`,
      remixConfirmTitle: 'Lag ein ny vri på denne stilen?'
    },
    installTheme: {
      title: 'Installer tema…',
      pageTitle: 'Installer tema',
      placeholder: 'Søk i VS Code-markedet…',
      loading: 'Søker i markedet…',
      error: 'Kunne ikkje nå markedsplassen.',
      empty: 'Inga passande tema.',
      install: 'Installer',
      installing: 'Installerer…',
      installed: 'Installasert',
      installs: count => `${count} installasjonar`
    },
    settingsFields: 'Innstillingsfelt',
    mcpServers: 'MCP-serverar',
    archivedChats: 'Arkiverte samtalar',
    sections: {
      maintenance: 'Vedlikehald',
      sessions: 'Samtalar',
      usage: 'Bruksområde',
      system: 'System'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikk, sikkerheitskopier, curator og minnedata',
      sessions: 'Søk og administrer samtalar',
      system: 'Status, loggar og systemhandlar',
      usage: 'Tegn, kostnad og ferdigheita aktivitet over tid'
    },
    nav: {
      newChat: {
        title: 'Ny samtal',
        detail: 'Start ein ny samtal'
      },
      settings: {
        title: 'Innstillinger',
        detail: 'Konfigurer OpenAmer-skrivebordet'
      },
      skills: {
        title: 'Funksjonar',
        detail: 'Ferdigheitar, verktøy og MCP-serverar'
      },
      messaging: {
        title: 'Meldingssystem',
        detail: 'Set opp Telegram, Slack, Discord og meir'
      },
      artifacts: {
        title: 'Arter',
        detail: 'Utforsk genererte utdata'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Samtalar-panel',
        detail: 'Søk, merk og administrer samtalar'
      },
      system: {
        title: 'System-panel',
        detail: 'Vestagerstatus, loggar, oppstart/oppdatering'
      },
      usage: {
        title: 'Brukspanel',
        detail: 'Token, kostnader og ferdigheitsaktivitet'
      }
    },
    branches: 'Trådar',
    commands: 'Kommandarar',
    commandCenter: 'Kommandarsenter',
    appearance: 'Utsikt',
    settings: 'Innstillingar',
    changeTheme: 'Endra tema',
    changeColorMode: 'Endra fargemodus…',
    pets: {
      title: 'Hovuddyr',
      placeholder: 'Søk etter hovuddyr…',
      loading: 'Lastar petdex-utstillingsgaller…',
      error: 'Kunne ikkje någjast petdex-utstillingsgaller.',
      staleBackend: 'Start om igjen OpenAmer for å bruke hovuddyr — støtta føregår frå før denne funksjonen.',
      empty: 'Inga passande hovuddyr.',
      turnOff: 'Slå av',
      turnOn: 'Slå på',
      installed: 'Installasert',
      generatedTag: 'Generert',
      adoptFailed: 'Kunne ikkje adoptera dette dyret.',
      toggleFailed: 'Kunne ikkje veksla dyret.',
      noneAvailable: 'Inga hovuddyr tilgjengeleg — vel ein nedanfor for å installera.'
    },
    logSearchPlaceholder: 'Filtrer log-linjer...',
    maintenance: {
      runOps: 'Diagnostikk',
      doctor: 'Kjør diagnose',
      doctorDesc: 'Helsetest av installasjon, konfigurasjon og leverandører',
      securityAudit: 'Sikkerhetsrevisjon',
      securityAuditDesc: 'Risikokartlegging av konfigurasjon og ferdigheter',
      backup: 'Opprett sikkerhetskopi',
      backupDesc: 'Komprimér konfigurasjon, minner, ferdigheter og sesjoner',
      debugShare: 'Feilsøk deling',
      debugShareDesc: 'Last opp redigert rapport + logger, få delbare lenker (auto-slettar etter 6 timar)',
      debugShareRunning: 'Laster opp feilsøksrapport...',
      debugShareLinks: 'Delingslenker',
      debugShareFailed: 'Feilsøk deling feila',
      copyLink: 'Kopier lenken',
      linkCopied: 'Lenke kopiert',
      curator: 'Ferdighetssamlar',
      curatorDesc: 'Bakgrunnsrevisjon som arkiverar gamle ferdigheter',
      curatorPaused: 'Pausa',
      curatorActive: 'Aktiv',
      curatorDisabled: 'Deaktivert',
      curatorNeverRan: 'Ikkje kjørt',
      resume: 'Gjenoppta',
      runNow: 'Kjør no',
      memoryData: 'Minneverdi',
      memoryDataDesc: 'Innebygde minneverdiane ført inn i kvart sesjon',
      builtinMemory: 'Innebygd',
      userFile: 'Brukarprofil (USER.md)',
      empty: 'Tom',
      resetMemory: 'Tilbakestill minne',
      resetUser: 'Tilbakestill profil',
      resetAll: 'Tilbakestill begge',
      resetFailed: 'Minne-tilbakestill feila',
      running: 'Kjøyrande...',
      viewLog: 'Handlingslogg',
      curatorLastRun: when => `Sist køyrd ${when}`,
      pause: 'Pause',
      memoryProvider: name => `Aktiv leverandør: ${name}`,
      memoryFile: 'Agentminne (MEMORY.md)',
      bytes: size => size,
      resetConfirm: target => `Slette ${target}? Dette kan ikkje angrast.`,
      resetDone: files => `Sletta ${files}.`,
      actionStarted: name => `${name} er starta — følgjer loggen …`,
      actionFailed: name => `Klarte ikkje å starte ${name}`
    },
    close: 'Lukk kommandosenteret',
    paletteTitle: 'Kommandopalett',
    back: 'Tilbake',
    searchPlaceholder: 'Søk i økter, visingar og handlingar',
    goTo: 'Gå til',
    goToSession: 'Gå til økt',
    startInBranch: branch => `Ny samtale i ${branch}`,
    providerNavigate: 'Naviger',
    providerSessions: 'Økter',
    refresh: 'Oppdater',
    refreshing: 'Oppdaterer...',
    noResults: 'Fann ingen samsvarande resultat.',
    pinSession: 'Fest økta',
    unpinSession: 'Løys økta',
    exportSession: 'Eksporter økta',
    deleteSession: 'Slett økta',
    noSessions: 'Ingen økter enno.',
    gatewayRunning: 'Meldingsporten køyrer',
    gatewayStopped: 'Meldingsporten er stoppa',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive økter ${count}`,
    restartGateway: 'Start porten på nytt',
    gatewayRestartFailed: 'Omstart av porten mislukkast.',
    updateOpenAmer: 'Oppdater OpenAmer',
    actionRunning: 'køyrer',
    actionDone: 'ferdig',
    actionFailed: 'mislukka',
    actionStartedWaiting: 'Handling starta, ventar på status …',
    loadingStatus: 'Lastar status …',
    recentLogs: 'Siste loggar',
    noLogs: 'Ingen loggar er lasta enno.',
    days: count => `${count}nnonse`,
    statSessions: 'Økter',
    statApiCalls: 'API-kall',
    statTokens: 'Token inn/ut',
    statCost: 'Estimert kostnad',
    actualCost: cost => `faktisk ${cost}`,
    loadingUsage: 'Lastar inn bruksdata …',
    noUsage: period => `Ingen bruk dei siste ${period} dagane.`,
    retry: 'Prøv på nytt',
    dailyTokens: 'Daglege token',
    input: 'inndata',
    output: 'utdata',
    noDailyActivity: 'Ingen dagleg aktivitet.',
    topModels: 'Mest brukte modellar',
    noModelUsage: 'Ingen modellbruk enno.',
    topSkills: 'Mest brukte ferdigheiter',
    noSkillActivity: 'Ingen ferdigheitsaktivitet enno.',
    actions: count => `${count} handlingar`,
    logFile: 'Loggfil',
    logLevel: 'Nivå'
  },
  messaging: {
    search: 'Søk i meldingar...',
    loading: 'Laster meldingar-plattformer...',
    loadFailed: 'Meldingar-plattformer feila med å laste',
    states: {
      connected: 'Tilkobla',
      connecting: 'Koplar til',
      disabled: 'Deaktivert',
      fatal: 'Feil',
      gateway_stopped: 'Meldingsporten er stoppa',
      not_configured: 'Må setjast opp',
      pending_restart: 'Omstart krevst',
      retrying: 'Prøver på nytt',
      startup_failed: 'Oppstart feila'
    },
    unknown: 'Ukjend',
    hintPendingRestart: 'Start meldingsporten på nytt frå statuslinja for å ta i bruk denne endringa.',
    hintGatewayStopped: 'Start meldingsporten frå statuslinja for å kople til.',
    credentialsSet: 'Påloggingsopplysningar er lagra',
    needsSetup: 'Må setjast opp',
    gatewayStopped: 'Meldingsporten er stoppa',
    getCredentials: 'Hent påloggingsopplysningane dine',
    openSetupGuide: 'Opne oppsettsrettleiinga',
    required: 'Påkravd',
    recommended: 'Tilrådd',
    advanced: count => `Avansert (${count})`,
    noTokenNeeded:
      'Denne plattforma treng ikkje noko tilgangsteikn her. Bruk oppsettsrettleiinga ovanfor, og aktiver henne nedanfor.',
    enabled: 'Aktivert',
    disabled: 'Deaktivert',
    unsavedChanges: 'Ulagra endringar',
    saving: 'Lagrar …',
    saveChanges: 'Lagre endringar',
    saved: 'Lagra',
    replaceValue: 'Byt ut gjeldande verdi',
    openDocs: 'Opne dokumentasjonen',
    clearField: key => `Tøm ${key}`,
    enableAria: name => `Aktiver ${name}`,
    disableAria: name => `Deaktiver ${name}`,
    platformEnabled: name => `${name} aktivert`,
    platformDisabled: name => `${name} deaktivert`,
    restartToApply: 'Denne endringa trer i kraft etter at nettenesta er starta på nytt.',
    setupSaved: name => `Oppsettet for ${name} er lagra`,
    restartToReconnect: 'Nye påloggingsopplysningar trer i kraft etter at nettenesta er starta på nytt.',
    keyCleared: key => `${key} tømt`,
    setupUpdated: name => `Oppsettet for ${name} vart oppdatert.`,
    failedUpdate: name => `Klarte ikkje å oppdatera ${name}`,
    failedSave: name => `Klarte ikkje å lagre ${name}`,
    failedClear: key => `Klarte ikkje å tømme ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bottoken',
        help: 'Opprett ein bot med @BotFather, og lim inn tokenet du får.',
        placeholder: 'Lim inn Telegram-bottoken'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Tillatne Telegram-brukar-ID-ar',
        help: 'Tilrådd. Kommaskilde numeriske ID-ar frå @userinfobot. Utan dette kan kven som helst sende direktemeldingar til boten din.'
      },
      TELEGRAM_PROXY: {
        label: 'Mellomtenar-URL',
        help: 'Berre nødvendig på nettverk der Telegram er blokkert.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bottoken',
        help: 'Opprett ein applikasjon i utviklarportalen til Discord, legg til ein bot, og lim inn tokenet til boten.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Tillatne Discord-brukar-ID-ar',
        help: 'Tilrådd. Kommaskilde Discord-brukar-ID-ar.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Svarstil',
        help: 'første, alle eller av.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Tillat alle Discord-brukarar',
        help: 'Berre for utvikling. Når dette er på, kan alle sende direktemeldingar til boten utan ei tillatingsliste.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID for heimkanal',
        help: 'Kanal der boten sender meldingar på eige initiativ (cron-utdata, påminningar).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Namn på heimkanal',
        help: 'Visingsnamn for heimkanalen i loggar og statusutdata.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tillat alle iMessage-brukarar',
        help: 'Når dette er på, blir tillatingslista for BlueBubbles hoppa over.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tillat alle Mattermost-brukarar'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Heimekanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tillat alle QQ-brukarar'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Heimekanal for QQ',
        help: 'Standardkanal eller -gruppe for cron-levering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Namn på heimekanal for QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Bottoken for Slack',
        help: 'Bruk bottokenet frå OAuth og løyve etter at du har installert Slack-appen din.',
        placeholder: 'Lim inn bottoken for Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Apptoken for Slack',
        help: 'Bruk tokenet på appnivå som krevst for sokkelmodus.',
        placeholder: 'Lim inn apptoken for Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Tillatne brukar-ID-ar for Slack',
        help: 'Tilrådd. Kommaskilde Slack-brukar-ID-ar.'
      },
      MATTERMOST_URL: {
        label: 'Tenar-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Tillatne brukar-ID-ar',
        help: 'Tilrådd. Kommaskilde Mattermost-brukar-ID-ar.'
      },
      MATRIX_HOMESERVER: {
        label: 'Heimetenar-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tilgangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Brukar-ID for bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Tillatne Matrix-brukar-ID-ar',
        help: 'Tilrådd. Kommaskilde brukar-ID-ar i formatet @brukar:tenar.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL til Signal-bru',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL til ei køyrande signal-cli REST-bru.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonnummer',
        help: 'Nummeret som er registrert med signal-cli-brua di.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Tillatne Signal-brukarar',
        help: 'Tilrådd. Kommaskilde Signal-identifikatorar.'
      },
      WHATSAPP_ENABLED: {
        label: 'Slå på WhatsApp-bru',
        help: 'Vert sett automatisk av brytaren nedanfor. Ikkje endre dette med mindre du veit at du treng det.'
      },
      WHATSAPP_MODE: {
        label: 'Brumodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Tillatne WhatsApp-brukarar',
        help: 'Tilrådd. Telefonnummer eller WhatsApp-ID-ar skilde med komma.'
      }
    },
    platformIntro: {}
  },
  profiles: {
    soulSaved: 'SOUL.md spart',
    failedLoad: 'Klarte ikkje å laste profiler',
    failedDelete: 'Klarte ikkje å slette profiler',
    failedCopy: 'Klarte ikkje å kopier oppsettskommando',
    failedLoadSoul: 'Klarte ikkje å laste SOUL.md',
    failedSaveSoul: 'Klarte ikkje å spara SOUL.md',
    failedCreate: 'Klarte ikkje å opprette profil',
    failedRename: 'Klarte ikkje å endre namnet på profil',
    close: 'Lukk profilar',
    nameHint: 'Små bokstavar, siffer, bindestrekar og understrekar. Må starte med ein bokstav eller eit siffer.',
    title: 'Profilar',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Søk i profilar …',
    loading: 'Lastar profilar …',
    newProfile: 'Ny profil',
    allProfiles: 'Alle profilar',
    showAllProfiles: 'Vis alle profilar',
    switchToProfile: name => `Byt til ${name}`,
    manageProfiles: 'Administrer profilar …',
    actionsFor: name => `Handlingar for ${name}`,
    color: 'Farge…',
    colorFor: name => `Farge for ${name}`,
    setColor: color => `Set farge ${color}`,
    autoColor: 'Automatisk',
    noProfiles: 'Ingen profilar enno.',
    selectPrompt: 'Vel ein profil for å sjå detaljane.',
    refresh: 'Oppdater profilar',
    refreshing: 'Oppdaterer profilar',
    default: 'standard',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'miljø',
    defaultBadge: 'Standard',
    rename: 'Endra namn',
    renameMenu: 'Endra namn…',
    editSoul: 'Rediger SOUL.md…',
    copySetup: 'Kopier oppsett',
    copying: 'Kopierer...',
    modelLabel: 'Modell',
    skillsLabel: 'Ferdigheiter',
    notSet: 'Ikkje sett',
    soulDesc: 'Systeminstruksen og personainstruksjonane som er bygde inn i denne profilen.',
    soulOptional: 'valfritt',
    soulPlaceholder: mode => `Systeminstruksen / personaen for denne profilen.
Lat feltet stå tomt for å behalda standarden for ${mode}.`,
    soulPlaceholderCloned: 'klona',
    soulPlaceholderEmpty: 'tom',
    unsavedChanges: 'Ulagra endringar',
    loadingSoul: 'Lastar SOUL.md...',
    emptySoul: 'Tom SOUL.md — byrja å skrive personaen...',
    saving: 'Lagrar...',
    saveSoul: 'Lagre SOUL.md',
    deleteTitle: 'Slette profilen?',
    deleteDescPrefix: 'Dette slettar ',
    deleteDescMid: ' og fjernar ',
    deleteDescSuffix: '-mappa. Dette kan ikkje gjerast om.',
    deleting: 'Slettar...',
    createDesc: 'Profiler er uavhengige OpenAmer-miljø: separat konfig, ferdigheiter og SOUL.md.',
    nameLabel: 'Namn',
    cloneFrom: 'Klone frå',
    cloneFromNone: 'Ingen (tom)',
    cloneFromDesc: 'Kopierer konfig, ferdigheiter og SOUL.md frå den valde kildprofilen.',
    cloneFromDefault: 'Klone frå standardprofil',
    cloneFromDefaultDesc: 'Kopier konfig, ferdigheiter og SOUL.md frå din standardprofil.',
    invalidName: hint => `Ugyldig namn. ${hint}`,
    nameRequired: 'Namn er påkrevd.',
    creating: 'Opprettar...',
    createAction: 'Opprett profil',
    renameTitle: 'Endra profilnamn',
    renameDescPrefix: 'Endring oppdaterer profilkatalogen og eventuelle omskriftskript i ',
    renameDescSuffix: '.',
    newNameLabel: 'Nytt namn',
    renaming: 'Endrar...',
    created: 'Profil oppretta',
    renamed: 'Profil endra',
    deleted: 'Profil sletta',
    setupCopied: 'Oppsettskommando kopiert'
  },
  cron: {
    close: 'Stopp cron',
    title: 'Planlagte jobbar',
    search: 'Søk etter planlagte jobbar...',
    loading: 'Lastar planlagte jobbar...',
    states: {
      enabled: 'aktiv',
      scheduled: 'planlagt',
      running: 'kjører',
      paused: 'pause',
      disabled: 'deaktivert',
      error: 'feil',
      completed: 'fullført'
    },
    deliveryLabels: {
      local: 'Denne datamaskina',
      email: 'E-post',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Dagleg',
      weekdays: 'Hverdagar',
      weekly: 'Ukentleg',
      monthly: 'Månadsleg',
      hourly: 'Timeligg',
      'every-15-minutes': 'Kvar 15 minutt',
      custom: 'Eigendefinert'
    },
    scheduleHints: {
      daily: 'Kvar dag kl. 09:00',
      weekdays: 'Mandag til fredag kl. 09:00',
      weekly: 'Kvar mandag kl. 09:00',
      monthly: 'Den første dagen i kvar månad kl. 09:00',
      hourly: 'På toppen av kvart time',
      'every-15-minutes': 'Kvar 15 minutt',
      custom: 'Cron-syntaks eller naturlig språk'
    },
    days: {
      '0': 'Søndag',
      '1': 'Mandag',
      '2': 'Tysdag',
      '3': 'Onsdag',
      '4': 'Torsdag',
      '5': 'Fredag',
      '6': 'Laurdag',
      '7': 'Søndag'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dag ${value}`,
    everyDayAt: time => `Kvar dag kl. ${time}`,
    weekdaysAt: time => `Kvardagar kl. ${time}`,
    everyDayOfWeekAt: (day, time) => `Kvar ${day} kl. ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Månadleg den ${dayOfMonth}. dagen kl. ${time}`,
    topOfHour: 'Ved starten av kvar time',
    everyHourAt: minute => `Kvar time kl. :${minute}`,
    newCron: 'Ny cron',
    emptyDescNew:
      'Planlegg ein prompt til å køyre med eit cron-uttrykk. OpenAmer vil køyre han og levere resultata til destinasjonen du vel.',
    emptyDescSearch: 'Prøv eit breiare søk.',
    emptyTitleNew: 'Ingen planlagde oppgåver enno',
    emptyTitleSearch: 'Ingen treff',
    last: 'Sist:',
    next: 'Neste:',
    noRuns: 'Ingen køyringar enno',
    manage: 'Administrer',
    showRuns: 'Vis køyringar',
    hideRuns: 'Skjul køyringar',
    runHistory: 'Køyringshistorikk',
    actionsFor: title => `Handlingar for ${title}`,
    actionsTitle: 'Cron-oppgåvehandlingar',
    resume: 'Gjenoppta cron',
    pause: 'Paus cron',
    resumeTitle: 'Gjenoppta',
    pauseTitle: 'Paus',
    triggerNow: 'Køyr no',
    edit: 'Rediger cron',
    deleteTitle: 'Slette cron-oppgåve?',
    deleteDescPrefix: 'Dette vil fjerne ',
    deleteDescSuffix: ' permanent. Ho vil slutte å køyre umiddelbart.',
    deleting: 'Slettar...',
    resumed: 'Cron gjenoppteken',
    paused: 'Cron pausa',
    triggered: 'Cron utløyst',
    deleted: 'Cron sletta',
    created: 'Cron oppretta',
    updated: 'Cron oppdatert',
    failedLoad: 'Kunne ikkje laste cron-oppgåver',
    failedUpdate: 'Kunne ikkje oppdatere cron-oppgåve',
    failedTrigger: 'Kunne ikkje utløyse cron-oppgåve',
    failedDelete: 'Kunne ikkje slette cron-oppgåve',
    failedSave: 'Kunne ikkje lagre cron-oppgåve',
    editTitle: 'Rediger cron-oppgåve',
    createTitle: 'Ny cron-oppgåve',
    editDesc: 'Oppdater planen, prompten eller leveringsmålet. Endringar gjeld ved neste køyrig.',
    createDesc:
      'Planlegg ein prompt til å køyre automatisk. Bruk cron-syntaks eller ei naturleg frase som "kvart 15. minutt".',
    nameLabel: 'Namn',
    namePlaceholder: 'Morgonbriefing',
    promptLabel: 'Ledetekst',
    promptPlaceholder: 'Oppsummer ulesne Slack-trådar og send dei 5 viktigaste på e-post...',
    frequencyLabel: 'Frekvens',
    deliverLabel: 'Lever til',
    deliverNeedsHomeChannel: 'set ein heimkanal først',
    modelLabel: 'Modell',
    modelDefault: 'Standard (global modell)',
    customScheduleLabel: 'Eiga tidsplan',
    customPlaceholder: '0 9 * * * eller kvardagar kl. 09',
    customHint: 'Cron-uttrykk, eller frasar som "kvar time" eller "kvardagar kl. 09".',
    optional: 'Valfritt',
    promptRequired: 'Ledetekst er påkravd.',
    promptScheduleRequired: 'Ledetekst og tidsplan er påkravde.',
    scheduleRequired: 'Tidsplan er påkravd.',
    scriptOnlyEditHint: 'Berre skript-jobb (ingen AI-ledetekst). Jobb-ID:',
    saveChanges: 'Lagre endringar',
    createAction: 'Opprett cron',
    tabs: {
      jobs: 'Jobbar',
      blueprints: 'Blåkopiar'
    },
    blueprints: {
      tab: 'Blåkopiar',
      startFrom: 'Start frå',
      custom: 'Tilpassa',
      subtitle: 'Ferdige automatiseringar',
      dialogDesc: 'Fyll ut detaljane og planlegg det.',
      scheduleIt: 'Planlegg det',
      scheduling: 'Planlegg...',
      scheduled: 'Blåkopi planlagd',
      loading: 'Lastar blåkopiar...',
      failedLoad: 'Kunne ikkje laste blåkopiar',
      emptyTitle: 'Ingen blåkopiar tilgjengelege',
      emptyDesc: 'Ingen automatiseringsblåkopiar er tilgjengelege på denne bakenden.'
    },
    runOk: 'Greitt',
    runFailed: 'Mislykka'
  },
  install: {
    incompleteTokenTest: 'Skriv inn ein sessions token før du testar dette grensesnittet.',
    testConnection: 'Test tilkobling',
    applyRemote: 'Tilpass og gjenkoble',
    backToSetup: 'Tilbake',
    failedTitle: 'Installasjonen feila',
    settingUpTitle: 'Set opp OpenAmer Agent',
    finishingTitle: 'Ferdigstiller',
    failedDesc:
      'Ein av installasjonstrinnane feila. På Windows kan dette skje om ein OpenAmer CLI eller skrivebordsimplement er køyrande. Stopp alle køyrande OpenAmer instansar, så prøv igjen. Sjå detaliane nedanfor eller loggen på skrivebordet for heile teksten.',
    activeDesc:
      'Dette er ein engangsinstallasjon. OpenAmer-installatøren nedlastar avhengigheiter og konfigurerar maskina di. Køyringar etterpå vil hoppe over dette steget.',
    fetchingManifest: 'Henter installatørmanifest...',
    error: 'Feil',
    hideOutput: 'Gjem installatørutdata',
    showOutput: 'Vis installatørutdata',
    noOutput: 'Ingen utdata enda.',
    cancelling: 'Avbrytande...',
    cancelInstall: 'Avbryt installasjon',
    transcriptSaved: 'Fulltekst lagra til',
    copiedOutput: 'Kopiert!',
    copyOutput: 'Kopier utdata',
    reloadRetry: 'Last på nytt og prøv igjen',
    stageStates: {
      pending: 'Ventande',
      running: 'Installerer',
      succeeded: 'Ferdig',
      skipped: 'Hoppa over',
      failed: 'Mislykkast'
    },
    oneTimeTitle: 'OpenAmer treng ein ein gangs installasjon',
    installCommand: 'Installasjonskommando',
    copyCommand: 'Kopier kommando',
    viewDocs: 'Sjå dokumentasjonen for installasjon',
    installTo: 'Blir installert til',
    retryAfterRun: 'Eg har køyrt den -- prøv på nytt',
    setupChoiceTitle: 'Set opp OpenAmer Desktop',
    setupChoiceDesc:
      'Kople denne appen til ein OpenAmer-gateway du allereid køyrer, eller installer OpenAmer lokalt på denne datamaskinen.',
    connectExistingTitle: 'Kople til eksisterande OpenAmer',
    connectExistingShort: 'Kople til eksisterande',
    connectExistingDesc:
      'Bruk ein fjernbackend med ein sesjonstoken eller innlogging i nettlesaren. Ingen lokal installasjon vil starte.',
    installLocalTitle: 'Installer OpenAmer lokalt',
    installLocalDesc: 'Last ned OpenAmer, opprett Python-miljøet, og køyr backenden på denne datamaskinen.',
    localStartUnavailable:
      'Den lokale installasjonen kunne ikkje starte. Start OpenAmer Desktop på nytt og prøv på nytt.',
    remoteSetupTitle: 'Kople til eksisterande OpenAmer',
    remoteSetupDesc:
      'Skriv inn gateway-URL-en. OpenAmer Desktop oppdagar om ein treng token eller innlogging i nettlesaren.',
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Bruk grunn-URL-en til OpenAmer-gatewayen, inkludert https:// når fjern.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Oppdagar gateway-autentisering...',
    probeError: 'Kunne ikkje nå den OpenAmer-gatewayen.',
    identityProvider: 'identitetsleverandøren din',
    authTitle: 'Autentisering',
    unsupportedDesc: platform =>
      `Automatisk installasjon ved første oppstart er enno ikkje tilgjengeleg på ${platform}. Opne terminalen og køyr kommandoen nedanfor, og start deretter dette programmet på nytt. Seinare oppstartar hoppar over dette trinnet.`,
    authNeedsOauth: provider => `Logg inn med ${provider} før du testar denne inngangsporten.`,
    authSignedIn: 'Innlogging i nettlesaren er fullført.',
    connected: 'Tilkopla',
    signIn: 'Logg inn',
    signInWith: provider => `Logg inn med ${provider}`,
    enterUrlFirst: 'Skriv inn ein URL til inngangsporten først.',
    signInIncomplete: 'Innloggingsvindauget vart lukka før autentiseringa var fullført.',
    tokenTitle: 'Sesjonstoken',
    tokenDesc: 'Lim inn sesjonstokenet frå .env-fila til den eksterne inngangsporten.',
    pasteSessionToken: 'Lim inn sesjonstoken',
    incompleteSignInTest: 'Logg inn før du testar denne OAuth-beskytta inngangsporten.',
    testSucceeded: (baseUrl, version) => `Tilkopla til ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} av ${total} steg fullført`,
    currentStage: stage => ` -- no: ${stage}`,
    lines: count => `${count} linje${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'La oss sette opp deg med OpenAmer Agent',
    headerDesc: 'Koble til ein modellleverandør for å starte prating. Mesteparten av valma tar ein klikk.',
    preparingInstall: 'OpenAmer ferdigstiller installasjon. Dette tar vanlegvis mindre enn eitt minutt første gong.',
    starting: 'Startar OpenAmer…',
    lookingUpProviders: 'Ser etter leverandørar...',
    collapse: 'Skjul',
    otherProviders: 'Andre leverandørar',
    haveApiKey: 'Eg har ein API-nøkkel',
    chooseLater: 'Eg vel ein leverandør seinare',
    recommended: 'Anbefalt',
    connected: 'Tilkobla',
    featuredPitch: 'Ein abonnement, 300+ frontlinjemodellar — den anbefalte måten å kjøre OpenAmer på',
    fireworksPitch: 'direkte modell API — frontlinjemodellar hosta av Fireworks',
    openRouterPitch: 'Ein nøkkel, hundrevis av modellar — ein solid standardval',
    apiKeyOptions: {
      fireworks: {
        short: 'direkte modell API',
        description: 'Direkte tilgang til modellar hosta av Fireworks AI.'
      },
      openrouter: {
        short: 'ein nøkkel, mange modellar',
        description: 'Hostar hundrevis av modellar bak ein enkelt nøkkel. God standard for nye installasjonar.'
      },
      openai: {
        short: 'GPT-klass modellar',
        description: 'Direkte tilgang til OpenAI-modellar.'
      },
      gemini: {
        short: 'Gemini-modellar',
        description: 'Direkte tilgang til Google Gemini-modellar.'
      },
      xai: {
        short: 'Grok-modellar',
        description: 'Direkte tilgang til xAI Grok-modellar.'
      },
      local: {
        short: 'Selv-verta',
        description:
          'Pepp OpenAmer til ein lokal eller selv-verta OpenAI-kompatibel slutpunkt (vLLM, llama.cpp, Ollama, osv).'
      }
    },
    backToSignIn: 'Tilbake til pålogging',
    getKey: 'Få ein nøkkel',
    replaceCurrent: 'Erstatte verdi på nytt',
    pasteApiKey: 'Lim inn API-nøkkel',
    localApiKeyPlaceholder: 'API-nøkkel (valfritt — berre dersom slutpunkta din krev det)',
    couldNotSave: 'Kort kunne ikkje lagre innloggingsdetekt.',
    connecting: 'Koblar',
    update: 'Oppdater',
    flowSubtitles: {
      pkce: 'Opnar nettlesaren din for pålogging, og held fram her',
      device_code: 'Opnar ei verifiseringsside i nettlesaren — OpenAmer koblar automatisk',
      external: 'Logg på ein gong i terminalen, og kome attende til chatt'
    },
    signInFailed: 'Pålogging mislykkast. Prøv igjen.',
    pickDifferentProvider: 'Vel ein annan leverandør',
    authorizeThere: 'Opprett tilgang til OpenAmer der',
    copyAuthCode: 'Kopier tilgangskoden og lim den inn nedanfor.',
    pasteAuthCode: 'Lim inn tilgangskode',
    reopenAuthPage: 'Åpne igjen tilgangssida',
    reopenSignInPage: 'Åpne igjen påloggingssida',
    waitingAuthorize: 'venta på at du skal opprette tilgang...',
    signedIn: 'Eg har logga på',
    reopenVerification: 'Åpne igjen verifiseringssida',
    copy: 'Kopier',
    defaultModel: 'Standardmodell',
    freeTier: 'Gratisnivå',
    free: 'Frite',
    change: 'Endre',
    startChatting: 'Byrja',
    startingSignIn: provider => `Startar innlogging for ${provider}...`,
    verifyingCode: provider => `Stadfestar koden din med ${provider}...`,
    connectedProvider: provider => `${provider} tilkopla`,
    connectedPicking: provider => `${provider} tilkopla. Vel ein standardmodell...`,
    signInWith: provider => `Logg inn med ${provider}`,
    openedBrowser: provider => `Vi opna ${provider} i nettlesaren din.`,
    autoBrowser: provider =>
      `Vi opna ${provider} i nettlesaren din. Godkjenn OpenAmer der, så blir du automatisk kopla til — ingenting å kopiere eller lime inn.`,
    externalPending: provider =>
      `${provider} loggar inn via eigen CLI. Køyr denne kommandoen i ein terminal, kom så tilbake og vel «Eg har logga inn»:`,
    deviceCodeOpened: provider => `Vi opna ${provider} i nettlesaren din. Skriv inn denne koden der:`,
    pro: 'Proff',
    price: (input, output) => `${input} inn / ${output} ut per Mtok`,
    docs: provider => `Dokumentasjon for ${provider}`
  },
  modelPicker: {
    title: 'Bytt modell',
    current: 'no:',
    unknown: '(ukjent)',
    search: 'Filtrer leverandørar og modellar...',
    noModels: 'Ingen modellar funne.',
    addProvider: 'Legg til leverandør',
    loadFailed: 'Klarte ikkje å lasta modellar',
    noAuthenticatedProviders: 'Ingen autentiserte tilbydarar.',
    pro: 'Proff',
    proNeedsSubscription: 'Proff-modellar krev eit betalt OpenAmer-abonnement.',
    free: 'Gratis',
    freeTier: 'Gratisnivå',
    priceTitle: 'Pris for inndata / utdata per million tokens',
    wasPrice: 'var'
  },
  fileMenu: {
    revealFileManager: 'Opne innehaldsmappe',
    revealInSidebar: 'Vis i filtre',
    copyPath: 'Kopier sti',
    copyRelativePath: 'Kopier relativ sti',
    rename: 'Gi nytt namn…',
    delete: 'Slett',
    renameTitle: 'Gi nytt namn',
    renameLabel: 'Nytt namn',
    deleteBody: 'Det blir flytta til papirkorga — du kan hente det tilbake derfra.',
    pathCopied: 'Sti kopiert',
    revealFinder: 'Vis i Finder',
    revealExplorer: 'Visa i filutforskaren',
    deleteTitle: name => `Slett ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop er klar',
    steps: {
      connectingGateway: 'Kople til live desktop-gateway',
      loadingSettings: 'Lastar OpenAmer-innstillingar',
      loadingSessions: 'Lastar nylige økter',
      startingDesktopConnection: 'Startar desktop-tilkopling',
      startingOpenAmerDesktop: 'Startar OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer bakgrunnsprosess avslutta.',
      backgroundExitedDuringStartup: 'OpenAmer bakgrunnsprosess avslutta under oppstart.',
      backendStopped: 'Bakenden stoppa',
      desktopBootFailed: 'Desktop-oppstart mislukkast',
      gatewayConnectionLost: 'Mista tilkoplinga til gatewayen',
      gatewaySignInRequired: 'Gateway-innlogging er nødvendig',
      ipcBridgeUnavailable: 'Desktop IPC-brugga er utilgjengeleg.'
    },
    failure: {
      title: 'OpenAmer kunne ikkje starte',
      description:
        'Bakgrunnsgatewayen starta ikkje. Prøv eit av rekupereringstapa nedan. Ingenting her slettar samtalane eller innstillingane dine.',
      remoteTitle: 'Innlogging til fjerngateway er nødvendig',
      remoteDescription:
        'Fjerngateway-økta di er utgått. Logg inn på nytt for å kople til igjen. Ingenting her slettar samtalane eller innstillingane dine.',
      retry: 'Prøv igjen',
      repairInstall: 'Reparer installasjonen',
      useLocalGateway: 'Bruk lokal gateway',
      gatewaySettings: 'Gateway-innstillingar',
      back: 'Tilbake',
      openLogs: 'Opn loggar',
      repairHint: 'Reparering køyrer installasjonsprogrammet på nytt og kan ta nokre minutt på ein ny maskin.',
      signOutAndSignIn: 'Logg ut og inn',
      remoteFailureHint:
        'Kontroller gateway-URL-en og innlogginga under Gateway-innstillingar, eller bytt til lokal gateway.',
      hideRecentLogs: 'Skjul nylige loggar',
      showRecentLogs: 'Vis nylige loggar',
      signedInTitle: 'Innlogga',
      signedInMessage: 'Kople til fjerngatewayen på nytt…',
      remoteSignInHint: signInLabel =>
        `Loggar ut av den lagrede eksterne nettlesarsesjonen, opnar deretter ${signInLabel}. Bruk lokal gate for å bytte til den inkluderte bakenden i staden.`,
      signInIncompleteTitle: 'Innlogging ufullstendig',
      signInIncompleteMessage: 'Innloggingsvindauget lukkast før autentisering var ferdig.',
      signInFailed: 'Innlogging mislyktes',
      signInToRemoteGateway: 'Logg inn på ekstern gate',
      signInWithProvider: provider => `Logg inn med ${provider}`,
      identityProvider: 'din identitetsleverandør'
    },
    desktopBootFailedWithMessage: message => `Oppstart av skrivebord mislyktes: ${message}`
  },
  sidebar: {
    row: {
      branchFrom: 'Grein',
      rename: 'Gi nytt namn',
      archive: 'Arkiv',
      newWindow: 'Nytt vindauge',
      hideTabBar: 'Skjul faneplan',
      openInNewTab: 'Opne i ny fane',
      openInSplit: 'Opne delt',
      copyIdFailed: 'Klarte ikkje å kopiere sesjons-ID',
      sessionActions: 'Sesjonshandlingar',
      sessionRunning: 'Køyrer',
      needsInput: 'Treng inputen din',
      waitingForAnswer: 'Ventar på svaret ditt',
      finishedUnread: 'Ferdig — ulest',
      backgroundRunning: 'Bakgrunnsoppgåve køyrer',
      renamed: 'Har fått nytt namn',
      renameFailed: 'Klarte ikkje å gi nytt namn',
      renameTitle: 'Gi sesjonen nytt namn',
      renameDesc: 'Gi denne chatten ein hugleg tittel. Lat vere tomt for å tømme.',
      untitledPlaceholder: 'Namnlaus sesjon',
      ageNow: 'no',
      ageHour: 't',
      ageMin: 'min',
      pin: 'Fest',
      unpin: 'Løys ut',
      copyId: 'Kopier ID',
      export: 'Eksporter',
      actionsFor: title => `Handlingar for ${title}`,
      handoffOrigin: platform => `Overført frå ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Samtale ${id}`,
      ageDay: 'd'
    },
    dateDivider: {
      today: 'Tidlegare i dag',
      yesterday: 'I går',
      thisWeek: 'Tidlegare denne veka',
      lastWeek: 'Forrige veka',
      thisMonth: 'Tidlegare denne månaden'
    },
    nav: {
      artifacts: 'Artefaktar',
      'new-session': 'Ny økt',
      skills: 'Kapabilitetar',
      messaging: 'Meldingar'
    },
    searchAria: 'Søk i økter',
    searchPlaceholder: 'Søk i økter…',
    clearSearch: 'Tøm søket',
    results: 'Resultat',
    pinned: 'Festa',
    sessions: 'Økter',
    cronJobs: 'Cron-jobbar',
    groupAriaGrouped: 'Vis økter som éi enkel liste',
    groupAriaUngrouped: 'Grupper økter etter arbeidsområde',
    showProjects: 'Vis prosjekt',
    showSessions: 'Vis økter',
    groupTitleGrouped: 'Avgrupper økter',
    groupTitleUngrouped: 'Grupper etter arbeidsområde',
    allPinned: 'Alt her er festa. Løsne ein samtale for å vise han under nylege.',
    shiftClickHint: 'Shift-klikk på ein samtale for å feste',
    noWorkspace: 'Ikkje noko arbeidsområde',
    noProject: 'Ikkje noko prosjekt',
    projectEmpty: 'Ingen økter enno',
    noSessions: 'Ingen økter enno',
    projects: {
      sectionLabel: 'Prosjekt',
      newButton: 'Nytt prosjekt',
      createTitle: 'Nytt prosjekt',
      createDesc: 'Namngi eit arbeidsområde og legg til éin eller fleire mappar.',
      renameTitle: 'Gi prosjektet nytt namn',
      addFolderTitle: 'Legg til mappe',
      namePlaceholder: 't.d. Skunkworks',
      foldersLabel: 'Mappar',
      ideaLabel: 'Idé',
      ideaPlaceholder: 'Kva handlar dette prosjektet om? (lagrast i IDEA.md)',
      ideaGenerate: 'Generer idé',
      ideaGenerating: 'Genererer…',
      ideaShuffle: 'Stokk malar',
      noFolders: 'Ingen mappar er lagde til enno.',
      addFolder: 'Legg til mappe',
      primaryBadge: 'primær',
      removeFolder: 'Fjern',
      create: 'Opprett',
      menu: 'Prosjekthandlingar',
      menuRename: 'Endre namn',
      menuAppearance: 'Utsjånad',
      noColor: 'Ingen farge',
      menuAddFolder: 'Legg til mappe',
      menuSetActive: 'Set som aktiv',
      menuDelete: 'Slett',
      reveal: 'Vis i mappe',
      copyPath: 'Kopier bane',
      removeFromSidebar: 'Skjul frå sidefeltet',
      createFailed: 'Kunne ikkje opprette prosjekt',
      staleBackend:
        'Oppdater OpenAmer-backend for å opprette prosjekt — backenden din er eldre enn denne skrivebordsappen (Innstillingar → Oppdateringar → Backend).',
      deleteConfirm:
        'Dette fjernar det lagra prosjektet frå OpenAmer. Filer, git-repo og arbeidstre vert ikkje påverka.',
      startWork: 'Nytt arbeidstre',
      newWorktreeTitle: 'Nytt arbeidstre',
      newWorktreeDesc: 'Gje greina eit namn for dette arbeidstreet.',
      branchPlaceholder: 't.d. mi-funksjon',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Søk etter greiner…',
      baseBranchNone: 'Ingen greiner funne',
      startWorkFailed: 'Kunne ikkje opprette arbeidstre',
      convertBranch: 'Konverter ei grein…',
      convertBranchTitle: 'Konverter ei grein',
      convertBranchDesc: 'Opne utsjekka greiner, eller opprett eit arbeidstre for ei ledig grein.',
      convertBranchPlaceholder: 'Søk etter greiner…',
      convertBranchInstead: 'Konverter ei eksisterande grein',
      branchOpenExisting: 'opne',
      branchSwitchHome: 'byt heim',
      branchCreateWorktree: 'nytt arbeidstre',
      branchesLoading: 'Lastar greiner…',
      noBranches: 'Ingen greiner funne',
      removeWorktree: 'Fjern arbeidstre',
      removeWorktreeFailed: 'Kunne ikkje fjerne arbeidstre (ikkje committa endringar?)',
      removeWorktreeConfirm:
        'Fjern det frå git (slettar arbeidstremappa; greina vert bevart), eller berre skjul feltet frå sidefeltet og lat arbeidstreet liggje på disken.',
      removeWorktreeDirty:
        'Dette arbeidstreet har ikkje committa endringar. Tving fjerning (kastar desse endringane), eller berre skjul feltet og behald det på disken.',
      forceRemove: 'Tving fjerning',
      enter: label => `Opne ${label}`,
      reorder: label => `Endre rekkjefølgje på ${label}`,
      toggle: label => `Veksle ${label}-sesjonar`,
      back: 'Alle prosjekt'
    },
    noMatch: query => `Ingen økter samsvarar med «${query}».`,
    newSessionIn: label => `Ny sesjon i ${label}`,
    showMoreIn: (count, label) => `Vis ${count} fleire i ${label}`,
    loading: 'Lastar…',
    loadMore: 'Last fleire',
    loadCount: step => `Last ${step} fleire`
  },
  composer: {
    message: 'Melding',
    placeholderStarting: 'Startar OpenAmer...',
    placeholderReconnecting: 'Kastar tilkopling til OpenAmer…',
    placeholderFollowUp: 'Send oppfølgingsmelding',
    startVoice: 'Start stemmesamtale',
    queueMessage: 'Legg melding i kø',
    steer: 'Styr denne køyringa',
    stop: 'Stopp',
    speaking: 'Snakkar',
    transcribing: 'Skriv ut',
    thinking: 'Tenkjer',
    wakingProfile: profile => `Vekkar ${profile}…`,
    newSessionPlaceholders: [
      'Kva byggjer vi?',
      'Gje OpenAmer ei oppgåve',
      'Kva tenkjer du på?',
      'Beskriv kva du treng',
      'Kva skal vi ta tak i?',
      'Spør om kva som helst',
      'Start med eit mål'
    ],
    followUpPlaceholders: [
      'Send ei oppfølging',
      'Legg til meir kontekst',
      'Presiser førespurnaden',
      'Kva er neste steg?',
      'Hald fram',
      'Press det vidare',
      'Juster eller hald fram'
    ],
    send: 'Send',
    muted: 'Dempet',
    listening: 'Lyttar',
    muteMic: 'Demp mikrofonen',
    unmuteMic: 'Slå på mikrofonen',
    stopListening: 'Stopp lyttinga og send',
    stopShort: 'Stopp',
    endConversation: 'Avslutt taljesamtale',
    endShort: 'Avslutt',
    stopDictation: 'Stopp diktering',
    transcribingDictation: 'Transkriberer diktering',
    voiceDictation: 'Talediktering',
    speakReplies: 'Les svar høgt',
    stopSpeakingReplies: 'Stopp å lese svar høgt',
    lookupLoading: 'Slår opp…',
    lookupNoMatches: 'Ingen treff.',
    lookupTry: 'Prøv',
    lookupOr: 'eller',
    commonCommands: 'Vanlege kommandoar',
    hotkeys: 'Hurtigtaster',
    helpFooter: 'opnar heile panelet · backspace lukkar',
    commandDescs: {
      '/help': 'full liste over kommandoar + hurtigtaster',
      '/clear': 'start ein ny økt',
      '/resume': 'hald fram ein tidlegare økt',
      '/details': 'kontroller detaljnivået på samtalen',
      '/copy': 'kopier utval eller siste assistentmelding',
      '/quit': 'avslutt openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referanse til filer, mapper, url-ar, git',
      'composer.slash': 'palett for skråstrek-kommandoar',
      'composer.help': 'denne raske hjelpa (slett for å lukke)',
      'composer.sendNewline': 'send · Shift+Enter for ny linje',
      'composer.sendQueued': 'send neste køyrde tur',
      'keybinds.openPanel': 'alle tastatursnarvegar',
      'composer.cancel': 'lukk popover · avbryt køyring',
      'composer.history': 'veksle mellom popover / historikk'
    },
    attachUrlTitle: 'Legg ved ein URL',
    attachUrlDesc: 'OpenAmer vil hente sida og inkludere han som kontekst for denne turen.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inkluder heile URL-en, t.d. ',
    attach: 'Legg ved',
    queued: count => `${count} I kø`,
    queuedPaused: count => `${count} I kø — pausa`,
    attachmentOnly: 'Tur med berre vedlegg',
    emptyTurn: 'Tom tur',
    attachments: count => `${count} vedlegg${count === 1 ? '' : 's'}`,
    editingInComposer: 'Redigerer i skrivfeltet',
    editingQueuedInComposer: 'Redigerer køyrd tur i skrivfeltet',
    queueEdit: 'Rediger',
    queueSendNext: 'Neste',
    queueSend: 'Send',
    queueDelete: 'Slett',
    queueResume: 'Hald fram',
    queueResumeTip: 'Satt på pause av Stop — hald fram med å sende dei køyrde turane',
    queueStuckTitle: 'Køyrd melding blei ikkje sendt',
    queueStuckBody: 'Ei køyrd tur heldt fram med å mislukkast. Ho står framleis i køya — prøv å sende ho att.',
    previewUnavailable: 'Førehandsvisning utilgjengeleg',
    previewLabel: label => `Førehandsvising ${label}`,
    couldNotPreview: label => `Kunne ikkje førehandsvise ${label}`,
    removeAttachment: label => `Fjern ${label}`,
    dictating: 'Dikterer',
    preparingAudio: 'Førebur lyd',
    speakingResponse: 'Talar svar',
    readingAloud: 'Les høgt',
    themeSuggestions: 'Forslag til skrivebordsdrakter',
    noMatchingThemes: 'Ingen passande drakter.',
    themeTryPre: 'Prøv ',
    themeTryPost: '.',
    attachLabel: 'Legg ved',
    files: 'Filer…',
    folder: 'Mappe…',
    images: 'Bilete…',
    pasteImage: 'Lim inn bilete',
    url: 'URL…',
    promptSnippets: 'Prompt-snippar…',
    tipPre: 'Tips: skriv ',
    tipPost: ' for å referere til filer i teksten.',
    snippetsTitle: 'Prompt-snippar',
    snippetsDesc: 'Vel ein startprompt for å leggje i skrivfeltet.',
    dropFiles: 'Dra filer for å legge ved',
    dropSession: 'Dra for å lenkje denne samtalen',
    snippets: {
      codeReview: {
        label: 'Kodegjennomgang',
        description:
          'Gjennomfør ein revisjon av denne endringa for regresjonar, manglande kanttilfelle og manglande testar.',
        text: 'Gå gjennom dette for feil, regresjonar og manglande testar.'
      },
      implementationPlan: {
        label: 'Implementeringsplan',
        description: 'Skisser ein framgangsmåte før du rører koden, slik at diffen held seg fokusert.',
        text: 'Lag ein kort implementeringsplan før du endrar kode.'
      },
      explainThis: {
        label: 'Forklar dette',
        description: 'Gå gjennom korleis den valde koden fungerer og lenk til nøkkelfilene.',
        text: 'Forklar korleis dette fungerer og peik meg til nøkkelfilene.'
      }
    },
    promptLab: {
      title: 'Ledetekstlab',
      description: 'Søk, bla etter emne eller lagre dine eigne ledetekstar.',
      searchPlaceholder: 'Finn ledetekstar',
      saved: 'Lagra ledetekstar',
      savedEmpty: 'Ingen lagra ledetekstar enno',
      topicsTitle: 'Emne',
      showLess: 'Vis mindre',
      showMore: 'Vis meir',
      filterAll: 'Alle',
      filterCore: 'OpenAmer',
      filterOwn: 'Finn',
      empty: 'Ingen ledetekstar passar',
      emptyHint: 'Vel eit anna emne eller tøm søket.',
      newPrompt: 'Ny ledetekst',
      newPromptTitle: 'Tittel',
      newPromptBody: 'Ledetekst med [plasshaldarar]',
      savePrompt: 'Lagre ledetekst',
      cancelPrompt: 'Avbryt',
      bookmark: 'Bokmerk ledetekst',
      unsavePrompt: 'Fjern bokmerke',
      removePrompt: 'Slett ledetekst',
      suggestedByCore: 'Foreslått av OpenAmer',
      createdByYou: 'Oppretta av deg',
      insertHint: 'på ein ledetekst blir han sett inn i skrivefeltet',
      topics: {
        analyze: 'Analyser',
        ask: 'Spør',
        assist: 'Hjelp',
        followUp: 'Oppfølging',
        code: 'Kode',
        create: 'Lag',
        edit: 'Rediger',
        learn: 'Lær',
        optimize: 'Optimaliser',
        personalize: 'Tilpass',
        prepare: 'Førebu',
        troubleshoot: 'Feilsøk'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Samanlikn AI-assistert analyse med manuell analyse for [føremål]: styrkar, blindsoner og kva metode som vinn i kva tilfelle.',
          title: 'Samanlikn AI med manuell analyse'
        },
        'compare-options': {
          body: 'List opp føremoner og ulemper ved [Alternativ A] og [Alternativ B] for [prosjekt] mot same kriterium, og anbefal deretter éitt med grunngjeving.',
          title: 'Vurder alternativ A og B'
        },
        'compare-history': {
          body: 'Samanlikn korleis [prosjekt eller tilnærmingar] presterte over [tidsrom] og trekk ut lærdomane som framleis gjeld.',
          title: 'Samanlikn tidlegare resultat'
        },
        'summarize-differences': {
          body: 'Oppsummer dei viktigaste skilnadene mellom [verktøy 1] og [verktøy 2] for [brukstilfelle] i ein tabell: kapasitet, kostnad, innsats, risiko.',
          title: 'Oppsummer skilnader mellom verktøy'
        },
        'root-cause': {
          body: 'Analyser [symptom] og skil rotårsak frå sideverknad. For kvar hypotese, nemn sjekken som ville motbevise ho.',
          title: 'Skil årsak frå symptom'
        },
        'measure-claim': {
          body: 'Påstanden min er [påstand]. Definer den nøyaktige målinga som ville bevise eller motbevise han, køyr ho deretter og rapporter talet.',
          title: 'Gjer ein påstand om til ei måling'
        },
        'clarify-scope': {
          body: 'Før du set i verk [oppgåve], spør meg om dei fem spørsmåla der svara ville endre designet mest.',
          title: 'Avklar før bygging'
        },
        'challenge-assumptions': {
          body: 'List opp alle antakelser denne planen gjør om [area]. Merk hvilke som er verifisert, og hvilke som er gjjetter.',
          title: 'Avslør skjulte antakelser'
        },
        'whats-missing': {
          body: 'Hva mangler her for å kunne kalle [goal] ferdig? Nevn mangler i bevis, tester, dokumentasjon og feilhåndtering hver for seg.',
          title: 'Hva mangler fortsatt'
        },
        'decision-record': {
          body: 'Skriv en kort beslutningspost for [decision]: kontekst, vurderte alternativer, valg, konsekvenser og hva som ville snudd det.',
          title: 'Skriv en beslutningspost'
        },
        'second-opinion': {
          body: 'Opptre som en skeptisk reviewer av [plan or code]. Hvor ville du satset at det brytes først, og hva er det billigste vernet mot det?',
          title: 'Få en uavhengig vurdering'
        },
        'plan-my-day': {
          body: 'Sorter det åpne arbeidet i dette prosjektet etter påvirkning, og velg de tre tingene jeg bør gjøre i dag, med begrunnelse for hver.',
          title: 'Planlegg dagen min'
        },
        'summarize-thread': {
          body: 'Sammendrag denne samtalen: beslutninger som er tatt, åpne spørsmål og hva som skjer neste. Hold det under 150 ord.',
          title: 'Sammendrag denne tråden'
        },
        'draft-reply': {
          body: 'Skriv et utkast til svar på [message] i min stemme: kort, saklig, ingen fyll. Nevn den ene tingen jeg fortsatt trenger fra dem.',
          title: 'Skriv et svarutkast'
        },
        checklist: {
          body: 'Gjør [goal] om til en ordnet sjekkliste med et verifiseringstrinn per punkt, slik at ingenting kan merkes som ferdig uten bevis.',
          title: 'Gjør dette om til en sjekkliste'
        },
        'meeting-notes': {
          body: 'Gjør disse notatene om til handlingspunkter med ansvarlig og neste steg, og list opp det som fortsatt er uavklart.',
          title: 'Notater til handlinger'
        },
        'resume-work': {
          body: 'Les den nåværende tilstanden til dette prosjektet og fortell meg nøyaktig hvor vi stoppet, hva som er verifisert, og det eneste neste steget.',
          title: 'Fortsett der vi stoppet'
        },
        'find-open-todos': {
          body: 'Søk i dette prosjektet etter TODO, FIXME og halvferdige kodestier, og ranger dem etter risiko hvis de blir liggende.',
          title: 'Finn løse tråder'
        },
        'recap-session': {
          body: 'Oppsummer forrige økt om [topic]: hva som ble endret på disk, hva som bare ble hevdet, og hva som fortsatt trenger bevis.',
          title: 'Oppsummer forrige økt'
        },
        'catch-up-changes': {
          body: 'Vis meg hva som har endret seg i dette repoet siden [date or commit], og skill mellom atferdsendringer, refaktoreringer og formatering.',
          title: 'Få oversikt over endringar'
        },
        'restore-context': {
          body: 'Bygg opp att konteksten min for [task] frå repoet og notata: kva det gjer, korleis det blir testa, og kvar det vanlegvis bryt saman.',
          title: 'Gjenopprett konteksten min'
        },
        'code-review': {
          body: 'Gå gjennom den gjeldande endringa for regresjonar, utelatne grensetilfelle og manglande testar. Rapporter funna etter alvorlegheitsgrad, med fil og linje.',
          title: 'Kodegjennomgang'
        },
        'implementation-plan': {
          body: 'Skriv ein kort implementeringsplan før du rører koden: filer, rekkjefølgje for endringar, risikoar og korleis kvart steg blir verifisert.',
          title: 'Implementeringsplan'
        },
        'explain-this': {
          body: 'Forklar korleis dette fungerer og vis meg nøkkelfilene: inngangspunkt, dataflyt og den lite opplagte delen.',
          title: 'Forklar denne koden'
        },
        'write-tests': {
          body: 'Skriv testane som denne endringa manglar, inkludert ein som feilar før rettinga. Køyr dei og vis utdata.',
          title: 'Skriv dei manglande testane'
        },
        'find-bug': {
          body: 'Finn ut kvifor [symptom] skjer. Lag éin hypotese om gongen, bevis eller avkreft han med ei måling, og endre koden først etterpå.',
          title: 'Finn feilen'
        },
        'tighten-diff': {
          body: 'Reduser denne endringa til den minste diffen som løyser problemet. List opp kva du ville utelate og kvifor.',
          title: 'Hald diffen liten'
        },
        'scaffold-feature': {
          body: 'Lag grunnstrukturen for [feature] ende til annan: datamodell, inngangspunkt, testar og dokumentasjon. Namngi kvar fil du opprettar.',
          title: 'Lag grunnstruktur for ein funksjon'
        },
        'write-readme': {
          body: 'Skriv ein README for dette prosjektet: kva det gjer, korleis ein køyrer det, korleis ein verifiserer at det fungerer, og dei kjende grensene.',
          title: 'Skriv README-en'
        },
        'api-endpoint': {
          body: 'Legg til eit endepunkt for [resource]: rute, validering, feiltilfelle og ein test per tilfelle. Følg dei eksisterande mønstra.',
          title: 'Legg til eit endepunkt'
        },
        'ui-component': {
          body: 'Bygg [component] med dei eksisterande primitva: tilstandar for lasting, tom, feil og full, pluss tastaturtilgang.',
          title: 'Bygg ein UI-komponent'
        },
        'sample-data': {
          body: 'Generer realistiske dømedata for [entity]: 20 rader som avdekkjer grensetilfella UI-et må tole.',
          title: 'Generer dømedata'
        },
        'rename-across': {
          body: 'Endre [old name] til [new name] overalt det brukes, inkludert tester, dokumentasjon og konfigurasjon. Vis listen før redigering.',
          title: 'Endre i koden'
        },
        'extract-function': {
          body: 'Ekstraher [block] til en navngitt funksjon med en test. Hold oppførselen identisk og forklar hvorfor navnet er riktigt.',
          title: 'Ekstraher en funksjon'
        },
        'migrate-api': {
          body: 'Migrer [call site] til [new API]. Vis hver oppførselsskille og abdeck hver med en test.',
          title: 'Migrer til ny API'
        },
        'update-deps': {
          body: 'Oppdater [dependency] til nyeste kompatible versjon, kjør sjekkene og rapportér hva gikk galt med diffen som fiksa det.',
          title: 'Oppdater avhengigheter'
        },
        'format-pass': {
          body: 'Kjør formatteren på [path] som egen commit slik neste faktiske endring er lesbar. Bevis at diffen bare gjelder formatering.',
          title: 'Formatter-pass'
        },
        'tour-codebase': {
          body: 'Gi meg en lesetur av denne koden: de fem filene som forstår mest av den, i riktig rekkefølge, med én setning hver.',
          title: 'Tur i koden'
        },
        'teach-concept': {
          body: 'Lær meg [concept] starting from what I already know about [related thing], with one worked example and one trap.',
          title: 'Lær meg begrepet'
        },
        'trace-dataflow': {
          body: 'Spor [value] frå der ho kjem inn i systemet til der ho blir lagra og vist. Namngje kvart hopp med fil og funksjon.',
          title: 'Trace dataflyten'
        },
        'quiz-me': {
          body: 'Gi meg ein quiz om [topic] med fem spørsmål som blir vanskelegare, og forklar dei eg svarar feil på.',
          title: 'Quiz meg'
        },
        'reading-list': {
          body: 'Gi meg en kort leseliste på [topic]: primary sources first, for each one what it answers and what it does not.',
          title: 'Utvalg av leseliste'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] og navn de tre største kostnadene med tall. Endre ingenting før målingen gjøres om.',
          title: 'Profil den varme stien'
        },
        'reduce-tokens': {
          body: 'Reduser token-kostnaden av [prompt or request] med halvparten uten å tape deler som endrer svaret. Vis før og etter.',
          title: 'Reduser token-kostnad'
        },
        'cache-plan': {
          body: 'Design cache for [call]: nøkkel, ugyldigelse, risiko for utdatert informasjon og testen som beviser at en utdatert lesing ikke kan skje.',
          title: 'Legg til ein cache'
        },
        'query-tuning': {
          body: 'Gjør [query] raskare og vis planen før og etter. Dersom planen ikkje endrar seg, seier du det og stoppar.',
          title: 'Optimaliser spørringa'
        },
        'bundle-size': {
          body: 'Forklar kva som gjorde [bundle] vokse med [size], og fjern det utan å endre oppførsel. Bevis størrelsesforskjellen.',
          title: 'Krymp pakken'
        },
        'set-tone': {
          body: 'Frå no av svar i [tone, e.g. blunt and short]. Held kode og commits på engelsk.',
          title: 'Sett tonen'
        },
        'set-format': {
          body: 'Svar med resultatet først, deretter høgst tre støttelinjer. Ingen innleiing, ingen oppsummering på slutten.',
          title: 'Sett svarformatet'
        },
        'define-boundaries': {
          body: 'Hugs desse reglane for dette prosjektet: alltid [do this], aldri [do that]. Bruk dei utan å spørje på nytt.',
          title: 'Definer kva du skal gjere og ikkje gjere'
        },
        'remember-context': {
          body: 'Lagre dette som varig kontekst: [fact]. Bruk det i framtidige sesjonar utan å spørje.',
          title: 'Hugs denne konteksten'
        },
        'explain-my-style': {
          body: 'Les dei siste meldingane mine og skildre arbeidsstilen min i fem punkt, og seier deretter kva du bør endre for å passe til han.',
          title: 'Les stilen min'
        },
        'release-checklist': {
          body: 'Skriv utgivingssjekklista for [version]: kva som er verifisert, kva som blir lansert, kva som blir kunngjort, og utløysaren for tilbakerulling.',
          title: 'Utgivingssjekkliste'
        },
        'migration-plan': {
          body: 'Skriv migreringsplanen for [change]: rekkjefølgja på stega, kva som kan køyrast to gonger trygt, og korleis du verifiserer kvart stadium.',
          title: 'Migreringsplan'
        },
        'test-plan': {
          body: 'Skriv testplanen for [feature]: tilfella som betyr noko, ein test for kvert, og kva du ville skrive først.',
          title: 'Testplan'
        },
        'risk-register': {
          body: 'List risikoane ved [plan] med sannsynlegheit, konsekvens og det billigaste tidlege signalet for kvar.',
          title: 'Risikoregister'
        },
        'rollback-plan': {
          body: 'Skriv tilbakerullingsplanen for [change]: nøyaktige steg tilbake, kva data som må bevast, og korleis du beviser at tilbakerullinga fungerte.',
          title: 'Tilbakerullingsplan'
        },
        'debug-repro': {
          body: 'Bygg den minste reproduksjonen av [bug] og vis at ho feiler. Ingen fiks før reprodusjonen er påliteleg.',
          title: 'Bygg ein reproduksjon'
        },
        'read-stacktrace': {
          body: 'Les denne stack trace-en, nemn den første ramma som høyrer til oss, og seie kva tilstand koden var i på det tidspunktet.',
          title: 'Les stack trace-en'
        },
        'flaky-test': {
          body: 'Finn ut kvifor [test] er ustabil: er det tidsbruk, delt tilstand eller miljøet? Rapporter provet, og fiks så årsaka.',
          title: 'Temme ein ustabil test'
        },
        'env-diff': {
          body: 'Samanlikn miljøet der [thing] fungerer med det der det feiler: versjonar, stiar, miljøvariablar, tillatelsar.',
          title: 'Samanlikn miljø'
        },
        'recover-state': {
          body: 'Denne tilstanden er øydelagt: [symptom]. Finn ut kva som enno er intakt, sikkerhetskopier det, og reparer med eitt verifiserbart steg om gangen.',
          title: 'Redde ein øydelagt tilstand'
        }
      }
    }
  },
  updates: {
    applyingClose: 'Dette vinduet blir lukka medan oppdateringa køyrer, og OpenAmer startar seg på nytt.',
    errorTitle: 'Oppdateringa blei ikkje fullført',
    errorBody: 'Ingen problem — ingenting gjekk tapt. Du kan prøve på nytt no.',
    notNow: 'Ikkje no',
    applyStatus: {
      preparing: 'Oppdaterer backend…',
      pulling: 'Backend blir oppdatert…',
      restarting: 'Starter backend på nytt for å laste inn oppdateringa…',
      notAvailable: 'Oppdatering er ikkje tilgjengeleg for denne backenden.',
      failed: 'Oppdateringa av backenden mislukkast.',
      noReturn:
        'Backenden kom ikkje tilbake på nett. Oppdateringa er kanskje ikkje fullført — sjekk verten for backenden.'
    },
    appErrors: {
      updateLocked:
        'Oppdateringa avslutta: eit anna OpenAmer-vindu eller ein terminal som køyrer openamer held denne installasjonen open. Lukk det og prøv på nytt.',
      updateFailed: 'Oppdateringa blei ikkje fullført. Ingen problem — ingenting gjekk tapt. Du kan prøve på nytt no.'
    },
    stages: {
      idle: 'Gjer klar…',
      prepare: 'Gjer klar…',
      fetch: 'Lastar ned…',
      pull: 'Nesten ferdig…',
      pydeps: 'Fullfører…',
      update: 'Oppdaterer OpenAmer…',
      rebuild: 'Byggjer skrivebordsappen på nytt…',
      restart: 'Startar OpenAmer på nytt…',
      done: 'Oppdatering fullført',
      manual: 'Oppdater frå terminalen din',
      guiSkew: 'Oppdater skrivebordsappen',
      error: 'Oppdatering pausa'
    },
    checking: 'Leitar etter oppdateringar…',
    checkFailedTitle: 'Kunne ikkje sjekke etter oppdateringar',
    tryAgain: 'Prøv igjen',
    notAvailableTitle: 'Oppdatering ikkje tilgjengeleg',
    unsupportedMessage: 'Denne versjonen av OpenAmer kan ikkje oppdatere seg sjølv innanfrå appen.',
    connectionRetry: 'Sjekk tilkoblinga og prøv igjen.',
    latestBody: 'Du køyrer den nyaste versjonen.',
    latestBodyBackend: 'Bakenden køyrer den nyaste versjonen.',
    allSetTitle: 'Alt er klart',
    availableTitle: 'Ny oppdatering tilgjengeleg',
    availableBody: 'Ein ny versjon av OpenAmer er klar til å installerast.',
    availableTitleBackend: 'Oppdatering for bakenden tilgjengeleg',
    availableBodyBackend: 'Ein nyare versjon av den tilkopla OpenAmer-backenden er klar til å installerast.',
    availableBodyNoChangelog:
      'Ein nyare versjon er klar. Utgjevingsnotat er ikkje tilgjengelege for denne installasjonstypen.',
    updateNow: 'Oppdater no',
    maybeLater: 'Kanskje seinare',
    moreChanges: count => `+ ${count} fleire endringar${count === 1 ? '' : 's'} inkludert.`,
    manualTitle: 'Oppdater frå terminalen din',
    manualBody:
      'Du installerte OpenAmer frå kommandolinja, så oppdateringar køyrer òg der. Lim inn dette i terminalen din:',
    manualPickedUp: 'OpenAmer tek i bruk den nye versjonen neste gong du startar det.',
    guiSkewTitle: 'Oppdater skrivebordsappen',
    guiSkewBody:
      'Backenden vart oppdatert, men denne skrivebordsapp-pakken vart ikkje endra. Oppdater eller installer OpenAmer-skrivebordsappen på nytt (AppImage / .deb / .rpm) slik at dei passar saman.',
    copy: 'Kopier',
    copied: 'Kopiert',
    done: 'Ferdig',
    applyingBody:
      'OpenAmer-oppdateraren tek over i eige vindauge og opnar OpenAmer automatisk på nytt når han er ferdig. Ikkje opne OpenAmer sjølv medan oppdateringa går føre seg.',
    applyingBodyBackend:
      'Den eksterne serverdelen utfører oppdateringa og vil starte på nytt. OpenAmer koplar seg automatisk til på nytt når han er tilbake.'
  },
  preview: {
    binaryTitle: 'Dette ser ut som ein binær fil',
    largeTitle: 'Denne fila er stor',
    previewAnyway: 'Sjå likevel',
    truncated: 'Viser dei første 512 KB.',
    noInlineTitle: 'Ingen inline-førevising',
    edit: 'Rediger',
    editing: 'Redigerer',
    unsavedChanges: 'Ulagra endringar',
    diskChangedTitle: 'Fila er endra på disk',
    diskChangedBody:
      'Denne fila er endra sidan du opna den. Vil du overskrive ho med versjonen din, eller forkaste endringane dine og laste ho på nytt?',
    overwrite: 'Overskriv',
    discardReload: 'Forkast og last på nytt',
    console: {
      deselect: 'Fjern markering',
      select: 'Marker oppføring',
      copyFailed: 'Kunne ikkje kopiere konsollresultatet',
      copyEntry: 'Kopier denne oppføringa',
      sendEntry: 'Send denne oppføringa til chat',
      resize: 'Endre storleik på førevisingskonsollen',
      title: 'Førevisingskonsoll',
      sendToChat: 'Send til chat',
      copySelected: 'Kopier det markerte til utklippstavla',
      copyAll: 'Kopier alt til utklippstavla',
      copy: 'Kopier',
      clear: 'Tøm',
      empty: 'Ingen konsollmeldingar enno.',
      promptHeader: 'Førevisingskonsoll:',
      sentTitle: 'Send til chat',
      messages: count => `${count} konsollmeldingar`,
      selected: count => `${count} valde`,
      sentMessage: count => `${count} logginnslag${count === 1 ? 'y' : 'ies'} lagt til i skrivefeltet`
    },
    web: {
      appFailedToBoot: 'Førevisingsappen klarte ikkje å startast',
      serverNotFound: 'Fann ikkje tenaren',
      failedToLoad: 'Kunne ikkje laste førevisinga',
      tryAgain: 'Prøv igjen',
      restarting: 'OpenAmer starter på nytt...',
      askRestart: 'Be OpenAmer om å starte tenaren på nytt',
      restartingTitle: 'Startar førevisingstenaren på nytt',
      restartingMessage: 'OpenAmer arbeider i bakgrunnen. Følg førevisingskonsollen for å sjå framgang.',
      restartFailed: 'Klarte ikkje å starte tenaren på nytt',
      hideConsole: 'Skjul førevisingskonsollen',
      showConsole: 'Vis førevisingskonsollen',
      hideDevTools: 'Skjul utviklarverktøya for førevising',
      openDevTools: 'Opne utviklarverktøya for førevising',
      lookingRestart: taskId => `OpenAmer leitar etter ein førehandsserver som skal startast på nytt (${taskId})`,
      startRestartFailed: message => `Klarte ikkje å starte serveromstart: ${message}`,
      finishedRestarting: message => `OpenAmer har starta førehandsserveren på nytt${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serveromstart feila: ${message}`,
      unknownError: 'ukjend feil',
      restartedTitle: 'Førehandsserveren starta på nytt',
      reloadingNow: 'Lastar førehandsvisinga på nytt no.',
      restartFailedTitle: 'Omstart av førehandsvisinga feila',
      restartFailedMessage: 'OpenAmer kunne ikkje starte serveren på nytt.',
      stillWorking:
        'OpenAmer arbeider framleis, men det har ikkje kome noko resultat frå omstarten enno. Serverkommandoen kan køyre i forgrunnen.',
      workspaceReloading: 'Arbeidsområdet vart endra, lastar førehandsvisinga på nytt',
      fileChanged: url => `Fila er endra, lastar førehandsvisinga på nytt: ${url}`,
      filesChanged: (count, url) => `${count} filendringar, lastar førehandsvisinga på nytt: ${url}`,
      watchFailed: message => `Klarte ikkje å overvake førehandsvisingfila: ${message}`,
      moduleMimeDescription:
        'Modulskript vert serverte med feil MIME-type. Dette tyder vanlegvis at ein statisk filserver serverer ein Vite/React-app i staden for utviklingsserveren til prosjektet.',
      loadFailedConsole: (code, message) => `Lasting feila${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Førehandsvisinga kunne ikkje nåast.',
      openTarget: url => `Opne ${url}`,
      fallbackTitle: 'Førehandsvising'
    },
    tab: 'Førehandsvising',
    closeTab: label => `Lukk ${label}`,
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høgre',
    closeAll: 'Lukk alle',
    closePane: 'Lukk førehandsvising',
    loading: 'Lastar førehandsvising',
    unavailable: 'Førehandsvising utilgjengeleg',
    opening: 'Opnar...',
    hide: 'Skjul',
    openPreview: 'Opne førehandsvising',
    openInBrowser: 'Opne i nettlesar',
    linkHint: '⌘/Ctrl-klikk for førehandsvising',
    sourceLineTitle: 'Klikk for å velje · shift-klikk for å utvide · dra til skrivefeltet',
    source: 'KILDE',
    renderedPreview: 'FØREHANDSVISING',
    diff: 'SKILNAD',
    unknownSize: 'ukjend storleik',
    binaryBody: label => `Førehandsvising av ${label} kan vise uleseleg tekst.`,
    largeBody: (label, size) => `${label} er ${size}. OpenAmer viser berre dei første 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} kan framleis leggjast ved som kontekst.`,
    saveFailed: message => `Kunne ikkje lagre: ${message}`
  },
  shell: {
    statusbar: {
      gatewayTitle: 'Status for OpenAmer-inferensgateway',
      agents: 'Agentar',
      closeAgents: 'Lukk agentar',
      openAgents: 'Opne agentar',
      openCron: 'Opne cron-jobbar',
      webhooks: 'Webhookar',
      openWebhooks: 'Opne webhookar',
      starmap: 'Minnegraf',
      openStarmap: 'Opne minnegraf',
      turnRunning: 'Køyrer',
      currentTurnElapsed: 'Tid brukt i gjeldande runde',
      contextUsage: 'Kontekstbruk',
      contextUsagePanel: {
        categories: {
          conversation: 'Samtale',
          memory: 'Minne',
          rules: 'Reglar',
          skills: 'Ferdigheiter',
          subagent_definitions: 'Definisjonar for underagentar',
          system_prompt: 'Systemprompt',
          tool_definitions: 'Verktøydefinisjonar',
          mcp: 'MCP'
        },
        empty: 'Ingen kontekstdata enno',
        loading: 'Lastar oppdeling…',
        title: 'Kontekstbruk',
        percentFull: percent => `${percent} % fullt`,
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Opne oppdeling av kontekstbruk',
      session: 'Økt',
      runtimeSessionElapsed: 'Tid brukt i køyretidsøkta',
      yoloOn:
        'YOLO på — godkjenner farlege kommandoar automatisk. Klikk for å slå av. Shift+click vekslar det globalt.',
      yoloOff: 'YOLO av — klikk for å godkjenne farlege kommandoar automatisk. Shift+click vekslar det globalt.',
      modelNone: 'ingen',
      noModel: 'ingen modell',
      switchModel: 'Byt modell',
      openModelPicker: 'Opne modellveljaren',
      modelPinned: 'Festa av deg; nye samtalar brukar denne i staden for standardvalet i Innstillingar',
      unknown: 'ukjend',
      restart: 'start på nytt',
      update: 'oppdatering',
      updateInProgress: 'Oppdatering pågår',
      commitsBehind: (count, branch) => `${count} innsending${count === 1 ? '' : 's'} bak ${branch}`,
      desktopVersion: version => `OpenAmer Skrivebord versjon ${version}`,
      backendVersion: version => `Bakende v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ekstern: ${host}`,
      connectionCloud: host => `Sky: ${host}`,
      connectionCloudTooltip: host => `Tilkopla til OpenAmer Cloud på ${host} · klikk for å administrere`,
      connectionSshTooltip: host => `Tilkopla via SSH til ${host} · klikk for å administrere`,
      connectionRemoteTooltip: host => `Tilkopla til ekstern backend ${host} · klikk for å administrere`,
      backendLabel: version => `bakende v${version}`,
      commit: sha => `innsjekk ${sha}`,
      branch: branch => `grein ${branch}`,
      closeCommandCenter: 'Lukk Command Center',
      openCommandCenter: 'Opne Command Center',
      showTerminal: 'Vis terminal',
      hideTerminal: 'Skjul terminal',
      gateway: 'Inngangsport',
      gatewayReady: 'klar',
      gatewayNeedsSetup: 'treng oppsett',
      gatewayChecking: 'sjekkar',
      gatewayConnecting: 'koplar til',
      gatewayOffline: 'frakobla',
      gatewayRestarting: 'startar på nytt…',
      subagents: count => `${count} underagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} feila`,
      running: count => `${count} køyrer`,
      cron: 'Cron',
      modelTitle: (provider, model) => `Modell · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Vinduskontrollar',
    paneControls: 'Panelkontrollar',
    appControls: 'Appkontrollar',
    modelMenu: {
      search: 'Søk etter modellar',
      noModels: 'Ingen modellar funne',
      editModels: 'Rediger modellar…',
      refreshModels: 'Oppdater modellar',
      fast: 'Rask'
    },
    modelOptions: {
      noOptions: 'Ingen alternativ for denne modellen',
      options: 'Val',
      thinking: 'Tenker',
      fast: 'Rask',
      effort: 'Innsats',
      minimal: 'Minimal',
      low: 'Lav',
      medium: 'Middels',
      high: 'Høg',
      xhigh: 'Svært høg',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Oppdatering av modellalternativ mislukkast',
      fastFailed: 'Oppdatering av rask modus mislukkast'
    },
    gatewayMenu: {
      gateway: 'Nettport',
      connected: 'Tilkopla',
      connecting: 'Koplar til',
      offline: 'Fråkopla',
      inferenceReady: 'Inferens klar',
      inferenceNotReady: 'Inferens ikkje klar',
      checkingInference: 'Sjekkar inferens',
      disconnected: 'Fråkopla',
      openSystem: 'Opne systempanel',
      connection: label => `Tilkopling: ${label}`,
      recentActivity: 'Nyleg aktivitet',
      viewAllLogs: 'Sjå alle loggar →',
      messagingPlatforms: 'Meldingsplattformer'
    },
    approvalMode: {
      title: 'Godkjenningsmodus',
      ariaLabel: mode => `Godkjenningsmodus: ${mode}`,
      manual: 'Manuell',
      manualDescription: 'Spør før handlingar som krev godkjenning',
      smart: 'Smart',
      smartDescription: 'Vurder handlingar automatisk og spør når det trengst',
      off: 'Av',
      offDescription: 'Køyr utan godkjenningsspørsmål'
    }
  },
  rightSidebar: {
    aria: 'Høgre sidepanel',
    panelsAria: 'Panel i høgre sidepanel',
    files: 'Filsystem',
    noFolderSelected: 'Ingen mappe vald',
    changeCwdTitle: 'Endre arbeidsmappe',
    terminal: 'Terminal',
    remotePickerTitle: 'Velj ekstern mappe',
    remotePickerDescription: 'Bla gjennom mapper på den tilkopla backenden.',
    remotePickerSelect: 'Vel mappe',
    folderTip: cwd => `${cwd} — klikk for å byte mappe`,
    openFolder: 'Opne mappe',
    refreshTree: 'Oppdater treet',
    collapseAll: 'Slå saman alle mapper',
    previewUnavailable: 'Førehandsvising utilgjengeleg',
    couldNotPreview: path => `Kunne ikkje førehandsvisa ${path}`,
    noProjectTitle: 'Ingen prosjekt',
    noProjectBody: 'Opne eit prosjekt for å bla gjennom filene og sjå gjennom endringar.',
    noProjectOpen: 'Ingen prosjekt opna',
    noDiffs: 'Ingen skilnader',
    unreadableTitle: 'Uleseleg',
    unreadableBody: error => `Kunne ikkje lesa denne mappa (${error}).`,
    emptyTitle: 'Tom',
    emptyBody: 'Denne mappa er tom.',
    treeErrorTitle: 'Feil i treet',
    treeErrorBody: 'Filtreet fekk ein feil ved vising av denne mappa.',
    tryAgain: 'Prøv igjen',
    loadingTree: 'Lastar filtreet',
    loadingFiles: 'Lastar filer',
    terminalHide: 'Skjul terminal',
    terminalsAria: 'Terminalar',
    terminalNew: 'Ny terminal',
    terminalCloseOthers: 'Lukk andre',
    terminalCloseAll: 'Lukk alle',
    addToChat: 'Legg til i samtalen'
  },
  assistant: {
    tool: {
      titles: {
        image_generate: {
          done: 'Generert bilete',
          pending: 'Genererer bilete',
          pendingAction: 'Genererer'
        },
        list_files: {
          done: 'Lista filer',
          pending: 'Listar filer',
          pendingAction: 'Listar'
        },
        patch: {
          done: 'Lappa fil',
          pending: 'Lappar fil',
          pendingAction: 'Lappar'
        },
        read_file: {
          done: 'Las fil',
          pending: 'Les fil',
          pendingAction: 'Les'
        },
        search_files: {
          done: 'Søkte i filer',
          pending: 'Søkjer i filer',
          pendingAction: 'Søkjer'
        },
        session_search_recall: {
          done: 'Søkte i økthistorikk',
          pending: 'Søkjer i økthistorikk',
          pendingAction: 'Søkjer'
        },
        terminal: {
          done: 'Køyrde kommando',
          pending: 'Køyrer kommando',
          pendingAction: 'Køyrer'
        },
        todo: {
          done: 'Oppdaterte gjeremål',
          pending: 'Oppdaterer gjeremål',
          pendingAction: 'Oppdaterer'
        },
        vision_analyze: {
          done: 'Analyserte bilete',
          pending: 'Analyserer bilete',
          pendingAction: 'Analyserer'
        },
        web_extract: {
          done: 'Las nettside',
          pending: 'Les nettside',
          pendingAction: 'Les'
        },
        web_search: {
          done: 'Søkte på nettet',
          pending: 'Søkjer på nettet',
          pendingAction: 'Søkjer'
        },
        write_file: {
          done: 'Redigerte fil',
          pending: 'Redigerer fil',
          pendingAction: 'Redigerer'
        },
        browser_click: {
          done: 'Klikka på sideelement',
          pending: 'Klikkar på sideelement',
          pendingAction: 'Klikkar'
        },
        browser_fill: {
          done: 'Fylte ut skjemafelt',
          pending: 'Fyller ut skjemafelt',
          pendingAction: 'Fyller ut'
        },
        browser_navigate: {
          done: 'Opna side',
          pending: 'Opnar side',
          pendingAction: 'Opnar'
        },
        browser_snapshot: {
          done: 'Fanga sidebilete',
          pending: 'Fangar sidebilete',
          pendingAction: 'Fangar'
        },
        browser_take_screenshot: {
          done: 'Skjermbilde teke',
          pending: 'Tek skjermbilde',
          pendingAction: 'Tek'
        },
        browser_type: {
          done: 'Skreiv på sida',
          pending: 'Skriv på sida',
          pendingAction: 'Skriv'
        },
        clarify: {
          done: 'Stilte eit spørsmål',
          pending: 'Still eit spørsmål',
          pendingAction: 'Spør'
        },
        cronjob: {
          done: 'Cron-jobb',
          pending: 'Planlegg cron-jobb',
          pendingAction: 'Planlegg'
        },
        edit_file: {
          done: 'Endra fil',
          pending: 'Endrar fil',
          pendingAction: 'Endrar'
        },
        execute_code: {
          done: 'Køyrde kode',
          pending: 'Skripting',
          pendingAction: 'Skripting'
        }
      },
      code: 'Kode',
      copyCode: 'Kopier kode',
      renderingImage: 'Genererer bilete',
      copyOutput: 'Kopier utdata',
      copyCommand: 'Kopier kommando',
      copyContent: 'Kopier innhald',
      copyUrl: 'Kopier URL',
      copyResults: 'Kopier resultat',
      copyQuery: 'Kopier spørjing',
      copyFile: 'Kopier fil',
      copyPath: 'Kopier bane',
      outputAlt: 'Verktøyutdata',
      rawResponse: 'Rårespons',
      copyActivity: 'Kopier aktivitet',
      recoveredOne: 'Gjenoppretta etter 1 feila steg',
      recoveredMany: count => `Gjenoppretta etter ${count} feila steg`,
      failedOne: '1 steg mislukka',
      failedMany: count => `${count} steg feila`,
      statusRunning: 'Køyrer',
      statusError: 'Feil',
      statusRecovered: 'Gjenoppretta',
      statusDone: 'Ferdig',
      actions: {
        read: 'Lese',
        reading: 'Les',
        opened: 'Opna',
        opening: 'Opnar',
        failedToOpen: 'Klarte ikkje opne',
        searched: 'Søkt',
        searching: 'Søkjer',
        ran: 'Køyrde',
        running: 'Køyrer',
        ranCode: 'Køyrde kode',
        runningCode: 'Skripting'
      },
      prefixes: {
        browser: 'Nettlesar',
        web: 'Nett'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Køyrer ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Køyrer ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Lastar økt',
      showEarlier: 'Vis tidlegare meldingar',
      loadingResponse: 'OpenAmer lastar eit svar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tenkjer',
      today: time => `I dag, ${time}`,
      yesterday: time => `I går, ${time}`,
      copy: 'Kopier',
      refresh: 'Oppdater',
      moreActions: 'Fleire handlingar',
      branchNewChat: 'Grein i ny chat',
      dismissError: 'Avvis feil',
      readAloudFailed: 'Høgtlesing feila',
      preparingAudio: 'Førebur lyd...',
      stopReading: 'Stopp lesing',
      readAloud: 'Les høgt',
      editMessage: 'Rediger melding',
      expandMessage: 'Utvid melding',
      scrollToBottom: 'Rull til botn',
      stop: 'Stopp',
      restorePrevious: 'Gjenopprett førre kontrollpunkt',
      restoreCheckpoint: 'Gjenopprett kontrollpunkt',
      restoreFromHere: 'Gjenopprett kontrollpunkt — køyr på nytt frå denne ledeteksten',
      restoreTitle: 'Gjenopprett til dette kontrollpunktet?',
      restoreBody: 'Alt etter denne ledeteksten vert fjerna frå samtalen, og ledeteksten vert køyrd på nytt herfrå.',
      restoreConfirm: 'Gjenopprett og køyr på nytt',
      restoreNext: 'Gjenopprett neste kontrollpunkt',
      goForward: 'Gå framover',
      sendEdited: 'Send redigert melding',
      attachingFile: 'Festar…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway er ikkje tilkopla',
      sendFailed: 'Kunne ikkje sende godkjenningssvar',
      run: 'Køyr',
      command: 'Kommando',
      moreOptions: 'Fleire godkjenningsval',
      allowSession: 'Tillat denne økta',
      alwaysAllowMenu: 'Alltid tillat…',
      jumpToApproval: 'Godkjenning trengst',
      reject: 'Avvis',
      alwaysTitle: 'Alltid tillat denne kommandoen?',
      alwaysDescription: pattern =>
        `Dette legg mønsteret «${pattern}» til den permanente tillatingslista di (~/.openamer/config.yaml). OpenAmer vil ikkje spørje igjen om kommandoar som dette — i denne økta eller i framtidige økter.`,
      alwaysAllow: 'Alltid tillat'
    },
    clarify: {
      notReady: 'Avklaring av førespurnad er ikkje klar enno',
      gatewayDisconnected: 'OpenAmer-gateway er ikkje tilkopla',
      sendFailed: 'Kunne ikkje sende avklaringssvar',
      loadingQuestion: 'Lastar spørsmål…',
      other: 'Anna (skriv svaret ditt)',
      placeholder: 'Skriv svaret ditt…',
      skip: 'Hopp over',
      skipped: 'Hoppa over',
      continueLabel: 'Hald fram',
      lateAnswer: (question, choice) => `Svar: "${question}" — mitt svar: ${choice}`,
      lateAnswerTip: 'Utkast til dette svaret som ei oppfølgingsmelding',
      lateAnswerHint:
        'Denne ledeteksten ventar ikkje lenger. Vel eit alternativ for å lage eit utkast som ei oppfølgingsmelding.'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway er ikkje tilkopla',
    sudoSendFailed: 'Kunne ikkje senda sudo-passord',
    secretSendFailed: 'Kunne ikkje senda hemmelegheit',
    sudoTitle: 'Administratorpassord',
    sudoDesc:
      'OpenAmer treng sudo-passordet ditt for å køyre ein privilegert kommando. Det blir berre sendt til den lokale agenten din.',
    sudoPlaceholder: 'sudo-passord',
    secretTitle: 'Hemmelegheit krevst',
    secretDesc: 'OpenAmer treng ein legitimasjon for å halde fram.',
    secretPlaceholder: 'hemmeleg verdi'
  },
  common: {
    apply: 'Bruk',
    back: 'Tilbake',
    save: 'Lagre',
    saving: 'Lagrar…',
    cancel: 'Avbryt',
    change: 'Endre',
    choose: 'Vel',
    clear: 'Tøm',
    close: 'Lukk',
    collapse: 'Falte saman',
    confirm: 'Bekreft',
    connect: 'Koble til',
    connecting: 'Koplar til…',
    continue: 'Fortset',
    copied: 'Kopiert',
    copy: 'Kopier',
    copyFailed: 'Kopiering mislyktes',
    delete: 'Slett',
    docs: 'Dokumentar',
    done: 'Ferdig',
    error: 'Feil',
    expand: 'Utvid',
    failed: 'Feila',
    formatJson: 'Formater JSON',
    free: 'Gratis',
    loading: 'Lastar inn…',
    notSet: 'Ikkje sett',
    refresh: 'Oppdater',
    remove: 'Fjern',
    replace: 'Erstatt',
    retry: 'Prøv igjen',
    run: 'Kjør',
    send: 'Send',
    set: 'Sett',
    skip: 'Hopp over',
    update: 'Oppdater',
    tryHint: term => `Prøv “${term}”`,
    on: 'På',
    off: 'Av'
  },
  notifications: {
    region: 'Varslar',
    hide: 'Gøym',
    show: 'Vis',
    more: count => `${count} fleire ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Tøm alle',
    dismiss: 'Avvis varsel',
    details: 'Detaljar',
    copyDetail: 'Kopier detalj',
    copyDetailFailed: 'Kunne ikkje kopiere varseldetalj',
    backendOutOfDateTitle: 'Bakende utdatert',
    backendOutOfDateMessage:
      'OpenAmer-backenden din er eldre enn denne skrivebordsbygga og kan ikkje fungere riktig. Oppdater for å synkronisera dei.',
    installMethodUnsupportedTitle: 'Ustøtta installasjonsmetode',
    updateOpenAmer: 'Oppdater OpenAmer',
    updateReadyTitle: 'Oppdatering klar',
    updateReadyMessage: count => `${count} ny endring${count === 1 ? '' : 's'} tilgjengeleg.`,
    seeWhatsNew: 'Sjå kva som er nytt',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT treng ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs avvisa API-nøkkelen (401).',
      gatewayAuthFailed: 'Autentisering på gateway mislyktes — sjekk API_SERVER_KEY din.',
      methodNotAllowed:
        'Skrivebordsbackenden avvisa den forespørnaden (405 Metode ikkje tillatt). Prøv å starte OpenAmer Desktop på nytt.',
      microphonePermission: 'Mikrofontilgang vart nekt.',
      openaiRejectedApiKey: 'OpenAI avvisa API-nøkkelen.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI avvisa API-nøkkelen (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS treng VOICE_TOOLS_OPENAI_KEY eller OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurer tale-til-tekst for å bruke røystemodus.',
      couldNotStartSession: 'Kunne ikkje starte røytesesjon',
      microphoneAccessDenied: 'Tilgang til mikrofon nekt.',
      microphoneConstraintsUnsupported: 'Mikrofonbegrensingar er ikkje støtta av denne enheten.',
      microphoneFailed: 'Mikrofon feila',
      microphoneInUse: 'Mikrofonen er allereie i bruk av ein annan app.',
      microphonePermissionDenied: 'Mikrofontilgang vart neka.',
      microphoneStartFailed: 'Kunne ikkje starte mikrofonopptak.',
      microphoneUnsupported: 'Denne køyretida støttar ikkje mikrofonopptak.',
      noMicrophone: 'Ingen mikrofon vart funnen.',
      noSpeechDetected: 'Ingen tale oppdaga',
      playbackFailed: 'Røyst avspeling mislyktes',
      recordingFailed: 'Røyst opptak mislyktes',
      transcriptionFailed: 'Røyst transkripsjon mislyktes',
      transcriptionUnavailable: 'Røyst transkripsjon er ikkje tilgjengeleg ennå.',
      tryRecordingAgain: 'Prøv å opptakje igjen.',
      unavailable: 'Røyst utilgjengeleg'
    },
    native: {
      approvalTitle: 'Godkjenning nødvendig',
      approveAction: 'Godkjenn',
      rejectAction: 'Avvis',
      inputTitle: 'Innput nødvendig',
      inputBody: 'OpenAmer venter på svar din.',
      turnDoneTitle: 'OpenAmer ferdig',
      turnDoneBody: 'Svaret er klart.',
      turnErrorTitle: 'Tur mislyktes',
      backgroundDoneTitle: 'Bakgrunnsoppgåve ferdig',
      backgroundFailedTitle: 'Bakgrunnsoppgåve feila',
      creditsTitle: 'Kredittar'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programvarurending aktiv — fjarndisplay oppdaga (${reason}). GPU-akselerasjon deaktivert for å forhindre flimmer.`
  },
  billingBlock: {
    titleOpenamer: 'Tom for OpenAmer-kredittar',
    titleProvider: provider => `Tom for kredittar — ${provider}`,
    fallbackMessage: 'Kontoen din er tom for kredittar. Legg til kredittar for å halda fram.',
    openBilling: 'Opne fakturering',
    addCredits: 'Legg til kredittar',
    dismiss: 'Lukk'
  },
  titlebar: {
    hideSidebar: 'Gøym sidepanel',
    showSidebar: 'Vis sidepanel',
    search: 'Søk',
    searchTitle: 'Søk i økter, visningar og handlingar',
    swapSidebarSides: 'Bytt sidepanel-sider',
    swapSidebarSidesTitle: 'Bytt sider for økter og filbladder',
    hideRightSidebar: 'Gøym høgre sidepanel',
    showRightSidebar: 'Vis høgre sidepanel',
    muteHaptics: 'Dempe haptikk',
    unmuteHaptics: 'Slå på haptikk',
    openSettings: 'Opne innstillingar',
    openStarmap: 'Opne minnegraf',
    openKeybinds: 'Tastatursnarvegar',
    layoutEditor: 'Oppliggredaktør',
    layoutEditorTitle: 'Oppliggredaktør — ⌘-klikk nullstiller opplegget',
    minimize: 'Minimer',
    maximize: 'Maksimer',
    closeWindow: 'Lukk'
  },
  keybinds: {
    title: 'Tastatursnarvegar',
    subtitle: open => `Klikk på ein snarveg for å binde den på nytt · ${open} opnar dette panelet igjen.`,
    search: 'Søk snarvegar…',
    rebind: 'Ombind',
    reset: 'Nullstill til standard',
    resetAll: 'Nullstill alt',
    pressKey: 'Trykk ein tast…',
    set: 'sett',
    conflictWith: label => `Også bunde til “${label}”`,
    categories: {
      composer: 'Komponerar',
      profiles: 'Profilar',
      session: 'Sesjon',
      navigation: 'Navigasjon',
      view: 'Visning'
    },
    actions: {
      'keybinds.openPanel': 'Opne tastatursnarvegar',
      'nav.commandPalette': 'Opne kommandopalette',
      'nav.commandCenter': 'Opne kommandosenter',
      'nav.settings': 'Opne innstillingar',
      'nav.profiles': 'Opne profilar',
      'nav.skills': 'Opne ferdigheiter',
      'nav.messaging': 'Opne meldingar',
      'nav.artifacts': 'Opne artefaktar',
      'nav.cron': 'Opne planlagde jobbar',
      'nav.agents': 'Opne agentar',
      'session.new': 'Ny økt',
      'session.newTab': 'Ny økt-fane',
      'session.newWindow': 'Nytt vindauge',
      'session.next': 'Neste økt',
      'session.prev': 'Førre økt',
      'session.slot.1': 'Bytt til nylege økt 1',
      'session.slot.2': 'Bytt til nylege økt 2',
      'session.slot.3': 'Bytt til nylege økt 3',
      'session.slot.4': 'Bytt til nylege økt 4',
      'session.slot.5': 'Bytt til nylege økt 5',
      'session.slot.6': 'Bytt til nylege økt 6',
      'session.slot.7': 'Bytt til nylege økt 7',
      'session.slot.8': 'Bytt til nylig sesjon 8',
      'session.slot.9': 'Bytt til nylig sesjon 9',
      'session.focusSearch': 'Søk i sesjonar',
      'session.togglePin': 'Fest / loss nåverande sesjon',
      'workspace.newWorktree': 'Nytt arbeidstre',
      'composer.focus': 'Fokusér komponist',
      'composer.modelPicker': 'Opn modellveljar',
      'composer.voice': 'Start / stopp røstsamtale',
      'view.toggleSidebar': 'Veksle sesjon-sidepanel',
      'view.toggleRightSidebar': 'Veksle filblaðar',
      'view.toggleReview': 'Veksle gjennomgangspanel',
      'view.showFiles': 'Vis filblaðar',
      'view.showTerminal': 'Veksle terminal',
      'view.newTerminal': 'Ny terminal',
      'view.nextTerminal': 'Neste terminal',
      'view.prevTerminal': 'Førre terminal',
      'view.closeTerminal': 'Lukk terminal',
      'view.terminalSelection': 'Send terminalutval til komponist',
      'view.closeTab': 'Lukk fane',
      'view.reopenTab': 'Opn lukka fane på nytt',
      'view.flipPanes': 'Bytt sidar på sidepanelen',
      'appearance.toggleMode': 'Veksle lys/mørk',
      'profile.default': 'Bytt til standardprofil',
      'profile.switch.1': 'Bytt til profil 1',
      'profile.switch.2': 'Bytt til profil 2',
      'profile.switch.3': 'Bytt til profil 3',
      'profile.switch.4': 'Bytt til profil 4',
      'profile.switch.5': 'Bytt til profil 5',
      'profile.switch.6': 'Bytt til profil 6',
      'profile.switch.7': 'Bytt til profil 7',
      'profile.switch.8': 'Bytt til profil 8',
      'profile.switch.9': 'Bytt til profil 9',
      'profile.switch.10': 'Bytt til profil 10',
      'profile.switch.11': 'Bytt til profil 11',
      'profile.switch.12': 'Bytt til profil 12',
      'profile.switch.13': 'Bytt til profil 13',
      'profile.switch.14': 'Bytt til profil 14',
      'profile.switch.15': 'Bytt til profil 15',
      'profile.switch.16': 'Bytt til profil 16',
      'profile.switch.17': 'Bytt til profil 17',
      'profile.switch.18': 'Bytt til profil 18',
      'profile.next': 'Neste profil',
      'profile.prev': 'Førre profil',
      'profile.toggleAll': 'Veksle visning av alle profilar',
      'profile.create': 'Lag profil',
      'composer.send': 'Send melding',
      'composer.newline': 'Sett inn ny linje',
      'composer.steer': 'Styr den kjørande turen',
      'composer.queue': 'Kø melding',
      'composer.sendQueued': 'Send neste køde tur',
      'composer.mention': 'Referer til filar, mapper, URL-er',
      'composer.slash': 'Skråstrek-kommandopalette',
      'composer.help': 'Rask hjelp',
      'composer.history': 'Syklus popover / historikk',
      'composer.cancel': 'Lukk popover · avbryt kjøring'
    }
  },
  language: {
    label: 'Språk',
    description: 'Vel språket for skrivebordsgrensesnittet.',
    saving: 'Lagrar språk…',
    saveError: 'Språkoppdatering mislyktes',
    switchTo: 'Bytt språk',
    searchPlaceholder: 'Søk språk…',
    noResults: 'Ingen språk funne'
  },
  starmap: {
    title: 'Minnegraf',
    subtitle: (nodes, clusters) => `${nodes} ferdigheiter i ${clusters} kategoriar`,
    close: 'Lukk minnegrafen',
    refresh: 'Oppdater',
    memory: 'Minne',
    filterAll: 'Alle',
    filterUsed: 'Brukte',
    filterLearned: 'Lærte',
    viewGraph: 'Graf',
    loadFailed: 'Kunne ikkje laste minnegrafen',
    loading: 'Lastar…',
    emptyTitle: 'Ingenting lært enno',
    emptyDesc: 'Etter kvart som OpenAmer byggjer opp ferdigheiter og minne for arbeidet ditt, dukkar dei opp her.',
    share: 'Del kart',
    shareHint:
      'Kopier koden for å dele dette kartet, eller lim inn ein kode for å laste det inn. Koden inneheld berre oppsettet, ikkje minne- eller ferdigheitsteksten din.',
    shareTitle: 'Importer / eksporter kart',
    sharePlaceholder: 'Lim inn ein kartkode…',
    copy: 'Kopier kartkode',
    copied: 'Kopiert!',
    importMap: 'Importer eit kart',
    importBtn: 'Last inn',
    importEmpty: 'Lim inn ein kartkode for å laste inn kartet.',
    importSuccess: nodes => `Lasta inn eit kart med ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importert kart',
    resetToMine: 'Tilbake til kartet mitt'
  },
  agents: {
    close: 'Lukk agentar',
    title: 'Opprettingstre',
    subtitle: 'Direkteaktivitet frå underagentar i denne runden.',
    emptyTitle: 'Ingen aktive underagentar',
    emptyDesc: 'Når ein runde delegerer arbeid, strøymer underagentane framdrifta si hit.',
    running: 'Køyrer',
    failed: 'Feila',
    done: 'Ferdig',
    streaming: 'Strøymer',
    files: 'Filer',
    moreFiles: count => `+${count} fleire filer`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} arbeidarar`,
    workersActive: count => `${count} aktive`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktive`,
    failedCount: count => `${count} feila`,
    toolsCount: count => `${count} verktøy`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `oppdatert ${age}`,
    ageNow: 'no',
    ageSeconds: seconds => `for ${seconds} s sidan`,
    ageMinutes: minutes => `for ${minutes} min sidan`,
    ageHours: hours => `for ${hours} t sidan`,
    ageDays: days => `for ${days} d sidan`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} token`
  },
  webhooks: {
    search: 'Søk i nettkrokar...',
    loading: 'Lastar nettkrokar...',
    loadFailed: 'Kunne ikkje laste nettkrokar',
    subscriptions: (count: number) => `Abonnement (${count})`,
    hint: 'Abonnementsendringar blir tekne i bruk fortløpande når mottakaren køyrer. Deaktiverte abonnement avviser innkomande hendingar.',
    empty: 'Ingen nettkrokabonnement enno.',
    disabledTitle: 'Nettkrokmottakar deaktivert',
    disabledBody:
      'Nettkrokar har si eiga portnarplattform. Aktiver dei her for å ta imot innkomande HTTP-hendingar. Chatkanalar trengst berre når eit abonnement leverer til Telegram, Discord, Slack eller ein annan kanal.',
    enable: 'Aktiver nettkrokar',
    enabling: 'Aktiverer...',
    enabled: (name: string) => `Aktivert: "${name}"`,
    disabled: (name: string) => `Deaktivert: «${name}»`,
    enableRow: 'Aktiver',
    disableRow: 'Deaktiver',
    delete: 'Slett',
    deleting: 'Slettar …',
    deleted: 'Netthake sletta',
    deleteTitle: 'Slett netthake',
    deleteDescPrefix: 'Dette fjernar permanent ',
    deleteDescSuffix: '. Dette kan ikkje gjerast om.',
    deleteFailed: (name: string) => `Klarte ikkje å slette «${name}»`,
    toggleFailed: (name: string) => `Klarte ikkje å oppdatere «${name}»`,
    newSubscription: 'Nytt abonnement',
    restarting: 'Startar portnaren på nytt …',
    restartNeeded: 'Netthakar er aktiverte, men portnaren må startast på nytt før mottakaren kan koplast til.',
    restartGateway: 'Start portnaren på nytt',
    restartingGateway: 'Startar på nytt …',
    restartFailed: (detail: string) => `Klarte ikkje å starte portnaren på nytt${detail}`,
    enabledRestarting: 'Netthakar er aktiverte; startar portnaren på nytt …',
    all: '(alle)',
    deliverOnly: 'berre levering',
    createdTitle: 'Abonnement oppretta',
    createdSecretHint: 'Kopier løyndomen no — han blir berre vist éin gong.',
    webhookUrl: 'URL til netthake',
    secretOnce: 'Løyndom (vist éin gong)',
    done: 'Ferdig',
    fieldName: 'Namn',
    fieldNamePlaceholder: 't.d. github-push',
    fieldDescription: 'Skildring',
    fieldDescriptionPlaceholder: 'Kva denne vevkroken gjer (valfritt)',
    fieldEvents: 'Hendingar',
    fieldEventsPlaceholder: 'kommaskilde, la stå tomt for alle',
    fieldSkills: 'Ferdigheiter',
    fieldSkillsPlaceholder: 'kommaskilde ferdigheitsnamn (valfritt)',
    fieldDeliver: 'Lever til',
    fieldDeliverOnly: 'Lever berre nyttelasta',
    fieldPrompt: 'Instruks',
    fieldPromptPlaceholder: 'Instruksjonar til agenten når denne nettkroken blir utløyst (valfritt)',
    nameRequired: 'Namn er påkravd',
    create: 'Opprett',
    creating: 'Opprettar …',
    created: 'Oppretta',
    createFailed: (detail: string) => `Kunne ikkje opprette: ${detail}`,
    copy: 'Kopier',
    deliverOptions: {
      log: 'Logg',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-post',
      github_comment: 'GitHub-kommentar'
    }
  },
  artifacts: {
    search: 'Søk i artefaktar...',
    refresh: 'Oppdater artefaktar',
    refreshing: 'Oppdaterer artefaktar',
    indexing: 'Indekserer artefaktar frå nyaste økt',
    tabAll: 'Alle',
    tabImages: 'Bilete',
    tabFiles: 'Filer',
    tabLinks: 'Lenker',
    noArtifactsTitle: 'Ingen artefaktar funne',
    noArtifactsDesc: 'Genererte bilete og filutdata vil visast her etter kvart som øktene produserer dei.',
    failedLoad: 'Kunne ikkje laste artefaktar',
    openFailed: 'Opning feila',
    itemsImage: 'bilete',
    itemsLink: 'lenker',
    itemsFile: 'filer',
    itemsGeneric: 'element',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} av ${total}`,
    goToPage: (itemLabel, page) => `Gå til ${itemLabel} side ${page}`,
    colTitleLink: 'Lenketittel',
    colTitleFile: 'Namn',
    colTitleDefault: 'Tittel / namn',
    colLocationLink: 'URL',
    colLocationFile: 'Sti',
    colLocationDefault: 'Plassering',
    colSession: 'Økt',
    kindImage: 'bilete',
    kindFile: 'fil',
    kindLink: 'lenke',
    chat: 'Samtale',
    copyUrl: 'Kopier URL',
    copyPath: 'Kopier sti'
  },
  statusStack: {
    agents: 'Agentar',
    background: count => `${count} Bakgrunn`,
    subagents: count => `${count} Underagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Oppgåver ${done}/${total}`,
    running: 'Køyrer',
    stop: 'Stopp',
    dismiss: 'Avvis',
    exit: code => `avslutt ${code}`,
    coding: {
      title: 'Arbeidstre',
      noBranch: 'Inga grein',
      detached: 'lauststilt',
      clean: 'Rein',
      changed: count => `${count} endra`,
      ahead: count => `${count} føre`,
      behind: count => `${count} bak`,
      review: 'Gjennomgå',
      close: 'Lukk',
      openChanges: 'Opne endringar',
      openFile: 'Opne fil',
      stage: 'Legg til',
      unstage: 'Fjern',
      stageAll: 'Legg til alle',
      viewAsTree: 'Vis som tre',
      viewAsList: 'Vis som liste',
      revert: 'Tilbakestill',
      revertAll: 'Tilbakestill alle',
      revertConfirm:
        'Forkaste endringar i denne fila og setje ho tilbake til den innsende tilstanden? Dette kan ikkje angrast.',
      revertAllConfirm:
        'Forkaste alle endringar og setje filene tilbake til den innsende tilstanden? Dette kan ikkje angrast.',
      staged: 'Klargjort',
      noChanges: 'Ingen endringar',
      notRepo: 'Ikkje eit git-repositorium',
      noDiff: 'Ingen skilnad å vise',
      scopeUncommitted: 'Ikkje innsendt',
      scopeBranch: 'Grein',
      scopeLastTurn: 'Førre runde',
      commit: 'Send inn',
      commitAndPush: 'Send inn og last opp',
      commitPlaceholder: 'Melding (⌘↵ for å senda inn)',
      generateCommitMessage: 'Generer commit-melding',
      stopGenerating: 'Stopp genereringa',
      createPr: 'Opprett PR',
      openPr: 'Opne PR',
      ghMissing: 'Installer GitHub CLI (gh) og logg inn for å opne PR-ar',
      agentShip: 'Be OpenAmer opne PR',
      agentShipPrompt:
        'Gå gjennom dei gjeldande endringane, commit dei med ei tydeleg melding i conventional-commit-stil, push greina og opne ein pull request.',
      newBranch: 'Ny grein',
      branchOffFrom: base => `Ny grein frå ${base}`,
      switchTo: branch => `Byt til ${branch}`,
      switchFailed: branch => `Kunne ikkje byta til ${branch}`,
      worktrees: 'Arbeidstre'
    }
  },
  modelVisibility: {
    title: 'Modellar',
    search: 'Søk etter modellar',
    noAuthenticatedProviders: 'Ingen autentiserte leverandørar.',
    addProvider: 'Legg til leverandør…'
  },
  zones: {
    showHeader: 'Vis topptekst',
    hideHeader: 'Gøym topptekst',
    minimize: 'Minimer',
    restore: 'Gjenopprett',
    closeRunningTitle: 'Lukk fana som køyrer?',
    closeRunningBody:
      'Denne samtalen arbeider framleis (eller ventar på innspel frå deg). Å lukke fana gøymer samtalen — økta held fram med framdrifta si og kan opnast på nytt frå sidepanelet.',
    closeRunningConfirm: 'Lukk fana',
    closeOthers: 'Lukk andre',
    closeToRight: 'Lukk til høgre',
    closeAll: 'Lukk alle',
    newSessionTab: 'Ny øktfane',
    split: dir => `Del ${dir}`,
    move: dir => `Flytt ${dir}`,
    dirUp: 'opp',
    dirDown: 'ned',
    dirLeft: 'venstre',
    dirRight: 'høgre',
    pluginDisabled: pluginId => `Programtillegg "${pluginId}" deaktivert`,
    pluginDisabledBody: 'Aktiver det på nytt i Innstillinger → Programtillegg for å få ruta tilbake.',
    missingPane: paneId => `manglar rute: ${paneId}`,
    editTitle: 'Oppsett',
    editHint: 'Vel eit oppsett, eller dra ruter mellom soner. Høgreklikk på ei sone for å dele.',
    reset: 'Tilbakestill',
    templates: 'Malar',
    custom: 'Tilpassa',
    newGridLayout: 'Nytt rutenettoppsett',
    saveCurrentAs: 'Lagre gjeldande oppsett som mal',
    nameLayoutPlaceholder: 'Namn på dette oppsettet…',
    deletePreset: name => `Slett ${name}`,
    zoneEditorTitle: 'Soneeditor',
    editorHintPre: 'klikk for å dele · ',
    editorHintPost: ' snur linja · dra over soner for å slå saman · dra delte kantar for å endra storleik',
    templateColumns: 'Kolonner',
    templateRows: 'Rader',
    templateGrid: 'Rutenett',
    templatePriority: 'Prioritet',
    zoneTag: index => `sone ${index}`,
    mergeZones: count => `Slå saman ${count} soner`,
    customZoneName: count => `Tilpassa ${count}-sone`,
    layoutNamePlaceholder: fallback => `Oppsettnamn (${fallback})`,
    saveApply: 'Lagre og bruk',
    notExpressible:
      'dette oppsettet grip inn i kvarandre (pinwheel) — kan enno ikkje uttrykkjast som nøsta splittingar',
    zoneCount: count => `${count} soner`
  },
  desktop: {
    audioReadFailed: 'Kunne ikkje lese innspela lyd',
    sessionUnavailable: 'Økta er utilgjengeleg',
    createSessionFailed: 'Kunne ikkje opprette ei ny økt',
    promptFailed: 'Spørjinga feila',
    providerCredentialRequired: 'Legg til ein tilbydarlegitimasjon før du sender den første meldinga.',
    emptySlashCommand: 'tom skråstrek-kommando',
    desktopCommands: 'Skrivebordskommandoar',
    skillCommandsAvailable: count => `${count} ferdigheitskommandoar tilgjengelege.`,
    warningLine: message => `åtvaring: ${message}`,
    yoloArmed: 'YOLO er arma for denne samtalen',
    yoloOff: 'YOLO av',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} for denne økta`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kunne ikkje slå YOLO av/på',
    profileStatus: current =>
      `Profil: ${current}. Bruk /profile <name> eller "Ny økt"-veljaren for å starte ein samtale i ein annan profil.`,
    unknownProfile: 'Ukjend profil',
    noProfileNamed: (target, available) => `Ingen profil med namnet "${target}". Tilgjengelege: ${available}`,
    newChatsProfile: name => `Nye samtalar vil bruke profil ${name}.`,
    setProfileFailed: 'Kunne ikkje setje profil',
    sttDisabled: 'Tale-til-tekst er slått av i innstillingane.',
    stopFailed: 'Kunne ikkje stoppe',
    regenerateFailed: 'Regenerering feila',
    editFailed: 'Redigering feila',
    resumeFailed: 'Kunne ikkje fortsetje',
    resumeStrandedTitle: 'Kunne ikkje laste inn denne økta',
    resumeStrandedBody:
      'Tilkoplinga til denne økta feila, og automatiske nye forsøk gav opp. Sjekk at gatewayen køyrer, og prøv igjen.',
    resumeRetry: 'Prøv igjen',
    nothingToBranch: 'Ingenting å forgreina',
    branchNeedsChat: 'Start eller hald fram ein samtale før du forgreinar.',
    sessionBusy: 'Økta er oppteken',
    branchStopCurrent: 'Stopp den gjeldande runden før du forgreinar denne samtalen.',
    branchNoText: 'Denne meldinga har ingen tekst å forgreina frå.',
    branchTitle: n => `Utkast: Grein #${n}`,
    branchFailed: 'Forgreining feila',
    deleteFailed: 'Sletting feila',
    archived: 'Arkivert',
    archiveFailed: 'Arkivering feila',
    cwdChangeFailed: 'Endring av arbeidsmappa feila',
    cwdStagedTitle: 'Arbeidsmappe klargjord',
    cwdStagedMessage: 'Start desktop-backenden på nytt for å bruke endringar i arbeidsmappa i denne aktive økta.',
    modelSwitchFailed: 'Bytte av modell feila',
    sessionExported: 'Økta eksportert',
    sessionExportFailed: 'Kunne ikkje eksportere økta',
    imageSaved: 'Biletet lagra',
    downloadStarted: 'Nedlasting starta',
    restartToUseSaveImage: 'Start OpenAmer Desktop på nytt for å bruke Lagre bilete.',
    restartToSaveImages: 'Start OpenAmer Desktop på nytt for å lagre bilete',
    imageDownloadFailed: 'Nedlasting av bilete feila',
    openImage: 'Opne bilete',
    downloadImage: 'Last ned bilete',
    savingImage: 'Lagrar bilete',
    imagePreviewFailed: 'Førehandsvising av bilete feila',
    imageAttach: 'Legg ved bilete',
    imageWriteFailed: 'Klarte ikkje skrive bilete til disk.',
    imageAttachFailed: 'Vedlegg av bilete feila',
    attachImages: 'Legg ved bilete',
    clipboard: 'Utklippstavle',
    noClipboardImage: 'Fann ikkje bilete i utklippstavla',
    clipboardPasteFailed: 'Innliming frå utklippstavle feila',
    dropFiles: 'Slepp filer',
    handoff: {
      pickPlatform: 'Vel ein destinasjon',
      success: platform => `Overlevert til ${platform}. Du kan halde fram her når som helst.`,
      systemNote: platform => `↻ Overlevert til ${platform} — hald fram her når som helst.`,
      failed: error => `Overleveringa feila: ${error}`,
      timedOut: 'Tidsavbrot under venting på gatewayen. Køyrer `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Noko gjekk gale',
    boundaryTitle: 'Noko braut saman i grensesnittet',
    boundaryDesc: 'Visninga fekk ein uventa feil. Samtalane og innstillingane dine er trygge.',
    reloadWindow: 'Last inn vindauget på nytt',
    openLogs: 'Opne loggar'
  },
  ui: {
    search: {
      clear: 'Tøm søk'
    },
    pagination: {
      label: 'paginering',
      previous: 'Førre',
      previousAria: 'Gå til førre side',
      next: 'Neste',
      nextAria: 'Gå til neste side'
    },
    sidebar: {
      title: 'Sidepanel',
      description: 'Visar sidepanelet for mobil.',
      toggle: 'Vis/skjul sidepanel'
    }
  },
  menu: {
    file: 'Fil',
    view: 'Vis',
    agent: 'Agent',
    help: 'Hjelp',
    newSession: 'Ny økt',
    settings: 'Innstillingar',
    sidebar: 'Sidelinje',
    fileBrowser: 'Fillesar',
    layoutEditor: 'Layout-redigering',
    skills: 'Ferdigheiter',
    cron: 'Planlagde jobbar',
    profiles: 'Profilar',
    agents: 'Agentar',
    artifacts: 'Artefaktar',
    keybinds: 'Tastatur snarvegar',
    about: 'Om OpenAmer',
    search: 'Søk',
    language: 'Språk',
    theme: 'Tema',
    themeLight: 'Lys',
    themeDark: 'Mørk',
    themeSystem: 'System'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent er klar.',
          'Kva byggjer vi i dag?',
          'Start kvar som helst.',
          'Arbeidsområdet ditt, berre ein prompt unna.',
          'Klar når du er det.'
        ],
        bodies: [
          'Still eit spørsmål, lim inn ein feil, eller vis meg til eit repo. Eg kan lese kode, køyre verktøy og hjelpe deg med utgivinga.',
          'Beskriv oppgåva med dine eigne ord. Eg vel dei rette verktøya, forklarer planen min og sjekkar med deg før risikable steg.',
          'Slepp inn ein filsti, ein traceback eller ein grov idé. Eg skal undersøke, foreslå neste steg og sørgje for at alt kan reverserast.',
          'Søk i repoet, rediger filer, køyr testar, opne PR-ar. Fortel meg målet, så tek eg meg av det mekaniske.',
          'Skriv ei oppgåve, eit spørsmål eller eit utdrag. Eg hugsar sesjonen, siterer kjeldene mine og stoppar for å spørje når eg er usikker.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ kva skal vi hacke på?',
          '*strekkjer seg* klar for å kode, nya',
          'mrrp! ny sesjon opna',
          'halen opp, klørne trekte inn',
          'nyaaa~ OpenAmer rapporterer'
        ],
        bodies: [
          'lim inn ei fil, pot med ein bug, eller kast eit repo til meg. eg skal kaste meg over feila testar og etterlate reine diffar, nyan~',
          'beskriv oppgåva. eg skal patche, teste og male over PR-en din. pass på - eg bit på ubrukte imports!',
          'gje meg eit mål så skal eg jage det gjennom koden. lesing, redigering, køyring - alt med ein vimrande hale.',
          'lim inn ein feil eller ein plan. eg debuggar som eg jaktar: stille, grundig, med ein og annan zoomie.',
          'sei ordet så skal eg lese filene dine, køyre testane dine og krølle meg saman i branchen din med ein ryddig commit.'
        ]
      },
      concise: {
        headlines: ['Klar.', 'Ventar på input', 'Køyr.', 'Står klar', 'Din tur'],
        bodies: [
          'Beskriv oppgåva. Eg fiksar det.',
          'Lim inn kode, feil eller eit mål. Korte svar, raske redigeringar.',
          'Spør. Eg les filer, køyrer testar, leverer patchar. Utan fyllmasse.',
          'Ei linje er nok. Eg utdjupar berre når det trengst.',
          'Kommando, spørsmål eller filsti. Eg ordnar resten.'
        ]
      },
      creative: {
        headlines: [
          'Eit tomt repo, ein ventande markør',
          'Friskt lerret, varm kompilator',
          'La oss lage noko',
          'Ny fil, nye moglegheiter',
          'Musa er patcha inn'
        ],
        bodies: [
          'Kva skal vi byggje? Lim inn ein idé, ein halvøydelagd funksjon eller ein draum. Eg skal skissere det fram.',
          'Gje meg ein gneiste - ein funksjon, ein refaktor, ein vill prototype - så skal eg gjere det om til kode du kan køyre.',
          'Beskriv tingen som ikkje eksisterer enno. Eg skal hente testar, filer og API-ar inn i eit fungerande utkast.',
          'Kom med ein intensjon, ikkje ein spesifikasjon. Vi kan prototype raskt, raffinere seinare og skrive om verda i margane.',
          'Fortel meg kva du jaktar på. Eg skal remikse døme, tilpasse utdrag og etterlate ein ryddig commit.'
        ]
      },
      helpful: {
        headlines: [
          'Klar når du er det',
          'Korleis kan eg hjelpe i dag?',
          'La oss kome i gang',
          'Fortel meg kva du treng',
          'Hei, OpenAmer her'
        ],
        bodies: [
          'Be meg opne eit repo, køyre testar, fikse ein bug eller utforme ein PR. Eg går gjennom stega saman med deg.',
          'Vis meg ei fil, lim inn ein feil eller beskriv kva du byggjer. Eg tek det derfrå.',
          'Prøv: gå gjennom diffen min, køyr testpakken eller forklar denne funksjonen. Spør om kva som helst om koden din.',
          'Eg kan redigere filer, køyre kommandoar, søkje på nettet og leie deg gjennom vriene buggar. Berre beskriv oppgåva.',
          'Del ein repo-sti eller eit spørsmål for å starte. Eg held svara klare og lenkar tilbake til filene eg rører.'
        ]
      },
      hype: {
        headlines: [
          'LA OSS KØYRE! KLAR FOR UTGIVING!',
          'OPENAMER PÅ NETT. NO KØYRER VI.',
          'Ny sesjon, uendelege W-ar',
          'HELT FOKUSERT',
          'Klar. Så klar. For klar.'
        ],
        bodies: [
          'Lim inn den buggen, det repoet, den ville funksjonsidéen - EG ER LÅST INN. Reine diffar. Grøne testar. AKKURAT NO.',
          'Slepp oppgåva di og sjå meg kokke. Filer lest, testar køyrde, PR-ar opna - vi taper IKKJE i dag, ven.',
          'Ta med den styggaste buggen du har. Eg skal lese, patche, teste og committe som om livet mitt avheng av det. LA OSS KØYRE.',
          'Beskriv oppgåva. Eg skal rase gjennom filer, knuse feila testar og etterlate ein commit som SLÅR. Køyr køyr køyr.',
          'Liten skrivefeil eller stor refaktorering – det spelar inga rolle. I dag leverer eg rein kode. Nemn oppgåva og lat oss JOBBE.'
        ]
      },
      kawaii: {
        headlines: [
          'heihei! klar til å hjelpe! (^_^)',
          'openamer-chan er på plass! <3',
          'Lat oss kode saman!! :3',
          'ventar på ynsket ditt~',
          'Klar og glad! (>.<)'
        ],
        bodies: [
          'Lim inn ein feil eller ein filsti, så fiksar eg det svært varsamt. Testar, diffar, PR-ar – alt med ekstra omhug! *funkel*',
          'Fortel meg kva du lagar! Eg elskar refaktoreringar, små hjelparar og store, skumle kodelager like mykje (>w<)',
          'Slepp ein feil, eit mål eller ei heil mappe. Eg ryddar det opp med mykje kjærleik og ei rein endringsmelding!',
          'Éi oppgåve om gongen, gjort pent! Eg kan køyre testar, lappe filer og gjere kodelageret ditt koseleg igjen <3',
          'Sei hei eller lim inn eit stakkspor! Inga oppgåve er for lita, og ingen kodelager er for flokete. Vi nøstar opp saman!'
        ]
      },
      noir: {
        headlines: [
          'Eit anna kodelager, ei anna regnfull natt',
          'Markøren blinkar. Det gjer eg òg.',
          'OpenAmer. Kodeetterforskar.',
          'Stille natt, open ledetekst',
          'Ingen sak er for lita'
        ],
        bodies: [
          'Sei meg kva som er øydelagt. Eg les filene, leitar etter fingeravtrykk og legg ein diff på pulten til morgonen.',
          'Du har ein bug. Eg har tålamod og ein terminal. Gi saka eit namn, så jobbar eg med ho til ho snakkar.',
          'Lim inn stacksporet, den mistenkte fila og alibiet. Eg les mellom linjene og kjem attende med sanninga.',
          'Kvar bug legg att eit spor. Gi meg repoet og eit hint – eg følgjer det, lappar det og lukkar saka.',
          'Ein skrivefeil, ein segfault, ein heil råten arkitektur – gi meg nøklane. Eg kjem attende med reine testar.'
        ]
      },
      philosopher: {
        headlines: [
          'Å kode er å undersøkje. Spør.',
          'Ein blinkande markør, eit ope sinn',
          'Byrj med eitt spørsmål',
          'Vurder koden, så tal',
          'Det uundersøkte repoet er ikkje verdt å køyre'
        ],
        bodies: [
          'Kva problem står føre deg? Skildre det, så skal vi undersøke forma, årsaka og løysinga.',
          'Kvar feil er eit spørsmål i forkledning. Del din; eg les, resonnerer og kjem attende med eit svar – og ei retting.',
          'Kva vil du byggje eller forstå? Eg resonnerer frå grunnprinsipp, redigerer og verifiserer med testar.',
          'Skildre målet du søkjer. Eg forfølgjer det gjennom filer, testar og dokumentasjon, og rapporterer kva eg fann på vegen.',
          'Del ein sti, ei gåte eller eit prinsipp. Eg sporer logikken, føreslår ei endring og grunngjev kvar redigering.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klar til å segle repoet',
          'OpenAmer ved roret, arrr',
          'Kva er oppgåva, kaptein?',
          'Ankeret letta, tastaturet klart',
          'Yo ho! Ventar på ordre'
        ],
        bodies: [
          'Namngje byttet ditt – ein feil, ein funksjon, ein forbanna test – så jaktar eg det ned, kamerat. Diffar til bytte.',
          'Pek meg mot kartet (koden), så lappar eg skroget, fyrer av kanonane (testane) og heisar ein rein PR.',
          'Lim inn ein feil eller ein plan, din skurk. Eg navigerer stakksporet og kjem tilbake med skatt: grøne testar.',
          'Sei meg kvar X markerer staden. Eg les, redigerer og committar med disiplinen til eit skikkeleg mannskap, arrr.',
          'Kast ein feil, ein repo-sti eller ein vill idé til meg. Eg plyndrar dokumentasjonen og kjem tilbake med fungerande kode.'
        ]
      },
      shakespeare: {
        headlines: [
          'Kva oppgåve bringar du?',
          'Høyr! OpenAmer står klar',
          'Kva nytt frå repoet ditt?',
          'Scenen er sett, markøren blinkar',
          'Tal, og eg skal handle'
        ],
        bodies: [
          'Sei fram feilen din, fila di, den trøytte testen din, og eg skal bøte det med ei lærd hand og ein ærleg diff.',
          'Namngje koden som plagar deg. Eg skal lese, revidere og lage ein svært fin og rein patch.',
          'Vis stakksporet eller draumen din. Eg går gjennom filer, køyrer testar og rapporterer på enklaste vis.',
          'Skildre målet ditt, gode herre eller frue. Greinene dine skal klippast, feila dine kastast ut av riket.',
          'Ei line med intensjon er nok. Eg les, eg redigerer, eg committar – og lèt historia di vere plettfri.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, kva er oppgåva?',
          'Bølgjene ser reine ut, klar til å kode',
          'Heng ti ved prompten',
          'Gira på å hjelpe, bro',
          'Tidvatnet stig, markøren blinkar'
        ],
        bodies: [
          'Slepp ei fil, ein feil, eit røft stakkspor – eg rir det av. Reine diffar, grøne testar, ingen velt.',
          'Lim inn repo-stien din eller feilen som plagar deg. Vi padlar inn, fiksar det, padlar ut. Enkelt.',
          'Sei kva det gjeld: funksjon, refaktorering, hastingsretting. Eg køyrer testar, sender patchen og held det roleg, brah.',
          'Stor feil? Liten skrivefeil? Heile omskrivinga? Berre peik. Eg tek meg av koden; du slappar av med dei kule commitane.',
          'Nemn oppgåva, så er vi i gang. Eg les, redigerer, testar og legg att ein commit som er glattare enn ein morgonpatrulje.'
        ]
      },
      teacher: {
        headlines: [
          'Timen er i gang',
          'Kva skal vi lære i dag?',
          'Klar til å rettleie deg gjennom det',
          'Kom med eit spørsmål',
          'Vi byrjar med det grunnleggjande'
        ],
        bodies: [
          'Spør om kva fil som helst, omgrep eller feil. Eg forklarar kvifor, ikkje berre løysinga, og viser eit gjennomarbeidd døme.',
          'Lim inn kode som skal gjennomgåast, ein feil som skal feilsøkjast, eller eit omgrep som skal pakkast ut. Eg rettleier deg steg for steg.',
          'Del problemet. Eg deler det opp i delar, forklarar kvar del og gjer deg i stand til å løyse det neste sjølv.',
          'Vi les koden saman, finn rotårsaka og byggjer ein mental modell du kan bruke på nytt neste gong.',
          'Nemn emnet eller lim inn kodebiten. Forvent forklaringar, diagram i prosa og øvingsoppgåver.'
        ]
      },
      technical: {
        headlines: [
          'Skallet er montert. Ventar på inndata.',
          'Agentløkke inaktiv',
          'Klar for utsending',
          'Stdin opna',
          'Verktøy initialisert'
        ],
        bodies: [
          'Oppgi repo-sti, test som feilar, eller stakkspor. Verktøy: fs, git, exec, search, patch, http.',
          'Send ein prompt for å utløyse verktøykall. Støttar endringar i fleire filer, testkøyringar, git-operasjonar og netthentingar.',
          'Skriv inn oppgåva. Eg planlegg, kallar verktøy og verifiserer utdata. Loggar strøymer direkte; diffar blir returnerte før bruk.',
          'Godtek naturleg språk eller strukturerte kommandoar. Typisk flyt: les -> planlegg -> patch -> test -> rapport.',
          'filsystem, terminal, git, nettlesar, søk. Skildre endringa; eg returnerer diffar og testutdata.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klar til å hjelpe!',
          'openamer-san lyttar',
          '*små tastaturlydar*',
          'vi fikser ting saman~!',
          'ventar på kommandoen din!'
        ],
        bodies: [
          'lim inn ein buggy fil eller eit mål~ eg les, patchar og testar, med små pawefar på diffen owo',
          'seier meg kva oppgåva er, uansett kor liten ho er~ eg lover reine commits og snille refaktoreringar, nyuu~',
          'slipp feilmeldinga di her! eg finn skurken, fikser han og byggjer ei lykkeleg testpakke bak meg owo',
          'gje meg ein repo-bane til ein bugg, så tek eg vare på det uwu. eg knurrar mot dårleg kode, men er snill mot deg~',
          'eg kan køyre testar, redigere filer og opne PR-ar som virkar. seier berre ordet, venn uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Kva flytter vi i dag?',
        'Kva tenker du på?',
        'Kva skal OpenAmer sjå på?',
        'Kvar skal vi starta?',
        'Kva treng merksemd?'
      ],
      bodies: [
        'Send ein feil, ei grein, ein plan eller ein grov idé. Eg granskar repoet og gjer det om til det neste konkrete steget.',
        'Ta med koden, spørsmålet eller delen du sit fast på. Eg les situasjonen før eg endrar noko.',
        'Send oppgåva, stien som feilar, eller ein halvferdig plan. Eg hjelper deg å gjere det om til handling.',
        'Ta med problemet, målet eller fila. Eg granskar først og held det neste steget konkret.',
        'Send konteksten du har. Eg hjelper deg å sortere det til ein plan eller ei løysing.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-modus er på. Kva skal vi arbeide med?',
        'Kva treng ${label} OpenAmer å sjå?',
        '${label}-modus er klar.',
        'Kva skal ${label} OpenAmer ta tak i?',
        'Kvar skal vi byrje?'
      ],
      bodies: [
        'Send oppgåva, fila eller ein grov idé. Eg brukar den konfigurerte stemma di og held arbeidet forankra i dette repoet.',
        'Ta med konteksten eller delen du sit fast på. Eg tilpassar meg den konfigurerte personlegdommen din.',
        'Send problemet, fila eller ideen. Eg følgjer personlegdomen du har sett opp.',
        'Slepp oppgåva her. Eg held arbeidet forankra i repoet.',
        'Gi meg konteksten, så svarer eg i ${label}-modus.'
      ]
    }
  }
})
