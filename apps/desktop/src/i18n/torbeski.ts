import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// torbeski — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const torbeski = defineLocale({
  common: {
    apply: 'Primijeni',
    back: 'Nazad',
    save: 'Sačuvaj',
    saving: 'Spremanje…',
    cancel: 'Otkaži',
    change: 'Promijeni',
    choose: 'Odaberi',
    clear: 'Očisti',
    close: 'Zatvori',
    collapse: 'Sakrij',
    confirm: 'Potvrdi',
    connect: 'Poveži',
    connecting: 'Povezivanje…',
    continue: 'Nastavi',
    copied: 'Kopirano',
    copy: 'Kopiraj',
    copyFailed: 'Kopiranje nije uspjelo',
    delete: 'Obriši',
    docs: 'Dokumenti',
    done: 'Gotovo',
    error: 'Greška',
    expand: 'Proširi',
    failed: 'Neuspjeh',
    formatJson: 'Formatiraj JSON',
    free: 'Besplatno',
    loading: 'Učitavanje…',
    notSet: 'Nije postavljeno',
    refresh: 'Osvježi',
    remove: 'Ukloni',
    replace: 'Zamijeni',
    retry: 'Ponovi',
    run: 'Pokreni',
    send: 'Pošalji',
    set: 'Postavi',
    skip: 'Preskoči',
    update: 'Ažuriraj',
    on: 'Uključeno',
    off: 'Isključeno',
    tryHint: term => `Обиди се „${term}”`
  },
  fileMenu: {
    revealFinder: 'Prikaži u Finderu',
    revealExplorer: 'Prikaži u Exploreru',
    revealFileManager: 'Отвори ја содржателната мапа',
    revealInSidebar: 'Прикажи во стаблото на датотеки',
    copyPath: 'Копирај патека',
    copyRelativePath: 'Копирај релативна патека',
    rename: 'Преименувај…',
    delete: 'Избриши',
    renameTitle: 'Преименувај',
    renameLabel: 'Ново име',
    deleteTitle: name => `Избриши ${name}?`,
    deleteBody: 'Ќе се премести во Кошчето — можеш да го вратиш од таму.',
    pathCopied: 'Патеката е копирана'
  },
  keybinds: {
    actions: {
      'composer.help': 'Brza pomoć',
      'composer.history': 'Kretanje pop-upa / istorije',
      'composer.cancel': 'Zatvori pop-up · otkaži pokretanje',
      'profile.switch.10': 'Premini na profil 10',
      'profile.switch.11': 'Premini na profil 11',
      'profile.switch.12': 'Premini na profil 12',
      'profile.switch.13': 'Premini na profil 13',
      'profile.switch.14': 'Premini na profil 14',
      'profile.switch.15': 'Premini na profil 15',
      'profile.switch.16': 'Premini na profil 16',
      'profile.switch.17': 'Premini na profil 17',
      'profile.switch.18': 'Premini na profil 18',
      'profile.next': 'Sleden profil',
      'profile.prev': 'Prethoden profil',
      'profile.toggleAll': 'Preklopi pregled na site profili',
      'profile.create': 'Napravi profil',
      'composer.send': 'Prati poraka',
      'composer.newline': 'Vnesi nov red',
      'composer.steer': 'Usmeri tekot',
      'composer.queue': 'Stavi poraka vo red',
      'composer.sendQueued': 'Prati sledniot vo red',
      'composer.mention': 'Navedi datoteki, folderi, URL-ovi',
      'composer.slash': 'Paleta za slash komandi',
      'keybinds.openPanel': 'Odpri bližnjice tipkovnice',
      'nav.commandPalette': 'Odpri paleto ukazov',
      'nav.commandCenter': 'Отвори команднен центар',
      'nav.settings': 'Отвори поставувања',
      'nav.profiles': 'Отвори профили',
      'nav.skills': 'Отвори вештини',
      'nav.messaging': 'Отвори пораки',
      'nav.artifacts': 'Отвори артефакти',
      'nav.cron': 'Отвори закажани задачи',
      'nav.agents': 'Отвори агенти',
      'session.new': 'Нова сесија',
      'session.newTab': 'Нов таб за сесија',
      'session.newWindow': 'Нов прозорец',
      'session.next': 'Следна сесија',
      'session.prev': 'Претходна сесија',
      'session.slot.1': 'Пребаци на неодамна сесија 1',
      'session.slot.2': 'Пребаци на неодамна сесија 2',
      'session.slot.3': 'Пребаци на неодамна сесија 3',
      'session.slot.4': 'Пребаци на неодамна сесија 4',
      'session.slot.5': 'Пребаци на неодамна сесија 5',
      'session.slot.6': 'Пребаци на неодамна сесија 6',
      'session.slot.7': 'Пребаци на неодамна сесија 7',
      'session.slot.8': 'Пребаци на неодамна сесија 8',
      'session.slot.9': 'Пребаци на неодамна сесија 9',
      'session.focusSearch': 'Пребарај сесии',
      'session.togglePin': 'Закачи / откачи тековна сесија',
      'workspace.newWorktree': 'Ново работно дрво',
      'composer.focus': 'Фокусирај на композитор',
      'composer.modelPicker': 'Отвори избор на модел',
      'composer.voice': 'Започни / прекини гласовен разговор',
      'view.toggleSidebar': 'Пребаци бочна листа на сесии',
      'view.toggleRightSidebar': 'Пребаци прелистувач на датотеки',
      'view.toggleReview': 'Пребаци панел за преглед',
      'view.showFiles': 'Прикажи прелистувач на датотеки',
      'view.showTerminal': 'Пребаци терминал',
      'view.newTerminal': 'Нов терминал',
      'view.nextTerminal': 'Следен терминал',
      'view.prevTerminal': 'Претходен терминал',
      'view.closeTerminal': 'Затвори терминал',
      'view.terminalSelection': 'Испрати избор од терминал до композитор',
      'view.closeTab': 'Затвори таб',
      'view.reopenTab': 'Повратно отвори затворен таб',
      'view.flipPanes': 'Ndrysho anët e anës',
      'appearance.toggleMode': 'Kthe dritën / errësirën',
      'profile.default': 'Kthehu në profilin standarde',
      'profile.switch.1': 'Kthehu në profilin 1',
      'profile.switch.2': 'Kthehu në profilin 2',
      'profile.switch.3': 'Kthehu në profilin 3',
      'profile.switch.4': 'Kthehu në profilin 4',
      'profile.switch.5': 'Kthehu në profilin 5',
      'profile.switch.6': 'Kthehu në profilin 6',
      'profile.switch.7': 'Kthehu në profilin 7',
      'profile.switch.8': 'Kthehu në profilin 8',
      'profile.switch.9': 'Kthehu në profilin 9'
    },
    title: 'Кратенки на тастатура',
    search: 'Пребарај кратенки…',
    rebind: 'Преназначи',
    reset: 'Ресетирај на стандардно',
    resetAll: 'Ресетирај сè',
    pressKey: 'Притисни копче…',
    subtitle: open => `Kliknite bližnjico za ponovno povezavo · ${open} odpre to ploščo.`,
    set: 'nastavi',
    conflictWith: label => `Tudi povezano z “${label}”`,
    categories: {
      composer: 'Skladatelj',
      profiles: 'Profili',
      session: 'Seja',
      navigation: 'Navigacija',
      view: 'Pogled'
    }
  },
  language: {
    label: 'Jezik',
    description: 'Izaberi jezik za desktop interfejs.',
    saving: 'Čuvam jezik…',
    saveError: 'Ažuriranje jezika nije uspelo',
    switchTo: 'Promeni jezik',
    searchPlaceholder: 'Pretraži jezike…',
    noResults: 'Nema pronađenih jezika'
  },
  settings: {
    closeSettings: 'Zatvori podešavanja',
    exportConfig: 'Izvezi konfiguraciju',
    importConfig: 'Uvezi konfiguraciju',
    resetToDefaults: 'Vrati na podrazumevano',
    resetConfirm: 'Vrati sva podešavanja na OpenAmer podrazumevano?',
    exportFailed: 'Izvoz nije uspeo',
    resetFailed: 'Resetovanje nije uspelo',
    nav: {
      providers: 'Provajderi',
      providerAccounts: 'Nalozi',
      providerApiKeys: 'API ključevi',
      providerCustomEndpoints: 'Prilagođeni krajnji tačke',
      apiKeys: 'Alati i ključevi',
      keybinds: 'Prečice tastature',
      keysTools: 'Alati',
      keysSettings: 'Podešavanja',
      archivedChats: 'Arhivirani razgovori',
      about: 'O programu',
      billing: 'Fakturisanje',
      notifications: 'Obaveštenja',
      plugins: 'Dodaci',
      gateway: 'Порта',
      mcp: 'MCP',
      groups: {
        chat: 'Чат и одговори',
        connect: 'Пристап и клучеви',
        behavior: 'Однесување',
        surface: 'Интерфејс',
        system: 'Систем'
      },
      appearanceViews: {
        display: 'Приказ',
        language: 'Јазик',
        pet: 'Придружник',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Главен модел',
        fallback: 'Резервни модели',
        auxiliary: 'Помошни модели',
        subagents: 'Под-агенти',
        moa: 'Мешавина од агенти'
      }
    },
    plugins: {
      title: 'Desktop dodaci',
      blurb:
        'UI ekstenzije učitane u ovu aplikaciju — uključene u build ili smestene u folder desktop-plugins (uključujući one koje OpenAmer piše). Onemogućavanje odmah uklanja dodatak i ostaje aktivan nakon restartova.',
      openFolder: 'Otvori folder dodataka',
      rescan: 'Ponovo skeniraj',
      reveal: 'Prikaži u menadžeru fajlova',
      enable: 'Omogući',
      disable: 'Onemogući',
      failed: 'neuspešno',
      empty: 'Сè уште нема инсталирани десктоп приклучоци.',
      kinds: {
        bundled: 'во пакет',
        disk: 'на диск',
        runtime: 'извршување'
      },
      count: n => `${n} instaluar`,
      manage: 'Управувај со додатоци за агент'
    },
    notifications: {
      title: 'Известувања',
      intro:
        'Нативни десктоп известувања, одделни од известувањата во апликацијата. Овие се локални за уредот — секој компјутер ги чува своите поставки.',
      enableAll: 'Овозможи известувања',
      enableAllDesc: 'Главен прекинувач. Исклучете го за да ги замолчите сите известувања подолу.',
      focusedHint: 'Известувањата за завршување се активираат само додека OpenAmer е во позадина.',
      kinds: {
        approval: {
          label: 'Потребно одобрување',
          description: 'Една команда чека да ја одобрите или одбиете.'
        },
        input: {
          label: 'Потребен внес',
          description: 'OpenAmer постави прашање или му треба лозинка или тајна.'
        },
        turnDone: {
          label: 'Одговорот е готов',
          description: 'Еден круг заврши додека OpenAmer беше во позадина.'
        },
        turnError: {
          label: 'Кругот не успеа',
          description: 'Еден круг заврши со грешка.'
        },
        backgroundDone: {
          label: 'Задачата во позадина заврши',
          description: 'Një komandë terminali në sfond u përfundua.'
        },
        credits: {
          label: 'Alerta kredish',
          description: 'Qasja kredish është pauzuar ose ripërtëruar.'
        }
      },
      test: 'Dërgo njoftim testimi',
      testTitle: 'OpenAmer',
      testBody: 'Njoftimet funksionojnë.',
      testSent:
        'Testi u dërgua. Nëse nuk shfaqet asgjë, kontrolloni lejet e njoftimeve të OS-së dhe Fokusin/Jo Nderprerë.',
      testUnsupported: 'Ky sistem nuk mbështet njoftime native.',
      completionSoundTitle: 'Tingulli i Përfundimit',
      completionSoundDesc: 'Luaj kur rruga e agentit përfundon. Zgjidhni një parazgjedhje dhe parashikoni këtu.',
      completionSoundPreview: 'Parashiko'
    },
    searchPlaceholder: {
      config: 'Пребарај поставки...',
      gateway: 'Врска со гејтвеј...',
      keys: 'Пребарај API клучеви...',
      mcp: 'Пребарај MCP сервери...',
      sessions: 'Пребарај архивирани сесии...',
      about: 'Rreth OpenAmer Desktop'
    },
    modeOptions: {
      light: {
        label: 'Светло',
        description: 'Светли површини на работниот сто'
      },
      dark: {
        label: 'Тамно',
        description: 'Работен простор со слаб отсјај'
      },
      system: {
        label: 'Систем',
        description: 'Следи изглед на ОС'
      }
    },
    appearance: {
      title: 'Изглед',
      intro:
        'Овие се само десктоп поставки за приказ. Режимот ја контролира осветленоста; темата ја контролира палетата на акценти и стилот на површината за разговор.',
      colorMode: 'Режим на боја',
      colorModeDesc: 'Избери фиксен режим или остави OpenAmer да го следи подесувањето на системот.',
      toolViewTitle: 'Приказ на повикување алатки',
      toolViewDesc: 'Продукт ги крие сировите податоци на алатките; Технички го прикажува целосниот влез/излез.',
      uiScaleTitle: 'Размер на интерфејс',
      translucencyTitle: 'Проѕирност на прозорец',
      translucencyDesc: 'Гледај го работниот сто низ целиот прозорец. Само macOS и Windows.',
      importedBadge: 'Увезено',
      pet: {
        title: 'Миленик',
        intro:
          'Усини анимирана petdex маскота што лебди над апликацијата и реагира на тоа што го прави OpenAmer — трча додека се извршуваат алатките, слави при успех, се лути при грешки.',
        restartHint:
          'Милениците бараат брзо рестартирање — апликацијата што работи е стартувана пред да се додаде оваа функција. Излези и отвори OpenAmer повторно, па врати се тука.',
        on: 'Вклучено',
        off: 'Исклучено',
        scaleTitle: 'Големина',
        scaleDesc: 'Промени ја големината на лебдечката маскота. Се применува веднаш насекаде.',
        roamTitle: 'Шета',
        roamDesc: 'Дозволи миленикот сам да шета по прозорецот кога е неактивен.',
        chooseTitle: 'Избери миленик',
        chooseDesc: 'Кога ќе избереш еден, се инсталира (ако треба) и станува активен.',
        searchPlaceholder: 'Пребарај миленици…',
        unreachable: 'Не можеше да се стигне до галеријата petdex. Провери ја врската и отвори ја страницава повторно.',
        installedTag: 'инсталирано',
        generatedTag: 'Генерирано',
        deleteBody: 'Ова трајно го брише миленикот — не може повторно да се инсталира.',
        deleteConfirm: 'Избриши',
        renameTitle: 'Преименувај миленик',
        renamePlaceholder: 'Именувај го миленикот',
        noMatch: query => `Нема миленичиња што одговараат на "${query}".`,
        countCapped: (cap, total) => `Прикажани ${cap} од ${total} — пишувај за да стесниш.`,
        count: n => `${n} милениче${n === 1 ? '' : 's'}.`,
        uninstall: name => `Деинсталирај ${name}`,
        delete: name => `Избриши ${name}`,
        deleteTitle: name => `Избриши ${name}?`,
        rename: name => `Преименувај ${name}`,
        renameSave: 'Зачувај',
        exportPet: name => `Извези ${name}`,
        adoptFailed: slug => `Не можеше да се усвои ${slug}`,
        uninstallFailed: slug => `Не можеше да се деинсталира ${slug}`,
        renameFailed: slug => `Не можеше да се преименува ${slug}`,
        exportFailed: slug => `Не можеше да се извезе ${slug}`,
        noneAvailable: 'Нема достапни миленичиња за вклучување во моментов.',
        turnOnFailed: 'Не можеше да се вклучи миленичето.',
        turnOffFailed: 'Не можеше да се исклучи миленичето.'
      },
      uiScaleDesc: (percent: number) =>
        `Shkallon tekstin dhe kontrollët në të gjithë aplikacionin. Cmd/Ctrl me +, - dhe 0 funksionon gjithashtu. Aktuale: ${percent}%.`,
      backdropTitle: 'Prapavija e Chat',
      backdropDesc: 'Imazhi i statujës të hollë mbrapa bisedës.',
      embedsTitle: 'Inkorporimet Brendës',
      embedsDesc:
        'Parashikimet e pasura ngrohen nga faqet e tretta (YouTube, X, …). Pyet tregon një vendndodhës deri sa ti lejo secilën; Gjithmonë i ngarkon automatikisht; Çaktivizo ruan lidhjet e thjeshta.',
      embedsAsk: 'Pyet',
      embedsAlways: 'Секогаш',
      embedsOff: 'Исклучено',
      embedsReset: (count: number) => `Ресетирај ${count} дозволено ${count === 1 ? 'service' : 'services'}`,
      product: 'Производ',
      productDesc: 'Активност на алатка пријателска за луѓе со концизни резимеа.',
      technical: 'Технички',
      technicalDesc: 'Вклучи ги сировите аргументи/резултати на алатката и детали на ниско ниво.',
      themeTitle: 'Тема',
      themeDesc: 'Само десктоп палети. Избраниот режим се применува одозгора.',
      themeProfileNote: profile => `Зачувано за профилот ${profile} — секој профил ја чува својата тема.`,
      installTitle: 'Инсталирај од VS Code',
      installDesc:
        'Залепи ID на екстензија од Marketplace (на пр. dracula-theme.theme-dracula) за да ја конвертираш нејзината тема во десктоп палета.',
      installPlaceholder: 'издавач.додаток',
      installButton: 'Инсталирај',
      installing: 'Инсталирање…',
      installError: 'Не можеше да се инсталира таа тема.',
      installed: name => `Инсталирано „${name}“.`,
      removeTheme: 'Отстрани тема',
      themeDescriptions: {
        cyberpunk: 'Неонско зелено на црно — матрикс терминал',
        ember: 'Топла темноцрвена и бронзена — атмосфера на ковачница',
        midnight: 'Длабока сино-виолетова со ладни акценти',
        mono: 'Чиста сива скала — минимално и фокусирано',
        openamer: 'Стаклени неутрални тонови со сини акценти на OpenAmer',
        'openamer-2026': 'Нейтральные серые, почти чёрные действия, пилюльный композер — стандарт 2026 года',
        slate: 'Холодный сланцевый синий — тема для разработчиков'
      },
      themeSearchPlaceholder: 'Ищите свои темы или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    credentials: {
      remove: 'Отстрани',
      getKey: 'Земи клуч',
      saving: 'Зачувување',
      pasteKey: 'Залепи клуч',
      optional: 'Опционално',
      enterValueFirst: 'Внеси вредност прво.',
      couldNotSave: 'Не можеше да се зачува акредитивот.',
      pasteLabelKey: label => `Залепи ${label} клуч`
    },
    envActions: {
      credentialActions: 'Дејства со акредитиви',
      manageInKeys: 'Управувај во API клучеви',
      docs: 'Документи',
      hideValue: 'Скриј вредност',
      revealValue: 'Покажи вредност',
      replace: 'Замени',
      set: 'Постави',
      clear: 'Исчисти',
      actionsFor: label => `Активности за ${label}`
    },
    gateway: {
      loading: 'Се вчитуваат поставките за гејтвеј...',
      unavailableTitle: 'Поставките за гејтвеј не се достапни',
      unavailableDesc: 'Десктопскиот IPC мост не ги изложува поставките за гејтвеј.',
      title: 'Поврзување со гејтвеј',
      envOverride: 'надјавување од env',
      intro:
        'OpenAmer Desktop по стандард стартува свој локален гејтвеј. Користи далечински гејтвеј кога сакаш оваа апликација да управува со веќе активен OpenAmer бекенд на друга машина или зад доверлив прокси. Избери профил подолу за да му дадеш свој далечински хост.',
      appliesTo: 'Се однесува на',
      allProfiles: 'Сите профили',
      defaultConnection: 'Стандардна врска за секој профил што нема сопствено надјавување.',
      sshHostDesc: 'user@host, или алијас на хост од ~/.ssh/config.',
      sshHostPick: 'Избери хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Алијас на хост од ~/.ssh/config, или Прилагодено за да напишеш еден.',
      sshHostCustom: 'Прилагодено (внеси рачно)…',
      sshUserTitle: 'Корисник',
      sshUserDesc: 'Празно = ~/.ssh/config или твојот сегашен корисник.',
      sshUserPlaceholder: 'од ~/.ssh/config',
      sshPortTitle: 'Порта',
      sshPortDesc: 'Празно = 22 или портата од ~/.ssh/config.',
      sshKeyTitle: 'Датотека за идентитет',
      sshKeyDesc: 'Пат до приватниот клуч. Празно = ssh-agent или ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Пат до OpenAmer (незадолжително)',
      sshOpenAmerPathDesc: 'Целосен пат до далечниот openamer бинар. Празно = авто-детекција.',
      sshOpenAmerPathPlaceholder: 'авто-детекција',
      sshTestConnection: 'Тестирај SSH',
      sshConnect: 'Поврзи',
      sshButtonsHint: 'Зачувај важи за следното стартување. Поврзи се поврзува повторно сега.',
      sshIncompleteHost: 'Внеси SSH хост пред да се поврзеш.',
      sshErrUnreachable: 'Не можев да стигнам до тој хост преку SSH. Провери го хостот, портата и мрежата.',
      sshErrAuth:
        'SSH автентикацијата не успеа. Вчитај го твојот клуч во ssh-agent (ssh-add) или постави IdentityFile во ~/.ssh/config — OpenAmer го извршува ssh неинтерактивно.',
      sshErrHostKey:
        'Клучот на домаќинот се ПРОМЕНИ од последното поврзување. Провери дали ова е очекувано, потоа изврши ssh-keygen -R <host> и поврзи се повторно.',
      sshErrNotInstalled:
        'OpenAmer не е инсталиран на оддалечениот домаќин. Инсталирај го таму (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) или постави ја патеката до OpenAmer.',
      sshErrPlatform:
        'Неподдржана оддалечена платформа. Режимот OpenAmer Desktop SSH поддржува Linux, macOS и Windows оддалечени домаќини.',
      sshErrTimeout: 'SSH врската истече. Домаќинот можеби е недостапен или спие.',
      sshErrUpdateRequired: 'Ажурирај го OpenAmer на оддалечениот домаќин пред да се поврзеш со Desktop SSH.',
      sshErrUnknown: 'SSH врската не успеа.',
      profileConnection: profile =>
        `Поврзувањето се користи само кога „${profile}“ е активен профил. Избери 'Користи стандарден гејтвеј' за да го отстраниш пребришувањето.`,
      envOverrideTitle: 'Променливите на околината ја контролираат оваа десктоп сесија.',
      envOverrideDesc:
        'Исчисти ги OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN за да ги користиш зачуваните поставки подолу.',
      modeTitle: 'Режим на поврзување',
      localTitle: 'Локален гејтвеј',
      localDesc: 'Започни приватен OpenAmer бекенд на localhost. Ова е стандардното и работи офлајн.',
      inheritTitle: 'Користи стандарден гејтвеј',
      inheritDesc: 'Отстрани го пребришувањето на овој профил и користи го стандардното поврзување.',
      remoteTitle: 'Ремотен гејтвеј',
      remoteDesc: 'Поврзи ја оваа десктоп лупка со ремотен OpenAmer бекенд.',
      remoteAuthHint:
        'Хостираните премини користат OAuth или корисничко име и лозинка; самостојно хостираните можат да користат сесиски токен.',
      cloudTitle: 'OpenAmer Облак',
      cloudDesc: 'Најави се еднаш на OpenAmer Облак и избери од агентите на твојата сметка — без лепење URL.',
      cloudSignInTitle: 'OpenAmer Облак',
      cloudSignIn: 'Најави се на OpenAmer Облак',
      cloudSignedIn: 'Најавен на OpenAmer Облак',
      cloudNeedsSignIn: 'Најави се на OpenAmer Облак за да ги најдеш агентите на твојата сметка.',
      cloudSignedInDesc: 'Најавен си. Избери агент подолу; сесијата се обновува автоматски.',
      cloudAgentsTitle: 'Твоите агенти',
      cloudOrgPickerTitle: 'Избери организација',
      cloudOrgSelect: 'Избери',
      cloudOrgChange: 'Смени организација',
      cloudOrgRole: role => `Улога: ${role}`,
      cloudLoadingAgents: 'Се вчитуваат твоите агенти…',
      cloudNoAgents: {
        before: 'Не се најдени агенти на оваа сметка. Создај еден во ',
        linkText: 'порталот OpenAmer',
        after: ', па освежи.'
      },
      cloudRefresh: 'Освежи',
      cloudConnect: 'Поврзи',
      cloudConnecting: 'Се поврзува…',
      cloudDiscoverFailed: 'Не може да се вчитаат твоите агенти од облакот OpenAmer',
      cloudConnectFailed: 'Не може да се поврзе со тој агент',
      cloudSignInFailed: 'Најавувањето во облакот OpenAmer не успеа',
      cloudSignedOutTitle: 'Одјавен од облакот OpenAmer',
      cloudSignedOutMessage: 'Исчистена е сесијата на облакот OpenAmer.',
      cloudConnectedTitle: 'Поврзано',
      cloudConnectedPill: 'Поврзано',
      cloudConnectedTo: name => `Поврзано со ${name}.`,
      cloudAgentProvisioning: 'Се подготвува…',
      cloudStatusLabel: status => `Состојба: ${status}`,
      remoteUrlTitle: 'Оддалечена URL',
      remoteUrlDesc:
        'Основна URL за заднинскиот сервис на оддалечената контролна табла. Поддржани се префикси на патеката, на пример /openamer.',
      probing: 'Се проверува како овој премин го потврдува идентитетот…',
      probeError:
        'Сѐ уште не може да се пристапи до овој премин. Проверете ја URL — начинот на потврдување идентитет ќе се појави штом одговори.',
      signedIn: 'Најавени сте',
      signIn: 'Најави се',
      signOut: 'Одјави се',
      signInWith: provider => `Најави се со ${provider}`,
      authTitle: 'Потврда на идентитет',
      authSignedInPassword:
        'Овој пристапен јазол користи корисничко име и лозинка. Најавени сте; сесијата се обновува автоматски.',
      authSignedInOauth: 'Овој пристапен јазол користи OAuth. Најавени сте; сесијата се обновува автоматски.',
      authNeedsPassword:
        'Овој пристапен јазол користи корисничко име и лозинка. Најавете се за да ја овластите оваа десктоп-апликација.',
      authNeedsOauth: provider =>
        `Овој пристапен јазол користи OAuth. Најавете се со ${provider} за да ја овластите оваа десктоп-апликација.`,
      tokenTitle: 'Токен за сесија',
      tokenDesc:
        'Токенот за сесија на контролната табла што се користи за пристап преку REST и веб-сокет. Оставете празно за да го задржите зачуваниот токен.',
      existingToken: value => `Постоечки токен ${value}`,
      savedToken: 'зачуван',
      pasteSessionToken: 'Залепи токен за сесија',
      testRemote: 'Тестирај оддалечено',
      saveForRestart: 'Зачувај за следното рестартирање',
      saveAndReconnect: 'Зачувај и поврзи се пак',
      diagnostics: 'Дијагностика',
      diagnosticsDesc:
        'Прикажи го десктоп.лог во управувачот со датотеки — корисно кога мрежната порта не се стартува.',
      openLogs: 'Отвори дневници',
      incompleteTitle: 'Оддалечената мрежна порта не е целосно поставена',
      incompleteSignIn: 'Внеси оддалечена URL-адреса и најави се пред да префрлиш на оддалечено.',
      incompleteToken: 'Внеси оддалечена URL-адреса и токен за сесијата пред да префрлиш на оддалечено.',
      incompleteSignInTest: 'Внеси оддалечена URL-адреса и најави се пред тестирањето.',
      incompleteTokenTest: 'Внеси оддалечена URL-адреса и токен за сесијата пред тестирањето.',
      enterUrlFirst: 'Прво внеси оддалечена URL-адреса.',
      restartingTitle: 'Поврзувањето со мрежниот премин се рестартира',
      savedTitle: 'Поставките за мрежниот премин се зачувани',
      restartingMessage:
        'OpenAmer за компјутер ќе се поврзе повторно со зачуваните поставки — командната обвивка останува отворена.',
      savedMessage: 'Зачувано за следното рестартирање.',
      connectedTo: (baseUrl, version) => `Поврзано со ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Далечниот мрежен премин е достапен',
      signedOutTitle: 'Одјавено',
      signedOutMessage: 'Сесијата со далечниот мрежен премин е исчистена.',
      failedLoad: 'Поставките за мрежниот премин не се вчитаа',
      signInFailed: 'Најавувањето не успеа',
      signOutFailed: 'Одјавувањето не успеа',
      testFailed: 'Проверката на далечниот мрежен премин не успеа',
      applyFailed: 'Не може да се применат поставките за мрежниот премин',
      saveFailed: 'Не може да се зачуваат поставките за мрежниот премин',
      sshTitle: 'Поврзи се преку SSH',
      sshDesc:
        'OpenAmer се стартува на оддалечениот сервер преку SSH и се поврзува со оваа апликација преку тунел — не треба ништо сами да стартувате или јавно да изложувате. Потребен е исправен SSH пристап до серверот со клуч.',
      sshTrustHint:
        'Првиот добиен клуч на серверот се прифаќа и се зачувува; при подоцнежна промена, поврзувањето се блокира.',
      sshHostTitle: 'Сервер',
      sshReachable: (host, platform) => `Достапен: ${host} (${platform}) — пронајден е OpenAmer`
    },
    about: {
      never: 'никогаш',
      justNow: 'штотуку',
      heading: 'OpenAmer за компјутер',
      version: value => `Верзија ${value}`,
      versionUnavailable: 'Верзијата не е достапна',
      updates: 'Ажурирања',
      checkNow: 'Провери сега',
      checking: 'Проверување…',
      seeWhatsNew: 'Види што е ново',
      updateNow: 'Ажурирај сега',
      releaseNotes: 'Белешки за изданието',
      onLatest: 'Ја користите најновата верзија.',
      installing: 'Моментум се инсталира ажурирање.',
      cantUpdate: 'Оваа верзија не може да се ажурира сама од внатре во апликацијата.',
      cantReach: 'Не можевме да се поврземе со серверот за ажурирање.',
      tapCheck: 'Притисни "Провери сега" за да бараш ажурирања.',
      updateReady: count => `Ново ажурирање е спремно (вклучени се ${count} измен${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Последно проверено ${age}`,
      justNowSuffix: ' · пред мало',
      automaticUpdates: 'Автоматски ажурирања',
      automaticUpdatesDesc:
        'OpenAmer автоматски проверува за ажурирања во позадина и те известува кога едното е подготвено.',
      branchCommit: (branch, commit) => `Гранка ${branch} · Комит ${commit}`,
      minAgo: count => `пред ${count} минути`,
      hoursAgo: count => `пред ${count} часа`,
      daysAgo: count => `пред ${count} дена`
    },
    config: {
      none: 'Нема',
      noneParen: '(нема)',
      builtinOnly: 'Само вградени',
      notSet: 'Не е поставено',
      commaSeparated: 'вредности одвоени со запирка',
      loading: 'Се вчитува конфигурацијата на OpenAmer...',
      emptyTitle: 'Нема што да се конфигурира',
      emptyDesc: 'Овој дел нема прилагодливи поставки.',
      failedLoad: 'Поставките не се вчитаа',
      autosaveFailed: 'Автоматското зачувување не успеа',
      imported: 'Конфигурацијата е увезена',
      invalidJson: 'Невалиден JSON на конфигурацијата',
      keepAwakeTitle: 'Држи го компјутерот буден',
      keepAwakeDesc:
        'Спречи го овој компјутер да заспие за да продолжат долгите или ноќните извршувања. Екранот сепак може да се затемни.'
    },
    keys: {
      loading: 'Се вчитуваат API клучеви и акредитиви...',
      failedLoad: 'API клучевите не успеаја да се вчитаат',
      empty: 'Сè уште ништо не е конфигурирано во оваа категорија.'
    },
    mcp: {
      loading: 'Се вчитуваат MCP сервери...',
      failedLoad: 'MCP конфигурацијата не успеа да се вчита',
      nameRequiredTitle: 'Потребно е име',
      nameRequiredMessage: 'Дај му клуч за конфигурација на овој MCP сервер.',
      objectRequired: 'Конфигурацијата на серверот мора да биде JSON објект',
      invalidJson: 'Невалиден MCP JSON',
      saveFailed: 'Зачувувањето не успеа',
      removeFailed: 'Отстранувањето не успеа',
      gatewayUnavailableTitle: 'Гејтвејот е недостапен',
      gatewayUnavailableMessage: 'Поврзи го гејтвејот повторно пред повторно вчитување на MCP.',
      reloadedTitle: 'Алатките на MCP се превчитани',
      reloadedMessage: 'Новите шеми на алатките важат за новите размени.',
      reloadFailed: 'Превчитувањето на MCP не успеа',
      savedTitle: 'Серверот на MCP е зачуван',
      savedMessage: name => `${name} важи по превчитувањето на MCP.`,
      newServer: 'Нов сервер',
      reload: 'Превчитај MCP',
      reloading: 'Се превчитува...',
      emptyTitle: 'Нема MCP сервери',
      emptyDesc: 'Додај stdio или HTTP сервер за да ги направиш MCP алатките достапни.',
      disabled: 'исклучено',
      editServer: 'Уреди сервер',
      name: 'Име',
      serverJson: 'JSON на серверот',
      remove: 'Отстрани',
      saveServer: 'Зачувај сервер',
      test: 'Провери ја врската',
      testing: 'Се тестира...',
      testOk: count => `Поврзано — ${count} алатка${count === 1 ? '' : 's'} достапна`,
      testFailed: 'Поврзувањето не успеа',
      enableServer: name => `Овозможи ${name}`,
      disableServer: name => `Оневозможи ${name}`,
      serverEnabled: name => `${name} е овозможено — важи за нови сесии.`,
      serverDisabled: name => `${name} е оневозможено — важи за нови сесии.`,
      toggleFailed: name => `Не успеа менувањето на ${name}`,
      tabServers: 'Сервери',
      tabCatalog: 'Каталог',
      catalogLoading: 'Се вчитува каталогот на MCP...',
      catalogLoadFailed: 'Каталогот на MCP не се вчита',
      catalogEmpty: 'Нема достапни записи во каталогот.',
      catalogInstalled: 'Инсталирано',
      catalogEnabled: 'Овозможено',
      catalogNeedsInstall: 'Потребна е изградба',
      catalogInstall: 'Инсталирај',
      catalogInstalling: 'Се инсталира...',
      catalogInstallStarted: name => `Се инсталира ${name}... ќе важи за новите сесии по завршувањето.`,
      catalogInstallFailed: name => `Не успеа инсталирањето на ${name}`,
      catalogEnvPrompt: name => `${name} бара податоци за најава`,
      catalogEnvRequired: 'Пополни ги задолжителните вредности пред инсталирањето.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} е овозможено`,
      statusConnecting: 'Се поврзува…',
      statusNeedsAuth: 'Треба потврда на идентитетот',
      statusError: 'Грешка',
      statusOff: 'Исклучено',
      allServers: 'Сите сервери',
      authenticatedTitle: 'Идентитетот е потврден',
      authenticatedMessage: (server, count) => `${server}: ${count} алатки`,
      waitingForBrowser: 'Се чека прелистувачот…',
      authenticate: 'Потврди идентитет',
      unsavedConnect: 'Незачувано — зачувај ја конфигурацијата на MCP за поврзување.',
      enableTool: tool => `Вклучи ${tool}`,
      disableTool: tool => `Исклучи ${tool}`,
      noOutput: 'Сè уште нема излез.'
    },
    toolsets: {
      selectedTitle: 'Избран провајдер',
      failedLoad: 'Не успеа вчитувањето на конфигурацијата на алатката',
      noProviderOptions:
        'Овој сет алатки нема опции за провајдер — овозможи го и ќе работи со твоето сегашно поставување.',
      noProviders: 'Во моментов нема достапни провајдери за овој сет алатки.',
      ready: 'Спремно',
      needsSignIn: 'Потребна е најава',
      needsSetup: 'Потребно е поставување',
      openamerIncluded: 'Вклучено со OpenAmer претплата — најави се на OpenAmer Portal за да активираш.',
      openamerAuthNeededTitle: 'Најави се на OpenAmer Portal',
      openamerAuthSignIn: 'Најави се',
      openamerAuthDoneTitle: 'OpenAmer Portal е поврзан',
      openamerAuthDoneMessage: 'Твоите бекендови од претплатата сега се активни.',
      openamerAuthFailed: 'Најавата на OpenAmer Portal не заврши',
      noApiKeyRequired: 'Не е потребен API клуч.',
      postSetupInstalledHint: 'Инсталирано. Повтори поставување само ако нешто е расипано.',
      postSetupRun: 'Изврши поставување',
      postSetupRerun: 'Повтори поставување',
      postSetupInstalled: 'Инсталирано',
      postSetupRunning: 'Се инсталира…',
      postSetupStarting: 'Се стартува…',
      postSetupCompleteTitle: 'Наместувањето е готово',
      postSetupErrorTitle: 'Наместувањето заврши со грешки',
      webCapabilityUnset: 'не е наместено',
      webUseForSearch: 'Користи за пребарување',
      webUseForExtract: 'Користи за извлекување',
      webUsedForSearch: 'Бекенд за пребарување',
      webUsedForExtract: 'Бекенд за извлекување',
      loadingModels: 'Се вчитува каталогот на модели...',
      modelSectionTitle: 'Модел',
      modelInUse: 'Во употреба',
      modelDefault: 'стандардно',
      modelInactiveHint: 'Прво изберете го овој бекенд за да му го промените моделот.',
      modelSelectedTitle: 'Моделот е избран',
      terminalBackend: {
        sectionTitle: 'Бекенд за извршување',
        loading: 'Се проверуваат бекендите за извршување…',
        failedLoad: 'Не можеа да се вчитаат терминалните бекенди',
        ready: 'Подготвено',
        needsSetup: 'Потребно е наместување',
        unavailable: 'Недостапно',
        inUse: 'Во употреба',
        selectedTitle: 'Odabran backend',
        needsSetupHint: 'Možeš da izbereš ovaj backend sada — komande će ne raditi dok se podešavanjeto ne završi.',
        selectedMessage: backend => `Командите во терминалот сега се извршуваат преку ${backend}. Важи за нови сесии.`,
        failedSelect: backend => `Не успеа да се избере ${backend}`
      },
      loadingConfig: 'Se včituva konfiguracijata',
      savedTitle: 'Poverenieto e začuvano',
      removedTitle: 'Poverenieto e otstraneto',
      set: 'Postavi',
      notSet: 'Ne e postaveno',
      savedMessage: key => `${key} е ажурирано.`,
      removedMessage: key => `${key} е отстрането.`,
      failedSave: key => `Не успеа да се зачува ${key}`,
      failedRemove: key => `Не успеа да се отстрани ${key}`,
      failedReveal: key => `Не успеа да се открие ${key}`,
      removeConfirm: key => `Да се отстрани ${key} од .env?`,
      selectedMessage: provider => `${provider} сега е активно.`,
      failedSelect: provider => `Не успеа да се избере ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} е зачувано, ама нема да се активира додека не се најавите на порталот на OpenAmer.`,
      postSetupHint: step =>
        `Овој бекенд бара еднократна инсталација (${step}). Се извршува на оваа машина — може да потрае неколку минути.`,
      postSetupCompleteMessage: step => `${step} е инсталирано.`,
      postSetupErrorMessage: step => `Проверете го ${step} дневникот.`,
      postSetupFailed: step => `Не успеа да се изврши поставувањето на ${step}`,
      webSearchActive: backend => `Пребарај: ${backend}`,
      webExtractActive: backend => `Екстракција: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} сега обработува веб ${capability}.`,
      failedSelectCapability: provider => `Не успеа да се постави ${provider}`,
      modelCount: count => `${count} модел${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} важи за нови сесии.`,
      failedSelectModel: model => `Не успеа да се избере ${model}`
    },
    sessions: {
      autoArchiveDesc:
        'Avtomatski arhiviraj razgovori što ne si gi čepnal nekoe vreme. Zakačeni razgovori nikad ne se arhiviraat, i ništo ne se briše — arhivirani razgovori samo se premestuvaat tuka.',
      autoArchiveDaysLabel: 'Arhiviraj posle',
      autoArchiveDaysUnit: 'dena bez aktivnost',
      autoArchiveFailed: 'Ne može da se ažurira auto-arhivata',
      defaultDirTitle: 'Osnovna projektna papka',
      defaultDirDesc:
        'Novite sesii počnuvaat vo ovaa papka osven ako izbereš druga. Ostavi nepostaveno za da se koristi domašnata papka.',
      defaultDirUpdated: 'Osnovnata projektna papka e ažurirana — započni nov razgovor (Ctrl/⌘+N) za da se primeni',
      change: 'Promeni',
      choose: 'Izberi',
      clear: 'Očisti',
      notSet: 'Ne e postaveno',
      failedLoad: 'Ne može da se včitaat arhiviranite sesii',
      unarchiveFailed: 'Ne uspea da se odarhivira',
      deleteFailed: 'Brisenjeto ne uspea',
      updateDirFailed: 'Ne može da se ažurira osnovnata papka',
      clearDirFailed: 'Ne može da se očisti osnovnata papka',
      loading: 'Се вчитуваат архивирани сесии…',
      archivedTitle: 'Архивирани сесии',
      archivedIntro:
        'Архивираните разговори се скриени од страничната лента, но ги задржуваат сите пораки. Кликнете Ctrl/⌘ на разговор во страничната лента за да го архивирате.',
      emptyArchivedTitle: 'Ништо не е архивирано',
      emptyArchivedDesc: 'Архивирајте разговор за да го скриете овде.',
      unarchive: 'Врати од архива',
      deletePermanently: 'Избриши трајно',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Вратено',
      deleteConfirm: title => `Да се избрише трајно "${title}"? Ова не може да се поништи.`,
      autoArchiveTitle: 'Автоматски архивирај застарени разговори',
      defaultsTo: label => `Стандардно е ${label}.`
    },
    sections: {
      model: 'Modeli',
      chat: 'Чет',
      appearance: 'Pamja',
      workspace: 'Punëtorja',
      safety: 'Siguria',
      memory: 'Memoria & Konteksti',
      voice: 'Zëri',
      advanced: 'Të Avancuara'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    model: {
      loading: 'Се вчитуваат поставките за моделот...',
      appliesDesc:
        'Важи за нови сесии. Користи го избирачот на модели во полето за пишување за да го смениш моделот во активниот разговор.',
      provider: 'Давател',
      model: 'Модел',
      applying: 'Се применува...',
      defaultsLabel: 'Основни поставки',
      reasoning: 'Расудување',
      reasoningOff: 'Исклучено',
      defaultsFailed: 'Не успеа зачувувањето на основните поставки за моделот',
      auxiliaryTitle: 'Помошни модели',
      resetAllToMain: 'Врати ги сите на главниот',
      auxiliaryDesc:
        'Помошните задачи по правило се извршуваат со главниот модел. Додели посебен модел на која било задача за да го смениш тоа.',
      setToMain: 'Постави како главен',
      change: 'Промени',
      autoUseMain: 'автоматски · користи го главниот модел',
      providerDefault: '(стандардно од давателот)',
      fallbackAdd: 'Додај резервен модел',
      fallbackEmpty: 'Нема резервни модели — се користи стандардниот модел, освен ако откаже.',
      notInCatalog: 'не е во списокот на модели на овој давател — повиците може да се пренасочат кон резервен модел.',
      tasks: {
        vision: {
          label: 'Вид',
          hint: 'Анализа на слики'
        },
        web_extract: {
          label: 'Извлекување од веб',
          hint: 'Сумирање на страница'
        },
        compression: {
          label: 'Компресија',
          hint: 'Збивање на контекстот'
        },
        skills_hub: {
          label: 'Центар за вештини',
          hint: 'Пребарување вештини'
        },
        approval: {
          label: 'Одобрување',
          hint: 'Паметно автоматско одобрување'
        },
        mcp: {
          label: 'MCP',
          hint: 'Насочување на MCP алатки'
        },
        title_generation: {
          label: 'Создавање наслов',
          hint: 'Наслови на сесиите'
        },
        curator: {
          label: 'Куратор',
          hint: 'Преглед на користењето вештини'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — действующая модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска списывается на его провайдера.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) still run on ${provider}, not your main model.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить эталонную модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Поврзи сметка',
      haveApiKey: 'Имате API клуч наместо тоа?',
      intro:
        'Најавете се со претплата — нема потреба од копирање на API клуч. OpenAmer ќе го изврши најавувањето во прелистувачот за вас, токму овде во апликацијата.',
      connected: 'Поврзано',
      collapse: 'Склопи',
      connectAnother: 'Поврзи друг провајдер',
      otherProviders: 'Други провајдери',
      disconnect: 'Одпој',
      disconnectInTerminal: 'Одпој (ја извршува командата за отстранување во терминалот)',
      removeConfirm: provider => `Да се отстрани ${provider}?`,
      removeExternalGeneric: provider => `${provider} се управува преку свој CLI — отстрани го таму.`,
      removeKeyManaged: provider => `${provider} е поставен преку API клуч. Отстрани го од API клучеви.`,
      removeTerminalConfirm: (provider, command) =>
        `Да се одпој ${provider}? Ова ќе ја изврши командата "${command}" во терминалот за да ги избрише податоците за автентикација.`,
      removeTerminalRunning: provider => `Се извршува ${provider} одпојување во терминалот…`,
      removedTitle: 'Сметката е отстранета',
      removedMessage: provider => `${provider} е отстранет.`,
      failedRemove: provider => `Не можеше да се отстрани ${provider}`,
      noProviderKeys: 'Нема достапни API клучеви од провајдери.',
      searchKeys: 'Пребарај провајдери…',
      noKeysMatch: 'Нема провајдери што одговараат на вашето пребарување.',
      localEndpoint: {
        title: 'Локален / прилагоден ендпоинт',
        description:
          'Поврзете го OpenAmer со било кој OpenAI-компатибилен ендпоинт (Zyphra, vLLM, llama.cpp, Ollama, итн).'
      },
      loading: 'Се вчитуваат провајдерите...'
    },
    customEndpoints: {
      title: 'Прилагодени крајни точки',
      delete: 'Избриши крајна точка',
      emptyTitle: 'Нема прилагодени крајни точки',
      emptyDesc: 'Додај крајна точка компатибилна со OpenAI подолу.',
      providerId: 'ID на провајдер',
      endpointUrl: 'URL на крајна точка',
      defaultModel: 'Стандарден модел',
      apiKey: 'API клуч',
      useForNewChats: 'Користи за нови чатови',
      discover: 'Найти модели',
      newEndpoint: 'Новая конечная точка'
    },
    computerUse: {
      checking: 'Проверка статуса Computer Use…',
      installHint: 'Установите бэкенд cua-driver ниже, чтобы управлять этой машиной.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Состояние драйвера',
      ready: 'Computer Use готов. Попросите агента захватить приложение и пощёлкать по нему.'
    },
    uninstall: {
      dangerZone: 'Опасная зона',
      confirm: 'Подтвердите удаление',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только Chat GUI',
      guiDesc: 'Удалить это настольное приложение. Агент OpenAmer, ваши настройки и чаты останутся.',
      guiConsequence: 'настольный Chat GUI (это приложение и его данные)',
      liteTitle: 'Удалить GUI и агента, сохранить данные',
      liteDesc:
        'Удалить приложение и агента OpenAmer, но сохранить настройки, чаты и секреты для будущей переустановки.',
      liteConsequence: 'Chat GUI и агент OpenAmer (настройки, чаты и секреты сохраняются)',
      fullTitle: 'Удалить всё',
      fullDesc:
        'Удалить приложение, агента и все пользовательские данные — настройки, чаты, запланированные задачи, секреты, логи.',
      fullConsequence: 'ВСЁ — Chat GUI, агент OpenAmer и все ваши настройки, чаты, секреты и логи'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог автопополнения',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма автопополнения «пополнять до»',
      turnOffQuestion: 'Отключить автопополнение?',
      turnOff: 'Отключить',
      disable: 'Оневозможи',
      openVerification: 'Отвори страница за верификација',
      dismiss: 'Отфрли',
      waiting: 'Се чека врска за верификација…',
      verifyToContinue: 'Верификувај за да продолжиш',
      openPortal: 'Отвори портал',
      currentPlan: 'Тековен план',
      scheduled: 'Закажано',
      downgrade: 'Намали план',
      backToBilling: 'Назад на наплата',
      plans: 'Планови',
      noPlans: 'Во моментов нема достапни планови за промена.',
      tryAgain: 'Обиди се повторно'
    },
    memoryProvider: {
      loadFailed: error => `Поставките за давателот на меморија не се вчитаа: ${error}`,
      retry: 'Обиди се повторно',
      loading: 'Се вчитуваат поставките за давателот на меморија...',
      settingsTitle: label => `Поставки за ${label}`,
      pillSet: label => `${label} е поставено`,
      pillUnset: label => `${label} не е поставено`,
      fullConfig: 'Целосна конфигурација…'
    }
  },
  starmap: {
    title: 'Graf memorije',
    close: 'Zatvori graf memorije',
    refresh: 'Osveži',
    memory: 'Memorija',
    filterAll: 'Sve',
    filterUsed: 'Upotrijebljeno',
    filterLearned: 'Naučeno',
    viewGraph: 'Graf',
    loadFailed: 'Nije moguće učitati graf memorije',
    loading: 'Učitavanje…',
    emptyTitle: 'Još ništa naučeno',
    emptyDesc: 'Kako OpenAmer gradi vještine i uspomene za vaš rad, one se pojavljuju ovdje.',
    share: 'Podijeli kartu',
    shareHint:
      'Kopiraj kod da podijeliš ovu kartu, ili zalijepi jedan da učitaš. Sadrži samo raspored, ne memoriju ni tekst vještina.',
    shareTitle: 'Uvezi / izvezi kartu',
    sharePlaceholder: 'Zalijepi kod karte…',
    copy: 'Kopiraj kod karte',
    copied: 'Kopirano!',
    importMap: 'Uvezi kartu',
    importBtn: 'Učitaj',
    importEmpty: 'Zalijepi kod karte da je učitaš.',
    importedBadge: 'Uvezena karta',
    resetToMine: 'Nazad na moju kartu',
    subtitle: (nodes, clusters) => `${nodes} вештини во ${clusters} категории`,
    importSuccess: nodes => `Вчитана е мапа со ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Zatvori agente',
    title: 'Stvori stablo',
    subtitle: 'Aktivnost podagenta u trenutnom potezu.',
    emptyTitle: 'Nema aktivnih podagenta',
    emptyDesc: 'Kada potez delegira rad, podagenti ovdje prikazuju svoj napredak.',
    running: 'Pokrenuto',
    failed: 'Neuspješno',
    done: 'Završeno',
    files: 'Datoteke',
    ageNow: 'sada',
    streaming: 'Стриминг',
    moreFiles: count => `+уште ${count} датотеки`,
    delegation: index => `Делегирање ${index}`,
    workers: count => `${count} работници`,
    workersActive: count => `${count} активни`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} активни`,
    failedCount: count => `${count} неуспешни`,
    toolsCount: count => `${count} алатки`,
    filesCount: count => `${count} датотеки`,
    updatedAgo: age => `ажурирано ${age}`,
    ageSeconds: seconds => `пред ${seconds} с`,
    ageMinutes: minutes => `пред ${minutes} мин`,
    ageHours: hours => `пред ${hours} ч`,
    ageDays: days => `пред ${days} д`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Zatvori komandni centar',
    paletteTitle: 'Paleta komandi',
    back: 'Nazad',
    searchPlaceholder: 'Pretraži sesije, prikaze i akcije',
    goTo: 'Idi na',
    goToSession: 'Idi na sesiju',
    branches: 'Гранки',
    commands: 'Команди',
    commandCenter: 'Команден центар',
    appearance: 'Изглед',
    settings: 'Поставки',
    changeTheme: 'Промени тема',
    changeColorMode: 'Промени режим на боја…',
    pets: {
      title: 'Миленици',
      placeholder: 'Пребарај миленици…',
      loading: 'Се вчитува галеријата petdex…',
      error: 'Не можеше да се пристапи до галеријата petdex.',
      staleBackend: 'Рестартирај OpenAmer за да користиш миленици — бекендот е постар од оваа функција.',
      empty: 'Нема соодветни миленици.',
      turnOff: 'Исклучи',
      turnOn: 'Вклучи',
      installed: 'Инсталирано',
      generatedTag: 'Генерирано',
      adoptFailed: 'Ne može da se posvoi toa milenče.',
      toggleFailed: 'Ne može da se preklopi milenčeto.',
      noneAvailable: 'Nema dostapni milenčinja — izberi edno podolu za instalacija.'
    },
    sectionEntries: {
      sessions: {
        detail: 'Пребарај, закачи и управувај со сесии',
        title: 'Панел за сесии'
      },
      system: {
        title: 'Системски панел',
        detail: 'Статус, логови, рестарт/ажурирање на гејтвеј'
      },
      usage: {
        title: 'Панел за користење',
        detail: 'Активност на токени, трошоци и вештини'
      }
    },
    providerNavigate: 'Навигирај',
    providerSessions: 'Сесии',
    refresh: 'Освежи',
    refreshing: 'Освежување...',
    noResults: 'Нема совпаѓачки резултати.',
    pinSession: 'Закачи сесија',
    unpinSession: 'Откачи сесија',
    exportSession: 'Извези сесија',
    deleteSession: 'Избриши сесија',
    noSessions: 'Сè уште нема сесии.',
    gatewayRunning: 'Гејтвејот за пораки работи',
    gatewayStopped: 'Гејтвејот за пораки е запрен',
    restartGateway: 'Рестартирај гејтвеј',
    gatewayRestartFailed: 'Рестартирањето на гејтвејот не успеа.',
    updateOpenAmer: 'Ажурирај OpenAmer',
    generatePet: {
      slowProviderHint: 'Ова може да трае неколку минути',
      remix: 'Ремикс',
      remixConfirmTitle: 'Ремикс на овој изглед?',
      remixConfirmBody:
        'Ова прави нов сет на нацрти користејќи го ова како почетна точка. Може да трае неколку минути.',
      genericError: 'Генерирањето не успеа — обиди се пак или избери предлог.',
      referenceImageTooLarge: 'Референтната слика е преголема. Користи една помала од 16 MB.',
      referenceImageInvalid: 'Не можеше да се прочита таа референтна слика. Пробај PNG, JPG, WebP или GIF.',
      adopt: 'Прифати',
      startOver: 'Почни од почеток',
      title: 'Generiraj milenče',
      placeholder: 'Opiši milenče za generiranje…',
      promptHint: 'Napiši opis, pa pritisni Enter za da se napravat četiri izgleda.',
      readyHint: 'Pritisni Enter za da se napravat četiri izgleda od opisот.',
      generate: 'Generiraj',
      generating: 'Se generira…',
      retry: 'Povtori',
      hatch: 'Iskoli',
      spawning: 'Se pojavuva…',
      hatching: 'Se iskoli tvoeto milenče…',
      hatchingSub: 'Se oživuva…',
      hatched: 'Se iskoli!',
      hatchComposing: 'Se sklopuva…',
      hatchSaving: 'Ušte malku…',
      hatchRow: (_state, done, total) => `Се црта рамка ${done} од ${total}…`,
      namePlaceholder: 'Дај му име на миленичето',
      staleBackend: 'Ажурирај го OpenAmer за да создаваш миленичиња.',
      backgroundHint: 'Можеш да го затвориш ова — OpenAmer ќе те извести кога ќе заврши.'
    },
    installTheme: {
      title: 'Инсталирај тема…',
      pageTitle: 'Инсталирај тема',
      placeholder: 'Пребарај го VS Code Marketplace...',
      loading: 'Се пребарува Marketplace...',
      error: 'Не можеше да се стигне до Marketplace.',
      empty: 'Нема соодветни теми.',
      install: 'Инсталирај',
      installing: 'Се инсталира...',
      installed: 'Инсталирано',
      installs: count => `${count} инсталации`
    },
    settingsFields: 'Полиња за поставки',
    mcpServers: 'MCP сервери',
    maintenance: {
      curatorPaused: 'Паузирано',
      curatorActive: 'Активно',
      curatorDisabled: 'Оневозможено',
      curatorNeverRan: 'Никогаш не е извршено',
      pause: 'Пауза',
      resume: 'Продолжи',
      runNow: 'Изврши сега',
      memoryData: 'Податоци за меморија',
      memoryDataDesc: 'Вградени мемориски датотеки вметнати во секоја сесија',
      builtinMemory: 'вградено',
      memoryFile: 'Меморија на агент (MEMORY.md)',
      userFile: 'Кориснички профил (USER.md)',
      empty: 'празно',
      resetMemory: 'Ресетирај меморија',
      resetUser: 'Ресетирај профил',
      resetAll: 'Ресетирај и двете',
      resetFailed: 'Ресетирањето на меморијата не успеа',
      running: 'Се извршува...',
      viewLog: 'Дневник на акции',
      runOps: 'Дијагностика',
      doctor: 'Пушти проверка',
      doctorDesc: 'Провери ги инсталацијата, поставките и давателите',
      securityAudit: 'Безбедносна проверка',
      securityAuditDesc: 'Провери ги поставките и вештините за ризични подесувања',
      backup: 'Направи резервна копија',
      backupDesc: 'Компресирај ги поставките, мемориите, вештините и сесиите',
      debugShare: 'Сподели податоци за грешки',
      debugShareDesc:
        'Прикачи извештај со скриени лични податоци и дневници, добиј врски за споделување (се бришат по 6 часа)',
      debugShareRunning: 'Се прикачува извештајот за грешки...',
      debugShareLinks: 'Врски за споделување',
      debugShareFailed: 'Споделувањето податоци за грешки не успеа',
      copyLink: 'Копирај врска',
      linkCopied: 'Врската е копирана',
      curator: 'Уредувач на вештини',
      curatorDesc: 'Преглед во заднина што ги архивира застарените вештини создадени од агентот',
      curatorLastRun: when => `Последно извршување ${when}`,
      memoryProvider: name => `Активен давател: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Да се избрише ${target}? Ова не може да се врати.`,
      resetDone: files => `Избришано е ${files}.`,
      actionStarted: name => `${name} е стартувано — се следи дневникот...`,
      actionFailed: name => `${name} не успеа да се стартува`
    },
    startInBranch: branch => `Нов разговор во ${branch}`,
    archivedChats: 'Архивирани разговори',
    sections: {
      maintenance: 'Одржување',
      sessions: 'Сесии',
      system: 'Систем',
      usage: 'Користење'
    },
    sectionDescriptions: {
      maintenance: 'Дијагностика, резервни копии, куратор и мемориски податоци',
      sessions: 'Пребарувај и управувај со сесии',
      system: 'Состојба, дневници и системски дејства',
      usage: 'Токени, трошоци и активност на вештините низ времето'
    },
    nav: {
      newChat: {
        title: 'Нова сесија',
        detail: 'Почни нова сесија'
      },
      settings: {
        title: 'Поставки',
        detail: 'Подеси ја десктоп-апликацијата OpenAmer'
      },
      skills: {
        title: 'Можности',
        detail: 'Вештини, алатки и MCP сервери'
      },
      messaging: {
        title: 'Пораки',
        detail: 'Подеси Телеграм, Слек, Дискорд и други'
      },
      artifacts: {
        title: 'Артефакти',
        detail: 'Прегледај ги создадените резултати'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активни сесии ${count}`,
    actionRunning: 'во тек',
    actionDone: 'завршено',
    actionFailed: 'неуспешно',
    actionStartedWaiting: 'Дејството е почнато, се чека состојба...',
    loadingStatus: 'Се вчитува состојбата...',
    recentLogs: 'Последни записи',
    noLogs: 'Уште нема вчитани записи.',
    days: count => `${count}д`,
    statSessions: 'Сесии',
    statApiCalls: 'API повици',
    statTokens: 'Влезни/излезни токени',
    statCost: 'Проценет трошок',
    actualCost: cost => `Реално ${cost}`,
    loadingUsage: 'Се вчитува користењето...',
    noUsage: period => `Нема користење во последните ${period} дена.`,
    retry: 'Пробај пак',
    dailyTokens: 'Дневни токени',
    input: 'влез',
    output: 'излез',
    noDailyActivity: 'Нема дневна активност.',
    topModels: 'Најкористени модели',
    noModelUsage: 'Сè уште нема користење на модели.',
    topSkills: 'Најкористени вештини',
    noSkillActivity: 'Сѐ уште нема активност на вештините.',
    actions: count => `${count} дејства`,
    logFile: 'Датотека со записи',
    logLevel: 'Ниво',
    logSearchPlaceholder: 'Филтрирај записи...'
  },
  skills: {
    skillArchivedTitle: 'Skill arhiviran',
    skillArchivedMessage: 'Može se vratiti putem openamer curator restore.',
    hub: {
      searchPlaceholder: 'Pretraži skill hub',
      search: 'Pretraži',
      searching: 'Pretražujem...',
      connectingHubs: 'Povezujem se na skill hubove...',
      connectedHubs: 'Povezani hubovi:',
      featured: 'Istaknuti skillovi',
      landingHint:
        'Pretraži hub da pregledaš instalabilne skillove iz službenog indeksa, GitHub-a i zajedničkih izvora.',
      noResults: 'Nema podudaranja skillova u hubu.',
      installed: 'Instalirano',
      install: 'Instaliraj',
      installing: 'Instaliram...',
      uninstall: 'Deinstaliraj',
      uninstalling: 'Deinstaliram...',
      updateAll: 'Ažuriraj instalirano',
      updating: 'Ažuriram...',
      preview: 'Pregled',
      scan: 'Skeniraj',
      scanning: 'Skeniram...',
      close: 'Zatvori',
      files: 'Datoteke',
      noReadme: 'Ovaj skill nema SKILL.md pregled.',
      trust: {
        builtin: 'ugrađen',
        trusted: 'pouzdan',
        community: 'zajednica'
      },
      verdictSafe: 'Siguran',
      verdictCaution: 'Pažnja',
      verdictDangerous: 'Opasan',
      policyAllow: 'Instalacija dozvoljena',
      policyAsk: 'Pregledaj prije instalacije',
      policyBlock: 'Instalacija blokirana politikom',
      noFindings: 'Nema sigurnosnih nalaza.',
      updateStarted: 'Ažuriram instalirane skillove...',
      actionFailed: 'Skill akcija nije uspjela',
      actionLog: 'Dnevnik akcija',
      loadFailed: 'Skill hub nije uspio učitati',
      previewFailed: 'Skill pregled nije uspio',
      scanFailed: 'Sigurnosni skeniranje nije uspjelo',
      searchFailed: 'Pretraga huba nije uspjela',
      resultCount: (count, ms) => `${count} резултат${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Времето истече: ${sources}`,
      findings: count => `${count} наод${count === 1 ? '' : 's'}`,
      installStarted: name => `Се инсталира ${name}...`,
      uninstallStarted: name => `Се деинсталира ${name}...`
    },
    tabSkills: 'Veštini',
    tabToolsets: 'Alati',
    tabHub: 'Pregledaj Hub',
    all: 'Sve',
    searchSkills: 'Traži veštini...',
    searchToolsets: 'Traži alati...',
    refresh: 'Osveži veštini',
    refreshing: 'Osvežavanje veštini',
    loading: 'Učitavanje mogućnosti...',
    noSkillsTitle: 'Nema nađene veštini',
    noSkillsDesc: 'Probaj šire pretraživanje ili druga kategorija.',
    noToolsetsTitle: 'Nema nađene setove alata',
    noToolsetsDesc: 'Probaj širi upit za pretraživanje.',
    noDescription: 'Nema opis.',
    configured: 'Konfigurisano',
    needsKeys: 'Potrebni ključevi',
    visionModelHint:
      'Vizija koristi tvoju pomoćnu konfiguraciju modela — modelot što može sliki se bira tamo, ne po provajder ovde.',
    visionModelLink: 'Изабери визион модел во Подесувања → Модели',
    skillsLoadFailed: 'Вештините не се вчитаа',
    toolsetsRefreshFailed: 'Сетовите алати не се освежија',
    skillEnabled: 'Вештината е вклучена',
    skillDisabled: 'Вештината е исклучена',
    toolsetEnabled: 'Сетот алатки е вклучен',
    toolsetDisabled: 'Сетот алатки е исклучен',
    sortMostUsed: 'Најкористени',
    sortMostUsedDesc: '↓ Најкористени',
    sortLeastUsedAsc: '↑ Најмалку користени',
    enableAll: 'Вклучи сите',
    disableAll: 'Исклучи сите',
    disableUnused: 'Исклучи неискористени',
    bulkNoChange: 'Нема што да се менува.',
    provenance: {
      agent: 'Научено',
      bundled: 'Вградено',
      hub: 'Хаб'
    },
    changesApplyNewSessions: 'Промените важат за нови сесии.',
    skillUpdated: 'Вештината е ажурирана',
    edit: 'Уреди',
    archive: 'Архивирај',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} комплети алатки вклучени`,
    configureToolset: label => `Конфигурирај ${label}`,
    toggleToolset: label => `Префрли го сетот алатки ${label}`,
    appliesToNewSessions: name => `${name} важи за нови сесии.`,
    failedToUpdate: name => `Не успеа да се ажурира ${name}`,
    sortAlpha: 'А–Ш',
    bulkUpdated: count => `Ажурирано ${count} ${count === 1 ? 'item' : 'items'} за нови сесии.`,
    usageCount: count => `искористено ${count}×`,
    emptyNoneFound: noun => `Не е пронајден ${noun}`,
    emptyNothingMatches: query => `Ништо не одговара на „${query}“.`,
    emptyNoneAvailable: noun => `Сè уште нема достапно ${noun}.`,
    tabPlugins: 'Додатоци',
    searchPlugins: 'Пребарај додатоци...',
    pluginsCount: n => `${n} приклучоци`,
    pluginsEmptyTitle: 'Не се најдоа додатоци',
    pluginsEmptyDesc:
      'Инсталирај еден од Git репозиториумот погоре — додатоците за агент остануваат неактивни додека не се овозможат.',
    pluginsNoMatch: 'Ниту еден додаток не одговара на ова пребарување',
    pluginsLoadFailed: 'Не можеа да се вчитаат додатоците',
    pluginsInstall: 'Инсталирај',
    pluginsInstallOk: name => `Додатокот "${name}" е инсталиран`,
    pluginsInstallFailed: 'Инсталацијата не успеа',
    pluginsInstallPlaceholder: 'сопственик/репо или https://github.com/сопственик/репо',
    pluginsRescan: 'Повторно скенирај',
    pluginsRescanFailed: 'Повторното скенирање не успеа',
    pluginsStatusDisabled: 'оневозможено',
    pluginsStatusEnabled: 'овозможено',
    pluginsSearchFailed: 'Пребарувањето на GitHub не успеа',
    pluginsDiscoverAction: query => `Пребарај на GitHub за "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозитории означени со openamer-plugin за "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ништо на GitHub за "${query}" — пребарувањето наоѓа само репозиториуми со темата openamer-plugin, а неавторизираното пребарување на GitHub е ограничено. Наместо тоа, инсталирај точен сопственик/репо погоре.`,
    pluginsStatusInactive: 'неактивно',
    pluginsToggleFailed: 'Не може да се промени состојбата на додатокот'
  },
  sidebar: {
    sessions: 'Сесии',
    cronJobs: 'Крон задачи',
    groupAriaGrouped: 'Прикажи сесии како еден список',
    groupAriaUngrouped: 'Групирај сесии по работен простор',
    showProjects: 'Прикажи проекти',
    showSessions: 'Прикажи сесии',
    groupTitleGrouped: 'Разгрупирај сесии',
    groupTitleUngrouped: 'Групирај по работен простор',
    allPinned: 'Сè овде е закачено. Откачи чат за да се покаже во скорешните.',
    shiftClickHint: 'Shift-клик на чат за закачување',
    noWorkspace: 'Нема работен простор',
    noProject: 'Нема проект',
    projectEmpty: 'Сè уште нема сесии',
    noSessions: 'Сè уште нема сесии',
    projects: {
      sectionLabel: 'Проекти',
      newButton: 'Нов проект',
      createTitle: 'Нов проект',
      createDesc: 'Именувај работен простор и додај една или повеќе папки.',
      renameTitle: 'Преименувај проект',
      addFolderTitle: 'Додај папка',
      namePlaceholder: 'на пр. Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идеја',
      ideaPlaceholder: 'За што е овој проект? (се зачувува во IDEA.md)',
      ideaGenerate: 'Генерирај идеја',
      ideaGenerating: 'Се генерира…',
      ideaShuffle: 'Измешај шаблони',
      noFolders: 'Сè уште нема додадени папки.',
      addFolder: 'Додај папка',
      primaryBadge: 'примарна',
      removeFolder: 'Отстрани',
      create: 'Создај',
      menu: 'Акции за проект',
      menuRename: 'Преименувај',
      menuAppearance: 'Изглед',
      noColor: 'Без боја',
      menuAddFolder: 'Додај папка',
      menuSetActive: 'Постави активно',
      menuDelete: 'Избриши',
      reveal: 'Прикажи во папка',
      copyPath: 'Копирај патека',
      removeFromSidebar: 'Скриј од страничната лента',
      createFailed: 'Не може да се создаде проектот',
      staleBackend:
        'Ажурирајте го OpenAmer бекендот за да создавате проекти — вашиот бекенд е постар од оваа десктоп апликација (Поставки → Ажурирања → Бекенд).',
      deleteConfirm:
        'Ова го отстранува зачуваниот проект од OpenAmer. Фајловите, git репозиториумите и работните дрва остануваат недопрени.',
      startWork: 'Ново работно дрво',
      newWorktreeTitle: 'Ново работно дрво',
      newWorktreeDesc: 'Именувајте ја гранката за ова работно дрво.',
      branchPlaceholder: 'пр. моја-функција',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Пребарај гранки…',
      baseBranchNone: 'Не се најдени гранки',
      startWorkFailed: 'Не може да се создаде работно дрво',
      convertBranch: 'Конвертирај гранка…',
      convertBranchTitle: 'Конвертирај гранка',
      convertBranchDesc: 'Отворете ги извлечените гранки или создајте работно дрво за слободна гранка.',
      convertBranchPlaceholder: 'Пребарај гранки…',
      convertBranchInstead: 'Конвертирај постоечка гранка',
      branchOpenExisting: 'отвори',
      branchSwitchHome: 'промени почетна',
      branchCreateWorktree: 'ново работно дрво',
      branchesLoading: 'Вчитање гранки…',
      noBranches: 'Не се најдени гранки',
      removeWorktree: 'Отстрани работно дрво',
      removeWorktreeFailed: 'Не може да се отстрани работното дрво (непотврдени промени?)',
      removeWorktreeConfirm:
        'Отстрани го од git (го брише директориумот на работното дрво; гранката останува), или едноставно скриј ја лентата од страничната лента и остави го работното дрво на дискот.',
      removeWorktreeDirty:
        'Ова работно дрво има непотврдени промени. Присилно отстрани го (ги брише тие промени), или едноставно скриј ја лентата и чувај го на дискот.',
      forceRemove: 'Присилно отстрани',
      enter: label => `Отвори ${label}`,
      reorder: label => `Пререди ${label}`,
      toggle: label => `Префрли ${label} сесии`,
      back: 'Сите проекти'
    },
    nav: {
      'new-session': 'Нова сесија',
      skills: 'Капацитети',
      messaging: 'Пораки',
      artifacts: 'Артефакти'
    },
    searchAria: 'Пребарај сесии',
    searchPlaceholder: 'Пребарај сесии…',
    clearSearch: 'Исчисти пребарување',
    noMatch: query => `Нема сесии што одговараат на „${query}“.`,
    results: 'Резултати',
    pinned: 'Зацврстено',
    newSessionIn: label => `Нова сесија во ${label}`,
    showMoreIn: (count, label) => `Прикажи уште ${count} во ${label}`,
    loading: 'Вчитање…',
    loadMore: 'Вчитај повеќе',
    loadCount: step => `Вчитај уште ${step}`,
    row: {
      pin: 'Закачи',
      unpin: 'Откачи',
      copyId: 'Копирај ID',
      export: 'Извези',
      branchFrom: 'Разграни',
      rename: 'Преименувај',
      archive: 'Архивирај',
      newWindow: 'Нов прозорец',
      hideTabBar: 'Скриј лентата со табови',
      openInNewTab: 'Отвори во нов таб',
      openInSplit: 'Отвори во разделен приказ',
      copyIdFailed: 'Не може да се копира ИД на сесијата',
      actionsFor: title => `Дејства за ${title}`,
      sessionActions: 'Дејства на сесијата',
      sessionRunning: 'Сесијата работи',
      needsInput: 'Потребен е твојот внес',
      waitingForAnswer: 'Се чека твојот одговор',
      finishedUnread: 'Завршено — непрочитано',
      backgroundRunning: 'Позадинска задача работи',
      handoffOrigin: platform => `Предадено од ${platform}`,
      ownedByProfile: profile => `Профил: ${profile}`,
      renamed: 'Преименувано',
      renameFailed: 'Преименувањето не успеа',
      renameTitle: 'Преименувај сесија',
      renameDesc: 'Дај на овој чат запомнлив наслов. Остави празно за чистење.',
      untitledPlaceholder: 'Сесија без наслов',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'сега',
      ageDay: 'д',
      ageHour: 'ч',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Порано денес',
      yesterday: 'Вчера',
      thisWeek: 'Порано оваа недела',
      lastWeek: 'Минатата недела',
      thisMonth: 'Порано овој месец'
    }
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs go odbi API klučot (401).',
      gatewayAuthFailed: 'Avtentikacijata na gejtvejot ne uspea — proveri go API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backendot go odbi toa baranje (405 Method Not Allowed). Probaj da go restartiraš OpenAmer Desktop.',
      microphonePermission: 'Dozvolata za mikrofon e odbiena.',
      openaiRejectedApiKey: 'OpenAI go odbi API klučot.',
      openaiTtsNeedsKey: 'OpenAI TTS potrebuva VOICE_TOOLS_OPENAI_KEY ili OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT zahteva ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je zavrnil API ključ (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Konfiguriraj go prepoznavanjeto govor vo tekst da koristi glasoven režim.',
      couldNotStartSession: 'Ne možeše da se započne glasovna sesija',
      microphoneAccessDenied: 'Pristapot do mikrofonot e odbien.',
      microphoneConstraintsUnsupported: 'Ovoj ured ne gi poddržuva ograničuvanjata za mikrofon.',
      microphoneFailed: 'Mikrofonot ne uspea',
      microphoneInUse: 'Mikrofonot veḱe go koristi druga aplikacija.',
      microphonePermissionDenied: 'Dozvolata za mikrofon e odbiena.',
      microphoneStartFailed: 'Ne možeše da se započne snimanje so mikrofon.',
      microphoneUnsupported: 'Ova izvršno okruženje ne poddržuva snimanje so mikrofon.',
      noMicrophone: 'Ne e pronajden mikrofon.',
      noSpeechDetected: 'Ne e otkrien govor',
      playbackFailed: 'Ne uspea reprodukcijata na glas',
      recordingFailed: 'Ne uspea snimanjeto na glas',
      transcriptionFailed: 'Ne uspea transkripcijata na glas',
      transcriptionUnavailable: 'Гласовното препишување уште не е достапно.',
      tryRecordingAgain: 'Пробај пак да снимаш.',
      unavailable: 'Гласот не е достапен.'
    },
    native: {
      approvalTitle: 'Потребно е одобрување.',
      approveAction: 'Одобри',
      rejectAction: 'Одбиј',
      inputTitle: 'Потребен е внес.',
      inputBody: 'OpenAmer го чека твојот одговор.',
      turnDoneTitle: 'OpenAmer заврши.',
      turnDoneBody: 'Одговорот е готов.',
      turnErrorTitle: 'Редот не успеа.',
      backgroundDoneTitle: 'Позадинската задача заврши.',
      backgroundFailedTitle: 'Позадинската задача не успеа.',
      creditsTitle: 'Кредити'
    },
    region: 'Obvestila',
    hide: 'Skrij',
    show: 'Pokaži',
    more: count => `${count} več ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Počisti vse',
    dismiss: 'Zavrzi obvestilo',
    details: 'Podrobnosti',
    copyDetail: 'Kopiraj podrobnost',
    copyDetailFailed: 'Ne morem kopirati podrobnosti obvestila',
    backendOutOfDateTitle: 'Zaledje zastarelo',
    backendOutOfDateMessage:
      'Vaše OpenAmer zaledje je starejše od te namizne gradnje in morda ne bo delovalo pravilno. Posodobite, da jih uskladite.',
    installMethodUnsupportedTitle: 'Nepodprta namestitvena metoda',
    updateOpenAmer: 'Posodobi OpenAmer',
    updateReadyTitle: 'Posodobitev pripravljena',
    updateReadyMessage: count => `${count} nova sprememba${count === 1 ? '' : 's'} na voljo.`,
    seeWhatsNew: 'Glej kaj je novega'
  },
  titlebar: {
    showSidebar: 'Прикажи странична лента',
    search: 'Пребарај',
    searchTitle: 'Пребарај сесии, прикази и дејства',
    swapSidebarSides: 'Замени страни на страничната лента',
    swapSidebarSidesTitle: 'Замени ги страните на сесиите и прелистувачот на датотеки',
    hideRightSidebar: 'Скриј десната странична лента',
    showRightSidebar: 'Прикажи десната странична лента',
    muteHaptics: 'Исклучи хаптика',
    unmuteHaptics: 'Вклучи хаптика',
    openSettings: 'Отвори поставки',
    openStarmap: 'Отвори граф на меморија',
    openKeybinds: 'Кратенки на тастатура',
    layoutEditor: 'Уредувач на распоред',
    layoutEditorTitle: 'Уредувач на распоред — ⌘-click го ресетира распоредот',
    hideSidebar: 'Скриј страничната лента.',
    minimize: 'Смали',
    maximize: 'Зголеми',
    closeWindow: 'Затвори'
  },
  billingBlock: {
    titleOpenamer: 'Нема OpenAmer кредити.',
    fallbackMessage: 'Твојот акаунт нема кредити. Додај кредити за да продолжиш.',
    openBilling: 'Отвори наплата.',
    addCredits: 'Додај кредити',
    dismiss: 'Отфрли',
    titleProvider: provider => `Zmanjkalo kreditov — ${provider}`
  },
  messaging: {
    search: 'Пребарај пораки...',
    fieldCopy: {
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL na aktivna signal-cli REST bridge.',
        label: 'Signal мост URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefonski broj',
        help: 'Brojot registriran so tvojot signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Dozvoleni Signal korisnici',
        help: 'Preporučeno. Signal identifikatori odvojeni so zapirka.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vključi WhatsApp bridge',
        help: 'Postaveno avtomatski od prekidačot dolu. Ne menuvaj go osven ako znaeš deka ti treba.'
      },
      WHATSAPP_MODE: {
        label: 'Režim na bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Dozvoleni WhatsApp korisnici',
        help: 'Preporučeno. Telefonski broevi ili WhatsApp ID-ovi odvojeni so zapirka.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен за бот',
        help: 'Направи бот со @BotFather, потоа стави го токенот што ќе ти го даде.',
        placeholder: 'Вметни токен за Telegram бот'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Дозволени Telegram кориснички ID-а',
        help: 'Препорачано. Нумерички ID-а одделени со запирка од @userinfobot. Без ова, секој може да пише на ботот.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Потребно само на мрежи каде Telegram е блокиран.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен за бот',
        help: 'Направи апликација во порталот за развивачи на Дискорд, додај бот, па залепи го неговиот токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Дозволени ИД на корисници на Дискорд',
        help: 'Препорачано. ИД на корисници на Дискорд, одделени со запирки.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Начин на одговарање',
        help: 'прво, сите или исклучено.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на Дискорд',
        help: 'Само за развој. Кога е вклучено, секој може да му праќа лични пораки на ботот без список на дозволени корисници.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ИД на главниот канал',
        help: 'Канал кај што ботот сам праќа пораки (излез од крон, потсетници).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Име на главниот канал',
        help: 'Име на главниот канал што се прикажува во дневниците и во приказот на состојбата.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на ајМесиџ',
        help: 'Кога е вклучено, прескокни ја листата на дозволени во БлуБаблс.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на Матермост'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Главен канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Главен канал на QQ',
        help: 'Стандарден канал или група за испраќање преку крон.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Име на главниот канал на QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен за ботот на Слак',
        help: 'Користи го токенот за ботот од OAuth и дозволи откако ќе ја инсталираш апликацијата за Слак.',
        placeholder: 'Залепи токен за ботот на Слак'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен за апликацијата на Слак',
        help: 'Користи го токенот на ниво на апликација што е потребен за сокет-режим.',
        placeholder: 'Вметни токен за апликацијата Слек'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Дозволени кориснички идентификатори на Слек',
        help: 'Препорачано. Кориснички идентификатори на Слек, одделени со запирки.'
      },
      MATTERMOST_URL: {
        label: 'Адреса на серверот',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен за ботот'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Дозволени кориснички идентификатори',
        help: 'Препорачано. Кориснички идентификатори на Матермост, одделени со запирки.'
      },
      MATRIX_HOMESERVER: {
        label: 'Адреса на домашниот сервер',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен за пристап'
      },
      MATRIX_USER_ID: {
        label: 'Кориснички идентификатор на ботот',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дозволени Matrix кориснички ИД-а',
        help: 'Препорачано. Кориснички ИД-а одделени со запирка во формат @корисник:сервер.'
      }
    },
    recommended: 'Препорачано',
    noTokenNeeded: 'Оваа платформа не бара токен тука. Користи го водичот за поставување горе, потоа овозможи го долу.',
    enabled: 'Овозможено',
    disabled: 'Оневозможено',
    unsavedChanges: 'Незачувани промени',
    saving: 'Зачувување...',
    saveChanges: 'Зачувај промени',
    saved: 'Зачувано',
    replaceValue: 'Замени ја сегашната вредност',
    openDocs: 'Отвори документација',
    restartToApply: 'Оваа промена стапува на сила по рестартирање на гејтвејот.',
    restartToReconnect: 'Новите акредитиви стапуваат на сила по рестартирање на гејтвејот.',
    loading: 'Се вчитуваат платформите за пораки...',
    loadFailed: 'Платформите за пораки не се вчитаа',
    states: {
      connected: 'Поврзано',
      connecting: 'Се поврзува',
      disabled: 'Исклучено',
      fatal: 'Грешка',
      gateway_stopped: 'Преминот за пораки е запрен',
      not_configured: 'Потребно е подесување',
      pending_restart: 'Потребно е рестартирање',
      retrying: 'Се обидува повторно',
      startup_failed: 'Стартувањето не успеа'
    },
    unknown: 'Непознато',
    hintPendingRestart: 'Рестартирај го мрежниот премин од статусната лента за да се примени измената.',
    hintGatewayStopped: 'Стартувај го мрежниот премин од статусната лента за да се поврзеш.',
    credentialsSet: 'Податоците за најава се поставени',
    needsSetup: 'Потребно е подесување',
    gatewayStopped: 'Мрежниот премин за пораки е запрен',
    getCredentials: 'Земи ги податоците за најава',
    openSetupGuide: 'Отвори упатство за подесување',
    required: 'Задолжително',
    advanced: count => `Напредно (${count})`,
    clearField: key => `Исчисти ${key}`,
    enableAria: name => `Овозможи ${name}`,
    disableAria: name => `Оневозможи ${name}`,
    platformEnabled: name => `${name} е овозможено`,
    platformDisabled: name => `${name} е оневозможено`,
    setupSaved: name => `Поставките за ${name} се зачувани`,
    keyCleared: key => `${key} е исчистено`,
    setupUpdated: name => `Поставките за ${name} се ажурирани.`,
    failedUpdate: name => `Не успеа ажурирањето на ${name}`,
    failedSave: name => `Не успеа зачувувањето на ${name}`,
    failedClear: key => `Не успеа чистењето на ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Pretraži webhooks...',
    loading: 'Se včituvaat webhooks...',
    loadFailed: 'Webhooks ne se včitaa',
    hint: 'Promenite na pretplati se včituvaat vednaš otkako priemnikot e aktiven. Isključenite pretplati gi odbivaat nastanite što pristignuvaat.',
    empty: 'Še nema webhook pretplati.',
    disabledTitle: 'Webhook priemnikot e isključen',
    disabledBody:
      'Webhooks se svoja gateway platforma. Vključi gi ovde da priimaš HTTP nastani što pristignuvaat; chat kanalite trebaat samo koga pretplata isporučuje do Telegram, Discord, Slack ili drug kanal.',
    enable: 'Vključi webhooks',
    enabling: 'Se vključuva...',
    subscriptions: (count: number) => `Претплати (${count})`,
    enabled: (name: string) => `Овозможено: "${name}"`,
    disabled: (name: string) => `Оневозможено: "${name}"`,
    enableRow: 'Овозможи',
    disableRow: 'Онеможи',
    delete: 'Избриши',
    deleting: 'Бришење...',
    deleted: 'Вебхукот е избришан',
    deleteTitle: 'Избриши вебхук',
    deleteDescPrefix: 'Ова трајно ќе го отстрани ',
    deleteDescSuffix: '. Ова не може да се врати назад.',
    deleteFailed: (name: string) => `Не успеа бришењето на "${name}"`,
    toggleFailed: (name: string) => `Не успеа ажурирањето на "${name}"`,
    newSubscription: 'Нова претплата',
    restarting: 'Примокот се рестартира...',
    restartNeeded:
      'Вебхуковите се овозможени, но примокот сè уште треба да се рестартира пред приемникот да стане достапен.',
    restartGateway: 'Рестартирај примор',
    restartingGateway: 'Рестартирање...',
    restartFailed: (detail: string) => `Рестартирањето на примокот не успеа${detail}`,
    enabledRestarting: 'Вебхукови овозможени; приморот се рестартира...',
    all: '(сите)',
    deliverOnly: 'достави само',
    createdTitle: 'Претплата е создадена',
    createdSecretHint: 'Копирај го тајниот клуч сега — се прикажува само еднаш.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Тајен клуч (се прикажува еднаш)',
    done: 'Готово',
    fieldName: 'Име',
    fieldNamePlaceholder: 'пр. github-push',
    fieldDescription: 'Опис',
    fieldDescriptionPlaceholder: 'Што прави овој webhook (опционално)',
    fieldEvents: 'Настани',
    fieldEventsPlaceholder: 'одделени со запирка, оставете празно за сите',
    fieldSkills: 'Вештини',
    fieldSkillsPlaceholder: 'имиња на вештини одделени со запирка (опционално)',
    fieldDeliver: 'Испрати до',
    fieldDeliverOnly: 'Испрати само payload',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Инструкции за агентот кога овој webhook ќе се активира (опционално)',
    nameRequired: 'Името е задолжително',
    create: 'Креирај',
    creating: 'Креирање...',
    created: 'Креирано',
    createFailed: (detail: string) => `Неуспешно креирање: ${detail}`,
    copy: 'Копирај',
    deliverOptions: {
      log: 'Дневник',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Е-пошта',
      github_comment: 'GitHub коментар'
    }
  },
  profiles: {
    env: 'окружење',
    defaultBadge: 'Стандардно',
    rename: 'Преименувај',
    renameMenu: 'Преименувај…',
    editSoul: 'Измени SOUL.md…',
    copySetup: 'Копирај поставување',
    copying: 'Копирање...',
    modelLabel: 'Модел',
    skillsLabel: 'Вештини',
    notSet: 'Не е поставено',
    soulDesc: 'Системскиот промпт и инструкциите за персоната вградени во овој профил.',
    soulOptional: 'опционално',
    soulPlaceholderCloned: 'клонирано',
    soulPlaceholderEmpty: 'празно',
    unsavedChanges: 'Незачувани промени',
    loadingSoul: 'Се вчитува SOUL.md...',
    emptySoul: 'Празно SOUL.md — почни да ја пишуваш персоната...',
    saving: 'Се зачувува...',
    saveSoul: 'Зачувај SOUL.md',
    deleteTitle: 'Да се избрише профилот?',
    renamed: 'Профилот е преименуван',
    deleted: 'Профилот е избришан',
    setupCopied: 'Командата за поставување е копирана',
    soulSaved: 'SOUL.md е зачуван',
    failedLoad: 'Не успеа да се вчитаат профилите',
    failedDelete: 'Не успеа да се избрише профилот',
    failedCopy: 'Не успеа да се копира командата за поставување',
    failedLoadSoul: 'Не успеа да се вчита SOUL.md',
    failedSaveSoul: 'Не успеа да се зачува SOUL.md',
    failedCreate: 'Не успеа да се создаде профил',
    failedRename: 'Не успеа да се преименува профилот',
    close: 'Затвори профили',
    nameHint: 'Мали букви, цифри, цртички и долки црти. Мора да започнува со буква или цифра.',
    title: 'Профили',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Пребарај профили...',
    loading: 'Вчитување профили...',
    newProfile: 'Нов профил',
    allProfiles: 'Сите профили',
    showAllProfiles: 'Прикажи ги сите профили',
    switchToProfile: name => `Префрли на ${name}`,
    manageProfiles: 'Управувај со профили…',
    actionsFor: name => `Активности за ${name}`,
    color: 'Боја…',
    colorFor: name => `Боја за ${name}`,
    setColor: color => `Постави боја ${color}`,
    autoColor: 'Автоматски',
    noProfiles: 'Уште нема профили.',
    selectPrompt: 'Изберете профил за да ги видите деталите.',
    refresh: 'Освежи профили',
    refreshing: 'Освежување профили',
    default: 'стандарден',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Системски промпт / персона за овој профил.
Оставете празно за да го задржите стандардниот ${mode}.`,
    deleteDescPrefix: 'Ова ќе го избрише ',
    deleteDescMid: ' и ќе го отстрани неговиот ',
    deleteDescSuffix: ' директориум. Ова не може да се врати назад.',
    deleting: 'Бришење...',
    createDesc: 'Профилите се независни OpenAmer средини: одделна конфигурација, вештини и SOUL.md.',
    nameLabel: 'Име',
    cloneFrom: 'Клонирај од',
    cloneFromNone: 'Нема (празно)',
    cloneFromDesc: 'Копира конфигурација, вештини и SOUL.md од избраниот изворен профил.',
    cloneFromDefault: 'Клонирај од стандардниот',
    cloneFromDefaultDesc: 'Копирај конфигурација, вештини и SOUL.md од вашиот стандардни профил.',
    invalidName: hint => `Невалидно име. ${hint}`,
    nameRequired: 'Името е задолжително.',
    creating: 'Креирање...',
    createAction: 'Креирај профил',
    renameTitle: 'Преименувај профил',
    renameDescPrefix: 'Преименувањето го ажурира директориумот на профилот и сите скрипти во ',
    renameDescSuffix: '.',
    newNameLabel: 'Ново име',
    renaming: 'Преименување...',
    created: 'Профилот е создаден'
  },
  cron: {
    close: 'Затвори cron',
    title: 'Закажани задачи',
    search: 'Пребарај cron задачи...',
    loading: 'Вчитување cron задачи...',
    states: {
      enabled: 'вклучено',
      scheduled: 'закажано',
      running: 'во тек',
      paused: 'паузирано',
      disabled: 'исклучено',
      error: 'Грешка',
      completed: 'Завршено'
    },
    deliveryLabels: {
      local: 'Овој десктоп',
      email: 'Е-пошта',
      telegram: 'Телеграм',
      discord: 'Дискорд',
      slack: 'Слак'
    },
    scheduleLabels: {
      daily: 'Секој ден',
      weekdays: 'Работни денови',
      weekly: 'Секоја недела',
      monthly: 'Секој месец',
      hourly: 'Секој час',
      'every-15-minutes': 'На секои 15 минути',
      custom: 'Прилагодено'
    },
    scheduleHints: {
      daily: 'Секој ден во 9:00 наутро',
      weekdays: 'Од понеделник до петок во 9:00 наутро',
      weekly: 'Секој понеделник во 9:00 наутро',
      monthly: 'Првиот ден од секој месец во 9:00 наутро',
      hourly: 'На почетокот на секој час',
      'every-15-minutes': 'На секои 15 минути',
      custom: 'Cron синтакса или природен јазик'
    },
    hideRuns: 'Скриј извршувања',
    runHistory: 'Историја на извршувања',
    actionsTitle: 'Дејства за cron задача',
    resume: 'Продолжи cron',
    pause: 'Паузирај cron',
    resumeTitle: 'Продолжи',
    pauseTitle: 'Паузирај',
    triggerNow: 'Изврши сега',
    edit: 'Уреди cron',
    deleteTitle: 'Избриши cron задача?',
    deleteDescPrefix: 'Ова ќе избрише',
    deleteDescSuffix: 'засекогаш. Ќе престане да се активира веднаш.',
    deleting: 'Се брише...',
    resumed: 'Cron е продолжен',
    paused: 'Cron е паузиран',
    triggered: 'Cron е активиран',
    deleted: 'Cron е избришан',
    created: 'Cron е создаден',
    updated: 'Cron е ажуриран',
    failedLoad: 'Не успеа да се вчитаат cron задачите',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    days: {
      '0': 'Недела',
      '1': 'Понеделник',
      '2': 'Вторник',
      '3': 'Среда',
      '4': 'Четврток',
      '5': 'Петок',
      '6': 'Сабота',
      '7': 'Недела'
    },
    dayFallback: value => `ден ${value}`,
    everyDayAt: time => `Секој ден во ${time}`,
    weekdaysAt: time => `Работни денови во ${time}`,
    everyDayOfWeekAt: (day, time) => `Секој ${day} во ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Месечно на ден ${dayOfMonth} во ${time}`,
    topOfHour: 'На почетокот на секој час',
    everyHourAt: minute => `Секој час во :${minute}`,
    newCron: 'Нов cron',
    emptyDescNew:
      'Закажете prompt да се изврши според cron израз. OpenAmer ќе го изврши и ќе ги испорачи резултатите до избраната дестинација.',
    emptyDescSearch: 'Обидете се со поширок прашални збор.',
    emptyTitleNew: 'Уште нема закажани задачи',
    emptyTitleSearch: 'Нема совпаѓања',
    last: 'Последно:',
    next: 'Следно:',
    noRuns: 'Уште нема извршувања',
    manage: 'Управувај',
    showRuns: 'Прикажи извршувања',
    actionsFor: title => `Активности за ${title}`,
    failedUpdate: 'Неуспешно ажурирање на cron задачата',
    failedTrigger: 'Неуспешно активирање на cron задачата',
    failedDelete: 'Неуспешно бришење на cron задачата',
    failedSave: 'Неуспешно зачувување на cron задачата',
    editTitle: 'Уреди cron задача',
    createTitle: 'Нова cron задача',
    editDesc:
      'Ажурирајте го распоредот, prompt-от или целта за испорака. Промените ќе се применат при следното извршување.',
    createDesc:
      'Закажете prompt да се извршува автоматски. Користете cron синтакса или природна фраза како "на секои 15 минути".',
    nameLabel: 'Име',
    namePlaceholder: 'Утрински извештај',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Сумирај ги моите непрочитани Slack нишки и испрати ми ги топ 5 преку е-пошта...',
    frequencyLabel: 'Фреквенција',
    deliverLabel: 'Испорачи до',
    deliverNeedsHomeChannel: 'прво поставите почетен канал',
    modelLabel: 'Модел',
    modelDefault: 'Стандардно (глобален модел)',
    customScheduleLabel: 'Прилагоден распоред',
    customPlaceholder: '0 9 * * * или работни денови во 9ч',
    customHint: 'Cron израз, или фрази како "секој час" или "работни денови во 9ч".',
    optional: 'Опционално',
    promptRequired: 'Prompt-от е задолжителен.',
    promptScheduleRequired: 'Prompt-от и распоредот се задолжителни.',
    scheduleRequired: 'Распоредот е задолжителен.',
    scriptOnlyEditHint: 'Задача само со скрипта (без AI prompt). ID на задачата:',
    saveChanges: 'Зачувај промени',
    createAction: 'Креирај cron',
    tabs: {
      jobs: 'Задачи',
      blueprints: 'Нацрти'
    },
    blueprints: {
      tab: 'Нацрти',
      startFrom: 'Започни од',
      custom: 'Прилагодено',
      subtitle: 'Подготвени автоматизации',
      dialogDesc: 'Пополнете ги деталите и закажете ја.',
      scheduleIt: 'Закажи ја',
      scheduling: 'Закажување...',
      scheduled: 'Нацртот е закажан',
      loading: 'Се вчитуваат планови...',
      failedLoad: 'Не успеа вчитувањето на плановите',
      emptyTitle: 'Нема достапни планови',
      emptyDesc: 'На овој бекенд нема достапни планови за автоматизација.'
    }
  },
  composer: {
    queueDelete: 'Избриши',
    queueResume: 'Продолжи',
    queueResumeTip: 'Паузирано од Stop — продолжи да ги праќаш редените обраќања',
    queueStuckTitle: 'Порака во редот не е пратена',
    queueStuckBody:
      'Едно редено обраќање постојано не успеваше да се прати. Сè уште е во редот — пробај пак да го пратиш.',
    previewUnavailable: 'Прегледот не е достапен',
    dictating: 'Диктирање',
    preparingAudio: 'Подготвување аудио',
    speakingResponse: 'Изговарање одговор',
    readingAloud: 'Читање на глас',
    themeSuggestions: 'Предлози за тема на работна површина',
    noMatchingThemes: 'Нема соодветни теми.',
    themeTryPre: 'Пробај',
    themeTryPost: '.',
    attachLabel: 'Прикачи',
    files: 'Датотеки…',
    folder: 'Папка…',
    images: 'Слики…',
    pasteImage: 'Вметни слика',
    hotkeyDescs: {
      'composer.mention': 'референтни датотеки, папки, URL-и, git',
      'composer.slash': 'палета со коси команди',
      'composer.help': 'оваа брза помош (избриши за да ја затвориш)',
      'composer.sendNewline': 'прати · Shift+Enter за нов ред',
      'composer.sendQueued': 'прати го следниот закажан ред',
      'keybinds.openPanel': 'сите кратенки на тастатурата',
      'composer.cancel': 'затвори го прозорчето · откажи го извршувањето',
      'composer.history': 'менувај прозорче / историја'
    },
    attachUrlTitle: 'Прикачи URL',
    attachUrlDesc: 'OpenAmer ќе ја преземе страницата и ќе ја вклучи како контекст за овој ред.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Вклучи го целиот URL, на пр.',
    attach: 'Прикачи',
    attachmentOnly: 'Ред само со прилог',
    emptyTurn: 'Празен ред',
    editingInComposer: 'Уредување во составувачот',
    editingQueuedInComposer: 'Уредување на закажан ред во составувачот',
    queueEdit: 'Уреди',
    queueSendNext: 'Следно',
    queueSend: 'Прати',
    promptSnippets: 'Кратки поттици…',
    tipPre: 'Совет: пиши \\n',
    tipPost: 'за да реферираш фајлови во текстот.',
    snippetsTitle: 'Кратки поттици',
    snippetsDesc: 'Избери почетен поттик за да го внесеш во композерот.',
    dropFiles: 'Пушти фајлови за прикачување',
    dropSession: 'Пушти за да го поврзеш овој чат',
    snippets: {
      codeReview: {
        label: 'Преглед на код',
        description:
          'Провери ја тековната промена за регресии, пропуштени гранични случаи и тестови што недостасуваат.',
        text: 'Прегледај го ова за грешки, регресии и тестови што недостасуваат.'
      },
      implementationPlan: {
        label: 'План за имплементација',
        description: 'Опиши пристап пред да го допреш кодот за да остане дифот фокусиран.',
        text: 'Направи краток план за имплементација пред да го менуваш кодот.'
      },
      explainThis: {
        label: 'Објасни го ова',
        description: 'Помини низ тоа како работи избраниот код и поврзи со клучните фајлови.',
        text: 'Објасни како работи ова и покажи ми ги клучните фајлови.'
      }
    },
    message: 'Порака',
    wakingProfile: profile => `Се будам ${profile}…`,
    placeholderStarting: 'Започнува OpenAmer...',
    placeholderReconnecting: 'Повторно се поврзува со OpenAmer…',
    placeholderFollowUp: 'Испрати продолжение',
    newSessionPlaceholders: [
      'Што градиме?',
      'Дај задача на OpenAmer',
      'Шо ти е на ум?',
      'Опиши шо ти треба',
      'Шо да решиме?',
      'Прашај било шо',
      'Почни со цел'
    ],
    followUpPlaceholders: [
      'Прати продолжение',
      'Додај повеќе контекст',
      'Прецизирај го барањето',
      'Шо е следно?',
      'Продолжи',
      'Развиј понатаму',
      'Прилагоди или продолжи'
    ],
    startVoice: 'Започни гласовен разговор',
    queueMessage: 'Стави порака во ред',
    steer: 'Насочи го тековното извршување',
    stop: 'Запри',
    send: 'Прати',
    speaking: 'Зборува',
    transcribing: 'Се транскрибира',
    thinking: 'Размислува',
    muted: 'Замолчено',
    listening: 'Слуша',
    muteMic: 'Замолчи микрофон',
    unmuteMic: 'Вклучи микрофон',
    stopListening: 'Престани да слушаш и испрати',
    stopShort: 'Запри',
    endConversation: 'Заврши гласовен разговор',
    endShort: 'Заврши',
    stopDictation: 'Запри диктирање',
    transcribingDictation: 'Се транскрибира диктирањето',
    voiceDictation: 'Гласовно диктирање',
    speakReplies: 'Читај ги одговорите на глас',
    stopSpeakingReplies: 'Запри читање на одговорите на глас',
    lookupLoading: 'Пребарување…',
    lookupNoMatches: 'Нема резултати.',
    lookupTry: 'Пробај',
    lookupOr: 'или',
    commonCommands: 'Вообичаени команди',
    hotkeys: 'Кратенки',
    helpFooter: 'го отвора целосниот панел · Бекспејс го затвора',
    commandDescs: {
      '/help': 'целосен список на команди + кратенки',
      '/clear': 'започни нова сесија',
      '/resume': 'продолжи претходна сесија',
      '/details': 'контролирај го нивото на детали на транскриптот',
      '/copy': 'копирај го изборот или последната порака од асистентот',
      '/quit': 'излези од OpenAmer'
    },
    queued: count => `${count} Во ред`,
    queuedPaused: count => `${count} Во ред — паузирано`,
    attachments: count => `${count} прилог${count === 1 ? '' : 's'}`,
    previewLabel: label => `Преглед ${label}`,
    couldNotPreview: label => `Не може да се прегледа ${label}`,
    removeAttachment: label => `Отстрани ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Prompt lab',
      description: 'Search, browse by topic, or save your own prompts.',
      searchPlaceholder: 'Find prompts',
      saved: 'Saved prompts',
      savedEmpty: 'No saved prompts yet',
      topicsTitle: 'Topics',
      showLess: 'Show less',
      showMore: 'Show more',
      filterAll: 'All',
      filterCore: 'OpenAmer',
      filterOwn: 'Mine',
      empty: 'No prompt matches',
      emptyHint: 'Pick another topic or clear the search.',
      newPrompt: 'New prompt',
      newPromptTitle: 'Title',
      newPromptBody: 'Prompt text with [placeholders]',
      savePrompt: 'Save prompt',
      cancelPrompt: 'Cancel',
      bookmark: 'Bookmark prompt',
      unsavePrompt: 'Remove bookmark',
      removePrompt: 'Delete prompt',
      suggestedByCore: 'Suggested by OpenAmer',
      createdByYou: 'Created by you',
      insertHint: 'on a prompt inserts it into the composer',
      topics: {
      analyze: 'Analyze',
      ask: 'Ask',
      assist: 'Assist',
      followUp: 'Follow-up',
      code: 'Code',
      create: 'Create',
      edit: 'Edit',
      learn: 'Learn',
      optimize: 'Optimize',
      personalize: 'Personalize',
      prepare: 'Prepare',
      troubleshoot: 'Troubleshoot',
    },
    prompts: {
      'compare-ai-vs-manual': {
        body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
        title: 'Compare AI with manual analysis'
      },
      'compare-options': {
        body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
        title: 'Weigh options A and B'
      },
      'compare-history': {
        body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
        title: 'Compare past performance'
      },
      'summarize-differences': {
        body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
        title: 'Summarize tool differences'
      },
      'root-cause': {
        body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
        title: 'Separate cause from symptom'
      },
      'measure-claim': {
        body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
        title: 'Turn a claim into a measurement'
      },
      'clarify-scope': {
        body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
        title: 'Clarify before building'
      },
      'challenge-assumptions': {
        body: 'List every assumption this plan makes about [area]. Mark which ones are verified and which are guesses.',
        title: 'Expose hidden assumptions'
      },
      'whats-missing': {
        body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
        title: 'What is still missing'
      },
      'decision-record': {
        body: 'Write a short decision record for [decision]: context, options considered, choice, consequences, and what would reverse it.',
        title: 'Write a decision record'
      },
      'second-opinion': {
        body: 'Act as a skeptical reviewer of [plan or code]. Where would you bet it breaks first, and what is the cheapest guard against that?',
        title: 'Get a second opinion'
      },
      'plan-my-day': {
        body: 'Sort the open work in this project by impact and pick the three things I should do today, with the reason for each.',
        title: 'Plan my day'
      },
      'summarize-thread': {
        body: 'Summarize this conversation: decisions made, open questions, and what happens next. Keep it under 150 words.',
        title: 'Summarize this thread'
      },
      'draft-reply': {
        body: 'Draft a reply to [message] in my voice: short, factual, no filler. Name the one thing I still need from them.',
        title: 'Draft a reply'
      },
      'checklist': {
        body: 'Turn [goal] into an ordered checklist with a verification step per item, so nothing can be marked done without evidence.',
        title: 'Turn this into a checklist'
      },
      'meeting-notes': {
        body: 'Turn these notes into action items with owner and next step, then list what is still undecided.',
        title: 'Notes into actions'
      },
      'resume-work': {
        body: 'Read the current state of this project and tell me exactly where we stopped, what is verified, and the single next step.',
        title: 'Resume where we stopped'
      },
      'find-open-todos': {
        body: 'Search this project for TODO, FIXME and half-finished code paths, then rank them by risk if left alone.',
        title: 'Find open ends'
      },
      'recap-session': {
        body: 'Recap the last session on [topic]: what changed on disk, what was only claimed, and what still needs proof.',
        title: 'Recap the last session'
      },
      'catch-up-changes': {
        body: 'Show me what changed in this repo since [date or commit] and separate behaviour changes from refactors and formatting.',
        title: 'Catch up on changes'
      },
      'restore-context': {
        body: 'Rebuild my context for [task] from the repo and the notes: what it does, how it is tested, and where it usually breaks.',
        title: 'Restore my context'
      },
      'code-review': {
        body: 'Review the current change for regressions, dropped edge cases and missing tests. Report findings by severity, with the file and line.',
        title: 'Code review'
      },
      'implementation-plan': {
        body: 'Write a short implementation plan before touching code: files, order of changes, risks, and how each step is verified.',
        title: 'Implementation plan'
      },
      'explain-this': {
        body: 'Explain how this works and point me to the key files: entry point, data flow, and the non-obvious part.',
        title: 'Explain this code'
      },
      'write-tests': {
        body: 'Write the tests this change is missing, including one that fails before the fix. Run them and show the output.',
        title: 'Write the missing tests'
      },
      'find-bug': {
        body: 'Find why [symptom] happens. Form one hypothesis at a time, prove or kill it with a measurement, and only then change code.',
        title: 'Find the bug'
      },
      'tighten-diff': {
        body: 'Reduce this change to the smallest diff that solves the problem. List what you would leave out and why.',
        title: 'Keep the diff small'
      },
      'scaffold-feature': {
        body: 'Scaffold [feature] end to end: data model, entry point, tests and docs. Name every file you create.',
        title: 'Scaffold a feature'
      },
      'write-readme': {
        body: 'Write a README for this project: what it does, how to run it, how to verify it works, and the known limits.',
        title: 'Write the README'
      },
      'api-endpoint': {
        body: 'Add an endpoint for [resource]: route, validation, error cases and a test per case. Follow the existing patterns.',
        title: 'Add an endpoint'
      },
      'ui-component': {
        body: 'Build [component] with the existing primitives: states for loading, empty, error and full, plus keyboard access.',
        title: 'Build a UI component'
      },
      'sample-data': {
        body: 'Generate realistic sample data for [entity]: 20 rows that expose the edge cases the UI must survive.',
        title: 'Generate sample data'
      },
      'rename-across': {
        body: 'Rename [old name] to [new name] everywhere it is used, including tests, docs and config. Show the list before editing.',
        title: 'Rename across the codebase'
      },
      'extract-function': {
        body: 'Extract [block] into a named function with a test. Keep behaviour identical and say why the name is right.',
        title: 'Extract a function'
      },
      'migrate-api': {
        body: 'Migrate [call site] to [new API]. List every behaviour difference and cover each one with a test.',
        title: 'Migrate to the new API'
      },
      'update-deps': {
        body: 'Update [dependency] to the newest compatible version, run the checks, and report what broke with the diff that fixed it.',
        title: 'Update dependencies'
      },
      'format-pass': {
        body: 'Run the formatter on [path] as a separate commit so the next real change is readable. Prove the diff is formatting only.',
        title: 'Formatter-only pass'
      },
      'tour-codebase': {
        body: 'Give me a reading tour of this codebase: the five files that explain most of it, in the right order, with one sentence each.',
        title: 'Tour the codebase'
      },
      'teach-concept': {
        body: 'Teach me [concept] starting from what I already know about [related thing], with one worked example and one trap.',
        title: 'Teach me the concept'
      },
      'trace-dataflow': {
        body: 'Trace [value] from where it enters the system to where it is stored and rendered. Name each hop by file and function.',
        title: 'Trace the data flow'
      },
      'quiz-me': {
        body: 'Quiz me on [topic] with five questions that get harder, then explain the ones I miss.',
        title: 'Quiz me'
      },
      'reading-list': {
        body: 'Give me a short reading list on [topic]: primary sources first, for each one what it answers and what it does not.',
        title: 'Curate a reading list'
      },
      'profile-hotpath': {
        body: 'Profile [path or function] and name the top three costs with numbers. Change nothing until the measurement is repeated.',
        title: 'Profile the hot path'
      },
      'reduce-tokens': {
        body: 'Cut the token cost of [prompt or request] by half without losing the parts that change the answer. Show the before and after.',
        title: 'Reduce token cost'
      },
      'cache-plan': {
        body: 'Design the cache for [call]: key, invalidation, staleness risk and the test that proves a stale read cannot happen.',
        title: 'Add a cache'
      },
      'query-tuning': {
        body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
        title: 'Tune the query'
      },
      'bundle-size': {
        body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
        title: 'Shrink the bundle'
      },
      'set-tone': {
        body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
        title: 'Set the tone'
      },
      'set-format': {
        body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
        title: 'Set the answer format'
      },
      'define-boundaries': {
        body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
        title: 'Define do and do not'
      },
      'remember-context': {
        body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
        title: 'Remember this context'
      },
      'explain-my-style': {
        body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
        title: 'Read my style'
      },
      'release-checklist': {
        body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
        title: 'Release checklist'
      },
      'migration-plan': {
        body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
        title: 'Migration plan'
      },
      'test-plan': {
        body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
        title: 'Test plan'
      },
      'risk-register': {
        body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
        title: 'Risk register'
      },
      'rollback-plan': {
        body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
        title: 'Rollback plan'
      },
      'debug-repro': {
        body: 'Build the smallest reproduction of [bug] and show it failing. No fix before the repro is reliable.',
        title: 'Build a reproduction'
      },
      'read-stacktrace': {
        body: 'Read this stack trace, name the first frame that belongs to us, and say what state the code was in at that point.',
        title: 'Read the stack trace'
      },
      'flaky-test': {
        body: 'Find out why [test] is flaky: is it timing, shared state or the environment? Report the evidence, then fix the cause.',
        title: 'Tame a flaky test'
      },
      'env-diff': {
        body: 'Compare the environment where [thing] works with the one where it fails: versions, paths, env vars, permissions.',
        title: 'Compare environments'
      },
      'recover-state': {
        body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
        title: 'Recover a broken state'
      },
    }
    }
  },
  statusStack: {
    agents: 'Агенти',
    running: 'Работи',
    stop: 'Запри',
    dismiss: 'Отфрли',
    background: count => `${count} Позадина`,
    subagents: count => `${count} Подагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Задачи ${done}/${total}`,
    exit: code => `Излез ${code}`,
    coding: {
      title: 'Работно дрво',
      noBranch: 'Нема гранка',
      detached: 'одвоено',
      clean: 'Чисто',
      changed: count => `${count} променети`,
      ahead: count => `${count} напред`,
      behind: count => `${count} назад`,
      review: 'Прегледај',
      close: 'Затвори',
      openChanges: 'Отвори промени',
      openFile: 'Отвори датотека',
      stage: 'Припреми',
      unstage: 'Отстрани од подготовка',
      stageAll: 'Подготви сѐ',
      viewAsTree: 'Прикажи како дрво',
      viewAsList: 'Прикажи како список',
      revert: 'Врати',
      revertAll: 'Врати сѐ',
      revertConfirm:
        'Да се отфрлат промените на оваа датотека и да се врати во зачуваната состојба? Ова не може да се врати.',
      revertAllConfirm:
        'Да се отфрлат сите промени и датотеките да се вратат во зачуваната состојба? Ова не може да се врати.',
      staged: 'Подготвени',
      noChanges: 'Нема промени',
      notRepo: 'Не е гит складиште',
      noDiff: 'Нема разлика за прикажување',
      scopeUncommitted: 'Незакомитирани',
      scopeBranch: 'Гранка',
      scopeLastTurn: 'Последен ред',
      commit: 'Комитирај',
      commitAndPush: 'Комитирај и притисни',
      commitPlaceholder: 'Порака (⌘↵ за комитирање)',
      generateCommitMessage: 'Генерирај порака за комитирање',
      stopGenerating: 'Запри генерирање',
      createPr: 'Создај PR',
      openPr: 'Отвори PR',
      ghMissing: 'Инсталирај ГитХаб CLI (gh) и најави се за да отвораш PR',
      agentShip: 'Побарај од OpenAmer да отвори PR',
      agentShipPrompt:
        'Прегледајте ги тековните промени, коммитувајте ги со јасна conventional-commit порака, пушнувајте ја гранката и отворете pull request.',
      newBranch: 'Нова гранка',
      branchOffFrom: base => `Нова гранка од ${base}`,
      switchTo: branch => `Префрли се на ${branch}`,
      switchFailed: branch => `Не можевме да се префрлиме на ${branch}`,
      worktrees: 'Работни дрва'
    }
  },
  shell: {
    statusbar: {
      closeAgents: 'Затвори агенти',
      openAgents: 'Отвори агенти',
      cron: 'Крон',
      openCron: 'Отвори крон задачи',
      webhooks: 'Вебхукови',
      openWebhooks: 'Отвори вебхукови',
      starmap: 'Граф на меморија',
      openStarmap: 'Отвори граф на меморија',
      turnRunning: 'Во тек',
      currentTurnElapsed: 'Изминато од тековниот ред',
      contextUsage: 'Искористеност на контекст',
      contextUsagePanel: {
        categories: {
          conversation: 'Разговор',
          memory: 'Меморија',
          rules: 'Правила',
          skills: 'Вештини',
          subagent_definitions: 'Дефиниции за субагенти',
          system_prompt: 'Системски промпт',
          tool_definitions: 'Дефиниции за алатки',
          mcp: 'MCP'
        },
        empty: 'Нема податоци за контекст',
        loading: 'Вчитување на разбивка…',
        title: 'Искористеност на контекст',
        percentFull: percent => `${percent}% полно`,
        tokenSummary: (used, max) => `${used} / ${max} токени`
      },
      openContextUsage: 'Отвори разбивка на искористеност на контекст',
      session: 'Сесија',
      runtimeSessionElapsed: 'Изминато од сесијата',
      yoloOn:
        'YOLO вклучено — автоматски одобрува опасни команди. Кликни за исклучување. Shift+click го префрла глобално.',
      yoloOff: 'YOLO исклучено — кликни за автоматско одобрување опасни команди. Shift+click го префрла глобално.',
      modelNone: 'нема',
      noModel: 'нема модел',
      switchModel: 'Смени модел',
      openModelPicker: 'Отвори избирач на модел',
      modelPinned: 'закачено од тебе; новите разговори го користат ова наместо стандардното од Поставки',
      unknown: 'непознато',
      restart: 'рестартирај',
      update: 'ажурирај',
      updateInProgress: 'Ажурирањето е во тек',
      commitsBehind: (count, branch) => `${count} комит${count === 1 ? '' : 's'} зад ${branch}`,
      desktopVersion: version => `OpenAmer Десктоп в${version}`,
      backendVersion: version => `Бекенд в${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Далечински: ${host}`,
      connectionCloud: host => `Облак: ${host}`,
      connectionCloudTooltip: host => `Поврзано со OpenAmer Cloud на ${host} · кликни за управување`,
      connectionSshTooltip: host => `Поврзано преку SSH со ${host} · кликни за управување`,
      connectionRemoteTooltip: host => `Поврзано со далечински backend ${host} · кликни за управување`,
      backendLabel: version => `бекенд в${version}`,
      commit: sha => `запис ${sha}`,
      branch: branch => `гранка ${branch}`,
      closeCommandCenter: 'Затвори Команден центар',
      openCommandCenter: 'Отвори Команден центар',
      showTerminal: 'Прикажи терминал',
      hideTerminal: 'Скриј терминал',
      gateway: 'Порта',
      gatewayReady: 'подготвено',
      gatewayNeedsSetup: 'потребно поставување',
      gatewayChecking: 'проверка',
      gatewayConnecting: 'поврзување',
      gatewayOffline: 'офлајн',
      gatewayRestarting: 'се рестартира…',
      gatewayTitle: 'Статус на портата за инференција на OpenAmer',
      agents: 'Агенти',
      subagents: count => `${count} подагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} неуспешни`,
      running: count => `${count} активни`,
      modelTitle: (provider, model) => `Модел · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Контроли на прозорецот',
    paneControls: 'Контроли на панелот',
    appControls: 'Контроли на апликацијата',
    modelMenu: {
      search: 'Пребарај модели',
      noModels: 'Не се најдоа модели',
      editModels: 'Уреди модели…',
      refreshModels: 'Освежи модели',
      fast: 'Брзо'
    },
    modelOptions: {
      noOptions: 'Нема опции за овој модел',
      options: 'Опции',
      thinking: 'Размислување',
      fast: 'Брзо',
      effort: 'Напор',
      minimal: 'Минимално',
      low: 'Ниско',
      medium: 'Средно',
      high: 'Високо',
      xhigh: 'Екстра високо',
      max: 'Максимум',
      ultra: 'Ултра',
      updateFailed: 'Ажурирањето на опцијата на моделот не успеа',
      fastFailed: 'Ажурирањето на брзиот режим не успеа'
    },
    gatewayMenu: {
      gateway: 'Гејтвеј',
      connected: 'Поврзано',
      connecting: 'Поврзување',
      offline: 'Офлајн',
      inferenceReady: 'Инференцијата е спремна',
      inferenceNotReady: 'Инференцијата не е спремна',
      checkingInference: 'Проверка на инференцијата',
      disconnected: 'Одјавено',
      openSystem: 'Отвори системен панел',
      connection: label => `Поврзување: ${label}`,
      recentActivity: 'Неодамнешна активност',
      viewAllLogs: 'Види ги сите дневници →',
      messagingPlatforms: 'Платформи за пораки'
    },
    approvalMode: {
      title: 'Режим на одобрување',
      ariaLabel: mode => `Режим на одобрување: ${mode}`,
      manual: 'Рачно',
      manualDescription: 'Прашај пред акции што бараат одобрување',
      smart: 'Паметно',
      smartDescription: 'Автоматски процени ги акциите и прашај кога е потребно',
      off: 'Исклучено',
      offDescription: 'Изврши без барања за одобрување'
    }
  },
  rightSidebar: {
    aria: 'Десна странична лента',
    panelsAria: 'Панели на десната странична лента',
    files: 'Датотечен систем',
    terminal: 'Терминал',
    noFolderSelected: 'Нема избрана папка',
    changeCwdTitle: 'Смени работна папка',
    remotePickerTitle: 'Избери оддалечена папка',
    remotePickerDescription: 'Прелистај папки на поврзаниот бекенд.',
    remotePickerSelect: 'Избери папка',
    folderTip: cwd => `${cwd} — кликни за промена на папка`,
    openFolder: 'Отвори папка',
    refreshTree: 'Освежи дрво',
    collapseAll: 'Собери ги сите папки',
    previewUnavailable: 'Прегледот е недостапен',
    couldNotPreview: path => `Не може да се прегледа ${path}`,
    noProjectTitle: 'Нема проект',
    noProjectBody: 'Отвори проект за да ги разгледаш неговите датотеки и да ги прегледаш промените.',
    noProjectOpen: 'Нема отворен проект',
    noDiffs: 'Нема разлики',
    unreadableTitle: 'Нечитливо',
    unreadableBody: error => `Не може да се прочита оваа папка (${error}).`,
    emptyTitle: 'Празно',
    emptyBody: 'Оваа папка е празна.',
    treeErrorTitle: 'Грешка во дрвото',
    treeErrorBody: 'Дрвото на фајловите наиде на грешка при прикажување на оваа папка.',
    tryAgain: 'Обиди се пак',
    loadingTree: 'Се вчитува дрвото на фајловите',
    loadingFiles: 'Се вчитуваат фајловите',
    terminalHide: 'Скриј терминал',
    terminalsAria: 'Терминали',
    terminalNew: 'Нов терминал',
    terminalCloseOthers: 'Затвори други',
    terminalCloseAll: 'Затвори сите',
    addToChat: 'Додај во разговор'
  },
  preview: {
    binaryTitle: 'Ova liči na binarna datoteka',
    largeTitle: 'Ova datoteka e golema',
    previewAnyway: 'Pregledaj ipak',
    truncated: 'Se prikažuvaat prvite 512 KB.',
    noInlineTitle: 'Nema vgraden pregled',
    edit: 'Uredi',
    editing: 'Ureduvanje',
    unsavedChanges: 'Nesohraneti promeni',
    diskChangedTitle: 'Datotekata e smeneta na diskot',
    diskChangedBody:
      'Ova datoteka e smeneta otkako ja otvori. Da ja prepišeš so tvojava verzija, ili da gi otfrliš izmenite i da ja včitaš povtorno?',
    overwrite: 'Prepiši',
    discardReload: 'Odbij & včitaj',
    console: {
      deselect: 'Odznači zapis',
      select: 'Označi zapis',
      copyFailed: 'Ne može da se kopira izlezot od konzolata',
      copyEntry: 'Kopiraj ovoj zapis',
      sendEntry: 'Prati ovoj zapis vo čet',
      resize: 'Smeni golemina na konzolata za pregled',
      title: 'Konzola za pregled',
      sendToChat: 'Prati vo čet',
      copySelected: 'Kopiraj izbranoto vo klipbord',
      copyAll: 'Kopiraj se vo klipbord',
      copy: 'Kopiraj',
      clear: 'Očisti',
      empty: 'Se ušte nema poraki vo konzolata.',
      promptHeader: 'Konzola za pregled:',
      sentTitle: 'Prateno vo čet',
      messages: count => `${count} пораки од конзолата`,
      selected: count => `${count} избрани`,
      sentMessage: count => `${count} запис во дневникот${count === 1 ? 'y' : 'ies'} додаден во композерот`
    },
    web: {
      appFailedToBoot: 'Aplikacijata za pregled ne se startuva',
      serverNotFound: 'Serverot ne e najden',
      failedToLoad: 'Pregledot ne se včita',
      tryAgain: 'Probaj povtorno',
      restarting: 'OpenAmer se restartuva...',
      askRestart: 'Zamoli go OpenAmer da go restartuva serverot',
      restartingTitle: 'Se restartuva serverot za pregled',
      restartingMessage: 'OpenAmer raboti vo pozadina. Gledaj ja konzolata za pregled za napredok.',
      restartFailed: 'Restartuvanjeto na serverot ne uspe',
      hideConsole: 'Skrij ja konzolata za pregled',
      showConsole: 'Pokaži ja konzolata za pregled',
      hideDevTools: 'Skrij gi DevTools za pregled',
      openDevTools: 'Otvori DevTools za pregled',
      unknownError: 'nepoznata greška',
      restartedTitle: 'Serverot za pregled e restartuvan',
      reloadingNow: 'Pregledot se včituva povtorno sega.',
      restartFailedTitle: 'Restartuvanjeto na pregledot ne uspea.',
      restartFailedMessage: 'OpenAmer ne može da go restartuva serverot.',
      stillWorking:
        'OpenAmer ušte raboti, no rezultatot za restart ušte ne stigna. Server-komandata može da e vo preden plan.',
      workspaceReloading: 'Rabotniot prostor se smeni, pregledot se včituva povtorno.',
      moduleMimeDescription:
        'Modul-skriptite se serviraat so pogrešen MIME tip. Ova obično znači deka statičen fajl-server servira Vite/React aplikacija namesto dev-serverot na projektot.',
      unreachableDescription: 'Stranicata za pregled ne e dostapna.',
      fallbackTitle: 'Pregled',
      lookingRestart: taskId => `OpenAmer бара сервер за преглед за рестартирање (${taskId})`,
      startRestartFailed: message => `Не можеше да се започне рестартирањето на серверот: ${message}`,
      finishedRestarting: message =>
        `OpenAmer го заврши рестартирањето на серверот за преглед${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Рестартирањето на серверот не успеа: ${message}`,
      fileChanged: url => `Датотеката е променета, повторно се вчитува прегледот: ${url}`,
      filesChanged: (count, url) => `${count} промени во датотеки, повторно се вчитува прегледот: ${url}`,
      watchFailed: message => `Не можеше да се следи датотеката за преглед: ${message}`,
      loadFailedConsole: (code, message) => `Вчитувањето не успеа${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Отвори ${url}`
    },
    unknownSize: 'nepoznata golemina',
    tab: 'Преглед',
    closeTab: label => `Затвори ${label}`,
    closeOthers: 'Затвори други',
    closeToRight: 'Затвори десно',
    closeAll: 'Затвори сите',
    closePane: 'Затвори панел за преглед',
    loading: 'Се вчитува преглед',
    unavailable: 'Прегледот не е достапен',
    opening: 'Отворање...',
    hide: 'Скриј',
    openPreview: 'Отвори преглед',
    openInBrowser: 'Отвори во прелистувач',
    linkHint: 'Клик со ⌘/Контрол за панел за преглед',
    sourceLineTitle: 'Клик за избор · клик со Шифт за проширување · влечи до составувач',
    source: 'ИЗВОР',
    renderedPreview: 'ПРЕГЛЕД',
    diff: 'РАЗЛИКИ',
    binaryBody: label => `Прегледот на ${label} може да прикаже нечитлив текст.`,
    largeBody: (label, size) => `${label} е ${size}. OpenAmer ќе прикаже само првите 512 КБ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} може да се прикачи како контекст.`,
    saveFailed: message => `Не можеше да се зачува: ${message}`
  },
  zones: {
    showHeader: 'Pokaži zaglavje',
    hideHeader: 'Skrij zaglavje',
    minimize: 'Minimiziraj',
    restore: 'Vrati',
    closeRunningTitle: 'Zatvori ja tabata što raboti?',
    closeRunningBody:
      'Ovoj razgovor ušte raboti (ili čeka na tvoj vnos). Zatvoranjeto na tabata go skriva — sesijata go čuva napredokot i može da se otvori povtorno od straničnata traka.',
    closeRunningConfirm: 'Zatvori tab',
    closeOthers: 'Zatvori drugite',
    closeToRight: 'Zatvori desno',
    closeAll: 'Zatvori gi site',
    newSessionTab: 'Nova taba za sesija',
    dirUp: 'gore',
    dirDown: 'dolu',
    dirLeft: 'levo',
    dirRight: 'desno',
    pluginDisabledBody: 'Vključi go povtorno vo Postavki → Dodatoci za da se vrati panoto.',
    editTitle: 'Rasporedi',
    editHint: 'Izberi raspored ili prevleči pana među zoni. Desen klik na zona za da se podeli.',
    reset: 'Resetiraj',
    templates: 'Šabloni',
    custom: 'Prilagođeno',
    newGridLayout: 'Nov mrežen raspored',
    saveCurrentAs: 'Zapamti go tekovniot raspored kako šablon',
    nameLayoutPlaceholder: 'Daj ime na ovoj raspored…',
    zoneEditorTitle: 'Urednik na zoni',
    editorHintPre: 'klikni za podelba ·',
    editorHintPost: 'ja obrnuva linijata · prevleči preku zoni za spoj · prevleči zaednički rabovi za golemina',
    templateColumns: 'Koloni',
    templateRows: 'Redovi',
    split: dir => `Подели ${dir}`,
    move: dir => `Помести ${dir}`,
    pluginDisabled: pluginId => `Приклучокот "${pluginId}" е исклучен`,
    missingPane: paneId => `недостасува панел: ${paneId}`,
    deletePreset: name => `Избриши ${name}`,
    templateGrid: 'Мрежа',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Спој ${count} зони`,
    customZoneName: count => `Прилагодена ${count}-зона`,
    layoutNamePlaceholder: fallback => `Име на распоред (${fallback})`,
    saveApply: 'Зачувај и примени',
    notExpressible:
      'овој распоред е меѓусебно поврзан (pinwheel) — сè уште не може да се изрази како вгнездени поделби',
    zoneCount: count => `${count} зоны`
  },
  assistant: {
    approval: {
      alwaysTitle: 'Секогаш да се дозволи оваа команда?',
      alwaysAllow: 'Секогаш дозволи',
      gatewayDisconnected: 'OpenAmer порталот не е поврзан',
      sendFailed: 'Не можеше да се испрати одговор за одобрување',
      run: 'Изврши',
      command: 'Команда',
      moreOptions: 'Повеќе опции за одобрување',
      allowSession: 'Дозволи ја оваа сесија',
      alwaysAllowMenu: 'Секогаш дозволи…',
      jumpToApproval: 'Потребно е одобрување',
      reject: 'Одбиј',
      alwaysDescription: pattern =>
        `Ова го додава шаблонот „${pattern}“ во вашата постојана листа за дозволи (~/.openamer/config.yaml). OpenAmer нема повторно да праша за команди како оваа — во оваа сесија или во која било идна.`
    },
    clarify: {
      notReady: 'Барањето за појаснување сè уште не е готово',
      gatewayDisconnected: 'OpenAmer портата не е поврзана',
      sendFailed: 'Не можеше да се испрати одговор за појаснување',
      loadingQuestion: 'Се вчитува прашањето…',
      other: 'Друго (напиши го одговорот)',
      placeholder: 'Напиши го одговорот…',
      skip: 'Прескокни',
      skipped: 'Прескокнато',
      continueLabel: 'Продолжи',
      lateAnswerTip: 'Подготви го овој одговор како следна порака',
      lateAnswerHint: 'Овој промпт повеќе не чека. Избери опција за да го подготвиш како следна порака.',
      lateAnswer: (question, choice) => `Re: "${question}" — мојот одговор: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Копирај код',
      renderingImage: 'Се прикажува слика',
      copyOutput: 'Копирај излез',
      copyCommand: 'Копирај команда',
      copyContent: 'Копирај содржина',
      copyUrl: 'Копирај URL',
      copyResults: 'Копирај резултати',
      copyQuery: 'Копирај барање',
      copyFile: 'Копирај датотека',
      copyPath: 'Копирај патека',
      outputAlt: 'Излез од алатка',
      rawResponse: 'Необработен одговор',
      copyActivity: 'Копирај активност',
      recoveredOne: 'Обновено по 1 неуспешен чекор',
      failedOne: '1 чекор не успеа',
      statusRunning: 'Се извршува',
      statusError: 'Грешка',
      statusRecovered: 'Обновено',
      statusDone: 'Готово',
      actions: {
        read: 'Прочитано',
        reading: 'Се чита',
        opened: 'Отворено',
        opening: 'Се отвора',
        failedToOpen: 'Не успеа да се отвори',
        searched: 'Пребарано',
        searching: 'Се пребарува',
        ran: 'Извршено',
        running: 'Извршува',
        ranCode: 'Изврши код',
        runningCode: 'Скриптирање'
      },
      recoveredMany: count => `Започна по ${count} неуспешни чекори`,
      failedMany: count => `${count} чекори не успеаја`,
      prefixes: {
        browser: 'Прелистувач',
        web: 'Веб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Извршува ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Извршува ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Кликна на елемент од страницата',
          pending: 'Клика на елемент од страницата',
          pendingAction: 'Клика'
        },
        browser_fill: {
          done: 'Пополнето поле во формулар',
          pending: 'Пополнување поле во формулар',
          pendingAction: 'Пополнување'
        },
        browser_navigate: {
          done: 'Отворена страница',
          pending: 'Отворање страница',
          pendingAction: 'Отворање'
        },
        browser_snapshot: {
          done: 'Направена снимка на страница',
          pending: 'Снимање слика од страница',
          pendingAction: 'Снимање'
        },
        browser_take_screenshot: {
          done: 'Снимена екранска слика',
          pending: 'Снимање екранска слика',
          pendingAction: 'Снимање'
        },
        browser_type: {
          done: 'Напишано на страница',
          pending: 'Пишување на страница',
          pendingAction: 'Пишување'
        },
        clarify: {
          done: 'Поставено прашање',
          pending: 'Поставување прашање',
          pendingAction: 'Прашување'
        },
        cronjob: {
          done: 'Крон задача',
          pending: 'Закажување крон задача',
          pendingAction: 'Закажување'
        },
        edit_file: {
          done: 'Уреден фајл',
          pending: 'Уредување фајл',
          pendingAction: 'Уредување'
        },
        execute_code: {
          done: 'Извршен код',
          pending: 'Скриптирање',
          pendingAction: 'Скриптирање'
        },
        image_generate: {
          done: 'Генерирана слика',
          pending: 'Генерирање слика',
          pendingAction: 'Генерирање'
        },
        list_files: {
          done: 'Излистани фајлови',
          pending: 'Излистување датотеки',
          pendingAction: 'Излистување'
        },
        patch: {
          done: 'Закрпена датотека',
          pending: 'Закрпување датотека',
          pendingAction: 'Закрпување'
        },
        read_file: {
          done: 'Прочитана датотека',
          pending: 'Читање датотека',
          pendingAction: 'Читање'
        },
        search_files: {
          done: 'Пребарани датотеки',
          pending: 'Пребарување датотеки',
          pendingAction: 'Пребарување'
        },
        session_search_recall: {
          done: 'Пребарана историја на сесијата',
          pending: 'Пребарување историја на сесија',
          pendingAction: 'Пребарување'
        },
        terminal: {
          done: 'Извршена команда',
          pending: 'Извршување команда',
          pendingAction: 'Извршување'
        },
        todo: {
          done: 'Ажурирани задачи',
          pending: 'Ажурирање задачи',
          pendingAction: 'Ажурирање'
        },
        vision_analyze: {
          done: 'Анализирана слика',
          pending: 'Анализирање слика',
          pendingAction: 'Анализирање'
        },
        web_extract: {
          done: 'Прочитана веб-страница',
          pending: 'Читање веб-страница',
          pendingAction: 'Читање'
        },
        web_search: {
          done: 'Пребарано на веб',
          pending: 'Пребарување на веб',
          pendingAction: 'Пребарување'
        },
        write_file: {
          done: 'Изменет фајл',
          pending: 'Изменување на фајл',
          pendingAction: 'Изменување'
        }
      }
    },
    thread: {
      loadingSession: 'Вчитување сесија',
      showEarlier: 'Прикажи пораки од претходно',
      loadingResponse: 'OpenAmer вчитува одговор',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Размислува',
      today: time => `Денес, ${time}`,
      yesterday: time => `Вчера, ${time}`,
      copy: 'Копирај',
      refresh: 'Освежи',
      moreActions: 'Повеќе акции',
      branchNewChat: 'Гранчирај во нов чет',
      dismissError: 'Отфрли грешка',
      readAloudFailed: 'Гласното читање не успеа',
      preparingAudio: 'Подготовка на аудио...',
      stopReading: 'Прекини со читањето',
      readAloud: 'Прочитај гласно',
      editMessage: 'Уреди порака',
      expandMessage: 'Прошири порака',
      scrollToBottom: 'Скролај до дното',
      stop: 'Запри',
      restorePrevious: 'Врати претходна контролна точка',
      restoreCheckpoint: 'Врати контролна точка',
      restoreFromHere: 'Врати контролна точка — повторно пушти од овој промпт',
      restoreTitle: 'Врати на оваа контролна точка?',
      restoreBody: 'Сè по овој промпт ќе биде отстрането од разговорот, а промптот ќе се изврши повторно од тука.',
      restoreConfirm: 'Врати и повтори',
      restoreNext: 'Врати следна контролна точка',
      goForward: 'Оди напред',
      sendEdited: 'Испрати уредена порака',
      attachingFile: 'Прикачување…'
    }
  },
  boot: {
    ready: 'OpenAmer Desktop е подготвен',
    desktopBootFailedWithMessage: message => `Стартувањето на Desktop не успеа: ${message}`,
    steps: {
      connectingGateway: 'Поврзување со live desktop gateway',
      loadingSettings: 'Вчитување на OpenAmer поставки',
      loadingSessions: 'Вчитување на неодамнешни сесии',
      startingDesktopConnection: 'Започнување на desktop конекција',
      startingOpenAmerDesktop: 'Започнување на OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer процес во позадина заврши.',
      backgroundExitedDuringStartup: 'OpenAmer процес во позадина заврши при старт.',
      backendStopped: 'Backend стагна',
      desktopBootFailed: 'Стартувањето на Desktop не успеа',
      gatewayConnectionLost: 'Загубена конекција до gateway',
      gatewaySignInRequired: 'Потребна најава на gateway',
      ipcBridgeUnavailable: 'Desktop IPC мост е недозволен.'
    },
    failure: {
      title: 'OpenAmer не можеше да стартува',
      description:
        'Gateway во позадина не се стартува. Обиди се еден од чекорите за опоравак подолу. Ништо тука не ги брише твоите чатови или поставки.',
      remoteTitle: 'Потребна најава на remote gateway',
      remoteDescription:
        'Твојата remote gateway сесија истече. Најави се повторно за да се поврзеш. Ништо тука не ги брише твоите чатови или поставки.',
      retry: 'Обиди се повторно',
      repairInstall: 'Поправка на инсталација',
      useLocalGateway: 'Користи локален gateway',
      gatewaySettings: 'Gateway поставки',
      back: 'Назад',
      openLogs: 'Отвори логови',
      repairHint: 'Поправката повторно го стартува инсталаторот и може да трае неколку минути на нова машина.',
      remoteSignInHint: signInLabel =>
        `Одјавува од зачуваната remote browser сесија, потоа отвора ${signInLabel}. Користи локален gateway за да превключиш на вграден backend.`,
      signOutAndSignIn: 'Одјави се & најави се',
      remoteFailureHint:
        'Проверете го gateway URL и најавата под Gateway поставки, или превключете на локален gateway.',
      hideRecentLogs: 'Skrij nedavne dnevnike',
      showRecentLogs: 'Pokaži nedavne dnevnike',
      signedInTitle: 'Prijavljen',
      signedInMessage: 'Ponovno povezujem oddaljeni vratnik…',
      signInIncompleteTitle: 'Prijava nepopolna',
      signInIncompleteMessage: 'Okno za prijavo se zaprlo pred končanjem avtentikacije.',
      signInFailed: 'Prijava neuspešna',
      signInToRemoteGateway: 'Prijavi se v oddaljeni vratnik',
      signInWithProvider: provider => `Prijavi se z ${provider}`,
      identityProvider: 'tvoj ponudnik identitete'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Programska risba aktivna — zaznan oddaljeni prikaz (${reason}). GPU pospešek onemogočen, da se prepreči treperenje.`
  },
  artifacts: {
    search: 'Пребарај артефакти...',
    refresh: 'Освежи артефакти',
    refreshing: 'Освежување артефакти',
    indexing: 'Индексирање на неодамнешните артефакти од сесијата',
    tabAll: 'Сите',
    tabImages: 'Слики',
    tabFiles: 'Датотеки',
    tabLinks: 'Врски',
    noArtifactsTitle: 'Не се најдени артефакти',
    noArtifactsDesc: 'Генерираните слики и фајлови ќе се појават овде додека се создаваат во сесиите.',
    failedLoad: 'Артефактите не можеа да се вчитаат',
    openFailed: 'Отворањето не успеа',
    itemsImage: 'слики',
    itemsLink: 'линкови',
    itemsFile: 'фајлови',
    itemsGeneric: 'ставки',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} од ${total}`,
    goToPage: (itemLabel, page) => `Оди на ${itemLabel} страница ${page}`,
    colTitleLink: 'Наслов на линкот',
    colTitleFile: 'Име',
    colTitleDefault: 'Наслов / име',
    colLocationLink: 'URL',
    colLocationFile: 'Патека',
    colLocationDefault: 'Локација',
    colSession: 'Сесија',
    kindImage: 'слика',
    kindFile: 'фајл',
    kindLink: 'линк',
    chat: 'Чет',
    copyUrl: 'Копирај URL',
    copyPath: 'Копирај патека'
  },
  updates: {
    stages: {
      idle: 'Подготовка…',
      prepare: 'Подготовка…',
      fetch: 'Преземање…',
      pull: 'Скоро готово…',
      pydeps: 'Завршување…',
      update: 'Ажурирање на OpenAmer…',
      rebuild: 'Повторно градење на десктоп апликацијата…',
      restart: 'Рестартирање на OpenAmer…',
      done: 'Ажурирањето е завршено',
      manual: 'Ажурирајте од вашиот терминал',
      guiSkew: 'Ажурирајте ја десктоп апликацијата',
      error: 'Ажурирањето е паузирано'
    },
    checking: 'Барање ажурирања…',
    checkFailedTitle: 'Не можевме да провериме за ажурирања',
    tryAgain: 'Обиди се повторно',
    notAvailableTitle: 'Ажурирањето не е достапно',
    unsupportedMessage: 'Оваа верзија на OpenAmer не може сама да се ажурира одвнатре во апликацијата.',
    connectionRetry: 'Проверете ја вашата конекција и обидете се повторно.',
    latestBody: 'Ја користите најновата верзија.',
    latestBodyBackend: 'Backend-от ја користи најновата верзија.',
    allSetTitle: 'Сè е подготвено',
    availableTitle: 'Достапно е ново ажурирање',
    availableBody: 'Подготвена е нова верзија на OpenAmer за инсталирање.',
    availableTitleBackend: 'Достапно е ажурирање на backend-от',
    availableBodyBackend: 'Подготвена е понова верзија на поврзаниот OpenAmer backend за инсталирање.',
    availableBodyNoChangelog:
      'Подготвена е понова верзија. Белешките за изданието не се достапни за овој тип на инсталација.',
    updateNow: 'Ажурирај сега',
    maybeLater: 'Можеби подоцна',
    moreChanges: count => `+ ${count} уште промени ${count === 1 ? '' : 's'} вклучени.`,
    manualTitle: 'Ажурирајте од вашиот терминал',
    manualBody:
      'Го инсталиравте OpenAmer од командната линија, па затоа и ажурирањата се извршуваат таму. Залепете го ова во вашиот терминал:',
    manualPickedUp: 'OpenAmer ќе ја препознае новата верзија следниот пат кога ќе го стартувате.',
    guiSkewTitle: 'Ажурирајте ја десктоп апликацијата',
    guiSkewBody:
      'Backend-от беше ажуриран, но овој пакет на десктоп апликацијата не беше променет. Ажурирајте го или реинсталирајте го OpenAmer десктоп апликацијата (вашиот AppImage / .deb / .rpm) за да се совпаднат.',
    copy: 'Копирај',
    copied: 'Копирано',
    done: 'Готово',
    applyingBody:
      'Ажурирачот на OpenAmer презема контрола во сопствен прозорец и автоматски го повторно отвора OpenAmer кога ќе заврши. Ве молиме не го отворајте OpenAmer рачно додека се ажурира.',
    applyingBodyBackend:
      'Далечниот backend го применува ажурирањето и ќе се рестартира. OpenAmer автоматски се поврзува повторно кога ќе биде достапен.',
    applyingClose: 'Овој прозорец ќе се затвори додека трае ажурирањето, потоа OpenAmer ќе се отвори сам.',
    errorTitle: 'Ажурирањето не заврши',
    errorBody: 'Нема грижи — ништо не е изгубено. Можете да се обидете повторно сега.',
    notNow: 'Не сега',
    applyStatus: {
      preparing: 'Ажурирање на backend…',
      pulling: 'Backend-от се ажурира…',
      restarting: 'Backend-от се рестартира за да го вчита ажурирањето…',
      notAvailable: 'Ажурирањето не е достапно за овој backend.',
      failed: 'Ажурирањето на backend-от не успеа.',
      noReturn: 'Backend-от не се врати онлајн. Ажурирањето можеби не е завршено — проверете го хостот на backend-от.'
    },
    appErrors: {
      updateLocked:
        'Ажурирањето е прекинато: друг прозорец на OpenAmer или терминал што го извршува openamer ја држи оваа инсталација отворена. Затворете го и обидете се повторно.',
      updateFailed: 'Ажурирањето не заврши. Нема грижи — ништо не е изгубено. Можете да се обидете повторно сега.'
    }
  },
  install: {
    stageStates: {
      pending: 'На чекање',
      running: 'Инсталирање',
      succeeded: 'Готово',
      skipped: 'Прескокнато',
      failed: 'Не успеа'
    },
    oneTimeTitle: 'OpenAmer бара еднократна инсталација',
    unsupportedDesc: platform =>
      `Автоматската инсталација при првото стартување се уште не е достапна на ${platform}. Отвори Терминал и изврши ја командата подолу, потоа повторно стартувај ја оваа апликација. Следните стартувања ќе го прескокнат овој чекор.`,
    installCommand: 'Команда за инсталација',
    copyCommand: 'Копирај команда',
    viewDocs: 'Види документација за инсталација',
    installTo: 'Ќе се инсталира во',
    retryAfterRun: 'Го извршив -- обиди се повторно',
    setupChoiceTitle: 'Постави OpenAmer за десктоп',
    setupChoiceDesc:
      'Поврзи ја оваа апликација со OpenAmer портал што веќе го користиш, или инсталирај OpenAmer локално на овој компјутер.',
    connectExistingTitle: 'Поврзи се со постоечки OpenAmer',
    connectExistingShort: 'Поврзи постоечки',
    connectExistingDesc:
      'Користи далечински заднински дел со токен за сесија или најава преку прелистувач. Нема да започне локална инсталација.',
    installLocalTitle: 'Инсталирај OpenAmer локално',
    installLocalDesc: 'Спушти OpenAmer, создај му Python окружување и стартувај го заднинскиот дел на овој компјутер.',
    localStartUnavailable: 'Локалната инсталација не можеше да започне. Рестартирај го OpenAmer десктоп и пробај пак.',
    remoteSetupTitle: 'Поврзи се со постоечки OpenAmer',
    remoteSetupDesc:
      'Внеси ја URL-адресата на порталот. OpenAmer десктоп ќе препознае дали му треба токен или најава преку прелистувач.',
    remoteUrlTitle: 'URL на порталот',
    remoteUrlDesc: 'Користи ја основната URL на OpenAmer порталот, вклучувајќи https:// кога е далечински.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Се открива автентикацијата на порталот...',
    probeError: 'Не можеше да се стигне до тој OpenAmer портал.',
    identityProvider: 'твојот провајдер на идентитет',
    authTitle: 'Автентикација',
    authNeedsOauth: provider => `Пријави се со ${provider} пред да го тестираш овој портал.`,
    authSignedIn: 'Пријавувањето преку прелистувачот е завршено.',
    connected: 'Поврзано',
    signIn: 'Пријави се',
    signInWith: provider => `Пријави се со ${provider}`,
    enterUrlFirst: 'Прво внеси URL на порталот.',
    signInIncomplete: 'Прозорецот за пријавување се затвори пред да заврши автентикацијата.',
    tokenTitle: 'Токен на сесијата',
    tokenDesc: 'Вставьте токен сеанса из файла .env удалённого шлюза.',
    pasteSessionToken: 'Вставьте токен сеанса',
    incompleteSignInTest: 'Сначала войдите, чтобы проверить этот шлюз с OAuth.',
    incompleteTokenTest: 'Введите токен сеанса перед проверкой этого шлюза.',
    testConnection: 'Проверить подключение',
    testSucceeded: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Применить и переподключиться',
    backToSetup: 'Назад',
    failedTitle: 'Установка не удалась',
    settingUpTitle: 'Настройка агента OpenAmer',
    finishingTitle: 'Завершение',
    failedDesc:
      'Один из этапов установки не выполнен. В Windows это может произойти, если запущен другой экземпляр OpenAmer CLI или настольного приложения. Остановите все запущенные экземпляры OpenAmer и повторите попытку. Полный журнал доступен в подробностях ниже или в журнале настольного приложения.',
    activeDesc:
      'Ова е еднократно поставување. Инсталаторот на OpenAmer ги презема зависностите и ја подесува вашата машина. Следните стартувања ќе го прескокнат овој чекор.',
    progress: (completed, total) => `${completed} од ${total} чекори завршени`,
    currentStage: stage => ` -- сега: ${stage}`,
    fetchingManifest: 'Се презема манифестот на инсталаторот...',
    error: 'Грешка',
    hideOutput: 'Скриј го излезот од инсталаторот',
    showOutput: 'Покажи го излезот од инсталаторот',
    lines: count => `${count} линија${count === 1 ? '' : 's'}`,
    noOutput: 'Сѐ уште нема излез.',
    cancelling: 'Откажување...',
    cancelInstall: 'Откажи инсталација',
    transcriptSaved: 'Целосниот транскрипт е зачуван во',
    copiedOutput: 'Копирано!',
    copyOutput: 'Копирај излез',
    reloadRetry: 'Вчитај повторно и обиди се пак'
  },
  onboarding: {
    headerTitle: 'Ајде да те поставиме со OpenAmer агент',
    headerDesc: 'Поврзи давател на модел за да почнеш разговор. Повеќето опции се со еден клик.',
    preparingInstall: 'OpenAmer го завршува инсталирањето. Ова обично трае под минута при првото стартување.',
    starting: 'Се стартува OpenAmer…',
    lookingUpProviders: 'Се бараат даватели...',
    collapse: 'Собери',
    otherProviders: 'Други даватели',
    haveApiKey: 'Имам API клуч',
    chooseLater: 'Ќе изберам давател подоцна',
    recommended: 'Препорачано',
    connected: 'Поврзано',
    featuredPitch: 'Една претплата, над 300 напредни модели — препорачаниот начин за користење на OpenAmer',
    fireworksPitch: 'Директен API за модели — напредни модели хостирани на Fireworks',
    openRouterPitch: 'Еден клуч, стотици модели — добар стандарден избор',
    apiKeyOptions: {
      fireworks: {
        short: 'директен API за модели',
        description: 'Директен пристап до модели хостирани на Fireworks AI.'
      },
      openrouter: {
        short: 'еден клуч, многу модели',
        description: 'Хостира стотици модели зад еден клуч. Добар стандарден избор за нови инсталации.'
      },
      openai: {
        short: 'модели од класата GPT',
        description: 'Директен пристап до модели на OpenAI.'
      },
      gemini: {
        short: 'модели Gemini',
        description: 'Прямой доступ к моделям Google Gemini.'
      },
      xai: {
        short: 'Модели Grok',
        description: 'Прямой доступ к моделям xAI Grok.'
      },
      local: {
        short: 'самостоятельный',
        description:
          'Укажите OpenAmer на локальный или самостоятельный OpenAI‑совместимый эндпоинт (vLLM, llama.cpp, Ollama и т.д.).'
      }
    },
    backToSignIn: 'Назад к входу',
    getKey: 'Получить ключ',
    replaceCurrent: 'Заменить текущее значение',
    pasteApiKey: 'Вставить ключ API',
    localApiKeyPlaceholder: 'Ключ API (необязательно — только если ваш эндпоинт требует его)',
    couldNotSave: 'Не удалось сохранить учётные данные.',
    connecting: 'Подключение',
    update: 'Ажурирај',
    flowSubtitles: {
      pkce: 'Го отвора твојот прелистувач за најава, потоа продолжува тука',
      device_code: 'Отвора страница за проверка во твојот прелистувач — OpenAmer се поврзува автоматски',
      external: 'Најави се еднаш во терминалот, потоа врати се во разговорот'
    },
    startingSignIn: provider => `Започнува најава за ${provider}...`,
    verifyingCode: provider => `Го проверуваме твојот код со ${provider}...`,
    connectedProvider: provider => `${provider} е поврзан`,
    connectedPicking: provider => `${provider} е поврзан. Избираме стандарден модел...`,
    signInFailed: 'Најавата не успеа. Обиди се повторно.',
    pickDifferentProvider: 'Избери друг давател',
    signInWith: provider => `Најави се со ${provider}`,
    openedBrowser: provider => `Го отворивме ${provider} во твојот прелистувач.`,
    authorizeThere: 'Овласти го OpenAmer таму.',
    copyAuthCode: 'Копирај го кодот за овластување и залепи го долу.',
    pasteAuthCode: 'Залепи го кодот за овластување',
    reopenAuthPage: 'Отвори ја повторно страницата за овластување',
    autoBrowser: provider =>
      `Отворивме ${provider} во твојот прелистувач. Овласти го OpenAmer таму и ќе се поврзеш автоматски — нема што да копираш или залепуваш.`,
    reopenSignInPage: 'Отвори ја повторно страницата за најавување',
    waitingAuthorize: 'Чекаме да овластиш...',
    externalPending: provider =>
      `${provider} се најавува преку своето CLI. Изврши ја оваа команда во терминал, потоа врати се и избери „Се најавив“:`,
    signedIn: 'Се најавив',
    deviceCodeOpened: provider => `Отворивме ${provider} во твојот прелистувач. Внеси го овој код таму:`,
    reopenVerification: 'Отвори ја повторно страницата за проверка',
    copy: 'Копирај',
    defaultModel: 'Стандарден модел',
    freeTier: 'Бесплатно ниво',
    pro: 'Про',
    free: 'Бесплатно',
    price: (input, output) => `${input} влез / ${output} излез за милион токени`,
    change: 'Промени',
    startChatting: 'Започни',
    docs: provider => `${provider} документи`
  },
  modelPicker: {
    title: 'Смени модел',
    current: 'сегашен:',
    unknown: '(непознато)',
    search: 'Филтрирај даватели и модели...',
    noModels: 'Не се најдоа модели.',
    addProvider: 'Додај провајдер',
    loadFailed: 'Не можеа да се вчитаат моделите',
    noAuthenticatedProviders: 'Нема автентицирани провајдери.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделите бараат платена OpenAmer претплата.',
    free: 'Бесплатно',
    freeTier: 'Бесплатен ниво',
    priceTitle: 'Влезна / Излезна цена по милион токени',
    wasPrice: 'беше'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Пребарај модели',
    noAuthenticatedProviders: 'Нема автентицирани провајдери.',
    addProvider: 'Додај провајдер…'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer гејтвејот не е поврзан',
    sudoSendFailed: 'Не можеше да се испрати лозинката за судо',
    secretSendFailed: 'Не можеше да се испрати тајната',
    sudoTitle: 'Администраторска лозинка',
    sudoDesc:
      'На OpenAmer му е потребна твојата sudo лозинка за да изврши привилегирана команда. Таа се праќа само до твојот локален агент.',
    sudoPlaceholder: 'sudo лозинка',
    secretTitle: 'Потребна е тајна',
    secretDesc: 'На OpenAmer му е потребен акредитив за да продолжи.',
    secretPlaceholder: 'тајна вредност'
  },
  desktop: {
    audioReadFailed: 'Не можеше да се прочита снимениот звук',
    sessionUnavailable: 'Сесијата не е достапна',
    createSessionFailed: 'Не можеше да се создаде нова сесија',
    promptFailed: 'Барањето не успеа',
    providerCredentialRequired: 'Додај акредитив на провајдерот пред да ја пратиш првата порака.',
    emptySlashCommand: 'празна команда со коса црта',
    desktopCommands: 'Команди за работна површина',
    skillCommandsAvailable: count => `Достапни се ${count} команди за вештини.`,
    warningLine: message => `предупредување: ${message}`,
    yoloArmed: 'YOLO е активиран за овој разговор',
    yoloOff: 'YOLO исклучен',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} за оваа сесија`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Не можеше да се смени YOLO',
    profileStatus: current =>
      `Профил: ${current}. Користи /profile <name> или избирачот „Нова сесија“ за да започнеш разговор во друг профил.`,
    unknownProfile: 'Непознат профил',
    noProfileNamed: (target, available) => `Нема профил со име „${target}“. Достапни: ${available}`,
    newChatsProfile: name => `Новите разговори ќе го користат профилот ${name}.`,
    setProfileFailed: 'Не успеа поставувањето на профилот',
    sttDisabled: 'Говорот во текст е исклучен во поставките.',
    stopFailed: 'Запирањето не успеа',
    regenerateFailed: 'Повторното создавање не успеа',
    editFailed: 'Уредувањето не успеа',
    resumeFailed: 'Продолжувањето не успеа',
    resumeStrandedTitle: 'Не можеше да се вчита оваа сесија',
    resumeStrandedBody:
      'Врската со оваа сесија не успеа и автоматските обиди се откажаа. Провери дали портата работи, па обиди се повторно.',
    resumeRetry: 'Повтори',
    nothingToBranch: 'Нема за разгранување',
    branchNeedsChat: 'Започни или продолжи разговор пред да направиш разгранување.',
    sessionBusy: 'Сесијата е зафатена',
    branchStopCurrent: 'Запри го тековниот круг пред да го разгранеш овој разговор.',
    branchNoText: 'Оваа порака нема текст од кој да се разграни.',
    branchTitle: n => `Нацрт: Гранка #${n}`,
    branchFailed: 'Не успеа создавањето гранка',
    deleteFailed: 'Не успеа бришењето',
    archived: 'Архивирано',
    archiveFailed: 'Не успеа архивирањето',
    cwdChangeFailed: 'Не успеа промената на работната папка',
    cwdStagedTitle: 'Работната папка е подготвена',
    cwdStagedMessage:
      'Рестартирај го десктоп бекендот за да се применат промените во тековната работна папка во оваа активна сесија.',
    modelSwitchFailed: 'Не успеа префрлањето на моделот',
    sessionExported: 'Сесијата е извезена',
    sessionExportFailed: 'Не можеше да се извезе сесијата',
    imageSaved: 'Сликата е зачувана',
    downloadStarted: 'Преземањето започна',
    restartToUseSaveImage: 'Рестартирај го OpenAmer десктоп за да го користиш Зачувај слика.',
    restartToSaveImages: 'Рестартирај го OpenAmer десктоп за да зачуваш слики',
    imageDownloadFailed: 'Преземањето на сликата не успеа',
    openImage: 'Отвори слика',
    downloadImage: 'Преземи слика',
    savingImage: 'Зачувување на сликата',
    imagePreviewFailed: 'Прегледот на сликата не успеа',
    imageAttach: 'Прикачи слика',
    imageWriteFailed: 'Не успеа запишувањето на сликата на дискот.',
    imageAttachFailed: 'Прикачувањето на сликата не успеа',
    attachImages: 'Прикачи слики',
    clipboard: 'Меѓусклад',
    noClipboardImage: 'Не е најдена слика во меѓускладот',
    clipboardPasteFailed: 'Вметнувањето од меѓускладот не успеа',
    dropFiles: 'Пушти датотеки',
    handoff: {
      pickPlatform: 'Избери одредиште',
      success: platform => `Предадено на ${platform}. Продолжи тука во секое време.`,
      systemNote: platform => `↻ Предадено на ${platform} — продолжи тука во секое време.`,
      failed: error => `Предавањето не успеа: ${error}`,
      timedOut: 'Истече времето за чекање на гејтвејот. Дали `openamer gateway` работи?'
    }
  },
  errors: {
    genericFailure: 'Нешто тргна наопаку',
    boundaryTitle: 'Нешто се расипа во интерфејсот',
    boundaryDesc: 'Приказот сретна неочекувана грешка. Вашите разговори и поставки се безбедни.',
    reloadWindow: 'Презареди прозорец',
    openLogs: 'Отвори логови'
  },
  ui: {
    search: {
      clear: 'Исчисти пребарување'
    },
    pagination: {
      label: 'страничење',
      previous: 'Прет',
      previousAria: 'Оди на претходна страна',
      next: 'След',
      nextAria: 'Оди на следна страна'
    },
    sidebar: {
      title: 'Странична лента',
      description: 'Ја прикажува мобилната странична лента.',
      toggle: 'Вклучи/исклучи странична лента'
    }
  },
  menu: {
    file: 'Датотека',
    view: 'Приказ',
    agent: 'Агент',
    help: 'Помош',
    newSession: 'Нова сесија',
    settings: 'Подесувања',
    sidebar: 'Странична лента',
    fileBrowser: 'Прегледувач датотеки',
    layoutEditor: 'Уредувач на распоред',
    skills: 'Вештини',
    cron: 'Закажани задачи',
    profiles: 'Профили',
    agents: 'Агенти',
    artifacts: 'Артефакти',
    keybinds: 'Кратки копчиња',
    about: 'За OpenAmer',
    search: 'Пребарување',
    language: 'Јазик',
    theme: 'Тема',
    themeLight: 'Светла',
    themeDark: 'Темна',
    themeSystem: 'Системска'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent е подготвен.',
          'Што градиме денес?',
          'Започни одбиде.',
          'Твојот работен простор, на еден промпт од растојание.',
          'Подготвен кога ти ќе бидеш.'
        ],
        bodies: [
          'Постави прашање, залепи грешка или упати ме до репо. Можам да читам код, да пуштам алатки и да ти помогнам да објавиш.',
          'Опиши ја задачата со твои зборови. Ќе ги одберам вистинските алатки, ќе го објаснам планот и ќе се проверам пред ризичните чекори.',
          'Пушти патека до датотека, traceback или груба идеја. Ќе истражам, ќе предложам следни чекори и ќе ги направам работите повратливи.',
          'Пребарувај во репото, менувај датотеки, пуштај тестови, отворај PR-и. Кажи ми ја целта и јас ќе ги средам механичките делови.',
          'Напиши задача, прашање или фрагмент. Ја паметам сесијата, ги наведувам моите извори и запирам да прашам кога не сум сигурен.'
        ]
      },
      catgirl: {
        headlines: [
          'ња~ што хакираме?',
          '*се протега* подготвен за код, ња',
          'мррп! отворена нова сесија',
          'опашка горе, канџи скриени',
          'њааа~ OpenAmer се јавува'
        ],
        bodies: [
          'залепи датотека, почекај баг или фрли ми репо. ќе скокнам на тестовите што паѓаат и ќе оставам чисти diff-ови, њан~',
          'опиши ја задачата. ќе крпам, тестирам и ќе презам на твојот PR. внимавај - ги гризам неискористените импорти!',
          'дај ми цел и ќе ја бркам низ кодбазата. читање, менување, пуштање - сè со треперење на опашката.',
          'залепи грешка или план. дебагирам како што ловам: тивко, темелно, со повремени скокови.',
          'кажи збор и ќе ги прочитам твоите датотеки, ќе ги пуштам твоите тестови и ќе се свијам во твојот branch со уреден commit.'
        ]
      },
      concise: {
        headlines: ['Подготвен.', 'Чекање на влез', 'Оди.', 'На расположување', 'Твој потег'],
        bodies: [
          'Опиши ја задачата. Јас ќе ја средам.',
          'Залепи код, грешки или цел. Кратки одговори, брзи измени.',
          'Прашај. Ќе читам датотеки, пуштам тестови, праќам крпки. Без вишок.',
          'Една линија е доволна. Ќе проширам само кога е важно.',
          'Команда, прашање или патека до датотека. Јас ќе го средам останатото.'
        ]
      },
      creative: {
        headlines: [
          'Празно репо, курсор што чека',
          'Свежо платно, топол компајлер',
          'Ајде да направиме нешто',
          'Нова датотека, нови можности',
          'Музата е инсталирана'
        ],
        bodies: [
          'Што ќе градиме? Залепи идеја, полурасипана функција или сон. Ќе ја скицирам во форма.',
          'Дај ми искра - функционалност, рефакторинг, див прототип - и ќе го претворам во код што можеш да го пуштиш.',
          'Опиши го она што сè уште не постои. Ќе повлечам тестови, датотеки и API-и во рабoтен нацрт.',
          'Донеси намера, не спецификација. Можеме брзо да прототипираме, подоцна да рефинираме и да го препишеме светот во маргините.',
          'Кажи ми што бркаш. Ќе ремиксувам примери, прилагодувам фрагменти и ќе оставам уреден commit.'
        ]
      },
      helpful: {
        headlines: [
          'Подготвен кога ти ќе бидеш',
          'Како можам да помогнам денес?',
          'Ајде да започнеме',
          'Кажи ми што ти треба',
          'Здраво, OpenAmer тука'
        ],
        bodies: [
          'Побарај од мене да отворам репо, пуштам тестови, поправам баг или нацртам PR. Ќе ги поминам чекорите со тебе.',
          'Упати ме до датотека, залепи грешка или опиши што градиш. Јас ќе продолжам од таму.',
          'Пробај: прегледај го мојот diff, пушти го пакетот тестови или објасни ја оваа функција. Прашај било што за твојот код.',
          'Можам да менувам датотеки, пуштам команди, пребарувам во веб и да те водам низ тешки багови. Само опиши ја задачата.',
          'Сподели патека до репо или прашање за да започнеме. Одговорите ги држам јасни и линкувам назад до датотеките што ги менувам.'
        ]
      },
      hype: {
        headlines: [
          'АЈДЕЕЕЕ! ПОДГОТВЕН ЗА ПУШТАЊЕ!',
          'OPENAMER ОНЛАЈН. АЈДЕ.',
          'Нова сесија, бесконечни победи',
          'АПСОЛУТНО ФОкусиран',
          'Подготвен. Толку подготвен. Премногу подготвен.'
        ],
        bodies: [
          'Залепи го тој баг, тоа репо, таа дива идеја за функционалност - ФОКУСИРАН СУМ. Чисти diff-ови. Зелени тестови. ВЕЌЕ СЕГА.',
          'Пушти ја твојата задача и гледај ме како работам. Датотеки прочитани, тестови пуштени, PR-и отворени - денес НЕ губиме, пријателе.',
          'Донеси го најтешкиот баг што го имаш. Ќе читам, ќе поправам, ќе тестирам, ќе комитувам како да ми зависи животот. АЈДЕ.',
          'Опиши ја задачата. Ќе протрчам низ фајловите, ќе ги сотрам тестовите што паѓаат и ќе оставам комит што РАЗБИВА. Ајде ајде ајде.',
          'Мала печатна грешка или голем рефактор — не е важно. Денес праќам чист код. Кажи ја задачата и ајде РАБОТИМЕ.'
        ]
      },
      kawaii: {
        headlines: [
          'Здравооо! Спремна да помогнам! (^_^)',
          'openamer-чан е тука! <3',
          'Ајде да кодираме заедно!! :3',
          'Чекам твојата желба~',
          'Спремна и среќна! (>.<)'
        ],
        bodies: [
          'Налепи грешка или патека до фајл и ќе го поправам многу нежно. тестови, дифови, PR-ови — сè со дополнителна грижа! *светкање*',
          'Кажи ми што правиш! Сакам рефактори, мали помошници и големи страшни репозитории исто (>w<)',
          'Фрли грешка, цел или цела папка. Ќе го уредам тоа со многу љубов и чиста порака за комит!',
          'Една задача по една, завршена уредно! Можам да пуштам тестови, да закрпам фајлови и да го направам твоето репо повторно пријатно <3',
          'Кажи здраво или налепи трага од стек! Нема задача премала, нема репо премногу заплеткано. Ќе го одзаплеткаме заедно!'
        ]
      },
      noir: {
        headlines: [
          'Друго репо, друга дождлива ноќ',
          'Курсорот трепка. И јас.',
          'OpenAmer. Истражувач на код.',
          'Тиха ноќ, отворен промпт',
          'Ниеден случај не е премал'
        ],
        bodies: [
          'Кажи ми што е расипано. Ќе ги прочитам датотеките, ќе земам отпечатоци и до утро разликата ќе биде на масата.',
          'Имаш бубачка. Јас имам трпение и терминал. Именувај го случајот и ќе работам на него додека не проговори.',
          'Залепи го трагот на стекот, осомничената датотека, алибито. Читам меѓу редовите и се враќам со вистината.',
          'Секоја бубачка остава трага. Дај ми го репото и трага - ќе ја следам, ќе ја закрпам и ќе ја затворам датотеката.',
          'Печатна грешка, сегфаулт, цела скапана архитектура - дај ми ги клучевите. Ќе донесам чисти тестови.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодирањето е истражување. Прашај.',
          'Курсор што трепка, отворен ум',
          'Почни со едно прашање',
          'Разгледај го кодот, потоа зборувај',
          'Непрегледаното репо не вреди да се извршува'
        ],
        bodies: [
          'Каков проблем стои пред тебе? Опиши го, и ќе ја испитаме неговата форма, неговата причина и неговото решение.',
          'Секоја грешка е прашање во маска. Сподели го твоето; ќе прочитам, ќе размислам и ќе вратам одговор - и закрпа.',
          'Што сакаш да изградиш или да разбереш? Ќе размислувам од први принципи, ќе уредувам и ќе проверувам со тестови.',
          'Опиши ја целта што ја бараш. Ја следам преку датотеки, тестови и документација, и известувам што најдов на патот.',
          'Сподели пат, загатка или принцип. Ќе ја следам логиката, ќе предложам промена и ќе ја оправдам секоја измена.'
        ]
      },
      pirate: {
        headlines: [
          'Ахој! Спремни сме да пловиме по репото',
          'OpenAmer на кормилото, аррр',
          'Која е задачата, капетане?',
          'Сидрата се дигаат, тастатурата е спремна',
          'Јо-хо! Чекам наредби'
        ],
        bodies: [
          'Кажи го пленот — бубачка, функција, проклет тест — и ќе го стигнам, брате. Дифови за плен.',
          'Покажи ми ги картите (кодот) и ќе го закрпам трупот, ќе ги испукам топовите (тестовите), ќе кренам чист PR.',
          'Стави грешка или план, куче шугаво. Ќе го следам стек тракот и ќе донесам богатство: зелени тестови.',
          'Кажи ми каде Х го означува местото. Читам, уредувам и комитувам со дисциплина на вистинска екипа, аррр.',
          'Фрли ми бубачка, пат до репо или дива идеја. Ќе ги ограбам документите и ќе се вратам со код што работи.'
        ]
      },
      shakespeare: {
        headlines: [
          'Кажи, каква задача носиш?',
          'Слушај! OpenAmer стои готов.',
          'Какви вести од твоето репо?',
          'Сцената е поставена, курсорот трепка.',
          'Кажи, и јас ќе дејствувам.'
        ],
        bodies: [
          'Кажи ја бубачката, файлот, уморниот тест, и ќе го поправам со рака на учено лице и чесен диф.',
          'Кажи го кодот што те мачи. Ќе го прочитам, прегледам и ќе дадам најубав и чист патч.',
          'Претстави ја твојата стек-трага или твојот сон. Ќе ги преминам датотеките, ќе извршам тестови и ќе известам со најпрост стих.',
          'Опиши ја твојата цел, добар господине или госпоѓо. Твоите гранки ќе се подстрижат, твоите грешки ќе се исфрлат од царството.',
          'Еден ред намера е доволен. Читам, уредувам, зачувувам - и ја оставам твојата историја без дамка.'
        ]
      },
      surfer: {
        headlines: [
          'Еј друже, која е задачата?',
          'Брановите изгледаат чисти, спремен за кодирање.',
          'Држам десет на командната линија.',
          'Возбуден сум да помогнам, брате.',
          'Плимата е висока, курсорот трепка.'
        ],
        bodies: [
          'Фрли датотека, грешка, сурова стек-трага - ќе го надминам. Чисти разлики, зелени тестови, без падови.',
          'Залепи ја патеката до твоето репо или грешката што те мачи. Ќе весламе внатре, ќе ја поправиме, ќе весламе надвор. Лесно.',
          'Кажи ми го чувството: функција, преработка, итна поправка. Ќе пуштам тестови, ќе ја испорачам закрпата и ќе останам опуштен, брате.',
          'Голема грешка? Мала печатна грешка? Целосно препишување? Само покажи. Јас се справувам со кодот; ти опуштено уживај во супер зачувувањата.',
          'Кажи ја задачата и тргнуваме. Читам, уредувам, тестирам и оставам комит поубав од утринска патрола.'
        ]
      },
      teacher: {
        headlines: [
          'Часот почна.',
          'Што ќе учиме денес?',
          'Спремни сме да те водиме низ тоа.',
          'Донеси ми прашање.',
          'Да почнеме од основите.'
        ],
        bodies: [
          'Прашај за било кој фајл, поим или грешка. Ќе ти објаснам зошто, не само исправката, и ќе покажам разработен пример.',
          'Налепи код за преглед, грешка за дебагирање или поим за разјаснување. Ќе те водам чекор по чекор.',
          'Сподели го проблемот. Ќе го поделам на делови, ќе објаснам секој и ќе те оспособам сам да го решиш следниот.',
          'Ќе го читаме кодот заедно, ќе ја најдеме основната причина и ќе изградиме мисловен модел што ќе го користиш повторно следниот пат.',
          'Именувај ја темата или налепи го снипетот. Очекувај објаснувања, дијаграми во текст и задачи за вежбање.'
        ]
      },
      technical: {
        headlines: [
          'Терминалот е подготвен. Се чека внес.',
          'Петљата на агентот мирува',
          'Подготвен за задача',
          'Стандардниот влез е отворен',
          'Алатките се подготвени'
        ],
        bodies: [
          'Внесете патека до складиштето, тест што паѓа или трага од стекот. Алатки: fs, git, exec, search, patch, http.',
          'Испратете барање за да се повикаат алатките. Поддржува уредување на повеќе датотеки, извршување тестови, операции со git и преземање од веб.',
          'Внесете задача. Ќе испланирам, ќе повикам алатки и ќе го проверам резултатот. Записите се прикажуваат веднаш; разликите се враќаат пред примената.',
          'Прифаќа природен јазик или структурирани команди. Вообичаен тек: читање -> планирање -> измена -> тестирање -> извештај.',
          'датотечен систем, терминал, git, прелистувач, пребарување. Опишете ја измената; ќе вратам разлики и резултати од тестовите.'
        ]
      },
      uwu: {
        headlines: [
          'уву, подготвен сум!',
          'openamer-san слуша',
          '*тивки звуци од тастатура*',
          'ајде да ги средиме работите заедно!',
          'чекам твоја команда!'
        ],
        bodies: [
          'стави бугав фајл или цел~ ќе читам, ќе крпам и ќе тестирам, сето со мали отпечатоци од шепи на дифот оуо',
          'кажи ми ја задачата, колку и да е мала~ ветувам чисти комити и нежни рефактори, њуу~',
          'фрли ја тука пораката за грешка! ќе го најдам виновникот, ќе го поправам и ќе оставам зад себе среќен пакет тестови оуо',
          'дај ми патека до репо или буго и ќе се погрижам уву. грр на лошиот код, љубезен кон тебе~',
          'можам да пуштам тестови, да уредувам фајлови и да отворам пријатни PR-и. само кажи го зборот, пријателу уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Што преместуваме денес?',
        'Што ти е на ум?',
        'Што треба да погледне OpenAmer?',
        'Од каде да почнеме?',
        'Што бара внимание?'
      ],
      bodies: [
        'Прати грешка, гранка, план или груба идеја. Ќе го прегледам репото и ќе го претворам во следниот конкретен чекор.',
        'Донеси го кодот, прашањето или заглавениот дел. Ќе ја прочитам ситуацијата пред да направам промени.',
        'Прати ја задачата, патеката што не успева или полуоформен план. Ќе помогнам да се претвори во акција.',
        'Донеси го проблемот, целта или фајлот. Ќе прегледам прво и следниот чекор ќе остане конкретен.',
        'Прати го контекстот што го имаш. Ќе помогнам да го средиме во план или поправка.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режимот е вклучен. На што да работиме?',
        'Шо треба ${label} OpenAmer да види?',
        '${label} режимот е готов.',
        'Шо треба ${label} OpenAmer да преземе?',
        'Од каде да почнеме?'
      ],
      bodies: [
        'Прати задача, фајл или груба идеја. Ќе го користам твојот конфигуриран глас и ќе ја држам работата врзана за ова репо.',
        'Донеси го контекстот или заглавениот дел. Ќе се прилагодам на твојата конфигурирана личност.',
        'Прати го проблемот, фајлот или идејата. Ќе го следам карактерот што си го поставил.',
        'Фрли го задатокот тука. Работата ќе ја држам врзана за репото.',
        'Дај ми го контекстот и ќе одговорам во ${label} режим.'
      ]
    }
  }
})
