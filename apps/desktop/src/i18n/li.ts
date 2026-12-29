import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// li — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const li = defineLocale({
  keybinds: {
    actions: {
      'view.showTerminal': 'Terminal aan/uit',
      'view.newTerminal': 'Nuuj terminal',
      'view.nextTerminal': 'Volgende terminal',
      'view.prevTerminal': 'Vörige terminal',
      'view.closeTerminal': 'Terminal sloete',
      'view.terminalSelection': 'Terminalselectie nao composer sjikke',
      'view.closeTab': 'Tab sloete',
      'view.reopenTab': 'Geslaote tab weer aope',
      'view.flipPanes': 'Ziebalkkante wisselen',
      'appearance.toggleMode': 'Lich/dónker aan/uit',
      'profile.default': 'Nao standaardprofiel',
      'profile.switch.1': 'Nao profiel 1',
      'profile.switch.2': 'Nao profiel 2',
      'profile.switch.3': 'Nao profiel 3',
      'profile.switch.4': 'Nao profiel 4',
      'profile.switch.5': 'Nao profiel 5',
      'profile.switch.6': 'Nao profiel 6',
      'profile.switch.7': 'Nao profiel 7',
      'profile.switch.8': 'Nao profiel 8',
      'profile.switch.9': 'Nao profiel 9',
      'profile.switch.10': 'Nao profiel 10',
      'profile.switch.11': 'Nao profiel 11',
      'profile.switch.12': 'Nao profiel 12',
      'profile.switch.13': 'Nao profiel 13',
      'profile.switch.14': 'Nao profiel 14',
      'profile.switch.15': 'Nao profiel 15',
      'profile.switch.16': 'Nao profiel 16',
      'profile.switch.17': 'Nao profiel 17',
      'profile.switch.18': 'Nao profiel 18',
      'profile.next': 'Volgend profiel',
      'profile.prev': 'Vörig profiel',
      'profile.toggleAll': 'Alle-profielenweergave aan/uit',
      'profile.create': 'Profiel aanmake',
      'composer.send': 'Berich sjikke',
      'composer.newline': 'Nuuj regel invooge',
      'composer.steer': 'Lopende beurt sture',
      'composer.queue': 'Berich in wachtriej',
      'composer.sendQueued': 'Volgende wachtbeurt sjikke',
      'composer.mention': "Bestande, mappe, URL's verwieze",
      'composer.slash': 'Slashcommando-palèt',
      'composer.help': 'Kort help',
      'composer.history': 'Cirkelpopover / geskiedenis',
      'composer.cancel': 'Sluit popover · annuleer uitvoer',
      'keybinds.openPanel': 'open toetsenknoppen',
      'nav.commandPalette': 'open commando palet',
      'nav.commandCenter': 'open commando centrum',
      'nav.settings': 'open instellingen',
      'nav.profiles': 'open profielen',
      'nav.skills': 'open vaardigheden',
      'nav.messaging': 'open boodschappen',
      'nav.artifacts': 'open artefacten',
      'nav.cron': 'open geplande taken',
      'nav.agents': 'open agents',
      'session.new': 'nieuwe sessie',
      'session.newTab': 'nieuwe sessie tab',
      'session.newWindow': 'nieuwe venster',
      'session.next': 'volgende sessie',
      'session.prev': 'Vorherige sessie',
      'session.slot.1': 'Recente sessie 1',
      'session.slot.2': 'Recente sessie 2',
      'session.slot.3': 'Recente sessie 3',
      'session.slot.4': 'Recente sessie 4',
      'session.slot.5': 'Recente sessie 5',
      'session.slot.6': 'Recente sessie 6',
      'session.slot.7': 'Recente sessie 7',
      'session.slot.8': 'Recente sessie 8',
      'session.slot.9': 'Recente sessie 9',
      'session.focusSearch': 'Sessies zoeken',
      'session.togglePin': 'Sessie pinnen / onpinnen',
      'workspace.newWorktree': 'Nieuwe werktree',
      'composer.focus': 'Composer focussen',
      'composer.modelPicker': 'Modelpicker openen',
      'composer.voice': 'Voicegesprek starten / stoppen',
      'view.toggleSidebar': 'Sessies sidebar omschakelen',
      'view.toggleRightSidebar': 'Bestandsbrowser omschakelen',
      'view.toggleReview': 'Reviewpane omschakelen',
      'view.showFiles': 'Bestandsbrowser tonen'
    },
    title: 'Toetsenblok korte toetsen',
    search: 'Zoek toetsenblok…',
    reset: 'Reset op standaard',
    resetAll: 'Reset alles',
    pressKey: 'Druk op een toets…',
    categories: {
      composer: 'componist',
      profiles: 'profielen',
      session: 'sessie',
      navigation: 'navigatie',
      view: 'beek'
    },
    rebind: 'Opnuuj binde',
    set: 'Instelle',
    subtitle: open => `Clicca su una scorciatoia per riassegnarla · ${open} riapre questo pannello.`,
    conflictWith: label => `Assegnato anche a “${label}”`
  },
  settings: {
    gateway: {
      modeTitle: 'Verbindingsmodus',
      localTitle: 'Lokale gateway',
      localDesc: "Start 'n privé OpenAmer-backend op localhost. Dit is de standaard en wèrkt offline.",
      inheritTitle: 'Gebroek standaardgateway',
      inheritDesc: 'Haal de override van dit profiel weg en gebroek de standaardverbinding.',
      remoteTitle: 'Externe gateway',
      remoteDesc: "Verbind deze desktop-shell mit 'n remote OpenAmer-backend.",
      remoteAuthHint:
        "Gehoste gateways gebroeke OAuth of 'n gebroekersnaam en wachtwaord; zelfgehoste kinne 'n sessietoken gebroeke.",
      cloudDesc:
        'Meld dich ei keer aan bij OpenAmer Cloud en kies oet de agents op dien account — geine URL om te plakke.',
      cloudSignIn: 'Meld dich aan bij OpenAmer Cloud',
      cloudSignedIn: 'Aangemeld bij OpenAmer Cloud',
      cloudNeedsSignIn: 'Meld dich aan bij OpenAmer Cloud om de agents op dien account te ontdekke.',
      cloudSignedInDesc: "Dich bis aangemeld. Kies hierónder 'n agent; de sessie verfrist automatisch.",
      cloudAgentsTitle: 'Dien agents',
      cloudOrgPickerTitle: "Kies 'n organisatie",
      cloudOrgSelect: 'Kies',
      cloudOrgChange: 'Wissel org',
      cloudLoadingAgents: 'Dien agents laje…',
      cloudNoAgents: {
        before: "Geine agents gevonde op dit account. Maak 'r ein aan in de",
        linkText: 'OpenAmer-portaal',
        after: ', vernuuj dan.'
      },
      cloudRefresh: 'Vernuuj',
      cloudConnect: 'Verbind',
      cloudConnecting: 'Verbinden…',
      cloudDiscoverFailed: 'Kós dien OpenAmer Cloud-agents neet laje',
      cloudConnectFailed: 'Kós neet verbinden mit daen agent',
      cloudSignInFailed: 'Aanmelde bij OpenAmer Cloud mislök',
      cloudSignedOutTitle: 'Aafgemeld bij OpenAmer Cloud',
      cloudSignedOutMessage: 'De OpenAmer Cloud-sessie is gewis.',
      cloudConnectedTitle: 'Verbónje',
      cloudConnectedPill: 'Verbónje',
      cloudAgentProvisioning: 'Inriechte…',
      remoteUrlTitle: 'Externe URL',
      remoteUrlDesc:
        'Basis-URL veur de externe dashboard-backend. Padprefixe waere ondersteund, bijveurbeeld /openamer.',
      probing: 'Naokieke wie deze gateway authenticeert…',
      probeError:
        "Kós deze gateway nog neet bereike. Controleer de URL — de auth-methode versjient zodra 't antwoordt.",
      signedIn: 'Aangemeld',
      signIn: 'Aanmelde',
      sshHostDesc: "Gebruker@host, of 'n Host alias van ~/.ssh/config.",
      sshHostPick: "Kies 'n host…",
      sshHostPickDesc: 'Host alias van ~/.ssh/config, of Custom om in te tikken.',
      sshHostCustom: 'Custom (manueel invoeren)…',
      sshUserTitle: 'Gebruker',
      sshUserDesc: 'Leeg = ~/.ssh/config of jou huidige gebruiker.',
      sshUserPlaceholder: 'uit ~/.ssh/config',
      sshPortTitle: 'Poort',
      sshPortDesc: 'Leeg = 22 of die poort in ~/.ssh/config.',
      sshKeyTitle: 'Identiteit sieraard',
      sshKeyDesc: 'Privaat sleutelpad. Leeg = ssh-agent of ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer pad (optioneel)',
      sshOpenAmerPathDesc: 'Volle pad na die afstandelike openamer binêre. Leeg = outomatiese opsporing.',
      sshOpenAmerPathPlaceholder: 'outomatiese opsporing',
      sshTestConnection: 'Toets SSH',
      sshConnect: 'Verbind',
      sshButtonsHint: 'Opslaan geld vir die volgende keer. Verbinding herstel nou.',
      sshIncompleteHost: "Voer 'n SSH host in voor jy verbind.",
      sshErrUnreachable: 'Kon nie dae host oor SSH bereik nie. Controleer host, poort en jou netwerk.',
      sshErrAuth:
        "SSH authenticasie misluk. Laai jou sleutel in ssh-agent (ssh-add) of stel 'n IdentityFile in ~/.ssh/config — OpenAmer rook ssh interaktief.",
      sshErrHostKey:
        'Die host sleutel het verander sedert jy laastyd verbind het. Verifieer of dit verwag word, dan rooi ssh-keygen -R <host> en verbind weer.',
      sshErrNotInstalled:
        'OpenAmer is nie geïnstalleer op die afstandelike host. Installeer dit daar (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) of stel die OpenAmer pad.',
      sshErrPlatform:
        'Ongunstige afstandelike platform. OpenAmer Desktop SSH mode ondersteun Linux, macOS en Windows afstandelike hosts.',
      sshErrTimeout: 'SSH verbinding het tyd verloor. Die host mag ontoeganklik of slaap wees.',
      sshErrUpdateRequired:
        "Voer 'n opdatering uit vir OpenAmer op die afstandelike host voor jy met Desktop SSH verbind.",
      sshErrUnknown: 'SSH verbinding misluk.',
      loading: 'Laden van gateway instellingen...',
      unavailableTitle: 'Gateway instellingen niet beschikbaar',
      unavailableDesc: 'De desktop IPC brug onthult geen gateway instellingen.',
      title: 'Gateway Verbinding',
      envOverride: 'env-overschrijving',
      applyFailed: 'Kann de gateway niet aanpassen',
      saveFailed: 'Kann de gateway niet worden gesaveerd',
      sshTitle: 'Verbinde via SSH',
      sshDesc:
        'OpenAmer start op de remote via SSH en is getunnelde naar dit app — niks te starten of blootleggen. Benodigd is werking key‑gebaseerd SSH‑toegang.',
      sshTrustHint: 'De eerste gepresenteerde host‑key is vertrouwd en gepin; latere wijzingen slagen niet.',
      diagnostics: 'Diagnostiek',
      diagnosticsDesc: 'Open desktop.log in je bestuurder — nuttig als de gateway niet startt.',
      openLogs: 'Open archieven',
      incompleteTitle: 'Remote gateway onafgevorderd',
      incompleteSignIn: 'Ga een remote URL in en log in voordat je naar remote schakelt.',
      incompleteToken: 'Ga een remote URL en een session token in voordat je naar remote schakelt.',
      incompleteSignInTest: 'Ga een remote URL en log in voordat je testt.',
      incompleteTokenTest: 'Ga een remote URL en een session token in voordat je testt.',
      enterUrlFirst: 'Ga eerst een remote URL in.',
      restartingTitle: 'Gatewayverbinding herstartend',
      savedTitle: 'Gatewayinstellingen opgeslagen',
      restartingMessage: 'OpenAmer Desktop zal herverbinden met de opgeslagen instellingen — de shell blijft open.',
      savedMessage: 'Gehaald voor de volgende herstart.',
      reachableTitle: 'Remote gateway bereikbaar',
      signedOutTitle: 'Gelogd',
      signedOutMessage: 'De remote gateway session is geleegd.',
      failedLoad: 'Gatewayinstellingen zijn niet geladen.',
      signInFailed: 'Sign-in is mislukt.',
      signOutFailed: 'Sign-out is mislukt.',
      testFailed: 'Remote gateway test is mislukt.',
      intro:
        "OpenAmer Desktop start standaard zien eige lokaal gateway. Gebroek e remote gateway wanner geer wilt dat dees app 'n al draaiende OpenAmer-backend op 'n anger machine of achter 'n vertrouwde proxy bestuurt. Kees hieronger e profiel om 't zie eige remote host te gaeve.",
      appliesTo: 'Geldt veur',
      allProfiles: 'Alle profiele',
      defaultConnection: 'Standaardverbinding veur elk profiel dat gein eige override haet.',
      envOverrideTitle: 'Omgevingsvariabele bepale deze desktop-sessie.',
      envOverrideDesc:
        'Haal OPENAMER_DESKTOP_REMOTE_URL en OPENAMER_DESKTOP_REMOTE_TOKEN weg om de opgeslagen instelling hieronger te gebroeke.',
      signOut: 'Afmelde',
      authTitle: 'Authenticatie',
      authSignedInPassword:
        "Dit gateway gebroekt 'n gebroekersnaam en wachtwoord. Geer zeet aangemeld; de sessie verfrist automatisch.",
      authSignedInOauth: 'Dit gateway gebroekt OAuth. Geer zeet aangemeld; de sessie verfrist automatisch.',
      authNeedsPassword:
        "Dit gateway gebroekt 'n gebroekersnaam en wachtwoord. Meld aan om deze desktop-app te autoriseren.",
      tokenTitle: 'Sessietoken',
      tokenDesc:
        'Het dashboard-sessietoken dat veur REST- en WebSocket-toegang gebroekt wördt. Laat leeg om het opgeslagen token te behouden.',
      savedToken: 'opgeslagen',
      pasteSessionToken: 'Sessietoken plakke',
      testRemote: 'Remote teste',
      saveForRestart: 'Opslaan veur volgende herstart',
      saveAndReconnect: 'Opslaan en opnieuw verbinde',
      profileConnection: profile =>
        `Connessione utilizzata solo quando “${profile}” è il profilo attivo. Scegli 'Usa gateway predefinito' per rimuovere l'override.`,
      cloudTitle: 'OpenAmer-wolk',
      cloudSignInTitle: 'OpenAmer-wolk',
      cloudOrgRole: role => `Ruolo: ${role}`,
      cloudConnectedTo: name => `Connesso a ${name}.`,
      cloudStatusLabel: status => `Toestand: ${status}`,
      signInWith: provider => `Accedi con ${provider}`,
      authNeedsOauth: provider =>
        `Questo gateway usa OAuth. Accedi con ${provider} per autorizzare questa app desktop.`,
      existingToken: value => `Token esistente ${value}`,
      connectedTo: (baseUrl, version) => `Connesso a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Gasheer',
      sshHostPickTitle: 'Gasheer',
      sshReachable: (host, platform) => `Raggiungibile: ${host} (${platform}) — OpenAmer trovato`
    },
    closeSettings: 'Sluit instellings',
    exportConfig: 'Eksporteer konfigurasie',
    importConfig: 'Importeer konfigurasie',
    resetToDefaults: 'Herstel na verstek',
    resetConfirm: 'Herstel alle instellings na OpenAmer-verstek?',
    exportFailed: 'Eksporteer mislukt',
    resetFailed: 'Herstel mislukt',
    nav: {
      providers: 'Verskaffers',
      providerAccounts: 'Rekeninge',
      providerApiKeys: 'API sleutels',
      providerCustomEndpoints: 'Aangepaste eindpunte',
      apiKeys: 'Gereedskappe & Sleutels',
      keybinds: 'Knopkombinasies',
      keysTools: 'Gereedskappe',
      keysSettings: 'Instellings',
      archivedChats: 'Arkiverde gesprekke',
      about: 'Omtrent',
      billing: 'Begroting',
      notifications: 'Notifikasies',
      plugins: 'Uitleg',
      gateway: 'Gateweg',
      mcp: 'MCP',
      groups: {
        chat: 'Klets & antwoorde',
        connect: 'Toegang & sleutels',
        behavior: 'Gedrag',
        surface: 'Koppelvlak',
        system: 'Systeem'
      },
      appearanceViews: {
        display: 'Beeld',
        language: 'Taal',
        pet: 'Metgezel',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Hoofmodel',
        fallback: 'Trökvalmodellen',
        auxiliary: 'Hulpmodellen',
        subagents: 'Subagenten',
        moa: 'Menging van agenten'
      }
    },
    plugins: {
      title: 'Deskktop-uitleg',
      blurb:
        "UI-uitleg wat in hierdie app gelaaid is — saam met die build, of in die deskktop-uitleg-gids gegooi (insluitend uitleg wat OpenAmer skryf). Uitleg uitlaat en herlaai 'n uitleg sonder om te herlaai.",
      openFolder: 'Oop uitleg-gids',
      reveal: 'Wys in lêerbestuurder',
      enable: 'Aktiveer',
      disable: 'Deaktiveer',
      failed: 'Misluk',
      empty: 'Geen desktop plugins geïnstalleerd.',
      kinds: {
        bundled: 'Gebundeld',
        disk: 'op disk',
        runtime: 'lopenstijd'
      },
      rescan: 'Opnieuw scannen',
      count: n => `${n} geïnstalleerd`,
      manage: 'Agent plugins beheren'
    },
    notifications: {
      title: 'Notifikaties',
      intro:
        'Natuurlijke desktop notifikaties, apart van in-app meldingen. Apparaats-locaal: elke computer heeft eigen instellingen.',
      enableAll: 'Notifikaties inschakelen',
      enableAllDesc: 'Hoofdschakelaar. Dit uitschakelen om alle meldingen hieronder te dempen.',
      focusedHint: 'Voltooide meldingen alleen als OpenAmer in de achtergrond draait.',
      kinds: {
        approval: {
          label: 'Beslissing nodig',
          description: 'Een commando wacht op goedkeuring of weigering.'
        },
        input: {
          label: 'Invoer nodig',
          description: 'OpenAmer vraagt een vraag of heeft een wachtwoord nodig.'
        },
        turnDone: {
          label: 'Reactie klaar',
          description: 'Een beurt voltooid terwijl OpenAmer in de achtergrond stond.'
        },
        turnError: {
          label: 'Beurt mislukt',
          description: 'Een beurt eindigde met een fout.'
        },
        backgroundDone: {
          label: 'Achtergrond taak voltooid',
          description: 'Een terminalcommando in de achtergrond voltooid.'
        },
        credits: {
          label: 'Kredietmeldingen',
          description: 'Krediettoegang is gepauwd of hersteld.'
        }
      },
      test: 'Testnotificatie versturen',
      testTitle: 'OpenAmer',
      testBody: 'Notifikaties werken.',
      testSent: 'Test verstuurd. Als niets verschijnt, controleer uw OS notificatiepermissies en Focus/Niet Storen.',
      testUnsupported: 'Dit systeem ondersteunt geen native notifikaties.',
      completionSoundTitle: 'Afsluitingsgeluid',
      completionSoundDesc: 'Speelt wanneer een agentbeurt voltooid is. Kies een voorkeur en bekijk het hier.',
      completionSoundPreview: 'Voorbeeld'
    },
    sections: {
      appearance: 'Weergave',
      workspace: 'Werkruimte',
      safety: 'Veiligheid',
      memory: 'Geheugen & Context',
      voice: 'Spraak',
      advanced: 'Geavanceerd',
      model: 'model',
      chat: 'chat'
    },
    searchPlaceholder: {
      about: 'Over OpenAmer Desktop',
      config: 'Zoek instellingen...',
      gateway: 'Poortverbinding...',
      keys: 'Zoek API‑keys...',
      mcp: 'Zoek MCP‑servers...',
      sessions: 'Zoek gemaakte sessies...'
    },
    keys: {
      loading: 'Laai API sleutels en krediete…',
      failedLoad: 'API sleutels kon nie gelaaai word',
      empty: 'Niks geconfigureer in hierdie kategorie nog.'
    },
    mcp: {
      loading: 'Laai MCP servers…',
      failedLoad: 'MCP konfigurasie kon nie gelaaai word',
      nameRequiredTitle: 'Naam nodig',
      nameRequiredMessage: "Geef hierdie MCP server 'n konfigurasie sleutel.",
      objectRequired: "Server konfigurasie moet 'n JSON objek wees",
      invalidJson: 'Ongeldige MCP JSON',
      saveFailed: 'Opslaan misluk',
      removeFailed: 'Verwyder misluk',
      gatewayUnavailableTitle: 'Gateway onbereikbaar',
      gatewayUnavailableMessage: 'Herverbind die gateway voor jy MCP herlaai.',
      reloadedTitle: 'MCP tools zijn hergeladen',
      reloadedMessage: 'Nieuwe tool‑schema’s gelden voor nieuwe zets.',
      reloadFailed: 'MCP herladen is mislukt',
      savedTitle: 'MCP server is opgeslagen',
      newServer: 'Nieuwe server',
      reload: 'MCP herladen',
      reloading: 'Herladen...',
      emptyTitle: 'Geen MCP servers',
      emptyDesc: 'Voeg een stdio‑ of HTTP‑server toe om MCP tools te blootleggen.',
      name: 'Naam',
      remove: 'Verwijderen',
      saveServer: 'Server bewaren',
      test: 'Test verbinding',
      testing: 'Testend...',
      testFailed: 'Verbinding is fout',
      catalogLoading: 'MCP catalog laden...',
      catalogLoadFailed: 'MCP catalog is niet geladen',
      catalogEmpty: 'Geen catalog items beschikbaar',
      catalogInstalled: 'Installeerd',
      catalogEnabled: 'Aangevinkt',
      catalogNeedsInstall: 'Bouw nodig',
      catalogInstall: 'Installeer',
      catalogInstalling: 'Installeer...',
      catalogEnvRequired: 'Vul de vereiste waarden in voordat je installeert.',
      statusConnecting: 'Verbinden...',
      statusNeedsAuth: 'Beveiliging nodig',
      statusError: 'Fout',
      statusOff: 'Afsluit',
      disabled: 'uitgeschakeld',
      editServer: 'Server bewirke',
      serverJson: 'Server-JSON',
      tabCatalog: 'Catalogus',
      allServers: 'Alle servers',
      authenticatedTitle: 'Geverifieerd',
      waitingForBrowser: 'Wachten op browser…',
      authenticate: 'Authenticeren',
      unsavedConnect: 'Neet opgeslagen — sla mcp.json op om te verbinden.',
      noOutput: 'Nog gein output.',
      savedMessage: name => `${name} geildt nao 't opnuuj laje van MCP.`,
      testOk: count => `Verbónje — ${count} hölpmiddel${count === 1 ? '' : 's'} besjikbaar`,
      enableServer: name => `Abilita ${name}`,
      disableServer: name => `Disabilita ${name}`,
      serverEnabled: name => `${name} ingesjakeld — geildt veur nuuj sessies.`,
      serverDisabled: name => `${name} oetgesjakeld — gèlt veur nuuj sessies.`,
      toggleFailed: name => `Impossibile commutare ${name}`,
      tabServers: 'Server',
      catalogInstallStarted: name => `Installazione di ${name}... si applicherà alle nuove sessioni al termine.`,
      catalogInstallFailed: name => `Impossibile installare ${name}`,
      catalogEnvPrompt: name => `${name} haet aanmeldgegaeves neudig`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ingesjakeld`,
      authenticatedMessage: (server, count) => `${server}: ${count} hölpmiddele`,
      enableTool: tool => `Abilita ${tool}`,
      disableTool: tool => `Disabilita ${tool}`
    },
    providers: {
      otherProviders: 'Ander leveranciers',
      disconnectInTerminal: 'Disconnect (voert de opruiming-opdracht in het terminal uit)',
      removedTitle: 'Account verwijderd',
      noProviderKeys: 'Geen provider API sleutels beschikbaar.',
      searchKeys: 'Zoek providers…',
      noKeysMatch: 'Geen providers die aan uw zoekopdracht voldoen.',
      localEndpoint: {
        title: 'Lokaal / aangepast eindpunt',
        description: 'Richt OpenAmer op elk OpenAI-compatibel eindpunt (Zyphra, vLLM, llama.cpp, Ollama, etc.)'
      },
      loading: 'Providers laden…',
      connectAccount: 'Een account aanknopen',
      haveApiKey: 'Gebruik dan een API‑key?',
      intro: 'Inloggen met abonnement — geen API‑key. OpenAmer maakt inloggen voor u.',
      connected: 'Gelinkt',
      collapse: 'Slimmen',
      connectAnother: 'Een ander provider verbinden',
      disconnect: 'Afkoppelen',
      removeConfirm: provider => `Rimuovere ${provider}?`,
      removeExternalGeneric: provider => `${provider} weurt beheerd via zien eige CLI — doon 't dao eweg.`,
      removeKeyManaged: provider => `${provider} is ingesteld mit 'n API-sjleutel. Doon 't eweg bie API-sjleutels.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnettere ${provider}? Questo eseguirà "${command}" nel terminale per cancellare le credenziali.`,
      removeTerminalRunning: provider => `Esecuzione disconnessione ${provider} nel terminale…`,
      removedMessage: provider => `${provider} is weghaold.`,
      failedRemove: provider => `Impossibile rimuovere ${provider}`
    },
    sessions: {
      loading: 'Archief-sessies laden…',
      archivedTitle: 'Archief-sessies',
      archivedIntro:
        'Archief-chats zijn niet zichtbaar in de zijbalk maar bewaren alle berichten. Ctrl/⌘-klik een chat in de zijbalk om te archiveren.',
      emptyArchivedTitle: 'Niets gearchiveerd',
      emptyArchivedDesc: 'Archiveer een chat om deze hier te verbergen.',
      unarchive: 'Ontarchiveer',
      deletePermanently: 'Verwijder permanent',
      restored: 'Hersteld',
      autoArchiveTitle: 'Auto-archiveren van verouderde chats',
      autoArchiveDesc:
        'Automatisch chats archiveren die je een tijdje niet hebt aangeraakt. Gefixeerde chats worden nooit gearchiveerd en worden niet verwijderd — gearchiveerde chats verplaatsen hierheen.',
      autoArchiveDaysLabel: 'Archiveren na',
      autoArchiveDaysUnit: 'dagen van inactiviteit',
      autoArchiveFailed: 'Kon auto-archiveren niet worden bijgewerkt',
      defaultDirTitle: 'Standaard project map',
      defaultDirDesc:
        'Nieuwe sessies starten in deze map als je niet een andere kiest. Laat het ongedaan om je thuismap te gebruiken.',
      defaultDirUpdated: 'Standaard project map bijgewerkt — start een nieuwe chat (Ctrl/⌘+N) om het effect te krijgen',
      change: 'Wijzigen',
      choose: 'Kiezen',
      clear: 'Wissen',
      notSet: 'Niet ingesteld',
      failedLoad: 'Kon archief-sessies niet laden',
      unarchiveFailed: 'Ontarchiveer mislukt',
      deleteFailed: 'Verwijder mislukt',
      updateDirFailed: 'Kon standaard map niet bijwerken',
      clearDirFailed: 'Kon standaard map niet wissen',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Eliminare definitivamente "${title}"? L'operazione non può essere annullata.`,
      defaultsTo: label => `Predefinito su ${label}.`
    },
    toolsets: {
      loadingConfig: 'Configuratie laden',
      savedTitle: 'Sleutel opgeslagen',
      removedTitle: 'Sleutel verwijderd',
      set: 'Instellen',
      notSet: 'Niet ingesteld',
      selectedTitle: 'Provider geselecteerd',
      failedLoad: 'Toolconfiguratie is niet geladen',
      noProviderOptions: 'Dit toolset heeft geen provider‑opties — activeer het, werkt met uw huidige instellingen.',
      noProviders: 'Er zijn nu geen providers beschikbaar voor dit toolset.',
      ready: 'Klaar',
      needsSignIn: 'Nog inloggen nodig?',
      needsSetup: 'Nog een setup nodig?',
      openamerIncluded: 'Inclusief OpenAmer abonnement — inloggen naar OpenAmer Portal, om te activeren.',
      openamerAuthNeededTitle: 'Inloggen naar OpenAmer Portal',
      openamerAuthSignIn: 'Inloggen',
      openamerAuthDoneTitle: 'OpenAmer Portal aangeraakt',
      openamerAuthDoneMessage: 'Uw abonnement‑backends zijn nu actief.',
      modelSelectedTitle: 'Model gekozen',
      terminalBackend: {
        sectionTitle: 'Uitvoeringsachtergrond',
        loading: 'Controle van uitvoeringsachtergronden…',
        failedLoad: 'Koniekt niet kon laden terminalachtergronden',
        ready: 'Klaar',
        needsSetup: 'Bediening nodig',
        unavailable: 'Niet beschikbaar',
        inUse: 'In gebruik',
        selectedTitle: 'Backend gekozen',
        needsSetupHint: "Je kunt dit backend nu selecteren — commando's zullen falen tot setup voltooid is.",
        selectedMessage: backend =>
          `Opdrachte van 't opdrachvinster loupe noe via ${backend}. Geldj veur nuuj sessies.`,
        failedSelect: backend => `${backend} selectere is mislök`
      },
      savedMessage: key => `${key} biejgewerk.`,
      removedMessage: key => `${key} weghaold.`,
      failedSave: key => `Impossibile salvare ${key}`,
      failedRemove: key => `Weghaole van ${key} mislök`,
      failedReveal: key => `Toene van ${key} mislök`,
      removeConfirm: key => `${key} oet .env verwijdere?`,
      selectedMessage: provider => `${provider} is noe actief.`,
      failedSelect: provider => `${provider} selectere is mislök`,
      openamerAuthNeededMessage: provider =>
        `${provider} is opgesjlage, mer weurt pas actief es se dich aanmelds bie 't OpenAmer-portaol.`,
      openamerAuthFailed: "Aanmelde bie 't OpenAmer-portaol is neet aafgerónd",
      noApiKeyRequired: 'Gein API-sleutel neudig.',
      postSetupHint: step =>
        `Dit achterliggend systeem moot einmaol geïnstalleerd waere (${step}). Draejt op deze computer — dit kin ein paar minute dore.`,
      postSetupInstalledHint: 'Geïnstalleerd. Veurt de installatie allein opnuuj oet es get neet wirk.',
      postSetupRun: 'Installatie oetveure',
      postSetupRerun: 'Installatie opnuuj oetveure',
      postSetupInstalled: 'Geïnstalleerd',
      postSetupRunning: 'Bezig mit installere…',
      postSetupStarting: 'Opstarte…',
      postSetupCompleteTitle: 'Installatie aafgerónd',
      postSetupCompleteMessage: step => `${step} geïnstalleerd.`,
      postSetupErrorTitle: 'Installatie aafgerónd mit foute',
      postSetupErrorMessage: step => `Bekiek 't logbook van ${step}.`,
      postSetupFailed: step => `Installatie van ${step} starte mislök`,
      webSearchActive: backend => `Zeuke: ${backend}`,
      webExtractActive: backend => `Oetpakke: ${backend}`,
      webCapabilityUnset: 'neet ingestèld',
      webUseForSearch: 'Gebroek veur zeuke',
      webUseForExtract: 'Gebroek veur oetpakke',
      webUsedForSearch: 'Zeukdienst',
      webUsedForExtract: 'Pak de achtergrónddeens oet',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} handelt noe web ${capability} aaf.`,
      failedSelectCapability: provider => `${provider} instèlle is mislök`,
      loadingModels: "Modelkataloog aan 't laje...",
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelInUse: 'In gebroek',
      modelDefault: 'standaard',
      modelInactiveHint: "Kees iers dees achtergrónddeens óm 't model te verangere.",
      modelSelectedMessage: model => `${model} geldj veur nuuj sessies.`,
      failedSelectModel: model => `${model} keze is mislök`
    },
    modeOptions: {
      light: {
        label: 'Klaar licht',
        description: 'Dun'
      },
      dark: {
        label: 'Laagglare werkplek',
        description: 'Systeem'
      },
      system: {
        label: 'Volg de OS‑uitstraling',
        description: 'Uitstraling'
      }
    },
    appearance: {
      title:
        'Dit zijn alleen voor de schermdisplay voorkomende voorkeuren. De modus beheert het licht; het thema beheert de accentpalet en de chat‑oppervlakte stijl.',
      intro: 'Kleurmodus',
      colorMode: 'Kies een vaste modus of laat OpenAmer je systeeminstelling volgen.',
      colorModeDesc: 'Hulpmiddel‑aanroep‑scherm',
      pet: {
        deleteBody: 'Dit verwijdert de dier permanent — hij kan niet weer geïnstalleerd worden.',
        deleteConfirm: 'Wegleggen',
        renameTitle: 'Dier omdragen',
        renamePlaceholder: 'Dier je naam geven',
        renameSave: 'Sla',
        noneAvailable: 'Geen dieren beschikbaar om nu aan te schakelen.',
        turnOnFailed: 'Konnte de dier niet aan.',
        turnOffFailed: 'Konnte de dier niet uit.',
        title: 'Huisdiertje',
        intro:
          "Adopteer 'n geanimeerde petdex-mascotte die boven de app zweeft en reageert op wat OpenAmer deit — rent tiedens 't oetveure van tools, viert succes en sjouwt bij foute.",
        restartHint:
          "Huisdiertjes höbbe 'ne snelle herstart nodig — de app die draait is gestart veur deze functie d'r bij kwaam. Sluit OpenAmer aaf en open 'm opnuuj, en kóm dan hie terug.",
        on: 'Aan',
        off: 'Oet',
        scaleTitle: 'Gruutte',
        scaleDesc: 'Veranger de gruutte van de zwevende mascotte. Geldt direct euveral.',
        roamTitle: 'Rondjzwerve',
        roamDesc: "Laot 't huisdiertje vanzelf door 't venster róndjzwerve es 't niks deit.",
        chooseTitle: "Kees 'n huisdiertje",
        chooseDesc: "Kees se d'r ein, dan weurt 't geïnstalleerd (as 't nuudig is) en aktief gemaak.",
        searchPlaceholder: 'Zeuk huisdiertjes…',
        unreachable: 'Kós de petdex-galerie neet bereike. Kiek dien verbinding nao en open deze pagina opnuuj.',
        installedTag: 'geïnstalleerd',
        generatedTag: 'Gegenereerd',
        noMatch: query => `Nessun animale corrisponde a "${query}".`,
        countCapped: (cap, total) => `Visualizzazione ${cap} di ${total} — digita per filtrare.`,
        count: n => `${n} hoesdier${n === 1 ? '' : 's'}.`,
        uninstall: name => `Disinstalla ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Elimina ${name}?`,
        rename: name => `Rinomina ${name}`,
        exportPet: name => `Exporteer ${name}`,
        adoptFailed: slug => `Impossibile adottare ${slug}`,
        uninstallFailed: slug => `Impossibile disinstallare ${slug}`,
        renameFailed: slug => `Impossibile rinominare ${slug}`,
        exportFailed: slug => `Impossibile esportare ${slug}`
      },
      toolViewDesc: 'Product verhult rauwe tool payloads; Technisch toont voll input/output.',
      uiScaleTitle: 'UI Schaal',
      translucencyTitle: 'Window Transluceent',
      translucencyDesc: 'Zee je desktop door de hele window. macOS en Windows alleen.',
      backdropTitle: 'Chat achtergrond',
      backdropDesc: 'De verfijnde statuette-beeld achter de gesprek.',
      embedsDesc:
        'Ask toont een placeholder tot je elk een toestemming gaf; Alt lädt ze automatisch; Afsluit houdt platte links.',
      embedsAlways: 'Alt',
      embedsOff: 'Afsluit',
      productDesc: 'Menschfreundliche tool activiteit met korte samenvattingen.',
      technical: 'Technisch',
      technicalDesc: 'Includer rauwe tool args/resultaten en laagste details.',
      themeTitle: 'Thema',
      themeDesc: 'Desktop paletten alleen. De geselecte mode wordt bovenop toegepast.',
      installTitle: 'Installeer uit VS Code',
      installDesc:
        'Plak een Marketplace extension id (bijv. dracula-theme.theme-dracula) om zijn kleurtheme naar een desktop palette te converteren.',
      toolViewTitle: 'Weergaaf van gereidsjap-opreup',
      embedsTitle: 'Inline-ingebedde',
      embedsAsk: 'Vraog',
      product: 'Produk',
      installButton: 'Installeer',
      installing: 'Installere…',
      installError: 'Kós dat thema neet installere.',
      removeTheme: 'Thema eweghaole',
      importedBadge: 'Geïmporteerd',
      uiScaleDesc: (percent: number) =>
        `Ridimensiona testo e controlli in tutta l'app. Funzionano anche Cmd/Ctrl con +, - e 0. Attuale: ${percent}%.`,
      embedsReset: (count: number) => `Stel ${count} toegestaon ${count === 1 ? 'service' : 'services'} opnuuj in`,
      themeProfileNote: profile => `Salvato per il profilo ${profile} — ogni profilo mantiene il proprio tema.`,
      installPlaceholder: 'oetgaever.oetbreiding',
      installed: name => `Installato “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neongreun op zjwart — matrixterminal',
        ember: 'Warm karmozien en brons — smeedgevoel',
        midnight: 'Diep blauwviolet mit koele accenten',
        mono: 'Sjoan grijstinten — minimaal en gericht',
        openamer: 'Glasneutrale mit OpenAmer-blauw accenten',
        'openamer-2026': 'Neutraal gries, bekans zwarte acties, pilcomposer — de 2026-standaard',
        slate: 'Koel leisteinblauw — gericht ontwikkelaarsthema',
        'openamer-2027': 'Gelaogde papieren doek, obsidiaan-donker, ei blauw signaal — de 2027-sjtandaard'
      },
      themeSearchPlaceholder: "Zeuk in dien thema's of de VS Code Marketplace…",
      themeMarketplaceTag: 'Van de VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Versie niet beschikbaar',
      updates: 'Aacties',
      checkNow: 'Nu controleren',
      checking: 'Kijkend…',
      seeWhatsNew: 'Nouws zien',
      updateNow: 'Nu update',
      releaseNotes: 'Verslag',
      onLatest: 'Je bent op de nieuwste versie.',
      installing: 'Een update wordt nu geïnstalleerd.',
      cantUpdate: 'Dit build kan zich niet zelf via de app updateen.',
      cantReach: 'We konden de update server niet bereiken.',
      tapCheck: 'Druk op Kijk nu',
      justNowSuffix: '· nu',
      automaticUpdates: 'Automatische updates',
      automaticUpdatesDesc:
        'OpenAmer controleert updates automatisch in de achtergrond en laat je weten wanneer er een klaar is.',
      never: 'nooit',
      justNow: 'nu',
      heading: 'OpenAmer Bureaoblad',
      version: value => `Versie ${value}`,
      updateReady: count => `Un nuovo aggiornamento è pronto (incluse ${count} modifica${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Ultimo controllo ${age}`,
      branchCommit: (branch, commit) => `Tak ${branch} · Vastlegging ${commit}`,
      minAgo: count => `${count} minute geleje`,
      hoursAgo: count => `${count} oor geleje`,
      daysAgo: count => `${count} daag geleje`
    },
    config: {
      none: 'geen',
      noneParen: '(geen)',
      builtinOnly: 'Alleen ingebouwd',
      notSet: 'niet ingesteld',
      commaSeparated: 'comma-gescheiden waarden',
      loading: 'OpenAmer configuratie laden...',
      emptyTitle: 'Niets te configureren',
      emptyDesc: 'Dit gedeelte heeft geen aanpasbare instellingen.',
      failedLoad: 'Instellingen zijn niet geladen',
      autosaveFailed: 'Autosave is mislukt',
      imported: 'Config is geï importeerd',
      invalidJson: 'Ongevalde config JSON',
      keepAwakeTitle: 'Computer wakker houden',
      keepAwakeDesc:
        'Stop deze machine van te slapen zo lang of omdat de nachtelijke lopingen blijven gaan. Het scherm kan nog steeds dimmen.'
    },
    credentials: {
      pasteKey: 'Plakke keer',
      optional: 'Optioneel',
      enterValueFirst: 'Een waarde eerst inleggen.',
      couldNotSave: 'Keer kon niet opslaan.',
      remove: 'Verwijder',
      getKey: 'Een keer halen.',
      saving: 'Opmaak',
      pasteLabelKey: label => `Incolla chiave ${label}`
    },
    envActions: {
      credentialActions: 'Keeracties',
      manageInKeys: 'In API Keers beheer',
      docs: 'Dokuments',
      hideValue: 'Waarde verbergen',
      revealValue: 'Waarde toon',
      replace: 'Vervangen',
      set: 'Stel',
      clear: 'Opruimen',
      actionsFor: label => `Azioni per ${label}`
    },
    model: {
      autoUseMain: 'auto · gebruik van het hoofdmodel',
      providerDefault: '(vanaf de provider)',
      fallbackAdd: 'Voeg een backup toe',
      fallbackEmpty: 'Geen fallback-modellen — het standaardmodel wordt gebruikt tenzij het faalt.',
      notInCatalog: 'Niet in de modellijst van deze provider — oproepen kunnen naar een backup vallen.',
      tasks: {
        vision: {
          label: 'Visie',
          hint: 'Beeldanalyse'
        },
        web_extract: {
          label: 'Web-extract',
          hint: 'Pagage samenvatting'
        },
        compression: {
          label: 'Compressie',
          hint: 'Context compactie'
        },
        skills_hub: {
          label: 'Skillskub',
          hint: 'Skill zoeken'
        },
        approval: {
          label: 'Goedgekeuring',
          hint: 'Slim auto-goedgekeuring'
        },
        mcp: {
          hint: 'MCP toolroute',
          label: 'MCP'
        },
        title_generation: {
          label: 'Titel genereren',
          hint: 'Sessies titels'
        },
        curator: {
          hint: 'Skillgebruik overzicht',
          label: 'Curatore'
        }
      },
      loading: 'Modelconfiguratie laden...',
      appliesDesc:
        'Geldt veur nieuwe sessies. Gebroek de modelkiezer in de composer om de actieve chat snel te wisselen.',
      applying: 'Toepassen...',
      defaultsLabel: 'Standaardwaarden',
      reasoning: 'Redenering',
      provider: 'Aanbejer',
      model: 'Model',
      reasoningOff: 'Oet',
      defaultsFailed: 'Impossibile salvare i predefiniti del modello',
      auxiliaryTitle: 'Modelli ausiliari',
      resetAllToMain: 'Ripristina tutto al principale',
      auxiliaryDesc:
        'I task di supporto vengono eseguiti sul modello principale per impostazione predefinita. Assegna un modello dedicato a qualsiasi task per sovrascrivere.',
      setToMain: 'Imposta come principale',
      change: 'Verangere',
      moaDesc:
        "Stel genaomde presets in die versjiene es modelle ónger de Mixture of Agents-provider. De samevoeger is 't acterend model - 't deit elke stap van de tool-loop en 't groetste deil van de runkoste wurt bie ziene provider gefactureerd.",
      staleAux: (count, names, provider) =>
        `${count} hulptaak${count === 1 ? '' : 's'} (${names}) löpt nog op ${provider}, neet op dien hoofmodel.`,
      otherProviders: 'anger providers',
      setDefault: 'Stel standaard in',
      addPreset: 'Veug preset toe',
      addReference: 'Veug referentiemodel toe',
      aggregator: 'Samevoeger'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Aangepaste eindpunten',
      delete: 'Eindpunt verwijderen',
      emptyTitle: 'Geen aangepaste eindpunten',
      emptyDesc: "Voeg hiejerónger 'n OpenAI-compatibel eindpunt toe.",
      providerId: 'Aanbieder-ID',
      endpointUrl: 'Eindpunt-URL',
      defaultModel: 'Standaardmodel',
      apiKey: 'API-sleutel',
      useForNewChats: 'Gebroek veur nuuj chats',
      discover: 'Ontdek modellen',
      newEndpoint: 'Nuuj endpoint'
    },
    computerUse: {
      checking: 'Computer Use-status controleren…',
      installHint: 'Installeer hieronder de cua-driver-backend om disse machine aan te sturen.',
      screenRecording: 'Sjermopname',
      driverHealth: 'Gezondheid van de driver',
      ready: "Computer Use is gereed. Vraog de agent om 'n app op te nemen en wat rond te klikken."
    },
    uninstall: {
      dangerZone: 'Gevarezone',
      confirm: 'Bevestig de-installatie',
      action: 'OpenAmer de-installeren',
      guiTitle: 'Allein Chat GUI de-installeren',
      guiDesc: 'Verwieder deze desktopapp. De OpenAmer-agent, dien config en chats blieve allemaal.',
      guiConsequence: 'de desktop Chat GUI (deze app en zien data)',
      liteTitle: 'GUI + agent de-installeren, mien data behouden',
      liteDesc:
        "Verwieder de app en de OpenAmer-agent, maar behoud config, chats en geheimen veur 'n later herinstallatie.",
      liteConsequence: 'de Chat GUI en de OpenAmer-agent (config, chats en geheimen blieve bewaard)',
      fullTitle: 'Alles de-installeren',
      fullDesc: 'Verwieder de app, de agent en alle gebrukersdata - config, chats, geplande taken, geheimen, logs.',
      fullConsequence: 'ALLES - de Chat GUI, de OpenAmer-agent en al dien config, chats, geheimen en logs'
    },
    billingUi: {
      threshold: 'Dörpel',
      thresholdAria: 'Dörpel veur automatisch aanvullen',
      reloadTo: 'Herladen tot',
      reloadToAria: 'Bedrag veur automatisch herladen tot',
      turnOffQuestion: 'Automatisch aanvullen oetzette?',
      turnOff: 'Zèt oet',
      disable: 'Oetzètte',
      openVerification: 'Open verificatiepagina',
      dismiss: 'Sluit',
      waiting: 'Wach op verificatielink…',
      verifyToContinue: 'Verifieer om door te gaon',
      openPortal: 'Open portaal',
      currentPlan: 'Huidig plan',
      scheduled: 'Gepland',
      downgrade: 'Verlaag',
      backToBilling: 'Terug nao facturatie',
      plans: 'Planne',
      noPlans: 'Gein planne besjikbaar om noe nao te wisselen.',
      tryAgain: 'Probeer opnuuj'
    },
    memoryProvider: {
      loadFailed: error => `Geheugenproviderinstellinge kóste neet laje: ${error}`,
      retry: 'Opnuuj',
      loading: 'Geheugenproviderinstellinge laje...',
      settingsTitle: label => `${label} instellinge`,
      pillSet: label => `${label} ingesteld`,
      pillUnset: label => `${label} neet ingesteld`,
      fullConfig: 'Volledige config…'
    }
  },
  language: {
    label: 'Taal',
    description: 'kies die taal vir die skerm-interfeksie.',
    saving: 'Taal stoor…',
    saveError: 'Taal-opdatering mislukt',
    switchTo: 'Verander taal',
    searchPlaceholder: 'Soek tale…',
    noResults: 'Geen tale gevind'
  },
  skills: {
    edit: 'Bewerken',
    skillArchivedTitle: 'Kenmerk archief',
    skillArchivedMessage: 'Herstelbaar via openamer curator herstel.',
    hub: {
      searchPlaceholder: 'Zoek in de kenmerk-hub',
      search: 'Zoeken',
      searching: 'Zoekende...',
      connectingHubs: 'Verbinding met kenmerk-hubs...',
      connectedHubs: 'Verbonden hubs:',
      featured: 'Belichte kennismerken',
      landingHint:
        'Zoek in de hub om te browsen op te installeren kennismerken van officiële index, GitHub en community bronnen.',
      noResults: 'Geen overeenkomstige kennismerken gevonden in de hub.',
      installed: 'Geïnstalleerd',
      install: 'Installeren',
      installing: 'Installeren...',
      uninstall: 'Verwijderen',
      uninstalling: 'Verwijderen...',
      updateAll: 'Bijwerken geïnstalleerd',
      updating: 'Bijwerken...',
      preview: 'Voorvertoning',
      scan: 'Scannen',
      scanning: 'Scannen...',
      close: 'Sluiten',
      files: 'Bestanden',
      noReadme: 'Dit kenmerk heeft geen SKILL.md voorvertoning.',
      trust: {
        builtin: 'Ingebouwd',
        trusted: 'Vertrouwd',
        community: 'Community'
      },
      verdictSafe: 'Veilig',
      verdictCaution: 'Waarschuwing',
      verdictDangerous: 'Gevaarlijk',
      policyAllow: 'Installatie toegestaan',
      policyAsk: 'Controleer voor installatie',
      policyBlock: 'Installatie geblokkeerd door beleid',
      noFindings: 'Geen beveiligingsgeconstateerd.',
      updateStarted: 'Bijwerken geïnstalleerde kennismerken...',
      actionFailed: 'Kenmerkactie mislukt',
      actionLog: 'Actielog',
      loadFailed: 'Kenmerk-hub kon niet laden',
      previewFailed: 'Kenmerkvoorvertoning mislukt',
      scanFailed: 'Beveilingsscan is mislukt',
      searchFailed: 'Hub zoeken is mislukt',
      resultCount: (count, ms) => `${count} resultaat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tied verstreke: ${sources}`,
      findings: count => `${count} bevènding${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} aan 't installere...`,
      uninstallStarted: name => `${name} aan 't deïnstallere...`
    },
    tabSkills: 'Skilljes',
    tabToolsets: 'Hulpmiddelen',
    tabHub: 'Hub bekijken',
    all: 'Alles',
    searchSkills: 'Zoek skilljes...',
    searchToolsets: 'Zoek hulpmiddelen...',
    refresh: 'Herstellen skilljes',
    refreshing: 'Herkruisen skilljes',
    loading: 'Laden capaciteiten...',
    noSkillsTitle: 'Geen vaardigheden',
    noSkillsDesc: 'Probeer een bredere zoek of een andere categorie.',
    noToolsetsTitle: 'Geen toolsets gevonden',
    noToolsetsDesc: 'Probeer een bredere zoek of een andere categorie.',
    noDescription: 'Geen beschrijving.',
    configured: 'Ingezet',
    needsKeys: 'Toetsen nodig',
    visionModelHint: 'Zicht gebruikt je hulpmodelconfiguratie — het beeldmodel wordt daar gekozen, niet per provider.',
    visionModelLink: 'Kies het zichtmodel in Instellingen → Modellen',
    skillsLoadFailed: 'Vaardigheden zijn niet geladen',
    toolsetsRefreshFailed: 'Toolsets zijn niet herinnerd',
    skillEnabled: 'Vaardigheid aangemaakt',
    skillDisabled: 'Vaardigheid uitgeschakeld',
    toolsetEnabled: 'Toolsets aangemaakt',
    toolsetDisabled: 'Toolsets uitgeschakeld',
    sortMostUsed: 'Meest gebruikt',
    sortMostUsedDesc: '↓ Meest gebruikt',
    sortLeastUsedAsc: '↑ Minder gebruikt',
    enableAll: 'Alles activeren',
    disableAll: 'All uitschakelen',
    disableUnused: 'Uitschakelen wat niet gebruikt',
    bulkNoChange: 'Niet te veranderen.',
    provenance: {
      agent: 'Geleerd',
      bundled: 'Ingebouwd',
      hub: 'Knooppunt'
    },
    changesApplyNewSessions: 'Aanpassingen gelden voor nieuwe sessies.',
    skillUpdated: 'Vaardigheid is bijgewerkt',
    archive: 'Archief',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} gereidsjapspakkette ingesjakeld`,
    configureToolset: label => `${label} instèlle`,
    toggleToolset: label => `Gereidsjapspakket ${label} in- of oetsjakele`,
    appliesToNewSessions: name => `${name} geld veur nuuj sessies.`,
    failedToUpdate: name => `${name} biewirke is mislök`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} biegewirk veur nuuj sessies.`,
    usageCount: count => `${count}× gebroek`,
    emptyNoneFound: noun => `Gein ${noun} gevónje`,
    emptyNothingMatches: query => `Niks kump euverein mit “${query}”.`,
    emptyNoneAvailable: noun => `Nog gein ${noun} besjikbaar.`,
    tabPlugins: 'Plug-ins',
    searchPlugins: 'Plugins zoeken...',
    pluginsCount: n => `${n} insteekmodules`,
    pluginsEmptyTitle: 'Geen plugins gevonden',
    pluginsEmptyDesc:
      'Installeer een van de Git-repository hierboven — agent plugins blijven inactief tot ze ingeschakeld worden.',
    pluginsNoMatch: 'Geen plugin komt overeen met deze zoekopdracht',
    pluginsLoadFailed: 'Kon plugins niet laden',
    pluginsInstall: 'Installeer',
    pluginsInstallOk: name => `Plugin "${name}" geïnstalleerd`,
    pluginsInstallFailed: 'Installatie mislukt',
    pluginsInstallPlaceholder: 'owner/repo of https://github.com/owner/repo',
    pluginsRescan: 'Opnieuw scannen',
    pluginsRescanFailed: 'Opnieuw scannen mislukt',
    pluginsStatusDisabled: 'uitgeschakeld',
    pluginsStatusEnabled: 'ingeschakeld',
    pluginsSearchFailed: 'GitHub-zoekopdracht mislukt',
    pluginsDiscoverAction: query => `Zoek GitHub naar "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} bewaarplaatse gemerk mit openamer-plugin veur "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Niets op GitHub voor "${query}" — de zoekopdracht vindt alleen repositories met het openamer-plugin onderwerp, en niet-geauthenticeerde GitHub-zoekopdracht is beperkt. Installeer in plaats daarvan een exacte owner/repo hierboven.`,
    pluginsStatusInactive: 'inactief',
    pluginsToggleFailed: 'Kon de pluginstatus niet wijzigen'
  },
  webhooks: {
    fieldName: 'Naam',
    fieldNamePlaceholder: 'b.v. github-push',
    fieldDescription: 'Omschrieving',
    fieldDescriptionPlaceholder: 'Wat dit webhook doen (optioneel)',
    fieldEvents: 'Gebeurtenissen',
    fieldEventsPlaceholder: 'komma-gescheiden, leeg laten voor alle',
    fieldSkills: 'Vaardigheden',
    fieldSkillsPlaceholder: 'komma-gescheiden vaardigheidsnamen (optioneel)',
    fieldDeliver: 'Verzenden naar',
    fieldDeliverOnly: 'Alleen payload verzenden',
    fieldPromptPlaceholder: 'Instructies voor het agentschap wanneer dit webhook afgaat (optioneel)',
    nameRequired: 'Naam vereist',
    create: 'Aanmaken',
    creating: 'Aanmaken...',
    created: 'Gemaakt',
    copy: 'Kopieër',
    deliverOptions: {
      log: 'Logboek',
      github_comment: 'GitHub-opmerking',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    disabledBody:
      "Webhooks zeen eige gatewayplatform. Sjakel ze hie in om inkomende HTTP-evenemente te ontvangen; chatkanale zeen allein nodig wen 'n abonnement levert aan Telegram, Discord, Slack of 'n anger kanaal.",
    enable: 'Webhooks insjakele',
    enabling: 'Insjakele...',
    enableRow: 'Insjakele',
    disableRow: 'Oetsjakele',
    delete: 'Verwiedere',
    deleting: 'Verwiedere...',
    deleted: 'Webhook verwiederd',
    deleteTitle: 'Webhook verwiedere',
    deleteDescPrefix: 'Dit verwiedert permanent',
    deleteDescSuffix: '. Dit kan neet ongedaon gemaak waere.',
    newSubscription: 'Nuuj abonnement',
    restarting: 'Gateway herstart...',
    restartNeeded:
      'Webhooks zeen ingesjakeld, maar de gateway moot nog herstart waere veurdat de ontvanger online kan komme.',
    restartGateway: 'Gateway herstarte',
    restartingGateway: 'Herstarten...',
    enabledRestarting: 'Webhooks ingesjakeld; gateway herstart...',
    all: '(alle)',
    deliverOnly: 'allein leveren',
    createdTitle: 'Abonnement aangemaak',
    createdSecretHint: "Kopieer 't geheim jetzt — 't weurt maar eine kier getoond.",
    webhookUrl: 'Webhook-URL',
    secretOnce: 'Geheim (eine kier getoond)',
    done: 'Klaar',
    search: 'Zeuk webhooks...',
    loading: 'Webhooks laje...',
    loadFailed: 'Webhooks kóste neet laje',
    subscriptions: (count: number) => `Abonnementen (${count})`,
    hint: 'Abonnementswieziginge herlaaje automatisch zodra de ontvanger löp. Oetgesjakelde abonnementen weigere inkomende gebeurtenisse.',
    empty: 'Nog gein webhookabonnementen.',
    disabledTitle: 'Webhookontvanger oetgesjakeld',
    enabled: (name: string) => `Ingesjakeld: "${name}"`,
    disabled: (name: string) => `Oetgesjakeld: "${name}"`,
    deleteFailed: (name: string) => `Verwiejere mislök: "${name}"`,
    toggleFailed: (name: string) => `Biewirke mislök: "${name}"`,
    restartFailed: (detail: string) => `Toegangspoort herstarte mislök${detail}`,
    fieldPrompt: 'Vraog',
    createFailed: (detail: string) => `Aanmake mislök: ${detail}`
  },
  profiles: {
    close: 'Profielen sluiten',
    nameHint: 'Kleine letters, cijfers, koppen en underscores. Moet beginnen met een letter of cijfer.',
    title: 'Profielen',
    search: 'Profielen zoeken...',
    loading: 'Profielen laden...',
    newProfile: 'Nieuw profiel',
    allProfiles: 'Alle profielen',
    showAllProfiles: 'Alle profielen tonen',
    manageProfiles: 'Profielen beheren…',
    color: 'Kleur…',
    noProfiles: 'Geen profielen nog.',
    selectPrompt: 'Selecteer een profiel om zijn details te bekijken.',
    refresh: 'Profielen verversen',
    refreshing: 'Profielen verversen',
    default: 'standaard',
    env: 'omgeving',
    defaultBadge: 'Standaard',
    rename: 'Hernoeme',
    renameMenu: 'Hernoeme…',
    editSoul: 'SOUL.md bewirke…',
    copySetup: 'Setup kopiëre',
    copying: 'Kopiëren...',
    skillsLabel: 'Vaardighede',
    notSet: 'Neet ingesteld',
    soulDesc: 'De systeemprompt en personainstructies die in dit profiel ingebakken zitten.',
    renaming: 'Hernoeme...',
    created: 'Profiel aongemaak',
    renamed: 'Profiel hernoemp',
    deleted: 'Profiel verwieterd',
    setupCopied: 'Installatie-opdrach gekopieerd',
    soulSaved: 'SOUL.md opgeslage',
    failedLoad: 'Profiele laje misluk',
    failedDelete: 'Profiel verwiere misluk',
    failedCopy: 'Installatie-opdrach kopiëre misluk',
    failedLoadSoul: 'SOUL.md laje misluk',
    failedSaveSoul: 'SOUL.md opslaon misluk',
    failedCreate: 'Profiel aanmake misluk',
    failedRename: 'Profiel hernoeme misluk',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Wissel nao ${name}`,
    actionsFor: name => `Acties veur ${name}`,
    colorFor: name => `Kleur veur ${name}`,
    setColor: color => `Stel kleur ${color} in`,
    autoColor: 'Automatisch',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    modelLabel: 'Model',
    soulOptional: 'optioneel',
    soulPlaceholder: mode => `De systeemprompt / persona veur dit profiel.
Laot leeg um de ${mode} standaard te behawen.`,
    soulPlaceholderCloned: 'gekloond',
    soulPlaceholderEmpty: 'laeg',
    unsavedChanges: 'Neet opgeslage wieziginge',
    loadingSoul: 'SOUL.md waert gelaoje...',
    emptySoul: 'Laeg SOUL.md — begin de persoonlikheid te sjrieve...',
    saving: 'Opslaon...',
    saveSoul: 'SOUL.md opslaon',
    deleteTitle: 'Profiel verwiejere?',
    deleteDescPrefix: 'Dit verwiejert ',
    deleteDescMid: ' en verwiejert de biebeheurende ',
    deleteDescSuffix: ' map. Dit kan neet óngedaon waere.',
    deleting: 'Verwiejere...',
    createDesc: 'Profielen zeen ónafhankelike OpenAmer-ómgevinge: aparte instellinge, vaardighede en SOUL.md.',
    nameLabel: 'Naam',
    cloneFrom: 'Kloon van',
    cloneFromNone: 'Geen (leeg)',
    cloneFromDesc: "Kopieert config, vaardighede en SOUL.md van 't gekoze bronprofiel.",
    cloneFromDefault: 'Kloon van standaard',
    cloneFromDefaultDesc: 'Kopieer config, vaardighede en SOUL.md van dien standaardprofiel.',
    invalidName: hint => `Ongeldige naam. ${hint}`,
    nameRequired: 'Naam is verplicht.',
    creating: "Aan 't aanmaken...",
    createAction: 'Profiel aanmaken',
    renameTitle: 'Profiel herneume',
    renameDescPrefix: 'Herneume werkt de profielmap bie en eventuele wrapper-scripts in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nuje naam'
  },
  statusStack: {
    coding: {
      noBranch: 'Geen tak',
      detached: 'losgebroken',
      clean: 'Schoon',
      review: 'Beoordelen',
      close: 'Sluit',
      openChanges: 'Open Veranderinge',
      openFile: 'Open Bestand',
      stage: 'Stapel',
      unstage: 'Ont stapel',
      stageAll: 'Alle stapelen',
      viewAsTree: 'Weerkaats als boom',
      viewAsList: 'Weerkaats als lys',
      revert: 'Herstel',
      revertAll: 'Herstel alles',
      revertConfirm:
        'Verliesveranderinge aan hierdie bestand en herstel na die aangekondigde toestand? Dit kan nie ongedaan gemaak word.',
      revertAllConfirm:
        'Verlies alle veranderinge en herstel bestande na die aangekondigde toestand? Dit kan nie ongedaan gemaak word.',
      staged: 'Gestapeld',
      noChanges: 'Geen veranderinge',
      notRepo: "Niet 'n git-stasie",
      noDiff: 'Geen verskil om te wys',
      scopeUncommitted: 'Ongeteken',
      scopeBranch: 'Tak',
      scopeLastTurn: 'Laaste draai',
      commit: 'Aanmaak',
      commitAndPush: 'Aanmaak & Stuur',
      commitPlaceholder: 'Boodskap (⌘↵ om aan te maak)',
      generateCommitMessage: 'Kreatiewe boodskap genereer',
      stopGenerating: 'Stop met genereer',
      createPr: 'Nuwe PR skep',
      ghMissing: "Installeer die GitHub CLI (gh) en registreer om PR's te open",
      agentShip: 'Vra OpenAamer om PR te open',
      agentShipPrompt:
        'Huidige veranderinge beoordelen, konvensionele-boodskap aanmaak, tak stuur en opdatering oopmaak.',
      newBranch: 'Nuwe tak',
      worktrees: 'Werkplekke',
      title: 'Wèrkboom',
      openPr: 'PR äöpen',
      changed: count => `${count} verangerd`,
      ahead: count => `${count} veuroet`,
      behind: count => `${count} achter`,
      branchOffFrom: base => `Nuje branch vanaaf ${base}`,
      switchTo: branch => `Wissel nao ${branch}`,
      switchFailed: branch => `Kós neet nao ${branch} wissele`
    },
    agents: 'Agente',
    running: 'Löp',
    stop: 'Stóp',
    dismiss: 'Sloete',
    background: count => `${count} Achtergrond`,
    subagents: count => `${count} Onderagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Take ${done}/${total}`,
    exit: code => `oetgank ${code}`
  },
  updates: {
    stages: {
      idle: 'Klaar vir…',
      prepare: 'Klaar vir…',
      fetch: 'Aflyn…',
      pull: 'Byna daar…',
      pydeps: 'Klaar maak…',
      update: 'OpenAmer wuuert biejewèrk…',
      rebuild: 'De desktopapp wuuert opniej geboewd…',
      restart: 'OpenAmer wuuert herstart…',
      done: 'Update klaor',
      manual: 'Biejewèrk via dien terminal',
      guiSkew: 'Biejewèrk de desktopapp',
      error: 'Update gepauzeerd'
    },
    checking: 'Op zeuk nao updates…',
    checkFailedTitle: 'Kós neet controlere op updates',
    tryAgain: 'Probeer opniej',
    notAvailableTitle: 'Geen update besjikbaar',
    unsupportedMessage: 'Deze versie van OpenAmer kan zichzelf neet biejewèrke vanoet de app.',
    connectionRetry: 'Controleer dien verbinding en probeer opniej.',
    latestBody: 'Doe höbs de nuujste versie.',
    latestBodyBackend: 'De backend löp op de nuujste versie.',
    allSetTitle: 'Doe bös klaor',
    availableTitle: 'Nuje update besjikbaar',
    availableBody: 'Ein nuuj versie van OpenAmer is klaor om te installere.',
    availableTitleBackend: 'Backendupdate besjikbaar',
    availableBodyBackend: 'Ein nuujer versie van de verbónje OpenAmer-backend is klaor om te installere.',
    availableBodyNoChangelog:
      'Ein nuujer versie is klaor. Vrijgaafnotities zeen neet besjikbaar veur dit installatietype.',
    updateNow: 'Noe biejewèrke',
    maybeLater: 'Mesjiens later',
    manualTitle: 'Biejewèrk via dien terminal',
    manualBody:
      'Doe höbs OpenAmer via de opdrachtregel geïnstalleerd, dus updates loupe dao ouch. Plak dit in dien terminal:',
    manualPickedUp: "OpenAmer pak de nuuj versie op de volgende kier as je 'm starts.",
    guiSkewTitle: 'Biejewèrk de desktopapp',
    guiSkewBody:
      'De backend is biejewèrk, maar dit desktopapp-pakket is neet veranderd. Biejewèrk of herinstalleer de OpenAmer-desktopapp (dien AppImage / .deb / .rpm) om te matche.',
    copy: 'Kopieer',
    copied: 'Gekopieerd',
    done: 'Klaor',
    applyingBody:
      "De OpenAmer-updater nump 't euver in zien eige venster en äöpent OpenAmer automatisch opniej es 't klaor is. Maak OpenAmer neet zelf opniej tiedes de update.",
    applyingBodyBackend:
      "De remote backend veurt de update oet en geit herstarte. OpenAmer verbindt zich automatisch opniej es 't truuk is.",
    applyingClose: 'Dit venster sluut tiedes de update, daonao äöpent OpenAmer zichzelf opniej.',
    errorTitle: 'Update neet aafgemaak',
    errorBody: "Geen zörg — niks is verlore. De kins 't noe opniej probere.",
    notNow: 'Neet noe',
    applyStatus: {
      preparing: "Backend aan 't update…",
      pulling: 'Backend weurt geüpdatet…',
      restarting: 'Backend start opniej op om de update te laje…',
      notAvailable: 'Update neet besjikbaar veur dezen backend.',
      failed: 'Backend-update mislök.',
      noReturn: 'Backend is neet trök online gekome. De update is mesjiens neet aafgemaak — kiek op de backend-host.'
    },
    appErrors: {
      updateLocked:
        "Update aafgebraoke: 'n anger OpenAmer-venster of 'n terminal die openamer oetveurt, haj dees installatie aope. Sloet 't en probeer opniej.",
      updateFailed: "De update is neet aafgemaak. Geen zörg — niks is verlore. De kins 't noe opniej probere."
    },
    moreChanges: count => `+ ${count} méi verandering${count === 1 ? '' : 's'} inbegrepen.`
  },
  fileMenu: {
    deleteBody: 'Zal verplaatst naar de Wisselpapier — herstel mogelijk.',
    pathCopied: 'Pad gekopieerd',
    revealFinder: 'Onthullen in Bestelonderdeel',
    revealExplorer: 'Onthullen in File Explorer',
    revealFileManager: 'Map mit inhoud opene',
    revealInSidebar: 'Tuin in bestandsboom',
    copyPath: 'Pad kopiere',
    copyRelativePath: 'Relatief pad kopiere',
    rename: 'Hernoeme…',
    delete: 'Wisse',
    renameTitle: 'Hernoeme',
    renameLabel: 'Nuje naam',
    deleteTitle: name => `Elimina ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop is klaar',
    steps: {
      connectingGateway: 'Verbinding met levenslang desktop gateway',
      loadingSettings: 'OpenAmer instellingen laden',
      loadingSessions: 'Recente sessies laden',
      startingDesktopConnection: 'Desktopverbinding starten',
      startingOpenAmerDesktop: 'OpenAmer Desktop starten…'
    },
    errors: {
      backgroundExited: 'OpenAmer achtergrondproces is gestopt.',
      backgroundExitedDuringStartup: 'OpenAmer achtergrondproces is gestopt tijdens start.',
      backendStopped: 'Backend is gestopt.',
      desktopBootFailed: 'Desktop start foutgegaan.',
      gatewayConnectionLost: 'Verbinding met de gateway is verloren',
      gatewaySignInRequired: 'Gateway moet inloggen',
      ipcBridgeUnavailable: 'Desktop IPC-brug is niet beschikbaar.'
    },
    failure: {
      signInIncompleteTitle: 'Ingesignere onvollbracht',
      signInIncompleteMessage: 'Loginvener sloopt voordat authenticatie voltooid was.',
      signInFailed: 'Ingesignere op verafgekeerde gang',
      signInToRemoteGateway: 'Ingesignere op verafgekeerde gang',
      identityProvider: 'jouw identiteitsprovider',
      title: 'OpenAmer kon niet starten',
      description:
        'Achtergrond-gateway is niet aangetroffen. Probeer een herstelstap hieronder. Hieronder wordt niets geëindigd.',
      remoteTitle: 'Remote-gateway moet inloggen',
      remoteDescription:
        'Je remote-gateway sessie is afgesloten. Log in opnieuw om te verbinden. Hieronder wordt niets geëindigd.',
      retry: 'Herstellen',
      repairInstall: 'Reparatie installeren',
      useLocalGateway: 'Gebruik lokale gateway',
      gatewaySettings: 'Gateway instellingen',
      back: 'Achter',
      repairHint: 'Reparatie herstelt de installer en duurt enkele minuten op een nieuwe machine.',
      signOutAndSignIn: 'Afmaken & inloggen',
      remoteFailureHint:
        'Controleer de gateway URL en log in onder Gateway instellingen, of schakel op de lokale gateway.',
      hideRecentLogs: 'Verhullen recente logs',
      showRecentLogs: 'Toon recente logs',
      signedInTitle: 'Ingeloggen',
      signedInMessage: 'Ter herstel verbinden met de remote-gateway…',
      openLogs: 'Logs opene',
      remoteSignInHint: signInLabel =>
        `Disconnette la sessione del browser remoto salvata, quindi apre ${signInLabel}. Usa il gateway locale per passare al backend integrato.`,
      signInWithProvider: provider => `Accedi con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Avvio desktop fallito: ${message}`
  },
  common: {
    apply: 'Aanvullen',
    back: 'Terug',
    save: 'Opslaan',
    saving: 'Opmaak…',
    cancel: 'Aannemen',
    change: 'Veranderen',
    choose: 'Kies',
    clear: 'Opruimen',
    close: 'Sluiten',
    collapse: 'Inhouden',
    confirm: 'Bevestigen',
    connect: 'Verbinden',
    connecting: 'Verbinden…',
    continue: 'Doorgaan',
    copied: 'Gepakt',
    copy: 'Kopiëren',
    copyFailed: 'Kopie is gefaalde',
    delete: 'Wegbrengen',
    docs: 'Documenten',
    done: 'Voltooid',
    error: 'Fout',
    expand: 'Uitbreid',
    failed: 'Misslukt',
    formatJson: 'JSON formaten',
    free: 'Vrij',
    loading: 'Laden…',
    notSet: 'Niet ingesteld',
    refresh: 'Herladen',
    remove: 'Verwijderen',
    replace: 'Vervangen',
    retry: 'Herpruimen',
    run: 'Starten',
    send: 'Sturen',
    set: 'Stel',
    skip: 'Overgaan',
    update: 'Aktualiseren',
    on: 'Aan',
    off: 'Afsluiten',
    tryHint: term => `Prova “${term}”`
  },
  notifications: {
    region: 'Boodschappen',
    hide: 'Verhullen',
    show: 'Toon',
    clearAll: 'Alle wegschrijven',
    dismiss: 'Abandon',
    details: 'Inhoud',
    copyDetail: 'Kopieer detail',
    copyDetailFailed: 'Konnicht boodschap detail kopiëren',
    backendOutOfDateTitle: 'Backend is verouderd',
    backendOutOfDateMessage:
      'Je OpenAmer backend is ouder dan deze desktopversie en kan niet goed funnen. Update om ze te aligneren.',
    installMethodUnsupportedTitle: 'Niet ondersteunde installatiemethode',
    updateReadyTitle: 'Update klaar',
    seeWhatsNew: 'Wat is nieuws',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vereist ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs heeft de API‑key afgewezen (401).',
      gatewayAuthFailed: 'De Gateway‑authentificatie is mislukt — controleer je API_SERVER_KEY.',
      methodNotAllowed:
        'De desktop‑backend heeft die aanvraag afgewezen (405 Methode niet toegestaan). Probeer OpenAmer Desktop te herstarten.',
      microphonePermission: 'Microfoon‑toesteming is geweigerd.',
      openaiRejectedApiKey: 'OpenAI heeft de API‑key afgewezen.',
      openaiTtsNeedsKey: 'OpenAI TTS heeft VOICE_TOOLS_OPENAI_KEY of OPENAI_API_KEY nodig.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha rifiutato la chiave API (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'Spraaktranscriptie is nog niet beschikbaar.',
      tryRecordingAgain: 'Probeer opnieuw te opnemen.',
      unavailable: 'Spraak is niet beschikbaar.',
      configureSpeechToText: 'Stel de spraak‑to‑tekst instellingen in voor stemmodus.',
      couldNotStartSession: 'Het is niet mogelijk om een stem‑sessie te starten.',
      microphoneAccessDenied: 'Microfoon‑toegang is geweigerd.',
      microphoneConstraintsUnsupported: 'Microfoon‑beperkingen worden niet ondersteund door dit apparaat.',
      microphoneFailed: 'Microfoon is mislukt.',
      microphoneInUse: 'Microfoon is al bezet door een andere app.',
      microphonePermissionDenied: 'Microfoon‑toesteming is geweigerd.',
      microphoneStartFailed: 'Het is niet mogelijk om een microfoon‑opname te starten.',
      microphoneUnsupported: 'Dit runtime ondersteunt geen microfoon‑opname.',
      noMicrophone: 'Geen microfoon is gevonden.',
      noSpeechDetected: 'Geen spraak is geperceerd.',
      playbackFailed: 'Voice‑playback is mislukt.',
      recordingFailed: 'Microfoon‑opname is mislukt.',
      transcriptionFailed: 'Stem‑transcriptie is mislukt.'
    },
    native: {
      approvalTitle: 'Bewijs is nodig.',
      approveAction: 'Goedkeuren.',
      rejectAction: 'Weigeren.',
      inputTitle: 'Ingevoerd niet.',
      inputBody: 'OpenAmer wacht op je antwoord.',
      turnDoneTitle: 'OpenAmer is voltooid.',
      turnDoneBody: 'Het antwoord is klaar.',
      turnErrorTitle: 'De draai is mislukt.',
      backgroundDoneTitle: 'Achtergrondtaak is voltooid.',
      backgroundFailedTitle: 'Achtergrondtaak is mislukt.',
      creditsTitle: 'Dankbetuiginge'
    },
    updateOpenAmer: 'OpenAmer bieje werke',
    more: count => `${count} mieër ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nuuj verangering${count === 1 ? '' : 's'} besjikbaar.`
  },
  billingBlock: {
    titleOpenamer: 'Je account is uit OpenAmer credits.',
    fallbackMessage: 'Je account is uit credits. Voeg credits toe om verder te kunnen.',
    openBilling: 'Open facturatie.',
    addCredits: 'Voeg credits toe.',
    dismiss: 'Sluiten.',
    titleProvider: provider => `Crediti esauriti — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebar verbergen.',
    showSidebar: 'Sidebar tonen',
    search: 'Zoek',
    searchTitle: 'Zoek sessies, uitzichten en acties',
    swapSidebarSides: 'Zijden van de sidebar wisselen',
    swapSidebarSidesTitle: 'Sessies en bestanden‑browser zijden wisselen',
    hideRightSidebar: 'Rechter sidebar verbergen',
    showRightSidebar: 'Rechter sidebar tonen',
    muteHaptics: 'Haptiek dempen',
    unmuteHaptics: 'Haptiek activeren',
    openSettings: 'Open instellingen',
    openStarmap: 'Open geheugen grafiek',
    openKeybinds: 'Toetsenblok korte toetsen',
    layoutEditor: 'Layout‑editor',
    layoutEditorTitle: 'Layout‑editor — ⌘-click reset de layout',
    minimize: 'Minimaliseer',
    maximize: 'Maximaliseer',
    closeWindow: 'Sluiten'
  },
  starmap: {
    title: 'Gedächtnis graf',
    close: 'Sluit geheugen graf',
    refresh: 'Herfrissen',
    memory: 'Gedächtnis',
    filterAll: 'Alles',
    filterUsed: 'Gebruikt',
    filterLearned: 'Geleerd',
    viewGraph: 'Graf',
    loadFailed: 'Kunne niet laden geheugen graf',
    loading: 'Laden…',
    emptyTitle: 'Niet nog geleerd',
    emptyDesc: 'As OpenAmer bouwt vaardigheden en herinneringen voor je werk, verschijnn ze hier.',
    share: 'Map delen',
    shareHint:
      'Kopieer de code om deze map te delen, of plak een om te laden. Het bevat alleen de lay-out, niet je geheugen of vaardigheidstekst.',
    shareTitle: 'Map importeren / exporteren',
    sharePlaceholder: 'Paste een mapcode…',
    copy: 'Kopieer mapcode',
    copied: 'Gepakt!',
    importMap: 'Importeer een map',
    importBtn: 'Laden',
    importEmpty: 'Plak een mapcode om het te laden.',
    importedBadge: 'geimporte map',
    resetToMine: 'Terug naar mijn map',
    subtitle: (nodes, clusters) => `${nodes} vaardigheje in ${clusters} categorieë`,
    importSuccess: nodes => `Kaart mit ${nodes} ${nodes === 1 ? 'node' : 'nodes'} gelaoje.`
  },
  agents: {
    close: 'Sluit agents',
    title: 'Boom spawnen',
    subtitle: 'Actieve subagent-activiteit voor de huidige draai.',
    emptyTitle: 'Geen live subagents',
    emptyDesc: 'Wanneer een draai werk verdeelt, streamen kindagents hun vooruitgang hier.',
    running: 'Lopen',
    failed: 'Fout',
    done: 'Afgekeerd',
    files: 'Bestanden',
    ageNow: 'nu',
    streaming: 'Stroeme',
    moreFiles: count => `+${count} mieër bestenj`,
    delegation: index => `Delegering ${index}`,
    workers: count => `${count} wèrkers`,
    workersActive: count => `${count} actief`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} actief`,
    failedCount: count => `${count} mislök`,
    toolsCount: count => `${count} hulpmiddele`,
    filesCount: count => `${count} besjtande`,
    updatedAgo: age => `biegewèrk ${age}`,
    ageSeconds: seconds => `${seconds} s geleje`,
    ageMinutes: minutes => `${minutes} min geleje`,
    ageHours: hours => `${hours} oer geleje`,
    ageDays: days => `${days} daag geleje`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} sek`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Sluit commandocentrum',
    paletteTitle: 'Commando palet',
    back: 'Achter',
    searchPlaceholder: 'Zoek sessies, beelden, en acties',
    goTo: 'Ga naar',
    goToSession: 'Ga naar sessie',
    branches: 'Takken',
    commands: "Commando's",
    commandCenter: 'Commandocentrum',
    appearance: 'Uiterlijk',
    settings: 'Instellingen',
    changeTheme: 'Kleurmodus wisselen…',
    changeColorMode: 'Dieren',
    startInBranch: branch => `Nuuj gesprek in ${branch}`,
    pets: {
      title: 'Huusdiere',
      placeholder: 'Huusdiere zeuke…',
      loading: 'Huusdierengaleriej laje…',
      error: 'De huusdierengaleriej kós neet bereik waere.',
      staleBackend: "Herstart OpenAmer óm huusdiere te gebroeke — 't achtergróndsysteem is te aajd veur dees functie.",
      empty: 'Gein passende huusdiere.',
      turnOff: 'Oetzètte',
      turnOn: 'Aanzètte',
      installed: 'Geïnstalleerd',
      generatedTag: 'Gegenereerd',
      adoptFailed: 'Kós det hoesdeer neet adoptere.',
      toggleFailed: 'Kós det hoesdeer neet in- of oetsjakele.',
      noneAvailable: 'Gein hoesdiere besjikbaar — kees hie-ónger ein om te installere.'
    },
    generatePet: {
      title: 'Genereer ein hoesdeer',
      placeholder: 'Besjrief ein hoesdeer om te generere…',
      promptHint: 'Typ ein besjrieving en drök op de inveurtoets om veer variante te make.',
      readyHint: 'Drök op de inveurtoets om veer variante van dien besjrieving te make.',
      generate: 'Generere',
      generating: 'Bezig mit generere…',
      retry: 'Opnuuj perbere',
      hatch: "Laot oet 't ei kómme",
      spawning: "Aan 't versjiene…",
      hatching: "Dien hoesdiertje kump oet 't ei…",
      hatchingSub: "Aan 't laeve bringe…",
      hatched: "'t Is oet 't ei!",
      hatchRow: (_state, done, total) => `Beeld ${done} van ${total} aan 't sjètse…`,
      hatchComposing: "Aan 't in mekaar zette…",
      hatchSaving: 'Biekans klaor…',
      namePlaceholder: "Gaef dien hoesdiertje 'ne naam",
      staleBackend: 'Wèrk OpenAmer bie veur hoesdiertjes aan te make.',
      backgroundHint: "Doe kins dit sjloete — OpenAmer geuf dich besjeid es 't klaor is.",
      slowProviderHint: "Dit kin 'n paar minute dore",
      remix: 'Herwerke',
      remixConfirmTitle: 'Dit oetzèèn herwerke?',
      remixConfirmBody: "Dit maak 'ne nuuje reeks ontwerpe mit dit es oetgankspunt. Dit kin e paar minute dore.",
      genericError: "Aanmake mislök — probeer opnuuj of kies 'n suggestie.",
      referenceImageTooLarge: 'De referentieaafbeelding is te groet. Gebroek ein kleiner es 16 MB.',
      referenceImageInvalid: "De referentieaafbeelding kós neet geleze waere. Probeer 'n PNG, JPG, WebP of GIF.",
      adopt: 'Euverneme',
      startOver: 'Opnuuj beginne'
    },
    installTheme: {
      title: 'Thema installere…',
      pageTitle: 'Thema installere',
      placeholder: 'Zeuk op de VS Code-markplaats...',
      loading: 'De markplaats doorzeuke...',
      error: 'Kós de marktplaats neet bereike.',
      empty: "Gein passende thema's.",
      install: 'Installere',
      installing: 'Bezig mit installere...',
      installed: 'Geïnstalleerd',
      installs: count => `${count} installaties`
    },
    settingsFields: 'Insjtèllingsvelde',
    mcpServers: 'MCP-servers',
    archivedChats: 'Gearchiveerde gesjprèkke',
    sections: {
      maintenance: 'Óngerhaud',
      sessions: 'Sessies',
      system: 'Systeem',
      usage: 'Gebroek'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiek, reservekopieë, beheerder en geheugengegaeves',
      sessions: 'Zeuk en beheer sessies',
      system: 'Status, logboeke en systeemacties',
      usage: 'Token-, koste- en vaardigheidsactiviteit door de tied'
    },
    nav: {
      newChat: {
        title: 'Nuuj sessie',
        detail: "Begin 'n nuuj sessie"
      },
      settings: {
        title: 'Instèllinge',
        detail: 'Stèl OpenAmer veur de desktop in'
      },
      skills: {
        title: 'Meugelikhede',
        detail: 'Vaardighede, hölpmiddele en MCP-servers'
      },
      messaging: {
        title: 'Berichte',
        detail: 'Telegram, Slack, Discord en meer instellen'
      },
      artifacts: {
        title: 'Artefacte',
        detail: 'Doorzoek gegenereerde uitvoer'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Sessies paneel',
        detail: 'Zoek, pin en beheer sessies'
      },
      system: {
        title: 'Systeem paneel',
        detail: 'Gateway status, logs, herstart/aanpassen'
      },
      usage: {
        title: 'Gebruik paneel',
        detail: 'Token, kosten en vaardigheid activiteit'
      }
    },
    providerNavigate: 'Navigeren',
    providerSessions: 'Sessies',
    refresh: 'Vernieuwen',
    refreshing: 'Vernieuwen...',
    noResults: 'Geen overeenkomende resultaten gevonden.',
    pinSession: 'Sessies vastzetten',
    unpinSession: 'Sessies losmaken',
    exportSession: 'Sessies exporteren',
    deleteSession: 'Sessies verwijderen',
    noSessions: 'Nog geen sessies.',
    gatewayRunning: 'Messaging gateway draait',
    gatewayStopped: 'Messaging gateway gestopt',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Actieve sessies ${count}`,
    restartGateway: 'Gateway herstarten',
    gatewayRestartFailed: 'Gateway herstarten mislukt.',
    updateOpenAmer: 'OpenAmer bijwerken',
    actionRunning: 'löp',
    actionDone: 'klaor',
    actionFailed: 'mislök',
    actionStartedWaiting: 'Actie gestart, wachte op status...',
    loadingStatus: 'Status laeje...',
    recentLogs: 'Recente logs',
    noLogs: 'Nog gein logs gelaeje.',
    days: count => `${count}d`,
    statSessions: 'Sessies',
    statApiCalls: 'API-aanroppe',
    statTokens: 'Tokens in/oet',
    statCost: 'Sjatkoste',
    actualCost: cost => `Wèrkelik ${cost}`,
    loadingUsage: 'Gebroek laje...',
    noUsage: period => `Geen gebroek in de lèste ${period} daag.`,
    retry: 'Opnuuj perbere',
    dailyTokens: 'Daaglikse tokens',
    input: 'invoer',
    output: 'oetvoer',
    noDailyActivity: 'Geen daaglikse aktiviteit.',
    topModels: 'Topmodelle',
    noModelUsage: 'Nog gein modelgebruuk.',
    topSkills: 'Topvaardighede',
    noSkillActivity: 'Nog gein vaardigheidsactiviteit.',
    actions: count => `${count} acties`,
    logFile: 'Logbestand',
    logLevel: 'Nivo',
    logSearchPlaceholder: 'Filter logregels...',
    maintenance: {
      runOps: 'Diagnostiek',
      doctor: 'Doctor oetvoere',
      doctorDesc: 'Gezondheidscheck van installatie, config en providers',
      securityAudit: 'Veiligheidsaudit',
      securityAuditDesc: 'Scan config en vaardighede veur riskante instellinge',
      backup: 'Backup maak',
      backupDesc: 'Zip config, herinneringe, vaardigheden, en sessies',
      debugShare: 'Debug deel',
      debugShareDesc: 'Upload een geredigeerd rapport + logs, kieke deelbare links (autodelete in 6h)',
      debugShareRunning: 'Debug rapport uploaden...',
      debugShareLinks: 'Deel links',
      debugShareFailed: 'Debug deel mislukt',
      copyLink: 'Link kopiëren',
      linkCopied: 'Link gekopieerd',
      curator: 'Vaardigheids curator',
      curatorDesc: 'Achtergrond review die verouderde agent-gedaapte vaardigheden archief',
      curatorPaused: 'Pauzeerd',
      curatorActive: 'Actief',
      curatorDisabled: 'Oetgesjakeld',
      curatorLastRun: when => `Laatste run ${when}`,
      curatorNeverRan: 'Noe gien',
      pause: 'Pauze',
      resume: 'Hervat',
      runNow: 'Run nou',
      memoryData: 'Geheugen gegevens',
      memoryDataDesc: 'Ingebouwde geheugendata in elke sessie injecteerd',
      memoryProvider: name => `Actieve provider: ${name}`,
      builtinMemory: 'Ingebouwd',
      memoryFile: 'Agent geheug (MEMORY.md)',
      userFile: 'Gebruiker profiel (USER.md)',
      bytes: size => size,
      empty: 'leeg',
      resetMemory: 'Geheugen reset',
      resetUser: 'Profiel reset',
      resetAll: 'Beide reset',
      resetConfirm: target => `Verwijder ${target}? Dit kan nie ongedaan gemaak worden.`,
      resetDone: files => `Verwijderd ${files}.`,
      resetFailed: 'Geheugen reset mislukt',
      actionStarted: name => `${name} gestart — logbook volge...`,
      actionFailed: name => `${name} kós neet starte`,
      running: 'Bezig...',
      viewLog: 'Actie log'
    }
  },
  artifacts: {
    failedLoad: 'Artefacte kóste neet laje',
    openFailed: 'Aope misluk',
    itemsImage: 'aafbeeldinge',
    itemsLink: 'verwiezinge',
    itemsFile: 'bestande',
    zero: '0',
    colTitleLink: 'Verwiezingstitel',
    colTitleFile: 'Naam',
    colTitleDefault: 'Titel / naam',
    colLocationLink: 'URL',
    colLocationFile: 'Pad',
    colLocationDefault: 'Locatie',
    colSession: 'Sessie',
    kindImage: 'aafbeelding',
    kindFile: 'bestand',
    kindLink: 'verwiezing',
    copyUrl: 'Kopieer URL',
    copyPath: 'Kopieer pad',
    search: 'Zeuk artefacte...',
    refresh: 'Ververs artefacte',
    refreshing: "Artefacte aan 't verversen",
    indexing: 'Recente sessie-artefacte indexere',
    tabAll: 'Alle',
    tabImages: 'Aafbeeldinge',
    tabFiles: 'Bestande',
    tabLinks: 'Verwiezinge',
    noArtifactsTitle: 'Geen artefacte gevonde',
    noArtifactsDesc: 'Gegenereerde aafbeeldinge en bestandsuitvoer versjiene hie zodra sessies ze make.',
    itemsGeneric: 'artikele',
    chat: 'Klets',
    rangeOf: (start, end, total) => `${start}-${end} van ${total}`,
    goToPage: (itemLabel, page) => `Gank nao ${itemLabel} pagina ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Nuuj sessie',
      skills: 'Meugelikhede',
      messaging: 'Berichte',
      artifacts: 'Artefacte'
    },
    searchAria: 'Zeuk sessies',
    searchPlaceholder: 'Zeuk sessies…',
    clearSearch: 'Wös zeuke',
    results: 'Resultate',
    pinned: 'Vastgepind',
    sessions: 'Sessies',
    cronJobs: 'Cronjobs',
    groupAriaGrouped: 'Toon sessies as ein lies',
    groupAriaUngrouped: 'Groepeer sessies per werkruumte',
    showProjects: 'Toon projekte',
    showSessions: 'Toon sessies',
    groupTitleGrouped: 'Ontgroepeer sessies',
    groupTitleUngrouped: 'Groepeer per werkruumte',
    allPinned: "Alles hie is vastgepind. Maak 'n chat los om 'm bie recente te tuine.",
    shiftClickHint: "Shift-klik 'n chat om te pinnen",
    noWorkspace: 'Gein werkruumte',
    noProject: 'Geen project',
    projectEmpty: 'Nog geen sessies',
    noSessions: 'Nog geen sessies',
    projects: {
      sectionLabel: 'Projekte',
      newButton: 'Nuuj project',
      createTitle: 'Nuuj project',
      createDesc: "Geej 'n werkruumde 'ne naam en veug ein of mieër mappe toe.",
      renameTitle: 'Hernuim project',
      addFolderTitle: 'Voeg map toe',
      namePlaceholder: 'b.v. Skunkworks',
      foldersLabel: 'Mappe',
      ideaLabel: 'Idee',
      ideaPlaceholder: 'Waat geit dit project euver? (opgeslage in IDEA.md)',
      ideaGenerate: 'Genereer idee',
      ideaGenerating: 'Generere…',
      ideaShuffle: 'Wissel sjablone',
      noFolders: 'Nog geen mappe toegevoegd.',
      addFolder: 'Voeg map toe',
      primaryBadge: 'primair',
      removeFolder: 'Verwijder',
      create: 'Maak',
      menu: 'Projectacties',
      menuRename: 'Hernuim',
      menuAppearance: 'Versjijning',
      noColor: 'Geen kleur',
      menuAddFolder: 'Voog map toe',
      menuSetActive: 'Maak aktief',
      menuDelete: 'Verwieder',
      reveal: 'Toon in map',
      copyPath: 'Kopieer pad',
      removeFromSidebar: 'Verberg van ziejbalk',
      createFailed: 'Kon project neet aanmake',
      staleBackend:
        'Werk de OpenAmer-backend bie om projecte aan te make — diene backend is ajer dan deze desktop-app (Instellinge → Updates → Backend).',
      deleteConfirm:
        "Dit verwiedert 't opgeslage project oet OpenAmer. Bestande, git-repo's en worktrees blieve onaangeraak.",
      startWork: 'Nuuje worktree',
      newWorktreeTitle: 'Nuuje worktree',
      newWorktreeDesc: "Gief de branch veur deze worktree 'n naam.",
      branchPlaceholder: 'b.v. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Zeuk branches…',
      baseBranchNone: 'Gein branches gevónje',
      startWorkFailed: 'Kós gein worktree aanmake',
      convertBranch: "Zet 'ne branch um…",
      convertBranchTitle: "Zet 'ne branch um",
      convertBranchDesc: "Maak oetgecheckde branches aop, of maak 'ne worktree veur 'ne vrije branch.",
      convertBranchPlaceholder: 'Zeuk branches…',
      convertBranchInstead: "Zet 'ne bestaonde branch um",
      branchOpenExisting: 'aop',
      branchSwitchHome: 'wissel nao home',
      branchCreateWorktree: 'nuuj worktree',
      branchesLoading: 'Laden van takken…',
      noBranches: 'Geen takken gevonden',
      removeWorktree: 'Werkboom verwijderen',
      removeWorktreeFailed: 'Kon werkboom niet verwijderen (onbevestigde wijzigingen?)',
      removeWorktreeConfirm:
        'Verwijder het uit git (verwijdert de werkboommap; de tak blijft), of verberg gewoon de lane in de zijbalk en laat de werkboom op schijf staan.',
      removeWorktreeDirty:
        'Deze werkboom heeft onbevestigde wijzigingen. Forceer verwijderen (verwijdert die wijzigingen), of verberg gewoon de lane en laat het op schijf staan.',
      forceRemove: 'Forceer verwijderen',
      enter: label => `Aopene ${label}`,
      reorder: label => `Herordenen ${label}`,
      toggle: label => `Schakel ${label} sessies`,
      back: 'Alle projecten'
    },
    noMatch: query => `Gein sessies kómme euverein mit “${query}”.`,
    newSessionIn: label => `Nieuwe sessie in ${label}`,
    showMoreIn: (count, label) => `Toon ${count} meer in ${label}`,
    loading: 'Laden…',
    loadMore: 'Meer laden',
    loadCount: step => `Laad ${step} meer`,
    row: {
      pin: 'Pinnen',
      unpin: 'Ontpinnen',
      copyId: 'ID kopiëren',
      export: 'Exporteer',
      branchFrom: 'Takken',
      rename: 'Hernoemen',
      archive: 'Archiveren',
      newWindow: 'Nieuw venster',
      hideTabBar: 'Tabbalk verbergen',
      openInNewTab: 'Openen in nieuw tabblad',
      openInSplit: 'Openen in splitscherm',
      copyIdFailed: 'Kon sessie-ID niet kopiëren',
      actionsFor: title => `Acties voor ${title}`,
      sessionActions: 'Sessies acties',
      sessionRunning: 'Sessie draait',
      needsInput: 'Heeft jouw input nodig',
      waitingForAnswer: 'Wachten op jouw antwoord',
      finishedUnread: 'Afgerond — ongelezen',
      backgroundRunning: 'Achtergrondtaak draait',
      handoffOrigin: platform => `Overgedragen van ${platform}`,
      ownedByProfile: profile => `Profiel: ${profile}`,
      renamed: 'Hernoemd',
      renameFailed: 'Hernoemen mislukt',
      renameTitle: 'Sessie hernoemen',
      renameDesc: 'Geef deze chat een gedenkwaardige titel. Laat leeg om te wissen.',
      untitledPlaceholder: 'Naamloze sessie',
      untitledChat: id => `Klets ${id}`,
      ageNow: 'nu',
      ageDay: 'daag',
      ageHour: 'o',
      ageMin: 'maond'
    },
    dateDivider: {
      today: 'Eerder vandaag',
      yesterday: 'Gisteren',
      thisWeek: 'Eerder deze week',
      lastWeek: 'Vorige week',
      thisMonth: 'Eerder deze maand'
    }
  },
  composer: {
    commonCommands: 'Gewoen opdrachte',
    hotkeys: 'Sneltoetse',
    helpFooter: "opent 't volledige paneel · backspace sluit",
    commandDescs: {
      '/help': 'Volledige lies opdrachte + sneltoetse',
      '/clear': "Start 'n nuuj sessie",
      '/resume': "Ga verder mit 'n vreuger sessie",
      '/details': "Beheer 't detailniveau van 't transcript",
      '/copy': "Kopieer selectie of 't leste berich van de assistent",
      '/quit': 'Verlaat openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Verwies nao bestande, mappe, urls, git',
      'composer.slash': 'Slash-opdrachtpalet',
      'composer.help': 'Dees snelle hulp (delete om te sluiten)',
      'composer.sendNewline': 'verstuur · Shift+Enter veur nuuj regel',
      'composer.sendQueued': 'Verstuur volgende wachtende beurt',
      'keybinds.openPanel': 'Alle sneltoetse',
      'composer.cancel': 'Sluit popover · annuleer run',
      'composer.history': 'Wissel popover / historie'
    },
    attachUrlTitle: "Voeg 'n URL toe",
    attachUrlDesc: 'OpenAmer haolt de pagina op en voegt die as context toe veur dezen beurt.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Voeg de volledige URL in, bv.',
    attach: 'Voeg toe',
    attachmentOnly: "Beurt mit allein 'n bijlage",
    emptyTurn: 'Lege beurt',
    editingInComposer: 'Bewerke in composer',
    editingQueuedInComposer: 'Wachtende beurt bewirke in composer',
    queueEdit: 'Bewerk',
    queueSendNext: 'Volgende',
    queueSend: 'Verstuur',
    queueDelete: 'Verwijder',
    queueResume: 'Ga verder',
    queueResumeTip: "Gepauzeerd door Stop — ga verder mit 't versture van de wachtende beurte",
    queueStuckTitle: 'Wachtend berich neet verstuurd',
    queueStuckBody:
      "Ene wachtende beurt bleef mislukke bie 't versture. Die is nog in de wachtrij — probeer 'm opnui te versture.",
    previewUnavailable: 'Voorbeeld neet beschikbaar',
    dictating: 'Dicteert',
    preparingAudio: 'Audio weurt veurbereid',
    speakingResponse: 'Antwoord weurt oetgesproke',
    readingAloud: "Hardop aan 't leze",
    themeSuggestions: "Suggesties veur desktopthema's",
    message: 'Berich',
    wakingProfile: profile => `Wakker maken ${profile}…`,
    placeholderStarting: 'OpenAmer starten...',
    placeholderReconnecting: 'Opnieuw verbinden met OpenAmer…',
    placeholderFollowUp: 'Verstuur vervolg',
    newSessionPlaceholders: [
      'Wat bouwen we?',
      'Geef OpenAmer een taak',
      'Wat is er op je gedachten?',
      'Beschrijf wat je nodig hebt',
      'Wat moeten we aanpakken?',
      'Vraag alles',
      'Begin met een doel'
    ],
    followUpPlaceholders: [
      'Verstuur een vervolg',
      'Veug mie context toe',
      'Verfien de aanvraog',
      "Wat is 't volgende?",
      "Laot 't doorgoon",
      "Duw 't wiejer",
      'Pas aan of gaon door'
    ],
    startVoice: 'Start spraokgesprek',
    queueMessage: 'Zèt berich in wachrie',
    steer: 'Stuur de loepende run',
    stop: 'Stóp',
    send: 'Sjtuur',
    speaking: "Aan 't praote",
    transcribing: "Aan 't transcribere",
    thinking: "Aan 't dinke",
    muted: 'Gedemp',
    listening: "Aan 't loestere",
    muteMic: 'Microfoon dempe',
    unmuteMic: 'Microfoon weer aanzette',
    stopListening: 'Stop mit loestere en sjik',
    stopShort: 'Stóp',
    endConversation: 'Beëindig stemgesprek',
    endShort: 'Beëindig',
    stopDictation: 'Stop dictaat',
    transcribingDictation: 'Dictaat weurt getranscribeerd',
    voiceDictation: 'Spraakdictaat',
    speakReplies: 'Antwoorde luid veurleze',
    stopSpeakingReplies: 'Stop mit antwoorde luid veurleze',
    lookupLoading: 'Opzeuke…',
    lookupNoMatches: 'Gein resultate.',
    lookupTry: 'Probeer',
    lookupOr: 'of',
    queued: count => `${count} In de wacht`,
    queuedPaused: count => `${count} In de wacht — gepauzeerd`,
    attachments: count => `${count} biejlaag${count === 1 ? '' : 's'}`,
    previewLabel: label => `Veurbeeld ${label}`,
    couldNotPreview: label => `Gein veurbeeld van ${label} meugelik`,
    removeAttachment: label => `Verwijder ${label}`,
    noMatchingThemes: "Gein passende thema's.",
    themeTryPre: 'Probeer ',
    themeTryPost: '.',
    attachLabel: 'Bieveuge',
    files: 'Bestande…',
    folder: 'Map…',
    images: 'Aafbeeldinge…',
    pasteImage: 'Plak aafbeelding',
    url: 'URL…',
    promptSnippets: 'Promptfragmente…',
    tipPre: 'Tip: typ ',
    tipPost: ' om bestande inline te verwieze.',
    snippetsTitle: 'Promptfragmenten',
    snippetsDesc: "Kees 'ne startprompt veur in 't invoerveld te zette.",
    dropFiles: 'Sleep bestande hie om bie te voege',
    dropSession: 'Sleep hie om dees chat te koppele',
    snippets: {
      codeReview: {
        label: 'Codereview',
        description: 'Controleer de aktuele wieziging op regressies, vergete randgevalle en ontbrekende tests.',
        text: 'Beoordeel dit op bugs, regressies en ontbrekende tests.'
      },
      implementationPlan: {
        label: 'Implementatieplan',
        description: "Schets 'n aanpak veur ge code aanraaks, zoe dat de diff gericht blif.",
        text: "Maak 'n beknopte implementatieplan veurdat ge code wiezig."
      },
      explainThis: {
        label: 'Leg dit oet',
        description: 'Lig stapsgewies oet wie de gekaoze code wirk en link nao de wichtigste bestande.',
        text: 'Lig oet wie dit wirk en wies mich nao de wichtigste bestande.'
      }
    },
    promptLab: {
      title: 'Promptlab',
      description: 'Zeuk, blader op thema, of bewaar dien eige prompts.',
      searchPlaceholder: 'Vind prompts',
      saved: 'Bewaarde prompts',
      savedEmpty: 'Nog gein bewaarde prompts',
      topicsTitle: "Thema's",
      showLess: 'Minder tuine',
      showMore: 'Mier tuine',
      filterAll: 'Alles',
      filterCore: 'OpenAmer',
      filterOwn: 'Mien',
      empty: 'Gein prompt kump euverein',
      emptyHint: "Kees 'n anger thema of wis de zeuk.",
      newPrompt: 'Nuje prompt',
      newPromptTitle: 'Titel',
      newPromptBody: 'Prompttekst mit [plaatsvervangers]',
      savePrompt: 'Prompt beware',
      cancelPrompt: 'Annuleer',
      bookmark: 'Prompt bookmarke',
      unsavePrompt: 'Bookmark eweghaole',
      removePrompt: 'Prompt verwiedere',
      suggestedByCore: 'Veurgesteld door OpenAmer',
      createdByYou: 'Gemaak door dich',
      insertHint: "op 'n prompt veugt 't in 't invoervak in",
      topics: {
        analyze: 'Analyseer',
        ask: 'Vraog',
        assist: 'Help',
        followUp: 'Opvolging',
        code: 'Code',
        create: 'Maak',
        edit: 'Bewerk',
        learn: 'Leer',
        optimize: 'Optimaliseer',
        personalize: 'Personaliseer',
        prepare: 'Bereid veur',
        troubleshoot: 'Probleme oplosse'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vergeliek AI-ondersteunde analyse mit handmatige analyse veur [purpose]: sterktes, blinde vlekke, en welke methode wint in welk geval.',
          title: 'Vergeliek AI mit handmatige analyse'
        },
        'compare-options': {
          body: "Maak 'n lies van de veur- en nadelen van [Option A] en [Option B] veur [project] tegen dezelfde criteria, en beveel dan één aan mit de reden.",
          title: 'Weeg opties A en B'
        },
        'compare-history': {
          body: "Vergeliek hoe [projects or approaches] presteerde euver [time range] en haol de lessen d'r oet die nog gelden.",
          title: 'Vergeliek eerdere prestaties'
        },
        'summarize-differences': {
          body: "Vat de wichtigste versjille tösse [tool 1] en [tool 2] veur [use case] same in 'n tabel: vermogen, kosten, inspanning, risico.",
          title: 'Vat toolversjille same'
        },
        'root-cause': {
          body: "Analyseer [symptom] en sjei de grondoarzaak van 't neve-effect. Nuem bij elke hypothese de controle die 't zou weerleggen.",
          title: 'Sjei oorzaak van symptoom'
        },
        'measure-claim': {
          body: "Mien bewering is [claim]. Definieer de exacte meting die 't zou bewijzen of weerleggen, voer die dan oet en rapporteer 't getal.",
          title: "Zet 'n bewering om in 'n meting"
        },
        'clarify-scope': {
          body: "Veurdat je [task] implementeert, stel mich de vijf vraoge waarvan de antwoorde 't ontwerp 't meist zouwe verandere.",
          title: "Verhelder veur 't bouwen"
        },
        'challenge-assumptions': {
          body: 'Lies alle aannames op die dit plan maakt over [area]. Marke welke geverifieerd zijn en welke gissingen zijn.',
          title: 'Verborgen aannames aan het licht brengen'
        },
        'whats-missing': {
          body: 'Wat ontbreekt hier om [goal] afgerond te noemen? Noem de gaten in bewijs, tests, documentatie en foutafhandeling apart.',
          title: 'Wat ontbreekt er nog'
        },
        'decision-record': {
          body: 'Schrijf een kort besluitverslag voor [decision]: context, overwogen opties, keuze, gevolgen en wat het zou terugdraaien.',
          title: 'Een besluitverslag schrijven'
        },
        'second-opinion': {
          body: 'Treed op als kritische beoordelaar van [plan or code]. Waar zou je inzetten dat het het eerst breekt, en wat is het goedkoopste vangnet daartegen?',
          title: 'Een tweede mening vragen'
        },
        'plan-my-day': {
          body: 'Sorteer het openstaande werk in dit project op impact en kies de drie dingen die ik vandaag moet doen, met de reden voor elk.',
          title: 'Mijn dag plannen'
        },
        'summarize-thread': {
          body: 'Vat dit gesprek samen: genomen beslissingen, open vragen en wat er nu gebeurt. Houd het onder 150 woorden.',
          title: 'Deze draad samenvatten'
        },
        'draft-reply': {
          body: 'Stel een reactie op [message] op in mijn toon: kort, feitelijk, zonder opvulling. Noem het ene ding dat ik nog van ze nodig heb.',
          title: 'Een reactie opstellen'
        },
        checklist: {
          body: 'Zet [goal] om in een geordende checklist met per item een verificatiestap, zodat niets als afgerond kan worden gemarkeerd zonder bewijs.',
          title: 'Dit omzetten in een checklist'
        },
        'meeting-notes': {
          body: 'Zet deze notities om in actiepunten met eigenaar en volgende stap, en benoem dan wat er nog onbeslist is.',
          title: 'Notities naar acties'
        },
        'resume-work': {
          body: 'Lees de huidige stand van dit project en vertel me precies waar we gestopt zijn, wat geverifieerd is en de volgende stap.',
          title: 'Hervatten waar we gestopt waren'
        },
        'find-open-todos': {
          body: 'Doorzoek dit project op TODO, FIXME en halfafgewerkte codepaden en rangschik ze op risico als je ze laat liggen.',
          title: 'Openstaande punten vinden'
        },
        'recap-session': {
          body: 'Vat de vorige sessie over [topic] samen: wat er op schijf is veranderd, wat alleen beweerd is en wat nog bewijs nodig heeft.',
          title: 'De vorige sessie samenvatten'
        },
        'catch-up-changes': {
          body: 'Toon me wat er in deze repo is veranderd sinds [date or commit] en scheid gedragswijzigingen van refactoring en opmaak.',
          title: 'Fik op de veranderingen'
        },
        'restore-context': {
          body: 'Rebuild my context for [task] van de repo en de aantekeningen: wat het doet, hoe het getest wordt, en waar het meestal stuk gaat.',
          title: 'Herstel mien context'
        },
        'code-review': {
          body: 'Review de huidige verandering op regressies, gemiste randvoorwaarden en ontbrekende tests. Rapporteer de bevindingen naar ernst, met bestand en regel.',
          title: 'Codebeoordeling'
        },
        'implementation-plan': {
          body: "Schrijf een korte implementatieplanning voordat je code aanraakt: bestanden, volgorde van veranderingen, risico's, en hoe elke stap getest wordt.",
          title: 'Implementatieplanning'
        },
        'explain-this': {
          body: 'Leg uit hoe dit werkt en wijst mij naar de sleutelbestanden: ingang, datastroom, en de niet-obvious onderdeel.',
          title: 'Leg dit code'
        },
        'write-tests': {
          body: 'Schrijf de tests die deze verandering mist, inclusief één die faalt voordat de fix is. Draai ze en toon de output.',
          title: 'Schrijf de ontbrekende tests'
        },
        'find-bug': {
          body: 'Zoek waarom [symptom] gebeurt. Maak één hypothese tegelijk, bewijs of dood het met een meting, en pas pas daarna de code aan.',
          title: 'Zoek de bug'
        },
        'tighten-diff': {
          body: 'Verminder deze verandering tot de kleinste diff die het probleem oplost. Vermeld wat je zou achterlaten en waarom.',
          title: 'Houd de diff klein'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] eind-to-end: datamodel, ingang, tests en docs. Noem elke bestand die je maakt.',
          title: 'Scaffold een feature'
        },
        'write-readme': {
          body: 'Schrijf een README voor dit project: wat het doet, hoe je het draait, hoe je controleert dat het werkt, en de bekende limieten.',
          title: 'Schrijf de README'
        },
        'api-endpoint': {
          body: 'Voeg een endpoint toe voor [resource]: route, validatie, foutgevallen en een test per geval. Volg de bestaande patronen.',
          title: 'Voeg een endpoint toe'
        },
        'ui-component': {
          body: 'Bouw [component] met de bestaande primitives: staten voor laden, leeg, fout en vol, plus toetsenbordtoegang.',
          title: 'Bouw een UI-component'
        },
        'sample-data': {
          body: 'Genereer realistische steekproefdata voor [entity]: 20 rijen die de randvoorwaarden blootstaan die de UI moet overleven.',
          title: 'Genereer steekproefdata'
        },
        'rename-across': {
          body: "Hernoem [old name] in [new name] overal wát 't gebruukt wordt, inclusief tests, documentatie en configuratie. Toon de lijst vöór 't bewerken.",
          title: 'Hernoem door de gans codebase'
        },
        'extract-function': {
          body: "Trek [block] uit in een functie met een naam, inclusief een test. Houdt 't gedrag gelijk en sjpreek uit woat de naam good is.",
          title: 'Trek een functie uit'
        },
        'migrate-api': {
          body: 'Migreer [call site] nao [new API]. Lijs elk gedragsverschil en dekt elk daarvan met een test.',
          title: 'Migreer nao de nieuwe API'
        },
        'update-deps': {
          body: "Werk [dependency] bij nao de nuwe compatibele versie, run de checks en meld wat stukging, met de diff die 't oploste.",
          title: 'Werk dependencies bij'
        },
        'format-pass': {
          body: 'Run de formatter op [path] as aparte commit, zodat de volgende echte verandering leesbaar is. Bewijs dat de diff enkel formatting is.',
          title: 'Enkel formatteren'
        },
        'tour-codebase': {
          body: "Geef me een leesrondleiding door deze codebase: de vijf files die 't meest verklaren, in de juiste volgorde, met elk één zin.",
          title: 'Neem me mee door de codebase'
        },
        'teach-concept': {
          body: 'Leer me [concept] vanaf wat ik al weet van [related thing], met een uitgewerkt voorbeeld en een valkuil.',
          title: 'Leer me het concept'
        },
        'trace-dataflow': {
          body: "Volg [value] vanaf woat 't het systeem inkomt tot woat 't opgeslagen en weergegeven wordt. Noem elke stap met file en functie.",
          title: 'Volg de dataflow'
        },
        'quiz-me': {
          body: 'Quizz me over [topic] met vijf vragen die steeds moeilijker worden, en leg daarna de vragen uit die ik mis.',
          title: 'Quizz me'
        },
        'reading-list': {
          body: "Geef me een korte leeslijst over [topic]: eerst primaire bronnen, en bij elk wat 't beantwoordt en wat 't niét beantwoordt.",
          title: 'Stel een leeslijst samen'
        },
        'profile-hotpath': {
          body: 'Profileer [path or function] en noem de top drie kosten met getallen. Verander niks tot de meting herhaald is.',
          title: 'Profileer het hete pad'
        },
        'reduce-tokens': {
          body: 'Halveer de tokenkosten van [prompt or request] zonder de delen te verliezen die het antwoord veranderen. Toon voor en na.',
          title: 'Verminder tokenkosten'
        },
        'cache-plan': {
          body: 'Ontwerp de cache voor [call]: sleutel, invalidatie, verouderingsrisico en de test die bewijst dat een verouderde lezing onmogelijk is.',
          title: 'Voeg een cache toe'
        },
        'query-tuning': {
          body: 'Maak [query] sneller en toon het plan voor en na. As het plan nie verandert, zeg dat en stop.',
          title: 'Tune de query'
        },
        'bundle-size': {
          body: 'Verklaar waat [bundle] door [size] groeide en haal dat weg zonder het gedrag te veranderen. Bewijs het verschil in grootte.',
          title: 'Maak de bundle kleiner'
        },
        'set-tone': {
          body: 'Antwoord vanaf nou in [tone, bijv. bot en kort]. Houd code en commits in het Engels.',
          title: 'Stel de toon in'
        },
        'set-format': {
          body: 'Antwoord met eerst het resultaat, dan hoogstens drie ondersteunende regels. Geen voorwoord, geen samenvatting aan het einde.',
          title: 'Stel het antwoordformaat in'
        },
        'define-boundaries': {
          body: 'Onthoud deze regels voor dit project: altijd [doe dit], nooit [doe dat]. Pas ze toe zonder nog eens te vragen.',
          title: 'Bepaal doe en doe niet'
        },
        'remember-context': {
          body: 'Bewaar dit als duurzaam context: [feit]. Gebruik het in volgende sessies zonder te vragen.',
          title: 'Onthoud dit context'
        },
        'explain-my-style': {
          body: 'Lees mijn laatste berichten en beschrijf mijn werkstijl in vijf punten, en zeg me dan wat je moet aanpassen om erbij te passen.',
          title: 'Lees mijn stijl'
        },
        'release-checklist': {
          body: 'Schrijf de releasechecklist voor [versie]: wat geverifieerd is, wat uitgaat, wat aangekondigd wordt, en de rollbacktrigger.',
          title: 'Releasechecklist'
        },
        'migration-plan': {
          body: 'Schrijf het migratieplan voor [wijziging]: volgorde van de stappen, wat veilig twee keer kan draaien, en hoe je elke fase verifieert.',
          title: 'Migratieplan'
        },
        'test-plan': {
          body: 'Schrijf het testplan voor [feature]: de gevallen die ertoe doen, één test per geval, en welke je als eerste zou schrijven.',
          title: 'Testplan'
        },
        'risk-register': {
          body: "Lijst de risico's van [plan] met kans, impact en het goedkoopste vroege signaal voor elk.",
          title: 'Risicoregister'
        },
        'rollback-plan': {
          body: 'Schrijf het rollbackplan voor [wijziging]: exacte stappen terug, welke data bewaard moet blijven, en hoe je bewijst dat de rollback werkte.',
          title: 'Rollbackplan'
        },
        'debug-repro': {
          body: "Boew de kleinste reproductie van [bug] en laot 'm faale. Geen fix veurdat de reproductie betrouwbaar is.",
          title: "Boew 'n reproductie"
        },
        'read-stacktrace': {
          body: 'Lees deze stacktrace, neum de eerste frame dae bie ós huurt, en zeg in welke staot de code op dae punt waor.',
          title: 'Lees de stacktrace'
        },
        'flaky-test': {
          body: "Zeuk oet woerum [test] onbetrouwbaar is: is 't timing, gedeilde staot of de omgeving? Rapporteer 't bewies, en fix dan de oorzaak.",
          title: "Tem 'n wispelturige test"
        },
        'env-diff': {
          body: "Vergeliek de omgeving woer [thing] wèrk mit de omgeving woer 't faalt: versies, paden, omgevingsvariabele, rechten.",
          title: 'Vergeliek omgevinge'
        },
        'recover-state': {
          body: "Deze staot is kepot: [symptom]. Bepaal wat nog intact is, maak 'n backup, en herstel dan met ein verifieerbaar stap per kier.",
          title: "Herstel 'n kepotte staot"
        }
      }
    }
  },
  modelPicker: {
    wasPrice: 'waas',
    title: 'Wissel model',
    current: 'huidig:',
    unknown: '(onbekend)',
    search: 'Filter aanbieders en modellen...',
    noModels: 'Geen modellen gevonden.',
    addProvider: 'Aanbieder toevoegen',
    loadFailed: 'Kon modellen neet laje',
    noAuthenticatedProviders: 'Geen geauthenticeerde aanbieders.',
    pro: 'Professioneel',
    proNeedsSubscription: "Pro-modellen höbbe 'n betaald OpenAmer-abonnement neudig.",
    free: 'Gratis',
    freeTier: 'Gratis niveau',
    priceTitle: 'Invoer / Uitvoer prijs per miljoen tokens'
  },
  modelVisibility: {
    title: 'Modellen',
    search: 'Modellen zeuke',
    noAuthenticatedProviders: 'Gein geauthenticeerde aanbieders.',
    addProvider: 'Aanbieder touwveugen…'
  },
  shell: {
    windowControls: 'Vensterbediening',
    paneControls: 'Paneelbediening',
    appControls: 'Appbediening',
    modelMenu: {
      search: 'Modellen zeuke',
      noModels: 'Gein modellen gevónje',
      editModels: 'Modellen bewèrke…',
      refreshModels: 'Modellen vernuje',
      fast: 'Snel'
    },
    modelOptions: {
      noOptions: 'Gein opties veur dit model',
      options: 'Opties',
      thinking: 'Dinke',
      fast: 'Snel',
      effort: 'Inspanning',
      minimal: 'Minimaal',
      low: 'Laag',
      medium: 'Gemiddeld',
      high: 'Hoog',
      xhigh: 'Extra hoog',
      updateFailed: 'Biejevèrke van modeloetsie mislök',
      fastFailed: 'Biejevèrke van snelle modus mislök',
      max: 'Maximaal',
      ultra: 'Ultra'
    },
    gatewayMenu: {
      gateway: 'Toegangspoort',
      connected: 'Verbónje',
      connecting: 'Verbènde',
      offline: 'Neet verbónje',
      inferenceReady: 'Inferentie gereed',
      inferenceNotReady: 'Inferentie neet gereed',
      checkingInference: 'Inferentie controlere',
      disconnected: 'Verbraoke',
      openSystem: 'Systeempaneel äöpenen',
      recentActivity: 'Recente activiteit',
      viewAllLogs: 'Bekiek alle logboeke →',
      messagingPlatforms: 'Berichplatforms',
      connection: label => `Verbinding: ${label}`
    },
    approvalMode: {
      title: 'Goedkeuringsmodus',
      ariaLabel: mode => `Goedkeuring modus: ${mode}`,
      manual: 'Handveur',
      manualDescription: 'Vragen voor acties die goedkeuring vereisen',
      smart: 'Slim',
      smartDescription: 'Automatisch acties beoordelen en vragen wanneer nodig',
      off: 'Uit',
      offDescription: 'Uitvoeren zonder goedkeuring prompts'
    },
    statusbar: {
      unknown: 'onbekend',
      restart: 'herstarten',
      update: 'bijwerken',
      updateInProgress: 'Bijwerken bezig',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} achter ${branch}`,
      desktopVersion: version => `OpenAmer Bureaublad v${version}`,
      backendVersion: version => `Serverkant v${version}`,
      clientLabel: version => `cliënt v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Extern: ${host}`,
      connectionCloud: host => `Wolk: ${host}`,
      connectionCloudTooltip: host => `Verbonden met OpenAmer Cloud op ${host} · klik om te beheren`,
      connectionSshTooltip: host => `Verbonden via SSH met ${host} · klik om te beheren`,
      connectionRemoteTooltip: host => `Verbonden met remote backend ${host} · klik om te beheren`,
      backendLabel: version => `serverkant v${version}`,
      commit: sha => `vaslègging ${sha}`,
      branch: branch => `tak ${branch}`,
      closeCommandCenter: 'Command Center sluiten',
      openCommandCenter: 'Command Center openen',
      showTerminal: 'Terminal tonen',
      hideTerminal: 'Terminal verbergen',
      gateway: 'Toegangspoort',
      gatewayReady: 'klaar',
      gatewayNeedsSetup: 'moet ingesteld worden',
      gatewayChecking: 'controleren',
      gatewayConnecting: 'verbinden',
      gatewayOffline: 'neet verbónje',
      gatewayRestarting: 'herstarten…',
      gatewayTitle: 'OpenAmer inferentie gateway status',
      agents: 'Agente',
      closeAgents: 'Agents sluiten',
      openAgents: 'Agents openen',
      subagents: count => `${count} subagènt${count === 1 ? '' : 's'}`,
      failed: count => `${count} mislukt`,
      running: count => `${count} loupt`,
      cron: 'Cron',
      openCron: 'Cron jobs openen',
      webhooks: 'Webhooks',
      openWebhooks: 'Webhooks openen',
      starmap: 'Geheugen Grafiek',
      openStarmap: 'Geheugen grafiek openen',
      turnRunning: 'Bezig',
      currentTurnElapsed: 'Huidige beurt verstreken',
      contextUsage: 'Context gebruik',
      contextUsagePanel: {
        categories: {
          conversation: 'Gesprek',
          mcp: 'MCP',
          memory: 'Geheuge',
          rules: 'Regels',
          skills: 'Vaardighede',
          subagent_definitions: 'Subagent definities',
          system_prompt: 'Systeem prompt',
          tool_definitions: 'Tool definities'
        },
        empty: 'Nog geen contextgegevens',
        loading: 'Laden uitsplitsing…',
        percentFull: percent => `${percent}% vol`,
        title: 'Context Gebruik',
        tokenSummary: (used, max) => `${used} / ${max} Tókens`
      },
      openContextUsage: 'Open context gebruik uitsplitsing',
      session: 'Sessie',
      runtimeSessionElapsed: 'Runtime sessie verstreken',
      yoloOn:
        "YOLO aan — automatisch gevaarlijke commando's goedkeuren. Klik om uit te schakelen. Shift+klik schakelt het globaal.",
      yoloOff: "YOLO uit — klik om automatisch gevaarlijke commando's goed te keuren. Shift+klik schakelt het globaal.",
      modelNone: 'geen',
      noModel: 'geen model',
      switchModel: 'Model wisselen',
      openModelPicker: 'Open modelkiezer',
      modelPinned: 'vastgepin door dich; nuuj chats gebroeke dit in plaats van de standaard in de Instellinge',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  zones: {
    closeOthers: 'Anger slute',
    closeToRight: 'Rechs slute',
    closeAll: 'Alles slute',
    newSessionTab: 'Nuuj sessietab',
    dirUp: 'ómhoeg',
    dirDown: 'neder',
    dirLeft: 'links',
    dirRight: 'rechs',
    pluginDisabledBody: "Zèt 't weer aan in Instellinge → Plugins om 't paneel trök te kriegen.",
    editTitle: 'Indelinge',
    editHint: "Kies 'n indeling, of sleep panelen tösse zones. Rechsklik op 'n zone om te splitsen.",
    reset: 'Herstel',
    templates: 'Sjablone',
    custom: 'Eige',
    newGridLayout: 'Nuuj roosterindeling',
    saveCurrentAs: 'Bewaar de hudige indeiling as sjabloon',
    nameLayoutPlaceholder: 'Naam veur dees indeling…',
    zoneEditorTitle: 'Zonebewerker',
    editorHintPre: 'klik om te splitsen ·',
    editorHintPost:
      'draait de lien · sleep euver zones om same te voege · sleep gedeelde rande om te vergroten of te verkleinen',
    templateColumns: 'Kolomme',
    templateRows: 'Rieje',
    templateGrid: 'Rooster',
    templatePriority: 'Prioriteit',
    saveApply: 'Bewaar & pas toe',
    notExpressible: 'Dees indeiling gript inein (waaier) — nog neet oet te drökken as geneste splitsinge',
    showHeader: 'Koptekst tuine',
    hideHeader: 'Koptekst verberge',
    minimize: 'Minimalisere',
    restore: 'Herstelle',
    closeRunningTitle: 'Lopend tabblad slute?',
    closeRunningBody:
      "Dees chat is nog bezig (of wach op dien invoer). De tab slute verbergt 'm — de sessie bewaart zien veurgank en kin vaan de ziejbalk weer geopend weure.",
    closeRunningConfirm: 'Tab slute',
    split: dir => `Splits ${dir}`,
    move: dir => `Verplaats ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" oetgezat`,
    missingPane: paneId => `Missend paneel: ${paneId}`,
    deletePreset: name => `Wisse ${name}`,
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Samevoege ${count} zones`,
    customZoneName: count => `Aangepaste ${count}-zone`,
    layoutNamePlaceholder: fallback => `Layoutnaam (${fallback})`,
    zoneCount: count => `${count} gebiede`
  },
  assistant: {
    thread: {
      loadingSession: 'Sessie laje',
      showEarlier: 'Toen eerdere berichte',
      loadingResponse: "OpenAmer lajt 'n antwoord",
      thinking: 'Dinke',
      copy: 'Kopieer',
      refresh: 'Vernuuj',
      moreActions: 'Mier acties',
      branchNewChat: 'Vertak in nuuj chat',
      dismissError: 'Fout slute',
      readAloudFailed: 'Veurleze mislök',
      preparingAudio: 'Audio veurbereiden...',
      stopReading: 'Stop mit veurleze',
      readAloud: 'Veurleze',
      editMessage: 'Bericht bewirke',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Huuj, ${time}`,
      yesterday: time => `Gister, ${time}`,
      expandMessage: 'Berich oetvouwe',
      scrollToBottom: 'Scroll nao ónger',
      stop: 'Stóp',
      restorePrevious: 'Herstel veurig controlepunt',
      restoreCheckpoint: 'Herstel controlepunt',
      restoreFromHere: 'Herstel controlepunt — herstart vanaaf deze prompt',
      restoreTitle: 'Herstel nao dit controlepunt?',
      restoreBody: "Alles nao deze prompt weurt oet 't gesprek verwiederd, en de prompt löp opnuuj vanaaf hei.",
      restoreConfirm: 'Herstel & herstart',
      restoreNext: 'Herstel volgend controlepunt',
      goForward: 'Gank veuroet',
      sendEdited: 'Sjik aangepas berich',
      attachingFile: 'Bievooge…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-gateway is neet verbónje',
      sendFailed: 'Kós gein goodkeuringsantjwaord sjikke',
      run: 'Oetveure',
      command: 'Opdrach',
      moreOptions: 'Mieë goodkeuringsopties',
      allowSession: 'Sta deze sessie toe',
      alwaysAllowMenu: 'Altied toestaon…',
      jumpToApproval: 'Goodkeuring nuudig',
      reject: 'Aafwieze',
      alwaysTitle: 'Deze opdrach altied toestaon?',
      alwaysDescription: pattern =>
        `Dit veugt het patroon “${pattern}” toe aan dien permanente toelaatlijst (~/.openamer/config.yaml). OpenAmer vraoget neet mieër veur opdrachte wie dees — in deze sessie of in ein toekomstige.`,
      alwaysAllow: 'Altied toestaon'
    },
    clarify: {
      notReady: 'Verduidelikingsverzeuk is nog neet gereed',
      gatewayDisconnected: 'OpenAmer-gateway is neet verbónje',
      sendFailed: 'Kós gein verduidelikingsantjwaord versjikke',
      loadingQuestion: 'Vraog laojt…',
      other: 'Anger (typ dien antjwaord)',
      placeholder: 'Typ dien antjwaord…',
      skip: 'Euverslaon',
      skipped: 'Euvergeslage',
      continueLabel: 'Doorgaon',
      lateAnswer: (question, choice) => `Re: "${question}" — mien antjwaord: ${choice}`,
      lateAnswerTip: 'Stel dit antjwaord op es vervolgberich',
      lateAnswerHint: "Deze prompt wacht neet mie. Kees 'n optie om 'm es vervolgberich op te stellen."
    },
    tool: {
      code: 'Kode',
      copyCode: 'Kopieer kode',
      renderingImage: 'Aafbeelding weergaeve',
      copyOutput: 'Kopieer oetvoer',
      copyCommand: 'Kopieer opdrach',
      copyContent: 'Kopieer inhoud',
      copyUrl: 'Kopieer URL',
      copyResults: 'Kopieer resultate',
      copyQuery: 'Kopieer zoekvraog',
      copyFile: 'Kopieer bestand',
      copyPath: 'Kopieer pad',
      outputAlt: 'Oetveur gereidsjap',
      rawResponse: 'Rauw antjwaord',
      copyActivity: 'Kopieer activiteit',
      recoveredOne: 'Hersteld nao 1 mislukde stap',
      recoveredMany: count => `Hersteld nao ${count} mislukde stappe`,
      failedOne: '1 stap misluk',
      failedMany: count => `${count} stappe misluk`,
      statusRunning: 'Löp',
      statusError: 'Fout',
      statusRecovered: 'Hersteld',
      statusDone: 'Klaar',
      actions: {
        read: 'Lezen',
        reading: 'Lezen',
        opened: 'Geopend',
        opening: 'Openen',
        failedToOpen: 'Kon nie openen',
        searched: 'Gevraagd',
        searching: 'Zoeken',
        ran: 'Geraakt',
        running: 'Rennen',
        ranCode: 'Geraakt code',
        runningCode: 'Scripten'
      },
      prefixes: {
        browser: 'Wèbbrowser',
        web: 'Wèb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Draait ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Draait ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Klikte pagina element',
          pending: 'Klikken pagina element',
          pendingAction: 'Klikken'
        },
        browser_fill: {
          done: 'Vulde formulier veld',
          pending: 'Vullen formulier veld',
          pendingAction: 'Vullen'
        },
        browser_navigate: {
          done: 'Geopende pagina',
          pending: 'Openen pagina',
          pendingAction: 'Openen'
        },
        browser_snapshot: {
          done: 'Gekapte pagina snapshot',
          pending: 'Kaptieren pagina snapshot',
          pendingAction: 'Kaptieren'
        },
        browser_take_screenshot: {
          done: 'Gekapte screenshot',
          pending: 'Kaptieren screenshot',
          pendingAction: 'Kaptieren'
        },
        browser_type: {
          done: 'Getypt op pagina',
          pending: 'Typpen op pagina',
          pendingAction: 'Typpen'
        },
        clarify: {
          done: 'Vragen gesteld',
          pending: 'Vragen stellen',
          pendingAction: 'Vragen'
        },
        cronjob: {
          done: 'Cron-taak',
          pending: 'Planen cron job',
          pendingAction: 'Planen'
        },
        edit_file: {
          done: 'Bewerkt bestand',
          pending: 'Bewerken bestand',
          pendingAction: 'Bewerken'
        },
        execute_code: {
          done: 'Geraakt code',
          pending: 'Scripten',
          pendingAction: 'Scripten'
        },
        image_generate: {
          done: 'Gegenereerde afbeelding',
          pending: 'Genereren afbeelding',
          pendingAction: 'Genereren'
        },
        list_files: {
          done: 'Lijst bestanden',
          pending: 'Lijsten bestanden',
          pendingAction: 'Lijsten'
        },
        patch: {
          done: 'Patches bestand',
          pending: 'Patchen bestand',
          pendingAction: 'Patchen'
        },
        read_file: {
          done: 'Lezen bestand',
          pending: 'Lezen bestand',
          pendingAction: 'Lezen'
        },
        search_files: {
          done: 'Gevraagd bestanden',
          pending: 'Zoeken bestanden',
          pendingAction: "Aan 't zeuke"
        },
        session_search_recall: {
          done: 'Sessiehistorie gezoch',
          pending: "Sessiehistorie aan 't zeuke",
          pendingAction: "Aan 't zeuke"
        },
        terminal: {
          done: 'Opdrach oetgeveurd',
          pending: "Opdrach aan 't oetveure",
          pendingAction: 'Löp'
        },
        todo: {
          done: 'Take biegewèrk',
          pending: "Take aan 't biegewèrke",
          pendingAction: "Aan 't biegewèrke"
        },
        vision_analyze: {
          done: 'Aafbeelding geanalyseerd',
          pending: "Aafbeelding aan 't analysere",
          pendingAction: "Aan 't analysere"
        },
        web_extract: {
          done: 'Webpagina geleze',
          pending: "Webpagina aan 't leze",
          pendingAction: "Aan 't leze"
        },
        web_search: {
          done: 'Web doorzoch',
          pending: "Web aan 't doorzeuke",
          pendingAction: 'Zeuke'
        },
        write_file: {
          done: 'Bestand bewirk',
          pending: 'Bestand bewirke',
          pendingAction: 'Bewirke'
        }
      }
    }
  },
  messaging: {
    fieldCopy: {
      DISCORD_HOME_CHANNEL_NAME: {
        help: "Weergavenaam veur 't thuuskanaal in logs en statusoetvoer.",
        label: 'Thoeskanaalnaam'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Alle iMessage-gebroekers toestaon',
        help: 'Es waor, sla de BlueBubbles-toelaotlies euver.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Alle Mattermost-gebroekers toestaon'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Thuuskanaal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Alle QQ-gebroekers toestaon'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-thuuskanaal',
        help: 'Standaardkanaal of -groep veur cron-levering.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Naam van QQ-thuuskanaal'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-bot-token',
        help: "Gebroek de bot-token oet OAuth & Permissions nao 't installere van dien Slack-app.",
        placeholder: 'Plak Slack-bot-token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-app-token',
        help: 'Gebroek de app-niveau-token die nuëdig is veur Socket Mode.',
        placeholder: 'Plak Slack-app-token'
      },
      SLACK_ALLOWED_USERS: {
        label: "Toegelaote Slack-gebroekers-ID's",
        help: "Aanbevolen. Komma-gescheiden Slack-gebroekers-ID's."
      },
      MATTERMOST_URL: {
        label: 'Server-URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot-token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "Toegelaote gebroekers-ID's",
        help: "Aanbevolen. Komma-gescheiden Mattermost-gebroekers-ID's."
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Toegangstoken'
      },
      MATRIX_USER_ID: {
        label: 'Bot-gebroekers-ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "Toegelaote Matrix-gebroekers-ID's",
        help: "Aanbevolen. Komma-gescheiden gebroekers-ID's in @user:server-formaat."
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-brug-URL',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL van 'n lopende signal-cli REST-brug."
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefoonnummer',
        help: "'t Nummer dat geregistreerd is bie dien signal-cli-brug."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Toegelaote Signal-gebroekers',
        help: 'Aanbevolen. Komma-gescheiden Signal-identificaties.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp-brug inschakelen',
        help: "Wörd automatisch ingesteld door de schakelaar hieronder. Laot 't zoë, behalve es ge weet dat ge 't nödig höb."
      },
      WHATSAPP_MODE: {
        label: 'Brugmodus'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Toegelaote WhatsApp-gebroekers',
        help: "Aanbevolen. Telefoonnummers of WhatsApp-ID's, gesjeie mit komma's."
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-token',
        help: 'Maak een bot met @BotFather, dan plak je de token die hij geeft.',
        placeholder: 'Plak Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Toegestane Telegram gebruikers-ID's",
        help: "Aanbevolen. Getal-ID's van @userinfobot, gescheie door komma's. Zonder dit kin ederein diene bot 'n DM sture."
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-URL',
        help: 'Allein nuudig op netwerke wo Telegram geblokkeerd is.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-token',
        help: "Maak 'n applicatie aan in 't Discord Developer Portal, voeg 'n bot toe en plak dan ziene token."
      },
      DISCORD_ALLOWED_USERS: {
        label: "Toegestaone Discord-gebrukers-ID's",
        help: "Aanbevolen. Discord-gebrukers-ID's gescheie door komma's."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Antwoordstiel',
        help: 'first, all, of oet.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Sta alle Discord-gebrukers toe',
        help: "Allein veur ontwikkeling. Es dit aan steit, kin ederein de bot 'n DM sture zonder toegangslies."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Thoeskanaal-ID',
        help: 'Kanaal wo de bot proactieve berichte sjtuurt (cron-oetvoer, herinneringe).'
      }
    },
    search: 'Zoek messaging...',
    loading: 'Messaging platforms laadt...',
    loadFailed: 'Messaging platforms kon nie laadt worden',
    states: {
      connected: 'Verbonden',
      connecting: 'Verbinden',
      disabled: 'Oetgesjakeld',
      fatal: 'Fout',
      gateway_stopped: 'Messaging gateway gestopt',
      not_configured: 'Moet opgestelt worden',
      pending_restart: 'Herstart nodig',
      retrying: 'Opnieuw proberen',
      startup_failed: 'Opstart mislukt'
    },
    unknown: 'Onbekend',
    hintPendingRestart: 'Herstart de gateway vanaf de statusbalk om deze wijziging toe te passen.',
    hintGatewayStopped: 'Start de gateway vanaf de statusbalk om te verbinden.',
    credentialsSet: 'Credenties ingesteld',
    needsSetup: 'Moet opgestelt worden',
    gatewayStopped: 'Messaging gateway gestopt',
    getCredentials: 'Krijg je credenties',
    openSetupGuide: 'Open setup gids',
    required: 'Verplicht',
    recommended: 'Aanbevolen',
    advanced: count => `Geavanceerd (${count})`,
    noTokenNeeded:
      'Deze platform heeft hier geen token nodig. Gebruik de setup gids hierboven, dan activeer je het hieronder.',
    enabled: 'Ingesjakeld',
    disabled: 'Oetgesjakeld',
    unsavedChanges: 'Onopgeslagen wijzigingen',
    saving: 'Opslaan...',
    saveChanges: 'Opslaan wijzigingen',
    saved: 'Opgeslagen',
    replaceValue: 'Vervang huidige waarde',
    openDocs: 'Open documentatie',
    clearField: key => `Wis ${key}`,
    enableAria: name => `Activeer ${name}`,
    disableAria: name => `Deactiveer ${name}`,
    platformEnabled: name => `${name} ingesjakeld`,
    platformDisabled: name => `${name} oetgesjakeld`,
    restartToApply: 'Deze wijziging treedt in werking na een gateway herstart.',
    setupSaved: name => `${name} opzètting opgeslage`,
    restartToReconnect: 'Nieuwe credenties worden actief na een gateway herstart.',
    keyCleared: key => `${key} gewisj`,
    setupUpdated: name => `${name} opzètting is biegewèrk.`,
    failedUpdate: name => `Mislukt om ${name} te updaten`,
    failedSave: name => `Mislukt om ${name} op te slaan`,
    failedClear: key => `Mislukt om ${key} te wissen`,
    platformIntro: {}
  },
  cron: {
    updated: 'Cron aangepas',
    failedLoad: 'Cronjobs laje mislök',
    failedUpdate: 'Cronjob biegewerke mislök',
    failedTrigger: 'Cronjob starte mislök',
    failedDelete: 'Cronjob verwijdere mislök',
    failedSave: 'Cronjob opslaon mislök',
    editTitle: 'Cronjob bewèrke',
    createTitle: 'Nuuj cronjob',
    editDesc: 'Wèrk de planning, opdrach of leveringsdoel bie. Wieziginge gaon in bie de volgende run.',
    createDesc:
      "Plan 'n opdrach automatisch te laote lope. Gebroek cron-syntaxis of 'n natuurlike zin wie 'elke 15 minute'.",
    nameLabel: 'Naam',
    namePlaceholder: 'Mörgebriefing',
    promptLabel: 'Opdrach',
    promptPlaceholder: 'Vat mien ongelaeze Slack-threads same en mail mich de top 5...',
    frequencyLabel: 'Frequentie',
    deliverLabel: 'Lever aan',
    deliverNeedsHomeChannel: "stèl iers 'n thuuskanal in",
    modelDefault: 'Standaard (globaal model)',
    customScheduleLabel: 'Eige planning',
    customPlaceholder: '0 9 * * * of waekdaag um 9:00',
    customHint: "Cron-expressie, of zinnen wie 'elk uur' of 'waekdaag um 9:00'.",
    optional: 'Optioneel',
    promptRequired: 'Opdrach is verplicht.',
    promptScheduleRequired: 'Opdrach en planning zin verplicht.',
    scheduleRequired: 'Planning is verplicht.',
    scriptOnlyEditHint: 'Allein scriptjob (geen AI-opdrach). Job-id:',
    saveChanges: 'Wieziginge opslaon',
    createAction: 'Cron aanmake',
    tabs: {
      blueprints: 'Blauwdrukke',
      jobs: 'Taken'
    },
    blueprints: {
      tab: 'Blauwdrukke',
      startFrom: 'Start vanaaf',
      custom: 'Eige',
      subtitle: 'Klaorgemaakte automatiseringe',
      dialogDesc: "Vul de details in en plan 't.",
      scheduleIt: "Plan 't",
      scheduling: 'Planne...',
      scheduled: 'Blauwdruk gepland',
      loading: 'Blauwdrukke laje...',
      failedLoad: 'Blauwdrukke laje mislök',
      emptyTitle: 'Geen blauwdrukke besjikbaar',
      emptyDesc: 'Geen automatiseringsblauwdrukke besjikbaar op deze backend.'
    },
    close: 'Cron slute',
    title: 'Geplande take',
    search: 'Cron-take zeuke...',
    loading: 'Cron-take laje...',
    states: {
      enabled: 'ingesjakeld',
      scheduled: 'gepland',
      running: 'loopt',
      paused: 'gepauzeerd',
      disabled: 'uitgesjakeld',
      error: 'fout',
      completed: 'aafgerond'
    },
    deliveryLabels: {
      local: 'Deze desktop',
      email: 'E-mail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Daagelijks',
      weekdays: 'Werkdaage',
      weekly: 'Wekelijks',
      monthly: 'Maandelijks',
      hourly: 'Elk uur',
      'every-15-minutes': 'Elke 15 minuten',
      custom: 'Aangepas'
    },
    scheduleHints: {
      daily: "Elke dag om 9:00 's ochtends",
      weekdays: "Maandag t/m vrijdag om 9:00 's ochtends",
      weekly: "Elke maandag om 9:00 's ochtends",
      monthly: "De eerste dag van elke maand om 9:00 's ochtends",
      hourly: "Op 't begin van elk oer",
      'every-15-minutes': 'Elke 15 menute',
      custom: 'Cron-syntaxis of natuurlike taal'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    days: {
      '0': 'Zondag',
      '1': 'Maondag',
      '2': 'Dinsdag',
      '3': 'Woensdig',
      '4': 'Dónderdig',
      '5': 'Vriedig',
      '6': 'Zaoterdig',
      '7': 'Zóndig'
    },
    dayFallback: value => `daag ${value}`,
    everyDayAt: time => `Elken daag óm ${time}`,
    weekdaysAt: time => `Werkdaag óm ${time}`,
    everyDayOfWeekAt: (day, time) => `Elke ${day} óm ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Maondeliks op daag ${dayOfMonth} óm ${time}`,
    topOfHour: "Aan 't begin van eder oer",
    everyHourAt: minute => `Eder oer óm :${minute}`,
    newCron: 'Nuje cron',
    emptyDescNew:
      "Plan 'n opdrach op 'n cron-expressie. OpenAmer veurt 'm oet en levert de rizzeltaote op de plaats die se kies.",
    emptyDescSearch: "Perbeer 'n breier zeukopdrach.",
    emptyTitleNew: 'Nog gein geplande opdrachte',
    emptyTitleSearch: 'Gein treffers',
    last: 'Lets:',
    next: 'Volgende:',
    noRuns: 'Nog gein oetveuringe',
    manage: 'Behier',
    showRuns: 'Toen oetveuringe',
    hideRuns: 'Verberg oetveuringe',
    runHistory: 'Historie van oetveuringe',
    actionsFor: title => `Acties veur ${title}`,
    actionsTitle: 'Cronjob-acties',
    resume: 'Cron hervatte',
    pause: 'Cron pauzere',
    resumeTitle: 'Hervatte',
    pauseTitle: 'Pauzere',
    triggerNow: 'Noe trigger',
    edit: 'Cron bewirke',
    deleteTitle: 'Cronjob verwiedere?',
    deleteDescPrefix: 'Dit verwiedert ',
    deleteDescSuffix: " permanent. 't Stopt direkt mit aafvuren.",
    deleting: 'Verwiedere...',
    resumed: 'Cron hervat',
    paused: 'Cron gepauzeerd',
    triggered: 'Cron getriggerd',
    deleted: 'Cron verwiederd',
    created: 'Cron aongemaak',
    modelLabel: 'Model',
    runOk: 'Oké',
    runFailed: 'Mislök'
  },
  install: {
    stageStates: {
      pending: 'In afwachting',
      running: 'Installere',
      succeeded: 'Klaor',
      skipped: 'Euvergeslage',
      failed: 'Mislök'
    },
    oneTimeTitle: "OpenAmer hoof 'n einegkeer installatie",
    installCommand: 'Installatiecommando',
    copyCommand: 'Kopieer commando',
    viewDocs: 'Bekiek installatiedocs',
    installTo: 'Weurt geïnstalleerd in',
    retryAfterRun: "Ik höb 't oetgeveurd -- probeer opniej",
    setupChoiceTitle: 'OpenAmer Desktop instellen',
    setupChoiceDesc:
      "Verbind deze app mit 'n OpenAmer-gateway die ge al draait, of installeer OpenAmer lokaal op deze computer.",
    connectExistingTitle: 'Verbind mit bestaonde OpenAmer',
    connectExistingShort: 'Verbind bestaonde',
    connectExistingDesc:
      "Gebroek 'ne remote backend mit 'n sessietoken of browseraanmelding. Geen lokale installatie weurt gestart.",
    installLocalTitle: 'Installeer OpenAmer lokaal',
    installLocalDesc: 'Download OpenAmer, maak de Python-omgeving aan en start de backend op deze computer.',
    localStartUnavailable: 'Lokale installatie kós neet starte. Herstart OpenAmer Desktop en probeer opniej.',
    remoteSetupTitle: 'Verbind mit bestaonde OpenAmer',
    remoteSetupDesc:
      "Veur dien gateway-URL in. OpenAmer Desktop detecteert of 'n token of browseraanmelding neudig is.",
    remoteUrlTitle: 'Gateway-URL',
    remoteUrlDesc: 'Gebroek de basis-URL van de OpenAmer-gateway, mit https:// es die remote is.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway-authenticatie weurt gedetecteerd...',
    probeError: 'Kós die OpenAmer-gateway neet bereike.',
    identityProvider: 'dien identiteitsprovider',
    authTitle: 'Authenticatie',
    authSignedIn: 'Browseraanmelding aafgerond.',
    connected: 'Verbónje',
    signIn: 'Meld dich aan',
    enterUrlFirst: "Veur ieës 'n gateway-URL in.",
    signInIncomplete: 'Het aanmeldvenster is geslote veurdat de authenticatie klaor waor.',
    tokenTitle: 'Sessietoken',
    tokenDesc: 'Plak het sessietoken oet het .env-bestand van de externe gateway.',
    pasteSessionToken: 'Plak sessietoken',
    incompleteSignInTest: 'Meld dich aan veurdat je dees OAuth-beveiligde gateway test.',
    incompleteTokenTest: 'Veur e sessietoken in veurdat je dees gateway test.',
    testConnection: 'Test verbinding',
    applyRemote: 'Toepasse en opniej verbinje',
    backToSetup: 'Trök',
    failedTitle: 'Installatie mislök',
    settingUpTitle: 'OpenAmer Agent opzette',
    finishingTitle: 'Aafrönje',
    failedDesc:
      "Eine van de installatiestappe is mislök. Op Windows kan dit gebeuren as 'n anger OpenAmer CLI- of desktop-instantie loopt. Stop alle lopende OpenAmer-instanties en probeer opniej. Bekiek de details hie-onder of de desktoplog veur het volledige verslag.",
    activeDesc:
      "Dit is 'n einegemaolige opzet. De OpenAmer-installer downloadt afhankelijkhede en stelt dien machine in. Volgende keren slaon dees stap euver.",
    fetchingManifest: 'Installer-manifest ophaole...',
    error: 'Fout',
    hideOutput: 'Installer-uitvoer verberge',
    showOutput: 'Installer-uitvoer tuine',
    noOutput: 'Nog gein uitvoer.',
    cancelling: 'Annulere...',
    cancelInstall: 'Installatie annulere',
    transcriptSaved: 'Volledig verslag opgeslaon in',
    copiedOutput: 'Gekopieerd!',
    copyOutput: 'Uitvoer kopiëre',
    reloadRetry: 'Herlaoje en opniej probere',
    unsupportedDesc: platform =>
      `Geautomatiseerde installatie bij de eerste start is nog nie beschikbaar op ${platform}. Open de commandoregel en voer de onderstaande opdracht uit en start deze app daarna opnieuw. Bij volgende starts wordt deze stap overgeslagen.`,
    authNeedsOauth: provider => `Meld je aan met ${provider} voordat je deze gateway test.`,
    signInWith: provider => `Meld je aan met ${provider}`,
    testSucceeded: (baseUrl, version) => `Verbonden met ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} van ${total} stappen voltooid`,
    currentStage: stage => ` -- nu: ${stage}`,
    lines: count => `${count} regel${count === 1 ? '' : 's'}`
  },
  preview: {
    binaryTitle: "Dit liek op 'n binair bestand",
    largeTitle: 'Dit bestand is groet',
    previewAnyway: 'Toch bekieke',
    truncated: 'Tuint ierste 512 KB.',
    noInlineTitle: 'Geen inline veurbeeld',
    edit: 'Bewirk',
    editing: 'Bewirke',
    unsavedChanges: 'Neet opgeslage wieziginge',
    diskChangedTitle: 'Bestand verangerd op sjief',
    diskChangedBody:
      "Dit bestand is verangerd sinds se 't höbs geopend. Euversjrieve mit dien versie, of dien bewirkinge wegsmiete en opniej laje?",
    overwrite: 'Euversjrieve',
    discardReload: 'Wegsmiete & opniej laje',
    console: {
      deselect: 'Invoer deselectere',
      select: 'Invoer selectere',
      copyFailed: 'Kós console-oetvoer neet kopiëre',
      copyEntry: 'Kopieer dees invoer',
      sendEntry: 'Sjtuur dees invoer nao chat',
      resize: 'Veurbeeldconsole aanpasse',
      title: 'Veurbeeldconsole',
      sendToChat: 'Nao chat sjture',
      copySelected: 'Geselecteerde nao klembord kopiëre',
      copyAll: 'Alles nao klembord kopiëre',
      copy: 'Kopiëre',
      clear: 'Wisse',
      empty: 'Nog geen consoleberichte.',
      promptHeader: 'Veurbeeldconsole:',
      sentTitle: 'Nao chat gesjturd',
      messages: count => `${count} consoleberichte`,
      selected: count => `${count} geselecteerd`,
      sentMessage: count => `${count} logberich${count === 1 ? 'y' : 'ies'} toegevoegd aan de samensteller`
    },
    web: {
      appFailedToBoot: 'Veurbeeldapp kós neet starte',
      serverNotFound: 'Server neet gevónje',
      failedToLoad: 'Veurbeeld kós neet laje',
      tryAgain: 'Probeer opniej',
      restarting: "OpenAmer is opniej aan 't starte...",
      askRestart: 'Vraog OpenAmer de server opniej te starte',
      restartingTitle: 'Veurbeeldserver weurt opniej gestart',
      restartingMessage: 'OpenAmer wirk op de achtergrond. Kiek in de veurbeeldconsole veur veurtgang.',
      restartFailed: 'Server opniej starte misluk',
      hideConsole: 'Veurbeeldconsole verberge',
      showConsole: 'Veurbeeldconsole tuine',
      hideDevTools: 'Veurbeeld DevTools verberge',
      openDevTools: 'Veurbeeld DevTools ope',
      lookingRestart: taskId => `OpenAmer zeuk 'ne previewserver om opnui te starte (${taskId})`,
      startRestartFailed: message => `Kós serverherstart neet beginne: ${message}`,
      finishedRestarting: message =>
        `OpenAmer is klaor mit 't opnui starte van de previewserver${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Serverherstart mislök: ${message}`,
      unknownError: 'ónbekinde fout',
      restartedTitle: 'Previewserver opnui gestart',
      reloadingNow: 'De preview wuuert noe opnui gelaoje.',
      restartFailedTitle: 'Preview opnui starte mislök',
      restartFailedMessage: 'OpenAmer kós de server neet opnui starte.',
      stillWorking:
        "OpenAmer is nag bezig, mer d'r is nag gein rizzeltaat van de herstart binne. 't Kan zien dat de serveropdrach op de veurgrónd löp.",
      workspaceReloading: 'Werkruumde verangerd, preview wuuert opnui gelaoje',
      fileChanged: url => `Bestand verangerd, preview wuuert opnui gelaoje: ${url}`,
      filesChanged: (count, url) => `${count} bestandswieziginge, veurbeeld opnuuj laje: ${url}`,
      watchFailed: message => `Kós veurbeeldbestand neet volge: ${message}`,
      moduleMimeDescription:
        "Modulescripte waere met 't verkeerde MIME-type aangebaoje. Dit beteikent meistal dat 'n statische bestandsserver 'n Vite/React-app levert in plaats van de ontwikkelserver van 't project.",
      loadFailedConsole: (code, message) => `Laje mislök${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'De veurbeeldpagina kós neet beriek waere.',
      openTarget: url => `Aopen ${url}`,
      fallbackTitle: 'Veurbeeld'
    },
    tab: 'Veurbeeld',
    closeOthers: 'Sluit anger',
    closeToRight: 'Sluit rechs',
    closeAll: 'Sluit alles',
    closePane: 'Sluit veurbeeldpaneel',
    loading: 'Veurbeeld laeje',
    unavailable: 'Veurbeeld neet besjikbaar',
    opening: "Aan 't aope...",
    hide: 'Verberg',
    openPreview: 'Open veurbeeld',
    linkHint: "⌘/Ctrl-click veur 't veurbeeldpaneel",
    sourceLineTitle: 'Klik om te keze · shift-click om oet te breie · sleep nao composer',
    source: 'BRON',
    renderedPreview: 'VEURBEELD',
    diff: 'VERSJIL',
    unknownSize: 'Onbekende gruutde',
    closeTab: label => `Sluut ${label}`,
    openInBrowser: 'Open in de browser',
    binaryBody: label => `Bekieke van ${label} kin oenlaesbare teks toene.`,
    largeBody: (label, size) => `${label} is ${size}. OpenAmer zal allein de eerste 512 KB toene.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} kin nog altied es context weure biegevoogd.`,
    saveFailed: message => `Opsjlaon mislök: ${message}`
  },
  onboarding: {
    headerTitle: 'Laot ons dich instelle mit OpenAmer Agent',
    headerDesc: "Verbin 'n modelprovider om te beginne mit chatte. De meiste opties gaon mit ein klik.",
    preparingInstall:
      "OpenAmer is bezig de installatie aaf te rönje. Dit duurt meistal minder dan 'n minuut bij de eerste start.",
    starting: 'OpenAmer begint...',
    lookingUpProviders: 'Providers opzeuke...',
    collapse: 'Inklappe',
    otherProviders: 'Anger providers',
    haveApiKey: "Ik heb 'n API-sleutel",
    chooseLater: "Ik kies later 'n provider",
    recommended: 'Aanbevole',
    connected: 'Verbónje',
    featuredPitch: 'Eén abonnement, 300+ frontiermodellen — de aanbevole manier om OpenAmer te draaie.',
    fireworksPitch: 'API voor directe modellen — door Fireworks gehoste frontiermodellen',
    openRouterPitch: 'Eén sleutel, honderden modellen — een degelijke standaard',
    apiKeyOptions: {
      fireworks: {
        short: 'API voor directe modellen',
        description: 'Direkte toegang tot modelle die Fireworks AI host.'
      },
      openrouter: {
        short: 'ein sleutel, väöl modelle',
        description: 'Host honderde modelle achter ein sleutel. Gooj standaard veur nuuj installaties.'
      },
      openai: {
        short: 'GPT-klasse modelle',
        description: 'Direkte toegang tot OpenAI-modelle.'
      },
      gemini: {
        short: 'Gemini-modelle',
        description: 'Direkte toegang tot Google Gemini-modelle.'
      },
      xai: {
        short: 'Grok-modelle',
        description: 'Direkte toegang tot xAI Grok-modelle.'
      },
      local: {
        short: 'zelf gehost',
        description:
          'Richt OpenAmer op ein lokaal of zelf gehost OpenAI-compatibel eindpunt (vLLM, llama.cpp, Ollama, enz.).'
      }
    },
    backToSignIn: 'Terug nao aanmelde',
    getKey: "Krieg 'ne sleutel",
    replaceCurrent: 'Vervang hudige waarde',
    pasteApiKey: 'Plak API-sleutel',
    localApiKeyPlaceholder: "API-sleutel (optioneel — allein es dien endpoint d'r eine nuudig haet)",
    couldNotSave: 'Kon de inloggegevens neet opslaon.',
    connecting: 'Verbinde',
    update: 'Biewèrke',
    flowSubtitles: {
      pkce: 'Opent diene browser om in te logge en geit dan hei wiejer.',
      device_code: "Opent 'n verificatiepagina in diene browser — OpenAmer verbindt automatisch.",
      external: 'Log ein keer in via diene terminal en kom dan terug nao de chat.'
    },
    startingSignIn: provider => `Bezig mit inloggen veur ${provider}...`,
    verifyingCode: provider => `Diene code verifiëre mit ${provider}...`,
    connectedProvider: provider => `${provider} verbónje`,
    connectedPicking: provider => `${provider} verbónje. Standaardmodel weurt gekoze...`,
    signInFailed: 'Aanmelje mislök. Probeer opnuuj.',
    pickDifferentProvider: "Kees 'ne andere aanbieder",
    signInWith: provider => `Meld dich aan mit ${provider}`,
    openedBrowser: provider => `We höbbe ${provider} in diene browser geopend.`,
    authorizeThere: 'Autoriseer OpenAmer dao.',
    copyAuthCode: "Kopieer de autorisatiecode en plak 'm hiejonder.",
    pasteAuthCode: 'Plak autorisatiecode',
    reopenAuthPage: 'Heropen autorisatiepagina',
    autoBrowser: provider =>
      `We höbbe ${provider} in diene browser geopend. Autoriseer OpenAmer dao, dan waers te automatisch verbónje — niks te kopiëren of te plakken.`,
    reopenSignInPage: 'Heropen aanmeldpagina',
    waitingAuthorize: 'Wach op dien toestemming...',
    externalPending: provider =>
      `${provider} logt in via ziene eige CLI. Draai dit commando in 'n terminal, koom dan trök en kies "Ich bin aangelogd":`,
    signedIn: 'Ich bin aangelogd',
    deviceCodeOpened: provider => `We höbbe ${provider} in diene browser geopend. Vul deze code dao in:`,
    reopenVerification: 'Verificatiepagina weer opene',
    copy: 'Kopieer',
    defaultModel: 'Standaardmodel',
    freeTier: 'Gratis laag',
    pro: 'Professioneel',
    free: 'Gratis',
    price: (input, output) => `${input} in / ${output} oet per Mtok`,
    change: 'Verander',
    startChatting: 'Beginn',
    docs: provider => `${provider} dokumentatie`
  },
  rightSidebar: {
    remotePickerSelect: 'Kees map',
    openFolder: 'Open map',
    refreshTree: 'Ververs boum',
    collapseAll: 'Alle mappe inklappe',
    previewUnavailable: 'Veurbeeld neet besjikbaar',
    noProjectTitle: 'Geen project',
    noProjectBody: "Open 'n project om bestande te bekieke en wieziginge nao te kieke.",
    noProjectOpen: 'Geen project open',
    noDiffs: 'Geen versjille',
    unreadableTitle: 'Neet leesbaar',
    emptyTitle: 'Leeg',
    emptyBody: 'Dees map is leeg.',
    treeErrorTitle: 'Boumfout',
    treeErrorBody: "De bestandsboum haet 'n fout bie 't weergeve van dees map.",
    tryAgain: 'Probeer opnuuj',
    loadingTree: 'Bestandsboum laeje',
    loadingFiles: 'Bestande laeje',
    terminalHide: 'Verberg terminal',
    terminalNew: 'Nuje terminal',
    terminalCloseOthers: 'Sluit anger',
    terminalCloseAll: 'Sluit alles',
    addToChat: 'Voeg toe aan chat',
    aria: 'Rechterziejbalk',
    panelsAria: 'Pannele van de rechterziejbalk',
    files: 'Bestandssysteem',
    terminal: 'Terminaal',
    noFolderSelected: 'Geine map geselecteerd',
    changeCwdTitle: 'Werkmap verandere',
    remotePickerTitle: 'Kees remote map',
    remotePickerDescription: 'Blader door mappe op de verbónje backend.',
    folderTip: cwd => `${cwd} — klik om de map te verandere`,
    couldNotPreview: path => `Kóntj neet bekieke ${path}`,
    unreadableBody: error => `Kóntj deze map neet laeze (${error}).`,
    terminalsAria: 'Terminale'
  },
  desktop: {
    imageDownloadFailed: 'Aafbeelding downloade mislök',
    openImage: 'Aafbeelding aopene',
    downloadImage: 'Aafbeelding downloade',
    savingImage: 'Aafbeelding opslaon',
    imagePreviewFailed: 'Veurbeeld van aafbeelding mislök',
    imageAttach: 'Aafbeelding bievooge',
    imageWriteFailed: 'Aafbeelding nao sjiif sjrieve mislök.',
    imageAttachFailed: 'Aafbeelding bievooge mislök',
    attachImages: 'Aafbeeldinge bievooge',
    clipboard: 'Klembord',
    noClipboardImage: 'Gin aafbeelding gevónje in klembord',
    clipboardPasteFailed: 'Klembord plakke mislök',
    dropFiles: 'Bestande neerzette',
    handoff: {
      pickPlatform: "Kees 'n bestemming",
      timedOut: 'Tied verlope tiedes wachte op de gateway. Löp `openamer gateway`?',
      success: platform => `Oavedrach aon ${platform}. Ga hie op eder moment wieder verder.`,
      systemNote: platform => `↻ Oavedrach aon ${platform} — ga hie op eder moment wieder verder.`,
      failed: error => `Oavedrach mislök: ${error}`
    },
    audioReadFailed: 'Kós opgenómme geluid neet laeze',
    sessionUnavailable: 'Sessie neet besjikbaar',
    createSessionFailed: 'Kós gein nuuj sessie aanmake',
    promptFailed: 'Prompt mislök',
    providerCredentialRequired: "Veug 'n aanbederreferentie toe veurdat se dien ierste berich sjiks.",
    emptySlashCommand: 'laeg slashopdrach',
    desktopCommands: 'Desktopopdrachte',
    skillCommandsAvailable: count => `${count} vaardigheidsopdrachte besjikbaar.`,
    warningLine: message => `waarsjuwing: ${message}`,
    yoloArmed: 'YOLO aktief veur deze chat',
    yoloOff: 'YOLO oet',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} veur dees sessie`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kós YOLO neet umsjakele',
    profileStatus: current =>
      `Profiel: ${current}. Gebroek /profile <name> of de keuze "Nuuj sessie" om e gesprek in 'n anger profiel te beginne.`,
    unknownProfile: 'Onbekend profiel',
    noProfileNamed: (target, available) => `Geen profiel mit de naam "${target}". Besjikbaar: ${available}`,
    newChatsProfile: name => `Nuuj gesprekke gebroeke profiel ${name}.`,
    setProfileFailed: 'Profiel instelle misluk',
    sttDisabled: 'Spraak nao teks is oetgesjakeld in de instellinge.',
    stopFailed: 'Stoppe misluk',
    regenerateFailed: 'Opniej generere misluk',
    editFailed: 'Bewirke misluk',
    resumeFailed: 'Hervatte mislök',
    resumeStrandedTitle: 'Kós dees sessie neet laje',
    resumeStrandedBody:
      "De verbinding mit dees sessie is mislök en automatische herhaalpoginge höbbe 't opgegaeve. Kiek of de gateway löp en probeer 't dan obbers.",
    resumeRetry: 'Probeer obbers',
    nothingToBranch: 'Niks om te vertakke',
    branchNeedsChat: "Start of hervat 'n chat veurdat ge vertakt.",
    sessionBusy: 'Sessie bezig',
    branchStopCurrent: 'Stop de huidige beurt veurdat ge dees chat vertakt.',
    branchNoText: 'Dees berich haet gein tekst om van te vertakke.',
    branchTitle: n => `Konsep: Vertakking #${n}`,
    branchFailed: 'Vertakking mislök',
    deleteFailed: 'Wisse mislök',
    archived: 'Gearchiveerd',
    archiveFailed: 'Archivering mislök',
    cwdChangeFailed: 'Werkmap wisselen mislök',
    cwdStagedTitle: 'Werkmap klaargezet',
    cwdStagedMessage: 'Herstart de desktop-backend om werkmapwizjigingen toe te passen op deze actieve sessie.',
    modelSwitchFailed: 'Model wisselen mislök',
    sessionExported: 'Sessie geëxporteerd',
    sessionExportFailed: 'Kós sessie neet exportere',
    imageSaved: 'Aafbeelding opgeslagen',
    downloadStarted: 'Download gestart',
    restartToUseSaveImage: 'Herstart OpenAmer Desktop om Aafbeelding opslaan te gebruike.',
    restartToSaveImages: 'Herstart OpenAmer Desktop om aafbeeldinge op te slaan'
  },
  errors: {
    genericFailure: 'Get is misgegan',
    boundaryTitle: 'Get is kepot in de interface',
    boundaryDesc: "De weergave trof 'n ónverwachte fout. Dien gesprekke en instellinge zeen veilig.",
    reloadWindow: 'Venster opnuuj laoje',
    openLogs: 'Logs aopene'
  },
  ui: {
    search: {
      clear: 'Zeuke wisse'
    },
    pagination: {
      label: 'paginering',
      previous: 'Vörig',
      previousAria: 'Gank nao veurige pagina',
      next: 'Volgende',
      nextAria: 'Gank nao volgende pagina'
    },
    sidebar: {
      title: 'Ziebalk',
      description: 'Tuunt de mobiele ziebalk.',
      toggle: 'Ziebalk omsjakele'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivo — display remoto rilevato (${reason}). L'accelerazione GPU è disabilitata per prevenire sfarfallii.`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-gateway is neet verbónje',
    sudoSendFailed: 'Kós sudo-wachwaord neet versture',
    secretSendFailed: 'Kós geheim neet versture',
    sudoTitle: 'Beheerderswachwaord',
    sudoDesc:
      "OpenAmer haet dien sudo-wachwaord nuuedig om 'n geprivilegieerde opdrach oet te veure. 't Wurt allein nao diene lokale agent gesjtuurd.",
    sudoPlaceholder: 'sudo-wachwaord',
    secretTitle: 'Geheim nuuedig',
    secretDesc: "OpenAmer haet 'n inloggegeve nuuedig om door te gaon.",
    secretPlaceholder: 'geheime waerde'
  },
  menu: {
    file: 'Bestand',
    view: 'Bekijken',
    agent: 'Agent',
    help: 'Hulp',
    newSession: 'Nieu sessie',
    settings: 'Instellingen',
    sidebar: 'Zijbalk',
    fileBrowser: 'Bestandbrowser',
    layoutEditor: 'Lay-out bewerker',
    skills: 'Vaardighede',
    cron: 'Geplande taken',
    profiles: 'Profiele',
    agents: 'Agente',
    artifacts: 'Artefacte',
    keybinds: 'Sneltoetsen',
    about: 'Over OpenAmer',
    search: 'Zeuke',
    language: 'Taal',
    theme: 'Thema',
    themeLight: 'Licht',
    themeDark: 'Donker',
    themeSystem: 'Systeem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent is klaor.',
          'Waoveer bouwe veer vandaag?',
          'Begin waoveer ge wilt.',
          'Ouch werkomgeving is mer ein prompt weg.',
          'Klaor as ge dat bis.'
        ],
        bodies: [
          'Stel ein vraog, plak ein foutmelding of verwies mich nao ein repo. Ich kin code laeze, tools gebroeke en dich helpe bie ’t oplevere.',
          'Beschrief de taak in dien eige weurd. Ich kies de juiste tools, leg mien plan oet en overleg mit dich veur riskante stappe.',
          'Smit ein bestaandsjpad, ein traceback of ein grof idee hie. Ich zuik ’t oet, stel volgende stappe veur en zorg dat alles weer trök te druje is.',
          'Zuik in ’t repo, bewirk bestande, draai tests en maak PR’s. Vertel mich ’t doel en ich regel de technische zake.',
          "Typ 'n taak, vraog of snippet. Ich herinner de sessie, citeer mien bronne en vraog 't es ich neet zeker bin."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ woa hacke we aan?',
          '*rek zich oet* klaor om te code, nya',
          'mrrp! nuuj sessie geopend',
          'staart omhoog, klauwe ingetrokke',
          'nyaaa~ OpenAmer rapporteert'
        ],
        bodies: [
          "Plak 'n bestand, pootj aan 'n bug of smiet mich 'n repo. Ich spring op falende tests en laot schoene diffs achter, nyan~",
          'Beschrief de taak. Ich patch, test en spin op dien PR. Veurzichtig - ich biet in ongebruukde imports!',
          "Gaef mich 'n doel en ich jaag 't door de codebase. Leest, bewirk, veurt oet - alles mit 'n trillende staart.",
          "Plak 'n fout of 'n plan. Ich debug wie ich jaag: stil, grondig, mit aaf en toe 'n zoomie.",
          "Zeg 't waord en ich lees dien bestande, veur dien tests oet en krul mich in diene branch mit 'n nette commit."
        ]
      },
      concise: {
        headlines: ['Klaor.', 'Wach op invoer', 'Gao.', 'Staon gereed', 'Dien zet'],
        bodies: [
          "Besjrief de taak. Ich doon 't.",
          'Plak code, foute of e doel. Korte antwoorde, snelle aanpassinge.',
          'Vraog. Ich lees bestenj, doon tests, sjik patches. Geen opvulling.',
          "Eine regel is genoeg. Ich breid allein oet es 't telt.",
          'Opdrach, vraog of bestandspad. Ich doon de res.'
        ]
      },
      creative: {
        headlines: [
          "E leeg repo, 'ne wachtende cursor",
          'Vars canvas, werme compiler',
          'Laot os get make',
          'Nuuj bestand, nuuj meugelikhede',
          'De muze is ingepatcht'
        ],
        bodies: [
          "Wat gaon v'r bouwe? Plak 'n idee, 'n half kepotte functie of 'n droom. Ich sjets 't in vorm.",
          "Gief mich 'n vonk - 'n functie, 'n herstructurering, 'n wild proefmodel - en ich maak d'r code van dae se kins draaie.",
          "Besjrief 't dink dat nog neet besteit. Ich haal teste, bestande en API's same in 'n werkend concept.",
          "Bring 'n bedoeling, neet 'n specificatie. V'r kenne snel 'n proefmodel make, later verfijne en de wereld in de kantliene hersjrieve.",
          "Zegk mich wat se najags. Ich mix veurbeelde opnuuj, pas fragmentjes aan en laat 'n nette commit achter."
        ]
      },
      helpful: {
        headlines: [
          'Klaor wienie se wils',
          'Wie kin ich vandaag helpe?',
          "Laote v'r beginne",
          'Zegk mich wat se nuudig höbs',
          'Hoi, hie is OpenAmer'
        ],
        bodies: [
          'Vraag mij om een repo te openen, tests te draaien, een bug te fixen, of een PR te maken. Ik zal de stappen met je doornemen.',
          'Wijs me op een bestand, plak een fout, of beschrijf wat je bouwt. Ik neem het vanaf daar.',
          'Probeer: bekijk mijn diff, voer de test suite uit, of leg deze functie uit. Vraag alles over je code.',
          "Ik kan bestanden bewerken, commando's uitvoeren, het web zoeken, en je door lastige bugs leiden. Beschrijf gewoon de taak.",
          'Deel een repo-pad of een vraag om te beginnen. Ik houd antwoorden duidelijk en link terug naar de bestanden die ik aanraak.'
        ]
      },
      hype: {
        headlines: [
          'LAAK OOK! KLAAR OM TE VERZENDEN!',
          'OPENAMER ONLINE. VEURUIT!',
          "Nieuwe sessie, oneindige W's",
          'ABSOLUUT GEDAAN',
          'Klaar. Zo klaar. Te klaar.'
        ],
        bodies: [
          'Plak die bug, die repo, die wilde feature-idee - I AM LOCKED IN. Schone diffs. Groene tests. NU.',
          "Laat je taak los en zie me werken. Bestanden gelezen, tests uitgevoerd, PR's geopend - we verliezen vandaag NIET, vriend.",
          'Breng de meest gekke bug die je hebt. Ik lees, patch, test, commit alsof mijn leven ervan afhangt. LAAK OOK.',
          'Beschrijf de taak. Ik blitz door bestanden, breek mislukte tests, en laat een commit die SLAPS. Ga ga ga.',
          'Kleine typfout of grote refactor - maakt niet uit. Ik verzend vandaag schone code. Noem de taak en laten we WERKEN.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! klaar om te helpen! (^_^)',
          'openamer-chan is hier! <3',
          'laten we samen coderen!! :3',
          'wacht op je wens~',
          'klaar en blij! (>.<)'
        ],
        bodies: [
          "plak een bug of een bestandspad en ik fix het super zacht. tests, diffs, PR's - allemaal met extra zorg! *sparkle*",
          'vertel me wat je maakt! ik hou van refactors, kleine helpers, en grote angstaanjagende repos allemaal (>w<)',
          'laat een fout, een doel, of een hele map los. ik maak het op met veel liefde en een schone commit-bericht!',
          'één taak tegelijk, netjes gedaan! ik kan tests draaien, bestanden patchen, en je repo weer gezellig maken <3',
          'zeg hallo of plak een stack trace! geen taak te klein, geen repo te verward. we lossen het samen op!'
        ]
      },
      noir: {
        headlines: [
          'Nog een repo, nog een regenachtige nacht',
          'De cursor knippert. Zo doen we ook.',
          'OpenAmer. Code-onderzoeker.',
          'Stille nacht, open prompt',
          'Geen zaak te klein'
        ],
        bodies: [
          'Vertel me wat er kapot is. Ik lees de bestanden, stof voor prints, en laat een diff op het bureau achter voor de ochtend.',
          'Je hebt een bug. Ik heb geduld en een terminal. Noem de zaak en ik werk eraan tot het praat.',
          'Plak de stack trace, het verdachte bestand, het alibi. Ik lees tussen de regels en kom terug met de waarheid.',
          'Elke bug laat een spoor achter. Geef me de repo en een aanwijzing - ik volg het, patch het, en sluit het bestand.',
          'Een typfout, een segfault, een hele rotte architectuur - geef me de sleutels. Ik breng schone tests terug.'
        ]
      },
      philosopher: {
        headlines: [
          'Coderen is vragen stellen. Vraag.',
          'Een knipperende cursor, een open geest',
          'Begin met een enkele vraag',
          'Overweeg de code, dan spreek',
          'De niet onderzochte repo is niet waard om te draaien'
        ],
        bodies: [
          'Wat voor probleem zit voor je? Beschrijf het, en we zullen het vorm, oorzaak, en oplossing onderzoeken.',
          'Elke bug is een vraag in een masker. Deel de jouwe; ik lees, redeneren, en kom terug met een antwoord - en een patch.',
          'Wat wil je bouwen, of begrijpen? Ik redeneren vanaf eerste principes, bewerken, en verifiëren met tests.',
          'Beschrijf het einde dat je zoekt. Ik volg het via bestanden, tests, en docs, en rapporteer wat ik onderweg vind.',
          'Deel een pad, een puzzel, of een principe. Ik traceer de logica, stel een wijziging voor, en rechtvaardig elke bewerking.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Klaar om de repo te zeilen',
          'OpenAmer aan het roer, arrr',
          'Wat is de taak, kapitein?',
          'Ankers los, toetsenbord klaar',
          'Yo ho! Wacht op orders'
        ],
        bodies: [
          'Noem je doel - een bug, een feature, een vervloekte test - en ik ga het achtervolgen, maat. Diffs voor plundering.',
          'Wijs me op de grafieken (de code) en ik patch de romp, vuurt de kanonnen (tests), hijs een schone PR.',
          'Plak een fout of een plan, jij schelpenkloot. Ik navigeer de stack trace en breng schatten terug: groene tests.',
          'Vertel me waar X de plek markeert. Ik lees, bewerk, en commit met de discipline van een goede bemanning, arrr.',
          'Gooi me een bug, een repo-pad, of een wilde idee. Ik plunder de docs en kom terug met werkende code.'
        ]
      },
      shakespeare: {
        headlines: [
          'Bid, welke taak breng je mee?',
          'Hark! OpenAmer staat klaar',
          'Wat nieuws van je repository?',
          'De scène is gezet, de cursor knippert',
          'Spreek, en ik zal handelen'
        ],
        bodies: [
          "Zègk dien fout, dien bestand, diene moeie test, en ich herstel 't mit 'n geleerde hand en 'n eerlik versjil.",
          "Num de code die dich plaogt. Ich lees, herzien en lever 'n sjone, zuvere correctie op.",
          "Laot dien stapelspoor of diene droom zeen. Ich gaon door bestande, drej tests en rapporteer in 't einvoudigste vers.",
          "Beschrief dien doel, beste menier of mevrouw. Dien takke waere gesnoeid, dien foute oet 't riek verbanne.",
          'Ein regel mit bedoeling is genoeg. Ich lees, ich pas aan, ich leg vast - en laot dien historie onberispelik.'
        ]
      },
      surfer: {
        headlines: [
          'Hé maat, wat is de taak?',
          'Golven zien zuver, klaor om te programmeren',
          'Hang tien bie de prompt',
          'Opgewonden om te helpen, bro',
          'Tijd is op, cursor blinkt'
        ],
        bodies: [
          "Laat 'n bestand, 'n fout, 'n felle stack trace vallen - ik ga er doorheen. Schone diff's, groene tests, geen wipeouts.",
          'Plak je repo-pad of de fout die je stoort. We gaan erin, fixen, eruit. Eenvoudig.',
          'Zeg me de vibe: feature, refactor, hotfix. Ik run tests, stuur de patch, en hou het mellow, brah.',
          'Groot fout? Klein typo? Volle rewrite? Gee gewoon aan. Ik pak de code, jij chillt met de rad commits.',
          'Noem de taak en we gaan. Ik lees, bewerk, test, en laat een commit soepeler dan een dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Les is in gang',
          'Wat leren we vandag?',
          'Klaar om je erdoor te leiden',
          "Breng me 'n vraag",
          'Laten we starten met de basis'
        ],
        bodies: [
          'Vraog euver eder bestandj, begrip of fout. Ich lèg oet woróm, neet allein de oplossing, en gif e oetgewirk veurbeeld.',
          "Plak code veur nao te kieke, 'ne bug veur te debuggen, of e begrip veur oet te pakke. Ich begeleid dich stap veur stap.",
          "Deel 't probleem. Ich splits 't op in deile, lèg eder deil oet, en zörg det se de volgende allein kins oplosse.",
          'Veer leze same de code, vinge de grondoorzaak, en boewe e mentaal model det se de volgende kier kins herbroeke.',
          "Num 't óngerwerp of plak 't fragment. Verwach oetlègke, diagramme in proza, en oefenvraoge."
        ]
      },
      technical: {
        headlines: [
          'Shell gekoppeld. Wacht op invoer.',
          'Agentlus inactief',
          'Klaor veur verzending',
          'Stdin aop',
          'Gereidsjappe geïnitialiseerd'
        ],
        bodies: [
          "Gif repo-paad, 'ne falende test of 'ne stacktrace. Gereidsjappe: fs, git, exec, search, patch, http.",
          "Stuur 'n opdrach om gereidsjapsoproepen te starte. Óngersteunt aanpassinge in meerdere bestenj, testruns, git-operaties en webophalinge.",
          'Voer taak in. Ik plan, roep tools aan, verifieer output. Logs strome inline; diffs teruggeveurd voor toepassing.',
          "Accepteert natuurlijke taal of gestructureerde commando's. Typisch proces: lees -> plan -> patch -> test -> rapport.",
          'Bestandsysteem, terminal, git, browser, zoeken. Beschrijf de wijziging; ik lever diffs en testoutput terug.'
        ]
      },
      uwu: {
        headlines: [
          'uwu klaar om te helpen!',
          'openamer-san is wachtend',
          '*klein toetsenbordgeluid*',
          'laten we dingen samen repareren!',
          'wacht op jouw commando!'
        ],
        bodies: [
          'plak een foutief bestand of een bug~ ik lees, patch, en test, allemaal met kleine voetafdrukken op de diff owo',
          'vertel me de taak, hoe klein ook, ik beloof schone commits en goede refactoren, nyuu~',
          'drop jouw foutbericht hier! ik vind de bug, repareer het, en weef een happy test suite achter me owo',
          'geef me een wegpad of een bug en ik zorg er voor uwu. kijk naar slechte code, vriendelijk voor jou~',
          "Ik kan tests doen, bestanden bewerken, en open pwease-wook PR's. Zeg gewoon 'da wowd', vriend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Wat gaan we vandaag verplaatsen?',
        'Wat is op jou gedachten?',
        'Wat moet OpenAmer bekijken?',
        'Waar moeten we beginnen?',
        'Wat heeft aandacht nodig?'
      ],
      bodies: [
        'Stuur een bug, branch, plan, of ruwe idee. Ik inspecteer de repo en maak het om in de volgende concrete stap.',
        'Breng de code, vraag, of vast stuk. Ik lees de ruimte voor veranderingen.',
        'Stuur de taak, mislukte pad, of half gevormd plan. Ik help het om te zetten in actie.',
        'Breng het probleem, doel, of bestand. Ik inspecteer eerst en houd de volgende stap concreet.',
        'Stuur de context die je hebt. Ik help het sorteren in een plan of een oplossing.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode is aan. Wat moeten we doen?',
        'Wat mót ${label} OpenAmer zeen?',
        '${label}-modus is klaor.',
        'Wat mót ${label} OpenAmer aanpakke?',
        'Woe mótte we beginne?'
      ],
      bodies: [
        "Sjik de taak, 't bestandj of 'n grove idée. Ik gebroek dien ingestèlde stöm en haaj 't werk in deze repo.",
        "Bring de context of 't vastgeloupe deil. Ik pas mich aan dien ingestèlde persoonlikheid aan.",
        "Sjik 't probleem, 't bestandj of 'n idée. Ik volg de persoonlikheid die se höbs ingestèld.",
        "Zèt de taak hie. Ik haaj 't werk in de repo.",
        'Gaef mich de context en ik antjwaord in ${label}-modus.'
      ]
    }
  }
})
