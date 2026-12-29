import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// su — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const su = defineLocale({
  keybinds: {
    set: 'Set',
    categories: {
      composer: 'Pangarang',
      profiles: 'Profil',
      session: 'Sesi',
      navigation: 'Navigasi',
      view: 'Tingali'
    },
    actions: {
      'keybinds.openPanel': 'Buka pintasan papan katon',
      'nav.commandPalette': 'Buka palet paréntah',
      'nav.commandCenter': 'Buka pusat paréntah',
      'nav.settings': 'Buka setélan',
      'nav.profiles': 'Buka profil',
      'nav.skills': 'Buka kaahlian',
      'nav.messaging': 'Buka pesen',
      'nav.artifacts': 'Buka artefak',
      'nav.cron': 'Buka padamelan dijadwal',
      'nav.agents': 'Buka agen',
      'session.new': 'Sesi anyar',
      'session.newTab': 'Tab sesi anyar',
      'session.newWindow': 'Jandela anyar',
      'session.next': 'Sesi salajengna',
      'session.prev': 'Sesi saméméhna',
      'session.slot.1': 'Pindah ka sesi panganyarna 1',
      'session.slot.2': 'Pindah ka sesi panganyarna 2',
      'session.slot.3': 'Pindah ka sesi panganyarna 3',
      'session.slot.4': 'Pindah ka sesi panganyarna 4',
      'session.slot.5': 'Pindah ka sesi panganyarna 5',
      'session.slot.6': 'Pindah ka sesi panganyarna 6',
      'session.slot.7': 'Pindah ka sesi panganyarna 7',
      'session.slot.8': 'Pindah ka sesi panganyarna 8',
      'session.slot.9': 'Pindah ka sesi panganyarna 9',
      'session.focusSearch': 'Pilarian sesi',
      'session.togglePin': 'Pintal / leupaskeun sesi ayeuna',
      'workspace.newWorktree': 'Worktree anyar',
      'composer.focus': 'Fokus pangarang',
      'composer.modelPicker': 'Buka pemilih model',
      'composer.voice': 'Mimitian / eureun paguneman sora',
      'view.toggleSidebar': 'Aktifkeun / matikeun sidebar sesi',
      'view.toggleRightSidebar': 'Aktifkeun / matikeun panyungsi file',
      'view.toggleReview': 'Aktifkeun / matikeun panel ulasan',
      'view.showFiles': 'Tampilkeun panyungsi file',
      'view.showTerminal': 'Alih terminal',
      'view.newTerminal': 'Terminal anyar',
      'view.nextTerminal': 'Terminal séjén',
      'view.prevTerminal': 'Terminal sébelumna',
      'view.closeTerminal': 'Tutup terminal',
      'view.terminalSelection': 'Kirim pilih terminal ke composer',
      'view.closeTab': 'Tutup tab',
      'view.reopenTab': 'Buka maneh tab ditutup',
      'view.flipPanes': 'Tukar sisi sidebar',
      'appearance.toggleMode': 'Alih terang/gelap',
      'profile.default': 'Alih ke profil bawaan',
      'profile.switch.1': 'Alih ke profil 1',
      'profile.switch.2': 'Alih ke profil 2',
      'profile.switch.3': 'Alih ke profil 3',
      'profile.switch.4': 'Alih ke profil 4',
      'profile.switch.5': 'Alih ke profil 5',
      'profile.switch.6': 'Alih ke profil 6',
      'profile.switch.7': 'Alih ke profil 7',
      'profile.switch.8': 'Alih ke profil 8',
      'profile.switch.9': 'Alih ke profil 9',
      'profile.switch.10': 'Alihkeun profil 10',
      'profile.switch.11': 'Alihkeun profil 11',
      'profile.switch.12': 'Alihkeun profil 12',
      'profile.switch.13': 'Alihkeun profil 13',
      'profile.switch.14': 'Alihkeun profil 14',
      'profile.switch.15': 'Alihkeun profil 15',
      'profile.switch.16': 'Alihkeun profil 16',
      'profile.switch.17': 'Alihkeun profil 17',
      'profile.switch.18': 'Alihkeun profil 18',
      'profile.next': 'Profil salajengna',
      'profile.prev': 'Profil sabelumna',
      'profile.toggleAll': 'Alikeun tampilan sakabeh profil',
      'profile.create': 'Buat profil',
      'composer.send': 'Kirim pesan',
      'composer.newline': 'Sisipkeun baris anyar',
      'composer.steer': 'Arahkeun giliran anu jalan',
      'composer.queue': 'Antrean pesan',
      'composer.sendQueued': 'Kirim giliran antrean salajengna',
      'composer.mention': 'Rujukan file, folder, URL',
      'composer.slash': 'Palet perintah slash',
      'composer.help': 'Bantuan cepat',
      'composer.history': 'Siklus popover / riwayat',
      'composer.cancel': 'Tutup popover · batalkan jalankan'
    },
    title: 'Pangguh pangguh papan ketik',
    search: 'Mangkeur pangguh pangguh…',
    rebind: 'Binding ulang',
    reset: 'Kembalikeun ka default',
    resetAll: 'Kembalikeun sakabeh',
    pressKey: 'Tik tombol…',
    subtitle: open => `Klik shortcut kanggo ngatur ulang · ${open} mbukak maneh panel iki.`,
    conflictWith: label => `Uga dikaitake karo “${label}”`
  },
  skills: {
    skillArchivedTitle: 'Kaahlian diarsipkeun',
    skillArchivedMessage: 'Dapat dipulihkan via openamer curator restore',
    hub: {
      searchPlaceholder: 'Pilarian di pusat kaahlian',
      search: 'Pilarian',
      searching: 'Ngalacak...',
      connectingHubs: 'Nyambung ka pusat kaahlian...',
      connectedHubs: 'Pusat anu disambung:',
      featured: 'Kaahlian unggulan',
      landingHint:
        'Pilarian di pusat pikeun ngajalajah kaahlian nu tiasa dipasang ti indeks resmi, GitHub, sareng sumber komunitas.',
      noResults: 'Henteu aya kaahlian nu cocog kapanggih di pusat.',
      installed: 'Dipasang',
      install: 'Pasang',
      installing: 'Ngapasang...',
      uninstall: 'Copot',
      uninstalling: 'Ngaco...',
      updateAll: 'Ngapdet dipasang',
      updating: 'Ngapdet...',
      preview: 'Tilik',
      scan: 'Pamariksaan',
      scanning: 'Milarian...',
      close: 'Tutup',
      files: 'Berkas',
      noReadme: 'Kaahlian ieu teu gaduh tilik SKILL.md.',
      trust: {
        builtin: 'bawaan',
        trusted: 'dipercaya',
        community: 'komunitas'
      },
      verdictSafe: 'Aman',
      verdictCaution: 'Ati-ati',
      verdictDangerous: 'Bahaya',
      policyAllow: 'Pasang diijinkeun',
      policyAsk: 'Tinjau sateuacan dipasang',
      policyBlock: 'Pasang diblokir ku kebijakan',
      noFindings: 'Henteu aya hasil kaamanan.',
      updateStarted: 'Ngapdet kaahlian nu dipasang...',
      actionFailed: 'Aksi kaahlian gagal',
      actionLog: 'Log aksi',
      loadFailed: 'Pusat kaahlian gagal dimuat',
      previewFailed: 'Tilik kaahlian gagal',
      scanFailed: 'Pamariksaan kaamanan gagal',
      searchFailed: 'Pilarian pusat gagal',
      resultCount: (count, ms) => `${count} hasil${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Waktuna béak: ${sources}`,
      findings: count => `${count} papanggihan${count === 1 ? '' : 's'}`,
      installStarted: name => `Masang ${name}...`,
      uninstallStarted: name => `Nyabut ${name}...`
    },
    tabSkills: 'Kemampuan',
    tabToolsets: 'Alat',
    tabHub: 'Jelajah Hub',
    all: 'Semua',
    searchSkills: 'Cari kemampuan...',
    searchToolsets: 'Cari alat...',
    refresh: 'Muat ulang kemampuan',
    refreshing: 'Muat ulang kemampuan...',
    loading: 'Memuat kemampuan...',
    noSkillsTitle: 'Téa kemampuan nu ditemui',
    noSkillsDesc: 'Coba cari leuwih luas atawa kategori lain.',
    noToolsetsTitle: 'Téa set alat nu ditemui',
    noToolsetsDesc: 'Coba query cari leuwih luas.',
    noDescription: 'Téa deskripsi.',
    configured: 'Dikonfigurasi',
    needsKeys: 'Perlu kunci',
    visionModelHint:
      'Vision ngagunakeun konfigurasi model bantuan anjeun — model nu kapabel gambar dipilih di éta, teu per-provider di dieu.',
    visionModelLink: 'Pilih model vision di Setelan → Model',
    skillsLoadFailed: 'Kemampuan gagal dimuat',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} kumpulan pakakas diaktipkeun`,
    configureToolset: label => `Atur ${label}`,
    toggleToolset: label => `Hurungkeun/pareuman kumpulan pakakas ${label}`,
    toolsetsRefreshFailed: 'Kumpulan pakakas gagal dimuat ulang',
    skillEnabled: 'Kaparigelan diaktipkeun',
    skillDisabled: 'Kaparigelan dinonaktipkeun',
    toolsetEnabled: 'Kumpulan pakakas diaktipkeun',
    toolsetDisabled: 'Kumpulan pakakas dinonaktipkeun',
    appliesToNewSessions: name => `${name} dilarapkeun ka sési anyar.`,
    failedToUpdate: name => `Gagal ngamutahirkeun ${name}`,
    sortMostUsed: 'Pangmindengna dipaké',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Pangmindengna dipaké',
    sortLeastUsedAsc: '↑ Pangjarangna dipaké',
    enableAll: 'Aktipkeun kabéh',
    disableAll: 'Pareuman kabéh',
    disableUnused: 'Pareuman nu teu dipaké',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} diropéa pikeun sési anyar.`,
    bulkNoChange: 'Euweuh nu kudu dirobah.',
    usageCount: count => `dipaké ${count}×`,
    provenance: {
      agent: 'Dipelajari',
      bundled: 'Bawaan',
      hub: 'Puseur'
    },
    emptyNoneFound: noun => `${noun} teu kapanggih`,
    emptyNothingMatches: query => `Euweuh nu cocog jeung “${query}”.`,
    emptyNoneAvailable: noun => `Teu acan aya ${noun}.`,
    changesApplyNewSessions: 'Parobahan dilarapkeun ka sési anyar.',
    skillUpdated: 'Kaparigelan diropéa',
    edit: 'Édit',
    archive: 'Arsipkeun',
    tabPlugins: 'Plugin',
    searchPlugins: 'Pilari plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Teu aya plugin kapanggih',
    pluginsEmptyDesc: 'Pasang hiji tina répositori Git di luhur — plugin agén tetep teu aktif nepi ka diaktifkeun.',
    pluginsNoMatch: 'Teu aya plugin anu cocog sareng pilarian ieu',
    pluginsLoadFailed: 'Teu tiasa muat plugin',
    pluginsInstall: 'Pasang',
    pluginsInstallOk: name => `Plugin "${name}" parantos dipasang`,
    pluginsInstallFailed: 'Pasang gagal',
    pluginsInstallPlaceholder: 'nu gaduh/repo atanapi https://github.com/nu gaduh/repo',
    pluginsRescan: 'Pindai deui',
    pluginsRescanFailed: 'Pindai deui gagal',
    pluginsStatusDisabled: 'teu aktif',
    pluginsStatusEnabled: 'aktif',
    pluginsSearchFailed: 'Pilarian GitHub gagal',
    pluginsDiscoverAction: query => `Pilari di GitHub pikeun "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositori ditandaan openamer-plugin pikeun "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Teu aya nanaon di GitHub pikeun "${query}" — pilarian ngan ukur mendakan répositori anu gaduh topik openamer-plugin, sareng pilarian GitHub tanpa autentikasi diwatesan. Pasang nu gaduh/repo anu tepat di luhur.`,
    pluginsStatusInactive: 'teu aktif',
    pluginsToggleFailed: 'Teu tiasa ngarobah status plugin'
  },
  sidebar: {
    groupAriaUngrouped: 'Grupus sesiun pong workspace',
    showProjects: 'Tampilkan proyek',
    showSessions: 'Tampilkan sesiun',
    groupTitleGrouped: 'Pecah grup sesiun',
    groupTitleUngrouped: 'Grupus pong workspace',
    allPinned: 'Semua dipin. Unpin chat untuk tampilkan di recents.',
    shiftClickHint: 'Klik shift pada chat untuk dipin',
    noWorkspace: 'Tanpa workspace',
    noProject: 'Tanpa proyek',
    projectEmpty: 'Tak ada sesiun yet',
    noSessions: 'Tak ada sesiun yet',
    projects: {
      sectionLabel: 'Proyek',
      newButton: 'Proyek baru',
      createTitle: 'Proyek baru',
      createDesc: 'Namakan workspace dan tambahkan satu atau lebih folder.',
      renameTitle: 'Tambahkan folder',
      addFolderTitle: 'Ubah nama proyek',
      namePlaceholder: 'contoh: Skunkworks',
      foldersLabel: 'Folder',
      ideaPlaceholder: 'Apa proyek ini tentang? (disimpan ke IDEA.md)',
      ideaGenerate: 'Buat idea',
      ideaGenerating: 'Memproses…',
      ideaShuffle: 'Gaul template',
      noFolders: 'Belum ada folder ditambah',
      addFolder: 'Tambahkan folder',
      primaryBadge: 'Utama',
      removeFolder: 'Hapus',
      create: 'Buat',
      menu: 'Tindakan proyek',
      menuRename: 'Ubah nama',
      menuAppearance: 'Tampilan',
      noColor: 'Tanpa warna',
      menuAddFolder: 'Tambahkan folder',
      menuSetActive: 'Aktifkan',
      menuDelete: 'Hapus',
      reveal: 'Tampilkan di folder',
      copyPath: 'Kopi path',
      removeFromSidebar: 'Sembunyikan dari sidebar',
      createFailed: 'Tidak bisa membuat proyek',
      staleBackend:
        'Onak backend OpenAmer kana pakeh proyek — backendmu kudu luwih tuh tadi aplikasi desktop (Settings → Updates → Backend).',
      deleteConfirm: 'Iini ngabun proyek tane tina OpenAmer. File, git repos, lan worktrees tina kudu luwih.',
      startWork: 'Worktree barau',
      newWorktreeTitle: 'Worktree barau',
      newWorktreeDesc: 'Nama branch tane worktree tini.',
      baseBranchPlaceholder: 'Cari cabang…',
      baseBranchNone: 'Branches tina kudu ditebuthi.',
      startWorkFailed: 'Teges ngecreat worktree.',
      convertBranch: 'Konversi branch…',
      convertBranchTitle: 'Konversi branch',
      convertBranchDesc: 'Buka branch tane check-out, atawa bina worktree pikeun branch tane free.',
      convertBranchPlaceholder: 'Cari cabang…',
      convertBranchInstead: 'Ubah branch tina kudu.',
      branchOpenExisting: 'Open',
      branchSwitchHome: 'Sewah home',
      branchCreateWorktree: 'Worktree barau',
      branchesLoading: 'Loading branch…',
      noBranches: 'Branches tina kudu ditebuthi.',
      removeWorktree: 'Hapus worktree',
      removeWorktreeFailed: 'Teges ngehapus worktree (perubahan tina kudu?)',
      removeWorktreeConfirm:
        'Hapus tina git (nggeusak directory worktree; branch tina kudu), atawa lupas jalur dari sidebar, tadi tina disk.',
      removeWorktreeDirty:
        'Worktree tini tina perubahan tina kudu. Hapus tegas (nggeusak perubahan tina kudu), atau lupas jalur tadi, tadi tina disk.',
      forceRemove: 'Hapus tegas',
      back: 'Proyek tina kudu',
      ideaLabel: 'Ide',
      branchPlaceholder: 'contona my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Buka ${label}`,
      reorder: label => `Urangkeun deui ${label}`,
      toggle: label => `Toggle sesi ${label}`
    },
    nav: {
      'new-session': 'Sesi baru',
      skills: 'Kemampuan',
      messaging: 'Pesan',
      artifacts: 'Artefak'
    },
    searchAria: 'Sesi pencarian',
    searchPlaceholder: 'Sesi pencarian…',
    clearSearch: 'Hapus pencarian',
    results: 'Hasil',
    pinned: 'Tetap',
    sessions: 'Sesi',
    cronJobs: 'Tugas Cron',
    groupAriaGrouped: 'Tampilkan sesi sebagai daftar tunggal',
    row: {
      sessionRunning: 'Sesi sedang berjalan',
      needsInput: 'Butuh input',
      waitingForAnswer: 'Menunggu jawaban',
      finishedUnread: 'Selesai — tidak dibaca',
      backgroundRunning: 'Tugas latar belakang sedang berjalan',
      renamed: 'Diubah nama',
      renameFailed: 'Gagal di- rename',
      renameTitle: 'Ganti nama sesi',
      renameDesc: 'Buat judul yang mudah diingat. Kosong untuk membersihkan.',
      untitledPlaceholder: 'Sesi tanpa judul',
      ageNow: 'Sekarang',
      copyId: 'Kopi ID',
      newWindow: 'Window barau',
      hideTabBar: 'Lupas tab bar',
      openInNewTab: 'Buka di tab baru',
      openInSplit: 'Buka split',
      copyIdFailed: 'Teges ngecopy session ID',
      sessionActions: 'Tindakan session',
      pin: 'Sematkeun',
      unpin: 'Lepaskeun sematan',
      export: 'Ekspor',
      branchFrom: 'Cabang',
      rename: 'Ganti nami',
      archive: 'Arsip',
      actionsFor: title => `Aksi pikeun ${title}`,
      handoffOrigin: platform => `Ditugaskeun ti ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Obrolan ${id}`,
      ageDay: 'p',
      ageHour: 'j',
      ageMin: 'mnt'
    },
    dateDivider: {
      today: 'Tadi hari',
      yesterday: 'Kemarin',
      thisWeek: 'Tadi minggu ini',
      lastWeek: 'Seminggu lalu',
      thisMonth: 'Tadi bulan ini'
    },
    loadMore: 'Load lebih',
    noMatch: query => `Henteu aya sesi nu cocog jeung “${query}”.`,
    newSessionIn: label => `Sesi anyar di ${label}`,
    showMoreIn: (count, label) => `Tembongkeun ${count} deui di ${label}`,
    loading: 'Ngamuat…',
    loadCount: step => `Muatan ${step} deui`
  },
  artifacts: {
    refreshing: 'Memperbarui artefak',
    indexing: 'Indeks sesi terkini artefak',
    tabAll: 'Semua',
    tabImages: 'Gambar',
    tabFiles: 'File',
    tabLinks: 'Tautan',
    noArtifactsTitle: 'Tempat artefak tidak ditemukan',
    noArtifactsDesc: 'Gambar dan output file akan muncul saat sesi dihasilkan.',
    failedLoad: 'Artefak gagal dimuat',
    openFailed: 'Buka gagal',
    itemsImage: 'Gambar',
    itemsLink: 'Tautan',
    itemsFile: 'File',
    itemsGeneric: 'Item',
    zero: '0',
    colTitleLink: 'Judul tautan',
    colTitleFile: 'Nama',
    colTitleDefault: 'Judul / nama',
    colLocationLink: 'URL',
    colLocationFile: 'Jalur',
    colLocationDefault: 'Lokasi',
    colSession: 'Sesi',
    kindImage: 'Gambar',
    kindFile: 'File',
    kindLink: 'Tautan',
    chat: 'Obrolan',
    copyUrl: 'Copia URL',
    copyPath: 'Copia jalur',
    search: 'Cari artefak...',
    refresh: 'Tambahkan artefak...',
    rangeOf: (start, end, total) => `${start}-${end} tina ${total}`,
    goToPage: (itemLabel, page) => `Pindah ka kaca ${itemLabel} kaca ${page}`
  },
  cron: {
    failedSave: 'Gagal menyimpan job cron',
    editTitle: 'Edit job cron',
    createTitle: 'Buat job cron',
    editDesc: 'Ubah jadwal, prompt, atau target. Perubahan berlaku pada run berikutnya.',
    createDesc: "Jadwal prompt otomatis. Gunakan sintaks cron atau frasa seperti 'setiap 15 menit'.",
    nameLabel: 'Nama',
    namePlaceholder: 'Pembicaraan pagi',
    promptPlaceholder: 'Ringkas thread Slack yang belum dibaca, kirim 5 teratas ke saya.',
    frequencyLabel: 'Frekuensi',
    deliverLabel: 'Sampaikan ke',
    deliverNeedsHomeChannel: 'Tetapkan saluran utama dulu',
    modelDefault: 'Jadwal custom',
    customScheduleLabel: 'Jadwal khusus',
    customHint: "Ekspresi cron, atau frasa seperti 'setiap jam' atau 'hari kerja pukul 9'.",
    optional: 'Opsional',
    promptRequired: 'Prompt wajib.',
    promptScheduleRequired: 'Prompt dan jadwal wajib.',
    scheduleRequired: 'Jadwal diperlukan.',
    scriptOnlyEditHint: 'Job hanya skrip (tanpa prompt AI). ID job:',
    saveChanges: 'Simpan perubahan',
    createAction: 'Buat cron',
    tabs: {
      blueprints: 'Rancangan',
      jobs: 'Tugas'
    },
    blueprints: {
      tab: 'Rancangan',
      startFrom: 'Mulai dari',
      subtitle: 'Otomasi siap pakai',
      dialogDesc: 'Isi detail dan jadwalkan.',
      scheduleIt: 'Jadwalkan',
      scheduling: 'Pengaturan...',
      scheduled: 'Blueprint diprogram',
      loading: 'Memuat rancangan...',
      failedLoad: 'Gagal memuat blueprints',
      emptyTitle: 'Blueprints tidak tersedia',
      emptyDesc: 'Tidak ada blueprints otomasi di backend ini.',
      custom: 'Kustom'
    },
    days: {
      '0': 'Minggu',
      '1': 'Senén',
      '2': 'Hari Selasa',
      '3': 'Hari Kamis',
      '4': 'Hari Jumat',
      '5': 'Hari Sabtu',
      '6': 'Hari Minggu',
      '7': 'Hari Pagi'
    },
    topOfHour: 'Di bagian atas jam',
    newCron: 'Baru cron',
    emptyDescNew: 'Jadwal prompt pada cron. OpenAmer akan menjalankan dan mengirim hasil.',
    emptyDescSearch: 'Coba pencarian yang lebih luas.',
    emptyTitleNew: 'Belum ada job yang dijadwalkan.',
    emptyTitleSearch: 'Tidak ada hasil.',
    last: 'Terakhir:',
    next: 'Berikut:',
    noRuns: 'Belum ada runs.',
    manage: 'Layanan',
    showRuns: 'Tampilkan runs',
    hideRuns: 'Sembunyikan runs',
    runHistory: 'Riwayat jalankan',
    actionsTitle: 'Tindakan job cron',
    resume: 'Lanjutkan cron',
    pause: 'Tahan cron',
    resumeTitle: 'Lanjutkan',
    pauseTitle: 'Tahan',
    triggerNow: 'Aktifkan sekarang',
    deleteTitle: 'Hapus job cron?',
    deleteDescPrefix: 'Ini akan menghapus',
    deleteDescSuffix: 'secara permanen. Ia akan berhenti segera.',
    deleting: 'Menghapus...',
    resumed: 'Cron dilanjutkan',
    paused: 'Cron ditahan',
    triggered: 'Cron diaktifkan',
    deleted: 'Cron dihapus',
    created: 'Cron dibuat',
    updated: 'Cron diperbarui',
    failedLoad: 'Gagal memuat job cron',
    failedUpdate: 'Gagal memperbarui job cron',
    failedTrigger: 'Gagal memicu job cron',
    failedDelete: 'Gagal menghapus job cron',
    close: 'Tutup cron',
    title: 'Pagawean terjadwal',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Pilari pagawean cron...',
    loading: 'Ngamuat pagawean cron...',
    states: {
      enabled: 'diaktipkeun',
      scheduled: 'dijadwalkeun',
      running: 'keur jalan',
      paused: 'direureuhkeun',
      disabled: 'di-nonaktifkeun',
      error: 'kasalahan',
      completed: 'selesai'
    },
    deliveryLabels: {
      local: 'Desktop ieu',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Surélék'
    },
    scheduleLabels: {
      daily: 'Sakali poé',
      weekdays: 'Dinten kerja',
      weekly: 'Sakali minggu',
      monthly: 'Sakali bulan',
      hourly: 'Sakali jam',
      'every-15-minutes': 'Unggal 15 menit',
      custom: 'Kustom'
    },
    scheduleHints: {
      daily: 'Unggal poé jam 9:00 AM',
      weekdays: 'Senén nepi ka Jumaah jam 9:00 AM',
      weekly: 'Unggal Senén jam 9:00 AM',
      monthly: 'Poé kahiji unggal bulan jam 9:00 AM',
      hourly: 'Di luhur unggal jam',
      'every-15-minutes': 'Unggal 15 menit',
      custom: 'Sintaks Cron atawa basa alami'
    },
    dayFallback: value => `poé ${value}`,
    everyDayAt: time => `Unggal poé jam ${time}`,
    weekdaysAt: time => `Dinten kerja jam ${time}`,
    everyDayOfWeekAt: (day, time) => `Unggal ${day} jam ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Unggal bulan poé ${dayOfMonth} jam ${time}`,
    everyHourAt: minute => `Unggal jam jam :${minute}`,
    actionsFor: title => `Aksi pikeun ${title}`,
    edit: 'Édit cron',
    promptLabel: 'Pituduh',
    modelLabel: 'Modél',
    customPlaceholder: '0 9 * * * atawa dinten kerja jam 9am',
    runOk: 'Oké',
    runFailed: 'Gagal'
  },
  composer: {
    message: 'Pesan',
    placeholderStarting: 'Mulai OpenAmer...',
    placeholderReconnecting: 'Menghubungi kembali OpenAmer…',
    placeholderFollowUp: 'Kirim lanjutan',
    startVoice: 'Mulai percakapan suara',
    queueMessage: 'Tunggu pesan',
    steer: 'Kendalikan proses saat ini',
    stop: 'Hentak',
    send: 'Kirim',
    speaking: 'Berbicara',
    transcribing: 'Penulisan',
    thinking: 'Berpikir',
    muted: 'Dengung',
    listening: 'Mendengar',
    muteMic: 'Dengung mikrofon',
    unmuteMic: 'Dengung di- on',
    stopListening: 'Hentak mendengar dan kirim',
    stopShort: 'Hentak',
    endConversation: 'Akhir percakapan suara',
    endShort: 'Akhir',
    stopDictation: 'Hentak transkripsi',
    speakReplies: 'Baca balasan sora',
    stopSpeakingReplies: 'Henteu baca balasan sora',
    lookupLoading: 'Mancari…',
    lookupNoMatches: 'Euweuh cocog.',
    lookupTry: 'Coba',
    lookupOr: 'atanapi',
    commonCommands: 'Perintah umum',
    hotkeys: 'Pintasan keyboard',
    helpFooter: 'buka panel lengkep · backspace nutupan',
    commandDescs: {
      '/help': 'daptar lengkap perintah + pintasan',
      '/clear': 'mulai sessi anyar',
      '/resume': 'teruskeun sessi baheula',
      '/details': 'atur tingkat detil transkrip',
      '/copy': 'salin pilihan atawa mesen asisten terakhir',
      '/quit': 'keluar ti OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'rujukan file, folder, URL, git',
      'composer.slash': 'palet perintah slash',
      'composer.help': 'pit Bantuan ieu (delete pikeun ngclosed)',
      'composer.sendNewline': 'kirim · Shift+Enter pikeun baris anyar',
      'composer.sendQueued': 'kirim giliran ngantre anyar',
      'keybinds.openPanel': 'sadaya pintasan keyboard',
      'composer.cancel': 'tutup popover · batalkeun run',
      'composer.history': 'pindahkeun antara popover / riwayat'
    },
    attachUrlTitle: 'Lampirkan URL',
    attachUrlDesc: 'OpenAmer bakal nyandak halaman éta sareng ngalebetkeunana salaku kontéks pikeun péngkolan ieu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Includé URL lengkep, contona',
    attach: 'Lampirkan',
    attachmentOnly: 'Giliran ngan lampiran',
    emptyTurn: 'Giliran kosong',
    editingInComposer: 'Ngarobah dina komposer',
    editingQueuedInComposer: 'Ngarobah giliran ngantre dina komposer',
    queueEdit: 'Ubah',
    queueSendNext: 'Salajna',
    queueSend: 'Kirim',
    queueDelete: 'Hapus',
    queueResume: 'Teruskeun',
    queueResumeTip: 'Dihenti ku Stop — teruskeun ngirim giliran ngantre',
    queueStuckTitle: 'Pesen ngantre teu dikirim',
    queueStuckBody: 'Giliran ngantre rék gagal dikirim. Éta masih aya dina antrian — cobian deui ngirimna.',
    wakingProfile: profile => `Ngahurungkeun ${profile}…`,
    newSessionPlaceholders: [
      'Naon nu urang bangun?',
      'Pasihan OpenAmer tugas',
      'Naon nu aya di pikiran anjeun?',
      'Jelaskeun naon anu anjeun peryogi',
      'Naon nu kedah urang atur?',
      'Tanya naon wae',
      'Mimitian ku tujuan'
    ],
    followUpPlaceholders: [
      'Kirim tindak lanjut',
      'Tambahkeun konteks deui',
      'Panghaluskeun pamundut',
      'Naon salajengna?',
      'Teraskeun',
      'Maju leuwih jauh',
      'Saluyukeun atawa teraskeun'
    ],
    transcribingDictation: 'Nranskripsi dikte',
    voiceDictation: 'Dikte sora',
    queued: count => `${count} Dina antrean`,
    queuedPaused: count => `${count} Dina antrean — direureuhkeun`,
    attachments: count => `${count} lampiran${count === 1 ? '' : 's'}`,
    previewUnavailable: 'Pratinjau teu sayogi',
    previewLabel: label => `Pratinjau ${label}`,
    couldNotPreview: label => `Teu tiasa pratinjau ${label}`,
    removeAttachment: label => `Pupus ${label}`,
    dictating: 'Ngadikte',
    preparingAudio: 'Nyiapkeun audio',
    speakingResponse: 'Nyarioskeun balesan',
    readingAloud: 'Maca nyaring',
    themeSuggestions: 'Usulan téma desktop',
    noMatchingThemes: 'Henteu aya téma anu cocog.',
    themeTryPre: 'Coba ',
    themeTryPost: '.',
    attachLabel: 'Napelkeun',
    files: 'Berkas…',
    folder: 'Polder…',
    images: 'Gambar…',
    pasteImage: 'Tempel gambar',
    url: 'URL…',
    promptSnippets: 'Potongan prompt…',
    tipPre: 'Tip: ketik ',
    tipPost: ' pikeun ngarujuk file sacara inline.',
    snippetsTitle: 'Potongan prompt',
    snippetsDesc: 'Pilih prompt awal pikeun dilebetkeun kana komposer.',
    dropFiles: 'Leupaskeun file pikeun dilampirkeun',
    dropSession: 'Leupaskeun pikeun numbu ieu obrolan',
    snippets: {
      codeReview: {
        label: 'Tinjauan kode',
        description: 'Audit parobahan ayeuna pikeun régrési, kasus tepi anu leungit, sareng tés anu kirang.',
        text: 'Punten pariksa ieu pikeun bug, régrési, sareng tés anu kirang.'
      },
      implementationPlan: {
        label: 'Rencana palaksanaan',
        description: 'Jieun rancangan pendekatan saméméh ngarobah kode sangkan diff tetep fokus.',
        text: 'Punten jieun rencana palaksanaan ringkes saméméh ngarobah kode.'
      },
      explainThis: {
        label: 'Jelaskeun ieu',
        description: 'Jelaskeun cara kode anu dipilih jalan jeung sambungkeun ka file konci.',
        text: 'Punten jelaskeun kumaha ieu jalan jeung tuduhkeun file konci.'
      }
    },
    promptLab: {
      title: 'Lab pituduh',
      description: 'Pilari, ngajalajah dumasar topik, atawa simpen pituduh anjeun sorangan.',
      searchPlaceholder: 'Teangan pituduh',
      saved: 'Pituduh disimpen',
      savedEmpty: 'Teu acan aya pituduh disimpen',
      topicsTitle: 'Topik',
      showLess: 'Témbongkeun kirang',
      showMore: 'Témbongkeun langkung',
      filterAll: 'Sadayana',
      filterCore: 'OpenAmer',
      filterOwn: 'Milik kuring',
      empty: 'Teu aya pituduh anu cocog',
      emptyHint: 'Pilih topik sanés atanapi hapus pilarian.',
      newPrompt: 'Pituduh anyar',
      newPromptTitle: 'Judul',
      newPromptBody: 'Téks pituduh sareng [pananda tempat]',
      savePrompt: 'Simpen pituduh',
      cancelPrompt: 'Batal',
      bookmark: 'Tandaan pituduh',
      unsavePrompt: 'Hapus tandaan',
      removePrompt: 'Hapus pituduh',
      suggestedByCore: 'Disarankeun ku OpenAmer',
      createdByYou: 'Dijieun ku anjeun',
      insertHint: 'dina pituduh, lebetkeun kana komposer',
      topics: {
        analyze: 'Analisis',
        ask: 'Taros',
        assist: 'Bantuan',
        followUp: 'Tindak lanjut',
        code: 'Kode',
        create: 'Jieun',
        edit: 'Édit',
        learn: 'Diajar',
        optimize: 'Optimalkeun',
        personalize: 'Personalkeun',
        prepare: 'Siapkeun',
        troubleshoot: 'Atasi masalah'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bandingkeun analisis anu dibantuan AI jeung analisis manual pikeun [purpose]: kakuatan, titik buta, sarta métode mana anu unggul pikeun kaayaan anu mana.',
          title: 'Bandingkeun AI jeung analisis manual'
        },
        'compare-options': {
          body: 'Daptarkeun kaunggulan jeung kakurangan [Option A] jeung [Option B] pikeun [project] dumasar kriteria anu sarua, tuluy rekomendasikeun hiji jeung alesanna.',
          title: 'Timbang pilihan A jeung B'
        },
        'compare-history': {
          body: 'Bandingkeun kinerja [projects or approaches] salila [time range] jeung candak palajaran anu masih relevan.',
          title: 'Bandingkeun kinerja baheula'
        },
        'summarize-differences': {
          body: 'Ringkeskeun béda utama antara [tool 1] jeung [tool 2] pikeun [use case] dina tabel: kamampuan, biaya, usaha, résiko.',
          title: 'Ringkeskeun béda alat'
        },
        'root-cause': {
          body: 'Analisis [symptom] jeung pisahkeun akar masalah tina éfék samping. Pikeun unggal hipotésis, sebutkeun pamariksaan anu bakal ngabuktikeun yén éta salah.',
          title: 'Pisahkeun sabab tina gejala'
        },
        'measure-claim': {
          body: 'Klaim kuring nyaéta [claim]. Tangtukeun ukuran pasti anu bakal ngabuktikeun atawa ngabantah éta, tuluy jalankeun jeung laporkeun angkana.',
          title: 'Robah klaim jadi ukuran'
        },
        'clarify-scope': {
          body: 'Saméméh ngalaksanakeun [task], taroskeun ka kuring lima patarosan anu jawabanna paling mangaruhan desain.',
          title: 'Jelaskeun heula saméméh ngawangun'
        },
        'challenge-assumptions': {
          body: 'Daptar sadaya anggapan rencana ngeunaan [area]. Tandaan nu diverifikasi jeung nu tebakan.',
          title: 'Ungkapkeun anggapan nu disumputkeun'
        },
        'whats-missing': {
          body: 'Naon nu kurang pikeun nyebut [goal] réngsé? Sebatkeun kakurangan dina bukti, uji, dokumén jeung penanganan kasalahan sacara misah.',
          title: 'Naon nu masih kurang'
        },
        'decision-record': {
          body: 'Tuliskeun catetan kaputusan pondok pikeun [decision]: kontéks, pilihan nu dipertimbangkeun, kaputusan, akibat, jeung naon nu bisa dibalikkeun.',
          title: 'Tuliskeun catetan kaputusan'
        },
        'second-opinion': {
          body: 'Jadikeun anjeun reviewer skeptis pikeun [plan or code]. Di mana anjeun bakal tebak éta ngabalukarkeun kasalahan kahiji, jeung naon pelindung pangmurangna pikeun éta?',
          title: 'Entongkeun pendapat kadua'
        },
        'plan-my-day': {
          body: 'Urutkeun pagawean terbuka dina proyék ieu dumasar dampak jeung pilih tilu hal nu kudu dipigawé ayeuna, kalawan alesan pikeun masing-masing.',
          title: 'Rencanakeun dinten abdi'
        },
        'summarize-thread': {
          body: 'Ringkeskeun paguneman ieu: kaputusan nu dilakukeun, patarosan nu masih kabuka, jeung naon nu bakal kajadian salajengna. Tetep di handap 150 kecap.',
          title: 'Ringkeskeun thread ieu'
        },
        'draft-reply': {
          body: 'Nyusun waleran ka [message] dina sora abdi: pondok, faktual, teu aya eusina. Sebatkeun hiji hal nu masih diperlukeun ti maranéhna.',
          title: 'Nyusun waleran'
        },
        checklist: {
          body: 'Jieun [goal] jadi daptar tugas terurut kalawan léngkah verifikasi pikeun unggal item, sangkan teu aya nu tiasa ditandaan réngsé tanpa bukti.',
          title: 'Jieun ieu jadi daptar tugas'
        },
        'meeting-notes': {
          body: 'Jieun catetan ieu jadi item aksi kalawan pamilik jeung léngkah salajengna, teras daptar naon nu masih teu kaputusan.',
          title: 'Catetan jadi aksi'
        },
        'resume-work': {
          body: 'Baca kaayaan ayeuna proyék ieu jeung nyarioskeun sabenerna dimana urang eureun, naon nu diverifikasi, jeung léngkah salajengna nu tunggal.',
          title: 'Balikan dimana urang eureun'
        },
        'find-open-todos': {
          body: 'Pilarian proyék ieu pikeun TODO, FIXME jeung jalur kode setengah réngsé, teras urutkeun dumasar resiko lamun dibiara.',
          title: 'Temukan akhir terbuka'
        },
        'recap-session': {
          body: 'Ringkeskeun sesi terakhir ngeunaan [topic]: naon nu robah di disk, naon nu ngan ukur diklaim, jeung naon nu masih peryogi bukti.',
          title: 'Ringkeskeun sesi terakhir'
        },
        'catch-up-changes': {
          body: 'Tembongkeun naon nu robah di repo ieu ti [date or commit] jeung misahkeun parobahan perilaku ti refaktor jeung format.',
          title: 'Tuturkeun parobahan'
        },
        'restore-context': {
          body: 'Bangun deui konteks kuring pikeun [task] tina repo jeung catetan: naon fungsina, kumaha diuji, jeung di mana biasana pegat.',
          title: 'Pulihkeun konteks kuring'
        },
        'code-review': {
          body: 'Marios parobahan ayeuna pikeun régrési, kasus wates anu lasut, jeung tés anu leungit. Laporkeun papanggihan dumasar tingkat parahna, jeung file sarta barisna.',
          title: 'Marios kode'
        },
        'implementation-plan': {
          body: 'Tulis rencana implementasi pondok saacan nyabak kode: file, urutan parobahan, résiko, jeung kumaha unggal léngkah diverifikasi.',
          title: 'Rencana implementasi'
        },
        'explain-this': {
          body: 'Jelaskeun kumaha ieu jalanna jeung tunjukkeun file koncina: titik asup, aliran data, jeung bagian anu teu écés.',
          title: 'Jelaskeun kode ieu'
        },
        'write-tests': {
          body: 'Tulis tés anu can aya pikeun parobahan ieu, kaasup hiji anu gagal saacan perbaikan. Jalankeun jeung témbongkeun kaluaranana.',
          title: 'Tulis tés anu leungit'
        },
        'find-bug': {
          body: 'Panggihan naha [symptom] kajadian. Jieun hiji hipotésis sakali, buktikeun atawa gugurkeun ku pangukuran, baru robah kode.',
          title: 'Panggihan bug'
        },
        'tighten-diff': {
          body: 'Sederhanakeun parobahan ieu jadi diff pangleutikna anu méréskeun masalah. Daptarkeun naon anu bakal ditinggalkeun jeung kunaon.',
          title: 'Jaga diff tetep leutik'
        },
        'scaffold-feature': {
          body: 'Rarancang [feature] ti hulu nepi ka hilir: model data, titik asup, tés, jeung dokumén. Sebutkeun unggal file anu anjeun jieun.',
          title: 'Rarancang hiji fitur'
        },
        'write-readme': {
          body: 'Tulis README pikeun proyék ieu: naon fungsina, kumaha ngajalankeunana, kumaha mastikeun jalanna, jeung wates anu dipikanyaho.',
          title: 'Tulis README'
        },
        'api-endpoint': {
          body: 'Tambahkeun endpoint pikeun [resource]: rute, validasi, kasus kasalahan, jeung tés pikeun tiap kasus. Turutan pola anu geus aya.',
          title: 'Tambahkeun endpoint'
        },
        'ui-component': {
          body: 'Wangun [component] make primitif anu geus aya: kaayaan loading, kosong, kasalahan, jeung pinuh, ditambah aksés kibor.',
          title: 'Wangun komponén UI'
        },
        'sample-data': {
          body: 'Jieun data conto réalistis pikeun [entity]: 20 baris anu nembongkeun kasus wates anu kudu diatasi ku UI.',
          title: 'Jieun data conto'
        },
        'rename-across': {
          body: 'Ganti ngaran [old name] jadi [new name] di mana waé dipakéna, kaasup tés, dokumén jeung konfigurasi. Témbongkeun daptarna saméméh ngedit.',
          title: 'Ganti ngaran sakuliah codebase'
        },
        'extract-function': {
          body: 'Ékstrak [block] jadi fungsi anu boga ngaran jeung tés. Jaga paripolahna sarua jeung jelaskeun naha ngaranna pas.',
          title: 'Ékstrak fungsi'
        },
        'migrate-api': {
          body: 'Migrasi [call site] ka [new API]. Daptarkeun unggal bédana paripolah jeung uji masing-masing ku tés.',
          title: 'Migrasi ka API anyar'
        },
        'update-deps': {
          body: 'Apdet [dependency] ka vérsi kompatibel panganyarna, jalankeun pamariksaan, jeung laporkeun naon anu ruksak jeung diff anu ngalereskeunana.',
          title: 'Apdet dependensi'
        },
        'format-pass': {
          body: 'Jalankeun formatter dina [path] minangka commit misah supaya parobahan nyata satuluyna gampang dibaca. Buktikeun yén diff téh ngan format.',
          title: 'Jalankeun formatter wungkul'
        },
        'tour-codebase': {
          body: 'Béré tur bacaan codebase ieu: lima file anu paling ngajelaskeun lolobana, dina urutan anu bener, hiji kalimah unggal file.',
          title: 'Tur codebase'
        },
        'teach-concept': {
          body: 'Ajarkeun kuring [concept] dimimitian tina anu geus kuring terang ngeunaan [related thing], kalayan hiji conto anu digarap jeung hiji bubu.',
          title: 'Ajarkeun konsépna'
        },
        'trace-dataflow': {
          body: 'Lacak [value] ti tempat asupna kana sistem nepi ka tempat disimpen jeung ditampilkeun. Sebutkeun unggal lompatan ku file jeung fungsi.',
          title: 'Lacak aliran data'
        },
        'quiz-me': {
          body: 'Uji kuring ngeunaan [topic] ku lima patarosan anu beuki hésé, tuluy jelaskeun anu kuring salah.',
          title: 'Uji kuring'
        },
        'reading-list': {
          body: 'Béré daptar bacaan pondok ngeunaan [topic]: sumber utama heula, pikeun masing-masing naon anu dijawab jeung naon anu henteu.',
          title: 'Kurasi daptar bacaan'
        },
        'profile-hotpath': {
          body: 'Profil [path or function] jeung sebutkeun tilu biaya pangluhurna kalayan angka. Entong ngarobah nanaon nepi ka pangukuran diulang.',
          title: 'Profil jalur panas'
        },
        'reduce-tokens': {
          body: 'Potong satengah biaya token [prompt or request] tanpa kaleungitan bagian anu mangaruhan jawaban. Témbongkeun saméméh jeung sanggeusna.',
          title: 'Ngurangan biaya token'
        },
        'cache-plan': {
          body: 'Rancang cache pikeun [call]: key, invalidation, résiko data basi jeung tés anu ngabuktikeun bacaan basi moal kajadian.',
          title: 'Tambahkeun cache'
        },
        'query-tuning': {
          body: 'Jieun [query] leuwih gancang sarta témbongkeun rencana saméméh jeung sanggeusna. Lamun rencanana teu robah, béjakeun kitu jeung eureun.',
          title: 'Setel query'
        },
        'bundle-size': {
          body: 'Jelaskeun naon anu nyababkeun [bundle] tumuwuh ku [size] sarta piceun éta tanpa ngarobah paripolah. Buktikeun bédana ukuranana.',
          title: 'Leutikkeun bundle'
        },
        'set-tone': {
          body: 'Ti ayeuna jawab dina [tone, e.g. blunt and short]. Tetepkeun kode jeung commit dina basa Inggris.',
          title: 'Atur nada'
        },
        'set-format': {
          body: 'Jawab hasilna heula, tuluy paling loba tilu baris pangrojong. Taya bubuka, taya ringkesan di ahir.',
          title: 'Atur format jawaban'
        },
        'define-boundaries': {
          body: 'Inget aturan ieu pikeun proyék ieu: salawasna [do this], ulah [do that]. Larapkeun tanpa nanya deui.',
          title: 'Tangtukeun anu kudu jeung anu ulah'
        },
        'remember-context': {
          body: 'Simpen ieu minangka konteks anu tetep: [fact]. Paké dina sési ka hareup tanpa nanya.',
          title: 'Inget konteks ieu'
        },
        'explain-my-style': {
          body: 'Baca pesen terakhir kuring sarta jelaskeun gaya gawé kuring dina lima poin, tuluy béjakeun naon anu kudu dirobah ku anjeun pikeun nyocogkeun.',
          title: 'Baca gaya kuring'
        },
        'release-checklist': {
          body: 'Tulis daptar pariksa rilis pikeun [version]: naon anu diverifikasi, naon anu dikirim, naon anu diumumkeun, jeung pemicu rollback.',
          title: 'Daptar pariksa rilis'
        },
        'migration-plan': {
          body: 'Tulis rencana migrasi pikeun [change]: urutan léngkah, naon anu aman dijalankeun dua kali, jeung kumaha mariksa unggal tahap.',
          title: 'Rencana migrasi'
        },
        'test-plan': {
          body: 'Tulis rencana tés pikeun [feature]: kasus anu penting, hiji tés pikeun masing-masing, jeung mana anu bakal anjeun tulis heula.',
          title: 'Rencana tés'
        },
        'risk-register': {
          body: 'Daptarkeun résiko [plan] kalawan kamungkinan, dampak, jeung sinyal awal anu paling murah pikeun masing-masing.',
          title: 'Daptar résiko'
        },
        'rollback-plan': {
          body: 'Tulis rencana rollback pikeun [change]: léngkah balik anu pasti, data naon anu kudu dilestarikan, jeung kumaha ngabuktikeun yén rollback jalan.',
          title: 'Rencana rollback'
        },
        'debug-repro': {
          body: 'Jieun réproduksi pangleutikna tina [bug] jeung tunjukkeun gagalna. Ulah ngalereskeun saméméh répro dipercaya.',
          title: 'Jieun réproduksi'
        },
        'read-stacktrace': {
          body: 'Baca stack trace ieu, sebutkeun pigura munggaran nu milik urang, jeung sebutkeun kaayaan kode dina éta titik.',
          title: 'Baca stack trace'
        },
        'flaky-test': {
          body: 'Panggihan naha [test] teu stabil: naha timing, kaayaan babarengan, atawa lingkungan? Laporkeun buktina, tuluy perbaiki cukang lantaranana.',
          title: 'Jinakeun tés anu teu stabil'
        },
        'env-diff': {
          body: 'Bandingkeun lingkungan tempat [thing] jalan jeung lingkungan tempat éta gagal: vérsi, jalur, variabel env, idin.',
          title: 'Bandingkeun lingkungan'
        },
        'recover-state': {
          body: 'Kaayaan ieu rusak: [symptom]. Tangtukeun naon nu masih utuh, cadangankeun, tuluy perbaiki ku hiji léngkah nu bisa diverifikasi unggal waktos.',
          title: 'Pulihkeun kaayaan anu rusak'
        }
      }
    }
  },
  zones: {
    showHeader: 'Tampilkan header',
    hideHeader: 'Sembunyikan header',
    minimize: 'Minimalkan',
    restore: 'Restor',
    closeRunningTitle: 'Tutup tab yang sedang berjalan?',
    closeRunningBody:
      'Chat ini masih berjalan (atau menunggu input Anda). Menutup tab akan menyembunyikannya — sesi tetap progressnya dan dapat dibuka kembali dari sidebar.',
    closeRunningConfirm: 'Tutup tab',
    closeOthers: 'Tutup yang lain',
    closeToRight: 'Tutup ke kanan',
    closeAll: 'Tutup semua',
    newSessionTab: 'Tab sesi baru',
    dirUp: 'Atas',
    dirDown: 'Bawah',
    dirLeft: 'Kiri',
    dirRight: 'Kanan',
    pluginDisabledBody: 'Aktifkan kembali di Settings → Plugins untuk mengembalikan panel.',
    editTitle: 'Tata letak',
    editHint: 'Pilih tata letak, atau tarik panel antar zona. Klik kanan zona untuk membagi.',
    templates: 'Tempat draf',
    custom: 'Kustom',
    newGridLayout: 'Tata letak jaringan baru',
    saveCurrentAs: 'Simpan susunan saat ini sebagai template',
    nameLayoutPlaceholder: 'Nama layout ini…',
    zoneEditorTitle: 'Pengedit zona',
    editorHintPre: 'Klik untuk membagi ·',
    editorHintPost: 'Membalikkan baris · tarik lintas zona untuk menyatu · tarik tepi bersama untuk mengubah ukuran',
    templateColumns: 'Kolom',
    templateRows: 'Baris',
    templateGrid: 'Jaringan',
    templatePriority: 'Prioritas',
    saveApply: 'Simpan & terapkan',
    notExpressible: 'Susunan ini saling terhubung (penunjuk) — belum bisa dipecah bertingkat.',
    split: dir => `Pisah ${dir}`,
    move: dir => `Pindah ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" dinonaktifkeun`,
    missingPane: paneId => `pane leungit: ${paneId}`,
    reset: 'Atur deui',
    deletePreset: name => `Hapus ${name}`,
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Gabungkeun zona ${count}`,
    customZoneName: count => `Zona ${count} kustom`,
    layoutNamePlaceholder: fallback => `Ngaran layout (${fallback})`,
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Sesi sedang loading',
      showEarlier: 'Tampilkan pesan sebelumnya',
      loadingResponse: 'OpenAmer sedang memuat respons',
      thinking: 'Pemikiran',
      copy: 'Kopi',
      moreActions: 'Aksi lain',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Poé ieu, ${time}`,
      yesterday: time => `Kamari, ${time}`,
      refresh: 'Muat deui',
      branchNewChat: 'Cabang dina obrolan anyar',
      dismissError: 'Abaikan kasalahan',
      readAloudFailed: 'Gagal maca sora',
      preparingAudio: 'Ngahasilkeun audio...',
      stopReading: 'Berhenti maca',
      readAloud: 'Maca sora',
      editMessage: 'Edit pesen',
      expandMessage: 'Buka pesen',
      scrollToBottom: 'Gulung ka handap',
      stop: 'Eureun',
      restorePrevious: 'Balikeun ka titik cek sebelumnya',
      restoreCheckpoint: 'Balikeun titik cek',
      restoreFromHere: 'Balikeun titik cek — jalankeun deui ti prompt ieu',
      restoreTitle: 'Balikeun ka titik cek ieu?',
      restoreBody: 'Sadayana sanggeus prompt ieu dihapus tina paguneman, sareng prompt dijalankeun deui ti dieu.',
      restoreConfirm: 'Balikeun & jalankeun deui',
      restoreNext: 'Balikeun titik cek salajengna',
      goForward: 'Maju',
      sendEdited: 'Kirim pesen anu diédit',
      attachingFile: 'Ngaitkeun…'
    },
    tool: {
      titles: {
        browser_click: {
          pending: 'Kliking élemén halaman',
          pendingAction: 'Kliking',
          done: 'Unsur kaca diklik'
        },
        browser_fill: {
          done: 'Field formulir geus diasien',
          pending: 'Ngisi formulir',
          pendingAction: 'Ngisi'
        },
        browser_navigate: {
          done: 'Halaman geus kabuka',
          pending: 'Nuka halaman',
          pendingAction: 'Nuka'
        },
        browser_snapshot: {
          done: 'Snapshot halaman geus dicaptured',
          pending: 'Nangkep snapshot halaman',
          pendingAction: 'Nangkep'
        },
        browser_take_screenshot: {
          done: 'Screenshot geus dicaptured',
          pending: 'Nangkep screenshot',
          pendingAction: 'Nangkep'
        },
        browser_type: {
          done: 'Ngetik dina halaman',
          pending: 'Ngetik dina halaman',
          pendingAction: 'Ngetik'
        },
        clarify: {
          done: 'Geus nanya hiji pertanyaan',
          pending: 'Nanya hiji pertanyaan',
          pendingAction: 'Nanya'
        },
        cronjob: {
          done: 'Tugas cron',
          pending: 'Ngatur tugas cron',
          pendingAction: 'Ngatur'
        },
        edit_file: {
          done: 'File geus diédit',
          pending: 'Ngédit file',
          pendingAction: 'Ngédit'
        },
        execute_code: {
          done: 'Kode geus dilaksanakeun',
          pending: 'Nulis skrip',
          pendingAction: 'Nulis skrip'
        },
        image_generate: {
          done: 'Gambar geus dijadulkeun',
          pending: 'Ngadrupal gambar',
          pendingAction: 'Ngadrupal'
        },
        list_files: {
          done: 'File geus dilist',
          pending: 'Nyalist file',
          pendingAction: 'Nyalist'
        },
        patch: {
          done: 'File geus dipatch',
          pending: 'Ngepatch file',
          pendingAction: 'Ngepatch'
        },
        read_file: {
          done: 'File geus dibaca',
          pending: 'Ngamac file',
          pendingAction: 'Maca'
        },
        search_files: {
          done: 'Berkas dipilarian',
          pending: 'Néangan berkas',
          pendingAction: 'Néangan'
        },
        session_search_recall: {
          done: 'Sajarah sési dipilarian',
          pending: 'Néangan sajarah sési',
          pendingAction: 'Néangan'
        },
        terminal: {
          done: 'Paréntah dijalankeun',
          pending: 'Ngajalankeun paréntah',
          pendingAction: 'Ngajalankeun'
        },
        todo: {
          done: 'Tugas diropéa',
          pending: 'Ngamutahirkeun tugas',
          pendingAction: 'Ngamutahirkeun'
        },
        vision_analyze: {
          done: 'Gambar dianalisis',
          pending: 'Nganalisis gambar',
          pendingAction: 'Nganalisis'
        },
        web_extract: {
          done: 'Halaman wéb dibaca',
          pending: 'Maca halaman wéb',
          pendingAction: 'Nuju maca'
        },
        web_search: {
          done: 'Geus milari web',
          pending: 'Nuju milari web',
          pendingAction: 'Nuju milari'
        },
        write_file: {
          done: 'Geus ngaropea file',
          pending: 'Nuju ngaropea file',
          pendingAction: 'Nuju ngaropea'
        }
      },
      code: 'Kode',
      copyCode: 'Salin kode',
      renderingImage: 'Ngaréndér gambar',
      copyOutput: 'Salin kaluaran',
      copyCommand: 'Salin paréntah',
      copyContent: 'Salin eusi',
      copyUrl: 'Salin URL',
      copyResults: 'Salin hasil',
      copyQuery: 'Salin kueri',
      copyFile: 'Salin berkas',
      copyPath: 'Salin jalur',
      outputAlt: 'Kaluaran alat',
      rawResponse: 'Réspon mentah',
      copyActivity: 'Salin aktivitas',
      recoveredOne: 'Pulih saatos 1 léngkah gagal',
      recoveredMany: count => `Pulih saatos ${count} léngkah gagal`,
      failedOne: '1 léngkah gagal',
      failedMany: count => `${count} léngkah gagal`,
      statusRunning: 'Keur jalan',
      statusError: 'Kasalahan',
      statusRecovered: 'Pulih',
      statusDone: 'Réngsé',
      actions: {
        read: 'Dibaca',
        reading: 'Nuju maca',
        opened: 'Dibuka',
        opening: 'Ngabuka',
        failedToOpen: 'Gagal muka',
        searched: 'Ditéangan',
        searching: 'Néangan',
        ran: 'Dijalankeun',
        running: 'Ngajalankeun',
        ranCode: 'Ngajalankeun kode',
        runningCode: 'Nyieun skrip'
      },
      prefixes: {
        browser: 'Panyungsi',
        web: 'Wéb'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ngajalankeun ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ngajalankeun ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'Gateway OpenAmer teu nyambung',
      sendFailed: 'Henteu tiasa ngirim réspon persetujuan',
      run: 'Jalankeun',
      command: 'Paréntah',
      moreOptions: 'Pilihan persetujuan deui',
      allowSession: 'Ijinkeun sesi ieu',
      alwaysAllowMenu: 'Salawasna ijinkeun…',
      jumpToApproval: 'Perlu persetujuan',
      reject: 'Tolak',
      alwaysTitle: 'Salawasna ijinkeun paréntah ieu?',
      alwaysDescription: pattern =>
        `Ieu nambahkeun pola “${pattern}” kana daptar widi permanén anjeun (~/.openamer/config.yaml). OpenAmer moal naros deui pikeun paréntah sapertos kieu — dina sesi ieu atanapi sesi nu bakal datang.`,
      alwaysAllow: 'Salawasna ijinkeun'
    },
    clarify: {
      notReady: 'Paménta klarifikasi teu acan siap',
      gatewayDisconnected: 'Gateway OpenAmer teu nyambung',
      sendFailed: 'Henteu tiasa ngirim réspon klarifikasi',
      loadingQuestion: 'Ngamuat patarosan…',
      other: 'Lainna (ketik jawaban anjeun)',
      placeholder: 'Ketikan jawaban anjeun…',
      skip: 'Lewatkeun',
      skipped: 'Dilewatkeun',
      continueLabel: 'Teruskeun',
      lateAnswer: (question, choice) => `Re: "${question}" — waleran abdi: ${choice}`,
      lateAnswerTip: 'Draf waleran ieu salaku pesen susulan',
      lateAnswerHint: 'Pamundut ieu teu nungguan deui. Pilih pilihan pikeun ngadraf jadi pesen susulan.'
    }
  },
  desktop: {
    noClipboardImage: 'Tanpa gambar ditemukan di clipboard.',
    clipboardPasteFailed: 'Paste clipboard gagal.',
    dropFiles: 'Dump file.',
    handoff: {
      pickPlatform: 'Pilih tujuan.',
      timedOut: 'Waktu habis menunggu gerayap. Adakah `openamer gateway` sedang berjalan?',
      success: platform => `Diserahkeun ka ${platform}. Teruskeun di dieu iraha waé.`,
      systemNote: platform => `↻ Diserahkeun ka ${platform} — teruskeun di dieu iraha waé.`,
      failed: error => `Handoff gagal: ${error}`
    },
    audioReadFailed: 'Teu tiasa maca audio anu dirékam',
    sessionUnavailable: 'Sési henteu sayogi',
    createSessionFailed: 'Teu tiasa nyieun sési anyar',
    promptFailed: 'Paréntah gagal',
    providerCredentialRequired: 'Tambahkeun kredensial panyadia sateuacan ngirim pesen munggaran anjeun.',
    emptySlashCommand: 'Paréntah slash kosong',
    desktopCommands: 'Paréntah desktop',
    skillCommandsAvailable: count => `${count} paréntah kaahlian sayogi.`,
    warningLine: message => `peringatan: ${message}`,
    yoloArmed: 'YOLO diaktipkeun pikeun obrolan ieu',
    yoloOff: 'YOLO pareum',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} pikeun sési ieu`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Teu tiasa ngarobih YOLO',
    profileStatus: current =>
      `Profil: ${current}. Anggo /profile <name> atanapi pamilih "Sési anyar" pikeun ngamimitian obrolan dina profil sanés.`,
    unknownProfile: 'Profil teu dipikanyaho',
    noProfileNamed: (target, available) => `Teu aya profil anu namina "${target}". Anu sayogi: ${available}`,
    newChatsProfile: name => `Obrolan anyar bakal nganggo profil ${name}.`,
    setProfileFailed: 'Gagal nyetél profil',
    sttDisabled: 'Ucapan-ka-téks dipareumkeun dina setélan.',
    stopFailed: 'Gagal ngeureunkeun',
    regenerateFailed: 'Gagal ngahasilkeun deui',
    editFailed: 'Gagal ngedit',
    resumeFailed: 'Gagal neruskeun',
    resumeStrandedTitle: 'Teu tiasa muka sési ieu',
    resumeStrandedBody:
      'Sambungan ka sési ieu gagal sareng panyobaan otomatis parantos eureun. Pariksa yén gateway jalan, teras cobian deui.',
    resumeRetry: 'Cobian deui',
    nothingToBranch: 'Henteu aya anu tiasa dicabang',
    branchNeedsChat: 'Mimitian atanapi neruskeun obrolan sateuacan nyabang.',
    sessionBusy: 'Sési sibuk',
    branchStopCurrent: 'Eureunkeun giliran ayeuna sateuacan nyabang obrolan ieu.',
    branchNoText: 'Pesan ieu teu ngagaduhan téks pikeun dicabang.',
    branchTitle: n => `Draf: Cabang #${n}`,
    branchFailed: 'Cabang gagal',
    deleteFailed: 'Gagal mupus',
    archived: 'Diarsipkeun',
    archiveFailed: 'Gagal ngarsipkeun',
    cwdChangeFailed: 'Gagal ngarobih direktori kerja',
    cwdStagedTitle: 'Direktori kerja disiapkeun',
    cwdStagedMessage: 'Balikan deui backend desktop pikeun nerapkeun parobahan cwd dina sési aktif ieu.',
    modelSwitchFailed: 'Gagal ngaganti model',
    sessionExported: 'Sési diekspor',
    sessionExportFailed: 'Teu tiasa ngékspor sési',
    imageSaved: 'Gambar disimpen',
    downloadStarted: 'Unduhan dimimitian',
    restartToUseSaveImage: 'Balikan deui OpenAmer Desktop pikeun ngagunakeun Simpen Gambar.',
    restartToSaveImages: 'Balikan deui OpenAmer Desktop pikeun nyimpen gambar',
    imageDownloadFailed: 'Unduhan gambar gagal',
    openImage: 'Buka gambar',
    downloadImage: 'Unduh gambar',
    savingImage: 'Nyimpen gambar',
    imagePreviewFailed: 'Pratinjau gambar gagal',
    imageAttach: 'Ngalampirkeun gambar',
    imageWriteFailed: 'Gagal nulis gambar ka disk.',
    imageAttachFailed: 'Ngalampirkeun gambar gagal',
    attachImages: 'Lampirkeun gambar',
    clipboard: 'Klipboard'
  },
  errors: {
    genericFailure: 'Sihapkeun gawe.',
    boundaryTitle: 'Sihapkeun robok di interface.',
    boundaryDesc: 'Pantulan tiba-tiba. Chat-keutamu dan pengaturan aman.',
    reloadWindow: 'Kirim ulang jendela.',
    openLogs: 'Buka log.'
  },
  ui: {
    search: {
      clear: 'Hap pencarian.'
    },
    pagination: {
      label: 'Pagination',
      previousAria: 'Pergi ke halaman tadi.',
      nextAria: 'Pergi ke halaman berikutnya.',
      previous: 'Sateuacanna',
      next: 'Salajengna'
    },
    sidebar: {
      description: 'Menampilkan sidebar mobile.',
      toggle: 'Tumbuk Sidebar.',
      title: 'Bilah gigir'
    }
  },
  common: {
    apply: 'Terapkeun',
    back: 'Kembali',
    save: 'Simpen',
    saving: 'Nyimpen…',
    cancel: 'Batal',
    change: 'Robah',
    choose: 'Pilih',
    clear: 'Bersihkeun',
    close: 'Tutup',
    collapse: 'Cileutik',
    confirm: 'Konfirmasi',
    connect: 'Nghubungkeun',
    connecting: 'Nghubungkeun...',
    continue: 'Teruskeun',
    copied: 'Disalin',
    copy: 'Salin',
    copyFailed: 'Salin gagal',
    delete: 'Hapus',
    docs: 'Dokumen',
    done: 'Rampung',
    error: 'Kasalahan',
    expand: 'Kembangkeun',
    failed: 'Gagal',
    formatJson: 'Pormat JSON',
    free: 'Gratis',
    loading: 'Ngamuat…',
    notSet: 'Teu disetél',
    refresh: 'Muat deui',
    remove: 'Pupus',
    replace: 'Ganti',
    retry: 'Coba deui',
    run: 'Jalankeun',
    send: 'Kirim',
    set: 'Setél',
    skip: 'Lewatkeun',
    update: 'Apdét',
    on: 'Aktif',
    off: 'Nonaktif',
    tryHint: term => `Coba “${term}”`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'Koneksi ka gateway hilang',
      gatewaySignInRequired: 'Perlu masuk gateway',
      ipcBridgeUnavailable: 'Jembatan IPC Desktop teu aya.',
      backgroundExited: 'Proses latar OpenAmer keluar.',
      backgroundExitedDuringStartup: 'Proses latar OpenAmer keluar saat startup.',
      backendStopped: 'Backend dihentikeun',
      desktopBootFailed: 'Boot desktop gagal'
    },
    failure: {
      title: 'OpenAmer teu bisa start',
      description:
        'Gateway latar teu muncul. Coba salah sahiji langkah pulih di handap. Teu aya anu ngahapus obrolan atawa setting anjeun.',
      remoteTitle: 'Perlu masuk gateway remote',
      remoteDescription:
        'Sesi gateway remote anjeun kadaluwarsa. Masuk deui pikeun nyambung deui. Teu aya anu ngahapus obrolan atawa setting anjeun.',
      retry: 'Coba deui',
      repairInstall: 'Reparasi install',
      useLocalGateway: 'Gunakan gateway lokal',
      gatewaySettings: 'Setting gateway',
      back: 'Kembali',
      openLogs: 'Buka log',
      repairHint: 'Reparasi jalankeun deui installer jeung bisa maké waktu sababaraha menit di mesin anyar.',
      signOutAndSignIn: 'Keluar & masuk',
      remoteFailureHint: 'Tik URL gateway jeung masuk di setting gateway, atawa alihkeun ka gateway lokal.',
      hideRecentLogs: 'Nyembunyikeun log anyar',
      showRecentLogs: 'Nembongkeun log anyar',
      signedInTitle: 'Sudah masuk',
      signedInMessage: 'Nyambung deui ka gateway remote…',
      signInIncompleteTitle: 'Masuk teu lengkap',
      signInIncompleteMessage: 'Jendela log in ditutup sadurunge otentikasi rampung.',
      signInFailed: 'Masuk gagal',
      signInToRemoteGateway: 'Masuk ke gateway jauh',
      identityProvider: 'penyedia identitas anjeun',
      remoteSignInHint: signInLabel =>
        `Metu saka sesi browser remote sing wis disimpen, banjur mbukak ${signInLabel}. Gunakake gateway lokal kanggo ganti menyang backend bundled.`,
      signInWithProvider: provider => `Mlebu nganggo ${provider}`
    },
    ready: 'OpenAmer Desktop siap',
    steps: {
      connectingGateway: 'Nghubungkeun gateway desktop live',
      loadingSettings: 'Ngamuat setting OpenAmer',
      loadingSessions: 'Ngamuat sesi kanyar',
      startingDesktopConnection: 'Mimiti koneksi desktop',
      startingOpenAmerDesktop: 'Mimiti OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Boot desktop gagal: ${message}`
  },
  fileMenu: {
    revealFileManager: 'Buka Folder Indung',
    revealInSidebar: 'Tunjukkeun di filetree',
    copyPath: 'Salin Path',
    copyRelativePath: 'Salin Path Relatif',
    rename: 'Ganti Nami…',
    delete: 'Hapus',
    renameTitle: 'Ganti Nami',
    renameLabel: 'Nami Anyar',
    deleteBody: 'Ieu bakal dipindahkeun ka Sampah — anjeun bisa ngembalikeun ti dieu.',
    pathCopied: 'Path disalin',
    revealFinder: 'Témbongkeun dina Finder',
    revealExplorer: 'Témbongkeun dina File Explorer',
    deleteTitle: name => `Busak ${name}?`
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs nolak kunci API (401).',
      gatewayAuthFailed: 'Otentikasi gateway gagal — cek API_SERVER_KEY anjeun.',
      methodNotAllowed: 'Backend desktop nolak permintaan ieu (405 Metode Dilarang). Coba restart OpenAmer Desktop.',
      microphonePermission: 'Izin mikrofon ditolak.',
      openaiRejectedApiKey: 'OpenAI nolak kunci API.',
      openaiTtsNeedsKey: 'OpenAI TTS butuh VOICE_TOOLS_OPENAI_KEY atawa OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT butuh ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI nolak kunci API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Konfigurasi ucapan-ke-teks pikeun nggunakake mode swara.',
      couldNotStartSession: 'Teu bisa ngawengi sesi swara',
      microphoneAccessDenied: 'Akses mikrofon ditolak.',
      microphoneConstraintsUnsupported: 'Kendala mikrofon teu didukung ku perangkat ieu.',
      microphoneFailed: 'Mikrofon gagal',
      microphoneInUse: 'Mikrofon sudah digunakeun ku aplikasi lianna.',
      microphonePermissionDenied: 'Izin mikrofon ditolak.',
      microphoneStartFailed: 'Teu bisa ngawengi perekaman mikrofon.',
      microphoneUnsupported: 'Runtime ieu teu mendukung perekaman mikrofon.',
      noMicrophone: 'Teu ketemu mikrofon.',
      noSpeechDetected: 'Teu ketemu ucapan',
      playbackFailed: 'Pemutaran swara gagal',
      recordingFailed: 'Perekaman swara gagal',
      transcriptionFailed: 'Transkripsi swara gagal',
      transcriptionUnavailable: 'Transkripsi swara teu aya dina pikeun.',
      tryRecordingAgain: 'Coba ngrékam maneh.',
      unavailable: 'Swara teu aya'
    },
    region: 'Notifikasi',
    hide: 'Nyeun',
    show: 'Nembongkeun',
    clearAll: 'Hapus sakabeh',
    dismiss: 'Tutup notifikasi',
    details: 'Detail',
    copyDetail: 'Salin detail',
    copyDetailFailed: 'Teu bisa nyalin detail notifikasi',
    backendOutOfDateTitle: 'Backend usang',
    backendOutOfDateMessage:
      'Backend OpenAmer anjeun loba nu ieu build desktop, tina ieu bisa teu jalan bener. Diupdate supaya cocog.',
    installMethodUnsupportedTitle: 'Cara pasang teu didukung',
    updateReadyTitle: 'Update siap',
    seeWhatsNew: 'Lihat anyar naon',
    native: {
      approvalTitle: 'Persetujuan diperlukéan',
      approveAction: 'Setuju',
      rejectAction: 'Tolak',
      inputTitle: 'Masukan diperlukéan',
      inputBody: 'OpenAmer nunggu tanggapan anjeun.',
      turnDoneTitle: 'OpenAmer rampung',
      turnDoneBody: 'Tanggapan geus siap.',
      turnErrorTitle: 'Giliran gagal',
      backgroundDoneTitle: 'Tugas latar rampung',
      backgroundFailedTitle: 'Tugas latar gagal',
      creditsTitle: 'Kredit'
    },
    updateOpenAmer: 'Apdét OpenAmer',
    more: count => `${count} deui ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} parobahan anyar${count === 1 ? '' : 's'} sayaga.`
  },
  billingBlock: {
    titleOpenamer: 'Kredit OpenAmer habis',
    fallbackMessage: 'Akun anjeun keurangan kredit. Tambah kredit pikeun neruskeun.',
    openBilling: 'Buka tagihan',
    addCredits: 'Tambah kredit',
    dismiss: 'Tutup',
    titleProvider: provider => `Kredit entek — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Nyembunyikeun sidebar',
    showSidebar: 'Tunjukkeun sidebar',
    search: 'Keurian',
    searchTitle: 'Mangkeur sesi, tampilan, jeung aksi',
    swapSidebarSides: 'Tukar sisi sidebar',
    swapSidebarSidesTitle: 'Tukar sisi sesi jeung browser file',
    hideRightSidebar: 'Nyembun sidebar kanan',
    showRightSidebar: 'Tunjukkeun sidebar kanan',
    muteHaptics: 'Bisukeun haptik',
    unmuteHaptics: 'Nyengakeun haptik',
    openSettings: 'Buka setelan',
    openStarmap: 'Buka grafik memori',
    openKeybinds: 'Pangguh pangguh papan ketik',
    layoutEditor: 'Editor tata letak',
    layoutEditorTitle: 'Editor tata letak — ⌘-klik ngareset tata letak',
    minimize: 'Kecilkeun',
    maximize: 'Gedekeun',
    closeWindow: 'Tutup'
  },
  language: {
    label: 'Basa',
    description: 'Pilih basa untuk antarmuka desktop.',
    saving: 'Nyinimpan basa…',
    saveError: 'Pembaruan basa gagal',
    switchTo: 'Ganti basa',
    searchPlaceholder: 'Keur basa…',
    noResults: 'Teu temuan basa'
  },
  settings: {
    closeSettings: 'Tutup setelan',
    exportConfig: 'Ekspor konfigurasi',
    importConfig: 'Impor konfigurasi',
    resetToDefaults: 'Setel ulang ke default',
    resetConfirm: 'Setel ulang semua setelan ke default OpenAmer?',
    exportFailed: 'Ekspor gagal',
    resetFailed: 'Setel ulang gagal',
    nav: {
      providers: 'Penyedia',
      providerAccounts: 'Akun',
      providerApiKeys: 'Kunci API',
      providerCustomEndpoints: 'Titik Ahir Kustom',
      gateway: 'Gerbang',
      apiKeys: 'Alat & Konci',
      keybinds: 'Pintasan Kibor',
      keysTools: 'Alat',
      keysSettings: 'Setélan',
      archivedChats: 'Obrolan Arsip',
      about: 'Ngeunaan',
      billing: 'Tagihan',
      notifications: 'Bewara',
      plugins: 'Panyambung',
      mcp: 'MCP',
      groups: {
        chat: 'Obrolan & waleran',
        connect: 'Aksés & konci',
        behavior: 'Paripolah',
        surface: 'Antarbeun',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Pintonan',
        language: 'Basa',
        pet: 'Pangiring',
        theme: 'Téma'
      },
      modelViews: {
        main: 'Modél utama',
        fallback: 'Modél cadangan',
        auxiliary: 'Modél bantu',
        subagents: 'Subagén',
        moa: 'Campuran Agén'
      }
    },
    plugins: {
      empty: 'Belum ngagunakeun plugin desktop.',
      kinds: {
        bundled: 'dibungkus',
        disk: 'di disk',
        runtime: 'waktu jalan'
      },
      title: 'Panyambung Desktop',
      blurb:
        'Éksténsi UI dimuatkeun kana aplikasi ieu — dibuntel sareng build, atanapi dilebetkeun kana polder desktop-plugins (kaasup anu ditulis ku OpenAmer). Nganonaktifkeun bakal ngaluarkeun panyambung sacara langsung sareng tetep saatos di-restart.',
      openFolder: 'Buka polder panyambung',
      rescan: 'Pindai deui',
      reveal: 'Témbongkeun dina pangatur file',
      enable: 'Aktifkeun',
      disable: 'Nonaktifkeun',
      count: n => `${n} geus dipasang`,
      failed: 'gagal',
      manage: 'Kelola plugin agén'
    },
    notifications: {
      title: 'Notifikasi',
      intro:
        'Notifikasi desktop asli, terpisah tina toast in-app. Ieu perangkat-lokal — sabaraha komputer nyimpen setting na deui.',
      enableAll: 'Nganaktikeun notifikasi',
      enableAllDesc: 'Saklar induk. Matikeun pikeun nyenyepkeun notifikasi sabaraha di handap.',
      focusedHint: 'Alert panungtukan deui nyala nalika OpenAmer di latar.',
      kinds: {
        approval: {
          label: 'Dibutuhkeun persetujuan',
          description: 'Perintah nunggu anjeun pikeun setuju atawa nolak.'
        },
        input: {
          label: 'Dibutuhkeun input',
          description: 'OpenAmer nanya atawa butuh password/rahasia.'
        },
        turnDone: {
          label: 'Respons siap',
          description: 'Giliran rampung nalika OpenAmer di latar.'
        },
        turnError: {
          label: 'Giliran gagal',
          description: 'Giliran rampung ku kasalahan.'
        },
        backgroundDone: {
          label: 'Tugas latar rampung',
          description: 'Perintah terminal latar rampung.'
        },
        credits: {
          label: 'Alert kredit',
          description: 'Akses kredit diendhegake utawa dipulihake.'
        }
      },
      test: 'Kirim notifikasi tes',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasi mlaku.',
      testSent: 'Tes wis dikirim. Yen ora ana sing muncul, priksa ijin notifikasi OS lan Fokus/Aja Ganggu.',
      testUnsupported: 'Sistem iki ora ndhukung notifikasi asli.',
      completionSoundTitle: 'Swara Rampung',
      completionSoundDesc: 'Muni nalika giliran agen rampung. Pilih preset lan pratinjau ing kene.',
      completionSoundPreview: 'Sawangan'
    },
    searchPlaceholder: {
      keys: 'Mangga API keys...',
      mcp: 'Mangga server MCP...',
      sessions: 'Mangga sesi arsip...',
      about: 'Babagan OpenAmer Desktop',
      config: 'Goleki setelan...',
      gateway: 'Koneksi gateway...'
    },
    modeOptions: {
      light: {
        label: 'Terang',
        description: 'Permukaan desktop terang'
      },
      dark: {
        label: 'Gelap',
        description: 'Ruang kerja anti silau'
      },
      system: {
        label: 'Sistim',
        description: 'Ikut tampilan OS'
      }
    },
    appearance: {
      title: 'Tampilan',
      intro:
        'Ieu preferensi tampilan desktop deui. Mode ngontrol kecerahan; tema ngontrol palet aksen jeung gaya permukaan obrolan.',
      colorMode: 'Mode Warna',
      colorModeDesc: 'Pilih mode tetep atawa biar OpenAmer ngikuti setting sistim anjeun.',
      toolViewTitle: 'Tampilan Panggilan Alat',
      toolViewDesc: 'Produk nyembunyikeun payload alat mentah; Teknis nudokeun input/output lengkap.',
      uiScaleTitle: 'Skala UI',
      translucencyTitle: 'Translucensi Jendela',
      translucencyDesc: 'Lihat desktop anjeun tina jendela sakabeh. macOS jeung Windows deui.',
      backdropTitle: 'Latar Obrolan',
      backdropDesc: 'Gambar patung kabur di likur obrolan.',
      embedsTitle: 'Sisipan Embeds',
      embedsDesc:
        'Pratinjau kaya muat tina situs pihak katilu (YouTube, X, …). Tanya nudokeun placeholder sagantosna diizinkan; Selalu muat otomatis; Mati tetep link biasana.',
      embedsAsk: 'Tanya',
      embedsAlways: 'Selalu',
      embedsOff: 'Mati',
      product: 'Produk',
      productDesc: 'Aktivitas alat ramah manusa jeung ringkasan singkat.',
      technical: 'Teknis',
      technicalDesc: 'Kasertakeun args/hasil alat mentah jeung detail tingkat luhur.',
      themeTitle: 'Tema',
      themeDesc: 'Palet desktop deui. Mode dipilih diterapkeun di luhur.',
      installTitle: 'Pasang tina VS Code',
      installDesc:
        'Sisipkeun id ekstensi Marketplace (contohna dracula-theme.theme-dracula) pikeun ngubah tema warna na dadi palet desktop.',
      installButton: 'Pasang',
      installing: 'Mangpasang…',
      installError: 'Teu bisa ngapasang tema ieu.',
      removeTheme: 'Buang tema',
      importedBadge: 'Diimpor',
      pet: {
        title: 'Peliharaan',
        intro:
          'Adopsi maskot petdex animasi anu melayang di luhur app jeung mereaksikeun OpenAmer — larian saatos tool dieksekusi, nurayakeun ka sukses, sedih ka error.',
        restartHint:
          'Pet butuh restart cepat — app anu jalan dimimitian sadurunge fitur ieu ditambahkeun. Tutup jeung buka deui OpenAmer, banjur balik kemari.',
        on: 'Nyalain',
        off: 'Matiin',
        scaleTitle: 'Ukuran',
        scaleDesc: 'Ubah ukuran maskot melayang. Berlaku sakabeh instan.',
        roamTitle: 'Jalan-jalan',
        roamDesc: 'Biar pet jalan-jalan di jendela sorangan saatos idle.',
        chooseTitle: 'Pilih pet',
        chooseDesc: 'Milih siji ngan install (lamun diperlukeun) jeung njieun aktif.',
        searchPlaceholder: 'Cari pet…',
        unreachable: 'Teu bisa nyampe petdex gallery. Cek koneksi jeung buka deui halaman ieu.',
        installedTag: 'terinstall',
        generatedTag: 'Dihasilkeun',
        deleteBody: 'Ieu ngahapus pet permanen — teu bisa di-reinstall.',
        deleteConfirm: 'Hapus',
        renameTitle: 'Ganti nama pet',
        renamePlaceholder: 'Ngarankeun pet anjeun',
        renameSave: 'Simpen',
        noneAvailable: 'Teu aya pet anu bisa dinyalakeun saénggé.',
        turnOnFailed: 'Teu bisa nyalakeun peliharaan.',
        turnOffFailed: 'Teu bisa matikeun peliharaan.',
        noMatch: query => `Ora ana kewan sing cocog karo "${query}".`,
        countCapped: (cap, total) => `Nampilake ${cap} saka ${total} — ketik kanggo nyaring.`,
        count: n => `${n} piaraan${n === 1 ? '' : 's'}.`,
        uninstall: name => `Uninstal ${name}`,
        delete: name => `Busak ${name}`,
        deleteTitle: name => `Busak ${name}?`,
        rename: name => `Jenengake maneh ${name}`,
        exportPet: name => `Ékspor ${name}`,
        adoptFailed: slug => `Ora bisa ngadopsi ${slug}`,
        uninstallFailed: slug => `Ora bisa uninstal ${slug}`,
        renameFailed: slug => `Ora bisa jenengake maneh ${slug}`,
        exportFailed: slug => `Ora bisa ekspor ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Ngatur ukuran teks lan kontrol ing kabeh aplikasi. Cmd/Ctrl karo +, - lan 0 uga bisa. Saiki: ${percent}%.`,
      embedsReset: (count: number) => `Setel ulang ${count} diidinan ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Disimpen kanggo profil ${profile} — saben profil nduweni tema dhewe.`,
      installPlaceholder: 'pamedal.éksténsi',
      installed: name => `Wis masang “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Héjo néon dina hideung — terminal matrix',
        ember: 'Beureum haneut jeung perunggu — suasana forge',
        midnight: 'Biru-ungu jero jeung aksen tiis',
        mono: 'Skala kulawu bersih — minimal jeung fokus',
        openamer: 'Nétral kaca jeung aksen biru OpenAmer',
        'openamer-2026': 'Kulawu nétral, aksi ampir hideung, komposer pil — standar 2026',
        slate: 'Biru slate tiis — téma pamekar fokus',
        'openamer-2027': 'Kanvas kertas berlapis, poék obsidian, hiji sinyal biru — standar 2027'
      },
      themeSearchPlaceholder: 'Pilari téma anjeun atawa VS Code Marketplace…',
      themeMarketplaceTag: 'Ti VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Versi teu kasedya',
      updates: 'Parobahan',
      checkNow: 'Tiksa ayeuna',
      checking: 'Mangtiksa…',
      seeWhatsNew: 'Bukeur anyar na',
      updateNow: 'Parobahan ayeuna',
      releaseNotes: 'Catetan rilis',
      onLatest: 'Anjeun dina versi anyar pungkung.',
      installing: 'Parobahan sedeng dipasang.',
      cantUpdate: 'Build ieu teu bisa ngarobahan deui tina luhur app.',
      cantReach: 'Urang teu bisa nyampeun server pembaruan.',
      tapCheck: 'Tepuk "Tiksa ayeuna" pikeun nyeusik pembaruan.',
      justNowSuffix: '· ayeuna',
      automaticUpdates: 'Pembaruan otomatis',
      automaticUpdatesDesc:
        'OpenAmer mangtiksa pembaruan otomatis di latar jeung ngaberi tahu anjeun lamun aya anu siap.',
      never: 'Teu kala',
      justNow: 'Ayeuna',
      heading: 'OpenAmer Méja Gawé',
      version: value => `Vérsi ${value}`,
      updateReady: count => `Pembaruan anyar geus siap (ngawengku ${count} parobahan${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kapan terakhir dipriksa ${age}`,
      branchCommit: (branch, commit) => `Cabang ${branch} · Komit ${commit}`,
      minAgo: count => `${count} menit ka tukang`,
      hoursAgo: count => `${count} jam ka tukang`,
      daysAgo: count => `${count} poé katukang`
    },
    credentials: {
      saving: 'Nyeun',
      pasteKey: 'Tempelkeun key',
      optional: 'Opsional',
      enterValueFirst: 'Masukeun nilai sadayana.',
      couldNotSave: 'Teu bisa nyimpen kredensial.',
      remove: 'Hapus',
      getKey: 'Dapatkeun key',
      pasteLabelKey: label => `Tempel kunci ${label}`
    },
    envActions: {
      credentialActions: 'Aksi kredensial',
      manageInKeys: 'Kelola di API Keys',
      docs: 'Dokumen',
      hideValue: 'Nyembunyikeun nilai',
      revealValue: 'Nampikeun nilai',
      replace: 'Ganti',
      set: 'Setel',
      clear: 'Hapus',
      actionsFor: label => `Tindakan kanggo ${label}`
    },
    gateway: {
      loading: 'Muatan setelan gateway...',
      unavailableTitle: 'Setelan gateway teu tersedia',
      unavailableDesc: 'Jembatan IPC desktop teu nampikeun setelan gateway.',
      title: 'Koneksi Gateway',
      intro:
        'OpenAmer Desktop ngawengku gateway lokal deui ku standar. Gunakeun gateway remote lamun anjeun badé aplikasi ieu ngontrol backend OpenAmer anu sudah jalan di mesin lianna atawa di likur proxy anu dipercaya. Pili profil di handap supadosna mibanda remote host deui.',
      appliesTo: 'Berlaku pikeun',
      allProfiles: 'Sakabeh profil',
      defaultConnection: 'Koneksi standar pikeun sabaraha profil anu teu mibanda override deui.',
      envOverrideTitle: 'Variabel lingkungan ngontrol sesi desktop ieu.',
      envOverrideDesc:
        'Hapus OPENAMER_DESKTOP_REMOTE_URL jeung OPENAMER_DESKTOP_REMOTE_TOKEN pikeun nggunakeun setelan anu disimpen di handap.',
      modeTitle: 'Mode koneksi',
      localTitle: 'Gateway lokal',
      localDesc: 'Mimiti backend Openamer pribadi di localhost. Ieu default jeung jalan offline.',
      inheritTitle: 'Gunakan gateway default',
      inheritDesc: 'Buang override profil ieu jeung gunakan koneksi default.',
      remoteTitle: 'Gateway remote',
      remoteDesc: 'Hubungkeun shell desktop ieu ka backend Openamer remote.',
      remoteAuthHint:
        'Gateway hosted ngagunakeun OAuth atawa username jeung password; self-hosted bisa ngagunakeun session token.',
      cloudDesc: 'Masuk sakedung ke OpenAmer Cloud jeung pilih agent di akun anjeun — teu perlu URL.',
      cloudSignIn: 'Masuk ke OpenAmer Cloud',
      cloudSignedIn: 'Sudah masuk ke OpenAmer Cloud',
      cloudNeedsSignIn: 'Masuk ke OpenAmer Cloud pikeun nempo agent di akun anjeun.',
      cloudSignedInDesc: 'Anjeun sudah masuk. Pilih agent di handap; session refresh otomatis.',
      cloudAgentsTitle: 'Agent anjeun',
      cloudOrgPickerTitle: 'Pilih organisasi',
      cloudOrgSelect: 'Pilih',
      cloudOrgChange: 'Ganti org',
      cloudLoadingAgents: 'Muat agent anjeun…',
      cloudNoAgents: {
        before: 'Teu kaheulan ajen di akun ieu. Gawé sabaraha di',
        after: ', banar muarif.',
        linkText: 'portal OpenAmer'
      },
      cloudRefresh: 'Muarif',
      cloudConnect: 'Nyangkeun',
      cloudConnecting: 'Nyangkeun…',
      cloudDiscoverFailed: 'Teu bisa muat ajen OpenAmer Cloud anjeun',
      cloudConnectFailed: 'Teu bisa nyangkeun ka ajen ieu',
      cloudSignInFailed: 'Masuk OpenAmer Cloud gagal',
      cloudSignedOutTitle: 'Keluar tina OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesi OpenAmer Cloud dibersihkeun.',
      cloudConnectedTitle: 'Tersambung',
      cloudConnectedPill: 'Tersambung',
      cloudAgentProvisioning: 'Nyiapkeun…',
      remoteUrlTitle: 'URL Jauh',
      remoteUrlDesc: 'URL dasar pikeun backend dashboard jauh. Awalan path didukung, contona /openamer.',
      probing: 'Ngecek cara gateway ieu otentikasi…',
      probeError: 'Teu bisa capai gateway ieu saeng. Cek URL — metode auth bakal muncul lamun merespon.',
      signedIn: 'Sudah masuk',
      signIn: 'Masuk',
      signOut: 'Meteu',
      authTitle: 'Autentikasi',
      authSignedInPassword: 'Ieu gateway nggunakeun username jeung password. Anjeun aya di luhur; sesi anyar otomatis.',
      authSignedInOauth: 'Ieu gateway nggunakeun OAuth. Anjeun aya di luhur; sesi anyar otomatis.',
      authNeedsPassword:
        'Ieu gateway nggunakeun username jeung password. Masuk kanggo ngotorisasi aplikasi desktop ieu.',
      tokenTitle: 'Token sesi',
      tokenDesc: 'Token sesi dashboard kanggo akses REST jeung WebSocket. Kosongkeun kanggo nyimpen token disimpen.',
      savedToken: 'disimpen',
      pasteSessionToken: 'Tempel token sesi',
      testRemote: 'Uji remote',
      saveForRestart: 'Simpen pikeun restart saeutik',
      saveAndReconnect: 'Simpen jeung sambung maneh',
      diagnostics: 'Diagnostik',
      diagnosticsDesc: 'Tontongkeun desktop.log di file manager anjeun — berguna lamun gateway gagal mulai.',
      openLogs: 'Buka log',
      incompleteTitle: 'Gateway remote teu lengkap',
      incompleteSignIn: 'Masukkeun URL remote jeung masuk sadurunge ngalikeun ka remote.',
      incompleteToken: 'Masukkeun URL remote jeung token sesi sadurunge ngalikeun ka remote.',
      incompleteSignInTest: 'Masukkeun URL remote jeung masuk sadurunge ngauji.',
      incompleteTokenTest: 'Masukkeun URL remote jeung token sesi sadurunge ngauji.',
      enterUrlFirst: 'Masukkeun URL remote pisan.',
      restartingTitle: 'Koneksi gateway ngaresti',
      savedTitle: 'Sétélan gateway disimpen',
      restartingMessage: 'OpenAmer Desktop bakal nyambung maneh ngagunakeun sétélan anu disimpen — shell tetep kabeuk.',
      savedMessage: 'Disimpen pikeun restart séjén.',
      reachableTitle: 'Gateway remote bisa dicapai',
      signedOutTitle: 'Sudah keluar',
      signedOutMessage: 'Sesi gateway remote dibersihkeun.',
      failedLoad: 'Sétélan gateway gagal dimuat',
      signInFailed: 'Masuk gagal',
      signOutFailed: 'Keluar gagal',
      testFailed: 'Tes gateway remote gagal',
      applyFailed: 'Teu bisa nganjangkeun sétélan gateway',
      saveFailed: 'Teu bisa nyimpen sétélan gateway',
      sshTitle: 'Nyambung lewat SSH',
      sshDesc:
        'OpenAmer dilancarkan di remote lewat SSH jeung ditunnel kana ieu app — teu kudu nganjangkeun nawaasana. Mibanda akses SSH key-based anu lumangsung ka host.',
      sshTrustHint: 'Host key pisan anu ditampikeun dipercaya jeung dipin; robah séjén gagal ditutup.',
      sshHostDesc: 'user@host, atawa alias Host tina ~/.ssh/config.',
      sshHostPick: 'Pilih host…',
      sshHostPickDesc: 'Alias Host tina ~/.ssh/config, atawa Custom pikeun ngetik deui.',
      sshHostCustom: 'Custom (masukkeun manual)…',
      sshUserTitle: 'Pamaké',
      sshUserDesc: 'Kosong = ~/.ssh/config atawa pamaké saiki.',
      sshUserPlaceholder: 'tina ~/.ssh/config',
      sshPortDesc: 'Kosong = 22 atawa port ~/.ssh/config.',
      sshKeyTitle: 'Berkas identitas',
      sshKeyDesc: 'Jalur kunci pribadi. Kosong = ssh-agent atawa ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Jalur OpenAmer (opsional)',
      sshOpenAmerPathDesc: 'Jalur lengkap ke binary openamer jauh. Kosong = auto-detect.',
      sshOpenAmerPathPlaceholder: 'otomatis-deteksi',
      sshTestConnection: 'Uji SSH',
      sshConnect: 'Koneksi',
      sshButtonsHint: 'Simpan berlaku di peluncuran salajengna. Koneksi nyambungkeun saiki.',
      sshIncompleteHost: 'Masukkeun host SSH sadurunge nyambung.',
      sshErrUnreachable: 'Teu bisa nyampeun host ieu lewat SSH. Cek host, port, jeung jaringan anjeun.',
      sshErrAuth:
        'Otentikasi SSH gagal. Muat kunci anjeun ke ssh-agent (ssh-add) atawa tetepkeun IdentityFile di ~/.ssh/config — OpenAmer njalankan ssh non-interaktif.',
      sshErrHostKey:
        'Kunci host TELAH BERUBAH salaku anjeun kasep nyambung. Pastikeun ieu diharapkeun, terus jalakkeun ssh-keygen -R <host> jeung nyambung deui.',
      envOverride: 'override env',
      profileConnection: profile =>
        `Koneksi mung digunakake nalika “${profile}” dadi profil aktif. Pilih Gunakake gateway default kanggo mbusak override-ne.`,
      cloudTitle: 'Awan OpenAmer',
      cloudSignInTitle: 'Awan OpenAmer',
      cloudOrgRole: role => `Peran: ${role}`,
      cloudConnectedTo: name => `Koneksi menyang ${name}.`,
      cloudStatusLabel: status => `Kaayaan: ${status}`,
      signInWith: provider => `Mlebu nganggo ${provider}`,
      authNeedsOauth: provider =>
        `Gateway iki nggunakake OAuth. Mlebu nganggo ${provider} kanggo menehi wewenang aplikasi desktop iki.`,
      existingToken: value => `Token sing ana ${value}`,
      connectedTo: (baseUrl, version) => `Koneksi menyang ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Inang',
      sshHostPickTitle: 'Inang',
      sshPortTitle: 'Palabuhan',
      sshReachable: (host, platform) => `Bisa dijangkau: ${host} (${platform}) — OpenAmer ditemokake`,
      sshErrNotInstalled:
        'OpenAmer ora dipasang ing host remote. Pasang ing kono (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) utawa setel path OpenAmer.',
      sshErrPlatform:
        'Platform remote ora didhukung. Mode SSH OpenAmer Desktop ndhukung host remote Linux, macOS, lan Windows.',
      sshErrTimeout: 'Koneksi SSH timeout. Host mbokmenawa ora bisa dijangkau utawa lagi turu.',
      sshErrUpdateRequired: 'Apdet OpenAmer dina inang jauh saméméh nyambung ku SSH Desktop.',
      sshErrUnknown: 'Sambungan SSH gagal.'
    },
    config: {
      none: 'Teu aya',
      noneParen: '(teu aya)',
      builtinOnly: 'Ngan bawaan',
      notSet: 'Teu ditetepkeun',
      commaSeparated: 'nilai dipisahkeun koma',
      loading: 'Muatan konfigurasi OpenAmer...',
      emptyTitle: 'Teu aya anu dikonfigurasi',
      emptyDesc: 'Bagéan ieu teu aya setting anu bisa dirobah.',
      failedLoad: 'Setting gagal dimuatan',
      autosaveFailed: 'Panyimpanan otomatis gagal',
      imported: 'Konfigurasi diimpor',
      invalidJson: 'JSON konfigurasi teu sah',
      keepAwakeTitle: 'Tetepkeun komputer henteu sare',
      keepAwakeDesc: 'Cegah mesin sare panjang/malam supaya proses tetep jalan. Layar bisa redup.'
    },
    mcp: {
      catalogEmpty: 'Teu aya entri katalog anu tersedia.',
      catalogInstalled: 'Teraspasang',
      catalogEnabled: 'Aktif',
      catalogNeedsInstall: 'Perlu dibangun',
      catalogInstall: 'Pasang',
      catalogInstalling: 'Sedang dipasang...',
      catalogEnvRequired: 'Isikeun nilai anu diperlukan sadurunge pasang.',
      statusConnecting: 'Nghubungkeun…',
      statusNeedsAuth: 'Perlu otentikasi',
      statusError: 'Kesalahan',
      statusOff: 'Mati',
      allServers: 'Sakabeh server',
      authenticatedTitle: 'Tereotentikasi',
      waitingForBrowser: 'Nunggu browser…',
      authenticate: 'Otentikasi',
      unsavedConnect: 'Belum disimpan — simpan mcp.json pikeun nghubungkeun.',
      noOutput: 'Belum aya output.',
      loading: 'Ngamuat pangladén MCP...',
      failedLoad: 'Gagal ngamuat konfigurasi MCP',
      nameRequiredTitle: 'Ngaran wajib dieusian',
      nameRequiredMessage: 'Béré konci konfigurasi pikeun pangladén MCP ieu.',
      objectRequired: 'Konfigurasi pangladén kudu mangrupa obyék JSON',
      invalidJson: 'JSON MCP teu sah',
      saveFailed: 'Gagal nyimpen',
      removeFailed: 'Gagal mupus',
      gatewayUnavailableTitle: 'Gerbang teu sadia',
      gatewayUnavailableMessage: 'Sambungkeun deui gateway saméméh ngamuat ulang MCP.',
      reloadedTitle: 'Pakakas MCP dimuat ulang',
      reloadedMessage: 'Skéma pakakas anyar dilarapkeun dina giliran anyar.',
      reloadFailed: 'Gagal ngamuat ulang MCP',
      savedTitle: 'Pangladén MCP disimpen',
      savedMessage: name => `${name} dilarapkeun sanggeus MCP dimuat ulang.`,
      newServer: 'Pangladén anyar',
      reload: 'Muat ulang MCP',
      reloading: 'Nuju ngamuat ulang...',
      emptyTitle: 'Teu aya pangladén MCP',
      emptyDesc: 'Tambahkeun pangladén stdio atawa HTTP pikeun nyadiakeun pakakas MCP.',
      disabled: 'ditumpurkeun',
      editServer: 'Édit pangladén',
      name: 'Ngaran',
      serverJson: 'JSON pangladén',
      remove: 'Hapus',
      saveServer: 'Simpen pangladén',
      test: 'Uji sambungan',
      testing: 'Nuju nguji...',
      testOk: count => `Nyambung — ${count} pakakas${count === 1 ? '' : 's'} sayaga`,
      testFailed: 'Sambungan gagal',
      enableServer: name => `Aktipkeun ${name}`,
      disableServer: name => `Nonaktipkeun ${name}`,
      serverEnabled: name => `${name} diaktipkeun — lumaku pikeun sési anyar.`,
      serverDisabled: name => `${name} dipareuman — lumaku pikeun sési anyar.`,
      toggleFailed: name => `Gagal ngarobah ${name}`,
      tabServers: 'Pangladén',
      tabCatalog: 'Katalog',
      catalogLoading: 'Ngamuat katalog MCP...',
      catalogLoadFailed: 'Katalog MCP gagal dimuat',
      catalogInstallStarted: name => `Masang ${name}... lumaku pikeun sési anyar sanggeus réngsé.`,
      catalogInstallFailed: name => `Gagal masang ${name}`,
      catalogEnvPrompt: name => `${name} merlukeun kredénsial`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} diaktipkeun`,
      authenticatedMessage: (server, count) => `${server}: ${count} pakakas`,
      enableTool: tool => `Aktipkeun ${tool}`,
      disableTool: tool => `Pareuman ${tool}`
    },
    model: {
      loading: 'Muatan konfigurasi model...',
      appliesDesc: 'Berlaku pikeun sesi anyar. Gunakeun pemilih model di komposer pikeun ganti chat aktif.',
      provider: 'Penyedia',
      tasks: {
        compression: {
          label: 'Kompresi',
          hint: 'Kompaksi konteks'
        },
        skills_hub: {
          label: 'Pusat keterampilan',
          hint: 'Pencarian keterampilan'
        },
        approval: {
          label: 'Persetujuan',
          hint: 'Otomatis setuju cerdas'
        },
        mcp: {
          hint: 'Routing alat MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generate judul',
          hint: 'Judul sesi'
        },
        curator: {
          label: 'Kurator',
          hint: 'Tinjauan penggunaan keterampilan'
        },
        vision: {
          hint: 'Analisis gambar',
          label: 'Paningal'
        },
        web_extract: {
          label: 'Ekstrak web',
          hint: 'Ringkasan halaman'
        }
      },
      applying: 'Ngalakkeun...',
      defaultsLabel: 'Default',
      reasoning: 'Pikiran',
      reasoningOff: 'Mati',
      defaultsFailed: 'Gagal simpan default model',
      auxiliaryTitle: 'Model bantuan',
      resetAllToMain: 'Reset saluyu ka utama',
      auxiliaryDesc: 'Tugas bantuan jalan di model utama. Tetepkeun model khusus pikeun override.',
      setToMain: 'Tetepkeun ka utama',
      change: 'Rubah',
      autoUseMain: 'otomatis · gunakeun model utama',
      providerDefault: '(default provider)',
      fallbackAdd: 'Tambah cadangan',
      fallbackEmpty: 'Teu aya model cadangan — default dipake kecuali gagal.',
      notInCatalog: 'Teu aya di daftar model provider — bisa fallback ka cadangan.',
      model: 'Modél',
      moaDesc:
        'Konpigurasi prését anu dingaranan anu muncul salaku modél dina panyadia Mixture of Agents. Agregator nyaéta modél anu nindakan - éta ngajalankeun unggal léngkah tina loop alat jeung lolobana biaya jalan ditagihkeun ka panyadiana.',
      staleAux: (count, names, provider) =>
        `${count} tugas bantu${count === 1 ? '' : 's'} (${names}) tetep dijalankeun dina ${provider}, lain modél utama anjeun.`,
      otherProviders: 'panyadia séjén',
      setDefault: 'Atur standar',
      addPreset: 'Tambah prését',
      addReference: 'Tambah modél rujukan',
      aggregator: 'Agregator'
    },
    providers: {
      disconnectInTerminal: 'Putuskeun (ngajalankeun perintah paninggalan di terminal)',
      removedTitle: 'Akun katinggalan',
      noProviderKeys: 'Teu aya kunci API provider.',
      searchKeys: 'Kasari provider…',
      noKeysMatch: 'Teu aya provider anu cocog jeung kasarian anjeun.',
      localEndpoint: {
        title: 'Lokal / endpoint kustom',
        description: 'Arahkeun OpenAmer kana endpoint OpenAI-kompatibel saha (Zyphra, vLLM, llama.cpp, Ollama, dll).'
      },
      loading: 'Ngamuat provider...',
      connectAccount: 'Sambung akun',
      haveApiKey: 'Mili API key as anu lianna?',
      intro:
        'Masuk langganan — teu perlu API key. OpenAmer jalankeun masuk browser pikeun anjeun, di dieu dina aplikasi.',
      connected: 'Tersambung',
      collapse: 'Lipat',
      connectAnother: 'Sambung penyedia lianna',
      otherProviders: 'Penyedia lianna',
      disconnect: 'Putus sambung',
      removeConfirm: provider => `Hapus ${provider}?`,
      removeExternalGeneric: provider => `${provider} dikokolakeun ku CLI sorangan — hapus di dinya.`,
      removeKeyManaged: provider => `${provider} dikonfigurasi tina konci API. Hapus tina Konci API.`,
      removeTerminalConfirm: (provider, command) =>
        `Pegatkeun sambungan ${provider}? Ieu ngajalankeun "${command}" dina términal pikeun mupus kredénsial.`,
      removeTerminalRunning: provider => `Ngajalankeun pegat sambungan ${provider} dina términal…`,
      removedMessage: provider => `${provider} geus dihapus.`,
      failedRemove: provider => `Teu bisa ngahapus ${provider}`
    },
    sessions: {
      loading: 'Ngamuat sesi arsip…',
      archivedTitle: 'Sesi arsip',
      archivedIntro:
        'Obrolan arsip disembunyikeun tina sidebar tapi tetep nyimpen pesan na. Ctrl/⌘-klik obrolan di sidebar pikeun ngarsipkeun.',
      emptyArchivedTitle: 'Teu aya anu diarsipkeun',
      emptyArchivedDesc: 'Arsipkeun obrolan pikeun nyembunyikeun di dieu.',
      unarchive: 'Batal arsip',
      deletePermanently: 'Hapus permanen',
      restored: 'Dipulihkeun',
      autoArchiveTitle: 'Otomatis ngarsipkeun obrolan usang',
      autoArchiveDesc:
        'Otomatis ngarsipkeun obrolan anu teu disentuh anjeun salila. Obrolan pin teu pernah diarsipkeun, lan teu aya anu dihapus — obrolan arsip pindah ke dieu.',
      autoArchiveDaysLabel: 'Arsip sawengi',
      autoArchiveDaysUnit: 'poé teu aktif',
      autoArchiveFailed: 'Teu bisa ngarobahan auto-arsip',
      defaultDirTitle: 'Direktori proyek default',
      defaultDirDesc:
        'Sesi anyar dimimitian dina folder ieu kecuali anjeun milih lianna. Biarkan teu diset keur ngagunakeun direktori home anjeun.',
      defaultDirUpdated: 'Direktori proyek default dirobah — mimiti obrolan anyar (Ctrl/⌘+N) supaya ngrasa',
      change: 'Robah',
      choose: 'Milih',
      clear: 'Bersihkeun',
      notSet: 'Teu diset',
      failedLoad: 'Teu bisa muat sesi diarsipkeun',
      unarchiveFailed: 'Ngarobah arsip gagal',
      deleteFailed: 'Ngahapus gagal',
      updateDirFailed: 'Teu bisa ngarobahan direktori default',
      clearDirFailed: 'Teu bisa ngabersihkeun direktori default',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Hapus "${title}" salamina? Ieu teu bisa dibolaykeun.`,
      defaultsTo: label => `Sacara baku nganggo ${label}.`
    },
    toolsets: {
      loadingConfig: 'Muat konfigurasi',
      savedTitle: 'Kredensial disimpen',
      removedTitle: 'Kredensial dibuang',
      notSet: 'Teu diset',
      selectedTitle: 'Penyedia dipilih',
      failedLoad: 'Konfigurasi alat gagal dimuat',
      webCapabilityUnset: 'teu diatur',
      webUseForSearch: 'Dipake pikeun Nyari',
      webUseForExtract: 'Dipake pikeun Ngambek',
      webUsedForSearch: 'Backend Nyari',
      webUsedForExtract: 'Backend Ngambek',
      loadingModels: 'Ngamuat katalog model...',
      modelInUse: 'Sedang dipake',
      modelDefault: 'standar',
      modelInactiveHint: 'Pilih backend ieu dulu pikeun ganti modelna.',
      modelSelectedTitle: 'Model dipilih',
      terminalBackend: {
        sectionTitle: 'Backend eksekusi',
        loading: 'Ngecek backend eksekusi…',
        failedLoad: 'Teu bisa muat backend terminal',
        ready: 'Siap',
        needsSetup: 'Perlu setup',
        unavailable: 'Teu kasedi',
        inUse: 'Sedang dipake',
        selectedTitle: 'Backend dipilih',
        needsSetupHint: 'Anjeun bisa pilih backend ieu ayeuna — perintah bakal gagal sampe setup rampung.',
        selectedMessage: backend =>
          `Paréntah konsol ayeuna dijalankeun ngaliwatan ${backend}. Lumaku pikeun sési anyar.`,
        failedSelect: backend => `Gagal milih ${backend}`
      },
      savedMessage: key => `${key} diropéa.`,
      removedMessage: key => `${key} dipupus.`,
      failedSave: key => `Gagal nyimpen ${key}`,
      failedRemove: key => `Gagal mupus ${key}`,
      failedReveal: key => `Gagal némbongkeun ${key}`,
      removeConfirm: key => `Pupus ${key} tina .env?`,
      set: 'Atur',
      selectedMessage: provider => `${provider} ayeuna aktip.`,
      failedSelect: provider => `Gagal milih ${provider}`,
      noProviderOptions: 'Pakakas ieu teu boga pilihan panyadia — aktipkeun pikeun dipaké ku setélan anjeun ayeuna.',
      noProviders: 'Ayeuna teu aya panyadia pikeun pakakas ieu.',
      ready: 'Siap',
      needsSignIn: 'Kudu asup',
      needsSetup: 'Kudu disetel',
      openamerIncluded: 'Kaasup dina langganan OpenAmer — asup ka Portal OpenAmer pikeun ngaktipkeun.',
      openamerAuthNeededTitle: 'Asup ka Portal OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} geus disimpen tapi moal aktip saacan anjeun asup ka Portal OpenAmer.`,
      openamerAuthSignIn: 'Asup',
      openamerAuthDoneTitle: 'Portal OpenAmer nyambung',
      openamerAuthDoneMessage: 'Layanan tukang langganan anjeun ayeuna aktip.',
      openamerAuthFailed: 'Asup ka Portal OpenAmer teu réngsé',
      noApiKeyRequired: 'Teu merlukeun konci API.',
      postSetupHint: step =>
        `Backend ieu perlu dipasang sakali (${step}). Dijalankeun dina komputer ieu — bisa butuh sababaraha menit.`,
      postSetupInstalledHint: 'Geus dipasang. Jalankeun deui pangaturan ngan lamun aya nu ruksak.',
      postSetupRun: 'Jalankeun pangaturan',
      postSetupRerun: 'Jalankeun deui pangaturan',
      postSetupInstalled: 'Geus dipasang',
      postSetupRunning: 'Masang…',
      postSetupStarting: 'Ngamimitian…',
      postSetupCompleteTitle: 'Pangaturan réngsé',
      postSetupCompleteMessage: step => `${step} geus dipasang.`,
      postSetupErrorTitle: 'Pangaturan réngsé kalayan kasalahan',
      postSetupErrorMessage: step => `Pariksa catetan ${step}.`,
      postSetupFailed: step => `Gagal ngajalankeun pangaturan ${step}`,
      webSearchActive: backend => `Pilarian: ${backend}`,
      webExtractActive: backend => `Ékstrak: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ayeuna nanganan wéb ${capability}.`,
      failedSelectCapability: provider => `Gagal nyetél ${provider}`,
      modelSectionTitle: 'Modél',
      modelCount: count => `${count} modél${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} lumaku pikeun sési anyar.`,
      failedSelectModel: model => `Gagal milih ${model}`
    },
    sections: {
      model: 'Modél',
      chat: 'Obrolan',
      appearance: 'Tampilan',
      workspace: 'Rohangan gawé',
      safety: 'Keamanan',
      memory: 'Memori & Konteks',
      voice: 'Swara',
      advanced: 'Lanjutan'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    keys: {
      loading: 'Ngamuat konci API jeung kredénsial...',
      failedLoad: 'Gagal ngamuat konci API',
      empty: 'Can aya nu dikonfigurasi dina kategori ieu.'
    },
    customEndpoints: {
      title: 'Endpoint Kustom',
      delete: 'Hapus endpoint',
      emptyTitle: 'Taya endpoint kustom',
      emptyDesc: 'Tambahkeun endpoint anu cocog sareng OpenAI di handap.',
      providerId: 'ID Panyadia',
      endpointUrl: 'URL Endpoint',
      defaultModel: 'Modél Default',
      apiKey: 'Konci API',
      useForNewChats: 'Paké pikeun obrolan anyar',
      discover: 'Manggihan model',
      newEndpoint: 'Endpoint anyar'
    },
    computerUse: {
      checking: 'Mariksa status Pamakéan Komputer…',
      installHint: 'Pasang backend cua-driver di handap pikeun ngadalikeun mesin ieu.',
      screenRecording: 'Rekaman Layar',
      driverHealth: 'Kaayaan driver',
      ready: 'Pamakéan Komputer geus siap. Ménta agén pikeun ngarekam aplikasi jeung klik di sabudeureun.'
    },
    uninstall: {
      dangerZone: 'Zona bahaya',
      confirm: 'Konfirmasi copot',
      action: 'Copot OpenAmer',
      guiTitle: 'Copot Chat GUI wungkul',
      guiDesc: 'Piceun aplikasi desktop ieu. Agén OpenAmer, konfig anjeun, jeung obrolan sadayana tetep.',
      guiConsequence: 'Chat GUI desktop (aplikasi ieu jeung datana)',
      liteTitle: 'Copot GUI + agén, tetepkeun data kuring',
      liteDesc:
        'Piceun aplikasi jeung agén OpenAmer, tapi tetepkeun konfig, obrolan, jeung rusiah pikeun instalasi ulang engké.',
      liteConsequence: 'Chat GUI jeung agén OpenAmer (konfig, obrolan, jeung rusiah tetep disimpen)',
      fullTitle: 'Copot sadayana',
      fullDesc: 'Piceun aplikasi, agén, jeung sadaya data pangguna - konfig, obrolan, tugas terjadwal, rusiah, log.',
      fullConsequence: 'SADAYANA - Chat GUI, agén OpenAmer, jeung sadaya konfig, obrolan, rusiah, jeung log anjeun'
    },
    billingUi: {
      threshold: 'Ambang',
      thresholdAria: 'Ambang eusian otomatis',
      reloadTo: 'Muat ulang ka',
      reloadToAria: 'Jumlah muat ulang otomatis',
      turnOffQuestion: 'Pareumkeun eusian otomatis?',
      turnOff: 'Pareumkeun',
      disable: 'Nonaktipkeun',
      openVerification: 'Buka kaca verifikasi',
      dismiss: 'Tutup',
      waiting: 'Nungguan tautan verifikasi…',
      verifyToContinue: 'Verifikasi pikeun neraskeun',
      openPortal: 'Buka portal',
      currentPlan: 'Paket ayeuna',
      scheduled: 'Dijadwalkeun',
      downgrade: 'Turunkeun paket',
      backToBilling: 'Balik ka tagihan',
      plans: 'Paket',
      noPlans: 'Henteu aya paket anu tiasa dirobih ayeuna.',
      tryAgain: 'Coba deui'
    },
    memoryProvider: {
      loadFailed: error => `Setelan panyadia mémori gagal dimuat: ${error}`,
      retry: 'Coba deui',
      loading: 'Ngamuat setelan panyadia mémori...',
      settingsTitle: label => `Setelan ${label}`,
      pillSet: label => `${label} disetél`,
      pillUnset: label => `${label} teu disetél`,
      fullConfig: 'Konfigurasi lengkep…'
    }
  },
  starmap: {
    title: 'Grafik Memori',
    close: 'Tutup grafik memori',
    refresh: 'Muat Ulang',
    memory: 'Memori',
    filterAll: 'Sakabeh',
    filterUsed: 'Digunakeun',
    filterLearned: 'Dipeureunghakeun',
    viewGraph: 'Grafik',
    loadFailed: 'Teu bisa muat grafik memori',
    loading: 'Ngamuat…',
    emptyTitle: 'Belum aya nu dipelajari',
    emptyDesc: 'Saperti OpenAmer ngabangun kaseut jeung memori pikeun karya anjeun, aya di dieu.',
    share: 'Bagiakeun peta',
    shareHint:
      'Salin kode pikeun bagiakeun peta ieu, atawa tempel kode pikeun muat. Hanya kalebaran, teu memori atawa teks kaseut anjeun.',
    shareTitle: 'Impor / ekspor peta',
    sharePlaceholder: 'Tempel kode peta…',
    copy: 'Salin kode peta',
    copied: 'Disalin!',
    importMap: 'Impor peta',
    importBtn: 'Muat',
    importEmpty: 'Tempel kode peta pikeun muat.',
    importedBadge: 'peta diimpor',
    resetToMine: 'Muntul ka peta abdi',
    subtitle: (nodes, clusters) => `${nodes} kaparigelan dina ${clusters} kategori`,
    importSuccess: nodes => `Peta dimuat kalayan ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Tutup ajan',
    title: 'Bangun pohon',
    subtitle: 'Aktivitas subajan langsung pikeun giliran saiki.',
    emptyTitle: 'Teu aya subajan langsung',
    emptyDesc: 'Waktu giliran nugrahin karya, ajan anak nge-stream kemajuan di dieu.',
    running: 'Jalan',
    failed: 'Gagal',
    done: 'Rampung',
    streaming: 'Nge-stream',
    files: 'Berkas',
    ageNow: 'saiki',
    moreFiles: count => `+${count} koropak deui`,
    delegation: index => `Delegasi ${index}`,
    workers: count => `${count} pagawé`,
    workersActive: count => `${count} aktip`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktip`,
    failedCount: count => `${count} gagal`,
    toolsCount: count => `${count} pakakas`,
    filesCount: count => `${count} koropak`,
    updatedAgo: age => `diropéa ${age}`,
    ageSeconds: seconds => `${seconds} detik ka tukang`,
    ageMinutes: minutes => `${minutes} menit ka tukang`,
    ageHours: hours => `${hours} jam ka tukang`,
    ageDays: days => `${days} poé ka tukang`,
    durationSeconds: seconds => `${seconds} detik`,
    durationMinutes: (minutes, seconds) => `${minutes} menit ${seconds} detik`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Tutup pusat perintah',
    paletteTitle: 'Palet perintah',
    back: 'Muntul',
    searchPlaceholder: 'Cari sesi, tampilan, jeung aksi',
    goTo: 'Muntul ka',
    goToSession: 'Muntul ka sesi',
    branches: 'Cawangan',
    commands: 'Perintah',
    commandCenter: 'Pusat Perintah',
    appearance: 'Tampilan',
    settings: 'Setelan',
    changeTheme: 'Ganti tema',
    changeColorMode: 'Ganti mode warna…',
    pets: {
      title: 'Hewan peliharaan',
      placeholder: 'Cari hewan peliharaan…',
      loading: 'Memuat galeri petdex…',
      error: 'Teu bisa nyampeun galeri petdex.',
      staleBackend: 'Mulang buka OpenAmer pikeun ngguna hewan peliharaan — backend na katinggalan fitur ieu.',
      empty: 'Teu aya hewan peliharaan nu cocog.',
      turnOff: 'Matikeun',
      turnOn: 'Nyalakeun',
      installed: 'Tepasang',
      generatedTag: 'Dihasilkan',
      adoptFailed: 'Teu bisa ngadopsi hewan peliharaan ieu.',
      toggleFailed: 'Teu bisa ngaliwakeun hewan peliharaan.',
      noneAvailable: 'Teu aya hewan peliharaan nu tersedia — pilih sabaraha di handap pikeun dipasang.'
    },
    generatePet: {
      title: 'Buat Héwan Peliharaan',
      placeholder: 'Jelaskan héwan pikeun digénéré…',
      promptHint: 'Ketik deskripsi, pencet Enter pikeun 4 tampilan.',
      readyHint: 'Pencet Enter pikeun 4 tampilan tina deskripsi anjeun.',
      generate: 'Généré',
      generating: 'Nggénéré…',
      retry: 'Coba Deui',
      hatch: 'Tetas',
      spawning: 'Sedang lahir…',
      hatching: 'Sedang tetaskeun peliharaan anjeun…',
      hatchingSub: 'Sedang ngahidupkeun…',
      hatched: 'Tetas!',
      hatchComposing: 'Sedang disusun…',
      hatchSaving: 'Hampir rampung…',
      namePlaceholder: 'Ngarankeun Peliharaan Anjeun',
      staleBackend: 'Update OpenAmer pikeun nggénéré héwan peliharaan.',
      backgroundHint: 'Bisa ditutup — OpenAmer ngabérta lamun ramping.',
      slowProviderHint: 'Bisa butuh sababaraha menit',
      remixConfirmTitle: 'Remix tampilan ieu?',
      hatchRow: (_state, done, total) => `Ngadamel rangka ${done} tina ${total}…`,
      remix: 'Nyieun variasi',
      remixConfirmBody:
        'Ieu ngahasilkeun draf anyar ngagunakeun ieu salaku titik awal. Bisa meryogikeun sababaraha menit.',
      genericError: 'Generasi gagal — cobaan deui atanapi pilih saran.',
      referenceImageTooLarge: 'Gambar referensi teuing badag. Gunakeun anu handapeun 16 MB.',
      referenceImageInvalid: 'Teu tiasa maca gambar referensi éta. Cobaan PNG, JPG, WebP, atanapi GIF.',
      adopt: 'Adopsi',
      startOver: 'Mimitian deui'
    },
    sectionEntries: {
      usage: {
        title: 'Panel Pamakaéan',
        detail: 'Token, biaya, jeung aktivitas skill'
      },
      sessions: {
        title: 'Panel sesi',
        detail: 'Pilarian, pin, sareng ngatur sesi'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Status gerbang, log, restart/énggal'
      }
    },
    providerNavigate: 'Navigasi',
    providerSessions: 'Sesi',
    refresh: 'Muhar',
    refreshing: 'Ngamuhar...',
    noResults: 'Teu temuan hasil nu cocok.',
    pinSession: 'Pasang sesi',
    unpinSession: 'Lepas sesi',
    exportSession: 'Ekspor sesi',
    deleteSession: 'Hapus sesi',
    noSessions: 'Belum aya sesi.',
    gatewayRunning: 'Gateway messaging jalan',
    gatewayStopped: 'Gateway messaging dihentikeun',
    restartGateway: 'Mula gateway',
    gatewayRestartFailed: 'Restart gateway gagal.',
    actionRunning: 'jalan',
    actionDone: 'rampung',
    actionFailed: 'gagal',
    startInBranch: branch => `Paguneman anyar dina ${branch}`,
    installTheme: {
      title: 'Pasang téma…',
      pageTitle: 'Pasang téma',
      placeholder: 'Pilari di VS Code Marketplace...',
      loading: 'Nuju milari di Marketplace...',
      error: 'Teu tiasa ngahubungi Marketplace.',
      empty: 'Teu aya téma anu cocog.',
      install: 'Pasang',
      installing: 'Nuju masang...',
      installed: 'Dipasang',
      installs: count => `${count} pamasangan`
    },
    settingsFields: 'Field setélan',
    mcpServers: 'Server MCP',
    archivedChats: 'Chat arsip',
    sections: {
      maintenance: 'Pangropéa',
      sessions: 'Sési',
      system: 'Sistem',
      usage: 'Pamakéan'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, cadangan, kurator, sareng data memori',
      sessions: 'Pilari sareng kelola sési',
      system: 'Status, log, jeung aksi sistem',
      usage: 'Aktivitas token, biaya, jeung kaahlian dumasar waktu'
    },
    nav: {
      newChat: {
        title: 'Sési anyar',
        detail: 'Mimitian sési anyar'
      },
      settings: {
        title: 'Setélan',
        detail: 'Atur OpenAmer desktop'
      },
      skills: {
        title: 'Kamampuan',
        detail: 'Kaahlian, alat, jeung server MCP'
      },
      messaging: {
        title: 'Olahpesen',
        detail: 'Setél Telegram, Slack, Discord, sareng deui'
      },
      artifacts: {
        title: 'Artefak',
        detail: 'Jelajah hasil anu dihasilkeun'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesi aktif ${count}`,
    updateOpenAmer: 'Ngapdet OpenAmer',
    actionStartedWaiting: 'Aksi dimimitian, ngantos status...',
    loadingStatus: 'Ngamuat status...',
    recentLogs: 'Log panganyarna',
    noLogs: 'Teu aya log nu diimpor acan.',
    days: count => `${count}poé`,
    statSessions: 'Sési',
    statApiCalls: 'Panggilan API',
    statTokens: 'Token asup/keluar',
    statCost: 'Biaya perkir',
    actualCost: cost => `aktual ${cost}`,
    loadingUsage: 'Ngamuat pamakean...',
    noUsage: period => `Teu aya pamakean dina ${period} dinten ka tukang.`,
    retry: 'Coba deui',
    dailyTokens: 'Token sapoé',
    input: 'asup',
    output: 'keluar',
    noDailyActivity: 'Teu aya kagiatan sapoé.',
    topModels: 'Modél pangluhurna',
    noModelUsage: 'Teu aya pamakean modél acan.',
    topSkills: 'Kaahlian pangluhurna',
    noSkillActivity: 'Teu aya kagiatan kaahlian acan.',
    actions: count => `${count} tindakan`,
    logFile: 'Berkas log',
    logLevel: 'Tingkat',
    logSearchPlaceholder: 'Filter baris log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Jalankeun dokter',
      doctorDesc: 'Pariksa kaséhatan instalasi, konfigurasi, sareng panyadia',
      securityAudit: 'Audit kaamanan',
      securityAuditDesc: 'Pindai konfigurasi sareng kaahlian pikeun setélan résiko',
      backup: 'Jieun cadangan',
      backupDesc: 'Zip konfigurasi, mémori, kaahlian, sareng sesi',
      debugShare: 'Bagikeun debug',
      debugShareDesc: 'Unggah laporan anu disumputkeun + log, kéngingkeun tautan berbagi (otomatis hapus dina 6 jam)',
      debugShareRunning: 'Ngunggah laporan debug...',
      debugShareLinks: 'Bagikeun tautan',
      debugShareFailed: 'Bagikeun debug gagal',
      copyLink: 'Salin tautan',
      linkCopied: 'Tautan disalin',
      curator: 'Kurator kaahlian',
      curatorDesc: 'Tinjauan latar tukang nu ngarsipkeun kaahlian nu teu acan dipaké ku agen',
      curatorPaused: 'Berhenti',
      curatorActive: 'Aktif',
      curatorDisabled: 'Ditumpurkeun',
      curatorLastRun: when => `Léngkah terakhir ${when}`,
      curatorNeverRan: 'Acak teu pernah',
      pause: 'Reureuh',
      resume: 'Lanjutkeun',
      runNow: 'Jalankeun ayeuna',
      memoryData: 'Data mémori',
      memoryDataDesc: 'Berkas mémori bawaan disuntikkeun kana unggal sesi',
      memoryProvider: name => `Panyadia aktif: ${name}`,
      builtinMemory: 'bawaan',
      memoryFile: 'Mémori agen (MEMORY.md)',
      userFile: 'Profil pangguna (USER.md)',
      bytes: size => size,
      empty: 'kosong',
      resetMemory: 'Reset mémori',
      resetUser: 'Reset profil',
      resetAll: 'Reset dua-dua',
      resetConfirm: target => `Hapus ${target}? Ieu teu tiasa dibalikkeun.`,
      resetDone: files => `Dihapus ${files}.`,
      resetFailed: 'Reset memori gagal',
      actionStarted: name => `${name} dimimitian — nyusul log...`,
      actionFailed: name => `${name} gagal dimimitian`,
      running: 'Sedang dijalankeun...',
      viewLog: 'Log tindakan'
    }
  },
  shell: {
    gatewayMenu: {
      recentActivity: 'Kagiatan anyar',
      viewAllLogs: 'Tingali sadaya log →',
      messagingPlatforms: 'Platform pesen',
      openSystem: 'Buka panel sistem',
      gateway: 'Gapura',
      connected: 'Sambung',
      connecting: 'Nyambung',
      offline: 'Luring',
      inferenceReady: 'Inference siap',
      inferenceNotReady: 'Inference teu siap',
      checkingInference: 'Marios inference',
      disconnected: 'Teu sambung',
      connection: label => `Sambungan: ${label}`
    },
    approvalMode: {
      title: 'Mode persetujuan',
      manualDescription: 'Tanya sateuacan tindakan nu peryogi persetujuan',
      smart: 'Pinter',
      smartDescription: 'Tilik otomatis tindakan jeung nanya lamun diperlukeun',
      off: 'Mati',
      offDescription: 'Jalankeun tanpa prompt persetujuan',
      ariaLabel: mode => `Mode persetujuan: ${mode}`,
      manual: 'Manual'
    },
    statusbar: {
      unknown: 'henteu dikenal',
      restart: 'mimitian deui',
      update: 'apdet',
      updateInProgress: 'Apdet nu keur lumangsung',
      closeCommandCenter: 'Tutup Pusat Paréntah',
      openCommandCenter: 'Buka Pusat Paréntah',
      showTerminal: 'Tembongkeun terminal',
      hideTerminal: 'Sembunyikan terminal',
      gateway: 'Gerbang',
      gatewayReady: 'siap',
      gatewayNeedsSetup: 'perlu disetél',
      gatewayChecking: 'ngahontal',
      gatewayConnecting: 'nyambungkeun',
      gatewayRestarting: 'mimitian deui…',
      gatewayTitle: 'Status gerbang inferensi OpenAmer',
      agents: 'Agen',
      closeAgents: 'Tutup agen',
      openAgents: 'Buka agen',
      openCron: 'Buka tugas cron',
      webhooks: 'Webhook',
      openWebhooks: 'Buka webhook',
      starmap: 'Grafik Mémoire',
      openStarmap: 'Buka grafik mémoire',
      turnRunning: 'Sedang dijalankeun',
      currentTurnElapsed: 'Putaran ayeuna kaliwat',
      contextUsage: 'Pamakéan konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Paguneman',
          memory: 'Memori',
          rules: 'Aturan',
          skills: 'Keahlian',
          subagent_definitions: 'Definisi subagen',
          system_prompt: 'Prompt sistem',
          tool_definitions: 'Definisi alat',
          mcp: 'MCP'
        },
        empty: 'Belum aya data konteks',
        loading: 'Ngamuat rincian…',
        title: 'Penggunaan Konteks',
        percentFull: percent => `${percent}% Pinuh`,
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Buka rincian penggunaan konteks',
      session: 'Sesi',
      runtimeSessionElapsed: 'Waktu runtime geus liwat',
      yoloOn:
        'YOLO huruup — otomatik nyetujuin par_COMMAND 길. Klik pikeun ngahurupkeun. Shift+click ngalihkeun global.',
      yoloOff: 'YOLO mati — klik pikeun otomatik nyetujuin par_COMMAND 길. Shift+click ngalihkeun global.',
      modelNone: 'teu aya',
      noModel: 'teu aya model',
      switchModel: 'Ganti model',
      openModelPicker: 'Buka pemilih model',
      modelPinned: 'disimpen ku anjeun; obrolan anyar maké ieu lain ti bawaan Settings',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} di tukangeun ${branch}`,
      desktopVersion: version => `OpenAmer Destop v${version}`,
      backendVersion: version => `Bagian tukang v${version}`,
      clientLabel: version => `Klién v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Jauh: ${host}`,
      connectionCloud: host => `Awan: ${host}`,
      connectionCloudTooltip: host => `Sambung ka OpenAmer Cloud di ${host} · klik pikeun ngatur`,
      connectionSshTooltip: host => `Sambung liwat SSH ka ${host} · klik pikeun ngatur`,
      connectionRemoteTooltip: host => `Sambung ka backend remote ${host} · klik pikeun ngatur`,
      backendLabel: version => `bagian tukang v${version}`,
      commit: sha => `komit ${sha}`,
      branch: branch => `cabang ${branch}`,
      gatewayOffline: 'kaluar jaringan',
      subagents: count => `${count} subagén${count === 1 ? '' : 's'}`,
      failed: count => `${count} gagal`,
      running: count => `${count} jalan`,
      cron: 'Cron',
      modelTitle: (provider, model) => `Modél · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Kontrol jandela',
    paneControls: 'Kontrol panel',
    appControls: 'Kontrol aplikasi',
    modelMenu: {
      search: 'Pilarian model',
      noModels: 'Teu aya model anu kapanggih',
      editModels: 'Edit Model…',
      refreshModels: 'Muat Ulang Model',
      fast: 'Gancang'
    },
    modelOptions: {
      noOptions: 'Teu aya pilihan pikeun model ieu',
      options: 'Pilihan',
      thinking: 'Ngaduga',
      fast: 'Gancang',
      effort: 'Usaha',
      minimal: 'Pangsaeutikna',
      low: 'Handap',
      medium: 'Sedeng',
      high: 'Tinggi',
      xhigh: 'Ekstra Tinggi',
      max: 'Pangluhurna',
      ultra: 'Ultra',
      updateFailed: 'Pembaruan pilihan model gagal',
      fastFailed: 'Pembaruan mode gancang gagal'
    }
  },
  messaging: {
    fieldCopy: {
      SLACK_APP_TOKEN: {
        help: 'Token tingkat-aplikasi',
        placeholder: 'Témpel token aplikasi Slack',
        label: 'Token aplikasi Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID pangguna Slack anu diidinkeun',
        help: 'Disaranké. ID pangguna Slack dipisahkeun ku koma.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID pangguna anu diidinkeun',
        help: 'Disaranké. ID pangguna Mattermost dipisahkeun ku koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token akses'
      },
      MATRIX_USER_ID: {
        label: 'ID pangguna bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID pangguna Matrix anu diidinkeun',
        help: 'Disaranké. ID pangguna dipisahkeun ku koma dina format @pangguna:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL jembatan Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL jembatan REST signal-cli anu jalan.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomor telepon',
        help: 'Nomor anu didaftarkeun dina jembatan signal-cli anjeun.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Pangguna Signal anu diidinkeun',
        help: 'Disaranké. ID Signal dipisahkeun ku koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Aktifkeun jembatan WhatsApp',
        help: 'Diatur otomatis ku togél di handap. Ulah diutak-atik iwal anjeun terang peryogi éta.'
      },
      WHATSAPP_MODE: {
        label: 'Mode jembatan'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Pangguna WhatsApp anu diidinkeun',
        help: 'Disaranké. Nomor telepon atawa ID WhatsApp dipisahkeun ku koma.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Buat bot nganggo @BotFather, teras tempel token anu dipasihkeun.',
        placeholder: 'Tempel token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID pangguna Telegram anu diijinkeun',
        help: 'Disarankeun. ID numerik dipisah koma ti @userinfobot. Tanpa ieu, saha waé tiasa DM bot anjeun.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Ngan diperlukeun di jaringan dimana Telegram diblokir.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Buat aplikasi di Discord Developer Portal, tambah bot, teras tempel tokenna.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID pangguna Discord anu diijinkeun',
        help: 'Disarankeun. ID pangguna Discord dipisah koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Gaya bales',
        help: 'pertama, kabéh, atawa off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ijinkeun kabéh pangguna Discord',
        help: 'Hanya pikeun pangembangan. Nalika leres, saha waé tiasa DM bot tanpa daptar ijin.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID saluran bumi',
        help: 'Saluran tempat bot ngirim pesen proaktif (hasil cron, pangeling).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nami saluran bumi',
        help: 'Ngaran tampilan pikeun saluran utama dina log sareng kaluaran status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Idinan sadaya pamaké iMessage',
        help: 'Lamun leres, teu nganggo daptar idinan BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ngidinan sadaya pangguna Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Saluran utama'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ngidinan sadaya pangguna QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Saluran utama QQ',
        help: 'Saluran atawa grup standar pikeun pangiriman cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ngaran saluran utama QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Panggunakeun token bot ti OAuth & Permissions sabada masang aplikasi Slack anjeun.',
        placeholder: 'Témpélkeun token bot Slack'
      }
    },
    search: 'Pilarian pesen...',
    loading: 'Ngamuat platform pesen...',
    loadFailed: 'Gagal muat platform pesen',
    states: {
      connected: 'Sambung',
      connecting: 'Sambungkeun',
      disabled: 'Teu aktif',
      fatal: 'Éror',
      gateway_stopped: 'Gerbang pesen eureun',
      not_configured: 'Perlu disetel',
      pending_restart: 'Perlu di-restart',
      retrying: 'Ngalakukeun deui',
      startup_failed: 'Gagal ngamimitian'
    },
    unknown: 'Teu dikenal',
    hintPendingRestart: 'Restart gerbang tina status bar pikeun nerapkeun parobahan ieu.',
    hintGatewayStopped: 'Mimitian gerbang tina status bar pikeun nyambung.',
    credentialsSet: 'Kredensial disetel',
    needsSetup: 'Perlu disetel',
    gatewayStopped: 'Gerbang pesen eureun',
    getCredentials: 'Dapetkeun kredensial anjeun',
    openSetupGuide: 'Buka panduan setélan',
    required: 'Diperyogikeun',
    recommended: 'Disarankeun',
    advanced: count => `Lanjutan (${count})`,
    noTokenNeeded: 'Platform ieu teu peryogi token di dieu. Anggo panduan setélan di luhur, teras aktifkeun di handap.',
    enabled: 'Aktif',
    disabled: 'Nonaktif',
    unsavedChanges: 'Parobahan teu disimpen',
    saving: 'Ngalakukeun simpen...',
    saveChanges: 'Simpen parobahan',
    saved: 'Disimpen',
    replaceValue: 'Ganti nilai ayeuna',
    openDocs: 'Buka dokumén',
    clearField: key => `Hapus ${key}`,
    enableAria: name => `Aktipkeun ${name}`,
    disableAria: name => `Nonaktipkeun ${name}`,
    platformEnabled: name => `${name} aktip`,
    platformDisabled: name => `${name} nonaktip`,
    restartToApply: 'Parobahan ieu bakal berlaku sanggeus restart gerbang.',
    setupSaved: name => `${name} setup disimpen`,
    restartToReconnect: 'Kredensial anyar bakal berlaku sanggeus restart gerbang.',
    keyCleared: key => `${key} dihapus`,
    setupUpdated: name => `${name} setup parantos diropéa.`,
    failedUpdate: name => `Gagal ngapdet ${name}`,
    failedSave: name => `Gagal nyimpen ${name}`,
    failedClear: key => `Gagal ngahapus ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Cari webhook...',
    loading: 'Ngamuat webhook...',
    loadFailed: 'Webhook gagal dimuat',
    hint: 'Perubahan langganan langsung dimuat deui lamun nu menerima webhook jalan. Langganan nu dinonaktifkeun nolak events anu masuk.',
    empty: 'Belum aya langganan webhook.',
    disabledTitle: 'Nu menerima webhook dinonaktifkeun',
    disabledBody:
      'Webhook téh platform gateway sorangan. Aktifkeun di dieu pikeun nampa events HTTP anu masuk; channel chat ngan perlu lamun langganan dikirim ka Telegram, Discord, Slack, atawa channel séjén.',
    enable: 'Aktifkeun webhook',
    enabling: 'Keur ngaktifkeun...',
    enableRow: 'Aktifkeun',
    disableRow: 'Nonaktifkeun',
    delete: 'Hapus',
    subscriptions: (count: number) => `Langganan (${count})`,
    enabled: (name: string) => `Aktif: "${name}"`,
    disabled: (name: string) => `Teu aktif: "${name}"`,
    deleting: 'Ngahapus...',
    deleted: 'Webhook dihapus',
    deleteTitle: 'Hapus webhook',
    deleteDescPrefix: 'Ieu bakal ngaleungitkeun sacara permanén ',
    deleteDescSuffix: '. Ieu teu tiasa dibalikkeun.',
    deleteFailed: (name: string) => `Gagal ngahapus "${name}"`,
    toggleFailed: (name: string) => `Gagal ngapdet "${name}"`,
    newSubscription: 'Langganan anyar',
    restarting: 'Gateway nuju direset...',
    restartNeeded: 'Webhook diaktipkeun, tapi gateway masih peryogi reset sateuacan penerima tiasa online.',
    restartGateway: 'Reset gateway',
    restartingGateway: 'Ngahurungkeun...',
    restartFailed: (detail: string) => `Reset gateway gagal${detail}`,
    enabledRestarting: 'Webhook diaktipkeun; gateway nuju direset...',
    all: '(kabeh)',
    deliverOnly: 'hanya kirim',
    createdTitle: 'Langganan didamel',
    createdSecretHint: 'Salin rahasia ayeuna — ngan ditampilkeun sakali.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Rahasia (ditampilkeun sakali)',
    done: 'Selesai',
    fieldName: 'Nami',
    fieldNamePlaceholder: 'misalna github-push',
    fieldDescription: 'Katerangan',
    fieldDescriptionPlaceholder: 'Naon anu dilakukeun webhook ieu (opsional)',
    fieldEvents: 'Kagiatan',
    fieldEventsPlaceholder: 'dipisah koma, tinggal kosong pikeun kabéh',
    fieldSkills: 'Kaahlian',
    fieldSkillsPlaceholder: 'ngaran kaahlian dipisah koma (opsional)',
    fieldDeliver: 'Kirim ka',
    fieldDeliverOnly: 'Kirim payload ngan',
    fieldPrompt: 'Paréntah',
    fieldPromptPlaceholder: 'Petunjuk pikeun agen nalika webhook ieu dipicu (opsional)',
    nameRequired: 'Nami diperyogikeun',
    create: 'Damel',
    creating: 'Damel...',
    created: 'Damel',
    createFailed: (detail: string) => `Gagal damel: ${detail}`,
    copy: 'Salin',
    deliverOptions: {
      log: 'Catetan',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Surélék',
      github_comment: 'Komentar GitHub'
    }
  },
  onboarding: {
    apiKeyOptions: {
      xai: {
        short: 'Model Grok',
        description: 'Akses langsung kana model xAI Grok.'
      },
      local: {
        short: 'Nu disimpen dina server sorangan',
        description:
          'Arahkeun OpenAmer ka endpoint lokal atawa nu disimpen dina server sorangan nu kompatibel jeung OpenAI (vLLM, llama.cpp, Ollama, jsb).'
      },
      fireworks: {
        short: 'API modél langsung',
        description: 'Aksés langsung ka modél anu di-host ku Fireworks AI.'
      },
      openrouter: {
        short: 'hiji konci, seueur modél',
        description: 'Ngahost ratusan modél dina hiji konci. Pilihan standar anu saé pikeun pamasangan anyar.'
      },
      openai: {
        short: 'Model kelas GPT',
        description: 'Aksés langsung ka model OpenAI.'
      },
      gemini: {
        short: 'Model Gemini',
        description: 'Aksés langsung ka model Google Gemini.'
      }
    },
    backToSignIn: 'Balik ka login',
    getKey: 'Ambil kunci',
    replaceCurrent: 'Ganti nilai ayeuna',
    pasteApiKey: 'Tempel kunci API',
    localApiKeyPlaceholder: 'Kunci API (opsional — ngan lamun endpoint anjeun merabutkeun hiji)',
    couldNotSave: 'Teu bisa nyimpen data login.',
    connecting: 'Nyambungkeun',
    update: 'Perbarui',
    flowSubtitles: {
      pkce: 'Ngangkeut browser anjeun pikeun login, tuluy deui di dieu',
      device_code: 'Ngangkeut halaman verifikasi di browser anjeun — OpenAmer nyambungkeun otomatis',
      external: 'Login kahiji di terminal anjeun, tuluy balik ka obrolan'
    },
    signInFailed: 'Login gagal. Coba deui.',
    pickDifferentProvider: 'Pilih panyedot sanes',
    authorizeThere: 'Beri idin kana OpenAmer di dinya.',
    copyAuthCode: 'Salin kode otorisasi, tuluy tempel di handapna.',
    pasteAuthCode: 'Tempel kode otorisasi',
    reopenAuthPage: 'Buka deui halaman otorisasi',
    reopenSignInPage: 'Buka deui halaman login',
    waitingAuthorize: 'Ngadagoan idin anjeun...',
    signedIn: 'Geus login',
    reopenVerification: 'Buka deui halaman verifikasi',
    copy: 'Salin',
    defaultModel: 'Model default',
    freeTier: 'Tingkat gratis',
    pro: 'Profesional',
    free: 'Gratis',
    change: 'Ganti',
    startChatting: 'Mulai',
    headerTitle: 'Hayu urang siapkeun OpenAmer Agent',
    headerDesc: 'Sambungkeun panyadia model pikeun ngamimitian ngobrol. Kalolobaan pilihan cukup hiji klik.',
    preparingInstall:
      'OpenAmer nuju ngarengsekeun instalasi. Biasana ieu kurang ti hiji menit dina mimiti dijalankeun.',
    starting: 'Ngamimitian OpenAmer…',
    lookingUpProviders: 'Neangan panyadia...',
    collapse: 'Ciutkeun',
    otherProviders: 'Panyadia séjén',
    haveApiKey: 'Kuring boga konci API',
    chooseLater: 'Kuring bakal milih panyadia engké',
    recommended: 'Disarankeun',
    connected: 'Kasambung',
    featuredPitch: 'Hiji langganan, 300+ modél canggih — cara anu disarankeun pikeun ngajalankeun OpenAmer',
    fireworksPitch: 'API modél langsung — modél canggih anu di-host ku Fireworks',
    openRouterPitch: 'Hiji konci, ratusan modél — pilihan standar anu solid',
    startingSignIn: provider => `Ngamimitian asup pikeun ${provider}...`,
    verifyingCode: provider => `Mariksa kode anjeun sareng ${provider}...`,
    connectedProvider: provider => `${provider} kahubung`,
    connectedPicking: provider => `${provider} kahubung. Milih model standar...`,
    signInWith: provider => `Asup nganggo ${provider}`,
    openedBrowser: provider => `Kami muka ${provider} dina panyungsi anjeun.`,
    autoBrowser: provider =>
      `Kami muka ${provider} dina panyungsi anjeun. Otorisasi OpenAmer di dinya sareng anjeun bakal kahubung otomatis — teu aya anu kudu disalin atanapi ditempel.`,
    externalPending: provider =>
      `${provider} asup ngaliwatan CLI sorangan. Jalankeun paréntah ieu dina layar paréntah, teras balik deui sareng pilih "Geus asup":`,
    deviceCodeOpened: provider => `Kami muka ${provider} dina panyungsi anjeun. Lebetkeun kode ieu di dinya:`,
    price: (input, output) => `${input} asup / ${output} kaluar per Mtok`,
    docs: provider => `${provider} dokumén`
  },
  modelPicker: {
    title: 'Ganti model',
    current: 'ayeuna:',
    unknown: '(teu ditebab)',
    search: 'Saring panyedot jeung model...',
    noModels: 'Teu mingkar model.',
    addProvider: 'Tambah panyedot',
    loadFailed: 'Teu tiasa ngamuat modél',
    noAuthenticatedProviders: 'Teu aya panyedot nu geus diautentikasi.',
    pro: 'Profésional',
    proNeedsSubscription: 'Model Pro peryogi langganan OpenAmer anu mayar.',
    free: 'Gratis',
    freeTier: 'Tingkat Gratis',
    priceTitle: 'Harga Input / Output per juta token',
    wasPrice: 'nyaéta'
  },
  rightSidebar: {
    aria: 'Sidebar kanan',
    panelsAria: 'Panel sidebar kanan',
    files: 'Sistem berkas',
    noFolderSelected: 'Teu aya folder nu dipilih',
    changeCwdTitle: 'Ganti direktori kerja',
    remotePickerTitle: 'Pilih folder remote',
    remotePickerDescription: 'Tempo folder dina backend nu kaubung.',
    remotePickerSelect: 'Pilih folder',
    openFolder: 'Buka folder',
    collapseAll: 'Tutup kabeh folder',
    previewUnavailable: 'Pratinjau teu tersedia',
    noProjectTitle: 'Teu aya projék',
    noProjectBody: 'Buka hiji projék pikeun ngawétak berkasna jeung ng Reviews parétaan.',
    noProjectOpen: 'Teu aya projék nu buka',
    terminal: 'Konsol',
    folderTip: cwd => `${cwd} — klik pikeun ngaganti folder`,
    refreshTree: 'Muat Ulang Pohon',
    couldNotPreview: path => `Teu tiasa nyungsi ${path}`,
    noDiffs: 'Teu aya bedana',
    unreadableTitle: 'Henteu tiasa dibaca',
    unreadableBody: error => `Teu tiasa maca folder ieu (${error}).`,
    emptyTitle: 'Kosong',
    emptyBody: 'Folder ieu kosong.',
    treeErrorTitle: 'Kasalahan Pohon',
    treeErrorBody: 'Pohon file ngalaman kasalahan nalika ngagambar folder ieu.',
    tryAgain: 'Coba deui',
    loadingTree: 'Ngamuat pohon file',
    loadingFiles: 'Ngamuat file',
    terminalHide: 'Sembunyikan terminal',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal anyar',
    terminalCloseOthers: 'Tutup séjén',
    terminalCloseAll: 'Tutup sadayana',
    addToChat: 'Tambahkeun kana obrolan'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software aktif — tampilan remote dideteksi (${reason}). Akselerasi GPU dipateni kanggo nyegah kedhep.`
  },
  profiles: {
    close: 'Tutup profil',
    nameHint: 'Huruf leutik, angka, tanda hubung, sareng garis handap. Kudu dimimitian ku huruf atawa angka.',
    title: 'Profil',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Pilarian profil...',
    loading: 'Ngamuat profil...',
    newProfile: 'Profil anyar',
    allProfiles: 'Sadaya profil',
    showAllProfiles: 'Tampilkeun sadaya profil',
    switchToProfile: name => `Pindah ka ${name}`,
    manageProfiles: 'Atur profil…',
    actionsFor: name => `Tindakan pikeun ${name}`,
    color: 'Warna…',
    colorFor: name => `Warna pikeun ${name}`,
    setColor: color => `Setel warna ${color}`,
    autoColor: 'Otomatis',
    noProfiles: 'Teu aya profil acan.',
    selectPrompt: 'Pilih profil pikeun ningali detilna.',
    refresh: 'Muat ulang profil',
    refreshing: 'Ngamuat ulang profil',
    default: 'baku',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'lingkungan',
    defaultBadge: 'Standar',
    rename: 'Ganti nami',
    renameMenu: 'Ganti nami…',
    editSoul: 'Édit SOUL.md…',
    copySetup: 'Salin setelan',
    copying: 'Nyalin...',
    modelLabel: 'Modél',
    skillsLabel: 'Kaahlian',
    notSet: 'Teu acan diatur',
    soulDesc: 'Parentah sistem sareng persona anu dipasang dina profil ieu.',
    soulOptional: 'opsional',
    soulPlaceholder: mode => `Prompt sistem / persona pikeun profil ieu.
Kosongkeun pikeun ngajaga ${mode} standar.`,
    soulPlaceholderCloned: 'diklon',
    soulPlaceholderEmpty: 'kosong',
    unsavedChanges: 'Parobahan can disimpen',
    loadingSoul: 'Ngamuat SOUL.md...',
    emptySoul: 'SOUL.md kosong — mimitian nulis persona...',
    saving: 'Nyimpen...',
    saveSoul: 'Simpen SOUL.md',
    deleteTitle: 'Hapus profil?',
    deleteDescPrefix: 'Ieu bakal ngahapus ',
    deleteDescMid: ' jeung mupus ',
    deleteDescSuffix: ' diréktori. Ieu moal tiasa dibatalkeun.',
    deleting: 'Ngahapus...',
    createDesc: 'Profil téh lingkungan OpenAmer anu mandiri: konfigurasi, kaahlian, jeung SOUL.md nu misah.',
    nameLabel: 'Ngaran',
    cloneFrom: 'Kloning tina',
    cloneFromNone: 'Henteu aya (kosong)',
    cloneFromDesc: 'Nyalin konfigurasi, kaahlian, jeung SOUL.md tina profil sumber anu dipilih.',
    cloneFromDefault: 'Kloning tina standar',
    cloneFromDefaultDesc: 'Salin konfigurasi, kaahlian, jeung SOUL.md tina profil standar anjeun.',
    invalidName: hint => `Ngaran teu valid. ${hint}`,
    nameRequired: 'Ngaran wajib diisi.',
    creating: 'Nyieun...',
    createAction: 'Nyieun profil',
    renameTitle: 'Ganti ngaran profil',
    renameDescPrefix: 'Ngaganti ngaran ngamutahirkeun diréktori profil jeung skrip wrapper naon waé di ',
    renameDescSuffix: '.',
    newNameLabel: 'Ngaran anyar',
    renaming: 'Ngaganti ngaran...',
    created: 'Profil dijieun',
    renamed: 'Profil diganti ngaranna',
    deleted: 'Profil dihapus',
    setupCopied: 'Paréntah panyetelan disalin',
    soulSaved: 'SOUL.md disimpen',
    failedLoad: 'Gagal ngamuat profil',
    failedDelete: 'Gagal ngahapus profil',
    failedCopy: 'Gagal nyalin paréntah panyetelan',
    failedLoadSoul: 'Gagal ngamuat SOUL.md',
    failedSaveSoul: 'Gagal nyimpen SOUL.md',
    failedCreate: 'Gagal nyieun profil',
    failedRename: 'Gagal ngaganti ngaran profil'
  },
  statusStack: {
    agents: 'Agén',
    background: count => `${count} Latar`,
    subagents: count => `${count} Subagén${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tugas ${done}/${total}`,
    running: 'Keur jalan',
    stop: 'Eureun',
    dismiss: 'Balikeun',
    exit: code => `keluar ${code}`,
    coding: {
      title: 'Pangwangunan',
      noBranch: 'Henteu aya cabang',
      detached: 'leupas',
      clean: 'Bersih',
      changed: count => `${count} dirobah`,
      ahead: count => `${count} di hareup`,
      behind: count => `${count} di tukang`,
      review: 'Tinjau',
      close: 'Tutup',
      openChanges: 'Buka Parobahan',
      openFile: 'Buka File',
      stage: 'Siapkeun',
      unstage: 'Batal Siapkeun',
      stageAll: 'Stage sadayana',
      viewAsTree: 'Tingali salaku tangkal',
      viewAsList: 'Tingali salaku daptar',
      revert: 'Balikeun',
      revertAll: 'Balikeun sadayana',
      revertConfirm:
        'Hapus parobahan kana file ieu sareng balikeun ka kaayaan anu parantos dikommit? Ieu teu tiasa dibalikkeun.',
      revertAllConfirm:
        'Hapus sadaya parobahan sareng balikeun file ka kaayaan anu parantos dikommit? Ieu teu tiasa dibalikkeun.',
      staged: 'Di-stage',
      noChanges: 'Henteu aya parobahan',
      notRepo: 'Henteu repository git',
      noDiff: 'Henteu aya diff pikeun ditingali',
      scopeUncommitted: 'Henteu dikommit',
      scopeBranch: 'Cabang',
      scopeLastTurn: 'Putaran terakhir',
      commit: 'Komit',
      commitAndPush: 'Komit & Dorong',
      commitPlaceholder: 'Pesen (⌘↵ pikeun commit)',
      generateCommitMessage: 'Ngahasilkeun pesen commit',
      stopGenerating: 'Berhenti ngahasilkeun',
      createPr: 'Buat PR',
      openPr: 'Buka PR',
      ghMissing: 'Pasang GitHub CLI (gh) sareng asup pikeun muka PR',
      agentShip: 'Menta OpenAmer pikeun muka PR',
      agentShipPrompt:
        'Tinjau parobahan ayeuna, commit ku pesen conventional-commit anu jelas, push cabang, sareng buka pull request.',
      newBranch: 'Cabang anyar',
      branchOffFrom: base => `Cabang anyar ti ${base}`,
      switchTo: branch => `Pindah ka ${branch}`,
      switchFailed: branch => `Henteu tiasa pindah ka ${branch}`,
      worktrees: 'Tempat gawé'
    }
  },
  updates: {
    stages: {
      idle: 'Ngahaja siap…',
      prepare: 'Ngahaja siap…',
      fetch: 'Ngundeur…',
      pull: 'Hampir aya…',
      pydeps: 'Ngahanca…',
      update: 'Ngapdet OpenAmer…',
      rebuild: 'Ngawangun deui aplikasi desktop…',
      restart: 'Ngahurungkeun deui OpenAmer…',
      done: 'Pembaruan réngsé',
      manual: 'Pembaruan ti terminal anjeun',
      guiSkew: 'Pembaruan aplikasi desktop',
      error: 'Pembaruan dipareuman'
    },
    checking: 'Ngalacak pembaruan…',
    checkFailedTitle: 'Henteu tiasa mariksa pembaruan',
    tryAgain: 'Coba deui',
    notAvailableTitle: 'Pembaruan teu aya',
    unsupportedMessage: 'Versi ieu OpenAmer teu tiasa ngapdet sorangan ti jero aplikasi.',
    connectionRetry: 'Pariksa sambungan anjeun sareng coba deui.',
    latestBody: 'Anjeun nuju ngajalankeun versi panganyarna.',
    latestBodyBackend: 'Backend nuju nganggo versi panganyarna.',
    allSetTitle: 'Parantos siap',
    availableTitle: 'Aya apdet énggal',
    availableBody: 'Versi énggal OpenAmer siap dipasang.',
    availableTitleBackend: 'Aya apdet backend',
    availableBodyBackend: 'Versi langkung énggal tina backend OpenAmer anu kahubung siap dipasang.',
    availableBodyNoChangelog: 'Versi anu leuwih anyar geus siap. Catetan rilis teu aya pikeun jenis pamasangan ieu.',
    updateNow: 'Anyarkeun ayeuna',
    maybeLater: 'Meureun engke',
    moreChanges: count => `+ ${count} parobahan deui${count === 1 ? '' : 's'} kaasup.`,
    manualTitle: 'Anyarkeun tina terminal anjeun',
    manualBody:
      'Anjeun masang OpenAmer tina garis paréntah, janten pembaruan ogé dijalankeun di dinya. Témpélkeun ieu kana terminal anjeun:',
    manualPickedUp: 'OpenAmer bakal nyandak versi anyar nalika anjeun ngajalankeunana deui.',
    guiSkewTitle: 'Anyarkeun aplikasi desktop',
    guiSkewBody:
      'Backend parantos dianyarkeun, tapi pakét aplikasi desktop ieu henteu robih. Anyarkeun atanapi pasang deui aplikasi desktop OpenAmer (AppImage / .deb / .rpm anjeun) supados cocog.',
    copy: 'Salin',
    copied: 'Disalin',
    done: 'Réngsé',
    applyingBody:
      'Pangapdet OpenAmer jalan dina jandela sorangan jeung muka deui OpenAmer otomatis sawisé réngsé. Punten ulah muka OpenAmer sorangan nalika nuju ngapdet.',
    applyingBodyBackend:
      'Backend jarak jauh nuju nerapkeun apdet sareng bakal di-restart. OpenAmer nyambung deui otomatis sawisé balik.',
    applyingClose: 'Jandela ieu bakal ditutup nalika apdet dijalankeun, tuluy OpenAmer muka deui sorangan.',
    errorTitle: 'Apdet teu réngsé',
    errorBody: 'Entong hariwang — teu aya anu leungit. Anjeun tiasa cobian deui ayeuna.',
    notNow: 'Henteu ayeuna',
    applyStatus: {
      preparing: 'Ngapdet backend…',
      pulling: 'Backend nuju ngapdet…',
      restarting: 'Backend nuju di-restart pikeun ngamuat apdet…',
      notAvailable: 'Apdet teu sayogi pikeun backend ieu.',
      failed: 'Apdet backend gagal.',
      noReturn: 'Backend teu balik online. Apdet meureun teu réngsé — pariksa host backend.'
    },
    appErrors: {
      updateLocked:
        'Pamutahiran dibatalkeun: jandéla OpenAmer sanés atanapi terminal anu ngajalankeun openamer masih ngahalangan pamasangan ieu. Tutup teras cobian deui.',
      updateFailed: 'Pamutahiran teu réngsé. Henteu kunanaon — teu aya anu leungit. Anjeun tiasa cobian deui ayeuna.'
    }
  },
  install: {
    stageStates: {
      pending: 'Ngantosan',
      running: 'Nuju masang',
      succeeded: 'Réngsé',
      skipped: 'Dilangkungan',
      failed: 'Gagal'
    },
    oneTimeTitle: 'OpenAmer peryogi pamasangan sakali',
    unsupportedDesc: platform =>
      `Pamasangan otomatis dina peluncuran munggaran henteu acan sayogi dina ${platform}. Buka terminal teras jalankeun paréntah di handap, teras peluncuran deui aplikasi ieu. Peluncuran salajengna bakal ngalangkungan léngkah ieu.`,
    installCommand: 'Paréntah pamasangan',
    copyCommand: 'Salin paréntah',
    viewDocs: 'Tempo dokumén pamasangan',
    installTo: 'Bakal dipasang ka',
    retryAfterRun: 'Geus dijalankeun -- cobian deui',
    setupChoiceTitle: 'Atur OpenAmer Desktop',
    setupChoiceDesc:
      'Sambungkeun aplikasi ieu ka gateway OpenAmer anu geus anjeun jalankeun, atawa pasang OpenAmer sacara lokal dina komputer ieu.',
    connectExistingTitle: 'Sambungkeun ka OpenAmer anu geus aya',
    connectExistingShort: 'Sambungkeun anu geus aya',
    connectExistingDesc:
      'Paké backend jauh ku token sésion atawa asup liwat browser. Taya instalasi lokal anu bakal dijalankeun.',
    installLocalTitle: 'Pasang OpenAmer sacara lokal',
    installLocalDesc: 'Undeur OpenAmer, nyieun lingkungan Python-na, jeung jalankeun backend dina komputer ieu.',
    localStartUnavailable: 'Instalasi lokal teu tiasa dijalankeun. Balikan deui OpenAmer Desktop jeung cobian deui.',
    remoteSetupTitle: 'Sambungkeun ka OpenAmer anu geus aya',
    remoteSetupDesc:
      'Asupkeun URL gateway anjeun. OpenAmer Desktop bakal ngadeteksi naha butuh token atawa asup liwat browser.',
    remoteUrlTitle: 'URL Gerbang',
    remoteUrlDesc: 'Paké URL dasar gerbang OpenAmer, kaasup https:// lamun jarak jauh.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ngadeteksi autentikasi gerbang...',
    probeError: 'Teu tiasa ngahontal gerbang OpenAmer éta.',
    identityProvider: 'panyadia identitas anjeun',
    authTitle: 'Autentikasi',
    authNeedsOauth: provider => `Asup nganggo ${provider} sateuacan nguji gerbang ieu.`,
    authSignedIn: 'Asup ku panyungsi parantos réngsé.',
    connected: 'Nyambung',
    signIn: 'Asup',
    signInWith: provider => `Asup nganggo ${provider}`,
    enterUrlFirst: 'Asupkeun URL gateway heula.',
    signInIncomplete: 'Jandéla asup ditutup saméméh auténtikasi réngsé.',
    tokenTitle: 'Token sési',
    tokenDesc: 'Tampal token sési tina file .env gateway jauh.',
    pasteSessionToken: 'Tampal token sési',
    incompleteSignInTest: 'Asup heula saméméh nguji gateway anu dikonci OAuth ieu.',
    incompleteTokenTest: 'Asupkeun token sési heula saméméh nguji gateway ieu.',
    testConnection: 'Uji sambungan',
    testSucceeded: (baseUrl, version) => `Nyambung ka ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Larapkeun sareng sambungkeun deui',
    backToSetup: 'Balik',
    failedTitle: 'Pamasangan gagal',
    settingUpTitle: 'Mangatur OpenAmer Agent',
    finishingTitle: 'Ngaréngsékeun',
    failedDesc:
      'Salah sahiji léngkah instalasi gagal. Dina Windows, ieu bisa kajadian lamun aya OpenAmer CLI atawa instansi desktop séjén anu keur jalan. Eureunkeun sadaya instansi OpenAmer anu keur jalan, teras cobian deui. Pariksa detil di handap atawa log desktop pikeun transkrip lengkep.',
    activeDesc:
      'Ieu mangrupikeun panyetelan sakali. Panginstal OpenAmer nuju ngundeur dependensi sareng ngonfigurasi mesin anjeun. Peluncuran saterusna bakal ngalangkungan léngkah ieu.',
    progress: (completed, total) => `${completed} ti ${total} léngkah réngsé`,
    currentStage: stage => ` -- ayeuna: ${stage}`,
    fetchingManifest: 'Nyokot manifes panginstal...',
    error: 'Kasalahan',
    hideOutput: 'Sumputkeun kaluaran panginstal',
    showOutput: 'Témbongkeun kaluaran panginstal',
    lines: count => `${count} baris${count === 1 ? '' : 's'}`,
    noOutput: 'Tacan aya kaluaran.',
    cancelling: 'Ngabolaykeun...',
    cancelInstall: 'Bolaykeun instalasi',
    transcriptSaved: 'Transkrip lengkep disimpen ka',
    copiedOutput: 'Disalin!',
    copyOutput: 'Salin kaluaran',
    reloadRetry: 'Muat deui jeung cobaan deui'
  },
  modelVisibility: {
    title: 'Modél',
    search: 'Pilarian model',
    noAuthenticatedProviders: 'Teu aya panyadia anu dioténtikasi.',
    addProvider: 'Tambah panyadia…'
  },
  preview: {
    tab: 'Pratinjau',
    closeTab: label => `Tutup ${label}`,
    closeOthers: 'Tutup séjén',
    closeToRight: 'Tutup ka katuhu',
    closeAll: 'Tutup sadaya',
    closePane: 'Tutup panel pratinjau',
    loading: 'Ngamuat pratinjau',
    unavailable: 'Pratinjau henteu sayogi',
    opening: 'Muka...',
    hide: 'Sumputkeun',
    openPreview: 'Buka pratinjau',
    openInBrowser: 'Buka dina browser',
    linkHint: '⌘/Ctrl-klik pikeun panel pratinjau',
    sourceLineTitle: 'Klik pikeun milih · shift-klik pikeun manjangkeun · sered ka komposer',
    source: 'SUMBER',
    renderedPreview: 'PRATINJAU',
    diff: 'BÉDA',
    unknownSize: 'ukuran teu kanyahoan',
    binaryTitle: 'Ieu siga file binér',
    binaryBody: label => `Pratinjau ${label} bisa némbongkeun téks anu teu kabaca.`,
    largeTitle: 'Ieu file ageung',
    largeBody: (label, size) => `${label} nyaéta ${size}. OpenAmer ngan bakal némbongkeun 512 KB munggaran.`,
    previewAnyway: 'Pratinjau waé',
    truncated: 'Némbongkeun 512 KB munggaran.',
    noInlineTitle: 'Teu aya pratinjau inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} masih bisa dilampirkeun salaku kontéks.`,
    edit: 'Édit',
    editing: 'Ngédit',
    unsavedChanges: 'Parobahan can disimpen',
    saveFailed: message => `Teu tiasa nyimpen: ${message}`,
    diskChangedTitle: 'Berkas robah dina disk',
    diskChangedBody:
      'Ieu berkas robah saprak anjeun muka. Timpa ku vérsi anjeun, atawa buang éditan anjeun sarta muat deui?',
    overwrite: 'Timpa',
    discardReload: 'Buang & muat deui',
    console: {
      deselect: 'Batalkeun pilihan entri',
      select: 'Pilih entri',
      copyFailed: 'Teu tiasa nyalin kaluaran konsol',
      copyEntry: 'Salin entri ieu',
      sendEntry: 'Kirim entri ieu ka obrolan',
      messages: count => `${count} pesen konsol`,
      resize: 'Robah ukuran konsol sawangan',
      title: 'Konsol Sawangan',
      selected: count => `${count} dipilih`,
      sendToChat: 'Kirim ka obrolan',
      copySelected: 'Salin nu dipilih ka clipboard',
      copyAll: 'Salin sadayana ka clipboard',
      copy: 'Salin',
      clear: 'Bersihkeun',
      empty: 'Teu acan aya pesen konsol.',
      promptHeader: 'Konsol sawangan:',
      sentTitle: 'Dikirim ka obrolan',
      sentMessage: count => `${count} entri log ${count === 1 ? 'y' : 'ies'} ditambahkeun kana komposer`
    },
    web: {
      appFailedToBoot: 'Aplikasi sawangan gagal ngamimitian',
      serverNotFound: 'Server teu kapanggih',
      failedToLoad: 'Sawangan gagal dimuat',
      tryAgain: 'Coba deui',
      restarting: 'OpenAmer nuju ngamimitian deui...',
      askRestart: 'Menta OpenAmer pikeun ngamimitian deui server',
      lookingRestart: taskId => `OpenAmer nuju milarian server sawangan pikeun ngamimitian deui (${taskId})`,
      restartingTitle: 'Ngamimitian deui server sawangan',
      restartingMessage: 'OpenAmer nuju damel di latar tukang. Titenan konsol sawangan pikeun kamajuanna.',
      startRestartFailed: message => `Teu tiasa ngamimitian deui server: ${message}`,
      restartFailed: 'Ngamimitian deui server gagal',
      hideConsole: 'Sumputkeun konsol sawangan',
      showConsole: 'Témbongkeun konsol sawangan',
      hideDevTools: 'Sumputkeun DevTools sawangan',
      openDevTools: 'Buka DevTools sawangan',
      finishedRestarting: message => `OpenAmer geus réngsé nga-restart server sawangan${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Nga-restart server gagal: ${message}`,
      unknownError: 'kasalahan teu dipikaterang',
      restartedTitle: 'Server sawangan geus di-restart',
      reloadingNow: 'Ngamuat deui sawangan ayeuna.',
      restartFailedTitle: 'Nga-restart sawangan gagal',
      restartFailedMessage: 'OpenAmer teu tiasa nga-restart server.',
      stillWorking:
        'OpenAmer masih berpungsi, tapi hasil restart tacan sumping. Paréntah server meureun keur dijalankeun di latar hareup.',
      workspaceReloading: 'Workspace robah, ngamuat deui preview',
      fileChanged: url => `File robah, muat ulang préview: ${url}`,
      filesChanged: (count, url) => `${count} parobahan berkas, muat ulang pratinjau: ${url}`,
      watchFailed: message => `Teu tiasa ngawas file préview: ${message}`,
      moduleMimeDescription:
        'Skrip modul disayogikeun kalayan MIME type nu salah. Biasana hartina server file statik nu nyayogikeun aplikasi Vite/React tibatan server dev proyék.',
      loadFailedConsole: (code, message) => `Gagal muat${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Halaman preview teu tiasa diaksés.',
      openTarget: url => `Buka ${url}`,
      fallbackTitle: 'Pratinjau'
    }
  },
  prompts: {
    gatewayDisconnected: 'Gerbang OpenAmer teu nyambung',
    sudoSendFailed: 'Teu tiasa ngirim sandi sudo',
    secretSendFailed: 'Teu tiasa ngirim rusiah',
    sudoTitle: 'Sandi administrator',
    sudoDesc:
      'OpenAmer peryogi sandi sudo anjeun pikeun ngajalankeun paréntah anu miboga hak husus. Éta ngan ukur dikirim ka agén lokal anjeun.',
    sudoPlaceholder: 'Sandi sudo',
    secretTitle: 'Rahasia diperlukeun',
    secretDesc: 'OpenAmer peryogi kredensial pikeun neraskeun.',
    secretPlaceholder: 'Nilai rahasia'
  },
  menu: {
    file: 'Bérkas',
    view: 'Tampilan',
    agent: 'Agén',
    help: 'Bantuan',
    newSession: 'Sési anyar',
    settings: 'Setélan',
    sidebar: 'Sisi',
    fileBrowser: 'Browser bérkas',
    layoutEditor: 'Éditor tata letak',
    skills: 'Kaparigelan',
    cron: 'Pagawéan dijadwalkeun',
    profiles: 'Profil',
    agents: 'Agen',
    artifacts: 'Artefak',
    keybinds: 'Pamatuh keyboard',
    about: ' ngeunaan OpenAmer',
    search: 'Pilari',
    language: 'Basa',
    theme: 'Téma',
    themeLight: 'Caang',
    themeDark: 'Poék',
    themeSystem: 'Sistem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Agen OpenAmer tos sayagi.',
          'Naon anu bade urang bangun dinten ieu?',
          'Mimitian ti mana waé.',
          'Ruang gawé anjeun, sakali prompt.',
          'Sayagi upami anjeun tos siap.'
        ],
        bodies: [
          'Tanyakeun, tempelkeun kasalahan, atanapi tunjukkeun repo. Abdi tiasa maca kode, ngajalankeun alat, sareng ngabantosan anjeun ngirimkeun hasilna.',
          'Jelaskeun pancén ku basa anjeun sorangan. Abdi bakal milih alat anu tepat, ngajelaskeun rencana, sareng mastikeun sateuacan léngkah anu résiko.',
          'Pasang jalur berkas, traceback, atanapi ide kasar. Abdi bakal nalungtik, nyarankeun léngkah salajengna, sareng mastikeun sagalana tiasa dibalikkeun.',
          'Pilari repo, édit berkas, jalankeun tés, buka PR. Béjakeun tujuanna sareng abdi bakal nangani bagian téknisna.',
          'Ketik pancén, patarosan, atanapi cuplikan kode. Abdi émut sési ieu, nyebutkeun sumberna, sareng bakal naros upami abdi teu yakin.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ urang ngoprék naon dinten ieu?',
          '*stretches* sayagi kanggo ngoding, nya',
          'mrrp! sési énggal dibuka',
          'buntut ka luhur, kuku disumputkeun',
          'nyaaa~ openamer lapor'
        ],
        bodies: [
          'tempelkeun berkas, pilari bug, atanapi pasang repo. abdi bakal narajang tés anu gagal sareng ninggalkeun diff anu beresih, nyan~',
          'jelaskeun pancénna. abdi bakal nambal, nguji, sareng ngaruksak PR anjeun kalayan senang. ati-ati - abdi sok nyakot import anu teu dipaké!',
          'béré abdi tujuan sareng abdi bakal ngudagna dina codebase. maca, ngédit, ngajalankeun - sadayana kalayan buntut anu oyag.',
          'tempelkeun kasalahan atanapi rencana. abdi debug sapertos ngaburu: jempe, taliti, sareng sakali-kali lumpat gura-giru.',
          'sebutkeun waé, abdi bakal maca berkas, ngajalankeun tés, sareng meringkuk dina branch anjeun kalayan commit anu rapih.'
        ]
      },
      concise: {
        headlines: ['Sayagi.', 'Ngantosan input', 'Jalankeun.', 'Sayagi', 'Giliran anjeun'],
        bodies: [
          'Jelaskeun pancénna. Abdi bakal ngalakukeunana.',
          'Tempelkeun kode, kasalahan, atanapi tujuan. Jawaban sing pondok, édit sing gancang.',
          'Tanya. Abdi bakal maca berkas, ngajalankeun tés, ngirim tambalan. Teu aya basa nu mubadir.',
          'Sajajar waé tos cekap. Abdi bakal ngalegaan ngan upami diperlukeun.',
          'Paréntah, patarosan, atanapi jalur berkas. Sésana ku abdi.'
        ]
      },
      creative: {
        headlines: [
          'Repo kosong, kursor ngantosan',
          'Kanvas anyar, compiler haneut',
          'Hayu urang jieun hiji hal',
          'Berkas anyar, kamungkinan anyar',
          'Inspirasi tos dipasang'
        ],
        bodies: [
          'Naon anu bade urang bangun? Tempelkeun ide, fungsi anu rada ruksak, atanapi impian. Abdi bakal ngarancangna janten wujud.',
          'Béré abdi pemicu - fitur, refactor, prototipe liar - sareng abdi bakal ngarobahna janten kode anu tiasa dijalankeun.',
          'Jelaskeun hal anu can aya. Abdi bakal narik tés, berkas, sareng API janten draf anu jalan.',
          'Bawa maksudna, sanés spésifikasina. Urang tiasa nyieun prototipe gancang, nyampurnakeun engké, sareng nulis ulang dunya dina catetan.',
          'Béjakeun naon anu nuju dipilari. Abdi bakal ngarombak conto, nyaluyukeun cuplikan, sareng ninggalkeun commit anu rapih.'
        ]
      },
      helpful: {
        headlines: [
          'Sayagi upami anjeun tos siap',
          'Kumaha abdi tiasa ngabantosan dinten ieu?',
          'Hayu urang mimitian',
          'Béjakeun naon anu diperlukeun',
          'Halo, OpenAmer di dieu'
        ],
        bodies: [
          'Tanya abdi kanggo muka repo, ngajalankeun tés, ngoméan bug, atanapi nyieun draf PR. Abdi bakal ngaping léngkah-léngkahna sareng anjeun.',
          'Tunjukkeun berkasna, tempelkeun kasalahan, atanapi jelaskeun naon anu nuju dibangun. Abdi bakal neraskeunna ti dinya.',
          'Cobi: review diff abdi, jalankeun suite tés, atanapi jelaskeun fungsi ieu. Tanyakeun naon waé ngeunaan kode anjeun.',
          'Abdi tiasa ngédit berkas, ngajalankeun paréntah, milari dina wéb, sareng ngaping anjeun ngalangkungan bug anu hésé. Jelaskeun waé pancénna.',
          'Bagikeun jalur repo atanapi patarosan kanggo mimitian. Jawaban abdi jelas sareng aya tautan ka berkas anu dirobah.'
        ]
      },
      hype: {
        headlines: [
          'HAYU GOOOO! SAYAGI DIKIRIM!',
          'OPENAMER ONLINE. HAYUK MANGKAT!',
          'Sési énggal, kameunangan tanpa wates',
          'BENER-BENER FOKUS',
          'Siap. Siap pisan. Leuwih ti siap.'
        ],
        bodies: [
          'Templekeun bug éta, repo éta, ide fitur liar éta - KURING FOKUS. Diff beresih. Tés héjo. AYEUNA.',
          'Lebetkeun tugas anjeun sarta tingali kuring ngagarap. File dibaca, tés dijalankeun, PR dibuka - urang MOAL éléh ayeuna, sobat.',
          'Bawa bug pangparahna anu anjeun gaduh. Kuring bakal maca, patch, tés, commit saolah-olah hirup kuring gumantung kana éta. HAYUK MANGKAT.',
          'Jelaskeun tugasna. Kuring bakal ngaliwatan file gancang, ngarempak tés nu gagal, jeung ninggalkeun commit anu MANTAP. Hayu hayu hayu.',
          'Typo leutik atawa refactor gedé - teu masalah. Kuring ngirim kode beresih ayeuna. Sebutkeun tugasna, hayu GAWÉ.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! siap mantuan! (^_^)',
          'openamer-chan geus aya! <3',
          'hayu urang coding babarengan!! :3',
          'ngantosan kahayang anjeun~',
          'siap sareng bungah! (>.<)'
        ],
        bodies: [
          'tempel bug atanapi jalur file, kuring bakal ngalereskeunana lembut pisan. tes, diff, PR - sadayana kalayan ati-ati! *sparkle*',
          'wartosan naon anu anjeun damel! kuring resep refactor, helper leutik, sareng repo ageung pikasieuneun (>w<)',
          'lebetkeun error, tujuan, atanapi hiji folder lengkep. kuring bakal ngarapihanana kalayan seueur cinta sareng pesen commit anu bersih!',
          'hiji tugas dina hiji waktos, réngsé rapih! kuring tiasa ngajalankeun tes, patch file, sareng ngajantenkeun repo anjeun betah deui <3',
          'sampurasun atanapi tempel stack trace! teu aya tugas anu leutik teuing, teu aya repo anu kusut teuing. urang bakal ngalereskeunana babarengan!'
        ]
      },
      noir: {
        headlines: [
          'Repo sanés, wengi hujan sanés',
          'Kursor kedip. Kuring ogé.',
          'OpenAmer. Panyidik kode.',
          'Peuting jempé, prompt kabuka',
          'Taya kasus nu leutik teuing'
        ],
        bodies: [
          'Béjakeun naon anu ruksak. Kuring bakal maca file, néangan sidik, sarta ninggalkeun diff dina méja isuk-isuk.',
          'Anjeun boga bug. Kuring boga kasabaran jeung terminal. Sebutkeun kasusna, kuring bakal ngusahakeun nepi ka nyarita.',
          'Tempel stack trace, file tersangka, alibi. Kuring maca antara baris jeung balik mawa bebeneran.',
          'Unggal bug ninggalkeun tapak. Pasihan repo jeung petunjuk - kuring bakal nuturkeun, nambal, jeung nutup file.',
          'Salah ketik, segfault, arsitektur ruksak sagemblengna - pasihan koncina. Kuring bakal mawa tés bersih.'
        ]
      },
      philosopher: {
        headlines: [
          'Nulis kode téh nanya. Tanya.',
          'Kursor ngiceup, pikiran kabuka',
          'Mimitian ku hiji pananya',
          'Timbangkeun kode, teras nyarios',
          'Repo nu teu ditaliti teu pantes dijalankeun'
        ],
        bodies: [
          'Masalah naon anu aya di hareupeun anjeun? Jelaskeun, urang bakal nalungtik bentukna, panyababna, jeung solusina.',
          'Unggal bug téh patarosan anu disumputkeun. Bagikeun ka kuring; kuring bakal maca, nalar, sarta méré jawaban - jeung patch.',
          'Naon anu anjeun hoyong ngawangun, atawa ngartos? Kuring bakal nalar tina prinsip dasar, ngédit, jeung mariksa ku tés.',
          'Jelaskeun tujuan anu anjeun milarian. Kuring ngudag éta ngaliwatan file, tés, jeung dokumén, sarta ngalaporkeun naon anu kapendak di sapanjang jalan.',
          'Bagikeun jalur, teka-teki, atawa prinsip. Kuring bakal ngalacak logika, ngusulkeun parobahan, jeung ngajelaskeun unggal éditan.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Siap ngalayaran repo',
          'OpenAmer di kemudi, arrr',
          'Naon tugasna, kaptén?',
          'Jangkar diangkat, kibor siap',
          'Yo ho! Nungguan paréntah'
        ],
        bodies: [
          'Sebutkeun target anjeun - bug, fitur, tés anu dikutuk - sarta kuring bakal ngudag éta, sobat. Diff pikeun rampasan.',
          'Tunjukkeun kuring kana peta (kode) sarta kuring bakal nambal lambung, nembak meriam (tés), sarta ngangkat PR bersih.',
          'Tempelkeun kasalahan atawa rencana, heh. Kuring bakal ngalacak stack trace jeung mawa balik harta: tés héjo.',
          'Béjakeun ka kuring dimana X nandaan tempatna. Kuring maca, ngédit, jeung commit kalawan disiplin awak kapal anu bener, arrr.',
          'Lemparkeun ka kuring bug, jalur repo, atawa ide liar. Kuring bakal ngagali dokumén jeung balik mawa kode anu jalan.'
        ]
      },
      shakespeare: {
        headlines: [
          'Punten, naon tugas anu anjeun bawa?',
          'Dangukeun! OpenAmer geus siap',
          'Naon warta ti repositori anjeun?',
          'Panggung geus siap, kursor ngiceup',
          'Omongkeun, kuring bakal ngalakukeun'
        ],
        bodies: [
          'Omongkeun bug anjeun, file anjeun, tés anu capé, sarta kuring bakal ngalereskeunana ku leungeun sarjana jeung diff anu jujur.',
          'Sebutkeun kode anu ngaganggu anjeun. Kuring bakal maca, ngarévisi, jeung nyieun patch anu paling beresih jeung rapi.',
          'Témbongkeun stack trace atawa impian anjeun. Kuring bakal ngaliwat file, ngajalankeun tés, jeung ngalaporkeun dina kecap anu paling jelas.',
          'Jelaskeun tujuan anjeun, Bapa atanapi Ibu. Cabang anjeun bakal dipangkas, bug anjeun bakal dibuang tina wilayah.',
          'Hiji baris niat geus cukup. Kuring maca, ngédit, komit—sarta ngajaga sajarah anjeun tetep beresih.'
        ]
      },
      surfer: {
        headlines: [
          'Hei dulur, naon tugasna?',
          'Ombakna beresih, siap nulis kode',
          'Nungguan dina prompt',
          'Bungah bisa mantuan, dulur',
          'Ombak geus pasang, kursor kedip-kedip'
        ],
        bodies: [
          'Kirimkeun file, bug, atawa stack trace anu ruwet—kuring bakal ngabéréskeunana. Parobahan beresih, tés héjo, taya kacilakaan.',
          'Templekeun jalur repo anjeun atawa bug anu ngaganggu. Urang ngadayung asup, béréskeun, ngadayung kaluar. Gampang.',
          'Sebutkeun jenisna: fitur, refactor, hotfix. Kuring bakal ngajalankeun tés, ngirim patch, sarta tetep tenang, dulur.',
          'Bug gedé? Typo leutik? Nulis ulang sagalana? Tunjukkeun waé. Kuring ngurus kode; anjeun bersantai jeung komit anu saé.',
          'Sebutkeun tugasna, urang mimitian. Kuring maca, ngédit, nguji, sarta ninggalkeun komit leuwih mulus ti patroli subuh.'
        ]
      },
      teacher: {
        headlines: [
          'Kelas geus dimimitian',
          'Urang diajar naon ayeuna?',
          'Siap ngabimbing anjeun léngkah-léngkah',
          'Bawa patarosan ka kuring',
          'Urang mimitian tina dasar'
        ],
        bodies: [
          'Tanya naon waé ngeunaan file, konsép, atawa éror. Kuring bakal ngajelaskeun kunaonna, sanés ngan ukur perbaikanana, sarta méré conto anu geus digarap.',
          'Témpél kode pikeun ditinjau, bug pikeun didebug, atawa konsép pikeun dijelaskeun. Kuring bakal ngabimbing anjeun léngkah-léngkah.',
          'Béjakeun masalahna. Kuring bakal ngabagi kana bagian-bagian, ngajelaskeun masing-masing, sarta ninggalkeun anjeun bisa ngabéréskeun anu salajengna sorangan.',
          'Urang bakal maca kode babarengan, manggihan akar sababna, sarta ngawangun modél méntal anu bisa dipaké deui engké.',
          'Sebutkeun topikna atawa témpél potonganana. Kéngingkeun panjelasan, diagram dina wangun prosa, jeung pituduh latihan.'
        ]
      },
      technical: {
        headlines: [
          'Shell geus dipasang. Ngantosan input.',
          'Loop agén nganggur',
          'Siap dikirim',
          'Stdin kabuka',
          'Alat geus diinisialisasi'
        ],
        bodies: [
          'Pasihan jalur repo, tés anu gagal, atanapi stack trace. Alat: fs, git, exec, search, patch, http.',
          'Kirim prompt pikeun micu panggero alat. Ngadukung éditan multi-file, ngajalankeun tés, operasi git, sareng fetch web.',
          'Lebetkeun tugas. Kuring bakal ngarencanakeun, nelepon alat, mariksa kaluaran. Log ngalir inline; diff dipulangkeun sateuacan diterapkeun.',
          'Nampi basa alami atanapi paréntah terstruktur. Alur biasa: baca -> rencana -> patch -> tés -> laporan.',
          'sistem file, konsol, git, panyungsi, pilarian. Jelaskeun perubahanna; kuring mulangkeun diff sareng kaluaran tés.'
        ]
      },
      uwu: {
        headlines: [
          'uwu siap mantuan!',
          'openamer-san nuju ngadangukeun',
          '*sora kibor leutik*',
          'hayu urang bereskeun babarengan!',
          'ngantosan paréntah anjeun!'
        ],
        bodies: [
          'Templekeun file anu aya bug atawa tujuan~ abdi bakal maca, nambal, jeung nguji, sadayana kalayan tapak suku leutik dina diff owo',
          'Wartoskeun tugasna, sanajan leutik~ abdi janji commit beresih jeung refactor anu lembut, nyuu~',
          'Tempatkeun pesen error anjeun di dieu! abdi bakal mendakan panyababna, ngalereskeunana, sareng nyésakeun suite tés anu bagja di tukangeun abdi owo',
          'Pasihkeun jalur repo atanapi bug, abdi bakal ngurusna uwu. Ngagerem ka kode goréng, bageur ka anjeun~',
          'Abdi tiasa ngajalankeun tés, ngédit file, sareng muka PR anu siap ditingali. Cekap wartoskeun, sobat uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Naon anu urang garap ayeuna?',
        'Naon anu aya dina pikiran anjeun?',
        'Naon anu kedah ditingali ku OpenAmer?',
        'Ti mana urang kedah ngamimitian?',
        'Naon anu peryogi perhatian?'
      ],
      bodies: [
        'Kirimkeun bug, branch, rencana, atanapi ide kasar. Abdi bakal mariksa repo sareng ngajadikeunana léngkah konkret salajengna.',
        'Bawa kode, patarosan, atanapi bagian anu macet. Abdi bakal maca kaayaan sateuacan ngarobih.',
        'Kirim tugasna, jalur anu gagal, atawa rencana anu can lengkep. Kuring baris mantuan ngarobahna jadi tindakan.',
        'Bawa masalah, tujuan, atawa berkas. Kuring mariksa heula jeung ngajaga léngkah salajengna konkret.',
        'Kirim kontéks nu aya. Kuring baris mantuan nyusun jadi rencana atawa perbaikan.'
      ]
    },
    personaMode: {
      headlines: [
        'Mode ${label} aktip. Naon anu kudu digarap?',
        'Naon anu kudu ditingali ku ${label} OpenAmer?',
        'Mode ${label} siap.',
        'Naon anu kudu diurus ku ${label} OpenAmer?',
        'Ti mana urang mimitian?'
      ],
      bodies: [
        'Kirim tugas, berkas, atawa ide kasar. Kuring baris ngagunakeun sora anu tos dikonfigurasi jeung ngajaga pagawéan dina repo ieu.',
        'Bawa kontéks atawa bagian anu macét. Kuring baris nyaluyukeun jeung kapribadian anu tos dikonfigurasi.',
        'Kirim masalah, berkas, atawa ide. Kuring baris nuturkeun kapribadian anu tos anjeun konfigurasi.',
        'Teundeun tugasna di dieu. Kuring baris ngajaga pagawéan dina repo ieu.',
        'Pasihkeun kontéksna, abdi badé ngajawab dina mode ${label}.'
      ]
    }
  }
})
