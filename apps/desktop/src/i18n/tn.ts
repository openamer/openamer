import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tn = defineLocale({
  settings: {
    gateway: {
      sshHostPickTitle: 'Hosto',
      sshHostPickDesc: 'Tshwanetse ya Hosto e go tshwa `~/.ssh/config`, kapa Tlhabologo go tlhagisa e nngwe.',
      sshHostCustom: 'Tlhabologo (tlhagisa ka letsoha)…',
      sshUserTitle: 'Mogatlisi',
      sshUserDesc: 'Go sa sekgang = `~/.ssh/config` kapa mogatlisi wa gompieno.',
      sshUserPlaceholder: 'go tshwa `~/.ssh/config`',
      sshPortTitle: 'Koti',
      sshPortDesc: 'Go sa sekgang = 22 kapa koti ya `~/.ssh/config`.',
      sshKeyTitle: 'Faele ya botsheleki',
      sshKeyDesc: 'Tsela ya senotlha sa pora faele. Go sa sekgang = `ssh-agent` kapa `~/.ssh/config`.',
      sshOpenAmerPathTitle: 'Tsela ya OpenAmer (kgaotlhagare)',
      sshOpenAmerPathDesc: 'Tsela e e totetseng ya `openamer` e faolemong. Go sa sekgang = e tlhopholang ka tota.',
      sshOpenAmerPathPlaceholder: 'e tlhopholang ka tota',
      sshTestConnection: 'Leka SSH',
      sshConnect: 'Kopanya',
      sshButtonsHint: 'Tshwarelo e tla diragala mo thabologong e e tlang. Kopanya bo kgatlha gompieno.',
      sshIncompleteHost: 'Tlhagisa hosto ya SSH pele o kopanya.',
      sshErrUnreachable: 'Go sa kgonego go fihla kwa hosto eo ka SSH. Leka hosto, koti le network ya gago.',
      sshErrAuth:
        'Netlamo ya SSH e e gagaletseng. Laola senotlha sa gago mo `ssh-agent` (`ssh-add`) kapa bega IdentityFile mo `~/.ssh/config` — OpenAmer e runa `ssh` ka ntlha ya dipopanyo.',
      sshErrHostKey:
        'Senotlha sa hosto se SE CHANGEDITS mme o nnile o kopana. Netlha fa e ntse ya nnetshetsa, mme o runa `ssh-keygen -R <host>` o gape o kopana.',
      sshErrNotInstalled:
        'OpenAmer ga e a installswa mo hosto e e kgatlhang. E installswe koo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kapa bega tsela ya OpenAmer.',
      sshErrPlatform:
        'Seterofo sa kgatlhang ga a amogeliwe. SSH mode ya OpenAmer Desktop e tsweetsha Linux, macOS le Windows.',
      sshErrTimeout: 'Kopano ya SSH e leetlhile. Hosto e kgonego nka kgatlha kana e robala.',
      sshErrUpdateRequired: 'Update OpenAmer mo hosto e e kgatlhang pele o kopana le Desktop SSH.',
      sshErrUnknown: 'Kopano ya SSH e e gagaletseng.',
      loading: 'E e tlolang dipokaello tsa kgokagano...',
      unavailableTitle: 'Dipokaello tsa kgokagano di sa nne teng',
      unavailableDesc: 'Kgokagano ya desktop IPC e sa ntshe dipokaello tsa kgokagano.',
      title: 'Kopano ya Kgokagano',
      envOverride: 'env e e fetolang',
      intro:
        'OpenAmer Desktop e simolola kgokagano ya gagwe ya legae ka default. Dirisa kgokagano ya bogolo fa o batla gore app e eno e lawule backend ya OpenAmer e e tswelelang mo moshini o mongwe kgotsa mo morago ga proxy e e dumaletsweng. Kgetha porofaile tlhase go e fa kgokagano ya gagwe ya bogolo.',
      appliesTo: 'E diriswang mo',
      allProfiles: 'Diporofaile tsotlhe',
      defaultConnection: 'Kopano ya default ya porofaile e le nngwe le e le nngwe e sa nang fetolelo ya yone.',
      profileConnection: profile =>
        `Connexion utilisée uniquement lorsque « ${profile} » est le profil actif. Choisissez Utiliser la passerelle par défaut pour supprimer sa substitution.`,
      envOverrideTitle: "Des variables d'environnement contrôlent cette session de bureau.",
      envOverrideDesc:
        'Effacez OPENAMER_DESKTOP_REMOTE_URL et OPENAMER_DESKTOP_REMOTE_TOKEN pour utiliser le paramètre enregistré ci-dessous.',
      modeTitle: 'Mode de connexion',
      localTitle: 'Passerelle locale',
      localDesc:
        "Démarrer un backend OpenAmer privé sur localhost. C'est le mode par défaut et il fonctionne hors ligne.",
      inheritTitle: 'Utiliser la passerelle par défaut',
      inheritDesc: 'Supprimer la substitution de ce profil et utiliser la connexion par défaut.',
      remoteTitle: 'Passerelle distante',
      remoteDesc: 'Connecter ce shell de bureau à un backend OpenAmer distant.',
      remoteAuthHint:
        "Les passerelles hébergées utilisent OAuth ou un nom d'utilisateur et un mot de passe ; celles auto-hébergées peuvent utiliser un jeton de session.",
      cloudTitle: 'Leru la OpenAmer',
      cloudDesc:
        "Connectez-vous une fois à OpenAmer Cloud et choisissez parmi les agents de votre compte — pas d'URL à coller.",
      cloudSignInTitle: 'Leru la OpenAmer',
      cloudSignIn: 'Se connecter à OpenAmer Cloud',
      cloudSignedIn: 'Connecté à OpenAmer Cloud',
      cloudNeedsSignIn: 'Connectez-vous à OpenAmer Cloud pour découvrir les agents de votre compte.',
      cloudSignedInDesc: "Vous êtes connecté. Choisissez un agent ci-dessous ; la session s'actualise automatiquement.",
      cloudAgentsTitle: 'Vos agents',
      cloudOrgPickerTitle: 'Choisir une organisation',
      cloudOrgSelect: 'Sélectionner',
      cloudOrgChange: "Changer d'org",
      cloudOrgRole: role => `Rôle : ${role}`,
      cloudLoadingAgents: 'Chargement de vos agents…',
      cloudNoAgents: {
        before: 'Aucun agent trouvé sur ce compte. Créez-en un dans le ',
        linkText: 'portail OpenAmer',
        after: ', puis actualisez.'
      },
      cloudRefresh: 'Actualiser',
      cloudConnect: 'Connecter',
      cloudConnecting: 'Connexion…',
      cloudDiscoverFailed: 'Impossible de charger vos agents OpenAmer Cloud',
      cloudConnectFailed: 'Impossible de se connecter à cet agent',
      cloudSignInFailed: 'Échec de la connexion à OpenAmer Cloud',
      cloudSignedOutTitle: "Déconnecté d'OpenAmer Cloud",
      cloudSignedOutMessage: 'Session OpenAmer Cloud effacée.',
      cloudConnectedTitle: 'Connecté',
      cloudConnectedPill: 'Connecté',
      cloudConnectedTo: name => `Connecté à ${name}.`,
      cloudAgentProvisioning: 'Provisionnement…',
      cloudStatusLabel: status => `Maemo: ${status}`,
      remoteUrlTitle: 'URL distante',
      remoteUrlDesc:
        'URL de base pour le backend du tableau de bord distant. Les préfixes de chemin sont supportés, par exemple /openamer.',
      probing: "Vérification du mode d'authentification de cette passerelle…",
      probeError:
        "Impossible de joindre cette passerelle pour le moment. Vérifiez l'URL — la méthode d'authentification apparaîtra une fois qu'elle répondra.",
      signedIn: 'Connecté',
      signIn: 'Se connecter',
      signOut: 'Se déconnecter',
      signInWith: provider => `Se connecter avec ${provider}`,
      authTitle: 'Authentification',
      authSignedInPassword:
        "Cette passerelle utilise un nom d'utilisateur et un mot de passe. Vous êtes connecté ; la session s'actualise automatiquement.",
      authSignedInOauth: "Cette passerelle utilise OAuth. Vous êtes connecté ; la session s'actualise automatiquement.",
      authNeedsPassword:
        "Cette passerelle utilise un nom d'utilisateur et un mot de passe. Connectez-vous pour autoriser cette application de bureau.",
      authNeedsOauth: provider =>
        `Cette passerelle utilise OAuth. Connectez-vous avec ${provider} pour autoriser cette application de bureau.`,
      tokenTitle: 'Jeton de session',
      tokenDesc:
        "Le jeton de session du tableau de bord utilisé pour l'accès REST et WebSocket. Laissez vide pour conserver le jeton enregistré.",
      existingToken: value => `Jeton existant ${value}`,
      savedToken: 'enregistré',
      pasteSessionToken: 'Coller le jeton de session',
      testRemote: 'Tester le distant',
      saveForRestart: 'Enregistrer pour le prochain redémarrage',
      saveAndReconnect: 'Enregistrer et se reconnecter',
      diagnostics: 'Tlhatlhobo ya mathata',
      diagnosticsDesc:
        'Afficher desktop.log dans votre gestionnaire de fichiers — utile lorsque la passerelle ne démarre pas.',
      openLogs: 'Ouvrir les logs',
      incompleteTitle: 'Kgoro ya kgokelo ya kgakala ga e a felela',
      incompleteSignIn: 'Tsenya URL ya kgakala mme o tsene pele o fetogela go kgakala.',
      incompleteToken: 'Tsenya URL ya kgakala le letshwao la seshene pele o fetogela go kgakala.',
      incompleteSignInTest: 'Tsenya URL ya kgakala mme o tsene pele o leka.',
      incompleteTokenTest: 'Tsenya URL ya kgakala le letshwao la seshene pele o leka.',
      enterUrlFirst: 'Tsenya URL ya kgakala pele.',
      restartingTitle: 'Kgokagano ya kgoro e simolola gape',
      savedTitle: 'Ditlhophiso tsa kgoro di bolokilwe',
      restartingMessage:
        'OpenAmer ya khomphiutha e tla golagana gape ka ditlhophiso tse di bolokilweng — shele e nna e butswe.',
      savedMessage: 'E boloketswe go simolola gape mo go latelang.',
      connectedTo: (baseUrl, version) => `E golagane le ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Kgoro ya kgakala e a fitlhelelwa',
      signedOutTitle: 'O tswile',
      signedOutMessage: 'Sesene ya kgoro ya kgakala e phimotswe.',
      failedLoad: 'Ditlhophiso tsa kgoro di paletswe ke go laisiwa',
      signInFailed: 'Go tsena go padile',
      signOutFailed: 'Go tswa go padile',
      testFailed: 'Teko ya kgoro ya kgokagano ya kgakala e paletswe',
      applyFailed: 'Ga go a kgonega go dirisa ditlhophiso tsa kgoro ya kgokagano',
      saveFailed: 'Ga go a kgonega go boloka ditlhophiso tsa kgoro ya kgokagano',
      sshTitle: 'Golaganya ka SSH',
      sshDesc:
        'OpenAmer e simololwa mo khomphiutheng ya kgakala ka SSH mme e golaganngwa le tiriso eno ka kanale e e sireletsegileng — ga o tlhoke go simolola sepe kgotsa go se baya mo pepeneneng. Go tlhokega phitlhelelo ya SSH e e dirang e e dirisang senotlolo go tsena mo khomphiutheng eo.',
      sshTrustHint:
        'Senotlolo sa ntlha se se tlhagisiwang sa khomphiutha e e amogelang se a tshepiwa le go tlhomamisiwa; diphetogo tsa morago di thibela kgolagano.',
      sshHostTitle: 'Khomphiutha e e amogelang',
      sshHostDesc: 'user@host, kgotsa leina le lengwe la khomphiutha e e amogelang go tswa mo ~/.ssh/config.',
      sshHostPick: 'Tlhopha khomphiutha e e amogelang…',
      sshReachable: (host, platform) => `E a fitlhelelega: ${host} (${platform}) — OpenAmer e bonwe`
    },
    keys: {
      loading: 'Go laodisa dinotlha tsa API le ditona…',
      failedLoad: 'Go laodisa dinotlha tsa API ga go kgonegale',
      empty: 'Ga go na seng se se setseng mo category keng.'
    },
    mcp: {
      loading: 'Go laodisa dithusa tsa MCP…',
      failedLoad: 'Go laodisa tlhabologo ya MCP ga go kgonegale',
      nameRequiredTitle: 'Leina le tlhokwa',
      nameRequiredMessage: 'Fa mo thuso eo ya MCP senotlha sa tlhabologo.',
      objectRequired: 'Tlhabologo ya thuso e tlhokwa go nna JSON object',
      invalidJson: 'JSON ya MCP e e sentle',
      saveFailed: 'Tshwarelo e e gagaletseng',
      removeFailed: 'Tshimo e e gagaletseng',
      gatewayUnavailableTitle: 'Gateway e a sa kgonegale',
      gatewayUnavailableMessage: 'Kopana le gateway pele o laodisa MCP.',
      reloadedTitle: 'Ditools tsa MCP di laoditswe gompieno',
      reloadedMessage: 'Ditema tse ntsha tsa ditools di tla diragala mo dipopanyo tse ntsha.',
      reloadFailed: 'Go tsenya MCP gape go paletswe',
      savedTitle: 'Seabi sa MCP se bolokilwe',
      savedMessage: name => `${name} e dirisiwa morago ga go laisa MCP gape.`,
      newServer: 'Seabi se sesha',
      reload: 'Laisa MCP gape',
      reloading: 'E laisa gape...',
      emptyTitle: 'Ga go na diabi tsa MCP',
      emptyDesc: 'Tsenya seabi sa stdio kgotsa HTTP go dira gore didiriswa tsa MCP di bonale.',
      disabled: 'e timilwe',
      editServer: 'Fetola seabi',
      name: 'Leina',
      serverJson: 'JSON ya seabi',
      remove: 'Tlosa',
      saveServer: 'Boloka seabi',
      test: 'Leka kgolagano',
      testing: 'Go a lekiwa...',
      testOk: count => `Go golagantswe — didiriswa di le ${count}${count === 1 ? '' : 's'} di teng`,
      testFailed: 'Kgolagano e paletswe',
      enableServer: name => `Dira gore ${name} e dire`,
      disableServer: name => `Dira gore ${name} e se ka ya dira`,
      serverEnabled: name => `${name} e a dira — e ama dipaka tse disha.`,
      serverDisabled: name => `${name} ga e dire — e ama dipaka tse disha.`,
      toggleFailed: name => `Go fetola ${name} go paletswe`,
      tabServers: 'Diabi',
      tabCatalog: 'Lenane',
      catalogLoading: 'Go tsenngwa lenane la MCP...',
      catalogLoadFailed: 'Khathaloko ya MCP e paletswe ke go laega',
      catalogEmpty: 'Ga go na dilo mo khathalokong.',
      catalogInstalled: 'E tsentswe',
      catalogEnabled: 'E dirisiwa',
      catalogNeedsInstall: 'E tlhoka go agiwa',
      catalogInstall: 'Tsenya',
      catalogInstalling: 'E a tsenngwa...',
      catalogInstallStarted: name => `Go tsenya ${name}... go tla dira mo ditirong tse disha fa go fedile.`,
      catalogInstallFailed: name => `Go paletswe go tsenya ${name}`,
      catalogEnvPrompt: name => `${name} e tlhoka dintlha tsa go tsena`,
      catalogEnvRequired: 'Tlatsa boleng jo bo tlhokegang pele o tsenya.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} e a dirisiwa`,
      statusConnecting: 'E a golagana…',
      statusNeedsAuth: 'E tlhoka netefatso',
      statusError: 'Phoso',
      statusOff: 'E timilwe',
      allServers: 'Diseva tsotlhe',
      authenticatedTitle: 'E netefaditswe',
      authenticatedMessage: (server, count) => `${server}: didiriswa di le ${count}`,
      waitingForBrowser: 'E emetse sebatli…',
      authenticate: 'Netefatsa',
      unsavedConnect: 'Ga e a bolokwa — boloka mcp.json go golagana.',
      enableTool: tool => `Dira gore ${tool} e bereke`,
      disableTool: tool => `Emisa ${tool}`,
      noOutput: 'Ga go na tlhagiso go fitlha jaanong.'
    },
    nav: {
      providerCustomEndpoints: 'Mabapi a Tsena',
      gateway: 'Mokgwedi',
      apiKeys: 'Ditlhoko le Mekgwedi',
      keybinds: 'Mabapi a Tshomi',
      keysTools: 'Ditlhoko',
      keysSettings: 'Setlhoko',
      archivedChats: 'Mabaka a Gologile',
      about: 'Kgang',
      billing: 'Bokamoso',
      notifications: 'Mabotse',
      plugins: 'Mabapi',
      providers: 'Baneeledi',
      providerAccounts: 'Diakhaonto',
      providerApiKeys: 'Dikara tsa API',
      mcp: 'MCP',
      groups: {
        chat: 'Puisano le dikarabo',
        connect: 'Phitlhelelo le dikhi',
        behavior: 'Maitsholo',
        surface: 'Sefatlhego',
        system: 'Sistimi'
      },
      appearanceViews: {
        display: 'Ponatsho',
        language: 'Puo',
        pet: 'Molekane',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model wa motheo',
        fallback: 'Model tsa tshireletso',
        auxiliary: 'Model tsa thuso',
        subagents: 'Diajente tse nnye',
        moa: 'Motswako wa Diajente'
      }
    },
    plugins: {
      title: 'Mabapi a Desktop',
      blurb:
        'Mabapi a UI e lelemeletswe ke this app — e bundle le build le folder desktop-plugins (OpenAmer). E lelemeletswe live le e leba le tshwaraganelwa.',
      openFolder: 'Leleme le mabapi',
      rescan: 'Tshwaraganetse',
      reveal: 'Tshwarewa le manager ya mabapi',
      enable: 'Etsha',
      disable: 'Tsena',
      failed: 'Lebošego',
      empty: 'Ga ba le ka go tshwara ba le le ka thusa ka rona.',
      kinds: {
        bundled: 'tshedisetsang',
        disk: 'ka leleme',
        runtime: 'go tshwara'
      },
      count: n => `${n} e tsenyeditse`,
      manage: 'Laola plugins tsa agent'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Dipotso tsa kgotso di tshwanetso.',
          label: 'Diphoofolo jwa kgotla.'
        },
        approval: {
          label: 'Go tshwara go tshwara ga gagwe',
          description: 'Lefoko la go tshwara e le e ka go tshwara ga go tshwara ga gagwe.'
        },
        input: {
          label: 'Go tshwara.',
          description: 'OpenAmer e le e tshwara ga password ga secret.'
        },
        turnDone: {
          label: 'Go tshwara e le e lekgotla.',
          description: 'Lefoko la go tshwara e le e le ka go tshwara OpenAmer e le background.'
        },
        turnError: {
          label: 'Go tshwara e le e lefatshe.',
          description: 'Lefoko la go tshwara e le e le ka go tshwara ga gagwe.'
        },
        backgroundDone: {
          label: 'Go tshwara jwa background e le e lekgotla.',
          description: 'Lefoko la go tshwara jwa lefu e le e lekgotla.'
        }
      },
      test: 'Tlhokomisa notifisend ye test.',
      testTitle: 'OpenAmer',
      testBody: 'Notifisend di le tshegofatso.',
      testSent: 'Test sent. Tlhokomisa izinombolo ze-notif ye OS le Focus/Do Not Disturb.',
      testUnsupported: 'Mme system e le le tshegofatso tsa notifisend tsa naga.',
      completionSoundTitle: 'Lerato la phetogo.',
      completionSoundDesc: 'Lerato la phetogo e le phetogetso.',
      completionSoundPreview: 'Tshwanelo.',
      title: 'diphoofolo',
      intro: 'Bophelo jwa go tshwara jwa desktop jwa naga, e le device-local; lekgotla tsa go tshwara e le e ka rona.',
      enableAll: 'Go tshwara diphoofolo',
      enableAllDesc: 'Kgosi switch. Go tshwara ka gagwe go tshwarela bophelo jwa diphoofolo tsa lefapha.',
      focusedHint: 'Bophelo jwa go diretlwa e le e le ka go tshwara OpenAmer e le background.'
    },
    sections: {
      model: 'Molao.',
      chat: 'Letsatsi la kgotsa.',
      appearance: 'Mmino.',
      workspace: 'Selemo sa tshegofatso.',
      safety: 'Tshwanelo.',
      memory: 'Memori le Kontekst.',
      voice: 'Phatlhane.',
      advanced: 'Tshwanelo tsa lefatshe.'
    },
    searchPlaceholder: {
      about: 'Kopano ya OpenAmer Desktop.',
      config: 'Tshedimosetso tsa kgotsa...',
      gateway: 'Konexione ye Gateway...',
      keys: 'Batla dikara tsa API...',
      mcp: 'Batla diseriva tsa MCP...',
      sessions: 'Batla dipoledišano tse di eilweng...'
    },
    toolsets: {
      terminalBackend: {
        needsSetupHint: 'O ka kgetha backend eno jaanong — ditaelo di tla palelwa go fitlha peakanyo e wedile.',
        sectionTitle: 'Backend ya tshebetso',
        loading: 'Go sekaseka backends tsa tshebetso…',
        failedLoad: 'Ga e kgone go loada backend tsa terminal',
        ready: 'E siametse',
        needsSetup: 'E tlhokomela setshwantsho',
        unavailable: 'Ga e gona',
        inUse: 'E dirisiwang',
        selectedTitle: 'Backend e e kgethile',
        selectedMessage: backend =>
          `Ditlhopho tsa terminal di tsamaisiwa ka ${backend}. E tlaa a dirisiwa mo dikgobong tse di latelang.`,
        failedSelect: backend => `E paletšwe go kgetha ${backend}`
      },
      loadingConfig: 'Go laisiwa dithulaganyo',
      savedTitle: 'Tshedimosetso ya go tsena e bolokilwe',
      savedMessage: key => `${key} e ntšhafaditswe.`,
      removedTitle: 'Tshedimosetso ya go tsena e tlositswe',
      removedMessage: key => `${key} e tlositswe.`,
      failedSave: key => `Go boloka ${key} go paletswe`,
      failedRemove: key => `Go tlosa ${key} go paletswe`,
      failedReveal: key => `Go senola ${key} go paletswe`,
      removeConfirm: key => `Tlosa ${key} mo .env?`,
      set: 'E beetswe',
      notSet: 'Ga se ya beilwe',
      selectedTitle: 'Mofani o tlhophilwe',
      selectedMessage: provider => `${provider} e a dira jaanong.`,
      failedSelect: provider => `Go palelwe go tlhopha ${provider}`,
      failedLoad: 'Konfigureshone ya sesekanyo e palelwe go loadiwa',
      noProviderOptions:
        'Setshutshumelo se ga se na dikgothutlo tsa mofani — se enable-e mme se tla shuma le thulaganyo ya gago ya gompieno.',
      noProviders: 'Ga go na bafani ba ba utlwalanang le setshutshumelo se gompieno.',
      ready: 'E siametse',
      needsSignIn: 'Go tlhoka go sign-in',
      needsSetup: 'Go tlhoka thulaganyo',
      openamerIncluded: 'E akaretswe ka subscription ya OpenAmer — sign-in go OpenAmer Portal go e activate.',
      openamerAuthNeededTitle: 'Sign-in go OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} e bolokilwe mme ga e kitla e dira go fitlha o tsena mo Kgorong ya OpenAmer.`,
      openamerAuthSignIn: 'Sign-in',
      openamerAuthDoneTitle: 'OpenAmer Portal e kopantswe',
      openamerAuthDoneMessage: 'Backends tsa subscription ya gago di tsogile jaanong.',
      openamerAuthFailed: 'Sign-in ya OpenAmer Portal ga e a fela',
      noApiKeyRequired: 'Ga go tlhoke API key.',
      postSetupHint: step =>
        `Backend e e tlhoka install ya gantsi fela (${step}). E tsamaya mo machine e — e ka tsaya metsotso e se kae.`,
      postSetupInstalledHint: 'E installilwe. Tsamaya gape thulaganyo fela fa go na le se se thubegileng.',
      postSetupRun: 'Tsamaya thulaganyo',
      postSetupRerun: 'Tsamaya gape thulaganyo',
      postSetupInstalled: 'E installilwe',
      postSetupRunning: 'Go installa…',
      postSetupStarting: 'Go simolola…',
      postSetupCompleteTitle: 'Thulaganyo e fedile',
      postSetupCompleteMessage: step => `${step} e tsentswe.`,
      postSetupErrorTitle: 'Thulaganyo e fedile ka diphoso',
      postSetupErrorMessage: step => `Sekaseka log ya ${step}.`,
      postSetupFailed: step => `Go palelwe go tsamaya thulaganyo ya ${step}`,
      webSearchActive: backend => `Batla: ${backend}`,
      webExtractActive: backend => `Tlogela: ${backend}`,
      webCapabilityUnset: 'ga se ya beilwe',
      webUseForSearch: 'Dirisa go batla',
      webUseForExtract: 'Dirisa go extract',
      webUsedForSearch: 'Backend ya go batla',
      webUsedForExtract: 'Backend ya go extract',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} jaanong e dira ${capability} ya webo.`,
      failedSelectCapability: provider => `Go palelwe go beila ${provider}`,
      loadingModels: 'Go loadiwa katalog ya model...',
      modelSectionTitle: 'Mmotlolo',
      modelCount: count => `Mmotlolo wa ${count}${count === 1 ? '' : 's'}`,
      modelInUse: 'E dirisiwa',
      modelDefault: 'ka default',
      modelInactiveHint: 'Tlhopha backend e pele go fetola model ya yona.',
      modelSelectedTitle: 'Model e tlhophilwe',
      modelSelectedMessage: model => `${model} e dira mo dipakeng tse disha.`,
      failedSelectModel: model => `Go palelwe go tlhopha ${model}`
    },
    closeSettings: 'Kgotsa dithulaganyo',
    exportConfig: 'Isa ntle thulaganyo',
    importConfig: 'Kgatsa thulaganyo',
    resetToDefaults: 'Buisa kwa ditlhophaphong tsa motheo',
    resetConfirm: 'Buisa dithulaganyo tsohle kwa ditlhophaphong tsa motheo tsa OpenAmer?',
    exportFailed: 'Go isa ntle go senola',
    resetFailed: 'Go buisa go senola',
    modeOptions: {
      light: {
        label: 'Lebone',
        description: 'Ditafelong tse di kgakgalang'
      },
      dark: {
        label: 'Lefifi',
        description: 'Lefelo la tiro le le senang kgakgamalo'
      },
      system: {
        label: 'Sisteme',
        description: 'Latela ponagalo ya OS'
      }
    },
    appearance: {
      title: 'Ponagalo',
      intro:
        'Dineo tse di kwa tafoleng fela. Mohwa o laola kgakgamalo; thema e laola palete ya kgakgamalo le pontšho ya pogo ya buisano.',
      colorMode: 'Mohwa wa Mmala',
      colorModeDesc: 'Kgetha mohwa o o tshwarelwang goba emele OpenAmer a latele thulaganyo ya sisteme ya gago.',
      toolViewTitle: 'Pontšho ya Kopo ya Setho',
      toolViewDesc:
        'Setho se tshwara dithoto tsa setho tse di sa dirisiwang; Thekhenikale e bontsha tsena/tlhagiso e e akaretsang.',
      uiScaleTitle: 'Bokgoni jwa UI',
      uiScaleDesc: (percent: number) =>
        `E aka mantšu le dilaola mo app e e akaretsang. Cmd/Ctrl le +, - le 0 di a sebetsa. Gajaana: ${percent}%.`,
      translucencyTitle: 'Botlhagafala jwa Lebati',
      translucencyDesc: 'Bona tafolong ya gago ka lebati le le akaretsang. macOS le Windows fela.',
      backdropTitle: 'Motswako wa Buisano',
      backdropDesc: 'Sefanekwana sa setshwantsho se se senang maemo a buisanong.',
      embedsTitle: 'Dithulaganyo tse di Kgatellwang',
      embedsDesc:
        'Diponatshepedi tse di kgolo di tla kwa dibuka tse di sa tshwaneng (YouTube, X, …). Kopa e bontsha se e lego mo teng gonne o dumedisa sengwe le sengwe; Tsotlhe di tlaa e kgatsa ka botlhoko; Tswaletswe e bea dikaelo tse di bonolo.',
      embedsAsk: 'Botsa',
      embedsAlways: 'Ka nako tshotle',
      embedsOff: 'Tlogela',
      embedsReset: (count: number) => `Tsenya hape ${count} e dumeditsweng ${count === 1 ? 'service' : 'services'}`,
      product: 'Setho',
      productDesc: 'Tiriso ya thekenoloji e e tlhokomelang motho le dipoelo tse bonolo.',
      technical: 'Thekenoloji',
      technicalDesc: 'Tsenya dithulaganyo tsa thekenoloji tse di sa fetoleng/dipoelo le dintlha tse tlhase.',
      themeTitle: 'Mofuta',
      themeDesc: 'Dipaletse tsa desktop fela. Moemo o kgethilweng o dirisiwa godimo.',
      themeProfileNote: profile =>
        `E bolokilwe mo profaileng ya ${profile} — profaileng e le nngwe e boloka mofuta wa yone.`,
      installTitle: 'Tsenya go VS Code',
      installDesc:
        'Lekanya ID ya extension ya Marketplace (b.j. dracula-theme.theme-dracula) go fetola mofuta wa mmele wa yone go palete ya desktop.',
      installPlaceholder: 'moletsi.kgolagano',
      installButton: 'Tsenya',
      installing: 'Go tsenya…',
      installError: 'Ga se ka tsenywa mofuta oo.',
      installed: name => `E tsenyitšwe “${name}”.`,
      removeTheme: 'Tlogela mofuta',
      importedBadge: 'E tswetswe',
      pet: {
        title: 'Mogwera',
        intro:
          'Amogela mogwera wa petdex o o animetsweng o o fofang godimo ga app a arabela se OpenAmer se se dirang — o raloka nako e leng thekenoloji di dirwa, o lebelela mo phumelelong, o thiboga mo diphoso tsa mabaka.',
        restartHint:
          'Mogwera o nyakisa go thoma hape ka bonako — app e e rulagang e simolotse pele kgato eno e tsweditšwe. Tlogela le bulela hape OpenAmer, gape o boele mo.',
        on: 'Tswela',
        off: 'Tlogela',
        scaleTitle: 'Bogolo',
        scaleDesc: 'Fetola bogolo bja mogwera o o fofang. Go dirisa mo go le go tshotle ka nako e nngwe.',
        roamTitle: 'Raloka',
        roamDesc: 'Tsaya mogwera a raloke mo lebakeng nako e leng e sa direng ntwana.',
        chooseTitle: 'Kgetha mogwera',
        chooseDesc: 'Go kgetha e nngwe go e tsenya (fa go swanetse) le go e dirisa.',
        searchPlaceholder: 'Batla megwera…',
        unreachable: 'Ga se ka fiwa petdex gallery. Hlakola kobokano ya gago le bulela hape leqephe leno.',
        noMatch: query => `Ga go na megwera e e malebanang le "${query}".`,
        installedTag: 'e tsenyitšwe',
        generatedTag: 'E dirilwe',
        countCapped: (cap, total) => `Go bontšha ${cap} ya ${total} — ngwala go e kgotlelela.`,
        count: n => `${n} mogwera${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ntsha ${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Susa ${name}?`,
        deleteBody: 'Se susa setshwantsho ka botlalo — ga se kgonege go se tsosa.',
        deleteConfirm: 'Susa',
        rename: name => `Fela leina ${name}`,
        renameTitle: 'Fela leina la setshwantsho',
        renamePlaceholder: 'Bitsa setshwantsho sa gago',
        renameSave: 'Boloka',
        exportPet: name => `Isa ntle ${name}`,
        adoptFailed: slug => `Ga se kgonege go amogela ${slug}`,
        uninstallFailed: slug => `Ga se kgonege go susa ${slug}`,
        renameFailed: slug => `Ga se kgonege go fela leina ${slug}`,
        exportFailed: slug => `Ga se kgonege go isa ntle ${slug}`,
        noneAvailable: 'A go na ditshwantsho tse di nang le matla go tsoswa gompieno.',
        turnOnFailed: 'Ga se kgonege go tsosa setshwantsho.',
        turnOffFailed: 'Ga se kgonege go tima setshwantsho.'
      },
      themeDescriptions: {
        cyberpunk: 'Botala jwa neon mo ntshong — terminal ya matrix',
        ember: 'Krimsone e e bothithong le boronse — maikutlo a go bopa',
        midnight: 'Botala-violet jo bo tseneletseng le dikgabiso tse di tsidifatsang',
        mono: 'Grayscale e e phepa — e nyenyane e bile e totile',
        openamer: 'Neutral tsa galase le dikgabiso tsa botala tsa OpenAmer',
        'openamer-2026':
          'Maja o mantsho o a tsotlhe, ditso tse di tsotlhe ha mo, mophatisi wa pilisi — se standard sa 2026',
        slate: 'Boi e e tsotlhe ya slate — mokwalo o kgatlha mo kgatlhang',
        'openamer-2027':
          'Kanabase ya pampiri e e nang le dikarolo, bofifi jwa obsidian, letshwao le le lengwe le le tala — maemo a 2027'
      },
      themeSearchPlaceholder: 'Tshela mokwalo wa gago kapa VS Code Marketplace…',
      themeMarketplaceTag: 'Go tswa VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ya Khomphiutha',
      version: value => `Mophato ${value}`,
      versionUnavailable: 'Mophato ga o nne teng',
      updates: 'Diphetogo',
      checkNow: 'Lekola gompieno',
      checking: 'Go lekolwa…',
      seeWhatsNew: 'Bona se se tshwa',
      updateNow: 'Phetogela gompieno',
      releaseNotes: 'Dikaelo tsa phatlalatsa',
      onLatest: 'O mo mophatong wa boswa.',
      installing: 'Phetogo e tsamaya ka gaja e e fitlhetsweng.',
      cantUpdate: 'Mokgwa oo ga o kgone go iphetogela mo go app.',
      cantReach: 'Re sa kgone go fihlela sefera sa diphetogo.',
      tapCheck: 'Tshaya "Lekola gompieno" go lebatela diphetogo.',
      updateReady: count => `Phetogo e e tshwa e teng (${count} phetogo${count === 1 ? '' : 's'} e akaretsweng).`,
      lastChecked: age => `Lekotlwe ka ${age}`,
      justNowSuffix: ' · gompieno',
      automaticUpdates: 'Diphetogo tse di ikemetseng',
      automaticUpdatesDesc: 'OpenAmer e lekola diphetogo ka botlalo ka morao le go go tshwerisa nako e e teng.',
      branchCommit: (branch, commit) => `Mola ${branch} · Tshwetso ${commit}`,
      never: 'Ga ke kake',
      justNow: 'Gompieno',
      minAgo: count => `${count} metsotso a fetileng`,
      hoursAgo: count => `${count} diura tse di fetileng`,
      daysAgo: count => `${count} matsatsi a fetileng`
    },
    config: {
      none: 'Sengwe',
      noneParen: '(sengwe)',
      builtinOnly: 'E e nang teng fela',
      notSet: 'E sa beilwe',
      commaSeparated: 'dipalelo tse di arolanwang ka koma',
      loading: 'E e tlolang pokaello ya OpenAmer...',
      emptyTitle: 'Sengwe se se tlhokang pokaello',
      emptyDesc: 'Kgaolo e eno e na le dipokaello tse di sa fetolang.',
      failedLoad: 'Dipokaello di tlhologile go tlola',
      autosaveFailed: 'E e bolokang ka botlalo e tlhologile',
      imported: 'Pokaello e tsweditse',
      invalidJson: 'JSON ya pokaello e sa maleba',
      keepAwakeTitle: 'Tshwara kompiutara e le phela',
      keepAwakeDesc:
        'Ema moshini oo go sa robale ka nako e telele kgotsa matsatsi a bosigo a tswelele. Tshupo e ka nna e phirimoga.'
    },
    credentials: {
      pasteKey: 'Bea tlhako',
      pasteLabelKey: label => `Bea tlhako ya ${label}`,
      optional: 'E e kgethileng',
      enterValueFirst: 'Kena boleng pele.',
      couldNotSave: 'E sa kgone go boloka tshupo.',
      remove: 'Susetsa',
      getKey: 'Amogela tlhako',
      saving: 'Go boloka'
    },
    envActions: {
      actionsFor: label => `Maitsholo a ${label}`,
      credentialActions: 'Maitsholo a tshupo',
      manageInKeys: 'Lawula mo Dithlakong tsa API',
      docs: 'Dikwalo',
      hideValue: 'Fihla boleng',
      revealValue: 'Bonisa boleng',
      replace: 'Tswaletsa',
      set: 'Bea',
      clear: 'Hlwaya'
    },
    model: {
      loading: 'Go laisiwa dithulaganyo tsa mmotlolo...',
      appliesDesc:
        'E ama ditiragalo tse disha. Dirisa setlhophi sa mmotlolo mo lefelong la go kwala go fetola mmotlolo wa motlotlo o o dirang.',
      provider: 'Motlamedi',
      model: 'Mmotlolo',
      applying: 'Go diragadiwa...',
      defaultsLabel: 'Dithulaganyo tsa ka gale',
      reasoning: 'Go akanya',
      reasoningOff: 'Timilwe',
      defaultsFailed: 'Go paletswe go boloka dithulaganyo tsa ka gale tsa mmotlolo',
      auxiliaryTitle: 'Mmotlolo e e thusang',
      resetAllToMain: 'Busetsa tsotlhe mo go o mogolo',
      auxiliaryDesc:
        'Ditiro tsa thuso di dirisa mmotlolo o mogolo ka tlwaelo. Abela tiro nngwe le nngwe mmotlolo o o kgethegileng go fetola seno.',
      setToMain: 'Dirisa o mogolo',
      change: 'Fetola',
      autoUseMain: 'itirise · dirisa mmotlolo o mogolo',
      providerDefault: '(wa tlwaelo wa motlamedi)',
      fallbackAdd: 'Tsenya mmotlolo wa boemedi',
      fallbackEmpty: 'Ga go na dimmotlolo tsa boemedi — go dirisiwa mmotlolo wa tlwaelo ntle le fa o palelwa.',
      notInCatalog: 'ga o mo lenaaneng la dimmotlolo tsa motlamedi yono — dikopo di ka dirisa mmotlolo wa boemedi.',
      tasks: {
        vision: {
          label: 'Pono',
          hint: 'Tshekatsheko ya ditshwantsho'
        },
        web_extract: {
          label: 'Ntsha tshedimosetso mo webeng',
          hint: 'Tshobokanyo ya tsebe'
        },
        compression: {
          label: 'Go gatelela',
          hint: 'Go khutshwafatsa bokao'
        },
        skills_hub: {
          label: 'Lefelo la dikgoni',
          hint: 'Go batla dikgoni'
        },
        approval: {
          label: 'Tetlelelo',
          hint: 'Tetlelelo e e itiragalelang ka botlhale'
        },
        mcp: {
          label: 'MCP',
          hint: 'Go kaela didirisiwa tsa MCP'
        },
        title_generation: {
          label: 'Go tlhama ditlhogo',
          hint: 'Ditlhogo tsa dipaka'
        },
        curator: {
          label: 'Motlhokomedi',
          hint: 'Tshekatsheko ya tiriso ya dikgoni'
        }
      },
      moaDesc:
        'Beeletsa mokwalo o o tsegileng o o nang le ditso tse di tota mo provider ya Mixture of Agents. Mogatlapisi ke modumo o o dirang — o tsamaya dikgato tsohle tsa loop ya tool mme bogolo jwa ntle ya tsamayiso bo billed kwa provider ya gagwe.',
      staleAux: (count, names, provider) =>
        `${count} tiro ya tlatsetso${count === 1 ? '' : 's'} (${names}) e sa ntse e dirisiwa mo ${provider}, eseng modelo wa gago wa konokono.`,
      otherProviders: 'providers tse dingwe',
      setDefault: 'Beela se ntseha',
      addPreset: 'Tswetsa mokwalo',
      addReference: 'Tswetsa modumo o o referensi',
      aggregator: 'Mogatlapisi'
    },
    providers: {
      connectAccount: 'Golaganya akhaonto',
      haveApiKey: 'A o na le senotlolo sa API go na le moo?',
      intro:
        'Tsena ka peeletso — ga go na senotlolo sa API se o tshwanetseng go se kopolola. OpenAmer e go tsenya ka sebatli, gone mo tirisong.',
      connected: 'E golagantswe',
      collapse: 'Phutha',
      connectAnother: 'Golaganya motlamedi yo mongwe',
      otherProviders: 'Batlamedi ba bangwe',
      disconnect: 'Kgaola kgolagano',
      disconnectInTerminal: 'Kgaola kgolagano (e tsamaisa taelo ya go tlosa mo theminaleng)',
      removeConfirm: provider => `Tlosa ${provider}?`,
      removeExternalGeneric: provider => `${provider} e laolwa ke CLI ya yone — e tlose koo.`,
      removeKeyManaged: provider => `${provider} e rulagantswe ka senotlolo sa API. E tlose mo Dinotlolong tsa API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kgaoganya ${provider}? Seno se tsamaisa "${command}" mo theminaleng go phimola tshedimosetso ya go tsena.`,
      removeTerminalRunning: provider => `Go tsamaisa go kgaoganya ${provider} mo theminaleng…`,
      removedTitle: 'Akhaonto e tlositswe',
      removedMessage: provider => `${provider} e tlositswe.`,
      failedRemove: provider => `Ga go a kgonega go tlosa ${provider}`,
      noProviderKeys: 'Ga go na dilotlolo tsa API tsa batlamedi.',
      searchKeys: 'Batla batlamedi…',
      noKeysMatch: 'Ga go na batlamedi ba ba tsamaelanang le patlo ya gago.',
      localEndpoint: {
        title: 'Ntlha ya bofelo ya selegae / e e rulagantsweng',
        description:
          'Kgolaganya OpenAmer le ntlha nngwe le nngwe ya bofelo e e dumalanang le OpenAI (Zyphra, vLLM, llama.cpp, Ollama, jalo le jalo).'
      },
      loading: 'Go laisiwa batlamedi...'
    },
    sessions: {
      loading: 'Go laisiwa dipaka tse di bolokilweng…',
      archivedTitle: 'Dikopano tse di mo polokelong',
      archivedIntro:
        'Dipuisano tse di mo polokelong di fitlhilwe mo bareng ya letlhakore mme di boloka melaetsa yotlhe ya tsone. Tobetsa puisano mo bareng ya letlhakore o tshwere Ctrl/⌘ go e tsenya mo polokelong.',
      emptyArchivedTitle: 'Ga go sepe mo polokelong',
      emptyArchivedDesc: 'Tsenya puisano mo polokelong go e fitlha fano.',
      unarchive: 'Ntsha mo polokelong',
      deletePermanently: 'Phimola ruri',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'E buseditswe',
      deleteConfirm: title => `A o batla go phimola "${title}" ruri? Seno ga se ka ke sa dirololwa.`,
      autoArchiveTitle: 'Tsenya dipuisano tse di sa dirisiweng mo polokelong ka tsone',
      autoArchiveDesc:
        'Tsenya dipuisano tse o sa bolong go di dirisa mo polokelong ka tsone. Dipuisano tse di kokotetsweng ga di tsenngwe mo polokelong, e bile ga go phimolwe sepe — dipuisano tse di mo polokelong di fudugela fano fela.',
      autoArchiveDaysLabel: 'Tsenya mo polokelong morago ga',
      autoArchiveDaysUnit: 'malatsi a go sa dire sepe',
      autoArchiveFailed: 'Ga go a kgonega go ntšhafatsa go boloka mo polokelong ka go itirisa',
      defaultDirTitle: 'Foldara ya porojeke ya tlwaelo',
      defaultDirDesc:
        'Dipuisano tse disha di simolola mo foldareng eno ntle le fa o tlhopha e nngwe. E tlogele e sa tlhomiwa gore go dirisiwe foldara ya gago ya gae.',
      defaultDirUpdated:
        'Foldara ya porojeke ya tlwaelo e ntšhafaditswe — simolola puisano e ntšha (Ctrl/⌘+N) gore phetogo e dire',
      defaultsTo: label => `Ka tlwaelo ke ${label}.`,
      change: 'Fetola',
      choose: 'Tlhopha',
      clear: 'Tlosa',
      notSet: 'Ga e a tlhomiwa',
      failedLoad: 'Ga go a kgonega go laisa dipuisano tse di bolokilweng',
      unarchiveFailed: 'Go ntsha mo polokelong go paletswe',
      deleteFailed: 'Go phimola go paletswe',
      updateDirFailed: 'Ga go a kgonega go ntšhafatsa foldara ya thulaganyetso',
      clearDirFailed: 'Ga go a kgonega go tlosa foldara ya thulaganyetso'
    },
    customEndpoints: {
      title: 'Dintlha tsa bokhutlo tse di iketseditsweng',
      delete: 'Phimola ntlha ya bokhutlo',
      emptyTitle: 'Ga go na dintlha tsa bokhutlo tse di iketseditsweng',
      emptyDesc: 'Tsenya ntlha ya bokhutlo e e tsamaisanang le OpenAI fa tlase.',
      providerId: 'ID ya mofani',
      endpointUrl: 'URL ya ntlha ya bokhutlo',
      defaultModel: 'Model wa tlwaelo',
      apiKey: 'Khi ya API',
      useForNewChats: 'Dirisa mo dipuisanong tse disha',
      discover: 'Fitlhela mefuta',
      newEndpoint: 'Ntlha e ntšha ya API'
    },
    computerUse: {
      checking: 'Go tlhatlhobiwa maemo a Tiriso ya Khomputara…',
      installHint: 'Tsenya karolo e e kwa morago ya cua-driver fa tlase go laola motšhene ono.',
      screenRecording: 'Rekoto ya sekirini',
      driverHealth: 'Boitekanelo jwa driver',
      ready: 'Tiriso ya Khomputara e siametse. Kopa moemedi go tshwara app le go tobetsa go dikologa.'
    },
    uninstall: {
      dangerZone: 'Kgaolo ya kotsi',
      confirm: 'Netefatsa go tlosa',
      action: 'Tlosa OpenAmer',
      guiTitle: 'Tlosa GUI ya Puisano fela',
      guiDesc: 'Tlosa app eno ya deseketopo. Moemedi wa OpenAmer, peakanyo ya gago le dipuisano tsotlhe di sala.',
      guiConsequence: 'GUI ya Puisano ya deseketopo (app eno le data ya yone)',
      liteTitle: 'Tlosa GUI + moemedi, boloka data ya me',
      liteDesc:
        'Tlosa app le moemedi wa OpenAmer, mme boloka peakanyo, dipuisano le diphiri gore o kgone go e tsenya gape mo isagong.',
      liteConsequence: 'GUI ya Puisano le moemedi wa OpenAmer (peakanyo, dipuisano le diphiri di bolokilwe)',
      fullTitle: 'Tlosa tsotlhe',
      fullDesc:
        'Tlosa app, moemedi, le data yotlhe ya modirisi - peakanyo, dipuisano, dijobo tse di rulagantsweng, diphiri, dilog.',
      fullConsequence:
        'TSOTLHE - GUI ya Puisano, moemedi wa OpenAmer, le peakanyo ya gago yotlhe, dipuisano, diphiri le dilog'
    },
    billingUi: {
      threshold: 'Molelwane',
      thresholdAria: 'Molelwane wa go tlatsa ka boikemelo',
      reloadTo: 'Laisa gape go',
      reloadToAria: 'Bokalo jwa go laisa gape ka boikemelo',
      turnOffQuestion: 'Tima go tlatsa ka boikemelo?',
      turnOff: 'Tima',
      disable: 'Tima',
      openVerification: 'Bula tsebe ya netefatso',
      dismiss: 'Tlogela',
      waiting: 'Go emetse linki ya netefatso…',
      verifyToContinue: 'Netefatsa go tswelela pele',
      openPortal: 'Bula portal',
      currentPlan: 'Leano la jaanong',
      scheduled: 'E rulagantswe',
      downgrade: 'Theola maemo',
      backToBilling: 'Boela kwa dituelo',
      plans: 'Dileano',
      noPlans: 'Ga go na dileano tse di leng teng go fetola kwa go tsone jaanong.',
      tryAgain: 'Leka gape'
    },
    memoryProvider: {
      loadFailed: error => `Go paletswe ke go laisa dilolwane tsa motisi wa memori: ${error}`,
      retry: 'Leka gape',
      loading: 'Go laisa dilolwane tsa motisi wa memori...',
      settingsTitle: label => `Dilolwane tsa ${label}`,
      pillSet: label => `${label} e rulagantswe`,
      pillUnset: label => `${label} ga e a rulaganywa`,
      fullConfig: 'Peakanyo e e tletseng…'
    }
  },
  messaging: {
    states: {
      connecting: 'Jo ngokapetsa',
      disabled: 'E kotithathedilwe',
      fatal: 'Mophato',
      gateway_stopped: 'Gateway ya melao e bogodimetswe',
      not_configured: 'E tlhokwa go setiga',
      pending_restart: 'Go tlhabologa go tlhokwa',
      retrying: 'Go leka gape',
      startup_failed: 'Go simolola go phaologa',
      connected: 'E golagane'
    },
    unknown: 'Se o itsisise',
    hintPendingRestart: 'Tlhabologa gateway go tloga mo seemong se tlhasego go diragetsa phetlho eno.',
    hintGatewayStopped: 'Simolola gateway go tloga mo seemong se tlhasego go ngokapetsa.',
    credentialsSet: 'Ditsamaiso di setilwe',
    needsSetup: 'E tlhokwa go setiga',
    gatewayStopped: 'Gateway ya melao e bogodimetswe',
    getCredentials: 'Tsamaya ditsamaiso tsa gago',
    openSetupGuide: 'Bu tataiso ya go setiga',
    required: 'Go tlhokwa',
    recommended: 'Go kgatlha',
    noTokenNeeded:
      'Seweruta eno e sa tlhokwe tšhimo mo fa kwe. Dirisa tataiso ya go setiga e fa godimo, mme o e kgone mo tlase.',
    enabled: 'E kgontse',
    disabled: 'E kotithathedilwe',
    unsavedChanges: 'Diphetlho tse sa bolokwang',
    saving: 'Go boloka...',
    saveChanges: 'Boloka diphetlho',
    saved: 'Di bolokilwe',
    replaceValue: 'Tsamaya sekelo se cha ga jwetsa',
    openDocs: 'Bu openede',
    restartToApply: 'Phetlho eno e tla simolola morago ga go tlhabologa gateway.',
    restartToReconnect: 'Ditsamaiso tse dintshwa di tla simolola morago ga go tlhabologa gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tšhimo ya bot',
        help: 'Mpho bot ka @BotFather, mme o kgone tšhimo e o e nnang.',
        placeholder: 'Kgamoga tšhimo ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs tsa batho ba Telegram ba letleletsweng',
        help: 'Go kgatlha. IDs tsa linotso tse di fa ka @userinfobot, di fa go comma. Ka ntlha eno, mongwe le mongwe o ka bua ka bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'E tlhokwa mo marangong a Telegram a kgatlhangweng.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tšhimo ya bot',
        help: 'Mpho kopo mo Discord Developer Portal, tswela bot, mme o kgone tšhimo ya yone.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs tsa batho ba Discord ba letleletsweng',
        help: 'Go kgatlha. IDs tsa batho ba Discord tse di fa ka comma.'
      },
      SIGNAL_ACCOUNT: {
        help: 'Nomoro e e ngoketshitsweng le signal-cli bridge.',
        label: 'Nomoro ya mogala'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Basebeledisi tsa Signal tse a dumeletswa',
        help: 'Tshumetso. Maitseboa tsa Signal a a nengweka ka comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Tshegisa kgatlhegamede ya WhatsApp',
        help: 'A tshegitswe ke togola fa tlase. E nna fa o sa itse gore o e hloke.'
      },
      WHATSAPP_MODE: {
        label: 'Mokwa wa kgatlhegamede'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Basebeledisi tsa WhatsApp tse a dumeletswa',
        help: 'Tshumetso. Di-nomoro tsa telefone tsa WhatsApp kwa maitseboa tsa WhatsApp a a nengweka ka comma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mokgwa wa karabo',
        help: 'pele, tsotlhe, kgotsa go tima.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Letla badirisi botlhe ba Discord',
        help: 'Ya tlhabololo fela. Fa e le boammaaruri, mongwe le mongwe a ka romela bot molaetsa wa sephiri ntle le lenane la tetla.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya kanale ya gae',
        help: 'Kanale e bot e romelang melaetsa ya go simolola (dipoelo tsa cron, dikgakololo).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Leina la kanale ya gae',
        help: 'Leina la pontsho la kanale ya gae mo di-log le mo dipoelong tsa maemo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Letla badirisi botlhe ba iMessage',
        help: 'Fa e le boammaaruri, tlogela lenane la tetla la BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Letla badirisi botlhe ba Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanale ya gae'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Letla badirisi botlhe ba QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanale ya gae ya QQ',
        help: 'Kanale kgotsa setlhopha sa tlwaelo sa go isa cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Leina la kanale ya gae ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Dirisa token ya bot go tswa mo OAuth & Permissions morago ga go tsenya app ya gago ya Slack.',
        placeholder: 'Baya token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Dirisa token ya legato la app e e tlhokegang mo Socket Mode.',
        placeholder: 'Baya token ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Di-ID tsa badirisi ba Slack ba ba letleletsweng',
        help: 'Go kgothaletswa. Di-ID tsa badirisi ba Slack di kgaogantswe ka dikoma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Di-ID tsa badirisi ba ba letleletsweng',
        help: 'Go kgothaletswa. Di-ID tsa badirisi ba Mattermost di kgaogantswe ka dikoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya phitlhelelo'
      },
      MATRIX_USER_ID: {
        label: 'ID ya modirisi wa bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Di-ID tsa badirisi ba Matrix ba ba letleletsweng',
        help: 'Go kgothaletswa. Di-ID tsa badirisi di kgaogantswe ka dikoma ka sebopego sa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya borogo jwa signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya borogo jwa signal-cli REST jo bo tsamayang.'
      }
    },
    search: 'Batla melaetsa...',
    loading: 'Go laisa dipolatefomo tsa melaetsa...',
    loadFailed: 'Dipolatefomo tsa melaetsa di paletswe go laisa',
    advanced: count => `Tse di tseneletseng (${count})`,
    clearField: key => `Tlhapisa ${key}`,
    enableAria: name => `Kgotla ${name}`,
    disableAria: name => `Kgaola ${name}`,
    platformEnabled: name => `${name} e kgontshitswe`,
    platformDisabled: name => `${name} e timilwe`,
    setupSaved: name => `${name} peakanyo e bolokilwe`,
    keyCleared: key => `${key} e phimotswe`,
    setupUpdated: name => `Peakanyo ya ${name} e ntšhafaditswe.`,
    failedUpdate: name => `Go palelwe go ntshafatsa ${name}`,
    failedSave: name => `Go palelwe go boloka ${name}`,
    failedClear: key => `Go palelwe go tlhapisa ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Tshola webhooks...',
    loading: 'Webhooks a tshwa la mmogwa...',
    loadFailed: 'Webhooks a tshwanetse go lada',
    hint: 'Kopanyo di fetogola ka morago ga go simolola mogoneng. Kopanyo tse a nengweka di latla ma-events a tla bogoma.',
    empty: 'Ga go na le kopanyo tsa webhook kwa tshwanetso.',
    disabledTitle: 'Mogoneng wa webhook o nengwekswe',
    disabledBody:
      'Webhooks ke naga ya kgheghe ya bone. Di tshegisa fa kwalodito go amogela ma-events a HTTP a tla bogoma; ditlhabana tsa pego di tlhokwa fela fa kopanyo e isa fa Telegram, Discord, Slack kwa egale.',
    enable: 'Tshegisa webhooks',
    enabling: 'A tshegisa...',
    enableRow: 'Tshegisa',
    disableRow: 'Nengweka',
    delete: 'Tshwantsa',
    deleting: 'A tshwantsa...',
    deleted: 'Webhook o tshwantswe',
    deleteTitle: 'Tshwantsa webhook',
    deleteDescPrefix: 'Le go tla fetsa ka ikwataganyo',
    deleteDescSuffix: '. E nengweka.',
    newSubscription: 'Kopanyo e ntsha',
    restarting: 'Kgheghe e a tloga gompieno...',
    restartNeeded: 'Webhooks di tshegitswe, mme kgheghe e tshwanetse go restart pele mogoneng a tla nna online.',
    restartGateway: 'Restart kgheghe',
    restartingGateway: 'A restart...',
    enabledRestarting: 'Webhooks di tshegitswe; kgheghe e a restart...',
    all: '(tsohle)',
    deliverOnly: 'a tlisa fela',
    createdTitle: 'Kopanyo e ntse',
    createdSecretHint: 'Kopanya kgethe ja gompieno — e a bontshwa gangwe le gangwe.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Kgethe (e a bontshwa gangwe)',
    done: 'Feletsa',
    fieldName: 'Leina',
    fieldNamePlaceholder: 'mok. github-push',
    fieldDescription: 'Tlhalosi',
    fieldDescriptionPlaceholder: 'Eng jwale webhook ena e dira (kwa kgatlhego)',
    fieldEvents: 'Maevents',
    fieldEventsPlaceholder: 'a ma-akarentse, tleave ntle fa e le go tsotlhe',
    fieldSkills: 'Maboto',
    fieldSkillsPlaceholder: 'maboto a ma-akarentse (kwa kgatlhego)',
    fieldDeliver: 'Romela kwa',
    fieldDeliverOnly: 'Romela data fela',
    fieldPrompt: 'Tlhageletso',
    fieldPromptPlaceholder: 'Tshedimosetso tsa mo botshaba fa webhook ena e tlhaba (kwa kgatlhego)',
    nameRequired: 'Leina la Bosekwa',
    create: 'Bopa',
    creating: 'Go bona...',
    created: 'Go dirile',
    copy: 'Kopisa',
    deliverOptions: {
      log: 'Tlog',
      email: 'Imeile',
      github_comment: 'Komentario ya GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Ditshubanyetso (${count})`,
    enabled: (name: string) => `E kgontshitswe: "${name}"`,
    disabled: (name: string) => `E golotswe: "${name}"`,
    deleteFailed: (name: string) => `Go palelwe go tlosa "${name}"`,
    toggleFailed: (name: string) => `Go palelwe go ntshafatsa "${name}"`,
    restartFailed: (detail: string) => `Go palelwe go simolola gape gateway${detail}`,
    createFailed: (detail: string) => `Go palelwe go tlhama: ${detail}`
  },
  updates: {
    stages: {
      restart: 'Go simolola OpenAmer…',
      done: 'Tlhabologo o feditse',
      manual: 'Tlhabologo fa kwa mo taelo',
      guiSkew: 'Tlhabologo kgomo ya desktop',
      error: 'Tlhabologo o tshirelwe',
      idle: 'Go ipaakanyetsa…',
      prepare: 'Go ipaakanyetsa…',
      fetch: 'Go downloada…',
      pull: 'Go setse go le gonnye…',
      pydeps: 'Go fetsa…',
      update: 'E ntšhafatsa OpenAmer…',
      rebuild: 'E aga sesebelisoa sa komporo gape…'
    },
    checking: 'Go batla dithabologo…',
    checkFailedTitle: 'Empolokazwe go tlhabologo',
    tryAgain: 'Kopa gape',
    notAvailableTitle: 'Tlhabologo ga e na le',
    unsupportedMessage: 'Phetso ena ya OpenAmer e ke tla ka e iketse ka ntle fa kwa mogapongwe.',
    connectionRetry: 'Keletso khonekhwinyo e o kgonne o kopa gape.',
    latestBody: 'O sebetsa ka phetso e e sa reng.',
    latestBodyBackend: 'Boitsoaro bo dira phetso e e sa reng.',
    allSetTitle: 'O setile',
    availableTitle: 'Tlhabologo ntle e nna le',
    availableBody: 'Phetso ntle ya OpenAmer e ipaetse go e fa.',
    availableTitleBackend: 'Tlhabologo ya boitsoaro e nna le',
    availableBodyBackend: 'Phetso ntle ya boitsoaro ya OpenAmer e kgatlhang go e fa.',
    availableBodyNoChangelog:
      'Phetso ntle e ipaetse. Ditlhaotlelo tsa phetso ga di na teng fa mofuta ongwe wa instalasi.',
    updateNow: 'Tlhabologo jaanong',
    maybeLater: 'Ka moro tlhaphe',
    manualTitle: 'Tlhabologo fa kwa mo taelo',
    manualBody:
      'O installment OpenAmer mo line ya command, ka jalo dithabologo di dira koo. Tsaya mo kwalong ya mo taelo:',
    manualPickedUp: 'OpenAmer o tla tsaya phetso ntle fa o tlola o e dirisa.',
    guiSkewTitle: 'Tlhabologo kgomo ya desktop',
    guiSkewBody:
      'Boitsoaro bo tlhabologilwe, mme package ya kgomo ya desktop e sa fetogetswe. Tlhabologa kapa boinstalla kgomo ya desktop ya OpenAmer (ya AppImage / .deb / .rpm) go e imanye.',
    copy: 'Kopanya',
    copied: 'Go kopantswe',
    done: 'Go feditse',
    applyingBody:
      'MoTlhabologo ya OpenAmer o tla tsaya karabo ya gagwe mme o tla simolola OpenAmer ya go itsa fa a fetsa. Tsweetswee o sa simole OpenAmer fa o ntse o tlhabologa.',
    applyingBodyBackend:
      'Boitsoaro ya kwa hole bo tsena tlhabologo mme bo tla simolola. OpenAmer o tla khonekana go botshelago fa bo tlaba.',
    applyingClose: 'Fenseter ena e tla tswalwa fa tlhabologo e ntse e dira, mme OpenAmer o tla simolola ka noka.',
    errorTitle: 'Tlhabologo e sa fetha',
    errorBody: 'Ga go na le mathata — sengwe ga se la tlogwa. O ka kopa gape jaanong.',
    notNow: 'Tsa jalo kwa nako',
    applyStatus: {
      preparing: 'Go tlhabologa boitsoaro…',
      pulling: 'Boitsoaro bo tlhabologa…',
      restarting: 'Boitsoaro bo simolola go dira tlhabologo…',
      notAvailable: 'Tlhabologo ga e na le mo boitsoaro eno.',
      failed: 'Tlhabologo ya boitsoaro e fofuletsa.',
      noReturn:
        'Karolo ya ka fa morago ga moo ga e a boela mo inthaneteng. Ntšhafatso e ka tswa e sa wediwa — tlhola moamogedi wa karolo ya ka fa morago ga moo.'
    },
    moreChanges: count => `+ diphetogo tse dingwe di le ${count} di akareditswe${count === 1 ? '' : 's'}.`,
    appErrors: {
      updateLocked:
        'Ntšhafatso e khutliseditswe morago: fensetere e nngwe ya OpenAmer kgotsa theminale e e dirisang openamer e sa ntse e dirisa kopo eno. E tswale mme o leke gape.',
      updateFailed:
        'Ntšhafatso ga e a wediwa. O se ka wa tshwenyega — ga go sepe se se latlhegileng. O ka leka gape jaanong.'
    }
  },
  modelPicker: {
    loadFailed: 'Ema kgone go dira',
    noAuthenticatedProviders: 'A go na le mofana o o kgatlhagetsweng.',
    pro: 'Kgang',
    proNeedsSubscription: 'Dira tsa Kgang di tshwanetse tebelo e e rutileng ya OpenAmer.',
    free: 'Mahala',
    freeTier: 'Tiriso ya mahala',
    priceTitle: 'Thetho ya dithoken tse dinngweng/motlakase ka milione',
    wasPrice: 'ne',
    title: 'Fetola model',
    current: 'jaanong:',
    unknown: '(ga e itsiwe)',
    search: 'Tlhotlha bafani le model...',
    noModels: 'Ga go na model e e bonweng.',
    addProvider: 'Tsenya mofani'
  },
  modelVisibility: {
    title: 'Dira',
    search: 'Tshoma dira',
    noAuthenticatedProviders: 'A go na le mofana o o kgatlhagetsweng.',
    addProvider: 'Tlatlhela mofana…'
  },
  shell: {
    windowControls: 'Taolo ya dikgwindowo',
    paneControls: 'Taolo ya dipaneng',
    appControls: 'Taolo ya dikopo',
    modelMenu: {
      search: 'Tshoma dira',
      noModels: 'Ga a go bone dira',
      editModels: 'Fetisa Dira…',
      refreshModels: 'Haisetsa dira',
      fast: 'Bonako'
    },
    modelOptions: {
      noOptions: 'A go na le dikgetho tsa moo diri a',
      options: 'Dikgetho',
      thinking: 'Akanya',
      fast: 'Bonako',
      effort: 'Boiteko',
      minimal: 'Thotlho',
      low: 'Tlhoko',
      medium: 'Kwa magarelle',
      high: 'Kwa godimo',
      xhigh: 'Kwa godimo thata',
      max: 'Tlhokomologo',
      ultra: 'Kwa godimo ka morago',
      updateFailed: 'Go haetsa kgetho ya moo diri a go kgatlhatsa',
      fastFailed: 'Go haetsa ntlha ya motsamaisa e e bonako e fa go kgone'
    },
    gatewayMenu: {
      gateway: 'Kgwedi',
      connected: 'Go kgatlhagetswe',
      connecting: 'Go kgatlhaga',
      offline: 'Kwa morago',
      inferenceReady: 'Tlhasego e e lokileng',
      inferenceNotReady: 'Tlhasego e e sa lokileng',
      checkingInference: 'Go lekolwa inference',
      disconnected: 'Go kgaotswe',
      openSystem: 'Bula panela ya sistimi',
      connection: label => `Kgolagano: ${label}`,
      recentActivity: 'Ditiro tsa bosheng',
      viewAllLogs: 'Bona dikwalo tsotlhe →',
      messagingPlatforms: 'Dipolatformu tsa melaetsa'
    },
    approvalMode: {
      title: 'Mokgwa wa tumelelo',
      ariaLabel: mode => `Mokgwa wa tumelelo: ${mode}`,
      manual: 'Ka seatla',
      manualDescription: 'Botsa pele ga ditiro tse di tlhokang tumelelo',
      smart: 'Bohlale',
      smartDescription: 'Sekaseka ditiro ka boikemelo mme o botse fa go tlhokega',
      off: 'Tima',
      offDescription: 'Tsamaisa ntle le dikgakololo tsa tumelelo'
    },
    statusbar: {
      unknown: 'sa itsiweng',
      restart: 'simolola gape',
      update: 'ntšhwafatsa',
      updateInProgress: 'Go ntšhwafatsa go tsweletse',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} kwa morago ga ${branch}`,
      desktopVersion: version => `OpenAmer Deseketopo v${version}`,
      backendVersion: version => `Kwa morago v${version}`,
      clientLabel: version => `moreki v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kwa kgakala: ${host}`,
      connectionCloud: host => `Leru: ${host}`,
      connectionCloudTooltip: host => `E golagantswe le OpenAmer Cloud kwa ${host} · tobetsa go laola`,
      connectionSshTooltip: host => `O golagane ka SSH le ${host} · tobetsa go laola`,
      connectionRemoteTooltip: host => `O golagane le bokamorao jwa kgakala ${host} · tobetsa go laola`,
      backendLabel: version => `bokamorao mofuta ${version}`,
      commit: sha => `khomiti ${sha}`,
      branch: branch => `lekala ${branch}`,
      closeCommandCenter: 'Tswala Setsi sa Ditaelo',
      openCommandCenter: 'Bula Setsi sa Ditaelo',
      showTerminal: 'Bontsha theminale',
      hideTerminal: 'Fitlha theminale',
      gateway: 'Kgoro ya neteweke',
      gatewayReady: 'e siametse',
      gatewayNeedsSetup: 'e tlhoka go baakanngwa',
      gatewayChecking: 'go tlhatlhoba',
      gatewayConnecting: 'go golagana',
      gatewayOffline: 'e sa golagana',
      gatewayRestarting: 'go simolola gape…',
      gatewayTitle: 'Maemo a kgoro ya go akanya ya OpenAmer',
      agents: 'Baemedi',
      closeAgents: 'Tswala baemedi',
      openAgents: 'Bula baemedi',
      subagents: count => `${count} moemedi mongwe${count === 1 ? '' : 's'}`,
      failed: count => `${count} go paletse`,
      running: count => `${count} e a tsamaya`,
      cron: 'Lenaneo la nako',
      openCron: 'Bula ditiro tsa cron',
      webhooks: 'Diwebhook',
      openWebhooks: 'Bula diwebhook',
      starmap: 'Kerafo ya Memori',
      openStarmap: 'Bula kerafo ya memori',
      turnRunning: 'E a dira',
      currentTurnElapsed: 'Nako e fetileng ya turn ya jaanong',
      contextUsage: 'Tiriso ya konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Puisano',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Melawana',
          skills: 'Dikgoni',
          subagent_definitions: 'Ditlhaloso tsa baemedi ba dipotlana',
          system_prompt: 'Kaelo ya tsamaiso',
          tool_definitions: 'Ditlhaloso tsa didirisiwa'
        },
        empty: 'Ga go na datha ya konteksete go fitlha jaanong',
        loading: 'Go laisa kgaoganyo…',
        percentFull: percent => `${percent}% E tletse`,
        title: 'Tiriso ya konteksete',
        tokenSummary: (used, max) => `${used} / ${max} Ditokene`
      },
      openContextUsage: 'Bula kgaoganyo ya tiriso ya konteksete',
      session: 'Seshene',
      runtimeSessionElapsed: 'Seshene ya nako ya tsamaiso e fetile',
      yoloOn:
        'YOLO e kgotso — go tlhagoga kopo tse di neng di tshireiditsa ka ntlha. Tsweetswee go e foša. Shift+tlhagoga go e fetola kwa lefatsheng lotlhe.',
      yoloOff:
        'YOLO e foša — tsweetswee go tlhagoga kopo tse di neng di tshireiditsa ka ntlha. Shift+tlhagoga go e fetola kwa lefatsheng lotlhe.',
      modelNone: 'tšhula',
      noModel: 'modyula e se kgone',
      switchModel: 'Fetisa modyula',
      openModelPicker: 'Bula khetho ya modyula',
      modelPinned: 'e kgabeditswe ke wena; dipuo tse dintšhha di dirisa ena go na le ya Seterase ka tlhokomelo',
      modelTitle: (provider, model) => `Modyula · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  skills: {
    tabSkills: 'Bokgowe',
    tabToolsets: 'Tšhireletso',
    tabHub: 'Futa Hub',
    all: 'Tsotlhe',
    searchSkills: 'Tsenotlela bokgowe...',
    searchToolsets: 'Tsenotlela tšhireletso...',
    refresh: 'Bohlafatsa bokgowe',
    refreshing: 'Go bohlafatsa bokgowe',
    loading: 'Go laela bokgoni...',
    noSkillsTitle: 'Ga go na le bokgowe',
    noSkillsDesc: 'Lebela go batla ka tsela e e pharologadiwang kapa karofo e nngwe.',
    noToolsetsTitle: 'Ga go na le setsa tšhireletso',
    noToolsetsDesc: 'Lebela go batla ka batlha e e pharologadiwang.',
    noDescription: 'Ga go na le tlhagiso.',
    configured: 'Tlhameilwe',
    needsKeys: 'E tlhoka dinotlhe',
    visionModelHint:
      'Ponaledo e dirisa tlhameileng ya modomo yo thusa — modomo e kgonang go na le dikgatlho o tsopiwa fa koo, eseng mo mothoferong yo mongwe wa.',
    visionModelLink: 'Tsaya modomo wa ponaledo mo Tlharetsong → Modomo',
    skillsLoadFailed: 'Bokgowe bo fa go laela',
    toolsetsRefreshFailed: 'Setsa tšhireletso di fa go laela go bohlafatswa',
    skillEnabled: 'Bokgowe bo kgabagetswe',
    skillDisabled: 'Bokgowe bo tsumilwe',
    toolsetEnabled: 'Setsa tšhireletso e kgabagetswe',
    toolsetDisabled: 'Setsa tšhireletso e tsumilwe',
    sortMostUsed: 'Di dirisitseng go le kwa godimo',
    sortMostUsedDesc: '↓ Di dirisitseng go le kwa godimo',
    sortLeastUsedAsc: '↑ Di dirisitseng go tlhoka',
    enableAll: 'Kgabagetsa tsotlhe',
    disableAll: 'Tsuma tsotlhe',
    disableUnused: 'Tsuma tse e sa diriswang',
    bulkNoChange: 'Ga go na le tse di ntlha go di kgatlhang.',
    provenance: {
      agent: 'A thunnilwe',
      bundled: 'Mo motshegare',
      hub: 'Bogare'
    },
    changesApplyNewSessions: 'Diphetoho di diragetsa mo ma kgatlheng tse ntshwa.',
    skillUpdated: 'Bokgowe bo botlhwa',
    edit: 'Fetisa',
    archive: 'Kotlang',
    hub: {
      loadFailed: 'Go loda setheo sa dikgono go paletse',
      previewFailed: 'Tebopele ya kgono e paletse',
      scanFailed: 'Tlhatlhobo ya tshireletso e paletse',
      searchFailed: 'Patlo ya setheo sa dikgono e paletse',
      searchPlaceholder: 'Batla mo hub ya dibokgoni',
      search: 'Batla',
      searching: 'Go batliwa...',
      connectingHubs: 'Go golagana le dihub tsa dibokgoni...',
      connectedHubs: 'Dihub tse di golagantsweng:',
      featured: 'Dibokgoni tse di totilweng',
      landingHint:
        'Batla mo hub go leba dibokgoni tse di ka tsenyagang go tswa mo index ya semmuso, GitHub, le mehlodi ya setšhaba.',
      noResults: 'Ga go na dibokgoni tse di tshwanang tse di fitlhetsweng mo hub.',
      installed: 'E tsenyilwe',
      install: 'Tsenya',
      installing: 'Go tsenyiwa...',
      uninstall: 'Ntsha',
      uninstalling: 'Go ntshiwa...',
      updateAll: 'Ntšhafatsa tse di tsenyilweng',
      updating: 'Go ntšhafatsa...',
      preview: 'Tebopele',
      scan: 'Tlhotlhomisa',
      scanning: 'Go tlhotlhomisiwa...',
      close: 'Tswala',
      files: 'Difaele',
      noReadme: 'Bokgoni jono ga bo na tebopele ya SKILL.md.',
      trust: {
        builtin: 'ya motheo',
        trusted: 'e e tshepiwang',
        community: 'ya setšhaba'
      },
      verdictSafe: 'Sireletsegile',
      verdictCaution: 'Kelotlhoko',
      verdictDangerous: 'Kotsi',
      policyAllow: 'Go tsenya go letleletswe',
      policyAsk: 'Sekaseka pele o tsenya',
      policyBlock: 'Go tsenya go thibetswe ke pholisi',
      noFindings: 'Ga go na diphitlhelelo tsa tshireletso.',
      updateStarted: 'Go ntšhafatsa dibokgoni tse di tsenyilweng...',
      actionFailed: 'Tiro ya bokgoni e paletse',
      actionLog: 'Loki ya ditiro',
      resultCount: (count, ms) => `${count} dipholo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Go fetile mo nakong: ${sources}`,
      findings: count => `${count} diphitlhelelo${count === 1 ? '' : 's'}`,
      installStarted: name => `Go tsenya ${name}...`,
      uninstallStarted: name => `Go tloša ${name}...`
    },
    skillArchivedTitle: 'Bokgoni bo bolokilwe',
    skillArchivedMessage: 'Bo ka busediwa ka openamer curator restore.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Ditlhopha tsa didiriswa tse ${enabled}/${total} di dumeletswe`,
    configureToolset: label => `Seta ${label}`,
    toggleToolset: label => `Fetola setšhaba sa ${label}`,
    appliesToNewSessions: name => `${name} e ama ditiragatso tse disha.`,
    failedToUpdate: name => `E paletšwe go ntsha ${name}`,
    sortAlpha: 'A go fitlha Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} e ntšhafaditswe mo ditiragatsong tse disha.`,
    usageCount: count => `e e dirisiwe ${count}×`,
    emptyNoneFound: noun => `Ga go na ${noun} e e hwetšwego`,
    emptyNothingMatches: query => `Ga go na se se kopang le “${query}”.`,
    emptyNoneAvailable: noun => `Ga go na ${noun} e e le gona fa tlase.`,
    tabPlugins: 'Dikgontsi',
    searchPlugins: 'Fetola dikgontsi...',
    pluginsCount: n => `${n} dipolokini`,
    pluginsEmptyTitle: 'Ga go na dikgontsi',
    pluginsEmptyDesc:
      'Seta se mo godimo go tswa mo setšhabeng sa Git — dikgontsi tsa mošomi di le mo go se kgone go dirisiwa go fihla go kgonwa.',
    pluginsNoMatch: 'Ga go na kgontsi e e kopang le fetiso',
    pluginsLoadFailed: 'Ga e kgone go loada dikgontsi',
    pluginsInstall: 'Tsenya',
    pluginsInstallOk: name => `Kgontsi "${name}" e e tsentšhitšwego`,
    pluginsInstallFailed: 'Seta paletšwe',
    pluginsInstallPlaceholder: 'mong/repo kgotsa https://github.com/mong/repo',
    pluginsRescan: 'Bua gape',
    pluginsRescanFailed: 'Bua gape paletšwe',
    pluginsStatusDisabled: 'e sekgobologetswe',
    pluginsStatusEnabled: 'e kgonwang',
    pluginsSearchFailed: 'Fetiso ya GitHub paletšwe',
    pluginsDiscoverAction: query => `Fetola GitHub bakeng sa "${query}"`,
    pluginsDiscoverResults: (n, query) => `Dipositori tse ${n} tse di tshwailweng ka openamer-plugin tsa "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ga go na sengwe mo GitHub bakeng sa "${query}" — fetiso e e fetola feela setšhabeng se se nang le sehlooho sa openamer-plugin, mme fetiso ya GitHub e se e lekgobologetswe e e se e lekgobologetswe. Seta se se nepahetseng sa owner/repo mo godimo.`,
    pluginsStatusInactive: 'e se se dirisiwe',
    pluginsToggleFailed: 'Ga e kgone go fetola maemo a kgontsi'
  },
  profiles: {
    close: 'Tetsa dinotso',
    nameHint: 'Ditlha tse di tlhase, ditšhifwa, dithupang, le dithunyana. E tlhoma ka tlhaka kgotla tšhifwa.',
    title: 'Dinotso',
    search: 'Batla dinotso...',
    loading: 'Go dira dinotso...',
    newProfile: 'Notso ya ntlha',
    allProfiles: 'Dinotso tsotlhe',
    showAllProfiles: 'Bontsha dinotso tsotlhe',
    manageProfiles: 'Laola dinotso...',
    color: 'Mebala...',
    autoColor: 'Mo-opolelo',
    noProfiles: 'Ga o na le dinotso.',
    selectPrompt: 'Tsela notso go bona dithotago tsa yone.',
    refresh: 'H freshness dinotso',
    refreshing: 'Go refresh dinotso',
    default: 'tlhose',
    defaultBadge: 'Tlhose',
    rename: 'Bopa leina',
    soulSaved: 'SOUL.md ne a bolokwe',
    failedLoad: 'Go phuthametsa mokwathegi go le kgore',
    failedDelete: 'Go phuthametsa mokwathegi go le kgore',
    failedCopy: 'Go kopana kamefono ya setup go le kgore',
    failedLoadSoul: 'Go phuthametsa SOUL.md go le kgore',
    failedSaveSoul: 'Go boloka SOUL.md go le kgore',
    failedCreate: 'Go dira mokwathegi go le kgore',
    failedRename: 'Go botlha mokwathegi go le kgore',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Fetolela go ${name}`,
    actionsFor: name => `Ditiro tsa ${name}`,
    colorFor: name => `Mmala wa ${name}`,
    setColor: color => `Beala mmala ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'tikologo',
    renameMenu: 'Fetola leina…',
    editSoul: 'Lokisa SOUL.md…',
    copySetup: 'Kopia thulaganyo',
    copying: 'Go kopia...',
    modelLabel: 'Mmotlele',
    skillsLabel: 'Bokgoni',
    notSet: 'Ga se beilwe',
    soulDesc: 'Tshumo ya sistimi le ditaelo tsa persona tse di beilweng mo porofailong e.',
    soulOptional: 'go letleletse',
    soulPlaceholder: mode => `Tshumo ya sistimi / persona ya porofailo e.
Tlologa e le e e tlhola go boloka ya ${mode} ya motheo.`,
    soulPlaceholderCloned: 'e kopitswe',
    soulPlaceholderEmpty: 'e tlhola',
    unsavedChanges: 'Diphetolo tse di sa bolokiwang',
    loadingSoul: 'Go loda SOUL.md...',
    emptySoul: 'SOUL.md e tlhola — simolola go kwala persona...',
    saving: 'Go boloka...',
    saveSoul: 'Boloka SOUL.md',
    deleteTitle: 'Tlosa porofailo?',
    deleteDescPrefix: 'Se se tla tlosa ',
    deleteDescMid: ' mme se tlhose ',
    deleteDescSuffix: ' folder. Se ga sena go utlwala gape.',
    deleting: 'Go tlosa...',
    createDesc:
      'Diprofailo ke ditiro tsa OpenAmer tse di ikemetseng: thulaganyo, bokgoni, le SOUL.md tse di farologaneng.',
    nameLabel: 'Leina',
    cloneFrom: 'Kopia go tswa go',
    cloneFromNone: 'Ga go na (tlhola)',
    cloneFromDesc: 'E kopia thulaganyo, bokgoni, le SOUL.md go tswa mo porofailong ya motheo e e tlhophiweng.',
    cloneFromDefault: 'Kopia go tswa go ya motheo',
    cloneFromDefaultDesc: 'Kopia thulaganyo, bokgoni, le SOUL.md go tswa mo porofailong ya gago ya motheo.',
    invalidName: hint => `Leina le le sa siamang. ${hint}`,
    nameRequired: 'Leina le tlhokega.',
    creating: 'Go tlhama...',
    createAction: 'Tlhama porofailo',
    renameTitle: 'Fetola leina la porofailo',
    renameDescPrefix: 'Go fetola leina go ntshafatsa folder ya porofailo le ditsheka tsa wrapper mo ',
    renameDescSuffix: '.',
    newNameLabel: 'Leina le letswa',
    renaming: 'Go fetola leina...',
    created: 'Porofailo e tlhamilwe',
    renamed: 'Profaele e filwe leina lesha',
    deleted: 'Profaele e phimotswe',
    setupCopied: 'Taelo ya peakanyo e kopilwe'
  },
  cron: {
    close: 'Tetsa cron',
    title: 'Ditiro tse di rulaganngwa',
    search: 'Batla ditiro tsa cron...',
    loading: 'Go phuthametsa ditiro tsa cron...',
    states: {
      enabled: 'E kgonyetswe',
      scheduled: 'E rulaganngwa',
      running: 'E ntse',
      paused: 'E eme',
      disabled: 'E kgotsobetse',
      error: 'Phoso',
      completed: 'E feditse'
    },
    deliveryLabels: {
      local: 'Desktôp ena',
      email: 'Lemail',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Mo botselo',
      weekdays: 'Matsogo a beke',
      weekly: 'Bekeng',
      monthly: 'Kgwelo',
      hourly: 'Nako ya ura',
      'every-15-minutes': 'Go engwe ya 15',
      custom: 'Kwa ik-customize'
    },
    scheduleHints: {
      daily: 'Mo motshegare ka 9:00 AM',
      weekdays: 'Mootshegare go fitso ka Labone ka 9:00 AM',
      weekly: 'Mo Monday ka 9:00 AM',
      monthly: 'Mo motshegare wa ntlha wa kgwelo ka 9:00 AM',
      hourly: 'Kwa morago wa ura',
      'every-15-minutes': 'Go engwe ya 15',
      custom: 'Sintaksisi ya cron kwa puo ya tlhawa'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    days: {
      '0': 'Sontaga',
      '1': 'Mosupologo',
      '2': 'Labobedi',
      '3': 'Laboraro',
      '4': 'Labone',
      '5': 'Labotlhano',
      '6': 'Matlhatso',
      '7': 'Sontaga'
    },
    dayFallback: value => `letsatsi ${value}`,
    everyDayAt: time => `Letsatsi le leng le le leng ka ${time}`,
    weekdaysAt: time => `Matsatsi a beke ka ${time}`,
    everyDayOfWeekAt: (day, time) => `Nako nngwe le nngwe ya ${day} ka ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kgwedi le kgwedi ka letsatsi la ${dayOfMonth} ka ${time}`,
    topOfHour: 'Mathomong a hora e nngwe le e nngwe',
    everyHourAt: minute => `Hora e nngwe le e nngwe ka :${minute}`,
    newCron: 'Cron e ntšha',
    emptyDescNew:
      'Rulaganya taelo gore e dirwe go ya ka cron expression. OpenAmer e tla e dira mme e romele diphetho lefelong le o le tlhophang.',
    emptyDescSearch: 'Leka go batlisisa ka potso e e anameng.',
    emptyTitleNew: 'Ga go na ditiro tse di rulagantsweng',
    emptyTitleSearch: 'Ga go na tse di nyalanang',
    last: 'Ya bofelo:',
    next: 'Setsela:',
    noRuns: 'Ga go na ditsela gompela',
    manage: 'Laola',
    showRuns: ' Bontsha ditsela',
    hideRuns: 'Fitlha ditsela',
    runHistory: 'Hisitori ya ditsela',
    actionsFor: title => `Ditiro tsa ${title}`,
    actionsTitle: 'Ditiro tsa cron job',
    resume: 'Tsweletsa cron',
    pause: 'Emisa cron',
    resumeTitle: 'Tsweletsa',
    pauseTitle: 'Khutsisa',
    triggerNow: 'Sutlha gone',
    edit: 'Lokisa cron',
    deleteTitle: 'Tlosa cron job?',
    deleteDescPrefix: 'Se se tla tlosa ',
    deleteDescSuffix: ' go ya go ile. E tla emisa go tsamaya gone jaanong.',
    deleting: 'Go tlosa...',
    resumed: 'Cron e tsweletshitswe',
    paused: 'Cron e emisitswe',
    triggered: 'Cron e sutlhilwe',
    deleted: 'Cron e tlotswe',
    created: 'Cron e dirilwe',
    updated: 'Cron e ntshwafaditswe',
    failedLoad: 'Go palelwe go load cron jobs',
    failedUpdate: 'Go palelwe go ntshwafaditsa cron job',
    failedTrigger: 'Go palelwe go sutlha cron job',
    failedDelete: 'Go palelwe go tlosa cron job',
    failedSave: 'Go palelwe go boloka cron job',
    editTitle: 'Lokisa cron job',
    createTitle: 'Cron job e ntsha',
    editDesc:
      'Ntshwafaditsa poloko, potso, kgotsa setlhogo sa go romela. Diphetolo di tla simolola go bereka mo letseleng le le latelang.',
    createDesc:
      'Beela potso gore e tsamaye ka boikaika. Dirisa syntax ya cron kgotsa mafoko a a tlwaelegileng jaaka "motsotso o le 15 o le o le mongwe".',
    nameLabel: 'Leina',
    namePlaceholder: 'Tlhaloso ya mo mosong',
    promptLabel: 'Taelo',
    promptPlaceholder: 'Akaretse ditsela tsa me tsa Slack tse ke sa di badang mme o nromele di 5 tse di botlhokwa...',
    frequencyLabel: 'Bophahlo',
    deliverLabel: 'Romela go',
    deliverNeedsHomeChannel: 'beela channel ya gae pele',
    modelLabel: 'Mmotlele',
    modelDefault: 'Bohlokwa (modelo ya lehlabula)',
    customScheduleLabel: 'Poloko e e kgethegileng',
    customPlaceholder: '0 9 * * * kgotsa malatsi a tiro ka 9am',
    customHint: 'Cron expression, kgotsa mafoko jaaka "hora nngwe le nngwe" kgotsa "malatsi a tiro ka 9am".',
    optional: 'E e tlholegang',
    promptRequired: 'Potso e tlhokega.',
    promptScheduleRequired: 'Potso le poloko di tlhokega.',
    scheduleRequired: 'Poloko e tlhokega.',
    scriptOnlyEditHint: 'Job ya script fela (ga go na AI prompt). Job id:',
    saveChanges: 'Boloka diphetolo',
    createAction: 'Dira cron',
    tabs: {
      jobs: 'Ditiro',
      blueprints: 'Dipulaganyo'
    },
    blueprints: {
      tab: 'Dipulaganyo',
      startFrom: 'Simolola go',
      custom: 'Boikgethelo',
      subtitle: 'Automations tse di dirilweng',
      dialogDesc: 'Tlatsa dintlha mme o e beele poloko.',
      scheduleIt: 'E beele poloko',
      scheduling: 'Go beela poloko...',
      scheduled: 'Blueprint e beilwe poloko',
      loading: 'Go load blueprints...',
      failedLoad: 'Go palelwe go load blueprints',
      emptyTitle: 'Ga go na blueprints tse di utlwang',
      emptyDesc: 'Ga go na dipulaganyo tsa boitlamo tse di gona mo backend eno.'
    },
    runOk: 'Go siame',
    runFailed: 'Go paletse'
  },
  rightSidebar: {
    emptyTitle: 'Se ntle',
    emptyBody: 'Mo karo o ne a le fa letho.',
    treeErrorTitle: 'Tshubwe ya thu',
    treeErrorBody: 'Fa thu e tshubwe ya go bontsha mo karo o.',
    tryAgain: 'Leka gape',
    loadingTree: 'Go laela thu ya fa',
    loadingFiles: 'Go laela dithwana',
    terminalHide: 'Bitha terminal',
    terminalsAria: 'Diteminal',
    terminalNew: 'Terminal nngwe',
    terminalCloseOthers: 'Tswala tse dingwe',
    terminalCloseAll: 'Tswala tsotlhe',
    addToChat: 'Ntlhagang mo chat',
    aria: 'Karabo e ka ga morago',
    panelsAria: 'Dipeanel tsa karabo e ka ga morago',
    files: 'Sisteme ya ditlha',
    terminal: 'Teminale',
    noFolderSelected: 'Ga go na foldara e e tlhophilweng',
    changeCwdTitle: 'Fetola foldara ya tiro',
    remotePickerTitle: 'Tlhopha foldara e e kgakala',
    remotePickerDescription: 'Sekaseka difoldara mo karolong e e kwa morago e e golagantsweng.',
    remotePickerSelect: 'Tlhopha foldara',
    folderTip: cwd => `${cwd} — tobetsa go fetola foldara`,
    openFolder: 'Bula foldara',
    refreshTree: 'Ntlhafatsa setlhare',
    collapseAll: 'Phutha difoldara tsotlhe',
    previewUnavailable: 'Tebopele ga e yo',
    couldNotPreview: path => `Go paletswe go bontsha tebopele ya ${path}`,
    noProjectTitle: 'Ga go na porojeke',
    noProjectBody: 'Bula porojeke go leba difaele tsa yone le go sekaseka diphetogo.',
    noProjectOpen: 'Ga go na porojeke e e bulegileng',
    noDiffs: 'Ga go na diphapang',
    unreadableTitle: 'Ga e balwe',
    unreadableBody: error => `Ga re a ka ra bala foldara eno (${error}).`
  },
  preview: {
    tab: 'Tontonelo',
    closeOthers: 'Tswala tse dingwe',
    closeToRight: 'Tswala tse di ka go ya',
    closeAll: 'Tswala tsotlhe',
    closePane: 'Tswala pane ya tontonelo',
    loading: 'Go laela tontonelo',
    unavailable: 'Tontonelo ga e yo',
    opening: 'Go tswetsa...',
    hide: 'Bitha',
    openPreview: 'Tswetsa tontonelo',
    openInBrowser: 'Tswetsa mo browser',
    linkHint: '⌘/Ctrl-click go tswetsa pane ya tontonelo',
    sourceLineTitle: 'Tsaya go kgetha · shift-click go extendisa · kgwebisa go composer',
    source: 'TLHAKODI',
    renderedPreview: 'TONTONELO',
    diff: 'TLHAFISO',
    unknownSize: 'Kobo e itseng',
    binaryTitle: 'Fa e le fa jaana',
    largeTitle: 'Fa e le fa kgale',
    previewAnyway: 'Tontonela le sa tsheye',
    truncated: 'Go bontsha 512 KB ya ntlha.',
    noInlineTitle: 'Ga go na le tontonelo mo line',
    edit: 'Edita',
    editing: 'Go editileng',
    unsavedChanges: 'Diphitho tse sa bolokgwa',
    diskChangedTitle: 'Fa e fetogile mo disk',
    diskChangedBody: 'Fa e fetogile fa o e tswetsa. A o mpheta ka ya hao, kgotsa o latlhelaedipa mme o kgatlhela?',
    web: {
      showConsole: 'Bontsha khonsole ya ponelopele',
      hideDevTools: 'Fitlha DevTools ya ponelopele',
      openDevTools: 'Bula DevTools ya ponelopele',
      unknownError: 'phoso e sa itsiweng',
      restartedTitle: 'Seva ya ponelopele e simolotswe sesha',
      reloadingNow: 'Go laisa ponelopele gape jaanong.',
      restartFailedTitle: 'Go simolola sesha ponelopele go paletswe',
      restartFailedMessage: 'OpenAmer ga e a kgona go simolola seva sesha.',
      stillWorking:
        'OpenAmer e santse e dira, mme ga go ise go fitlhele maduo a go simolola sesha. Taelo ya seva e kanna ya bo e diragatsa kwa pele.',
      workspaceReloading: 'Lefelo la tiro le fetogile, go laiswa ponelopele gape',
      moduleMimeDescription:
        'Dikwalwa tsa module di neelwa ka mofuta o phoso wa MIME. Gantsi seno se raya gore seva ya difaele e e sa fetogeng e neela app ya Vite/React go e na le seva ya go tlhabolola ya porojeke.',
      unreachableDescription: 'Leqephe la ponelopele ga le a kgonwa go fitlhelelwa.',
      fallbackTitle: 'Ponelopele',
      appFailedToBoot: 'Tlhola app e paletšwe go thoma',
      serverNotFound: 'Sešweletšwe se se sa bonwa',
      failedToLoad: 'Tlhola e paletšwe go laola',
      tryAgain: 'Leka gape',
      restarting: 'OpenAmer e e le go thoma gape...',
      askRestart: 'Kopa OpenAmer go thoma gape sešweletšwe',
      lookingRestart: taskId => `OpenAmer e batla sešweletšwe sa tlhola go thoma gape (${taskId})`,
      restartingTitle: 'Go thoma gape sešweletšwe sa tlhola',
      restartingMessage: 'OpenAmer e e dirisa mo lefelo. Bontšha console ya tlhola go bona kgato.',
      startRestartFailed: message => `Ga e kgone go thoma sešweletšwe: ${message}`,
      restartFailed: 'Thomogo ya sešweletšwe e paletšwe',
      hideConsole: 'Phela console ya tlhola',
      finishedRestarting: message =>
        `OpenAmer e e feletseng go thoma gape sešweletšwe sa tlhola${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Thomogo ya sešweletšwe e paletšwe: ${message}`,
      fileChanged: url => `Faele e fetogile, e latlhelelwa tlhola: ${url}`,
      filesChanged: (count, url) => `Diphetogo tsa difaele tse ${count}, go laisa lesha ponelopele: ${url}`,
      watchFailed: message => `Ga e kgone go bona faele ya tlhola: ${message}`,
      loadFailedConsole: (code, message) => `Laola paletšwe${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Bula ${url}`
    },
    closeTab: label => `Tswala ${label}`,
    binaryBody: label => `Go leba ${label} pele go ka bontsha mokwalo o o sa balweng.`,
    largeBody: (label, size) => `${label} ke ${size}. OpenAmer e tla bontsha fela 512 KB ya ntlha.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} e ka ntse e kgomaretswa jaaka kontekse.`,
    saveFailed: message => `Ga go a ka ga bolokwa: ${message}`,
    overwrite: 'Go kwala godimo',
    discardReload: 'Tlosa & latlhelela',
    console: {
      deselect: 'Tlosa tlhagiso',
      select: 'Kgetha tlhagiso',
      copyFailed: 'Ga e kgone go kopiša kgolo ya console',
      copyEntry: 'Kopiša tlhagiso e e leng',
      sendEntry: 'Romela tlhagiso e e leng go kgale',
      messages: count => `${count} melaetsa ya khonsole`,
      resize: 'Fetola bokgoni jwa console ya tlhola',
      title: 'Console ya tlhola',
      selected: count => `${count} e tlhophilwe`,
      sendToChat: 'Romela go kgale',
      copySelected: 'Kopiša se se kgethilwego go clipboard',
      copyAll: 'Kopiša tsotlhe go clipboard',
      copy: 'Kopitsa',
      clear: 'Sima',
      empty: 'Ga go na melaetsa ya console gape.',
      promptHeader: 'Console ya tlhola:',
      sentTitle: 'E romelwago go kgale',
      sentMessage: count => `${count} dikwadiso tsa log${count === 1 ? 'y' : 'ies'} di okeditswe mo mokwading`
    }
  },
  fileMenu: {
    revealFileManager: 'Kgethwa lefateng',
    revealInSidebar: 'Kgethwa le mafile',
    copyPath: 'Kopa le lepatha',
    copyRelativePath: 'Kopa le lepatha ra rona',
    rename: 'Tshwanetso',
    delete: 'Tlhokomela',
    renameTitle: 'Tshwanetso',
    renameLabel: 'Lefateng tsa molato',
    deleteBody: 'E le tshwanetso le tshwantsi - ke tshwanetso efe.',
    pathCopied: 'Le lepatha e kopedile',
    revealFinder: 'Bontsha mo Finder',
    revealExplorer: 'Bonisa mo File Explorer',
    deleteTitle: name => `Susa ${name}?`
  },
  boot: {
    ready: 'OpenAmer Le kgotla e le tsamaiso.',
    steps: {
      connectingGateway: 'Tshwanetso le kgotla tsa ho tshwanetso.',
      loadingSettings: 'Lemolotsi le setshwantsho e OpenAmer.',
      loadingSessions: 'Lemolotsi le tsheletsong tse di lefatshe.',
      startingDesktopConnection: 'Kgang le tshwanetso le kgotla.',
      startingOpenAmerDesktop: 'Kgang OpenAmer Le kgotla…'
    },
    errors: {
      backgroundExited: 'OpenAmer tshepedi e le tshwene e le tsamaiso.',
      backgroundExitedDuringStartup: 'OpenAmer tshepedi e le tshwene e le tsamaiso efe e le kgang.',
      backendStopped: 'Le tshwenyego e le tsamaiso.',
      desktopBootFailed: 'Le kgotla e le tsamaiso le kgang.',
      gatewayConnectionLost: 'Ga re thusang le gateway',
      gatewaySignInRequired: 'Gwaya ye le gateway e diretsweng',
      ipcBridgeUnavailable: 'Dithubaruba tsa go thusa ye le desktop e le diretsweng'
    },
    failure: {
      title: 'OpenAmer e le diretsweng',
      description:
        'Gwayagwaya ye le go thusa gateway ye ga e le kae. Ga re thusa go tshwara le chatlo le setswaro tsa hlogo.',
      remoteTitle: 'Gwaya ye le gateway ye le remote e diretsweng',
      remoteDescription:
        'Sesi ye le remote gateway ye e le diretsweng. Gwaya Setshedišo ye le go rekonesa. Ga re thusa go tshwara le chatlo le setswaro tsa hlogo.',
      retry: 'Re thusa',
      repairInstall: 'Go tshwara ye le installer',
      useLocalGateway: 'Go leka le gateway ye le local',
      gatewaySettings: 'Setseto sa gateway',
      back: 'Ka le',
      openLogs: 'Go tshwara le logs',
      repairHint:
        'Go tshwara go re-tshwara ye le installer ye e le mete a go tshwara mo letsatsi tse di tshwareletseng.',
      signOutAndSignIn: 'Go diretsa & go gwaya',
      remoteFailureHint: 'Go tshwara URL ye le gateway le gwaya setseto sa gateway, le go leka le gateway ye le local.',
      hideRecentLogs: 'Go tshwara le logs tse di lekgotla',
      showRecentLogs: 'Go thusa le logs tse di lekgotla',
      signedInTitle: 'Re diretsweng',
      signedInMessage: 'Go rekonesa le gateway ye le remote…',
      signInIncompleteTitle: 'Go tshwarelo go thusa',
      signInIncompleteMessage: 'Lefapha la go tshwarela le go tshwa go thusa',
      signInFailed: 'Go tshwarela go thusa',
      signInToRemoteGateway: 'Go tshwarela go gateway ye lefapha',
      identityProvider: 'Mmutlwa wa go tshwarela wa o',
      remoteSignInHint: signInLabel =>
        `E tloga mo sesene ya browser ya remote e e bolokilweng, e be e vula ${signInLabel}. Dirisa kgateway ya local go fetola go backend e e kopantsweng.`,
      signInWithProvider: provider => `Tsena ka ${provider}`
    },
    desktopBootFailedWithMessage: message => `Tiro ya Desktop e file: ${message}`
  },
  notifications: {
    region: 'Bakgatso',
    hide: 'Tshwela',
    show: 'Tshomphula',
    clearAll: 'Tlhola gore e le kgolo',
    dismiss: 'Go tshwala bakgatso',
    details: 'Ditlhogonolo',
    copyDetail: 'Go kopya mmino',
    copyDetailFailed: 'Ga ke tswile go kopya mmino ya bakgatso',
    backendOutOfDateTitle: 'Backend e le go thusa ga gagalelwa',
    backendOutOfDateMessage:
      'Backend ya OpenAmer wa o e le go thusa le go thusa go tshwarelo go thusa ga gagalelwa. Tlhola go thusa go thusa.',
    installMethodUnsupportedTitle: 'Go thusa go tshwarelo ga e le go thusa',
    updateOpenAmer: 'Tlhola OpenAmer',
    updateReadyTitle: 'Tlhola e le',
    seeWhatsNew: 'A go thusa gore e le kgolo',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT e ne ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs e legofa key ya API (401).',
      gatewayAuthFailed: 'Gotshe authetikasi ga gagwe e legofa - tshwala API_SERVER_KEY ya gago.',
      methodNotAllowed:
        'Backend ya desktop e legofa request e lefe (405 Method Not Allowed). Tshwaretsa go thusa OpenAmer Desktop.',
      microphonePermission: 'Phala ya gagare e legofa.',
      openaiRejectedApiKey: 'OpenAI e legofa key ya API.',
      openaiTtsNeedsKey: 'OpenAI TTS go thusa VOICE_TOOLS_OPENAI_KEY or OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI e kanetse API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Tshwanetse go direla setshaba go thusa modiri wa phala.',
      couldNotStartSession: 'Ga le go thusa session ya phala.',
      microphoneAccessDenied: 'Phala e legofa ga gagare.',
      microphoneConstraintsUnsupported: 'Bophelo ba phala ba le tshegofatso ga gagari tshwana.',
      microphoneFailed: 'Phala e lekgomodimo.',
      microphoneInUse: 'Phala e le tshwanetso ka gagari app.',
      microphonePermissionDenied: 'Phala ya gagare e legofa.',
      microphoneStartFailed: 'Ga le go thusa go tshwanetso phala.',
      microphoneUnsupported: 'Runtime e le tshegofatso ga go tshwanetso phala.',
      noMicrophone: 'Ga le phala eitse.',
      noSpeechDetected: 'Ga se direle phala.',
      playbackFailed: 'Go thusa phala e lekgomodimo.',
      recordingFailed: 'Go tshwanetso phala e lekgomodimo.',
      transcriptionFailed: 'Go direla phala e lekgomodimo.',
      transcriptionUnavailable: 'Tlhagiso ya molomo ga e nne teng gompieno.',
      tryRecordingAgain: 'Leka go thala bobedi.',
      unavailable: 'Molomo ga o nne teng'
    },
    more: count => `${count} tse dingwe ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} phetogo e ntsha ${count === 1 ? '' : 's'} e teng.`,
    native: {
      approvalTitle: 'Tumelelo e tlhokegile',
      approveAction: 'Tumela',
      rejectAction: 'Kana',
      inputTitle: 'Tseno e tlhokegile',
      inputBody: 'OpenAmer e leteletse karabo ya gago.',
      turnDoneTitle: 'OpenAmer e fedile',
      turnDoneBody: 'Karabo e lokile.',
      turnErrorTitle: 'Kgetho e file',
      backgroundDoneTitle: 'Tiro ya background e fedile',
      backgroundFailedTitle: 'Mosebetsi wa morago o shwele',
      creditsTitle: 'Dikrediti'
    }
  },
  titlebar: {
    showSidebar: 'Hlatshela khati',
    search: 'Tshwaro',
    searchTitle: 'Tshwaro sesions, thuso, le mekgwa',
    swapSidebarSides: 'Kgetha khati tsa mola',
    swapSidebarSidesTitle: 'Kgetha sesions le file browser tsa mola',
    hideRightSidebar: 'Tshwarela khati ya rona',
    showRightSidebar: 'Hlatshela khati ya rona',
    muteHaptics: 'Afetse haptik',
    unmuteHaptics: 'Tlhalosa haptik',
    openSettings: 'Kgetha setshwantsho',
    openStarmap: 'Kgetha graph ye memori',
    openKeybinds: 'Makgowa a keyboard',
    layoutEditor: 'Editor ye layout',
    layoutEditorTitle: 'Editor ye layout — ⌘-click a re thusa layout',
    hideSidebar: 'Fihla sebaka sa tlase',
    minimize: 'Nyisetsa',
    maximize: 'Gogola',
    closeWindow: 'Kwala'
  },
  keybinds: {
    title: 'Makgowa a keyboard',
    search: 'Makgowa a tshwaro…',
    rebind: 'Tshwara makgowa',
    reset: 'A re thusa lelemeleme',
    resetAll: 'A re thusa all',
    pressKey: 'A re tshwara key e mongwe…',
    set: 'Go ferega',
    categories: {
      composer: 'Mokgwa',
      profiles: 'Mmino a setswara',
      session: 'Mmino',
      navigation: 'Go tshwaraganelwa',
      view: 'Lemogolo'
    },
    actions: {
      'keybinds.openPanel': 'Kgaogela dinthatso tsa keyboard',
      'nav.commandPalette': 'Kgaogela paleti ya go tshwara',
      'nav.commandCenter': 'Kgaogela setlhokomelo sa go tshwara',
      'nav.settings': 'Kgaogela mmino',
      'nav.profiles': 'Kgaogela mmino a setswara',
      'nav.skills': 'Kgaogela setlhogonolo',
      'nav.messaging': 'Kgaogela go tshwala',
      'nav.artifacts': 'Kgaogela mmino a tshwarello',
      'nav.cron': 'Kgaogela mmino a tshwantsho',
      'nav.agents': 'Kgaogela ba ga setlhogonolo',
      'session.new': 'Mmele mmino',
      'session.newTab': 'Leina la Mmele mmino',
      'session.newWindow': 'Mmele leina la setlhophisi',
      'session.next': 'Tlhokomelo sa mmino',
      'session.prev': 'Sesi e leago',
      'session.slot.1': 'Kgeta sesi e leago 1',
      'session.slot.2': 'Kgeta sesi e leago 2',
      'session.slot.3': 'Kgeta sesi e leago 3',
      'session.slot.4': 'Kgeta sesi e leago 4',
      'session.slot.5': 'Kgeta sesi e leago 5',
      'session.slot.6': 'Kgeta sesi e leago 6',
      'session.slot.7': 'Kgeta sesi e leago 7',
      'session.slot.8': 'Kgeta sesi e leago 8',
      'session.slot.9': 'Kgeta sesi e leago 9',
      'session.focusSearch': 'Tshwaro sesi',
      'session.togglePin': 'Kga/e kga sesi',
      'workspace.newWorktree': 'Leago worktree',
      'composer.focus': 'Tshwarello komposer',
      'composer.modelPicker': 'Tshoma pilotse model',
      'composer.voice': 'Kgang/e kgang phoni',
      'view.toggleSidebar': 'Tshwaro sidebare ya sesi',
      'view.toggleRightSidebar': 'Tshwaro file browser',
      'view.toggleReview': 'Tshwaro pane ya review',
      'view.showFiles': 'A thusa file browser',
      'view.showTerminal': 'Fetola terminale',
      'view.newTerminal': 'Terminale e ntsha',
      'view.nextTerminal': 'Terminale e latelang',
      'view.prevTerminal': 'Terminale e fetileng',
      'view.closeTerminal': 'Vala terminale',
      'view.terminalSelection': 'Romela kgetho ya terminale go moetsi',
      'view.closeTab': 'Vala theibe',
      'view.reopenTab': 'Fosa e fula theibe e e valeditsweng',
      'view.flipPanes': 'Hetsa mafatlha a sidebar',
      'appearance.toggleMode': 'Tswaletsa moedi / lefifi',
      'profile.default': 'Tswaletsa go profaile ya motheo',
      'profile.switch.1': 'Tswaletsa go profaile 1',
      'profile.switch.2': 'Tswaletsa go profaile 2',
      'profile.switch.3': 'Tswaletsa go profaile 3',
      'profile.switch.4': 'Tswaletsa go profaile 4',
      'profile.switch.5': 'Tswaletsa go profaile 5',
      'profile.switch.6': 'Tswaletsa go profaile 6',
      'profile.switch.7': 'Tswaletsa go profaile 7',
      'profile.switch.8': 'Tswaletsa go profaile 8',
      'profile.switch.9': 'Tswaletsa go profaile 9',
      'profile.switch.10': 'Tswaletsa go profaile 10',
      'profile.switch.11': 'Tswaletsa go profaile 11',
      'profile.switch.12': 'Tswaletsa go profaile 12',
      'profile.switch.13': 'Tswaletsa go profaile 13',
      'profile.switch.14': 'Tswaletsa go profaile 14',
      'profile.switch.15': 'Tswaletsa go profaile 15',
      'profile.switch.16': 'Tswaletsa go profaile 16',
      'profile.switch.17': 'Tswaletsa go profaile 17',
      'profile.switch.18': 'Tlogela mo profaile 18',
      'profile.next': 'Profaile e e latelang',
      'profile.prev': 'Profaile e e fetileng',
      'profile.toggleAll': 'Tlogela lebelela tsotlhe-diprofaileng',
      'profile.create': 'Hloma profaile',
      'composer.send': 'Romela kgomo',
      'composer.newline': 'Kenya moloko o mosha',
      'composer.steer': 'Taea karolo e e tsamayang',
      'composer.queue': 'Bea kgomo mo lenaneong',
      'composer.sendQueued': 'Romela karolo e e latelang e e beilweng',
      'composer.mention': 'Direferense difaele, difolda, URLs',
      'composer.slash': 'Palete ya maemo a slash',
      'composer.help': 'Thuso e kgotso',
      'composer.history': 'Saekela popover / histore',
      'composer.cancel': 'Vala popover · khansela thutiso'
    },
    subtitle: open => `Klatlha segwagwa go se kgetha fela · ${open} e fosa e fula phanele eno.`,
    conflictWith: label => `E le e e amogetsweng mo “${label}”`
  },
  starmap: {
    title: 'Kerafo ya Memori',
    close: 'Tswala kerafo ya memori',
    refresh: 'Ntšhafatsa',
    memory: 'Memori',
    filterAll: 'Tsotlhe',
    filterUsed: 'Dirišitswe',
    filterLearned: 'Ithutilwe',
    viewGraph: 'Kerafo',
    loadFailed: 'Ga go a kgona go loda kerafo ya memori',
    loading: 'Go a loda…',
    emptyTitle: 'Ga go sepe se ithutilweng',
    emptyDesc: 'Fa OpenAmer e aga dikgono le memori ya tiro ya gago, di tlhagelela fano.',
    share: 'Abelana ka mmapa',
    shareHint:
      'Kopolola khoutu go abelana mmapa ono, kgotsa o kgomarele nngwe go o loda. E akaretsa feela peakanyo, eseng memori kgotsa mokwalo wa kgono.',
    shareTitle: 'Tsenya / Ntsha mmapa',
    sharePlaceholder: 'Kgomarela khoutu ya mmapa…',
    copy: 'Kopolola khoutu ya mmapa',
    copied: 'E kopolotswe!',
    importMap: 'Tsenya mmapa',
    importBtn: 'Loda',
    importEmpty: 'Kgomarela khoutu ya mmapa go e loda.',
    importedBadge: 'mmapa o o tsenyilweng',
    resetToMine: 'Boela kwa mmapeng wa me',
    subtitle: (nodes, clusters) => `${nodes} bokgoni mo ditlhopheng di le ${clusters}`,
    importSuccess: nodes => `Go tsentswe mmapa o o nang le ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tswala baemedi',
    title: 'Setlhare sa go tsala',
    subtitle: 'Tiro ya baemedi ba ba tlase e e tshelang mo motsamaong ono.',
    emptyTitle: 'Ga go baemedi ba ba tlase ba ba tshelang',
    emptyDesc: 'Fa motsamao o neela tiro, baemedi ba bana ba bontsha tswelopele ya bone fano.',
    running: 'E a dira',
    failed: 'E paletse',
    done: 'E weditswe',
    streaming: 'E a phallela',
    files: 'Difaele',
    ageNow: 'jaanong',
    moreFiles: count => `+${count} difaele tse dingwe`,
    delegation: index => `Kabo ya tiro ${index}`,
    workers: count => `Badiri ba ${count}`,
    workersActive: count => `${count} di a dira`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} di a dira`,
    failedCount: count => `${count} di paletswe`,
    toolsCount: count => `Didiriswa di ${count}`,
    filesCount: count => `Difaele di ${count}`,
    updatedAgo: age => `e ntšhafaditswe ${age}`,
    ageSeconds: seconds => `metsotswana e ${seconds} e e fetileng`,
    ageMinutes: minutes => `metsotso e ${minutes} e e fetileng`,
    ageHours: hours => `diura di ${hours} tse di fetileng`,
    ageDays: days => `Malatsi a ${days} a a fetileng`,
    durationSeconds: seconds => `Metsotswana e ${seconds}`,
    durationMinutes: (minutes, seconds) => `Metsotso e ${minutes} le metsotswana e ${seconds}`,
    tokens: value => `Ditokeni di le ${value}`
  },
  commandCenter: {
    close: 'Tswala setheo sa ditaelo',
    paletteTitle: 'Palete ya ditaelo',
    back: 'Morago',
    searchPlaceholder: 'Batla dipaka tsa tiro, dipono le ditiro',
    goTo: 'Ya kwa',
    goToSession: 'Ya kwa pakeng ya tiro',
    branches: 'Dikala',
    commands: 'Ditaelo',
    startInBranch: branch => `Puisano e ntšha mo go ${branch}`,
    commandCenter: 'Senthara ya Ditaelo',
    appearance: 'Ponalo',
    settings: 'Ditlhophiso',
    changeTheme: 'Fetola setlhogo',
    changeColorMode: 'Fetola mokgwa wa mebala…',
    pets: {
      title: 'Diruiwa',
      placeholder: 'Batla diruiwa…',
      loading: 'Go laisiwa pokello ya ditshwantsho tsa diruiwa…',
      error: 'Ga go a kgonega go fitlhelela pokello ya ditshwantsho tsa diruiwa.',
      staleBackend:
        'Simolola OpenAmer sesha go dirisa diruiwa — tsamaiso ya kwa morago e tlhamilwe pele ga karolo eno.',
      empty: 'Ga go na diruiwa tse di tsamaelanang.',
      turnOff: 'Tima',
      turnOn: 'Bulela',
      installed: 'E tsentswe',
      generatedTag: 'E tlhamilwe',
      adoptFailed: 'Go paletswe go tsaya seruiwa seo.',
      toggleFailed: 'Go paletswe go fetola boemo jwa seruiwa.',
      noneAvailable: 'Ga go na diruiwa — tlhopha se le sengwe fa tlase go se tsenya.'
    },
    generatePet: {
      title: 'Tlhama seruiwa',
      placeholder: 'Tlhalosa seruiwa se o batlang go se tlhama…',
      promptHint: 'Kwala tlhaloso, o bo o tobetsa Tsenya go rala dipopego tse nne.',
      readyHint: 'Tobetsa Tsenya go rala dipopego tse nne go tswa mo tlhalosong ya gago.',
      generate: 'Tlhama',
      generating: 'Go a tlhamiwa…',
      retry: 'Leka gape',
      hatch: 'Thuthusa',
      spawning: 'Se a tlhaga…',
      hatching: 'Re thuthusa seruiwa sa gago…',
      hatchingSub: 'Re se naya botshelo…',
      hatched: 'Se thuthugile!',
      hatchRow: (_state, done, total) => `Re thala foreime ya ${done} mo go ${total}…`,
      hatchComposing: 'Re kopanya dikarolo…',
      hatchSaving: 'Re tloga re fetsa…',
      namePlaceholder: 'Naya seruiwa sa gago leina',
      staleBackend: 'Tlhabolola OpenAmer go tlhama diruiwa.',
      backgroundHint: 'O ka tswala seno — OpenAmer e tla go itsise fa go fedile.',
      slowProviderHint: 'Seno se ka tsaya metsotso e le mmalwa',
      remix: 'Tlhakanya sesha',
      remixConfirmTitle: 'Tlhakanya ponalo eno sesha?',
      remixConfirmBody:
        'Seno se tlhama ditshwantsho tse disha tsa ntlha se dirisa seno e le motheo. Go ka tsaya metsotso e le mmalwa.',
      genericError: 'Go tlhama go padile — leka gape kgotsa tlhopha kakantsho.',
      referenceImageTooLarge: 'Setshwantsho sa kaelo se segolo thata. Dirisa se se kwa tlase ga 16 MB.',
      referenceImageInvalid: 'Ga go a kgonega go bala setshwantsho seo sa kaelo. Leka PNG, JPG, WebP, kgotsa GIF.',
      adopt: 'Dirisa',
      startOver: 'Simolola sesha'
    },
    installTheme: {
      title: 'Tsenya setlhogo…',
      pageTitle: 'Tsenya setlhogo',
      placeholder: 'Batla mo Mmarakeng wa VS Code...',
      loading: 'Go batliwa mo Mmarakeng...',
      error: 'Ga go a kgonega go fitlhelela Mmaraka.',
      empty: 'Ga go na dithitokgang tse di tsamaisanang.',
      install: 'Tsenya',
      installing: 'E a tsenya...',
      installed: 'E tsentswe',
      installs: count => `${count} ditsenyo`
    },
    settingsFields: 'Mafelo a ditlhophiso',
    mcpServers: 'Dikgatlhong tsa MCP',
    archivedChats: 'Dipuisano tse di bolokilweng',
    sections: {
      maintenance: 'Tlhokomelo',
      sessions: 'Dikopano',
      system: 'Tsamaiso',
      usage: 'Tiriso'
    },
    sectionDescriptions: {
      maintenance: 'Tlhatlhobo, dikhopi tsa polokelo, morulaganyi le tshedimosetso ya kgakologelo',
      sessions: 'Batla le go laola dipaka',
      system: 'Maemo, direkoto le ditiro tsa tsamaiso',
      usage: 'Tiriso ya ditokene, ditshenyegelo le bokgoni mo nakong'
    },
    nav: {
      newChat: {
        title: 'Paka e ntšha',
        detail: 'Simolola paka e ntšha'
      },
      settings: {
        title: 'Ditlhophiso',
        detail: 'Rulaganya OpenAmer ya komporong'
      },
      skills: {
        title: 'Bokgoni',
        detail: 'Bokgoni, didiriswa le di-server tsa MCP'
      },
      messaging: {
        title: 'Melaetsa',
        detail: 'Rulaganya Telegram, Slack, Discord le tse dingwe'
      },
      artifacts: {
        title: 'Ditlhagisiwa',
        detail: 'Batla ditlhagisiwa tse di tlhagisitsweng'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Phanele ya dipaka',
        detail: 'Batla, tlhomamisa le go laola dipaka'
      },
      system: {
        title: 'Phanele ya tsamaiso',
        detail: 'Maemo a kgoro, direkoto, simolola gape/ntšhafatsa'
      },
      usage: {
        title: 'Phanele ya tiriso',
        detail: 'Ditokeno, ditshenyegelo le tiriso ya bokgoni'
      }
    },
    providerNavigate: 'Tsamaya',
    providerSessions: 'Dipaka',
    refresh: 'Ntšhafatsa',
    refreshing: 'E a ntšhafatsa...',
    noResults: 'Ga go na dipholo tse di tsamaelanang.',
    pinSession: 'Kgomaretsa kopano',
    unpinSession: 'Tlosa kgomaretso ya kopano',
    exportSession: 'Romela kopano kwa ntle',
    deleteSession: 'Phimola kopano',
    noSessions: 'Ga go na dikopano ga jaana.',
    gatewayRunning: 'Kgoro ya melaetsa e a dira',
    gatewayStopped: 'Kgoro ya melaetsa e emisitswe',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Dikopano tse di dirang ${count}`,
    restartGateway: 'Simolola kgoro gape',
    gatewayRestartFailed: 'Go simolola kgoro gape go paletswe.',
    updateOpenAmer: 'Tlhabolola OpenAmer',
    actionRunning: 'e a dira',
    actionDone: 'go fedile',
    actionFailed: 'go paletswe',
    actionStartedWaiting: 'Tiro e simolotse, go emetswe maemo...',
    loadingStatus: 'Go laisiwa maemo...',
    recentLogs: 'Direkoto tsa bosheng',
    noLogs: 'Ga go direkoto tse di laisitsweng.',
    days: count => `${count}m`,
    statSessions: 'Dikopano',
    statApiCalls: 'Dikopo tsa API',
    statTokens: 'Dithokene tse di tsenang/tswang',
    statCost: 'Tlhwatlhwa e e fopholediwang',
    actualCost: cost => `ya mmatota ${cost}`,
    loadingUsage: 'Go laisiwa tiriso...',
    noUsage: period => `Ga go na tiriso mo malatsing a ${period} a a fetileng.`,
    retry: 'Leka gape',
    dailyTokens: 'Ditokene tsa letsatsi le letsatsi',
    input: 'tsenyo',
    output: 'ntsho',
    noDailyActivity: 'Ga go na tiro ya letsatsi le letsatsi.',
    topModels: 'Dimotlele tse di dirisiwang thata',
    noModelUsage: 'Ga go na tiriso ya dimotlele ga jaana.',
    topSkills: 'Bokgoni jo bo dirisiwang thata',
    noSkillActivity: 'Ga go ise go nne le tiragatso ya bokgoni.',
    actions: count => `Ditiro di le ${count}`,
    logFile: 'Faele ya rekoto',
    logLevel: 'Selekanyo',
    logSearchPlaceholder: 'Sefa mela ya rekoto...',
    maintenance: {
      runOps: 'Ditshekatsheko',
      doctor: 'Dira tlhatlhobo',
      doctorDesc: 'Lekola boemo jwa tsenyo, dithulaganyo le batlamedi',
      securityAudit: 'Tshekatsheko ya tshireletso',
      securityAuditDesc: 'Sekaseka dithulaganyo le bokgoni go bona dipeelo tse di kotsi',
      backup: 'Dira khopi ya pabalesego',
      backupDesc: 'Pitlaganya dithulaganyo, dikgakologelo, bokgoni le dipaka mo faeleng ya ZIP',
      debugShare: 'Go arolelana debug',
      debugShareDesc:
        'Leka tlhahlobo e e fetogetsweng + di-log, o fumana dikarolo tse di arolelwanang (di tlaa a tloša ka boikemisetso mo dihloeng tse 6)',
      debugShareRunning: 'Go leka tlhahlobo ya debug...',
      debugShareLinks: 'Arolelana dikarolo',
      debugShareFailed: 'Arolelana debug paletšwe',
      copyLink: 'Kopiša karolo',
      linkCopied: 'Karolo e e kopiweng',
      curator: 'Mošomi wa bokgoni',
      curatorDesc: 'Fetiso ya mošomo o o sego o dirisiwang o o fetang bokgoni bo bo dirisiwang ke mošomi',
      curatorPaused: 'E a sego e dirisiwe',
      curatorActive: 'E dirisiwang',
      curatorDisabled: 'Thibetswe',
      curatorLastRun: when => `Kakanyo e e fetileng ${when}`,
      curatorNeverRan: 'Ga e e dirisiwe',
      pause: 'Khutsisa',
      resume: 'Bua gape',
      runNow: 'Tšwelela jaanong',
      memoryData: 'Data ya memori',
      memoryDataDesc: 'Faele tsa memori tse di tsentšhitšwego mo dikgobong tsotlhe',
      memoryProvider: name => `Mošomi o o dirisiwang: ${name}`,
      builtinMemory: 'e e tsentšhitšwego',
      memoryFile: 'Memori ya mošomi (MEMORY.md)',
      userFile: 'Profail ya mošomi (USER.md)',
      bytes: size => size,
      empty: 'e se se tsweletseng',
      resetMemory: 'Bua memori',
      resetUser: 'Bua profail',
      resetAll: 'Bua bobedi',
      resetConfirm: target => `Tlosa ${target}? Se ga sena go utlwala gape.`,
      resetDone: files => `Go tlositswe ${files}.`,
      resetFailed: 'Kgaolo ya memori e palelwe',
      actionStarted: name => `${name} e simolotse — e latela log...`,
      actionFailed: name => `${name} e paletse go simolola`,
      running: 'Go tsamaya...',
      viewLog: 'Letlalo la ditiro'
    }
  },
  composer: {
    snippets: {
      implementationPlan: {
        label: 'Leano la tiragatso',
        description: 'Tlhalosa tsela pele o ama khoutu gore diphapang di nne di totile.',
        text: 'Tsweetswee dira leano le le khutshwane la tiragatso pele o fetola khoutu.'
      },
      explainThis: {
        label: 'Tlhalosa se',
        description: 'Tlhalosa kafa khoutu e e tlhophilweng e dira ka teng mme o golaganye le difaele tsa botlhokwa.',
        text: 'Tsweetswee tlhalosa kafa se dira ka teng mme o mpontshe difaele tsa botlhokwa.'
      },
      codeReview: {
        label: 'Tlhahlobo ya khoutu',
        description:
          'Sekaseka phetogo ya jaanong go bona mathata a a boelang, dikgetsi tsa sekhutlo tse di tlogetsweng, le diteko tse di tlhokegang.',
        text: 'Tsweetswee tlhahloba seno go bona diphoso, mathata a a boelang, le diteko tse di tlhokegang.'
      }
    },
    message: 'Molaetsa',
    wakingProfile: profile => `E tsoga ${profile}…`,
    placeholderStarting: 'Go simolola OpenAmer...',
    placeholderReconnecting: 'Go ikgolaganya gape le OpenAmer…',
    placeholderFollowUp: 'Romela follow-up',
    newSessionPlaceholders: [
      'Re aga eng?',
      'Naya OpenAmer tiro',
      'O akanya eng?',
      'Tlhalosa se o se tlhokang',
      'Re tshwanetse go tlhola eng?',
      'Botsa sengwe le sengwe',
      'Simolola ka goal'
    ],
    followUpPlaceholders: [
      'Romela follow-up',
      'Oketsa context',
      'Tokisa kopo',
      'Ke eng se se latelang?',
      'Tswela pele',
      'E gogole go feta',
      'Tokisa kgotsa tswela pele'
    ],
    startVoice: 'Simolola puisano ya lentswe',
    queueMessage: 'Bea kgang mo lenaneong',
    steer: 'Laola tsamaya ya gompieno',
    stop: 'Emisa',
    send: 'Romela',
    speaking: 'Ke bua',
    transcribing: 'Ke kwala',
    thinking: 'Go akanya',
    muted: 'Go didimetse',
    listening: 'Go reetsa',
    muteMic: 'Timisa maekrofouno',
    unmuteMic: 'Busa maekrofouno',
    stopListening: 'Emisa go reetsa o romele',
    stopShort: 'Emisa',
    endConversation: 'Khutla puisano ya lentswe',
    endShort: 'Khutla',
    stopDictation: 'Emisa go kwala ka lentswe',
    transcribingDictation: 'Go kwala dikitsene',
    voiceDictation: 'Dikitsene ya lentswe',
    speakReplies: 'Bala dikarabo ka lentswe',
    stopSpeakingReplies: 'Emisa go bala dikarabo ka lentswe',
    lookupLoading: 'Go batla…',
    lookupNoMatches: 'Ga go na dipapiso.',
    lookupTry: 'Leka',
    lookupOr: 'kana',
    commonCommands: 'Ditaelo tse di tlwaelegileng',
    hotkeys: 'Dikokotlolo tsa potlako',
    helpFooter: 'e bula phanele e e tletseng · Backspace e a e tswala',
    commandDescs: {
      '/help': 'lenane le le tletseng la ditaelo + dikokotlolo tsa potlako',
      '/clear': 'simolola seshene e ntšha',
      '/resume': 'tswelela ka seshene e e fetileng',
      '/details': 'laola maemo a dintlha tsa mokwalo wa puisano',
      '/copy': 'kopitsa se se tlhophilweng kgotsa molaetsa wa bofelo wa mothusi',
      '/quit': 'tswa mo OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'supa difaele, difoldara, URLs, git',
      'composer.slash': 'phalete ya ditaelo tsa slash',
      'composer.help': 'thuso eno e e potlako (phimola go e tswala)',
      'composer.sendNewline': 'romela · Shift+Enter go tsenya mola o mosha',
      'composer.sendQueued': 'romisa tšhimo e e nang mo line',
      'keybinds.openPanel': 'dinotlolo tsa tatile tsa tlhase tšh',
      'composer.cancel': 'tsegatsa menu e e golang · khumisa tiro',
      'composer.history': 'togola menu e e golang / histori'
    },
    attachUrlTitle: 'Kopana URL',
    attachUrlDesc: 'OpenAmer o tla tsaya pego mme o tla e akgomotša ja bona mo tlhokomelong ya tšhimo eno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Akgomotša URL otlhe, mohl. ',
    attach: 'Kopana',
    queued: count => `${count} E mo line`,
    queuedPaused: count => `${count} E mo line — e moitshegeng`,
    attachmentOnly: 'Tšhimo ya tlhamo fela',
    emptyTurn: 'Molaetsa o se nang sepe',
    attachments: count => `${count} mametlelelo${count === 1 ? '' : 's'}`,
    editingInComposer: 'Go baakanya mo sebakeng sa go kwala',
    editingQueuedInComposer: 'Go baakanya molaetsa o o letetseng mo sebakeng sa go kwala',
    queueEdit: 'Baakanya',
    queueSendNext: 'Latelang',
    queueSend: 'Romela',
    queueDelete: 'Phimola',
    queueResume: 'Tswelela',
    queueResumeTip: 'Go khakhetse ka Emisa — tswelela go romela melaetsa e e letetseng',
    queueStuckTitle: 'Molaetsa o o letetseng ga o a romelwa',
    queueStuckBody:
      'Molaetsa o o letetseng o ntse o palelwa ke go romelwa. O sa ntse o le mo moleng — leka go o romela gape.',
    previewUnavailable: 'Pono ga e teng',
    previewLabel: label => `Pono ${label}`,
    couldNotPreview: label => `Ga go kgonege go bona ${label}`,
    removeAttachment: label => `Ntsha ${label}`,
    dictating: 'Go kwadiwa',
    preparingAudio: 'Go baakanya modumo',
    speakingResponse: 'Go bua karabo',
    readingAloud: 'Go bala ka lentswe',
    themeSuggestions: 'Ditshitshinyo tsa themo ya desktop',
    noMatchingThemes: 'Ga go na dithemo tse di tshwanang.',
    themeTryPre: 'Leka ',
    themeTryPost: '.',
    attachLabel: 'Kgokaganya',
    files: 'Difaele…',
    folder: 'Foldara…',
    images: 'Ditshwantsho…',
    pasteImage: 'Kgomaretsa setshwantsho',
    url: 'URL…',
    promptSnippets: 'Dikgotlana tsa ditaelo…',
    tipPre: 'Keletso: kwala ',
    tipPost: ' go supa difaele mo molaong.',
    snippetsTitle: 'Dikgotlana tsa ditaelo',
    snippetsDesc: 'Tlhopha taelo ya go simolola go e tsenya mo mokwadising.',
    dropFiles: 'Latlha difaele go di kgokaganya',
    dropSession: 'Tsenya fano go golaganya puisano eno',
    promptLab: {
      title: 'Laboratori ya ditaelo',
      description: 'Batla, sekaseka ka tlhogo, kgotsa boloka ditaelo tsa gago.',
      searchPlaceholder: 'Batla ditaelo',
      saved: 'Ditaelo tse di bolokilweng',
      savedEmpty: 'Ga go ise go bolokwe ditaelo',
      topicsTitle: 'Ditlhogo',
      showLess: 'Bontsha tse dinnye',
      showMore: 'Bontsha tse dintsi',
      filterAll: 'Tsotlhe',
      filterCore: 'OpenAmer',
      filterOwn: 'Tsa me',
      empty: 'Ga go na taelo e e tshwanang',
      emptyHint: 'Tlhopha tlhogo e nngwe kgotsa phimola patlo.',
      newPrompt: 'Taelo e ntsha',
      newPromptTitle: 'Setlhogo',
      newPromptBody: 'Mokwalo wa taelo o o nang le [mafelo a go tsenya]',
      savePrompt: 'Boloka taelo',
      cancelPrompt: 'Khansela',
      bookmark: 'Tshwaya taelo',
      unsavePrompt: 'Ntsha tshwayo',
      removePrompt: 'Phimola taelo',
      suggestedByCore: 'E e tshitshintsweng ke OpenAmer',
      createdByYou: 'E e dirilweng ke wena',
      insertHint: 'mo taelong go e tsenya mo mokwading',
      topics: {
        analyze: 'Sekaseka',
        ask: 'Botsa',
        assist: 'Thusa',
        followUp: 'Latela',
        code: 'Khoutu',
        create: 'Bopa',
        edit: 'Fetola',
        learn: 'Ithuta',
        optimize: 'Tokafatsa',
        personalize: 'Dira ya gago',
        prepare: 'Lokisetsa',
        troubleshoot: 'Rarabolola mathata'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bapisa tlhatlhobo e e thusiwang ke AI le tlhatlhobo ya seatla mo [purpose]: maatla, mafelo a a sa bonaleng, le gore ke mokgwa ofe o o fenang mo kgetsing efe.',
          title: 'Bapisa AI le tlhatlhobo ya seatla'
        },
        'compare-options': {
          body: 'Kwala melemo le ditlhaolelo tsa [Option A] le [Option B] mo [project] ka ditekanyetso tse di tshwanang, morago o gakolole e le nngwe ka lebaka.',
          title: 'Lekanya dikgetho A le B'
        },
        'compare-history': {
          body: 'Bapisa kafa [projects or approaches] di dirileng ka teng mo [time range], mme o ntshe dithuto tse di sa ntse di le maleba.',
          title: 'Bapisa tiragatso ya nako e e fetileng'
        },
        'summarize-differences': {
          body: 'Kakaretso ya diphapang tse dikgolo magareng ga [tool 1] le [tool 2] mo [use case] mo thebileng: bokgoni, ditshenyegelo, maiteko, kotsi.',
          title: 'Kakaretso ya diphapang tsa didirisiwa'
        },
        'root-cause': {
          body: 'Lekola [symptom] mme o kgaoganye sesosa sa motheo le ditlamorago. Mo kakanyong nngwe le nngwe, bolela tlhatlhobo e e ka bontshang gore kakanyo eo e le maaka.',
          title: 'Kgaoganya sesosa le sesupo'
        },
        'measure-claim': {
          body: 'Polelo ya me ke [claim]. Tlhalosa tekanyo e e nepagetseng e e ka e netefatsang kgotsa e e ka e ganang, morago e e tsamaisa mme o bege palo.',
          title: 'Fetola polelo go nna tekanyo'
        },
        'clarify-scope': {
          body: 'Pele o phethagatsa [task], mpotsa dipotso tse tlhano tseo dikarabo tsa tsona di ka fetolang thadiso go gaisa.',
          title: 'Tlhalosa pele o bopa'
        },
        'challenge-assumptions': {
          body: 'Tsweetsa moo o ka o itseng planshe eno e ka e etsa ka [area]. Lemoha gore ke go ba o ne a le tsaya mme ke go ba o ne a etsisa.',
          title: 'Tobatsa dikakanyetso tse di patileng'
        },
        'whats-missing': {
          body: 'Ke go fo fa go tlaeng go bitsa [goal] go swetswe? Bolela diphole ka bopaki, tests, ditokomane le go lakgata moo go tlaeng go etsagale ka go ikarologanya.',
          title: 'Ke go fo fa go sa reng'
        },
        'decision-record': {
          body: 'Kwala rekoto e khutshwane ya sephakanyetso sa [decision]: maitshegang, dikakanyetso tse o di ntshitshinye, kgetho, ditlamorago, le gore go ka fo go foetla.',
          title: 'Kwala rekoto ya sephakanyetso'
        },
        'second-opinion': {
          body: 'Tsaya karo ya moikgatlhogi moo o sa lumelang [plan or code]. O ka bofa go fo foetla kwa go leba kae, mme go na le dijana tse di tlhwatlhatsang go di lwatsa?',
          title: 'Tsaya kelo ya bobedi'
        },
        'plan-my-day': {
          body: 'Seka ditiro tse di sa tsweng mo porojekeng eno ka go latlhela moo di ama, mme o tsebe dilo tharo tse ke tshwanetse go di dira kajeno, o na le mabaka a go tsotlhe.',
          title: 'Plana letsatsi la me'
        },
        'summarize-thread': {
          body: 'Kakanyetsa bua eno: diphakanyetso tse di dirilweng, dipotso tse di sa tsweng, le gore go tla go etsagala jang. E nne ka motsweng wa 150.',
          title: 'Kakanyetsa thoko eno'
        },
        'draft-reply': {
          body: 'Sega karabo ya [message] ka lentswe la me: e khutshwane, e le nne ka nnete, e na le tselo. Bolela selo se le seng kwa go sa ntse ke tla se kgetswa go bona.',
          title: 'Sega karabo'
        },
        checklist: {
          body: 'O fetola [goal] go e dira lenkokeng la ditogo tse di latlhelaneng, o na le tsamaiso ya go tlhatlhoganya ya moo o ka o itseng, gore go sa lajwe go bitswa go swetswe fa go na le bopaki.',
          title: 'O fetola eno go e dira lenkokeng la ditogo'
        },
        'meeting-notes': {
          body: 'O fetola ditlhaologelo tse di go di dingwe go e dira ditiro tse tshwanetse go dirwa, o na le mong wa tsamaiso le tsamaiso e ntlha, mme o o latlhele dikarabo tse di sa phakanyetsiweng.',
          title: 'Ditlhaologelo go di dira ditiro'
        },
        'resume-work': {
          body: 'Baya seemo sa bontsi jwa porojekeng eno mme o mpolele ka tlhokomelo gore re eme kae, ke go fo fa go le tsentsheng, le tsamaiso e e tlang.',
          title: 'Tswelela kwa re emeng'
        },
        'find-open-todos': {
          body: 'Tshaya porojekeng eno ka TODO, FIXME le ditsamaiso tsa khale tse di sa fetsa, mme o di latlhela ka kotsi fa di sa lajwe.',
          title: 'Tsaya mafetso a a sa tsweng'
        },
        'recap-session': {
          body: 'Kakanyetsa seshene e e fetileng ka [topic]: gore go diragetseng mo diskeng, gore go ne go bua fela, le gore go sa ntse go tlhokomelwa.',
          title: 'Kakanyetsa seshene e e fetileng'
        },
        'catch-up-changes': {
          body: 'Ntshetshisa gore go diragetseng mo repo eno fa [date or commit], mme o tlhaologanya diphafo tsa maitshegang go tloga diphafo tse di phatlalatsweng le tshwanetso ya mofuta.',
          title: 'Bontsha mocha o kgatlhang'
        },
        'restore-context': {
          body: 'Tsoga mocha wa me wa [task] mo repository le dinotese: se o etsang, jwalo ga go testwa, le mo o bopang gore o thologa.',
          title: 'Tsoga mocha wa me'
        },
        'code-review': {
          body: 'Tlokotlela mocha o jaana o batlang regressions, mabaka a maika a a tlogileng le dite tse di neng di leka. Reportsa dintho ka boemo jwa tsotlhe, fa ya fa file le line.',
          title: 'Tlokotlela khodo'
        },
        'implementation-plan': {
          body: 'Kwala lenakotlelo le le tlhokometseng la phatlha ya go phimola khodo: difile, taelo ya mocha, bothata, le jwalo ga go netefatsa mocha o mongwe o mongwe.',
          title: 'Lenakotlelo la phatlha'
        },
        'explain-this': {
          body: 'Explaina jwalo ga eno e etsang, mme mpame fa difile tse di botlhokwa di kwa: seboka sa keno, tsela ya data, le karolo e e sa bonalang.',
          title: 'Explaina ena khodo'
        },
        'write-tests': {
          body: 'Kwala dite tse ena mocha o di neng di leka, go ya le ya e e thologang pele o phimola. Di runa mme bontsha se o se etsang.',
          title: 'Kwala dite tse di neng di leka'
        },
        'find-bug': {
          body: 'Bontsha gore ke ka reng [symptom] e etsang. Hlama hipotheese e le bangwe ka nako, e bontsha kgotsa e hana ka tekiso, mme o tlo kgatlhang o phimola khodo.',
          title: 'Bontsha phoso'
        },
        'tighten-diff': {
          body: 'Fokotlha ena mocha go ya ka diff e e neng e le mmotlana e etsang bothata. Tlhase tse o tla tlogelang le gore ke ka reng.',
          title: 'Bega diff e ntle'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] go ya ka ntlha: mokgwa wa data, seboka sa keno, dite le dinotese. Bolela difile dingwe le dingwe o o di create.',
          title: 'Scaffold tshwanetso'
        },
        'write-readme': {
          body: 'Kwala README ya ena projeke: se o etsang, jwalo ga go e runa, jwalo ga go netefatsa gore e etsang, le mabaka a a tshotsheng.',
          title: 'Kwala README'
        },
        'api-endpoint': {
          body: 'Oketsa endpoint ya [resource]: tsela, go netefatsa, mabaka a ditlhafo le test ya mocha o mongwe o mongwe. Latela mokgwa o o teng.',
          title: 'Oketsa endpoint'
        },
        'ui-component': {
          body: 'Bopa [component] ka dikarolo tse di teng: boemo jwa go loadwa, bo jwa go nna kwa ntle, bo jwa tlhla, le bo jwa go fetsa, go sa lehe ka keyboard.',
          title: 'Bopa karolo ya UI'
        },
        'sample-data': {
          body: 'Hlwetsa data ya mohlala e e kgatlhang ya [entity]: 20 tsa ditlha tse di bontsha mabaka a maika a UI e tlhokometseng go di kgone.',
          title: 'Hlwetsa data ya mohlala'
        },
        'rename-across': {
          body: 'Rename [old name] go [new name] kwa godimo mo e a diragetswa, go sa lekana le ditest, ditebago le config. Bontsha lena pele o edit.',
          title: 'Rename mo codebase yotlhe'
        },
        'extract-function': {
          body: 'Tlhoga [block] mo e itseng function e e nang le test. Boloka boitshwaro bo bo tshwanetse mme bua gore ke ka ntlha yang lebitseng le le ntse.',
          title: 'Tlhoga function'
        },
        'migrate-api': {
          body: 'Fetisa [call site] go [new API]. Tlhagisa mo e nang le boitshwaro bo bo farologaneng mme o ko tlhagise mongwe le mongwe ka test.',
          title: 'Fetisa go API ncha'
        },
        'update-deps': {
          body: 'Update [dependency] go ya ka version e ncha e e tshwanetsheng, tsweetswee ditlhankeso, mme o bula se se robokeng le diff e e phalametseng.',
          title: 'Update ditheko'
        },
        'format-pass': {
          body: 'Tsweetswee formatter mo [path] jaana commit e e ntlha, gore kgatlhang ya morago e nne e balega. Buisana gore diff ke ya formatting fela.',
          title: 'Tlhankelo ya formatting fela'
        },
        'tour-codebase': {
          body: 'Nka me tour ya go bala codebase ena: ditlhare tse nne tse di explainang bogodimo jwa yone, ka ntlha e e nepileng, ka sentence e nngwe mo e nngwe.',
          title: 'Toursa codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] go simolola mo go itseng seo ke se itseng ka [related thing], ka sekelo se se dirwetseng se le sengwe le le tshetseng.',
          title: 'Teach me concept'
        },
        'trace-dataflow': {
          body: 'Landela [value] go tloga mo e tseneng mo systemeteng go ya kwa e nnang mo e bolokwang le go bontshwatswa. Bitsa tsela e nngwe ka file le function.',
          title: 'Landela tsela ya data'
        },
        'quiz-me': {
          body: 'Ntlhatsa me ka [topic] ka dipotso tse nne tse di ntlhafatsang, mme o tlhalosele tse ke ka di ntlhatsang.',
          title: 'Ntlhatsa me'
        },
        'reading-list': {
          body: 'Nka me lenane la go bala le le kgatlhang ka [topic]: ditlhare tse nngwe tse di dingwa pele, mo e nngwe e nngwe se e arabolang le se e sa araboleng.',
          title: 'Rulaganya lenane la go bala'
        },
        'profile-hotpath': {
          body: 'Iprofile [path or function] mme o bitsa ditheko tse dintlha tse thupa ka dinomoro. O se sule go fetola selo ka morago ga go phatlhaola.',
          title: 'Iprofile tsela e ntlha'
        },
        'reduce-tokens': {
          body: 'Fokotsa theko ya token ya [prompt or request] ka bogolo mme o sa latlhegetse dikarolo tse di fetolang karabo. Bontsha pele le morago.',
          title: 'Fokotsa theko ya token'
        },
        'cache-plan': {
          body: 'Rula cache ya [call]: key, go tlhokomela, kotsi ya dintlha tse dintlha, le test e e bopang gore go bala kwa morago ga nako ga bo e sa kgoneghale.',
          title: 'Tlatlha a cache'
        },
        'query-tuning': {
          body: 'Tebisa [query] mantsiboa a bo bontsheng jwa bona pele le jwa morago. Fa jwa bona bo sa fetogole, bua jalo mme ema.',
          title: 'Tulisa polelo'
        },
        'bundle-size': {
          body: 'Tlhalosa gore go dirang eng gore [bundle] e golagaye ka [size] mme e e tlhotha ka go sa fetogole maitho. Pitsa botlha ba go fetsa morago.',
          title: 'Fokotša bundle'
        },
        'set-tone': {
          body: 'Go tloga jwale, bula ka [tone, e.g. blunt and short]. Boloka code le commits ka Seesemane.',
          title: 'Bepa tone'
        },
        'set-format': {
          body: 'Bula ka sephetho pele, mme e ka morago madi a le mane a a thuntseng a maitshegi. A go na le tlhagareto ya pele, a go na le kafetlo ya morago.',
          title: 'Bepa mokwatlo wa karabo'
        },
        'define-boundaries': {
          body: 'Tseba melao ena mo porojekeng ena: ka metlha [do this], ka bosi [do that]. Ma a dirageng ka go botsa gape.',
          title: 'Tlhalosa tse o tshwanetseng go di dira le tse o sa tshwanetseng go di dira'
        },
        'remember-context': {
          body: 'Bega ena ja moemo o o tshotlhelang: [fact]. E dirise mo ditulong tse di tlang tsa bogolo ka go botsa.',
          title: 'Tseba moemo o'
        },
        'explain-my-style': {
          body: 'Bala ditlhaare tsa maikaelelo a me ya morago, mme tlhalosa mokwalodimo wa me wa go dira mo dinthong tse di thleng, mme mpolela gore o tshwanetse go fetola go e latela.',
          title: 'Bala mokwalodimo wa me'
        },
        'release-checklist': {
          body: 'Ngwale lenaneo la kgolodiso mo [version]: gore go netiswa, gore go roma, gore go itsisiwa, le maemo a go boelela.',
          title: 'Lenaneo la kgolodiso'
        },
        'migration-plan': {
          body: 'Ngwale lenaneo la ho fudugela mo [change]: tshelo ya dintho, gore go dirwa gaboneng ka mokotofo, le gore o ka netisa jalo karolo e ntle.',
          title: 'Lenaneo la ho fudugela'
        },
        'test-plan': {
          body: 'Ngwale lenaneo la go tsaya mo [feature]: ditlhalo tse di kgatlhang, tsaya e nte mo e ntle, le e o ka ngongore go e ngwala pele.',
          title: 'Lenaneo la go tsaya'
        },
        'risk-register': {
          body: 'Letha ditshwanetso tsa [plan] le go kgonega, go ama, le tshimo e e tshotlhegang ya go tlhoka mo e ntle mo e ntle.',
          title: 'Lethare la ditshwanetso'
        },
        'rollback-plan': {
          body: 'Ngwale lenaneo la go boelela mo [change]: dintho tse di toto tsa go boela morago, data e o tshwanetseng go bolokwa, le gore o ka netisa gore go boetse.',
          title: 'Lenaneo la go boelela'
        },
        'debug-repro': {
          body: 'Dira e ntlhe e ntle e e reramo ya [bug] mme o e bontse e fo fa. Tlhokomelo pele o reramo e le fa.',
          title: 'Dira e reramo'
        },
        'read-stacktrace': {
          body: 'Baya setso ya stack ena, bitsoa fore ya ntlha e e re leng ya rona, mme o bua ka go fa gore code e ne e ka jalo ka nako eo.',
          title: 'Baya setso ya stack'
        },
        'flaky-test': {
          body: 'Botsa gore ke ka ntlha yang [test] e le a kgatlhang: ke nako, ke seemo se se abelang, ke sebetsa? Tlhagisa bopokodi, mme o jabolhe mthata.',
          title: 'Bopolola botshelo bo bo kgatlhang'
        },
        'env-diff': {
          body: 'Tshamanya sebetsa mo [thing] e sebetsa ka sona le se mo e fo fa ka sona: dipaaro, ditshega, diphuthu tsa env, ditumelo.',
          title: 'Tshamanya mabaka'
        },
        'recover-state': {
          body: 'Seemo ena se fo fo: [symptom]. Tswetsa gore go na le go sa kgatlhang, o diragadi, mme o jabolhe ka ntlha e ntlha e e verifiwabile.',
          title: 'Tsoga seemo se se fo fo'
        }
      }
    }
  },
  statusStack: {
    agents: 'Diajente',
    running: 'E a tsamaya',
    stop: 'Emisa',
    dismiss: 'Latlha',
    coding: {
      title: 'Sefate sa tiro',
      noBranch: 'Ga go lekala',
      detached: 'e kgaotsweng',
      clean: 'E phepa',
      review: 'Tlhatlhobo',
      close: 'Tswala',
      openChanges: 'Bula Diphetogo',
      openFile: 'Bula Faele',
      stage: 'Beya',
      unstage: 'Ntsha mo boemong',
      stageAll: 'Beya tsotlhe',
      viewAsTree: 'Lebelela jaaka setlhare',
      viewAsList: 'Lebelela jaaka lenane',
      revert: 'Busetsa',
      revertAll: 'Busetsa tsotlhe',
      revertConfirm:
        'Latlha diphetogo tsa faele eno mme o busetse faele kwa boemong jo bo bolokilweng? Se se ka se busediwe.',
      revertAllConfirm:
        'Latlha diphetogo tsotlhe mme o busetse difaele kwa boemong jo bo bolokilweng? Se se ka se busediwe.',
      staged: 'E beilwe',
      noChanges: 'Ga go diphetogo',
      notRepo: 'Ga se polokelo ya git',
      noDiff: 'Ga go phapang e e ka bontshiwang',
      scopeUncommitted: 'E sa bolokwang',
      scopeBranch: 'Lekala',
      scopeLastTurn: 'Phetolo ya bofelo',
      commit: 'Boloka',
      commitAndPush: 'Boloka & Sutela',
      commitPlaceholder: 'Molaetsa (⌘↵ go boloka)',
      generateCommitMessage: 'Tlhagisa molaetsa wa go boloka',
      stopGenerating: 'Emisa go tlhagisa',
      createPr: 'Dira PR',
      changed: count => `${count} fetogile`,
      ahead: count => `${count} kwa pele`,
      behind: count => `${count} kwa morago`,
      openPr: 'Bula PR',
      ghMissing: 'Tsenya GitHub CLI (gh) mme o tsene go bula di-PR',
      agentShip: 'Kopa OpenAmer go bula PR',
      agentShipPrompt:
        'Sekaseka diphetogo tsa jaanong, di tsenye mo commit ka molaetsa o o tlhamaletseng wa mokgwa wa commit, romela lekala, mme o bula kopo ya go goga',
      newBranch: 'Lekala le lesha',
      branchOffFrom: base => `Lekala le lesha go tswa mo ${base}`,
      switchTo: branch => `Fetogela go ${branch}`,
      switchFailed: branch => `Go paletswe go fetogela go ${branch}`,
      worktrees: 'Dihlare tsa tiro'
    },
    background: count => `${count} Morago`,
    subagents: count => `${count} Moemedi wa tlase${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Ditiro ${done}/${total}`,
    exit: code => `tswa ${code}`
  },
  install: {
    probing: 'Go lemoga netefatso ya gateway...',
    probeError: 'Ga re a kgona go fitlha kwa gateway ya OpenAmer eo.',
    identityProvider: 'provider ya gago ya boitseanape',
    authTitle: 'Netefatso',
    authSignedIn: 'Go tsena ka browser go weditswe.',
    connected: 'E golagane',
    signIn: 'Tsena',
    enterUrlFirst: 'Tsenya URL ya gateway pele.',
    signInIncomplete: 'Fensetere ya go tsena e tswetswe pele netefatso e wediwa.',
    tokenTitle: 'Token ya seshene',
    tokenDesc: 'Baya token ya seshene go tswa mo faeleng ya .env ya gateway e e kgakala.',
    pasteSessionToken: 'Baya token ya seshene',
    incompleteSignInTest: 'Tsena pele o leka gateway eno e e tlhokang OAuth.',
    incompleteTokenTest: 'Tsenya token ya seshene pele o leka gateway eno.',
    testConnection: 'Leka kgolagano',
    applyRemote: 'Dirisa mme o golagane gape',
    backToSetup: 'Kwa morago',
    failedTitle: 'Go instola go paletse',
    settingUpTitle: 'Go rulaganya OpenAmer Agent',
    finishingTitle: 'Go feleletsa',
    failedDesc:
      'Go paletswe ke lengwe la dikgato tsa go instola. Mo Windows, seno se ka diragala fa OpenAmer CLI e nngwe kgotsa instance ya desktop e ntse e dira. Emisa di-instance dingwe le dingwe tsa OpenAmer tse di dirang, morago o leke gape. Leba dintlha tse di kwa tlase kgotsa log ya desktop go bona transcript yotlhe.',
    activeDesc:
      'Seno ke thulaganyo ya lekgetlo le le lengwe. Installer ya OpenAmer e ntse e downloada dependencies le go rulaganya motšhini wa gago. Go simolola go go latelang go tla tlola kgato eno.',
    fetchingManifest: 'Go tsaya manifest ya installer...',
    error: 'Phoso',
    hideOutput: 'Fitlha output ya installer',
    showOutput: 'Bontsha output ya installer',
    noOutput: 'Ga go output go fitlha jaanong.',
    cancelling: 'Go khansela...',
    cancelInstall: 'Khansela go instola',
    transcriptSaved: 'Transcript yotlhe e bolokilwe kwa',
    copiedOutput: 'E kopisitswe!',
    copyOutput: 'Kopisa output',
    reloadRetry: 'Lodisa gape mme o leke gape',
    stageStates: {
      pending: 'E emetswe',
      running: 'E a tsenngwa',
      succeeded: 'E feditswe',
      skipped: 'E tloditswe',
      failed: 'E paletswe'
    },
    oneTimeTitle: 'OpenAmer e tlhoka go tsenngwa gangwe fela',
    unsupportedDesc: platform =>
      `Go tsenngwa ka go itirela fa e bulwa lantlha ga go ise go nne teng mo ${platform}. Bula Terminal o tsamaisa taelo e e kwa tlase, morago o bula app eno gape. Go bulwa ga morago go tla tlola kgato eno.`,
    installCommand: 'Taelo ya go tsenya',
    copyCommand: 'Kopolola taelo',
    viewDocs: 'Bona dikwalo tsa go tsenya',
    installTo: 'E tla tsenngwa mo',
    retryAfterRun: 'Ke e tsamaisitse -- leka gape',
    setupChoiceTitle: 'Baakanya OpenAmer Desktop',
    setupChoiceDesc:
      'Golaganya app eno le gateway ya OpenAmer e o e tsamaisang, kgotsa tsenya OpenAmer mo kompiuteng eno.',
    connectExistingTitle: 'Golaganya le OpenAmer e e leng teng',
    connectExistingShort: 'Golaganya le e e leng teng',
    connectExistingDesc:
      'Dirisa backend e e kwa kgakala ka token ya seshini kgotsa go tsena ka browser. Ga go na go tsenngwa mo gae go tla simolola.',
    installLocalTitle: 'Kgalala OpenAmer mo go lone',
    installLocalDesc: 'Download OpenAmer, tlhola tikologo ya Python, mme o tsamaise backend mo khomputheng e.',
    localStartUnavailable: 'Kgalalo ya gae ga ya kgone go simolola. Simolola gape OpenAmer Desktop mme o leke gape.',
    remoteSetupTitle: 'Ikopolanye le OpenAmer e e seng e le teng',
    remoteSetupDesc:
      'Kwala URL ya gateway ya gago. OpenAmer Desktop e tla lemoga gore a e tlhoka token kgotsa go tsena ka browser.',
    remoteUrlTitle: 'URL ya Gateway',
    remoteUrlDesc: 'Dirisa base URL ya gateway ya OpenAmer, o akaretsa https:// fa o le kgakala.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    authNeedsOauth: provider => `Tsena ka ${provider} pele o leka gateway e.`,
    signInWith: provider => `Tsena ka ${provider}`,
    testSucceeded: (baseUrl, version) => `Go ikopolantswe le ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Dikgato ${completed} mo go ${total} di fedile`,
    currentStage: stage => ` -- gone jaanong: ${stage}`,
    lines: count => `${count} mola${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'A re go rulaganye le OpenAmer Agent',
    headerDesc: 'Golaganya provider ya model go simolola go buisana. Dikgetho tse dintsi di tlhoka go tobetsa gangwe.',
    preparingInstall:
      'OpenAmer e ntse e feleletsa go instola. Seno gantsi se tsaya ka fa tlase ga motsotso mo go simoleng la ntlha.',
    starting: 'Go simolola OpenAmer…',
    lookingUpProviders: 'Go batla diprovider...',
    collapse: 'Fokotsa',
    otherProviders: 'Diprovider tse dingwe',
    haveApiKey: 'Ke na le API key',
    chooseLater: 'Ke tla tlhopha provider morago',
    recommended: 'E e kgonnisitsweng',
    connected: 'E kopanyiwe',
    featuredPitch: 'Subscription e le nngwe, dimodela di le 300+ — tsela e e kgonnisitsweng ya go tsamaisa OpenAmer',
    fireworksPitch: 'Direct model API — dimodela tsa frontier tse di tshwarwang ke Fireworks',
    openRouterPitch: 'Key e le nngwe, dimodela di le maggone — setlhapelo se se utlwanang',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya thulaganyo e e tseneletseng',
        description: 'Tsela e e tlhamaletseng ya go fitlhela dimodela tse di tshwarwang ke Fireworks AI.'
      },
      openrouter: {
        short: 'key e le nngwe, dimodela di le dintsi',
        description:
          'E tshwara dimodela di le maggone ka key e le nngwe. Setlhapelo se se siameng bakeng sa dikgalalo tse dintsha.'
      },
      openai: {
        short: 'Dimodela tsa GPT-class',
        description: 'Tsela e e tlhamaletseng ya go fitlhela dimodela tsa OpenAI.'
      },
      gemini: {
        short: 'Dimodela tsa Gemini',
        description: 'Tsela e e tlhamaletseng ya go fitlhela dimodela tsa Google Gemini.'
      },
      xai: {
        short: 'Dimodela tsa Grok',
        description: 'Tsela e e tlhamaletseng ya go fitlhela dimodela tsa xAI Grok.'
      },
      local: {
        short: 'e e beilweng ke yone',
        description:
          'Kgobotsa OpenAmer go endpoint e e utlwanang le OpenAI e e le gae kgotsa e e self-hosted (vLLM, llama.cpp, Ollama, jalo jalo).'
      }
    },
    backToSignIn: 'Bua gape go tsena',
    getKey: 'Kala key',
    replaceCurrent: 'Ntsha seyone se se teng',
    pasteApiKey: 'Lekela khii ya API',
    localApiKeyPlaceholder: 'API key (ga se tlhokegange — fela fa endpoint ya gago e e tlhoka)',
    couldNotSave: 'Ga go a kgone go poloka credential.',
    connecting: 'Go ikopolanya',
    update: 'Ntšhafatsa',
    flowSubtitles: {
      pkce: 'E bula browser ya gago gore o tsene, mme e tswelele fano',
      device_code: 'E bula lefashe la go netefatsa mo browser ya gago — OpenAmer e ikopolanya ka bo yone',
      external: 'Tsena gantsi mo terminal ya gago, mme o boele go tlotla'
    },
    startingSignIn: provider => `Go simolola go tsena bakeng sa ${provider}...`,
    verifyingCode: provider => `Go netefatsa code ya gago ka ${provider}...`,
    connectedProvider: provider => `${provider} e golagane`,
    connectedPicking: provider => `${provider} e golagane. Go tlhopha mofuta wa motheo...`,
    signInFailed: 'Go tsena go palelwe. Leka gape.',
    pickDifferentProvider: 'Tlhopha provider e nngwe',
    signInWith: provider => `Tsena ka ${provider}`,
    openedBrowser: provider => `Re butse ${provider} mo browser ya gago.`,
    authorizeThere: 'Nepa OpenAmer foo.',
    copyAuthCode: 'Kopia code ya authorization mme o e paste fa tlase.',
    pasteAuthCode: 'Lekela khoutu ya tumelo',
    reopenAuthPage: 'Bula gape lefashe la authorization',
    autoBrowser: provider =>
      `Re butse ${provider} mo browser ya gago. Nepa OpenAmer foo mme o tla ikopolanywa ka bo yone — ga go na se o tshwanetseng go se kopia kgotsa go se paste.`,
    reopenSignInPage: 'Bula gape lefashe la go tsena',
    waitingAuthorize: 'Re emetse gore o nepe...',
    externalPending: provider =>
      `${provider} tsena ka CLI ya yone. Tsweetswee command e mo konsole, mme o boe o kgethe "Ke tsene":`,
    signedIn: 'Ke tsenele',
    deviceCodeOpened: provider => `Re butse ${provider} mo browser ya gago. Kwala code e foo:`,
    reopenVerification: 'Bula gape lefashe la go netefatsa',
    copy: 'Kopeya',
    defaultModel: 'Modela ya setlhapelo',
    freeTier: 'Bogolo bja mahala',
    pro: 'Mogompieno',
    free: 'Mahala',
    price: (input, output) => `${input} mo kwa / ${output} ka ntle ka Mtok`,
    change: 'Fetola',
    startChatting: 'Simolola',
    docs: provider => `${provider} dikwalo`
  },
  zones: {
    showHeader: 'Bontsha tlhogo',
    hideHeader: 'Fitlha tlhogo',
    minimize: 'Nyenyefatsa',
    restore: 'Busetsa',
    closeRunningTitle: 'Tswalela thebo e e dirang?',
    closeRunningBody:
      'Puisano eno e santse e dira (kgotsa e letetse se o se tsenyang). Go tswalela thebo go e fitlha — seshene e boloka tswelopele ya yone mme e ka bulwa gape go tswa mo letlhakoreng la thoko.',
    closeRunningConfirm: 'Tswalela thebo',
    closeOthers: 'Tswalela tse dingwe',
    closeToRight: 'Tswalela kwa moja',
    closeAll: 'Tswalela tsotlhe',
    newSessionTab: 'Thebo ya seshene e ntšha',
    dirUp: 'godimo',
    dirDown: 'tlase',
    dirLeft: 'molema',
    dirRight: 'moja',
    pluginDisabledBody: 'E kgolole gape mo Dilulwelo → Diplugini go busetsa pane.',
    editTitle: 'Dithulaganyo',
    editHint: 'Tlhopha thulaganyo, kgotsa goga dipane magareng ga dikarolo. Tobetsa ka moja karolo go e kgaoganya.',
    reset: 'Busetsa',
    templates: 'Ditempelete',
    custom: 'Ya gago',
    newGridLayout: 'Thulaganyo e ntšha ya grid',
    saveCurrentAs: 'Boloka thulaganyo ya jaanong jaaka tempelete',
    nameLayoutPlaceholder: 'Rea thulaganyo eno leina…',
    zoneEditorTitle: 'Morulaganyi wa dikarolo',
    editorHintPre: 'tobetsa go kgaoganya ·',
    editorHintPost:
      'e fetola mola · goga go ralala dikarolo go kopanya · goga mafelo a a kopanetsweng go fetola bogolo',
    split: dir => `Kgaola ${dir}`,
    move: dir => `Fetola ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" e e tlwaelegile`,
    missingPane: paneId => `Pane e e sa gona: ${paneId}`,
    deletePreset: name => `Hlakola ${name}`,
    templateColumns: 'Mafoko',
    templateRows: 'Mafela',
    templateGrid: 'Keriti',
    templatePriority: 'Polo',
    zoneTag: index => `lefelo ${index}`,
    mergeZones: count => `Kgabisa ${count} di-zoone`,
    customZoneName: count => `Tlhagiso ${count}-zone`,
    layoutNamePlaceholder: fallback => `Leina la layout (${fallback})`,
    saveApply: 'Boloka & lefa',
    notExpressible: 'Tlhokego e e tsenya (pinwheel) — ga e kgone go bontšha jaaka di-splits tse di tseneletseng gape',
    zoneCount: count => `${count} dikgaolo`
  },
  assistant: {
    tool: {
      titles: {
        image_generate: {
          pendingAction: 'Go tlhagisa',
          done: 'Setshwantsho se se tlhagisitsweng',
          pending: 'Go tlhagisa setshwantsho'
        },
        list_files: {
          done: 'Difaele tse di bontshitsweng',
          pending: 'Go bontsha difaele',
          pendingAction: 'Go bontsha'
        },
        patch: {
          done: 'Faele e e baakantsweng',
          pending: 'Go baakanya faele',
          pendingAction: 'Go baakanya'
        },
        read_file: {
          done: 'Faele e e balilweng',
          pending: 'Go bala faele',
          pendingAction: 'Go bala'
        },
        search_files: {
          done: 'Difaele tse di batliweng',
          pending: 'Go batla difaele',
          pendingAction: 'Go batla'
        },
        session_search_recall: {
          done: 'Hisitori ya seshene e e batliweng',
          pending: 'Go batla hisitori ya seshene',
          pendingAction: 'Go batla'
        },
        terminal: {
          done: 'Taelo e e dirilweng',
          pending: 'Go dira taelo',
          pendingAction: 'Go dira'
        },
        todo: {
          done: 'Ditiro tse di ntšhafaditsweng',
          pending: 'Go ntšhafatsa ditiro',
          pendingAction: 'Go ntšhafatsa'
        },
        vision_analyze: {
          done: 'Setshwantsho se se sekasekilweng',
          pending: 'Go sekaseka setshwantsho',
          pendingAction: 'Go sekaseka'
        },
        web_extract: {
          done: 'Leqephe la web le le balilweng',
          pending: 'Go bala leqephe la web',
          pendingAction: 'Go bala'
        },
        web_search: {
          done: 'Web e e batliweng',
          pending: 'Go batla web',
          pendingAction: 'Go batla'
        },
        write_file: {
          done: 'Faele e e fetotsweng',
          pending: 'Go fetola faele',
          pendingAction: 'Go fetola'
        },
        browser_click: {
          done: 'Go tobetsitse karolo ya tsebe',
          pending: 'Go tobetsa karolo ya tsebe',
          pendingAction: 'Go tobetsa'
        },
        browser_fill: {
          done: 'Go tlatsitse lebala la foromo',
          pending: 'Go tlatsa lebala la foromo',
          pendingAction: 'Go tlatsa'
        },
        browser_navigate: {
          done: 'Go butse tsebe',
          pending: 'Go bula tsebe',
          pendingAction: 'Go bula'
        },
        browser_snapshot: {
          done: 'Go tshwere setshwantsho sa tsebe',
          pending: 'Go tshwara setshwantsho sa tsebe',
          pendingAction: 'Go tshwara'
        },
        browser_take_screenshot: {
          done: 'Go tshotswe setshwantsho sa skrine',
          pending: 'Go tshwara setshwantsho sa skrine',
          pendingAction: 'Go tshwara'
        },
        browser_type: {
          done: 'Go kwadilwe mo tsebeng',
          pending: 'Go kwala mo tsebeng',
          pendingAction: 'Go kwala'
        },
        clarify: {
          done: 'Go boditse potso',
          pending: 'Go botsa potso',
          pendingAction: 'Go botsa'
        },
        cronjob: {
          done: 'Tiro ya Cron',
          pending: 'Go rulaganya tiro ya cron',
          pendingAction: 'Go rulaganya'
        },
        edit_file: {
          done: 'Faele e e fetotsweng',
          pending: 'Go fetola faele',
          pendingAction: 'Go fetola'
        },
        execute_code: {
          done: 'Go tsamaisitse khoutu',
          pending: 'Go kwala sekripoto',
          pendingAction: 'Go kwala sekripoto'
        }
      },
      code: 'Khoutu',
      copyCode: 'Kopitsa khoutu',
      renderingImage: 'Go bontsha setshwantsho',
      copyOutput: 'Kopisa maduo',
      copyCommand: 'Kopisa taelo',
      copyContent: 'Kopisa diteng',
      copyUrl: 'Kopisa URL',
      copyResults: 'Kopisa maduo',
      copyQuery: 'Kopisa potso',
      copyFile: 'Kopisa faele',
      copyPath: 'Kopisa tsela',
      outputAlt: 'Maduo a sedirisiwa',
      rawResponse: 'Karabo e e tala',
      copyActivity: 'Kopisa tiragatso',
      recoveredOne: 'E busetswe morago ga kgato e 1 e e paletseng',
      recoveredMany: count => `E boetse morago ga ${count} dikgato tse di paletseng`,
      failedOne: 'Kgato e 1 e paletse',
      failedMany: count => `Dikgato tse ${count} di paletse`,
      statusRunning: 'E a tsamaya',
      statusError: 'Phoso',
      statusRecovered: 'E boetse',
      statusDone: 'Go weditswe',
      actions: {
        read: 'Balilwe',
        reading: 'E a bala',
        opened: 'E bulilwe',
        opening: 'E a bula',
        failedToOpen: 'Go paletse go bula',
        searched: 'Go batlilwe',
        searching: 'Go batlwa',
        ran: 'Go tsamaisitse',
        running: 'Go tsamaisa',
        ranCode: 'Go tsamaisitse khoutu',
        runningCode: 'Go kwala sekripoto'
      },
      prefixes: {
        browser: 'Sebadi',
        web: 'Inthanete'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Go tsamaisa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Go tsamaisa ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Go laola seketle',
      showEarlier: 'Bontšha melaetsa e e fetileng',
      loadingResponse: 'OpenAmer e e laola kgopelo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Go nahana',
      today: time => `Lobolo, ${time}`,
      yesterday: time => `Lobolo la go fetile, ${time}`,
      copy: 'Kopa',
      refresh: 'Leka gape',
      moreActions: 'Ditshwetso tse dingwe',
      branchNewChat: 'Buka mo kgale e e latelang',
      dismissError: 'Tlosa phoso',
      readAloudFailed: 'Go bala ka lentswe go paletse',
      preparingAudio: 'Go baakanya modumo...',
      stopReading: 'Emisa go bala',
      readAloud: 'Bala ka lentswe',
      editMessage: 'Fetola molaetsa',
      expandMessage: 'Atolosa molaetsa',
      scrollToBottom: 'Skrola kwa tlase',
      stop: 'Emisa',
      restorePrevious: 'Busetsa boemo jo bo bolokilweng pele',
      restoreCheckpoint: 'Busetsa ntlha ya polokelo',
      restoreFromHere: 'Busetsa ntlha ya polokelo — simolla gape go tswa mo taelong eno',
      restoreTitle: 'Busetsa kwa ntlheng eno ya polokelo?',
      restoreBody:
        'Sengwe le sengwe se se morago ga taelo eno se tloswa mo puisanong, mme taelo eno e tla dirwa gape go tswa fano.',
      restoreConfirm: 'Busetsa & simolla gape',
      restoreNext: 'Busetsa ntlha e e latelang ya polokelo',
      goForward: 'Eya kwa pele',
      sendEdited: 'Romela molaetsa o o fetotsweng',
      attachingFile: 'Go kgomaretsa…'
    },
    approval: {
      gatewayDisconnected: 'Kgoro ya OpenAmer ga e a golaganngwa',
      sendFailed: 'Ga go a kgonagala go romela karabo ya tetla',
      run: 'Simolla',
      command: 'Taelo',
      moreOptions: 'Dikgetho tse dingwe tsa tumelelo',
      allowSession: 'Letlelela seshene eno',
      alwaysAllowMenu: 'Letlelela ka metlha…',
      jumpToApproval: 'Go tlhokega tumelelo',
      reject: 'Gana',
      alwaysTitle: 'A o letlelela taelo eno ka metlha?',
      alwaysDescription: pattern =>
        `Seno se oketsa patereine ya “${pattern}” mo lenaneng la gago la ditumelelo la leruri (~/.openamer/config.yaml). OpenAmer ga e kitla e botsa gape ka ditaelo tse di tshwanang le eno — mo sesheneng eno kgotsa mo nngwe e e tlang.`,
      alwaysAllow: 'Letlelela ka metlha'
    },
    clarify: {
      notReady: 'Kopo ya tlhaloso ga e ise e ipaakanye',
      gatewayDisconnected: 'Kgatewe ya OpenAmer ga e a golagana',
      sendFailed: 'Ga go a kgonagala go romela karabo ya tlhaloso',
      loadingQuestion: 'Go ladiwa potso…',
      other: 'Tse dingwe (kwala karabo ya gago)',
      placeholder: 'Kwala karabo ya gago…',
      skip: 'Tlola',
      skipped: 'Go tlolotswe',
      continueLabel: 'Tswelela',
      lateAnswer: (question, choice) => `Re: "${question}" — karabo ya me: ${choice}`,
      lateAnswerTip: 'Kwala karabo eno jaaka molaetsa wa go sala morago',
      lateAnswerHint: 'Tlhagiso eno ga e sa emela. Tlhopha kgetho go e kwala jaaka molaetsa wa go sala morago.'
    }
  },
  prompts: {
    gatewayDisconnected: 'Gateway ya OpenAmer ga e a golagana',
    sudoSendFailed: 'Ga go a kgona go romela phasewete ya sudo',
    secretSendFailed: 'Ga go a kgona go romela sephiri',
    sudoTitle: 'Phasewete ya molaodi',
    sudoDesc:
      'OpenAmer e tlhoka phasewete ya gago ya sudo go dira taelo e e nang le ditshwanelo. E romelwa fela kwa ajeniting ya gago ya lefelo.',
    sudoPlaceholder: 'phasewete ya sudo',
    secretTitle: 'Sekreti se a tlhokega',
    secretDesc: 'OpenAmer e tlhoka bosupi go tswelela.',
    secretPlaceholder: 'boleng jwa sephiri'
  },
  common: {
    apply: 'Tsenya',
    back: 'Morago',
    save: 'Boloka',
    saving: 'Go boloka…',
    cancel: 'Khansela',
    change: 'Fetola',
    choose: 'Kgetha',
    clear: 'Hlwaya',
    close: 'Vala',
    collapse: 'Gogoga',
    confirm: 'Netefatsa',
    connect: 'Kopanya',
    connecting: 'Go kopanya',
    continue: 'Tswelela',
    copied: 'E kopiweditse',
    copy: 'Kopisa',
    copyFailed: 'Go kopisa go senola',
    delete: 'Susa',
    docs: 'Dikgato',
    done: 'Dirilwe',
    error: 'Phoso',
    expand: 'Tlhagisa',
    failed: 'Tshwenyegile',
    formatJson: 'Fomata JSON',
    free: 'Mahala',
    loading: 'Go lola…',
    notSet: 'Ga beilwe',
    refresh: 'Tlhophisa',
    remove: 'Tlogela',
    replace: 'Kgetha',
    retry: 'Leka gape',
    run: 'Tsenya',
    send: 'Romela',
    set: 'Beilwa',
    skip: 'Kgora',
    update: 'Tlhabolola',
    tryHint: term => `Leka “${term}”`,
    on: 'Tswaletswe',
    off: 'Tshwareditswe'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Thulaganyo ya softwere e sebetsa — disipleya ya kgaoleng e hwetsegile (${reason}). Kgokagano ya GPU e tshwenyegile go thibela go phapha.`
  },
  billingBlock: {
    titleOpenamer: 'Dikrediti tsa OpenAmer di felile',
    titleProvider: provider => `Dikrediti di felile — ${provider}`,
    fallbackMessage: 'Akaonte ya gago e felletse dikrediti. Tlatsa dikrediti go tswelela.',
    openBilling: 'Fosetsa tsebelo',
    addCredits: 'Tlatsa dikrediti',
    dismiss: 'Kgaoganya'
  },
  language: {
    label: 'Puo',
    description: 'Kgetha puo ya interface ya desktop.',
    saving: 'Go boloka puo…',
    saveError: 'Tlhabololo ya puo e senngwe',
    switchTo: 'Tlogela puo',
    searchPlaceholder: 'Batla dithulaganyo…',
    noResults: 'Ga go dithulaganyo tse di hituilweng'
  },
  artifacts: {
    search: 'Batla diartifakete...',
    refresh: 'Ferefere diartifakete',
    refreshing: 'Ferefere diartifakete',
    indexing: 'Go tsenya diartifakete tsa seseng sa tsone',
    tabAll: 'Tswalo',
    tabImages: 'Ditshwantsho',
    tabFiles: 'Faele',
    tabLinks: 'Maka',
    noArtifactsTitle: 'Ga go hwetšwe diartifakete',
    noArtifactsDesc:
      'Ditshwantsho le dioutpu tsa faele tse di tlhōlōng di tla bontšha mo fao fa seseng se se di tsenya.',
    failedLoad: 'Diartifakete di paletšwe go laola',
    openFailed: 'Go bula ga paletšwe',
    itemsImage: 'ditshwantsho',
    itemsLink: 'maka',
    itemsFile: 'faele',
    itemsGeneric: 'ditema',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} go tswa ${total}`,
    goToPage: (itemLabel, page) => `Tsamaya go ${itemLabel} letlakala ${page}`,
    colTitleLink: 'Tlotla ya link',
    colTitleFile: 'Leina',
    colTitleDefault: 'Tlotla / leina',
    colLocationLink: 'URL',
    colLocationFile: 'Tlaka',
    colLocationDefault: 'Tlokgano',
    colSession: 'Kopano',
    kindImage: 'setshwantsho',
    kindFile: 'faele',
    kindLink: 'maka',
    chat: 'Kakanyo',
    copyUrl: 'Kopi URL',
    copyPath: 'Kopi tlaka'
  },
  sidebar: {
    nav: {
      'new-session': 'Seseng se se latelang',
      skills: 'Ditshwanelo',
      messaging: 'Tšebelisano',
      artifacts: 'Didirwa'
    },
    searchAria: 'Batla seseng',
    searchPlaceholder: 'Batla seseng…',
    clearSearch: 'Kgaola batla',
    noMatch: query => `Ga go na seseng se se kopanang le “${query}”.`,
    results: 'Dipoelo',
    pinned: 'Go tsenya mo go',
    sessions: 'Diseshini',
    cronJobs: 'Dikgolo tsa cron',
    groupAriaGrouped: 'Bontšha seseng fa tlase ga lelokele la setlhopha',
    groupAriaUngrouped: 'Bontšha seseng ka setlhopha sa tiro',
    showProjects: 'Bontšha diprojeki',
    showSessions: 'Bontšha seseng',
    groupTitleGrouped: 'Kgaola seseng',
    groupTitleUngrouped: 'Bontšha ka setlhopha sa tiro',
    allPinned: 'Fetile mo go tsenya mo go. Kgaola kakanyo go bontšha mo go tsenya mo go.',
    shiftClickHint: 'Shift-kgobetsa kakanyo go tsenya mo go',
    noWorkspace: 'Ga go na setlhopha sa tiro',
    noProject: 'Ga go na projeki',
    projectEmpty: 'Ga go na seseng fa tlase',
    noSessions: 'Ga go na seseng fa tlase',
    projects: {
      sectionLabel: 'Diprojeki',
      newButton: 'Projeki e e latelang',
      createTitle: 'Projeki e e latelang',
      createDesc: 'Tlhagisa setlhopha sa tiro gomme o tsenya lefapha le le le leng le le leng.',
      renameTitle: 'Fetola leina la projeki',
      addFolderTitle: 'Tsenya lefapha',
      namePlaceholder: 'mohlala. Skunkworks',
      foldersLabel: 'Lefapha',
      ideaLabel: 'Kgopolo',
      ideaPlaceholder: 'Porojeke e e ka ga eng? (e bolokwa mo IDEA.md)',
      ideaGenerate: 'Tlhama kakanyo',
      ideaGenerating: 'Go tlhama…',
      ideaShuffle: 'Tlhakatlhaka ditempelete',
      noFolders: 'Ga go ise go tsenngwe difoldara.',
      addFolder: 'Tsenya foldara',
      primaryBadge: 'konokono',
      removeFolder: 'Ntsha',
      create: 'Tlhama',
      menu: 'Ditiro tsa porojeke',
      menuRename: 'Fetola leina',
      menuAppearance: 'Ponagalo',
      noColor: 'Ga go na mmala',
      menuAddFolder: 'Tsenya foldara',
      menuSetActive: 'Dira e nne e e dirisiwang',
      menuDelete: 'Phimola',
      reveal: 'Bontsha mo foldareng',
      copyPath: 'Kopisa tsela',
      removeFromSidebar: 'Fitlha mo bareng ya letlhakore',
      createFailed: 'Ga go a kgonagala go dira porojeke',
      staleBackend:
        'Ntlafatsa backend ya OpenAmer go dira diporojeke — backend ya gago e tlogile morago ga app eno ya desktop (Dipaakanyo → Ditlhabololo → Backend).',
      deleteConfirm:
        'Se se tlosa porojeke e e bolokilweng mo OpenAmer. Difaele, di-repo tsa git le di-worktree ga di kgwathisiwe.',
      startWork: 'Worktree e ntšha',
      newWorktreeTitle: 'Worktree e ntšha',
      newWorktreeDesc: 'Naya lekala la worktree eno leina.',
      branchPlaceholder: 'mohlala: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Batla makala…',
      baseBranchNone: 'Ga go makala a a bonweng',
      startWorkFailed: 'Go palelwe go dira setlhare sa tiro',
      convertBranch: 'Fetola kala…',
      convertBranchTitle: 'Fetola kala',
      convertBranchDesc: 'Bula makala a a tlhophilweng, kgotsa dira setlhare sa tiro sa kala e e sa dirisiweng.',
      convertBranchPlaceholder: 'Batla makala…',
      convertBranchInstead: 'Fetola kala e e leng teng',
      branchOpenExisting: 'bula',
      branchSwitchHome: 'fetogela legae',
      branchCreateWorktree: 'setlhare sa tiro se sesha',
      branchesLoading: 'Go laisa makala…',
      noBranches: 'Ga go na makala a a bonweng',
      removeWorktree: 'Ntsha setlhare sa tiro',
      removeWorktreeFailed: 'Go paletswe ke go ntsha setlhare sa tiro (diphetogo tse di sa bolokwang?)',
      removeWorktreeConfirm:
        'E ntsha mo git (go phimola foldara ya setlhare sa tiro; lekala le sala), kgotsa fela go fitlha mola mo koteng ya letlhakore le go tlogela setlhare sa tiro mo disiking.',
      removeWorktreeDirty:
        'Setlhare se sa tiro se na le diphetogo tse di sa bolokwang. Se ntshe ka maatla (go latlha diphetogo tseo), kgotsa fela go fitlha mola le go se tlogela mo disiking.',
      forceRemove: 'Ntsha ka maatla',
      enter: label => `Bula ${label}`,
      reorder: label => `Rulaganya ${label}`,
      toggle: label => `Fetola diseshene tsa ${label}`,
      back: 'Diporojeke tsotlhe'
    },
    newSessionIn: label => `Seshene e ntšha mo ${label}`,
    showMoreIn: (count, label) => ` Bontsha ${count} tse ding mo ${label}`,
    loading: 'E loading…',
    loadMore: 'Load tse ding',
    loadCount: step => `Load ${step} tse ding`,
    row: {
      pin: 'Khomisa',
      unpin: 'Hlolola',
      copyId: 'Kopisa ID',
      export: 'Ntsha',
      branchFrom: 'Mokala',
      rename: 'Fetola leina',
      archive: 'Boloka',
      newWindow: 'Window e ntsha',
      hideTabBar: 'Fitlhola tab bar',
      openInNewTab: 'Bula mo tab e ntshang',
      openInSplit: 'Bula mo split',
      copyIdFailed: 'Ga go kgonwa go copy session ID',
      actionsFor: title => `Ditiro tsa ${title}`,
      sessionActions: 'Ditiro tsa session',
      sessionRunning: 'Session e tsamaya',
      needsInput: 'E tlhoka thulaganyo ya gago',
      waitingForAnswer: 'E emetse karabo ya gago',
      finishedUnread: 'E fedile — ga se a balwa',
      backgroundRunning: 'Task ya background e tsamaya',
      handoffOrigin: platform => `E tswile go ${platform}`,
      ownedByProfile: profile => `Profaele: ${profile}`,
      renamed: 'Leina le fetotsoe',
      renameFailed: 'Go fetola leina go palelwe',
      renameTitle: 'Fetola leina la session',
      renameDesc: 'Naya chat eno leina le le gakileng. Tlogela e le thutlha go tlhabisa.',
      untitledPlaceholder: 'Session e ntle le leina',
      untitledChat: id => `Kgang ${id}`,
      ageNow: 'jaanong',
      ageDay: 'l',
      ageHour: 'u',
      ageMin: 'metsotso'
    },
    dateDivider: {
      today: 'Kgang ya gompieno',
      yesterday: 'Maabane',
      thisWeek: 'Kgang ya beke eno',
      lastWeek: 'Beke e e fetileng',
      thisMonth: 'Kgang ya kgwedi eno'
    }
  },
  desktop: {
    audioReadFailed: 'Go paletswe go bala audio e e rekotilweng',
    sessionUnavailable: 'Seshene ga e teng',
    createSessionFailed: 'Go paletswe go dira seshene e ntšha',
    promptFailed: 'Taelo e paletse',
    providerCredentialRequired: 'Tsenya bosupi jwa mofani pele o romela molaetsa wa gago wa ntlha.',
    emptySlashCommand: 'taelo ya slash e e se nang sepe',
    desktopCommands: 'Ditaelo tsa desekethopo',
    skillCommandsAvailable: count => `${count} ditaelo tsa bokgoni di teng.`,
    warningLine: message => `tlhagiso: ${message}`,
    yoloArmed: 'YOLO e rulagantswe mo puisong eno',
    yoloOff: 'YOLO e timilwe',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ya seshene seno`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Go paletse go fetola YOLO',
    profileStatus: current =>
      `Profaele: ${current}. Dirisa /profile <name> kgotsa sekgethi sa "Seshene se sesha" go simolola puisano mo profaeleng e nngwe.`,
    unknownProfile: 'Profaele e sa itsiweng',
    noProfileNamed: (target, available) => `Ga go na profaele e e bidiwang "${target}". Tse di leng teng: ${available}`,
    newChatsProfile: name => `Dipuisano tse disha di tla dirisa profaele ${name}.`,
    setProfileFailed: 'Go paletse go seta profaele',
    sttDisabled: 'Go fetolela puo mo mokwalong go thibetswe mo dipeakanyong.',
    stopFailed: 'Go paletse go emisa',
    regenerateFailed: 'Go paletse go bopa gape',
    editFailed: 'Go paletse go baakanya',
    resumeFailed: 'Go tsweletsa go palelwe',
    resumeStrandedTitle: 'Ga go kgonega go load-a session e',
    resumeStrandedBody:
      'Konekshene ya session e go palelwe mme go boela-boela go tlhoka go nna jalo. Netefatsa gore gateway e sebetsa, mme o leke gape.',
    resumeRetry: 'Leka gape',
    nothingToBranch: 'Ga go na se se ka branch-iwang',
    branchNeedsChat: 'Simolola kgotsa tsweletsa chat pele o branch-a.',
    sessionBusy: 'Session e tletse',
    branchStopCurrent: 'Emisa turn ya gompieno pele o branch-a chat e.',
    branchNoText: 'Molaetsa o ga o na le text e e ka branch-iwang.',
    branchTitle: n => `Mola: Kgola #${n}`,
    branchFailed: 'Branching go palelwe',
    deleteFailed: 'Go tlosa go palelwe',
    archived: 'Go beilwe mo archiveng',
    archiveFailed: 'Go archive-a go palelwe',
    cwdChangeFailed: 'Go fetola working directory go palelwe',
    cwdStagedTitle: 'Working directory e beilwe',
    cwdStagedMessage: 'Simolola gape desktop backend go dirisa diphetolo tsa cwd mo session e e tswereng.',
    modelSwitchFailed: 'Go fetola model go palelwe',
    sessionExported: 'Session e export-ilwe',
    sessionExportFailed: 'Ga go kgonega go export-a session',
    imageSaved: 'Setshwantsho se bolokilwe',
    downloadStarted: 'Download e simolotse',
    restartToUseSaveImage: 'Simolola gape OpenAmer Desktop go dirisa Save Image.',
    restartToSaveImages: 'Simolola gape OpenAmer Desktop go boloka ditshwantsho',
    imageDownloadFailed: 'Download ya setshwantsho e palelwe',
    openImage: 'Bula setshwantsho',
    downloadImage: 'Download-a setshwantsho',
    savingImage: 'Go boloka setshwantsho',
    imagePreviewFailed: 'Image preview e palelwe',
    imageAttach: 'Hlomola setshwantsho',
    imageWriteFailed: 'Go palelwe go kwala setshwantsho mo diskong.',
    imageAttachFailed: 'Go hlomola setshwantsho go palelwe',
    attachImages: 'Hlomola ditshwantsho',
    clipboard: 'Sebopego sa dikopi',
    noClipboardImage: 'Ga go na setshwantsho se se fitlhelelwang mo clipboard',
    clipboardPasteFailed: 'Go paste-a mo clipboard go palelwe',
    dropFiles: 'Tlatsa difailo',
    handoff: {
      pickPlatform: 'Tlhopha lefelo la go ya teng',
      success: platform => `E neilwe go ${platform}. Tsweletsa fano nako nngwe le nngwe.`,
      systemNote: platform => `↻ E neilwe go ${platform} — tsweletsa fano nako nngwe le nngwe.`,
      failed: error => `Handoff e palelwe: ${error}`,
      timedOut: 'Nako e fedile fa go letetle gateway. A `openamer gateway` e sebetsa?'
    }
  },
  errors: {
    genericFailure: 'Go na le sengwe se se sa tsamaeng sentle',
    boundaryTitle: 'Go na le se se thubegileng mo interfaceng',
    boundaryDesc: 'View e kopane le phoso e e sa lebegeng. Dithatshatsho le ditsela tsa gago di bolokilwe.',
    reloadWindow: 'Reload-a window',
    openLogs: 'Bula logs'
  },
  ui: {
    search: {
      clear: 'Phimola patlo'
    },
    pagination: {
      label: 'Go phetisa ditsebe',
      previous: 'Pele',
      previousAria: 'Eya kwa tsebeng e e fetileng',
      next: 'Latelang',
      nextAria: 'Eya kwa tsebeng e e latelang'
    },
    sidebar: {
      title: 'Kholomo ya letlhakore',
      description: 'E bontsha kholomo ya letlhakore ya selathekeng.',
      toggle: 'Fetola kholomo ya letlhakore'
    }
  },
  menu: {
    file: 'Faele',
    view: 'Ponalo',
    agent: 'Moemedi',
    help: 'Thuso',
    newSession: 'Kgotso e ntšha',
    settings: 'Ditshupo',
    sidebar: 'Mokgwabokgwa',
    fileBrowser: 'Sepatla sa mafaele',
    layoutEditor: 'Mokwadi wa layout',
    skills: 'Bokgoni',
    cron: 'Mesebe e e rulagantsweng',
    profiles: 'Diprofaele',
    agents: 'Baemedi',
    artifacts: 'Dikarolo',
    keybinds: 'Ditshupo tsa keyboard',
    about: 'Ka ga OpenAmer',
    search: 'Batla',
    language: 'Puo',
    theme: 'Semmuo',
    themeLight: 'Lesedi',
    themeDark: 'Letsatsi',
    themeSystem: 'Sistimi'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent e apilwe.',
          'Re aga eng gompieno?',
          'Simolola kwa lefelong lepe.',
          'Workspace ya gago, prompt e le nngwe fela.',
          'Ke apilwe fa o apilwe.'
        ],
        bodies: [
          'Botsa potso, paste-a phoso, kgotsa nkaise repo. Nka bala code, ke dirise tools, mme ke go thuse go fetsa.',
          'Tlhalosa tiro ka mafoko a gago. Ke tla tlhopha tools tse di nepagetseng, ke tlhalose thulaganyo ya me, mme ke go botsa pele ke tsaya dikgato tse di kotsi.',
          'Tlatsa file path, traceback, kgotsa kgopolo e e sa feletseng. Ke tla batlisisa, ke kgobokanye dikgato tse di latelang, mme ke netefatsa gore go ka boelwa morago.',
          'Batla mo repong, fetola difailo, tsamaya tests, bula PRs. Mpolelele goal mme ke tla tsamaya ditiro tsa mechanical.',
          'Kwala tiro, potso, kgotsa snippet. Ke gopola session, ke tsenya dintlha tsa me, mme ke ema go botsa fa ke sa netefatse.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ re hacking-a eng?',
          '*stretches* ke apilwe go code-a, nya',
          'mrrp! session e ntšha e butlitswe',
          'mogatla o kwa godimo, dinala di tswaletswe',
          'nyaaa~ tlaleho ya OpenAmer'
        ],
        bodies: [
          'kgomaretsa faele, tshameka ka bothata, kgotsa o ntatlhelele polokelo ya khoutu. ke tla tlola ke ya go batla diteko tse di palelang, ke bo ke tlogela diphetogo tse di phepa, nyan~',
          'tlhalosa tiro. ke tla baakanya, ke leka, ke bo ke phuruphutsha PR ya gago. ela tlhoko — ke loma di-import tse di sa dirisiweng!',
          'mphe mokgele mme ke tla o lelekisa mo khoutu yotlhe. ke a bala, ke a fetola, ke a tsamaisa — tsotlhe ke ntse ke tsamaisa mogatla ka bonako.',
          'kgomaretsa phoso kgotsa leano. ke rarabolola mathata jaaka ke tsoma: ka tidimalo, ka kelotlhoko, le ka go taboga gangwe le gape.',
          'bua lefoko fela mme ke tla bala difaele tsa gago, ke tsamaisa diteko tsa gago, ke bo ke itutle mo lekaleng la gago ka boitlamo jo bo phepa.'
        ]
      },
      concise: {
        headlines: ['Ke ipaakantse.', 'Ke letetse se o se tsenyang', 'Tsamaya.', 'Ke ipaakantse', 'Jaanong ke wena'],
        bodies: [
          'Tlhalosa tiro. Ke tla e dira.',
          'Baya khoutu, diphoso, kgotsa maikaelelo. Dikarabo tse dikhutshwane, diphetogo tse di potlako.',
          'Botsa. Ke tla bala difaele, ke dirise diteko, ke romela dipatche. Ga go na mafoko a a sa tlhokegeng.',
          'Mola o le mongwe o a lekana. Ke tla oketsa fela fa go le botlhokwa.',
          'Taelo, potso, kgotsa tsela ya faele. Ke tla dira tse dingwe.'
        ]
      },
      creative: {
        headlines: [
          'Repo e e se nang sepe, kharetsoro e e letileng',
          'Sekano se sesha, motlhakodi o o bothitho',
          'A re dire sengwe',
          'Faele e ntšha, dibaka tse di ntšha',
          'Tlhagiso e tsentswe'
        ],
        bodies: [
          'Re tla aga eng? Baya mogopolo, fankshene e e robegileng, kgotsa toro. Ke tla e taka go nna sebopego.',
          'Mpha leratadima - karolo ya tiro, tokiso ya khoutu, kgotsa prototype e e sa tlwaelegang - mme ke tla e fetola khoutu e o ka e dirisang.',
          'Tlhalosa selo se se iseng se nne teng. Ke tla kokoanya diteko, difaele, le di-API go nna mokwalo o o dirang.',
          'Tla le maikaelelo, e seng tlhaloso e e feletseng. Re ka dira prototaepo ka bonako, ra tokafatsa moragonyana, mme ra kwala lefatshe mo matlhakoreng.',
          'Bolela gore o batla eng. Ke tla fetola dikai, ke lokise dikarolo tsa khoutu, mme ke tlogele khomiti e e phepa.'
        ]
      },
      helpful: {
        headlines: [
          'Ke ipaakile fa o ipaakile.',
          'Ke ka go thusa jang gompieno?',
          'A re simolole.',
          'Bolela gore o tlhoka eng.',
          'Dumela, ke OpenAmer.'
        ],
        bodies: [
          'Nkopa go bula repositori, go tsamaisa diteko, go baakanya phoso, kgotsa go kwala PR. Ke tla tsamaya le wena mo dikgatong.',
          'Supisa faele, kgomaretsa phoso, kgotsa tlhalosa se o se agang. Ke tla tswelela go tswa foo.',
          'Leka: sekaseka phapang ya me, tsamaisa setlhopha sa diteko, kgotsa tlhalosa tshomo eno. Botsa sepe ka khoutu ya gago.',
          'Ke ka fetola difaele, ke tsamaisa ditaelo, ke batla mo inthaneteng, mme ke go tsamaisa ka diphoso tse di thata. Fela tlhalosa tiro.',
          'Abelana ka tsela ya repositori kgotsa potso go simolola. Ke boloka dikarabo di le phepa mme ke golaganya le difaele tse ke di tshwarang.'
        ]
      },
      hype: {
        headlines: [
          'A RE TSAMAEEEE! RE SIAMETSE GO ROMELA!',
          'OPENAMER E MO INTHANETENG. A RE TSAMAYE.',
          'Seshene e ntsha, dikatlego tse di sa feleng',
          'RE TSEILE KA GOTLHE',
          'Re siametse. Re siametse thata. Re siametse go feta.'
        ],
        bodies: [
          'Kgamaretsa phoso eo, repo eo, kakanyo eo e maswe ya feature - KE TSEILE KA GOTLHE. Diphetogo tse di phepa. Diteko tse di tala. JAAANONG.',
          'Tsenya tiro ya gago o mponela ke apaya. Difaele di balilwe, diteko di tsamaisitswe, di-PR di bulilwe - GA re latlhege gompieno, tsala.',
          'Tlisa phoso e e maswe thata e o nang le yone. Ke tla bala, ke tla baakanya, ke tla leka, ke tla commit jaaka botshelo jame bo ikaegile ka yone. A RE TSAMAEE.',
          'Tlhalosa tiro. Ke tla feta mo difaeleng ka lebelo, ke fenya diteko tse di palelang, mme ke tlogele commit e e utlwisang monate. Tsamaya, tsamaya, tsamaya.',
          'Phoso e nnye ya mokwalo kgotsa refactor e kgolo - ga go na kgang. Ke romela khoutu e e phepa gompieno. Reele tiro mme a re DIRENG.'
        ]
      },
      kawaii: {
        headlines: [
          'Hiii! ke siametse go thusa! (^_^)',
          'openamer-chan o teng! <3',
          'a re dire khoutu mmogo!! :3',
          'ke letetse thato ya gago~',
          'ke ipaakanyeditse e bile ke itumetse! (>.<)'
        ],
        bodies: [
          'kgomaretsa phoso kgotsa tsela ya faele mme ke tla e baakanya ka bonolo thata. diteko, diphapang, PRs - tsotlhe ka tlhokomelo e e oketsegileng! *sparkle*',
          'mpolelele se o se dirang! ke rata go baakanya khoutu, bathusi ba bannye, le di-repo tse dikgolo tse di tshosang ka go tshwana (>w<)',
          'tsenya phoso, maikaelelo, kgotsa foldara yotlhe. ke tla e phepafatsa ka lorato lo lo tletseng le molaetsa wa commit o o phepa!',
          'tiro e le nngwe ka nako, e dirilwe ka bokgabane! nka dira diteko, ka baakanya difaele, mme ka dira gore repo ya gago e ikutlwe e le mo boikhutso gape <3',
          'dumela kgotsa kgomaretsa stack trace! ga go na tiro e e nnye thata, ga go na repo e e raraganeng thata. re tla e rarolola mmogo!'
        ]
      },
      noir: {
        headlines: [
          'Repo e nngwe, bosigo jo bongwe jwa pula',
          'Khesa e a panya. Le nna ke a panya.',
          'OpenAmer. Motlhotlhomisi wa khoutu.',
          'Bosigo jo bo didimetseng, prompt e e bulegileng',
          'Ga go na kgetse e e nyenyane thata.'
        ],
        bodies: [
          'Mpolelele gore go senyegile eng. Ke tla bala difaele, ke batle ditshupo, mme ke tlogele phapang mo tafoleng ka moso.',
          'O na le phoso. Ke na le bopelotelele le theminale. Bolela kgetse mme ke tla e sebetsa go fitlha e bua.',
          'Pasta tlhatlhobo ya stack, faele e e belaetsang, le alibi. Ke bala fa gare ga mela mme ke boa le boammaaruri.',
          'Phoso nngwe le nngwe e tlogela mola. Nkgonthe repo le tshupo - ke tla e latela, ke e baakanye, mme ke tswale faele.',
          'Phoso ya mongwalo, segfault, le popego e e bolileng yotlhe - nkgonthe dikhi. Ke tla boa le diteko tse di phepa.'
        ]
      },
      philosopher: {
        headlines: [
          'Go kwala khoutu ke go batlisisa. Botsa.',
          'Kharetara e e phatsimang, mogopolo o o bulegileng.',
          'Simolola ka potso e le nngwe.',
          'Sekaseka khoutu, morago o bue.',
          'Repo e e sa sekasekwang ga e tshwanela go tsamaisiwa.'
        ],
        bodies: [
          'Ke bothata bofe bo le fa pele ga gago? Bo tlhalose, mme re tla sekaseka sebopego sa jone, sesosa sa jone, le tharabololo ya jone.',
          'Phoso nngwe le nngwe ke potso e e fitlhegileng. Abelana ya gago; ke tla e bala, ke e akanye, ke bo ke go araba—le go baakanya khoutu.',
          'O eletsa go aga eng, kgotsa go tlhaloganya eng? Ke tla akanya go simolola kwa metheong, ke tseye dikgato, ke bo ke tlhomamisa ka diteko.',
          'Tlhalosa se o batlang go se fitlhelela. Ke se sala morago ka difaele, diteko le ditokomane, ke bo ke bega se ke se boneng mo tseleng.',
          'Abelana tsela, malepa kgotsa molao-motheo. Ke tla sala mabaka morago, ke akantsha phetogo, ke bo ke tlhalosa phetogo nngwe le nngwe.'
        ]
      },
      pirate: {
        headlines: [
          'Hee! Ke ipaakanyeditse go tsamaya mo polokelong ya khoutu',
          'OpenAmer o kwa setulong sa mokgweetsi, arrr',
          'Tiro ke efe, molaodi?',
          'Dikgetse di siame, khiiboto e ipaakantse',
          'Yo ho! Ke emetse ditaelo'
        ],
        bodies: [
          'Bolela se o se tsomang—phoso, karolo e ntšha kgotsa teko e e hutsafaditsweng—mme ke tla e leleka, tsala. Diphetogo ke letlotlo.',
          'Ntlhokomedise dimmapa (khoutu) mme ke tla baakanya mmele wa sekepe, ke huse dikanono (diteko), ke bo ke romela kopo ya phetogo e e phepa.',
          'Tsenya molaetsa wa phoso kgotsa leano, wena lewatle! Ke tla latela motlhala wa phoso mme ke boe ka letlotlo: diteko tse di atlegileng.',
          'Mpolelele koo X e tshwayang teng. Ke bala, ke baakanya, mme ke bea diphetogo ka boitshwaro jwa setlhopha se se siameng, arrr.',
          'Nkgelele phoso, tsela ya setsi sa khoutu, kgotsa kakanyo e e sa tlwaeleghang. Ke tla batlisisa ditokomane mme ke boe ka khoutu e e dirang.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ka kopo, o tlisitse tiro efe?',
          'Reetsa! OpenAmer e siametse.',
          'Dikgang di reng go tswa mo setsing sa khoutu sa gago?',
          'Sethala se siametse, lesupi le a panya.',
          'Bua, mme ke tla dira.'
        ],
        bodies: [
          'Bolela phoso ya gago, faele ya gago, teko ya gago e e lapišitseng, mme ke tla e baakanya ka seatla sa motho yo o ithutileng le phapang e e boammaaruri.',
          'Bolela khoutu e e go tshwenyang. Ke tla e bala, e baakanya, mme ke neele phetolo e e siameng e e phepa.',
          'Neela motseletsele wa diphoso tsa gago kgotsa toro ya gago. Ke tla tsamaya mo difaeleng, ke dira diteko, mme ke bega ka mokgwa o o bonolo.',
          'Tlhalosa maikaelelo a gago, rra kgotsa mme. Dikalana tsa gago di tla phokolelwa, mme diphoso tsa gago di tla ntshiwa mo lefelong.',
          'Mola wa maikaelelo o a lekana. Ke bala, ke baakanya, ke bea diphetogo - mme ke tlogela hisitori ya gago e se na bosula.'
        ]
      },
      surfer: {
        headlines: [
          'Hei tsala, tiro ke eng?',
          'Maqhubu a lebega a phepa, ke ipaakanyeditse go kwala khoutu',
          'Ke iketlile kwa kitsisong',
          'Ke itumetse go thusa, tsala',
          'Maqhubu a tletse, sesupo se a panya'
        ],
        bodies: [
          'Tsenya faele, phoso, kgotsa motseletsele wa diphoso o o boima - ke tla o rarabolola. Diphapang tse di phepa, diteko tse di atlegileng, ga go na go wa.',
          'Kgomaretsa tsela ya repositori ya gago kgotsa phoso e e go tshwenyang. Re tla tsena, re e baakanye, re tswa. Go bonolo.',
          'Mpolelele mokgwa: karolo e ntšha, peakanyo ya khoutu, baakanyo ya potlako. Ke tla dira diteko, ke romela phetolo, mme ke e boloke e phuthologile, tsala.',
          'Phoso e kgolo? Phoso e nnye ya mongwalo? Go kwala sešwa gootlhe? Ntshupetse fela. Nna ke dira khoutu; wena iketlele ka dikomiti tse di monate.',
          'Naya tiro leina, re tsamaye. Ke bala, ke baakanya, ke dira diteko, mme ke tlogela komiti e e phuthologileng go feta patrolo ya mesong.'
        ]
      },
      teacher: {
        headlines: [
          'Thuto e simolotse',
          'Re tla ithuta eng gompieno?',
          'Ke ipaakanyetse go go kaela',
          'Tlisa potso',
          'A re simololeng ka metheo'
        ],
        bodies: [
          'Botsa ka faele, kgopolo, kgotsa phoso epe. Ke tla tlhalosa lebaka, e seng fela tharabololo, mme ke bontshe sekai se se dirilweng.',
          'Kgomaretsa khoutu ya go e sekaseka, phoso ya go e rarabolola, kgotsa kgopolo ya go e tlhalosa. Ke tla go kaela kgato ka kgato.',
          'Abelana ka bothata. Ke tla bo kgaola ka dikarolo, ke tlhalose karolo nngwe le nngwe, mme ke go tlogele o kgona go rarabolola o o latelang o le nosi.',
          'Re tla bala khoutu mmogo, re bone motswedi wa bothata, mme re age mokgwa wa go akanya o o ka o dirisang gape nakong e e tlang.',
          'Bolela setlhogo kgotsa kgomaretsa sekarolwana. Lebela ditlhaloso, ditshwantsho ka mafoko, le dika tsa go ikatisa.'
        ]
      },
      technical: {
        headlines: [
          'Shell e tsentswe. E emetse tsenyo.',
          'Potoloho ya moemedi e khutletse.',
          'E ipaakanyetse go romelwa',
          'Stdin e butswe',
          'Ditlhopha di ithutlwa'
        ],
        bodies: [
          'Nang tsela ya repo, tlhahlobo e e palang, kgotsa trace ya stack. Ditlhopha: fs, git, exec, search, patch, http.',
          'Romela prompt go tshwanelletsa ditlhopha. E tsenya tshegetso mo diphetoho tsa faele e e ngata, tlhahlobo, git, le fetola web.',
          'Kea tsenya tiro. Ke tla rulaganya, go bula ditlhopha, go netefatsa kgolo. Log di tsenya mo go tsenya; diffs di buwa pele go dirwa.',
          'E amogela puo ya tlhagololo kgotsa ditaelo tsa go rulaganya. Tsela e e tlwaelegileng: bala -> rulaganya -> patch -> tlhahlobo -> tlhagiso.',
          'filesystem, terminal, git, browser, search. Naga phetoho; ke buwa diffs le kgolo ya tlhahlobo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ke le mo go thusa!',
          'openamer-san o le mo go lebelela',
          '*ditlhabololo tsa keyboard e e nnyane*',
          'Re tla lokisa dilo ka kopano!',
          'Re le mo go go lebelela!'
        ],
        bodies: [
          'Kopa faele e e palang kgotsa goaw~ ke bala, patch, le tlhahlobo, aww le ditlhabololo di nnyane mo diff owo',
          'Bua ka mosebetsi, ga se mo go se le boikemisetso, ke kgopola diphetho tsa tshebediso le diphetoho tsa go fetola, nyuu~',
          'Fetola molaetsa wa gago! Ke tla batla phatlalatso, ke e lokisa, mme ke tla kopanya setlhopha sa dipatlisiso tse monate morago ga me owo',
          'Naya leina la wepo kgotsa le buggo mme ke tla e tlhokomela uwu. Gwr ka code e e botoka, e e monate go wena~',
          'Ke kgona go dira dipatlisiso, go editfa faele, le go bula pwease-wook PRs. Fela o re mo, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Rea tsenya eng kajeno?',
        'O na le eng mo mo?',
        'OpenAmer e tshwanetse go bona eng?',
        'Re tshwanetse go simolola kae?',
        'Eng e tlhokang tlhokomelo?'
      ],
      bodies: [
        'Romela bug, branch, lenaneo, kgotsa kgopolo e e lekaneng. Ke tla sekaseka repo mme ke e fetole mo go tshwanelo ya latlhe.',
        'Tsamaya code, potso, kgotsa karolo e e tsitsitseng. Ke tla bala sepepele pele ga ke dira diphetogo.',
        'Romela mosebetsi, tsela e e palang, kgotsa lenaneo le le le lengwe. Ke tla thusa go le fetola go dira.',
        'Tlisa bothata, maikaelelo, kana faele. Ke tla tlhatlhoba pele mme kgato e e latelang e nne e e rileng.',
        'Romela kontekste e o nang le yone. Ke tla thusa go e rulaganya go nna leano kana paakanyo.'
      ]
    },
    personaMode: {
      headlines: [
        'Mokgwa wa ${label} o butswe. Re tshwanetse go dira eng?',
        '${label} OpenAmer e tlhoka go bona eng?',
        'Mokgwa wa ${label} o siametse.',
        '${label} OpenAmer e tshwanetse go rarabolola eng?',
        'Re tshwanetse go simolola kae?'
      ],
      bodies: [
        'Romela tiro, faele, kana mogopolo o o sa tlhomamang. Ke tla dirisa lentswe la gago le le beakantsweng mme ke boloke tiro e ikaegile mo repo eno.',
        'Tlisa kontekste kana karolo e e tshwetseng. Ke tla ikamanya le semelo sa gago se se beakantsweng.',
        'Romela bothata, faele, kana mogopolo. Ke tla latela semelo se o se beakantsweng.',
        'Tsenya tiro fano. Ke tla boloka tiro e ikaegile mo repo.',
        'Nneela kontekste mme ke tla araba ka mokgwa wa ${label}.'
      ]
    }
  }
})
