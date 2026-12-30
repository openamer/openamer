import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/el'

// el — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const el = defineLocale({
  common: {
    apply: 'Εφαρμογή',
    back: 'Πίσω',
    save: 'Αποθήκευση',
    saving: 'Αποθήκευση…',
    cancel: 'Άκυρο',
    change: 'Αλλαγή',
    choose: 'Επιλογή',
    clear: 'Καθαρισμός',
    close: 'Κλείσιμο',
    collapse: 'Σύμπτυξη',
    confirm: 'Επιβεβαίωση',
    connect: 'Σύνδεση',
    connecting: 'Σύνδεση…',
    continue: 'Συνέχεια',
    copied: 'Αντιγράφηκε',
    copy: 'Αντιγραφή',
    copyFailed: 'Η αντιγραφή απέτυχε',
    delete: 'Διαγραφή',
    docs: 'Τεκμηρίωση',
    done: 'Ολοκληρώθηκε',
    error: 'Σφάλμα',
    expand: 'Ανάπτυξη',
    failed: 'Απέτυχε',
    formatJson: 'Μορφοποίηση JSON',
    free: 'Δωρεάν',
    loading: 'Φόρτωση…',
    notSet: 'Δεν ορίστηκε',
    refresh: 'Ανανέωση',
    remove: 'Αφαίρεση',
    replace: 'Αντικατάσταση',
    retry: 'Δοκιμή ξανά',
    run: 'Εκτέλεση',
    send: 'Αποστολή',
    set: 'Ορισμός',
    skip: 'Παράλειψη',
    update: 'Ενημέρωση',
    tryHint: term => `Δοκιμάστε «${term}»`,
    on: 'Ενεργό',
    off: 'Ανενεργό'
  },
  fileMenu: {
    revealFinder: 'Εμφάνιση στο Finder',
    revealExplorer: 'Εμφάνιση στην Εξερεύνηση αρχείων',
    revealFileManager: 'Άνοιγμα φακέλου που περιέχει',
    revealInSidebar: 'Εμφάνιση στο δέντρο αρχείων',
    copyPath: 'Αντιγραφή διαδρομής',
    copyRelativePath: 'Αντιγραφή σχετικής διαδρομής',
    rename: 'Μετονομασία…',
    delete: 'Διαγραφή',
    renameTitle: 'Μετονομασία',
    renameLabel: 'Νέο όνομα',
    deleteTitle: name => `Διαγραφή ${name};`,
    deleteBody: 'Θα μεταφερθεί στα Απορρίμματα — μπορείτε να το επαναφέρετε από εκεί.',
    pathCopied: 'Η διαδρομή αντιγράφηκε'
  },
  boot: {
    ready: 'Το OpenAmer Desktop είναι έτοιμο',
    desktopBootFailedWithMessage: message => `Αποτυχία εκκίνησης desktop: ${message}`,
    steps: {
      connectingGateway: 'Σύνδεση με το gateway του desktop',
      loadingSettings: 'Φόρτωση ρυθμίσεων OpenAmer',
      loadingSessions: 'Φόρτωση πρόσφατων συνεδριών',
      startingDesktopConnection: 'Εκκίνηση σύνδεσης desktop',
      startingOpenAmerDesktop: 'Εκκίνηση OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Η διεργασία παρασκηνίου του OpenAmer τερματίστηκε.',
      backgroundExitedDuringStartup: 'Η διεργασία παρασκηνίου του OpenAmer τερματίστηκε κατά την εκκίνηση.',
      backendStopped: 'Το backend σταμάτησε',
      desktopBootFailed: 'Αποτυχία εκκίνησης desktop',
      gatewayConnectionLost: 'Χάθηκε η σύνδεση με το gateway',
      gatewaySignInRequired: 'Απαιτείται είσοδος στο gateway',
      ipcBridgeUnavailable: 'Η γέφυρα IPC του desktop δεν είναι διαθέσιμη.'
    },
    failure: {
      title: 'Δεν ήταν δυνατή η εκκίνηση του OpenAmer',
      description:
        'Το gateway παρασκηνίου δεν ξεκίνησε. Δοκιμάστε ένα από τα βήματα ανάκτησης παρακάτω. Τίποτα εδώ δεν διαγράφει τις συνομιλίες ή τις ρυθμίσεις σας.',
      remoteTitle: 'Απαιτείται είσοδος σε απομακρυσμένο gateway',
      remoteDescription:
        'Η συνεδρία σας στον απομακρυσμένο gateway έληξε. Συνδεθείτε ξανά για επανασύνδεση. Τίποτα εδώ δεν διαγράφει τις συνομιλίες ή τις ρυθμίσεις σας.',
      retry: 'Δοκιμή ξανά',
      repairInstall: 'Επιδιόρθωση εγκατάστασης',
      useLocalGateway: 'Χρήση τοπικού gateway',
      gatewaySettings: 'Ρυθμίσεις gateway',
      back: 'Πίσω',
      openLogs: 'Άνοιγμα αρχείων καταγραφής',
      repairHint:
        'Η επιδιόρθωση εκτελεί ξανά το πρόγραμμα εγκατάστασης και μπορεί να διαρκέσει λίγα λεπτά σε νέο υπολογιστή.',
      remoteSignInHint: signInLabel =>
        `Αποσυνδέει την αποθηκευμένη συνεδρία του απομακρυσμένου browser και μετά ανοίγει ${signInLabel}. Χρησιμοποιήστε «Χρήση τοπικού gateway» για επιστροφή στο ενσωματωμένο backend.`,
      signOutAndSignIn: 'Αποσύνδεση και είσοδος',
      remoteFailureHint: 'Ελέγξτε το URL και την είσοδο στις ρυθμίσεις gateway ή μεταβείτε σε τοπικό gateway.',
      hideRecentLogs: 'Απόκρυψη πρόσφατων αρχείων καταγραφής',
      showRecentLogs: 'Εμφάνιση πρόσφατων αρχείων καταγραφής',
      signedInTitle: 'Συνδεθήκατε',
      signedInMessage: 'Επανασύνδεση με τον απομακρυσμένο gateway…',
      signInIncompleteTitle: 'Η είσοδος δεν ολοκληρώθηκε',
      signInIncompleteMessage: 'Το παράθυρο εισόδου έκλεισε πριν ολοκληρωθεί η ταυτοποίηση.',
      signInFailed: 'Η είσοδος απέτυχε',
      signInToRemoteGateway: 'Είσοδος σε απομακρυσμένο gateway',
      signInWithProvider: provider => `Είσοδος με ${provider}`,
      identityProvider: 'ο πάροχος ταυτότητάς σας'
    }
  },
  notifications: {
    region: 'Ειδοποιήσεις',
    hide: 'Απόκρυψη',
    show: 'Εμφάνιση',
    more: count => `${count} περισσότερα ${count === 1 ? 'ειδοποίηση' : 'ειδοποιήσεις'}`,
    clearAll: 'Καθαρισμός όλων',
    dismiss: 'Απόρριψη ειδοποίησης',
    details: 'Λεπτομέρειες',
    copyDetail: 'Αντιγραφή λεπτομερειών',
    copyDetailFailed: 'Δεν ήταν δυνατή η αντιγραφή λεπτομερειών ειδοποίησης',
    backendOutOfDateTitle: 'Το backend είναι παλιό',
    backendOutOfDateMessage:
      'Το backend σας στο OpenAmer είναι παλαιότερο από αυτή την έκδοση desktop και ενδέχεται να μην λειτουργεί σωστά. Ενημερώστε το.',
    installMethodUnsupportedTitle: 'Μη υποστηριζόμενη μέθοδος εγκατάστασης',
    updateOpenAmer: 'Ενημέρωση OpenAmer',
    updateReadyTitle: 'Η ενημέρωση είναι έτοιμη',
    updateReadyMessage: count => `${count} νέα ${count === 1 ? 'αλλαγή' : 'αλλαγές'} διαθέσιμη.`,
    seeWhatsNew: 'Δείτε τι νέο υπάρχει',
    errors: {
      elevenLabsNeedsKey: 'Το ElevenLabs STT απαιτεί ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'Το ElevenLabs απέρριψε το κλειδί API (401).',
      gatewayAuthFailed: 'Αποτυχία ταυτοποίησης gateway — ελέγξτε το API_SERVER_KEY.',
      methodNotAllowed:
        'Το backend του desktop απέρριψε το αίτημα (405 Method Not Allowed). Δοκιμάστε επανεκκίνηση του OpenAmer Desktop.',
      microphonePermission: 'Η άδεια μικροφόνου απορρίφθηκε.',
      openaiRejectedApiKey: 'Το OpenAI απέρριψε το κλειδί API.',
      openaiRejectedApiKeyWithStatus: status => `Το OpenAI απέρριψε το κλειδί API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'Το OpenAI TTS απαιτεί VOICE_TOOLS_OPENAI_KEY ή OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Ρυθμίστε την αναγνώριση ομιλίας για χρήση φωνητικής λειτουργίας.',
      couldNotStartSession: 'Δεν ήταν δυνατή η εκκίνηση φωνητικής συνεδρίας',
      microphoneAccessDenied: 'Η πρόσβαση στο μικρόφονo απορρίφθηκε.',
      microphoneConstraintsUnsupported: 'Οι περιορισμοί μικροφόνου δεν υποστηρίζονται σε αυτή τη συσκευή.',
      microphoneFailed: 'Αποτυχία μικροφόνου',
      microphoneInUse: 'Το μικρόφονo χρησιμοποιείται ήδη από άλλη εφαρμογή.',
      microphonePermissionDenied: 'Η άδεια μικροφόνου απορρίφθηκε.',
      microphoneStartFailed: 'Δεν ήταν δυνατή η έναρξη εγγραφής μικροφόνου.',
      microphoneUnsupported: 'Αυτό το περιβάλλον δεν υποστηρίζει εγγραφή μικροφόνου.',
      noMicrophone: 'Δεν βρέθηκε μικρόφονo.',
      noSpeechDetected: 'Δεν εντοπίστηκε ομιλία',
      playbackFailed: 'Η αναπαραγωγή φωνής απέτυχε',
      recordingFailed: 'Η εγγραφή φωνής απέτυχε',
      transcriptionFailed: 'Η μετατροπή φωνής σε κείμενο απέτυχε',
      transcriptionUnavailable: 'Η μετατροπή φωνής σε κείμενο δεν είναι ακόμη διαθέσιμη.',
      tryRecordingAgain: 'Δοκιμάστε να ηχογραφήσετε ξανά.',
      unavailable: 'Η φωνή δεν είναι διαθέσιμη'
    },
    native: {
      approvalTitle: 'Απαιτείται έγκριση',
      approveAction: 'Έγκριση',
      rejectAction: 'Απόρριψη',
      inputTitle: 'Απαιτείται είσοδος',
      inputBody: 'Το OpenAmer περιμένει την απάντησή σας.',
      turnDoneTitle: 'Το OpenAmer ολοκλήρωσε',
      turnDoneBody: 'Η απάντηση είναι έτοιμη.',
      turnErrorTitle: 'Ο γύρος απέτυχε',
      backgroundDoneTitle: 'Η εργασία παρασκηνίου ολοκληρώθηκε',
      backgroundFailedTitle: 'Η εργασία παρασκηνίου απέτυχε',
      creditsTitle: 'Πιστώσεις'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ενεργή απόδοση μέσω λογισμικού — εντοπίστηκε απομακρυσμένη οθόνη (${reason}). Η επιτάχυνση GPU είναι απενεργοποιημένη για αποφυγή τρεμοπαίγματος.`
  },
  billingBlock: {
    titleOpenamer: 'Εξαντλήθηκαν οι πιστώσεις OpenAmer',
    titleProvider: provider => `Εξαντλήθηκαν οι πιστώσεις — ${provider}`,
    fallbackMessage: 'Ο λογαριασμός σας δεν έχει πιστώσεις. Προσθέστε πιστώσεις για να συνεχίσετε.',
    openBilling: 'Άνοιγμα χρέωσης',
    addCredits: 'Προσθήκη πιστώσεων',
    dismiss: 'Απόρριψη'
  },
  titlebar: {
    hideSidebar: 'Απόκρυψη πλευρικής γραμμής',
    showSidebar: 'Εμφάνιση πλευρικής γραμμής',
    search: 'Αναζήτηση',
    searchTitle: 'Αναζήτηση συνεδριών, προβολών και ενεργειών',
    swapSidebarSides: 'Εναλλαγή πλευράς πλευρικής γραμμής',
    swapSidebarSidesTitle: 'Εναλλαγή πλευρών συνεδριών και εξερευνητή αρχείων',
    hideRightSidebar: 'Απόκρυψη δεξιάς πλευρικής γραμμής',
    showRightSidebar: 'Εμφάνιση δεξιάς πλευρικής γραμμής',
    muteHaptics: 'Σίγαση απτικής ανάδρασης',
    unmuteHaptics: 'Ενεργοποίηση απτικής ανάδρασης',
    openSettings: 'Άνοιγμα ρυθμίσεων',
    openStarmap: 'Άνοιγμα γραφήματος μνήμης',
    openKeybinds: 'Συντομεύσεις πληκτρολογίου',
    layoutEditor: 'Επεξεργαστής διάταξης',
    layoutEditorTitle: 'Επεξεργαστής διάταξης — κλικ με ⌘ επαναφέρει τη διάταξη',
    minimize: 'Ελαχιστοποίηση',
    maximize: 'Μεγιστοποίηση',
    closeWindow: 'Κλείσιμο'
  },
  keybinds: {
    title: 'Συντομεύσεις πληκτρολογίου',
    subtitle: open => `Κάντε κλικ σε μια συντόμευση για αλλαγή ανάθεσης · ${open} ανοίγει ξανά αυτόν τον πίνακα.`,
    search: 'Αναζήτηση συντομεύσεων…',
    rebind: 'Αλλαγή ανάθεσης',
    reset: 'Επαναφορά προεπιλογής',
    resetAll: 'Επαναφορά όλων',
    pressKey: 'Πατήστε ένα πλήκτρο…',
    set: 'ορίστηκε',
    conflictWith: label => `Επίσης ανάθεση στο “${label}”`,
    categories: {
      composer: 'Συνθέτης',
      profiles: 'Προφίλ',
      session: 'Συνεδρία',
      navigation: 'Πλοήγηση',
      view: 'Προβολή'
    },
    actions: {
      'keybinds.openPanel': 'Άνοιγμα συντομεύσεων πληκτρολογίου',
      'nav.commandPalette': 'Άνοιγμα παλέτας εντολών',
      'nav.commandCenter': 'Άνοιγμα κέντρου εντολών',
      'nav.settings': 'Άνοιγμα ρυθμίσεων',
      'nav.profiles': 'Άνοιγμα προφίλ',
      'nav.skills': 'Άνοιγμα δεξιοτήτων',
      'nav.messaging': 'Άνοιγμα μηνυμάτων',
      'nav.artifacts': 'Άνοιγμα τεχνουργημάτων',
      'nav.cron': 'Άνοιγμα προγραμματισμένων εργασιών',
      'nav.agents': 'Άνοιγμα πρακτόρων',
      'session.new': 'Νέα συνεδρία',
      'session.newTab': 'Νέα καρτέλα συνεδρίας',
      'session.newWindow': 'Νέο παράθυρο',
      'session.next': 'Επόμενη συνεδρία',
      'session.prev': 'Προηγούμενη συνεδρία',
      'session.slot.1': 'Μετάβαση σε πρόσφατη συνεδρία 1',
      'session.slot.2': 'Μετάβαση σε πρόσφατη συνεδρία 2',
      'session.slot.3': 'Μετάβαση σε πρόσφατη συνεδρία 3',
      'session.slot.4': 'Μετάβαση σε πρόσφατη συνεδρία 4',
      'session.slot.5': 'Μετάβαση σε πρόσφατη συνεδρία 5',
      'session.slot.6': 'Μετάβαση σε πρόσφατη συνεδρία 6',
      'session.slot.7': 'Μετάβαση σε πρόσφατη συνεδρία 7',
      'session.slot.8': 'Μετάβαση σε πρόσφατη συνεδρία 8',
      'session.slot.9': 'Μετάβαση σε πρόσφατη συνεδρία 9',
      'session.focusSearch': 'Αναζήτηση συνεδριών',
      'session.togglePin': 'Καρφίτσωμα / αποκαρφίτσωμα τρέχουσας συνεδρίας',
      'workspace.newWorktree': 'Νέο worktree',
      'composer.focus': 'Εστίαση στον συνθέτη',
      'composer.modelPicker': 'Άνοιγμα επιλογέα μοντέλου',
      'composer.voice': 'Έναρξη / διακοπή φωνητικής συνομιλίας',
      'view.toggleSidebar': 'Εναλλαγή πλευρικού μενού συνεδριών',
      'view.toggleRightSidebar': 'Εναλλαγή περιηγητή αρχείων',
      'view.toggleReview': 'Εναλλαγή πλαισίου αναθεώρησης',
      'view.showFiles': 'Εμφάνιση περιηγητή αρχείων',
      'view.showTerminal': 'Εναλλαγή τερματικού',
      'view.newTerminal': 'Νέο τερματικό',
      'view.nextTerminal': 'Επόμενο τερματικό',
      'view.prevTerminal': 'Προηγούμενο τερματικό',
      'view.closeTerminal': 'Κλείσιμο τερματικού',
      'view.terminalSelection': 'Αποστολή επιλογής τερματικού στον composer',
      'view.closeTab': 'Κλείσιμο καρτέλας',
      'view.reopenTab': 'Επαναφορά κλειστής καρτέλας',
      'view.flipPanes': 'Εναλλαγή πλευρών πλαϊνής στήλης',
      'appearance.toggleMode': 'Εναλλαγή φωτεινού / σκούρου',
      'profile.default': 'Μετάβαση στο προεπιλεγμένο προφίλ',
      'profile.switch.1': 'Μετάβαση στο προφίλ 1',
      'profile.switch.2': 'Μετάβαση στο προφίλ 2',
      'profile.switch.3': 'Μετάβαση στο προφίλ 3',
      'profile.switch.4': 'Μετάβαση στο προφίλ 4',
      'profile.switch.5': 'Μετάβαση στο προφίλ 5',
      'profile.switch.6': 'Μετάβαση στο προφίλ 6',
      'profile.switch.7': 'Μετάβαση στο προφίλ 7',
      'profile.switch.8': 'Μετάβαση στο προφίλ 8',
      'profile.switch.9': 'Μετάβαση στο προφίλ 9',
      'profile.switch.10': 'Μετάβαση στο προφίλ 10',
      'profile.switch.11': 'Μετάβαση στο προφίλ 11',
      'profile.switch.12': 'Μετάβαση στο προφίλ 12',
      'profile.switch.13': 'Μετάβαση στο προφίλ 13',
      'profile.switch.14': 'Μετάβαση στο προφίλ 14',
      'profile.switch.15': 'Μετάβαση στο προφίλ 15',
      'profile.switch.16': 'Μετάβαση στο προφίλ 16',
      'profile.switch.17': 'Μετάβαση στο προφίλ 17',
      'profile.switch.18': 'Μετάβαση στο προφίλ 18',
      'profile.next': 'Επόμενο προφίλ',
      'profile.prev': 'Προηγούμενο προφίλ',
      'profile.toggleAll': 'Εναλλαγή προβολής όλων των προφίλ',
      'profile.create': 'Δημιουργία προφίλ',
      'composer.send': 'Αποστολή μηνύματος',
      'composer.newline': 'Εισαγωγή νέας γραμμής',
      'composer.steer': 'Καθοδήγηση τρέχουσας στροφής',
      'composer.queue': 'Μήνυμα σε ουρά',
      'composer.sendQueued': 'Αποστολή επόμενης στροφής από την ουρά',
      'composer.mention': 'Αναφορά αρχείων, φακέλων, URL',
      'composer.slash': 'Παλέτα εντολών slash',
      'composer.help': 'Γρήγορη βοήθεια',
      'composer.history': 'Εναλλαγή αναδυόμενου / ιστορικού',
      'composer.cancel': 'Κλείσιμο αναδυόμενου · ακύρωση εκτέλεσης'
    }
  },
  language: {
    label: 'Γλώσσα',
    description: 'Επιλέξτε τη γλώσσα της διεπαφής desktop.',
    saving: 'Αποθήκευση γλώσσας…',
    saveError: 'Η ενημέρωση γλώσσας απέτυχε',
    switchTo: 'Αλλαγή γλώσσας',
    searchPlaceholder: 'Αναζήτηση γλωσσών…',
    noResults: 'Δεν βρέθηκαν γλώσσες'
  },
  settings: {
    closeSettings: 'Κλείσιμο ρυθμίσεων',
    exportConfig: 'Εξαγωγή ρυθμίσεων',
    importConfig: 'Εισαγωγή ρυθμίσεων',
    resetToDefaults: 'Επαναφορά προεπιλογών',
    resetConfirm: 'Επαναφορά όλων των ρυθμίσεων στις προεπιλογές OpenAmer;',
    exportFailed: 'Η εξαγωγή απέτυχε',
    resetFailed: 'Η επαναφορά απέτυχε',
    nav: {
      providers: 'Πάροχοι',
      providerAccounts: 'Λογαριασμοί',
      providerApiKeys: 'Κλειδιά API',
      providerCustomEndpoints: 'Προσαρμοσμένα endpoints',
      gateway: 'Πύλη',
      apiKeys: 'Εργαλεία & κλειδιά',
      keybinds: 'Συντομεύσεις πληκτρολογίου',
      keysTools: 'Εργαλεία',
      keysSettings: 'Ρυθμίσεις',
      mcp: 'ΜΠΚΠ',
      archivedChats: 'Αρχειοθετημένες συνομιλίες',
      about: 'Σχετικά',
      billing: 'Χρέωση',
      notifications: 'Ειδοποιήσεις',
      plugins: 'Πρόσθετα',
      groups: {
        chat: 'Συνομιλία & απαντήσεις',
        connect: 'Πρόσβαση & κλειδιά',
        behavior: 'Συμπεριφορά',
        surface: 'Διεπαφή',
        system: 'Σύστημα'
      },
      appearanceViews: {
        display: 'Εμφάνιση',
        language: 'Γλώσσα',
        pet: 'Συνοδός',
        theme: 'Θέμα'
      },
      modelViews: {
        main: 'Κύριο μοντέλο',
        fallback: 'Εφεδρικά μοντέλα',
        auxiliary: 'Βοηθητικά μοντέλα',
        subagents: 'Υποπράκτορες',
        moa: 'Μείγμα πρακτόρων'
      }
    },
    plugins: {
      title: 'Πρόσθετα επιφάνειας εργασίας',
      blurb:
        'Επεκτάσεις UI που φορτώνονται σε αυτήν την εφαρμογή — ενσωματωμένες στην έκδοση ή τοποθετημένες στον φάκελο desktop-plugins (συμπεριλαμβανομένων όσων γράφει το OpenAmer). Η απενεργοποίηση εκφορτώνει ένα πρόσθετο άμεσα και διατηρείται μετά από επανεκκινήσεις.',
      count: n => `${n} εγκατεστημένα`,
      openFolder: 'Άνοιγμα φακέλου προσθέτων',
      rescan: 'Νέα σάρωση',
      reveal: 'Εμφάνιση στον διαχειριστή αρχείων',
      enable: 'Ενεργοποίηση',
      disable: 'Απενεργοποίηση',
      failed: 'Απέτυχε',
      empty: 'Δεν έχουν εγκατασταθεί ακόμη πρόσθετα επιφάνειας εργασίας.',
      kinds: {
        bundled: 'Ενσωματωμένο',
        disk: 'Στον δίσκο',
        runtime: 'Χρόνος εκτέλεσης'
      },
      manage: 'Διαχείριση πρόσθετων agent'
    },
    notifications: {
      title: 'Ειδοποιήσεις',
      intro:
        'Εγγενείς ειδοποιήσεις επιφάνειας εργασίας, ξεχωριστές από τις αναδυόμενες ειδοποιήσεις εντός εφαρμογής. Είναι τοπικές στη συσκευή — κάθε υπολογιστής διατηρεί τις δικές του ρυθμίσεις.',
      enableAll: 'Ενεργοποίηση ειδοποιήσεων',
      enableAllDesc: 'Κύριος διακόπτης. Απενεργοποιήστε τον για να σιγήσετε όλες τις ειδοποιήσεις παρακάτω.',
      focusedHint: 'Οι ειδοποιήσεις ολοκλήρωσης εμφανίζονται μόνο όταν το OpenAmer είναι στο παρασκήνιο.',
      kinds: {
        approval: {
          label: 'Απαιτείται έγκριση',
          description: 'Μια εντολή περιμένει να την εγκρίνετε ή να την απορρίψετε.'
        },
        input: {
          label: 'Απαιτείται εισαγωγή',
          description: 'Το OpenAmer έκανε μια ερώτηση ή χρειάζεται κωδικό πρόσβασης ή μυστικό.'
        },
        turnDone: {
          label: 'Η απάντηση είναι έτοιμη',
          description: 'Ένας γύρος ολοκληρώθηκε όσο το OpenAmer ήταν στο παρασκήνιο.'
        },
        turnError: {
          label: 'Ο γύρος απέτυχε',
          description: 'Ένας γύρος έληξε με σφάλμα.'
        },
        backgroundDone: {
          label: 'Η εργασία παρασκηνίου ολοκληρώθηκε',
          description: 'Μια εντολή τερματικού στο παρασκήνιο ολοκληρώθηκε.'
        },
        credits: {
          label: 'Ειδοποιήσεις πιστώσεων',
          description: 'Η πρόσβαση στα credits έχει τεθεί σε παύση ή έχει αποκατασταθεί.'
        }
      },
      test: 'Αποστολή δοκιμαστικής ειδοποίησης',
      testTitle: 'OpenAmer',
      testBody: 'Οι ειδοποιήσεις λειτουργούν σωστά.',
      testSent:
        'Η δοκιμή στάλθηκε. Αν δεν εμφανιστεί τίποτα, ελέγξτε τις άδειες ειδοποιήσεων του OS και τις λειτουργίες Focus/Do Not Disturb.',
      testUnsupported: 'Αυτό το σύστημα δεν υποστηρίζει εγγενείς ειδοποιήσεις.',
      completionSoundTitle: 'Ήχος ολοκλήρωσης',
      completionSoundDesc:
        'Αναπαράγεται όταν τελειώνει μια σειρά ενεργειών του agent. Επιλέξτε ένα πρότυπο και κάντε προεπισκόπηση εδώ.',
      completionSoundPreview: 'Προεπισκόπηση'
    },
    sections: {
      model: 'Μοντέλο',
      chat: 'Συνομιλία',
      appearance: 'Εμφάνιση',
      workspace: 'Χώρος εργασίας',
      safety: 'Ασφάλεια',
      memory: 'Μνήμη και συμφραζόμενα',
      voice: 'Φωνή',
      advanced: 'Για προχωρημένους'
    },
    searchPlaceholder: {
      about: 'Σχετικά με το OpenAmer Desktop',
      config: 'Αναζήτηση ρυθμίσεων...',
      gateway: 'Σύνδεση gateway...',
      keys: 'Αναζήτηση κλειδιών API...',
      mcp: 'Αναζήτηση διακομιστών MCP...',
      sessions: 'Αναζήτηση αρχειοθετημένων συνεδριών...'
    },
    modeOptions: {
      light: {
        label: 'Φωτεινό',
        description: 'Φωτεινές επιφάνειες'
      },
      dark: {
        label: 'Σκούρο',
        description: 'Χώρος με μειωμένη λάμψη'
      },
      system: {
        label: 'Σύστημα',
        description: 'Ακολουθεί την εμφάνιση του συστήματος'
      }
    },
    appearance: {
      title: 'Εμφάνιση',
      intro:
        'Αυτές είναι προτιμήσεις εμφάνισης μόνο για το desktop. Η λειτουργία ελέγχει τη φωτεινότητα· το θέμα ελέγχει την παλέτα τόνων και το στυλ της συνομιλίας.',
      colorMode: 'Λειτουργία χρώματος',
      colorModeDesc: 'Επιλέξτε σταθερή λειτουργία ή αφήστε το OpenAmer να ακολουθεί τις ρυθμίσεις συστήματος.',
      toolViewTitle: 'Εμφάνιση κλήσεων εργαλείων',
      toolViewDesc: 'Το Προϊόν κρύβει τα ακατέργαστα δεδομένα εργαλείων· το Τεχνικό εμφανίζει πλήρη είσοδο/έξοδο.',
      uiScaleTitle: 'Κλίμακα διεπαφής',
      uiScaleDesc: (percent: number) =>
        `Κλιμακώνει το κείμενο και τα στοιχεία ελέγχου σε όλη την εφαρμογή. Λειτουργεί επίσης Cmd/Ctrl με +, - και 0. Τρέχουσα: ${percent}%.`,
      translucencyTitle: 'Διαφάνεια παραθύρου',
      translucencyDesc: 'Δείτε την επιφάνεια εργασίας σας μέσα από όλο το παράθυρο. Μόνο macOS και Windows.',
      backdropTitle: 'Φόντο συνομιλίας',
      backdropDesc: 'Η αμυδρή εικόνα αγάλματος πίσω από τη συνομιλία.',
      embedsTitle: 'Ενσωματωμένο περιεχόμενο',
      embedsDesc:
        'Τα πλούσια προεπισκοπήσεις φορτώνονται από ιστότοπους τρίτων (YouTube, X, …). Το «Ρώτησε» δείχνει σύμβολο κράτησης μέχρι να επιτρέψετε καθένα· το «Πάντα» φορτώνει αυτόματα· το «Ανενεργό» κρατά απλούς συνδέσμους.',
      embedsAsk: 'Ρώτησε',
      embedsAlways: 'Πάντα',
      embedsOff: 'Ανενεργό',
      embedsReset: (count: number) => `Επαναφορά ${count} επιτρέπεται ${count === 1 ? 'υπηρεσία' : 'υπηρεσίες'}`,
      product: 'Προϊόν',
      productDesc: 'Φιλική δραστηριότητα εργαλείων με συνοπτικές περιλήψεις.',
      technical: 'Τεχνικό',
      technicalDesc: 'Περιλαμβάνει ακατέργαστα ορίσματα/αποτελέσματα και λεπτομέρειες χαμηλού επιπέδου.',
      themeTitle: 'Θέμα',
      themeDesc: 'Μόνο παλέτες desktop. Η επιλεγμένη λειτουργία εφαρμόζεται από πάνω.',
      themeProfileNote: profile => `Αποθηκεύτηκε για το προφίλ ${profile} — κάθε προφίλ κρατά το δικό του θέμα.`,
      installTitle: 'Εγκατάσταση από VS Code',
      installDesc:
        'Επικολλήστε αναγνωριστικό επέκτασης Marketplace (π.χ. dracula-theme.theme-dracula) για μετατροπή του χρωματικού θέματος σε παλέτα desktop.',
      installPlaceholder: 'επέκταση εκδότη',
      installButton: 'Εγκατάσταση',
      installing: 'Εγκατάσταση…',
      installError: 'Δεν ήταν δυνατή η εγκατάσταση αυτού του θέματος.',
      installed: name => `Εγκαταστάθηκε το «${name}».`,
      removeTheme: 'Αφαίρεση θέματος',
      importedBadge: 'Εισηγμένο',
      pet: {
        title: 'Κατοικίδιο',
        intro:
          'Υιοθετήστε μια κινούμενη μάσκα petdex που πλαγγίζει πάνω απτην εφαρμογή και αντιδρά σε αυτό που κάνει το OpenAmer — τρέχει όσο εκτελούνται εργαλεία, γιορτάζει στην επιτυχία, σκυτάζει στα σφάλματα.',
        restartHint:
          'Τα κατοικίδια χρειάζονται γρήγορη επανεκκίνηση — η εφαρμογή ξεκίνησε πριν προστεθεί αυτή η δυνατότητα. Κλείστε και ξανανοίξτε το OpenAmer, μετά επιστρέψτε εδώ.',
        on: 'Ενεργό',
        off: 'Ανενεργό',
        scaleTitle: 'Μέγεθος',
        scaleDesc: 'Αλλάξτε το μέγεθος της πλαγούσας μάσκας. Εφαρμόζεται αμέσως παντού.',
        roamTitle: 'Περιήγηση',
        roamDesc: 'Αφήστε το κατοικίδιο να περιπατάει μόνο του στο παράθυρο όταν είναι αδρανές.',
        chooseTitle: 'Επιλέξτε κατοικίδιο',
        chooseDesc: 'Η επιλογή το εγκαθιστά (αν χρειαστεί) και το κάνει ενεργό.',
        searchPlaceholder: 'Αναζήτηση κατοικιδίων…',
        unreachable:
          'Δεν ήταν δυνατή η σύνδεση με τη συλλογή petdex. Ελέγξτε τη σύνδεσή σας και ξανανοίξτε αυτή τη σελίδα.',
        noMatch: query => `Κανένα κατοικίδιο δεν ταιριάζει με "${query}".`,
        installedTag: 'εγκατεστημένο',
        generatedTag: 'Δημιουργήθηκε',
        countCapped: (cap, total) => `Εμφανίζονται ${cap} από ${total} — πληκτρολογήστε για να περιορίσετε.`,
        count: n => `${n} ${n === 1 ? 'κατοικίδιο' : 'κατοικίδια'}.`,
        uninstall: name => `Απεγκατάσταση ${name}`,
        delete: name => `Διαγραφή ${name}`,
        deleteTitle: name => `Διαγραφή ${name};`,
        deleteBody: 'Αυτό διαγράφει οριστικά το κατοικίδιο — δεν είναι δυνατή η επανεγκατάστασή του.',
        deleteConfirm: 'Διαγραφή',
        rename: name => `Μετονομασία ${name}`,
        renameTitle: 'Μετονομασία κατοικιδίου',
        renamePlaceholder: 'Ονομάστε το κατοικίδιό σας',
        renameSave: 'Αποθήκευση',
        exportPet: name => `Εξαγωγή ${name}`,
        adoptFailed: slug => `Δεν ήταν δυνατή η υιοθέτηση του ${slug}`,
        uninstallFailed: slug => `Δεν ήταν δυνατή η απεγκατάσταση του ${slug}`,
        renameFailed: slug => `Δεν ήταν δυνατή η μετονομασία του ${slug}`,
        exportFailed: slug => `Δεν ήταν δυνατή η εξαγωγή του ${slug}`,
        noneAvailable: 'Δεν υπάρχουν διαθέσιμα κατοικίδια για ενεργοποίηση αυτήν τη στιγμή.',
        turnOnFailed: 'Δεν ενεργοποιήθηκε το κατοικίδιο.',
        turnOffFailed: 'Δεν απενεργοποιήθηκε το κατοικίδιο.'
      },
      themeDescriptions: {
        cyberpunk: 'Νέον πράσινο σε μαύρο — τερματικό μάτριξ',
        ember: 'Ζεστό βυσσινί και μπρούντζος — αίσθηση σφυρηλατηρίου',
        midnight: 'Βαθύ μπλε-ιώδες με ψυχρές πινελιές',
        mono: 'Καθαρή κλίμακα του γκρι — ελάχιστο και εστιασμένο',
        openamer: 'Ουδέτεροι τόνοι γυαλιού με μπλε πινελιές OpenAmer',
        'openamer-2026': 'Ουδέτερα γκρι, σχεδόν μαύρες ενέργειες, χάπιο σύνθεσης — το πρότυπο του 2026',
        slate: 'Δροσερό μπλε σλέιτ — εστιασμένο θέμα για προγραμματιστές',
        'openamer-2027': 'Πολυεπίπεδος καμβάς χαρτιού, σκοτεινό σαν οψιανός, ένα μπλε σήμα — το πρότυπο του 2027'
      },
      themeSearchPlaceholder: 'Αναζητήστε τα θέματά σας ή το VS Code Marketplace…',
      themeMarketplaceTag: 'Από το VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Επιφάνεια εργασίας',
      version: value => `Έκδοση ${value}`,
      versionUnavailable: 'Έκδοση μη διαθέσιμη',
      updates: 'Ενημερώσεις',
      checkNow: 'Έλεγχος τώρα',
      checking: 'Έλεγχος…',
      seeWhatsNew: 'Δείτε τι νέο υπάρχει',
      updateNow: 'Ενημέρωση τώρα',
      releaseNotes: 'Σημειώσεις έκδοσης',
      onLatest: 'Βρίσκεστε στην πιο πρόσφατη έκδοση.',
      installing: 'Μια ενημέρωση εγκαθίσταται αυτή τη στιγμή.',
      cantUpdate: 'Αυτή η έκδοση δεν μπορεί να αυτο-ενημερωθεί από μέσα στην εφαρμογή.',
      cantReach: 'Δεν μπορούσαμε να φτάσουμε τον διακομιστή ενημερώσεων.',
      tapCheck: 'Πατήστε «Έλεγχος τώρα» για αναζήτηση ενημερώσεων.',
      updateReady: count =>
        `Μια νέα ενημέρωση είναι έτοιμη (${count} ${count === 1 ? 'αλλαγή' : 'αλλαγές'} περιλαμβάνεται).`,
      lastChecked: age => `Τελευταίος έλεγχος ${age}`,
      justNowSuffix: ' · μόλις τώρα',
      automaticUpdates: 'Αυτόματες ενημερώσεις',
      automaticUpdatesDesc:
        'Το OpenAmer ελέγχει αυτόματα για ενημερώσεις στο παρασκήνιο και σας ενημερώνει όταν μια είναι έτοιμη.',
      branchCommit: (branch, commit) => `Κλάδος ${branch} · Έκδοση ${commit}`,
      never: 'ποτέ',
      justNow: 'μόλις τώρα',
      minAgo: count => `${count} λεπτά πριν`,
      hoursAgo: count => `${count} ώρες πριν`,
      daysAgo: count => `${count} ημέρες πριν`
    },
    config: {
      none: 'Κανένα',
      noneParen: '(κανένα)',
      builtinOnly: 'Μόνο ενσωματωμένα',
      notSet: 'Δεν έχει οριστεί',
      commaSeparated: 'τιμές χωρισμένες με κόμμα',
      loading: 'Φόρτωση ρυθμίσεων OpenAmer...',
      emptyTitle: 'Τίποτα για ρύθμιση',
      emptyDesc: 'Αυτή η ενότητα δεν έχει προσαρμόσιμες ρυθμίσεις.',
      failedLoad: 'Αποτυχία φόρτωσης ρυθμίσεων',
      autosaveFailed: 'Αποτυχία αυτόματης αποθήκευσης',
      imported: 'Οι ρυθμίσεις εισήχθησαν',
      invalidJson: 'Μη έγκυρο JSON ρυθμίσεων',
      keepAwakeTitle: 'Διατήρηση υπολογιστή σε εγρήγορση',
      keepAwakeDesc:
        'Αποτρέψτε την αναστολή αυτού του υπολογιστή, ώστε να συνεχίζονται οι μεγάλες ή νυχτερινές εκτελέσεις. Η οθόνη μπορεί να μειώσει τη φωτεινότητα.'
    },
    credentials: {
      pasteKey: 'Επικόλληση κλειδιού',
      pasteLabelKey: label => `Επικόλληση κλειδιού ${label}`,
      optional: 'Προαιρετικό',
      enterValueFirst: 'Εισαγάγετε πρώτα μια τιμή.',
      couldNotSave: 'Δεν ήταν δυνατή η αποθήκευση του διαπιστευτηρίου.',
      remove: 'Αφαίρεση',
      getKey: 'Απόκτηση κλειδιού',
      saving: 'Αποθήκευση'
    },
    envActions: {
      actionsFor: label => `Ενέργειες για ${label}`,
      credentialActions: 'Ενέργειες διαπιστευτηρίων',
      manageInKeys: 'Διαχείριση στα API Keys',
      docs: 'Τεκμηρίωση',
      hideValue: 'Απόκρυψη τιμής',
      revealValue: 'Εμφάνιση τιμής',
      replace: 'Αντικατάσταση',
      set: 'Ορισμός',
      clear: 'Εκκαθάριση'
    },
    gateway: {
      loading: 'Φόρτωση ρυθμίσεων gateway...',
      unavailableTitle: 'Οι ρυθμίσεις gateway δεν είναι διαθέσιμες',
      unavailableDesc: 'Η γέφυρα IPC της εφαρμογής desktop δεν εκθέτει ρυθμίσεις gateway.',
      title: 'Σύνδεση gateway',
      envOverride: 'υπερισχύσση env',
      intro:
        'Το OpenAmer Desktop ξεκινά από προεπιλογή το δικό του τοπικό gateway. Χρησιμοποιήστε απομακρυσμένο gateway όταν θέλετε η εφαρμογή να ελέγχει ένα backend OpenAmer που εκτελείται ήδη σε άλλη μηχανή ή πίσω από αξιόπιστο proxy. Επιλέξτε ένα προφίλ παρακάτω για να του δώσετε δικό του απομακρυσμένο host.',
      appliesTo: 'Εφαρμόζεται σε',
      allProfiles: 'Όλα τα προφίλ',
      defaultConnection: 'Προεπιλεγμένη σύνδεση για κάθε προφίλ που δεν έχει δική του υπερισχύσση.',
      profileConnection: profile =>
        `Σύνδεση που χρησιμοποιείται μόνο όταν το «${profile}» είναι το ενεργό προφίλ. Επιλέξτε Use default gateway για να καταργήσετε την υπερισχύσή του.`,
      envOverrideTitle: 'Οι μεταβλητές περιβάλλοντος ελέγχουν αυτήν τη συνεδρία desktop.',
      envOverrideDesc:
        'Καταργήστε τις OPENAMER_DESKTOP_REMOTE_URL και OPENAMER_DESKTOP_REMOTE_TOKEN για να χρησιμοποιηθεί η αποθηκευμένη ρύθμιση παρακάτω.',
      modeTitle: 'Τρόπος σύνδεσης',
      localTitle: 'Τοπική πύλη',
      localDesc:
        'Εκκινήστε ένα ιδιωτικό backend OpenAmer στο localhost. Αυτό είναι το προεπιλεγμένο και λειτουργεί εκτός σύνδεσης.',
      inheritTitle: 'Χρήση προεπιλεγμένης πύλης',
      inheritDesc: 'Καταργήστε την παράκαμψη αυτού του προφίλ και χρησιμοποιήστε την προεπιλεγμένη σύνδεση.',
      remoteTitle: 'Απομακρυσμένη πύλη',
      remoteDesc: 'Συνδέστε αυτό το κέλυφο επιφάνειας εργασίας με ένα απομακρυσμένο backend OpenAmer.',
      remoteAuthHint:
        'Οι φιλοξενημένες πύλες χρησιμοποιούν OAuth ή όνομα χρήστη και κωδικό πρόσβασης· οι self-hosted μπορεί να χρησιμοποιούν διακριτικό συνεδρίας.',
      cloudTitle: 'OpenAmer Ανώμαλο',
      cloudDesc:
        'Συνδεθείτε μία φορά στο OpenAmer Cloud και επιλέξτε από τους agents του λογαριασμού σας — χωρίς URL για επικόλληση.',
      cloudSignInTitle: 'OpenAmer Ανώμαλο',
      cloudSignIn: 'Σύνδεση στο OpenAmer Cloud',
      cloudSignedIn: 'Συνδεθήκατε στο OpenAmer Cloud',
      cloudNeedsSignIn: 'Συνδεθείτε στο OpenAmer Cloud για να ανακαλύψετε τους agents του λογαριασμού σας.',
      cloudSignedInDesc: 'Έχετε συνδεθεί. Επιλέξτε έναν agent παρακάτω· η συνεδρία ανανεώνεται αυτόματα.',
      cloudAgentsTitle: 'Οι agents σας',
      cloudOrgPickerTitle: 'Επιλέξτε έναν οργανισμό',
      cloudOrgSelect: 'Επιλογή',
      cloudOrgChange: 'Αλλαγή οργανισμού',
      cloudOrgRole: role => `Ρόλος: ${role}`,
      cloudLoadingAgents: 'Φόρτωση των agents σας…',
      cloudNoAgents: {
        before: 'Δεν βρέθηκαν agents σε αυτόν τον λογαριασμό. Δημιουργήστε έναν στο ',
        linkText: 'Πύλη OpenAmer',
        after: ', συνεχίστε και ανανεώστε.'
      },
      cloudRefresh: 'Ανανέωση',
      cloudConnect: 'Σύνδεση',
      cloudConnecting: 'Γίνεται σύνδεση…',
      cloudDiscoverFailed: 'Δεν ήταν δυνατή η φόρτωση των πρακτόρων σας στο OpenAmer Cloud',
      cloudConnectFailed: 'Δεν ήταν δυνατή η σύνδεση με αυτόν τον πράκτορα',
      cloudSignInFailed: 'Η σύνδεση στο OpenAmer Cloud απέτυχε',
      cloudSignedOutTitle: 'Αποσυνδεθήκατε από το OpenAmer Cloud',
      cloudSignedOutMessage: 'Η συνεδρία OpenAmer Cloud εκκαθαρίστηκε.',
      cloudConnectedTitle: 'Συνδέθηκε',
      cloudConnectedPill: 'Συνδέθηκε',
      cloudConnectedTo: name => `Συνδέθηκε με ${name}.`,
      cloudAgentProvisioning: 'Γίνεται προετοιμασία…',
      cloudStatusLabel: status => `Κατάσταση: ${status}`,
      remoteUrlTitle: 'Απομακρυσμένο URL',
      remoteUrlDesc:
        'Βασικό URL για το backend του απομακρυσμένου πίνακα ελέγχου. Υποστηρίζονται προθέματα διαδρομής, για παράδειγμα /openamer.',
      probing: 'Γίνεται έλεγχος του τρόπου πιστοποίησης αυτής της πύλης…',
      probeError:
        'Δεν ήταν δυνατή η πρόσβαση σε αυτήν την πύλη ακόμη. Ελέγξτε το URL — η μέθοδος πιστοποίησης θα εμφανιστεί μόλις αποκριθεί.',
      signedIn: 'Συνδεδεμένος',
      signIn: 'Σύνδεση',
      signOut: 'Αποσύνδεση',
      signInWith: provider => `Σύνδεση με ${provider}`,
      authTitle: 'Πιστοποίηση',
      authSignedInPassword:
        'Αυτή η πύλη χρησιμοποιεί όνομα χρήστη και κωδικό πρόσβασης. Έχετε συνδεθεί· η συνεδρία ανανεώνεται αυτόματα.',
      authSignedInOauth: 'Αυτή η πύλη χρησιμοποιεί OAuth. Έχετε συνδεθεί· η συνεδρία ανανεώνεται αυτόματα.',
      authNeedsPassword:
        'Αυτή η πύλη χρησιμοποιεί όνομα χρήστη και κωδικό πρόσβασης. Συνδεθείτε για να εξουσιοδοτήσετε αυτήν την εφαρμογή επιφάνειας εργασίας.',
      authNeedsOauth: provider =>
        `Αυτή η πύλη χρησιμοποιεί OAuth. Συνδεθείτε με ${provider} για να εξουσιοδοτήσετε αυτήν την εφαρμογή επιφάνειας εργασίας.`,
      tokenTitle: 'Διακριτικό συνεδρίας',
      tokenDesc:
        'Το διακριτικό συνεδρίας του πίνακα ελέγχου που χρησιμοποιείται για πρόσβαση REST και WebSocket. Αφήστε το κενό για να διατηρηθεί το αποθηκευμένο διακριτικό.',
      existingToken: value => `Υπάρχον διακριτικό ${value}`,
      savedToken: 'αποθηκευμένο',
      pasteSessionToken: 'Επικόλληση διακριτικού συνεδρίας',
      testRemote: 'Δοκιμή απομακρυσμένου',
      saveForRestart: 'Αποθήκευση για επόμενη επανεκκίνηση',
      saveAndReconnect: 'Αποθήκευση και επανασύνδεση',
      diagnostics: 'Διαγνωστικά',
      diagnosticsDesc:
        'Εμφάνιση του desktop.log στη διαχείριση αρχείων — χρήσιμο όταν η πύλη αποτυγχάνει να ξεκινήσει.',
      openLogs: 'Άνοιγμα αρχείων καταγραφής',
      incompleteTitle: 'Ελλιπής απομακρυσμένη πύλη',
      incompleteSignIn: 'Εισαγάγετε απομακρυσμένο URL και συνδεθείτε πριν μεταβείτε σε απομακρυσμένη λειτουργία.',
      incompleteToken:
        'Εισαγάγετε απομακρυσμένο URL και διακριτικό συνεδρίας πριν μεταβείτε σε απομακρυσμένη λειτουργία.',
      incompleteSignInTest: 'Εισαγάγετε απομακρυσμένο URL και συνδεθείτε πριν κάνετε δοκιμή.',
      incompleteTokenTest: 'Εισαγάγετε απομακρυσμένο URL και διακριτικό συνεδρίας πριν κάνετε δοκιμή.',
      enterUrlFirst: 'Εισαγάγετε πρώτα ένα απομακρυσμένο URL.',
      restartingTitle: 'Επανεκκίνηση σύνδεσης πύλης',
      savedTitle: 'Οι ρυθμίσεις πύλης αποθηκεύτηκαν',
      restartingMessage:
        'Το OpenAmer Desktop θα επανασυνδεθεί χρησιμοποιώντας τις αποθηκευμένες ρυθμίσεις — το κέλυφος παραμένει ανοιχτό.',
      savedMessage: 'Αποθηκεύτηκε για την επόμενη επανεκκίνηση.',
      connectedTo: (baseUrl, version) => `Συνδέθηκε με ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Η απομακρυσμένη πύλη είναι προσβάσιμη',
      signedOutTitle: 'Αποσυνδεθήκατε',
      signedOutMessage: 'Διαγράφηκε η συνεδρία απομακρυσμένης πύλης.',
      failedLoad: 'Αποτυχία φόρτωσης ρυθμίσεων πύλης',
      signInFailed: 'Αποτυχία σύνδεσης',
      signOutFailed: 'Αποτυχία αποσύνδεσης',
      testFailed: 'Αποτυχία δοκιμής απομακρυσμένης πύλης',
      applyFailed: 'Δεν ήταν δυνατή η εφαρμογή των ρυθμίσεων πύλης',
      saveFailed: 'Δεν ήταν δυνατή η αποθήκευση των ρυθμίσεων πύλης',
      sshTitle: 'Σύνδεση μέσω SSH',
      sshDesc:
        'Το OpenAmer εκκινείται απομακρυσμένα μέσω SSH και διοχετεύεται σε αυτή την εφαρμογή — δεν χρειάζεται να ξεκινήσετε ή να εκθέσετε τίποτα μόνοι σας. Απαιτείται λειτουργική πρόσβαση SSH με κλειδί στον διακομιστή.',
      sshTrustHint:
        'Το πρώτο κλειδί διακομιστή που παρουσιάζεται γίνεται έμπιστο και καρφιτσώνεται· οι επόμενες αλλαγές απορρίπτονται.',
      sshHostTitle: 'Κεντρικός υπολογιστής',
      sshHostDesc: 'user@host, ή ψευδώνυμο διακομιστή από το ~/.ssh/config.',
      sshHostPick: 'Επιλέξτε διακομιστή…',
      sshHostPickTitle: 'Κεντρικός υπολογιστής',
      sshHostPickDesc: 'Ψευδώνυμο διακομιστή από το ~/.ssh/config, ή Προσαρμοσμένο για να πληκτρολογήσετε ένα.',
      sshHostCustom: 'Προσαρμοσμένο (χειροκίνητη εισαγωγή)…',
      sshUserTitle: 'Χρήστης',
      sshUserDesc: 'Κενό = ~/.ssh/config ή ο τρέχων χρήστης σας.',
      sshUserPlaceholder: 'από το ~/.ssh/config',
      sshPortTitle: 'Θύρα',
      sshPortDesc: 'Κενό = 22 ή η θύρα από το ~/.ssh/config.',
      sshKeyTitle: 'Αρχείο ταυτότητας',
      sshKeyDesc: 'Διαδρομή ιδιωτικού κλειδιού. Κενό = ssh-agent ή ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Διαδρομή OpenAmer (προαιρετικό)',
      sshOpenAmerPathDesc: 'Πλήρης διαδρομή προς το απομακρυσμένο εκτελέσιμο openamer. Κενό = αυτόματος εντοπισμός.',
      sshOpenAmerPathPlaceholder: 'αυτόματος εντοπισμός',
      sshTestConnection: 'Δοκιμή SSH',
      sshConnect: 'Σύνδεση',
      sshButtonsHint: 'Η αποθήκευση εφαρμόζεται στην επόμενη εκκίνηση. Η Σύνδεση επανασυνδέει τώρα.',
      sshReachable: (host, platform) => `Προσβάσιμο: ${host} (${platform}) — Βρέθηκε το OpenAmer`,
      sshIncompleteHost: 'Εισαγάγετε κεντρικό υπολογιστή SSH πριν συνδεθείτε.',
      sshErrUnreachable:
        'Δεν ήταν δυνατή η πρόσβαση σε αυτόν τον κεντρικό υπολογιστή μέσω SSH. Ελέγξτε τον κεντρικό υπολογιστή, τη θύρα και το δίκτυό σας.',
      sshErrAuth:
        'Η πιστοποίηση SSH απέτυχε. Φορτώστε το κλειδί σας στο ssh-agent (ssh-add) ή ορίστε ένα IdentityFile στο ~/.ssh/config — το OpenAmer εκτελεί το ssh μη διαδραστικά.',
      sshErrHostKey:
        'Το κλειδί του κεντρικού υπολογιστή έχει ΑΛΛΑΞΕΙ από την τελευταία σύνδεση. Βεβαιωθείτε ότι είναι αναμενόμενο, μετά εκτελέστε ssh-keygen -R <host> και συνδεθείτε ξανά.',
      sshErrNotInstalled:
        'Το OpenAmer δεν είναι εγκατεστημένο στον απομακρυσμένο κεντρικό υπολογιστή. Εγκαταστήστε το εκεί (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ή ορίστε τη διαδρομή του OpenAmer.',
      sshErrPlatform:
        'Μη υποστηριζόμενη απομακρυσμένη πλατφόρμα. Η λειτουργία SSH του OpenAmer Desktop υποστηρίζει απομακρυσμένους κεντρικούς υπολογιστές Linux, macOS και Windows.',
      sshErrTimeout:
        'Η σύνδεση SSH έληξε λόγω χρονικού ορίου. Ο κεντρικός υπολογιστής μπορεί να μην είναι προσβάσιμος ή να είναι σε αναστολή.',
      sshErrUpdateRequired:
        'Ενημερώστε το OpenAmer στον απομακρυσμένο κεντρικό υπολογιστή πριν συνδεθείτε με Desktop SSH.',
      sshErrUnknown: 'Η σύνδεση SSH απέτυχε.'
    },
    keys: {
      loading: 'Φόρτωση κλειδιών API και διαπιστευτηρίων...',
      failedLoad: 'Αποτυχία φόρτωσης κλειδιών API',
      empty: 'Δεν έχει ρυθμιστεί τίποτα σε αυτήν την κατηγορία ακόμη.'
    },
    mcp: {
      loading: 'Φόρτωση διακομιστών MCP...',
      failedLoad: 'Αποτυχία φόρτωσης ρυθμίσεων MCP',
      nameRequiredTitle: 'Απαιτείται όνομα',
      nameRequiredMessage: 'Δώστε σε αυτόν τον διακομιστή MCP ένα κλειδί ρυθμίσεων.',
      objectRequired: 'Οι ρυθμίσεις διακομιστή πρέπει να είναι αντικείμενο JSON',
      invalidJson: 'Μη έγκυρο JSON MCP',
      saveFailed: 'Αποτυχία αποθήκευσης',
      removeFailed: 'Αποτυχία αφαίρεσης',
      gatewayUnavailableTitle: 'Μη διαθέσιμη πύλη',
      gatewayUnavailableMessage: 'Επανασυνδέστε την πύλη πριν από την επαναφόρτωση του MCP.',
      reloadedTitle: 'Τα εργαλεία MCP επαναφορτώθηκαν',
      reloadedMessage: 'Τα νέα σχήματα εργαλείων ισχύουν για νέες συνομιλίες.',
      reloadFailed: 'Η επαναφόρτωση MCP απέτυχε',
      savedTitle: 'Ο διακομιστής MCP αποθηκεύτηκε',
      savedMessage: name => `Το ${name} ισχύει μετά την επαναφόρτωση του MCP.`,
      newServer: 'Νέος διακομιστής',
      reload: 'Επαναφόρτωση MCP',
      reloading: 'Επαναφόρτωση...',
      emptyTitle: 'Δεν υπάρχουν διακομιστές MCP',
      emptyDesc: 'Προσθέστε διακομιστή stdio ή HTTP για να εκθέσετε εργαλεία MCP.',
      disabled: 'απενεργοποιημένο',
      editServer: 'Επεξεργασία διακομιστή',
      name: 'Όνομα',
      serverJson: 'JSON διακομιστή',
      remove: 'Αφαίρεση',
      saveServer: 'Αποθήκευση διακομιστή',
      test: 'Δοκιμή σύνδεσης',
      testing: 'Δοκιμή...',
      testOk: count => `Σύνδεση — ${count} ${count === 1 ? 'εργαλείο' : 'εργαλεία'} διαθέσιμο`,
      testFailed: 'Η σύνδεση απέτυχε',
      enableServer: name => `Ενεργοποίηση ${name}`,
      disableServer: name => `Απενεργοποίηση ${name}`,
      serverEnabled: name => `Το ${name} ενεργοποιήθηκε — ισχύει για νέες συνεδρίες.`,
      serverDisabled: name => `Το ${name} απενεργοποιήθηκε — ισχύει για νέες συνεδρίες.`,
      toggleFailed: name => `Η εναλλαγή του ${name} απέτυχε`,
      tabServers: 'Διακομιστές',
      tabCatalog: 'Κατάλογος',
      catalogLoading: 'Φόρτωση καταλόγου MCP...',
      catalogLoadFailed: 'Αποτυχία φόρτωσης καταλόγου MCP',
      catalogEmpty: 'Δεν υπάρχουν καταχωρίσεις στον κατάλογο.',
      catalogInstalled: 'Εγκατεστημένο',
      catalogEnabled: 'Ενεργό',
      catalogNeedsInstall: 'Χρειάζεται build',
      catalogInstall: 'Εγκατάσταση',
      catalogInstalling: 'Εγκατάσταση...',
      catalogInstallStarted: name => `Εγκατάσταση ${name}... θα ισχύσει για νέες συνεδρίες όταν ολοκληρωθεί.`,
      catalogInstallFailed: name => `Αποτυχία εγκατάστασης ${name}`,
      catalogEnvPrompt: name => `Το ${name} απαιτεί διαπιστευτήρια`,
      catalogEnvRequired: 'Συμπληρώστε τις απαιτούμενες τιμές πριν την εγκατάσταση.',
      capabilitySummary: (tools, prompts, resources) =>
        `Το ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ενεργοποιήθηκε`,
      statusConnecting: 'Σύνδεση…',
      statusNeedsAuth: 'Απαιτείται έλεγχος ταυτότητας',
      statusError: 'Σφάλμα',
      statusOff: 'Ανενεργό',
      allServers: 'Όλοι οι διακομιστές',
      authenticatedTitle: 'Πιστοποιημένο',
      authenticatedMessage: (server, count) => `${server}: ${count} εργαλεία`,
      waitingForBrowser: 'Αναμονή για το πρόγραμμα περιήγησης…',
      authenticate: 'Πιστοποίηση',
      unsavedConnect: 'Μη αποθηκευμένο — αποθηκεύστε το mcp.json για σύνδεση.',
      enableTool: tool => `Ενεργοποίηση ${tool}`,
      disableTool: tool => `Απενεργοποίηση ${tool}`,
      noOutput: 'Καμία έξοδος ακόμη.'
    },
    model: {
      loading: 'Φόρτωση διαμόρφωσης μοντέλου...',
      appliesDesc:
        'Ισχύει για νέες συνεδρίες. Χρησιμοποιήστε τον επιλογέα μοντέλου στο πεδίο σύνθεσης για άμεση εναλλαγή της ενεργής συνομιλίας.',
      provider: 'Πάροχος',
      model: 'Μοντέλο',
      applying: 'Εφαρμογή...',
      defaultsLabel: 'Προεπιλογές',
      reasoning: 'Συλλογισμός',
      reasoningOff: 'Ανενεργό',
      defaultsFailed: 'Αποτυχία αποθήκευσης προεπιλογών μοντέλου',
      auxiliaryTitle: 'Βοηθητικά μοντέλα',
      resetAllToMain: 'Επαναφορά όλων στο κύριο',
      auxiliaryDesc:
        'Οι βοηθητικές εργασίες εκτελούνται από προεπιλογή στο κύριο μοντέλο. Αναθέστε ένα αποκλειστικό μοντέλο σε οποιαδήποτε εργασία για παράκαμψη.',
      setToMain: 'Ορισμός στο κύριο',
      change: 'Αλλαγή',
      autoUseMain: 'αυτόματο · χρήση κύριου μοντέλου',
      providerDefault: '(προεπιλογή παρόχου)',
      fallbackAdd: 'Προσθήκη εφεδρικού',
      fallbackEmpty: 'Δεν υπάρχουν εφεδρικά μοντέλα — το προεπιλεγμένο μοντέλο χρησιμοποιείται εκτός αν αποτύχει.',
      notInCatalog: 'δεν είναι στη λίστα μοντέλων αυτού του παρόχου — οι κλήσεις μπορεί να καταφύγουν σε εφεδρικό.',
      tasks: {
        vision: {
          label: 'Όραση',
          hint: 'Ανάλυση εικόνας'
        },
        web_extract: {
          label: 'Εξαγωγή ιστού',
          hint: 'Σύνοψη σελίδας'
        },
        compression: {
          label: 'Συμπίεση',
          hint: 'Συμπύκνωση περιβάλλοντος'
        },
        skills_hub: {
          label: 'Κέντρο δεξιοτήτων',
          hint: 'Αναζήτηση δεξιοτήτων'
        },
        approval: {
          label: 'Έγκριση',
          hint: 'Έξυπνη αυτόματη έγκριση'
        },
        mcp: {
          label: 'ΜΠΚΠ',
          hint: 'Δρομολόγηση εργαλείων MCP'
        },
        title_generation: {
          label: 'Δημιουργία τίτλου',
          hint: 'Τίτλοι συνεδριών'
        },
        curator: {
          label: 'Επιμελητής',
          hint: 'Ανασκόπηση χρήσης δεξιοτήτων'
        }
      },
      moaDesc:
        'Ρυθμίστε προεπιλογές με ονόματα που εμφανίζονται ως μοντέλα στον πάροχο Mixture of Agents. Ο συγκεντρωτής είναι το ενεργό μοντέλο - εκτελεί κάθε βήμα του βρόχου εργαλείων και το μεγαλύτερο μέρος του κόστους χρέωσης καταλογίζεται στον πάροχό του.',
      staleAux: (count, names, provider) =>
        `${count} βοηθητική ${count === 1 ? 'εργασία' : 'εργασίες'} (${names}) εκτελείται ακόμη σε ${provider}, όχι στο κύριο μοντέλο σας.`,
      otherProviders: 'άλλοι πάροχοι',
      setDefault: 'Ορισμός προεπιλογής',
      addPreset: 'Προσθήκη προεπιλογής',
      addReference: 'Προσθήκη μοντέλου αναφοράς',
      aggregator: 'Συγκεντρωτής'
    },
    providers: {
      connectAccount: 'Σύνδεση λογαριασμού',
      haveApiKey: 'Έχετε κλειδί API αντί αυτού;',
      intro:
        'Συνδεθείτε με συνδρομή — δεν χρειάζεται να αντιγράψετε κλειδί API. Το OpenAmer εκτελεί τη σύνδεση μέσω browser για εσάς, εδώ ακριβώς στην εφαρμογή.',
      connected: 'Συνδεδεμένο',
      collapse: 'Σύμπτυξη',
      connectAnother: 'Σύνδεση άλλου παρόχου',
      otherProviders: 'Άλλοι πάροχοι',
      disconnect: 'Αποσύνδεση',
      disconnectInTerminal: 'Αποσύνδεση (εκτελεί την εντολή αφαίρεσης στο τερματικό)',
      removeConfirm: provider => `Αφαίρεση ${provider};`,
      removeExternalGeneric: provider => `Το ${provider} διαχειρίζεται από το δικό του CLI — αφαιρέστε το εκεί.`,
      removeKeyManaged: provider => `Το ${provider} ρυθμίζεται από κλειδί API. Αφαιρέστε το από τα Κλειδιά API.`,
      removeTerminalConfirm: (provider, command) =>
        `Αποσύνδεση ${provider}; Αυτό εκτελεί "${command}" στο τερματικό για να διαγράψει το διαπιστευτήριο.`,
      removeTerminalRunning: provider => `Εκτέλεση αποσύνδεσης ${provider} στο τερματικό…`,
      removedTitle: 'Ο λογαριασμός αφαιρέθηκε',
      removedMessage: provider => `Το ${provider} αφαιρέθηκε.`,
      failedRemove: provider => `Δεν ήταν δυνατή η αφαίρεση ${provider}`,
      noProviderKeys: 'Δεν υπάρχουν διαθέσιμα κλειδιά API παρόχων.',
      searchKeys: 'Αναζήτηση παρόχων…',
      noKeysMatch: 'Κανένας πάροχος δεν ταιριάζει με την αναζήτησή σας.',
      localEndpoint: {
        title: 'Τοπικό / προσαρμοσμένο τελικό σημείο',
        description:
          'Στρέψτε το OpenAmer σε οποιοδήποτε συμβατό με OpenAI τελικό σημείο (Zyphra, vLLM, llama.cpp, Ollama, κ.λπ.).'
      },
      loading: 'Φόρτωση παρόχων...'
    },
    sessions: {
      loading: 'Φόρτωση αρχειοθετημένων συνεδριών…',
      archivedTitle: 'Αρχειοθετημένες συνεδρίες',
      archivedIntro:
        'Οι αρχειοθετημένες συνομιλίες κρύβονται από την πλαϊνή γραμμή αλλά διατηρούν όλα τα μηνύματά τους. Κάντε Ctrl/⌘-κλικ σε μια συνομιλία στην πλαϊνή γραμμή για να την αρχειοθετήσετε.',
      emptyArchivedTitle: 'Δεν υπάρχει τίποτα αρχειοθετημένο',
      emptyArchivedDesc: 'Αρχειοθετήστε μια συνομιλία για να την κρύψετε εδώ.',
      unarchive: 'Αποαρχειοθέτηση',
      deletePermanently: 'Οριστική διαγραφή',
      messages: count => `${count} ${count === 1 ? 'μήνυμα' : 'μηνύματα'}`,
      restored: 'Επαναφέρθηκε',
      deleteConfirm: title => `Οριστική διαγραφή του "${title}"; Αυτή η ενέργεια δεν μπορεί να αναιρεθεί.`,
      autoArchiveTitle: 'Αυτόματη αρχειοθέτηση ανενεργών συνομιλιών',
      autoArchiveDesc:
        'Αρχειοθετήστε αυτόματα συνομιλίες που παραμένουν ανενεργές για καιρό. Οι καρφιτσωμένες συνομιλίες δεν αρχειοθετούνται ποτέ και τίποτα δεν διαγράφεται — οι αρχειοθετημένες συνομιλίες απλώς μετακινούνται εδώ.',
      autoArchiveDaysLabel: 'Αρχειοθέτηση μετά από',
      autoArchiveDaysUnit: 'ημέρες αδράνειας',
      autoArchiveFailed: 'Δεν ήταν δυνατή η ενημέρωση της αυτόματης αρχειοθέτησης',
      defaultDirTitle: 'Προεπιλεγμένος φάκελος έργου',
      defaultDirDesc:
        'Οι νέες συνεδρίες ξεκινούν σε αυτόν τον φάκελο, εκτός αν επιλέξετε άλλον. Αφήστε το κενό για να χρησιμοποιηθεί ο προσωπικός σας φάκελος.',
      defaultDirUpdated:
        'Ο προεπιλεγμένος φάκελος έργου ενημερώθηκε — ξεκινήστε νέα συνομιλία (Ctrl/⌘+N) για να εφαρμοστεί',
      defaultsTo: label => `Από προεπιλογή: ${label}.`,
      change: 'Αλλαγή',
      choose: 'Επιλογή',
      clear: 'Καθαρισμός',
      notSet: 'Δεν έχει οριστεί',
      failedLoad: 'Δεν ήταν δυνατή η φόρτωση των αρχειοθετημένων συνεδριών',
      unarchiveFailed: 'Η αναίρεση αρχειοθέτησης απέτυχε',
      deleteFailed: 'Η διαγραφή απέτυχε',
      updateDirFailed: 'Δεν ήταν δυνατή η ενημέρωση του προεπιλεγμένου φακέλου',
      clearDirFailed: 'Δεν ήταν δυνατός ο καθαρισμός του προεπιλεγμένου φακέλου'
    },
    toolsets: {
      loadingConfig: 'Φόρτωση ρυθμίσεων',
      savedTitle: 'Τα διαπιστευτήρια αποθηκεύτηκαν',
      savedMessage: key => `Το ${key} ενημερώθηκε.`,
      removedTitle: 'Τα διαπιστευτήρια αφαιρέθηκαν',
      removedMessage: key => `Το ${key} αφαιρέθηκε.`,
      failedSave: key => `Αποτυχία αποθήκευσης του ${key}`,
      failedRemove: key => `Αποτυχία αφαίρεσης του ${key}`,
      failedReveal: key => `Αποτυχία εμφάνισης του ${key}`,
      removeConfirm: key => `Αφαίρεση του ${key} από το .env;`,
      set: 'Ορισμός',
      notSet: 'Δεν έχει οριστεί',
      selectedTitle: 'Επιλέχθηκε πάροχος',
      selectedMessage: provider => `Το ${provider} είναι πλέον ενεργό.`,
      failedSelect: provider => `Αποτυχία επιλογής ${provider}`,
      failedLoad: 'Αποτυχία φόρτωσης διαμόρφωσης εργαλείου',
      noProviderOptions:
        'Αυτό το σύνολο εργαλείων δεν έχει επιλογές παρόχου — ενεργοποιήστε το και λειτουργεί με την τρέχουσα διαμόρφωση.',
      noProviders: 'Δεν υπάρχουν διαθέσιμοι πάροχοι για αυτό το σύνολο εργαλείων αυτήν τη στιγμή.',
      ready: 'Έτοιμο',
      needsSignIn: 'Απαιτείται σύνδεση',
      needsSetup: 'Απαιτείται ρύθμιση',
      openamerIncluded: 'Περιλαμβάνεται με συνδρομή OpenAmer — συνδεθείτε στο OpenAmer Portal για ενεργοποίηση.',
      openamerAuthNeededTitle: 'Σύνδεση στο OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `Το ${provider} αποθηκεύτηκε αλλά δεν θα ενεργοποιηθεί μέχρι να συνδεθείτε στο OpenAmer Portal.`,
      openamerAuthSignIn: 'Σύνδεση',
      openamerAuthDoneTitle: 'Το OpenAmer Portal συνδέθηκε',
      openamerAuthDoneMessage: 'Τα backend της συνδρομής σας είναι πλέον ενεργά.',
      openamerAuthFailed: 'Η σύνδεση στο OpenAmer Portal δεν ολοκληρώθηκε',
      noApiKeyRequired: 'Δεν απαιτείται κλειδί API.',
      postSetupHint: step =>
        `Αυτό το backend χρειάζεται εγκατάσταση μία φορά (${step}). Εκτελείται σε αυτόν τον υπολογιστή — μπορεί να διαρκέσει λίγα λεπτά.`,
      postSetupInstalledHint: 'Εγκαταστάθηκε. Εκτελέστε ξανά τη ρύθμιση μόνο αν κάτι δεν λειτουργεί.',
      postSetupRun: 'Εκτέλεση ρύθμισης',
      postSetupRerun: 'Επανεκτέλεση ρύθμισης',
      postSetupInstalled: 'Εγκαταστάθηκε',
      postSetupRunning: 'Γίνεται εγκατάσταση…',
      postSetupStarting: 'Γίνεται εκκίνηση…',
      postSetupCompleteTitle: 'Η ρύθμιση ολοκληρώθηκε',
      postSetupCompleteMessage: step => `Το ${step} εγκαταστάθηκε.`,
      postSetupErrorTitle: 'Η εγκατάσταση ολοκληρώθηκε με σφάλματα',
      postSetupErrorMessage: step => `Έλεγξε το αρχείο καταγραφής ${step}.`,
      postSetupFailed: step => `Αποτυχία εκτέλεσης της εγκατάστασης ${step}`,
      webSearchActive: backend => `Αναζήτηση: ${backend}`,
      webExtractActive: backend => `Εξαγωγή: ${backend}`,
      webCapabilityUnset: 'δεν έχει οριστεί',
      webUseForSearch: 'Χρήση για αναζήτηση',
      webUseForExtract: 'Χρήση για εξαγωγή',
      webUsedForSearch: 'Υποσύστημα αναζήτησης',
      webUsedForExtract: 'Υποσύστημα εξαγωγής',
      webCapabilitySelectedMessage: (provider, capability) =>
        `Το ${provider} χειρίζεται πλέον τη διαδικτυακή ${capability}.`,
      failedSelectCapability: provider => `Αποτυχία ορισμού ${provider}`,
      loadingModels: 'Φόρτωση καταλόγου μοντέλων...',
      modelSectionTitle: 'Μοντέλο',
      modelCount: count => `${count} ${count === 1 ? 'μοντέλο' : 'μοντέλα'}`,
      modelInUse: 'Σε χρήση',
      modelDefault: 'προεπιλεγμένο',
      modelInactiveHint: 'Επιλέξτε πρώτα αυτό το υποσύστημα για να αλλάξετε το μοντέλο του.',
      modelSelectedTitle: 'Το μοντέλο επιλέχθηκε',
      modelSelectedMessage: model => `Το ${model} ισχύει για νέες συνεδρίες.`,
      failedSelectModel: model => `Αποτυχία επιλογής ${model}`,
      terminalBackend: {
        sectionTitle: 'Υποσύστημα εκτέλεσης',
        loading: 'Έλεγχος υποσυστημάτων εκτέλεσης…',
        failedLoad: 'Δεν ήταν δυνατή η φόρτωση των υποσυστημάτων τερματικού',
        ready: 'Έτοιμο',
        needsSetup: 'Χρειάζεται ρύθμιση',
        unavailable: 'Μη διαθέσιμο',
        inUse: 'Σε χρήση',
        selectedTitle: 'Επιλέχθηκε backend',
        selectedMessage: backend =>
          `Οι εντολές τερματικού εκτελούνται πλέον μέσω ${backend}. Ισχύει για νέες συνεδρίες.`,
        failedSelect: backend => `Αποτυχία επιλογής ${backend}`,
        needsSetupHint:
          'Μπορείτε να επιλέξετε αυτό το backend τώρα — οι εντολές θα αποτυγχάνουν μέχρι να ολοκληρωθεί η ρύθμιση.'
      }
    },
    customEndpoints: {
      title: 'Προσαρμοσμένα τελικά σημεία',
      delete: 'Διαγραφή τελικού σημείου',
      emptyTitle: 'Κανένα προσαρμοσμένο τελικό σημείο',
      emptyDesc: 'Προσθέστε παρακάτω ένα τελικό σημείο συμβατό με το OpenAI.',
      providerId: 'Αναγνωριστικό παρόχου',
      endpointUrl: 'URL τελικού σημείου',
      defaultModel: 'Προεπιλεγμένο μοντέλο',
      apiKey: 'Κλειδί API',
      useForNewChats: 'Χρήση για νέες συνομιλίες',
      discover: 'Ανακάλυψη μοντέλων',
      newEndpoint: 'Νέο τελικό σημείο'
    },
    computerUse: {
      checking: 'Έλεγχος κατάστασης Χρήσης Υπολογιστή…',
      installHint: 'Εγκαταστήστε το παρακάτω υπόστρωμα κούα-ντράιβερ για τον έλεγχο αυτού του υπολογιστή.',
      screenRecording: 'Καταγραφή οθόνης',
      driverHealth: 'Υγεία οδηγού',
      ready: 'Η Χρήση Υπολογιστή είναι έτοιμη. Ζητήστε από τον πράκτορα να καταγράψει μια εφαρμογή και να κάνει κλικ.'
    },
    uninstall: {
      dangerZone: 'Ζώνη κινδύνου',
      confirm: 'Επιβεβαίωση απεγκατάστασης',
      action: 'Απεγκατάσταση OpenAmer',
      guiTitle: 'Απεγκατάσταση μόνο του γραφικού περιβάλλοντος συνομιλίας',
      guiDesc:
        'Αφαιρέστε αυτήν την εφαρμογή επιφάνειας εργασίας. Ο πράκτορας OpenAmer, οι ρυθμίσεις και οι συνομιλίες σας παραμένουν.',
      guiConsequence: 'το γραφικό περιβάλλον συνομιλίας για υπολογιστή (αυτή η εφαρμογή και τα δεδομένα της)',
      liteTitle: 'Απεγκατάσταση γραφικού περιβάλλοντος και πράκτορα, διατήρηση δεδομένων',
      liteDesc:
        'Αφαιρέστε την εφαρμογή και τον πράκτορα OpenAmer, αλλά διατηρήστε ρυθμίσεις, συνομιλίες και μυστικά για μελλοντική επανεγκατάσταση.',
      liteConsequence:
        'το γραφικό περιβάλλον συνομιλίας και τον πράκτορα OpenAmer (οι ρυθμίσεις, οι συνομιλίες και τα μυστικά διατηρούνται)',
      fullTitle: 'Απεγκατάσταση όλων',
      fullDesc:
        'Αφαιρέστε την εφαρμογή, τον πράκτορα και όλα τα δεδομένα χρήστη - ρυθμίσεις, συνομιλίες, προγραμματισμένες εργασίες, μυστικά, αρχεία καταγραφής.',
      fullConsequence:
        'ΤΑ ΠΑΝΤΑ - το γραφικό περιβάλλον συνομιλίας, τον πράκτορα OpenAmer και όλες τις ρυθμίσεις, τις συνομιλίες, τα μυστικά και τα αρχεία καταγραφής σας'
    },
    billingUi: {
      threshold: 'Όριο',
      thresholdAria: 'Όριο αυτόματης αναπλήρωσης',
      reloadTo: 'Επαναφόρτωση σε',
      reloadToAria: 'Ποσό επαναφόρτωσης αυτόματης αναπλήρωσης',
      turnOffQuestion: 'Απενεργοποίηση αυτόματης αναπλήρωσης;',
      turnOff: 'Απενεργοποίηση',
      disable: 'Απενεργοποίηση',
      openVerification: 'Άνοιγμα σελίδας επαλήθευσης',
      dismiss: 'Κλείσιμο',
      waiting: 'Αναμονή για σύνδεσμο επαλήθευσης…',
      verifyToContinue: 'Επαλήθευση για συνέχεια',
      openPortal: 'Άνοιγμα πύλης',
      currentPlan: 'Τρέχον πρόγραμμα',
      scheduled: 'Προγραμματισμένο',
      downgrade: 'Υποβάθμιση',
      backToBilling: 'Επιστροφή στη χρέωση',
      plans: 'Προγράμματα',
      noPlans: 'Δεν υπάρχουν διαθέσιμα προγράμματα για αλλαγή αυτή τη στιγμή.',
      tryAgain: 'Δοκιμάστε ξανά'
    },
    memoryProvider: {
      loadFailed: error => `Αποτυχία φόρτωσης ρυθμίσεων παρόχου μνήμης: ${error}`,
      retry: 'Επανάληψη',
      loading: 'Φόρτωση ρυθμίσεων παρόχου μνήμης...',
      settingsTitle: label => `Ρυθμίσεις ${label}`,
      pillSet: label => `${label} ορίστηκε`,
      pillUnset: label => `${label} δεν ορίστηκε`,
      fullConfig: 'Πλήρης διαμόρφωση…'
    }
  },
  skills: {
    tabSkills: 'Δεξιότητες',
    tabToolsets: 'Εργαλεία',
    tabMcp: 'ΜΠΚΠ',
    tabHub: 'Περιήγηση στο Hub',
    all: 'Όλα',
    searchSkills: 'Αναζήτηση δεξιοτήτων...',
    searchToolsets: 'Αναζήτηση εργαλείων...',
    refresh: 'Ανανέωση δεξιοτήτων',
    refreshing: 'Γίνεται ανανέωση δεξιοτήτων',
    loading: 'Φόρτωση δυνατοτήτων...',
    noSkillsTitle: 'Δεν βρέθηκαν δεξιότητες',
    noSkillsDesc: 'Δοκιμάστε ευρύτερη αναζήτηση ή διαφορετική κατηγορία.',
    noToolsetsTitle: 'Δεν βρέθηκαν σύνολα εργαλείων',
    noToolsetsDesc: 'Δοκιμάστε ευρύτερο ερώτημα αναζήτησης.',
    noDescription: 'Χωρίς περιγραφή.',
    configured: 'Έχει ρυθμιστεί',
    needsKeys: 'Χρειάζεται κλειδιά',
    visionModelHint:
      'Η όραση χρησιμοποιεί τη διαμόρφωση του βοηθητικού μοντέλου σας — το μοντέλο με δυνατότητα εικόνας επιλέγεται εκεί, όχι ανά πάροχο εδώ.',
    visionModelLink: 'Επιλέξτε μοντέλο όρασης στις Ρυθμίσεις → Μοντέλα',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} σύνολα εργαλείων ενεργά`,
    configureToolset: label => `Ρύθμιση ${label}`,
    toggleToolset: label => `Εναλλαγή συνόλου εργαλείων ${label}`,
    skillsLoadFailed: 'Αποτυχία φόρτωσης δεξιοτήτων',
    toolsetsRefreshFailed: 'Αποτυχία ανανέωσης συνόλων εργαλείων',
    skillEnabled: 'Δεξιότητα ενεργοποιήθηκε',
    skillDisabled: 'Δεξιότητα απενεργοποιήθηκε',
    toolsetEnabled: 'Σύνολο εργαλείων ενεργοποιήθηκε',
    toolsetDisabled: 'Σύνολο εργαλείων απενεργοποιήθηκε',
    appliesToNewSessions: name => `Το ${name} ισχύει για νέες συνεδρίες.`,
    failedToUpdate: name => `Αποτυχία ενημέρωσης ${name}`,
    sortMostUsed: 'Πιο συχνά',
    sortAlpha: 'Α–Ω',
    sortMostUsedDesc: '↓ Πιο συχνά',
    sortLeastUsedAsc: '↑ Λιγότερο συχνά',
    enableAll: 'Ενεργοποίηση όλων',
    disableAll: 'Απενεργοποίηση όλων',
    disableUnused: 'Απενεργοποίηση αχρησιμοποίητων',
    bulkUpdated: count => `Ενημερώθηκε ${count} ${count === 1 ? 'στοιχείο' : 'στοιχεία'} για νέες συνεδρίες.`,
    bulkNoChange: 'Τίποτα προς αλλαγή.',
    usageCount: count => `χρησιμοποιήθηκε ${count}×`,
    provenance: {
      agent: 'Μαθημένο',
      bundled: 'Ενσωματωμένο',
      hub: 'Κόμβος'
    },
    emptyNoneFound: noun => `Δεν βρέθηκαν ${noun}`,
    emptyNothingMatches: query => `Κανένα αποτέλεσμα για «${query}».`,
    emptyNoneAvailable: noun => `Δεν υπάρχουν ακόμη ${noun}.`,
    changesApplyNewSessions: 'Οι αλλαγές ισχύουν για νέες συνεδρίες.',
    skillUpdated: 'Η δεξιότητα ενημερώθηκε',
    edit: 'Επεξεργασία',
    archive: 'Αρχειοθέτηση',
    skillArchivedTitle: 'Η δεξιότητα αρχειοθετήθηκε',
    skillArchivedMessage: 'Επαναφορά μέσω openamer curator restore.',
    hub: {
      searchPlaceholder: 'Αναζήτηση στον κόμβο δεξιοτήτων',
      search: 'Αναζήτηση',
      searching: 'Αναζήτηση...',
      connectingHubs: 'Σύνδεση με κόμβους δεξιοτήτων...',
      connectedHubs: 'Συνδεδεμένοι κόμβοι:',
      featured: 'Προτεινόμενες δεξιότητες',
      landingHint:
        'Αναζητήστε στον κόμβο για να περιηγηθείτε σε δεξιότητες προς εγκατάσταση από τον επίσημο κατάλογο, το GitHub και πηγές κοινότητας.',
      noResults: 'Δεν βρέθηκαν δεξιότητες που να ταιριάζουν στον κόμβο.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'αποτέλεσμα' : 'αποτελέσματα'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Λήξη χρόνου: ${sources}`,
      installed: 'Εγκατεστημένο',
      install: 'Εγκατάσταση',
      installing: 'Εγκατάσταση...',
      uninstall: 'Απεγκατάσταση',
      uninstalling: 'Απεγκατάσταση...',
      updateAll: 'Ενημέρωση εγκατεστημένων',
      updating: 'Ενημέρωση...',
      preview: 'Προεπισκόπηση',
      scan: 'Σάρωση',
      scanning: 'Γίνεται σάρωση...',
      close: 'Κλείσιμο',
      files: 'Αρχεία',
      noReadme: 'Αυτή η δεξιότητα δεν έχει προεπισκόπηση SKILL.md.',
      trust: {
        builtin: 'ενσωματωμένο',
        trusted: 'αξιόπιστο',
        community: 'κοινότητα'
      },
      verdictSafe: 'Ασφαλές',
      verdictCaution: 'Προσοχή',
      verdictDangerous: 'Επικίνδυνο',
      policyAllow: 'Η εγκατάσταση επιτρέπεται',
      policyAsk: 'Έλεγχος πριν από την εγκατάσταση',
      policyBlock: 'Η εγκατάσταση αποκλείστηκε από την πολιτική',
      findings: count => `${count} ${count === 1 ? 'εύρημα' : 'ευρήματα'}`,
      noFindings: 'Δεν βρέθηκαν θέματα ασφαλείας.',
      installStarted: name => `Γίνεται εγκατάσταση ${name}...`,
      uninstallStarted: name => `Γίνεται απεγκατάσταση ${name}...`,
      updateStarted: 'Ενημέρωση εγκατεστημένων δεξιοτήτων...',
      actionFailed: 'Η ενέργεια δεξιότητας απέτυχε',
      actionLog: 'Καταγραφή ενεργειών',
      loadFailed: 'Αποτυχία φόρτωσης του κέντρου δεξιοτήτων',
      previewFailed: 'Αποτυχία προεπισκόπησης δεξιότητας',
      scanFailed: 'Αποτυχία σάρωσης ασφαλείας',
      searchFailed: 'Αποτυχία αναζήτησης στο κέντρο'
    },
    tabPlugins: 'Πρόσθετα',
    searchPlugins: 'Αναζήτηση πρόσθετων...',
    pluginsCount: n => `${n} πρόσθετα`,
    pluginsEmptyTitle: 'Δεν βρέθηκαν πρόσθετα',
    pluginsEmptyDesc:
      'Εγκαταστήστε ένα από ένα αποθετήριο Git παραπάνω — τα πρόσθετα agent παραμένουν ανενεργά μέχρι να ενεργοποιηθούν.',
    pluginsNoMatch: 'Κανένα πρόσθετο δεν ταιριάζει σε αυτή την αναζήτηση',
    pluginsLoadFailed: 'Δεν ήταν δυνατή η φόρτωση των πρόσθετων',
    pluginsInstall: 'Εγκατάσταση',
    pluginsInstallOk: name => `Το πρόσθετο "${name}" εγκαταστάθηκε`,
    pluginsInstallFailed: 'Η εγκατάσταση απέτυχε',
    pluginsInstallPlaceholder: 'ιδιοκτήτης/αποθετήριο ή https://github.com/ιδιοκτήτης/αποθετήριο',
    pluginsRescan: 'Επανασάρωση',
    pluginsRescanFailed: 'Η επανασάρωση απέτυχε',
    pluginsStatusDisabled: 'απενεργοποιημένο',
    pluginsStatusEnabled: 'ενεργοποιημένο',
    pluginsSearchFailed: 'Η αναζήτηση στο GitHub απέτυχε',
    pluginsDiscoverAction: query => `Αναζήτηση στο GitHub για "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} αποθετήρια με ετικέτα openamer-plugin για "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Τίποτα στο GitHub για "${query}" — η αναζήτηση βρίσκει μόνο αποθετήρια με το θέμα openamer-plugin, και η αναζήτηση στο GitHub χωρίς ταυτοποίηση έχει περιορισμό ρυθμού. Εγκαταστήστε έναν ακριβή ιδιοκτήτη/αποθετήριο παραπάνω.`,
    pluginsStatusInactive: 'ανενεργό',
    pluginsToggleFailed: 'Δεν ήταν δυνατή η αλλαγή κατάστασης του πρόσθετου'
  },
  starmap: {
    title: 'Γράφημα μνήμης',
    subtitle: (nodes, clusters) => `${nodes} δεξιότητες σε ${clusters} κατηγορίες`,
    close: 'Κλείσιμο γραφήματος μνήμης',
    refresh: 'Ανανέωση',
    memory: 'Μνήμη',
    filterAll: 'Όλες',
    filterUsed: 'Σε χρήση',
    filterLearned: 'Μαθημένες',
    viewGraph: 'Γράφημα',
    loadFailed: 'Δεν ήταν δυνατή η φόρτωση του γραφήματος μνήμης',
    loading: 'Φόρτωση…',
    emptyTitle: 'Δεν έχει μαθητεί τίποτα ακόμη',
    emptyDesc: 'Καθώς το OpenAmer δημιουργεί δεξιότητες και μνήμες για την εργασία σας, εμφανίζονται εδώ.',
    share: 'Κοινή χρήση χάρτη',
    shareHint:
      'Αντιγράψτε τον κώδικα για να μοιραστείτε αυτόν τον χάρτη ή επικολλήστε έναν για φόρτωση. Περιλαμβάνει μόνο τη διάταξη, όχι το κείμενο της μνήμης ή των δεξιοτήτων σας.',
    shareTitle: 'Εισαγωγή / εξαγωγή χάρτη',
    sharePlaceholder: 'Επικολλήστε έναν κώδικα χάρτη…',
    copy: 'Αντιγραφή κώδικα χάρτη',
    copied: 'Αντιγράφηκε!',
    importMap: 'Εισαγωγή χάρτη',
    importBtn: 'Φόρτωση',
    importEmpty: 'Επικολλήστε έναν κώδικα χάρτη για να τον φορτώσετε.',
    importSuccess: nodes => `Φορτώθηκε ένας χάρτης με ${nodes} ${nodes === 1 ? 'κόμβος' : 'κόμβοι'}.`,
    importedBadge: 'εισαγόμενος χάρτης',
    resetToMine: 'Πίσω στον χάρτη μου'
  },
  agents: {
    close: 'Κλείσιμο πρακτόρων',
    title: 'Δέντρο δημιουργίας',
    subtitle: 'Ζωντανή δραστηριότητα υποπρακτόρων για τον τρέχοντα γύρο.',
    emptyTitle: 'Δεν υπάρχουν ενεργοί υποπράκτορες',
    emptyDesc: 'Όταν ένας γύρος αναθέτει εργασία, οι θυγατρικοί πράκτορες μεταδίδουν την πρόοδό τους εδώ.',
    running: 'Σε εκτέλεση',
    failed: 'Απέτυχε',
    done: 'Ολοκληρώθηκε',
    streaming: 'Ροή',
    files: 'Αρχεία',
    moreFiles: count => `+${count} περισσότερα αρχεία`,
    delegation: index => `Ανάθεση ${index}`,
    workers: count => `${count} εργάτες`,
    workersActive: count => `${count} ενεργοί`,
    agentsCount: count => `${count} ${count === 1 ? 'πράκτορας' : 'πράκτορες'}`,
    activeCount: count => `${count} ενεργοί`,
    failedCount: count => `${count} απέτυχαν`,
    toolsCount: count => `${count} εργαλεία`,
    filesCount: count => `${count} αρχεία`,
    updatedAgo: age => `ενημερώθηκε ${age}`,
    ageNow: 'τώρα',
    ageSeconds: seconds => `πριν ${seconds} δευτ.`,
    ageMinutes: minutes => `πριν ${minutes} λεπ.`,
    ageHours: hours => `πριν ${hours} ώρ.`,
    ageDays: days => `πριν ${days} ημ.`,
    durationSeconds: seconds => `${seconds} δ`,
    durationMinutes: (minutes, seconds) => `${minutes} λ ${seconds} δ`,
    tokens: value => `${value} διακ.`
  },
  commandCenter: {
    close: 'Κλείσιμο κέντρου εντολών',
    paletteTitle: 'Παλέτα εντολών',
    back: 'Πίσω',
    searchPlaceholder: 'Αναζήτηση συνεδριών, προβολών και ενεργειών',
    goTo: 'Μετάβαση σε',
    goToSession: 'Μετάβαση σε συνεδρία',
    branches: 'Κλάδοι',
    commands: 'Εντολές',
    startInBranch: branch => `Νέα συνομιλία σε ${branch}`,
    commandCenter: 'Κέντρο εντολών',
    appearance: 'Εμφάνιση',
    settings: 'Ρυθμίσεις',
    changeTheme: 'Αλλαγή θέματος',
    changeColorMode: 'Αλλαγή λειτουργίας χρώματος…',
    pets: {
      title: 'Κατοικίδια',
      placeholder: 'Αναζήτηση κατοικιδίων…',
      loading: 'Φόρτωση γκαλερί petdex…',
      error: 'Δεν ήταν δυνατή η πρόσβαση στη γκαλερί petdex.',
      staleBackend:
        'Επανεκκινήστε το OpenAmer για να χρησιμοποιήσετε κατοικίδια — το backend είναι παλαιότερο από αυτή τη λειτουργία.',
      empty: 'Κανένα κατοικίδιο δεν ταιριάζει.',
      turnOff: 'Απενεργοποίηση',
      turnOn: 'Ενεργοποίηση',
      installed: 'Εγκατεστημένο',
      generatedTag: 'Δημιουργήθηκε',
      adoptFailed: 'Δεν ήταν δυνατή η υιοθέτηση αυτού του κατοικιδίου.',
      toggleFailed: 'Δεν ήταν δυνατή η εναλλαγή του κατοικιδίου.',
      noneAvailable: 'Δεν υπάρχουν διαθέσιμα κατοικίδια — επιλέξτε ένα παρακάτω για εγκατάσταση.'
    },
    generatePet: {
      title: 'Δημιουργία κατοικιδίου',
      placeholder: 'Περιγράψτε ένα κατοικίδιο για δημιουργία…',
      promptHint: 'Πληκτρολογήστε μια περιγραφή και πατήστε Enter για να δημιουργηθούν τέσσερις εμφανίσεις.',
      readyHint: 'Πατήστε Enter για να δημιουργηθούν τέσσερις εμφανίσεις από την περιγραφή σας.',
      generate: 'Δημιουργία',
      generating: 'Δημιουργία…',
      retry: 'Επανάληψη',
      hatch: 'Εκκόλαψη',
      spawning: 'Δημιουργία…',
      hatching: 'Εκκολάπτεται το κατοικίδιό σας…',
      hatchingSub: 'Το ζωντανεύουμε…',
      hatched: 'Εκκολάφθηκε!',
      hatchRow: (_state, done, total) => `Σχεδίαση καρέ ${done} από ${total}…`,
      hatchComposing: 'Το συναρμολογούμε…',
      hatchSaving: 'Σχεδόν έτοιμο…',
      namePlaceholder: 'Ονομάστε το κατοικίδιό σας',
      staleBackend: 'Ενημερώστε το OpenAmer για δημιουργία κατοικιδίων.',
      backgroundHint: 'Μπορείτε να το κλείσετε — το OpenAmer θα σας ειδοποιήσει όταν ολοκληρωθεί.',
      slowProviderHint: 'Αυτό μπορεί να διαρκέσει αρκετά λεπτά',
      remix: 'Ανάμειξη',
      remixConfirmTitle: 'Παραλλαγή αυτής της εμφάνισης;',
      remixConfirmBody: 'Αυτό δημιουργεί ένα νέο σύνολο προτάσεων με αφετηρία αυτήν. Μπορεί να διαρκέσει αρκετά λεπτά.',
      genericError: 'Η δημιουργία απέτυχε — δοκιμάστε ξανά ή επιλέξτε μια πρόταση.',
      referenceImageTooLarge: 'Η εικόνα αναφοράς είναι πολύ μεγάλη. Χρησιμοποιήστε μία κάτω από 16 MB.',
      referenceImageInvalid: 'Δεν ήταν δυνατή η ανάγνωση αυτής της εικόνας αναφοράς. Δοκιμάστε PNG, JPG, WebP ή GIF.',
      adopt: 'Υιοθέτηση',
      startOver: 'Από την αρχή'
    },
    installTheme: {
      title: 'Εγκατάσταση θέματος…',
      pageTitle: 'Εγκατάσταση θέματος',
      placeholder: 'Αναζήτηση στο VS Code Marketplace...',
      loading: 'Αναζήτηση στο Marketplace...',
      error: 'Δεν ήταν δυνατή η πρόσβαση στο Marketplace.',
      empty: 'Δεν βρέθηκαν θέματα που ταιριάζουν.',
      install: 'Εγκατάσταση',
      installing: 'Εγκατάσταση...',
      installed: 'Εγκαταστάθηκε',
      installs: count => `${count} εγκαταστάσεις`
    },
    settingsFields: 'Πεδία ρυθμίσεων',
    mcpServers: 'Διακομιστές MCP',
    archivedChats: 'Αρχειοθετημένες συνομιλίες',
    sections: {
      maintenance: 'Συντήρηση',
      sessions: 'Συνεδρίες',
      system: 'Σύστημα',
      usage: 'Χρήση'
    },
    sectionDescriptions: {
      maintenance: 'Διαγνωστικά, αντίγραφα ασφαλείας, επιμελητής και δεδομένα μνήμης',
      sessions: 'Αναζήτηση και διαχείριση συνεδριών',
      system: 'Κατάσταση, αρχεία καταγραφής και ενέργειες συστήματος',
      usage: 'Δραστηριότητα token, κόστους και δεξιοτήτων με την πάροδο του χρόνου'
    },
    nav: {
      newChat: {
        title: 'Νέα συνεδρία',
        detail: 'Έναρξη νέας συνεδρίας'
      },
      settings: {
        title: 'Ρυθμίσεις',
        detail: 'Διαμόρφωση της εφαρμογής OpenAmer'
      },
      skills: {
        title: 'Δυνατότητες',
        detail: 'Δεξιότητες, εργαλεία και διακομιστές MCP'
      },
      messaging: {
        title: 'Μηνύματα',
        detail: 'Ρύθμιση Telegram, Slack, Discord και άλλων'
      },
      artifacts: {
        title: 'Αντικείμενα',
        detail: 'Περιήγηση στα παραγόμενα αποτελέσματα'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Πίνακας συνεδριών',
        detail: 'Αναζήτηση, καρφίτσωμα και διαχείριση συνεδριών'
      },
      system: {
        title: 'Πίνακας συστήματος',
        detail: 'Κατάσταση πύλης, αρχεία καταγραφής, επανεκκίνηση/ενημέρωση'
      },
      usage: {
        title: 'Πίνακας χρήσης',
        detail: 'Δραστηριότητα token, κόστους και δεξιοτήτων'
      }
    },
    providerNavigate: 'Πλοήγηση',
    providerSessions: 'Συνεδρίες',
    refresh: 'Ανανέωση',
    refreshing: 'Ανανέωση...',
    noResults: 'Δεν βρέθηκαν αποτελέσματα.',
    pinSession: 'Καρφίτσωμα συνεδρίας',
    unpinSession: 'Ξεκαρφίτσωμα συνεδρίας',
    exportSession: 'Εξαγωγή συνεδρίας',
    deleteSession: 'Διαγραφή συνεδρίας',
    noSessions: 'Δεν υπάρχουν συνεδρίες ακόμη.',
    gatewayRunning: 'Η πύλη μηνυμάτων εκτελείται',
    gatewayStopped: 'Η πύλη μηνυμάτων σταμάτησε',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ενεργές συνεδρίες ${count}`,
    restartGateway: 'Επανεκκίνηση πύλης',
    gatewayRestartFailed: 'Η επανεκκίνηση της πύλης απέτυχε.',
    updateOpenAmer: 'Ενημέρωση OpenAmer',
    actionRunning: 'εκτελείται',
    actionDone: 'ολοκληρώθηκε',
    actionFailed: 'απέτυχε',
    actionStartedWaiting: 'Η ενέργεια ξεκίνησε, αναμονή κατάστασης...',
    loadingStatus: 'Φόρτωση κατάστασης...',
    recentLogs: 'Πρόσφατα αρχεία καταγραφής',
    noLogs: 'Δεν έχουν φορτωθεί αρχεία καταγραφής ακόμη.',
    days: count => `${count}ημ.`,
    statSessions: 'Συνεδρίες',
    statApiCalls: 'Κλήσεις API',
    statTokens: 'Διακριτικά εισ./εξ.',
    statCost: 'Εκτ. κόστος',
    actualCost: cost => `πραγματικό ${cost}`,
    loadingUsage: 'Φόρτωση χρήσης...',
    noUsage: period => `Δεν υπάρχει χρήση τις τελευταίες ${period} ημέρες.`,
    retry: 'Επανάληψη',
    dailyTokens: 'Ημερήσια διακριτικά',
    input: 'Είσοδος',
    output: 'Έξοδος',
    noDailyActivity: 'Καμία ημερήσια δραστηριότητα.',
    topModels: 'Κορυφαία μοντέλα',
    noModelUsage: 'Καμία χρήση μοντέλων ακόμη.',
    topSkills: 'Κορυφαίες δεξιότητες',
    noSkillActivity: 'Καμία δραστηριότητα δεξιοτήτων ακόμη.',
    actions: count => `${count} ενέργειες`,
    logFile: 'Αρχείο καταγραφής',
    logLevel: 'Επίπεδο',
    logSearchPlaceholder: 'Φιλτράρισμα γραμμών καταγραφής...',
    maintenance: {
      runOps: 'Διαγνωστικά',
      doctor: 'Εκτέλεση ελέγχου',
      doctorDesc: 'Έλεγχος υγείας εγκατάστασης, ρυθμίσεων και παρόχων',
      securityAudit: 'Έλεγχος ασφαλείας',
      securityAuditDesc: 'Σάρωση ρυθμίσεων και δεξιοτήτων για επικίνδυνες επιλογές',
      backup: 'Δημιουργία αντιγράφου ασφαλείας',
      backupDesc: 'Συμπίεση ρυθμίσεων, μνημών, δεξιοτήτων και συνεδριών',
      debugShare: 'Κοινή χρήση αποσφαλμάτωσης',
      debugShareDesc:
        'Ανεβάστε αναφορά με αποκρυμμένα στοιχεία + αρχεία καταγραφής, λάβετε συνδέσμους κοινής χρήσης (αυτόματη διαγραφή σε 6 ώρες)',
      debugShareRunning: 'Μεταφόρτωση αναφοράς αποσφαλμάτωσης...',
      debugShareLinks: 'Σύνδεσμοι κοινής χρήσης',
      debugShareFailed: 'Η κοινή χρήση αποσφαλμάτωσης απέτυχε',
      copyLink: 'Αντιγραφή συνδέσμου',
      linkCopied: 'Ο σύνδεσμος αντιγράφηκε',
      curator: 'Επιμελητής δεξιοτήτων',
      curatorDesc: 'Έλεγχος παρασκηνίου που αρχειοθετεί παρωχημένες δεξιότητες που δημιουργήθηκαν από πράκτορες',
      curatorPaused: 'Σε παύση',
      curatorActive: 'Ενεργό',
      curatorDisabled: 'Απενεργοποιημένο',
      curatorLastRun: when => `Τελευταία εκτέλεση ${when}`,
      curatorNeverRan: 'Δεν εκτελέστηκε ποτέ',
      pause: 'Παύση',
      resume: 'Συνέχιση',
      runNow: 'Εκτέλεση τώρα',
      memoryData: 'Δεδομένα μνήμης',
      memoryDataDesc: 'Ενσωματωμένα αρχεία μνήμης που εισάγονται σε κάθε συνεδρία',
      memoryProvider: name => `Ενεργός πάροχος: ${name}`,
      builtinMemory: 'ενσωματωμένο',
      memoryFile: 'Μνήμη πράκτορα (MEMORY.md)',
      userFile: 'Προφίλ χρήστη (USER.md)',
      bytes: size => size,
      empty: 'κενό',
      resetMemory: 'Επαναφορά μνήμης',
      resetUser: 'Επαναφορά προφίλ',
      resetAll: 'Επαναφορά και των δύο',
      resetConfirm: target => `Διαγραφή ${target}; Αυτή η ενέργεια δεν μπορεί να αναιρεθεί.`,
      resetDone: files => `Διαγράφηκε ${files}.`,
      resetFailed: 'Η επαναφορά μνήμης απέτυχε',
      actionStarted: name => `${name} ξεκίνησε — παρακολούθηση αρχείου καταγραφής...`,
      actionFailed: name => `Το ${name} απέτυχε να ξεκινήσει`,
      running: 'Εκτελείται...',
      viewLog: 'Μητρώο ενεργειών'
    }
  },
  messaging: {
    search: 'Αναζήτηση μηνυμάτων...',
    loading: 'Φόρτωση πλατφορμών μηνυμάτων...',
    loadFailed: 'Αποτυχία φόρτωσης πλατφορμών μηνυμάτων',
    states: {
      connected: 'Συνδεδεμένο',
      connecting: 'Σύνδεση...',
      disabled: 'Ανενεργό',
      fatal: 'Σφάλμα',
      gateway_stopped: 'Η πύλη μηνυμάτων σταμάτησε',
      not_configured: 'Χρειάζεται ρύθμιση',
      pending_restart: 'Απαιτείται επανεκκίνηση',
      retrying: 'Επανάληψη...',
      startup_failed: 'Αποτυχία εκκίνησης'
    },
    unknown: 'Άγνωστο',
    hintPendingRestart: 'Επανεκκινήστε την πύλη από τη γραμμή κατάστασης για να εφαρμοστεί αυτή η αλλαγή.',
    hintGatewayStopped: 'Ξεκινήστε την πύλη από τη γραμμή κατάστασης για σύνδεση.',
    credentialsSet: 'Διαπιστευτήρια ορίστηκαν',
    needsSetup: 'Χρειάζεται ρύθμιση',
    gatewayStopped: 'Η πύλη μηνυμάτων σταμάτησε',
    getCredentials: 'Λήψη διαπιστευτηρίων',
    openSetupGuide: 'Άνοιγμα οδηγού ρύθμισης',
    required: 'Απαιτείται',
    recommended: 'Συνιστάται',
    advanced: count => `Για προχωρημένους (${count})`,
    noTokenNeeded:
      'Αυτή η πλατφόρμα δεν χρειάζεται διακριτικό εδώ. Χρησιμοποιήστε τον οδηγό ρύθμισης παραπάνω και, στη συνέχεια, ενεργοποιήστε την παρακάτω.',
    enabled: 'Ενεργό',
    disabled: 'Ανενεργό',
    unsavedChanges: 'Μη αποθηκευμένες αλλαγές',
    saving: 'Αποθήκευση...',
    saveChanges: 'Αποθήκευση αλλαγών',
    saved: 'Αποθηκεύτηκε',
    replaceValue: 'Αντικατάσταση τρέχουσας τιμής',
    openDocs: 'Άνοιγμα τεκμηρίωσης',
    clearField: key => `Καθαρισμός ${key}`,
    enableAria: name => `Ενεργοποίηση ${name}`,
    disableAria: name => `Απενεργοποίηση ${name}`,
    platformEnabled: name => `${name} ενεργό`,
    platformDisabled: name => `${name} ανενεργό`,
    restartToApply: 'Η αλλαγή ισχύει μετά από επανεκκίνηση της πύλης.',
    setupSaved: name => `Η ρύθμιση ${name} αποθηκεύτηκε`,
    restartToReconnect: 'Τα νέα διαπιστευτήρια ισχύουν μετά από επανεκκίνηση της πύλης.',
    keyCleared: key => `${key} καθαρίστηκε`,
    setupUpdated: name => `Η ρύθμιση ${name} ενημερώθηκε.`,
    failedUpdate: name => `Αποτυχία ενημέρωσης ${name}`,
    failedSave: name => `Αποτυχία αποθήκευσης ${name}`,
    failedClear: key => `Αποτυχία καθαρισμού ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Διακριτικό bot',
        help: 'Δημιουργήστε bot με @BotFather και επικολλήστε το διακριτικό που σας δίνει.',
        placeholder: 'Επικόλληση διακριτικού bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Επιτρεπόμενα ID χρηστών Telegram',
        help: 'Συνιστάται. Αριθμητικά ID με διαχωριστικό κόμμα από το @userinfobot. Χωρίς αυτό, οποιοσδήποτε μπορεί να στείλει DM στο bot σας.'
      },
      TELEGRAM_PROXY: {
        label: 'URL διακομιστή μεσολάβησης',
        help: 'Απαιτείται μόνο σε δίκτυα όπου το Telegram είναι αποκλεισμένο.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Διακριτικό bot',
        help: 'Δημιουργήστε μια εφαρμογή στο Discord Developer Portal, προσθέστε ένα bot και έπειτα επικολλήστε το token του.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Επιτρεπόμενα Discord user ID',
        help: 'Συνιστάται. Discord user ID με διαχωριστικό κόμμα.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Στυλ απάντησης',
        help: 'first, all ή off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Επιτρέψτε όλους τους χρήστες Discord',
        help: 'Μόνο για ανάπτυξη. Όταν είναι true, οποιοσδήποτε μπορεί να στείλει DM στο bot χωρίς λίστα επιτρεπόμενων.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID κύριου καναλιού',
        help: 'Κανάλι όπου το bot στέλνει προληπτικά μηνύματα (έξοδος cron, υπενθυμίσεις).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Όνομα κύριου καναλιού',
        help: 'Εμφανιζόμενο όνομα του κύριου καναλιού στα αρχεία καταγραφής και στην έξοδο κατάστασης.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Επιτρέψτε όλους τους χρήστες iMessage',
        help: 'Όταν είναι true, παραλείψτε τη λίστα επιτρεπόμενων του BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Επιτρέψτε όλους τους χρήστες Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Κύριο κανάλι'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Επιτρέψτε όλους τους χρήστες QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Κύριο κανάλι QQ',
        help: 'Προεπιλεγμένο κανάλι ή ομάδα για την παράδοση cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Όνομα κύριου καναλιού QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Διακριτικό bot Slack',
        help: 'Χρησιμοποιήστε το bot token από τα OAuth & Permissions μετά την εγκατάσταση της εφαρμογής Slack σας.',
        placeholder: 'Επικόλληση token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token εφαρμογής Slack',
        help: 'Χρησιμοποιήστε το token επιπέδου εφαρμογής που απαιτείται για τη λειτουργία Socket.',
        placeholder: 'Επικόλληση token εφαρμογής Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Επιτρεπόμενα ID χρηστών Slack',
        help: 'Συνιστάται. ID χρηστών Slack χωρισμένα με κόμματα.'
      },
      MATTERMOST_URL: {
        label: 'URL διακομιστή',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Διακριτικό bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Επιτρεπόμενα ID χρηστών',
        help: 'Συνιστάται. ID χρηστών Mattermost χωρισμένα με κόμματα.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL κεντρικού διακομιστή',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token πρόσβασης'
      },
      MATRIX_USER_ID: {
        label: 'ID χρήστη bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Επιτρεπόμενα ID χρηστών Matrix',
        help: 'Συνιστάται. ID χρηστών χωρισμένα με κόμματα σε μορφή @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL γέφυρας Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL μιας ενεργής γέφυρας REST signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Αριθμός τηλεφώνου',
        help: 'Ο αριθμός που έχει καταχωριστεί στη γέφυρα signal-cli σας.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Επιτρεπόμενοι χρήστες Signal',
        help: 'Συνιστάται. Αναγνωριστικά Signal χωρισμένα με κόμματα.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ενεργοποίηση γέφυρας WhatsApp',
        help: 'Ορίζεται αυτόματα από τον διακόπτη παρακάτω. Αφήστε το ως έχει εκτός αν γνωρίζετε ότι το χρειάζεστε.'
      },
      WHATSAPP_MODE: {
        label: 'Λειτουργία γέφυρας'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Επιτρεπόμενοι χρήστες WhatsApp',
        help: 'Συνιστάται. Τηλέφωνα ή αναγνωριστικά WhatsApp χωρισμένα με κόμμα.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Αναζήτηση webhooks...',
    loading: 'Φόρτωση webhooks...',
    loadFailed: 'Αποτυχία φόρτωσης webhooks',
    subscriptions: (count: number) => `Συνδρομές (${count})`,
    hint: 'Οι αλλαγές συνδρομών επαναφορτώνονται άμεσα μόλις εκτελείται ο δέκτης. Οι απενεργοποιημένες συνδρομές απορρίπτουν εισερχόμενα συμβάντα.',
    empty: 'Δεν υπάρχουν ακόμη συνδρομές webhook.',
    disabledTitle: 'Ο δέκτης webhook είναι απενεργοποιημένος',
    disabledBody:
      'Τα webhooks αποτελούν ξεχωριστή πλατφόρμα gateway. Ενεργοποιήστε τα εδώ για να δέχεστε εισερχόμενα συμβάντα HTTP· τα κανάλια συνομιλίας χρειάζονται μόνο όταν μια συνδρομή παραδίδει σε Telegram, Discord, Slack ή άλλο κανάλι.',
    enable: 'Ενεργοποίηση webhooks',
    enabling: 'Ενεργοποίηση...',
    enabled: (name: string) => `Ενεργό: "${name}"`,
    disabled: (name: string) => `Ανενεργό: "${name}"`,
    enableRow: 'Ενεργοποίηση',
    disableRow: 'Απενεργοποίηση',
    delete: 'Διαγραφή',
    deleting: 'Διαγραφή...',
    deleted: 'Το webhook διαγράφηκε',
    deleteTitle: 'Διαγραφή webhook',
    deleteDescPrefix: 'Αυτό θα αφαιρέσει οριστικά ',
    deleteDescSuffix: '. Δεν είναι δυνατή η αναστροφή.',
    deleteFailed: (name: string) => `Αποτυχία διαγραφής του "${name}"`,
    toggleFailed: (name: string) => `Αποτυχία ενημέρωσης του "${name}"`,
    newSubscription: 'Νέα συνδρομή',
    restarting: 'Επανεκκίνηση της πύλης...',
    restartNeeded:
      'Τα webhooks είναι ενεργοποιημένα, αλλά η πύλη πρέπει να επανεκκινήσει πριν μπορεί να τεθεί σε λειτουργία ο παραλήπτης.',
    restartGateway: 'Επανεκκίνηση πύλης',
    restartingGateway: 'Επανεκκίνηση...',
    restartFailed: (detail: string) => `Η επανεκκίνηση της πύλης απέτυχε${detail}`,
    enabledRestarting: 'Τα webhooks ενεργοποιήθηκαν· επανεκκίνηση της πύλης...',
    all: '(όλα)',
    deliverOnly: 'παράδοση μόνο',
    createdTitle: 'Η συνδρομή δημιουργήθηκε',
    createdSecretHint: 'Αντιγράψτε το secret τώρα — εμφανίζεται μόνο μία φορά.',
    webhookUrl: 'URL ειδοποίησης',
    secretOnce: 'Secret (εμφανίζεται μία φορά)',
    done: 'Τέλος',
    fieldName: 'Όνομα',
    fieldNamePlaceholder: 'π.χ. github-push',
    fieldDescription: 'Περιγραφή',
    fieldDescriptionPlaceholder: 'Τι κάνει αυτό το webhook (προαιρετικό)',
    fieldEvents: 'Συμβάντα',
    fieldEventsPlaceholder: 'χωρισμένα με κόμμα, αφήστε κενό για όλα',
    fieldSkills: 'Δεξιότητες',
    fieldSkillsPlaceholder: 'ονόματα δεξιοτήτων χωρισμένα με κόμμα (προαιρετικά)',
    fieldDeliver: 'Παράδοση σε',
    fieldDeliverOnly: 'Αποστολή μόνο φορτίου',
    fieldPrompt: 'Προτροπή',
    fieldPromptPlaceholder: 'Οδηγίες για τον πράκτορα όταν ενεργοποιείται αυτό το webhook (προαιρετικό)',
    nameRequired: 'Απαιτείται όνομα',
    create: 'Δημιουργία',
    creating: 'Δημιουργία...',
    created: 'Δημιουργήθηκε',
    createFailed: (detail: string) => `Αποτυχία δημιουργίας: ${detail}`,
    copy: 'Αντιγραφή',
    deliverOptions: {
      log: 'Καταγραφή',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ηλ. ταχυδρομείο',
      github_comment: 'Σχόλιο GitHub'
    }
  },
  profiles: {
    close: 'Κλείσιμο προφίλ',
    nameHint: 'Πεζά γράμματα, ψηφία, παύλες και κάτω παύλες. Πρέπει να ξεκινά με γράμμα ή ψηφίο.',
    title: 'Προφίλ',
    count: count => `${count} ${count === 1 ? 'προφίλ' : 'προφίλ'}`,
    search: 'Αναζήτηση προφίλ...',
    loading: 'Φόρτωση προφίλ...',
    newProfile: 'Νέο προφίλ',
    allProfiles: 'Όλα τα προφίλ',
    showAllProfiles: 'Εμφάνιση όλων των προφίλ',
    switchToProfile: name => `Εναλλαγή σε ${name}`,
    manageProfiles: 'Διαχείριση προφίλ…',
    actionsFor: name => `Ενέργειες για ${name}`,
    color: 'Χρώμα…',
    colorFor: name => `Χρώμα για ${name}`,
    setColor: color => `Ορισμός χρώματος ${color}`,
    autoColor: 'Αυτόματο',
    noProfiles: 'Δεν υπάρχουν προφίλ ακόμη.',
    selectPrompt: 'Επιλέξτε ένα προφίλ για να δείτε τις λεπτομέρειες.',
    refresh: 'Ανανέωση προφίλ',
    refreshing: 'Γίνεται ανανέωση προφίλ',
    default: 'προεπιλεγμένο',
    skills: count => `${count} ${count === 1 ? 'δεξιότητα' : 'δεξιότητες'}`,
    env: 'Περιβάλλον',
    defaultBadge: 'Προεπιλεγμένο',
    rename: 'Μετονομασία',
    renameMenu: 'Μετονομασία…',
    editSoul: 'Επεξεργασία SOUL.md…',
    copySetup: 'Αντιγραφή ρύθμισης',
    copying: 'Αντιγραφή...',
    modelLabel: 'Μοντέλο',
    skillsLabel: 'Δεξιότητες',
    notSet: 'Δεν έχει οριστεί',
    soulDesc: 'Οι οδηγίες συστήματος και προσωπικότητας που είναι ενσωματωμένες σε αυτό το προφίλ.',
    soulOptional: 'προαιρετικό',
    soulPlaceholder: mode => `Οι οδηγίες συστήματος / προσωπικότητας για αυτό το προφίλ.
Αφήστε κενό για να διατηρήσετε το προεπιλεγμένο ${mode}.`,
    soulPlaceholderCloned: 'αντιγράφηκε',
    soulPlaceholderEmpty: 'κενό',
    unsavedChanges: 'Αποθηκευμένες αλλαγές',
    loadingSoul: 'Φόρτωση SOUL.md...',
    emptySoul: 'Κενό SOUL.md — ξεκινήστε τη συγγραφή του persona...',
    saving: 'Αποθήκευση...',
    saveSoul: 'Αποθήκευση SOUL.md',
    deleteTitle: 'Διαγραφή προφίλ;',
    deleteDescPrefix: 'Αυτό θα διαγράψει το ',
    deleteDescMid: ' και θα αφαιρέσει τον κατάλογό του ',
    deleteDescSuffix: '. Αυτή η ενέργεια είναι μη αναστρέψιμη.',
    deleting: 'Διαγραφή...',
    createDesc: 'Τα προφίλ είναι ανεξάρτητα περιβάλλοντα OpenAmer: ξεχωριστή ρυθμίση, δεξιότητες και SOUL.md.',
    nameLabel: 'Όνομα',
    cloneFrom: 'Αντιγραφή από',
    cloneFromNone: 'Κανένα (κενό)',
    cloneFromDesc: 'Αντιγράφει τη ρυθμίση, τις δεξιότητες και το SOUL.md από το επιλεγμένο προφίλ πηγής.',
    cloneFromDefault: 'Αντιγραφή από προεπιλεγμένο',
    cloneFromDefaultDesc: 'Αντιγραφή ρυθμίσεων, δεξιοτήτων και SOUL.md από το προεπιλεγμένο προφίλ σας.',
    invalidName: hint => `Μη έγκυρο όνομα. ${hint}`,
    nameRequired: 'Το όνομα είναι υποχρεωτικό.',
    creating: 'Δημιουργία...',
    createAction: 'Δημιουργία προφίλ',
    renameTitle: 'Μετονομασία προφίλ',
    renameDescPrefix: 'Η μετονομασία ενημερώνει τον κατάλογο του προφίλ και τυχόν σενάρια wrapper στο ',
    renameDescSuffix: '.',
    newNameLabel: 'Νέο όνομα',
    renaming: 'Μετονομασία...',
    created: 'Το προφίλ δημιουργήθηκε',
    renamed: 'Το προφίλ μετονομάστηκε',
    deleted: 'Το προφίλ διαγράφηκε',
    setupCopied: 'Η εντολή ρύθμισης αντιγράφηκε',
    soulSaved: 'Το SOUL.md αποθηκεύτηκε',
    failedLoad: 'Αποτυχία φόρτωσης προφίλ',
    failedDelete: 'Αποτυχία διαγραφής προφίλ',
    failedCopy: 'Αποτυχία αντιγραφής εντολής ρύθμισης',
    failedLoadSoul: 'Αποτυχία φόρτωσης του SOUL.md',
    failedSaveSoul: 'Αποτυχία αποθήκευσης του SOUL.md',
    failedCreate: 'Αποτυχία δημιουργίας προφίλ',
    failedRename: 'Αποτυχία μετονομασίας προφίλ'
  },
  cron: {
    close: 'Κλείσιμο cron',
    title: 'Προγραμματισμένες εργασίες',
    count: count => `${count} ${count === 1 ? 'εργασία' : 'εργασίες'}`,
    search: 'Αναζήτηση εργασιών cron...',
    loading: 'Φόρτωση εργασιών cron...',
    states: {
      enabled: 'ενεργή',
      scheduled: 'προγραμματισμένη',
      running: 'σε εκτέλεση',
      paused: 'σε παύση',
      disabled: 'απενεργοποιημένη',
      error: 'σφάλμα',
      completed: 'ολοκληρώθηκε'
    },
    deliveryLabels: {
      local: 'Αυτός ο υπολογιστής',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ηλ. ταχυδρομείο'
    },
    scheduleLabels: {
      daily: 'Καθημερινά',
      weekdays: 'Καθημερινές',
      weekly: 'Εβδομαδιαία',
      monthly: 'Μηνιαία',
      hourly: 'Ωριαία',
      'every-15-minutes': 'Κάθε 15 λεπτά',
      custom: 'Προσαρμοσμένο'
    },
    scheduleHints: {
      daily: 'Κάθε μέρα στις 9:00 π.μ.',
      weekdays: 'Δευτέρα έως Παρασκευή στις 9:00 π.μ.',
      weekly: 'Κάθε Δευτέρα στις 9:00 π.μ.',
      monthly: 'Την πρώτη ημέρα κάθε μήνα στις 9:00 π.μ.',
      hourly: 'Στην αρχή κάθε ώρας',
      'every-15-minutes': 'Κάθε 15 λεπτά',
      custom: 'Σύνταξη Cron ή φυσική γλώσσα'
    },
    days: {
      '0': 'Κυριακή',
      '1': 'Δευτέρα',
      '2': 'Τρίτη',
      '3': 'Τετάρτη',
      '4': 'Πέμπτη',
      '5': 'Παρασκευή',
      '6': 'Σάββατο',
      '7': 'Κυριακή'
    },
    dayFallback: value => `ημέρα ${value}`,
    everyDayAt: time => `Κάθε μέρα στις ${time}`,
    weekdaysAt: time => `Καθημερινές στις ${time}`,
    everyDayOfWeekAt: (day, time) => `Κάθε ${day} στις ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Μηνιαία την ημέρα ${dayOfMonth} στις ${time}`,
    topOfHour: 'Στην αρχή κάθε ώρας',
    everyHourAt: minute => `Κάθε ώρα στο :${minute}`,
    newCron: 'Νέο cron',
    emptyDescNew:
      'Προγραμματίστε ένα prompt για εκτέλεση με έκφραση cron. Το OpenAmer θα το εκτελέσει και θα παραδώσει τα αποτελέσματα στον προορισμό που επιλέξετε.',
    emptyDescSearch: 'Δοκιμάστε μια ευρύτερη αναζήτηση.',
    emptyTitleNew: 'Δεν υπάρχουν προγραμματισμένες εργασίες ακόμη',
    emptyTitleSearch: 'Κανένα αποτέλεσμα',
    last: 'Τελευταία:',
    next: 'Επόμενη:',
    noRuns: 'Δεν υπάρχουν εκτελέσεις ακόμη',
    manage: 'Διαχείριση',
    showRuns: 'Εμφάνιση εκτελέσεων',
    hideRuns: 'Απόκρυψη εκτελέσεων',
    runHistory: 'Ιστορικό εκτελέσεων',
    actionsFor: title => `Ενέργειες για ${title}`,
    actionsTitle: 'Ενέργειες εργασίας cron',
    resume: 'Συνέχιση cron',
    pause: 'Παύση cron',
    resumeTitle: 'Συνέχιση',
    pauseTitle: 'Παύση',
    triggerNow: 'Εκτέλεση τώρα',
    edit: 'Επεξεργασία cron',
    deleteTitle: 'Διαγραφή εργασίας cron;',
    deleteDescPrefix: 'Αυτό θα αφαιρέσει ',
    deleteDescSuffix: ' οριστικά. Θα σταματήσει αμέσως να εκτελείται.',
    deleting: 'Διαγραφή...',
    resumed: 'Το cron συνεχίστηκε',
    paused: 'Το cron τέθηκε σε παύση',
    triggered: 'Το cron εκτελέστηκε',
    deleted: 'Το cron διαγράφηκε',
    created: 'Το cron δημιουργήθηκε',
    updated: 'Το cron ενημερώθηκε',
    failedLoad: 'Αποτυχία φόρτωσης εργασιών cron',
    failedUpdate: 'Αποτυχία ενημέρωσης εργασίας cron',
    failedTrigger: 'Αποτυχία εκτέλεσης εργασίας cron',
    failedDelete: 'Αποτυχία διαγραφής εργασίας cron',
    failedSave: 'Αποτυχία αποθήκευσης εργασίας cron',
    editTitle: 'Επεξεργασία εργασίας cron',
    createTitle: 'Νέα εργασία cron',
    editDesc:
      'Ενημερώστε το πρόγραμμα, την προτροπή ή τον προορισμό παράδοσης. Οι αλλαγές εφαρμόζονται στην επόμενη εκτέλεση.',
    createDesc:
      'Προγραμματίστε μια προτροπή για αυτόματη εκτέλεση. Χρησιμοποιήστε σύνταξη cron ή φυσική φράση όπως "κάθε 15 λεπτά".',
    nameLabel: 'Όνομα',
    namePlaceholder: 'Πρωινή σύνοψη',
    promptLabel: 'Προτροπή',
    promptPlaceholder: 'Συνόψισε τα μη διαβασμένα νήματα του Slack και στείλε μου με email τα 5 πιο σημαντικά...',
    frequencyLabel: 'Συχνότητα',
    deliverLabel: 'Παράδοση σε',
    deliverNeedsHomeChannel: 'ορίστε πρώτα ένα κανάλι σπίτι',
    modelLabel: 'Μοντέλο',
    modelDefault: 'Προεπιλογή (καθολικό μοντέλο)',
    customScheduleLabel: 'Προσαρμοσμένο πρόγραμμα',
    customPlaceholder: '0 9 * * * ή καθές Δευτέρα-Παρασκευή στις 9',
    customHint: 'Έκφραση cron ή φράσεις όπως "κάθε ώρα" ή "καθές Δευτέρα-Παρασκευή στις 9".',
    optional: 'Προαιρετικό',
    promptRequired: 'Η προτροπή είναι υποχρεωτική.',
    promptScheduleRequired: 'Η προτροπή και το πρόγραμμα είναι υποχρεωτικά.',
    scheduleRequired: 'Το πρόγραμμα είναι υποχρεωτικό.',
    scriptOnlyEditHint: 'Εργασία μόνο με script (χωρίς προτροπή AI). ID εργασίας:',
    saveChanges: 'Αποθήκευση αλλαγών',
    createAction: 'Δημιουργία cron',
    tabs: {
      jobs: 'Εργασίες',
      blueprints: 'Πρότυπα'
    },
    blueprints: {
      tab: 'Πρότυπα',
      startFrom: 'Εκκίνηση από',
      custom: 'Προσαρμοσμένο',
      subtitle: 'Έτοιμες αυτοματοποιήσεις',
      dialogDesc: 'Συμπληρώστε τις λεπτομέρειες και προγραμματίστε το.',
      scheduleIt: 'Προγραμματισμός',
      scheduling: 'Προγραμματισμός…',
      scheduled: 'Το πρότυπο προγραμματίστηκε',
      loading: 'Φόρτωση προτύπων…',
      failedLoad: 'Αποτυχία φόρτωσης προτύπων',
      emptyTitle: 'Δεν υπάρχουν διαθέσιμα πρότυπα',
      emptyDesc: 'Δεν υπάρχουν διαθέσιμα πρότυπα αυτοματοποίησης σε αυτό το σύστημα.'
    },
    runOk: 'Εντάξει',
    runFailed: 'Απέτυχε'
  },
  artifacts: {
    search: 'Αναζήτηση τεκμηρίων…',
    refresh: 'Ανανέωση τεκμηρίων',
    refreshing: 'Γίνεται ανανέωση τεκμηρίων…',
    indexing: 'Ευρετηρίαση πρόσφατων τεκμηρίων συνεδρίας',
    tabAll: 'Όλα',
    tabImages: 'Εικόνες',
    tabFiles: 'Αρχεία',
    tabLinks: 'Σύνδεσμοι',
    noArtifactsTitle: 'Δεν βρέθηκαν τεκμήρια',
    noArtifactsDesc: 'Οι παραγόμενες εικόνες και τα αρχεία εξόδου θα εμφανίζονται εδώ καθώς οι συνεδρίες τα παράγουν.',
    failedLoad: 'Αποτυχία φόρτωσης τεκμηρίων',
    openFailed: 'Αποτυχία ανοίγματος',
    itemsImage: 'εικόνες',
    itemsLink: 'σύνδεσμοι',
    itemsFile: 'αρχεία',
    itemsGeneric: 'στοιχεία',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} από ${total}`,
    goToPage: (itemLabel, page) => `Μετάβαση στην ${itemLabel} σελίδα ${page}`,
    colTitleLink: 'Τίτλος συνδέσμου',
    colTitleFile: 'Όνομα',
    colTitleDefault: 'Τίτλος / όνομα',
    colLocationLink: 'URL',
    colLocationFile: 'Διαδρομή',
    colLocationDefault: 'Τοποθεσία',
    colSession: 'Συνεδρία',
    kindImage: 'εικόνα',
    kindFile: 'αρχείο',
    kindLink: 'σύνδεσμος',
    chat: 'Συνομιλία',
    copyUrl: 'Αντιγραφή URL',
    copyPath: 'Αντιγραφή διαδρομής'
  },
  sidebar: {
    nav: {
      'new-session': 'Νέα συνεδρία',
      skills: 'Δυνατότητες',
      messaging: 'Μηνύματα',
      artifacts: 'Τεχνουργήματα'
    },
    searchAria: 'Αναζήτηση συνεδριών',
    searchPlaceholder: 'Αναζήτηση συνεδριών…',
    clearSearch: 'Καθαρισμός αναζήτησης',
    noMatch: query => `Καμία συνεδρία δεν ταιριάζει με “${query}”.`,
    results: 'Αποτελέσματα',
    pinned: 'Καρφιτσωμένα',
    sessions: 'Συνεδρίες',
    cronJobs: 'Εργασίες cron',
    groupAriaGrouped: 'Εμφάνιση συνεδριών σε μία λίστα',
    groupAriaUngrouped: 'Ομαδοποίηση συνεδριών ανά χώρο εργασίας',
    showProjects: 'Εμφάνιση έργων',
    showSessions: 'Εμφάνιση συνεδριών',
    groupTitleGrouped: 'Αποομαδοποίηση συνεδριών',
    groupTitleUngrouped: 'Ομαδοποίηση ανά χώρο εργασίας',
    allPinned: 'Όλα εδώ είναι καρφιτσωμένα. Ξεκαρφιτσώστε μια συνομιλία για να εμφανιστεί στις πρόσφατες.',
    shiftClickHint: 'Shift-κλικ σε μια συνομιλία για καρφίτσωμα',
    noWorkspace: 'Χωρίς χώρο εργασίας',
    noProject: 'Χωρίς έργο',
    projectEmpty: 'Καμία συνεδρία ακόμη',
    noSessions: 'Καμία συνεδρία ακόμη',
    projects: {
      sectionLabel: 'Έργα',
      newButton: 'Νέο έργο',
      createTitle: 'Νέο έργο',
      createDesc: 'Ονομάστε έναν χώρο εργασίας και προσθέστε έναν ή περισσότερους φακέλους.',
      renameTitle: 'Μετονομασία έργου',
      addFolderTitle: 'Προσθήκη φακέλου',
      namePlaceholder: 'π.χ. Skunkworks',
      foldersLabel: 'Φάκελοι',
      ideaLabel: 'Ιδέα',
      ideaPlaceholder: 'Ποιο είναι το θέμα αυτού του έργου; (αποθηκεύεται στο IDEA.md)',
      ideaGenerate: 'Δημιουργία ιδέας',
      ideaGenerating: 'Δημιουργία…',
      ideaShuffle: 'Ανακάτεψε πρότυπα',
      noFolders: 'Δεν έχουν προστεθεί φάκελοι ακόμη.',
      addFolder: 'Προσθήκη φακέλου',
      primaryBadge: 'κύριος',
      removeFolder: 'Αφαίρεση',
      create: 'Δημιουργία',
      menu: 'Ενέργειες έργου',
      menuRename: 'Μετονομασία',
      menuAppearance: 'Εμφάνιση',
      noColor: 'Χωρίς χρώμα',
      menuAddFolder: 'Προσθήκη φακέλου',
      menuSetActive: 'Ορισμός ως ενεργού',
      menuDelete: 'Διαγραφή',
      reveal: 'Εμφάνιση στον φάκελο',
      copyPath: 'Αντιγραφή διαδρομής',
      removeFromSidebar: 'Απόκρυψη από την πλαϊνή μπάρα',
      createFailed: 'Δεν ήταν δυνατή η δημιουργία έργου',
      staleBackend:
        'Ενημερώστε το backend του OpenAmer για δημιουργία έργων — το backend σας είναι παλαιότερο από αυτήν την εφαρμογή επιφάνειας εργασίας (Ρυθμίσεις → Ενημερώσεις → Backend).',
      deleteConfirm:
        'Αυτό αφαιρεί το αποθηκευμένο έργο από το OpenAmer. Τα αρχεία, τα αποθετήρια git και τα δέντρα εργασίας παραμένουν ανέγγιχτα.',
      startWork: 'Νέο δέντρο εργασίας',
      newWorktreeTitle: 'Νέο δέντρο εργασίας',
      newWorktreeDesc: 'Ονομάστε τον κλάδο για αυτό το δέντρο εργασίας.',
      branchPlaceholder: 'π.χ. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Αναζήτηση κλάδων…',
      baseBranchNone: 'Δεν βρέθηκαν κλάδοι',
      startWorkFailed: 'Αδυναμία δημιουργίας worktree',
      convertBranch: 'Μετατροπή κλάδου…',
      convertBranchTitle: 'Μετατροπή κλάδου',
      convertBranchDesc: 'Άνοιγμα κλάδων σε checkout ή δημιουργία worktree για ελεύθερο κλάδο.',
      convertBranchPlaceholder: 'Αναζήτηση κλάδων…',
      convertBranchInstead: 'Μετατροπή υπάρχοντος κλάδου',
      branchOpenExisting: 'άνοιγμα',
      branchSwitchHome: 'εναλλαγή αρχικής',
      branchCreateWorktree: 'νέο worktree',
      branchesLoading: 'Φόρτωση κλάδων…',
      noBranches: 'Δεν βρέθηκαν κλάδοι',
      removeWorktree: 'Αφαίρεση worktree',
      removeWorktreeFailed: 'Αδυναμία αφαίρεσης worktree (μη καταχωρημένες αλλαγές;)',
      removeWorktreeConfirm:
        'Αφαιρέστε το από το git (διαγράφει τον κατάλογο worktree· ο κλάδος παραμένει) ή απλώς αποκρύψτε τη λωρίδα από την πλαϊνή γραμμή και αφήστε το worktree στον δίσκο.',
      removeWorktreeDirty:
        'Αυτό το worktree έχει μη καταχωρημένες αλλαγές. Εξαναγκάστε την αφαίρεσή του (απορρίπτει αυτές τις αλλαγές) ή απλώς αποκρύψτε τη λωρίδα και κρατήστε το στον δίσκο.',
      forceRemove: 'Εξαναγκασμένη αφαίρεση',
      enter: label => `Άνοιγμα ${label}`,
      reorder: label => `Αναδιάταξη ${label}`,
      toggle: label => `Εναλλαγή συνεδριών ${label}`,
      back: 'Όλα τα έργα'
    },
    newSessionIn: label => `Νέα συνεδρία σε ${label}`,
    showMoreIn: (count, label) => `Εμφάνιση ${count} περισσότερων στο ${label}`,
    loading: 'Φόρτωση…',
    loadMore: 'Φόρτωση περισσότερων',
    loadCount: step => `Φόρτωση ${step} ακόμη`,
    row: {
      pin: 'Καρφίτσωμα',
      unpin: 'Ξεκαρφίτσωμα',
      copyId: 'Αντιγραφή ID',
      export: 'Εξαγωγή',
      branchFrom: 'Διακλάδωση',
      rename: 'Μετονομασία',
      archive: 'Αρχειοθέτηση',
      newWindow: 'Νέο παράθυρο',
      hideTabBar: 'Απόκρυψη γραμμής καρτελών',
      openInNewTab: 'Άνοιγμα σε νέα καρτέλα',
      openInSplit: 'Άνοιγμα σε διαχωρισμό',
      copyIdFailed: 'Αδυναμία αντιγραφής ID συνεδρίας',
      actionsFor: title => `Ενέργειες για ${title}`,
      sessionActions: 'Ενέργειες συνεδρίας',
      sessionRunning: 'Συνεδρία σε εκτέλεση',
      needsInput: 'Χρειάζεται την εισαγωγή σας',
      waitingForAnswer: 'Αναμονή για την απάντησή σας',
      finishedUnread: 'Ολοκληρώθηκε — μη αναγνωσμένο',
      backgroundRunning: 'Εκτελείται εργασία παρασκηνίου',
      handoffOrigin: platform => `Μεταβιβάστηκε από ${platform}`,
      ownedByProfile: profile => `Προφίλ: ${profile}`,
      renamed: 'Μετονομάστηκε',
      renameFailed: 'Η μετονομασία απέτυχε',
      renameTitle: 'Μετονομασία συνεδρίας',
      renameDesc: 'Δώστε σε αυτή τη συνομιλία έναν χαρακτηριστικό τίτλο. Αφήστε το κενό για καθαρισμό.',
      untitledPlaceholder: 'Συνεδρία χωρίς τίτλο',
      untitledChat: id => `Συνομιλία ${id}`,
      ageNow: 'τώρα',
      ageDay: 'ημ',
      ageHour: 'ώ',
      ageMin: 'μ'
    },
    dateDivider: {
      today: 'Νωρίτερα σήμερα',
      yesterday: 'Χθες',
      thisWeek: 'Νωρίτερα αυτή την εβδομάδα',
      lastWeek: 'Προηγούμενη εβδομάδα',
      thisMonth: 'Νωρίτερα αυτόν τον μήνα'
    }
  },
  composer: {
    message: 'Μήνυμα',
    wakingProfile: profile => `Ενεργοποίηση ${profile}…`,
    placeholderStarting: 'Εκκίνηση OpenAmer...',
    placeholderReconnecting: 'Επανασύνδεση με OpenAmer…',
    placeholderFollowUp: 'Αποστολή μηνύματος συνέχειας',
    newSessionPlaceholders: [
      'Τι φτιάχνουμε;',
      'Αναθέστε μια εργασία στο OpenAmer',
      'Τι σκέφτεστε;',
      'Περιγράψτε τι χρειάζεστε',
      'Με τι να ασχοληθούμε;',
      'Ρωτήστε ό,τι θέλετε',
      'Ξεκινήστε με έναν στόχο'
    ],
    followUpPlaceholders: [
      'Στείλτε συνέχεια',
      'Προσθέστε περισσότερο πλαίσιο',
      'Βελτιώστε το αίτημα',
      'Τι ακολουθεί;',
      'Συνεχίστε',
      'Πηγαίνετε πιο μακριά',
      'Προσαρμόστε ή συνεχίστε'
    ],
    startVoice: 'Έναρξη φωνητικής συνομιλίας',
    queueMessage: 'Μήνυμα σε ουρά',
    steer: 'Καθοδηγήστε την τρέχουσα εκτέλεση',
    stop: 'Διακοπή',
    send: 'Αποστολή',
    speaking: 'Ομιλία',
    transcribing: 'Μεταγραφή',
    thinking: 'Σκέψη',
    muted: 'Σε σίγαση',
    listening: 'Ακρόαση',
    muteMic: 'Σίγαση μικροφώνου',
    unmuteMic: 'Κατάργηση σίγασης μικροφώνου',
    stopListening: 'Διακοπή ακρόασης και αποστολή',
    stopShort: 'Διακοπή',
    endConversation: 'Τερματισμός φωνητικής συνομιλίας',
    endShort: 'Τέλος',
    stopDictation: 'Διακοπή υπαγόρευσης',
    transcribingDictation: 'Μεταγραφή υπαγόρευσης',
    voiceDictation: 'Φωνητική υπαγόρευση',
    speakReplies: 'Εκφώνηση απαντήσεων',
    stopSpeakingReplies: 'Διακοπή εκφώνησης απαντήσεων',
    lookupLoading: 'Αναζήτηση…',
    lookupNoMatches: 'Καμία αντιστοιχία.',
    lookupTry: 'Δοκιμάστε',
    lookupOr: 'ή',
    commonCommands: 'Συνήθεις εντολές',
    hotkeys: 'Συντομεύσεις',
    helpFooter: 'ανοίγει το πλήρες πάνελ · Backspace για κλείσιμο',
    commandDescs: {
      '/help': 'πλήρης λίστα εντολών + συντομεύσεων',
      '/clear': 'έναρξη νέας συνεδρίας',
      '/resume': 'συνέχιση προηγούμενης συνεδρίας',
      '/details': 'ρύθμιση επιπέδου λεπτομέρειας μεταγραφής',
      '/copy': 'αντιγραφή επιλογής ή τελευταίου μηνύματος βοηθού',
      '/quit': 'έξοδος από το OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'αναφορά σε αρχεία, φακέλους, URL, git',
      'composer.slash': 'παλέτα εντολών slash',
      'composer.help': 'αυτή η γρήγορη βοήθεια (Delete για κλείσιμο)',
      'composer.sendNewline': 'αποστολή · Shift+Enter για νέα γραμμή',
      'composer.sendQueued': 'αποστολή επόμενου γύρου από την ουρά',
      'keybinds.openPanel': 'όλες οι συντομεύσεις πληκτρολογίου',
      'composer.cancel': 'κλείσιμο αναδυόμενου · ακύρωση εκτέλεσης',
      'composer.history': 'εναλλαγή αναδυόμενου / ιστορικού'
    },
    attachUrlTitle: 'Επισύναψη URL',
    attachUrlDesc: 'Το OpenAmer θα ανακτήσει τη σελίδα και θα τη συμπεριλάβει ως πλαίσιο για αυτόν τον γύρο.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Συμπεριλάβετε το πλήρες URL, π.χ. ',
    attach: 'Επισύναψη',
    queued: count => `${count} Σε αναμονή`,
    queuedPaused: count => `${count} Σε αναμονή — σε παύση`,
    attachmentOnly: 'Γύρος μόνο με συνημμένο',
    emptyTurn: 'Κενός γύρος',
    attachments: count => `${count} ${count === 1 ? 'συνημμένο' : 'συνημμένα'}`,
    editingInComposer: 'Επεξεργασία στο πεδίο σύνταξης',
    editingQueuedInComposer: 'Επεξεργασία γύρου σε αναμονή στο πεδίο σύνταξης',
    queueEdit: 'Επεξεργασία',
    queueSendNext: 'Επόμενο',
    queueSend: 'Αποστολή',
    queueDelete: 'Διαγραφή',
    queueResume: 'Συνέχιση',
    queueResumeTip: 'Σε παύση από τη Διακοπή — συνεχίστε την αποστολή των γύρων σε αναμονή',
    queueStuckTitle: 'Το μήνυμα σε αναμονή δεν στάλθηκε',
    queueStuckBody:
      'Ένας γύρος σε αναμονή αποτύγχανε συνεχώς να σταλεί. Είναι ακόμη στην ουρά — δοκιμάστε να τον στείλετε ξανά.',
    previewUnavailable: 'Η προεπισκόπηση δεν είναι διαθέσιμη',
    previewLabel: label => `Προεπισκόπηση ${label}`,
    couldNotPreview: label => `Δεν ήταν δυνατή η προεπισκόπηση ${label}`,
    removeAttachment: label => `Αφαίρεση ${label}`,
    dictating: 'Υπαγόρευση',
    preparingAudio: 'Προετοιμασία ήχου',
    speakingResponse: 'Φωνητική απάντηση',
    readingAloud: 'Εκφώνηση',
    themeSuggestions: 'Προτάσεις θέματος επιφάνειας εργασίας',
    noMatchingThemes: 'Δεν βρέθηκαν ταιριαστά θέματα.',
    themeTryPre: 'Δοκιμάστε ',
    themeTryPost: '.',
    attachLabel: 'Επισύναψη',
    files: 'Αρχεία…',
    folder: 'Φάκελος…',
    images: 'Εικόνες…',
    pasteImage: 'Επικόλληση εικόνας',
    url: 'URL…',
    promptSnippets: 'Αποσπάσματα προτροπών…',
    tipPre: 'Συμβουλή: πληκτρολογήστε ',
    tipPost: ' για αναφορά αρχείων στο κείμενο.',
    snippetsTitle: 'Αποσπάσματα προτροπών',
    snippetsDesc: 'Επιλέξτε μια αρχική προτροπή για το πεδίο σύνταξης.',
    dropFiles: 'Αποθέστε αρχεία για επισύναψη',
    dropSession: 'Αποθέστε για σύνδεση της συνομιλίας',
    snippets: {
      codeReview: {
        label: 'Έλεγχος κώδικα',
        description:
          'Ελέγξτε την τρέχουσα αλλαγή για παλινδρομήσεις, ακραίες περιπτώσεις που παραλείφθηκαν και δοκιμές που λείπουν.',
        text: 'Ελέγξτε το για σφάλματα, παλινδρομήσεις και δοκιμές που λείπουν.'
      },
      implementationPlan: {
        label: 'Σχέδιο υλοποίησης',
        description: 'Περιγράψτε μια προσέγγιση πριν αγγίξετε τον κώδικα, ώστε η διαφορά να μείνει εστιασμένη.',
        text: 'Κάντε ένα σύντομο σχέδιο υλοποίησης πριν αλλάξετε κώδικα.'
      },
      explainThis: {
        label: 'Εξήγησέ το',
        description: 'Περιέγραψε βήμα-βήμα πώς λειτουργεί ο επιλεγμένος κώδικας και σύνδεσε τα βασικά αρχεία.',
        text: 'Παρακαλώ εξηγήστε πώς λειτουργεί αυτό και δείξτε μου τα βασικά αρχεία.'
      }
    },
    promptLab: {
      title: 'Εργαστήριο προτροπών',
      description: 'Αναζητήστε, περιηγηθείτε ανά θέμα ή αποθηκεύστε τις δικές σας προτροπές.',
      searchPlaceholder: 'Εύρεση προτροπών',
      saved: 'Αποθηκευμένες προτροπές',
      savedEmpty: 'Δεν υπάρχουν αποθηκευμένες προτροπές ακόμη',
      topicsTitle: 'Θέματα',
      showLess: 'Εμφάνιση λιγότερων',
      showMore: 'Εμφάνιση περισσότερων',
      filterAll: 'Όλα',
      filterCore: 'OpenAmer',
      filterOwn: 'Δικές μου',
      empty: 'Καμία προτροπή δεν ταιριάζει',
      emptyHint: 'Επιλέξτε άλλο θέμα ή καθαρίστε την αναζήτηση.',
      newPrompt: 'Νέα προτροπή',
      newPromptTitle: 'Τίτλος',
      newPromptBody: 'Κείμενο προτροπής με [θέσεις κράτησης]',
      savePrompt: 'Αποθήκευση προτροπής',
      cancelPrompt: 'Άκυρο',
      bookmark: 'Προσθήκη προτροπής σε σελιδοδείκτες',
      unsavePrompt: 'Αφαίρεση σελιδοδείκτη',
      removePrompt: 'Διαγραφή προτροπής',
      suggestedByCore: 'Προτεινόμενο από το OpenAmer',
      createdByYou: 'Δημιουργήθηκε από εσάς',
      insertHint: 'σε μια προτροπή την εισάγει στο πεδίο σύνταξης',
      topics: {
        analyze: 'Ανάλυση',
        ask: 'Ερώτηση',
        assist: 'Βοήθεια',
        followUp: 'Ακολουθία',
        code: 'Κώδικας',
        create: 'Δημιουργία',
        edit: 'Επεξεργασία',
        learn: 'Μάθηση',
        optimize: 'Βελτιστοποίηση',
        personalize: 'Εξατομίκευση',
        prepare: 'Προετοιμασία',
        troubleshoot: 'Αντιμετώπιση προβλημάτων'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Σύγκριση ανάλυσης με βοήθεια AI και χειροκίνητης ανάλυσης για [purpose]: δυνατά σημεία, τυφλά σημεία και ποια μέθοδος υπερτερεί σε κάθε περίπτωση.',
          title: 'Σύγκριση AI με χειροκίνητη ανάλυση'
        },
        'compare-options': {
          body: 'Κατάλογος πλεονεκτημάτων και μειονεκτημάτων του [Option A] και του [Option B] για το [project] βάσει των ίδιων κριτηρίων, και στη συνέχεια πρόταση ενός μαζί με τον λόγο.',
          title: 'Σύγκριση επιλογών Α και Β'
        },
        'compare-history': {
          body: 'Σύγκριση της απόδοσης των [projects or approaches] κατά το [time range] και εξαγωγή των μαθημάτων που παραμένουν επικύρα.',
          title: 'Σύγκριση προηγούμενης απόδοσης'
        },
        'summarize-differences': {
          body: 'Σύνοψη των βασικών διαφορών μεταξύ του [tool 1] και του [tool 2] για το [use case] σε έναν πίνακα: δυνατότητα, κόστος, προσπάθεια, κίνδυνος.',
          title: 'Σύνοψη διαφορών εργαλείων'
        },
        'root-cause': {
          body: 'Ανάλυση του [symptom] και διαχωρισμός της βασικής αιτίας από την παρενέργεια. Για κάθε υπόθεση, ονομάστε τον έλεγχο που θα την κατέρριπτε.',
          title: 'Διαχωρισμός αιτίας από σύμπτωμα'
        },
        'measure-claim': {
          body: 'Ο ισχυρισμός μου είναι [claim]. Ορίστε τη συγκεκριμένη μέτρηση που θα τον αποδείκνυε ή θα τον κατέρριπτε, στη συνέχεια εκτελέστε την και αναφέρετε τον αριθμό.',
          title: 'Μετατροπή ισχυρισμού σε μέτρηση'
        },
        'clarify-scope': {
          body: 'Πριν υλοποιήσετε το [task], κάντε μου τις πέντε ερωτήσεις των οποίων οι απαντήσεις θα άλλαζαν περισσότερο τον σχεδιασμό.',
          title: 'Διευκρίνιση πριν την κατασκευή'
        },
        'challenge-assumptions': {
          body: 'Κατάλογος κάθε παραδοχής που κάνει αυτό το σχέδιο για το [area]. Σημειώστε ποιες έχουν επαληθευτεί και ποιες είναι εικασίες.',
          title: 'Αποκάλυψη κρυφών παραδοχών'
        },
        'whats-missing': {
          body: 'Τι λείπει εδώ για να θεωρηθεί το [goal] ολοκληρωμένο; Ονομάστε τα κενά σε αποδείξεις, δοκιμές, έγγραφα και διαχείριση σφαλμάτων ξεχωριστά.',
          title: 'Τι λείπει ακόμα'
        },
        'decision-record': {
          body: 'Συγγραφή μιας σύντομης καταγραφής απόφασης για το [decision]: πλαίσιο, επιλογές που εξετάστηκαν, επιλογή, συνέπειες και τι θα την ανατρεπε.',
          title: 'Συγγραφή καταγραφής απόφασης'
        },
        'second-opinion': {
          body: 'Λειτουργήστε ως σκεπτικός ελεγκτής του [plan or code]. Πού θα πονάρατε ότι θα καταρρεύσει πρώτα και ποια είναι η φθηνότερη προστασία απέναντι σε αυτό;',
          title: 'Δεύτερη γνώμη'
        },
        'plan-my-day': {
          body: 'Ταξινόμηση των ανοιχτών εργασιών σε αυτό το project βάσει αντίκτυπου και επιλογή των τριών πραγμάτων που πρέπει να κάνω σήμερα, με τον λόγο για το καθένα.',
          title: 'Σχεδιασμός της ημέρας μου'
        },
        'summarize-thread': {
          body: 'Σύνοψη αυτής της συνομιλίας: αποφάσεις που ελήφθησαν, ανοιχτά ερωτήματα και τι συμβαίνει στη συνέχεια. Κρατήστε το κάτω από 150 λέξεις.',
          title: 'Σύνοψη αυτής της συνομιλίας'
        },
        'draft-reply': {
          body: 'Προσχέδιο απάντησης στο [message] με το δικό μου ύφος: σύντομο, τεκμηριωμένο, χωρίς περιττά λόγια. Ονομάστε το ένα πράγμα που χρειάζομαι ακόμα από αυτούς.',
          title: 'Προσχέδιο απάντησης'
        },
        checklist: {
          body: 'Μετατροπή του [goal] σε μια ταξινομημένη λίστα ελέγχου με ένα βήμα επαλήθευσης ανά στοιχείο, ώστε τίποτα να μην μπορεί να σημειωθεί ως ολοκληρωμένο χωρίς απόδειξη.',
          title: 'Μετατροπή σε λίστα ελέγχου'
        },
        'meeting-notes': {
          body: 'Μετατροπή αυτών των σημειώσεων σε εργασίες προς εκτέλεση με υπεύθυνο και επόμενο βήμα, και στη συνέχεια κατάλογος των όσων παραμένουν απροσόριστα.',
          title: 'Σημειώσεις σε εργασίες'
        },
        'resume-work': {
          body: 'Ανάγνωση της τρέχουσας κατάστασης αυτού του project και ενημέρωση για το ακριβώς πού σταματήσαμε, τι έχει επαληθευτεί και το μοναδικό επόμενο βήμα.',
          title: 'Επανέναρξη από εκεί που σταματήσαμε'
        },
        'find-open-todos': {
          body: 'Αναζήτηση στο project για TODO, FIXME και ημιτελείς διαδρομές κώδικα, και στη συνέχεια κατάταξή τους βάσει κινδύνου εάν παραμείνουν ως έχουν.',
          title: 'Εύρεση ανοιχτών εκκρεμοτήτων'
        },
        'recap-session': {
          body: 'Ανακεφαλαίωση της τελευταίας συνεδρίας για το [topic]: τι άλλαξε στον δίσκο, τι ισχυρίστηκε μόνο και τι χρειάζεται ακόμα απόδειξη.',
          title: 'Ανακεφαλαίωση τελευταίας συνεδρίας'
        },
        'catch-up-changes': {
          body: 'Εμφάνιση των αλλαγών σε αυτό το repo από [date or commit] και διαχωρισμός των αλλαγών στη συμπεριφορά από τις αναδιαρθρώσεις και τη μορφοποίηση.',
          title: 'Ενημέρωση για τις αλλαγές'
        },
        'restore-context': {
          body: 'Αποκατάσταση του πλαισίου μου για το [task] από το repo και τις σημειώσεις: τι κάνει, πώς ελέγχεται και πού παρουσιάζει συνήθως προβλήματα.',
          title: 'Αποκατάσταση πλαισίου'
        },
        'code-review': {
          body: 'Έλεγχος της τρέχουσας αλλαγής για παλινδρομίες, παραλειμμένες ακραίες περιπτώσεις και ελλείπουσες δοκιμές. Αναφορά ευρημάτων ανά σοβαρότητα, με το αρχείο και τη γραμμή.',
          title: 'Έλεγχος κώδικα'
        },
        'implementation-plan': {
          body: 'Συγγραφή ενός σύντομου σχεδίου υλοποίησης πριν την αλλαγή του κώδικα: αρχεία, σειρά αλλαγών, κίνδυνοι και πώς επαληθεύεται κάθε βήμα.',
          title: 'Σχέδιο υλοποίησης'
        },
        'explain-this': {
          body: 'Εξήγηση του τρόπου λειτουργίας αυτού και παραπομπή στα βασικά αρχεία: σημείο εισόδου, ροή δεδομένων και το μη προφανές τμήμα.',
          title: 'Εξήγηση αυτού του κώδικα'
        },
        'write-tests': {
          body: 'Συγγραφή των δοκιμών που λείπουν από αυτή την αλλαγή, συμπεριλαμβανομένης μιας που αποτυγχάνει πριν τη διόρθωση. Εκτέλεσή τους και εμφάνιση του αποτελέσματος.',
          title: 'Γράψε τις δοκιμές που λείπουν'
        },
        'find-bug': {
          body: 'Βρες γιατί συμβαίνει [σύμπτωμα]. Διατύπωσε μία υπόθεση κάθε φορά, επιβεβαίωσέ την ή ακύρωσέ την με μέτρηση, και μόνο τότε άλλαξε κώδικα.',
          title: 'Βρες το σφάλμα'
        },
        'tighten-diff': {
          body: 'Μείωσε αυτή την αλλαγή στη μικρότερη διαφορά που λύνει το πρόβλημα. Κατέγραψε τι θα άφηνες εκτός και γιατί.',
          title: 'Κράτα τη διαφορά μικρή'
        },
        'scaffold-feature': {
          body: 'Δημιούργησε σκελετό για [δυνατότητα] από άκρη σε άκρη: μοντέλο δεδομένων, σημείο εισόδου, δοκιμές και τεκμηρίωση. Ονόμασε κάθε αρχείο που δημιουργείς.',
          title: 'Δημιούργησε σκελετό δυνατότητας'
        },
        'write-readme': {
          body: 'Γράψε ένα αρχείο ανάγνωσης για αυτό το έργο: τι κάνει, πώς να το εκτελέσεις, πώς να επαληθεύσεις ότι δουλεύει και τους γνωστούς περιορισμούς.',
          title: 'Γράψε το αρχείο ανάγνωσης'
        },
        'api-endpoint': {
          body: 'Πρόσθεσε τελικό σημείο για [πόρο]: διαδρομή, επικύρωση, περιπτώσεις σφάλματος και μία δοκιμή ανά περίπτωση. Ακολούθησε τα υπάρχοντα μοτίβα.',
          title: 'Πρόσθεσε τελικό σημείο'
        },
        'ui-component': {
          body: 'Χτίσε [συστατικό] με τα υπάρχοντα δομικά στοιχεία: καταστάσεις φόρτωσης, κενού, σφάλματος και πλήρους, συν πρόσβαση από το πληκτρολόγιο.',
          title: 'Χτίσε ένα συστατικό διεπαφής'
        },
        'sample-data': {
          body: 'Δημιούργησε ρεαλιστικά δείγματα δεδομένων για [οντότητα]: 20 γραμμές που αποκαλύπτουν τις ακραίες περιπτώσεις που πρέπει να αντέξει η διεπαφή.',
          title: 'Δημιούργησε δείγματα δεδομένων'
        },
        'rename-across': {
          body: 'Μετονόμασε το [παλιό όνομα] σε [νέο όνομα] παντού όπου χρησιμοποιείται, μαζί με δοκιμές, τεκμηρίωση και ρυθμίσεις. Δείξε τη λίστα πριν κάνεις αλλαγές.',
          title: 'Μετονομασία σε όλο τον κώδικα'
        },
        'extract-function': {
          body: 'Εξήγαγε το [μπλοκ] σε συνάρτηση με όνομα και δοκιμή. Διατήρησε ίδια συμπεριφορά και εξήγησε γιατί το όνομα είναι σωστό.',
          title: 'Εξαγωγή συνάρτησης'
        },
        'migrate-api': {
          body: 'Μετέφερε το [σημείο κλήσης] στο [νέο API]. Κατέγραψε κάθε διαφορά συμπεριφοράς και κάλυψε την καθεμία με δοκιμή.',
          title: 'Μετάβαση στο νέο API'
        },
        'update-deps': {
          body: 'Ενημέρωσε το [εξάρτημα] στη νεότερη συμβατή έκδοση, τρέξε τους ελέγχους και ανάφερε τι έσπασε με τη διαφορά που το διόρθωσε.',
          title: 'Ενημέρωση εξαρτήσεων'
        },
        'format-pass': {
          body: 'Τρέξε τον μορφοποιητή στη [διαδρομή] ως ξεχωριστή υποβολή ώστε η επόμενη πραγματική αλλαγή να είναι αναγνώσιμη. Απόδειξε ότι η διαφορά είναι μόνο μορφοποίηση.',
          title: 'Πέρασμα μόνο μορφοποιητή'
        },
        'tour-codebase': {
          body: 'Κάνε μου μια ξενάγηση ανάγνωσης σε αυτή τη βάση κώδικα: τα πέντε αρχεία που εξηγούν το μεγαλύτερο μέρος της, με τη σωστή σειρά, με μία πρόταση για το καθένα.',
          title: 'Ξενάγηση στη βάση κώδικα'
        },
        'teach-concept': {
          body: 'Δίδαξέ μου [έννοια] ξεκινώντας από όσα ήδη γνωρίζω για [σχετικό θέμα], με ένα λυμένο παράδειγμα και μία παγίδα.',
          title: 'Δίδαξέ μου την έννοια'
        },
        'trace-dataflow': {
          body: 'Ιχνηλάτησε [τιμή] από εκεί που εισέρχεται στο σύστημα έως εκεί που αποθηκεύεται και αποδίδεται. Ονόμασε κάθε βήμα με αρχείο και συνάρτηση.',
          title: 'Ιχνηλάτησε τη ροή δεδομένων'
        },
        'quiz-me': {
          body: 'Εξέτασέ με στο [θέμα] με πέντε ερωτήσεις που δυσκολεύουν προοδευτικά, μετά εξήγησε όσες δεν πιάνω.',
          title: 'Εξέτασέ με'
        },
        'reading-list': {
          body: 'Δώσε μου μια σύντομη λίστα ανάγνωσης για [θέμα]: πρώτα οι πρωτογενείς πηγές, για καθεμία τι απαντά και τι όχι.',
          title: 'Επιμέλησε μια λίστα ανάγνωσης'
        },
        'profile-hotpath': {
          body: 'Κάνε προφίλ στο [διαδρομή ή συνάρτηση] και ανέφερε τα τρία μεγαλύτερα κόστη με αριθμούς. Μην αλλάξεις τίποτα μέχρι να επαναληφθεί η μέτρηση.',
          title: 'Κάνε προφίλ στη συχνά εκτελούμενη διαδρομή'
        },
        'reduce-tokens': {
          body: 'Μείωσε κατά το ήμισυ το κόστος token του [prompt ή αιτήματος] χωρίς να χάσεις τα μέρη που αλλάζουν την απάντηση. Δείξε το πριν και το μετά.',
          title: 'Μείωσε το κόστος token'
        },
        'cache-plan': {
          body: 'Σχεδίασε την cache για [κλήση]: κλειδί, ακύρωση, κίνδυνος απαρχαιωμένων δεδομένων και το τεστ που αποδεικνύει ότι δεν μπορεί να γίνει απαρχαιωμένη ανάγνωση.',
          title: 'Πρόσθεσε cache'
        },
        'query-tuning': {
          body: 'Κάνε το [ερώτημα] πιο γρήγορο και δείξε το πλάνο πριν και μετά. Αν το πλάνο δεν αλλάζει, πες το και σταμάτα.',
          title: 'Προσαρμόσε το ερώτημα'
        },
        'bundle-size': {
          body: 'Εξήγησε τι έκανε το [bundle] να μεγαλώσει κατά [μέγεθος] και αφαίρεσέ το χωρίς να αλλάξει η συμπεριφορά. Απόδειξε τη διαφορά μεγέθους.',
          title: 'Συρρίκνωσε το bundle'
        },
        'set-tone': {
          body: 'Από εδώ και στο εξής απάντα σε [τόνο, π.χ. απότομος και σύντομος]. Κράτα τον κώδικα και τα commits στα αγγλικά.',
          title: 'Ορισε τον τόνο'
        },
        'set-format': {
          body: 'Απάντησε πρώτα με το αποτέλεσμα και μετά με έως τρεις γραμμές υποστήριξης. Χωρίς πρόλογο, χωρίς σύνοψη στο τέλος.',
          title: 'Όρισε τη μορφή απάντησης'
        },
        'define-boundaries': {
          body: 'Θυμήσου αυτούς τους κανόνες για αυτό το έργο: πάντα [κάνε αυτό], ποτέ [μην κάνεις εκείνο]. Εφάρμοσέ τους χωρίς να ρωτήσεις ξανά.',
          title: 'Όρισε τι επιτρέπεται και τι όχι'
        },
        'remember-context': {
          body: 'Αποθήκευσε αυτό ως μόνιμο πλαίσιο: [γεγονός]. Χρησιμοποίησέ το σε μελλοντικές συνεδρίες χωρίς να ρωτήσεις.',
          title: 'Θυμήσου αυτό το πλαίσιο'
        },
        'explain-my-style': {
          body: 'Διάβασε τα τελευταία μηνύματά μου και περιέγραψε το στυλ εργασίας μου σε πέντε σημεία, μετά πες μου τι πρέπει να αλλάξεις για να προσαρμοστείς.',
          title: 'Διάβασε το στυλ μου'
        },
        'release-checklist': {
          body: 'Γράψε τη λίστα ελέγχου κυκλοφορίας για [έκδοση]: τι επαληθεύεται, τι κυκλοφορεί, τι ανακοινώνεται και το έναυσμα επαναφοράς.',
          title: 'Λίστα ελέγχου κυκλοφορίας'
        },
        'migration-plan': {
          body: 'Γράψε το σχέδιο μετεγκατάστασης για [αλλαγή]: σειρά βημάτων, τι εκτελείται δύο φορές με ασφάλεια και πώς επαληθεύεις κάθε στάδιο.',
          title: 'Σχέδιο μετεγκατάστασης'
        },
        'test-plan': {
          body: 'Γράψε το σχέδιο δοκιμών για [feature]: τις περιπτώσεις που μετράνε, μία δοκιμή για καθεμία και ποια θα έγραφες πρώτη.',
          title: 'Σχέδιο δοκιμών'
        },
        'risk-register': {
          body: 'Κατέγραψε τους κινδύνους του [plan] με πιθανότητα, αντίκτυπο και το φθηνότερο πρώιμο σήμα για καθέναν.',
          title: 'Μητρώο κινδύνων'
        },
        'rollback-plan': {
          body: 'Γράψε το σχέδιο επαναφοράς για [change]: ακριβή βήματα πίσω, ποια δεδομένα πρέπει να διατηρηθούν και πώς αποδεικνύεις ότι η επαναφορά πέτυχε.',
          title: 'Σχέδιο επαναφοράς'
        },
        'debug-repro': {
          body: 'Φτιάξε την ελάχιστη αναπαραγωγή του [bug] και δείξε την να αποτυγχάνει. Καμία διόρθωση πριν η αναπαραγωγή είναι αξιόπιστη.',
          title: 'Φτιάξε μια αναπαραγωγή'
        },
        'read-stacktrace': {
          body: 'Διάβασε αυτό το ίχνος στοίβας, ονόμασε το πρώτο πλαίσιο που είναι δικό μας και πες σε ποια κατάσταση ήταν ο κώδικας εκείνη τη στιγμή.',
          title: 'Διάβασε το ίχνος στοίβας'
        },
        'flaky-test': {
          body: 'Βρες γιατί η [test] είναι ασταθής: φταίει ο χρόνος, η κοινόχρηστη κατάσταση ή το περιβάλλον; Ανέφερε τα στοιχεία και μετά διόρθωσε την αιτία.',
          title: 'Δάμασε μια ασταθή δοκιμή'
        },
        'env-diff': {
          body: 'Σύγκρινε το περιβάλλον όπου λειτουργεί το [πράγμα] με εκείνο όπου αποτυγχάνει: εκδόσεις, διαδρομές, μεταβλητές περιβάλλοντος, δικαιώματα.',
          title: 'Σύγκρινε περιβάλλοντα'
        },
        'recover-state': {
          body: 'Αυτή η κατάσταση είναι σπασμένη: [σύμπτωμα]. Προσδιόρισε τι παραμένει ακέραιο, κάνε αντίγραφο ασφαλείας και μετά επισκεύασε με ένα επαληθεύσιμο βήμα τη φορά.',
          title: 'Ανάκτηση σπασμένης κατάστασης'
        }
      }
    }
  },
  statusStack: {
    agents: 'Πράκτορες',
    background: count => `${count} Υπόγεφρο`,
    subagents: count => `${count} ${count === 1 ? 'Υποπράκτορας' : 'Υποπράκτορες'}`,
    todos: (done, total) => `Εργασίες ${done}/${total}`,
    running: 'Εκτέλεση',
    stop: 'Διακοπή',
    dismiss: 'Απόρριψη',
    exit: code => `έξοδος ${code}`,
    coding: {
      title: 'Δέντρο εργασίας',
      noBranch: 'Χωρίς κλάδο',
      detached: 'αποσυνδεδεμένο',
      clean: 'Καθαρό',
      changed: count => `${count} αλλαγές`,
      ahead: count => `${count} μπροστά`,
      behind: count => `${count} πίσω`,
      review: 'Αναθεώρηση',
      close: 'Κλείσιμο',
      openChanges: 'Άνοιγμα Αλλαγών',
      openFile: 'Άνοιγμα Αρχείου',
      stage: 'Προσθήκη',
      unstage: 'Αφαίρεση',
      stageAll: 'Προσθήκη όλων',
      viewAsTree: 'Προβολή ως δέντρο',
      viewAsList: 'Προβολή ως λίστα',
      revert: 'Αναίρεση',
      revertAll: 'Επαναφορά όλων',
      revertConfirm:
        'Απόρριψη αλλαγών σε αυτό το αρχείο και επαναφορά στην κατάσταση υποβολής; Η ενέργεια δεν αναιρείται.',
      revertAllConfirm:
        'Απόρριψη όλων των αλλαγών και επαναφορά των αρχείων στην κατάσταση υποβολής; Η ενέργεια δεν αναιρείται.',
      staged: 'Προετοιμασμένα',
      noChanges: 'Καμία αλλαγή',
      notRepo: 'Δεν είναι αποθετήριο git',
      noDiff: 'Καμία διαφορά για εμφάνιση',
      scopeUncommitted: 'Μη υποβληθείσες',
      scopeBranch: 'Κλάδος',
      scopeLastTurn: 'Τελευταίος γύρος',
      commit: 'Υποβολή',
      commitAndPush: 'Υποβολή & Αποστολή',
      commitPlaceholder: 'Μήνυμα (⌘↵ για υποβολή)',
      generateCommitMessage: 'Δημιουργία μηνύματος υποβολής',
      stopGenerating: 'Διακοπή δημιουργίας',
      createPr: 'Δημιουργία PR',
      openPr: 'Άνοιγμα PR',
      ghMissing: 'Εγκατάστησε το GitHub CLI (gh) και συνδέσου για να ανοίγεις PR',
      agentShip: 'Ζήτησε από το OpenAmer να ανοίξει PR',
      agentShipPrompt:
        'Έλεγξε τις τρέχουσες αλλαγές, υποβάλε τις με σαφές μήνυμα conventional commit, ανέβασε τον κλάδο και άνοιξε αίτημα ενσωμάτωσης.',
      newBranch: 'Νέος κλάδος',
      branchOffFrom: base => `Νέος κλάδος από ${base}`,
      switchTo: branch => `Μετάβαση σε ${branch}`,
      switchFailed: branch => `Δεν ήταν δυνατή η μετάβαση στο ${branch}`,
      worktrees: 'Δέντρα εργασίας'
    }
  },
  updates: {
    stages: {
      idle: 'Προετοιμασία…',
      prepare: 'Προετοιμασία…',
      fetch: 'Λήψη…',
      pull: 'Σχεδόν έτοιμο…',
      pydeps: 'Ολοκλήρωση…',
      update: 'Ενημέρωση OpenAmer…',
      rebuild: 'Επαναδόμηση της επιτραπέζιας εφαρμογής…',
      restart: 'Επανεκκίνηση OpenAmer…',
      done: 'Η ενημέρωση ολοκληρώθηκε',
      manual: 'Ενημέρωση από το τερματικό σας',
      guiSkew: 'Ενημέρωση της επιτραπέζιας εφαρμογής',
      error: 'Η ενημέρωση τέθηκε σε παύση'
    },
    checking: 'Αναζήτηση ενημερώσεων…',
    checkFailedTitle: 'Δεν ήταν δυνατός ο έλεγχος ενημερώσεων',
    tryAgain: 'Δοκιμάστε ξανά',
    notAvailableTitle: 'Η ενημέρωση δεν είναι διαθέσιμη',
    unsupportedMessage: 'Αυτή η έκδοση του OpenAmer δεν μπορεί να ενημερωθεί από μέσα στην εφαρμογή.',
    connectionRetry: 'Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
    latestBody: 'Χρησιμοποιείτε την πιο πρόσφατη έκδοση.',
    latestBodyBackend: 'Το σύστημα backend χρησιμοποιεί την πιο πρόσφατη έκδοση.',
    allSetTitle: 'Είστε έτοιμοι',
    availableTitle: 'Νέα ενημέρωση διαθέσιμη',
    availableBody: 'Μια νέα έκδοση του OpenAmer είναι έτοιμη για εγκατάσταση.',
    availableTitleBackend: 'Διαθέσιμη ενημέρωση backend',
    availableBodyBackend: 'Μια νεότερη έκδοση του συνδεδεμένου backend του OpenAmer είναι έτοιμη για εγκατάσταση.',
    availableBodyNoChangelog:
      'Μια νεότερη έκδοση είναι έτοιμη. Δεν υπάρχουν σημειώσεις έκδοσης για αυτόν τον τύπο εγκατάστασης.',
    updateNow: 'Ενημέρωση τώρα',
    maybeLater: 'Ίσως αργότερα',
    moreChanges: count => `+ ${count} περισσότερες ${count === 1 ? 'αλλαγή' : 'αλλαγές'} περιλαμβάνονται.`,
    manualTitle: 'Ενημέρωση από το τερματικό σας',
    manualBody:
      'Εγκαταστήσατε το OpenAmer από τη γραμμή εντολών, οπότε οι ενημερώσεις γίνονται κι εκεί. Επικολλήστε το παρακάτω στο τερματικό σας:',
    manualPickedUp: 'Το OpenAmer θα λάβει τη νέα έκδοση την επόμενη φορά που θα το εκκινήσετε.',
    guiSkewTitle: 'Ενημέρωση της εφαρμογής επιφάνειας εργασίας',
    guiSkewBody:
      'Το backend ενημερώθηκε, αλλά το πακέτο αυτής της εφαρμογής επιφάνειας εργασίας δεν άλλαξε. Ενημερώστε ή επανεγκαταστήστε την εφαρμογή OpenAmer για επιφάνεια εργασίας (το AppImage / .deb / .rpm σας) ώστε να ταιριάζει.',
    copy: 'Αντιγραφή',
    copied: 'Αντιγράφηκε',
    done: 'Τέλος',
    applyingBody:
      'Το εργαλείο ενημέρωσης του OpenAmer αναλαμβάνει σε δικό του παράθυρο και ανοίγει ξανά το OpenAmer αυτόματα όταν τελειώσει. Μην ανοίξετε ξανά το OpenAmer μόνοι σας όσο γίνεται η ενημέρωση.',
    applyingBodyBackend:
      'Το απομακρυσμένο backend εφαρμόζει την ενημέρωση και θα επανεκκινήσει. Το OpenAmer επανασυνδέεται αυτόματα όταν επανέλθει.',
    applyingClose:
      'Αυτό το παράθυρο θα κλείσει όσο εκτελείται η ενημέρωση και μετά το OpenAmer θα ανοίξει ξανά μόνο του.',
    errorTitle: 'Η ενημέρωση δεν ολοκληρώθηκε',
    errorBody: 'Μην ανησυχείτε — δεν χάθηκε τίποτα. Μπορείτε να δοκιμάσετε ξανά τώρα.',
    notNow: 'Όχι τώρα',
    applyStatus: {
      preparing: 'Ενημέρωση backend…',
      pulling: 'Το backend ενημερώνεται…',
      restarting: 'Το backend επανεκκινεί για να φορτώσει την ενημέρωση…',
      notAvailable: 'Η ενημέρωση δεν είναι διαθέσιμη για αυτό το backend.',
      failed: 'Η ενημέρωση backend απέτυχε.',
      noReturn:
        'Το backend δεν επανήλθε σε σύνδεση. Η ενημέρωση μπορεί να μην ολοκληρώθηκε — ελέγξτε τον διακομιστή backend.'
    },
    appErrors: {
      updateLocked:
        'Η ενημέρωση διακόπηκε: άλλο παράθυρο του OpenAmer ή ένα τερματικό που εκτελεί το openamer κρατά ανοιχτή αυτή την εγκατάσταση. Κλείστε το και δοκιμάστε ξανά.',
      updateFailed:
        'Η ενημέρωση δεν ολοκληρώθηκε. Καμία ανησυχία — δεν χάθηκε τίποτα. Μπορείτε να δοκιμάσετε ξανά τώρα.'
    }
  },
  install: {
    stageStates: {
      pending: 'Εκκρεμεί',
      running: 'Εγκατάσταση',
      succeeded: 'Ολοκληρώθηκε',
      skipped: 'Παραλείφθηκε',
      failed: 'Απέτυχε'
    },
    oneTimeTitle: 'Το OpenAmer χρειάζεται μία εγκατάσταση',
    unsupportedDesc: platform =>
      `Η αυτόματη εγκατάσταση κατά την πρώτη εκκίνηση δεν είναι διαθέσιμη ακόμη στο ${platform}. Ανοίξτε το Τερματικό και εκτελέστε την εντολή παρακάτω, έπειτα ξαναεκκινήστε αυτή την εφαρμογή. Οι επόμενες εκκινήσεις θα παραλείψουν αυτό το βήμα.`,
    installCommand: 'Εντολή εγκατάστασης',
    copyCommand: 'Αντιγραφή εντολής',
    viewDocs: 'Προβολή οδηγών εγκατάστασης',
    installTo: 'Θα εγκατασταθεί σε',
    retryAfterRun: 'Το έχω εκτελέσει -- δοκιμάστε ξανά',
    setupChoiceTitle: 'Ρύθμιση του OpenAmer Desktop',
    setupChoiceDesc:
      'Συνδέστε αυτή την εφαρμογή σε ένα gateway OpenAmer που εκτελείτε ή εγκαταστήστε το OpenAmer τοπικά σε αυτόν τον υπολογιστή.',
    connectExistingTitle: 'Σύνδεση σε υπάρχον OpenAmer',
    connectExistingShort: 'Σύνδεση υπάρχοντος',
    connectExistingDesc:
      'Χρησιμοποιήστε ένα απομακρυσμένο backend με token συνεδρίας ή σύνδεση μέσω browser. Δεν θα ξεκινήσει τοπική εγκατάσταση.',
    installLocalTitle: 'Εγκατάσταση του OpenAmer τοπικά',
    installLocalDesc:
      'Κατεβάστε το OpenAmer, δημιουργήστε το περιβάλλον Python του και εκτελέστε το backend σε αυτόν τον υπολογιστή.',
    localStartUnavailable:
      'Η τοπική εγκατάσταση δεν μπόρεσε να ξεκινήσει. Επανεκκινήστε το OpenAmer Desktop και δοκιμάστε ξανά.',
    remoteSetupTitle: 'Σύνδεση σε υπάρχον OpenAmer',
    remoteSetupDesc:
      'Εισαγάγετε το URL του gateway σας. Το OpenAmer Desktop θα εντοπίσει αν χρειάζεται token ή σύνδεση μέσω browser.',
    remoteUrlTitle: 'URL του gateway',
    remoteUrlDesc: 'Χρησιμοποιήστε το βασικό URL της πύλης OpenAmer, με https:// για απομακρυσμένη σύνδεση.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Εντοπισμός ελέγχου ταυτότητας πύλης...',
    probeError: 'Δεν ήταν δυνατή η πρόσβαση σε αυτήν την πύλη OpenAmer.',
    identityProvider: 'ο πάροχος ταυτότητάς σας',
    authTitle: 'Έλεγχος ταυτότητας',
    authNeedsOauth: provider => `Συνδεθείτε με ${provider} πριν δοκιμάσετε αυτήν την πύλη.`,
    authSignedIn: 'Η σύνδεση μέσω προγράμματος περιήγησης ολοκληρώθηκε.',
    connected: 'Συνδεδεμένο',
    signIn: 'Σύνδεση',
    signInWith: provider => `Σύνδεση με ${provider}`,
    enterUrlFirst: 'Εισαγάγετε πρώτα ένα URL πύλης.',
    signInIncomplete: 'Το παράθυρο σύνδεσης έκλεισε πριν ολοκληρωθεί ο έλεγχος ταυτότητας.',
    tokenTitle: 'Διακριτικό συνεδρίας',
    tokenDesc: 'Επικολλήστε το διακριτικό συνεδρίας από το αρχείο .env της απομακρυσμένης πύλης.',
    pasteSessionToken: 'Επικόλληση διακριτικού συνεδρίας',
    incompleteSignInTest: 'Συνδεθείτε πριν δοκιμάσετε αυτήν την πύλη που απαιτεί OAuth.',
    incompleteTokenTest: 'Εισαγάγετε ένα διακριτικό συνεδρίας πριν δοκιμάσετε αυτήν την πύλη.',
    testConnection: 'Δοκιμή σύνδεσης',
    testSucceeded: (baseUrl, version) => `Συνδεθήκατε με ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Εφαρμογή και επανασύνδεση',
    backToSetup: 'Πίσω',
    failedTitle: 'Η εγκατάσταση απέτυχε',
    settingUpTitle: 'Ρύθμιση του OpenAmer Agent',
    finishingTitle: 'Ολοκλήρωση',
    failedDesc:
      'Ένα από τα βήματα εγκατάστασης απέτυχε. Στα Windows, αυτό μπορεί να συμβεί αν εκτελείται άλλη παρουσία OpenAmer CLI ή της εφαρμογής επιφάνειας εργασίας. Σταματήστε τυχόν ενεργές παρουσίες OpenAmer και δοκιμάστε ξανά. Ελέγξτε τις λεπτομέρειες παρακάτω ή το αρχείο καταγραφής της εφαρμογής για το πλήρες ιστορικό.',
    activeDesc:
      'Αυτή είναι μια εφάπαξ ρύθμιση. Το πρόγραμμα εγκατάστασης OpenAmer κατεβάζει εξαρτήσεις και διαμορφώνει τον υπολογιστή σας. Οι επόμενες εκκινήσεις θα παραλείπουν αυτό το βήμα.',
    progress: (completed, total) => `Ολοκληρώθηκαν ${completed} από ${total} βήματα`,
    currentStage: stage => ` -- τώρα: ${stage}`,
    fetchingManifest: 'Ανάκτηση μανιφέστου εγκατάστασης...',
    error: 'Σφάλμα',
    hideOutput: 'Απόκρυψη εξόδου εγκατάστασης',
    showOutput: 'Εμφάνιση εξόδου εγκατάστασης',
    lines: count => `${count} ${count === 1 ? 'γραμμή' : 'γραμμές'}`,
    noOutput: 'Δεν υπάρχει ακόμη έξοδος.',
    cancelling: 'Ακύρωση...',
    cancelInstall: 'Ακύρωση εγκατάστασης',
    transcriptSaved: 'Το πλήρες αρχείο καταγραφής αποθηκεύτηκε στο',
    copiedOutput: 'Αντιγράφηκε!',
    copyOutput: 'Αντιγραφή εξόδου',
    reloadRetry: 'Επαναφόρτωση και νέα προσπάθεια'
  },
  onboarding: {
    headerTitle: 'Ας ρυθμίσουμε το OpenAmer Agent',
    headerDesc:
      'Συνδέστε έναν πάροχο μοντέλων για να ξεκινήσετε τη συνομιλία. Οι περισσότερες επιλογές απαιτούν μόνο ένα κλικ.',
    preparingInstall:
      'Το OpenAmer ολοκληρώνει την εγκατάσταση. Αυτό συνήθως διαρκεί λιγότερο από ένα λεπτό στην πρώτη εκτέλεση.',
    starting: 'Εκκίνηση OpenAmer…',
    lookingUpProviders: 'Αναζήτηση παρόχων...',
    collapse: 'Σύμπτυξη',
    otherProviders: 'Άλλοι πάροχοι',
    haveApiKey: 'Έχω κλειδί API',
    chooseLater: 'Θα επιλέξω πάροχο αργότερα',
    recommended: 'Συνιστάται',
    connected: 'Συνδεδεμένο',
    featuredPitch: 'Μία συνδρομή, 300+ κορυφαία μοντέλα — ο προτεινόμενος τρόπος για εκτέλεση του OpenAmer',
    fireworksPitch: 'API μοντέλου απευθείας — κορυφαία μοντέλα φιλοξενούμενα από το Fireworks',
    openRouterPitch: 'Ένα κλειδί, εκατοντάδες μοντέλα — μια ασφαλής προεπιλογή',
    apiKeyOptions: {
      fireworks: {
        short: 'API μοντέλου απευθείας',
        description: 'Άμεση πρόσβαση σε μοντέλα που φιλοξενούνται από το Fireworks AI.'
      },
      openrouter: {
        short: 'ένα κλειδί, πολλά μοντέλα',
        description: 'Φιλοξενεί εκατοντάδες μοντέλα πίσω από ένα κλειδί. Καλή προεπιλογή για νέες εγκαταστάσεις.'
      },
      openai: {
        short: 'Μοντέλα κλάσης GPT',
        description: 'Άμεση πρόσβαση σε μοντέλα OpenAI.'
      },
      gemini: {
        short: 'Μοντέλα Gemini',
        description: 'Άμεση πρόσβαση σε μοντέλα Google Gemini.'
      },
      xai: {
        short: 'Μοντέλα Grok',
        description: 'Άμεση πρόσβαση σε μοντέλα xAI Grok.'
      },
      local: {
        short: 'αυτοφιλοξενούμενο',
        description:
          'Στρέψτε το OpenAmer σε τοπικό ή αυτοφιλοξενούμενο endpoint συμβατό με OpenAI (vLLM, llama.cpp, Ollama, κ.λπ.).'
      }
    },
    backToSignIn: 'Επιστροφή στη σύνδεση',
    getKey: 'Λήψη κλειδιού',
    replaceCurrent: 'Αντικατάσταση τρέχουσας τιμής',
    pasteApiKey: 'Επικόλληση κλειδιού API',
    localApiKeyPlaceholder: 'Κλειδί API (προαιρετικό — μόνο αν το endpoint σας απαιτεί ένα)',
    couldNotSave: 'Αδυναμία αποθήκευσης διαπιστευτηρίων.',
    connecting: 'Σύνδεση',
    update: 'Ενημέρωση',
    flowSubtitles: {
      pkce: 'Ανοίγει το πρόγραμμα περιήγησης για σύνδεση και συνεχίζει εδώ',
      device_code: 'Ανοίγει μια σελίδα επαλήθευσης στον περιηγητή σας — το OpenAmer συνδέεται αυτόματα',
      external: 'Συνδεθείτε μία φορά στο τερματικό σας, και μετά επιστρέψτε στη συνομιλία'
    },
    startingSignIn: provider => `Έναρξη σύνδεσης για ${provider}...`,
    verifyingCode: provider => `Επαλήθευση κωδικού σας με ${provider}...`,
    connectedProvider: provider => `Το ${provider} συνδέθηκε`,
    connectedPicking: provider => `Το ${provider} συνδέθηκε. Επιλογή προεπιλεγμένου μοντέλου...`,
    signInFailed: 'Η σύνδεση απέτυχε. Δοκιμάστε ξανά.',
    pickDifferentProvider: 'Επιλέξτε διαφορετικό πάροχο',
    signInWith: provider => `Σύνδεση με ${provider}`,
    openedBrowser: provider => `Ανοίξαμε το ${provider} στον περιηγητή σας.`,
    authorizeThere: 'Εξουσιοδοτήστε το OpenAmer εκεί.',
    copyAuthCode: 'Αντιγράψτε τον κωδικό εξουσιοδότησης και επικολλήστε τον παρακάτω.',
    pasteAuthCode: 'Επικολλήστε κωδικό εξουσιοδότησης',
    reopenAuthPage: 'Ξανανοίξτε τη σελίδα εξουσιοδότησης',
    autoBrowser: provider =>
      `Ανοίξαμε το ${provider} στον περιηγητή σας. Εξουσιοδοτήστε το OpenAmer εκεί και θα συνδεθείτε αυτόματα — δεν χρειάζεται αντιγραφή ή επικόλληση.`,
    reopenSignInPage: 'Ξανανοίξτε τη σελίδα σύνδεσης',
    waitingAuthorize: 'Αναμονή για εξουσιοδότηση...',
    externalPending: provider =>
      `Το ${provider} συνδέεται μέσω του δικού του CLI. Εκτελέστε αυτή την εντολή σε ένα τερματικό, και μετά επιστρέψτε και επιλέξτε "Συνδέθηκα":`,
    signedIn: 'Συνδέθηκα',
    deviceCodeOpened: provider => `Ανοίξαμε το ${provider} στον περιηγητή σας. Εισαγάγετε αυτόν τον κωδικό εκεί:`,
    reopenVerification: 'Ξανανοίξτε τη σελίδα επαλήθευσης',
    copy: 'Αντιγραφή',
    defaultModel: 'Προεπιλεγμένο μοντέλο',
    freeTier: 'Δωρεάν επίπεδο',
    pro: 'Προ',
    free: 'Δωρεάν',
    price: (input, output) => `${input} είσοδος / ${output} έξοδος ανά Mtok`,
    change: 'Αλλαγή',
    startChatting: 'Έναρξη',
    docs: provider => `${provider} έγγραφα`
  },
  modelPicker: {
    title: 'Αλλαγή μοντέλου',
    current: 'τρέχον:',
    unknown: '(άγνωστο)',
    search: 'Φιλτράρισμα παρόχων και μοντέλων...',
    noModels: 'Δεν βρέθηκαν μοντέλα.',
    addProvider: 'Προσθήκη παρόχου',
    loadFailed: 'Δεν ήταν δυνατή η φόρτωση μοντέλων',
    noAuthenticatedProviders: 'Δεν υπάρχουν πιστοποιημένοι πάροχοι.',
    pro: 'Προ',
    proNeedsSubscription: 'Τα μοντέλα Pro απαιτούν πληρωμένη συνδρομή OpenAmer.',
    free: 'Δωρεάν',
    freeTier: 'Δωρεάν επίπεδο',
    priceTitle: 'Τιμή εισόδου / εξόδου ανά εκατομμύριο token',
    wasPrice: 'ήταν'
  },
  modelVisibility: {
    title: 'Μοντέλα',
    search: 'Αναζήτηση μοντέλων',
    noAuthenticatedProviders: 'Δεν υπάρχουν πιστοποιημένοι πάροχοι.',
    addProvider: 'Προσθήκη παρόχου…'
  },
  shell: {
    windowControls: 'Χειριστήρια παραθύρου',
    paneControls: 'Χειριστήρια πλαισίου',
    appControls: 'Έλεγχοι εφαρμογής',
    modelMenu: {
      search: 'Αναζήτηση μοντέλων',
      noModels: 'Δεν βρέθηκαν μοντέλα',
      editModels: 'Επεξεργασία μοντέλων…',
      refreshModels: 'Ανανέωση μοντέλων',
      fast: 'Γρήγορο'
    },
    modelOptions: {
      noOptions: 'Δεν υπάρχουν επιλογές για αυτό το μοντέλο',
      options: 'Επιλογές',
      thinking: 'Σκέψη',
      fast: 'Γρήγορο',
      effort: 'Προσπάθεια',
      minimal: 'Ελάχιστο',
      low: 'Χαμηλό',
      medium: 'Μεσαίο',
      high: 'Υψηλό',
      xhigh: 'Πολύ υψηλό',
      max: 'Μέγιστο',
      ultra: 'Εξαιρετικό',
      updateFailed: 'Η ενημέρωση των επιλογών του μοντέλου απέτυχε',
      fastFailed: 'Η ενημέρωση της λειτουργίας γρήγορης απέτυχε'
    },
    gatewayMenu: {
      gateway: 'Πύλη',
      connected: 'Συνδεδεμένο',
      connecting: 'Σύνδεση',
      offline: 'Εκτός σύνδεσης',
      inferenceReady: 'Η συμπέραση είναι έτοιμη',
      inferenceNotReady: 'Η εξαγωγή δεν είναι έτοιμη',
      checkingInference: 'Έλεγχος εξαγωγής',
      disconnected: 'Αποσυνδεδεμένο',
      openSystem: 'Άνοιγμα πίνακα συστήματος',
      connection: label => `Σύνδεση: ${label}`,
      recentActivity: 'Πρόσφατη δραστηριότητα',
      viewAllLogs: 'Προβολή όλων των καταγραφών →',
      messagingPlatforms: 'Πλατφόρμες μηνυμάτων'
    },
    approvalMode: {
      title: 'Λειτουργία έγκρισης',
      ariaLabel: mode => `Λειτουργία έγκρισης: ${mode}`,
      manual: 'Οδηγός',
      manualDescription: 'Ρώτησε πριν από ενέργειες που απαιτούν έγκριση',
      smart: 'Έξυπνο',
      smartDescription: 'Αυτόματη αξιολόγηση ενεργειών και ερώτηση όταν απαιτείται',
      off: 'Απενεργοποιημένο',
      offDescription: 'Εκτέλεση χωρίς προτροπές έγκρισης'
    },
    statusbar: {
      unknown: 'άγνωστο',
      restart: 'επανεκκίνηση',
      update: 'ενημέρωση',
      updateInProgress: 'Η ενημέρωση είναι σε εξέλιξη',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? 'δέσμευση' : 'δεσμεύσεις'} πίσω από ${branch}`,
      desktopVersion: version => `OpenAmer Επιφάνεια εργασίας v${version}`,
      backendVersion: version => `Διακομιστής v${version}`,
      clientLabel: version => `Πελάτης v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Απομακρυσμένο: ${host}`,
      connectionCloud: host => `Σύννεφο: ${host}`,
      connectionCloudTooltip: host => `Συνδεδεμένο με το OpenAmer Cloud στο ${host} · κλικ για διαχείριση`,
      connectionSshTooltip: host => `Συνδεδεμένο μέσω SSH στο ${host} · κλικ για διαχείριση`,
      connectionRemoteTooltip: host => `Συνδεδεμένο στο απομακρυσμένο backend ${host} · κάντε κλικ για διαχείριση`,
      backendLabel: version => `διακομιστής v${version}`,
      commit: sha => `έκδοση ${sha}`,
      branch: branch => `κλάδος ${branch}`,
      closeCommandCenter: 'Κλείσιμο κέντρου ελέγχου',
      openCommandCenter: 'Άνοιγμα κέντρου ελέγχου',
      showTerminal: 'Εμφάνιση τερματικού',
      hideTerminal: 'Απόκρυψη τερματικού',
      gateway: 'Πύλη',
      gatewayReady: 'έτοιμο',
      gatewayNeedsSetup: 'απαιτεί ρύθμιση',
      gatewayChecking: 'έλεγχος',
      gatewayConnecting: 'σύνδεση',
      gatewayOffline: 'εκτός σύνδεσης',
      gatewayRestarting: 'επανεκκίνηση…',
      gatewayTitle: 'Κατάσταση πύλης inference OpenAmer',
      agents: 'Πράκτορες',
      closeAgents: 'Κλείσιμο πρακτόρων',
      openAgents: 'Άνοιγμα πρακτόρων',
      subagents: count => `${count} ${count === 1 ? 'υποπράκτορας' : 'υποπράκτορες'}`,
      failed: count => `${count} αποτυχημένα`,
      running: count => `${count} σε εξέλιξη`,
      cron: 'Χρονοπρογραμματισμός',
      openCron: 'Άνοιγμα εργασιών cron',
      webhooks: 'Διαδικτυακά αγκίστρια',
      openWebhooks: 'Άνοιγμα διαδικτυακών αγκιστρίων',
      starmap: 'Γράφημα μνήμης',
      openStarmap: 'Άνοιγμα γραφήματος μνήμης',
      turnRunning: 'Σε εκτέλεση',
      currentTurnElapsed: 'Χρόνος τρέχοντος γύρου',
      contextUsage: 'Χρήση πλαισίου',
      contextUsagePanel: {
        categories: {
          conversation: 'Συνομιλία',
          mcp: 'ΜΠΚΠ',
          memory: 'Μνήμη',
          rules: 'Κανόνες',
          skills: 'Δεξιότητες',
          subagent_definitions: 'Ορισμοί υποπρακτόρων',
          system_prompt: 'Προτροπή συστήματος',
          tool_definitions: 'Ορισμοί εργαλείων'
        },
        empty: 'Δεν υπάρχουν ακόμη δεδομένα πλαισίου',
        loading: 'Φόρτωση ανάλυσης…',
        percentFull: percent => `${percent}% Πλήρες`,
        title: 'Χρήση πλαισίου',
        tokenSummary: (used, max) => `${used} / ${max} Διακριτικά`
      },
      openContextUsage: 'Άνοιγμα ανάλυσης χρήσης πλαισίου',
      session: 'Συνεδρία',
      runtimeSessionElapsed: 'Η συνεδρία εκτέλεσης ολοκληρώθηκε',
      yoloOn:
        'YOLO ενεργο — αυτό approve επικίνδυνες εντολές. Κλικ για απενεργοποίηση. Shift+click αλλάζει την κατάσταση παγκοσμίως.',
      yoloOff: 'YOLO απενεργο — κλικ για approve επικίνδυνες εντολές. Shift+click αλλάζει την κατάσταση παγκοσμίως.',
      modelNone: 'κανένα',
      noModel: 'χωρίς μοντέλο',
      switchModel: 'Αλλαγή μοντέλου',
      openModelPicker: 'Άνοιγμα επιλογέα μοντέλου',
      modelPinned: 'αγιπρωμένο από εσάς· οι νέες συνομιλίες χρησιμοποιούν αυτό αντί της προεπιλογής στις Ρυθμίσεις',
      modelTitle: (provider, model) => `Μοντέλο · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Δεξιά πλαϊνή στήλη',
    panelsAria: 'Πίνακες δεξιάς πλαϊνής στήλης',
    files: 'Σύστημα αρχείων',
    terminal: 'Τερματικό',
    noFolderSelected: 'Δεν έχει επιλεγεί φάκελος',
    changeCwdTitle: 'Αλλαγή φακέλου εργασίας',
    remotePickerTitle: 'Επιλογή απομακρυσμένου φακέλου',
    remotePickerDescription: 'Περιήγηση στους φακέλους του συνδεδεμένου διακομιστή.',
    remotePickerSelect: 'Επιλογή φακέλου',
    folderTip: cwd => `${cwd} — κάντε κλικ για αλλαγή φακέλου`,
    openFolder: 'Άνοιγμα φακέλου',
    refreshTree: 'Ανανέωση δέντρου',
    collapseAll: 'Σύμπτυξη όλων των φακέλων',
    previewUnavailable: 'Η προεπισκόπηση δεν είναι διαθέσιμη',
    couldNotPreview: path => `Δεν ήταν δυνατή η προεπισκόπηση: ${path}`,
    noProjectTitle: 'Κανένα έργο',
    noProjectBody: 'Ανοίξτε ένα έργο για να περιηγηθείτε στα αρχεία του και να ελέγξετε τις αλλαγές.',
    noProjectOpen: 'Δεν υπάρχει ανοιχτό έργο',
    noDiffs: 'Καμία διαφορά',
    unreadableTitle: 'Μη αναγνώσιμο',
    unreadableBody: error => `Δεν ήταν δυνατή η ανάγνωση αυτού του φακέλου (${error}).`,
    emptyTitle: 'Κενό',
    emptyBody: 'Αυτός ο φάκελος είναι κενός.',
    treeErrorTitle: 'Σφάλμα δέντρου',
    treeErrorBody: 'Το δέντρο αρχείων παρουσίασε σφάλμα κατά την απόδοση αυτού του φακέλου.',
    tryAgain: 'Δοκιμάστε ξανά',
    loadingTree: 'Φόρτωση δέντρου αρχείων',
    loadingFiles: 'Φόρτωση αρχείων',
    terminalHide: 'Απόκρυψη τερματικού',
    terminalsAria: 'Τερματικά',
    terminalNew: 'Νέο τερματικό',
    terminalCloseOthers: 'Κλείσιμο άλλων',
    terminalCloseAll: 'Κλείσιμο όλων',
    addToChat: 'Προσθήκη στη συνομιλία'
  },
  preview: {
    tab: 'Προεπισκόπηση',
    closeTab: label => `Κλείσιμο ${label}`,
    closeOthers: 'Κλείσιμο άλλων',
    closeToRight: 'Κλείσιμο προς τα δεξιά',
    closeAll: 'Κλείσιμο όλων',
    closePane: 'Κλείσιμο πλαισίου προεπισκόπησης',
    loading: 'Φόρτωση προεπισκόπησης',
    unavailable: 'Προεπισκόπηση μη διαθέσιμη',
    opening: 'Άνοιγμα...',
    hide: 'Απόκρυψη',
    openPreview: 'Άνοιγμα προεπισκόπησης',
    openInBrowser: 'Άνοιγμα στο πρόγραμμα περιήγησης',
    linkHint: '⌘/Ctrl-κλικ για παράθυρο προεπισκόπησης',
    sourceLineTitle: 'Κλικ για επιλογή · Shift-κλικ για επέκταση · σύρετε στο πεδίο σύνθεσης',
    source: 'ΠΗΓΗ',
    renderedPreview: 'ΠΡΟΕΠΙΣΚΟΠΗΣΗ',
    diff: 'ΔΙΑΦΟΡΕΣ',
    unknownSize: 'άγνωστο μέγεθος',
    binaryTitle: 'Αυτό φαίνεται να είναι δυαδικό αρχείο',
    binaryBody: label => `Η προεπισκόπηση του ${label} μπορεί να εμφανίσει μη αναγνώσιμο κείμενο.`,
    largeTitle: 'Αυτό το αρχείο είναι μεγάλο',
    largeBody: (label, size) => `Το ${label} είναι ${size}. Το OpenAmer θα εμφανίσει μόνο τα πρώτα 512 KB.`,
    previewAnyway: "Προεπισκόπηση παρ' όλα αυτά",
    truncated: 'Εμφάνιση πρώτων 512 KB.',
    noInlineTitle: 'Χωρίς ενσωματωμένη προεπισκόπηση',
    noInlineBody: mimeType => `Το ${mimeType || 'This file type'} μπορεί ακόμη να επισυναφθεί ως πλαίσιο.`,
    edit: 'Επεξεργασία',
    editing: 'Γίνεται επεξεργασία',
    unsavedChanges: 'Μη αποθηκευμένες αλλαγές',
    saveFailed: message => `Αδυναμία αποθήκευσης: ${message}`,
    diskChangedTitle: 'Το αρχείο άλλαξε στον δίσκο',
    diskChangedBody:
      'Αυτό το αρχείο άλλαξε από τότε που το ανοίξατε. Να το αντικαταστήσετε με τη δική σας έκδοση ή να απορρίψετε τις αλλαγές και να το ξαναφορτώσετε;',
    overwrite: 'Αντικατάσταση',
    discardReload: 'Απόρριψη & ξαναφόρτωση',
    console: {
      deselect: 'Αποεπιλογή εγγραφής',
      select: 'Επιλογή εγγραφής',
      copyFailed: 'Δεν ήταν δυνατή η αντιγραφή της εξόδου κονσόλας',
      copyEntry: 'Αντιγραφή αυτής της εγγραφής',
      sendEntry: 'Αποστολή αυτής της εγγραφής στη συνομιλία',
      messages: count => `Μηνύματα κονσόλας ${count}`,
      resize: 'Προσαρμογή μεγέθους κονσόλας προεπισκόπησης',
      title: 'Κονσόλα Προεπισκόπησης',
      selected: count => `Επιλέχθηκε ${count}`,
      sendToChat: 'Αποστολή στη συνομιλία',
      copySelected: 'Αντιγραφή επιλεγμένων στο πρότυπο',
      copyAll: 'Αντιγραφή όλων στο πρότυπο',
      copy: 'Αντιγραφή',
      clear: 'Καθαρισμός',
      empty: 'Δεν υπάρχουν ακόμα μηνύματα κονσόλας.',
      promptHeader: 'Κονσόλα προεπισκόπησης:',
      sentTitle: 'Αποστολή στη συνομιλία',
      sentMessage: count => `${count} καταχώριση ιστορικού${count === 1 ? 'y' : 'ies'} προστέθηκε στο πεδίο σύνθεσης`
    },
    web: {
      appFailedToBoot: 'Η εφαρμογή προεπισκόπησης απέτυσε να εκκινηθεί',
      serverNotFound: 'Ο διακομιστής δεν βρέθηκε',
      failedToLoad: 'Η προεπισκόπηση απέτυσε να φορτώσει',
      tryAgain: 'Δοκιμάστε ξανά',
      restarting: 'Το OpenAmer επανεκκινείται...',
      askRestart: 'Ζητήστε από το OpenAmer να επανεκκινήσει τον διακομιστή',
      lookingRestart: taskId => `Το OpenAmer αναζητά διακομιστή προεπισκόπησης για επανεκκίνηση (${taskId})`,
      restartingTitle: 'Επανεκκίνηση διακομιστή προεπισκόπησης',
      restartingMessage: 'Το OpenAmer εργάζεται στο παρασκήνιο. Παρακολουθήστε την κονσόλα προεπισκόπησης για πρόοδο.',
      startRestartFailed: message => `Δεν ήταν δυνατή η έναρξη επανεκκίνησης διακομιστή: ${message}`,
      restartFailed: 'Η επανεκκίνηση του διακομιστή απέτυχε',
      hideConsole: 'Απόκρυψη κονσόλας προεπισκόπησης',
      showConsole: 'Εμφάνιση κονσόλας προεπισκόπησης',
      hideDevTools: 'Απόκρυψη DevTools προεπισκόπησης',
      openDevTools: 'Άνοιγμα DevTools προεπισκόπησης',
      finishedRestarting: message =>
        `Το OpenAmer ολοκλήρωσε την επανεκκίνηση του διακομιστή προεπισκόπησης${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Η επανεκκίνηση του διακομιστή απέτυχε: ${message}`,
      unknownError: 'άγνωστο σφάλμα',
      restartedTitle: 'Ο διακομιστής προεπισκόπησης επανεκκινήθηκε',
      reloadingNow: 'Επαναφόρτωση της προεπισκόπησης τώρα.',
      restartFailedTitle: 'Η επανεκκίνηση της προεπισκόπησης απέτυχε',
      restartFailedMessage: 'Το OpenAmer δεν μπόρεσε να επανεκκινήσει τον διακομιστή.',
      stillWorking:
        'Το OpenAmer εξακολουθεί να εργάζεται, αλλά δεν έχει φτάσει ακόμη αποτέλεσμα επανεκκίνησης. Η εντολή διακομιστή μπορεί να εκτελείται στο προσκήνιο.',
      workspaceReloading: 'Ο χώρος εργασίας άλλαξε, γίνεται επαναφόρτωση της προεπισκόπησης',
      fileChanged: url => `Το αρχείο άλλαξε, γίνεται επαναφόρτωση της προεπισκόπησης: ${url}`,
      filesChanged: (count, url) => `${count} αλλαγές αρχείων, γίνεται επαναφόρτωση της προεπισκόπησης: ${url}`,
      watchFailed: message => `Δεν ήταν δυνατή η παρακολούθηση του αρχείου προεπισκόπησης: ${message}`,
      moduleMimeDescription:
        'Τα module scripts σερβίρονται με λάθος τύπο MIME. Αυτό συνήθως σημαίνει ότι ένας στατικός διακομιστής αρχείων σερβίρει μια εφαρμογή Vite/React αντί για τον dev server του project.',
      loadFailedConsole: (code, message) => `Η φόρτωση απέτυχε${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Δεν ήταν δυνατή η πρόσβαση στη σελίδα προεπισκόπησης.',
      openTarget: url => `Άνοιγμα ${url}`,
      fallbackTitle: 'Προεπισκόπηση'
    }
  },
  zones: {
    showHeader: 'Εμφάνιση κεφαλίδας',
    hideHeader: 'Απόκρυψη κεφαλίδας',
    minimize: 'Ελαχιστοποίηση',
    restore: 'Επαναφορά',
    closeRunningTitle: 'Κλείσιμο ενεργής καρτέλας;',
    closeRunningBody:
      'Αυτή η συνομιλία εξακολουθεί να λειτουργεί (ή περιμένει την εισαγωγή σας). Το κλείσιμο της καρτέλας την αποκρύπτει — η συνεδρία διατηρεί την πρόοδό της και μπορεί να ανοίξει ξανά από την πλαϊνή στήλη.',
    closeRunningConfirm: 'Κλείσιμο καρτέλας',
    closeOthers: 'Κλείσιμο άλλων',
    closeToRight: 'Κλείσιμο προς τα δεξιά',
    closeAll: 'Κλείσιμο όλων',
    newSessionTab: 'Νέα καρτέλα συνεδρίας',
    split: dir => `Διαχωρισμός ${dir}`,
    move: dir => `Μετακίνηση ${dir}`,
    dirUp: 'πάνω',
    dirDown: 'κάτω',
    dirLeft: 'αριστερά',
    dirRight: 'δεξιά',
    pluginDisabled: pluginId => `Η προσθήκη "${pluginId}" απενεργοποιήθηκε`,
    pluginDisabledBody: 'Επανενεργοποιήστε την στις Ρυθμίσεις → Προσθήκες για να επανέλθει το παράθυρο.',
    missingPane: paneId => `λείπει παράθυρο: ${paneId}`,
    editTitle: 'Διατάξεις',
    editHint: 'Επιλέξτε διάταξη ή σύρετε παράθυρα μεταξύ ζωνών. Κάντε δεξί κλικ σε μια ζώνη για διαχωρισμό.',
    reset: 'Επαναφορά',
    templates: 'Πρότυπα',
    custom: 'Προσαρμοσμένο',
    newGridLayout: 'Νέα διάταξη πλέγματος',
    saveCurrentAs: 'Αποθήκευση τρέχουσας διάταξης ως προτύπου',
    nameLayoutPlaceholder: 'Ονομάστε αυτή τη διάταξη…',
    deletePreset: name => `Διαγραφή ${name}`,
    zoneEditorTitle: 'Επεξεργαστής ζωνών',
    editorHintPre: 'κλικ για διαχωρισμό · ',
    editorHintPost:
      ' αλλάζει τη γραμμή · σύρετε πάνω σε ζώνες για συγχώνευση · σύρετε τα κοινά όρια για αλλαγή μεγέθους',
    templateColumns: 'Στήλες',
    templateRows: 'Γραμμές',
    templateGrid: 'Πλέγμα',
    templatePriority: 'Προτεραιότητα',
    zoneTag: index => `ζώνη ${index}`,
    mergeZones: count => `Συγχώνευση ${count} ζωνών`,
    customZoneName: count => `Προσαρμοσμένη ${count}-ζωνών`,
    layoutNamePlaceholder: fallback => `Όνομα διάταξης (${fallback})`,
    saveApply: 'Αποθήκευση & εφαρμογή',
    notExpressible: 'αυτή η διάταξη αλληλομπλέκεται (pinwheel) — δεν εκφράζεται ακόμη ως ένθετοι διαχωρισμοί',
    zoneCount: count => `${count} ζώνες`
  },
  assistant: {
    thread: {
      loadingSession: 'Φόρτωση συνεδρίας',
      showEarlier: 'Εμφάνιση παλαιότερων μηνυμάτων',
      loadingResponse: 'Το OpenAmer φορτώνει μια απόκριση',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Θα συνεχιστεί όταν ολοκληρωθεί η εργασία παρασκηνίου'
          : `Θα συνεχιστεί όταν ολοκληρωθούν ${count} εργασίες παρασκηνίου`,
      thinking: 'Σκέψη',
      today: time => `Σήμερα, ${time}`,
      yesterday: time => `Χθες, ${time}`,
      copy: 'Αντιγραφή',
      refresh: 'Ανανέωση',
      moreActions: 'Περισσότερες ενέργειες',
      branchNewChat: 'Διακλάδωση σε νέα συνομιλία',
      dismissError: 'Παραίτηση σφάλματος',
      readAloudFailed: 'Η ανάγνωση φωναχτά απέτυχε',
      preparingAudio: 'Προετοιμασία ήχου...',
      stopReading: 'Διακοπή ανάγνωσης',
      readAloud: 'Ανάγνωση φωναχτά',
      editMessage: 'Επεξεργασία μηνύματος',
      expandMessage: 'Ανάπτυξη μηνύματος',
      scrollToBottom: 'Κύλιση στο κάτω μέρος',
      stop: 'Διακοπή',
      restorePrevious: 'Επαναφορά προηγούμενου σημείου ελέγχου',
      restoreCheckpoint: 'Επαναφορά σημείου ελέγχου',
      restoreFromHere: 'Επαναφορά σημείου ελέγχου — επανεκτέλεση από αυτή την προτροπή',
      restoreTitle: 'Επαναφορά σε αυτό το σημείο ελέγχου;',
      restoreBody:
        'Ό,τι ακολουθεί αυτή την προτροπή αφαιρείται από τη συνομιλία και η προτροπή εκτελείται ξανά από εδώ.',
      restoreConfirm: 'Επαναφορά & επανεκτέλεση',
      restoreNext: 'Επαναφορά επόμενου σημείου ελέγχου',
      goForward: 'Μετάβαση μπροστά',
      sendEdited: 'Αποστολή επεξεργασμένου μηνύματος',
      attachingFile: 'Επισύναψη…'
    },
    approval: {
      gatewayDisconnected: 'Η πύλη OpenAmer δεν είναι συνδεδεμένη',
      sendFailed: 'Δεν ήταν δυνατή η αποστολή απάντησης έγκρισης',
      run: 'Εκτέλεση',
      command: 'Εντολή',
      moreOptions: 'Περισσότερες επιλογές έγκρισης',
      allowSession: 'Να επιτρέπεται για αυτή τη συνεδρία',
      alwaysAllowMenu: 'Να επιτρέπεται πάντα…',
      jumpToApproval: 'Απαιτείται έγκριση',
      reject: 'Απόρριψη',
      alwaysTitle: 'Να επιτρέπεται πάντα αυτή η εντολή;',
      alwaysDescription: pattern =>
        `Αυτό προσθέτει το μοτίβο «${pattern}» στη μόνιμη λίστα επιτρεπόμενων (~/.openamer/config.yaml). Το OpenAmer δεν θα ρωτήσει ξανά για εντολές σαν αυτή — σε αυτή τη συνεδρία ή σε οποιαδήποτε μελλοντική.`,
      alwaysAllow: 'Να επιτρέπεται πάντα'
    },
    clarify: {
      notReady: 'Το αίτημα διευκρίνισης δεν είναι ακόμη έτοιμο',
      gatewayDisconnected: 'Η πύλη OpenAmer δεν είναι συνδεδεμένη',
      sendFailed: 'Δεν ήταν δυνατή η αποστολή απάντησης διευκρίνισης',
      loadingQuestion: 'Φόρτωση ερώτησης…',
      other: 'Άλλο (πληκτρολογήστε την απάντησή σας)',
      placeholder: 'Πληκτρολογήστε την απάντησή σας…',
      skip: 'Παράλειψη',
      skipped: 'Παραλείφθηκε',
      continueLabel: 'Συνέχεια',
      lateAnswer: (question, choice) => `Σχετικά: «${question}» — η απάντησή μου: ${choice}`,
      lateAnswerTip: 'Σύνταξη αυτής της απάντησης ως επακόλουθο μήνυμα',
      lateAnswerHint:
        'Αυτή η προτροπή δεν αναμένει πλέον. Επιλέξτε μια επιλογή για να τη συντάξετε ως επακόλουθο μήνυμα.'
    },
    tool: {
      code: 'Κώδικας',
      copyCode: 'Αντιγραφή κώδικα',
      renderingImage: 'Απόδοση εικόνας',
      copyOutput: 'Αντιγραφή εξόδου',
      copyCommand: 'Αντιγραφή εντολής',
      copyContent: 'Αντιγραφή περιεχομένου',
      copyUrl: 'Αντιγραφή URL',
      copyResults: 'Αντιγραφή αποτελεσμάτων',
      copyQuery: 'Αντιγραφή ερωτήματος',
      copyFile: 'Αντιγραφή αρχείου',
      copyPath: 'Αντιγραφή διαδρομής',
      outputAlt: 'Έξοδος εργαλείου',
      rawResponse: 'Ακατέργαστη απόκριση',
      copyActivity: 'Αντιγραφή δραστηριότητας',
      recoveredOne: 'Ανακτήθηκε μετά από 1 αποτυχημένο βήμα',
      recoveredMany: count => `Ανακτήθηκε μετά από ${count} αποτυχημένα βήματα`,
      failedOne: '1 βήμα απέτυχε',
      failedMany: count => `${count} βήματα απέτυχαν`,
      statusRunning: 'Σε εκτέλεση',
      statusError: 'Σφάλμα',
      statusRecovered: 'Ανακτήθηκε',
      statusDone: 'Ολοκληρώθηκε',
      actions: {
        read: 'Ανάγνωση',
        reading: 'Ανάγνωση',
        opened: 'Άνοιξε',
        opening: 'Άνοιγμα',
        failedToOpen: 'Αποτυχία ανοίγματος',
        searched: 'Αναζητήθηκε',
        searching: 'Αναζήτηση',
        ran: 'Εκτελέστηκε',
        running: 'Εκτελείται',
        ranCode: 'Εκτελέστηκε κώδικας',
        runningCode: 'Σενάριο'
      },
      prefixes: {
        browser: 'Περιηγητής',
        web: 'Ιστός'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Εκτελείται ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Εκτελείται ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Έγινε κλικ σε στοιχείο σελίδας',
          pending: 'Γίνεται κλικ σε στοιχείο σελίδας',
          pendingAction: 'Γίνεται κλικ'
        },
        browser_fill: {
          done: 'Συμπληρώθηκε πεδίο φόρμας',
          pending: 'Συμπληρώνεται πεδίο φόρμας',
          pendingAction: 'Συμπλήρωση'
        },
        browser_navigate: {
          done: 'Άνοιξε σελίδα',
          pending: 'Άνοιγμα σελίδας',
          pendingAction: 'Άνοιγμα'
        },
        browser_snapshot: {
          done: 'Λήφθηκε στιγμιότυπο σελίδας',
          pending: 'Λήψη στιγμιότυπου σελίδας',
          pendingAction: 'Λήψη'
        },
        browser_take_screenshot: {
          done: 'Έγινε λήψη στιγμιότυπου',
          pending: 'Γίνεται λήψη στιγμιότυπου',
          pendingAction: 'Λήψη'
        },
        browser_type: {
          done: 'Πληκτρολογήθηκε στη σελίδα',
          pending: 'Γίνεται πληκτρολόγηση στη σελίδα',
          pendingAction: 'Πληκτρολόγηση'
        },
        clarify: {
          done: 'Έγινε ερώτηση',
          pending: 'Γίνεται ερώτηση',
          pendingAction: 'Ερώτηση'
        },
        cronjob: {
          done: 'Εργασία Cron',
          pending: 'Χρονοπρογραμματισμός εργασίας Cron',
          pendingAction: 'Χρονοπρογραμματισμός'
        },
        edit_file: {
          done: 'Έγινε επεξεργασία αρχείου',
          pending: 'Γίνεται επεξεργασία αρχείου',
          pendingAction: 'Επεξεργασία'
        },
        execute_code: {
          done: 'Εκτελέστηκε κώδικας',
          pending: 'Συγγραφή σεναρίου',
          pendingAction: 'Συγγραφή σεναρίου'
        },
        image_generate: {
          done: 'Δημιουργήθηκε εικόνα',
          pending: 'Γίνεται δημιουργία εικόνας',
          pendingAction: 'Δημιουργία'
        },
        list_files: {
          done: 'Καταγράφηκαν αρχεία',
          pending: 'Γίνεται καταγραφή αρχείων',
          pendingAction: 'Καταγραφή'
        },
        patch: {
          done: 'Ενημερώθηκε αρχείο',
          pending: 'Επιδιόρθωση αρχείου',
          pendingAction: 'Επιδιόρθωση'
        },
        read_file: {
          done: 'Ανάγνωση αρχείου',
          pending: 'Ανάγνωση αρχείου',
          pendingAction: 'Ανάγνωση'
        },
        search_files: {
          done: 'Αναζήτηση σε αρχεία',
          pending: 'Αναζήτηση σε αρχεία',
          pendingAction: 'Αναζήτηση'
        },
        session_search_recall: {
          done: 'Αναζήτηση στο ιστορικό συνεδρίας',
          pending: 'Αναζήτηση στο ιστορικό συνεδρίας',
          pendingAction: 'Αναζήτηση'
        },
        terminal: {
          done: 'Εκτέλεση εντολής',
          pending: 'Εκτέλεση εντολής',
          pendingAction: 'Εκτέλεση'
        },
        todo: {
          done: 'Ενημέρωση εργασιών',
          pending: 'Ενημέρωση εργασιών',
          pendingAction: 'Ενημέρωση'
        },
        vision_analyze: {
          done: 'Ανάλυση εικόνας',
          pending: 'Ανάλυση εικόνας',
          pendingAction: 'Ανάλυση'
        },
        web_extract: {
          done: 'Ανάγνωση ιστοσελίδας',
          pending: 'Ανάγνωση ιστοσελίδας',
          pendingAction: 'Ανάγνωση'
        },
        web_search: {
          done: 'Αναζήτηση στον ιστό',
          pending: 'Αναζήτηση στον ιστό',
          pendingAction: 'Αναζήτηση'
        },
        write_file: {
          done: 'Επεξεργασμένο αρχείο',
          pending: 'Επεξεργασία αρχείου',
          pendingAction: 'Επεξεργασία'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Η πύλη OpenAmer δεν είναι συνδεδεμένη',
    sudoSendFailed: 'Δεν ήταν δυνατή η αποστολή του κωδικού sudo',
    secretSendFailed: 'Δεν ήταν δυνατή η αποστολή του μυστικού',
    sudoTitle: 'Κωδικός διαχειριστή',
    sudoDesc:
      'Το OpenAmer χρειάζεται τον κωδικό sudo σας για να εκτελέσει μια προνομιακή εντολή. Αποστέλλεται μόνο στον τοπικό σας παράγοντα.',
    sudoPlaceholder: 'κωδικός sudo',
    secretTitle: 'Απαιτείται μυστικό',
    secretDesc: 'Το OpenAmer χρειάζεται διαπιστευτήριο για να συνεχίσει.',
    secretPlaceholder: 'τιμή μυστικού'
  },
  desktop: {
    audioReadFailed: 'Δεν ήταν δυνατή η ανάγνωση του ηχογραφημένου ήχου',
    sessionUnavailable: 'Η συνεδρία δεν είναι διαθέσιμη',
    createSessionFailed: 'Δεν ήταν δυνατή η δημιουργία νέας συνεδρίας',
    promptFailed: 'Η προτροπή απέτυχε',
    providerCredentialRequired: 'Προσθέστε διαπιστευτήριο παρόχου πριν στείλετε το πρώτο σας μήνυμα.',
    emptySlashCommand: 'κενή εντολή κάθετου',
    desktopCommands: 'Εντολές επιφάνειας εργασίας',
    skillCommandsAvailable: count => `${count} διαθέσιμες εντολές δεξιοτήτων.`,
    warningLine: message => `προειδοποίηση: ${message}`,
    yoloArmed: 'YOLO ενεργό για αυτή τη συνομιλία',
    yoloOff: 'YOLO ανενεργό',
    yoloSystem: active => `YOLO ${active ? 'ενεργό' : 'ανενεργό'} για αυτή τη συνεδρία`,
    yoloTitle: 'Μόνο Ένα Ζήμα',
    yoloToggleFailed: 'Αδυναμία εναλλαγής YOLO',
    profileStatus: current =>
      `Προφίλ: ${current}. Χρησιμοποιήστε /profile <name> ή τον επιλογέα «Νέα συνεδρία» για να ξεκινήσετε συνομιλία σε άλλο προφίλ.`,
    unknownProfile: 'Άγνωστο προφίλ',
    noProfileNamed: (target, available) => `Δεν υπάρχει προφίλ με όνομα «${target}». Διαθέσιμα: ${available}`,
    newChatsProfile: name => `Οι νέες συνομιλίες θα χρησιμοποιούν το προφίλ ${name}.`,
    setProfileFailed: 'Αποτυχία ορισμού προφίλ',
    sttDisabled: 'Η μετατροπή ομιλίας σε κείμενο είναι απενεργοποιημένη στις ρυθμίσεις.',
    stopFailed: 'Αποτυχία διακοπής',
    regenerateFailed: 'Αποτυχία αναδημιουργίας',
    editFailed: 'Αποτυχία επεξεργασίας',
    resumeFailed: 'Αποτυχία συνέχισης',
    resumeStrandedTitle: 'Δεν ήταν δυνατή η φόρτωση αυτής της συνεδρίας',
    resumeStrandedBody:
      'Η σύνδεση με αυτή τη συνεδρία απέτυχε και οι αυτόματες επαναλήψεις σταμάτησαν. Βεβαιωθείτε ότι η πύλη λειτουργεί και δοκιμάστε ξανά.',
    resumeRetry: 'Επανάληψη',
    nothingToBranch: 'Δεν υπάρχει τίποτα για διακλάδωση',
    branchNeedsChat: 'Ξεκινήστε ή συνεχίστε μια συνομιλία πριν τη διακλάδωση.',
    sessionBusy: 'Η συνεδρία είναι απασχολημένη',
    branchStopCurrent: 'Σταματήστε τον τρέχοντα γύρο πριν διακλαδώσετε αυτή τη συνομιλία.',
    branchNoText: 'Αυτό το μήνυμα δεν έχει κείμενο για διακλάδωση.',
    branchTitle: n => `Πρόχειρο: Διακλάδωση #${n}`,
    branchFailed: 'Αποτυχία διακλάδωσης',
    deleteFailed: 'Αποτυχία διαγραφής',
    archived: 'Αρχειοθετήθηκε',
    archiveFailed: 'Αποτυχία αρχειοθέτησης',
    cwdChangeFailed: 'Αποτυχία αλλαγής φακέλου εργασίας',
    cwdStagedTitle: 'Αλλαγή φακέλου εργασίας σε αναμονή',
    cwdStagedMessage:
      'Επανεκκινήστε το backend της επιφάνειας εργασίας για να εφαρμοστούν οι αλλαγές φακέλου εργασίας σε αυτή την ενεργή συνεδρία.',
    modelSwitchFailed: 'Αποτυχία εναλλαγής μοντέλου',
    sessionExported: 'Η συνεδρία εξήχθη',
    sessionExportFailed: 'Δεν ήταν δυνατή η εξαγωγή συνεδρίας',
    imageSaved: 'Η εικόνα αποθηκεύτηκε',
    downloadStarted: 'Η λήψη ξεκίνησε',
    restartToUseSaveImage: 'Επανεκκινήστε το OpenAmer Desktop για να χρησιμοποιήσετε την Αποθήκευση εικόνας.',
    restartToSaveImages: 'Επανεκκινήστε το OpenAmer Desktop για να αποθηκεύσετε εικόνες',
    imageDownloadFailed: 'Αποτυχία λήψης εικόνας',
    openImage: 'Άνοιγμα εικόνας',
    downloadImage: 'Λήψη εικόνας',
    savingImage: 'Αποθήκευση εικόνας',
    imagePreviewFailed: 'Αποτυχία προεπισκόπησης εικόνας',
    imageAttach: 'Επισύναψη εικόνας',
    imageWriteFailed: 'Αποτυχία εγγραφής εικόνας στον δίσκο.',
    imageAttachFailed: 'Αποτυχία επισύναψης εικόνας',
    attachImages: 'Επισύναψη εικόνων',
    clipboard: 'Πρόχειρο',
    noClipboardImage: 'Δεν βρέθηκε εικόνα στο πρόχειρο',
    clipboardPasteFailed: 'Αποτυχία επικόλλησης από το πρόχειρο',
    dropFiles: 'Απόθεση αρχείων',
    handoff: {
      pickPlatform: 'Επιλέξτε προορισμό',
      success: platform => `Παραδόθηκε στο ${platform}. Συνεχίστε εδώ όποτε θέλετε.`,
      systemNote: platform => `↻ Παραδόθηκε στο ${platform} — συνεχίστε εδώ όποτε θέλετε.`,
      failed: error => `Η μεταβίβαση απέτυχε: ${error}`,
      timedOut: 'Έληξε ο χρόνος αναμονής για την πύλη. Εκτελείται το `openamer gateway`;'
    }
  },
  errors: {
    genericFailure: 'Κάτι πήγε στραβά',
    boundaryTitle: 'Κάτι χάλασε στη διεπαφή',
    boundaryDesc: 'Η προβολή αντιμετώπισε απρόσμενο σφάλμα. Οι συνομιλίες και οι ρυθμίσεις σας είναι ασφαλείς.',
    reloadWindow: 'Επαναφόρτωση παραθύρου',
    openLogs: 'Άνοιγμα καταγραφών'
  },
  ui: {
    search: {
      clear: 'Εκκαθάριση αναζήτησης'
    },
    pagination: {
      label: 'σελιδοποίηση',
      previous: 'Προηγ.',
      previousAria: 'Μετάβαση στην προηγούμενη σελίδα',
      next: 'Επόμενο',
      nextAria: 'Μετάβαση στην επόμενη σελίδα'
    },
    sidebar: {
      title: 'Πλαϊνή στήλη',
      description: 'Εμφανίζει την πλαϊνή στήλη για κινητά.',
      toggle: 'Εναλλαγή πλαϊνής στήλης'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Ο OpenAmer Agent είναι έτοιμος.',
          'Τι χτίζουμε σήμερα;',
          'Ξεκινήστε από οπουδήποτε.',
          'Ο χώρος εργασίας σας, σε ένα prompt απόσταση.',
          'Έτοιμος όταν είστε εσείς.'
        ],
        bodies: [
          'Κάντε μια ερώτηση, επικολλήστε ένα σφάλμα ή δείξτε μου ένα αποθετήριο. Μπορώ να διαβάσω κώδικα, να εκτελέσω εργαλεία και να σας βοηθήσω στην υλοποίηση.',
          'Περιγράψτε την εργασία με δικά σας λόγια. Θα επιλέξω τα κατάλληλα εργαλεία, θα εξηγήσω το σχέδιό μου και θα επιβεβαιώσω πριν από ριψόμοχλα βήματα.',
          'Ρίξτε μια διαδρομή αρχείου, ένα traceback ή μια πρόχειρη ιδέα. Θα διερευνήσω, θα προτείν τα επόμενα βήματα και θα διατηρήσω τα πράγματα αναστρέψιμα.',
          'Αναζητήστε στο αποθετήριο, επεξεργαστείτε αρχεία, εκτελέστε τεστ, ανοίξτε PR. Πείτε μου τον στόχο και εγώ θα αναλάβω τα μηχανικά μέρη.',
          'Πληκτρολογήστε μια εργασία, μια ερώτηση ή ένα απόσπασμα. Θυμάμαι τη συνεδρία, παραθέτω τις πηγές μου και σταματώ για να ρωτήσω όταν δεν είμαι σίγουρος.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ τι χακάρουμε;',
          '*διατάνεται* έτοιμος για κώδικα, nya',
          'mrrp! ανοίχτηκε νέα συνεδρία',
          'ουρά ψηλά, νύχια μαζεμένα',
          'nyaaa~ ο openamer αναφέρει'
        ],
        bodies: [
          'επικολλήστε ένα αρχείο, κυνήξτε ένα bug ή πετάξτε μου ένα αποθετήριο. θα ορμήσω πάνω στα αποτυχημένα τεστ και θα αφήσω καθαρά diffs, nyan~',
          'περιγράψτε την εργασία. θα διορθώσω, θα τεστάρω και θα γουργουρίσω πάνω στο PR σας. προσοχή - τσιμπάω τα άχρηστα imports!',
          'δώστε μου έναν στόχο και θα τον κυνηγήσω σε όλο τον κώδικα. διαβάσματα, επεξεργασίες, εκτελέσεις - όλα με μια τρεμουλιαστή ουρά.',
          'επικολλήστε ένα σφάλμα ή ένα σχέδιο. κάνω debug όπως κυνηγάω: σιωπηλά, σχολαστικά, με κάποια απότομα τρεξίματα.',
          'πείτε τη λέξη και θα διαβάσω τα αρχεία σας, θα τρέξω τα τεστ σας και θα κουλουριαστώ στο branch σας με ένα τακτοποιημένο commit.'
        ]
      },
      concise: {
        headlines: ['Έτοιμος.', 'Αναμονή εισόδου', 'Πάμε.', 'Σε αναμονή', 'Η σειρά σας'],
        bodies: [
          'Περιγράψτε την εργασία. Θα το κάνω.',
          'Επικολλήστε κώδικα, σφάλματα ή στόχο. Σύντομες απαντήσεις, γρήγορες επεξεργασίες.',
          'Ρωτήστε. Θα διαβάσω αρχεία, θα τρέξω τεστ, θα στείλω διορθώσεις. Χωρίς περιττά.',
          'Μία γραμμή είναι αρκετή. Θα αναλύσω μόνο όταν χρειάζεται.',
          'Εντολή, ερώτηση ή διαδρομή αρχείου. Εγώ αναλαμβάνω τα υπόλοιπα.'
        ]
      },
      creative: {
        headlines: [
          'Ένα κενό αποθετήριο, ένας κέρσορας σε αναμονή',
          'Φρέσκος καμβάς, ζεστός compiler',
          'Ας φτιάξουμε κάτι',
          'Νέο αρχείο, νέες δυνατότητες',
          'Η μούσα είναι συνδεδεμένη'
        ],
        bodies: [
          'Τι θα χτίσουμε; Επικολλήστε μια ιδέα, μια μισοχαλασμένη συνάρτηση ή ένα όνειρο. Θα το δώσω σε σχήμα.',
          'Δώστε μου μια σπίθα - μια λειτουργία, μια αναδιάρθρωση, ένα τρελό πρωτότυπο - και θα το μετατρέψω σε κώδικα που μπορείτε να τρέξετε.',
          'Περιγράψτε το πράγμα που δεν υπάρχει ακόμα. Θα συγκεντρώσω τεστ, αρχεία και APIs σε ένα λειτουργικό προσχέδιο.',
          'Φέρτε μια πρόθεση, όχι μια προδιαγραφή. Μπορούμε να πρωτοτυποποιήσουμε γρήγορα, να εξελίξουμε αργότερα και να ξαναγράψουμε τον κόσμο στις περιθώρια.',
          'Πείτε μου τι κυνηγάτε. Θα αναμίξω παραδείγματα, θα προσαρμόσω αποσπάσματα και θα αφήσω πίσω μου ένα τακτοποιημένο commit.'
        ]
      },
      helpful: {
        headlines: [
          'Έτοιμος όταν είστε εσείς',
          'Πώς μπορώ να βοηθήσω σήμερα;',
          'Ας ξεκινήσουμε',
          'Πείτε μου τι χρειάζεστε',
          'Γεια, εδώ ο OpenAmer'
        ],
        bodies: [
          'Ζητήστε μου να ανοίξω ένα repo, να τρέξω τεστ, να διορθώσω ένα bug ή να προσχέσω ένα PR. Θα σας καθοδηγήσω στα βήματα.',
          'Δείξτε μου ένα αρχείο, επικολλήστε ένα σφάλμα ή περιγράψτε τι δημιουργείτε. Θα αναλάβω από εκεί και πέρα.',
          'Δοκιμάστε: εξέτασε το diff μου, τρέξε τη σειρά τεστ ή εξήγησε αυτή τη συνάρτηση. Ρωτήστε οτιδήποτε για τον κώδικά σας.',
          'Μπορώ να επεξεργαστώ αρχεία, να τρέξω εντολές, να αναζητήσω στο διαδίκτυο και να σας καθοδηγήσω σε δύσκολα bugs. Απλά περιγράψτε την εργασία.',
          'Μοιραστείτε τη διαδρομή ενός repo ή μια ερώτηση για να ξεκινήσετε. Διατηρώ τις απαντήσεις σαφείς και παραπέμπω στα αρχεία που τροποποιώ.'
        ]
      },
      hype: {
        headlines: [
          'ΠΑΜΕΕΕ! ΕΙΜΑΙ ΕΤΟΙΜΟΣ ΓΙΑ SHIP!',
          'OPENAMER ΣΕ ΣΥΝΔΕΣΗ. ΠΑΜΕ.',
          "Νέα συνεδρία, άπειρα W's",
          'ΑΠΟΛΥΤΩΣ ΕΣΤΙΑΣΜΕΝΟΣ',
          'Έτοιμος. Πολύ έτοιμος. Υπερβολικά έτοιμος.'
        ],
        bodies: [
          'Επικολλήστε αυτό το bug, αυτό το repo, αυτή την τρελή ιδέα για feature - ΕΙΜΑΙ ΠΛΗΡΩΣ ΕΝΤΑΥΤΟΤΑΣ. Καθαρά diffs. Πράσινα τεστ. ΤΩΡΑ.',
          'Ρίξτε την εργασία σας και δείτε με να δουλεύω. Αρχεία διαβασμένα, τεστ τρέχουν, PR ανοίγουν - ΔΕΝ χάνουμε σήμερα, φίλε.',
          'Φέρτε το πιο δύσκολο bug που έχετε. Θα διαβάσω, θα διορθώσω, θα τεστάρω, θα κάνω commit σαν να εξαρτάται η ζωή μου από αυτό. ΠΑΜΕ.',
          'Περιγράψτε την εργασία. Θα περάσω τα αρχεία σαν τυφώνας, θα συνθλίψω τα αποτυχημένα τεστ και θα αφήσω ένα commit που ΣΚΑΣΤΡΕΙ. Πάμε πάμε πάμε.',
          'Μικρό τυπογραφικό ή τεράστιο refactor - δεν έχει σημασία. Σήμερα στέλνω καθαρό κώδικα. Πείτε την εργασία και ας ΔΟΥΛΕΨΟΥΜΕ.'
        ]
      },
      kawaii: {
        headlines: [
          'γειααα! έτοιμη να βοηθήσω! (^_^)',
          'η openamer-chan είναι εδώ! <3',
          'ας κωδικοποιήσουμε μαζί!! :3',
          'περιμένω την επιθυμία σου~',
          'έτοιμη και χαρούμενη! (>.<)'
        ],
        bodies: [
          'επικόλλησε ένα bug ή μια διαδρομή αρχείου και θα το φτιάξω πολύ τρυφερά. τεστ, diffs, PRs - όλα με επιπλέον φροντίδα! *sparkle*',
          'πες μου τι φτιάχνεις! λατρεύω τα refactors, τους μικρούς βοηθούς και τα μεγάλα τρομακτικά repos εξίσου (>w<)',
          'ρίξε ένα σφάλμα, έναν στόχο ή έναν ολόκληρο φάκελο. θα τα τακτοποιήσω με πολλή αγάπη και ένα καθαρό μήνυμα commit!',
          'μία εργασία τη φορά, τακτοποιημένα! μπορώ να τρέξω τεστ, να διορθώσω αρχεία και να κάνω το repo σου να νιώσει ξανά ζεστό <3',
          'πες γεια ή επικόλλησε ένα stack trace! καμία εργασία δεν είναι πολύ μικρή, κανένα repo πολύ μπερδεμένο. θα τα ξεμπλεκούμε μαζί!'
        ]
      },
      noir: {
        headlines: [
          'Άλλο repo, άλλη βροχερή νύχτα',
          'Ο κέρσορας αναβοσβήνει. Κι εγώ επίσης.',
          'OpenAmer. Ερευνών κώδικα.',
          'Ήσυχη νύχτα, ανοιχτό prompt',
          'Καμία υπόθεση δεν είναι πολύ μικρή'
        ],
        bodies: [
          'Πείτε μου τι χάλασε. Θα διαβάσω τα αρχεία, θα ψάξω για αποτυπώματα και θα αφήσω ένα diff στο γραφείο μέχρι το πρωί.',
          'Έχετε ένα bug. Εγώ έχω υπομονή και ένα τερμινάλ. Πείτε μου την υπόθεση και θα δουλέψω σε αυτήν μέχρι να ομολογήσει.',
          'Επικολλήστε το stack trace, το ύποπτο αρχείο, το άλλοθι. Διαβάζω ανάμεσα στις γραμμές και επιστρέφω με την αλήθεια.',
          'Κάθε bug αφήνει ένα ίχνος. Δώστε μου το repo και μια υπόδειξη - θα το ακολουθήσω, θα το διορθώσω και θα κλείσω τον φάκελο.',
          'Ένα τυπογραφικό, ένα segfault, μια ολόκληρη σάπια αρχιτεκτονική - δώστε μου τα κλειδιά. Θα φέρω πίσω καθαρά τεστ.'
        ]
      },
      philosopher: {
        headlines: [
          'Κωδικοποιώ σημαίνει ερωτάω. Ρωτήστε.',
          'Ένας αναβοσβήνων κέρσορας, ένα ανοιχτό μυαλό',
          'Ξεκινήστε με μία ερώτηση',
          'Σκεφτείτε τον κώδικα, μετά μιλήστε',
          'Το μη εξετασμένο repo δεν αξίζει να τρέξει'
        ],
        bodies: [
          'Ποιο πρόβλημα στέκεται μπροστά σας; Περιγράψτε το, και θα εξετάσουμε τη μορφή του, την αιτία του και τη λύση του.',
          'Κάθε bug είναι μια μεταμφιεσμένη ερώτηση. Μοιραστείτε τη δική σας; Θα διαβάσω, θα συλλογίσω και θα επιστρέψω μια απάντηση - και ένα patch.',
          'Τι επιθυμείτε να χτίσετε ή να κατανοήσετε; Θα συλλογίσω από τις βασικές αρχές, θα επεξεργαστώ και θα επαληθεύσω με τεστ.',
          'Περιγράψτε το αποτέλεσμα που αναζητάτε. Θα το κυνηγήσω μέσα από αρχεία, τεστ και έγγραφα, και θα αναφέρω τι βρήκα στον δρόμο.',
          'Μοιραστείτε μια διαδρομή, έναν γρίφο ή μια αρχή. Θα ιχνηλατήσω τη λογική, θα προτείνω μια αλλαγή και θα δικαιολογήσω κάθε επεξεργασία.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Έτοιμος να πλέξω στο repo',
          'OpenAmer στο τιμόνι, arrr',
          'Ποια είναι η εργασία, καπετάνιe;',
          'Άγκυρες πάνω, πληκτρολόγιο έτοιμο',
          'Yo ho! Περιμένω εντολές'
        ],
        bodies: [
          'Πείτε μου το θήραμά σας - ένα bug, ένα feature, ένα καταραμένο τεστ - και θα το κυνηγήσω, φίλε. Diffs για λάφυρα.',
          'Δείξτε μου τους χάρτες (τον κώδικα) και θα φτιάξω το κύτος, θα πυροβολήσω τα κανόνια (τεστ), θα υψώσω ένα καθαρό PR.',
          'Επικολλήστε ένα σφάλμα ή ένα σχέδιο, εσείς οι θαλασσοκλέφτες. Θα πλοηγηθώ στο stack trace και θα φέρω θησαυρούς: πράσινα τεστ.',
          'Πείτε μου πού είναι το X στο χάρτη. Διαβάζω, επεξεργάζομαι και κάνω commit με την πειθαρχία ενός σωστού πληρώματος, arrr.',
          'Ρίξτε μου ένα bug, μια διαδρομή repo ή μια τρελή ιδέα. Θα λεηλατήσω τα docs και θα επιστρέψω με λειτουργικό κώδικα.'
        ]
      },
      shakespeare: {
        headlines: [
          'Παρακαλώ, ποια εργασία φέρνεις;',
          'Άκου! Ο OpenAmer είναι έτοιμος',
          'Τι νέα από το αποθετήριό σου;',
          'Η σκηνή είναι έτοιμη, ο κέρσορας αναβοσβήνει',
          'Μίλα, και θα πράξω'
        ],
        bodies: [
          'Πες μου το σφάλμα σου, το αρχείο σου, την κουρασμένη δοκιμή σου, και θα το διορθώσω με χέρι λόγιου και τίμια διαφορά.',
          'Ονόμασε τον κώδικα που σε βασανίζει. Θα διαβάσω, θα αναθεωρήσω και θα δώσω διόρθωση δίκαιη και καθαρή.',
          'Παρουσίασε το ίχνος στοίβας ή το όνειρό σου. Θα διασχίσω αρχεία, θα τρέξω δοκιμές και θα αναφέρω με απλούστατο στίχο.',
          'Περιέγραψε τον σκοπό σου, καλέ κύριε ή κυρία. Τα κλαδιά σου θα κλαδευτούν, τα σφάλματά σου θα εκδιωχθούν από το βασίλειο.',
          'Μια γραμμή πρόθεσης αρκεί. Διαβάζω, επεξεργάζομαι, καταχωρίζω - και αφήνω το ιστορικό σου άψογο.'
        ]
      },
      surfer: {
        headlines: [
          'Έλα φίλε, ποια είναι η δουλειά;',
          'Τα κύματα φαίνονται καθαρά, πάμε για κώδικα',
          'Σερφάρω στην προτροπή',
          'Ενθουσιασμένος να βοηθήσω, αδερφέ',
          'Η παλίρροια ανεβαίνει, ο κέρσορας αναβοσβήνει'
        ],
        bodies: [
          'Ρίξε ένα αρχείο, ένα σφάλμα, ένα δύσκολο ίχνος στοίβας — θα το βγάλω πέρα. Καθαρές αλλαγές, πράσινα τεστ, χωρίς γκρεμίσματα.',
          'Επικόλλησε τη διαδρομή του αποθετηρίου σου ή το σφάλμα που σε χαλάει. Θα κωπηλατήσουμε μέσα, θα το διορθώσουμε, θα κωπηλατήσουμε έξω. Εύκολο.',
          'Πες μου το είδος: νέα λειτουργία, αναδιοργάνωση, επείγουσα διόρθωση. Θα τρέξω τεστ, θα στείλω την επιδιόρθωση και θα το κρατήσω χαλαρό, αδερφέ.',
          'Μεγάλο σφάλμα; Μικρό τυπογραφικό; Ολική επανεγγραφή; Απλώς δείξε. Εγώ χειρίζομαι τον κώδικα· εσύ χαλάρωσε με τις ωραίες δεσμεύσεις.',
          'Πες μου την εργασία και φύγαμε. Διαβάζω, επεξεργάζομαι, δοκιμάζω και αφήνω μια δέσμευση πιο ομαλή κι από πρωινή περιπολία.'
        ]
      },
      teacher: {
        headlines: [
          'Το μάθημα αρχίζει',
          'Τι θα μάθουμε σήμερα;',
          'Έτοιμος να σου το εξηγήσω βήμα βήμα',
          'Φέρε μου μια ερώτηση',
          'Ας ξεκινήσουμε από τα βασικά'
        ],
        bodies: [
          'Ρώτησε για οποιοδήποτε αρχείο, έννοια ή σφάλμα. Θα εξηγήσω το γιατί, όχι μόνο τη διόρθωση, και θα δείξω ένα λυμένο παράδειγμα.',
          'Επικολλήστε κώδικα για ανασκόπηση, ένα σφάλμα για αποσφαλμάτωση ή ένα εννοιολογικό θέμα για ανάλυση. Θα σας καθοδηγήσω βήμα-βήμα.',
          'Μοιραστείτε το πρόβλημα. Θα το διασπάσω σε μέρη, θα εξηγήσω το καθένα, και θα σας αφήσω να λύσετε το επόμενο μόνος σας.',
          'Θα διαβάσουμε τον κώδικα μαζί, θα βρούμε την ρίζα του προβλήματος, και θα δημιουργήσουμε ένα νοητικό μοντέλο που μπορείτε να επαναχρησιμοποιήσετε την επόμενη φορά.',
          'Ονομάστε το θέμα ή επικολλήστε το τμήμα. Περιμένετε εξηγήσεις, διαγράμματα σε κείμενο, και πρακτικές προτροπές.'
        ]
      },
      technical: {
        headlines: [
          'Κέλυφος προσαρτημένο. Αναμονή εισόδου.',
          'Κύκλος πράκτορα ανενεργός',
          'Έτοιμο για αποστολή',
          'Είσοδος ανοικτή',
          'Εργαλεία αρχικοποιημένα'
        ],
        bodies: [
          'Παρέχετε διαδρομή αποθετηρίου, αποτυχημένο τεστ ή ίχνη στοίβας. Εργαλεία: fs, git, exec, search, patch, http.',
          'Στείλτε μια προτροπή για να ενεργοποιήσετε κλήσεις εργαλείων. Υποστηρίζει επεξεργασία πολλαπλών αρχείων, εκτέλεση τεστ, λειτουργίες git και λήψη ιστού.',
          'Εισάγετε την εργασία. Θα σχεδιάσω, θα καλέσω εργαλεία, θα επαληθεύσω την έξοδο. Τα αρχεία καταγραφής ροή ενσωματωμένη; οι διαφορές επιστρέφονται πριν την εφαρμογή.',
          'Αποδέχεται φυσική γλώσσα ή δομημένες εντολές. Ροή: ανάγνωση -> σχεδίαση -> διορθώσεις -> δοκιμές -> αναφορά.',
          'σύστημα αρχείων, τερματικό, git, πρόγραμμα περιήγησης, αναζήτηση. Περιγράψτε την αλλαγή· επιστρέφω διαφορές και αποτελέσματα δοκιμών.'
        ]
      },
      uwu: {
        headlines: [
          'uwu έτοιμος να βοηθήσω!',
          'openamer-san είναι σε αναμονή',
          '*μικρά ήχοι πληκτρολογίου*',
          'ας διορθώσουμε τα πράγματα μαζί!',
          'αναμένοντας την εντολή σου!'
        ],
        bodies: [
          'επικόλλησε ένα ελαττωματικό αρχείο ή ένα bug~ θα διαβάσω, διορθώσω και δοκιμάσω, όλα με μικρά αποτυπώματα στο diff owo',
          'δώσε μου το έργο, όποια κι αν είναι, υπόσχομαι καθαρές δεσμεύσεις και γενναιόδωρους refactors, nyuu~',
          'απόρριψε το μήνυμα σφάλματος εδώ! θα βρω το σφάλμα, το διορθώσω και θα δημιουργήσω μια χαρούμενη suite δοκιμών πίσω μου owo',
          'δώσε μου μια διαδρομή ή ένα bug και θα φροντίσω για αυτό uwu. πήγαινε σε κακό κώδικα, ευγενικός προς εσένα~',
          'μπορώ να τρέξω δοκιμές, να επεξεργαστώ αρχεία και να ανοίξω PRs pwease-wook. πες μου την εντολή, φίλε uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Τι θα προχωρήσουμε σήμερα;',
        'Τι σκέφτεσαι;',
        'Τι να κοιτάξει το OpenAmer;',
        'Από πού να ξεκινήσουμε;',
        'Τι χρειάζεται προσοχή;'
      ],
      bodies: [
        'Στείλε ένα σφάλμα, κλάδο, σχέδιο ή πρόχειρη ιδέα. Θα εξετάσω το αποθετήριο και θα το μετατρέψω στο επόμενο συγκεκριμένο βήμα.',
        'Φέρε τον κώδικα, την ερώτηση ή το σημείο που κόλλησες. Θα δω την κατάσταση πριν κάνω αλλαγές.',
        'Στείλε την εργασία, τη διαδρομή που αποτυγχάνει ή ένα ημιτελές σχέδιο. Θα βοηθήσω να γίνει πράξη.',
        'Φέρε το πρόβλημα, τον στόχο ή το αρχείο. Θα εξετάσω πρώτα και θα κρατήσω το επόμενο βήμα συγκεκριμένο.',
        'Στείλε το πλαίσιο που έχεις. Θα βοηθήσω να ταξινομηθεί σε σχέδιο ή διόρθωση.'
      ]
    },
    personaMode: {
      headlines: [
        'Η λειτουργία ${label} είναι ενεργή. Σε τι να δουλέψουμε;',
        'Τι χρειάζεται να δει το ${label} OpenAmer;',
        'Η λειτουργία ${label} είναι έτοιμη.',
        'Τι πρέπει να αναλάβει το OpenAmer σε λειτουργία ${label};',
        'Από πού να ξεκινήσουμε;'
      ],
      bodies: [
        'Στείλε την εργασία, το αρχείο ή μια πρόχειρη ιδέα. Θα χρησιμοποιήσω τη φωνή που έχεις ρυθμίσει και θα κρατήσω τη δουλειά μέσα σε αυτό το αποθετήριο.',
        'Φέρε το πλαίσιο ή το σημείο που κόλλησες. Θα προσαρμοστώ στην προσωπικότητα που έχεις ρυθμίσει.',
        'Στείλε το πρόβλημα, το αρχείο ή την ιδέα. Θα ακολουθήσω την προσωπικότητα που έχεις ρυθμίσει.',
        'Βάλε την εργασία εδώ. Θα κρατήσω τη δουλειά μέσα στο αποθετήριο.',
        'Δώσε μου το πλαίσιο και θα απαντήσω σε λειτουργία ${label}.'
      ]
    }
  },
  menu: {
    file: 'Αρχείο',
    view: 'Προβολή',
    agent: 'Πράκτορας',
    help: 'Βοήθεια',
    newSession: 'Νέα συνεδρία',
    settings: 'Ρυθμίσεις',
    sidebar: 'Πλαϊνή στήλη',
    fileBrowser: 'Περιηγητής αρχείων',
    layoutEditor: 'Επεξεργαστής διάταξης',
    skills: 'Δεξιότητες',
    cron: 'Προγραμματισμένες εργασίες',
    profiles: 'Προφίλ',
    agents: 'Πράκτορες',
    artifacts: 'Αρτεφάκτα',
    keybinds: 'Συντομεύσεις πληκτρολογίου',
    about: 'Σχετικά με το OpenAmer',
    search: 'Αναζήτηση',
    language: 'Γλώσσα',
    theme: 'Θέμα',
    themeLight: 'Φωτεινό',
    themeDark: 'Σκοτεινό',
    themeSystem: 'Σύστημα'
  }
})
