import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ms — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ms = defineLocale({
  keybinds: {
    actions: {
      'composer.help': 'Bantuan cepat',
      'composer.history': 'Putar popover / sejarah',
      'composer.cancel': 'Tutup popover · batal jalankan',
      'keybinds.openPanel': 'Buka pintasan papan kekunci',
      'nav.commandPalette': 'Buka palet arahan',
      'nav.commandCenter': 'Buka pusat arahan',
      'nav.settings': 'Buka tetapan',
      'nav.profiles': 'Buka profil',
      'nav.skills': 'Buka kemahiran',
      'nav.messaging': 'Buka pemesejan',
      'nav.artifacts': 'Buka artifak',
      'nav.cron': 'Buka tugas berjadual',
      'nav.agents': 'Buka agen',
      'session.new': 'Sesi baharu',
      'session.newTab': 'Tab sesi baharu',
      'session.newWindow': 'Tetingkap baharu',
      'session.next': 'Sesi seterusnya',
      'session.prev': 'Sesi sebelumnya',
      'session.slot.1': 'Tukar ke sesi terkini 1',
      'session.slot.2': 'Tukar ke sesi terkini 2',
      'session.slot.3': 'Tukar ke sesi terkini 3',
      'session.slot.4': 'Tukar ke sesi terkini 4',
      'session.slot.5': 'Tukar ke sesi terkini 5',
      'session.slot.6': 'Tukar ke sesi terkini 6',
      'session.slot.7': 'Tukar ke sesi terkini 7',
      'session.slot.8': 'Tukar ke sesi terkini 8',
      'session.slot.9': 'Tukar ke sesi terkini 9',
      'session.focusSearch': 'Cari sesi',
      'session.togglePin': 'Pin / nyahpin sesi semasa',
      'workspace.newWorktree': 'Pokok kerja baharu',
      'composer.focus': 'Fokus penggubah',
      'composer.modelPicker': 'Buka pemilih model',
      'composer.voice': 'Mula / henti perbualan suara',
      'view.toggleSidebar': 'Togol bar sisi sesi',
      'view.toggleRightSidebar': 'Togol pelayar fail',
      'view.toggleReview': 'Togol panel semakan',
      'view.showFiles': 'Tunjukkan pelayar fail',
      'view.showTerminal': 'Togol terminal',
      'view.newTerminal': 'Terminal baharu',
      'view.nextTerminal': 'Terminal seterusnya',
      'view.prevTerminal': 'Terminal sebelumnya',
      'view.closeTerminal': 'Tutup terminal',
      'view.terminalSelection': 'Hantar pilihan terminal ke penggubah',
      'view.closeTab': 'Tutup tab',
      'view.reopenTab': 'Buka semula tab yang ditutup',
      'view.flipPanes': 'Tukar sisi bar sisi',
      'appearance.toggleMode': 'Togol cerah / gelap',
      'profile.default': 'Tukar ke profil lalai',
      'profile.switch.1': 'Tukar ke profil 1',
      'profile.switch.2': 'Tukar ke profil 2',
      'profile.switch.3': 'Tukar ke profil 3',
      'profile.switch.4': 'Tukar ke profil 4',
      'profile.switch.5': 'Tukar ke profil 5',
      'profile.switch.6': 'Tukar ke profil 6',
      'profile.switch.7': 'Tukar ke profil 7',
      'profile.switch.8': 'Tukar ke profil 8',
      'profile.switch.9': 'Tukar ke profil 9',
      'profile.switch.10': 'Tukar ke profil 10',
      'profile.switch.11': 'Tukar ke profil 11',
      'profile.switch.12': 'Tukar ke profil 12',
      'profile.switch.13': 'Tukar ke profil 13',
      'profile.switch.14': 'Tukar ke profil 14',
      'profile.switch.15': 'Tukar ke profil 15',
      'profile.switch.16': 'Tukar ke profil 16',
      'profile.switch.17': 'Tukar ke profil 17',
      'profile.switch.18': 'Tukar ke profil 18',
      'profile.next': 'Profil seterusnya',
      'profile.prev': 'Profil sebelumnya',
      'profile.toggleAll': 'Togol paparan semua profil',
      'profile.create': 'Cipta profil',
      'composer.send': 'Hantar mesej',
      'composer.newline': 'Sisip baris baharu',
      'composer.steer': 'Pandu giliran yang berjalan',
      'composer.queue': 'Bariskan mesej',
      'composer.sendQueued': 'Hantar giliran seterusnya dalam baris',
      'composer.mention': 'Rujuk fail, folder, URL',
      'composer.slash': 'Palet arahan slash'
    },
    title: 'Pintasan papan kekunci',
    subtitle: open => `Klik pintasan untuk mengikat semula · ${open} membuka semula panel ini.`,
    search: 'Cari pintasan…',
    rebind: 'Ikat semula',
    reset: 'Tetapkan semula ke lalai',
    resetAll: 'Tetapkan semula semua',
    pressKey: 'Tekan kekunci…',
    set: 'ditetapkan',
    conflictWith: label => `Juga terikat pada “${label}”`,
    categories: {
      composer: 'Penggubah',
      profiles: 'Profil',
      session: 'Sesi',
      navigation: 'Navigasi',
      view: 'Paparan'
    }
  },
  language: {
    label: 'Bahasa',
    description: 'Pilih bahasa untuk antaramuka desktop.',
    saving: 'Menyimpan bahasa…',
    saveError: 'Kemas kini bahasa gagal',
    switchTo: 'Tukar bahasa',
    searchPlaceholder: 'Cari bahasa…',
    noResults: 'Tiada bahasa dijumpai'
  },
  settings: {
    closeSettings: 'Tutup tetapan',
    exportConfig: 'Eksport konfigurasi',
    importConfig: 'Import konfigurasi',
    resetToDefaults: 'Set semula ke lalai',
    resetConfirm: 'Set semula semua tetapan ke lalai OpenAmer?',
    exportFailed: 'Eksport gagal',
    resetFailed: 'Set semula gagal',
    nav: {
      providers: 'Penyedia',
      providerAccounts: 'Akaun',
      providerApiKeys: 'Kunci API',
      providerCustomEndpoints: 'Endpoint tersuai',
      gateway: 'Gerbang',
      apiKeys: 'Alat & Kunci',
      keybinds: 'Pintasan papan kekunci',
      keysTools: 'Alat',
      keysSettings: 'Tetapan',
      archivedChats: 'Sembang diarkib',
      about: 'Perihal',
      billing: 'Penagihan',
      notifications: 'Notifikasi',
      plugins: 'Plugin',
      mcp: 'MCP',
      groups: {
        chat: 'Sembang & jawapan',
        connect: 'Akses & kunci',
        behavior: 'Tingkah laku',
        surface: 'Antara muka',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Paparan',
        language: 'Bahasa',
        pet: 'Pendamping',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model utama',
        fallback: 'Model sandaran',
        auxiliary: 'Model bantu',
        subagents: 'Subagen',
        moa: 'Campuran Ejen'
      }
    },
    plugins: {
      title: 'Plugin desktop',
      blurb:
        'Ekstensi UI dimuat ke aplikasi ini — terikat dalam build atau folder desktop-plugins (termasuk yang ditulis OpenAmer). Menonaktifkan memuat turun plugin secara langsung dan bertahan selepas restart.',
      openFolder: 'Buka folder plugin',
      rescan: 'Sken semula',
      reveal: 'Tunjukkan dalam pengurus fail',
      enable: 'Benarkan',
      disable: 'Nyahaktifkan',
      failed: 'gagal',
      count: n => `${n} dipasang`,
      empty: 'Tiada pemalam desktop dipasang lagi.',
      kinds: {
        bundled: 'terbina',
        disk: 'pada cakera',
        runtime: 'masa jalan'
      },
      manage: 'Urus plugin ejen'
    },
    toolsets: {
      noProviderOptions: 'Set alat ini tiada pilihan penyedia — benarkannya dan ia berfungsi dengan set semasa anda.',
      noProviders: 'Tiada penyedia tersedia untuk set alat ini sekarang.',
      ready: 'Sedia',
      needsSignIn: 'Perlu log masuk',
      needsSetup: 'Perlu tetapan',
      openamerIncluded: 'Termasuk dalam langganan OpenAmer — log masuk ke Portal OpenAmer untuk mengaktifkan.',
      openamerAuthNeededTitle: 'Log masuk ke Portal OpenAmer',
      openamerAuthSignIn: 'Log masuk',
      openamerAuthDoneTitle: 'Portal OpenAmer disambungkan',
      openamerAuthDoneMessage: 'Backend langganan anda kini aktif.',
      openamerAuthFailed: 'Log masuk ke Portal OpenAmer tidak selesai',
      noApiKeyRequired: 'Tiada kunci API diperlukan.',
      postSetupInstalledHint: 'Terpasang. Jalankan semula tetapan hanya jika ada masalah.',
      postSetupRun: 'Jalankan tetapan',
      postSetupRerun: 'Jalankan semula tetapan',
      postSetupInstalled: 'Terpasang',
      postSetupRunning: 'Memasang…',
      postSetupStarting: 'Mula…',
      postSetupCompleteTitle: 'Tetapan selesai',
      postSetupErrorTitle: 'Tetapan selesai dengan ralat',
      webCapabilityUnset: 'tidak ditetapkan',
      webUseForSearch: 'Gunakan untuk Carian',
      webUseForExtract: 'Gunakan untuk Pengekstrakan',
      webUsedForSearch: 'Backend Carian',
      webUsedForExtract: 'Backend Pengekstrakan',
      loadingModels: 'Memuatkan katalog model…',
      modelInUse: 'Dalam penggunaan',
      modelDefault: 'lalai',
      modelInactiveHint: 'Pilih backend ini dahulu untuk menukar modelnya.',
      modelSelectedTitle: 'Model dipilih',
      terminalBackend: {
        sectionTitle: 'Backend Pelaksanaan',
        loading: 'Menyemak backend pelaksanaan…',
        failedLoad: 'Tidak dapat memuatkan backend terminal',
        ready: 'Sedia',
        needsSetup: 'Perlu tetapan',
        unavailable: 'Tidak tersedia',
        inUse: 'Dalam penggunaan',
        selectedTitle: 'Backend dipilih',
        needsSetupHint: 'Anda boleh memilih backend ini sekarang — arahan akan gagal sehingga tetapan selesai.',
        selectedMessage: backend => `Arahan terminal kini berjalan melalui ${backend}. Terpakai pada sesi baharu.`,
        failedSelect: backend => `Gagal memilih ${backend}`
      },
      loadingConfig: 'Memuatkan konfigurasi',
      savedTitle: 'Kelayakan disimpan',
      savedMessage: key => `${key} dikemas kini.`,
      removedTitle: 'Kelayakan dibuang',
      removedMessage: key => `${key} dibuang.`,
      failedSave: key => `Gagal menyimpan ${key}`,
      failedRemove: key => `Gagal membuang ${key}`,
      failedReveal: key => `Gagal menunjukkan ${key}`,
      removeConfirm: key => `Buang ${key} dari .env?`,
      set: 'Tetapkan',
      notSet: 'Tidak ditetapkan',
      selectedTitle: 'Penyedia dipilih',
      selectedMessage: provider => `${provider} kini aktif.`,
      failedSelect: provider => `Gagal memilih ${provider}`,
      failedLoad: 'Konfigurasi alat gagal dimuatkan',
      openamerAuthNeededMessage: provider =>
        `${provider} disimpan tetapi tidak akan aktif sehingga anda daftar masuk ke OpenAmer Portal.`,
      postSetupHint: step =>
        `Bahagian belakang ini memerlukan pemasangan sekali (${step}). Berjalan pada mesin ini — mungkin mengambil beberapa minit.`,
      postSetupCompleteMessage: step => `${step} dipasang.`,
      postSetupErrorMessage: step => `Semak log ${step}.`,
      postSetupFailed: step => `Gagal menjalankan pemasangan ${step}`,
      webSearchActive: backend => `Carian: ${backend}`,
      webExtractActive: backend => `Ekstrak: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} kini mengendalikan ${capability} web.`,
      failedSelectCapability: provider => `Gagal menetapkan ${provider}`,
      modelSectionTitle: 'Model',
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} terpakai pada sesi baharu.`,
      failedSelectModel: model => `Gagal memilih ${model}`
    },
    notifications: {
      title: 'Pemberitahuan',
      intro:
        'Pemberitahuan desktop asli, berasingan daripada roti bakar dalam aplikasi. Ini setempat peranti — setiap komputer menyimpan tetapannya sendiri.',
      enableAll: 'Dayakan pemberitahuan',
      enableAllDesc: 'Suis induk. Matikan ini untuk menyenyapkan setiap pemberitahuan di bawah.',
      focusedHint: 'Isyarat penyempurnaan hanya berbunyi semasa OpenAmer berada di latar belakang.',
      kinds: {
        approval: {
          label: 'Kelulusan diperlukan',
          description: 'Satu arahan menunggu anda meluluskan atau menolaknya.'
        },
        input: {
          label: 'Input diperlukan',
          description: 'OpenAmer bertanya soalan atau memerlukan kata laluan atau rahsia.'
        },
        turnDone: {
          label: 'Jawapan sedia',
          description: 'Satu giliran selesai semasa OpenAmer berada di latar belakang.'
        },
        turnError: {
          label: 'Giliran gagal',
          description: 'Satu giliran berakhir dengan ralat.'
        },
        backgroundDone: {
          label: 'Tugas latar belakang selesai',
          description: 'Arahan terminal latar belakang telah selesai.'
        },
        credits: {
          label: 'Isyarat kredit',
          description: 'Akses kredit dijeda atau dipulihkan.'
        }
      },
      test: 'Hantar pemberitahuan ujian',
      testTitle: 'OpenAmer',
      testBody: 'Pemberitahuan berfungsi.',
      testSent: 'Ujian dihantar. Jika tiada apa muncul, semak kebenaran pemberitahuan OS anda dan Fokus/Jangan Ganggu.',
      testUnsupported: 'Sistem ini tidak menyokong pemberitahuan asli.',
      completionSoundTitle: 'Bunyi Penyempurnaan',
      completionSoundDesc: 'Dimainkan apabila giliran agen selesai. Pilih pratetap dan pratontonnya di sini.',
      completionSoundPreview: 'Pratonton'
    },
    sections: {
      model: 'Model',
      chat: 'Sembang',
      appearance: 'Penampilan',
      workspace: 'Ruang kerja',
      safety: 'Keselamatan',
      memory: 'Memori & Konteks',
      voice: 'Suara',
      advanced: 'Lanjutan'
    },
    searchPlaceholder: {
      about: 'Perihal OpenAmer Desktop',
      config: 'Cari tetapan...',
      gateway: 'Sambungan get laluan...',
      keys: 'Cari kunci API...',
      mcp: 'Cari pelayan MCP...',
      sessions: 'Cari sesi diarkibkan...'
    },
    modeOptions: {
      light: {
        label: 'Cerah',
        description: 'Permukaan desktop cerah'
      },
      dark: {
        label: 'Gelap',
        description: 'Ruang kerja kurang silau'
      },
      system: {
        label: 'Sistem',
        description: 'Ikut penampilan OS'
      }
    },
    appearance: {
      title: 'Penampilan',
      intro:
        'Ini keutamaan paparan desktop sahaja. Mod mengawal kecerahan; tema mengawal palet aksen dan gaya permukaan sembang.',
      colorMode: 'Mod Warna',
      colorModeDesc: 'Pilih mod tetap atau biarkan OpenAmer mengikut tetapan sistem anda.',
      toolViewTitle: 'Paparan Panggilan Alat',
      toolViewDesc: 'Product menyembunyikan muatan alat mentah; Technical menunjukkan input/output penuh.',
      uiScaleTitle: 'Skala UI',
      uiScaleDesc: (percent: number) =>
        `Menskalakan teks dan kawalan dalam seluruh aplikasi. Cmd/Ctrl dengan +, - dan 0 juga berfungsi. Semasa: ${percent}%.`,
      translucencyTitle: 'Ketelusan Tetingkap',
      translucencyDesc: 'Lihat desktop anda melalui seluruh tetingkap. macOS dan Windows sahaja.',
      backdropTitle: 'Latar Sembang',
      backdropDesc: 'Imej patung samar di belakang perbualan.',
      embedsTitle: 'Benaman Sebaris',
      embedsDesc:
        'Pratonton kaya dimuatkan dari tapak pihak ketiga (YouTube, X, …). Ask menunjukkan pemegang tempat sehingga anda membenarkan setiap satu; Always memuatkannya secara automatik; Off mengekalkan pautan biasa.',
      embedsAsk: 'Tanya',
      embedsAlways: 'Sentiasa',
      embedsOff: 'Mati',
      embedsReset: (count: number) => `Tetapkan semula ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'Produk',
      productDesc: 'Aktiviti alat mesra manusia dengan ringkasan padat.',
      technical: 'Teknikal',
      technicalDesc: 'Sertakan arg/kesudahan alat mentah dan butiran peringkat rendah.',
      themeTitle: 'Tema',
      themeDesc: 'Palet desktop sahaja. Mod yang dipilih digunakan di atasnya.',
      themeProfileNote: profile => `Disimpan untuk profil ${profile} — setiap profil menyimpan temanya sendiri.`,
      installTitle: 'Pasang dari VS Code',
      installDesc:
        'Tampal id sambungan Marketplace (cth. dracula-theme.theme-dracula) untuk menukar tema warnanya menjadi palet desktop.',
      installPlaceholder: 'penerbit.ekstensi',
      installButton: 'Pasang',
      installing: 'Memasang…',
      installError: 'Tidak dapat memasang tema itu.',
      installed: name => `Dipasang “${name}”.`,
      removeTheme: 'Buang tema',
      importedBadge: 'Diimport',
      pet: {
        title: 'Haiwan peliharaan',
        intro:
          'Ambil maskot petdex animasi yang terapung di atas aplikasi dan bertindak balas terhadap apa yang OpenAmer lakukan — berlari semasa alat dijalankan, meraikan kejayaan, merajuk pada ralat.',
        restartHint:
          'Haiwan peliharaan memerlukan mula semula pantas — aplikasi yang berjalan bermula sebelum ciri ini ditambah. Keluar dan buka semula OpenAmer, kemudian kembali ke sini.',
        on: 'Hidup',
        off: 'Mati',
        scaleTitle: 'Saiz',
        scaleDesc: 'Ubah saiz maskot terapung. Terpakai di mana-mana serta-merta.',
        roamTitle: 'Merayau',
        roamDesc: 'Biarkan haiwan peliharaan merayau tetingkap dengan sendirinya semasa melahu.',
        chooseTitle: 'Pilih haiwan peliharaan',
        chooseDesc: 'Memilih satu akan memasangnya (jika perlu) dan menjadikannya aktif.',
        searchPlaceholder: 'Cari haiwan peliharaan…',
        unreachable: 'Tidak dapat mencapai galeri petdex. Semak sambungan anda dan buka semula halaman ini.',
        noMatch: query => `Tiada haiwan peliharaan sepadan dengan "${query}".`,
        installedTag: 'dipasang',
        generatedTag: 'Dijana',
        countCapped: (cap, total) => `Menunjukkan ${cap} daripada ${total} — taip untuk mengecilkannya.`,
        count: n => `${n} haiwan peliharaan${n === 1 ? '' : 's'}.`,
        uninstall: name => `Nyahpasang ${name}`,
        delete: name => `Padam ${name}`,
        deleteTitle: name => `Padam ${name}?`,
        deleteBody: 'Ini memadam haiwan peliharaan secara kekal — ia tidak boleh dipasang semula.',
        deleteConfirm: 'Padam',
        rename: name => `Namakan semula ${name}`,
        renameTitle: 'Namakan semula haiwan peliharaan',
        renamePlaceholder: 'Namakan haiwan peliharaan anda',
        renameSave: 'Simpan',
        exportPet: name => `Eksport ${name}`,
        adoptFailed: slug => `Tidak dapat mengambil ${slug}`,
        uninstallFailed: slug => `Tidak dapat menyahpasang ${slug}`,
        renameFailed: slug => `Tidak dapat menamakan semula ${slug}`,
        exportFailed: slug => `Tidak dapat mengeksport ${slug}`,
        noneAvailable: 'Tiada haiwan peliharaan tersedia untuk dihidupkan sekarang.',
        turnOnFailed: 'Tidak dapat menghidupkan haiwan peliharaan.',
        turnOffFailed: 'Tidak dapat mematikan haiwan peliharaan.'
      },
      themeDescriptions: {
        cyberpunk: 'Hijau neon di atas hitam — terminal matriks',
        ember: 'Krimson hangat dan gangsa — nuansa tempaan',
        midnight: 'Biru-violet pekat dengan aksen sejuk',
        mono: 'Skala kelabu bersih — minimalis dan fokus',
        openamer: 'Neutral kaca dengan aksen biru OpenAmer',
        'openamer-2026': 'Kelabu neutral, tindakan hampir hitam, komposer pil — piawaian 2026',
        slate: 'Biru batu tulis sejuk — tema pembangun berfokus',
        'openamer-2027': 'Kanvas kertas berlapis, gelap obsidian, satu isyarat biru — piawaian 2027'
      },
      themeSearchPlaceholder: 'Cari tema anda atau VS Code Marketplace…',
      themeMarketplaceTag: 'Daripada VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'Desktop OpenAmer',
      version: value => `Versi ${value}`,
      versionUnavailable: 'Versi tidak tersedia',
      updates: 'Kemas kini',
      checkNow: 'Semak sekarang',
      checking: 'Menyemak…',
      seeWhatsNew: 'Lihat apa yang baharu',
      updateNow: 'Kemas kini sekarang',
      releaseNotes: 'Nota keluaran',
      onLatest: 'Anda menggunakan versi terkini.',
      installing: 'Satu kemas kini sedang dipasang.',
      cantUpdate: 'Binaan ini tidak boleh mengemas kini dirinya dari dalam aplikasi.',
      cantReach: 'Kami tidak dapat mencapai pelayan kemas kini.',
      tapCheck: 'Ketik "Semak sekarang" untuk mencari kemas kini.',
      updateReady: count => `Kemas kini baharu sedia (${count} change${count === 1 ? '' : 's'} disertakan).`,
      lastChecked: age => `Terakhir disemak ${age}`,
      justNowSuffix: ' · baru sahaja',
      automaticUpdates: 'Kemas kini automatik',
      automaticUpdatesDesc:
        'OpenAmer menyemak kemas kini secara automatik di latar belakang dan memberitahu anda apabila satu sedia.',
      branchCommit: (branch, commit) => `Cawangan ${branch} · Komit ${commit}`,
      never: 'tidak pernah',
      justNow: 'baru sahaja',
      minAgo: count => `${count} min lalu`,
      hoursAgo: count => `${count} jam lalu`,
      daysAgo: count => `${count} hari lalu`
    },
    config: {
      none: 'Tiada',
      noneParen: '(tiada)',
      builtinOnly: 'Terbina sahaja',
      notSet: 'Tidak ditetapkan',
      commaSeparated: 'nilai dipisahkan koma',
      loading: 'Memuatkan konfigurasi OpenAmer...',
      emptyTitle: 'Tiada apa untuk dikonfigurasikan',
      emptyDesc: 'Bahagian ini tiada tetapan boleh laras.',
      failedLoad: 'Tetapan gagal dimuatkan',
      autosaveFailed: 'Simpan automatik gagal',
      imported: 'Konfigurasi diimport',
      invalidJson: 'JSON konfigurasi tidak sah',
      keepAwakeTitle: 'Kekalkan komputer terjaga',
      keepAwakeDesc:
        'Hentikan mesin ini daripada tidur supaya jalankan panjang atau semalaman diteruskan. Paparan masih boleh malap.'
    },
    credentials: {
      pasteKey: 'Tampal kunci',
      pasteLabelKey: label => `Tampal kunci ${label}`,
      optional: 'Pilihan',
      enterValueFirst: 'Masukkan nilai dahulu.',
      couldNotSave: 'Tidak dapat menyimpan kelayakan.',
      remove: 'Buang',
      getKey: 'Dapatkan kunci',
      saving: 'Menyimpan'
    },
    envActions: {
      actionsFor: label => `Tindakan untuk ${label}`,
      credentialActions: 'Tindakan kelayakan',
      manageInKeys: 'Urus dalam Kunci API',
      docs: 'Dokumen',
      hideValue: 'Sembunyikan nilai',
      revealValue: 'Tunjukkan nilai',
      replace: 'Ganti',
      set: 'Tetapkan',
      clear: 'Kosongkan'
    },
    gateway: {
      loading: 'Memuatkan tetapan get laluan...',
      unavailableTitle: 'Tetapan get laluan tidak tersedia',
      unavailableDesc: 'Jambatan IPC desktop tidak mendedahkan tetapan get laluan.',
      title: 'Sambungan Get Laluan',
      envOverride: 'ganti env',
      intro:
        'OpenAmer Desktop memulakan get laluan setempatnya sendiri secara lalai. Gunakan get laluan jauh apabila anda mahu aplikasi ini mengawal bahagian belakang OpenAmer yang sudah berjalan pada mesin lain atau di belakang proksi dipercayai. Pilih profil di bawah untuk memberikannya hos jauh sendiri.',
      appliesTo: 'Terpakai kepada',
      allProfiles: 'Semua profil',
      defaultConnection: 'Sambungan lalai untuk setiap profil yang tiada ganti sendiri.',
      profileConnection: profile =>
        `Sambungan digunakan hanya apabila “${profile}” ialah profil aktif. Pilih Guna get laluan lalai untuk membuang gantinya.`,
      envOverrideTitle: 'Pemboleh ubah persekitaran mengawal sesi desktop ini.',
      envOverrideDesc:
        'Nyahset OPENAMER_DESKTOP_REMOTE_URL dan OPENAMER_DESKTOP_REMOTE_TOKEN untuk menggunakan tetapan tersimpan di bawah.',
      modeTitle: 'Mod sambungan',
      localTitle: 'Get laluan setempat',
      localDesc:
        'Mulakan bahagian belakang OpenAmer peribadi pada localhost. Ini ialah lalai dan berfungsi di luar talian.',
      inheritTitle: 'Guna get laluan lalai',
      inheritDesc: 'Buang ganti profil ini dan gunakan sambungan lalai.',
      remoteTitle: 'Get laluan jauh',
      remoteDesc: 'Sambungkan cangkerang desktop ini ke bahagian belakang OpenAmer jauh.',
      remoteAuthHint:
        'Get laluan dihoskan menggunakan OAuth atau nama pengguna dan kata laluan; yang dihos sendiri mungkin menggunakan token sesi.',
      cloudTitle: 'Awan OpenAmer',
      cloudDesc:
        'Daftar masuk sekali ke OpenAmer Cloud dan pilih daripada agen dalam akaun anda — tiada URL untuk ditampal.',
      cloudSignInTitle: 'Awan OpenAmer',
      cloudSignIn: 'Daftar masuk ke OpenAmer Cloud',
      cloudSignedIn: 'Telah daftar masuk ke OpenAmer Cloud',
      cloudNeedsSignIn: 'Daftar masuk ke OpenAmer Cloud untuk menemui agen dalam akaun anda.',
      cloudSignedInDesc: 'Anda telah daftar masuk. Pilih agen di bawah; sesi dimuat semula secara automatik.',
      cloudAgentsTitle: 'Agen anda',
      cloudOrgPickerTitle: 'Pilih organisasi',
      cloudOrgSelect: 'Pilih',
      cloudOrgChange: 'Tukar organisasi',
      cloudOrgRole: role => `Peranan: ${role}`,
      cloudLoadingAgents: 'Memuatkan agen anda…',
      cloudNoAgents: {
        before: 'Tiada agen ditemui dalam akaun ini. Cipta satu di ',
        linkText: 'portal OpenAmer',
        after: ', kemudian muat semula.'
      },
      cloudRefresh: 'Muat semula',
      cloudConnect: 'Sambung',
      cloudConnecting: 'Menyambung…',
      cloudDiscoverFailed: 'Tidak dapat memuatkan agen OpenAmer Cloud anda',
      cloudConnectFailed: 'Tidak dapat menyambung ke agen itu',
      cloudSignInFailed: 'Daftar masuk OpenAmer Cloud gagal',
      cloudSignedOutTitle: 'Daftar keluar dari OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesi OpenAmer Cloud dikosongkan.',
      cloudConnectedTitle: 'Bersambung',
      cloudConnectedPill: 'Bersambung',
      cloudConnectedTo: name => `Bersambung ke ${name}.`,
      cloudAgentProvisioning: 'Memperuntukkan…',
      cloudStatusLabel: status => `Status: ${status}`,
      remoteUrlTitle: 'URL Jauh',
      remoteUrlDesc: 'URL asas untuk bahagian belakang papan pemuka jauh. Awalan laluan disokong, contohnya /openamer.',
      probing: 'Menyemak cara get laluan ini mengesahkan…',
      probeError:
        'Belum dapat mencapai get laluan ini. Semak URL — kaedah pengesahan akan muncul apabila ia bertindak balas.',
      signedIn: 'Telah daftar masuk',
      signIn: 'Daftar masuk',
      signOut: 'Daftar keluar',
      signInWith: provider => `Daftar masuk dengan ${provider}`,
      authTitle: 'Pengesahan',
      authSignedInPassword:
        'Get laluan ini menggunakan nama pengguna dan kata laluan. Anda telah daftar masuk; sesi dimuat semula secara automatik.',
      authSignedInOauth:
        'Get laluan ini menggunakan OAuth. Anda telah daftar masuk; sesi dimuat semula secara automatik.',
      authNeedsPassword:
        'Get laluan ini menggunakan nama pengguna dan kata laluan. Daftar masuk untuk membenarkan aplikasi desktop ini.',
      authNeedsOauth: provider =>
        `Get laluan ini menggunakan OAuth. Daftar masuk dengan ${provider} untuk membenarkan aplikasi desktop ini.`,
      tokenTitle: 'Token sesi',
      tokenDesc:
        'Token sesi papan pemuka yang digunakan untuk akses REST dan WebSocket. Biarkan kosong untuk mengekalkan token tersimpan.',
      existingToken: value => `Token sedia ada ${value}`,
      savedToken: 'tersimpan',
      pasteSessionToken: 'Tampal token sesi',
      testRemote: 'Uji jauh',
      saveForRestart: 'Simpan untuk mula semula seterusnya',
      saveAndReconnect: 'Simpan dan sambung semula',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Tunjukkan desktop.log dalam pengurus fail anda — berguna apabila get laluan gagal dimulakan.',
      openLogs: 'Buka log',
      incompleteTitle: 'Get laluan jauh tidak lengkap',
      incompleteSignIn: 'Masukkan URL jauh dan daftar masuk sebelum beralih ke jauh.',
      incompleteToken: 'Masukkan URL jauh dan token sesi sebelum beralih ke jauh.',
      incompleteSignInTest: 'Masukkan URL jauh dan daftar masuk sebelum menguji.',
      incompleteTokenTest: 'Masukkan URL jauh dan token sesi sebelum menguji.',
      enterUrlFirst: 'Masukkan URL jauh dahulu.',
      restartingTitle: 'Sambungan get laluan dimulakan semula',
      savedTitle: 'Tetapan get laluan disimpan',
      restartingMessage:
        'OpenAmer Desktop akan menyambung semula menggunakan tetapan tersimpan — cangkerang kekal terbuka.',
      savedMessage: 'Disimpan untuk mula semula seterusnya.',
      connectedTo: (baseUrl, version) => `Bersambung ke ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Get laluan jauh boleh dicapai',
      signedOutTitle: 'Telah daftar keluar',
      signedOutMessage: 'Sesi get laluan jauh dikosongkan.',
      failedLoad: 'Tetapan get laluan gagal dimuatkan',
      signInFailed: 'Daftar masuk gagal',
      signOutFailed: 'Daftar keluar gagal',
      testFailed: 'Ujian get laluan jauh gagal',
      applyFailed: 'Tidak dapat menggunakan tetapan get laluan',
      saveFailed: 'Tidak dapat menyimpan tetapan get laluan',
      sshTitle: 'Sambung melalui SSH',
      sshDesc:
        'OpenAmer dilancarkan pada mesin jauh melalui SSH dan ditalinkan ke aplikasi ini — tiada apa untuk dimulakan atau didedahkan sendiri. Memerlukan akses SSH berasaskan kunci yang berfungsi ke hos.',
      sshTrustHint: 'Kunci hos pertama yang dibentangkan dipercayai dan dipin; perubahan kemudian gagal tertutup.',
      sshHostTitle: 'Hos',
      sshHostDesc: 'user@host, atau alias Hos dari ~/.ssh/config.',
      sshHostPick: 'Pilih hos…',
      sshHostPickTitle: 'Hos',
      sshHostPickDesc: 'Alias Hos dari ~/.ssh/config, atau Custom untuk menaip satu.',
      sshHostCustom: 'Custom (masukkan secara manual)…',
      sshUserTitle: 'Pengguna',
      sshUserDesc: 'Kosong = ~/.ssh/config atau pengguna semasa anda.',
      sshUserPlaceholder: 'dari ~/.ssh/config',
      sshPortTitle: 'Port',
      sshPortDesc: 'Kosong = 22 atau port ~/.ssh/config.',
      sshKeyTitle: 'Fail identiti',
      sshKeyDesc: 'Laluan kunci peribadi. Kosong = ssh-agent atau ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Laluan OpenAmer (pilihan)',
      sshOpenAmerPathDesc: 'Laluan penuh ke binari openamer jauh. Kosong = kesan automatik.',
      sshOpenAmerPathPlaceholder: 'kesan automatik',
      sshTestConnection: 'Uji SSH',
      sshConnect: 'Sambung',
      sshButtonsHint: 'Simpan terpakai pada pelancaran seterusnya. Sambung menyambung semula sekarang.',
      sshReachable: (host, platform) => `Boleh dicapai: ${host} (${platform}) — OpenAmer ditemui`,
      sshIncompleteHost: 'Masukkan hos SSH sebelum menyambung.',
      sshErrUnreachable: 'Tidak dapat mencapai hos itu melalui SSH. Semak hos, port dan rangkaian anda.',
      sshErrAuth:
        'Pengesahan SSH gagal. Muatkan kunci anda ke dalam ssh-agent (ssh-add) atau tetapkan IdentityFile dalam ~/.ssh/config — OpenAmer menjalankan ssh tanpa interaktif.',
      sshErrHostKey:
        'Kunci hos telah BERUBAH sejak anda menyambung kali terakhir. Sahkan ini dijangka, kemudian jalankan ssh-keygen -R <host> dan sambung semula.',
      sshErrNotInstalled:
        'OpenAmer tidak dipasang pada hos jauh. Pasang di sana (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) atau tetapkan laluan OpenAmer.',
      sshErrPlatform:
        'Platform jauh tidak disokong. Mod SSH OpenAmer Desktop menyokong hos jauh Linux, macOS dan Windows.',
      sshErrTimeout: 'Sambungan SSH tamat masa. Hos mungkin tidak dapat dicapai atau tidur.',
      sshErrUpdateRequired: 'Kemas kini OpenAmer pada hos jauh sebelum menyambung dengan SSH Desktop.',
      sshErrUnknown: 'Sambungan SSH gagal.'
    },
    keys: {
      loading: 'Memuatkan kunci API dan kelayakan...',
      failedLoad: 'Kunci API gagal dimuatkan',
      empty: 'Tiada apa dikonfigurasikan dalam kategori ini lagi.'
    },
    mcp: {
      loading: 'Memuatkan pelayan MCP...',
      failedLoad: 'Konfigurasi MCP gagal dimuatkan',
      nameRequiredTitle: 'Nama diperlukan',
      nameRequiredMessage: 'Beri pelayan MCP ini kunci konfigurasi.',
      objectRequired: 'Konfigurasi pelayan mesti objek JSON',
      invalidJson: 'JSON MCP tidak sah',
      saveFailed: 'Simpan gagal',
      removeFailed: 'Buang gagal',
      gatewayUnavailableTitle: 'Get laluan tidak tersedia',
      gatewayUnavailableMessage: 'Sambung semula get laluan sebelum memuat semula MCP.',
      reloadedTitle: 'Alat MCP dimuat semula',
      reloadedMessage: 'Skema alat baharu terpakai pada giliran baharu.',
      reloadFailed: 'Muat semula MCP gagal',
      savedTitle: 'Pelayan MCP disimpan',
      savedMessage: name => `${name} terpakai selepas muat semula MCP.`,
      newServer: 'Pelayan baharu',
      reload: 'Muat semula MCP',
      reloading: 'Memuat semula...',
      emptyTitle: 'Tiada pelayan MCP',
      emptyDesc: 'Tambah pelayan stdio atau HTTP untuk mendedahkan alat MCP.',
      disabled: 'dimatikan',
      editServer: 'Edit pelayan',
      name: 'Nama',
      serverJson: 'JSON pelayan',
      remove: 'Buang',
      saveServer: 'Simpan pelayan',
      test: 'Uji sambungan',
      testing: 'Menguji...',
      testOk: count => `Bersambung — ${count} tool${count === 1 ? '' : 's'} tersedia`,
      testFailed: 'Sambungan gagal',
      enableServer: name => `Dayakan ${name}`,
      disableServer: name => `Lumpuhkan ${name}`,
      serverEnabled: name => `${name} didayakan — terpakai pada sesi baharu.`,
      serverDisabled: name => `${name} dilumpuhkan — terpakai pada sesi baharu.`,
      toggleFailed: name => `Gagal menogol ${name}`,
      tabServers: 'Pelayan',
      tabCatalog: 'Katalog',
      catalogLoading: 'Memuatkan katalog MCP...',
      catalogLoadFailed: 'Katalog MCP gagal dimuatkan',
      catalogEmpty: 'Tiada entri katalog tersedia.',
      catalogInstalled: 'Dipasang',
      catalogEnabled: 'Didayakan',
      catalogNeedsInstall: 'Perlu bina',
      catalogInstall: 'Pasang',
      catalogInstalling: 'Memasang...',
      catalogInstallStarted: name => `Memasang ${name}... terpakai pada sesi baharu apabila selesai.`,
      catalogInstallFailed: name => `Gagal memasang ${name}`,
      catalogEnvPrompt: name => `${name} memerlukan kelayakan`,
      catalogEnvRequired: 'Isi nilai yang diperlukan sebelum memasang.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} didayakan`,
      statusConnecting: 'Menyambung…',
      statusNeedsAuth: 'Perlu pengesahan',
      statusError: 'Ralat',
      statusOff: 'Mati',
      allServers: 'Semua pelayan',
      authenticatedTitle: 'Disahkan',
      authenticatedMessage: (server, count) => `${server}: ${count} alat`,
      waitingForBrowser: 'Menunggu pelayar…',
      authenticate: 'Sahkan',
      unsavedConnect: 'Tidak disimpan — simpan mcp.json untuk menyambung.',
      enableTool: tool => `Dayakan ${tool}`,
      disableTool: tool => `Lumpuhkan ${tool}`,
      noOutput: 'Tiada output lagi.'
    },
    model: {
      loading: 'Memuatkan konfigurasi model...',
      appliesDesc:
        'Terpakai pada sesi baharu. Gunakan pemilih model dalam penggubah untuk menukar sembang aktif dengan pantas.',
      provider: 'Penyedia',
      model: 'Model',
      applying: 'Menggunakan...',
      defaultsLabel: 'Lalai',
      reasoning: 'Penaakulan',
      reasoningOff: 'Mati',
      defaultsFailed: 'Gagal menyimpan lalai model',
      auxiliaryTitle: 'Model tambahan',
      resetAllToMain: 'Tetapkan semula semua ke utama',
      auxiliaryDesc:
        'Tugas pembantu berjalan pada model utama secara lalai. Tetapkan model khusus untuk mana-mana tugas untuk menggantikannya.',
      setToMain: 'Tetapkan ke utama',
      change: 'Tukar',
      autoUseMain: 'auto · guna model utama',
      providerDefault: '(lalai penyedia)',
      fallbackAdd: 'Tambah sandaran',
      fallbackEmpty: 'Tiada model sandaran — model lalai digunakan melainkan ia gagal.',
      notInCatalog: 'tiada dalam senarai model penyedia ini — panggilan mungkin beralih ke sandaran.',
      tasks: {
        vision: {
          label: 'Penglihatan',
          hint: 'Analisis imej'
        },
        web_extract: {
          label: 'Ekstrak web',
          hint: 'Ringkasan halaman'
        },
        compression: {
          label: 'Pemampatan',
          hint: 'Pemadatan konteks'
        },
        skills_hub: {
          label: 'Hab kemahiran',
          hint: 'Carian kemahiran'
        },
        approval: {
          label: 'Kelulusan',
          hint: 'Kelulusan automatik pintar'
        },
        mcp: {
          label: 'MCP',
          hint: 'Penghalaan alat MCP'
        },
        title_generation: {
          label: 'Penjanaan tajuk',
          hint: 'Tajuk sesi'
        },
        curator: {
          label: 'Kurator',
          hint: 'Semakan penggunaan kemahiran'
        }
      },
      moaDesc:
        'Konfigurasikan pratetap bernama yang muncul sebagai model di bawah penyedia Mixture of Agents. Agregator ialah model bertindak - ia menjalankan setiap langkah gelung alat dan sebahagian besar kos larian dibilkan kepada penyedianya.',
      staleAux: (count, names, provider) =>
        `${count} tugas bantuan${count === 1 ? '' : 's'} (${names}) masih dijalankan pada ${provider}, bukan model utama anda.`,
      otherProviders: 'penyedia lain',
      setDefault: 'Tetapkan lalai',
      addPreset: 'Tambah pratetap',
      addReference: 'Tambah model rujukan',
      aggregator: 'Agregator'
    },
    providers: {
      connectAccount: 'Sambung akaun',
      haveApiKey: 'Ada kunci API sebaliknya?',
      intro:
        'Daftar masuk dengan langganan — tiada kunci API untuk disalin. OpenAmer menjalankan daftar masuk pelayar untuk anda, di sini dalam aplikasi.',
      connected: 'Bersambung',
      collapse: 'Runtuhkan',
      connectAnother: 'Sambung penyedia lain',
      otherProviders: 'Penyedia lain',
      disconnect: 'Putuskan sambungan',
      disconnectInTerminal: 'Putuskan sambungan (menjalankan arahan pembuangan dalam terminal)',
      removeConfirm: provider => `Buang ${provider}?`,
      removeExternalGeneric: provider => `${provider} diurus oleh CLI sendiri — buang di sana.`,
      removeKeyManaged: provider => `${provider} dikonfigurasikan daripada kunci API. Buang dari Kunci API.`,
      removeTerminalConfirm: (provider, command) =>
        `Putuskan sambungan ${provider}? Ini menjalankan "${command}" dalam terminal untuk mengosongkan kelayakan.`,
      removeTerminalRunning: provider => `Menjalankan pemutusan sambungan ${provider} dalam terminal…`,
      removedTitle: 'Akaun dibuang',
      removedMessage: provider => `${provider} telah dibuang.`,
      failedRemove: provider => `Tidak dapat membuang ${provider}`,
      noProviderKeys: 'Tiada kunci API penyedia tersedia.',
      searchKeys: 'Cari penyedia…',
      noKeysMatch: 'Tiada penyedia sepadan dengan carian anda.',
      localEndpoint: {
        title: 'Titik akhir setempat / tersuai',
        description: 'Halakan OpenAmer ke mana-mana titik akhir serasi OpenAI (Zyphra, vLLM, llama.cpp, Ollama, dll).'
      },
      loading: 'Memuatkan penyedia...'
    },
    sessions: {
      loading: 'Memuatkan sesi diarkibkan…',
      archivedTitle: 'Sesi diarkibkan',
      archivedIntro:
        'Sembang diarkibkan disembunyikan daripada bar sisi tetapi menyimpan semua mesejnya. Ctrl/⌘-klik sembang dalam bar sisi untuk mengarkibkannya.',
      emptyArchivedTitle: 'Tiada apa diarkibkan',
      emptyArchivedDesc: 'Arkibkan sembang untuk menyembunyikannya di sini.',
      unarchive: 'Nyaharkib',
      deletePermanently: 'Padam secara kekal',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Dipulihkan',
      deleteConfirm: title => `Padam secara kekal "${title}"? Ini tidak boleh dibatalkan.`,
      autoArchiveTitle: 'Arkib automatik sembang lapuk',
      autoArchiveDesc:
        'Arkibkan secara automatik sembang yang tidak disentuh untuk seketika. Sembang dipin tidak pernah diarkibkan, dan tiada apa dipadam — sembang diarkibkan hanya berpindah ke sini.',
      autoArchiveDaysLabel: 'Arkib selepas',
      autoArchiveDaysUnit: 'hari tidak aktif',
      autoArchiveFailed: 'Tidak dapat mengemas kini arkib automatik',
      defaultDirTitle: 'Direktori projek lalai',
      defaultDirDesc:
        'Sesi baharu bermula dalam folder ini melainkan anda memilih yang lain. Biarkan tidak ditetapkan untuk menggunakan direktori rumah anda.',
      defaultDirUpdated:
        'Direktori projek lalai dikemas kini — mulakan sembang baharu (Ctrl/⌘+N) untuk ia berkuat kuasa',
      defaultsTo: label => `Lalai kepada ${label}.`,
      change: 'Tukar',
      choose: 'Pilih',
      clear: 'Kosongkan',
      notSet: 'Tidak ditetapkan',
      failedLoad: 'Tidak dapat memuatkan sesi diarkibkan',
      unarchiveFailed: 'Nyaharkib gagal',
      deleteFailed: 'Padam gagal',
      updateDirFailed: 'Tidak dapat mengemas kini direktori lalai',
      clearDirFailed: 'Tidak dapat mengosongkan direktori lalai'
    },
    customEndpoints: {
      title: 'Titik akhir tersuai',
      delete: 'Padam titik akhir',
      emptyTitle: 'Tiada titik akhir tersuai',
      emptyDesc: 'Tambah titik akhir serasi OpenAI di bawah.',
      providerId: 'ID pembekal',
      endpointUrl: 'URL titik akhir',
      defaultModel: 'Model lalai',
      apiKey: 'Kunci API',
      useForNewChats: 'Guna untuk sembang baharu',
      discover: 'Temui model',
      newEndpoint: 'Titik akhir baharu'
    },
    computerUse: {
      checking: 'Menyemak status Penggunaan Komputer…',
      installHint: 'Pasang backend cua-driver di bawah untuk mengawal mesin ini.',
      screenRecording: 'Rakaman Skrin',
      driverHealth: 'Kesihatan pemacu',
      ready: 'Penggunaan Komputer sudah sedia. Minta ejen merakam aplikasi dan klik di sekitarnya.'
    },
    uninstall: {
      dangerZone: 'Zon bahaya',
      confirm: 'Sahkan nyahpasang',
      action: 'Nyahpasang OpenAmer',
      guiTitle: 'Nyahpasang GUI Sembang sahaja',
      guiDesc: 'Buang aplikasi desktop ini. Ejen OpenAmer, konfigurasi dan sembang anda semuanya kekal.',
      guiConsequence: 'GUI Sembang desktop (aplikasi ini dan datanya)',
      liteTitle: 'Nyahpasang GUI + ejen, kekalkan data saya',
      liteDesc:
        'Buang aplikasi dan ejen OpenAmer, tetapi kekalkan konfigurasi, sembang dan rahsia untuk pemasangan semula pada masa hadapan.',
      liteConsequence: 'GUI Sembang dan ejen OpenAmer (konfigurasi, sembang dan rahsia dikekalkan)',
      fullTitle: 'Nyahpasang semuanya',
      fullDesc: 'Buang aplikasi, ejen dan semua data pengguna - konfigurasi, sembang, tugas berjadual, rahsia, log.',
      fullConsequence: 'SEMUANYA - GUI Sembang, ejen OpenAmer, dan semua konfigurasi, sembang, rahsia dan log anda'
    },
    billingUi: {
      threshold: 'Ambang',
      thresholdAria: 'Ambang isi semula automatik',
      reloadTo: 'Muat semula ke',
      reloadToAria: 'Amaun muat semula automatik',
      turnOffQuestion: 'Matikan isi semula automatik?',
      turnOff: 'Matikan',
      disable: 'Lumpuhkan',
      openVerification: 'Buka halaman pengesahan',
      dismiss: 'Tutup',
      waiting: 'Menunggu pautan pengesahan…',
      verifyToContinue: 'Sahkan untuk teruskan',
      openPortal: 'Buka portal',
      currentPlan: 'Pelan semasa',
      scheduled: 'Dijadualkan',
      downgrade: 'Turun taraf',
      backToBilling: 'Kembali ke bil',
      plans: 'Pelan',
      noPlans: 'Tiada pelan tersedia untuk ditukar sekarang.',
      tryAgain: 'Cuba lagi'
    },
    memoryProvider: {
      loadFailed: error => `Tetapan pembekal memori gagal dimuatkan: ${error}`,
      retry: 'Cuba semula',
      loading: 'Memuatkan tetapan pembekal memori...',
      settingsTitle: label => `Tetapan ${label}`,
      pillSet: label => `${label} ditetapkan`,
      pillUnset: label => `${label} tidak ditetapkan`,
      fullConfig: 'Konfigurasi penuh…'
    }
  },
  starmap: {
    title: 'Graf Memori',
    close: 'Tutup graf memori',
    refresh: 'Segarkan',
    memory: 'Memori',
    filterAll: 'Semua',
    filterUsed: 'Digunakan',
    filterLearned: 'Dipelajari',
    viewGraph: 'Graf',
    loadFailed: 'Tidak dapat memuat graf memori',
    loading: 'Memuat…',
    emptyTitle: 'Belum ada yang dipelajari',
    emptyDesc: 'Semasa OpenAmer membina kemahiran dan memori untuk kerja anda, ia muncul di sini.',
    share: 'Kongsi peta',
    shareHint:
      'Salin kod untuk berkongsi peta ini, atau tampal satu untuk memuat. Ia hanya mengandungi susun atur, bukan memori atau teks kemahiran anda.',
    shareTitle: 'Import / eksport peta',
    sharePlaceholder: 'Tampal kod peta…',
    copy: 'Salin kod peta',
    copied: 'Disalin!',
    importMap: 'Import peta',
    importBtn: 'Muat',
    importEmpty: 'Tampal kod peta untuk memuatnya.',
    importedBadge: 'peta diimport',
    resetToMine: 'Kembali ke peta saya',
    subtitle: (nodes, clusters) => `${nodes} kemahiran merentas ${clusters} kategori`,
    importSuccess: nodes => `Dimuatkan peta dengan ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tutup agen',
    title: 'Hasilkan pokok',
    subtitle: 'Aktiviti subagen langsung untuk giliran semasa.',
    emptyTitle: 'Tiada subagen langsung',
    emptyDesc: 'Apabila giliran mendelegasikan kerja, agen anak mengalirkan kemajuan mereka di sini.',
    running: 'Berjalan',
    failed: 'Gagal',
    done: 'Selesai',
    streaming: 'Mengalir',
    files: 'Fail',
    ageNow: 'sekarang',
    moreFiles: count => `+${count} fail lagi`,
    delegation: index => `Delegasi ${index}`,
    workers: count => `${count} pekerja`,
    workersActive: count => `${count} aktif`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktif`,
    failedCount: count => `${count} gagal`,
    toolsCount: count => `${count} alat`,
    filesCount: count => `${count} fail`,
    updatedAgo: age => `dikemas kini ${age}`,
    ageSeconds: seconds => `${seconds}s lalu`,
    ageMinutes: minutes => `${minutes}m lalu`,
    ageHours: hours => `${hours}j lalu`,
    ageDays: days => `${days}h lalu`,
    durationSeconds: seconds => `${seconds}`,
    durationMinutes: (minutes, seconds) => `${minutes}minit ${seconds}saat`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Tutup pusat arahan',
    paletteTitle: 'Palet arahan',
    back: 'Kembali',
    searchPlaceholder: 'Cari sesi, pandangan, dan tindakan',
    goTo: 'Pergi ke',
    goToSession: 'Pergi ke sesi',
    branches: 'Cawangan',
    commands: 'Arahan',
    startInBranch: branch => `Perbualan baharu dalam ${branch}`,
    commandCenter: 'Pusat Arahan',
    appearance: 'Penampilan',
    settings: 'Tetapan',
    changeTheme: 'Tukar tema',
    changeColorMode: 'Tukar mod warna…',
    pets: {
      title: 'Haiwan peliharaan',
      placeholder: 'Cari haiwan peliharaan…',
      loading: 'Memuatkan galeri petdex…',
      error: 'Tidak dapat mencapai galeri petdex.',
      staleBackend:
        'Mulakan semula OpenAmer untuk menggunakan haiwan peliharaan — bahagian belakang mendahului ciri ini.',
      empty: 'Tiada haiwan peliharaan sepadan.',
      turnOff: 'Matikan',
      turnOn: 'Hidupkan',
      installed: 'Dipasang',
      generatedTag: 'Dijana',
      adoptFailed: 'Tidak dapat mengambil haiwan peliharaan itu.',
      toggleFailed: 'Tidak dapat menogol haiwan peliharaan.',
      noneAvailable: 'Tiada haiwan peliharaan tersedia — pilih satu di bawah untuk memasang.'
    },
    generatePet: {
      title: 'Jana haiwan peliharaan',
      placeholder: 'Terangkan haiwan peliharaan untuk dijana…',
      promptHint: 'Taip penerangan, kemudian tekan Enter untuk merangka empat rupa.',
      readyHint: 'Tekan Enter untuk merangka empat rupa daripada penerangan anda.',
      generate: 'Jana',
      generating: 'Menjana…',
      retry: 'Cuba lagi',
      hatch: 'Tetaskan',
      spawning: 'Menjana…',
      hatching: 'Menetaskan haiwan peliharaan anda…',
      hatchingSub: 'Menghidupkannya…',
      hatched: 'Ia menetas!',
      hatchRow: (_state, done, total) => `Melakar bingkai ${done} daripada ${total}…`,
      hatchComposing: 'Menyusunnya…',
      hatchSaving: 'Hampir siap…',
      namePlaceholder: 'Namakan haiwan peliharaan anda',
      staleBackend: 'Kemas kini OpenAmer untuk menjana haiwan peliharaan.',
      backgroundHint: 'Anda boleh tutup ini — OpenAmer akan memberitahu anda apabila selesai.',
      slowProviderHint: 'Ini mungkin mengambil beberapa minit',
      remix: 'Adun semula',
      remixConfirmTitle: 'Adun semula rupa ini?',
      remixConfirmBody:
        'Ini menjana set draf baharu menggunakan yang ini sebagai titik permulaan. Ia mungkin mengambil beberapa minit.',
      genericError: 'Penjanaan gagal — cuba lagi atau pilih cadangan.',
      referenceImageTooLarge: 'Imej rujukan terlalu besar. Gunakan yang bawah 16 MB.',
      referenceImageInvalid: 'Tidak dapat membaca imej rujukan itu. Cuba PNG, JPG, WebP atau GIF.',
      adopt: 'Ambil',
      startOver: 'Mula semula'
    },
    installTheme: {
      title: 'Pasang tema…',
      pageTitle: 'Pasang tema',
      placeholder: 'Cari dalam Marketplace VS Code...',
      loading: 'Mencari dalam Marketplace...',
      error: 'Tidak dapat mencapai Marketplace.',
      empty: 'Tiada tema sepadan.',
      install: 'Pasang',
      installing: 'Memasang...',
      installed: 'Dipasang',
      installs: count => `${count} pemasangan`
    },
    settingsFields: 'Medan tetapan',
    mcpServers: 'Pelayan MCP',
    archivedChats: 'Sembang diarkibkan',
    sections: {
      maintenance: 'Penyelenggaraan',
      sessions: 'Sesi',
      system: 'Sistem',
      usage: 'Penggunaan'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, sandaran, kurator dan data memori',
      sessions: 'Cari dan urus sesi',
      system: 'Status, log dan tindakan sistem',
      usage: 'Token, kos dan aktiviti kemahiran dari semasa ke semasa'
    },
    nav: {
      newChat: {
        title: 'Sesi baharu',
        detail: 'Mulakan sesi baharu'
      },
      settings: {
        title: 'Tetapan',
        detail: 'Konfigurasikan OpenAmer desktop'
      },
      skills: {
        title: 'Keupayaan',
        detail: 'Kemahiran, alat dan pelayan MCP'
      },
      messaging: {
        title: 'Pemesejan',
        detail: 'Sediakan Telegram, Slack, Discord dan banyak lagi'
      },
      artifacts: {
        title: 'Artifak',
        detail: 'Layari output yang dijana'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesi',
        detail: 'Cari, pin dan urus sesi'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Status get laluan, log, mula semula/kemas kini'
      },
      usage: {
        title: 'Panel penggunaan',
        detail: 'Token, kos dan aktiviti kemahiran'
      }
    },
    providerNavigate: 'Navigasi',
    providerSessions: 'Sesi',
    refresh: 'Muat semula',
    refreshing: 'Memuat semula...',
    noResults: 'Tiada hasil sepadan ditemui.',
    pinSession: 'Pin sesi',
    unpinSession: 'Nyahpin sesi',
    exportSession: 'Eksport sesi',
    deleteSession: 'Padam sesi',
    noSessions: 'Tiada sesi lagi.',
    gatewayRunning: 'Get laluan pemesejan berjalan',
    gatewayStopped: 'Get laluan pemesejan berhenti',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesi aktif ${count}`,
    restartGateway: 'Mulakan semula get laluan',
    gatewayRestartFailed: 'Mula semula get laluan gagal.',
    updateOpenAmer: 'Kemas kini OpenAmer',
    actionRunning: 'berjalan',
    actionDone: 'selesai',
    actionFailed: 'gagal',
    actionStartedWaiting: 'Tindakan dimulakan, menunggu status...',
    loadingStatus: 'Memuatkan status...',
    recentLogs: 'Log terkini',
    noLogs: 'Tiada log dimuatkan lagi.',
    days: count => `${count}h`,
    statSessions: 'Sesi',
    statApiCalls: 'Panggilan API',
    statTokens: 'Token masuk/keluar',
    statCost: 'Anggaran kos',
    actualCost: cost => `sebenar ${cost}`,
    loadingUsage: 'Memuatkan penggunaan...',
    noUsage: period => `Tiada penggunaan dalam ${period} hari lepas.`,
    retry: 'Cuba lagi',
    dailyTokens: 'Token harian',
    input: 'masukan',
    output: 'keluaran',
    noDailyActivity: 'Tiada aktiviti harian.',
    topModels: 'Model teratas',
    noModelUsage: 'Tiada penggunaan model lagi.',
    topSkills: 'Kemahiran teratas',
    noSkillActivity: 'Tiada aktiviti kemahiran lagi.',
    actions: count => `${count} tindakan`,
    logFile: 'Fail log',
    logLevel: 'Tahap',
    logSearchPlaceholder: 'Tapis baris log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Jalankan doctor',
      doctorDesc: 'Semak kesihatan pemasangan, konfigurasi dan penyedia',
      securityAudit: 'Audit keselamatan',
      securityAuditDesc: 'Imbas konfigurasi dan kemahiran untuk tetapan berisiko',
      backup: 'Cipta sandaran',
      backupDesc: 'Zip konfigurasi, memori, kemahiran dan sesi',
      debugShare: 'Kongsi nyahpepijat',
      debugShareDesc: 'Muat naik laporan yang disunting + log, dapatkan pautan boleh kongsi (auto-padam dalam 6j)',
      debugShareRunning: 'Memuat naik laporan nyahpepijat...',
      debugShareLinks: 'Pautan kongsi',
      debugShareFailed: 'Kongsi nyahpepijat gagal',
      copyLink: 'Salin pautan',
      linkCopied: 'Pautan disalin',
      curator: 'Kurator kemahiran',
      curatorDesc: 'Semakan latar belakang yang mengarkibkan kemahiran lapuk ciptaan agen',
      curatorPaused: 'Dijeda',
      curatorActive: 'Aktif',
      curatorDisabled: 'Dilumpuhkan',
      curatorLastRun: when => `Jalankan terakhir ${when}`,
      curatorNeverRan: 'Tidak pernah berjalan',
      pause: 'Jeda',
      resume: 'Sambung semula',
      runNow: 'Jalankan sekarang',
      memoryData: 'Data memori',
      memoryDataDesc: 'Fail memori terbina yang disuntik ke dalam setiap sesi',
      memoryProvider: name => `Penyedia aktif: ${name}`,
      builtinMemory: 'terbina',
      memoryFile: 'Memori agen (MEMORY.md)',
      userFile: 'Profil pengguna (USER.md)',
      bytes: size => size,
      empty: 'kosong',
      resetMemory: 'Tetapkan semula memori',
      resetUser: 'Tetapkan semula profil',
      resetAll: 'Tetapkan semula kedua-duanya',
      resetConfirm: target => `Padam ${target}? Ini tidak boleh dibatalkan.`,
      resetDone: files => `Dipadam ${files}.`,
      resetFailed: 'Tetapan semula memori gagal',
      actionStarted: name => `${name} dimulakan — menjejak log...`,
      actionFailed: name => `${name} gagal dimulakan`,
      running: 'Berjalan...',
      viewLog: 'Log tindakan'
    }
  },
  profiles: {
    renameMenu: 'Tukar nama…',
    editSoul: 'Sunting SOUL.md…',
    copySetup: 'Salin set-up',
    copying: 'Menyalin...',
    skillsLabel: 'Kemahiran',
    notSet: 'Tidak ditetapkan',
    soulDesc: 'Arahan sistem dan persona dimasukkan ke dalam profil ini.',
    soulOptional: 'pilihan',
    soulPlaceholderCloned: 'disalin',
    soulPlaceholderEmpty: 'kosong',
    unsavedChanges: 'Perubahan tidak disimpan',
    loadingSoul: 'Memuatkan SOUL.md...',
    emptySoul: 'SOUL.md kosong — mulakan menulis persona...',
    saving: 'Menyimpan...',
    saveSoul: 'Simpan SOUL.md',
    deleteTitle: 'Padam profil?',
    deleteDescPrefix: 'Ini akan memadam',
    deleteDescMid: 'dan menghapuskan',
    deleteDescSuffix: 'direktori. Ini tidak dapat dipulihkan.',
    deleting: 'Memadam...',
    createDesc: 'Profil adalah persekitaran OpenAmer yang bebas: konfigurasi, kemahiran, dan SOUL.md berasingan.',
    nameLabel: 'Nama',
    cloneFrom: 'Salin dari',
    cloneFromNone: 'Tiada (kosong)',
    cloneFromDesc: 'Salin konfigurasi, kemahiran, dan SOUL.md dari profil sumber yang dipilih.',
    cloneFromDefault: 'Salin dari lalai',
    cloneFromDefaultDesc: 'Salin konfigurasi, kemahiran, dan SOUL.md dari profil lalai anda.',
    nameRequired: 'Nama diperlukan.',
    creating: 'Membuat...',
    createAction: 'Cipta profil',
    renameTitle: 'Tukar nama profil',
    renameDescPrefix: 'Menukar nama mengemas kini direktori profil dan sebarang skrip pembungkus di',
    renameDescSuffix: '.',
    newNameLabel: 'Nama baru',
    renaming: 'Menukar nama...',
    created: 'Profil telah dibuat',
    renamed: 'Profil telah ditukar nama',
    deleted: 'Profil telah dipadam',
    setupCopied: 'Arahan set-up disalin',
    close: 'Tutup profil',
    nameHint: 'Huruf kecil, digit, sengkang dan garis bawah. Mesti bermula dengan huruf atau digit.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Cari profil...',
    loading: 'Memuatkan profil...',
    newProfile: 'Profil baharu',
    allProfiles: 'Semua profil',
    showAllProfiles: 'Tunjukkan semua profil',
    switchToProfile: name => `Tukar ke ${name}`,
    manageProfiles: 'Urus profil…',
    actionsFor: name => `Tindakan untuk ${name}`,
    color: 'Warna…',
    colorFor: name => `Warna untuk ${name}`,
    setColor: color => `Tetapkan warna ${color}`,
    autoColor: 'Automatik',
    noProfiles: 'Tiada profil lagi.',
    selectPrompt: 'Pilih profil untuk melihat butirannya.',
    refresh: 'Muat semula profil',
    refreshing: 'Memuat semula profil',
    default: 'lalai',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'persekitaran',
    defaultBadge: 'Lalai',
    rename: 'Namakan semula',
    modelLabel: 'Model',
    soulPlaceholder: mode => `Prompt sistem / persona untuk profil ini.
Biarkan kosong untuk mengekalkan lalai ${mode}.`,
    invalidName: hint => `Nama tidak sah. ${hint}`,
    soulSaved: 'SOUL.md disimpan',
    failedLoad: 'Gagal memuatkan profil',
    failedDelete: 'Gagal memadam profil',
    failedCopy: 'Gagal menyalin arahan persediaan',
    failedLoadSoul: 'Gagal memuatkan SOUL.md',
    failedSaveSoul: 'Gagal menyimpan SOUL.md',
    failedCreate: 'Gagal mencipta profil',
    failedRename: 'Gagal menamakan semula profil'
  },
  common: {
    apply: 'Guna',
    back: 'Kembali',
    save: 'Simpan',
    saving: 'Menyimpan…',
    cancel: 'Batal',
    change: 'Tukar',
    choose: 'Pilih',
    clear: 'Kosongkan',
    close: 'Tutup',
    collapse: 'Runtuhkan',
    confirm: 'Sahkan',
    connect: 'Sambung',
    connecting: 'Menyambung',
    continue: 'Teruskan',
    copied: 'Disalin',
    copy: 'Salin',
    copyFailed: 'Gagal menyalin',
    delete: 'Padam',
    docs: 'Dokumen',
    done: 'Selesai',
    error: 'Ralat',
    expand: 'Kembangkan',
    failed: 'Gagal',
    formatJson: 'Formatkan JSON',
    free: 'Percuma',
    loading: 'Memuatkan…',
    notSet: 'Tidak ditetapkan',
    refresh: 'Muat semula',
    remove: 'Buang',
    replace: 'Ganti',
    retry: 'Cuba lagi',
    run: 'Jalankan',
    send: 'Hantar',
    set: 'Tetapkan',
    skip: 'Langkau',
    update: 'Kemas kini',
    tryHint: term => `Cuba “${term}”`,
    on: 'Hidup',
    off: 'Mati'
  },
  fileMenu: {
    revealFinder: 'Tunjukkan dalam Finder',
    revealExplorer: 'Tunjukkan dalam Penjelajah Fail',
    revealFileManager: 'Buka Folder Yang Mengandungi',
    revealInSidebar: 'Tunjukkan dalam pokok fail',
    copyPath: 'Salin Laluan',
    copyRelativePath: 'Salin Laluan Relatif',
    rename: 'Namakan semula…',
    delete: 'Padam',
    renameTitle: 'Namakan semula',
    renameLabel: 'Nama baharu',
    deleteTitle: name => `Padam ${name}?`,
    deleteBody: 'Ia akan dipindahkan ke Tong Sampah — anda boleh memulihkannya dari sana.',
    pathCopied: 'Laluan disalin'
  },
  boot: {
    ready: 'OpenAmer Desktop sudah sedia',
    desktopBootFailedWithMessage: message => `Permulaan Desktop gagal: ${message}`,
    steps: {
      connectingGateway: 'Menyambung get laluan desktop langsung',
      loadingSettings: 'Memuatkan tetapan OpenAmer',
      loadingSessions: 'Memuatkan sesi terkini',
      startingDesktopConnection: 'Memulakan sambungan desktop',
      startingOpenAmerDesktop: 'Memulakan OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proses latar belakang OpenAmer telah keluar.',
      backgroundExitedDuringStartup: 'Proses latar belakang OpenAmer telah keluar semasa permulaan.',
      backendStopped: 'Bahagian belakang berhenti',
      desktopBootFailed: 'Permulaan Desktop gagal',
      gatewayConnectionLost: 'Sambungan ke get laluan terputus',
      gatewaySignInRequired: 'Perlu daftar masuk get laluan',
      ipcBridgeUnavailable: 'Jambatan IPC Desktop tidak tersedia.'
    },
    failure: {
      title: 'OpenAmer tidak dapat dimulakan',
      description:
        'Get laluan latar belakang tidak bermula. Cuba salah satu langkah pemulihan di bawah. Tiada apa di sini yang memadam sembang atau tetapan anda.',
      remoteTitle: 'Perlu daftar masuk get laluan jauh',
      remoteDescription:
        'Sesi get laluan jauh anda telah tamat. Daftar masuk semula untuk menyambung semula. Tiada apa di sini yang memadam sembang atau tetapan anda.',
      retry: 'Cuba lagi',
      repairInstall: 'Baiki pemasangan',
      useLocalGateway: 'Guna get laluan setempat',
      gatewaySettings: 'Tetapan get laluan',
      back: 'Kembali',
      openLogs: 'Buka log',
      repairHint: 'Pembaikan menjalankan semula pemasang dan boleh mengambil beberapa minit pada mesin baharu.',
      remoteSignInHint: signInLabel =>
        `Daftar keluar dari sesi pelayar jauh yang disimpan, kemudian membuka ${signInLabel}. Guna get laluan setempat untuk beralih ke bahagian belakang terbina sebaliknya.`,
      signOutAndSignIn: 'Daftar keluar & daftar masuk',
      remoteFailureHint:
        'Semak URL get laluan dan daftar masuk di bawah Tetapan get laluan, atau beralih ke get laluan setempat.',
      hideRecentLogs: 'Sembunyikan log terkini',
      showRecentLogs: 'Tunjukkan log terkini',
      signedInTitle: 'Telah daftar masuk',
      signedInMessage: 'Menyambung semula ke get laluan jauh…',
      signInIncompleteTitle: 'Daftar masuk tidak lengkap',
      signInIncompleteMessage: 'Tetingkap log masuk ditutup sebelum pengesahan selesai.',
      signInFailed: 'Daftar masuk gagal',
      signInToRemoteGateway: 'Daftar masuk ke get laluan jauh',
      signInWithProvider: provider => `Daftar masuk dengan ${provider}`,
      identityProvider: 'penyedia identiti anda'
    }
  },
  notifications: {
    region: 'Pemberitahuan',
    hide: 'Sembunyikan',
    show: 'Tunjukkan',
    more: count => `${count} lagi ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Kosongkan semua',
    dismiss: 'Buang pemberitahuan',
    details: 'Butiran',
    copyDetail: 'Salin butiran',
    copyDetailFailed: 'Tidak dapat menyalin butiran pemberitahuan',
    backendOutOfDateTitle: 'Bahagian belakang ketinggalan zaman',
    backendOutOfDateMessage:
      'Bahagian belakang OpenAmer anda lebih lama daripada binaan desktop ini dan mungkin tidak berfungsi dengan betul. Kemas kini untuk menyelaraskannya.',
    installMethodUnsupportedTitle: 'Kaedah pemasangan tidak disokong',
    updateOpenAmer: 'Kemas kini OpenAmer',
    updateReadyTitle: 'Kemas kini sedia',
    updateReadyMessage: count => `${count} new change${count === 1 ? '' : 's'} tersedia.`,
    seeWhatsNew: 'Lihat apa yang baharu',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT memerlukan ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs menolak kunci API (401).',
      gatewayAuthFailed: 'Pengesahan get laluan gagal — semak API_SERVER_KEY anda.',
      methodNotAllowed:
        'Bahagian belakang desktop menolak permintaan itu (405 Method Not Allowed). Cuba mulakan semula OpenAmer Desktop.',
      microphonePermission: 'Kebenaran mikrofon ditolak.',
      openaiRejectedApiKey: 'OpenAI menolak kunci API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI menolak kunci API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS memerlukan VOICE_TOOLS_OPENAI_KEY atau OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Konfigurasikan pertuturan-ke-teks untuk menggunakan mod suara.',
      couldNotStartSession: 'Tidak dapat memulakan sesi suara',
      microphoneAccessDenied: 'Akses mikrofon ditolak.',
      microphoneConstraintsUnsupported: 'Kekangan mikrofon tidak disokong oleh peranti ini.',
      microphoneFailed: 'Mikrofon gagal',
      microphoneInUse: 'Mikrofon sudah digunakan oleh aplikasi lain.',
      microphonePermissionDenied: 'Kebenaran mikrofon ditolak.',
      microphoneStartFailed: 'Tidak dapat memulakan rakaman mikrofon.',
      microphoneUnsupported: 'Runtime ini tidak menyokong rakaman mikrofon.',
      noMicrophone: 'Tiada mikrofon ditemui.',
      noSpeechDetected: 'Tiada pertuturan dikesan',
      playbackFailed: 'Main balik suara gagal',
      recordingFailed: 'Rakaman suara gagal',
      transcriptionFailed: 'Transkripsi suara gagal',
      transcriptionUnavailable: 'Transkripsi suara belum tersedia.',
      tryRecordingAgain: 'Cuba rakam lagi.',
      unavailable: 'Suara tidak tersedia'
    },
    native: {
      approvalTitle: 'Kelulusan diperlukan',
      approveAction: 'Luluskan',
      rejectAction: 'Tolak',
      inputTitle: 'Input diperlukan',
      inputBody: 'OpenAmer menunggu jawapan anda.',
      turnDoneTitle: 'OpenAmer telah selesai',
      turnDoneBody: 'Jawapan sudah sedia.',
      turnErrorTitle: 'Giliran gagal',
      backgroundDoneTitle: 'Tugas latar belakang selesai',
      backgroundFailedTitle: 'Tugas latar belakang gagal',
      creditsTitle: 'Kredit'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Paparan perisian aktif — paparan jauh dikesan (${reason}). Pecutan GPU dilumpuhkan untuk mengelakkan kelipan.`
  },
  billingBlock: {
    titleOpenamer: 'Kredit OpenAmer habis',
    titleProvider: provider => `Kredit habis — ${provider}`,
    fallbackMessage: 'Akaun anda kehabisan kredit. Tambah kredit untuk meneruskan.',
    openBilling: 'Buka bil',
    addCredits: 'Tambah kredit',
    dismiss: 'Buang'
  },
  titlebar: {
    hideSidebar: 'Sembunyikan bar sisi',
    showSidebar: 'Tunjukkan bar sisi',
    search: 'Cari',
    searchTitle: 'Cari sesi, paparan dan tindakan',
    swapSidebarSides: 'Tukar sisi bar sisi',
    swapSidebarSidesTitle: 'Tukar sisi sesi dan pelayar fail',
    hideRightSidebar: 'Sembunyikan bar sisi kanan',
    showRightSidebar: 'Tunjukkan bar sisi kanan',
    muteHaptics: 'Senyapkan haptik',
    unmuteHaptics: 'Buka senyap haptik',
    openSettings: 'Buka tetapan',
    openStarmap: 'Buka graf memori',
    openKeybinds: 'Pintasan papan kekunci',
    layoutEditor: 'Editor susun atur',
    layoutEditorTitle: 'Editor susun atur — ⌘-klik menetapkan semula susun atur',
    minimize: 'Minimumkan',
    maximize: 'Maksimumkan',
    closeWindow: 'Tutup'
  },
  skills: {
    tabSkills: 'Kemahiran',
    tabToolsets: 'Alat',
    tabMcp: 'MCP',
    tabHub: 'Layari Hab',
    all: 'Semua',
    searchSkills: 'Cari kemahiran...',
    searchToolsets: 'Cari alat...',
    refresh: 'Muat semula kemahiran',
    refreshing: 'Memuat semula kemahiran',
    loading: 'Memuatkan keupayaan...',
    noSkillsTitle: 'Tiada kemahiran ditemui',
    noSkillsDesc: 'Cuba carian lebih luas atau kategori berbeza.',
    noToolsetsTitle: 'Tiada set alat ditemui',
    noToolsetsDesc: 'Cuba carian lebih luas.',
    noDescription: 'Tiada penerangan.',
    configured: 'Dikonfigurasikan',
    needsKeys: 'Perlu kunci',
    visionModelHint:
      'Penglihatan menggunakan konfigurasi model tambahan anda — model berkemampuan imej dipilih di sana, bukan setiap penyedia di sini.',
    visionModelLink: 'Pilih model penglihatan dalam Tetapan → Model',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} set alat didayakan`,
    configureToolset: label => `Konfigurasikan ${label}`,
    toggleToolset: label => `Togol set alat ${label}`,
    skillsLoadFailed: 'Kemahiran gagal dimuatkan',
    toolsetsRefreshFailed: 'Set alat gagal dimuat semula',
    skillEnabled: 'Kemahiran didayakan',
    skillDisabled: 'Kemahiran dilumpuhkan',
    toolsetEnabled: 'Set alat didayakan',
    toolsetDisabled: 'Set alat dilumpuhkan',
    appliesToNewSessions: name => `${name} terpakai pada sesi baharu.`,
    failedToUpdate: name => `Gagal mengemas kini ${name}`,
    sortMostUsed: 'Paling digunakan',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Paling digunakan',
    sortLeastUsedAsc: '↑ Paling kurang digunakan',
    enableAll: 'Dayakan semua',
    disableAll: 'Lumpuhkan semua',
    disableUnused: 'Lumpuhkan yang tidak digunakan',
    bulkUpdated: count => `Dikemas kini ${count} ${count === 1 ? 'item' : 'items'} untuk sesi baharu.`,
    bulkNoChange: 'Tiada apa untuk diubah.',
    usageCount: count => `digunakan ${count}×`,
    provenance: {
      agent: 'Dipelajari',
      bundled: 'Terbina',
      hub: 'Hab'
    },
    emptyNoneFound: noun => `Tiada ${noun} ditemui`,
    emptyNothingMatches: query => `Tiada apa sepadan dengan “${query}”.`,
    emptyNoneAvailable: noun => `Tiada ${noun} tersedia lagi.`,
    changesApplyNewSessions: 'Perubahan terpakai pada sesi baharu.',
    skillUpdated: 'Kemahiran dikemas kini',
    edit: 'Sunting',
    archive: 'Arkib',
    skillArchivedTitle: 'Kemahiran diarkibkan',
    skillArchivedMessage: 'Boleh dipulihkan melalui openamer curator restore.',
    hub: {
      searchPlaceholder: 'Cari dalam hab kemahiran',
      search: 'Cari',
      searching: 'Mencari...',
      connectingHubs: 'Menyambung ke hab kemahiran...',
      connectedHubs: 'Hab bersambung:',
      featured: 'Kemahiran pilihan',
      landingHint:
        'Cari dalam hab untuk melayari kemahiran boleh pasang daripada indeks rasmi, GitHub dan sumber komuniti.',
      noResults: 'Tiada kemahiran sepadan ditemui dalam hab.',
      resultCount: (count, ms) => `${count} keputusan${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tamat masa: ${sources}`,
      installed: 'Dipasang',
      install: 'Pasang',
      installing: 'Memasang...',
      uninstall: 'Nyahpasang',
      uninstalling: 'Menyahpasang...',
      updateAll: 'Kemas kini yang dipasang',
      updating: 'Mengemas kini...',
      preview: 'Pratonton',
      scan: 'Imbas',
      scanning: 'Mengimbas...',
      close: 'Tutup',
      files: 'Fail',
      noReadme: 'Kemahiran ini tiada pratonton SKILL.md.',
      trust: {
        builtin: 'terbina',
        trusted: 'dipercayai',
        community: 'komuniti'
      },
      verdictSafe: 'Selamat',
      verdictCaution: 'Awas',
      verdictDangerous: 'Berbahaya',
      policyAllow: 'Pemasangan dibenarkan',
      policyAsk: 'Semak sebelum memasang',
      policyBlock: 'Pemasangan disekat oleh dasar',
      findings: count => `${count} penemuan${count === 1 ? '' : 's'}`,
      noFindings: 'Tiada penemuan keselamatan.',
      installStarted: name => `Memasang ${name}...`,
      uninstallStarted: name => `Menyahpasang ${name}...`,
      updateStarted: 'Mengemas kini kemahiran yang dipasang...',
      actionFailed: 'Tindakan kemahiran gagal',
      actionLog: 'Log tindakan',
      loadFailed: 'Hab kemahiran gagal dimuatkan',
      previewFailed: 'Pratonton kemahiran gagal',
      scanFailed: 'Imbasan keselamatan gagal',
      searchFailed: 'Carian hab gagal'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Cari plugin...',
    pluginsCount: n => `${n} pemalam`,
    pluginsEmptyTitle: 'Tiada plugin ditemui',
    pluginsEmptyDesc: 'Pasang satu daripada repositori Git di atas — plugin ejen kekal tidak aktif sehingga didayakan.',
    pluginsNoMatch: 'Tiada plugin sepadan dengan carian ini',
    pluginsLoadFailed: 'Gagal memuatkan plugin',
    pluginsInstall: 'Pasang',
    pluginsInstallOk: name => `Plugin "${name}" dipasang`,
    pluginsInstallFailed: 'Pemasangan gagal',
    pluginsInstallPlaceholder: 'pemilik/repo atau https://github.com/pemilik/repo',
    pluginsRescan: 'Imbas semula',
    pluginsRescanFailed: 'Imbasan semula gagal',
    pluginsStatusDisabled: 'didisaktifkan',
    pluginsStatusEnabled: 'didayakan',
    pluginsSearchFailed: 'Carian GitHub gagal',
    pluginsDiscoverAction: query => `Cari "${query}" di GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} repositori ditag openamer-plugin untuk "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Tiada apa-apa di GitHub untuk "${query}" — carian hanya mencari repositori dengan topik openamer-plugin, dan carian GitHub tanpa pengesahan dihadkan kadar. Pasang pemilik/repo yang tepat di atas.`,
    pluginsStatusInactive: 'tidak aktif',
    pluginsToggleFailed: 'Gagal mengubah status plugin'
  },
  messaging: {
    search: 'Cari pemesejan...',
    loading: 'Memuatkan platform pemesejan...',
    loadFailed: 'Platform pemesejan gagal dimuatkan',
    states: {
      connected: 'Bersambung',
      connecting: 'Menyambung',
      disabled: 'Dilumpuhkan',
      fatal: 'Ralat',
      gateway_stopped: 'Get laluan pemesejan berhenti',
      not_configured: 'Perlu persediaan',
      pending_restart: 'Perlu mula semula',
      retrying: 'Mencuba semula',
      startup_failed: 'Permulaan gagal'
    },
    unknown: 'Tidak diketahui',
    hintPendingRestart: 'Mulakan semula get laluan dari bar status untuk menggunakan perubahan ini.',
    hintGatewayStopped: 'Mulakan get laluan dari bar status untuk menyambung.',
    credentialsSet: 'Kelayakan ditetapkan',
    needsSetup: 'Perlu persediaan',
    gatewayStopped: 'Get laluan pemesejan berhenti',
    getCredentials: 'Dapatkan kelayakan anda',
    openSetupGuide: 'Buka panduan persediaan',
    required: 'Diperlukan',
    recommended: 'Disyorkan',
    advanced: count => `Lanjutan (${count})`,
    noTokenNeeded:
      'Platform ini tidak memerlukan token di sini. Gunakan panduan persediaan di atas, kemudian dayakannya di bawah.',
    enabled: 'Didayakan',
    disabled: 'Dilumpuhkan',
    unsavedChanges: 'Perubahan tidak disimpan',
    saving: 'Menyimpan...',
    saveChanges: 'Simpan perubahan',
    saved: 'Disimpan',
    replaceValue: 'Ganti nilai semasa',
    openDocs: 'Buka dokumen',
    clearField: key => `Kosongkan ${key}`,
    enableAria: name => `Dayakan ${name}`,
    disableAria: name => `Lumpuhkan ${name}`,
    platformEnabled: name => `${name} didayakan`,
    platformDisabled: name => `${name} dilumpuhkan`,
    restartToApply: 'Perubahan ini berkuat kuasa selepas get laluan dimulakan semula.',
    setupSaved: name => `Persediaan ${name} disimpan`,
    restartToReconnect: 'Kelayakan baharu berkuat kuasa selepas get laluan dimulakan semula.',
    keyCleared: key => `${key} dikosongkan`,
    setupUpdated: name => `Persediaan ${name} telah dikemas kini.`,
    failedUpdate: name => `Gagal mengemas kini ${name}`,
    failedSave: name => `Gagal menyimpan ${name}`,
    failedClear: key => `Gagal mengosongkan ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Cipta bot dengan @BotFather, kemudian tampal token yang diberikannya.',
        placeholder: 'Tampal token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID pengguna Telegram yang dibenarkan',
        help: 'Disyorkan. ID numerik dipisahkan koma daripada @userinfobot. Tanpanya, sesiapa boleh menghantar mesej terus kepada bot anda.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proksi',
        help: 'Diperlukan hanya pada rangkaian yang menyekat Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Cipta aplikasi dalam Portal Pembangun Discord, tambah bot, kemudian tampal tokennya.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID pengguna Discord yang dibenarkan',
        help: 'Disyorkan. ID pengguna Discord dipisahkan koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Gaya balasan',
        help: 'first, all, atau off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Benarkan semua pengguna Discord',
        help: 'Untuk pembangunan sahaja. Apabila benar, sesiapa boleh menghantar mesej kepada bot tanpa senarai kebenaran.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID saluran rumah',
        help: 'Saluran tempat bot menghantar mesej proaktif (output cron, peringatan).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nama saluran rumah',
        help: 'Nama paparan untuk saluran rumah dalam log dan output status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Benarkan semua pengguna iMessage',
        help: 'Apabila benar, langkau senarai kebenaran BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Benarkan semua pengguna Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Saluran rumah'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Benarkan semua pengguna QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Saluran rumah QQ',
        help: 'Saluran atau kumpulan lalai untuk penghantaran cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nama saluran rumah QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Gunakan token bot daripada OAuth & Permissions selepas memasang aplikasi Slack anda.',
        placeholder: 'Tampal token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token aplikasi Slack',
        help: 'Gunakan token peringkat aplikasi yang diperlukan untuk Mod Socket.',
        placeholder: 'Tampal token aplikasi Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID pengguna Slack yang dibenarkan',
        help: 'Disyorkan. ID pengguna Slack dipisahkan koma.'
      },
      MATTERMOST_URL: {
        label: 'URL pelayan',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID pengguna yang dibenarkan',
        help: 'Disyorkan. ID pengguna Mattermost dipisahkan koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL pelayan rumah',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token akses'
      },
      MATRIX_USER_ID: {
        label: 'ID pengguna bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID pengguna Matrix yang dibenarkan',
        help: 'Disyorkan. ID pengguna dipisahkan koma dalam format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL jambatan Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL jambatan REST signal-cli yang berjalan.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nombor telefon',
        help: 'Nombor yang didaftarkan dengan jambatan signal-cli anda.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Pengguna Signal yang dibenarkan',
        help: 'Disyorkan. Pengecam Signal dipisahkan koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Dayakan jambatan WhatsApp',
        help: 'Ditetapkan secara automatik oleh togol di bawah. Biarkan melainkan anda tahu anda memerlukannya.'
      },
      WHATSAPP_MODE: {
        label: 'Mod jambatan'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Pengguna WhatsApp yang dibenarkan',
        help: 'Disyorkan. Nombor telefon atau ID WhatsApp dipisahkan koma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Cari webhook...',
    loading: 'Memuatkan webhook...',
    loadFailed: 'Webhook gagal dimuatkan',
    subscriptions: (count: number) => `Langganan (${count})`,
    hint: 'Perubahan langganan dimuat semula secara langsung setelah penerima berjalan. Langganan yang dilumpuhkan menolak acara masuk.',
    empty: 'Tiada langganan webhook lagi.',
    disabledTitle: 'Penerima webhook dilumpuhkan',
    disabledBody:
      'Webhook ialah platform get laluan tersendiri. Dayakannya di sini untuk menerima acara HTTP masuk; saluran sembang hanya diperlukan apabila langganan menghantar ke Telegram, Discord, Slack atau saluran lain.',
    enable: 'Dayakan webhook',
    enabling: 'Mendayakan...',
    enabled: (name: string) => `Didayakan: "${name}"`,
    disabled: (name: string) => `Dilumpuhkan: "${name}"`,
    enableRow: 'Dayakan',
    disableRow: 'Lumpuhkan',
    delete: 'Padam',
    deleting: 'Memadam...',
    deleted: 'Webhook dipadam',
    deleteTitle: 'Padam webhook',
    deleteDescPrefix: 'Ini akan membuang secara kekal ',
    deleteDescSuffix: '. Ini tidak boleh dibatalkan.',
    deleteFailed: (name: string) => `Gagal memadam "${name}"`,
    toggleFailed: (name: string) => `Gagal mengemas kini "${name}"`,
    newSubscription: 'Langganan baharu',
    restarting: 'Get laluan dimulakan semula...',
    restartNeeded:
      'Webhook didayakan, tetapi get laluan masih perlu dimulakan semula sebelum penerima boleh dalam talian.',
    restartGateway: 'Mulakan semula get laluan',
    restartingGateway: 'Memulakan semula...',
    restartFailed: (detail: string) => `Mula semula get laluan gagal${detail}`,
    enabledRestarting: 'Webhook didayakan; get laluan dimulakan semula...',
    all: '(semua)',
    deliverOnly: 'hantar sahaja',
    createdTitle: 'Langganan dicipta',
    createdSecretHint: 'Salin rahsia sekarang — ia hanya ditunjukkan sekali.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Rahsia (ditunjukkan sekali)',
    done: 'Selesai',
    fieldName: 'Nama',
    fieldNamePlaceholder: 'cth. github-push',
    fieldDescription: 'Penerangan',
    fieldDescriptionPlaceholder: 'Apa yang webhook ini lakukan (pilihan)',
    fieldEvents: 'Acara',
    fieldEventsPlaceholder: 'dipisahkan koma, biarkan kosong untuk semua',
    fieldSkills: 'Kemahiran',
    fieldSkillsPlaceholder: 'nama kemahiran dipisahkan koma (pilihan)',
    fieldDeliver: 'Hantar ke',
    fieldDeliverOnly: 'Hantar muatan sahaja',
    fieldPrompt: 'Gesaan',
    fieldPromptPlaceholder: 'Arahan untuk agen apabila webhook ini dicetuskan (pilihan)',
    nameRequired: 'Nama diperlukan',
    create: 'Cipta',
    creating: 'Mencipta...',
    created: 'Dicipta',
    createFailed: (detail: string) => `Gagal mencipta: ${detail}`,
    copy: 'Salin',
    deliverOptions: {
      log: 'Rekod',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mel',
      github_comment: 'Komen GitHub'
    }
  },
  cron: {
    close: 'Tutup cron',
    title: 'Tugas berjadual',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cari tugas cron...',
    loading: 'Memuatkan tugas cron...',
    states: {
      enabled: 'didayakan',
      scheduled: 'dijadualkan',
      running: 'berjalan',
      paused: 'dijeda',
      disabled: 'dilumpuhkan',
      error: 'ralat',
      completed: 'selesai'
    },
    deliveryLabels: {
      local: 'Desktop ini',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mel'
    },
    scheduleLabels: {
      daily: 'Harian',
      weekdays: 'Hari bekerja',
      weekly: 'Mingguan',
      monthly: 'Bulanan',
      hourly: 'Setiap jam',
      'every-15-minutes': 'Setiap 15 minit',
      custom: 'Tersuai'
    },
    scheduleHints: {
      daily: 'Setiap hari pada 9:00 pagi',
      weekdays: 'Isnin hingga Jumaat pada 9:00 pagi',
      weekly: 'Setiap Isnin pada 9:00 pagi',
      monthly: 'Hari pertama setiap bulan pada 9:00 pagi',
      hourly: 'Pada awal setiap jam',
      'every-15-minutes': 'Setiap 15 minit',
      custom: 'Sintaks cron atau bahasa semula jadi'
    },
    days: {
      '0': 'Ahad',
      '1': 'Isnin',
      '2': 'Selasa',
      '3': 'Rabu',
      '4': 'Khamis',
      '5': 'Jumaat',
      '6': 'Sabtu',
      '7': 'Ahad'
    },
    dayFallback: value => `hari ${value}`,
    everyDayAt: time => `Setiap hari pada ${time}`,
    weekdaysAt: time => `Hari bekerja pada ${time}`,
    everyDayOfWeekAt: (day, time) => `Setiap ${day} pada ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bulanan pada hari ${dayOfMonth} pukul ${time}`,
    topOfHour: 'Pada awal setiap jam',
    everyHourAt: minute => `Setiap jam pada :${minute}`,
    newCron: 'Cron baharu',
    emptyDescNew:
      'Jadualkan prompt untuk dijalankan mengikut ungkapan cron. OpenAmer akan menjalankannya dan menghantar hasil ke destinasi yang anda pilih.',
    emptyDescSearch: 'Cuba carian lebih luas.',
    emptyTitleNew: 'Tiada tugas berjadual lagi',
    emptyTitleSearch: 'Tiada padanan',
    last: 'Terakhir:',
    next: 'Seterusnya:',
    noRuns: 'Tiada jalankan lagi',
    manage: 'Urus',
    showRuns: 'Tunjukkan jalankan',
    hideRuns: 'Sembunyikan jalankan',
    runHistory: 'Sejarah jalankan',
    actionsFor: title => `Tindakan untuk ${title}`,
    actionsTitle: 'Tindakan tugas cron',
    resume: 'Sambung cron',
    pause: 'Jeda cron',
    resumeTitle: 'Sambung',
    pauseTitle: 'Jeda',
    triggerNow: 'Cetusan sekarang',
    edit: 'Sunting cron',
    deleteTitle: 'Padam tugas cron?',
    deleteDescPrefix: 'Ini akan membuang ',
    deleteDescSuffix: ' secara kekal. Ia akan berhenti mencetus serta-merta.',
    deleting: 'Memadam...',
    resumed: 'Cron disambung',
    paused: 'Cron dijeda',
    triggered: 'Cron dicetuskan',
    deleted: 'Cron dipadam',
    created: 'Cron dicipta',
    updated: 'Cron dikemas kini',
    failedLoad: 'Gagal memuatkan tugas cron',
    failedUpdate: 'Gagal mengemas kini tugas cron',
    failedTrigger: 'Gagal mencetuskan tugas cron',
    failedDelete: 'Gagal memadam tugas cron',
    failedSave: 'Gagal menyimpan tugas cron',
    editTitle: 'Edit tugas cron',
    createTitle: 'Tugas cron baharu',
    editDesc: 'Kemas kini jadual, prompt atau sasaran penghantaran. Perubahan terpakai pada jalankan seterusnya.',
    createDesc:
      'Jadualkan prompt untuk berjalan secara automatik. Gunakan sintaks cron atau frasa semula jadi seperti "setiap 15 minit".',
    nameLabel: 'Nama',
    namePlaceholder: 'Taklimat pagi',
    promptLabel: 'Prom',
    promptPlaceholder: 'Ringkaskan bebenang Slack saya yang belum dibaca dan e-mel saya 5 teratas...',
    frequencyLabel: 'Kekerapan',
    deliverLabel: 'Hantar ke',
    deliverNeedsHomeChannel: 'tetapkan saluran rumah dahulu',
    modelLabel: 'Model',
    modelDefault: 'Lalai (model global)',
    customScheduleLabel: 'Jadual tersuai',
    customPlaceholder: '0 9 * * * atau weekdays at 9am',
    customHint: 'Ungkapan cron, atau frasa seperti "every hour" atau "weekdays at 9am".',
    optional: 'Pilihan',
    promptRequired: 'Prompt diperlukan.',
    promptScheduleRequired: 'Prompt dan jadual diperlukan.',
    scheduleRequired: 'Jadual diperlukan.',
    scriptOnlyEditHint: 'Tugas skrip sahaja (tiada prompt AI). Id tugas:',
    saveChanges: 'Simpan perubahan',
    createAction: 'Cipta cron',
    tabs: {
      jobs: 'Tugas',
      blueprints: 'Cetak biru'
    },
    blueprints: {
      tab: 'Cetak biru',
      startFrom: 'Mula dari',
      custom: 'Tersuai',
      subtitle: 'Automasi siap guna',
      dialogDesc: 'Isi butiran dan jadualkannya.',
      scheduleIt: 'Jadualkannya',
      scheduling: 'Menjadualkan...',
      scheduled: 'Cetak biru dijadualkan',
      loading: 'Memuatkan cetak biru...',
      failedLoad: 'Gagal memuatkan cetak biru',
      emptyTitle: 'Tiada cetak biru tersedia',
      emptyDesc: 'Tiada cetak biru automasi tersedia pada bahagian belakang ini.'
    },
    runOk: 'Baik',
    runFailed: 'Gagal'
  },
  artifacts: {
    search: 'Cari artifak...',
    refresh: 'Muat semula artifak',
    refreshing: 'Memuat semula artifak',
    indexing: 'Mengindeks artifak sesi terkini',
    tabAll: 'Semua',
    tabImages: 'Imej',
    tabFiles: 'Fail',
    tabLinks: 'Pautan',
    noArtifactsTitle: 'Tiada artifak ditemui',
    noArtifactsDesc: 'Imej dan output fail yang dijana akan muncul di sini apabila sesi menghasilkannya.',
    failedLoad: 'Artifak gagal dimuatkan',
    openFailed: 'Buka gagal',
    itemsImage: 'imej',
    itemsLink: 'pautan',
    itemsFile: 'fail',
    itemsGeneric: 'item',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} daripada ${total}`,
    goToPage: (itemLabel, page) => `Pergi ke ${itemLabel} halaman ${page}`,
    colTitleLink: 'Tajuk pautan',
    colTitleFile: 'Nama',
    colTitleDefault: 'Tajuk / nama',
    colLocationLink: 'URL',
    colLocationFile: 'Laluan',
    colLocationDefault: 'Lokasi',
    colSession: 'Sesi',
    kindImage: 'imej',
    kindFile: 'fail',
    kindLink: 'pautan',
    chat: 'Sembang',
    copyUrl: 'Salin URL',
    copyPath: 'Salin laluan'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesi baharu',
      skills: 'Keupayaan',
      messaging: 'Pemesejan',
      artifacts: 'Artifak'
    },
    searchAria: 'Cari sesi',
    searchPlaceholder: 'Cari sesi…',
    clearSearch: 'Kosongkan carian',
    noMatch: query => `Tiada sesi sepadan dengan “${query}”.`,
    results: 'Hasil',
    pinned: 'Dipin',
    sessions: 'Sesi',
    cronJobs: 'Tugas cron',
    groupAriaGrouped: 'Tunjukkan sesi sebagai satu senarai',
    groupAriaUngrouped: 'Kumpulkan sesi mengikut ruang kerja',
    showProjects: 'Tunjukkan projek',
    showSessions: 'Tunjukkan sesi',
    groupTitleGrouped: 'Nyahkumpul sesi',
    groupTitleUngrouped: 'Kumpulkan mengikut ruang kerja',
    allPinned: 'Semua di sini dipin. Nyahpin sembang untuk menunjukkannya dalam terkini.',
    shiftClickHint: 'Shift-klik sembang untuk pin',
    noWorkspace: 'Tiada ruang kerja',
    noProject: 'Tiada projek',
    projectEmpty: 'Tiada sesi lagi',
    noSessions: 'Tiada sesi lagi',
    projects: {
      sectionLabel: 'Projek',
      newButton: 'Projek baharu',
      createTitle: 'Projek baharu',
      createDesc: 'Namakan ruang kerja dan tambah satu atau lebih folder.',
      renameTitle: 'Namakan semula projek',
      addFolderTitle: 'Tambah folder',
      namePlaceholder: 'cth. Skunkworks',
      foldersLabel: 'Folder',
      ideaLabel: 'Gagasan',
      ideaPlaceholder: 'Apa projek ini tentang? (disimpan ke IDEA.md)',
      ideaGenerate: 'Jana idea',
      ideaGenerating: 'Menjana…',
      ideaShuffle: 'Kocok templat',
      noFolders: 'Tiada folder ditambah lagi.',
      addFolder: 'Tambah folder',
      primaryBadge: 'utama',
      removeFolder: 'Buang',
      create: 'Cipta',
      menu: 'Tindakan projek',
      menuRename: 'Namakan semula',
      menuAppearance: 'Penampilan',
      noColor: 'Tiada warna',
      menuAddFolder: 'Tambah folder',
      menuSetActive: 'Tetapkan aktif',
      menuDelete: 'Padam',
      reveal: 'Tunjukkan dalam folder',
      copyPath: 'Salin laluan',
      removeFromSidebar: 'Sembunyikan dari bar sisi',
      createFailed: 'Tidak dapat mencipta projek',
      staleBackend:
        'Kemas kini bahagian belakang OpenAmer untuk mencipta projek — bahagian belakang anda lebih lama daripada aplikasi desktop ini (Tetapan → Kemas kini → Bahagian belakang).',
      deleteConfirm:
        'Ini membuang projek tersimpan dari OpenAmer. Fail, repo git dan pokok kerja kekal tidak disentuh.',
      startWork: 'Pokok kerja baharu',
      newWorktreeTitle: 'Pokok kerja baharu',
      newWorktreeDesc: 'Namakan cawangan untuk pokok kerja ini.',
      branchPlaceholder: 'cth. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Cari cawangan…',
      baseBranchNone: 'Tiada cawangan ditemui',
      startWorkFailed: 'Tidak dapat mencipta pokok kerja',
      convertBranch: 'Tukar cawangan…',
      convertBranchTitle: 'Tukar cawangan',
      convertBranchDesc: 'Buka cawangan yang telah diambil, atau cipta pokok kerja untuk cawangan bebas.',
      convertBranchPlaceholder: 'Cari cawangan…',
      convertBranchInstead: 'Tukar cawangan sedia ada',
      branchOpenExisting: 'buka',
      branchSwitchHome: 'tukar rumah',
      branchCreateWorktree: 'pokok kerja baharu',
      branchesLoading: 'Memuatkan cawangan…',
      noBranches: 'Tiada cawangan ditemui',
      removeWorktree: 'Buang pokok kerja',
      removeWorktreeFailed: 'Tidak dapat membuang pokok kerja (perubahan tidak dikomit?)',
      removeWorktreeConfirm:
        'Buang dari git (memadam direktori pokok kerja; cawangan kekal), atau hanya sembunyikan lorong dari bar sisi dan biarkan pokok kerja pada cakera.',
      removeWorktreeDirty:
        'Pokok kerja ini mempunyai perubahan tidak dikomit. Buang secara paksa (membuang perubahan itu), atau hanya sembunyikan lorong dan kekalkannya pada cakera.',
      forceRemove: 'Buang secara paksa',
      enter: label => `Buka ${label}`,
      reorder: label => `Susun semula ${label}`,
      toggle: label => `Togol sesi ${label}`,
      back: 'Semua projek'
    },
    newSessionIn: label => `Sesi baharu dalam ${label}`,
    showMoreIn: (count, label) => `Tunjukkan ${count} lagi dalam ${label}`,
    loading: 'Memuatkan…',
    loadMore: 'Muat lagi',
    loadCount: step => `Muat ${step} lagi`,
    row: {
      pin: 'Semat',
      unpin: 'Nyahpin',
      copyId: 'Salin ID',
      export: 'Eksport',
      branchFrom: 'Cawangan',
      rename: 'Namakan semula',
      archive: 'Arkib',
      newWindow: 'Tetingkap baharu',
      hideTabBar: 'Sembunyikan bar tab',
      openInNewTab: 'Buka dalam tab baharu',
      openInSplit: 'Buka berpecah',
      copyIdFailed: 'Tidak dapat menyalin ID sesi',
      actionsFor: title => `Tindakan untuk ${title}`,
      sessionActions: 'Tindakan sesi',
      sessionRunning: 'Sesi berjalan',
      needsInput: 'Perlukan input anda',
      waitingForAnswer: 'Menunggu jawapan anda',
      finishedUnread: 'Selesai — belum dibaca',
      backgroundRunning: 'Tugas latar belakang berjalan',
      handoffOrigin: platform => `Diserahkan daripada ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      renamed: 'Dinamakan semula',
      renameFailed: 'Namakan semula gagal',
      renameTitle: 'Namakan semula sesi',
      renameDesc: 'Beri sembang ini tajuk yang mudah diingat. Biarkan kosong untuk mengosongkan.',
      untitledPlaceholder: 'Sesi tanpa tajuk',
      untitledChat: id => `Sembang ${id}`,
      ageNow: 'sekarang',
      ageDay: 'h',
      ageHour: 'j',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Awal hari ini',
      yesterday: 'Semalam',
      thisWeek: 'Awal minggu ini',
      lastWeek: 'Minggu lepas',
      thisMonth: 'Awal bulan ini'
    }
  },
  composer: {
    message: 'Mesej',
    wakingProfile: profile => `Menyedarkan ${profile}…`,
    placeholderStarting: 'Memulakan OpenAmer...',
    placeholderReconnecting: 'Menyambung semula ke OpenAmer…',
    placeholderFollowUp: 'Hantar susulan',
    newSessionPlaceholders: [
      'Apa yang kita bina?',
      'Beri OpenAmer satu tugas',
      'Apa dalam fikiran anda?',
      'Terangkan apa yang anda perlukan',
      'Apa yang patut kita tangani?',
      'Tanya apa sahaja',
      'Mulakan dengan matlamat'
    ],
    followUpPlaceholders: [
      'Hantar susulan',
      'Tambah lebih konteks',
      'Perhalusi permintaan',
      'Apa seterusnya?',
      'Teruskan',
      'Dorong lebih jauh',
      'Laras atau teruskan'
    ],
    startVoice: 'Mula perbualan suara',
    queueMessage: 'Bariskan mesej',
    steer: 'Pandu jalankan semasa',
    stop: 'Henti',
    send: 'Hantar',
    speaking: 'Bercakap',
    transcribing: 'Mentranskripsi',
    thinking: 'Berfikir',
    muted: 'Dinyahbunyi',
    listening: 'Mendengar',
    muteMic: 'Bunyikan mikrofon',
    unmuteMic: 'Buka senyap mikrofon',
    stopListening: 'Henti mendengar dan hantar',
    stopShort: 'Henti',
    endConversation: 'Tamatkan perbualan suara',
    endShort: 'Tamat',
    stopDictation: 'Henti dikte',
    transcribingDictation: 'Mentranskripsi dikte',
    voiceDictation: 'Dikte suara',
    speakReplies: 'Baca balasan dengan kuat',
    stopSpeakingReplies: 'Henti membaca balasan dengan kuat',
    lookupLoading: 'Mencari…',
    lookupNoMatches: 'Tiada padanan.',
    lookupTry: 'Cuba',
    lookupOr: 'atau',
    commonCommands: 'Arahan biasa',
    hotkeys: 'Kekunci pintas',
    helpFooter: 'membuka panel penuh · backspace menutup',
    commandDescs: {
      '/help': 'senarai penuh arahan + kekunci pintas',
      '/clear': 'mula sesi baharu',
      '/resume': 'sambung sesi terdahulu',
      '/details': 'kawal tahap butiran transkrip',
      '/copy': 'salin pilihan atau mesej pembantu terakhir',
      '/quit': 'keluar openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'rujuk fail, folder, url, git',
      'composer.slash': 'palet arahan slash',
      'composer.help': 'bantuan pantas ini (padam untuk menutup)',
      'composer.sendNewline': 'hantar · Shift+Enter untuk baris baharu',
      'composer.sendQueued': 'hantar giliran seterusnya dalam baris',
      'keybinds.openPanel': 'semua pintasan papan kekunci',
      'composer.cancel': 'tutup popover · batalkan jalankan',
      'composer.history': 'kitar popover / sejarah'
    },
    attachUrlTitle: 'Lampirkan URL',
    attachUrlDesc: 'OpenAmer akan mengambil halaman itu dan memasukkannya sebagai konteks untuk giliran ini.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Sertakan URL penuh, cth. ',
    attach: 'Lampirkan',
    queued: count => `${count} Dalam baris`,
    queuedPaused: count => `${count} Dalam baris — dijeda`,
    attachmentOnly: 'Giliran lampiran sahaja',
    emptyTurn: 'Giliran kosong',
    attachments: count => `${count} lampiran${count === 1 ? '' : 's'}`,
    editingInComposer: 'Mengedit dalam penggubah',
    editingQueuedInComposer: 'Mengedit giliran dalam baris di penggubah',
    queueEdit: 'Sunting',
    queueSendNext: 'Seterusnya',
    queueSend: 'Hantar',
    queueDelete: 'Padam',
    queueResume: 'Sambung',
    queueResumeTip: 'Dijeda oleh Henti — sambung menghantar giliran dalam baris',
    queueStuckTitle: 'Mesej dalam baris tidak dihantar',
    queueStuckBody: 'Satu giliran dalam baris terus gagal dihantar. Ia masih dalam baris — cuba hantar semula.',
    previewUnavailable: 'Pratonton tidak tersedia',
    previewLabel: label => `Pratonton ${label}`,
    couldNotPreview: label => `Tidak dapat mempratonton ${label}`,
    removeAttachment: label => `Buang ${label}`,
    dictating: 'Mendikte',
    preparingAudio: 'Menyediakan audio',
    speakingResponse: 'Membaca balasan',
    readingAloud: 'Membaca dengan kuat',
    themeSuggestions: 'Cadangan tema desktop',
    noMatchingThemes: 'Tiada tema sepadan.',
    themeTryPre: 'Cuba ',
    themeTryPost: '.',
    attachLabel: 'Lampirkan',
    files: 'Fail…',
    folder: 'Fail…',
    images: 'Imej…',
    pasteImage: 'Tampal imej',
    url: 'URL…',
    promptSnippets: 'Coretan prompt…',
    tipPre: 'Petua: taip ',
    tipPost: ' untuk merujuk fail sebaris.',
    snippetsTitle: 'Coretan prompt',
    snippetsDesc: 'Pilih prompt permulaan untuk dimasukkan ke dalam penggubah.',
    dropFiles: 'Lepaskan fail untuk dilampirkan',
    dropSession: 'Lepaskan untuk memautkan sembang ini',
    snippets: {
      codeReview: {
        label: 'Semakan kod',
        description: 'Audit perubahan semasa untuk regresi, kes tepi yang tercicir dan ujian yang hilang.',
        text: 'Sila semak ini untuk pepijat, regresi dan ujian yang hilang.'
      },
      implementationPlan: {
        label: 'Pelan pelaksanaan',
        description: 'Gariskan pendekatan sebelum menyentuh kod supaya diff kekal fokus.',
        text: 'Sila buat pelan pelaksanaan yang padat sebelum mengubah kod.'
      },
      explainThis: {
        label: 'Terangkan ini',
        description: 'Terangkan cara kod yang dipilih berfungsi dan pautkan ke fail utama.',
        text: 'Sila terangkan cara ini berfungsi dan tunjukkan fail utama.'
      }
    },
    promptLab: {
      title: 'Makmal prompt',
      description: 'Cari, imbas mengikut topik, atau simpan prompt anda sendiri.',
      searchPlaceholder: 'Cari prompt',
      saved: 'Prompt disimpan',
      savedEmpty: 'Belum ada prompt disimpan',
      topicsTitle: 'Topik',
      showLess: 'Tunjuk kurang',
      showMore: 'Tunjuk lagi',
      filterAll: 'Semua',
      filterCore: 'OpenAmer',
      filterOwn: 'Milik saya',
      empty: 'Tiada prompt sepadan',
      emptyHint: 'Pilih topik lain atau kosongkan carian.',
      newPrompt: 'Prompt baharu',
      newPromptTitle: 'Tajuk',
      newPromptBody: 'Teks prompt dengan [placeholder]',
      savePrompt: 'Simpan prompt',
      cancelPrompt: 'Batal',
      bookmark: 'Tanda buku prompt',
      unsavePrompt: 'Buang tanda buku',
      removePrompt: 'Padam prompt',
      suggestedByCore: 'Dicadangkan oleh OpenAmer',
      createdByYou: 'Dicipta oleh anda',
      insertHint: 'pada prompt memasukkannya ke dalam komposer',
      topics: {
        analyze: 'Analisis',
        ask: 'Tanya',
        assist: 'Bantu',
        followUp: 'Susulan',
        code: 'Kod',
        create: 'Cipta',
        edit: 'Sunting',
        learn: 'Belajar',
        optimize: 'Optimumkan',
        personalize: 'Peribadikan',
        prepare: 'Sediakan',
        troubleshoot: 'Atasi masalah'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bandingkan analisis berbantukan AI dengan analisis manual untuk [purpose]: kekuatan, titik buta, dan kaedah mana yang menang untuk kes yang mana.',
          title: 'Bandingkan AI dengan analisis manual'
        },
        'compare-options': {
          body: 'Senaraikan kebaikan dan keburukan [Option A] dan [Option B] untuk [project] berdasarkan kriteria yang sama, kemudian syorkan satu berserta sebabnya.',
          title: 'Timbang pilihan A dan B'
        },
        'compare-history': {
          body: 'Bandingkan prestasi [projects or approaches] sepanjang [time range] dan petik pengajaran yang masih relevan.',
          title: 'Bandingkan prestasi lalu'
        },
        'summarize-differences': {
          body: 'Ringkaskan perbezaan utama antara [tool 1] dan [tool 2] untuk [use case] dalam jadual: keupayaan, kos, usaha, risiko.',
          title: 'Ringkaskan perbezaan alat'
        },
        'root-cause': {
          body: 'Analisis [symptom] dan pisahkan punca utama daripada kesan sampingan. Bagi setiap hipotesis, namakan semakan yang akan membuktikannya salah.',
          title: 'Pisahkan punca daripada gejala'
        },
        'measure-claim': {
          body: 'Dakwaan saya ialah [claim]. Takrifkan pengukuran tepat yang akan membuktikan atau menyangkalnya, kemudian jalankannya dan laporkan nombor itu.',
          title: 'Tukar dakwaan kepada pengukuran'
        },
        'clarify-scope': {
          body: 'Sebelum anda melaksanakan [task], tanya saya lima soalan yang jawapannya paling banyak mengubah reka bentuk.',
          title: 'Jelaskan sebelum membina'
        },
        'challenge-assumptions': {
          body: 'Senaraikan setiap andaian yang dibuat oleh pelan ini tentang [area]. Tandakan yang sudah disahkan dan yang masih tekaan.',
          title: 'Dedahkan andaian tersembunyi'
        },
        'whats-missing': {
          body: 'Apa yang masih kurang di sini untuk menganggap [goal] selesai? Nyatakan jurang dalam bukti, ujian, dokumen dan pengendalian ralat secara berasingan.',
          title: 'Apa yang masih kurang'
        },
        'decision-record': {
          body: 'Tulis rekod keputusan ringkas untuk [decision]: konteks, pilihan yang dipertimbangkan, keputusan, akibat, dan apa yang akan membatalkannya.',
          title: 'Tulis rekod keputusan'
        },
        'second-opinion': {
          body: 'Bertindak sebagai penyemak skeptikal terhadap [plan or code]. Di mana anda berani bertaruh ia akan mula rosak, dan apakah langkah pencegahan paling murah untuk itu?',
          title: 'Dapatkan pendapat kedua'
        },
        'plan-my-day': {
          body: 'Susun kerja terbuka dalam projek ini mengikut impak dan pilih tiga perkara yang patut saya buat hari ini, dengan sebab bagi setiap satu.',
          title: 'Rancang hari saya'
        },
        'summarize-thread': {
          body: 'Ringkaskan perbualan ini: keputusan yang dibuat, soalan terbuka, dan apa yang berlaku seterusnya. Kekalkan di bawah 150 patah perkataan.',
          title: 'Ringkaskan urutan ini'
        },
        'draft-reply': {
          body: 'Draf balasan kepada [message] dengan gaya saya: pendek, faktual, tanpa pengisi. Namakan satu perkara yang saya masih perlukan daripada mereka.',
          title: 'Draf balasan'
        },
        checklist: {
          body: 'Tukar [goal] kepada senarai semak tersusun dengan langkah pengesahan bagi setiap item, supaya tiada apa boleh ditanda selesai tanpa bukti.',
          title: 'Tukar ini kepada senarai semak'
        },
        'meeting-notes': {
          body: 'Tukar nota ini kepada item tindakan dengan pemilik dan langkah seterusnya, kemudian senaraikan apa yang masih belum diputuskan.',
          title: 'Nota kepada tindakan'
        },
        'resume-work': {
          body: 'Baca keadaan semasa projek ini dan beritahu saya dengan tepat di mana kami berhenti, apa yang telah disahkan, dan satu langkah seterusnya.',
          title: 'Sambung dari tempat kami berhenti'
        },
        'find-open-todos': {
          body: 'Cari dalam projek ini untuk TODO, FIXME dan laluan kod separuh siap, kemudian susun mengikut risiko jika dibiarkan.',
          title: 'Cari perkara yang belum selesai'
        },
        'recap-session': {
          body: 'Imbas semula sesi terakhir tentang [topic]: apa yang berubah pada cakera, apa yang hanya didakwa, dan apa yang masih memerlukan bukti.',
          title: 'Imbas semula sesi terakhir'
        },
        'catch-up-changes': {
          body: 'Tunjukkan apa yang berubah dalam repositori ini sejak [date or commit] dan asingkan perubahan tingkah laku daripada refaktor dan pemformatan.',
          title: 'Ikuti perubahan terkini'
        },
        'restore-context': {
          body: 'Bina semula konteks saya untuk [task] daripada repo dan nota: apa fungsinya, cara ia diuji, dan di mana ia biasanya rosak.',
          title: 'Pulihkan konteks saya'
        },
        'code-review': {
          body: 'Semak perubahan semasa untuk regresi, kes tepi yang tercicir dan ujian yang hilang. Laporkan penemuan mengikut keterukan, dengan fail dan baris.',
          title: 'Semakan kod'
        },
        'implementation-plan': {
          body: 'Tulis pelan pelaksanaan ringkas sebelum menyentuh kod: fail, urutan perubahan, risiko, dan cara setiap langkah disahkan.',
          title: 'Pelan pelaksanaan'
        },
        'explain-this': {
          body: 'Jelaskan cara ini berfungsi dan tunjukkan fail utama: titik masuk, aliran data, dan bahagian yang tidak ketara.',
          title: 'Jelaskan kod ini'
        },
        'write-tests': {
          body: 'Tulis ujian yang hilang untuk perubahan ini, termasuk satu yang gagal sebelum pembetulan. Jalankannya dan tunjukkan output.',
          title: 'Tulis ujian yang hilang'
        },
        'find-bug': {
          body: 'Cari sebab [symptom] berlaku. Bentuk satu hipotesis pada satu masa, buktikan atau tolak dengan ukuran, dan hanya kemudian ubah kod.',
          title: 'Cari pepijat'
        },
        'tighten-diff': {
          body: 'Kecilkan perubahan ini kepada diff terkecil yang menyelesaikan masalah. Senaraikan apa yang akan ditinggalkan dan mengapa.',
          title: 'Kekalkan diff kecil'
        },
        'scaffold-feature': {
          body: 'Bina rangka [feature] dari hujung ke hujung: model data, titik masuk, ujian dan dokumen. Namakan setiap fail yang anda cipta.',
          title: 'Bina rangka ciri'
        },
        'write-readme': {
          body: 'Tulis README untuk projek ini: apa fungsinya, cara menjalankannya, cara mengesahkan ia berfungsi, dan had yang diketahui.',
          title: 'Tulis README'
        },
        'api-endpoint': {
          body: 'Tambah endpoint untuk [resource]: laluan, pengesahan, kes ralat dan satu ujian bagi setiap kes. Ikut corak sedia ada.',
          title: 'Tambah endpoint'
        },
        'ui-component': {
          body: 'Bina [component] dengan primitif sedia ada: keadaan memuat, kosong, ralat dan penuh, serta akses papan kekunci.',
          title: 'Bina komponen UI'
        },
        'sample-data': {
          body: 'Jana data contoh realistik untuk [entity]: 20 baris yang mendedahkan kes tepi yang perlu ditangani UI.',
          title: 'Jana data contoh'
        },
        'rename-across': {
          body: 'Tukar nama [old name] kepada [new name] di semua tempat ia digunakan, termasuk ujian, dokumen dan konfigurasi. Tunjukkan senarai sebelum menyunting.',
          title: 'Tukar nama merentas pangkalan kod'
        },
        'extract-function': {
          body: 'Ekstrak [block] menjadi fungsi bernama dengan ujian. Kekalkan tingkah laku yang sama dan nyatakan sebab nama itu tepat.',
          title: 'Ekstrak fungsi'
        },
        'migrate-api': {
          body: 'Migrasikan [call site] ke [new API]. Senaraikan setiap perbezaan tingkah laku dan uji setiap satunya.',
          title: 'Migrasi ke API baharu'
        },
        'update-deps': {
          body: 'Kemas kini [dependency] ke versi serasi terbaharu, jalankan pemeriksaan, dan laporkan apa yang rosak berserta diff yang membaikinya.',
          title: 'Kemas kini kebergantungan'
        },
        'format-pass': {
          body: 'Jalankan pemformat pada [path] sebagai komit berasingan supaya perubahan sebenar seterusnya mudah dibaca. Buktikan diff itu hanya pemformatan.',
          title: 'Pemformatan sahaja'
        },
        'tour-codebase': {
          body: 'Beri saya lawatan bacaan pangkalan kod ini: lima fail yang paling banyak menerangkannya, dalam urutan yang betul, dengan satu ayat setiap satu.',
          title: 'Lawat pangkalan kod'
        },
        'teach-concept': {
          body: 'Ajarkan saya [concept] bermula daripada apa yang saya sudah tahu tentang [related thing], dengan satu contoh yang diselesaikan dan satu perangkap.',
          title: 'Ajarkan saya konsep itu'
        },
        'trace-dataflow': {
          body: 'Jejaki [value] dari tempat ia masuk ke sistem hingga tempat ia disimpan dan dipaparkan. Namakan setiap langkah mengikut fail dan fungsi.',
          title: 'Jejaki aliran data'
        },
        'quiz-me': {
          body: 'Uji saya tentang [topic] dengan lima soalan yang semakin sukar, kemudian terangkan soalan yang saya terlepas.',
          title: 'Uji saya'
        },
        'reading-list': {
          body: 'Beri saya senarai bacaan pendek tentang [topic]: sumber utama dahulu, untuk setiap satu apa yang dijawabnya dan apa yang tidak.',
          title: 'Susun senarai bacaan'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] dan namakan tiga kos teratas dengan nombor. Jangan ubah apa-apa sehingga ukuran diulang.',
          title: 'Profil laluan panas'
        },
        'reduce-tokens': {
          body: 'Potong kos token [prompt or request] sebanyak separuh tanpa kehilangan bahagian yang mengubah jawapan. Tunjukkan sebelum dan selepas.',
          title: 'Kurangkan kos token'
        },
        'cache-plan': {
          body: 'Reka bentuk cache untuk [call]: kunci, invalidasi, risiko basi dan ujian yang membuktikan bacaan basi tidak boleh berlaku.',
          title: 'Tambah cache'
        },
        'query-tuning': {
          body: 'Jadikan [query] lebih pantas dan tunjukkan pelan sebelum dan selepas. Jika pelan tidak berubah, nyatakan dan berhenti.',
          title: 'Tukar suai query'
        },
        'bundle-size': {
          body: 'Terangkan apa yang menyebabkan [bundle] membesar sebanyak [size] dan buang tanpa mengubah kelakuan. Buktikan perbezaan saiz.',
          title: 'Kecilkan bundle'
        },
        'set-tone': {
          body: 'Mulai sekarang jawab dalam [tone, e.g. blunt and short]. Kekalkan kod dan commit dalam bahasa Inggeris.',
          title: 'Tetapkan nada'
        },
        'set-format': {
          body: 'Jawab dengan hasil dahulu, kemudian maksimum tiga baris sokongan. Tiada preamble, tiada ringkasan di akhir.',
          title: 'Tetapkan format jawapan'
        },
        'define-boundaries': {
          body: 'Ingat peraturan ini untuk projek ini: sentiasa [do this], jangan pernah [do that]. Guna tanpa bertanya lagi.',
          title: 'Tentukan apa yang perlu dan tidak perlu dilakukan'
        },
        'remember-context': {
          body: 'Simpan ini sebagai konteks kekal: [fact]. Guna dalam sesi akan datang tanpa bertanya.',
          title: 'Ingat konteks ini'
        },
        'explain-my-style': {
          body: 'Baca mesej terakhir saya dan terangkan gaya kerja saya dalam lima mata, kemudian beritahu apa yang perlu saya ubah untuk menyesuaikannya.',
          title: 'Baca gaya saya'
        },
        'release-checklist': {
          body: 'Tulis senarai semak keluaran untuk [version]: apa yang disahkan, apa yang dikeluarkan, apa yang diumumkan, dan pencetus rollback.',
          title: 'Senarai semak keluaran'
        },
        'migration-plan': {
          body: 'Tulis pelan migrasi untuk [change]: urutan langkah, apa yang boleh dijalankan dua kali dengan selamat, dan cara mengesahkan setiap peringkat.',
          title: 'Pelan migrasi'
        },
        'test-plan': {
          body: 'Tulis pelan ujian untuk [feature]: kes yang penting, satu ujian setiap satu, dan yang mana anda akan tulis dahulu.',
          title: 'Pelan ujian'
        },
        'risk-register': {
          body: 'Senaraikan risiko [plan] dengan kebolehannya, impak dan isyarat awal termurah bagi setiap satu.',
          title: 'Daftar risiko'
        },
        'rollback-plan': {
          body: 'Tulis pelan rollback untuk [change]: langkah tepat untuk kembali, data yang mesti dikekalkan, dan cara membuktikan rollback berjaya.',
          title: 'Pelan rollback'
        },
        'debug-repro': {
          body: 'Bina reproduksi terkecil bagi [bug] dan tunjukkan ia gagal. Tiada pembaikan sebelum reproduksi itu boleh dipercayai.',
          title: 'Bina reproduksi'
        },
        'read-stacktrace': {
          body: 'Baca jejak tindanan ini, namakan bingkai pertama milik kita, dan nyatakan keadaan kod pada titik itu.',
          title: 'Baca jejak tindanan'
        },
        'flaky-test': {
          body: 'Ketahui mengapa [test] tidak stabil: adakah ia masa, keadaan dikongsi atau persekitaran? Laporkan bukti, kemudian betulkan puncanya.',
          title: 'Kendalikan ujian tidak stabil'
        },
        'env-diff': {
          body: 'Bandingkan persekitaran tempat [thing] berfungsi dengan tempat ia gagal: versi, laluan, pemboleh ubah persekitaran, kebenaran.',
          title: 'Bandingkan persekitaran'
        },
        'recover-state': {
          body: 'Keadaan ini rosak: [symptom]. Tentukan apa yang masih utuh, sandarkannya, kemudian baiki dengan satu langkah yang boleh disahkan pada satu masa.',
          title: 'Pulihkan keadaan rosak'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agen',
    background: count => `${count} Latar belakang`,
    subagents: count => `${count} Sub-ejen${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tugas ${done}/${total}`,
    running: 'Berjalan',
    stop: 'Henti',
    dismiss: 'Buang',
    exit: code => `keluar ${code}`,
    coding: {
      title: 'Pokok kerja',
      noBranch: 'Tiada cawangan',
      detached: 'terpisah',
      clean: 'Bersih',
      changed: count => `${count} diubah`,
      ahead: count => `${count} mendahului`,
      behind: count => `${count} di belakang`,
      review: 'Semakan',
      close: 'Tutup',
      openChanges: 'Buka Perubahan',
      openFile: 'Buka Fail',
      stage: 'Sediakan',
      unstage: 'Nyahsedia',
      stageAll: 'Sediakan semua',
      viewAsTree: 'Lihat sebagai pokok',
      viewAsList: 'Lihat sebagai senarai',
      revert: 'Balikkan',
      revertAll: 'Balikkan semua',
      revertConfirm: 'Buang perubahan pada fail ini dan pulihkannya ke keadaan dikomit? Ini tidak boleh dibatalkan.',
      revertAllConfirm: 'Buang setiap perubahan dan pulihkan fail ke keadaan dikomit? Ini tidak boleh dibatalkan.',
      staged: 'Disediakan',
      noChanges: 'Tiada perubahan',
      notRepo: 'Bukan repositori git',
      noDiff: 'Tiada diff untuk ditunjukkan',
      scopeUncommitted: 'Tidak dikomit',
      scopeBranch: 'Cawangan',
      scopeLastTurn: 'Giliran lepas',
      commit: 'Komit',
      commitAndPush: 'Komit & Tolak',
      commitPlaceholder: 'Mesej (⌘↵ untuk komit)',
      generateCommitMessage: 'Jana mesej komit',
      stopGenerating: 'Henti menjana',
      createPr: 'Cipta PR',
      openPr: 'Buka PR',
      ghMissing: 'Pasang GitHub CLI (gh) dan daftar masuk untuk membuka PR',
      agentShip: 'Minta OpenAmer membuka PR',
      agentShipPrompt:
        'Semak perubahan semasa, komit dengan mesej conventional-commit yang jelas, tolak cawangan dan buka pull request.',
      newBranch: 'Cawangan baharu',
      branchOffFrom: base => `Cawangan baharu daripada ${base}`,
      switchTo: branch => `Tukar ke ${branch}`,
      switchFailed: branch => `Tidak dapat menukar ke ${branch}`,
      worktrees: 'Pokok kerja'
    }
  },
  updates: {
    stages: {
      idle: 'Bersiap…',
      prepare: 'Bersiap…',
      fetch: 'Memuat turun…',
      pull: 'Hampir siap…',
      pydeps: 'Menyelesaikan…',
      update: 'Mengemas kini OpenAmer…',
      rebuild: 'Membina semula aplikasi desktop…',
      restart: 'Memulakan semula OpenAmer…',
      done: 'Kemas kini selesai',
      manual: 'Kemas kini dari terminal anda',
      guiSkew: 'Kemas kini aplikasi desktop',
      error: 'Kemas kini dijeda'
    },
    checking: 'Mencari kemas kini…',
    checkFailedTitle: 'Tidak dapat menyemak kemas kini',
    tryAgain: 'Cuba lagi',
    notAvailableTitle: 'Kemas kini tidak tersedia',
    unsupportedMessage: 'Versi OpenAmer ini tidak boleh mengemas kini dirinya dari dalam aplikasi.',
    connectionRetry: 'Semak sambungan anda dan cuba lagi.',
    latestBody: 'Anda menggunakan versi terkini.',
    latestBodyBackend: 'Bahagian belakang menggunakan versi terkini.',
    allSetTitle: 'Semuanya sedia',
    availableTitle: 'Kemas kini baharu tersedia',
    availableBody: 'Versi baharu OpenAmer sedia untuk dipasang.',
    availableTitleBackend: 'Kemas kini bahagian belakang tersedia',
    availableBodyBackend: 'Versi lebih baharu bahagian belakang OpenAmer yang bersambung sedia untuk dipasang.',
    availableBodyNoChangelog: 'Versi lebih baharu sedia. Nota keluaran tidak tersedia untuk jenis pemasangan ini.',
    updateNow: 'Kemas kini sekarang',
    maybeLater: 'Mungkin nanti',
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} lagi disertakan.`,
    manualTitle: 'Kemas kini dari terminal anda',
    manualBody:
      'Anda memasang OpenAmer dari baris arahan, jadi kemas kini juga berjalan di sana. Tampal ini ke terminal anda:',
    manualPickedUp: 'OpenAmer akan mengambil versi baharu pada pelancaran seterusnya.',
    guiSkewTitle: 'Kemas kini aplikasi desktop',
    guiSkewBody:
      'Bahagian belakang telah dikemas kini, tetapi pakej aplikasi desktop ini tidak berubah. Kemas kini atau pasang semula aplikasi desktop OpenAmer (AppImage / .deb / .rpm anda) untuk memadankan.',
    copy: 'Salin',
    copied: 'Disalin',
    done: 'Selesai',
    applyingBody:
      'Pengemas kini OpenAmer mengambil alih dalam tetingkapnya sendiri dan membuka semula OpenAmer secara automatik apabila selesai. Jangan buka semula OpenAmer sendiri semasa ia mengemas kini.',
    applyingBodyBackend:
      'Bahagian belakang jauh sedang menggunakan kemas kini dan akan dimulakan semula. OpenAmer menyambung semula secara automatik apabila ia kembali.',
    applyingClose: 'Tetingkap ini akan ditutup semasa kemas kini berjalan, kemudian OpenAmer terbuka sendiri.',
    errorTitle: 'Kemas kini tidak selesai',
    errorBody: 'Jangan risau — tiada apa hilang. Anda boleh cuba lagi sekarang.',
    notNow: 'Bukan sekarang',
    applyStatus: {
      preparing: 'Mengemas kini bahagian belakang…',
      pulling: 'Bahagian belakang mengemas kini…',
      restarting: 'Bahagian belakang dimulakan semula untuk memuatkan kemas kini…',
      notAvailable: 'Kemas kini tidak tersedia untuk bahagian belakang ini.',
      failed: 'Kemas kini bahagian belakang gagal.',
      noReturn:
        'Bahagian belakang tidak kembali dalam talian. Kemas kini mungkin tidak selesai — semak hos bahagian belakang.'
    },
    appErrors: {
      updateLocked:
        'Kemas kini dibatalkan: tetingkap OpenAmer lain atau terminal yang menjalankan openamer memegang pemasangan ini. Tutupnya dan cuba lagi.',
      updateFailed: 'Kemas kini tidak selesai. Jangan risau — tiada apa hilang. Anda boleh cuba lagi sekarang.'
    }
  },
  install: {
    stageStates: {
      pending: 'Menunggu',
      running: 'Memasang',
      succeeded: 'Selesai',
      skipped: 'Dilangkau',
      failed: 'Gagal'
    },
    oneTimeTitle: 'OpenAmer memerlukan pemasangan sekali',
    unsupportedDesc: platform =>
      `Pemasangan automatik pada pelancaran pertama belum tersedia pada ${platform}. Buka Terminal dan jalankan arahan di bawah, kemudian lancarkan semula aplikasi ini. Pelancaran seterusnya akan melangkau langkah ini.`,
    installCommand: 'Arahan pemasangan',
    copyCommand: 'Salin arahan',
    viewDocs: 'Lihat dokumen pemasangan',
    installTo: 'Akan memasang ke',
    retryAfterRun: 'Saya sudah menjalankannya -- cuba lagi',
    setupChoiceTitle: 'Sediakan OpenAmer Desktop',
    setupChoiceDesc:
      'Sambungkan aplikasi ini ke get laluan OpenAmer yang anda sudah jalankan, atau pasang OpenAmer secara setempat pada komputer ini.',
    connectExistingTitle: 'Sambung ke OpenAmer sedia ada',
    connectExistingShort: 'Sambung yang sedia ada',
    connectExistingDesc:
      'Gunakan bahagian belakang jauh dengan token sesi atau daftar masuk pelayar. Tiada pemasangan setempat akan bermula.',
    installLocalTitle: 'Pasang OpenAmer secara setempat',
    installLocalDesc:
      'Muat turun OpenAmer, cipta persekitaran Pythonnya dan jalankan bahagian belakang pada komputer ini.',
    localStartUnavailable: 'Pemasangan setempat tidak dapat dimulakan. Mulakan semula OpenAmer Desktop dan cuba lagi.',
    remoteSetupTitle: 'Sambung ke OpenAmer sedia ada',
    remoteSetupDesc:
      'Masukkan URL get laluan anda. OpenAmer Desktop akan mengesan sama ada ia memerlukan token atau daftar masuk pelayar.',
    remoteUrlTitle: 'URL get laluan',
    remoteUrlDesc: 'Gunakan URL asas get laluan OpenAmer, termasuk https:// apabila jauh.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Mengesan pengesahan get laluan...',
    probeError: 'Tidak dapat mencapai get laluan OpenAmer itu.',
    identityProvider: 'penyedia identiti anda',
    authTitle: 'Pengesahan',
    authNeedsOauth: provider => `Daftar masuk dengan ${provider} sebelum menguji get laluan ini.`,
    authSignedIn: 'Daftar masuk pelayar selesai.',
    connected: 'Bersambung',
    signIn: 'Daftar masuk',
    signInWith: provider => `Daftar masuk dengan ${provider}`,
    enterUrlFirst: 'Masukkan URL get laluan dahulu.',
    signInIncomplete: 'Tetingkap daftar masuk ditutup sebelum pengesahan selesai.',
    tokenTitle: 'Token sesi',
    tokenDesc: 'Tampal token sesi daripada fail .env get laluan jauh.',
    pasteSessionToken: 'Tampal token sesi',
    incompleteSignInTest: 'Daftar masuk sebelum menguji get laluan berpagar OAuth ini.',
    incompleteTokenTest: 'Masukkan token sesi sebelum menguji get laluan ini.',
    testConnection: 'Uji sambungan',
    testSucceeded: (baseUrl, version) => `Bersambung ke ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Guna dan sambung semula',
    backToSetup: 'Kembali',
    failedTitle: 'Pemasangan gagal',
    settingUpTitle: 'Menyediakan OpenAmer Agent',
    finishingTitle: 'Menyelesaikan',
    failedDesc:
      'Satu langkah pemasangan gagal. Pada Windows, ini boleh berlaku jika instans OpenAmer CLI atau desktop lain sedang berjalan. Hentikan mana-mana instans OpenAmer yang berjalan, kemudian cuba lagi. Semak butiran di bawah atau log desktop untuk transkrip penuh.',
    activeDesc:
      'Ini persediaan sekali sahaja. Pemasang OpenAmer sedang memuat turun kebergantungan dan mengkonfigurasi mesin anda. Pelancaran seterusnya akan melangkau langkah ini.',
    progress: (completed, total) => `${completed} daripada ${total} langkah selesai`,
    currentStage: stage => ` -- kini: ${stage}`,
    fetchingManifest: 'Mengambil manifes pemasang...',
    error: 'Ralat',
    hideOutput: 'Sembunyikan output pemasang',
    showOutput: 'Tunjukkan output pemasang',
    lines: count => `${count} baris${count === 1 ? '' : 's'}`,
    noOutput: 'Tiada output lagi.',
    cancelling: 'Membatalkan...',
    cancelInstall: 'Batalkan pemasangan',
    transcriptSaved: 'Transkrip penuh disimpan ke',
    copiedOutput: 'Disalin!',
    copyOutput: 'Salin output',
    reloadRetry: 'Muat semula dan cuba lagi'
  },
  onboarding: {
    headerTitle: 'Mari kita sediakan anda dengan OpenAmer Agent',
    headerDesc: 'Sambungkan penyedia model untuk mula bersembang. Kebanyakan pilihan hanya perlu satu klik.',
    preparingInstall:
      'OpenAmer sedang menyelesaikan pemasangan. Ini biasanya mengambil masa kurang seminit pada jalankan pertama.',
    starting: 'Memulakan OpenAmer…',
    lookingUpProviders: 'Mencari penyedia...',
    collapse: 'Runtuhkan',
    otherProviders: 'Penyedia lain',
    haveApiKey: 'Saya ada kunci API',
    chooseLater: 'Saya akan pilih penyedia kemudian',
    recommended: 'Disyorkan',
    connected: 'Bersambung',
    featuredPitch: 'Satu langganan, 300+ model termaju — cara disyorkan untuk menjalankan OpenAmer',
    fireworksPitch: 'API model terus — model termaju dihoskan Fireworks',
    openRouterPitch: 'Satu kunci, ratusan model — lalai yang kukuh',
    apiKeyOptions: {
      fireworks: {
        short: 'api model terus',
        description: 'Akses terus ke model yang dihoskan oleh Fireworks AI.'
      },
      openrouter: {
        short: 'satu kunci, banyak model',
        description: 'Menghoskan ratusan model di belakang satu kunci. Lalai yang baik untuk pemasangan baharu.'
      },
      openai: {
        short: 'model kelas GPT',
        description: 'Akses terus ke model OpenAI.'
      },
      gemini: {
        short: 'model Gemini',
        description: 'Akses terus ke model Google Gemini.'
      },
      xai: {
        short: 'model Grok',
        description: 'Akses terus ke model xAI Grok.'
      },
      local: {
        short: 'dihos sendiri',
        description:
          'Halakan OpenAmer ke titik akhir serasi OpenAI setempat atau dihos sendiri (vLLM, llama.cpp, Ollama, dll).'
      }
    },
    backToSignIn: 'Kembali ke daftar masuk',
    getKey: 'Dapatkan kunci',
    replaceCurrent: 'Ganti nilai semasa',
    pasteApiKey: 'Tampal kunci API',
    localApiKeyPlaceholder: 'Kunci API (pilihan — hanya jika titik akhir anda memerlukannya)',
    couldNotSave: 'Tidak dapat menyimpan kelayakan.',
    connecting: 'Menyambung',
    update: 'Kemas kini',
    flowSubtitles: {
      pkce: 'Membuka pelayar anda untuk daftar masuk, kemudian meneruskan di sini',
      device_code: 'Membuka halaman pengesahan dalam pelayar anda — OpenAmer menyambung secara automatik',
      external: 'Daftar masuk sekali dalam terminal anda, kemudian kembali ke sembang'
    },
    startingSignIn: provider => `Memulakan daftar masuk untuk ${provider}...`,
    verifyingCode: provider => `Mengesahkan kod anda dengan ${provider}...`,
    connectedProvider: provider => `${provider} bersambung`,
    connectedPicking: provider => `${provider} bersambung. Memilih model lalai...`,
    signInFailed: 'Daftar masuk gagal. Cuba lagi.',
    pickDifferentProvider: 'Pilih penyedia lain',
    signInWith: provider => `Daftar masuk dengan ${provider}`,
    openedBrowser: provider => `Kami membuka ${provider} dalam pelayar anda.`,
    authorizeThere: 'Benarkan OpenAmer di sana.',
    copyAuthCode: 'Salin kod kebenaran dan tampal di bawah.',
    pasteAuthCode: 'Tampal kod kebenaran',
    reopenAuthPage: 'Buka semula halaman kebenaran',
    autoBrowser: provider =>
      `Kami membuka ${provider} dalam pelayar anda. Benarkan OpenAmer di sana dan anda akan bersambung secara automatik — tiada apa untuk disalin atau ditampal.`,
    reopenSignInPage: 'Buka semula halaman daftar masuk',
    waitingAuthorize: 'Menunggu anda membenarkan...',
    externalPending: provider =>
      `${provider} mendaftar masuk melalui CLI sendiri. Jalankan arahan ini dalam terminal, kemudian kembali dan pilih "Saya telah daftar masuk":`,
    signedIn: 'Saya telah daftar masuk',
    deviceCodeOpened: provider => `Kami membuka ${provider} dalam pelayar anda. Masukkan kod ini di sana:`,
    reopenVerification: 'Buka semula halaman pengesahan',
    copy: 'Salin',
    defaultModel: 'Model lalai',
    freeTier: 'Peringkat percuma',
    pro: 'Pro',
    free: 'Percuma',
    price: (input, output) => `${input} masuk / ${output} keluar per Mtok`,
    change: 'Tukar',
    startChatting: 'Mula',
    docs: provider => `dokumen ${provider}`
  },
  modelPicker: {
    title: 'Tukar model',
    current: 'semasa:',
    unknown: '(tidak diketahui)',
    search: 'Tapis penyedia dan model...',
    noModels: 'Tiada model ditemui.',
    addProvider: 'Tambah penyedia',
    loadFailed: 'Tidak dapat memuatkan model',
    noAuthenticatedProviders: 'Tiada penyedia disahkan.',
    pro: 'Pro',
    proNeedsSubscription: 'Model Pro memerlukan langganan OpenAmer berbayar.',
    free: 'Percuma',
    freeTier: 'Peringkat percuma',
    priceTitle: 'Harga input / output per juta token',
    wasPrice: 'sebelum ini'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Cari model',
    noAuthenticatedProviders: 'Tiada penyedia disahkan.',
    addProvider: 'Tambah penyedia…'
  },
  shell: {
    windowControls: 'Kawalan tetingkap',
    paneControls: 'Kawalan panel',
    appControls: 'Kawalan aplikasi',
    modelMenu: {
      search: 'Cari model',
      noModels: 'Tiada model ditemui',
      editModels: 'Edit Model…',
      refreshModels: 'Muat semula Model',
      fast: 'Pantas'
    },
    modelOptions: {
      noOptions: 'Tiada pilihan untuk model ini',
      options: 'Pilihan',
      thinking: 'Berfikir',
      fast: 'Pantas',
      effort: 'Usaha',
      minimal: 'Minimum',
      low: 'Rendah',
      medium: 'Sederhana',
      high: 'Tinggi',
      xhigh: 'Sangat Tinggi',
      max: 'Maks',
      ultra: 'Ultra',
      updateFailed: 'Kemas kini pilihan model gagal',
      fastFailed: 'Kemas kini mod pantas gagal'
    },
    gatewayMenu: {
      gateway: 'Get laluan',
      connected: 'Bersambung',
      connecting: 'Menyambung',
      offline: 'Luar talian',
      inferenceReady: 'Inferens sedia',
      inferenceNotReady: 'Inferens belum sedia',
      checkingInference: 'Menyemak inferens',
      disconnected: 'Terputus',
      openSystem: 'Buka panel sistem',
      connection: label => `Sambungan: ${label}`,
      recentActivity: 'Aktiviti terkini',
      viewAllLogs: 'Lihat semua log →',
      messagingPlatforms: 'Platform pemesejan'
    },
    approvalMode: {
      title: 'Mod kelulusan',
      ariaLabel: mode => `Mod kelulusan: ${mode}`,
      manual: 'Panduan',
      manualDescription: 'Tanya sebelum tindakan yang memerlukan kelulusan',
      smart: 'Pintar',
      smartDescription: 'Menilai tindakan secara automatik dan bertanya apabila perlu',
      off: 'Mati',
      offDescription: 'Jalankan tanpa gesaan kelulusan'
    },
    statusbar: {
      unknown: 'tidak diketahui',
      restart: 'mula semula',
      update: 'kemas kini',
      updateInProgress: 'Kemas kini sedang berjalan',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} terbelakang ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Bahagian belakang v${version}`,
      clientLabel: version => `klien v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Jauh: ${host}`,
      connectionCloud: host => `Awan: ${host}`,
      connectionCloudTooltip: host => `Bersambung ke OpenAmer Cloud di ${host} · klik untuk urus`,
      connectionSshTooltip: host => `Bersambung melalui SSH ke ${host} · klik untuk urus`,
      connectionRemoteTooltip: host => `Bersambung ke bahagian belakang jauh ${host} · klik untuk urus`,
      backendLabel: version => `bahagian belakang v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `cawangan ${branch}`,
      closeCommandCenter: 'Tutup Pusat Arahan',
      openCommandCenter: 'Buka Pusat Arahan',
      showTerminal: 'Tunjukkan terminal',
      hideTerminal: 'Sembunyikan terminal',
      gateway: 'Get laluan',
      gatewayReady: 'sedia',
      gatewayNeedsSetup: 'perlu persediaan',
      gatewayChecking: 'menyemak',
      gatewayConnecting: 'menyambung',
      gatewayOffline: 'luar talian',
      gatewayRestarting: 'memulakan semula…',
      gatewayTitle: 'Status get laluan inferens OpenAmer',
      agents: 'Agen',
      closeAgents: 'Tutup agen',
      openAgents: 'Buka agen',
      subagents: count => `${count} sub-ejen${count === 1 ? '' : 's'}`,
      failed: count => `${count} gagal`,
      running: count => `${count} berjalan`,
      cron: 'Cron',
      openCron: 'Buka tugas cron',
      webhooks: 'Webhook',
      openWebhooks: 'Buka webhook',
      starmap: 'Graf Memori',
      openStarmap: 'Buka graf memori',
      turnRunning: 'Berjalan',
      currentTurnElapsed: 'Masa berlalu giliran semasa',
      contextUsage: 'Penggunaan konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Perbualan',
          mcp: 'MCP',
          memory: 'Memori',
          rules: 'Peraturan',
          skills: 'Kemahiran',
          subagent_definitions: 'Definisi subagen',
          system_prompt: 'Prompt sistem',
          tool_definitions: 'Definisi alat'
        },
        empty: 'Tiada data konteks lagi',
        loading: 'Memuatkan pecahan…',
        percentFull: percent => `${percent}% Penuh`,
        title: 'Penggunaan Konteks',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Buka pecahan penggunaan konteks',
      session: 'Sesi',
      runtimeSessionElapsed: 'Masa berlalu sesi masa jalan',
      yoloOn:
        'YOLO hidup — meluluskan arahan berbahaya secara automatik. Klik untuk mematikan. Shift+click menogolnya secara global.',
      yoloOff:
        'YOLO mati — klik untuk meluluskan arahan berbahaya secara automatik. Shift+click menogolnya secara global.',
      modelNone: 'tiada',
      noModel: 'tiada model',
      switchModel: 'Tukar model',
      openModelPicker: 'Buka pemilih model',
      modelPinned: 'dipin oleh anda; sembang baharu menggunakan ini dan bukan lalai Tetapan',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Bar sisi kanan',
    panelsAria: 'Panel bar sisi kanan',
    files: 'Sistem fail',
    terminal: 'Terminal',
    noFolderSelected: 'Tiada folder dipilih',
    changeCwdTitle: 'Tukar direktori kerja',
    remotePickerTitle: 'Pilih folder jauh',
    remotePickerDescription: 'Layari folder pada bahagian belakang yang bersambung.',
    remotePickerSelect: 'Pilih folder',
    folderTip: cwd => `${cwd} — klik untuk menukar folder`,
    openFolder: 'Buka folder',
    refreshTree: 'Muat semula pokok',
    collapseAll: 'Runtuhkan semua folder',
    previewUnavailable: 'Pratonton tidak tersedia',
    couldNotPreview: path => `Tidak dapat mempratonton ${path}`,
    noProjectTitle: 'Tiada projek',
    noProjectBody: 'Buka projek untuk melayari failnya dan menyemak perubahan.',
    noProjectOpen: 'Tiada projek terbuka',
    noDiffs: 'Tiada diff',
    unreadableTitle: 'Tidak boleh dibaca',
    unreadableBody: error => `Tidak dapat membaca folder ini (${error}).`,
    emptyTitle: 'Kosong',
    emptyBody: 'Folder ini kosong.',
    treeErrorTitle: 'Ralat pokok',
    treeErrorBody: 'Pokok fail menghadapi ralat semasa memaparkan folder ini.',
    tryAgain: 'Cuba lagi',
    loadingTree: 'Memuatkan pokok fail',
    loadingFiles: 'Memuatkan fail',
    terminalHide: 'Sembunyikan terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal baharu',
    terminalCloseOthers: 'Tutup yang lain',
    terminalCloseAll: 'Tutup semua',
    addToChat: 'Tambah ke sembang'
  },
  preview: {
    tab: 'Pratonton',
    closeTab: label => `Tutup ${label}`,
    closeOthers: 'Tutup yang lain',
    closeToRight: 'Tutup ke kanan',
    closeAll: 'Tutup semua',
    closePane: 'Tutup panel pratonton',
    loading: 'Memuatkan pratonton',
    unavailable: 'Pratonton tidak tersedia',
    opening: 'Membuka...',
    hide: 'Sembunyikan',
    openPreview: 'Buka pratonton',
    openInBrowser: 'Buka dalam pelayar',
    linkHint: '⌘/Ctrl-klik untuk panel pratonton',
    sourceLineTitle: 'Klik untuk memilih · shift-klik untuk melanjutkan · seret ke penggubah',
    source: 'SUMBER',
    renderedPreview: 'PRATONTON',
    diff: 'BEZA',
    unknownSize: 'saiz tidak diketahui',
    binaryTitle: 'Ini kelihatan seperti fail binari',
    binaryBody: label => `Mempratonton ${label} mungkin menunjukkan teks tidak boleh dibaca.`,
    largeTitle: 'Fail ini besar',
    largeBody: (label, size) => `${label} ialah ${size}. OpenAmer hanya akan menunjukkan 512 KB pertama.`,
    previewAnyway: 'Pratonton juga',
    truncated: 'Menunjukkan 512 KB pertama.',
    noInlineTitle: 'Tiada pratonton sebaris',
    noInlineBody: mimeType => `${mimeType || 'This file type'} masih boleh dilampirkan sebagai konteks.`,
    edit: 'Sunting',
    editing: 'Mengedit',
    unsavedChanges: 'Perubahan tidak disimpan',
    saveFailed: message => `Tidak dapat menyimpan: ${message}`,
    diskChangedTitle: 'Fail berubah pada cakera',
    diskChangedBody:
      'Fail ini berubah sejak anda membukanya. Tulis ganti dengan versi anda, atau buang suntingan anda dan muat semula?',
    overwrite: 'Tulis ganti',
    discardReload: 'Buang & muat semula',
    console: {
      deselect: 'Nyahpilih entri',
      select: 'Pilih entri',
      copyFailed: 'Tidak dapat menyalin output konsol',
      copyEntry: 'Salin entri ini',
      sendEntry: 'Hantar entri ini ke sembang',
      messages: count => `${count} mesej konsol`,
      resize: 'Ubah saiz konsol pratonton',
      title: 'Konsol Pratonton',
      selected: count => `${count} dipilih`,
      sendToChat: 'Hantar ke sembang',
      copySelected: 'Salin yang dipilih ke papan keratan',
      copyAll: 'Salin semua ke papan keratan',
      copy: 'Salin',
      clear: 'Kosongkan',
      empty: 'Tiada mesej konsol lagi.',
      promptHeader: 'Konsol pratonton:',
      sentTitle: 'Dihantar ke sembang',
      sentMessage: count => `${count} entri log${count === 1 ? 'y' : 'ies'} ditambah ke komposer`
    },
    web: {
      appFailedToBoot: 'Aplikasi pratonton gagal dimulakan',
      serverNotFound: 'Pelayan tidak ditemui',
      failedToLoad: 'Pratonton gagal dimuatkan',
      tryAgain: 'Cuba lagi',
      restarting: 'OpenAmer sedang dimulakan semula...',
      askRestart: 'Minta OpenAmer memulakan semula pelayan',
      lookingRestart: taskId => `OpenAmer mencari pelayan pratonton untuk dimulakan semula (${taskId})`,
      restartingTitle: 'Memulakan semula pelayan pratonton',
      restartingMessage: 'OpenAmer bekerja di latar belakang. Tonton konsol pratonton untuk kemajuan.',
      startRestartFailed: message => `Tidak dapat memulakan semula pelayan: ${message}`,
      restartFailed: 'Mula semula pelayan gagal',
      hideConsole: 'Sembunyikan konsol pratonton',
      showConsole: 'Tunjukkan konsol pratonton',
      hideDevTools: 'Sembunyikan DevTools pratonton',
      openDevTools: 'Buka DevTools pratonton',
      finishedRestarting: message =>
        `OpenAmer selesai memulakan semula pelayan pratonton${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Mula semula pelayan gagal: ${message}`,
      unknownError: 'ralat tidak diketahui',
      restartedTitle: 'Pelayan pratonton dimulakan semula',
      reloadingNow: 'Memuat semula pratonton sekarang.',
      restartFailedTitle: 'Mula semula pratonton gagal',
      restartFailedMessage: 'OpenAmer tidak dapat memulakan semula pelayan.',
      stillWorking:
        'OpenAmer masih bekerja, tetapi tiada hasil mula semula diterima lagi. Arahan pelayan mungkin berjalan di latar depan.',
      workspaceReloading: 'Ruang kerja berubah, memuat semula pratonton',
      fileChanged: url => `Fail berubah, memuat semula pratonton: ${url}`,
      filesChanged: (count, url) => `${count} perubahan fail, memuat semula pratonton: ${url}`,
      watchFailed: message => `Tidak dapat memantau fail pratonton: ${message}`,
      moduleMimeDescription:
        'Skrip modul dihidangkan dengan jenis MIME yang salah. Ini biasanya bermakna pelayan fail statik menghidangkan aplikasi Vite/React dan bukan pelayan pembangunan projek.',
      loadFailedConsole: (code, message) => `Muat gagal${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Halaman pratonton tidak dapat dicapai.',
      openTarget: url => `Buka ${url}`,
      fallbackTitle: 'Pratonton'
    }
  },
  zones: {
    showHeader: 'Tunjukkan kepala',
    hideHeader: 'Sembunyikan kepala',
    minimize: 'Minimumkan',
    restore: 'Pulihkan',
    closeRunningTitle: 'Tutup tab yang berjalan?',
    closeRunningBody:
      'Sembang ini masih bekerja (atau menunggu input anda). Menutup tab menyembunyikannya — sesi menyimpan kemajuannya dan boleh dibuka semula dari bar sisi.',
    closeRunningConfirm: 'Tutup tab',
    closeOthers: 'Tutup yang lain',
    closeToRight: 'Tutup ke kanan',
    closeAll: 'Tutup semua',
    newSessionTab: 'Tab sesi baharu',
    split: dir => `Pecahkan ${dir}`,
    move: dir => `Gerakkan ${dir}`,
    dirUp: 'atas',
    dirDown: 'bawah',
    dirLeft: 'kiri',
    dirRight: 'kanan',
    pluginDisabled: pluginId => `Pemalam "${pluginId}" dilumpuhkan`,
    pluginDisabledBody: 'Dayakan semula dalam Tetapan → Pemalam untuk mengembalikan panel.',
    missingPane: paneId => `panel hilang: ${paneId}`,
    editTitle: 'Susun atur',
    editHint: 'Pilih susun atur, atau seret panel antara zon. Klik kanan zon untuk memecahkan.',
    reset: 'Tetapkan semula',
    templates: 'Templat',
    custom: 'Tersuai',
    newGridLayout: 'Susun atur grid baharu',
    saveCurrentAs: 'Simpan susunan semasa sebagai templat',
    nameLayoutPlaceholder: 'Namakan susun atur ini…',
    deletePreset: name => `Padam ${name}`,
    zoneEditorTitle: 'Editor zon',
    editorHintPre: 'klik untuk memecahkan · ',
    editorHintPost: ' menukar garisan · seret merentas zon untuk menggabung · seret tepi kongsi untuk mengubah saiz',
    templateColumns: 'Lajur',
    templateRows: 'Baris',
    templateGrid: 'Kisi',
    templatePriority: 'Keutamaan',
    zoneTag: index => `zon ${index}`,
    mergeZones: count => `Gabung ${count} zon`,
    customZoneName: count => `Zon ${count} tersuai`,
    layoutNamePlaceholder: fallback => `Nama susun atur (${fallback})`,
    saveApply: 'Simpan & guna',
    notExpressible: 'susunan ini saling mengunci (roda) — belum boleh diungkapkan sebagai pecahan bersarang',
    zoneCount: count => `${count} zon`
  },
  assistant: {
    thread: {
      loadingSession: 'Memuatkan sesi',
      showEarlier: 'Tunjukkan mesej terdahulu',
      loadingResponse: 'OpenAmer memuatkan balasan',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Berfikir',
      today: time => `Hari ini, ${time}`,
      yesterday: time => `Semalam, ${time}`,
      copy: 'Salin',
      refresh: 'Muat semula',
      moreActions: 'Lebih tindakan',
      branchNewChat: 'Cawang dalam sembang baharu',
      dismissError: 'Buang ralat',
      readAloudFailed: 'Baca dengan kuat gagal',
      preparingAudio: 'Menyediakan audio...',
      stopReading: 'Henti membaca',
      readAloud: 'Baca dengan kuat',
      editMessage: 'Edit mesej',
      expandMessage: 'Kembangkan mesej',
      scrollToBottom: 'Tatal ke bawah',
      stop: 'Henti',
      restorePrevious: 'Pulihkan pusat pemeriksaan sebelumnya',
      restoreCheckpoint: 'Pulihkan pusat pemeriksaan',
      restoreFromHere: 'Pulihkan pusat pemeriksaan — jalankan semula dari prompt ini',
      restoreTitle: 'Pulihkan ke pusat pemeriksaan ini?',
      restoreBody: 'Semua selepas prompt ini dibuang daripada perbualan, dan prompt berjalan semula dari sini.',
      restoreConfirm: 'Pulihkan & jalankan semula',
      restoreNext: 'Pulihkan pusat pemeriksaan seterusnya',
      goForward: 'Pergi ke hadapan',
      sendEdited: 'Hantar mesej yang diedit',
      attachingFile: 'Melampirkan…'
    },
    approval: {
      gatewayDisconnected: 'Get laluan OpenAmer tidak bersambung',
      sendFailed: 'Tidak dapat menghantar balasan kelulusan',
      run: 'Jalankan',
      command: 'Arahan',
      moreOptions: 'Lebih pilihan kelulusan',
      allowSession: 'Benarkan sesi ini',
      alwaysAllowMenu: 'Sentiasa benarkan…',
      jumpToApproval: 'Kelulusan diperlukan',
      reject: 'Tolak',
      alwaysTitle: 'Sentiasa benarkan arahan ini?',
      alwaysDescription: pattern =>
        `Ini menambah corak “${pattern}” ke senarai kebenaran kekal anda (~/.openamer/config.yaml). OpenAmer tidak akan bertanya lagi untuk arahan seperti ini — dalam sesi ini atau mana-mana yang akan datang.`,
      alwaysAllow: 'Sentiasa benarkan'
    },
    clarify: {
      notReady: 'Permintaan penjelasan belum sedia',
      gatewayDisconnected: 'Get laluan OpenAmer tidak bersambung',
      sendFailed: 'Tidak dapat menghantar balasan penjelasan',
      loadingQuestion: 'Memuatkan soalan…',
      other: 'Lain-lain (taip jawapan anda)',
      placeholder: 'Taip jawapan anda…',
      skip: 'Langkau',
      skipped: 'Dilangkau',
      continueLabel: 'Teruskan',
      lateAnswer: (question, choice) => `Re: "${question}" — jawapan saya: ${choice}`,
      lateAnswerTip: 'Draf jawapan ini sebagai mesej susulan',
      lateAnswerHint: 'Prompt ini tidak lagi menunggu. Pilih pilihan untuk mendrafnya sebagai mesej susulan.'
    },
    tool: {
      code: 'Kod',
      copyCode: 'Salin kod',
      renderingImage: 'Memaparkan imej',
      copyOutput: 'Salin output',
      copyCommand: 'Salin arahan',
      copyContent: 'Salin kandungan',
      copyUrl: 'Salin URL',
      copyResults: 'Salin hasil',
      copyQuery: 'Salin pertanyaan',
      copyFile: 'Salin fail',
      copyPath: 'Salin laluan',
      outputAlt: 'Output alat',
      rawResponse: 'Balasan mentah',
      copyActivity: 'Salin aktiviti',
      recoveredOne: 'Pulih selepas 1 langkah gagal',
      recoveredMany: count => `Pulih selepas ${count} langkah gagal`,
      failedOne: '1 langkah gagal',
      failedMany: count => `${count} langkah gagal`,
      statusRunning: 'Berjalan',
      statusError: 'Ralat',
      statusRecovered: 'Pulih',
      statusDone: 'Selesai',
      actions: {
        read: 'Baca',
        reading: 'Membaca',
        opened: 'Dibuka',
        opening: 'Membuka',
        failedToOpen: 'Gagal membuka',
        searched: 'Dicari',
        searching: 'Mencari',
        ran: 'Dijalankan',
        running: 'Berjalan',
        ranCode: 'Menjalankan kod',
        runningCode: 'Membuat skrip'
      },
      prefixes: {
        browser: 'Pelayar',
        web: 'Sesawang'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Menjalankan ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Menjalankan ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Mengklik elemen halaman',
          pending: 'Mengklik elemen halaman',
          pendingAction: 'Mengklik'
        },
        browser_fill: {
          done: 'Mengisi medan borang',
          pending: 'Mengisi medan borang',
          pendingAction: 'Mengisi'
        },
        browser_navigate: {
          done: 'Membuka halaman',
          pending: 'Membuka halaman',
          pendingAction: 'Membuka'
        },
        browser_snapshot: {
          done: 'Mengambil snapshot halaman',
          pending: 'Mengambil snapshot halaman',
          pendingAction: 'Mengambil'
        },
        browser_take_screenshot: {
          done: 'Mengambil tangkapan skrin',
          pending: 'Mengambil tangkapan skrin',
          pendingAction: 'Mengambil'
        },
        browser_type: {
          done: 'Menaip pada halaman',
          pending: 'Menaip pada halaman',
          pendingAction: 'Menaip'
        },
        clarify: {
          done: 'Bertanya soalan',
          pending: 'Bertanya soalan',
          pendingAction: 'Bertanya'
        },
        cronjob: {
          done: 'Tugas cron',
          pending: 'Menjadualkan tugas cron',
          pendingAction: 'Menjadualkan'
        },
        edit_file: {
          done: 'Mengedit fail',
          pending: 'Mengedit fail',
          pendingAction: 'Mengedit'
        },
        execute_code: {
          done: 'Menjalankan kod',
          pending: 'Membuat skrip',
          pendingAction: 'Membuat skrip'
        },
        image_generate: {
          done: 'Menjana imej',
          pending: 'Menjana imej',
          pendingAction: 'Menjana'
        },
        list_files: {
          done: 'Menyenaraikan fail',
          pending: 'Menyenaraikan fail',
          pendingAction: 'Menyenaraikan'
        },
        patch: {
          done: 'Menampal fail',
          pending: 'Menampal fail',
          pendingAction: 'Menampal'
        },
        read_file: {
          done: 'Membaca fail',
          pending: 'Membaca fail',
          pendingAction: 'Membaca'
        },
        search_files: {
          done: 'Mencari fail',
          pending: 'Mencari fail',
          pendingAction: 'Mencari'
        },
        session_search_recall: {
          done: 'Mencari sejarah sesi',
          pending: 'Mencari sejarah sesi',
          pendingAction: 'Mencari'
        },
        terminal: {
          done: 'Menjalankan arahan',
          pending: 'Menjalankan arahan',
          pendingAction: 'Menjalankan'
        },
        todo: {
          done: 'Mengemas kini tugasan',
          pending: 'Mengemas kini tugasan',
          pendingAction: 'Mengemas kini'
        },
        vision_analyze: {
          done: 'Menganalisis imej',
          pending: 'Menganalisis imej',
          pendingAction: 'Menganalisis'
        },
        web_extract: {
          done: 'Membaca halaman web',
          pending: 'Membaca halaman web',
          pendingAction: 'Membaca'
        },
        web_search: {
          done: 'Mencari di web',
          pending: 'Mencari di web',
          pendingAction: 'Mencari'
        },
        write_file: {
          done: 'Mengedit fail',
          pending: 'Mengedit fail',
          pendingAction: 'Mengedit'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Get laluan OpenAmer tidak bersambung',
    sudoSendFailed: 'Tidak dapat menghantar kata laluan sudo',
    secretSendFailed: 'Tidak dapat menghantar rahsia',
    sudoTitle: 'Kata laluan pentadbir',
    sudoDesc:
      'OpenAmer memerlukan kata laluan sudo anda untuk menjalankan arahan istimewa. Ia hanya dihantar kepada agen setempat anda.',
    sudoPlaceholder: 'kata laluan sudo',
    secretTitle: 'Rahsia diperlukan',
    secretDesc: 'OpenAmer memerlukan kelayakan untuk meneruskan.',
    secretPlaceholder: 'nilai rahsia'
  },
  desktop: {
    audioReadFailed: 'Tidak dapat membaca audio yang dirakam',
    sessionUnavailable: 'Sesi tidak tersedia',
    createSessionFailed: 'Tidak dapat mencipta sesi baharu',
    promptFailed: 'Prompt gagal',
    providerCredentialRequired: 'Tambah kelayakan penyedia sebelum menghantar mesej pertama anda.',
    emptySlashCommand: 'arahan slash kosong',
    desktopCommands: 'Arahan desktop',
    skillCommandsAvailable: count => `${count} arahan kemahiran tersedia.`,
    warningLine: message => `amaran: ${message}`,
    yoloArmed: 'YOLO diaktifkan untuk sembang ini',
    yoloOff: 'YOLO mati',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} untuk sesi ini`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Tidak dapat menogol YOLO',
    profileStatus: current =>
      `Profil: ${current}. Gunakan /profile <name> atau pemilih "Sesi baharu" untuk memulakan sembang dalam profil lain.`,
    unknownProfile: 'Profil tidak diketahui',
    noProfileNamed: (target, available) => `Tiada profil bernama "${target}". Tersedia: ${available}`,
    newChatsProfile: name => `Sembang baharu akan menggunakan profil ${name}.`,
    setProfileFailed: 'Gagal menetapkan profil',
    sttDisabled: 'Pertuturan-ke-teks dilumpuhkan dalam tetapan.',
    stopFailed: 'Henti gagal',
    regenerateFailed: 'Jana semula gagal',
    editFailed: 'Edit gagal',
    resumeFailed: 'Sambung gagal',
    resumeStrandedTitle: 'Tidak dapat memuatkan sesi ini',
    resumeStrandedBody:
      'Sambungan ke sesi ini gagal dan cubaan semula automatik telah berhenti. Semak bahawa get laluan berjalan, kemudian cuba lagi.',
    resumeRetry: 'Cuba lagi',
    nothingToBranch: 'Tiada apa untuk dicawangkan',
    branchNeedsChat: 'Mulakan atau sambung sembang sebelum mencawangkan.',
    sessionBusy: 'Sesi sibuk',
    branchStopCurrent: 'Hentikan giliran semasa sebelum mencawangkan sembang ini.',
    branchNoText: 'Mesej ini tiada teks untuk dicawangkan.',
    branchTitle: n => `Draf: Cawangan #${n}`,
    branchFailed: 'Cawang gagal',
    deleteFailed: 'Padam gagal',
    archived: 'Diarkibkan',
    archiveFailed: 'Arkib gagal',
    cwdChangeFailed: 'Tukar direktori kerja gagal',
    cwdStagedTitle: 'Direktori kerja disediakan',
    cwdStagedMessage: 'Mulakan semula bahagian belakang desktop untuk menggunakan perubahan cwd pada sesi aktif ini.',
    modelSwitchFailed: 'Tukar model gagal',
    sessionExported: 'Sesi dieksport',
    sessionExportFailed: 'Tidak dapat mengeksport sesi',
    imageSaved: 'Imej disimpan',
    downloadStarted: 'Muat turun dimulakan',
    restartToUseSaveImage: 'Mulakan semula OpenAmer Desktop untuk menggunakan Simpan Imej.',
    restartToSaveImages: 'Mulakan semula OpenAmer Desktop untuk menyimpan imej',
    imageDownloadFailed: 'Muat turun imej gagal',
    openImage: 'Buka imej',
    downloadImage: 'Muat turun imej',
    savingImage: 'Menyimpan imej',
    imagePreviewFailed: 'Pratonton imej gagal',
    imageAttach: 'Lampiran imej',
    imageWriteFailed: 'Gagal menulis imej ke cakera.',
    imageAttachFailed: 'Lampiran imej gagal',
    attachImages: 'Lampirkan imej',
    clipboard: 'Papan keratan',
    noClipboardImage: 'Tiada imej ditemui dalam papan keratan',
    clipboardPasteFailed: 'Tampal papan keratan gagal',
    dropFiles: 'Lepaskan fail',
    handoff: {
      pickPlatform: 'Pilih destinasi',
      success: platform => `Diserahkan kepada ${platform}. Sambung di sini bila-bila masa.`,
      systemNote: platform => `↻ Diserahkan kepada ${platform} — sambung di sini bila-bila masa.`,
      failed: error => `Serahan gagal: ${error}`,
      timedOut: 'Tamat masa menunggu get laluan. Adakah `openamer gateway` berjalan?'
    }
  },
  errors: {
    genericFailure: 'Ada sesuatu yang tidak kena',
    boundaryTitle: 'Ada sesuatu yang rosak dalam antara muka',
    boundaryDesc: 'Paparan menghadapi ralat tidak dijangka. Sembang dan tetapan anda selamat.',
    reloadWindow: 'Muat semula tetingkap',
    openLogs: 'Buka log'
  },
  ui: {
    search: {
      clear: 'Kosongkan carian'
    },
    pagination: {
      label: 'penomboran',
      previous: 'Sebelum',
      previousAria: 'Pergi ke halaman sebelumnya',
      next: 'Seterusnya',
      nextAria: 'Pergi ke halaman seterusnya'
    },
    sidebar: {
      title: 'Bar sisi',
      description: 'Memaparkan bar sisi mudah alih.',
      toggle: 'Togol Bar sisi'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent sudah sedia.',
          'Apa yang kita bina hari ini?',
          'Mula di mana sahaja.',
          'Ruang kerja anda, hanya satu prompt sahaja.',
          'Sedia apabila anda sedia.'
        ],
        bodies: [
          'Tanya soalan, tampal ralat, atau tunjukkan saya repo. Saya boleh baca kod, jalankan alatan, dan bantu anda melancarkannya.',
          'Huraikan tugasan dengan kata-kata anda sendiri. Saya akan pilih alatan yang betul, terangkan rancangan saya, dan bertanya sebelum langkah berisiko.',
          'Letakkan laluan fail, traceback, atau idea kasar. Saya akan siasat, cadangkan langkah seterusnya, dan pastikan semuanya boleh dikembalikan.',
          'Cari repo, edit fail, jalankan ujian, buka PR. Beritahu saya matlamatnya dan saya akan kendalikan bahagian mekanikal.',
          'Taip tugasan, soalan, atau cebisan kod. Saya ingat sesi ini, nyatakan sumber saya, dan berhenti untuk bertanya apabila saya tidak pasti.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ apa yang kita hack hari ini?',
          '*meregang* sedia untuk kod, nya',
          'mrrp! sesi baru dibuka',
          'ekor tegak, kuku disimpan',
          'nyaaa~ OpenAmer melapor diri'
        ],
        bodies: [
          'tampal fail, cari pepijat, atau beri saya repo. saya akan terkam ujian yang gagal dan tinggalkan diff yang bersih, nyan~',
          'huraikan tugasan. saya akan tampal, uji, dan mendengkur atas PR anda. hati-hati - saya gigit import yang tidak digunakan!',
          'beri saya matlamat dan saya akan mengejarnya melalui pangkalan kod. baca, edit, jalan - semuanya dengan ekor yang bergerak-gerak.',
          'tampal ralat atau rancangan. saya debug seperti saya memburu: senyap, teliti, dengan sekali-sekala zoomie.',
          'katakan sahaja dan saya akan baca fail anda, jalankan ujian anda, dan meringkuk di branch anda dengan commit yang kemas.'
        ]
      },
      concise: {
        headlines: ['Sedia.', 'Menunggu input', 'Mula.', 'Sedia menunggu', 'Giliran anda'],
        bodies: [
          'Huraikan tugasan. Saya akan lakukannya.',
          'Tampal kod, ralat, atau matlamat. Jawapan ringkas, edit pantas.',
          'Tanya. Saya akan baca fail, jalankan ujian, hantar patch. Tiada pengisi.',
          'Satu baris sudah cukup. Saya hanya akan huraikan apabila perlu.',
          'Perintah, soalan, atau laluan fail. Saya kendalikan selebihnya.'
        ]
      },
      creative: {
        headlines: [
          'Repo kosong, kursor menunggu',
          'Kanvas segar, compiler hangat',
          'Mari bina sesuatu',
          'Fail baru, kemungkinan baru',
          'Inspirasi telah dipasang'
        ],
        bodies: [
          'Apa yang hendak kita bina? Tampal idea, fungsi yang separuh rosak, atau impian. Saya akan lakarkannya menjadi bentuk.',
          'Beri saya cetusan - ciri, refactor, prototaip liar - dan saya akan tukarkannya menjadi kod yang boleh anda jalankan.',
          'Huraikan perkara yang belum wujud. Saya akan tarik ujian, fail, dan API ke dalam draf yang berfungsi.',
          'Bawa niat, bukan spesifikasi. Kita boleh buat prototaip dengan pantas, perhalusi kemudian, dan tulis semula dunia di margin.',
          'Beritahu saya apa yang anda kejar. Saya akan remix contoh, adaptasi cebisan kod, dan tinggalkan commit yang kemas.'
        ]
      },
      helpful: {
        headlines: [
          'Sedia apabila anda sedia',
          'Apa yang boleh saya bantu hari ini?',
          'Mari bermula',
          'Beritahu apa yang anda perlukan',
          'Hai, OpenAmer di sini'
        ],
        bodies: [
          'Minta saya buka repo, jalankan ujian, betulkan pepijat atau draf PR. Saya akan bimbing anda melalui langkahnya.',
          'Tunjukkan fail, tampal ralat atau terangkan apa yang anda bina. Saya uruskan seterusnya.',
          'Cuba: semak diff saya, jalankan suite ujian atau jelaskan fungsi ini. Tanya apa sahaja tentang kod anda.',
          'Saya boleh sunting fail, jalankan arahan, cari di web dan bimbing anda melalui pepijat rumit. Cuma terangkan tugasnya.',
          'Kongsi laluan repo atau soalan untuk mula. Saya pastikan balasan jelas dan pautkan semula ke fail yang saya sentuh.'
        ]
      },
      hype: {
        headlines: [
          'JOM GERAK! SEDIA UNTUK LANCAR!',
          'OpenAmer DALAM TALIAN. JOM!',
          'Sesi baharu, kemenangan tanpa henti',
          'SANGAT FOKUS',
          'Sedia. Sangat sedia. Terlalu sedia.'
        ],
        bodies: [
          'Tampal pepijat itu, repo itu, idea ciri liar itu - SAYA DAH FOKUS. Diff bersih. Ujian hijau. SEKARANG JUGA.',
          'Lemparkan tugas anda dan lihat saya bekerja. Fail dibaca, ujian dijalankan, PR dibuka - kita TIDAK akan kalah hari ini, kawan.',
          'Bawa bug paling ganas yang anda ada. Saya akan baca, tampal, uji, commit macam nyawa saya bergantung padanya. JOM!',
          'Huraikan tugas. Saya akan selongkar fail, hancurkan ujian yang gagal, dan tinggalkan commit yang POWER. Pergi pergi pergi.',
          'Salah taip kecil atau refactor besar - tak kisah. Saya hantar kod bersih hari ini. Namakan tugas dan mari BEKERJA.'
        ]
      },
      kawaii: {
        headlines: [
          'haii! sedia membantu! (^_^)',
          'openamer-chan dah sampai! <3',
          'jom kod bersama!! :3',
          'menanti hajat anda~',
          'sedia dan gembira! (>.<)'
        ],
        bodies: [
          'tampal bug atau laluan fail dan saya akan betulkan dengan sangat lembut. ujian, diff, PR - semua dengan penuh teliti! *berkilau*',
          'beritahu saya apa yang anda buat! saya suka refactor, pembantu kecil, dan repo besar yang menakutkan sama saja (>w<)',
          'lemparkan ralat, matlamat, atau seluruh folder. saya akan kemaskannya dengan penuh kasih dan mesej commit yang bersih!',
          'satu tugas satu masa, siap dengan kemas! saya boleh jalankan ujian, tampal fail, dan buat repo anda selesa semula <3',
          'Ucap hai atau tampal jejak tindanan! Tiada tugas terlalu kecil, tiada repo terlalu kusut. Kita akan leraikannya bersama!'
        ]
      },
      noir: {
        headlines: [
          'Repo lain, malam hujan lain',
          'Kursor berkelip. Saya juga.',
          'OpenAmer. Penyiasat kod.',
          'Malam sunyi, prompt terbuka',
          'Tiada kes terlalu kecil'
        ],
        bodies: [
          'Beritahu saya apa yang rosak. Saya akan baca fail, cari kesan cap jari, dan tinggalkan diff di meja menjelang pagi.',
          'Anda ada pepijat. Saya ada kesabaran dan terminal. Namakan kesnya dan saya akan usahakan sehingga ia bercakap.',
          'Tampal jejak tindanan, fail suspek, alibi. Saya baca antara baris dan kembali dengan kebenaran.',
          'Setiap pepijat meninggalkan jejak. Beri saya repo dan petunjuk - saya akan ikutinya, tampalnya, dan tutup fail.',
          'Salah taip, segfault, seluruh seni bina yang rosak - serahkan kunci kepada saya. Saya akan bawa pulang ujian yang bersih.'
        ]
      },
      philosopher: {
        headlines: [
          'Menulis kod adalah bertanya. Tanyakan.',
          'Kursor berkelip, minda terbuka',
          'Mulakan dengan satu soalan',
          'Pertimbangkan kod, kemudian bercakap',
          'Repo yang tidak diperiksa tidak layak dijalankan'
        ],
        bodies: [
          'Masalah apa yang dihadapi? Huraikan, dan kami akan memeriksa bentuk, punca, dan penyelesaiannya.',
          'Setiap pepijat adalah soalan dalam topeng. Kongsi milik anda; saya akan membaca, berfikir, dan memberi jawapan - dan patch.',
          'Apa yang anda mahu bina, atau faham? Saya akan berfikir dari prinsip asas, sunting, dan sahkan dengan ujian.',
          'Huraikan matlamat yang anda cari. Saya menjejarkannya melalui fail, ujian, dan dokumen, dan melaporkan apa yang saya temui di sepanjang jalan.',
          'Kongsi laluan, teka-teki, atau prinsip. Saya akan menjejaki logik, mencadangkan perubahan, dan membenarkan setiap suntingan.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Bersedia melayari repo',
          'OpenAmer di kapten, arrr',
          'Apa tugasnya, kapten?',
          'Anker terangkat, papan kekunci bersedia',
          'Yo ho! Menunggu arahan'
        ],
        bodies: [
          'Nama sasaran anda - pepijat, ciri, ujian terkutuk - dan saya akan menjejakkannya, rakan. Diffs untuk plunder.',
          'Tunjuk saya pada carta (kod) dan saya akan patch pelaut, menembak kanon (ujian), mengangkat PR bersih.',
          'Tampal ralat atau rancangan, hai anjing curang. Saya akan menavigasi jejak stack dan membawa pulang harta: ujian hijau.',
          'Beritahu saya di mana X menandakan tempat. Saya membaca, sunting, dan commit dengan disiplin kru yang betul, arrr.',
          'Tendang saya pepijat, laluan repo, atau idea liar. Saya akan plunder dokumen dan kembali dengan kod berfungsi.'
        ]
      },
      shakespeare: {
        headlines: [
          'Berdoa, tugas apa yang anda bawa?',
          'Hark! OpenAmer bersedia',
          'Berita apa dari repo anda?',
          'Panggung telah disediakan, kursor berkelip',
          'Bicara, dan saya akan bertindak'
        ],
        bodies: [
          'Bicara pepijat anda, fail anda, ujian letih anda, dan saya akan memperbaikinya dengan tangan sarjana dan diff jujur.',
          'Nama kod yang mengganggu anda. Saya akan membaca, menyemak, dan menghasilkan patch paling adil dan bersih.',
          'Persembahkan jejak stack atau impian anda. Saya akan menelusuri fail, jalankan ujian, dan melaporkan dalam versi paling sederhana.',
          'Huraikan matlamat anda, tuan atau puan. Cabang anda akan dipangkas, pepijat anda dibuang dari alam.',
          'Satu baris niat mencukupi. Saya membaca, sunting, commit - dan meninggalkan sejarah anda tidak bercat.'
        ]
      },
      surfer: {
        headlines: [
          'Yo kawan, apa tugasnya?',
          'Gelombang kelihatan bersih, bersedia kod',
          "Hangin' ten di prompt",
          'Teruja membantu, bro',
          'Pasir naik, kursor berkelip'
        ],
        bodies: [
          'Jatuhkan fail, pepijat, jejak stack yang rumit - saya akan menanganinya. Diff bersih, ujian hijau, tiada kegagalan.',
          'Tampal laluan repo atau pepijat yang membuat anda kecewa. Kami akan masuk, betulkan, keluar. Mudah.',
          'Beritahu saya suasana: ciri, refaktor, hotfix. Saya akan jalankan ujian, hantar patch, dan kekalkan tenang, brah.',
          'Pepijat besar? Typo kecil? Penulisan semula? Hanya tunjuk. Saya urus kod; anda bersantai dengan commit hebat.',
          'Nama tugas dan kita pergi. Saya membaca, sunting, ujian, dan tinggalkan commit lebih lancar daripada patroli fajar.'
        ]
      },
      teacher: {
        headlines: [
          'Kelas sedang berlangsung',
          'Apa yang kita pelajari hari ini?',
          'Bersedia memandu anda',
          'Bawalah soalan kepada saya',
          'Mari mulakan dengan asas'
        ],
        bodies: [
          'Tanya tentang mana-mana fail, konsep, atau ralat. Saya akan jelaskan mengapa, bukan hanya pembetulan, dan tunjuk contoh.',
          'Tampal kod untuk semak, pepijat untuk debug, atau konsep untuk dibongkar. Saya akan memandu anda langkah demi langkah.',
          'Kongsi masalah. Saya akan pecahkan kepada bahagian, jelaskan setiap satu, dan biarkan anda dapat menyelesaikan seterusnya sendiri.',
          'Kami akan membaca kod bersama, cari punca, dan bina model mental yang boleh digunakan lagi.',
          'Nama topik atau tampal potongan. Harapkan penjelasan, diagram dalam prosa, dan prompt latihan.'
        ]
      },
      technical: {
        headlines: [
          'Shell dipasang. Menunggu input.',
          'Gelung agen tidak aktif',
          'Bersedia untuk penghantaran',
          'Stdin terbuka',
          'Alat diinisialisasi'
        ],
        bodies: [
          'Sediakan laluan repo, ujian gagal, atau jejak stack. Alat: fs, git, exec, search, patch, http.',
          'Hantar prompt untuk memicu panggilan alat. Menyokong suntingan multi-fail, jalankan ujian, operasi git, dan pengambilan web.',
          'Masukkan tugas. Saya akan merancang, panggil alat, sahkan output. Log alir inline; diffs dikembalikan sebelum diterapkan.',
          'Menerima bahasa semula jadi atau arahan terstruktur. Aliran biasa: baca -> rancangkan -> patch -> ujian -> laporkan.',
          'fail sistem, terminal, git, pelayar, carian. Huraikan perubahan; saya kembali diffs dan output ujian.'
        ]
      },
      uwu: {
        headlines: [
          'uwu sedia untuk membantu!',
          'openamer-san sedang mendengar',
          '*bunyi papan kekunci kecil*',
          'jom baiki semuanya bersama-sama!',
          'menunggu arahan anda!'
        ],
        bodies: [
          'Tampal fail bermasalah atau matlamat~ saya akan baca, tampal, dan uji, semua dengan jejak kaki kecil pada beza owo',
          'Beritahu saya tugasan, tak kira betapa kecil~ saya janji commit bersih dan refactor lembut, nyuu~',
          'Letak mesej ralat awak di sini! Saya akan cari punca, betulkan, dan anyam suite ujian gembira di belakang saya owo',
          'Beri saya laluan repo atau pepijat dan saya akan uruskannya uwu. Gertak pada kod buruk, baik pada awak~',
          'Saya boleh jalankan ujian, edit fail, dan buka PR untuk semakan. Cuma beritahu, kawan uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Apa yang kita kerjakan hari ini?',
        'Apa yang anda fikirkan?',
        'Apa yang OpenAmer patut lihat?',
        'Dari mana kita mula?',
        'Apa yang perlu diberi perhatian?'
      ],
      bodies: [
        'Hantar pepijat, cawangan, pelan atau idea kasar. Saya akan periksa repo dan jadikannya langkah seterusnya yang konkrit.',
        'Bawa kod, soalan atau bahagian yang tersekat. Saya akan fahami keadaan dahulu sebelum membuat perubahan.',
        'Hantar tugas, laluan yang gagal atau pelan separuh jadi. Saya akan bantu jadikannya tindakan.',
        'Bawa masalah, matlamat atau fail. Saya akan periksa dahulu dan pastikan langkah seterusnya konkrit.',
        'Hantar konteks yang ada. Saya akan bantu susun jadi pelan atau pembetulan.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mod dihidupkan. Apa yang perlu kita kerjakan?',
        'Apakah yang ${label} OpenAmer perlu lihat?',
        '${label} mod sedia.',
        'Apakah yang perlu ${label} OpenAmer tangani?',
        'Dari mana kita mula?'
      ],
      bodies: [
        'Hantar tugas, fail, atau idea kasar. Saya akan guna suara yang dikonfigurasikan dan pastikan kerja berasaskan repo ini.',
        'Bawa konteks atau bahagian yang tersekat. Saya akan sesuaikan dengan personaliti yang dikonfigurasikan.',
        'Hantar masalah, fail, atau idea. Saya akan ikut personaliti yang anda konfigurasikan.',
        'Letak tugas di sini. Saya akan pastikan kerja berasaskan repo.',
        'Beri saya konteks dan saya akan jawab dalam mod ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fail',
    view: 'Paparan',
    agent: 'Ejen',
    help: 'Bantuan',
    newSession: 'Sesi baharu',
    settings: 'Tetapan',
    sidebar: 'Bar sisi',
    fileBrowser: 'Pelayar fail',
    layoutEditor: 'Editor susun atur',
    skills: 'Kemahiran',
    cron: 'Tugas berjadual',
    profiles: 'Profil',
    agents: 'Ejen',
    artifacts: 'Artifak',
    keybinds: 'Pintasan papan kekunci',
    about: 'Perihal OpenAmer',
    search: 'Cari',
    language: 'Bahasa',
    theme: 'Tema',
    themeLight: 'Cerah',
    themeDark: 'Gelap',
    themeSystem: 'Sistem'
  }
})
