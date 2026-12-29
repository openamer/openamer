import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sg = defineLocale({
  settings: {
    toolsets: {
      noProviderOptions:
        'A yeke na âoption tî fournisseur pëpe na outil sô — zîa nî tî sâra kua na configuration tî mo sô a yeke andâ.',
      noProviders: 'A yeke na fournisseur pëpe tî outil sô fadësô.',
      ready: 'Prêt',
      needsSignIn: 'Konëktêngö a hînga',
      needsSetup: 'Configuration a hînga',
      openamerIncluded: 'A yeke na yâ tî abonnement tî OpenAmer — konëktê na portail tî OpenAmer tî zîa nî na lege.',
      openamerAuthNeededTitle: 'Konëktê na portail tî OpenAmer',
      openamerAuthSignIn: 'Konëktê',
      openamerAuthDoneTitle: 'Portail OpenAmer connecté',
      openamerAuthDoneMessage: 'Vos serveurs de souscription sont maintenant actifs.',
      openamerAuthFailed: 'Konëktêngö a sara faute',
      noApiKeyRequired: 'A hînga na clé tî API pëpe.',
      postSetupInstalledHint: 'Installé. Re-exécutez la configuration uniquement si quelque chose est cassé.',
      postSetupRun: 'Exécutez la configuration',
      postSetupRerun: 'Re-exécutez la configuration',
      postSetupInstalled: 'Installé',
      postSetupRunning: 'Installation…',
      postSetupStarting: 'Démarrage…',
      postSetupCompleteTitle: 'Configuration terminée',
      postSetupErrorTitle: 'Configuration a hunzi na âfaute',
      webCapabilityUnset: 'non défini',
      webUseForSearch: 'Tî gïngö',
      webUseForExtract: 'Tî zîngö nî',
      webUsedForSearch: 'Serveur de recherche',
      webUsedForExtract: "Serveur d'extraction",
      loadingModels: 'A yeke kâi catalogue tî âmodèle…',
      modelSectionTitle: 'Modèle',
      modelInUse: 'Utilisé',
      modelDefault: 'par défaut',
      modelInactiveHint: 'Soro backend sô kôzo tî sanza modèle tî lo.',
      modelSelectedTitle: 'Modèle sô a soro',
      terminalBackend: {
        sectionTitle: "Backend d'exécution",
        loading: "Vérification des backends d'exécution…",
        failedLoad: 'Échec du chargement des backends terminaux',
        ready: 'Prêt',
        needsSetup: 'Configuration a hînga',
        unavailable: 'Indisponible',
        inUse: 'Utilisé',
        selectedTitle: 'Backend sélectionné',
        needsSetupHint:
          "Mo lingbi tî soro backend sô fadësô — âcommande ayeke sâra kua pëpe jusqu'à configuration a hunzi.",
        selectedMessage: backend =>
          `Âcommande tî terminal a sara kua fadë na ${backend}. A sara kua na âsession ya sï.`,
        failedSelect: backend => `Soröngö ${backend} a buba`
      },
      loadingConfig: 'A yeke müngö configuration',
      savedTitle: 'A bata credential',
      savedMessage: key => `A lëkë ${key}.`,
      removedTitle: 'A zî credential',
      removedMessage: key => `A zî ${key}.`,
      failedSave: key => `Zïängö ${key} a buba`,
      failedRemove: key => `Zïngö ${key} a buba`,
      failedReveal: key => `Fängö ${key} a buba`,
      removeConfirm: key => `Zî ${key} na yâ tî .env?`,
      set: 'Zîa',
      notSet: 'A zîa pepe',
      selectedTitle: 'A soro wamüngö',
      selectedMessage: provider => `${provider} a yeke kua fadë.`,
      failedSelect: provider => `Soröngö ${provider} a buba`,
      failedLoad: 'Müngö config tî outil a buba',
      openamerAuthNeededMessage: provider => `A bata ${provider} me a kôzo pepe juska mo sü mabôko na OpenAmer Portal.`,
      postSetupHint: step =>
        `Backend sô a lingbi installation ôko (${step}). A sara kua na machine sô — a lingbi âminute ndurü.`,
      postSetupCompleteMessage: step => `A lëkë ${step}.`,
      postSetupErrorMessage: step => `Bâ log tî ${step}.`,
      postSetupFailed: step => `Särängö setup tî ${step} a buba`,
      webSearchActive: backend => `Gi: ${backend}`,
      webExtractActive: backend => `Zî: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} a sara kua fadë na web ${capability}.`,
      failedSelectCapability: provider => `Zïängö ${provider} a buba`,
      modelCount: count => `${count} modêle${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} a sara kua na âsession ya sï.`,
      failedSelectModel: model => `Soröngö ${model} a buba`
    },
    appearance: {
      pet: {
        intro:
          'Mû masikoti petdex ti yâ vidéo so a luti ndö application, a yeke kîri ti bâa ye OpenAmer a yeke sara — a kpë tango a yeke sara kusala, a sara ngombâ na nzönî, a sara mawa na fôte.',
        restartHint:
          'Nyama a hînga lëndë kîri — application so a yeke kôzo na nguê ti so a zîa ndâ ti ye so pëpe. Kâi na OpenAmer, zîa kîri, kôzo gï na lâti so.',
        on: 'Aktif',
        off: 'Aktif pëpe',
        scaleTitle: 'Taille',
        scaleDesc: 'Lëndë taille ti masikoti so a luti ndö. A yeke sara ndâ ndo kûê bîanî.',
        roamTitle: 'Gï',
        roamDesc: 'Zîa nyama ti gï na yâ fenêt lo wande tango lo yeke pëpe.',
        chooseTitle: 'Soro nyama',
        chooseDesc: 'Tî soro môlengê, a yeke zîa lo (ka a hînga) na a yeke zîa lo aktif.',
        searchPlaceholder: 'Wara nyama…',
        unreachable: 'A wara galerie petdex pëpe. Bâa connexion ti mo, kôzo zîa kîri na page so.',
        installedTag: 'a zîa',
        generatedTag: 'a sara',
        deleteBody: 'Ye so a yeke kâi nyama kôzo, a lingbi pëpe ti zîa lo kîri.',
        deleteConfirm: 'Kâi',
        renameTitle: 'Lëndë iri ti nyama',
        renamePlaceholder: 'Iri ti nyama ti mo',
        renameSave: 'Zîa',
        noneAvailable: 'Nyama a yeke pëpe ti aktif fadë.',
        turnOnFailed: 'A lingbi pëpe ti zîa nyama aktif.',
        turnOffFailed: 'A lingbi pëpe ti zîa nyama aktif pëpe.',
        title: 'Nyama',
        noMatch: query => `Nyama ôko a lëngbi na “${query}” pepe.`,
        countCapped: (cap, total) => `A fa ${cap} na yâ tî ${total} — sü tënë tî kêtê nî.`,
        count: n => `${n} nyama${n === 1 ? '' : 's'}.`,
        uninstall: name => `Zî ${name}`,
        delete: name => `Zî ${name}`,
        deleteTitle: name => `Zî ${name}?`,
        rename: name => `Sanza iri tî ${name}`,
        exportPet: name => `Zî ${name} na gbe`,
        adoptFailed: slug => `A lingbi tî mû ${slug} pepe`,
        uninstallFailed: slug => `A lingbi tî zî ${slug} pepe`,
        renameFailed: slug => `A lingbi tî sanza iri tî ${slug} pepe`,
        exportFailed: slug => `A lingbi tî zî ${slug} na gbe pepe`
      },
      title: 'Lêgë tî lê',
      intro: 'Âye sô a yeke gï tî desktop. Mode a kânga zängö; têma a kânga palette tî lê na mbängö tî discussion.',
      colorMode: 'Mode tî kôlô',
      colorModeDesc: 'Soro mode sô a kânga, wala zîa OpenAmer tî tara ndâ tî système tî mo.',
      toolViewTitle: 'Lê tî âappel tî outil',
      toolViewDesc: 'Product a zî na lê âpayload tî outil; Technical a fa âentrée/sortie kûê.',
      uiScaleTitle: 'Taille tî UI',
      uiScaleDesc: (percent: number) =>
        `A sanza taille tî âtënë na âcontrôle na yâ tî app kûê. Cmd/Ctrl na +, - na 0 a sara kua ndönî. Fadë: ${percent}%.`,
      translucencyTitle: 'Fenêtre sô a bâ na yâ',
      translucencyDesc: 'Bâ desktop tî mo na yâ tî fenêtre kûê. Gï na macOS na Windows.',
      backdropTitle: 'Ndâ tî lê tî discussion',
      backdropDesc: 'Ata sô a yeke na pekô tî discussion, a yeke vuko ndurü.',
      embedsTitle: 'Âembed na yâ tî tënë',
      embedsDesc:
        'Âtara tî nzönî a mû na âsite tî mbênî zo (YouTube, X, …). Ask a fa ndo tî küi juska mo zîa lêgë tî ôko na ôko; Always a mû âla ndëndë; Off a bata âlien tî ndâ.',
      embedsAsk: 'Hûnda',
      embedsAlways: 'Lâkûê',
      embedsOff: 'A zîa pepe',
      embedsReset: (count: number) => `Dîko ${count} ${count === 1 ? 'service' : 'services'} sô a zîa lêgë`,
      product: 'Yê',
      productDesc: 'Särängö kua tî outil sô a yeke nzönî tî bâ na ândâ tî ndurü.',
      technical: 'Teknik',
      technicalDesc: 'Zîa na yâ âargument/résultat tî outil tî ndâ na ândâ tî gbe.',
      themeTitle: 'Têma',
      themeDesc: 'Gï âpalette tî desktop. A zîa mode sô a soro na ndö.',
      themeProfileNote: profile => `A bata nî tî profil ${profile} — profil ôko na ôko a bata têma tî lo.`,
      installTitle: 'Lëkë na VS Code',
      installDesc:
        'Zîa id tî extension tî Marketplace (ndâ: dracula-theme.theme-dracula) tî sanza têma tî kôlô tî nî na palette tî desktop.',
      installPlaceholder: 'zo-tî-sigî-na-mbeti.yê-tî-zêré',
      installButton: 'Lëkë',
      installing: 'A yeke lëkëngö…',
      installError: 'Lëkëngö têma sô a buba.',
      installed: name => `A lëkë “${name}”.`,
      removeTheme: 'Zî têma',
      importedBadge: 'A mû na yâ',
      themeDescriptions: {
        cyberpunk: 'Vert neon na noir — matrix terminal',
        ember: 'Crimson na bronze — forge vibes',
        midnight: 'Bleu-violet na accent ti kôni',
        mono: 'Grayscale — minimal na focus',
        openamer: 'Glass neutrals na accent bleu ti OpenAmer',
        'openamer-2026': 'Nzapö ngre, nkä ndé, kompozitör pilö — standard 2026',
        slate: 'Bleü ardoise frë — nzapö developër aï kondza',
        'openamer-2027': 'Kanva tî papye na ndâ, vundü tî obsidienne, sinyäli mokpä tî blö — standa tî 2027'
      },
      themeSearchPlaceholder: 'Tambüsa nzapö sö na nde VS Code Marketplace…',
      themeMarketplaceTag: 'Aka na nde VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Ordinateur',
      versionUnavailable: 'Version a yeke pëpe',
      updates: 'Lëndë',
      checkNow: 'Bâa fadë',
      checking: 'A yeke bâa…',
      seeWhatsNew: 'Bâa ye ti fin',
      updateNow: 'Lëndë fadë',
      releaseNotes: 'Ndâ ti lëndë',
      onLatest: 'Mo yeke na version ti fin.',
      installing: 'Mise à jour a yeke zîa fadë.',
      cantUpdate: 'Bâtî so a lingbi pëpe ti lëndë lo na yâ application.',
      cantReach: 'A wara serveur ti lëndë pëpe.',
      tapCheck: 'Tîa « Bâa fadë » ti wara lëndë.',
      justNowSuffix: '· fadë',
      automaticUpdates: 'Lëndë otomatik',
      automaticUpdatesDesc: 'OpenAmer a yeke bâa lëndë otomatik na yâ ndâ, a yeke fa na mo tango môlengê a yeke lâko.',
      never: 'pëpe',
      justNow: 'fadë',
      version: value => `Lïngbïngö ${value}`,
      updateReady: count => `Lëkëngö ya sï a yeke lëngbi (${count} sanzängö${count === 1 ? '' : 's'} a yeke na yâ).`,
      lastChecked: age => `A bâ nî ${age}`,
      branchCommit: (branch, commit) => `Lêgë ${branch} · Sû ${commit}`,
      minAgo: count => `${count} min a hön`,
      hoursAgo: count => `${count} heure a hön`,
      daysAgo: count => `${count} lâ a hön`
    },
    gateway: {
      modeTitle: 'Lêgë tî bûngbi',
      localTitle: 'Lêgë tî yâ tî masïni',
      localDesc: 'Kôzo OpenAmer backend tî mo ôko na localhost. Sô lêgë tî kôzo, a sâra kua sânï na gbâ tî gbängö.',
      inheritTitle: 'Sâra na lêgë tî kôzo',
      inheritDesc: 'Zî zïa ndö tî profil sô, na sâra na bûngbi tî kôzo.',
      remoteTitle: 'Lêgë tî yângâ',
      remoteDesc: 'Bûngbi shell tî desktop sô na OpenAmer backend tî yângâ.',
      remoteAuthHint:
        'Âlêgë tî hébergement a sâra na OAuth wala ïrï tî lë na mot de passe; âlêgë tî lo ôko a lîngbi tî sâra na token tî session.',
      cloudDesc: 'Dï na yâ tî OpenAmer Cloud ôko, na soro ôko na âwasála tî konti tî mo — a yeke pëpe na URL tî zïa.',
      cloudSignIn: 'Dï na yâ tî OpenAmer Cloud',
      cloudSignedIn: 'A dï na yâ tî OpenAmer Cloud',
      cloudNeedsSignIn: 'Dï na yâ tî OpenAmer Cloud tî bâa âwasála tî konti tî mo.',
      cloudSignedInDesc: 'Mo dï na yâ. Soro wasála na gbâ; session a kiri nzönî lo ôko.',
      cloudAgentsTitle: 'Âwasála tî mo',
      cloudOrgPickerTitle: 'Soro bûngbi',
      cloudOrgSelect: 'Soro',
      cloudOrgChange: 'Gbïan bûngbi',
      cloudLoadingAgents: 'A yeke kânga âwasála tî mo…',
      cloudNoAgents: {
        before: 'A bâa pëpe âwasála na konti sô. Sâra ôko na yâ tî',
        linkText: 'portal tî OpenAmer',
        after: ', na pekô ni kiri.'
      },
      cloudRefresh: 'Kiri',
      cloudConnect: 'Bûngbi',
      cloudConnecting: 'A yeke bûngbi…',
      cloudDiscoverFailed: 'A lîngbi pëpe tî kânga âwasála tî OpenAmer Cloud tî mo',
      cloudConnectFailed: 'A lîngbi pëpe tî bûngbi na wasála sô',
      cloudSignInFailed: 'Dï na yâ tî OpenAmer Cloud a lîngbi pëpe',
      cloudSignedOutTitle: 'A sïgï na yâ tî OpenAmer Cloud',
      cloudSignedOutMessage: 'A zî session tî OpenAmer Cloud.',
      cloudConnectedTitle: 'A bûngbi',
      cloudConnectedPill: 'A bûngbi',
      cloudAgentProvisioning: 'A yeke sâra ndâ…',
      remoteUrlTitle: 'URL tî yângâ',
      remoteUrlDesc: 'URL tî ndâ tî backend tî dashboard tî yângâ. A yeke mä âpréfixe tî lêgë, ndâlê /openamer.',
      probing: 'A yeke bâa lêgë tî hônde tî lêgë sô…',
      probeError: 'A lîngbi pëpe tî töndï na lêgë sô fadë. Bâa URL — lêgë tî hônde a yeke bâa na pekô tî kiri tî lo.',
      signedIn: 'A dï na yâ',
      signIn: 'Dï na yâ',
      loading: 'A yeke müngö âmbängö tî gateway...',
      unavailableTitle: 'Âmbängö tî gateway a yeke pepe',
      unavailableDesc: 'Pont IPC tî desktop a fa âmbängö tî gateway pepe.',
      title: 'Kangbïngö na gateway',
      envOverride: 'env a sanza nî',
      intro:
        'OpenAmer Desktop a kôzo gateway tî ndo tî lo ndëndë. Sära kua na gateway tî yongo tongana mo yê tî zîa app sô tî kânga backend tî OpenAmer sô a yeke kua awe na machine mbênî wala na gbe tî proxy sô a zîa kôlï. Soro profil ôko na gbe tî mû ndo tî yongo tî lo.',
      appliesTo: 'A sara kua tî',
      allProfiles: 'Âprofil kûê',
      defaultConnection: 'Kangbïngö tî ndâ tî âprofil kûê sô a yeke na sanzängö tî lo pepe.',
      profileConnection: profile =>
        `Kangbïngö sô a sara kua gï tongana “${profile}” a yeke profil tî kua. Soro Sära kua na gateway tî ndâ tî zî sanzängö tî lo.`,
      envOverrideTitle: 'Âvariable tî environnement a yeke kânga session tî desktop sô.',
      envOverrideDesc:
        'Zî OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN tî sara kua na mbängö sô a bata na gbe.',
      cloudTitle: 'Kùndù tî OpenAmer',
      cloudSignInTitle: 'Kùndù tî OpenAmer',
      cloudOrgRole: role => `Rôle: ${role}`,
      cloudConnectedTo: name => `A kangbi na ${name}.`,
      cloudStatusLabel: status => `Statut: ${status}`,
      signOut: 'Zî mabôko',
      signInWith: provider => `Sü mabôko na ${provider}`,
      authTitle: 'Sü mabôko',
      authSignedInPassword:
        'Gateway sô a sara kua na iri tî zo na mot de passe. Mo sü mabôko awe; session a dîko lê ndëndë.',
      authSignedInOauth: 'Gateway sô a sara kua na OAuth. Mo sü mabôko awe; session a dîko lê ndëndë.',
      authNeedsPassword:
        'Gateway sô a sara kua na iri tî zo na mot de passe. Sü mabôko tî zîa lêgë na app tî desktop sô.',
      authNeedsOauth: provider =>
        `Gateway sô a sara kua na OAuth. Sü mabôko na ${provider} tî zîa lêgë na app tî desktop sô.`,
      tokenTitle: 'Token tî session',
      tokenDesc:
        'Token tî session tî dashboard sô a sara kua na nî tî REST na WebSocket. Zîa nî sô pepe tî bata token sô a bata awe.',
      existingToken: value => `Token sô a yeke dä ${value}`,
      savedToken: 'a bata',
      pasteSessionToken: 'Zîa token tî session',
      testRemote: 'Tara yongo',
      saveForRestart: 'Zîa tî dïköngö tî pekô',
      saveAndReconnect: 'Zîa na kangbi ndönî',
      diagnostics: 'Diagnostic',
      diagnosticsDesc:
        'Fa desktop.log na gestionnaire tî âfichier tî mo — a yeke nzönî tongana gateway a lingbi tî kôzo pepe.',
      openLogs: 'Bata âlog',
      incompleteTitle: 'Gateway tî yongo a sï pepe',
      incompleteSignIn: 'Sü URL tî yongo na sü mabôko kôzo tî sanza na yongo.',
      incompleteToken: 'Sü URL tî yongo na token tî session kôzo tî sanza na yongo.',
      incompleteSignInTest: 'Sü URL tî yongo na sü mabôko kôzo tî tara.',
      incompleteTokenTest: 'Sü URL tî yongo na token tî session kôzo tî tara.',
      enterUrlFirst: 'Sü URL tî yongo kôzo.',
      restartingTitle: 'Kangbïngö tî gateway a dîko',
      savedTitle: 'A bata âmbängö tî gateway',
      restartingMessage: 'OpenAmer Desktop a kangbi ndönî na âmbängö sô a bata — shell a bata lê tî lo.',
      savedMessage: 'A bata nî tî dïköngö tî pekô.',
      connectedTo: (baseUrl, version) => `A kangbi na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway tî yongo a wara',
      signedOutTitle: 'Mo zî mabôko awe',
      signedOutMessage: 'A zî session tî gateway tî yongo.',
      failedLoad: 'Müngö âmbängö tî gateway a buba',
      signInFailed: 'Sü mabôko a buba',
      signOutFailed: 'Zïngö mabôko a buba',
      testFailed: 'Tara tî gateway tî yongo a buba',
      applyFailed: 'A lingbi tî sära âmbängö tî gateway pepe',
      saveFailed: 'A lingbi tî zîa âmbängö tî gateway pepe',
      sshTitle: 'Kangbi na SSH',
      sshDesc:
        'A kôzo OpenAmer na yongo na SSH na a mû nî na app sô na yâ tî tunnel — ye ôko tî kôzo wala tî fa pepe. A lingbi lêgë tî SSH na clé sô a yeke kua na host.',
      sshTrustHint: 'A zîa kôlï na clé tî host sô a fa kôzo; tongana a sanza nî na pekô, a kânga kûê.',
      sshHostTitle: '主机',
      sshHostDesc: 'user@host, wala alias tî Host na ~/.ssh/config.',
      sshHostPick: 'Soro host ôko…',
      sshHostPickTitle: '主机',
      sshHostPickDesc: 'Alias tî Host na ~/.ssh/config, wala Custom tî sü ôko.',
      sshHostCustom: 'Custom (sü na mabôko)…',
      sshUserTitle: 'Iri tî zo',
      sshUserDesc: 'Sô a zîa pepe = ~/.ssh/config wala zo tî mo tî fadë.',
      sshUserPlaceholder: 'na ~/.ssh/config',
      sshPortTitle: '端口',
      sshPortDesc: 'Sô a zîa pepe = 22 wala port tî ~/.ssh/config.',
      sshKeyTitle: 'Fichier tî identité',
      sshKeyDesc: 'Lêgë tî clé privé. Sô a zîa pepe = ssh-agent wala ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Lêgë tî OpenAmer (a lingbi pepe)',
      sshOpenAmerPathDesc: 'Lêgë kûê tî binaire openamer tî yongo. Sô a zîa pepe = a gi ndëndë.',
      sshOpenAmerPathPlaceholder: 'a gi ndëndë',
      sshTestConnection: 'Tara SSH',
      sshConnect: 'Kangbi',
      sshButtonsHint: 'Zîa a sara kua na kôzo tî pekô. Kangbi a kangbi ndönî fadë.',
      sshReachable: (host, platform) => `A wara: ${host} (${platform}) — a bâ OpenAmer`,
      sshIncompleteHost: 'Sü host tî SSH kôzo tî kangbi.',
      sshErrUnreachable: 'A lingbi tî wara host sô na SSH pepe. Bâ host, port, na réseau tî mo.',
      sshErrAuth:
        'Sü mabôko tî SSH a buba. Mû clé tî mo na ssh-agent (ssh-add) wala zîa IdentityFile na ~/.ssh/config — OpenAmer a sara ssh pepe na hûnda.',
      sshErrHostKey:
        'Clé tî host a SANZA awe bandä kangbïngö tî mo tî pekô. Bâ andâa a lingbi nî, na pekô sara ssh-keygen -R <host> na kangbi ndönî.',
      sshErrNotInstalled:
        'A lëkë installation tî OpenAmer na host tî yongo pepe. Lëkë nî la (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) wala zîa lêgë tî OpenAmer.',
      sshErrPlatform:
        'Plateforme tî yongo sô a yeke pepe. Mode SSH tî OpenAmer Desktop a sara kua na host tî Linux, macOS, na Windows.',
      sshErrTimeout: 'Kangbïngö tî SSH a hön tongo. Host a lingbi tî wara pepe wala a yeke na längö.',
      sshErrUpdateRequired: 'Lëkë OpenAmer na host tî yongo kôzo tî kangbi na SSH tî Desktop.',
      sshErrUnknown: 'Kangbïngö tî SSH a buba.'
    },
    mcp: {
      reloadFailed: 'MCP kîri zîa akasa',
      savedTitle: 'Sɛvɛrɛ MCP abata',
      newServer: 'Sɛvɛrɛ finî',
      reload: 'Kîri zîa MCP',
      reloading: 'Na kîri zîa...',
      emptyTitle: 'Sɛvɛrɛ MCP pëpe',
      emptyDesc: 'Zîa sɛvɛrɛ stdio wala HTTP tî fa yê tî MCP.',
      disabled: 'A kânga',
      editServer: 'Sö sɛvɛrɛ',
      name: 'Irî',
      serverJson: 'JSON tî sɛvɛrɛ',
      remove: 'Zî',
      saveServer: 'Bata sɛvɛrɛ',
      test: 'Tandä kïtï',
      testing: 'Na tandä...',
      testFailed: 'Kïtï akasa',
      tabServers: 'Sɛvɛrɛ',
      tabCatalog: 'Katalogi',
      catalogLoading: 'Na zîa katalogi MCP...',
      catalogLoadFailed: 'Katalogi MCP akasa na zîa',
      catalogEmpty: 'Yê na katalogi pëpe.',
      catalogInstalled: 'A lü',
      catalogEnabled: 'A zîa',
      catalogNeedsInstall: 'Hînga lë',
      catalogInstall: 'Lü',
      catalogInstalling: 'Na lü...',
      catalogEnvRequired: 'Zîa yê sô hînga na yâ kôzo tî lü.',
      statusConnecting: 'Na kïtï…',
      statusNeedsAuth: 'Hînga sọngö',
      statusError: 'Kasa',
      statusOff: 'Kânga',
      allServers: 'Sɛvɛrɛ kûê',
      authenticatedTitle: 'A sọngö',
      waitingForBrowser: 'Na küé tî burazɛrɛ…',
      authenticate: 'Sọngö',
      unsavedConnect: 'Abata pëpe — bata mcp.json tî kïtï.',
      noOutput: 'Lô pëpe.',
      loading: 'A yeke müngö âsêrvêre MCP...',
      failedLoad: 'Müngö config tî MCP a buba',
      nameRequiredTitle: 'A lingbi iri',
      nameRequiredMessage: 'Mû clé tî config na sêrvêre MCP sô.',
      objectRequired: 'Config tî sêrvêre a lingbi tî yeke object JSON',
      invalidJson: 'JSON tî MCP a lëngbi pepe',
      saveFailed: 'Zïängö a buba',
      removeFailed: 'Zïngö a buba',
      gatewayUnavailableTitle: 'Gateway a yeke pepe',
      gatewayUnavailableMessage: 'Kangbi gateway ndönî kôzo tî mû MCP ndönî.',
      reloadedTitle: 'A mû âoutil MCP ndönî',
      reloadedMessage: 'Âschema ya sï tî outil a sara kua na âmbâgë tî kua ya sï.',
      savedMessage: name => `${name} a sara kua na pekô tî müngö MCP ndönî.`,
      testOk: count => `A kangbi — ${count} outil${count === 1 ? '' : 's'} a yeke dä`,
      enableServer: name => `Zîa ${name}`,
      disableServer: name => `Zîa ${name} pepe`,
      serverEnabled: name => `A zîa ${name} — a sara kua na âsession ya sï.`,
      serverDisabled: name => `A zîa ${name} pepe — a sara kua na âsession ya sï.`,
      toggleFailed: name => `Sanzängö ${name} a buba`,
      catalogInstallStarted: name => `A yeke lëkëngö ${name}... a sara kua na âsession ya sï tongana a sara awe.`,
      catalogInstallFailed: name => `Lëkëngö ${name} a buba`,
      catalogEnvPrompt: name => `${name} a lingbi âcredential`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} a zîa`,
      authenticatedMessage: (server, count) => `${server}: ${count} outil`,
      enableTool: tool => `Zîa ${tool}`,
      disableTool: tool => `Zîa ${tool} pepe`
    },
    model: {
      loading: 'Na zîa lege tî modɛlɛ...',
      appliesDesc: 'Asara na sɛsiɔ̃ finî. Zîa sô tî modɛlɛ na ndo tî sü tî kîri zîa lisɔrɔ sô ayeke.',
      provider: 'Mû yê',
      model: 'Modêle',
      applying: 'A yeke särängö...',
      defaultsLabel: 'Ândâ',
      reasoning: 'Bängö ndâ',
      reasoningOff: 'A zîa pepe',
      defaultsFailed: 'Zïängö ândâ tî modêle a buba',
      auxiliaryTitle: 'Âmodêle tî mabôko',
      resetAllToMain: 'Dîko kûê na modêle tî ndâ',
      auxiliaryDesc:
        'Âkua tî mabôko a sara kua na modêle tî ndâ ndëndë. Zîa modêle tî lo mveni na kua ôko tî sanza nî.',
      setToMain: 'Zîa na tî ndâ',
      change: 'Sanza',
      autoUseMain: 'auto · sara kua na modêle tî ndâ',
      providerDefault: '(ndâ tî wamüngö)',
      fallbackAdd: 'Mû modêle tî pekô',
      fallbackEmpty: 'Modêle tî pekô a yeke pepe — a sara kua na modêle tî ndâ gï tongana a buba pepe.',
      notInCatalog: 'a yeke na liste tî modêle tî wamüngö sô pepe — âappel a lingbi tî gue na mbênî.',
      tasks: {
        vision: {
          label: 'Bängö',
          hint: 'Bängö tî ata'
        },
        web_extract: {
          label: 'Zïngö tënë na web',
          hint: 'Ndurü tî page'
        },
        compression: {
          label: 'Kânga na kêtê',
          hint: 'Kânga contexte'
        },
        skills_hub: {
          label: 'Hub tî âcompétence',
          hint: 'Gïngö compétence'
        },
        approval: {
          label: 'Zïängö mabôko',
          hint: 'Zîa mabôko ndëndë na ndâ'
        },
        mcp: {
          label: 'MCP',
          hint: 'Lêgë tî âoutil MCP'
        },
        title_generation: {
          label: 'Särängö titre',
          hint: 'Âtitre tî âsession'
        },
        curator: {
          label: 'Wabata',
          hint: 'Bängö kua tî âcompétence'
        }
      },
      moaDesc:
        'Sambüsa prese ma mokö na modèl dërö mofoma Mixture of Agents. Möndör aï modèl aï kozi — aï tambüsa pasi dö ngbö toolö na këbë run cost aï bïlë na mofoma aï.',
      staleAux: (count, names, provider) =>
        `${count} mosala mokö${count === 1 ? '' : 's'} (${names}) kozi hini na ${provider}, këbë modèl mökö sö.`,
      otherProviders: 'mofoma mokö',
      setDefault: 'Kambüsa defa',
      addPreset: 'Kambüsa prese',
      addReference: 'Kambüsa modèl referansi',
      aggregator: 'Möndör'
    },
    closeSettings: 'Kânga âmbängö',
    exportConfig: 'Zî config na gbe',
    importConfig: 'Mû config na yâ',
    resetToDefaults: 'Dîko na ndâ',
    resetConfirm: 'Dîko âmbängö kûê na ndâ tî OpenAmer?',
    exportFailed: 'Zïngö na gbe a buba',
    resetFailed: 'Dïköngö a buba',
    nav: {
      providers: 'Âwamüngö',
      providerAccounts: 'Âcompte',
      providerApiKeys: 'Âclé API',
      providerCustomEndpoints: 'ÂEndpoint tî mo',
      gateway: '网关',
      apiKeys: 'Âoutil & âclé',
      keybinds: 'Âlêgë tî clavier',
      keysTools: 'Âoutil',
      keysSettings: 'Âmbängö',
      mcp: 'MCP',
      archivedChats: 'Âdiscussion sô a bata na yâ',
      about: 'Na ndö',
      billing: 'Facturation',
      notifications: 'Âtënë tî hînga',
      plugins: 'Âplugin',
      groups: {
        chat: 'Lisolo & ndondo',
        connect: 'Accès & clés',
        behavior: 'Comportement',
        surface: 'Interfase',
        system: 'Système'
      },
      appearanceViews: {
        display: 'Affichage',
        language: 'Lengua',
        pet: 'Compagnon',
        theme: 'Thème'
      },
      modelViews: {
        main: 'Modèle principal',
        fallback: 'Modèles de secours',
        auxiliary: 'Modèles auxiliaires',
        subagents: 'Sous-agents',
        moa: "Mélange d'agents"
      }
    },
    plugins: {
      title: 'Âplugin tî desktop',
      blurb:
        'Âextension UI sô a mû na yâ tî app sô — a yeke na yâ tî build, wala a zîa na kôdörö desktop-plugins (na yâ tî âsô OpenAmer a sü). Kânga ôko a zî plugin na yâ tî kua fadë, a sara nî na pekô tî dïköngö kûê.',
      count: n => `${n} a yeke na yâ`,
      openFolder: 'Bata kôdörö tî âplugin',
      rescan: 'Dîko bängö',
      reveal: 'Fa na gestionnaire tî âfichier',
      enable: 'Zîa',
      disable: 'Zîa pepe',
      failed: 'a buba',
      empty: 'Âplugin tî desktop a yeke dä pepe.',
      kinds: {
        bundled: 'na yâ tî build',
        disk: 'na ndö tî disque',
        runtime: 'na yâ tî kua'
      },
      manage: 'Jere na plugins ti agent'
    },
    notifications: {
      title: 'Âtënë tî hînga',
      intro:
        'Âtënë tî hînga tî desktop, a yeke yâ tî app pepe. A yeke tî appareil sô — ordinateur ôko na ôko a bata âmbängö tî lo.',
      enableAll: 'Zîa âtënë tî hînga',
      enableAllDesc: 'Interrupteur tî kûê. Kânga nî tî kânga âtënë tî hînga kûê na gbe.',
      focusedHint: 'Âkânga tî sïngö a sara kua gï tongana OpenAmer a yeke na gbe.',
      kinds: {
        approval: {
          label: 'A lingbi tî zîa mabôko',
          description: 'Commande ôko a yeke küi tî mo zîa mabôko wala kânga nî.'
        },
        input: {
          label: 'A lingbi tî mû tënë',
          description: 'OpenAmer a hûnda hündängö wala a lingbi mot de passe wala secret.'
        },
        turnDone: {
          label: 'Kîri tënë a lëngbi awe',
          description: 'Mbâgë tî kua a sara awe tongana OpenAmer a yeke na gbe.'
        },
        turnError: {
          label: 'Mbâgë tî kua a buba',
          description: 'Mbâgë tî kua a sï na kpälë.'
        },
        backgroundDone: {
          label: 'Kua tî gbe a sara awe',
          description: 'Commande tî terminal na gbe a sara awe.'
        },
        credits: {
          label: 'Âkânga tî crédit',
          description: 'A kânga wala a dîko lêgë tî crédit.'
        }
      },
      test: 'Tokua tënë tî hînga tî tara',
      testTitle: 'OpenAmer',
      testBody: 'Âtënë tî hînga a yeke kua nzönî.',
      testSent: 'A tokua tara ni. Tongana a bâ ye pepe, bâ âlêgë tî notifikasiôn tî OS tî mo na Focus/Do Not Disturb.',
      testUnsupported: 'Système sô a yeke na lêgë tî notifikasiôn tî ndo pepe.',
      completionSoundTitle: 'Gbïä tî sïngö',
      completionSoundDesc: 'A gbïä tongana mbâgë tî kua tî agent a sara awe. Soro ôko na tara nî la.',
      completionSoundPreview: 'Tara'
    },
    sections: {
      model: 'Modêle',
      chat: 'Discussion',
      appearance: 'Lêgë tî lê',
      workspace: 'Ndo tî kua',
      safety: 'Sêcurité',
      memory: 'Mémoire & contexte',
      voice: 'Yângâ',
      advanced: 'Na pekô tî ndâ'
    },
    searchPlaceholder: {
      about: 'Na ndö tî OpenAmer Desktop',
      config: 'Gi âmbängö...',
      gateway: 'Kangbïngö tî gateway...',
      keys: 'Gi âclé API...',
      mcp: 'Gi âsêrvêre MCP...',
      sessions: 'Gi âsession tî kôzo...'
    },
    modeOptions: {
      light: {
        label: 'Lê',
        description: 'Ndö tî desktop a yeke lê nzönî'
      },
      dark: {
        label: 'Vuko',
        description: 'Ndo tî kua sô lê a yeke vuko ndurü'
      },
      system: {
        label: 'Système',
        description: 'Tara lê tî OS'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Ôko pepe',
      noneParen: '(ôko pepe)',
      builtinOnly: 'Gï sô a yeke na yâ',
      notSet: 'A zîa pepe',
      commaSeparated: 'âvaleur sô a kânga na virgule',
      loading: 'A yeke müngö configuration tî OpenAmer...',
      emptyTitle: 'Ye ôko tî lëkë pepe',
      emptyDesc: 'Mbâgë sô a yeke na âmbängö tî sanzängö pepe.',
      failedLoad: 'Müngö âmbängö a buba',
      autosaveFailed: 'Zïängö ndëndë a buba',
      imported: 'A mû config na yâ',
      invalidJson: 'JSON tî config a lëngbi pepe',
      keepAwakeTitle: 'Kânga langö tî ordinateur',
      keepAwakeDesc: 'Kânga langö tî machine sô tî zîa âkua tî längö tî kûê tî kôzo. Écran a lingbi tî vuko ndurü.'
    },
    credentials: {
      pasteKey: 'Zîa clé',
      pasteLabelKey: label => `Zîa clé ${label}`,
      optional: 'A lingbi pepe',
      enterValueFirst: 'Sü valeur ôko kôzo.',
      couldNotSave: 'Zïängö credential a buba.',
      remove: 'Zî',
      getKey: 'Wara clé',
      saving: 'A yeke zïängö'
    },
    envActions: {
      actionsFor: label => `Âsärängö tî ${label}`,
      credentialActions: 'Âsärängö tî credential',
      manageInKeys: 'Lëkë na yâ tî API Keys',
      docs: 'Âmukanda',
      hideValue: 'Zî na lê valeur',
      revealValue: 'Fa valeur',
      replace: 'Zîa na ndo ni',
      set: 'Zîa',
      clear: 'Zî kûê'
    },
    keys: {
      loading: 'A yeke müngö âclé API na âcredential...',
      failedLoad: 'Müngö âclé API a buba',
      empty: 'A lëkë ye ôko na yâ tî mbâgë sô pepe.'
    },
    providers: {
      connectAccount: 'Kangbi compte ôko',
      haveApiKey: 'Mo yeke na clé API pepe?',
      intro:
        'Sü mabôko na abonnement — clé API ôko tî mû pepe. OpenAmer a sara sü mabôko na browser tî mo, la na yâ tî app.',
      connected: 'A kangbi',
      collapse: 'Kânga na yâ',
      connectAnother: 'Kangbi wamüngö mbênî',
      otherProviders: 'Âwamüngö tî pekô',
      disconnect: 'Zî kangbïngö',
      disconnectInTerminal: 'Zî kangbïngö (a sara commande tî zïngö na terminal)',
      removeConfirm: provider => `Zî ${provider}?`,
      removeExternalGeneric: provider => `${provider} a yeke na CLI tî lo mveni — zî nî la.`,
      removeKeyManaged: provider => `${provider} a lëkë nî na clé API. Zî nî na yâ tî API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Zî kangbïngö tî ${provider}? Sô a sara “${command}” na terminal tî zî credential ni.`,
      removeTerminalRunning: provider => `A yeke särängö zïngö kangbïngö tî ${provider} na terminal…`,
      removedTitle: 'A zî compte ni',
      removedMessage: provider => `A zî ${provider}.`,
      failedRemove: provider => `A lingbi tî zî ${provider} pepe`,
      noProviderKeys: 'Clé API tî wamüngö a yeke dä pepe.',
      searchKeys: 'Gi âwamüngö…',
      noKeysMatch: 'Wamüngö ôko a lëngbi na gïngö tî mo pepe.',
      localEndpoint: {
        title: 'Endpoint tî ndo / tî mo',
        description:
          'Zîa OpenAmer na endpoint ôko sô a sara kua na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, na âsô tî pekô).'
      },
      loading: 'A yeke müngö âwamüngö...'
    },
    sessions: {
      loading: 'A yeke müngö âsession tî kôzo…',
      archivedTitle: 'Âsession tî kôzo',
      archivedIntro:
        'Âdiscussion tî kôzo a yeke na lê tî sidebar pepe me a bata âtënë tî âla kûê. Ctrl/⌘-click discussion ôko na sidebar tî bata nî na yâ.',
      emptyArchivedTitle: 'A bata ye ôko na yâ pepe',
      emptyArchivedDesc: 'Bata discussion ôko na yâ tî zî nî na lê la.',
      unarchive: 'Zî nî na yâ',
      deletePermanently: 'Zî lâkûê',
      messages: count => `${count} âtënë ${count === 1 ? 'message' : 'messages'}`,
      restored: 'A kîri nî',
      deleteConfirm: title => `Zî “${title}” lâkûê? A lingbi tî dîko nî pepe.`,
      autoArchiveTitle: 'Bata âdiscussion sô a sara kua na nî pepe ndëndë',
      autoArchiveDesc:
        'Bata âdiscussion sô mo sara kua na nî pepe na tongo ndurü na yâ ndëndë. Âdiscussion sô a kangbi a yeke na yâ pepe, a zî ye ôko pepe — âdiscussion tî kôzo a gue gï la.',
      autoArchiveDaysLabel: 'Bata na yâ na pekô tî',
      autoArchiveDaysUnit: 'lâ sô a sara kua pepe',
      autoArchiveFailed: 'A lingbi tî lëkë bängö na yâ ndëndë pepe',
      defaultDirTitle: 'Kôdörö tî ndâ tî projet',
      defaultDirDesc:
        'Âsession ya sï a kôzo na kôdörö sô andâa mo soro mbênî pepe. Zîa nî pepe tî sara kua na kôdörö tî mo.',
      defaultDirUpdated: 'A lëkë kôdörö tî ndâ tî projet — kôzo discussion ya sï (Ctrl/⌘+N) tî sara nî kua',
      defaultsTo: label => `A yeke ${label} na ndâ.`,
      change: 'Sanza',
      choose: 'Soro',
      clear: 'Zî kûê',
      notSet: 'A zîa pepe',
      failedLoad: 'A lingbi tî mû âsession tî kôzo pepe',
      unarchiveFailed: 'Zïngö na yâ a buba',
      deleteFailed: 'Zïngö a buba',
      updateDirFailed: 'A lingbi tî lëkë kôdörö tî ndâ pepe',
      clearDirFailed: 'A lingbi tî zî kôdörö tî ndâ pepe'
    },
    customEndpoints: {
      title: 'Points de fin personnalisés',
      delete: 'Supprimer le point de fin',
      emptyTitle: 'Aucun point de fin personnalisé',
      emptyDesc: 'Ajoutez ci-dessous un point de fin compatible OpenAI.',
      providerId: 'ID du fournisseur',
      endpointUrl: 'URL du point de fin',
      defaultModel: 'Modèle par défaut',
      apiKey: 'Clé API',
      useForNewChats: 'Utiliser pour les nouveaux lisolo',
      discover: 'Rêka modèle',
      newEndpoint: 'Endpoint barú'
    },
    computerUse: {
      checking: 'Rêka état Computer Use…',
      installHint: 'Installer le backend cua-driver ci-dessous pour piloter cette machine.',
      screenRecording: "Enregistrement d'écran",
      driverHealth: 'Santé du driver',
      ready: "Computer Use est prêt. Demander à l'agent de capturer une app et de cliquer partout."
    },
    uninstall: {
      dangerZone: 'Zone de danger',
      confirm: 'Confirmer la désinstallation',
      action: 'Désinstaller OpenAmer',
      guiTitle: 'Désinstaller seulement le Chat GUI',
      guiDesc: "Retirer cette application de bureau. L'agent OpenAmer, votre config et vos discussions restent.",
      guiConsequence: 'le Chat GUI de bureau (cette app et ses données)',
      liteTitle: 'Désinstaller GUI + agent, garder mes données',
      liteDesc:
        "Retirer l'app et l'agent OpenAmer, mais garder config, discussions et secrets pour une réinstallation future.",
      liteConsequence: "le Chat GUI et l'agent OpenAmer (config, discussions et secrets sont gardés)",
      fullTitle: 'Tout désinstaller',
      fullDesc:
        "Retirer l'app, l'agent et toutes les données utilisateur - config, discussions, tâches planifiées, secrets, journaux.",
      fullConsequence: "TOUT - le Chat GUI, l'agent OpenAmer, et toute votre config, discussions, secrets et journaux"
    },
    billingUi: {
      threshold: 'Seuil',
      thresholdAria: 'Seuil de remplissage auto',
      reloadTo: 'Recharger à',
      reloadToAria: 'Montant de rechargement auto',
      turnOffQuestion: 'Éteindre le remplissage auto ?',
      turnOff: 'Éteindre',
      disable: 'Kanga',
      openVerification: 'Huli page ti verification',
      dismiss: 'Kanga',
      waiting: 'Eyé link ti verification…',
      verifyToContinue: 'Verify poi azo na',
      openPortal: 'Huli portal',
      currentPlan: 'Plan ti kôni',
      scheduled: 'A lîti',
      downgrade: 'Tongoro plan',
      backToBilling: 'Puî na billing',
      plans: 'Plan',
      noPlans: 'Kôni ayeke plan oko pë ti changé.',
      tryAgain: 'Yé ekö'
    },
    memoryProvider: {
      loadFailed: error => `Setti ti memory provider ayeke pë: ${error}`,
      retry: 'Yé ekö',
      loading: 'Eyé setti ti memory provider...',
      settingsTitle: label => `Setti ti ${label}`,
      pillSet: label => `${label} a set`,
      pillUnset: label => `${label} a set pë`,
      fullConfig: 'Config kue…'
    }
  },
  messaging: {
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Lë tî kïri tënë',
        help: 'kôzo, kûê, wala gbi'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Zïa ndä na a-zo Discord kûê',
        help: 'Développement sèngè. Na ngoi so a yeke taa, zo kûê a lingbi ti DM bot na yâ liste tî zïa ndä pëpe.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID tî canal tî lakui',
        help: 'Canal so bot ayeke tokua a-tënë proactif (sortie cron, a-rappel).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Iri tî canal tî lakui',
        help: 'Iri tî fängö tî canal tî lakui na yâ a-log na sortie tî état.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Zïa ndä na a-zo iMessage kûê',
        help: 'Na ngoi so a yeke taa, lü liste tî zïa ndä tî BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Zïa ndä na a-zo Mattermost kûê'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal tî lakui'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Zïa ndä na a-zo QQ kûê'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal tî lakui tî QQ',
        help: 'Canal wala groupe par défaut tî tokua cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Iri tî canal tî lakui tî QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token tî bot Slack',
        help: 'Zïa token tî bot so a yeke na OAuth & Permissions na pekô tî zïa application Slack tî mo.',
        placeholder: 'Zïa token tî bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token tî application Slack',
        help: 'Zïa token tî niveau application so a hinda tî Socket Mode.',
        placeholder: 'Zïa token tî application Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'a-ID tî a-zo Slack so a zïa ndä',
        help: 'A fa. a-ID tî a-zo Slack so a kaba na virgule.'
      },
      MATTERMOST_URL: {
        label: 'URL tî serveur',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token tî bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'a-ID tî a-zo so a zïa ndä',
        help: 'A fa. a-ID tî a-zo Mattermost so a kaba na virgule.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL tî serveur tî lakui',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token tî accès'
      },
      MATRIX_USER_ID: {
        label: 'ID tî zo tî bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'a-ID tî a-zo Matrix so a zïa ndä',
        help: 'A fa. a-ID tî a-zo so a kaba na virgule na format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL tî pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL tî pont REST signal-cli so ayeke kua.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numéro tî téléphone',
        help: 'Numéro sô a sü na bridge signal-cli tî mo.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Token tî bot',
        help: 'Sära bot na @BotFather, na pekô zîa token sô a mû na mo.',
        placeholder: 'Zîa token tî bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ÂID tî zo tî Telegram sô a zîa lêgë',
        help: 'A yeke nzönî. ÂID tî chiffre sô a kânga na virgule, na @userinfobot. Andâa sô pepe, zo ôko a lingbi tî tokua tënë na bot tî mo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL tî proxy',
        help: 'A lingbi gï na âréseau sô a kânga Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token tî bot',
        help: 'Sära application na Discord Developer Portal, mû bot ôko, na pekô zîa token tî lo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ÂID tî zo tî Discord sô a zîa lêgë',
        help: 'A yeke nzönî. ÂID tî zo tî Discord sô a kânga na virgule.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Âzo tî Signal sô a zîa lêgë',
        help: 'A yeke nzönî. Âidentifiant tî Signal sô a kânga na virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Zîa bridge tî WhatsApp',
        help: 'A zîa nî ndëndë na bouton na gbe. Zîa nî sô pepe andâa mo hînga pepe andâa mo lingbi nî.'
      },
      WHATSAPP_MODE: {
        label: 'Mode tî bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Âzo tî WhatsApp sô a zîa lêgë',
        help: 'A yeke nzönî. Ânuméro tî téléphone wala âID tî WhatsApp sô a kânga na virgule.'
      }
    },
    search: 'Gi âtënë...',
    loading: 'A yeke müngö âplateforme tî âtënë...',
    loadFailed: 'Müngö âplateforme tî âtënë a buba',
    states: {
      connected: 'A kangbi',
      connecting: 'A yeke kangbïngö',
      disabled: 'A zîa pepe',
      fatal: 'Kpälë',
      gateway_stopped: 'Gateway tî âtënë a kânga',
      not_configured: 'A lingbi lëkëngö',
      pending_restart: 'A lingbi dïköngö',
      retrying: 'A yeke dïköngö',
      startup_failed: 'Kôzo a buba'
    },
    unknown: 'A hînga nî pepe',
    hintPendingRestart: 'Dîko gateway na barre tî statut tî sära sanzängö sô kua.',
    hintGatewayStopped: 'Kôzo gateway na barre tî statut tî kangbi.',
    credentialsSet: 'A zîa âcredential',
    needsSetup: 'A lingbi lëkëngö',
    gatewayStopped: 'Gateway tî âtënë a kânga',
    getCredentials: 'Wara âcredential tî mo',
    openSetupGuide: 'Bata guide tî lëkëngö',
    required: 'A lingbi',
    recommended: 'A yeke nzönî',
    advanced: count => `Na pekô tî ndâ (${count})`,
    noTokenNeeded: 'Plateforme sô a lingbi token la pepe. Sära kua na guide tî lëkëngö na ndö, na pekô zîa nî na gbe.',
    enabled: 'A zîa',
    disabled: 'A zîa pepe',
    unsavedChanges: 'Âsanzängö sô a bata pepe',
    saving: 'A yeke zïängö...',
    saveChanges: 'Zîa âsanzängö',
    saved: 'A bata nî',
    replaceValue: 'Zîa na ndo tî valeur sô a yeke dä',
    openDocs: 'Bata âmukanda',
    clearField: key => `Zî ${key} kûê`,
    enableAria: name => `Zîa ${name}`,
    disableAria: name => `Zîa ${name} pepe`,
    platformEnabled: name => `A zîa ${name}`,
    platformDisabled: name => `A zîa ${name} pepe`,
    restartToApply: 'Sanzängö sô a sara kua na pekô tî dïköngö gateway.',
    setupSaved: name => `A bata lëkëngö tî ${name}`,
    restartToReconnect: 'Âcredential ya sï a sara kua na pekô tî dïköngö gateway.',
    keyCleared: key => `A zî ${key} kûê`,
    setupUpdated: name => `A lëkë lëkëngö tî ${name}.`,
    failedUpdate: name => `Lëkëngö ${name} a buba`,
    failedSave: name => `Zïängö ${name} a buba`,
    failedClear: key => `Zïngö ${key} kûê a buba`,
    platformIntro: {}
  },
  composer: {
    queueStuckTitle: 'Tënë ti ndurü a tok pëpe',
    queueStuckBody: 'Mbeni tënë ti ndurü a tok pëpe tango kue. A zia ni na ndurü — tara tok ni mbï.',
    previewUnavailable: 'Bango kôzo a yeke pëpe',
    dictating: 'A tene na gbi',
    preparingAudio: 'A leke gbi',
    speakingResponse: 'A tene kïri tënë',
    readingAloud: 'A diko na gbi',
    themeSuggestions: 'A pûsu ti leke ti masini',
    noMatchingThemes: 'A leke a kpe pëpe',
    themeTryPre: 'Tara',
    themeTryPost: '.',
    attachLabel: 'Zia',
    files: 'A kuru…',
    folder: 'Kuru…',
    images: 'A foto…',
    pasteImage: 'Zia foto',
    promptSnippets: 'A kete tënë ti pûsu…',
    tipPre: 'Ndoye: sara',
    tipPost: 'ti fa a kuru na ndâ.',
    snippetsTitle: 'A kete tënë ti pûsu',
    snippetsDesc: 'Sara mbeni pûsu ti kôzo ti zia na ndo ti tënë.',
    dropFiles: 'Zia a kuru ti pete',
    dropSession: 'Zia ti kpete tënë so',
    snippets: {
      codeReview: {
        label: 'Bango ndâ ti leke',
        description: 'Bâ leke so ti bâ kiri, a kete ndo so a zia, na a manda so a yeke pëpe.',
        text: 'Bâ tënë so ti bâ a sioni, a kïri, na a manda so a yeke pëpe.'
      },
      implementationPlan: {
        label: 'Leke ti sara',
        description: 'Fa lege kôzo ti sara leke ti ndâ ti leke na ndâ.',
        text: 'Sara kete leke ti sara kôzo ti leke ndâ ti leke.'
      },
      explainThis: {
        label: 'Fa tënë so',
        description: 'Fa lege ti ndâ ti leke so a sara ni, na kpete na a kuru ti kota.',
        text: 'Fa lege ti sara ni na fa mbï a kuru ti kota.'
      }
    },
    message: 'Tënë',
    wakingProfile: profile => `A yeke zî ${profile}…`,
    placeholderStarting: 'A yeke kôzo OpenAmer...',
    placeholderReconnecting: 'A yeke kangbi ndönî na OpenAmer…',
    placeholderFollowUp: 'Tokua tënë tî pekô',
    newSessionPlaceholders: [
      'E yeke sara ye?',
      'Mû kua ôko na OpenAmer',
      'Ye a yeke na bê tî mo?',
      'Fa sô mo lingbi',
      'E yeke sara ye kôzo?',
      'Hûnda ye kûê',
      'Kôzo na but'
    ],
    followUpPlaceholders: [
      'Tokua tënë tî pekô',
      'Mû contexte tî pekô',
      'Lëkë hündängö ni',
      'Ye tî pekô?',
      'Dîko nî',
      'Kôzo na ndö ndönî',
      'Lëkë wala dîko'
    ],
    startVoice: 'Kôzo tënë na yângâ',
    queueMessage: 'Zîa tënë na file',
    steer: 'Zîa lêgë tî kua sô a yeke kua',
    stop: 'Kânga',
    send: 'Tokua',
    speaking: 'A yeke tene',
    transcribing: 'A yeke sü tënë',
    thinking: 'A yeke bâ ndâ',
    muted: 'A kânga yângâ',
    listening: 'A yeke mä',
    muteMic: 'Kânga microphone',
    unmuteMic: 'Bata microphone',
    stopListening: 'Kânga mängö na tokua',
    stopShort: 'Kânga',
    endConversation: 'Kânga tënë na yângâ',
    endShort: 'Kânga',
    stopDictation: 'Kânga süngö tënë',
    transcribingDictation: 'A yeke sü tënë tî yângâ',
    voiceDictation: 'Süngö tënë na yângâ',
    speakReplies: 'Dîko âkîri tënë na yângâ',
    stopSpeakingReplies: 'Kânga dïköngö âkîri tënë na yângâ',
    lookupLoading: 'A yeke gi…',
    lookupNoMatches: 'A wara ye sô a lëngbi pepe.',
    lookupTry: 'Tara',
    lookupOr: 'wala',
    commonCommands: 'Âcommande tî kûê',
    hotkeys: 'Âtouche tî ndurü',
    helpFooter: 'a bata panêle kûê · backspace a kânga nî',
    commandDescs: {
      '/help': 'liste kûê tî âcommande + âtouche',
      '/clear': 'kôzo session ya sï',
      '/resume': 'dîko session sô a hön',
      '/details': 'kânga niveau tî ndâ tî tënë',
      '/copy': 'mû sô a soro wala tënë tî assistant tî pekô',
      '/quit': 'sï na openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'fa âfichier, âkôdörö, âurl, git',
      'composer.slash': 'palette tî commande na slash',
      'composer.help': 'mabôko tî ndurü sô (zî nî tî kânga)',
      'composer.sendNewline': 'tokua · Shift+Enter tî ligne ya sï',
      'composer.sendQueued': 'tokua kua tî pekô sô a zîa na file',
      'keybinds.openPanel': 'âlêgë kûê tî clavier',
      'composer.cancel': 'kânga popover · kânga särängö',
      'composer.history': 'dîko popover / histoire'
    },
    attachUrlTitle: 'Kangbi URL',
    attachUrlDesc: 'OpenAmer a mû page ni na zîa nî na yâ tî contexte tî kua sô.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Zîa URL kûê, ndâ: ',
    attach: 'Kangbi',
    queued: count => `${count} na file`,
    queuedPaused: count => `${count} na file — a kânga`,
    attachmentOnly: 'Kua na attachment gï',
    emptyTurn: 'Kua sô a zîa ye pepe',
    attachments: count => `${count} attachment${count === 1 ? '' : 's'} tî mo`,
    editingInComposer: 'A yeke sanza na ndo tî sü tënë',
    editingQueuedInComposer: 'A yeke sanza kua sô a zîa na file na ndo tî sü tënë',
    queueEdit: 'Sanza',
    queueSendNext: 'Tî pekô',
    queueSend: 'Tokua',
    queueDelete: 'Zî',
    queueResume: 'Dîko',
    queueResumeTip: 'Stop a kânga nî — dîko tokuä tî âkua sô a zîa na file',
    previewLabel: label => `Tara ${label}`,
    couldNotPreview: label => `A lingbi tî tara ${label} pepe`,
    removeAttachment: label => `Zî ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Laboratoire ya mbembi',
      description: 'Tala, tala ndapta, wala bomba mbembi ya yé mbuma.',
      searchPlaceholder: 'Tala mbembi',
      saved: 'Mbembi zamboni',
      savedEmpty: 'Teyi mbembi zamboni',
      topicsTitle: 'Ndapta',
      showLess: 'Sala pete',
      showMore: 'Sala mingi',
      filterAll: 'Yé',
      filterCore: 'OpenAmer',
      filterOwn: 'Ya ngai',
      empty: 'Teyi mbembi ekota',
      emptyHint: 'Pota ndapta mosusu wala seza tala.',
      newPrompt: 'Mbembi ya sika',
      newPromptTitle: 'Nzembo',
      newPromptBody: 'Mbembi ya [ndapta]',
      savePrompt: 'Bomba mbembi',
      cancelPrompt: 'Hoya',
      bookmark: 'Tia mbembi',
      unsavePrompt: 'Kati mbembi',
      removePrompt: 'Fani mbembi',
      suggestedByCore: 'Ambwete na OpenAmer',
      createdByYou: 'Sala na ngai',
      insertHint: 'Na mbembi, ekota mbembi koto na komposer',
      topics: {
        analyze: 'Yuka',
        ask: 'Roba',
        assist: 'Yamba',
        followUp: 'Koya',
        code: 'Kode',
        create: 'Sala',
        edit: 'Kota',
        learn: 'Yekola',
        optimize: 'Amba',
        personalize: 'Sala mosala',
        prepare: 'Yambuka',
        troubleshoot: 'Sambela'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compare l'analyse assistée par AI avec l'analyse manuelle pour [but] : forces, angles morts, et quelle méthode gagne dans quel cas.",
          title: "Compare AI avec l'analyse manuelle"
        },
        'compare-options': {
          body: 'Liste les avantages et inconvénients de [Option A] et [Option B] pour [projet] selon les mêmes critères, puis conseille-en un avec la raison.',
          title: 'Pèse les options A et B'
        },
        'compare-history': {
          body: 'Compare les résultats de [projets ou approches] sur [période] et tire les leçons qui restent valables.',
          title: 'Compare les performances passées'
        },
        'summarize-differences': {
          body: "Résume les différences clés entre [outil 1] et [outil 2] pour [cas d'usage] dans un tableau : capacité, coût, effort, risque.",
          title: 'Résume les différences entre outils'
        },
        'root-cause': {
          body: "Analyse [symptôme] et sépare la cause racine de l'effet secondaire. Pour chaque hypothèse, nomme le test qui la réfuterait.",
          title: 'Sépare la cause du symptôme'
        },
        'measure-claim': {
          body: 'Mon affirmation est [affirmation]. Définis la mesure exacte qui la prouverait ou la réfuterait, puis exécute-la et rapporte le chiffre.',
          title: 'Transforme une affirmation en mesure'
        },
        'clarify-scope': {
          body: "Avant d'implémenter [tâche], pose-moi les cinq questions dont les réponses changeraient le plus la conception.",
          title: 'Clarifie avant de construire'
        },
        'challenge-assumptions': {
          body: 'Tara nzembo oyo plan oyo esala na [area]. Yana nzembo oyo esala na tara, na nzembo oyo esala na guess.',
          title: 'Mbo nzembo oyo mbi tikala'
        },
        'whats-missing': {
          body: 'Keto nini esala na kanga hapa kona [goal] esala? Yana nzembo oyo tara na mbembo, test, dokumani na error handling na kanda.',
          title: 'Keto nini esala na kanga'
        },
        'decision-record': {
          body: 'Sala decision record mokolo na [decision]: situation, choix oyo tara, choix, conséquence, na nini oyo kana sabana.',
          title: 'Sala decision record'
        },
        'second-opinion': {
          body: 'Sala ndondo reviewer mokolo na [plan or code]. Koto nini oyo kana boma mbale na nzete, na nini oyo kana kanda mbale na yango?',
          title: 'Sala keto nyingi'
        },
        'plan-my-day': {
          body: 'Yongoro yombo oyo esala na kanga na projet oyo na impact, na yongoro nzembo tara oyo amu yei salla na tara, na sabana na kanda.',
          title: 'Sala plan na mokolo'
        },
        'summarize-thread': {
          body: 'Fanga nzondo oyo: décision oyo sala, keto oyo esala na kanga, na nini oyo kana salla. Yana na 150 mots.',
          title: 'Fanga nzondo oyo'
        },
        'draft-reply': {
          body: 'Sala réponse na [message] na mali ma: mokolo, vrai, sans remplissage. Yana nzembo yoko oyo amu yei kana na kanga na yé.',
          title: 'Sala réponse'
        },
        checklist: {
          body: 'Sala [goal] na checklist oyo esala na nzete, na verification step na kanda nzembo, kama nzembo te kana salla na tara sans preuve.',
          title: 'Sala nzondo oyo na checklist'
        },
        'meeting-notes': {
          body: 'Sala note oyo na action items na owner na pas suivant, na yongoro nzembo oyo esala na kanga na décision.',
          title: 'Note na action'
        },
        'resume-work': {
          body: 'Sala projet oyo na nzete oyo esala na tara, na yana mbote koto nini oyo to fanda, na nzembo oyo esala na tara, na pas suivant yoko.',
          title: 'Fanda na nzete oyo to banda'
        },
        'find-open-todos': {
          body: 'Sala projet oyo na TODO, FIXME na code oyo esala na half, na yongoro yé na risque.',
          title: 'Sala nzembo oyo esala na kanga'
        },
        'recap-session': {
          body: 'Fanga session oyo esala na [topic]: nini oyo mbɔ na disque, nini oyo kaka yé, na nini oyo kana kanda mbembo.',
          title: 'Fanga session oyo esala'
        },
        'catch-up-changes': {
          body: 'Móni mo wé nga mbom na ndani yé sélé ya [date or commit], móni mo wé nga sóngoba nzete ya mbom ya mbumba na nzete ya refactoring mpé ya bob formatting.',
          title: 'Honi na kue'
        },
        'restore-context': {
          body: 'Sali context ti ma na [task] sara na repo na note: kue ti ye, nzoni ti test ti ye, na kue ti ye ti kpa.',
          title: 'Sali context ti ma na kue'
        },
        'code-review': {
          body: 'Tene kue ti changé ti kpa, kue ti edge case ti kpa na test ti kpa. Sali rapport na severity, na fichier na ligne.',
          title: 'Review ti code'
        },
        'implementation-plan': {
          body: 'Sali plan ti implementation ti kete na kue: fichier, ordre ti changé, risque, na nzoni ti verify kue na kue.',
          title: 'Plan ti implementation'
        },
        'explain-this': {
          body: 'Expliquer nzoni ti ye na tene ma na fichier ti kpa: entry point, data flow, na kue ti kpa ti tene.',
          title: 'Expliquer code aso'
        },
        'write-tests': {
          body: 'Sali test ti kpa, na kue ti kpa na kue ti kpa. Sali ye na montré output ti ye.',
          title: 'Sali test ti kpa'
        },
        'find-bug': {
          body: 'Honi nzoni ti [symptom]. Sali hypothesis kue na kue, prove ye na measurement, na kue ti ye changé code.',
          title: 'Honi bug'
        },
        'tighten-diff': {
          body: 'Sali changé aso na kete diff ti solve problème. List kue ti kpa na nzoni ti ye.',
          title: 'Sali diff ti kete'
        },
        'scaffold-feature': {
          body: 'Sali scaffold ti [feature] na kue: data model, entry point, test na docs. Tene na kue ti fichier ti sali.',
          title: 'Sali scaffold ti feature'
        },
        'write-readme': {
          body: 'Sali README ti projet aso: kue ti ye, nzoni ti run ye, nzoni ti verify ye, na limite ti ye.',
          title: 'Sali README'
        },
        'api-endpoint': {
          body: 'Sali endpoint ti [resource]: route, validation, error case na test ti kue. Sali na pattern ti kpa.',
          title: 'Sali endpoint'
        },
        'ui-component': {
          body: 'Sali [component] na primitive ti kpa: state ti loading, empty, error na full, na keyboard access.',
          title: 'Sali UI component'
        },
        'sample-data': {
          body: 'Sali sample data ti [entity]: 20 row ti montré edge case ti UI.',
          title: 'Sali sample data'
        },
        'rename-across': {
          body: 'Chóngola [old name] kó [new name] ká ndani yé tótó, sóngoba ndako ya test, ya dokumanti mpé ya konfigirasyon. Móni mo la liste oyo móni mwa bob.',
          title: 'Chóngola ká kode yé tótó'
        },
        'extract-function': {
          body: 'Óyo [block] na fonksyoni ya nkóto mpé na test. Bóka mbom ya mbumba ká nkóto, móni mo wé nga mbom na nkóto yé ká to.',
          title: 'Óyo fonksyoni'
        },
        'migrate-api': {
          body: 'Óyo [call site] kó [new API]. Sóngoba liste ya mbom ya mbumba, móni test na kóloso ya bopé.',
          title: 'Óyo kó API ya sóngoba'
        },
        'update-deps': {
          body: 'Óyo [dependency] kó versyoni ya sóngoba ya kompatibélite, ran ndako ya kóréksyon, móni mo wé nga sóngoba na diff ya bob.',
          title: 'Óyo dependansi'
        },
        'format-pass': {
          body: 'Bob [path] na komiti ya sóngoba, bóka mbom ya sóngoba ya komité yé mbumba. Prove diff yé bob fó.',
          title: 'Bob fó'
        },
        'tour-codebase': {
          body: 'Óyo ndani yé kode yé sélé: faíli ya minkóto ya vîyi mpé ya sóngoba nzete, na ordre ya ká to, na fraze ya mokó só.',
          title: 'Óyo ndani yé kode'
        },
        'teach-concept': {
          body: 'Óyo [concept] na [related thing] ya koyébana, na exemple ya mbom mpé na kórék ya mokó.',
          title: 'Óyo konsepyoni'
        },
        'trace-dataflow': {
          body: 'Sóngoba [value] na kóto ya koyébana ká sistémi kó kóto ya koyébana ká stokáji mpé ya bob. Tóngola nzete ya mbom na faíli mpé na fonksyoni.',
          title: 'Sóngoba nzete ya data'
        },
        'quiz-me': {
          body: 'Óyo [topic] na mitángo ya minkóto ya koyébana, sóngoba mitángo ya koyébana, sóngoba mitángo ya koyébana.',
          title: 'Óyo mitángo'
        },
        'reading-list': {
          body: 'Óyo liste ya dokumanti ya [topic]: sousi ya mbom, na kóloso ya bopé, móni mo wé nga ánswera mpé mo wé nga ánswera te.',
          title: 'Óyo liste ya dokumanti'
        },
        'profile-hotpath': {
          body: 'Óyo profil ya [path or function], tóngola mbom ya koyébana ya kóloso, bóka mbom ya mokó oyo mwa koyébana te.',
          title: 'Óyo profil ya nzete ya mbom'
        },
        'reduce-tokens': {
          body: 'Óyo mbom ya token ya [prompt or request] na mitángo, bóka mbom ya koyébana te. Móni mo mbom ya mbom mpé ya sóngoba.',
          title: 'Óyo mbom ya token'
        },
        'cache-plan': {
          body: 'Lêngö ndo tî bata tî [call]: kê, zö nî na ndo tî bata, ngangü tî ngoi sô ahon, na kökö tî fa fadësô lëkëngö tî ngoi sô ahon alîngbi pëpë.',
          title: 'Yékéta cache'
        },
        'query-tuning': {
          body: 'Kambéta [query] mbondé, monsóni plan ya mboté na ya mbó. Bôla plan éa ká tsyobé, bóla mô éa ká kóngwa.',
          title: 'Yatúné query'
        },
        'bundle-size': {
          body: 'Explika ndé [bundle] éyambwé [size], monsóni yimbóla éa ká tsyobé kondá. Yéka prouve ya différence ya taille.',
          title: 'Yéka bundle nkí'
        },
        'set-tone': {
          body: 'Náka yáka, yékisa na [tone, e.g. direct na kúkú]. Bátá code na commits na Englési.',
          title: 'Yéka tone'
        },
        'set-format': {
          body: 'Yékisa na résultat ya mboté, sísí yá mbumba tétsé mokó mé. Tsy préambule, tsy résumé na nsím.',
          title: 'Yéka format ya réponse'
        },
        'define-boundaries': {
          body: 'Yéka méi règles ya projet éi: bálá [do this], tsy [do that] mokó mé. Yékéta yô tsy asking mbó.',
          title: 'Yéka ce ya ká sí na ce ya ká tsy'
        },
        'remember-context': {
          body: 'Bátá éi na contexte ya tángué: [fact]. Yékéta yô na sessions ya mbó tsy asking.',
          title: 'Yéka méi contexte'
        },
        'explain-my-style': {
          body: 'Read messages ma ya mbó, monsóni style ya mosala ma na points ya mitán, sísí yéla ndé ya ká tayéta mboté na yatúné.',
          title: 'Read style ma'
        },
        'release-checklist': {
          body: 'Yandika checklist ya release ya [version]: ndé ya vérifié, ndé ya sortí, ndé ya annoncé, na trigger ya rollback.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Yandika plan ya migration ya [change]: ordre ya étapes, ndé ya ká rúné mbá mbó tsy danger, na ndé ya vérifier chaque étape.',
          title: 'Plan ya migration'
        },
        'test-plan': {
          body: 'Yandika plan ya test ya [feature]: cas ya matín, test mokó mé par cas, na ndé ya ká tayéta mboté.',
          title: 'Plan ya test'
        },
        'risk-register': {
          body: 'Yandika risks ya [plan] na probabilité, impact na signal ya mbó ya tchéi par mokó mé.',
          title: 'Registre ya risks'
        },
        'rollback-plan': {
          body: 'Yandika plan ya rollback ya [change]: étapes ya ká sega tso, données ya ká bátá, na ndé ya ká prouver rollback éyambwé.',
          title: 'Plan ya rollback'
        },
        'debug-repro': {
          body: 'Sala mbeni kete ndoni ti [bug] ti hone azo azo azo. Kue ti koti azo koti koti kaba na ndoni ni.',
          title: 'Sala mbeni ndoni'
        },
        'read-stacktrace': {
          body: 'Senge stack trace ti ndo ayu, tene frame ti nzoni ti e, na tene code ni ayeke na nyen ndo na kota ni.',
          title: 'Senge stack trace ni'
        },
        'flaky-test': {
          body: 'Hutî ntali ni [test] ayeke flaki: ayeke timing, shared state wala environment? Senge ndoni ni, na koti cause ni.',
          title: 'Koti mbeni test flaki'
        },
        'env-diff': {
          body: 'Compare environment ni na ndo [thing] ayeke woula na ndo ni ayeke koti: version, path, env vars, permission.',
          title: 'Compare environment'
        },
        'recover-state': {
          body: 'Sate ni ayeke koti: [symptom]. Hutî nyen ni ayeke nzoni, save ni, na koti ni na mbeni kete koti ti nzoni.',
          title: 'Recover mbeni sate koti'
        }
      }
    }
  },
  statusStack: {
    agents: 'A wasara',
    running: 'A yeke sara',
    stop: 'Kangbi',
    dismiss: 'Kiri',
    coding: {
      title: 'Kuru ti sara',
      noBranch: 'A lege pepe',
      detached: 'A zia ni',
      clean: 'Nzönî',
      changed: count => `${count} a sanza`,
      ahead: count => `${count} na kôzo`,
      behind: count => `${count} na pekô`,
      review: 'Bâ',
      close: 'Kânga',
      openChanges: 'Bata âsanzängö',
      openFile: 'Bata fichier',
      stage: 'Zîa',
      unstage: 'Zî na',
      stageAll: 'Zîa kûê',
      viewAsTree: 'Bâ ndâ tî arbre',
      viewAsList: 'Bâ ndâ tî liste',
      revert: 'Kîri',
      revertAll: 'Kîri kûê',
      revertConfirm: 'Zî âsanzängö tî fichier sô na kîri nî na sô a commit? A lingbi tî dîko nî pepe.',
      revertAllConfirm: 'Zî âsanzängö kûê na kîri âfichier na sô a commit? A lingbi tî dîko nî pepe.',
      staged: 'Sô a zîa awe',
      noChanges: 'Sanzängö a yeke pepe',
      notRepo: 'A yeke repo git pepe',
      noDiff: 'Diff tî fa a yeke pepe',
      scopeUncommitted: 'Sô a commit pepe',
      scopeBranch: 'Zweig',
      scopeLastTurn: 'Kua tî pekô',
      commit: 'Übername',
      commitAndPush: 'Übername & Push',
      commitPlaceholder: 'Tënë (⌘↵ tî commit)',
      generateCommitMessage: 'Sära tënë tî commit',
      stopGenerating: 'Kânga särängö',
      createPr: 'Sära PR',
      openPr: 'Bata PR',
      ghMissing: 'Lëkë GitHub CLI (gh) na sü mabôko tî bata âPR',
      agentShip: 'Hûnda OpenAmer tî bata PR',
      agentShipPrompt:
        'Bâ âsanzängö tî fadë, commit âla na tënë nzönî tî conventional-commit, push branch ni, na bata pull request.',
      newBranch: 'Branch ya sï',
      branchOffFrom: base => `Branch ya sï na ${base}`,
      switchTo: branch => `Sanza na ${branch}`,
      switchFailed: branch => `A lingbi tî sanza na ${branch} pepe`,
      worktrees: 'Âworktree'
    },
    background: count => `${count} na gbe`,
    subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Âkua ${done}/${total}`,
    exit: code => `kîri ${code}`
  },
  install: {
    incompleteTokenTest: 'Kü token tî session kôzonî testê gateway sô.',
    testConnection: 'Testê konëksiôn',
    applyRemote: 'Zîa na konëktê lisô',
    backToSetup: 'Kîri',
    failedTitle: 'Instalasyon a lîngbi pëpe',
    settingUpTitle: 'Lëngö OpenAmer Agent',
    finishingTitle: 'Hûn ndâ',
    failedDesc:
      'Ôko tî mbâgë tî instalasyon a lîngbi pëpe. Na Windows, sô a lingbi tî sôla ndé sô OpenAmer CLI wala instance tî desktop a tambula. Kânga OpenAmer instance kûê sô a tambula, na tara lisô. Tara ndâ tî sô na gbâ wala log tî desktop tî bâa transcript kûê.',
    activeDesc:
      'Sô yeke lëngö tî lâ ôko. Installateur tî OpenAmer a yeke télécharger dépendances na lëngö machine tî mo. Na yängö tî pekô, a yeke hôla mbâgë sô.',
    fetchingManifest: 'A yeke wara manifeste tî installateur...',
    error: 'Fünde',
    hideOutput: 'Hôla lêgë tî installateur',
    showOutput: 'Fa lêgë tî installateur',
    noOutput: 'Lêgë pëpe ndâlâ.',
    cancelling: 'A yeke kânga...',
    cancelInstall: 'Kânga instalasyon',
    transcriptSaved: 'A bata transcript kûê na',
    copiedOutput: 'A kopi!',
    copyOutput: 'Kopi lêgë',
    reloadRetry: 'Zîa lisô na tara lisô',
    stageStates: {
      pending: 'A yeke küi',
      running: 'A yeke lëkëngö',
      succeeded: 'A sara awe',
      skipped: 'A hön',
      failed: 'A buba'
    },
    oneTimeTitle: 'OpenAmer a lingbi installation ôko',
    unsupportedDesc: platform =>
      `Installation ndëndë tî kôzo a yeke na ${platform} pepe. Bata Terminal na sara commande na gbe, na pekô bata app sô ndönî. Âkôzo tî pekô a hön étape sô.`,
    installCommand: 'Commande tî installation',
    copyCommand: 'Mû kôpi tî commande',
    viewDocs: 'Bâ âmukanda tî installation',
    installTo: 'A yeke lëkë nî na',
    retryAfterRun: 'Mbï sara nî awe -- tara ndönî',
    setupChoiceTitle: 'Lëkë OpenAmer Desktop',
    setupChoiceDesc:
      'Kangbi app sô na gateway tî OpenAmer sô mo a yeke kua na nî awe, wala lëkë OpenAmer na ndo la na ordinateur sô.',
    connectExistingTitle: 'Kangbi na OpenAmer sô a yeke dä',
    connectExistingShort: 'Kangbi sô a yeke dä',
    connectExistingDesc:
      'Sära kua na backend tî yongo na token tî session wala sü mabôko na browser. Installation tî ndo a kôzo pepe.',
    installLocalTitle: 'Lëkë OpenAmer na ndo',
    installLocalDesc: 'Mû OpenAmer na gbe, sära environnement Python tî lo, na sara backend na ordinateur sô.',
    localStartUnavailable: 'Installation tî ndo a lingbi tî kôzo pepe. Dîko OpenAmer Desktop na tara ndönî.',
    remoteSetupTitle: 'Kangbi na OpenAmer sô a yeke dä',
    remoteSetupDesc:
      'Sü URL tî gateway tî mo. OpenAmer Desktop a yeke bâ andâa a lingbi token wala sü mabôko na browser.',
    remoteUrlTitle: 'URL tî gateway',
    remoteUrlDesc: 'Sära kua na URL tî ndâ tî gateway tî OpenAmer, na yâ tî https:// tongana a yeke yongo.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'A yeke bängö sü mabôko tî gateway...',
    probeError: 'A lingbi tî wara gateway sô tî OpenAmer pepe.',
    identityProvider: 'wamüngö tî iri tî mo',
    authTitle: 'Sü mabôko',
    authNeedsOauth: provider => `Sü mabôko na ${provider} kôzo tî tara gateway sô.`,
    authSignedIn: 'Sü mabôko na browser a sara awe.',
    connected: 'A kangbi',
    signIn: 'Sü mabôko',
    signInWith: provider => `Sü mabôko na ${provider}`,
    enterUrlFirst: 'Sü URL tî gateway kôzo.',
    signInIncomplete: 'Fenêtre tî sü mabôko a kânga kôzo tî sï.',
    tokenTitle: 'Token tî session',
    tokenDesc: 'Zîa token tî session na fichier .env tî gateway tî yongo.',
    pasteSessionToken: 'Zîa token tî session',
    incompleteSignInTest: 'Sü mabôko kôzo tî tara gateway sô sô a kânga na OAuth.',
    testSucceeded: (baseUrl, version) => `A kangbi na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} na yâ tî ${total} étape a sara awe`,
    currentStage: stage => ` -- fadë: ${stage}`,
    lines: count => `${count} ligne${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ka lëngö mo na OpenAmer Agent',
    headerDesc: 'Konëktê fournisseur tî modèle tî löndö na tënë. Lêgë mîngi a hînga na pïsï ôko.',
    preparingInstall: 'OpenAmer a hûn ndâ tî instalasyon. Sô a hînga na gbâ tî minüte na lâ tî fâ.',
    starting: 'A yeke löndö OpenAmer…',
    lookingUpProviders: 'A yeke wara fournisseur...',
    collapse: 'Kânga',
    otherProviders: 'Fournisseur tî ndê',
    haveApiKey: 'Mbi yeke na kê tî API',
    chooseLater: 'Mbi yeke sôro fournisseur na pekô',
    recommended: 'A gonda',
    connected: 'A konëktê',
    featuredPitch: 'Abonnement ôko, modèle 300+ tî ndâ — lêgë sô a gonda tî tambula OpenAmer',
    fireworksPitch: 'API tî modèle tî lêgë — modèle tî ndâ sô Fireworks a bata',
    openRouterPitch: 'Kê ôko, modèle ngbangbo — défaut sô a lîngbi',
    apiKeyOptions: {
      fireworks: {
        short: 'API tî modèle tî lêgë',
        description: 'Lêgë tî wara modèle sô Fireworks AI a bata.'
      },
      openrouter: {
        short: 'kê ôko, modèle mîngi',
        description: 'A bata ngbangbo modèle na pekô tî kê ôko. Défaut sô a lîngbi na instalasyon finî.'
      },
      openai: {
        short: 'Modèle tî klas tî GPT',
        description: 'Lêgë tî wara modèle tî OpenAI.'
      },
      gemini: {
        short: 'Âmodêle Gemini',
        description: 'Lêgë tî kôlï na âmodêle Google Gemini.'
      },
      xai: {
        short: 'Âmodêle Grok',
        description: 'Lêgë tî kôlï na âmodêle xAI Grok.'
      },
      local: {
        short: 'na ndo tî mo',
        description:
          'Zîa OpenAmer na endpoint tî ndo wala tî ndo tî mo sô a sara kua na OpenAI (vLLM, llama.cpp, Ollama, na âsô tî pekô).'
      }
    },
    backToSignIn: 'Kîri na sü mabôko',
    getKey: 'Wara clé',
    replaceCurrent: 'Zîa na ndo tî valeur sô a yeke dä',
    pasteApiKey: 'Zîa clé API',
    localApiKeyPlaceholder: 'Clé API (a lingbi pepe — gï andâa endpoint tî mo a lingbi ôko)',
    couldNotSave: 'Zïängö credential a buba.',
    connecting: 'A yeke kangbïngö',
    update: 'Lëkë',
    flowSubtitles: {
      pkce: 'A bata browser tî mo tî sü mabôko, na pekô a kôzo la',
      device_code: 'A bata page tî vérification na browser tî mo — OpenAmer a kangbi ndëndë',
      external: 'Sü mabôko ôko na terminal tî mo, na pekô kîri na discussion'
    },
    startingSignIn: provider => `A yeke kôzo sü mabôko tî ${provider}...`,
    verifyingCode: provider => `A yeke bâ code tî mo na ${provider}...`,
    connectedProvider: provider => `${provider} a kangbi`,
    connectedPicking: provider => `${provider} a kangbi. A yeke soro modêle tî ndâ...`,
    signInFailed: 'Sü mabôko a buba. Tara ndönî.',
    pickDifferentProvider: 'Soro mbênî wamüngö',
    signInWith: provider => `Sü mabôko na ${provider}`,
    openedBrowser: provider => `E bata ${provider} na browser tî mo.`,
    authorizeThere: 'Zîa lêgë na OpenAmer la.',
    copyAuthCode: 'Mû code tî lêgë ni na zîa nî na gbe.',
    pasteAuthCode: 'Zîa code tî lêgë',
    reopenAuthPage: 'Bata page tî lêgë ndönî',
    autoBrowser: provider =>
      `E bata ${provider} na browser tî mo. Zîa lêgë na OpenAmer la na mo a kangbi ndëndë — ye ôko tî mû kôpi wala tî zîa pepe.`,
    reopenSignInPage: 'Bata page tî sü mabôko ndönî',
    waitingAuthorize: 'A yeke küi lêgë tî mo...',
    externalPending: provider =>
      `${provider} a sü mabôko na CLI tî lo mveni. Sära commande sô na terminal, na pekô kîri na soro “Mbï sü mabôko awe”:`,
    signedIn: 'Mbï sü mabôko awe',
    deviceCodeOpened: provider => `E bata ${provider} na browser tî mo. Sü code sô la:`,
    reopenVerification: 'Bata page tî vérification ndönî',
    copy: 'Mû kôpi',
    defaultModel: 'Modêle tî ndâ',
    freeTier: 'Niveau gratis',
    pro: 'Profi',
    free: 'Gratis',
    price: (input, output) => `${input} na yâ / ${output} na gbe tî Mtok`,
    change: 'Sanza',
    startChatting: 'Kôzo',
    docs: provider => `Âmukanda tî ${provider}`
  },
  rightSidebar: {
    emptyTitle: 'Sêngê',
    emptyBody: 'Dosiyê sô ayeke sêngê.',
    treeErrorTitle: 'Fôndo tî këkë',
    treeErrorBody: 'Këkë tî fichiers awara fôndo tî lëkëngbïngö dosiyê sô.',
    tryAgain: 'Tara lâgba',
    loadingTree: 'A yeke kâi këkë tî fichiers',
    loadingFiles: 'A yeke kâi fichiers',
    terminalHide: 'Hôn terminal',
    terminalsAria: 'Âterminal',
    terminalNew: 'Terminal finî',
    terminalCloseOthers: 'Kânga âmbênî',
    terminalCloseAll: 'Kânga kûê',
    addToChat: 'Zîa na chat',
    aria: 'Sidebar tî mbâgë tî lâ',
    panelsAria: 'Âpanêle tî sidebar tî mbâgë tî lâ',
    files: 'Système tî âfichier',
    terminal: 'Konsole',
    noFolderSelected: 'A soro kôdörö pepe',
    changeCwdTitle: 'Sanza kôdörö tî kua',
    remotePickerTitle: 'Soro kôdörö tî yongo',
    remotePickerDescription: 'Bâ âkôdörö na backend sô a kangbi.',
    remotePickerSelect: 'Soro kôdörö',
    folderTip: cwd => `${cwd} — pîka lê tî sanza kôdörö`,
    openFolder: 'Bata kôdörö',
    refreshTree: 'Dîko arbre',
    collapseAll: 'Kânga na yâ âkôdörö kûê',
    previewUnavailable: 'Tara a yeke pepe',
    couldNotPreview: path => `A lingbi tî tara ${path} pepe`,
    noProjectTitle: 'Projet a yeke pepe',
    noProjectBody: 'Bata projet ôko tî bâ âfichier tî lo na tî bâ âsanzängö.',
    noProjectOpen: 'Projet a bata pepe',
    noDiffs: 'Diff a yeke pepe',
    unreadableTitle: 'A lingbi tî dîko nî pepe',
    unreadableBody: error => `A lingbi tî dîko kôdörö sô pepe (${error}).`
  },
  preview: {
    tab: 'Bâa kôzo',
    closeOthers: 'Kânga âmbênî',
    closeToRight: 'Kânga na yamba tî mbi',
    closeAll: 'Kânga kûê',
    closePane: 'Kânga pano tî bâa kôzo',
    loading: 'A yeke kâi bâa kôzo',
    unavailable: 'Bâa kôzo ayeke dä pepe',
    opening: 'A yeke hûnda...',
    hide: 'Hôn',
    openPreview: 'Hûnda bâa kôzo',
    openInBrowser: 'Hûnda na browser',
    linkHint: '⌘/Ctrl-click tî pano tî bâa kôzo',
    sourceLineTitle: 'Klik tî sô · shift-click tî kôro · tiri na composer',
    source: 'SÔ',
    renderedPreview: 'BÂA KÔZO',
    unknownSize: 'Sêkô ayeke dä pepe',
    binaryTitle: 'Fichier sô ayeke binaire',
    largeTitle: 'Fichier sô ayeke ngbâ',
    previewAnyway: 'Bâa kôzo ndâpî',
    truncated: 'A yeke fa 512 KB tî kôzo.',
    noInlineTitle: 'Bâa kôzo na yâ ayeke dä pepe',
    edit: 'Lëkë',
    editing: 'A yeke lëkë',
    unsavedChanges: 'Âlëkëngbingö ayeke sauvegardé pepe',
    diskChangedTitle: 'Fichier alëkë na diski',
    diskChangedBody:
      'Fichier sô alëkë andâ tî hûnda mo lo. Zîa version tî mo na ndo tî lo, wala kânga âlëkëngbingö tî mo na kâi lâgba?',
    closeTab: label => `Kânga ${label}`,
    diff: 'Bambanî',
    binaryBody: label => `Tara ${label} a lingbi tî fa âtënë sô a lingbi tî dîko pepe.`,
    largeBody: (label, size) => `${label} a yeke ${size}. OpenAmer a fa gï 512 KB tî kôzo.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} a lingbi tî kangbi ndönî na yâ tî contexte.`,
    saveFailed: message => `A lingbi tî zîa pepe: ${message}`,
    overwrite: 'Zîa na ndo ni',
    discardReload: 'Zî na mû ndönî',
    console: {
      deselect: 'Zî soröngö tî ligne',
      select: 'Soro ligne',
      copyFailed: 'A lingbi tî mû sortie tî console pepe',
      copyEntry: 'Mû ligne sô',
      sendEntry: 'Tokua ligne sô na discussion',
      messages: count => `${count} tënë tî console`,
      resize: 'Sanza taille tî console tî tara',
      title: 'Console tî tara',
      selected: count => `${count} a soro`,
      sendToChat: 'Tokua na discussion',
      copySelected: 'Mû sô a soro na presse-papier',
      copyAll: 'Mû kûê na presse-papier',
      copy: 'Mû kôpi',
      clear: 'Zî kûê',
      empty: 'Tënë tî console a yeke dä pepe.',
      promptHeader: 'Console tî tara:',
      sentTitle: 'A tokua na discussion',
      sentMessage: count => `${count} tënë tî log${count === 1 ? 'y' : 'ies'} a mû na ndo tî sü tënë`
    },
    web: {
      appFailedToBoot: 'Kôzo tî app tî tara a buba',
      serverNotFound: 'A wara serveur pepe',
      failedToLoad: 'Müngö tara a buba',
      tryAgain: 'Tara ndönî',
      restarting: 'OpenAmer a yeke dïköngö...',
      askRestart: 'Hûnda OpenAmer tî dîko serveur ni',
      lookingRestart: taskId => `OpenAmer a yeke gi serveur tî tara tî dîko (${taskId})`,
      restartingTitle: 'A yeke dïköngö serveur tî tara',
      restartingMessage: 'OpenAmer a yeke kua na gbe. Bâ console tî tara tî bâ ndâ tî kua.',
      startRestartFailed: message => `A lingbi tî kôzo dïköngö serveur pepe: ${message}`,
      restartFailed: 'Dïköngö serveur a buba',
      hideConsole: 'Zî na lê console tî tara',
      showConsole: 'Fa console tî tara',
      hideDevTools: 'Zî na lê DevTools tî tara',
      openDevTools: 'Bata DevTools tî tara',
      finishedRestarting: message => `OpenAmer a sara dïköngö serveur tî tara awe${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Dïköngö serveur a buba: ${message}`,
      unknownError: 'kpälë sô a hînga nî pepe',
      restartedTitle: 'A dîko serveur tî tara',
      reloadingNow: 'A yeke mû tara ndönî fadë.',
      restartFailedTitle: 'Dïköngö tara a buba',
      restartFailedMessage: 'OpenAmer a lingbi tî dîko serveur pepe.',
      stillWorking:
        'OpenAmer a yeke kua, me résultat tî dïköngö a sï pepe. Commande tî serveur a lingbi tî yeke na lê.',
      workspaceReloading: 'Ndo tî kua a sanza, a yeke mû tara ndönî',
      fileChanged: url => `Fichier a sanza, a yeke mû tara ndönî: ${url}`,
      filesChanged: (count, url) => `${count} sanzängö tî fichier, a yeke mû tara ndönî: ${url}`,
      watchFailed: message => `A lingbi tî bâ fichier tî tara pepe: ${message}`,
      moduleMimeDescription:
        'A yeke mû âscript module na MIME type sô a lëngbi pepe. A yeke tene ndëndë andâa serveur tî fichier statique a yeke mû app Vite/React na ndo tî serveur tî projet.',
      loadFailedConsole: (code, message) => `Müngö a buba${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'A lingbi tî wara page tî tara pepe.',
      openTarget: url => `Bata ${url}`,
      fallbackTitle: 'Tara'
    }
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'Sû kïri tënë sô na mbeto tî peko',
      lateAnswerHint: 'Hündängö sô a yeke këngë pëpe. Soro yê ôko tî sû tënë ni na mbeto tî peko.',
      notReady: 'Hündängö tî ndâ tî tënë a lëngbi pepe',
      gatewayDisconnected: 'Gateway tî OpenAmer a kangbi pepe',
      sendFailed: 'A lingbi tî tokua kîri tënë pepe',
      loadingQuestion: 'A yeke müngö hündängö…',
      other: 'Mbênî (sü kîri tënë tî mo)',
      placeholder: 'Sü kîri tënë tî mo…',
      skip: 'Hön',
      skipped: 'A hön',
      continueLabel: 'Dîko',
      lateAnswer: (question, choice) => `Na ndö tî: “${question}” — kîri tënë tî mbï: ${choice}`
    },
    tool: {
      code: 'Kôdi',
      copyCode: 'Kopî kôdi',
      renderingImage: 'Sâra foto',
      copyOutput: 'Kopî yê sô afa',
      copyCommand: 'Kopî kômânde',
      copyContent: 'Kopî yê tî ndâ',
      copyUrl: 'Kopî URL',
      copyResults: 'Kopî resultat',
      copyQuery: 'Kopî hündängö',
      copyFile: 'Kopî fichier',
      copyPath: 'Kopî lêgë',
      outputAlt: 'Yê tî kua sô afa',
      rawResponse: 'Kïri tënë tî ndâ',
      copyActivity: 'Kopî kua',
      recoveredOne: 'A kîri na lêgë na peko tî étape ôko sô alü',
      failedOne: 'Étape ôko alü',
      statusRunning: 'A yeke sâra kua',
      statusError: 'Fündä',
      statusRecovered: 'A kîri na lêgë',
      statusDone: 'A lü',
      actions: {
        read: 'Dîko',
        reading: 'A yeke dîko',
        opened: 'A yö',
        opening: 'A yeke yö',
        failedToOpen: 'A yö pëpe',
        searched: 'A hündä',
        searching: 'A yeke hündä',
        ran: 'A sâra',
        running: 'A yeke sâra kua',
        ranCode: 'A sâra kôdi',
        runningCode: 'A yeke sâra script'
      },
      prefixes: {
        browser: 'Navigatëre',
        web: 'Netz'
      },
      titles: {
        browser_click: {
          done: 'A klîke yê tî kâsê',
          pending: 'A yeke klîke yê tî kâsê',
          pendingAction: 'A yeke klîke'
        },
        browser_fill: {
          done: 'A zîa yê na fômê',
          pending: 'A yeke zîa yê na fômê',
          pendingAction: 'A yeke zïängö'
        },
        browser_navigate: {
          done: 'A bata page',
          pending: 'A yeke batängö page',
          pendingAction: 'A yeke batängö'
        },
        browser_snapshot: {
          done: 'A mû ata tî page',
          pending: 'A yeke müngö ata tî page',
          pendingAction: 'A yeke müngö'
        },
        browser_take_screenshot: {
          done: 'A mû ata tî écran',
          pending: 'A yeke müngö ata tî écran',
          pendingAction: 'A yeke müngö'
        },
        browser_type: {
          done: 'A sü na page',
          pending: 'A yeke süngö na page',
          pendingAction: 'A yeke süngö'
        },
        clarify: {
          done: 'A hûnda hündängö',
          pending: 'A yeke hûndängö',
          pendingAction: 'A yeke hûndängö'
        },
        cronjob: {
          done: 'Kua tî cron',
          pending: 'A yeke zïängö kua tî cron na tongo',
          pendingAction: 'A yeke zïängö na tongo'
        },
        edit_file: {
          done: 'A sanza fichier',
          pending: 'A yeke sanzängö fichier',
          pendingAction: 'A yeke sanzängö'
        },
        execute_code: {
          done: 'A sara code',
          pending: 'A yeke särängö script',
          pendingAction: 'A yeke särängö script'
        },
        image_generate: {
          done: 'A sara ata',
          pending: 'A yeke särängö ata',
          pendingAction: 'A yeke särängö'
        },
        list_files: {
          done: 'A fa âfichier',
          pending: 'A yeke fängö âfichier',
          pendingAction: 'A yeke fängö'
        },
        patch: {
          done: 'A lëkë fichier na patch',
          pending: 'A yeke lëkëngö fichier na patch',
          pendingAction: 'A yeke lëkëngö na patch'
        },
        read_file: {
          done: 'A dîko fichier',
          pending: 'A yeke dïköngö fichier',
          pendingAction: 'A yeke dïköngö'
        },
        search_files: {
          done: 'A gi na âfichier',
          pending: 'A yeke gïngö na âfichier',
          pendingAction: 'A yeke gïngö'
        },
        session_search_recall: {
          done: 'A gi na histoire tî âsession',
          pending: 'A yeke gïngö na histoire tî âsession',
          pendingAction: 'A yeke gïngö'
        },
        terminal: {
          done: 'A sara commande',
          pending: 'A yeke särängö commande',
          pendingAction: 'A yeke kua'
        },
        todo: {
          done: 'A lëkë âtâche',
          pending: 'A yeke lëkëngö âtâche',
          pendingAction: 'A yeke lëkëngö'
        },
        vision_analyze: {
          done: 'A bâ ata',
          pending: 'A yeke bängö ata',
          pendingAction: 'A yeke bängö'
        },
        web_extract: {
          done: 'A dîko page web',
          pending: 'A yeke dïköngö page web',
          pendingAction: 'A yeke dïköngö'
        },
        web_search: {
          done: 'A gi na web',
          pending: 'A yeke gïngö na web',
          pendingAction: 'A yeke gïngö'
        },
        write_file: {
          done: 'A sanza fichier',
          pending: 'A yeke sanzängö fichier',
          pendingAction: 'A yeke sanzängö'
        }
      },
      recoveredMany: count => `A wara lêgë ndönî na pekô tî ${count} étape sô a buba`,
      failedMany: count => `${count} étape a buba`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `A yeke särängö ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `A yeke särängö ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'A yeke müngö session',
      showEarlier: 'Fa âtënë tî kôzo',
      loadingResponse: 'OpenAmer a yeke müngö kîri tënë',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Bängö ndâ',
      today: time => `Lâkûi, ${time}`,
      yesterday: time => `Bîrï, ${time}`,
      copy: 'Mû kôpi',
      refresh: 'Dîko',
      moreActions: 'Âsärängö tî pekô',
      branchNewChat: 'Branch na discussion ya sï',
      dismissError: 'Kânga kpälë',
      readAloudFailed: 'Dïköngö na yângâ a buba',
      preparingAudio: 'A yeke lëkëngö son...',
      stopReading: 'Kânga dïköngö',
      readAloud: 'Dîko na yângâ',
      editMessage: 'Sanza tënë',
      expandMessage: 'Bata tënë',
      scrollToBottom: 'Gue na gbe',
      stop: 'Kânga',
      restorePrevious: 'Kîri na checkpoint tî kôzo',
      restoreCheckpoint: 'Kîri na checkpoint',
      restoreFromHere: 'Kîri na checkpoint — dîko särängö na hündängö sô',
      restoreTitle: 'Kîri na checkpoint sô?',
      restoreBody: 'Ye kûê na pekô tî hündängö sô a zî nî na yâ tî discussion, na hündängö a sara kua ndönî la.',
      restoreConfirm: 'Kîri & dîko',
      restoreNext: 'Kîri na checkpoint tî pekô',
      goForward: 'Gue na kôzo',
      sendEdited: 'Tokua tënë sô a sanza',
      attachingFile: 'A yeke kangbïngö…'
    },
    approval: {
      gatewayDisconnected: 'Gateway tî OpenAmer a kangbi pepe',
      sendFailed: 'A lingbi tî tokua kîri tënë tî zïängö mabôko pepe',
      run: 'Sära',
      command: 'Commande',
      moreOptions: 'Âoption tî pekô tî zïängö mabôko',
      allowSession: 'Zîa lêgë na session sô',
      alwaysAllowMenu: 'Zîa lêgë lâkûê…',
      jumpToApproval: 'A lingbi tî zîa mabôko',
      reject: 'Kânga',
      alwaysTitle: 'Zîa lêgë na commande sô lâkûê?',
      alwaysDescription: pattern =>
        `Sô a zîa pattern “${pattern}” na liste tî lêgë tî mo tî lâkûê (~/.openamer/config.yaml). OpenAmer a hûnda mo pepe tî âcommande ndâ sô — na session sô wala na âsession tî pekô.`,
      alwaysAllow: 'Zîa lêgë lâkûê'
    }
  },
  common: {
    apply: 'Sära',
    back: 'Kîri',
    save: 'Zîa',
    saving: 'A yeke zïängö…',
    cancel: 'Kânga',
    change: 'Sanza',
    choose: 'Soro',
    clear: 'Zî kûê',
    close: 'Kânga',
    collapse: 'Kânga na yâ',
    confirm: 'Zîa mabôko',
    connect: 'Kangbi',
    connecting: 'A yeke kangbïngö',
    continue: 'Dîko',
    copied: 'A mû kôpi',
    copy: 'Mû kôpi',
    copyFailed: 'Müngö kôpi a buba',
    delete: 'Zî',
    docs: 'Âmukanda',
    done: 'A sara awe',
    error: 'Kpälë',
    expand: 'Bata',
    failed: 'A buba',
    formatJson: 'Lëkë JSON',
    free: 'Gratis',
    loading: 'A yeke müngö…',
    notSet: 'A zîa pepe',
    refresh: 'Dîko',
    remove: 'Zî',
    replace: 'Zîa na ndo ni',
    retry: 'Dîko',
    run: 'Sära',
    send: 'Tokua',
    set: 'Zîa',
    skip: 'Hön',
    update: 'Lëkë',
    tryHint: term => `Tara “${term}”`,
    on: 'A zîa',
    off: 'A zîa pepe'
  },
  fileMenu: {
    revealFinder: 'Fa na Finder',
    revealExplorer: 'Fa na File Explorer',
    revealFileManager: 'Bata kôdörö ni',
    revealInSidebar: 'Fa na yâ tî âfichier',
    copyPath: 'Mû lêgë',
    copyRelativePath: 'Mû lêgë tî nî',
    rename: 'Sanza iri…',
    delete: 'Zî',
    renameTitle: 'Sanza iri',
    renameLabel: 'Iri ya sï',
    deleteTitle: name => `Zî ${name}?`,
    deleteBody: 'A yeke mû nî na Trash — mo lingbi tî kîri nî na yâ.',
    pathCopied: 'A mû lêgë awe'
  },
  boot: {
    ready: 'OpenAmer Desktop a lëngbi awe',
    desktopBootFailedWithMessage: message => `Kôzo tî Desktop a buba: ${message}`,
    steps: {
      connectingGateway: 'A yeke kangbïngö na gateway tî desktop',
      loadingSettings: 'A yeke müngö âmbängö tî OpenAmer',
      loadingSessions: 'A yeke müngö âsession tî fadë',
      startingDesktopConnection: 'A yeke kôzo kangbïngö tî desktop',
      startingOpenAmerDesktop: 'A yeke kôzo OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Processus tî gbe tî OpenAmer a gue awe.',
      backgroundExitedDuringStartup: 'Processus tî gbe tî OpenAmer a gue awe na yâ tî kôzo.',
      backendStopped: 'Backend a kânga awe',
      desktopBootFailed: 'Kôzo tî Desktop a buba',
      gatewayConnectionLost: 'E girisa kangbïngö na gateway',
      gatewaySignInRequired: 'A lingbi tî sü mabôko na gateway',
      ipcBridgeUnavailable: 'Pont IPC tî desktop a yeke pepe.'
    },
    failure: {
      title: 'OpenAmer a lingbi tî kôzo pepe',
      description:
        'Gateway tî gbe a gä pepe. Tara mbênî lêgë tî lëkëngö na gbe. Ndo ôko la a zî âdiscussion wala âmbängö tî mo pepe.',
      remoteTitle: 'A lingbi tî sü mabôko na gateway tî yongo',
      remoteDescription:
        'Session tî gateway tî yongo tî mo a sï na pekô. Sü mabôko ndönî tî kangbi ndönî. A zî âdiscussion wala âmbängö tî mo pepe.',
      retry: 'Dîko',
      repairInstall: 'Lëkë installation',
      useLocalGateway: 'Sära kua na gateway tî ndo',
      gatewaySettings: 'Âmbängö tî gateway',
      back: 'Kîri',
      openLogs: 'Bata âlog',
      repairHint: 'Lëkëngö a sara installation ndönî, a lingbi âminute mîngi na ndo ya sï.',
      remoteSignInHint: signInLabel =>
        `A zî mo na yâ tî browser session tî yongo sô a bata, na pekô a bata ${signInLabel}. Sära kua na gateway tî ndo tî sanza na backend sô a yeke na yâ tî app.`,
      signOutAndSignIn: 'Zî mabôko & sü mabôko',
      remoteFailureHint: 'Bâ URL tî gateway na sü mabôko na yâ tî âmbängö tî gateway, wala sanza na gateway tî ndo.',
      hideRecentLogs: 'Zî na lê âlog tî fadë',
      showRecentLogs: 'Fa âlog tî fadë',
      signedInTitle: 'Mo sü mabôko awe',
      signedInMessage: 'A yeke kangbi ndönî na gateway tî yongo…',
      signInIncompleteTitle: 'Sü mabôko a sï pepe',
      signInIncompleteMessage: 'Fenêtre tî sü mabôko a kânga kôzo tî sï.',
      signInFailed: 'Sü mabôko a buba',
      signInToRemoteGateway: 'Sü mabôko na gateway tî yongo',
      signInWithProvider: provider => `Sü mabôko na ${provider}`,
      identityProvider: 'wamüngö tî iri tî mo'
    }
  },
  notifications: {
    region: 'Âtënë tî hînga',
    hide: 'Zî na lê',
    show: 'Fa',
    more: count => `${count} mbênî ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Zî kûê',
    dismiss: 'Kânga tënë tî hînga',
    details: 'Ndâ tî tënë',
    copyDetail: 'Mû ndâ tî tënë',
    copyDetailFailed: 'Müngö ndâ tî tënë a buba',
    backendOutOfDateTitle: 'Backend a yeke kôzo awe',
    backendOutOfDateMessage:
      'Backend tî OpenAmer tî mo a yeke kôzo ndurü na desktop sô, a lingbi tî sara kua nzönî pepe. Lëkë nî tî zîa âla ôko.',
    installMethodUnsupportedTitle: 'Lêgë tî installation sô a yeke pepe',
    updateOpenAmer: 'Lëkë OpenAmer',
    updateReadyTitle: 'Lëkëngö a sara awe',
    updateReadyMessage: count => `${count} sanzängö ya sï${count === 1 ? '' : 's'} a yeke.`,
    seeWhatsNew: 'Bâ âye ya sï',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT a lingbi ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs a kânga API key (401).',
      gatewayAuthFailed: 'Sü mabôko na gateway a buba — bâ API_SERVER_KEY tî mo.',
      methodNotAllowed: 'Backend tî desktop a kânga demande sô (405 Method Not Allowed). Tara dîko OpenAmer Desktop.',
      microphonePermission: 'A kânga lêgë tî microphone.',
      openaiRejectedApiKey: 'OpenAI a kânga API key ni.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a kânga API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS a lingbi VOICE_TOOLS_OPENAI_KEY wala OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Lëkë speech-to-text tî sara kua na mode tî yângâ.',
      couldNotStartSession: 'Kôzo session tî yângâ a buba',
      microphoneAccessDenied: 'A kânga lêgë tî microphone.',
      microphoneConstraintsUnsupported: 'Appareil sô a yeke na lêgë tî microphone pepe.',
      microphoneFailed: 'Microphone a buba',
      microphoneInUse: 'Mbênî application a sara kua na microphone awe.',
      microphonePermissionDenied: 'A kânga lêgë tî microphone.',
      microphoneStartFailed: 'Kôzo enregistrement tî microphone a buba',
      microphoneUnsupported: 'Runtime sô a yeke na lêgë tî enregistrement tî microphone pepe.',
      noMicrophone: 'A wara microphone pepe.',
      noSpeechDetected: 'A mä tënë pepe',
      playbackFailed: 'Müngö yângâ a buba',
      recordingFailed: 'Enregistrement tî yângâ a buba',
      transcriptionFailed: 'Sanzängö yângâ na mukanda a buba',
      transcriptionUnavailable: 'Sanzängö yângâ na mukanda a yeke dä pepe.',
      tryRecordingAgain: 'Tara enregistrement ndönî.',
      unavailable: 'Yângâ a yeke pepe'
    },
    native: {
      approvalTitle: 'A lingbi tî zîa mabôko',
      approveAction: 'Zîa mabôko',
      rejectAction: 'Kânga',
      inputTitle: 'A lingbi tî mû tënë',
      inputBody: 'OpenAmer a yeke küi tënë tî mo.',
      turnDoneTitle: 'OpenAmer a sara awe',
      turnDoneBody: 'Kîri tënë a lëngbi awe.',
      turnErrorTitle: 'Mbâgë tî kua a buba',
      backgroundDoneTitle: 'Kua tî gbe a sara awe',
      backgroundFailedTitle: 'Kua tî gbe a buba',
      creditsTitle: 'Âcrédit'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendu logiciel a yeke na kua — a bâ écran tî yongo (${reason}). A zîa GPU acceleration pepe tî kânga flickering.`
  },
  billingBlock: {
    titleOpenamer: 'Âcrédit tî OpenAmer a kûi awe',
    titleProvider: provider => `Âcrédit a kûi awe — ${provider}`,
    fallbackMessage: 'Compte tî mo a kûi âcrédit. Mû âcrédit tî kôzo.',
    openBilling: 'Bata facturation',
    addCredits: 'Mû âcrédit',
    dismiss: 'Kânga'
  },
  titlebar: {
    hideSidebar: 'Zî na lê sidebar',
    showSidebar: 'Fa sidebar',
    search: 'Gi',
    searchTitle: 'Gi âsession, âlê, na âsärängö',
    swapSidebarSides: 'Sanza mbâgë tî sidebar',
    swapSidebarSidesTitle: 'Sanza mbâgë tî âsession na tî browser tî âfichier',
    hideRightSidebar: 'Zî na lê sidebar tî mbâgë tî lâ',
    showRightSidebar: 'Fa sidebar tî mbâgë tî lâ',
    muteHaptics: 'Kânga haptics',
    unmuteHaptics: 'Bata haptics',
    openSettings: 'Bata âmbängö',
    openStarmap: 'Bata graph tî mémoire',
    openKeybinds: 'Âlêgë tî clavier',
    layoutEditor: 'Wasü mbängö tî lê',
    layoutEditorTitle: 'Wasü mbängö tî lê — ⌘-click a dîko mbängö ni',
    minimize: 'Kété',
    maximize: 'Kota',
    closeWindow: 'Kânga'
  },
  keybinds: {
    title: 'Âlêgë tî clavier',
    subtitle: open => `Pîka lêgë ôko tî sanza nî · ${open} a bata panêle sô ndönî.`,
    search: 'Gi âlêgë…',
    rebind: 'Sanza lêgë',
    reset: 'Dîko na ndâ',
    resetAll: 'Dîko kûê',
    pressKey: 'Pîka touche ôko…',
    set: 'a zîa',
    conflictWith: label => `A kangbi nî na “${label}” ndönî`,
    categories: {
      composer: 'Ndo tî sü tënë',
      profiles: 'Âprofil',
      session: '会话',
      navigation: 'Âlêgë',
      view: 'Lê'
    },
    actions: {
      'keybinds.openPanel': 'Bata âlêgë tî clavier',
      'nav.commandPalette': 'Bata palette tî commande',
      'nav.commandCenter': 'Bata centre tî commande',
      'nav.settings': 'Bata âmbängö',
      'nav.profiles': 'Bata âprofil',
      'nav.skills': 'Bata âcompétence',
      'nav.messaging': 'Bata âtënë',
      'nav.artifacts': 'Bata âartefact',
      'nav.cron': 'Bata âkua sô a zîa na tongo',
      'nav.agents': 'Bata âagent',
      'session.new': 'Session ya sï',
      'session.newTab': 'Onglet ya sï tî session',
      'session.newWindow': 'Fenêtre ya sï',
      'session.next': 'Session tî pekô',
      'session.prev': 'Session sô a hön',
      'session.slot.1': 'Sanza na session tî fadë 1',
      'session.slot.2': 'Sanza na session tî fadë 2',
      'session.slot.3': 'Sanza na session tî fadë 3',
      'session.slot.4': 'Sanza na session tî fadë 4',
      'session.slot.5': 'Sanza na session tî fadë 5',
      'session.slot.6': 'Sanza na session tî fadë 6',
      'session.slot.7': 'Sanza na session tî fadë 7',
      'session.slot.8': 'Sanza na session tî fadë 8',
      'session.slot.9': 'Sanza na session tî fadë 9',
      'session.focusSearch': 'Gi âsession',
      'session.togglePin': 'Kangbi / zî kangbïngö tî session sô',
      'workspace.newWorktree': 'Worktree ya sï',
      'composer.focus': 'Zîa lê na ndo tî sü tënë',
      'composer.modelPicker': 'Bata soro tî modêle',
      'composer.voice': 'Kôzo / kânga tënë na yângâ',
      'view.toggleSidebar': 'Bata/kânga sidebar tî âsession',
      'view.toggleRightSidebar': 'Bata/kânga browser tî âfichier',
      'view.toggleReview': 'Bata/kânga pane tî bängö',
      'view.showFiles': 'Fa browser tî âfichier',
      'view.showTerminal': 'Bata/kânga terminal',
      'view.newTerminal': 'Terminal ya sï',
      'view.nextTerminal': 'Terminal tî pekô',
      'view.prevTerminal': 'Terminal sô a hön',
      'view.closeTerminal': 'Kânga terminal',
      'view.terminalSelection': 'Tokua sô a soro na terminal na ndo tî sü tënë',
      'view.closeTab': 'Kânga onglet',
      'view.reopenTab': 'Bata onglet sô a kânga',
      'view.flipPanes': 'Sanza mbâgë tî sidebar',
      'appearance.toggleMode': 'Sanza lê / vuko',
      'profile.default': 'Sanza na profil tî ndâ',
      'profile.switch.1': 'Sanza na profil 1',
      'profile.switch.2': 'Sanza na profil 2',
      'profile.switch.3': 'Sanza na profil 3',
      'profile.switch.4': 'Sanza na profil 4',
      'profile.switch.5': 'Sanza na profil 5',
      'profile.switch.6': 'Sanza na profil 6',
      'profile.switch.7': 'Sanza na profil 7',
      'profile.switch.8': 'Sanza na profil 8',
      'profile.switch.9': 'Sanza na profil 9',
      'profile.switch.10': 'Sanza na profil 10',
      'profile.switch.11': 'Sanza na profil 11',
      'profile.switch.12': 'Sanza na profil 12',
      'profile.switch.13': 'Sanza na profil 13',
      'profile.switch.14': 'Sanza na profil 14',
      'profile.switch.15': 'Sanza na profil 15',
      'profile.switch.16': 'Sanza na profil 16',
      'profile.switch.17': 'Sanza na profil 17',
      'profile.switch.18': 'Sanza na profil 18',
      'profile.next': 'Profil tî pekô',
      'profile.prev': 'Profil sô a hön',
      'profile.toggleAll': 'Bata/kânga lê tî âprofil kûê',
      'profile.create': 'Sära profil',
      'composer.send': 'Tokua tënë',
      'composer.newline': 'Zîa ligne ya sï',
      'composer.steer': 'Zîa lêgë tî kua sô a yeke kua',
      'composer.queue': 'Zîa tënë na file',
      'composer.sendQueued': 'Tokua kua tî pekô sô a zîa na file',
      'composer.mention': 'Fa âfichier, âkôdörö, âURL',
      'composer.slash': 'Palette tî commande na slash',
      'composer.help': 'Mabôko tî ndurü',
      'composer.history': 'Dîko popover / histoire',
      'composer.cancel': 'Kânga popover · kânga särängö'
    }
  },
  language: {
    label: 'Yângâ tî kodëro',
    description: 'Soro yângâ tî kodëro tî interface tî desktop.',
    saving: 'A yeke zïängö yângâ tî kodëro…',
    saveError: 'Lëkëngö yângâ tî kodëro a buba',
    switchTo: 'Sanza yângâ tî kodëro',
    searchPlaceholder: 'Gi âyângâ tî kodëro…',
    noResults: 'A wara yângâ tî kodëro pepe'
  },
  skills: {
    tabSkills: 'Âcompétence',
    tabToolsets: 'Âoutil',
    tabMcp: 'MCP',
    tabHub: 'Bâ Hub',
    all: 'Kûê',
    searchSkills: 'Gi âcompétence...',
    searchToolsets: 'Gi âoutil...',
    refresh: 'Dîko âcompétence',
    refreshing: 'A yeke dïköngö âcompétence',
    loading: 'A yeke müngö âcapacité...',
    noSkillsTitle: 'A wara compétence pepe',
    noSkillsDesc: 'Tara gïngö sô a yeke kota ndurü wala mbâgë tî pekô.',
    noToolsetsTitle: 'A wara toolset pepe',
    noToolsetsDesc: 'Tara hündängö sô a yeke kota ndurü.',
    noDescription: 'Ndâ tî tënë a yeke pepe.',
    configured: 'A lëkë nî',
    needsKeys: 'A lingbi âclé',
    visionModelHint:
      'Bängö a sara kua na config tî modêle tî mabôko tî mo — a soro modêle sô a lingbi tî bâ ata la, la pepe tî wamüngö ôko na ôko.',
    visionModelLink: 'Soro modêle tî bängö na Mbängö → Models',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolset a zîa`,
    configureToolset: label => `Lëkë ${label}`,
    toggleToolset: label => `Sanza toolset ${label}`,
    skillsLoadFailed: 'Müngö âcompétence a buba',
    toolsetsRefreshFailed: 'Dïköngö toolset a buba',
    skillEnabled: 'A zîa compétence',
    skillDisabled: 'A zîa compétence pepe',
    toolsetEnabled: 'A zîa toolset',
    toolsetDisabled: 'A zîa toolset pepe',
    appliesToNewSessions: name => `${name} a sara kua na âsession ya sï.`,
    failedToUpdate: name => `Lëkëngö ${name} a buba`,
    sortMostUsed: 'Sô a sara kua na nî mîngi',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Sô a sara kua na nî mîngi',
    sortLeastUsedAsc: '↑ Sô a sara kua na nî ndurü',
    enableAll: 'Zîa kûê',
    disableAll: 'Zîa kûê pepe',
    disableUnused: 'Zîa sô a sara kua na nî pepe',
    bulkUpdated: count => `A lëkë ${count} ${count === 1 ? 'item' : 'items'} tî âsession ya sï.`,
    bulkNoChange: 'Ye ôko tî sanza pepe.',
    usageCount: count => `a sara kua ${count}×`,
    provenance: {
      agent: 'Sô a hînga',
      bundled: 'Sô a yeke na yâ',
      hub: '中心'
    },
    emptyNoneFound: noun => `A wara ${noun} pepe`,
    emptyNothingMatches: query => `Ye ôko a lëngbi na “${query}” pepe.`,
    emptyNoneAvailable: noun => `A yeke na ${noun} pepe.`,
    changesApplyNewSessions: 'Âsanzängö a sara kua na âsession ya sï.',
    skillUpdated: 'A lëkë compétence',
    edit: 'Sanza',
    archive: 'Bata na yâ',
    skillArchivedTitle: 'A bata compétence na yâ',
    skillArchivedMessage: 'A lingbi tî kîri nî na nî na openamer curator restore.',
    hub: {
      searchPlaceholder: 'Gi na yâ tî hub tî âcompétence',
      search: 'Gi',
      searching: 'A yeke gïngö...',
      connectingHubs: 'A yeke kangbïngö na âhub tî âcompétence...',
      connectedHubs: 'Âhub sô a kangbi:',
      featured: 'Âcompétence sô a fa',
      landingHint:
        'Gi na yâ tî hub tî bâ âcompétence sô a lingbi tî lëkë na index officiel, GitHub, na ândo tî communauté.',
      noResults: 'A wara compétence sô a lëngbi na nî pepe na yâ tî hub.',
      resultCount: (count, ms) => `${count} sô a wara${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tongo a hön: ${sources}`,
      installed: 'A lëkë nî',
      install: 'Lëkë',
      installing: 'A yeke lëkëngö...',
      uninstall: 'Zî nî',
      uninstalling: 'A yeke zïngö nî...',
      updateAll: 'Lëkë sô a lëkë awe',
      updating: 'A yeke lëkëngö...',
      preview: 'Tara',
      scan: 'Bâ ndâ',
      scanning: 'A yeke bängö ndâ...',
      close: 'Kânga',
      files: 'Âfichier',
      noReadme: 'Compétence sô a yeke na tara SKILL.md pepe.',
      trust: {
        builtin: 'tî yâ',
        trusted: 'sô a zîa kôlï',
        community: 'tî communauté'
      },
      verdictSafe: 'Nzönî',
      verdictCaution: 'Bâ nzönî',
      verdictDangerous: 'Sïönî',
      policyAllow: 'A zîa lêgë tî lëkë',
      policyAsk: 'Bâ nî kôzo tî lëkë',
      policyBlock: 'Politique a kânga lëkëngö',
      findings: count => `${count} sô a wara${count === 1 ? '' : 's'}`,
      noFindings: 'A wara kpälë tî sécurité pepe.',
      installStarted: name => `A yeke lëkëngö ${name}...`,
      uninstallStarted: name => `A yeke zïngö ${name}...`,
      updateStarted: 'A yeke lëkëngö âcompétence sô a lëkë awe...',
      actionFailed: 'Särängö compétence a buba',
      actionLog: 'Log tî âsärängö',
      loadFailed: 'Müngö hub tî âcompétence a buba',
      previewFailed: 'Tara compétence a buba',
      scanFailed: 'Bängö ndâ tî sécurité a buba',
      searchFailed: 'Gïngö na hub a buba'
    },
    tabPlugins: 'Âplugin',
    searchPlugins: 'Huru plugins...',
    pluginsCount: n => `${n} âplugin`,
    pluginsEmptyTitle: 'Kete plugin ayeke mû',
    pluginsEmptyDesc: 'Installe oko na Git repository na ndo - plugins ti agent ayeke kete kô ti kôti na ndo',
    pluginsNoMatch: 'Kete plugin ayeke match na recherche ti mo',
    pluginsLoadFailed: 'Kete mû plugins',
    pluginsInstall: 'Zîa',
    pluginsInstallOk: name => `Plugin "${name}" ayeke installé`,
    pluginsInstallFailed: 'Installation ayeke fâ',
    pluginsInstallPlaceholder: 'owner/repo wala https://github.com/owner/repo',
    pluginsRescan: 'Huru ansênê',
    pluginsRescanFailed: 'Huru ansênê ayeke fâ',
    pluginsStatusDisabled: 'kôti kô',
    pluginsStatusEnabled: 'kôti',
    pluginsSearchFailed: 'Recherche GitHub ayeke fâ',
    pluginsDiscoverAction: query => `Huru na GitHub pou "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ndo-ngbâ so a zîa markë openamer-plugin tî "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kete ayeke na GitHub pou "${query}" — recherche ayeke hure kete repositories li ayeke na topic openamer-plugin, na recherche GitHub li ayeke kôti kô ayeke na limite. Installe owner/repo li ayeke exact na ndo.`,
    pluginsStatusInactive: 'a sara kua pëpe',
    pluginsToggleFailed: 'Kete mû changé état ti plugin'
  },
  starmap: {
    title: 'Graph tî mémoire',
    subtitle: (nodes, clusters) => `${nodes} compétence na yâ tî ${clusters} mbâgë`,
    close: 'Kânga graph tî mémoire',
    refresh: 'Dîko',
    memory: 'Mémoire',
    filterAll: 'Kûê',
    filterUsed: 'Sô a sara kua na nî',
    filterLearned: 'Sô a hînga',
    viewGraph: '图表',
    loadFailed: 'A lingbi tî mû graph tî mémoire pepe',
    loading: 'A yeke müngö…',
    emptyTitle: 'A hînga ye ôko pepe',
    emptyDesc: 'Tongana OpenAmer a sara âcompétence na âmémoire tî kua tî mo, a yeke bâ âla la.',
    share: 'Tokua map',
    shareHint:
      'Mû code ni tî tokua map sô, wala zîa ôko tî mû nî. A yeke gï na mbängö tî lê, a yeke na mémoire wala tënë tî compétence tî mo pepe.',
    shareTitle: 'Mû na yâ / zî na gbe map',
    sharePlaceholder: 'Zîa code tî map…',
    copy: 'Mû code tî map',
    copied: 'A mû kôpi awe!',
    importMap: 'Mû map na yâ',
    importBtn: 'Mû',
    importEmpty: 'Zîa code tî map tî mû nî.',
    importSuccess: nodes => `A mû map sô a yeke na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'map sô a mû na yâ',
    resetToMine: 'Kîri na map tî mbï'
  },
  agents: {
    close: 'Kânga âagent',
    title: 'Arbre tî âagent',
    subtitle: 'Särängö kua tî âsubagent tî mbâgë tî kua sô.',
    emptyTitle: 'Subagent ôko a yeke kua pepe',
    emptyDesc: 'Tongana mbâgë tî kua a mû kua na âagent, âagent tî môlengê a fa ndâ tî kua tî âla la.',
    running: 'A yeke kua',
    failed: 'A buba',
    done: 'A sara awe',
    streaming: 'A yeke fa',
    files: 'Âfichier',
    moreFiles: count => `+${count} fichier tî pekô`,
    delegation: index => `Müngö kua ${index}`,
    workers: count => `${count} wakua`,
    workersActive: count => `${count} a yeke kua`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'} na kua`,
    activeCount: count => `${count} a yeke kua`,
    failedCount: count => `${count} a buba`,
    toolsCount: count => `${count} outil`,
    filesCount: count => `${count} fichier`,
    updatedAgo: age => `a lëkë ${age}`,
    ageNow: 'fadë',
    ageSeconds: seconds => `${seconds}s a hön`,
    ageMinutes: minutes => `${minutes}m a hön`,
    ageHours: hours => `${hours}h a hön`,
    ageDays: days => `${days}d a hön`,
    durationSeconds: seconds => `${seconds}个`,
    durationMinutes: (minutes, seconds) => `${minutes} minit ${seconds} sëkond`,
    tokens: value => `${value} tokëni`
  },
  commandCenter: {
    close: 'Kânga centre tî commande',
    paletteTitle: 'Palette tî commande',
    back: 'Kîri',
    searchPlaceholder: 'Gi âsession, âlê, na âsärängö',
    goTo: 'Gue na',
    goToSession: 'Gue na session',
    branches: 'Âbranch',
    commands: 'Âcommande',
    startInBranch: branch => `Discussion ya sï na yâ tî ${branch}`,
    commandCenter: 'Centre tî commande',
    appearance: 'Lêgë tî lê',
    settings: 'Âmbängö',
    changeTheme: 'Sanza têma',
    changeColorMode: 'Sanza mode tî kôlô…',
    pets: {
      title: 'Ânyama',
      placeholder: 'Gi ânyama…',
      loading: 'A yeke müngö galerie tî petdex…',
      error: 'A lingbi tî wara galerie tî petdex pepe.',
      staleBackend: 'Dîko OpenAmer tî sara kua na ânyama — backend a yeke kôzo na ye sô.',
      empty: 'Nyama sô a lëngbi a yeke pepe.',
      turnOff: 'Zîa pepe',
      turnOn: 'Zîa',
      installed: 'A lëkë nî',
      generatedTag: 'A sara nî',
      adoptFailed: 'A lingbi tî mû nyama sô pepe.',
      toggleFailed: 'A lingbi tî sanza nyama ni pepe.',
      noneAvailable: 'Nyama a yeke pepe — soro ôko na gbe tî lëkë nî.'
    },
    generatePet: {
      title: 'Sära nyama',
      placeholder: 'Fa nyama tî särängö nî…',
      promptHint: 'Sü ndâ tî tënë, na pekô pîka Enter tî sara âlê usïö.',
      readyHint: 'Pîka Enter tî sara âlê usïö na ndâ tî tënë tî mo.',
      generate: 'Sära',
      generating: 'A yeke särängö…',
      retry: 'Dîko',
      hatch: 'Sï',
      spawning: 'A yeke särängö…',
      hatching: 'A yeke särängö nyama tî mo…',
      hatchingSub: 'A yeke zîa fini na lo…',
      hatched: 'A sï awe!',
      hatchRow: (_state, done, total) => `A yeke sü frame ${done} na yâ tî ${total}…`,
      hatchComposing: 'A yeke kânga nî ôko…',
      hatchSaving: 'A yeke ndurü awe…',
      namePlaceholder: 'Iri tî nyama tî mo',
      staleBackend: 'Lëkë OpenAmer tî sära ânyama.',
      backgroundHint: 'Mo lingbi tî kânga sô — OpenAmer a hînga mo tongana a sara awe.',
      slowProviderHint: 'Sô a lingbi âminute mîngi',
      remix: 'Sanza ndönî',
      remixConfirmTitle: 'Sanza lê sô ndönî?',
      remixConfirmBody: 'Sô a sara âbrouillon ya sï na ndâ tî sô. A lingbi âminute mîngi.',
      genericError: 'Särängö a buba — tara ndönî wala soro mbênî ndâ tî tënë.',
      referenceImageTooLarge: 'Ata tî ndâ a yeke kota ndurü. Sära kua na ôko sô a yeke na gbe tî 16 MB.',
      referenceImageInvalid: 'A lingbi tî dîko ata tî ndâ sô pepe. Tara PNG, JPG, WebP, wala GIF.',
      adopt: 'Mû',
      startOver: 'Dîko na ndâ'
    },
    installTheme: {
      title: 'Lëkë têma…',
      pageTitle: 'Lëkë têma',
      placeholder: 'Gi na yâ tî VS Code Marketplace...',
      loading: 'A yeke gïngö na yâ tî Marketplace...',
      error: 'A lingbi tî wara Marketplace pepe.',
      empty: 'Têma sô a lëngbi a yeke pepe.',
      install: 'Lëkë',
      installing: 'A yeke lëkëngö...',
      installed: 'A lëkë nî',
      installs: count => `${count} installation`
    },
    settingsFields: 'Ândo tî âmbängö',
    mcpServers: 'Âsêrvêre MCP',
    archivedChats: 'Âdiscussion tî kôzo',
    sections: {
      maintenance: 'Lëkëngö',
      sessions: 'Âsession',
      system: 'Système',
      usage: 'Särängö kua'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostic, âcopie tî bata, wabata, na âdonnée tî mémoire',
      sessions: 'Gi na lëkë âsession',
      system: 'Statut, âlog, na âsärängö tî système',
      usage: 'Token, coût, na kua tî âcompétence na yâ tî tongo'
    },
    nav: {
      newChat: {
        title: 'Session ya sï',
        detail: 'Kôzo session ya sï'
      },
      settings: {
        title: 'Âmbängö',
        detail: 'Lëkë OpenAmer desktop'
      },
      skills: {
        title: 'Âcapacité',
        detail: 'Âcompétence, âoutil, na âsêrvêre MCP'
      },
      messaging: {
        title: 'Âtënë',
        detail: 'Lëkë Telegram, Slack, Discord, na âsô tî pekô'
      },
      artifacts: {
        title: 'Âartefact',
        detail: 'Bâ âye sô a sara'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panêle tî âsession',
        detail: 'Gi, kangbi, na lëkë âsession'
      },
      system: {
        title: 'Panêle tî système',
        detail: 'Statut tî gateway, âlog, dïköngö/lëkëngö'
      },
      usage: {
        title: 'Panêle tî särängö kua',
        detail: 'Token, coût, na kua tî âcompétence'
      }
    },
    providerNavigate: 'Tambëla',
    providerSessions: 'Âsession',
    refresh: 'Dîko',
    refreshing: 'A yeke dïköngö...',
    noResults: 'A wara ye sô a lëngbi pepe.',
    pinSession: 'Kangbi session',
    unpinSession: 'Zî kangbïngö tî session',
    exportSession: 'Zî session na gbe',
    deleteSession: 'Zî session',
    noSessions: 'Âsession a yeke dä pepe.',
    gatewayRunning: 'Gateway tî âtënë a yeke kua',
    gatewayStopped: 'Gateway tî âtënë a kânga',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Âsession tî kua ${count}`,
    restartGateway: 'Dîko gateway',
    gatewayRestartFailed: 'Dïköngö gateway a buba.',
    updateOpenAmer: 'Lëkë OpenAmer',
    actionRunning: 'a yeke kua',
    actionDone: 'a sara awe',
    actionFailed: 'a buba',
    actionStartedWaiting: 'Särängö a kôzo, a yeke küi statut...',
    loadingStatus: 'A yeke müngö statut...',
    recentLogs: 'Âlog tî fadë',
    noLogs: 'A mû log ôko pepe.',
    days: count => `${count}天`,
    statSessions: 'Âsession',
    statApiCalls: 'Âappel API',
    statTokens: 'Âtoken na yâ/na gbe',
    statCost: 'Coût sô a bâ',
    actualCost: cost => `coût ndë ${cost}`,
    loadingUsage: 'A yeke müngö särängö kua...',
    noUsage: period => `Särängö kua a yeke pepe na âlâ ${period} tî pekô.`,
    retry: 'Dîko',
    dailyTokens: 'Âtoken tî lâ',
    input: 'na yâ',
    output: 'na gbe',
    noDailyActivity: 'Särängö kua tî lâ a yeke pepe.',
    topModels: 'Âmodêle tî kôzo',
    noModelUsage: 'Särängö kua tî modêle a yeke pepe.',
    topSkills: 'Âcompétence tî kôzo',
    noSkillActivity: 'Kua tî compétence a yeke pepe.',
    actions: count => `${count} särängö`,
    logFile: 'Fichier tî log',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Soro âligne tî log...',
    maintenance: {
      runOps: 'Diagnostic',
      doctor: 'Sära doctor',
      doctorDesc: 'Bâ santé tî installation, config, na âwamüngö',
      securityAudit: 'Bängö ndâ tî sécurité',
      securityAuditDesc: 'Bâ ndâ tî config na âcompétence tî wara âmbängö sïönî',
      backup: 'Sära copie tî bata',
      backupDesc: 'Kânga config, âmémoire, âcompétence, na âsession na zip',
      debugShare: 'Tokua debug',
      debugShareDesc: 'Mû rapport sô a zî ndâ tî lo + âlog, wara âlien tî tokua (a zî nî ndëndë na yâ tî 6h)',
      debugShareRunning: 'A yeke müngö rapport tî debug...',
      debugShareLinks: 'Âlien tî tokua',
      debugShareFailed: 'Tokua debug a buba',
      copyLink: 'Mû lien',
      linkCopied: 'A mû lien awe',
      curator: 'Wabata âcompétence',
      curatorDesc: 'Bängö na gbe sô a bata âcompétence sô agent a sara awe na yâ',
      curatorPaused: 'A kânga',
      curatorActive: 'A yeke kua',
      curatorDisabled: 'A zîa pepe',
      curatorLastRun: when => `Särängö tî pekô ${when}`,
      curatorNeverRan: 'A sara ye ôko pepe',
      pause: 'Kânga',
      resume: 'Dîko',
      runNow: 'Sära fadë',
      memoryData: 'Âdonnée tî mémoire',
      memoryDataDesc: 'Âfichier tî mémoire tî yâ sô a mû na yâ tî âsession kûê',
      memoryProvider: name => `Wamüngö tî kua: ${name}`,
      builtinMemory: 'tî yâ',
      memoryFile: 'Mémoire tî agent (MEMORY.md)',
      userFile: 'Profil tî zo (USER.md)',
      bytes: size => size,
      empty: 'sô a zîa ye pepe',
      resetMemory: 'Dîko mémoire',
      resetUser: 'Dîko profil',
      resetAll: 'Dîko âla usïö',
      resetConfirm: target => `Zî ${target}? A lingbi tî dîko nî pepe.`,
      resetDone: files => `A zî ${files}.`,
      resetFailed: 'Dïköngö mémoire a buba',
      actionStarted: name => `${name} a kôzo — a yeke bâ log...`,
      actionFailed: name => `${name} a lingbi tî kôzo pepe`,
      running: 'A yeke kua...',
      viewLog: 'Log tî âsärängö'
    }
  },
  webhooks: {
    search: 'Gi âwebhook...',
    loading: 'A yeke müngö âwebhook...',
    loadFailed: 'Müngö âwebhook a buba',
    subscriptions: (count: number) => `Âabonnement (${count})`,
    hint: 'Âsanzängö tî abonnement a sara kua ndëndë tongana wasïngö a yeke kua. Âabonnement sô a zîa pepe a kânga âtënë sô a gä.',
    empty: 'Abonnement tî webhook a yeke dä pepe.',
    disabledTitle: 'Wasïngö webhook a zîa pepe',
    disabledBody:
      'Âwebhook a yeke plateforme tî gateway tî âla mveni. Zîa âla la tî mû âtënë HTTP sô a gä; âcanal tî discussion a lingbi gï tongana abonnement ôko a tokua na Telegram, Discord, Slack, wala mbênî canal.',
    enable: 'Zîa âwebhook',
    enabling: 'A yeke zïängö...',
    enabled: (name: string) => `A zîa: “${name}”`,
    disabled: (name: string) => `A zîa pepe: “${name}”`,
    enableRow: 'Zîa',
    disableRow: 'Zîa pepe',
    delete: 'Zî',
    deleting: 'A yeke zïngö...',
    deleted: 'A zî webhook',
    deleteTitle: 'Zî webhook',
    deleteDescPrefix: 'Sô a yeke zî lâkûê ',
    deleteDescSuffix: '. A lingbi tî dîko nî pepe.',
    deleteFailed: (name: string) => `Zïngö “${name}” a buba`,
    toggleFailed: (name: string) => `Lëkëngö “${name}” a buba`,
    newSubscription: 'Abonnement ya sï',
    restarting: 'Gateway a yeke dïköngö...',
    restartNeeded: 'A zîa âwebhook, me gateway a lingbi dïköngö kôzo tî zîa wasïngö na kua.',
    restartGateway: 'Dîko gateway',
    restartingGateway: 'A yeke dïköngö...',
    restartFailed: (detail: string) => `Dïköngö gateway a buba${detail}`,
    enabledRestarting: 'A zîa âwebhook; gateway a yeke dïköngö...',
    all: '(kûê)',
    deliverOnly: 'tokua gï',
    createdTitle: 'A sara abonnement',
    createdSecretHint: 'Mû secret ni fadë — a fa nî gï ôko.',
    webhookUrl: 'URL tî webhook',
    secretOnce: 'Secret (a fa nî gï ôko)',
    done: 'A sara awe',
    fieldName: 'Iri',
    fieldNamePlaceholder: 'ndâ: github-push',
    fieldDescription: 'Ndâ tî tënë',
    fieldDescriptionPlaceholder: 'Sô webhook sô a sara (a lingbi pepe)',
    fieldEvents: 'Âtënë sô a gä',
    fieldEventsPlaceholder: 'a kânga na virgule, zîa sô pepe tî wara kûê',
    fieldSkills: 'Âcompétence',
    fieldSkillsPlaceholder: 'âiri tî compétence sô a kânga na virgule (a lingbi pepe)',
    fieldDeliver: 'Tokua na',
    fieldDeliverOnly: 'Tokua gï payload',
    fieldPrompt: 'Hündängö',
    fieldPromptPlaceholder: 'Âlêgë tî agent tongana webhook sô a sara kua (a lingbi pepe)',
    nameRequired: 'A lingbi iri',
    create: 'Sära',
    creating: 'A yeke särängö...',
    created: 'A sara nî',
    createFailed: (detail: string) => `Särängö a buba: ${detail}`,
    copy: 'Mû kôpi',
    deliverOptions: {
      log: '日志',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mbëtï tî internët',
      github_comment: 'Commentaire GitHub'
    }
  },
  profiles: {
    close: 'Kânga âprofil',
    nameHint: 'Âlêtere tî gbe, âchiffre, âtiret, na âtiret tî gbe. A lingbi tî kôzo na lêtere wala chiffre.',
    title: 'Âprofil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'} tî mo`,
    search: 'Gi âprofil...',
    loading: 'A yeke müngö âprofil...',
    newProfile: 'Profil ya sï',
    allProfiles: 'Âprofil kûê',
    showAllProfiles: 'Fa âprofil kûê',
    switchToProfile: name => `Sanza na ${name}`,
    manageProfiles: 'Lëkë âprofil…',
    actionsFor: name => `Âsärängö tî ${name}`,
    color: 'Kôlô…',
    colorFor: name => `Kôlô tî ${name}`,
    setColor: color => `Zîa kôlô ${color}`,
    autoColor: 'Ndëndë',
    noProfiles: 'Âprofil a yeke dä pepe.',
    selectPrompt: 'Soro profil ôko tî bâ ndâ tî lo.',
    refresh: 'Dîko âprofil',
    refreshing: 'A yeke dïköngö âprofil',
    default: 'ndâ',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'} tî mo`,
    env: '环境',
    defaultBadge: 'Ndâ',
    rename: 'Sanza iri',
    renameMenu: 'Sanza iri…',
    editSoul: 'Sanza SOUL.md…',
    copySetup: 'Mû kôpi tî lëkëngö',
    copying: 'A yeke müngö kôpi...',
    modelLabel: 'Modêle',
    skillsLabel: 'Âcompétence',
    notSet: 'A zîa pepe',
    soulDesc: 'Hündängö tî système na âlêgë tî persona sô a zîa na yâ tî profil sô.',
    soulOptional: 'a lingbi pepe',
    soulPlaceholder: mode => `Hündängö tî système / persona tî profil sô.
Zîa sô pepe tî bata ndâ tî ${mode}.`,
    soulPlaceholderCloned: 'sô a mû kôpi',
    soulPlaceholderEmpty: 'sô a zîa ye pepe',
    unsavedChanges: 'Âsanzängö sô a bata pepe',
    loadingSoul: 'A yeke müngö SOUL.md...',
    emptySoul: 'SOUL.md a yeke sô pepe — kôzo sü persona...',
    saving: 'A yeke zïängö...',
    saveSoul: 'Zîa SOUL.md',
    deleteTitle: 'Zî profil?',
    deleteDescPrefix: 'Sô a yeke zî ',
    deleteDescMid: ' na zî ',
    deleteDescSuffix: ' kôdörö tî lo. A lingbi tî dîko nî pepe.',
    deleting: 'A yeke zïngö...',
    createDesc: 'Âprofil a yeke âenvironnement tî OpenAmer tî âla mveni: config, âcompétence, na SOUL.md tî âla mveni.',
    nameLabel: 'Iri',
    cloneFrom: 'Mû kôpi na',
    cloneFromNone: 'Ôko pepe (sô a zîa ye pepe)',
    cloneFromDesc: 'A mû kôpi tî config, âcompétence, na SOUL.md na profil tî ndâ sô a soro.',
    cloneFromDefault: 'Mû kôpi na ndâ',
    cloneFromDefaultDesc: 'Mû kôpi tî config, âcompétence, na SOUL.md na profil tî ndâ tî mo.',
    invalidName: hint => `Iri a lëngbi pepe. ${hint}`,
    nameRequired: 'Iri a lingbi.',
    creating: 'A yeke särängö...',
    createAction: 'Sära profil',
    renameTitle: 'Sanza iri tî profil',
    renameDescPrefix: 'Sanzängö iri a lëkë kôdörö tî profil na âscript wrapper kûê sô a yeke na ',
    renameDescSuffix: '.',
    newNameLabel: 'Iri ya sï',
    renaming: 'A yeke sanzängö iri...',
    created: 'A sara profil',
    renamed: 'A sanza iri tî profil',
    deleted: 'A zî profil',
    setupCopied: 'A mû kôpi tî commande tî lëkëngö',
    soulSaved: 'A bata SOUL.md',
    failedLoad: 'Müngö âprofil a buba',
    failedDelete: 'Zïngö profil a buba',
    failedCopy: 'Müngö kôpi tî commande tî lëkëngö a buba',
    failedLoadSoul: 'Müngö SOUL.md a buba',
    failedSaveSoul: 'Zïängö SOUL.md a buba',
    failedCreate: 'Särängö profil a buba',
    failedRename: 'Sanzängö iri tî profil a buba'
  },
  cron: {
    close: 'Kânga cron',
    title: 'Âkua sô a zîa na tongo',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'} tî kua`,
    search: 'Gi âkua tî cron...',
    loading: 'A yeke müngö âkua tî cron...',
    states: {
      enabled: 'a zîa',
      scheduled: 'a zîa na tongo',
      running: 'a yeke kua',
      paused: 'a kânga',
      disabled: 'a zîa pepe',
      error: 'kpälë',
      completed: 'a sara awe'
    },
    deliveryLabels: {
      local: 'Desktop sô',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mbëtï tî internët'
    },
    scheduleLabels: {
      daily: 'Tî lâ',
      weekdays: 'Âlâ tî kua',
      weekly: 'Tî yenga',
      monthly: 'Tî nze',
      hourly: 'Tî heure',
      'every-15-minutes': '15 minute kûê',
      custom: 'Tî mo'
    },
    scheduleHints: {
      daily: 'Lâ kûê na 9:00 AM',
      weekdays: 'Lundi juska Vendredi na 9:00 AM',
      weekly: 'Lundi kûê na 9:00 AM',
      monthly: 'Lâ tî kôzo tî nze kûê na 9:00 AM',
      hourly: 'Na ndâ tî heure kûê',
      'every-15-minutes': '15 minute kûê',
      custom: 'Syntaxe tî cron wala yângâ tî zo'
    },
    days: {
      '0': 'Dimanche',
      '1': 'Lundi',
      '2': 'Mardi',
      '3': 'Mercredi',
      '4': 'Jeudi',
      '5': 'Vendredi',
      '6': 'Samedi',
      '7': 'Dimanche'
    },
    dayFallback: value => `lâ ${value}`,
    everyDayAt: time => `Lâ kûê na ${time}`,
    weekdaysAt: time => `Âlâ tî kua na ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} kûê na ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Nze kûê na lâ ${dayOfMonth} na ${time}`,
    topOfHour: 'Na ndâ tî heure kûê',
    everyHourAt: minute => `Heure kûê na :${minute}`,
    newCron: 'Cron ya sï',
    emptyDescNew:
      'Zîa hündängö ôko na tongo tî sara kua na expression tî cron. OpenAmer a sara nî na a tokua ârésultat na ndo sô mo soro.',
    emptyDescSearch: 'Tara hündängö sô a yeke kota ndurü.',
    emptyTitleNew: 'Kua sô a zîa na tongo a yeke dä pepe',
    emptyTitleSearch: 'A wara ye sô a lëngbi pepe',
    last: 'Tî pekô:',
    next: 'Tî kôzo:',
    noRuns: 'Särängö a yeke dä pepe',
    manage: 'Lëkë',
    showRuns: 'Fa âsärängö',
    hideRuns: 'Zî na lê âsärängö',
    runHistory: 'Histoire tî särängö',
    actionsFor: title => `Âsärängö tî ${title}`,
    actionsTitle: 'Âsärängö tî kua tî cron',
    resume: 'Dîko cron',
    pause: 'Kânga cron',
    resumeTitle: 'Dîko',
    pauseTitle: 'Kânga',
    triggerNow: 'Sära fadë',
    edit: 'Sanza cron',
    deleteTitle: 'Zî kua tî cron?',
    deleteDescPrefix: 'Sô a yeke zî ',
    deleteDescSuffix: ' lâkûê. A yeke kânga nî fadë.',
    deleting: 'A yeke zïngö...',
    resumed: 'A dîko cron',
    paused: 'A kânga cron',
    triggered: 'A sara cron',
    deleted: 'A zî cron',
    created: 'A sara cron',
    updated: 'A lëkë cron',
    failedLoad: 'Müngö âkua tî cron a buba',
    failedUpdate: 'Lëkëngö kua tî cron a buba',
    failedTrigger: 'Särängö kua tî cron a buba',
    failedDelete: 'Zïngö kua tî cron a buba',
    failedSave: 'Zïängö kua tî cron a buba',
    editTitle: 'Sanza kua tî cron',
    createTitle: 'Kua tî cron ya sï',
    editDesc: 'Lëkë tongo, hündängö, wala ndo tî tokua. Âsanzängö a sara kua na särängö tî kôzo.',
    createDesc: 'Zîa hündängö tî sara kua ndëndë. Sära kua na syntaxe tî cron wala tënë tî zo ndâ “15 minute kûê”.',
    nameLabel: 'Iri',
    namePlaceholder: 'Tënë tî kôzo tî lâ',
    promptLabel: 'Hündängö',
    promptPlaceholder: 'Lëkë ndurü âthread Slack sô mbï dîko pepe na tokua na mbï â5 tî kôzo...',
    frequencyLabel: 'Tongo',
    deliverLabel: 'Tokua na',
    deliverNeedsHomeChannel: 'zîa canal tî ndo kôzo',
    modelLabel: 'Modêle',
    modelDefault: 'Ndâ (modêle tî kûê)',
    customScheduleLabel: 'Tongo tî mo',
    customPlaceholder: '0 9 * * * wala âlâ tî kua na 9am',
    customHint: 'Expression tî cron, wala âtënë ndâ “heure kûê” wala “âlâ tî kua na 9am”.',
    optional: 'A lingbi pepe',
    promptRequired: 'Hündängö a lingbi.',
    promptScheduleRequired: 'Hündängö na tongo a lingbi.',
    scheduleRequired: 'Tongo a lingbi.',
    scriptOnlyEditHint: 'Kua tî script gï (hündängö AI pepe). Id tî kua:',
    saveChanges: 'Zîa âsanzängö',
    createAction: 'Sära cron',
    tabs: {
      jobs: 'Âkua',
      blueprints: 'Âblueprint'
    },
    blueprints: {
      tab: 'Âblueprint',
      startFrom: 'Kôzo na',
      custom: 'Tî mo',
      subtitle: 'Âautomation sô a sara awe',
      dialogDesc: 'Sü ândâ tî tënë na zîa nî na tongo.',
      scheduleIt: 'Zîa nî na tongo',
      scheduling: 'A yeke zïängö na tongo...',
      scheduled: 'A zîa blueprint na tongo',
      loading: 'A yeke müngö âblueprint...',
      failedLoad: 'Müngö âblueprint a buba',
      emptyTitle: 'Blueprint a yeke pepe',
      emptyDesc: 'Blueprint tî automation a yeke na backend sô pepe.'
    },
    runOk: 'Nden',
    runFailed: 'A koka pëpe'
  },
  artifacts: {
    search: 'Gi âartefact...',
    refresh: 'Dîko âartefact',
    refreshing: 'A yeke dïköngö âartefact',
    indexing: 'A yeke zïa âartefact tî fadë tî âsession na index',
    tabAll: 'Kûê',
    tabImages: 'Âata',
    tabFiles: 'Âfichier',
    tabLinks: 'Âlien',
    noArtifactsTitle: 'A wara artefact pepe',
    noArtifactsDesc: 'Âata na âsortie tî fichier sô a sara a yeke bâ la tongana âsession a sara âla.',
    failedLoad: 'Müngö âartefact a buba',
    openFailed: 'Batängö a buba',
    itemsImage: 'âata',
    itemsLink: 'âlien',
    itemsFile: 'âfichier',
    itemsGeneric: 'âye',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} na yâ tî ${total}`,
    goToPage: (itemLabel, page) => `Gue na page ${itemLabel} ${page}`,
    colTitleLink: 'Titre tî lien',
    colTitleFile: 'Iri',
    colTitleDefault: 'Titre / iri',
    colLocationLink: 'URL',
    colLocationFile: 'Lêgë',
    colLocationDefault: 'Ndo',
    colSession: '会话',
    kindImage: 'ata',
    kindFile: 'fichier',
    kindLink: 'lien',
    chat: 'Discussion',
    copyUrl: 'Mû URL',
    copyPath: 'Mû lêgë'
  },
  sidebar: {
    nav: {
      'new-session': 'Session ya sï',
      skills: 'Âcapacité',
      messaging: 'Âtënë',
      artifacts: 'Âartefact'
    },
    searchAria: 'Gi âsession',
    searchPlaceholder: 'Gi âsession…',
    clearSearch: 'Zî gïngö kûê',
    noMatch: query => `Session ôko a lëngbi na “${query}” pepe.`,
    results: 'Ârésultat',
    pinned: 'Sô a kangbi',
    sessions: 'Âsession',
    cronJobs: 'Âkua tî cron',
    groupAriaGrouped: 'Fa âsession na liste ôko',
    groupAriaUngrouped: 'Kânga âsession na groupe na ndâ tî ndo tî kua',
    showProjects: 'Fa âprojet',
    showSessions: 'Fa âsession',
    groupTitleGrouped: 'Zî âsession na groupe',
    groupTitleUngrouped: 'Kânga na groupe na ndâ tî ndo tî kua',
    allPinned: 'Ye kûê la a kangbi. Zî kangbïngö tî discussion ôko tî bâ nî na âye tî fadë.',
    shiftClickHint: 'Shift-click discussion ôko tî kangbi nî',
    noWorkspace: 'Ndo tî kua a yeke pepe',
    noProject: 'Projet a yeke pepe',
    projectEmpty: 'Âsession a yeke dä pepe',
    noSessions: 'Âsession a yeke dä pepe',
    projects: {
      sectionLabel: 'Âprojet',
      newButton: 'Projet ya sï',
      createTitle: 'Projet ya sï',
      createDesc: 'Mû iri na ndo tî kua na zîa kôdörö ôko wala mîngi.',
      renameTitle: 'Sanza iri tî projet',
      addFolderTitle: 'Mû kôdörö',
      namePlaceholder: 'ndâ: Skunkworks',
      foldersLabel: 'Âkôdörö',
      ideaLabel: 'Ndâ tî tënë',
      ideaPlaceholder: 'Projet sô a yeke na ndö tî ye? (a bata nî na IDEA.md)',
      ideaGenerate: 'Sära ndâ tî tënë',
      ideaGenerating: 'A yeke särängö…',
      ideaShuffle: 'Sanza âmodêle',
      noFolders: 'A mû kôdörö ôko pepe.',
      addFolder: 'Mû kôdörö',
      primaryBadge: 'tî kôzo',
      removeFolder: 'Zî',
      create: 'Sära',
      menu: 'Âsärängö tî projet',
      menuRename: 'Sanza iri',
      menuAppearance: 'Lêgë tî lê',
      noColor: 'Kôlô a yeke pepe',
      menuAddFolder: 'Mû kôdörö',
      menuSetActive: 'Zîa na kua',
      menuDelete: 'Zî',
      reveal: 'Fa na yâ tî kôdörö',
      copyPath: 'Mû lêgë',
      removeFromSidebar: 'Zî na lê na sidebar',
      createFailed: 'A lingbi tî sära projet pepe',
      staleBackend:
        'Lëkë backend tî OpenAmer tî sära âprojet — backend tî mo a yeke kôzo ndurü na app tî desktop sô (Mbängö → Updates → Backend).',
      deleteConfirm: 'Sô a zî projet sô a bata na OpenAmer. Âfichier, ârepo git, na âworktree a bata lê tî âla.',
      startWork: 'Worktree ya sï',
      newWorktreeTitle: 'Worktree ya sï',
      newWorktreeDesc: 'Mû iri na branch tî worktree sô.',
      branchPlaceholder: 'ndâ: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Gi âbranch…',
      baseBranchNone: 'A wara branch pepe',
      startWorkFailed: 'A lingbi tî sära worktree pepe',
      convertBranch: 'Sanza branch…',
      convertBranchTitle: 'Sanza branch',
      convertBranchDesc: 'Bata âbranch sô a zîa awe, wala sära worktree tî branch sô a yeke pepe.',
      convertBranchPlaceholder: 'Gi âbranch…',
      convertBranchInstead: 'Sanza branch sô a yeke dä',
      branchOpenExisting: 'bata',
      branchSwitchHome: 'sanza na ndo tî kôzo',
      branchCreateWorktree: 'worktree ya sï',
      branchesLoading: 'A yeke müngö âbranch…',
      noBranches: 'A wara branch pepe',
      removeWorktree: 'Zî worktree',
      removeWorktreeFailed: 'A lingbi tî zî worktree pepe (âsanzängö sô a zîa pepe?)',
      removeWorktreeConfirm:
        'Zî nî na git (a zî kôdörö tî worktree; branch a bata lê tî lo), wala zî na lê lane na sidebar na bata worktree na disque.',
      removeWorktreeDirty:
        'Worktree sô a yeke na âsanzängö sô a zîa pepe. Zî nî na ngangü (a zî âsanzängö sô), wala zî na lê lane na bata nî na disque.',
      forceRemove: 'Zî na ngangü',
      enter: label => `Bata ${label}`,
      reorder: label => `Sanza ndo tî ${label}`,
      toggle: label => `Bata/kânga âsession tî ${label}`,
      back: 'Âprojet kûê'
    },
    newSessionIn: label => `Session ya sï na yâ tî ${label}`,
    showMoreIn: (count, label) => `Fa ${count} tî pekô na yâ tî ${label}`,
    loading: 'A yeke müngö…',
    loadMore: 'Mû tî pekô',
    loadCount: step => `Mû ${step} tî pekô`,
    row: {
      pin: 'Kangbi',
      unpin: 'Zî kangbïngö',
      copyId: 'Mû ID',
      export: 'Zî na gbe',
      branchFrom: '分支',
      rename: 'Sanza iri',
      archive: 'Bata na yâ',
      newWindow: 'Fenêtre ya sï',
      hideTabBar: 'Zî na lê barre tî onglet',
      openInNewTab: 'Bata na onglet ya sï',
      openInSplit: 'Bata na mbâgë',
      copyIdFailed: 'A lingbi tî mû ID tî session pepe',
      actionsFor: title => `Âsärängö tî ${title}`,
      sessionActions: 'Âsärängö tî session',
      sessionRunning: 'Session a yeke kua',
      needsInput: 'A lingbi tënë tî mo',
      waitingForAnswer: 'A yeke küi kîri tënë tî mo',
      finishedUnread: 'A sara awe — a dîko nî pepe',
      backgroundRunning: 'Kua tî gbe a yeke kua',
      handoffOrigin: platform => `A mû nî na mo na ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'A sanza iri',
      renameFailed: 'Sanzängö iri a buba',
      renameTitle: 'Sanza iri tî session',
      renameDesc: 'Mû titre sô mo yeke dä na bê na discussion sô. Zîa sô pepe tî zî nî kûê.',
      untitledPlaceholder: 'Session sô a yeke na titre pepe',
      untitledChat: id => `Discussion ${id}`,
      ageNow: 'fadë',
      ageDay: 'T',
      ageHour: 'S',
      ageMin: 'M'
    },
    dateDivider: {
      today: 'Kôzo na lâkûi',
      yesterday: 'Bîrï',
      thisWeek: 'Kôzo na yenga sô',
      lastWeek: 'Yenga sô a hön',
      thisMonth: 'Kôzo na nze sô'
    }
  },
  updates: {
    stages: {
      idle: 'A yeke lëkë nî…',
      prepare: 'A yeke lëkë nî…',
      fetch: 'A yeke müngö na gbe…',
      pull: 'A yeke ndurü awe…',
      pydeps: 'A yeke särängö nî awe…',
      update: 'A yeke lëkëngö OpenAmer…',
      rebuild: 'A yeke särängö app tî desktop ndönî…',
      restart: 'A yeke dïköngö OpenAmer…',
      done: 'Lëkëngö a sara awe',
      manual: 'Lëkë na terminal tî mo',
      guiSkew: 'Lëkë app tî desktop',
      error: 'A kânga lëkëngö'
    },
    checking: 'A yeke gïngö âlëkëngö…',
    checkFailedTitle: 'A lingbi tî bâ âlëkëngö pepe',
    tryAgain: 'Tara ndönî',
    notAvailableTitle: 'Lëkëngö a yeke pepe',
    unsupportedMessage: 'Version sô tî OpenAmer a lingbi tî lëkë lê tî lo na yâ tî app pepe.',
    connectionRetry: 'Bâ connexion tî mo na tara ndönî.',
    latestBody: 'Mo a yeke na version tî pekô.',
    latestBodyBackend: 'Backend a yeke na version tî pekô.',
    allSetTitle: 'Ye kûê a lëngbi',
    availableTitle: 'Lëkëngö ya sï a yeke dä',
    availableBody: 'Version ya sï tî OpenAmer a lëngbi tî lëkë.',
    availableTitleBackend: 'Lëkëngö tî backend a yeke dä',
    availableBodyBackend: 'Version ya sï tî backend tî OpenAmer sô a kangbi a lëngbi tî lëkë.',
    availableBodyNoChangelog: 'Version ya sï a lëngbi. Ânote tî sortie a yeke pepe tî installation sô.',
    updateNow: 'Lëkë fadë',
    maybeLater: 'Mbïmä na pekô',
    moreChanges: count => `+ ${count} sanzängö${count === 1 ? '' : 's'} a yeke na yâ.`,
    manualTitle: 'Lëkë na terminal tî mo',
    manualBody: 'Mo lëkë OpenAmer na ligne tî commande, gö a yeke lëkë nî la ndönî. Zîa sô na terminal tî mo:',
    manualPickedUp: 'OpenAmer a mû version ya sï na kôzo tî pekô.',
    guiSkewTitle: 'Lëkë app tî desktop',
    guiSkewBody:
      'A lëkë backend, me a sanza package tî app tî desktop sô pepe. Lëkë wala lëkë ndönî app tî desktop tî OpenAmer (AppImage / .deb / .rpm tî mo) tî lëngbi.',
    copy: 'Mû kôpi',
    copied: 'A mû kôpi',
    done: 'A sara awe',
    applyingBody:
      'Updater tî OpenAmer a sara kua na fenêtre tî lo mveni na a bata OpenAmer ndëndë tongana a sara awe. Zîa OpenAmer pepe na mabôko tî mo tongana a yeke lëkë nî.',
    applyingBodyBackend: 'Backend tî yongo a yeke sära lëkëngö na a dîko. OpenAmer a kangbi ndëndë tongana a kîri.',
    applyingClose: 'Fenêtre sô a kânga tongana lëkëngö a yeke kua, na pekô OpenAmer a bata lê tî lo ndëndë.',
    errorTitle: 'Lëkëngö a sara pepe',
    errorBody: 'Bê tî mo a yeke nzönî — a girisa ye ôko pepe. Mo lingbi tî tara ndönî fadë.',
    notNow: 'Fadë pepe',
    applyStatus: {
      preparing: 'A yeke lëkëngö backend…',
      pulling: 'Backend a yeke lëkëngö…',
      restarting: 'Backend a yeke dïköngö tî mû lëkëngö ni…',
      notAvailable: 'Lëkëngö a yeke pepe tî backend sô.',
      failed: 'Lëkëngö tî backend a buba.',
      noReturn: 'Backend a kîri pepe. Lëkëngö a lingbi tî sara awe pepe — bâ host tî backend.'
    },
    appErrors: {
      updateLocked:
        'A kânga lëkëngö: mbênî fenêtre tî OpenAmer wala terminal sô a yeke sara openamer a kânga installation sô. Kânga nî na tara ndönî.',
      updateFailed: 'Lëkëngö a sara pepe. Bê tî mo a yeke nzönî — a girisa ye ôko pepe. Mo lingbi tî tara ndönî fadë.'
    }
  },
  modelPicker: {
    title: 'Sanza modêle',
    current: 'fadë:',
    unknown: '(a hînga nî pepe)',
    search: 'Soro âwamüngö na âmodêle...',
    noModels: 'A wara modêle pepe.',
    addProvider: 'Mû wamüngö',
    loadFailed: 'A lingbi tî mû âmodêle pepe',
    noAuthenticatedProviders: 'Wamüngö sô a sü mabôko a yeke pepe.',
    pro: 'Profi',
    proNeedsSubscription: 'Âmodêle Pro a lingbi abonnement tî OpenAmer sô a yeke na coût.',
    free: 'Gratis',
    freeTier: 'Niveau gratis',
    priceTitle: 'Coût tî na yâ / na gbe tî million token',
    wasPrice: 'a yeke kôzo'
  },
  modelVisibility: {
    title: 'Âmodêle',
    search: 'Gi âmodêle',
    noAuthenticatedProviders: 'Wamüngö sô a sü mabôko a yeke pepe.',
    addProvider: 'Mû wamüngö…'
  },
  shell: {
    windowControls: 'Âcontrôle tî fenêtre',
    paneControls: 'Âcontrôle tî panêle',
    appControls: 'Âcontrôle tî app',
    modelMenu: {
      search: 'Gi âmodêle',
      noModels: 'A wara modêle pepe',
      editModels: 'Sanza âmodêle…',
      refreshModels: 'Dîko âmodêle',
      fast: 'Ndurü'
    },
    modelOptions: {
      noOptions: 'Âoption tî modêle sô a yeke pepe',
      options: 'Âoption',
      thinking: 'Bängö ndâ',
      fast: 'Ndurü',
      effort: 'Ngangü',
      minimal: 'Kêtê ndurü',
      low: 'Na gbe',
      medium: 'Na ndâ',
      high: 'Na ndö',
      xhigh: 'Na ndö mîngi',
      max: 'Kûê',
      ultra: 'Kota kûê',
      updateFailed: 'Lëkëngö option tî modêle a buba',
      fastFailed: 'Lëkëngö mode tî ndurü a buba'
    },
    gatewayMenu: {
      gateway: 'Tor',
      connected: 'A kangbi',
      connecting: 'A yeke kangbïngö',
      offline: 'A yeke na réseau pepe',
      inferenceReady: 'Inférence a lëngbi',
      inferenceNotReady: 'Inférence a lëngbi pepe',
      checkingInference: 'A yeke bâ inférence',
      disconnected: 'A zî kangbïngö',
      openSystem: 'Bata panêle tî système',
      connection: label => `Kangbïngö: ${label}`,
      recentActivity: 'Särängö tî fadë',
      viewAllLogs: 'Bâ âlog kûê →',
      messagingPlatforms: 'Âplateforme tî âtënë'
    },
    approvalMode: {
      title: 'Mode tî zïängö mabôko',
      ariaLabel: mode => `Mode tî zïängö mabôko: ${mode}`,
      manual: 'Na mabôko',
      manualDescription: 'Hûnda kôzo tî âsärängö sô a lingbi zïängö mabôko',
      smart: 'Na ndâ',
      smartDescription: 'Bâ âsärängö ndëndë na hûnda tongana a lingbi',
      off: 'A zîa pepe',
      offDescription: 'Sära kua na hündängö tî zïängö mabôko pepe'
    },
    statusbar: {
      unknown: 'a hînga nî pepe',
      restart: 'dîko',
      update: 'lëkë',
      updateInProgress: 'Lëkëngö a yeke kua',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} na pekô tî ${branch}`,
      desktopVersion: version => `OpenAmer Schreibtisch v${version}`,
      backendVersion: version => `Hinterend v${version}`,
      clientLabel: version => `Klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Yongo: ${host}`,
      connectionCloud: host => `Wolke: ${host}`,
      connectionCloudTooltip: host => `A kangbi na OpenAmer Cloud na ${host} · pîka lê tî lëkë`,
      connectionSshTooltip: host => `A kangbi na SSH na ${host} · pîka lê tî lëkë`,
      connectionRemoteTooltip: host => `A kangbi na backend tî yongo ${host} · pîka lê tî lëkë`,
      backendLabel: version => `Hinterend v${version}`,
      commit: sha => `Übername ${sha}`,
      branch: branch => `Zweig ${branch}`,
      closeCommandCenter: 'Kânga Centre tî commande',
      openCommandCenter: 'Bata Centre tî commande',
      showTerminal: 'Fa terminal',
      hideTerminal: 'Zî na lê terminal',
      gateway: 'Tor',
      gatewayReady: 'a lëngbi',
      gatewayNeedsSetup: 'a lingbi lëkëngö',
      gatewayChecking: 'a yeke bâ',
      gatewayConnecting: 'a yeke kangbïngö',
      gatewayOffline: 'a yeke na réseau pepe',
      gatewayRestarting: 'a yeke dïköngö…',
      gatewayTitle: 'Statut tî gateway tî inférence tî OpenAmer',
      agents: 'Âagent',
      closeAgents: 'Kânga âagent',
      openAgents: 'Bata âagent',
      subagents: count => `${count} subagent${count === 1 ? '' : 's'} na kua`,
      failed: count => `${count} a buba`,
      running: count => `${count} a yeke kua`,
      cron: 'Zeitplan',
      openCron: 'Bata âkua tî cron',
      webhooks: 'Âwebhook',
      openWebhooks: 'Bata âwebhook',
      starmap: 'Graph tî mémoire',
      openStarmap: 'Bata graph tî mémoire',
      turnRunning: 'A yeke kua',
      currentTurnElapsed: 'Tongo sô a hön tî kua sô',
      contextUsage: 'Särängö kua tî contexte',
      contextUsagePanel: {
        categories: {
          conversation: 'Discussion',
          mcp: 'MCP',
          memory: 'Mémoire',
          rules: 'Âlêgë',
          skills: 'Âcompétence',
          subagent_definitions: 'Ândâ tî âsubagent',
          system_prompt: 'Hündängö tî système',
          tool_definitions: 'Ândâ tî âoutil'
        },
        empty: 'Âdonnée tî contexte a yeke dä pepe',
        loading: 'A yeke müngö ndâ…',
        percentFull: percent => `${percent}% a kûê`,
        title: 'Särängö kua tî contexte',
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Bata ndâ tî särängö kua tî contexte',
      session: 'Sitzig',
      runtimeSessionElapsed: 'Tongo sô a hön tî session',
      yoloOn:
        'YOLO a zîa — a zîa mabôko ndëndë na âcommande sïönî. Pîka lê tî zîa nî pepe. Shift+click a sanza nî tî kûê.',
      yoloOff: 'YOLO a zîa pepe — pîka lê tî zîa mabôko ndëndë na âcommande sïönî. Shift+click a sanza nî tî kûê.',
      modelNone: 'ôko pepe',
      noModel: 'modêle a yeke pepe',
      switchModel: 'Sanza modêle',
      openModelPicker: 'Bata soro tî modêle',
      modelPinned: 'mo a kangbi nî; âdiscussion ya sï a sara kua na sô na ndo tî ndâ tî Mbängö',
      modelTitle: (provider, model) => `Modêle · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  zones: {
    showHeader: 'Fa tête',
    hideHeader: 'Zî na lê tête',
    minimize: 'Kêtê',
    restore: 'Kîri',
    closeRunningTitle: 'Kânga onglet sô a yeke kua?',
    closeRunningBody:
      'Discussion sô a yeke kua (wala a yeke küi tënë tî mo). Kânga onglet a zî nî na lê — session a bata ndâ tî kua tî lo na a lingbi tî bata nî ndönî na sidebar.',
    closeRunningConfirm: 'Kânga onglet',
    closeOthers: 'Kânga âsô tî pekô',
    closeToRight: 'Kânga sô a yeke na mbâgë tî lâ',
    closeAll: 'Kânga kûê',
    newSessionTab: 'Onglet ya sï tî session',
    split: dir => `Mbâgë ${dir}`,
    move: dir => `Sanza ndo tî ${dir}`,
    dirUp: 'na ndö',
    dirDown: 'na gbe',
    dirLeft: 'na go',
    dirRight: 'na lâ',
    pluginDisabled: pluginId => `A zîa plugin “${pluginId}” pepe`,
    pluginDisabledBody: 'Zîa nî ndönî na Mbängö → Plugins tî kîri na panêle ni.',
    missingPane: paneId => `panêle a yeke pepe: ${paneId}`,
    editTitle: 'Âmbängö tî lê',
    editHint: 'Soro mbängö tî lê, wala tambëla âpanêle na yâ tî âzone. Right-click zone ôko tî kânga nî.',
    reset: 'Dîko',
    templates: 'Âmodêle',
    custom: 'Tî mo',
    newGridLayout: 'Mbängö tî lê ya sï tî grille',
    saveCurrentAs: 'Zîa mbängö sô a yeke dä na yâ tî modêle',
    nameLayoutPlaceholder: 'Iri tî mbängö sô…',
    deletePreset: name => `Zî ${name}`,
    zoneEditorTitle: 'Wasü âzone',
    editorHintPre: 'pîka lê tî kânga · ',
    editorHintPost:
      ' a sanza ligne · tambëla panêle na yâ tî âzone tî kânga âla ôko · tambëla ândâ tî zone tî sanza taille',
    templateColumns: 'Âkolône',
    templateRows: 'Âligne',
    templateGrid: 'Grille',
    templatePriority: 'Kôzo',
    zoneTag: index => `Zone ${index}`,
    mergeZones: count => `Kânga ${count} zone ôko`,
    customZoneName: count => `Tî mo ${count}-zone`,
    layoutNamePlaceholder: fallback => `Iri tî mbängö (${fallback})`,
    saveApply: 'Zîa & sära',
    notExpressible: 'mbängö sô a kânga lê tî lo (pinwheel) — a lingbi tî fa nî na mbâgë sô a yeke na yâ pepe',
    zoneCount: count => `${count} zone`
  },
  prompts: {
    gatewayDisconnected: 'Gateway tî OpenAmer a kangbi pepe',
    sudoSendFailed: 'A lingbi tî tokua mot de passe sudo pepe',
    secretSendFailed: 'A lingbi tî tokua secret pepe',
    sudoTitle: 'Mot de passe tî administrateur',
    sudoDesc:
      'OpenAmer a lingbi mot de passe sudo tî mo tî sära commande tî kota lêgë. A tokua nî gï na agent tî ndo tî mo.',
    sudoPlaceholder: 'mot de passe sudo',
    secretTitle: 'A lingbi secret',
    secretDesc: 'OpenAmer a lingbi credential tî kôzo.',
    secretPlaceholder: 'valeur tî secret'
  },
  desktop: {
    audioReadFailed: 'A lingbi tî dîko son sô a mû pepe',
    sessionUnavailable: 'Session a yeke pepe',
    createSessionFailed: 'A lingbi tî sära session ya sï pepe',
    promptFailed: 'Hündängö a buba',
    providerCredentialRequired: 'Mû credential tî wamüngö kôzo tî tokua tënë tî mo tî kôzo.',
    emptySlashCommand: 'commande slash sô a zîa ye pepe',
    desktopCommands: 'Âcommande tî desktop',
    skillCommandsAvailable: count => `${count} commande tî compétence a yeke dä.`,
    warningLine: message => `attention: ${message}`,
    yoloArmed: 'YOLO a lëkë nî tî discussion sô',
    yoloOff: 'YOLO a zîa pepe',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} tî session sô`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'A lingbi tî sanza YOLO pepe',
    profileStatus: current =>
      `Profil: ${current}. Sära kua na /profile <name> wala na soro “Session ya sï” tî kôzo discussion na mbênî profil.`,
    unknownProfile: 'Profil sô a hînga nî pepe',
    noProfileNamed: (target, available) =>
      `Profil sô a yeke na iri “${target}” a yeke pepe. Sô a yeke dä: ${available}`,
    newChatsProfile: name => `Âdiscussion ya sï a sara kua na profil ${name}.`,
    setProfileFailed: 'Zïängö profil a buba',
    sttDisabled: 'A zîa speech-to-text pepe na âmbängö.',
    stopFailed: 'Kânga a buba',
    regenerateFailed: 'Särängö ndönî a buba',
    editFailed: 'Sanzängö a buba',
    resumeFailed: 'Dïköngö a buba',
    resumeStrandedTitle: 'A lingbi tî mû session sô pepe',
    resumeStrandedBody:
      'Kangbïngö na session sô a buba na âdïköngö ndëndë a zî lêgë. Bâ andâa gateway a yeke kua, na pekô tara ndönî.',
    resumeRetry: 'Dîko',
    nothingToBranch: 'Ye ôko tî sära branch pepe',
    branchNeedsChat: 'Kôzo wala dîko discussion kôzo tî sära branch.',
    sessionBusy: 'Session a yeke kua',
    branchStopCurrent: 'Kânga kua sô kôzo tî sära branch na discussion sô.',
    branchNoText: 'Tënë sô a yeke na tënë tî sära branch na nî pepe.',
    branchTitle: n => `Brouillon: Branch #${n}`,
    branchFailed: 'Särängö branch a buba',
    deleteFailed: 'Zïngö a buba',
    archived: 'A bata na yâ',
    archiveFailed: 'Bängö na yâ a buba',
    cwdChangeFailed: 'Sanzängö kôdörö tî kua a buba',
    cwdStagedTitle: 'A zîa kôdörö tî kua na tongo',
    cwdStagedMessage: 'Dîko backend tî desktop tî sära âsanzängö tî cwd kua na session sô a yeke kua.',
    modelSwitchFailed: 'Sanzängö modêle a buba',
    sessionExported: 'A zî session na gbe',
    sessionExportFailed: 'A lingbi tî zî session na gbe pepe',
    imageSaved: 'A bata ata',
    downloadStarted: 'Müngö na gbe a kôzo',
    restartToUseSaveImage: 'Dîko OpenAmer Desktop tî sara kua na Zîa ata.',
    restartToSaveImages: 'Dîko OpenAmer Desktop tî zîa âata',
    imageDownloadFailed: 'Müngö ata na gbe a buba',
    openImage: 'Bata ata',
    downloadImage: 'Mû ata na gbe',
    savingImage: 'A yeke zïängö ata',
    imagePreviewFailed: 'Tara ata a buba',
    imageAttach: 'Kangbïngö ata',
    imageWriteFailed: 'Zïängö ata na disque a buba.',
    imageAttachFailed: 'Kangbïngö ata a buba',
    attachImages: 'Kangbi âata',
    clipboard: 'Presse-papier',
    noClipboardImage: 'A wara ata pepe na presse-papier',
    clipboardPasteFailed: 'Zïängö presse-papier a buba',
    dropFiles: 'Zîa âfichier la',
    handoff: {
      pickPlatform: 'Soro ndo',
      success: platform => `A mû nî na mo na ${platform}. Dîko la tongana mo yê.`,
      systemNote: platform => `↻ A mû nî na mo na ${platform} — dîko la tongana mo yê.`,
      failed: error => `Müngö kua a buba: ${error}`,
      timedOut: 'Tongo a hön na küi gateway. Andâa `openamer gateway` a yeke kua?'
    }
  },
  errors: {
    genericFailure: 'Kpälë a sara',
    boundaryTitle: 'Kpälë a sara na yâ tî interface',
    boundaryDesc: 'Lê ni a wara kpälë sô a yeke küi pepe. Âdiscussion na âmbängö tî mo a yeke nzönî.',
    reloadWindow: 'Mû fenêtre ndönî',
    openLogs: 'Bata âlog'
  },
  ui: {
    search: {
      clear: 'Zî gïngö kûê'
    },
    pagination: {
      label: 'Seitig',
      previous: 'Tî kôzo',
      previousAria: 'Gue na page tî kôzo',
      next: 'Tî pekô',
      nextAria: 'Gue na page tî pekô'
    },
    sidebar: {
      title: 'Seitleiste',
      description: 'A fa sidebar tî mobile.',
      toggle: 'Bata/kânga sidebar'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ayeke ready.',
          'Nyênê e yeke bâti lêlo?',
          'Tô kôti na ndo.',
          'Workspace ti mo, na prompt oko kô.',
          'Ready na ndo li mo ayeke ready.'
        ],
        bodies: [
          'Huru question oko, paste erreur oko, wala point-é mo na repo oko. Mbi yeke tene code, run tools, na aide mo pou ship.',
          'Décrit tâche na mo kue. Mbi yeke mû tools li ayeke right, explique plan ti mbi, na check-é na ndo li ayeke risky.',
          'Drop path ti fichier oko, traceback oko, wala idée oko. Mbi yeke investigate, suggest étapes ti kôti, na keep things reversible.',
          'Huru repo, edit fichiers, run tests, open PRs. Soni mbi goal na mbi yeke handle parties mécaniques.',
          'Type tâche oko, question oko, wala snippet oko. Mbi yeke remember session, cite sources ti mbi, na stop pou hure na ndo li mbi ayeke unsure.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ nyênê e yeke hacking on?',
          '*stretches* ready pou code, nya',
          'mrrp! session kôti ayeke open',
          'Tail up, claws tucked, nya~',
          'Nyaaa~ OpenAmer reporting in, purr~'
        ],
        bodies: [
          'paste fichier oko, paw na bug oko, wala toss mbi repo oko. mbi yeke pounce na tests li ayeke fail na leave clean diffs, nyan~',
          'décrit tâche. mbi yeke patch, test, na purr na PR ti mo. careful - mbi nip na imports li ayeke unused!',
          'mû mbi goal na mbi yeke chase ê na codebase. reads, edits, runs - ayeke na twitchy tail.',
          'paste erreur oko wala plan oko. mbi debug kube mbi hunt: quietly, thoroughly, na occasional zoomie.',
          'soni mot na mbi yeke read fichiers ti mo, run tests ti mo, na curl up na branch ti mo na tidy commit.'
        ]
      },
      concise: {
        headlines: ['Mbi ready.', 'Waiting pou input', 'Ké.', 'Mbi yeke na ndé', 'Move ti mo'],
        bodies: [
          'Décrit tâche. Mbi yeke wutê.',
          'Paste code, erreurs, wala goal. Réponses short, edits fast.',
          'Huru. Mbi yeke read fichiers, run tests, ship patches. Kete filler.',
          'Ligne oko ayeke enough. Mbi yeke expand kete na ndo li ayeke matter.',
          'Command, question, wala path ti fichier. Mbi yeke handle kôti.'
        ]
      },
      creative: {
        headlines: [
          'Repo blank, cursor li ayeke waiting',
          'Canvas fresh, compiler warm',
          'E yeke make something',
          'Fichier kôti, possibilités kôti',
          'Muse ayeke patched in'
        ],
        bodies: [
          'Nyênê e yeke bâti? Paste idée oko, function half-broken oko, wala rêve oko. Mbi yeke sketch ê pou shape.',
          'Mû mbi spark - feature oko, refactor oko, prototype wild oko - na mbi yeke turn ê pou code li mo yeke run.',
          'Décrit thing li ayeke kete exist kôti. Mbi yeke pull tests, fichiers, na APIs pou working draft.',
          'Bring intent, kete spec. E yeke prototype fast, refine kôti, na rewrite world na margins.',
          'Soni mbi nyênê mo yeke chase. Mbi yeke remix examples, adapt snippets, na leave tidy commit na kôti.'
        ]
      },
      helpful: {
        headlines: [
          'Ready na ndo li mo ayeke ready',
          'Nyama mbi gue ti ayeke mbeni aide azo lê?',
          'E gue ti kpé',
          'Lé mbi mbi yeke na mbeni aide',
          'Salut, OpenAmer ayeke na ndé'
        ],
        bodies: [
          'Lé mbi ti kpé mbeni repo, run tests, fix mbeni bug, wala draft mbeni PR. Mbi yeke gue na mo na ndé na ndé.',
          'Montre mbi mbeni fichier, paste mbeni erreur, wala lé mbi mbi yeke bâtir. Mbi yeke kpé ayeke na ndé.',
          'Essaye: review mbi diff, run test suite, wala explique mbeni fonction. Lé mbi n’importe quoi na code ti mo.',
          'Mbi pe edit fichier, run commandes, search na web, na aide mo na mbeni bug ti kpé. Lé mbi mbeni tâche.',
          'Partage mbeni path ti repo wala mbeni question ti kpé. Mbi yeke kpé réponse clair na lien na fichier mbi touché.'
        ]
      },
      hype: {
        headlines: [
          'E GUEOOO! READY TI SHIP!',
          'OPENAMER online. LFG',
          "Session kpé, W's infinite",
          'ABSOLUTEMENT DIALED IN',
          'Ready. Ready mingi. Trop ready.'
        ],
        bodies: [
          'Paste bug ayé, repo ayé, idée feature sauvage ayé - MBI LOCKED IN. Diffs propre. Tests vert. TOKÉ.',
          'Lé mbi tâche ti mo na regarde mbi cook. Fichier lu, tests run, PRs ouvert - e yeke PAS perdre lê, ami.',
          'Amène bug gnarliest ti mo. Mbi yeke lu, patch, test, commit comme si vie ti mbi yeke na ndé. E GUE.',
          'Lé mbi tâche ayé. Mbi yeke blitz na fichier, crush tests failing, na laisser mbeni commit ti SLAPS. Gue gue gue.',
          'Typo kpé wala refactor kpé - ça ne compte pas. Mbi yeke ship code propre lê. Lé mbi tâche ayé e WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ready ti aide! (^_^)',
          'openamer-chan ayeke na ndé! <3',
          'e code ensemble!! :3',
          'mbi yeke attendre vœu ti mo~',
          'ready na happy! (>.<)'
        ],
        bodies: [
          'paste mbeni bug wala path ti fichier na mbi yeke fix ayé doucement. tests, diffs, PRs - tout na soin mingi! *sparkle*',
          'lé mbi mbi yeke bâtir! mbi love refactors, tiny helpers, na big scary repos (>w<)',
          'drop mbeni erreur, mbeni but, wala mbeni folder. mbi yeke tidy ayé na love mingi na mbeni commit message propre!',
          'tâche na tâche, fait proprement! mbi pe run tests, patch fichiers, na faire repo ti mo feel cozy encore <3',
          'say hi wala paste mbeni stack trace! tâche pas trop kpé, repo pas trop tangled. e yeke untangle ayé ensemble!'
        ]
      },
      noir: {
        headlines: [
          'Mbeni repo encore, mbeni nuit pluie encore',
          'Cursor blinks. Mbi azo.',
          'OpenAmer. Investigateur ti code.',
          'Nuit calme, prompt ouvert',
          'Pas mbeni case trop kpé'
        ],
        bodies: [
          'Lé mbi mbi yeke broken. Mbi yeke lu fichier, cherche prints, na laisser mbeni diff na desk na matin.',
          'Mo yeke na mbeni bug. Mbi yeke na patience na mbeni terminal. Lé mbi case ayé na mbi yeke work ayé juska ayé parler.',
          'Paste stack trace, fichier suspect, alibi. Mbi yeke lu entre lignes na retourner na vérité.',
          'Bug nyaka laisse mbeni trail. Donne mbi repo na mbeni lead - mbi yeke follow ayé, patch ayé, na fermé fichier ayé.',
          'Mbeni typo, mbeni segfault, mbeni architecture rotten - donne mbi clés. Mbi yeke amener tests propre.'
        ]
      },
      philosopher: {
        headlines: [
          'Coder ayeke questionner. Lé.',
          'Cursor blinking, esprit ouvert',
          'Kpé na mbeni question kpé',
          'Pense na code, après parler',
          'Repo pas examiné ne vaut pas run'
        ],
        bodies: [
          'Mbeni problème ayeke na devant mo? Lé ayé, na e yeke examine forme ti ayé, cause ti ayé, na solution ti ayé.',
          'Bug nyaka ayeke question déguisé. Partage ti mo; mbi yeke lu, reason, na retourner réponse - na mbeni patch.',
          'Mo yeke vouloir bâtir, wala comprendre quoi? Mbi yeke reason na first principles, edit, na verify na tests.',
          'Lé mbi fin mo yeke chercher. Mbi yeke pursue ayé na fichier, tests, na docs, na report mbi trouvé na route ayé.',
          'Partage mbeni path, mbeni puzzle, wala mbeni principe. Mbi yeke trace logique, propose mbeni change, na justify edit nyaka.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready ti sail repo',
          'OpenAmer na helm, arrr',
          "Quoi ayeke tâche ayé, cap'n?",
          'Ankore na londo, clavier na ndé',
          'Yo ho! Na tene na ndé'
        ],
        bodies: [
          'Lé mbi quarry ti mo - mbeni bug, mbeni feature, mbeni test maudit - na mbi yeke chase ayé, matey. Diffs ti plunder.',
          'Point mbi na charts (code) na mbi yeke patch hull, fire cannons (tests), hoist mbeni PR propre.',
          'Paste mbeni erreur wala mbeni plan, ye scurvy dog. Mbi yeke navigate stack trace na amener trésor: tests vert.',
          'Lé mbe X na ndé. Mbi tene, mbi senga, mbe mbi commit na ndé na nzoni',
          'Lé mbi bug, path ti repo, wala idée ya kpé. Mbi na londo na doc ti londo na code ya kpé'
        ]
      },
      shakespeare: {
        headlines: [
          "S'il vous plaît, nyen ti ndé mo na londo?",
          'Hark! OpenAmer na ndé',
          'Nyala kue na repository ti mo?',
          'Kue ready, cursor e blinke',
          'Ole, na mbi na sara'
        ],
        bodies: [
          'Ole bug ti mo, fichier ti mo, wala test ti mo, na mbi na mende na nzoni nzoni',
          'Iri code ti mo wa e kanga mo. Mbi na tene, mbi na revise, na mbi na sara patch ti nzoni',
          'Soni stack trace wala rêve ti mo. Mbi na tene fichier, mbi na run test, na mbi na report na nzoni',
          'Ole nyala ti mo. Mbi na kanga branch ti mo, na mbi na kanga bug ti mo',
          'Ligne kue ti nyala e suffice. Mbi na tene, mbi na edit, mbi na commit - na mbi na kanga history ti mo nzoni'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, nyala kue?',
          'Waves e clean, ready ti code',
          "Hangin' ten na prompt",
          'Stoked ti aide, bro',
          'Tide na londo, cursor na blink'
        ],
        bodies: [
          'Lé mbi fichier, bug, wala stack trace - mbi na ride. Diff ya kpé, test ya kpé, pas ti wipeout',
          'Paste path ti repo wala bug ya kpé. E na paddle in, e fix, e paddle out. Facile',
          'Lé mbi vibe: feature, refactor, hotfix. Mbi na run test, mbi ship patch, mbe mbi keep it mellow, brah',
          'Big bug? Little typo? Whole rewrite? Lé mbi. Mbi na handle code; mo chill na rad commits',
          'Lé mbi task mbe e na londo. Mbi tene, mbi senga, mbi test, mbe mbi leave commit ya kpé'
        ]
      },
      teacher: {
        headlines: [
          'Classe na londo',
          "Nyen ti ndé e na londo ti tene na lê aujourd'hui?",
          'Mbi na ndé ti walk mo',
          'Lé mbi question',
          'E na londo na basics'
        ],
        bodies: [
          'Tene na mbi na fichier, concept, wala error. Mbi na explain why, pas ti fix, mbe mbi show exemple',
          'Pesa kode na kɔ́kɔ́, bug na kɔ́kɔ́, koni na kɔ́kɔ́. Nɔ́ŋɔ́ŋ kɔ́ŋ kɔ́ŋ.',
          'Bɔ́ŋ kɔ́ŋ. Nɔ́ŋɔ́ŋ kɔ́ŋ kɔ́ŋ, kɔ́ŋ kɔ́ŋ, o kɔ́ŋ kɔ́ŋ.',
          'Nɔ́ŋɔ́ŋ kɔ́ŋ kode na kɔ́ŋ, kɔ́ŋ kɔ́ŋ, o kɔ́ŋ kɔ́ŋ.',
          'Nɔ́ŋɔ́ŋ kɔ́ŋ koni o kɔ́ŋ kode. Kɔ́ŋ kɔ́ŋ, kɔ́ŋ kɔ́ŋ, o kɔ́ŋ kɔ́ŋ.'
        ]
      },
      technical: {
        headlines: ['Shell kɔ́ŋ. Kɔ́ŋ kɔ́ŋ.', 'Agent loop kɔ́ŋ.', 'Kɔ́ŋ kɔ́ŋ.', 'Stdin kɔ́ŋ.', 'Tools kɔ́ŋ.'],
        bodies: [
          'Bɔ́ŋ repo path, test kɔ́ŋ, o stack trace. Tools: fs, git, exec, search, patch, http.',
          'Bɔ́ŋ prompt kɔ́ŋ tool calls. Kɔ́ŋ kɔ́ŋ, test kɔ́ŋ, git ops, o web fetches.',
          'Bɔ́ŋ task. Nɔ́ŋɔ́ŋ kɔ́ŋ, kɔ́ŋ tools, kɔ́ŋ output. Logs kɔ́ŋ inline; diffs kɔ́ŋ pre-apply.',
          'Aî kîri sango ti nzoni wala command ti structured. Flow ti nzoni: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Soni nzoni ti changement; mbi rî diffs na test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu mbi ready ti mûna!',
          'OpenAmer-san a yé sîngî',
          '*sôndô ti keyboard ti kete*',
          'e fîx na nzoni na nzoni!',
          'mbi yé kîri command ti mo!'
        ],
        bodies: [
          'paste fîwe ti bug wala goaw~ mbi yé read, patch, na test, na kete pawprints na diff owo',
          'soni mbi task, même si a yé kete~ mbi promise commit ti nzoni na refactor ti gentwe, nyuu~',
          'drop message ti ewwor ti mo na awa! mbi yé wî cuwprit, fîx î, na leave test suite ti happy owo',
          'dî mbi repo path wala buggo na mbi yé take cawe ti î uwu. gwr na bad code, kind na mo~',
          'mbi can wun test, edit fîwes, na open PR ti pwease-wook. dî sèke wolde, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: ['Né kó kó kó?', 'Né kó kó kó?', 'Né kó kó kó?', 'Né kó kó kó?', 'Né kó kó kó?'],
      bodies: [
        'Né kó kó kó. Né kó kó kó.',
        'Né kó kó kó. Né kó kó kó.',
        'Né kó kó kó. Né kó kó kó.',
        'Né kó kó kó. Né kó kó kó.',
        'Né kó kó kó. Né kó kó kó.'
      ]
    },
    personaMode: {
      headlines: [
        'Mode ${label} ayi on. Eyeke wàra wàra na nyen?',
        'Nyen ti ndé ${label} OpenAmer na ndé ti tene?',
        'Mode ${label} ayi ready.',
        'Nyen ti ndé ${label} OpenAmer na ndé ti tackle?',
        'Nyen ti ndé e na londo?'
      ],
      bodies: [
        'Send task, fichier, wala idée. Mbi na use voice ti mo mbe mbi keep work na repo',
        'Lé mbi context wala part ya kpé. Mbi na adapt na personality ti mo',
        'Send problem, fichier, wala idée. Mbi na follow personality ti mo',
        'Drop task na ndé. Mbi na keep work na repo',
        'Lé mbi context mbe mbi na answer na ${label} mode'
      ]
    }
  },
  menu: {
    file: 'Kuru',
    view: 'Bâ',
    agent: 'Wakua',
    help: 'Gbâ',
    newSession: 'Sësion finî',
    settings: 'Lëkô',
    sidebar: 'Mbâgë',
    fileBrowser: 'Bâ kuru',
    layoutEditor: 'Wasêlë tî lëkô',
    skills: 'Ngangu',
    cron: 'Kua tî ngbonga',
    profiles: 'Profil',
    agents: 'Âgent',
    artifacts: 'Âyê ti kua',
    keybinds: 'Lêgë ndurü tî klavie',
    about: 'Tënë tî OpenAmer',
    search: 'Gi',
    language: 'Yângâ',
    theme: 'Ndiä',
    themeLight: 'Lango',
    themeDark: 'Vuko',
    themeSystem: 'Sistême'
  }
})
