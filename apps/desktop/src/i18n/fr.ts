import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/fr'

// fr — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fr = defineLocale({
  common: {
    apply: 'Appliquer',
    back: 'Retour',
    save: 'Enregistrer',
    saving: 'Enregistrement…',
    cancel: 'Annuler',
    change: 'Modifier',
    choose: 'Choisir',
    clear: 'Effacer',
    close: 'Fermer',
    collapse: 'Réduire',
    confirm: 'Confirmer',
    connect: 'Connecter',
    connecting: 'Connexion',
    continue: 'Continuer',
    copied: 'Copié',
    copy: 'Copier',
    copyFailed: 'Échec de la copie',
    delete: 'Supprimer',
    docs: 'Documentation',
    done: 'Terminé',
    error: 'Erreur',
    expand: 'Développer',
    failed: 'Échec',
    formatJson: 'Formater JSON',
    free: 'Gratuit',
    loading: 'Chargement…',
    notSet: 'Non défini',
    refresh: 'Actualiser',
    remove: 'Retirer',
    replace: 'Remplacer',
    retry: 'Réessayer',
    run: 'Exécuter',
    send: 'Envoyer',
    set: 'Définir',
    skip: 'Ignorer',
    update: 'Mettre à jour',
    tryHint: term => `Essayez « ${term} »`,
    on: 'Activé',
    off: 'Désactivé'
  },
  fileMenu: {
    revealFinder: 'Afficher dans le Finder',
    revealExplorer: 'Afficher dans l’Explorateur de fichiers',
    revealFileManager: 'Ouvrir le dossier contenant',
    revealInSidebar: 'Afficher dans l’arborescence des fichiers',
    copyPath: 'Copier le chemin',
    copyRelativePath: 'Copier le chemin relatif',
    rename: 'Renommer…',
    delete: 'Supprimer',
    renameTitle: 'Renommer',
    renameLabel: 'Nouveau nom',
    deleteTitle: name => `Supprimer ${name} ?`,
    deleteBody: 'Il sera déplacé vers la Corbeille — vous pourrez le restaurer depuis celle-ci.',
    pathCopied: 'Chemin copié'
  },
  boot: {
    ready: 'OpenAmer Desktop est prêt',
    desktopBootFailedWithMessage: message => `Échec du démarrage du bureau : ${message}`,
    steps: {
      connectingGateway: 'Connexion à la passerelle du bureau',
      loadingSettings: 'Chargement des paramètres OpenAmer',
      loadingSessions: 'Chargement des sessions récentes',
      startingDesktopConnection: 'Démarrage de la connexion bureau',
      startingOpenAmerDesktop: 'Démarrage d’OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Le processus OpenAmer en arrière-plan s’est terminé.',
      backgroundExitedDuringStartup: 'Le processus OpenAmer en arrière-plan s’est terminé pendant le démarrage.',
      backendStopped: 'Le backend s’est arrêté',
      desktopBootFailed: 'Échec du démarrage du bureau',
      gatewayConnectionLost: 'Connexion à la passerelle perdue',
      gatewaySignInRequired: 'Connexion à la passerelle requise',
      ipcBridgeUnavailable: 'Le pont IPC du bureau n’est pas disponible.'
    },
    failure: {
      title: 'OpenAmer n’a pas pu démarrer',
      description:
        'La passerelle en arrière-plan n’a pas démarré. Essayez l’une des étapes de récupération ci-dessous. Rien ici ne supprime vos conversations ni vos paramètres.',
      remoteTitle: 'Connexion à la passerelle distante requise',
      remoteDescription:
        'Votre session de passerelle distante a expiré. Reconnectez-vous pour rétablir la connexion. Rien ici ne supprime vos conversations ni vos paramètres.',
      retry: 'Réessayer',
      repairInstall: 'Réparer l’installation',
      useLocalGateway: 'Utiliser la passerelle locale',
      gatewaySettings: 'Paramètres de la passerelle',
      back: 'Retour',
      openLogs: 'Ouvrir les journaux',
      repairHint: 'La réparation relance l’installateur et peut prendre quelques minutes sur une machine neuve.',
      remoteSignInHint: signInLabel =>
        `Déconnecte la session enregistrée du navigateur distant, puis ouvre ${signInLabel}. Utilisez « Utiliser la passerelle locale » pour revenir au backend intégré.`,
      signOutAndSignIn: 'Se déconnecter et se connecter',
      remoteFailureHint:
        'Vérifiez l’URL et la connexion dans les paramètres de la passerelle, ou passez en passerelle locale.',
      hideRecentLogs: 'Masquer les journaux récents',
      showRecentLogs: 'Afficher les journaux récents',
      signedInTitle: 'Connecté',
      signedInMessage: 'Reconnexion à la passerelle distante…',
      signInIncompleteTitle: 'Connexion incomplète',
      signInIncompleteMessage: 'La fenêtre de connexion s’est fermée avant la fin de l’authentification.',
      signInFailed: 'Échec de la connexion',
      signInToRemoteGateway: 'Se connecter à la passerelle distante',
      signInWithProvider: provider => `Se connecter avec ${provider}`,
      identityProvider: 'votre fournisseur d’identité'
    }
  },
  notifications: {
    region: 'Notifications',
    hide: 'Masquer',
    show: 'Afficher',
    more: count => `${count} de plus ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Tout effacer',
    dismiss: 'Ignorer la notification',
    details: 'Détails',
    copyDetail: 'Copier le détail',
    copyDetailFailed: 'Impossible de copier le détail de la notification',
    backendOutOfDateTitle: 'Backend obsolète',
    backendOutOfDateMessage:
      'Votre backend OpenAmer est plus ancien que cette version du bureau et peut ne pas fonctionner correctement. Mettez-les à jour pour les aligner.',
    installMethodUnsupportedTitle: 'Méthode d’installation non prise en charge',
    updateOpenAmer: 'Mettre à jour OpenAmer',
    updateReadyTitle: 'Mise à jour prête',
    updateReadyMessage: count =>
      `${count} nouvelle ${count === 1 ? 'modification' : 'modifications'} disponible.`,
    seeWhatsNew: 'Voir les nouveautés',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT nécessite ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs a rejeté la clé API (401).',
      gatewayAuthFailed: 'Échec d’authentification de la passerelle — vérifiez votre API_SERVER_KEY.',
      methodNotAllowed:
        'Le backend du bureau a rejeté cette requête (405 Method Not Allowed). Essayez de redémarrer OpenAmer Desktop.',
      microphonePermission: 'L’autorisation du microphone a été refusée.',
      openaiRejectedApiKey: 'OpenAI a rejeté la clé API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a rejeté la clé API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS nécessite VOICE_TOOLS_OPENAI_KEY ou OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configurez la voix vers texte pour utiliser le mode vocal.',
      couldNotStartSession: 'Impossible de démarrer la session vocale',
      microphoneAccessDenied: 'Accès au microphone refusé.',
      microphoneConstraintsUnsupported: 'Les contraintes de microphone ne sont pas prises en charge par cet appareil.',
      microphoneFailed: 'Échec du microphone',
      microphoneInUse: 'Le microphone est déjà utilisé par une autre application.',
      microphonePermissionDenied: 'L’autorisation du microphone a été refusée.',
      microphoneStartFailed: 'Impossible de démarrer l’enregistrement du microphone.',
      microphoneUnsupported: 'Cet environnement ne prend pas en charge l’enregistrement du microphone.',
      noMicrophone: 'Aucun microphone n’a été trouvé.',
      noSpeechDetected: 'Aucune parole détectée',
      playbackFailed: 'Échec de la lecture vocale',
      recordingFailed: 'Échec de l’enregistrement vocal',
      transcriptionFailed: 'Échec de la transcription vocale',
      transcriptionUnavailable: 'La transcription vocale n’est pas encore disponible.',
      tryRecordingAgain: 'Essayez d’enregistrer à nouveau.',
      unavailable: 'Voix indisponible'
    },
    native: {
      approvalTitle: 'Approbation requise',
      approveAction: 'Approuver',
      rejectAction: 'Rejeter',
      inputTitle: 'Saisie requise',
      inputBody: 'OpenAmer attend votre réponse.',
      turnDoneTitle: 'OpenAmer a terminé',
      turnDoneBody: 'La réponse est prête.',
      turnErrorTitle: 'Le tour a échoué',
      backgroundDoneTitle: 'Tâche en arrière-plan terminée',
      backgroundFailedTitle: 'La tâche en arrière-plan a échoué',
      creditsTitle: 'Crédits'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendu logiciel actif — affichage distant détecté (${reason}). L'accélération GPU est désactivée pour éviter le scintillement.`
  },
  billingBlock: {
    titleOpenamer: 'Plus de crédits OpenAmer',
    titleProvider: provider => `Plus de crédits — ${provider}`,
    fallbackMessage: 'Votre compte n’a plus de crédits. Ajoutez des crédits pour continuer.',
    openBilling: 'Ouvrir la facturation',
    addCredits: 'Ajouter des crédits',
    dismiss: 'Ignorer'
  },
  titlebar: {
    hideSidebar: 'Masquer la barre latérale',
    showSidebar: 'Afficher la barre latérale',
    search: 'Rechercher',
    searchTitle: 'Rechercher sessions, vues et actions',
    swapSidebarSides: 'Changer le côté de la barre latérale',
    swapSidebarSidesTitle: 'Échanger les côtés des sessions et de l’explorateur de fichiers',
    hideRightSidebar: 'Masquer la barre latérale droite',
    showRightSidebar: 'Afficher la barre latérale droite',
    muteHaptics: 'Couper le retour haptique',
    unmuteHaptics: 'Activer le retour haptique',
    openSettings: 'Ouvrir les paramètres',
    openStarmap: 'Ouvrir le graphe de mémoire',
    openKeybinds: 'Raccourcis clavier',
    layoutEditor: 'Éditeur de disposition',
    layoutEditorTitle: 'Éditeur de disposition — Cmd/Ctrl+clic réinitialise la disposition',
    minimize: 'Réduire',
    maximize: 'Agrandir',
    closeWindow: 'Fermer'
  },
  keybinds: {
    title: 'Raccourcis clavier',
    subtitle: open => `Cliquez sur un raccourci pour le réassigner · ${open} rouvre ce panneau.`,
    search: 'Rechercher des raccourcis…',
    rebind: 'Réassigner',
    reset: 'Rétablir par défaut',
    resetAll: 'Tout rétablir',
    pressKey: 'Appuyez sur une touche…',
    set: 'définir',
    conflictWith: label => `Aussi assigné à “${label}”`,
    categories: {
      composer: 'Compositeur',
      profiles: 'Profils',
      session: 'Session',
      navigation: 'Navigation',
      view: 'Affichage'
    },
    actions: {
      'keybinds.openPanel': 'Ouvrir les raccourcis clavier',
      'nav.commandPalette': 'Ouvrir la palette de commandes',
      'nav.commandCenter': 'Ouvrir le centre de commandes',
      'nav.settings': 'Ouvrir les paramètres',
      'nav.profiles': 'Ouvrir les profils',
      'nav.skills': 'Ouvrir les compétences',
      'nav.messaging': 'Ouvrir la messagerie',
      'nav.artifacts': 'Ouvrir les artefacts',
      'nav.cron': 'Ouvrir les tâches planifiées',
      'nav.agents': 'Ouvrir les agents',
      'session.new': 'Nouvelle session',
      'session.newTab': 'Nouvel onglet de session',
      'session.newWindow': 'Nouvelle fenêtre',
      'session.next': 'Session suivante',
      'session.prev': 'Session précédente',
      'session.slot.1': 'Basculer vers la session récente 1',
      'session.slot.2': 'Basculer vers la session récente 2',
      'session.slot.3': 'Basculer vers la session récente 3',
      'session.slot.4': 'Basculer vers la session récente 4',
      'session.slot.5': 'Basculer vers la session récente 5',
      'session.slot.6': 'Basculer vers la session récente 6',
      'session.slot.7': 'Basculer vers la session récente 7',
      'session.slot.8': 'Basculer vers la session récente 8',
      'session.slot.9': 'Basculer vers la session récente 9',
      'session.focusSearch': 'Rechercher des sessions',
      'session.togglePin': 'Épingler / détacher la session actuelle',
      'workspace.newWorktree': 'Nouveau worktree',
      'composer.focus': 'Focus sur le compositeur',
      'composer.modelPicker': 'Ouvrir le sélecteur de modèle',
      'composer.voice': 'Démarrer / arrêter la conversation vocale',
      'view.toggleSidebar': 'Afficher/masquer la barre latérale des sessions',
      'view.toggleRightSidebar': 'Afficher/masquer le navigateur de fichiers',
      'view.toggleReview': 'Afficher/masquer le volet de révision',
      'view.showFiles': 'Afficher le navigateur de fichiers',
      'view.showTerminal': 'Basculer le terminal',
      'view.newTerminal': 'Nouveau terminal',
      'view.nextTerminal': 'Terminal suivant',
      'view.prevTerminal': 'Terminal précédent',
      'view.closeTerminal': 'Fermer le terminal',
      'view.terminalSelection': 'Envoyer la sélection du terminal au compositeur',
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
      'composer.newline': 'Insérer un saut de ligne',
      'composer.steer': 'Diriger le tour en cours',
      'composer.queue': "Mettre en file d'attente",
      'composer.sendQueued': 'Envoyer le tour suivant en file',
      'composer.mention': 'Référencer fichiers, dossiers, URLs',
      'composer.slash': 'Palette de commandes slash',
      'composer.help': 'Aide rapide',
      'composer.history': 'Parcourir popover / historique',
      'composer.cancel': "Fermer popover · annuler l'exécution"
    }
  },
  language: {
    label: 'Langue',
    description: 'Choisissez la langue de l’interface du bureau.',
    saving: 'Enregistrement de la langue…',
    saveError: 'Échec de la mise à jour de la langue',
    switchTo: 'Changer de langue',
    searchPlaceholder: 'Rechercher des langues…',
    noResults: 'Aucune langue trouvée'
  },
  settings: {
    closeSettings: 'Fermer les paramètres',
    exportConfig: 'Exporter la configuration',
    importConfig: 'Importer la configuration',
    resetToDefaults: 'Rétablir les valeurs par défaut',
    resetConfirm: 'Rétablir tous les paramètres aux valeurs par défaut d’OpenAmer ?',
    exportFailed: 'Échec de l’exportation',
    resetFailed: 'Échec de la réinitialisation',
    nav: {
      providers: 'Fournisseurs',
      providerAccounts: 'Comptes',
      providerApiKeys: 'Clés API',
      providerCustomEndpoints: 'Endpoints personnalisés',
      gateway: 'Passerelle',
      apiKeys: 'Outils et Clés',
      keybinds: 'Raccourcis clavier',
      keysTools: 'Outils',
      keysSettings: 'Paramètres',
      mcp: 'MCP',
      archivedChats: 'Conversations archivées',
      about: 'À propos',
      billing: 'Facturation',
      notifications: 'Notifications',
      plugins: 'Extensions',
      groups: {
        chat: 'Chat et réponses',
        connect: 'Accès et clés',
        behavior: 'Comportement',
        surface: 'Interface',
        system: 'Système'
      },
      appearanceViews: {
        display: 'Affichage',
        language: 'Langue',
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
      title: 'Plugins de bureau',
      blurb:
        "Extensions d'interface chargées dans cette application — intégrées à la build, ou déposées dans le dossier desktop-plugins (y compris celles écrites par OpenAmer). Les désactiver décharge un plugin en direct et persiste après redémarrage.",
      count: n => `${n} installé`,
      openFolder: 'Ouvrir le dossier des plugins',
      rescan: 'Re-scanner',
      reveal: 'Afficher dans le gestionnaire de fichiers',
      enable: 'Activer',
      disable: 'Désactiver',
      failed: 'Échec',
      empty: 'Aucun plugin de bureau installé.',
      kinds: {
        bundled: 'Intégré',
        disk: 'Sur le disque',
        runtime: 'Exécution'
      },
      manage: "Gérer les plugins d'agent"
    },
    notifications: {
      title: 'Notifications',
      intro:
        "Notifications de bureau natives, distinctes des toasts de l'application. Elles sont locales à l'appareil — chaque ordinateur conserve ses propres réglages.",
      enableAll: 'Activer les notifications',
      enableAllDesc: 'Interrupteur principal. Désactivez-le pour couper toutes les notifications ci-dessous.',
      focusedHint: 'Les alertes de fin ne se déclenchent que quand OpenAmer est en arrière-plan.',
      kinds: {
        approval: {
          label: 'Approbation requise',
          description: 'Une commande attend votre approbation ou votre rejet.'
        },
        input: {
          label: 'Saisie requise',
          description: "OpenAmer a posé une question ou a besoin d'un mot de passe ou d'un secret."
        },
        turnDone: {
          label: 'Réponse prête',
          description: "Un tour s'est terminé pendant que OpenAmer était en arrière-plan."
        },
        turnError: {
          label: 'Tour échoué',
          description: "Un tour s'est terminé avec une erreur."
        },
        backgroundDone: {
          label: "Tâche d'arrière-plan terminée",
          description: "Une commande de terminal en arrière-plan s'est terminée."
        },
        credits: {
          label: 'Alertes de crédit',
          description: "L'accès au crédit est mis en pause ou rétabli."
        }
      },
      test: 'Envoyer une notification de test',
      testTitle: 'OpenAmer',
      testBody: 'Les notifications fonctionnent.',
      testSent:
        "Test envoyé. Si rien n'apparaît, vérifiez les autorisations de notification de l'OS et le mode Focus/Ne pas déranger.",
      testUnsupported: 'Ce système ne prend pas en charge les notifications natives.',
      completionSoundTitle: 'Son de fin',
      completionSoundDesc: "Joué à la fin du tour d'un agent. Choisissez un préréglage et prévisualisez-le ici.",
      completionSoundPreview: 'Aperçu'
    },
    sections: {
      model: 'Modèle',
      chat: 'Discussion',
      appearance: 'Apparence',
      workspace: 'Espace de travail',
      safety: 'Sécurité',
      memory: 'Mémoire et Contexte',
      voice: 'Voix',
      advanced: 'Avancé'
    },
    searchPlaceholder: {
      about: "À propos d'OpenAmer Desktop",
      config: 'Rechercher les paramètres...',
      gateway: 'Connexion à la passerelle...',
      keys: 'Rechercher les clés API...',
      mcp: 'Rechercher les serveurs MCP...',
      sessions: 'Rechercher les sessions archivées...'
    },
    modeOptions: {
      light: {
        label: 'Clair',
        description: 'Surfaces lumineuses'
      },
      dark: {
        label: 'Sombre',
        description: 'Espace à faible éblouissement'
      },
      system: {
        label: 'Système',
        description: 'Suivre l’apparence du système'
      }
    },
    appearance: {
      title: 'Apparence',
      intro:
        'Ce sont des préférences d’affichage réservées au bureau. Le mode contrôle la luminosité ; le thème contrôle la palette d’accents et le style de conversation.',
      colorMode: 'Mode de couleur',
      colorModeDesc: 'Choisissez un mode fixe ou laissez OpenAmer suivre les paramètres de votre système.',
      toolViewTitle: 'Affichage des appels d’outils',
      toolViewDesc: 'Produit masque les données brutes des outils ; Technique affiche les entrées/sorties complètes.',
      uiScaleTitle: 'Échelle de l’interface',
      uiScaleDesc: (percent: number) =>
        `Met à l’échelle le texte et les contrôles dans toute l’application. Cmd/Ctrl avec +, - et 0 fonctionne aussi. Actuel : ${percent} %.`,
      translucencyTitle: 'Translucidité de la fenêtre',
      translucencyDesc: 'Voyez votre bureau à travers toute la fenêtre. macOS et Windows uniquement.',
      backdropTitle: 'Arrière-plan de conversation',
      backdropDesc: 'La discrète image de statue derrière la conversation.',
      embedsTitle: 'Contenus intégrés',
      embedsDesc:
        'Les aperçus se chargent depuis des sites tiers (YouTube, X, …). Demander affiche un espace réservé jusqu’à autorisation de chacun ; Toujours les charge automatiquement ; Désactivé conserve les simples liens.',
      embedsAsk: 'Demander',
      embedsAlways: 'Toujours',
      embedsOff: 'Désactivé',
      embedsReset: (count: number) => `Réinitialisation ${count} autorisée ${count === 1 ? 'service' : 'services'}`,
      product: 'Produit',
      productDesc: 'Activité des outils conviviale avec des résumés concis.',
      technical: 'Technique',
      technicalDesc: 'Inclut les arguments/résultats bruts et les détails de bas niveau.',
      themeTitle: 'Thème',
      themeDesc: 'Palettes du bureau uniquement. Le mode sélectionné s’applique par-dessus.',
      themeProfileNote: profile => `Enregistré pour le profil ${profile} — chaque profil garde son propre thème.`,
      installTitle: 'Installer depuis VS Code',
      installDesc:
        'Collez un identifiant d’extension Marketplace (ex. dracula-theme.theme-dracula) pour convertir son thème de couleurs en palette de bureau.',
      installPlaceholder: 'éditeur.extension',
      installButton: 'Installer',
      installing: 'Installation…',
      installError: 'Impossible d’installer ce thème.',
      installed: name => `« ${name} » installé.`,
      removeTheme: 'Retirer le thème',
      importedBadge: 'Importé',
      pet: {
        title: 'Animal',
        intro:
          "Adoptez une mascotte animée petdex qui flotte au-dessus de l'application et réagit à ce que fait OpenAmer — court pendant l'exécution des outils, fête la réussite, boude en cas d'erreur.",
        restartHint:
          "Les animaux nécessitent un redémarrage rapide — l'application en cours a démarré avant l'ajout de cette fonctionnalité. Quittez et rouvrez OpenAmer, puis revenez ici.",
        on: 'Activé',
        off: 'Désactivé',
        scaleTitle: 'Taille',
        scaleDesc: "Redimensionnez la mascotte flottante. S'applique partout instantanément.",
        roamTitle: 'Errer',
        roamDesc: "Laissez l'animal se déplacer dans la fenêtre tout seul quand il est inactif.",
        chooseTitle: 'Choisir un animal',
        chooseDesc: "Le choisir l'installe (si nécessaire) et l'active.",
        searchPlaceholder: 'Rechercher des animaux…',
        unreachable: "Impossible d'accéder à la galerie Petdex. Vérifiez votre connexion et rouvrez cette page.",
        noMatch: query => `Aucun animal ne correspond à "${query}".`,
        installedTag: 'installé',
        generatedTag: 'Généré',
        countCapped: (cap, total) => `Affichage de ${cap} sur ${total} — tapez pour affiner.`,
        count: n => `${n} ${n === 1 ? 'animal' : 'animaux'}.`,
        uninstall: name => `Désinstaller ${name}`,
        delete: name => `Supprimer ${name}`,
        deleteTitle: name => `Supprimer ${name} ?`,
        deleteBody: 'Cela supprime définitivement l’animal — il ne peut pas être réinstallé.',
        deleteConfirm: 'Supprimer',
        rename: name => `Renommer ${name}`,
        renameTitle: 'Renommer l’animal',
        renamePlaceholder: 'Nommez votre animal',
        renameSave: 'Enregistrer',
        exportPet: name => `Exporter ${name}`,
        adoptFailed: slug => `Impossible d’adopter ${slug}`,
        uninstallFailed: slug => `Impossible de désinstaller ${slug}`,
        renameFailed: slug => `Impossible de renommer ${slug}`,
        exportFailed: slug => `Impossible d’exporter ${slug}`,
        noneAvailable: 'Aucun animal à activer pour le moment.',
        turnOnFailed: "Impossible d'activer l'animal.",
        turnOffFailed: "Impossible de désactiver l'animal."
      },
      themeDescriptions: {
        cyberpunk: 'Vert néon sur noir — terminal matrix',
        ember: 'Cramson chaud et bronze — ambiance forge',
        midnight: 'Bleu-violet profond avec accents froids',
        mono: 'Gris épuré — minimal et concentré',
        openamer: 'Neutres vitrés avec accents bleus OpenAmer',
        'openamer-2026': 'Gris neutres, actions quasi noires, composeur en pilule — la norme 2026',
        slate: 'Bleu ardoise froid — thème développeur concentré'
      },
      themeSearchPlaceholder: 'Recherchez vos thèmes ou le VS Code Marketplace…',
      themeMarketplaceTag: 'Depuis le VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Bureau',
      version: value => `Version ${value}`,
      versionUnavailable: 'Version indisponible',
      updates: 'Mises à jour',
      checkNow: 'Vérifier maintenant',
      checking: 'Vérification…',
      seeWhatsNew: 'Voir les nouveautés',
      updateNow: 'Mettre à jour maintenant',
      releaseNotes: 'Notes de version',
      onLatest: 'Vous êtes à jour.',
      installing: "Une mise à jour est en cours d'installation.",
      cantUpdate: "Cette version ne peut pas se mettre à jour depuis l'application.",
      cantReach: 'Impossible de joindre le serveur de mise à jour.',
      tapCheck: 'Appuyez sur « Vérifier maintenant » pour rechercher des mises à jour.',
      updateReady: count =>
        `Une nouvelle mise à jour est prête (${count} ${count === 1 ? 'modification' : 'modifications'} incluse).`,
      lastChecked: age => `Dernière vérification ${age}`,
      justNowSuffix: " · à l'instant",
      automaticUpdates: 'Mises à jour automatiques',
      automaticUpdatesDesc:
        "OpenAmer vérifie automatiquement les mises à jour en arrière-plan et vous prévient lorsqu'une est prête.",
      branchCommit: (branch, commit) => `Branche ${branch} · Commit ${commit}`,
      never: 'jamais',
      justNow: "à l'instant",
      minAgo: count => `il y a ${count} min`,
      hoursAgo: count => `il y a ${count} heures`,
      daysAgo: count => `il y a ${count} jours`
    },
    config: {
      none: 'Aucun',
      noneParen: '(aucun)',
      builtinOnly: 'Intégré uniquement',
      notSet: 'Non défini',
      commaSeparated: 'valeurs séparées par des virgules',
      loading: 'Chargement de la configuration OpenAmer...',
      emptyTitle: 'Rien à configurer',
      emptyDesc: "Cette section n'a aucun paramètre réglable.",
      failedLoad: 'Échec du chargement des paramètres',
      autosaveFailed: "Échec de l'enregistrement automatique",
      imported: 'Configuration importée',
      invalidJson: 'JSON de configuration invalide',
      keepAwakeTitle: "Garder l'ordinateur éveillé",
      keepAwakeDesc:
        "Empêchez cette machine de se mettre en veille pour que les exécutions longues ou nocturnes continuent. L'écran peut toujours s'assombrir."
    },
    credentials: {
      pasteKey: 'Coller la clé',
      pasteLabelKey: label => `Coller la clé ${label}`,
      optional: 'Facultatif',
      enterValueFirst: "Saisissez d'abord une valeur.",
      couldNotSave: "Impossible d'enregistrer l'identifiant.",
      remove: 'Supprimer',
      getKey: 'Obtenir une clé',
      saving: 'Enregistrement'
    },
    envActions: {
      actionsFor: label => `Actions pour ${label}`,
      credentialActions: 'Actions sur les identifiants',
      manageInKeys: 'Gérer dans les clés API',
      docs: 'Documentation',
      hideValue: 'Masquer la valeur',
      revealValue: 'Afficher la valeur',
      replace: 'Remplacer',
      set: 'Définir',
      clear: 'Effacer'
    },
    gateway: {
      loading: 'Chargement des paramètres de la passerelle...',
      unavailableTitle: 'Paramètres de la passerelle indisponibles',
      unavailableDesc: "Le pont IPC du bureau n'expose pas les paramètres de la passerelle.",
      title: 'Connexion à la passerelle',
      envOverride: 'surcharge env',
      intro:
        "OpenAmer Desktop démarre sa propre passerelle locale par défaut. Utilisez une passerelle distante lorsque vous voulez que cette application contrôle un backend OpenAmer déjà en cours d'exécution sur une autre machine ou derrière un proxy de confiance. Choisissez un profil ci-dessous pour lui attribuer son propre hôte distant.",
      appliesTo: "S'applique à",
      allProfiles: 'Tous les profils',
      defaultConnection: 'Connexion par défaut pour chaque profil sans surcharge propre.',
      profileConnection: profile =>
        `Connexion utilisée uniquement lorsque “${profile}” est le profil actif. Choisissez Utiliser la passerelle par défaut pour supprimer sa surcharge.`,
      envOverrideTitle: "Les variables d'environnement contrôlent cette session de bureau.",
      envOverrideDesc:
        'Retirez OPENAMER_DESKTOP_REMOTE_URL et OPENAMER_DESKTOP_REMOTE_TOKEN pour utiliser le paramètre enregistré ci-dessous.',
      modeTitle: 'Mode de connexion',
      localTitle: 'Passerelle locale',
      localDesc:
        "Démarrez un backend OpenAmer privé sur localhost. C'est le mode par défaut et il fonctionne hors ligne.",
      inheritTitle: 'Utiliser la passerelle par défaut',
      inheritDesc: 'Supprimez la surcharge de ce profil et utilisez la connexion par défaut.',
      remoteTitle: 'Passerelle distante',
      remoteDesc: 'Connectez cette interface de bureau à un backend OpenAmer distant.',
      remoteAuthHint:
        "Les passerelles hébergées utilisent OAuth ou un nom d'utilisateur et un mot de passe ; celles auto-hébergées peuvent utiliser un jeton de session.",
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Connectez-vous une fois à OpenAmer Cloud et choisissez parmi les agents de votre compte — aucune URL à coller.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Se connecter à OpenAmer Cloud',
      cloudSignedIn: 'Connecté à OpenAmer Cloud',
      cloudNeedsSignIn: 'Connectez-vous à OpenAmer Cloud pour découvrir les agents de votre compte.',
      cloudSignedInDesc: "Vous êtes connecté. Choisissez un agent ci-dessous ; la session s'actualise automatiquement.",
      cloudAgentsTitle: 'Vos agents',
      cloudOrgPickerTitle: 'Choisir une organisation',
      cloudOrgSelect: 'Sélectionner',
      cloudOrgChange: 'Changer d’organisation',
      cloudOrgRole: role => `Rôle : ${role}`,
      cloudLoadingAgents: 'Chargement de vos agents…',
      cloudNoAgents: {
        before: 'Aucun agent trouvé sur ce compte. Créez-en un dans le ',
        linkText: 'Portail OpenAmer',
        after: ', puis actualisez.'
      },
      cloudRefresh: 'Actualiser',
      cloudConnect: 'Connecter',
      cloudConnecting: 'Connexion…',
      cloudDiscoverFailed: 'Impossible de charger vos agents OpenAmer Cloud',
      cloudConnectFailed: 'Impossible de se connecter à cet agent',
      cloudSignInFailed: 'Échec de connexion à OpenAmer Cloud',
      cloudSignedOutTitle: 'Déconnecté d’OpenAmer Cloud',
      cloudSignedOutMessage: 'Session OpenAmer Cloud effacée.',
      cloudConnectedTitle: 'Connecté',
      cloudConnectedPill: 'Connecté',
      cloudConnectedTo: name => `Connecté à ${name}.`,
      cloudAgentProvisioning: 'Provisionnement…',
      cloudStatusLabel: status => `Statut : ${status}`,
      remoteUrlTitle: 'URL distante',
      remoteUrlDesc:
        'URL de base du backend du tableau de bord distant. Les préfixes de chemin sont pris en charge, par exemple /openamer.',
      probing: 'Vérification du mode d’authentification de cette passerelle…',
      probeError:
        'Impossible de joindre cette passerelle pour l’instant. Vérifiez l’URL — la méthode d’authentification apparaîtra dès qu’elle répondra.',
      signedIn: 'Connecté',
      signIn: 'Se connecter',
      signOut: 'Se déconnecter',
      signInWith: provider => `Se connecter avec ${provider}`,
      authTitle: 'Authentification',
      authSignedInPassword:
        'Cette passerelle utilise un nom d’utilisateur et un mot de passe. Vous êtes connecté ; la session se renouvelle automatiquement.',
      authSignedInOauth:
        'Cette passerelle utilise OAuth. Vous êtes connecté ; la session se renouvelle automatiquement.',
      authNeedsPassword:
        'Cette passerelle utilise un nom d’utilisateur et un mot de passe. Connectez-vous pour autoriser cette application de bureau.',
      authNeedsOauth: provider =>
        `Cette passerelle utilise OAuth. Connectez-vous avec ${provider} pour autoriser cette application de bureau.`,
      tokenTitle: 'Jeton de session',
      tokenDesc:
        'Jeton de session du tableau de bord utilisé pour l’accès REST et WebSocket. Laissez vide pour conserver le jeton enregistré.',
      existingToken: value => `Jeton existant ${value}`,
      savedToken: 'enregistré',
      pasteSessionToken: 'Coller le jeton de session',
      testRemote: 'Tester la connexion distante',
      saveForRestart: 'Enregistrer pour le prochain redémarrage',
      saveAndReconnect: 'Enregistrer et reconnecter',
      diagnostics: 'Diagnostics',
      diagnosticsDesc:
        'Afficher desktop.log dans votre gestionnaire de fichiers — utile si la passerelle ne démarre pas.',
      openLogs: 'Ouvrir les journaux',
      incompleteTitle: 'Passerelle distante incomplète',
      incompleteSignIn: 'Saisissez une URL distante et connectez-vous avant de basculer en distant.',
      incompleteToken: 'Saisissez une URL distante et un jeton de session avant de basculer en distant.',
      incompleteSignInTest: 'Saisissez une URL distante et connectez-vous avant de tester.',
      incompleteTokenTest: 'Saisissez une URL distante et un jeton de session avant de tester.',
      enterUrlFirst: 'Saisissez d’abord une URL distante.',
      restartingTitle: 'Redémarrage de la connexion à la passerelle',
      savedTitle: 'Paramètres de la passerelle enregistrés',
      restartingMessage:
        'OpenAmer Desktop se reconnectera à l’aide des paramètres enregistrés — le shell reste ouvert.',
      savedMessage: 'Enregistré pour le prochain redémarrage.',
      connectedTo: (baseUrl, version) => `Connecté à ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Passerelle distante joignable',
      signedOutTitle: 'Déconnecté',
      signedOutMessage: 'Session de la passerelle distante effacée.',
      failedLoad: 'Échec du chargement des paramètres de la passerelle',
      signInFailed: 'Échec de la connexion',
      signOutFailed: 'Échec de la déconnexion',
      testFailed: 'Échec du test de la passerelle distante',
      applyFailed: "Impossible d'appliquer les paramètres de la passerelle",
      saveFailed: "Impossible d'enregistrer les paramètres de la passerelle",
      sshTitle: 'Se connecter via SSH',
      sshDesc:
        "OpenAmer est lancé sur la machine distante via SSH et tunnelisé vers cette application — rien à démarrer ni à exposer. Nécessite un accès SSH par clé fonctionnel à l'hôte.",
      sshTrustHint:
        "La première clé d'hôte présentée est approuvée et épinglée ; les changements ultérieurs sont refusés.",
      sshHostTitle: 'Hôte',
      sshHostDesc: 'user@host, ou un alias Host de ~/.ssh/config.',
      sshHostPick: 'Sélectionner un hôte…',
      sshHostPickTitle: 'Hôte',
      sshHostPickDesc: 'Un alias Host de ~/.ssh/config, ou Personnalisé pour en saisir un.',
      sshHostCustom: 'Personnalisé (saisie manuelle)…',
      sshUserTitle: 'Utilisateur',
      sshUserDesc: 'Vide = ~/.ssh/config ou votre utilisateur actuel.',
      sshUserPlaceholder: 'depuis ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Vide = 22 ou le port de ~/.ssh/config.',
      sshKeyTitle: "Fichier d'identité",
      sshKeyDesc: 'Chemin de la clé privée. Vide = ssh-agent ou ~/.ssh/config.',
      sshOpenAmerPathTitle: "Chemin d'OpenAmer (facultatif)",
      sshOpenAmerPathDesc: 'Chemin complet du binaire openamer distant. Vide = détection automatique.',
      sshOpenAmerPathPlaceholder: 'détection automatique',
      sshTestConnection: 'Tester SSH',
      sshConnect: 'Se connecter',
      sshButtonsHint: "Enregistrer s'applique au prochain lancement. Se connecter reconnecte maintenant.",
      sshReachable: (host, platform) => `Accessible : ${host} (${platform}) — OpenAmer trouvé`,
      sshIncompleteHost: 'Saisissez un hôte SSH avant de vous connecter.',
      sshErrUnreachable: 'Impossible de joindre cet hôte via SSH. Vérifiez l’hôte, le port et votre réseau.',
      sshErrAuth:
        'Échec de l’authentification SSH. Chargez votre clé dans ssh-agent (ssh-add) ou définissez IdentityFile dans ~/.ssh/config — OpenAmer exécute ssh en mode non interactif.',
      sshErrHostKey:
        'La clé d’hôte a CHANGÉ depuis votre dernière connexion. Vérifiez que c’est attendu, puis exécutez ssh-keygen -R <host> et reconnectez-vous.',
      sshErrNotInstalled:
        'OpenAmer n’est pas installé sur l’hôte distant. Installez-le sur place (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ou définissez le chemin d’OpenAmer.',
      sshErrPlatform:
        'Plateforme distante non prise en charge. Le mode SSH d’OpenAmer Desktop prend en charge les hôtes distants Linux, macOS et Windows.',
      sshErrTimeout: 'Délai de connexion SSH dépassé. L’hôte est peut-être injoignable ou en veille.',
      sshErrUpdateRequired: 'Mettez à jour OpenAmer sur l’hôte distant avant de vous connecter avec Desktop SSH.',
      sshErrUnknown: 'Échec de la connexion SSH.'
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
      nameRequiredMessage: 'Attribuez une clé de configuration à ce serveur MCP.',
      objectRequired: 'La configuration du serveur doit être un objet JSON',
      invalidJson: 'JSON MCP non valide',
      saveFailed: 'Échec de l’enregistrement',
      removeFailed: 'Échec de la suppression',
      gatewayUnavailableTitle: 'Passerelle indisponible',
      gatewayUnavailableMessage: 'Reconnectez la passerelle avant de recharger MCP.',
      reloadedTitle: 'Outils MCP rechargés',
      reloadedMessage: 'Les nouveaux schémas d’outils s’appliquent aux prochains échanges.',
      reloadFailed: 'Échec du rechargement MCP',
      savedTitle: 'Serveur MCP enregistré',
      savedMessage: name => `${name} s'applique après rechargement MCP.`,
      newServer: 'Nouveau serveur',
      reload: 'Recharger MCP',
      reloading: 'Rechargement...',
      emptyTitle: 'Aucun serveur MCP',
      emptyDesc: 'Ajoutez un serveur stdio ou HTTP pour exposer les outils MCP.',
      disabled: 'désactivé',
      editServer: 'Modifier le serveur',
      name: 'Nom',
      serverJson: 'JSON du serveur',
      remove: 'Supprimer',
      saveServer: 'Enregistrer le serveur',
      test: 'Tester la connexion',
      testing: 'Test en cours...',
      testOk: count => `Connecté — ${count} ${count === 1 ? 'outil' : 'outils'} disponible`,
      testFailed: 'Échec de la connexion',
      enableServer: name => `Activer ${name}`,
      disableServer: name => `Désactiver ${name}`,
      serverEnabled: name => `${name} activé — s'applique aux nouvelles sessions.`,
      serverDisabled: name => `${name} désactivé — s'applique aux nouvelles sessions.`,
      toggleFailed: name => `Échec du basculement de ${name}`,
      tabServers: 'Serveurs',
      tabCatalog: 'Catalogue',
      catalogLoading: 'Chargement du catalogue MCP...',
      catalogLoadFailed: 'Échec du chargement du catalogue MCP',
      catalogEmpty: 'Aucune entrée de catalogue disponible.',
      catalogInstalled: 'Installé',
      catalogEnabled: 'Activé',
      catalogNeedsInstall: 'Compilation requise',
      catalogInstall: 'Installer',
      catalogInstalling: 'Installation…',
      catalogInstallStarted: name => `Installation de ${name}… s’appliquera aux nouvelles sessions une fois terminée.`,
      catalogInstallFailed: name => `Échec de l’installation de ${name}`,
      catalogEnvPrompt: name => `${name} nécessite des identifiants`,
      catalogEnvRequired: 'Renseignez les valeurs requises avant l’installation.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} activé`,
      statusConnecting: 'Connexion…',
      statusNeedsAuth: 'Authentification requise',
      statusError: 'Erreur',
      statusOff: 'Désactivé',
      allServers: 'Tous les serveurs',
      authenticatedTitle: 'Authentifié',
      authenticatedMessage: (server, count) => `${server} : ${count} outils`,
      waitingForBrowser: 'En attente du navigateur…',
      authenticate: 'S’authentifier',
      unsavedConnect: 'Non enregistré — enregistrez mcp.json pour vous connecter.',
      enableTool: tool => `Activer ${tool}`,
      disableTool: tool => `Désactiver ${tool}`,
      noOutput: 'Aucune sortie pour le moment.'
    },
    model: {
      loading: 'Chargement de la configuration du modèle…',
      appliesDesc:
        "S'applique aux nouvelles sessions. Utilisez le sélecteur de modèle dans le composeur pour changer à chaud la conversation active.",
      provider: 'Fournisseur',
      model: 'Modèle',
      applying: 'Application…',
      defaultsLabel: 'Par défaut',
      reasoning: 'Raisonnement',
      reasoningOff: 'Désactivé',
      defaultsFailed: "Échec de l'enregistrement des modèles par défaut",
      auxiliaryTitle: 'Modèles auxiliaires',
      resetAllToMain: 'Tout réinitialiser au principal',
      auxiliaryDesc:
        'Les tâches auxiliaires utilisent le modèle principal par défaut. Attribuez un modèle dédié à une tâche pour la remplacer.',
      setToMain: 'Définir sur le principal',
      change: 'Changer',
      autoUseMain: 'auto · utiliser le modèle principal',
      providerDefault: '(par défaut du fournisseur)',
      fallbackAdd: 'Ajouter un secours',
      fallbackEmpty: "Aucun modèle de secours — le modèle par défaut est utilisé sauf en cas d'échec.",
      notInCatalog:
        "n'est pas dans la liste des modèles de ce fournisseur — les appels peuvent basculer vers un secours.",
      tasks: {
        vision: {
          label: 'Vision',
          hint: "Analyse d'images"
        },
        web_extract: {
          label: 'Extraction web',
          hint: 'Résumé de page'
        },
        compression: {
          label: 'Compression',
          hint: 'Compactage du contexte'
        },
        skills_hub: {
          label: 'Hub des compétences',
          hint: 'Recherche de compétences'
        },
        approval: {
          label: 'Approbation',
          hint: 'Auto-approbation intelligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routage des outils MCP'
        },
        title_generation: {
          label: 'Gén. de titres',
          hint: 'Titres de session'
        },
        curator: {
          label: 'Curateur',
          hint: 'Revue d’usage des compétences'
        }
      },
      moaDesc:
        "Configurez des préréglages nommés qui apparaissent comme des modèles sous le fournisseur Mixture of Agents. L'agrégateur est le modèle actif - il exécute chaque étape de la boucle d'outils et la majeure partie du coût d'exécution est facturée à son fournisseur.",
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'tâche' : 'tâches'} (${names}) s'exécute toujours sur ${provider}, et non sur votre modèle principal.`,
      otherProviders: 'autres fournisseurs',
      setDefault: 'Définir par défaut',
      addPreset: 'Ajouter un préréglage',
      addReference: 'Ajouter un modèle de référence',
      aggregator: 'Agrégateur'
    },
    providers: {
      connectAccount: 'Connecter un compte',
      haveApiKey: 'Vous avez plutôt une clé API ?',
      intro:
        'Connectez-vous avec un abonnement — aucune clé API à copier. OpenAmer lance la connexion navigateur pour vous, directement dans l’app.',
      connected: 'Connecté',
      collapse: 'Réduire',
      connectAnother: 'Connecter un autre fournisseur',
      otherProviders: 'Autres fournisseurs',
      disconnect: 'Déconnecter',
      disconnectInTerminal: 'Déconnecter (exécute la commande de suppression dans le terminal)',
      removeConfirm: provider => `Supprimer ${provider} ?`,
      removeExternalGeneric: provider => `${provider} est géré par sa propre CLI — supprimez-le depuis celle-ci.`,
      removeKeyManaged: provider => `${provider} est configuré via une clé API. Supprimez-le dans Clés API.`,
      removeTerminalConfirm: (provider, command) =>
        `Déconnecter ${provider} ? Cela exécute "${command}" dans le terminal pour effacer l’identifiant.`,
      removeTerminalRunning: provider => `Déconnexion de ${provider} en cours dans le terminal…`,
      removedTitle: 'Compte supprimé',
      removedMessage: provider => `${provider} a été supprimé.`,
      failedRemove: provider => `Impossible de supprimer ${provider}`,
      noProviderKeys: 'Aucune clé API de fournisseur disponible.',
      searchKeys: 'Rechercher des fournisseurs…',
      noKeysMatch: 'Aucun fournisseur ne correspond à votre recherche.',
      localEndpoint: {
        title: 'Point de terminaison local / personnalisé',
        description:
          'Dirigez OpenAmer vers n’importe quel point de terminaison compatible OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc.).'
      },
      loading: 'Chargement des fournisseurs...'
    },
    sessions: {
      loading: 'Chargement des sessions archivées…',
      archivedTitle: 'Sessions archivées',
      archivedIntro:
        'Les chats archivés sont masqués dans la barre latérale mais conservent tous leurs messages. Ctrl/⌘-cliquez sur un chat dans la barre latérale pour l’archiver.',
      emptyArchivedTitle: 'Rien d’archivé',
      emptyArchivedDesc: 'Archivez un chat pour le masquer ici.',
      unarchive: 'Désarchiver',
      deletePermanently: 'Supprimer définitivement',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restauré',
      deleteConfirm: title => `Supprimer définitivement « ${title} » ? Cette action est irréversible.`,
      autoArchiveTitle: 'Archiver automatiquement les chats inactifs',
      autoArchiveDesc:
        'Archivez automatiquement les chats que vous n’avez pas utilisés depuis un moment. Les chats épinglés ne sont jamais archivés et rien n’est supprimé — les chats archivés sont simplement déplacés ici.',
      autoArchiveDaysLabel: 'Archiver après',
      autoArchiveDaysUnit: 'jours d’inactivité',
      autoArchiveFailed: 'Impossible de mettre à jour l’archivage automatique',
      defaultDirTitle: 'Répertoire de projet par défaut',
      defaultDirDesc:
        'Les nouvelles sessions démarrent dans ce dossier, sauf si vous en choisissez un autre. Laissez ce champ vide pour utiliser votre répertoire personnel.',
      defaultDirUpdated:
        'Répertoire de projet par défaut mis à jour — démarrez une nouvelle discussion (Ctrl/⌘+N) pour que la modification prenne effet',
      defaultsTo: label => `Par défaut : ${label}.`,
      change: 'Modifier',
      choose: 'Choisir',
      clear: 'Effacer',
      notSet: 'Non défini',
      failedLoad: 'Impossible de charger les sessions archivées',
      unarchiveFailed: 'Échec du désarchivage',
      deleteFailed: 'Échec de la suppression',
      updateDirFailed: 'Impossible de mettre à jour le répertoire par défaut',
      clearDirFailed: 'Impossible d’effacer le répertoire par défaut'
    },
    toolsets: {
      loadingConfig: 'Chargement de la configuration',
      savedTitle: 'Identifiant enregistré',
      savedMessage: key => `${key} mis à jour.`,
      removedTitle: 'Identifiant supprimé',
      removedMessage: key => `${key} supprimé.`,
      failedSave: key => `Échec de l’enregistrement de ${key}`,
      failedRemove: key => `Échec de la suppression de ${key}`,
      failedReveal: key => `Échec de l’affichage de ${key}`,
      removeConfirm: key => `Supprimer ${key} de .env ?`,
      set: 'Défini',
      notSet: 'Non défini',
      selectedTitle: 'Fournisseur sélectionné',
      selectedMessage: provider => `${provider} est désormais actif.`,
      failedSelect: provider => `Échec de la sélection de ${provider}`,
      failedLoad: 'Échec du chargement de la configuration de l’outil',
      noProviderOptions:
        'Cet ensemble d’outils n’a pas d’options de fournisseur — activez-le et il fonctionnera avec votre configuration actuelle.',
      noProviders: 'Aucun fournisseur n’est disponible pour cet ensemble d’outils pour le moment.',
      ready: 'Prêt',
      needsSignIn: 'Connexion requise',
      needsSetup: 'Configuration requise',
      openamerIncluded: 'Inclus dans un abonnement OpenAmer — connectez-vous à OpenAmer Portal pour l’activer.',
      openamerAuthNeededTitle: 'Se connecter à OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} est enregistré mais ne sera pas activé avant votre connexion à OpenAmer Portal.`,
      openamerAuthSignIn: 'Se connecter',
      openamerAuthDoneTitle: 'OpenAmer Portal connecté',
      openamerAuthDoneMessage: 'Les backends de votre abonnement sont désormais actifs.',
      openamerAuthFailed: 'La connexion à OpenAmer Portal n’a pas abouti',
      noApiKeyRequired: 'Aucune clé API requise.',
      postSetupHint: step =>
        `Ce backend nécessite une installation unique (${step}). Il s’exécute sur cette machine — cela peut prendre quelques minutes.`,
      postSetupInstalledHint: 'Installé. Relancez la configuration uniquement en cas de problème.',
      postSetupRun: 'Lancer la configuration',
      postSetupRerun: 'Relancer la configuration',
      postSetupInstalled: 'Installé',
      postSetupRunning: 'Installation…',
      postSetupStarting: 'Démarrage…',
      postSetupCompleteTitle: 'Configuration terminée',
      postSetupCompleteMessage: step => `${step} installé.`,
      postSetupErrorTitle: 'Configuration terminée avec des erreurs',
      postSetupErrorMessage: step => `Consultez le journal ${step}.`,
      postSetupFailed: step => `Impossible d’exécuter la configuration de ${step}`,
      webSearchActive: backend => `Recherche : ${backend}`,
      webExtractActive: backend => `Extraction : ${backend}`,
      webCapabilityUnset: 'non défini',
      webUseForSearch: 'Utiliser pour la recherche',
      webUseForExtract: 'Utiliser pour l’extraction',
      webUsedForSearch: 'Backend de recherche',
      webUsedForExtract: 'Backend d’extraction',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} gère désormais le web ${capability}.`,
      failedSelectCapability: provider => `Impossible de définir ${provider}`,
      loadingModels: 'Chargement du catalogue de modèles...',
      modelSectionTitle: 'Modèle',
      modelCount: count => `${count} ${count === 1 ? 'modèle' : 'modèles'}`,
      modelInUse: 'Utilisé',
      modelDefault: 'par défaut',
      modelInactiveHint: 'Sélectionnez d’abord ce backend pour changer son modèle.',
      modelSelectedTitle: 'Modèle sélectionné',
      modelSelectedMessage: model => `${model} s’applique aux nouvelles sessions.`,
      failedSelectModel: model => `Impossible de sélectionner ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend d’exécution',
        loading: 'Vérification des backends d’exécution…',
        failedLoad: 'Impossible de charger les backends de terminal',
        ready: 'Prêt',
        needsSetup: 'Configuration requise',
        unavailable: 'Indisponible',
        inUse: 'Utilisé',
        selectedTitle: 'Backend sélectionné',
        selectedMessage: backend =>
          `Les commandes du terminal passent désormais par ${backend}. S'applique aux nouvelles sessions.`,
        failedSelect: backend => `Échec de la sélection de ${backend}`,
        needsSetupHint:
          "Vous pouvez sélectionner ce backend maintenant — les commandes échoueront tant que la configuration n'est pas terminée."
      }
    },
    customEndpoints: {
      title: 'Points de terminaison personnalisés',
      delete: 'Supprimer le point de terminaison',
      emptyTitle: 'Aucun point de terminaison personnalisé',
      emptyDesc: 'Ajoutez ci-dessous un point de terminaison compatible OpenAI.',
      providerId: 'ID du fournisseur',
      endpointUrl: 'URL du point de terminaison',
      defaultModel: 'Modèle par défaut',
      apiKey: 'Clé API',
      useForNewChats: 'Utiliser pour les nouveaux chats',
      discover: 'Découvrir les modèles',
      newEndpoint: 'Nouveau point de terminaison'
    },
    computerUse: {
      checking: "Vérification de l'état de l'utilisation de l'ordinateur…",
      installHint: 'Installez le backend cua-driver ci-dessous pour piloter cette machine.',
      screenRecording: "Enregistrement de l'écran",
      driverHealth: 'État du pilote',
      ready:
        "L'utilisation de l'ordinateur est prête. Demandez à l'agent de capturer une application et de cliquer un peu partout."
    },
    uninstall: {
      dangerZone: 'Zone de danger',
      confirm: 'Confirmer la désinstallation',
      action: 'Désinstaller OpenAmer',
      guiTitle: "Désinstaller uniquement l'interface de chat",
      guiDesc: "Supprimez cette application de bureau. L'agent OpenAmer, votre configuration et vos chats restent.",
      guiConsequence: "l'interface de chat de bureau (cette application et ses données)",
      liteTitle: "Désinstaller l'interface + l'agent, conserver mes données",
      liteDesc:
        "Supprimez l'application et l'agent OpenAmer, mais conservez la configuration, les chats et les secrets pour une future réinstallation.",
      liteConsequence: "l'interface de chat et l'agent OpenAmer (configuration, chats et secrets conservés)",
      fullTitle: 'Tout désinstaller',
      fullDesc:
        "Supprimer l'application, l'agent et toutes les données utilisateur - configuration, conversations, tâches planifiées, secrets, journaux.",
      fullConsequence:
        "TOUT - l'interface de discussion, l'agent OpenAmer et toute votre configuration, vos conversations, vos secrets et vos journaux"
    },
    billingUi: {
      threshold: 'Seuil',
      thresholdAria: 'Seuil de recharge automatique',
      reloadTo: "Recharger jusqu'à",
      reloadToAria: 'Montant de recharge automatique',
      turnOffQuestion: 'Désactiver la recharge automatique ?',
      turnOff: 'Désactiver',
      disable: 'Désactiver',
      openVerification: 'Ouvrir la page de vérification',
      dismiss: 'Ignorer',
      waiting: 'En attente du lien de vérification…',
      verifyToContinue: 'Vérifiez pour continuer',
      openPortal: 'Ouvrir le portail',
      currentPlan: 'Forfait actuel',
      scheduled: 'Planifié',
      downgrade: 'Rétrograder',
      backToBilling: 'Retour à la facturation',
      plans: 'Forfaits',
      noPlans: "Aucun forfait n'est disponible pour le moment.",
      tryAgain: 'Réessayer'
    },
    memoryProvider: {
      loadFailed: error => `Échec du chargement des paramètres du fournisseur de mémoire : ${error}`,
      retry: 'Réessayer',
      loading: 'Chargement des paramètres du fournisseur de mémoire...',
      settingsTitle: label => `Paramètres de ${label}`,
      pillSet: label => `${label} défini`,
      pillUnset: label => `${label} non défini`,
      fullConfig: 'Config complète…'
    }
  },
  skills: {
    tabSkills: 'Compétences',
    tabToolsets: 'Outils',
    tabMcp: 'MCP',
    tabHub: 'Parcourir le Hub',
    all: 'Tout',
    searchSkills: 'Rechercher des compétences...',
    searchToolsets: 'Rechercher des outils...',
    refresh: 'Actualiser les compétences',
    refreshing: 'Actualisation des compétences',
    loading: 'Chargement des capacités...',
    noSkillsTitle: 'Aucune compétence trouvée',
    noSkillsDesc: 'Essayez une recherche plus large ou une autre catégorie.',
    noToolsetsTitle: "Aucun ensemble d'outils trouvé",
    noToolsetsDesc: 'Essayez une requête plus large.',
    noDescription: 'Aucune description.',
    configured: 'Configuré',
    needsKeys: 'Clés requises',
    visionModelHint:
      'La vision utilise la configuration de votre modèle auxiliaire — le modèle compatible avec les images y est choisi, pas par fournisseur ici.',
    visionModelLink: 'Choisir le modèle de vision dans Paramètres → Modèles',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ensembles d'outils activés`,
    configureToolset: label => `Configurer ${label}`,
    toggleToolset: label => `Activer/désactiver l’ensemble d’outils ${label}`,
    skillsLoadFailed: 'Échec du chargement des compétences',
    toolsetsRefreshFailed: 'Échec de l’actualisation des ensembles d’outils',
    skillEnabled: 'Compétence activée',
    skillDisabled: 'Compétence désactivée',
    toolsetEnabled: 'Ensemble d’outils activé',
    toolsetDisabled: 'Ensemble d’outils désactivé',
    appliesToNewSessions: name => `${name} s’applique aux nouvelles sessions.`,
    failedToUpdate: name => `Échec de la mise à jour de ${name}`,
    sortMostUsed: 'Plus utilisés',
    sortAlpha: 'A à Z',
    sortMostUsedDesc: '↓ Plus utilisés',
    sortLeastUsedAsc: '↑ Moins utilisés',
    enableAll: 'Tout activer',
    disableAll: 'Tout désactiver',
    disableUnused: 'Désactiver les éléments non utilisés',
    bulkUpdated: count => `Mis à jour ${count} ${count === 1 ? 'élément' : 'éléments'} pour les nouvelles sessions.`,
    bulkNoChange: 'Rien à modifier.',
    usageCount: count => `utilisé ${count}×`,
    provenance: {
      agent: 'Apprises',
      bundled: 'Intégrées',
      hub: 'Concentrateur'
    },
    emptyNoneFound: noun => `Aucun ${noun} trouvé`,
    emptyNothingMatches: query => `Rien ne correspond à « ${query} ».`,
    emptyNoneAvailable: noun => `Aucun ${noun} disponible pour l’instant.`,
    changesApplyNewSessions: 'Les modifications s’appliquent aux nouvelles sessions.',
    skillUpdated: 'Compétence mise à jour',
    edit: 'Modifier',
    archive: 'Archiver',
    skillArchivedTitle: 'Compétence archivée',
    skillArchivedMessage: 'Restaurable via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Rechercher dans le hub de compétences',
      search: 'Rechercher',
      searching: 'Recherche...',
      connectingHubs: 'Connexion aux hubs de compétences...',
      connectedHubs: 'Hubs connectés :',
      featured: 'Compétences en vedette',
      landingHint:
        'Rechercher dans le hub pour parcourir les compétences installables depuis l’index officiel, GitHub et les sources communautaires.',
      noResults: 'Aucune compétence correspondante trouvée dans le hub.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'résultat' : 'résultats'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Délai dépassé : ${sources}`,
      installed: 'Installé',
      install: 'Installer',
      installing: 'Installation...',
      uninstall: 'Désinstaller',
      uninstalling: 'Désinstallation...',
      updateAll: 'Mettre à jour l’installation',
      updating: 'Mise à jour...',
      preview: 'Aperçu',
      scan: 'Analyser',
      scanning: 'Analyse en cours...',
      close: 'Fermer',
      files: 'Fichiers',
      noReadme: "Cette compétence n'a pas d'aperçu SKILL.md.",
      trust: {
        builtin: 'intégré',
        trusted: 'approuvé',
        community: 'communauté'
      },
      verdictSafe: 'Sûr',
      verdictCaution: 'Prudence',
      verdictDangerous: 'Dangereux',
      policyAllow: 'Installation autorisée',
      policyAsk: 'Vérifier avant installation',
      policyBlock: 'Installation bloquée par la stratégie',
      findings: count => `${count} ${count === 1 ? 'constat' : 'constats'}`,
      noFindings: 'Aucun résultat de sécurité.',
      installStarted: name => `Installation de ${name}...`,
      uninstallStarted: name => `Désinstallation de ${name}...`,
      updateStarted: 'Mise à jour des compétences installées...',
      actionFailed: "Échec de l'action sur la compétence",
      actionLog: 'Journal des actions',
      loadFailed: 'Échec du chargement du hub de compétences',
      previewFailed: "Échec de l'aperçu de la compétence",
      scanFailed: "Échec de l'analyse de sécurité",
      searchFailed: 'Échec de la recherche dans le hub'
    },
    tabPlugins: 'Extensions',
    searchPlugins: 'Rechercher des plugins...',
    pluginsCount: n => `${n} extensions`,
    pluginsEmptyTitle: 'Aucun plugin trouvé',
    pluginsEmptyDesc:
      "Installez-en un depuis un dépôt Git ci-dessus — les plugins d'agent restent inactifs tant qu'ils ne sont pas activés.",
    pluginsNoMatch: 'Aucun plugin ne correspond à cette recherche',
    pluginsLoadFailed: 'Impossible de charger les plugins',
    pluginsInstall: 'Installer',
    pluginsInstallOk: name => `Plugin "${name}" installé`,
    pluginsInstallFailed: "Échec de l'installation",
    pluginsInstallPlaceholder: 'owner/repo ou https://github.com/owner/repo',
    pluginsRescan: 'Réanalyser',
    pluginsRescanFailed: 'Échec de la réanalyse',
    pluginsStatusDisabled: 'désactivé',
    pluginsStatusEnabled: 'activé',
    pluginsSearchFailed: 'Échec de la recherche GitHub',
    pluginsDiscoverAction: query => `Rechercher "${query}" sur GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} dépôts étiquetés openamer-plugin pour «\u00A0${query}\u00A0»`,
    pluginsDiscoverEmpty: query =>
      `Rien sur GitHub pour "${query}" — la recherche ne trouve que les dépôts portant le thème openamer-plugin, et la recherche GitHub non authentifiée est limitée en débit. Installez plutôt un owner/repo exact ci-dessus.`,
    pluginsStatusInactive: 'inactif',
    pluginsToggleFailed: "Impossible de modifier l'état du plugin"
  },
  starmap: {
    title: 'Graphe de mémoire',
    subtitle: (nodes, clusters) => `${nodes} compétences dans ${clusters} catégories`,
    close: 'Fermer le graphe de mémoire',
    refresh: 'Actualiser',
    memory: 'Mémoire',
    filterAll: 'Tout',
    filterUsed: 'Utilisées',
    filterLearned: 'Apprises',
    viewGraph: 'Graphe',
    loadFailed: 'Impossible de charger le graphe de mémoire',
    loading: 'Chargement…',
    emptyTitle: 'Rien d’appris pour l’instant',
    emptyDesc:
      'Au fur et à mesure qu’OpenAmer crée des compétences et des souvenirs pour votre travail, ils apparaissent ici.',
    share: 'Partager la carte',
    shareHint:
      'Copiez le code pour partager cette carte, ou collez-en un pour la charger. Il ne contient que la disposition, pas vos mémoires ni le texte de vos compétences.',
    shareTitle: 'Importer / exporter la carte',
    sharePlaceholder: 'Collez un code de carte…',
    copy: 'Copier le code de carte',
    copied: 'Copié !',
    importMap: 'Importer une carte',
    importBtn: 'Charger',
    importEmpty: 'Collez un code de carte pour la charger.',
    importSuccess: nodes => `Carte chargée avec ${nodes} ${nodes === 1 ? 'nœud' : 'nœuds'}.`,
    importedBadge: 'carte importée',
    resetToMine: 'Retour à ma carte'
  },
  agents: {
    close: 'Fermer les agents',
    title: 'Arbre de génération',
    subtitle: 'Activité des sous-agents en direct pour le tour en cours.',
    emptyTitle: 'Aucun sous-agent en direct',
    emptyDesc: 'Lorsqu’un tour délègue du travail, les agents enfants diffusent leur progression ici.',
    running: 'En cours',
    failed: 'Échec',
    done: 'Terminé',
    streaming: 'Diffusion',
    files: 'Fichiers',
    moreFiles: count => `+${count} fichiers de plus`,
    delegation: index => `Délégation ${index}`,
    workers: count => `${count} agents`,
    workersActive: count => `${count} actifs`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} actifs`,
    failedCount: count => `${count} échoués`,
    toolsCount: count => `${count} outils`,
    filesCount: count => `${count} fichiers`,
    updatedAgo: age => `mis à jour ${age}`,
    ageNow: 'à l’instant',
    ageSeconds: seconds => `il y a ${seconds} s`,
    ageMinutes: minutes => `il y a ${minutes} min`,
    ageHours: hours => `il y a ${hours} h`,
    ageDays: days => `il y a ${days} j`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} m ${seconds} s`,
    tokens: value => `${value} jetons`
  },
  commandCenter: {
    close: 'Fermer le centre de commandes',
    paletteTitle: 'Palette de commandes',
    back: 'Retour',
    searchPlaceholder: 'Rechercher des sessions, vues et actions',
    goTo: 'Aller à',
    goToSession: 'Aller à la session',
    branches: 'Branches',
    commands: 'Commandes',
    startInBranch: branch => `Nouvelle conversation dans ${branch}`,
    commandCenter: 'Centre de commandes',
    appearance: 'Apparence',
    settings: 'Paramètres',
    changeTheme: 'Changer de thème',
    changeColorMode: 'Changer de mode de couleur…',
    pets: {
      title: 'Mascottes',
      placeholder: 'Rechercher des mascottes…',
      loading: 'Chargement de la galerie petdex…',
      error: 'Impossible d’atteindre la galerie petdex.',
      staleBackend:
        'Redémarrez OpenAmer pour utiliser les mascottes — le backend est antérieur à cette fonctionnalité.',
      empty: 'Aucune mascotte correspondante.',
      turnOff: 'Désactiver',
      turnOn: 'Activer',
      installed: 'Installé',
      generatedTag: 'Généré',
      adoptFailed: 'Impossible d’adopter cet animal.',
      toggleFailed: 'Impossible de basculer l’animal.',
      noneAvailable: 'Aucun animal disponible — choisissez-en un ci-dessous à installer.'
    },
    generatePet: {
      title: 'Générer un animal',
      placeholder: 'Décrivez un animal à générer…',
      promptHint: 'Saisissez une description, puis appuyez sur Entrée pour esquisser quatre apparences.',
      readyHint: 'Appuyez sur Entrée pour esquisser quatre apparences à partir de votre description.',
      generate: 'Générer',
      generating: 'Génération…',
      retry: 'Réessayer',
      hatch: 'Faire éclore',
      spawning: 'Apparition…',
      hatching: 'Éclosion de votre animal…',
      hatchingSub: 'Il prend vie…',
      hatched: 'Il a éclos !',
      hatchRow: (_state, done, total) => `Esquisse de l’image ${done} sur ${total}…`,
      hatchComposing: 'Assemblage…',
      hatchSaving: 'Presque terminé…',
      namePlaceholder: 'Nommez votre animal',
      staleBackend: 'Mettez à jour OpenAmer pour générer des animaux.',
      backgroundHint: 'Vous pouvez fermer ceci — OpenAmer vous préviendra lorsque ce sera terminé.',
      slowProviderHint: 'Cela peut prendre plusieurs minutes',
      remix: 'Remixer',
      remixConfirmTitle: 'Remixer ce look ?',
      remixConfirmBody:
        'Génère une nouvelle série de brouillons à partir de celui-ci. Cela peut prendre plusieurs minutes.',
      genericError: 'Échec de la génération — réessayez ou choisissez une suggestion.',
      referenceImageTooLarge: 'L’image de référence est trop volumineuse. Utilisez une image de moins de 16 Mo.',
      referenceImageInvalid: 'Impossible de lire cette image de référence. Essayez un PNG, JPG, WebP ou GIF.',
      adopt: 'Adopter',
      startOver: 'Recommencer'
    },
    installTheme: {
      title: 'Installer le thème…',
      pageTitle: 'Installer le thème',
      placeholder: 'Rechercher dans la Marketplace VS Code...',
      loading: 'Recherche dans la Marketplace...',
      error: 'Impossible de joindre la Marketplace.',
      empty: 'Aucun thème correspondant.',
      install: 'Installer',
      installing: 'Installation...',
      installed: 'Installé',
      installs: count => `${count} installations`
    },
    settingsFields: 'Champs de paramètres',
    mcpServers: 'Serveurs MCP',
    archivedChats: 'Conversations archivées',
    sections: {
      maintenance: 'Maintenance',
      sessions: 'Sessions',
      system: 'Système',
      usage: 'Utilisation'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, sauvegardes, curateur et données de mémoire',
      sessions: 'Rechercher et gérer les sessions',
      system: 'État, journaux et actions système',
      usage: 'Jetons, coûts et activité des compétences dans le temps'
    },
    nav: {
      newChat: {
        title: 'Nouvelle session',
        detail: 'Démarrer une nouvelle session'
      },
      settings: {
        title: 'Paramètres',
        detail: 'Configurer OpenAmer desktop'
      },
      skills: {
        title: 'Capacités',
        detail: 'Compétences, outils et serveurs MCP'
      },
      messaging: {
        title: 'Messagerie',
        detail: 'Configurer Telegram, Slack, Discord et plus'
      },
      artifacts: {
        title: 'Artefacts',
        detail: 'Parcourir les résultats générés'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panneau Sessions',
        detail: 'Rechercher, épingler et gérer les sessions'
      },
      system: {
        title: 'Panneau Système',
        detail: 'État de la passerelle, journaux, redémarrage/mise à jour'
      },
      usage: {
        title: 'Panneau Utilisation',
        detail: 'Jetons, coûts et activité des compétences'
      }
    },
    providerNavigate: 'Navigation',
    providerSessions: 'Sessions',
    refresh: 'Actualiser',
    refreshing: 'Actualisation…',
    noResults: 'Aucun résultat correspondant.',
    pinSession: 'Épingler la session',
    unpinSession: 'Désépingler la session',
    exportSession: 'Exporter la session',
    deleteSession: 'Supprimer la session',
    noSessions: 'Aucune session pour l’instant.',
    gatewayRunning: 'Passerelle de messagerie active',
    gatewayStopped: 'Passerelle de messagerie arrêtée',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessions actives ${count}`,
    restartGateway: 'Redémarrer la passerelle',
    gatewayRestartFailed: 'Échec du redémarrage de la passerelle.',
    updateOpenAmer: 'Mettre à jour OpenAmer',
    actionRunning: 'en cours',
    actionDone: 'terminé',
    actionFailed: 'échec',
    actionStartedWaiting: 'Action lancée, en attente du statut...',
    loadingStatus: 'Chargement du statut...',
    recentLogs: 'Journaux récents',
    noLogs: 'Aucun journal chargé pour l’instant.',
    days: count => `${count}j`,
    statSessions: 'Sessions',
    statApiCalls: 'Appels API',
    statTokens: 'Jetons entrée/sortie',
    statCost: 'Coût estimé',
    actualCost: cost => `réel ${cost}`,
    loadingUsage: 'Chargement de l’utilisation...',
    noUsage: period => `Aucune utilisation au cours des ${period} derniers jours.`,
    retry: 'Réessayer',
    dailyTokens: 'Jetons quotidiens',
    input: 'entrée',
    output: 'sortie',
    noDailyActivity: 'Aucune activité quotidienne.',
    topModels: 'Modèles principaux',
    noModelUsage: "Aucune utilisation de modèle pour l'instant.",
    topSkills: 'Compétences principales',
    noSkillActivity: "Aucune activité de compétence pour l'instant.",
    actions: count => `${count} actions`,
    logFile: 'Fichier journal',
    logLevel: 'Niveau',
    logSearchPlaceholder: 'Filtrer les lignes de journal...',
    maintenance: {
      runOps: 'Diagnostics',
      doctor: 'Lancer le diagnostic',
      doctorDesc: "Vérifier l'installation, la configuration et les fournisseurs",
      securityAudit: 'Audit de sécurité',
      securityAuditDesc: 'Rechercher les paramètres risqués dans la configuration et les compétences',
      backup: 'Créer une sauvegarde',
      backupDesc: 'Compresser la configuration, les mémoires, les compétences et les sessions',
      debugShare: 'Partage de débogage',
      debugShareDesc:
        'Envoyer un rapport expurgé + journaux, obtenir des liens partageables (suppression auto après 6 h)',
      debugShareRunning: 'Envoi du rapport de débogage...',
      debugShareLinks: 'Liens de partage',
      debugShareFailed: 'Échec du partage de débogage',
      copyLink: 'Copier le lien',
      linkCopied: 'Lien copié',
      curator: 'Gestionnaire de compétences',
      curatorDesc: 'Examen en arrière-plan qui archive les compétences obsolètes créées par l’agent',
      curatorPaused: 'En pause',
      curatorActive: 'Actif',
      curatorDisabled: 'Désactivé',
      curatorLastRun: when => `Dernière exécution ${when}`,
      curatorNeverRan: 'Jamais exécuté',
      pause: 'Pause',
      resume: 'Reprendre',
      runNow: 'Exécuter maintenant',
      memoryData: 'Données de mémoire',
      memoryDataDesc: 'Fichiers mémoire intégrés injectés dans chaque session',
      memoryProvider: name => `Fournisseur actif : ${name}`,
      builtinMemory: 'intégré',
      memoryFile: 'Mémoire de l’agent (MEMORY.md)',
      userFile: 'Profil utilisateur (USER.md)',
      bytes: size => size,
      empty: 'vide',
      resetMemory: 'Réinitialiser la mémoire',
      resetUser: 'Réinitialiser le profil',
      resetAll: 'Réinitialiser les deux',
      resetConfirm: target => `Supprimer ${target} ? Cette action est irréversible.`,
      resetDone: files => `${files} supprimé.`,
      resetFailed: 'Échec de la réinitialisation de la mémoire',
      actionStarted: name => `${name} démarré — suivi du journal...`,
      actionFailed: name => `${name} n'a pas pu démarrer`,
      running: 'En cours...',
      viewLog: 'Journal des actions'
    }
  },
  messaging: {
    search: 'Rechercher une messagerie...',
    loading: 'Chargement des plateformes de messagerie...',
    loadFailed: 'Échec du chargement des plateformes de messagerie',
    states: {
      connected: 'Connecté',
      connecting: 'Connexion en cours',
      disabled: 'Désactivé',
      fatal: 'Erreur',
      gateway_stopped: 'Passerelle de messagerie arrêtée',
      not_configured: 'Configuration requise',
      pending_restart: 'Redémarrage requis',
      retrying: 'Nouvelle tentative',
      startup_failed: 'Échec du démarrage'
    },
    unknown: 'Inconnu',
    hintPendingRestart: "Redémarrez la passerelle depuis la barre d'état pour appliquer cette modification.",
    hintGatewayStopped: "Démarrez la passerelle depuis la barre d'état pour vous connecter.",
    credentialsSet: 'Identifiants définis',
    needsSetup: 'Configuration requise',
    gatewayStopped: 'Passerelle de messagerie arrêtée',
    getCredentials: 'Obtenir vos identifiants',
    openSetupGuide: 'Ouvrir le guide de configuration',
    required: 'Requis',
    recommended: 'Recommandé',
    advanced: count => `Avancé (${count})`,
    noTokenNeeded:
      'Cette plateforme ne nécessite pas de jeton ici. Suivez le guide de configuration ci-dessus, puis activez-la ci-dessous.',
    enabled: 'Activé',
    disabled: 'Désactivé',
    unsavedChanges: 'Modifications non enregistrées',
    saving: 'Enregistrement...',
    saveChanges: 'Enregistrer les modifications',
    saved: 'Enregistré',
    replaceValue: 'Remplacer la valeur actuelle',
    openDocs: 'Ouvrir la documentation',
    clearField: key => `Effacer ${key}`,
    enableAria: name => `Activer ${name}`,
    disableAria: name => `Désactiver ${name}`,
    platformEnabled: name => `${name} activé`,
    platformDisabled: name => `${name} désactivé`,
    restartToApply: 'Cette modification prend effet après un redémarrage de la passerelle.',
    setupSaved: name => `Configuration de ${name} enregistrée`,
    restartToReconnect: 'Les nouveaux identifiants prennent effet après un redémarrage de la passerelle.',
    keyCleared: key => `${key} effacé`,
    setupUpdated: name => `La configuration de ${name} a été mise à jour.`,
    failedUpdate: name => `Échec de la mise à jour de ${name}`,
    failedSave: name => `Échec de l'enregistrement de ${name}`,
    failedClear: key => `Échec de l'effacement de ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Jeton du bot',
        help: 'Créez un bot avec @BotFather, puis collez le jeton qu’il vous donne.',
        placeholder: 'Collez le jeton du bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID utilisateur Telegram autorisés',
        help: 'Recommandé. ID numériques séparés par des virgules, fournis par @userinfobot. Sans cela, n’importe qui peut envoyer un MP à votre bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL du proxy',
        help: 'Nécessaire uniquement sur les réseaux où Telegram est bloqué.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Jeton du bot',
        help: 'Créez une application dans le portail développeur Discord, ajoutez un bot, puis collez son jeton.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID utilisateur Discord autorisés',
        help: 'Recommandé. ID Discord séparés par des virgules.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Style de réponse',
        help: 'first, all ou off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Autoriser tous les utilisateurs Discord',
        help: 'Développement uniquement. Si vrai, n’importe qui peut envoyer un MP au bot sans liste d’autorisation.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID du canal principal',
        help: 'Canal où le bot envoie des messages proactifs (sortie cron, rappels).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nom du canal principal',
        help: 'Nom affiché pour le canal principal dans les journaux et l’état.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Autoriser tous les utilisateurs iMessage',
        help: 'Lorsque vrai, ignorez la liste d’autorisation BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Autoriser tous les utilisateurs Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Autoriser tous les utilisateurs QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal QQ',
        help: 'Canal ou groupe par défaut pour la diffusion cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Nom du canal d'accueil QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Jeton du bot Slack',
        help: 'Utilisez le jeton du bot depuis OAuth & Permissions après avoir installé votre application Slack.',
        placeholder: 'Collez le jeton du bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: "Jeton d'application Slack",
        help: "Utilisez le jeton d'application requis pour le mode Socket.",
        placeholder: "Collez le jeton d'application Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "ID d'utilisateurs Slack autorisés",
        help: "Recommandé. ID d'utilisateurs Slack séparés par des virgules."
      },
      MATTERMOST_URL: {
        label: 'URL du serveur',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Jeton du bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID d'utilisateurs autorisés",
        help: "Recommandé. ID d'utilisateurs Mattermost séparés par des virgules."
      },
      MATRIX_HOMESERVER: {
        label: 'URL du homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: "Jeton d'accès"
      },
      MATRIX_USER_ID: {
        label: 'ID utilisateur du bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID d'utilisateurs Matrix autorisés",
        help: "Recommandé. ID d'utilisateurs séparés par des virgules au format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL du pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: "URL d'un pont REST signal-cli en cours d'exécution."
      },
      SIGNAL_ACCOUNT: {
        label: 'Numéro de téléphone',
        help: 'Le numéro enregistré avec votre bridge signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utilisateurs Signal autorisés',
        help: 'Recommandé. Identifiants Signal séparés par des virgules.'
      },
      WHATSAPP_ENABLED: {
        label: 'Activer le bridge WhatsApp',
        help: 'Défini automatiquement par le commutateur ci-dessous. Ne modifiez pas sauf si nécessaire.'
      },
      WHATSAPP_MODE: {
        label: 'Mode bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utilisateurs WhatsApp autorisés',
        help: 'Recommandé. Numéros de téléphone ou ID WhatsApp séparés par des virgules.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Rechercher des webhooks...',
    loading: 'Chargement des webhooks...',
    loadFailed: 'Échec du chargement des webhooks',
    subscriptions: (count: number) => `Abonnements (${count})`,
    hint: 'Les modifications d’abonnement sont rechargées à chaud une fois le récepteur en cours d’exécution. Les abonnements désactivés rejettent les événements entrants.',
    empty: 'Aucun abonnement webhook pour l’instant.',
    disabledTitle: 'Récepteur de webhooks désactivé',
    disabledBody:
      'Les webhooks constituent leur propre plateforme de passerelle. Activez-les ici pour accepter les événements HTTP entrants ; les canaux de chat ne sont nécessaires que lorsqu’un abonnement livre vers Telegram, Discord, Slack ou un autre canal.',
    enable: 'Activer les webhooks',
    enabling: 'Activation...',
    enabled: (name: string) => `Activé : "${name}"`,
    disabled: (name: string) => `Désactivé : "${name}"`,
    enableRow: 'Activer',
    disableRow: 'Désactiver',
    delete: 'Supprimer',
    deleting: 'Suppression...',
    deleted: 'Webhook supprimé',
    deleteTitle: 'Supprimer le webhook',
    deleteDescPrefix: 'Cela supprimera définitivement ',
    deleteDescSuffix: '. Cette action est irréversible.',
    deleteFailed: (name: string) => `Échec de la suppression de "${name}"`,
    toggleFailed: (name: string) => `Échec de la mise à jour de "${name}"`,
    newSubscription: 'Nouvel abonnement',
    restarting: 'Redémarrage de la passerelle...',
    restartNeeded:
      'Les webhooks sont activés, mais la passerelle doit encore être redémarrée avant que le récepteur ne puisse être en ligne.',
    restartGateway: 'Redémarrer la passerelle',
    restartingGateway: 'Redémarrage...',
    restartFailed: (detail: string) => `Échec du redémarrage de la passerelle${detail}`,
    enabledRestarting: 'Webhooks activés ; redémarrage de la passerelle...',
    all: '(tous)',
    deliverOnly: 'livraison uniquement',
    createdTitle: 'Abonnement créé',
    createdSecretHint: 'Copiez le secret maintenant — il n’est affiché qu’une seule fois.',
    webhookUrl: 'URL de rappel Web',
    secretOnce: 'Secret (affiché une fois)',
    done: 'Terminé',
    fieldName: 'Nom',
    fieldNamePlaceholder: 'ex. : github-push',
    fieldDescription: 'Description',
    fieldDescriptionPlaceholder: 'Ce que fait ce webhook (facultatif)',
    fieldEvents: 'Événements',
    fieldEventsPlaceholder: 'séparés par des virgules, laisser vide pour tous',
    fieldSkills: 'Compétences',
    fieldSkillsPlaceholder: 'noms de compétences séparés par des virgules (facultatif)',
    fieldDeliver: 'Destinataire',
    fieldDeliverOnly: 'Envoyer uniquement la charge utile',
    fieldPrompt: 'Invite',
    fieldPromptPlaceholder: 'Instructions pour l’agent lorsque ce webhook se déclenche (facultatif)',
    nameRequired: 'Nom requis',
    create: 'Créer',
    creating: 'Création...',
    created: 'Créé',
    createFailed: (detail: string) => `Échec de la création : ${detail}`,
    copy: 'Copier',
    deliverOptions: {
      log: 'Journal',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Commentaire GitHub'
    }
  },
  profiles: {
    close: 'Fermer les profils',
    nameHint:
      'Lettres minuscules, chiffres, traits d’union et traits de soulignement. Doit commencer par une lettre ou un chiffre.',
    title: 'Profils',
    count: count => `${count} ${count === 1 ? 'profil' : 'profils'}`,
    search: 'Rechercher des profils...',
    loading: 'Chargement des profils...',
    newProfile: 'Nouveau profil',
    allProfiles: 'Tous les profils',
    showAllProfiles: 'Afficher tous les profils',
    switchToProfile: name => `Basculer vers ${name}`,
    manageProfiles: 'Gérer les profils…',
    actionsFor: name => `Actions pour ${name}`,
    color: 'Couleur…',
    colorFor: name => `Couleur pour ${name}`,
    setColor: color => `Définir la couleur ${color}`,
    autoColor: 'Automatique',
    noProfiles: 'Aucun profil pour l’instant.',
    selectPrompt: 'Sélectionnez un profil pour voir ses détails.',
    refresh: 'Actualiser les profils',
    refreshing: 'Actualisation des profils',
    default: 'par défaut',
    skills: count => `${count} ${count === 1 ? 'compétence' : 'compétences'}`,
    env: 'environnement',
    defaultBadge: 'Par défaut',
    rename: 'Renommer',
    renameMenu: 'Renommer…',
    editSoul: 'Modifier SOUL.md…',
    copySetup: 'Copier la configuration',
    copying: 'Copie...',
    modelLabel: 'Modèle',
    skillsLabel: 'Compétences',
    notSet: 'Non défini',
    soulDesc: 'Les instructions de prompt système et de persona intégrées à ce profil.',
    soulOptional: 'facultatif',
    soulPlaceholder: mode => `Le prompt système / persona de ce profil.
Laissez vide pour conserver la valeur par défaut ${mode}.`,
    soulPlaceholderCloned: 'cloné',
    soulPlaceholderEmpty: 'vide',
    unsavedChanges: 'Modifications non enregistrées',
    loadingSoul: 'Chargement de SOUL.md...',
    emptySoul: 'SOUL.md est vide — commencez à écrire la persona...',
    saving: 'Enregistrement...',
    saveSoul: 'Enregistrer SOUL.md',
    deleteTitle: 'Supprimer le profil ?',
    deleteDescPrefix: 'Cela supprimera ',
    deleteDescMid: ' et supprimera son ',
    deleteDescSuffix: ' répertoire. Cette action est irréversible.',
    deleting: 'Suppression...',
    createDesc:
      'Les profils sont des environnements OpenAmer indépendants : configuration, compétences et SOUL.md distincts.',
    nameLabel: 'Nom',
    cloneFrom: 'Cloner depuis',
    cloneFromNone: 'Aucun (vide)',
    cloneFromDesc: 'Copie la configuration, les compétences et SOUL.md depuis le profil source sélectionné.',
    cloneFromDefault: 'Cloner depuis le profil par défaut',
    cloneFromDefaultDesc: 'Copie la configuration, les compétences et SOUL.md depuis votre profil par défaut.',
    invalidName: hint => `Nom invalide. ${hint}`,
    nameRequired: 'Le nom est obligatoire.',
    creating: 'Création...',
    createAction: 'Créer un profil',
    renameTitle: 'Renommer le profil',
    renameDescPrefix: 'Le renommage met à jour le répertoire du profil et les scripts wrapper dans ',
    renameDescSuffix: '.',
    newNameLabel: 'Nouveau nom',
    renaming: 'Renommage...',
    created: 'Profil créé',
    renamed: 'Profil renommé',
    deleted: 'Profil supprimé',
    setupCopied: 'Commande de configuration copiée',
    soulSaved: 'SOUL.md enregistré',
    failedLoad: 'Échec du chargement des profils',
    failedDelete: 'Échec de la suppression du profil',
    failedCopy: 'Échec de la copie de la commande de configuration',
    failedLoadSoul: 'Échec du chargement de SOUL.md',
    failedSaveSoul: "Échec de l'enregistrement de SOUL.md",
    failedCreate: 'Échec de la création du profil',
    failedRename: 'Échec du renommage du profil'
  },
  cron: {
    close: 'Fermer cron',
    title: 'Tâches planifiées',
    count: count => `${count} ${count === 1 ? 'tâche' : 'tâches'}`,
    search: 'Rechercher des tâches cron...',
    loading: 'Chargement des tâches cron...',
    states: {
      enabled: 'activé',
      scheduled: 'planifié',
      running: 'en cours',
      paused: 'en pause',
      disabled: 'désactivé',
      error: 'erreur',
      completed: 'terminé'
    },
    deliveryLabels: {
      local: 'Cet ordinateur',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Quotidien',
      weekdays: 'Jours ouvrés',
      weekly: 'Hebdomadaire',
      monthly: 'Mensuel',
      hourly: 'Toutes les heures',
      'every-15-minutes': 'Toutes les 15 minutes',
      custom: 'Personnalisé'
    },
    scheduleHints: {
      daily: 'Tous les jours à 9 h 00',
      weekdays: 'Du lundi au vendredi à 9 h 00',
      weekly: 'Tous les lundis à 9 h 00',
      monthly: 'Le premier jour de chaque mois à 9 h 00',
      hourly: 'À chaque heure pile',
      'every-15-minutes': 'Toutes les 15 minutes',
      custom: 'Syntaxe cron ou langage naturel'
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
    dayFallback: value => `jour ${value}`,
    everyDayAt: time => `Tous les jours à ${time}`,
    weekdaysAt: time => `En semaine à ${time}`,
    everyDayOfWeekAt: (day, time) => `Toutes les ${day} à ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensuellement le jour ${dayOfMonth} à ${time}`,
    topOfHour: 'Au début de chaque heure',
    everyHourAt: minute => `Chaque heure à :${minute}`,
    newCron: 'Nouveau cron',
    emptyDescNew:
      'Planifiez l’exécution d’une invite selon une expression cron. OpenAmer l’exécutera et livrera les résultats à la destination choisie.',
    emptyDescSearch: 'Essayez une recherche plus large.',
    emptyTitleNew: 'Aucune tâche planifiée pour l’instant',
    emptyTitleSearch: 'Aucun résultat',
    last: 'Dernière :',
    next: 'Prochaine :',
    noRuns: 'Aucune exécution pour l’instant',
    manage: 'Gérer',
    showRuns: 'Afficher les exécutions',
    hideRuns: 'Masquer les exécutions',
    runHistory: "Historique d'exécution",
    actionsFor: title => `Actions pour ${title}`,
    actionsTitle: 'Actions de la tâche cron',
    resume: 'Reprendre le cron',
    pause: 'Suspendre le cron',
    resumeTitle: 'Reprendre',
    pauseTitle: 'Pause',
    triggerNow: 'Déclencher maintenant',
    edit: 'Modifier le cron',
    deleteTitle: 'Supprimer la tâche cron ?',
    deleteDescPrefix: 'Cela supprimera ',
    deleteDescSuffix: ' définitivement. Il cessera immédiatement de se déclencher.',
    deleting: 'Suppression...',
    resumed: 'Cron repris',
    paused: 'Cron mis en pause',
    triggered: 'Cron déclenché',
    deleted: 'Cron supprimé',
    created: 'Cron créé',
    updated: 'Cron mis à jour',
    failedLoad: 'Échec du chargement des tâches cron',
    failedUpdate: 'Échec de la mise à jour de la tâche cron',
    failedTrigger: 'Échec du déclenchement de la tâche cron',
    failedDelete: 'Échec de la suppression de la tâche cron',
    failedSave: "Échec de l'enregistrement de la tâche cron",
    editTitle: 'Modifier la tâche cron',
    createTitle: 'Nouvelle tâche cron',
    editDesc:
      "Mettez à jour la planification, le prompt ou la cible de livraison. Les modifications s'appliquent à la prochaine exécution.",
    createDesc:
      "Planifiez l'exécution automatique d'un prompt. Utilisez la syntaxe cron ou une phrase naturelle comme « toutes les 15 minutes ».",
    nameLabel: 'Nom',
    namePlaceholder: 'Briefing matinal',
    promptLabel: 'Invite',
    promptPlaceholder: 'Résumez mes fils de discussion Slack non lus et envoyez-moi le top 5 par e-mail...',
    frequencyLabel: 'Fréquence',
    deliverLabel: 'Envoyer à',
    deliverNeedsHomeChannel: "définissez d'abord un canal d'accueil",
    modelLabel: 'Modèle',
    modelDefault: 'Par défaut (modèle global)',
    customScheduleLabel: 'Planification personnalisée',
    customPlaceholder: '0 9 * * * ou en semaine à 9 h',
    customHint: 'Expression cron, ou des phrases comme « toutes les heures » ou « en semaine à 9 h ».',
    optional: 'Facultatif',
    promptRequired: 'Le prompt est obligatoire.',
    promptScheduleRequired: 'Le prompt et la planification sont obligatoires.',
    scheduleRequired: 'La planification est obligatoire.',
    scriptOnlyEditHint: 'Tâche script uniquement (sans prompt IA). ID de la tâche :',
    saveChanges: 'Enregistrer les modifications',
    createAction: 'Créer une tâche cron',
    tabs: {
      jobs: 'Tâches',
      blueprints: 'Modèles'
    },
    blueprints: {
      tab: 'Modèles',
      startFrom: 'À partir de',
      custom: 'Personnalisé',
      subtitle: "Automatisations prêtes à l'emploi",
      dialogDesc: 'Renseignez les détails et planifiez.',
      scheduleIt: 'Planifier',
      scheduling: 'Planification...',
      scheduled: 'Modèle planifié',
      loading: 'Chargement des modèles...',
      failedLoad: 'Échec du chargement des modèles',
      emptyTitle: 'Aucun modèle disponible',
      emptyDesc: "Aucun modèle d'automatisation n'est disponible sur ce backend."
    }
  },
  artifacts: {
    search: 'Rechercher des artefacts...',
    refresh: 'Actualiser les artefacts',
    refreshing: 'Actualisation des artefacts',
    indexing: 'Indexation des artefacts de session récents',
    tabAll: 'Tous',
    tabImages: 'Images',
    tabFiles: 'Fichiers',
    tabLinks: 'Liens',
    noArtifactsTitle: 'Aucun artefact trouvé',
    noArtifactsDesc: 'Les images générées et les fichiers produits apparaîtront ici au fil des sessions.',
    failedLoad: 'Échec du chargement des artefacts',
    openFailed: "Échec de l'ouverture",
    itemsImage: 'images',
    itemsLink: 'liens',
    itemsFile: 'fichiers',
    itemsGeneric: 'éléments',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Aller à la page ${itemLabel} ${page}`,
    colTitleLink: 'Titre du lien',
    colTitleFile: 'Nom',
    colTitleDefault: 'Titre / nom',
    colLocationLink: 'URL',
    colLocationFile: 'Chemin',
    colLocationDefault: 'Emplacement',
    colSession: 'Session',
    kindImage: 'image',
    kindFile: 'fichier',
    kindLink: 'lien',
    chat: 'Discussion',
    copyUrl: "Copier l'URL",
    copyPath: 'Copier le chemin'
  },
  sidebar: {
    nav: {
      'new-session': 'Nouvelle session',
      skills: 'Fonctionnalités',
      messaging: 'Messagerie',
      artifacts: 'Artefacts'
    },
    searchAria: 'Rechercher des sessions',
    searchPlaceholder: 'Rechercher des sessions…',
    clearSearch: 'Effacer la recherche',
    noMatch: query => `Aucune session ne correspond à « ${query} ».`,
    results: 'Résultats',
    pinned: 'Épinglés',
    sessions: 'Sessions',
    cronJobs: 'Tâches Cron',
    groupAriaGrouped: 'Afficher les sessions en liste unique',
    groupAriaUngrouped: 'Regrouper les sessions par espace de travail',
    showProjects: 'Afficher les projets',
    showSessions: 'Afficher les sessions',
    groupTitleGrouped: 'Dégrouper les sessions',
    groupTitleUngrouped: 'Regrouper par espace de travail',
    allPinned: 'Tout est épinglé ici. Désépinglez une conversation pour l’afficher dans les récents.',
    shiftClickHint: 'Maj-clic sur une conversation pour l’épingler',
    noWorkspace: 'Aucun espace de travail',
    noProject: 'Aucun projet',
    projectEmpty: 'Aucune session pour l’instant',
    noSessions: 'Aucune session pour l’instant',
    projects: {
      sectionLabel: 'Projets',
      newButton: 'Nouveau projet',
      createTitle: 'Nouveau projet',
      createDesc: 'Nommez un espace de travail et ajoutez un ou plusieurs dossiers.',
      renameTitle: 'Renommer le projet',
      addFolderTitle: 'Ajouter un dossier',
      namePlaceholder: 'ex. : Skunkworks',
      foldersLabel: 'Dossiers',
      ideaLabel: 'Idée',
      ideaPlaceholder: 'De quoi parle ce projet ? (enregistré dans IDEA.md)',
      ideaGenerate: 'Générer une idée',
      ideaGenerating: 'Génération…',
      ideaShuffle: 'Mélanger les modèles',
      noFolders: 'Aucun dossier ajouté pour l’instant.',
      addFolder: 'Ajouter un dossier',
      primaryBadge: 'principal',
      removeFolder: 'Retirer',
      create: 'Créer',
      menu: 'Actions du projet',
      menuRename: 'Renommer',
      menuAppearance: 'Apparence',
      noColor: 'Aucune couleur',
      menuAddFolder: 'Ajouter un dossier',
      menuSetActive: 'Définir comme actif',
      menuDelete: 'Supprimer',
      reveal: 'Afficher dans le dossier',
      copyPath: 'Copier le chemin',
      removeFromSidebar: 'Masquer de la barre latérale',
      createFailed: 'Impossible de créer le projet',
      staleBackend:
        'Mettez à jour le backend OpenAmer pour créer des projets — votre backend est plus ancien que cette application de bureau (Paramètres → Mises à jour → Backend).',
      deleteConfirm:
        'Cela supprime le projet enregistré dans OpenAmer. Les fichiers, les dépôts git et les worktrees restent intacts.',
      startWork: 'Nouveau worktree',
      newWorktreeTitle: 'Nouveau worktree',
      newWorktreeDesc: 'Nommer la branche de ce worktree.',
      branchPlaceholder: 'ex. : ma-fonctionnalité',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Rechercher des branches…',
      baseBranchNone: 'Aucune branche trouvée',
      startWorkFailed: 'Impossible de créer le worktree',
      convertBranch: 'Convertir une branche…',
      convertBranchTitle: 'Convertir une branche',
      convertBranchDesc: 'Ouvrir les branches extraites ou créer un worktree pour une branche libre.',
      convertBranchPlaceholder: 'Rechercher des branches…',
      convertBranchInstead: 'Convertir une branche existante',
      branchOpenExisting: 'ouvrir',
      branchSwitchHome: "basculer vers l'accueil",
      branchCreateWorktree: 'nouveau worktree',
      branchesLoading: 'Chargement des branches…',
      noBranches: 'Aucune branche trouvée',
      removeWorktree: 'Supprimer le worktree',
      removeWorktreeFailed: 'Impossible de supprimer le worktree (modifications non validées ?)',
      removeWorktreeConfirm:
        'Le retirer de git (supprime le répertoire du worktree ; la branche reste), ou masquez simplement la voie dans la barre latérale et laissez le worktree sur le disque.',
      removeWorktreeDirty:
        'Ce worktree a des modifications non validées. Forcez sa suppression (ces modifications seront perdues), ou masquez simplement la voie et conservez-le sur le disque.',
      forceRemove: 'Forcer la suppression',
      enter: label => `Ouvrir ${label}`,
      reorder: label => `Réorganiser ${label}`,
      toggle: label => `Afficher/masquer les sessions ${label}`,
      back: 'Tous les projets'
    },
    newSessionIn: label => `Nouvelle session dans ${label}`,
    showMoreIn: (count, label) => `Afficher ${count} de plus dans ${label}`,
    loading: 'Chargement…',
    loadMore: 'Charger plus',
    loadCount: step => `Charger ${step} de plus`,
    row: {
      pin: 'Épingler',
      unpin: 'Désépingler',
      copyId: "Copier l'ID",
      export: 'Exporter',
      branchFrom: 'Créer une branche',
      rename: 'Renommer',
      archive: 'Archiver',
      newWindow: 'Nouvelle fenêtre',
      hideTabBar: "Masquer la barre d'onglets",
      openInNewTab: 'Ouvrir dans un nouvel onglet',
      openInSplit: 'Ouvrir en vue divisée',
      copyIdFailed: "Impossible de copier l'ID de session",
      actionsFor: title => `Actions pour ${title}`,
      sessionActions: 'Actions de session',
      sessionRunning: 'Session en cours',
      needsInput: 'Saisie requise',
      waitingForAnswer: 'En attente de votre réponse',
      finishedUnread: 'Terminé — non lu',
      backgroundRunning: 'Tâche en arrière-plan en cours',
      handoffOrigin: platform => `Transféré depuis ${platform}`,
      ownedByProfile: profile => `Profil : ${profile}`,
      renamed: 'Renommée',
      renameFailed: 'Échec du renommage',
      renameTitle: 'Renommer la session',
      renameDesc: 'Donnez à cette discussion un titre mémorable. Laissez vide pour effacer.',
      untitledPlaceholder: 'Session sans titre',
      untitledChat: id => `Discussion ${id}`,
      ageNow: 'maintenant',
      ageDay: 'j',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: "Plus tôt aujourd'hui",
      yesterday: 'Hier',
      thisWeek: 'Plus tôt cette semaine',
      lastWeek: 'La semaine dernière',
      thisMonth: 'Plus tôt ce mois-ci'
    }
  },
  composer: {
    message: 'Message',
    wakingProfile: profile => `Réveil ${profile}…`,
    placeholderStarting: "Démarrage d'OpenAmer...",
    placeholderReconnecting: 'Reconnexion à OpenAmer…',
    placeholderFollowUp: 'Envoyer un suivi',
    newSessionPlaceholders: [
      'Que construisons-nous ?',
      'Donnez une tâche à OpenAmer',
      'À quoi pensez-vous ?',
      'Décrivez votre besoin',
      'Que devons-nous aborder ?',
      'Posez une question',
      'Commencez par un objectif'
    ],
    followUpPlaceholders: [
      'Envoyer un suivi',
      'Ajouter du contexte',
      'Affiner la demande',
      'Et ensuite ?',
      'Continuer',
      'Aller plus loin',
      'Ajuster ou continuer'
    ],
    startVoice: 'Démarrer la conversation vocale',
    queueMessage: 'Mettre le message en file',
    steer: 'Guider l’exécution en cours',
    stop: 'Arrêter',
    send: 'Envoyer',
    speaking: 'Parle',
    transcribing: 'Transcription',
    thinking: 'Réflexion',
    muted: 'Micro coupé',
    listening: 'Écoute',
    muteMic: 'Couper le microphone',
    unmuteMic: 'Réactiver le microphone',
    stopListening: 'Arrêter l’écoute et envoyer',
    stopShort: 'Arrêter',
    endConversation: 'Terminer la conversation vocale',
    endShort: 'Terminer',
    stopDictation: 'Arrêter la dictée',
    transcribingDictation: 'Transcription de la dictée',
    voiceDictation: 'Dictée vocale',
    speakReplies: 'Lire les réponses à voix haute',
    stopSpeakingReplies: 'Arrêter la lecture des réponses à voix haute',
    lookupLoading: 'Recherche…',
    lookupNoMatches: 'Aucun résultat.',
    lookupTry: 'Essayez',
    lookupOr: 'ou',
    commonCommands: 'Commandes courantes',
    hotkeys: 'Raccourcis',
    helpFooter: 'ouvre le panneau complet · Retour arrière ferme',
    commandDescs: {
      '/help': 'liste complète des commandes + raccourcis',
      '/clear': 'démarrer une nouvelle session',
      '/resume': 'reprendre une session précédente',
      '/details': 'régler le niveau de détail de la transcription',
      '/copy': "copier la sélection ou le dernier message de l'assistant",
      '/quit': 'quitter OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'référencer des fichiers, dossiers, URL, git',
      'composer.slash': 'palette de commandes slash',
      'composer.help': 'cette aide rapide (Suppr pour fermer)',
      'composer.sendNewline': 'envoyer · Shift+Enter pour nouvelle ligne',
      'composer.sendQueued': "envoyer le prochain tour en file d'attente",
      'keybinds.openPanel': 'tous les raccourcis clavier',
      'composer.cancel': "fermer la fenêtre contextuelle · annuler l'exécution",
      'composer.history': 'Popover du cycle / historique'
    },
    attachUrlTitle: 'Joindre une URL',
    attachUrlDesc: "OpenAmer récupérera la page et l'inclura comme contexte pour ce tour.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Incluez l'URL complète, par ex. ",
    attach: 'Joindre',
    queued: count => `${count} En file d'attente`,
    queuedPaused: count => `${count} En file d'attente — en pause`,
    attachmentOnly: 'Tour avec pièce jointe uniquement',
    emptyTurn: 'Tour vide',
    attachments: count => `${count} pièce jointe${count === 1 ? 'pièce jointe' : 'pièces jointes'}`,
    editingInComposer: 'Modification dans le composeur',
    editingQueuedInComposer: "Modification d'un tour en file d'attente dans le composeur",
    queueEdit: 'Modifier',
    queueSendNext: 'Suivant',
    queueSend: 'Envoyer',
    queueDelete: 'Supprimer',
    queueResume: 'Reprendre',
    queueResumeTip: "Mis en pause par Arrêter — reprendre l'envoi des tours en file d'attente",
    queueStuckTitle: "Message en file d'attente non envoyé",
    queueStuckBody:
      "Un tour en file d'attente a continué d'échouer à l'envoi. Il est toujours dans la file — essayez de le renvoyer.",
    previewUnavailable: 'Aperçu indisponible',
    previewLabel: label => `Aperçu ${label}`,
    couldNotPreview: label => `Impossible de prévisualiser ${label}`,
    removeAttachment: label => `Retirer ${label}`,
    dictating: 'Dictée en cours',
    preparingAudio: 'Préparation de l’audio',
    speakingResponse: 'Lecture de la réponse',
    readingAloud: 'Lecture à voix haute',
    themeSuggestions: 'Suggestions de thèmes pour le bureau',
    noMatchingThemes: 'Aucun thème correspondant.',
    themeTryPre: 'Essayez ',
    themeTryPost: '.',
    attachLabel: 'Joindre',
    files: 'Fichiers…',
    folder: 'Dossier…',
    images: 'Images…',
    pasteImage: 'Coller une image',
    url: 'URL…',
    promptSnippets: 'Extraits de prompt…',
    tipPre: 'Astuce : tapez ',
    tipPost: ' pour référencer des fichiers dans le message.',
    snippetsTitle: 'Extraits de prompt',
    snippetsDesc: 'Choisissez un prompt de départ à insérer dans le composeur.',
    dropFiles: 'Déposez des fichiers pour les joindre',
    dropSession: 'Déposez pour lier cette conversation',
    snippets: {
      codeReview: {
        label: 'Revue de code',
        description:
          'Auditez la modification actuelle pour détecter les régressions, les cas limites oubliés et les tests manquants.',
        text: 'Veuillez vérifier ceci pour les bugs, les régressions et les tests manquants.'
      },
      implementationPlan: {
        label: 'Plan d’implémentation',
        description: 'Décrivez une approche avant de modifier le code pour que le diff reste ciblé.',
        text: 'Veuillez établir un plan de mise en œuvre concis avant de modifier le code.'
      },
      explainThis: {
        label: 'Expliquez ceci',
        description: 'Expliquez le fonctionnement du code sélectionné et donnez des liens vers les fichiers clés.',
        text: "Veuillez expliquer comment cela fonctionne et m'indiquer les fichiers clés."
      }
    },
    promptLab: {
      title: 'Labo de prompts',
      description: 'Recherchez, parcourez par thème ou enregistrez vos propres prompts.',
      searchPlaceholder: 'Rechercher des prompts',
      saved: 'Prompts enregistrés',
      savedEmpty: "Aucun prompt enregistré pour l'instant",
      topicsTitle: 'Thèmes',
      showLess: 'Afficher moins',
      showMore: 'Afficher plus',
      filterAll: 'Tous',
      filterCore: 'OpenAmer',
      filterOwn: 'Les miens',
      empty: 'Aucun prompt ne correspond',
      emptyHint: 'Choisissez un autre thème ou effacez la recherche.',
      newPrompt: 'Nouveau prompt',
      newPromptTitle: 'Titre',
      newPromptBody: 'Texte du prompt avec [espaces réservés]',
      savePrompt: 'Enregistrer le prompt',
      cancelPrompt: 'Annuler',
      bookmark: 'Ajouter aux favoris',
      unsavePrompt: 'Retirer des favoris',
      removePrompt: 'Supprimer le prompt',
      suggestedByCore: 'Suggéré par OpenAmer',
      createdByYou: 'Créé par vous',
      insertHint: "sur un prompt l'insère dans la zone de saisie",
      topics: {
        analyze: 'Analyser',
        ask: 'Demander',
        assist: 'Assister',
        followUp: 'Relancer',
        code: 'Coder',
        create: 'Créer',
        edit: 'Modifier',
        learn: 'Apprendre',
        optimize: 'Optimiser',
        personalize: 'Personnaliser',
        prepare: 'Préparer',
        troubleshoot: 'Dépanner'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparez l’analyse assistée par IA à l’analyse manuelle pour [objectif] : forces, angles morts et méthode gagnante selon les cas.',
          title: 'Comparer IA et analyse manuelle'
        },
        'compare-options': {
          body: 'Listez les avantages et inconvénients de [Option A] et [Option B] pour [projet] selon les mêmes critères, puis recommandez-en une en justifiant.',
          title: 'Évaluer les options A et B'
        },
        'compare-history': {
          body: 'Comparez la performance de [projets ou approches] sur [période] et tirez les leçons toujours applicables.',
          title: 'Comparer les performances passées'
        },
        'summarize-differences': {
          body: 'Résumez dans un tableau les différences clés entre [outil 1] et [outil 2] pour [cas d’usage] : capacité, coût, effort, risque.',
          title: 'Résumer les différences d’outils'
        },
        'root-cause': {
          body: 'Analysez [symptôme] et distinguez la cause racine de l’effet secondaire. Pour chaque hypothèse, nommez le test qui l’infirmerait.',
          title: 'Distinguer cause et symptôme'
        },
        'measure-claim': {
          body: 'Mon affirmation est [affirmation]. Définissez la mesure exacte qui la prouverait ou l’infirmerait, puis exécutez-la et indiquez le chiffre.',
          title: 'Transformer une affirmation en mesure'
        },
        'clarify-scope': {
          body: 'Avant de mettre en œuvre [tâche], posez-moi les cinq questions dont les réponses changeraient le plus la conception.',
          title: 'Clarifier avant de construire'
        },
        'challenge-assumptions': {
          body: 'Liste toutes les hypothèses que ce plan fait sur [area]. Indique celles qui sont vérifiées et celles qui sont des suppositions.',
          title: 'Exposer les hypothèses cachées'
        },
        'whats-missing': {
          body: 'Que manque-t-il ici pour considérer [goal] comme terminé ? Nomme séparément les lacunes en preuves, tests, docs et gestion des erreurs.',
          title: 'Ce qui manque encore'
        },
        'decision-record': {
          body: 'Rédige un court journal de décision pour [decision] : contexte, options envisagées, choix, conséquences et ce qui pourrait le remettre en cause.',
          title: 'Rédiger un journal de décision'
        },
        'second-opinion': {
          body: 'Agis comme un relecteur sceptique de [plan or code]. Où parierais-tu que ça casse en premier, et quelle est la protection la moins coûteuse contre cela ?',
          title: 'Obtenir un second avis'
        },
        'plan-my-day': {
          body: "Trie le travail ouvert de ce projet par impact et choisis les trois choses que je devrais faire aujourd'hui, avec la raison de chacune.",
          title: 'Planifier ma journée'
        },
        'summarize-thread': {
          body: 'Résume cette conversation : décisions prises, questions ouvertes et prochaines étapes. En moins de 150 mots.',
          title: 'Résumer ce fil'
        },
        'draft-reply': {
          body: "Rédige une réponse à [message] dans mon style : courte, factuelle, sans remplissage. Nomme la seule chose dont j'ai encore besoin de leur part.",
          title: 'Rédiger une réponse'
        },
        checklist: {
          body: 'Transforme [goal] en une liste ordonnée avec une étape de vérification par élément, pour que rien ne soit marqué terminé sans preuve.',
          title: 'Transformer ceci en liste de contrôle'
        },
        'meeting-notes': {
          body: 'Transforme ces notes en actions avec responsable et prochaine étape, puis liste ce qui reste indécis.',
          title: 'Des notes aux actions'
        },
        'resume-work': {
          body: "Lis l'état actuel de ce projet et dis-moi exactement où nous nous sommes arrêtés, ce qui est vérifié et la prochaine étape unique.",
          title: 'Reprendre là où nous nous sommes arrêtés'
        },
        'find-open-todos': {
          body: "Cherche dans ce projet les TODO, FIXME et chemins de code inachevés, puis classe-les par risque si on les laisse en l'état.",
          title: 'Trouver les points en suspens'
        },
        'recap-session': {
          body: 'Récapitule la dernière session sur [topic] : ce qui a changé sur le disque, ce qui a seulement été affirmé et ce qui demande encore une preuve.',
          title: 'Récapituler la dernière session'
        },
        'catch-up-changes': {
          body: 'Montre-moi ce qui a changé dans ce dépôt depuis [date or commit] et sépare les changements de comportement des refactorisations et du formatage.',
          title: 'Se mettre à jour sur les changements'
        },
        'restore-context': {
          body: 'Reconstitue mon contexte pour [task] depuis le dépôt et les notes : ce qu’il fait, comment il est testé et où il casse habituellement.',
          title: 'Restaurer mon contexte'
        },
        'code-review': {
          body: 'Passe en revue la modification actuelle pour détecter les régressions, les cas limites oubliés et les tests manquants. Signale les constats par gravité, avec le fichier et la ligne.',
          title: 'Revue de code'
        },
        'implementation-plan': {
          body: 'Rédige un plan d’implémentation court avant de toucher au code : fichiers, ordre des changements, risques et vérification de chaque étape.',
          title: 'Plan d’implémentation'
        },
        'explain-this': {
          body: 'Explique comment cela fonctionne et indique-moi les fichiers clés : point d’entrée, flux de données et partie non évidente.',
          title: 'Expliquer ce code'
        },
        'write-tests': {
          body: 'Écris les tests manquants pour cette modification, dont un qui échoue avant le correctif. Lance-les et affiche la sortie.',
          title: 'Écrire les tests manquants'
        },
        'find-bug': {
          body: 'Trouve pourquoi [symptom] se produit. Formule une hypothèse à la fois, prouve-la ou réfute-la par une mesure, et ne modifie le code qu’ensuite.',
          title: 'Trouver le bug'
        },
        'tighten-diff': {
          body: 'Réduis cette modification au plus petit diff qui résout le problème. Liste ce que tu laisserais de côté et pourquoi.',
          title: 'Garder le diff petit'
        },
        'scaffold-feature': {
          body: 'Crée la structure de [feature] de bout en bout : modèle de données, point d’entrée, tests et documentation. Nomme chaque fichier que tu crées.',
          title: 'Créer la structure d’une fonctionnalité'
        },
        'write-readme': {
          body: 'Rédige un README pour ce projet : ce qu’il fait, comment le lancer, comment vérifier qu’il fonctionne et les limites connues.',
          title: 'Rédiger le README'
        },
        'api-endpoint': {
          body: 'Ajoute un endpoint pour [resource] : route, validation, cas d’erreur et un test par cas. Suis les patterns existants.',
          title: 'Ajouter un endpoint'
        },
        'ui-component': {
          body: 'Construis [component] avec les primitives existantes : états chargement, vide, erreur et complet, plus accès au clavier.',
          title: 'Créer un composant d’interface'
        },
        'sample-data': {
          body: 'Génère des données d’exemple réalistes pour [entity] : 20 lignes qui exposent les cas limites que l’interface doit gérer.',
          title: 'Générer des données d’exemple'
        },
        'rename-across': {
          body: 'Renommer [ancien nom] en [nouveau nom] partout où il est utilisé, y compris les tests, la documentation et la configuration. Afficher la liste avant modification.',
          title: 'Renommer dans tout le codebase'
        },
        'extract-function': {
          body: 'Extraire [bloc] en fonction nommée avec un test. Garder un comportement identique et expliquer pourquoi le nom est juste.',
          title: 'Extraire une fonction'
        },
        'migrate-api': {
          body: "Migrer [point d'appel] vers la nouvelle API. Lister chaque différence de comportement et couvrir chacune avec un test.",
          title: 'Migrer vers la nouvelle API'
        },
        'update-deps': {
          body: "Mettre à jour [dépendance] vers la version compatible la plus récente, exécuter les contrôles, et signaler ce qui a cassé avec le diff qui l'a réparé.",
          title: 'Mettre à jour les dépendances'
        },
        'format-pass': {
          body: 'Appliquer le formatteur sur [chemin] en tant que commit séparé afin que le prochain changement réel soit lisible. Prouver que le diff ne contient que du formatage.',
          title: 'Pass uniquement formatteur'
        },
        'tour-codebase': {
          body: 'Donnez-moi une visite de lecture de ce codebase : les cinq fichiers qui expliquent le plus, dans le bon ordre, avec une phrase chacun.',
          title: 'Tour du codebase'
        },
        'teach-concept': {
          body: 'Apprenez-moi le [concept] en partant de ce que vous savez déjà sur [chose liée], avec un exemple travaillé et un piège.',
          title: 'Apprenez le concept'
        },
        'trace-dataflow': {
          body: "Tracez [valeur] de l'endroit où elle entre dans le système à l'endroit où elle est stockée et rendue. Nommez chaque étape par fichier et fonction.",
          title: 'Trace du flux de données'
        },
        'quiz-me': {
          body: "Quiz-moi sur [sujet] avec cinq questions qui deviennent plus difficiles, puis expliquez celles que j'ai manquées.",
          title: 'Quiz'
        },
        'reading-list': {
          body: "Donnez-moi une courte liste de lecture sur [sujet] : sources primaires d'abord, pour chacune ce qu'elle répond et ce qu'elle ne répond pas.",
          title: 'Sélectionner une liste de lecture'
        },
        'profile-hotpath': {
          body: "Profilage [chemin ou fonction] et nommez les trois coûts principaux avec des nombres. Ne rien changer jusqu'à ce que la mesure soit répétée.",
          title: 'Profilage du chemin chaud'
        },
        'reduce-tokens': {
          body: 'Réduisez le coût en tokens de [prompt ou requête] de moitié sans perdre les parties qui changent la réponse. Montrez avant et après.',
          title: 'Réduire le coût en tokens'
        },
        'cache-plan': {
          body: "Concevez le cache pour [appel] : clé, invalidation, risque de vétusté et le test qui prouve qu'une lecture vétuste ne peut pas arriver.",
          title: 'Ajouter un cache'
        },
        'query-tuning': {
          body: 'Rends [query] plus rapide et affiche le plan avant et après. Si le plan ne change pas, dis-le et arrête-toi.',
          title: 'Optimiser la requête'
        },
        'bundle-size': {
          body: 'Explique ce qui a fait grossir [bundle] de [size] et supprime-le sans changer le comportement. Prouve la différence de taille.',
          title: 'Réduire le bundle'
        },
        'set-tone': {
          body: 'À partir de maintenant, réponds sur le ton [tone, e.g. blunt and short]. Garde le code et les commits en anglais.',
          title: 'Définir le ton'
        },
        'set-format': {
          body: "Réponds avec le résultat d'abord, puis au plus trois lignes d'appui. Pas de préambule, pas de résumé à la fin.",
          title: 'Définir le format de réponse'
        },
        'define-boundaries': {
          body: 'Mémorise ces règles pour ce projet : toujours [do this], jamais [do that]. Applique-les sans redemander.',
          title: 'Définir les à faire et à ne pas faire'
        },
        'remember-context': {
          body: 'Enregistre ceci comme contexte durable : [fact]. Utilise-le dans les sessions futures sans demander.',
          title: 'Mémoriser ce contexte'
        },
        'explain-my-style': {
          body: "Lis mes derniers messages et décris ma façon de travailler en cinq points, puis dis-moi ce que tu devrais changer pour t'y adapter.",
          title: 'Lire mon style'
        },
        'release-checklist': {
          body: 'Rédige la liste de contrôle de la version [version] : ce qui est vérifié, ce qui est livré, ce qui est annoncé et le déclencheur de retour arrière.',
          title: 'Liste de contrôle de la version'
        },
        'migration-plan': {
          body: "Rédige le plan de migration pour [change] : ordre des étapes, ce qui peut s'exécuter deux fois sans risque, et comment vérifier chaque étape.",
          title: 'Plan de migration'
        },
        'test-plan': {
          body: 'Rédige le plan de test pour [feature] : les cas qui comptent, un test par cas, et celui que tu écrirais en premier.',
          title: 'Plan de test'
        },
        'risk-register': {
          body: 'Liste les risques de [plan] avec probabilité, impact et le signal le moins coûteux pour chacun.',
          title: 'Registre des risques'
        },
        'rollback-plan': {
          body: 'Rédige le plan de retour arrière pour [change] : étapes exactes pour revenir en arrière, données à préserver et comment prouver que le retour arrière a fonctionné.',
          title: 'Plan de retour arrière'
        },
        'debug-repro': {
          body: 'Construis la plus petite reproduction de [bug] et montre-la échouer. Aucun correctif avant que la repro soit fiable.',
          title: 'Construire une reproduction'
        },
        'read-stacktrace': {
          body: 'Lis cette stack trace, nomme la première frame qui nous appartient et dis dans quel état était le code à ce moment-là.',
          title: 'Lire la stack trace'
        },
        'flaky-test': {
          body: 'Découvre pourquoi [test] est instable : timing, état partagé ou environnement ? Rapporte les preuves, puis corrige la cause.',
          title: 'Maîtriser un test instable'
        },
        'env-diff': {
          body: "Compare l'environnement où [thing] fonctionne avec celui où il échoue : versions, chemins, variables d'environnement, permissions.",
          title: 'Comparer les environnements'
        },
        'recover-state': {
          body: 'Cet état est cassé : [symptom]. Détermine ce qui est encore intact, sauvegarde-le, puis répare avec une étape vérifiable à la fois.',
          title: 'Récupérer un état cassé'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agents',
    background: count => `${count} Arrière-plan`,
    subagents: count => `${count} sous-agent${count === 1 ? 'Sous-agent' : 'Sous-agents'}`,
    todos: (done, total) => `Tâches ${done}/${total}`,
    running: 'En cours',
    stop: 'Arrêter',
    dismiss: 'Ignorer',
    exit: code => `quitter ${code}`,
    coding: {
      title: 'Arbre de travail',
      noBranch: 'Aucune branche',
      detached: 'détaché',
      clean: 'Propre',
      changed: count => `${count} modifié(s)`,
      ahead: count => `${count} en avance`,
      behind: count => `${count} en retard`,
      review: 'Examiner',
      close: 'Fermer',
      openChanges: 'Ouvrir les modifications',
      openFile: 'Ouvrir le fichier',
      stage: 'Indexer',
      unstage: 'Désindexer',
      stageAll: 'Indexer tout',
      viewAsTree: 'Afficher sous forme d’arborescence',
      viewAsList: 'Afficher sous forme de liste',
      revert: 'Réinitialiser',
      revertAll: 'Tout réinitialiser',
      revertConfirm:
        'Annuler les modifications de ce fichier et le restaurer à l’état validé ? Cette action est irréversible.',
      revertAllConfirm:
        'Annuler toutes les modifications et restaurer les fichiers à l’état validé ? Cette action est irréversible.',
      staged: 'Indexé',
      noChanges: 'Aucune modification',
      notRepo: 'Pas un dépôt Git',
      noDiff: 'Aucune différence à afficher',
      scopeUncommitted: 'Non validé',
      scopeBranch: 'Branche',
      scopeLastTurn: 'Dernier tour',
      commit: 'Valider',
      commitAndPush: 'Valider et pousser',
      commitPlaceholder: 'Message (⌘↵ pour valider)',
      generateCommitMessage: 'Générer le message de commit',
      stopGenerating: 'Arrêter la génération',
      createPr: 'Créer une PR',
      openPr: 'Ouvrir la PR',
      ghMissing: 'Installer GitHub CLI (gh) et se connecter pour ouvrir des PR',
      agentShip: 'Demander à OpenAmer d’ouvrir la PR',
      agentShipPrompt:
        'Examiner les modifications actuelles, les valider avec un message de commit conventionnel clair, pousser la branche et ouvrir une pull request.',
      newBranch: 'Nouvelle branche',
      branchOffFrom: base => `Nouvelle branche depuis ${base}`,
      switchTo: branch => `Basculer sur ${branch}`,
      switchFailed: branch => `Impossible de basculer sur ${branch}`,
      worktrees: 'Arbres de travail'
    }
  },
  updates: {
    stages: {
      idle: 'Préparation…',
      prepare: 'Préparation…',
      fetch: 'Téléchargement…',
      pull: 'Presque terminé…',
      pydeps: 'Finalisation…',
      update: 'Mise à jour d’OpenAmer…',
      rebuild: 'Reconstruction de l’application de bureau…',
      restart: 'Redémarrage d’OpenAmer…',
      done: 'Mise à jour terminée',
      manual: 'Mettre à jour depuis votre terminal',
      guiSkew: 'Mettre à jour l’application de bureau',
      error: 'Mise à jour en pause'
    },
    checking: 'Recherche de mises à jour…',
    checkFailedTitle: 'Impossible de vérifier les mises à jour',
    tryAgain: 'Réessayer',
    notAvailableTitle: 'Mise à jour indisponible',
    unsupportedMessage: 'Cette version d’OpenAmer ne peut pas se mettre à jour depuis l’application.',
    connectionRetry: 'Vérifiez votre connexion et réessayez.',
    latestBody: 'Vous utilisez la dernière version.',
    latestBodyBackend: 'Le backend utilise la dernière version.',
    allSetTitle: 'Tout est prêt',
    availableTitle: 'Nouvelle mise à jour disponible',
    availableBody: 'Une nouvelle version d’OpenAmer est prête à être installée.',
    availableTitleBackend: 'Mise à jour du backend disponible',
    availableBodyBackend: 'Une version plus récente du backend OpenAmer connecté est prête à être installée.',
    availableBodyNoChangelog:
      'Une version plus récente est prête. Les notes de version ne sont pas disponibles pour ce type d’installation.',
    updateNow: 'Mettre à jour maintenant',
    maybeLater: 'Plus tard',
    moreChanges: count =>
      `+ ${count} modification supplémentaire${count === 1 ? 'modification' : 'modifications'} incluse.`,
    manualTitle: 'Mettre à jour depuis votre terminal',
    manualBody:
      'Vous avez installé OpenAmer en ligne de commande, les mises à jour passent donc aussi par là. Collez ceci dans votre terminal :',
    manualPickedUp: 'OpenAmer utilisera la nouvelle version au prochain lancement.',
    guiSkewTitle: 'Mettre à jour l’application de bureau',
    guiSkewBody:
      'Le backend a été mis à jour, mais ce paquet de l’application de bureau n’a pas changé. Mettez à jour ou réinstallez l’application de bureau OpenAmer (votre AppImage / .deb / .rpm) pour qu’elle corresponde.',
    copy: 'Copier',
    copied: 'Copié',
    done: 'Terminé',
    applyingBody:
      'Le programme de mise à jour d’OpenAmer prend le relais dans sa propre fenêtre et rouvre OpenAmer automatiquement à la fin. Ne rouvrez pas OpenAmer vous-même pendant la mise à jour.',
    applyingBodyBackend:
      'Le backend distant applique la mise à jour et va redémarrer. OpenAmer se reconnecte automatiquement dès son retour.',
    applyingClose: 'Cette fenêtre se fermera pendant la mise à jour, puis OpenAmer se rouvrira tout seul.',
    errorTitle: 'La mise à jour ne s’est pas terminée',
    errorBody: 'Pas d’inquiétude — rien n’a été perdu. Vous pouvez réessayer maintenant.',
    notNow: 'Pas maintenant',
    applyStatus: {
      preparing: 'Mise à jour du backend…',
      pulling: 'Backend en cours de mise à jour…',
      restarting: 'Redémarrage du backend pour charger la mise à jour…',
      notAvailable: 'Mise à jour indisponible pour ce backend.',
      failed: 'Échec de la mise à jour du backend.',
      noReturn:
        'Le backend n’est pas revenu en ligne. La mise à jour n’a peut-être pas abouti — vérifiez l’hôte du backend.'
    },
    appErrors: {
      updateLocked:
        'Mise à jour annulée : une autre fenêtre OpenAmer ou un terminal exécutant openamer maintient cette installation ouverte. Fermez-la et réessayez.',
      updateFailed:
        'La mise à jour n’a pas abouti. Pas d’inquiétude — rien n’a été perdu. Vous pouvez réessayer maintenant.'
    }
  },
  install: {
    stageStates: {
      pending: 'En attente',
      running: 'Installation',
      succeeded: 'Terminé',
      skipped: 'Ignoré',
      failed: 'Échec'
    },
    oneTimeTitle: 'OpenAmer nécessite une installation unique',
    unsupportedDesc: platform =>
      `L’installation automatisée au premier lancement n’est pas encore disponible sur ${platform}. Ouvrez Terminal et exécutez la commande ci-dessous, puis relancez cette application. Les lancements suivants ignoreront cette étape.`,
    installCommand: 'Commande d’installation',
    copyCommand: 'Copier la commande',
    viewDocs: 'Voir la doc d’installation',
    installTo: 'S’installera dans',
    retryAfterRun: 'Je l’ai exécutée -- réessayer',
    setupChoiceTitle: 'Configurer OpenAmer Desktop',
    setupChoiceDesc:
      'Connectez cette application à une passerelle OpenAmer que vous exécutez déjà, ou installez OpenAmer localement sur cet ordinateur.',
    connectExistingTitle: 'Se connecter à OpenAmer existant',
    connectExistingShort: 'Connecter l’existant',
    connectExistingDesc:
      'Utilisez un backend distant avec un jeton de session ou une connexion via navigateur. Aucune installation locale ne démarrera.',
    installLocalTitle: 'Installer OpenAmer localement',
    installLocalDesc: 'Téléchargez OpenAmer, créez son environnement Python et exécutez le backend sur cet ordinateur.',
    localStartUnavailable: 'L’installation locale n’a pas pu démarrer. Redémarrez OpenAmer Desktop et réessayez.',
    remoteSetupTitle: 'Se connecter à un OpenAmer existant',
    remoteSetupDesc:
      'Saisissez l’URL de votre passerelle. OpenAmer Desktop détectera si elle nécessite un jeton ou une connexion via navigateur.',
    remoteUrlTitle: 'URL de la passerelle',
    remoteUrlDesc: 'Utilisez l’URL de base de la passerelle OpenAmer, en incluant https:// si elle est distante.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Détection de l’authentification de la passerelle...',
    probeError: 'Impossible d’atteindre cette passerelle OpenAmer.',
    identityProvider: 'votre fournisseur d’identité',
    authTitle: 'Authentification',
    authNeedsOauth: provider => `Connectez-vous avec ${provider} avant de tester cette passerelle.`,
    authSignedIn: 'Connexion via navigateur terminée.',
    connected: 'Connecté',
    signIn: 'Se connecter',
    signInWith: provider => `Se connecter avec ${provider}`,
    enterUrlFirst: 'Saisissez d’abord une URL de passerelle.',
    signInIncomplete: 'La fenêtre de connexion s’est fermée avant la fin de l’authentification.',
    tokenTitle: 'Jeton de session',
    tokenDesc: 'Collez le jeton de session depuis le fichier .env de la passerelle distante.',
    pasteSessionToken: 'Coller le jeton de session',
    incompleteSignInTest: 'Connectez-vous avant de tester cette passerelle protégée par OAuth.',
    incompleteTokenTest: 'Saisissez un jeton de session avant de tester cette passerelle.',
    testConnection: 'Tester la connexion',
    testSucceeded: (baseUrl, version) => `Connecté à ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Appliquer et reconnecter',
    backToSetup: 'Retour',
    failedTitle: "Échec de l'installation",
    settingUpTitle: "Configuration d'OpenAmer Agent",
    finishingTitle: 'Finalisation',
    failedDesc:
      "Une des étapes d'installation a échoué. Sous Windows, cela peut se produire si une autre instance OpenAmer CLI ou bureau est en cours d'exécution. Arrêtez toutes les instances OpenAmer en cours, puis réessayez. Consultez les détails ci-dessous ou le journal du bureau pour la transcription complète.",
    activeDesc:
      "Il s'agit d'une configuration unique. L'installateur OpenAmer télécharge les dépendances et configure votre machine. Les lancements suivants ignoreront cette étape.",
    progress: (completed, total) => `${completed} sur ${total} étapes terminées`,
    currentStage: stage => ` -- maintenant : ${stage}`,
    fetchingManifest: "Récupération du manifeste de l'installateur...",
    error: 'Erreur',
    hideOutput: "Masquer la sortie de l'installateur",
    showOutput: "Afficher la sortie de l'installateur",
    lines: count => `${count} ${count === 1 ? 'ligne' : 'lignes'}`,
    noOutput: "Aucune sortie pour l'instant.",
    cancelling: 'Annulation...',
    cancelInstall: "Annuler l'installation",
    transcriptSaved: 'Transcription complète enregistrée dans',
    copiedOutput: 'Copié !',
    copyOutput: 'Copier la sortie',
    reloadRetry: 'Recharger et réessayer'
  },
  onboarding: {
    headerTitle: 'Configurons OpenAmer Agent',
    headerDesc:
      'Connectez un fournisseur de modèles pour commencer à discuter. La plupart des options se font en un clic.',
    preparingInstall:
      "OpenAmer termine l'installation. Cela prend généralement moins d'une minute au premier lancement.",
    starting: "Démarrage d'OpenAmer…",
    lookingUpProviders: 'Recherche des fournisseurs...',
    collapse: 'Réduire',
    otherProviders: 'Autres fournisseurs',
    haveApiKey: "J'ai une clé API",
    chooseLater: 'Je choisirai un fournisseur plus tard',
    recommended: 'Recommandé',
    connected: 'Connecté',
    featuredPitch: "Un abonnement, plus de 300 modèles de pointe — la façon recommandée d'utiliser OpenAmer",
    fireworksPitch: 'API de modèle directe — modèles de pointe hébergés par Fireworks',
    openRouterPitch: 'Une clé, des centaines de modèles — un choix par défaut solide',
    apiKeyOptions: {
      fireworks: {
        short: 'API de modèle directe',
        description: 'Accès direct aux modèles hébergés par Fireworks AI.'
      },
      openrouter: {
        short: 'une clé, de nombreux modèles',
        description:
          'Héberge des centaines de modèles derrière une seule clé. Bon choix par défaut pour les nouvelles installations.'
      },
      openai: {
        short: 'Modèles de classe GPT',
        description: 'Accès direct aux modèles OpenAI.'
      },
      gemini: {
        short: 'Modèles Gemini',
        description: 'Accès direct aux modèles Google Gemini.'
      },
      xai: {
        short: 'Modèles Grok',
        description: 'Accès direct aux modèles xAI Grok.'
      },
      local: {
        short: 'auto-hébergé',
        description:
          'Dirigez OpenAmer vers un point de terminaison local ou auto-hébergé compatible OpenAI (vLLM, llama.cpp, Ollama, etc.).'
      }
    },
    backToSignIn: 'Retour à la connexion',
    getKey: 'Obtenir une clé',
    replaceCurrent: 'Remplacer la valeur actuelle',
    pasteApiKey: 'Coller la clé API',
    localApiKeyPlaceholder: 'Clé API (facultative — uniquement si votre point de terminaison en exige une)',
    couldNotSave: 'Impossible d’enregistrer l’identifiant.',
    connecting: 'Connexion en cours',
    update: 'Mettre à jour',
    flowSubtitles: {
      pkce: 'Ouvre votre navigateur pour vous connecter, puis continue ici',
      device_code: 'Ouvre une page de vérification dans votre navigateur — OpenAmer se connecte automatiquement',
      external: 'Connectez-vous une fois dans votre terminal, puis revenez au chat'
    },
    startingSignIn: provider => `Démarrage de la connexion pour ${provider}...`,
    verifyingCode: provider => `Vérification de votre code avec ${provider}...`,
    connectedProvider: provider => `${provider} connecté`,
    connectedPicking: provider => `${provider} connecté. Sélection d’un modèle par défaut...`,
    signInFailed: 'Échec de la connexion. Réessayez.',
    pickDifferentProvider: 'Choisir un autre fournisseur',
    signInWith: provider => `Se connecter avec ${provider}`,
    openedBrowser: provider => `Nous avons ouvert ${provider} dans votre navigateur.`,
    authorizeThere: 'Autorisez OpenAmer ici.',
    copyAuthCode: 'Copiez le code d’autorisation et collez-le ci-dessous.',
    pasteAuthCode: 'Coller le code d’autorisation',
    reopenAuthPage: 'Rouvrir la page d’autorisation',
    autoBrowser: provider =>
      `Nous avons ouvert ${provider} dans votre navigateur. Autorisez OpenAmer ici et vous serez connecté automatiquement — rien à copier ni à coller.`,
    reopenSignInPage: 'Rouvrir la page de connexion',
    waitingAuthorize: 'En attente de votre autorisation...',
    externalPending: provider =>
      `${provider} se connecte via sa propre CLI. Exécutez cette commande dans un terminal, puis revenez et choisissez « Je me suis connecté » :`,
    signedIn: 'Je me suis connecté',
    deviceCodeOpened: provider =>
      `Nous avons ouvert ${provider} dans votre navigateur. Saisissez ce code sur cette page :`,
    reopenVerification: 'Rouvrir la page de vérification',
    copy: 'Copier',
    defaultModel: 'Modèle par défaut',
    freeTier: 'Offre gratuite',
    pro: 'Pro',
    free: 'Gratuit',
    price: (input, output) => `${input} entrée / ${output} sortie par Mtok`,
    change: 'Changer',
    startChatting: 'Commencer',
    docs: provider => `${provider} documents`
  },
  modelPicker: {
    title: 'Changer de modèle',
    current: 'actuel :',
    unknown: '(inconnu)',
    search: 'Filtrer les fournisseurs et modèles...',
    noModels: 'Aucun modèle trouvé.',
    addProvider: 'Ajouter un fournisseur',
    loadFailed: 'Impossible de charger les modèles',
    noAuthenticatedProviders: 'Aucun fournisseur authentifié.',
    pro: 'Pro',
    proNeedsSubscription: 'Les modèles Pro nécessitent un abonnement OpenAmer payant.',
    free: 'Gratuit',
    freeTier: 'Offre gratuite',
    priceTitle: 'Prix entrée / sortie par million de tokens',
    wasPrice: 'était'
  },
  modelVisibility: {
    title: 'Modèles',
    search: 'Rechercher des modèles',
    noAuthenticatedProviders: 'Aucun fournisseur authentifié.',
    addProvider: 'Ajouter un fournisseur…'
  },
  shell: {
    windowControls: 'Contrôles de la fenêtre',
    paneControls: 'Contrôles du volet',
    appControls: "Contrôles de l'application",
    modelMenu: {
      search: 'Rechercher des modèles',
      noModels: 'Aucun modèle trouvé',
      editModels: 'Modifier les modèles…',
      refreshModels: 'Actualiser les modèles',
      fast: 'Rapide'
    },
    modelOptions: {
      noOptions: 'Aucune option pour ce modèle',
      options: 'Options',
      thinking: 'Réflexion',
      fast: 'Rapide',
      effort: 'Effort',
      minimal: 'Minimal',
      low: 'Faible',
      medium: 'Moyen',
      high: 'Élevé',
      xhigh: 'Très élevé',
      max: 'Max',
      ultra: 'Ultra',
      updateFailed: "Échec de la mise à jour de l'option du modèle",
      fastFailed: 'Échec de la mise à jour du mode rapide'
    },
    gatewayMenu: {
      gateway: 'Passerelle',
      connected: 'Connecté',
      connecting: 'Connexion en cours',
      offline: 'Hors ligne',
      inferenceReady: 'Inférence prête',
      inferenceNotReady: 'Inférence non prête',
      checkingInference: 'Vérification de l’inférence',
      disconnected: 'Déconnecté',
      openSystem: 'Ouvrir le panneau système',
      connection: label => `Connexion : ${label}`,
      recentActivity: 'Activité récente',
      viewAllLogs: 'Voir tous les journaux →',
      messagingPlatforms: 'Plateformes de messagerie'
    },
    approvalMode: {
      title: 'Mode d’approbation',
      ariaLabel: mode => `Mode d’approbation : ${mode}`,
      manual: 'Manuel',
      manualDescription: 'Demander avant les actions nécessitant une approbation',
      smart: 'Intelligent',
      smartDescription: 'Évaluer automatiquement les actions et demander si nécessaire',
      off: 'Désactivé',
      offDescription: 'Exécuter sans demandes d’approbation'
    },
    statusbar: {
      unknown: 'inconnu',
      restart: 'redémarrer',
      update: 'mettre à jour',
      updateInProgress: 'Mise à jour en cours',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commits'} de retard sur ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Distant : ${host}`,
      connectionCloud: host => `Cloud : ${host}`,
      connectionCloudTooltip: host => `Connecté à OpenAmer Cloud à ${host} · cliquez pour gérer`,
      connectionSshTooltip: host => `Connecté via SSH à ${host} · cliquez pour gérer`,
      connectionRemoteTooltip: host => `Connecté au backend distant ${host} · cliquez pour gérer`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `validation ${sha}`,
      branch: branch => `branche ${branch}`,
      closeCommandCenter: 'Fermer le centre de commandes',
      openCommandCenter: 'Ouvrir le centre de commandes',
      showTerminal: 'Afficher le terminal',
      hideTerminal: 'Masquer le terminal',
      gateway: 'Passerelle',
      gatewayReady: 'prêt',
      gatewayNeedsSetup: 'à configurer',
      gatewayChecking: 'vérification',
      gatewayConnecting: 'connexion',
      gatewayOffline: 'hors ligne',
      gatewayRestarting: 'redémarrage…',
      gatewayTitle: 'État de la passerelle d’inférence OpenAmer',
      agents: 'Agents',
      closeAgents: 'Fermer les agents',
      openAgents: 'Ouvrir les agents',
      subagents: count => `${count} sous-agent${count === 1 ? 'sous-agent' : 'sous-agents'}`,
      failed: count => `${count} échec`,
      running: count => `${count} en cours`,
      cron: 'Cron',
      openCron: 'Ouvrir les tâches cron',
      webhooks: 'Webhooks',
      openWebhooks: 'Ouvrir les webhooks',
      starmap: 'Graphe de mémoire',
      openStarmap: 'Ouvrir le graphe de mémoire',
      turnRunning: 'En cours',
      currentTurnElapsed: 'Durée du tour actuel',
      contextUsage: 'Utilisation du contexte',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversation',
          mcp: 'MCP',
          memory: 'Mémoire',
          rules: 'Règles',
          skills: 'Compétences',
          subagent_definitions: 'Définitions des sous-agents',
          system_prompt: 'Prompt système',
          tool_definitions: 'Définitions des outils'
        },
        empty: 'Aucune donnée de contexte',
        loading: 'Chargement de la répartition…',
        percentFull: percent => `${percent}% plein`,
        title: 'Utilisation du contexte',
        tokenSummary: (used, max) => `${used} / ${max} jetons`
      },
      openContextUsage: 'Ouvrir le détail de l’utilisation du contexte',
      session: 'Session',
      runtimeSessionElapsed: 'Temps écoulé de la session d’exécution',
      yoloOn:
        'YOLO activé — approbation auto des commandes dangereuses. Cliquer pour désactiver. Shift+click bascule globalement.',
      yoloOff:
        'YOLO désactivé — cliquer pour approuver auto les commandes dangereuses. Shift+click bascule globalement.',
      modelNone: 'aucun',
      noModel: 'aucun modèle',
      switchModel: 'Changer de modèle',
      openModelPicker: 'Ouvrir le sélecteur de modèle',
      modelPinned:
        'épinglé par vous ; les nouveaux chats utilisent ce modèle au lieu du modèle par défaut des paramètres',
      modelTitle: (provider, model) => `Modèle · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barre latérale droite',
    panelsAria: 'Panneaux de la barre latérale droite',
    files: 'Système de fichiers',
    terminal: 'Terminal',
    noFolderSelected: 'Aucun dossier sélectionné',
    changeCwdTitle: 'Changer le dossier de travail',
    remotePickerTitle: 'Choisir un dossier distant',
    remotePickerDescription: 'Parcourir les dossiers sur le backend connecté.',
    remotePickerSelect: 'Sélectionner un dossier',
    folderTip: cwd => `${cwd} — cliquez pour changer de dossier`,
    openFolder: 'Ouvrir un dossier',
    refreshTree: 'Actualiser l’arborescence',
    collapseAll: 'Réduire tous les dossiers',
    previewUnavailable: 'Aperçu indisponible',
    couldNotPreview: path => `Impossible de prévisualiser ${path}`,
    noProjectTitle: 'Aucun projet',
    noProjectBody: 'Ouvrez un projet pour parcourir ses fichiers et examiner les modifications.',
    noProjectOpen: 'Aucun projet ouvert',
    noDiffs: 'Aucune différence',
    unreadableTitle: 'Illisible',
    unreadableBody: error => `Impossible de lire ce dossier (${error}).`,
    emptyTitle: 'Vide',
    emptyBody: 'Ce dossier est vide.',
    treeErrorTitle: 'Erreur d’arborescence',
    treeErrorBody: 'Erreur lors de l’affichage de ce dossier dans l’arborescence des fichiers.',
    tryAgain: 'Réessayer',
    loadingTree: 'Chargement de l’arborescence des fichiers',
    loadingFiles: 'Chargement des fichiers',
    terminalHide: 'Masquer le terminal',
    terminalsAria: 'Terminaux',
    terminalNew: 'Nouveau terminal',
    terminalCloseOthers: 'Fermer les autres',
    terminalCloseAll: 'Fermer tout',
    addToChat: 'Ajouter au chat'
  },
  preview: {
    tab: 'Aperçu',
    closeTab: label => `Fermer ${label}`,
    closeOthers: 'Fermer les autres',
    closeToRight: 'Fermer à droite',
    closeAll: 'Tout fermer',
    closePane: 'Fermer le volet d’aperçu',
    loading: 'Chargement de l’aperçu',
    unavailable: 'Aperçu indisponible',
    opening: 'Ouverture…',
    hide: 'Masquer',
    openPreview: 'Ouvrir l’aperçu',
    openInBrowser: 'Ouvrir dans le navigateur',
    linkHint: '⌘/Ctrl-clic pour le volet d’aperçu',
    sourceLineTitle: 'Cliquez pour sélectionner · Maj-clic pour étendre · glissez vers la zone de saisie',
    source: 'SOURCE',
    renderedPreview: 'APERÇU',
    diff: 'DIFFÉRENCES',
    unknownSize: 'taille inconnue',
    binaryTitle: 'Cela ressemble à un fichier binaire',
    binaryBody: label => `L’aperçu de ${label} peut afficher un texte illisible.`,
    largeTitle: 'Ce fichier est volumineux',
    largeBody: (label, size) => `${label} fait ${size}. OpenAmer n’affichera que les 512 premiers Ko.`,
    previewAnyway: 'Forcer l’aperçu',
    truncated: 'Affichage des 512 premiers Ko.',
    noInlineTitle: 'Aucun aperçu intégré',
    noInlineBody: mimeType => `${mimeType || 'This file type'} peut toujours être ajouté comme contexte.`,
    edit: 'Modifier',
    editing: 'Modification',
    unsavedChanges: 'Modifications non enregistrées',
    saveFailed: message => `Échec de l'enregistrement : ${message}`,
    diskChangedTitle: 'Fichier modifié sur le disque',
    diskChangedBody:
      "Ce fichier a été modifié depuis son ouverture. L'écraser avec votre version ou abandonner vos modifications et le recharger ?",
    overwrite: 'Écraser',
    discardReload: 'Abandonner et recharger',
    console: {
      deselect: "Désélectionner l'entrée",
      select: "Sélectionner l'entrée",
      copyFailed: 'Impossible de copier la sortie de la console',
      copyEntry: 'Copier cette entrée',
      sendEntry: 'Envoyer cette entrée au chat',
      messages: count => `${count} messages de console`,
      resize: "Redimensionner la console d'aperçu",
      title: "Console d'aperçu",
      selected: count => `${count} sélectionné(s)`,
      sendToChat: 'Envoyer au chat',
      copySelected: 'Copier la sélection dans le presse-papiers',
      copyAll: 'Tout copier dans le presse-papiers',
      copy: 'Copier',
      clear: 'Effacer',
      empty: "Aucun message de console pour l'instant.",
      promptHeader: "Console d'aperçu :",
      sentTitle: 'Envoyé au chat',
      sentMessage: count => `${count} entrée de journal${count === 1 ? 'y' : 'ies'} ajoutée au champ de saisie`
    },
    web: {
      appFailedToBoot: "Échec du démarrage de l'application de prévisualisation",
      serverNotFound: 'Serveur introuvable',
      failedToLoad: "Échec du chargement de l'aperçu",
      tryAgain: 'Réessayer',
      restarting: 'OpenAmer redémarre...',
      askRestart: 'Demander à OpenAmer de redémarrer le serveur',
      lookingRestart: taskId => `OpenAmer recherche un serveur de prévisualisation à redémarrer (${taskId})`,
      restartingTitle: 'Redémarrage du serveur de prévisualisation',
      restartingMessage:
        'OpenAmer travaille en arrière-plan. Suivez la progression dans la console de prévisualisation.',
      startRestartFailed: message => `Impossible de lancer le redémarrage du serveur : ${message}`,
      restartFailed: 'Échec du redémarrage du serveur',
      hideConsole: 'Masquer la console de prévisualisation',
      showConsole: 'Afficher la console de prévisualisation',
      hideDevTools: 'Masquer les DevTools de prévisualisation',
      openDevTools: 'Ouvrir les DevTools de prévisualisation',
      finishedRestarting: message =>
        `OpenAmer a terminé de redémarrer le serveur de prévisualisation${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Échec du redémarrage du serveur : ${message}`,
      unknownError: 'erreur inconnue',
      restartedTitle: 'Serveur de prévisualisation redémarré',
      reloadingNow: "Rechargement de l'aperçu en cours.",
      restartFailedTitle: "Échec du redémarrage de l'aperçu",
      restartFailedMessage: "OpenAmer n'a pas pu redémarrer le serveur.",
      stillWorking:
        "OpenAmer travaille toujours, mais aucun résultat de redémarrage n'est encore arrivé. La commande du serveur s'exécute peut-être au premier plan.",
      workspaceReloading: "Espace de travail modifié, rechargement de l'aperçu",
      fileChanged: url => `Fichier modifié, rechargement de l’aperçu : ${url}`,
      filesChanged: (count, url) => `${count} modifications de fichier, rechargement de l’aperçu : ${url}`,
      watchFailed: message => `Impossible de surveiller le fichier d’aperçu : ${message}`,
      moduleMimeDescription:
        'Les scripts de module sont servis avec un type MIME incorrect. Cela signifie généralement qu’un serveur de fichiers statiques sert une application Vite/React au lieu du serveur de développement du projet.',
      loadFailedConsole: (code, message) => `Échec du chargement${code ? ` (${code})` : ''} : ${message}`,
      unreachableDescription: 'Impossible d’atteindre la page d’aperçu.',
      openTarget: url => `Ouvrir ${url}`,
      fallbackTitle: 'Aperçu'
    }
  },
  zones: {
    showHeader: 'Afficher l’en-tête',
    hideHeader: 'Masquer l’en-tête',
    minimize: 'Réduire',
    restore: 'Restaurer',
    closeRunningTitle: 'Fermer l’onglet en cours ?',
    closeRunningBody:
      'Cette discussion est toujours en cours (ou attend votre saisie). Fermer l’onglet le masque — la session conserve sa progression et peut être rouverte depuis la barre latérale.',
    closeRunningConfirm: 'Fermer l’onglet',
    closeOthers: 'Fermer les autres',
    closeToRight: 'Fermer à droite',
    closeAll: 'Tout fermer',
    newSessionTab: 'Nouvel onglet de session',
    split: dir => `Scinder ${dir}`,
    move: dir => `Déplacer ${dir}`,
    dirUp: 'haut',
    dirDown: 'bas',
    dirLeft: 'gauche',
    dirRight: 'droite',
    pluginDisabled: pluginId => `Plugin "${pluginId}" désactivé`,
    pluginDisabledBody: 'Réactivez-le dans Paramètres → Plugins pour faire réapparaître le panneau.',
    missingPane: paneId => `panneau manquant : ${paneId}`,
    editTitle: 'Dispositions',
    editHint:
      'Choisissez une disposition ou faites glisser les panneaux entre les zones. Clic droit sur une zone pour diviser.',
    reset: 'Réinitialiser',
    templates: 'Modèles',
    custom: 'Personnalisé',
    newGridLayout: 'Nouvelle disposition en grille',
    saveCurrentAs: 'Enregistrer l’agencement actuel comme modèle',
    nameLayoutPlaceholder: 'Nommer cette disposition…',
    deletePreset: name => `Supprimer ${name}`,
    zoneEditorTitle: 'Éditeur de zones',
    editorHintPre: 'cliquez pour diviser · ',
    editorHintPost:
      ' inverse la ligne · glissez entre les zones pour fusionner · glissez les bords partagés pour redimensionner',
    templateColumns: 'Colonnes',
    templateRows: 'Lignes',
    templateGrid: 'Grille',
    templatePriority: 'Priorité',
    zoneTag: index => `zone ${index}`,
    mergeZones: count => `Fusionner ${count} zones`,
    customZoneName: count => `Personnalisé à ${count} zones`,
    layoutNamePlaceholder: fallback => `Nom de la disposition (${fallback})`,
    saveApply: 'Enregistrer et appliquer',
    notExpressible: 'cet agencement s’imbrique (en moulin) — pas encore exprimable en divisions imbriquées',
    zoneCount: count => `${count} zones`
  },
  assistant: {
    thread: {
      loadingSession: 'Chargement de la session',
      showEarlier: 'Afficher les messages précédents',
      loadingResponse: 'OpenAmer charge une réponse',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Réflexion',
      today: time => `Aujourd’hui, ${time}`,
      yesterday: time => `Hier, ${time}`,
      copy: 'Copier',
      refresh: 'Actualiser',
      moreActions: 'Plus d’actions',
      branchNewChat: 'Créer une branche dans un nouveau chat',
      dismissError: 'Ignorer l’erreur',
      readAloudFailed: 'Échec de la lecture à voix haute',
      preparingAudio: 'Préparation de l’audio...',
      stopReading: 'Arrêter la lecture',
      readAloud: 'Lire à voix haute',
      editMessage: 'Modifier le message',
      expandMessage: 'Développer le message',
      scrollToBottom: 'Aller en bas',
      stop: 'Arrêter',
      restorePrevious: 'Restaurer le point de contrôle précédent',
      restoreCheckpoint: 'Restaurer le point de contrôle',
      restoreFromHere: 'Restaurer le point de contrôle — relancer depuis cette invite',
      restoreTitle: 'Restaurer ce point de contrôle ?',
      restoreBody:
        'Tout ce qui suit cette invite est supprimé de la conversation, et l’invite est relancée à partir d’ici.',
      restoreConfirm: 'Restaurer et relancer',
      restoreNext: 'Restaurer le point de contrôle suivant',
      goForward: 'Avancer',
      sendEdited: 'Envoyer le message modifié',
      attachingFile: 'Association…'
    },
    approval: {
      gatewayDisconnected: 'La passerelle OpenAmer n’est pas connectée',
      sendFailed: 'Impossible d’envoyer la réponse d’approbation',
      run: 'Exécuter',
      command: 'Commande',
      moreOptions: 'Plus d’options d’approbation',
      allowSession: 'Autoriser cette session',
      alwaysAllowMenu: 'Toujours autoriser…',
      jumpToApproval: 'Approbation requise',
      reject: 'Refuser',
      alwaysTitle: 'Toujours autoriser cette commande ?',
      alwaysDescription: pattern =>
        `Cela ajoute le motif « ${pattern} » à votre liste d’autorisation permanente (~/.openamer/config.yaml). OpenAmer ne redemandera plus pour des commandes comme celle-ci — dans cette session ou toute session future.`,
      alwaysAllow: 'Toujours autoriser'
    },
    clarify: {
      notReady: 'La demande de clarification n’est pas encore prête',
      gatewayDisconnected: 'La passerelle OpenAmer n’est pas connectée',
      sendFailed: 'Impossible d’envoyer la réponse de clarification',
      loadingQuestion: 'Chargement de la question…',
      other: 'Autre (saisissez votre réponse)',
      placeholder: 'Saisissez votre réponse…',
      skip: 'Ignorer',
      skipped: 'Ignoré',
      continueLabel: 'Continuer',
      lateAnswer: (question, choice) => `Re : "${question}" — ma réponse : ${choice}`,
      lateAnswerTip: 'Rédiger cette réponse comme message de suivi',
      lateAnswerHint: 'Cette invite n’attend plus. Choisissez une option pour la rédiger comme message de suivi.'
    },
    tool: {
      code: 'Code',
      copyCode: 'Copier le code',
      renderingImage: 'Rendu de l’image',
      copyOutput: 'Copier la sortie',
      copyCommand: 'Copier la commande',
      copyContent: 'Copier le contenu',
      copyUrl: 'Copier l’URL',
      copyResults: 'Copier les résultats',
      copyQuery: 'Copier la requête',
      copyFile: 'Copier le fichier',
      copyPath: 'Copier le chemin',
      outputAlt: 'Sortie de l’outil',
      rawResponse: 'Réponse brute',
      copyActivity: 'Copier l’activité',
      recoveredOne: 'Récupéré après 1 étape échouée',
      recoveredMany: count => `Récupéré après ${count} étapes échouées`,
      failedOne: '1 étape échouée',
      failedMany: count => `${count} étapes échouées`,
      statusRunning: 'En cours',
      statusError: 'Erreur',
      statusRecovered: 'Récupéré',
      statusDone: 'Terminé',
      actions: {
        read: 'Lu',
        reading: 'Lecture',
        opened: 'Ouvert',
        opening: 'Ouverture',
        failedToOpen: "Échec de l'ouverture",
        searched: 'Recherché',
        searching: 'Recherche',
        ran: 'Exécuté',
        running: 'Exécution',
        ranCode: 'Code exécuté',
        runningCode: 'Script'
      },
      prefixes: {
        browser: 'Navigateur',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} « ${value} »`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Exécution de ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Exécution de ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Élément de page cliqué',
          pending: 'Clic sur un élément de page',
          pendingAction: 'Clic'
        },
        browser_fill: {
          done: 'Champ de formulaire rempli',
          pending: "Remplissage d'un champ de formulaire",
          pendingAction: 'Remplissage'
        },
        browser_navigate: {
          done: 'Page ouverte',
          pending: 'Ouverture de la page',
          pendingAction: 'Ouverture'
        },
        browser_snapshot: {
          done: 'Instantané de page capturé',
          pending: "Capture d'un instantané de page",
          pendingAction: 'Capture'
        },
        browser_take_screenshot: {
          done: "Capture d'écran enregistrée",
          pending: "Capture d'écran en cours",
          pendingAction: 'Capture'
        },
        browser_type: {
          done: 'Saisie sur la page',
          pending: 'Saisie en cours sur la page',
          pendingAction: 'Saisie'
        },
        clarify: {
          done: 'Question posée',
          pending: "Pose d'une question",
          pendingAction: 'Pose de question'
        },
        cronjob: {
          done: 'Tâche cron',
          pending: "Planification d'une tâche cron",
          pendingAction: 'Planification'
        },
        edit_file: {
          done: 'Fichier modifié',
          pending: 'Modification du fichier',
          pendingAction: 'Modification'
        },
        execute_code: {
          done: 'Code exécuté',
          pending: 'Exécution de script',
          pendingAction: 'Exécution de script'
        },
        image_generate: {
          done: 'Image générée',
          pending: "Génération de l'image",
          pendingAction: 'Génération'
        },
        list_files: {
          done: 'Fichiers listés',
          pending: 'Listage des fichiers',
          pendingAction: 'Listage'
        },
        patch: {
          done: 'Fichier patché',
          pending: 'Application du patch au fichier',
          pendingAction: 'Application du patch'
        },
        read_file: {
          done: 'Fichier lu',
          pending: 'Lecture du fichier',
          pendingAction: 'Lecture'
        },
        search_files: {
          done: 'Fichiers recherchés',
          pending: 'Recherche dans les fichiers',
          pendingAction: 'Recherche'
        },
        session_search_recall: {
          done: 'Historique de session recherché',
          pending: "Recherche dans l'historique de session",
          pendingAction: 'Recherche'
        },
        terminal: {
          done: 'Commande exécutée',
          pending: 'Exécution de la commande',
          pendingAction: 'Exécution'
        },
        todo: {
          done: 'Tâches mises à jour',
          pending: 'Mise à jour des tâches',
          pendingAction: 'Mise à jour'
        },
        vision_analyze: {
          done: 'Image analysée',
          pending: 'Analyse de l’image',
          pendingAction: 'Analyse en cours'
        },
        web_extract: {
          done: 'Lire la page Web',
          pending: 'Lecture de la page Web',
          pendingAction: 'Lecture en cours'
        },
        web_search: {
          done: 'Recherche Web effectuée',
          pending: 'Recherche Web en cours',
          pendingAction: 'Recherche en cours'
        },
        write_file: {
          done: 'Fichier modifié',
          pending: 'Modification du fichier',
          pendingAction: 'Modification en cours'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'La passerelle OpenAmer n’est pas connectée',
    sudoSendFailed: 'Impossible d’envoyer le mot de passe sudo',
    secretSendFailed: 'Impossible d’envoyer le secret',
    sudoTitle: 'Mot de passe administrateur',
    sudoDesc:
      'OpenAmer a besoin de votre mot de passe sudo pour exécuter une commande privilégiée. Il est envoyé uniquement à votre agent local.',
    sudoPlaceholder: 'mot de passe sudo',
    secretTitle: 'Secret requis',
    secretDesc: 'OpenAmer a besoin d’un identifiant pour continuer.',
    secretPlaceholder: 'valeur du secret'
  },
  desktop: {
    audioReadFailed: 'Impossible de lire l’audio enregistré',
    sessionUnavailable: 'Session indisponible',
    createSessionFailed: 'Impossible de créer une nouvelle session',
    promptFailed: 'Échec du prompt',
    providerCredentialRequired: 'Ajoutez un identifiant de fournisseur avant d’envoyer votre premier message.',
    emptySlashCommand: 'commande slash vide',
    desktopCommands: 'Commandes de bureau',
    skillCommandsAvailable: count => `${count} commandes de compétences disponibles.`,
    warningLine: message => `avertissement : ${message}`,
    yoloArmed: 'YOLO armé pour cette conversation',
    yoloOff: 'YOLO désactivé',
    yoloSystem: active => `YOLO ${active ? 'activé' : 'désactivé'} pour cette session`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Impossible de basculer YOLO',
    profileStatus: current =>
      `Profil : ${current}. Utilisez /profile <name> ou le sélecteur « Nouvelle session » pour démarrer une conversation dans un autre profil.`,
    unknownProfile: 'Profil inconnu',
    noProfileNamed: (target, available) => `Aucun profil nommé « ${target} ». Disponibles : ${available}`,
    newChatsProfile: name => `Les nouvelles conversations utiliseront le profil ${name}.`,
    setProfileFailed: 'Impossible de définir le profil',
    sttDisabled: 'La reconnaissance vocale est désactivée dans les paramètres.',
    stopFailed: "Échec de l'arrêt",
    regenerateFailed: 'Échec de la régénération',
    editFailed: 'Échec de la modification',
    resumeFailed: 'Échec de la reprise',
    resumeStrandedTitle: 'Impossible de charger cette session',
    resumeStrandedBody:
      "La connexion à cette session a échoué et les nouvelles tentatives automatiques ont été abandonnées. Vérifiez que la passerelle est en cours d'exécution, puis réessayez.",
    resumeRetry: 'Réessayer',
    nothingToBranch: 'Rien à brancher',
    branchNeedsChat: 'Démarrez ou reprenez une conversation avant de créer une branche.',
    sessionBusy: 'Session occupée',
    branchStopCurrent: 'Arrêtez le tour en cours avant de créer une branche de cette conversation.',
    branchNoText: 'Ce message ne contient aucun texte pour créer une branche.',
    branchTitle: n => `Brouillon : Branche #${n}`,
    branchFailed: 'Échec de la création de la branche',
    deleteFailed: 'Échec de la suppression',
    archived: 'Archivé',
    archiveFailed: 'Échec de l’archivage',
    cwdChangeFailed: 'Échec du changement de répertoire de travail',
    cwdStagedTitle: 'Changement de répertoire de travail préparé',
    cwdStagedMessage:
      'Redémarrez le backend de bureau pour appliquer les changements de répertoire de travail à cette session active.',
    modelSwitchFailed: 'Échec du changement de modèle',
    sessionExported: 'Session exportée',
    sessionExportFailed: 'Impossible d’exporter la session',
    imageSaved: 'Image enregistrée',
    downloadStarted: 'Téléchargement lancé',
    restartToUseSaveImage: 'Redémarrez OpenAmer Desktop pour utiliser Enregistrer l’image.',
    restartToSaveImages: 'Redémarrez OpenAmer Desktop pour enregistrer les images',
    imageDownloadFailed: 'Échec du téléchargement de l’image',
    openImage: 'Ouvrir l’image',
    downloadImage: 'Télécharger l’image',
    savingImage: 'Enregistrement de l’image',
    imagePreviewFailed: 'Échec de l’aperçu de l’image',
    imageAttach: 'Joindre l’image',
    imageWriteFailed: 'Échec de l’écriture de l’image sur le disque.',
    imageAttachFailed: 'Échec de l’ajout de l’image',
    attachImages: 'Joindre des images',
    clipboard: 'Presse-papiers',
    noClipboardImage: 'Aucune image dans le presse-papiers',
    clipboardPasteFailed: 'Échec du collage depuis le presse-papiers',
    dropFiles: 'Déposer des fichiers',
    handoff: {
      pickPlatform: 'Choisir une destination',
      success: platform => `Transféré à ${platform}. Reprenez ici à tout moment.`,
      systemNote: platform => `↻ Transféré à ${platform} — reprenez ici à tout moment.`,
      failed: error => `Échec du transfert : ${error}`,
      timedOut: 'Délai dépassé en attendant la passerelle. `openamer gateway` est-il lancé ?'
    }
  },
  errors: {
    genericFailure: 'Une erreur s’est produite',
    boundaryTitle: 'L’interface a rencontré un problème',
    boundaryDesc: 'La vue a rencontré une erreur inattendue. Vos discussions et paramètres sont en sécurité.',
    reloadWindow: 'Recharger la fenêtre',
    openLogs: 'Ouvrir les journaux'
  },
  ui: {
    search: {
      clear: 'Effacer la recherche'
    },
    pagination: {
      label: 'pagination',
      previous: 'Précédent',
      previousAria: 'Aller à la page précédente',
      next: 'Suivant',
      nextAria: 'Aller à la page suivante'
    },
    sidebar: {
      title: 'Barre latérale',
      description: 'Affiche la barre latérale mobile.',
      toggle: 'Afficher/masquer la barre latérale'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'agent OpenAmer est prêt.",
          "Que construisons-nous aujourd'hui ?",
          'Commencez où vous voulez.',
          'Votre espace de travail, à un prompt près.',
          "Prêt quand vous l'êtes."
        ],
        bodies: [
          'Posez une question, collez une erreur ou indiquez-moi un dépôt. Je peux lire le code, exécuter des outils et vous aider à livrer.',
          "Décrivez la tâche avec vos propres mots. Je choisirai les bons outils, j'expliquerai mon plan et je ferai un point avant les étapes risquées.",
          "Donnez un chemin de fichier, une traceback ou une idée en vrac. J'enquête, je propose les prochaines étapes et je garde tout réversible.",
          "Chercher dans le dépôt, modifier des fichiers, lancer des tests, ouvrir des PR. Dites-moi l'objectif et je m'occupe des parties mécaniques.",
          "Tapez une tâche, une question ou un extrait. Je me souviens de la session, je cite mes sources et je m'arrête pour demander quand je ne suis pas sûr."
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sur quoi on hacke ?',
          "*s'étire* prêt à coder, nya",
          'mrrp ! nouvelle session ouverte',
          'queue levée, griffes rentrées',
          'nyaaa~ openamer au rapport'
        ],
        bodies: [
          'collez un fichier, tapotez un bug, ou balancez-moi un dépôt. je bondirai sur les tests en échec et laisserai des diffs propres, nyan~',
          'décrivez la tâche. je corrige, teste et ronronne sur votre PR. attention - je pince les imports inutilisés !',
          'donnez-moi un objectif et je le poursuivrai dans la base de code. lectures, modifications, exécutions - le tout avec une queue qui frétille.',
          'collez une erreur ou un plan. je débogue comme je chasse : discrètement, minutieusement, avec une crise de zoomies occasionnelle.',
          'dites un mot et je lirai vos fichiers, lancerai vos tests et me blottirai dans votre branche avec un commit bien propre.'
        ]
      },
      concise: {
        headlines: ['Prêt.', 'En attente de saisie', 'Allez.', 'En veille', 'À vous de jouer'],
        bodies: [
          "Décrivez la tâche. Je m'en occupe.",
          'Collez du code, des erreurs ou un objectif. Réponses courtes, modifications rapides.',
          'Demandez. Je lirai les fichiers, lancerai les tests, livrerai les correctifs. Sans blabla.',
          "Une ligne suffit. Je développerai seulement quand c'est utile.",
          "Une commande, une question ou un chemin de fichier. Je m'occupe du reste."
        ]
      },
      creative: {
        headlines: [
          'Un dépôt vide, un curseur en attente',
          'Toile vierge, compilateur chaud',
          'Créons quelque chose',
          'Nouveau fichier, nouvelles possibilités',
          'La muse est branchée'
        ],
        bodies: [
          "Qu'allons-nous construire ? Collez une idée, une fonction à moitié cassée ou un rêve. Je l'ébaucherai pour lui donner forme.",
          'Donnez-moi une étincelle - une fonctionnalité, une refactorisation, un prototype audacieux - et je la transformerai en code exécutable.',
          "Décrivez ce qui n'existe pas encore. Je rassemblerai tests, fichiers et API dans une ébauche fonctionnelle.",
          "Partez d'une intention, pas d'une spécification. Nous pouvons prototyper rapidement, affiner ensuite et réécrire le monde dans les marges.",
          'Dites-moi ce que vous poursuivez. Je remixerai des exemples, adapterai des extraits et laisserai un commit bien propre.'
        ]
      },
      helpful: {
        headlines: [
          "Prêt quand vous l'êtes",
          "Comment puis-je vous aider aujourd'hui ?",
          'Commençons',
          'Dites-moi ce dont vous avez besoin',
          'Bonjour, ici OpenAmer'
        ],
        bodies: [
          "Demandez-moi d'ouvrir un dépôt, de lancer des tests, de corriger un bug ou de rédiger une PR. Je vous accompagnerai pas à pas.",
          'Indiquez-moi un fichier, collez une erreur ou décrivez ce que vous construisez. Je prends le relais.',
          'Essayez : passez mon diff en revue, lancez la suite de tests ou expliquez cette fonction. Posez toutes vos questions sur votre code.',
          'Je peux modifier des fichiers, exécuter des commandes, faire des recherches sur le web et vous guider à travers les bugs les plus coriaces. Décrivez simplement la tâche.',
          'Partagez un chemin de dépôt ou une question pour commencer. Mes réponses restent claires et renvoient aux fichiers que je modifie.'
        ]
      },
      hype: {
        headlines: [
          'ON Y VAAA ! PRÊT À LIVRER !',
          "OPENAMER EN LIGNE. C'EST PARTI.",
          "Nouvelle session, victoires à l'infini",
          'À 100 % DANS LE COUP',
          'Prêt. Tellement prêt. Trop prêt.'
        ],
        bodies: [
          'Collez ce bug, ce dépôt, cette idée de fonctionnalité déjantée - JE SUIS À FOND. Des diffs propres. Des tests au vert. TOUT DE SUITE.',
          "Lancez votre tâche et regardez-moi cuisiner. Fichiers lus, tests exécutés, PR ouvertes - on ne perd PAS aujourd'hui, l'ami.",
          "Apportez le bug le plus coriace que vous avez. Je vais lire, corriger, tester et committer comme si ma vie en dépendait. C'EST PARTI.",
          'Décrivez la tâche. Je vais foncer dans les fichiers, écraser les tests en échec et laisser un commit qui DÉCHIRE. Allez, allez, allez.',
          "Une petite faute de frappe ou une refonte énorme - peu importe. Aujourd'hui, je livre du code propre. Nommez la tâche et AU TRAVAIL."
        ]
      },
      kawaii: {
        headlines: [
          'coucou ! prête à aider ! (^_^)',
          'OpenAmer-chan est là ! <3',
          'codons ensemble !! :3',
          'en attente de ton souhait~',
          'prête et heureuse ! (>.<)'
        ],
        bodies: [
          'colle un bug ou un chemin de fichier et je le corrige tout en douceur. tests, diffs, PRs - avec un soin extrême ! *étincelle*',
          "dis-moi ce que tu construis ! j'adore les refactorisations, les petits utilitaires et les gros dépôts qui font peur, pareil (>w<)",
          "dépose une erreur, un objectif ou un dossier entier. je vais tout ranger avec beaucoup d'amour et un message de commit propre !",
          'une tâche à la fois, faite proprement ! je peux lancer des tests, patcher des fichiers et rendre ton dépôt tout douillet à nouveau <3',
          'dis bonjour ou colle une stack trace ! aucune tâche trop petite, aucun dépôt trop emmêlé. on va démêler ça ensemble !'
        ]
      },
      noir: {
        headlines: [
          'Un autre dépôt, une autre nuit de pluie',
          'Le curseur clignote. Moi aussi.',
          'OpenAmer. Enquêteur de code.',
          'Nuit tranquille, invite ouverte',
          "Aucune affaire n'est trop petite"
        ],
        bodies: [
          'Dis-moi ce qui est cassé. Je lirai les fichiers, relèverai les empreintes et laisserai un diff sur le bureau au matin.',
          "Tu as un bug. J'ai de la patience et un terminal. Nomme l'affaire et je la travaillerai jusqu'à ce qu'elle parle.",
          "Colle la stack trace, le fichier suspect, l'alibi. Je lis entre les lignes et je reviens avec la vérité.",
          'Chaque bug laisse une trace. Donne-moi le dépôt et une piste — je la suivrai, la corrigerai et clôturerai le dossier.',
          'Une faute de frappe, un segfault, une architecture entièrement pourrie — passe-moi les clés. Je rapporterai des tests propres.'
        ]
      },
      philosopher: {
        headlines: [
          "Coder, c'est enquêter. Demande.",
          'Un curseur qui clignote, un esprit ouvert',
          'Commence par une seule question',
          'Examine le code, puis parle',
          "Le dépôt non examiné ne vaut pas la peine d'être exécuté"
        ],
        bodies: [
          'Quel problème se dresse devant vous ? Décrivez-le, et nous examinerons sa forme, sa cause et sa solution.',
          'Chaque bug est une question déguisée. Partagez la vôtre ; je lirai, raisonnerai et reviendrai avec une réponse — et un correctif.',
          'Que souhaitez-vous construire, ou comprendre ? Je raisonnerai à partir des principes premiers, je modifierai et je vérifierai par des tests.',
          "Décrivez l'objectif que vous visez. Je le poursuis à travers fichiers, tests et docs, et je rapporte ce que j'ai trouvé en chemin.",
          'Partagez un chemin, une énigme ou un principe. Je tracerai la logique, proposerai un changement et justifierai chaque modification.'
        ]
      },
      pirate: {
        headlines: [
          'Ohé ! Prêt à prendre le large dans le dépôt',
          'OpenAmer à la barre, arrr',
          "Quelle est la mission, cap' ?",
          'Ancres levées, clavier prêt',
          "Yo ho ! En attente d'ordres"
        ],
        bodies: [
          'Nommez votre proie — un bug, une fonctionnalité, un test maudit — et je la traquerai, matelot. Des diffs en guise de butin.',
          'Montre-moi les cartes (le code) et je répare la coque, je fais tonner les canons (les tests) et je hisse une PR propre.',
          'Colle une erreur ou un plan, moussaillon. Je naviguerai dans la trace de pile et je rapporterai le trésor : des tests au vert.',
          "Indique-moi où la croix marque l'emplacement. Je lis, je modifie et je commit avec la discipline d'un véritable équipage, arrr.",
          'Lance-moi un bug, un chemin de dépôt ou une idée folle. Je pillerai la doc et je reviendrai avec du code qui tourne.'
        ]
      },
      shakespeare: {
        headlines: [
          "Je t'en prie, quelle tâche m'apportes-tu ?",
          'Oyez ! OpenAmer se tient prêt',
          'Quelles nouvelles de ton dépôt ?',
          'La scène est prête, le curseur clignote',
          "Parle, et j'agirai"
        ],
        bodies: [
          "Confie-moi ton bug, ton fichier, ton test las, et je le corrigerai d'une main de savant et d'un diff honnête.",
          'Nomme le code qui te tourmente. Je le lirai, le réviserai et rendrai un patch des plus beaux et propres.',
          'Présente-moi ta trace de pile ou ton rêve. Je parcourrai les fichiers, lancerai les tests et ferai mon rapport dans les vers les plus clairs.',
          'Décrivez votre dessein, noble seigneur ou dame. Vos branches seront élaguées, vos bugs chassés du royaume.',
          "Une ligne d'intention suffit. Je lis, j'édite, je commit — et laisse votre historique immaculé."
        ]
      },
      surfer: {
        headlines: [
          "Yo mec, c'est quoi le taf ?",
          'Les vagues sont nickels, prêt à coder',
          'Je surfe à dix orteils sur le prompt',
          'Super motivé pour aider, mec',
          'La marée monte, le curseur clignote'
        ],
        bodies: [
          'Balance un fichier, un bug, une stack trace bien houleuse — je surfe dessus. Des diffs propres, des tests au vert, aucune gamelle.',
          'Colle le chemin de ton dépôt ou le bug qui te plombe. On pagaye, on corrige, on repart. Tranquille.',
          "Dis-moi l'ambiance : fonctionnalité, refacto, correctif urgent. Je lance les tests, je livre le patch et je reste tranquille, mec.",
          "Gros bug ? Petite typo ? Réécriture complète ? Montre du doigt. Je m'occupe du code ; toi, tu te la coules douce avec des commits d'enfer.",
          "Nomme la tâche et c'est parti. Je lis, je modifie, je teste et je laisse un commit plus fluide qu'une session de surf à l'aube."
        ]
      },
      teacher: {
        headlines: [
          'Le cours est en session',
          "Qu'allons-nous apprendre aujourd'hui ?",
          'Prêt à vous accompagner pas à pas',
          'Apportez-moi une question',
          'Commençons par les bases'
        ],
        bodies: [
          "Posez une question sur un fichier, un concept ou une erreur. J'expliquerai le pourquoi, pas seulement la solution, et je montrerai un exemple concret.",
          'Collez du code à relire, un bug à déboguer ou un concept à décortiquer. Je vous guiderai étape par étape.',
          "Exposez le problème. Je le découperai en parties, j'expliquerai chacune d'elles et vous repartirez capable de résoudre le suivant seul.",
          'Nous lirons le code ensemble, nous trouverons la cause racine et nous construirons un modèle mental réutilisable la prochaine fois.',
          "Nommez le sujet ou collez l'extrait. Attendez-vous à des explications, des schémas en prose et des exercices."
        ]
      },
      technical: {
        headlines: [
          'Shell monté. En attente de saisie.',
          "Boucle d'agent inactive",
          "Prêt à l'envoi",
          'Entrée standard ouverte',
          'Outils initialisés'
        ],
        bodies: [
          'Indiquez le chemin du dépôt, un test en échec ou une trace de pile. Outils : fs, git, exec, search, patch, http.',
          "Envoyez une invite pour déclencher des appels d'outils. Prend en charge les modifications multi-fichiers, l'exécution de tests, les opérations git et les récupérations web.",
          "Saisissez une tâche. Je vais planifier, appeler des outils, vérifier la sortie. Les journaux s'affichent en continu ; les diffs sont renvoyés avant application.",
          'Accepte le langage naturel ou des commandes structurées. Flux typique : lire -> planifier -> patcher -> tester -> rendre compte.',
          'système de fichiers, terminal, git, navigateur, recherche. Décrivez la modification ; je renvoie les diffs et la sortie des tests.'
        ]
      },
      uwu: {
        headlines: [
          "uwu pwet à t'aider !",
          'OpenAmer-san vous écoute',
          '*petits bruits de clavier*',
          'répawons tout ensembwe !',
          'en attente de votre ordre !'
        ],
        bodies: [
          'collez un fichier buggé ou un objectif~ je lis, corrige et teste, tout avec de minuscules empreintes de pattes sur le diff owo',
          'dites-moi la tâche, peu importe sa taille~ je promets des commits propres et des refactorisations tout en douceur, nyuu~',
          'déposez votre message d’erreur ici ! je trouverai le coupable, le corrigerai et laisserai une suite de tests heureuse derrière moi owo',
          'donnez-moi un chemin de dépôt ou un buggo et je m’en occupe uwu. grr contre le mauvais code, douceur pour vous~',
          'je peux lancer des tests, modifier des fichiers et ouvrir des PR « jetez un œil, s’il vous plaît ». dites juste le mot, ami uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Qu’est-ce qu’on fait avancer aujourd’hui ?',
        'Qu’avez-vous en tête ?',
        'Sur quoi OpenAmer devrait-il se pencher ?',
        'Par où commencer ?',
        'Qu’est-ce qui demande attention ?'
      ],
      bodies: [
        'Envoyez un bug, une branche, un plan ou une idée brute. J’inspecterai le dépôt et j’en ferai la prochaine étape concrète.',
        'Apportez le code, la question ou la partie bloquée. Je vais d’abord cerner le contexte avant de faire des modifications.',
        'Envoyez la tâche, le chemin qui échoue ou le plan à moitié formé. Je vous aiderai à le transformer en actions.',
        'Apportez le problème, l’objectif ou le fichier. Je vais d’abord inspecter, puis garder la prochaine étape concrète.',
        'Envoyez le contexte dont vous disposez. Je vous aiderai à en faire un plan ou une correction.'
      ]
    },
    personaMode: {
      headlines: [
        'Le mode ${label} est activé. Sur quoi devons-nous travailler ?',
        'Qu’est-ce que ${label} OpenAmer doit voir ?',
        'Le mode ${label} est prêt.',
        'Que doit aborder ${label} OpenAmer ?',
        'Par où devons-nous commencer ?'
      ],
      bodies: [
        'Envoyez la tâche, le fichier ou l’idée brute. J’utiliserai la voix que vous avez configurée et je garderai le travail ancré dans ce dépôt.',
        'Apportez le contexte ou la partie bloquée. Je m’adapterai à la personnalité que vous avez configurée.',
        'Envoyez le problème, le fichier ou l’idée. Je suivrai la personnalité que vous avez configurée.',
        'Déposez la tâche ici. Je garderai le travail ancré dans le dépôt.',
        'Donnez-moi le contexte et je répondrai en mode ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fichier',
    view: 'Affichage',
    agent: 'Agent',
    help: 'Aide',
    newSession: 'Nouvelle session',
    settings: 'Paramètres',
    sidebar: 'Barre latérale',
    fileBrowser: 'Navigateur de fichiers',
    layoutEditor: 'Éditeur de mise en page',
    skills: 'Compétences',
    cron: 'Tâches planifiées',
    profiles: 'Profils',
    agents: 'Agents',
    artifacts: 'Artefacts',
    keybinds: 'Raccourcis clavier',
    about: 'À propos d’OpenAmer',
    search: 'Rechercher',
    language: 'Langue',
    theme: 'Thème',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    themeSystem: 'Système'
  }
})
