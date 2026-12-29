import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// om — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const om = defineLocale({
  keybinds: {
    actions: {
      'view.showTerminal': 'Terminaalii jijjiiri',
      'view.newTerminal': 'Terminaalii haaraa',
      'view.nextTerminal': 'Terminaalii itti aanu',
      'view.prevTerminal': 'Terminaalii duraa',
      'view.closeTerminal': 'Terminaalii cufi',
      'view.terminalSelection': 'Filannoo terminaalii gara kompoozerii ergi',
      'view.closeTab': 'Tabii cufi',
      'view.reopenTab': "Tabii cufame deebi'ii bani",
      'view.flipPanes': 'Cinaa sidebar jijjiiri',
      'appearance.toggleMode': 'Ifaa / dukkana jijjiiri',
      'profile.default': 'Gara profaayilii jalqabaa jijjiiri',
      'profile.switch.1': 'Gara profaayilii 1 jijjiiri',
      'profile.switch.2': 'Gara profaayilii 2 jijjiiri',
      'profile.switch.3': 'Gara profaayilii 3 jijjiiri',
      'profile.switch.4': 'Gara profaayilii 4 jijjiiri',
      'profile.switch.5': 'Gara profaayilii 5 jijjiiri',
      'profile.switch.6': 'Gara profaayilii 6 jijjiiri',
      'profile.switch.7': 'Gara profaayilii 7 jijjiiri',
      'profile.switch.8': 'Gara profaayilii 8 jijjiiri',
      'profile.switch.9': 'Gara profaayilii 9 jijjiiri',
      'profile.switch.10': 'Gara profaayilii 10 jijjiiri',
      'profile.switch.11': 'Gara profaayilii 11 jijjiiri',
      'profile.switch.12': 'Gara profaayilii 12 jijjiiri',
      'profile.switch.13': 'Gara profaayilii 13 jijjiiri',
      'profile.switch.14': 'Gara profaayilii 14 jijjiiri',
      'profile.switch.15': 'Gara profaayilii 15 jijjiiri',
      'profile.switch.16': 'Gara profaayilii 16 jijjiiri',
      'profile.switch.17': 'Gara profaayilii 17 jijjiiri',
      'profile.switch.18': 'Gara profaayilii 18 jijjiiri',
      'profile.next': 'Profaayilii itti aanu',
      'profile.prev': 'Profaayilii duraa',
      'profile.toggleAll': 'Ilaalcha profaayilii hunda jijjiiri',
      'profile.create': 'Profaayilii uumi',
      'composer.send': 'Ergaa ergi',
      'composer.newline': 'Sarara haaraa galchi',
      'composer.steer': 'Turnii adeemaa jiru qajeelchi',
      'composer.queue': 'Ergaa tarreessi',
      'composer.sendQueued': 'Turnii tarreeffame itti aanu ergi',
      'composer.mention': 'Faayilii, foldarii, URL caqasi',
      'composer.slash': 'Palette ajaja slash',
      'keybinds.openPanel': 'Gabaabduu kiiboodii bani',
      'nav.commandPalette': 'Paaletti ajajaa bani',
      'nav.commandCenter': 'Giddu-galeessa ajajaa bani',
      'nav.settings': "Qindaa'inoota bani",
      'nav.profiles': 'Piroofaayiloota bani',
      'nav.skills': 'Dandeettiiwwan bani',
      'nav.messaging': 'Ergaa erguu bani',
      'nav.artifacts': 'Artiifaktoota bani',
      'nav.cron': "Hojiiwwan yeroon qindaa'an bani",
      'nav.agents': 'Agantoota bani',
      'session.new': 'Seeshinii haaraa',
      'session.newTab': 'Tabii seeshinii haaraa',
      'session.newWindow': 'Foddaa haaraa',
      'session.next': 'Seeshinii itti aanu',
      'session.prev': 'Seeshinii duraa',
      'session.slot.1': 'Seeshinii dhiyoo 1tti cehi',
      'session.slot.2': 'Seeshinii dhiyoo 2tti cehi',
      'session.slot.3': 'Seeshinii dhiyoo 3tti cehi',
      'session.slot.4': 'Seeshinii dhiyoo 4tti cehi',
      'session.slot.5': 'Seeshinii dhiyoo 5tti cehi',
      'session.slot.6': 'Seeshinii dhiyoo 6tti cehi',
      'session.slot.7': 'Seeshinii dhiyoo 7tti cehi',
      'session.slot.8': 'Gala buusuu dhaabbataa 8',
      'session.slot.9': 'Gala buusuu dhaabbataa 9',
      'session.focusSearch': 'Raawwi buusuwwan',
      'session.togglePin': 'Dabalu / hin dabaluu buusuu ammaa',
      'workspace.newWorktree': 'Mootummaa haaraa',
      'composer.focus': 'Dhiibbaa qaba',
      'composer.modelPicker': 'Furii filii modelii',
      'composer.voice': 'Jalqabi / jooji waltarraa afaanii',
      'view.toggleSidebar': 'Toggel buusuwwan kaaba',
      'view.toggleRightSidebar': 'Toggel raawwi fayilii',
      'view.toggleReview': 'Toggel kaaba eeggina',
      'view.showFiles': 'Agarsiisi raawwi fayilii',
      'composer.help': 'Gargaarsa xiqqaa',
      'composer.history': 'Korontoota popover / tarree',
      'composer.cancel': 'Gulaa popover · run baasu'
    },
    title: 'Gabaabduu kiiboodii',
    subtitle: open => `Gabaabduu tokko cuqaasi itti hidhuuf · ${open} paanelii kana irra deebi'a.`,
    search: 'Gabaabduu barbaadi…',
    rebind: "Irra deebi'ii hidhi",
    reset: 'Gara durtii deebisi',
    resetAll: 'Hunda deebisi',
    pressKey: 'Furtuu tokko tuqi…',
    set: "Kaa'ame",
    conflictWith: label => `Akkasumas “${label}” itti hidhame`,
    categories: {
      composer: 'Qopheessaa',
      profiles: 'Profaayilii',
      session: 'Seeshinii',
      navigation: 'Naavii',
      view: 'Ilaalcha'
    }
  },
  settings: {
    config: {
      none: 'Homaa',
      noneParen: '(homaa)',
      builtinOnly: 'Kan keessatti ijaarame qofa',
      notSet: "Hin kaa'amne",
      commaSeparated: 'Gatiiwwan komaan adda baafaman',
      loading: "Qindaa'ina OpenAmer fe'aa jira...",
      emptyTitle: "Wanti qindaa'u hin jiru",
      emptyDesc: "Kutaan kun qindaa'ina jijjiiramuu danda'u hin qabu.",
      failedLoad: "Qindaa'inoota fe'uun hin milkoofne",
      autosaveFailed: "Ofumaan olkaa'uun hin milkoofne",
      imported: "Qindaa'inni galii ta'e",
      invalidJson: "Qindaa'ina JSON sirrii hin taane",
      keepAwakeTitle: 'Kompiitara dammaqaa qabi',
      keepAwakeDesc:
        "Maashinii kana rafuu irraa dhaabi; kunis hojii yeroo dheeraa ykn halkan guutuu akka itti fufuuf. Agarsiisni amma illee dim ta'uu danda'a."
    },
    credentials: {
      pasteKey: 'Furtuu maxxansi',
      optional: 'Filannoo',
      enterValueFirst: 'Duraan gatii galchi.',
      couldNotSave: "Ragaa mirkaneessuu olkaa'uun hin dandeenye.",
      remove: 'Haqi',
      getKey: 'Furtuu argadhu',
      saving: "Olkaa'aa jira",
      pasteLabelKey: label => `Dabali ${label} kilii`
    },
    envActions: {
      credentialActions: 'Gochaawwan ragaa',
      manageInKeys: 'Furtuuwwan API keessatti bulchi',
      docs: 'Sanadoota',
      hideValue: 'Gatii dhoksi',
      revealValue: "Gatii mul'isi",
      replace: 'Bakka buusi',
      set: "Kaa'i",
      clear: 'Haqi',
      actionsFor: label => `Hojii ${label}`
    },
    gateway: {
      loading: "Qindaa'ina balbala fe'aa jira...",
      unavailableTitle: "Qindaa'inoota balbala hin argamne",
      unavailableDesc: "Riinjii IPC desktobii qindaa'inoota balbala hin mul'isu.",
      title: 'Walqunnamtii Balbala',
      envOverride: 'Jijjiirama env',
      intro:
        "OpenAmer Desktop akka durtitti balbala naannoo ofii isaa jalqaba. Balbala fagoo fayyadami yeroo app kun OpenAmer duuba hojii duraan hojjachaa jiru maashinii biraa irratti ykn proksii amanamaa duuba jiru to'achuu barbaaddu. Piroofaayilii armaan gadii filadhu akka inni host fagoo ofii isaa qabaatu.",
      appliesTo: 'Kan irratti hojjatu',
      allProfiles: 'Piroofaayilii hunda',
      defaultConnection: 'Walqunnamtii durtii piroofaayilii hundaaf kan jijjiirama ofii hin qabne.',
      envOverrideTitle: "Jijjiiramoonni naannoo sessii desktobii kana to'achaa jiru.",
      envOverrideDesc:
        "Qindaa'ina olkaa'ame armaan gadii fayyadamuuf OPENAMER_DESKTOP_REMOTE_URL fi OPENAMER_DESKTOP_REMOTE_TOKEN haqi.",
      signOut: "Ba'i",
      authTitle: 'Mirkaneessa',
      authSignedInPassword:
        'Gateway kun maqaa fayyadamaa fi jecha icciitii fayyadama. Seenaa jirta; seshiniin ofumaan haaromfama.',
      authSignedInOauth: 'Gateway kun OAuth fayyadama. Seenaa jirta; seshiniin ofumaan haaromfama.',
      authNeedsPassword:
        'Gateway kun maqaa fayyadamaa fi jecha icciitii fayyadama. Appii desktop kanaaf eeyyama kennuuf seeni.',
      tokenTitle: 'Token seshinii',
      tokenDesc: 'Token seshinii dashboard REST fi WebSocket argannaaf oola. Token qabamee jiru eeguuf duwwaa dhiisi.',
      savedToken: 'Qabame',
      pasteSessionToken: 'Token seshinii maxxansi',
      testRemote: 'Remote yaali',
      saveForRestart: 'Restart itti aanuuf qabi',
      saveAndReconnect: "Qabiitii irra deebi'ii hidhi",
      diagnostics: 'Qorannoo',
      diagnosticsDesc: 'desktop.log bulchiinsa faayilii keessatti agarsiisi — yeroo gateway eegaluu dadhabu gargaara.',
      openLogs: 'Galmeewwan bani',
      incompleteTitle: 'Gateway remote hin guutamne',
      incompleteSignIn: 'URL remote galchiitii gara remote jijjiiruu dura seeni.',
      incompleteToken: 'URL remote fi token seshinii galchiitii gara remote jijjiiruu dura.',
      incompleteSignInTest: 'URL remote galchiitii yaaluu dura seeni.',
      incompleteTokenTest: 'URL remote fi token seshinii galchiitii yaaluu dura.',
      enterUrlFirst: 'Dura URL remote galchi.',
      restartingTitle: "Quunnamtii gateway irra deebi'aa jira",
      savedTitle: "Qindaa'inni gateway qabame",
      restartingMessage: "OpenAmer Desktop qindaa'ina qabame fayyadamuun irra deebi'ii hidha — shell banaa hafa.",
      savedMessage: 'Restart itti aanuuf qabame.',
      reachableTitle: 'Gateway remote ni argama',
      signedOutTitle: "Ba'e",
      signedOutMessage: 'Seshinii gateway remote haqame.',
      failedLoad: "Qindaa'inni gateway fe'uu dadhabe",
      signInFailed: 'Seenuun kufe',
      signOutFailed: "Ba'uun kufe",
      testFailed: 'Yaaliin gateway remote kufe',
      applyFailed: "Qindaa'ina gateway hojiirra oolchuu hin dandeenye",
      saveFailed: "Qindaa'ina gateway qabachuu hin dandeenye",
      sshTitle: 'SSHn hidhi',
      sshDesc:
        "OpenAmer remote irratti SSHn kaafamaatii app kanaaf tunnel godhama — waan ati eegaluu ykn of saaxiltu hin jiru. Host irratti argannaa SSH furtuu irratti hundaa'e hojjetu barbaachisa.",
      sshTrustHint: "Furtuun host jalqaba dhiyaate amanamaa fi pin ta'a; jijjiiramni booda cufamuu irratti kufa.",
      sshHostDesc: 'user@host, ykn alias Host ~/.ssh/config irraa.',
      sshHostPick: 'Host filadhu…',
      profileConnection: profile =>
        `Koneksii “${profile}” yoo profiilii fayyadamaa ta'e kan fayyadama. “Mii gateway kaabaa” filadhu yoo override isaa baayyee.`,
      modeTitle: 'Haala koneksii',
      localTitle: 'Geetii local',
      localDesc: "OpenAmer backend private localhost irratti bilisa. Kana defaulti, oflaayinni malee danda'a.",
      inheritTitle: 'Geetii defaulti fayyadami',
      inheritDesc: "Override profiilii kana baay'ee, walitti defaulti fayyadami.",
      remoteTitle: 'Geetii dura',
      remoteDesc: 'Shell desktop kana OpenAmer backend duratti walitti.',
      remoteAuthHint: "Geetii hosted OAuth ykn maqaa/jechaa fayyadami; self-hosted session token fayyadamuu danda'a.",
      cloudTitle: 'Duumessa OpenAmer',
      cloudDesc: 'OpenAmer Cloud irratti tokko galmaa, agents account keessa filadhu — URL hin qabnu.',
      cloudSignInTitle: 'Duumessa OpenAmer',
      cloudSignIn: 'OpenAmer Cloud irratti galmaa',
      cloudSignedIn: 'OpenAmer Cloud irratti galmee',
      cloudNeedsSignIn: 'OpenAmer Cloud irratti galmaa agents account keessa argadhuuf.',
      cloudSignedInDesc: "Galmee. Agent kana keessa filadhu; session automatic refresh danda'a.",
      cloudAgentsTitle: 'Agents kee',
      cloudOrgPickerTitle: 'Organizaatiyoon filadhu',
      cloudOrgSelect: 'Filadhu',
      cloudOrgChange: 'Org jijjiirama',
      cloudOrgRole: role => `Dhala: ${role}`,
      cloudLoadingAgents: 'Agents kee gurgurruu…',
      cloudNoAgents: {
        before: 'Ní fhuil gníomhaire ar bith aimsithe ar an gcuntas seo. Cruthaigh ceann sa ',
        linkText: 'phortail OpenAmer',
        after: ', ansin nuashálaigh.'
      },
      cloudRefresh: 'Nuashálaigh',
      cloudConnect: 'Nasc',
      cloudConnecting: 'Ag nascadh…',
      cloudDiscoverFailed: 'Ní raith OpenAmer Cloud agents a luchtú',
      cloudConnectFailed: 'Ní raith nascadh leis an ngníomhaire sin',
      cloudSignInFailed: 'Éirigh OpenAmer Cloud sign-in',
      cloudSignedOutTitle: 'Sínte as OpenAmer Cloud',
      cloudSignedOutMessage: 'Glanta seisiún OpenAmer Cloud.',
      cloudConnectedTitle: 'Nascaithe',
      cloudConnectedPill: 'Nascaithe',
      cloudConnectedTo: name => `Nascaithe le ${name}.`,
      cloudAgentProvisioning: 'Ag soláthar…',
      cloudStatusLabel: status => `Stádas: ${status}`,
      remoteUrlTitle: 'URL Imeallach',
      remoteUrlDesc: 'URL bunúsach do bhackend an dashboard imeallach. Tá treoirí cosúil le /openamer tacaítear leo.',
      probing: 'Ag seiceáil conas a dheanann an gateway seo aitheantas…',
      probeError:
        'Ní raith an gateway seo a bhaint go henüz. Seiceáil an URL — feicfidh tú an modh aitheantais nuair a fhreagraíonn sé.',
      signedIn: 'Sínte isteach',
      signIn: 'Sín isteach',
      signInWith: provider => `Sín isteach le ${provider}`,
      authNeedsOauth: provider =>
        `Úsáideann an gateway seo OAuth. Sín isteach le ${provider} chun an app desktop seo a údarú.`,
      existingToken: value => `Token existing ${value}`,
      connectedTo: (baseUrl, version) => `Nascaithe le ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Óstáil',
      sshHostPickTitle: 'Óstáil',
      sshHostPickDesc: 'Ailias Óstála ó ~/.ssh/config, nó Custom chun ceann a chloí.',
      sshHostCustom: 'Custom (cuir isteach go lágrach)…',
      sshUserTitle: 'Úsáideoir',
      sshUserDesc: 'Bán = ~/.ssh/config nó do úsáideoir reatha.',
      sshUserPlaceholder: 'ó ~/.ssh/config',
      sshPortTitle: 'Buufata',
      sshPortDesc: 'Boş = 22 veya ~/.ssh/config portu.',
      sshKeyTitle: 'Kimlik dosyası',
      sshKeyDesc: 'Özel anahtar yolu. Boş = ssh-agent veya ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer yolu (isteğe bağlı)',
      sshOpenAmerPathDesc: 'Uzak openamer ikili dosyasının tam yolu. Boş = otomatik algıla.',
      sshOpenAmerPathPlaceholder: 'otomatik algıla',
      sshTestConnection: 'SSH Test Et',
      sshConnect: 'Bağlan',
      sshButtonsHint: 'Kaydetme bir sonraki başlatmada uygulanır. Bağlan şimdi yeniden bağlanır.',
      sshReachable: (host, platform) => `Erişilebilir: ${host} (${platform}) — OpenAmer bulundu`,
      sshIncompleteHost: 'Bağlanmadan önce bir SSH ana bilgisayarı girin.',
      sshErrUnreachable:
        'Bu ana bilgisayara SSH üzerinden erişilemedi. Ana bilgisayarı, portu ve ağınızı kontrol edin.',
      sshErrAuth:
        "SSH kimlik doğrulaması başarısız oldu. Anahtarınızı ssh-agent'a yükleyin (ssh-add) veya ~/.ssh/config içinde bir IdentityFile belirleyin — OpenAmer ssh'ı etkileşimsiz çalıştırır.",
      sshErrHostKey:
        'Son bağlantınızdan beri ana bilgisayar anahtarı DEĞİŞTİ. Bunun beklendiğini doğrulayın, ardından ssh-keygen -R <host> komutunu çalıştırın ve yeniden bağlanın.',
      sshErrNotInstalled:
        'OpenAmer uzak ana bilgisayara yüklü değil. Oraya yükleyin (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) veya OpenAmer yolunu belirleyin.',
      sshErrPlatform:
        'Desteklenmeyen uzak platform. OpenAmer Masaüstü SSH modu Linux, macOS ve Windows uzak ana bilgisayarları destekler.',
      sshErrTimeout:
        'SSH bağlantı zaman aşımına uğradı. Ana bilgisayara erişilemiyor olabilir veya uyku modunda olabilir.',
      sshErrUpdateRequired: "Masaüstü SSH ile bağlanmadan önce uzak ana bilgisayardaki OpenAmer'ı güncelleyin.",
      sshErrUnknown: 'SSH bağlantısı başarısız oldu.'
    },
    mcp: {
      reloadFailed: "Deebisanii fe'uun MCP hin milkoofne",
      savedTitle: 'Sarvarii MCP kuufame',
      newServer: 'Sarvarii haaraa',
      reload: "MCP deebi'ii fe'i",
      reloading: "Irra deebi'ii fe'aa jira...",
      emptyTitle: 'Sarvariin MCP hin jiru',
      emptyDesc: "Sarvarii stdio yookaan HTTP dabaluudhaan meeshaalee MCP mul'isi.",
      disabled: 'dhaabame',
      editServer: 'Sarvarii sirreessi',
      name: 'Maqaa',
      serverJson: 'JSON sarvarii',
      remove: 'Balleessi',
      saveServer: 'Sarvarii kuusi',
      test: 'Walqunnamtii qori',
      testing: 'Qorachaa jira...',
      testFailed: 'Walqunnamtiin hin milkoofne',
      tabServers: 'Sarvariiwwan',
      tabCatalog: 'Kataloogii',
      catalogLoading: "Kataloogii MCP fe'aa jira...",
      catalogLoadFailed: "Kataloogiin MCP fe'amuun hin milkoofne",
      catalogEmpty: 'Galmeen kataloogii hin jiru.',
      catalogInstalled: "Fe'ame",
      catalogEnabled: 'Dandeessifame',
      catalogNeedsInstall: 'Ijaarsa barbaada',
      catalogInstall: "Fe'i",
      catalogInstalling: "Fe'aa jira...",
      catalogEnvRequired: "Utuu hin fe'in dura gatiiwwan barbaachisoo guuti.",
      statusConnecting: 'Walqunnamaa jira…',
      statusNeedsAuth: 'Mirkaneessa barbaada',
      statusError: 'Dogoggora',
      statusOff: 'Dhaabaa',
      allServers: 'Sarvariiwwan hunda',
      authenticatedTitle: "Mirkanaa'e",
      waitingForBrowser: 'Biraawzarii eegaa jira…',
      authenticate: 'Mirkaneessi',
      unsavedConnect: 'Hin kuufamne — walqunnamuuf `mcp.json` kuusi.',
      noOutput: "Ammaaf bu'aan hin jiru.",
      loading: 'MCP sunucuları yükleniyor...',
      failedLoad: 'MCP yapılandırması yüklenemedi',
      nameRequiredTitle: 'İsim gerekli',
      nameRequiredMessage: 'Bu MCP sunucusuna bir yapılandırma anahtarı verin.',
      objectRequired: 'Sunucu yapılandırması bir JSON nesnesi olmalıdır',
      invalidJson: 'Geçersiz MCP JSON',
      saveFailed: 'Kaydetme başarısız',
      removeFailed: 'Kaldırma başarısız',
      gatewayUnavailableTitle: 'Ağ geçidi kullanılamıyor',
      gatewayUnavailableMessage: "MCP'yi yeniden yüklemeden önce ağ geçidini yeniden bağlayın.",
      reloadedTitle: 'MCP araçları yeniden yüklendi',
      reloadedMessage: 'Yeni araç şemaları yeni turlara uygulanır.',
      savedMessage: name => `${name} MCP yeniden yüklemeden sonra uygulanır.`,
      testOk: count => `Bağlandı — ${count} araç${count === 1 ? '' : 's'} mevcut`,
      enableServer: name => `${name} Etkinleştir`,
      disableServer: name => `${name} Devre Dışı Bırak`,
      serverEnabled: name => `${name} etkinleştirildi — yeni oturumlara uygulanır.`,
      serverDisabled: name => `${name} devre dışı bırakıldı — yeni oturumlara uygulanır.`,
      toggleFailed: name => `${name} baay'ee guddifame`,
      catalogInstallStarted: name => `${name} guddifachuu jira... haaraa haaraa dabalataan jira.`,
      catalogInstallFailed: name => `${name} guddifame baay'ee`,
      catalogEnvPrompt: name => `${name} odeeffannoo barbaachisaa`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} guddifame`,
      authenticatedMessage: (server, count) => `${server}: ${count} hojii`,
      enableTool: tool => `${tool} guddifadhaa`,
      disableTool: tool => `${tool} baayyadhaa`
    },
    model: {
      loading: "Qindaa'ina moodela fe'aa jira...",
      appliesDesc:
        "Sessiiwwan haaraa irratti hojjeta. Haasawa socho'aa jiru jijjiiruuf filannoo moodela kompoozerii keessa jiru fayyadami.",
      provider: 'Dhiyeessaa',
      model: 'Modelii',
      applying: 'Kenname...',
      defaultsLabel: 'Kan qaba',
      reasoning: 'Raawwii',
      reasoningOff: "Bu'uu",
      defaultsFailed: "Modelii kan qaba keessatti baay'ee",
      auxiliaryTitle: 'Modelii gargaarsa',
      resetAllToMain: "Hundaa gara guddichaatti deebi'i",
      auxiliaryDesc: "Hojii gargaarsa modelii guddicha irratti jira. Modelii qofa hojii biraa deebi'i.",
      setToMain: 'Gara guddichaatti qaba',
      change: 'Jijjiiradhaa',
      autoUseMain: 'awtoomaatikii · modelii guddicha fayyadama',
      providerDefault: '(kan qaba kennuu)',
      fallbackAdd: 'Kabajamuu darba',
      fallbackEmpty: "Modelii kabajamuu hin jiru — modelii kan qaba fayyadama, garuu isa baay'ee.",
      notInCatalog: "Kana kennuu modelii liistii keessa hin jiru — waliigaltee modelii kabajamuu danda'a.",
      tasks: {
        vision: {
          label: 'Ilmaan',
          hint: 'Sawwan yaada'
        },
        web_extract: {
          label: 'Web gogga',
          hint: 'Kutaa xulaagaa'
        },
        compression: {
          label: 'Goggeessa',
          hint: 'Konteekstii goggeessa'
        },
        skills_hub: {
          label: 'Hojii meeshaa',
          hint: 'Hojii barbaachisaa'
        },
        approval: {
          label: 'Immitoo',
          hint: 'Dhugaa awtoomaatikii immisuu'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP hojii jijjiiradhaa'
        },
        title_generation: {
          label: 'Mata durii',
          hint: 'Mata durii haaraa'
        },
        curator: {
          label: 'Qabsoo',
          hint: 'Hojii fayyadama raawwii'
        }
      },
      moaDesc:
        "Barreeffama magaalaa qabsiyyee ofiirama Mixture of Agents provider ta'e giddutti argama. Walii qabichi model hojii raawwatama - kutaa kooti hundaa maqaa, kaffaltii runcbaa baayyee kanatti provider isaatiin bilisa.",
      staleAux: (count, names, provider) =>
        `${count} hojii gargaarsaa${count === 1 ? '' : 's'} (${names}) ammas ${provider} irratti hojjeta, modelii kee ijoo miti.`,
      otherProviders: 'provider biraa',
      setDefault: 'Dhaabbataa dhaqi',
      addPreset: 'Preset dabaladhu',
      addReference: 'Model beekumsaa dabaladhu',
      aggregator: 'Walii qabu'
    },
    closeSettings: 'Deeggarsa xiqqaa',
    exportConfig: 'Konfaayigurashinii ibsuu',
    importConfig: 'Konfaayigurashinii gargaaruu',
    resetToDefaults: 'Kanaafaa tti fufii',
    resetConfirm: 'Deeggarsa hunda OpenAmer kanaafaatti fufiisaa?',
    exportFailed: 'Ibsuu dhibayyee',
    resetFailed: 'Fufiinsa dhibayyee',
    nav: {
      providers: 'Kennii tajaajila',
      providerAccounts: 'Hisaaboota',
      providerApiKeys: 'Kilidii API',
      providerCustomEndpoints: 'Endpoints Kan laa laa',
      gateway: 'Marga',
      apiKeys: 'Hiriyaa & Kilidii',
      keybinds: 'Xiqqii Kibootii',
      keysTools: 'Hiriyaa',
      keysSettings: 'Deeggarsa',
      mcp: 'MCP',
      archivedChats: "Waltarkaa Qabanqabaa'e",
      about: "Waa'ee",
      billing: 'Bilisii',
      notifications: 'Odeeffannoota',
      plugins: 'Plagiinoota',
      groups: {
        chat: 'Haasaa fi deebii',
        connect: 'Seensa fi furtuu',
        behavior: 'Amala',
        surface: 'Interfaasii',
        system: 'Sirna'
      },
      appearanceViews: {
        display: 'Agarsiisa',
        language: 'Afaan',
        pet: 'Hiriyaa',
        theme: 'Bifa'
      },
      modelViews: {
        main: 'Moodeela ijoo',
        fallback: "Moodeela bakka bu'oo",
        auxiliary: 'Moodeela gargaarsaa',
        subagents: 'Agantoota xiqqaa',
        moa: 'Maka agantootaa'
      }
    },
    plugins: {
      title: 'Plagiinoota Desktoop',
      blurb:
        "Kutaa UI yoo app kana keessa qaban qabaa'ee — bilbilaa keessatti qaban qabaa', ama foolda desktop-plugins ti deemu (OpenAmer yoo qabaa'ee malee). Haa ta'u malee, plug-inni haa baayyee jiraachuu danda'a, waan restarts malee dha.",
      count: n => `${n} qaban qabaa'e`,
      openFolder: 'Furii foolda plagiinootaa',
      rescan: 'Dabaluu',
      reveal: 'Manaajira fayyaa keessa argachuu',
      enable: 'Fayyadamuu',
      disable: 'Baayyuu',
      failed: 'Feellame',
      empty: "Plagiinoota desktoop qaban qabaa'e hin jiru.",
      kinds: {
        bundled: 'Bilbilaa',
        disk: 'Disikii keessa',
        runtime: 'Wakhti hojii'
      },
      manage: 'Plagiinoota ejentaa bulchiisi'
    },
    notifications: {
      title: 'Odeeffannoota',
      intro:
        "Odeeffannoota desktoop kan hundaa'ee, toasta app keessaa billee. Kun kompyuutaraa keessaa jira — kompyuutaraa isaa setting isaa qaba.",
      enableAll: 'Fayyadamuu odeeffannoota',
      enableAllDesc: "Kulacha hunda. Kana irraa deebi'i notifiikaashoonni hunda danda'u.",
      focusedHint: "Erga dhugaa OpenAmer guddina keessa jiru waan danda'u.",
      kinds: {
        approval: {
          label: 'Miidhamummaa barbaachisaa',
          description: 'Amma gabaabaa miidhamummaa keessan qaba.'
        },
        input: {
          label: "Deebi'umsa barbaachisaa",
          description: 'OpenAmer gaaffii gaafatay yookaan jechaa sirrii/qophii barbaachisa.'
        },
        turnDone: {
          label: 'Deebii barbaadu',
          description: 'Yeroo OpenAmer guddina keessa jiru, seera dhufte.'
        },
        turnError: {
          label: 'Seera dhibay',
          description: 'Seera hatattamaaf dhufte.'
        },
        backgroundDone: {
          label: 'Hojii guddina dhufte',
          description: 'Amma terminalii guddina keessa dhufte.'
        },
        credits: {
          label: 'Erga krediti',
          description: "Kaffaltii krediti haaraa yookaan deebi'e."
        }
      },
      test: 'Notifiikaashoon tajaajilaa dirribi',
      testTitle: 'OpenAmer',
      testBody: 'Notifiikaashoonni hojjetu.',
      testSent: 'Tajaajilaa deeme. Hin argatu -> kaffaltii OS fi Focus/Do Not Disturb eegumsaa.',
      testUnsupported: 'Systeemu notifiikaashoonni kanneen hin dandeenye.',
      completionSoundTitle: 'Dhugaa Sautii',
      completionSoundDesc: 'Dhufa agenta dhufu. Filannoo filadhaa fi eeggina halkan.',
      completionSoundPreview: 'Eeggina'
    },
    sections: {
      model: 'Namoonni',
      chat: 'Waltarraa',
      appearance: 'Dhahaa',
      workspace: 'Bakkee hojii',
      safety: 'Nageenya',
      memory: 'Xumuraa fi Kaayyoo',
      voice: 'Dhaabbii',
      advanced: 'Olgannaa'
    },
    searchPlaceholder: {
      about: "Waa'ee OpenAmer Desktop",
      config: "Raawwi qindaa'ina...",
      gateway: 'Walitti kennina Geetwee...',
      keys: 'Raawwi qaallii API...',
      mcp: 'Raawwi servara MCP...',
      sessions: 'Raawwi seensii qabxii...'
    },
    modeOptions: {
      light: {
        label: 'Iftuu',
        description: 'Fagoo desiktoop iftuu'
      },
      dark: {
        label: 'Guddina',
        description: 'Bakkee hojii iftuu gabaabaa'
      },
      system: {
        label: 'Sisteemi',
        description: 'OS keessatti raawwatu'
      }
    },
    appearance: {
      title: 'Raawwatamummaa',
      intro:
        'Kun filannoo marqaa desktop kan biraa dha. Moodee ifa qabachuu; teemaa palleetti accent fi qabiyyee chat qabachuu.',
      colorMode: 'Moodee Calaa',
      colorModeDesc: 'Moodee xiqqaa filadhaan qofa OpenAmer nizaaraa keessan raawwatu.',
      toolViewTitle: 'Marqaa Deeggarsa Qophaa',
      toolViewDesc: "Produktii qophaa gurraacha qaba; Tekinikaalii bu'aa dhiyaatu fi argachuu danda'a.",
      uiScaleTitle: 'Meqaa UI',
      uiScaleDesc: (percent: number) =>
        `Meqaa qoraalee fi kontroollee app keessaa dha. Cmd/Ctrl +, -, 0 hin danda'u. Amma: ${percent}%.`,
      translucencyTitle: 'Windoow Walitti Ilaala',
      translucencyDesc: 'Desktop keessan windoow keessa ilaala. macOS fi Windows kan biraa.',
      backdropTitle: 'Qabiyyee Dura Chat',
      backdropDesc: "Sawwaa statue qalluu dhageenya keessa deebi'e.",
      embedsTitle: 'Guddifachuu Keessa',
      embedsDesc:
        "Previews caasaa biroo biroo (YouTube, X, …) gargaaru. Gaafadhu placeholder deebi'e illee kaffaltii; Hunda otomatik gargaaru; Bu'i linkii qophii qaba.",
      embedsAsk: 'Gaafadhu',
      embedsAlways: 'Hunda',
      embedsOff: "Bu'i",
      embedsReset: (count: number) => `Dabaluu ${count} kaffaltii ${count === 1 ? 'service' : 'services'}`,
      product: 'Oomisha',
      productDesc: 'Sochii meeshaa namaaf mijataa, cuunfaa gabaabaa waliin.',
      technical: 'Teeknikii',
      technicalDesc: "Ajaja fi bu'aawwan meeshaa qulqulluu fi bal'ina sadarkaa gadi aanaa dabalata.",
      themeTitle: 'Bifa',
      themeDesc: 'Paletii kompiiteraa qofa. Haalli filatame gubbaa irratti fayyadama.',
      themeProfileNote: profile =>
        `Piroofaayilii ${profile}f qusatame — piroofaayilii tokkoon tokkoon isaa bifa isaa ofii qabaata.`,
      installTitle: 'VS Code irraa dhaabbii',
      installDesc:
        'Idii ekisteenshinii Maarketpileesii (fkn dracula-theme.theme-dracula) maxxansi, bifa halluu isaa paletii kompiiteraatti jijjiiruuf.',
      installPlaceholder: 'maxxansaa.dabalata',
      installButton: 'Dhaabbii',
      installing: 'Dhaabaa jira…',
      installError: 'Bifa sana dhaabbachuu hin dandeenye.',
      installed: name => `Dhaabbate “${name}”.`,
      removeTheme: 'Bifa balleessi',
      importedBadge: 'Ala-ergaa',
      pet: {
        title: 'Bineensa manaa',
        intro:
          "Mascot petdex socho'aa appii irratti ol yaatu, akkasumas waan OpenAmer hojjechaa jiruuf deebii kennu fudhadhu — yeroo meeshaan hojii raawwatu fiigaa, yeroo milkaa'u gammachuu agarsiisaa, yeroo dogoggoraatti aarii agarsiisaa.",
        restartHint:
          "Bineensonni manaa ariitiin irra deebi'uu barbaadu — appiin hojjechaa jiru amalli kun dura akka ida'amuuf jalqabame. OpenAmer cufiitii irra deebi'ii bani, sana booda as deebi'i.",
        on: 'Hojiirra',
        off: 'Dhaaba',
        scaleTitle: 'Meqaa',
        scaleDesc: "Meqaa masikootii fagoo godha. Waliigala jirruuf danda'u.",
        roamTitle: 'Gurgurruu',
        roamDesc: "Saa'umsaan fagoo keessan of keessan gurgurruuf haa deemu.",
        chooseTitle: "Saa'umsa filadha",
        chooseDesc: "Filannoo waliigala gosa (maaloo barbaachisaa) fi fayyadamaa danda'a.",
        searchPlaceholder: "Saa'umsaa raawwatu…",
        unreachable: 'Galaariii petdex ni deemu. Koneksii keessan hubadha fi kunis buusuu dibadhu.',
        noMatch: query => `Saa'umsa "${query}" hin jiru.`,
        installedTag: "gosa'e",
        generatedTag: 'dabalate',
        countCapped: (cap, total) => `${cap} keessa ${total} turan — qoraa keessatti goggeessa.`,
        count: n => `Saa'umsa ${n}${n === 1 ? '' : 's'}.`,
        uninstall: name => `Gosa ${name} baasu`,
        delete: name => `${name} harbu`,
        deleteTitle: name => `${name} harbuu?`,
        deleteBody: "Kun saa'umsaa harbuu daa'ama — gosa dibadhu hin dandeenye.",
        deleteConfirm: 'Harbu',
        rename: name => `Maqaa ${name} gabaabdu`,
        renameTitle: "Saa'umsa guddifadha",
        renamePlaceholder: "Maqaa saa'umsaa kee qofa",
        renameSave: 'Kabaja',
        exportPet: name => `Kabajii ${name}`,
        adoptFailed: slug => `Dhiyaate ${slug} hin dandeenye`,
        uninstallFailed: slug => `Baay'ee ${slug} hin dandeenye`,
        renameFailed: slug => `Guddifadhaa ${slug} hin dandeenye`,
        exportFailed: slug => `Kabajii ${slug} hin dandeenye`,
        noneAvailable: "Saa'umsa jiraachaa amma guddifadhaa dha.",
        turnOnFailed: "Saa'umsaa guddifadha hin dandeenye.",
        turnOffFailed: "Saa'umsaa baay'ee hin dandeenye."
      },
      themeDescriptions: {
        cyberpunk: 'Magariisa neoonii gurraacha irratti — terminaalii maatriksii',
        ember: "Diimaa ho'aa fi bronzii — miira hojii sibiilaa",
        midnight: "Cuquliisa sammuu dukkanaa'aa fi faaya qabbanaa'aa",
        mono: 'Gurraacha-adii qulqulluu — xiqqaa fi xiyyeeffataa',
        openamer: 'Neutraalii fullee kan faaya sammuu OpenAmer qabu',
        'openamer-2026': "Grii neutral, hojii qara qaqqaabsii, komposera pill — ka'ee 2026",
        slate: "Bluu slate qoola — temaa hundaa'uuf qabsiyee",
        'openamer-2027': 'Waraqaa fakkii lakkuu, gurraacha obsidian, mallattoo cuquliisa tokko — safartuu 2027'
      },
      themeSearchPlaceholder: 'Barreeffama yookaan yookaan VS Code Marketplace… nagaan barbaadi',
      themeMarketplaceTag: 'VS Code Marketplace irraa'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'Deeskitooppii OpenAmer',
      version: value => `Jirumsa ${value}`,
      versionUnavailable: 'Jirumsa hin jiru',
      updates: 'Guddifachaa',
      checkNow: 'Amma hubadha',
      checking: 'Hubachuu jira…',
      seeWhatsNew: 'Haala haaraa eega',
      updateNow: 'Amma guddifadha',
      releaseNotes: 'Odeeffannoo fayyadamaa',
      onLatest: 'Kun versioni haaraa ti.',
      installing: 'Goggoo amma jira installira.',
      cantUpdate: "Kun build isaa keessatti update uumanna hin danda'amne.",
      cantReach: 'Nuti servera update gargaaru hin dandeenye.',
      tapCheck: 'Dabala "Hubachuu amma" yoo goggoo barbaadu.',
      updateReady: count => `Goggoo haaraa jira (${count} guyyaa${count === 1 ? '' : 's'} waliin).`,
      lastChecked: age => `Dabalatee hubachiste ${age}`,
      justNowSuffix: ' · amma',
      automaticUpdates: 'Goggoo awtomatikaa',
      automaticUpdatesDesc: "OpenAmer goggoo awtomatikaa keessatti hubachuu danda'a, isin gaafadha.",
      branchCommit: (branch, commit) => `Gala ${branch} · Gosa ${commit}`,
      never: 'inni',
      justNow: 'amma',
      minAgo: count => `${count} daqiiqaa dura`,
      hoursAgo: count => `${count} sa'aatii dura`,
      daysAgo: count => `${count} guyyaa dura`
    },
    keys: {
      loading: 'API anahtarları ve kimlik bilgileri yükleniyor...',
      failedLoad: 'API anahtarları yüklenemedi',
      empty: 'Bu kategoride henüz hiçbir şey yapılandırılmadı.'
    },
    providers: {
      connectAccount: 'Kontoo walqabatu',
      haveApiKey: 'Kee API irraa jira?',
      intro:
        'Galma keessanii galmaa — API kee qofa malee. OpenAmer galmaa browser-ii keessanitti, halkan keessaa app-itti, raawwatamu.',
      connected: 'Walqabate',
      collapse: 'Gogomsa',
      connectAnother: 'Fayyadamaa biraa walqabatu',
      otherProviders: 'Fayyadamoota biroo',
      disconnect: 'Walqabachiisuu',
      disconnectInTerminal: 'Walqabachiisuu (terminal-itti amsaa baasuu raawwatamu)',
      removeConfirm: provider => `${provider} baasuu?`,
      removeExternalGeneric: provider => `${provider} CLI keessaanii hojjechuuf qophaa'e — halkan baasu.`,
      removeKeyManaged: provider => `${provider} irraa API kee konfiguureera. API Keys-irratti baasu.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} walqabachiisuu? Kana terminal-itti "${command}" raawwatamuuf qorannoo baasuu.`,
      removeTerminalRunning: provider => `Terminal-itti ${provider} walqabachiisaa raawwatamuuf jira…`,
      removedTitle: 'Kontoo baasame',
      removedMessage: provider => `${provider} baasame.`,
      failedRemove: provider => `${provider} baasu hin dandeenye`,
      noProviderKeys: 'API keewwan fayyadamaa hin jiru.',
      searchKeys: 'Fayyadamoota barbaaduu…',
      noKeysMatch: 'Fayyadamaa barbaachisaa keessanii hin jiru.',
      localEndpoint: {
        title: 'Local / endpoint kan lafaa',
        description: "OpenAmer OpenAI-faa'iilaa endpoint (Zyphra, vLLM, llama.cpp, Ollama, kkf) biraa deebi'uu."
      },
      loading: "Fayyadamoota deebi'ee jira..."
    },
    sessions: {
      loading: "Seensinoota qote deebi'ee jira…",
      archivedTitle: 'Seensinoota qote',
      archivedIntro:
        'Chattoota qote sidebar-irraa qofame, garuu jechoota isaanii fiidha. Ctrl/⌘-click chat sidebar-itti qoteessaa.',
      emptyArchivedTitle: 'Qote hin jiru',
      emptyArchivedDesc: 'Chat qoteessaa halkan qofa.',
      unarchive: 'Qote baasu',
      deletePermanently: 'Baasu mudateef',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Dabaluu',
      deleteConfirm: title => `"${title}" baasu mudateef? Kana hin danda'amne.`,
      autoArchiveTitle: 'Chattoota dhumaa auto-qote',
      autoArchiveDesc:
        'Chattootaan dhugaa hin qabne auto-qote. Chattoota pinned qote hin qabne, waan baasamne malee — chattoota qote halkan bakka.',
      autoArchiveDaysLabel: 'Qote booda',
      autoArchiveDaysUnit: 'guyyaa dhugaa hin qabne',
      autoArchiveFailed: 'Auto-qote update hin dandeenye',
      defaultDirTitle: 'Directory project defaultii',
      defaultDirDesc:
        'Seensinoota haaraa kana folder-itti jalqaba. Biraa filadha malee. Unset tiin home directory keessanii fayyadamuuf.',
      defaultDirUpdated:
        "Direktorii projeektii defaultii dabalate — caasluga haaraa (Ctrl/⌘+N) jalqabiin isa danda'uuf",
      defaultsTo: label => `Defaultii ${label} ti.`,
      change: 'Jijjiirama',
      choose: 'Filadha',
      clear: 'Erkisi',
      notSet: 'Settiin hin jiru',
      failedLoad: 'Sessiinoota arkivii lolchi hin dandeenye',
      unarchiveFailed: 'Arkiivii erga hin dandeenye',
      deleteFailed: 'Siba hin dandeenye',
      updateDirFailed: 'Direktorii defaultii dabalachi hin dandeenye',
      clearDirFailed: 'Direktorii defaultii erki hin dandeenye'
    },
    toolsets: {
      loadingConfig: 'Konfiguraashoonni barbaachisaa',
      savedTitle: 'Kredenshaalii hidaate',
      savedMessage: key => `${key} dabalate.`,
      removedTitle: 'Kredenshaalii erknite',
      removedMessage: key => `${key} erknite.`,
      failedSave: key => `${key} hidda hin dandeenye`,
      failedRemove: key => `${key} erki hin dandeenye`,
      failedReveal: key => `${key} ibsi hin dandeenye`,
      removeConfirm: key => `${key} .env irraa erki?`,
      set: 'Setti',
      notSet: 'Settiin hin jiru',
      selectedTitle: 'Fayyadamaa filate',
      selectedMessage: provider => `${provider} amma fayyadama.`,
      failedSelect: provider => `${provider} filadhu hin dandeenye`,
      failedLoad: 'Konfiguraashoonni toolii lolchi hin dandeenye',
      noProviderOptions: 'Toolset kun filannoo fayyadamaa hin qabu — isa fayyadamiin isa keessan seetuuf tajaajila.',
      noProviders: 'Fayyadamtoota toolset kana amma hin jiru.',
      ready: 'Tajajjila',
      needsSignIn: 'Seenaa barbaadu',
      needsSetup: 'Settiingii barbaadu',
      openamerIncluded: 'OpenAmer subscription keessatti jira — OpenAmer Portal seenaa jiraadha.',
      openamerAuthNeededTitle: 'OpenAmer Portal seenaa jiraa',
      openamerAuthNeededMessage: provider =>
        `${provider} hidaate malee OpenAmer Portal seenaa jiraattan fayyadama hin danda'u.`,
      openamerAuthSignIn: 'Seenaa jiraa',
      openamerAuthDoneTitle: 'OpenAmer Portal walqabate',
      openamerAuthDoneMessage: 'Backend subscription kee amma fayyadama.',
      openamerAuthFailed: 'OpenAmer Portal seenaa jiraachuu dhabamsite',
      noApiKeyRequired: 'API key barbaadu.',
      postSetupHint: step =>
        `Backend kun installii tokko (${step}) barbaadu. Mashiin kana irratti fayyadama — dabalataa diidii qabaachuu danda'a.`,
      postSetupInstalledHint: 'Dhufte. Setup duubatti deemu yoo qaba.',
      postSetupRun: 'Setup deemu',
      postSetupRerun: 'Setup duubatti deemu',
      postSetupInstalled: 'Dhufte',
      postSetupRunning: 'Dhufata…',
      postSetupStarting: 'Jalqabata…',
      postSetupCompleteTitle: 'Setup dhiba',
      postSetupCompleteMessage: step => `${step} dhufte.`,
      postSetupErrorTitle: 'Setup hatattama qabate dhibe',
      postSetupErrorMessage: step => `Log ${step} eegu.`,
      postSetupFailed: step => `Setup ${step} deessu hin dandeenye`,
      webSearchActive: backend => `Barbaadu: ${backend}`,
      webExtractActive: backend => `Ibsi: ${backend}`,
      webCapabilityUnset: 'hin qabne',
      webUseForSearch: "Barbaachisaa danda'a",
      webUseForExtract: "Ibsisaa danda'a",
      webUsedForSearch: 'Backend barbaachisaa',
      webUsedForExtract: 'Backend ibsisaa',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} amma web ${capability} danda'a.`,
      failedSelectCapability: provider => `${provider} qabachu hin dandeenye`,
      loadingModels: 'Kataloogii modelii gurgurata...',
      modelSectionTitle: 'Modelii',
      modelCount: count => `${count} modelii${count === 1 ? '' : 's'}`,
      modelInUse: 'Jiraachaa',
      modelDefault: 'kawaa',
      modelInactiveHint: 'Backend kana darbii modelii isaa jijjiirumsaa.',
      modelSelectedTitle: 'Modelii filatame',
      modelSelectedMessage: model => `${model} session haaraa danda'a.`,
      failedSelectModel: model => `${model} filachu hin dandeenye`,
      terminalBackend: {
        sectionTitle: 'Backend hojii',
        loading: 'Backend hojii eegata…',
        failedLoad: 'Backend terminal gurgurachu hin dandeenye',
        ready: 'Tayyii',
        needsSetup: 'Setup barbaachisaa',
        unavailable: 'Mitaa hin jiru',
        inUse: 'Jiraachaa',
        selectedTitle: 'Backend filatame',
        selectedMessage: backend => `Amanti terminal ${backend} keessa jiraachaa. Session haaraa danda'a.`,
        failedSelect: backend => `${backend} filachu hin dandeenye`,
        needsSetupHint: 'Backend kana filadha — amantota yoo setup dhiba male falmata.'
      }
    },
    customEndpoints: {
      title: 'Iddoowwan xumuraa dhuunfaa',
      delete: 'Iddoo xumuraa haqi',
      emptyTitle: 'Iddoowwan xumuraa dhuunfaa hin jiran',
      emptyDesc: 'Iddoo xumuraa OpenAI waliin walsimu gadii dabali.',
      providerId: 'ID dhiyeessaa',
      endpointUrl: 'URL iddoo xumuraa',
      defaultModel: 'Moodeela durtii',
      apiKey: 'Furtuu API',
      useForNewChats: 'Haasaa haaraaf itti fayyadami',
      discover: 'Magaalota qabu',
      newEndpoint: 'Kutaa haaraa'
    },
    computerUse: {
      checking: "Waa'ee Computer Use jiraachuu qabaa…",
      installHint: "Kutaa kana to'chuuf backend cua-driver armaan gadii qophaa'i.",
      screenRecording: 'Suuraa shaakalaa',
      driverHealth: "Waa'ee darbii",
      ready: "Computer Use qophaa'aa. Agenti kana mallattoo qabuufi akka qabuufi yoo barbaachisee."
    },
    uninstall: {
      dangerZone: 'Naannoo balaa',
      confirm: 'Haaromsa uninstalliirratti mirkaneessi',
      action: 'OpenAmer uninstalli',
      guiTitle: 'Chat GUI qofa uninstalli',
      guiDesc: 'Mashkaleen desktop kana haqi. Agenti OpenAmer, configi keessanii, chaataa keessanii hundaa ni hafe.',
      guiConsequence: 'Chat GUI desktop (mashkaleen kanaa fi dataa isaa)',
      liteTitle: 'GUI + agenti uninstalli, dataa kiyya eegii',
      liteDesc:
        'Mashkaleen kanaa fi agenti OpenAmer haqi, garuu config, chaataa, fi qabiyyee secreti yoo reinstalli dhufuuf eegii.',
      liteConsequence: 'Chat GUI fi agenti OpenAmer (config, chaataa, fi qabiyyee secreti ni eegamaa)',
      fullTitle: 'Hundaa uninstalli',
      fullDesc:
        'Mashkaleen kanaa, agenti, fi dataa useri hundaa haqi - config, chaataa, hojjetotaa qabiyyee secreti, loggii.',
      fullConsequence:
        'HUNDA - Chat GUI, agenti OpenAmer, fi config, chaataa, qabiyyee secreti, loggii keessanii hundaa'
    },
    billingUi: {
      threshold: "Dhangala'aa",
      thresholdAria: "Dhangala'aa guutuu haaraa",
      reloadTo: "Qabsiif deebi'i",
      reloadToAria: "Qabsiif deebi'aa guutuu haaraa",
      turnOffQuestion: 'Guutuu haaraa dhaabi?',
      turnOff: 'Dhaabi',
      disable: 'Dhaabi',
      openVerification: 'Fuula mirkaneessaa bani',
      dismiss: 'Dhiisi',
      waiting: 'Liinkii mirkaneessaa eeggachaa…',
      verifyToContinue: 'Itti fufuuf mirkaneessi',
      openPortal: 'Portaala bani',
      currentPlan: 'Karoora ammaa',
      scheduled: 'Yeroo qabame',
      downgrade: 'Gad buusi',
      backToBilling: "Gara kaffaltii deebi'i",
      plans: 'Karoorawwan',
      noPlans: 'Amma jijjiiruuf karoorri hin jiru.',
      tryAgain: "Irra deebi'ii yaali"
    },
    memoryProvider: {
      loadFailed: error => `Qindaa'inni dhiyeessaa yaadannoo fe'uu hin dandeenye: ${error}`,
      retry: "Irra deebi'i",
      loading: "Qindaa'ina dhiyeessaa yaadannoo fe'aa jira…",
      settingsTitle: label => `Qindaa'ina ${label}`,
      pillSet: label => `${label} qindaa'e`,
      pillUnset: label => `${label} hin qindaa'in`,
      fullConfig: "Qindaa'ina guutuu…"
    }
  },
  profiles: {
    soulSaved: 'SOUL.md kuufame',
    failedLoad: "Piroofaayiliiwwan fe'uu dadhabe",
    failedDelete: 'Piroofaayilii haquu dadhabe',
    failedCopy: 'Ajaja qindeessaa garagalchuu dadhabe',
    failedLoadSoul: "SOUL.md fe'uu dadhabe",
    failedSaveSoul: 'SOUL.md kuufuu dadhabe',
    failedCreate: 'Piroofaayilii uumuu dadhabe',
    failedRename: 'Piroofaayilii maqaa jijjiiruu dadhabe',
    renameMenu: 'Maqaa jijjiiruu…',
    editSoul: 'SOUL.md gulaali…',
    copySetup: "Qindaa'ina garagalchi",
    copying: 'Garagalchaa jira...',
    modelLabel: 'Moodeela',
    skillsLabel: 'Dandeettiiwwan',
    notSet: "Hin qindaa'in",
    soulDesc: 'Ibsa sirnaa fi qajeelfama persoonaa profaayilii kana keessatti hammatame.',
    soulOptional: 'Filannoo',
    soulPlaceholderCloned: 'Garagalchame',
    soulPlaceholderEmpty: 'duwwaa',
    unsavedChanges: "Jijjiirama hin olkaa'amne",
    loadingSoul: "SOUL.md fe'aa jira...",
    emptySoul: 'SOUL.md duwwaa — persoonaa barreessuu jalqabi...',
    saving: "Olkaa'aa jira...",
    saveSoul: "SOUL.md olkaa'i",
    deleteTitle: 'Profaayilii haquu?',
    deleteDescPrefix: 'Kun ni haqa',
    deleteDescMid: 'fi haquu isaa',
    deleteDescSuffix: "dareektirii. Kun hin deebi'u.",
    deleting: 'Haqaa jira...',
    createDesc: "Profaayiliin naannoowwan OpenAmer of danda'an: qindaa'ina, dandeettiiwwan, fi SOUL.md adda ta'an.",
    nameLabel: 'Maqaa',
    cloneFrom: 'Irraa garagalchi',
    cloneFromNone: 'Homaa (duwwaa)',
    cloneFromDesc: "Qindaa'ina, dandeettiiwwan, fi SOUL.md profaayilii madda filatame irraa garagalcha.",
    cloneFromDefault: 'Durtii irraa garagalchi',
    cloneFromDefaultDesc: "Qindaa'ina, dandeettiiwwan, fi SOUL.md profaayilii durtii kee irraa garagalchi.",
    nameRequired: 'Maqaan barbaachisa.',
    creating: 'Uumaa jira...',
    createAction: 'Profaayilii uumi',
    renameTitle: 'Profaayilii maqaa jijjiiri',
    renameDescPrefix: 'Maqaa jijjiiruun dareektirii profaayilii fi skiriptiiwwan wrapper jiran haaromsa',
    renameDescSuffix: 'keessatti.',
    newNameLabel: 'Maqaa haaraa',
    renaming: 'Maqaa jijjiiraa jira...',
    created: 'Profaayiliin uumame',
    renamed: 'Profaayiliin maqaan jijjiirame',
    deleted: 'Profaayiliin haqame',
    setupCopied: "Ajajni qindaa'inaa garagalchame",
    close: 'Profiila cufuu',
    nameHint: 'Harafaa xiqqaa, lakkoofsota, gubbaa fi gubbaa. Harafaa ykn lakkoofsota jalqabuu qaba.',
    title: 'Piroofaayiloota',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Profiila barbaadu...',
    loading: "Profiila fe'uu...",
    newProfile: 'Profiila haaraa',
    allProfiles: 'Profiila hunda',
    showAllProfiles: 'Profiila hunda agarsiisi',
    switchToProfile: name => `Gadi bu'uu ${name}`,
    manageProfiles: 'Profiila bulchi...',
    actionsFor: name => `Hojii ${name}f`,
    color: 'Daangaa...',
    colorFor: name => `Daangaa ${name}f`,
    setColor: color => `Daangaa ${color}tti sirreessi`,
    autoColor: 'Ofumaan',
    noProfiles: 'Profiila hin jiru.',
    selectPrompt: 'Profiila filadhuun odeeffannoo isaa ilaali.',
    refresh: 'Profiila haaromsi',
    refreshing: 'Profiila haaromsi...',
    default: 'deebii',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'naannoo',
    defaultBadge: 'Durtii',
    rename: 'Maqaa jijjiiri',
    soulPlaceholder: mode => `Kitaaba sirna / namaa kanaaf.
Bakka bu'aa hin galchuu yoo ${mode} deebii tti jira.`,
    invalidName: hint => `Maqaa sirrii miti. ${hint}`
  },
  cron: {
    close: 'Cron cufi',
    title: 'Hojiiwwan yeroowwan',
    search: 'Hojiiwwan cron barbaadi...',
    loading: "Hojiiwwan cron fe'aa jira...",
    states: {
      enabled: 'dandeessifame',
      scheduled: 'yeroo qabame',
      running: 'hojjechaa jira',
      paused: 'dhaabbate',
      disabled: 'dandeessifamne',
      error: 'dogoggora',
      completed: 'xumurame'
    },
    deliveryLabels: {
      local: 'Deskitooppii kana',
      email: 'Imeelii',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Guyyuu',
      weekdays: 'Guyyoota hojii',
      weekly: 'Torbanitti',
      monthly: "Ji'atti",
      hourly: "Sa'aatitti",
      'every-15-minutes': 'Daqiiqaa 15 hunda',
      custom: 'Addaa'
    },
    scheduleHints: {
      daily: 'Guyyaa hunda 9:00 AM',
      weekdays: 'Wiixata hanga Jimaataa 9:00 AM',
      weekly: 'Wiixata hunda 9:00 AM',
      monthly: "Guyyaa jalqabaa ji'a hunda 9:00 AM",
      hourly: "Sa'aatii hunda jalqabatti",
      'every-15-minutes': 'Daqiiqaa 15 hunda',
      custom: 'Sintaksii Cron yookaan afaan uumaa'
    },
    days: {
      '0': 'Dilbata',
      '1': 'Wiixata',
      '2': 'Qibxata',
      '3': 'Roobii',
      '4': 'Kamisa',
      '5': 'Jimaata',
      '6': 'Sanbata',
      '7': 'Dilbata'
    },
    topOfHour: "Sa'aatii hundaa jalqabatti",
    newCron: 'Cron haaraa',
    emptyDescNew:
      "Gaaffii tokko akka cron expression irratti hojjetu saganteessi. OpenAmer isa hojjetaatii bu'aa gara bakka filatteetti geessa.",
    emptyDescSearch: "Gaaffii barbaacha bal'aa yaali.",
    emptyTitleNew: 'Ammaaf hojii saganteeffame hin jiru',
    emptyTitleSearch: 'Waliigalteen hin jiru',
    last: 'Dhumaa:',
    next: 'Itti aanu:',
    noRuns: 'Ammaaf hojiira oole hin jiru',
    manage: 'Bulchi',
    showRuns: 'Hojiira oole agarsiisi',
    hideRuns: 'Hojiira oole dhoksi',
    runHistory: 'Seenaa hojiira oole',
    actionsTitle: 'Gochaawwan hojii Cron',
    resume: 'Cron itti fufsiisi',
    pause: 'Cron dhaabi',
    resumeTitle: 'Itti fufsiisi',
    pauseTitle: 'Dhaabi',
    triggerNow: 'Amma kakaasi',
    edit: 'Cron gulaali',
    deleteTitle: 'Hojii Cron haqi?',
    deleteDescPrefix: 'Kun ni haqa',
    deleteDescSuffix: "yeroo hundaaf. Battalumatti kaka'uu ni dhaaba.",
    deleting: 'Haqaa jira...',
    resumed: 'Cron itti fufame',
    paused: 'Cron dhaabame',
    triggered: "Cron kaka'ame",
    deleted: 'Cron haqame',
    created: 'Cron uumame',
    updated: 'Cron haaromfame',
    failedLoad: "Hojiiwwan Cron fe'uun hin milkoofne",
    failedUpdate: 'Hojii Cron haaromfuun hin milkoofne',
    failedTrigger: 'Hojii Cron kakaasuun hin milkoofne',
    failedDelete: 'Hojii Cron haquun hin milkoofne',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `Guyyaa ${value}`,
    everyDayAt: time => `Guyyaa hundaa sa'aa ${time}`,
    weekdaysAt: time => `Guyyaa torbaan sa'aa ${time}`,
    everyDayOfWeekAt: (day, time) => `Guyyaa ${day} sa'aa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Bara ${dayOfMonth} sa'aa ${time}`,
    everyHourAt: minute => `Sa'aatii hundaa sa'aa :${minute}`,
    actionsFor: title => `Hojii ${title}f`,
    failedSave: "Cron hojii hin olkaa'in",
    editTitle: 'Cron hojii gulaali',
    createTitle: 'Hojii cron haaraa',
    editDesc: 'Sagantaa, gaaffii, ykn bakka ergaa sirreessi. Jijjiirramni kun yeroo itti aanu hojiirra oola.',
    createDesc:
      'Gaaffiin akka ofumaan hojjetu saganteessi. Syntax cron ykn jecha akka "daqiiqaa 15 own hunda" fayyadami.',
    nameLabel: 'Maqaa',
    namePlaceholder: 'Gabaasa ganamaa',
    promptLabel: 'Ajaja',
    promptPlaceholder: 'Xiyyeeffannoo Slack hin dubbisamin gabaasii top 5 imeelidhaan naaf ergi...',
    frequencyLabel: 'Yeroo',
    deliverLabel: 'Ergi gara',
    deliverNeedsHomeChannel: 'dura kannaala manaa set godhadhu',
    modelLabel: 'Moodeela',
    modelDefault: 'Default (moodeela globaala)',
    customScheduleLabel: 'Sagantaa dhuunfaa',
    customPlaceholder: "0 9 * * * ykn guyyoota hojii sa'aatii 9am",
    customHint: 'Expression cron, ykn jechoota akka "sa\'aatii hunda" ykn "guyyoota hojii sa\'aatii 9am".',
    optional: 'Filannoo',
    promptRequired: 'Gaaffiin barbaachisaadha.',
    promptScheduleRequired: 'Gaaffii fi sagantaan barbaachisoodha.',
    scheduleRequired: 'Sagantaan barbaachisaadha.',
    scriptOnlyEditHint: 'Hojii script-qofa (gaaffii AI hin qabu). ID hojii:',
    saveChanges: 'Jijjiirama olkaayi',
    createAction: 'Cron uumi',
    tabs: {
      jobs: 'Hojiiwwan',
      blueprints: 'Balbalaattoota'
    },
    blueprints: {
      tab: 'Balbalaattoota',
      startFrom: 'Jalqabi irraa',
      custom: 'Ofii',
      subtitle: "Otomayishinoota qophaa'an",
      dialogDesc: 'Oddeeffannoo guutii saganteessi.',
      scheduleIt: 'Saganteessi',
      scheduling: 'Sagantaa godhaamu jira...',
      scheduled: 'Blueprint sagantameera',
      loading: 'Blueprints load godhamu jira...',
      failedLoad: "Blueprints load gochuun failure ta'eera",
      emptyTitle: 'Blueprints tokko hin jiru',
      emptyDesc: 'Otomayishin blueprint kunu backend kana irratti hin jiru.'
    },
    runOk: 'Tole',
    runFailed: 'Hin milkaane'
  },
  sidebar: {
    projects: {
      staleBackend:
        "Duubaa OpenAmer haaromsi pirojektii uumuuf — duubaan kee appii desktop kana caalaa moofaa dha (Qindaa'ina → Haaromsaa → Duubaa).",
      deleteConfirm: 'Kun pirojektii qusame OpenAmer irraa haqa. Faayiloonni, repo git, fi worktree hin tuqaman.',
      startWork: 'Worktree haaraa',
      newWorktreeTitle: 'Worktree haaraa',
      newWorktreeDesc: 'Maqaa damee worktree kanaaf kenni.',
      branchPlaceholder: 'fkn. my-feature',
      baseBranchPlaceholder: 'Damee barbaadi…',
      baseBranchNone: 'Dameen hin argamne',
      startWorkFailed: 'Worktree uumuu hin dandeenye',
      convertBranch: 'Damee gara worktree jijjiiri…',
      convertBranchTitle: 'Damee gara worktree jijjiiri',
      convertBranchDesc: "Damee ba'an ban, yookaan damee bilisaaf worktree uumi.",
      convertBranchPlaceholder: 'Damee barbaadi…',
      convertBranchInstead: 'Damee jiru jijjiiri',
      branchOpenExisting: 'bani',
      branchSwitchHome: 'gara home jijjiiri',
      branchCreateWorktree: 'worktree haaraa',
      branchesLoading: "Damee fe'aa jira…",
      noBranches: 'Dameen hin argamne',
      removeWorktree: 'Worktree haqi',
      removeWorktreeFailed: 'Worktree haquuu hin dandeenye (jijjiiramni hin commit taane jiraa?)',
      removeWorktreeConfirm:
        'Git irraa haqi (daayireektarii worktree balleessa; dameen ni hafa), yookaan lane sidebaar irraa dhoksiitii worktree disk irratti dhiisi.',
      removeWorktreeDirty:
        'Worktree kana keessa jijjiiramni hin commit taane jira. Dirqamaan haqi (jijjiirama sana balleessa), yookaan lane qofa dhoksiitii disk irratti dhiisi.',
      forceRemove: 'Dirqamaan haqi',
      back: 'Pirojektii hunda',
      sectionLabel: 'Proojektoota',
      newButton: 'Proojektii haaraa',
      createTitle: 'Proojektii haaraa',
      createDesc: 'Bakka hojii maqaa kenni fi fuula tokko ykn hedduu dabaluu.',
      renameTitle: 'Proojektii jijjiiri',
      addFolderTitle: 'Fuula dabaluu',
      namePlaceholder: 'fakkeenyaaf Skunkworks',
      foldersLabel: 'Fuula',
      ideaLabel: 'Yaada',
      ideaPlaceholder: 'Proojektiin kun maal irratti xiyyeeffata? (IDEA.md keessatti kuufame)',
      ideaGenerate: 'Yaada uumi',
      ideaGenerating: 'Uumuu…',
      ideaShuffle: 'Foormulaa wal jijjiiri',
      noFolders: 'Fuula hin dabalamne.',
      addFolder: 'Fuula dabaluu',
      primaryBadge: 'bakka jalqabaa',
      removeFolder: 'Haquu',
      create: 'Uumuu',
      menu: 'Hojii proojektii',
      menuRename: 'Jijjiiri',
      menuAppearance: "Akkamitti mul'atu",
      noColor: 'Daangaa hin jiru',
      menuAddFolder: 'Fuula dabaluu',
      menuSetActive: 'Hojiirra oolchu',
      menuDelete: 'Haquu',
      reveal: "Fuula keessatti mul'isu",
      copyPath: 'Teessoo koppii',
      removeFromSidebar: 'Giddugala irraa hidhu',
      createFailed: 'Proojektii hin uumamne',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Furii ${label}`,
      reorder: label => `Tartiiba ${label} jijjiiri`,
      toggle: label => `Sagantaalee ${label} bani/cufi`
    },
    loading: "Fe'aa jira…",
    loadMore: "Dabalata fe'i",
    row: {
      pin: 'Qabsiisi',
      unpin: 'Qabsiisaa haqi',
      copyId: 'ID garagalchi',
      export: 'Ala baasi',
      branchFrom: 'Damee',
      rename: 'Maqaa jijjiiri',
      archive: 'Kuusi',
      newWindow: 'Foddaa haaraa',
      hideTabBar: 'Bar tab dhoksi',
      openInNewTab: 'Tab haaraa keessatti bani',
      openInSplit: 'Split keessatti bani',
      copyIdFailed: 'ID seshinii garagalchuu hin dandeenye',
      sessionActions: 'Gochaalee seshinii',
      actionsFor: title => `Gochaaleen ${title}`,
      sessionRunning: 'Seensa hojjetaa',
      needsInput: 'Yaada kee barbaada',
      waitingForAnswer: 'Deebii kee eeggachaa',
      finishedUnread: 'Xumura — dubbifamuu hin qabne',
      backgroundRunning: 'Hojii daangaa hojjetaa',
      handoffOrigin: platform => `Kan ${platform} irraa dabarsee kenname`,
      ownedByProfile: profile => `Profaayilii: ${profile}`,
      renamed: 'Maqaan jijjiirame',
      renameFailed: "Maqaa jijjiiruun failure ta'e",
      renameTitle: 'Seeshana maqaa jijjiiri',
      renameDesc: 'Chat kanaaf mata-duree yaadachiisaa kenni. Haala qulqulluu gochuuf duwwaa dhiisi.',
      untitledPlaceholder: 'Seeshana mata-duree hin qabne',
      untitledChat: id => `Chaa ${id}`,
      ageNow: 'amma',
      ageDay: 'g',
      ageHour: 'sa',
      ageMin: 'daqiiqaa'
    },
    nav: {
      'new-session': 'Session haaraa',
      skills: 'Dandeettii',
      messaging: 'Ergaa',
      artifacts: 'Artiifaktii'
    },
    searchAria: 'Seensota barbaadi',
    searchPlaceholder: 'Seensota barbaadi…',
    clearSearch: 'Barbaachisummaa qulqulleessi',
    noMatch: query => `Sagantaaleen “${query}” wajjin wal siman hin jiran.`,
    results: "Bu'aawwan",
    pinned: 'Kuufame',
    sessions: 'Sessiyoonni',
    cronJobs: 'Hojii Cron',
    groupAriaGrouped: 'Seensota tarree tokkootti agarsiisi',
    groupAriaUngrouped: 'Seensota bakka hojii irratti gareessi',
    showProjects: 'Proojektoota agarsiisi',
    showSessions: 'Seensota agarsiisi',
    groupTitleGrouped: 'Seensota garee keessaa baasi',
    groupTitleUngrouped: 'Bakka hojii irratti gareessi',
    allPinned: 'Hunduu kun kuufame. Dubbii kuufama keessaa baasi agarsiisuuf.',
    shiftClickHint: 'Shift-klik dubbii kuufachuuf',
    noWorkspace: 'Bakka hojii hin jiru',
    noProject: 'Proojektii hin jiru',
    projectEmpty: 'Seensota hin jiru',
    noSessions: 'Seensota hin jiru',
    newSessionIn: label => `Sagantaa haaraa ${label} keessatti`,
    showMoreIn: (count, label) => `${count} dabalataa ${label} keessatti agarsiisi`,
    loadCount: step => `Kan ${step} dabalataa load godhi`,
    dateDivider: {
      today: "Har'a dura",
      yesterday: 'Kaleessa',
      thisWeek: 'Torban kana dura',
      lastWeek: 'Torban darbe',
      thisMonth: "Ji'a kana dura"
    }
  },
  install: {
    incompleteTokenTest: 'Geetweyii kana qoruu dura tokkeenii seshinii galchi.',
    testConnection: 'Qunnamtii qori',
    applyRemote: "Hojiirra oolii irra deebi'ii qunnami",
    backToSetup: "Deebi'i",
    failedTitle: 'Installii hin milkoofne',
    settingUpTitle: 'OpenAmer Agent qopheessaa jira',
    finishingTitle: 'Xumuraa jira',
    failedDesc:
      "Tarkaanfii installii keessaa tokko hin milkoofne. Windows irratti, kun yoo OpenAmer CLI ykn desktop instance biraa hojii irra jiraate ta'uu danda'a. OpenAmer instance hojii irra jiran kamiyyuu dhaabi, sana booda irra deebi'i yaali. Bal'ina guutuu argachuuf odeeffannoo gadii ykn galmee desktop ilaali.",
    activeDesc:
      'Kun qophii yeroo tokkoo qofa. Installer OpenAmer hirkattoota buufachaa fi maashinii kee qopheessaa jira. Banuuwwan itti aanan tarkaanfii kana darbu.',
    fetchingManifest: 'Manifestii installer fidaa jira...',
    error: 'Dogoggora',
    hideOutput: "Bu'aa installer dhoksi",
    showOutput: "Bu'aa installer agarsiisi",
    noOutput: "Hanga ammaatti bu'aan hin jiru.",
    cancelling: 'Haqaa jira...',
    cancelInstall: 'Installii haqi',
    transcriptSaved: "Waraabbii guutuu kan olkaa'ame:",
    copiedOutput: "Koppii ta'e!",
    copyOutput: "Bu'aa koppii godhi",
    reloadRetry: "Irra deebi'ii fe'ii yaali",
    stageStates: {
      pending: 'Eeggachaa',
      running: 'Galchaa jira',
      succeeded: 'Xumurame',
      skipped: 'Darbame',
      failed: 'Kufe'
    },
    oneTimeTitle: 'OpenAmer galchuu yeroo tokko barbaada',
    unsupportedDesc: platform =>
      `Galchiin ofumaan jalqaba banuu amma ${platform} irratti hin jiru. Terminaalii banii ajaja armaan gadii fiigii, sana booda app kana ammas bani. Banuun itti aanu tarkaanfii kana ni darba.`,
    installCommand: 'Ajaja galchuu',
    copyCommand: 'Ajaja garagalchi',
    viewDocs: 'Dokumentii galchuu ilaali',
    installTo: 'Itti galchama',
    retryAfterRun: "Fiigeera -- irra deebi'ii yaali",
    setupChoiceTitle: 'OpenAmer Desktop qopheessi',
    setupChoiceDesc:
      'App kana OpenAmer gateway kan duraan hojjettu waliin walqabsiisi, ykn OpenAmer naannoo kana irratti install godhi.',
    connectExistingTitle: 'OpenAmer kan jiru walqabsiisi',
    connectExistingShort: 'Kan jiru walqabsiisi',
    connectExistingDesc:
      'Backend fageenya fayyadami token seensaa ykn seensa buraasii fayyadami. Install naannoo hin jalqabu.',
    installLocalTitle: 'OpenAmer naannoo keessatti install godhi',
    installLocalDesc: 'OpenAmer download godhi, naannoo Python isaa uumi, fi backend kana kompiitara irratti jalqabi.',
    localStartUnavailable: 'Install naannoo hin jalqabamne. OpenAmer Desktop deebisi fi yaali.',
    remoteSetupTitle: 'OpenAmer kan jiru walqabsiisi',
    remoteSetupDesc: 'URL gateway keeti galchi. OpenAmer Desktop token ykn seensa buraasii barbaachisu adda baasa.',
    remoteUrlTitle: 'URL gateway',
    remoteUrlDesc: "URL bu'uuraa OpenAmer gateway fayyadami, fageenya yoo ta'e https:// dabalatee.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Seensa gateway adda baasu...',
    probeError: 'OpenAmer gateway sana hin argine.',
    identityProvider: 'provider identitii keeti',
    authTitle: 'Seensa',
    authNeedsOauth: provider => `Seensa ${provider} dura gateway kana qorattee.`,
    authSignedIn: 'Seensa buraasii xumurame.',
    connected: 'Walqabame',
    signIn: 'Seensaa',
    signInWith: provider => `Seensa ${provider} fayyadami`,
    enterUrlFirst: 'Dursanii URL gateway galchi.',
    signInIncomplete: 'Bara seensa cufame dura seensa xumurame.',
    tokenTitle: 'Token seensaa',
    tokenDesc: 'Token seensaa gara .env fayyadami fageenya irraa cuqaasi.',
    pasteSessionToken: 'Token seensaa cuqaasi',
    incompleteSignInTest: 'Seensa dura gateway kana OAuth fayyadami.',
    testSucceeded: (baseUrl, version) => `Walqabame ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} / ${total} tarkaanfiiwwan xumuraman`,
    currentStage: stage => ` -- amma: ${stage}`,
    lines: count => `${count} tarree${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent waliin qophii haa jalqabnu.',
    headerDesc:
      'Haasawa jalqabuuf dhiyeessii moodela tokko qunnamsiisi. Filannoowwan hedduun tuqaa tokko qofa fudhatu.',
    preparingInstall: 'OpenAmer installii xumuraa jira. Kun yeroo jalqabaa daqiiqaa tokkoo gadi fudhata.',
    starting: 'OpenAmer jalqabaa jira…',
    lookingUpProviders: 'Dhiyeessitoota barbaadaa jira...',
    collapse: "Hir'isi",
    otherProviders: 'Dhiyeessitoota biroo',
    haveApiKey: 'Fii API qaba',
    chooseLater: 'Dhiyeessii booda filadha',
    recommended: 'Gorfama',
    connected: 'Qunnamte',
    featuredPitch: 'Kaffaltii tokko, moodeloota frontier 300+ — OpenAmer hojjechiisuuf karaa gorfame',
    fireworksPitch: 'API moodela kallattii — moodeloota frontier kan Fireworks qopheesse',
    openRouterPitch: 'Fii tokko, moodeloota dhibbaan — durtii gaarii',
    apiKeyOptions: {
      fireworks: {
        short: 'API moodela kallattii',
        description: 'Moodeloota Fireworks AI qabatuuf kallattiin argachuu.'
      },
      openrouter: {
        short: 'fii tokko, moodeloota hedduu',
        description: 'Moodeloota dhibbaan fii tokko duuba qaba. Installii haaraaf durtii gaarii.'
      },
      openai: {
        short: 'Moodeloota gita GPT',
        description: 'Moodeloota OpenAI kallattiin argachuu.'
      },
      gemini: {
        short: 'Modeloota Gemini',
        description: 'Modeloota Gemini Google garaa garaa.'
      },
      xai: {
        short: 'Modeloota Grok',
        description: 'Modeloota Grok xAI garaa garaa.'
      },
      local: {
        short: 'naannoo ofii',
        description:
          'OpenAmer gara endpoint naannoo ykn ofii ofii OpenAI waliin walqabsiisi (vLLM, llama.cpp, Ollama, kkf).'
      }
    },
    backToSignIn: "Deebi'i seensa",
    getKey: 'Fayyadami',
    replaceCurrent: 'Gatii ammaa jijjiiri',
    pasteApiKey: 'API key cuqaasi',
    localApiKeyPlaceholder: 'API key (filatamaa — endpoint keeti yoo barbaachise)',
    couldNotSave: "Credenshial hin olkaa'in.",
    connecting: 'Walqabsiisu',
    update: 'Haaromsi',
    flowSubtitles: {
      pkce: 'Buraasii kee seensa banuu, booda achi itti fufa',
      device_code: 'Fuula mirkaneessaa buraasii kee banuu — OpenAmer walqabsiisa',
      external: "Bara terminal kee seensaa, booda gara chat deebi'i"
    },
    startingSignIn: provider => `Seensa ${provider} jalqabu...`,
    verifyingCode: provider => `Koodii kee ${provider} waliin mirkaneessa...`,
    connectedProvider: provider => `${provider} walqunname`,
    connectedPicking: provider => `${provider} walqunname. Moodeela durtii filachaa...`,
    signInFailed: 'Seensa hin milkoofne. Yaali.',
    pickDifferentProvider: 'Provider adda filadhu',
    signInWith: provider => `Seensa ${provider} fayyadami`,
    openedBrowser: provider => `Buraasii kee ${provider} banuu.`,
    authorizeThere: 'OpenAmer akkasiitti mirkaneessi',
    copyAuthCode: 'Koodii mirkaneessaa koppii fi cuqaasi gadi.',
    pasteAuthCode: 'Koodii mirkaneessaa cuqaasi',
    reopenAuthPage: 'Fuula mirkaneessaa deebisi',
    autoBrowser: provider =>
      `Buraasii kee ${provider} banuu. OpenAmer akkasiitti mirkaneessi, walqabsiisuun automatic — koppii ykn cuqaasuu hin barbaachisu.`,
    reopenSignInPage: 'Fuula seensa deebisi',
    waitingAuthorize: 'Mirkaneessuu kee eegaa...',
    externalPending: provider =>
      `${provider} CLI mataa isaa tiin seena. Ajaja kana terminal keessatti raawwachiisi, sana booda deebi'ii "Seeneera" filadhu:`,
    signedIn: 'Seensaa koo xumuree',
    deviceCodeOpened: provider => `Buraasii kee ${provider} banuu. Koodii kana galchi:`,
    reopenVerification: "Fuula mirkaneessaa irra deebi'ii bani",
    copy: 'Koppii',
    defaultModel: 'Moodeela durtii',
    freeTier: 'Sadarkaa bilisaa',
    pro: 'Ogeessa',
    free: 'Bilisa',
    price: (input, output) => `${input} seensa / ${output} ba'aa Mtok tokkoof`,
    change: 'Jijjiiri',
    startChatting: 'Eegali',
    docs: provider => `${provider} sanadoota`
  },
  desktop: {
    yoloToggleFailed: 'YOLO jijjiiruu hin dandeenye',
    unknownProfile: 'Profaayilii hin beekamne',
    setProfileFailed: "Profaayilii kaa'uun hin milkoofne",
    sttDisabled: "Sagalee gara barruutti jijjiiruun qindaa'ina keessatti dhaabateera.",
    stopFailed: 'Dhaabuun hin milkoofne',
    regenerateFailed: "Irra deebi'ii uumuun hin milkoofne",
    editFailed: 'Jijjiiruun hin milkoofne',
    resumeFailed: 'Itti fufuun hin milkoofne',
    resumeStrandedTitle: "Seshinii kana fe'uu hin dandeenye",
    resumeStrandedBody:
      "Seshinii kana waliin qunqamni hin milkoofne, yaalii ofumaan godhamenis dhiifame. Gaateweeyiin hojjachaa jiraachuu mirkaneessii, sana booda irra deebi'ii yaali.",
    resumeRetry: "Irra deebi'ii yaali",
    nothingToBranch: 'Damee uumuuf homaa hin jiru',
    branchNeedsChat: 'Damee uumuun dura haasawa jalqabi yookaan itti fufi.',
    sessionBusy: 'Seshiniin hojii irra jira',
    branchStopCurrent: 'Haasawa kana damee uumuun dura deebii ammaa dhaabi.',
    branchNoText: 'Ergaan kun irraa damee uumuuf barruu hin qabu.',
    branchFailed: 'Damee uumuun hin milkoofne',
    deleteFailed: 'Haqquun hin milkoofne',
    archived: 'Kuufameera',
    archiveFailed: 'Kuusuu hin milkoofne',
    cwdChangeFailed: 'Jijjiiramni galmee hojii hin milkoofne',
    cwdStagedTitle: "Galmeen hojii qophaa'eera",
    cwdStagedMessage:
      "Jijjiirama cwd seshinii sochii kana irratti hojiirra oolchuuf backend desktop irra deebi'ii jalqabi.",
    modelSwitchFailed: 'Jijjiirama moodeelaa hin milkoofne',
    sessionExported: 'Seshiniin ala baafameera',
    sessionExportFailed: 'Seshinii ala baasuu hin dandeenye',
    imageSaved: 'Suuraan kuufameera',
    downloadStarted: 'Buufuun jalqabameera',
    restartToUseSaveImage: "Suuraa kuusuu fayyadamuuf OpenAmer Desktop irra deebi'ii jalqabi.",
    restartToSaveImages: "Suuraa kuusuuf OpenAmer Desktop irra deebi'ii jalqabi.",
    imageDownloadFailed: 'Buufuun suuraa hin milkoofne',
    openImage: 'Suuraa bani',
    downloadImage: 'Suuraa buufi',
    savingImage: 'Suuraa kuusaa jira',
    imagePreviewFailed: 'Suuraa duraan ilaaluun hin milkoofne',
    imageAttach: 'Suuraa maxxansi',
    imageWriteFailed: 'Suuraa diskii irratti barreessuun hin milkoofne.',
    imageAttachFailed: 'Suuraa maxxansuun hin milkoofne',
    attachImages: 'Suuraawwan maxxansi',
    clipboard: 'Kilipboordii',
    audioReadFailed: 'Sagalee waraabame dubbisuu hin dandeenye',
    sessionUnavailable: 'Seshiniin hin argamu',
    createSessionFailed: 'Seshinii haaraa uumuu hin dandeenye',
    promptFailed: 'Gaaffiin hin milkoofne',
    providerCredentialRequired: 'Ergaa jalqabaa erguu kee dura ragaa dhiyeessaa dabali.',
    emptySlashCommand: 'Ajaja slash duwwaa',
    desktopCommands: 'Ajajawwan desktop',
    yoloArmed: "YOLO haasawa kanaaf qophaa'e",
    yoloOff: 'YOLO cufame',
    skillCommandsAvailable: count => `${count} ajajawwan dandeettii jiru.`,
    warningLine: message => `Akeekkachiisa: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} seshinii kanaaf`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Piroofaayilii: ${current}. Haasawa piroofaayilii biraa keessatti jalqabuuf /profile <name> ykn filannoo "Seshinii haaraa" fayyadami.`,
    noProfileNamed: (target, available) => `Profaayilii maqaa "${target}" hin jiru. Kan jiran: ${available}`,
    newChatsProfile: name => `Haasawonni haaraa profaayilii ${name} fayyadamu.`,
    branchTitle: n => `Wixinee: Damee #${n}`,
    noClipboardImage: 'Kilipboordii keessatti suuraan hin argamne.',
    clipboardPasteFailed: 'Kilipboordii irraa maxxansuun hin milkoofne.',
    dropFiles: 'Faayiloota darbi',
    handoff: {
      pickPlatform: 'Bakka itti geeffamuu filadhu',
      success: platform => `Gara ${platform}tti dabarfameera. Yeroo barbaaddetti asitti itti fufi.`,
      systemNote: platform => `↻ Gara ${platform}tti dabarfameera — yeroo barbaaddetti asitti itti fufi.`,
      failed: error => `Dabarsuun hin milkoofne: ${error}`,
      timedOut: 'Gateway eeguun yeroon darbe. `openamer gateway` hojjechaa jiraa?'
    }
  },
  assistant: {
    tool: {
      titles: {
        session_search_recall: {
          done: 'Seenaa seshinii barbaade',
          pending: 'Seenaa seshinii barbaadaa',
          pendingAction: 'Barbaadaa'
        },
        terminal: {
          done: 'Ajaja raawwate',
          pending: 'Ajaja raawwataa',
          pendingAction: 'Raawwataa'
        },
        todo: {
          done: 'Hojiiwwan haaromfaman',
          pending: 'Hojiiwwan haaromsaa',
          pendingAction: 'Haaromsaa'
        },
        vision_analyze: {
          done: 'Fakkii xiinxale',
          pending: 'Fakkii xiinxalaa',
          pendingAction: 'Xiinxalaa'
        },
        web_extract: {
          done: 'Fuula weebii dubbise',
          pending: 'Fuula weebii dubbisaa',
          pendingAction: 'Dubbisaa'
        },
        web_search: {
          done: 'Weebii barbaade',
          pending: 'Weebii barbaadaa',
          pendingAction: 'Barbaadaa'
        },
        write_file: {
          done: 'Faayilii gulaale',
          pending: 'Faayilii gulaalaa',
          pendingAction: 'Gulaalaa'
        },
        browser_click: {
          done: 'Kitaaba tuqame',
          pending: 'Kitaaba tuqaa',
          pendingAction: 'Tuqaa'
        },
        browser_fill: {
          done: 'Filuufii guutame',
          pending: 'Filuufii guutuu',
          pendingAction: 'Guutuu'
        },
        browser_navigate: {
          done: 'Fuula baqame',
          pending: 'Fuula baqaa',
          pendingAction: 'Baqaa'
        },
        browser_snapshot: {
          done: 'Suura fuula qabame',
          pending: 'Suura fuula qabuu',
          pendingAction: 'Qabuu'
        },
        browser_take_screenshot: {
          done: 'Suura qabame',
          pending: 'Suura qabuu',
          pendingAction: 'Qabuu'
        },
        browser_type: {
          done: 'Fuula irratti barreessuu',
          pending: 'Fuula irratti barreessuu',
          pendingAction: 'Barreessuu'
        },
        clarify: {
          done: 'Gaaffii gaafate',
          pending: 'Gaaffii gaafachuu',
          pendingAction: 'Gaaffii gaafachuu'
        },
        cronjob: {
          done: 'Hojii cron',
          pending: 'Hojii cron qopheessuu',
          pendingAction: 'Qopheessuu'
        },
        edit_file: {
          done: 'Faayilii gulaalte',
          pending: 'Faayilii gulaalu',
          pendingAction: 'Gulaalu'
        },
        execute_code: {
          done: 'Raane koodii',
          pending: 'Skiriptii barreessuu',
          pendingAction: 'Skiriptii barreessuu'
        },
        image_generate: {
          done: 'Suuraa uumame',
          pending: 'Suuraa uumaa jira',
          pendingAction: 'Uumaa jira'
        },
        list_files: {
          done: 'Faayiliiwwan tarreeffaman',
          pending: 'Faayiliiwwan tarreessaa jira',
          pendingAction: 'Tarreesaa jira'
        },
        patch: {
          done: 'Faayilii suphame',
          pending: 'Faayilii suphaa jira',
          pendingAction: 'Suphaa'
        },
        read_file: {
          done: 'Faayilii dubbisuu',
          pending: 'Faayilii dubbisaa jira',
          pendingAction: 'Dubbisaa jira'
        },
        search_files: {
          done: 'Faayiliiwwan barbaadaman',
          pending: 'Faayiliiwwan barbaadaa jira',
          pendingAction: 'Barbaadaa jira'
        }
      },
      code: 'Koodii',
      copyCode: 'Koodii garagalchi',
      renderingImage: 'Suuraa agarsiisaa',
      copyOutput: "Bu'aa koppii",
      copyCommand: 'Ajaja koppii',
      copyContent: 'Qabiyyee koppii',
      copyUrl: 'URL koppii',
      copyResults: "Bu'aa koppii",
      copyQuery: 'Gaaffii koppii',
      copyFile: 'Faayilii koppii',
      copyPath: 'Daandii koppii',
      outputAlt: "Bu'aa meeshaa",
      rawResponse: 'Deebii qilleensaa',
      copyActivity: 'Hojiirra oolmaa koppii',
      recoveredOne: "Deebi'ee booda tarkaanfii 1 dogongoraa",
      recoveredMany: count => `Deebi'ee booda ${count} tarkaanfii dogongoraa`,
      failedOne: 'Tarkaanfii 1 dogongoraa',
      failedMany: count => `Tarkaanfiiwwan ${count} kufan`,
      statusRunning: 'Oolaa',
      statusError: 'Dogoggora',
      statusRecovered: "Deebi'ee",
      statusDone: 'Xumura',
      actions: {
        read: 'Barreessuu',
        reading: 'Barreessuu',
        opened: 'Baqame',
        opening: 'Baqaa',
        failedToOpen: 'Baquu hin milkoofne',
        searched: 'Barbaadame',
        searching: 'Barbaacha',
        ran: 'Raane',
        running: 'Oolaa',
        ranCode: 'Raane koodii',
        runningCode: 'Skripti'
      },
      prefixes: {
        browser: 'Browzara',
        web: 'Weebii'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Oolaa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Oolaa ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: "Seeshinii fe'aa jira",
      showEarlier: 'Ergaawwan duraanii agarsiisi',
      loadingResponse: "OpenAmer deebii fe'aa jira",
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Yaadaa jira',
      today: time => `Har'a, ${time}`,
      yesterday: time => `Kaleessa, ${time}`,
      copy: 'Waraabi',
      refresh: 'Haaromsi',
      moreActions: 'Gochaawwan dabalataa',
      branchNewChat: 'Chat haaraa keessatti damee',
      dismissError: 'Dogoggora dhiisi',
      readAloudFailed: 'Dubbisa sagaleen hin milkoofne',
      preparingAudio: 'Sagalee qopheessaa jira...',
      stopReading: 'Dubbisuu dhaabi',
      readAloud: 'Sagaleen dubbisi',
      editMessage: 'Ergaa gulaali',
      expandMessage: "Ergaa babal'isi",
      scrollToBottom: 'Gara jalaatti siqii',
      stop: 'Dhaabi',
      restorePrevious: 'Qabxii eegumsaa duraa deebisi',
      restoreCheckpoint: 'Qabxii eegumsaa deebisi',
      restoreFromHere: "Qabxii eegumsaa deebisi — gaaffii kana irraa irra deebi'ii raawwachiisi",
      restoreTitle: 'Gara qabxii eegumsaa kanaatti deebisuu?',
      restoreBody:
        "Wanti gaaffii kana booda jiru hundi haasawa irraa ni haqama, gaaffiinis as irraa irra deebi'ee ni raawwatama.",
      restoreConfirm: "Deebisi fi irra deebi'ii raawwachiisi",
      restoreNext: 'Qabxii eegumsaa itti aanu deebisi',
      goForward: 'Fuuldura deemi',
      sendEdited: 'Ergaa gulaalame ergi',
      attachingFile: 'Itti hidhaa jira…'
    },
    approval: {
      gatewayDisconnected: 'Balballi OpenAmer hin hidhamne',
      sendFailed: 'Deebii eeyyamaa erguu hin dandeenye',
      run: 'Fiigsi',
      command: 'Ajaja',
      moreOptions: 'Filannoowwan hayyama dabalataa',
      allowSession: 'Seeshinii kana hayyami',
      alwaysAllowMenu: 'Yeroo hunda hayyami…',
      jumpToApproval: 'Hayyamni barbaachisa',
      reject: 'Didhi',
      alwaysTitle: 'Ajaja kana yeroo hunda hayyamuu?',
      alwaysDescription: pattern =>
        `Kun akkaataa “${pattern}” gara galmee hayyama dhaabbataa keetii (~/.openamer/config.yaml) dabalata. OpenAmer ajaja akkanaa irra deebi'ee hin gaafatu — seeshinii kana keessatti yookaan seeshinii gara fuulduraa kamiyyuu keessatti.`,
      alwaysAllow: 'Yeroo hunda hayyami'
    },
    clarify: {
      notReady: "Gaaffiin ibsa amma hin qophaa'e.",
      gatewayDisconnected: 'Balballi OpenAmer hin hidhamne.',
      sendFailed: 'Deebii ibsuu erguu hin dandeenye',
      loadingQuestion: "Gaaffiin fe'aa jira…",
      other: 'Kan biraa (deebii kee barreessi)',
      placeholder: 'Deebii kee barreessi…',
      skip: 'Darbi',
      skipped: 'Darbame',
      continueLabel: 'Itti fufi',
      lateAnswer: (question, choice) => `Waa'ee: "${question}" — deebiin koo: ${choice}`,
      lateAnswerTip: 'Deebii kana ergaa hordoffiitti qopheessi',
      lateAnswerHint: 'Gaafannoon kun amma eeggachaa hin jiru. Ergaa hordoffii taasisuuf filannoo filadhu.'
    }
  },
  prompts: {
    gatewayDisconnected: 'Balballi OpenAmer hin walqabne',
    sudoSendFailed: 'Jecha darbii sudo erguu hin dandeenye',
    secretSendFailed: 'Iccitii erguu hin dandeenye',
    sudoTitle: 'Jecha darbii bulchaa',
    sudoDesc:
      'OpenAmer ajaja mirga qabu raawwachuuf jecha jecha darbii sudo kee barbaada. Inni wakalaa naannoo kee qofaaf ergama.',
    sudoPlaceholder: 'jecha darbii sudo',
    secretTitle: 'Iccitiin barbaachisa',
    secretDesc: 'OpenAmer itti fufuuf ragaa barbaada.',
    secretPlaceholder: 'Gatii iccitii'
  },
  composer: {
    queueSend: 'Dirnaa',
    queueDelete: 'Haqi',
    queueResume: 'Itti fufi',
    queueResumeTip: "Dhaabiifti dhaabbate — itti fufi turns ta'ee dhaabbatuuf.",
    queueStuckTitle: 'Eramaan hin dhaabbatne.',
    queueStuckBody: "Turn ta'e harkaan hin dhaabbatne. Innis ammaanii qulqulluu — isaa dabdooii dhaabbatuuf.",
    previewUnavailable: 'Ergama hin argamne.',
    dictating: 'Hubaa caaptamaa',
    preparingAudio: "Sagalee qophaa'aa",
    speakingResponse: 'Deebiifama sagalee yeroo',
    readingAloud: 'Hufaataa',
    themeSuggestions: 'Bifa kombuutarii manaa irratti yaadannoo',
    noMatchingThemes: 'Bifoonni biraaan tarraan hin argamne.',
    themeTryPre: 'Hidhi',
    themeTryPost: '.',
    attachLabel: 'Kuusaa',
    files: 'Fayilii…',
    folder: 'Faayilii mana…',
    images: 'Sawwichi…',
    pasteImage: "Sawwicha liqaa'uu",
    promptSnippets: 'Qabatamaa galmaa…',
    tipPre: 'Qofa: barra',
    tipPost: "faayilii keessatti tarraa'uuf.",
    snippetsTitle: 'Qabatamaa galmaa',
    snippetsDesc: 'Galmaa starterii filadhu, kompoozaraa keessatti dhiifnaaf.',
    dropFiles: 'Fayilii dhiibi itti kuusaa',
    dropSession: 'Dhiibi kana marii irratti linkii gochuu.',
    snippets: {
      codeReview: {
        label: "Qabaa'uu koodii",
        description: "Gahinga amma jijjiirama bu'uurreeffamuu, edge case dhalaa, test dhumna sifatee ilaali.",
        text: "Kana bugu, bu'uurreeffamuu, test dhumna sifatee qabaadhu."
      },
      implementationPlan: {
        label: 'Plaana koodii fudhatamaa',
        description: 'Koodii tuutaa dursee, yoo dhifama dhalaa qabuuf, qofa ibsamee.',
        text: 'Koodii beenguuf dura, implementation plan Briefaan qabaadhu.'
      },
      explainThis: {
        label: 'Kani ibsamee.',
        description: 'Koodii filadhe akkami hojjetu walii seenotaaf, faayiliiwwan ijoo irratti linkii qabu.',
        text: 'Kani akkami hojjetu ibsamee, faayiliiwwan ijoo naannatti naatti.'
      }
    },
    message: 'Ergaa',
    wakingProfile: profile => `${profile} banamaa jira…`,
    placeholderStarting: 'OpenAmer jalqabaa jira...',
    placeholderReconnecting: "OpenAmer irra deebi'anii qunnamuun jira…",
    placeholderFollowUp: 'Hordoffii ergi',
    newSessionPlaceholders: [
      'Maal ijaaraa jirra?',
      'OpenAmer-f hojii kenni',
      'Maal yaadaa jirta?',
      'Waan barbaaddu ibsi',
      'Maal irratti hojjechuu qabna?',
      'Waan barbaadde gaafadhu',
      'Galmaan jalqabi'
    ],
    followUpPlaceholders: [
      'Hordoffii ergi',
      ' Odeeffannoo dabalataa kenni',
      'Gaaffii kee sirreessi',
      'Itti aanu maali?',
      'Itti fufi',
      'Dabalii dabali',
      'Sirreessi ykn itti fufi'
    ],
    startVoice: 'Marii sagalee jalqabi',
    queueMessage: 'Ergaa qaruu',
    steer: "Adeemsa ammaa to'adhu",
    stop: 'Dhaabi',
    send: 'Ergi',
    speaking: 'Dubbachaa jira',
    transcribing: 'Gara barreeffamaatti jijjiiraa jira',
    thinking: 'Yaadaa jira',
    muted: 'Sagaaleen cufameera',
    listening: 'Dhageeffachaa jira',
    muteMic: 'Maayikroofooni cufi',
    unmuteMic: 'Maayikroofooni bani',
    stopListening: 'Dhageeffachuu dhaabi ergi',
    stopShort: 'Dhaabi',
    endConversation: 'Marii sagalee xumuri',
    endShort: 'Xumuri',
    stopDictation: 'Dubbii barreessuu dhaabi',
    transcribingDictation: 'Dubbii barreessaa jira',
    voiceDictation: 'Dubbii sagalee',
    speakReplies: 'Deebiiwwan sagaleen dubbisi',
    stopSpeakingReplies: 'Deebiiwwan sagaleen dubbisuu dhaabi',
    lookupLoading: 'Barbaadaa jira…',
    lookupNoMatches: 'Wal-simannaan hin jiru.',
    lookupTry: 'Yaali',
    lookupOr: 'ykn',
    commonCommands: 'Ajajoota beekamoo',
    hotkeys: 'Kiiyoonni gabaabaa',
    helpFooter: "paaneela guutuu bana · backspace'n dhaabi",
    commandDescs: {
      '/help': 'tarree ajajootaa + kiiyoonni gabaabaa guutuu',
      '/clear': 'seeshana haaraa jalqabi',
      '/resume': 'seeshana duraanii itti fufi',
      '/details': "sadarkaa bal'ina barreeffamaa to'adhu",
      '/copy': 'filannoo ykn ergaa gargaaraa dhumaa garagalchi',
      '/quit': "OpenAmer irraa ba'i"
    },
    hotkeyDescs: {
      'composer.mention': 'faayilii, foldarii, URL, git wabii',
      'composer.slash': 'paalettii ajajaa slash',
      'composer.help': 'gargaarsa saffisaa kana (haquuf Delete)',
      'composer.sendNewline': 'ergi · Shift+Enter sarara haaraaf',
      'composer.sendQueued': 'Ergi yeroo tarreeffame itti aanu',
      'keybinds.openPanel': 'Ceephaa kiiboodii hunda',
      'composer.cancel': 'Cufi agarsiisa · haqi raawwii',
      'composer.history': "Naanna'i agarsiisa / seenaa"
    },
    attachUrlTitle: 'Maxxansi URL',
    attachUrlDesc: 'OpenAmer fuula sana ni fida, yeroo kanaaf akka kontekstiitti isa ni dabala.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL guutuu dabali, fkn ',
    attach: 'Maxxansi',
    queued: count => `${count} Tarreeffame`,
    queuedPaused: count => `${count} Tarreeffame — dhaabame`,
    attachmentOnly: 'Yeroo maxxansaa qofa',
    emptyTurn: 'Garaagarummaa hin jiru',
    attachments: count => `${count} faayilii dabalee${count === 1 ? '' : 's'}`,
    editingInComposer: 'Gulaallii keessatti barreessaa',
    editingQueuedInComposer: 'Gulaallii tura qophaawaa barreessaa keessatti',
    queueEdit: 'Gulaali',
    queueSendNext: 'Itti fufaa',
    previewLabel: label => `Dursee ilaali ${label}`,
    couldNotPreview: label => `Dhiheessi ${label} hin argamne`,
    removeAttachment: label => `Haquu ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Laboora prompt',
      description: 'Barbaadi, mata-dureen ilaali, ykn promptota kee kuusi.',
      searchPlaceholder: 'Promptota barbaadi',
      saved: 'Promptota kuufaman',
      savedEmpty: 'Promptota kuufaman amma hin jiran',
      topicsTitle: 'Mata-dureewwan',
      showLess: 'Xiqqaa agarsiisi',
      showMore: "Baay'ee agarsiisi",
      filterAll: 'Hunda',
      filterCore: 'OpenAmer',
      filterOwn: 'Koo',
      empty: 'Prompt tokko illee hin walsimu',
      emptyHint: 'Mata-duree biraa filadhu ykn barbaacha qulqulleessi.',
      newPrompt: 'Prompt haaraa',
      newPromptTitle: 'Mata-duree',
      newPromptBody: "Barruu prompt [bakka bu'oota] waliin",
      savePrompt: 'Prompt kuusi',
      cancelPrompt: 'Dhiisi',
      bookmark: 'Prompt mallattoo godhi',
      unsavePrompt: 'Mallattoo haqi',
      removePrompt: 'Prompt haqi',
      suggestedByCore: 'OpenAmer kan dhiyeesse',
      createdByYou: 'Ati kan uumte',
      insertHint: 'prompt irratti gochuun isa kompoozerii keessa galcha',
      topics: {
        analyze: 'Xiinxali',
        ask: 'Weeessi',
        assist: 'Gargaarsi',
        followUp: 'Dabarsa',
        code: 'Koodii',
        create: 'Uumama',
        edit: 'Gulaalu',
        learn: 'Baroota',
        optimize: 'Optimizeeffama',
        personalize: 'Personalizeeffama',
        prepare: "Qophaa'a",
        troubleshoot: 'Rakkoota furuu'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Qoruu AI gargaarsaa qabsaa ilaalamaa qoruu namaa [purpose] walqixxee: humna, dhibee hin argamne, hangi toojja qabsi argama qabu qofa.',
          title: 'Qoruu AI qoruu namaa walqixxee'
        },
        'compare-options': {
          body: 'Faayidaa qofa rakkoo [Option A] fi [Option B] [project] k criteriaa ilaalamaa qabuuf qabu, booda kanaan gorfidhu sababahaan.',
          title: 'Karoora A fi B mweighii'
        },
        'compare-history': {
          body: "Qoruu [projects or approaches] [time range] keessatti hojjetamuu isaanii qabu, barsiisii ammaa qofa qabu socho'aa bu'u.",
          title: 'Qoruu hojjetama duraa'
        },
        'summarize-differences': {
          body: "Qabiyyee [tool 1] fi [tool 2] [use case] keessatti kalaa qabuun faayidaa, qaqa'aa, caccabaa, riski qabuun tarreeffadhu.",
          title: 'Tarreeffadhu kalaa qabiyyee'
        },
        'root-cause': {
          body: "[symptom] qabu, sababii asaa dhalaa qabiyyee dheeraa irraa bu'u. Tilmaama kulliif qabiyyee sabaa ta'u isaa qabuuf qabu.",
          title: "Sababii qabiyyee dhalaa irraa bu'u"
        },
        'measure-claim': {
          body: "Qabiyyee koo [claim] dha. Safara qabiyyee itti ammaa ta'u sababaa isaa qabuu yoo ta'e, isaa qabu, booda lakkaawus.",
          title: 'Qabiyyee safaraa geessadhu'
        },
        'clarify-scope': {
          body: 'Yoo [task] hojjetu, gaafilee shan deebii isaanii qaqqabaa hojjaa jijjiiru qabuuf na gaafadhu.',
          title: 'Ijaarsa dura ibsaa qabu'
        },
        'challenge-assumptions': {
          body: "Waajjira kana [area] irratti qabiyyee isaa kamiyyuu tarreessi. Qabiyyee safsanii dhaqqamee dhaan qabiyyee raawataa ta'e markaaduu.",
          title: 'Qabiyyee qaqqabe dhaabbatan qaawwinee baasi'
        },
        'whats-missing': {
          body: "Hega [goal] xumuramee barbaachisee maaltu dhi'aa? Ragaa, qabiyyee, barreeffamaa, qabeenya koodu qaqqabeerratti gowwoomsuu addaaddaa tarreessi.",
          title: "Maaltu dhi'aa"
        },
        'decision-record': {
          body: "Barreeffama deegalamaa [decision] irratti ka'i: naannoo, filannoo ilaalu, filannoo, cawaaqibaa, maaltuu deegalama kana bakka bu'u.",
          title: "Barreeffama deegalamaa ka'i"
        },
        'second-opinion': {
          body: "Waa'ee [plan or code] sotti dhuguu baasi. Maal meeshaa kana tuutaa? Hanga maaltuu lafee?",
          title: 'Yaadannoo lamaa qaawwinee barbaadhi'
        },
        'plan-my-day': {
          body: "Shaakala kana keessa qabiyyee biraa ta'e dhimma isaa jijjiiri. Guyyaa kana hojii gargaa ta'e sadii filadhu, sababa isaa waliin.",
          title: 'Guyyaa koo qabeessi'
        },
        'summarize-thread': {
          body: 'Wajjira kana sochetti: deegalamaa, gaarri, maaltuu itti fufu. Jechuun 150 gadiitti qabsi.',
          title: 'Wajjira kana sochetti'
        },
        'draft-reply': {
          body: "Deebii [message] afaan koo qabeessi: gabaabaa, dhugaa, qaqqabe hin qabu. Isaa irraa maaltu dhi'aa ta'e tokko baasi.",
          title: 'Deebii qabeessi'
        },
        checklist: {
          body: "[goal] liisteeffama tureetti dhaabbataa sal'ii ta'e, kanaatti qabiyyee kamiyyuu ragaa dhuguu malee xumuramee hin dhaqqinuf.",
          title: "Kana liisteeffama sal'ii ta'eetti dhaabbataa"
        },
        'meeting-notes': {
          body: "Barreeffama kana kireessa kireessummaa ta'e, itti fufi waliin, erga deegaa maaltu qabiyyee ta'anii dhaqqamee dhaan tarreessi.",
          title: "Barreeffama kireessa ta'eetti dhaabbataa"
        },
        'resume-work': {
          body: 'Shaakala kana haala ammaa qaawwee, nagaa dhugaa natti baasi: maaltuu dhaabne, maaltuu safsanii dhaqqame, itti fufi tokko.',
          title: 'Nagaa dhugaa itti fufi'
        },
        'find-open-todos': {
          body: "Shaakala kana keessatti TODO, FIXME, koodi walqixa ta'e barbaadi, erga kaffaltii ta'e dhimma isaa tarreessi.",
          title: 'Nagaa dhugaa barbaadi'
        },
        'recap-session': {
          body: 'Nagaa dhugaa [topic] irratti sochoo: maaltuu diskketti jijjiirame, maaltuu qofa dhugaa, maaltuu ragaa dhaqqatu.',
          title: 'Nagaa dhugaa sochoo'
        },
        'catch-up-changes': {
          body: "Koonoo kana keessatti maaltuu [date or commit] irraa jijjiirame natti baasi, jijjiirama dhugaa koodi ijaa'aa ta'eewwan koodi qopheeffamaa irraa addaaddaa baasi.",
          title: 'Waan jijjiirame beeksifadhu'
        },
        'restore-context': {
          body: 'Konttekstii koo [task] irratti repoo fi qabiyyee irratti irraa dhangalaa: maay qabatu, akkuma qabiyyee testaa, eega meeshaanni itti fudhatu.',
          title: "Konttekstii koo irraa deebi'i"
        },
        'code-review': {
          body: 'Jijjiirraa ammaa miidhuun, edge case dhiifameef, testi hin jirreef qabaa. Raawwattoota cimaanin gowwoomsaani, faayilii fi tarree irratti.',
          title: 'Koodii qabaa'
        },
        'implementation-plan': {
          body: 'Qabiyyee koodii tuutaa dura barreeffadhu: faayilii, jijjiirraa tarreeffama, riski, eega tarreeffamaan tokkoon ni verifiyaa.',
          title: 'Qabiyyee haaromsa'
        },
        'explain-this': {
          body: 'Waan kanaatti ibsame naannoo faayiliiwwan muudamaa koo qabeessi: eegumsa, data flow, qabiyyee itti fudhatu.',
          title: 'Koodii kana ibsame'
        },
        'write-tests': {
          body: "Testi jijjiirraa kanaa irraa hafe barreeffadhu, isa tokko toojjiin dura faa'ee jiraa. Isaan eesfalii output isaa ni muuni.",
          title: 'Testi hafe barreeffadhu'
        },
        'find-bug': {
          body: "Sababii [symptom] ta'e barbaadhu. Eega yeroo tokkoon yaadannoo qabaa, meeshaan isa qabaa yoo ta'e ni qabaa yoo dhugne ta'e ni dhangalaa, kana booda koodii jijjiiri.",
          title: 'Bugga barbaadhu'
        },
        'tighten-diff': {
          body: "Jijjiirraa kanaa raawwataa xumuramaa ta'eetti fudhalii. Maay dhiifuu qabaa tarreeffadhu.",
          title: 'Diff xumuramaa qabaa'
        },
        'scaffold-feature': {
          body: "[feature] guutuu dhaqa'i: data model, eegumsa, testi, dokumenti. Faayilii walqixa taa hundaa maqaa.",
          title: "Feature dhaqa'i"
        },
        'write-readme': {
          body: 'README projecktii kanaa barreeffadhu: maay qabatu, akkuma eegalu, akkuma verifiyaa, eega limiti beekama.',
          title: 'README barreeffadhu'
        },
        'api-endpoint': {
          body: "Endpoint [resource] qabaa: route, validayishnii, error case, test tokko case tokkoon. Qabiyyee jiraa irratti hiri'i.",
          title: 'Endpoint qabaa'
        },
        'ui-component': {
          body: "[component] primitiivii jiraa irratti ijaa'i: state loading, empty, error, full, eega keyboard access.",
          title: "UI component ijaa'i"
        },
        'sample-data': {
          body: 'Data sample haqiiqaa [entity] qabaa: 20 tarree edge case UI itti fudhatu mulqisu.',
          title: 'Data sample uumii'
        },
        'rename-across': {
          body: 'Maqaa [old name] gara [new name] jijjiiri hunda keessatti, testota, docs fi config dabalatee. Liistii dura agarsiisi.',
          title: 'Jijjiiruu guutuu codebase keessatti'
        },
        'extract-function': {
          body: "Kutaa [block] fankshinii maqaa qabu keessatti baasii, testii waliin. Hojii wal fakkaataa tiksuu fi maaliif maqaan sirrii akka ta'e ibsi.",
          title: 'Fankshinii baasii'
        },
        'migrate-api': {
          body: 'Call site [call site] gara [new API] jijjiiri. Hojii hunda garaagarummaa tarreessi fi testii tokko tokko qopheessi.',
          title: 'Jijjiiruu gara API haaraa'
        },
        'update-deps': {
          body: "Dependency [dependency] gara version haaraa sirrii ta'eetti haaromsi, qorannoo gaggeessi, fi maal akka badii ta'e diffiin sirreessuu gabaasi.",
          title: 'Haaromsi dependencies'
        },
        'format-pass': {
          body: "Formatter [path] irratti hojiirra oolchu commit addaa ta'ee, jijjiirama dhugaa itti aanu dubbifamuuf. Diff qofa formatting akka ta'e mirkaneessi.",
          title: 'Formatter qofa'
        },
        'tour-codebase': {
          body: 'Qajeelfama dubbisuu codebase kana: faayila shan kan ibsu hedduu, sirna sirrii keessatti, jecha tokko tokko.',
          title: 'Codebase daawwadhu'
        },
        'teach-concept': {
          body: 'Barreessi [concept] jalqaba waan beekuu kootii [related thing] irraa, fakkeenya hojjatame tokko fi dogoggora tokko.',
          title: 'Barreessi concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] kaayyoo gara systemitti seenu hanga kuusamu fi agarsiisamu. File fi fankshinii hundaa maqaa kenni.',
          title: 'Trace data flow'
        },
        'quiz-me': {
          body: "Quiz [topic] gaaffii shan, dhiphuu, booda kan dogongorri ta'e ibsi.",
          title: 'Quiz'
        },
        'reading-list': {
          body: 'Qabiyyee dubbisuu gabaabaa [topic]: madda jalqabaa, isa kam isa deebii fi isa kam hin deebisu ibsi.',
          title: 'Qabiyyee dubbisuu qopheessi'
        },
        'profile-hotpath': {
          body: "Profile [path or function] fi baasii sadii ol ta'an lakkoofsaan maqaa kenni. Jijjiirama hin godhin hanga madaallii irra deebi'utti.",
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: "Token cost [prompt or request] hir'isi 50% hin dogongorin. Durii fi booda agarsiisi.",
          title: "Token cost hir'isi"
        },
        'cache-plan': {
          body: "Cache [call] qopheessi: key, invalidation, risk staleness fi testii kan dubbii dhabu hin danda'amne agarsiisu.",
          title: 'Kuusaa dabaluu'
        },
        'query-tuning': {
          body: "[query] daangeessuuf yoo taasisu, qa'aa isaa duraa fi boodaas ibsi. Hanga qa'aan hin jiraane yoo taasisu, kana ibsi dhaafii.",
          title: "Qa'aa tuneessu"
        },
        'bundle-size': {
          body: "Waa [bundle] [size] dhaqaqaa ta'e sababuu ibsuu, gowwoomsuu yoo uumamaa jijjiiru. Garaajjira isa qa'aa ragaa dhaqqabsiisi.",
          title: 'Buundlee gowwoomsuu'
        },
        'set-tone': {
          body: "Hundaa kanatti dee booda, [tone, e.g. blunt and short] qa'aa kennuu. Koodii fi commitii Inglishihaa fufi.",
          title: 'Dheeraa qabuu'
        },
        'set-format': {
          body: 'Dejjata dursee kennuu, boodaas hanga sadii line gargaa. Gidduu hin jiru, xumuramaa boodaas hin jiru.',
          title: 'Forma dejjata qabuu'
        },
        'define-boundaries': {
          body: "Qaawwii kana kireessaaf yaadannaa: yeroo hundaa [do this], yeroo hundaa [do that] hin qabsiisu. Hanga irra deebi'ee hin qabsiisu.",
          title: 'Qabsiuu fi qabsiuu dhiiftu qabuu'
        },
        'remember-context': {
          body: "Kana qa'aa itti fufaa ta'ee kuusaa qabuu: [fact]. Kana yoo kireessaaf itti fufuuf yoo fudhatetti, gaafachuu malee fayyadamaa.",
          title: "Qa'aa kana yaadannaa"
        },
        'explain-my-style': {
          body: "Erkeegee koo dubbifadhu, hojii stayilii koo shan qa'ee ibsuu, boodaas ma jijjiiru akka koo itti fufuuf ibsuu.",
          title: 'Stayilii koo dubbifadhu'
        },
        'release-checklist': {
          body: "Checklist releezaa [version] qabuu: maan qaqqabe, maan ni baa'a, maan beeffama, trigger rollbaakii.",
          title: 'Checklist releezaa'
        },
        'migration-plan': {
          body: "Qa'aa migraashoonaa [change] qabuu: tarree qabxii, maan lama safe ta'e, qa'ee kaa kaa qaqqabsuu.",
          title: "Qa'aa migraashoonaa"
        },
        'test-plan': {
          body: "Qa'aa testii [feature] qabuu: caseen raa'ee qaqqabu, test tokkoon tokkoon, hanga testii dursee qabsiiftu.",
          title: "Qa'aa testii"
        },
        'risk-register': {
          body: "Riskii [plan] ga'uun, sochii, cinaa'i, calaqqii daangaa qaqqabaa tokkoon tokkoon.",
          title: 'Galmee riskii'
        },
        'rollback-plan': {
          body: "Qa'aa rollbaakii [change] qabuu: qabxii duwwaa duwwaa duubatti, daata maan ture, akka rollbaakii hojjetu ragaa dhaqqabsuu.",
          title: "Qa'aa rollbaakii"
        },
        'debug-repro': {
          body: "Cuphaa xiqqaadha [bug] calaqqisiisu ijaarii akkamitti akka kufu agarsiisi. Repro amanamaa ta'uu dura sirreessi.",
          title: 'Calaqqisiisummaa ijaari'
        },
        'read-stacktrace': {
          body: 'Stack trace kana dubbisi, frame nuuf dhimma qabu jalqabaa waami, akkasumas haala koodichi itti ture ibsi.',
          title: 'Stack trace dubbisi'
        },
        'flaky-test': {
          body: 'Maaliif [test] kun shakkiin guute: yeroodhaa, haala wal-giraa ykn naannoo koodiiti? Ragaa ibsi, sana booda sababa isaa sirreessi.',
          title: 'Test shakkiin guute sirreessi'
        },
        'env-diff': {
          body: 'Naannoo [thing] itti hojjetu fi kan itti kufu wal bira qabi: version-oota, karaalee, env vars, fi hayyama.',
          title: 'Naannoo wal bira qabi'
        },
        'recover-state': {
          body: "Haalli kun cabee jira: [symptom]. Maaltu amma dura sirrii ta'ee jira kan jedhu addaan baasi, backup godhadhu, sana booda tarkaanfii tokko tokkoon sirreessi.",
          title: 'Haala cabee recover godhi'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentoota',
    running: "Sochoo'aa",
    stop: 'Dhaabi',
    background: count => `${count} Duubbee`,
    subagents: count => `${count} Ajajaa xiqqaa${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Hojii ${done}/${total}`,
    dismiss: 'Dhiisu',
    exit: code => `Ba'i ${code}`,
    coding: {
      title: 'Mootii hojii',
      noBranch: 'Qoodinsa hin jiru',
      detached: 'qoodinsa hin qabne',
      clean: 'Saffisi',
      changed: count => `${count} jijjiirame`,
      ahead: count => `${count} dura`,
      behind: count => `${count} duuba`,
      review: 'Qorannoo',
      close: 'Cufaa',
      openChanges: 'Jijjiirraa banaa',
      openFile: 'Faayilii banaa',
      stage: 'Qopheessi',
      unstage: 'Qopheessuu dhiisi',
      stageAll: 'Qopheessi hundaa',
      viewAsTree: 'Mootii akka argaa',
      viewAsList: 'Tarree akka argaa',
      revert: "Deebi'i",
      revertAll: "Deebi'i hundaa",
      revertConfirm: 'Jijjiirraa faayilii kana dhiisi fi deebisi haala galmeeffame? Kana hin deebifamu.',
      revertAllConfirm: 'Jijjiirraa hundaa dhiisi fi faayilii deebisi haala galmeeffame? Kana hin deebifamu.',
      staged: "Qophaa'e",
      noChanges: 'Jijjiirraa hin jiru',
      notRepo: 'Git galmeeffama miti',
      noDiff: 'Diff hin agarsiifamne',
      scopeUncommitted: 'Galmeeffame hin jiru',
      scopeBranch: 'Qoodinsa',
      scopeLastTurn: 'Garaagarummaa dhumaa',
      commit: 'Galmeessi',
      commitAndPush: 'Galmeeffadhu & Ergaa',
      commitPlaceholder: 'Ergaa (⌘↵ galmeeffachuuf)',
      generateCommitMessage: 'Ergaa galmeeffama uumi',
      stopGenerating: 'Uumuu dhaabi',
      createPr: 'PR uumi',
      openPr: 'PR banaa',
      ghMissing: 'GitHub CLI (gh) install godhi fi seenuu PR banaa',
      agentShip: 'OpenAmer gaafadhu PR banaa',
      agentShipPrompt:
        'Jijjiirraa ammaa qoradhu, ergaa galmeeffama ifaa fi sirrii barreessi, qoodinsa ergi, fi PR banaa.',
      newBranch: 'Qoodinsa haaraa',
      branchOffFrom: base => `Qoodinsa haaraa ${base} irraa`,
      switchTo: branch => `Gadi bu'i ${branch}`,
      switchFailed: branch => `Gadi bu'i ${branch} hin dandeenye`,
      worktrees: 'Mootii hojii'
    }
  },
  common: {
    apply: 'Fayyadami',
    back: 'Dura',
    save: "Olkaa'i",
    saving: "Olkaa'aa...",
    cancel: 'Dhiisi',
    change: 'Jijjiiri',
    choose: 'Filadhu',
    clear: 'Haqi',
    close: 'Cufi',
    collapse: 'Qabsoo',
    confirm: 'Mirkaneessi',
    connect: 'Walqunnamsi',
    connecting: 'Walqunnamaa...',
    continue: 'Itti fufi',
    copied: 'Guunnamamee',
    copy: 'Guni',
    copyFailed: 'Guunnamuu hin mirkaneessanne',
    delete: 'Haqi',
    docs: 'Makatoota',
    done: 'Xumuramee',
    error: 'Dogoggoraa',
    expand: "Bal'isi",
    failed: 'Dagatte',
    formatJson: 'JSON hiika qabaa',
    free: 'Bilisaa',
    loading: "Fe'aa jira...",
    notSet: "Hin kaa'ame",
    refresh: 'Haaromsi',
    remove: 'Haqi',
    replace: 'Jijjiiri',
    retry: "Irra deebi'i",
    run: 'Raawwachi',
    send: 'Ergi',
    set: "Ka'i",
    skip: 'Dhaabi',
    update: 'Haaraa qabachi',
    tryHint: term => `Yaali “${term}”`,
    on: 'Bana',
    off: 'Dammi'
  },
  fileMenu: {
    revealFinder: 'Finder keessatti agarsiisi',
    revealExplorer: 'File Explorer keessatti agarsiisi',
    revealFileManager: 'Foldarii qabatu bani',
    revealInSidebar: 'Muka faayilii keessatti agarsiisi',
    copyPath: 'Daandii waraabi',
    copyRelativePath: 'Daandii hariiroo waraabi',
    rename: 'Maqaa jijjiiri…',
    delete: 'Haqi',
    renameTitle: 'Maqaa jijjiiri',
    renameLabel: 'Maqaa haaraa',
    deleteTitle: name => `${name} haquu?`,
    deleteBody: 'Gara Qulleetti ni sochoofama — achii irraa deebisuu dandeessa.',
    pathCopied: 'Daandii waraabame'
  },
  boot: {
    ready: "OpenAmer Desktop qophaa'eera",
    desktopBootFailedWithMessage: message => `Desktop ka'uu hin dandeenye: ${message}`,
    steps: {
      connectingGateway: 'Gateway desktop kallattii walqunnamsiisaa jira',
      loadingSettings: "Qindaa'ina OpenAmer fe'aa jira",
      loadingSessions: "Seeshinii yeroo dhiyoo fe'aa jira",
      startingDesktopConnection: 'Walqunnamtii desktop jalqabaa jira',
      startingOpenAmerDesktop: 'OpenAmer Desktop jalqabaa jira…'
    },
    errors: {
      backgroundExited: 'Adeemsi duubaa OpenAmer baheera.',
      backgroundExitedDuringStartup: "Adeemsi duubaa OpenAmer yeroo jalqabaa banamu irraa ba'e.",
      backendStopped: 'Duubni dhaabbate.',
      desktopBootFailed: 'Jalqabbiin desktop hin milkoofne.',
      gatewayConnectionLost: 'Gateway waliin qunnamtii dhabne.',
      gatewaySignInRequired: 'Gateway keessa seenuun barbaachisa.',
      ipcBridgeUnavailable: 'Riqichi IPC desktop hin argamu.'
    },
    failure: {
      title: 'OpenAmer jalqabuu hin dandeenye.',
      description:
        "Gateway duubaa hin kaane. Tarkaanfiiwwan deebisaa armaan gadii keessaa tokko yaali. Asitti homaa haasawa ykn qindaa'ina kee hin haqu.",
      remoteTitle: 'Gateway fagoo keessa seenuun barbaachisa.',
      remoteDescription:
        "Seeshiinii gateway fagoo kee xumurame. Irra deebi'ii walqunnamuuf seeni. Asitti homaa haasawa ykn qindaa'ina kee hin haqu.",
      retry: "Irra deebi'i.",
      repairInstall: 'Suphaa ijaarsaa.',
      useLocalGateway: 'Gateway naannoo fayyadami.',
      gatewaySettings: "Qindaa'ina gateway.",
      back: "Deebi'i.",
      openLogs: 'Galmee bani.',
      repairHint:
        "Suphaan installer irra deebi'ee hojjata; maashinii haaraa irratti daqiiqaa muraasa fudhachuu danda'a.",
      remoteSignInHint: signInLabel =>
        `Seeshiinii browser fagoo kuufame irraa ba'a, sana booda ${signInLabel} bana. Bakka sanaa backend keessoo fayyadamuuf gateway naannoo fayyadami.`,
      signOutAndSignIn: "Ba'i & seeni.",
      remoteFailureHint:
        "URL gateway fi seenuu qindaa'ina gateway jalatti ilaali, yookaan gara gateway naannoo jijjiiri.",
      hideRecentLogs: 'Galmee dhihoo dhoksi',
      showRecentLogs: 'Galmee dhihoo agarsiisi',
      signedInTitle: 'Seene',
      signedInMessage: "Gara gateway fagoo irratti deebi'aa jira…",
      signInIncompleteTitle: 'Seensi hin guutamne',
      signInIncompleteMessage: 'Foddaan seensaa osoo mirkaneessaan hin xumuramne cufame.',
      signInFailed: 'Seensi hin milkoofne',
      signInToRemoteGateway: 'Gara gateway fagoo seeni',
      signInWithProvider: provider => `${provider} waliin seeni`,
      identityProvider: 'dhiyeessaa eenyummaa kee'
    }
  },
  notifications: {
    region: 'Beeksisawwan',
    hide: 'Dhoksi',
    show: 'Agarsiisi',
    more: count => `${count} dabalata ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Hunda haqi',
    dismiss: 'Beeksisa dhiisi',
    details: 'Ibsa',
    copyDetail: 'Ibsa garagalchi',
    copyDetailFailed: 'Ibsa beeksisaa garagalchuu hin dandeenye',
    backendOutOfDateTitle: 'Backend yeroo darbe',
    backendOutOfDateMessage: 'Backend OpenAmer kee yaadaa kan build desktop kun ti. Dhiibbaa isaanii walitti qaban.',
    installMethodUnsupportedTitle: 'Kaayyoo instoolii hin taane',
    updateOpenAmer: 'OpenAmer goggoomsa',
    updateReadyTitle: 'Goggoomsa ture',
    updateReadyMessage: count => `${count} jijjiirama haaraa ${count === 1 ? '' : 's'} ni argamu.`,
    seeWhatsNew: 'Haaraa eegu',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ELEVENLABS_API_KEY barbaachisaa.',
      elevenLabsRejectedKey: 'ElevenLabs API key (401) dhiibbaa.',
      gatewayAuthFailed: 'Gateway authentication dhibbaa — API_SERVER_KEY kee eegu.',
      methodNotAllowed:
        "Backend desktop gaaffii kana (405 Method Not Allowed) dhiibbaa. OpenAmer Desktop deebi'ee jalqabaa.",
      microphonePermission: 'Immaluu Microphone dhiibbaa.',
      openaiRejectedApiKey: 'OpenAI API key dhiibbaa.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API key (${status} invalid_api_key) dhiibbaa.`,
      openaiTtsNeedsKey: 'OpenAI TTS VOICE_TOOLS_OPENAI_KEY ykn OPENAI_API_KEY barbaachisaa.'
    },
    voice: {
      configureSpeechToText: 'Speech-to-text konfiguruu mode saawwaa fayyadamuuf.',
      couldNotStartSession: 'Session saawwaa jalqabiin hin dandeenye',
      microphoneAccessDenied: 'Access Microphone dhiibbaa.',
      microphoneConstraintsUnsupported: 'Hiriya Microphone device kana hin taane.',
      microphoneFailed: 'Microphone dhibbaa',
      microphoneInUse: 'Microphone dura app biraa keessaa jira.',
      microphonePermissionDenied: 'Ogummaa miikirofoonii hin kennin.',
      microphoneStartFailed: "Miikirofoonii qophaa'e hin danda'amne.",
      microphoneUnsupported: "Kutaa ammaa miikirofoonii qophaa'ee hin danda'amu.",
      noMicrophone: 'Miikirofoonii hin argamne.',
      noSpeechDetected: 'Dubbisuun hin argamne',
      playbackFailed: 'Dabaluu saaxilbaa dhibaate',
      recordingFailed: "Qophaa'ee saaxilbaa dhibaate",
      transcriptionFailed: 'Ibsa saaxilbaa dhibaate',
      transcriptionUnavailable: 'Ibsa saaxilbaa akka nun dhufte hin jiru.',
      tryRecordingAgain: "Qophaa'ee deebi'i qophaa'u.",
      unavailable: 'Saaxilbaa hin jiru'
    },
    native: {
      approvalTitle: 'Ogummaa barbaachisaa',
      approveAction: 'Ogummaa',
      rejectAction: 'Dhiibuu',
      inputTitle: 'Galuu barbaachisaa',
      inputBody: "OpenAmer deebi'ii kee niilaloo jira.",
      turnDoneTitle: 'OpenAmer dhufte',
      turnDoneBody: 'Deebii barbaadu.',
      turnErrorTitle: 'Turuu dhibaate',
      backgroundDoneTitle: 'Hojii guddina dhufte',
      backgroundFailedTitle: 'Hojiin duubaa hin milkoofne',
      creditsTitle: 'Kreediitii'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Agarsiisni sooftweerii hojiirra jira — agarsiisni fagoo argame (${reason}). Ariifannaan GPU akka hin raafamneef dhaabbateera.`
  },
  billingBlock: {
    titleOpenamer: 'Kreediitiin OpenAmer dhumateera',
    titleProvider: provider => `Kreediitiin dhumateera — ${provider}`,
    fallbackMessage: 'Herregni kee kreediitii dhumateera. Itti fufuuf kreediitii dabali.',
    openBilling: 'Kaffaltii bani',
    addCredits: 'Kreediitii dabali',
    dismiss: 'Dhiisi'
  },
  titlebar: {
    hideSidebar: 'Paanaalii cinaa dhoksi',
    showSidebar: 'Paanaalii cinaa agarsiisi',
    search: 'Barbaadi',
    searchTitle: 'Seeshinota, ilaalcha, fi gochaawwan barbaadi',
    swapSidebarSides: 'Cinaa paanaalii jijjiiri',
    swapSidebarSidesTitle: "Cinaawwan seeshiinotaa fi sakatta'aa faayilii jijjiiri",
    hideRightSidebar: 'Paanaalii cinaa mirgaa dhoksi',
    showRightSidebar: 'Paanaalii cinaa mirgaa agarsiisi',
    muteHaptics: 'Haptiksii calisi',
    unmuteHaptics: 'Haptiksii calisuu haqi',
    openSettings: "Qindaa'ina bani",
    openStarmap: 'Giraafii yaadannoo bani',
    openKeybinds: 'Gabaabduu kiiboodii',
    layoutEditor: 'Gulaalaa caasaa',
    layoutEditorTitle: "Gulaalaa caasaa — ⌘-cuqaasuun caasaa irra deebi'a",
    minimize: 'Xiqqeesi',
    maximize: "Bal'isi",
    closeWindow: 'Cufi'
  },
  language: {
    label: 'Afaan',
    description: 'Afaan interface desktop filadhu',
    saving: 'Afaan keessaa jijjiiramu…',
    saveError: 'Goggoomummaa afaan dhibee dhufte',
    switchTo: 'Afaan gala',
    searchPlaceholder: 'Afaanwwan barbaadi…',
    noResults: 'Afaan hin argamne'
  },
  skills: {
    tabSkills: 'Hawwiwwan',
    tabToolsets: 'Uulaa',
    tabMcp: 'MCP',
    tabHub: 'Hubii Bara',
    all: 'Hunda',
    searchSkills: 'Hawwiwwan Barbaadi...',
    searchToolsets: 'Uulaa Barbaadi...',
    refresh: 'Hawwiwwan Gabaabi',
    refreshing: 'Hawwiwwan Gabbachaa',
    loading: 'Hawwiwwan Kaffaltii...',
    noSkillsTitle: 'Hawwiwwan Hin Argamne',
    noSkillsDesc: 'Barbaachisa Olaa Biraa Biraatti Fakkataa.',
    noToolsetsTitle: 'Meeshaa Uulaa Hin Argamne',
    noToolsetsDesc: 'Gaaffii Barbaachisaa Olaa Fakkataa.',
    noDescription: 'Ibsaa Hin Jiru.',
    configured: 'Qorannoo Ture',
    needsKeys: 'Kilidii Barbaachisaa',
    visionModelHint:
      'Raawwii Kan Keessaa Qorannoo Gargaarsa Keessan Qabate — Modelii Sawwaa Qabata Kana Keessa Jira, Halkan Biiraa Malee.',
    visionModelLink: 'Modelii Raawwii Keessa Qorannoo → Modelii Iratti Filadhaa',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} Meeshaa Uulaa Kaffaltii`,
    configureToolset: label => `${label} Qorannoo`,
    toggleToolset: label => `Meeshaa Uulaa ${label} Toglaa`,
    skillsLoadFailed: 'Hawwiwwan Deemuu Hin Dandeenye',
    toolsetsRefreshFailed: 'Meeshaa Uulaa Gabbachuu Hin Dandeenye',
    skillEnabled: 'Hawwii Kaffaltii',
    skillDisabled: "Hawwii Baay'ee",
    toolsetEnabled: 'Meeshaa Uulaa Kaffaltii',
    toolsetDisabled: "Meeshaa Uulaa Baay'ee",
    appliesToNewSessions: name => `${name} Seensii Haaraa Ti.`,
    failedToUpdate: name => `${name} Gabaachuu Hin Dandeenye`,
    sortMostUsed: 'Baayyee Olaa',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Baayyee Olaa',
    sortLeastUsedAsc: '↑ Baayyee Gadii',
    enableAll: 'Hunda Kaffalii',
    disableAll: "Hunda Baay'ii",
    disableUnused: "Hin Baayyee Baay'ii",
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} Seensii Haaraa Gabaachii.`,
    bulkNoChange: 'Hin Jiru Yoo Hindhufne.',
    usageCount: count => `${count}× Baayyee`,
    provenance: {
      agent: 'Barbaachisaa',
      bundled: 'Kan jira',
      hub: 'Kibbaa'
    },
    emptyNoneFound: noun => `${noun} hin argamne`,
    emptyNothingMatches: query => `Waan qaban “${query}” malee.`,
    emptyNoneAvailable: noun => `${noun} amma malee jira.`,
    changesApplyNewSessions: 'Gabbachisaatiin sesiwwan haaraa ti.',
    skillUpdated: 'Dugaa goggeessaa',
    edit: 'Goggeessuu',
    archive: 'Qaxxaamuruu',
    skillArchivedTitle: 'Dugaa qaxxaamurame',
    skillArchivedMessage: "Deebisuu danda'a openamer curator restore.",
    hub: {
      searchPlaceholder: 'Kibbaa dugaa barbaaduu',
      search: 'Barbaaduu',
      searching: 'Barbaachuu jira...',
      connectingHubs: 'Kibboota dugaa waliin walqabachuu jira...',
      connectedHubs: 'Kibboota walqabame:',
      featured: 'Dugaa baasuu',
      landingHint: 'Kibbaa barbaaduu yoo dugaa gargaaruu kan index official, GitHub, fi sourse community ti argachuu.',
      noResults: 'Dugaa qaban kibbaa keessa hin argamne.',
      resultCount: (count, ms) => `${count} tajaajila${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Waqtuu dhufte: ${sources}`,
      installed: 'Gurgurame',
      install: 'Gurguruu',
      installing: 'Gurgurachuu jira...',
      uninstall: 'Gurguruu baayyuu',
      uninstalling: 'Gurguruu baayyachuu jira...',
      updateAll: 'Goggeessaa gurgurame',
      updating: 'Goggeessachuu jira...',
      preview: 'Dhageeffadhuu',
      scan: 'Qalalchuu',
      scanning: 'Qalalchachuu jira...',
      close: 'Dabaluu',
      files: 'Fayyadamoota',
      noReadme: 'Dugaa kana SKILL.md dhageeffadhuu malee.',
      trust: {
        builtin: 'kan jira',
        trusted: 'amana',
        community: 'komiyuunitii'
      },
      verdictSafe: 'Amannaa',
      verdictCaution: 'Ibsaa',
      verdictDangerous: 'Hatattama',
      policyAllow: 'Instalaashinii deeggama',
      policyAsk: 'Ibsi installaashinii dura',
      policyBlock: 'Installaashinii polisii hin deeggarmin',
      findings: count => `${count} raawwatama${count === 1 ? '' : 's'}`,
      noFindings: 'Raawwatamni nabaddeeffannii miti.',
      installStarted: name => `Installaa ${name}...`,
      uninstallStarted: name => `Installaashinii baay'ee ${name}...`,
      updateStarted: 'Hojii installaatii jiruuf egriin...',
      actionFailed: "Hojii danda'aa dhufte",
      actionLog: 'Jechoota hojii',
      loadFailed: "Kaayyoo danda'aa dhufte deemuu",
      previewFailed: "Duraa danda'aa dhufte",
      scanFailed: 'Raawwii nabaddeeffannaa dhufte',
      searchFailed: 'Raawwii kaayyoo dhufte'
    },
    tabPlugins: 'Plagiinoota',
    searchPlugins: 'Plagiinoota barbaadi...',
    pluginsCount: n => `${n} pilaaginii`,
    pluginsEmptyTitle: 'Plagiinonni hin argamne',
    pluginsEmptyDesc:
      "Git repository olitti jiru irraa tokko fe'i — plagiinonni ejentaa hamma dandeessifamanitti hin hojjetan.",
    pluginsNoMatch: 'Barbaacha kana waliin plagiinonni kan wal simatan hin jiran',
    pluginsLoadFailed: "Plagiinoota fe'uun hin dandagalamne",
    pluginsInstall: 'Galchi',
    pluginsInstallOk: name => `Plagiini "${name}" fe'ameera`,
    pluginsInstallFailed: "Fe'umsi badera",
    pluginsInstallPlaceholder: 'owner/repo ykn https://github.com/owner/repo',
    pluginsRescan: "Irra deebi'ii barbaadi",
    pluginsRescanFailed: "Irra deebi'ii barbaaduun badera",
    pluginsStatusDisabled: 'dhaabbate',
    pluginsStatusEnabled: 'dandeessifame',
    pluginsSearchFailed: 'Barbaacha GitHub badera',
    pluginsDiscoverAction: query => `GitHub irratti "${query}" barbaadi`,
    pluginsDiscoverResults: (n, query) => `${n} repositoorii openamer-plugin tiin mallatteeffaman "${query}" kanaaf`,
    pluginsDiscoverEmpty: query =>
      `GitHub irratti "${query}" irratti waan hin jiru — barbaachni kun repository-oota topic 'openamer-plugin' qaban qofa argata, akkasumas barbaacha GitHub hin mirkanaa'ne daangaa qaba. Bakka olitti owner/repo sirrii ta'e fe'i.`,
    pluginsStatusInactive: 'hojiirra hin jirre',
    pluginsToggleFailed: 'Haala plagiinii jijjiiruun hin dandagalamne'
  },
  starmap: {
    title: 'Graafiikii Yaadannoo',
    subtitle: (nodes, clusters) => `${nodes} danda'a ${clusters} qaamoota`,
    close: "Graafiikii yaadannoo gadi bu'i",
    refresh: 'Haara',
    memory: 'Yaadannoo',
    filterAll: 'Hunda',
    filterUsed: 'Hojjetame',
    filterLearned: 'Barbade',
    viewGraph: 'Graafiikii',
    loadFailed: 'Graafiikii yaadannoo deemuu hin dandeenye',
    loading: 'Deemuu jira…',
    emptyTitle: 'Akka hundi hin barbanne',
    emptyDesc: "OpenAmer danda'awwan fi yaadannoo hojii kee uuf qabachuu yoo qaban, kana keessa jira.",
    share: 'Maapii gargaaru',
    shareHint:
      "Koodii gargaaruuf qophaa'uu, yoo malee maapii deemuuf qophaa'uu. Kana qofa keessatti qabachaa dabalataa, yaadannoo keessaa yoo malee qoraal danda'aa miti.",
    shareTitle: 'Maapii gula / baasi',
    sharePlaceholder: "Koodii maapii qophaa'uu…",
    copy: "Koodii maapii qophaa'uu",
    copied: "Qophaa'e!",
    importMap: 'Maapii gula',
    importBtn: 'Deemi',
    importEmpty: "Koodii maapii deemuuf qophaa'uu.",
    importSuccess: nodes => `Maapii ${nodes} ${nodes === 1 ? 'node' : 'nodes'} deeme.`,
    importedBadge: 'maapii gulamte',
    resetToMine: 'Maapii koo booda'
  },
  agents: {
    close: 'Xumura ajentaa',
    title: 'Muka dabalata',
    subtitle: "Hojii subajentaa jiraacha yoo ta'e keessa.",
    emptyTitle: 'Subajentaa jiraacha miti',
    emptyDesc: 'Yoo yaada hojii deemu, ajentaa guddaa hojii keessaa halkan dhufaan.',
    running: 'Jira',
    failed: 'Dhibate',
    done: 'Dheeraa',
    streaming: 'Dhufaa',
    files: 'Faayilaa',
    moreFiles: count => `+${count} faayilaa biraa`,
    delegation: index => `Deebii ${index}`,
    workers: count => `${count} hojjetoota`,
    workersActive: count => `${count} jira`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} jira`,
    failedCount: count => `${count} dhibate`,
    toolsCount: count => `${count} hojjetoota`,
    filesCount: count => `${count} faayilaa`,
    updatedAgo: age => `gabbise ${age}`,
    ageNow: 'amma',
    ageSeconds: seconds => `${seconds}s dura`,
    ageMinutes: minutes => `${minutes}m dura`,
    ageHours: hours => `${hours}h dura`,
    ageDays: days => `${days}d dura`,
    durationSeconds: seconds => `${seconds} sek`,
    durationMinutes: (minutes, seconds) => `${minutes} daq ${seconds} sek`,
    tokens: value => `${value} tookenii`
  },
  commandCenter: {
    close: 'Xumura kaayyoo ammaa',
    paletteTitle: 'Palootii ammaa',
    back: 'Dibbaa',
    searchPlaceholder: 'Barbaadi seeshinii, fiigii, fi hojii',
    goTo: 'Deemi',
    goToSession: 'Deemi seeshinii',
    branches: 'Calaalaa',
    commands: 'Ammii',
    startInBranch: branch => `Dhageeffadhaa haaraa ${branch}`,
    commandCenter: 'Kaayyoo Ammaa',
    appearance: 'Qabiyyee',
    settings: 'Settiingii',
    changeTheme: 'Bedil tēma',
    changeColorMode: 'Bedil mōda ranga…',
    pets: {
      title: 'Petu',
      placeholder: 'Sēka petu…',
      loading: 'Lōda galeriya petdex…',
      error: 'Kūda kōda galeriya petdex.',
      staleBackend: 'Ristarta OpenAmer kō petu — bēkdēnda kōda kōda fītyura.',
      empty: 'Kūda petu kōda.',
      turnOff: 'Kūda kōda',
      turnOn: 'Kūda kōda',
      installed: 'Kūda kōda',
      generatedTag: 'Kūda kōda',
      adoptFailed: 'Kūda kōda petu.',
      toggleFailed: 'Kūda kōda petu.',
      noneAvailable: 'Kūda petu — sēka kōda kōda.'
    },
    generatePet: {
      title: 'Kūda petu',
      placeholder: 'Sēka petu…',
      promptHint: 'Kūda kōda, kōda Enter kōda kōda.',
      readyHint: 'Kūda Enter kōda kōda kōda.',
      generate: 'Kūda',
      generating: 'Kūda…',
      retry: 'Kūda',
      hatch: 'Kūda',
      spawning: 'Kūda…',
      hatching: 'Kūda petu…',
      hatchingSub: 'Kūda kōda…',
      hatched: 'Kūda!',
      hatchRow: (_state, done, total) => `Kūda frēma ${done} kō ${total}…`,
      hatchComposing: 'Kūda kōda…',
      hatchSaving: 'Kūda kōda…',
      namePlaceholder: 'Kūda petu',
      staleBackend: 'Kūda OpenAmer kō petu.',
      backgroundHint: 'Kūda kōda — OpenAmer kōda kōda.',
      slowProviderHint: 'Kūda kōda kōda',
      remix: 'Kūda',
      remixConfirmTitle: 'Kūda kōda?',
      remixConfirmBody: 'Kūda kōda kōda kōda. Kūda kōda kōda.',
      genericError: 'Kūda kōda — kūda kōda kōda.',
      referenceImageTooLarge: 'Kūda kōda kōda. Kūda kōda 16 MB.',
      referenceImageInvalid: 'Kūda kōda kōda. Kūda PNG, JPG, WebP, kō GIF.',
      adopt: 'Fudhadhu',
      startOver: "Irra deebi'ii jalqabi"
    },
    installTheme: {
      title: "Bifa fe'i…",
      pageTitle: "Bifa fe'i",
      placeholder: 'Gabaa VS Code keessaa barbaadi...',
      loading: 'Gabaa keessaa barbaadaa jira...',
      error: "Gabaa bira ga'uun hin danda'amne.",
      empty: 'Bifawwan walsiman hin jiran.',
      install: "Fe'i",
      installing: "Fe'amaa jira...",
      installed: "Fe'ameera",
      installs: count => `Fe'ii ${count}`
    },
    settingsFields: "Dirreewwan qindaa'inaa",
    mcpServers: 'Sarvaroota MCP',
    archivedChats: 'Haasawwan kuusaman',
    sections: {
      maintenance: 'Suphaa',
      sessions: 'Turtiiwwan',
      system: 'Sirna',
      usage: 'Fayyadama'
    },
    sectionDescriptions: {
      maintenance: 'Qorannoo rakkoo, garagalchaalee kuusaa, qindeessaa fi deetaa yaadannoo',
      sessions: 'Turtiiwwan barbaadi fi bulchi',
      system: 'Haala, galmeewwanii fi tarkaanfiiwwan sirnaa',
      usage: 'Sochii tookanii, baasii fi dandeettii yeroon'
    },
    nav: {
      newChat: {
        title: 'Turtii haaraa',
        detail: 'Turtii haaraa jalqabi'
      },
      settings: {
        title: "Qindaa'inoota",
        detail: 'OpenAmer kan deeskitooppii qindeessi'
      },
      skills: {
        title: 'Dandeettiiwwan',
        detail: 'Dandeettiiwwan, meeshaalee fi sarvaroota MCP'
      },
      messaging: {
        title: 'Ergaa',
        detail: 'Telegram, Slack, Discord fi kanneen biroo qindeessi'
      },
      artifacts: {
        title: "Bu'aawwan",
        detail: "Bu'aawwan uumaman sakatta'i"
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Gabatee tursiisaa',
        detail: 'Tursiisota barbaadi, pinsii godhi, bulchi'
      },
      system: {
        title: 'Gabatee sirnaa',
        detail: "Haala karra seensaa, galmeewwan, irra deebi'ii jalqabi/yeroo haaromsi"
      },
      usage: {
        title: 'Gabatee itti fayyadamaa',
        detail: 'Sochii tookanii, baasii fi dandeettii'
      }
    },
    providerNavigate: 'Keessa deemi',
    providerSessions: 'Tursiisota',
    refresh: 'Haaromsi',
    refreshing: 'Haaromsaa jira...',
    noResults: "Bu'aan walsimu hin argamne.",
    pinSession: 'Tursiisa pinsii godhi',
    unpinSession: 'Turtii maxxanfame hiiki',
    exportSession: 'Turtii alatti ergi',
    deleteSession: 'Turtii haqi',
    noSessions: 'Ammatti turtiin hin jiru.',
    gatewayRunning: 'Karri ergaa hojjechaa jira',
    gatewayStopped: 'Karri ergaa dhaabbateera',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Turtiiwwan socho'an ${count}`,
    restartGateway: "Karra ergaa irra deebi'ii jalqabi",
    gatewayRestartFailed: "Karra ergaa irra deebi'anii jalqabuun hin milkoofne.",
    updateOpenAmer: 'OpenAmer haaromsi',
    actionRunning: 'hojjechaa jira',
    actionDone: 'xumurame',
    actionFailed: "Fashalaa'e",
    actionStartedWaiting: 'Goichi jalqabame, haala eegaa jira...',
    loadingStatus: "Haala fe'aa jira...",
    recentLogs: 'Galmeewwan dhiheenyaa',
    noLogs: "Galmeen hanga ammaatti hin fe'amne.",
    days: count => `${count}g`,
    statSessions: 'Turtiiwwan',
    statApiCalls: 'Waamichoota API',
    statTokens: "Tokenoota galan/ba'an",
    statCost: 'Baasii tilmaamame',
    actualCost: cost => `dhugaa ${cost}`,
    loadingUsage: "Itti fayyadama fe'aa jira...",
    noUsage: period => `Guyyoota ${period} darban keessatti fayyadamni hin jiru.`,
    retry: "Irra deebi'ii yaali",
    dailyTokens: 'Tookanoota guyyaa',
    input: 'galtee',
    output: "bu'aa",
    noDailyActivity: 'Sochiin guyyaa hin jiru.',
    topModels: 'Moodeelota ijoo',
    noModelUsage: 'Hanga ammaatti fayyadamni moodeelaa hin jiru.',
    topSkills: 'Dandeettiiwwan ijoo',
    noSkillActivity: 'Hanga ammaatti sochiin dandeettii hin jiru.',
    actions: count => `Gochaalee ${count}`,
    logFile: 'Faayilii galmee',
    logLevel: 'Sadarkaa',
    logSearchPlaceholder: 'Sararoota galmee calali...',
    maintenance: {
      runOps: 'Qorannoo',
      doctor: 'Qorannoo raawwadhu',
      doctorDesc: "Fayyaa dhaabbii, qindaa'inaa fi dhiyeessitootaa sakatta'i",
      securityAudit: "Sakatta'iinsa nageenyaa",
      securityAuditDesc: "Qindaa'inaa fi dandeettiiwwan keessatti filannoowwan balaa qaban sakatta'i",
      backup: 'Garagalcha kuusaa uumi',
      backupDesc: "Qindaa'ina, yaadannoowwan, dandeettiiwwanii fi tursiisoowwan faayila zip keessatti kuusi",
      debugShare: 'Odeeffannoo sirreessa dogoggoraa qoodi',
      debugShareDesc:
        "Gabaasa odeeffannoon dhuunfaa keessaa haqamee fi galmeewwan olkaa'i, hidhoowwan qoodamuu danda'an argadhu (sa'aatii 6 keessatti ofumaan haqama)",
      debugShareRunning: "Gabaasni sirreessa dogoggoraa olkaa'amaa jira...",
      debugShareLinks: 'Hidhaawwan qoodi',
      debugShareFailed: 'Odeeffannoo sirreessa dogoggoraa qooduun hin milkoofne',
      copyLink: 'Hidhaa garagalchi',
      linkCopied: 'Hidhaan garagalfame',
      curator: 'Kunuunsaa dandeettii',
      curatorDesc: 'Sakatta’iinsa duubbee dandeettiiwwan dulloomoo ejentiin uumaman kuusaa keessa kaa’u',
      curatorPaused: 'Yeroof dhaabbate',
      curatorActive: 'Hojii irra jira',
      curatorDisabled: 'Hojiirraa kaafame',
      curatorLastRun: when => `Dhumarratti hojjete ${when}`,
      curatorNeverRan: 'Gonkumaa hin hojjenne',
      pause: 'Yeroof dhaabi',
      resume: 'Itti fufi',
      runNow: 'Amma raawwadhu',
      memoryData: 'Deetaa yaadannoo',
      memoryDataDesc: 'Faayiloota yaadannoo keessaa ijaaraman kan turtii hunda keessatti dabalaman',
      memoryProvider: name => `Dhiyeessaa hojii irra jiru: ${name}`,
      builtinMemory: 'keessaa ijaarame',
      memoryFile: "Yaadannoo bakka bu'aa (MEMORY.md)",
      userFile: 'Piroofaayilii fayyadamaa (USER.md)',
      bytes: size => size,
      empty: 'duwwaa',
      resetMemory: 'Yaadannoo deebisi',
      resetUser: 'Piroofaayilii deebisi',
      resetAll: 'Lamaan deebisi',
      resetConfirm: target => `${target} haquu? Kun deebifamuu hin danda'u.`,
      resetDone: files => `${files} haqameera.`,
      resetFailed: 'Yaadannoo deebisanii qindeessuun hin milkoofne',
      actionStarted: name => `${name} jalqabameera — galmee hordofaa jira...`,
      actionFailed: name => `${name} jalqabamuu hin dandeenye`,
      running: 'Hojjechaa jira...',
      viewLog: 'Galmee gochaa'
    }
  },
  messaging: {
    search: 'Ergaawwan barbaadi...',
    loading: "Waltajjiiwwan ergaa fe'aa jira...",
    loadFailed: "Waltajjiiwwan ergaa fe'uun hin milkoofne",
    states: {
      connected: 'Walqabateera',
      connecting: 'Walqabaa jira',
      disabled: 'Hojii irraa kan dhaabbate',
      fatal: 'Dogoggora',
      gateway_stopped: 'Karra ergaa dhaabbate',
      not_configured: "Qindaa'uu barbaada",
      pending_restart: "Irra deebi'ee jalqabuu barbaada",
      retrying: "Irra deebi'ee yaalaa jira",
      startup_failed: 'Jalqabuun hin milkoofne'
    },
    unknown: 'Kan hin beekamne',
    hintPendingRestart: "Jijjiirama kana hojiirra oolchuuf karra ergaa kabala haalataa irraa irra deebi'ii jalqabi.",
    hintGatewayStopped: 'Wal qunnamuuf karra ergaa kabala haalataa irraa jalqabi.',
    credentialsSet: "Odeeffannoon seensaa qindaa'eera",
    needsSetup: "Qindaa'uu barbaada",
    gatewayStopped: 'Karra ergaa dhaabbate',
    getCredentials: 'Raggaalee kee argadhu',
    openSetupGuide: 'Qajeelfama qindeessaa bani',
    required: 'Dirqama',
    recommended: 'Kan gorfamu',
    advanced: count => `Sadarkaa olaanaa (${count})`,
    noTokenNeeded:
      'Waltajjiin kun asitti tookanii hin barbaadu. Qajeelfama qindeessaa armaan olii fayyadami, achiis armaan gaditti isa dandeessisi.',
    enabled: 'Dandeessifame',
    disabled: 'Dandeettii dhabe',
    unsavedChanges: "Jijjiiramoota hin olkaa'amne",
    saving: "Olkaa'aa jira...",
    saveChanges: "Jijjiiramoota olkaa'i",
    saved: "Olkaa'ame",
    replaceValue: 'Gatii ammaa bakka buusi',
    openDocs: 'Galmeewwan bani',
    clearField: key => `${key} haqi`,
    enableAria: name => `${name} dandeessisi`,
    disableAria: name => `${name} dhaamsi`,
    platformEnabled: name => `${name} dandeessifame`,
    platformDisabled: name => `${name} dhaame`,
    restartToApply: "Jijjiiramni kun karraan erga deebi'ee jalqabee booda hojiirra oola.",
    setupSaved: name => `Qindaa'inni ${name} olkaa'ame`,
    restartToReconnect: "Odeeffannoon mirkaneessaa haaraan karraan erga deebi'ee jalqabee booda hojiirra oola.",
    keyCleared: key => `${key} haqame`,
    setupUpdated: name => `Qindaa'inni ${name} haaromfame.`,
    failedUpdate: name => `${name} haaromsuun hin milkoofne`,
    failedSave: name => `${name} olkaa'uun hin milkoofne`,
    failedClear: key => `${key} qulqulleessuun hin milkoofne`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Furtuu boottii',
        help: '@BotFather fayyadamuun boottii uumi, achiis furtuu inni siif kennu maxxansi.',
        placeholder: 'Furtuu boottii Telegram maxxansi'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID fayyadamtoota Telegram hayyamamanii',
        help: "Ni gorfama. ID lakkoofsaa @userinfobot irraa argaman qoodduudhaan addaan baasi. Kana malee, namni kamiyyuu boottii keetiif ergaa dhuunfaa erguu danda'a."
      },
      TELEGRAM_PROXY: {
        label: "URL bakka bu'aa",
        help: 'Neetworkii Telegram irratti uggurame qofa irratti barbaachisa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Furtuu boottii',
        help: 'Poortaalii Misoomsitootaa Discord keessatti aplikeeshinii uumi, bootii itti dabali, achiis tookanii isaa maxxansi.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID fayyadamtoota Discord hayyamamanii',
        help: 'Ni gorfama. ID fayyadamtoota Discord qoodduudhaan addaan baafaman.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Akkaataa deebii',
        help: 'jalqabaa, hunda, yookaan cufaa.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Fayyadamtoota Discord hunda hayyami',
        help: "Misoomaaf qofa. Yeroo dhugaa ta'u, namni kamiyyuu tarree hayyamaa malee ergaa dhuunfaa bootiif erguu danda'a."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID chaanaalii ijoo',
        help: "Chaanaalii bootiin ergaawwan ofumaan itti ergu (bu'aa cron, yaadachiisawwan)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Maqaa chaanaalii ijoo',
        help: "Maqaa chaanaalii ijoo galmeewwanii fi bu'aa haalaa keessatti mul'atu."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Fayyadamtoota iMessage hunda hayyami',
        help: "Yeroo dhugaa ta'u, tarree hayyamamaa BlueBubbles irra darbi."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Fayyadamtoota Mattermost hunda hayyami'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chaanaalii jalqabaa'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Fayyadamtoota QQ hunda hayyami'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chaanaalii jalqabaa QQ',
        help: 'Chaanaalii ykn garee durtii ergaa cron itti ergamu.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Maqaa chaanaalii jalqabaa QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tookanii bootii Slack',
        help: 'Appii Slack kee erga feeteen booda, tookanii bootii OAuth fi Hayyamoota keessaa fayyadami.',
        placeholder: 'Tookanii bootii Slack maxxansi'
      },
      SLACK_APP_TOKEN: {
        label: 'Tookanii appii Slack',
        help: 'Tookanii sadarkaa appii kan Haala Sooketiif barbaachisu fayyadami.',
        placeholder: 'Furtuu appii Slack maxxansi'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Eenyummeessitoota fayyadamtoota Slack hayyamamanii',
        help: 'Ni gorfama. Eenyummeessitoota fayyadamtoota Slack qoodduudhaan addaan baafaman.'
      },
      MATTERMOST_URL: {
        label: 'URL sarvarii',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Furtuu bootii'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Eenyummeessitoota fayyadamtoota hayyamamanii',
        help: 'Ni gorfama. Eenyummeessitoota fayyadamtoota Mattermost qoodduudhaan addaan baafaman.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL sarvarii manaa',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Furtuu seensaa'
      },
      MATRIX_USER_ID: {
        label: 'Eenyummeessaa fayyadamaa bootii',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID fayyadamtoota Matrix hayyamaman',
        help: 'Ni gorfama. ID fayyadamtootaa bifa @user:server tiin, qoodduudhaan addaan baafaman.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL riqicha Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL riqicha REST signal-cli hojjechaa jiruu.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Lakkoofsa bilbilaa',
        help: "Lakkoofsa riqicha signal-cli kee irratti galmaa'e."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Fayyadamtoota Signal hayyamaman',
        help: 'Ni gorfama. Eenyummeessitoota Signal qoodduudhaan addaan baafaman.'
      },
      WHATSAPP_ENABLED: {
        label: 'Riqicha WhatsApp dandeessisi',
        help: "Jijjiiramaa armaan gadiitiin ofumaan qindaa'a. Akka si barbaachisu yoo hin beekne, akkuma jirutti dhiisi."
      },
      WHATSAPP_MODE: {
        label: 'Moodee Bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Fayyadamtoota WhatsApp hayyamaman',
        help: 'Kan gorsame. Lakkoofsa bilbilaa ykn ID-oota WhatsApp komaa gargar baasanii barreessi.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks barbaadi...',
    loading: "Webhooks fe'amaa jira...",
    loadFailed: "Webhooks fe'uun badera",
    subscriptions: (count: number) => `Isaamannee (${count})`,
    hint: 'Jijjiirama isaanneen receiver-ichi hojjechuun yeroo jalqabu hatattamaan sirreeffamu. Isaamanneewwan dhaabbatan event-oota dhufan fudhatu.',
    empty: 'Isaamannee webhook amma hin jiru.',
    disabledTitle: 'Webhook receiver dhaabbateera',
    disabledBody:
      'Webhooks platfoormii gateway isaanii qabu. Event-oota HTTP dhufan fudhachuuf asitti dandeessisi; chaanaloowwan chat-ii yoo isaanneen gara Telegram, Discord, Slack, ykn chaanaala biraatti ergan qofa barbaachisoodha.',
    enable: 'Webhooks dandeessisi',
    enabling: 'Dandeessifamaa jira...',
    enabled: (name: string) => `Dandeessifame: "${name}"`,
    disabled: (name: string) => `Dandeessifamne: "${name}"`,
    enableRow: 'Dandeessisi',
    disableRow: 'Dhaabbisi',
    delete: 'Haqi',
    deleting: 'Haqamaa jira...',
    deleted: 'Webhook haqameera',
    deleteTitle: 'Webhook haqi',
    deleteDescPrefix: 'Kun kanneen armaan gadii dhaabbataa haqama ',
    deleteDescSuffix: '. Kun deebisamee hin argamu.',
    deleteFailed: (name: string) => `Haquun "${name}" badera`,
    toggleFailed: (name: string) => `Updating "${name}" badera`,
    newSubscription: 'Abbonii haaraa',
    restarting: 'Gateway deebii...',
    restartNeeded: "Webhooks ni hojjatama, garuu gateway deebii barbaachisa dura fudhatama dhufuu danda'a.",
    restartGateway: 'Gateway deebii',
    restartingGateway: 'Deebii...',
    restartFailed: (detail: string) => `Gateway deebii hin milkoofne${detail}`,
    enabledRestarting: 'Webhooks hojjatame; gateway deebii...',
    all: '(hunda)',
    deliverOnly: 'qofa ergu',
    createdTitle: 'Abboniin uumame',
    createdSecretHint: "Sirna sirrii amma koppii — yeroo tokko qofa mul'ata.",
    webhookUrl: 'URL Webhook',
    secretOnce: "Sirna (yeroo tokko qofa mul'ata)",
    done: 'Xumura',
    fieldName: 'Maqaa',
    fieldNamePlaceholder: 'fakkeenya: github-push',
    fieldDescription: 'Ibsa',
    fieldDescriptionPlaceholder: 'Maaliif webhook kun hojjata (filatamaa)',
    fieldEvents: 'Dhimmoota',
    fieldEventsPlaceholder: 'qoodaa, hundaaf dhiisi',
    fieldSkills: 'Dandeettiiwwan',
    fieldSkillsPlaceholder: 'maqaa dandeettii qoodaa (filatamaa)',
    fieldDeliver: 'Ergu',
    fieldDeliverOnly: 'qofa payload ergu',
    fieldPrompt: 'Ajaja',
    fieldPromptPlaceholder: 'Tajaajila agarsiisaa yeroo webhook kun hojjatu (filatamaa)',
    nameRequired: 'Maqaa barbaachisa',
    create: 'Uumuu',
    creating: 'Uumuu...',
    created: 'Uumame',
    createFailed: (detail: string) => `Uumuu hin milkoofne: ${detail}`,
    copy: 'Koppii',
    deliverOptions: {
      log: 'Galmee',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imeelii',
      github_comment: 'Yaada GitHub'
    }
  },
  artifacts: {
    search: 'Artifacts barbaadi...',
    refresh: 'Artifacts refresh godhi',
    refreshing: 'Artifacts refresh godhamu jira',
    indexing: 'Artifacts session dhihoo index godhamu jira',
    tabAll: 'Hunda',
    tabImages: 'Fakkiiwwan',
    tabFiles: 'Faayiloota',
    tabLinks: 'Linkoota',
    noArtifactsTitle: 'Artifacts hin argamne',
    noArtifactsDesc: "Fakkiiwwan fi faayiloota uumaman yeroo session-onni uuman asitti mul'atu.",
    failedLoad: "Artifacts load gochuun failure ta'eera",
    openFailed: "Banuun failure ta'eera",
    itemsImage: 'fakkiiwwan',
    itemsLink: 'linkoota',
    itemsFile: 'faayiloota',
    itemsGeneric: 'meeshaalee',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} keessaa ${total}`,
    goToPage: (itemLabel, page) => `Gara ${itemLabel} fuula ${page} deemi`,
    colTitleLink: 'Mata-duree linkii',
    colTitleFile: 'Maqaa',
    colTitleDefault: 'Mata-duree / maqaa',
    colLocationLink: 'URL',
    colLocationFile: 'Karaan',
    colLocationDefault: 'Bakka',
    colSession: 'Seeshinii',
    kindImage: 'suuraa',
    kindFile: 'faayila',
    kindLink: 'linkii',
    chat: 'Waltarra',
    copyUrl: 'URL copy godhi',
    copyPath: 'Karaan copy godhi'
  },
  updates: {
    stages: {
      idle: 'Qophii…',
      prepare: 'Qophii…',
      fetch: 'Download…',
      pull: 'Dhihoo…',
      pydeps: 'Xumura…',
      update: 'OpenAmer haaromsi…',
      rebuild: 'App desktop haaromsi…',
      restart: 'OpenAmer deebisuu…',
      done: 'Haaromsi xumura',
      manual: 'Haaromsi terminal kee irraa',
      guiSkew: 'App desktop haaromsi',
      error: 'Haaromsi dhaabbate'
    },
    checking: 'Haaromsa barbaadaa jira…',
    checkFailedTitle: "Haaromsa sakatta'uu hin dandeenye",
    tryAgain: 'Ammas yaali',
    notAvailableTitle: 'Haaromsi hin jiru',
    unsupportedMessage: 'Vershinii OpenAmer kanaa app keessaa of haaromsuu hin danda’u.',
    connectionRetry: 'Qunnamtii kee ilaali, irra deebi’ii yaali.',
    latestBody: 'Vershinii haaraa dhumaa fayyadamaa jirta.',
    latestBodyBackend: 'Backendiin vershinii haaraa dhumaa fayyadamaa jira.',
    allSetTitle: 'Hunda qophaa’eera.',
    availableTitle: 'Haaromsi haaraa jira',
    availableBody: 'Vershinii haaraa OpenAmer dhaabbachuuf qophaa’eera.',
    availableTitleBackend: 'Haaromsi backend jira',
    availableBodyBackend: 'Vershinii haaraa backend OpenAmer walqabate dhaabbachuuf qophaa’eera.',
    availableBodyNoChangelog: 'Vershinii haaraa qophaa’eera. Gosa dhaabbata kanaaf yaadannoon gadhiisaa hin jiru.',
    updateNow: 'Amma haaromsi',
    maybeLater: 'Tarii booda',
    moreChanges: count => `+ jijjiirama dabalataa ${count} ${count === 1 ? '' : 's'} dabalame.`,
    manualTitle: 'Ajaja tarminaalii irraa haaromsi',
    manualBody:
      'OpenAmer sarara ajaja irraa feete, kanaaf haaromsi achuma irraa raawwatama. Kana tarminaalii kee keessatti maxxansi:',
    manualPickedUp: 'Yeroo itti aanu bante OpenAmer gosa haaraa ni fayyadama.',
    guiSkewTitle: 'Appii deeskitoophiyaa haaromsi',
    guiSkewBody:
      'Duubdeebiin haaromfameera, garuu paakeejii appii deeskitoophiyaa hin jijjiiramne. Appii deeskitoophiyaa OpenAmer (AppImage / .deb / .rpm kee) haaromsi ykn irra deebi’ii fe’i, akka waliin walsimuuf.',
    copy: 'Garagalchi',
    copied: 'Garagalfame',
    done: 'Xumurame',
    applyingBody:
      'Meeshaan haaromsaa OpenAmer foddaa mataa isaa keessatti hojii jalqaba, yeroo xumuru immoo OpenAmer ofumaan irra deebi’ee bana. Yeroo haaromfamaa jiru OpenAmer ofii keetiin irra deebi’ii hin banin.',
    applyingBodyBackend:
      'Duubdeebiin fagoo haaromsa hojiirra oolchee irra deebi’ee jalqaba. Yeroo deebi’ee hojjechuu eegalu OpenAmer ofumaan irra deebi’ee wal qunnama.',
    applyingClose: 'Foddaan kun ni cufama yeroo haaromsi raawwatamu, sana booda OpenAmer ofii isaatiin ni banama.',
    errorTitle: 'Haaromsi hin xumuramne',
    errorBody: "Hin yaadda'in — homtuu hin badne. Amma irra deebi'ii yaaluu dandeessa.",
    notNow: 'Amma miti',
    applyStatus: {
      preparing: 'Sirna duubbee haaromsaa jira…',
      pulling: 'Sirni duubbee haaromamaa jira…',
      restarting: "Sirni duubbee haaromsa fe'uuf irra deebi'ee eegala…",
      notAvailable: 'Haaromsi sirna duubbee kanaaf hin argamu.',
      failed: 'Haaromsi sirna duubbee hin milkoofne.',
      noReturn:
        "Sirni duubbee deebi'ee hojii irra hin dhufne. Haaromsi hin xumuramne ta'uu danda'a — qopheessaa sirna duubbee ilaali."
    },
    appErrors: {
      updateLocked:
        "Haaromsi addaan cite: foddaan OpenAmer biraa yookaan toorri ajajaa openamer hojjechaa jiru kaa'insa kana banamee akka turu godha. Isa cufii irra deebi'i.",
      updateFailed: "Haaromsi hin xumuramne. Hin yaadda'in — homtuu hin badne. Amma irra deebi'ii yaaluu dandeessa."
    }
  },
  modelPicker: {
    title: 'Moodeela jijjiiri',
    current: 'ammaa:',
    unknown: '(hin beekamne)',
    search: 'Dhiyeessitoota fi moodeelota calali...',
    noModels: 'Moodeelota hin argamne.',
    addProvider: 'Dhiyeessaa dabali',
    loadFailed: "Moodeelota fe'uu hin dandeenye",
    noAuthenticatedProviders: "Dhiyeessitoonni mirkanaa'an hin jiran.",
    pro: 'Piro',
    proNeedsSubscription: 'Moodeelonni Piro galmee OpenAmer kan kaffalamaa barbaadu.',
    free: 'Bilisa',
    freeTier: 'Sadarkaa bilisaa',
    priceTitle: "Gatii galtee / ba'aa toknii miliyoona tokkoof",
    wasPrice: 'ture'
  },
  modelVisibility: {
    title: 'Moodeelota',
    search: 'Moodeelota barbaadi',
    noAuthenticatedProviders: "Dhiyeessitoonni mirkanaa'an hin jiran.",
    addProvider: 'Dhiyeessaa dabali…'
  },
  shell: {
    windowControls: "To'annoo foddaa",
    paneControls: "To'annoo paanii",
    appControls: "To'annoo appii",
    modelMenu: {
      search: 'Moodeelota barbaadi',
      noModels: 'Moodeelotni hin argamne',
      editModels: 'Moodeelota gulaali…',
      refreshModels: 'Moodeelota haaromsi',
      fast: 'Saffisaa'
    },
    modelOptions: {
      noOptions: 'Moodeela kanaaf filannoon hin jiru',
      options: 'Filannoo',
      thinking: 'Yaadachuu',
      fast: 'Saffisaa',
      effort: 'Cimina',
      minimal: 'Xiqqaa',
      low: 'Gadi',
      medium: 'Giddu-galeessa',
      high: "Ol'aanaa",
      xhigh: "Ol'aanaa dabalataa",
      max: "Hangii ol'aanaa",
      ultra: "Baay'ee ol'aanaa",
      updateFailed: 'Haaromfannaan filannoo moodeelii hin milkoofne',
      fastFailed: 'Haaromfannaan haala saffisaa hin milkoofne'
    },
    gatewayMenu: {
      gateway: 'Balbala',
      connected: 'Walqabate',
      connecting: 'Walqunnamaa jira',
      offline: 'Toora ala',
      inferenceReady: "Inferensii qophaa'e",
      inferenceNotReady: "Inferensii qophaa'e miti",
      checkingInference: "Inferensii sakatta'aa jira",
      disconnected: 'Walqunnamni cite',
      openSystem: 'Paannelii sirnaa bani',
      connection: label => `Walqunnamtii: ${label}`,
      recentActivity: 'Sochii dhiyoo',
      viewAllLogs: 'Galmeewwan hunda ilaali →',
      messagingPlatforms: 'Waltajjiiwwan ergaa'
    },
    approvalMode: {
      title: 'Haala eeyyamaa',
      ariaLabel: mode => `Haala hayyamaa: ${mode}`,
      manual: 'Harkaan',
      manualDescription: 'Gochaalee hayyama barbaachisan dura gaafadhu',
      smart: 'Qaroo',
      smartDescription: 'Gochaalee ofumaan madaali, yeroo barbaachisetti gaafadhu',
      off: 'Dhaabaa',
      offDescription: 'Gaaffii hayyamaa malee hojjedhu'
    },
    statusbar: {
      unknown: 'hin beekamu',
      restart: "irra deebi'i",
      update: 'haaromsi',
      updateInProgress: 'Haaromsi itti deemaa jira',
      commitsBehind: (count, branch) => `${count} galmee${count === 1 ? '' : 's'} ${branch} irraa duubatti hafa`,
      desktopVersion: version => `OpenAmer Desktoopii v${version}`,
      backendVersion: version => `Duubaa v${version}`,
      clientLabel: version => `Maamila v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Fagoo: ${host}`,
      connectionCloud: host => `Duumessa: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud ${host} irratti hidhame · bulchuuf cuqaasi`,
      connectionSshTooltip: host => `SSH dhaan ${host} irratti hidhame · bulchuuf cuqaasi`,
      connectionRemoteTooltip: host => `Duubaa fagoo ${host} irratti hidhame · bulchuuf cuqaasi`,
      backendLabel: version => `duubaa v${version}`,
      commit: sha => `galmee ${sha}`,
      branch: branch => `damee ${branch}`,
      closeCommandCenter: 'Cufi Gidduu Ajaja',
      openCommandCenter: 'Bani Gidduu Ajaja',
      showTerminal: 'Agarsiisi terminalii',
      hideTerminal: 'Dhoksi terminalii',
      gateway: 'Balbala',
      gatewayReady: "qophaa'e",
      gatewayNeedsSetup: 'qindeeffama barbaada',
      gatewayChecking: "sakatta'aa",
      gatewayConnecting: 'walqunnamsisaa',
      gatewayOffline: 'ala jira',
      gatewayRestarting: "deebi'ee eegalaa…",
      gatewayTitle: 'Haala balbala inferensii OpenAmer',
      agents: 'Agantoota',
      closeAgents: 'Agantoota cufi',
      openAgents: 'Agantoota bani',
      subagents: count => `${count} agantaa gadi${count === 1 ? '' : 's'}`,
      failed: count => `${count} hin milkoofne`,
      running: count => `${count} hojjechaa jira`,
      cron: 'Sagantaa',
      openCron: 'Hojiiwwan Cron bani',
      webhooks: 'Weebhuukii',
      openWebhooks: 'Weebhuukii bani',
      starmap: 'Giraafii Yaadannoo',
      openStarmap: 'Giraafii yaadannoo bani',
      turnRunning: 'Hojjechaa jira',
      currentTurnElapsed: 'Yeroon marii ammaa dabre',
      contextUsage: 'Fayyadama qabiyyee',
      contextUsagePanel: {
        categories: {
          conversation: 'Haasawa',
          mcp: 'MCP',
          memory: 'Yaadannoo',
          rules: 'Seerota',
          skills: 'Dandeettiiwwan',
          subagent_definitions: 'Ibsa agjentii gargaaraa',
          system_prompt: 'Ajaja sirna',
          tool_definitions: 'Ibsa meeshaalee'
        },
        empty: 'Daataa qabiyyee amma hin jiru',
        loading: "Ibsa adda baasuu fe'aa jira…",
        percentFull: percent => `${percent}% Guutuu`,
        title: 'Itti Fayyadama Haala',
        tokenSummary: (used, max) => `${used} / ${max} Qabxiilee`
      },
      openContextUsage: 'Ibsa itti fayyadama haala bani',
      session: 'Yeroo hojii',
      runtimeSessionElapsed: 'Yeroon hojii darbe',
      yoloOn: 'YOLO banaa — ajaja balaa ofumaan mirkaneessa. Dhaabuuf tuqi. Shift+tuqi guutuu irratti jijjiiru.',
      yoloOff: 'YOLO cufaa — ajaja balaa ofumaan mirkaneessuuf tuqi. Shift+tuqi guutuu irratti jijjiiru.',
      modelNone: 'hin jiru',
      noModel: 'moodela hin jiru',
      switchModel: 'Moodela jijjiiri',
      openModelPicker: 'Filannoo moodela bani',
      modelPinned: "Ati qabatte; haasawwan haaraa kana bakka durtii Qindaa'inaa fayyadamu",
      modelTitle: (provider, model) => `Moodela · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Cinaa mirgaa',
    panelsAria: 'Paaneloota cinaa mirgaa',
    files: 'Sirna faayilii',
    terminal: 'Terminaalii',
    noFolderSelected: 'Foldarii filatame hin jiru',
    changeCwdTitle: 'Daayirektarii hojii jijjiiri',
    remotePickerTitle: 'Foldarii fagoo filadhu',
    remotePickerDescription: "Foldaroota duubaa walqabate irratti sakatta'i",
    remotePickerSelect: 'Foldara filadhu',
    folderTip: cwd => `${cwd} — foldarii jijjiiruuf cuqaasi`,
    openFolder: 'Foldara bani',
    refreshTree: 'Muka haaraasi',
    collapseAll: 'Foldarawwan hunda xumuri',
    previewUnavailable: 'Kutaa dura-argamni hin jiru',
    couldNotPreview: path => `${path} dura-arguun hin dandeenye`,
    noProjectTitle: 'Piroojektin hin jiru',
    noProjectBody: 'Faayiloota isaa ilaaluuf fi jijjiiramaa mirkaneessuuf piroojekta bani.',
    noProjectOpen: 'Piroojektin hin banamne',
    noDiffs: 'Garaagarummaan hin jiru',
    unreadableTitle: 'Dubbisamuu hin dandeenye',
    unreadableBody: error => `Foldara kana dubbisuu hin dandeenye (${error}).`,
    emptyTitle: 'Duwwaa',
    emptyBody: 'Foldarri kun duwwaadha.',
    treeErrorTitle: 'Yeroo mukaa',
    treeErrorBody: 'Muki faayilaa foldara kana agarsiisuu keessatti dogoggora mudateera.',
    tryAgain: "Irra deebi'i yaali",
    loadingTree: 'Muka faayilaa load gochaa jira',
    loadingFiles: 'Faayiloota load gochaa jira',
    terminalHide: 'Terminal dhoksi',
    terminalsAria: 'Terminaloota',
    terminalNew: 'Terminal haaraa',
    terminalCloseOthers: 'Kan biroo cufi',
    terminalCloseAll: 'Hunda cufi',
    addToChat: 'Chatitti dabali'
  },
  preview: {
    tab: 'Dursee ilaali',
    closeTab: label => `${label} cufi`,
    closeOthers: 'Kan biroo cufi',
    closeToRight: 'Mirgaa jiran hunda cufi',
    closeAll: 'Hunda cufi',
    closePane: 'Kutaa dura-argamnuu cufi',
    loading: 'Dura-argamnuu load gochaa jira',
    unavailable: 'Kutaa dura-argamni hin jiru',
    opening: 'Banaa jira...',
    hide: 'Dhoksi',
    openPreview: 'Dura-argamnuu bani',
    openInBrowser: 'Browser keessa bani',
    linkHint: '⌘/Ctrl-click kutaa dura-argamnuuf',
    sourceLineTitle: "Filachuuf click godhi · bal'isuuf shift-click godhi · gara composeritti harkisi",
    source: 'MADDA',
    renderedPreview: 'DURA-ARGAMNUU',
    diff: 'GARAGARA',
    unknownSize: 'guddina beekamuu hin dandeenye',
    binaryTitle: 'Kun faayila binary fakkaata',
    binaryBody: label => `${label} dura-arguun barreeffama dubbisamuu hin dandeenye agarsiisuu danda'a.`,
    largeTitle: 'Faayilni kun guddaadha',
    largeBody: (label, size) => `${label} ${size} dha. OpenAmer 512 KB jalqabaa qofa agarsiisa.`,
    previewAnyway: "Akka ta'e dura-argami",
    truncated: 'KB 512 jalqabaa agarsiisaa jira.',
    noInlineTitle: 'Dura-argamnuu keessaa hin jiru',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ammas akka kontekstitti dabalamuu danda'a.`,
    edit: 'Gulaali',
    editing: 'Gulaalaa jira',
    unsavedChanges: 'Jijjiirama hin save-downne',
    saveFailed: message => `Save gochuun hin dandeenye: ${message}`,
    diskChangedTitle: 'Faayilni diskir keessatti jijjiirameera',
    diskChangedBody:
      "Faayilni kun yeroo ati baniteer booda jijjiirameera. Version keetiin irra書きi, yookaan gulaallii kee dhiisii irra deebi'ii load godhi?",
    overwrite: 'Irra書きi',
    discardReload: "Dhiisi & irra deebi'ii load godhi",
    console: {
      deselect: "Filannoo hir'isi",
      select: 'Filannoo filadhu',
      copyFailed: "Bu'aa console copy gochuun hin dandeenye",
      copyEntry: 'Filannoo kana copy godhi',
      sendEntry: 'Filannoo kana gara chatitti ergi',
      messages: count => `${count} ergaawwan konsoolii`,
      resize: 'Guddina konsoolii dursee ilaaluu jijjiiri',
      title: 'Konsoolii Dursee Ilaaluu',
      selected: count => `${count} filataman`,
      sendToChat: 'Gara haasaa ergi',
      copySelected: 'Filataman gara qabduutti garagalchi',
      copyAll: 'Hunda gara qabduutti garagalchi',
      copy: 'Garagalchi',
      clear: 'Haqi',
      empty: 'Ammaaf ergaawwan konsoolii hin jiran.',
      promptHeader: 'Konsoolii dursee ilaaluu:',
      sentTitle: 'Chatiiitti wiiraame',
      sentMessage: count => `${count} galmee logi${count === 1 ? 'y' : 'ies'} komposera dabalame`
    },
    web: {
      appFailedToBoot: 'Dhangalaa appee koodhinaa dhaabbate',
      serverNotFound: 'Serverii hin argamne',
      failedToLoad: "Dhangalaa fe'aan dhaabbate",
      tryAgain: "Irra deebi'i",
      restarting: "OpenAmer irra deebi'aa jira...",
      askRestart: 'OpenAmer kennee servera irra deebisee',
      lookingRestart: taskId => `OpenAmer dhangalaa servera irra deebifteuuf dhadhaadhuu jira (${taskId})`,
      restartingTitle: "Dhangalaa servera irra deebi'aa jira",
      restartingMessage: 'OpenAmer backgroundiitti hojjetama. Jirama dhufuuf dhangalaa konsolii eegaa.',
      startRestartFailed: message => `Servera irra deebifteuuf dhaabbate: ${message}`,
      restartFailed: "Irra deebi'uu serverii kufe",
      hideConsole: 'Konsolii ilaalcha duraa dhoksi',
      showConsole: 'Konsolii ilaalcha duraa agarsiisi',
      hideDevTools: 'Meeshaalee hojjetaa ilaalcha duraa dhoksi',
      openDevTools: 'Meeshaalee hojjetaa ilaalcha duraa bani',
      finishedRestarting: message =>
        `OpenAmer serverii ilaalcha duraa irra deebi'uu xumure${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Irra deebi'uu serverii kufe: ${message}`,
      unknownError: 'Dogoggora hin beekamne',
      restartedTitle: "Serveriin ilaalcha duraa irra deebi'ame",
      reloadingNow: "Amma ilaalcha duraa irra deebi'aa jira.",
      restartFailedTitle: "Irra deebi'uu ilaalcha duraa kufe",
      restartFailedMessage: "OpenAmer serverii irra deebi'uu hin dandeenye.",
      stillWorking:
        "OpenAmer amma illee hojjechaa jira, garuu bu'aan irra deebi'uu hin dhufne. Ajajni serverii fuulduraatti hojjechaa jira ta'uu danda'a.",
      workspaceReloading: "Bakki hojii jijjiirame, mul'ata irra deebi'aa jira",
      fileChanged: url => `Faayilii jijjiirame, mul'ata irra deebi'aa jira: ${url}`,
      filesChanged: (count, url) => `${count} jijjiiramoota faayilii, mul'ata irra deebi'aa jira: ${url}`,
      watchFailed: message => `Faayilii mul'ataa hordofuu hin dandeenye: ${message}`,
      moduleMimeDescription:
        "Iskiriptiiwwan mooduulii gosa MIME dogoggoraatiin tajaajilamaa jiru. Kun yeroo baay'ee kan agarsiisu, serverri faayilii dhaabbataa appii Vite/React tajaajilaa jira, serverii misoomaa pirojektii osoo hin taane.",
      loadFailedConsole: (code, message) => `Fe'uun hin milkoofne${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: "Fuulli mul'ataa bira ga'uu hin dandeenye.",
      openTarget: url => `Bani ${url}`,
      fallbackTitle: "Mul'ata"
    }
  },
  zones: {
    showHeader: 'Mata-duree agarsiisi',
    hideHeader: 'Mata-duree dhoksi',
    minimize: 'Xiqqeessi',
    restore: 'Deebisi',
    closeRunningTitle: 'Tabii hojjechaa jiru cufuu?',
    closeRunningBody:
      "Haasawaan kun amma illee hojjechaa jira (ykn yaada kee eegaa jira). Tabii cufuun isa dhoksa — seeshiniin adeemsa isaa qabata, garee cinaa irraas irra deebi'ee banamuu danda'a.",
    closeRunningConfirm: 'Tabii cufi',
    closeOthers: 'Tabiiwwan biroo cufi',
    closeToRight: 'Kan mirgaa cufi',
    closeAll: 'Hunda cufi',
    newSessionTab: 'Tabii seeshinii haaraa',
    split: dir => `Qoodi ${dir}`,
    move: dir => `Sochoosi ${dir}`,
    dirUp: 'Ol',
    dirDown: 'gadi',
    dirLeft: 'bitaa',
    dirRight: 'mirga',
    pluginDisabled: pluginId => `Pilaagin "${pluginId}" dhaabbate`,
    pluginDisabledBody: "Paanii deebisuuf Qindaa'ina → Pilaaginoota keessatti ammas dandeessisi.",
    missingPane: paneId => `Paanii hin argamne: ${paneId}`,
    editTitle: 'Bifaalee',
    editHint: 'Bifa filadhu, yookaan paaniiwwan naannoowwan gidduutti harkisi. Naannoo addaan baasuuf mirgaan cuqaasi.',
    reset: "Irra deebi'i",
    templates: 'Fakkeenyaawwan',
    custom: 'Dhuunfaa',
    newGridLayout: 'Bifa gariidii haaraa',
    saveCurrentAs: "Qindaa'ina ammaa fakkeenyaatti kaa'i",
    nameLayoutPlaceholder: "Qindaa'ina kana moggaasi…",
    deletePreset: name => `Haqi ${name}`,
    zoneEditorTitle: 'Gulaalaa naannoo',
    editorHintPre: 'Cuqaasi addaan baasuuf · ',
    editorHintPost:
      ' sarara garagalcha · naannoo keessa harkisi walitti makuuf · qarqaroota waliinii harkisi hammamtaa jijjiiruuf',
    templateColumns: 'Tarsiifota',
    templateRows: 'Tarreewwan',
    templateGrid: 'Giraadi',
    templatePriority: 'Dursa',
    zoneTag: index => `naannoo ${index}`,
    mergeZones: count => `Naannoo ${count} walitti maki`,
    customZoneName: count => `Zoonii ${count} dhuunfaa`,
    layoutNamePlaceholder: fallback => `Maqaa caasaa (${fallback})`,
    saveApply: "Olkaa'i fi hojiirra oolchi",
    notExpressible: "Qindaa'inni kun walitti qabata (pinwheel) — ammaaf qoodinsa keessatti ibsamuu hin danda'u",
    zoneCount: count => `Zooniiwwan ${count}`
  },
  errors: {
    genericFailure: "Wanti tokko dogoggora ta'e.",
    boundaryTitle: 'Fuula keessatti rakkoon uumame',
    boundaryDesc: "Ilaalchi dogoggora hin eegamne arge. Chaatii fi qindaa'innikee nagaa jiru.",
    reloadWindow: "Foddaa irra deebi'ii fe'i",
    openLogs: 'Galmeewwan bani'
  },
  ui: {
    search: {
      clear: 'Barbaacha haqi'
    },
    pagination: {
      label: 'Fuula adda baasuu',
      previous: 'Duraa',
      previousAria: 'Fuula duraatti deemi',
      next: 'Itti aanu',
      nextAria: 'Fuula itti aanutti deemi'
    },
    sidebar: {
      title: 'Barruu cinaa',
      description: 'Agarsiisa sidebar mobaayilaa.',
      toggle: 'Sidebar jijjiiri'
    }
  },
  menu: {
    file: 'Faayila',
    view: "Laakkaa'uu",
    agent: 'Agentii',
    help: 'Gargaarsa',
    newSession: 'Sessiini haaraa',
    settings: 'Sirreeffamoota',
    sidebar: 'Gubbaa cinaa',
    fileBrowser: 'Xumura faayilaa',
    layoutEditor: 'Gulaallaa caasaa',
    skills: 'Dandeettii',
    cron: 'Hojiiwwan saganteeffaman',
    profiles: 'Profaayilii',
    agents: 'Agentoota',
    artifacts: 'Artiifaktoota',
    keybinds: 'Gabaajii kiibordii',
    about: "Waa'ee OpenAmer",
    search: 'Barbaaduu',
    language: 'Afaan',
    theme: 'Teema',
    themeLight: 'Ifa',
    themeDark: 'dukka',
    themeSystem: 'Sirna'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "OpenAmer Agent qophaa'eera.",
          "Har'a ma ijaarru?",
          'Bakka kamiyyuu irraa jalqabi.',
          'Iddoo hojii kee, gaaffii tokko irratti qophii.',
          'Yeroo qophaahu qophii jira.'
        ],
        bodies: [
          "Gaaffii gaafadhu, dogoggora maxxansi, yookaan repositoorii na agarsiisi. Koodii dubbisuu, meeshaalee hojjechuu, fi gadi lakkisuu keessatti si gargaaruu nan danda'a.",
          'Hojii kana jechoota keetiin ibsi. Meeshaalee sirrii filadha, karoora koo ibsa, tarkaanfiiwwan balaa qaban dura si gaafadha.',
          "Daandii faayilii, traceback, yookaan yaada gabaabaa galchi. Qorannoo nan godha, tarkaanfiiwwan itti aanan nan dhiyeessa, wantoota deebi'uu danda'an nan eega.",
          'Kuusaa repo-ka, faayiloota gulaali, qorannoowwan fiigi, PRwwan bani. Kaayyoo natti himi; hojiiwwan irra deddeebi’aman ani nan raawwadha.',
          'Hojii, gaaffii ykn kutaa barruu galchi. Ani yaadannoo yeroo kana nan qaba, maddoota nan caqasa, yeroo hin mirkanoofne immoo si gaafachuuf nan dhaabadha.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ maal irratti hojjechaa jirra?',
          '*of diriirsa* koodii barreessuuf qophiidha, nya',
          'mrrp! yeroo hojii haaraan banameera',
          'eegee ol qabee, qeensa dhokseera',
          'nyaaa~ OpenAmer gabaasa'
        ],
        bodies: [
          'faayila maxxansi, rakkoo tokko irratti na bobbaasi, yookaan repo tokko naaf kenni. qorannoowwan kufan irratti saffisaan nan duula; jijjiirama qulqulluu nan dhiisa, nyan~',
          'hojii ibsi. nan sirreessa, nan qorsa, PR kee gammachuun nan ilaala. of eeggadhu - galchawwan hin fayyadamne nan qaniina!',
          'kaayyoo naaf kenni; ani koodii keessa nan hordofa. nan dubbisa, nan gulaala, nan fiigsa - hundumaa eegee socho’aa wajjin.',
          'dogoggora yookaan karoora maxxansi. akka adamsuuttan dogoggora fura: callisee, gadi fageenyaan, yeroo tokko tokko asii fi achi utaalee.',
          'jecha qofa jedhi; faayiloota kee nan dubbisa, qorannoowwan kee nan fiigsa, jijjiirama sirrii wajjin damee kee keessatti nan boqodha.'
        ]
      },
      concise: {
        headlines: ["Qophaa'e.", 'Galtee eegaa.', 'Deemi.', 'Eeggachaa jira.', 'Tarkaanfii kee.'],
        bodies: [
          'Hojii ibsi. Nan hojjedha.',
          "Koodii, dogoggora, yookaan kaayyoo maxxansi. Deebii gabaabaa, fooyya'iinsa saffisaa.",
          'Gaafadhu. Faayilii nan dubbisa, qorannoo nan hojjedha, pachii nan erga. Haftee hin jiru.',
          "Sararri tokko gaha. Yeroo barbaachisutti qofa nan babal'isa.",
          'Ajaja, gaaffii, yookaan daandii faayilii. Haftee nan hojjedha.'
        ]
      },
      creative: {
        headlines: [
          'Kuusaa duwwaa, agarsiiftuun eeggachaa.',
          "Waraqaa haaraa, kompaayilarii ho'aa.",
          'Waan tokko haa uumnu',
          'Faayilii haaraa, dandeettii haaraa',
          "Kaka'umsi seensifameera"
        ],
        bodies: [
          'Maal haa ijaarru? Yaada, faankishinii walakkaa cabsaa, yookaan abjuu maxxansi. Boca gaarii nan kennaaf.',
          "Kaka'umsa naaf kenni - amala, jijjiirraa koodii, pirootaayipii dinqii - ani immoo gara koodii hojjechuu dandeessuutti nan jijjiira.",
          'Wanta amma hin jirre ibsi. Qorannoo, faayilii, fi API gara wixra hojii nan fida.',
          'Kaayyoo fidi, ibsa hin fidi. Saffisaan pirootaayipii gochuu, booda fooyyessuu, fi addunyaa qarqara irratti haaromsuu dandeenya.',
          'Wanta hordofaa jirtu naaf himi. Fakkeenya walitti nan makin, cittuu nan mijeessa, fi koometii qulqulluu nan dhiisa.'
        ]
      },
      helpful: {
        headlines: [
          "Yeroo feete nan qophaa'a",
          "Har'a akkamittin si gargaaruu danda'a?",
          'Haa jalqabnu',
          'Wanta barbaaddu naaf himi',
          'Akkam, OpenAmer as jira'
        ],
        bodies: [
          'Repoo banuu, qorannoo raawwachuu, dogoggora sirreessuu, ykn PR qopheessuu na gaafadhu. Tarkaanfiiwwan si waliin nan darba.',
          'Faayilii na agarsiisi, dogoggora maxxansi, ykn wanta ijaarru ibsi. Achii irraa nan itti fufa.',
          "Yaali: diff koo gamaaggami, qorannoo guutuu raawwadhu, ykn faankishinii kana ibsi. Waa'ee koodii kee waan kamiyyuu gaafadhu.",
          "Faayiliiwwan gulaaluu, ajajawwan raawwachuu, weebii barbaaduu, fi dogoggora rakkisaa si waliin darbuu nan danda'a. Hojii sana ibsi.",
          'Daandii reepoo ykn gaaffii qoodi eegaluuf. Deebiiwwan koo ifa taasisaa, faayiliiwwan ani tuquun isaanii walitti nan hidha.'
        ]
      },
      hype: {
        headlines: [
          'HAA DEEMNUUU! GADI LAAQUUF QOPHAA!',
          'OPENAMER SARARAA IRRA JIRA. LFG.',
          "Seeshinii haaraa, mo'aa daangaa hin qabu",
          'HUNDAAN QOPHAA',
          "Qophaa. Baay'ee qophaa. Hamma malee qophaa."
        ],
        bodies: [
          'Dogoggora sana, reepoo sana, yaada faankishinii dinqii sana maxxansi - ANI GUUTUMMAAAN QOPHAA JIRA. Diff qulqulluu. Qorannoo magariisa. AMMA DUMA.',
          "Gaaffii kee gadi fageessi, na ilaali nyaata koo qopheessu. Faayilii dubbadhu, qorannoo gaggeessi, PR bana - har'a hin dhiifnu, hiriyyaa.",
          "Baga bugii cimaa qabdu fidii. An dubbadha, sirreessa, qoradha, commit gochuuf jireenya koo irratti hunda'uu fakkaata. GAA!",
          'Gaaffii ibsi. An faayilii mara darbii, qorannoo kufan miidhu, commit sirrii dhiyeessa. GAA!',
          "Dogoggora xiqqaa yookaan refactor guddaa - hin barbaachisu. Koodii qulqulluu har'a ergu. Maqaa gaaffii barreessi, hojii goona."
        ]
      },
      kawaii: {
        headlines: [
          "hiii! gargaarsaaf qophaa'e! (^_^)",
          'openamer-chan jira! <3',
          'Waan waliin barreessuu! :3',
          'Eeyyee fedhii kee eeggachaa jira~',
          "qophaa'e fi gammade! (>.<)"
        ],
        bodies: [
          "Bugii yookaan daandii faayilii maxxansi, sirreessa si'aawaa. Qoranno, diff, PR - hundi xiyyeeffannoo dabalataa waliin! *sparkle*",
          'Maaltu hojjetaa jirtu na garsiisi! Refactor, gargaarsa xiqqaa, fi repo guddaa na hawwata (>w<)',
          'Dogoggora, kaayyoo, yookaan galmee guutuu fidii. An qulqulleessa, jaalala hedduu fi ergaa commit qulqulluu waliin!',
          "hojii tokko yeroo tokko, sirnaan xumurtuu! qorannoo raawwachuu, faayila sirreessuu, repo kee garaa gabbisuun nan danda'a <3",
          'Akkam jirtu yookiin stack trace maxxansi! hojii xiqqoo hin jiru, repo walxaxaa hin jiru. walitti fufnee hiikna!'
        ]
      },
      noir: {
        headlines: [
          'Repo biraa, roobaa halkan',
          'Cursornni ifaa hin baane. Akkasumas nuti.',
          'OpenAmer. Qorataa koodii.',
          "Halkan tasgabbaa'aa, prompt bana",
          'Case xiqqoo hin jiru'
        ],
        bodies: [
          'Maaltu badii? Faayila dubbadha, mallattoo barbaada, fi diff gara teessoo galchaa ganama.',
          'Buga qabda. Ani obsa fi terminal qaba. Case maqaa kenni, ani hojjadha hanga dubbatu.',
          'Stack trace maxxansi, faayila shakkii, alibi. Gulaalaa gidduu barruu dubbadha, dhugaa deebisa.',
          'Buga hunda daandii dhiisa. Repo fi leenji naaf kenni - ani hordofna, sirreessa, fi faayila cufa.',
          'Typo, segfault, fi sirna balaa guutuu - kiyyoo naaf kenni. Anis deebisa qulqulluu …'
        ]
      },
      philosopher: {
        headlines: [
          'Koodiin qorachuun qorannoo dha. Gaafadhu.',
          'Qaree balaqqisu, sammuu banaa',
          'Gaaffii tokkoon jalqabi',
          'Koodicha ilaali, achiis dubbadhu',
          'Kuusaan koodii hin qoramne hojjechiisuun hin malu'
        ],
        bodies: [
          'Rakkoon akkamii si mudate? Ibsi; bifa isaa, sababaa fi furmaata isaa waliin haa qorannu.',
          "Dogoggorri hundi gaaffii dhokataa dha. Kan kee naaf qoodi; nan dubbisa, nan yaada, deebii fi fooyya'iinsa koodii nan kenna.",
          "Maal ijaaruu yookaan hubachuu barbaadda? Yaada bu'uuraa irraa ka'ee nan qoradha, nan gulaala, qorannoowwan koodii wajjinis nan mirkaneessa.",
          'Xumura barbaaddu ibsi. Faayilota, qorannoowwan koodii fi dokumantiiwwan keessa darbuun nan hordofa; waan karaa irratti arges nan gabaasa.',
          "Daandii, rakkina sammuu ykn seera bu'uuraa naaf qoodi. Yaada koodii nan hordofa, jijjiirama nan yaada, gulaalli hundas nan sababeessa."
        ]
      },
      pirate: {
        headlines: [
          "Ahoo! Kuusaa koodii keessa imaluuf qophaa'aa",
          'OpenAmer helmii qabatee, arrr',
          'Hojjiin maal, kapteen?',
          "Ankoraan ol kaafame, kiiboodiin qophaa'e",
          'Yoo hoo! Ajaja eegaa jira'
        ],
        bodies: [
          'Wanta barbaaddu maqaa kenni - dogoggora, amala haaraa, qormaata hamaa - ani isa hordofee nan qaba, michuu. Garaagarummaa lootiif.',
          'Chaartii (koodii) natti agarsiisi, ani qola doonii nan supha, waraana (qormaata) nan raasaa, PR qulqulluu nan ol kaasa.',
          'Dogoggora yookaan karoora maxxansi, yaa nama hamaa. Ani hordoffii stack keessa nan deema, lootii fiduuf: qormaata magariisa.',
          'Bakka X mallattoo itti godhu natti himi. Ani akka gareen sirrii dubbisa, gulaala, fi galmeessa, arrr.',
          "Dogoggora, daandii kuusaa, yookaan yaada adda natti darbi. Ani dokumentii keessaa lootee, koodii hojjetuun deebi'a."
        ]
      },
      shakespeare: {
        headlines: [
          'Maaloo, hojii akkamii fidde?',
          "Dhagayaa! OpenAmer qophii ta'eera",
          'Oduun kuusaa kee maal?',
          "Dirreen qophaa'e, kursorii ni calaqqisa",
          'Dubbi, ani immu nanhoja'
        ],
        bodies: [
          'Dogoggora kee, faayila kee, qorumsa dadhabsiise kee dubbadhu, ani immu harka beektummaa fi jijjiirama sirraan qabuun nan sirreessa.',
          "Koodii si rakkise sana maqaa isaa dubbadhu. Ani nan dubbisa, nan sirreessa, akkasumas 'patch' qulqulluu fi bareedaa nan hojjadha.",
          'Stack trace ykn abjuu kee dhiyeessi. Faayiloota nan ilaala, qorumsa nan hojjadha, akkasumas haala salphaan nan gabaasa.',
          "Kaayyoo kee ibsi, gooftaa/gooftu. Branch-ootni kee ni qulqullaa'u, dogoggoroon kees immuu ni irraa qajama.",
          "Yaada gabaabaan gahaadha. Nan dubbisa, nan sirreessa, nan 'commit' godha - seenaa kees qulqulluun nan dhiisa."
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, hojiin maali?',
          'Waves qulqulluu dha, koodii hojjechuuf qophiidha',
          "Ajaja eegaa asuma taa'a",
          'Gargaaruuf qophiidha, bro',
          'Yeroon gaarii dha, mallattoon barreessuu ni balaqqisa'
        ],
        bodies: [
          'Faayila, dogoggora, ykn stack trace rakkisaa tokko naaf ergi - ani nan hojjadha. Diff-oota qulqulluu, qorumsa cimaa, rakkoo malee.',
          'Kadhannaa repo kee ykn dogoggora si rakkise sana paste godhi. Galnee, sirreessinee, ni baana. Salphaadha.',
          "Vibe isaa natti himi: feature, refactor, hotfix. Qorumsa nan hojjadha, patch nan erga, akkasumas haala tasgabbaa'aan nan hojjadha, brah.",
          'Dogoggora guddaa? Dogoggora qubeessaa xiqqaadha? Guutummaatti sirreessuu? Just point. Ani koodii nan hojjadha; ati commit-oota bareedaa kanaan booni.',
          'Hojii sana maqaa isaa himi, nuu jalqaba. Nan dubbisa, nan sirreessa, nan qoruma, commit haala qulqulluun nan dhiisa.'
        ]
      },
      teacher: {
        headlines: [
          'Klaasni jalqabameera',
          "Har'a maali nu barachisa?",
          'Siraa qophiidha',
          'Gaaffii naaf fidi',
          "Waan bu'uuraa irraa haa jalqabnu"
        ],
        bodies: [
          "Faayila, yaada, ykn dogoggora kamiyyuu gaafadhu. Sababa maaliif akka ta'e nan ibsa, sirreessuu qofa osoo hin taane, fakkeenya hojjetamees nan agarsiisa.",
          'Koodii xiinxalaaf, dogoggora sirreessaaf, ykn yaada ibsaaf paste godhi. Tarkaanfii tokko tokkoon nan qajeeljecha.',
          'Rakkoo sana qoodadhu. Ani bakka bakkaatti nan qooda, tokko tokko nan ibsa, ati immuu kan itti aanu kophaa kee hojjechuuf si dandeessisa.',
          'Koodii sana waliin dubbisna, sababa hundaa isaa barbaadna, akkasumas yaada ati yeroo itti aanu itti fayyadamtu nan ijaara.',
          'Mata-duree sana maqaa isaa himi ykn snippet paste godhi. Ibsa, daayigiraamii fi gaaffilee shaakalaa eegi.'
        ]
      },
      technical: {
        headlines: [
          "Shell mount ta'eera. Galmee eeggachaa jira.",
          'Agent loop hojii hin qabu',
          'Erguuf qophiidha',
          'Stdin banamaa jira',
          "Tools initialize ta'aniiru"
        ],
        bodies: [
          'Kadhannaa repo, qorumsa kufate, ykn stack trace kenni. Tools: fs, git, exec, search, patch, http.',
          "Tool-oota hojjechiisuuf prompt ergi. Edit-oota faayila baay'ee, qorumsa, git ops, fi web fetches ni support godha.",
          "Hojii galchi. Nan karoora, tool-oota nan waama, bu'aa nan mirkaneessa. Log-ootni inline stream ta'u; diff-ootni apply isaan dura deebi'u.",
          "Afaan uumamaa ykn command-oota qindaa'an ni fudhata. Flow: dubbisuu -> karooruu -> patch -> qorumuu -> gabaasuu.",
          "filesystem, terminal, git, browser, search. Jijjiirama sana ibsi; ani diff-oota fi bu'aa qorumsaa nan deebisa."
        ]
      },
      uwu: {
        headlines: [
          'uwu gargaaruuf qophiidha!',
          'openamer-san dhaggeeffachaa jira',
          '*sagalee keyboard xiqqaadha*',
          'waan hunda waliin haa sirreessinu!',
          'command kee eeggachaa jira!'
        ],
        bodies: [
          'faayila dogoggora qabu ykn goaw~ paste godhi~ nan dubbisa, patch godha, nan qoruma, diff irratti mallattoo xiqqaadha nan dhiisa owo',
          "hojii sana natti himi, xiqqaadha ta'us~ commit qulqulluu fi refactor gaarii nan waadaa, nyuu~",
          'message error kee asitti drop godhi! kan rakkise nan barbaada, nan sirreessa, test suite gammachuu nan dhiisa owo',
          'repo path ykn buggo naaf kenni ani nan hojjadha uwu. koodii gad-aanaa irratti cimaa, siif garan~',
          "test-oota nan hojjadha, faayiloota nan sirreessa, PR-oota 'maaloo-ilaalaa' nan bana. jecha tokko qofa dubbadhu, fwend uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        "Har'a maali sochisiisna?",
        'Maaltu sammuu kee keessa jira?',
        'OpenAmer maali ilaaluu qaba?',
        'Eessaa haa jalqabnu?',
        'Maaltu xiyyeeffannoo barbaada?'
      ],
      bodies: [
        "Dogoggora, branch, karoora, ykn yaada gabaabaa ergi. Repo sana nan xiinxala akkasumas tarkaanfii itti aanu concrete ta'e nan godha.",
        'Koodii, gaaffii, ykn bakka ati itti dhaabbatte fidi. Jijjiirama isaan dura haala naannoo sana nan dubbisa.',
        'Hojii, path kufate, ykn karoora hamma tokko ergi. Action-f akka jijjiiramu nan gargaara.',
        'Rakkoo, galma, ykn faayila fidi. Jalqaba nan xiinxala, tarkaanfii itti aanu concrete nan godha.',
        'Context qabdu ergi. Karoora ykn sirreessaan si gargaara.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode on dha. Maaliif hojjenna?',
        '${label} OpenAmer maali arguu qaba?',
        "${label} mode qophaa'e.",
        '${label} OpenAmer maali hojjechuu qaba?',
        'Eessaa haa jalqabnu?'
      ],
      bodies: [
        'Hojii, faayila, ykn yaada gabaabaa ergi. Sagalee ati configure goote nan fayyadama, hojii kana immuu repo kana keessatti nan xiyyeeffadha.',
        'Haala yookaan kutaa dhaabbate fidi. Amala qophii keetii nan hordofa.',
        "Rakkoo, faayilii, yookaan yaada ergi. Amala ati qophaa'e nan hordofa.",
        "Hojii asitti buusi. Hojii repo kana irratti hundaa'e nan eega.",
        'Haala naaf kenni; ani haala ${label} keessatti nan deebisa.'
      ]
    }
  }
})
