import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ln — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ln = defineLocale({
  settings: {
    gateway: {
      sshHostPickTitle: 'Hôte',
      sshHostPickDesc: 'Aliase ya hôte coming from `~/.ssh/config`, au Custom pour typing one.',
      sshUserTitle: 'Mpanze',
      sshUserDesc: 'Bofala = `~/.ssh/config` au mpanze woyoko.',
      sshUserPlaceholder: 'yo `~/.ssh/config`',
      sshPortTitle: 'Porti',
      sshPortDesc: 'Bofala = 22 au porti ya `~/.ssh/config`.',
      sshKeyTitle: 'Fayili ya identité',
      sshKeyDesc: 'Nzila ya kiyungi privé. Bofala = ssh-agent au `~/.ssh/config`.',
      sshOpenAmerPathTitle: 'Nzila ya OpenAmer (optional)',
      sshOpenAmerPathDesc: 'Nzila ek-complete ya openamer binary ya remote. Bofala = auto-detect.',
      sshOpenAmerPathPlaceholder: 'Yona mema',
      sshTestConnection: 'Bandekisha SSH',
      sshConnect: 'Koneksa',
      sshButtonsHint: 'Kokoya ekabolisho kokwecha lanshuiyo mosala. Koneksa reconnecte sikawa.',
      sshIncompleteHost: 'Banga hôte SSH oyo koyikola.',
      sshErrUnreachable: 'Ekotambwisa teyo hôte kati ya SSH. Checkiya hôte, porti, na réseau woyoko.',
      sshErrAuth:
        'Kozwa nzela ya SSH elongaki. Tyá clé na yo na ssh-agent (ssh-add) to tyá IdentityFile na ~/.ssh/config — OpenAmer esalaka ssh na ndenge ya kozanga kosolisa moto.',
      sshErrHostKey:
        'Clé ya host EBONGWANI banda connexion na yo ya suka. Talá ete yango ezali normal, sima salá ssh-keygen -R <host> mpe kangana lisusu.',
      sshErrNotInstalled:
        'OpenAmer etali te na remote host. Tiela yango (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) to tiela yango nzela ya OpenAmer.',
      sshErrPlatform:
        'Plateforme distante non prise en charge. Le mode SSH de OpenAmer Desktop prend en charge les hôtes distants Linux, macOS et Windows.',
      sshErrTimeout: 'Connexion SSH a expiré. Le hôte est peut-être inaccessible ou en veille.',
      sshErrUpdateRequired: 'Misa à jour OpenAmer na hôte ya remote avant de vous connecter avec Desktop SSH.',
      sshErrUnknown: 'Échec de la connexion SSH.',
      loading: 'Ko pakisa paramɛtriz ya passerelle...',
      unavailableTitle: 'Paramɛtriz ya passerelle ezalangi',
      unavailableDesc: 'Pont IPC ya desktop te ezalangi paramɛtriz ya passerelle.',
      title: 'Kɔngɛla passerelle',
      envOverride: 'Koboya ya env',
      intro:
        'OpenAmer Desktop bandaka passerelle ya lokal na nzete mokuse. Use passerelle yaremote oyo elingi bɛsɛ eloko OpenAmer backend oyo ekalaka na mashine mosala na kɔngɛla ya proxy oyo teki mot trust. Ponɲoma profili ya lɛndɔ alɔkɛ ya kotyisa motɔmɔ oyo mos.',
      appliesTo: 'Ekelɛ na',
      allProfiles: 'Profili nyonso',
      defaultConnection: 'Kɔngɛla ya defɔlti na profili nyonso oyo ezalaki na koboya oyo ya es.',
      envOverrideTitle: 'Mitindo ya env esiti sesyon ya desktop oyo adi.',
      envOverrideDesc:
        'Bikisa OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN mba kota paramɛtriz oyo ka te nsima.',
      modeTitle: 'Mode ya kɔngɛla',
      localTitle: 'Passerelle ya lokal',
      localDesc: 'Bandanga backend ya OpenAmer ya prive na localhost. Oyo mosi mokuse na ekalaka offline.',
      inheritTitle: 'Use passerelle ya defɔlti',
      inheritDesc: 'ƈopa koboya ya profili oyo na kɔngɛla ya defɔlti.',
      remoteTitle: 'Passerelle ya remote',
      remoteDesc: 'Kɔngɛla yoko ya desktop na backend ya OpenAmer ya remote.',
      remoteAuthHint:
        'Ba gateway ya hosted basalelaka OAuth to kombo mpe password; ba self-hosted bakoki kosalela session token.',
      cloudDesc:
        'Kokota mbala moko na OpenAmer Cloud mpe pona ba agents oyo ezali na compte na yo — URL ya kopaste ezali te.',
      cloudSignIn: 'Kɔngɛla na OpenAmer Cloud',
      cloudSignedIn: 'Oko kɔngɛlaki na OpenAmer Cloud',
      cloudNeedsSignIn: 'Kɔngɛla na OpenAmer Cloud mba komona agɛnti oyo kati na kɔnti na yo.',
      cloudSignedInDesc: 'Oko kɔngɛlaki. Ponɲoma agɛnti ya lɛndɔ; sesyon yangoma na yoyo mpako.',
      cloudAgentsTitle: 'Agɛnti na yo',
      cloudOrgPickerTitle: 'Ponɲoma ɔganizasyon',
      cloudOrgSelect: 'Ponɲoma',
      incompleteSignInTest: 'Enteri URL ya remote moko kota moninga liboso ya kotonga.',
      incompleteTokenTest: 'Enteri URL ya remote moko tokeni ya sesioni liboso ya kotonga.',
      enterUrlFirst: 'Enteri URL ya remote liboso.',
      restartingTitle: 'Koneksyon ya gateway ezrestarti',
      savedTitle: 'Paramètre ya gateway babangi',
      restartingMessage: 'OpenAmer Desktop ekobongama lisusu na paramètre babangi — shell eshikala polé.',
      savedMessage: 'Babangi moko ya restart eli mosusu.',
      reachableTitle: 'Gateway ya remote ezwaniki',
      signedOutTitle: 'Moninga esilimi.',
      signedOutMessage: 'Sesioni ya gateway ya remote esopokoli.',
      failedLoad: 'Kotanga paramètre ya gateway esaluki.',
      signInFailed: 'Kota moninga esaluki.',
      signOutFailed: 'Kokota moninga esaluki.',
      testFailed: 'Kotonga gateway ya remote esaluki.',
      applyFailed: 'Kopekola paramètre ya gateway esaluki.',
      saveFailed: 'Kobimisa paramètre ya gateway esaluki.',
      sshTitle: 'Konekta via SSH',
      sshDesc:
        'OpenAmer ebongami na remote via SSH moko ya tunneliya na app oyo — solo ya koboma to bomoko to exponi moto. Ebandi SSH ya clé eshingi na hosti.',
      sshTrustHint: "Clé ya hosti ya liboso ezalingi moko ya kondisa; shin'a eshingi ekobanza.",
      sshHostTitle: 'Hosti',
      sshHostDesc: 'user@host, to moko ya aliasi Host originate ~/.ssh/config.',
      sshHostPick: 'Epona hosti…',
      sshHostCustom: 'Kisusu (enteri nende)…',
      cloudOrgChange: 'Badisa õganizasyon',
      cloudLoadingAgents: 'Kotikisa agente yo…',
      cloudNoAgents: {
        before: 'Awa nzete agente yo konti nionso. Sala moko ya agente na',
        linkText: 'OpenAmer pɔrtal',
        after: ', nsima monanga bilei.'
      },
      cloudRefresh: 'Monanga bilei',
      cloudConnect: 'Kanga',
      cloudConnecting: 'Kikanga…',
      cloudDiscoverFailed: 'Toki te kozonga agente ya OpenAmer Cloud',
      cloudConnectFailed: 'Toki te ekangisa na agente oyo',
      cloudSignInFailed: 'Koyoma te esalwisi na OpenAmer Cloud',
      cloudSignedOutTitle: 'Osotwi na OpenAmer Cloud',
      cloudSignedOutMessage: 'Seyon ya OpenAmer Cloud ekabolwisi.',
      cloudConnectedTitle: 'Eyangisami',
      cloudConnectedPill: 'Eyangisami',
      cloudAgentProvisioning: 'Kobongola…',
      remoteUrlTitle: 'URL ya mosusu',
      remoteUrlDesc:
        'URL fotowe ya serverye ya tableau de bord ya mosusu. Prefiks dalongi ekwelamawa, oyo naboni /openamer.',
      probing: 'Eketeke boniseli ya poso oyo…',
      probeError: 'Teki te yeba poso oyo yetu. Kontrola URL — metode ya boniseli eyakotambwisa ntanga poso ekopondo.',
      signedIn: 'Oyomi',
      signIn: 'Yoma',
      signOut: 'Soya',
      authTitle: 'Boniseli',
      authSignedInPassword: 'Poso oyo ezwisi lolomɔti mokosi mot de passe. Oyomi; seyon mpiko oyo monanga autɔmatik.',
      authSignedInOauth: 'Poso oyo ezwisi OAuth. Oyomi; seyon mpiko oyo monanga autɔmatik.',
      authNeedsPassword:
        'Poso oyo ezwisi lolomɔti mokosi mot de passe. Yoma mba oyo polongo aplikasyon ya desktop oyo.',
      tokenTitle: 'Tokɛn ya seyon',
      tokenDesc:
        'Tokɛn ya seyon ya tableau de bord oyo ekosalamisama na REST mpe WebSocket. Seya tupu mba ukambo tokɛn oyo ekabombwisi.',
      savedToken: 'Bamboyi',
      pasteSessionToken: 'Bimisa tokɛn ya seyon',
      testRemote: 'Yekesela poso ya mosusu',
      saveForRestart: 'Bamboya mba elandano',
      saveAndReconnect: 'Bamboya mpe yekangisa',
      diagnostics: 'Bopeye',
      diagnosticsDesc: 'Ezarolo desktop.log na mɔnajɛ ya mikɔngolo yo — ns useful ntanga poso esalwisi ntango.',
      openLogs: 'Sala mikɔngolo',
      incompleteTitle: 'Poso ya mosusu ekotombwisa',
      incompleteSignIn: 'Banga URL ya mosusu mpe yoma ofu na kozongwisa na mosusu.',
      incompleteToken: 'Banga URL ya mosusu mpe tokɛn ya seyon ofu na kozongwisa na mosusu.',
      profileConnection: profile =>
        `Yhteyttä käytetään vain, kun ”${profile}” on aktiivinen profiili. Valitse 'Käytä oletusgatewayta' poistaaksesi tämän määrityksen.`,
      cloudTitle: 'Lipata ya OpenAmer',
      cloudSignInTitle: 'Lipata ya OpenAmer',
      cloudOrgRole: role => `Rooli: ${role}`,
      cloudConnectedTo: name => `Yhdistetty kohteeseen ${name}.`,
      cloudStatusLabel: status => `Ezalela: ${status}`,
      signInWith: provider => `Kirjaudu sisään tunnuksella ${provider}`,
      authNeedsOauth: provider =>
        `Tämä gateway käyttää OAuthia. Kirjaudu sisään tunnuksella ${provider} valtuuttaaksesi tämän työpöytäsovelluksen.`,
      existingToken: value => `Nykyinen token ${value}`,
      connectedTo: (baseUrl, version) => `Yhdistetty kohteeseen ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Tavoitettavissa: ${host} (${platform}) — OpenAmer löytyi`
    },
    keys: {
      loading: 'Chargement des clés API et des identifiants...',
      failedLoad: 'Échec du chargement des clés API',
      empty: 'Rien n’est encore configuré dans cette catégorie.'
    },
    mcp: {
      loading: 'Chargement des serveurs MCP...',
      failedLoad: 'Échec du chargement de la configuration MCP',
      nameRequiredTitle: 'Nom requis',
      nameRequiredMessage: 'Donnez à ce serveur MCP une clé de configuration.',
      objectRequired: 'La configuration du serveur doit être un objet JSON',
      invalidJson: 'JSON MCP invalide',
      saveFailed: 'Échec de l’enregistrement',
      removeFailed: 'Échec de la suppression',
      gatewayUnavailableTitle: 'Passerelle indisponible',
      gatewayUnavailableMessage: 'Reconnectez la passerelle avant de recharger MCP.',
      reloadedTitle: 'Outils MCP rechargés',
      reloadedMessage: 'Les nouveaux schémas d’outils s’appliquent aux prochains tours.',
      reloadFailed: 'Reloadi ya MCP esaluki.',
      savedTitle: 'Sèrvèr MCP babangi',
      newServer: 'Sèrvèr ya moka',
      reload: 'Reloadi MCP',
      reloading: 'Ezreloadi...',
      emptyTitle: 'Tingi sèrvèr MCP',
      emptyDesc: 'Yekisa sèrvèr stdio to HTTP moko ya exponi bongo ya MCP.',
      disabled: 'Esangisi',
      editServer: 'Edeta sèrvèr',
      name: 'Nom',
      serverJson: 'JSON ya sèrvèr',
      remove: 'Kupungula',
      saveServer: 'Bimisa sèrvèr',
      test: 'Tonga koneksyon',
      testing: 'Etonga...',
      testFailed: 'Koneksyon esaluki',
      tabServers: 'Sèrvèr',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Katalogo MCP ezali...',
      catalogLoadFailed: 'Katalogo MCP ekotinda komonisa',
      catalogEmpty: 'Bozali katalogo teyomo.',
      catalogInstalled: 'Ebimisami',
      catalogEnabled: 'Ebafuki',
      catalogNeedsInstall: 'Ebosangi kompila',
      catalogInstall: 'Bimisa',
      catalogInstalling: 'Ezimisami...',
      catalogEnvRequired: 'Yaza bikalu oyo ebisangi oyo bamisi.',
      statusConnecting: 'Kotambwisa…',
      statusNeedsAuth: 'Ebosangi identite',
      statusError: 'Bobongisi',
      statusOff: 'Ekasale',
      allServers: 'Baserveyi nyonso',
      authenticatedTitle: 'Identite ekotanaki',
      waitingForBrowser: 'Ezalansela browser…',
      authenticate: 'Yekola identite',
      unsavedConnect: 'Ezala teyo sala — sala `mcp.json` bongwisa.',
      noOutput: 'Mokanda teyomo.',
      savedMessage: name => `${name} ekosalema nsima ya kozongisa MCP.`,
      testOk: count => `Ekangami — bisaleli ${count}${count === 1 ? '' : 's'} ezali`,
      enableServer: name => `Ota käyttöön ${name}`,
      disableServer: name => `Poista käytöstä ${name}`,
      serverEnabled: name => `${name} efungwami — ekosalema na bafanda ya sika.`,
      serverDisabled: name => `${name} ekangami — ekosalema na bafanda ya sika.`,
      toggleFailed: name => `Kytkeminen epäonnistui ${name}`,
      catalogInstallStarted: name => `Asennetaan ${name}... vaikuttaa uusiin istuntoihin asennuksen jälkeen.`,
      catalogInstallFailed: name => `Asennus epäonnistui ${name}`,
      catalogEnvPrompt: name => `${name} esengi makambo ya kokɔta`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} epelisami`,
      authenticatedMessage: (server, count) => `${server}: bisaleli ${count}`,
      enableTool: tool => `Ota käyttöön ${tool}`,
      disableTool: tool => `Poista käytöstä ${tool}`
    },
    closeSettings: 'Seka matendo',
    exportConfig: 'Tolinga config',
    importConfig: 'Lisá config',
    resetToDefaults: 'Kola liboso',
    resetConfirm: 'Kola matendo yá kóla lisusu ya OpenAmer?',
    exportFailed: 'Tolinga likayó',
    resetFailed: 'Kola likayó',
    nav: {
      providers: 'Banakoliste',
      providerAccounts: 'Mokonzi',
      providerApiKeys: 'Lisusu ya API',
      providerCustomEndpoints: 'Mokili ya Bayibanga',
      gateway: 'Lisolo',
      apiKeys: 'Mibale na Makasi',
      keybinds: 'Kosa taba',
      keysTools: 'Mibale',
      keysSettings: 'Lisolo la misá',
      archivedChats: 'Chats ya Bisilo',
      about: 'Ya Basí',
      billing: 'Lisolo la kweka',
      notifications: 'Awali',
      plugins: 'Mibale taba',
      mcp: 'MCP',
      groups: {
        chat: 'Masolo mpe biyano',
        connect: 'Nzela mpe bafungola',
        behavior: 'Ezaleli',
        surface: 'Lifungola',
        system: 'Sistɛmɛ'
      },
      appearanceViews: {
        display: 'Bomonisi',
        language: 'Lokota',
        pet: 'Moningá',
        theme: 'Motindo'
      },
      modelViews: {
        main: 'Modɛ́lɛ ya liboso',
        fallback: 'Bamodɛ́lɛ ya nsima',
        auxiliary: 'Bamodɛ́lɛ ya lisalisi',
        subagents: 'Baagɛ́nɛ ya nse',
        moa: 'Mokangano ya baagɛ́nɛ'
      }
    },
    plugins: {
      title: 'Mibale taba ya Desktop',
      blurb:
        'Lisolo taba ya UI ebondi na build auwa liboso ya desktop-plugins (OpenAmer). Kukulila liboso lisaloki na moto na biso balingana.',
      openFolder: 'Lisolo ya Mibale taba',
      rescan: 'Lisolo taba',
      reveal: 'Kwisa ya likambo mu manager',
      enable: 'Kweka',
      disable: 'Kota',
      failed: 'Mokili',
      empty: 'Plogini ya bureau te yango moko.',
      kinds: {
        bundled: 'Ebundled',
        disk: 'Pai disque',
        runtime: 'Na runtime'
      },
      count: n => `${n} etiami`,
      manage: 'Kogela ba plugin ya agent'
    },
    notifications: {
      title: 'Bitangami',
      intro:
        'Bitangami asili ya bureau, mosusu na toast-app. Oyo ezali na kila ekoloma — kila ordinateur enso ezali na mikolo yake.',
      enableAll: 'Yoba bitangami',
      enableAllDesc: 'Bouton principal. Zongola oyo ntungo mokolo ya bitangami oyo nyonso.',
      focusedHint: 'Bitangami ya kamba bifongola kaka OpenAmer ezali na mboko.',
      kinds: {
        approval: {
          label: 'Mokana ya approve',
          description: 'Baamusi ekoya mokana oyo approve wala reject.'
        },
        input: {
          label: 'Mokana ya kotanga',
          description: 'OpenAmer atondiki moninga wala ekesela mot de passe wala secret.'
        },
        turnDone: {
          label: 'Jibu lisusu',
          description: 'Nzembo ekamelaki OpenAmer ezali na mboko.'
        },
        turnError: {
          label: 'Nkeke',
          description: 'Nzembo esimisaki na error.'
        },
        backgroundDone: {
          label: 'Mekasa ya mboko esimisiki',
          description: 'Komanda ya terminal ya background esekola.'
        },
        credits: {
          label: 'Alerte za krediti',
          description: 'Access ya krediti esimbarisi pe esekola.'
        }
      },
      test: 'Tinda notification ya test',
      testTitle: 'OpenAmer',
      testBody: 'Notifications zuko.',
      testSent:
        'Test otindwa. Soko eloko echosalema, chima permissions za notifications za OS na Focus/Do Not Disturb.',
      testUnsupported: 'Sistema eyi te supporti notifications ya native.',
      completionSoundTitle: 'Sono ya kumala',
      completionSoundDesc: 'Ezimbaka mboso ya agent esala. Selecta preset pe previza yango hapa.',
      completionSoundPreview: 'Previza'
    },
    sections: {
      model: 'Modèle',
      chat: 'Mbeli',
      appearance: 'Apareyans',
      workspace: 'Espace ya travail',
      safety: 'Bobongisi',
      memory: 'Mbaso & Mokote',
      voice: 'Bombo',
      advanced: 'Avansi'
    },
    searchPlaceholder: {
      about: 'Kota OpenAmer Desktop',
      config: 'Pakisa settings...',
      gateway: 'Connexion ya Gateway...',
      keys: 'Pakisa tufa za API...',
      mcp: 'Pakisa serveurs MCP...',
      sessions: 'Pakisa sesyons ya archive...'
    },
    modeOptions: {
      light: {
        label: 'Mwanga',
        description: 'Surfaces za desktop za kongala'
      },
      dark: {
        label: 'Nokanda',
        description: 'Espace ya travail ya bonde ya mwanga komoya'
      },
      system: {
        label: 'Système',
        description: 'Kondza na apareyans ya OS.'
      }
    },
    appearance: {
      title: 'Apareyans',
      intro:
        'Preference zalle zya kolesa za desktop. Mode eli kongala; ndenge eli paleti ya accent na style ya surface ya mbeli.',
      colorMode: 'Mode ya mboko',
      colorModeDesc: 'Salula mode ya mboko ya fixe pe oyo OpenAmer akosala na paramètre ya système.',
      toolViewTitle: 'Kolesa ya Tool Call',
      toolViewDesc: 'Product ekombami payloads ya tools; Technical eyonsi input/output complet.',
      uiScaleTitle: 'Scale ya UI',
      translucencyTitle: 'Transparence ya fenêtre',
      translucencyDesc: 'Winobe mobimba oyo desktop ikotamboma. macOS na Windows pe kaka.',
      backdropTitle: 'Mbande ya maloba',
      backdropDesc: 'Eloko ya statwè oyo ile eye mbande ya maloba.',
      embedsTitle: 'Embèdè li an lînda',
      embedsDesc:
        'Ba previews ya kitoko ekɔtaka uta na ba sites ya bato misusu (YouTube, X, …). Tuna elakisaka esika ya kokutana tii okopesa nzela na moko moko; Ntango nyonso ekɔtisaka yango automatiquement; Kokanga etikaka ba liens ya pete.',
      embedsAsk: 'Kibali',
      embedsAlways: 'Mbala',
      embedsOff: 'Bofunda',
      product: 'Mosala',
      productDesc: 'Moyo mosala oyo ezanzani mpe ba mpande moke.',
      technical: 'Teknisiki',
      technicalDesc: 'Kotanga argumenti ya lisusu oyo ezali brut, résultat, na bolingo nini.',
      themeTitle: 'Mokandé ya lokola',
      themeDesc: 'Mikandé ya bureau kaka. Mmode oyo esalami ezali likita.',
      installTitle: 'Kotenga tokei VS Code',
      installDesc:
        'Kopaste ID ya extension Marketplace (ex. dracula-theme.theme-dracula) mpo ya kongola mokandé ya lokola yanga na mikandé ya bureau.',
      installButton: 'Kotenga',
      installing: 'Kotenga…',
      installError: 'Tokotela kotenga mokandé oyo.',
      removeTheme: 'Removing mokandé',
      importedBadge: 'E importeri',
      pet: {
        title: 'Mbwawa',
        intro:
          'Zwa mwa moke ya animated petdex oyo ekotambola na OpenAmer — ekoluka soki tools ezali kosala, ekosepela soki esali malamu, mpe ekokitisa motema soki ezali na erreur.',
        restartHint:
          'Ba Pets esengeli restart ya noki — app oyo ezali kotambola ebandaki liboso ya feature oyo ebakisamaki. Kobima mpe kofungola OpenAmer lisusu, sima zonga awa.',
        on: 'Bongo',
        off: 'Bofunda',
        scaleTitle: 'Bocale',
        scaleDesc: 'Bongola bocale ya mbwawa oyo ewangwisi. Emakaka na nzete nyonso.',
        roamTitle: 'Kwandawanda',
        roamDesc: 'Tika mbwawa ayambwanda motungu na yanga esala awu.',
        chooseTitle: 'Pona mbwawa',
        chooseDesc: 'Kopona moko ekotenga yanga (soki esengami) mpe emosala.',
        searchPlaceholder: 'Seek mbwawa…',
        unreachable: 'Tokotela kokota galeri ya petdex. Verifier connexion ya yo mpe songa kofungu page oyo.',
        installedTag: 'Etengami',
        generatedTag: 'Egeneré',
        deleteBody: 'Erasing mbwawa na permanansi — tokotela atengena yanga.',
        deleteConfirm: 'Fasure',
        renameTitle: 'Bongola nini ya mbwawa',
        renamePlaceholder: 'Bongola nini ya mbwawa',
        renameSave: 'Bongoya',
        noneAvailable: 'Akozo te moka balingi baye boko ntoki ngala.',
        turnOnFailed: 'Ekoke lisusu kokatola moka.',
        turnOffFailed: 'Ekoke lisusu kozimisa moka.',
        noMatch: query => `Ei lemmikkejä, jotka vastaavat hakua "${query}".`,
        countCapped: (cap, total) => `Näytetään ${cap} / ${total} — kirjoita rajataksesi tuloksia.`,
        count: n => `${n} nyama ya ndako${n === 1 ? '' : 's'}.`,
        uninstall: name => `Poista asennus ${name}`,
        delete: name => `Poista ${name}`,
        deleteTitle: name => `Poistetaanko ${name}?`,
        rename: name => `Nimeä uudelleen ${name}`,
        exportPet: name => `Bimisa ${name}`,
        adoptFailed: slug => `Ei voitu adoptoida ${slug}`,
        uninstallFailed: slug => `Asennuksen poisto epäonnistui ${slug}`,
        renameFailed: slug => `Nimeäminen epäonnistui ${slug}`,
        exportFailed: slug => `Vienti epäonnistui ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Skaalaa tekstiä ja ohjaimia koko sovelluksessa. Cmd/Ctrl sekä +, - ja 0 toimivat myös. Nykyinen: ${percent}%.`,
      embedsReset: (count: number) => `Zongisa ${count} oyo endimami ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Tallennettu profiilille ${profile} — jokainen profiili säilyttää oman teemansa.`,
      installPlaceholder: 'mobimisi.bobakisi',
      installed: name => `Asennettu ”${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Vert néon likoló ya moindo — esika ya ba commande ya matrice',
        ember: 'Motane ya mɔtɔ mpe bronze — ambiance ya kobimisa bibende',
        midnight: 'Bleu-violet ya mozindo na accents ya malili',
        mono: 'Gris ya pɛto — ya moke mpe ya kokangama',
        openamer: 'Neutres ya verre na accents ya bulu ya OpenAmer',
        'openamer-2026': 'Ba gris ya neutre, bikela pene na noir, compositeur ya pilule — standard ya 2026',
        slate: 'Bleu slate ya malili — thème ya développeur ya concentration',
        'openamer-2027': 'Papier ya mboka ya mbongo, obsidian ya mwe, motema ya bulu ya mwe — standard ya 2027'
      },
      themeSearchPlaceholder: 'Luka ba thèmes na yo to VS Code Marketplace…',
      themeMarketplaceTag: 'Longwa na VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Burea',
      versionUnavailable: 'Version ekoki',
      updates: 'Miseso',
      checkNow: 'Tala nafulani',
      checking: 'Tatala…',
      seeWhatsNew: 'Tala mopesi',
      updateNow: 'Misa nafulani',
      releaseNotes: 'Kotoba ya version',
      onLatest: 'Oyo miti version moko.',
      installing: 'Version moko baye installation.',
      cantUpdate: 'Build oyo ekeke ko misa versionWake ne ye nkanda ya app.',
      cantReach: 'Toki server ya miseso te.',
      tapCheck: 'Peta "Tala nafulani" mpo tala miseso.',
      justNowSuffix: '· koka minsi',
      automaticUpdates: 'Miseso ya automatique',
      automaticUpdatesDesc: 'OpenAmer etala miseso na automatique na nzembo oyo emonisi yo bana version esengeli.',
      never: 'lisusu te',
      justNow: 'koka minsi',
      version: value => `Lolenge ${value}`,
      updateReady: count => `Bobongisi ya sika ezali pene (${count} mbongwana${count === 1 ? '' : 's'} ezali kati).`,
      lastChecked: age => `Tarkistettu viimeksi ${age}`,
      branchCommit: (branch, commit) => `Haara ${branch} · Commit ${commit}`,
      minAgo: count => `Eleki miniti ${count}`,
      hoursAgo: count => `Eleki ngonga ${count}`,
      daysAgo: count => `Eleki mikolo ${count}`
    },
    config: {
      none: 'Noki te',
      noneParen: '(noki te)',
      builtinOnly: 'Ya lotoko pe',
      notSet: 'Eteki te',
      commaSeparated: 'Baliso oyo esepareyi na koma',
      loading: 'Configuration ya OpenAmer ekotanga…',
      emptyTitle: 'Loka te ya configuration',
      emptyDesc: 'Section oyo etikala ya paramètre te.',
      failedLoad: 'Paramètres ekotanga te',
      autosaveFailed: 'Autosave ekotanga te',
      imported: 'Configuration ekotambwisa',
      invalidJson: 'JSON ya configuration invalide',
      keepAwakeTitle: 'Bongoya kompita to moninga',
      keepAwakeDesc:
        'Sala mosala oyo etalala koba to moninga oyo ekotambwisa na fulu, koba mise oyo ekotambwisa na kokima. Écran ekotambwisa komo koka te.'
    },
    credentials: {
      pasteKey: 'Kopola ki',
      optional: 'Obligatoire te',
      enterValueFirst: 'Bongoya valeur liboso.',
      couldNotSave: 'Ekoke lisusu kokunda credential.',
      remove: 'ƈopa',
      getKey: 'Bolanga miyɔkeyi',
      saving: 'Ko katoma',
      pasteLabelKey: label => `Liitä ${label}-avain`
    },
    envActions: {
      credentialActions: 'Akɔsi ya kredensial',
      manageInKeys: 'Yekola na miyɔkeyi API',
      docs: 'Bakasɛ',
      hideValue: 'Epona motombi',
      revealValue: 'Monisa motombi',
      replace: 'Susa',
      set: 'Bongya',
      clear: 'Pɨsa',
      actionsFor: label => `Toiminnot kohteelle ${label}`
    },
    model: {
      loading: 'Configuration ya modeli ezali...',
      appliesDesc: 'Ekolimisa sesioni mpya. Bopanga modeli na composer mokanda modeli oyo eyangwisi etambululu.',
      provider: 'Mopesi',
      model: 'Modɛli',
      applying: 'Ekopandisi...',
      defaultsLabel: 'Beti bya bobandusu',
      reasoning: 'Loyekolo',
      reasoningOff: 'Ekasale',
      defaultsFailed: 'Koyekola beti ya modeli ekotinda',
      auxiliaryTitle: 'Modɛli bya kosunga',
      resetAllToMain: 'Longolola nyonso na modeli principal',
      auxiliaryDesc: 'Mekasa ya likusu ebandaka na modeli principal. Panga modeli monoke oyo ekosangi oyo bopanga.',
      setToMain: 'Bongya na modeli principal',
      change: 'Bongwisa',
      autoUseMain: 'Kwa automatic · boleka modeli principal',
      providerDefault: '(beti ya mopesi)',
      fallbackAdd: 'Yekola modɛli ya sikiso',
      fallbackEmpty: 'Modɛli ya sikiso teyomo — modɛli ya bobandusu ebpongisami soki ekotinda.',
      notInCatalog: 'teyo na liste ya modɛli ya mopesi — appel esakisa modɛli ya sikiso.',
      tasks: {
        vision: {
          label: 'Boniso',
          hint: 'Analyse ya buli'
        },
        web_extract: {
          label: 'Ekstraction ya web',
          hint: 'Kusummary ezasi ya peji'
        },
        compression: {
          label: 'Kompreso',
          hint: 'Kondense konteksti'
        },
        skills_hub: {
          label: 'Hub ya skills',
          hint: 'Lokutu ya skill'
        },
        approval: {
          label: 'Bokandali',
          hint: 'Bokandali intelligent automatiki'
        },
        mcp: {
          hint: 'Envoyi ya boka ya MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kokota titré',
          hint: 'Titré ya seso'
        },
        curator: {
          label: 'Mongeli',
          hint: 'Revizyo ya usage ya skill'
        }
      },
      moaDesc:
        'Bongisa ba presets oyo bazali na nkombo mpe ekomonanaka lokola ba modèles na nse ya fournisseur Mixture of Agents. Mokaboli ezali modèle oyo esalaka - ezali kosala etap nyonso ya boucle ya ba outils mpe ntalo ya mingi ya exécution efutamaka na fournisseur na yango.',
      staleAux: (count, names, provider) =>
        `${count} mosala ya lisalisi ${count === 1 ? '' : 's'} (${names}) ezali kaka kosalema na ${provider}, kasi na modèle na yo ya liboso te.`,
      otherProviders: 'ba fournisseurs mosusu',
      setDefault: 'Tia par défaut',
      addPreset: 'Bakisa preset',
      addReference: 'Bakisa modèle ya référence',
      aggregator: 'Mokaboli'
    },
    providers: {
      connectAccount: 'Kokota kote ya mbongo',
      haveApiKey: 'Wana API key kende?',
      intro:
        'Kokota na subscription — API key nocombo. OpenAmer etandala proseso ya kokota na browser, hapa kati na aplikasyon.',
      connected: 'Kokotami',
      collapse: 'Fungba',
      connectAnother: 'Kokota provider mosusu',
      otherProviders: 'Provider mosusu',
      disconnect: 'Kipanza',
      disconnectInTerminal: 'Kipanza (ekekesza komande ya kipanziya na terminali)',
      removedTitle: 'Mbongo kipanziwi',
      noProviderKeys: 'Noki provider API key ezali.',
      searchKeys: 'Loko providers…',
      noKeysMatch: 'Noki provider teyo loloko na moto.',
      localEndpoint: {
        title: 'Endpoint local / ya kizige',
        description:
          'Bondisa OpenAmer na endpoint nokosi oyo ekotambwisa na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, nk.).'
      },
      loading: 'Boload providers...',
      removeConfirm: provider => `Poistetaanko ${provider}?`,
      removeExternalGeneric: provider => `${provider} etambwisami na CLI na yango moko — longola yango kuna.`,
      removeKeyManaged: provider => `${provider} ebongisami na fungola ya API. Longola yango na Bafungola ya API.`,
      removeTerminalConfirm: (provider, command) =>
        `Katkaistaanko yhteys ${provider}? Tämä suorittaa komennon "${command}" terminaalissa tunnisteiden tyhjentämiseksi.`,
      removeTerminalRunning: provider => `Suoritetaan ${provider}-yhteyden katkaisua terminaalissa…`,
      removedMessage: provider => `${provider} elongolami.`,
      failedRemove: provider => `Poistaminen epäonnistui ${provider}`
    },
    sessions: {
      loading: 'Boload seso oyo batimbi…',
      archivedTitle: 'Seso oyo batimbi',
      archivedIntro:
        'Ba chat ya archived efutami na sidebar kasi ba message nyonso ezali. Pesa Ctrl/⌘-click na chat moko na sidebar mpo okitisa yango na archive.',
      emptyArchivedTitle: 'Noki seso oyo batimbi',
      emptyArchivedDesc: 'Tinda seso oyo bompone kino.',
      unarchive: 'Sonta seso',
      deletePermanently: 'Fukuta permanant',
      restored: 'EsONGolami',
      autoArchiveTitle: 'Tinda automatiki bokatali oyo bayebana',
      autoArchiveDesc:
        'Kobombisa masolo oyo otalaki te pene na tango. Masolo ya kokangama ebombisamaka te, mpe eloko moko ebomisamaka te — masolo ya kobombama ekendaka kaka awa.',
      autoArchiveDaysLabel: 'Bombisa sima ya',
      autoArchiveDaysUnit: 'mikolo ya kozala na mosala te',
      autoArchiveFailed: 'Kobongisa kobombisa otomatiki elungaki te',
      defaultDirTitle: 'Dosie ya proje ya ebandeli',
      defaultDirDesc:
        'Masesio ya sika ebandaka na dosie oyo soki oponi mosusu te. Tiká yango na pamba mpo na kosalela dosie ya ndako na yo.',
      defaultDirUpdated: 'Dosie ya proje ya ebandeli ebongisami — bandá lisolo ya sika (Ctrl/⌘+N) mpo esalela.',
      change: 'Bongola',
      choose: 'Pona',
      clear: 'Limbisa',
      notSet: 'Etyami te',
      failedLoad: 'Kofungola masesio ya kobombama elungaki te',
      unarchiveFailed: 'Kobimisa na archive elungaki te',
      deleteFailed: 'Kolimwisa elungaki te',
      updateDirFailed: 'Kobongisa dosie ya ebandeli elungaki te',
      clearDirFailed: 'Kolimwisa dosie ya ebandeli elungaki te',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Poistetaanko "${title}" pysyvästi? Tätä ei voi peruuttaa.`,
      defaultsTo: label => `Oletusarvo ${label}.`
    },
    toolsets: {
      openamerAuthFailed: 'Kokota na OpenAmer Portal esilaki te',
      noApiKeyRequired: 'API key esengeli te.',
      postSetupInstalledHint: 'Etiami. Salá setup lisusu sé soki eloko ebebi.',
      postSetupRun: 'Salá setup',
      postSetupRerun: 'Salá setup lisusu',
      postSetupInstalled: 'Etiami',
      postSetupRunning: 'Ezali kotiama…',
      postSetupStarting: 'Ezali kobanda…',
      postSetupCompleteTitle: 'Setup esili',
      postSetupErrorTitle: 'Setup esili na mabunga',
      webCapabilityUnset: 'etyami te',
      webUseForSearch: 'Salá mpo na Boluki',
      webUseForExtract: 'Salá mpo na Extract',
      webUsedForSearch: 'Backend ya boluki',
      webUsedForExtract: 'Backend ya Extract',
      loadingModels: 'Ezali kokɔtisa catalogue ya ba modèles...',
      modelSectionTitle: 'Modèle',
      modelInUse: 'Ezali kosalelama',
      modelDefault: 'par défaut',
      modelInactiveHint: 'Poná backend oyo liboso mpo na kobongisa modèle na yango.',
      modelSelectedTitle: 'Modèle eponami',
      terminalBackend: {
        sectionTitle: 'Backend ya exécution',
        loading: 'Ezali kotala ba backends ya exécution…',
        failedLoad: 'Ekokaki te kokɔtisa ba backends ya terminal',
        ready: 'Ekoki',
        needsSetup: 'Esengeli setup',
        unavailable: 'Ezwami te',
        inUse: 'Ezali kosalelama',
        selectedTitle: 'Backend eponami',
        needsSetupHint: 'Okoki kopona backend oyo sikoyo — ba commandes ekosala mabe kino setup esili.',
        selectedMessage: backend =>
          `Mitindo ya terminale ezali sikoyo kosalema na nzela ya ${backend}. Etali ba session ya sika.`,
        failedSelect: backend => `Kopona ${backend} esimbi te`
      },
      loadingConfig: 'Kotinda libongiseli',
      savedTitle: 'Elembo ya bokɔki ebombamaki',
      removedTitle: 'Elembo ya bokɔki elongolamaki',
      set: 'Tyá',
      notSet: 'Etyami te',
      selectedTitle: 'Mopesi aponami',
      failedLoad: 'Kotinda libongiseli ya bisaleli elungaki te',
      noProviderOptions:
        'Ebongiseli ya bisaleli oyo ezali na maponi ya mopesi te — fungolá yango mpe ekosalela na libongiseli na yo ya lelo.',
      noProviders: 'Bapesi bazali te mpo na ebongiseli ya bisaleli oyo lelo.',
      ready: 'Ezali prêt',
      needsSignIn: 'Esengeli kokɔta',
      needsSetup: 'Esengeli libongiseli',
      openamerIncluded: 'Ezali kati na abonnement ya OpenAmer — kokɔta na OpenAmer Portal mpo esala.',
      openamerAuthNeededTitle: 'Kokɔta na OpenAmer Portal',
      openamerAuthSignIn: 'Kokɔta',
      openamerAuthDoneTitle: 'OpenAmer Portal ekangami',
      openamerAuthDoneMessage: 'Bisika ya sima ya abonnement na yo ezali sikoyo na mosala.',
      savedMessage: key => `${key} ebongisami.`,
      removedMessage: key => `${key} elongolami.`,
      failedSave: key => `Tallennus epäonnistui ${key}`,
      failedRemove: key => `Poistaminen epäonnistui ${key}`,
      failedReveal: key => `Näyttäminen epäonnistui ${key}`,
      removeConfirm: key => `Poistetaanko ${key} .env-tiedostosta?`,
      selectedMessage: provider => `${provider} ezali sikoyo kosala.`,
      failedSelect: provider => `Valinta epäonnistui ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} ebombami, kasi ekosala kaka soki okoti na Ekuke ya OpenAmer.`,
      postSetupHint: step =>
        `Tämä taustajärjestelmä vaatii kertaluonteisen asennuksen (${step}). Suoritetaan tällä koneella — voi kestää muutaman minuutin.`,
      postSetupCompleteMessage: step => `${step} etyami.`,
      postSetupErrorMessage: step => `Tarkista ${step}-loki.`,
      postSetupFailed: step => `Asetuksen ${step} suorittaminen epäonnistui`,
      webSearchActive: backend => `Koluka: ${backend}`,
      webExtractActive: backend => `Puretaan: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} etambwisaka sikoyo ${capability} ya Internet.`,
      failedSelectCapability: provider => `Kobongisa ${provider} elongi te`,
      modelCount: count => `Modele ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} esalelaka na biteni ya sika ya mosala.`,
      failedSelectModel: model => `Kopona ${model} esimbi te`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Baesika ya kokutana ya yo moko',
      delete: 'Longola esika ya kokutana',
      emptyTitle: 'Baesika ya kokutana ya yo moko ezali te',
      emptyDesc: 'Bakisa esika ya kokutana oyo ekokani na OpenAI na nse.',
      providerId: 'ID ya mopesi',
      endpointUrl: 'URL ya esika ya kokutana',
      defaultModel: 'Modɛ́lɛ ya ebandeli',
      apiKey: 'Fungola ya API',
      useForNewChats: 'Salela yango mpo na masolo ya sika',
      discover: 'Tambisa modeli',
      newEndpoint: 'Endpoint ya mbale'
    },
    computerUse: {
      checking: 'Ekolela nzete ya Computer Use…',
      installHint: 'Installa backend ya cua-driver oyo etale bini kuti oyo ekwanga mashine oyo.',
      screenRecording: 'Koyeba ekran',
      driverHealth: 'Nzete ya driver',
      ready: 'Computer Use ezali mbale. Senga agent asala apli mpe asimbula awɔ.'
    },
    uninstall: {
      dangerZone: 'Zone ya danger',
      confirm: 'Kondimela kunyola',
      action: 'Unyola OpenAmer',
      guiTitle: 'Unyola Chat GUI kaka',
      guiDesc: 'Remove apli ya desktop oyo. Agent ya OpenAmer, config ya yo, na chats zote remaingi.',
      guiConsequence: 'Chat GUI ya desktop (apli oyo na data ya yo)',
      liteTitle: 'Unyola GUI + agent, bomba data ya ngai',
      liteDesc: 'Remove apli na agent ya OpenAmer, kasi bomba config, chats, na secrets mpo ya reinstall yaoyo.',
      liteConsequence: 'Chat GUI na agent ya OpenAmer (config, chats, na secrets se bombani)',
      fullTitle: 'Unyola nyonso',
      fullDesc: 'Remove apli, agent, na data ya mosala nyonso - config, chats, mosala ya mbale, secrets, logs.',
      fullConsequence: 'NYONSO - Chat GUI, agent ya OpenAmer, na config, chats, secrets, na logs zote ya yo'
    },
    billingUi: {
      threshold: 'Limit',
      thresholdAria: 'Limit ya auto-refill',
      reloadTo: 'Reload na',
      reloadToAria: 'Quantité ya reload ya auto-refill',
      turnOffQuestion: 'Zimwa auto-refill?',
      turnOff: 'Zimwa',
      disable: 'Kozipa',
      openVerification: 'Fungola lokasa ya vérifikasio',
      dismiss: 'Lónga',
      waiting: 'Kozela lien ya vérifikasio…',
      verifyToContinue: 'Vérifia mpo na kokoba',
      openPortal: 'Fungola portail',
      currentPlan: 'Plan ya sikoyo',
      scheduled: 'Ekanisami',
      downgrade: 'Kokitisa plan',
      backToBilling: 'Kozonga na facturation',
      plans: 'Ba plans',
      noPlans: 'Ba plans ya kobongola ezali te na sikoyo.',
      tryAgain: 'Meká lisusu'
    },
    memoryProvider: {
      loadFailed: error => `Paramètres ya mosalisi ya mémoire ekokaki te kotangama: ${error}`,
      retry: 'Meká lisusu',
      loading: 'Kotánga paramètres ya mosalisi ya mémoire...',
      settingsTitle: label => `Paramètres ya ${label}`,
      pillSet: label => `${label} etiyami`,
      pillUnset: label => `${label} etiyami te`,
      fullConfig: 'Configuration ya mobimba…'
    }
  },
  common: {
    error: 'Lisukí',
    expand: 'Koká',
    failed: 'Mokili',
    formatJson: 'Formati JSON',
    free: 'Mokóle',
    loading: 'Lisanga liboso…',
    notSet: 'Mbonda mosika',
    refresh: 'Koyindisa',
    remove: 'Koyémisa',
    replace: 'Kóna boumba',
    retry: 'Kóna liboso',
    run: 'Kóna',
    send: 'Kóna bulu',
    set: 'Mbonda',
    skip: 'Lisí kóna',
    update: 'Lisukisa',
    on: 'Yo',
    off: 'Kóle',
    apply: 'Kimbwisa',
    back: 'Khoza',
    save: 'Bibongisa',
    saving: 'Bibongisa…',
    cancel: 'Bonga',
    change: 'Badimbisa',
    choose: 'Ponola',
    clear: 'Pukasa',
    close: 'Funga',
    collapse: 'Komwama',
    confirm: 'Kondimisa',
    connect: 'Kimbwisa',
    connecting: 'Kokembana',
    continue: 'Koba',
    copied: 'Kokopola',
    copy: 'Kopola',
    copyFailed: 'Kopola eswangisaki',
    delete: 'Futa',
    docs: 'Mikanda',
    done: 'Oyo',
    tryHint: term => `Kokeile ”${term}”`
  },
  fileMenu: {
    revealFinder: 'Kóna Finder',
    revealExplorer: 'Kóna File Explorer',
    revealFileManager: 'Funga folda oyo ena yango',
    revealInSidebar: 'Sala na miti ya faili',
    copyPath: 'Kopola nzela',
    copyRelativePath: 'Kopola nzela ya relatif',
    rename: 'Bongola bokono…',
    delete: 'Futa',
    renameTitle: 'Bongola bokono',
    renameLabel: 'Bokono bia',
    deleteBody: 'Esopela kina ya tieux — boningi bokotabela yo kuna.',
    pathCopied: 'Nzela ekopola',
    deleteTitle: name => `Poistetaanko ${name}?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Moto kesi ya gateway',
      gatewaySignInRequired: 'Sign-in ya gateway keli',
      ipcBridgeUnavailable: 'Bridge IPC ya desktop keli',
      backgroundExited: 'Masuku ya OpenAmer esilituki.',
      backgroundExitedDuringStartup: 'Masuku ya OpenAmer esilituki nkembo ya kobanda.',
      backendStopped: 'Serevisi esilituki.',
      desktopBootFailed: 'Kobanda ya desktop eswangisaki.'
    },
    failure: {
      title: 'OpenAmer ála kóla',
      description:
        'Gateway ya bakwadi balisá okóna. Coba motóbá ya recovery ba bino. Yo kóna lisusu ya chats ése ya settings.',
      remoteTitle: 'Sign-in ya gateway remote keli',
      remoteDescription:
        'Session ya gateway remote yá kóla. Sign-in kóna kóla. Yo kóna lisusu ya chats ése ya settings.',
      retry: 'Kóna',
      repairInstall: 'Installer ya réparation',
      useLocalGateway: 'Liya gateway local',
      gatewaySettings: 'Setting ya gateway',
      back: 'Dosá',
      openLogs: 'Lisá logs',
      repairHint: "Réparation ré-run l'installer lisóna lisusu ya motóbá sur machine fraîche.",
      signOutAndSignIn: 'Déconnexion & connexion',
      remoteFailureHint: 'Kóna URL ya gateway na sign-in sous setting ya gateway, ou liya gateway local.',
      hideRecentLogs: 'Cachá logs récents',
      showRecentLogs: 'Montrá logs récents',
      signedInTitle: 'Sign-in kóla',
      signedInMessage: 'Kokisa moto kesi ya gateway remote…',
      signInIncompleteTitle: 'Kokota ekotamami',
      signInIncompleteMessage: 'Ndengele ya kokota ekalfaki kondimona esala.',
      signInFailed: 'Kokota esali',
      signInToRemoteGateway: 'Kokota na gateway ya koyoka',
      identityProvider: 'moponolo wako wa identite',
      remoteSignInHint: signInLabel =>
        `Kirjautuu ulos tallennetusta etäselainistunnosta ja avaa sitten ${signInLabel}. Käytä paikallista gatewayta vaihtaaksesi sisäänrakennettuun taustajärjestelmään.`,
      signInWithProvider: provider => `Kirjaudu sisään tunnuksella ${provider}`
    },
    ready: 'OpenAmer Desktop ebangi',
    steps: {
      connectingGateway: 'Kokembana na gateway ya desktop ya sika',
      loadingSettings: 'Kalamu mibongisi ya OpenAmer',
      loadingSessions: 'Kalamu mikolo ya mbale',
      startingDesktopConnection: 'Kobanda kokembana na desktop',
      startingOpenAmerDesktop: 'OpenAmer Desktop ebanda…'
    },
    desktopBootFailedWithMessage: message => `Työpöydän käynnistys epäonnistui: ${message}`
  },
  titlebar: {
    showSidebar: 'Lisá liboso',
    search: 'Lingira',
    searchTitle: 'Lingira sesi, vúi, na akíva',
    swapSidebarSides: 'Kóna liboso liboso',
    swapSidebarSidesTitle: 'Kóna sesi na file browser liboso',
    hideRightSidebar: 'Kóna liboso ya right',
    showRightSidebar: 'Lisá liboso ya right',
    muteHaptics: 'Múta haptics',
    unmuteHaptics: 'Kúnána haptics',
    openSettings: 'Kóna sɛ́tɛ́ngs',
    openStarmap: 'Kóna graphe memory',
    openKeybinds: 'Atalako ya clavier',
    layoutEditor: 'Likála ya mise en page',
    hideSidebar: 'Mwana barake',
    layoutEditorTitle: 'Mwandisi ya disposition — ⌘-click esekela lisusu.',
    minimize: 'Katakisa',
    maximize: 'Kotalisa',
    closeWindow: 'Kofuta'
  },
  keybinds: {
    title: 'Atalako ya clavier',
    search: 'Lingira atalako…',
    rebind: 'Kóna atalako',
    reset: 'Kóna lisá',
    resetAll: 'Kóna mpɔ́tó yɛlɛ',
    pressKey: 'Tókɛ yé…',
    actions: {
      'session.prev': 'Session ya mboka',
      'session.slot.1': 'Koyika session ya mboka 1',
      'session.slot.2': 'Koyika session ya mboka 2',
      'session.slot.3': 'Koyika session ya mboka 3',
      'session.slot.4': 'Koyika session ya mboka 4',
      'session.slot.5': 'Koyika session ya mboka 5',
      'session.slot.6': 'Koyika session ya mboka 6',
      'session.slot.7': 'Koyika session ya mboka 7',
      'session.slot.8': 'Koyika session ya mboka 8',
      'session.slot.9': 'Koyika session ya mboka 9',
      'session.focusSearch': 'Lingira session',
      'session.togglePin': 'Koyika / Kokosala session ya mbongo',
      'workspace.newWorktree': 'Worktree ya mbongo',
      'composer.focus': 'Koyika komposèr',
      'composer.modelPicker': 'Koyika modèl pilikèr',
      'composer.voice': 'Kwasa / koyisa voz',
      'view.toggleSidebar': 'Koyisa sidebar ya session',
      'view.toggleRightSidebar': 'Koyisa browser ya fili',
      'view.toggleReview': 'Koyisa pane ya revü',
      'view.showFiles': 'Kopa browser ya fili',
      'keybinds.openPanel': 'kóna bísí ya clavier',
      'nav.commandPalette': 'kóna palèta ya command',
      'nav.commandCenter': 'kóna center ya command',
      'nav.settings': 'kóna setings',
      'nav.profiles': 'kóna miprof',
      'nav.skills': 'kóna mibaka',
      'nav.messaging': 'kóna messáji',
      'nav.artifacts': 'kóna artéfakts',
      'nav.cron': 'kóna jobs ya horáire',
      'nav.agents': 'kóna agénts',
      'session.new': 'sessi ya mbó',
      'session.newTab': 'tab ya sessi ya mbó',
      'session.newWindow': 'fenêtré ya mbó',
      'session.next': 'sessi ya mbále',
      'composer.help': 'Lisanga likolo',
      'composer.history': 'Sikisa popover / lisukuma',
      'composer.cancel': 'Seka popover · kola run',
      'profile.switch.9': 'Zongola na profil 9',
      'profile.switch.10': 'Zongola na profil 10',
      'profile.switch.11': 'Zongola na profil 11',
      'profile.switch.12': 'Zongola na profil 12',
      'profile.switch.13': 'Zongola na profil 13',
      'profile.switch.14': 'Zongola na profil 14',
      'profile.switch.15': 'Zongola na profil 15',
      'profile.switch.16': 'Zongola na profil 16',
      'profile.switch.17': 'Zongola na profil 17',
      'profile.switch.18': 'Zongola na profil 18',
      'profile.next': 'Profil suivant',
      'profile.prev': 'Profil oyo elandani',
      'profile.toggleAll': 'Bongola na mono ya mikolo Profiles',
      'profile.create': 'Bongoma profil',
      'composer.send': 'Yota nzembo',
      'composer.newline': 'Bongoma nzembo mosusu',
      'composer.steer': 'Tunganya nzembo ya kozala',
      'composer.queue': 'Tanga nzembo',
      'composer.sendQueued': 'Yota nzembo oyo elandani oyo ezali kilingi',
      'composer.mention': 'Tanga masomboloko, madokia, URL',
      'composer.slash': 'Paleti ya baamusi ya slash',
      'view.showTerminal': 'Bongola terminal',
      'view.newTerminal': 'Terminal mpya',
      'view.nextTerminal': 'Terminal oyo elandani',
      'view.prevTerminal': 'Terminal oyo elaba',
      'view.closeTerminal': 'Funga terminal',
      'view.terminalSelection': 'Tinda choix ya terminal na nyandisi ya message.',
      'view.closeTab': 'Funga onglet',
      'view.reopenTab': 'Sebuta onglet oyo ekangang',
      'view.flipPanes': 'Pindula moko ya barake',
      'appearance.toggleMode': 'Bongola mwene / monene',
      'profile.default': 'Sala profil par defaut',
      'profile.switch.1': 'Sala profil 1',
      'profile.switch.2': 'Sala profil 2',
      'profile.switch.3': 'Sala profil 3',
      'profile.switch.4': 'Sala profil 4',
      'profile.switch.5': 'Sala profil 5',
      'profile.switch.6': 'Sala profil 6',
      'profile.switch.7': 'Sala profil 7',
      'profile.switch.8': 'Sala profil 8'
    },
    set: 'lisilo',
    categories: {
      composer: 'komposé',
      profiles: 'miprof',
      session: 'sessi',
      navigation: 'kaka',
      view: 'lukole'
    },
    subtitle: open => `Klikkaa pikanäppäintä määrittääksesi sen uudelleen · ${open} avaa tämän paneelin uudelleen.`,
    conflictWith: label => `Määritetty myös näppäimelle ”${label}”`
  },
  language: {
    label: 'Lingála',
    description: 'Tolinga lingála ya desktop',
    saving: 'Lingála likosá…',
    saveError: 'Lingála likayó lisá',
    switchTo: 'Kolinga lingála',
    searchPlaceholder: 'Liboka lingála…',
    noResults: 'Lingála balisá'
  },
  notifications: {
    region: 'Mbokani',
    hide: 'Bomba',
    show: 'Showa',
    clearAll: 'Pika nyonso',
    dismiss: 'Koma mbokani',
    details: 'Mbotama',
    copyDetail: 'Kokopola mbotama',
    copyDetailFailed: 'Nasekula kokopola mbotama ya mbokani',
    backendOutOfDateTitle: 'Backend esili',
    backendOutOfDateMessage:
      'Backend wako wa OpenAmer esili kulamba build ya desktop ye minala mpe ekosala ndeosala. Sorola OpenAmer mpe ekotana.',
    installMethodUnsupportedTitle: 'N soki installation ekotambwisa',
    updateOpenAmer: 'Sorola OpenAmer',
    updateReadyTitle: 'Sorola esala',
    seeWhatsNew: 'Tala mbotama mpya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT elambai ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs es rejecti key ya API (401).',
      gatewayAuthFailed: 'Kondimona ya gateway esali — tala API_SERVER_KEY wako.',
      methodNotAllowed:
        'Backend ya desktop es rejecti request yangi (405 Method Not Allowed ekotambwisa). Bobola OpenAmer Desktop.',
      microphonePermission: 'Permission ya microphone ekabanzaki.',
      openaiRejectedApiKey: 'OpenAI es rejecti key ya API.',
      openaiTtsNeedsKey: 'OpenAI TTS elambai VOICE_TOOLS_OPENAI_KEY na OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hylkäsi API-avaimen (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Yekola speech-to-text mpe esala na voice mode.',
      couldNotStartSession: 'Nasekula kobanda session ya voix',
      microphoneAccessDenied: 'Access ya microphone ekabanzaki.',
      microphoneConstraintsUnsupported: 'Contraintes ya microphone ekotambwisa na device yangi.',
      microphoneFailed: 'Microphone es faili',
      microphoneInUse: 'Microphone esalisami na app mosusu.',
      microphonePermissionDenied: 'Permission ya microphone ekabanzaki.',
      microphoneStartFailed: 'Nasekula kobanda enregistrement ya microphone.',
      microphoneUnsupported: 'Runtime yangi ekotambwisa enregistrement ya microphone.',
      noMicrophone: 'Nasuki microphone.',
      noSpeechDetected: 'Moyo te detecti',
      playbackFailed: 'Bobomi ya voix es faili',
      recordingFailed: 'Enregistrement ya voix es faili',
      transcriptionFailed: 'Kandika transcription ya voix es faili',
      transcriptionUnavailable: 'Nyo transcription vocale mona te.',
      tryRecordingAgain: 'Bongisa recording yango.',
      unavailable: 'Voice disponible te'
    },
    native: {
      approvalTitle: 'Esangi approval',
      inputTitle: 'Esangi input',
      inputBody: 'OpenAmer ezali kozinga bomoko na yo.',
      turnDoneTitle: 'OpenAmer esilisa',
      turnDoneBody: 'BOMoko ya boye.',
      turnErrorTitle: 'Tour esekwang',
      backgroundDoneTitle: 'Travail ya fond esili',
      backgroundFailedTitle: 'Travail ya fond esekwang',
      creditsTitle: 'Kredi',
      approveAction: 'Ndima',
      rejectAction: 'Boya'
    },
    more: count => `${count} mosusu ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Mbongwana ya sika ${count}${count === 1 ? '' : 's'} ezali.`
  },
  billingBlock: {
    titleOpenamer: 'Kredi ya OpenAmer esili.',
    fallbackMessage: 'Konti na yo esili kredi. Yekola kredi koba awoka.',
    openBilling: 'Yekola facturation',
    addCredits: 'Bongisa kredi',
    dismiss: 'Bimisa',
    titleProvider: provider => `Krediitit lopussa — ${provider}`
  },
  composer: {
    promptSnippets: 'Boole ya likita…',
    tipPre: 'Meyi: tanga',
    tipPost: 'kOTALIYA mbondi oyo ekotambwisa.',
    snippetsTitle: 'Boole ya likita',
    snippetsDesc: 'Pona boole ya likita oyo oka kokoteya na kombo.',
    dropFiles: 'Tika mikanda oyo oka kobatana',
    dropSession: 'Tika oyo kOTALIYA moto oyo',
    snippets: {
      codeReview: {
        label: 'Kengaya kode',
        description:
          'Kengaya kosala oyo ka bwoyoto oyo ekotambwisa, bope ekotambwisa mitilinga misinga, na kozambwisa teste.',
        text: 'Mokula kengaya oyo etandambwisa mbuki, regressions, na teste misinga.'
      },
      implementationPlan: {
        label: 'Plan ya bosaliso',
        description: 'Yota nzela ya kosala nyonso ya kode oyo mosala ekotanga.',
        text: 'Mokula yota plan ya bosaliso oyo mokoteye ya kode ya boninga.'
      },
      explainThis: {
        label: 'Explique oyo',
        description: 'Tantara nzela oyo kode oyo ekosala na tambisa mikanda ya nt important.',
        text: 'Mokula explique oyo ekosala na pointa mime na mikanda ya nt important.'
      }
    },
    helpFooter: 'kofungola paneli mobimba · backspace ekokanga',
    commandDescs: {
      '/help': 'liste mobimba ya ba commandes + ba hotkeys',
      '/clear': 'kobanda session ya sika',
      '/resume': 'kokoba session ya liboso',
      '/details': 'kokamba niveau ya detail ya transcript',
      '/copy': 'kopieda selection to message ya nsuka ya assistant',
      '/quit': 'kobima na OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'kosalela fichiers, dossiers, URL, git',
      'composer.slash': 'palette ya ba commandes ya slash',
      'composer.help': 'lisalisi oyo ya noki (delete pona kokanga)',
      'composer.sendNewline': 'tinda · Shift+Enter pona ligne ya sika',
      'composer.sendQueued': 'tinda tour oyo elandi na file',
      'keybinds.openPanel': 'ba raccourcis nionso ya clavier',
      'composer.cancel': 'kanga popover · kokata run',
      'composer.history': 'kobalusa popover / historique'
    },
    attachUrlTitle: 'Kobakisa URL',
    attachUrlDesc: 'OpenAmer akoluka page mpe akobakisa yango lokola contexte ya tour oyo.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Bakisa URL mobimba, ndakisa:',
    attach: 'Bakisa',
    attachmentOnly: 'Tour ya attachment kaka',
    emptyTurn: 'Tour ya pamba',
    editingInComposer: 'Kobongisa na composer',
    editingQueuedInComposer: 'Kobongisa tour ya file na composer',
    queueEdit: 'Bongisa',
    queueSendNext: 'Oyo elandi',
    queueSend: 'Tinda',
    queueDelete: 'Longola',
    queueResume: 'Koba',
    queueResumeTip: 'Ekatami na Stop — koba kotinda ba tours ya file',
    queueStuckTitle: 'Message ya file etindami te',
    queueStuckBody:
      'Tour ya file ezalaki kokufa ntango na ntango na kotinda. Ezali naino na file — meka kotinda yango lisusu.',
    previewUnavailable: 'Preview ezali te',
    dictating: 'Kokoma na mongongo',
    preparingAudio: 'Kobongisa audio',
    speakingResponse: 'Kobimisa eyano na mongongo',
    readingAloud: 'Kotanga na mongongo',
    themeSuggestions: 'Ba suggestions ya thème ya desktop',
    noMatchingThemes: 'Thème oyo ekokani ezali te.',
    themeTryPre: 'Meka',
    message: 'Nsango',
    wakingProfile: profile => `Kolambolisa ${profile}…`,
    placeholderStarting: 'Kopesa OpenAmer ekende...',
    placeholderReconnecting: 'Kokutana lisusu na OpenAmer…',
    placeholderFollowUp: 'Tinda eyano',
    newSessionPlaceholders: [
      'Tozali kotonga nini?',
      'Pesa OpenAmer mosala',
      'Nini ezali na motema na yo?',
      'Limbisa mposa na yo',
      'Tokosala nini?',
      'Tuna eloko nyonso',
      'Banda na mokano'
    ],
    followUpPlaceholders: [
      'Tinda nsango ya kolanda',
      'Bakisa ndimbola',
      'Bongisa kosenga',
      'Nini ekoya?',
      'Koba',
      'Pusa yango koleka',
      'Bongisa to koba'
    ],
    startVoice: 'Banda lisolo ya mongóngó',
    queueMessage: 'Tia nsango na molɔngɔ́',
    steer: 'Kamba mosala ya sikoyo',
    stop: 'Tɛlɛ',
    send: 'Tinda',
    speaking: 'Koloba',
    transcribing: 'Kokoma',
    thinking: 'Kokanisa',
    muted: 'Ekangami',
    listening: 'Koyoka',
    muteMic: 'Kofungola mikrofoni',
    unmuteMic: 'Kofungola mikrofoni',
    stopListening: 'Kotika koyoka mpe kotinda',
    stopShort: 'Tika',
    endConversation: 'Kosilisa lisolo ya mongongo',
    endShort: 'Kosilisa',
    stopDictation: 'Kotika kokoma na mongongo',
    transcribingDictation: 'Kokoma mongongo na mibali',
    voiceDictation: 'Mongongo ya kokoma',
    speakReplies: 'Kotangela biyano',
    stopSpeakingReplies: 'Kotika kotangela biyano',
    lookupLoading: 'Koluka…',
    lookupNoMatches: 'Eloko moko te ekomana.',
    lookupTry: 'Sala',
    lookupOr: 'to',
    commonCommands: 'Makambo ya mbala mingi',
    hotkeys: 'Bokonzi ya noki',
    queued: count => `${count} Etiyami na molongo`,
    queuedPaused: count => `${count} Etiyami na molongo — etɛlɛmi`,
    attachments: count => `${count} eloko ebakami${count === 1 ? '' : 's'}`,
    previewLabel: label => `Tala liboso ${label}`,
    couldNotPreview: label => `Ekoki kokutela ${label} te`,
    removeAttachment: label => `Lobola ${label}`,
    themeTryPost: ' . ',
    attachLabel: 'Kobaka',
    files: 'Fila…',
    folder: 'Dosiye…',
    images: 'Bifoto…',
    pasteImage: 'Kobaka foto',
    url: 'URL…',
    promptLab: {
      title: 'Labo ya ba prompt',
      description: 'Luká, talá na ba sujet, to bumbá ba prompt na yo moko.',
      searchPlaceholder: 'Zwá ba prompt',
      saved: 'Ba prompt oyo ebumbami',
      savedEmpty: 'Ba prompt oyo ebumbami ezali naino te',
      topicsTitle: 'Ba sujet',
      showLess: 'Lakisa moke',
      showMore: 'Lakisa mingi',
      filterAll: 'Nyonso',
      filterCore: 'OpenAmer',
      filterOwn: 'Ya ngai',
      empty: 'Prompt moko ekokani te',
      emptyHint: 'Poná sujet mosusu to longolá boluki.',
      newPrompt: 'Prompt ya sika',
      newPromptTitle: 'Nkombo',
      newPromptBody: 'Makomi ya prompt na [bisika ya kotya]',
      savePrompt: 'Bumbá prompt',
      cancelPrompt: 'Tika',
      bookmark: 'Tyá prompt na bookmark',
      unsavePrompt: 'Longolá bookmark',
      removePrompt: 'Longolá prompt',
      suggestedByCore: 'Ekanisami na OpenAmer',
      createdByYou: 'Esalemi na yo',
      insertHint: 'na prompt moko ekotisa yango na esika ya kokoma',
      topics: {
        analyze: 'Talá ntina',
        ask: 'Banga',
        assist: 'Assister',
        followUp: 'Suivi',
        code: 'Kode',
        create: 'Kréer',
        edit: 'Edite',
        learn: 'Yekola',
        optimize: 'Optimise',
        personalize: 'Personnalise',
        prepare: 'Préparer',
        troubleshoot: 'Yakala mboka'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compare l'analyse assistée par IA avec l'analyse manuelle pour [purpose] : forces, angles morts, et quelle méthode gagne dans quel cas.",
          title: "Compare l'IA avec l'analyse manuelle"
        },
        'compare-options': {
          body: 'Liste les avantages et inconvénients de [Option A] et [Option B] pour [project] selon les mêmes critères, puis recommande-en un avec la raison.',
          title: 'Pèse les options A et B'
        },
        'compare-history': {
          body: 'Compare les résultats de [projects or approaches] sur [time range] et tire les leçons qui restent valables.',
          title: 'Compare les performances passées'
        },
        'summarize-differences': {
          body: 'Résume les différences clés entre [tool 1] et [tool 2] pour [use case] dans un tableau : capacité, coût, effort, risque.',
          title: 'Résume les différences entre outils'
        },
        'root-cause': {
          body: "Analyse [symptom] et sépare la cause racine de l'effet secondaire. Pour chaque hypothèse, nomme le test qui la réfuterait.",
          title: 'Sépare la cause du symptôme'
        },
        'measure-claim': {
          body: 'Mon affirmation est [claim]. Définis la mesure exacte qui la prouverait ou la réfuterait, puis exécute-la et rapporte le chiffre.',
          title: 'Transforme une affirmation en mesure'
        },
        'clarify-scope': {
          body: "Avant d'implémenter [task], pose-moi les cinq questions dont les réponses changeraient le plus la conception.",
          title: 'Clarifie avant de construire'
        },
        'challenge-assumptions': {
          body: 'Lis moti nsima oyo plani oyo eza ntina [area]. Marke ezoneshemwanga nini ezomakombanga na nini ezopredikani.',
          title: 'Eza nsima zokutoma'
        },
        'whats-missing': {
          body: 'Nini ekotombwanga hapa kuti [goal] ekokisama? Bolanga bopoto bolimbwisi, mikano, dokumanti na kosalamu mosusu p separat.',
          title: 'Nini ekotombwanga hatoya'
        },
        'decision-record': {
          body: 'Scriba lisambu lisoke lya [decision]: mokandamo, mwaoptions oyo tshilambwanga, choice, matatso, na nini ekokoka.',
          title: 'Scriba lisambu lya decision'
        },
        'second-opinion': {
          body: 'Sala mpande wa skeptiki ya [plan or code]. Esika nokobeta ekobuka konyoka, mokandamo nini ekozala mokoke?',
          title: 'Pota opinion ya yaoyo'
        },
        'plan-my-day': {
          body: 'Panga mosala mosusu oyo mokoteya na impact, mpe bolanga misatu oyo nene asili ezoba ezomakombanga na mokandamo ya nionso.',
          title: 'Planifia mokolo wami'
        },
        'summarize-thread': {
          body: 'Fungula mok conversation oyo: decisions oyo ekosala, mitoto ezotombwanga, na nini ekosala sima. Yei ka moto 150.',
          title: 'Fungula thread oyo'
        },
        'draft-reply': {
          body: 'Yanda lisusu lya [message] na lolokisi lami: mokoke, ya solo, sans remplissage. Bolanga ekotombwanga koko oyo nene esenga na bango.',
          title: 'Yanda lisusu'
        },
        checklist: {
          body: 'Hika [goal] na checklist ya molandela, na verification step ya moto nionso, balingi te ekosokoma te asila sans evidence.',
          title: 'Hika oyo na checklist'
        },
        'meeting-notes': {
          body: 'Hika b-notes oyo na action items na owner na pasi oyo elanda, mpe lisusu nini ekotombwanga hatoya.',
          title: 'Notes na actions'
        },
        'resume-work': {
          body: 'Soma ezwiko ya sika ya projeti oyo mpe yelela nini exactly esimbi twatoma, nini ekomakombanga, na pasi oyo elanda.',
          title: 'Kamelola esimbi twatoma'
        },
        'find-open-todos': {
          body: 'Samba projeti oyo na TODO, FIXME na code paths oyo ekotanga, mpe ranke by risk if left alone.',
          title: 'Samba nsima ezotombwanga'
        },
        'recap-session': {
          body: 'Fungula session ya malembe na [topic]: nini ekotambula na disque, nini ekotambula kaka, na nini esengeli proof.',
          title: 'Fungula session ya malembe'
        },
        'catch-up-changes': {
          body: 'Yelela nini ekotambula na repo oyo kutoma [date or commit] mpe separate behaviour changes na refactors na formatting.',
          title: 'Yeba esimbi'
        },
        'restore-context': {
          body: 'Zongisa ntungu ya [task] na repo na bambale: eloko oyo ekosala, ndenge ya koyeba tester, na esika oyo ebeba mosala.',
          title: 'Zongisa ntungu yangi'
        },
        'code-review': {
          body: 'Tala mbongolo oyo ezali sikoyo: regressions, cas particuliers oyo babimisi, na tester oyo elimisi. Bana malingo oyo omoni, na file na ligne.',
          title: 'Tala code'
        },
        'implementation-plan': {
          body: 'Sala plan ya implémentation oyo mokuse oyo uchangi code: fichiers, ordre ya matombi, risques, na ndenge nini esika ya kosala.',
          title: 'Plan ya implémentation'
        },
        'explain-this': {
          body: "Explain ndenge oyo ekosala mpe tambisa na fichiers important: point d'entrée, flux ya données, na partie oyo ezali pas évidente.",
          title: 'Explain code oyo'
        },
        'write-tests': {
          body: 'Sala tester oyo mbongolo oyo ezali sikoyo elimisi, na oyo moko oyo ekobwa avant le correctif. Sala mpe show résultat.',
          title: 'Sala tester oyo elimisi'
        },
        'find-bug': {
          body: 'Yeba ndenge [symptom] ekokisala. Sala hypothèse moko sima, kakwisa na mesure, mpe sika ndio kosala code.',
          title: 'Yeba bug'
        },
        'tighten-diff': {
          body: 'Manga mbongolo oyo ezali sikoyo na diff oyo moke oyo ekosala problème. List eloko oyo okotambwisa nayo mpe ndenge.',
          title: 'Bamba diff moke'
        },
        'scaffold-feature': {
          body: "Sala [feature] ende to ende: modèle ya données, point d'entrée, tester na docs. Mention chaque fichier oyo osala.",
          title: 'Sala feature moko'
        },
        'write-readme': {
          body: 'Sala README ya projet oyo: eloko oyo ekosala, ndenge ya kosala, ndenge ya koyeba nini ekosala, na limites oyo bayebana.',
          title: 'Sala README'
        },
        'api-endpoint': {
          body: "Yekola endpoint ya [resource]: route, validation, cas d'erreur na tester moko ya kasekas. Suivre patterns oyo ezali.",
          title: 'Yekola endpoint'
        },
        'ui-component': {
          body: 'Sala [component] na primitives oyo ezali: états ya chargement, ya empty, ya erreur na ya full, mpe accès clavier.',
          title: 'Sala composant UI moko'
        },
        'sample-data': {
          body: "Sala données d'exemple réalistes ya [entity]: 20 lignes oyo ezali cas particuliers oyo UI esobelaka.",
          title: "Sala données d'exemple"
        },
        'rename-across': {
          body: 'Renommer [old name] en [new name] partout où il est utilisé, y compris les tests, la documentation et la configuration. Montre la liste avant de modifier.',
          title: 'Renommer dans tout le code'
        },
        'extract-function': {
          body: 'Extrais [block] dans une fonction nommée avec un test. Garde le comportement identique et explique pourquoi le nom est correct.',
          title: 'Extraire une fonction'
        },
        'migrate-api': {
          body: 'Migre [call site] vers [new API]. Liste chaque différence de comportement et couvre chacune avec un test.',
          title: 'Migrer vers la nouvelle API'
        },
        'update-deps': {
          body: "Mets à jour [dependency] vers la version compatible la plus récente, lance les vérifications et rapporte ce qui a cassé avec le diff qui l'a corrigé.",
          title: 'Mettre à jour les dépendances'
        },
        'format-pass': {
          body: 'Lance le formateur sur [path] dans un commit séparé pour que la prochaine vraie modification reste lisible. Prouve que le diff ne contient que du formatage.',
          title: 'Passage de formatage uniquement'
        },
        'tour-codebase': {
          body: "Fais-moi une visite guidée de ce code : les cinq fichiers qui l'expliquent le mieux, dans le bon ordre, avec une phrase chacun.",
          title: 'Faire une visite du code'
        },
        'teach-concept': {
          body: 'Apprends-moi [concept] en partant de ce que je sais déjà sur [related thing], avec un exemple résolu et un piège.',
          title: 'Apprendre le concept'
        },
        'trace-dataflow': {
          body: "Suis [value] depuis son entrée dans le système jusqu'à son stockage et son affichage. Nomme chaque étape par fichier et par fonction.",
          title: 'Suivre le flux de données'
        },
        'quiz-me': {
          body: 'Interroge-moi sur [topic] avec cinq questions de difficulté croissante, puis explique celles que je rate.',
          title: 'Me tester avec un quiz'
        },
        'reading-list': {
          body: "Donne-moi une courte liste de lectures sur [topic] : les sources primaires d'abord, et pour chacune ce qu'elle répond et ce qu'elle ne répond pas.",
          title: 'Préparer une liste de lectures'
        },
        'profile-hotpath': {
          body: "Profile [path or function] et nomme les trois premiers coûts avec des chiffres. Ne change rien avant d'avoir répété la mesure.",
          title: 'Profiler le chemin critique'
        },
        'reduce-tokens': {
          body: "Réduis de moitié le coût en tokens de [prompt or request] sans perdre les parties qui changent la réponse. Montre l'avant et l'après.",
          title: 'Réduire le coût en tokens'
        },
        'cache-plan': {
          body: "Conçois le cache pour [call] : clé, invalidation, risque de péremption et le test qui prouve qu'une lecture périmée est impossible.",
          title: 'Kaka cache'
        },
        'query-tuning': {
          body: 'Makasi [query] yebi na ngai na tebela ngai na ba. Nzambe na ngai, if the plan does not change, say so and stop.',
          title: 'Ajuste la requête'
        },
        'bundle-size': {
          body: 'Explique ce qui a fait grossir [bundle] de [size] et supprime-le sans changer le comportement. Prouve la différence de taille.',
          title: 'Rétrécis le bundle'
        },
        'set-tone': {
          body: 'À partir de maintenant, réponds dans [ton, ex. direct et court]. Garde le code et les commits en anglais.',
          title: 'Défis le ton'
        },
        'set-format': {
          body: "Réponds d'abord avec le résultat, puis au plus trois lignes d'appui. Pas de préambule, pas de résumé à la fin.",
          title: 'Défis le format de la réponse'
        },
        'define-boundaries': {
          body: 'Souviens-toi de ces règles pour ce projet : toujours [kota oyo], jamais [kota yango]. Applique-les sans redemander.',
          title: "Définis ce qu'il faut faire et ce qu'il ne faut pas faire"
        },
        'remember-context': {
          body: 'Enregistre ceci comme contexte durable : [fait]. Utilise-le dans les sessions futures sans demander.',
          title: 'Souviens-toi de ce contexte'
        },
        'explain-my-style': {
          body: "Lis mes derniers messages et décris ma façon de travailler en cinq points, puis dis-moi ce que tu devrais changer pour t'y adapter.",
          title: 'Lis mon style'
        },
        'release-checklist': {
          body: 'Écris la liste de contrôle de la sortie pour [version] : ce qui est vérifié, ce qui est livré, ce qui est annoncé, et le déclencheur de retour arrière.',
          title: 'Liste de contrôle de la sortie'
        },
        'migration-plan': {
          body: "Écris le plan de migration pour [change] : l'ordre des étapes, ce qui peut s'exécuter deux fois sans risque, et comment vérifier chaque étape.",
          title: 'Plan de migration'
        },
        'test-plan': {
          body: 'Écris le plan de test pour [feature] : les cas qui comptent, un test par cas, et celui que tu écrirais en premier.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: "Liste les risques de [plan] avec la probabilité, l'impact et le signal le moins cher pour chacun.",
          title: 'Registre des risques'
        },
        'rollback-plan': {
          body: 'Écris le plan de retour arrière pour [change] : les étapes exactes pour revenir en arrière, les données à préserver, et comment prouver que le retour arrière a fonctionné.',
          title: 'Plan de retour arrière'
        },
        'debug-repro': {
          body: 'Salá reproduction moke koleka ya [bug] mpe lakisa ete ezali kokweya. Kobongisa liboso te kino reproduction ekozala ya kokoka.',
          title: 'Salá reproduction.'
        },
        'read-stacktrace': {
          body: 'Tángá stack trace oyo, pésá nkombo ya frame ya liboso oyo ezali ya biso, mpe loba état ya code ezalaki na yango na tango wana.',
          title: 'Tángá stack trace.'
        },
        'flaky-test': {
          body: 'Zwa ntina oyo [test] ezali flaky: ezali tango, état oyo bakabolaka to environnement? Pésá preuve, sima bongisá ntina.',
          title: 'Bongisá test flaky.'
        },
        'env-diff': {
          body: 'Kokánisa environnement oyo [thing] esalaka malamu na oyo ekweyaka: ba version, ba nzela, ba variable ya environnement, ba pemiti.',
          title: 'Kokánisa ba environnement.'
        },
        'recover-state': {
          body: 'État oyo ebukani: [symptom]. Yeba nini ezali naino malamu, bomba yango, sima bongisá na étape moko ya kokokisa moko moko.',
          title: 'Zongisá état oyo ebukani.'
        }
      }
    }
  },
  statusStack: {
    agents: 'Mote',
    running: 'Kiri',
    stop: 'Tika',
    dismiss: 'Bepi',
    coding: {
      title: 'Mboka ya kosala',
      noBranch: 'Tshimukwe tshimukwe',
      detached: 'Ekatikwanga',
      clean: 'Mboka',
      review: 'Kengaya',
      openChanges: 'Funguma kosalwa',
      openFile: 'Funguma folda',
      stage: 'Bumbanya',
      unstage: 'Kisa kumbanya',
      stageAll: 'Bumbanya nyonso',
      viewAsTree: 'Tala nzembo',
      viewAsList: 'Tala lisi',
      revert: 'Khonzola',
      revertAll: 'Khonzola nyonso',
      revertConfirm: 'Siha kosalwa oyo na restaure folda oyo ebandi oyo ekotambwisa? Oyo ekobongisi te.',
      revertAllConfirm: 'Siha kosalwa nyonso na restaure mikanda na mobe oyo ekotambwisa? Oyo ekobongisi te.',
      staged: 'Ebumbyami',
      noChanges: 'Kosalwa tshimukwe',
      notRepo: 'Repository ya Git te',
      noDiff: 'Nono diff ya komonana',
      scopeUncommitted: 'Ebobomi',
      scopeBranch: 'Branshi',
      scopeLastTurn: 'Bokeli ya faranda',
      commit: 'Komita',
      commitAndPush: 'Komita & Push',
      commitPlaceholder: 'Meseji (⌘↵ to commit)',
      generateCommitMessage: 'Zalisa meseji ya komita',
      stopGenerating: 'Yelisa zalisa',
      createPr: 'Sala PR',
      openPr: 'Fungola PR',
      ghMissing: 'Instalɛ GitHub CLI (gh) oyo kota ndako mpe fungola PR',
      agentShip: 'Luka OpenAmer na fungola PR',
      agentShipPrompt:
        'Talala mbongolo ya posho, komita yango na meseji conventional-commit ya boye, push branshi, kyo fungola pull request.',
      newBranch: 'Branshi ya boye',
      worktrees: 'Mik misuka',
      changed: count => `${count} ebongwani`,
      ahead: count => `${count} liboso`,
      behind: count => `${count} sima`,
      close: 'Kofunga',
      branchOffFrom: base => `Tongo ya sika kobanda na ${base}`,
      switchTo: branch => `Kokende na ${branch}`,
      switchFailed: branch => `Ekoki kokende na ${branch} te`
    },
    background: count => `${count} Sima`,
    subagents: count => `${count} Aagent moke${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Misala ${done}/${total}`,
    exit: code => `kobima ${code}`
  },
  onboarding: {
    signInFailed: 'Kondwisa ngalé esalée. Koba mboka lisusu.',
    pickDifferentProvider: 'Pota motambwisi mosusu',
    authorizeThere: 'Authorise OpenAmer kuna.',
    copyAuthCode: 'Kopya kode ya molangi oyo kotikisa mbale.',
    pasteAuthCode: 'Kotikisa kode ya molangi',
    reopenAuthPage: 'Banduka lisusu pege ya molangi',
    reopenSignInPage: 'Banduka lisusu pege ya kondwisa',
    waitingAuthorize: 'Ezalela koyoko bolangi molangi...',
    signedIn: 'Nabolami kondwisa',
    reopenVerification: 'Banduka lisusu pege ya Bondimisi',
    copy: 'Kopya',
    defaultModel: 'Modèle ya defaut',
    freeTier: 'Niveau ya mboka',
    free: 'Mboka',
    change: 'K赞助',
    startChatting: 'Bandá',
    headerTitle: 'Tóbandisa misala na yo na OpenAmer Agent',
    headerDesc: 'Connecta model provider mpo na kobanda kosolola. Option mingi ezali ya kokitisa mwa moke.',
    preparingInstall: 'OpenAmer ezali kosilisa installation. Yango ekutaka mwa moke na mbala ya liboso.',
    starting: 'Kobandisa OpenAmer…',
    lookingUpProviders: 'Koluka ba providers...',
    collapse: 'Kofukama',
    otherProviders: 'Ba providers mosusu',
    haveApiKey: 'Nazali na API key',
    chooseLater: 'Nakokama kokama provider na nsima',
    recommended: 'Epesami',
    connected: 'Ekangami',
    featuredPitch: 'Subscription moko, model 300+ — nzela ya malamu mpo na kokendisa OpenAmer',
    fireworksPitch: 'Direct model API — model ya frontier ekongama na Fireworks',
    openRouterPitch: 'Key moko, model nkama — default ya makasi',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya model ya moto',
        description: 'Accès direct na ba models ekongama na Fireworks AI.'
      },
      openrouter: {
        short: 'key moko, model mingi',
        description: 'Ekongisaka model nkama na key moko. Default ya malamu mpo na installation ya sika.'
      },
      openai: {
        short: 'Ba model ya classe GPT',
        description: 'Accès direct na ba model ya OpenAI.'
      },
      gemini: {
        short: 'Ba model ya Gemini',
        description: 'Accès direct na ba model ya Google Gemini.'
      },
      xai: {
        short: 'Ba model ya Grok',
        description: 'Accès direct na ba model ya xAI Grok.'
      },
      local: {
        short: 'azohostela moko',
        description:
          'Tindela OpenAmer na endpoint ya local to self-hosted oyo ekokisana na OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Zonga na sign in',
    getKey: 'Zwa key',
    replaceCurrent: 'Kondimisa valeur ya sikoyo',
    pasteApiKey: 'Kanga API key',
    localApiKeyPlaceholder: 'API key (optionnel — soki endpoint na yo ezali na mposa)',
    couldNotSave: 'Ekoki kokongisa credential te.',
    connecting: 'Ekangami ngai',
    update: 'Kobongisa',
    flowSubtitles: {
      pkce: 'Ekofungola browser na yo mpo na kosign in, mpe ekokoba awa',
      device_code: 'Ekofungola page ya vérification na browser na yo — OpenAmer ekoconnecta automatically',
      external: 'Sign in mbala moko na terminal na yo, mpe zonga mpo na kosolola'
    },
    startingSignIn: provider => `Kobandisa sign-in mpo na ${provider}...`,
    verifyingCode: provider => `Kovérifier code na yo na ${provider}...`,
    connectedProvider: provider => `${provider} ekokangami`,
    connectedPicking: provider => `${provider} ekokangami. Ezali kopona modɛlɛ ya ebandeli...`,
    signInWith: provider => `Sign in na ${provider}`,
    openedBrowser: provider => `Tofungole ${provider} na browser na yo.`,
    autoBrowser: provider =>
      `Tofungole ${provider} na browser na yo. Autorisa OpenAmer kuna mpe okoconnecta automatically — eloko moko te ya kokopia to paste.`,
    externalPending: provider =>
      `${provider} ekɔtaka na CLI na yango moko. Salá komando oyo na esika ya komando, sima zonga mpe pona "Nakɔti":`,
    deviceCodeOpened: provider => `Tofungole ${provider} na browser na yo. Tíaka code oyo kuna:`,
    pro: 'Ya Mosala',
    price: (input, output) => `${input} kokɔta / ${output} kobima na Mtok`,
    docs: provider => `${provider} mikanda`
  },
  modelPicker: {
    title: 'Nyangisa modèle',
    current: 'Yakala:',
    unknown: '(Ezeko)',
    search: 'Filitra motambwisi na modèle...',
    noModels: 'Modèle teyimbu.',
    addProvider: 'Yongeza motambwisi',
    loadFailed: 'Tokokaki te kokɔtisa ba modèles',
    noAuthenticatedProviders: 'Motambwisi teyimbu moko ya kondwisa.',
    proNeedsSubscription: 'Modèle Pro ezingala OpenAmer ya mboka.',
    free: 'Mboka',
    freeTier: 'Niveau ya mboka',
    priceTitle: 'Prix ya entrada na sortie kwa kati ya milione ya token',
    wasPrice: 'eza',
    pro: 'Ya Mosala'
  },
  modelVisibility: {
    title: 'Modèle',
    search: 'Search modèle',
    noAuthenticatedProviders: 'Motambwisi teyimbu moko ya kondwisa.',
    addProvider: 'Yongeza motambwisi…'
  },
  shell: {
    windowControls: 'Kontroli ya monzindo',
    paneControls: 'Kontroli ya kati',
    appControls: 'Kontroli ya programme',
    modelMenu: {
      search: 'Search modèle',
      noModels: 'Modèle teyimbu',
      editModels: 'Bongola Models…',
      refreshModels: 'Yamba Model',
      fast: 'Kasi'
    },
    statusbar: {
      contextUsagePanel: {
        categories: {
          system_prompt: 'Malako ya sistɛmɛ',
          tool_definitions: 'Malimboli ya bisaleli',
          conversation: 'Lisolo',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Makambo ya mibeko',
          skills: 'Mayele',
          subagent_definitions: 'Boyekoli ya subagent'
        },
        empty: 'Data ya contexte ezali nanu te',
        loading: 'Kofungola bokabwani…',
        title: 'Bosaleli ya contexte',
        percentFull: percent => `${percent}% Ekokí`,
        tokenSummary: (used, max) => `${used} / ${max} Ba token`
      },
      openContextUsage: 'Fungola bokabwani ya bosaleli ya contexte',
      session: 'Sesio',
      runtimeSessionElapsed: 'Ntango ya sesio eleki',
      yoloOn:
        'YOLO ezali — ezali kondimela noki bakomande ya likama. Finá mpo kozimisa yango. Shift+click ebongolaka yango na mokili mobimba.',
      yoloOff:
        'YOLO ezali kozimisami — finá mpo kondimela noki bakomande ya likama. Shift+click ebongolaka yango na mokili mobimba.',
      modelNone: 'ezali te',
      noModel: 'modelo ezali te',
      switchModel: 'Bongola modelo',
      openModelPicker: 'Fungola moponi ya modelo',
      modelPinned: 'ebakami na yo; masolo ya sika esalelaka yango na esika ya default ya Parameter',
      unknown: 'eyeyaki te',
      restart: 'kobanda lisusu',
      update: 'Kosala',
      updateInProgress: 'Update ezali kosala',
      commitsBehind: (count, branch) => `${count} komiti ${count === 1 ? '' : 's'} sima ya ${branch}`,
      desktopVersion: version => `OpenAmer aplikasyon versyɔn ${version}`,
      backendVersion: version => `Nsimá ya aplikasio v${version}`,
      clientLabel: version => `Mosaleli v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Mosika: ${host}`,
      connectionCloud: host => `Lipata: ${host}`,
      connectionCloudTooltip: host => `Ekangami na OpenAmer Cloud na ${host} · kanda mpo na koyoka`,
      connectionSshTooltip: host => `Ekangami na SSH na ${host} · kanda mpo na koyoka`,
      connectionRemoteTooltip: host => `Ekangami na remote backend ${host} · kanda mpo na koyoka`,
      backendLabel: version => `sistɛmɛ ya nsima v${version}`,
      commit: sha => `bokomi ${sha}`,
      branch: branch => `branche ${branch}`,
      closeCommandCenter: 'Kofungola Command Center',
      openCommandCenter: 'Fungola Command Center',
      showTerminal: 'Komonyisa terminal',
      hideTerminal: 'Kofukisa terminal',
      gateway: 'Ekuke ya nzela',
      gatewayReady: 'ekolanda',
      gatewayNeedsSetup: 'esengeli setup',
      gatewayChecking: 'kotala',
      gatewayConnecting: 'ekangami ngai',
      gatewayOffline: 'te na internet',
      gatewayRestarting: 'kobanda lisusu…',
      gatewayTitle: 'Etat ya OpenAmer inference gateway',
      agents: 'Ba-agent',
      closeAgents: 'Kofukisa agents',
      openAgents: 'Fungola agents',
      subagents: count => `${count} mwana-agent${count === 1 ? '' : 's'}`,
      failed: count => `${count} ekweyaki`,
      running: count => `${count} ezali kosala`,
      cron: 'Mokano ya ntango',
      openCron: 'Fungola cron jobs',
      webhooks: 'Ba webhook',
      openWebhooks: 'Fungola webhooks',
      starmap: 'Graph ya Memory',
      openStarmap: 'Fungola memory graph',
      turnRunning: 'Ezali kosala',
      currentTurnElapsed: 'Mokolo ya sika esili',
      contextUsage: 'Botúmí ya context',
      modelTitle: (provider, model) => `Modɛlɛ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      noOptions: 'Ezali na option moko te mpo na model oyo',
      options: 'Bapɔni',
      thinking: 'Kokanisa',
      fast: 'Kasi',
      effort: 'Makasi',
      minimal: 'Moke mpenza',
      low: 'Moke',
      medium: 'Makasi moke',
      high: 'Makasi',
      xhigh: 'Makasi mingi',
      max: 'Maksimom',
      ultra: 'Ya Likoló',
      updateFailed: 'Kozongisa model ekwei',
      fastFailed: 'Kozongisa fast mode ekwei'
    },
    gatewayMenu: {
      gateway: 'Nzelá ya kokɔta',
      connected: 'Ekangami',
      connecting: 'Ekangami ngai',
      offline: 'Na réseau te',
      inferenceReady: 'Inference ekolanda',
      inferenceNotReady: 'Inference ekolanda te',
      checkingInference: 'Kotala inference',
      disconnected: 'Ekangami te',
      openSystem: 'Fungola panel ya system',
      connection: label => `Kokanisela: ${label}`,
      recentActivity: 'Misala ya sika',
      viewAllLogs: 'Tala logs nyonso →',
      messagingPlatforms: 'Plateforme ya messaging'
    },
    approvalMode: {
      title: 'Mode ya kopesa mibali',
      ariaLabel: mode => `Mode ya kopesa mibali: ${mode}`,
      manual: 'Na maboko',
      manualDescription: 'Tuna liboso ya misala oyo esengeli mibali',
      smart: 'Mayele',
      smartDescription: 'Tala misala mpe tuna soki esengeli',
      off: 'Te',
      offDescription: 'Kosalisa kozongisa mibali te'
    }
  },
  updates: {
    stages: {
      idle: 'Eyebanji…',
      prepare: 'Eyebanji…',
      fetch: 'Ekatoma…',
      pull: 'Ekatika pene…',
      pydeps: 'Esilika…',
      update: 'Eyekota OpenAmer…',
      rebuild: 'Eyebongola app ya desktop…',
      restart: 'Ezongisa OpenAmer…',
      done: 'Kota ebetu',
      manual: 'Kota terminali',
      guiSkew: 'Kota app ya desktop',
      error: 'Kota esimbi'
    },
    checking: 'Talala kota…',
    checkFailedTitle: 'Tokokaki te kontrôlé ba mises à jour',
    tryAgain: 'Koba lisusu',
    notAvailableTitle: 'Kota ezali',
    unsupportedMessage: 'Version oyo ya OpenAmer ekotaki esala kota na mosala na app.',
    connectionRetry: 'Talala connexion oyo koba lisusu.',
    latestBody: 'Oko version ya labaki.',
    latestBodyBackend: 'Backend ekoti version ya labaki.',
    allSetTitle: 'Bobongisi mot',
    availableTitle: 'Kota ya boye ezali',
    availableBody: 'Version ya boye ya OpenAmer ebanzi instalɛ.',
    availableTitleBackend: 'Kota ya backend ezali',
    availableBodyBackend: 'Version ya sika ya OpenAmer backend ezali mpo na kofungola.',
    availableBodyNoChangelog: 'Version ya sika ezali. Biloko ya sika ekomama te mpo na ndenge ya kofungola oyo.',
    updateNow: 'Update sikoyo',
    maybeLater: 'Mbala mosusu',
    moreChanges: count => `+ ${count} mbongwana mosusu ${count === 1 ? '' : 's'} ezali na kati.`,
    manualTitle: 'Update na terminal na yo',
    manualBody: 'Ofungoli OpenAmer na command line, mpo na yango updates esalema kuna. Baka oyo na terminal na yo:',
    manualPickedUp: 'OpenAmer ekozwa version ya sika mbala ekoyeba sika yo efungoli yango.',
    guiSkewTitle: 'Update app ya desktop',
    guiSkewBody:
      'Backend esalami, kasi app ya desktop ekongwana te. Update tolinga OpenAmer desktop app (AppImage / .deb / .rpm na yo) mpo ekongwana.',
    copy: 'Kopa',
    copied: 'Ekopié',
    done: 'Esili',
    applyingBody:
      'OpenAmer updater ekofungola window na yango mpe ekofungola OpenAmer mbala ekosila. S’il vous plaît, efungola OpenAmer yo moko ntango ezali kosala update.',
    applyingBodyBackend:
      'Backend ya mosika ezali kosala update mpe ekobanda lisusu. OpenAmer ekobongisa connection mbala ekozonga.',
    applyingClose: 'Window oyo ekofungama ntango update ezali kosala, nsima OpenAmer ekofungama moko.',
    errorTitle: 'Update esili te',
    errorBody: 'Ezali mabe te — eloko moko te ekotelemi. Okoki kozela lisusu sikoyo.',
    notNow: 'Te sikoyo',
    applyStatus: {
      preparing: 'Kosala update backend…',
      pulling: 'Backend ezali kosala update…',
      restarting: 'Backend ezali kobanda lisusu mpo na update…',
      notAvailable: 'Update ezali te mpo na backend oyo.',
      failed: 'Update ya backend ekimi.',
      noReturn: 'Backend ezongani te. Update ekoki kosila te — tala backend host.'
    },
    appErrors: {
      updateLocked:
        'Update ekimi: window mosusu ya OpenAmer to terminal oyo ezali kosala openamer efungoli yango. Funga yango mpe sala lisusu.',
      updateFailed: 'Update esili te. Ezali mabe te — eloko moko te ekotelemi. Okoki kozela lisusu sikoyo.'
    }
  },
  desktop: {
    deleteFailed: 'Longola lokotela',
    archived: 'Ezaravi',
    archiveFailed: 'Ezara lokotela',
    cwdChangeFailed: 'Kakombola eteyamboli mosala lokotela',
    cwdStagedTitle: 'Eteyamboli mosala lokotela ekomboli',
    cwdStagedMessage:
      'Sala ko restartiser backend ya desktop molakaka eteyamboli mosala lokotela na session oyo aktifi.',
    modelSwitchFailed: 'Kakombolo modèle lokotela',
    sessionExported: 'Session exporti',
    sessionExportFailed: 'Kweza session ekotela',
    imageSaved: 'Image sali',
    downloadStarted: 'Download equmeli',
    restartToUseSaveImage: 'Sala ko restartiser OpenAmer Desktop mba kosala image.',
    restartToSaveImages: 'Sala ko restartiser OpenAmer Desktop mba kosala image',
    imageDownloadFailed: 'Download image ekotela',
    openImage: 'Zamba image',
    savingImage: 'Kozala image',
    imagePreviewFailed: 'Preview image ekotela',
    imageAttach: 'Kanga image',
    imageWriteFailed: 'Koyeba image na diski kokanga.',
    imageAttachFailed: 'Kanga image ekotela',
    attachImages: 'Kanga image',
    clipboard: 'Presse-papiers',
    noClipboardImage: 'Kimona image na presse-papiers',
    clipboardPasteFailed: 'Kopaster na presse-papiers ekotela',
    dropFiles: 'Puta fichiers',
    handoff: {
      pickPlatform: 'Poner ye motungo',
      timedOut: 'Kozoteza gateway. `openamer gateway` ezali?',
      success: platform => `Atikaki na ${platform}. Zonga awa na ntango nyonso.`,
      systemNote: platform => `↻ Atikaki na ${platform} — zonga awa na ntango nyonso.`,
      failed: error => `Handoff ekwei: ${error}`
    },
    audioReadFailed: 'Ekoki kotanga audio oyo ekatisami tɛ̂',
    sessionUnavailable: 'Session ezali te',
    createSessionFailed: 'Ekoki kosala session ya sika te',
    promptFailed: 'Prompt elongaki te',
    providerCredentialRequired: 'Bakisa credential ya fournisseur liboso ya kotinda message ya liboso.',
    emptySlashCommand: 'commande slash ya pamba',
    desktopCommands: 'Ba commandes ya desktop',
    skillCommandsAvailable: count => `${count} ba commandes ya skill bazali.`,
    warningLine: message => `makebisi: ${message}`,
    yoloArmed: 'YOLO etyami mpo na chat oyo',
    yoloOff: 'YOLO ezipami',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} mpo na session oyo`,
    yoloTitle: 'Bomoi mbala moko',
    yoloToggleFailed: 'Ekoki te kobongola YOLO',
    profileStatus: current =>
      `Profil: ${current}. Salela /profile <name> to esaleli ya kopona "Session ya sika" mpo na kobanda lisolo na profil mosusu.`,
    unknownProfile: 'Profil eyebani te',
    noProfileNamed: (target, available) => `Profil oyo ebengami "${target}" ezali te. Oyo ezali: ${available}`,
    newChatsProfile: name => `Masolo ya sika ekosalela profil ${name}.`,
    setProfileFailed: 'Kotya profil ekoki te',
    sttDisabled: 'Kobongola maloba na makomi esalaka te na paramɛtrɛ.',
    stopFailed: 'Kotika ekoki te',
    regenerateFailed: 'Kobimisa lisusu ekoki te',
    editFailed: 'Kobongisa ekoki te',
    resumeFailed: 'Kozongela ekoki te',
    resumeStrandedTitle: 'Ekoki te kokotisa session oyo',
    resumeStrandedBody:
      'Likambo ya kokutana na session oyo ekwei mpe mibongiseli ya automatic esili. Tala soki gateway ezali kosala, mpe zonga lisusu.',
    resumeRetry: 'Zonga lisusu',
    nothingToBranch: 'Eloko moko te ya kokabola',
    branchNeedsChat: 'Banda to kokobisa lisusu lisolo liboso ya kokabola.',
    sessionBusy: 'Session ezali busy',
    branchStopCurrent: 'Tika mibongiseli ya sikoyo liboso ya kokabola lisolo oyo.',
    branchNoText: 'Message oyo eza na texte te ya kokabola.',
    branchTitle: n => `Draft: Kokabola #${n}`,
    branchFailed: 'Kokabola ekwei',
    downloadImage: 'Telecharger image'
  },
  errors: {
    genericFailure: 'Kosa moninga',
    boundaryTitle: 'Koba moninga na interface',
    boundaryDesc: 'Vue ekutani na erreur oyo ekanamaki te. Ba chats mpe ba paramètres na yo ezali na libateli.',
    reloadWindow: 'Recharger fenêtre',
    openLogs: 'Zamba ba journal'
  },
  ui: {
    search: {
      clear: 'Effacer recherche'
    },
    pagination: {
      label: 'Pagination',
      previous: 'Précédent',
      previousAria: 'Ye page précédente',
      next: 'Suivant',
      nextAria: 'Ye page suivante'
    },
    sidebar: {
      title: 'Barre latérale',
      description: 'Emonisaka sidebar ya mobile.',
      toggle: 'Emonisa to bomba Sidebar.'
    }
  },
  skills: {
    tabSkills: 'Mayele',
    tabToolsets: 'Bisaleli',
    tabHub: 'Talá Hub',
    all: 'Nyonso',
    searchSkills: 'Luká mayele...',
    searchToolsets: 'Luká bisaleli...',
    refresh: 'Bongisá mayele',
    refreshing: 'Ezali kobongisa mayele',
    loading: 'Ezali kokɔtisa makoki...',
    hub: {
      installed: 'Ekokɔtisami',
      install: 'Kokɔtisa',
      installing: 'Ezali kokɔtisa...',
      uninstall: 'Kolongola',
      uninstalling: 'Ezali kolongola...',
      updateAll: 'Bongisa oyo ekɔtisami',
      updating: 'Ezali kobongisa...',
      preview: 'Kotala liboso',
      scan: 'Kotala',
      scanning: 'Ezali kotala...',
      close: 'Kanga',
      files: 'Mikanda',
      noReadme: 'Mayele oyo ezali na preview ya SKILL.md te.',
      trust: {
        builtin: 'ya kati',
        trusted: 'ya kolikya',
        community: 'ya bato'
      },
      verdictSafe: 'Libaku te',
      verdictCaution: 'Keba',
      verdictDangerous: 'Libaku',
      policyAllow: 'Kokɔtisa epesami nzela',
      policyAsk: 'Tala liboso ya kokɔtisa',
      policyBlock: 'Kokɔtisa ekangami na mibeko',
      noFindings: 'Makambo ya bokebi te.',
      updateStarted: 'Ezali kobongisa mayele oyo ekɔtisami...',
      actionFailed: 'Mosala ya mayele elongobi te',
      actionLog: 'Buku ya misala',
      loadFailed: 'Esika ya mayele ekoki kofungwama te',
      previewFailed: 'Kotala liboso ya mayele elongobi te',
      scanFailed: 'Kotala bokebi elongobi te',
      searchFailed: 'Boluki na esika ya mayele elongobi te',
      searchPlaceholder: 'Luka na Hub ya mayele',
      search: 'Luka',
      searching: 'Koluka...',
      connectingHubs: 'Kosangana na ba Hub ya mayele...',
      connectedHubs: 'Ba Hub oyo esangani:',
      featured: 'Mayele eponami',
      landingHint:
        'Luka na Hub mpo na kotala mayele oyo ekoki kobakama uta na index officiel, GitHub, mpe ba source ya communauté.',
      noResults: 'Mayele oyo ekokani ekutani na Hub te.',
      resultCount: (count, ms) => `${count} mbano${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ntango esili: ${sources}`,
      findings: count => `${count} eloko ezwami${count === 1 ? '' : 's'}`,
      installStarted: name => `Kotya ${name}...`,
      uninstallStarted: name => `Kolongola ${name}...`
    },
    noSkillsTitle: 'Mayele ekutani te',
    noSkillsDesc: 'Meka koluka na ndenge ya monene to na kategori mosusu.',
    noToolsetsTitle: 'Bisaleli ekutani te',
    noToolsetsDesc: 'Meka koluka na fraze ya monene.',
    noDescription: 'Ndimbola te.',
    configured: 'Ebongisami',
    needsKeys: 'Esengi bafungola',
    visionModelHint:
      'Bomoni esalelaka bobongisi ya model ya lisalisi — model oyo ekoki kosala na bilili eponami kuna, kasi te na fournisseur moko awa.',
    visionModelLink: 'Pona model ya bomoni na Paramɛtrɛ → Ba model',
    skillsLoadFailed: 'Mayele ekokaki kofungwama te',
    toolsetsRefreshFailed: 'Bisaleli ekokaki kobongisama lisusu te',
    skillEnabled: 'Mayele efungolami',
    skillDisabled: 'Mayele ekangami',
    toolsetEnabled: 'Bisaleli bifungolami',
    toolsetDisabled: 'Bisaleli bikangami',
    sortMostUsed: 'Ya kosalelama mingi',
    sortMostUsedDesc: '↓ Ya kosalelama mingi',
    sortLeastUsedAsc: '↑ Ya kosalelama moke',
    enableAll: 'Fungola nyonso',
    disableAll: 'Kanga nyonso',
    disableUnused: 'Kanga oyo esalelami te',
    bulkNoChange: 'Eloko ya kobongisa te.',
    provenance: {
      agent: 'Eyekolami',
      bundled: 'Ya kati',
      hub: 'Esika ya bokutani'
    },
    changesApplyNewSessions: 'Mbongwana esalaka na ba session ya sika.',
    skillUpdated: 'Mayele ebongisami',
    edit: 'Bongisa',
    archive: 'Bomba',
    skillArchivedTitle: 'Mayele ebombami',
    skillArchivedMessage: 'Ekoki kozongisama na nzela ya openamer curator restore.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Masanga ya bisaleli ${enabled}/${total} efungwami`,
    configureToolset: label => `Bongisa ${label}`,
    toggleToolset: label => `Fungola to kanga lisanga ya bisaleli ${label}`,
    appliesToNewSessions: name => `${name} etali ba session ya sika.`,
    failedToUpdate: name => `Kozongisa ${name} na sika esimbi te`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} ezongisami na sika mpo na ba session ya sika.`,
    usageCount: count => `esalelami mbala ${count}×`,
    emptyNoneFound: noun => `${noun} ezwami te`,
    emptyNothingMatches: query => `Eloko moko te ekokani na “${query}”.`,
    emptyNoneAvailable: noun => `${noun} ezali naino te.`,
    tabPlugins: 'Ba Plugin',
    searchPlugins: 'Luka ba plugin...',
    pluginsCount: n => `${n} ba plugins`,
    pluginsEmptyTitle: 'Ya plugin moko te emonani',
    pluginsEmptyDesc:
      'Tia moko kobanda na Git repository na likolo — ba plugin ya agent ekotambola te soki eza te enabled.',
    pluginsNoMatch: 'Ya plugin moko te ekutani na lolu oyo',
    pluginsLoadFailed: 'Ekoki te kotia ba plugin',
    pluginsInstall: 'Kɔtisa',
    pluginsInstallOk: name => `Plugin "${name}" etiami`,
    pluginsInstallFailed: 'Kotia ekokelaki te',
    pluginsInstallPlaceholder: 'owner/repo to https://github.com/owner/repo',
    pluginsRescan: 'Kotala lisusu',
    pluginsRescanFailed: 'Kotala lisusu ekokelaki te',
    pluginsStatusDisabled: 'ekitisi',
    pluginsStatusEnabled: 'ekitisi te',
    pluginsSearchFailed: 'Lolu na GitHub ekokelaki te',
    pluginsDiscoverAction: query => `Luka na GitHub mpo na "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ba-repo oyo ezali na etiketi openamer-plugin mpo na "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Eloko moko te na GitHub mpo na "${query}" — lolu emonisi se ba repositories oyo ezali na topic openamer-plugin, mpe lolu ya GitHub oyo eza na authentication ezali na limite. Tia owner/repo ya solo na likolo.`,
    pluginsStatusInactive: 'ekitisi',
    pluginsToggleFailed: 'Ekoki te kobongola état ya plugin'
  },
  starmap: {
    title: 'Graph ya memoire',
    close: 'Kanga graph ya memoire',
    refresh: 'Bongisa lisusu',
    memory: 'Memoire',
    filterAll: 'Nyonso',
    filterUsed: 'Esalelami',
    filterLearned: 'Eyekolami',
    loadFailed: 'Ekoki kofungola graph ya memoire te',
    loading: 'Ezali kofungwama…',
    emptyTitle: 'Eloko eyebi nanu te',
    emptyDesc: 'Ntango OpenAmer atongi mayele mpe makundoli mpo na mosala na yo, emonanaka awa.',
    share: 'Kabola karte',
    shareHint:
      'Kopi code mpo na kokabola karte oyo, to kotia moko mpo na kokɔtisa. Ezali kaka na bokati, te makundoli to mayele na yo.',
    shareTitle: 'Kokɔtisa / kobimisa karte',
    sharePlaceholder: 'Kotia code ya karte…',
    copy: 'Kopi code ya karte',
    copied: 'Ekopi!',
    importMap: 'Kokɔtisa karte',
    importBtn: 'Kokɔtisa',
    importEmpty: 'Kotia code ya karte mpo na kokɔtisa yango.',
    importedBadge: 'karte ekɔtisami',
    resetToMine: 'Zonga na karte na ngai',
    subtitle: (nodes, clusters) => `${nodes} makoki na biteni ${clusters}`,
    viewGraph: 'Elilingi ya boyokani',
    importSuccess: nodes => `Karte etyami na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  commandCenter: {
    pets: {
      error: 'Tokokaki kokuta galeri ya petdex te.',
      staleBackend: 'Bimisa OpenAmer lisusu mpo na kosalela banyama — sistema ya sima ezali liboso ya eteni oyo.',
      empty: 'Banyama oyo ekokani ezali te.',
      turnOff: 'Kokanga',
      turnOn: 'Kofungola',
      installed: 'Etyamaki',
      generatedTag: 'Esalemaki',
      adoptFailed: 'Tokokaki kozwa nyama yango te.',
      toggleFailed: 'Tokokaki kokanga/kofungola nyama te.',
      noneAvailable: 'Nyama ezali te — pona moko na nse mpo na kotya.',
      title: 'Ba nyama ya ndako',
      placeholder: 'Luka ba nyama ya ndako…',
      loading: 'Ezali kokɔtisa galeri ya petdex…'
    },
    generatePet: {
      title: 'Salá nyama',
      placeholder: 'Limbolela nyama mpo na kosala…',
      promptHint: 'Koma ndimbola, sima finá Enter mpo na kosala bomoni minei.',
      readyHint: 'Finá Enter mpo na kosala bomoni minei na ndimbola na yo.',
      generate: 'Salá',
      generating: 'Ezali kosala…',
      retry: 'Meká lisusu',
      hatch: 'Bimisa',
      spawning: 'Ezali kobimisa…',
      hatching: 'Ezali kobimisa nyama na yo…',
      hatchingSub: 'Ezali kopesa yango bomoi…',
      hatched: 'Ebimi!',
      hatchComposing: 'Ezali kosangisa yango…',
      hatchSaving: 'Pene na kokoma…',
      namePlaceholder: 'Pesa nyama na yo nkombo',
      staleBackend: 'Bongisa OpenAmer mpo na kosala banyama.',
      backgroundHint: 'Okoki kokanga oyo — OpenAmer akoyebisa yo ntango esili.',
      slowProviderHint: 'Oyo ekoki kozwa miniti mingi',
      remix: 'Bongisa lisusu',
      remixConfirmTitle: 'Bongisa bomoni oyo?',
      remixConfirmBody: 'Oyo esalaka bikelamu ya sika na kozwa oyo lokola ebandeli. Ekoki kozwa miniti mingi.',
      genericError: 'Kosala ekweaki — meká lisusu to pona likanisi.',
      referenceImageTooLarge: 'Elilingi ya ndakisa ezali monene mingi. Salá moko na nse ya 16 MB.',
      referenceImageInvalid: 'Tokokaki kotanga elilingi ya ndakisa yango te. Meká PNG, JPG, WebP, to GIF.',
      adopt: 'Zwa',
      startOver: 'Bandá lisusu',
      hatchRow: (_state, done, total) => `Koyema elilingi ${done} kati na ${total}…`
    },
    installTheme: {
      title: 'Tyá motindo…',
      pageTitle: 'Tyá motindo',
      placeholder: 'Luka na VS Code Marketplace...',
      loading: 'Ezali koluka na Marketplace...',
      error: 'Ekoki kokóma na zando te.',
      empty: 'Mitindo oyo ekokani ezali te.',
      install: 'Tya',
      installing: 'Ezali kotya...',
      installed: 'Etyami',
      installs: count => `${count} botyami`
    },
    close: 'Kanga centre ya ba commandes',
    paletteTitle: 'Palette ya ba commandes',
    back: 'Zonga',
    searchPlaceholder: 'Luka ba sessions, ba vues, mpe ba actions',
    goTo: 'Kende na',
    goToSession: 'Kende na session',
    branches: 'Ba branches',
    commands: 'Ba commandes',
    commandCenter: 'Centre ya ba commandes',
    appearance: 'Bomonani',
    settings: 'Ba paramètres',
    changeTheme: 'Bongisa thème',
    changeColorMode: 'Bongisa mode ya couleur…',
    deleteSession: 'Longola session',
    noSessions: 'Session ezali naino te.',
    gatewayRunning: 'Gateway ya nsango ezali kosala',
    gatewayStopped: 'Gateway ya nsango esalaka lisusu te',
    restartGateway: 'Kobanda gateway lisusu',
    gatewayRestartFailed: 'Kobanda gateway lisusu ekokaki te.',
    updateOpenAmer: 'Bongisa OpenAmer',
    actionRunning: 'ezali kosala',
    actionDone: 'esili',
    actionFailed: 'ekokaki te',
    actionStartedWaiting: 'Mosala ebandi, ezali kozela etat...',
    loadingStatus: 'Ezali kokotisa etat...',
    recentLogs: 'Logs ya sika',
    noLogs: 'Logs ekotaki naino te.',
    statApiCalls: 'Appels API',
    statTokens: 'Tokens ekoti/ebimi',
    statCost: 'Ntalo ekanami',
    loadingUsage: 'Ezali kokotisa bosaleli...',
    retry: 'Meka lisusu',
    dailyTokens: 'Tokens ya mokolo',
    input: 'ekoti',
    output: 'ebimi',
    noDailyActivity: 'Aktivite ya mokolo ezali te.',
    topModels: 'Ba modèles ya liboso',
    noModelUsage: 'Bosaleli ya modèle ezali naino te.',
    topSkills: 'Makoki ya liboso',
    noSkillActivity: 'Aktivite ya makoki ezali naino te.',
    logFile: 'Fichier ya logs',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Filtre ba lignes ya logs...',
    maintenance: {
      doctor: 'Sala doctor',
      doctorDesc: 'Tala santé ya installation, config mpe ba fournisseurs',
      securityAudit: 'Audit ya sécurité',
      securityAuditDesc: 'Tala config mpe makoki mpo na ba paramètres ya likama',
      backup: 'Sala backup',
      backupDesc: 'Kozipa config, ba souvenirs, makoki mpe sessions',
      debugShare: 'Kokabola debug',
      debugShareDesc: 'Tinda rapport ya kobomba makambo + logs, zwa ba liens ya kokabola (elimwaka yango moko na 6h)',
      debugShareRunning: 'Kotinda rapó ya debug...',
      debugShareLinks: 'Ba liens ya kokabola',
      debugShareFailed: 'Kokabola debug ekweyi',
      copyLink: 'Kopíya lien',
      linkCopied: 'Lien epíyami',
      curator: 'Mokengeli ya mayele',
      curatorDesc: 'Bokengi ya sima oyo ebombaka mayele ya kala oyo esalemi na agent',
      curatorPaused: 'Etɛlɛmi',
      curatorActive: 'Ezalí na mosala',
      curatorDisabled: 'Epekisami',
      curatorNeverRan: 'Esalaki liboso te',
      pause: 'Kotɛlɛma',
      resume: 'Kokoba',
      runNow: 'Salá sikoyo',
      memoryData: 'Ba données ya memory',
      memoryDataDesc: 'Bafichier ya memory ya kati oyo ekɔtisami na session nyonso',
      builtinMemory: 'ya kati',
      memoryFile: 'Memory ya agent (MEMORY.md)',
      userFile: 'Profil ya mosaleli (USER.md)',
      empty: 'pamba',
      resetMemory: 'Kozongisa memory',
      resetUser: 'Kozongisa profil',
      resetAll: 'Kozongisa mibale nyonso',
      resetFailed: 'Kozongisa memory ekweyi',
      running: 'Ezali kosala...',
      viewLog: 'Log ya misala',
      runOps: 'Botali ya mikakatano',
      curatorLastRun: when => `Bosaleli ya nsuka ${when}`,
      memoryProvider: name => `Mopesi oyo azali kosala: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Kolongola ${target}? Okoki kozongisa yango te.`,
      resetDone: files => `${files} elongolami.`,
      actionStarted: name => `${name} ebandi — kolanda makambo ya sika na mokanda ya misala...`,
      actionFailed: name => `${name} ekoki kobanda te`
    },
    startInBranch: branch => `Lisolo ya sika na ${branch}`,
    settingsFields: 'Bisika ya kobongisa',
    mcpServers: 'Basɛrvɛrɛ ya MCP',
    archivedChats: 'Masolo ebombama',
    sections: {
      maintenance: 'Bobateli',
      sessions: 'Biteni ya mosala',
      system: 'Ebongiseli',
      usage: 'Bosaleli'
    },
    sectionDescriptions: {
      maintenance: 'Boluki mikakatano, bakopi ya bobateli, mobongisi mpe baoyo ebombami na bokundoli',
      sessions: 'Luka mpe tambwisa biteni ya mosala',
      system: 'Ezalela, mikanda ya misala mpe misala ya ebongiseli',
      usage: 'Bosaleli biteni ya maloba, ntalo mpe mosala ya makoki na boumeli ya ntango'
    },
    nav: {
      newChat: {
        title: 'Lisolo ya sika',
        detail: 'Banda lisolo ya sika'
      },
      settings: {
        title: 'Mabongisi',
        detail: 'Bongisa OpenAmer ya ordinatɛrɛ'
      },
      skills: {
        title: 'Makoki',
        detail: 'Mayele, bisaleli mpe basɛrvɛrɛ MCP'
      },
      messaging: {
        title: 'Bansango',
        detail: 'Bongisa Telegram, Slack, Discord mpe mosusu'
      },
      artifacts: {
        title: 'Biloko ebimisami',
        detail: 'Tala biloko ebimisami'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Etando ya masolo',
        detail: 'Luka, kangisa mpe tambwisa masolo'
      },
      system: {
        title: 'Etando ya sistɛmi',
        detail: 'Ezaleli ya ekuke, bakundukumbu, kobandisa lisusu/kobongisa'
      },
      usage: {
        title: 'Etando ya bosaleli',
        detail: 'Jetɔ, ntalo mpe misala ya makoki'
      }
    },
    providerNavigate: 'Kotambola',
    providerSessions: 'Bifandi',
    refresh: 'Kozongisa sika',
    refreshing: 'Kozongisa sika...',
    noResults: 'Ezali na mbano moko te oyo ekokani.',
    pinSession: 'Kokanga efandi na likoló',
    unpinSession: 'Kolongola efandi na likoló',
    exportSession: 'Kobimisa efandi',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Biteni ya mosala oyo ezali kosala ${count}`,
    days: count => `${count} mikolo`,
    statSessions: 'Biteni ya mosala',
    actualCost: cost => `ya solo ${cost}`,
    noUsage: period => `Esalelamaki te na mikolo ${period} oyo eleki.`,
    actions: count => `${count} misala`
  },
  agents: {
    close: 'Kanga ba agent',
    title: 'Kobimisa nzete',
    subtitle: 'Mosala ya ba subagent na libongo mpo na mbala ya sikoyo.',
    emptyTitle: 'Ba subagent na libongo te',
    emptyDesc: 'Ntango mbala ekaboli mosala, ba agent ya bana bazali kotinda progres na bango awa.',
    running: 'Ezali kokende',
    failed: 'Ekweyaki',
    done: 'Esilaki',
    streaming: 'Ezali kotinda',
    files: 'Ba fichiers',
    ageNow: 'sikoyo',
    moreFiles: count => `+${count} bafisyé mosusu`,
    delegation: index => `Bokaboli mosala ${index}`,
    workers: count => `Basali ${count}`,
    workersActive: count => `${count} ezali kosala`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ezali kosala`,
    failedCount: count => `${count} elongi te`,
    toolsCount: count => `Bisaleli ${count}`,
    filesCount: count => `Bafisyé ${count}`,
    updatedAgo: age => `Ebongisami ${age}`,
    ageSeconds: seconds => `Eleki segɔndi ${seconds}`,
    ageMinutes: minutes => `Eleki miniti ${minutes}`,
    ageHours: hours => `Eleki ngonga ${hours}`,
    ageDays: days => `Eleki mikolo ${days}`,
    durationSeconds: seconds => `segonde ${seconds}`,
    durationMinutes: (minutes, seconds) => `miniti ${minutes} segonde ${seconds}`,
    tokens: value => `biteni ${value}`
  },
  messaging: {
    search: 'Koluka messaging...',
    loading: 'Ezali kokɔtisa ba plateformes ya messaging...',
    loadFailed: 'Ba plateformes ya messaging ekɔtaki te',
    states: {
      connected: 'Ekangami',
      connecting: 'Ezali kokangama',
      disabled: 'Epekisami',
      fatal: 'Libunga',
      gateway_stopped: 'Gateway ya messaging etɛlɛmi',
      not_configured: 'Esengeli kobongisa',
      pending_restart: 'Esengeli kobanda lisusu',
      retrying: 'Ezali komeka lisusu',
      startup_failed: 'Kobanda ekweyi'
    },
    unknown: 'Eyebani te',
    hintPendingRestart: 'Banda lisusu gateway na barre ya statut mpo na kokɔtisa mbongwana oyo.',
    fieldCopy: {
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Pesa nzela na basaleli nyonso ya Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Cheneli ya ndako'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Pesa nzela na basaleli nyonso ya QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Cheneli ya ndako ya QQ',
        help: 'Cheneli to lingomba ya ebandeli mpo na kotinda na cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nkombo ya cheneli ya ndako ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Salela token ya bot ewuti na OAuth & Permissions nsima ya kotia app na yo ya Slack.',
        placeholder: 'Bakisa token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Salela token ya niveau ya app oyo esengeli mpo na Socket Mode.',
        placeholder: 'Bakisa token ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ba ID ya basaleli ya Slack oyo epesami nzela',
        help: 'Epesami. Ba ID ya basaleli ya Slack ekabwani na virgule.'
      },
      MATTERMOST_URL: {
        label: 'URL ya serveur',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ba ID ya basaleli oyo epesami nzela',
        help: 'Epesami. Ba ID ya basaleli ya Mattermost ekabwani na virgule.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya kokɔta'
      },
      MATRIX_USER_ID: {
        label: 'ID ya mosaleli bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ba ID ya basaleli ya Matrix oyo epesami nzela',
        help: 'Epesami. Ba ID ya basaleli ekabwani na virgule na format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya bridge ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge ya signal-cli REST oyo ezali kotambola.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nimero ya telefone',
        help: 'Nimero oyo ekomamaki na bridge na yo ya signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Basaleli ya Signal oyo epesami nzela',
        help: 'Epesami. Ba identifiant ya Signal ekabwani na virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Fungola bridge ya WhatsApp',
        help: 'Esetami automatiquement na toggle ya nse. Tiká yango soki oyebi malamu te ete osengeli na yango.'
      },
      WHATSAPP_MODE: {
        label: 'Mode ya bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Basaleli ya WhatsApp oyo epesami nzela',
        help: 'Epesami. Ba nimero ya telefone to ba ID ya WhatsApp ekabwani na virgule.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Kela bot na @BotFather, sima pakisá token oyo e pesi yo.',
        placeholder: 'Pakisá token ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ba ID ya basaleli ya Telegram epesameli nzela',
        help: 'Ependami. Ba ID ya mituya bakabwani na virgule uta @userinfobot. Soki ezali te, moto nyonso akoki kotinda DM na bot na yo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Esengeli kaka na ba réseau oyo Telegram epekisami.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Kela application na Discord Developer Portal, bakisa bot, sima pakisá token na yango.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ba ID ya basaleli ya Discord epesameli nzela',
        help: 'Ependami. Ba ID ya basaleli ya Discord bakabwani na virgule.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Style ya eyano',
        help: 'liboso, nyonso, to ebimisami te.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Pesa nzela na basaleli nyonso ya Discord',
        help: 'Mpo na développement kaka. Soki true, moto nyonso akoki kotinda DM na bot na liste ya nzela te.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya canal ya ndako',
        help: 'Canal oyo bot etindaka bansango ya liboso (mbimisano ya cron, bakundoli).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nkombo ya canal ya ndako',
        help: 'Nkombo ya bozwi mpo na canal ya ndako na ba logs mpe na mbimisano ya statu.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Pesa nzela na basaleli nyonso ya iMessage',
        help: 'Soki true, tika liste ya nzela ya BlueBubbles.'
      }
    },
    hintGatewayStopped: 'Bandisa gɛtwe uta na barre ya état mpo na kokangama.',
    credentialsSet: 'Ba identifiants ebongisami',
    needsSetup: 'Esengeli kobongisama',
    gatewayStopped: 'Gɛtwe ya bansango etɛlɛmi',
    getCredentials: 'Zwá ba identifiants na yo',
    openSetupGuide: 'Fungola guide ya kobongisa',
    required: 'Esengeli',
    recommended: 'Ependami',
    noTokenNeeded:
      'Plateforme oyo esengeli token te awa. Salá na guide ya kobongisa likoló, sima fungola yango na nse.',
    enabled: 'Efungolami',
    disabled: 'Ebakisami',
    unsavedChanges: 'Mbongwana ebikisami te',
    saving: 'Ezali kobikisa...',
    saveChanges: 'Bikisa mbongwana',
    saved: 'Ebikisami',
    replaceValue: 'Bongola valeur oyo ezali',
    openDocs: 'Fungola mikanda',
    restartToApply: 'Mbongwana oyo ebandi kosala sima ya kofungola gɛtwe lisusu.',
    restartToReconnect: 'Ba identifiants ya sika ebandi kosala sima ya kofungola gɛtwe lisusu.',
    advanced: count => `Ya likolo (${count})`,
    clearField: key => `Pangusa ${key}`,
    enableAria: name => `Fungola ${name}`,
    disableAria: name => `Kanga ${name}`,
    platformEnabled: name => `${name} efungwami`,
    platformDisabled: name => `${name} ekangami`,
    setupSaved: name => `Bobongisi ya ${name} ebombami`,
    keyCleared: key => `${key} epangwami`,
    setupUpdated: name => `Bobongisi ya ${name} ebongwani.`,
    failedUpdate: name => `Ekoki kobongisa ${name} te`,
    failedSave: name => `Ekoki kobomba ${name} te`,
    failedClear: key => `Elongi te kopɛtola ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Luka ba webhooks...',
    loading: 'Ezali kokɔtisa ba webhooks...',
    loadFailed: 'Bakangisi ya web ekoki kokɔtisama te',
    subscriptions: (count: number) => `Baabonema (${count})`,
    hint: 'Mbongwana ya baabonema esalelamaka mbala moko ntango moyambi azali kosala. Baabonema oyo ekangami eboyaka makambo oyo ezali kokɔta.',
    empty: 'Baabonema ya bakangisi ya web ezali naino te.',
    disabledTitle: 'Moyambi ya bakangisi ya web akangami',
    disabledBody:
      'Bakangisi ya web ezali na esika na yango moko ya boyokani. Fungolá yango awa mpo na koyamba makambo oyo ezali kokɔta na HTTP; banzela ya masolo esengeli kaka ntango abonema ezali kotinda na Telegram, Discord, Slack, to na nzela mosusu.',
    enable: 'Fungolá bakangisi ya web',
    enabling: 'Kofungola...',
    enabled: (name: string) => `Efungwami: "${name}"`,
    disabled: (name: string) => `Ekangami: "${name}"`,
    enableRow: 'Fungola',
    disableRow: 'Kanga',
    delete: 'Longola',
    deleting: 'Kolongola...',
    deleted: 'Ekanganeli ya liyebisi elongolami',
    deleteTitle: 'Longola ekanganeli ya liyebisi',
    deleteDescPrefix: 'Yango ekolongola mpo na libela ',
    deleteDescSuffix: '. Okoki kozongisa yango te.',
    deleteFailed: (name: string) => `Kolongola "${name}" elongi te`,
    toggleFailed: (name: string) => `Kobongisa "${name}" elongi te`,
    newSubscription: 'Bokomi ya sika',
    restarting: 'Ekuke ezali kobanda lisusu...',
    restartNeeded: 'Webhooks efungolami, kasi esengeli kobanda ekuke lisusu liboso moyambi ekóma na nzela.',
    restartGateway: 'Bandá ekuke lisusu',
    restartingGateway: 'Ezali kobanda lisusu...',
    restartFailed: (detail: string) => `Kobanda ekuke lisusu elongi te${detail}`,
    enabledRestarting: 'Webhooks efungolami; ekuke ezali kobanda lisusu...',
    all: '(nyonso)',
    deliverOnly: 'tindá kaka',
    createdTitle: 'Bokomi esalemi',
    createdSecretHint: 'Kopá sekele sikoyo — ekomonisama kaka mbala moko.',
    webhookUrl: 'URL ya ekangeli ya web',
    secretOnce: 'Secret (prikazano jednom)',
    done: 'Gotovo',
    fieldName: 'Ime',
    fieldNamePlaceholder: 'npr. github-push',
    fieldDescription: 'Ndimbola',
    fieldDescriptionPlaceholder: 'Što ovaj webhook radi (opcionalno)',
    fieldEvents: 'Događaji',
    fieldEventsPlaceholder: 'odvojeno zarezom, ostavite prazno za sve',
    fieldSkills: 'Makoki',
    fieldSkillsPlaceholder: 'imena vještina odvojena zarezom (opcionalno)',
    fieldDeliver: 'Dostavi na',
    fieldDeliverOnly: 'Dostavi samo payload',
    fieldPrompt: 'Etinda',
    fieldPromptPlaceholder: 'Upute za agenta kada se ovaj webhook aktivira (opcionalno)',
    nameRequired: 'Ime je obavezno',
    create: 'Kreiraj',
    creating: 'Kreiranje...',
    created: 'Kreirano',
    createFailed: (detail: string) => `Neuspjelo kreiranje: ${detail}`,
    copy: 'Kɔpisa',
    deliverOptions: {
      log: 'Buku ya makambo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imɛlɛ',
      github_comment: 'GitHub komentar'
    }
  },
  rightSidebar: {
    aria: 'Bar ya mobali',
    panelsAria: 'Bapanɛlɛ ya bar ya mobali',
    files: 'Sistɛmɛ ya bafisi',
    terminal: 'Tɛrɛminalɛ',
    noFolderSelected: 'Dosie eponami te',
    changeCwdTitle: 'Bongola dosie ya mosala',
    remotePickerTitle: 'Pona dosie ya mosika',
    remotePickerDescription: 'Talatala badosie na backend oyo ekatisami.',
    remotePickerSelect: 'Pona dosie',
    openFolder: 'Fungola dosie',
    refreshTree: 'Bongisa nzete',
    collapseAll: 'Kangisa badosie nyonso',
    previewUnavailable: 'Botali liboso ezali te',
    noProjectTitle: 'Proje te',
    noProjectBody: 'Fungola proje mpo otala bafisi na yango mpe otala mbongwana.',
    noProjectOpen: 'Proje efungwami te',
    noDiffs: 'Bokeseni te',
    unreadableTitle: 'Ekoki kotangama te',
    emptyTitle: 'Mpamba',
    emptyBody: 'Dosie oyo ezali mpamba.',
    treeErrorTitle: 'Libunga ya nzete',
    treeErrorBody: 'Nzete ya bafisi ezwaki libunga na komonisa dosie oyo.',
    tryAgain: 'Meká lisusu',
    loadingTree: 'Kofungola nzete ya bafisi',
    loadingFiles: 'Kofungola bafisi',
    folderTip: cwd => `${cwd} — finá mpo na kobongola dosie`,
    couldNotPreview: path => `Ekoki kokomisa ${path} te`,
    unreadableBody: error => `Ekoki kokoma na folder oyo te (${error}).`,
    terminalHide: 'Fukama terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal ya sika',
    terminalCloseOthers: 'Kofukama ya mosusu',
    terminalCloseAll: 'Kofukama ya nyonso',
    addToChat: 'Yibisa na chat'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ohjelmistorenderöinti käytössä — etänäyttö havaittu (${reason}). GPU-kiihdytys on poistettu käytöstä välkkeen estämiseksi.`
  },
  profiles: {
    close: 'Zatvori profile',
    nameHint: 'Mala slova, znamenke, crtice i donje crte. Mora početi slovom ili znamenkom.',
    title: 'Baprofili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Pretraži profile...',
    loading: 'Učitavanje profila...',
    newProfile: 'Novi profil',
    allProfiles: 'Svi profili',
    showAllProfiles: 'Prikaži sve profile',
    switchToProfile: name => `Prebaci na ${name}`,
    manageProfiles: 'Upravljanje profilima…',
    actionsFor: name => `Radnje za ${name}`,
    color: 'Boja…',
    colorFor: name => `Boja za ${name}`,
    setColor: color => `Postavi boju ${color}`,
    autoColor: 'Na yango moko',
    noProfiles: 'Još nema profila.',
    selectPrompt: 'Odaberite profil za pregled detalja.',
    refresh: 'Osvježi profile',
    refreshing: 'Osvježavanje profila',
    default: 'zadano',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Zingazinga',
    defaultBadge: 'Ya ebandeli',
    rename: 'Preimenuj',
    renameMenu: 'Preimenuj…',
    editSoul: 'Uredi SOUL.md…',
    copySetup: 'Kopiraj postavke',
    copying: 'Kopiranje...',
    modelLabel: 'Modɛlɛ',
    skillsLabel: 'Makoki',
    notSet: 'Nije postavljeno',
    soulDesc: 'Sistemski prompt i upute za personu ugrađene u ovaj profil.',
    soulOptional: 'opcionalno',
    soulPlaceholder: mode => `Sistemski prompt / persona za ovaj profil.
Ostavite prazno kako biste zadržali ${mode} zadano.`,
    soulPlaceholderCloned: 'klonirano',
    soulPlaceholderEmpty: 'prazno',
    unsavedChanges: 'Nespremljene promjene',
    loadingSoul: 'Učitavanje SOUL.md...',
    emptySoul: 'Prazan SOUL.md — počnite pisati personu...',
    saving: 'Spremanje...',
    saveSoul: 'Spremi SOUL.md',
    deleteTitle: 'Izbriši profil?',
    deleteDescPrefix: 'Ovim će biti izbrisan ',
    deleteDescMid: ' i uklonjen njegov ',
    deleteDescSuffix: ' direktorij. Ova radnja se ne može poništiti.',
    deleting: 'Brisanje...',
    createDesc: 'Profili su neovisna OpenAmer okruženja: zasebne konfiguracije, vještine i SOUL.md.',
    nameLabel: 'Ime',
    cloneFrom: 'Kopela uta na',
    cloneFromNone: 'Moko te (mpamba)',
    cloneFromDesc: 'Ekopesaka mabongisi, makoki mpe SOUL.md ya profili oyo oponi.',
    cloneFromDefault: 'Kopela uta na profili ya liboso',
    cloneFromDefaultDesc: 'Kopela mabongisi, makoki mpe SOUL.md uta na profili na yo ya liboso.',
    invalidName: hint => `Nkombo ebongi te. ${hint}`,
    nameRequired: 'Nkombo esengeli.',
    creating: 'Kokela...',
    createAction: 'Kela profili',
    renameTitle: 'Pesa profil nkombo mosusu',
    renameDescPrefix: 'Kopesa nkombo mosusu ebongolaka dosye ya profil mpe ba script nyonso ya kozinga na ',
    renameDescSuffix: '.',
    newNameLabel: 'Nkombo ya sika',
    renaming: 'Kopesa nkombo mosusu...',
    created: 'Profil esalemi',
    renamed: 'Profil ezwi nkombo mosusu',
    deleted: 'Profil elongolami',
    setupCopied: 'Komande ya kobongisa ekopiyami',
    soulSaved: 'SOUL.md ebombami',
    failedLoad: 'Kokɔtisa ba profil esimbi te',
    failedDelete: 'Kolongola profil esimbi te',
    failedCopy: 'Kokɔpya komande ya kotya esimbi te',
    failedLoadSoul: 'Kofungola SOUL.md esimbi te',
    failedSaveSoul: 'Kobomba SOUL.md esimbi te',
    failedCreate: 'Kosala profili esimbi te',
    failedRename: 'Kobongola nkombo ya profili esimbi te'
  },
  cron: {
    close: 'Kanga mobongisi ya misala',
    title: 'Misala oyo ebongisami',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Luka misala oyo ebongisami...',
    loading: 'Kofungola misala oyo ebongisami...',
    states: {
      enabled: 'epelisami',
      scheduled: 'ebongisami',
      running: 'Ezali kosala',
      paused: 'Etelemi mwa ntango',
      disabled: 'Ekangami',
      error: 'Libunga',
      completed: 'Esili'
    },
    deliveryLabels: {
      local: 'Ordinatɛrɛ oyo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mokanda ya elektroniki'
    },
    scheduleLabels: {
      daily: 'Mokolo na mokolo',
      weekdays: 'Mikolo ya mosala',
      weekly: 'Pɔsɔ nyonso',
      monthly: 'Sanza nyonso',
      hourly: 'Ngonga nyonso',
      'every-15-minutes': 'Nsima ya miniti 15 nyonso',
      custom: 'Ya yo moko'
    },
    scheduleHints: {
      daily: 'Mokolo nyonso na 9:00 ya ntɔngɔ',
      weekdays: 'Kobanda mokolo ya yambo tii mokolo ya mitano na 9:00 ya ntɔngɔ',
      weekly: 'Mokolo ya yambo nyonso na 9:00 ya ntɔngɔ',
      monthly: 'Mokolo ya liboso ya sanza nyonso na 9:00 ya ntɔngɔ',
      hourly: 'Na ebandeli ya ngonga nyonso',
      'every-15-minutes': 'Nsima ya miniti 15 nyonso',
      custom: 'Bokomi ya cron to monɔkɔ ya mokolo na mokolo'
    },
    days: {
      '0': 'Lomingo',
      '1': 'Mokolo ya yambo',
      '2': 'Mokolo ya mibale',
      '3': 'Mokolo ya misato',
      '4': 'Mokolo ya minei',
      '5': 'Mokolo ya mitano',
      '6': 'Mposo',
      '7': 'Lomingo'
    },
    dayFallback: value => `mokolo ${value}`,
    everyDayAt: time => `Mokolo nyonso na ${time}`,
    weekdaysAt: time => `Mikolo ya mosala na ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} nyonso na ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Sanza nyonso na mokolo ya ${dayOfMonth} na ${time}`,
    topOfHour: 'Na ebandeli ya ngonga nyonso',
    everyHourAt: minute => `Ngonga nyonso na :${minute}`,
    newCron: 'Mosala ya ntango ya sika',
    emptyDescNew:
      'Bongisa ntango ya kotinda motuna na nzela ya elakiseli ya ntango. OpenAmer ekosala yango mpe ekotinda matomba na esika oyo oponi.',
    emptyDescSearch: 'Meka koluka na maloba ya monene koleka.',
    emptyTitleNew: 'Misala ebongisami naino te',
    emptyTitleSearch: 'Eloko moko te ekokani',
    last: 'Ya suka:',
    next: 'Ya sima:',
    noRuns: 'Esalemi naino te',
    manage: 'Kamba',
    showRuns: 'Lakisa misala oyo esalemi',
    hideRuns: 'Bomba misala oyo esalemi',
    runHistory: 'Lisolo ya misala oyo esalemi',
    actionsFor: title => `Misala mpo na ${title}`,
    actionsTitle: 'Misala mpo na mosala ya ntango',
    resume: 'Zongela mosala ya ntango',
    pause: 'Pemisa mosala ya ntango',
    resumeTitle: 'Zongela',
    pauseTitle: 'Pemisa',
    triggerNow: 'Bandisa sikoyo',
    edit: 'Bongisa mosala ya ntango',
    deleteTitle: 'Longola mosala ya ntango?',
    deleteDescPrefix: 'Yango ekolongola ',
    deleteDescSuffix: ' mpo na libela. Ekotika kosala mbala moko.',
    deleting: 'Kolongola...',
    resumed: 'Mosala ya ngonga ezongeli kosala',
    paused: 'Mosala ya ngonga etɛlɛmisami mpo na mwa ntango',
    triggered: 'Mosala ya ngonga ebandisami',
    deleted: 'Mosala ya ngonga elongolami',
    created: 'Mosala ya ngonga esalemi',
    updated: 'Mosala ya ngonga ebongisami',
    failedLoad: 'Kokɔtisa misala ya ngonga elongi te',
    failedUpdate: 'Kobongisa mosala ya ngonga elongi te',
    failedTrigger: 'Kobandisa mosala ya ngonga elongi te',
    failedDelete: 'Kolimwisa mosala ya cron elongi te',
    failedSave: 'Kobomba mosala ya cron elongi te',
    editTitle: 'Bongisa mosala ya cron',
    createTitle: 'Mosala ya sika ya cron',
    editDesc: 'Bongola manaka, mitindo to esika ya kotinda. Mbongwana ekosalelama na mbala ya nsima.',
    createDesc:
      'Tya manaka mpo mitindo esalema yango moko. Salelá ndenge ya kokoma cron to maloba lokola "nsima ya miniti 15 nyonso".',
    nameLabel: 'Nkombo',
    namePlaceholder: 'Nsango ya ntɔngɔ',
    promptLabel: 'Mitindo',
    promptPlaceholder:
      'Pesá mokuse ya masolo na ngai ya Slack oyo natángi naino te mpe tindelá ngai mitano ya ntina koleka na imele...',
    frequencyLabel: 'Mbala boni',
    deliverLabel: 'Tindá na',
    deliverNeedsHomeChannel: 'Tyá liboso shene ya ebandeli',
    modelLabel: 'Modɛlɛ',
    modelDefault: 'Ya liboso (modɛlɛ ya nyonso)',
    customScheduleLabel: 'Manaka ya yo moko',
    customPlaceholder: '0 9 * * * to mikolo ya mosala na ngonga ya 9 ya ntɔngɔ',
    customHint: 'Elobeli ya cron, to maloba lokola "ngonga nyonso" to "mikolo ya mosala na ngonga ya 9 ya ntɔngɔ".',
    optional: 'Ya kopona',
    promptRequired: 'Esengeli kotya etinda.',
    promptScheduleRequired: 'Esengeli kotya etinda mpe manaka.',
    scheduleRequired: 'Esengeli kotya manaka.',
    scriptOnlyEditHint: 'Mosala ya skripte kaka (etinda ya AI ezali te). Elembo ya mosala:',
    saveChanges: 'Bomba mbongwana',
    createAction: 'Salá mosala ya ngonga',
    tabs: {
      jobs: 'Misala',
      blueprints: 'Bamodeli'
    },
    blueprints: {
      tab: 'Bamodeli',
      startFrom: 'Bandá na',
      custom: 'Ya yo moko',
      subtitle: 'Misala ya yango moko oyo esili kobongisama',
      dialogDesc: 'Tondisá makambo mpe tyá ngonga na yango.',
      scheduleIt: 'Tyá ngonga na yango',
      scheduling: 'Kotia ngonga...',
      scheduled: 'Ngonga ya modeli etiamí',
      loading: 'Kokɔtisa bamodeli...',
      failedLoad: 'Kokɔtisa maplani elongi te',
      emptyTitle: 'Maplani ezali te',
      emptyDesc: 'Maplani ya misala ya yango moko ezali te na sistɛmi oyo ya nsima.'
    },
    runOk: 'Malamu',
    runFailed: 'Ekweyi'
  },
  artifacts: {
    search: 'Luka biloko...',
    refresh: 'Zongisa biloko sika',
    refreshing: 'Kozongisa biloko sika',
    indexing: 'Kotya biloko ya bafandi ya sika na molɔngɔ',
    tabAll: 'Nyonso',
    tabImages: 'Bililingi',
    tabFiles: 'Bafisyé',
    tabLinks: 'Bikangiseli',
    noArtifactsTitle: 'Eloko moko te ezwami',
    noArtifactsDesc: 'Ba image mpe ba fayi ekomonana awa soki ba session esali yango.',
    failedLoad: 'Ba Artifacts ekoki te kokoma',
    openFailed: 'Kofungola ekokelaki te',
    itemsImage: 'bililingi',
    itemsLink: 'ba lien',
    itemsFile: 'ba fayi',
    itemsGeneric: 'ba biloko',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ya ${total}`,
    goToPage: (itemLabel, page) => `Kende na ${itemLabel} lokasa ${page}`,
    colTitleLink: 'Titre ya lien',
    colTitleFile: 'Kombo',
    colTitleDefault: 'Titre / kombo',
    colLocationLink: 'URL',
    colLocationFile: 'Nzela',
    colLocationDefault: 'Esika',
    colSession: 'Sesio',
    kindImage: 'elilingi',
    kindFile: 'fayi',
    kindLink: 'lien',
    chat: 'Losambo',
    copyUrl: 'Kopia URL',
    copyPath: 'Kopia nzela'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesyo ya sika',
      skills: 'Makoki',
      messaging: 'Lisano',
      artifacts: 'Biloko'
    },
    searchAria: 'Suka basession',
    searchPlaceholder: 'Suka basession…',
    clearSearch: 'Kufuta search',
    noMatch: query => `Kozali na session moko te oyo ekokana na “${query}”.`,
    results: 'Biyano',
    pinned: 'Ebatelami',
    sessions: 'Basesio',
    cronJobs: 'Mosala ya Cron',
    groupAriaGrouped: 'Komonyisa basession lokola liste moko',
    groupAriaUngrouped: 'Kokabola basession na workspace',
    showProjects: 'Komonyisa baprojé',
    showSessions: 'Komonyisa basession',
    groupTitleGrouped: 'Kofutola kokabola basession',
    groupTitleUngrouped: 'Kokabola na workspace',
    allPinned: 'Nionso awa ebatelami. Lufuta chat moko mpo emonyana na ba recents.',
    shiftClickHint: 'Shift-click na chat mpo ebatelama',
    noWorkspace: 'Workspace ezali te',
    noProject: 'Projé ezali te',
    projectEmpty: 'Basession ezali naino te',
    noSessions: 'Basession ezali naino te',
    projects: {
      sectionLabel: 'Baprojé',
      newButton: 'Projé ya sika',
      createTitle: 'Projé ya sika',
      createDesc: 'Tiya kombo na workspace mpe bongisa folder moko to mingi.',
      renameTitle: 'Kobongola kombo ya projé',
      addFolderTitle: 'Kobongisa folder',
      namePlaceholder: 'na ndakisa Skunkworks',
      foldersLabel: 'Bafolder',
      ideaLabel: 'Idée',
      ideaPlaceholder: 'Projé oyo ezali mpo na nini? (ekobandama na IDEA.md)',
      ideaGenerate: 'Kosala idée',
      ideaGenerating: 'Ezali kosalama…',
      ideaShuffle: 'Kobongola templates',
      noFolders: 'Bafolder ezali naino te.',
      addFolder: 'Kobongisa folder',
      primaryBadge: 'ya ntina',
      removeFolder: 'Kofutula',
      create: 'Kosala',
      menu: 'Misala ya projé',
      menuRename: 'Kobongola kombo',
      menuAppearance: 'Elongi',
      noColor: 'Kolongola koloka',
      menuAddFolder: 'Kobongisa folder',
      menuSetActive: 'Kotia na active',
      menuDelete: 'Kofuta',
      reveal: 'Komonyisa na folder',
      copyPath: 'Kokopa nzela',
      removeFromSidebar: 'Kofukama na sidebar',
      createFailed: 'Ekoki kosala projé te',
      staleBackend:
        'Update backend ya OpenAmer mpo na kosala baprojé — backend na yo ezali ya kala koleka app oyo (Settings → Updates → Backend).',
      deleteConfirm:
        'Yana ekofutula projé oyo ebatelami na OpenAmer. Bafichier, git repos, mpe worktrees ekotikala ndenge ezali.',
      startWork: 'Worktree ya sika',
      newWorktreeTitle: 'Worktree ya sika',
      newWorktreeDesc: 'Tiya kombo na branch mpo na worktree oyo.',
      branchPlaceholder: 'na ndakisa my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Suka babranch…',
      baseBranchNone: 'Babranch ezali te',
      startWorkFailed: 'Ekoki kosala worktree te',
      convertBranch: 'Kobongola branch…',
      convertBranchTitle: 'Kobongola branch',
      convertBranchDesc: 'Fungola babranch oyo ekomi checked-out, to sala worktree mpo na branch moko ya libre.',
      convertBranchPlaceholder: 'Luka bisaka…',
      convertBranchInstead: 'Ongola bisaka oyo ezali',
      branchOpenExisting: 'fungola',
      branchSwitchHome: 'koma na mboka',
      branchCreateWorktree: 'worktree ya sika',
      branchesLoading: 'Kofungola bisaka…',
      noBranches: 'Bisaka moko te emonani',
      removeWorktree: 'Lobola worktree',
      removeWorktreeFailed: 'Ekoki kobola worktree te (ezali na mbongwana oyo esalami te?)',
      removeWorktreeConfirm:
        'Lobola yango na git (ekobola dossier ya worktree; bisaka ekotikala), to fisaka kaka lane na sidebar mpe tika worktree na disque.',
      removeWorktreeDirty:
        'Worktree oyo ezali na mbongwana oyo esalami te. Lobola yango na makasi (ekobola mbongwana oyo), to fisaka kaka lane mpe tika yango na disque.',
      forceRemove: 'Lobola na makasi',
      enter: label => `Fungola ${label}`,
      reorder: label => `Ongola ${label}`,
      toggle: label => `Kondola sessions ya ${label}`,
      back: 'Projets nionso'
    },
    newSessionIn: label => `Session ya sika na ${label}`,
    showMoreIn: (count, label) => `Monisa ${count} mosusu na ${label}`,
    loading: 'Kokoma…',
    loadMore: 'Chargea mosusu',
    loadCount: step => `Chargea ${step} mosusu`,
    row: {
      pin: 'Koma',
      unpin: 'Sula koma',
      copyId: 'Kopia ID',
      export: 'Bimisa',
      branchFrom: 'Bisaka',
      rename: 'Kopesa nkombo sika',
      archive: 'Arshive',
      newWindow: 'Fenêtre ya sika',
      hideTabBar: 'Fisa bar ya tab',
      openInNewTab: 'Fungola na tab ya sika',
      openInSplit: 'Fungola na split',
      copyIdFailed: 'Ekoki kokopia session ID te',
      actionsFor: title => `Misala mpona ${title}`,
      sessionActions: 'Misala ya session',
      sessionRunning: 'Session ezali kosala',
      needsInput: 'Eza mpona oyobi',
      waitingForAnswer: 'Kozela eyano na yo',
      finishedUnread: 'Esili — etangama te',
      backgroundRunning: 'Mosala ya background ezali kosala',
      handoffOrigin: platform => `Ebandaki na ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Epesami nkombo sika',
      renameFailed: 'Kopesa nkombo sika ekwei',
      renameTitle: 'Pesa nkombo na session',
      renameDesc: 'Pesa chat oyo nkombo oyo ekoyebana. Tika pamba mpona kolobola.',
      untitledPlaceholder: 'Session oyo eza na nkombo te',
      untitledChat: id => `Masolo ${id}`,
      ageNow: 'lelo',
      ageDay: 'mok',
      ageHour: 'ng',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Lelo liboso',
      yesterday: 'Nkolo',
      thisWeek: 'Simo oyo liboso',
      lastWeek: 'Simo nakoko',
      thisMonth: 'Suka ya sanza oyo'
    }
  },
  install: {
    stageStates: {
      pending: 'Ezali kozela',
      running: 'Kofungola',
      succeeded: 'Esili',
      skipped: 'Etikami',
      failed: 'Ekwei'
    },
    oneTimeTitle: 'OpenAmer esengeli kotyelama mbala moko',
    unsupportedDesc: platform =>
      `Kotyela na otomatiki na ebandeli ya liboso ezali naino te na ${platform}. Fungola esika ya commande mpe sala commande oyo ezali na nse, sima fungola app oyo lisusu. Ba lancement oyo ekoya ekoleka etape oyo.`,
    installCommand: 'Commande ya installation',
    copyCommand: 'Kopia commande',
    viewDocs: 'Tala mikanda ya installation',
    installTo: 'Ekotyelama na',
    retryAfterRun: 'Nasalaki yango -- meka lisusu',
    setupChoiceTitle: 'Bongisa OpenAmer Desktop',
    setupChoiceDesc: 'Kangisa app oyo na nzela ya OpenAmer oyo ozali kosalela, to tyela OpenAmer na ordinateur oyo.',
    connectExistingTitle: 'Kangisa na OpenAmer oyo ezali déjà',
    connectExistingShort: 'Kokangisa na oyo ezali',
    connectExistingDesc:
      'Salela backend ya mosika na token ya session to kokota na navigateur. Instalasyo ya lokal ekobanda te.',
    installLocalTitle: 'Kofunga OpenAmer na lokal',
    installLocalDesc:
      'Kokita OpenAmer, kokela environnement ya Python na yango, mpe kobanda backend na ordinateur oyo.',
    localStartUnavailable: 'Instalasyo ya lokal ekokaki kobanda te. Bandisa lisusu OpenAmer Desktop mpe meka lisusu.',
    remoteSetupTitle: 'Kokangisa na OpenAmer oyo ezali',
    remoteSetupDesc:
      'Kotisa URL ya gateway na yo. OpenAmer Desktop ekoyeba soki esengeli token to kokota na navigateur.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Salela URL ya base ya gateway ya OpenAmer, elongo na https:// soki ezali mosika.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Tozali koyeba authentication ya gateway...',
    probeError: 'Tokokaki kokuta gateway OpenAmer yango te.',
    identityProvider: 'mosalisi ya bomoto na yo',
    authTitle: 'Kokakola bomoto',
    authNeedsOauth: provider => `Kokota na ${provider} liboso ya komeka gateway oyo.`,
    authSignedIn: 'Kokota na browser esili.',
    connected: 'Ekokangami',
    signIn: 'Kokota',
    signInWith: provider => `Kokota na ${provider}`,
    enterUrlFirst: 'Kotisa URL ya gateway liboso.',
    signInIncomplete: 'Fenɛtɛ ya kokota ekangamaki liboso ya kosilisa kokakola bomoto.',
    tokenTitle: 'Token ya session',
    tokenDesc: 'Kopaka token ya session uta na fichier .env ya gateway ya mosika.',
    pasteSessionToken: 'Kopaka token ya session',
    incompleteSignInTest: 'Kota liboso ya komeka esika oyo ya kokɔta oyo esɛngaka OAuth.',
    incompleteTokenTest: 'Kɔtisa elembo ya session liboso ya komeka esika oyo ya kokɔta.',
    testConnection: 'Meka boyokani',
    testSucceeded: (baseUrl, version) => `Okomi na ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Salela mpe yambola lisusu',
    backToSetup: 'Zonga nsima',
    failedTitle: 'Kotya program elongi te',
    settingUpTitle: 'Kobongisa OpenAmer Agent',
    finishingTitle: 'Kosilisa',
    failedDesc:
      'Moko ya makambo ya kotya program elongi te. Na Windows, likambo oyo ekoki kosalema soki OpenAmer CLI mosusu to program ya ordinatɛrɛ ezali kosala. Zimisa OpenAmer nyonso oyo ezali kosala, mpe meka lisusu. Talá makambo oyo ezali awa na nse to mokanda ya makambo ya program ya ordinatɛrɛ mpo na komona makambo nyonso.',
    activeDesc:
      'Oyo ezali bobongisi ya mbala moko. Programɛ ya kotya OpenAmer ezali kozwa biloko oyo esengeli mpe kobongisa ordinatɛrɛ na yo. Soki ofungoli yango lisusu, ekoleka likambo oyo.',
    progress: (completed, total) => `Etape ${completed} kati na ${total} esili`,
    currentStage: stage => ` -- sikoyo: ${stage}`,
    fetchingManifest: 'Kozwa manifest ya installer...',
    error: 'Libunga',
    hideOutput: 'Fukama output ya installer',
    showOutput: 'Monisa output ya installer',
    lines: count => `${count} molongo${count === 1 ? '' : 's'}`,
    noOutput: 'Kozali na output naino te.',
    cancelling: 'Kozongisa nsima...',
    cancelInstall: 'Kozongisa nsima installation',
    transcriptSaved: 'Transcript mobimba ekongama na',
    copiedOutput: 'Ekopié!',
    copyOutput: 'Kopia output',
    reloadRetry: 'Reload mpe zela lisusu'
  },
  preview: {
    tab: 'Kotala liboso',
    closeTab: label => `Kofukama ${label}`,
    closeOthers: 'Kofukama ya mosusu',
    closeToRight: 'Kofukama na loboko ya mobu',
    closeAll: 'Kofukama ya nyonso',
    closePane: 'Kofukama ya esika ya preview',
    loading: 'Kokoma preview',
    unavailable: 'Preview ezali te',
    opening: 'Kofungola...',
    hide: 'Fukama',
    openPreview: 'Fungola preview',
    openInBrowser: 'Fungola na browser',
    linkHint: '⌘/Ctrl-click mpo na preview pane',
    sourceLineTitle: 'Kanda mpo na kopona · shift-click mpo na kobakisa · kunda mpo na composer',
    source: 'LIZIBA',
    renderedPreview: 'LOKA',
    diff: 'BOKABWANI',
    unknownSize: 'bitolo eyebiwa te',
    binaryTitle: 'Oyo emonani lokola fichier binary',
    binaryBody: label => `Kotala preview ya ${label} ekoki komonisa maloba oyo ekoki kokomama te.`,
    largeTitle: 'Fichier oyo eza monene',
    largeBody: (label, size) => `${label} ezali ${size}. OpenAmer ekolakisa kaka 512 KB ya liboso.`,
    previewAnyway: 'Tala preview ata bongo',
    truncated: 'Komonisaka 512 KB ya liboso.',
    noInlineTitle: 'Ezali na preview te',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ekoki kaka kokangama lokola contexte.`,
    edit: 'Bongola',
    editing: 'Eza kobongolama',
    unsavedChanges: 'Makambo oyo ekomi kokongela te',
    saveFailed: message => `Ekoki kokongela te: ${message}`,
    diskChangedTitle: 'Fichier ebongwanaki na disk',
    diskChangedBody:
      'Fichier oyo ebongwanaki wana ofungolaki yango. Kobongola yango na version na yo, to kolongola mbongwana na yo mpe ofungola lisusu?',
    overwrite: 'Kobongola',
    discardReload: 'Kolongola mpe ofungola lisusu',
    console: {
      deselect: 'Kolongola kopona',
      select: 'Pona entry',
      copyFailed: 'Ekoki kokopa output ya console te',
      copyEntry: 'Kopa entry oyo',
      sendEntry: 'Tinda entry oyo na chat',
      messages: count => `${count} bansango ya ekran`,
      resize: 'Bongola bitolo ya preview console',
      title: 'Console ya Preview',
      selected: count => `${count} eponami`,
      sendToChat: 'Tinda na chat',
      copySelected: 'Kopa oyo eponami na clipboard',
      copyAll: 'Kopa nyonso na clipboard',
      copy: 'Kopi',
      clear: 'Suka',
      empty: 'Ezali na message ya console te naino.',
      promptHeader: 'Console ya preview:',
      sentTitle: 'Etindami na chat',
      sentMessage: count => `${count} entri ya log ${count === 1 ? 'y' : 'ies'} ebakisami na esika ya kokoma`
    },
    web: {
      appFailedToBoot: 'Preview app ekokaki kobanda te',
      serverNotFound: 'Server ezwami te',
      failedToLoad: 'Preview ekokaki kokɔta te',
      tryAgain: 'Meká lisusu',
      restarting: 'OpenAmer ezali kobanda lisusu...',
      askRestart: 'Tuná OpenAmer mpo ebánda server lisusu',
      lookingRestart: taskId => `OpenAmer ezali koluka server ya preview mpo na kobanda lisusu (${taskId})`,
      restartingTitle: 'Kobanda server ya preview lisusu',
      restartingMessage: 'OpenAmer ezali kosala na sima. Talá console ya preview mpo na bokende.',
      startRestartFailed: message => `Ekoki te kobanda server lisusu: ${message}`,
      restartFailed: 'Kobanda server lisusu elongaki te',
      hideConsole: 'Bombá console ya preview',
      showConsole: 'Monisa console ya preview',
      hideDevTools: 'Fukisa DevTools ya preview',
      openDevTools: 'Fungola DevTools ya preview',
      finishedRestarting: message => `OpenAmer asalisi kozongisela server ya preview ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kozongisela server ekwei: ${message}`,
      unknownError: 'erere ya kozala boye',
      restartedTitle: 'Server ya preview ezongiseli',
      reloadingNow: 'Kozongisa preview sikoyo.',
      restartFailedTitle: 'Kozongisela preview ekwei',
      restartFailedMessage: 'OpenAmer ekoki kozongisela server te.',
      stillWorking:
        'OpenAmer ezali naino kosala, kasi eyano ya kozongisela ekomi te. Command ya server ekoki kozala ekotaka na liboso.',
      workspaceReloading: 'Workspace ebongwanaki, kozongisa preview',
      fileChanged: url => `Fichier ebongwani, bomoni liboso ezali kozongisama: ${url}`,
      filesChanged: (count, url) => `${count} mbongwana ya fichier, bomoni liboso ezali kozongisama: ${url}`,
      watchFailed: message => `Ekoki te kolanda fichier ya bomoni liboso: ${message}`,
      moduleMimeDescription:
        'Ba script ya module ezali kopesamaka na type MIME ya mabe. Mbala mingi yango elimboli ete serveur ya ba fichier statique ezali kopesa app Vite/React na esika ya serveur ya développement ya projet.',
      loadFailedConsole: (code, message) => `Kokɔta ekweyaki${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ekoki te kokomaka na lokasa ya bomoni liboso.',
      openTarget: url => `Fungola ${url}`,
      fallbackTitle: 'Bomoni liboso'
    }
  },
  zones: {
    showHeader: 'Lakisa motó ya lokasa',
    hideHeader: 'Bomba motó ya lokasa',
    minimize: 'Kitisa',
    restore: 'Zongisa',
    closeRunningTitle: 'Kokanga onglet oyo ezali kosala?',
    closeRunningBody:
      'Lisolo oyo ezali kosala nanu (to ezali kozela eyano na yo). Kokanga onglet ekobomba yango — mbala ya mosala ekobatela etamboli na yango mpe ekoki kofungwama lisusu uta na etando ya ngambo.',
    closeRunningConfirm: 'Kokanga onglet',
    closeOthers: 'Kokanga misusu',
    closeToRight: 'Kokanga na ngambo ya mobali',
    closeAll: 'Kokanga nyonso',
    newSessionTab: 'Onglet ya mbala ya mosala ya sika',
    split: dir => `Kokabola ${dir}`,
    move: dir => `Kotambwisa ${dir}`,
    dirUp: 'na likolo',
    dirDown: 'na nse',
    dirLeft: 'na mwasi',
    dirRight: 'ya mobali',
    pluginDisabled: pluginId => `Plugin "${pluginId}" ekangami`,
    pluginDisabledBody: 'Fungola yango lisusu na Paramɛtrɛ → Ba-plugin mpo panɛ ezonga.',
    missingPane: paneId => `panɛ ezali te: ${paneId}`,
    editTitle: 'Mikano ya etando',
    editHint: 'Pona mokano ya etando, to koba ba-panɛ kati na ba-zone. Klik na lobɔkɔ ya mobali na zone mpo okata.',
    reset: 'Zongisa',
    templates: 'Ba-ndakisa',
    custom: 'Ya yo moko',
    newGridLayout: 'Mokano ya sika ya grille',
    saveCurrentAs: 'Bomba bokabwani ya sikoyo lokola ndakisa',
    nameLayoutPlaceholder: 'Pesa mokano oyo nkombo…',
    deletePreset: name => `Sukusa ${name}`,
    zoneEditorTitle: 'Editeur ya zone',
    editorHintPre: 'kanda mpo na kokabola · ',
    editorHintPost:
      ' ekobongola ligala · kunda na kati ya ba zone mpo na kokutisa · kunda ba mboko mpo na kobongola kitoko',
    templateColumns: 'Bakoloni',
    templateRows: 'Balingala',
    templateGrid: 'Gril',
    templatePriority: 'Priorité',
    zoneTag: index => `Eténi ${index}`,
    mergeZones: count => `Kutisa ba zone ${count}`,
    customZoneName: count => `Zone ya ${count} ya kwanisa`,
    layoutNamePlaceholder: fallback => `Kombo ya layout (${fallback})`,
    saveApply: 'Garder mpe kokitisa',
    notExpressible: 'bokaboli oyo ekutani (pinwheel) — ekoki kozala na ndenge ya kokabola mpo na sikoyo te',
    zoneCount: count => `${count} biténi`
  },
  assistant: {
    thread: {
      loadingSession: 'Kokutisa session',
      showEarlier: 'Monisa ba message ya liboso',
      loadingResponse: 'OpenAmer ezali kokutisa eyano',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ozali kokanisa',
      today: time => `Lelo, ${time}`,
      yesterday: time => `Kutana, ${time}`,
      copy: 'Kopíya',
      refresh: 'Kobongisa',
      moreActions: 'Bikambo mosusu',
      branchNewChat: 'Kabola na chat ya sika',
      dismissError: 'Kutisa erreur',
      readAloudFailed: 'Kotanga na mongongo ekwei',
      preparingAudio: 'Kobongisa audio...',
      stopReading: 'Tika kotanga',
      readAloud: 'Tanga na monganza',
      editMessage: 'Bongisa message',
      expandMessage: 'Kutisa message',
      scrollToBottom: 'Kende na nse',
      stop: 'Tika',
      restorePrevious: 'Zongisa checkpoint ya liboso',
      restoreCheckpoint: 'Zongisa checkpoint',
      restoreFromHere: 'Zongisa checkpoint — bandisa lisusu kobanda na prompt oyo',
      restoreTitle: 'Zongisa na checkpoint oyo?',
      restoreBody:
        'Nionso oyo ekoti nsima ya prompt oyo ekoboma na conversation, mpe prompt ekobanda lisusu kobanda awa.',
      restoreConfirm: 'Zongisa mpe bandisa',
      restoreNext: 'Zongisa checkpoint ya mikolo',
      goForward: 'Kende liboso',
      sendEdited: 'Tinda message ya bongisama',
      attachingFile: 'Kokutisa…'
    },
    approval: {
      gatewayDisconnected: 'Gateway ya OpenAmer ekutani te',
      sendFailed: 'Ekoki kotinda eyano ya kokabola te',
      run: 'Kosala',
      command: 'Komande',
      moreOptions: 'Ba option mosusu ya kokabola',
      allowSession: 'Yebisa session oyo',
      alwaysAllowMenu: 'Yebisa ntango nionso…',
      jumpToApproval: 'Kokabola ezali na necessity',
      reject: 'Kanda',
      alwaysTitle: 'Yebisa commande oyo ntango nionso?',
      alwaysDescription: pattern =>
        `Oyo ekobutisa pattern “${pattern}” na liste ya kokabola ya libela (~/.openamer/config.yaml). OpenAmer ekotuna lisusu te mpo na ba commande oyo — na session oyo to na ba session ya liboso.`,
      alwaysAllow: 'Yebisa ntango nionso'
    },
    clarify: {
      notReady: 'Kopesa eyano ya malamu ezali ready te',
      gatewayDisconnected: 'Gateway ya OpenAmer ekutani te',
      sendFailed: 'Ekoki kotinda eyano ya kopesa eyano ya malamu te',
      loadingQuestion: 'Kokutisa motuna…',
      other: 'Mosusu (tinda eyano na yo)',
      placeholder: 'Tinda eyano na yo…',
      skip: 'Leka',
      skipped: 'Eleki',
      continueLabel: 'Kende liboso',
      lateAnswer: (question, choice) => `Re: "${question}" — mponi na ngai: ${choice}`,
      lateAnswerTip: 'Sengeli kopesa mponi oyo na moyekoli',
      lateAnswerHint: 'Prompt oyo ekobanda te. Sili na mosala mpo na kopesa yango na moyekoli'
    },
    tool: {
      code: 'kode',
      copyCode: 'kopesa kode',
      renderingImage: 'kobongisa ekolo',
      copyOutput: 'kopesa mosala',
      copyCommand: 'kopesa komande',
      copyContent: 'kopesa contenu',
      copyUrl: 'kopesa URL',
      copyResults: 'kopesa biloko',
      copyQuery: 'kopesa kombo',
      copyFile: 'Kopíya fisyé',
      copyPath: 'Kopíya nzelá',
      outputAlt: 'Bimisi ya esaleli',
      rawResponse: 'Eyano ya brut',
      copyActivity: 'Kopíya mosala',
      recoveredOne: 'Ebikisami nsima ya etape 1 elongaki te',
      recoveredMany: count => `Ebikisami nsima ya etape ${count} elongaki te`,
      failedOne: 'Etape 1 elongaki te',
      failedMany: count => `Etape ${count} elongaki te`,
      statusRunning: 'Ezali kokende',
      statusError: 'Libunga',
      statusRecovered: 'Ebikisami',
      statusDone: 'Esili',
      actions: {
        read: 'Etángami',
        reading: 'Ezali kotánga',
        opened: 'Efungolami',
        opening: 'Ezali kofungola',
        failedToOpen: 'Kofungola ekokaki te',
        searched: 'Elukami',
        searching: 'Ezali koluka',
        ran: 'Esalaki',
        running: 'Ezali kosala',
        ranCode: 'Esalaki kode',
        runningCode: 'Kokoma script'
      },
      prefixes: {
        browser: 'Navigatɛrɛ',
        web: 'Wɛbɛ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ezali kosala ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ezali kosala ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Bɛtɛki elemɛ ya lokasa',
          pending: 'Ezali kobɛtɛ elemɛ ya lokasa',
          pendingAction: 'Ezali kobɛtɛ'
        },
        browser_fill: {
          done: 'Etondisami elemɛ ya fɔmɛ',
          pending: 'Kotondisa esika ya fomilɛ',
          pendingAction: 'Kotondisa'
        },
        browser_navigate: {
          done: 'Lokasa efungwami',
          pending: 'Kofungola lokasa',
          pendingAction: 'Kofungola'
        },
        browser_snapshot: {
          done: 'Foto ya lokasa ezwami',
          pending: 'Kozwa foto ya lokasa',
          pendingAction: 'Kozwa'
        },
        browser_take_screenshot: {
          done: 'Foto ya ekran ezwami',
          pending: 'Kozwa foto ya ekran',
          pendingAction: 'Kozwa'
        },
        browser_type: {
          done: 'Ekomami na lokasa',
          pending: 'Kokoma na lokasa',
          pendingAction: 'Kokoma'
        },
        clarify: {
          done: 'Atuni motuna',
          pending: 'Azali kotuna motuna',
          pendingAction: 'Kotuna'
        },
        cronjob: {
          done: 'Mosala ya cron',
          pending: 'Kobongisa ntango ya mosala ya cron',
          pendingAction: 'Kobongisa ntango'
        },
        edit_file: {
          done: 'Abongisi fisyé',
          pending: 'Kobongisa fisyé',
          pendingAction: 'Kobongisa'
        },
        execute_code: {
          done: 'Asalaki kode',
          pending: 'Kokoma scripte',
          pendingAction: 'Kokoma scripte'
        },
        image_generate: {
          done: 'Elilingi ebimisami',
          pending: 'Kobimisa elilingi',
          pendingAction: 'Kobimisa'
        },
        list_files: {
          done: 'Fichie na liste',
          pending: 'Kotya fichie na liste',
          pendingAction: 'Kotya na liste'
        },
        patch: {
          done: 'Fichie ebongisami',
          pending: 'Kobongisa fichie',
          pendingAction: 'Kobongisa'
        },
        read_file: {
          done: 'Kotanga fichie',
          pending: 'Kotánga fisyé',
          pendingAction: 'Kotánga'
        },
        search_files: {
          done: 'Bafisyé balukamaki',
          pending: 'Koluka bafisyé',
          pendingAction: 'Koluka'
        },
        session_search_recall: {
          done: 'Historí ya session elukamaki',
          pending: 'Koluka historí ya session',
          pendingAction: 'Koluka'
        },
        terminal: {
          done: 'Komándi esalemaki',
          pending: 'Komándi ezali kosalema',
          pendingAction: 'Ezali kosalema'
        },
        todo: {
          done: 'Misala ebongisamaki',
          pending: 'Kobongisa misala',
          pendingAction: 'Kobongisa'
        },
        vision_analyze: {
          done: 'Foto etalelamaki',
          pending: 'Kotalela foto',
          pendingAction: 'Kotalela'
        },
        web_extract: {
          done: 'Lokasa ya internet etangamaki',
          pending: 'Kotanga lokasa ya internet',
          pendingAction: 'Kotanga'
        },
        web_search: {
          done: 'Koluka na internet esalemaki',
          pending: 'Koluka na internet',
          pendingAction: 'Koluka'
        },
        write_file: {
          done: 'Finiye ebongisamaki',
          pending: 'Kobongisa fisyé',
          pendingAction: 'Kobongisa'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway ya OpenAmer ezali na boyokani tɛ̂',
    sudoSendFailed: 'Ekoki kotinda password ya sudo tɛ̂',
    secretSendFailed: 'Ekoki kotinda sekre tɛ̂',
    sudoTitle: 'Password ya mokambi',
    sudoDesc:
      'OpenAmer esengeli password ya sudo na yo mpo na kosala komande ya bokonzi. Etindamaka kaka na agent na yo ya lokal.',
    sudoPlaceholder: 'password ya sudo',
    secretTitle: 'Sekre esengami',
    secretDesc: 'OpenAmer esengeli elembo ya bokokani mpo na kokoba.',
    secretPlaceholder: 'Motuya ya sekre'
  },
  menu: {
    file: 'Fayi',
    view: 'Kotala',
    agent: 'Mosalisi',
    help: 'Lisungi',
    newSession: 'Sesyo ya sika',
    settings: 'Miponisi',
    sidebar: 'Mabelé ya pembe',
    fileBrowser: 'Kotala bafayi',
    layoutEditor: 'Edite ya layout',
    skills: 'Mayele',
    cron: 'Misala ya kopesa date',
    profiles: 'Baprofil',
    agents: 'Baagenti',
    artifacts: 'Biloko',
    keybinds: 'Mikanda ya keyboard',
    about: 'Kutana na OpenAmer',
    search: 'Luka',
    language: 'Limonge',
    theme: 'Téma',
    themeLight: 'Kiti',
    themeDark: 'Molili',
    themeSystem: 'Sistɛmɛ'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent azali ready.',
          'Tozali kokoka nini lelo?',
          'Banda na esika nyonso.',
          'Workspace na yo, prompt moko ekoki.',
          'Ready soki oza ready.'
        ],
        bodies: [
          'Tuna motuna, kopia erreur, to tindela ngai repo. Nakoki kokoma code, kosalisa tools, mpe kosalisa yo kotinda misala.',
          'Koma task na maloba na yo. Nakokama tools ya malamu, nakoyekolisa plan na ngai, mpe nakotuna yo liboso ya etape ya risk.',
          'Tinda file path, traceback, to idée moko. Nakokutuka, nakopesa toli ya etape ya liboso, mpe nakobongisa makambo soki ekoki.',
          'Suka repo, bongisa files, sala tests, fungola PRs. Yebisa ngai goal mpe nakosala makambo ya technique.',
          'Koma task, motuna, to snippet. Namonisi session, napesi sources, mpe natika kosala soki nazali na mposa ya kotuna.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tozali kosala nini?',
          '*kokitisa nzoto* ready ya kokoma code, nya',
          'mrrp! session ya sika efungwami',
          'mika ya mputu ezali na likolo, zoto ekangami',
          'nyaaa~ openamer azali awa'
        ],
        bodies: [
          'kopia file, luka bug, to tindela ngai repo. nakopumbwa na tests oyo ekwei mpe kotika diffs ya peto, nyan~',
          'koma task. nakobongisa, nakotesta, mpe nakosepela na PR na yo. attention - nakolima imports oyo esaleli te!',
          'pesa ngai goal mpe nakoluka yango na codebase. kokoma, kobongisa, kosala - nyonso na mputu oyo ezali kokitisa.',
          'kopia erreur to plan. na debug ndenge nakolukaka: na kimya, na ndenge ya makasi, mpe na mwa mposa ya kokita mbala moko.',
          'loba mpe nakokoma files na yo, nakosala tests na yo, mpe nakokita na branch na yo na commit ya peto.'
        ]
      },
      concise: {
        headlines: ['Nazali prêt.', 'Kozela input', 'Kende.', 'Nazali kozela', 'Ezali likambo na yo'],
        bodies: [
          'Koma task. Nakosala yango.',
          'Kopia code, erreurs, to goal. Bizongeli ya mokuse, mibongiseli ya noki.',
          'Tuna. Nakokoma files, nakosala tests, nakotinda patches. Eloko moko te ya kozongisa.',
          'Ligne moko ekoki. Nakobongisa soki ezali na ntina.',
          'Command, motuna, to file path. Nakosala mikolo nyonso.'
        ]
      },
      creative: {
        headlines: [
          'Repo ya mpamba, cursor oyo ezali kozela',
          'Canvas ya sika, compiler ya mwa mwa',
          'Tosala eloko moko',
          'File ya sika, banzela ya sika',
          'Muse ekangami'
        ],
        bodies: [
          'Toko kokoka nini? Kopia idée, function oyo ekwei mwa mwa, to ndoto. Nakobongisa yango.',
          'Pesa ngai mwa mposa - feature, refactor, prototype ya mwa mwa - mpe nakokoma yango code oyo okoki kosalisa.',
          'Koma eloko oyo ezali naino te. Nakokutuka tests, files, mpe APIs mpo na kosala draft.',
          'Tinda mposa, kasi spec te. Tokoki kosala prototype noki, kobongisa na nsima, mpe kokoma mokili na margins.',
          'Yebisa ngai nini ozali koluka. Nakobongisa exemples, nakopesa snippets, mpe nakotika commit ya peto.'
        ]
      },
      helpful: {
        headlines: [
          'Ready soki oza ready',
          'Nakoki kosalisa ndenge nini lelo?',
          'Tobanda',
          'Yebisa ngai nini oza na mposa',
          'Mbote, OpenAmer azali awa'
        ],
        bodies: [
          'Tuna ngai mpo na kofungola repo, kosala tests, kobongisa bug, to kosala draft ya PR. Nakotambola na yo na etape nyonso.',
          'Tinda ngai na file, kopia erreur, to koma nini ozali kokoka. Nakobanda wana.',
          'Meka: tala diff na ngai, sala test suite, to limbola fonction oyo. Tuna ngai likambo nyonso na code na yo.',
          'Nakoki kobongisa ba fichiers, kosala ba commandes, koluka na internet, mpe kolakisa yo nzela na ba bugs ya mpasi. Kaka loba mosala.',
          'Pesa nzela ya repo to motuna mpo ebanda. Nakopesa biyano ya polele mpe nakokangisa yango na ba fichiers oyo nazali kobongisa.'
        ]
      },
      hype: {
        headlines: [
          'TOKENDÉÉÉ! TAZALI PÉTO MPO KOBIMISA!',
          'OPENAMER AZALI NA INTERNET. LFG.',
          'Session ya sika, ba victoires infinies.',
          'NAZALI PÉTO NA MOSALA.',
          'Nazali pétó. Nazali pétó mingi. Nazali pétó koleka.'
        ],
        bodies: [
          'Tya bug wana, repo wana, idee ya feature ya kokamwa - NAZALI PÉTO. Ba diffs ya pétó. Ba tests ya vert. SIKOYO.',
          'Tya mosala na yo mpe tala ngai nakosala. Ba fichiers etángami, ba tests esalemi, ba PR efungwami - tokobunga te lelo, moninga.',
          'Mema bug ya mpasi koleka oyo ozali na yango. Nakotánga, nakobongisa, nakomeka, nakosala commit lokola bomoi na ngai etali yango. TOKENDI.',
          'Loba mosala. Nakopita noki na ba fichiers, nakoboma ba tests oyo ezali kokwea, mpe nakotika commit oyo ekosala malamu mpenza. Kende, kende, kende.',
          'Typo moke to refactor monene - ezali na ntina te. Nazali kobimisa code ya pétó lelo. Loba mosala mpe tósala.'
        ]
      },
      kawaii: {
        headlines: [
          'Mbote! Nazali pona kosalisa! (^_^)',
          'openamer-chan azali awa! <3',
          'Tosala kode elongo!! :3',
          'Nazali kozela mokano na yo~',
          'Nazali pona mpe na esengo! (>.<)'
        ],
        bodies: [
          'Tia bug to nzela ya fichier mpe nakobongisa yango na boboto mingi. Tests, diffs, PRs - nyonso na bokebi mingi! *sparkle*',
          'Yebisa ngai eloko ozali kosala! Nalingaka kobongisa kode, basalisi mike, mpe ba dépô monene ya kobangisa (>w<)',
          'Tia libunga, mokano, to dossier mobimba. Nakobongisa yango na bolingo mingi mpe na message ya commit ya pete!',
          'Mosala moko na mbala moko, esalema na pete! Nakoki kosala tests, kobongisa ba fichiers, mpe kosala ete repo na yo ezala na kimia lisusu <3',
          'Loba mbote to tia stack trace! Mosala moko te eleki moke, repo moko te eleki mokakatano. Tokofungola yango elongo!'
        ]
      },
      noir: {
        headlines: [
          'Repo mosusu, butu mosusu ya mbula',
          'Curseur ezali kopela. Ngai mpe.',
          'OpenAmer. Moluki ya code.',
          'Butu pɛ, lisɛngi efungwami',
          'Likambo moke mingi te'
        ],
        bodies: [
          'Yebisa ngai nini ebebi. Nakotanga ba fichiers, nakoluka bilembo, mpe nakotika diff na mesa tongo.',
          'Ozali na bug. Ngai nazali na bozeli mpe terminal. Tánga likambo mpe nakosala yango kino ekoloba.',
          'Tia stack trace, fichier ya kokanisa, alibi. Nakotanga kati na mikɔlɔ mpe nakozonga na bosolo.',
          'Bug nyonso etikaka nzela. Pesa ngai repo mpe elembo - nakolanda yango, nakobongisa yango, mpe nakokanga fichier.',
          'Fote moke, segfault, architecture mobimba ebebi - pesa ngai bafungola. Nakozonga na ba tests ya pɛto.'
        ]
      },
      philosopher: {
        headlines: [
          'Kosala code ezali koluka. Sɛnga.',
          'Curseur ya kongenga, makanisi ya polele',
          'Bandela na motuna moko',
          'Kanisa code, sima loba',
          'Repositi oyo esalukáyo kotángá ezali molangi ya kobanga'
        ],
        bodies: [
          'Soki nini ezali liboka liboka ya yo? Bobongisa ye, to tokotoba bomoko yangi, cause yangi, solution yangi.',
          'Bug nyonso ezali question oyo ekobisa. Share oyo ya yo; ngayoma, ngayekola, to ngazosola answer — na patch.',
          'What do you wish to build, or to understand? Ngayekola toatoma na premier principe, ngayedit, to ngankasa na tests.',
          'Bongisa mopendwa oyo osengeli. Ngaluka na fichiers, tests, na docs, to ngatonga report nini n Found along the way.',
          'Share nzela, puzzle, to principe. Ngayekola logique, ngapropose changement, to ngankasa chaque edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prêt ya kokota repositi',
          'OpenAmer na kasa ya timon, arrr',
          "Task nini, cap'n?",
          'Anchors aweigh, clavier prêt',
          'Yo ho! Mitindo ekotambwisa'
        ],
        bodies: [
          'Ponga nini oyo osengeli — bug, fonctionnalité, test ya malédiction — to ngayoloka matey. Diffs ya butin.',
          'Lakisa ngai ba carte (kódi) mpe nakobongisa coque, nakobeta mangungu (ba test), mpe nakotombola PR ya pɛtɛɛ.',
          'Bakisa libunga to mokano, yo mbwa ya mabe. Nakotala stack trace mpe nakozongisa litomba: ba test ya vert.',
          'Yebisa ngai esika X ezali. Nakotanga, nakobongisa mpe nakocommit na molɔngɔ ya ekipi malamu, arrr.',
          'Pesa ngai bug, nzela ya repo, to likanisi ya kokamwa. Nakobotola ba docs mpe nakozonga na kódi esalaka.'
        ]
      },
      shakespeare: {
        headlines: [
          'Mosala nini ozali koleta?',
          'Yoka! OpenAmer azali préparé',
          'Nsango nini uta na repo na yo?',
          'Esika esalemi, curseur ezali kopela',
          'Loba, mpe nakosala'
        ],
        bodies: [
          'Loba bug na yo, fichier na yo, test na yo oyo elɛmbɛ, mpe nakobongisa yango na lobɔkɔ ya moyekoli mpe diff ya solo.',
          'Yebisa ngai kódi oyo ezali konyokola yo. Nakotanga, nakobongisa, mpe nakopesa patch ya malamu mpe ya pɛtɛɛ.',
          'Pesa stack trace na yo to ndoto na yo. Nakotala ba fichiers, nakobeta ba test, mpe nakopesa rapport na maloba ya pɛtɛɛ mingi.',
          'Limbisa mokano na yo, mobali to mwasi. Ba branch na yo bikosalimwa, mpe ba bug na yo bikobimisama.',
          'Ligne moko ya mokano ekoki. Natanga, nabongisi, nasala commit — mpe natiki historique na yo ezala pamba.'
        ]
      },
      surfer: {
        headlines: [
          'Yo ndeko, mosala nini?',
          'Mbonge ezali propre, tozali pene ya kokoma code.',
          'Tozali pene ya prompt.',
          'Nasepeli kosalisa, ndeko.',
          'Mbonge emati, curseur ezali kozela.'
        ],
        bodies: [
          'Tia fichier, bug, to stack trace ya makasi — nakomema yango. Diff ezala propre, tests ezala vert, kokwea te.',
          'Tia nzela ya repo na yo to bug oyo ezali kosala yo mpasi. Tokokota, tokobongisa, tokobima. Petee.',
          'Yebisa ngai ambiance: feature, refactor, hotfix. Nakosala tests, nakotinda patch, mpe nakotikala pamba, ndeko.',
          'Bug monene? Typo moke? Kokoma lisusu mobimba? Juste lakisa ngai. Ngai nakosala code; yo zala pamba na ba commit ya kitoko.',
          'Benga mosala mpe tokobanda. Natanga, nabongisi, nameki, mpe natiki commit ya malamu koleka patrol ya ntongo.'
        ]
      },
      teacher: {
        headlines: [
          'Kelasi ebandi',
          'Tokoyekola nini lelo?',
          'Nazali pona kokamba yo na yango',
          'Yela ngai motuna',
          'Tobanda na makambo ya ebandeli'
        ],
        bodies: [
          'Tuna na ntina ya fichier, likanisi, to libunga nyonso. Nakolimbola ntina, kaka te ndenge ya kobongisa, mpe nakomonisa yo ndakisa ya mosala.',
          'Tia code pona kotala, bug pona kobongisa, to likanisi pona kolimbola. Nakokamba yo etape na etape.',
          'Yebisa ngai problème. Nakokabola yango na biteni, nakolimbola moko moko, mpe nakotika yo na makoki ya kosilisa oyo elandi yo moko.',
          'Tokotanga code elongo, tokokuta ntina ya libunga, mpe tokotonga ndenge ya kokanisa oyo okoki kosalela lisusu mbala ekoya.',
          'Yebisa sujet to tia snippet. Okokuta malimboli, mayemi na makomi, mpe mituna ya kosala.'
        ]
      },
      technical: {
        headlines: [
          'Shell etiami. Ezali kozela makomi.',
          'Boucle ya agent ezali pema.',
          "Prêt pour l'envoi",
          'Stdin ouvert',
          'Outils initialisés'
        ],
        bodies: [
          'Fournis le chemin du repo, le test qui échoue ou la stack trace. Outils : fs, git, exec, search, patch, http.',
          "Envoie un prompt pour déclencher les appels d'outils. Supporte les éditions multi-fichiers, les exécutions de tests, les opérations git et les récupérations web.",
          "Entre ta tâche. Je vais planifier, appeler les outils et vérifier le résultat. Les logs s'affichent en direct ; les diffs sont renvoyés avant application.",
          'Accepte des commandes en langage naturel ou structurées. Flux typique : read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Décris le changement ; je renvoie les diffs et la sortie des tests.'
        ]
      },
      uwu: {
        headlines: [
          'uwu prêt à y aider !',
          "openamer-san est en train d'écouter",
          '*petits sons de clavier*',
          'on va arranger les choses ensemble !',
          'Nazali kozela mitindo na yo!'
        ],
        bodies: [
          'Paká fisyé ya mabunga to mokano~ nakotánga, nakobɔngisa mpe nakomeka, nyonso na makolo ya mike na diff owo',
          'Yebisa ngai mosala, ata soki ezali moke~ nalaka ba commit ya pɛto mpe ba refactor ya boboto, nyuu~',
          'Tíya message ya libunga na yo awa! Nakokuta moto ya mabe, nakobɔngisa yango, mpe nakotika test suite ya esengo na sima owo',
          'Pesa ngai nzela ya repo to libunga moko mpe nakobatela yango uwu. Nakogwaka na code ya mabe, na boboto mpo na yo~',
          'Nakoki kosala ba test, kobɔngisa ba fisyé, mpe kofungola ba PR ya kosenga tala. Kaka loba liloba, moninga uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Nini tozali kotambusa lelo?',
        'Nini ezali na makanisi na yo?',
        'OpenAmer esengeli kotala nini?',
        'Wapi tosengeli kobanda?',
        'Nini esengeli kozwa bokengi?'
      ],
      bodies: [
        'Tinda libunga, lifili, mokano, to likanisi ya mokuse. Nakotala repo mpe nakobongisa yango na etape ya solosolo oyo elandi.',
        'Leta kode, motuna, to eteni oyo ekangami. Nakotala makambo liboso ya kosala mbongwana.',
        'Tinda mosala, nzela oyo ekweyi, to mwango ya kati. Nakosunga yo kokómisa yango na mosala.',
        'Leta mokakatano, mokano, to fichier. Nakotala liboso mpe nakosala ete etape ya nsima ezala pɛto.',
        'Tinda contexte oyo ozali na yango. Nakosunga yo kokabola yango na mwango to na kobongisa.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode ezali kosala. Tokosala nini?',
        'Nini ${label} OpenAmer esengeli komona?',
        '${label} mode ebongami.',
        'Nini ${label} OpenAmer esengeli kosala?',
        'Tokobanda wapi?'
      ],
      bodies: [
        'Tinda mosala, fichier, to likanisi ya ebandeli. Nakosala na mongongo oyo ebongisami mpe nakotya mosala na kati ya repo oyo.',
        'Leta contexte to eteni oyo ekangami. Nakobongisa na personnalité oyo ebongisami.',
        'Tinda mokakatano, fichier, to likanisi. Nakolanda personnalité oyo ebongisami.',
        'Tia mosala awa. Nakosala ete mosala etikala na repo.',
        'Pesa ngai contexte, mpe nakoyanola na ${label} mode.'
      ]
    }
  }
})
