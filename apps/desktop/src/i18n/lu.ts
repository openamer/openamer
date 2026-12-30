import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// lu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const lu = defineLocale({
  keybinds: {
    set: 'Leka',
    categories: {
      composer: 'Mwandishi',
      profiles: 'Bijana',
      session: 'Kipindi',
      navigation: 'Kuyunga',
      view: 'Keteso'
    },
    actions: {
      'keybinds.openPanel': 'Yungula nzembo za lutwibhu',
      'nav.commandPalette': 'Yungula paleti ya mikombwa',
      'nav.commandCenter': 'Yungula kipande ya mikombwa',
      'nav.settings': 'Yungula boyangeli',
      'nav.profiles': 'Yungula bijana',
      'nav.skills': 'Yungula nzembo',
      'nav.messaging': 'Yungula maboko',
      'nav.artifacts': 'Yungula mabiko',
      'nav.cron': 'Yungula mabondo ya kalengere',
      'nav.agents': 'Yungula bamakumbi',
      'session.new': 'Bisha kipindi',
      'session.newTab': 'Bisha mpanji wa kipindi',
      'session.newWindow': 'Bisha mpande',
      'session.next': "Kipindi kya ntung'ila",
      'session.prev': "Kipindi kya ntang'ila",
      'session.slot.1': 'Yunga kipindi kya kingi 1',
      'session.slot.2': 'Yunga kipindi kya kingi 2',
      'session.slot.3': 'Yunga kipindi kya kingi 3',
      'session.slot.4': 'Yunga kipindi kya kingi 4',
      'session.slot.5': 'Yunga kipindi kya kingi 5',
      'session.slot.6': 'Yunga kipindi kya kingi 6',
      'session.slot.7': 'Yunga kipindi kya kingi 7',
      'session.slot.8': 'Yunga kipindi kya kingi 8',
      'session.slot.9': 'Yunga kipindi kya kingi 9',
      'session.focusSearch': 'Tadia bipindi',
      'session.togglePin': 'Kanga / unanga kipindi kino',
      'workspace.newWorktree': 'Bisha musolo wa kode',
      'composer.focus': 'Tinda mwandishi',
      'composer.modelPicker': 'Yungula mukalenga wa modolo',
      'composer.voice': 'Yunga / imeza mizungu ya ntumwa',
      'view.toggleSidebar': 'Sungulusa kipande wa bipindi',
      'view.toggleRightSidebar': 'Sungulusa mulangi wa mbaye',
      'view.toggleReview': 'Sungulusa mpande wa kupagula',
      'view.showFiles': 'Tala mulangi wa mbaye',
      'view.showTerminal': 'Basculer le terminal',
      'view.newTerminal': 'Nouveau terminal',
      'view.nextTerminal': 'Terminal suivant',
      'view.prevTerminal': 'Terminal précédent',
      'view.closeTerminal': 'Fermer le terminal',
      'view.terminalSelection': 'Envoyer la sélection du terminal à la zone de composition',
      'view.closeTab': "Fermer l'onglet",
      'view.reopenTab': "Rouvrir l'onglet fermé",
      'view.flipPanes': 'Inverser les côtés de la barre latérale',
      'appearance.toggleMode': 'Basculer clair / sombre',
      'profile.default': 'Passer au profil par défaut',
      'profile.switch.1': 'Passer au profil 1',
      'profile.switch.2': 'Passer au profil 2',
      'profile.switch.3': 'Passer au profil 3',
      'profile.switch.4': 'Passer au profil 4',
      'profile.switch.5': 'Passer au profil 5',
      'profile.switch.6': 'Passer au profil 6',
      'profile.switch.7': 'Passer au profil 7',
      'profile.switch.8': 'Passer au profil 8',
      'profile.switch.9': 'Passer au profil 9',
      'profile.switch.10': 'Passer au profil 10',
      'profile.switch.11': 'Passer au profil 11',
      'profile.switch.12': 'Passer au profil 12',
      'profile.switch.13': 'Passer au profil 13',
      'profile.switch.14': 'Passer au profil 14',
      'profile.switch.15': 'Passer au profil 15',
      'profile.switch.16': 'Passer au profil 16',
      'profile.switch.17': 'Passer au profil 17',
      'profile.switch.18': 'Passer au profil 18',
      'profile.next': 'Profil suivant',
      'profile.prev': 'Profil précédent',
      'profile.toggleAll': 'Basculer la vue de tous les profils',
      'profile.create': 'Créer un profil',
      'composer.send': 'Envoyer le message',
      'composer.newline': 'Insérer un retour à la ligne',
      'composer.steer': 'Diriger le tour en cours',
      'composer.queue': "Mettre le message en file d'attente",
      'composer.sendQueued': "Envoyer le prochain tour en file d'attente",
      'composer.mention': 'Référencer des fichiers, dossiers ou URLs',
      'composer.slash': 'Palette des commandes slash',
      'composer.help': 'Lukwasho lubilo',
      'composer.history': 'Kusandula kibonzo / myanda ya kala',
      'composer.cancel': 'Kukinga kibonzo · kuleka kubomba'
    },
    title: 'Mbuyambanyi ya keyboardi',
    search: 'Tshetsha mbuyambanyi…',
    rebind: 'Bindisha shesha',
    reset: 'Resetisha ku default',
    resetAll: 'Resetisha yose',
    pressKey: 'Banya kijiji…',
    subtitle: open => `Clica num atalho para o reatribuir · ${open} reabre este painel.`,
    conflictWith: label => `Também atribuído a “${label}”`
  },
  common: {
    apply: 'Shintshay',
    back: 'Kibu',
    save: 'Kubamba',
    saving: 'Kubamba…',
    cancel: 'Hatsara',
    change: 'Badilisha',
    choose: 'Sunga',
    clear: 'Pukusa',
    close: 'Funga',
    collapse: 'Kumbanya',
    confirm: 'Katelamisha',
    connect: 'Baka',
    connecting: 'Kubaka',
    continue: 'Tambula',
    copied: 'Bako bupu',
    copy: 'Kopela',
    copyFailed: 'Kopela naye',
    delete: 'Fwasa',
    docs: 'Mikanda',
    done: 'Oyo',
    error: 'Kifela',
    expand: 'Kumbanya',
    failed: 'Naye',
    formatJson: 'Lumba JSON',
    free: 'Bwa ku',
    loading: 'Butunza…',
    notSet: 'Bashioneke',
    refresh: 'Hadisha',
    remove: 'Kwesa',
    replace: 'Badilisha',
    retry: 'Yela',
    run: 'Kupa',
    send: 'Tuma',
    set: 'Igia',
    skip: 'Suka',
    update: 'Hadisha',
    on: 'Ku',
    off: 'Kwe',
    tryHint: term => `Tenta “${term}”`
  },
  fileMenu: {
    revealFinder: 'Wereka mu Finder',
    revealExplorer: 'Wereka mu File Explorer',
    revealFileManager: 'Fungula Foda ya Kushipa',
    revealInSidebar: 'Mweka mu muti wa mafaili',
    copyPath: 'Kopa Njila',
    copyRelativePath: 'Kopa Njila ya Kufwanana',
    rename: 'Badilisha Dijina...',
    delete: 'Futa',
    renameTitle: 'Badilisha Dijina',
    renameLabel: 'Dijina dipya',
    deleteTitle: name => `Apagar ${name}?`,
    deleteBody: 'Kikapelwa mu Kabwela — ukokeja kukibweza kufuma kwenemo.',
    pathCopied: 'Njila ikopelwe'
  },
  notifications: {
    voice: {
      transcriptionUnavailable: 'Mbalume ya nzembo haiku yetu.',
      tryRecordingAgain: 'Mekumbusha kushoya kongoyo.',
      unavailable: 'Ntembo haipo',
      configureSpeechToText: 'Lombeka speech-to-text ili ishikilie nzila ya mazungu.',
      couldNotStartSession: 'Kushindwa kuanza sesheni ya mazungu',
      microphoneAccessDenied: 'Kufikia microphone kumenyukwa.',
      microphoneConstraintsUnsupported: 'Masharati ya microphone hayatumishwi na kifaa hiki.',
      microphoneFailed: 'Microphone walishwa',
      microphoneInUse: 'Microphone tayari inatumika na app nyingine.',
      microphonePermissionDenied: 'Ruha ya microphone yalirukwa.',
      microphoneStartFailed: 'Kushindwa kuanza kurekoda kwa microphone.',
      microphoneUnsupported: 'Runtime hii haitumishi kurekoda kwa microphone.',
      noMicrophone: 'Hakuna microphone iliyopatikana.',
      noSpeechDetected: 'Hakuna mazungu yaliyo(tabwa)',
      playbackFailed: 'K playing mazungu kwalishwa',
      recordingFailed: 'Kurekoda mazungu kwalishwa',
      transcriptionFailed: 'Kutafsiri mazungu kwalishwa'
    },
    native: {
      approvalTitle: 'Kubwenga kukwazulwa',
      approveAction: 'Kubwenga',
      rejectAction: 'Kukana',
      inputTitle: 'Inputi ikwazulwa',
      inputBody: 'OpenAmer alulanda ntembo yabowo.',
      turnDoneTitle: 'OpenAmer asonopela',
      turnDoneBody: 'Ntembo yabowo ibyeye.',
      turnErrorTitle: 'Patu idfwana',
      backgroundDoneTitle: 'Kupelwa kwa ntoko yamine musoni',
      backgroundFailedTitle: 'Kupelwa kwa ntoko yamine musoni kwendfwana',
      creditsTitle: 'Mikenge'
    },
    region: 'Tshimwiso',
    hide: 'Bomba',
    show: 'Sola',
    clearAll: 'Pupila maye',
    dismiss: 'Beka tshimwiso',
    details: 'Ebondo',
    copyDetail: 'Kopola ebondo',
    copyDetailFailed: 'Kopola ebondo lya tshimwiso kulefailed',
    backendOutOfDateTitle: 'Backend ya mikolo',
    backendOutOfDateMessage:
      'Backend ya OpenAmer yako ya mikolo kulikulu itengulizi hii ya desktop na inweza ishi kwa nguvu. Sala ili kuibana.',
    installMethodUnsupportedTitle: 'Nzila ya kuingiza isihulumishi',
    updateOpenAmer: 'Sala OpenAmer',
    updateReadyTitle: 'Sala ime prepared',
    seeWhatsNew: 'Tala mipya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ilhitaji ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yakataa API key (401).',
      gatewayAuthFailed: 'Uthibitisho wa gateway walishwa — funguza API_SERVER_KEY wako.',
      methodNotAllowed:
        'Backend ya desktop yakataa ombi hilo (405 Method Not Allowed). Jaribu kuanzisha OpenAmer Desktop upya.',
      microphonePermission: 'Ruha ya microphone yalirukwa.',
      openaiRejectedApiKey: 'OpenAI yakataa API key.',
      openaiTtsNeedsKey: 'OpenAI TTS ilhitaji VOICE_TOOLS_OPENAI_KEY au OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rejeitou a chave API (${status} invalid_api_key).`
    },
    more: count => `${count} kabidi ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} lushintulu lupya${count === 1 ? '' : 's'} ludi.`
  },
  billingBlock: {
    titleOpenamer: 'Mikenge ya OpenAmer yatula',
    fallbackMessage: 'Konti yabowo yatula mikenge. Yongeza mikenge uku ubcontinue.',
    openBilling: 'Fungula mfungulo',
    addCredits: 'Yongeza mikenge',
    dismiss: 'Vana',
    titleProvider: provider => `Sem créditos — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Ikakishe loboko',
    showSidebar: 'Eshowa loboko',
    search: 'Tshetsha',
    searchTitle: 'Tshetsha mapyamba, mabone, ne mabatengeso',
    swapSidebarSides: 'Tantana mapande ya loboko',
    swapSidebarSidesTitle: 'Tantana mapande ya mapyamba ne kimatanga ya mafaili',
    hideRightSidebar: 'Ikakishe loboko ya kikalofu',
    showRightSidebar: 'Eshowa loboko ya kikalofu',
    muteHaptics: 'Tshimbisha vibration',
    unmuteHaptics: 'Yimfisha vibration',
    openSettings: 'Fungula mfungolo',
    openStarmap: 'Fungula tshimari ya kMemory',
    openKeybinds: 'Mbuyambanyi ya keyboardi',
    layoutEditor: 'Mwandishi wa mbuyambanyi',
    layoutEditorTitle: 'Mwandishi wa mbuyambanyi — ⌘-click reseti mbuyambanyi',
    minimize: 'Kutshika',
    maximize: 'Kukulu',
    closeWindow: 'Kufunga'
  },
  settings: {
    plugins: {
      empty: 'Aucun plugin de bureau installé.',
      kinds: {
        bundled: 'inclus',
        disk: 'sur disque',
        runtime: 'à l’exécution'
      },
      title: 'Mapulugini a Desikito',
      blurb:
        'Bikomo bya UI bikapelwa mu apulikesheni ii — bikabumbwa pamo ne kibumbwa, nansha bikapelwa mu mufungilo wa desktop-plugins (kumwe ne byo OpenAmer akalemba). Kuleka kukatula pulugini mwa kubomba ne kubwela diaka pa kutendeka diaka.',
      count: n => `${n} mutentekibwe`,
      openFolder: 'Kufungula mufungilo wa mapulugini',
      rescan: 'Kusokola diaka',
      reveal: 'Kulanga mu mufungilo wa mafaili',
      enable: 'Kukolesha',
      disable: 'Kuleka',
      failed: 'kyafwa',
      manage: 'Kulonda plugin ya agent'
    },
    notifications: {
      intro:
        'Notifications natives du bureau, distinctes des notifications intégrées à l’application. Elles sont propres à chaque appareil — chaque ordinateur conserve ses propres paramètres.',
      enableAll: 'Activer les notifications',
      enableAllDesc: 'Interrupteur principal. Désactivez-le pour silencier toutes les notifications ci-dessous.',
      focusedHint: 'Les alertes de fin ne se déclenchent que lorsqu’OpenAmer est en arrière-plan.',
      kinds: {
        approval: {
          label: 'Approbation requise',
          description: 'Une commande attend votre approbation ou votre refus.'
        },
        input: {
          label: 'Saisie requise',
          description: 'OpenAmer a posé une question ou a besoin d’un mot de passe ou d’un secret.'
        },
        turnDone: {
          label: 'Réponse prête',
          description: 'Un tour s’est terminé pendant qu’OpenAmer était en arrière-plan.'
        },
        turnError: {
          label: 'Échec du tour',
          description: 'Un tour s’est terminé par une erreur.'
        },
        backgroundDone: {
          label: 'Tâche en arrière-plan terminée',
          description: 'Une commande de terminal en arrière-plan est terminée.'
        },
        credits: {
          label: 'Alertes de crédits',
          description: 'L’accès aux crédits est suspendu ou rétabli.'
        }
      },
      test: 'Envoyer une notification de test',
      testTitle: 'OpenAmer',
      testBody: 'Les notifications fonctionnent.',
      testSent:
        'Test envoyé. Si rien n’apparaît, vérifiez les autorisations de notification de votre système d’exploitation et le mode Focus/Ne pas déranger.',
      testUnsupported: 'Ce système ne prend pas en charge les notifications natives.',
      completionSoundTitle: 'Son de fin',
      completionSoundDesc:
        'Se joue lorsqu’un tour de l’agent se termine. Choisissez un préréglage et prévisualisez-le ici.',
      completionSoundPreview: 'Prévisualiser',
      title: 'Milangwe'
    },
    sections: {
      model: 'Modèle',
      chat: 'Discussion',
      appearance: 'Apparence',
      workspace: 'Espace de travail',
      safety: 'Sécurité',
      memory: 'Mémoire et contexte',
      voice: 'Voix',
      advanced: 'Avancé'
    },
    searchPlaceholder: {
      about: 'À propos d’OpenAmer Desktop',
      config: 'Rechercher les paramètres...',
      gateway: 'Connexion à la passerelle...',
      keys: 'Saka mfungulo ya API...',
      mcp: 'Saka maseva ya MCP...',
      sessions: 'Saka bipindi ya kubikwa...'
    },
    toolsets: {
      noProviderOptions:
        'Luluki lwa mivango lwa kiese lwa provider — lolungu lutangisha lutambisha ne mpambulo wa benu.',
      noProviders: 'Aka provider alibe na luluki lwa mivango lwa kiese lwa benu.',
      ready: 'Kadi',
      needsSignIn: 'Ekweleza kubinga',
      needsSetup: 'Ekweleza kupetwa',
      openamerIncluded: 'E inclus mu subscription ya OpenAmer — binga mu OpenAmer Portal kutangisha.',
      openamerAuthNeededTitle: 'Binga mu OpenAmer Portal',
      openamerAuthSignIn: 'Binga',
      openamerAuthDoneTitle: 'OpenAmer Portal ekisunika',
      openamerAuthDoneMessage: 'Mipambulo ya subscription yayo mitangishia.',
      openamerAuthFailed: 'Kibinga mu OpenAmer Portal hakupotoka',
      noApiKeyRequired: 'Tshimanga ya API ilengele.',
      postSetupInstalledHint: 'Boisangi. Rerun mpambulo ishi kama tshimo ebroken.',
      postSetupRun: 'Tawala mpambulo',
      postSetupRerun: 'Rerun mpambulo',
      postSetupInstalled: 'Boisangi',
      postSetupRunning: 'Bo install…',
      postSetupStarting: 'Ebanduka…',
      postSetupCompleteTitle: 'Mpambulo umalebuka',
      postSetupErrorTitle: 'Mpambulo umalebuka ne my error',
      webCapabilityUnset: 'Batsangi',
      webUseForSearch: 'Yefo tebusa',
      webUseForExtract: 'Yefo bola',
      webUsedForSearch: 'Mukalenga wa tebusa',
      webUsedForExtract: 'Mukalenga wa bola',
      loadingModels: 'Katload kalatale ya modolo…',
      modelSectionTitle: 'Modolo',
      modelInUse: 'Etshiamisangi',
      modelDefault: 'Kia standard',
      modelInactiveHint: 'Bongola mukalenga uwu wa ntanga kubadilisha modolo wawu.',
      modelSelectedTitle: 'Modolo wabongolwa',
      terminalBackend: {
        sectionTitle: 'Mukalenga wa kufunda',
        loading: 'Tebusa mipambulo ya kufunda…',
        failedLoad: 'Nkakwila kukatload mipambulo ya terminal',
        ready: 'Kadi',
        needsSetup: 'Ekweleza kupetwa',
        unavailable: 'Eipelwe',
        inUse: 'Etshiamisangi',
        selectedTitle: 'Mukalenga wabongolwa',
        needsSetupHint: 'U bongola mukalenga uwu sikwamboyo — mianda yailaluka kuntil mpambulo umalebuka.',
        selectedMessage: backend =>
          `Malajilo a kabaji ka malajilo pano apita ku ${backend}. Akalonga mu bipindi bipya.`,
        failedSelect: backend => `Kusala ${backend} kwakankana`
      },
      loadingConfig: 'Kuload configuration',
      savedTitle: 'Credential yabikwa',
      savedMessage: key => `${key} waluululwa.`,
      removedTitle: 'Credential yafutwa',
      removedMessage: key => `${key} wafumibwa.`,
      failedSave: key => `Erro ao guardar ${key}`,
      failedRemove: key => `Erro ao remover ${key}`,
      failedReveal: key => `Erro ao revelar ${key}`,
      removeConfirm: key => `Remover ${key} do .env?`,
      set: 'Bika',
      notSet: 'Kabasete',
      selectedTitle: 'Provider wasalwa',
      selectedMessage: provider => `${provider} udi ukita mpika.`,
      failedSelect: provider => `Erro ao selecionar ${provider}`,
      failedLoad: 'Configuration ya tool yakosa kuload',
      openamerAuthNeededMessage: provider => `${provider} ubikilwe, ino takakita kufika pokatwela mu OpenAmer Portal.`,
      postSetupHint: step =>
        `Este backend requer uma instalação única (${step}). Executa nesta máquina — pode demorar alguns minutos.`,
      postSetupCompleteMessage: step => `${step} utulwe.`,
      postSetupErrorMessage: step => `Verifica o log de ${step}.`,
      postSetupFailed: step => `Erro ao executar a configuração de ${step}`,
      webSearchActive: backend => `Londa: ${backend}`,
      webExtractActive: backend => `Fumya munda: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} pano ulama ${capability} wa pa intelenete.`,
      failedSelectCapability: provider => `Kutekanya ${provider} kwakankana`,
      modelCount: count => `Mufwanikijo wa ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ukalonga mu bipindi bipya.`,
      failedSelectModel: model => `Kusala ${model} kwakankana`
    },
    gateway: {
      envOverrideDesc:
        'Désactivez OPENAMER_DESKTOP_REMOTE_URL et OPENAMER_DESKTOP_REMOTE_TOKEN pour utiliser le paramètre enregistré ci-dessous.',
      modeTitle: 'Mode de connexion',
      localTitle: 'Passerelle locale',
      localDesc:
        'Démarrez un backend OpenAmer privé sur localhost. C’est le mode par défaut et il fonctionne hors ligne.',
      inheritTitle: 'Utiliser la passerelle par défaut',
      inheritDesc: 'Supprimez la Modification de ce profil et utilisez la connexion par défaut.',
      remoteTitle: 'Passerelle distante',
      remoteDesc: 'Connectez ce shell de bureau à un backend OpenAmer distant.',
      remoteAuthHint:
        'Les passerelles hébergées utilisent OAuth ou un nom d’utilisateur et un mot de passe ; celles auto-hébergées peuvent utiliser un jeton de session.',
      cloudDesc:
        'Connectez-vous une fois à OpenAmer Cloud et choisissez parmi les agents de votre compte — aucune URL à coller.',
      cloudSignIn: 'Se connecter à OpenAmer Cloud',
      cloudSignedIn: 'Connecté à OpenAmer Cloud',
      cloudNeedsSignIn: 'Connectez-vous à OpenAmer Cloud pour découvrir les agents de votre compte.',
      cloudSignedInDesc:
        'Vous êtes connecté. Choisissez un agent ci-dessous ; la session se renouvelle automatiquement.',
      cloudAgentsTitle: 'Vos agents',
      cloudOrgPickerTitle: 'Choisissez une organisation',
      cloudOrgSelect: 'Sélectionner',
      cloudOrgChange: 'Changer d’organisation',
      cloudLoadingAgents: 'Chargement de vos agents…',
      cloudNoAgents: {
        before: 'Aucun agent trouvé sur ce compte. Créez-en un dans le',
        linkText: 'portail OpenAmer',
        after: ', puis actualisez.'
      },
      cloudRefresh: 'Actualiser',
      cloudConnect: 'Se connecter',
      cloudConnecting: 'Connexion…',
      cloudDiscoverFailed: 'Impossible de charger vos agents OpenAmer Cloud',
      cloudConnectFailed: 'Impossible de se connecter à cet agent',
      cloudSignInFailed: 'Échec de la connexion à OpenAmer Cloud',
      cloudSignedOutTitle: 'Déconnecté d’OpenAmer Cloud',
      cloudSignedOutMessage: 'Session OpenAmer Cloud effacée.',
      cloudConnectedTitle: 'Connecté',
      cloudConnectedPill: 'Connecté',
      cloudAgentProvisioning: 'Provisionnement…',
      remoteUrlTitle: 'URL distante',
      remoteUrlDesc:
        'URL de base du backend du tableau de bord distant. Les préfixes de chemin sont pris en charge, par exemple /openamer.',
      probing: 'Vérification de la méthode d’authentification de cette passerelle…',
      probeError:
        'Impossible de joindre cette passerelle pour le moment. Vérifiez l’URL — la méthode d’authentification s’affichera dès qu’elle répondra.',
      signedIn: 'Connecté',
      loading: 'Kupakula makonzo a gateway...',
      unavailableTitle: 'Makonzo a gateway kelewapo',
      unavailableDesc: 'Lupia lwa IPC lwa desktop ke lumwesha makonzo a gateway.',
      title: 'Kufunganya kwa Gateway',
      envOverride: 'kupitisha kwa env',
      intro:
        'OpenAmer Desktop utanga cipanda cendi ca local pa ntangaila. Kolesha cipanda ca kutalala nki wa kukwata iyi app kutunga OpenAmer backend ukwenda pa mushine mungi nansha pa proxy wa kukwikila. Sala profile mwa panshi kuti upane mushine wa kutalala wendi.',
      appliesTo: 'Ikolesha kuli',
      allProfiles: 'Ma profile onso',
      defaultConnection: 'Kufunganya kwa ntangaila kwa profile yonso ke ikwete kupitisha yayo mwine.',
      profileConnection: profile =>
        `Ligação usada apenas quando “${profile}” é o perfil ativo. Escolhe Usar gateway predefinido para remover a sobreposição.`,
      envOverrideTitle: 'Bipimo bya environment bikwata iyi session ya desktop.',
      cloudTitle: 'Ditutu dia OpenAmer',
      cloudSignInTitle: 'Ditutu dia OpenAmer',
      cloudOrgRole: role => `Função: ${role}`,
      cloudConnectedTo: name => `Ligado a ${name}.`,
      cloudStatusLabel: status => `Mwikadilu: ${status}`,
      signIn: 'Kwinjila',
      signOut: 'Kufuma',
      signInWith: provider => `Entrar com ${provider}`,
      authTitle: 'Kukakasa',
      authSignedInPassword: 'Gateway iyi isalila zina ne password. Wasaina; session isapya otomatiki.',
      authSignedInOauth: 'Gateway iyi isalila OAuth. Wasaina; session isapya otomatiki.',
      authNeedsPassword: 'Gateway iyi isalila zina ne password. Kwinjila kukakasa desktop app iyi.',
      authNeedsOauth: provider => `Este gateway usa OAuth. Entra com ${provider} para autorizar esta app de desktop.`,
      tokenTitle: 'Token ya session',
      tokenDesc: 'Token ya session ya dashboard isalila pa REST ne WebSocket. Leka mpapa kusala token yasala.',
      existingToken: value => `Token existente ${value}`,
      savedToken: 'yasala',
      pasteSessionToken: 'Komeka token ya session',
      testRemote: 'Kulinga remote',
      saveForRestart: 'Kusala pa kuyamba kupya',
      saveAndReconnect: 'Kusala ne kusokola kabidi',
      diagnostics: 'Mekyelo',
      diagnosticsDesc: 'Kumwesha desktop.log mu file manager yenu — kwafwa nga gateway isuma kuyamba.',
      openLogs: 'Kufungula logs',
      incompleteTitle: 'Remote gateway tayakumala',
      incompleteSignIn: 'Kwinjisha URL ya remote ne kwinjila kumpala kwa kushinta ku remote.',
      incompleteToken: 'Kwinjisha URL ya remote ne token ya session kumpala kwa kushinta ku remote.',
      incompleteSignInTest: 'Kwinjisha URL ya remote ne kwinjila kumpala kwa kulinga.',
      incompleteTokenTest: 'Kwingiza URL ya kutalatala ne tokeni ya seshoni kumpala kwa kupima.',
      enterUrlFirst: 'Kwingiza URL ya kutalatala kumpala.',
      restartingTitle: 'Kulunganya kwa lupango kukutangila kabidi.',
      savedTitle: 'Mibeko ya lupango isungidwe.',
      restartingMessage: 'OpenAmer Desktop ikulunganya kabidi na mibeko isungidwe — shell ikashala ifunguke.',
      savedMessage: 'Isungidwe kwa kutangila kunyima.',
      connectedTo: (baseUrl, version) => `Ligado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Lupango lwa kutalatala lufikika.',
      signedOutTitle: 'Kufuma.',
      signedOutMessage: 'Kwasambulwa seshoni ya lupango lwa kutalatala.',
      failedLoad: 'Mibeko ya lupango yalemwa kupakata.',
      signInFailed: 'Kwingila kwalemwa.',
      signOutFailed: 'Kufuma kwalemwa.',
      testFailed: 'Kupima lupango lwa kutalatala kwalemwa.',
      applyFailed: 'Kwalemwa kutula mibeko ya lupango.',
      saveFailed: 'Kwalemwa kusunga mibeko ya lupango.',
      sshTitle: 'Lunganya na SSH.',
      sshDesc:
        'OpenAmer itangilwa pa kutalatala kupita mu SSH ne kupitishwa mu tunnel ku app iyi — kakulakwe ka kutangila nansha kudihishisha. Kusalanga SSH ya kishinde ya kusala ku mukalamba.',
      sshTrustHint:
        'Kishinde kya mukalamba kya kumpala kitabukwa ne kipinwa; mishintuluke ya kunyima ilemwa ne ifunga.',
      sshHostTitle: 'Mukalamba',
      sshHostDesc: 'user@host, nansha eliasi ya Mukalamba kufuma mu ~/.ssh/config.',
      sshHostPick: 'Sungula Host...',
      sshHostPickTitle: 'Musambi',
      sshHostPickDesc: 'Alias ya Host kufuma mu ~/.ssh/config, nansha Custom kwa kuandika imwe.',
      sshHostCustom: 'Custom (kuyingisha na kuboko)...',
      sshUserTitle: 'Utilizador',
      sshUserDesc: 'Bule = ~/.ssh/config nansha user wenu wa bino.',
      sshUserPlaceholder: 'kufuma mu ~/.ssh/config',
      sshPortTitle: 'Mwinshi',
      sshPortDesc: 'Bule = 22 nansha port ya ~/.ssh/config.',
      sshKeyTitle: 'Fayilo ya Identity',
      sshKeyDesc: 'Nzila ya private key. Bule = ssh-agent nansha ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Nzila ya OpenAmer (kwa kusola)',
      sshOpenAmerPathDesc: 'Nzila yoso ku openamer binary ya remote. Bule = kuzibuka yeka.',
      sshOpenAmerPathPlaceholder: 'kuzibuka yeka',
      sshTestConnection: 'Kupima SSH',
      sshConnect: 'Kukwata',
      sshButtonsHint: 'Kubika kukwata pa kutanga kunyima. Kukwata kukwata kabidi nomba.',
      sshReachable: (host, platform) => `Acessível: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'Yingisha SSH host kumpala kwa kukwata.',
      sshErrUnreachable: 'Kya kukoka te kufika pa host yepi na SSH. Talanga host, port, ne network wenu.',
      sshErrAuth:
        'Kutambula SSH kufwa. Bika key wenu mu ssh-agent (ssh-add) nansha bika IdentityFile mu ~/.ssh/config — OpenAmer kuyenda ssh kwa kusolola te.',
      sshErrHostKey:
        'Kifungulo kya host kyaluka kutoka pa kufika kwenu kwa kubwela. Lenganyai kuti kino ki kifwile, kanshi tambai ssh-keygen -R <host> ne kubwelela.',
      sshErrNotInstalled:
        'OpenAmer ke kebatula pa host ya kutalama. Itulai koko (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) nansha kusetai njila ya OpenAmer.',
      sshErrPlatform:
        'Platform ya kutalama ke ilamata. OpenAmer Desktop SSH mode ulamata Linux, macOS, ne Windows host ya kutalama.',
      sshErrTimeout: 'Kufika kwa SSH kupwa ntangu. Host kukosa kufikika nansha kulala.',
      sshErrUpdateRequired: 'Alulai OpenAmer pa host ya kutalama kutanga kufika ne Desktop SSH.',
      sshErrUnknown: 'Kufika kwa SSH kukosa.'
    },
    closeSettings: 'Kukinga mipango',
    exportConfig: 'Kutwala mipango panja',
    importConfig: 'Kutwala mipango mukati',
    resetToDefaults: 'Kubwelela ku bya kanda',
    resetConfirm: 'Kubwelela mipango yense ku bya kanda bya OpenAmer?',
    exportFailed: 'Kutwala panja kwalema',
    resetFailed: 'Kubwelela kwalema',
    nav: {
      providers: 'Bapela',
      providerAccounts: 'Maakaunti',
      providerApiKeys: 'Mifungulo ya API',
      providerCustomEndpoints: 'Mikolo ya Mwene',
      gateway: 'Mulyango',
      apiKeys: 'Bikomo ne Mifungulo',
      keybinds: 'Nzila za Kibodi',
      keysTools: 'Bikomo',
      keysSettings: 'Mipango',
      mcp: 'MCP',
      archivedChats: 'Mabulongani a Kusungika',
      about: 'Pano pa',
      billing: 'Malipilo',
      notifications: 'Milangwe',
      plugins: 'Mapulugini',
      groups: {
        chat: 'Kusomba ne biukidilo',
        connect: 'Kufikilako ne bifungulo',
        behavior: 'Mwikadilo',
        surface: 'Kifwatilo',
        system: 'Mubidi'
      },
      appearanceViews: {
        display: 'Kulanga',
        language: 'Ludimi',
        pet: 'Mukwabo',
        theme: 'Mutindo'
      },
      modelViews: {
        main: 'Modelo mukalamba',
        fallback: 'Modelo za kusokela',
        auxiliary: 'Modelo za kukwasha',
        subagents: 'Batumibwa bapansi',
        moa: 'Muvange wa Batumibwa'
      }
    },
    modeOptions: {
      light: {
        label: 'Mwangaza',
        description: 'Mabala ya desktop ya mwangaza'
      },
      dark: {
        label: 'Mudima',
        description: 'Kisika ya kusala ya mwangaza muke'
      },
      system: {
        label: 'Mfumo',
        description: 'Kufuata kumoneka kwa OS'
      }
    },
    appearance: {
      title: 'Kumoneka',
      intro:
        'Aya ni mapendeleo ya kumwesha ya pa desktop pe. Mode ilamula mwangaza; theme ilamula rangi ya accent na kupanga kwa pamba ya chat.',
      colorMode: 'Mode ya Rangi',
      colorModeDesc: 'Sola mode imwe ya kusimama, nansha kuleka OpenAmer ifuate mpangilio wa mfumo wenu.',
      toolViewTitle: 'Kumwesha Kuitana kwa Kitulio',
      toolViewDesc: 'Product ifisa mizigo ya kitulio ya raw; Technical imwesha input/output yose.',
      uiScaleTitle: 'Kipimo ya UI',
      uiScaleDesc: (percent: number) =>
        `Redimensiona o texto e os controlos em toda a app. Cmd/Ctrl com +, - e 0 também funciona. Atual: ${percent}%.`,
      translucencyTitle: 'Kumwena kwa Window',
      translucencyDesc: 'Mona desktop yenu kupita mu window yose. macOS na Windows pe.',
      backdropTitle: 'Nyuma ya Chat',
      backdropDesc: 'Kifano kya kudima nyuma ya mazungumzo.',
      embedsTitle: 'Bifukilo bya mu mulongo',
      embedsDesc:
        'Bimonyesho bipite bifuma ku bisaka bya bangi (YouTube, X, ...). Lomba ilaala kintu kya kupingakanwa mpaka uleke buli kimu; Nshita yense ibitwala bwine; Kuleka ileka bilembo bya pa mulongo.',
      embedsAsk: 'Lomba',
      embedsAlways: 'Nshita yense',
      embedsOff: 'Kuleka',
      embedsReset: (count: number) => `Pingaja ${count} byitabijibwe ${count === 1 ? 'service' : 'services'}`,
      product: 'Kintu',
      productDesc: 'Misalo ya bintu ya kusala pamo na bantu, ne bimonyesho bifupi.',
      technical: 'Kya tekiniki',
      technicalDesc: 'Kwela mibalo ne bifukulo bya bintu bya kusala, ne mibundu ya pansi.',
      themeTitle: 'Mutindo',
      themeDesc: 'Mikalo ya pa mesa peka. Mutindo usangulwa ukutulwa pamutwe.',
      themeProfileNote: profile => `Guardado para o perfil ${profile} — cada perfil mantém o seu próprio tema.`,
      installTitle: 'Tula kufuma mu VS Code',
      installDesc:
        'Lamba id ya extension ya Marketplace (e.g. dracula-theme.theme-dracula) kupindula mutindo wa mibala yayo mu mikalo ya pa mesa.',
      installPlaceholder: 'mupatudi.kisaji',
      installButton: 'Tula',
      installing: 'Kutula...',
      installError: 'Kutula mutindo uyo kwakuleka.',
      installed: name => `Instalado “${name}”.`,
      removeTheme: 'Bula mutindo',
      importedBadge: 'Byatulwa',
      pet: {
        title: 'Mukoko',
        intro:
          'Tambula kifwani kya petdex kya mibili ikelenga pamutwe pa app ne ikibweza pa bia OpenAmer akisala — kudimbuka panyuma ya bintu bya kusala, kusangala pa kupona, kufwa nkumbu pa mafu.',
        restartHint:
          'Nyama ikwata lukonko lwa kutendeka kabidi — application ya kukola yatendeke kanda uku kintu kiyikwe. Fuma ne ufungule kabidi OpenAmer, ne ubwelele kuno.',
        on: 'Kukia',
        off: 'Kuzima',
        scaleTitle: 'Bunene',
        scaleDesc: 'Shintula bunene bwa mascotte ipapa. Ikolesha ponse pano.',
        roamTitle: 'Zunguluka',
        roamDesc: 'Leka nyama izunguluke mu fenêtre yeka-pamba ikiyelela.',
        chooseTitle: 'Sola nyama',
        chooseDesc: 'Kusola imo kuyiikitsha (kikyo kininga) ne kuyikolesha kukola.',
        searchPlaceholder: 'Saka nyama...',
        unreachable: 'Kyalepwa kufika ku galerie ya petdex. Leba connexion yobe ne ufungule kabidi uku page.',
        noMatch: query => `Nenhum pet corresponde a "${query}".`,
        installedTag: 'yiikitshiwe',
        generatedTag: 'Yapangilwe',
        countCapped: (cap, total) => `A mostrar ${cap} de ${total} — escreve para filtrar.`,
        count: n => `${n} kanyama ka nzubu${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Apagar ${name}`,
        deleteTitle: name => `Apagar ${name}?`,
        deleteBody: 'Uku kufuta nyama myaka yonso — kakoki kuyiikitsha kabidi.',
        deleteConfirm: 'Futa',
        rename: name => `Renomear ${name}`,
        renameTitle: 'Shintula dijina dya nyama',
        renamePlaceholder: 'Dijina dya nyama yobe',
        renameSave: 'Sunga',
        exportPet: name => `Tumina ${name} pa nze`,
        adoptFailed: slug => `Não foi possível adotar ${slug}`,
        uninstallFailed: slug => `Não foi possível desinstalar ${slug}`,
        renameFailed: slug => `Não foi possível renomear ${slug}`,
        exportFailed: slug => `Não foi possível exportar ${slug}`,
        noneAvailable: 'Kakuna nyama ya kukia lelo.',
        turnOnFailed: 'Kyalepwa kukia nyama.',
        turnOffFailed: 'Kukokeka kuzimya nyama te.'
      },
      themeDescriptions: {
        cyberpunk: 'Njongo ya neon ku ntoki — terminali ya matrix',
        ember: 'Crimson ya kubimba na bronze — mfumu wa forge',
        midnight: 'Violet ya lulimi ku ntoki na mipendele ya mpepi',
        mono: 'Grayscale ya pwel — nkama na kuyunga',
        openamer: 'Neutrals ya glass na mipendele ya OpenAmer ya mbulu',
        'openamer-2026': 'Gris neutres, actions quasi noires, composeur à pilules — la norme 2026',
        slate: 'Bleu ardoise froid — thème développeur concentré',
        'openamer-2027': 'Kavala ya kaganza, obsidian dark, mota ya mwezi mwa 2027'
      },
      themeSearchPlaceholder: 'Mukalafu mithemes yenu au Marketplace ya VS Code…',
      themeMarketplaceTag: 'Kutoma Marketplace ya VS Code'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer wa pa mesa',
      version: value => `Dikanda ${value}`,
      versionUnavailable: 'Version kena.',
      updates: 'Mabongola',
      checkNow: 'Tala pano',
      checking: 'Ku tala...',
      seeWhatsNew: 'Tala malu mapya',
      updateNow: 'Bongola pano',
      releaseNotes: 'Malu a kubudika',
      onLatest: 'Uli pa version ya pendelela.',
      installing: 'Mubongola udi kuikala pano.',
      cantUpdate: 'Iyi build kena kukoka kubongola mwine te munda mwa app.',
      cantReach: 'Twa kukokeka kufika pa server ya mabongola te.',
      tapCheck: 'Finya "Tala pano" mpo ya kutala mabongola.',
      updateReady: count => `Kulungulula kupya kudi tayari (kudi ${count} kushintuluka${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última verificação ${age}`,
      justNowSuffix: '· pano',
      automaticUpdates: 'Mabongola a automatique',
      automaticUpdatesDesc: 'OpenAmer utala mabongola automatique mu nyima ne ukumanyisha tango umwe wakula.',
      branchCommit: (branch, commit) => `Musambo ${branch} · Lubiko ${commit}`,
      never: 'nteku',
      justNow: 'pano',
      minAgo: count => `Maminite ${count} apita`,
      hoursAgo: count => `Maba ${count} apita`,
      daysAgo: count => `Mafuku ${count} apita`
    },
    config: {
      none: 'Kena',
      noneParen: '(kabula kintu)',
      builtinOnly: 'Ya mukati pe',
      notSet: 'Kutekwa ve',
      commaSeparated: 'Bipimo bilekanibwe na makoma',
      loading: 'Kututa OpenAmer konfigilasi...',
      emptyTitle: 'Kabula kintu kya kupanga',
      emptyDesc: 'Iyi sekyoni kayi na bipimo bishintulwa ve.',
      failedLoad: 'Bipimo kabituta ve',
      autosaveFailed: 'Kusunga mwine kufwa',
      imported: 'Konfigilasi ileta',
      invalidJson: 'Konfigilasi JSON yabula bukome',
      keepAwakeTitle: 'Sunga kompyuta ikale meso',
      keepAwakeDesc:
        'Lekela iyi mashini ilale pano katelela, nansha misangulukilo ya bufuku ikende. Kimweka kyakonsha kufipa.'
    },
    credentials: {
      pasteKey: 'Nata lufungulo',
      pasteLabelKey: label => `Colar chave ${label}`,
      optional: 'Kwa kupenda',
      enterValueFirst: 'Yingila kintu kanda.',
      couldNotSave: 'Kakonsha ve kusunga kisonekwa.',
      remove: 'Futa',
      getKey: 'Pata lufungulo',
      saving: 'Kusunga'
    },
    envActions: {
      actionsFor: label => `Ações para ${label}`,
      credentialActions: 'Bilongwa bya mfwanyika',
      manageInKeys: 'Kukwata mu API Keys',
      docs: 'Mikanda',
      hideValue: 'Fisa muulo',
      revealValue: 'Monisha muulo',
      replace: 'Piana',
      set: 'Tula',
      clear: 'Futa'
    },
    keys: {
      loading: 'Kutanga API keys ne credentials...',
      failedLoad: 'Kutanga API keys kukosa.',
      empty: 'Kabula kintu kyatulwa mu kategori iyi bino.'
    },
    mcp: {
      loading: 'Kutanga MCP servers...',
      failedLoad: 'MCP config kukosa kutanga.',
      nameRequiredTitle: 'Dina kifwile.',
      nameRequiredMessage: 'Pela MCP server iyi kifungulo kya config.',
      objectRequired: 'Config ya server kifwile kuba kintu kya JSON.',
      invalidJson: 'MCP JSON ke kifwile.',
      saveFailed: 'Kubika kukosa.',
      removeFailed: 'Kubutula kukosa.',
      gatewayUnavailableTitle: 'Gateway ke kufikika.',
      gatewayUnavailableMessage: 'Bwelela kufika ne gateway kutanga kutanga MCP.',
      reloadedTitle: 'MCP tools kutangwa diaka.',
      reloadedMessage: 'Mikanda ipya ya bifaa ibomba pa mikolo ipya.',
      reloadFailed: 'Kupilula MCP kufwa',
      savedTitle: 'Seva ya MCP isungidwe',
      savedMessage: name => `${name} ukengila mu mingilo kunyuma kwa kutendeka MCP monka.`,
      newServer: 'Seva ipya',
      reload: 'Pilula MCP',
      reloading: 'Kupilula...',
      emptyTitle: 'Kabuli seva ya MCP',
      emptyDesc: 'Wedeja seva ya stdio nya HTTP mwanda wa kumwekesha bifaa bya MCP.',
      disabled: 'kuzimika',
      editServer: 'Shintulula seva',
      name: 'Djina',
      serverJson: 'JSON ya seva',
      remove: 'Kusa',
      saveServer: 'Sunga seva',
      test: 'Mesa kukwatana',
      testing: 'Kumesa...',
      testOk: count => `Kulungakane — ${count} kiombo${count === 1 ? '' : 's'} kilipo`,
      testFailed: 'Kukwatana kufwa',
      enableServer: name => `Ativar ${name}`,
      disableServer: name => `Desativar ${name}`,
      serverEnabled: name => `${name} witabijibwe — ku bipungu bipya.`,
      serverDisabled: name => `${name} ukandilwe — ku bipungu bipya.`,
      toggleFailed: name => `Erro ao alternar ${name}`,
      tabServers: 'Seva',
      tabCatalog: 'Mukanda',
      catalogLoading: 'Kutwala mukanda wa MCP...',
      catalogLoadFailed: 'Katalogu wa MCP walema kupakata',
      catalogEmpty: 'Kakwete na bintu mu katalogu.',
      catalogInstalled: 'Washimikwa',
      catalogEnabled: 'Wabudika',
      catalogNeedsInstall: 'Wakesha kusala',
      catalogInstall: 'Shimika',
      catalogInstalling: 'Kushimika...',
      catalogInstallStarted: name => `A instalar ${name}... aplica-se a novas sessões quando terminar.`,
      catalogInstallFailed: name => `Erro ao instalar ${name}`,
      catalogEnvPrompt: name => `${name} ulomba bimanyino bya kwinjila`,
      catalogEnvRequired: 'Uzule mibalo yakesha pambi ya kushimika.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} witabijibwe`,
      statusConnecting: 'Kusangula...',
      statusNeedsAuth: 'Wakesha kusokolola',
      statusError: 'Bufi',
      statusOff: 'Kufwa',
      allServers: 'Batumishi bonse',
      authenticatedTitle: 'Wasokololwa',
      authenticatedMessage: (server, count) => `${server}: bipangilo ${count}`,
      waitingForBrowser: 'Kutangila browser...',
      authenticate: 'Sokolola',
      unsavedConnect: 'Kakusungidwa — sunga mcp.json kusangula.',
      enableTool: tool => `Ativar ${tool}`,
      disableTool: tool => `Desativar ${tool}`,
      noOutput: 'Kakwete na kufuma.'
    },
    model: {
      loading: 'Kupakata mibalo ya model...',
      appliesDesc: 'Ikakwata pa masomo mapya. Tumika musalaba wa model mu composer kuswapula chat yakusala.',
      provider: 'Mupashi',
      model: 'Modelo',
      applying: 'Kutula...',
      defaultsLabel: 'Bintu bya kutendeka',
      reasoning: 'Kulangula',
      reasoningOff: 'Kuzima',
      defaultsFailed: 'Kuleka kusunga bintu bya kutendeka bya modelo',
      auxiliaryTitle: 'Modelo za kukwasha',
      resetAllToMain: 'Kubweza byose ku modelo mukulu',
      auxiliaryDesc:
        'Mintemo ya kukwasha ilondolola pa modelo mukulu paka kutendeka. Pana modelo wa kapapelo ku mutemo wose pa kupitisha.',
      setToMain: 'Tula ku modelo mukulu',
      change: 'Kubadilisha',
      autoUseMain: 'auto · kushita modelo mukulu',
      providerDefault: '(kutendeka kwa mupashi)',
      fallbackAdd: 'Kwongela kusokoka',
      fallbackEmpty: 'Kafwe modelo za kusokoka — modelo wa kutendeka usombolwa kuke kuleka.',
      notInCatalog: 'kafwe mu lukolo lwa modelo lwa mupashi uyu — mbila zikwasa kusokoka ku mubakishi.',
      tasks: {
        vision: {
          label: 'Kumona',
          hint: 'Kufwatula fikope'
        },
        web_extract: {
          label: 'Kufungula ku web',
          hint: 'Kufingulula kwa lupapilo'
        },
        compression: {
          label: 'Kukandika',
          hint: 'Kukandika mwanda'
        },
        skills_hub: {
          label: 'Kisangilo kya bumanyi',
          hint: 'Kusaka bumanyi'
        },
        approval: {
          label: 'Kuvuma',
          hint: 'Kuvuma otomatiki na bwanya'
        },
        mcp: {
          label: 'MCP',
          hint: 'Kulungula bikwatilo bya MCP'
        },
        title_generation: {
          label: 'Kupanga mutwe',
          hint: 'Mitu ya misangilo'
        },
        curator: {
          label: 'Mulami',
          hint: 'Kutala kwa kwingidija bumanyi'
        }
      },
      moaDesc:
        'Tongama presets oyo bayembo miye balumwaku ba Mixture of Agents. Molongoli ye modèle oyo ilakanya — ilakanya etape nionso ya boucle ya outils, mokonko mbale ya coût ya run ebilling ku fournisseur wake.',
      staleAux: (count, names, provider) =>
        `Mishala ya ${count} ya kuleka ${count === 1 ? '' : 's'} (${names}) iyakala kuleka ku ${provider}, nude model wenu wa munda.`,
      otherProviders: 'fournisseurs oyo bami',
      setDefault: 'Bonga par défaut',
      addPreset: 'Yongola preset',
      addReference: 'Yongola modèle ya référence',
      aggregator: 'Molongoli'
    },
    providers: {
      connectAccount: 'Kukwatisha akawunti',
      haveApiKey: 'Udi ne kishibo kya API mu malo?',
      intro:
        'Ingila ne subidiskisoni — kwabula kishibo kya API kya kukopa. OpenAmer ukukimbila kwingila mu browser kwa bobe, pano mu app.',
      connected: 'Kukwatana',
      collapse: 'Kufunga',
      connectAnother: 'Kukwatisha mupashi mukwabo',
      otherProviders: 'Bapashi bakwabo',
      disconnect: 'Kukwatulula',
      disconnectInTerminal: 'Kutula (kutangisha ndumbululo ya kufumya mu kifulo kya kutangisha)',
      removeConfirm: provider => `Remover ${provider}?`,
      removeExternalGeneric: provider => `${provider} ulombolwa na CLI wandi — mufumye mwinemwine.`,
      removeKeyManaged: provider => `${provider} uteyibwe na lufungulo lwa API. Mufumye mu Mfungulo ya API.`,
      removeTerminalConfirm: (provider, command) =>
        `Desligar ${provider}? Isto executa "${command}" no terminal para limpar a credencial.`,
      removeTerminalRunning: provider => `A executar a desconexão de ${provider} no terminal…`,
      removedTitle: 'Akawunti yafumywa',
      removedMessage: provider => `${provider} wafumibwa.`,
      failedRemove: provider => `Não foi possível remover ${provider}`,
      noProviderKeys: 'Kakupwa mifikwa ya API ya bafyashi.',
      searchKeys: 'Sakula bafyashi...',
      noKeysMatch: 'Kakupwa mufyashi upatana ne sakulo yobe.',
      localEndpoint: {
        title: 'Mpalo ya mu kakundi / ya kupanga',
        description: 'Lungisha OpenAmer ku mpalo yoyote yipatana ne OpenAI (Zyphra, vLLM, llama.cpp, Ollama, na bingi).'
      },
      loading: 'Kupakula bafyashi...'
    },
    sessions: {
      loading: 'Kupakula bisangilo bifyilwe...',
      archivedTitle: 'Bisangilo bifyilwe',
      archivedIntro:
        'Mikanda yafyilwe ifisama ku lubazu lwa kumbelo, kadi ikakwata mawulango obe woswe. Ctrl/⌘-click mukanda mu lubazu lwa kumbelo kuti uufye.',
      emptyArchivedTitle: 'Kakupwa kyafyilwe',
      emptyArchivedDesc: 'Fya mukanda kuti uufisame mpano.',
      unarchive: 'Kufumya mu kufya',
      deletePermanently: 'Kufumya bwine',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kyabwelulwa',
      deleteConfirm: title => `Apagar permanentemente "${title}"? Esta ação não pode ser anulada.`,
      autoArchiveTitle: 'Kufya mikanda yakutama na nkondo',
      autoArchiveDesc:
        'Fya mikanda yokusakana na nkondo. Mikanda yapinilwe kayifya ne, kadi kakupwa kifutwa — mikanda yafyilwe itambuka mpano.',
      autoArchiveDaysLabel: 'Fya panyuma ya',
      autoArchiveDaysUnit: 'matuku a kuleka kubomba',
      autoArchiveFailed: 'Kukosa kusandula auto-archive',
      defaultDirTitle: 'Lupango lwa project lwa ntangilo',
      defaultDirDesc:
        'Misango mipya itangila mu folder iyi kadi usala wumbi. Lekela yabula kusetwa kuti upange na directory yobe ya pa muzi.',
      defaultDirUpdated: 'Lupango lwa project lwa ntangilo lwasandulwa — tangila chat mupya (Ctrl/⌘+N) kuti lupone.',
      defaultsTo: label => `Predefinido para ${label}.`,
      change: 'Sandula',
      choose: 'Sala',
      clear: 'Sangula',
      notSet: 'Kabasete',
      failedLoad: 'Kukosa kuload misango ya archive',
      unarchiveFailed: 'Kukosa kubweza archive',
      deleteFailed: 'Kukosa kufuta',
      updateDirFailed: 'Kukosa kusandula directory ya ntangilo',
      clearDirFailed: 'Kukosa kusangula directory ya ntangilo'
    },
    customEndpoints: {
      title: 'Mafikilo a kipe',
      delete: 'Kufuta kifikilo',
      emptyTitle: 'Kwalibe mafikilo a kipe',
      emptyDesc: 'Ongeza kifikilo kya OpenAI kifwanikwe pano panshi.',
      providerId: 'ID ya mupashi',
      endpointUrl: 'URL ya kifikilo',
      defaultModel: 'Modelo ya ntangilo',
      apiKey: 'Kifungulo kya API',
      useForNewChats: 'Kumwenako ku kusomba kupya',
      discover: 'Tala miseho',
      newEndpoint: 'Lukoshi lwa nsha'
    },
    computerUse: {
      checking: 'Tebula nzanga ya Computer Use…',
      installHint: 'Lamina mukanda wa cua-driver lusa hano ku ntonga mashine obi.',
      screenRecording: 'Kubika moninga',
      driverHealth: 'Bute ya cua-driver',
      ready: 'Computer Use ilungu. Senga agent kuti akabike app awa ashinge.'
    },
    uninstall: {
      dangerZone: 'Nzembo ya danger',
      confirm: 'Kambwisa kukula',
      action: 'Kukula OpenAmer',
      guiTitle: 'Kukula Chat GUI kadi',
      guiDesc: 'Kukula app obi ya desktop. Agent wa OpenAmer, config obi, na majanji yobe yonshinge.',
      guiConsequence: 'Chat GUI ya desktop (app obi na data obi)',
      liteTitle: 'Kukula GUI na agent, bondja data yangu',
      liteDesc: 'Kukula app obi na agent wa OpenAmer, kansi bondja config, majanji, na mishi kuti reinstall nafutule.',
      liteConsequence: 'Chat GUI na agent wa OpenAmer (config, majanji, na mishi yabikilwe)',
      fullTitle: 'Kukula byonso',
      fullDesc: 'Kukula app obi, agent, na data yonshi ya muntu - config, majanji, misala ya kalengu, mishi, malongo.',
      fullConsequence: 'BYONSO - Chat GUI, agent wa OpenAmer, na config yobe yonshi, majanji, mishi, na malongo'
    },
    billingUi: {
      threshold: 'Mukalenga',
      thresholdAria: 'Mukalenga wa kujwanisha ku',
      reloadTo: 'Shindisha ku',
      reloadToAria: 'Mukwata wa kujwanisha ku wa shindisha',
      turnOffQuestion: 'Funga kujwanisha ku?',
      turnOff: 'Funga',
      disable: 'Zimanga',
      openVerification: 'Samba lutangu lwa nkunduluki',
      dismiss: 'Tshimbula',
      waiting: 'Katala link ya nkunduluki…',
      verifyToContinue: 'Nkunduluka ukatambue',
      openPortal: 'Samba mulandukanu',
      currentPlan: "Mubang'ilo w'ubu",
      scheduled: 'Yakalala',
      downgrade: "Kimbwisha mubang'ilo",
      backToBilling: 'Subira ku mbongo',
      plans: "Mibang'ilo",
      noPlans: "Aka mubang'ilo uli ku ntanda, tubadika ku yi.",
      tryAgain: 'Lungula di'
    },
    memoryProvider: {
      loadFailed: error => `Mipango ya mupaanyi wa kumbukumbu yalema kutekwa: ${error}`,
      retry: 'Lungula di',
      loading: "Iload mipang'ilo ya mfumu wa kumbuka...",
      settingsTitle: label => `Mishala ya ${label}`,
      pillSet: label => `${label} itumikama`,
      pillUnset: label => `${label} itumikama nude`,
      fullConfig: "Mipang'ilo yi mpela…"
    }
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'Kuingia hakukamilika',
      signInIncompleteMessage: 'Fumbi la kuingia lifunga kabla ya kukamilika kwa uthibitisho.',
      signInFailed: 'Kuingia kwalishwa',
      signInToRemoteGateway: 'Ingia kwenye gateway ya kure',
      identityProvider: 'mulamba wa ukwai wako',
      title: 'OpenAmer kaayamba.',
      description:
        'Kyelo kya kunyima kaabukile. Esa dimo pa mabanga a kubwezela pano panshi. Kakulapo pano kufuta mikanda yobe ne mipango.',
      remoteTitle: 'Kusaina mu kyelo kya kutalala kulombwa',
      remoteDescription:
        'Kimye kya kusaina mu kyelo kya kutalala kyapwa. Saina dingi mwanda ukwatane dingi. Kakulapo pano kufuta mikanda yobe ne mipango.',
      retry: 'Esa dingi',
      repairInstall: 'Bweza kuyika',
      useLocalGateway: 'Tumikila kyelo kya pano',
      gatewaySettings: 'Mipango ya kyelo',
      back: 'Bwela',
      openLogs: 'Fungula makanda',
      repairHint: 'Kubweza kuyika kusangisha dingi kiyikiisho, kandi kwenda miniti ichepa pa mashini mupya.',
      remoteSignInHint: signInLabel =>
        `Sai da sessão do navegador remoto guardada e abre ${signInLabel}. Usa o gateway local para mudar para o backend incluído.`,
      signOutAndSignIn: 'Saina kufuma ne kusaina kwingila',
      remoteFailureHint: 'Tala URL ya kyelo ne kusaina mu Mipango ya kyelo, nansha shinta ku kyelo kya pano.',
      hideRecentLogs: 'Sweka makanda a pano',
      showRecentLogs: 'Langa makanda a pano',
      signedInTitle: 'Wasaina',
      signedInMessage: 'Kukwatana dingi ku kyelo kya kutalala...',
      signInWithProvider: provider => `Entrar com ${provider}`
    },
    ready: 'OpenAmer Desktop wayikala tayari',
    desktopBootFailedWithMessage: message => `Erro no boot do desktop: ${message}`,
    steps: {
      connectingGateway: 'Kusangula mulyango wa desktop wa live',
      loadingSettings: 'Kutwala masetingi a OpenAmer',
      loadingSessions: 'Kutwala masesioni a kupita',
      startingDesktopConnection: 'Kubanga kusangula kwa desktop',
      startingOpenAmerDesktop: 'Kubanga OpenAmer Desktop...'
    },
    errors: {
      backgroundExited: 'Mudimu wa nyuma wa OpenAmer wafuma.',
      backgroundExitedDuringStartup: 'Mudimu wa nyuma wa OpenAmer wafuma pa kubanga.',
      backendStopped: 'Mudimu wa nyuma waleka',
      desktopBootFailed: 'Kubuta kwa Desktop kwalema',
      gatewayConnectionLost: 'Kukwatana na kyelo kufwile',
      gatewaySignInRequired: 'Kusaina mu kyelo kulombwa',
      ipcBridgeUnavailable: 'Lualo lwa IPC lwa desktop lubula.'
    }
  },
  skills: {
    tabSkills: 'Mikasa',
    tabToolsets: 'Mbusa',
    tabHub: 'Sura Khub',
    all: 'Yonso',
    searchSkills: 'Kwaya mikasa...',
    searchToolsets: 'Kwaya mbusa...',
    refresh: 'Yabuka mikasa',
    refreshing: 'Mikasa oyabuka',
    loading: 'Mikasa itoloadwa...',
    noSkillsTitle: 'Kutana mikasa',
    noSkillsDesc: 'Kwaya nkondo eziyibwe ulungu luvunvu.',
    noToolsetsTitle: 'Kutana mabuset',
    noToolsetsDesc: 'Kwaya nkondo eziyibwe.',
    noDescription: 'Kutana mbalu.',
    configured: 'Yakulungwa',
    needsKeys: 'Efuna mise',
    visionModelHint:
      'Miso isalika mpangiso wa modolo mupendelezi — modolo oyakwata kutonga miso iyosangulwa kuna, si kwa mfunguo wow.',
    visionModelLink: 'Loko modolo wamiso kwa → Modolo',
    skillsLoadFailed: 'Mikasa ilwepo kul load',
    toolsetsRefreshFailed: 'Mabuset yalwepo kuyabuka',
    skillEnabled: 'Mukasa watangwa',
    skillDisabled: 'Mukasa wanyangwa',
    toolsetEnabled: 'Mabuset yatangwa',
    toolsetDisabled: 'Mabuset yanyangwa',
    sortMostUsed: 'Eyambwelishe',
    sortMostUsedDesc: '↓ Eyambwelishe',
    sortLeastUsedAsc: '↑ Eyapota',
    enableAll: 'Tanga yonso',
    disableAll: 'Sanza yonso',
    disableUnused: 'Sanza zisapila',
    bulkNoChange: 'Kutana kwebadilisha.',
    provenance: {
      agent: 'Alearniwa',
      bundled: 'Yabangwa',
      hub: 'Khub'
    },
    changesApplyNewSessions: 'Mibadilisho itotela kwa mipando mipya.',
    skillUpdated: 'Mukasa wabindulukwa',
    edit: 'Badilisha',
    archive: 'Rikala',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Bisumbu bya biombelo ${enabled}/${total} bijukulwe`,
    configureToolset: label => `Tekanya ${label}`,
    toggleToolset: label => `Jula nansha jima kisumbu kya biombelo ${label}`,
    appliesToNewSessions: name => `${name} ukalonga mu bipindi bipya.`,
    failedToUpdate: name => `Kushintulula ${name} kwalembana`,
    sortAlpha: 'A kufika ku Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} bishintululwe pa bitentekelo bipya.`,
    usageCount: count => `kitumikishibwe ${count}×`,
    emptyNoneFound: noun => `Kakwena ${noun} kasangilwe`,
    emptyNothingMatches: query => `Kakwena kintu kifwanine na “${query}”.`,
    emptyNoneAvailable: noun => `Kakwena ${noun} kapetekele mpala.`,
    skillArchivedTitle: 'Bumanyi bwabikwa',
    skillArchivedMessage: 'Bumanyi bwakwikala kubwezwa ne openamer curator restore.',
    hub: {
      searchPlaceholder: 'Saka mu hub ya bumanyi',
      search: 'Saka',
      searching: 'Kusaka...',
      connectingHubs: 'Kukwata ku hub za bumanyi...',
      connectedHubs: 'Hub zikwatiwe:',
      featured: 'Bumanyi bwalumbulwa',
      landingHint: 'Saka mu hub kumona bumanyi bwakwikala kutulwa mu index ya official, GitHub, ne mu bantu.',
      noResults: 'Kafwanyi bumanyi bwakulonda mu hub.',
      resultCount: (count, ms) => `${count} kifumemo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nsambu ya kulindila yapwa: ${sources}`,
      installed: 'Bwatulwa',
      install: 'Tula',
      installing: 'Kutula...',
      uninstall: 'Futa',
      uninstalling: 'Kufuta...',
      updateAll: 'Hindula bwatulwa',
      updating: 'Kuhindula...',
      preview: 'Mona',
      scan: 'Tala',
      scanning: 'Kutala...',
      close: 'Funga',
      files: 'Mafaili',
      noReadme: 'Ulu lukwatulo kalu na kumona kumpala kwa SKILL.md ve.',
      trust: {
        builtin: 'Ya mukati',
        trusted: 'Ya kuketulwa',
        community: 'Kimvuka'
      },
      verdictSafe: 'Salama',
      verdictCaution: 'Kukenga',
      verdictDangerous: 'Kabi',
      policyAllow: 'Kuteka kupitishwa',
      policyAsk: 'Kutala kumpala kwa kuteka',
      policyBlock: 'Kuteka kuzibikwa na mabingu',
      findings: count => `${count} kisangilwe${count === 1 ? '' : 's'}`,
      noFindings: 'Kakwaba na bishimbi bya lufyeko ve.',
      installStarted: name => `Kutenteka ${name}...`,
      uninstallStarted: name => `Kufumyapo ${name}...`,
      updateStarted: 'Kupya bishimbi bitulwa...',
      actionFailed: 'Mulimo wa lukwatulo walepwa',
      actionLog: 'Mukanda wa milimo',
      loadFailed: 'Kikunga kya lukwatulo kyalepwa kusoma',
      previewFailed: 'Kumona kumpala kwa lukwatulo kwalepwa',
      scanFailed: 'Kusakanya lufyeko kwalepwa',
      searchFailed: 'Kusaka mu kikunga kwalepwa'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Kusanga plugin...',
    pluginsCount: n => `${n} bikwatilo`,
    pluginsEmptyTitle: 'Taba plugin wa disanga',
    pluginsEmptyDesc:
      'Kwiza umo mu repository ya Git ya malu — plugin ya agent badi kuya mu nguvu kumpala basambilanga.',
    pluginsNoMatch: 'Taba plugin udi na busho busangi buno',
    pluginsLoadFailed: 'Kabidi kuisha plugin',
    pluginsInstall: 'Teka',
    pluginsInstallOk: name => `Plugin "${name}" yashitwanga`,
    pluginsInstallFailed: 'Kwiza kadi',
    pluginsInstallPlaceholder: 'mwine/repo kana https://github.com/mwine/repo',
    pluginsRescan: 'Kusanga buya',
    pluginsRescanFailed: 'Kusanga buya kadi',
    pluginsStatusDisabled: 'yashitwanga',
    pluginsStatusEnabled: 'yambilanga',
    pluginsSearchFailed: 'Kusanga GitHub kadi',
    pluginsDiscoverAction: query => `Sanga GitHub kwa "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} bifuko bilembedwe openamer-plugin kwa "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Taba ku GitHub kwa "${query}" — kusanga kekele kusanga repository ya bale openamer-plugin topic, na kusanga GitHub wa bena ku taba authentification kadi na rate limited. Kwiza mwine/repo wa kweli malu badidi.`,
    pluginsStatusInactive: 'taba mu nguvu',
    pluginsToggleFailed: 'Kabidi kushinta buimi bwa plugin'
  },
  cron: {
    failedSave: 'Kueka ku save kijakazi cha cron',
    editTitle: 'Lula kijakazi cha cron',
    createTitle: 'Kijakazi kipya cha cron',
    editDesc: 'Lula ratibati, ulagidzi, au lengo la kpelekwa. Mabadiliko yatotumika pakati wa kendesha.',
    createDesc:
      'Panga ulagidzi upate kuendeshwa mukwa wa moja kwa moja. Tumia muundo wa cron au maneno kama "kila dakika 15".',
    nameLabel: 'Zina',
    namePlaceholder: 'Tangazo la asubuhi',
    promptLabel: 'Ulagidzi',
    promptPlaceholder: 'Finya mufululizo wa Slack usomaji na unipeke mu barua 5 bora...',
    frequencyLabel: 'Marudio',
    deliverLabel: 'Pelekwa kwa',
    deliverNeedsHomeChannel: 'Seta kijakazi cha nyumba mukuba',
    modelLabel: 'Modjeli',
    modelDefault: 'Chaguo-msingi (modjeli ya kimwe kote)',
    customScheduleLabel: 'Ratibati ya kawaida',
    customPlaceholder: '0 9 * * * au siku za kazi saa 9 ya asubuhi',
    customHint: 'Muundo wa cron, au maneno kama "kila saa" au "siku za kazi saa 9 ya asubuhi".',
    optional: 'Si lazima',
    promptRequired: 'Ulagidzi unatakiwa.',
    promptScheduleRequired: 'Ulagidzi na ratibati vinatakiwa.',
    scheduleRequired: 'Ratibati inatakiwa.',
    scriptOnlyEditHint: 'Kijakazi cha skripti pekee (hakuna ulagidzi wa AI). Kijakazi namba:',
    saveChanges: 'Save mabadiliko',
    createAction: 'Tengeneza cron',
    tabs: {
      jobs: 'Vikokopo',
      blueprints: 'Mipango'
    },
    blueprints: {
      tab: 'Mipango',
      startFrom: 'Anza ku',
      custom: 'Ya kawaida',
      subtitle: 'Mishughuli iliyoundwa tayari',
      dialogDesc: 'Jaza taarifa na upange ratibati.',
      scheduleIt: 'Panga ratibati',
      scheduling: 'Kupanga ratibati...',
      scheduled: 'Ratibati imepangwa',
      loading: 'Inapakia mipango...',
      failedLoad: 'Kueka kupakia mipango',
      emptyTitle: 'Hakuna mipango iliyo available',
      emptyDesc: 'Hakuna mipango ya mishughuli iliyo available kwenye backend hii.'
    },
    close: 'Funga cron',
    title: 'Mabinga a nkembo',
    search: 'Tshama mabinga a nkembo...',
    loading: 'Kulemba mabinga a nkembo...',
    states: {
      enabled: 'bawatumbuka',
      scheduled: 'balembwa',
      running: 'baloba',
      paused: 'bakatama',
      disabled: 'bafungwa',
      error: 'butangi',
      completed: 'bamuna'
    },
    deliveryLabels: {
      local: 'Mebeni iyi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mukanda wa pa intaneti'
    },
    scheduleLabels: {
      daily: 'Kila siku',
      weekdays: 'Minsi ya nkembo',
      weekly: 'Kila wikende',
      monthly: 'Kila mwezi',
      hourly: 'Kila awa',
      'every-15-minutes': 'Kila minuta 15',
      custom: 'Lukasa mwingi'
    },
    scheduleHints: {
      daily: 'Kila siku ku 9:00 AM',
      weekdays: 'Kwa Munny hadi Kibanga ku 9:00 AM',
      weekly: 'Kila Munny ku 9:00 AM',
      monthly: 'Siku ya mbali ya mwezi ku 9:00 AM',
      hourly: 'Kwa ntandembu ya kila awa',
      'every-15-minutes': 'Kila minuta 15',
      custom: 'Syntax ya cron ama prose ya lusanze'
    },
    days: {
      '0': 'Sunda',
      '1': 'Munda',
      '2': 'Tusuku',
      '3': 'Sanku',
      '4': 'Alaku',
      '5': 'Frida',
      '6': 'Sataku',
      '7': 'Sunda'
    },
    topOfHour: 'Pa ntangi ya awa nsoni',
    newCron: 'Cron mpya',
    emptyDescNew:
      'Yanda prompt kuti alongweji na expression ya cron. OpenAmer uyo alongweji kutoteya tulandawidime ku lengolo oyo uyoyanda.',
    emptyDescSearch: 'Koba query ya koyi balanga.',
    emptyTitleNew: 'Bana mabasi ya ntembo yatayamba',
    emptyTitleSearch: 'Kobana kielekezo',
    last: 'Eshi:',
    next: 'Meye:',
    noRuns: 'Tshibidi mawendo',
    manage: 'Yanda',
    showRuns: 'Eya mawendo',
    hideRuns: 'Bisa mawendo',
    runHistory: 'Matangu ya mawendo',
    actionsTitle: 'Mabaso ya cron job',
    resume: 'Kongya cron',
    pause: 'Banda cron',
    resumeTitle: 'Kongya',
    pauseTitle: 'Banda',
    triggerNow: 'Yanda mwailingi',
    edit: 'Lungusa cron',
    deleteTitle: 'Futa cron job?',
    deleteDescPrefix: 'Uyo uyofuta',
    deleteDescSuffix: 'kwa ntembo. Uyo uyotama kuuka ngoyi.',
    deleting: 'Kufuta...',
    resumed: 'Cron uyakongya',
    paused: 'Cron uyabondi',
    triggered: 'Cron uyotambula',
    deleted: 'Cron uyofuta',
    created: 'Cron uyomona',
    updated: 'Cron uyelungusa',
    failedLoad: 'Kutota kutshaba cron jobs',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dituku ${value}`,
    everyDayAt: time => `Matuku onso pa ${time}`,
    weekdaysAt: time => `Matuku a mingilo pa ${time}`,
    everyDayOfWeekAt: (day, time) => `${day} yonso pa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mweshi onse, dituku ${dayOfMonth} pa ${time}`,
    everyHourAt: minute => `Nsaa yonso pa :${minute}`,
    actionsFor: title => `Mingilo ya ${title}`,
    failedUpdate: 'Kufilwa kushintulula mudimo wa kikondo',
    failedTrigger: 'Kufilwa kutendeka mudimo wa kikondo',
    failedDelete: 'Kufilwa kufuta mudimo wa kikondo',
    runOk: 'Eyo',
    runFailed: 'Kulema'
  },
  artifacts: {
    search: 'Tafuta vitu...',
    refresh: 'Onyesha tena vitu',
    refreshing: 'Kushintulula bintu byapangibwa',
    indexing: 'Kutandaula bintu byapangibwa mu kipwilo kya katataka',
    tabAll: 'Byonso',
    tabImages: 'Bifwaninwa',
    tabFiles: 'Mikanda',
    tabLinks: 'Masanganyi',
    noArtifactsTitle: 'Kakwena bintu bipangilwe bimonwe',
    noArtifactsDesc: 'Bifwaninwa ne mikanda bipangilwe bikamoneka pano pabiapangulwa mu bikondo bya mudimu.',
    failedLoad: 'Bintu bipangilwe kabiletelelwe',
    openFailed: 'Kujula kwalemana',
    itemsImage: 'bifwaninwa',
    itemsLink: 'masanganyi',
    itemsFile: 'mikanda',
    itemsGeneric: 'bintu',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} pa ${total}`,
    goToPage: (itemLabel, page) => `Enda ku page ya ${itemLabel} ${page}`,
    colTitleLink: 'Mutwe wa kipandikilo',
    colTitleFile: 'Dijina',
    colTitleDefault: 'Mutwe / dijina',
    colLocationLink: 'URL',
    colLocationFile: 'Dishinda',
    colLocationDefault: 'Kifulo',
    colSession: 'Kikondo',
    kindImage: 'kipikicha',
    kindFile: 'mukanda',
    kindLink: 'lubungu',
    chat: 'Kubuidiana',
    copyUrl: 'Kukopya URL',
    copyPath: 'Kukopya nzela'
  },
  rightSidebar: {
    emptyTitle: 'Butu',
    emptyBody: 'U kasa obu butu.',
    treeErrorTitle: 'Nsemwa mu kizubu',
    treeErrorBody: 'Kizubu kya faili kumfukamfukia kukasa obu.',
    tryAgain: 'Kumbwisha',
    loadingTree: 'Kizubu kya faili kilungululwa',
    loadingFiles: 'Faili zilungululwa',
    terminalHide: 'Bana terminali',
    terminalsAria: 'Ma terminali',
    terminalNew: 'Terminali mpya',
    terminalCloseOthers: 'Funga misebone',
    terminalCloseAll: 'Funga yi',
    addToChat: 'Yunga na chat',
    aria: 'Lutwe lwa ku dyo',
    panelsAria: 'Bipande bya lutwe lwa ku dyo',
    files: 'Mutende wa mafayilo',
    terminal: 'Kisalu kya matemu',
    noFolderSelected: 'Kakwalo kakasankanyibwe',
    changeCwdTitle: 'Shintulula kakwalo ka kisalu',
    remotePickerTitle: 'Sankula kakwalo ka kule',
    remotePickerDescription: 'Tala makwalo a mu nsadi udi ulanganibwe.',
    remotePickerSelect: 'Sankula kakwalo',
    folderTip: cwd => `${cwd} — kanda apa pa kusankula kakwalo`,
    openFolder: 'Fungula folda',
    refreshTree: 'Pya muti',
    collapseAll: 'Funga folda yonse',
    previewUnavailable: 'Kumona kakusowa',
    couldNotPreview: path => `Kyalepwa ukumona ${path}`,
    noProjectTitle: 'Kwa kubula mulimo',
    noProjectBody: 'Fungula mulimo pa kutala mafaili awo ne kupima nkyuno.',
    noProjectOpen: 'Kwa kubula mulimo ufungulwe',
    noDiffs: 'Kwa kubula mifafano',
    unreadableTitle: 'Kyalepwa ukusomwa',
    unreadableBody: error => `Kyalepwa ukusoma folda iyi (${error}).`
  },
  preview: {
    tab: 'Tala',
    closeOthers: 'Funga misebone',
    closeToRight: 'Funga ku lumani',
    closeAll: 'Funga yi',
    closePane: 'Funga ipaneli ya tala',
    loading: 'Tala ilungululwa',
    unavailable: 'Tala t_available',
    opening: 'Ibululwa...',
    hide: 'Bana',
    openPreview: 'Ibulula tala',
    openInBrowser: 'Ibulula mu browser',
    sourceLineTitle: 'Tindika ku salula · shift-tindika ku k extending · twala ku composer',
    source: 'KIALO',
    renderedPreview: 'TALA',
    diff: 'KIALO',
    unknownSize: 'Bunene butebulukay',
    binaryTitle: 'Faili eyi binary',
    largeTitle: 'Faili enene',
    previewAnyway: 'Tala nregardless',
    truncated: 'Tala 512 KB ya mbale.',
    noInlineTitle: 'Tala ya inline t_Id',
    edit: 'Lungusa',
    editing: 'Ku lungusa',
    unsavedChanges: 'Mabadiliko tasimbi',
    diskChangedTitle: 'Faili ebadiluka ku disku',
    diskChangedBody: 'Faili ebadiluka since waibulula. Uimbule ne mbale wowe, ndi uyule mabadiliko ako o reload?',
    overwrite: 'Sabeza',
    discardReload: 'Sala upakisha',
    console: {
      deselect: 'Sala kulonda nzembo',
      select: 'Puta nzembo',
      copyFailed: 'Shellabola kopola maboko ya console',
      copyEntry: 'Kopola nzembo eyi',
      sendEntry: 'Tuma nzembo eyi kwa chat',
      resize: 'Badilisha ukubwa wa console ya preview',
      title: 'Console ya preview',
      sendToChat: 'Tuma kwa chat',
      copySelected: 'Kopola zilizoputa kwa clipboard',
      copyAll: 'Kopola zote kwa clipboard',
      copy: 'Kopola',
      clear: 'Pukuta',
      empty: 'Hakuna maboko ya console fo.',
      promptHeader: 'Console ya preview:',
      sentTitle: 'Imetumwa kwa chat',
      messages: count => `${count} teksti ya console`,
      selected: count => `${count} ekatala`,
      sentMessage: count => `${count} teksti ya log ${count === 1 ? 'y' : 'ies'} ekasunga ekusangula`
    },
    web: {
      appFailedToBoot: 'Preview app kashindwa kutanguka',
      serverNotFound: 'Server ekafwana',
      failedToLoad: 'Kumona kwakana kutanga',
      tryAgain: 'Luka again',
      restarting: 'OpenAmer iko restart...',
      askRestart: 'Somba OpenAmer arestarte server',
      restartingTitle: 'Preview server iko restart',
      restartingMessage: 'OpenAmer ikoenda mumusama. Tawala console ya preview kwa maendeleo.',
      restartFailed: 'Restart ya server kwakibambuka',
      hideConsole: 'Hide console ya preview',
      showConsole: 'Show console ya preview',
      hideDevTools: 'Hide DevTools ya preview',
      openDevTools: 'Open DevTools ya preview',
      unknownError: 'Error ezozweka',
      restartedTitle: 'Preview server imerestartwa',
      reloadingNow: 'Preview ika loadwa sasa.',
      restartFailedTitle: 'Restart ya preview kwakibambuka',
      restartFailedMessage: 'OpenAmer yashindwa kurestarte server.',
      stillWorking:
        'OpenAmer ikoenda mumusama, lakini matokeo ya restart yatayafika. Command ya server inaweza kuwa ikifanya kazi foreground.',
      workspaceReloading: 'Workspace umebadilika, preview ika loadwa',
      moduleMimeDescription:
        'Module scripts zinatumikwa na MIME type ngenge. Kawa kuma server ya static files inatumia app ya Vite/React badala ya dev server ya project.',
      unreachableDescription: 'Ukurasa wa preview haukuweza kufikika.',
      lookingRestart: taskId => `OpenAmer ekatala ekusangula server ekasunga (${taskId})`,
      startRestartFailed: message => `Ekakuta ekasunga server ekasunga: ${message}`,
      finishedRestarting: message => `OpenAmer ekasunga ekasunga server ekusangula ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server ekasunga ekakuta: ${message}`,
      fileChanged: url => `Fayili ekakuta, ekasunga ekusangula: ${url}`,
      filesChanged: (count, url) => `${count} bipinduka bya fayilo, kupakula diaka kumona kwanza: ${url}`,
      watchFailed: message => `Kudishila kulela ku-watch file ya preview: ${message}`,
      loadFailedConsole: (code, message) => `Kulela ku-load${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fungula ${url}`,
      fallbackTitle: 'Kumona kwanza'
    },
    linkHint: '⌘/Ctrl-tindika ku ipaneli ya tala',
    closeTab: label => `Funga ${label}`,
    binaryBody: label => `Kufungula ${label} kati ekasunga teksti teyo.`,
    largeBody: (label, size) => `${label} kuti ${size}. OpenAmer ekasunga 512 KB teyo.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} kuti ekasunga ekatala ekusangula.`,
    saveFailed: message => `Ekakuta ekasunga: ${message}`
  },
  assistant: {
    thread: {
      branchNewChat: 'Nouvelle discussion avec branche',
      dismissError: 'Ignorer l’erreur',
      readAloudFailed: 'Lecture à voix haute échouée',
      preparingAudio: 'Préparation de l’audio…',
      stopReading: 'Arrêter la lecture',
      readAloud: 'Lire à voix haute',
      editMessage: 'Modifier le message',
      expandMessage: 'Développer le message',
      scrollToBottom: 'Défiler jusqu’en bas',
      stop: 'Arrêter',
      restorePrevious: 'Restaurer le point de contrôle précédent',
      restoreCheckpoint: 'Restaurer le point de contrôle',
      restoreFromHere: 'Restaurer le point de contrôle — relancer depuis cette invite',
      restoreTitle: 'Restaurer jusqu’à ce point de contrôle ?',
      restoreBody:
        'Tout ce qui suit cette invite est supprimé de la conversation, et l’invite est relancée à partir d’ici.',
      restoreConfirm: 'Restaurer et relancer',
      restoreNext: 'Restaurer le point de contrôle suivant',
      goForward: 'Aller plus loin',
      sendEdited: 'Envoyer le message modifié',
      attachingFile: 'Attachement…',
      loadingSession: 'Kukwata sesioni',
      showEarlier: 'Monisha messages wa kulela',
      loadingResponse: 'OpenAmer udi ku-load response',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Kutala',
      today: time => `Lelu, ${time}`,
      yesterday: time => `Kala, ${time}`,
      copy: 'Bikisa',
      refresh: 'Sasula',
      moreActions: 'Actions binanji'
    },
    approval: {
      gatewayDisconnected: 'La passerelle OpenAmer n’est pas connectée',
      sendFailed: 'Impossible d’envoyer la réponse d’approbation',
      run: 'Exécuter',
      command: 'Commande',
      moreOptions: 'Plus d’options d’approbation',
      allowSession: 'Autoriser cette session',
      alwaysAllowMenu: 'Toujours autoriser…',
      jumpToApproval: 'Approbation nécessaire',
      reject: 'Refuser',
      alwaysTitle: 'Toujours autoriser cette commande ?',
      alwaysAllow: 'Toujours autoriser',
      alwaysDescription: pattern =>
        `Anu kudi ku-add pattern "${pattern}" kudi allowlist wawe wa permanent (~/.openamer/config.yaml). OpenAmer kadi kulela ku-tala commands bu anu - kudi sessionu anu anyi kudi binanji`
    },
    clarify: {
      notReady: 'La demande de clarification n’est pas encore prête',
      gatewayDisconnected: 'La passerelle OpenAmer n’est pas connectée',
      sendFailed: 'Impossible d’envoyer la réponse de clarification',
      loadingQuestion: 'Chargement de la question…',
      other: 'Autre (saisissez votre réponse)',
      placeholder: 'Saisissez votre réponse…',
      skip: 'Passer',
      skipped: 'Ignoré',
      continueLabel: 'Continuer',
      lateAnswer: (question, choice) => `Re: "${question}" — mupandu wanyi: ${choice}`,
      lateAnswerTip: 'Sunga mupandu anu bu follow-up message',
      lateAnswerHint: 'Promptu anu kadi mutapeka. Tala option bu u-draft bu follow-up message.'
    },
    tool: {
      titles: {
        browser_fill: {
          pendingAction: 'Kufunganya',
          done: 'Wajula munda wa fomu',
          pending: 'Kujula munda wa fomu'
        },
        browser_navigate: {
          done: 'Lubale lwo bufungulwa',
          pending: 'Kufunganya lubale',
          pendingAction: 'Kufunganya'
        },
        browser_snapshot: {
          done: 'Lubale lwo kukedwa',
          pending: 'Kukedwa lubale',
          pendingAction: 'Kukedwa'
        },
        browser_take_screenshot: {
          done: 'Ifoto ekedwe',
          pending: 'Kukedwa ifoto',
          pendingAction: 'Kukedwa'
        },
        browser_type: {
          done: 'Kwandika lubale',
          pending: 'Kwandika lubale',
          pendingAction: 'Kwandika'
        },
        clarify: {
          done: 'Asalile kibale',
          pending: 'Kubwela kibale',
          pendingAction: 'Kubwela'
        },
        cronjob: {
          done: 'Mucaka wa cron',
          pending: 'Kutandika mucaka wa cron',
          pendingAction: 'Kutandika'
        },
        edit_file: {
          done: 'Limbululile mukoba',
          pending: 'Kulongola mukoba',
          pendingAction: 'Kulongola'
        },
        execute_code: {
          done: 'Mikwama code',
          pending: 'Kwandika script',
          pendingAction: 'Kwandika script'
        },
        image_generate: {
          done: 'Fakile ifoto',
          pending: 'Kupanga ifoto',
          pendingAction: 'Kupanga'
        },
        list_files: {
          done: 'Leretse miboko',
          pending: 'Kuletse miboko',
          pendingAction: 'Kuletse'
        },
        patch: {
          done: 'Limbululile mukoba',
          pending: 'Kulongola mukoba',
          pendingAction: 'Kulongola'
        },
        read_file: {
          done: 'Ayeye mukoba',
          pending: 'Kuyaba mukoba',
          pendingAction: 'Kuyaba'
        },
        search_files: {
          done: 'Soke miboko',
          pending: 'Kuskura miboko',
          pendingAction: 'Kuskura'
        },
        browser_click: {
          done: 'Kipengele kya lukalaba kyatambulwa',
          pending: 'Kukanda kintu cha paji',
          pendingAction: 'Kukanda'
        },
        session_search_recall: {
          done: 'Wasaka makumbukidwe a sesoni',
          pending: 'Kusaka makumbukidwe a sesoni',
          pendingAction: 'Kusaka'
        },
        terminal: {
          done: 'Wabomba komande',
          pending: 'Kubomba komande',
          pendingAction: 'Kubomba'
        },
        todo: {
          done: 'Wasandula milimo',
          pending: 'Kusandula milimo',
          pendingAction: 'Kupitulula'
        },
        vision_analyze: {
          done: 'Foto ipimwe',
          pending: 'Kupima foto',
          pendingAction: 'Kupima'
        },
        web_extract: {
          done: 'Kusoma mukanda wa web',
          pending: 'Kusoma mukanda wa web',
          pendingAction: 'Kusoma'
        },
        web_search: {
          done: 'Kusakile pa web',
          pending: 'Kusaka pa web',
          pendingAction: 'Kusaka'
        },
        write_file: {
          done: 'Fayilo ipitululwe',
          pending: 'Kupitulula fayilo',
          pendingAction: 'Kusandula'
        }
      },
      code: 'Kode',
      copyCode: 'Kopela kode',
      renderingImage: 'Kupanga kifwanyikilo',
      copyOutput: 'Kopa mfulumilo',
      copyCommand: 'Kopa mubundo',
      copyContent: 'Kopa bintu',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa bifumito',
      copyQuery: 'Kopa lukonko',
      copyFile: 'Kopa fayile',
      copyPath: 'Kopa njila',
      outputAlt: 'Cifumo ca cikomo',
      rawResponse: 'Kwitaba kwapampela',
      copyActivity: 'Kopa milimo',
      recoveredOne: 'Kwapona panyuma ya mulongo umo wapona',
      recoveredMany: count => `Kwapona panyuma ya ${count} milongo yapona`,
      failedOne: 'Mulongo umo wapona',
      failedMany: count => `${count} milongo yapona`,
      statusRunning: 'Kukimbila',
      statusError: 'Bubifi',
      statusRecovered: 'Kupona',
      statusDone: 'Kumala',
      actions: {
        read: 'Kusomwa',
        reading: 'Kusoma',
        opened: 'Kufungulwa',
        opening: 'Kufungula',
        failedToOpen: 'Kufungula kwabula',
        searched: 'Kusakwa',
        searching: 'Kusaka',
        ran: 'Kukimbile',
        running: 'Kutangila',
        ranCode: 'Kodi yatanga',
        runningCode: 'Kwandika script'
      },
      prefixes: {
        browser: 'Mukalangidi wa Webu',
        web: 'Webu'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kutangila ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kutangila ${action.toLowerCase()}`
      }
    }
  },
  commandCenter: {
    sectionEntries: {
      sessions: {
        detail: 'Tshisha, pina, na yunga mikuyi',
        title: 'Paneli ya vipindi'
      },
      system: {
        title: 'Lubongoshi lwa sistema',
        detail: 'Bute ya mlangukidi, malalendo, kuanzisha upya/kusasisha'
      },
      usage: {
        title: 'Lubongoshi lwa kwendesha',
        detail: 'Shughuli ya token, mtengo, na kipa'
      }
    },
    providerNavigate: 'Zura',
    providerSessions: 'Mikuyi',
    refresh: 'Onzesa',
    refreshing: 'Kionzeshwa...',
    noResults: 'Hakuna matokeo ayoyana.',
    pinSession: 'Pina mikuyi',
    unpinSession: 'Ondoa pina ya mikuyi',
    exportSession: 'Hamisha mikuyi',
    deleteSession: 'Futa mikuyi',
    noSessions: 'Hakuna mikuyi bado.',
    gatewayRunning: 'Mlangukidi wa ujumbe ukisokola',
    gatewayStopped: 'Mlangukidi wa ujumbe umesimama',
    restartGateway: 'Anzisha mlangukidi upya',
    gatewayRestartFailed: 'Kuanzisha upya kwa mlangukidi kumeshindwa.',
    updateOpenAmer: 'Sasisha OpenAmer',
    actionRunning: 'ikisokola',
    actionDone: 'imekamilika',
    actionFailed: 'imeshindwa',
    actionStartedWaiting: 'Kitendo kimeanza, kitarambira kwa bute...',
    loadingStatus: 'Bute ikipakia...',
    recentLogs: 'Malalendo ya hivi karibuni',
    noLogs: 'Hakuna malalendo yaliyopakiwa bado.',
    statSessions: 'Mikuyi',
    statApiCalls: 'Mwaito ya API',
    statTokens: 'Token za kuingia/kutoka',
    statCost: 'Mtengo unaokadiriwa',
    loadingUsage: 'Kwendesha kikipakia...',
    retry: 'Jaribu tena',
    dailyTokens: 'Token za kila siku',
    input: 'kwingira',
    output: 'kutoka',
    noDailyActivity: 'Hakuna shughuli ya kila siku.',
    topModels: 'Model bora',
    noModelUsage: 'Hakuna model iliyotumika bado.',
    topSkills: 'Kipa bora',
    generatePet: {
      slowProviderHint: 'Ikiwezeka kuchukua dakika nyingi',
      remix: 'Yungura',
      remixConfirmTitle: 'Yungura mwashili uno?',
      remixConfirmBody:
        'Hii hutengeneza seti mpya ya m drafts kwa kutumia hii kama mwanzo. Inaweza kuchukua dakika nyingi.',
      genericError: 'Uzalishaji umeshindwa — jaribu tena au chagua mapendekezo.',
      referenceImageTooLarge: 'Picha ya marejeleo ni kubwa mno. Tumia moja iliyo chini ya 16 MB.',
      referenceImageInvalid: 'Haikuweza kusoma picha hiyo ya marejeleo. Jaribu PNG, JPG, WebP au GIF.',
      adopt: 'Chukua',
      startOver: 'Anza upya',
      title: 'Panga nyama',
      placeholder: 'Londolola nyama kupanga...',
      promptHint: 'Lemba ndondololo, kanda Enter kupanga moneka ina.',
      readyHint: 'Kanda Enter kupanga moneka ina kufuma mu ndondololo yenu.',
      generate: 'Panga',
      generating: 'Kupanga...',
      retry: 'Kulinga kabidi',
      hatch: 'Tula',
      spawning: 'Kubuta...',
      hatching: 'Kutula nyama yenu...',
      hatchingSub: 'Kupela bumi...',
      hatched: 'Yatula!',
      hatchRow: (_state, done, total) => `Kusoneka kadimba ${done} ka ${total}…`,
      hatchComposing: 'Kulonga pamwe...',
      hatchSaving: 'Pafupi...',
      namePlaceholder: 'Tanga jina dya nyama yenu',
      staleBackend: 'Pya OpenAmer kupanga nyama.',
      backgroundHint: 'Udi mwa kufunga iyi — OpenAmer ukakumanyisha panyuma yakupwa.'
    },
    installTheme: {
      title: 'Weka mandhari…',
      pageTitle: 'Weka mandhari',
      placeholder: 'Tafuta katika Soko la VS Code...',
      loading: 'Inatafuta Soko...',
      error: 'Haikuweza kufika kwenye Soko.',
      empty: 'Hakuna mandhari zinazolingana.',
      install: 'Weka',
      installing: 'Inaweka...',
      installed: 'Imeweka',
      installs: count => `Kutenteka ${count}`
    },
    settingsFields: 'Mashamba ya mipangilio',
    mcpServers: 'Maseva ya MCP',
    archivedChats: 'Mazungumzo yaliyofichwa',
    sections: {
      maintenance: 'Matunzo',
      sessions: 'Vipindi',
      system: 'Mfumo',
      usage: 'Matumizi'
    },
    sectionDescriptions: {
      maintenance: 'Uchambuzi, nakala rudufu, mtunzaji na data ya kumbukumbu',
      sessions: 'Tafuta na simamia vipindi',
      system: 'Hali, kumbukumbu za matukio na hatua za mfumo',
      usage: 'Shughuli ya tokeni, gharama na ujuzi kwa wakati'
    },
    nav: {
      newChat: {
        title: 'Kipindi kipya',
        detail: 'Anza kipindi kipya'
      },
      settings: {
        title: 'Mipangilio',
        detail: 'Panga OpenAmer desktop'
      },
      skills: {
        title: 'Uwezo',
        detail: 'Ujuzi, zana na maseva ya MCP'
      },
      messaging: {
        title: 'Ujumbe',
        detail: 'Weka Telegram, Slack, Discord na mengine'
      },
      artifacts: {
        title: 'Viumishi',
        detail: 'Pitia matokeo yaliyotengenezwa'
      }
    },
    close: 'Funga senta ya milombelo.',
    paletteTitle: 'Paleti ya milombelo.',
    back: 'Bwelela',
    searchPlaceholder: 'Sakanya masomo, moneka, ne misala.',
    goTo: 'Yenda ku',
    goToSession: 'Yenda ku somo.',
    branches: 'Mikolo',
    commands: 'Miyambo',
    startInBranch: branch => `Kiyukilo kipya mu ${branch}`,
    commandCenter: 'Kati ya Miyambo',
    appearance: 'Kumoneka',
    settings: 'Mipango',
    changeTheme: 'Kushintsha mutindo',
    changeColorMode: 'Kushintsha mfungo wa malangi...',
    pets: {
      title: 'Banyama',
      placeholder: 'Kusaka banyama...',
      loading: 'Kutanda galeri ya petdex...',
      error: 'Kyalepwa kufika ku galeri ya petdex.',
      staleBackend: 'Tandika kabidi OpenAmer kutumia banyama — mukanda wa nyima wabula kino kintu.',
      empty: 'Banyama balingana bapwapo.',
      turnOff: 'Kuzimya',
      turnOn: 'Kuwasha',
      installed: 'Bitulwa',
      generatedTag: 'Bipangwa',
      adoptFailed: 'Kyalepwa kwitula kanyama kaba.',
      toggleFailed: 'Kyalepwa kushintsha kanyama.',
      noneAvailable: 'Banyama bapwapo — sola umo pansi kuti utule.'
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Bipindi bikola ${count}`,
    days: count => `Matuku ${count}`,
    actualCost: cost => `wa bine ${cost}`,
    noUsage: period => `Kakwena kwingidija mu mafuku ${period} apita.`,
    noSkillActivity: 'Kabula mudimu wa luso na bubidi.',
    actions: count => `bipangi ${count}`,
    logFile: 'Fayile ya log',
    logLevel: 'Kididi',
    logSearchPlaceholder: 'Kupeta mitselo ya log...',
    maintenance: {
      runOps: 'Bipimo',
      doctor: 'Tanga monganga',
      doctorDesc: 'Pima bupolishi bwa kushimika, mapango, ne bapeleki',
      securityAudit: 'Kupima lusekele',
      securityAuditDesc: 'Pima mapango ne mayele mwa mapango ya bwalu',
      backup: 'Panga kusunga',
      backupDesc: 'Kanda mapango, mikumbu, mayele, ne bisangilo',
      debugShare: 'Kupana debug',
      debugShareDesc: 'Tuma ripoti + log ya kufisama, pata ba link ya kupana (kufuta yomene mu 6h)',
      debugShareRunning: 'Kutuma ripoti ya debug...',
      debugShareLinks: 'Ba link ya kupana',
      debugShareFailed: 'Kupana debug kukosa',
      copyLink: 'Kukopa link',
      linkCopied: 'Link ikopelwe',
      curator: 'Mukungu wa mayele',
      curatorDesc: 'Kutala kwa nyima kusunga mayele ya kale ya bapangi',
      curatorPaused: 'Kusimikwa',
      curatorActive: 'Kusala',
      curatorDisabled: 'Kukandwa',
      curatorLastRun: when => `Kwingila kwa nsuka ${when}`,
      curatorNeverRan: 'Kanda kusokola',
      pause: 'Leka',
      resume: 'Tangila',
      runNow: 'Sokola unu',
      memoryData: 'Data ya kukumbuka',
      memoryDataDesc: 'Mafaili ya kukumbuka ya ndani akingizwa mu kila session',
      memoryProvider: name => `Mupaani wingila: ${name}`,
      builtinMemory: 'ya ndani',
      memoryFile: 'Kukumbuka kwa agent (MEMORY.md)',
      userFile: 'Profil ya muntu (USER.md)',
      bytes: size => size,
      empty: 'Tupu',
      resetMemory: 'Bwesha kukumbuka',
      resetUser: 'Bwesha profil',
      resetAll: 'Bwesha byonse bibidi',
      resetConfirm: target => `Fumya ${target}? Kino tekibwanya kujokololwa.`,
      resetDone: files => `${files} wafumibwa.`,
      resetFailed: 'Kubwesha kukumbuka kwalemena',
      actionStarted: name => `${name} watendeka — kulonda mukanda wa bipangi...`,
      actionFailed: name => `${name} wakankalwa kutendeka`,
      running: 'Kusokola...',
      viewLog: 'Log ya mishimo'
    }
  },
  messaging: {
    loading: 'Kupeta lutando lwa posi...',
    loadFailed: 'Lutando lwa posi lwashobana kupeta',
    states: {
      connected: 'Konekti',
      connecting: 'Kukonekta',
      disabled: 'Kibafye',
      fatal: 'Kibazo',
      gateway_stopped: 'Gateway ya posi imeme',
      not_configured: 'Pento ya setup',
      pending_restart: 'Kulambula kwa ntanga',
      retrying: 'Kuyanda kwesuka',
      startup_failed: 'Kutangula kwashobana'
    },
    unknown: 'Kiyebwe',
    hintPendingRestart: 'Tangula gateway kuzo status bar kuti ushobane mabadiliko.',
    hintGatewayStopped: 'Yibule gateway kuzo status bar kuti ukonekwe.',
    credentialsSet: 'Ndondo zyonganga zyASETI',
    needsSetup: 'Pento ya setup',
    gatewayStopped: 'Gateway ya posi imeme',
    getCredentials: 'Yanda ndondo zyonganga zyao',
    openSetupGuide: 'Yibule guide ya setup',
    required: 'Inkondo',
    recommended: 'Yalakanywa',
    noTokenNeeded: 'Lutando lo lulaka tokeeni hano. Tala guide ya setup oyo ilet ilbove, hanyima wabafye.',
    enabled: 'Kisansha',
    disabled: 'Kibafye',
    unsavedChanges: 'Mabadiliko basakangwa',
    saving: 'Kubika...',
    saveChanges: 'Bika mabadiliko',
    saved: 'Yabikwa',
    replaceValue: 'Semphisha bunene',
    openDocs: 'Yibule mikandishi',
    restartToApply: 'Mabadiliko ayabafye ntanga wa gateway utangulwe.',
    restartToReconnect: 'Ndondo zyonganga zintsha zyabafye ntanga wa gateway utangulwe.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokeeni ya bot',
        help: 'Yibule bot na @BotFather, hanyima yanda tokeeni oyo yakupa.',
        placeholder: 'Yanda tokeeni ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'May ID ya Telegram yabafye',
        help: 'Yalakanywa. ID ya namba zitambwele na @userinfobot. Nono kunaweza kutuma mesundu kwa bot yako.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Inkondo konyi intambwi Telegram isimbwa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokeeni ya bot',
        help: 'Panga aplikasion mu Discord Developer Portal, ongeda bot, ko upaste token yandi.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID za bantu ba Discord bayemelwe',
        help: 'Kusembulwa. ID za bantu ba Discord bayatandabanye na comma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mukolo wa kuvutula',
        help: 'kutanga, byonso, nansha kuzimya.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Kuleka bantu boso ba Discord',
        help: 'Bupangi fye. Nga bwine, muntu yense akonsha kutuma DM kuli bot kwabula mukanda wa kuleka.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya kanali ya nganda',
        help: 'Kanali apa bot utuma mikanda ya kutanga (bifuma mu cron, bikumbuso).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Izina dya kanali ya nganda',
        help: 'Izina dya kumweka pa kanali ya nganda mu logs ne status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Kuleka bantu boso ba iMessage',
        help: 'Nga bwine, pita mukanda wa kuleka wa BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Kuleka bantu boso ba Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanali ya nganda'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Kuleka bantu boso ba QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanali ya nganda ya QQ',
        help: 'Kanali nansha kipwilo kya ntangiko kwa kutuma cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Izina dya kanali ya nganda ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Bombola token ya bot kufuma mu OAuth & Permissions panyuma ya kuyika app yobe ya Slack.',
        placeholder: 'Komeka token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Shandisha token ya app-level yofunika pa Socket Mode.',
        placeholder: 'Komeka token ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID za bantumia ba Slack balekelelwa',
        help: 'Kutungululwa. ID za bantumia ba Slack pambulwa na koma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya seva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID za bantumia balekelelwa',
        help: 'Kutungululwa. ID za bantumia ba Mattermost pambulwa na koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya seva ya nganda',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya kufikila'
      },
      MATRIX_USER_ID: {
        label: 'ID ya muntu ya bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID za bantumia ba Matrix balekelelwa',
        help: 'Kutungululwa. ID za bantumia pambulwa na koma mu format ya @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya mulangu wa Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya mulangu wa signal-cli REST uwo usala.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero ya telefone',
        help: 'Numero yolembelwa na mulangu wa signal-cli yenu.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Bantumia ba Signal balekelelwa',
        help: 'Kutungululwa. Ma ID a Signal pambulwa na koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Fungula mulangu wa WhatsApp',
        help: 'Yikidwa pa mutanda ne toggle wa panshi. Leka yeka kusoki ufwa kuyibwa.'
      },
      WHATSAPP_MODE: {
        label: 'Mode wa kabala'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Bantu ba WhatsApp bafwile',
        help: 'Kusakidwa. Manambala a telefone nansha ma ID a WhatsApp patulwa ne koma.'
      }
    },
    search: 'Sakasaka mu kutumana...',
    advanced: count => `Bya pa ntanshi (${count})`,
    clearField: key => `Shimya ${key}`,
    enableAria: name => `Itabija ${name}`,
    disableAria: name => `Lekesha ${name}`,
    platformEnabled: name => `${name} watambishibwa`,
    platformDisabled: name => `${name} walekeshibwa`,
    setupSaved: name => `Ndongolwelu wa ${name} walaminwa`,
    keyCleared: key => `${key} wafutulwa`,
    setupUpdated: name => `Ndongolwelu wa ${name} washintululwa.`,
    failedUpdate: name => `Kushintulula ${name} kwakankana`,
    failedSave: name => `Kulama ${name} kwakankana`,
    failedClear: key => `Kufutula ${key} kwakankana`,
    platformIntro: {}
  },
  profiles: {
    renamed: 'Profili ilizongoma',
    deleted: 'Profili ibutomwa',
    setupCopied: 'Lukasa lwa kwandanda lukopelwe',
    soulSaved: 'SOUL.md bamatundwa',
    failedLoad: 'Kulemba maprofiri kulaluka',
    failedDelete: 'Kubutomwa profilini kulaluka',
    failedCopy: 'Kukopela lukasa lwa kwandanda kulaluka',
    failedLoadSoul: 'Kulemba SOUL.md kulaluka',
    failedSaveSoul: 'Kutundisha SOUL.md kulaluka',
    failedCreate: 'Kupanga profilini kulaluka',
    failedRename: 'Kuzongoma profilini kulaluka',
    close: 'Kukinga maprofile',
    nameHint: 'Bilembo bitamba, manambala, mikoloto, ne mikoloto ya panshi. Bilombwa kutamba na bilembo to manambala.',
    title: 'Maprofile',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Kusaka maprofile...',
    loading: 'Kutwala maprofile...',
    newProfile: 'Profil mupya',
    allProfiles: 'Profail yonse',
    showAllProfiles: 'Langisha profail yonse',
    switchToProfile: name => `Alula ku ${name}`,
    manageProfiles: 'Longolola profail...',
    actionsFor: name => `Bipangwa bya ${name}`,
    color: 'Mubala...',
    colorFor: name => `Musombelo wa ${name}`,
    setColor: color => `Teka musombelo ${color}`,
    autoColor: 'Ya bwite',
    noProfiles: 'Tepa profail nangu umo.',
    selectPrompt: 'Sala profail mo pa kumona mwanda yayo.',
    refresh: 'Pyaula profail',
    refreshing: 'Kupyaula profail',
    default: 'ya kasusilo',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ngikadilo',
    defaultBadge: 'Ya kasusilo',
    rename: 'Tumbula',
    renameMenu: 'Tumbula...',
    editSoul: 'Lengula SOUL.md...',
    copySetup: 'Kopa malangilo',
    copying: 'Kukopa...',
    modelLabel: 'Kifwanikisho',
    skillsLabel: 'Bumanyi',
    notSet: 'Tebika',
    soulDesc: 'Malangululo ya sisitemu ne malangululo ya muntu yashimikwa mu profail iyi.',
    soulOptional: 'kwa kusaka',
    soulPlaceholder: mode => `Mafunde a ngikadilo / bumuntu bwa uno muntu.
Sha kutupu pa kulama mafunde a kubangila a ${mode}.`,
    soulPlaceholderCloned: 'kukopiwa',
    soulPlaceholderEmpty: 'kupwa',
    unsavedChanges: 'Kubadilika kabidi kusungwa',
    loadingSoul: 'Kutapula SOUL.md...',
    emptySoul: 'SOUL.md kupwa — tanga kusonka muntu...',
    saving: 'Kusunga...',
    saveSoul: 'Sunga SOUL.md',
    deleteTitle: 'Kufuta purofil?',
    deleteDescPrefix: 'Kino kikafuta',
    deleteDescMid: 'ne kufuta',
    deleteDescSuffix: 'dilesitori yayo. Kino kakidi kubwezwa.',
    deleting: 'Kufuta...',
    createDesc: 'Purofil ni mazingira ya OpenAmer yakujitenga: makonfigwasyon, mafundisho, ne SOUL.md yake.',
    nameLabel: 'Jina',
    cloneFrom: 'Kukopi kufuma',
    cloneFromNone: 'Kakidi (kupwa)',
    cloneFromDesc: 'Kukopi makonfigwasyon, mafundisho, ne SOUL.md kufuma mu purofil ya kusala.',
    cloneFromDefault: 'Kukopi kufuma mu ya kusokola',
    cloneFromDefaultDesc: 'Kopi makonfigwasyon, mafundisho, ne SOUL.md kufuma mu purofil yobe ya kusokola.',
    invalidName: hint => `Dina kadifwaninwe. ${hint}`,
    nameRequired: 'Dina dilombwa.',
    creating: 'Kupanga...',
    createAction: 'Panga mukanda wa muntu',
    renameTitle: 'Shintulula dina dya mukanda wa muntu',
    renameDescPrefix: 'Kushintulula dina kulombolola tshibutshilu tsha mukanda wa muntu ne mikanda ya malajidi idi mu ',
    renameDescSuffix: '.',
    newNameLabel: 'Dina dipya',
    renaming: 'Kushintulula dina...',
    created: 'Mukanda wa muntu wapangibwa'
  },
  updates: {
    applyStatus: {
      restarting: 'Mukata utanguluka kulisha miseho…',
      notAvailable: 'Miseho haipatikani kwa mukata huu.',
      failed: 'Kushindwa kwa miseho ya mukata.',
      noReturn: 'Mukata haturudi online. Miseho inge yatendwa —ongorela hositi ya mukata.',
      preparing: 'Tukabongolola mukolo wa pulogilamu…',
      pulling: 'Backend udi kuleka…'
    },
    appErrors: {
      updateLocked:
        'Miseho imesitishwa: dirisha lingine la OpenAmer au terminali inayoendesha openamer inashikilia kifungu hiki. Funga na ujaribu tena.',
      updateFailed: 'Miseho haikukamilika. Hakuna kinachopotea — unaweza kujaribu tena sasa.'
    },
    stages: {
      idle: 'Kudi kulongesha…',
      prepare: 'Kudi kulongesha…',
      fetch: 'Kudi kudilisha…',
      pull: 'Kudi pashi…',
      pydeps: 'Kudi kumalisha…',
      update: 'Kudi kulongesha OpenAmer…',
      rebuild: 'Kudi kulongesha desktop app…',
      restart: 'Kudi kulongesha OpenAmer…',
      done: 'Update ya kumalisha',
      manual: 'Update kufuma ku terminal',
      guiSkew: 'Update desktop app',
      error: 'Update ya kutula'
    },
    checking: 'Kudi kutala update…',
    checkFailedTitle: 'Kudi muntu wa kutala update',
    tryAgain: 'Lomba kadi',
    notAvailableTitle: 'Update konso',
    unsupportedMessage: 'Version eu ya OpenAmer ikuadi kulongesha yeye mume mu app.',
    connectionRetry: 'Tala connection wenu ne ulomba kadi.',
    latestBody: 'Udi ne version ya mupita.',
    latestBodyBackend: 'Backend udi ne version ya mupita.',
    allSetTitle: 'Udi muenzeu',
    availableTitle: 'Update ya mushindu',
    availableBody: 'Version ya mushindu ya OpenAmer udi muenzeu bua ku-install.',
    availableTitleBackend: 'Update ya backend',
    availableBodyBackend: 'Version ya mushindu ya OpenAmer backend udi muenzeu bua ku-install.',
    availableBodyNoChangelog: 'Luselelo lupya lukonzeka. Mambo a luselelo ikakooneka pa mushindu wa kutumbuka uyu.',
    updateNow: 'Tumbuka mpindiewu',
    maybeLater: 'Pamo ne kumpala',
    moreChanges: count => `+ ${count} mpindupu${count === 1 ? '' : 's'} ya mushindu ya muinshi.`,
    manualTitle: 'Tumbuka kupitshila mu terminal yebe',
    manualBody:
      'Wafika OpenAmer kupitshila mu mulongo wa malako, kelela bupya bupita peeyi. Ikidika bino mu terminal yebe:',
    manualPickedUp: 'OpenAmer ikatwala luselelo lupya pa kufungula kwa kubaluka.',
    guiSkewTitle: 'Bongolola aplikasɔni ya kompyuta',
    guiSkewBody:
      'Mukolo wa pulogilamu ubongololwe, pano pakɛti ya aplikasɔni ya kompyuta ibongololwe te. Bongolola nansha kutula lisusu aplikasɔni ya kompyuta ya OpenAmer (AppImage / .deb / .rpm yobe) mpo ikutane.',
    copy: 'Kopa',
    copied: 'Kopelwe',
    done: 'Kisalwa',
    applyingBody:
      'Kibongolola OpenAmer kikabakila mu fulesɛte yaki mwine, kandi kikavula OpenAmer mwine mpoto pakisala. Tofula OpenAmer mwine pano pakibongolola.',
    applyingBodyBackend:
      'Mukolo wa pulogilamu wa kule ukabongolola, kandi ukatanduka lisusu. OpenAmer ikakwatana mwine mpoto ukabwela.',
    applyingClose: 'Fulesɛte ii ikafunga pano pakibongolola, kandi OpenAmer ikavula mwine.',
    errorTitle: 'Kubongolola kwapwa te',
    errorBody: 'Tebika na mwano — kanshi kampanda kazoboka te. Ukonka kuyesha lisusu pano.',
    notNow: 'Te pano'
  },
  install: {
    stageStates: {
      pending: 'Inasubiri',
      running: 'Inatobishwa',
      succeeded: 'Imekamilika',
      skipped: 'Imesambwa',
      failed: 'Imeshindwa'
    },
    oneTimeTitle: 'OpenAmer inahitaji kutobishwa kwa kamwe',
    installCommand: 'Amri ya kutobisha',
    copyCommand: 'Amri ya kunakili',
    viewDocs: 'Tala marekha ya kutobisha',
    installTo: 'Kutobishwa kuna',
    retryAfterRun: 'Nimeisambaza — jaribu tena',
    setupChoiceTitle: 'Seta OpenAmer Desktop',
    setupChoiceDesc:
      'Unganisha programu hii kwa mulunzishi wa OpenAmer unaoendesha tayari, au tobishe OpenAmer ndani ya kompyuta hii.',
    connectExistingTitle: 'Unganisha kwa OpenAmer iliyopo',
    connectExistingShort: 'Unganisha iliyopo',
    connectExistingDesc:
      'Tumia mukata wa mbali ukiwa na tokeni ya seshoni au utambulisho kwa kivinjari. Hakuna kutobishwa ndani ya kompyuta kutaanza.',
    installLocalTitle: 'Tobisha OpenAmer ndani ya kompyuta',
    installLocalDesc: 'Pakua OpenAmer,unda mazingira yake ya Python, na uendeshe mukata kwenye kompyuta hii.',
    localStartUnavailable:
      'Kutobishwa ndani ya kompyuta huku hakuka kuanza. Anzisha upya OpenAmer Desktop na ujaribu tena.',
    remoteSetupTitle: 'Unganisha kwa OpenAmer iliyopo',
    remoteSetupDesc:
      'Weka URL ya mulunzishi. OpenAmer Desktop itatambua ikiwa inahitaji tokeni au utambulisho kwa kivinjari.',
    remoteUrlTitle: 'URL ya mulunzishi',
    remoteUrlDesc: 'Tumia URL ya msingi ya mulunzishi wa OpenAmer, ukiweka https:// wakati wa mbali.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Inatambua uthibitishaji wa mulunzishi…',
    probeError: 'Hukuweza kufikia mulunzishi wa OpenAmer huo.',
    identityProvider: 'mtoa utambulisho wako',
    authTitle: 'Uthibitishaji',
    authSignedIn: 'Utambulisho kwa kivinjari umekamilika.',
    connected: 'Imeunganishwa',
    signIn: 'Wena',
    enterUrlFirst: 'Weka URL ya mulunzishi kwanza.',
    signInIncomplete: 'Dirisha la kuingia limefungwa kabla ya uthibitishaji kukamilika.',
    tokenTitle: 'Tokeni ya seshoni',
    unsupportedDesc: platform =>
      `Kuleka kwa munda kwa mbala ya nkondo kuadi muntu udi kuleka kadi kadi ${platform}. Fungu Terminal ne uleke munda udi munda, udi kuleka OpenAmer. Mbala ya nkondo udi kuleka munda udi munda.`,
    authNeedsOauth: provider => `Kuleka ne ${provider} kadi udi kuleka gateway iyi.`,
    signInWith: provider => `Kuleka ne ${provider}`,
    tokenDesc: 'Teka token ya session ku munda wa .env wa gateway.',
    pasteSessionToken: 'Teka token ya session',
    incompleteSignInTest: 'Kuleka kadi udi kuleka gateway iyi ya OAuth.',
    incompleteTokenTest: 'Teka token ya session kadi udi kuleka gateway iyi.',
    testConnection: 'Teka koneksion',
    testSucceeded: (baseUrl, version) => `Konekte ne ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Leka ne konekte',
    backToSetup: 'Lubua',
    failedTitle: 'Kushika kuleka',
    settingUpTitle: 'Kushika OpenAmer Agent',
    finishingTitle: 'Kupitisha',
    failedDesc:
      'Moja wa bitu bia kushika kuleka. Pa Windows, eyi ikuadi munda nansha OpenAmer CLI nansha desktop inkoka udi kushika. Imika bionso bia OpenAmer, udi kuleka kudi. Tala munda nansha pa desktop log bua kumona bionso.',
    activeDesc:
      'Eyi nshikila ya mbala imo. OpenAmer installer udi kuleka bitu bia munda ne kushika mashini wenu. Mbala inkoka kadi kudi kuleka eyi.',
    progress: (completed, total) => `${completed} pa ${total} bitu bishika`,
    currentStage: stage => ` -- bufu: ${stage}`,
    fetchingManifest: 'Kuleka manifest ya installer...',
    error: 'Mpala',
    hideOutput: 'Fimba bitu bia installer',
    showOutput: 'Monesha bitu bia installer',
    lines: count => `${count} munda${count === 1 ? '' : 's'}`,
    noOutput: 'Nansha munda.',
    cancelling: 'Kulekisa...',
    cancelInstall: 'Lekisa kuleka',
    transcriptSaved: 'Munda yonse mupatshilwe ku',
    copiedOutput: 'Kupatshilwe!',
    copyOutput: 'Kopia munda',
    reloadRetry: 'Lutuka ne uleke'
  },
  desktop: {
    desktopCommands: 'Mibanji ya desktop',
    yoloArmed: 'YOLO ikaye mboloko oyo',
    yoloOff: 'YOLO ikonyama',
    yoloToggleFailed: 'Kikale ku switch YOLO',
    unknownProfile: 'Profili ezojepo',
    setProfileFailed: 'Ku seta profili ikopote',
    sttDisabled: 'Kutula maloba ku text ekabangishe.',
    stopFailed: 'Ku banda ikopote',
    regenerateFailed: 'Ku panga maloba lisusu ikopote',
    editFailed: 'Ku sala ikopote',
    resumeFailed: 'Ku tata mboloko ikopote',
    resumeStrandedTitle: 'Kikale ku load mboloko oyo',
    resumeStrandedBody:
      'Kibambeko kya mboloko oyo kikopote, mikanda oyo mitomekela mawa. Onzela ko gateway ipale, kisha ko boja.',
    resumeRetry: 'Boja',
    nothingToBranch: 'Kinto oyo kifumani ku branch',
    branchNeedsChat: 'Tanga mboloko kanda u continue mususu.',
    sessionBusy: 'Mboloko itumbwa',
    branchStopCurrent: 'Banda moyo oyo wa mukuba mbata ko branch mboloko oyo.',
    branchNoText: 'Mbaliki oyo ilibo maloba oyo kifumani ku branch.',
    branchFailed: 'Ku branch ikopote',
    deleteFailed: 'Ku futa ikopote',
    archived: 'Mboloko ye bumbwe',
    archiveFailed: 'Ku bumba mboloko ikopote',
    cwdChangeFailed: 'Ku change folda ya kazi ikopote',
    cwdStagedTitle: 'Folda ya kazi ye bumbwe',
    cwdStagedMessage: 'Restart backend ya desktop kuyala mabadatiso ya folda ya kazi mu mboloko oyo.',
    modelSwitchFailed: 'Ku switch modolo ikopote',
    sessionExported: 'Mboloko exporte',
    sessionExportFailed: 'Kikale ku export mboloko',
    imageSaved: 'Ndondo ebumbwe',
    downloadStarted: 'Download ek begunyuka',
    restartToUseSaveImage: 'Restart OpenAmer Desktop kuyala Save Image.',
    restartToSaveImages: 'Restart OpenAmer Desktop kuyala kukeba ndondo',
    imageDownloadFailed: 'Kukeba ndondo ikopote',
    openImage: 'Open ndondo',
    downloadImage: 'Download ndondo',
    savingImage: 'Kukeba ndondo',
    imagePreviewFailed: 'Kutala ndondo ikopote',
    imageAttach: 'Attach ndondo',
    audioReadFailed: 'Kaipusile kusoma makelele aasungidilwe',
    sessionUnavailable: 'Kisalu kaikupwa ko',
    createSessionFailed: 'Kabikidila kuunda lukumbululo lupya',
    promptFailed: 'Kulomba kwakane',
    providerCredentialRequired: 'Sakidila mukwembe wa mutangiji kumpala kwa kutuma mukwabo wa kumpala.',
    emptySlashCommand: 'mulombelo wa slash wa pabule',
    skillCommandsAvailable: count => `Miambi ya bukokeshi ya ${count} ilipo.`,
    warningLine: message => `kabidi: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} wa lukumbululo luno`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Mukanda: ${current}. Use /profile <name> anyi kisankishi kya "Lukumbululo lupya" bua kubanda mu profile ya bungi.`,
    noProfileNamed: (target, available) => `Kakuna profile ya zina "${target}". Ilyo ilipo: ${available}`,
    newChatsProfile: name => `Mikanda mipya ikatuma profile ${name}.`,
    branchTitle: n => `Muntu: Mulongo #${n}`,
    imageWriteFailed: 'Kufwila kulemba kifwanyikilo ku disiki.',
    imageAttachFailed: 'Kufwila kwakwata kifwanyikilo',
    attachImages: 'Kwata bifwanyikilo',
    clipboard: 'Kipapela kya kukopa',
    noClipboardImage: 'Kifwanyikilo kyabula kumonika mu kipapela kya kukopa',
    clipboardPasteFailed: 'Kufwila kukomeka mu kipapela kya kukopa',
    dropFiles: 'Tula mafaili',
    handoff: {
      pickPlatform: 'Sola kupita',
      success: platform => `Kupela ku ${platform}. Ubuke kuno nshita yonse.`,
      systemNote: platform => `↻ Kupela ku ${platform} — ubuke kuno nshita yonse.`,
      failed: error => `Kupela kwafwila: ${error}`,
      timedOut: 'Kupwa nshita ya kukokela kifulo kya kupita. `openamer gateway` ikokela?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderização de software ativa — ecrã remoto detetado (${reason}). A aceleração de GPU está desativada para evitar oscilações.`
  },
  language: {
    label: 'Lulimi',
    description: 'Sola lulimi lwa kikata kya kompyuta.',
    saving: 'Kupona lulimi...',
    saveError: 'Kubadilisha lulimi kwalema',
    switchTo: 'Kubadilisha lulimi',
    searchPlaceholder: 'Kusaka ndimi...',
    noResults: 'Kafwile ndimi lufwanywa'
  },
  starmap: {
    title: 'Grafu ya Makumbukidwe',
    subtitle: (nodes, clusters) => `Mayele ${nodes} mu bipungu ${clusters}`,
    close: 'Funga grafu ya makumbukidwe',
    refresh: 'Bwelela',
    memory: 'Makumbukidwe',
    filterAll: 'Yonse',
    filterUsed: 'Yakoleshwa',
    filterLearned: 'Yafundwa',
    viewGraph: 'Grafu',
    loadFailed: 'Kyalemezhwe kupakula grafu ya makumbukidwe',
    loading: 'Kupakula...',
    emptyTitle: 'Kafundwa kantu ne',
    emptyDesc: 'Pano OpenAmer akulenga bumanyi ne makumbukidwe a mulimu wenu, bimonokela apa.',
    share: 'Pana mapu',
    shareHint:
      'Kopa kodi pakupana mapu aya, nansha kupasta imo pakupakula. Ikalongolola pe layout, kabula makumbukidwe nansha malemba a bumanyi bwenu.',
    shareTitle: 'Leta / tuma mapu',
    sharePlaceholder: 'Pasta kodi ya mapu...',
    copy: 'Kopa kodi ya mapu',
    copied: 'Yakopwa!',
    importMap: 'Leta mapu',
    importBtn: 'Pakula',
    importEmpty: 'Komeka kodi ya mapu kuyisula.',
    importSuccess: nodes => `Kalata kavululwa na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Mapu iletwa',
    resetToMine: 'Bwelela ku mapu wami.'
  },
  agents: {
    close: 'Funga bafidi.',
    title: 'Panga muti.',
    subtitle: 'Misala ya bafidi ba panshi pa ntumbo ya panopano.',
    emptyTitle: 'Bafidi ba panshi te.',
    emptyDesc: 'Ntumbo ikasenda misala, bafidi bana bakelanga menso awu kuno.',
    running: 'Kutambuka',
    failed: 'Kufwa',
    done: 'Kumala',
    streaming: 'Kukela',
    files: 'Mafayilo',
    moreFiles: count => `+mikanda ${count} ingi`,
    delegation: index => `Kutuma ${index}`,
    workers: count => `Bakozi ${count}`,
    workersActive: count => `${count} idi mu mingilo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} idi mu mingilo`,
    failedCount: count => `${count} bishindwa`,
    toolsCount: count => `Byombo ${count}`,
    filesCount: count => `Mikanda ${count}`,
    updatedAgo: age => `Bilongololwa ${age}`,
    ageNow: 'Panopano',
    ageSeconds: seconds => `Masekonde ${seconds} kunyuma`,
    ageMinutes: minutes => `Minite ${minutes} kunyuma`,
    ageHours: hours => `Nsaa ${hours} kunyuma`,
    ageDays: days => `Matuku ${days} kunyuma`,
    durationSeconds: seconds => `Masekonde ${seconds}`,
    durationMinutes: (minutes, seconds) => `Minite ${minutes} masekonde ${seconds}`,
    tokens: value => `Bitupa bya miaku ${value}`
  },
  webhooks: {
    search: 'Saka webhooks...',
    loading: 'Kutanda webhooks...',
    loadFailed: 'Webhooks kafwile kutanda',
    subscriptions: (count: number) => `Kwilembesha (${count})`,
    hint: 'Kusanduka kwa subscription kulonga hot-reload pano receiver udi ukubomba. Subscriptions shibafwile shikana mabumba akufika.',
    empty: 'Kafwile webhook subscriptions nansha.',
    disabledTitle: 'Webhook receiver shibafwile',
    disabledBody:
      'Webhooks ni platform ya gateway yabo. Ibafwile pano kupokelela mabumba a HTTP akufika; chat channels ibafwile pano subscription udi ukutumika ku Telegram, Discord, Slack, nansha ku channel mukwabo.',
    enable: 'Fwila webhooks',
    enabling: 'Kufwila...',
    enabled: (name: string) => `Bishintulwe: "${name}"`,
    disabled: (name: string) => `Bishimikwe: "${name}"`,
    enableRow: 'Fwila',
    disableRow: 'Shifwila',
    delete: 'Kufuta',
    deleting: 'Kufuta...',
    deleted: 'Webhook wafutwa',
    deleteTitle: 'Futa webhook',
    deleteDescPrefix: 'Kino kikafuta pa myaka ne myaka',
    deleteDescSuffix: '. Kino kikakosa kufutwa.',
    deleteFailed: (name: string) => `Kufumyapo "${name}" kukankamene`,
    toggleFailed: (name: string) => `Kululama "${name}" kukankamene`,
    newSubscription: 'Kusajili kupya',
    restarting: 'Kibelo kusokola...',
    restartNeeded: 'Webhooks ena, apa kibelo kadi kilomba kusokola kumpala mpokele akukoka kufika pa intaneti.',
    restartGateway: 'Sokola kibelo',
    restartingGateway: 'Kusokola...',
    restartFailed: (detail: string) => `Kutendeka kabidi mushindu wa kutwela kukankamene${detail}`,
    enabledRestarting: 'Webhooks ena; kibelo kusokola...',
    all: '(yonso)',
    deliverOnly: 'tuma bukwa',
    createdTitle: 'Kusajili kusonikwa',
    createdSecretHint: 'Kopela kiswele mpano — kikulangididwa bukwa kamwe.',
    webhookUrl: 'URL wa lukobo lwa webu',
    secretOnce: 'Kiswele (kulangididwa kamwe)',
    done: 'Kusalwa',
    fieldName: 'Jina',
    fieldNamePlaceholder: 'bu. github-push',
    fieldDescription: 'Kulongolola',
    fieldDescriptionPlaceholder: 'Kino webhook kikakosa kukita (kya kusakala)',
    fieldEvents: 'Masinga',
    fieldEventsPlaceholder: 'kusololwa na makoma, leka pa kikuku pa yonso',
    fieldSkills: 'Bumanyi',
    fieldSkillsPlaceholder: 'majina a bumanyi atandukanyibwa na makoma (kwa kubwa)',
    fieldDeliver: 'Tuma kwa',
    fieldDeliverOnly: 'Tuma mikanda pe',
    fieldPrompt: 'Kulomba',
    fieldPromptPlaceholder: 'Malango kwa agenti ntangi uno webhook ukapona (kwa kubwa)',
    nameRequired: 'Dijina dilombwa',
    create: 'Kupanga',
    creating: 'Kupanga...',
    created: 'Kyapangwa',
    createFailed: (detail: string) => `Kupanga kukankamene: ${detail}`,
    copy: 'Kukopa',
    deliverOptions: {
      log: 'Mukanda',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imelo',
      github_comment: 'Kidimwe kya GitHub'
    }
  },
  sidebar: {
    nav: {
      'new-session': 'Session ya mupya',
      skills: 'Bikwabo',
      messaging: 'Mikanda',
      artifacts: 'Bintu'
    },
    searchAria: 'Kusaka bisangulwa',
    searchPlaceholder: 'Kusaka bisangulwa...',
    clearSearch: 'Kufuta kusaka',
    noMatch: query => `Taba session ya busho busangi “${query}”.`,
    results: 'Bivundu',
    pinned: 'Bipatikidwe',
    sessions: 'Bisangulwa',
    cronJobs: 'Misala ya Cron',
    groupAriaGrouped: 'Mweka bisangulwa mu lukanda umo',
    groupAriaUngrouped: 'Bunga bisangulwa na kisalilo',
    showProjects: 'Mweka milimo',
    showSessions: 'Mweka bisangulwa',
    groupTitleGrouped: 'Kukabula bisangulwa',
    groupTitleUngrouped: 'Bunga na kisalilo',
    allPinned: 'Bintu byonse pano bipatikidwe. Paturula masolo kuti bimweke mu bipya.',
    shiftClickHint: 'Shift-click masolo kuti upatike',
    noWorkspace: 'Kisalilo te',
    noProject: 'Mulimo te',
    projectEmpty: 'Bisangulwa te mpaka',
    noSessions: 'Taba session bupima',
    projects: {
      sectionLabel: 'Miprojet',
      newButton: 'Projet wa mupya',
      createTitle: 'Projet wa mupya',
      createDesc: 'Kupa dzina ku workspace na kwiza folder imwe kana bangata.',
      renameTitle: 'Kushinta dzina kwa projet',
      addFolderTitle: 'Kwiza folder',
      namePlaceholder: 'bish. Skunkworks',
      foldersLabel: 'Folder',
      ideaLabel: 'Mutima',
      ideaPlaceholder: 'Projet uyu udi ku bantu ki? (yabijijanga mu IDEA.md)',
      ideaGenerate: 'Kutanga mutima',
      ideaGenerating: 'Kutanga…',
      ideaShuffle: 'Kushintanya templates',
      noFolders: 'Taba folder ya kwizanga bupima.',
      addFolder: 'Kwiza folder',
      primaryBadge: 'ya kwanza',
      removeFolder: 'Kususa',
      create: 'Kutanga',
      menu: 'Bikolwa bwa projet',
      menuRename: 'Kushinta dzina',
      menuAppearance: 'Buishi',
      noColor: 'Taba lunda',
      menuAddFolder: 'Kwiza folder',
      menuSetActive: 'Kupa buimi',
      menuDelete: 'Kususa',
      reveal: 'Kulongolola mu folder',
      copyPath: 'Kukopya nzela',
      removeFromSidebar: 'Kufwa ku sidebar',
      createFailed: 'Kabidi kutanga projet',
      staleBackend:
        'Kusuka backend ya Openamer kutanga miprojet — backend yawe yaba ya kale kuliko desktop app uyu (Settings → Updates → Backend).',
      deleteConfirm:
        'Bino bususa projet ya yabijijanga mu Openamer. Files, git repos, na worktrees badi basambilanga badi ku shintwa.',
      startWork: 'Worktree wa mupya',
      newWorktreeTitle: 'Worktree ya mushindu',
      newWorktreeDesc: 'Pesa zina ku branch ya worktree eyi.',
      branchPlaceholder: 'p. ex. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Keta branch…',
      baseBranchNone: 'Branch tushimikile',
      startWorkFailed: 'Tushimikile kupeta worktree',
      convertBranch: 'Kualula branch…',
      convertBranchTitle: 'Kualula branch',
      convertBranchDesc: 'Fungula branch ya kuleka, to peta worktree bua branch ya munda.',
      convertBranchPlaceholder: 'Keta branch…',
      convertBranchInstead: 'Kualula branch ya kuleka',
      branchOpenExisting: 'fungula',
      branchSwitchHome: 'vutuka ku nganda',
      branchCreateWorktree: 'worktree ya mushindu',
      branchesLoading: 'Kuleka branch…',
      noBranches: 'Branch tushimikile',
      removeWorktree: 'Kufuta worktree',
      removeWorktreeFailed: 'Tushimikile kufuta worktree (mishindu tushimikile?)',
      removeWorktreeConfirm:
        'Futa mu git (kufuta directory ya worktree; branch ikala), to vutula kanda ya munda bua kuleka worktree pa disk.',
      removeWorktreeDirty:
        'Worktree eyi ikala ne mishindu tushimikile. Futa ne tshishindo (kufuta mishindu eyi), to vutula kanda ya munda bua kuleka pa disk.',
      forceRemove: 'Futa ne tshishindo',
      enter: label => `Fungula ${label}`,
      reorder: label => `Alula ${label}`,
      toggle: label => `Alula ${label} seshyu`,
      back: 'Projekti yonse'
    },
    newSessionIn: label => `Seshyu ya mushindu mu ${label}`,
    showMoreIn: (count, label) => `Mona ${count} bionso mu ${label}`,
    loading: 'Kuleka…',
    loadMore: 'Leka bionso',
    loadCount: step => `Leka ${step} bionso`,
    row: {
      pin: 'Kanga',
      unpin: 'Leka kanga',
      copyId: 'Kopya ID',
      export: 'Fulumisha',
      branchFrom: 'Mupanda',
      rename: 'Alula zina',
      archive: 'Kanga',
      newWindow: 'Difungulo ya mushindu',
      hideTabBar: 'Funga kanda ya tab',
      openInNewTab: 'Fungula mu tab ya mushindu',
      openInSplit: 'Fungula mu split',
      copyIdFailed: 'Tushimikile kokpya session ID',
      actionsFor: title => `Mishindu bua ${title}`,
      sessionActions: 'Bilongwa bya sesio',
      sessionRunning: 'Sesio ikukola',
      needsInput: 'Ikusaka mawu ako',
      waitingForAnswer: 'Ikulolela kwakula kwako',
      finishedUnread: 'Byapwa — bitatanga',
      backgroundRunning: 'Mulimo wa kunyima ukukola',
      handoffOrigin: platform => `Wabutwilwe ku ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Walekelelwa',
      renameFailed: 'Kulekelelwa kwabwile',
      renameTitle: 'Lekelelwa sesiyo',
      renameDesc: 'Pa buketu bwa kukumbwa buno bu bushiku. Sala buhwa kuyibula.',
      untitledPlaceholder: 'Sesiyo ya bukitabu',
      untitledChat: id => `Bushiku ${id}`,
      ageNow: 'sasa',
      ageDay: 'dituku',
      ageHour: 'sa',
      ageMin: 'Menyu'
    },
    dateDivider: {
      today: 'Kale lelo',
      yesterday: 'Lobi',
      thisWeek: 'Kale mu lwendo luno',
      lastWeek: 'Lwendo lwa kale',
      thisMonth: 'Kale mu kwezi kino'
    }
  },
  composer: {
    message: 'Mukanda',
    wakingProfile: profile => `Kumona ${profile}…`,
    placeholderStarting: 'Kutangila OpenAmer...',
    placeholderReconnecting: 'Kusubila ku OpenAmer…',
    placeholderFollowUp: 'Tuma kudikila',
    newSessionPlaceholders: [
      'Tukwakisha ki?',
      'Pa OpenAmer mulungu',
      'Ki kimo mu mutwe wawe?',
      'Elela ki ukaninga',
      'Ki tuke kwikala?',
      'Lomba byose',
      'Tangila na malengo'
    ],
    followUpPlaceholders: [
      'Tuma kudikila',
      'Wesha bujibu bwingi',
      'Lungula kulomba',
      'Ki kifuata?',
      'Bikila bukwenda',
      'Sukulila buwile',
      'Lungula kumpa kukwenda'
    ],
    startVoice: 'Tangila bushiku bwa luwala',
    queueMessage: 'Teya ubutumwa',
    steer: 'Endela lwakata luno',
    stop: 'Leka',
    send: 'Tuma',
    speaking: 'Akubuka',
    transcribing: 'Akulemba',
    thinking: 'Akutekela',
    muted: 'Wafumikijwe',
    listening: 'Akumfisha',
    muteMic: 'Fumikija mawindo',
    unmuteMic: 'Fumula mawindo',
    stopListening: 'Leka kumfisha kumpa tuma',
    stopShort: 'Leka',
    endConversation: 'Mala bushiku bwa luwala',
    endShort: 'Mala',
    stopDictation: 'Leka kulemba',
    transcribingDictation: 'Kulemba kudikilwa',
    voiceDictation: 'Kudikilwa kwa luwala',
    speakReplies: 'Soma bujibu bwa kuuma',
    stopSpeakingReplies: 'Leka kusoma bujibu bwa kuuma',
    lookupLoading: 'Kulola…',
    lookupNoMatches: 'Taba disango.',
    lookupTry: 'Sukula',
    lookupOr: 'kadi',
    commonCommands: 'Mikwa ya kawaida',
    hotkeys: 'Mikwa ya kupima',
    helpFooter: 'kufungula paneli yonse · kubackspace kuyibula',
    commandDescs: {
      '/help': 'orodha yonse ya mikwa + mikwa ya kupima',
      '/clear': 'tangila sesiyo ya musono',
      '/resume': 'endelela sesio yapita',
      '/details': 'kontrola mutindo wa mukanda wa maloba',
      '/copy': 'kopa kisolo nansha nsango ya nsuka ya mukwashi',
      '/quit': 'fuma mu openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'taja mafailo, mafolda, urls, git',
      'composer.slash': 'pale ya milayilo a slash',
      'composer.help': 'lukwasho lolu lwalu (futa kufunga)',
      'composer.sendNewline': 'tuma · Shift+Enter pa mulongo mupya',
      'composer.sendQueued': 'Tuma lupungu lwa mu mulongo lwa kunyima',
      'keybinds.openPanel': 'Makonzo oso a bufupi a kibodi',
      'composer.cancel': 'Funga akasanduku · leka kukimbila',
      'composer.history': 'Pita mu akasanduku / makumbukilo'
    },
    attachUrlTitle: 'Shikapo URL',
    attachUrlDesc: 'OpenAmer ukalonda luno luse lwa web ne kuluita mu mubali wa luno lupungu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Luita URL yose, kwa kumwenako ',
    attach: 'Shikapo',
    queued: count => `${count} Mu mulongo`,
    queuedPaused: count => `${count} Mu mulongo — kupumishwa`,
    attachmentOnly: 'Lupungu lwa shikapo pe',
    emptyTurn: 'Mudimu wakupwa',
    attachments: count => `${count} kipandikilo${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kusandula mu kulemba',
    editingQueuedInComposer: 'Kusandula mudimu uli mu ndandanda mu kulemba',
    queueEdit: 'Sandula',
    queueSendNext: 'Kulonda',
    queueSend: 'Tuma',
    queueDelete: 'Futa',
    queueResume: 'Tangila',
    queueResumeTip: 'Kuyimikilwe na Yimika — tangila kutuma midimu ili mu ndandanda',
    queueStuckTitle: 'Mukanda uli mu ndandanda kautumilwe',
    queueStuckBody: 'Mudimu uli mu ndandanda wa kuleka kutuma. Udi mu ndandanda — yesa kutuma mudimu au.',
    previewUnavailable: 'Kumona takupatikana',
    previewLabel: label => `Kumona ${label}`,
    couldNotPreview: label => `Kukosa kumona ${label}`,
    removeAttachment: label => `Kufuta ${label}`,
    dictating: 'Kudikita',
    preparingAudio: 'Kulungika mazu',
    speakingResponse: 'Kulanda majibu',
    readingAloud: 'Kutanga na mazu',
    themeSuggestions: 'Malangizo a theme a kompyuta',
    noMatchingThemes: 'Kwabula theme ziakulandana.',
    themeTryPre: 'Yesa ',
    themeTryPost: '.',
    attachLabel: 'Kukakatya',
    files: 'Mafichye…',
    folder: 'Dosie…',
    images: 'Bifwanyi…',
    pasteImage: 'Komeka kifwanyi',
    url: 'URL…',
    promptSnippets: 'Bilombelo bifupi…',
    tipPre: 'Lulangidisho: soneka ',
    tipPost: ' pa kutaja mafichye mu mukanda.',
    snippetsTitle: 'Bilombelo bifupi',
    snippetsDesc: 'Sola lilombelo lya kutendeka lya kutula mu kisonekelo.',
    dropFiles: 'Bweka mafichye pa kukakatya',
    dropSession: 'Tula kukwatanya iyi mukulumo',
    snippets: {
      codeReview: {
        label: 'Kutala kodi',
        description: 'Tala nshintulo ya pano pa mabwelau, mikanda ya mpaka yashileka ne majesho akuleka.',
        text: 'Tala bino pa mabubu, mabwelau ne majesho akuleka.'
      },
      implementationPlan: {
        label: 'Dipangilo dia kukita',
        description: 'Lemba dipangilo pano ushituka kodi kuti dipatula dikale pampala.',
        text: 'Panga dipangilo dia kukita pano ushintula kodi.'
      },
      explainThis: {
        label: 'Longolola bino',
        description: 'Longolola mmueno kodi isongololwa ne ukwatanye na mikanda ya ntambe.',
        text: 'Longolola mmueno bino bisalulwa ne unjindikile ku mikanda ya ntambe.'
      }
    },
    promptLab: {
      title: 'Lab ya Prompt',
      description: 'Sukula, lenda na nsambu, oba linga prompt ya yo.',
      searchPlaceholder: 'Kukuta prompts',
      saved: 'Prompts ezalengwako',
      savedEmpty: 'Te kulengwako prompts lya lufya',
      topicsTitle: 'Nsambu',
      showLess: 'Bongola moke',
      showMore: 'Bongola mingi',
      filterAll: 'Zole',
      filterCore: 'OpenAmer',
      filterOwn: 'Yangu',
      empty: 'Te kulungisa prompt',
      emptyHint: 'Sikila nsambu eyo to linga sukula.',
      newPrompt: 'Prompt ya nsambu',
      newPromptTitle: 'Tila',
      newPromptBody: 'Text ya prompt na [placeholders]',
      savePrompt: 'Linga prompt',
      cancelPrompt: 'Kusala',
      bookmark: 'Linga bookmark prompt',
      unsavePrompt: 'Kusala bookmark',
      removePrompt: 'Kusala prompt',
      suggestedByCore: 'Kusangisa na OpenAmer',
      createdByYou: 'Kukolisa na yo',
      insertHint: 'pa prompt eya linga mu composer',
      topics: {
        analyze: 'Kusangisa',
        ask: 'Landila',
        assist: 'Kutekisa',
        followUp: 'Kulandila',
        code: 'Kodi',
        create: 'Kukonka',
        edit: 'Kulela',
        learn: 'Kuyekola',
        optimize: 'Kukonshila',
        personalize: 'Kukonka munda',
        prepare: 'Kuteleka',
        troubleshoot: 'Kukonshila makambo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare analysis ya AI ne ya muntu munda [purpose]: makasi, bintu biatala, ne muntu udi mwinyi munda munda munda.',
          title: 'Compare AI ne analysis ya muntu'
        },
        'compare-options': {
          body: 'Londa bintu bimpe ne bimbi a [Option A] ne [Option B] munda [project] munda criteria yimo, po na kuleka yimo ne tshishindu.',
          title: 'Tala Option A ne B'
        },
        'compare-history': {
          body: 'Compare ndishindamo wa [projects or approaches] munda [time range] ne londa malongesha adi akala.',
          title: 'Compare ndishindamo wa kashidi'
        },
        'summarize-differences': {
          body: 'Londa munda table muntu muntu munda [tool 1] ne [tool 2] munda [use case]: makasi, nshindu, mushindu, ne lukaku.',
          title: 'Londa munda tool'
        },
        'root-cause': {
          body: 'Analyze [symptom] ne kuleka tshishindu tshia munda ne tshishindu tshia kulela. Munda hypothesis imue, landila check ya kuleka.',
          title: 'Kuleka tshishindu ne symptom'
        },
        'measure-claim': {
          body: 'Tshishindu tshieu nshindu [claim]. Londa measurement ya kuleka ne kuleka, po na kukonka ne kulonda number.',
          title: 'Kuleka claim munda measurement'
        },
        'clarify-scope': {
          body: 'Kala udi ukonka [task], landila munda ami mitu miongo itano ya kuleka design.',
          title: 'Kuleka munda kulela'
        },
        'challenge-assumptions': {
          body: 'Tandula mitantula yote iyi plani itambula ku [area]. Yaya oyo mizwisi na oyo mipangwa.',
          title: 'Tandula mitantula mibisanga'
        },
        'whats-missing': {
          body: 'Nini cimisanga ku [goal] kukwama? Nanga awalo mu bimekelo, miboko, mibandau na kuyobola miphoso.',
          title: 'Nini cimisanga hatu'
        },
        'decision-record': {
          body: 'Yaya ikwata ya decisioni ka [decision]: mbanga, mipangwa, choice, miphoso, na nini cikayobola.',
          title: 'Yaya ikwata ya decisioni'
        },
        'second-opinion': {
          body: 'Bena mwina wa kubwima [plan or code]. Wapi ongobola kuti yeye ipashe, na nini nini cikayobola?',
          title: 'Sanda mupandawisi wa mbali'
        },
        'plan-my-day': {
          body: 'Panga bwato buvule mu projecti eyi ku nguvu. Sanda mitatu ya kukwama mwina lelo, na ilunga lya buli kimo.',
          title: 'Panga kabanga kwa mwina'
        },
        'summarize-thread': {
          body: 'Fungula mbanza eyi: decisioni zikwama, mitantula mibisanga, na nini cikasalata. Yobola ka mitondo 150.',
          title: 'Fungula mbanza eyi'
        },
        'draft-reply': {
          body: 'Yaya mupandawisi ku [message] mu lulimi lwa mwina: mifupi, ya kwe, nop filler. Nanga kimo cimisanga kukwa bo.',
          title: 'Yaya mupandawisi'
        },
        checklist: {
          body: 'Hika [goal] ku miboko ya buli kimo, mu nkembo, na verification step ya buli kimo, kuti tawulwazi kukwama bila mb proofs.',
          title: 'Hika eyi ku miboko'
        },
        'meeting-notes': {
          body: 'Hika mibandau iyi ku mabwato, na mwina ndi step ya mubuya, kisha tandula nini cisala.',
          title: 'Mibandau ku mabwato'
        },
        'resume-work': {
          body: 'Soma mbanga wa projecti eyi. Mupanga buli kasa twatambula, nini mizwisi, na step ya mubuya.',
          title: 'Kambwisa wapi twatambula'
        },
        'find-open-todos': {
          body: 'Tuta projecti eyi mu TODO, FIXME na code paths oyo mipita, kisha panga ku ngozi.',
          title: 'Tuta mipita'
        },
        'recap-session': {
          body: 'Fungula sessioni ya nsangu ku [topic]: nini cipembulwila mu disk, nini cikalumbulwa kaka, na nini cisala kukwama.',
          title: 'Fungula sessioni ya nsangu'
        },
        'catch-up-changes': {
          body: 'Tambula nini cipembulwila mu repo eyi since [date or commit], kisha sepola miphoso ya mbanga na refactors na formatting.',
          title: 'Monka munda ku mibuabo'
        },
        'restore-context': {
          body: 'Sunga munda wanyi wa [task] ku munda kwa repo ne mibuabo: bintu biuudisha, mushindu udi utestwa, ne maba mudi upela.',
          title: 'Restaura munda wanyi'
        },
        'code-review': {
          body: 'Tala mibuabo ya munda ne maba mudi upela, bintu biashala ne tests bishala. Pesha bintu kudi maba, ne file ne line.',
          title: 'Tala code'
        },
        'implementation-plan': {
          body: 'Longesha mpango ya mushindu udi udi ulonga kuleka ulonga code: file, mushindu wa mibuabo, maba, ne mushindu udi utestwa.',
          title: 'Mpango wa kulonga'
        },
        'explain-this': {
          body: 'Longesha mushindu udi ulonga ne pesha munda wa file: entry point, mushindu wa data, ne bintu bishika.',
          title: 'Longesha code eyi'
        },
        'write-tests': {
          body: 'Longesha tests bishala, ne imo idi upela kuleka kulonga. Longesha ne pesha output.',
          title: 'Longesha tests bishala'
        },
        'find-bug': {
          body: 'Tala maba mudi [symptom] ulonga. Longesha hypothesis imo, prova ne measurement, ne ulongesha code.',
          title: 'Tala bug'
        },
        'tighten-diff': {
          body: 'Kutula mibuabo kudi maba muntu muntu udi utula problem. Pesha bintu udi uleka ne maba.',
          title: 'Leka diff ituike'
        },
        'scaffold-feature': {
          body: 'Longesha [feature] kudi maba: data model, entry point, tests ne docs. Pesha zina wa file yonso udi ulonga.',
          title: 'Longesha feature'
        },
        'write-readme': {
          body: 'Longesha README wa project eyi: bintu biuudisha, mushindu wa kulonga, mushindu wa kutala ne maba.',
          title: 'Longesha README'
        },
        'api-endpoint': {
          body: 'Longesha endpoint wa [resource]: route, validation, error cases ne test ya case yonso. Longesha mushindu udi ulonga.',
          title: 'Longesha endpoint'
        },
        'ui-component': {
          body: 'Longesha [component] ne bintu biudi munda: states wa loading, empty, error ne full, ne keyboard access.',
          title: 'Longesha UI component'
        },
        'sample-data': {
          body: 'Longesha data ya sample wa [entity]: rows 20 bidi ne maba bintu biudi UI udi utala.',
          title: 'Longesha sample data'
        },
        'rename-across': {
          body: 'Pambula [old name] ku [new name] ahantu hoshi hohambwa, ku matest, madocs na config. Tshimbulisha lopangu mbele ya kukonbola.',
          title: 'Pambula mu codebase yote'
        },
        'extract-function': {
          body: 'Buka [block] mu mutende (function) ena lina, ukitupa test. Sala maboko atala, ubuze kwa nini lina likalungile.',
          title: 'Buka mutende'
        },
        'migrate-api': {
          body: 'Tambula [call site] ku [new API]. Andika mbalekyo yose ya maboko, ukakwate test kila mbalekyo.',
          title: 'Tambula ku API mpya'
        },
        'update-deps': {
          body: 'Kangula [dependency] ku version mpya iyoenderana, ubuke mas checks, ubuze kilichobuka ukitupa diff ilikonbola.',
          title: 'Kangula dependencies'
        },
        'format-pass': {
          body: 'Buka formatter ku [path] mu commit yakayibwele, muntu mabadiliko mashasha atoma kubaleka. Kana diff ilyo buli kuyi formatter konyi.',
          title: 'Kuyi formatter konyi'
        },
        'tour-codebase': {
          body: 'Nipa tour ya kusoma codebase oyo: mafile matano aya matambula menshi, mu mulondo ulungile, mu kiumishi mo kwa mo.',
          title: 'Tambula codebase'
        },
        'teach-concept': {
          body: 'Fundisha [concept] ukibuka ku kii ninish know [related thing], ukitupa mbalekyo mo yakibwele na trap mo.',
          title: 'Fundisha concept'
        },
        'trace-dataflow': {
          body: 'Tambula [value] ku hohambwa hokw enters system kukwila hohambwa hokw bikirwa na kutambulwa. Taja kila hop na file na function.',
          title: 'Tambula mflow ya data'
        },
        'quiz-me': {
          body: 'Ni quiz ku [topic] ku mibuzo mitano iyo mizakale, hanyima tambula izi nijikwase.',
          title: 'Ni quiz'
        },
        'reading-list': {
          body: 'Nipa lopangu fupi ya kusoma ku [topic]: masource aya ya kwanza, kwa kila mo kiakibwa nake na kiakibwa nasho.',
          title: 'Tunganya lopangu ya kusoma'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] utaje mitatu ya costs namanumbers. Chinja tsakwe hadi measurement is repeated.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Kengesa token cost ya [prompt or request] mu nusenge, utakinye mas parts aya mabadilisha answer. Tshimbulisha mbele na nyuma.',
          title: 'Kengesa token cost'
        },
        'cache-plan': {
          body: 'Zola cache ya [call]: key, invalidation, staleness risk na test ikwasha stale read isambwe.',
          title: 'Tshibila cache'
        },
        'query-tuning': {
          body: 'Kumbu [query] mupenda na kuta plan ya kuma kuma. Ika plan lita kuma, toka na toka.',
          title: 'Tuna query'
        },
        'bundle-size': {
          body: 'Tshibila [bundle] lita [size] na kuta kuma, toka kuma. Tshibila ukwelele.',
          title: 'Kumbu bundle'
        },
        'set-tone': {
          body: 'Mona [tone, e.g. blunt and short] kuma. Tshibila code na commits kuma English.',
          title: 'Lungisa tone'
        },
        'set-format': {
          body: 'Tshibila result kuma, kuma kuma kadi ya three line ya supporting. No preamble, no summary kuma.',
          title: 'Lungisa format ya answer'
        },
        'define-boundaries': {
          body: 'Tshibila rules kuma [do this], never [do that]. Tshibila kuma kadi kadi kadi kadi.',
          title: 'Lungisa ku enda na ku enda nshatu'
        },
        'remember-context': {
          body: 'Store [fact] kuma kadi kadi context: durable. Tshibila kuma kadi kadi kadi kadi kadi.',
          title: 'Ikana context oyo'
        },
        'explain-my-style': {
          body: 'Tshibila style kuma kadi kadi five point, kuma kadi kadi kadi kadi kadi kadi kadi kadi.',
          title: 'Soma style yangu'
        },
        'release-checklist': {
          body: 'Write the release checklist kuma [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Write the migration plan kuma [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Plan ya migration'
        },
        'test-plan': {
          body: 'Write the test plan kuma [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Plan ya test'
        },
        'risk-register': {
          body: 'List the risks kuma [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Register ya risks'
        },
        'rollback-plan': {
          body: 'Write the rollback plan kuma [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Plan ya rollback'
        },
        'debug-repro': {
          body: 'Sala nzemba ya [bug] oyo ekotobanga moke mpe osalisa eko kobanga. Boye mbanda oyo ekotobanga ekotoba mokonkabemba te.',
          title: 'Sala nzemba'
        },
        'read-stacktrace': {
          body: 'Yaya stack trace oyo, sema frame ya ntete oyo ekotambwisa to, mpe osalisa etat ya code na ntete oyo.',
          title: 'Yaya stack trace'
        },
        'flaky-test': {
          body: 'Wuta nini [test] ekotambwisa: ntembo, etat ya bomoko, toba milongo? Salisa malanda, nsima boamba mbanda.',
          title: 'Kongola test oyo ekotambwisa'
        },
        'env-diff': {
          body: 'Compare milongo oyo [thing] ekalenga na oyo ekobanga: versions, paths, variables dya milongo, permissions.',
          title: 'Compare milongo'
        },
        'recover-state': {
          body: 'Eta etat oyo ekobanga: [symptom]. Wuta oyo ekotoba kosala, boomba nzembo yake, nsima boamba na step ya moke oyo ekotoba esalisa.',
          title: 'Bamba etat oyo ekobanga'
        }
      }
    }
  },
  statusStack: {
    agents: 'Batumikilwa',
    background: count => `${count} Kunyima`,
    subagents: count => `${count} Mufuki wa panshi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Milimo ${done}/${total}`,
    running: 'Kusala',
    stop: 'Leka',
    dismiss: 'Fumya',
    exit: code => `Fuma ${code}`,
    coding: {
      title: 'Muti wa kusala',
      noBranch: 'Tavi ne',
      detached: 'Kutabuka',
      clean: 'Kutoka',
      changed: count => `${count} Kukyuka`,
      ahead: count => `${count} Kumpala`,
      behind: count => `${count} kunyima`,
      review: 'Tala',
      close: 'Funga',
      openChanges: 'Fungula mianji',
      openFile: 'Fungula fayi',
      stage: 'Saja',
      unstage: 'Saja bua',
      stageAll: 'Stage yonse',
      viewAsTree: 'Tala bua muti',
      viewAsList: 'Tala bua lisalu',
      revert: 'Subula',
      revertAll: 'Revert yonse',
      revertConfirm: 'Susa mianji ya fayi eu ne ulongesha buu wadi? Einku udi muenzeu udi muenza kudi.',
      revertAllConfirm: 'Susa mianji yonse ne ulongesha mafayi buu wadi? Einku udi muenzeu udi muenza kudi.',
      staged: 'Yasajijwe',
      noChanges: 'Mianji konso',
      notRepo: 'Kudi muntu wa git konso',
      noDiff: 'Diff konso bua kumonesha',
      scopeUncommitted: 'Yakomijwebu',
      scopeBranch: 'Mulenge',
      scopeLastTurn: 'Kutala ya mupita',
      commit: 'Komita',
      commitAndPush: 'Komita & Tosa',
      commitPlaceholder: 'Message (⌘↵ bua commit)',
      generateCommitMessage: 'Longesha message ya commit',
      stopGenerating: 'Tula',
      createPr: 'Konda PR',
      openPr: 'Fungula PR',
      ghMissing: 'Install GitHub CLI (gh) ne ulongesha bua kufungula PR',
      agentShip: 'Lomba OpenAmer kufungula PR',
      agentShipPrompt: 'Tala mianji yatshile, commit ne message ya muntu, push branch, ne fungula pull request.',
      newBranch: 'Branch ya mushindu',
      branchOffFrom: base => `Branch ya mushindu kufuma ku ${base}`,
      switchTo: branch => `Vutuka ku ${branch}`,
      switchFailed: branch => `Kudi muntu wa vutuka ku ${branch}`,
      worktrees: 'Mikanda ya kushita'
    }
  },
  onboarding: {
    headerTitle: 'Tuleke kuleka OpenAmer Agent',
    headerDesc: 'Connecta model provider bu ubandue kuloma. Bintu bungi bikuatshisha ne kuleka kumo.',
    preparingInstall: 'OpenAmer uleke kuleka. Bintu bino bikuatshisha munda ya minute mumo pa kuleka ya mbala ya mubu.',
    starting: 'Kubandua OpenAmer…',
    lookingUpProviders: 'Kusosa bafwishi...',
    collapse: 'Kufunga',
    otherProviders: 'Bafwishi bangi',
    haveApiKey: 'Ndi na kifungulo kya API',
    chooseLater: 'Nkakasula mufwishi kunyima',
    recommended: 'Kya kupendelwa',
    connected: 'Kukwatana',
    featuredPitch: 'Abonema umo, bamodeli 300+ ba kumpela — nzila ya kupendelwa ya kukwata OpenAmer',
    fireworksPitch: 'API ya bamodeli ya pampala — bamodeli ba kumpela ba Fireworks',
    openRouterPitch: 'Kifungulo kimo, bamodeli 100+ — kya kusala ntangila',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya bamodeli ya pampala',
        description: 'Kufikilila pampala ku bamodeli ba Fireworks AI.'
      },
      openrouter: {
        short: 'Lufungulo lumo, midelo mingi',
        description: 'Yikwata midelo mikama pansi pa lufungulo lumo. Kisungo kiwama pa mafukulo mapya.'
      },
      openai: {
        short: 'Midelo ya kalasi ya GPT',
        description: 'Kufikila pampala ku midelo ya OpenAI.'
      },
      gemini: {
        short: 'Midelo ya Gemini',
        description: 'Kufikila pampala ku midelo ya Google Gemini.'
      },
      xai: {
        short: 'Midelo ya Grok',
        description: 'Kufikila pampala ku midelo ya xAI Grok.'
      },
      local: {
        short: 'ya kuhostelwa mwine',
        description:
          'Lungula OpenAmer ku mufikilo ukwatakana na OpenAI wa mu kijiji to wa kuhostelwa mwine (vLLM, llama.cpp, Ollama, ne bingi).'
      }
    },
    backToSignIn: 'Kubwelela ku kwinjila',
    getKey: 'Pata lufungulo',
    replaceCurrent: 'Sesha mweneno wa pano',
    pasteApiKey: 'Komeka fungulo ya API',
    localApiKeyPlaceholder: 'Fungulo ya API (si ya nkana — kapela nga endpoint yobe ilomba imwe)',
    couldNotSave: 'Kyalepile kubika dikumbu.',
    connecting: 'Kukwata',
    update: 'Kuhindula',
    flowSubtitles: {
      pkce: 'Ikukasa browser yobe kwingila, kisha ikalondela pano',
      device_code: 'Ikukasa buluku wa kusokola mu browser yobe — OpenAmer ikukwata yeka',
      external: 'Ingila lumo mu kikalakasa kyobe, kisha ubeule ku masolo'
    },
    startingSignIn: provider => `Kutendeka kwingila kwa ${provider}...`,
    verifyingCode: provider => `Kusokola kodi yobe ne ${provider}...`,
    connectedProvider: provider => `${provider} wakwata`,
    connectedPicking: provider => `${provider} yasangana. Kusala modelo ya ntangilo...`,
    signInFailed: 'Kukota kuleke. Yeye munda.',
    pickDifferentProvider: 'Tala muntu ukubika muntu',
    signInWith: provider => `Kota na ${provider}`,
    openedBrowser: provider => `Twafungule ${provider} mu browser weu.`,
    authorizeThere: 'Pesa OpenAmer nzuzu koku.',
    copyAuthCode: 'Kopya code ya nzuzu ne uishe kunsangu.',
    pasteAuthCode: 'Ishe code ya nzuzu',
    reopenAuthPage: 'Fungula munda page ya nzuzu',
    autoBrowser: provider =>
      `Twafungule ${provider} mu browser weu. Pesa OpenAmer nzuzu koku ne udiukota munda munda — hakuena kuko kopya kudi isha.`,
    reopenSignInPage: 'Fungula munda page ya kukota',
    waitingAuthorize: 'Tudi kutequela nzuzu weu...',
    externalPending: provider =>
      `${provider} wikwata lukanda ku nzila ya CLI yandi. Bikisha mulangwe uno mu terminal, ne ubueleke apa ne usakule "Nakwata lukanda":`,
    signedIn: 'Ndi munda',
    deviceCodeOpened: provider => `Twafungule ${provider} mu browser weu. Isha code eyi koku:`,
    reopenVerification: 'Fungula munda page ya kutequela',
    copy: 'Kopola',
    defaultModel: 'Model ya munda',
    freeTier: 'Tier ya muntu',
    pro: 'Muntu wa mayele',
    free: 'Kupatala',
    price: (input, output) => `${input} mu / ${output} kunze pa Mtok`,
    change: 'Kushintula',
    startChatting: 'Banda',
    docs: provider => `${provider} mikanda`
  },
  modelPicker: {
    title: 'Sunganisha model',
    current: 'ya munda:',
    unknown: '(tudi kudiua)',
    search: 'Filtrer muntu ne model...',
    noModels: 'Hakuena model',
    addProvider: 'Kutambika muntu',
    loadFailed: 'Twaile kuload model',
    noAuthenticatedProviders: 'Hakuena muntu udiukota.',
    pro: 'Ya Mbele',
    proNeedsSubscription: 'Pro model udi na OpenAmer ya kulipa.',
    free: 'Kupatala',
    freeTier: 'Tier ya muntu',
    priceTitle: 'Price ya Input / Output pa million tokens',
    wasPrice: 'yadi'
  },
  modelVisibility: {
    title: 'Bifano',
    search: 'Kutala model',
    noAuthenticatedProviders: 'Hakuena muntu udiukota.',
    addProvider: 'Kutambika muntu…'
  },
  shell: {
    windowControls: 'Controls ya window',
    paneControls: 'Controls ya pane',
    appControls: 'Controls ya app',
    modelMenu: {
      search: 'Kutala model',
      noModels: 'Hakuena model',
      editModels: 'Lungisha Modelo…',
      refreshModels: 'Sabula Modelo',
      fast: 'Luvila'
    },
    modelOptions: {
      noOptions: 'Hakuena options bua model eyi',
      options: 'Bisolo',
      thinking: 'Kufukama',
      fast: 'Luvila',
      effort: 'Kujituma',
      minimal: 'Kipungu',
      low: 'Kutupi',
      medium: 'Munda',
      high: 'Kupita',
      xhigh: 'Kupita Buningi',
      max: 'Mpaka',
      ultra: 'Kupita',
      updateFailed: 'Update ya option ya model yalele',
      fastFailed: 'Update ya fast mode yalele'
    },
    gatewayMenu: {
      gateway: 'Mulyango',
      connected: 'Tudi munda',
      connecting: 'Tudi kukota',
      offline: 'Kulekana',
      inferenceReady: 'Inference itadi',
      inferenceNotReady: 'Inference itadi kudi',
      checkingInference: 'Tudi kutala inference',
      disconnected: 'Tudi kuleka',
      openSystem: 'Fungula system panel',
      connection: label => `Kumenekana: ${label}`,
      recentActivity: 'Misala ya pano',
      viewAllLogs: 'Tala mikanda yonse →',
      messagingPlatforms: 'Plateformes ya kutuma nsangu'
    },
    approvalMode: {
      title: 'Mode ya kukubali',
      ariaLabel: mode => `Mode ya kukubali: ${mode}`,
      manual: 'Ya kuboko',
      manualDescription: 'Landisha kumpala kwa mibala i dilation kudi mupemba',
      smart: 'Wa mayele',
      smartDescription: 'Tala mibala ne landisha kumpala kumpala',
      off: 'Kufunga',
      offDescription: 'Kende kumpala boba mupemba'
    },
    statusbar: {
      unknown: 'udi mupemba',
      restart: 'restarter',
      update: 'leja',
      updateInProgress: 'Update udi kwenda',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} kudi munda ${branch}`,
      desktopVersion: version => `OpenAmer Mukolo v${version}`,
      backendVersion: version => `Mukolo wa nyuma v${version}`,
      clientLabel: version => `mukwashi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ku SSH: ${host}`,
      connectionCloud: host => `mu Kapu: ${host}`,
      connectionCloudTooltip: host => `Kukwatana na OpenAmer Cloud ku ${host} · kanda pa kulongolola`,
      connectionSshTooltip: host => `Kukwatana na SSH ku ${host} · kanda pa kulongolola`,
      connectionRemoteTooltip: host => `Kukwatana na nkolo ya kule ku ${host} · kanda pa kulongolola`,
      backendLabel: version => `nkolo v${version}`,
      commit: sha => `kuteleka ${sha}`,
      branch: branch => `mushilundu ${branch}`,
      closeCommandCenter: 'Funga kisanganya kya milimo',
      openCommandCenter: 'Fungula kisanganya kya milimo',
      showTerminal: 'Lolesha kisangilo',
      hideTerminal: 'Fisa kisangilo',
      gateway: 'Kibelo',
      gatewayReady: 'Tayari',
      gatewayNeedsSetup: 'Kusaka kulungula',
      gatewayChecking: 'Kutala',
      gatewayConnecting: 'Kukwata',
      gatewayOffline: 'Kushaya',
      gatewayRestarting: 'Kutendeka kabidi…',
      gatewayTitle: 'Mukalo wa kibelo wa kufwatisha wa OpenAmer',
      agents: 'Batumwa',
      closeAgents: 'Funga batumwa',
      openAgents: 'Fungula ba agent',
      subagents: count => `${count} mushipashi muto${count === 1 ? '' : 's'}`,
      failed: count => `${count} lekela`,
      running: count => `${count} mushishikila`,
      cron: 'Ntanda ya ntanda',
      openCron: 'Fungula misala ya cron',
      webhooks: 'Bihoko bya Web',
      openWebhooks: 'Fungula webhooks',
      starmap: 'Graph ya Memory',
      openStarmap: 'Fungula graph ya memory',
      turnRunning: 'Mushishikila',
      currentTurnElapsed: 'Kala ya turn ya munda',
      contextUsage: 'Kubombesa muvubu',
      contextUsagePanel: {
        categories: {
          conversation: 'Lukonko',
          mcp: 'MCP',
          memory: 'Makumbusho',
          rules: 'Mibeko',
          skills: 'Bumanyi',
          subagent_definitions: 'Mafundisho a mubombi mwana',
          system_prompt: 'Kilangizo kya sisitemu',
          tool_definitions: 'Mafundisho a bikomo'
        },
        empty: 'Ke na mafu a muvubu',
        loading: 'Kuteka mafu…',
        percentFull: percent => `${percent}% Kujula`,
        title: 'Kupakila munda',
        tokenSummary: (used, max) => `${used} / ${max} Tokeni`
      },
      openContextUsage: 'Monka munda mupakile',
      session: 'Kipindi',
      runtimeSessionElapsed: 'Kishindo kya session',
      yoloOn: 'YOLO mupatuke — kupemeja munda mabi. Kanda mpo kupitika. Shift+kanda mpo kupitika kudi kuse',
      yoloOff: 'YOLO mupitike — kanda mpo kupemeja munda mabi. Shift+kanda mpo kupitika kudi kuse',
      modelNone: 'nansha',
      noModel: 'model nansha',
      switchModel: 'Vuela model',
      openModelPicker: 'Fungula mupatuli wa model',
      modelPinned: 'uupatukile; munda mupya upakila munu mudi mupatuli wa Settings',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  zones: {
    showHeader: 'Monisha header',
    hideHeader: 'Finga header',
    minimize: 'Kutshika',
    restore: 'Kuzubu',
    closeRunningTitle: 'Funga tab udi mukala?',
    closeRunningBody:
      'Chatu anu udi nakala mukala (anyi udi mutapeka muntu ayanule). Kufunga tabu kudi kufinga - sessionu udi mukala ne progress wake ne udi mukala ne mpande ya kufunguluka kudi sidebar.',
    closeRunningConfirm: 'Funga tab',
    closeOthers: 'Funga bionso binanji',
    closeToRight: 'Funga kudi kulusu',
    closeAll: 'Funga bionso',
    newSessionTab: 'Tabu wa sessionu wa mushindu',
    split: dir => `Kupata ${dir}`,
    move: dir => `Kutambisha ${dir}`,
    dirUp: 'luatu',
    dirDown: 'lusalu',
    dirLeft: 'kudi kashu',
    dirRight: 'kudi kulusu',
    pluginDisabled: pluginId => `Plugin "${pluginId}" udi mufungilwe`,
    pluginDisabledBody: 'Leja kudi Settings → Plugins bu uleje kudi pane.',
    missingPane: paneId => `pane udi mupatale: ${paneId}`,
    editTitle: 'Mipangilo',
    editHint: 'Tala layout, anyi tambisha pane kudi zones. Right-click kudi zone bu upata.',
    reset: 'Kubweza',
    templates: 'Miseke',
    custom: 'Ya mwene',
    newGridLayout: 'Layout wa gridu wa mushindu',
    saveCurrentAs: 'Sunga arrangementu anu bu template',
    nameLayoutPlaceholder: 'Pesa zina layoutu anu…',
    deletePreset: name => `Soka ${name}`,
    zoneEditorTitle: 'Mulongololi wa zoni',
    editorHintPre: 'click bu upata · ',
    editorHintPost: 'u-flip line · tambisha kudi zones bu u-merge · tambisha edges bu u-resize',
    templateColumns: 'Mikolomu',
    templateRows: 'Mikanda',
    templateGrid: 'Gilidi',
    templatePriority: 'Mwanya wa kwanza',
    zoneTag: index => `muanda ${index}`,
    mergeZones: count => `Unganisa zoni ${count}`,
    customZoneName: count => `Zoni ya ${count} ya kudikisha`,
    layoutNamePlaceholder: fallback => `Zina layout ( ${fallback})`,
    saveApply: 'Sunga & apply',
    notExpressible: 'arrangementu anu udi u-interlock (pinwheel) — kudi kulela ku-express bu nested splits',
    zoneCount: count => `${count} kanda`
  },
  prompts: {
    gatewayDisconnected: 'Mukolo wa OpenAmer kaubambidilwe',
    sudoSendFailed: 'Kaipusile kutuma kijina cha nshila cha sudo',
    secretSendFailed: 'Kaipusile kutuma kintu cha kunyema',
    sudoTitle: 'Kijina cha nshila cha mukalamba',
    sudoDesc:
      'OpenAmer akukabila kijina cha nshila cha sudo chenu kuti apange ndaka ya lupusa. Akitumwa peka kuli mukonki wa mu mushi wenu.',
    sudoPlaceholder: 'kijina cha nshila cha sudo',
    secretTitle: 'Kintu cha kunyema kikukabila',
    secretDesc: 'OpenAmer akukabila kintu cha kukonka kuti apite patamboke.',
    secretPlaceholder: 'Mwele wa kintu cha kunyema'
  },
  errors: {
    genericFailure: 'Kintu kimo kibi kyaboneka',
    boundaryTitle: 'Kintu kimo kyabungile mu lupangilo',
    boundaryDesc: 'Kumona kwakutana ne kibalo kitalengejibwa. Masolo yenu ne mipango yenu ili bwino.',
    reloadWindow: 'Teka diaka windo',
    openLogs: 'Fungula makanda'
  },
  ui: {
    search: {
      clear: 'Kosha lolami'
    },
    pagination: {
      label: 'mapeji',
      previous: 'Yakwa',
      previousAria: 'Enda ku lukasa lwa kumpala',
      next: 'Kunyima',
      nextAria: 'Enda ku lukasa lwa kunyima'
    },
    sidebar: {
      title: 'Mubelu wa ku lubelu',
      description: 'Kumonisa mubelu wa ku lubelu wa telefone.',
      toggle: 'Balula mubelu wa ku lubelu'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ili tayari.',
          'Tusenga nini leo?',
          'Tangila konse.',
          'Kibanza kenu, kipusho kimo pe.',
          'Tuli tayari nga muli tayari.'
        ],
        bodies: [
          'Ipusha kipusho, komeka kibalo, nansha unjolole ku lupango lwa makanda. Nakoki kusoma makanda, kutambula bifwaniso, ne kukukwasha kupapasha.',
          'Funda mulimo mu mafu yenu. Nakasola bifwaniso ibwino, nakafunda mupango wane, ne nakapona pano pwa maboko ya bulanda.',
          'Tshika nshila ya file, traceback, anyi mbongo ya mupatala. Ndi nkupelela, nkupa mbongo ya kuleka, ne kuleka bintu bionso bishika.',
          'Keta mu repo, longola mafile, kende tests, fungula PRs. Mbuila ngai lukumu ne ngai ndi nkupelela bintu bia munda.',
          'Kela mushindu wa mushindu, didibu, anyi snippet. Ndi mualuila session, nkupa mbongo ya bintu, ne nkuila kumpa didibu nshala ne dituku.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tudi kulonga edi?',
          '*kushika* nshala kuleka code, nya',
          'mrrp! session ya mushindu ifunguluka',
          'musu mu lulendo, zifu bishika',
          'nyaaa~ OpenAmer adi mupatala'
        ],
        bodies: [
          'paste-a file, keta bug, anyi mumpa repo. Ndi nkupelela tests bionso ne kuleka diffs bionso, nyan~',
          'mbuila ngai mushindu wa mushindu. Ndi nkupelela patch, test, ne purr mu PR webe. Dilongesha - ndi kuluma imports bionso biadi kuleka!',
          'mumpa lukumu ne ngai ndi nkupelela mu codebase. Kuleka, kulongola, kuleka - bionso ne musu udi kuleka.',
          'paste-a error anyi plan. Ndi kuleka debug kudi kuleka: mu kuleka, mu kuleka, ne zoomie munda.',
          'Loba ijwi, ndasoma mafayilo yobe, ndapima mipimo yobe, kandi ndikala mu tawi yobe ne commit ya bwino.'
        ]
      },
      concise: {
        headlines: ['Ndi pangiwe.', 'Ndindila mawu.', 'Enda.', 'Ndi mu kuzingila.', 'Muvilo wobe.'],
        bodies: [
          'Fumbula mudimo. Ndayikita.',
          'Baka koodi, mabaya, nansha mukalo. Mawu mafupi, mabongololo yalu.',
          'Ipusha. Ndasoma mafayilo, ndapima mipimo, ndatuma mabongololo. Tapali mawu a mpumba.',
          'Mushila umo ukakwana. Ndakula nka pa kukwila.',
          'Loba, ipusha, nansha njila ya fayilo. Ndakita bimbi.'
        ]
      },
      creative: {
        headlines: [
          'Mukanda wa koodi mpumba, kisonso ndindila.',
          'Mokolo wa mabanza, kompilasi ya moto',
          'Tukanyeleko',
          'Fayili ya mposa, mposa ya mposa',
          'Muse ya kompyuta'
        ],
        bodies: [
          'Tukanyeleko? Tondela idea, funshi ya mbongo, to ndako. Nakanisa.',
          'Tondela mabanza - feature, refactor, prototype ya mbongo - to nakanisa.',
          'Tondela lolo lolo lolo. Nakanisa.',
          'Tondela lolo lolo lolo. Nakanisa.',
          'Tondela lolo lolo lolo. Nakanisa.'
        ]
      },
      helpful: {
        headlines: [
          'Tondela lolo lolo lolo. Nakanisa.',
          'Tukanyeleko',
          'Tukanyeleko',
          'Tukanyeleko',
          'Moyo, OpenAmer munda muntu'
        ],
        bodies: [
          'Tondela repo, run tests, fix bug, draft PR. Nakanisa.',
          'Tondela fayili, paste error, describe build. Nakanisa.',
          'Tondela review diff, run test suite, explain function. Tondela.',
          'Nakanisa fayili, run commands, search web, walk through bugs. Tondela.',
          'Tondela repo path or question. Nakanisa.'
        ]
      },
      hype: {
        headlines: [
          'TUSHIKENGOOOO! TUDI KUTUMINA!',
          'OPENAMER ADI ONLINE. TUTANGILE.',
          "Session wa mpushu, W's bia mupatala",
          'TUDI MUNDA MUNTU',
          'Ndi munda muntu. Munda muntu. Munda muntu.'
        ],
        bodies: [
          'Tula bug, repo, anyi feature ya mupatala - NDI MUNDA MUNTU. Diff ya mupatala. Tests bia mupatala. LELU.',
          'Pesa bintu udi kulomba ne umona. Fayilu, tests, PRs - tudi kulela hashi lelu, munyume.',
          'Pesa bug ya mupatala. Ndi kukufila, kulongola, kala, ne commit. TUSHIKENGO.',
          'Lomba bintu. Ndi kukufila munda fayilu, kulongola tests, ne commit ya mupatala. Go go go.',
          'Typo ya mupatala anyi refactor ya mupatala - hashi nshila. Ndi kutumina code ya mupatala lelu. Lomba bintu ne TUSHIKENGO.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndi munda muntu kukufila! (^_^)',
          'openamer-chan munda muntu! <3',
          'tushike code tushiku!! :3',
          'ndi kulomba dilanshi dyanyi~',
          'ndi munda muntu ne disanka! (>.<)'
        ],
        bodies: [
          'tula bug anyi fayilu path ne ndi kukufila munda muntu. tests, diffs, PRs - bonso ne lubanza! *sparkle*',
          'lomba bintu udi kushika! ndi kukufila refactors, helpers, ne repo ya mupatala (>w<)',
          'tula error, dilanshi, anyi folder. ndi kukufila ne disanka ne commit message ya mupatala!',
          'bintu bimue bimue, munda muntu! ndi kukala tests, kulongola fayilu, ne kukufila repo ya mupatala <3',
          'lomba moyo anyi tula stack trace! hashi bintu bia mupatala, hashi repo ya mupatala. tushike munda muntu!'
        ]
      },
      noir: {
        headlines: [
          'Repo inkoka, butuku bwa mpala',
          'Cursor udi kukala. Ndi kukala.',
          'OpenAmer. Mukunshika code.',
          'Butuku bwa mupatala, prompt ya mpushu',
          'Hashi case ya mupatala'
        ],
        bodies: [
          'Lomba bintu biadi mupatala. Ndi kukufila fayilu, kunshika, ne kufila diff butuku.',
          'Udi ne bug. Ndi ne lubanza ne terminal. Lomba case ne ndi kukufila.',
          'Tula stack trace, fayilu, ne alibi. Ndi kukufila munda muntu ne nsoni.',
          'Bug yonso udi ne nshila. Pesa repo ne dilanshi - ndi kukufila, kulongola, ne kufungula fayilu.',
          'Typo, segfault, anyi architecture ya mupatala - pesa keys. Ndi kukufila tests ya mupatala.'
        ]
      },
      philosopher: {
        headlines: [
          'Kukoda edi kukufila. Lomba.',
          'Cursor udi kukala, muntu udi munda',
          'Shika ne dilanshi dimue',
          'Lomba code, ne ula',
          'Repo ya mupatala hashi ya kukala'
        ],
        bodies: [
          'Dilanshi diadi munda muntu? Lomba, ne tushike munda muntu, nshila yanyi, ne solution yanyi.',
          'Bug yonso edi dilanshi. Pesa dyanyi; ndi kukufila, kulongola, ne kufila answer - ne patch.',
          'Udi kulomba kushika, anyi kumanya? Ndi kukufila munda muntu, kulongola, ne kukala tests.',
          'Ileja mpiko udi ulonda. Ndi ulondelela mu mafisye, mu ba test ne mu mikanda, ne kulombola bi nadi mona mu njila.',
          'Kutuma nzila, nshindano, anyi mibeko. Nkebeja lungenyi, nshinkila muntu, kadi nlandikila mpu muntu.'
        ]
      },
      pirate: {
        headlines: [
          'Mbote! Ndi mushindu kuya mu repo',
          'OpenAmer adi ku mupatala, arrr',
          'Kadi mpu muntu, kapiteni?',
          'Tushike, keyboard adi mushindu',
          'Yo ho! Ndi mupatala mpu mibeko'
        ],
        bodies: [
          'Yamba mpu muntu - bug, feature, anyi test ya mabi - nkebeja, mwana muntu. Diffs mpu muntu.',
          'Tshina mpu muntu ku charts (code) kadi nshinkila muntu, nshinkila cannons (tests), nshinkila PR ya muntu.',
          'Tshina error anyi plan, mwana muntu. Nkebeja stack trace kadi nshinkila muntu: tests ya muntu.',
          'Yamba mpu muntu ku X. Ntense, nshinkila, kadi ncommit ne mibeko ya muntu, arrr.',
          'Tshina bug, nzila ya repo, anyi lungenyi. Ntense docs kadi nshinkila code ya muntu.'
        ]
      },
      shakespeare: {
        headlines: [
          'Senga, mpu muntu udi naye?',
          'Hark! OpenAmer udi ne mudibu wa kulama',
          'Lumu luya ku repository wenu?',
          'Banda ludi ne mu mutu, cursor udi ulambula',
          'Loba, nkuenze'
        ],
        bodies: [
          'Loba ku tshilema tshiku, file wenu, test wenu wa busowele, nkuenzekele mu bupole bwa musomi ne diff wa bushuwa.',
          'Tanga code udi ukuvutisha. Nkuisome, nkuibulule, ne nkupe patch muimpe, isangane.',
          'Pesha stack trace wenu nansha lukete lwenu. Nkulute mu mafile, nkuenze ma test, ne nkuambe mu mvese isalaka bwino.',
          'Tshipa tshidi utangila, bwana nansha mama. Nkulongolola bitambi byenu, ne nkuushe bilema mu bufumu.',
          'Mushindu umo wa kusua ukumbane. Nkusoma, nkuandulula, nkucommit—ne kushiya lufundo lwenu ludi lutalala.'
        ]
      },
      surfer: {
        headlines: [
          'Yo mulunda, mulimo udi tshinyi?',
          'Mawimbi adi malenga, ndi ne bukokeshi bwa kuandika code',
          'Ndi ne kushikama pa prompt',
          'Ndi na mulenga wa kukukwasha, ndeko',
          'Maji matumbuka, kursor ilangala'
        ],
        bodies: [
          'Beka file, bug, stack trace ya bunene - ndi kumalanga. Diff mipya, tests ntoke, kabuli kufwa.',
          'Beka path ya repo yobe nansha bug ikukusansya. Tukalowa, tulemba, tukapuka. Kyapwa.',
          'Njila mutima: feature, refactor, hotfix. Ndi kukimba tests, kutumina patch, ne kukala mwanya, ndeko.',
          'Bug munene? Typo mwipi? Kulemba byonse? Longola. Ami ndi kusala code; obe ikala na commits ya kitoko.',
          'Tumbula dijina dia mudimu, twenda. Ndi kusoma, kuhindula, kukimba, ne kuleka commit mwenda kukila patrol wa makya.'
        ]
      },
      teacher: {
        headlines: [
          'Kilasi kyatandika',
          'Tusoma kinyi lelo?',
          'Ndi wakulongolola',
          'Ndeta lupetulo',
          'Tutandike na mabwanza'
        ],
        bodies: [
          'Ipusha pa fayile yonse, dilongwa, nansha lubi. Ndakusapula sababu, te kufutula pe, ne ndakulanga kilesho kya kufanya.',
          'Komeka kode ya kutala, lubi lwa kukeba, nansha dilongwa dya kufungula. Ndakukulungula mu mizila ne mizila.',
          'Sapula mukabo. Ndakulupasanya mu bipindi, ndakusapula kibindi ne kibindi, ne ndakukuleka ufutule mukabo ukunze mweka.',
          'Tukatanga kode pamo, tukakaba muzula wa lubi, ne tukatunga mwalolo wa mu mutwe wakubwelela kumwingila kipindi kikunze.',
          'Lumbula mutwe wa maloba nansha komeka kipande. Tukakusapula, tukakulanga bilesho mu maloba, ne tukakupesha bipusho bya kulongela.'
        ]
      },
      technical: {
        headlines: [
          'Shell yatulwa. Tulindile mabalongwa.',
          'Agent loop yapuma',
          'Yilongelwe kutuma',
          'Stdin yafunguka',
          'Bikomo byatendekwa'
        ],
        bodies: [
          'Pesa nzila ya repo, test yalubuka, nansha stack trace. Bikomo: fs, git, exec, search, patch, http.',
          'Tuma kipusho kuti bikomo bitumwe. Kilamilama na bifundo bya mafayile mavule, kutenteka test, git ops, ne kutola pa web.',
          'Seka mushindu wa mushindu. Ndi ne mpango, nkuatshisha bintu, ne kuitshisha munda. Logs bidi kuleka; diffs bidi kuleka kumpala kwa kuleka.',
          'Ukuatshisha luoba lwa muntu anyi mibanza ya munda. Mushindu: dia -> mpango -> patch -> test -> raporu.',
          'filesystem, terminal, git, browser, search. Landuashila muntu muntu; ndi ne diffs ne test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu nudi mushindu wa kuambuluisha!',
          'openamer-san udi mu kuitshisha',
          '*nduanda ya keyboard ya muntu*',
          'tushike kuleka bintu togedda!',
          'ndi mu kuitshisha munda webe!'
        ],
        bodies: [
          'tshika fiwe ya buggo anyi goal~ ndi ne dia, patch, ne test, anyi ne pawprints pa diff owo',
          'landuashila mushindu, ata muntu muntu~ ndi ne commits ya kuleka ne refactors ya muntu, nyuu~',
          'tshika ewwor message webe here! ndi ne kupeta, kuleka, ne kuleka test suite ya kuleka owo',
          'peta repo path anyi buggo ne ndi ne kuleka uwu. gwr pa code mubi, kind ku webe~',
          'Ntshinyi, ndi muenza mikeshi, ndi muhindula mafayili, ne ndi mufungula PR ya kutangila. Mpange memezi, muninga uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tudi tuya kusamisha tshinyi lelo?',
        'Tshiudi utangila tshinyi?',
        'OpenAmer afwaninwe kutala tshinyi?',
        'Tudi tupange tshinyi kumpala?',
        'Tshinyi tshidi tshilomba dikebi?'
      ],
      bodies: [
        'Tuma tshilema, tshisamba, mulango, anyi mudima wa tshiloto. Ndi talala mu repo ne kutekula tshilonda tshidi tshikumbana.',
        'Eta kode, kibukiso, anyi tshintu tshidi tshikukakisha. Ndi mudiolola kumpala kua kuenza tshintu.',
        'Tuma mudimu, nzila idi idi kumbuka, anyi mulango wa pampanda. Ndi kukwasha kuutshintulula kuenza.',
        'Eta tshilema, tshilombe, anyi fayili. Ndi talala kumpala ne kutuala ku tshilonda tshidi tshikumbana.',
        'Tuma bidi bidi bikulengeja. Ndi kukwasha kubilongolola mu mulango anyi mu kulungulula.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode udi mu mudimu. Tufwaninwe kuenza tshinyi?',
        'Ki ufuna ${label} OpenAmer ku lola?',
        'Mode ya ${label} ebele.',
        'Ki ${label} OpenAmer ufuna ku kolesha?',
        'Twe ufuna ku tangila ku wapi?'
      ],
      bodies: [
        'Tumila mulunda, fayili, wenye disanka dia kwanza. Nkeke nkolesha luwilu lwawe lwa konfigura ne nkobela mulunda mu repo iyi.',
        'Kweta bukata wenye kudi kudikila. Nkeke nshintula ku personalite yawe ya konfigura.',
        'Tumila kabusu, fayili, wenye disanka. Nkeke nkelengela personalite yawe ya konfigura.',
        'Kweta mulunda kano. Nkeke nkobela mulunda mu repo.',
        'Mpa bukata ne nkeke nkolesha mu mode ya ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fayi',
    view: 'Mona',
    agent: 'Mufanyi',
    help: 'Musa',
    newSession: 'Seshyu ya mushindu',
    settings: 'Mishindilu',
    sidebar: 'Kanda ya munda',
    fileBrowser: 'Mona fayi',
    layoutEditor: 'Mubidi wa layout',
    skills: 'Bufundi',
    cron: 'Mishindu ya kuleka',
    profiles: 'Profailo',
    agents: 'Batumwa',
    artifacts: 'Bintu',
    keybinds: 'Mishindu ya keyboard',
    about: 'Kuna OpenAmer',
    search: 'Kusaka',
    language: 'Lulimi',
    theme: 'Munda',
    themeLight: 'Kashu',
    themeDark: 'Munda',
    themeSystem: 'Mukalo'
  }
})
