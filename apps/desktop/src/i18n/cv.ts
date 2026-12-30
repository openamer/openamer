import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// cv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const cv = defineLocale({
  commandCenter: {
    branches: 'Ветвӑсем',
    commands: 'Командасем',
    commandCenter: 'Команда центры',
    appearance: 'Кӑҫнаҫӗ',
    settings: 'Настройкӑсем',
    changeTheme: 'Тема улӑштар',
    changeColorMode: 'Тӗсӗн режимӗн улӑштар…',
    pets: {
      title: 'Пӗтӗсем',
      placeholder: 'Пӗтӗсене шӑхӑш…',
      loading: 'Галерейӗ кӑнакланать…',
      error: 'Галерейӗна пӗчӗкӗн карӑшмар.',
      staleBackend: 'Пӗтӗсене усӑ курма OpenAmer-не рестартла — сервер ку хӑшлӑ тӗрнӗ.',
      empty: 'Ирӗк пӗтӗ ҫук.',
      turnOff: 'Сӳнӗр',
      turnOn: 'Ҫӑлт',
      installed: 'Установленӑ',
      generatedTag: 'Проектланӑ',
      adoptFailed: 'Ӗ пӗтӗне илӗрме марӑ.',
      toggleFailed: 'Пӗтӗшӗн тӗрӗвӗне улӑштариччи марӑ.',
      noneAvailable: 'Пӗтӗсем ҫук — установирма пӗрӗнче ҫирӗк.'
    },
    generatePet: {
      title: 'Пӗтӗ тӗрт',
      placeholder: 'Пӗтӗне ӗнертӗр…',
      promptHint: 'Ӗнерӗвӗне ҫырӑ, тӗрт вариант тӗртме Enter тӗттӗр.',
      readyHint: 'Ӗнерӗвӗрен тӗрт вариант тӗртме Enter тӗттӗр.',
      generate: 'Тӗрт',
      generating: 'Кӑналать…',
      retry: 'Тепре тавӑр',
      hatch: 'Вылут',
      spawning: 'Ҫӑлать…',
      hatching: 'Пӗтӗӗ вылтарать…',
      hatchingSub: 'Живӗ кӑнакланать…',
      hatched: 'Вылӗ!',
      hatchComposing: 'Җиӗн кӗвӗт…',
      hatchSaving: 'Тӗр кӗнче…',
      namePlaceholder: 'Пӗтӗӗн ячӗлӗ',
      staleBackend: 'Пӗтӗсем тӗртме OpenAmer обновит.',
      backgroundHint: 'Ӗне тӗкӗрӗр — OpenAmer хӑш тӗртӗсен мӗнсилем пӗлӗр.',
      slowProviderHint: 'Һӑш нӗр пӗррем хӑш пӗлӗр',
      remix: 'Ҡӑлӑкла',
      remixConfirmTitle: 'Җиӗнне қӑллаҫла?',
      hatchRow: (_state, done, total) => `Кадр ${done} ${total}-инчен…`,
      remixConfirmBody: 'Бу янгӑ черткесем пулӑттарат, булӑр уйӑн савӑнтарар. Вунӑр вире минут пултарар.',
      genericError: 'Генераци ялтарат — янгӑран уйӑр яки пӗрлешӗ уйӑр.',
      referenceImageTooLarge: 'Эзлӗ сурӑх ҫынна. 16 MB-тан кӑвак уйӑр.',
      referenceImageInvalid: 'Бу эзлӗ сурӑхнӑ окшувҫӑк. PNG, JPG, WebP яки GIF уйӑр.',
      adopt: 'Пӗрле',
      startOver: 'Янгӑран савӑн'
    },
    logSearchPlaceholder: 'Фильтровать строки журнала...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Запустить проверку',
      doctorDesc: 'Проверить установку, конфигурацию и провайдеров',
      securityAudit: 'Аудит безопасности',
      securityAuditDesc: 'Проверить конфигурацию и навыки на рискованные настройки',
      backup: 'Создать резервную копию',
      backupDesc: 'Архивировать конфигурацию, память, навыки и сеансы',
      debugShare: 'Общий доступ к отладке',
      debugShareDesc: 'Загрузить обезличенный отчёт + журналы и получить доступные ссылки (самоудаление через 6 ч)',
      debugShareRunning: 'Загрузка отчёта об отладке...',
      debugShareLinks: 'Ссылки общего доступа',
      debugShareFailed: 'Не удалось предоставить общий доступ к отладке',
      copyLink: 'Копировать ссылку',
      linkCopied: 'Ссылка скопирована',
      curator: 'Куратор навыков',
      curatorDesc: 'Фоновая проверка с архивированием устаревших навыков, созданных агентом',
      curatorPaused: 'Приостановлено',
      curatorActive: 'Активно',
      curatorDisabled: 'Отключено',
      curatorNeverRan: 'Никогда не запускалось',
      pause: 'Приостановить',
      resume: 'Продолжить',
      runNow: 'Запустить сейчас',
      memoryData: 'Данные памяти',
      memoryDataDesc: 'Встроенные файлы памяти, добавляемые в каждый сеанс',
      builtinMemory: 'встроенный',
      memoryFile: 'Память агента (MEMORY.md)',
      userFile: 'Профиль пользователя (USER.md)',
      empty: 'пусто',
      resetMemory: 'Сбросить память',
      resetUser: 'Сбросить профиль',
      resetAll: 'Сбросить всё',
      resetFailed: 'Не удалось сбросить память',
      running: 'Выполняется...',
      viewLog: 'Журнал действий',
      curatorLastRun: when => `Çын çурăt ${when}`,
      memoryProvider: name => `Актив провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} çăлтав? Бул кайта çăлкуççă.`,
      resetDone: files => `Çăлту ${files}.`,
      actionStarted: name => `${name} çурăt — лог куçак...`,
      actionFailed: name => `${name} çурăмаççĕ`
    },
    close: 'Командный центрӑр кайар',
    paletteTitle: 'Команд палитра',
    back: 'Ара',
    searchPlaceholder: 'Сессисем, видсем хӑваш туйсемӗн уйӑ',
    goTo: 'Хуй',
    goToSession: 'Сесси хуй',
    startInBranch: branch => `Янгӑ уйӑв ${branch}-ра`,
    installTheme: {
      title: 'Тема пултар…',
      pageTitle: 'Тема пултар',
      placeholder: 'VS Code Marketplace-и уйӑ...',
      loading: 'Marketplace уйӑвӑлла...',
      error: 'Marketplace-ра хӑвашса валли.',
      empty: 'Пӗрлеш темасем ҫук.',
      install: 'Пултар',
      installing: 'Пултаравӑлла...',
      installed: 'Пултарӑн',
      installs: count => `${count} пултарма`
    },
    settingsFields: 'Настройка пулӑкӗсем',
    mcpServers: 'MCP серверсем',
    archivedChats: 'Архивланган чӑвашсем',
    sections: {
      maintenance: 'Тухтав',
      sessions: 'Сессисем',
      system: 'Системе',
      usage: 'Пултаран'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резервные копии, куратор и данные памяти',
      sessions: 'Поиск и управление сессиями',
      system: 'Статус, журналы и системные действия',
      usage: 'Токены, стоимость и активность навыков во времени'
    },
    nav: {
      newChat: {
        title: 'Новая сессия',
        detail: 'Начать новую сессию'
      },
      settings: {
        title: 'Настройки',
        detail: 'Настроить рабочий стол OpenAmer'
      },
      skills: {
        title: 'Возможности',
        detail: 'Навыки, инструменты и серверы MCP'
      },
      messaging: {
        title: 'Обмен сообщениями',
        detail: 'Настроить Telegram, Slack, Discord и др.'
      },
      artifacts: {
        title: 'Артефакты',
        detail: 'Просмотр сгенерированных результатов'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панель сессий',
        detail: 'Поиск, закрепление и управление сессиями'
      },
      system: {
        title: 'Системная панель',
        detail: 'Статус шлюза, журналы, перезапуск/обновление'
      },
      usage: {
        title: 'Панель использования',
        detail: 'Токены, стоимость и активность навыков'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сессии',
    refresh: 'Обновить',
    refreshing: 'Обновление...',
    noResults: 'Совпадений не найдено.',
    pinSession: 'Закрепить сессию',
    unpinSession: 'Открепить сессию',
    exportSession: 'Экспортировать сессию',
    deleteSession: 'Удалить сессию',
    noSessions: 'Сессий пока нет.',
    gatewayRunning: 'Шлюз обмена сообщениями работает',
    gatewayStopped: 'Шлюз обмена сообщениями остановлен',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активные сессии ${count}`,
    restartGateway: 'Перезапустить шлюз',
    gatewayRestartFailed: 'Перезапуск шлюза не удался.',
    updateOpenAmer: 'Обновить OpenAmer',
    actionRunning: 'работает',
    actionDone: 'выполнено',
    actionFailed: 'ошибка',
    actionStartedWaiting: 'Действие запущено, ожидание статуса...',
    loadingStatus: 'Статус пулла...',
    recentLogs: 'Тăва логсем',
    noLogs: 'Логсем пуллăмаççĕ.',
    days: count => `${count} кун`,
    statSessions: 'Сессисем',
    statApiCalls: 'API вызовсем',
    statTokens: 'Токенсем кирĕ/çык',
    statCost: 'Такса хĕвесле',
    actualCost: cost => `фактик ${cost}`,
    loadingUsage: 'Пайдаланма пулла...',
    noUsage: period => `Çын ${period} кĕн пайдаланмаççĕ.`,
    retry: 'Янра',
    dailyTokens: 'Кунлăх токенсем',
    input: 'кирĕ',
    output: 'çык',
    noDailyActivity: 'Кунлăх активностĕççĕ.',
    topModels: 'Тăп моделисем',
    noModelUsage: 'Модели пайдаланмаççĕ.',
    topSkills: 'Тăп умлăхсем',
    noSkillActivity: 'Умлăх активностĕççĕ.',
    actions: count => `${count} действисем`,
    logFile: 'Лог файлĕ',
    logLevel: 'Пахча'
  },
  messaging: {
    search: 'Поиск систем обмена сообщениями...',
    loading: 'Загрузка платформ обмена сообщениями...',
    loadFailed: 'Не удалось загрузить платформы обмена сообщениями',
    states: {
      connected: 'Подключено',
      connecting: 'Улашма',
      disabled: 'Çаклăх',
      fatal: 'Халăх',
      gateway_stopped: 'Мессендж шлюз тухтату',
      not_configured: 'Настройка кайта',
      pending_restart: 'Каюта çурăt кайта',
      retrying: 'Янра пулмакта',
      startup_failed: 'Çурăt халăх'
    },
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Хурав стилӗ',
        help: 'пӗрремӗш, пурте е сӳнӗ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Пур Discord усӑҫине те ирӗк пар',
        help: 'Аталанӑвӗнче ҫеҫ. Чӑн пулсан, кирек кам та ирӗклӗ списоксӑр бот патне тӳрех ҫыру яма пултарать.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Тӗп канал ID',
        help: 'Бот хӑй тӗллӗн ҫырусем (cron тухӑҫӗ, асаилтерӳсем) яракан канал.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Тӗп канал ячӗ',
        help: 'Тӗп каналӑн журналсемпе статус тухӑҫӗнче кӑтартакан ячӗ.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Пур iMessage усӑҫине те ирӗк пар',
        help: 'Чӑн пулсан, BlueBubbles ирӗклӗ списокне сиктер.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Пур Mattermost усӑҫине те ирӗк пар'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Тӗп канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Пур QQ усӑҫине те ирӗк пар'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ тӗп каналӗ',
        help: 'Cron ҫиттерӗвӗ валли стандартлӑ канал е ушкӑн.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ тӗп канал ячӗ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токенӗ',
        help: "Slack приложенине вырнаҫтарнӑ хыҫҫӑн OAuth & Permissions'ран бот токенне усӑ кур.",
        placeholder: 'Slack бот токенне кӗрт'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack приложени токенӗ',
        help: 'Socket Mode валли кирлӗ приложени шайӗнчи токена усӑ кур.',
        placeholder: 'Slack приложени токенне кӗрт'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ирӗклӗ Slack усӑҫи ID-сем',
        help: 'Сӑнса панӑ. Slack усӑҫи ID-сене запятойпа уйӑр.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токенӗ'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ирӗклӗ усӑҫи ID-сем',
        help: 'Сӑнса панӑ. Mattermost усӑҫи ID-сене запятойпа уйӑр.'
      },
      MATRIX_HOMESERVER: {
        label: 'Тӗп сервер URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Кӗрмелли токен'
      },
      MATRIX_USER_ID: {
        label: 'Бот усӑҫи ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ирӗклӗ Matrix усӑҫи ID-сем',
        help: 'Сӑнса панӑ. Усӑҫи ID-сене @user:server форматра запятойпа уйӑр.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal кӗперӗн URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Ӗҫлесе тӑракан signal-cli REST кӗперӗн URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефон номерӗ',
        help: 'Номерът, регистриран във вашия signal-cli мост.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токен',
        help: '@BotFather хут бота тĕрĕт, шукки токенĕ вăраш.',
        placeholder: 'Telegram бот токенĕ вăраш'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Рушмалла Telegram пĕрлешĕ ID-сем',
        help: 'Тавтăрмалли. @userinfobot-ран комма хутла числовые ID-сем. Мун пĕрлешсĕз, хайхи кĕнеке ботан DM вăра ашалла.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Так та вăрман, ку Telegram тухтатил сетивĕсен.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Discord Developer Portal-ра приложение тĕрĕт, бот вăраш, шукки токенĕ вăраш.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Рушмалла Discord пĕрлешĕ ID-сем',
        help: 'Препоръчително. ID-та на потребители в Discord, разделени със запетая.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Разрешени потребители на Signal',
        help: 'Препоръчително. Идентификатори на Signal, разделени със запетая.'
      },
      WHATSAPP_ENABLED: {
        label: 'Активирай WhatsApp мост',
        help: 'Задава се автоматично от превключвателя по-долу. Не променяйте, освен ако не знаете, че е необходимо.'
      },
      WHATSAPP_MODE: {
        label: 'Режим на моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Разрешени потребители на WhatsApp',
        help: 'Препоръчително. Телефонни номера или WhatsApp ID-та, разделени със запетая.'
      }
    },
    unknown: 'Тупаç',
    hintPendingRestart: 'Шлюзи кайта çурăt статус панель păлтан, бул çынни хушармак уйна.',
    hintGatewayStopped: 'Шлюзи çурăt статус панель păлтан, улашмак уйна.',
    credentialsSet: 'Ключĕсем тăрталчĕ',
    needsSetup: 'Тухтамаш пĕрлĕ',
    gatewayStopped: 'Улаш шлюзĕ тухтатил',
    getCredentials: 'Ключĕсен пĕрле',
    openSetupGuide: 'Тухтамаш пахчавĕн улаш',
    required: 'Пĕрле',
    recommended: 'Тавтăрмалли',
    advanced: count => `Пĕррече (${count})`,
    noTokenNeeded: 'Мун платформа токен пĕрлешме. Упа тухтамаш пахчавĕн пăян, шукки вутта улаш.',
    enabled: 'Улашталли',
    disabled: 'Тухтатил',
    unsavedChanges: 'Сахланмаш пĕрречĕсем',
    saving: 'Сахлаш...',
    saveChanges: 'Пĕрречĕсен сахла',
    saved: 'Сахланталли',
    replaceValue: 'Халку вăлĕ пĕрреч',
    openDocs: 'Документсем улаш',
    clearField: key => `Чистĕр ${key}`,
    enableAria: name => `Улаштар ${name}`,
    disableAria: name => `Тухтат ${name}`,
    platformEnabled: name => `${name} улашталли`,
    platformDisabled: name => `${name} тухтатил`,
    restartToApply: 'Мун пĕрреч шлюс перезапусканчен кайта улашталла.',
    setupSaved: name => `${name} тухтамаш сахланталли`,
    restartToReconnect: 'Хуш ключĕсем шлюс перезапусканчен кайта улашталла.',
    keyCleared: key => `${key} чистĕрелли`,
    setupUpdated: name => `${name} тухтамаш пĕррелли.`,
    failedUpdate: name => `${name} пĕррету вăлли`,
    failedSave: name => `${name} сахлаш вăлли`,
    failedClear: key => `${key} чистĕрту вăлли`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'Ӗнерле…',
    editSoul: 'SOUL.md тӳлтер…',
    copySetup: 'Ӗнерлевӗ конфигураци',
    copying: 'Копирова…',
    modelLabel: 'Модель',
    skillsLabel: 'Скиллсем',
    notSet: 'Ӗнерлемӗ',
    soulDesc: 'Эси профилӗре йӗретнӗ системă ыйӗвӗ тата персона инструкцийӗсем.',
    soulOptional: 'Уйӗхӗшлӗ',
    soulPlaceholderCloned: 'Клонирован',
    soulPlaceholderEmpty: 'Пуст',
    unsavedChanges: 'Һӗнетӗ мар',
    loadingSoul: 'SOUL.md ку тат…',
    emptySoul: 'SOUL.md пуст — персона çырса…',
    saving: 'Һӗнет…',
    saveSoul: 'SOUL.md Һӗнет',
    deleteTitle: 'Профилӗ кӑлармалла?',
    deleteDescPrefix: 'Этоӗ уйӗт',
    deleteDescMid: 'тата уйӗта',
    deleteDescSuffix: 'папкӑна. Кӑна тавӗрма мар.',
    deleting: 'Кӑларӑ…',
    createDesc: 'Профилсем — тӗрт-тӗрт OpenAmer environments: тӗрт конфигураци, скиллсем тата SOUL.md.',
    nameLabel: 'Ят',
    cloneFrom: 'Клонировать хӑш',
    cloneFromNone: 'Ҫук (пусто)',
    cloneFromDesc: 'Выбранный исходный профилӗрен конфигурацине, скиллсене тата SOUL.md копировать.',
    cloneFromDefault: 'Стандарт профилӗрен клонировать',
    cloneFromDefaultDesc: 'Стандарт профилӗрӗн конфигурацине, скиллсене тата SOUL.md копировать.',
    nameRequired: 'Ят кирлӗ.',
    creating: 'Тӑрасӑ…',
    createAction: 'Профиль тӑрас',
    renameTitle: 'Профилӗ Ӗнерле',
    renameDescPrefix: 'Ӗнерлесе профиль папкӑна тата',
    renameDescSuffix: 'ичиӗрчи чиркӗ скриптсене те',
    newNameLabel: 'Ӗнер ячӗ',
    renaming: 'Ӗнерлеӗ…',
    created: 'Профиль тӑрӑ',
    renamed: 'Профиль Ӗнерле',
    deleted: 'Профиль кӑларнӑ',
    setupCopied: 'Ӗнерлевӗ команда копированӑ',
    close: 'Профильсемĕ хупӑр',
    nameHint: 'Кайӑк хĕрлĕ, цифрасем, тиресем, хĕрлĕсем. Хĕрлĕ яки цифра кайӑк пĕрлĕт.',
    title: 'Профильсем',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профильсемĕ уйӑр...',
    loading: 'Профильсем пулнӑр...',
    newProfile: 'Новый профиль',
    allProfiles: 'Tots els perfils',
    showAllProfiles: 'Mostra tots els perfils',
    switchToProfile: name => `Canvia a ${name}`,
    manageProfiles: 'Gestiona perfils…',
    actionsFor: name => `Accions per a ${name}`,
    color: 'Цăс…',
    colorFor: name => `Color per a ${name}`,
    setColor: color => `Estableix color ${color}`,
    autoColor: 'Авто',
    noProfiles: 'Encara no hi ha perfils.',
    selectPrompt: 'Selecciona un perfil per veure els seus detalls.',
    refresh: 'Actualitza perfils',
    refreshing: 'Actualitzant perfils',
    default: 'per defecte',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'entorn',
    defaultBadge: 'Per defecte',
    rename: 'Reanomena',
    soulPlaceholder: mode => `El prompt/persona del sistema per a aquest perfil.
Deixa en blanc per mantenir el ${mode} per defecte.`,
    invalidName: hint => `Nom invàlid. ${hint}`,
    soulSaved: 'SOUL.md guardat',
    failedLoad: 'Error en carregar perfils',
    failedDelete: 'Error en eliminar perfil',
    failedCopy: 'Error en copiar comanda de configuració',
    failedLoadSoul: 'Error en carregar SOUL.md',
    failedSaveSoul: 'Error en guardar SOUL.md',
    failedCreate: 'Error en crear perfil',
    failedRename: 'Error en reanomenar perfil'
  },
  cron: {
    days: {
      '0': 'Неділя',
      '1': 'Понеділок',
      '2': 'Сишнӑшӗ',
      '3': 'Тӗршӗмӗш',
      '4': 'Чӑршӗмӗш',
      '5': 'Пӗнчирӗмӗш',
      '6': 'Шӑршӗмӗш',
      '7': 'Вырсыршӗмӗш'
    },
    topOfHour: 'Хӑйӗн вара тӗпӗнче',
    newCron: 'Çӗнӗ cron',
    emptyDescNew:
      'cron вырӗнӗ тӣрлӗх ойпат. OpenAmer ӗҫлевӗсӗ ирткӗлӗ тӗртӗрӗм вара результатсене сана ҫӗрӗҫ ҫӗрӗх сирӗп пӗлӗх.',
    emptyDescSearch: 'Кӑлай тапӑҫла валли иҫ.',
    emptyTitleNew: 'Йӗлӗх тӗрӗх ӗҫлевӗ хӑш пурӗ',
    emptyTitleSearch: 'Ӑҫ тӗрри нумайса',
    last: 'Пӗршӗх:',
    next: 'Тепӗр:',
    noRuns: 'Ӗҫ тепӗр ӗҫлевӗ',
    manage: 'Ӗмӗле',
    showRuns: 'Ӗҫлевӗсӗ кӑтар',
    hideRuns: 'Ӗҫлевӗсӗне пытар',
    runHistory: 'Ӗҫлевӗсен тӗрӗхӗ',
    actionsTitle: 'Cron ӗҫлевӗсен операцийӗсем',
    resume: 'Cron-а ултат',
    pause: 'Cron-а чарӑл',
    resumeTitle: 'Ултат',
    pauseTitle: 'Чарӑл',
    triggerNow: 'Хальче пуçла',
    edit: 'Cron-а тӗрлет',
    deleteTitle: 'Cron ӗҫлевӗне кӑлар?',
    deleteDescPrefix: 'Хӑ валли кӑламак',
    deleteDescSuffix: 'тӗвӗрӗн ӗçӗтӗп. Вал ӗҫлевӗ хальче пӗтиччене чарӗна.',
    deleting: 'Кӑлар...',
    resumed: 'Cron ултатнӑ',
    paused: 'Cron чарӑлӑнӑ',
    triggered: 'Cron пуçланӑ',
    deleted: 'Cron кӑланӑ',
    created: 'Cron курӑланӑ',
    updated: 'Cron тӗрлетнӗ',
    failedLoad: 'Cron ӗҫлевӗсене юкламак кӑна',
    failedUpdate: 'Cron ӗҫлевӗне тӗрлетӗк юкламак',
    failedTrigger: 'Cron ӗҫлевӗне пуçламак юкламак',
    failedDelete: 'Cron ӗҫлевӗне кӑламак юкламак',
    close: 'Tanca cron',
    title: 'Feines programades',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cerca feines cron...',
    loading: 'Carregant feines cron...',
    states: {
      enabled: 'activat',
      scheduled: 'programat',
      running: 'en execució',
      paused: 'pausat',
      disabled: 'desactivat',
      error: 'епаллăх',
      completed: 'completat'
    },
    deliveryLabels: {
      local: "Цей комп'ютер",
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ел. пошта'
    },
    scheduleLabels: {
      daily: 'Щодня',
      weekdays: 'Будні',
      weekly: 'Щотижня',
      monthly: 'Щомісяця',
      hourly: 'Щогодини',
      'every-15-minutes': 'Кожні 15 хвилин',
      custom: 'Спеціальний'
    },
    scheduleHints: {
      daily: 'Щодня о 9:00',
      weekdays: "З понеділка по п'ятницю о 9:00",
      weekly: 'Щопонеділка о 9:00',
      monthly: 'Першого числа кожного місяця о 9:00',
      hourly: 'На початку кожної години',
      'every-15-minutes': 'Кожні 15 хвилин',
      custom: 'Синтаксис cron або природна мова'
    },
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Щодня о ${time}`,
    weekdaysAt: time => `Будні о ${time}`,
    everyDayOfWeekAt: (day, time) => `Кожен ${day} о ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Щомісяця ${dayOfMonth} числа о ${time}`,
    everyHourAt: minute => `Щогодини о :${minute}`,
    actionsFor: title => `Дії для ${title}`,
    failedSave: 'Не вдалося зберегти завдання cron',
    editTitle: 'Редагувати завдання cron',
    createTitle: 'Нове завдання cron',
    editDesc: 'Оновіть розклад, промпт або ціль доставки. Зміни застосуються під час наступного запуску.',
    createDesc:
      'Заплануйте автоматичний запуск промпту. Використовуйте синтаксис cron або природну фразу, наприклад "кожні 15 хвилин".',
    nameLabel: 'Назва',
    namePlaceholder: 'Ранковий брифінг',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Підсумуй мої непрочитані гілки Slack і надішли мені топ-5 на пошту...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Доставити в',
    deliverNeedsHomeChannel: 'спочатку встановіть домашній канал',
    modelLabel: 'Модел',
    modelDefault: 'Вайла (пулна модел)',
    customScheduleLabel: 'Хусу çинче',
    customPlaceholder: '0 9 * * * яки уйăх çинче 9 утра',
    customHint: 'Cron выражĕнче, яки фразĕсем пултарак "тут уйра" яки "уйăх çинче 9 утра".',
    optional: 'Хусу',
    promptRequired: 'Промпт пулмали.',
    promptScheduleRequired: 'Промпт хăпар çинче пулмали.',
    scheduleRequired: 'Çинче пулмали.',
    scriptOnlyEditHint: 'Вăрен скрипт (AI промпт юк). Иш ID:',
    saveChanges: 'Çинченче сахла',
    createAction: 'Cron тутар',
    tabs: {
      jobs: 'Ишлĕ',
      blueprints: 'Чертĕжĕ'
    },
    blueprints: {
      tab: 'Чертĕжĕ',
      startFrom: 'Çураш',
      custom: 'Хусу',
      subtitle: 'Хисле автоматизация',
      dialogDesc: 'Деталисем тăватăп çинчеле.',
      scheduleIt: 'Çинчеле',
      scheduling: 'Çинчеле...',
      scheduled: 'Чертĕж çинчелен',
      loading: 'Чертĕжĕсĕ кайта...',
      failedLoad: 'Чертĕжĕсĕ кайташмаш',
      emptyTitle: 'Чертĕжĕсĕ юк',
      emptyDesc: 'Ман бэкенд-ра автоматизация чертĕжĕсĕ юк.'
    },
    runOk: 'Ӑнӑҫ',
    runFailed: 'Ӑнӑҫмарӗ'
  },
  zones: {
    showHeader: 'Кăрăк кăтарт',
    hideHeader: 'Кăрăк пытар',
    minimize: 'Хăтĕрĕ',
    restore: 'Тăрăхтăр',
    closeRunningTitle: 'Ĕçлев табне хăпмалла-и?',
    closeRunningBody:
      'Çивĕ çăтмалă ĕçлевшĕн ĕ тепĕр санăн е ĕнерĕне кăнать. Табне хăпсан, вăл пытарăнать — сессия ĕçлевне сĕтĕрет, айĕнче те ĕçлевĕпе унăнса ĕçлетĕрĕ.',
    closeRunningConfirm: 'Таб хăп',
    closeOthers: 'Ытти табсене хăп',
    closeToRight: 'Справа табсене хăп',
    closeAll: 'Пур табсене хăп',
    newSessionTab: 'Çĕнĕ сессия табĕ',
    dirUp: 'Ҫук',
    dirDown: 'Айĕнче',
    dirLeft: 'Çулĕ',
    dirRight: 'Справа',
    pluginDisabledBody: 'Панельне тавăрĕнче илемĕ, Настройка → Плагинсем пайĕн çакăртăр.',
    editTitle: 'Йĕркелевсем',
    editHint: 'Йĕркелеве суйла ĕрĕ ĕр, е панельсене зонасем хушшин айĕнче тăт. Зонана тăрăхмалла уйăш.',
    reset: 'Ĕĕнерĕ',
    templates: 'Шаблонсем',
    custom: 'Хăвăртăш',
    newGridLayout: 'Çĕнĕ сетка йĕркелĕвĕ',
    saveCurrentAs: 'Хальхи йĕркеме шаблон ĕрĕнче хăтĕр',
    nameLayoutPlaceholder: 'Ҫакă йĕркелевĕне ятне…',
    zoneEditorTitle: 'Зона редакторĕ',
    editorHintPre: 'уйăшмалла тăрăх ·',
    editorHintPost: 'сĕкĕшне тĕкĕнтерĕ · зонасем хушшин айĕнче тăт тата пĕрĕш · пĕрле ĕçĕнчи кăнасене тăтса пысăкшăн',
    templateColumns: 'Юплĕсем',
    templateRows: 'Йĕрсем',
    templateGrid: 'Сетка',
    templatePriority: 'Приоритет',
    saveApply: 'Хăтĕр тата тăрăхтăр',
    notExpressible:
      'Ҫакă йĕркеме ĕçтĕнчен пĕр-ене ĕçĕнĕт (пинвил) — ытти вăйĕнче те пĕрле ичи пĕрле ĕçĕнĕм тавĕн ҫăнăх вырăн йĕк',
    split: dir => `${dir} уйăр`,
    move: dir => `${dir} куçар`,
    pluginDisabled: pluginId => `«${pluginId}» плагин сӳнтернĕ`,
    missingPane: paneId => `панель çук: ${paneId}`,
    deletePreset: name => `${name} кăларса пăрах`,
    zoneTag: index => `${index} зона`,
    mergeZones: count => `${count} зонӑна пӗрлештер`,
    customZoneName: count => `Хӑйне евӗр ${count} зонӑллӑ`,
    layoutNamePlaceholder: fallback => `Вырнаҫтару ячӗ (${fallback})`,
    zoneCount: count => `${count} зона`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессие Loading',
      showEarlier: 'Малтанхи messages кăтарт',
      loadingResponse: 'OpenAmer пайĕнне кăтарт',
      thinking: 'Шӑра',
      copy: 'Копирле',
      refresh: 'Ăнтрат',
      moreActions: 'Ĕçлевсем тата валлисем',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Паян, ${time}`,
      yesterday: time => `Ӗнер, ${time}`,
      branchNewChat: 'Ҫӗнӗ чатра туратлантар',
      dismissError: 'Йӑнӑша хуп',
      readAloudFailed: 'Сасӑпа вулама пулмарӗ',
      preparingAudio: 'Аудио хатӗрленет...',
      stopReading: 'Вуланине чар',
      readAloud: 'Сасӑпа вула',
      editMessage: 'Пӗлтерӗве улӑштар',
      expandMessage: 'Пӗлтерӗве сар',
      scrollToBottom: 'Чи аяла куҫ',
      stop: 'Чар',
      restorePrevious: 'Малтанхи тӗрӗслев пӑнчине тавӑр',
      restoreCheckpoint: 'Тӗрӗслев пӑнчине тавӑр',
      restoreFromHere: 'Сыхлав вырӑнне тавӑр — ҫак ыйтӑран каллех ӗҫлеттер',
      restoreTitle: 'Ҫак сыхлав вырӑнне таврӑнас-и?',
      restoreBody: 'Ҫак ыйтӑран кайранхи мӗнпур сӳтсе явӑва пӗтеретпӗр, ыйтӑва ҫак вырӑнтан каллех ӗҫлеттеретпӗр.',
      restoreConfirm: 'Тавӑр та каллех ӗҫлеттер',
      restoreNext: 'Ҫитес сыхлав вырӑнне тавӑр',
      goForward: 'Малалла куҫ',
      sendEdited: 'Тӳрлетнӗ пӗлтерӗве яр',
      attachingFile: 'Ҫыпӑҫтаратпӑр…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзӗ ҫыхӑнман',
      sendFailed: 'Ирӗк парас хуравне яма пулмарӗ',
      run: 'Ӗҫлеттер',
      command: 'Хушу',
      moreOptions: 'Ирӗк парас ытти мелсем',
      allowSession: 'Ку сесси валли ирӗк парас',
      alwaysAllowMenu: 'Яланах ирӗк парас…',
      jumpToApproval: 'Ирӗк памалла',
      reject: 'Йышӑнмасӑр хӑварас',
      alwaysTitle: 'Ку командӑна яланах ирӗк парас-и?',
      alwaysDescription: pattern =>
        `Ку «${pattern}» шаблона сирӗн яланхи ирӗк панӑсен спискине (~/.openamer/config.yaml) хушать. OpenAmer кунашкал командӑсемшӗн урӑх ыйтмӗ — ку сессире те, малашнехисенче те.`,
      alwaysAllow: 'Яланах ирӗк парас'
    },
    clarify: {
      notReady: 'Ӑнлантару ыйтӑвӗ халӗ хатӗр мар',
      gatewayDisconnected: 'OpenAmer шлюзӗ ҫыхӑнман',
      sendFailed: 'Ӑнлантару хуравне яма пулмарӗ',
      loadingQuestion: 'Ыйту тиенет…',
      other: 'Урӑх (хуравӑра ҫырӑр)',
      placeholder: 'Хуравӑра ҫырӑр…',
      skip: 'Сиктерсе хӑварӑр',
      skipped: 'Сиктерсе хӑварнӑ',
      continueLabel: 'Малалла',
      lateAnswer: (question, choice) => `«${question}» ҫинчен — манӑн хурав: ${choice}`,
      lateAnswerTip: 'Ку хурава хушма ҫыру пек хатӗрлӗр',
      lateAnswerHint: 'Ку ыйту тек хурав кӗтмест. Ӑна хушма ҫыру пек хатӗрлеме варианчӗсене суйлӑр.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Кода копилӗр',
      renderingImage: 'Ӳкерхӗк хатӗрленет',
      copyOutput: 'Кӑларӑма копилӗр',
      copyCommand: 'Командӑна копилес',
      copyContent: 'Ӑшлӑхне копилес',
      copyUrl: 'URL копилес',
      copyResults: 'Результатсене копилес',
      copyQuery: 'Ыйтӑва копилес',
      copyFile: 'Файла копилес',
      copyPath: 'Ҫула копилес',
      outputAlt: 'Хатӗр кӑларӑмӗ',
      rawResponse: 'Ӗҫлетмен хурав',
      copyActivity: 'Ӗҫ-хӗле копилес',
      recoveredOne: '1 ӑнӑҫсӑр утӑм хыҫҫӑн ӗҫе таврӑннӑ',
      recoveredMany: count => `${count} ӑнӑҫсӑр утӑм хыҫҫӑн ӗҫе таврӑннӑ`,
      failedOne: '1 утӑм ӑнӑҫлӑ пулмарӗ',
      failedMany: count => `${count} утӑм ӑнӑҫлӑ пулмарӗ`,
      statusRunning: 'Ӗҫлет',
      statusError: 'Йӑнӑш',
      statusRecovered: 'Тикӗсленӗ',
      statusDone: 'Пӗтернӗ',
      actions: {
        read: 'Вуланӑ',
        reading: 'Вулать',
        opened: 'Уҫнӑ',
        opening: 'Уҫать',
        failedToOpen: 'Уҫма пулмарӗ',
        searched: 'Шыранӑ',
        searching: 'Шырать',
        ran: 'Пурнӑҫланчӗ',
        running: 'Пурнӑҫланать',
        ranCode: 'Код пурнӑҫланчӗ',
        runningCode: 'Скрипт ҫырать'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Интернет'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Пурнӑҫланать ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `${action.toLowerCase()} ӗҫлет`
      },
      titles: {
        browser_click: {
          done: 'Страница элеменчӗ ҫине пуснӑ',
          pending: 'Страница элеменчӗ ҫине пусать',
          pendingAction: 'Пусать'
        },
        browser_fill: {
          done: 'Форма уйне тултарнӑ',
          pending: 'Форма уйне тултарать',
          pendingAction: 'Тултарать'
        },
        browser_navigate: {
          done: 'Страница уҫӑлчӗ',
          pending: 'Страница уҫӑлать',
          pendingAction: 'Уҫӑлать'
        },
        browser_snapshot: {
          done: 'Страницӑн сӑнӳкерчӗкне тунӑ',
          pending: 'Страницӑн сӑнӳкерчӗкне тӑвать',
          pendingAction: 'Ӳкерсе илет'
        },
        browser_take_screenshot: {
          done: 'Экран ӳкерчӗкне турӗ',
          pending: 'Экран ӳкерчӗкне тӑвать',
          pendingAction: 'Ӳкерсе илет'
        },
        browser_type: {
          done: 'Страницӑра текст ҫырчӗ',
          pending: 'Страницӑра текст ҫырать',
          pendingAction: 'Текст ҫырать'
        },
        clarify: {
          done: 'Ыйту пачӗ',
          pending: 'Ыйту парать',
          pendingAction: 'Ыйтать'
        },
        cronjob: {
          done: 'Крон ӗҫӗ',
          pending: 'Крон ӗҫӗн вӑхӑтне палӑртать',
          pendingAction: 'Вӑхӑт палӑртни'
        },
        edit_file: {
          done: 'Файла улӑштарнӑ',
          pending: 'Файла улӑштарать',
          pendingAction: 'Улӑштарать'
        },
        execute_code: {
          done: 'Кода ӗҫлеттернӗ',
          pending: 'Скрипт ҫырни',
          pendingAction: 'Скрипт ҫырни'
        },
        image_generate: {
          done: 'Ӳкерчӗк тунӑ',
          pending: 'Ӳкерчӗк тӑвать',
          pendingAction: 'Тӑвать'
        },
        list_files: {
          done: 'Файлсен списокне кӑларнӑ',
          pending: 'Файлсен списокне кӑларать',
          pendingAction: 'Списока кӑларни'
        },
        patch: {
          done: 'Файла тӳрлетнӗ',
          pending: 'Файла тӳрлетни',
          pendingAction: 'Тӳрлетни'
        },
        read_file: {
          done: 'Файла вуланӑ',
          pending: 'Файла вулани',
          pendingAction: 'Вулани'
        },
        search_files: {
          done: 'Файлсенче шыранӑ',
          pending: 'Файлсенче шырани',
          pendingAction: 'Шырани'
        },
        session_search_recall: {
          done: 'Сесси историйӗнче шыранӑ',
          pending: 'Сесси историйӗнче шырани',
          pendingAction: 'Шырать'
        },
        terminal: {
          done: 'Команда пурнӑҫланчӗ',
          pending: 'Команда пурнӑҫланать',
          pendingAction: 'Пурнӑҫланать'
        },
        todo: {
          done: 'Тумалли ӗҫсем ҫӗнетӗлчӗҫ',
          pending: 'Тумалли ӗҫсем ҫӗнетӗлеҫҫӗ',
          pendingAction: 'Ҫӗнетӗлет'
        },
        vision_analyze: {
          done: 'Ӳкерчӗк тишкерӗлчӗ',
          pending: 'Ӳкерчӗк тишкерӗлет',
          pendingAction: 'Тишкерӗлет'
        },
        web_extract: {
          done: 'Веб-страница вуланчӗ',
          pending: 'Веб-страница вуланать',
          pendingAction: 'Вулать'
        },
        web_search: {
          done: 'Интернетра шыранӑ',
          pending: 'Интернетра шырать',
          pendingAction: 'Шырать'
        },
        write_file: {
          done: 'Файла улӑштарнӑ',
          pending: 'Файла улӑштарать',
          pendingAction: 'Улӑштарать'
        }
      }
    }
  },
  fileMenu: {
    revealFileManager: 'Файл пур папкӑна уҫ',
    revealInSidebar: 'Файл йывӑҫӗнче кӑтарт',
    copyPath: 'Ҫулне копиле',
    copyRelativePath: 'Танлаштаруллӑ ҫулне копиле',
    rename: 'Ятне улӑштар…',
    delete: 'Пӗтер',
    renameTitle: 'Ятне улӑштар',
    renameLabel: 'Ҫӗнӗ ят',
    deleteBody: 'Вӑл Ҫӳп-ҫап арчине куҫарӗ — унтан тавӑрма пулать.',
    pathCopied: 'Ҫул копиленчӗ',
    revealFinder: 'Finder-та кăтарт',
    revealExplorer: 'File Explorer-та кăтарт',
    deleteTitle: name => `Smazat ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop хатӗр',
    steps: {
      connectingGateway: 'Чӗрӗ рабочӑй стол gateway ҫыхӑнтаратпӑр',
      loadingSettings: 'OpenAmer настройкӑсене тиенетпӗр',
      loadingSessions: 'Юлашки сеанссене тиенетпӗр',
      startingDesktopConnection: 'Рабочӑй стол ҫыхӑнӑвне пуҫлататпӑр',
      startingOpenAmerDesktop: 'OpenAmer Desktop пуҫлататпӑр…'
    },
    errors: {
      backgroundExited: 'OpenAmer фонри процесӗ тухрӗ.',
      backgroundExitedDuringStartup: 'OpenAmer фонри процесӗ пуҫлама чухне тухрӗ.',
      backendStopped: 'Бэкенд чарӑнчӗ',
      desktopBootFailed: 'Рабочӑй стол пуҫлани ӑнӑҫсӑр пулчӗ',
      gatewayConnectionLost: 'Gateway ҫыхӑнӑвне ҫухатрӑмӑр',
      gatewaySignInRequired: 'Gateway-ра кӗрмелле',
      ipcBridgeUnavailable: 'Рабочӑй стол IPC кӗперӗпе усӑ курма ҫук.'
    },
    failure: {
      title: 'OpenAmer пуҫланма пултараймарӗ',
      description:
        'Фонри gateway пуҫланмарӗ. Аялти тавӑрмалли утӑмсенчен пӗрне тӑрӑшӑр. Кунта нимӗн те сирӗн чатсене е настройкӑсене пӗтермест.',
      remoteTitle: 'Инҫетри gateway-ра кӗрмелле',
      remoteDescription:
        'Сирӗн инҫетри gateway сеансӗ вӗҫленнӗ. Ҫыхӑнма тепӗр хут кӗрӗр. Кунта нимӗн те сирӗн чатсене е настройкӑсене пӗтермест.',
      retry: 'Тепӗр хут',
      repairInstall: 'Установкӑна юса',
      useLocalGateway: 'Вырӑнти gateway-па усӑ кур',
      gatewaySettings: 'Gateway настройкӑсем',
      back: 'Каялла',
      openLogs: 'Логсене уҫ',
      repairHint: 'Юсав установщика тепӗр хут ярать, ҫӗнӗ машина ҫинче вӑл темиҫе минут тӑма пултарать.',
      signOutAndSignIn: 'Сеансран тух та кӗр',
      remoteFailureHint: 'Gateway настройкисенче gateway URL тата кӗрнине тӗрӗслӗр, е вырӑнти gateway ҫине куҫӑр.',
      hideRecentLogs: 'Юлашки логсене пытар',
      showRecentLogs: 'Юлашки логсене кӑтарт',
      signedInTitle: 'Кӗнӗ',
      signedInMessage: 'Инҫетри gateway-па тепӗр хут ҫыхӑнтаратпӑр…',
      signInIncompleteTitle: 'Кӗнни тулли мар',
      signInIncompleteMessage: 'Кӗнӳ чӳречи аутентификаци вӗҫленмеччен хупӑннӑ.',
      signInFailed: 'Кӗнни ӑнӑҫмарӗ',
      signInToRemoteGateway: 'Инҫетри шлюза кӗр',
      identityProvider: 'эсирӗн идентификаци провайдерӗ',
      remoteSignInHint: signInLabel =>
        `Odhlásí uloženou vzdálenou relaci prohlížeče a pak otevře ${signInLabel}. Použijte místnou bránu pro přepnutí na vestavěný backend.`,
      signInWithProvider: provider => `Přihlásit se pomocí ${provider}`
    },
    desktopBootFailedWithMessage: message => `Start plochy selhal: ${message}`
  },
  common: {
    apply: 'Пурнăçла',
    back: 'Каялла',
    save: 'Упран',
    saving: 'Упранать…',
    cancel: 'Пăрах',
    change: 'Улăштар',
    choose: 'Суйла',
    clear: 'Тасат',
    close: 'Хуп',
    collapse: 'Пĕтĕр',
    confirm: 'Çирĕплет',
    connect: 'Çыхăн',
    connecting: 'Çыхăнать…',
    continue: 'Малалла',
    copied: 'Копиленнĕ',
    copy: 'Копиле',
    copyFailed: 'Копи ăнăçмарĕ',
    delete: 'Пĕтер',
    docs: 'Документсем',
    done: 'Хатĕр',
    error: 'Йăнăш',
    expand: 'Сар',
    failed: 'Ăнăçмарĕ',
    formatJson: 'JSON форматла',
    free: 'Тӳлевсĕр',
    loading: 'Тиелет…',
    notSet: 'Лартман',
    refresh: 'Çĕнет',
    remove: 'Кăлар',
    replace: 'Вырăнне ларт',
    retry: 'Татах хăтлан',
    run: 'Пурнăçла',
    send: 'Яр',
    set: 'Ларт',
    skip: 'Сиктер',
    update: 'Çĕнет',
    on: 'Çунать',
    off: 'Сӳннĕ',
    tryHint: term => `Zkuste „${term}”`
  },
  notifications: {
    region: 'Пӗлтерӳсем',
    hide: 'Пытар',
    show: 'Кӑтарт',
    clearAll: 'Пурне те тасат',
    dismiss: 'Пӗлтерӗве пӗтер',
    details: 'Тӗплӗн',
    copyDetail: 'Тӗплӗнне копиле',
    copyDetailFailed: 'Пӗлтерӳ тӗплӗнне копилеме май килмерӗ.',
    backendOutOfDateTitle: 'Бэкенд кивӗ',
    backendOutOfDateMessage:
      'Эсирӗн OpenAmer бэкендӗ ку десктоп версинчен кивӗрех, вӑл тӗрӗс ӗҫлеме пултараймасть. Вӗсене танлаштарма ҫӗнете.',
    installMethodUnsupportedTitle: 'Установка меле килӗштермен',
    updateOpenAmer: 'OpenAmer ҫӗнете',
    updateReadyTitle: 'Ҫӗнетни хатӗр',
    seeWhatsNew: 'Ҫӗннине пӑх',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT валли ELEVENLABS_API_KEY кирлӗ.',
      elevenLabsRejectedKey: 'ElevenLabs API ключне йышӑнмарӗ (401).',
      gatewayAuthFailed: 'Шлюз аутентификацийӗ ӑнӑҫмарӗ — API_SERVER_KEY тӗрӗслӗр.',
      methodNotAllowed:
        'Десктоп бэкендӗ ҫав ыйтӑва йышӑнмарӗ (405 Меслечӗпе йышӑнман). OpenAmer Desktop тепӗр хут тапратса пӑхӑр.',
      microphonePermission: 'Микрофон ирӗкӗ панӑ мар.',
      openaiRejectedApiKey: 'OpenAI API ключне йышӑнмарӗ.',
      openaiTtsNeedsKey: 'OpenAI TTS валли VOICE_TOOLS_OPENAI_KEY е OPENAI_API_KEY кирлӗ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI zamítl klíč API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Сӑмахран тексчӗ тавӑрассине сасӑ режимӗпе усӑ курма йӗркелӗр.',
      couldNotStartSession: 'Сасӑ сессине пуҫлама май килмерӗ.',
      microphoneAccessDenied: 'Микрофона кӗме ирӗк панӑ мар.',
      microphoneConstraintsUnsupported: 'Ку хатӗр микрофон чиккисене тытса тӑраймасть.',
      microphoneFailed: 'Микрофон ӗҫлемерӗ',
      microphoneInUse: 'Микрофонпа ытти приложени усӑ курать.',
      microphonePermissionDenied: 'Микрофон ирӗкӗ панӑ мар.',
      microphoneStartFailed: 'Микрофон ҫырнине пуҫлама май килмерӗ.',
      microphoneUnsupported: 'Ку runtime микрофонпа ҫырнине тытса тӑраймасть.',
      noMicrophone: 'Микрофон тупӑнмарӗ.',
      noSpeechDetected: 'Калаҫу палӑрмарӗ',
      playbackFailed: 'Сасӑ кӑларни ӑнӑҫмарӗ',
      recordingFailed: 'Сасӑ ҫырни ӑнӑҫмарӗ',
      transcriptionFailed: 'Сасӑна текст ҫине куҫарни ӑнӑҫмарӗ',
      transcriptionUnavailable: 'Сасă куçарни халипе çук.',
      tryRecordingAgain: 'Сасă çырма татах тăрăшăр.',
      unavailable: 'Сасă çук'
    },
    native: {
      approvalTitle: 'Çирĕплетни кирлĕ',
      approveAction: 'Çирĕплет',
      rejectAction: 'Хирĕçле',
      inputTitle: 'Кĕртни кирлĕ',
      inputBody: 'OpenAmer сирĕн хуравăра кĕтет.',
      turnDoneTitle: 'OpenAmer пĕтерчĕ',
      turnDoneBody: 'Хурав хатĕр.',
      turnErrorTitle: 'Черет ăнăçмарĕ',
      backgroundDoneTitle: 'Фонри ĕç пĕтрĕ',
      backgroundFailedTitle: 'Фонри ĕç ăнăçмарĕ',
      creditsTitle: 'Кредитсем'
    },
    more: count => `${count} další ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `K dispozici ${count} nová změna${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредичĕсем пĕтрĕç',
    fallbackMessage: 'Сирĕн аккаунтри кредитсем пĕтрĕç. Малалла тăсма кредит хушăр.',
    openBilling: 'Тӳлеве уç',
    addCredits: 'Кредит хуш',
    dismiss: 'Пăрах',
    titleProvider: provider => `Nedostatek kreditů — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Çум панеле пытар',
    showSidebar: 'Çум панеле кăтарт',
    search: 'Шыра',
    searchTitle: 'Сессисем, курăмсем тата ĕçсем шыра',
    swapSidebarSides: 'Çум панель енĕсене улăштар',
    swapSidebarSidesTitle: 'Сессисемпе файл браузерĕн енĕсене улăштар',
    hideRightSidebar: 'Сылтăм çум панеле пытар',
    showRightSidebar: 'Сылтăм çум панеле кăтарт',
    muteHaptics: 'Гаптикăна чар',
    unmuteHaptics: 'Гаптикăна чарма пăрах',
    openSettings: 'Настройкăсене уç',
    openStarmap: 'Асăнăш графне уç',
    openKeybinds: 'Клавиатура кĕске çулĕсем',
    layoutEditor: 'Вырнаçу редакторĕ',
    layoutEditorTitle: 'Editor rozložení — ⌘-klik resetuje rozložení',
    minimize: 'Пĕчĕклет',
    maximize: 'Пысăклат',
    closeWindow: 'Хуп'
  },
  keybinds: {
    title: 'Клавиатура кĕске çулĕсем',
    search: 'Кĕске çулсене шыра…',
    rebind: 'Çĕнĕрен çыхăнтар',
    reset: 'Стандартла тавăр',
    resetAll: 'Пурне те тавăр',
    pressKey: 'Пĕр клавиша пус…',
    set: 'Ларт',
    categories: {
      composer: 'Композитор',
      profiles: 'Профильсем',
      session: 'Сесси',
      navigation: 'Навигаци',
      view: 'Курăм'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатура кĕске çулĕсене уç',
      'nav.commandPalette': 'Команда палитрине уç',
      'nav.commandCenter': 'Команда центрне уç',
      'nav.settings': 'Параметрсене уç',
      'nav.profiles': 'Профильсене уç',
      'nav.skills': 'Хăнăхусене уç',
      'nav.messaging': 'Хутшăнусене уç',
      'nav.artifacts': 'Артефактсене уç',
      'nav.cron': 'Планланă ĕçсене уç',
      'nav.agents': 'Агентсене уç',
      'session.new': 'Çĕнĕ сесси',
      'session.newTab': 'Çĕнĕ сесси табĕ',
      'session.newWindow': 'Çĕнĕ чӳрече',
      'session.next': 'Çитес сесси',
      'session.prev': 'Умри сесси',
      'session.slot.1': '1-мĕш юлашки сесси çине куç',
      'session.slot.2': '2-мĕш юлашки сесси çине куç',
      'session.slot.3': '3-мĕш юлашки сесси çине куç',
      'session.slot.4': '4-мĕш юлашки сесси çине куç',
      'session.slot.5': '5-мĕш юлашки сесси çине куç',
      'session.slot.6': '6-мĕш юлашки сесси çине куç',
      'session.slot.7': '7-мĕш юлашки сесси çине куç',
      'session.slot.8': '8-мĕш юлашки сесси çине куç',
      'session.slot.9': '9-мĕш юлашки сесси çине куç',
      'session.focusSearch': 'Сессисене шыра',
      'session.togglePin': 'Хальхи сессине çирĕплет / çирĕплетме пăрах',
      'workspace.newWorktree': 'Çĕнĕ ĕç йывăçĕ',
      'composer.focus': 'Композитора тĕлле',
      'composer.modelPicker': 'Модель суйлассине уç',
      'composer.voice': 'Сасă калаçăвне пуçла / чар',
      'view.toggleSidebar': 'Сессисен çум панельне кăтарт/пытар',
      'view.toggleRightSidebar': 'Файл браузерне кăтарт/пытар',
      'view.toggleReview': 'Тĕрĕслев панельне кăтарт/пытар',
      'view.showFiles': 'Файл браузерне кăтарт',
      'view.showTerminal': 'Терминала уҫ/хуп',
      'view.newTerminal': 'Ҫӗнӗ терминал',
      'view.nextTerminal': 'Ҫитес терминал',
      'view.prevTerminal': 'Малтанхи терминал',
      'view.closeTerminal': 'Терминала хуп',
      'view.terminalSelection': 'Терминалти суйланава композерӑна яр',
      'view.closeTab': 'Таба хуп',
      'view.reopenTab': 'Хупнӑ таба уҫ',
      'view.flipPanes': 'Сайдбар енне улӑштар',
      'appearance.toggleMode': 'Ҫутӑ/тӗттӗм улӑштар',
      'profile.default': 'Тӗп профиле куҫ',
      'profile.switch.1': '1-мӗш профиле куҫ',
      'profile.switch.2': '2-мӗш профиле куҫ',
      'profile.switch.3': '3-мӗш профиле куҫ',
      'profile.switch.4': '4-мӗш профиле куҫ',
      'profile.switch.5': '5-мӗш профиле куҫ',
      'profile.switch.6': '6-мӗш профиле куҫ',
      'profile.switch.7': '7-мӗш профиле куҫ',
      'profile.switch.8': '8-мӗш профиле куҫ',
      'profile.switch.9': '9-мӗш профиле куҫ',
      'profile.switch.10': '10-мӗш профиле куҫ',
      'profile.switch.11': '11-мӗш профиле куҫ',
      'profile.switch.12': '12-мӗш профиле куҫ',
      'profile.switch.13': '13-мӗш профиле куҫ',
      'profile.switch.14': '14-мӗш профиле куҫ',
      'profile.switch.15': '15-мӗш профиле куҫ',
      'profile.switch.16': '16-мӗш профиле куҫ',
      'profile.switch.17': '17-мӗш профиле куҫ',
      'profile.switch.18': '18-мӗш профиле куҫ',
      'profile.next': 'Ҫитес профиль',
      'profile.prev': 'Малтанхи профиль',
      'profile.toggleAll': 'Пур профилӗсен курӑмне улӑштар',
      'profile.create': 'Профиль тӑв',
      'composer.send': 'Хыпар яр',
      'composer.newline': 'Ҫӗнӗ йӗр кӗрт',
      'composer.steer': 'Ҫӳрекен турна ерт',
      'composer.queue': 'Хыпара черетре хур',
      'composer.sendQueued': 'Черетри ҫитес турна яр',
      'composer.mention': 'Файлсене, папкӑсене, URL-сене асӑн',
      'composer.slash': 'Slash командӑсен палитри',
      'composer.help': 'Хăвăрт пулăшу',
      'composer.history': 'Поповер / истори çаврăнăшĕ',
      'composer.cancel': 'Поповера хуп · çÿреве пăрах'
    },
    subtitle: open => `Klikněte na zkratku pro přenastavení · ${open} znovu otevře tento panel.`,
    conflictWith: label => `Také přiřazeno k „${label}”`
  },
  language: {
    label: 'Чĕлхе',
    description: 'Десктоп интерфейсĕ валли чĕлхе суйлăр.',
    saving: 'Чĕлхе упранать…',
    saveError: 'Чĕлхене çĕнетни ăнăçмарĕ',
    switchTo: 'Чĕлхене улăштар',
    searchPlaceholder: 'Чĕлхесем шыра…',
    noResults: 'Чĕлхесем тупăнмарĕç'
  },
  settings: {
    closeSettings: 'Çирĕплетевсене хуп',
    exportConfig: 'Конфига экспортла',
    importConfig: 'Конфига импортла',
    resetToDefaults: 'Стандарт çине тавăр',
    resetConfirm: 'Пĕтĕм çирĕплетевсене OpenAmer стандартне тавăр?',
    exportFailed: 'Экспорт ăнăçмарĕ',
    resetFailed: 'Тавăрни ăнăçмарĕ',
    nav: {
      providers: 'Провайдерсем',
      providerAccounts: 'Аккаунтсем',
      providerApiKeys: 'API ключсем',
      providerCustomEndpoints: 'Хăйĕн эндпоинтсем',
      gateway: 'Шлюз',
      apiKeys: 'Хатĕрсем тата ключсем',
      keybinds: 'Клавиатура кĕске йĕркисем',
      keysTools: 'Хатĕрсем',
      keysSettings: 'Çирĕплетевсем',
      archivedChats: 'Архивланă калаçусем',
      about: 'Çинчен',
      billing: 'Тӳлев',
      notifications: 'Пĕлтерӳсем',
      plugins: 'Плагинсем',
      mcp: 'MCP',
      groups: {
        chat: 'Чат тата хуравсем',
        connect: 'Кӗрӳ тата уҫҫисем',
        behavior: 'Тыткалаш',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Экран',
        language: 'Чӗлхе',
        pet: 'Юлташ',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Тӗп модель',
        fallback: 'Резервлӗ модельсем',
        auxiliary: 'Пулӑшу модельсем',
        subagents: 'Суб-агентсем',
        moa: 'Агентсен хутӑшӗ'
      }
    },
    plugins: {
      title: 'Десктоп плагинĕсем',
      blurb:
        'Ку приложенине тиенĕ UI хушăмĕсем — сборкăпа пĕрле пынă е desktop-plugins папкăна хунă (OpenAmer çырнисене те). Чарсан плагин тухса ÿкет тата çаврăнса тапсан та юлать.',
      openFolder: 'Плагинсен папкине уç',
      rescan: 'Çĕнĕрен сканирла',
      reveal: 'Файл менеджерĕнче кăтарт',
      enable: 'Ĕçлеттер',
      disable: 'Чар',
      failed: 'ăнăçмарĕ',
      count: n => `${n} nainstalováno`,
      empty: 'Zatím nejsou nainstalovány žádné pluginy pro plochu.',
      kinds: {
        bundled: 'vestavěné',
        disk: 'na disku',
        runtime: 'běhové prostředí'
      },
      manage: 'Агент плагинӗсене тытӑмла'
    },
    appearance: {
      pet: {
        intro:
          'OpenAmer мĕн тунине хуравлакан, приложени çийĕн ишекен анимациллĕ petdex маскота йышăн — инструментсем пурнăçланă чухне чупать, ăнăçу чухне савăнать, йăнăшсенче хурланать.',
        restartHint:
          'Питомецсем валли кĕске перезапуск кирлĕ — ĕçлекен приложени ку функци хушăнччен пуçланнă. OpenAmer хуп та çĕнĕрен уç, унтан кунта таврăн.',
        on: 'Çунать',
        off: 'Хупă',
        scaleTitle: 'Пысăкăш',
        scaleDesc: 'Ишекен маскота пысăкăшне улăштар. Пур çĕрте те часах çирĕпленет.',
        roamTitle: 'Çÿре',
        roamDesc: 'Питомец ĕçсĕр чухне окно тăрăх хăй тĕллĕн çÿреме ирĕк пар.',
        chooseTitle: 'Питомец суйла',
        chooseDesc: 'Пĕрне суйласан ăна (кирлĕ пулсан) лартать те активлă тăвать.',
        searchPlaceholder: 'Питомецсем шыра…',
        unreachable: 'petdex галереине çитеймерĕм. Çыхăнуна тĕрĕсле те ку страница çĕнĕрен уç.',
        installedTag: 'лартнă',
        generatedTag: 'Генерациленĕ',
        deleteBody: 'Ку питомеца пĕтĕмпех пĕтерет — ăна тепĕр хут лартма май çук.',
        deleteConfirm: 'Пĕтер',
        renameTitle: 'Питомец ятне улăштар',
        renamePlaceholder: 'Питомеца ят пар',
        renameSave: 'Упран',
        noneAvailable: 'Халĕ çунатмалли питомец çук.',
        turnOnFailed: 'Питомеца çунатма пулмарĕ.',
        turnOffFailed: 'Питомеца хупма пулмарĕ.',
        title: 'Gyvūnas',
        noMatch: query => `Nėra gyvūnų, atitinkančių "${query}".`,
        countCapped: (cap, total) => `Rodoma ${cap} iš ${total} — įveskite, kad susiaurintumėte.`,
        count: n => `${n} gyvūnas${n === 1 ? '' : 's'}.`,
        uninstall: name => `Pašalinti ${name}`,
        delete: name => `Ištrinti ${name}`,
        deleteTitle: name => `Ištrinti ${name}?`,
        rename: name => `Pervadinti ${name}`,
        exportPet: name => `Eksportuoti ${name}`,
        adoptFailed: slug => `Negalima priimti ${slug}`,
        uninstallFailed: slug => `Negalima pašalinti ${slug}`,
        renameFailed: slug => `Negalima pervadinti ${slug}`,
        exportFailed: slug => `Negalima eksportuoti ${slug}`
      },
      title: 'Вӗренче',
      intro: 'Ман стол вӗренче пултар. Режим çуллук пултарар; тема акцент палитра хӑпӑ чат поверхность стиль пултарар.',
      colorMode: 'Çав Режим',
      colorModeDesc: 'Фиксированный режим хыпарла яки OpenAmer систем настройка пултарар.',
      toolViewTitle: 'Алат вызов вӗренче',
      toolViewDesc: 'Продукт сырой алат данные хакӑр; Технический тӑват вӗренче/çык вӗренче.',
      uiScaleTitle: 'UI Масштаб',
      uiScaleDesc: (percent: number) =>
        `Текст хӑпӑ контрольсем тӑват приложение масштаб. Cmd/Ctrl +, - хӑпӑ 0 вӗрен пултарар. Текущий: ${percent}%.`,
      translucencyTitle: 'Кӗнеке прозрачность',
      translucencyDesc: 'Тӑват кӗнеке стол вӗрен. macOS хӑпӑ Windows вӗрен.',
      backdropTitle: 'Сӗтлӗш артавӑл',
      backdropDesc: 'Сӗтлӗш арта статуя сурӑхӗ.',
      embedsTitle: 'Встроенный вложениесем',
      embedsDesc:
        'Богатый предпросмотрсем третье тараф сайтсемден (YouTube, X, …). Сорӑ placeholder вӗренче кӑйик разрешение; Автоматически вӗренче; Ялта простой ссылкасем саклар.',
      embedsAsk: 'Сорӑ',
      embedsAlways: 'Хевесле',
      embedsOff: 'Iš',
      embedsReset: (count: number) => `Atstatyti ${count} leidžiama ${count === 1 ? 'service' : 'services'}`,
      product: 'Produktas',
      productDesc: 'Žmogui suprantama įrankio veikla su trumpais apibendrinimais.',
      technical: 'Techninis',
      technicalDesc: 'Įtraukti neapdorotus įrankio argumentus/rezultatus ir žemos lygio detalės.',
      themeTitle: 'Tema',
      themeDesc: 'Tik darbalaukio paletės. Pasirinktas režimas taikomas viršuje.',
      themeProfileNote: profile => `Išsaugota ${profile} profiliui — kiekvienas profilis saugo savo temą.`,
      installTitle: 'Įdiegti iš VS Code',
      installDesc:
        'Įklijuokite Marketplace plėtinio ID (pvz. dracula-theme.theme-dracula), kad konvertuotų jo spalvų temą į darbalaukio paletę.',
      installPlaceholder: 'leidėjas.plėtinys',
      installButton: 'Įdiegti',
      installing: 'Įdiegiamas…',
      installError: 'Negalima įdiegti tos temos.',
      installed: name => `Įdiegta “${name}”.`,
      removeTheme: 'Pašalinti temą',
      importedBadge: 'Importuota',
      themeDescriptions: {
        cyberpunk: 'Неон симӗсӗн ҫӗрӗн ҫинче — матриц терминал',
        ember: 'Ҫӗрӗн кӑраҫӗн тата бронзӑн — кузнец вӑйӗ',
        midnight: 'Тӗнӗр кӑкӑ-бакӑл шӑвӑлпав, сӗвӗк акцентсем',
        mono: 'Таса сӑрӑхӑл — минимум тата тӗсӗ',
        openamer: 'Стекло тӗсӗсем, OpenAmer кӑкӗн акцентсем',
        'openamer-2026': 'Сивлă тĕттĕм, тĕттĕмĕн пĕтĕм ăçташĕвсем, пĕллĕ композитор — 2026 стандарчĕ',
        slate: 'Сивĕн кăва тăмăк — вăлт ăçĕçĕ тема',
        'openamer-2027': 'Кыçĕлĕ куçĕлĕ, оçĕнĕсĕнĕ сива, синьи сигнал — 2027 çĕçĕ'
      },
      themeSearchPlaceholder: 'Темă тăрăхĕр ăçташĕвĕрне VS Code Marketplace-та…',
      themeMarketplaceTag: 'VS Code Marketplace-тан'
    },
    about: {
      versionUnavailable: 'Верси паллă мар',
      updates: 'Çĕнĕлетӳсем',
      checkNow: 'Халĕ тĕрĕсле',
      checking: 'Тĕрĕслеççĕ…',
      seeWhatsNew: 'Мĕн çĕннине пăх',
      updateNow: 'Халĕ çĕнĕле',
      releaseNotes: 'Çĕнĕлетӳ çырăвĕ',
      onLatest: 'Эсир чи çĕнĕ верси çинче.',
      installing: 'Халĕ çĕнĕлетӳ лартăнать.',
      cantUpdate: 'Ку верси приложени ăшĕнчен хăйне çĕнĕлеймест.',
      cantReach: 'Эпир çĕнĕлетӳ серверне çитеймерĕмĕр.',
      tapCheck: 'Çĕнĕлетӳсене шырама «Халĕ тĕрĕсле» çине пус.',
      justNowSuffix: '· халĕ çеç',
      automaticUpdates: 'Автоматлă çĕнĕлетӳсем',
      automaticUpdatesDesc: 'OpenAmer фонра çĕнĕлетӳсене автоматлă тĕрĕслет тата пĕри хатĕр пулсан сире пĕлтерет.',
      never: 'нихăçан та',
      justNow: 'халĕ çеç',
      heading: 'OpenAmer ӗҫ сӗтелӗ',
      version: value => `Versija ${value}`,
      updateReady: count => `Naujas atnaujinimas paruoštas (įtraukti ${count} pakeitimai${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Paskutinis patikrinimas ${age}`,
      branchCommit: (branch, commit) => `Šaka ${branch} · Įrašas ${commit}`,
      minAgo: count => `prieš ${count} min`,
      hoursAgo: count => `prieš ${count} val`,
      daysAgo: count => `prieš ${count} d.`
    },
    gateway: {
      modeTitle: 'Ҫыхӑну режимӗ',
      localTitle: 'Локал шлюз',
      localDesc: 'localhost çинче харпӑр OpenAmer бэкенд пуçла. Ку тӗп вариант, офлайн та ӗҫлет.',
      inheritTitle: 'Тӗп шлюза усӑ кур',
      inheritDesc: 'Ку профилӗн уйрӑмлӑхне пӑрах та тӗп ҫыхӑнупа усӑ кур.',
      remoteTitle: 'Инҫетри шлюз',
      remoteDesc: 'Ку десктоп оболочкине инҫетри OpenAmer бэкендпа ҫыхӑнтар.',
      remoteAuthHint:
        'Хостингри шлюзсем OAuth е ятпа пароль усӑ кураҫҫӗ; хӑй хостингри шлюзсем сесси токенӗпе усӑ курма пултараҫҫӗ.',
      cloudDesc: 'OpenAmer Cloud-ра пӗр хут кӗр те хӑвӑн аккаунтри агентсене суйла — URL ҫыпҫтарма кирлӗ мар.',
      cloudSignIn: 'OpenAmer Cloud-ра кӗр',
      cloudSignedIn: 'OpenAmer Cloud-ра кӗнӗ',
      cloudNeedsSignIn: 'Хӑвӑн аккаунтри агентсене тупма OpenAmer Cloud-ра кӗр.',
      cloudSignedInDesc: 'Эсӗ кӗнӗ. Аяларах агент суйла; сесси хӑй тӗллӗн ҫӗнелет.',
      cloudAgentsTitle: 'Хӑвӑн агентсем',
      cloudOrgPickerTitle: 'Организаци суйла',
      cloudOrgSelect: 'Суйла',
      cloudOrgChange: 'Организаци улӑштар',
      cloudLoadingAgents: 'Хӑвӑн агентсене тиеҫҫӗ…',
      cloudNoAgents: {
        before: 'Ку аккаунтра агентсем тупӑнмарӗҫ. Пӗрне тӑвӑр',
        linkText: 'OpenAmer порталӗнче',
        after: ', унтан ҫӗнетӗр.'
      },
      cloudRefresh: 'Ҫӗнет',
      cloudConnect: 'Ҫыхӑнтар',
      cloudConnecting: 'Ҫыхӑнтаратпӑр…',
      cloudDiscoverFailed: 'Хӑвӑн OpenAmer Cloud агентсене тиеме пултараймарӑмӑр.',
      cloudConnectFailed: 'Ҫав агентпа ҫыхӑнма пултараймарӑмӑр.',
      cloudSignInFailed: 'OpenAmer Cloud-ра кӗме пултараймарӑмӑр.',
      cloudSignedOutTitle: 'OpenAmer Cloud-ран тухрӑмӑр.',
      cloudSignedOutMessage: 'OpenAmer Cloud сессине тасатрӑмӑр.',
      cloudConnectedTitle: 'Ҫыхӑннӑ',
      cloudConnectedPill: 'Ҫыхӑннӑ',
      cloudAgentProvisioning: 'Йӗркелетпӗр…',
      remoteUrlTitle: 'Инҫетри URL',
      remoteUrlDesc: 'Инҫетри дашборд бэкендӗн тӗп URL. Путь префиксӗсемпе усӑ курма пулать, сӑмахран, /openamer.',
      probing: 'Ку шлюз мӗнле аутентификаци тӑвать — тӗрӗслетпӗр…',
      probeError: 'Ку шлюза халлӗхе ҫитеймерӗмӗр. URL тӗрӗслетӗр — вӑл хуравласан аутентификаци меслечӗ курӑнӗ.',
      signedIn: 'Кӗнӗ',
      signIn: 'Кӗр',
      loading: 'Завантаження налаштувань шлюзу...',
      unavailableTitle: 'Налаштування шлюзу недоступні',
      unavailableDesc: 'Настільний IPC-міст не надає доступу до налаштувань шлюзу.',
      title: "З'єднання зі шлюзом",
      envOverride: 'перевизначення env',
      intro:
        'OpenAmer Desktop за замовчуванням запускає власний локальний шлюз. Використовуйте віддалений шлюз, якщо хочете, щоб цей додаток керував уже запущеним бекендом OpenAmer на іншій машині або за довіреним проксі. Виберіть профіль нижче, щоб призначити йому власний віддалений хост.',
      appliesTo: 'Застосовується до',
      allProfiles: 'Усі профілі',
      defaultConnection: "З'єднання за замовчуванням для кожного профілю, що не має власного перевизначення.",
      profileConnection: profile =>
        `З'єднання, що використовується лише тоді, коли «${profile}» є активним профілем. Виберіть «Використовувати шлюз за замовчуванням», щоб видалити перевизначення.`,
      envOverrideTitle: 'Кернел пултаране сессий пултаране.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL хăпар OPENAMER_DESKTOP_REMOTE_TOKEN-не тăрталта, хутласан пултаране пултара.',
      cloudTitle: 'OpenAmer пӗлӗчӗ',
      cloudSignInTitle: 'OpenAmer пӗлӗчӗ',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `${name}-га пултара.`,
      cloudStatusLabel: status => `Статус: ${status}`,
      signOut: 'Тухта',
      signInWith: provider => `${provider}-мен пултара`,
      authTitle: 'Аутентификация',
      authSignedInPassword: 'Ман шлюз хăпар пароль пултара. Сиз пултарсан; сессий автоматик ярать.',
      authSignedInOauth: 'Ман шлюз OAuth пултара. Сиз пултарсан; сессий автоматик ярать.',
      authNeedsPassword: 'Ман шлюз хăпар пароль пултара. Пултара, ман десктоп илĕн авторизация пултара.',
      authNeedsOauth: provider =>
        `Ман шлюз OAuth пултара. ${provider}-мен пултара, ман десктоп илĕн авторизация пултара.`,
      tokenTitle: 'Сессий токен',
      tokenDesc: 'Дашборд сессий токен REST хăпар WebSocket пултарасĕ. Тутан калта, хутласан токен-не сакла.',
      existingToken: value => `Ман токен ${value}`,
      savedToken: 'саклаш',
      pasteSessionToken: 'Сессий токен-не ярать',
      testRemote: 'Удален тест',
      saveForRestart: 'Кейнеки перезапуск-ран сакла',
      saveAndReconnect: 'Сакла хăпар кайта пултара',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Файл менеджер-ра desktop.log-не кĕнеке — шлюз тухтамаслан полезен.',
      openLogs: 'Лог-сем-не кĕне',
      incompleteTitle: 'Удален шлюз тăваттă',
      incompleteSignIn: 'Удален URL-не ярать хăпар пултара, удален-ран вăрмасран.',
      incompleteToken: 'Удален URL-не хăпар сессий токен-не ярать, удален-ран вăрмасран.',
      incompleteSignInTest: 'Удален URL-не ярать хăпар пултара, тест-ран вăрмасран.',
      incompleteTokenTest: 'Удален URL-не хăпар сессий токен-не ярать, тест-ран вăрмасран.',
      enterUrlFirst: 'Сурх удален URL-не ярать.',
      restartingTitle: 'Шлюз пултара кайта тухта',
      savedTitle: 'Шлюз пултаране саклаш',
      restartingMessage: 'OpenAmer Desktop саклаш пултаране-мен кайта пултара — оболочка кĕне калат.',
      savedMessage: 'Кейнеки перезапуск-ран саклаш.',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-га пултара.`,
      reachableTitle: 'Удален шлюз пултара',
      signedOutTitle: 'Тухталди',
      signedOutMessage: 'Удален шлюз сессий-не тăрталди.',
      failedLoad: 'Шлюз пултаране юклеме тăваттă',
      signInFailed: 'Кирлӗх тарар',
      signOutFailed: 'Чыкталӑх тарар',
      testFailed: 'Хурама шлюз тестӗ тарар',
      applyFailed: 'Шлюз пултарать пур тарар',
      saveFailed: 'Шлюз пултарать саклав тарар',
      sshTitle: 'SSH валли улаш',
      sshDesc:
        'OpenAmer SSH валли хурамаштан пултарап, бул пултаракка туннельлантарап кӗнеке. Икӗ пурмас, икӗ эпӗ кайтамас. Хостра ключ-пурнаш SSH улаш валли.',
      sshTrustHint: 'Илкӗ килте хост ключӗ вӗренче лӑп, пинлантарап; поян измӗнчӗсем тарар ялта.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, яки ~/.ssh/config-ран хост псевдонимӗ.',
      sshHostPick: 'Хост сала…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config-ран хост псевдонимӗ, яки Custom валли пултарап.',
      sshHostCustom: 'Custom (пултарап кирт)…',
      sshUserTitle: 'Пултаран',
      sshUserDesc: 'Пуш = ~/.ssh/config яки сӑн текуч пултаран.',
      sshUserPlaceholder: '~/.ssh/config-ран',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Пуш = 22 яки ~/.ssh/config портӗ.',
      sshKeyTitle: 'Идентичность файлӗ',
      sshKeyDesc: 'Приват ключ юлӗ. Пуш = ssh-agent яки ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer юлӗ (истӗп)',
      sshOpenAmerPathDesc: 'Хурама openamer бинар файлӗ пулна юлӗ. Пуш = авто-определение.',
      sshOpenAmerPathPlaceholder: 'авто-определение',
      sshTestConnection: 'SSH тестлӑ',
      sshConnect: 'Улаш',
      sshButtonsHint: 'Саклав кинеке пултарашра вӗренче. Улаш хакӑр улаштар.',
      sshReachable: (host, platform) => `Улашмаш: ${host} (${platform}) — OpenAmer таптарап`,
      sshIncompleteHost: 'SSH хост кирте улашран пеш.',
      sshErrUnreachable: 'Бу хост SSH валли улашмаш тарар. Хост, порт, хӗрле сӑн сеть пултарар.',
      sshErrAuth:
        'SSH аутентификация тарар. Сӑн ключӑн ssh-agent-ра (ssh-add) юларар яки IdentityFile ~/.ssh/config-ра пуртарар — OpenAmer ssh интерактивне валли пултарап.',
      sshErrHostKey:
        'Хост ключӗ сӑн поян улашсан палла ИЗМӖНЧӖ. Пулла вӗренче, поян ssh-keygen -R <host> ишетте хакӑр улаштар.',
      sshErrNotInstalled:
        'OpenAmer хурама хостран пурмаш. Вӗренче пуртарар (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) яки OpenAmer юлӗ пуртарар.',
      sshErrPlatform:
        'Пурмаш хурама платформа. OpenAmer Desktop SSH режим Linux, macOS, Windows хурама хостсеме пуртарап.',
      sshErrTimeout: 'SSH улаш тамаш уйрӑ. Хост улашмаш яки уйнамаш валли.',
      sshErrUpdateRequired: 'OpenAmer-ӑн хурама хостран янгарта Desktop SSH валли улашран пеш.',
      sshErrUnknown: 'SSH улаш тарар.'
    },
    providers: {
      disconnectInTerminal: 'Çыхăнăва тат (терминалра кăларса пăрахакан командăна пурнăçлать)',
      removedTitle: 'Аккаунт кăларнă',
      noProviderKeys: 'Провайдерсен API уççисем çук.',
      searchKeys: 'Провайдерсене шыра…',
      noKeysMatch: 'Эсир шыракан провайдерсем тупăнмарĕç.',
      localEndpoint: {
        title: 'Вырăнти / хăй тунă эндпоинт',
        description:
          'OpenAmer-а OpenAI-па килĕшÿллĕ кирек мĕнле эндпоинта çыхăнтар (Zyphra, vLLM, llama.cpp, Ollama, т. ыт.).'
      },
      loading: 'Провайдерсем тиенеççĕ...',
      connectAccount: 'Аккаунт ҫыхӑнтар',
      haveApiKey: 'API ключ пур-и ӑна вырӑнне?',
      intro:
        'Абонементпа кӗр — API ключ копилеме кирлӗ мар. OpenAmer сирӗн валли браузерти кӗрӗве ҫак приложенирех пурнӑҫлать.',
      connected: 'Ҫыхӑннӑ',
      collapse: 'Кӗпӗлте',
      connectAnother: 'Пултатар яра провайдер',
      otherProviders: 'Яра провайдерсем',
      disconnect: 'Пултамас',
      removeConfirm: provider => `${provider} пурнаштар?`,
      removeExternalGeneric: provider => `${provider} ош CLI-ра пултара — вӑҫ тара пурнаштар.`,
      removeKeyManaged: provider => `${provider} API ключ-ра пултара. API Keys-ра пурнаштар.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} пултамасhtar? Бу терминал-ра "${command}" ишет креденциал пурнаштар.`,
      removeTerminalRunning: provider => `Терминал-ра ${provider} пултамас ишетпӗр…`,
      removedMessage: provider => `${provider} пурнашталли.`,
      failedRemove: provider => `${provider} пурнаштармади`
    },
    sessions: {
      loading: 'Архивланă сеанссем тиенеççĕ…',
      archivedTitle: 'Архивланă сеанссем',
      emptyArchivedTitle: 'Нимĕн те архивланман',
      emptyArchivedDesc: 'Чатăна архивлăр — ăна кунта пытарма.',
      unarchive: 'Архивран кăлар',
      deletePermanently: 'Пĕтĕмпех кăларса пăрах',
      restored: 'Тавăрнă',
      autoArchiveTitle: 'Кивĕ чатсене автоархивла',
      autoArchiveDesc:
        'Эсир нумай вăхăт уçман чатсене автоматизмла архивлăр. Çирĕплетнĕ чатсем нихăçан та архивланмаççĕ, нимĕн те пĕтермен — архивланă чатсем кунта çеç куçаççĕ.',
      autoArchiveDaysLabel: 'Архивламалли',
      autoArchiveDaysUnit: 'ĕçлемен кун',
      autoArchiveFailed: 'Автоархива çĕнетесси пулмарĕ',
      defaultDirTitle: 'Проектăн тĕп директорийĕ',
      defaultDirDesc:
        'Çĕнĕ сеанссем çак папкăра пуçланаççĕ, эсир урăххине суйламасан. Хăвăрăн кил директорине усă курма ăна пушах хăварăр.',
      change: 'Улăштар',
      choose: 'Суйла',
      clear: 'Тасат',
      notSet: 'Пушах',
      failedLoad: 'Архивланă сеанссене тиенме пулмарĕ',
      unarchiveFailed: 'Архивран кăларасси пулмарĕ',
      deleteFailed: 'Кăларса пăрахасси пулмарĕ',
      updateDirFailed: 'Тĕп директорие çĕнетесси пулмарĕ',
      clearDirFailed: 'Тĕп директорие тасатасси пулмарĕ',
      archivedIntro:
        'Архивланкан чатсем сайдбар-ра кучмас, амӑ хӗрлӗ пулмашсӗм сахланна. Ctrl/⌘-клик чат сайдбар-ра архивламасӑр.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" тӗпӗ пурнаштар? Бу вӑлта пурнаштармас.`,
      defaultDirUpdated: 'Стул проект директория вӗренелли — тӑвах чат вӗрентар (Ctrl/⌘+N) пултамасӑр.',
      defaultsTo: label => `Стул ${label}.`
    },
    toolsets: {
      loadingConfig: 'Конфигураци тиенеççĕ...',
      savedTitle: 'Креденшел упраннă',
      removedTitle: 'Креденшел кăларнă',
      set: 'Лартнă',
      notSet: 'Пушах',
      selectedTitle: 'Провайдер суйланă',
      failedLoad: 'Инструментсен конфигурацийĕ тиенме пулмарĕ',
      savedMessage: key => `${key} вӗренелли.`,
      removedMessage: key => `${key} eliminat.`,
      failedSave: key => `Error al guardar ${key}`,
      failedRemove: key => `Error al eliminar ${key}`,
      failedReveal: key => `Error al revelar ${key}`,
      removeConfirm: key => `Eliminar ${key} de .env?`,
      selectedMessage: provider => `${provider} ara està actiu.`,
      failedSelect: provider => `Error al seleccionar ${provider}`,
      noProviderOptions:
        "Aquest conjunt d'eines no té opcions de proveïdor — activeu-lo i funcionarà amb la configuració actual.",
      noProviders: "No hi ha proveïdors disponibles per a aquest conjunt d'eines ara mateix.",
      ready: 'Llest',
      needsSignIn: 'Cal iniciar sessió',
      needsSetup: 'Cal configurar',
      openamerIncluded: 'Inclòs amb una subscripció OpenAmer — inicieu sessió al Portal OpenAmer per activar.',
      openamerAuthNeededTitle: 'Inicieu sessió al Portal OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} s'ha desat però no s'activarà fins que inicieu sessió al Portal OpenAmer.`,
      openamerAuthSignIn: 'Iniciar sessió',
      openamerAuthDoneTitle: 'Portal OpenAmer connectat',
      openamerAuthDoneMessage: 'Els backends de la vostra subscripció ara estan actius.',
      openamerAuthFailed: "L'inici de sessió al Portal OpenAmer no s'ha completat",
      noApiKeyRequired: 'No es requereix clau API.',
      postSetupHint: step =>
        `Aquest backend necessita una instal·lació única (${step}). S'executa en aquesta màquina — pot trigar uns minuts.`,
      postSetupInstalledHint: 'Instal·lat. Torneu a executar la configuració només si alguna cosa està trencada.',
      postSetupRun: 'Executar configuració',
      postSetupRerun: 'Tornar a executar configuració',
      postSetupInstalled: 'Instal·lat',
      postSetupRunning: 'Instal·lant…',
      postSetupStarting: 'Iniciant…',
      postSetupCompleteTitle: 'Configuració completada',
      postSetupCompleteMessage: step => `${step} instal·lat.`,
      postSetupErrorTitle: 'Configuració finalitzada amb errors',
      postSetupErrorMessage: step => `Consulteu el registre ${step}.`,
      postSetupFailed: step => `Error en executar la configuració de ${step}`,
      webSearchActive: backend => `Cerca: ${backend}`,
      webExtractActive: backend => `Extraure: ${backend}`,
      webCapabilityUnset: 'no configurat',
      webUseForSearch: 'Utilitzar per a Cerca',
      webUseForExtract: 'Utilitzar per a Extracció',
      webUsedForSearch: 'Backend de cerca',
      webUsedForExtract: "Backend d'extracció",
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ara gestiona el web ${capability}.`,
      failedSelectCapability: provider => `${provider} тӑтлӑхсӑр`,
      loadingModels: 'Модель каталогӗ юлалла...',
      modelSectionTitle: 'Модель',
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelInUse: 'Пулла',
      modelDefault: 'Пушлӑх',
      modelInactiveHint: 'Модельӗ убах, эпӗ бэкенд пӗрлӗх.',
      modelSelectedTitle: 'Модель пӗрлӗ',
      modelSelectedMessage: model => `${model} тӗнче сессиемпӗрне пулла.`,
      failedSelectModel: model => `${model} пӗрлӗхсӑр`,
      terminalBackend: {
        sectionTitle: 'Выполнен бэкенд',
        loading: 'Выполнен бэкендсем пӗрлӗх...',
        failedLoad: 'Терминал бэкендсем юлаллаш мар',
        ready: 'Хуй',
        needsSetup: 'Настройка кайта',
        unavailable: 'Пулмас',
        inUse: 'Пулла',
        selectedTitle: 'Бэкенд пӗрлӗ',
        selectedMessage: backend => `Терминал командасем хак ${backend} пуллат. Тӗнче сессиемпӗрне пулла.`,
        failedSelect: backend => `${backend} пӗрлӗхсӑр`,
        needsSetupHint: 'Эпӗ бэкенд пӗрлӗх пӗрна — командасем настройка тӑрхатта мар тӑтлӑх.'
      }
    },
    mcp: {
      noOutput: 'Тухӑм ҫук-ха.',
      loading: 'MCP серверҫем пултарап...',
      failedLoad: 'MCP конфигурация пултара ашак',
      nameRequiredTitle: 'Сунту керек',
      nameRequiredMessage: 'Ман MCP серверӗ конфигурация кӗнекӗ пултарар.',
      objectRequired: 'Сервер конфигурация JSON объектӗп пӗрлешӗр',
      invalidJson: 'MCP JSON хаклӑ',
      saveFailed: 'Сахлаш ашак',
      removeFailed: 'Кайташ ашак',
      gatewayUnavailableTitle: 'Шлюз хаклӑ',
      gatewayUnavailableMessage: 'MCP-ӑн ярар пултаран кайта шлюзӑн туп куйар.',
      reloadedTitle: 'MCP алаттар ярар пултарталла',
      reloadedMessage: 'Туш алат схемасем ярар вӗренчесемпӗ кайташӑр.',
      reloadFailed: 'MCP ярар пулташ ашак',
      savedTitle: 'MCP сервер сахланталла',
      savedMessage: name => `${name} MCP ярар пултаран кайта курар.`,
      newServer: 'Туш сервер',
      reload: 'MCP-ӑн ярар пултарар',
      reloading: 'Ярар пултарап...',
      emptyTitle: 'MCP серверҫем юк',
      emptyDesc: 'MCP алаттарин вийӗтмек ула, stdio яки HTTP серверӗ пултарар.',
      disabled: 'касмалла',
      editServer: 'Серверӑн тӗтӗр',
      name: 'Сунту',
      serverJson: 'Сервер JSON',
      remove: 'Кайташ',
      saveServer: 'Серверӑн сахлаш',
      test: 'Улашӑн тапшаш',
      testing: 'Тапшап...',
      testOk: count => `Улашталла — ${count} алат${count === 1 ? '' : 's'} хаклӑ`,
      testFailed: 'Улаш ашак',
      enableServer: name => `${name}-ӑн вийӗтмӗр`,
      disableServer: name => `${name}-ӑн касмаш`,
      serverEnabled: name => `${name} вийӗттелле — ярар сессиясемпӗ кайташӑр.`,
      serverDisabled: name => `${name} касмалла — ярар сессиясемпӗ кайташӑр.`,
      toggleFailed: name => `${name}-ӑн туп куймаш ашак`,
      tabServers: 'Серверҫем',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогӗ пултарап...',
      catalogLoadFailed: 'MCP каталогӗ пултара ашак',
      catalogEmpty: 'Каталог кирӗкчесем хаклӑ.',
      catalogInstalled: 'Вӗрне',
      catalogEnabled: 'Аслан',
      catalogNeedsInstall: 'Пушмалла',
      catalogInstall: 'Вӗрнет',
      catalogInstalling: 'Вӗрнетпӗр...',
      catalogInstallStarted: name => `${name} вӗрнетпӗр... тӑвах тарар сессиемӗш пулракан.`,
      catalogInstallFailed: name => `${name} вӗрнетме ярмади`,
      catalogEnvPrompt: name => `${name} креденциаллӑр йӑрки`,
      catalogEnvRequired: 'Вӗрнетчен ӑнче кӗнеке валлӑрнӑ пултар.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} аслан`,
      statusConnecting: 'Пултап яр...',
      statusNeedsAuth: 'Аутентификация йӑрки',
      statusError: 'Хӗрлӗк',
      statusOff: 'Каптал',
      allServers: 'Пӗр серверсем',
      authenticatedTitle: 'Аутентификация пулнӑ',
      authenticatedMessage: (server, count) => `${server}: ${count} алаттӑр`,
      waitingForBrowser: 'Браузер кайтап яр...',
      authenticate: 'Аутентификация',
      unsavedConnect: 'Сахланма — пултамасӑр mcp.json сахла.',
      enableTool: tool => `${tool} аслантар`,
      disableTool: tool => `${tool} каптатар`
    },
    model: {
      loading: 'Модель конфигурацине тиен...',
      appliesDesc: 'Ҫӗнӗ сессисем ҫине сарӑлать. Активлӑ чата хӑвӑрт улӑштарма ҫыру хирӗнчи модель суйлаканпа усӑ кур.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Ӗҫлеттеретӗп...',
      defaultsLabel: 'Стандартсем',
      reasoning: 'Шухӑшлав',
      reasoningOff: 'Сӳнтернӗ',
      defaultsFailed: 'Модель стандартне упраймарӑм',
      auxiliaryTitle: 'Пулашу модельсем',
      resetAllToMain: 'Пурне те тӗп модель ҫине тавӑр',
      auxiliaryDesc:
        'Пулашу ӗҫӗсем стандартпа тӗп модель ҫинче ӗҫлеҫҫӗ. Улӑштарма кирек мӗнле ӗҫе те уйрӑм модель ларт.',
      setToMain: 'Тӗп модель ҫине ларт',
      change: 'Улӑштар',
      autoUseMain: 'авто · тӗп модельпе усӑ кур',
      providerDefault: '(провайдер стандарчӗ)',
      fallbackAdd: 'Резерв хуш',
      fallbackEmpty: 'Резерв модельсем ҫук — стандарт модель ӗҫлемест пулсан, урӑххине усӑ курмасть.',
      notInCatalog: 'ку провайдерӑн модель йышӗнче ҫук — чӗнӳсем резерв ҫине куҫма пултараҫҫӗ.',
      tasks: {
        vision: {
          label: 'Курӑм',
          hint: 'Ӳкерчӗк анализӗ'
        },
        web_extract: {
          label: 'Вебран илни',
          hint: 'Страницӑна кӗскенлетни'
        },
        compression: {
          label: 'Пӗҫӗртни',
          hint: 'Контекста пӗҫӗртни'
        },
        skills_hub: {
          label: 'Ӑсталӑхсен хабӗ',
          hint: 'Ӑсталӑх шыравӗ'
        },
        approval: {
          label: 'Ҫирӗплетӳ',
          hint: 'Ӑслӑ авто-ҫирӗплетӳ'
        },
        mcp: {
          hint: 'MCP инструмент маршручӗ',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ят генерацийӗ',
          hint: 'Сесси ячӗсем'
        },
        curator: {
          label: 'Куратор',
          hint: 'Ӑсталӑх усӑ курнине тӗрӗслени'
        }
      },
      moaDesc:
        'Ĕçĕн ятлă пресетсене Mixture of Agents провайдерĕ айĕнчи моделсем пулнă ăçташĕвсем хатĕрĕр. Агрегатор — ĕçлев модель: вăл инструмент циклĕн кашни тĕпчерине пĕрĕрĕн иртĕр, ĕçĕн пĕтĕм кăнасĕн пĕчĕкĕшне провайдерĕнче тĕлĕнер.',
      staleAux: (count, names, provider) =>
        `${count} айĕнчи тĕлĕв${count === 1 ? '' : 's'} (${names}) ${provider} çинче пĕрĕн, тĕрĕн тĕпчевĕнче мар.`,
      otherProviders: 'ытла провайдерсем',
      setDefault: 'Яланăхĕр тĕтĕм',
      addPreset: 'Пресет хуш',
      addReference: 'Сĕн модель хуш',
      aggregator: 'Агрегатор'
    },
    notifications: {
      title: 'Oznámení',
      intro:
        'Nativní oznámení plochy, oddělená od upozornění v aplikaci. Jsou lokální pro zařízení — každý počítač si uchovává vlastní nastavení.',
      enableAll: 'Povolit oznámení',
      enableAllDesc: 'Hlavní přepínač. Vypněte pro potlačení všech oznámení níže.',
      focusedHint: 'Upozornění na dokončení se spouštějí pouze když je OpenAmer na pozadí.',
      kinds: {
        approval: {
          label: 'Potřebné schválení',
          description: 'Příkaz čeká na vaše schválení nebo zamítnutí.'
        },
        input: {
          label: 'Potřebný vstup',
          description: 'OpenAmer se zeptal nebo potřebuje heslo nebo tajemství.'
        },
        turnDone: {
          label: 'Odpověď připravena',
          description: 'Kolo skončilo, zatímco byl OpenAmer na pozadí.'
        },
        turnError: {
          label: 'Kolo selhalo',
          description: 'Kolo skončilo s chybou.'
        },
        backgroundDone: {
          label: 'Úloha na pozadí dokončena',
          description: 'Příkaz terminálu na pozadí byl dokončen.'
        },
        credits: {
          label: 'Upozornění kreditů',
          description: 'Přístup k kreditům je pozastaven nebo obnoven.'
        }
      },
      test: 'Odeslat testové oznámení',
      testTitle: 'OpenAmer',
      testBody: 'Oznámení fungují.',
      testSent: 'Test odeslán. Pokud se nic nezobrazí, zkontrolujte oprávnění oznámení OS a režim Soustředění/Nerušit.',
      testUnsupported: 'Ман систем натив уведомлениесем пултараç.',
      completionSoundTitle: 'Тамаклӑх савӑ',
      completionSoundDesc: 'Агент вӗренче тамачланса çыннара. Предустановка хыпарла пӗрлешӗр пултарар.',
      completionSoundPreview: 'Пешле'
    },
    sections: {
      model: 'Модель',
      chat: 'Сӗтлӗш',
      appearance: 'Вӗренче',
      workspace: 'Вӗренче пултар',
      safety: 'Кӑвак',
      memory: 'Хотӑм & Контекст',
      voice: 'Савӑ',
      advanced: 'Илле'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop ҫинче',
      config: 'Настройкасем хыпарла...',
      gateway: 'Шлюз пултарар...',
      keys: 'API ключӗсем хыпарла...',
      mcp: 'MCP серверӗсем хыпарла...',
      sessions: 'Архив сессисем хыпарла...'
    },
    modeOptions: {
      light: {
        label: 'Çул',
        description: 'Çул стол поверхностьсем'
      },
      dark: {
        label: 'Хура',
        description: 'Хура вӗренче пултар'
      },
      system: {
        label: 'Систем',
        description: 'OS вӗренче пултарар'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Nėra',
      noneParen: '(немає)',
      builtinOnly: 'Тільки вбудовані',
      notSet: 'Не встановлено',
      commaSeparated: 'значення, розділені комою',
      loading: 'Завантаження конфігурації OpenAmer...',
      emptyTitle: 'Немає чого налаштовувати',
      emptyDesc: 'У цьому розділі немає параметрів, що підлягають налаштуванню.',
      failedLoad: 'Помилка завантаження налаштувань',
      autosaveFailed: 'Автозбереження не вдалося',
      imported: 'Конфігурацію імпортовано',
      invalidJson: 'Неправильний JSON конфігурації',
      keepAwakeTitle: "Не допускати сну комп'ютера",
      keepAwakeDesc:
        'Запобігає переходу машини в режим сну, щоб тривалі або нічні процеси продовжували працювати. Екран все ще може тьмяніти.'
    },
    credentials: {
      pasteKey: 'Ключ вставки',
      pasteLabelKey: label => `Ключ вставки ${label}`,
      optional: "Необов'язково",
      enterValueFirst: 'Спочатку введіть значення.',
      couldNotSave: 'Не вдалося зберегти облікові дані.',
      remove: 'Видалити',
      getKey: 'Отримати ключ',
      saving: 'Збереження'
    },
    envActions: {
      actionsFor: label => `Дії для ${label}`,
      credentialActions: 'Дії з обліковими даними',
      manageInKeys: 'Керування в API Keys',
      docs: 'Документація',
      hideValue: 'Приховати значення',
      revealValue: 'Показати значення',
      replace: 'Замінити',
      set: 'Встановити',
      clear: 'Очистити'
    },
    keys: {
      loading: 'API ключсеме хӗрле аккредитациясеме юклав...',
      failedLoad: 'API ключсеме юклаш тарар',
      empty: 'Бу категорияра хакӑр икӗ пурмаш.'
    },
    customEndpoints: {
      title: 'Пайӑр эндпоинтсем',
      delete: 'Эндпоинта пӗтер',
      emptyTitle: 'Пайӑр эндпоинтсем ҫук',
      emptyDesc: 'Аяла OpenAI-пе килӗшӳллӗ эндпоинт хуш.',
      providerId: 'Провайдер ID',
      endpointUrl: 'Эндпоинт URL',
      defaultModel: 'Стандартлӑ модель',
      apiKey: 'API уҫҫи',
      useForNewChats: 'Ҫӗнӗ чатсем валли усӑ кур',
      discover: 'Модельләрне табу',
      newEndpoint: 'Яңа нокта'
    },
    computerUse: {
      checking: 'Компьютер куллану статусын тикшерү…',
      installHint: "Бу машина өчен түбәндәге cua-driver backend'ны урнаштырыгыз.",
      screenRecording: 'Экранны яздыру',
      driverHealth: 'Драйвер сәламәтлеге',
      ready: 'Компьютер куллану әзер. Агенттан кушымта тотып, кликлар ясарга сорагыз.'
    },
    uninstall: {
      dangerZone: 'Тәвәккәл зона',
      confirm: 'Унсталлны раслату',
      action: "OpenAmer'ны бетерегез",
      guiTitle: "Тик Chat GUI'ны бетерегез",
      guiDesc: 'Бу өстәл кушымтасын бетерегез. OpenAmer агент, конфигурация, чатлар барысы да калыр.',
      guiConsequence: 'Өстәл Chat GUI (бу кушымта һәм аның мәгълүматлары)',
      liteTitle: 'GUI + агентны бетерегез, мәгълүматларны саклагыз',
      liteDesc:
        'Кушымтаны һәм OpenAmer агентны бетерегез, ләкин конфигурация, чатлар, серләрне киләчәктә яңадан урнаштыру өчен саклагыз.',
      liteConsequence: 'Chat GUI һәм OpenAmer агент (конфигурация, чатлар, серләр саклана)',
      fullTitle: 'Бөтенне бетерегез',
      fullDesc:
        'Кушымтаны, агентны, һәм барлык кулланучы мәгълүматларын бетерегез - конфигурация, чатлар, планлаштырылган эшләр, серләр, логлар.',
      fullConsequence: 'БАРДАН - Chat GUI, OpenAmer агент, һәм барлык конфигурация, чатлар, серләр, логлар.'
    },
    billingUi: {
      threshold: 'Кыенлык',
      thresholdAria: 'Авто-рефилл кыенлыгы',
      reloadTo: 'Кайтачак',
      reloadToAria: 'Авто-рефилл кайтачак суммасы',
      turnOffQuestion: 'Авто-рефиллны сүндерергә?',
      turnOff: 'Сүндерергә',
      disable: 'Ӗпӗрт',
      openVerification: 'Верификаци страницӗне уçӑл',
      dismiss: 'Хӑлӗ',
      waiting: 'Верификаци ссылкӗне кӗнтӗрӗ…',
      verifyToContinue: 'Малалламалис ӗҫӗнтӗрӗмӗш валли вӗрификаци',
      openPortal: 'Портал уçӑл',
      currentPlan: 'Хальхи план',
      scheduled: 'Планирӗш',
      downgrade: 'Тӗпелӗ',
      backToBilling: 'Тӗлӗмӗшне ҫире',
      plans: 'Плансем',
      noPlans: 'Хальхи вахӗт план улӑшҫать, уларма ӗҫӗрӗмӗш ӗнерӗмӗш.',
      tryAgain: 'Тепре тавӗр'
    },
    memoryProvider: {
      loadFailed: error => `Асăну провайдерĕн йĕркелĕвĕсене тиесси ăнăçмарĕ: ${error}`,
      retry: 'Тепре тавӗр',
      loading: 'Мӗмерӗсен провайдерӗн ӗнерӗвӗсем юкланӑр…',
      settingsTitle: label => `${label} йĕркелĕвĕсем`,
      pillSet: label => `${label} лартнă`,
      pillUnset: label => `${label} лартман`,
      fullConfig: 'Пӗтӗр конфигураци…'
    }
  },
  sidebar: {
    groupAriaUngrouped: 'Сессисене ĕç уçлăхĕпе ушкăнла',
    showProjects: 'Проектсене кăтарт',
    showSessions: 'Сессисене кăтарт',
    groupTitleGrouped: 'Сессисене ушкăнран кăлар',
    groupTitleUngrouped: 'Ĕç уçлăхĕпе ушкăнла',
    allPinned: 'Кунта пурте çирĕплетнĕ. Юлашкисенче кăтартма чат çирĕплетĕвне сӳт.',
    shiftClickHint: 'Чирĕплетме чат çине Shift+пус',
    noWorkspace: 'Ĕç уçлăхĕ çук',
    noProject: 'Проект çук',
    projectEmpty: 'Сессисем çук-ха',
    noSessions: 'Сессисем çук-ха',
    projects: {
      sectionLabel: 'Проектсем',
      newButton: 'Çĕнĕ проект',
      createTitle: 'Çĕнĕ проект',
      createDesc: 'Ĕç уçлăхне ят пар та пĕр е темиçе папкă хуш.',
      renameTitle: 'Проект ятне улăштар',
      addFolderTitle: 'Папка хуш',
      namePlaceholder: 'тĕслĕхрен, Skunkworks',
      foldersLabel: 'Папкăсем',
      ideaLabel: 'Шухăш',
      ideaPlaceholder: 'Ку проект мĕн çинчен? (IDEA.md çырса хурать)',
      ideaGenerate: 'Шухăш çурат',
      ideaGenerating: 'Çуратать…',
      ideaShuffle: 'Шаблонсене хутăштар',
      noFolders: 'Папкăсем хушман-ха.',
      addFolder: 'Папка хуш',
      primaryBadge: 'тĕп',
      removeFolder: 'Кăлар',
      create: 'Тăв',
      menu: 'Проект тăвăмĕсем',
      menuRename: 'Ятне улăштар',
      menuAppearance: 'Курăм',
      noColor: 'Тĕс çук',
      menuAddFolder: 'Папка хуш',
      menuSetActive: 'Активлă тăв',
      menuDelete: 'Кăларса пăрах',
      reveal: 'Папкăра кăтарт',
      copyPath: 'Çулне копиле',
      removeFromSidebar: 'Сайдбартан пытар',
      createFailed: 'Проект тăваймарĕ',
      staleBackend:
        'OpenAmer бэкенди обновла, проектсем пулăшарын — бэкендĕ пулăшмас, пулăшмас (Настройкасем → Обновленнесем → Бэкенд).',
      deleteConfirm: 'Ман проект OpenAmer-ран таратăр. Файлсем, git репозиторийсем вăрă worktreeсем хăпарта калатар.',
      startWork: 'Новый worktree',
      newWorktreeTitle: 'Новый worktree',
      newWorktreeDesc: 'Worktree-ран веткасем сăмах.',
      branchPlaceholder: 'н.п. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Веткасем пулăш…',
      baseBranchNone: 'Веткасем тапăлма',
      startWorkFailed: 'Worktree пулăшмас',
      convertBranch: 'Ветка вăрăш…',
      convertBranchTitle: 'Ветка вăрăш',
      convertBranchDesc: 'Чек-аут вăрă веткасем уйăх, яки бош веткаран worktree пулăш.',
      convertBranchPlaceholder: 'Веткасем пулăш…',
      convertBranchInstead: 'Манын ветка вăрăш',
      branchOpenExisting: 'Уйăх',
      branchSwitchHome: 'Тутăр уй',
      branchCreateWorktree: 'Новый worktree',
      branchesLoading: 'Веткасем йăкăр…',
      noBranches: 'Веткасем тапăлма',
      removeWorktree: 'Worktree тарат',
      removeWorktreeFailed: 'Worktree таратмас (коммит вăрăмас вăрăшсем?)',
      removeWorktreeConfirm:
        'Git-ран тарат (worktree директория вăрăш; ветка калатар), яки боковой панель-ран юлаш вăрă worktree диске калатар.',
      removeWorktreeDirty:
        'Ман worktree-вĕ коммит вăрăмас вăрăшсем пур. Эрĕ тарат (вăрăшсем тарат), яки юлаш вăрă диске калатар.',
      forceRemove: 'Эрĕ тарат',
      enter: label => `Уйăх ${label}`,
      reorder: label => `Тарту ${label}`,
      toggle: label => `${label} сессисем вăрăш`,
      back: 'Пул проектсем'
    },
    nav: {
      'new-session': 'Çěнĕ сессия',
      skills: 'Мăкĕллĕ',
      messaging: 'Пулăшма',
      artifacts: 'Артефакты'
    },
    searchAria: 'Сессисем пулăш',
    searchPlaceholder: 'Сессисем пулăш…',
    clearSearch: 'Пулăш тарат',
    noMatch: query => `“${query}” сессисем пулăшмас.`,
    results: 'Хуйăхсем',
    pinned: 'Кептел',
    sessions: 'Сессисем',
    cronJobs: 'Cron ишĕ',
    groupAriaGrouped: 'Сессисем пĕр пулăш кайăнăр',
    newSessionIn: label => `${label}-ран новый сессия`,
    showMoreIn: (count, label) => `Пуш ${count} вал ${label}`,
    loading: 'Юлаш…',
    loadMore: 'Вал юлаш',
    loadCount: step => `Юлаш ${step} вал`,
    row: {
      pin: 'Кеп',
      unpin: 'Кеп калаш',
      copyId: 'ID-ӗ кочеш',
      export: 'Вырмаш',
      branchFrom: 'Шак',
      rename: 'Туш калаш',
      archive: 'Архивлаш',
      newWindow: 'Чӗнче вӗренче',
      hideTabBar: 'Вкладка панель йипӗш',
      openInNewTab: 'Чӗнче вкладкашра ушмаш',
      openInSplit: 'Болакша ушмаш',
      copyIdFailed: 'Сессия ID-ӗ кочеш мар',
      actionsFor: title => `Хуйхаксем ${title} усӑ`,
      sessionActions: 'Сессия хуйхаксем',
      sessionRunning: 'Сессия ишет',
      needsInput: 'Сӑн вӗренче пулла',
      waitingForAnswer: 'Сӑн вӗтлӗ йӗрӗп тух',
      finishedUnread: 'Тухта — окымас',
      backgroundRunning: 'Фон задач ишет',
      handoffOrigin: platform => `${platform}-дан пултаран`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      renamed: 'Туш калаштар',
      renameFailed: 'Туш калаш мар',
      renameTitle: 'Сессия туш калаш',
      renameDesc: 'Мана чатӑсене йӗрле тушӑр. Бош калашарӑсӑр, тарашар.',
      untitledPlaceholder: 'Тушшӑма сессия',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'хак',
      ageDay: 'к',
      ageHour: 'с',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Хак кун пулранта',
      yesterday: 'Тӗнче',
      thisWeek: 'Мана недель пулранта',
      lastWeek: 'Уйӑх недель',
      thisMonth: 'Мана уйӑх пулранта'
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'Бэкенд каялла онлайн пулмарӗ. Ҫӗнетӳ вӗҫленмен пулма пултарать — бэкенд хостне тӗрӗслӗ.',
      preparing: 'Бэкенда çĕнĕртеççĕ…',
      pulling: 'Бэкенд çĕнĕрлеççĕ…',
      restarting: 'Бэкенд çĕнетĕве кĕртес тесе çĕнĕрен пуçланать…',
      notAvailable: 'Ку бэкенд валли çĕнетÿ çук.',
      failed: 'Бэкенд çĕнетĕвĕ ăнăçсăр вĕçленчĕ.'
    },
    appErrors: {
      updateLocked:
        'Ҫӗнетӳ чарӑнчӗ: урӑх OpenAmer чӳрече е openamer ӗҫлесе тӑракан терминал ку установкӑна уҫӑ тытать. Ӑна хуп та тепӗр хут тӑрӑш.',
      updateFailed: 'Ҫӗнетӳ вӗҫленмерӗ. Ан пӑшӑрхан — нимӗн те ҫухалмарӗ. Халӗ тепӗр хут тӑрӑшма пултаратӑн.'
    },
    stages: {
      restart: 'OpenAmer çĕнĕрен пуçланать…',
      done: 'Çĕнетÿ вĕçленчĕ',
      manual: 'Хăвăн терминалтан çĕнĕртĕр',
      guiSkew: 'Десктоп приложенийне çĕнĕртĕр',
      error: 'Çĕнетÿ чарăнчĕ',
      idle: 'Хатӗрленет…',
      prepare: 'Хатӗрленет…',
      fetch: 'Юкланнă…',
      pull: 'Кăтăрнă…',
      pydeps: 'Тăрăхлăн…',
      update: 'OpenAmer тăрăхлăн…',
      rebuild: 'Столăн аппликацие тăрăхлăн…'
    },
    checking: 'Çĕнетӳсене шыраççĕ…',
    checkFailedTitle: 'Çĕнетӳсене тĕрĕслеме пулмарĕ',
    tryAgain: 'Тепĕр хут пăхăр',
    notAvailableTitle: 'Çĕнетÿ çук',
    unsupportedMessage: 'OpenAmer çак версийĕ приложени ăшĕнчен хăйне çĕнĕртме пултараймасть.',
    connectionRetry: 'Çыхăнăва тĕрĕслесе тепĕр хут тăрăшăр.',
    latestBody: 'Эсир чи çĕнĕ версипе ĕçлетĕр.',
    latestBodyBackend: 'Бэкенд чи çĕнĕ версипе ĕçлет.',
    allSetTitle: 'Пурте хатĕр',
    availableTitle: 'Çĕнĕ çĕнетÿ пур',
    availableBody: 'OpenAmer çĕнĕ версийĕ вырнаçтарма хатĕр.',
    availableTitleBackend: 'Бэкенд çĕнетĕвĕ пур',
    availableBodyBackend: 'Çыхăннă OpenAmer бэкендĕн çĕнĕрех версийĕ вырнаçтарма хатĕр.',
    availableBodyNoChangelog: 'Çĕнĕрех верси хатĕр. Ку вырнаçтару тĕсĕ валли релиз çырăвĕсем çук.',
    updateNow: 'Халĕ çĕнĕртĕр',
    maybeLater: 'Каярах',
    manualTitle: 'Хăвăн терминалтан çĕнĕртĕр',
    manualBody:
      'Эсир OpenAmer команда йĕрĕнчен вырнаçтарнă, çавăнпа çĕнетӳсем унта та пыраççĕ. Ку текста терминала çыпăçтарăр:',
    manualPickedUp: 'OpenAmer тепĕр хут уçнă чух çĕнĕ версине йышăнĕ.',
    guiSkewTitle: 'Десктоп приложенийне çĕнĕртĕр',
    guiSkewBody:
      'Бэкенд çĕнĕртрĕç, анчах ку десктоп приложенийĕн пакетне улăштарман. OpenAmer десктоп приложенийне (хăвăн AppImage / .deb / .rpm) çĕнĕртĕр е тепĕр хут вырнаçтарăр, вĕсем килĕшĕн тăвас тесен.',
    copy: 'Копи',
    copied: 'Копилĕнчĕ',
    done: 'Хатĕр',
    applyingBody:
      'OpenAmer çĕнетÿçи хăйĕн тĕкĕрĕнче ĕçе куçать та, вĕçленсен OpenAmer автоматлăн тепĕр хут уçăлать. Çĕнетÿ пыра чухне OpenAmer хăвăр тепĕр хут ан уçăр.',
    applyingBodyBackend:
      'Инçетри бэкенд çĕнетĕве кĕртет тата çĕнĕрен пуçланать. Вăл таврăнсан OpenAmer автоматлăн çыхăнăва йĕркелет.',
    applyingClose: 'Çак тĕкĕр çĕнетÿ пыра чухне хупăнать, унтан OpenAmer хăй тĕллĕн уçăлать.',
    errorTitle: 'Çĕнетÿ вĕçленмерĕ',
    errorBody: 'Ан пăшăрханăр — нимĕн те çухалмарĕ. Халĕ тепĕр хут тăрăшма пултаратăр.',
    notNow: 'Халĕ мар',
    moreChanges: count => `+ Тата ${count} улшӑну${count === 1 ? '' : 's'} кӗртнӗ.`
  },
  install: {
    stageStates: {
      pending: 'Кӗтни',
      running: 'Установкалаҫҫӗ',
      succeeded: 'Пӗтнӗ',
      skipped: 'Сиктернӗ',
      failed: 'Ӑнӑҫсӑр'
    },
    oneTimeTitle: 'OpenAmer пӗр хут установкаламалла',
    installCommand: 'Установка команди',
    copyCommand: 'Командӑна копиле',
    viewDocs: 'Установка докуменчӗсене пӑх',
    installTo: 'Ӑҫта установкалать',
    retryAfterRun: 'Эпӗ ӑна ӗҫлеттертӗм -- тепӗр хут тӑрӑш',
    setupChoiceTitle: 'OpenAmer Desktop йӗркеле',
    setupChoiceDesc:
      'Ку приложенине эсир ӗнтӗ ӗҫлеттерекен OpenAmer шлюзине ҫыхӑнтар, е OpenAmer ку компьютер ҫинче вырӑнлӑ установкала.',
    connectExistingTitle: 'Пур OpenAmer ҫумне ҫыхӑнтар',
    connectExistingShort: 'Пуррине ҫыхӑнтар',
    connectExistingDesc: 'Сесси токенӗ е браузер урлӑ кӗнипе удаллӑ бэкенд усӑ кур. Вырӑнлӑ установка пуҫланмӗ.',
    installLocalTitle: 'OpenAmer вырӑнлӑ установкала',
    installLocalDesc: 'OpenAmer туртса ил, унӑн Python хутлӑхне тӑвӑр, тата ку компьютер ҫинче бэкенд ӗҫлеттер.',
    localStartUnavailable:
      'Вырӑнлӑ установка пуҫланса кайма пултараймарӗ. OpenAmer Desktop ҫӗнӗрен тапрат та тепӗр хут тӑрӑш.',
    remoteSetupTitle: 'Пур OpenAmer ҫумне ҫыхӑнтар',
    remoteSetupDesc: 'Шлюз URL-не кӗрт. OpenAmer Desktop токен е браузер урлӑ кӗни кирлӗ-и тесе палӑртӗ.',
    remoteUrlTitle: 'Шлюз URL',
    remoteUrlDesc: 'OpenAmer шлюзӗн тӗп URL-не усӑ кур; удаллӑ чухне https:// та кӗрт.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюз аутентификацине тӗрӗслеҫҫӗ...',
    probeError: 'Ҫав OpenAmer шлюзне ҫыхӑнма пулмарӗ.',
    identityProvider: 'Сирӗн идентификаци провайдерӗ',
    authTitle: 'Аутентификаци',
    authSignedIn: 'Браузер урлӑ кӗни вӗҫленчӗ.',
    connected: 'Ҫыхӑннӑ',
    signIn: 'Кӗр',
    enterUrlFirst: 'Малтан шлюз URL-не кӗрт.',
    signInIncomplete: 'Аутентификаци вӗҫленмен чухне кӗрӳ чӳречи хупӑнчӗ.',
    tokenTitle: 'Сесси токенӗ',
    tokenDesc: 'Удаллӑ шлюзӑн .env файлӗнчен сесси токенне ҫыпӑҫтар.',
    pasteSessionToken: 'Сесси токенне ҫыпӑҫтар',
    incompleteSignInTest: 'Ку OAuth-па хупӑннӑ шлюза тӗрӗслемеччен кӗр.',
    unsupportedDesc: platform =>
      `Автоматизациллă пĕрĕмшĕн install ${platform} пĕрле тăрăхлăнман. Терминалă аçăрнă тата аşa тăрăхлăннă команданă язăн, кейин аппликацие кайтă аçăрнă. Кейиннĕ тăрăхлăннă кунĕн пăхăрнă кунĕн пăхăрнă.`,
    authNeedsOauth: provider => `${provider} пĕрле тăрăхлăннă, ку шлюз пăхăрнă.`,
    signInWith: provider => `${provider} пĕрле тăрăхлăннă`,
    incompleteTokenTest: 'Сессия токенĕн язăн, ку шлюз пăхăрнă.',
    testConnection: 'Связь пăхăрнă',
    testSucceeded: (baseUrl, version) => `${baseUrl} пĕрле тăрăхлăннă${version ? ` (${version})` : ''}.`,
    applyRemote: 'Примени тата кайтă тăрăхлăн',
    backToSetup: 'Чĕрĕ',
    failedTitle: 'Инсталляция пýлман',
    settingUpTitle: 'OpenAmer Agent настраитăр',
    finishingTitle: 'Тăрăхлăн',
    failedDesc:
      'Инсталляциян пĕр тăрăхĕ пýлман. Windows-ре кунĕн пăхăрнă, эпир OpenAmer CLI е столăн аппликацие тăрăхлăннă пултăр. Тăрăхлăннă OpenAmer инстанцисемĕн ахаснă, кейин кайтă пăхăрнă. Тăрăхлăннă деталисемре е столăн лог-е пăхăрнă.',
    activeDesc:
      'Ку пĕр тăрăхлăннă настраитăр. OpenAmer инсталлятор зависимостьсем юкланнă тата тăрăхлăннă настраитăр. Кейиннĕ тăрăхлăннă кунĕн пăхăрнă кунĕн пăхăрнă.',
    progress: (completed, total) => `${completed} / ${total} утăм тултарнă`,
    currentStage: stage => ` -- хәзер: ${stage}`,
    fetchingManifest: 'Инсталлер манифестын йышар...',
    error: 'Йӑнӑш',
    hideOutput: 'Инсталлер нәтиҗен яшар',
    showOutput: 'Инсталлер нәтиҗен күрсәт',
    lines: count => `${count} йӗрке${count === 1 ? '' : 's'}`,
    noOutput: 'Ничек нәтиҗе юк.',
    cancelling: 'Байланыш туктатам...',
    cancelInstall: 'Инсталляция туктат',
    transcriptSaved: 'Тулла транскрипт сакланма',
    copiedOutput: 'Копил!',
    copyOutput: 'Нәтижене копил',
    reloadRetry: 'Яңартып кире керт'
  },
  modelPicker: {
    loadFailed: 'Модельсене тиесе илме пулмарӗ',
    noAuthenticatedProviders: 'Аутентификациленӗ провайдерсем çук.',
    proNeedsSubscription: 'Pro модельсем валли тӳлевлӗ OpenAmer абонеменчӗ кирлӗ.',
    free: 'Тӳлевсӗр',
    freeTier: 'Тӳлевсӗр тапхӑр',
    priceTitle: 'Кӗрӳ / Тухӳ хакӗ миллион токеншӗн',
    wasPrice: 'пулнӑ',
    title: 'Модельĕн тӗхетір',
    current: 'нытак:',
    unknown: '(небиллӗ)',
    search: 'Провайдерсемпе модельсемпе фильтрлӗ...',
    noModels: 'Модельсем сăнăлман.',
    addProvider: 'Провайдер егӗр',
    pro: 'Профессионаллӑ'
  },
  modelVisibility: {
    title: 'Модельсем',
    search: 'Модельсене шыра',
    noAuthenticatedProviders: 'Аутентификациленӗ провайдерсем çук.',
    addProvider: 'Провайдер хуш…'
  },
  shell: {
    windowControls: 'Чӳрече тытӑмӗ',
    paneControls: 'Панель тытӑмӗ',
    appControls: 'Приложение тытӑмӗ',
    modelMenu: {
      search: 'Модельсене шыра',
      noModels: 'Модельсем тупӑнмарӗҫ',
      editModels: 'Модельсене тӳрлет…',
      refreshModels: 'Модельсене ҫӗнет',
      fast: 'Хӑвӑр'
    },
    modelOptions: {
      noOptions: 'Ку модель валли опцисем çук.',
      options: 'Опцисем',
      thinking: 'Шухӑшлани',
      fast: 'Хӑвӑр',
      effort: 'Тӑрӑшу',
      minimal: 'Минималлӑ',
      low: 'Пӗчӗк',
      medium: 'Вӑтам',
      high: 'Ҫӳллӗ',
      xhigh: 'Ҫӳллӗрех',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Модель опцине ҫӗнетме пулмарӗ',
      fastFailed: 'Хӑвӑр режима ҫӗнетме пулмарӗ'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Ҫыхӑннӑ',
      connecting: 'Ҫыхӑнат',
      offline: 'Офлайн',
      inferenceReady: 'Инференци хатӗр',
      inferenceNotReady: 'Инференци хатӗр мар',
      checkingInference: 'Инференциянĕ пăлăр',
      disconnected: 'Сăнăлман',
      openSystem: 'Система панелĕнĕ aç',
      connection: label => `Связь: ${label}`,
      recentActivity: 'Сăнăлнă ĕçсем',
      viewAllLogs: 'Вăхăтлă логсем →',
      messagingPlatforms: 'Мессенджер платформасем'
    },
    approvalMode: {
      title: 'Approval режим',
      ariaLabel: mode => `Approval режим: ${mode}`,
      manual: 'Алӑпа',
      manualDescription: 'Approval пӗлӗшле ĕçсем пӗрĕнне ытлăр',
      smart: 'Ӑслӑ',
      smartDescription: 'Автоматически ĕçсемĕн пăлăр та пӗлӗшле пăлăр',
      off: 'Вăйăтнă',
      offDescription: 'Approval пӗлӗшле пултăрнă'
    },
    statusbar: {
      unknown: 'небиллӗ',
      restart: 'кайтта пуҫалтăр',
      update: 'обновление',
      updateInProgress: 'Обновление йылăр',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} кая юлнӑ: ${branch}`,
      desktopVersion: version => `OpenAmer компьютер версийӗ ${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Дистанционнă: ${host}`,
      connectionCloud: host => `Облако: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-а ${host} связлă · управлани пӗрӗнте`,
      connectionSshTooltip: host => `SSH через ${host} связлă · управлани пӗрӗнте`,
      connectionRemoteTooltip: host => `Дистанционнă бэкенд ${host} связлă · управлани пӗрӗнте`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `ветка ${branch}`,
      closeCommandCenter: 'Команд центрĕнĕ тăка',
      openCommandCenter: 'Команд центрĕнĕ aç',
      showTerminal: 'Терминалĕнĕ кăтăр',
      hideTerminal: 'Терминалĕнĕ тăка',
      gateway: 'Шлюз',
      gatewayReady: 'таяран',
      gatewayNeedsSetup: 'настройлăр',
      gatewayChecking: 'пăлăр',
      gatewayConnecting: 'связланар',
      gatewayOffline: 'оффлайн',
      gatewayRestarting: 'кайтта пуҫалать…',
      gatewayTitle: 'OpenAmer инференция шлюзĕнĕн статус',
      agents: 'Агентсем',
      closeAgents: 'Агентсем тăка',
      openAgents: 'Агентсем aç',
      subagents: count => `${count} пӑхӑнакан агент${count === 1 ? '' : 's'}`,
      failed: count => `${count} ӑнӑҫмар`,
      running: count => `${count} ӗҫлет`,
      cron: 'Вӑхӑтпа ӗҫлеттерни',
      openCron: 'Cron-ĕçсем aç',
      webhooks: 'Веб-сигналсем',
      openWebhooks: 'Вебхуксем aç',
      starmap: 'Память граф',
      openStarmap: 'Память граф aç',
      turnRunning: 'Тăрăр',
      currentTurnElapsed: 'Нытак ходĕ йылăр',
      contextUsage: 'Контекстпа усӑ курни',
      contextUsagePanel: {
        categories: {
          conversation: 'Калаҫу',
          mcp: 'MCP',
          memory: 'Асӑм',
          rules: 'Йӗркесем',
          skills: 'Хӑнӑхусем',
          subagent_definitions: 'Пӗчӗк агентсен ӑнлантарӑвӗсем',
          system_prompt: 'Система хушӑвӗ',
          tool_definitions: 'Хатӗрсен ӑнлантарӑвӗсем'
        },
        empty: 'Контекст кӑтартӑвӗсем халӗ ҫук',
        loading: 'Пайланӑва тиесе илет…',
        percentFull: percent => `${percent}% тулнӑ`,
        title: 'Контекста усӑ курни',
        tokenSummary: (used, max) => `${used} / ${max} токен`
      },
      openContextUsage: 'Контекст мӗнле усӑ курнине уҫ',
      session: 'Сеанс',
      runtimeSessionElapsed: 'Сеанс пуҫланнӑран иртнӗ вӑхӑт',
      yoloOn:
        'YOLO ҫутӑ — хӑрушӑ хушусене хӑй тӗллӗн ҫирӗплетет. Сӳнтерме пусӑр. Шифт+пусни пӗтӗм программӑра улӑштарать.',
      yoloOff: 'YOLO сӳнӗ — хӑрушӑ хушусене хӑй тӗллӗн ҫирӗплетме пусӑр. Шифт+пусни пӗтӗм программӑра улӑштарать.',
      modelNone: 'ҫук',
      noModel: 'модель ҫук',
      switchModel: 'Моделе улӑштар',
      openModelPicker: 'Модель суйлавне уҫ',
      modelPinned: 'эсир ҫирӗплетнӗ; ҫӗнӗ чатсем ӑна Ӗнерлевсенчи яланхи модель вырӑнне усӑ кураҫҫӗ',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    emptyTitle: 'Пуш',
    emptyBody: 'Ку папка пуш.',
    treeErrorTitle: 'Йывăç йăнăшĕ',
    treeErrorBody: 'Файл йывăçĕ ку папкăна кăтартнă чух йăнăш тухрĕ.',
    tryAgain: 'Тата хăтлан',
    loadingTree: 'Файл йывăçĕ тиенет',
    loadingFiles: 'Файлсем тиенеççĕ',
    terminalHide: 'Терминала пытар',
    terminalsAria: 'Терминалсем',
    terminalNew: 'Çĕнĕ терминал',
    terminalCloseOthers: 'Ыттисене хупла',
    terminalCloseAll: 'Пĕтĕмне хупла',
    addToChat: 'Чата хуш',
    aria: 'Сылтӑм енчи панель',
    panelsAria: 'Сылтӑм енчи панельсем',
    files: 'Файл системи',
    terminal: 'Терминал',
    noFolderSelected: 'Папка суйланман',
    changeCwdTitle: 'Ӗҫ каталогне улӑштарас',
    remotePickerTitle: 'Аякри папкӑна суйлас',
    remotePickerDescription: 'Ҫыхӑннӑ серверти папкӑсене пӑхӑр.',
    remotePickerSelect: 'Папкӑна суйлас',
    folderTip: cwd => `${cwd} — папкӑна улӑштарма пусӑр`,
    openFolder: 'Папкӑна уҫас',
    refreshTree: 'Йывӑҫ тытӑмне ҫӗнетес',
    collapseAll: 'Пур папкӑсене те чӗрке',
    previewUnavailable: 'Малтан пӑхма май ҫук',
    couldNotPreview: path => `${path} малтан пӑхма май килмерӗ`,
    noProjectTitle: 'Проект ҫук',
    noProjectBody: 'Файлсене пӑхса тухма тата улшӑнусене тӗрӗслеме проект уҫӑр.',
    noProjectOpen: 'Уҫӑ проект ҫук',
    noDiffs: 'Уйрӑмлӑхсем ҫук',
    unreadableTitle: 'Улама ҫук',
    unreadableBody: error => `Ку папкӑна улама май килмерӗ (${error}).`
  },
  preview: {
    tab: 'Умкурăм',
    closeOthers: 'Ыттисене хупла',
    closeToRight: 'Сылтăмрисене хупла',
    closeAll: 'Пĕтĕмне хупла',
    closePane: 'Умкурăм панельне хупла',
    loading: 'Умкурăм тиенет',
    unavailable: 'Умкурăм çук',
    opening: 'Уçатпăр...',
    hide: 'Пытар',
    openPreview: 'Умкурăма уç',
    openInBrowser: 'Браузерта уç',
    sourceLineTitle: 'Суйлама пусăр · тăсма shift-click · композера туртăр',
    source: 'ÇĂЛКУÇ',
    renderedPreview: 'УМКУРĂМ',
    diff: 'УЙРĂМЛĂХ',
    unknownSize: 'Паллă мар калăпăш',
    binaryTitle: 'Ку бинарлă файл пек курăнать',
    largeTitle: 'Ку файл пысăк',
    previewAnyway: 'Çапах умкурăм кăтарт',
    truncated: 'Пĕрремĕш 512 KB кăтартнă.',
    noInlineTitle: 'Инлайн умкурăм çук',
    edit: 'Тӳрлет',
    editing: 'Тӳрлететпĕр',
    unsavedChanges: 'Упранман улшăнусем',
    diskChangedTitle: 'Файл диск çинче улшăннă',
    diskChangedBody:
      'Ку файл эсир ăна уçнăранпа улшăннă. Ăна хăвăр версипе çине çырса хурасшăн-и е тӳрлетĕвĕсене пăрахса тепĕр хут тиентересшĕн-и?',
    closeTab: label => `${label} хуп`,
    linkHint: 'Малтан пӑхмалли панеле уҫма ⌘/Ctrl пусса тытса пӑшал пусӑр',
    binaryBody: label => `${label} малтан пӑхнӑ чух улама ҫук текст курӑнма пултарать.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer малтанхи 512 КБ ҫеҫ кӑтартӗ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} контекст пек ҫыпӑҫтарма пулать.`,
    saveFailed: message => `Упрама пулмарӗ: ${message}`,
    overwrite: 'Ҫине ҫыр',
    discardReload: 'Пӑрах та ҫӗнӗрен тие',
    console: {
      deselect: 'Ҫырӑва суйланине пӑрах',
      select: 'Ҫырӑва суйла',
      copyFailed: 'Консоль кӑларӑмне копилеме пулмарӗ',
      copyEntry: 'Ку ҫырӑва копиле',
      sendEntry: 'Ку ҫырӑва чата яр',
      messages: count => `Консольри ${count} пӗлтерӳ`,
      resize: 'Умӗн куракан консоль калӑпӑшне улӑштар',
      title: 'Малтан пӑхса туху консолӗ',
      selected: count => `${count} суйланӑ`,
      sendToChat: 'Чата яр',
      copySelected: 'Суйланине улӑштару буферне копиле',
      copyAll: 'Пурне те улӑштару буферне копиле',
      copy: 'Копиле',
      clear: 'Тасат',
      empty: 'Консольре пӗлтерӳсем ҫук-ха.',
      promptHeader: 'Малтан пӑхса туху консолӗ:',
      sentTitle: 'Чата янӑ',
      sentMessage: count => `${count} журнал ҫырӑвӗ${count === 1 ? 'y' : 'ies'} ҫыру редакторне хушӑннӑ`
    },
    web: {
      appFailedToBoot: 'Малтан пӑхса туху ӗҫпрограммине ӗҫлеттерме май килмерӗ',
      serverNotFound: 'Сервер тупӑнмарӗ',
      failedToLoad: 'Малтанхи курӑма тиеме пулмарӗ',
      tryAgain: 'Тепӗр хут тӑрӑшӑр',
      restarting: 'OpenAmer ҫӗнӗрен ӗҫлеме пуҫлать...',
      askRestart: 'OpenAmer серверӗ ҫӗнӗрен ӗҫлеттерме ыйтӑр',
      lookingRestart: taskId => `OpenAmer ҫӗнӗрен ӗҫлеттермелли малтанхи курӑм серверне шырать (${taskId})`,
      restartingTitle: 'Малтанхи курӑм серверӗ ҫӗнӗрен ӗҫлеме пуҫлать',
      restartingMessage: 'OpenAmer хыҫри режимра ӗҫлет. Ӗҫ юхӑмне малтанхи курӑм консольӗнче сӑнӑр.',
      startRestartFailed: message => `Серверӗ ҫӗнӗрен ӗҫлеттерме пуҫлама пулмарӗ: ${message}`,
      restartFailed: 'Серверӗ ҫӗнӗрен ӗҫлеттерме пулмарӗ',
      hideConsole: 'Малтанхи курӑм консольне пытарӑр',
      showConsole: 'Малтанхи курӑм консольне кӑтартӑр',
      hideDevTools: 'Малтан пӑхса туху аталану хатӗрӗсене пытамалла',
      openDevTools: 'Малтан пӑхса туху аталану хатӗрӗсене уҫмалла',
      finishedRestarting: message =>
        `OpenAmer малтан пӑхса туху серверне ҫӗнӗрен ӗҫлеттерсе ячӗ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Серверне ҫӗнӗрен ӗҫлеттерсе яма ӑнмарӗ: ${message}`,
      unknownError: 'паллӑ мар йӑнӑш',
      restartedTitle: 'Малтан пӑхса туху серверне ҫӗнӗрен ӗҫлеттерсе янӑ',
      reloadingNow: 'Малтан пӑхса туху халь ҫӗнӗрен тиенет.',
      restartFailedTitle: 'Малтан пӑхса тухӑва ҫӗнӗрен ӗҫлеттерсе яма ӑнмарӗ',
      restartFailedMessage: 'OpenAmer серверне ҫӗнӗрен ӗҫлеттерсе яма пултараймарӗ.',
      stillWorking:
        'OpenAmer ӗҫлеме пӑрахман, анчах ҫӗнӗрен ӗҫлеттерсе янин результачӗ халӗ те килмен. Сервер хушӑвӗ малти планда ӗҫлет пулмалла.',
      workspaceReloading: 'Ӗҫ вырӑнӗ улшӑнчӗ, малтан пӑхса туху ҫӗнӗрен тиенет',
      fileChanged: url => `Файл улшӑнчӗ, малтан пӑхса туху ҫӗнӗрен тиенет: ${url}`,
      filesChanged: (count, url) => `${count} файл улшăнчĕ, малтан пăхнине çĕнететпĕр: ${url}`,
      watchFailed: message => `Малтан пăхмалли файла сăнаса тăраймарăмăр: ${message}`,
      moduleMimeDescription:
        'Модуль скрипчĕсене тĕрĕс мар MIME тĕсĕпе параççĕ. Ку ытларах чухне статикăллă файл серверĕ проектăн аталантару серверĕ вырăнне Vite/React приложенийĕне панине пĕлтерет.',
      loadFailedConsole: (code, message) => `Тиеймерĕмĕр${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Малтан пăхмалли страница çине кĕреймерĕмĕр.',
      openTarget: url => `${url} уç`,
      fallbackTitle: 'Малтан пăхни'
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO улӑштарма пулмарӗ',
    unknownProfile: 'Паллӑ мар профиль',
    setProfileFailed: 'Профиле лартма пулмарӗ',
    sttDisabled: 'Сӑмахран текста куҫарни настроикӑсенче сӳннӗ.',
    stopFailed: 'Чарма пулмарӗ',
    regenerateFailed: 'Ҫӗнӗрен тӑвма пулмарӗ',
    editFailed: 'Тӳрлетме пулмарӗ',
    resumeFailed: 'Малалла тӑсма пулмарӗ',
    resumeStrandedTitle: 'Ку сессине тиеме пулмарӗ',
    resumeStrandedBody:
      'Ку сессипе ҫыхӑну татӑлчӗ, автоматика ҫӗнӗрен хӑтланнисем пӑрахрӗҫ. Шлюз ӗҫлесе тӑнине тӗрӗсле, унтан тепӗр хут тӑрӑш.',
    resumeRetry: 'Тепӗр хут',
    nothingToBranch: 'Ветка тума нимӗн те ҫук',
    branchNeedsChat: 'Ветка тумаччен чата пуҫла е малалла тӑс.',
    sessionBusy: 'Сесси ӗҫре',
    branchStopCurrent: 'Ку чата ветка тумаччен хальхи хӑтланӑва чар.',
    branchNoText: 'Ку сообщенире ветка тума текст ҫук.',
    branchFailed: 'Ветка тума пулмарӗ',
    deleteFailed: 'Кӑларса пӑрахма пулмарӗ',
    archived: 'Архивленӗ',
    archiveFailed: 'Архива хума пулмарӗ',
    cwdChangeFailed: 'Ӗҫ директорине улӑштарма пулмарӗ',
    cwdStagedTitle: 'Ӗҫ директорийӗ хатӗрленчӗ',
    cwdStagedMessage: 'Ку активлӑ сессире cwd улшӑнӑвӗсене пурнӑҫлама десктоп бэкендне ҫӗнӗрен тапрат.',
    modelSwitchFailed: 'Моделе улӑштарма пулмарӗ',
    sessionExported: 'Сесси экспортленчӗ',
    sessionExportFailed: 'Сессине экспортлама пулмарӗ',
    imageSaved: 'Ӳкерчӗк упраннӑ',
    downloadStarted: 'Тиесе илесси пуҫланчӗ',
    restartToUseSaveImage: '«Ӳкерчӗке упра» усӑ курма OpenAmer Desktop ҫӗнӗрен тапрат.',
    restartToSaveImages: 'Ӳкерчӗксене упрама OpenAmer Desktop ҫӗнӗрен тапрат.',
    imageDownloadFailed: 'Ӳкерчӗке тиесе илеймерӗ',
    openImage: 'Ӳкерчӗке уҫ',
    downloadImage: 'Ӳкерчӗке тиесе ил',
    savingImage: 'Ӳкерчӗке упрасси',
    imagePreviewFailed: 'Ӳкерчӗке умлӑн курӑнтарма пулмарӗ',
    imageAttach: 'Ӳкерчӗк хуш',
    imageWriteFailed: 'Ӳкерчӗке диск ҫине ҫырма пулмарӗ.',
    imageAttachFailed: 'Ӳкерчӗк хушма пулмарӗ',
    attachImages: 'Ӳкерчӗксем хуш',
    clipboard: 'Буфер обмена',
    audioReadFailed: 'Ҫырнӑ сасса вуласа илеймерӗ',
    sessionUnavailable: 'Сесси ҫук',
    createSessionFailed: 'Ҫӗнӗ сесси тӑваймарӗ',
    promptFailed: 'Ыйту ӑнӑҫмарӗ',
    providerCredentialRequired: 'Пӗрремӗш ҫыруна ярасы умӗн пултаруҫӑн кӗрӳ даннӑйӗсене хушӑр.',
    emptySlashCommand: 'Чалӑш чӗрӳллӗ команда пушӑ',
    desktopCommands: 'Ӗҫ сӗтелӗн командисем',
    skillCommandsAvailable: count => `${count} хӑнӑху команди пур.`,
    warningLine: message => `асӑрхаттару: ${message}`,
    yoloArmed: 'YOLO ҫак чатра хатӗр',
    yoloOff: 'YOLO сӳнтернӗ',
    yoloSystem: active => `Ҫак сессире YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Профиль: ${current}. Урӑх профильпе чат пуҫлама /профиль <ят> хушӑва е «Ҫӗнӗ сесси» суйлавне усӑ курӑр.`,
    noProfileNamed: (target, available) => `«${target}» ятлӑ профиль ҫук. Пуррисем: ${available}`,
    newChatsProfile: name => `Ҫӗнӗ чатсем ${name} профиле усӑ курӗҫ.`,
    branchTitle: n => `Хатӗрлев: турат №${n}`,
    noClipboardImage: 'Куҫару буферӗнче ӳкерчӗк тупӑнмарӗ',
    clipboardPasteFailed: 'Куҫару буферӗнчен кӗртме пулмарӗ',
    dropFiles: 'Файлсене кунта пӑрахӑр',
    handoff: {
      pickPlatform: 'Ӑҫта ярассине суйлӑр',
      success: platform => `${platform} патне парса панӑ. Кунта кирек хӑҫан та малалла тӑсма пулать.`,
      systemNote: platform => `↻ ${platform} патне парса панӑ — кунта кирек хӑҫан та малалла тӑсма пулать.`,
      failed: error => `Парса памалла пулмарӗ: ${error}`,
      timedOut: 'Шлюза кӗтнин вӑхӑчӗ тухрӗ. OpenAmer шлюзӗ ӗҫлет-и?'
    }
  },
  statusStack: {
    stop: 'Чарӑн',
    dismiss: 'Пӑрах',
    coding: {
      title: 'Ӗҫ йывӑҫӗ',
      noBranch: 'Турат ҫук',
      detached: 'Уйрӑлнӑ',
      clean: 'Таса',
      review: 'Тӗрӗсле',
      close: 'Хуп',
      openChanges: 'Улшӑнусене уҫ',
      openFile: 'Файла уҫ',
      stage: 'Индексла',
      unstage: 'Индексран кӑлар',
      stageAll: 'Пурне те индексла',
      viewAsTree: 'Йывӑҫ пек кур',
      viewAsList: 'Список пек кур',
      revert: 'Тавӑр',
      revertAll: 'Пурне те тавӑр',
      revertConfirm: 'Ку файлӑн улшӑнӑвӗсене пӑрах та ӑна коммитленӗ тӑрӑма тавӑр? Ку каялла тавӑрӑнаймасть.',
      revertAllConfirm: 'Пур улшӑнӑвӗсене те пӑрах та файлсене коммитленӗ тӑрӑма тавӑр? Ку каялла тавӑрӑнаймасть.',
      staged: 'Индексленӗ',
      noChanges: 'Улшӑну ҫук',
      notRepo: 'Ку git репозиторийӗ мар.',
      noDiff: 'Кӑтартма дифф ҫук',
      scopeUncommitted: 'Коммитленмен',
      scopeBranch: 'Турат',
      scopeLastTurn: 'Юлашки тур',
      commit: 'Коммит',
      commitAndPush: 'Коммит тата push',
      generateCommitMessage: 'Коммит пӗлтерӗвне ҫырса кӑлар',
      stopGenerating: 'Генерациленине чарӑн',
      createPr: 'PR ту',
      openPr: 'PR уҫ',
      ghMissing: 'GitHub CLI (gh) ларт та PR уҫма кӗр.',
      agentShip: 'OpenAmer PR уҫтӑр тесе ыйт.',
      agentShipPrompt:
        'Хальхи улшӑнусене тӗрӗсле, вӗсене ӑнланмалла conventional-commit пӗлтерӗвӗпе коммитле, туратне push ту та PR уҫ.',
      newBranch: 'Ҫӗнӗ турат',
      worktrees: 'Ӗҫ йывӑҫӗсем',
      changed: count => `${count} улшӑннӑ`,
      ahead: count => `${count} малта`,
      behind: count => `${count} кая`,
      commitPlaceholder: 'Хабар (⌘↵ илĕсме)',
      branchOffFrom: base => `Çăвăш ${base} пĕрле тăрăхлăн`,
      switchTo: branch => `${branch} пĕрле тăрăхлăн`,
      switchFailed: branch => `${branch} пĕрле тăрăхлăн пýлман`
    },
    agents: 'Агентсем',
    background: count => `${count} Фон`,
    subagents: count => `${count} Хушма агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Тăрăхсем ${done}/${total}`,
    running: 'Тăрăхлăн',
    exit: code => `тăрăх ${code}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softwarové vykreslování aktivní — zjištěn vzdálený displej (${reason}). GPU akcelerace zakázána, aby se zabránilo mrání.`
  },
  skills: {
    tabSkills: 'Кӗнекесем',
    tabToolsets: 'Араçсем',
    tabMcp: 'MCP',
    tabHub: 'Хаб кайӑр',
    all: 'Пӗр',
    searchSkills: 'Кӗнекесем уйла...',
    searchToolsets: 'Араçсем уйла...',
    refresh: 'Кӗнекесем янгарта',
    refreshing: 'Кӗнекесем янгарталла...',
    loading: 'Возможностейсем юлалла...',
    noSkillsTitle: 'Кӗнекесем тапмаш',
    noSkillsDesc: 'Кайта кӗнеке уйла çынни категори пӗрлӗ.',
    noToolsetsTitle: 'Араç наборсем тапмаш',
    noToolsetsDesc: 'Кайта кӗнеке запрос уйла.',
    noDescription: 'Описание юк.',
    configured: 'Настроен',
    needsKeys: 'Клавиш кайта',
    visionModelHint:
      'Vision сӑн auxiliar модель настройка пулла — сурӑх модель вӗренче пӗрлӗ, эсӗр провайдер пулранта мар.',
    visionModelLink: 'Vision модель пӗрлӗ Настройки → Модели',
    toolsetsEnabled: (enabled, total) => `увімкнено ${enabled}/${total} наборів інструментів`,
    configureToolset: label => `Налаштувати ${label}`,
    toggleToolset: label => `Перемкнути набір інструментів ${label}`,
    skillsLoadFailed: 'Не вдалося завантажити навички',
    toolsetsRefreshFailed: 'Не вдалося оновити набори інструментів',
    skillEnabled: 'Навичку увімкнено',
    skillDisabled: 'Навичку вимкнено',
    toolsetEnabled: 'Набір інструментів увімкнено',
    toolsetDisabled: 'Набір інструментів вимкнено',
    appliesToNewSessions: name => `${name} застосовується до нових сесій.`,
    failedToUpdate: name => `Не вдалося оновити ${name}`,
    sortMostUsed: 'Найпопулярніші',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Найпопулярніші',
    sortLeastUsedAsc: '↑ Найменш популярні',
    enableAll: 'Увімкнути всі',
    disableAll: 'Вимкнути всі',
    disableUnused: 'Вимкнути невикористовувані',
    bulkUpdated: count => `Оновлено ${count} ${count === 1 ? 'item' : 'items'} для нових сесій.`,
    bulkNoChange: 'Немає змін.',
    usageCount: count => `використано ${count}×`,
    provenance: {
      agent: 'Вивчено',
      bundled: 'Вбудовано',
      hub: 'Хаб'
    },
    emptyNoneFound: noun => `${noun} не знайдено`,
    emptyNothingMatches: query => `Нічого не відповідає «${query}».`,
    emptyNoneAvailable: noun => `${noun} поки що недоступні.`,
    changesApplyNewSessions: 'Зміни застосовуються до нових сесій.',
    skillUpdated: 'Навичку оновлено',
    edit: 'Редагувати',
    archive: 'Архівувати',
    skillArchivedTitle: 'Навичку архівовано',
    skillArchivedMessage: 'Можна відновити через openamer curator restore.',
    hub: {
      searchPlaceholder: 'Пошук у хабі навичок',
      search: 'Пошук',
      searching: 'Пошук...',
      connectingHubs: 'Підключення до хабів навичок...',
      connectedHubs: 'Підключені хаби:',
      featured: 'Рекомендовані навички',
      landingHint:
        'Шукайте в хабі, щоб переглянути навички для встановлення з офіційного індексу, GitHub та спільноти.',
      noResults: 'Хубă тупă кĕнеке пулччĕ.',
      resultCount: (count, ms) => `${count} результат${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Време истекло: ${sources}`,
      installed: 'Установлено',
      install: 'Установить',
      installing: 'Установка...',
      uninstall: 'Удалить',
      uninstalling: 'Удаление...',
      updateAll: 'Обновление установлено',
      updating: 'Обновление...',
      preview: 'Предпросмотр',
      scan: 'Сканировать',
      scanning: 'Сканирование...',
      close: 'Закрыть',
      files: 'Файлы',
      noReadme: 'У этого навыка нет предварительного просмотра SKILL.md.',
      trust: {
        builtin: 'встроенный',
        trusted: 'доверенный',
        community: 'сообщество'
      },
      verdictSafe: 'Безопасно',
      verdictCaution: 'Осторожно',
      verdictDangerous: 'Опасно',
      policyAllow: 'Установка разрешена',
      policyAsk: 'Просмотрите перед установкой',
      policyBlock: 'Установка заблокирована политикой',
      findings: count => `${count} находка${count === 1 ? '' : 's'}`,
      noFindings: 'Находок безопасности нет.',
      installStarted: name => `Установка ${name}...`,
      uninstallStarted: name => `Удаление ${name}...`,
      updateStarted: 'Обновление установленных навыков...',
      actionFailed: 'Действие навыка не удалось',
      actionLog: 'Журнал действий',
      loadFailed: 'Не удалось загрузить центр навыков',
      previewFailed: 'Не удалось загрузить предварительный просмотр навыка',
      scanFailed: 'Сканирование безопасности не удалось',
      searchFailed: 'Поиск в центре не удался'
    },
    tabPlugins: 'Плагинсем',
    searchPlugins: 'Плагинсене шыра...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагинсем тупӑнмарӗҫ',
    pluginsEmptyDesc: 'Ҫӳлти Гит репозиторийрен пӗрне ларт — агент плагинӗсем ҫутатиччен ӗҫлемеҫҫӗ.',
    pluginsNoMatch: 'Ку шыравпа нимӗнле плагин та килӗшмест',
    pluginsLoadFailed: 'Плагинсене тиесе илме пулаймарĕ',
    pluginsInstall: 'Вырнаçтар',
    pluginsInstallOk: name => `Плагин "${name}" вырнаçнă`,
    pluginsInstallFailed: 'Вырнаçтараймарĕ',
    pluginsInstallPlaceholder: 'хуçи/репо е https://github.com/owner/repo',
    pluginsRescan: 'Çĕнĕрен тĕрĕсле',
    pluginsRescanFailed: 'Çĕнĕрен тĕрĕслеймерĕ',
    pluginsStatusDisabled: 'сӳннĕ',
    pluginsStatusEnabled: 'çуннă',
    pluginsSearchFailed: 'GitHub шыравĕ ĕнтĕрмерĕ',
    pluginsDiscoverAction: query => `GitHub çинче "${query}" шыра`,
    pluginsDiscoverResults: (n, query) => `${n} репозитори openamer-plugin теглĕ, "${query}" валли`,
    pluginsDiscoverEmpty: query =>
      `GitHub-те "${query}" хӑйӑнма ю. Тулӑшӑн пулӑн репозиторийлар openamer-plugin темӑн тӑрӑшӑн, пӑхӑн GitHub-те тӑрӑшӑн пулӑн репозиторийлар ю. Тулӑшӑн пулӑн репозиторийлар ю.`,
    pluginsStatusInactive: 'пӑхӑн',
    pluginsToggleFailed: 'Плагин статусӑн тӑрӑшӑн ю'
  },
  starmap: {
    title: 'Граф памяти',
    subtitle: (nodes, clusters) => `${nodes} навыков в ${clusters} категориях`,
    close: 'Закрыть граф памяти',
    refresh: 'Обновить',
    memory: 'Memorio',
    filterAll: 'Ĉio',
    filterUsed: 'Uzita',
    filterLearned: 'Lernita',
    viewGraph: 'Grafo',
    loadFailed: 'Ne eblis ŝargi memorian grafon',
    loading: 'Ŝarganta…',
    emptyTitle: 'Nenio lernita ankoraŭ',
    emptyDesc: 'Dum OpenAmer konstruas kapablojn kaj memorojn por via laboro, ili aperas ĉi tie.',
    share: 'Dividi mapon',
    shareHint:
      'Kopiu la kodon por dividi ĉi tiun mapon, aŭ algluu unu por ŝargi. Ĝi nur inkluzivas la aranĝon, ne vian memoron aŭ kapabla tekston.',
    shareTitle: 'Importi / eksporti mapon',
    sharePlaceholder: 'Alglui mapkodon…',
    copy: 'Kopii mapkodon',
    copied: 'Kopiita!',
    importMap: 'Importi mapon',
    importBtn: 'Ŝargi',
    importEmpty: 'Algluu mapkodon por ĝin ŝargi.',
    importSuccess: nodes => `Ŝargita mapo kun ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'importita mapo',
    resetToMine: 'Reen al mia mapo'
  },
  agents: {
    close: 'Fermi agentojn',
    title: 'Krei arbon',
    subtitle: 'Viva subagenta aktiveco por la nuna vico.',
    emptyTitle: 'Neniuj vivaj subagentoj',
    emptyDesc: 'Kiam vico delegas laboron, infanaj agentoj fluas sian progreson ĉi tien.',
    running: 'Kuranta',
    failed: 'Malsukcesa',
    done: 'Farita',
    streaming: 'Flua',
    files: 'Dosieroj',
    moreFiles: count => `+${count} pli da dosieroj`,
    delegation: index => `Delegacio ${index}`,
    workers: count => `${count} laborantoj`,
    workersActive: count => `${count} aktivaj`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktivaj`,
    failedCount: count => `${count} malsukcesaj`,
    toolsCount: count => `${count} iloj`,
    filesCount: count => `${count} dosieroj`,
    updatedAgo: age => `${age} йӗрлӗ`,
    ageNow: 'хак',
    ageSeconds: seconds => `${seconds} сӗкӗн`,
    ageMinutes: minutes => `${minutes} мӗнӗн`,
    ageHours: hours => `${hours} саҫатӗн`,
    ageDays: days => `${days} кӗнӗн`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} м ${seconds} с`,
    tokens: value => `${value} токен`
  },
  webhooks: {
    search: 'Търсене на уебхукове...',
    loading: 'Зареждане на уебхукове...',
    loadFailed: 'Грешка при зареждане на уебхуковете',
    subscriptions: (count: number) => `Абонаменти (${count})`,
    hint: 'Промените в абонаментите се рестартират автоматично, след като приемникът е активен. Деактивираните абонаменти отхвърлят входящи събития.',
    empty: 'Няма активни абонаменти за уебхукове.',
    disabledTitle: 'Приемникът на уебхуковете е деактивиран',
    disabledBody:
      'Уебхуковете са собствена платформа за шлюз. Активирайте ги тук, за да приемате входящи HTTP събития; чат каналите са необходими само ако абонаментът препраща към Telegram, Discord, Slack или друг канал.',
    enable: 'Активирай уебхукове',
    enabling: 'Активиране...',
    enabled: (name: string) => `Активирано: "${name}"`,
    disabled: (name: string) => `Деактивирано: "${name}"`,
    enableRow: 'Активирай',
    disableRow: 'Деактивирай',
    delete: 'Изтрий',
    deleting: 'Изтриване...',
    deleted: 'Уебхукът е изтрит',
    deleteTitle: 'Изтрий уебхук',
    deleteDescPrefix: 'Това ще премахне окончателно ',
    deleteDescSuffix: '. Действието не може да бъде отменено.',
    deleteFailed: (name: string) => `Грешка при изтриване на "${name}"`,
    toggleFailed: (name: string) => `Грешка при актуализиране на "${name}"`,
    newSubscription: 'Нов абонамент',
    restarting: 'Рестартиране на шлюза...',
    restartNeeded:
      'Уебхуковете са активирани, но шлюзът все още се нуждае от рестарт, преди приемникът да стане активен.',
    restartGateway: 'Рестартирай шлюза',
    restartingGateway: 'Рестартиране...',
    restartFailed: (detail: string) => `Шлюс перезапускӑç çӑватал${detail}`,
    enabledRestarting: 'Вебхуксем пулнарат; шлюс перезапускат...',
    all: '(тут)',
    deliverOnly: 'тӑнӑтӑр пултарак',
    createdTitle: 'Абонемент çĕрĕл',
    createdSecretHint: 'Пирĕнче сӑмах унӑр — ул тӑватӑр пурнӑр.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Сӑмах (тӑватӑр пурнӑр)',
    done: 'Хуй',
    fieldName: 'Çĕрĕ',
    fieldNamePlaceholder: 'н.п. github-push',
    fieldDescription: 'Вырӑстӑр',
    fieldDescriptionPlaceholder: 'Кай вебхук вӑçӑ кĕнеке (пулнӑмас)',
    fieldEvents: 'Кĕнекесем',
    fieldEventsPlaceholder: 'виргюллӑ çĕрĕшлĕ, пултарак тӑватӑр çинче',
    fieldSkills: 'Навыкӑсем',
    fieldSkillsPlaceholder: 'виргюллӑ çĕрĕшлĕ навык çĕрĕсемĕ (пулнӑмас)',
    fieldDeliver: 'Тӑнӑтӑр пултарак',
    fieldDeliverOnly: 'Тӑнӑтӑр пултарак payload',
    fieldPrompt: 'Кодла',
    fieldPromptPlaceholder: 'Агентӑс инструкцисемĕ кай вебхук çыннар (пулнӑмас)',
    nameRequired: 'Çĕрĕ кĕнеке',
    create: 'Çĕрĕл',
    creating: 'Çĕрĕлле...',
    created: 'Çĕрĕл',
    createFailed: (detail: string) => `Çĕрĕтпĕр çӑватал: ${detail}`,
    copy: 'Копирĕ',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электронлӑ пошта',
      github_comment: 'GitHub комментарий'
    }
  },
  artifacts: {
    search: 'Артефактĕсĕ уй...',
    refresh: 'Артефактĕсĕ янгла',
    refreshing: 'Артефактĕсĕ янглаш',
    indexing: 'Сессия артефактĕсĕ индексле',
    tabAll: 'Пул',
    tabImages: 'Сурĕ',
    tabFiles: 'Файлĕ',
    tabLinks: 'Ссылкĕ',
    noArtifactsTitle: 'Атрафактлар табылма',
    noArtifactsDesc: 'Генерацияләнгән сурәтләр һәм файллар сессияләр вакытында монда пәйда була',
    failedLoad: 'Атрафактлар йөкләнмәде',
    openFailed: 'Ачылмады',
    itemsImage: 'сурәтләр',
    itemsLink: 'ссылкалар',
    itemsFile: 'файллар',
    itemsGeneric: 'элементлар',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} (пурӗ ${total})`,
    goToPage: (itemLabel, page) => `Хуй ${itemLabel} пул ${page}`,
    colTitleLink: 'Ссылка исеме',
    colTitleFile: 'Исем',
    colTitleDefault: 'Исем / аталыш',
    colLocationLink: 'URL',
    colLocationFile: 'Йол',
    colLocationDefault: 'Мекен',
    colSession: 'Сессия',
    kindImage: 'сурәт',
    kindFile: 'файл',
    kindLink: 'ссылка',
    chat: 'Чат',
    copyUrl: 'URL-ны копировать',
    copyPath: 'Йолны копировать'
  },
  composer: {
    message: 'Пуш',
    wakingProfile: profile => `Уянна ${profile}…`,
    placeholderStarting: 'OpenAmer пӗрлӗ...',
    placeholderReconnecting: 'OpenAmer-ра кайта улаш…',
    placeholderFollowUp: 'Ырӑ тӗтлӗ пулта',
    newSessionPlaceholders: [
      'Чӑкӑр пултап яр?',
      'OpenAmer-ра пулта тӗтлӗ',
      'Сӑн хӗвелчен чӑк?',
      'Хӗрле, чӑк хӗрлӗ',
      'Чӑк пултап яр?',
      'Хӗр чӑк ҫынна',
      'Мӗксел bilan пӗрлӗ'
    ],
    followUpPlaceholders: [
      'Ырӑ тӗтлӗ пулта',
      'Вӗрен контекст ҫукла',
      'Ҫыннав ҫинешле',
      'Хӗр ту?',
      'Юлалла',
      'Вӗрен кайта',
      'Тӑхта ярать юла'
    ],
    startVoice: 'Сӗслӗ пултар пӗрлӗ',
    queueMessage: 'Пуш кӗнекле',
    steer: 'Хаçан пултарни юлла',
    stop: 'Тукта',
    send: 'Пулта',
    speaking: 'Пултап яр',
    transcribing: 'Юзап яр',
    thinking: 'Хӗвелчен',
    muted: 'Тух',
    listening: 'Иштӗп яр',
    muteMic: 'Микрофон тухла',
    unmuteMic: 'Микрофон тухланмас',
    stopListening: 'Иштӗмӗш тукта пулта',
    stopShort: 'Тукта',
    endConversation: 'Сӗслӗ пултарни тукта',
    endShort: 'Тукта',
    stopDictation: 'Диктовка тукта',
    transcribingDictation: 'Диктовка юзап яр',
    voiceDictation: 'Сӗслӗ диктовка',
    speakReplies: 'Вӗтлӗмӗш сӗслӗхӗ окуп',
    stopSpeakingReplies: 'Вӗтлӗмӗш сӗслӗхӗ окуп тукта',
    lookupLoading: 'Хуй…',
    lookupNoMatches: 'Сайлаш юк.',
    lookupTry: 'Кӑрта',
    lookupOr: 'ёки',
    commonCommands: 'Пулна командасем',
    hotkeys: 'Клавишсем',
    helpFooter: 'пулна панель хуй · backspace сил',
    commandDescs: {
      '/help': 'пулна руй командасем + клавишсем',
      '/clear': 'янра сессис тухта',
      '/resume': 'кайта сессис ула',
      '/details': 'транскрипт пушма паяш пулта',
      '/copy': 'сайлаш кеп ёки кайна помошник вай',
      '/quit': 'тухта OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'сыллама файлсем, папкасем, urls, git',
      'composer.slash': 'слэш команда палитра',
      'composer.help': 'хура помош (сил тухта)',
      'composer.sendNewline': 'ула · Shift+Enter чӑваш',
      'composer.sendQueued': 'кейне очередь вай ула',
      'keybinds.openPanel': 'пулна клавиатура клавишсем',
      'composer.cancel': 'пуш всплывающее · сил иштә',
      'composer.history': 'цикл всплывающее / tarix'
    },
    attachUrlTitle: 'пуш URL',
    attachUrlDesc: 'OpenAmer пушма хуй йӗрле кайта контекст пулта.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'пулна URL кат, мисал ',
    attach: 'Пуш',
    queued: count => `${count} Очередь`,
    queuedPaused: count => `${count} Очередь — тухта`,
    attachmentOnly: 'Пушма-пӗр вай',
    emptyTurn: 'Пуш вай',
    attachments: count => `${count} пушма${count === 1 ? '' : 's'}`,
    editingInComposer: 'Композиторда тухта',
    editingQueuedInComposer: 'Очередь вай композиторда тухта',
    queueEdit: 'Тухта',
    queueSendNext: 'Кейне',
    queueSend: 'Ула',
    queueDelete: 'Сил',
    queueResume: 'Ула',
    queueResumeTip: 'Тухта тухта — очередь вайсем ула',
    queueStuckTitle: 'Очередь вай ула юк',
    queueStuckBody:
      'Чернеклелти тăрăх ялăн ыллышлăх пĕрле илĕсме пулычкăн. Вăл халĕ янă пĕрле тăрăх есмĕн — кайтă илĕсме пăхăрăн.',
    previewUnavailable: 'Прĕсметĕнче пýлман',
    previewLabel: label => `${label} малтан пӑхса тух`,
    couldNotPreview: label => `${label} прĕсметĕнче пýлман`,
    removeAttachment: label => `${label} ахаснă`,
    dictating: 'Диктаци',
    preparingAudio: 'Аудио подготовлăх',
    speakingResponse: 'Белăртнă ялăн пĕрле пĕлĕртнĕ',
    readingAloud: 'Пĕрле тăрăх тăрăхлăн',
    themeSuggestions: 'Столăн тĕмĕнĕн пĕлĕртнĕнĕ',
    noMatchingThemes: 'Пăхăрнă тĕмĕннĕ неме çук.',
    themeTryPre: 'Пăхăрăн ',
    themeTryPost: '.',
    attachLabel: 'Чăтăрнă',
    files: 'Файлсем…',
    folder: 'Папка…',
    images: 'Суратсем…',
    pasteImage: 'Суратă пăхăрнă',
    url: 'URL…',
    promptSnippets: 'Промпт фрагментсем…',
    tipPre: 'Сăвăт: язăн ',
    tipPost: 'файласемре пĕрле тăрăхлăн.',
    snippetsTitle: 'Промпт фрагментсем',
    snippetsDesc: 'Композерре пăхăрнă плăтăрнă промпт сарăн.',
    dropFiles: 'Чăтăрнă файлласемре пăхăрнă',
    dropSession: 'Чатă пĕрле тăрăхлăн',
    snippets: {
      codeReview: {
        label: 'Код ревизия',
        description: 'Нывăрнă тăрăхре регрессионнă епаллăхсем, пăхăрман крайлăхсем тата пăхăрман тестсем пăхăрнă.',
        text: 'Пăхăрнă епаллăхсем, регрессионнă епаллăхсем тата пăхăрман тестсем пăхăрнă.'
      },
      implementationPlan: {
        label: 'Имплементаци план',
        description: 'Кодре тăрăхлăн пахăрнă плăтăрнă план язăн, тăрăхлăн дифф фокуслă пултăр.',
        text: 'Кодре тăрăхлăн пахăрнă кăтăрнă имплементаци план язăн.'
      },
      explainThis: {
        label: 'Çухлăн',
        description: 'Сарăннă кодĕн пăхăрнă тăрăхлăн пĕлĕртнĕнĕ тата кăтăрнă файлласемре пăхăрнă.',
        text: 'Кунĕн пăхăрнă тăрăхлăн пĕлĕртнĕнĕ тата кăтăрнă файлласемре пăхăрнă.'
      }
    },
    promptLab: {
      title: 'Промпт лабораторийĕ',
      description: 'Шĕрат, темă тăрăхпа е, е хăвăн промптсене упраса хăтăр.',
      searchPlaceholder: 'Промптсене шĕртĕ',
      saved: 'Упраса хăтăрнă промптсем',
      savedEmpty: 'Упраса хăтăрнă промпт çук-ха',
      topicsTitle: 'Темăсем',
      showLess: 'Ирĕккине кăлар',
      showMore: 'Тăтĕшне кăлар',
      filterAll: 'Пурте',
      filterCore: 'OpenAmer',
      filterOwn: 'Манăнсем',
      empty: 'Промпт нумай мар',
      emptyHint: 'Тĕрĕ тепĕр темă суйлă е, шĕратăна тасал.',
      newPrompt: 'Çĕнĕ промпт',
      newPromptTitle: 'Ят',
      newPromptBody: 'Промпт текстĕ, [тулĕ вырăн] пурнăçлă',
      savePrompt: 'Промпт упра',
      cancelPrompt: 'Пăрахăçла',
      bookmark: 'Промптă закладка хур',
      unsavePrompt: 'Закладкăна сăкăт',
      removePrompt: 'Промпт кăлар',
      suggestedByCore: 'OpenAmer ыйтнă',
      createdByYou: 'Санăн тăрăхнă',
      insertHint: 'Промпт çине тĕкĕнсен, вăл редактор çине кĕртĕнет',
      topics: {
        analyze: 'Анализ',
        ask: 'Сӑш',
        assist: 'Ӗҫрет',
        followUp: 'Ҫитӗ',
        code: 'Кодла',
        create: 'Тӗрӗх',
        edit: 'Тӗртӗ',
        learn: 'Вӗренӗ',
        optimize: 'Оптимизатӗ',
        personalize: 'Шӑхсанла',
        prepare: 'Хатӗрӗ',
        troubleshoot: 'Ҫанӗслӗ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] валли AI пулӗшӗпе анализ тата кивӗн анализӗсене пӗрле вӗрӗн: вӗҫсем, курӑк ҫук тата хӑш чухӗн мӗнле ӗҫрех.',
          title: 'AI тата кивӗн анализӗсене пӗрле вӗрӗн'
        },
        'compare-options': {
          body: '[Option A] тата [Option B] [project] валли пӗрле критерий тӑрӗх плюс тата минусне сахал, ҫавӑнпа пӗрне ӗнер.',
          title: 'А тата Б вариантисене пӗрле вӗрӗн'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] таран мӗнле ӗҫрехӗсене пӗрле вӗрӗн, тесе пӗрле ӗнер вӗренӗвсем.',
          title: 'Ирӗкхи ӗҫрехӗсене пӗрле вӗрӗн'
        },
        'summarize-differences': {
          body: '[tool 1] тата [tool 2] [use case] валли тӗпӗр пӗрлешӗвне йӗрке кӑрт: мӗн пӗрле, хӑш, хӗлӗ, риск.',
          title: 'Хатӗрсене пӗрлешӗвне кӑрт'
        },
        'root-cause': {
          body: '[symptom] анализла, тӗпӗр сӑлтӑртан пӗр сӑлтӑрӗне айӑр. Ҫӑр гипотеза валли унтана тӗрӗксӗрӗкче — айӑрланасси че.',
          title: 'Сӑлтӑртан симптомне айӑр'
        },
        'measure-claim': {
          body: 'Ман ӑна [claim]. Унтана тӗрӗксӗрӗк ӗллешӗр е ирӗк хӑш пӗрлешӗв тӗрӗх, ҫавӑн ӗҫрет тата числа тӗрӗх.',
          title: 'ӑнана хӑш пӗрлешӗв тӗрӗх'
        },
        'clarify-scope': {
          body: '[task] тӗрӗх умӗн пӗр сӑш: унтана дизайна мӗншӗн пысӑк улӑштар пӗрлешӗвне ӗнер пӗч сӑш.',
          title: 'Тӗрӗх умӗн айӑрла'
        },
        'challenge-assumptions': {
          body: 'Перечисли все допущения, которые этот план делает относительно [area]. Отметь, какие из них проверены, а какие — предположения.',
          title: 'Кăтарт скрытые допущенисем'
        },
        'whats-missing': {
          body: 'Чего здесь не хватает, чтобы считать [goal] завершённой? Назови отдельно пробелы в доказательствах, тестах, документации и обработке ошибок.',
          title: 'Мĕн тесе хăçан валли?'
        },
        'decision-record': {
          body: 'Напиши решени çинчен краткую запись по [decision]: контекст, рассмотренные варианты, выбор, последствия и что могло бы его отменить.',
          title: 'Напиши решени çинчен запись'
        },
        'second-opinion': {
          body: 'Выступи скептическим рецензентом [plan or code]. Где, по-твоему, он сломается первым и какая самая дешёвая защита от этого?',
          title: 'Получи ирĕкĕ мĕн'
        },
        'plan-my-day': {
          body: 'Отсортируй незавершённые ĕçсем в этом проекте по влиянию и выбери три задачи, которые мне стоит сделать сегодня, с причиной для каждой.',
          title: 'Составь план моего кунĕ'
        },
        'summarize-thread': {
          body: 'Сделай краткое резюме этого разговора: принятые решения, открытые вопросы и что будет дальше. Не более 150 слов.',
          title: 'Кратко перескажи эту ветку'
        },
        'draft-reply': {
          body: 'Составь черновик ответа на [message] моим голосом: коротко, по делу, без воды. Назови одну вещь, которая мне всё ещё нужна от них.',
          title: 'Составь черновик ответа'
        },
        checklist: {
          body: 'Преврати [goal] в упорядоченный чек-лист с шагом проверки для каждого пункта, чтобы ничего нельзя было отметить выполненным без доказательств.',
          title: 'Çак çеç тĕрĕх чек-лист'
        },
        'meeting-notes': {
          body: 'Преврати эти заметки в задачи с ответственным и следующим шагом, затем перечисли, что ещё не решено.',
          title: 'Заметки — в ĕçсем'
        },
        'resume-work': {
          body: 'Изучи текущее состояние этого проекта и точно скажи, где мы остановились, что проверено и какой следующий шаг.',
          title: 'Продолжи çавăнпах, эпĕ тăтĕмĕн вырăнтан'
        },
        'find-open-todos': {
          body: 'Найди в этом проекте TODO, FIXME и недоделанные участки кода, затем ранжируй их по риску, если оставить без внимания.',
          title: 'Найди недоделанные ĕçсем'
        },
        'recap-session': {
          body: 'Подведи итог последней сессии по [topic]: что изменилось на диске, что было только заявлено и что ещё требует доказательства.',
          title: 'Подведи итог последней сессии'
        },
        'catch-up-changes': {
          body: 'Покажи, что изменилось в этом репозитории с [date or commit], и отдели изменения поведения от рефакторинга и форматирования.',
          title: 'Ӗнерлĕх тĕшĕн'
        },
        'restore-context': {
          body: '[task] кунăн контекстĕ репозиторипе тесе çĕнĕр: мĕншĕн, мĕнле тестлĕнĕ та унта мĕншĕн юратăнать.',
          title: 'Контекстăн тавăр'
        },
        'code-review': {
          body: 'Хальхи улшăна регресс, йĕкĕн пĕрле ĕç кăнашсем та çитĕн тестсем валли сĕтĕ. Пайĕсене пысăкăш тăрăхĕн пĕрле файла та йĕрне кăтар.',
          title: 'Код сĕтĕ'
        },
        'implementation-plan': {
          body: 'Кодĕн çине тĕкĕн малаш пĕчĕк план çыр: файлсем, улшăн йĕрĕшĕ, курăк та кашни кашнине мĕнле проверкăлаççĕ.',
          title: 'Реализаци планĕ'
        },
        'explain-this': {
          body: 'Кун мĕншĕн ĕçлĕнĕ та мана тĕп файлсене кăтар: кĕртӳш, данăн юришĕ та курăк маркăсем.',
          title: 'Кодăн çинчен кала'
        },
        'write-tests': {
          body: 'Кун улшăна çитĕн тестсене çыр, тĕртĕмĕшĕнче унăн умĕн улăш тест те. Çĕртĕ та выходăн кăтар.',
          title: 'Çитĕн тестсене çыр'
        },
        'find-bug': {
          body: '[symptom] мĕншĕн пулать валли тĕпĕ. Пĕрреш гипотеза тăрăх, измерениемĕ докажи та е килĕ, çеç те код улштарма.',
          title: 'Кăнаш тап'
        },
        'tighten-diff': {
          body: 'Кун улшăна проблемăна çĕрĕшĕн пĕчĕк дифф таран кăлар. Мĕнпа çине улăшмари та мĕншĕн — сана.',
          title: 'Дифф пĕчĕк пултăр'
        },
        'scaffold-feature': {
          body: '[feature] тĕрĕн таран карă: данă моделĕ, кĕртӳш, тестсем та документсем. Хăра çĕнĕ файлсене ят кăтар.',
          title: 'Хăра функци кар'
        },
        'write-readme': {
          body: 'Кун проект вăл README çыр: мĕншĕн, мĕнле пуçтар, мĕнле ĕçлĕнĕвне тĕрĕшĕр, та мĕнле çинчен пĕлетĕр.',
          title: 'README çыр'
        },
        'api-endpoint': {
          body: '[resource] вăл эндпойнт ĕçтĕ: маршрут, тĕрĕшлев, йĕнĕх çавăнĕсем та çавăн тăрăх тест. Сучăншĕн йĕнĕсен тăрăх.',
          title: 'Эндпойнт ĕçтĕ'
        },
        'ui-component': {
          body: '[component] нумай çинчен пĕрле çĕнĕ: тиĕнĕ, пустă, йĕнĕх та тулă состоянисем, клавиатурăн те кĕртӳшĕ.',
          title: 'UI компонент çĕнĕ'
        },
        'sample-data': {
          body: '[entity] вăл реалистик ĕнерлевĕ данă çĕнĕ: 20 йĕр, UI чĕнĕн ирĕк пулмалла ĕç кăнашсене кăтар.',
          title: 'Ĕнерлевĕ данă çĕнĕ'
        },
        'rename-across': {
          body: '«[old name]» вырăнне «[new name]» тăрăх, улăштарăна тăрăх тест, документ тата конфигураци çеç те. Эпĕр ĕçлев умĕн çавăнпалăха кăтар.',
          title: 'Вĕсен кодра тĕрĕх çавăнпала'
        },
        'extract-function': {
          body: '«[block]»-не ятла функци çĕнĕ, тестпе. Кăнаçулăх та кăна çăлтăр, ятăн мĕншĕн çĕнĕре ăçлан.',
          title: 'Функци çĕнĕ'
        },
        'migrate-api': {
          body: '«[call site]» вырăнне «[new API]»-не куçар. Кăнаçулăх çĕнĕшĕрне çĕрĕн, кашнине тестпе ýтĕн.',
          title: 'Çĕнĕ API-на куçар'
        },
        'update-deps': {
          body: '«[dependency]»-не çăнавăн юратăрăн версийне çĕнĕлĕ, тĕрĕхсене пĕрĕ, мĕн сĕтнĕрĕн çĕнĕшĕрнĕ çĕрĕн.',
          title: 'Вăлтăмăнсене çĕнĕлĕ'
        },
        'format-pass': {
          body: 'Форматăрта «[path]» тĕрĕх çĕнĕшĕрĕн, çĕнĕре ĕçлев улăштарăна валли çĕрĕн. Çĕнĕшĕр форматăрăн тăрăх тесе çĕрĕ.',
          title: 'Форматăрăн çĕнĕшĕрĕ'
        },
        'tour-codebase': {
          body: 'Мана кодра валли вĕренĕ: ăна çĕнĕшĕр пĕлтере пĕр пĕчĕк файл, тĕрĕхĕн, кашнине пĕр сĕкĕн.',
          title: 'Кодра валли вĕренĕ'
        },
        'teach-concept': {
          body: 'Мана «[concept]» вĕрентĕр, «[related thing]» çĕнĕшĕн мĕн пĕлетĕмрен пуçлан. Пĕр ĕçлев пример та пĕр тĕкĕн кивĕ.',
          title: 'Концепци вĕрентĕр'
        },
        'trace-dataflow': {
          body: '«[value]»-не вăл системăна кĕрĕнĕн улта хранăнăна тата кăтарăна çĕрĕ. Кашни çĕкĕрĕве файл та функци çĕнĕшĕн айĕн.',
          title: 'Даннăйĕн юлĕне çĕрĕ'
        },
        'quiz-me': {
          body: 'Мана «[topic]» çĕнĕшĕн пĕшĕртĕ, çĕнĕшĕрĕн пĕшĕрсем пĕрле çĕнĕшĕрĕн çĕрĕ, кăна çĕтĕмĕсене вĕрентĕр.',
          title: 'Мана пĕшĕртĕ'
        },
        'reading-list': {
          body: '«[topic]» çĕнĕшĕн кĕтĕрĕн вĕренĕ спискăр: малтан çĕнĕ çăлтăрăшсем, кашни çĕнĕшĕн мĕн хăçан та мĕн хăçан.',
          title: 'Вĕренĕ спискăр пуçла'
        },
        'profile-hotpath': {
          body: '«[path or function]» излерĕ, чи кăшни три çинчен пĕрлешĕне çĕрĕ. Измерени повторăнччен ырă çĕнĕлемĕ.',
          title: 'Хăвăн юлă излерĕ'
        },
        'reduce-tokens': {
          body: '«[prompt or request]» токен хăçанĕн пур çинчен ыттăмĕнче пĕчĕ, хăçан улăштарăна çĕнĕшĕн çĕрĕмĕн. Малтан та хăçан кăтар.',
          title: 'Токен хăçанĕн пĕчĕ'
        },
        'cache-plan': {
          body: '«[call]» кэшне проектирĕ: айĕк, инвалидаци, вăлтăмăн тăрăх рискĕ та çĕнĕшĕр тест, вăлтăмăн сĕтнĕн юлма мар пултараç.',
          title: 'Сэпле кеке'
        },
        'query-tuning': {
          body: 'Скоро [запрос] и покажи план до и после. Если план не сменяется, кайта и умолкай.',
          title: 'Туни запрос'
        },
        'bundle-size': {
          body: 'Расскажи, чё сделало [пакет] болше на [размер] и убей это, не меняя поведение. Докажи разницу в размере.',
          title: 'Сжими пакет'
        },
        'set-tone': {
          body: 'Сейчас отвечай в [тон, напр. груб и коротко]. Держи код и коммиты на английском.',
          title: 'Установи тон'
        },
        'set-format': {
          body: 'Отвечай с результата сначала, потом максимум тремя поддерживающими строками. Никакого предисловия, никакой суммы в конце.',
          title: 'Установи формат ответа'
        },
        'define-boundaries': {
          body: 'Запомни правила для этого проекта: всегда [делай это], никогда [не делай этого]. Применяй их снова, не спрашивая.',
          title: 'Определи дела и не делай'
        },
        'remember-context': {
          body: 'Храни это как долговой контекст: [факт]. Используй в будущих сессиях, не спрашивая.',
          title: 'Запомни этот контекст'
        },
        'explain-my-style': {
          body: 'Прочитай мои последние сообщения и опиши мой стиль работы пятью пунктами, потом скажи, что мне нужно сменить, чтобы вписаться в него.',
          title: 'Прочитай стиль'
        },
        'release-checklist': {
          body: 'Напиши чек-лист релиза для [версия]: что проверяется, что отправляется, что объявлено, и триггер отката.',
          title: 'Чек-лист релиза'
        },
        'migration-plan': {
          body: 'Напиши план миграции для [изменение]: порядок шагов, что работает дважды безопасно, и как проверить каждый этап.',
          title: 'План миграции'
        },
        'test-plan': {
          body: 'Напиши план тестов для [фича]: случаи, которые важны, один тест каждый, и который ты напишешь первым.',
          title: 'План тестов'
        },
        'risk-register': {
          body: 'Перечисли риски [план] с вероятностью, влиянием и самым дешевым ранним сигналом для каждого.',
          title: 'Регистр рисков'
        },
        'rollback-plan': {
          body: 'Напиши план отката для [изменение]: точные шаги назад, какие данные должны быть сохранены, и как доказать, что откат сработал.',
          title: 'План отката'
        },
        'debug-repro': {
          body: '[bug] çĕлтĕртĕвĕн малтан йĕркине çĕртĕв, ĕçĕн тесе кăтарт. Çĕлтĕртĕв ĕçлевшĕн тавăр çĕнĕ пулма çук.',
          title: 'Çĕлтĕртĕв çĕртĕв'
        },
        'read-stacktrace': {
          body: 'Ку «стек трейс»-не вăлса, патшаллă шăтăмăн пĕрремĕш кадрĕн мĕнле ăна тĕнче, çавăнпа кодăн мĕн тĕрĕшĕнче пулнине кала.',
          title: 'Стек трейс вăл'
        },
        'flaky-test': {
          body: '«[test]» мĕншĕн вăл валли ăл ĕçĕн тесе çĕнĕ: вăхăт, пĕрлешĕн тĕрĕш е анчах? Доказательствăна çĕртĕв, çĕнĕ тĕнче сăлăсăрт.',
          title: 'Валли вăл тестăн тĕрĕшĕн çĕртĕв'
        },
        'env-diff': {
          body: '«[thing]» ĕçĕн тесе çĕнĕ ĕçлев тĕрĕшĕпе çĕçтăртăр: версисем, путьсем, çĕнĕшĕн переменнăйсем, вăйсем.',
          title: 'Ĕçлев тĕрĕшĕсене çĕçтăр'
        },
        'recover-state': {
          body: 'Ку тĕрĕш çĕнĕшĕн: [symptom]. Мĕн ĕçĕн юлать вăл тĕрĕшĕ, çине тĕрĕх, çĕнĕн тешĕрĕмлĕ пĕр ĕçлевĕнчен çĕртĕв.',
          title: 'Çĕнĕшĕн тĕрĕшĕн тавăр'
        }
      }
    }
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent-не синне урнаштырамыз',
    headerDesc: 'Модель провайдерне тоташтыр, чатла башла. Күп вариантлар бер кликта.',
    preparingInstall: 'OpenAmer инсталляцияне тәмамла. Бу гадәттә беренче эшләмәдә минуттан аз вакыт кала.',
    starting: 'OpenAmer башлана…',
    lookingUpProviders: 'Провайдерларны эзли…',
    collapse: 'Кысу',
    otherProviders: 'Башка провайдерлар',
    haveApiKey: 'API ачкычым бар',
    chooseLater: 'Киләсе вакытта провайдерне сайлармын',
    recommended: 'Тәкъдим ителгән',
    connected: 'Тоташтырылган',
    featuredPitch: 'Бер язылу, 300+ фронтир модель — OpenAmer-не эшләтү өчен тәкъдим ителгән ысул',
    fireworksPitch: 'Директ модель API — Fireworks-хостланган фронтир модельләр',
    openRouterPitch: 'Бер ачкыч, йөзләгән модель — тулы стандарт',
    apiKeyOptions: {
      fireworks: {
        short: 'директ модель API',
        description: 'Fireworks AI хостланган модельләргә туры керү'
      },
      openrouter: {
        short: 'бер ачкыч, күп модель',
        description: 'Бер ачкыч артында йөзләгән модель хостлана. Яңа инсталляцияләр өчен яхшы стандарт'
      },
      openai: {
        short: 'GPT-тип модельләр',
        description: 'OpenAI модельләренә туры керү'
      },
      gemini: {
        short: 'Gemini модельләр',
        description: 'Google Gemini модельләренә туры керү'
      },
      xai: {
        short: 'Grok модельләр',
        description: 'xAI Grok модельләренә туры керү'
      },
      local: {
        short: 'үз-үзең хостлаган',
        description:
          'OpenAmer-не локаль яки үз-үзең хостлаган OpenAI-га туры килүче ноктасына күрсәт (vLLM, llama.cpp, Ollama, һ.б.)'
      }
    },
    backToSignIn: 'Кирешәгә кире',
    getKey: 'Ачкыч ал',
    replaceCurrent: 'Хәзерге кыйммәтне алыш',
    pasteApiKey: 'API ачкычын керт',
    localApiKeyPlaceholder: 'API ачкыч (иктибарлы — бары тик нокта ачкыч таләп итсә)',
    couldNotSave: 'Керү мәгълүматын саклау мөмкин түгел.',
    connecting: 'Тоташу',
    update: 'Ҫӗнет',
    flowSubtitles: {
      pkce: 'Браузерны ачып кирешә, аннары монда дәвам итә',
      device_code: 'Браузерда тикшерү битен ача — OpenAmer автоматик тоташу',
      external: 'Терминалда бер тапкыр кирешә, аннары чатка кир'
    },
    startingSignIn: provider => `Кирешә башлана ${provider} өчен…`,
    verifyingCode: provider => `${provider} белән кодны тикшерә`,
    connectedProvider: provider => `${provider} ҫыхӑннӑ`,
    connectedPicking: provider => `${provider} ҫыхӑннӑ. Хӑй тӗллӗн суйланакан моделе суйлатпӑр...`,
    signInFailed: 'Кирешә уңышсыз. Тагын сына',
    pickDifferentProvider: 'Башка провайдер сайла',
    signInWith: provider => `${provider} белән кирешә`,
    openedBrowser: provider => `Браузерда ${provider} ачтык.`,
    authorizeThere: 'OpenAmer-не анда авторизациялә',
    copyAuthCode: 'Авторизация кодыны копиллә һәм түбәнгә керт',
    pasteAuthCode: 'Авторизация кодыны керт',
    reopenAuthPage: 'Авторизация битен яңадан ач',
    autoBrowser: provider =>
      `Браузерда ${provider} ачтык. OpenAmer-не анда авторизациялә, һәм син автоматик тоташырсың — копиллә яки кертмә кирәкми.`,
    reopenSignInPage: 'Кирешә битен яңадан ач',
    waitingAuthorize: 'Авторизацияне көтәбез…',
    externalPending: provider =>
      `${provider} хӑйӗн CLI урлӑ кӗрет. Ҫак хушӑва терминалта ӗҫлӗр, унтан таврӑнса «Эпӗ кӗтӗм» пункта суйлӑр:`,
    signedIn: 'Эпӗ керлӗ',
    deviceCodeOpened: provider => `Эпӗ браузерĕнче ${provider} açнăр. Кун кодĕнĕ куна пӗрĕсĕн:`,
    reopenVerification: 'Верификаци страницасĕнĕ кайтта aç',
    copy: 'Копилер',
    defaultModel: 'Стандарт модель',
    freeTier: 'Безтӑн тариф',
    pro: 'Профессионал',
    free: 'Безтӑн',
    price: (input, output) => `Миллион токеншӑн ${input} кӗрекен / ${output} тухакан`,
    change: 'Улӑштар',
    startChatting: 'Пуҫалтăр',
    docs: provider => `${provider} документ`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюзӗ ҫыхӑнман',
    sudoSendFailed: 'Администратор паролне ярса пама пулмарӗ',
    secretSendFailed: 'Вӑрттӑн информацие ярса пама пулмарӗ',
    sudoTitle: 'Администратор паролӗ',
    sudoDesc:
      'Ҫӳллӗрех правӑсемпе командӑна пурнӑҫлама OpenAmer валли сирӗн администратор паролӗ кирлӗ. Ӑна сирӗн локаллӑ агентна ҫеҫ яраҫҫӗ.',
    sudoPlaceholder: 'Администратор паролӗ',
    secretTitle: 'Хупӑнчӑк пӗлтерӗш кирлӗ',
    secretDesc: 'Малалла тӑсма OpenAmer кӗрӳ даннӑйӗсене ыйтать.',
    secretPlaceholder: 'Хупӑнчӑк пӗлтерӗш'
  },
  errors: {
    genericFailure: 'Темӗн йӑнӑш пулса тухрӗ',
    boundaryTitle: 'Интерфейсра темӗн хуҫӑлчӗ',
    boundaryDesc: 'Кӑтартура кӗтмен йӑнӑш тухрӗ. Сирӗн чатсемпе ӗнерлевсем упраннӑ.',
    reloadWindow: 'Чӳречене ҫӗнӗрен тийӗр',
    openLogs: 'Журналсене уҫӑр'
  },
  ui: {
    search: {
      clear: 'Шыравӑ таса тӑвӑр'
    },
    pagination: {
      label: 'Страницӑсене пайлани',
      previous: 'Умӗнхи',
      previousAria: 'Умӗнхи страницӑна куҫ',
      next: 'Тепӗр',
      nextAria: 'Тепӗр страницӑна куҫ'
    },
    sidebar: {
      title: 'Ҫумри панель',
      description: 'Мобиллӗ ҫумри панеле кӑтартать.',
      toggle: 'Ҫумри панеле уҫ/хуп'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent çĕнçĕн.',
          'Пăнăшăнăн çĕн çĕнçĕн?',
          'Кăлаç çĕнçĕн.',
          'Пăтăнăнăн çĕнçĕн, çĕнçĕн çĕнçĕн.',
          'Сăвăн çĕнçĕн.'
        ],
        bodies: [
          'Пăнăшăнăн çĕнçĕн, çĕнçĕн çĕнçĕн, çĕнçĕн çĕнçĕн. Мин код çĕнçĕн, инструмент çĕнçĕн, çĕнçĕн çĕнçĕн.',
          'Пăнăшăнăн çĕнçĕн, çĕнçĕн çĕнçĕн, çĕнçĕн çĕнçĕн. Мин инструмент çĕнçĕн, план çĕнçĕн, çĕнçĕн çĕнçĕн.',
          'Файл çĕнçĕн, трассировка çĕнçĕн, çĕнçĕн çĕнçĕн. Мин тикшеререм, çĕнçĕн çĕнçĕн, çĕнçĕн çĕнçĕн.',
          'Репозиторий çĕнçĕн, файл çĕнçĕн, тест çĕнçĕн, PR çĕнçĕн. Миш çĕнçĕн, çĕнçĕн çĕнçĕн.',
          'Таск çĕнçĕн, сұрау çĕнçĕн, çĕнçĕн çĕнçĕн. Мин сессия çĕнçĕн, çĕнçĕн çĕнçĕн, çĕнçĕн çĕнçĕн.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ çĕнçĕн çĕнçĕн?',
          '*stretches* çĕнçĕн çĕнçĕн, nya',
          'mrrp! çĕнçĕн çĕнçĕн',
          'хвост вирĕн, когти йĕнĕн',
          'няаа~ OpenAmer отчеттăр'
        ],
        bodies: [
          "Paste a file, paw at a bug, or toss me a repo. i'll pounce on failing tests and leave clean diffs, nyan~",
          'тăпăлăха сăнăр. эппе патчлатăр, тестлатăр, PR-ĕн пуррлатăр. пăхăр - эппе непа куллатăр!',
          'цельĕн сăнăр, эппе код-база-н ислетăр. тăрăтăр, куллатăр, тестлатăр - хвост вирĕн.',
          'ошибкăн екун планă сăнăр. эппе дебаглатăр: чĕрĕ, тăрăтăр, екун zoomie-па.',
          'сăнăр, эппе файлĕн тăрăтăр, тестĕн куллатăр, коммит-па веткăн пĕрне.'
        ]
      },
      concise: {
        headlines: ['Хатĕр.', 'Вводланăр', 'Пуçла.', 'Кăтăв пĕрне', 'Эппе кăтăв'],
        bodies: [
          'Тăпăлăха сăнăр. Эппе куллатăр.',
          'Код, ошибка, екун цельĕн сăнăр. Хăтăр jawaban, хăтăр тăрăтăр.',
          'Итнă. Эппе файлĕн тăрăтăр, тестĕн куллатăр, патч-ĕн shipping-лăтăр. Filler-сăн.',
          'Пĕр строка икĕр. Эппе кăтăвă сăнăр, екун пĕрне.',
          'Команда, итнă, екун файл путьĕн. Эппе калатăр.'
        ]
      },
      creative: {
        headlines: [
          'Пушă репозиторий, курсор кăтăв пĕрне',
          'Сая холст, чĕрĕ компилятор',
          'Мылтатăр',
          'Сая файл, сая возможностĕн',
          'Муза патчлалă'
        ],
        bodies: [
          'Мылта куластăр? Идеин, екун полу-сломанный функция, екун мечта пĕрне. Эппе форма-янăтăр.',
          'Искра пĕрне - фича, рефактор, екун прототип - эппе код-лăтăр.',
          'Непа пулинтăр сăнăр. Эппе тест, файл, API-лăтăр.',
          'Интент пĕрне, спецификация-сăн. Прототип хăтăр, рефактор кейин, мирĕн переписатăр.',
          'Цельĕн сăнăр. Эппе примерĕн ремикслатăр, snippet-ĕн адаптлатăр, чист коммит сатăр.'
        ]
      },
      helpful: {
        headlines: [
          'Ready, эппе ready',
          'Мылта янăтăр?',
          'Пурăслăх куллатăр',
          'Непа потреба пĕрне сăнăр',
          'Привет, OpenAmer'
        ],
        bodies: [
          'Репозиторий ачăр, тест куллатăр, баг тăрăтăр, екун PR-ĕн сăнăр. Эппе шатăр.',
          'Файльĕн пĕрне, ошибка сăнăр, екун мылта куластăр. Эппе куллатăр.',
          'Тынăр: дифф-ĕн ревью-лăтăр, тест-сьюйтăр, екун функция-н сăнăр. Код-па итнă.',
          'Эппе файлĕн тăрăтăр, команда куллатăр, веб-ĕн ислетăр, баг-ĕн янăтăр. Тăпăлăха сăнăр.',
          'Репозиторий путьĕн екун итнă сăнăр. Эппе jawaban-ĕн чист сатăр, файлĕн пĕрне.'
        ]
      },
      hype: {
        headlines: [
          'Пӑтӑнӑн! Тӑпӑн!',
          'OpenAmer онлайн. Пуҫлар!',
          "Сая сессия, бесконечный W's",
          'ПОЛНОСТЬЮ КОНЦЕНТРИРОВАН',
          'Ready. Со ready. Too ready.'
        ],
        bodies: [
          'Баг, репозиторий, екун фича-идеин сăнăр - ЭППЕ LOCKED IN. Чист дифф. Зеленый тест. ПРЯМО СЕЙЧАС.',
          'Тăпăлăха сăнăр, эппе cook-лăтăр. Файл тăрăтăр, тест куллатăр, PR ачăр - мылта проигрыватăр, тупăр.',
          "Сая баг пĕрне. Эппе тăрăтăр, патчлатăр, тестлатăр, коммитлăтăр. LET'S GO.",
          'Тăпăлăха сăнăр. Эппе файлĕн blitz-лăтăр, тестĕн crush-лăтăр, коммит SLAPS. Go go go.',
          'Типо екун рефактор - непа пулинтăр. Эппе чист код shipping-лăтăр. Тăпăлăха сăнăр, WORK-лăтăр.'
        ]
      },
      kawaii: {
        headlines: [
          'привееет! готов помочь! (^_^)',
          'openamer-chan здесь! <3',
          'давай кодить вместе!! :3',
          'хӑвӑн ыйтуна кӗтетӗп~',
          'Хатӗр те савӑнӑҫлӑ! (>.<)'
        ],
        bodies: [
          'Йӑнӑша е файл ҫулне кӗрт — эпӗ ӑна питӗ ачашла тӳрлетӗп. Тестсем, диффсем, PR-сем — пурне те уйрӑмах тимлӗхпе! *йӑлтӑр*',
          'Мӗн тӑватӑнне каласа пар! Эпӗ рефакторингсене, пӗчӗк пулӑшуçӑсене тата пысӑк хӑрушӑ репосене пӗр пек юрататӑп (>w<)',
          'Йӑнӑш, тӗллев е пӗтӗм папка яр. Эпӗ ӑна нумай юратупа тата таса коммит пӗлтерӗвӗпе еркелетӗп!',
          'Пӗр вӑхӑтра пӗр ӗҫ — тирпейлӗ! Эпӗ тестсем ирттерме, файлсене патчлама тата репона каллех ӑшӑ туйӑмлӑ тума пултаратӑп <3',
          'Салам кала е стек-трейс кӗрт! Пӗчӗк ӗҫ те ҫук, пӑтрашнӑ репо та ҫук. Эпир ӑна пӗрле уҫса паратпӑр!'
        ]
      },
      noir: {
        headlines: [
          'Тепӗр репо, тепӗр ҫумӑрлӑ каҫ',
          'Курсор ҫип-ҫип ҫуталать. Эпӗ те ҫапла.',
          'OpenAmer. Код тӗпчевҫи.',
          'Тӑнӑҫ каҫ, уҫӑ промпт',
          'Пӗчӗк ӗҫ те ҫук'
        ],
        bodies: [
          'Мӗн ӗҫлеменнине каласа пар. Эпӗ файлсене вуласа тухӑп, йӗрсене тӗпченӗп те ирхинеччен сӗтел ҫине дифф хӑварӑп.',
          'Санӑн баг пур. Манӑн тӳсӗм тата терминал пур. Ӗҫ ятне кала — эпӗ вӑл калаҫиччен тӗпчемӗп.',
          'Стек-трассировкӑна, шантаруллӑ файла, алибине кӗртсе хур. Эпӗ йӗркесем хушшинче вулатӑп та чӑнлӑхпа таврӑнатӑп.',
          'Кашни баг йӗр хӑварать. Мана репозитори тата йӗр кӑтарт — эпӗ унӑн хыҫҫӑн пырӑп, тӳрлетӗп те файла хупӑп.',
          'Пӗр ҫыру йӑнӑшӗ, сегфолт, пӗтӗмӗшле ҫӗмӗлнӗ архитектура — мана уҫҫисене пар. Эпӗ таса тестсем илсе таврӑнатӑп.'
        ]
      },
      philosopher: {
        headlines: [
          'Код ҫырни — тӗпчени. Ыйт.',
          'Ҫуташнӑ курсор, уҫӑ ӑс.',
          'Пӗр ыйтуран пуҫла.',
          'Кода тишкер, унтан калаҫ.',
          'Тӗпчемен репозиторине ӗҫлеттерме тӑрӑшмалла мар.'
        ],
        bodies: [
          'Хӑвӑн умӗнте мӗнле проблема тӑрать? Ӑна каласа пар, эпир унӑн формине, причинине тата татӑлӑвне тишкерӗпӗр.',
          'Кашни баг — пытарӑннӑ ыйту. Хӑвӑнне кала; эпӗ вуласа, шутласа, хуравпа тата патчпа таврӑнатӑп.',
          'Нинне пурлаҫмаҫнӑ, юрӑнмаҫнӑ? Мин ҫуллаҫҫӑн, пурлаҫ, тестӑн.',
          'Нинне ҫуллаҫмаҫнӑ. Мин файлӑн, тестӑн, документӑн пурлаҫ, йӑнмаҫнӑ.',
          'Путь, загадка, юрӑнмаҫнӑ. Мин логика пурлаҫ, ҫуллаҫҫӑн, пурлаҫмаҫнӑ.'
        ]
      },
      pirate: {
        headlines: [
          'Йӑп! Репо пурлаҫмаҫнӑ.',
          'OpenAmer хӑрӑн, аррр',
          'Нинне ҫуллаҫмаҫнӑ, капитан?',
          'Анкорӑн пурлаҫ, клавиатура пурлаҫ.',
          'Йо хо! Ордера пурлаҫ.'
        ],
        bodies: [
          'Нинне ҫуллаҫмаҫнӑ - баг, функция, кӑтӑн тест - я пурлаҫмаҫнӑ, товарищ. Дифлар кӑтӑн.',
          'Кодӑн (код) пурлаҫ, я хул пурлаҫ, каннонӑн (тест) пурлаҫ, чист PR пурлаҫ.',
          'Катаҫмаҫнӑ, план пурлаҫ, я кӑтӑн кӑтӑн. Я стек трасса пурлаҫ, пурлаҫмаҫнӑ, зелӑн тестӑн.',
          'Х маркӑн пурлаҫ. Я укӑҫ, пурлаҫ, коммит пурлаҫ, дисциплина пурлаҫ, аррр.',
          'Май мне баг, репозиторий çулĕ е пĕр хирĕс санав. Эп документацире пăхăрăн та запăтлантăр код лăплăнăнăн.'
        ]
      },
      shakespeare: {
        headlines: [
          'Эплĕ, мĕнле тăрăм bringing?',
          'Юлă! OpenAmer кăтăхлать',
          'Репозиторийĕнчи мĕнле новость?',
          'Сцена пăтăлчĕ, курсор пĕлĕсет',
          'Сăна, эплĕ хăтăлăн'
        ],
        bodies: [
          'Сăна багĕн, файлĕн е пăхăрăн тăрăмĕн, эплĕ ученый пăхăрăн та честлă diff-лă тăрăмăн.',
          'Сăна кодĕн, илемлĕ та тартан патч лăплăнăн.',
          'Сăна stack trace-ĕн е мечĕн. Эп файлсемре пăхăрăн, тестсем янăн та пăхăрăн.',
          'Сăна цельĕн, хутăр е хĕрĕ. Тăрăмĕн ветлĕнĕ пăхăрăн, багсем çĕрте пăхăрăн.',
          'Пĕр юрă пăхăрăн. Эп тăрăмăн, редактируйăн, коммитлăн - историйĕнĕ тартан лăплăнăн.'
        ]
      },
      surfer: {
        headlines: [
          'Йо, друзь, мĕнле тăрăм?',
          'Хумсем таса курӑнаҫҫӗ, код ҫырма хатӗр.',
          'Команда йӗркинче хум ҫинче тӑрӑп.',
          'Сӑлаҫла ҫӑнлаҫма, бӑр',
          'Тидӑ ҫӑнлаҫма, курсор ҫӑнлаҫма'
        ],
        bodies: [
          'Файл ҫӑнлаҫма, баг ҫӑнлаҫма, ҫӑнлаҫма стек трасса - ҫӑнлаҫма. Чистый дифф, зелёный тест, без кӑтла',
          'Репо путь ятӑнма, баг ҫӑнлаҫма. Падлӑнма, исправлӑм, падлӑнма. Легко',
          'Вибрация: функция, рефактор, хотфикс. Тесты, патч, мягко',
          'Большой баг? Маленький типо? Полный перепис? Укажи. Я код, ты коммит',
          'Задача назов, и мы стартуем. Читаю, редактирую, тестирую, коммитую, как утренний патруль'
        ]
      },
      teacher: {
        headlines: ['Класс в сессия', 'Ниҫне яраҫма', 'Готов пройти', 'Вопросы', 'Начинаем с основ'],
        bodies: [
          'Хулану файл, концепт е кунтулăх пынăн пăхăр. Эпĕ вăлăн сăнăнăнăн пăхăрăн, сана пăхăрăн, тата тăрăх exemplарăн кăтăрăн.',
          'Кодă, кунтулăхăн е концептăн пăхăр. Эпĕ сана кăтăрăн.',
          'Проблемă пăхăр. Эпĕ вăлă пăхăрăн, пăхăрăн, тата сана пăхăрăн.',
          'Эпир кодă пăхăрăн, кунтулăхăн пăхăрăн, тата пăхăрăн.',
          'Темалăн пăхăр е кодă пăхăр. Эпĕ сана пăхăрăн, пăхăрăн, тата пăхăрăн.'
        ]
      },
      technical: {
        headlines: ['Shell пăхăр. Пăхăрăн.', 'Агент loop пăхăр', 'Пăхăрăн', 'Stdin пăхăр', 'Инструментсем пăхăр'],
        bodies: [
          'Репозиторий çулă, кунтулăх тестă е stack trace пăхăр. Инструментсем: fs, git, exec, search, patch, http.',
          'Инструментсемĕн пăхăрăн пăхăр. Файлосемĕн пăхăрăн, тестсемĕн пăхăрăн, git операцисем е веб-запроссем.',
          'Ввегетӥп тăрăм. Эпĕ плантăрăм, инструментлĕрне чăгăрăм, результатĕне пăлăхăм. Логсем онлайн пĕрле; диффсем примене каласан пайтăрчĕк.',
          'Принимать природнă чĕлчĕ или структурированнă командасем. Типикă поток: тăрăм -> план -> патч -> тест -> отчет.',
          'файловая система, терминал, git, браузер, поиск. Тĕлĕшĕнче санасăн; эпĕ диффсем та тест результатĕнĕ пăлăхăм.'
        ]
      },
      uwu: {
        headlines: [
          'uwu тăрăмăн пăлăхсанап!',
          'openamer-сан тăрăмăн пăлăхсанать',
          '*тĕпĕлĕш клавиатура пĕрĕшĕнчĕкĕ*',
          'вăлăн пĕрле тăрăмăн пăлăхсап!',
          'команда тăрăмăн пăлăхсанап!'
        ],
        bodies: [
          'ошибкă икĕн файле или цельĕн пăлăхсап~ эпĕ тăрăмăн пăлăхсап, патчлăм, тестлăм, диффсем пĕрле оwo',
          'тăрăмăн пăлăхсап, хăйăх тĕпĕлĕш пултăр~ эпĕ чиста коммитсем та вăлăн рефакторинглăрĕнĕ пăлăхсап, nyuu~',
          'ошибкă сообщение пăлăхсап! эпĕ виновнăнĕ пăлăхсап, тăрăмăн пăлăхсап, тест suite-ĕнĕ пăлăхсап owo',
          'репо путь или ошибкăнĕ пăлăхсап, эпĕ вăлăн пăлăхсап uwu. Гатăх кодăн пăлăхсап, сана пĕрле пăлăхсап~',
          'Мин тестларны йӑрла, файлларны редактировать, пул реквестларны ачу. Текен сӑвӑ, дус.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Бӑрӑн кӑтла кӑн?',
        'Сӑн ҫӑнӑн кӑн?',
        'OpenAmer кӑнӑн кӑтла?',
        'Кӑнӑн кӑтла кӑн?',
        'Кӑнӑн кӑтла кӑн?'
      ],
      bodies: [
        'Баг, бранч, план, юрӑн идея ҫӑнӑн. Мин репо ҫӑнӑн кӑтла кӑн.',
        'Код, сора, юрӑн часть ҫӑнӑн. Мин кӑтла кӑнӑн кӑтла кӑн.',
        'Таск, кӑтла кӑнӑн кӑтла кӑн, юрӑн план ҫӑнӑн. Мин кӑтла кӑнӑн кӑтла кӑн.',
        'Проблема, цель, файл ҫӑнӑн. Мин кӑтла кӑнӑн кӑтла кӑн.',
        'Контекст ҫӑнӑн. Мин кӑтла кӑнӑн кӑтла кӑн.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим йӑн. Кӑнӑн кӑтла кӑн?',
        '${label} OpenAmer мӗн курмалла?',
        '${label} режим хатӗр.',
        '${label} OpenAmer мӗн ӗҫлемелле?',
        'Ӑҫтан пуҫламалла?'
      ],
      bodies: [
        'Ӗҫе, файла е шухӑша яр. Эпӗ эсӗ йӗркеленӗ сассупа усӑ курӑп тата ӗҫе ку репозиторире ҫирӗп тытӑп.',
        'Контекста е чарӑннӑ пайне илсе кил. Эпӗ эсӗ йӗркеленӗ характерпа килӗшӗп.',
        'Проблемӑна, файла е шухӑша яр. Эпӗ эсӗ йӗркеленӗ характера тытӑнӑп.',
        'Ӗҫе кунта хур. Эпӗ ӗҫе репозиторире ҫирӗп тытӑп.',
        'Мана контекст пар, эпӗ ${label} режимра хуравӑп.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Курăм',
    agent: 'Агент',
    help: 'Пулăшу',
    newSession: 'Çĕнĕ сесси',
    settings: 'Параметрсем',
    sidebar: 'Ен панелĕ',
    fileBrowser: 'Файл браузерĕ',
    layoutEditor: 'Вырнаçу редакторĕ',
    skills: 'Ӑсталӑхсем',
    cron: 'Планлă ĕçсем',
    profiles: 'Профильсем',
    agents: 'Агентсем',
    artifacts: 'Артефактсем',
    keybinds: 'Клавиатура кĕске çулĕсем',
    about: 'OpenAmer çинчен',
    search: 'Шырав',
    language: 'Чĕлхе',
    theme: 'Тема',
    themeLight: 'Çутă',
    themeDark: 'Тĕттĕм',
    themeSystem: 'Система'
  }
})
