import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/it'

// it — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const it = defineLocale({
  common: {
    apply: 'Applica',
    back: 'Indietro',
    save: 'Salva',
    saving: 'Salvataggio…',
    cancel: 'Annulla',
    change: 'Modifica',
    choose: 'Scegli',
    clear: 'Cancella',
    close: 'Chiudi',
    collapse: 'Comprimi',
    confirm: 'Conferma',
    connect: 'Connetti',
    connecting: 'Connessione',
    continue: 'Continua',
    copied: 'Copiato',
    copy: 'Copia',
    copyFailed: 'Copia non riuscita',
    delete: 'Elimina',
    docs: 'Documentazione',
    done: 'Fatto',
    error: 'Errore',
    expand: 'Espandi',
    failed: 'Non riuscito',
    formatJson: 'Formatta JSON',
    free: 'Gratis',
    loading: 'Caricamento…',
    notSet: 'Non impostato',
    refresh: 'Aggiorna',
    remove: 'Rimuovi',
    replace: 'Sostituisci',
    retry: 'Riprova',
    run: 'Esegui',
    send: 'Invia',
    set: 'Imposta',
    skip: 'Salta',
    update: 'Aggiorna',
    tryHint: term => `Prova “${term}”`,
    on: 'Attivo',
    off: 'Disattivo'
  },
  fileMenu: {
    revealFinder: 'Mostra nel Finder',
    revealExplorer: 'Mostra in Esplora file',
    revealFileManager: 'Apri la cartella di destinazione',
    revealInSidebar: 'Mostra nell’albero dei file',
    copyPath: 'Copia percorso',
    copyRelativePath: 'Copia percorso relativo',
    rename: 'Rinomina…',
    delete: 'Elimina',
    renameTitle: 'Rinomina',
    renameLabel: 'Nuovo nome',
    deleteTitle: name => `Eliminare ${name}?`,
    deleteBody: 'Verrà spostato nel Cestino: puoi ripristinarlo da lì.',
    pathCopied: 'Percorso copiato'
  },
  boot: {
    ready: 'OpenAmer Desktop è pronto',
    desktopBootFailedWithMessage: message => `Avvio del desktop non riuscito: ${message}`,
    steps: {
      connectingGateway: 'Connessione al gateway del desktop',
      loadingSettings: 'Caricamento impostazioni OpenAmer',
      loadingSessions: 'Caricamento sessioni recenti',
      startingDesktopConnection: 'Avvio connessione desktop',
      startingOpenAmerDesktop: 'Avvio di OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Il processo OpenAmer in background è terminato.',
      backgroundExitedDuringStartup: 'Il processo OpenAmer in background è terminato durante l’avvio.',
      backendStopped: 'Backend arrestato',
      desktopBootFailed: 'Avvio del desktop non riuscito',
      gatewayConnectionLost: 'Connessione al gateway persa',
      gatewaySignInRequired: 'Accesso al gateway richiesto',
      ipcBridgeUnavailable: 'Il bridge IPC del desktop non è disponibile.'
    },
    failure: {
      title: 'OpenAmer non è riuscito ad avviarsi',
      description:
        'Il gateway in background non si è avviato. Prova uno dei passaggi di recupero qui sotto. Qui non viene eliminato nulla: chat e impostazioni restano al loro posto.',
      remoteTitle: 'Accesso al gateway remoto richiesto',
      remoteDescription:
        'La sessione del gateway remoto è scaduta. Accedi di nuovo per riconnetterti. Qui non viene eliminato nulla: chat e impostazioni restano al loro posto.',
      retry: 'Riprova',
      repairInstall: 'Ripara installazione',
      useLocalGateway: 'Usa gateway locale',
      gatewaySettings: 'Impostazioni gateway',
      back: 'Indietro',
      openLogs: 'Apri i log',
      repairHint: 'La riparazione esegue di nuovo l’installer e può richiedere qualche minuto su una macchina nuova.',
      remoteSignInHint: signInLabel =>
        `Disconnette la sessione salvata del browser remoto, quindi apre ${signInLabel}. Usa "Usa gateway locale" per tornare al backend integrato.`,
      signOutAndSignIn: 'Disconnetti e accedi',
      remoteFailureHint: 'Controlla URL e accesso nelle impostazioni del gateway, oppure passa al gateway locale.',
      hideRecentLogs: 'Nascondi log recenti',
      showRecentLogs: 'Mostra log recenti',
      signedInTitle: 'Accesso effettuato',
      signedInMessage: 'Riconnessione al gateway remoto…',
      signInIncompleteTitle: 'Accesso incompleto',
      signInIncompleteMessage: 'La finestra di accesso si è chiusa prima del termine dell’autenticazione.',
      signInFailed: 'Accesso non riuscito',
      signInToRemoteGateway: 'Accedi al gateway remoto',
      signInWithProvider: provider => `Accedi con ${provider}`,
      identityProvider: 'il tuo provider di identità'
    }
  },
  notifications: {
    region: 'Notifiche',
    hide: 'Nascondi',
    show: 'Mostra',
    more: count => `${count} in più ${count === 1 ? 'notifica' : 'notifiche'}`,
    clearAll: 'Cancella tutto',
    dismiss: 'Ignora notifica',
    details: 'Dettagli',
    copyDetail: 'Copia dettaglio',
    copyDetailFailed: 'Impossibile copiare il dettaglio della notifica',
    backendOutOfDateTitle: 'Backend non aggiornato',
    backendOutOfDateMessage:
      'Il tuo backend OpenAmer è più vecchio di questa build desktop e potrebbe non funzionare correttamente. Aggiornalo per allinearli.',
    installMethodUnsupportedTitle: 'Metodo di installazione non supportato',
    updateOpenAmer: 'Aggiorna OpenAmer',
    updateReadyTitle: 'Aggiornamento pronto',
    updateReadyMessage: count => `${count} nuova ${count === 1 ? 'modifica' : 'modifiche'} disponibile.`,
    seeWhatsNew: 'Vedi le novità',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT richiede ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs ha rifiutato la chiave API (401).',
      gatewayAuthFailed: 'Autenticazione del gateway non riuscita — controlla la tua API_SERVER_KEY.',
      methodNotAllowed:
        'Il backend desktop ha rifiutato la richiesta (405 Method Not Allowed). Prova a riavviare OpenAmer Desktop.',
      microphonePermission: 'L’autorizzazione del microfono è stata negata.',
      openaiRejectedApiKey: 'OpenAI ha rifiutato la chiave API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha rifiutato la chiave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS richiede VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configura la voce-in-testo per usare la modalità vocale.',
      couldNotStartSession: 'Impossibile avviare la sessione vocale',
      microphoneAccessDenied: 'Accesso al microfono negato.',
      microphoneConstraintsUnsupported: 'I vincoli del microfono non sono supportati su questo dispositivo.',
      microphoneFailed: 'Microfono non riuscito',
      microphoneInUse: 'Il microfono è già in uso da un’altra app.',
      microphonePermissionDenied: 'L’autorizzazione del microfono è stata negata.',
      microphoneStartFailed: 'Impossibile avviare la registrazione del microfono.',
      microphoneUnsupported: 'Questo ambiente non supporta la registrazione del microfono.',
      noMicrophone: 'Nessun microfono trovato.',
      noSpeechDetected: 'Nessun parlato rilevato',
      playbackFailed: 'Riproduzione vocale non riuscita',
      recordingFailed: 'Registrazione vocale non riuscita',
      transcriptionFailed: 'Trascrizione vocale non riuscita',
      transcriptionUnavailable: 'La trascrizione vocale non è ancora disponibile.',
      tryRecordingAgain: 'Prova a registrare di nuovo.',
      unavailable: 'Voce non disponibile'
    },
    native: {
      approvalTitle: 'Approvazione richiesta',
      approveAction: 'Approva',
      rejectAction: 'Rifiuta',
      inputTitle: 'Input richiesto',
      inputBody: 'OpenAmer attende la tua risposta.',
      turnDoneTitle: 'OpenAmer ha terminato',
      turnDoneBody: 'La risposta è pronta.',
      turnErrorTitle: 'Il turno non è riuscito',
      backgroundDoneTitle: 'Attività in background completata',
      backgroundFailedTitle: 'Attività in background non riuscita',
      creditsTitle: 'Crediti'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivo — display remoto rilevato (${reason}). L'accelerazione GPU è disattivata per evitare sfarfallio.`
  },
  billingBlock: {
    titleOpenamer: 'Crediti OpenAmer esauriti',
    titleProvider: provider => `Crediti esauriti — ${provider}`,
    fallbackMessage: 'Il tuo account non ha più crediti. Aggiungi crediti per continuare.',
    openBilling: 'Apri la fatturazione',
    addCredits: 'Aggiungi crediti',
    dismiss: 'Ignora'
  },
  titlebar: {
    hideSidebar: 'Nascondi barra laterale',
    showSidebar: 'Mostra barra laterale',
    search: 'Cerca',
    searchTitle: 'Cerca sessioni, viste e azioni',
    swapSidebarSides: 'Cambia lato della barra laterale',
    swapSidebarSidesTitle: 'Scambia i lati di sessioni ed esploratore file',
    hideRightSidebar: 'Nascondi barra laterale destra',
    showRightSidebar: 'Mostra barra laterale destra',
    muteHaptics: 'Disattiva feedback aptico',
    unmuteHaptics: 'Attiva feedback aptico',
    openSettings: 'Apri impostazioni',
    openStarmap: 'Apri grafo della memoria',
    openKeybinds: 'Scorciatoie da tastiera',
    layoutEditor: 'Editor di layout',
    layoutEditorTitle: 'Editor di layout — Cmd/Ctrl+clic ripristina il layout',
    minimize: 'Riduci a icona',
    maximize: 'Ingrandisci',
    closeWindow: 'Chiudi'
  },
  keybinds: {
    title: 'Scorciatoie da tastiera',
    subtitle: open => `Fai clic su una scorciatoia per riassegnarla · ${open} riapre questo pannello.`,
    search: 'Cerca scorciatoie…',
    rebind: 'Riassegna',
    reset: 'Ripristina predefinito',
    resetAll: 'Ripristina tutto',
    pressKey: 'Premi un tasto…',
    set: 'Imposta',
    conflictWith: label => `Assegnata anche a “${label}”`,
    categories: {
      composer: 'Compositore',
      profiles: 'Profili',
      session: 'Sessione',
      navigation: 'Navigazione',
      view: 'Visualizza'
    },
    actions: {
      'keybinds.openPanel': 'Apri scorciatoie da tastiera',
      'nav.commandPalette': 'Apri tavolozza comandi',
      'nav.commandCenter': 'Apri centro comandi',
      'nav.settings': 'Apri impostazioni',
      'nav.profiles': 'Apri profili',
      'nav.skills': 'Apri competenze',
      'nav.messaging': 'Apri messaggistica',
      'nav.artifacts': 'Apri artefatti',
      'nav.cron': 'Apri attività pianificate',
      'nav.agents': 'Apri agenti',
      'session.new': 'Nuova sessione',
      'session.newTab': 'Nuova scheda sessione',
      'session.newWindow': 'Nuova finestra',
      'session.next': 'Sessione successiva',
      'session.prev': 'Sessione precedente',
      'session.slot.1': 'Passa alla sessione recente 1',
      'session.slot.2': 'Passa alla sessione recente 2',
      'session.slot.3': 'Passa alla sessione recente 3',
      'session.slot.4': 'Passa alla sessione recente 4',
      'session.slot.5': 'Passa alla sessione recente 5',
      'session.slot.6': 'Passa alla sessione recente 6',
      'session.slot.7': 'Passa alla sessione recente 7',
      'session.slot.8': 'Passa alla sessione recente 8',
      'session.slot.9': 'Passa alla sessione recente 9',
      'session.focusSearch': 'Cerca sessioni',
      'session.togglePin': 'Fissa / rimuovi fissaggio sessione corrente',
      'workspace.newWorktree': 'Nuovo worktree',
      'composer.focus': 'Metti a fuoco il compositore',
      'composer.modelPicker': 'Apri selettore modello',
      'composer.voice': 'Avvia / interrompi conversazione vocale',
      'view.toggleSidebar': 'Mostra/nascondi barra laterale sessioni',
      'view.toggleRightSidebar': 'Mostra/nascondi browser file',
      'view.toggleReview': 'Mostra/nascondi pannello revisione',
      'view.showFiles': 'Mostra file browser',
      'view.showTerminal': 'Attiva/disattiva terminale',
      'view.newTerminal': 'Nuovo terminale',
      'view.nextTerminal': 'Terminale successivo',
      'view.prevTerminal': 'Terminale precedente',
      'view.closeTerminal': 'Chiudi terminale',
      'view.terminalSelection': 'Invia selezione del terminale al compositore',
      'view.closeTab': 'Chiudi scheda',
      'view.reopenTab': 'Riapri scheda chiusa',
      'view.flipPanes': 'Inverti i lati della barra laterale',
      'appearance.toggleMode': 'Attiva/disattiva chiaro / scuro',
      'profile.default': 'Passa al profilo predefinito',
      'profile.switch.1': 'Passa al profilo 1',
      'profile.switch.2': 'Passa al profilo 2',
      'profile.switch.3': 'Passa al profilo 3',
      'profile.switch.4': 'Passa al profilo 4',
      'profile.switch.5': 'Passa al profilo 5',
      'profile.switch.6': 'Passa al profilo 6',
      'profile.switch.7': 'Passa al profilo 7',
      'profile.switch.8': 'Passa al profilo 8',
      'profile.switch.9': 'Passa al profilo 9',
      'profile.switch.10': 'Passa al profilo 10',
      'profile.switch.11': 'Passa al profilo 11',
      'profile.switch.12': 'Passa al profilo 12',
      'profile.switch.13': 'Passa al profilo 13',
      'profile.switch.14': 'Passa al profilo 14',
      'profile.switch.15': 'Passa al profilo 15',
      'profile.switch.16': 'Passa al profilo 16',
      'profile.switch.17': 'Passa al profilo 17',
      'profile.switch.18': 'Passa al profilo 18',
      'profile.next': 'Profilo successivo',
      'profile.prev': 'Profilo precedente',
      'profile.toggleAll': 'Mostra/nascondi vista tutti i profili',
      'profile.create': 'Crea profilo',
      'composer.send': 'Invia messaggio',
      'composer.newline': 'Inserisci nuova riga',
      'composer.steer': 'Guida il turno in corso',
      'composer.queue': 'Accoda messaggio',
      'composer.sendQueued': 'Invia il prossimo turno in coda',
      'composer.mention': 'Riferimenti a file, cartelle, URL',
      'composer.slash': 'Palette comandi slash',
      'composer.help': 'Guida rapida',
      'composer.history': 'Alterna popover / cronologia',
      'composer.cancel': 'Chiudi popover · annulla esecuzione'
    }
  },
  language: {
    label: 'Lingua',
    description: 'Scegli la lingua dell’interfaccia desktop.',
    saving: 'Salvataggio lingua…',
    saveError: 'Aggiornamento della lingua non riuscito',
    switchTo: 'Cambia lingua',
    searchPlaceholder: 'Cerca lingue…',
    noResults: 'Nessuna lingua trovata'
  },
  settings: {
    closeSettings: 'Chiudi impostazioni',
    exportConfig: 'Esporta configurazione',
    importConfig: 'Importa configurazione',
    resetToDefaults: 'Ripristina predefiniti',
    resetConfirm: 'Ripristinare tutte le impostazioni ai valori predefiniti di OpenAmer?',
    exportFailed: 'Esportazione non riuscita',
    resetFailed: 'Ripristino non riuscito',
    nav: {
      providers: 'Provider',
      providerAccounts: 'Account',
      providerApiKeys: 'Chiavi API',
      providerCustomEndpoints: 'Endpoint personalizzati',
      gateway: 'Accesso',
      apiKeys: 'Strumenti e Chiavi',
      keybinds: 'Scorciatoie tastiera',
      keysTools: 'Strumenti',
      keysSettings: 'Impostazioni',
      mcp: 'MCP',
      archivedChats: 'Chat archiviate',
      about: 'Informazioni',
      billing: 'Fatturazione',
      notifications: 'Notifiche',
      plugins: 'Estensioni',
      groups: {
        chat: 'Chat e risposte',
        connect: 'Accesso e chiavi',
        behavior: 'Comportamento',
        surface: 'Interfaccia',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Visualizzazione',
        language: 'Lingua',
        pet: 'Compagno',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modello principale',
        fallback: 'Modelli di riserva',
        auxiliary: 'Modelli ausiliari',
        subagents: 'Subagenti',
        moa: 'Miscela di agenti'
      }
    },
    plugins: {
      title: 'Plugin desktop',
      blurb:
        'Estensioni UI caricate in questa app — incluse nella build o aggiunte alla cartella desktop-plugins (comprese quelle scritte da OpenAmer). La disattivazione scarica un plugin a caldo e rimane valida ai riavvii.',
      count: n => `${n} installati`,
      openFolder: 'Apri cartella plugin',
      rescan: 'Riscansiona',
      reveal: 'Mostra nel file manager',
      enable: 'Attiva',
      disable: 'Disattiva',
      failed: 'non riuscito',
      empty: 'Nessun plugin desktop ancora installato.',
      kinds: {
        bundled: 'incluso',
        disk: 'su disco',
        runtime: 'tempo di esecuzione'
      },
      manage: "Gestisci plugin dell'agente"
    },
    notifications: {
      title: 'Notifiche',
      intro:
        "Notifiche native del desktop, separate dai toast nell'app. Sono locali al dispositivo — ogni computer mantiene le proprie impostazioni.",
      enableAll: 'Abilita le notifiche',
      enableAllDesc: 'Interruttore generale. Disattivalo per silenziare tutte le notifiche qui sotto.',
      focusedHint: 'Gli avvisi di completamento si attivano solo mentre OpenAmer è in background.',
      kinds: {
        approval: {
          label: 'Approvazione necessaria',
          description: 'Un comando attende la tua approvazione o il tuo rifiuto.'
        },
        input: {
          label: 'Input necessario',
          description: 'OpenAmer ha fatto una domanda o richiede una password o un segreto.'
        },
        turnDone: {
          label: 'Risposta pronta',
          description: 'Un turno è terminato mentre OpenAmer era in background.'
        },
        turnError: {
          label: 'Turno non riuscito',
          description: 'Un turno è terminato con un errore.'
        },
        backgroundDone: {
          label: 'Attività in background terminata',
          description: 'Un comando di terminale eseguito in background è stato completato.'
        },
        credits: {
          label: 'Avvisi sui crediti',
          description: "L'accesso ai crediti è sospeso o ripristinato."
        }
      },
      test: 'Invia notifica di prova',
      testTitle: 'OpenAmer',
      testBody: 'Le notifiche funzionano.',
      testSent:
        'Test inviato. Se non appare nulla, controlla le autorizzazioni di notifica del sistema operativo e Focus/Non disturbare.',
      testUnsupported: 'Questo sistema non supporta le notifiche native.',
      completionSoundTitle: 'Suono di completamento',
      completionSoundDesc: "Riproduce al termine di un turno dell'agente. Scegli un preset e ascoltalo qui.",
      completionSoundPreview: 'Anteprima'
    },
    sections: {
      model: 'Modello',
      chat: 'Chat',
      appearance: 'Aspetto',
      workspace: 'Area di lavoro',
      safety: 'Sicurezza',
      memory: 'Memoria e Contesto',
      voice: 'Voce',
      advanced: 'Avanzate'
    },
    searchPlaceholder: {
      about: 'Informazioni su OpenAmer Desktop',
      config: 'Cerca nelle impostazioni...',
      gateway: 'Connessione gateway...',
      keys: 'Cerca chiavi API...',
      mcp: 'Cerca server MCP...',
      sessions: 'Cerca sessioni archiviate...'
    },
    modeOptions: {
      light: {
        label: 'Chiaro',
        description: 'Superfici luminose'
      },
      dark: {
        label: 'Scuro',
        description: 'Spazio a basso abbagliamento'
      },
      system: {
        label: 'Sistema',
        description: 'Segui l’aspetto del sistema'
      }
    },
    appearance: {
      title: 'Aspetto',
      intro:
        'Queste sono preferenze di visualizzazione solo per il desktop. La modalità controlla la luminosità; il tema controlla la palette degli accenti e lo stile della chat.',
      colorMode: 'Modalità colore',
      colorModeDesc: 'Scegli una modalità fissa o lascia che OpenAmer segua le impostazioni di sistema.',
      toolViewTitle: 'Visualizzazione chiamate strumenti',
      toolViewDesc: 'Prodotto nasconde i dati grezzi degli strumenti; Tecnico mostra input/output completi.',
      uiScaleTitle: 'Scala interfaccia',
      uiScaleDesc: (percent: number) =>
        `Ridimensiona testo e controlli in tutta l’app. Cmd/Ctrl con +, - e 0 funziona anch’esso. Attuale: ${percent}%.`,
      translucencyTitle: 'Trasparenza finestra',
      translucencyDesc: 'Vedi il desktop attraverso l’intera finestra. Solo macOS e Windows.',
      backdropTitle: 'Sfondo chat',
      backdropDesc: 'La tenue immagine della statua dietro la conversazione.',
      embedsTitle: 'Contenuti incorporati',
      embedsDesc:
        'Le anteprime si caricano da siti di terze parti (YouTube, X, …). Chiedi mostra un segnaposto finché non autorizzi ciascuno; Sempre li carica in automatico; Disattivato mantiene i semplici link.',
      embedsAsk: 'Chiedi',
      embedsAlways: 'Sempre',
      embedsOff: 'Disattivato',
      embedsReset: (count: number) => `Reset ${count} consentito ${count === 1 ? 'servizio' : 'servizi'}`,
      product: 'Prodotto',
      productDesc: 'Attività strumenti amichevole con riassunti concisi.',
      technical: 'Tecnico',
      technicalDesc: 'Include argomenti/risultati grezzi e dettagli di basso livello.',
      themeTitle: 'Tema',
      themeDesc: 'Solo palette desktop. La modalità selezionata si applica sopra.',
      themeProfileNote: profile => `Salvato per il profilo ${profile} — ogni profilo conserva il proprio tema.`,
      installTitle: 'Installa da VS Code',
      installDesc:
        'Incolla un ID estensione del Marketplace (es. dracula-theme.theme-dracula) per convertirne il tema colori in una palette desktop.',
      installPlaceholder: 'editore.estensione',
      installButton: 'Installa',
      installing: 'Installazione…',
      installError: 'Impossibile installare quel tema.',
      installed: name => `“${name}” installato.`,
      removeTheme: 'Rimuovi tema',
      importedBadge: 'Importato',
      pet: {
        title: 'Mascotte',
        intro:
          "Adotta una mascotte petdex animata che fluttua sopra l'app e reagisce a ciò che fa OpenAmer: corre mentre gli strumenti vengono eseguiti, festeggia in caso di successo e fa il broncio in caso di errori.",
        restartHint:
          "Le mascotte richiedono un rapido riavvio — l'app in esecuzione è stata avviata prima che questa funzione fosse aggiunta. Esci e riapri OpenAmer, poi torna qui.",
        on: 'Attivo',
        off: 'Disattivo',
        scaleTitle: 'Dimensione',
        scaleDesc: 'Ridimensiona la mascotte fluttuante. Si applica subito ovunque.',
        roamTitle: 'Vaga',
        roamDesc: 'Lascia che la mascotte vaghi da sola nella finestra quando è inattiva.',
        chooseTitle: 'Scegli una mascotte',
        chooseDesc: 'Selezionarne una la installa (se necessario) e la rende attiva.',
        searchPlaceholder: 'Cerca mascotte…',
        unreachable: 'Impossibile raggiungere la galleria petdex. Controlla la connessione e riapri questa pagina.',
        noMatch: query => `Nessuna mascotte corrisponde a "${query}".`,
        installedTag: 'installata',
        generatedTag: 'Generata',
        countCapped: (cap, total) => `Visualizzate ${cap} di ${total} — digita per restringere.`,
        count: n => `${n} ${n === 1 ? 'animale' : 'animali'}.`,
        uninstall: name => `Disinstalla ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Eliminare ${name}?`,
        deleteBody: 'Questo elimina definitivamente la mascotte — non può essere reinstallata.',
        deleteConfirm: 'Elimina',
        rename: name => `Rinomina ${name}`,
        renameTitle: 'Rinomina animale',
        renamePlaceholder: "Dai un nome all'animale",
        renameSave: 'Salva',
        exportPet: name => `Esporta ${name}`,
        adoptFailed: slug => `Impossibile adottare ${slug}`,
        uninstallFailed: slug => `Impossibile disinstallare ${slug}`,
        renameFailed: slug => `Impossibile rinominare ${slug}`,
        exportFailed: slug => `Impossibile esportare ${slug}`,
        noneAvailable: 'Nessun animale disponibile da attivare ora.',
        turnOnFailed: "Impossibile attivare l'animale.",
        turnOffFailed: "Impossibile disattivare l'animale."
      },
      themeDescriptions: {
        cyberpunk: 'Verde neon su nero — terminale matrix',
        ember: 'Crimson caldo e bronzo — atmosfera da forgiatura',
        midnight: 'Blu-violetto profondo con accenti freschi',
        mono: 'Grigi pulito — minimale e concentrato',
        openamer: 'Neutri trasparenti con accenti blu OpenAmer',
        'openamer-2026': 'Grigi neutri, azioni quasi nere, composer a pillola — lo standard del 2026',
        slate: 'Blu ardesia freddo — tema sviluppatore concentrato',
        'openamer-2027': 'Canvas di carta a strati, oscurità ossidiana, un solo segnale blu — lo standard 2027'
      },
      themeSearchPlaceholder: 'Cerca i tuoi temi o nel VS Code Marketplace…',
      themeMarketplaceTag: 'Dal VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Versione ${value}`,
      versionUnavailable: 'Versione non disponibile',
      updates: 'Aggiornamenti',
      checkNow: 'Verifica ora',
      checking: 'Verifica…',
      seeWhatsNew: 'Vedi le novità',
      updateNow: 'Aggiorna ora',
      releaseNotes: 'Note di rilascio',
      onLatest: 'Sei sull’ultima versione.',
      installing: 'Un aggiornamento è in fase di installazione.',
      cantUpdate: 'Questa build non può aggiornarsi dall’interno dell’app.',
      cantReach: 'Impossibile raggiungere il server degli aggiornamenti.',
      tapCheck: 'Tocca "Verifica ora" per cercare aggiornamenti.',
      updateReady: count =>
        `Un nuovo aggiornamento è pronto (${count} ${count === 1 ? 'modifica' : 'modifiche'} inclusa).`,
      lastChecked: age => `Ultimo controllo ${age}`,
      justNowSuffix: ' · proprio ora',
      automaticUpdates: 'Aggiornamenti automatici',
      automaticUpdatesDesc:
        'OpenAmer controlla automaticamente gli aggiornamenti in background e ti avvisa quando uno è pronto.',
      branchCommit: (branch, commit) => `Ramo ${branch} · Commit ${commit}`,
      never: 'mai',
      justNow: 'proprio ora',
      minAgo: count => `${count} min fa`,
      hoursAgo: count => `${count} ore fa`,
      daysAgo: count => `${count} giorni fa`
    },
    config: {
      none: 'Nessuno',
      noneParen: '(nessuno)',
      builtinOnly: 'Solo integrati',
      notSet: 'Non impostato',
      commaSeparated: 'valori separati da virgola',
      loading: 'Caricamento della configurazione di OpenAmer...',
      emptyTitle: 'Niente da configurare',
      emptyDesc: 'Questa sezione non ha impostazioni modificabili.',
      failedLoad: 'Caricamento delle impostazioni non riuscito',
      autosaveFailed: 'Salvataggio automatico non riuscito',
      imported: 'Configurazione importata',
      invalidJson: 'JSON di configurazione non valido',
      keepAwakeTitle: 'Mantieni il computer attivo',
      keepAwakeDesc:
        'Impedisci a questa macchina di andare in sospensione, così le esecuzioni lunghe o notturne continuano. Lo schermo può comunque attenuarsi.'
    },
    credentials: {
      pasteKey: 'Incolla chiave',
      pasteLabelKey: label => `Incolla chiave ${label}`,
      optional: 'Opzionale',
      enterValueFirst: 'Inserisci prima un valore.',
      couldNotSave: 'Impossibile salvare la credenziale.',
      remove: 'Rimuovi',
      getKey: 'Ottieni una chiave',
      saving: 'Salvataggio'
    },
    envActions: {
      actionsFor: label => `Azioni per ${label}`,
      credentialActions: 'Azioni credenziale',
      manageInKeys: 'Gestisci in Chiavi API',
      docs: 'Documenti',
      hideValue: 'Nascondi valore',
      revealValue: 'Mostra valore',
      replace: 'Sostituisci',
      set: 'Imposta',
      clear: 'Cancella'
    },
    gateway: {
      loading: 'Caricamento impostazioni gateway...',
      unavailableTitle: 'Impostazioni gateway non disponibili',
      unavailableDesc: 'Il bridge IPC desktop non espone le impostazioni del gateway.',
      title: 'Connessione gateway',
      envOverride: 'Sostituzione env',
      intro:
        "OpenAmer Desktop avvia il proprio gateway locale per impostazione predefinita. Usa un gateway remoto quando vuoi che questa app controlli un backend OpenAmer già in esecuzione su un'altra macchina o dietro un proxy attendibile. Scegli un profilo qui sotto per assegnargli un host remoto dedicato.",
      appliesTo: 'Si applica a',
      allProfiles: 'Tutti i profili',
      defaultConnection: 'Connessione predefinita per ogni profilo senza override proprio.',
      profileConnection: profile =>
        `Connessione usata solo quando “${profile}” è il profilo attivo. Scegli Usa gateway predefinito per rimuoverne l'override.`,
      envOverrideTitle: "Le variabili d'ambiente controllano questa sessione desktop.",
      envOverrideDesc:
        "Rimuovi OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN per usare l'impostazione salvata qui sotto.",
      modeTitle: 'Modalità connessione',
      localTitle: 'Gateway locale',
      localDesc: "Avvia un backend OpenAmer privato su localhost. È l'impostazione predefinita e funziona offline.",
      inheritTitle: 'Usa gateway predefinito',
      inheritDesc: "Rimuovi l'override di questo profilo e usa la connessione predefinita.",
      remoteTitle: 'Gateway remoto',
      remoteDesc: 'Connetti questa shell desktop a un backend OpenAmer remoto.',
      remoteAuthHint:
        'I gateway ospitati usano OAuth o un nome utente e una password; quelli self-hosted possono usare un token di sessione.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc: 'Accedi una volta a OpenAmer Cloud e scegli tra gli agenti del tuo account — nessun URL da incollare.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Accedi a OpenAmer Cloud',
      cloudSignedIn: 'Accesso effettuato a OpenAmer Cloud',
      cloudNeedsSignIn: 'Accedi a OpenAmer Cloud per scoprire gli agenti del tuo account.',
      cloudSignedInDesc:
        "Hai effettuato l'accesso. Scegli un agente qui sotto; la sessione si aggiorna automaticamente.",
      cloudAgentsTitle: 'I tuoi agenti',
      cloudOrgPickerTitle: "Scegli un'organizzazione",
      cloudOrgSelect: 'Seleziona',
      cloudOrgChange: 'Cambia organizzazione',
      cloudOrgRole: role => `Ruolo: ${role}`,
      cloudLoadingAgents: 'Caricamento dei tuoi agenti…',
      cloudNoAgents: {
        before: 'Nessun agente trovato su questo account. Creane uno nel ',
        linkText: 'Portale OpenAmer',
        after: ', quindi aggiorna.'
      },
      cloudRefresh: 'Aggiorna',
      cloudConnect: 'Connetti',
      cloudConnecting: 'Connessione…',
      cloudDiscoverFailed: 'Impossibile caricare i tuoi agenti OpenAmer Cloud',
      cloudConnectFailed: "Impossibile connettersi a quell'agente",
      cloudSignInFailed: 'Accesso a OpenAmer Cloud non riuscito',
      cloudSignedOutTitle: 'Disconnesso da OpenAmer Cloud',
      cloudSignedOutMessage: 'Sessione OpenAmer Cloud cancellata.',
      cloudConnectedTitle: 'Connesso',
      cloudConnectedPill: 'Connesso',
      cloudConnectedTo: name => `Connesso a ${name}.`,
      cloudAgentProvisioning: 'Preparazione…',
      cloudStatusLabel: status => `Stato: ${status}`,
      remoteUrlTitle: 'URL remoto',
      remoteUrlDesc:
        'URL di base per il backend remoto della dashboard. Sono supportati i prefissi di percorso, ad esempio /openamer.',
      probing: 'Verifica del metodo di autenticazione del gateway…',
      probeError:
        "Impossibile raggiungere il gateway. Controlla l'URL — il metodo di autenticazione apparirà quando risponderà.",
      signedIn: 'Accesso effettuato',
      signIn: 'Accedi',
      signOut: 'Esci',
      signInWith: provider => `Accedi con ${provider}`,
      authTitle: 'Autenticazione',
      authSignedInPassword:
        "Questo gateway usa nome utente e password. Hai effettuato l'accesso; la sessione si aggiorna automaticamente.",
      authSignedInOauth: "Questo gateway usa OAuth. Hai effettuato l'accesso; la sessione si aggiorna automaticamente.",
      authNeedsPassword: 'Questo gateway usa nome utente e password. Accedi per autorizzare questa app desktop.',
      authNeedsOauth: provider =>
        `Questo gateway usa OAuth. Accedi con ${provider} per autorizzare questa app desktop.`,
      tokenTitle: 'Token di sessione',
      tokenDesc:
        "Token di sessione della dashboard usato per l'accesso REST e WebSocket. Lascia vuoto per mantenere il token salvato.",
      existingToken: value => `Token esistente ${value}`,
      savedToken: 'salvato',
      pasteSessionToken: 'Incolla token di sessione',
      testRemote: 'Prova connessione remota',
      saveForRestart: 'Salva per il prossimo riavvio',
      saveAndReconnect: 'Salva e riconnetti',
      diagnostics: 'Diagnostica',
      diagnosticsDesc: 'Mostra desktop.log nel tuo gestore file — utile quando il gateway non si avvia.',
      openLogs: 'Apri log',
      incompleteTitle: 'Gateway remoto incompleto',
      incompleteSignIn: 'Inserisci un URL remoto e accedi prima di passare alla modalità remota.',
      incompleteToken: 'Inserisci un URL remoto e un token di sessione prima di passare alla modalità remota.',
      incompleteSignInTest: 'Inserisci un URL remoto e accedi prima di eseguire il test.',
      incompleteTokenTest: 'Inserisci un URL remoto e un token di sessione prima di eseguire il test.',
      enterUrlFirst: 'Inserisci prima un URL remoto.',
      restartingTitle: 'Riavvio della connessione al gateway',
      savedTitle: 'Impostazioni gateway salvate',
      restartingMessage: 'OpenAmer Desktop si riconnetterà usando le impostazioni salvate — la shell resta aperta.',
      savedMessage: 'Salvato per il prossimo riavvio.',
      connectedTo: (baseUrl, version) => `Connesso a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remoto raggiungibile',
      signedOutTitle: 'Disconnesso',
      signedOutMessage: 'Sessione del gateway remoto cancellata.',
      failedLoad: 'Caricamento impostazioni gateway non riuscito',
      signInFailed: 'Accesso non riuscito',
      signOutFailed: 'Disconnessione non riuscita',
      testFailed: 'Test del gateway remoto non riuscito',
      applyFailed: 'Impossibile applicare le impostazioni gateway',
      saveFailed: 'Impossibile salvare le impostazioni gateway',
      sshTitle: 'Connetti via SSH',
      sshDesc:
        "OpenAmer viene avviato sul remoto via SSH e collegato a questa app tramite tunnel — non devi avviare né esporre nulla. Richiede accesso SSH con chiave funzionante all'host.",
      sshTrustHint:
        'La prima chiave host presentata viene considerata attendibile e fissata; le modifiche successive vengono rifiutate.',
      sshHostTitle: 'Ospite',
      sshHostDesc: 'utente@host, oppure un alias Host da ~/.ssh/config.',
      sshHostPick: 'Seleziona un host…',
      sshHostPickTitle: 'Host',
      sshHostPickDesc: 'Un alias Host da ~/.ssh/config, oppure Personalizzato per inserirne uno.',
      sshHostCustom: 'Personalizzato (inserisci manualmente)…',
      sshUserTitle: 'Utente',
      sshUserDesc: 'Vuoto = ~/.ssh/config o il tuo utente attuale.',
      sshUserPlaceholder: 'da ~/.ssh/config',
      sshPortTitle: 'Porta',
      sshPortDesc: 'Vuoto = 22 o la porta di ~/.ssh/config.',
      sshKeyTitle: 'File di identità',
      sshKeyDesc: 'Percorso della chiave privata. Vuoto = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Percorso di OpenAmer (facoltativo)',
      sshOpenAmerPathDesc: 'Percorso completo del binario openamer remoto. Vuoto = rilevamento automatico.',
      sshOpenAmerPathPlaceholder: 'rilevamento automatico',
      sshTestConnection: 'Prova SSH',
      sshConnect: 'Connetti',
      sshButtonsHint: 'Salva si applica al prossimo avvio. Connetti riconnette subito.',
      sshReachable: (host, platform) => `Raggiungibile: ${host} (${platform}) — OpenAmer trovato`,
      sshIncompleteHost: 'Inserisci un host SSH prima di connetterti.',
      sshErrUnreachable: "Impossibile raggiungere l'host via SSH. Controlla host, porta e rete.",
      sshErrAuth:
        "Autenticazione SSH non riuscita. Carica la chiave nell'ssh-agent (ssh-add) oppure imposta un IdentityFile in ~/.ssh/config — OpenAmer esegue ssh in modalità non interattiva.",
      sshErrHostKey:
        "La chiave host è CAMBIATA dall'ultima connessione. Verifica che sia previsto, poi esegui ssh-keygen -R <host> e riconnettiti.",
      sshErrNotInstalled:
        "OpenAmer non è installato sull'host remoto. Installalo lì (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) oppure imposta il percorso di OpenAmer.",
      sshErrPlatform:
        'Piattaforma remota non supportata. La modalità SSH di OpenAmer Desktop supporta host remoti Linux, macOS e Windows.',
      sshErrTimeout: "Connessione SSH scaduta. L'host potrebbe essere irraggiungibile o sospeso.",
      sshErrUpdateRequired: "Aggiorna OpenAmer sull'host remoto prima di connetterti con Desktop SSH.",
      sshErrUnknown: 'Connessione SSH non riuscita.'
    },
    keys: {
      loading: 'Caricamento chiavi API e credenziali...',
      failedLoad: 'Caricamento delle chiavi API non riuscito',
      empty: 'Nessun elemento configurato in questa categoria.'
    },
    mcp: {
      loading: 'Caricamento server MCP...',
      failedLoad: 'Caricamento della configurazione MCP non riuscito',
      nameRequiredTitle: 'Nome obbligatorio',
      nameRequiredMessage: 'Assegna una chiave di configurazione a questo server MCP.',
      objectRequired: 'La configurazione del server deve essere un oggetto JSON',
      invalidJson: 'JSON MCP non valido',
      saveFailed: 'Salvataggio non riuscito',
      removeFailed: 'Rimozione non riuscita',
      gatewayUnavailableTitle: 'Gateway non disponibile',
      gatewayUnavailableMessage: 'Riconnetti il gateway prima di ricaricare MCP.',
      reloadedTitle: 'Strumenti MCP ricaricati',
      reloadedMessage: 'I nuovi schemi degli strumenti si applicano ai nuovi turni.',
      reloadFailed: 'Ricaricamento MCP non riuscito',
      savedTitle: 'Server MCP salvato',
      savedMessage: name => `${name} si applica dopo il ricaricamento MCP.`,
      newServer: 'Nuovo server',
      reload: 'Ricarica MCP',
      reloading: 'Ricaricamento...',
      emptyTitle: 'Nessun server MCP',
      emptyDesc: 'Aggiungi un server stdio o HTTP per esporre gli strumenti MCP.',
      disabled: 'disattivato',
      editServer: 'Modifica server',
      name: 'Nome',
      serverJson: 'JSON del server',
      remove: 'Rimuovi',
      saveServer: 'Salva server',
      test: 'Verifica connessione',
      testing: 'Verifica in corso...',
      testOk: count => `Connesso — ${count} ${count === 1 ? 'strumento' : 'strumenti'} disponibile`,
      testFailed: 'Connessione non riuscita',
      enableServer: name => `Attiva ${name}`,
      disableServer: name => `Disabilita ${name}`,
      serverEnabled: name => `${name} abilitato — si applica alle nuove sessioni.`,
      serverDisabled: name => `${name} disabilitato — si applica alle nuove sessioni.`,
      toggleFailed: name => `Impossibile cambiare lo stato di ${name}`,
      tabServers: 'Server',
      tabCatalog: 'Catalogo',
      catalogLoading: 'Caricamento catalogo MCP...',
      catalogLoadFailed: 'Impossibile caricare il catalogo MCP',
      catalogEmpty: 'Nessuna voce di catalogo disponibile.',
      catalogInstalled: 'Installato',
      catalogEnabled: 'Abilitato',
      catalogNeedsInstall: 'Richiede build',
      catalogInstall: 'Installa',
      catalogInstalling: 'Installazione...',
      catalogInstallStarted: name => `Installazione di ${name}... al termine si applica alle nuove sessioni.`,
      catalogInstallFailed: name => `Impossibile installare ${name}`,
      catalogEnvPrompt: name => `${name} richiede credenziali`,
      catalogEnvRequired: 'Compila i valori richiesti prima di installare.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} abilitato`,
      statusConnecting: 'Connessione…',
      statusNeedsAuth: 'Richiede autenticazione',
      statusError: 'Errore',
      statusOff: 'Disattivato',
      allServers: 'Tutti i server',
      authenticatedTitle: 'Autenticato',
      authenticatedMessage: (server, count) => `${server}: ${count} strumenti`,
      waitingForBrowser: 'In attesa del browser…',
      authenticate: 'Autentica',
      unsavedConnect: 'Non salvato — salva mcp.json per connetterti.',
      enableTool: tool => `Abilita ${tool}`,
      disableTool: tool => `Disabilita ${tool}`,
      noOutput: 'Nessun output.'
    },
    model: {
      loading: 'Caricamento della configurazione del modello...',
      appliesDesc:
        'Si applica alle nuove sessioni. Usa il selettore del modello nel compositore per cambiare al volo la chat attiva.',
      provider: 'Fornitore',
      model: 'Modello',
      applying: 'Applicazione...',
      defaultsLabel: 'Predefiniti',
      reasoning: 'Ragionamento',
      reasoningOff: 'Disattivato',
      defaultsFailed: 'Salvataggio dei modelli predefiniti non riuscito',
      auxiliaryTitle: 'Modelli ausiliari',
      resetAllToMain: 'Ripristina tutto sul principale',
      auxiliaryDesc:
        "Le attività ausiliarie usano per impostazione predefinita il modello principale. Assegna un modello dedicato a un'attività per sovrascriverlo.",
      setToMain: 'Imposta sul principale',
      change: 'Cambia',
      autoUseMain: 'auto · usa il modello principale',
      providerDefault: '(predefinito del provider)',
      fallbackAdd: 'Aggiungi fallback',
      fallbackEmpty: 'Nessun modello di fallback: viene usato il modello predefinito a meno che non fallisca.',
      notInCatalog: "non è nell'elenco dei modelli di questo provider: le chiamate possono ricorrere a un backup.",
      tasks: {
        vision: {
          label: 'Visione',
          hint: 'Analisi delle immagini'
        },
        web_extract: {
          label: 'Estrazione dal web',
          hint: 'Sintesi della pagina'
        },
        compression: {
          label: 'Compressione',
          hint: 'Compattazione del contesto'
        },
        skills_hub: {
          label: 'Hub delle skill',
          hint: 'Ricerca skill'
        },
        approval: {
          label: 'Approvazione',
          hint: 'Auto-approvazione intelligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routing degli strumenti MCP'
        },
        title_generation: {
          label: 'Generazione titoli',
          hint: 'Titoli delle sessioni'
        },
        curator: {
          label: 'Curatore',
          hint: "Revisione dell'uso delle skill"
        }
      },
      moaDesc:
        "Configura preset denominati che compaiono come modelli nel provider Mixture of Agents. L'aggregatore è il modello attivo - esegue ogni passo del ciclo degli strumenti e la maggior parte del costo di esecuzione viene addebitata al suo provider.",
      staleAux: (count, names, provider) =>
        `La ${count} task ausiliaria${count === 1 ? '' : 's'} (${names}) viene ancora eseguita su ${provider}, non sul tuo modello principale.`,
      otherProviders: 'altri provider',
      setDefault: 'Imposta come predefinito',
      addPreset: 'Aggiungi preset',
      addReference: 'Aggiungi modello di riferimento',
      aggregator: 'Aggregatore'
    },
    providers: {
      connectAccount: 'Connetti un account',
      haveApiKey: 'Hai invece una chiave API?',
      intro:
        "Accedi con un abbonamento — nessuna chiave API da copiare. OpenAmer avvia l'accesso dal browser per te, direttamente nell'app.",
      connected: 'Connesso',
      collapse: 'Comprimi',
      connectAnother: 'Connetti un altro provider',
      otherProviders: 'Altri provider',
      disconnect: 'Disconnetti',
      disconnectInTerminal: 'Disconnetti (esegue il comando di rimozione nel terminale)',
      removeConfirm: provider => `Rimuovere ${provider}?`,
      removeExternalGeneric: provider => `${provider} è gestito dalla sua CLI — rimuovilo da lì.`,
      removeKeyManaged: provider => `${provider} è configurato tramite una chiave API. Rimuovilo da Chiavi API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnetti ${provider}? Verrà eseguito "${command}" nel terminale per cancellare la credenziale.`,
      removeTerminalRunning: provider => `Esecuzione della disconnessione di ${provider} nel terminale…`,
      removedTitle: 'Account rimosso',
      removedMessage: provider => `${provider} è stato rimosso.`,
      failedRemove: provider => `Impossibile rimuovere ${provider}`,
      noProviderKeys: 'Nessuna chiave API del fornitore disponibile.',
      searchKeys: 'Cerca fornitori…',
      noKeysMatch: 'Nessun fornitore corrisponde alla ricerca.',
      localEndpoint: {
        title: 'Endpoint locale / personalizzato',
        description:
          'Indirizza OpenAmer verso qualsiasi endpoint compatibile con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ecc.).'
      },
      loading: 'Caricamento provider...'
    },
    sessions: {
      loading: 'Caricamento sessioni archiviate…',
      archivedTitle: 'Sessioni archiviate',
      archivedIntro:
        'Le chat archiviate sono nascoste dalla barra laterale ma mantengono tutti i messaggi. Fai Ctrl/⌘-clic su una chat nella barra laterale per archiviarla.',
      emptyArchivedTitle: 'Nessuna chat archiviata',
      emptyArchivedDesc: 'Archivia una chat per nasconderla qui.',
      unarchive: "Rimuovi dall'archivio",
      deletePermanently: 'Elimina definitivamente',
      messages: count => `${count} ${count === 1 ? 'messaggio' : 'messaggi'}`,
      restored: 'Ripristinata',
      deleteConfirm: title => `Eliminare definitivamente "${title}"? L'operazione non può essere annullata.`,
      autoArchiveTitle: 'Archivia automaticamente le chat inattive',
      autoArchiveDesc:
        "Archivia automaticamente le chat che non usi da un po'. Le chat fissate non vengono mai archiviate e nulla viene eliminato: le chat archiviate si spostano solo qui.",
      autoArchiveDaysLabel: 'Archivia dopo',
      autoArchiveDaysUnit: 'giorni di inattività',
      autoArchiveFailed: "Impossibile aggiornare l'archiviazione automatica",
      defaultDirTitle: 'Cartella di progetto predefinita',
      defaultDirDesc:
        "Le nuove sessioni iniziano in questa cartella, a meno che tu non ne scelga un'altra. Lascia vuoto per usare la tua cartella home.",
      defaultDirUpdated:
        'Directory di progetto predefinita aggiornata — avvia una nuova chat (Ctrl/⌘+N) per applicare la modifica',
      defaultsTo: label => `Valore predefinito: ${label}.`,
      change: 'Cambia',
      choose: 'Scegli',
      clear: 'Cancella',
      notSet: 'Non impostato',
      failedLoad: 'Impossibile caricare le sessioni archiviate',
      unarchiveFailed: "Rimozione dall'archivio non riuscita",
      deleteFailed: 'Eliminazione non riuscita',
      updateDirFailed: 'Impossibile aggiornare la directory predefinita',
      clearDirFailed: 'Impossibile cancellare la directory predefinita'
    },
    toolsets: {
      loadingConfig: 'Caricamento configurazione',
      savedTitle: 'Credenziale salvata',
      savedMessage: key => `${key}: aggiornamento completato.`,
      removedTitle: 'Credenziale rimossa',
      removedMessage: key => `${key}: rimozione completata.`,
      failedSave: key => `Impossibile salvare ${key}`,
      failedRemove: key => `Impossibile rimuovere ${key}`,
      failedReveal: key => `Impossibile mostrare ${key}`,
      removeConfirm: key => `Rimuovere ${key} da .env?`,
      set: 'Impostato',
      notSet: 'Non impostato',
      selectedTitle: 'Provider selezionato',
      selectedMessage: provider => `${provider} è ora attivo.`,
      failedSelect: provider => `Impossibile selezionare ${provider}`,
      failedLoad: 'Impossibile caricare la configurazione degli strumenti',
      noProviderOptions:
        'Questo set di strumenti non ha opzioni provider — abilitalo e funziona con la configurazione attuale.',
      noProviders: 'Al momento non sono disponibili provider per questo set di strumenti.',
      ready: 'Pronto',
      needsSignIn: 'Accesso richiesto',
      needsSetup: 'Configurazione richiesta',
      openamerIncluded: 'Incluso con un abbonamento OpenAmer — accedi a OpenAmer Portal per attivarlo.',
      openamerAuthNeededTitle: 'Accedi a OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} è salvato ma non si attiverà finché non accedi a OpenAmer Portal.`,
      openamerAuthSignIn: 'Accedi',
      openamerAuthDoneTitle: 'OpenAmer Portal connesso',
      openamerAuthDoneMessage: 'I backend del tuo abbonamento sono ora attivi.',
      openamerAuthFailed: 'Accesso a OpenAmer Portal non completato',
      noApiKeyRequired: 'Nessuna chiave API richiesta.',
      postSetupHint: step =>
        `Questo backend richiede un'installazione una tantum (${step}). Viene eseguito su questa macchina — può richiedere alcuni minuti.`,
      postSetupInstalledHint: 'Installato. Esegui di nuovo la configurazione solo se qualcosa non funziona.',
      postSetupRun: 'Esegui configurazione',
      postSetupRerun: 'Riesegui configurazione',
      postSetupInstalled: 'Installato',
      postSetupRunning: 'Installazione…',
      postSetupStarting: 'Avvio…',
      postSetupCompleteTitle: 'Configurazione completata',
      postSetupCompleteMessage: step => `${step} installati.`,
      postSetupErrorTitle: 'Configurazione completata con errori',
      postSetupErrorMessage: step => `Controlla il log ${step}.`,
      postSetupFailed: step => `Impossibile eseguire la configurazione ${step}`,
      webSearchActive: backend => `Ricerca: ${backend}`,
      webExtractActive: backend => `Estrazione: ${backend}`,
      webCapabilityUnset: 'non impostato',
      webUseForSearch: 'Usa per la ricerca',
      webUseForExtract: "Usa per l'estrazione",
      webUsedForSearch: 'Motore di ricerca',
      webUsedForExtract: 'Motore di estrazione',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ora gestisce il web ${capability}.`,
      failedSelectCapability: provider => `Impossibile impostare ${provider}`,
      loadingModels: 'Caricamento del catalogo dei modelli...',
      modelSectionTitle: 'Modello',
      modelCount: count => `${count} ${count === 1 ? 'modello' : 'modelli'}`,
      modelInUse: 'In uso',
      modelDefault: 'predefinito',
      modelInactiveHint: 'Seleziona prima questo motore per cambiarne il modello.',
      modelSelectedTitle: 'Modello selezionato',
      modelSelectedMessage: model => `${model} si applica alle nuove sessioni.`,
      failedSelectModel: model => `Impossibile selezionare ${model}`,
      terminalBackend: {
        sectionTitle: 'Motore di esecuzione',
        loading: 'Verifica dei motori di esecuzione…',
        failedLoad: 'Impossibile caricare i motori del terminale',
        ready: 'Pronto',
        needsSetup: 'Richiede configurazione',
        unavailable: 'Non disponibile',
        inUse: 'In uso',
        selectedTitle: 'Backend selezionato',
        selectedMessage: backend =>
          `I comandi del terminale ora vengono eseguiti tramite ${backend}. Vale per le nuove sessioni.`,
        failedSelect: backend => `Selezione di ${backend} non riuscita`,
        needsSetupHint:
          'Puoi selezionare questo backend ora — i comandi non funzioneranno finché la configurazione non è completata.'
      }
    },
    customEndpoints: {
      title: 'Endpoint personalizzati',
      delete: 'Elimina endpoint',
      emptyTitle: 'Nessun endpoint personalizzato',
      emptyDesc: 'Aggiungi di seguito un endpoint compatibile con OpenAI.',
      providerId: 'ID provider',
      endpointUrl: 'URL endpoint',
      defaultModel: 'Modello predefinito',
      apiKey: 'Chiave API',
      useForNewChats: 'Usa per nuove chat',
      discover: 'Scopri modelli',
      newEndpoint: 'Nuovo endpoint'
    },
    computerUse: {
      checking: 'Verifica dello stato di Utilizzo computer…',
      installHint: 'Installa il backend cua-driver qui sotto per controllare questa macchina.',
      screenRecording: 'Registrazione schermo',
      driverHealth: 'Stato del driver',
      ready: "Utilizzo computer è pronto. Chiedi all'agente di catturare un'app e fare clic in giro."
    },
    uninstall: {
      dangerZone: 'Zona pericolosa',
      confirm: 'Conferma disinstallazione',
      action: 'Disinstalla OpenAmer',
      guiTitle: 'Disinstalla solo la GUI della chat',
      guiDesc: "Rimuove questa app desktop. L'agente OpenAmer, la configurazione e le chat restano.",
      guiConsequence: 'la GUI della chat desktop (questa app e i suoi dati)',
      liteTitle: 'Disinstalla GUI + agente, mantieni i miei dati',
      liteDesc:
        "Rimuove l'app e l'agente OpenAmer, ma mantiene configurazione, chat e segreti per una futura reinstallazione.",
      liteConsequence: "la GUI della chat e l'agente OpenAmer (configurazione, chat e segreti vengono mantenuti)",
      fullTitle: 'Disinstalla tutto',
      fullDesc:
        "Rimuove l'app, l'agente e tutti i dati utente: configurazione, chat, attività pianificate, segreti, log.",
      fullConsequence: "TUTTO: la GUI della chat, l'agente OpenAmer e tutta la tua configurazione, chat, segreti e log"
    },
    billingUi: {
      threshold: 'Soglia',
      thresholdAria: 'Soglia di ricarica automatica',
      reloadTo: 'Ricarica per',
      reloadToAria: 'Importo di ricarica automatica',
      turnOffQuestion: 'Disattivare la ricarica automatica?',
      turnOff: 'Disattiva',
      disable: 'Disabilita',
      openVerification: 'Apri pagina di verifica',
      dismiss: 'Ignora',
      waiting: 'In attesa del link di verifica…',
      verifyToContinue: 'Verifica per continuare',
      openPortal: 'Apri portale',
      currentPlan: 'Piano attuale',
      scheduled: 'Programmato',
      downgrade: 'Retrocedi',
      backToBilling: 'Torna alla fatturazione',
      plans: 'Piani',
      noPlans: 'Nessun piano disponibile per il cambio al momento.',
      tryAgain: 'Riprova'
    },
    memoryProvider: {
      loadFailed: error => `Impossibile caricare le impostazioni del provider di memoria: ${error}`,
      retry: 'Riprova',
      loading: 'Caricamento impostazioni del provider di memoria...',
      settingsTitle: label => `Impostazioni di ${label}`,
      pillSet: label => `${label} impostato`,
      pillUnset: label => `${label} non impostato`,
      fullConfig: 'Configurazione completa…'
    }
  },
  skills: {
    tabSkills: 'Competenze',
    tabToolsets: 'Strumenti',
    tabMcp: 'MCP',
    tabHub: 'Esplora Hub',
    all: 'Tutti',
    searchSkills: 'Cerca competenze...',
    searchToolsets: 'Cerca strumenti...',
    refresh: 'Aggiorna competenze',
    refreshing: 'Aggiornamento competenze',
    loading: 'Caricamento funzionalità...',
    noSkillsTitle: 'Nessuna competenza trovata',
    noSkillsDesc: 'Prova una ricerca più ampia o una categoria diversa.',
    noToolsetsTitle: 'Nessun set di strumenti trovato',
    noToolsetsDesc: 'Prova una query di ricerca più ampia.',
    noDescription: 'Nessuna descrizione.',
    configured: 'Configurato',
    needsKeys: 'Richiede chiavi',
    visionModelHint:
      'Visione usa la configurazione del modello ausiliario: il modello per immagini si sceglie lì, non per provider qui.',
    visionModelLink: 'Scegli il modello di visione in Impostazioni → Modelli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} set di strumenti abilitati`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Attiva/disattiva ${label} set di strumenti`,
    skillsLoadFailed: 'Caricamento competenze non riuscito',
    toolsetsRefreshFailed: 'Aggiornamento set di strumenti non riuscito',
    skillEnabled: 'Competenza abilitata',
    skillDisabled: 'Abilità disabilitata',
    toolsetEnabled: 'Set di strumenti abilitato',
    toolsetDisabled: 'Set di strumenti disabilitato',
    appliesToNewSessions: name => `${name} si applica alle nuove sessioni.`,
    failedToUpdate: name => `Impossibile aggiornare ${name}`,
    sortMostUsed: 'Più usati',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Più usati',
    sortLeastUsedAsc: '↑ Meno usati',
    enableAll: 'Abilita tutto',
    disableAll: 'Disabilita tutto',
    disableUnused: 'Disabilita inutilizzati',
    bulkUpdated: count => `Aggiornato ${count} ${count === 1 ? 'elemento' : 'elementi'} per nuove sessioni.`,
    bulkNoChange: 'Niente da modificare.',
    usageCount: count => `usato ${count}×`,
    provenance: {
      agent: 'Appreso',
      bundled: 'Integrato',
      hub: 'Centro'
    },
    emptyNoneFound: noun => `Nessun ${noun} trovato`,
    emptyNothingMatches: query => `Nessuna corrispondenza per “${query}”.`,
    emptyNoneAvailable: noun => `Nessun ${noun} ancora disponibile.`,
    changesApplyNewSessions: 'Le modifiche si applicano alle nuove sessioni.',
    skillUpdated: 'Abilità aggiornata',
    edit: 'Modifica',
    archive: 'Archivia',
    skillArchivedTitle: 'Abilità archiviata',
    skillArchivedMessage: 'Ripristinabile tramite openamer curator restore.',
    hub: {
      searchPlaceholder: "Cerca nell'hub delle abilità",
      search: 'Cerca',
      searching: 'Ricerca in corso...',
      connectingHubs: 'Connessione agli hub delle abilità...',
      connectedHubs: 'Hub connessi:',
      featured: 'Abilità in evidenza',
      landingHint:
        "Cerca nell'hub per sfogliare le abilità installabili dall'indice ufficiale, da GitHub e dalle fonti della community.",
      noResults: "Nessuna abilità corrispondente trovata nell'hub.",
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'risultato' : 'risultati'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempo scaduto: ${sources}`,
      installed: 'Installata',
      install: 'Installa',
      installing: 'Installazione in corso...',
      uninstall: 'Disinstalla',
      uninstalling: 'Disinstallazione...',
      updateAll: 'Aggiornamento installato',
      updating: 'Aggiornamento...',
      preview: 'Anteprima',
      scan: 'Scansiona',
      scanning: 'Scansione...',
      close: 'Chiudi',
      files: 'File',
      noReadme: "Questa competenza non ha un'anteprima di SKILL.md.",
      trust: {
        builtin: 'integrato',
        trusted: 'attendibile',
        community: 'comunità'
      },
      verdictSafe: 'Sicuro',
      verdictCaution: 'Attenzione',
      verdictDangerous: 'Pericoloso',
      policyAllow: 'Installazione consentita',
      policyAsk: 'Verifica prima di installare',
      policyBlock: 'Installazione bloccata dalla policy',
      findings: count => `${count} ${count === 1 ? 'riscontro' : 'riscontri'}`,
      noFindings: 'Nessun rilevamento di sicurezza.',
      installStarted: name => `Installazione di ${name}...`,
      uninstallStarted: name => `Disinstallazione di ${name}...`,
      updateStarted: 'Aggiornamento delle competenze installate...',
      actionFailed: 'Azione sulla competenza non riuscita',
      actionLog: 'Registro azioni',
      loadFailed: "Caricamento dell'hub delle competenze non riuscito",
      previewFailed: 'Anteprima della competenza non riuscita',
      scanFailed: 'Scansione sicurezza fallita',
      searchFailed: 'Ricerca Hub fallita'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Cerca plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Nessun plugin trovato',
    pluginsEmptyDesc:
      "Installane uno da un repository Git sopra — i plugin dell'agente rimangono inerti finché non vengono abilitati.",
    pluginsNoMatch: 'Nessun plugin corrisponde a questa ricerca',
    pluginsLoadFailed: 'Impossibile caricare i plugin',
    pluginsInstall: 'Installa',
    pluginsInstallOk: name => `Plugin "${name}" installato`,
    pluginsInstallFailed: 'Installazione fallita',
    pluginsInstallPlaceholder: 'proprietario/repo o https://github.com/proprietario/repo',
    pluginsRescan: 'Riscansiona',
    pluginsRescanFailed: 'Riscansione fallita',
    pluginsStatusDisabled: 'disabilitato',
    pluginsStatusEnabled: 'abilitato',
    pluginsSearchFailed: 'Ricerca GitHub fallita',
    pluginsDiscoverAction: query => `Cerca su GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repository con tag openamer-plugin per "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nulla su GitHub per "${query}" — la ricerca trova solo repository con il topic openamer-plugin, e la ricerca GitHub non autenticata è limitata. Installa invece un proprietario/repo esatto sopra.`,
    pluginsStatusInactive: 'inattivo',
    pluginsToggleFailed: 'Impossibile cambiare lo stato del plugin'
  },
  starmap: {
    title: 'Grafico Memoria',
    subtitle: (nodes, clusters) => `${nodes} competenze in ${clusters} categorie`,
    close: 'Chiudi grafico memoria',
    refresh: 'Aggiorna',
    memory: 'Memoria',
    filterAll: 'Tutti',
    filterUsed: 'Usati',
    filterLearned: 'Appresi',
    viewGraph: 'Grafico',
    loadFailed: 'Impossibile caricare il grafico della memoria',
    loading: 'Caricamento…',
    emptyTitle: 'Nulla di appreso',
    emptyDesc: 'Mentre OpenAmer sviluppa competenze e ricordi per il tuo lavoro, appariranno qui.',
    share: 'Condividi mappa',
    shareHint:
      'Copia il codice per condividere questa mappa, o incollane uno per caricarla. Include solo il layout, non i testi di memoria o competenze.',
    shareTitle: 'Importa / esporta mappa',
    sharePlaceholder: 'Incolla un codice mappa…',
    copy: 'Copia codice mappa',
    copied: 'Copiato!',
    importMap: 'Importa una mappa',
    importBtn: 'Carica',
    importEmpty: 'Incolla un codice mappa per caricarlo.',
    importSuccess: nodes => `Caricata una mappa con ${nodes} ${nodes === 1 ? 'nodo' : 'nodi'}.`,
    importedBadge: 'mappa importata',
    resetToMine: 'Torna alla mia mappa'
  },
  agents: {
    close: 'Chiudi agenti',
    title: 'Albero di spawn',
    subtitle: 'Attività live dei subagenti per il turno corrente.',
    emptyTitle: 'Nessun subagente live',
    emptyDesc: 'Quando un turno delega lavoro, gli agenti figlio mostrano qui i loro progressi.',
    running: 'In esecuzione',
    failed: 'Non riuscito',
    done: 'Completato',
    streaming: 'Trasmissione',
    files: 'File',
    moreFiles: count => `+${count} altri file`,
    delegation: index => `Delega ${index}`,
    workers: count => `${count} worker`,
    workersActive: count => `${count} attivi`,
    agentsCount: count => `${count} ${count === 1 ? 'agente' : 'agenti'}`,
    activeCount: count => `${count} attivi`,
    failedCount: count => `${count} non riusciti`,
    toolsCount: count => `${count} strumenti`,
    filesCount: count => `${count} file`,
    updatedAgo: age => `aggiornato ${age}`,
    ageNow: 'ora',
    ageSeconds: seconds => `${seconds}s fa`,
    ageMinutes: minutes => `${minutes}m fa`,
    ageHours: hours => `${hours}h fa`,
    ageDays: days => `${days}d fa`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Chiudi centro comandi',
    paletteTitle: 'Tavolozza comandi',
    back: 'Indietro',
    searchPlaceholder: 'Cerca sessioni, viste e azioni',
    goTo: 'Vai a',
    goToSession: 'Vai alla sessione',
    branches: 'Branch',
    commands: 'Comandi',
    startInBranch: branch => `Nuova conversazione in ${branch}`,
    commandCenter: 'Centro Comandi',
    appearance: 'Aspetto',
    settings: 'Impostazioni',
    changeTheme: 'Cambia tema',
    changeColorMode: 'Cambia modalità colore…',
    pets: {
      title: 'Animali',
      placeholder: 'Cerca animali…',
      loading: 'Caricamento galleria petdex…',
      error: 'Impossibile raggiungere la galleria petdex.',
      staleBackend: 'Riavvia OpenAmer per usare i pet — il backend è precedente a questa funzione.',
      empty: 'Nessun pet corrispondente.',
      turnOff: 'Disattiva',
      turnOn: 'Attiva',
      installed: 'Installato',
      generatedTag: 'Generato',
      adoptFailed: 'Impossibile adottare quel pet.',
      toggleFailed: 'Impossibile attivare o disattivare il pet.',
      noneAvailable: 'Nessun pet disponibile — scegline uno sotto da installare.'
    },
    generatePet: {
      title: 'Genera un pet',
      placeholder: 'Descrivi un pet da generare…',
      promptHint: 'Scrivi una descrizione, poi premi Invio per abbozzare quattro varianti.',
      readyHint: 'Premi Invio per abbozzare quattro varianti dalla tua descrizione.',
      generate: 'Genera',
      generating: 'Generazione…',
      retry: 'Riprova',
      hatch: 'Schiudi',
      spawning: 'Creazione…',
      hatching: 'Il tuo pet si sta schiudendo…',
      hatchingSub: 'Gli stiamo dando vita…',
      hatched: 'Si è schiuso!',
      hatchRow: (_state, done, total) => `Disegnando il fotogramma ${done} di ${total}…`,
      hatchComposing: 'Assemblando…',
      hatchSaving: 'Quasi fatto…',
      namePlaceholder: 'Dai un nome al tuo pet',
      staleBackend: 'Aggiorna OpenAmer per generare pet.',
      backgroundHint: 'Puoi chiudere questa finestra — OpenAmer ti avviserà quando avrà finito.',
      slowProviderHint: 'Può richiedere diversi minuti',
      remix: 'Rimescola',
      remixConfirmTitle: 'Rielaborare questo look?',
      remixConfirmBody:
        'Genera una nuova serie di bozze usando questa come punto di partenza. Può richiedere diversi minuti.',
      genericError: 'Generazione non riuscita — riprova o scegli un suggerimento.',
      referenceImageTooLarge: "L'immagine di riferimento è troppo grande. Usane una sotto i 16 MB.",
      referenceImageInvalid: "Impossibile leggere quell'immagine di riferimento. Prova con PNG, JPG, WebP o GIF.",
      adopt: 'Adotta',
      startOver: 'Ricomincia'
    },
    installTheme: {
      title: 'Installa tema…',
      pageTitle: 'Installa tema',
      placeholder: 'Cerca nel Marketplace di VS Code...',
      loading: 'Ricerca nel Marketplace...',
      error: 'Impossibile raggiungere il Marketplace.',
      empty: 'Nessun tema corrispondente.',
      install: 'Installa',
      installing: 'Installazione in corso...',
      installed: 'Installato',
      installs: count => `${count} installazioni`
    },
    settingsFields: 'Campi impostazioni',
    mcpServers: 'Server MCP',
    archivedChats: 'Chat archiviate',
    sections: {
      maintenance: 'Manutenzione',
      sessions: 'Sessioni',
      system: 'Sistema',
      usage: 'Utilizzo'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostica, backup, curator e dati di memoria',
      sessions: 'Cerca e gestisci sessioni',
      system: 'Stato, log e azioni di sistema',
      usage: 'Token, costi e attività delle skill nel tempo'
    },
    nav: {
      newChat: {
        title: 'Nuova sessione',
        detail: 'Avvia una nuova sessione'
      },
      settings: {
        title: 'Impostazioni',
        detail: 'Configura OpenAmer desktop'
      },
      skills: {
        title: 'Capacità',
        detail: 'Skill, strumenti e server MCP'
      },
      messaging: {
        title: 'Messaggistica',
        detail: 'Configura Telegram, Slack, Discord e altri'
      },
      artifacts: {
        title: 'Artefatti',
        detail: 'Sfoglia gli output generati'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Pannello sessioni',
        detail: 'Cerca, fissa e gestisci sessioni'
      },
      system: {
        title: 'Pannello sistema',
        detail: 'Stato gateway, log, riavvio/aggiornamento'
      },
      usage: {
        title: 'Pannello utilizzo',
        detail: 'Token, costi e attività delle skill'
      }
    },
    providerNavigate: 'Naviga',
    providerSessions: 'Sessioni',
    refresh: 'Aggiorna',
    refreshing: 'Aggiornamento in corso...',
    noResults: 'Nessun risultato corrispondente.',
    pinSession: 'Fissa sessione',
    unpinSession: 'Rimuovi fissaggio sessione',
    exportSession: 'Esporta sessione',
    deleteSession: 'Elimina sessione',
    noSessions: 'Ancora nessuna sessione.',
    gatewayRunning: 'Gateway di messaggistica in esecuzione',
    gatewayStopped: 'Gateway di messaggistica arrestato',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessioni attive ${count}`,
    restartGateway: 'Riavvia gateway',
    gatewayRestartFailed: 'Riavvio del gateway non riuscito.',
    updateOpenAmer: 'Aggiorna OpenAmer',
    actionRunning: 'in esecuzione',
    actionDone: 'completato',
    actionFailed: 'non riuscito',
    actionStartedWaiting: 'Azione avviata, in attesa dello stato...',
    loadingStatus: 'Caricamento stato...',
    recentLogs: 'Log recenti',
    noLogs: 'Nessun log caricato.',
    days: count => `${count}g`,
    statSessions: 'Sessioni',
    statApiCalls: 'Chiamate API',
    statTokens: 'Token in/out',
    statCost: 'Costo stim.',
    actualCost: cost => `effettivo ${cost}`,
    loadingUsage: 'Caricamento utilizzo...',
    noUsage: period => `Nessun utilizzo negli ultimi ${period} giorni.`,
    retry: 'Riprova',
    dailyTokens: 'Token giornalieri',
    input: 'ingresso',
    output: 'uscita',
    noDailyActivity: 'Nessuna attività giornaliera.',
    topModels: 'Modelli principali',
    noModelUsage: 'Nessun utilizzo di modelli finora.',
    topSkills: 'Competenze principali',
    noSkillActivity: 'Nessuna attività delle competenze finora.',
    actions: count => `${count} azioni`,
    logFile: 'File di log',
    logLevel: 'Livello',
    logSearchPlaceholder: 'Filtra righe di log...',
    maintenance: {
      runOps: 'Diagnostica',
      doctor: 'Esegui controllo',
      doctorDesc: 'Verifica stato di installazione, configurazione e provider',
      securityAudit: 'Audit di sicurezza',
      securityAuditDesc: 'Analizza configurazione e competenze per impostazioni rischiose',
      backup: 'Crea backup',
      backupDesc: 'Comprimi configurazione, memorie, competenze e sessioni',
      debugShare: 'Condivisione debug',
      debugShareDesc: 'Carica un report oscurato + log, ottieni link condivisibili (eliminazione automatica in 6h)',
      debugShareRunning: 'Caricamento report di debug...',
      debugShareLinks: 'Link di condivisione',
      debugShareFailed: 'Condivisione debug non riuscita',
      copyLink: 'Copia link',
      linkCopied: 'Link copiato',
      curator: 'Curatore competenze',
      curatorDesc: "Revisione in background che archivia le competenze obsolete create dall'agente",
      curatorPaused: 'In pausa',
      curatorActive: 'Attivo',
      curatorDisabled: 'Disabilitato',
      curatorLastRun: when => `Ultima esecuzione ${when}`,
      curatorNeverRan: 'Mai eseguito',
      pause: 'Pausa',
      resume: 'Riprendi',
      runNow: 'Esegui ora',
      memoryData: 'Dati memoria',
      memoryDataDesc: 'File di memoria integrati inseriti in ogni sessione',
      memoryProvider: name => `Provider attivo: ${name}`,
      builtinMemory: 'integrato',
      memoryFile: "Memoria dell'agente (MEMORY.md)",
      userFile: 'Profilo utente (USER.md)',
      bytes: size => size,
      empty: 'vuoto',
      resetMemory: 'Reimposta memoria',
      resetUser: 'Reimposta profilo',
      resetAll: 'Reimposta entrambi',
      resetConfirm: target => `Eliminare ${target}? L'operazione non può essere annullata.`,
      resetDone: files => `${files} eliminato.`,
      resetFailed: 'Reimpostazione della memoria non riuscita',
      actionStarted: name => `${name} avviato — lettura del log in corso...`,
      actionFailed: name => `Avvio di ${name} non riuscito`,
      running: 'In esecuzione...',
      viewLog: 'Registro azioni'
    }
  },
  messaging: {
    search: 'Cerca messaggistica...',
    loading: 'Caricamento delle piattaforme di messaggistica...',
    loadFailed: 'Caricamento delle piattaforme di messaggistica non riuscito',
    states: {
      connected: 'Connesso',
      connecting: 'Connessione',
      disabled: 'Disabilitato',
      fatal: 'Errore',
      gateway_stopped: 'Gateway di messaggistica arrestato',
      not_configured: 'Configurazione necessaria',
      pending_restart: 'Riavvio necessario',
      retrying: 'Nuovo tentativo',
      startup_failed: 'Avvio non riuscito'
    },
    unknown: 'Sconosciuto',
    hintPendingRestart: 'Riavvia il gateway dalla barra di stato per applicare questa modifica.',
    hintGatewayStopped: 'Avvia il gateway dalla barra di stato per connetterti.',
    credentialsSet: 'Credenziali impostate',
    needsSetup: 'Configurazione necessaria',
    gatewayStopped: 'Gateway di messaggistica arrestato',
    getCredentials: 'Ottieni le credenziali',
    openSetupGuide: 'Apri guida di configurazione',
    required: 'Obbligatorio',
    recommended: 'Consigliato',
    advanced: count => `Avanzate (${count})`,
    noTokenNeeded:
      'Questa piattaforma non richiede un token qui. Usa la guida di configurazione sopra, poi abilitala sotto.',
    enabled: 'Abilitato',
    disabled: 'Disabilitato',
    unsavedChanges: 'Modifiche non salvate',
    saving: 'Salvataggio...',
    saveChanges: 'Salva modifiche',
    saved: 'Salvato',
    replaceValue: 'Sostituisci il valore attuale',
    openDocs: 'Apri la documentazione',
    clearField: key => `Cancella ${key}`,
    enableAria: name => `Abilita ${name}`,
    disableAria: name => `Disabilita ${name}`,
    platformEnabled: name => `${name} abilitato`,
    platformDisabled: name => `${name} disabilitato`,
    restartToApply: 'Questa modifica ha effetto dopo il riavvio del gateway.',
    setupSaved: name => `Configurazione di ${name} salvata`,
    restartToReconnect: 'Le nuove credenziali hanno effetto dopo il riavvio del gateway.',
    keyCleared: key => `${key} cancellato`,
    setupUpdated: name => `La configurazione di ${name} è stata aggiornata.`,
    failedUpdate: name => `Impossibile aggiornare ${name}`,
    failedSave: name => `Impossibile salvare ${name}`,
    failedClear: key => `Impossibile cancellare ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token del bot',
        help: 'Crea un bot con @BotFather, poi incolla il token che ti fornisce.',
        placeholder: 'Incolla il token del bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID utente Telegram consentiti',
        help: 'Consigliato. ID numerici separati da virgole da @userinfobot. Senza, chiunque può scrivere in privato al tuo bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL del proxy',
        help: 'Necessario solo sulle reti in cui Telegram è bloccato.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token del bot',
        help: "Crea un'applicazione nel Portale sviluppatori Discord, aggiungi un bot, poi incolla il suo token."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID utente Discord consentiti',
        help: 'Consigliato. ID utente Discord separati da virgole.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Stile di risposta',
        help: 'first, all o off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Consenti tutti gli utenti Discord',
        help: 'Solo sviluppo. Se true, chiunque può scrivere in privato al bot senza lista consentiti.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID canale home',
        help: 'Canale in cui il bot invia messaggi proattivi (output cron, promemoria).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nome canale home',
        help: "Nome visualizzato per il canale home nei log e nell'output di stato."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Consenti tutti gli utenti iMessage',
        help: 'Se true, ignora la lista consentiti di BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Consenti tutti gli utenti Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canale home'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Consenti tutti gli utenti QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canale principale QQ',
        help: 'Canale o gruppo predefinito per la consegna cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nome del canale principale QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token del bot Slack',
        help: 'Usa il token del bot da OAuth & Permissions dopo aver installato la tua app Slack.',
        placeholder: 'Incolla il token del bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Usa il token a livello di app richiesto per Socket Mode.',
        placeholder: "Incolla il token dell'app Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID utente Slack consentiti',
        help: 'Consigliato. ID utente Slack separati da virgole.'
      },
      MATTERMOST_URL: {
        label: 'URL del server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token del bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID utente consentiti',
        help: 'Consigliato. ID utente Mattermost separati da virgole.'
      },
      MATRIX_HOMESERVER: {
        label: "URL dell'homeserver",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token di accesso'
      },
      MATRIX_USER_ID: {
        label: 'ID utente del bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID utente Matrix consentiti',
        help: 'Consigliato. ID utente separati da virgola nel formato @utente:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL bridge Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL di un bridge REST signal-cli attivo.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero di telefono',
        help: 'Il numero registrato con il tuo bridge signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Utenti Signal consentiti',
        help: 'Consigliato. Identificativi Signal separati da virgola.'
      },
      WHATSAPP_ENABLED: {
        label: 'Abilita bridge WhatsApp',
        help: "Impostato automaticamente dall'interruttore sottostante. Non modificare a meno che non sia necessario."
      },
      WHATSAPP_MODE: {
        label: 'Modalità bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Utenti WhatsApp consentiti',
        help: 'Consigliato. Numeri di telefono o ID WhatsApp separati da virgola.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cerca webhook...',
    loading: 'Caricamento webhook...',
    loadFailed: 'Errore nel caricamento dei webhook',
    subscriptions: (count: number) => `Iscrizioni (${count})`,
    hint: "Le modifiche alle iscrizioni vengono ricaricate automaticamente all'avvio del ricevitore. Le iscrizioni disabilitate rifiutano gli eventi in entrata.",
    empty: 'Nessuna iscrizione webhook ancora.',
    disabledTitle: 'Ricevitore webhook disabilitato',
    disabledBody:
      "I webhook sono la loro piattaforma gateway. Abilitali qui per accettare eventi HTTP in entrata; i canali chat sono necessari solo quando un'iscrizione consegna a Telegram, Discord, Slack o un altro canale.",
    enable: 'Abilita webhook',
    enabling: 'Abilitazione...',
    enabled: (name: string) => `Abilitato: "${name}"`,
    disabled: (name: string) => `Disabilitato: "${name}"`,
    enableRow: 'Abilita',
    disableRow: 'Disabilita',
    delete: 'Elimina',
    deleting: 'Eliminazione...',
    deleted: 'Webhook eliminato',
    deleteTitle: 'Elimina webhook',
    deleteDescPrefix: 'Questo rimuoverà definitivamente ',
    deleteDescSuffix: ". L'operazione non può essere annullata.",
    deleteFailed: (name: string) => `Impossibile eliminare "${name}"`,
    toggleFailed: (name: string) => `Impossibile aggiornare "${name}"`,
    newSubscription: 'Nuova sottoscrizione',
    restarting: 'Riavvio del gateway...',
    restartNeeded:
      'I webhook sono abilitati, ma il gateway deve essere riavviato prima che il ricevitore possa andare online.',
    restartGateway: 'Riavvia gateway',
    restartingGateway: 'Riavvio in corso...',
    restartFailed: (detail: string) => `Riavvio del gateway non riuscito${detail}`,
    enabledRestarting: 'Webhook abilitati; riavvio del gateway...',
    all: '(tutti)',
    deliverOnly: 'solo consegna',
    createdTitle: 'Sottoscrizione creata',
    createdSecretHint: 'Copia subito il segreto: viene mostrato una sola volta.',
    webhookUrl: 'URL del webhook',
    secretOnce: 'Segreto (mostrato una volta)',
    done: 'Fatto',
    fieldName: 'Nome',
    fieldNamePlaceholder: 'es. github-push',
    fieldDescription: 'Descrizione',
    fieldDescriptionPlaceholder: 'Cosa fa questo webhook (opzionale)',
    fieldEvents: 'Eventi',
    fieldEventsPlaceholder: 'separati da virgole, lascia vuoto per tutti',
    fieldSkills: 'Skill',
    fieldSkillsPlaceholder: 'nomi delle skill separati da virgole (opzionale)',
    fieldDeliver: 'Invia a',
    fieldDeliverOnly: 'Invia solo il payload',
    fieldPrompt: 'Istruzione',
    fieldPromptPlaceholder: "Istruzioni per l'agente quando questo webhook viene attivato (opzionale)",
    nameRequired: 'Nome obbligatorio',
    create: 'Crea',
    creating: 'Creazione...',
    created: 'Creato',
    createFailed: (detail: string) => `Impossibile creare: ${detail}`,
    copy: 'Copia',
    deliverOptions: {
      log: 'Registro',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Commento GitHub'
    }
  },
  profiles: {
    close: 'Profili chiusi',
    nameHint: 'Lettere minuscole, cifre, trattini e trattini bassi. Deve iniziare con una lettera o una cifra.',
    title: 'Profili',
    count: count => `${count} ${count === 1 ? 'profilo' : 'profili'}`,
    search: 'Cerca profili...',
    loading: 'Caricamento profili...',
    newProfile: 'Nuovo profilo',
    allProfiles: 'Tutti i profili',
    showAllProfiles: 'Mostra tutti i profili',
    switchToProfile: name => `Passa a ${name}`,
    manageProfiles: 'Gestisci profili…',
    actionsFor: name => `Azioni per ${name}`,
    color: 'Colore…',
    colorFor: name => `Colore per ${name}`,
    setColor: color => `Imposta colore ${color}`,
    autoColor: 'Automatico',
    noProfiles: 'Nessun profilo ancora.',
    selectPrompt: 'Seleziona un profilo per vederne i dettagli.',
    refresh: 'Aggiorna profili',
    refreshing: 'Aggiornamento profili',
    default: 'predefinito',
    skills: count => `${count} ${count === 1 ? 'abilità' : 'abilità'}`,
    env: 'Ambiente',
    defaultBadge: 'Predefinito',
    rename: 'Rinomina',
    renameMenu: 'Rinomina…',
    editSoul: 'Modifica SOUL.md…',
    copySetup: 'Copia configurazione',
    copying: 'Copia in corso...',
    modelLabel: 'Modello',
    skillsLabel: 'Competenze',
    notSet: 'Non impostato',
    soulDesc: 'Il prompt di sistema e le istruzioni della persona integrati in questo profilo.',
    soulOptional: 'facoltativo',
    soulPlaceholder: mode => `Il prompt di sistema / persona per questo profilo.
Lascia vuoto per mantenere il default ${mode}.`,
    soulPlaceholderCloned: 'clonato',
    soulPlaceholderEmpty: 'vuoto',
    unsavedChanges: 'Modifiche non salvate',
    loadingSoul: 'Caricamento SOUL.md...',
    emptySoul: 'SOUL.md vuoto — inizia a scrivere la persona...',
    saving: 'Salvataggio...',
    saveSoul: 'Salva SOUL.md',
    deleteTitle: 'Eliminare il profilo?',
    deleteDescPrefix: 'Questo eliminerà ',
    deleteDescMid: ' e rimuoverà la sua ',
    deleteDescSuffix: " directory. L'operazione non può essere annullata.",
    deleting: 'Eliminazione...',
    createDesc: 'I profili sono ambienti OpenAmer indipendenti: config, competenze e SOUL.md separati.',
    nameLabel: 'Nome',
    cloneFrom: 'Clona da',
    cloneFromNone: 'Nessuno (vuoto)',
    cloneFromDesc: 'Copia config, competenze e SOUL.md dal profilo di origine selezionato.',
    cloneFromDefault: 'Clona dal predefinito',
    cloneFromDefaultDesc: 'Copia config, competenze e SOUL.md dal tuo profilo predefinito.',
    invalidName: hint => `Nome non valido. ${hint}`,
    nameRequired: 'Il nome è obbligatorio.',
    creating: 'Creazione in corso...',
    createAction: 'Crea profilo',
    renameTitle: 'Rinomina profilo',
    renameDescPrefix: 'La ridenominazione aggiorna la directory del profilo e gli eventuali script wrapper in ',
    renameDescSuffix: '.',
    newNameLabel: 'Nuovo nome',
    renaming: 'Rinomina in corso...',
    created: 'Profilo creato',
    renamed: 'Profilo rinominato',
    deleted: 'Profilo eliminato',
    setupCopied: 'Comando di configurazione copiato',
    soulSaved: 'SOUL.md salvato',
    failedLoad: 'Impossibile caricare i profili',
    failedDelete: 'Impossibile eliminare il profilo',
    failedCopy: 'Impossibile copiare il comando di configurazione',
    failedLoadSoul: 'Impossibile caricare SOUL.md',
    failedSaveSoul: 'Impossibile salvare SOUL.md',
    failedCreate: 'Impossibile creare il profilo',
    failedRename: 'Impossibile rinominare il profilo'
  },
  cron: {
    close: 'Chiudi cron',
    title: 'Processi pianificati',
    count: count => `${count} ${count === 1 ? 'lavoro' : 'lavori'}`,
    search: 'Cerca processi cron...',
    loading: 'Caricamento processi cron...',
    states: {
      enabled: 'abilitato',
      scheduled: 'programmato',
      running: 'in esecuzione',
      paused: 'in pausa',
      disabled: 'disabilitato',
      error: 'errore',
      completed: 'completato'
    },
    deliveryLabels: {
      local: 'Questo desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Giornaliero',
      weekdays: 'Giorni feriali',
      weekly: 'Settimanale',
      monthly: 'Mensile',
      hourly: 'Ogni ora',
      'every-15-minutes': 'Ogni 15 minuti',
      custom: 'Personalizzato'
    },
    scheduleHints: {
      daily: 'Ogni giorno alle 9:00',
      weekdays: 'Dal lunedì al venerdì alle 9:00',
      weekly: 'Ogni lunedì alle 9:00',
      monthly: 'Il primo giorno di ogni mese alle 9:00',
      hourly: "All'inizio di ogni ora",
      'every-15-minutes': 'Ogni 15 minuti',
      custom: 'Sintassi cron o linguaggio naturale'
    },
    days: {
      '0': 'Domenica',
      '1': 'Lunedì',
      '2': 'Martedì',
      '3': 'Mercoledì',
      '4': 'Giovedì',
      '5': 'Venerdì',
      '6': 'Sabato',
      '7': 'Domenica'
    },
    dayFallback: value => `giorno ${value}`,
    everyDayAt: time => `Ogni giorno alle ${time}`,
    weekdaysAt: time => `Nei giorni feriali alle ${time}`,
    everyDayOfWeekAt: (day, time) => `Ogni ${day} alle ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ogni mese il giorno ${dayOfMonth} alle ${time}`,
    topOfHour: "All'inizio di ogni ora",
    everyHourAt: minute => `Ogni ora alle :${minute}`,
    newCron: 'Nuovo cron',
    emptyDescNew:
      "Pianifica un prompt da eseguire con un'espressione cron. OpenAmer lo eseguirà e consegnerà i risultati alla destinazione scelta.",
    emptyDescSearch: 'Prova una ricerca più ampia.',
    emptyTitleNew: 'Ancora nessun job pianificato',
    emptyTitleSearch: 'Nessuna corrispondenza',
    last: 'Ultima:',
    next: 'Prossima:',
    noRuns: 'Ancora nessuna esecuzione',
    manage: 'Gestisci',
    showRuns: 'Mostra esecuzioni',
    hideRuns: 'Nascondi esecuzioni',
    runHistory: 'Cronologia esecuzioni',
    actionsFor: title => `Azioni per ${title}`,
    actionsTitle: 'Azioni del job cron',
    resume: 'Riprendi cron',
    pause: 'Sospendi cron',
    resumeTitle: 'Riprendi',
    pauseTitle: 'Sospendi',
    triggerNow: 'Esegui ora',
    edit: 'Modifica cron',
    deleteTitle: 'Eliminare il job cron?',
    deleteDescPrefix: 'Questo rimuoverà ',
    deleteDescSuffix: ' in modo permanente. Smetterà immediatamente di attivarsi.',
    deleting: 'Eliminazione...',
    resumed: 'Cron ripreso',
    paused: 'Cron sospeso',
    triggered: 'Cron attivato',
    deleted: 'Cron eliminato',
    created: 'Cron creato',
    updated: 'Cron aggiornato',
    failedLoad: 'Impossibile caricare i job cron',
    failedUpdate: 'Impossibile aggiornare il job cron',
    failedTrigger: 'Impossibile attivare il job cron',
    failedDelete: 'Impossibile eliminare il job cron',
    failedSave: 'Impossibile salvare il job cron',
    editTitle: 'Modifica job cron',
    createTitle: 'Nuovo job cron',
    editDesc:
      "Aggiorna la pianificazione, l'istruzione o la destinazione di consegna. Le modifiche si applicano alla prossima esecuzione.",
    createDesc:
      'Pianifica l\'esecuzione automatica di un\'istruzione. Usa la sintassi cron o una frase naturale come "ogni 15 minuti".',
    nameLabel: 'Nome',
    namePlaceholder: 'Briefing mattutino',
    promptLabel: 'Istruzione',
    promptPlaceholder: 'Riassumi i miei thread Slack non letti e inviami via email i 5 principali...',
    frequencyLabel: 'Frequenza',
    deliverLabel: 'Consegna a',
    deliverNeedsHomeChannel: 'imposta prima un canale home',
    modelLabel: 'Modello',
    modelDefault: 'Predefinito (modello globale)',
    customScheduleLabel: 'Pianificazione personalizzata',
    customPlaceholder: '0 9 * * * o giorni feriali alle 9:00',
    customHint: 'Espressione cron, oppure frasi come "ogni ora" o "giorni feriali alle 9:00".',
    optional: 'Facoltativo',
    promptRequired: 'Il prompt è obbligatorio.',
    promptScheduleRequired: 'Prompt e pianificazione sono obbligatori.',
    scheduleRequired: 'La pianificazione è obbligatoria.',
    scriptOnlyEditHint: 'Attività solo script (senza prompt AI). ID attività:',
    saveChanges: 'Salva modifiche',
    createAction: 'Crea cron',
    tabs: {
      jobs: 'Attività',
      blueprints: 'Modelli'
    },
    blueprints: {
      tab: 'Modelli',
      startFrom: 'Parti da',
      custom: 'Personalizzato',
      subtitle: 'Automazioni pronte',
      dialogDesc: 'Compila i dettagli e pianificala.',
      scheduleIt: 'Pianificalo',
      scheduling: 'Pianificazione...',
      scheduled: 'Modello pianificato',
      loading: 'Caricamento modelli...',
      failedLoad: 'Impossibile caricare i modelli',
      emptyTitle: 'Nessun modello disponibile',
      emptyDesc: 'Nessun modello di automazione disponibile su questo backend.'
    },
    runOk: 'Va bene',
    runFailed: 'Non riuscito'
  },
  artifacts: {
    search: 'Cerca artefatti...',
    refresh: 'Aggiorna artefatti',
    refreshing: 'Aggiornamento artefatti...',
    indexing: 'Indicizzazione degli artefatti delle sessioni recenti',
    tabAll: 'Tutti',
    tabImages: 'Immagini',
    tabFiles: 'File',
    tabLinks: 'Collegamenti',
    noArtifactsTitle: 'Nessun artefatto trovato',
    noArtifactsDesc: 'Le immagini generate e i file prodotti appariranno qui man mano che le sessioni li generano.',
    failedLoad: 'Caricamento degli artefatti non riuscito',
    openFailed: 'Apertura non riuscita',
    itemsImage: 'immagini',
    itemsLink: 'collegamenti',
    itemsFile: 'file',
    itemsGeneric: 'elementi',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} di ${total}`,
    goToPage: (itemLabel, page) => `Vai alla ${itemLabel} pagina ${page}`,
    colTitleLink: 'Titolo del link',
    colTitleFile: 'Nome',
    colTitleDefault: 'Titolo / nome',
    colLocationLink: 'URL',
    colLocationFile: 'Percorso',
    colLocationDefault: 'Posizione',
    colSession: 'Sessione',
    kindImage: 'immagine',
    kindFile: 'documento',
    kindLink: 'collegamento',
    chat: 'Conversazione',
    copyUrl: 'Copia URL',
    copyPath: 'Copia percorso'
  },
  sidebar: {
    nav: {
      'new-session': 'Nuova sessione',
      skills: 'Funzionalità',
      messaging: 'Messaggistica',
      artifacts: 'Artefatti'
    },
    searchAria: 'Cerca sessioni',
    searchPlaceholder: 'Cerca sessioni…',
    clearSearch: 'Cancella ricerca',
    noMatch: query => `Nessuna sessione corrisponde a “${query}”.`,
    results: 'Risultati',
    pinned: 'Fissate',
    sessions: 'Sessioni',
    cronJobs: 'Processi cron',
    groupAriaGrouped: 'Mostra sessioni come elenco unico',
    groupAriaUngrouped: 'Raggruppa sessioni per area di lavoro',
    showProjects: 'Mostra progetti',
    showSessions: 'Mostra sessioni',
    groupTitleGrouped: 'Separa sessioni',
    groupTitleUngrouped: 'Raggruppa per area di lavoro',
    allPinned: 'Tutto qui è fissato. Togli il pin da una chat per mostrarla nei recenti.',
    shiftClickHint: 'Maiusc-clic su una chat per fissarla',
    noWorkspace: 'Nessuna area di lavoro',
    noProject: 'Nessun progetto',
    projectEmpty: 'Nessuna sessione',
    noSessions: 'Nessuna sessione',
    projects: {
      sectionLabel: 'Progetti',
      newButton: 'Nuovo progetto',
      createTitle: 'Nuovo progetto',
      createDesc: 'Dai un nome allo spazio di lavoro e aggiungi una o più cartelle.',
      renameTitle: 'Rinomina progetto',
      addFolderTitle: 'Aggiungi cartella',
      namePlaceholder: 'es. Skunkworks',
      foldersLabel: 'Cartelle',
      ideaLabel: 'Idea',
      ideaPlaceholder: 'Di cosa tratta questo progetto? (salvato in IDEA.md)',
      ideaGenerate: 'Genera idea',
      ideaGenerating: 'Generazione in corso…',
      ideaShuffle: 'Cambia modelli',
      noFolders: 'Nessuna cartella aggiunta.',
      addFolder: 'Aggiungi cartella',
      primaryBadge: 'primario',
      removeFolder: 'Rimuovi',
      create: 'Crea',
      menu: 'Azioni progetto',
      menuRename: 'Rinomina',
      menuAppearance: 'Aspetto',
      noColor: 'Nessun colore',
      menuAddFolder: 'Aggiungi cartella',
      menuSetActive: 'Imposta come attivo',
      menuDelete: 'Elimina',
      reveal: 'Mostra nella cartella',
      copyPath: 'Copia percorso',
      removeFromSidebar: 'Nascondi dalla barra laterale',
      createFailed: 'Impossibile creare il progetto',
      staleBackend:
        'Aggiorna il backend di OpenAmer per creare progetti — il tuo backend è più vecchio di questa app desktop (Impostazioni → Aggiornamenti → Backend).',
      deleteConfirm: 'Rimuove il progetto salvato da OpenAmer. File, repository git e worktree restano intatti.',
      startWork: 'Nuovo worktree',
      newWorktreeTitle: 'Nuovo worktree',
      newWorktreeDesc: 'Assegna un nome al branch per questo worktree.',
      branchPlaceholder: 'es. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cerca branch…',
      baseBranchNone: 'Nessun branch trovato',
      startWorkFailed: 'Impossibile creare il worktree',
      convertBranch: 'Converti un branch…',
      convertBranchTitle: 'Converti un branch',
      convertBranchDesc: 'Apri i branch già estratti o crea un worktree per un branch libero.',
      convertBranchPlaceholder: 'Cerca branch…',
      convertBranchInstead: 'Converti un branch esistente',
      branchOpenExisting: 'Apri',
      branchSwitchHome: 'cambia home',
      branchCreateWorktree: 'nuovo worktree',
      branchesLoading: 'Caricamento branch…',
      noBranches: 'Nessun branch trovato',
      removeWorktree: 'Rimuovi worktree',
      removeWorktreeFailed: 'Impossibile rimuovere il worktree (modifiche non committate?)',
      removeWorktreeConfirm:
        'Rimuovilo da git (elimina la directory del worktree; il ramo resta), oppure nascondi la corsia dalla barra laterale e lascia il worktree sul disco.',
      removeWorktreeDirty:
        'Questo worktree ha modifiche non committate. Forzane la rimozione (scarta tali modifiche), oppure nascondi la corsia e lascialo sul disco.',
      forceRemove: 'Rimuovi forzatamente',
      enter: label => `Apri ${label}`,
      reorder: label => `Riordina ${label}`,
      toggle: label => `Attiva/disattiva ${label} sessioni`,
      back: 'Tutti i progetti'
    },
    newSessionIn: label => `Nuova sessione in ${label}`,
    showMoreIn: (count, label) => `Mostra altri ${count} in ${label}`,
    loading: 'Caricamento…',
    loadMore: 'Carica altro',
    loadCount: step => `Carica altri ${step}`,
    row: {
      pin: 'Fissa',
      unpin: 'Rimuovi fissaggio',
      copyId: 'Copia ID',
      export: 'Esporta',
      branchFrom: 'Ramo',
      rename: 'Rinomina',
      archive: 'Archivia',
      newWindow: 'Nuova finestra',
      hideTabBar: 'Nascondi barra delle schede',
      openInNewTab: 'Apri in una nuova scheda',
      openInSplit: 'Apri in divisione',
      copyIdFailed: "Impossibile copiare l'ID sessione",
      actionsFor: title => `Azioni per ${title}`,
      sessionActions: 'Azioni sessione',
      sessionRunning: 'Sessione in esecuzione',
      needsInput: 'Richiede il tuo input',
      waitingForAnswer: 'In attesa della tua risposta',
      finishedUnread: 'Completata — non letta',
      backgroundRunning: 'Attività in background in corso',
      handoffOrigin: platform => `Trasferito da ${platform}`,
      ownedByProfile: profile => `Profilo: ${profile}`,
      renamed: 'Rinominata',
      renameFailed: 'Rinomina non riuscita',
      renameTitle: 'Rinomina sessione',
      renameDesc: 'Assegna a questa chat un titolo memorabile. Lascia vuoto per rimuoverlo.',
      untitledPlaceholder: 'Sessione senza titolo',
      untitledChat: id => `Chat ${id}`,
      ageNow: 'ora',
      ageDay: 'g',
      ageHour: 'h',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Prima oggi',
      yesterday: 'Ieri',
      thisWeek: 'Prima questa settimana',
      lastWeek: 'Settimana scorsa',
      thisMonth: 'Prima questo mese'
    }
  },
  composer: {
    message: 'Messaggio',
    wakingProfile: profile => `Risveglio ${profile}…`,
    placeholderStarting: 'Avvio di OpenAmer...',
    placeholderReconnecting: 'Riconnessione a OpenAmer…',
    placeholderFollowUp: 'Invia follow-up',
    newSessionPlaceholders: [
      'Cosa stiamo costruendo?',
      'Assegna un compito a OpenAmer',
      'A cosa stai pensando?',
      'Descrivi ciò che ti serve',
      'Di cosa ci occupiamo?',
      'Chiedi qualsiasi cosa',
      'Inizia con un obiettivo'
    ],
    followUpPlaceholders: [
      'Invia un follow-up',
      'Aggiungi contesto',
      'Affina la richiesta',
      "Cosa c'è dopo?",
      'Continua così',
      'Spingiti oltre',
      'Adatta o continua'
    ],
    startVoice: 'Avvia conversazione vocale',
    queueMessage: 'Accoda messaggio',
    steer: "Guida l'esecuzione in corso",
    stop: 'Interrompi',
    send: 'Invia',
    speaking: 'Parla',
    transcribing: 'Trascrizione in corso',
    thinking: 'Sto pensando',
    muted: 'Microfono disattivato',
    listening: 'In ascolto',
    muteMic: 'Disattiva microfono',
    unmuteMic: 'Attiva microfono',
    stopListening: 'Interrompi ascolto e invia',
    stopShort: 'Interrompi',
    endConversation: 'Termina conversazione vocale',
    endShort: 'Termina',
    stopDictation: 'Interrompi dettatura',
    transcribingDictation: 'Trascrizione dettatura in corso',
    voiceDictation: 'Dettatura vocale',
    speakReplies: 'Leggi le risposte ad alta voce',
    stopSpeakingReplies: 'Interrompi lettura delle risposte ad alta voce',
    lookupLoading: 'Ricerca in corso…',
    lookupNoMatches: 'Nessun risultato.',
    lookupTry: 'Prova',
    lookupOr: 'oppure',
    commonCommands: 'Comandi comuni',
    hotkeys: 'Scorciatoie',
    helpFooter: 'apre il pannello completo · Backspace chiude',
    commandDescs: {
      '/help': 'elenco completo di comandi + scorciatoie',
      '/clear': 'avvia una nuova sessione',
      '/resume': 'riprendi una sessione precedente',
      '/details': 'controlla il livello di dettaglio della trascrizione',
      '/copy': "copia selezione o ultimo messaggio dell'assistente",
      '/quit': 'esci da OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'riferimenti a file, cartelle, URL, git',
      'composer.slash': 'palette dei comandi slash',
      'composer.help': 'questa guida rapida (elimina per chiudere)',
      'composer.sendNewline': 'invia · Shift+Enter per andare a capo',
      'composer.sendQueued': 'invia il prossimo turno in coda',
      'keybinds.openPanel': 'tutte le scorciatoie da tastiera',
      'composer.cancel': 'chiudi popover · annulla esecuzione',
      'composer.history': 'alterna popover / cronologia'
    },
    attachUrlTitle: 'Allega un URL',
    attachUrlDesc: 'OpenAmer recupererà la pagina e la includerà come contesto per questo turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "Includi l'URL completo, ad es. ",
    attach: 'Allega',
    queued: count => `${count} In coda`,
    queuedPaused: count => `${count} In coda — in pausa`,
    attachmentOnly: 'Turno solo allegati',
    emptyTurn: 'Turno vuoto',
    attachments: count => `${count} ${count === 1 ? 'allegato' : 'allegati'}`,
    editingInComposer: 'Modifica nel composer',
    editingQueuedInComposer: 'Modifica del turno in coda nel composer',
    queueEdit: 'Modifica',
    queueSendNext: 'Avanti',
    queueSend: 'Invia',
    queueDelete: 'Elimina',
    queueResume: 'Riprendi',
    queueResumeTip: "In pausa per Arresto — riprendi l'invio dei turni in coda",
    queueStuckTitle: 'Messaggio in coda non inviato',
    queueStuckBody: 'Un turno in coda continuava a non essere inviato. È ancora in coda — prova a inviarlo di nuovo.',
    previewUnavailable: 'Anteprima non disponibile',
    previewLabel: label => `Anteprima ${label}`,
    couldNotPreview: label => `Impossibile visualizzare l'anteprima di ${label}`,
    removeAttachment: label => `Rimuovi ${label}`,
    dictating: 'Dettatura',
    preparingAudio: 'Preparazione audio',
    speakingResponse: 'Riproduzione risposta',
    readingAloud: 'Lettura ad alta voce',
    themeSuggestions: 'Suggerimenti tema desktop',
    noMatchingThemes: 'Nessun tema corrispondente.',
    themeTryPre: 'Prova ',
    themeTryPost: '.',
    attachLabel: 'Allega',
    files: 'File…',
    folder: 'Cartella…',
    images: 'Immagini…',
    pasteImage: 'Incolla immagine',
    url: 'URL…',
    promptSnippets: 'Frammenti di prompt…',
    tipPre: 'Suggerimento: digita ',
    tipPost: ' per fare riferimento ai file inline.',
    snippetsTitle: 'Snippet di prompt',
    snippetsDesc: 'Scegli un prompt iniziale da inserire nel compositore.',
    dropFiles: 'Trascina i file per allegarli',
    dropSession: 'Rilascia per collegare questa chat',
    snippets: {
      codeReview: {
        label: 'Revisione del codice',
        description: 'Verifica la modifica corrente per regressioni, casi limite persi e test mancanti.',
        text: 'Esamina bug, regressioni e test mancanti.'
      },
      implementationPlan: {
        label: 'Piano di implementazione',
        description: 'Definisci un approccio prima di toccare il codice, così il diff resta mirato.',
        text: 'Crea un piano di implementazione conciso prima di modificare il codice.'
      },
      explainThis: {
        label: 'Spiega questo',
        description: 'Illustra come funziona il codice selezionato e collega ai file principali.',
        text: 'Spiega come funziona e indicami i file principali.'
      }
    },
    promptLab: {
      title: 'Laboratorio prompt',
      description: 'Cerca, sfoglia per argomento o salva i tuoi prompt.',
      searchPlaceholder: 'Trova prompt',
      saved: 'Prompt salvati',
      savedEmpty: 'Nessun prompt salvato',
      topicsTitle: 'Argomenti',
      showLess: 'Mostra meno',
      showMore: 'Mostra altro',
      filterAll: 'Tutti',
      filterCore: 'OpenAmer',
      filterOwn: 'Miei',
      empty: 'Nessun prompt corrispondente',
      emptyHint: 'Scegli un altro argomento o cancella la ricerca.',
      newPrompt: 'Nuovo prompt',
      newPromptTitle: 'Titolo',
      newPromptBody: 'Testo del prompt con [segnaposto]',
      savePrompt: 'Salva prompt',
      cancelPrompt: 'Annulla',
      bookmark: 'Aggiungi ai segnalibri',
      unsavePrompt: 'Rimuovi segnalibro',
      removePrompt: 'Elimina prompt',
      suggestedByCore: 'Suggerito da OpenAmer',
      createdByYou: 'Creato da te',
      insertHint: 'su un prompt lo inserisce nel compositore',
      topics: {
        analyze: 'Analizza',
        ask: 'Chiedi',
        assist: 'Assisti',
        followUp: 'Approfondisci',
        code: 'Codice',
        create: 'Crea',
        edit: 'Modifica',
        learn: 'Impara',
        optimize: 'Ottimizza',
        personalize: 'Personalizza',
        prepare: 'Prepara',
        troubleshoot: 'Risolvi problemi'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Confronta l'analisi assistita dall'IA con l'analisi manuale per [scopo]: punti di forza, punti ciechi e quale metodo vince in quale caso.",
          title: "Confronta l'IA con l'analisi manuale"
        },
        'compare-options': {
          body: 'Elenca pro e contro di [Opzione A] e [Opzione B] per [progetto] rispetto agli stessi criteri, poi consigliane una con la motivazione.',
          title: 'Valuta le opzioni A e B'
        },
        'compare-history': {
          body: 'Confronta come [progetti o approcci] si sono comportati in [intervallo di tempo] ed estrai le lezioni che valgono ancora.',
          title: 'Confronta le prestazioni passate'
        },
        'summarize-differences': {
          body: "Riassumi in una tabella le differenze principali tra [strumento 1] e [strumento 2] per [caso d'uso]: capacità, costo, impegno, rischio.",
          title: 'Riassumi le differenze tra gli strumenti'
        },
        'root-cause': {
          body: "Analizza [sintomo] e separa la causa principale dall'effetto collaterale. Per ogni ipotesi indica la verifica che la falsificherebbe.",
          title: 'Separa la causa dal sintomo'
        },
        'measure-claim': {
          body: 'La mia affermazione è [affermazione]. Definisci la misurazione esatta che potrebbe provarla o smentirla, poi eseguila e riporta il numero.',
          title: "Trasforma un'affermazione in una misurazione"
        },
        'clarify-scope': {
          body: 'Prima di implementare [attività], fammi le cinque domande le cui risposte cambierebbero di più il progetto.',
          title: 'Chiarisci prima di costruire'
        },
        'challenge-assumptions': {
          body: 'Elenca ogni ipotesi che questo piano fa su [area]. Indica quali sono verificate e quali sono supposizioni.',
          title: 'Esponi le ipotesi nascoste'
        },
        'whats-missing': {
          body: 'Cosa manca qui per considerare [goal] completato? Indica separatamente le lacune in evidenze, test, documentazione e gestione degli errori.',
          title: 'Cosa manca ancora'
        },
        'decision-record': {
          body: 'Scrivi un breve record decisionale per [decision]: contesto, opzioni considerate, scelta, conseguenze e cosa la farebbe revocare.',
          title: 'Scrivi un record decisionale'
        },
        'second-opinion': {
          body: 'Agisci come revisore scettico di [plan or code]. Dove scommetteresti che si rompa prima e qual è la salvaguardia più economica contro questo?',
          title: 'Chiedi una seconda opinione'
        },
        'plan-my-day': {
          body: 'Ordina il lavoro aperto in questo progetto per impatto e scegli le tre cose che dovrei fare oggi, con il motivo di ciascuna.',
          title: 'Pianifica la mia giornata'
        },
        'summarize-thread': {
          body: 'Riassumi questa conversazione: decisioni prese, domande aperte e cosa succede dopo. Mantieni sotto le 150 parole.',
          title: 'Riassumi questa discussione'
        },
        'draft-reply': {
          body: "Prepara una risposta a [message] nel mio stile: breve, fattuale, senza riempitivi. Indica l'unica cosa che mi serve ancora da loro.",
          title: 'Prepara una risposta'
        },
        checklist: {
          body: 'Trasforma [goal] in una checklist ordinata con un passaggio di verifica per ogni voce, così nulla può essere segnato come completato senza evidenze.',
          title: 'Trasforma questo in una checklist'
        },
        'meeting-notes': {
          body: 'Trasforma questi appunti in attività con responsabile e prossimo passo, poi elenca ciò che è ancora indeciso.',
          title: 'Appunti in azioni'
        },
        'resume-work': {
          body: "Leggi lo stato attuale di questo progetto e dimmi esattamente dove ci siamo fermati, cosa è verificato e l'unico prossimo passo.",
          title: 'Riprendi da dove ci siamo fermati'
        },
        'find-open-todos': {
          body: 'Cerca in questo progetto TODO, FIXME e percorsi di codice incompleti, poi ordinali per rischio se lasciati così.',
          title: 'Trova i punti aperti'
        },
        'recap-session': {
          body: "Riepiloga l'ultima sessione su [topic]: cosa è cambiato su disco, cosa è stato solo dichiarato e cosa richiede ancora prova.",
          title: "Riepiloga l'ultima sessione"
        },
        'catch-up-changes': {
          body: 'Mostrami cosa è cambiato in questo repository da [date or commit] e separa le modifiche di comportamento dalle rifattorizzazioni e dalla formattazione.',
          title: 'Aggiornati sulle modifiche'
        },
        'restore-context': {
          body: 'Ricostruisci il mio contesto per [task] dal repository e dalle note: cosa fa, come viene testato e dove di solito si rompe.',
          title: 'Ripristina il mio contesto'
        },
        'code-review': {
          body: 'Esamina la modifica attuale per regressioni, casi limite trascurati e test mancanti. Riporta i risultati per gravità, con file e riga.',
          title: 'Revisione del codice'
        },
        'implementation-plan': {
          body: 'Scrivi un breve piano di implementazione prima di toccare il codice: file, ordine delle modifiche, rischi e come verificare ogni passaggio.',
          title: 'Piano di implementazione'
        },
        'explain-this': {
          body: 'Spiega come funziona e indicami i file chiave: punto di ingresso, flusso dei dati e la parte non ovvia.',
          title: 'Spiega questo codice'
        },
        'write-tests': {
          body: "Scrivi i test che mancano a questa modifica, incluso uno che fallisce prima della correzione. Eseguili e mostra l'output.",
          title: 'Scrivi i test mancanti'
        },
        'find-bug': {
          body: "Trova perché si verifica [symptom]. Formula un'ipotesi alla volta, dimostrala o confutala con una misurazione e solo dopo modifica il codice.",
          title: 'Trova il bug'
        },
        'tighten-diff': {
          body: 'Riduci questa modifica al diff più piccolo che risolve il problema. Elenca cosa lasceresti fuori e perché.',
          title: 'Mantieni il diff piccolo'
        },
        'scaffold-feature': {
          body: "Crea la struttura iniziale di [feature] dall'inizio alla fine: modello dati, punto di ingresso, test e documentazione. Nomina ogni file che crei.",
          title: 'Crea la struttura di una funzionalità'
        },
        'write-readme': {
          body: 'Scrivi un README per questo progetto: cosa fa, come eseguirlo, come verificare che funzioni e i limiti noti.',
          title: 'Scrivi il README'
        },
        'api-endpoint': {
          body: 'Aggiungi un endpoint per [resource]: route, validazione, casi di errore e un test per caso. Segui i pattern esistenti.',
          title: 'Aggiungi un endpoint'
        },
        'ui-component': {
          body: 'Crea [component] con le primitive esistenti: stati per caricamento, vuoto, errore e completo, più accesso da tastiera.',
          title: 'Crea un componente UI'
        },
        'sample-data': {
          body: "Genera dati di esempio realistici per [entity]: 20 righe che mettono in luce i casi limite che l'interfaccia deve gestire.",
          title: 'Genera dati di esempio'
        },
        'rename-across': {
          body: "Rinomina [old name] in [new name] ovunque viene usato, inclusi test, documentazione e configurazione. Mostra l'elenco prima di modificare.",
          title: 'Rinomina in tutto il codebase'
        },
        'extract-function': {
          body: 'Estrai [block] in una funzione con un nome e un test. Mantieni il comportamento identico e spiega perché il nome è corretto.',
          title: 'Estrai una funzione'
        },
        'migrate-api': {
          body: 'Migra [call site] a [new API]. Elenca ogni differenza di comportamento e coprila con un test.',
          title: 'Migra alla nuova API'
        },
        'update-deps': {
          body: "Aggiorna [dependency] alla versione compatibile più recente, esegui i controlli e segnala cosa si è rotto con il diff che l'ha corretto.",
          title: 'Aggiorna le dipendenze'
        },
        'format-pass': {
          body: 'Esegui il formatter su [path] come commit separato, così la prossima modifica reale resta leggibile. Dimostra che il diff contiene solo formattazione.',
          title: 'Passaggio solo di formattazione'
        },
        'tour-codebase': {
          body: 'Fammi un giro di lettura di questo codebase: i cinque file che lo spiegano meglio, nel giusto ordine, con una frase ciascuno.',
          title: 'Giro del codebase'
        },
        'teach-concept': {
          body: 'Insegnami [concept] partendo da ciò che già so di [related thing], con un esempio svolto e una trappola.',
          title: 'Insegnami il concetto'
        },
        'trace-dataflow': {
          body: 'Traccia [value] da dove entra nel sistema fino a dove viene memorizzato e renderizzato. Indica ogni passaggio con file e funzione.',
          title: 'Traccia il flusso dei dati'
        },
        'quiz-me': {
          body: 'Fammi un quiz su [topic] con cinque domande di difficoltà crescente, poi spiegami quelle che sbaglio.',
          title: 'Fammi un quiz'
        },
        'reading-list': {
          body: 'Fammi una breve lista di letture su [topic]: prima le fonti primarie, per ciascuna cosa risponde e cosa no.',
          title: 'Prepara una lista di letture'
        },
        'profile-hotpath': {
          body: 'Profila [path or function] e individua i tre costi maggiori con i numeri. Non cambiare nulla finché la misurazione non viene ripetuta.',
          title: 'Profila il percorso critico'
        },
        'reduce-tokens': {
          body: 'Riduci a metà il costo in token di [prompt or request] senza perdere le parti che cambiano la risposta. Mostra il prima e il dopo.',
          title: 'Riduci il costo in token'
        },
        'cache-plan': {
          body: 'Progetta la cache per [call]: chiave, invalidazione, rischio di dati obsoleti e il test che dimostra che una lettura obsoleta non può verificarsi.',
          title: 'Aggiungi una cache'
        },
        'query-tuning': {
          body: 'Rendi [query] più veloce e mostra il piano prima e dopo. Se il piano non cambia, dillo e fermati.',
          title: 'Ottimizza la query'
        },
        'bundle-size': {
          body: 'Spiega cosa ha fatto crescere [bundle] di [size] e rimuovilo senza cambiare il comportamento. Dimostra la differenza di dimensione.',
          title: 'Riduci il bundle'
        },
        'set-tone': {
          body: 'Da ora in poi rispondi in [tone, e.g. diretto e breve]. Mantieni codice e commit in inglese.',
          title: 'Imposta il tono'
        },
        'set-format': {
          body: 'Rispondi prima con il risultato, poi con al massimo tre righe a supporto. Nessun preambolo, nessun riepilogo finale.',
          title: 'Imposta il formato della risposta'
        },
        'define-boundaries': {
          body: 'Ricorda queste regole per questo progetto: sempre [do this], mai [do that]. Applicale senza chiedere di nuovo.',
          title: 'Definisci cosa fare e cosa non fare'
        },
        'remember-context': {
          body: 'Salva questo come contesto permanente: [fact]. Usalo nelle sessioni future senza chiedere.',
          title: 'Ricorda questo contesto'
        },
        'explain-my-style': {
          body: 'Leggi i miei ultimi messaggi e descrivi il mio stile di lavoro in cinque punti, poi dimmi cosa dovresti cambiare per adattarti.',
          title: 'Leggi il mio stile'
        },
        'release-checklist': {
          body: 'Scrivi la checklist di rilascio per [version]: cosa è verificato, cosa viene rilasciato, cosa viene annunciato e il trigger di rollback.',
          title: 'Checklist di rilascio'
        },
        'migration-plan': {
          body: 'Scrivi il piano di migrazione per [change]: ordine dei passaggi, cosa può girare due volte in sicurezza e come verificare ogni fase.',
          title: 'Piano di migrazione'
        },
        'test-plan': {
          body: 'Scrivi il piano di test per [feature]: i casi che contano, un test per ciascuno e quale scriveresti per primo.',
          title: 'Piano di test'
        },
        'risk-register': {
          body: 'Elenca i rischi di [plan] con probabilità, impatto e il segnale più economico e precoce per ciascuno.',
          title: 'Registro dei rischi'
        },
        'rollback-plan': {
          body: 'Scrivi il piano di rollback per [change]: passaggi esatti per tornare indietro, quali dati devono essere preservati e come dimostrare che il rollback ha funzionato.',
          title: 'Piano di rollback'
        },
        'debug-repro': {
          body: 'Crea la riproduzione più piccola di [bug] e mostra che fallisce. Nessuna correzione prima che la riproduzione sia affidabile.',
          title: 'Crea una riproduzione'
        },
        'read-stacktrace': {
          body: 'Leggi questo stack trace, indica il primo frame che ci appartiene e spiega in che stato era il codice in quel punto.',
          title: 'Leggi lo stack trace'
        },
        'flaky-test': {
          body: 'Scopri perché [test] è instabile: è una questione di tempistica, stato condiviso o ambiente? Riporta le prove, poi correggi la causa.',
          title: 'Doma un test instabile'
        },
        'env-diff': {
          body: "Confronta l'ambiente in cui [thing] funziona con quello in cui fallisce: versioni, percorsi, variabili d'ambiente, permessi.",
          title: 'Confronta gli ambienti'
        },
        'recover-state': {
          body: 'Questo stato è danneggiato: [symptom]. Determina cosa è ancora intatto, fai un backup, poi ripara con un passo verificabile alla volta.',
          title: 'Recupera uno stato danneggiato'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agenti',
    background: count => `${count} In background`,
    subagents: count => `${count} ${count === 1 ? 'Subagente' : 'Subagenti'}`,
    todos: (done, total) => `Attività ${done}/${total}`,
    running: 'In esecuzione',
    stop: 'Interrompi',
    dismiss: 'Ignora',
    exit: code => `esci ${code}`,
    coding: {
      title: 'Albero di lavoro',
      noBranch: 'Nessun ramo',
      detached: 'separato',
      clean: 'Pulito',
      changed: count => `${count} modificati`,
      ahead: count => `${count} avanti`,
      behind: count => `${count} indietro`,
      review: 'Revisiona',
      close: 'Chiudi',
      openChanges: 'Apri modifiche',
      openFile: 'Apri file',
      stage: 'Prepara',
      unstage: 'Rimuovi dalla preparazione',
      stageAll: 'Prepara tutto',
      viewAsTree: 'Visualizza come albero',
      viewAsList: 'Visualizza come elenco',
      revert: 'Ripristina',
      revertAll: 'Ripristina tutto',
      revertConfirm:
        "Scartare le modifiche a questo file e ripristinarlo allo stato sottoposto a commit? L'operazione non può essere annullata.",
      revertAllConfirm:
        "Scartare tutte le modifiche e ripristinare i file allo stato sottoposto a commit? L'operazione non può essere annullata.",
      staged: 'In preparazione',
      noChanges: 'Nessuna modifica',
      notRepo: 'Non è un repository git',
      noDiff: 'Nessuna differenza da mostrare',
      scopeUncommitted: 'Non committato',
      scopeBranch: 'Ramo',
      scopeLastTurn: 'Ultimo turno',
      commit: 'Esegui commit',
      commitAndPush: 'Esegui commit e push',
      commitPlaceholder: 'Messaggio (⌘↵ per il commit)',
      generateCommitMessage: 'Genera messaggio di commit',
      stopGenerating: 'Interrompi generazione',
      createPr: 'Crea PR',
      openPr: 'Apri PR',
      ghMissing: 'Installa la GitHub CLI (gh) e accedi per aprire PR',
      agentShip: 'Chiedi a OpenAmer di aprire la PR',
      agentShipPrompt:
        'Rivedi le modifiche correnti, eseguine il commit con un messaggio conventional-commit chiaro, esegui il push del branch e apri una pull request.',
      newBranch: 'Nuovo branch',
      branchOffFrom: base => `Nuovo branch da ${base}`,
      switchTo: branch => `Passa a ${branch}`,
      switchFailed: branch => `Impossibile passare a ${branch}`,
      worktrees: 'Worktree'
    }
  },
  updates: {
    stages: {
      idle: 'Preparazione…',
      prepare: 'Preparazione…',
      fetch: 'Download in corso…',
      pull: 'Quasi fatto…',
      pydeps: 'Completamento…',
      update: 'Aggiornamento di OpenAmer…',
      rebuild: "Ricostruzione dell'app desktop…",
      restart: 'Riavvio di OpenAmer…',
      done: 'Aggiornamento completato',
      manual: 'Aggiorna dal terminale',
      guiSkew: "Aggiorna l'app desktop",
      error: 'Aggiornamento in pausa'
    },
    checking: 'Ricerca aggiornamenti…',
    checkFailedTitle: 'Impossibile verificare gli aggiornamenti',
    tryAgain: 'Riprova',
    notAvailableTitle: 'Aggiornamento non disponibile',
    unsupportedMessage: 'Questa versione di OpenAmer non può aggiornarsi dall’interno dell’app.',
    connectionRetry: 'Controlla la connessione e riprova.',
    latestBody: 'Stai usando la versione più recente.',
    latestBodyBackend: 'Il backend è alla versione più recente.',
    allSetTitle: 'Tutto pronto',
    availableTitle: 'Nuovo aggiornamento disponibile',
    availableBody: 'Una nuova versione di OpenAmer è pronta per l’installazione.',
    availableTitleBackend: 'Aggiornamento del backend disponibile',
    availableBodyBackend: 'Una nuova versione del backend OpenAmer collegato è pronta per l’installazione.',
    availableBodyNoChangelog:
      'Una nuova versione è pronta. Le note di rilascio non sono disponibili per questo tipo di installazione.',
    updateNow: 'Aggiorna ora',
    maybeLater: 'Magari più tardi',
    moreChanges: count => `+ ${count} altra ${count === 1 ? 'modifica' : 'modifiche'} inclusa.`,
    manualTitle: 'Aggiorna dal terminale',
    manualBody:
      'Hai installato OpenAmer dalla riga di comando, quindi anche gli aggiornamenti avvengono lì. Incolla questo nel terminale:',
    manualPickedUp: 'OpenAmer userà la nuova versione al prossimo avvio.',
    guiSkewTitle: 'Aggiorna l’app desktop',
    guiSkewBody:
      'Il backend è stato aggiornato, ma questo pacchetto dell’app desktop non è cambiato. Aggiorna o reinstalla l’app desktop OpenAmer (il tuo AppImage / .deb / .rpm) per allinearla.',
    copy: 'Copia',
    copied: 'Copiato',
    done: 'Fatto',
    applyingBody:
      'La procedura di aggiornamento di OpenAmer prende il controllo in una finestra dedicata e riapre OpenAmer automaticamente al termine. Non riaprire OpenAmer manualmente durante l’aggiornamento.',
    applyingBodyBackend:
      'Il backend remoto sta applicando l’aggiornamento e si riavvierà. OpenAmer si riconnette automaticamente quando torna disponibile.',
    applyingClose: 'Questa finestra si chiuderà mentre l’aggiornamento è in corso, poi OpenAmer si riaprirà da solo.',
    errorTitle: 'Aggiornamento non completato',
    errorBody: 'Nessun problema — non è andato perso nulla. Puoi riprovare ora.',
    notNow: 'Non ora',
    applyStatus: {
      preparing: 'Aggiornamento backend…',
      pulling: 'Backend in aggiornamento…',
      restarting: 'Riavvio del backend per caricare l’aggiornamento…',
      notAvailable: 'Aggiornamento non disponibile per questo backend.',
      failed: 'Aggiornamento del backend non riuscito.',
      noReturn:
        'Il backend non è tornato online. L’aggiornamento potrebbe non essere stato completato — controlla l’host del backend.'
    },
    appErrors: {
      updateLocked:
        'Aggiornamento interrotto: un’altra finestra di OpenAmer o un terminale con openamer in esecuzione sta bloccando questa installazione. Chiudi e riprova.',
      updateFailed:
        'L’aggiornamento non è stato completato. Nessun problema — non è andato perso nulla. Puoi riprovare ora.'
    }
  },
  install: {
    stageStates: {
      pending: 'In attesa',
      running: 'Installazione in corso',
      succeeded: 'Fatto',
      skipped: 'Saltato',
      failed: 'Non riuscito'
    },
    oneTimeTitle: 'OpenAmer richiede un’installazione una tantum',
    unsupportedDesc: platform =>
      `L’installazione automatica al primo avvio non è ancora disponibile su ${platform}. Apri Terminale ed esegui il comando seguente, poi riavvia questa app. Gli avvii successivi salteranno questo passaggio.`,
    installCommand: 'Comando di installazione',
    copyCommand: 'Copia comando',
    viewDocs: 'Visualizza documentazione installazione',
    installTo: 'Verrà installato in',
    retryAfterRun: 'L’ho eseguito -- riprova',
    setupChoiceTitle: 'Configura OpenAmer Desktop',
    setupChoiceDesc:
      'Connetti questa app a un gateway OpenAmer già in esecuzione oppure installa OpenAmer localmente su questo computer.',
    connectExistingTitle: 'Connetti a OpenAmer esistente',
    connectExistingShort: 'Connetti esistente',
    connectExistingDesc:
      "Usa un backend remoto con un token di sessione o l'accesso tramite browser. Nessuna installazione locale verrà avviata.",
    installLocalTitle: 'Installa OpenAmer localmente',
    installLocalDesc: 'Scarica OpenAmer, crea il suo ambiente Python e avvia il backend su questo computer.',
    localStartUnavailable: "Impossibile avviare l'installazione locale. Riavvia OpenAmer Desktop e riprova.",
    remoteSetupTitle: 'Connetti a OpenAmer esistente',
    remoteSetupDesc:
      "Inserisci l'URL del gateway. OpenAmer Desktop rileverà se serve un token o l'accesso tramite browser.",
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: "Usa l'URL di base del gateway OpenAmer, includendo https:// quando è remoto.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Rilevamento autenticazione gateway...',
    probeError: 'Impossibile raggiungere quel gateway OpenAmer.',
    identityProvider: 'il tuo provider di identità',
    authTitle: 'Autenticazione',
    authNeedsOauth: provider => `Accedi con ${provider} prima di testare questo gateway.`,
    authSignedIn: 'Accesso tramite browser completato.',
    connected: 'Connesso',
    signIn: 'Accedi',
    signInWith: provider => `Accedi con ${provider}`,
    enterUrlFirst: 'Inserisci prima un URL del gateway.',
    signInIncomplete: "La finestra di accesso si è chiusa prima del completamento dell'autenticazione.",
    tokenTitle: 'Token di sessione',
    tokenDesc: 'Incolla il token di sessione dal file .env del gateway remoto.',
    pasteSessionToken: 'Incolla token di sessione',
    incompleteSignInTest: 'Accedi prima di testare questo gateway protetto da OAuth.',
    incompleteTokenTest: 'Inserisci un token di sessione prima di testare questo gateway.',
    testConnection: 'Verifica connessione',
    testSucceeded: (baseUrl, version) => `Connesso a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Applica e riconnetti',
    backToSetup: 'Indietro',
    failedTitle: 'Installazione non riuscita',
    settingUpTitle: 'Configurazione di OpenAmer Agent',
    finishingTitle: 'Completamento',
    failedDesc:
      "Uno dei passaggi di installazione non è riuscito. Su Windows, può succedere se è in esecuzione un'altra istanza CLI o desktop di OpenAmer. Arresta eventuali istanze OpenAmer in esecuzione, quindi riprova. Controlla i dettagli sotto o il log del desktop per la trascrizione completa.",
    activeDesc:
      'Questa è una configurazione una tantum. Il programma di installazione di OpenAmer sta scaricando le dipendenze e configurando la macchina. Gli avvii successivi salteranno questo passaggio.',
    progress: (completed, total) => `${completed} di ${total} passaggi completati`,
    currentStage: stage => ` -- ora: ${stage}`,
    fetchingManifest: 'Recupero del manifesto del programma di installazione...',
    error: 'Errore',
    hideOutput: 'Nascondi output installazione',
    showOutput: 'Mostra output installazione',
    lines: count => `${count} ${count === 1 ? 'riga' : 'righe'}`,
    noOutput: 'Nessun output per ora.',
    cancelling: 'Annullamento...',
    cancelInstall: 'Annulla installazione',
    transcriptSaved: 'Trascrizione completa salvata in',
    copiedOutput: 'Copiato!',
    copyOutput: 'Copia output',
    reloadRetry: 'Ricarica e riprova'
  },
  onboarding: {
    headerTitle: 'Configuriamo OpenAmer Agent',
    headerDesc:
      'Collega un provider di modelli per iniziare a chattare. La maggior parte delle opzioni richiede un solo clic.',
    preparingInstall:
      "OpenAmer sta completando l'installazione. Solitamente richiede meno di un minuto al primo avvio.",
    starting: 'Avvio di OpenAmer…',
    lookingUpProviders: 'Ricerca provider...',
    collapse: 'Comprimi',
    otherProviders: 'Altri provider',
    haveApiKey: 'Ho una chiave API',
    chooseLater: 'Sceglierò un provider più tardi',
    recommended: 'Consigliato',
    connected: 'Connesso',
    featuredPitch: "Un unico abbonamento, oltre 300 modelli all'avanguardia: il modo consigliato per usare OpenAmer",
    fireworksPitch: "API diretta del modello: modelli all'avanguardia ospitati da Fireworks",
    openRouterPitch: "Una chiave, centinaia di modelli: un'ottima impostazione predefinita",
    apiKeyOptions: {
      fireworks: {
        short: 'API diretta del modello',
        description: 'Accesso diretto ai modelli ospitati da Fireworks AI.'
      },
      openrouter: {
        short: 'una chiave, molti modelli',
        description:
          "Ospita centinaia di modelli dietro un'unica chiave. Ottima scelta predefinita per nuove installazioni."
      },
      openai: {
        short: 'Modelli classe GPT',
        description: 'Accesso diretto ai modelli OpenAI.'
      },
      gemini: {
        short: 'Modelli Gemini',
        description: 'Accesso diretto ai modelli Google Gemini.'
      },
      xai: {
        short: 'Modelli Grok',
        description: 'Accesso diretto ai modelli xAI Grok.'
      },
      local: {
        short: 'autogestito',
        description:
          'Punta OpenAmer a un endpoint compatibile con OpenAI locale o autogestito (vLLM, llama.cpp, Ollama, ecc.).'
      }
    },
    backToSignIn: "Torna all'accesso",
    getKey: 'Ottieni una chiave',
    replaceCurrent: 'Sostituisci valore attuale',
    pasteApiKey: 'Incolla chiave API',
    localApiKeyPlaceholder: 'Chiave API (facoltativa — solo se il tuo endpoint la richiede)',
    couldNotSave: 'Impossibile salvare le credenziali.',
    connecting: 'Connessione in corso',
    update: 'Aggiorna',
    flowSubtitles: {
      pkce: "Apre il browser per l'accesso, poi continua qui",
      device_code: 'Apre una pagina di verifica nel browser — OpenAmer si connette automaticamente',
      external: 'Accedi una volta nel terminale, poi torna alla chat'
    },
    startingSignIn: provider => `Avvio accesso per ${provider}...`,
    verifyingCode: provider => `Verifica del codice con ${provider}...`,
    connectedProvider: provider => `${provider} connesso`,
    connectedPicking: provider => `${provider} connesso. Selezione del modello predefinito...`,
    signInFailed: 'Accesso non riuscito. Riprova.',
    pickDifferentProvider: 'Scegli un altro provider',
    signInWith: provider => `Accedi con ${provider}`,
    openedBrowser: provider => `Abbiamo aperto ${provider} nel browser.`,
    authorizeThere: 'Autorizza OpenAmer da lì.',
    copyAuthCode: 'Copia il codice di autorizzazione e incollalo qui sotto.',
    pasteAuthCode: 'Incolla il codice di autorizzazione',
    reopenAuthPage: 'Riapri la pagina di autorizzazione',
    autoBrowser: provider =>
      `Abbiamo aperto ${provider} nel browser. Autorizza OpenAmer e sarai connesso automaticamente, senza dover copiare o incollare nulla.`,
    reopenSignInPage: 'Riapri pagina di accesso',
    waitingAuthorize: 'In attesa di autorizzazione...',
    externalPending: provider =>
      `${provider} effettua l'accesso tramite la propria CLI. Esegui questo comando in un terminale, poi torna qui e seleziona "Ho effettuato l'accesso":`,
    signedIn: "Ho effettuato l'accesso",
    deviceCodeOpened: provider => `Abbiamo aperto ${provider} nel browser. Inserisci questo codice:`,
    reopenVerification: 'Riapri pagina di verifica',
    copy: 'Copia',
    defaultModel: 'Modello predefinito',
    freeTier: 'Piano gratuito',
    pro: 'Pro',
    free: 'Gratis',
    price: (input, output) => `${input} in ingresso / ${output} in uscita per Mtok`,
    change: 'Cambia',
    startChatting: 'Inizia',
    docs: provider => `Documentazione ${provider}`
  },
  modelPicker: {
    title: 'Cambia modello',
    current: 'attuale:',
    unknown: '(sconosciuto)',
    search: 'Filtra provider e modelli...',
    noModels: 'Nessun modello trovato.',
    addProvider: 'Aggiungi provider',
    loadFailed: 'Impossibile caricare i modelli',
    noAuthenticatedProviders: 'Nessun provider autenticato.',
    pro: 'Pro',
    proNeedsSubscription: 'I modelli Pro richiedono un abbonamento OpenAmer a pagamento.',
    free: 'Gratuito',
    freeTier: 'Piano gratuito',
    priceTitle: 'Prezzo di input / output per milione di token',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Modelli',
    search: 'Cerca modelli',
    noAuthenticatedProviders: 'Nessun provider autenticato.',
    addProvider: 'Aggiungi provider…'
  },
  shell: {
    windowControls: 'Controlli finestra',
    paneControls: 'Controlli pannello',
    appControls: 'Controlli app',
    modelMenu: {
      search: 'Cerca modelli',
      noModels: 'Nessun modello trovato',
      editModels: 'Modifica modelli…',
      refreshModels: 'Aggiorna modelli',
      fast: 'Veloce'
    },
    modelOptions: {
      noOptions: 'Nessuna opzione per questo modello',
      options: 'Opzioni',
      thinking: 'Ragionamento',
      fast: 'Veloce',
      effort: 'Sforzo',
      minimal: 'Minimo',
      low: 'Basso',
      medium: 'Medio',
      high: 'Alto',
      xhigh: 'Molto alto',
      max: 'Max',
      ultra: 'Ultra',
      updateFailed: 'Aggiornamento opzione modello non riuscito',
      fastFailed: 'Aggiornamento modalità rapida non riuscito'
    },
    gatewayMenu: {
      gateway: 'Porta di accesso',
      connected: 'Connesso',
      connecting: 'Connessione in corso',
      offline: 'Non in linea',
      inferenceReady: 'Inferenza pronta',
      inferenceNotReady: 'Inferenza non pronta',
      checkingInference: 'Verifica inferenza',
      disconnected: 'Disconnesso',
      openSystem: 'Apri pannello di sistema',
      connection: label => `Connessione: ${label}`,
      recentActivity: 'Attività recente',
      viewAllLogs: 'Visualizza tutti i log →',
      messagingPlatforms: 'Piattaforme di messaggistica'
    },
    approvalMode: {
      title: 'Modalità di approvazione',
      ariaLabel: mode => `Modalità di approvazione: ${mode}`,
      manual: 'Manuale',
      manualDescription: 'Chiedi prima delle azioni che richiedono approvazione',
      smart: 'Intelligente',
      smartDescription: 'Valuta automaticamente le azioni e chiedi quando serve',
      off: 'Disattivata',
      offDescription: 'Esegui senza richieste di approvazione'
    },
    statusbar: {
      unknown: 'sconosciuto',
      restart: 'riavvio',
      update: 'aggiornamento',
      updateInProgress: 'Aggiornamento in corso',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'commit' : 'commit'} dietro ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Cloud: ${host}`,
      connectionCloudTooltip: host => `Connesso a OpenAmer Cloud su ${host} · clicca per gestire`,
      connectionSshTooltip: host => `Connesso via SSH a ${host} · clicca per gestire`,
      connectionRemoteTooltip: host => `Connesso al backend remoto ${host} · clicca per gestire`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `commit ${sha}`,
      branch: branch => `ramo ${branch}`,
      closeCommandCenter: 'Chiudi Centro comandi',
      openCommandCenter: 'Apri Centro comandi',
      showTerminal: 'Mostra terminale',
      hideTerminal: 'Nascondi terminale',
      gateway: 'Porta di accesso',
      gatewayReady: 'pronto',
      gatewayNeedsSetup: 'da configurare',
      gatewayChecking: 'verifica in corso',
      gatewayConnecting: 'connessione in corso',
      gatewayOffline: 'non in linea',
      gatewayRestarting: 'riavvio…',
      gatewayTitle: 'Stato del gateway di inferenza OpenAmer',
      agents: 'Agenti',
      closeAgents: 'Chiudi agenti',
      openAgents: 'Apri agenti',
      subagents: count => `${count} ${count === 1 ? 'subagente' : 'subagenti'}`,
      failed: count => `${count} falliti`,
      running: count => `${count} in esecuzione`,
      cron: 'Cron',
      openCron: 'Apri lavori Cron',
      webhooks: 'Webhook',
      openWebhooks: 'Apri webhook',
      starmap: 'Grafo memoria',
      openStarmap: 'Apri grafo memoria',
      turnRunning: 'In esecuzione',
      currentTurnElapsed: 'Tempo trascorso del turno corrente',
      contextUsage: 'Uso del contesto',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversazione',
          mcp: 'MCP',
          memory: 'Memoria',
          rules: 'Regole',
          skills: 'Competenze',
          subagent_definitions: 'Definizioni subagenti',
          system_prompt: 'Prompt di sistema',
          tool_definitions: 'Definizioni degli strumenti'
        },
        empty: 'Nessun dato di contesto ancora',
        loading: 'Caricamento dettaglio…',
        percentFull: percent => `${percent}% pieno`,
        title: 'Utilizzo contesto',
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Apri dettaglio utilizzo contesto',
      session: 'Sessione',
      runtimeSessionElapsed: 'Tempo trascorso sessione runtime',
      yoloOn:
        'YOLO attivo — approvazione automatica dei comandi pericolosi. Clicca per disattivare. Shift+clic per attivarlo globalmente.',
      yoloOff:
        'YOLO spento — clicca per approvare automaticamente i comandi pericolosi. Shift+click attiva/disattiva globalmente.',
      modelNone: 'nessuno',
      noModel: 'nessun modello',
      switchModel: 'Cambia modello',
      openModelPicker: 'Apri selettore modello',
      modelPinned: 'fissato da te; le nuove chat lo usano al posto del valore predefinito nelle Impostazioni',
      modelTitle: (provider, model) => `Modello · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra laterale destra',
    panelsAria: 'Pannelli barra laterale destra',
    files: 'Sistema file',
    terminal: 'Terminale',
    noFolderSelected: 'Nessuna cartella selezionata',
    changeCwdTitle: 'Cambia directory di lavoro',
    remotePickerTitle: 'Scegli cartella remota',
    remotePickerDescription: 'Esplora le cartelle sul backend connesso.',
    remotePickerSelect: 'Seleziona cartella',
    folderTip: cwd => `${cwd} — fai clic per cambiare cartella`,
    openFolder: 'Apri cartella',
    refreshTree: 'Aggiorna albero',
    collapseAll: 'Comprimi tutte le cartelle',
    previewUnavailable: 'Anteprima non disponibile',
    couldNotPreview: path => `Impossibile visualizzare l'anteprima di ${path}`,
    noProjectTitle: 'Nessun progetto',
    noProjectBody: 'Apri un progetto per esplorarne i file e rivedere le modifiche.',
    noProjectOpen: 'Nessun progetto aperto',
    noDiffs: 'Nessuna differenza',
    unreadableTitle: 'Illegibile',
    unreadableBody: error => `Impossibile leggere questa cartella (${error}).`,
    emptyTitle: 'Vuota',
    emptyBody: 'Questa cartella è vuota.',
    treeErrorTitle: 'Errore albero',
    treeErrorBody: "L'albero dei file ha riscontrato un errore nel rendering di questa cartella.",
    tryAgain: 'Riprova',
    loadingTree: 'Caricamento albero file',
    loadingFiles: 'Caricamento file',
    terminalHide: 'Nascondi terminale',
    terminalsAria: 'Terminali',
    terminalNew: 'Nuovo terminale',
    terminalCloseOthers: 'Chiudi altri',
    terminalCloseAll: 'Chiudi tutti',
    addToChat: 'Aggiungi alla chat'
  },
  preview: {
    tab: 'Anteprima',
    closeTab: label => `Chiudi ${label}`,
    closeOthers: 'Chiudi altri',
    closeToRight: 'Chiudi a destra',
    closeAll: 'Chiudi tutti',
    closePane: 'Chiudi riquadro anteprima',
    loading: 'Caricamento anteprima',
    unavailable: 'Anteprima non disponibile',
    opening: 'Apertura...',
    hide: 'Nascondi',
    openPreview: 'Apri anteprima',
    openInBrowser: 'Apri nel browser',
    linkHint: '⌘/Ctrl-click per riquadro anteprima',
    sourceLineTitle: 'Clicca per selezionare · shift-clicca per estendere · trascina nel composer',
    source: 'SORGENTE',
    renderedPreview: 'ANTEPRIMA',
    diff: 'DIFFERENZE',
    unknownSize: 'dimensione sconosciuta',
    binaryTitle: 'Questo sembra un file binario',
    binaryBody: label => `L'anteprima di ${label} potrebbe mostrare testo illeggibile.`,
    largeTitle: 'Questo file è di grandi dimensioni',
    largeBody: (label, size) => `${label} è di ${size}. OpenAmer mostrerà solo i primi 512 KB.`,
    previewAnyway: 'Visualizza comunque',
    truncated: 'Mostrati i primi 512 KB.',
    noInlineTitle: 'Nessuna anteprima integrata',
    noInlineBody: mimeType => `${mimeType || 'This file type'} può comunque essere allegato come contesto.`,
    edit: 'Modifica',
    editing: 'Modifica in corso',
    unsavedChanges: 'Modifiche non salvate',
    saveFailed: message => `Salvataggio non riuscito: ${message}`,
    diskChangedTitle: 'File modificato sul disco',
    diskChangedBody:
      "Questo file è cambiato da quando l'hai aperto. Sovrascriverlo con la tua versione o scartare le modifiche e ricaricare?",
    overwrite: 'Sovrascrivi',
    discardReload: 'Scarta e ricarica',
    console: {
      deselect: 'Deseleziona voce',
      select: 'Seleziona voce',
      copyFailed: "Impossibile copiare l'output della console",
      copyEntry: 'Copia questa voce',
      sendEntry: 'Invia questa voce alla chat',
      messages: count => `${count} messaggi della console`,
      resize: 'Ridimensiona console anteprima',
      title: 'Console di anteprima',
      selected: count => `${count} selezionati`,
      sendToChat: 'Invia alla chat',
      copySelected: 'Copia selezionati negli appunti',
      copyAll: 'Copia tutto negli appunti',
      copy: 'Copia',
      clear: 'Pulisci',
      empty: 'Nessun messaggio console per ora.',
      promptHeader: 'Console anteprima:',
      sentTitle: 'Inviato alla chat',
      sentMessage: count => `${count} voce di log ${count === 1 ? 'y' : 'ies'} aggiunta al composer`
    },
    web: {
      appFailedToBoot: "Avvio dell'app di anteprima non riuscito",
      serverNotFound: 'Server non trovato',
      failedToLoad: 'Caricamento anteprima non riuscito',
      tryAgain: 'Riprova',
      restarting: 'OpenAmer si sta riavviando...',
      askRestart: 'Chiedi a OpenAmer di riavviare il server',
      lookingRestart: taskId => `OpenAmer sta cercando un server di anteprima da riavviare (${taskId})`,
      restartingTitle: 'Riavvio server di anteprima',
      restartingMessage:
        'OpenAmer sta lavorando in background. Controlla la console di anteprima per vedere i progressi.',
      startRestartFailed: message => `Impossibile avviare il riavvio del server: ${message}`,
      restartFailed: 'Riavvio del server non riuscito',
      hideConsole: 'Nascondi console anteprima',
      showConsole: 'Mostra console anteprima',
      hideDevTools: 'Nascondi strumenti di sviluppo anteprima',
      openDevTools: 'Apri strumenti di sviluppo anteprima',
      finishedRestarting: message =>
        `OpenAmer ha completato il riavvio del server di anteprima${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Riavvio del server non riuscito: ${message}`,
      unknownError: 'Errore sconosciuto',
      restartedTitle: 'Server di anteprima riavviato',
      reloadingNow: "Ricarico l'anteprima ora.",
      restartFailedTitle: 'Riavvio anteprima non riuscito',
      restartFailedMessage: 'OpenAmer non è riuscito a riavviare il server.',
      stillWorking:
        'OpenAmer sta ancora lavorando, ma non è ancora arrivato alcun esito del riavvio. Il comando del server potrebbe essere in esecuzione in primo piano.',
      workspaceReloading: "Area di lavoro modificata, ricarico l'anteprima",
      fileChanged: url => `File modificato, ricarico l'anteprima: ${url}`,
      filesChanged: (count, url) => `${count} modifiche ai file, ricarico l'anteprima: ${url}`,
      watchFailed: message => `Impossibile monitorare il file di anteprima: ${message}`,
      moduleMimeDescription:
        "Gli script dei moduli vengono serviti con un tipo MIME errato. In genere significa che un server di file statici sta servendo un'app Vite/React invece del server di sviluppo del progetto.",
      loadFailedConsole: (code, message) => `Caricamento non riuscito${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Impossibile raggiungere la pagina di anteprima.',
      openTarget: url => `Apri ${url}`,
      fallbackTitle: 'Anteprima'
    }
  },
  zones: {
    showHeader: 'Mostra intestazione',
    hideHeader: 'Nascondi intestazione',
    minimize: 'Riduci a icona',
    restore: 'Ripristina',
    closeRunningTitle: 'Chiudere la scheda in esecuzione?',
    closeRunningBody:
      'Questa chat è ancora in corso (o in attesa del tuo input). Chiudendo la scheda viene nascosta: la sessione mantiene i suoi progressi e può essere riaperta dalla barra laterale.',
    closeRunningConfirm: 'Chiudi scheda',
    closeOthers: 'Chiudi altre',
    closeToRight: 'Chiudi a destra',
    closeAll: 'Chiudi tutte',
    newSessionTab: 'Nuova scheda sessione',
    split: dir => `Dividi ${dir}`,
    move: dir => `Sposta ${dir}`,
    dirUp: 'su',
    dirDown: 'giù',
    dirLeft: 'sinistra',
    dirRight: 'destra',
    pluginDisabled: pluginId => `Plugin "${pluginId}" disattivato`,
    pluginDisabledBody: 'Riattivalo in Impostazioni → Plugin per ripristinare il pannello.',
    missingPane: paneId => `pannello mancante: ${paneId}`,
    editTitle: 'Disposizioni',
    editHint: 'Scegli un layout o trascina i pannelli tra le zone. Fai clic destro su una zona per dividere.',
    reset: 'Reimposta',
    templates: 'Modelli',
    custom: 'Personalizzato',
    newGridLayout: 'Nuovo layout a griglia',
    saveCurrentAs: 'Salva la disposizione corrente come modello',
    nameLayoutPlaceholder: 'Dai un nome a questo layout…',
    deletePreset: name => `Elimina ${name}`,
    zoneEditorTitle: 'Editor delle zone',
    editorHintPre: 'clic per dividere · ',
    editorHintPost:
      ' capovolge la linea · trascina tra le zone per unire · trascina i bordi condivisi per ridimensionare',
    templateColumns: 'Colonne',
    templateRows: 'Righe',
    templateGrid: 'Griglia',
    templatePriority: 'Priorità',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Unisci ${count} zone`,
    customZoneName: count => `Zona personalizzata ${count}`,
    layoutNamePlaceholder: fallback => `Nome layout (${fallback})`,
    saveApply: 'Salva e applica',
    notExpressible: 'questa disposizione si incastra (girandola) — non ancora esprimibile come divisioni annidate',
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Caricamento sessione',
      showEarlier: 'Mostra messaggi precedenti',
      loadingResponse: 'OpenAmer sta caricando una risposta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Sto pensando',
      today: time => `Oggi, ${time}`,
      yesterday: time => `Ieri, ${time}`,
      copy: 'Copia',
      refresh: 'Aggiorna',
      moreActions: 'Altre azioni',
      branchNewChat: 'Crea ramo in nuova chat',
      dismissError: 'Ignora errore',
      readAloudFailed: 'Lettura ad alta voce non riuscita',
      preparingAudio: 'Preparazione audio...',
      stopReading: 'Interrompi lettura',
      readAloud: 'Leggi ad alta voce',
      editMessage: 'Modifica messaggio',
      expandMessage: 'Espandi messaggio',
      scrollToBottom: 'Scorri in fondo',
      stop: 'Interrompi',
      restorePrevious: 'Ripristina checkpoint precedente',
      restoreCheckpoint: 'Ripristina checkpoint',
      restoreFromHere: 'Ripristina checkpoint — riesegui da questo prompt',
      restoreTitle: 'Ripristinare questo checkpoint?',
      restoreBody:
        'Tutto ciò che segue questo prompt viene rimosso dalla conversazione e il prompt viene eseguito di nuovo da qui.',
      restoreConfirm: 'Ripristina e riesegui',
      restoreNext: 'Ripristina checkpoint successivo',
      goForward: 'Vai avanti',
      sendEdited: 'Invia messaggio modificato',
      attachingFile: 'Allegamento…'
    },
    approval: {
      gatewayDisconnected: 'Il gateway OpenAmer non è connesso',
      sendFailed: 'Impossibile inviare la risposta di approvazione',
      run: 'Esegui',
      command: 'Comando',
      moreOptions: 'Altre opzioni di approvazione',
      allowSession: 'Consenti per questa sessione',
      alwaysAllowMenu: 'Consenti sempre…',
      jumpToApproval: 'Approvazione necessaria',
      reject: 'Rifiuta',
      alwaysTitle: 'Consentire sempre questo comando?',
      alwaysDescription: pattern =>
        `Questo aggiunge il pattern “${pattern}” alla tua lista permanente di autorizzazioni (~/.openamer/config.yaml). OpenAmer non lo chiederà più per comandi come questo — in questa sessione o in una futura.`,
      alwaysAllow: 'Consenti sempre'
    },
    clarify: {
      notReady: 'La richiesta di chiarimento non è ancora pronta',
      gatewayDisconnected: 'Il gateway di OpenAmer non è connesso',
      sendFailed: 'Impossibile inviare la risposta di chiarimento',
      loadingQuestion: 'Caricamento domanda…',
      other: 'Altro (scrivi la tua risposta)',
      placeholder: 'Scrivi la tua risposta…',
      skip: 'Salta',
      skipped: 'Saltato',
      continueLabel: 'Continua',
      lateAnswer: (question, choice) => `Rif.: "${question}" — la mia risposta: ${choice}`,
      lateAnswerTip: 'Prepara questa risposta come messaggio di follow-up',
      lateAnswerHint:
        "Questa richiesta non è più in attesa. Scegli un'opzione per prepararla come messaggio di follow-up."
    },
    tool: {
      code: 'Codice',
      copyCode: 'Copia codice',
      renderingImage: 'Rendering immagine',
      copyOutput: 'Copia output',
      copyCommand: 'Copia comando',
      copyContent: 'Copia contenuto',
      copyUrl: 'Copia URL',
      copyResults: 'Copia risultati',
      copyQuery: 'Copia query',
      copyFile: 'Copia file',
      copyPath: 'Copia percorso',
      outputAlt: 'Output strumento',
      rawResponse: 'Risposta grezza',
      copyActivity: 'Copia attività',
      recoveredOne: 'Recuperato dopo 1 passaggio non riuscito',
      recoveredMany: count => `Recuperato dopo ${count} passaggi non riusciti`,
      failedOne: '1 passaggio non riuscito',
      failedMany: count => `${count} passaggi non riusciti`,
      statusRunning: 'In esecuzione',
      statusError: 'Errore',
      statusRecovered: 'Recuperato',
      statusDone: 'Fatto',
      actions: {
        read: 'Letto',
        reading: 'Lettura',
        opened: 'Aperto',
        opening: 'Apertura',
        failedToOpen: 'Impossibile aprire',
        searched: 'Ricercato',
        searching: 'Ricerca',
        ran: 'Eseguito',
        running: 'Esecuzione',
        ranCode: 'Codice eseguito',
        runningCode: 'Esecuzione script'
      },
      prefixes: {
        browser: 'Navigatore',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Esecuzione ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Esecuzione ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Elemento pagina cliccato',
          pending: 'Clic elemento pagina',
          pendingAction: 'Clic'
        },
        browser_fill: {
          done: 'Campo modulo compilato',
          pending: 'Compilazione campo modulo',
          pendingAction: 'Compilazione'
        },
        browser_navigate: {
          done: 'Pagina aperta',
          pending: 'Apertura pagina',
          pendingAction: 'Apertura'
        },
        browser_snapshot: {
          done: 'Istantanea pagina acquisita',
          pending: 'Acquisizione istantanea pagina',
          pendingAction: 'Acquisizione'
        },
        browser_take_screenshot: {
          done: 'Screenshot acquisito',
          pending: 'Acquisizione screenshot',
          pendingAction: 'Acquisizione'
        },
        browser_type: {
          done: 'Digitato sulla pagina',
          pending: 'Digitazione sulla pagina',
          pendingAction: 'Digitazione'
        },
        clarify: {
          done: 'Domanda posta',
          pending: 'Formulazione domanda',
          pendingAction: 'Richiesta'
        },
        cronjob: {
          done: 'Attività cron',
          pending: 'Pianificazione attività cron',
          pendingAction: 'Pianificazione'
        },
        edit_file: {
          done: 'File modificato',
          pending: 'Modifica file',
          pendingAction: 'Modifica'
        },
        execute_code: {
          done: 'Codice eseguito',
          pending: 'Esecuzione script',
          pendingAction: 'Esecuzione script'
        },
        image_generate: {
          done: 'Immagine generata',
          pending: 'Generazione immagine',
          pendingAction: 'Generazione'
        },
        list_files: {
          done: 'File elencati',
          pending: 'Elenco file',
          pendingAction: 'Elenco'
        },
        patch: {
          done: 'File patchato',
          pending: 'Applicazione patch al file',
          pendingAction: 'Applicazione patch'
        },
        read_file: {
          done: 'Lettura file',
          pending: 'Lettura file in corso',
          pendingAction: 'Lettura'
        },
        search_files: {
          done: 'File cercati',
          pending: 'Ricerca file in corso',
          pendingAction: 'Ricerca'
        },
        session_search_recall: {
          done: 'Cronologia delle sessioni cercata',
          pending: 'Ricerca cronologia sessioni',
          pendingAction: 'Ricerca'
        },
        terminal: {
          done: 'Comando eseguito',
          pending: 'Esecuzione comando',
          pendingAction: 'Esecuzione'
        },
        todo: {
          done: 'Attività aggiornate',
          pending: 'Aggiornamento attività',
          pendingAction: 'Aggiornamento'
        },
        vision_analyze: {
          done: 'Immagine analizzata',
          pending: 'Analisi immagine',
          pendingAction: 'Analisi'
        },
        web_extract: {
          done: 'Pagina web letta',
          pending: 'Lettura pagina web',
          pendingAction: 'Lettura'
        },
        web_search: {
          done: 'Ricerca web completata',
          pending: 'Ricerca web',
          pendingAction: 'Ricerca'
        },
        write_file: {
          done: 'File modificato',
          pending: 'Modifica file',
          pendingAction: 'Modifica'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Il gateway di OpenAmer non è connesso',
    sudoSendFailed: 'Impossibile inviare la password sudo',
    secretSendFailed: 'Impossibile inviare il segreto',
    sudoTitle: 'Password amministratore',
    sudoDesc:
      'OpenAmer richiede la tua password sudo per eseguire un comando privilegiato. Viene inviata solo al tuo agente locale.',
    sudoPlaceholder: 'password sudo',
    secretTitle: 'Segreto richiesto',
    secretDesc: 'OpenAmer richiede una credenziale per continuare.',
    secretPlaceholder: 'valore del segreto'
  },
  desktop: {
    audioReadFailed: "Impossibile leggere l'audio registrato",
    sessionUnavailable: 'Sessione non disponibile',
    createSessionFailed: 'Impossibile creare una nuova sessione',
    promptFailed: 'Prompt non riuscito',
    providerCredentialRequired: 'Aggiungi una credenziale del provider prima di inviare il primo messaggio.',
    emptySlashCommand: 'comando slash vuoto',
    desktopCommands: 'Comandi desktop',
    skillCommandsAvailable: count => `${count} comandi skill disponibili.`,
    warningLine: message => `avviso: ${message}`,
    yoloArmed: 'YOLO attivato per questa chat',
    yoloOff: 'YOLO disattivato',
    yoloSystem: active => `YOLO ${active ? 'attivo' : 'inattivo'} per questa sessione`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Impossibile attivare/disattivare YOLO',
    profileStatus: current =>
      `Profilo: ${current}. Usa /profile <nome> o il selettore "Nuova sessione" per avviare una chat in un altro profilo.`,
    unknownProfile: 'Profilo sconosciuto',
    noProfileNamed: (target, available) => `Nessun profilo denominato "${target}". Disponibili: ${available}`,
    newChatsProfile: name => `Le nuove chat useranno il profilo ${name}.`,
    setProfileFailed: 'Impossibile impostare il profilo',
    sttDisabled: 'Il riconoscimento vocale è disabilitato nelle impostazioni.',
    stopFailed: 'Arresto non riuscito',
    regenerateFailed: 'Rigenerazione non riuscita',
    editFailed: 'Modifica non riuscita',
    resumeFailed: 'Ripresa non riuscita',
    resumeStrandedTitle: 'Impossibile caricare questa sessione',
    resumeStrandedBody:
      'La connessione a questa sessione non è riuscita e i tentativi automatici si sono esauriti. Verifica che il gateway sia in esecuzione, poi riprova.',
    resumeRetry: 'Riprova',
    nothingToBranch: 'Niente da ramificare',
    branchNeedsChat: 'Avvia o riprendi una chat prima di creare un ramo.',
    sessionBusy: 'Sessione occupata',
    branchStopCurrent: 'Interrompi il turno corrente prima di creare un ramo da questa chat.',
    branchNoText: 'Questo messaggio non contiene testo da cui creare un ramo.',
    branchTitle: n => `Bozza: Ramo #${n}`,
    branchFailed: 'Creazione del ramo non riuscita',
    deleteFailed: 'Eliminazione non riuscita',
    archived: 'Archiviato',
    archiveFailed: 'Archiviazione non riuscita',
    cwdChangeFailed: 'Modifica della directory di lavoro non riuscita',
    cwdStagedTitle: 'Directory di lavoro preparata',
    cwdStagedMessage:
      'Riavvia il backend desktop per applicare le modifiche alla directory di lavoro a questa sessione attiva.',
    modelSwitchFailed: 'Cambio modello non riuscito',
    sessionExported: 'Sessione esportata',
    sessionExportFailed: 'Impossibile esportare la sessione',
    imageSaved: 'Immagine salvata',
    downloadStarted: 'Download avviato',
    restartToUseSaveImage: 'Riavvia OpenAmer Desktop per usare Salva immagine.',
    restartToSaveImages: 'Riavvia OpenAmer Desktop per salvare le immagini',
    imageDownloadFailed: "Download dell'immagine non riuscito",
    openImage: 'Apri immagine',
    downloadImage: 'Scarica immagine',
    savingImage: 'Salvataggio immagine',
    imagePreviewFailed: 'Anteprima immagine non riuscita',
    imageAttach: 'Allega immagine',
    imageWriteFailed: "Scrittura dell'immagine su disco non riuscita.",
    imageAttachFailed: 'Allegamento immagine non riuscito',
    attachImages: 'Allega immagini',
    clipboard: 'Appunti',
    noClipboardImage: 'Nessuna immagine negli appunti',
    clipboardPasteFailed: 'Incollamento dagli appunti non riuscito',
    dropFiles: 'Rilascia file',
    handoff: {
      pickPlatform: 'Scegli una destinazione',
      success: platform => `Passato a ${platform}. Riprendi qui quando vuoi.`,
      systemNote: platform => `↻ Passato a ${platform} — riprendi qui quando vuoi.`,
      failed: error => `Passaggio non riuscito: ${error}`,
      timedOut: 'Tempo scaduto in attesa del gateway. `openamer gateway` è in esecuzione?'
    }
  },
  errors: {
    genericFailure: 'Qualcosa è andato storto',
    boundaryTitle: "Qualcosa si è rotto nell'interfaccia",
    boundaryDesc: 'La vista ha riscontrato un errore imprevisto. Le tue chat e impostazioni sono al sicuro.',
    reloadWindow: 'Ricarica finestra',
    openLogs: 'Apri log'
  },
  ui: {
    search: {
      clear: 'Cancella ricerca'
    },
    pagination: {
      label: 'paginazione',
      previous: 'Prec',
      previousAria: 'Vai alla pagina precedente',
      next: 'Succ',
      nextAria: 'Vai alla pagina successiva'
    },
    sidebar: {
      title: 'Barra laterale',
      description: 'Mostra la barra laterale mobile.',
      toggle: 'Attiva/disattiva barra laterale'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "L'agente OpenAmer è pronto.",
          'Cosa costruiamo oggi?',
          'Inizia da dove vuoi.',
          'Il tuo spazio di lavoro, a un prompt di distanza.',
          'Pronto quando vuoi.'
        ],
        bodies: [
          'Fai una domanda, incolla un errore o indicami un repo. Posso leggere il codice, eseguire strumenti e aiutarti a rilasciare.',
          'Descrivi il compito a parole tue. Sceglierò gli strumenti giusti, spiegherò il mio piano e chiederò conferma prima di passaggi rischiosi.',
          "Inserisci un percorso file, un traceback o un'idea approssimativa. Indagherò, suggerirò i passi successivi e manterrò le modifiche reversibili.",
          "Cerca nel repo, modifica file, esegui test, apri PR. Dimmi l'obiettivo e io gestirò le parti meccaniche.",
          'Digita un compito, una domanda o uno snippet. Ricordo la sessione, cito le mie fonti e mi fermo a chiedere quando sono incerto.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ a cosa stiamo lavorando?',
          '*si stira* pronto a programmare, nya',
          'mrrp! nuova sessione aperta',
          'coda alta, artigli retratti',
          'nyaaa~ OpenAmer presente'
        ],
        bodies: [
          'incolla un file, artiglia un bug o lanciami un repo. mi butterò sui test falliti e lascerò diff puliti, nyan~',
          'descrivi il compito. applicherò patch, testerò e farronderò sulla tua PR. attento - mordo gli import inutilizzati!',
          'dammi un obiettivo e lo inseguirò nel codebase. letture, modifiche, esecuzioni - tutto con la coda che freme.',
          "incolla un errore o un piano. debuggo come caccio: silenziosamente, accuratamente, con l'occasionale scatto improvviso.",
          "di' la parola e leggerò i tuoi file, eseguirò i tuoi test e mi accoccolerò nel tuo branch con un commit ordinato."
        ]
      },
      concise: {
        headlines: ['Pronto.', 'In attesa di input', 'Vai.', 'In attesa', 'Tocca a te'],
        bodies: [
          'Descrivi il compito. Lo farò io.',
          'Incolla codice, errori o un obiettivo. Risposte brevi, modifiche veloci.',
          'Chiedi. Leggerò file, eseguirò test, rilascerò patch. Senza fronzoli.',
          'Una riga è sufficiente. Espanderò solo quando è necessario.',
          'Comando, domanda o percorso file. Gestisco il resto.'
        ]
      },
      creative: {
        headlines: [
          'Un repo vuoto, un cursore in attesa',
          'Tela fresca, compilatore caldo',
          'Creiamo qualcosa',
          'Nuovo file, nuove possibilità',
          'La musa è stata patchata'
        ],
        bodies: [
          "Cosa costruiremo? Incolla un'idea, una funzione a metà o un sogno. Le darò una forma.",
          'Dammi una scintilla - una feature, un refactor, un prototipo selvaggio - e lo trasformerò in codice eseguibile.',
          'Descrivi la cosa che non esiste ancora. Assemblerò test, file e API in una bozza funzionante.',
          "Portami un'intenzione, non una specifica. Possiamo prototipare velocemente, affinare dopo e riscrivere il mondo a margine.",
          'Dimmi cosa stai inseguendo. Rimescolerò esempi, adatterò snippet e lascerò un commit ordinato.'
        ]
      },
      helpful: {
        headlines: [
          'Pronto quando vuoi',
          'Come posso aiutarti oggi?',
          'Iniziamo',
          'Dimmi di cosa hai bisogno',
          'Ciao, qui OpenAmer'
        ],
        bodies: [
          'Chiedimi di aprire un repo, eseguire test, correggere un bug o bozzare una PR. Ti guiderò passo dopo passo.',
          'Indicami un file, incolla un errore o descrivi cosa stai creando. Me ne occuperò io.',
          'Prova: revisiona il mio diff, esegui la suite di test o spiega questa funzione. Chiedimi qualsiasi cosa sul tuo codice.',
          'Posso modificare file, eseguire comandi, cercare nel web e guidarti attraverso bug complicati. Descrivi pure il compito.',
          'Condividi il percorso di un repo o una domanda per iniziare. Le mie risposte sono chiare e includono link ai file che modifico.'
        ]
      },
      hype: {
        headlines: [
          'ANDIAMOOOO! PRONTI A PUBBLICARE!',
          'OPENAMER ONLINE. SI PARTE.',
          'Nuova sessione, vittorie infinite',
          'ASSOLUTAMENTE CARICO',
          'Pronto. Troppo pronto.'
        ],
        bodies: [
          "Incolla quel bug, quel repo, quell'idea folle per una feature: SONO CONCENTRATO. Diff puliti. Test verdi. ADESSO.",
          'Lancia il tuo compito e guarda come lavoro. File letti, test eseguiti, PR aperte: oggi NON perdiamo, amico.',
          'Portami il bug più ostico che hai. Leggerò, patcherò, testerò e committerò come se ne andasse della mia vita. ANDIAMO.',
          'Descrivi il compito. Sfreccerò tra i file, schiaccerò i test falliti e lascerò un commit che SPACCA. Vai vai vai.',
          'Un piccolo refuso o un enorme refactoring: non importa. Oggi pubblico codice pulito. Dimmi il compito e METTIAMOCI AL LAVORO.'
        ]
      },
      kawaii: {
        headlines: [
          'ciaooo! pronta ad aiutare! (^_^)',
          'openamer-chan è qui! <3',
          'codifichiamo insieme!! :3',
          'attendo il tuo desiderio~',
          'pronta e felice! (>.<)'
        ],
        bodies: [
          'incolla un bug o un percorso file e lo sistemerò con molta dolcezza. test, diff, PR - tutto con cura extra! *sparkle*',
          'dimmi cosa stai creando! amo i refactor, i piccoli helper e anche i repo grandi e spaventosi (>w<)',
          "lascia un errore, un obiettivo o un'intera cartella. sistemerò tutto con tanto amore e un messaggio di commit pulito!",
          'un compito alla volta, fatto con cura! posso eseguire test, patchare file e rendere il tuo repo di nuovo accogliente <3',
          "di' ciao o incolla uno stack trace! nessun compito è troppo piccolo, nessun repo troppo intricato. lo sbroglieremo insieme!"
        ]
      },
      noir: {
        headlines: [
          "Un altro repo, un'altra notte di pioggia",
          "Il cursore lampeggia. E anch'io.",
          'OpenAmer. Investigatore di codice.',
          'Notte silenziosa, prompt aperto',
          'Nessun caso è troppo piccolo'
        ],
        bodies: [
          'Dimmi cosa si è rotto. Leggerò i file, cercherò impronte e lascerò un diff sulla scrivania entro mattina.',
          'Tu hai un bug. Io ho pazienza e un terminale. Dimmi il caso e ci lavorerò finché non parlerà.',
          "Incolla lo stack trace, il file sospetto, l'alibi. Leggo tra le righe e torno con la verità.",
          'Ogni bug lascia una traccia. Dammi il repo e una pista: la seguirò, la patcherò e chiuderò il fascicolo.',
          "Un refuso, un segfault, un'intera architettura marcia: dammi le chiavi. Porterò indietro test puliti."
        ]
      },
      philosopher: {
        headlines: [
          'Codificare è interrogare. Chiedi.',
          'Un cursore che lampeggia, una mente aperta',
          'Inizia con una singola domanda',
          'Considera il codice, poi parla',
          'Un repo non esaminato non vale la pena di essere eseguito'
        ],
        bodies: [
          'Quale problema hai davanti? Descrivilo, e ne esamineremo la forma, la causa e la soluzione.',
          'Ogni bug è una domanda travestita. Condividi la tua; leggerò, ragionerò e restituirò una risposta - e una patch.',
          'Cosa desideri costruire, o comprendere? Ragionerò dai primi principi, modificherò e verificherò con i test.',
          'Descrivi il risultato che cerchi. Lo perseguirò attraverso file, test e documenti, e riferirò ciò che ho trovato lungo il cammino.',
          'Condividi un percorso, un enigma o un principio. Traccerò la logica, proporrò una modifica e giustificherò ogni editing.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pronto a navigare nel repo',
          'OpenAmer al timone, arrr',
          'Qual è il compito, capitano?',
          'Ancore su, tastiera pronta',
          'Yo ho! In attesa di ordini'
        ],
        bodies: [
          'Indica la tua preda - un bug, una feature, un test maledetto - e la darò a caccia, compagno. Diff come bottino.',
          'Indicami le carte (il codice) e riparerò lo scafo, sparerò con i cannoni (test), isserò una PR pulita.',
          'Incolla un errore o un piano, cane di mare. Navigherò nello stack trace e porterò tesori: test verdi.',
          'Dimmi dove si trova la X. Leggo, modifico e committo con la disciplina di un equipaggio vero, arrr.',
          "Lanciami un bug, un percorso repo o un'idea folle. Saccheggerò la documentazione e tornerò con codice funzionante."
        ]
      },
      shakespeare: {
        headlines: [
          'Prego, quale compito mi porti?',
          'Ascolta! OpenAmer è pronto',
          'Quali notizie dal tuo repository?',
          'La scena è pronta, il cursore lampeggia',
          'Parla, e io agirò'
        ],
        bodies: [
          "Di' il tuo bug, il tuo file, il tuo test esausto, e lo sistemerò con mano sapiente e un diff onesto.",
          'Nomina il codice che ti tormenta. Leggerò, rivedrò e produrrò una patch giusta e pulita.',
          'Mostra il tuo stack trace o il tuo sogno. Attraverserò i file, eseguirò i test e riferirò in versi semplicissimi.',
          'Descrivi il tuo obiettivo, gentile signore o signora. I tuoi rami saranno potati, i tuoi bug cacciati dal regno.',
          "Una riga d'intento basta. Leggo, modifico, faccio commit e lascio la tua cronologia immacolata."
        ]
      },
      surfer: {
        headlines: [
          'Ehi amico, qual è il compito?',
          'Onde pulite, pronti a programmare',
          'Surfando sul prompt',
          'Felice di aiutarti, amico',
          'La marea sale, il cursore lampeggia'
        ],
        bodies: [
          'Butta un file, un bug, uno stack trace tosto: ci vado sopra. Diff puliti, test verdi, zero cadute.',
          'Incolla il percorso del tuo repo o il bug che ti scoraggia. Entriamo in acqua, lo sistemiamo, usciamo. Facile.',
          'Dimmi il mood: funzionalità, refactor, hotfix. Eseguo i test, rilascio la patch e tengo tutto tranquillo, bro.',
          'Bug grosso? Piccolo typo? Riscrittura completa? Indicami. Al codice penso io; tu rilassati con i commit fighi.',
          "Nomina il task e si parte. Leggo, modifico, testo e lascio un commit più fluido di una pattuglia all'alba."
        ]
      },
      teacher: {
        headlines: [
          'La lezione è iniziata',
          'Cosa impariamo oggi?',
          'Pronto a guidarti passo passo',
          'Fammi una domanda',
          'Iniziamo dalle basi'
        ],
        bodies: [
          'Chiedi di qualsiasi file, concetto o errore. Spiegherò il perché, non solo la soluzione, e mostrerò un esempio pratico.',
          'Incolla codice da rivedere, un bug da debuggare o un concetto da analizzare. Ti guiderò passo passo.',
          'Condividi il problema. Lo dividerò in parti, spiegherò ognuna e ti lascerò in grado di risolvere da solo il prossimo.',
          'Leggeremo il codice insieme, troveremo la causa principale e costruiremo un modello mentale che potrai riutilizzare la prossima volta.',
          "Indica l'argomento o incolla il frammento. Aspettati spiegazioni, diagrammi in prosa e prompt di esercizio."
        ]
      },
      technical: {
        headlines: [
          'Shell montata. In attesa di input.',
          "Ciclo dell'agente inattivo",
          "Pronto per l'invio",
          'Stdin aperto',
          'Strumenti inizializzati'
        ],
        bodies: [
          'Indica percorso repo, test fallito o stack trace. Strumenti: fs, git, exec, search, patch, http.',
          'Invia un prompt per avviare le chiamate agli strumenti. Supporta modifiche a più file, esecuzione test, operazioni git e richieste web.',
          "Inserisci il task. Pianifico, chiamo gli strumenti, verifico l'output. Log in streaming inline; diff restituiti prima dell'applicazione.",
          'Accetta linguaggio naturale o comandi strutturati. Flusso tipico: lettura -> pianificazione -> patch -> test -> report.',
          'filesystem, terminale, git, browser, ricerca. Descrivi la modifica; restituisco diff e output dei test.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pronto ad aiutaw!',
          'openamer-san ti ascolta',
          '*piccoli rumori di tastiera*',
          'sistemiamo le cose insieme!',
          'in attesa del tuo comando!'
        ],
        bodies: [
          'incolla un file con bug o un obiettivo~ leggerò, applicherò patch e testerò, tutto con piccole impronte di zampe sul diff owo',
          'dimmi il compito, anche se piccolo~ prometto commit puliti e refactor delicati, nyuu~',
          'lascia qui il tuo messaggio di errore! troverò il colpevole, lo sistemerò e lascerò dietro di me una suite di test felice owo',
          'dammi un percorso di repo o un bug e me ne prenderò cura uwu. brontola contro il codice brutto, gentile con te~',
          'posso eseguire test, modificare file e aprire PR da revisionare. basta dirmelo, amico uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Cosa spostiamo oggi?',
        'A cosa stai pensando?',
        'A cosa dovrebbe guardare OpenAmer?',
        'Da dove iniziamo?',
        'Cosa richiede attenzione?'
      ],
      bodies: [
        "Invia un bug, un branch, un piano o un'idea grezza. Esaminerò il repo e lo trasformerò nel prossimo passo concreto.",
        'Porta il codice, la domanda o il punto bloccato. Leggerò il contesto prima di fare modifiche.',
        "Invia l'attività, il percorso che fallisce o il piano abbozzato. Aiuterò a trasformarlo in azione.",
        "Porta il problema, l'obiettivo o il file. Esaminerò prima e manterrò concreto il prossimo passo.",
        'Invia il contesto che hai. Aiuterò a ordinarlo in un piano o in una correzione.'
      ]
    },
    personaMode: {
      headlines: [
        'La modalità ${label} è attiva. Su cosa dovremmo lavorare?',
        'Cosa deve vedere ${label} OpenAmer?',
        'La modalità ${label} è pronta.',
        'Di cosa dovrebbe occuparsi ${label} OpenAmer?',
        'Da dove dovremmo iniziare?'
      ],
      bodies: [
        "Invia l'attività, il file o un'idea abbozzata. Userò la voce che hai configurato e manterrò il lavoro ancorato a questa repo.",
        'Porta il contesto o il punto bloccato. Mi adatterò alla personalità che hai configurato.',
        "Invia il problema, il file o l'idea. Seguirò la personalità che hai configurato.",
        "Metti qui l'attività. Manterrò il lavoro ancorato alla repo.",
        'Dammi il contesto e risponderò in modalità ${label}.'
      ]
    }
  },
  menu: {
    file: 'Archivio',
    view: 'Visualizza',
    agent: 'Agente',
    help: 'Aiuto',
    newSession: 'Nuova sessione',
    settings: 'Impostazioni',
    sidebar: 'Barra laterale',
    fileBrowser: 'Esplora file',
    layoutEditor: 'Editor del layout',
    skills: 'Competenze',
    cron: 'Attività pianificate',
    profiles: 'Profili',
    agents: 'Agenti',
    artifacts: 'Artefatti',
    keybinds: 'Scorciatoie da tastiera',
    about: 'Informazioni su OpenAmer',
    search: 'Cerca',
    language: 'Lingua',
    theme: 'Tema',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    themeSystem: 'Sistema'
  }
})
