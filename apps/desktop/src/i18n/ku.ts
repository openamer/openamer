import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ku — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ku = defineLocale({
  keybinds: {
    set: 'saz bike',
    categories: {
      composer: 'Qada nivîsê',
      profiles: 'Profîl',
      session: 'Danişîn',
      navigation: 'Navîgasyon',
      view: 'Dîtin'
    },
    actions: {
      'keybinds.openPanel': 'Kurtbirrên klavyeyê veke',
      'nav.commandPalette': 'Paleta fermanan veke',
      'nav.commandCenter': 'Navenda fermanan veke',
      'nav.settings': 'Sazkaran veke',
      'nav.profiles': 'Profîlan veke',
      'nav.skills': 'Jêhatiyan veke',
      'nav.messaging': 'Peyamdanan veke',
      'nav.artifacts': 'Artefaktan veke',
      'nav.cron': 'Karên plankirî veke',
      'nav.agents': 'Ajanan veke',
      'session.new': 'Danişîna nû',
      'session.newTab': 'Taba danişîna nû',
      'session.newWindow': 'Pencereya nû',
      'session.next': 'Danişîna din',
      'session.prev': 'Danişîna berê',
      'session.slot.1': 'Biguhere danişîna dawî 1',
      'session.slot.2': 'Biguhere danişîna dawî 2',
      'session.slot.3': 'Biguhere danişîna dawî 3',
      'session.slot.4': 'Biguhere danişîna dawî 4',
      'session.slot.5': 'Biguhere danişîna dawî 5',
      'session.slot.6': 'Derbasî danişîna dawî 6 bibe',
      'session.slot.7': 'Derbasî danişîna dawî 7 bibe',
      'session.slot.8': 'Derbasî danişîna dawî 8 bibe',
      'session.slot.9': 'Derbasî danişîna dawî 9 bibe',
      'session.focusSearch': 'Lêgerîna danişînan',
      'session.togglePin': 'Danişîna niha pêve bike / rake',
      'workspace.newWorktree': 'Dara xebatê ya nû',
      'composer.focus': 'Balê bixe qada nivîsê',
      'composer.modelPicker': 'Hilbijêra modelê veke',
      'composer.voice': 'Axaftina dengan dest pê bike / rawestîne',
      'view.toggleSidebar': 'Kêleka danişînan veke / bigire',
      'view.toggleRightSidebar': 'Geroka pelan veke / bigire',
      'view.toggleReview': 'Panela çavdêriyê veke/bigire',
      'view.showFiles': 'Geroka pelan nîşan bide',
      'view.showTerminal': 'Terminal veguherîn',
      'view.newTerminal': 'Terminal nû',
      'view.nextTerminal': 'Terminal ya dinê',
      'view.prevTerminal': 'Terminal ya berê',
      'view.closeTerminal': 'Terminal bigre',
      'view.terminalSelection': 'Hilbijartina terminal bêje composer',
      'view.closeTab': 'Tab bigre',
      'view.reopenTab': 'Tab bigirave nû veke',
      'view.flipPanes': 'Aliyên kêleka teniştê biguherîne',
      'appearance.toggleMode': 'Ronahî / tarî biguherîne',
      'profile.default': 'Biguhere profîla standard',
      'profile.switch.1': 'Biguhere profîla 1',
      'profile.switch.2': 'Biguhere profîla 2',
      'profile.switch.3': 'Biguhere profîla 3',
      'profile.switch.4': 'Biguhere profîla 4',
      'profile.switch.5': 'Biguhere profîla 5',
      'profile.switch.6': 'Biguhere profîla 6',
      'profile.switch.7': 'Biguhere profîla 7',
      'profile.switch.8': 'Guhertin bo profîla 8',
      'profile.switch.9': 'Guhertin bo profîla 9',
      'profile.switch.10': 'Guhertin bo profîla 10',
      'profile.switch.11': 'Guhertin bo profîla 11',
      'profile.switch.12': 'Guhertin bo profîla 12',
      'profile.switch.13': 'Guhertin bo profîla 13',
      'profile.switch.14': 'Guhertin bo profîla 14',
      'profile.switch.15': 'Guhertin bo profîla 15',
      'profile.switch.16': 'Guhertin bo profîla 16',
      'profile.switch.17': 'Guhertin bo profîla 17',
      'profile.switch.18': 'Guhertin bo profîla 18',
      'profile.next': 'Profîlê din',
      'profile.prev': 'Profîlê berê',
      'profile.toggleAll': 'Vêdana hemû profîlan veguherîn',
      'profile.create': 'Profîlê çêke',
      'composer.send': 'Peyamê bişîne',
      'composer.newline': 'Sêvê nû zêde bike',
      'composer.steer': 'Guhertina gava xebatê rêxistin',
      'composer.queue': 'Peyamê li ser rêzê bike',
      'composer.sendQueued': 'Gava din ya li ser rêzê bişîne',
      'composer.mention': "Pelên, peldankên, URL'ên referansê",
      'composer.slash': 'Paletê fermanên slash',
      'composer.help': 'Alîkarîya kurt',
      'composer.history': 'Popover / dîroka bi cîhê xwe biguherîne',
      'composer.cancel': 'Popoverê bigire · xebatê betalkirin'
    },
    title: 'Kurtkên klavye',
    subtitle: open => `Klik kurtek bike da ku wê nû ve bike · ${open} vê panelê nû ve dike.`,
    search: 'Lêgerîn kurtkên…',
    rebind: 'Nûvekirin',
    reset: 'Reset bo sereke',
    resetAll: 'Reset hemû',
    pressKey: 'Tikîne keyek…',
    conflictWith: label => `Hêjî girêdayî ye bi “${label}”`
  },
  settings: {
    gateway: {
      signOut: 'Derketin',
      authTitle: 'Nasname',
      authSignedInPassword: 'Vê girêdanê navê bikarhêner û şîfre tê bikar anîn. Têketî yî; seansê bi xwe nûve dibe.',
      authSignedInOauth: 'Vê girêdanê OAuth tê bikar anîn. Têketî yî; seansê bi xwe nûve dibe.',
      authNeedsPassword:
        'Vê girêdanê navê bikarhêner û şîfre tê bikar anîn. Têketin bo destûrê danê vê sepanê desktop.',
      tokenTitle: 'Tokena seansê',
      tokenDesc:
        'Tokena seansê dashboardê ku ji bo REST û WebSocket tê bikar anîn. Vê vala bixe da ku tokena tomarkirî bimîne.',
      savedToken: 'tomarkirî',
      pasteSessionToken: 'Tokena seansê binivîse',
      testRemote: 'Dûr test bike',
      saveForRestart: 'Ji bo restartê paşîn tomarkirin',
      saveAndReconnect: 'Tomarkirin û girêdayî nû',
      diagnostics: 'Diagnostîk',
      diagnosticsDesc: 'Desktop.log di rêveberê pelan de nîşan bide — kêmkêş e dema ku girêdan dest pê nake.',
      openLogs: 'Logan veke',
      incompleteTitle: 'Girêdana dûr temam nabe',
      incompleteSignIn: 'URL ya dûr binivîse û têketinê bike berî ku vegere dûr.',
      incompleteToken: 'URL ya dûr û tokena seansê binivîse berî vegere dûr.',
      incompleteSignInTest: 'URL ya dûr binivîse û têketinê bike berî testkirin.',
      incompleteTokenTest: 'URL ya dûr û tokena seansê binivîse berî testkirin.',
      enterUrlFirst: 'Pêşî URL ya dûr binivîse.',
      restartingTitle: 'Girêdana girêdanê nûve dike.',
      savedTitle: 'Mîhengên girêdanê tomarkirî.',
      restartingMessage: 'OpenAmer Desktop bi mîhengên tomarkirî nû girêdayî dibe — shell vekirî tê.',
      savedMessage: 'Ji bo restartê paşîn tomarkirî.',
      reachableTitle: 'Girêdana dûr gihîştin e',
      signedOutTitle: 'Ji hesab derket.',
      signedOutMessage: 'Sesiona dergehê dûr hat paqij kirin.',
      failedLoad: 'Mîhengên dergehê nehatin barkirin.',
      signInFailed: 'Têketin serneket.',
      signOutFailed: 'Derketin serneket.',
      testFailed: 'Testa dergehê dûr serneket.',
      applyFailed: 'Mîhengên dergehê nehatin sepandin.',
      saveFailed: 'Mîhengên dergehê nehatin tomarkirin',
      sshTitle: 'Bi SSH girêbide',
      sshDesc:
        'OpenAmer li ser dûr bi SSH tê destpêkirin û ber bi vê sepanê ve tê tunelkirin — ne hewce ye hûn tiştekî bidin destpêkirin an eşkere bikin. Pêdivî bi gihîştina SSH ya bi kilît a xebatkar a bo mêvandar heye.',
      sshTrustHint:
        'Kilîta mêvandar a yekem ku tê pêşkêşkirin tê pêbawer kirin û tê qefaltin; guhertinên paşê bi awayekî ewle têk diçin.',
      sshHostTitle: 'Mêvandar',
      sshHostDesc: 'user@host, an jî aliasek Mêvandar ji ~/.ssh/config.',
      sshHostPick: 'Mêvandarek hilbijêre…',
      sshHostPickTitle: 'Mêvandar',
      sshHostPickDesc: 'Aliasek Mêvandar ji ~/.ssh/config, an jî Taybet da ku yek binivîsî.',
      sshHostCustom: 'Taybet (bi destan binivîse)…',
      sshUserTitle: 'Bikarhêner',
      sshUserDesc: 'Vala = ~/.ssh/config an jî bikarhênerê te yê niha.',
      sshUserPlaceholder: 'ji ~/.ssh/config',
      sshPortTitle: 'Dergeh',
      sshPortDesc: 'Vala = 22 an dergeha ~/.ssh/config.',
      sshKeyTitle: 'Pelê nasnameyê',
      sshKeyDesc: 'Rêça kilîda taybet. Vala = ssh-agent an ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Rêça OpenAmer (bijarte)',
      sshOpenAmerPathDesc: 'Rêça tevahî ya bernameya openamer a dûr. Vala = vedîtina xweber.',
      sshOpenAmerPathPlaceholder: 'xweber',
      sshTestConnection: 'SSH biceribîne',
      sshConnect: 'Girêde',
      sshButtonsHint: 'Tomarkirin di destpêka din de tê sepandin. Girêdan niha ji nû ve girêdide.',
      sshIncompleteHost: 'Berî girêdanê mêvandarek SSH binivîse.',
      sshErrUnreachable: 'Nikarî bi SSH bigihîjî wê hostê. Host, port û tora xwe kontrol bike.',
      sshErrAuth:
        'Rastandina SSH têk çû. Kilîda xwe têxe ssh-agent (ssh-add) an IdentityFile di ~/.ssh/config de destnîşan bike — OpenAmer ssh bi awayek ne-interaktîf dimeşîne.',
      sshErrHostKey:
        'Kilîda hostê ji girêdana dawî ve GUHERÎYE. Piştrast bike ku ev li bendê ye, paşê ssh-keygen -R <host> bimeşîne û dîsa girêbide.',
      sshErrNotInstalled:
        'OpenAmer li ser hosta dûr nehatiye sazkirin. Li wir saz bike (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) an rêça OpenAmer destnîşan bike.',
      sshErrPlatform:
        'Platforma dûr nayê piştgirîkirin. Moda SSH ya OpenAmer Desktop hostên dûr ên Linux, macOS û Windows piştgirî dike.',
      sshErrTimeout: 'Girêdana SSH bi demê re qediya. Dibe ku host negihîştbar be an di xewê de be.',
      sshErrUpdateRequired: 'Berî ku bi Desktop SSH girêbidî, OpenAmer li ser hosta dûr nûve bike.',
      sshErrUnknown: 'Girêdana SSH têk çû.',
      loading: 'Mîhenên dergehê têne barkirin...',
      unavailableTitle: 'Mîhenên dergehê ne berdest in',
      unavailableDesc: 'Pira IPC ya sermaseyê mîhenên dergehê eşkere nake.',
      title: 'Girêdana Dergehê',
      envOverride: 'serdestiya env',
      intro:
        'OpenAmer Desktop bi xwerû dergehê xwe yê herêmî dest pê dike. Dema ku tu bixwazî ev sepan paşperdeya OpenAmer ya berê dimeşe li ser makîneyek din an li paş proxyeke ewledar kontrol bike, dergehê dûr bikar bîne. Profîlekê li jêr hilbijêre da ku mêvandarê wê yê dûr ê xwe bistîne.',
      appliesTo: 'Ji bo',
      allProfiles: 'Hemû profîl',
      defaultConnection: 'Girêdana xwerû ji bo her profîlê ku serdestiya wê ya xwe tune.',
      envOverrideTitle: 'Guherbarên jîngehê vê danişîna sermaseyê kontrol dikin.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL û OPENAMER_DESKTOP_REMOTE_TOKEN nehêle sazkirî da ku mîhenga tomarkirî ya li jêr bikar bîne.',
      profileConnection: profile =>
        `Pêwendî tenê di demekê de hatiye bikaranîn ka “${profile}” profilî aktif be. Hêlbîjêre Bikarî anî geytê sereke ji bo jêbirina wê yê zêdekirî.`,
      modeTitle: 'Moda girêdanê',
      localTitle: 'Dergehê herêmî',
      localDesc: 'Backendek taybet a OpenAmer li localhost dest pê bike. Ev ya standard e û bê înternetê dixebite.',
      inheritTitle: 'Dergehê standard bikar bîne',
      inheritDesc: 'Destwerdana vê profîlê rake û girêdana standard bikar bîne.',
      remoteTitle: 'Dergehê dûr',
      remoteDesc: 'Vê qalikê sermaseyê bi backendeke dûr a OpenAmer ve girêde.',
      remoteAuthHint:
        'Dergehên mêvandar OAuth an navê bikarhêner û şîfreyê bikar tînin; yên xwe-mêvandar dikarin tokena danişînê bikar bînin.',
      cloudTitle: 'Ewra OpenAmer',
      cloudDesc: 'Carekê bikeve OpenAmer Cloud û ji ajanên hesabê xwe hilbijêre — hewce nake URLê bizeliqîne.',
      cloudSignInTitle: 'Ewra OpenAmer',
      cloudSignIn: 'Têketin bo OpenAmer Cloud',
      cloudSignedIn: 'Têketî bo OpenAmer Cloud',
      cloudNeedsSignIn: 'Têketin bo OpenAmer Cloud da ku agentên li hesabê te bibînî.',
      cloudSignedInDesc: 'Têketî yî. Ji binê agenta hilbijêre; seansê bi xwe tê nûvekirin.',
      cloudAgentsTitle: 'Agentên te',
      cloudOrgPickerTitle: 'Organîzasyonê hilbijêre',
      cloudOrgSelect: 'Hilbijêre',
      cloudOrgChange: 'Organîzasyon biguherîne',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Agentên te tê barkirin…',
      cloudNoAgents: {
        before: 'Agent tune li hesabê te. Yek çêke di ',
        linkText: 'Portalê OpenAmer',
        after: ' , paşê nûve bike.'
      },
      cloudRefresh: 'Nûve bike',
      cloudConnect: 'Girêdayî',
      cloudConnecting: 'Girêdayî…',
      cloudDiscoverFailed: 'Nekaribû agentên OpenAmer Cloud-ê te barkirin',
      cloudConnectFailed: 'Nekaribû bi vê agentê girêdayî bibe',
      cloudSignInFailed: 'Têketina OpenAmer Cloud serneket',
      cloudSignedOutTitle: 'Têketinê ji OpenAmer Cloud derket',
      cloudSignedOutMessage: 'Seansa OpenAmer Cloud hat paqij kirin.',
      cloudConnectedTitle: 'Girêdayî',
      cloudConnectedPill: 'Girêdayî',
      cloudConnectedTo: name => `Girêdayî bû ser ${name}.`,
      cloudAgentProvisioning: 'Pêşkêşkirin…',
      cloudStatusLabel: status => `Rewş: ${status}`,
      remoteUrlTitle: 'URL ya dûr',
      remoteUrlDesc: 'URL ya bingehîn bo backendê dashboardê dûr. Prefîxên rêjeya piştgirî dikin, mînak /openamer.',
      probing: 'Çawa girêdana vê girêdanê tê nas kirinê kontrol dike…',
      probeError:
        'Nekaribû vê girêdanê bigere. URL kontrol bike — rêbaza nasnameyê dê diyar bibe dema ku bersivê dide.',
      signedIn: 'Têketî',
      signIn: 'Têketin',
      signInWith: provider => `Têketin bi ${provider}`,
      authNeedsOauth: provider =>
        `Vê girêdanê OAuth tê bikar anîn. Têketin bi ${provider} bo destûrê danê vê sepanê desktop.`,
      existingToken: value => `Tokena heyî ${value}`,
      connectedTo: (baseUrl, version) => `Têkildarî bi ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Gihîştî: ${host} (${platform}) — OpenAmer hat dîtin`
    },
    keys: {
      loading: 'Kilîdên API û agahiyên têketinê têne barkirin...',
      failedLoad: 'Kilîdên API nehatin barkirin.',
      empty: 'Di vê kategoriyê de hîn tiştek nehatiye mîhengkirin.'
    },
    mcp: {
      loading: 'Serverên MCP têne barkirin...',
      failedLoad: 'Sazkariya MCP nehat barkirin',
      nameRequiredTitle: 'Nav pêwîst e',
      nameRequiredMessage: 'Kilîla sazkariyê bide vê servera MCP.',
      objectRequired: 'Sazkariya serverê divê objeyeke JSON be',
      invalidJson: 'MCP JSON nederbasdar e',
      saveFailed: 'Tomarkirin serneket',
      removeFailed: 'Rakirin serneket',
      gatewayUnavailableTitle: 'Dergeh berdest nîne',
      gatewayUnavailableMessage: 'Beriya ji nû ve barkirina MCP, dergehê dîsa girêde.',
      reloadedTitle: 'Amûrên MCP ji nû ve hatin barkirin',
      reloadedMessage: 'Şemayên amûrên nû ji bo dorên nû têne sepandin.',
      reloadFailed: 'Ji nû ve barkirina MCP serneket',
      savedTitle: 'Servera MCP hate tomarkirin',
      savedMessage: name => `${name} piştî barkirina nû ya MCP tê sepandin.`,
      newServer: 'Servera nû',
      reload: 'MCP ji nû ve bar bike',
      reloading: 'Ji nû ve tê barkirin...',
      emptyTitle: 'Serverên MCP tune',
      emptyDesc: 'Ji bo nîşandana amûrên MCP serverek stdio an HTTP zêde bike.',
      disabled: 'neçalak',
      editServer: 'Serverê biguherîne',
      name: 'Nav',
      serverJson: "JSON'a serverê",
      remove: 'Rake',
      saveServer: 'Serverê tomar bike',
      test: 'Girêdanê biceribîne',
      testing: 'Tê ceribandin...',
      testOk: count => `Girêdayî ye — ${count} amûr${count === 1 ? '' : 's'} berdest in`,
      testFailed: 'Girêdan bi ser neket',
      enableServer: name => `${name} çalak bike`,
      disableServer: name => `${name} neçalak bike`,
      serverEnabled: name => `${name} çalak e — ji bo danişînên nû derbasdar e.`,
      serverDisabled: name => `${name} neçalak e — ji bo danişînên nû derbas dibe.`,
      toggleFailed: name => `Guhertina rewşa ${name} bi ser neket`,
      tabServers: 'Pêşkêşkar',
      tabCatalog: 'Katalog',
      catalogLoading: 'Kataloga MCP tê barkirin...',
      catalogLoadFailed: 'Barkirina kataloga MCP bi ser neket',
      catalogEmpty: 'Di katalogê de ti tomar tune ne.',
      catalogInstalled: 'Hatiye sazkirin',
      catalogEnabled: 'Çalak',
      catalogNeedsInstall: 'Pêdivî bi avakirinê heye',
      catalogInstall: 'Saz bike',
      catalogInstalling: 'Tê sazkirin...',
      catalogInstallStarted: name => `${name} tê sazkirin... piştî qedandinê di danişînên nû de derbasdar dibe.`,
      catalogInstallFailed: name => `Sazkirina ${name} bi ser neket`,
      catalogEnvPrompt: name => `${name} agahiyên têketinê dixwaze`,
      catalogEnvRequired: 'Berî sazkirinê nirxên pêwîst dagirin.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} çalak e`,
      statusConnecting: 'Tê girêdan…',
      statusNeedsAuth: 'Piştrastkirina nasnameyê pêwîst e',
      statusError: 'Çewtî',
      statusOff: 'Neçalak',
      allServers: 'Hemû pêşkêşkar',
      authenticatedTitle: 'Nasname hat piştrastkirin',
      authenticatedMessage: (server, count) => `${server}: ${count} amûr`,
      waitingForBrowser: 'Li benda gerokê ye…',
      authenticate: 'Nasnameyê piştrast bike',
      unsavedConnect: 'Nehatiye tomarkirin — ji bo girêdanê mcp.json tomar bike.',
      enableTool: tool => `${tool} çalak bike`,
      disableTool: tool => `${tool} neçalak bike`,
      noOutput: 'Hê derketin tune ye.'
    },
    config: {
      none: 'Tiştek nîne',
      noneParen: '(tiştek nîne)',
      builtinOnly: 'Tenê hundirîn',
      notSet: 'Nehatiye saz kirin',
      commaSeparated: 'nirxên bi komayê veqetandî',
      loading: 'Veavakirina OpenAmer tê barkirin...',
      emptyTitle: 'Tiştek ji bo veavakirinê tune',
      emptyDesc: 'Di vê beşê de mîhenên guherbar tune.',
      failedLoad: 'Barkirina mîhengan bi ser neket',
      autosaveFailed: 'Tomarkirina xweber bi ser neket',
      imported: 'Veavakirin hat îtxal kirin',
      invalidJson: 'JSON ya veavakirinê nederbasdar e',
      keepAwakeTitle: 'Komputerê hişyar bihêle',
      keepAwakeDesc:
        'Vê makînê nehêle bikeve xewê da ku xebitên dirêj an şevê berdewam bikin. Dîmend dîsa jî dikare tarî bibe.'
    },
    credentials: {
      pasteKey: 'Mifteyê bizeliqîne',
      optional: 'Vebijarkî',
      enterValueFirst: 'Pêşî nirxekê binivîse.',
      couldNotSave: 'Nasname nehat tomarkirin.',
      remove: 'Rake',
      getKey: 'Mifteyekê bistîne',
      saving: 'Tê tomarkirin',
      pasteLabelKey: label => `Lêzêde kirin ${label} kilîd`
    },
    envActions: {
      credentialActions: 'Kiryarên nasnameyê',
      manageInKeys: 'Di Mifteyên API de birêve bibe',
      docs: 'Belge',
      hideValue: 'Nirxê veşêre',
      revealValue: 'Nirxê nîşan bide',
      replace: 'Biguherîne',
      set: 'Saz bike',
      clear: 'Paqij bike',
      actionsFor: label => `Aksiyonan ji bo ${label}`
    },
    providers: {
      disconnectInTerminal: 'Qutkirin (fermana rakirinê di terminalê de dimeşîne)',
      removedTitle: 'Hesab hat rakirin',
      noProviderKeys: 'Mifteyên API yên pêşkêşkeran tune ne.',
      searchKeys: 'Li pêşkêşkeran bigere…',
      noKeysMatch: 'Çu pêşkêşker li gor lêgerîna te nîne.',
      localEndpoint: {
        title: 'Xala sepanê ya herêmî / taybet',
        description: 'OpenAmer berê xwe bide her xala sepanê ya li gor OpenAI (Zyphra, vLLM, llama.cpp, Ollama, hwd).'
      },
      loading: 'Pêşkêşker têne barkirin...',
      connectAccount: 'Hesabekê girêbide',
      haveApiKey: 'Li şûna wê mifteyeke API heye?',
      intro:
        'Bi abonetiya xwe têkeve — ne hewce ye ku mifteyeke API kopî bikî. OpenAmer têketina bi gerokê ji bo te, li vir di sepanê de pêk tîne.',
      connected: 'Girêdayî',
      collapse: 'Biçûk bike',
      connectAnother: 'Pêşkêşkarekî din girêbide',
      otherProviders: 'Pêşkêşkarên din',
      disconnect: 'Girêdanê qut bike',
      removeConfirm: provider => `${provider} jê bibe?`,
      removeExternalGeneric: provider => `${provider} bi CLI ya xwe tê birêvebirin — wê li wir jê bibe.`,
      removeKeyManaged: provider => `${provider} bi mifteya API hatiye mîhengkirin. Wê ji Mifteyên API jê bibe.`,
      removeTerminalConfirm: (provider, command) =>
        `Girêdana ${provider} qut bike? Ev "${command}" di termînalê de dimeşîne da ku agahiya nasnameyê paqij bike.`,
      removeTerminalRunning: provider => `Qutkirina girêdana ${provider} di termînalê de tê meşandin…`,
      removedMessage: provider => `${provider} hat jêbirin.`,
      failedRemove: provider => `${provider} nehat jêbirin`
    },
    sessions: {
      loading: 'Seansên arşîvkirî têne barkirin…',
      archivedTitle: 'Seansên arşîvkirî',
      emptyArchivedTitle: 'Tiştek nehatiye arşîvkirin',
      emptyArchivedDesc: 'Sohbetekê arşîv bike da ku li vir veşêre.',
      unarchive: 'Ji arşîvê derxe',
      deletePermanently: 'Bi temamî jê bibe',
      restored: 'Hat vegerandin',
      autoArchiveTitle: 'Sohbetên kevn bixweber arşîv bike',
      autoArchiveDesc:
        'Sohbetên ku demeke dirêj dest pê nekirine bixweber arşîv bike. Sohbetên hatine sabitkirin qet nayên arşîvkirin, û tiştek nayê jêbirin — sohbetên arşîvkirî tenê têne vir.',
      autoArchiveDaysLabel: 'Arşîv bike piştî',
      autoArchiveDaysUnit: 'rojên bêçalakiyê',
      autoArchiveFailed: 'Arşîva xweber nehat nûvekirin',
      defaultDirTitle: 'Peldanka projeyê ya standard',
      defaultDirDesc:
        'Seansên nû di vê peldankê de dest pê dikin heya ku tu yekî din hilbijêrî. Ji bo bikaranîna peldanka malê wê vala bihêle.',
      change: 'Biguhêre',
      choose: 'Hilbijêre',
      clear: 'Paqij bike',
      notSet: 'Saz nebûye',
      failedLoad: 'Seansên arşîvkirî nehatin barkirin',
      unarchiveFailed: 'Ji arşîvê derxistin bi ser neket',
      deleteFailed: 'Jêbirin bi ser neket',
      updateDirFailed: 'Peldanka standard nehat nûvekirin',
      clearDirFailed: 'Peldanka standard nehat paqijkirin',
      archivedIntro:
        'Sohbetên arşîvkirî ji kêleka aliyê têne veşartin lê hemû peyamên xwe diparêzin. Ji bo arşîvkirinê Ctrl/⌘-click li sohbetekê di kêleka aliyê de bike.',
      defaultDirUpdated:
        'Peldanka projeyê ya standard hat nûvekirin — ji bo bandor bike sohbeteke nû dest pê bike (Ctrl/⌘+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" bi awayekî mayînde jê bibe? Ev nayê vegerandin.`,
      defaultsTo: label => `Nirxa berdest ${label} e.`
    },
    toolsets: {
      loadingConfig: 'Sazkarî tê barkirin',
      savedTitle: 'Nasname hat tomarkirin',
      removedTitle: 'Nasname hat rakirin',
      set: 'Saz bike',
      notSet: 'Saz nebûye',
      selectedTitle: 'Pêşkêşker hat hilbijartin',
      failedLoad: 'Sazkariya amûrê nehat barkirin',
      savedMessage: key => `${key} hat nûkirin.`,
      removedMessage: key => `${key} hat rakirin.`,
      failedSave: key => `Tomarkirina ${key} bi ser neket`,
      failedRemove: key => `Rakirina ${key} bi ser neket`,
      failedReveal: key => `Nîşandana ${key} bi ser neket`,
      removeConfirm: key => `${key} ji .env were rakirin?`,
      selectedMessage: provider => `${provider} niha çalak e.`,
      failedSelect: provider => `Hilbijartina ${provider} bi ser neket`,
      noProviderOptions:
        'Ev koma amûran vebijarkên dabînkeran tune ye — wê çalak bike û ew bi sazkirina te ya heyî re dixebite.',
      noProviders: 'Niha ji bo vê koma amûran tu dabînker tune ne.',
      ready: 'Amade',
      needsSignIn: 'Têketin pêwîst e',
      needsSetup: 'Sazkirin pêwîst e',
      openamerIncluded: 'Bi abonetiyeke OpenAmer re tê — ji bo çalakkirinê têkevin Portala OpenAmer.',
      openamerAuthNeededTitle: 'Têkevin Portala OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} hat tomarkirin, lê heta ku hûn nekevin Portala OpenAmer dê çalak nebe.`,
      openamerAuthSignIn: 'Têkevin',
      openamerAuthDoneTitle: 'Portala OpenAmer girêdayî ye',
      openamerAuthDoneMessage: 'Xizmetên paşperdeyê yên abonetiya we niha çalak in.',
      openamerAuthFailed: 'Têketina Portala OpenAmer temam nebû',
      noApiKeyRequired: 'Mifteya API ne hewce ye.',
      postSetupHint: step =>
        `Ev xizmeta paşperdeyê sazkirineke yekcarî dixwaze (${step}). Li ser vê makîneyê dixebite — dibe ku çend deqîqe bidome.`,
      postSetupInstalledHint: 'Hat sazkirin. Tenê heke tiştek nexebite sazkirinê dîsa bimeşînin.',
      postSetupRun: 'Sazkirinê bimeşînin',
      postSetupRerun: 'Sazkirinê dîsa bimeşînin',
      postSetupInstalled: 'Hatiye sazkirin',
      postSetupRunning: 'Tê sazkirin…',
      postSetupStarting: 'Dest pê dike…',
      postSetupCompleteTitle: 'Sazkirin qediya',
      postSetupCompleteMessage: step => `${step} hat sazkirin.`,
      postSetupErrorTitle: 'Sazkirin bi çewtiyan qediya',
      postSetupErrorMessage: step => `Tomara ${step} kontrol bike.`,
      postSetupFailed: step => `Sazkirina ${step} nehat meşandin`,
      webSearchActive: backend => `Lêgerîn: ${backend}`,
      webExtractActive: backend => `Derxistin: ${backend}`,
      webCapabilityUnset: 'nehatiye diyarkirin',
      webUseForSearch: 'Ji bo lêgerînê bi kar bîne',
      webUseForExtract: 'Ji bo derxistinê bi kar bîne',
      webUsedForSearch: 'Motora lêgerînê',
      webUsedForExtract: 'Motora derxistinê',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} niha ${capability} ya webê pêk tîne.`,
      failedSelectCapability: provider => `Sazkirina ${provider} bi ser neket`,
      loadingModels: 'Kataloga modelan tê barkirin...',
      modelSectionTitle: 'Cure',
      modelCount: count => `${count} cure${count === 1 ? '' : 's'}`,
      modelInUse: 'Tê bikaranîn',
      modelDefault: 'jixweber',
      modelInactiveHint: 'Ji bo guhertina modela wê, pêşî vê motorê hilbijêre.',
      modelSelectedTitle: 'Model hat hilbijartin',
      modelSelectedMessage: model => `${model} ji bo danişînên nû derbasdar e.`,
      failedSelectModel: model => `Hilbijartina ${model} bi ser neket`,
      terminalBackend: {
        sectionTitle: 'Motora darvekirinê',
        loading: 'Motorên darvekirinê tên kontrolkirin…',
        failedLoad: 'Motorên termînalê nehatin barkirin',
        ready: 'Amade',
        needsSetup: 'Pêdivî bi sazkirinê heye',
        unavailable: 'Ne berdest e',
        inUse: 'Di kar de',
        selectedTitle: 'Motor hat hilbijartin',
        selectedMessage: backend =>
          `Fermanên termînalê êdî bi ${backend} tên darvekirin. Ji bo danişînên nû derbasdar e.`,
        failedSelect: backend => `Hilbijartina ${backend} bi ser neket`,
        needsSetupHint: 'Tu dikarî niha vê paşendê hilbijêrî — heta sazkirin temam nebe, ferman dê têk biçin.'
      }
    },
    closeSettings: 'Mîhengên bigire',
    exportConfig: 'Konfigûrasyona export bike',
    importConfig: 'Konfigûrasyona import bike',
    resetToDefaults: 'Vegere standardan',
    resetConfirm: 'Hemû mîhengên vegere standardên OpenAmer?',
    exportFailed: 'Export serneket',
    resetFailed: 'Reset serneket',
    nav: {
      providers: 'Pêşkêşker',
      providerAccounts: 'Hesab',
      providerApiKeys: 'Mifteyên API',
      providerCustomEndpoints: 'Endpoyntên taybet',
      gateway: 'Dergeh',
      apiKeys: 'Amûr û Mifte',
      keybinds: 'Kîloyên kîloyê',
      keysTools: 'Amûr',
      keysSettings: 'Mîheng',
      mcp: 'MCP',
      archivedChats: 'Peyamên arşîvkirî',
      about: 'Derbarê',
      billing: 'Bîlîng',
      notifications: 'Agahdarî',
      plugins: "Plugin'ên",
      groups: {
        chat: 'Axaftin & bersiv',
        connect: 'Gihîştin & kilîl',
        behavior: 'Rewiş',
        surface: 'Navrû',
        system: 'Sîstem'
      },
      appearanceViews: {
        display: 'Pêşandan',
        language: 'Ziman',
        pet: 'Heval',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modela sereke',
        fallback: 'Modelên cîgir',
        auxiliary: 'Modelên alîkar',
        subagents: 'Binkarger',
        moa: 'Têkelîya Ajanan'
      }
    },
    plugins: {
      title: "Plugin'ên desktop",
      blurb:
        'Extensiyên UI yên ku di vê sepanê de hatine barkirin — bi tevahî bi buildê re têne girtin, an jî di pelê desktop-plugins de hatine danîn (di nav de yên ku OpenAmer nivîs dike). Çalakî kirina wan pluginê di serdema xwe de dibe û di destpêkên nû de jî tê xilas kirin.',
      count: n => `${n} sazkirî`,
      openFolder: "Pelê plugin'ên vekin",
      rescan: 'Dîsa scan bike',
      reveal: 'Di rêveberê pelan de nîşan bidin',
      enable: 'Çalak bike',
      disable: 'Çalak nebe',
      failed: 'serneket',
      empty: "Plugin'ên desktop hîn têne saz kirin.",
      kinds: {
        bundled: 'bi tevahî',
        disk: 'li ser dîskê',
        runtime: 'demê xebitandinê'
      },
      manage: "Plugin'ên agentê rêvebirin"
    },
    notifications: {
      title: 'Agahdarî',
      intro:
        'Agahdariyên xwecî yên sermaseyê, ji agahdariyên nav-sepanê cuda ne. Ev li ser cîhazê ne — her komputer mîhengên xwe diparêze.',
      enableAll: 'Agahdariyan çalak bike',
      enableAllDesc: 'Guhêrbarê sereke. Vê bigire da ku hemû agahdariyên jêrîn bêdeng bibin.',
      focusedHint: 'Hişyariyên qedandinê tenê gava OpenAmer li paşmayê ye tên xebitandin.',
      kinds: {
        approval: {
          label: 'Pejirandin pêwîst e',
          description: 'Fermanek li benda pejirandin an redkirina we ye.'
        },
        input: {
          label: 'Têketin pêwîst e',
          description: 'OpenAmer pirsek kir an jî pêdivî bi şîfreyek an nihêniyek heye.'
        },
        turnDone: {
          label: 'Bersiv amade ye',
          description: 'Doranek qediya dema OpenAmer li paşmayê bû.'
        },
        turnError: {
          label: 'Doran bi ser neket',
          description: 'Doran bi xeletiyek qediya.'
        },
        backgroundDone: {
          label: 'Karê paşmayê qediya',
          description: 'Fermanek termînalê ya paşmayê qediya.'
        },
        credits: {
          label: 'Hişyariyên krediyê',
          description: 'Gihîştina krediyê hate sekinandin an jî hate vegerandin.'
        }
      },
      test: 'Agahdariya testê bişîne',
      testTitle: 'OpenAmer',
      testBody: 'Agahdarî dixebitin.',
      testSent:
        'Test hate şandin. Ger tiştek xuya nebe, destûrên agahdariya pergala xwe û Focus/Do Not Disturb kontrol bike.',
      testUnsupported: 'Ev pergal agahdariyên xwecihî piştgirî nake.',
      completionSoundTitle: 'Dengê Qedandinê',
      completionSoundDesc: 'Dema dora ajanê bi dawî dibe tê lêdan. Pêşdanekê hilbijêre û li vir pêşdîtin bike.',
      completionSoundPreview: 'Pêşdîtin'
    },
    sections: {
      model: 'Cure',
      chat: 'Gotûbêj',
      appearance: 'Xuyabûn',
      workspace: 'Cihê xebatê',
      safety: 'Ewlehî',
      memory: 'Bîr & Çarçove',
      voice: 'Deng',
      advanced: 'Pêşkeftî'
    },
    searchPlaceholder: {
      about: 'Derbarê OpenAmer Desktop',
      config: 'Lêgerîna mîhengan...',
      gateway: 'Girêdana gateway...',
      keys: 'Lêgerîna kilîdên API...',
      mcp: 'Lêgerîna serverên MCP...',
      sessions: 'Lêgerîna danişînên arşîvkirî...'
    },
    modeOptions: {
      light: {
        label: 'Ronî',
        description: 'Rûberên ronî yên sermaseyê'
      },
      dark: {
        label: 'Tarî',
        description: 'Qada xebatê ya kêm-birq'
      },
      system: {
        label: 'Pergal',
        description: 'Xuyabûna pergalê bişopîne'
      }
    },
    appearance: {
      title: 'Xuyabûn',
      intro:
        'Ev tercîhên xuyabûnê tenê ji bo sermaseyê ne. Mod ronahiyê kontrol dike; tema paleta rengan û stîla rûberê sohbetê kontrol dike.',
      colorMode: 'Moda Rengan',
      colorModeDesc: 'Modeyek sabît hilbijêre an bihêle OpenAmer mîhenga pergalê te bişopîne.',
      toolViewTitle: 'Nîşandana Banga Amûran',
      toolViewDesc: 'Berhem daneyên xam ên amûrê vedişêre; Teknîkî têketin/derketina tevahî nîşan dide.',
      uiScaleTitle: 'Pîvana UI',
      uiScaleDesc: (percent: number) =>
        `Mezinahiya nivîs û kontrolan li ser tevahiya sepanê diguherîne. Cmd/Ctrl bi +, - û 0 jî dixebite. Niha: ${percent}%.`,
      translucencyTitle: 'Nîvzelaliya Pacemê',
      translucencyDesc: 'Desktopa xwe di tevahiya pacemê de bibîne. Tenê macOS û Windows.',
      backdropTitle: 'Paşrûya Gotûbêjê',
      backdropDesc: 'Wêneya peykerê ya lawaz li paş gotûbêjê.',
      embedsTitle: 'Pêvekên Navrêzê',
      embedsDesc:
        'Pêşdîtinên dewlemend ji malperên aliyê sêyem têne barkirin (YouTube, X, …). Bipirse heta tu destûrê bidî her yekê cîhgirekê nîşan dide; Her dem bi xweber bar dike; Girtî girêdanên sade dihêle.',
      embedsAsk: 'Bipirse',
      embedsAlways: 'Her dem',
      embedsOff: 'Girtî',
      embedsReset: (count: number) => `Vegerîne ${count} destûrdayî ${count === 1 ? 'service' : 'services'}`,
      product: 'Berhem',
      productDesc: 'Çalakiya amûran a mirov-dost bi kurteyên kurt.',
      technical: 'Teknîkî',
      technicalDesc: 'Argûman û encamên xav ên amûran û hûrguliyên asta nizm tê de bin.',
      themeTitle: 'Tema',
      themeDesc: 'Tenê paletên sermaseyê. Moda hilbijartî li ser tê sepandin.',
      themeProfileNote: profile => `Ji bo profîla ${profile} hat tomarkirin — her profîl temaya xwe diparêze.`,
      installTitle: 'Ji VS Code saz bike',
      installDesc:
        'Nasnameya pêveka Marketplace (mînak dracula-theme.theme-dracula) biavêje da ku temaya wê ya rengan bibe paleta sermaseyê.',
      installPlaceholder: 'weşanger.pêvek',
      installButton: 'Saz bike',
      installing: 'Tê sazkirin…',
      installError: 'Ew tema nehat sazkirin.',
      installed: name => `“${name}” hat sazkirin.`,
      removeTheme: 'Temayê rake',
      importedBadge: 'Hat împortkirin',
      pet: {
        title: 'Heywan',
        intro:
          'Maskoteka anîmasyon a petdex bipejirîne ku li ser sepanê dilewite û bertek nîşanî tiştê ku OpenAmer dike dide — dema amûr têne xebitandin dimeşe, bi serkeftinê şahiyê dike, û di xeletiyan de mirûz dibe.',
        restartHint:
          'Heywan hewceyê ji nû ve destpêkirineke bilez in — sepana dimeşe berî ku ev taybetmendî were zêdekirin dest pê kiriye. OpenAmer bigire û ji nû ve veke, paşê vegere vir.',
        on: 'Vekirî',
        off: 'Girtî',
        scaleTitle: 'Mezinahî',
        scaleDesc: 'Mezinahiya maskota herikbar biguherîne. Yekser li her derê tê sepandin.',
        roamTitle: 'Bigere',
        roamDesc: 'Destûr bide heywanê ku dema bêkar e bi xwe li pencereyê bigere.',
        chooseTitle: 'Heywanek hilbijêre',
        chooseDesc: 'Hilbijartina yekê wê saz bike (heke pêwîst be) û wê çalak bike.',
        searchPlaceholder: 'Heywanan bigere…',
        unreachable: 'Nikarî bigihîje galeriya petdex. Têkiliya xwe kontrol bike û vê rûpelê dîsa veke.',
        noMatch: query => `Ti heywan bi "${query}" re li hev nayên.`,
        installedTag: 'sazkirî',
        generatedTag: 'Çêkirî',
        countCapped: (cap, total) => `Nîşandana ${cap} ji ${total} — ji bo tengkirinê binivîse.`,
        count: n => `${n} heywan${n === 1 ? '' : 's'}.`,
        uninstall: name => `Rakirina ${name}`,
        delete: name => `${name} jê bibe`,
        deleteTitle: name => `${name} jê bibe?`,
        deleteBody: 'Ev heywan bi temamî tê jêbirin — nikare dîsa were sazkirin.',
        deleteConfirm: 'Jêbibe',
        rename: name => `Nawê nû kirin ${name}`,
        renameTitle: 'Nawê pît guhertin',
        renamePlaceholder: 'Nawê pîta xwe binivîse',
        renameSave: 'Tomar kirin',
        exportPet: name => `Vegerin ${name}`,
        adoptFailed: slug => `Nehatî ${slug} qebûl kirin`,
        uninstallFailed: slug => `Nehatî ${slug} labirin`,
        renameFailed: slug => `Nehatî nawê ${slug} guhertin`,
        exportFailed: slug => `Nehatî ${slug} vegerin`,
        noneAvailable: 'Pîtîyek tune ye ku niha bikeve kar.',
        turnOnFailed: 'Nehatî pîta bikeve kar.',
        turnOffFailed: 'Nehatî pîta raweste.'
      },
      themeDescriptions: {
        cyberpunk: 'Keskê neon li ser reş — termînala matrîksê',
        ember: 'Sorê germ û bronz — atmosfera kargehê',
        midnight: 'Şîn-morê kûr bi aksanên sar',
        mono: 'Rengên gewr ên paqij — sade û fokusdar',
        openamer: 'Bêalîyên camê bi devokên şîn ên OpenAmer',
        'openamer-2026': 'Gewrên bêalî, çalakiyên nêzî reş, berhevkara pill — standarda 2026',
        slate: 'Şîna şêlî ya sar — temaya pêşdebir a baldar',
        'openamer-2027': 'Kanvasa kaxezê ya qatqat, tarîtiya obsîdyanê, yek sînyala şîn — standarda 2027'
      },
      themeSearchPlaceholder: 'Li temayên xwe an VS Code Marketplace bigere…',
      themeMarketplaceTag: 'Ji VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Sermaseyê',
      version: value => `Veşan ${value}`,
      versionUnavailable: 'Veşan tune ye',
      updates: 'Nûveşan',
      checkNow: 'Niha kontrol bikin',
      checking: 'Kontrol dikim…',
      seeWhatsNew: 'Bibîne çi nû ye',
      updateNow: 'Niha nû bike',
      releaseNotes: 'Notên ragihandinê',
      onLatest: 'Tu li veşana nûvehatî ye.',
      installing: 'Yek nûveşan niha diyar dikare.',
      cantUpdate: 'Ev avakirin nekarî xwe berve nû bike ji nav app de.',
      cantReach: 'Em nehatî serwera nûveşan bigerin.',
      tapCheck: 'Li "Kontrol niha" dikûşî ku nûveşan bibînî.',
      updateReady: count => `Yek nûveşan amade ye (guhertin ${count} ${count === 1 ? '' : 's'} hate kuştin).`,
      lastChecked: age => `Dawî kontrol ${age}`,
      justNowSuffix: ' · lê niha',
      automaticUpdates: 'Nûveşanên xwekar',
      automaticUpdatesDesc: 'OpenAmer xwekar di paşde de nûveşan kontrol dike û ba wer dide ka yek amade be.',
      branchCommit: (branch, commit) => `Şax ${branch} · Tomarkirin ${commit}`,
      never: 'hergiz',
      justNow: 'lê niha',
      minAgo: count => `${count} xulêk berê`,
      hoursAgo: count => `${count} saat berê`,
      daysAgo: count => `${count} roj berê`
    },
    model: {
      loading: 'Mîhengên modelê tên barkirin...',
      appliesDesc:
        'Ji bo danişînên nû derbasdar e. Ji bo guhartina modela axaftina çalak, hilbijêrê modelê yê di qutiya nivîsandinê de bi kar bîne.',
      provider: 'Pêşkêşker',
      model: 'Cure',
      applying: 'Tê sepandin...',
      defaultsLabel: 'Mîhengên standard',
      reasoning: 'Ramandin',
      reasoningOff: 'Neçalak',
      defaultsFailed: 'Tomarkirina mîhengên standard ên modelê bi ser neket',
      auxiliaryTitle: 'Modelên alîkar',
      resetAllToMain: 'Hemûyan vegerîne modela sereke',
      auxiliaryDesc:
        'Karên alîkar wekî standard bi modela sereke tên meşandin. Ji bo guherandinê, modelek taybet ji karekî re destnîşan bike.',
      setToMain: 'Wekî modela sereke saz bike',
      change: 'Biguherîne',
      autoUseMain: 'bixweber · modela sereke bi kar bîne',
      providerDefault: '(standarda dabînkerê)',
      fallbackAdd: 'Modelek cîgir zêde bike',
      fallbackEmpty: 'Modelên cîgir tune ne — modela standard tê bikaranîn, heta ku bi ser nekeve.',
      notInCatalog: 'di lîsteya modelên vê dabînkerê de tune ye — dibe ku bang li modelekî cîgir werin şandin.',
      tasks: {
        vision: {
          label: 'Dîtin',
          hint: 'Analîza wêneyan'
        },
        web_extract: {
          label: 'Derxistina ji malperê',
          hint: 'Kurteya rûpelê'
        },
        compression: {
          label: 'Pêçandin',
          hint: 'Kurtkirina kontekstê'
        },
        skills_hub: {
          label: 'Navenda jêhatiyan',
          hint: 'Lêgerîna jêhatiyan'
        },
        approval: {
          label: 'Pejirandin',
          hint: 'Pejirandina xweber a jîr'
        },
        mcp: {
          label: 'MCP',
          hint: 'Rêvekirina amûrên MCP'
        },
        title_generation: {
          label: 'Çêkirina sernavê',
          hint: 'Sernavên danişînan'
        },
        curator: {
          label: 'Birêvebirê naverokê',
          hint: 'Nirxandina bikaranîna jêhatîbûnan'
        }
      },
      moaDesc:
        'Pêşdestên navkirî saz bikin ku di bin pêşkêşkarê Mixture of Agents de wek model xuya dibin. Berhevkar modela çalak e - ew her gava xeleka amûran dimeşîne û piraniya lêçûna xebitandinê li pêşkêşkarê wê tê hesibandin.',
      staleAux: (count, names, provider) =>
        `${count} erka alîkar${count === 1 ? '' : 's'} (${names}) hîn jî li ser ${provider} tê meşandin, ne li ser modela te ya sereke.`,
      otherProviders: 'pêşkêşkarên din',
      setDefault: 'Wekî standard saz bike',
      addPreset: 'Pêşdest zêde bike',
      addReference: 'Modela referansê zêde bike',
      aggregator: 'Berhevkar'
    },
    customEndpoints: {
      title: 'Xalên dawî yên taybet',
      delete: 'Xala dawî jêbirin',
      emptyTitle: 'Xalên dawî yên taybet tune',
      emptyDesc: 'Li jêr xaleke dawî ya hevsazî OpenAI zêde bike.',
      providerId: 'Nasnameya dabînker',
      endpointUrl: 'URL ya xala dawî',
      defaultModel: 'Modela seretayî',
      apiKey: 'Kilîla API',
      useForNewChats: 'Ji bo sohbetên nû bikar bîne',
      discover: 'Modelan bibîne',
      newEndpoint: 'Endpointê nû'
    },
    computerUse: {
      checking: 'Kontrolkirina rewşa bikarhêneriya kompîturê…',
      installHint: 'Backendê cua-driver li jêr saz bike da ku ev makîneyê bişopîne.',
      screenRecording: 'Tomarkirina ekranê',
      driverHealth: 'Xweşiya driverê',
      ready: 'Bikarhêneriya kompîturê amade ye. Ji ajanta re daxwaz bike ku sepanekê wergire û li serê xwe bitikîne.'
    },
    uninstall: {
      dangerZone: 'Qada xetere',
      confirm: 'Jêbirina piştrast bike',
      action: 'Jêbirina OpenAmer',
      guiTitle: 'Tenê Jêbirina Chat GUI',
      guiDesc: 'Ev sepanê desktopê jê bibe. Ajanta OpenAmer, konfigûrasyona te, û sohbetan hemû hene.',
      guiConsequence: 'Chat GUI desktopê (ev sepan û daneyên wî)',
      liteTitle: 'Jêbirina GUI + ajanta, daneyên xwe bigire',
      liteDesc: 'Sepanê û ajanta OpenAmer jê bibe, lê konfigûrasyon, sohbetan, û sirrên bo dîsa sazkirinê bigire.',
      liteConsequence: 'Chat GUI û ajanta OpenAmer (konfigûrasyon, sohbetan, û sirrên hene)',
      fullTitle: 'Hemû tişt jê bibe',
      fullDesc:
        'Sepanê, ajanta, û hemû daneyên bikarhênerê jê bibe - konfigûrasyon, sohbetan, karên plan kirin, sirrên, logs.',
      fullConsequence: 'Hemû tişt - Chat GUI, ajanta OpenAmer, û hemû konfigûrasyon, sohbetan, sirrên, û logs'
    },
    billingUi: {
      threshold: 'Sêwra',
      thresholdAria: 'Sêwra xweberê',
      reloadTo: 'Ji nû ve bar bike bo',
      reloadToAria: 'Mîqdara xweberê bar bike bo',
      turnOffQuestion: 'Xweberê bigire?',
      turnOff: 'Vemirîne',
      disable: 'Neçalak bike',
      openVerification: 'Rûpela verastkirinê veke',
      dismiss: 'Bigire',
      waiting: 'Li benda girêdana verastkirinê…',
      verifyToContinue: 'Ji bo berdewamê verast bike',
      openPortal: 'Portala veke',
      currentPlan: 'Plana niha',
      scheduled: 'Plansazkirî',
      downgrade: 'Daxistin',
      backToBilling: 'Vegere fatûreyê',
      plans: 'Plan',
      noPlans: 'Niha tu planên guhertinê tune ne.',
      tryAgain: 'Dîsa biceribîne'
    },
    memoryProvider: {
      loadFailed: error => `Mîhengên dabînkerê bîrê nehatin barkirin: ${error}`,
      retry: 'Dîsa biceribîne',
      loading: 'Mîhengên dabînkerê bîrê tên barkirin...',
      settingsTitle: label => `Mîhengên ${label}`,
      pillSet: label => `${label} sazkirî ye`,
      pillUnset: label => `${label} ne sazkirî ye`,
      fullConfig: 'Mîhenga tevahî…'
    }
  },
  commandCenter: {
    branches: 'Branchlar',
    commands: 'Komutlar',
    commandCenter: 'Merkezi Komut',
    appearance: 'Görünüş',
    settings: 'Ayarlar',
    changeTheme: 'Temeyi değiştir',
    changeColorMode: 'Reng modunu değiştir…',
    pets: {
      title: 'Petler',
      placeholder: 'Petleri ara…',
      loading: 'Petdex galerisi yükleniyor…',
      error: 'Petdex galerisine ulaşılamadı.',
      staleBackend: "OpenAmer'i yeniden başlatarak pet kullanabilirsiniz - arka plan bu özelliği öncesindendir.",
      empty: 'Eşleşen pet yok.',
      turnOff: 'Kapat',
      turnOn: 'Aç',
      installed: 'Kuruldu',
      generatedTag: 'Oluşturuldu',
      adoptFailed: "Bu pet'i edinemediniz.",
      toggleFailed: "Bu pet'i çevirmeniz mümkün değil.",
      noneAvailable: 'Mevcut pet yok - aşağıdan birini seçerek kurun.'
    },
    generatePet: {
      title: 'Pet oluştur',
      placeholder: 'Pet oluşturmak için tanımlayın…',
      promptHint: 'Tanımı yazın, ardından Enter basılı tutarak dört görünüm hazırlayın.',
      readyHint: 'Tanımınızdan dört görünüm hazırlamak için Enter basın.',
      generate: 'Oluştur',
      generating: 'Oluşturuluyor…',
      retry: 'Tekrar deneyin',
      hatch: 'Yumurta',
      spawning: 'Yavru doğuyor…',
      hatching: "Pet'iniz yumurtuyor…",
      hatchingSub: 'Canlandırılıyor…',
      hatched: 'Yumurta çatladı!',
      hatchComposing: 'Birleştiriliyor…',
      hatchSaving: 'Neredeyse hazır…',
      namePlaceholder: "Pet'inizi çağırın",
      staleBackend: "Pets oluşturmak için OpenAmer'i güncelleyin.",
      backgroundHint: 'Bu pencereyi kapatabilirsiniz - OpenAmer tamamlandığında sizi haber verecektir.',
      slowProviderHint: 'Bu birkaç dakika alabilir',
      remixConfirmTitle: 'Bu görünümü remix edilsin mi?',
      hatchRow: (_state, done, total) => `Çarçoveya ${done} ji ${total} tê xêzkirin…`,
      remix: 'Ji nû ve tevlihev bike',
      remixConfirmBody: 'Ev bi vê wekî xala destpêkê komeke nû ya pêşnûmeyan çêdike. Dibe ku çend deqeyan bidome.',
      genericError: 'Çêkirin bi ser neket — dîsa biceribîne an pêşniyarekê hilbijêre.',
      referenceImageTooLarge: 'Wêneya referansê pir mezin e. Wêneyekê di bin 16 MB de bi kar bîne.',
      referenceImageInvalid: 'Ev wêneya referansê nehat xwendin. PNG, JPG, WebP an GIF biceribîne.',
      adopt: 'Bipejirîne',
      startOver: 'Ji nû ve dest pê bike'
    },
    sectionEntries: {
      usage: {
        title: 'Panela bikaranînê',
        detail: 'Token, lêçûn û çalakiya jêhatîbûnê'
      },
      sessions: {
        title: 'Panela danişînan',
        detail: 'Danişînan bigere, sabît bike û birêve bibe'
      },
      system: {
        title: 'Panela pergalê',
        detail: 'Rewşa dergehê, tomar, ji nû ve destpêkirin/rojane kirin'
      }
    },
    providerNavigate: 'Navîgasyon',
    providerSessions: 'Danîştin',
    refresh: 'Nûve bike',
    refreshing: 'Nûve dike...',
    noResults: 'Tu encamên lihevhatî nehatin dîtin.',
    pinSession: 'Danîştinê sabit bike',
    unpinSession: 'Danîştinê ji sabitiyê derxe',
    exportSession: 'Danîştinê derxîne',
    deleteSession: 'Danîştinê jê bibe',
    noSessions: 'Hîn tu danîştin tune.',
    gatewayRunning: 'Dergehê peyaman dixebite',
    gatewayStopped: 'Dergehê peyaman sekinî',
    restartGateway: 'Dergehê ji nû ve bide destpêkirin',
    gatewayRestartFailed: 'Restartkirina Gateway bi ser neket.',
    updateOpenAmer: 'OpenAmer nûve bike',
    actionRunning: 'dixebite',
    actionDone: 'qediya',
    actionFailed: 'serneket',
    actionStartedWaiting: 'Çalakî dest pê kir, li benda rewşê...',
    loadingStatus: 'Rewş tê barkirin...',
    recentLogs: 'Tomarên dawî',
    noLogs: 'Hîn tu tomar nehatine barkirin.',
    statSessions: 'Danîşîn',
    statApiCalls: 'Banga API',
    statTokens: 'Tokenên ketin/derketin',
    statCost: 'Mesrefa texmînî',
    loadingUsage: 'Bikaranîn tê barkirin...',
    retry: 'Dîsa biceribîne',
    dailyTokens: 'Tokenên rojane',
    input: 'têketin',
    output: 'derketin',
    noDailyActivity: 'Çalakiyeke rojane tune.',
    topModels: 'Modelên sereke',
    noModelUsage: 'Hîn bikaranîna modelan tune.',
    topSkills: 'Jêhatîyên sereke',
    noSkillActivity: 'Hîn çalakiyeke jêhatîyan tune.',
    logFile: 'Pelê tomarê',
    logLevel: 'Ast',
    close: 'Navenda fermanan bigire',
    paletteTitle: 'Paleta fermanan',
    back: 'Paş',
    searchPlaceholder: 'Danişîn, dîtin û kiryaran bigere',
    goTo: 'Biçe',
    goToSession: 'Biçe danişînê',
    startInBranch: branch => `Axaftina nû li ${branch}`,
    installTheme: {
      title: 'Dirbê saz bike…',
      pageTitle: 'Dirbê saz bike',
      placeholder: 'Di Bazara VS Code de bigere...',
      loading: 'Li Bazarê digere...',
      error: 'Nikare xwe bigihîne Bazarê.',
      empty: 'Dirbên lihevhatî tune ne.',
      install: 'Saz bike',
      installing: 'Tê sazkirin...',
      installed: 'Hatiye sazkirin',
      installs: count => `${count} sazkirin`
    },
    settingsFields: 'Qadên mîhengan',
    mcpServers: 'Rajekarên MCP',
    archivedChats: 'Sohbetên arşîvkirî',
    sections: {
      maintenance: 'Lênêrîn',
      sessions: 'Danişîn',
      system: 'Pergal',
      usage: 'Bikaranîn'
    },
    sectionDescriptions: {
      maintenance: 'Dane yên teşxîsê, kopiyên ewlehiyê, rêveberê naverokê û bîrê',
      sessions: 'Danişînan bigere û birêve bibe',
      system: 'Rewş, tomar û kiryarên pergalê',
      usage: 'Çalakiya token, lêçûn û jêhatîbûnan bi demê re'
    },
    nav: {
      newChat: {
        title: 'Danişîna nû',
        detail: 'Danişîneke nû dest pê bike'
      },
      settings: {
        title: 'Mîheng',
        detail: 'Sermaseya OpenAmer mîheng bike'
      },
      skills: {
        title: 'Şiyan',
        detail: 'Jêhatîbûn, amûr û rajekarên MCP'
      },
      messaging: {
        title: 'Peyamdan',
        detail: 'Telegram, Slack, Discord û yên din saz bike'
      },
      artifacts: {
        title: 'Berhem',
        detail: 'Berhemên çêkirî bibîne'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Danişînên çalak ${count}`,
    days: count => `${count}r`,
    actualCost: cost => `rastîn ${cost}`,
    noUsage: period => `Di ${period} rojên dawî de bikaranîn tune.`,
    actions: count => `${count} kiryar`,
    logSearchPlaceholder: 'Rêzên tomarê parzûn bike...',
    maintenance: {
      runOps: 'Teşxîs',
      doctor: 'Teşxîsê bimeşîne',
      doctorDesc: 'Saxlemiya sazkirinê, mîheng û peydakeran kontrol bike',
      securityAudit: 'Kontrola ewlehiyê',
      securityAuditDesc: 'Mîheng û jêhatîbûnan ji bo mîhengên xeternak bigere',
      backup: 'Yedeçek çêke',
      backupDesc: 'Veavakirin, bîranîn, jêhatîbûn û danişînan di ZIP de kom bike',
      debugShare: 'Parvekirina çewtiyangeriyê',
      debugShareDesc:
        'Raporek bi daneyên hestiyar ên jêbirî + tomaran bar bike, lînkên parvekirinê bistîne (piştî 6 saetan bixweber têne jêbirin)',
      debugShareRunning: 'Rapora çewtiyangeriyê tê barkirin...',
      debugShareLinks: 'Lînkên parvekirinê',
      debugShareFailed: 'Parvekirina çewtiyangeriyê bi ser neket',
      copyLink: 'Lînkê kopî bike',
      linkCopied: 'Lînk hat kopîkirin',
      curator: 'Rêveberê jêhatîbûnan',
      curatorDesc: 'Vekolîna paşperdeyê ku jêhatîbûnên kevn ên ji aliyê ajanê ve hatine afirandin arşîv dike',
      curatorPaused: 'Rawestiyayî',
      curatorActive: 'Çalak',
      curatorDisabled: 'Neçalak',
      curatorLastRun: when => `Dawî car hate xebitandin ${when}`,
      curatorNeverRan: 'Qet nehatiye xebitandin',
      pause: 'Rawestîne',
      resume: 'Berdewam bike',
      runNow: 'Niha bixebitîne',
      memoryData: 'Daneyên bîrê',
      memoryDataDesc: 'Pelên bîrê yên hundirîn ku di her danişînê de tên lêzêdekirin',
      memoryProvider: name => `Dabînkerê çalak: ${name}`,
      builtinMemory: 'hundirîn',
      memoryFile: 'Bîra ajanê (MEMORY.md)',
      userFile: 'Profîla bikarhêner (USER.md)',
      bytes: size => size,
      empty: 'vala',
      resetMemory: 'Bîrê sifir bike',
      resetUser: 'Profîlê sifir bike',
      resetAll: 'Her duyan sifir bike',
      resetConfirm: target => `${target} jê bibe? Ev nayê vegerandin.`,
      resetDone: files => `${files} hat jêbirin.`,
      resetFailed: 'Sifirkirina bîrê bi ser neket',
      actionStarted: name => `${name} dest pê kir — tomar tê şopandin...`,
      actionFailed: name => `${name} dest pê nekir`,
      running: 'Dixebite...',
      viewLog: 'Tomara çalakiyan'
    }
  },
  skills: {
    skillArchivedTitle: 'Huner hat arşîvkirin',
    skillArchivedMessage: 'Bi openamer curator restore ve tê vegerandin.',
    hub: {
      searchPlaceholder: 'Li hûba huneran bigere',
      search: 'Bigere',
      searching: 'Tê gerîn...',
      connectingHubs: 'Tê girêdan bi hûbên huneran re...',
      connectedHubs: 'Hub-ên hatî girêdan:',
      featured: 'Maharetên hilatîn',
      landingHint:
        'Li navendê bigere da ku jêhatîbûnên sazkirinbar ji îndeksa fermî, GitHub û çavkaniyên civakê bibînî.',
      noResults: 'Di navendê de tu jêhatîbûnên lihevhatî nehatin dîtin.',
      installed: 'Sazkirî',
      install: 'Saz bike',
      installing: 'Tê sazkirin...',
      uninstall: 'Rake',
      uninstalling: 'Tê rakirin...',
      updateAll: 'Sazkirî nûve bike',
      updating: 'Tê nûvekirin...',
      preview: 'Pêşdîtin',
      scan: 'Skan bike',
      scanning: 'Tê skankirin...',
      close: 'Bigre',
      files: 'Pel',
      noReadme: 'Ev jêhatîbûn pêşdîtina SKILL.md tune.',
      trust: {
        builtin: 'navxweyî',
        trusted: 'pêbawer',
        community: 'civak'
      },
      verdictSafe: 'Ewle',
      verdictCaution: 'Hişyarî',
      verdictDangerous: 'Xeternak',
      policyAllow: 'Sazkirin destûr e',
      policyAsk: 'Berî sazkirinê binêre',
      policyBlock: 'Sazkirin bi polîtîkayê hatiye astengkirin',
      noFindings: 'Ti encamên ewlehiyê tune.',
      updateStarted: 'Jêhatîbûnên sazkirî têne nûkirin...',
      actionFailed: 'Çalakiya jêhatîbûnê bi ser neket',
      actionLog: 'Tomara çalakiyan',
      loadFailed: 'Navenda jêhatîbûnê nehat barkirin',
      previewFailed: 'Pêşdîtina jêhatîbûnê bi ser neket',
      scanFailed: 'Skankirina ewlehiyê bi ser neket',
      searchFailed: 'Lêgerîna navendê bi ser neket',
      resultCount: (count, ms) => `${count} encam${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Dem qediya: ${sources}`,
      findings: count => `${count} dîtin${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} tê sazkirin...`,
      uninstallStarted: name => `${name} tê rakirin...`
    },
    tabSkills: 'Şiyan',
    tabToolsets: 'Amûr',
    tabHub: 'Li Hub bigere',
    all: 'Hemû',
    searchSkills: 'Li şiyanan bigere...',
    searchToolsets: 'Li amûran bigere...',
    refresh: 'Şiyanan nû bike',
    refreshing: 'Şiyan tên nûkirin',
    loading: 'Şiyanbarî tên barkirin...',
    noSkillsTitle: 'Ti şiyan nehat dîtin',
    noSkillsDesc: 'Lêgerîneke berfirehtir an kategoriyeke din biceribîne.',
    noToolsetsTitle: 'Ti komên amûran nehatin dîtin',
    noToolsetsDesc: 'Lêgerîneke berfirehtir biceribîne.',
    noDescription: 'Ti ravekirin tune.',
    configured: 'Mîhengkirî',
    needsKeys: 'Pêdivî bi kilîtan heye',
    visionModelHint:
      'Dîtin vesazkirina modela alîkar a te bikar tîne — modela ku wêneyan bi kar tîne li wir tê hilbijartin, ne li vir ji bo her dabînker.',
    visionModelLink: 'Modela dîtinê di Mîhengan → Modelan de hilbijêre',
    skillsLoadFailed: 'Barkirina şiyanan serneket',
    toolsetsRefreshFailed: 'Nûkirina komên amûran serneket',
    skillEnabled: 'Şiyan çalak bû',
    skillDisabled: 'Şiyan neçalak bû',
    toolsetEnabled: 'Koma amûran çalak bû',
    toolsetDisabled: 'Koma amûran neçalak bû',
    sortMostUsed: 'Herî bikarhatî',
    sortMostUsedDesc: '↓ Herî bikarhatî',
    sortLeastUsedAsc: '↑ Kêmtirîn bikarhatî',
    enableAll: 'Hemûyan çalak bike',
    disableAll: 'Hemûyan neçalak bike',
    disableUnused: 'Yên bikarnehatî neçalak bike',
    bulkNoChange: 'Ti tişt tune ku were guhertin.',
    provenance: {
      agent: 'Fêrbûyî',
      bundled: 'Navxweyî',
      hub: 'Navend'
    },
    changesApplyNewSessions: 'Guhertin ji danişînên nû re têne sepandin.',
    skillUpdated: 'Şiyan hate nûkirin',
    edit: 'Biguherîne',
    archive: 'Arşîv bike',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} komikên amûran çalak in`,
    configureToolset: label => `${label} saz bike`,
    toggleToolset: label => `Komika amûran a ${label} çalak/neçalak bike`,
    appliesToNewSessions: name => `${name} ji bo danişînên nû derbas dibe.`,
    failedToUpdate: name => `Rojanekirina ${name} têk çû`,
    sortAlpha: 'A heta Z',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} ji bo danişînên nû hat rojanekirin.`,
    usageCount: count => `${count}× hatiye bikaranîn`,
    emptyNoneFound: noun => `${noun} nehat dîtin`,
    emptyNothingMatches: query => `Tu tişt bi “${query}” re li hev nayê.`,
    emptyNoneAvailable: noun => `Hîn tu ${noun} tune ye.`,
    tabPlugins: 'Pêvek',
    searchPlugins: 'Li pêvekan bigere...',
    pluginsCount: n => `${n} pêvek`,
    pluginsEmptyTitle: 'Pêvek nehatin dîtin',
    pluginsEmptyDesc: 'Yek ji depoyeke Git a li jor saz bike — pêvekên ajan heta çalak nebin bêkar dimînin.',
    pluginsNoMatch: 'Ti pêvek bi vê lêgerînê re nagunce',
    pluginsLoadFailed: 'Pêvek nehatin barkirin',
    pluginsInstall: 'Saz bike',
    pluginsInstallOk: name => `Pêveka "${name}" hat sazkirin`,
    pluginsInstallFailed: 'Sazkirin serneket',
    pluginsInstallPlaceholder: 'owner/repo an https://github.com/owner/repo',
    pluginsRescan: 'Dîsa bigere',
    pluginsRescanFailed: 'Dîsa gerrîn serneket',
    pluginsStatusDisabled: 'neçalak',
    pluginsStatusEnabled: 'çalak',
    pluginsSearchFailed: 'Lêgerîna GitHub serneket',
    pluginsDiscoverAction: query => `Li GitHub bigere ji bo "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} depoyên bi etîketa openamer-plugin ji bo "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Li GitHub tiştek ji bo "${query}" tune — gerîn tenê depoyên ku mijara openamer-plugin hilgirin dibîne, û gerîna GitHub a bê nasname bi rêjeyê sînorkirî ye. Li şûna wê li jor xwedî/depoyek tam saz bike.`,
    pluginsStatusInactive: 'neçalak',
    pluginsToggleFailed: 'Rewşa pêvekê nehat guhertin'
  },
  messaging: {
    states: {
      connecting: 'Tê girêdan',
      disabled: 'Neçalak',
      fatal: 'Çewtî',
      gateway_stopped: 'Dergehê peyaman rawestiya',
      not_configured: 'Sazkirin pêwist e',
      pending_restart: 'Destpêkirina nû pêwist e',
      retrying: 'Dîsa tê ceribandin',
      startup_failed: 'Destpêkirin bi ser neket',
      connected: 'Girêdayî'
    },
    unknown: 'Nenas',
    hintPendingRestart: 'Ji bo sepandina vê guhertinê, dergeh ji barê rewşê nûdestpê bike.',
    hintGatewayStopped: 'Ji bo girêdanê, dergeh ji barê rewşê dest pê bike.',
    credentialsSet: 'Agahiyên têketinê hatin danîn',
    needsSetup: 'Sazkirin pêwîst e',
    gatewayStopped: 'Dergehê peyaman rawestiya',
    getCredentials: 'Agahiyên xwe yên têketinê bistîne',
    openSetupGuide: 'Rêbernameya sazkirinê veke',
    required: 'Pêwîst',
    recommended: 'Pêşniyarkirî',
    noTokenNeeded:
      'Ev platform li vir hewceyî tokenê nîne. Rêbernameya sazkirinê ya jorîn bikar bîne, paşê li jêr wê çalak bike.',
    enabled: 'Çalakkirî',
    disabled: 'Neçalak',
    unsavedChanges: 'Guhertinên nehatine tomarkirin',
    saving: 'Tê tomarkirin...',
    saveChanges: 'Guhertinan tomar bike',
    saved: 'Hat tomar kirin',
    replaceValue: 'Nirxa heyî biguherîne',
    openDocs: 'Belgeyan veke',
    restartToApply: 'Ev guhertin piştî ji nû ve destpêkirina gatewayê çalak dibe.',
    restartToReconnect: 'Nasnameyên nû piştî ji nû ve destpêkirina gatewayê çalak dibin.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokena botê',
        help: 'Bi @BotFather botek çêke, paşê tokena ku dide te pêve bike.',
        placeholder: 'Tokena botê ya Telegram pêve bike'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDyên bikarhênerên Telegram ên destûrdar',
        help: 'Tê pêşniyar kirin. IDyên hejmarî yên ji @userinfobot bi komayê veqetandî. Bê vê, her kes dikare ji botê te re peyama taybet bişîne.'
      },
      TELEGRAM_PROXY: {
        label: 'URLya proxê',
        help: 'Tenê li ser torên ku Telegram lê asteng e pêwîst e.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokena botê',
        help: 'Di Portala Pêşvebiran a Discord de sepanek çêbike, botekê zêde bike, paşê tokena wê têxe.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID'yên bikarhênerên Discord ên destûrdayî",
        help: "Tê pêşniyar kirin. ID'yên bikarhênerên Discord ên bi komayê veqetandî."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Şêwaza bersivê',
        help: 'yekem, hemû, an girtî.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Destûrê bide hemû bikarhênerên Discord',
        help: 'Tenê ji bo pêşkeftinê. Dema rast be, her kes dikare bêyî navnîşa destûrdayî peyama rasterast ji bot re bişîne.'
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID'ya kanala sereke",
        help: 'Kanala ku bot tê de peyamên xweber dişîne (encama cron, bîranîn).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Navê kanala sereke',
        help: 'Navê xuyangê yê kanala malê di tomar û derketina rewşê de.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Destûr bide hemû bikarhênerên iMessage',
        help: 'Dema rast be, lîsteya destûr a BlueBubbles derbas bike.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Destûr bide hemû bikarhênerên Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanala malê'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Destûr bide hemû bikarhênerên QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanala malê ya QQ',
        help: 'Kanala an koma standard ji bo şandina cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Navê kanala malê ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Tokena botê ya Slack',
        help: 'Piştî sazkirina sepana Slack, tokena botê ji OAuth & Destûran bi kar bîne.',
        placeholder: 'Tokena botê ya Slack têxe'
      },
      SLACK_APP_TOKEN: {
        label: 'Tokena sepanê ya Slack',
        help: 'Tokena asta sepanê ya ku ji bo Socket Mode hewce ye bikar bîne.',
        placeholder: 'Tokena sepanê ya Slack pêve bike'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDên bikarhênerên Slack ên destûrdayî',
        help: 'Tê pêşniyar kirin. IDên bikarhênerên Slack bi bêhnokê veqetînin.'
      },
      MATTERMOST_URL: {
        label: 'URLya serverê',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Tokena botê'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDên bikarhênerên destûrdayî',
        help: 'Tê pêşniyar kirin. IDên bikarhênerên Mattermost bi bêhnokê veqetînin.'
      },
      MATRIX_HOMESERVER: {
        label: 'URLya homeserverê',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Tokena gihîştinê'
      },
      MATRIX_USER_ID: {
        label: 'ID ya bikarhênerê botê',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDyên bikarhênerên Matrix ên destûrdar',
        help: 'Tê pêşniyar kirin. IDyên bikarhêner bi komayê veqetandî, di formata @user:server de.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya pira Signalê',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya pira REST a signal-cli ya dixebite.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Hejmara telefonê',
        help: 'Hejmara ku bi pira te ya signal-cli hatiye tomarkirin.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Bikarhênerên Signal ên destûrdayî',
        help: 'Tê pêşniyarkirin. Nasnameyên Signal bi bêhnokan ji hev veqetîne.'
      },
      WHATSAPP_ENABLED: {
        label: 'Pira WhatsApp çalak bike',
        help: 'Bi guhêrkera jêrîn bixweber tê eyarkirin. Dest lê nede, heya ku tu zanibî pêdiviya te pê heye.'
      },
      WHATSAPP_MODE: {
        label: 'Moda pira'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Bikarhênerên WhatsApp ên destûrdar',
        help: 'Tê pêşniyar kirin. Hejmarên telefonê an ID-yên WhatsApp bi komayê veqetînin.'
      }
    },
    search: 'Di peyaman de bigere...',
    loading: 'Platformên peyamdanê tên barkirin...',
    loadFailed: 'Platformên peyamdanê nehatin barkirin',
    advanced: count => `Pêşketî (${count})`,
    clearField: key => `${key} paqij bike`,
    enableAria: name => `${name} çalak bike`,
    disableAria: name => `${name} neçalak bike`,
    platformEnabled: name => `${name} çalak e`,
    platformDisabled: name => `${name} neçalak e`,
    setupSaved: name => `Sazkirina ${name} hat tomarkirin`,
    keyCleared: key => `${key} hat paqijkirin`,
    setupUpdated: name => `Sazkirina ${name} hat nûkirin.`,
    failedUpdate: name => `Rojanekirina ${name} bi ser neket`,
    failedSave: name => `Tomarkirina ${name} bi ser neket`,
    failedClear: key => `Paqijkirina ${key} bi ser neket`,
    platformIntro: {}
  },
  webhooks: {
    fieldDescription: 'Danasîn',
    fieldDescriptionPlaceholder: 'Ev webhook çi dike (bijarte)',
    fieldEvents: 'Bûyer',
    fieldEventsPlaceholder: 'bi komayê veqetandî, ji bo hemûyan vala bihêle',
    fieldSkills: 'Jêhatî',
    fieldSkillsPlaceholder: 'navên jêhatiyan bi komayê veqetandî (bijarte)',
    fieldDeliver: 'Bigehîne bo',
    fieldDeliverOnly: 'Tenê payload radest bike',
    fieldPrompt: 'Daxwaz',
    fieldPromptPlaceholder: 'Rêbernameyên bo ajan dema ev webhook pêk tê (bijarte)',
    nameRequired: 'Nav pêwîst e',
    create: 'Çêke',
    creating: 'Çêdike...',
    created: 'Hate çêkirin',
    copy: 'Kopî bike',
    deliverOptions: {
      log: 'Tomar',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-name',
      github_comment: 'Şîroveya GitHub'
    },
    search: 'Li webhookan bigere...',
    loading: 'Webhook têne barkirin...',
    loadFailed: 'Webhook nehatin barkirin',
    subscriptions: (count: number) => `Abonetî (${count})`,
    hint: 'Guhertinên abonetiyê gava wergir dixebite tavilê têne nûkirin. Abonetiyên neçalak bûyerên têketî red dikin.',
    empty: 'Hîn abonetiyên webhookê tune ne.',
    disabledTitle: 'Wergirê webhookê neçalak e',
    disabledBody:
      'Webhook platformeke dergehê ya serbixwe ne. Ji bo qebûlkirina bûyerên HTTP yên têketî, wan li vir çalak bikin; kanalên sohbetê tenê dema abonetiyek radestî Telegram, Discord, Slack an kanaleke din dike hewce ne.',
    enable: 'Webhookan çalak bike',
    enabling: 'Tê çalak kirin...',
    enabled: (name: string) => `Çalak: "${name}"`,
    disabled: (name: string) => `Neçalak: "${name}"`,
    enableRow: 'Çalak bike',
    disableRow: 'Neçalak bike',
    delete: 'Jê bibe',
    deleting: 'Tê jêbirin...',
    deleted: 'Çengela webê hate jêbirin',
    deleteTitle: 'Çengela webê jê bibe',
    deleteDescPrefix: 'Ev ê bi awayekî mayînde rake ',
    deleteDescSuffix: '. Ev nikare were vegerandin.',
    deleteFailed: (name: string) => `Jêbirina "${name}" serneket`,
    toggleFailed: (name: string) => `Nûvekirina "${name}" serneket`,
    newSubscription: 'Abonetiya nû',
    restarting: 'Dergah ji nû ve tê destpêkirin...',
    restartNeeded: 'Webhooks çalak in, lê divê dergah were ji nû ve destpêkirin da ku wergir were serhêl.',
    restartGateway: 'Dergah ji nû ve destpê bike',
    restartingGateway: 'Ji nû ve tê destpêkirin...',
    restartFailed: (detail: string) => `Ji nû ve destpêkirina dergahê bi ser neket${detail}`,
    enabledRestarting: 'Webhooks çalak bûn; dergah ji nû ve tê destpêkirin...',
    all: '(hemû)',
    deliverOnly: 'tenê radest bike',
    createdTitle: 'Abonetî hate çêkirin',
    createdSecretHint: 'Niha sirrê kopî bike — ew tenê carekê tê nîşandan.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Sirr (carekê tê nîşandan)',
    done: 'Temam',
    fieldName: 'Nav',
    fieldNamePlaceholder: 'mînak: github-push',
    createFailed: (detail: string) => `Çêkirin têk çû: ${detail}`
  },
  profiles: {
    close: 'Profîlan bigire',
    nameHint: 'Tîpên piçûk, hejmar, hîfen û xêzên binê. Divê bi tîp an hejmarê dest pê bike.',
    title: 'Profîl',
    search: 'Profîlan bigere...',
    loading: 'Profîl têne barkirin...',
    newProfile: 'Profîla nû',
    allProfiles: 'Hemû profîl',
    showAllProfiles: 'Hemû profîlan nîşan bide',
    manageProfiles: 'Profîlan birêve bibe…',
    color: 'Reng…',
    autoColor: 'Xweber',
    noProfiles: 'Hîn profîl tune.',
    selectPrompt: 'Profîlek hilbijêre da ku hûrguliyên wê bibînî.',
    refresh: 'Profîlan nûve bike',
    refreshing: 'Profîl tên nûvekirin',
    default: 'berdest',
    env: 'jîngeh',
    defaultBadge: 'Binyatî',
    rename: 'Nav biguherîne',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Derbasî ${name} bibe`,
    actionsFor: name => `Çalakî ji bo ${name}`,
    colorFor: name => `Reng ji bo ${name}`,
    setColor: color => `Rengê ${color} saz bike`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    renameMenu: 'Nav biguherîne…',
    editSoul: 'SOUL.md sererast bike…',
    copySetup: 'Mîhengê kopî bike',
    copying: 'Kopî dike...',
    modelLabel: 'Cure',
    skillsLabel: 'Jêhatîbûn',
    notSet: 'Saz nekirî',
    soulDesc: 'Rêwerza pergalê û rêwerzên kesayetiyê yên di vê profîlê de hatine bicihkirin.',
    soulOptional: 'bijarte',
    soulPlaceholder: mode => `Rêwerza pergalê / kesayetî ji bo vê profîlê.
Vala bihêle da ku ${mode} binyatî bimîne.`,
    soulPlaceholderCloned: 'klonkirî',
    soulPlaceholderEmpty: 'vala',
    unsavedChanges: 'Guhertinên netomarkirî',
    loadingSoul: 'SOUL.md tê barkirin...',
    emptySoul: 'SOUL.md vala — dest bi nivîsandina kesayetiyê bike...',
    saving: 'Tê tomarkirin...',
    saveSoul: 'SOUL.md tomar bike',
    deleteTitle: 'Profîlê jê bibe?',
    deleteDescPrefix: 'Ev ê jê bibe ',
    deleteDescMid: ' û ya wê jê bibe ',
    deleteDescSuffix: ' peldank. Ev nayê vegerandin.',
    deleting: 'Tê jêbirin...',
    createDesc: 'Profîl jîngehên serbixwe yên OpenAmer in: mîheng, jêhatî û SOUL.md cuda.',
    nameLabel: 'Nav',
    cloneFrom: 'Klon ji',
    cloneFromNone: 'Tune (vala)',
    cloneFromDesc: 'Mîheng, jêhatî û SOUL.md ji profîla çavkaniya hilbijartî kopî dike.',
    cloneFromDefault: 'Klon ji ya standard',
    cloneFromDefaultDesc: 'Mîheng, jêhatî û SOUL.md ji profîla te ya standard kopî bike.',
    invalidName: hint => `Nav nederbas e. ${hint}`,
    nameRequired: 'Nav pêwîst e.',
    creating: 'Tê çêkirin...',
    createAction: 'Profîl çêke',
    renameTitle: 'Navê profîlê biguherîne',
    renameDescPrefix: 'Navguhertin peldanka profîlê û her skrîptên pêçker ên li ',
    renameDescSuffix: '.',
    newNameLabel: 'Navê nû',
    renaming: 'Tê navguhertin...',
    created: 'Profîl hate afirandin',
    renamed: 'Navê profîlê hate guhertin',
    deleted: 'Profîl hate jêbirin',
    setupCopied: 'Fermana sazkirinê hate kopîkirin',
    soulSaved: 'SOUL.md hate tomarkirin',
    failedLoad: 'Profîl nehatin barkirin',
    failedDelete: 'Profîl nehat jêbirin',
    failedCopy: 'Fermana sazkirinê nehat kopîkirin',
    failedLoadSoul: 'Barkirina SOUL.md serneket',
    failedSaveSoul: 'Tomarkirina SOUL.md serneket',
    failedCreate: 'Çêkirina profîlê serneket',
    failedRename: 'Guherandina navê profîlê serneket'
  },
  cron: {
    days: {
      '0': 'Yekşem',
      '1': 'Duşem',
      '2': 'Sêşem',
      '3': 'Çarşem',
      '4': 'Pêncşem',
      '5': 'În',
      '6': 'Şemî',
      '7': 'Yekşem'
    },
    topOfHour: 'Destpêka her saetê',
    newCron: 'Crona nû',
    emptyDescNew:
      'Daxwazekê li ser îfadeya cronê bername bike. OpenAmer wê bixebitîne û encaman bigihîne cihê ku tu hilbijêrî.',
    emptyDescSearch: 'Lêgerînek berfirehtir biceribîne.',
    emptyTitleNew: 'Hîn karên bernamekirî tune',
    emptyTitleSearch: 'Tu encam tune',
    last: 'Dawî:',
    next: 'Pêş:',
    noRuns: 'Hîn ti xebitandin tune',
    manage: 'Birêvebire',
    showRuns: 'Xebitandinan nîşan bide',
    hideRuns: 'Xebitandinan veşêre',
    runHistory: 'Dîroka xebatan',
    actionsTitle: 'Kiryarên karê cron',
    resume: 'Cron berdewam bike',
    pause: 'Cron rawestîne',
    resumeTitle: 'Berdewam bike',
    pauseTitle: 'Rawestîne',
    triggerNow: 'Niha bixebitîne',
    edit: 'Cron biguherîne',
    deleteTitle: 'Karê cronê jê bibe?',
    deleteDescPrefix: 'Ev dê jê bibe ',
    deleteDescSuffix: ' bi awayekî mayînde. Ew ê yekser raweste.',
    deleting: 'Tê jêbirin...',
    resumed: 'Cron hate berdewamkirin',
    paused: 'Cron hate rawestandin',
    triggered: 'Cron hate xebitandin',
    deleted: 'Cron hate jêbirin',
    created: 'Cron hate afirandin',
    updated: 'Cron hate nûkirin',
    failedLoad: 'Karên Cron nehatin barkirin',
    failedUpdate: 'Kara Cron nehat nûkirin',
    failedTrigger: 'Kara Cron nehat xebitandin',
    failedDelete: 'Kara Cron nehat jêbirin',
    failedSave: 'Kara Cron nehat tomarkirin',
    editTitle: 'Karê cronê biguherîne',
    createTitle: 'Karê cronê yê nû',
    editDesc: 'Bername, daxwaz, an jî armanca radestkirinê nûve bike. Guhertin di xebata pêş de tên sepandin.',
    createDesc:
      'Daxwazekê bername bike da ku bixweber bixebite. Sentaksa cronê an jî hevokeke xwezayî wek "her 15 deqeyan" bikar bîne.',
    nameLabel: 'Nav',
    namePlaceholder: 'Kurteya sibehê',
    promptLabel: 'Daxwaz',
    promptPlaceholder: 'Axaftinên Slack ên nexwendî kurt bike û 5 yên herî baş bi e-nameyê ji min re bişîne...',
    frequencyLabel: 'Frekans',
    deliverLabel: 'Bişîne bo',
    deliverNeedsHomeChannel: 'pêşî kanala malê destnîşan bike',
    modelLabel: 'Nimûne',
    modelDefault: 'Bingehîn (modela global)',
    customScheduleLabel: 'Bernameya taybet',
    customPlaceholder: '0 9 * * * an rojên hefteyê saet 9ê sibehê',
    customHint: 'Îfadeya Cron, an gotinên wek "her saet" an "rojên hefteyê saet 9ê sibehê".',
    optional: 'Bijarte',
    promptRequired: 'Daxwaz pêwîst e.',
    promptScheduleRequired: 'Daxwaz û bername pêwîst in.',
    scheduleRequired: 'Bername pêwîst e.',
    scriptOnlyEditHint: 'Karê tenê-skript (bê daxwaza AI). Nasnameya kar:',
    saveChanges: 'Guhertinan tomar bike',
    createAction: 'Cron çêke',
    tabs: {
      jobs: 'Kar',
      blueprints: 'Şablon'
    },
    blueprints: {
      tab: 'Şablon',
      startFrom: 'Ji vir dest pê bike',
      custom: 'Taybet',
      subtitle: 'Otomasyonên amade',
      dialogDesc: 'Hûrgiliyan tijî bike û wê plansaz bike.',
      scheduleIt: 'Plansaz bike',
      scheduling: 'Tê plansazkirin...',
      scheduled: 'Şablon hate plansazkirin',
      loading: 'Şablon têne barkirin...',
      failedLoad: 'Barkirina şablonan serneket',
      emptyTitle: 'Tu şablon berdest nîne',
      emptyDesc: 'Li vê backendê şablonên otomasyonê tune ne.'
    },
    close: 'Cron bigire',
    title: 'Karên plankirî',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Li karên cron bigere...',
    loading: 'Karên cron têne barkirin...',
    states: {
      enabled: 'çalak',
      scheduled: 'plankirî',
      running: 'dixebite',
      paused: 'rawestandî',
      disabled: 'neçalak',
      error: 'xeletî',
      completed: 'temamkirî'
    },
    deliveryLabels: {
      local: 'Ev sermase',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-name'
    },
    scheduleLabels: {
      daily: 'Rojane',
      weekdays: 'Rojên hefteyê',
      weekly: 'Hefteyane',
      monthly: 'Mehane',
      hourly: 'Her saetê',
      'every-15-minutes': 'Her 15 deqîqe',
      custom: 'Taybet'
    },
    scheduleHints: {
      daily: 'Her roj saet 9:00',
      weekdays: 'Duşem heta În saet 9:00',
      weekly: 'Her Duşem saet 9:00',
      monthly: 'Roja yekem a her mehê saet 9:00',
      hourly: 'Di destpêka her saetê de',
      'every-15-minutes': 'Her 15 deqîqe',
      custom: 'Sintaksa Cron an zimanê xwezayî'
    },
    dayFallback: value => `roj ${value}`,
    everyDayAt: time => `Her roj li ${time}`,
    weekdaysAt: time => `Rojên hefteyê li ${time}`,
    everyDayOfWeekAt: (day, time) => `Her ${day} li ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Her mehê roja ${dayOfMonth} li ${time}`,
    everyHourAt: minute => `Her saet di :${minute} de`,
    actionsFor: title => `Kiryarên ji bo ${title}`,
    runOk: 'Baş e',
    runFailed: 'Serneket'
  },
  artifacts: {
    search: 'Li berheman bigere...',
    refresh: 'Berheman nû bike',
    refreshing: 'Berheman têne nûkirin',
    indexing: 'Berhemên rûniştina dawî têne îndekskirin',
    tabAll: 'Hemû',
    tabImages: 'Wêne',
    tabFiles: 'Pel',
    tabLinks: 'Girêdan',
    noArtifactsTitle: 'Ti berhem nehatin dîtin',
    noArtifactsDesc: 'Wêne û encamên pelên çêkirî dê li vir xuya bibin gava rûniştin wan hilberînin.',
    failedLoad: 'Berhem nehatin barkirin',
    openFailed: 'Vekirin serneket',
    itemsImage: 'wêne',
    itemsLink: 'girêdan',
    itemsFile: 'pel',
    itemsGeneric: 'hêman',
    zero: '۰',
    colTitleLink: 'Sernavê girêdanê',
    colTitleFile: 'Nav',
    colTitleDefault: 'Sernav / nav',
    colLocationLink: 'URL',
    colLocationFile: 'Rêç',
    colLocationDefault: 'Cih',
    colSession: 'Sesyon',
    kindImage: 'wêne',
    kindFile: 'pel',
    kindLink: 'girêdan',
    chat: 'چت',
    copyUrl: 'URL kopî bike',
    copyPath: 'Rê kopî bike',
    rangeOf: (start, end, total) => `${start}-${end} ji ${total}`,
    goToPage: (itemLabel, page) => `Biçe ${itemLabel} rûpela ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesyona nû',
      skills: 'Şiyanîn',
      messaging: 'Peyamdan',
      artifacts: 'Berhem'
    },
    searchAria: 'Sesyonan bigere',
    searchPlaceholder: 'Li daniştanan bigere…',
    clearSearch: 'Lêgerînê paqij bike',
    results: 'Encam',
    pinned: 'Qefalkirî',
    sessions: 'Daniştan',
    cronJobs: 'Karên cron',
    groupAriaGrouped: 'Daniştanan wek lîsteyek yekane nîşan bide',
    noMatch: query => `Hîç daniştan bi “${query}” re nagunce.`,
    groupAriaUngrouped: 'Daniştanan li gor cihê kar kom bike',
    showProjects: 'Projeyan nîşan bide',
    showSessions: 'Daniştanan nîşan bide',
    groupTitleGrouped: 'Daniştanan ji komê derxe',
    groupTitleUngrouped: 'Li gorî qada xebatê kom bike',
    allPinned: 'Hemû tişt li vir hatine qefilandin. Ji bo ku sohbetek di nav yên dawî de xuya bibe, qefla wê veke.',
    shiftClickHint: 'Ji bo qefilandinê bi Shift li sohbetê bikirtîne',
    noWorkspace: 'Qada xebatê tune',
    noProject: 'Proje tune',
    projectEmpty: 'Hîn danişîn tune',
    noSessions: 'Hîn danişîn tune',
    projects: {
      sectionLabel: 'Projeyên',
      newButton: 'Projeya nû',
      createTitle: 'Projeya nû',
      createDesc: 'Qada xebatê bi nav bike û yek an zêdetir peldankan lê zêde bike.',
      renameTitle: 'Navê projeyê biguherîne',
      addFolderTitle: 'Peldankê zêde bike',
      namePlaceholder: 'mînak Skunkworks',
      foldersLabel: 'Peldank',
      ideaLabel: 'Fikir',
      ideaPlaceholder: 'Ev proje li ser çi ye? (di IDEA.md de tê tomarkirin)',
      ideaGenerate: 'Fikir çêke',
      ideaGenerating: 'Tê çêkirin…',
      ideaShuffle: 'Şablonan tevlihev bike',
      noFolders: 'Hê jî peldank nehatine zêdekirin.',
      addFolder: 'Peldankê zêde bike',
      primaryBadge: 'sereke',
      removeFolder: 'Rake',
      create: 'Biafirîne',
      menu: 'Çalakiyên projeyê',
      menuRename: 'Nav biguherîne',
      menuAppearance: 'Xuyabûn',
      noColor: 'Bê reng',
      menuAddFolder: 'Peldankê zêde bike',
      menuSetActive: 'Çalak bike',
      menuDelete: 'Jê bibe',
      reveal: 'Di peldankê de nîşan bide',
      copyPath: 'Rêyê kopî bike',
      removeFromSidebar: 'Ji kêleka alî veşêre',
      createFailed: 'Proje nehat afirandin',
      staleBackend:
        'Backenda OpenAmer nûve bike da ku proje çêbike — backenda te ji vê sepanê sermaseyê kevintir e (Mîheng → Nûvekirin → Backend).',
      deleteConfirm: 'Ev projeya tomarkirî ji OpenAmer radike. Pel, repoyên git, û worktree destlênedayî dimînin.',
      startWork: 'Worktreeya nû',
      newWorktreeTitle: 'Worktreeya nû',
      newWorktreeDesc: 'Navê şaxê ji bo vê worktreeyê binivîse.',
      branchPlaceholder: 'mînak: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Li şaxan bigere…',
      baseBranchNone: 'Ti şax nehatin dîtin',
      startWorkFailed: 'Worktree nehat çêkirin',
      convertBranch: 'Şaxek veguherîne…',
      convertBranchTitle: 'Şaxek veguherîne',
      convertBranchDesc: 'Şaxên derxistî veke, an ji bo şaxeke azad worktreeyek çêbike.',
      convertBranchPlaceholder: 'Li şaxan bigere…',
      convertBranchInstead: 'Şaxeke heyî veguherîne',
      branchOpenExisting: 'veke',
      branchSwitchHome: 'Vegere malê',
      branchCreateWorktree: 'dara xebatê ya nû',
      branchesLoading: 'Şax tên barkirin…',
      noBranches: 'Ti şax nehatin dîtin',
      removeWorktree: 'Dara xebatê rake',
      removeWorktreeFailed: 'Dara xebatê nehat rakirin (guhertinên nehatine tomarkirin?)',
      removeWorktreeConfirm:
        'Ji git rake (pelrêça dara xebatê radike; şax dimîne), an jî tenê rêzê ji kêleka alî veşêre û dara xebatê li ser dîskê bihêle.',
      removeWorktreeDirty:
        'Di vê dara xebatê de guhertinên nehatine tomarkirin hene. Bi zorê rake (ew guhertinan diavêje), an jî tenê rêzê veşêre û li ser dîskê bihêle.',
      forceRemove: 'Bi zorê rake',
      enter: label => `Veke ${label}`,
      reorder: label => `Dîsa rêz bike ${label}`,
      toggle: label => `Danişînên ${label} biguherîne`,
      back: 'Hemû proje'
    },
    newSessionIn: label => `Danişîna nû di ${label} de`,
    showMoreIn: (count, label) => `Zêdetir ${count} di ${label} de nîşan bide`,
    loading: 'Tê barkirin…',
    loadMore: 'Zêdetir bar bike',
    loadCount: step => `${step} zêdetir bar bike`,
    row: {
      pin: 'Bizeliqîne',
      unpin: 'Jê bizeliqîne',
      copyId: 'ID kopî bike',
      export: 'Derxistin',
      branchFrom: 'Şax',
      rename: 'Navguhertin',
      archive: 'Arşîv',
      newWindow: 'Pencereya nû',
      hideTabBar: 'Hêla taban veşêre',
      openInNewTab: 'Di taba nû de veke',
      openInSplit: 'Di dabeşê de veke',
      copyIdFailed: 'Nasnameya danişînê nehat kopîkirin',
      actionsFor: title => `Çalakî ji bo ${title}`,
      sessionActions: 'Çalakiyên danişînê',
      sessionRunning: 'Danişîn dimeşe',
      needsInput: 'Têketina te pêwîst e',
      waitingForAnswer: 'Li benda bersiva te',
      finishedUnread: 'Qediya — nehat xwendin',
      backgroundRunning: 'Karê paşnavê dimeşe',
      handoffOrigin: platform => `Ji ${platform} hat radestkirin`,
      ownedByProfile: profile => `Profîl: ${profile}`,
      renamed: 'Nav hate guhertin',
      renameFailed: 'Guhertina nav serneket',
      renameTitle: 'Navê danişînê biguhere',
      renameDesc: 'Ji vê sohbetê re navek bîranîn bide. Ji bo paqijkirinê vala bihêle.',
      untitledPlaceholder: 'Danişîna bênav',
      untitledChat: id => `Sohbet ${id}`,
      ageNow: 'niha',
      ageDay: 'r',
      ageHour: 's',
      ageMin: 'x'
    },
    dateDivider: {
      today: 'Berê îro',
      yesterday: 'Duh',
      thisWeek: 'Berê vê hefteyê',
      lastWeek: 'Hefteya borî',
      thisMonth: 'Berê vê mehê'
    }
  },
  updates: {
    applyStatus: {
      notAvailable: 'Nûvekirin ji bo vê backendê tune.',
      failed: 'Nûvekirina backendê biserneket.',
      noReturn: 'Backend venegeriya ser online. Dibe ku nûvekirin temam nebûbe — hosta backendê kontrol bike.',
      preparing: 'Backend tê nûkirin…',
      pulling: 'Backend nû dibe…',
      restarting: 'Backend ji nû ve dest pê dike da ku nûkirinê bar bike…'
    },
    appErrors: {
      updateLocked:
        'Nûvekirin hate betal kirin: paceyeke din a OpenAmer an termînaleke ku openamer dimeşîne vê sazkirinê girtî digire. Wê bigire û dîsa biceribîne.',
      updateFailed: 'Nûvekirin temam nebû. Xem neke — tiştek winda nebû. Tu dikarî niha dîsa biceribînî.'
    },
    stages: {
      idle: 'Amade dibe…',
      prepare: 'Amade dibe…',
      fetch: 'Tê daxistin…',
      pull: 'Hema hema temam…',
      pydeps: 'Temamkirin…',
      update: 'OpenAmer tê nûkirin…',
      rebuild: 'Sepana sermaseyê ji nû ve tê avakirin…',
      restart: 'OpenAmer ji nû ve tê destpêkirin…',
      done: 'Nûkirin qediya',
      manual: 'Ji termînala xwe nû bike',
      guiSkew: 'Sepana sermaseyê nû bike',
      error: 'Nûkirin sekinî'
    },
    checking: 'Li nûkirinan tê gerîn…',
    checkFailedTitle: 'Kontrola nûkirinan pêk nehat',
    tryAgain: 'Dîsa biceribîne',
    notAvailableTitle: 'Nûkirin berdest nîne',
    unsupportedMessage: 'Ev guhertoya OpenAmer nikare ji hundirê sepanê xwe nû bike.',
    connectionRetry: 'Girêdana xwe kontrol bike û dîsa biceribîne.',
    latestBody: 'Tu guhertoya herî nû dimeşînî.',
    latestBodyBackend: 'Paşperde guhertoya herî nû dimeşîne.',
    allSetTitle: 'Her tişt amade ye.',
    availableTitle: 'Nûvekirineke nû heye.',
    availableBody: 'Guhertoyeke nû ya OpenAmer amade ye ku were sazkirin.',
    availableTitleBackend: 'Nûvekirina paşperdeyê heye.',
    availableBodyBackend: 'Guhertoyeke nûtir a paşperdeya OpenAmer ya girêdayî amade ye ku were sazkirin.',
    availableBodyNoChangelog: 'Guhertoyeke nûtir amade ye. Notên berdanê ji bo vî cureyê sazkirinê tune ne.',
    updateNow: 'Niha nûve bike.',
    maybeLater: 'Dibe ku paşê.',
    moreChanges: count => `+ ${count} guhertinên din ${count === 1 ? '' : 's'} hene.`,
    manualTitle: 'Ji termînala xwe nûve bike',
    manualBody:
      'Te OpenAmer ji rêzika fermanê saz kir, ji ber vê yekê nûvekirin jî li wir dimeşin. Vê li termînala xwe bizeliqîne:',
    manualPickedUp: 'OpenAmer cara din ku tu wê vedikî, guhertoya nû werdigire.',
    guiSkewTitle: 'Sepana sermaseyê nûve bike',
    guiSkewBody:
      'Backend hat nûvekirin, lê pakêta vê sepana sermaseyê nehat guhertin. Sepana sermaseyê ya OpenAmer (AppImage / .deb / .rpm ya te) nûve bike an ji nû ve saz bike da ku li hev bîne.',
    copy: 'Kopî bike',
    copied: 'Hat kopîkirin',
    done: 'Qediya',
    applyingBody:
      'Nûvekerê OpenAmer di pencereya xwe ya cuda de dimeşe û gava qediya OpenAmer bixweber ji nû ve vedike. Ji kerema xwe heta nûvekirinê bi xwe OpenAmer ji nû ve veneke.',
    applyingBodyBackend:
      'Backenda dûr nûvekirinê pêk tîne û dê ji nû ve dest pê bike. Dema ku vegeriya, OpenAmer bixweber ji nû ve tê girêdan.',
    applyingClose: 'Ev pencere dê di dema nûvekirinê de bigire, paşê OpenAmer bi xwe ji nû ve vedibe.',
    errorTitle: 'Nûvekirin bi dawî nebû',
    errorBody: 'Xem nake — tiştek winda nebû. Tu dikarî niha dîsa biceribînî.',
    notNow: 'Ne niha'
  },
  install: {
    stageStates: {
      pending: 'Li bendê',
      running: 'Tê sazkirin',
      succeeded: 'Temam',
      skipped: 'Hat derbaskirin',
      failed: 'Biserneket'
    },
    oneTimeTitle: 'OpenAmer pêdivî bi sazkirineke yekcar heye',
    installCommand: 'Fermana sazkirinê',
    copyCommand: 'Fermanê kopî bike',
    viewDocs: 'Belgeyên sazkirinê bibîne',
    installTo: 'Dê were sazkirin li:',
    retryAfterRun: 'Min ew xebitand -- dîsa biceribîne',
    setupChoiceTitle: 'OpenAmer Desktop saz bike',
    setupChoiceDesc:
      'Vê sepanê bi gatewayeke OpenAmer a ku te berê dimeşîne ve girêde, an OpenAmer li ser vê kompîturê bi cihî saz bike.',
    connectExistingTitle: 'Bi OpenAmer a heyî ve girêde',
    connectExistingShort: 'Ya heyî girêde',
    connectExistingDesc:
      'Backendeke dûr bi tokena danişînê an têketina gerokê bikar bîne. Sazkirina herêmî dest pê nake.',
    installLocalTitle: 'OpenAmer bi cihî saz bike',
    installLocalDesc: 'OpenAmer dakêşe, jîngeha wê ya Python çêke, û backendê li ser vê kompîturê bixebitîne.',
    localStartUnavailable: 'Sazkirina herêmî dest pê nekir. OpenAmer Desktop ji nû ve dest pê bike û dîsa biceribîne.',
    remoteSetupTitle: 'Bi OpenAmer a heyî ve girêde',
    remoteSetupDesc:
      'URLya gatewayê ya xwe binivîse. OpenAmer Desktop dê tespît bike ka token an têketina gerokê hewce ye.',
    remoteUrlTitle: 'URLya gatewayê',
    remoteUrlDesc: 'URLya bingehîn a gatewaya OpenAmer bikar bîne, dema dûr be https:// jî tê de.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Nasnameya gatewayê tê tespît kirin...',
    probeError: 'Nekarî bigihîje wê gatewaya OpenAmer.',
    identityProvider: 'Pêşkêşkerê nasnameya te',
    authTitle: 'Nasnamekirin',
    authSignedIn: 'Têketina gerokê qediya.',
    connected: 'Girêdayî',
    signIn: 'Têkeve',
    enterUrlFirst: 'Pêşî URLya gatewayê binivîse.',
    signInIncomplete: 'Paceya têketinê berî temambûna nasnamekirinê hate girtin.',
    tokenTitle: 'Tokena danişînê',
    tokenDesc: 'Tokena danişînê ji pelê .env a gatewaya dûr pêve bike.',
    unsupportedDesc: platform =>
      `Sazkirina otomatîk a destpêka yekem hîn li ser ${platform} tune. Terminalê veke û fermana jêrîn bimeşîne, paşê vê sepanê dîsa veke. Destpêkên paşê vê gavê derbas dikin.`,
    authNeedsOauth: provider => `Berî ceribandina vê dergahê bi ${provider} têkeve.`,
    signInWith: provider => `Bi ${provider} têkeve`,
    pasteSessionToken: 'Tokena danişînê têxe',
    incompleteSignInTest: 'Berî ceribandina vê dergaha OAuth têkeve.',
    incompleteTokenTest: 'Berî ceribandina vê dergahê tokena danişînê têxe.',
    testConnection: 'Ceribandina girêdanê',
    testSucceeded: (baseUrl, version) => `Bi ${baseUrl}${version ? ` (${version})` : ''} re girêdayî ye.`,
    applyRemote: 'Sepîne û dîsa girêde',
    backToSetup: 'Paş',
    failedTitle: 'Sazkirin têk çû',
    settingUpTitle: 'Amadekirina OpenAmer Agent',
    finishingTitle: 'Temamkirin',
    failedDesc:
      'Yek ji gavên sazkirinê têk çû. Li Windowsê, ev dibe ku çêbe heke OpenAmer CLI an jî yekîneyeke din a desktopê dimeşe. Hemû yekîneyên OpenAmer ên dimeşin rawestîne, paşê dîsa biceribîne. Ji bo tomara tevahî agahiyên jêrîn an jî logê desktopê kontrol bike.',
    activeDesc:
      'Ev sazkirineke yek-car e. Sazkerê OpenAmer pêkhateyên pêwîst dadigire û makîneya te rêk dixe. Destpêkên paşerojê vê gavê derbas dikin.',
    progress: (completed, total) => `${completed} ji ${total} gavan temam bûne`,
    currentStage: stage => ` -- niha: ${stage}`,
    fetchingManifest: 'Manîfesta sazkerê tê stendin...',
    error: 'Xeletî',
    hideOutput: 'Encama sazkarê veşêre',
    showOutput: 'Encama sazkarê nîşan bide',
    lines: count => `${count} rêz${count === 1 ? '' : 's'}`,
    noOutput: 'Hêj encam tune.',
    cancelling: 'Tê betalkirin...',
    cancelInstall: 'Sazkirinê betal bike',
    transcriptSaved: 'Tomara tevahî hate tomarkirin li',
    copiedOutput: 'Hate kopîkirin!',
    copyOutput: 'Encamê kopî bike',
    reloadRetry: 'Ji nû ve bar bike û dîsa biceribîne'
  },
  desktop: {
    attachImages: 'Wêneyan pêve bike',
    clipboard: 'Klîpbord',
    noClipboardImage: 'Di klîpbordê de wêne nehat dîtin',
    clipboardPasteFailed: 'Pêvekirina ji klîpbordê serneket',
    dropFiles: 'Faylan berde',
    handoff: {
      pickPlatform: 'Cîhek hilbijêre',
      timedOut: 'Li benda gateway ma û dem derbas bû. Ma `openamer gateway` dixebite?',
      success: platform => `Radestî ${platform} hat kirin. Her dem li vir berdewam bike.`,
      systemNote: platform => `↻ Radestî ${platform} hat kirin — her dem li vir berdewam bike.`,
      failed: error => `Radestkirin têk çû: ${error}`
    },
    audioReadFailed: 'Dengê tomarkirî nehat xwendin',
    sessionUnavailable: 'Sessîyon berdest nîne',
    createSessionFailed: 'Sessîyoneke nû nehat afirandin',
    promptFailed: 'Daxwaz têk çû',
    providerCredentialRequired: 'Berî şandina peyama xwe ya yekem, belgeya pêşkêşker zêde bike.',
    emptySlashCommand: 'fermana slash a vala',
    desktopCommands: 'fermanên sermaseyê',
    skillCommandsAvailable: count => `${count} fermanên jêhatîbûnê hene.`,
    warningLine: message => `hişyarî: ${message}`,
    yoloArmed: 'YOLO ji bo vê sohbetê çekdar e',
    yoloOff: 'YOLO girtî',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ji bo vê danişînê`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO nehat guhertin',
    profileStatus: current =>
      `Profil: ${current}. Ji bo destpêkirina sohbetê di profîlek din de, /profile <name> an jî hilbijêra "Danişîna Nû" bikar bîne.`,
    unknownProfile: 'Profîla nenas',
    noProfileNamed: (target, available) => `Profîlek bi navê "${target}" tune. Berdest: ${available}`,
    newChatsProfile: name => `Sohbetên nû dê profîla ${name} bikar bînin.`,
    setProfileFailed: 'Profîl nehat danîn',
    sttDisabled: 'Veguheztina axaftinê bo nivîsê di mîhengan de neçalak e.',
    stopFailed: 'Rawestandin biserneket',
    regenerateFailed: 'Ji nû ve çêkirin biserneket',
    editFailed: 'Guherandin biserneket',
    resumeFailed: 'Berdewamkirin bi ser neket',
    resumeStrandedTitle: 'Ev danişîn nehat barkirin',
    resumeStrandedBody:
      'Pêwendiya bi vê danişînê re bi ser neket û hewldanên otomatîk dev jê berdan. Kontrol bike ku dergeh dixebite, paşê dîsa biceribîne.',
    resumeRetry: 'Dîsa biceribîne',
    nothingToBranch: 'Tiştek ji bo şaxkirinê tune',
    branchNeedsChat: 'Berî şaxkirinê sohbetekê dest pê bike an berdewam bike.',
    sessionBusy: 'Danişîn mijûl e',
    branchStopCurrent: 'Berî şaxkirina vê sohbetê dora niha rawestîne.',
    branchNoText: 'Di vê peyamê de nivîsek tune ku jê were şaxkirin.',
    branchTitle: n => `Pêşnivîs: Şax #${n}`,
    branchFailed: 'Şaxkirin bi ser neket',
    deleteFailed: 'Jêbirin bi ser neket',
    archived: 'Arşîvkirî',
    archiveFailed: 'Arşîvkirin bi ser neket',
    cwdChangeFailed: 'Guhertina peldanka xebatê bi ser neket',
    cwdStagedTitle: 'Peldanka xebatê amade bû',
    cwdStagedMessage: 'Ji bo sepandina guhertinên cwd li vê danişîna çalak, paşkoya sermaseyê ji nû ve dest pê bike.',
    modelSwitchFailed: 'Guhertina modelê bi ser neket',
    sessionExported: 'Danişîn hate hinardekirin',
    sessionExportFailed: 'Danişîn nekarî were hinardekirin',
    imageSaved: 'Wêne hate tomarkirin',
    downloadStarted: 'Daxistin dest pê kir',
    restartToUseSaveImage: 'Ji bo bikaranîna Tomarkirina Wêne, OpenAmer Desktop ji nû ve dest pê bike.',
    restartToSaveImages: 'Ji bo tomarkirina wêneyan, OpenAmer Desktop ji nû ve dest pê bike.',
    imageDownloadFailed: 'Daxistina wêneyê serneket',
    openImage: 'Wêne veke',
    downloadImage: 'Wêne daxe',
    savingImage: 'Wêne tê tomarkirin',
    imagePreviewFailed: 'Pêşdîtina wêneyê serneket',
    imageAttach: 'Wêne pêve bike',
    imageWriteFailed: 'Nivîsandina wêneyê li dîskê serneket.',
    imageAttachFailed: 'Pêvek kirina wêneyê serneket'
  },
  errors: {
    genericFailure: 'Xeletiyek çêbû',
    boundaryTitle: 'Di navrûyê de tiştek xera bû',
    boundaryDesc: 'Dîmen rastî xeletiyeke nediyar hat. Sohbet û mîhengên te ewle ne.',
    reloadWindow: 'Pencereyê dîsa bar bike',
    openLogs: 'Tomaran veke'
  },
  ui: {
    search: {
      clear: 'Lêgerînê paqij bike'
    },
    pagination: {
      label: 'rûpelkirin',
      previous: 'Berê',
      previousAria: 'Biçe rûpela berê',
      next: 'Pêş',
      nextAria: 'Here rûpela pêş'
    },
    sidebar: {
      title: 'Kêleka alî',
      description: 'Kêleka alî ya mobîl nîşan dide.',
      toggle: 'Kêleka alî vekirin/girtin'
    }
  },
  composer: {
    stopDictation: 'Dengnivîsê rawestîne',
    transcribingDictation: 'Dengnivîs tê nivîsandin',
    voiceDictation: 'Dengnivîsa dengî',
    speakReplies: 'Bersivan bi deng bixwîne',
    stopSpeakingReplies: 'Xwendina bersivan rawestîne',
    lookupLoading: 'Tê lêgerîn…',
    lookupNoMatches: 'Tu encam tune.',
    lookupTry: 'Ceribîne',
    lookupOr: 'an',
    commonCommands: 'Fermanên gelemperî',
    hotkeys: 'Kilîdên kurt',
    helpFooter: 'Panela tevahî vedike · backspace jê dibe',
    commandDescs: {
      '/help': 'Lîsteya tevahî ya fermanan + kilîdên kurt',
      '/clear': 'Danişîneke nû dest pê bike',
      '/resume': 'Danişîneke berê bidomîne',
      '/details': 'Asta hûrgiliya transkrîptê kontrol bike',
      '/copy': 'Hilbijartin an peyama dawî ya alîkar kopî bike',
      '/quit': 'Ji OpenAmer derkeve'
    },
    hotkeyDescs: {
      'composer.mention': 'Referansa pelan, peldankan, URL û git',
      'composer.slash': 'Paleta fermanên slash',
      'composer.help': 'Vê alîkariya bilez (delete jê dibe)',
      'composer.sendNewline': 'Bişîne · Shift+Enter ji bo rêza nû',
      'composer.sendQueued': 'Dora din a li bendê bişîne',
      'keybinds.openPanel': 'Hemû kurtebirên klavyeyê',
      'composer.cancel': 'Popover bigire · xebatê betal bike',
      'composer.history': 'Popover / dîrokê biguhezîne'
    },
    attachUrlTitle: 'URLekê pêve bike',
    attachUrlDesc: 'OpenAmer rûpelê tîne û wek çarçove ji bo vê dorê tê de dixe.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URLya tevahî têxe, bo nimûne',
    attach: 'Pêve bike',
    attachmentOnly: 'Dora tenê pêvekirinê',
    emptyTurn: 'Dora vala',
    editingInComposer: 'Di nivîsgehê de tê guhertin',
    editingQueuedInComposer: 'Dora li bendê di nivîsgehê de tê guhertin',
    queueEdit: 'Biguherîne',
    queueSendNext: 'Pêşve',
    queueSend: 'Bişîne',
    queueDelete: 'Jê bibe',
    message: 'Peyam',
    wakingProfile: profile => `Hişyar dibe ${profile}…`,
    placeholderStarting: 'OpenAmer dest pê dike...',
    placeholderReconnecting: 'Ji nû ve girêdana bi OpenAmer re…',
    placeholderFollowUp: 'Şopê bişîne',
    newSessionPlaceholders: [
      'Em çi ava dikin?',
      'Erkekî bide OpenAmer',
      'Di hişê te de çi heye?',
      'Ya ku pêwîstiya te pê heye rave bike',
      'Em li ser çi bixebitin?',
      'Her tiştî bipirse',
      'Bi armancekê dest pê bike'
    ],
    followUpPlaceholders: [
      'Şopandinekê bişîne',
      'Zêdetir agahî zêde bike',
      'Daxwazê serrast bike',
      'Paşê çi?',
      'Berdewam bike',
      'Bêtir pêş bixe',
      'Sererast bike an berdewam bike'
    ],
    startVoice: 'Hevpeyvîna dengî dest pê bike',
    queueMessage: 'Peyam bixe rêzê',
    steer: 'Xebata niha birêve bibe',
    stop: 'Bisekine',
    send: 'Bişîne',
    speaking: 'Diaxivîne',
    transcribing: 'Tê nivîsandin',
    thinking: 'Difikire',
    muted: 'Bêdeng',
    listening: 'Guhdarî dike',
    muteMic: 'Mîkrofonê bêdeng bike',
    unmuteMic: 'Mîkrofonê veke',
    stopListening: 'Guhdarî rawestîne û bişîne',
    stopShort: 'Rawestîne',
    endConversation: 'Hevdîtina dengan biqedîne',
    endShort: 'Biqedîne',
    queued: count => `${count} Li rêzê`,
    queuedPaused: count => `${count} Li rêzê — rawestandî`,
    attachments: count => `${count} pêvek${count === 1 ? '' : 's'}`,
    queueResume: 'Berdewam bike',
    queueResumeTip: 'Bi Stop hate rawestandin — şandina dorên di rêzê de berdewam bike',
    queueStuckTitle: 'Peyama di rêzê de nehat şandin',
    queueStuckBody: 'Dorek di rêzê de berdewam bi şandinê de têk çû. Hîn jî di rêzê de ye — dîsa biceribîne wê bişîne.',
    previewUnavailable: 'Pêşdîtin nayê berdest',
    previewLabel: label => `Pêşdîtin ${label}`,
    couldNotPreview: label => `Pêşdîtina ${label} nehat kirin`,
    removeAttachment: label => `${label} rake`,
    dictating: 'Dîkte tê kirin',
    preparingAudio: 'Deng tê amadekirin',
    speakingResponse: 'Bersiv tê gotin',
    readingAloud: 'Bi dengekî bilind tê xwendin',
    themeSuggestions: 'Pêşniyarên temaya sermaseyê',
    noMatchingThemes: 'Tu temayên lihevhatî tune.',
    themeTryPre: 'Biceribîne ',
    themeTryPost: ' .',
    attachLabel: 'Pêve bike',
    files: 'Pel…',
    folder: 'Peldank…',
    images: 'Wêne…',
    pasteImage: 'Wêneyê bizeliqîne',
    url: 'URL…',
    promptSnippets: 'Parçeyên fermanê…',
    tipPre: 'Şîre: binivîse ',
    tipPost: ' da ku dosîyan di nav nivîsê de referans bike.',
    snippetsTitle: 'Snippetên promptê',
    snippetsDesc: 'Prompteke destpêkê hilbijêre da ku têxe qada nivîsê.',
    dropFiles: 'Dosîyan bavêje da werin pêvek kirin.',
    dropSession: 'Bavêje da ku ev sohbet were girêdan.',
    snippets: {
      codeReview: {
        label: 'Nirxandina kodê',
        description: 'Guhertina heyî ji bo paşveçûn, rewşên sînor ên winda û testên kêm çavdêrî bike.',
        text: 'Ji kerema xwe vê ji bo xeletî, paşveçûn û testên winda binirxîne.'
      },
      implementationPlan: {
        label: 'Plana bicihanînê',
        description: 'Berî dest lê danê kodê rêbazekê nexşe bike da ku diff li ser armancê bimîne.',
        text: 'Ji kerema xwe berî guhertina kodê planeke kurt a pêkanînê amade bike.'
      },
      explainThis: {
        label: 'Vê rave bike',
        description: 'Bi hûrgilî rave bike ka koda hilbijartî çawa dixebite û girêdanê bide dosyeyên sereke.',
        text: 'Ji kerema xwe rave bike ka ev çawa dixebite û nîşanî min bide dosyeyên sereke.'
      }
    },
    promptLab: {
      title: 'Ezmûngeha promptan',
      description: 'Bigere, li gorî mijarê binêre, an promptên xwe tomar bike.',
      searchPlaceholder: 'Promptan bibîne',
      saved: 'Promptên tomarkirî',
      savedEmpty: 'Hîn promptên tomarkirî tune ne',
      topicsTitle: 'Mijar',
      showLess: 'Kêmtir nîşan bide',
      showMore: 'Zêdetir nîşan bide',
      filterAll: 'Hemû',
      filterCore: 'OpenAmer',
      filterOwn: 'Yên min',
      empty: 'Ti prompt têkildar tune',
      emptyHint: 'Mijareke din hilbijêre an lêgerînê paqij bike.',
      newPrompt: 'Prompta nû',
      newPromptTitle: 'Sernav',
      newPromptBody: 'Nivîsa promptê bi [nîşanên cih]',
      savePrompt: 'Promptê tomar bike',
      cancelPrompt: 'Betal bike',
      bookmark: 'Promptê nîşank bike',
      unsavePrompt: 'Nîşankê rake',
      removePrompt: 'Promptê jê bibe',
      suggestedByCore: 'Pêşniyara OpenAmer',
      createdByYou: 'Te afirandiye',
      insertHint: 'li ser promptekê, ew têxe nav qada nivîsê',
      topics: {
        analyze: 'Analîz bike',
        ask: 'Bipirse',
        assist: 'Alîkarî',
        followUp: 'Şopandin',
        code: 'Kod',
        create: 'Çêke',
        edit: 'Biguhêre',
        learn: 'Fêr bibe',
        optimize: 'Optîmîze bike',
        personalize: 'Kesanî bike',
        prepare: 'Amade bike',
        troubleshoot: 'Çareser bike'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Analîza bi alîkariya AI-yê û analîza destan ji bo [purpose] berawird bike: xalên bihêz, xalên kor, û kîjan rêbaz ji bo kîjan rewşê bi ser dikeve.',
          title: 'AI-yê bi analîza destan re berawird bike'
        },
        'compare-options': {
          body: 'Başî û xirabiyên [Option A] û [Option B] ji bo [project] li gorî heman pîvanan rêz bike, paşê yekê bi sedemê pêşniyar bike.',
          title: 'Vebijarkên A û B binirxîne'
        },
        'compare-history': {
          body: 'Berawird bike ka [projects or approaches] di [time range] de çawa xebitîn û wan dersan derxe ku hîn jî bi kar tên.',
          title: 'Performansa berê berawird bike'
        },
        'summarize-differences': {
          body: 'Cudahiyên sereke yên di navbera [tool 1] û [tool 2] de ji bo [use case] di tabloyekê de kurt bike: şiyan, lêçûn, hewl, rîsk.',
          title: 'Cudahiyên amûran kurt bike'
        },
        'root-cause': {
          body: 'Analîza [symptom] bike û sedema bingehîn ji bandora aliyekî veqetîne. Ji bo her hîpotezê ew kontrolê binav bike ku wê derew bike.',
          title: 'Sedemê ji nîşaneyê veqetîne'
        },
        'measure-claim': {
          body: 'Îdiaya min [claim] e. Ew pîvana rast diyar bike ku wê îsbat bike an derew bike, paşê wê pîvanê pêk bîne û hejmarê ragihîne.',
          title: 'Îdiayekê veguherîne pîvanekê'
        },
        'clarify-scope': {
          body: 'Berî ku [task] pêk bînî, pênc pirsan ji min bipirse ku bersivên wan dê herî zêde sêwiranê biguherînin.',
          title: 'Berî avakirinê zelal bike'
        },
        'challenge-assumptions': {
          body: 'Hemû ferazên ku ev plan li ser [area] dike binivîse. Bizan ka kîjan têşkîl daye û kîjan guman in.',
          title: 'Ferazên veştar derkeve'
        },
        'whats-missing': {
          body: 'Çi tê kêm heta [goal] were qed kirî? Kêmeyên di şanoya, testan, belgeyan û birêvebirina çewtiyê yek ji yek binivîse.',
          title: 'Çi hê kêm e'
        },
        'decision-record': {
          body: 'Ji bo [decision] qeydekariyeke kurt binivîse: çem, bijartanên berawirdkirî, hilber, netîjeyên, û çi ew vegerînî.',
          title: 'Qeydekariyek binivîse'
        },
        'second-opinion': {
          body: 'Wek binêrvekerî skeptîk di [plan or code] bê. Li ku tu êdîbêtî biçûk dike hê biçûk were bihêşe, û çi parzaya herî erzan li dijî wê ye?',
          title: 'Rayednîyek duyem bist'
        },
        'plan-my-day': {
          body: 'Karên vekirî di vê projeyê bi bandora biqayet reşê û sê tiştên ku ez hûnê biaxiyim hilbijêr, bi sed her yekê.',
          title: 'Rojana min bimeş'
        },
        'summarize-thread': {
          body: 'Ev danûşandinin bi kurtî: qeydên daye, pirsarên vekirî, û çi dibe piştî. Jî bi kêmî 150 peyv.',
          title: 'Ev danûşandinin bi kurtî'
        },
        'draft-reply': {
          body: 'Ji [message] re hilatêyek bi awazê min: kurt, rast, bê bêca. Yek tiştê ku ez hê jî ji wan hewta binivîse.',
          title: 'Hîlatêyek binivîse'
        },
        checklist: {
          body: '[goal] vegerînî li lîsteyeke bihêzdar bi qademekêşkirin ji bo her tişt, ta ku hinek bê şanoya were nîşankirin wek qed kirî.',
          title: 'Ev vegerînî li lîsteyek'
        },
        'meeting-notes': {
          body: 'Ev têbînî vegerînî li tiştên karê bi xwemê û qadema paş, paşê binivîse çi hê neqeyd e.',
          title: 'Têbînî bi karê'
        },
        'resume-work': {
          body: 'Halê niha yê projeyê bixwîn û bi taybetî bê min bêbê ku li ku em rawest, çi têşkîl daye, û qadema yekta paş.',
          title: 'Li ku em rawest berdewam'
        },
        'find-open-todos': {
          body: 'Di projeyê de li ser TODO, FIXME û rêngehên kodê nîya bihêz, paşê bi xetarê reşê eger bêhelberiyê.',
          title: 'Serên vekirî bibîne'
        },
        'recap-session': {
          body: 'Hemûna daneyê dawî li ser [topic]: çi li diskê de guhat, çi tenê îlan kir, û çi hê hewta dixwaze.',
          title: 'Hemûna daneyê dawî'
        },
        'catch-up-changes': {
          body: "Nîşanê min bide çi di vê repo'ya de ji [date or commit] ve guhat, û guhartinên tewandinê ji nûçemandin û formata daye bihêz.",
          title: 'Li ser guherandinê re xweş bikin'
        },
        'restore-context': {
          body: 'Konteksa min ji bo [task] ji repo û tîpan ava bike: çi dike, çawa tê testkirin, û li ku bi gelemperî tê şikandin.',
          title: 'Konteksa min zivirîne'
        },
        'code-review': {
          body: 'Guhertina niha ji bo regresyonan, dozên taybet ên winda û testên kêm review bike. Peydan bi girîngî, bi pel û xet rapor bike.',
          title: 'Reviewkirina koda'
        },
        'implementation-plan': {
          body: 'Berî destpêkirina kodê planeke kurt a bicihkandinê binivîse: pel, rêza guhertinan, rîsk, û çawa her gav tê piştrastkirin.',
          title: 'Plana bicihkandinê'
        },
        'explain-this': {
          body: 'Şirove bike ev çawa dixebite û pelên sereke nîşan bide: xala destpêkê, herikîna daneyan, û beşên ne-diyar.',
          title: 'Vê kodê şirove bike'
        },
        'write-tests': {
          body: 'Testên ku di vê guhertinê de kêm in binivîse, diyarîkî yek ku berî çareseriyê bişike. Wan bixebite û encam nîşan bide.',
          title: 'Testên kêm binivîse'
        },
        'find-bug': {
          body: 'Dîkirina sedema [symptom]. Her carê tenê yek hîpotez ava bike, bi pîvandinê îsbat bike an tune bike, û tenê piştî wê kodê biguherîne.',
          title: 'Bug-ê bibîne'
        },
        'tighten-diff': {
          body: 'Vê guhertinê kêm bike heta piçuktirîn diff ku pirsgirêkê çareser dike. Listeya tiştên ku tu dijê bihêli û çima.',
          title: 'Diff-ê piçûk bihêle'
        },
        'scaffold-feature': {
          body: 'Scaffold-a [feature] ji serêpê heta dawiyê: modela daneyan, xala destpêkê, test û dokuman. Navê her pelê ku tu çêdikî binivîse.',
          title: 'Scaffold-a feature-ekî'
        },
        'write-readme': {
          body: 'README-yek ji bo vê projeyê binivîse: çi dike, çawa tê xebitandin, çawa tê piştrastkirin, û sînorên zanîn.',
          title: 'README-yê binivîse'
        },
        'api-endpoint': {
          body: 'Endpoint-ek ji bo [resource] zêde bike: route, validation, dozên xeletiyê û testek ji bo her dozê. Şêwazên heyî bişopîne.',
          title: 'Endpoint-ek zêde bike'
        },
        'ui-component': {
          body: ' [component] bi primitifên heyî ava bike: rewşên loading, vala, xeletî û tije, zêdekarîya keyboard-ê.',
          title: 'Component-ekî UI ava bike'
        },
        'sample-data': {
          body: 'Daneyên mînak ên rastî ji bo [entity] çêbike: 20 rêz ku dozên taybet ên ku UI divê li ber wan biseve nîşan bide.',
          title: 'Daneyên mînak çêbike'
        },
        'rename-across': {
          body: 'Navê [old name] biguherîne bo [new name] li her cih ku tê bikar anîn, di testan, belgeyan û konfigûrasyonê de. Lîsteya berê nîşan bidin.',
          title: 'Navê di hemberê kodê de biguherîne'
        },
        'extract-function': {
          body: 'Bloka [block] bi fonksiyona navdar û testê ve derxîne. Xebatê wekhev biguhezê û diyar bike çima navê rast e.',
          title: 'Fonksiyonek derxîne'
        },
        'migrate-api': {
          body: 'Mijarê [call site] bo [new API] veguherîne. Hemû cuda xebatên nîşan bidin û her yekê bi testê ve temam bikin.',
          title: 'Bo APIya nû veguherîne'
        },
        'update-deps': {
          body: 'Pêvajoya [dependency] bo vîrsiya herî nû yê hevpeyvînê biguherîne, kontrolan bixwe, û rapor bike çi têk çû bi diffê ku wisa çêkir.',
          title: 'Pêvajoyên pêşkeftinê biguherîne'
        },
        'format-pass': {
          body: 'Formatterê li [path] wekî commitê cûda bixwe da ku guherandina rastînê hêsan be. Daxwaz bike ku diff tenê formatkirin e.',
          title: 'Passê tenê formatter'
        },
        'tour-codebase': {
          body: 'Ji min re sernavê xwendinê ya vê kodê bidin: pênc pelên ku pir zêde têne şirove kirin, di rêza rast de, bi yek gotinê her yekê.',
          title: 'Serlêdana kodê'
        },
        'teach-concept': {
          body: 'Min fêr bike [concept] destpêkê ji ku ez jixwe dizanim li ser [related thing], bi nimûneke karî û şikêkek.',
          title: 'Min fêr bike koncep'
        },
        'trace-dataflow': {
          body: 'Bikêşîne [value] ji ku tê dîtinê heta ku tê hilanîn û nîşandan. Navê her şûna bi pel û fonksiyona.',
          title: 'Bikêşîne rêya daneyê'
        },
        'quiz-me': {
          body: 'Ji min re li ser [topic] çarçoveya pirsên pêncê bikin ku zêde qelew e, paşê diyar bike yên ku ez têk çû.',
          title: 'Pirsê min bike'
        },
        'reading-list': {
          body: 'Ji min re lîsteya xwendinê ya kurt li ser [topic]: çavkaniyên sereke yê pêşîn, bo her yekê çi bersiv dide û çi ne dide.',
          title: 'Lîsteya xwendinê çêke'
        },
        'profile-hotpath': {
          body: 'Profîla [path or function] bikin û sê xercên herî zêde bi hejmaran nîşan bidin. Tu tiştê ne biguherîn heta ku ölçûnê dîsa were.',
          title: 'Profîla rêya germ'
        },
        'reduce-tokens': {
          body: 'Nêzîkîya tokenê ya [prompt or request] bi nîvê kêm bike bê ku beşên ku bersivê guherandinê ne winda bikin. Berê û paşê nîşan bidin.',
          title: 'Kêmkirina nêzîkîya tokenê'
        },
        'cache-plan': {
          body: 'Cache-ê bo [call] dizayn bike: key, invalidation, riskê staleness û testê ku diyarkir ku xwendina stare ne dikare bibe.',
          title: 'Cache lê zêde bike'
        },
        'query-tuning': {
          body: '[query] ya xweştar bike û planê berî û piştî nîşan de. Eger planê nebiguhere, wê de û rawimine.',
          title: 'Pirsama saz bike'
        },
        'bundle-size': {
          body: 'Binîre [bundle] çi kîlo [size] zêde kir û bêyê guherkirina tevgerê jê bêje. Differentiyê mezinahiyê biqînî.',
          title: 'Bundle biçûk bike'
        },
        'set-tone': {
          body: 'Ji niha ve di [tone, e.g. blunt and short] de cewabê bide. Code û commit bi Îngilîzî bihêlm.',
          title: 'Tone saz bike'
        },
        'set-format': {
          body: 'Bi destpêkê encamê bide, paşê herî sê sêrên piştgirî. Ne serpereya destpêkê, ne jî kurtenavê di dawê.',
          title: 'Formata cewabê saz bike'
        },
        'define-boundaries': {
          body: 'Rêbazên van ji bo vê projeyê bînnas bike: herdem [do this], qet [do that]. Bêyê dîtana din bi ser de bihêl.',
          title: "Tiştên 'bikir' û 'nebikir' define bike"
        },
        'remember-context': {
          body: 'Vê wek contextê dirust bihêlm: [fact]. Di daneyên paşê de bêyê pirsê bi ser de bihêl.',
          title: 'Vê contextê bînnas bike'
        },
        'explain-my-style': {
          body: 'Çapên min ên dawî bixwîn û şêwaza karê min di pênc pênc de binîre, paşê bêjê çi divêt biguhere da biçûxere.',
          title: 'Şêwaza min bixwîn'
        },
        'release-checklist': {
          body: 'Lîsteya derfandinê ji bo [version] binivîs: çi hatî veqetandin, çi tê şandin, çi tê elandan, û kîjan trigger rollback.',
          title: 'Lîsteya derfandinê'
        },
        'migration-plan': {
          body: 'Plana migrasiyonê ji bo [change] binivîs: tertîba girtinan, çi bi awayê ewleh du caran dibihere, û çawa her qonaxê biqînî.',
          title: 'Plana migrasiyonê'
        },
        'test-plan': {
          body: 'Plana testê ji bo [feature] binivîs: rewşên ku girîngî ne, herî yek test ji bo herî, û kîja tu ya peyî binivîsand.',
          title: 'Plana testê'
        },
        'risk-register': {
          body: 'Risksên [plan] bişudê: qebûlik, bandora û herî girîng nîşana erê ya erzan ji bo her yekî.',
          title: 'Qeydê risksan'
        },
        'rollback-plan': {
          body: 'Plana rollbackê ji bo [change] binivîs: girtinên vegerê yên rast, çi daneyê divê were parast, û çawa were daye ku rollback xebekir.',
          title: 'Plana rollbackê'
        },
        'debug-repro': {
          body: 'Biçûdeya herî piçûk ya [bug]ê bihêjî û nîşanî de hata dike. Çîçek tune heta ku reproduksiyon bihaydar bibe.',
          title: 'Yek reproduksiyon bihêjî'
        },
        'read-stacktrace': {
          body: 'Ev stack trace bihwînî, framea yekem ku ya me ye binavzî, û bêje code li wan cî de di çi halet de bû.',
          title: 'Stack trace bihwînî'
        },
        'flaky-test': {
          body: 'Bibihwînî çima [test] fluctuante ye: kîjan e — wext, statûya hevpar an hawş? Şanaza bipêşînî, pa sebû biçîçekînî.',
          title: 'Testek fluctuante bişewle'
        },
        'env-diff': {
          body: 'Hawşan beribikirdin',
          title: 'Hawşa ku [thing] di wê de baş e bi hawşa ku têk dibe beribikirdin: versiyon, rûyên, env var, destûr.'
        },
        'recover-state': {
          body: 'Ev statû şikil e: [symptom]. Bibihwînî çi hê sax e, backupê bihêjî, pa bi her gavek yek piştî yek aştiyar biçîçekînî.',
          title: 'Statûyek şikil baş bike'
        }
      }
    }
  },
  preview: {
    diskChangedTitle: 'Pel li ser dîskê guherî',
    diskChangedBody:
      'Ev pel ji dema ku te vekir guheriye. Bi guhertoya xwe binivîse serê, an jî guhertinên xwe bavêje û dîsa bar bike?',
    overwrite: 'Binivîse serê',
    discardReload: 'Bavêje & dîsa bar bike',
    console: {
      deselect: 'Tomarê hilnebijêre',
      select: 'Tomarê hilbijêre',
      copyFailed: 'Derxistina konsolê nehat kopî kirin',
      copyEntry: 'Vê tomarê kopî bike',
      sendEntry: 'Vê tomarê bişîne gotûbêjê',
      resize: 'Mezinahiya konsola pêşdîtinê biguherîne',
      title: 'Konsola Pêşdîtinê',
      sendToChat: 'Bişîne gotûbêjê',
      copySelected: 'Hilbijartî kopî bike bo klîpboardê',
      copyAll: 'Hemûyan kopî bike bo klîpboardê',
      copy: 'Kopî bike',
      clear: 'Paqij bike',
      empty: 'Hîn peyamên konsolê tune.',
      promptHeader: 'Konsola pêşdîtinê:',
      sentTitle: 'Bo sohbetê hat şandin',
      messages: count => `${count} peyamên konsolê`,
      selected: count => `${count} hilbijartî`,
      sentMessage: count => `${count} têketina tomarê ${count === 1 ? 'y' : 'ies'} li qutiya nivîsê hat zêdekirin`
    },
    web: {
      appFailedToBoot: 'Sepana pêşdîtinê nekarî dest pê bike',
      serverNotFound: 'Server nehat dîtin',
      failedToLoad: 'Pêşdîtin nekarî were barkirin',
      tryAgain: 'Dîsa biceribîne',
      restarting: 'OpenAmer ji nû ve dest pê dike...',
      askRestart: 'Ji OpenAmer bixwaze serverê ji nû ve dest pê bike',
      restartingTitle: 'Servera pêşdîtinê ji nû ve tê destpêkirin',
      restartingMessage: 'OpenAmer di paşxanê de dixebite. Ji bo pêşketinê li konsola pêşdîtinê temaşe bike.',
      restartFailed: 'Ji nû ve destpêkirina serverê têk çû',
      hideConsole: 'Konsola pêşdîtinê veşêre',
      showConsole: 'Konsola pêşdîtinê nîşan bide',
      hideDevTools: 'Amûrên pêşdebir ên pêşdîtinê veşêre',
      openDevTools: 'Amûrên pêşdebir ên pêşdîtinê veke',
      unknownError: 'xeletiya nenas',
      restartedTitle: 'Serverê pêşdîtinê ji nû ve dest pê kir',
      reloadingNow: 'Pêşdîtin niha ji nû ve tê barkirin.',
      restartFailedTitle: 'Ji nû ve destpêkirina pêşdîtinê têk çû',
      restartFailedMessage: 'OpenAmer nikaribû serverê ji nû ve dest pê bike.',
      stillWorking:
        'OpenAmer hîn dixebite, lê hîn encama destpêkirina nû nehatiye. Dibe ku fermana serverê di pêşiyê de bixebite.',
      workspaceReloading: 'Qada xebatê guherî, pêşdîtin tê nûkirin',
      moduleMimeDescription:
        'Skrîptên modulan bi cureya MIME ya çewt tên pêşkêşkirin. Ev bi gelemperî tê wê wateyê ku servereke pelan a statîk li şûna servera pêşvebirinê ya projeyê sepaneke Vite/React pêşkêş dike.',
      lookingRestart: taskId => `OpenAmer li serverek pêşdîtinê digere ku ji nû ve were destpêkirin (${taskId})`,
      startRestartFailed: message => `Dest bi ji nû ve destpêkirina serverê nehat kirin: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ji nû ve destpêkirina serverê pêşdîtinê qedand${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ji nû ve destpêkirina serverê têk çû: ${message}`,
      fileChanged: url => `Pel guherî, pêşdîtin tê nûkirin: ${url}`,
      filesChanged: (count, url) => `${count} guhertinên pelan, pêşdîtin tê nûkirin: ${url}`,
      watchFailed: message => `Nikaribû pelê pêşdîtinê bişopîne: ${message}`,
      loadFailedConsole: (code, message) => `Barkirin têk çû${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Nikaribû bigihîje rûpela pêşdîtinê.',
      openTarget: url => `Veke ${url}`,
      fallbackTitle: 'Pêşdîtin'
    },
    tab: 'Pêşdîtin',
    closeTab: label => `Bigre ${label}`,
    closeOthers: 'Yên din bigre',
    closeToRight: 'Yên li rastê bigre',
    closeAll: 'Hemûyan bigre',
    closePane: 'Panela pêşdîtinê bigre',
    loading: 'Pêşdîtin tê barkirin',
    unavailable: 'Pêşdîtin ne berdest e',
    opening: 'Tê vekirin...',
    hide: 'Veşêre',
    openPreview: 'Pêşdîtinê veke',
    openInBrowser: 'Di gerokê de veke',
    linkHint: 'Ji bo panela pêşdîtinê ⌘/Ctrl bikirtînin',
    sourceLineTitle: 'Bikirtînin da hilbijêrin · shift-bikirtînin da dirêj bikin · bikişînin ber bi berhevkarê',
    source: 'ÇAVKANÎ',
    renderedPreview: 'PÊŞDITIN',
    diff: 'CIYAWÎ',
    unknownSize: 'Mezinahî nenas',
    binaryTitle: 'Ev wek pelê binary xuya dike',
    binaryBody: label => `Pêşdîtina ${label} dibe ku nivîsa nexwendewar nîşan bide.`,
    largeTitle: 'Ev pel mezin e',
    largeBody: (label, size) => `${label} ${size} ye. OpenAmer tenê 512 KB yên pêşîn nîşan dide.`,
    previewAnyway: 'Dîsa jî pêşdîtinê bike',
    truncated: '512 KB yên pêşîn têne nîşandan.',
    noInlineTitle: 'Pêşdîtina navrêz tune',
    noInlineBody: mimeType => `${mimeType || 'This file type'} hîn jî dikare wek kontekst were pêvekirin.`,
    edit: 'Biguherîne',
    editing: 'Guherandin',
    unsavedChanges: 'Guhertinên netomarkirî',
    saveFailed: message => `Tomar nehat kirin: ${message}`
  },
  assistant: {
    clarify: {
      skipped: 'Derbasbû',
      continueLabel: 'Berdewam bike',
      lateAnswerTip: 'Vê bersivê wek peyama şopînê reşnivîs bike',
      lateAnswerHint: 'Ev daxwaz êdî li bendê nîne. Vebijêrekê hilbijêre da ku wê wek peyama şopînê reşnivîs bike.',
      notReady: 'Daxwaza zelalkirinê hîn amade nîne',
      gatewayDisconnected: 'Dergehê OpenAmer ne girêdayî ye',
      sendFailed: 'Bersiva zelalkirinê nehat şandin',
      loadingQuestion: 'Pirs tê barkirin…',
      other: 'Ya din (bersiva xwe binivîse)',
      placeholder: 'Bersiva xwe binivîse…',
      skip: 'Derbas bike',
      lateAnswer: (question, choice) => `Derbarê: "${question}" — bersiva min: ${choice}`
    },
    tool: {
      code: 'Kod',
      copyCode: 'Kodê kopî bike',
      renderingImage: 'Wêne tê çêkirin',
      copyOutput: 'Encamê kopî bike',
      copyCommand: 'Fermanê kopî bike',
      copyContent: 'Naverokê kopî bike',
      copyUrl: "URL'yê kopî bike",
      copyResults: 'Encamên kopî bike',
      copyQuery: 'Pirsê kopî bike',
      copyFile: 'Pelê kopî bike',
      copyPath: 'Rêçê kopî bike',
      outputAlt: 'Derketina amûrê',
      rawResponse: 'Bersiva xav',
      copyActivity: 'Çalakiyê kopî bike',
      recoveredOne: 'Piştî 1 gava têkçûyî hate vegerandin',
      failedOne: '1 gav têk çû',
      statusRunning: 'Tê meşandin',
      statusError: 'Çewtî',
      statusRecovered: 'Hate vegerandin',
      statusDone: 'Qediya',
      actions: {
        read: 'Hate xwendin',
        reading: 'Tê xwendin',
        opened: 'Hate vekirin',
        opening: 'Tê vekirin',
        failedToOpen: 'Vekirin têk çû',
        searched: 'Lêgerîn hat kirin',
        searching: 'Lêgerîn tê kirin',
        ran: 'Hat xebitandin',
        running: 'Tê xebitandin',
        ranCode: 'Kod hat xebitandin',
        runningCode: 'Skrîptkirin'
      },
      prefixes: {
        browser: 'Gerok',
        web: 'Malper'
      },
      titles: {
        browser_click: {
          done: 'Hêmana rûpelê hat tikandin',
          pending: 'Hêmana rûpelê tê tikandin',
          pendingAction: 'Tê tikandin'
        },
        browser_fill: {
          done: 'Qada formê dagirt',
          pending: 'Qada formê tê dagirtin',
          pendingAction: 'Dagirtin'
        },
        browser_navigate: {
          done: 'Rûpel vebû',
          pending: 'Rûpel tê vekirin',
          pendingAction: 'Vekirin'
        },
        browser_snapshot: {
          done: 'Wêneya rûpelê hat girtin',
          pending: 'Wêneya rûpelê tê girtin',
          pendingAction: 'Tê girtin'
        },
        browser_take_screenshot: {
          done: 'Dîmena ekranê hat girtin',
          pending: 'Dîmena ekranê tê girtin',
          pendingAction: 'Tê girtin'
        },
        browser_type: {
          done: 'Li ser rûpelê hat nivîsandin',
          pending: 'Li ser rûpelê tê nivîsandin',
          pendingAction: 'Tê nivîsandin'
        },
        clarify: {
          done: 'Pirs hat kirin',
          pending: 'Pirs tê kirin',
          pendingAction: 'Pirs kirin'
        },
        cronjob: {
          done: 'Karê cron',
          pending: 'Karê cron tê plankirin',
          pendingAction: 'Plankirin'
        },
        edit_file: {
          done: 'Pel hat sererastkirin',
          pending: 'Pel tê sererastkirin',
          pendingAction: 'Sererastkirin'
        },
        execute_code: {
          done: 'Kod hat xebitandin',
          pending: 'Skrîptkirin',
          pendingAction: 'Skrîptkirin'
        },
        image_generate: {
          done: 'Wêne çêkir',
          pending: 'Wêne tê çêkirin',
          pendingAction: 'Tê çêkirin'
        },
        list_files: {
          done: 'Pel rêz kirin',
          pending: 'Pel têne rêzkirin',
          pendingAction: 'Rêzkirin'
        },
        patch: {
          done: 'Pel patch kir',
          pending: 'Pel tê patchkirin',
          pendingAction: 'Patchkirin'
        },
        read_file: {
          done: 'Pelê bixwîne',
          pending: 'Pel tê xwendin',
          pendingAction: 'Xwendin'
        },
        search_files: {
          done: 'Li pelan hate gerîn',
          pending: 'Li pelan tê gerîn',
          pendingAction: 'Lêgerîn'
        },
        session_search_recall: {
          done: 'Li dîroka danişînê hate gerîn',
          pending: 'Li dîroka danişînê tê gerîn',
          pendingAction: 'Lêgerîn'
        },
        terminal: {
          done: 'Ferman hate xebitandin',
          pending: 'Ferman tê xebitandin',
          pendingAction: 'Dimeşe'
        },
        todo: {
          done: 'Erkên nûkirî',
          pending: 'Erk tên nûkirin',
          pendingAction: 'Tê nûkirin'
        },
        vision_analyze: {
          done: 'Wêne hate analîzkirin',
          pending: 'Wêne tê analîzkirin',
          pendingAction: 'Tê analîzkirin'
        },
        web_extract: {
          done: 'Malper hate xwendin',
          pending: 'Malper tê xwendin',
          pendingAction: 'Tê xwendin'
        },
        web_search: {
          done: 'Li webê hate lêgerîn',
          pending: 'Li webê tê lêgerîn',
          pendingAction: 'Lêgerîn'
        },
        write_file: {
          done: 'Pel hate guherandin',
          pending: 'Pel tê guherandin',
          pendingAction: 'Guherandin'
        }
      },
      recoveredMany: count => `Piştî ${count} gavên têkçûyî sererast bû`,
      failedMany: count => `${count} gav têkçûn`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Dixebitîne ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Dixebitîne ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Danişîn tê barkirin',
      showEarlier: 'Peyamên berê nîşan bide',
      loadingResponse: 'OpenAmer bersivekê bar dike',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Difikire',
      today: time => `Îro, ${time}`,
      yesterday: time => `Duh, ${time}`,
      copy: 'Kopî',
      refresh: 'Nûve bike',
      moreActions: 'Zêdetir çalakî',
      branchNewChat: 'Di sohbeta nû de şax bike',
      dismissError: 'Çewtiyê bigire',
      readAloudFailed: 'Xwendina bi deng têk çû',
      preparingAudio: 'Deng tê amadekirin...',
      stopReading: 'Xwendinê rawestîne',
      readAloud: 'Bi deng bixwîne',
      editMessage: 'Mesajê biguherîne',
      expandMessage: 'Mesajê berfireh bike',
      scrollToBottom: 'Bikişîne binî',
      stop: 'Bisekine',
      restorePrevious: 'Vegerîne xala kontrolê ya berê',
      restoreCheckpoint: 'Vegerîne xala kontrolê',
      restoreFromHere: 'Vegerîne xala kontrolê — ji vê daxwazê dîsa bimeşîne',
      restoreTitle: 'Vegerîne vê xala kontrolê?',
      restoreBody: 'Her tişt piştî vê daxwazê ji gotûbêjê tê rakirin, û daxwaz dîsa ji vir ve dimeşe.',
      restoreConfirm: 'Vegerîne & dîsa bimeşîne',
      restoreNext: 'Vegerîne xala kontrolê ya paşê',
      goForward: 'Pêş ve here',
      sendEdited: 'Peyama sererastkirî bişîne',
      attachingFile: 'Tê pêvekirin…'
    },
    approval: {
      gatewayDisconnected: 'Dergehê OpenAmer nehatiye girêdan',
      sendFailed: 'Bersiva pejirandinê nehat şandin',
      run: 'Bimeşîne',
      command: 'Ferman',
      moreOptions: 'Zêdetir vebijarkên pejirandinê',
      allowSession: 'Vê danişînê destûr bide',
      alwaysAllowMenu: 'Her dem destûr bide…',
      jumpToApproval: 'Pejirandin pêwîst e',
      reject: 'Red bike',
      alwaysTitle: 'Her dem destûrê bide vê fermanê?',
      alwaysDescription: pattern =>
        `Ev şêwaza “${pattern}” li lîsteya destûrê ya daîmî zêde dike (~/.openamer/config.yaml). OpenAmer dîsa ji bo fermanên wek vê napirse — ne di vê danişînê de û ne jî di danişîneke pêşerojê de.`,
      alwaysAllow: 'Her dem destûr bide'
    }
  },
  common: {
    apply: 'Bisepîne',
    back: 'Paşve',
    save: 'Tomar bike',
    saving: 'Tê tomarkirin…',
    cancel: 'Betal',
    change: 'Biguhêre',
    choose: 'Hilbijêre',
    clear: 'Paqij bike',
    close: 'Bigire',
    collapse: 'Pititîne',
    confirm: 'Piştrast bike',
    connect: 'Girêde',
    connecting: 'Tê girêdan',
    continue: 'Berdewam bike',
    copied: 'Hat kopîkirin',
    copy: 'Kopî bike',
    copyFailed: 'Kopîkirin serneket',
    delete: 'Jê bibe',
    docs: 'Belge',
    done: 'Temam',
    error: 'Çewtî',
    expand: 'Berfireh bike',
    failed: 'Serneket',
    formatJson: 'JSON formatê bike',
    free: 'Belaş',
    loading: 'Tê barkirin…',
    notSet: 'Saz nebû',
    refresh: 'Nûve bike',
    remove: 'Rake',
    replace: 'Biguherîne',
    retry: 'Dîsa biceribîne',
    run: 'Bixebitîne',
    send: 'Bişîne',
    set: 'Dabîne',
    skip: 'Derbas bike',
    update: 'Nûjen bike',
    tryHint: term => `Biceribîne “${term}”`,
    on: 'Çalak',
    off: 'Neçalak'
  },
  fileMenu: {
    revealFinder: 'Di Finder de nîşan bide',
    revealExplorer: 'Di File Explorer de nîşan bide',
    revealFileManager: 'Peldanka tê de veke',
    revealInSidebar: 'Di dara pelan de nîşan bide',
    copyPath: 'Rêçê kopî bike',
    copyRelativePath: 'Rêça têkildar kopî bike',
    rename: 'Nav biguherîne…',
    delete: 'Jê bibe',
    renameTitle: 'Nav biguherîne',
    renameLabel: 'Navê nû',
    deleteTitle: name => `Jêbirin ${name}?`,
    deleteBody: 'Ew ê were avêtin Çopê — tu dikarî ji wir vejînî.',
    pathCopied: 'Rêç hat kopîkirin'
  },
  boot: {
    ready: 'OpenAmer Desktop amade ye',
    desktopBootFailedWithMessage: message => `Çalakîya desktopê serneket: ${message}`,
    steps: {
      connectingGateway: 'Girêdana gatewayê desktopê zindî',
      loadingSettings: 'Mîhengên OpenAmer bar dike',
      loadingSessions: 'Bar kirina sesyonên dawî',
      startingDesktopConnection: 'Destpêkirina girêdana desktopê',
      startingOpenAmerDesktop: 'Destpêkirina OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Proceya paşîn a OpenAmer derket.',
      backgroundExitedDuringStartup: 'Proceya paşîn a OpenAmer di destpêkê de derket.',
      backendStopped: 'Backend stop kir.',
      desktopBootFailed: 'Çalakîya desktopê serneket',
      gatewayConnectionLost: 'Girêdana gatewayê winda bû',
      gatewaySignInRequired: 'Pêdivî ye ku gatewayê têkevin',
      ipcBridgeUnavailable: 'Brîdgera IPC ya desktopê ne heye.'
    },
    failure: {
      title: 'OpenAmer nikaribû dest pê bike',
      description:
        'Gatewayê paşîn nehatiye çêkirin. Ji bo çarenûsê yên jêrîn yên yekê biceribîne. Tu tişt li vir ne ku sohbetên an mîhengên te jêbirin.',
      remoteTitle: 'Pêdivî ye ku gatewayê dûr têkevin',
      remoteDescription:
        'Xebata gatewayê dûrê te derket. Ji nû ve têkevin da ku vegere. Tu tişt li vir ne ku sohbetên an mîhengên te jêbirin.',
      retry: 'Dîsa biceribîne',
      repairInstall: 'Sazkirina çêkirinê',
      useLocalGateway: 'Bikaranîn gatewayê herêmî',
      gatewaySettings: 'Mîhengên gatewayê',
      back: 'Paş',
      openLogs: 'Vekirina rojnameyên',
      repairHint: 'Sazkirina çêkirinê installerê dide dest pê dikin û dikare çend deqeyan li ser komputera nû were.',
      remoteSignInHint: signInLabel =>
        `Ji xebata ku têkevinê browserê dûrê têkeve, paşê ${signInLabel} veke. Bikarhêner gatewayê herêmî bikar bîne da ku backendê têkildarê veguherîne.`,
      signOutAndSignIn: 'Têkeve & têkeve',
      remoteFailureHint:
        'URL-ya gatewayê kontrol bike û têkeve di mîhengên gatewayê de, an jî bi gatewayê herêmî veguherîne.',
      hideRecentLogs: 'Rojnameyên dawî veşêre',
      showRecentLogs: 'Rojnameyên dawî nîşan bide',
      signedInTitle: 'Têkeve',
      signedInMessage: 'Dîsa girêdana gatewayê dûrê dike…',
      signInIncompleteTitle: 'Têkeve ne temam',
      signInIncompleteMessage: 'Pencereya têkevinê qet kirin berî ku nasnameya temam bû.',
      signInFailed: 'Têkeve serneket',
      signInToRemoteGateway: 'Têkeve gatewayê dûrê',
      signInWithProvider: provider => `Têkeve bi ${provider}`,
      identityProvider: 'pêşkêşkerê nasnameya te'
    }
  },
  notifications: {
    region: 'Agahdarî',
    hide: 'Veşêre',
    show: 'Nîşan bide',
    more: count => `${count} zêdetir ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Hemû jêbirin',
    dismiss: 'Barkirina ragihandinê jêbirin',
    details: 'Detay',
    copyDetail: 'Kopîya detayê',
    copyDetailFailed: 'Nikare detailê ragihandinê kopî bike',
    backendOutOfDateTitle: 'Backendê paşîn kevneşop e',
    backendOutOfDateMessage:
      'Backendê OpenAmerê te kevneşop e ji bo vê çêkirina desktopê û dikare ne bi rastî bixebite. Nûve bike da ku wan bi hev re were.',
    installMethodUnsupportedTitle: 'Metoda sazkirinê nayê destekirin',
    updateOpenAmer: 'Nûve bike OpenAmer',
    updateReadyTitle: 'Nûveya amade',
    updateReadyMessage: count => `${count} guherîna nû ${count === 1 ? '' : 's'} berdest e.`,
    seeWhatsNew: 'Bibîne çi nû ye',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT pêdivî ye ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs API key-ê red kir (401).',
      gatewayAuthFailed: 'Nasnameya gatewayê serneket — API_SERVER_KEY-ê xwe kontrol bike.',
      methodNotAllowed:
        'Backendê desktopê daxwaza te red kir (405 Method Not Allowed). Ji bo çêkirina OpenAmer Desktopê dîsa dest pê bike.',
      microphonePermission: 'Destûra mikrofonê red kir.',
      openaiRejectedApiKey: 'OpenAI API key-ê red kir.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API key-ê red kir (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS pêdivî ye VOICE_TOOLS_OPENAI_KEY an OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Speech-to-text-ê saz bike da ku moda dengê bikar bîne.',
      couldNotStartSession: 'Nikare sesyonê dengê dest pê bike',
      microphoneAccessDenied: 'Gihîştina mîkrofonê hate redkirin.',
      microphoneConstraintsUnsupported: 'Sînorkirinên mîkrofonê ji aliyê vê cîhazê ve nayên piştgirîkirin.',
      microphoneFailed: 'Mîkrofon têk çû.',
      microphoneInUse: 'Mîkrofon jixwe ji aliyê sepaneke din ve tê bikar anîn.',
      microphonePermissionDenied: 'Mewene microphone radest kir.',
      microphoneStartFailed: 'Destpêkirina tomarkirina microphone nekrîye.',
      microphoneUnsupported: 'Ev runtime tomarkirina microphone piştgiri nakêşe.',
      noMicrophone: 'Hîç microphoneyek nehat dîtin.',
      noSpeechDetected: 'Hîç axaftinê nehat dîtin',
      playbackFailed: 'Dilîzîna ses şîşt',
      recordingFailed: 'Tomarkirina ses şîşt',
      transcriptionFailed: 'Transkripsiyona ses şîşt',
      transcriptionUnavailable: 'Transkripsiyona ses hînû nehatîye.',
      tryRecordingAgain: 'Dûbare tomarkirin.',
      unavailable: 'Ses nehatîye'
    },
    native: {
      approvalTitle: 'Razîname pêwîst e',
      approveAction: 'Razî bike',
      rejectAction: 'Red bike',
      inputTitle: 'Dane pêwîst in',
      inputBody: 'OpenAmer dişope wekîlnameya te.',
      turnDoneTitle: 'OpenAmer kochî',
      turnDoneBody: 'Wekîlname amade ye.',
      turnErrorTitle: 'Sêranî şîşt',
      backgroundDoneTitle: 'Karê paşve kochî',
      backgroundFailedTitle: 'Karê paşve şikestî',
      creditsTitle: 'Kredî'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendêringa softwerê çalak e — monitora dûrxane tune kiriye (${reason}). Zûbûna GPU vekirîye ji bo parastina şîranî.`
  },
  billingBlock: {
    titleOpenamer: 'Kredîyên OpenAmer dawî bûne',
    titleProvider: provider => `Kredî dawî bûne — ${provider}`,
    fallbackMessage: 'Hesab kredî nayê. Zêde bike kredî.',
    openBilling: 'Vekirina fature',
    addCredits: 'Zêde bike kredî',
    dismiss: 'Rêz bike'
  },
  titlebar: {
    hideSidebar: 'Şûna lave şardine',
    showSidebar: 'Şûna lave nîşan bide',
    search: 'Lêgerîn',
    searchTitle: 'Lêgerîn sesîyon, nîşan, veavakirinan',
    swapSidebarSides: 'Laşîyên lave veguherîne',
    swapSidebarSidesTitle: 'Laşîyên sesîyon û geroka pelan veguherîne',
    hideRightSidebar: 'Şûna lave ya rast şardine',
    showRightSidebar: 'Şûna lave ya rast nîşan bide',
    muteHaptics: 'Haptîk bêdeng bike',
    unmuteHaptics: 'Haptîk deng bike',
    openSettings: 'Rêziknameyê vekirin',
    openStarmap: 'Grafî yadkar veke',
    openKeybinds: 'Kurtkên klavye',
    layoutEditor: 'Dewirkerê layout',
    layoutEditorTitle: 'Dewirkerê layout — ⌘-klik layoutî reset dike',
    minimize: 'Biçûk bike',
    maximize: 'Mezin bike',
    closeWindow: 'Bigire'
  },
  language: {
    label: 'Ziman',
    description: 'Zimanê ku ji bo têkiliyê desktopê hilbijêre.',
    saving: 'Zimanê têne tomarkirin…',
    saveError: 'Nûvekirina zimanê serneket',
    switchTo: 'Zimanê guherîn',
    searchPlaceholder: 'Zimanên bigere…',
    noResults: 'Zimanek hatin dîtin'
  },
  starmap: {
    title: 'Grafa bîrê',
    subtitle: (nodes, clusters) => `${nodes} jêhatî di ${clusters} kategoriyan de`,
    close: 'Grafa bîrê bigire',
    refresh: 'Nû bike',
    memory: 'Bîr',
    filterAll: 'Hemû',
    filterUsed: 'Bikaranî',
    filterLearned: 'Fêrbûyî',
    viewGraph: 'Graf',
    loadFailed: 'Grafa bîrê nehat barkirin',
    loading: 'Tê barkirin…',
    emptyTitle: 'Hêj tiştek nehatiye fêrbûn',
    emptyDesc: 'Dema OpenAmer ji bo karê te jêhatîbûn û bîranînan ava dike, ew li vir xuya dibin.',
    share: 'Nexşeyê parve bike',
    shareHint:
      'Ji bo parvekirina vê nexşeyê kodê kopî bike, an ji bo barkirinê kodekê pê ve bike. Ew tenê bicihkirinê dihewîne, ne nivîsa bîranîn an jêhatîbûnên te.',
    shareTitle: 'Nexşeyê têxe / derxe',
    sharePlaceholder: 'Kodeke nexşeyê pê ve bike…',
    copy: 'Koda nexşeyê kopî bike',
    copied: 'Hat kopîkirin!',
    importMap: 'Nexşeyek têxe hundir',
    importBtn: 'Bar bike',
    importEmpty: 'Ji bo barkirinê kodek nexşeyê pê ve bike.',
    importSuccess: nodes => `Nexşeyek bi ${nodes} ${nodes === 1 ? 'node' : 'nodes'} hat barkirin.`,
    importedBadge: 'nexşeya têxistî',
    resetToMine: 'Vegere nexşeya min'
  },
  agents: {
    close: 'Ajanan bigire',
    title: 'Dara çêkirina ajanan',
    subtitle: 'Çalakiya zindî ya binajanan ji bo dora heyî.',
    emptyTitle: 'Binajanên zindî tune ne',
    emptyDesc: 'Dema ku di dorekê de kar tê parvekirin, ajanên binî pêşveçûna xwe li vir zindî nîşan didin.',
    running: 'Dixebite',
    failed: 'Têk çû',
    done: 'Qediya',
    streaming: 'Tê herikandin',
    files: 'Pel',
    moreFiles: count => `+${count} pelên din`,
    delegation: index => `Erkdayîn ${index}`,
    workers: count => `${count} karker`,
    workersActive: count => `${count} çalak`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} çalak`,
    failedCount: count => `${count} têk çûn`,
    toolsCount: count => `${count} amûr`,
    filesCount: count => `${count} pel`,
    updatedAgo: age => `${age} hate nûkirin`,
    ageNow: 'niha',
    ageSeconds: seconds => `berî ${seconds} çirkeyan`,
    ageMinutes: minutes => `berî ${minutes} deqîqeyan`,
    ageHours: hours => `berî ${hours} saetan`,
    ageDays: days => `berî ${days} rojan`,
    durationSeconds: seconds => `${seconds} çirke`,
    durationMinutes: (minutes, seconds) => `${minutes} deqîqe ${seconds} çirke`,
    tokens: value => `${value} nîşane`
  },
  statusStack: {
    agents: 'Ajan',
    background: count => `${count} Paşrû`,
    subagents: count => `${count} Bineajan${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Erk ${done}/${total}`,
    running: 'Dimeşe',
    stop: 'Bisekine',
    dismiss: 'Paşguh bike',
    exit: code => `derkeve ${code}`,
    coding: {
      title: 'Dara xebatê',
      noBranch: 'Şax tune',
      detached: 'Veqetandî',
      clean: 'Paqij',
      changed: count => `${count} guhertî`,
      ahead: count => `${count} li pêş`,
      behind: count => `${count} li paş`,
      review: 'Nirxandin',
      close: 'Bigire',
      openChanges: 'Guhertinan veke',
      openFile: 'Pelê veke',
      stage: 'Qonax bike',
      unstage: 'Ji qonaxê derxe',
      stageAll: 'Hemûyan qonax bike',
      viewAsTree: 'Wek darê bibîne',
      viewAsList: 'Wek lîsteyê bibîne',
      revert: 'Vegerîne',
      revertAll: 'Hemûyan vegerîne',
      revertConfirm: 'Guhartinên vê pelê betal bike û wê vegerîne rewşa qeydkirî? Ev nayê vegerandin.',
      revertAllConfirm: 'Hemû guhartinan betal bike û pelan vegerîne rewşa qeydkirî? Ev nayê vegerandin.',
      staged: 'Qonaxkirî',
      noChanges: 'Tu guhartin tune',
      notRepo: 'Ev ne depoyeke git e',
      noDiff: 'Cudahî tune ku were nîşandan',
      scopeUncommitted: 'Necommitkirî',
      scopeBranch: 'Şax',
      scopeLastTurn: 'Dora dawî',
      commit: 'Commit bike',
      commitAndPush: 'Commit bike & Push bike',
      commitPlaceholder: 'Peyam (⌘↵ ji bo commit kirinê)',
      generateCommitMessage: 'Peyama commitê çêke',
      stopGenerating: 'Çêkirinê rawestîne',
      createPr: 'PR çêke',
      openPr: 'PR veke',
      ghMissing: 'GitHub CLI (gh) saz bike û têkeve da ku PRan veke',
      agentShip: 'Ji OpenAmer bixwaze PR veke',
      agentShipPrompt:
        'Guhertinên heyî binirxîne, bi peyama conventional-commit a zelal commit bike, şaxê push bike, û pull request veke.',
      newBranch: 'Şaxa nû',
      branchOffFrom: base => `Şaxa nû ji ${base}`,
      switchTo: branch => `Biguhere bo ${branch}`,
      switchFailed: branch => `Nikarî biguhere bo ${branch}`,
      worktrees: 'Darên xebatê'
    }
  },
  onboarding: {
    headerTitle: 'Werin em te bi OpenAmer Agent saz bikin',
    headerDesc: 'Ji bo dest bi sohbetê bikî, dabînkerek modelê girêde. Piraniya vebijarkan bi yek klîkê têne kirin.',
    preparingInstall: 'OpenAmer sazkirinê temam dike. Ev bi gelemperî di cara yekem de kêmtir ji deqeyekê digire.',
    starting: 'OpenAmer dest pê dike…',
    lookingUpProviders: 'Li dabînkeran digere...',
    collapse: 'Kemçik bike',
    otherProviders: 'Dabînkerên din',
    haveApiKey: 'Min kilîta API heye',
    chooseLater: 'Paşê dabînkerek hilbijêrim',
    recommended: 'Pêşniyarkirî',
    connected: 'Girêdayî',
    featuredPitch: 'Abonetiyek, 300+ modelên pêşeng — awayê pêşniyarkirî ji bo xebitandina OpenAmer',
    fireworksPitch: 'API-ya modela rasterast — modelên pêşeng ên li ser Fireworks',
    openRouterPitch: 'Yek tuş, hezar model — standardek bi xweş',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modelê bi rast',
        description: 'Gihîştina rast bi modelên ku Fireworks AI host dikin.'
      },
      openrouter: {
        short: 'Yek tuş, pir model',
        description: 'Li ser yek tuş hezar model host dike. Standardek baş bo sazkirina nû.'
      },
      openai: {
        short: 'Modelên klasê GPT',
        description: 'Gihîştina rast bi modelên OpenAI.'
      },
      gemini: {
        short: 'Modelên Gemini',
        description: 'Gihîştina rast bi modelên Google Gemini.'
      },
      xai: {
        short: 'Modelên Grok',
        description: 'Gihîştina rast bi modelên xAI Grok.'
      },
      local: {
        short: 'Xwe-hostkirî',
        description:
          'OpenAmer bi end-pointê xwe-hostkirî an jî herêmî ku bi OpenAI re têkildar e (vLLM, llama.cpp, Ollama, hwd.)'
      }
    },
    backToSignIn: 'Vegere ser têketin',
    getKey: 'Tuşek bistîne',
    replaceCurrent: 'Nirxê heyî biguherîne',
    pasteApiKey: 'API keyê binivîse',
    localApiKeyPlaceholder: 'API key (hêjayî — tenê heke end-pointê te hewce be)',
    couldNotSave: 'Nekaribû belgeyê tomarkirin.',
    connecting: 'Têkiliyê dike',
    update: 'Nûve bike',
    flowSubtitles: {
      pkce: 'Gelekê browserê te veke bo têketin, paşê li vir bidomîne',
      device_code: 'Rûpela kontrolkirinê di browserê te de veke — OpenAmer bi xwe têkiliya dike',
      external: 'Têkiliya yek car di terminalê te de bike, paşê vegere chat'
    },
    startingSignIn: provider => `Têkiliya destpêkirina bo ${provider}...`,
    verifyingCode: provider => `Kodê te bi ${provider} kontrol dike...`,
    connectedProvider: provider => `${provider} hate girêdan`,
    connectedPicking: provider => `${provider} hate girêdan. Modela bingehîn tê hilbijartin...`,
    signInFailed: 'Têkiliya serneket. Dîsa biceribîne.',
    pickDifferentProvider: 'Pêşkêşkerê din hilbijêre',
    signInWith: provider => `Têkiliya bi ${provider}`,
    openedBrowser: provider => `Em ${provider} di browserê te de veke.`,
    authorizeThere: 'OpenAmer li vir destûr bidin.',
    copyAuthCode: 'Kodê destûrê kopî bike û li jêr binivîse.',
    pasteAuthCode: 'Kodê destûrê binivîse',
    reopenAuthPage: 'Rûpela destûrê nû veke',
    autoBrowser: provider =>
      `Em ${provider} di browserê te de veke. OpenAmer li vir destûr bidin û bi xwe têkiliya dike — tiştek kopî an binivîse ne hewce.`,
    reopenSignInPage: 'Rûpela têkiliya nû veke',
    waitingAuthorize: 'Li benda destûrê te...',
    externalPending: provider =>
      `${provider} bi CLI ya xwe têketinê dike. Vê fermanê di termînalê de bimeşîne, paşê vegerî û "Ez têketim" hilbijêre:`,
    signedIn: 'Ez têkiliya kirim',
    deviceCodeOpened: provider => `Em ${provider} di browserê te de veke. Ev kod li vir binivîse:`,
    reopenVerification: 'Rûpela kontrolkirinê nû veke',
    copy: 'Kopî bike',
    defaultModel: 'Modela standard',
    freeTier: 'Sînora belaş',
    pro: 'Pêşketî',
    free: 'Belaş',
    price: (input, output) => `${input} têketin / ${output} derketin ji bo her Mtok`,
    change: 'Biguhêre',
    startChatting: 'Destpêk',
    docs: provider => `${provider} belge`
  },
  modelPicker: {
    title: 'Modelê biguherîne',
    current: 'heyî:',
    unknown: '(ne zanîn)',
    search: 'Pêşkêşker û modelan filtr bike...',
    noModels: 'Modelek nehat dîtin.',
    addProvider: 'Pêşkêşkerê zêde bike',
    loadFailed: 'Nekaribû modelan barkirin',
    noAuthenticatedProviders: 'Pêşkêşkerên têketî ne.',
    pro: 'Pêşketî',
    proNeedsSubscription: 'Modelên Pro hewce dikin ku aboneya OpenAmer bi pereyê be.',
    free: 'Belaş',
    freeTier: 'Sînora belaş',
    priceTitle: 'Nirxa têketin / derketin per milion token',
    wasPrice: 'bû'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Modelan bigere',
    noAuthenticatedProviders: 'Pêşkêşkerên têketî ne.',
    addProvider: 'Pêşkêşkerê zêde bike…'
  },
  shell: {
    windowControls: 'Kontrolên pencereyê',
    paneControls: 'Kontrolên panelê',
    appControls: 'Kontrolên sepanê',
    modelMenu: {
      search: 'Modelan bigere',
      noModels: 'Ti model nehat dîtin',
      editModels: 'Modelan biguherîne…',
      refreshModels: 'Modelan nûve bike',
      fast: 'Bilez'
    },
    modelOptions: {
      noOptions: 'Ji bo vê modelê ti vebijêrk tune',
      options: 'Vebijêrk',
      thinking: 'Difikire',
      fast: 'Bilez',
      effort: 'Hewl',
      minimal: 'Kêmtirîn',
      low: 'Kêm',
      medium: 'Navîn',
      high: 'Bilind',
      xhigh: 'Pir Bilind',
      max: 'Herî Zêde',
      ultra: 'Pir Zêde',
      updateFailed: 'Nûvekirina vebijarka modelê serneket',
      fastFailed: 'Nûvekirina moda bilez serneket'
    },
    gatewayMenu: {
      gateway: 'Dergeh',
      connected: 'Girêdayî',
      connecting: 'Tê girêdan',
      offline: 'Negirêdayî',
      inferenceReady: 'Inferens amade ye',
      inferenceNotReady: 'Inferens neamade ye',
      checkingInference: 'Inferens tê kontrolkirin',
      disconnected: 'Qut bû',
      openSystem: 'Panela pergalê veke',
      connection: label => `Girêdan: ${label}`,
      recentActivity: 'Çalakiya dawî',
      viewAllLogs: 'Hemû tomaran bibîne →',
      messagingPlatforms: 'Platformên peyamê'
    },
    approvalMode: {
      title: 'Moda pejirandinê',
      ariaLabel: mode => `Moda pejirandinê: ${mode}`,
      manual: 'Destan',
      manualDescription: 'Berî kiryarên ku pejirandinê hewce dikin bipirse',
      smart: 'Jîr',
      smartDescription: 'Bi otomatîkî kiryaran binirxîne û dema pêwîst be bipirse',
      off: 'Girtî',
      offDescription: 'Bêyî daxwazên pejirandinê bimeşe'
    },
    statusbar: {
      unknown: 'nayê zanîn',
      restart: 'dîsa dest pê bike',
      update: 'nûve bike',
      updateInProgress: 'Nûvekirin didome',
      commitsBehind: (count, branch) => `${count} peyman ${count === 1 ? '' : 's'} paş ${branch}`,
      desktopVersion: version => `OpenAmer Sermase versiyon ${version}`,
      backendVersion: version => `Paşxane v${version}`,
      clientLabel: version => `klîent v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Dûr: ${host}`,
      connectionCloud: host => `Ewrî: ${host}`,
      connectionCloudTooltip: host => `Girêdayî ye bi Ewrîya OpenAmer li ${host} · ji bo rêvebirinê bikirtînin`,
      connectionSshTooltip: host => `Bi SSH-yê ve girêdayî ye bi ${host} · ji bo rêvebirinê bikirtînin`,
      connectionRemoteTooltip: host => `Bi paşxaneya dûr ${host} ve girêdayî ye · ji bo rêvebirinê bikirtînin`,
      backendLabel: version => `paşxane v${version}`,
      commit: sha => `peyman ${sha}`,
      branch: branch => `liq ${branch}`,
      closeCommandCenter: 'Navenda Fermanan bigre',
      openCommandCenter: 'Navenda Fermanan veke',
      showTerminal: 'Termînal nîşan bide',
      hideTerminal: 'Termînal veşêre',
      gateway: 'Dergeh',
      gatewayReady: 'amade',
      gatewayNeedsSetup: 'sazkirin pêwîst e',
      gatewayChecking: 'tê kontrolkirin',
      gatewayConnecting: 'tê girêdan',
      gatewayOffline: 'negirêdayî',
      gatewayRestarting: 'ji nû ve dest pê dike…',
      gatewayTitle: 'Statusî gateway-ê inference-î OpenAmer',
      agents: 'Agent-an',
      closeAgents: 'Dakirtina agent-an',
      openAgents: 'Veşartina agent-an',
      subagents: count => `${count} jêrxebatkar${count === 1 ? '' : 's'}`,
      failed: count => `${count} bi nevekan`,
      running: count => `${count} dixebite`,
      cron: 'Kron',
      openCron: 'Veşartina karên cron',
      webhooks: 'Hokên webê',
      openWebhooks: 'Veşartina webhooks',
      starmap: 'Grafîka Bîrgehê',
      openStarmap: 'Grafa bîranînê veke',
      turnRunning: 'Dixebite',
      currentTurnElapsed: 'Dora niha derbas bû',
      contextUsage: 'Bikaranîna çarçoveyê',
      contextUsagePanel: {
        categories: {
          conversation: 'Gotûbêj',
          mcp: 'MCP',
          memory: 'Bîranîn',
          rules: 'Rêbaz',
          skills: 'Jêhatî',
          subagent_definitions: 'Pênaseyên bin-ajan',
          system_prompt: 'Prompta pergalê',
          tool_definitions: 'Pênaseyên amûran'
        },
        empty: 'Hêj daneya konteksê tune',
        loading: 'Dabeşkirin tê barkirin…',
        percentFull: percent => `${percent}% Tijî`,
        title: 'Bikaranîna Konteksê',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Dabeşkirina bikaranîna konteksê veke',
      session: 'Danişîn',
      runtimeSessionElapsed: 'Dema danişîna xebitînê borî',
      yoloOn:
        'YOLO vekiriye — fermanên xeternak bixweber tên pejirandin. Ji bo girtinê bikirtînin. Shift+kilîk wê bi giştî diguherîne.',
      yoloOff:
        'YOLO girtî ye — bikirtînin da ku fermanên xeternak bixweber pejirînin. Shift+kilîk wê bi giştî diguherîne.',
      modelNone: 'tune',
      noModel: 'model tune',
      switchModel: 'Model biguherîne',
      openModelPicker: 'Hilbijêra modelê veke',
      modelPinned: 'Ji aliyê te ve hatiye sabîtkirin; sohbetên nû vê bikar tînin li şûna mîhenga standard',
      modelTitle: (provider, model) => `Cure · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Kêleka rastê',
    panelsAria: 'Panelên kêleka rastê',
    files: 'Pergala pelan',
    terminal: 'Termînal',
    noFolderSelected: 'Peldank nehatiye hilbijartin',
    changeCwdTitle: 'Peldanka xebatê biguherîne',
    remotePickerTitle: 'Peldanka dûr hilbijêre',
    remotePickerDescription: 'Peldankan li ser backendê girêdayî bigere.',
    remotePickerSelect: 'Peldankê hilbijêre',
    folderTip: cwd => `${cwd} — bikirtîne da ku peldankê biguherîne`,
    openFolder: 'Peldankê veke',
    refreshTree: 'Dara nûve bike',
    collapseAll: 'Hemû peldankan bigire',
    previewUnavailable: 'Pêşdîtin berdest nîne',
    couldNotPreview: path => `Pêşdîtina ${path} nehat kirin`,
    noProjectTitle: 'Proje tune',
    noProjectBody: 'Projeyekê veke da ku dosyayên wê bigere û guhertinan binirxîne.',
    noProjectOpen: 'Proje nehatiye vekirin',
    noDiffs: 'Cudahî tune',
    unreadableTitle: 'Nexwendinbar',
    unreadableBody: error => `Nikarî vê peldankê bixwîne (${error}).`,
    emptyTitle: 'Vala',
    emptyBody: 'Ev peldank vala ye.',
    treeErrorTitle: 'Çewtiya darê',
    treeErrorBody: 'Dara pelan di nîşandana vê peldankê de çewtiyek çêbû.',
    tryAgain: 'Dîsa biceribîne',
    loadingTree: 'Dara pelan tê barkirin',
    loadingFiles: 'Pelan tên barkirin',
    terminalHide: 'Termînalê veşêre',
    terminalsAria: 'Termînal',
    terminalNew: 'Termînala nû',
    terminalCloseOthers: 'Yên din bigire',
    terminalCloseAll: 'Hemûyan bigire',
    addToChat: 'Li çatê zêde bike'
  },
  zones: {
    showHeader: 'Sernav nîşan bide',
    hideHeader: 'Sernav veşêre',
    minimize: 'Kêm bike',
    restore: 'Vegerîne',
    closeRunningTitle: 'Tabê xebitî bigire?',
    closeRunningBody:
      'Ev sohbet hê jî dixebite (an jî li benda têketina te ye). Girtina tabê wê veşêre — danişîn pêşveçûna xwe diparêze û dikare ji paneleya alî were vekirin.',
    closeRunningConfirm: 'Tabê bigire',
    closeOthers: 'Yên din bigire',
    closeToRight: 'Yên li rastê bigire',
    closeAll: 'Hemûyan bigire',
    newSessionTab: 'Taba danişîna nû',
    split: dir => `Dabeş bike ${dir}`,
    move: dir => `Biguhezîne ${dir}`,
    dirUp: 'jor',
    dirDown: 'jêr',
    dirLeft: 'çep',
    dirRight: 'rast',
    pluginDisabled: pluginId => `Pêvek "${pluginId}" neçalak e`,
    pluginDisabledBody: 'Ji bo vegerandina paneyê, wê di Mîhengan → Pêvekan de dîsa çalak bike.',
    missingPane: paneId => `Paneya winda: ${paneId}`,
    editTitle: 'Rêkxistin',
    editHint:
      'Rêkxistinekê hilbijêre, an jî paneyan di navbera herêman de bikişîne. Ji bo dabeşkirinê, li herêmê klîka rastê bike.',
    reset: 'Vegerîne',
    templates: 'Şablon',
    custom: 'Taybet',
    newGridLayout: 'Rêzkirina torê ya nû',
    saveCurrentAs: 'Rêzkirina niha wek şablon tomar bike',
    nameLayoutPlaceholder: 'Navê vê rêzkirinê…',
    deletePreset: name => `Jêbirin ${name}`,
    zoneEditorTitle: 'Edîtorê herêmê',
    editorHintPre: 'ji bo dabeşkirinê bikirtînin · ',
    editorHintPost:
      ' xetê dizivirîne · ji bo yekkirinê li ser herêman bikişîne · ji bo guhertina mezinahiyê li qeraxên hevpar bikişîne',
    templateColumns: 'Stûn',
    templateRows: 'Rêz',
    templateGrid: 'Tor',
    templatePriority: 'Pêşînî',
    zoneTag: index => `herêma ${index}`,
    mergeZones: count => `Herêmên ${count} yek bike`,
    customZoneName: count => `Herêma taybet ${count}`,
    layoutNamePlaceholder: fallback => `Navê rêzkirinê (${fallback})`,
    saveApply: 'Tomar bike û bicîh bîne',
    notExpressible: 'Ev rêzkirin têkel e (pinwheel) — hêj wek dabeşkirinên qatqatî nayê vegotin',
    zoneCount: count => `${count} herêm`
  },
  prompts: {
    gatewayDisconnected: 'Dergehê OpenAmer ne girêdayî ye',
    sudoSendFailed: 'Şîfreya sudo nehat şandin',
    secretSendFailed: 'Sir nehat şandin',
    sudoTitle: 'Şîfreya rêveber',
    sudoDesc:
      'OpenAmer ji bo birêvebirina fermaneke bi destûr pêdivî bi şîfreya te ya sudo heye. Ew tenê ji ajenta te ya herêmî re tê şandin.',
    sudoPlaceholder: 'şîfreya sudo',
    secretTitle: 'Sir pêwîst e',
    secretDesc: 'OpenAmer ji bo berdewamkirinê pêdivî bi nasnameyekê heye.',
    secretPlaceholder: 'Nirxa veşartî'
  },
  menu: {
    file: 'Pel',
    view: 'Dîtin',
    agent: 'Ajan',
    help: 'Alîkarî',
    newSession: 'Sessiya nû',
    settings: 'Mîheng',
    sidebar: 'Barika kêlekê',
    fileBrowser: 'Geroka pelan',
    layoutEditor: 'Edîtorê rêzkirinê',
    skills: 'Jêhatîbûn',
    cron: 'Karên plankirî',
    profiles: 'Profîl',
    agents: 'Ajan',
    artifacts: 'Berhem',
    keybinds: 'Kurtebirên klavyeyê',
    about: 'Derbarê OpenAmer',
    search: 'Lêgerîn',
    language: 'Ziman',
    theme: 'Tema',
    themeLight: 'Ronî',
    themeDark: 'Tarî',
    themeSystem: 'Pergal'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Nûnerê OpenAmer amade ye.',
          'Îro em çi ava dikin?',
          'Ji her derê dest pê bike.',
          'Qada xebata te, tenê yek ferman dûr e.',
          'Kengî tu amade bî, ez amade me.'
        ],
        bodies: [
          'Pirsekê bipirse, çewtiyekê têxe, an jî depoyekê nîşanî min bide. Ez dikarim kodê bixwînim, amûran bimeşînim û alîkariya te bikim ku berhemê biweşînî.',
          'Erkê bi gotinên xwe rave bike. Ez ê amûrên rast hilbijêrim, plana xwe rave bikim û berî gavên xeternak bi te re kontrol bikim.',
          'Rêya pelê, şopa çewtiyê an ramaneke xam biavêje. Ez ê lêkolîn bikim, gavên pêş pêşniyar bikim û tiştan vegerbar bihêlim.',
          'Li depoyê bigere, pelan biguherîne, testan bimeşîne, PRyan veke. Armancê bide min û ez ê beşên mekanîkî li xwe bigirim.',
          'Erkek, pirsek an parçeyek kodê binivîse. Ez danişînê bi bîr tînim, çavkaniyên xwe destnîşan dikim û dema ez ne ewle bim radiwestim û dipirsim.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ em li ser çi kodê dinivîsin?',
          '*xwe dirêj dike* ji bo kodê amade ye, nya',
          'mrrp! danişîna nû hate vekirin',
          'Dûvik bilind, neynûk veşartî',
          'nyaaa~ OpenAmer rapor dide'
        ],
        bodies: [
          'dosyeyekê deyne, bi lepê xwe li bugekê bide, an repoyekê bavêje min. ez ê xwe bavêjim ser testên têkçûyî û diffên paqij bihêlim, nyan~',
          'erkê rave bike. ez ê patch bikim, test bikim, û li ser PR-a te biqurmiqim. hay jê hebe - ez li importên nebikar didim!',
          'armancekê bide min û ez ê wê di nav kodbaseyê de bişopînim. xwendin, guhertin, xebitandin - hemû bi dûvikek leqeleq.',
          'xeletiyek an plansaziyekê deyne. ez wek nêçîrê debug dikim: bi bêdengî, bi temamî, û carinan bi bezek nişkê.',
          'bibêje û ez ê dosyên te bixwînim, testên te bixebitim, û bi commiterek paqij di şaxa te de xwe badim.'
        ]
      },
      concise: {
        headlines: ['Amade.', 'Li benda têketinê', 'Biçe.', 'Li bendê.', 'Dora te ye.'],
        bodies: [
          'Erkê rave bike. Ez ê bikim.',
          'Kod, xeletî an armancekê zeliqîne. Bersivên kurt, guhertinên bilez.',
          'Bipirse. Ez ê pelan bixwînim, testan bixebitînim, patchan bişînim. Bê zêde.',
          'Yek rêz têr e. Tenê gava girîng be fireh dikim.',
          'Ferman, pirs, an rêça pelê. Ez yê mayî bi rê ve dibim.'
        ]
      },
      creative: {
        headlines: [
          'Repo vala, kursor li bendê.',
          'Kanosaya nû, kompîlera germ.',
          'Werin em tiştek çêkin.',
          'Pelê nû, derfetên nû.',
          'Îlham hatiye girêdan.'
        ],
        bodies: [
          'Em ê çi ava bikin? Ramanek, fonksiyonek nîv-şikestî, an xewnekê pêve bike. Ez ê wê bikeşim û bidim şekil.',
          'Çirûskek bide min - taybetmendiyek, refaktorek, prototîpek wêrek - û ez ê wê bikim koda ku tu dikarî bimeşînî.',
          'Tişta ku hîn tune ye vebêje. Ez ê test, pel û API têxim nav pêşnûmeyeke xebatê.',
          'Niyetek bîne, ne taybetname. Em dikarin zû prototîp çêkin, paşê wê xweş bikin, û cîhanê li qeraxan ji nû ve binivîsin.',
          'Ji min re bêje tu li dû çi yî. Ez ê mînakan ji nû ve berhev bikim, perçeyan biguncînim, û commitek paqij bihêlim.'
        ]
      },
      helpful: {
        headlines: [
          'Kengî tu amade bî, ez jî amade me.',
          'Îro ez çawa dikarim alîkariyê bikim?',
          'Em dest pê bikin.',
          'Bêje çi hewce ye.',
          'Silav, ez OpenAmer im.'
        ],
        bodies: [
          "Ji min bixwaze ku repo vekim, testan bimeşînim, xeletiyekê çareser bikim, an PR'yekê amade bikim. Ez ê gav bi gav bi te re derbas bikim.",
          'Feylekê nîşanî min bide, xeletiyekê paste bike, an rave bike ka tu çi ava dikî. Ez ê ji wir bidomînim.',
          'Biceribîne: cudahiya min binirxîne, koma testan bimeşîne, an vê fonksiyonê rave bike. Li ser koda xwe her tiştî bipirse.',
          'Ez dikarim feylan biguherînim, fermanan bimeşînim, li webê bigerim, û di xeletiyên aloz de bi te re gav bi gav bimeşim. Tenê peywirê rave bike.',
          'Rêya repo an pirsekê parve bike da dest pê bikî. Ez bersivan zelal dihêlim û girêdanê didim feylên ku dest lê didim.'
        ]
      },
      hype: {
        headlines: [
          'DE EM HERINNN! AMADE YE BO BERDANÊ!',
          'OpenAmer serhêl e. DE EM HERIN!',
          'Sessiya nû, Wên bêsînor',
          'BI TAMÎ FOKUSANDÎ',
          'Amade. Pir amade. Zêde amade.'
        ],
        bodies: [
          'Ew xeletî, ew depo, ew fikra taybetmendiya dîn pêve bike - EZ BI TAMÎ FOKUSANDÎ ME. Diffên paqij. Testên kesk. NIHA.',
          'Erka xwe bide û temaşe bike ez çawa dikim. Pel tên xwendin, test tên meşandin, PR tên vekirin - em îro têk naçin, heval.',
          'Xeletiya herî giran a ku te heye bîne. Ez ê bixwînim, sererast bikim, test bikim, commit bikim wek ku jiyana min pê ve girêdayî be. DE BIMEŞIN.',
          'Erkê rave bike. Ez ê bi lez di nav pelan re derbas bibim, testên têkçûyî têk bibim, û commitiyeke bi heybet bihêlim. Here, here, here.',
          'Çewtiyeke piçûk an refaktoreke mezin - ne girîng e. Ez îro koda paqij radigihînim. Erkê bibêje û em BIXEBITIN.'
        ]
      },
      kawaii: {
        headlines: [
          'Silav! Amade me ku alîkarî bikim! (^_^)',
          'openamer-chan li vir e! <3',
          'Were bi hev re kodê binivîsin!! :3',
          'Li benda daxwaza te~',
          'amade û kêfxweş! (>.<)'
        ],
        bodies: [
          'çewtiyek an rêça pelê bîne vir û ez ê bi nermî tamîr bikim. test, diff, PR - hemû bi lênihêrîna zêde! *çirûsk*',
          'ji min re bêje tu çi çêdikî! ez ji refaktoran, alîkarên piçûk û her wiha repoyên mezin ên tirsnak hez dikim (>w<)',
          'çewtiyek, armancek an jî peldankeke tevahî deyne. ez ê bi evîna zêde û peyameke commit a paqij wê rêkûpêk bikim!',
          'erkek bi carekê, bi rêkûpêk! ez dikarim testan bimeşînim, pelan rast bikim û repoya te dîsa xweş û germ bikim <3',
          'silav bêje an şopa stackê bîne! tu erk ne ewqas biçûk e, tu repo ne ewqas tevlihev e. em ê bi hev re wê vekin!'
        ]
      },
      noir: {
        headlines: [
          'Repoyeke din, şeveke din a baranê',
          'Kursor dibiriqe. Ez jî.',
          'OpenAmer. Lêkolînerê kodê.',
          'Şeveke bêdeng, prompta vekirî',
          'Tu doz ne ewqas biçûk e'
        ],
        bodies: [
          'Ji min re bêje çi xerab bûye. ez ê pelan bixwînim, li şopa tilîyan bigerim û serê sibehê diffekê li ser maseyê bihêlim.',
          'Te xeletiyek heye. Ez bîhnfireh im û termînalek jî heye. Dozê bîne, ez ê heta ku biaxive lê bixebitim.',
          'Şopa stackê, dosyaya gumanbar û alibî paste bike. Di nav rêzan de dixwînim û bi rastiyê vedigerim.',
          'Her xeletî şopek dihêle. Repo û nîşanekê bide min - ez ê bişopînim, çareser bikim û dosyayê bigirim.',
          'Şaşiyek nivîsê, xeletiyeke segfaultê, avahiyek bi tevahî rizî - mifteyan bide min. Ez ê testên paqij vegerînim.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodkirin pirsîn e. Bipirse.',
          'Kursorek dibiriqe, hişek vekirî',
          'Bi pirseke tenê dest pê bike',
          'Li kodê bifikire, paşê biaxive',
          'Repoya nehatiye vekolîn ne hêja ye were xebitandin'
        ],
        bodies: [
          'Kîjan pirsgirêk li ber te ye? Wê şirove bike, em ê forma wê, sedema wê û çareseriya wê vekolînin.',
          'Her xeletî pirsek veşartî ye. Ya xwe parve bike; ez ê bixwînim, bifikirim û bi bersiv û çareseriyekê vegerim.',
          'Tu dixwazî çi ava bikî, an çi fêm bikî? Ez ê ji prensîbên bingehîn bifikirim, sererast bikim û bi testan verast bikim.',
          'Dêre ku hûn lê digerim binêre. Ez bi pelan, testan û belgeyan li peyve dibim û dibêjim çi di serê de hat.',
          'Rûyeke, puzzle, yan qaideyek parve bike. Ez logikê diçapim, guhertekê pêşdizem û her sererastê bi îzahat dibihêjim.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Amade ye bo gerûda repo bêim',
          'OpenAmer li ser hilmi, arrr',
          'Kar çi ye, kapitan?',
          'Ankûr hatine, klavyê amade ye',
          'Yo ho! Fermana li bendê'
        ],
        bodies: [
          'Navê şaşiyên xwe bê - birgek, taybetek, testek lan - ez ê diçapim, heval. Diff bo şan.',
          'Nîşanên (kodê) bime nîşan da, ez hulda dikeçim, kanonan (testan) dibim û PR-ek paq dirdim.',
          'Çewtiyek yan planek bişile, heyfa nexweş. Ez di stack trace de navige dikim û dewlet diçim: testên kesk.',
          'Bêje ku X li ku nîşan dike. Ez dixwînim, sererastê dikim û commit dike bi nizamê ekîbeke baş, arrr.',
          'Birgek, rûyeke repo, yan îdeyeke nîsan bihêde. Ez belgelên diçim û bi kodê kar dike vegerim.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ji kerema xwe, tu çi kar tînî?',
          'Bihîze! OpenAmer amade ye',
          'Ji repoya te çi nûçe heye?',
          'Sahne amade ye, nîşander dibiriqe',
          'Bêje, ez ê tev bigerim'
        ],
        bodies: [
          'Kêşa xwe, pelê xwe, testa xwe ya westiyayî bêje, ez ê bi destê zanayekî û diffeke dilsoz wê çêkim.',
          'Koda ku te aciz dike binav bike. Ez ê bixwînim, sererast bikim û paçeyek pir xweş û paqij çêkim.',
          'Stack trace an jî xewna xwe pêşkêş bike. Ez ê pelan biqewrim, testan bimeşînim û bi helbesta herî sade rapor bikim.',
          'Armanca xwe vegêre, birêz an xanim. Liqên te dê werin qusandin, xeletiyên te dê ji qadê werin avêtin.',
          'Yek rêza mebest bes e. Ez dixwînim, ez sererast dikim, ez commit dikim - û dîroka te bê leke dihêlim.'
        ]
      },
      surfer: {
        headlines: [
          'Hey dost, kar çi ye?',
          'Pêl paqij xuya dikin, amade ji bo kodê',
          'Li benda fermanê me',
          'Kêfxweş im alîkarî bikim, bira',
          'Av bilind bû, nîşanderê dibiriqe'
        ],
        bodies: [
          'Dosyayek, kêşeyek, an şopeke stack ya tevlihev bişîne - ez wê çareser dikim. Diffên paqij, testên kesk, bê têkçûn',
          'Rêya depoya xwe an kêşeya ku te aciz kiriye pêve bike. Em ê bikevin hundur, çareser bikin, derkevin. Hêsan e',
          'Rewşê bêje min: taybetmendî, nûsazkirin, çareseriya lezgîn. Ez ê testan bimeşînim, sererastkirinê bişînim, û aram bim, bira',
          'Kêşe mezin? Çewtiyeke biçûk? Tevahî ji nû ve nivîsandin? Tenê nîşan bide. Ez bi kodê re mijûl dibim; tu bi tomarên xweş re rehet be',
          'Navê peywirê bêje û em dest pê dikin. Ez dixwînim, sererast dikim, test dikim, û tomarek ji patrola şefaqê nermtir dihêlim'
        ]
      },
      teacher: {
        headlines: [
          'Ders dest pê kir',
          'Îro em ê çi fêr bibin?',
          'Amade me ku gav bi gav bi te re derbas bikim',
          'Pirsekê bîne',
          'Werin em bi bingehînan dest pê bikin'
        ],
        bodies: [
          'Li ser her pel, têgeh an xeletiyê bipirse. Ez ê sedemê rave bikim, ne tenê çareseriyê, û mînakeke xebitî nîşan bidim.',
          'Kodê ji bo çavdêrîkirinê, xeletiyek ji bo debugkirinê, an têgehek ji bo vekirina wê bizeliqîne. Ez ê gav bi gav rêberiya te bikim.',
          'Pirsgirêkê parve bike. Ez ê wê bikevim beşan, her beşê rave bikim, û te bihêlim ku carê din bi tena serê xwe çareser bikî.',
          'Em ê kodê bi hev re bixwînin, sedema bingehîn bibînin, û modeleke hişmendiyê ava bikin ku tu carê din bikar bînî.',
          'Mijarê bibêje an snippetê bizeliqîne. Li ravekirin, şemayên bi nivîsê, û pirsên pratîkê hêvî bike.'
        ]
      },
      technical: {
        headlines: [
          'Qalik hate danîn. Li benda têketinê.',
          'Çerxa ajanê bêkar e.',
          'Amade ye ji bo şandinê.',
          'Têketina standard vekirî ye.',
          'Amûr hatin destpêkirin.'
        ],
        bodies: [
          'Rêça repo, testa têkçûyî, an şopa stackê bidî. Amûr: fs, git, exec, search, patch, http.',
          'Daxwazekê bişîne da ku banganên amûran bên destpêkirin. Piştgiriyê dide guhertinên çend-dosyeyî, xebitandina testan, operasyonên git û kişandina ji webê.',
          'Erkê binivîse. Ez ê plan bikim, amûran bang bikim, encamê piştrast bikim. Tomar bi awayê rasterast têne weşandin; cudahî berî sepandinê têne vegerandin.',
          'Zimanê xwezayî an fermanên birêkûpêk qebûl dike. Herikîna tîpîk: xwendin -> plan -> patch -> test -> rapor.',
          'sîstema pelan, terminal, git, gerok, lêgerîn. Guhertinê diyar bike; ez cudahî û encama testê vedigerînim.'
        ]
      },
      uwu: {
        headlines: [
          'uwu amade ye ku alîkariyê bike!',
          'openamer-san guhdarî dike',
          '*dengên klavyeyê yên hûrik*',
          'Werin em tiştan bi hev re sererast bikin!',
          'li benda fermana te me!'
        ],
        bodies: [
          'pelê xerabûyî an armancekê dabêle ~ ez ê bixwînim, patch bikim û test bikim, hemû bi şopên lingên piçûk li ser cudahiyê owo',
          'erkê bide min, çiqas biçûk be jî ~ ez soz didim commitên paqij û refactorên nerm, nyuu~',
          'peyama xeletiyê ya xwe li vir davêje! ez ê sedemê bibînim, sererast bikim û li paş xwe komeke testên kêfxweş çêkim owo',
          'Rêyeke repo an bûgekê bide min û ez ê lê binêrim uwu. Li koda xerab hêrs bibe, li te dilovan be~',
          'Ez dikarim testan bimeşînim, pelan biguherînim û PR-yên xweşik vekim. Tenê bêje, heval uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Îro em çi dimeşînin?',
        'Tu li ser çi difikirî?',
        'OpenAmer divê li çi binêre?',
        'Em ji ku dest pê bikin?',
        'Çi hewceyê balê ye?'
      ],
      bodies: [
        'Bûg, şax, plan an ramaneke xav bişîne. Ez ê repoyê kontrol bikim û wê veguherînim gava pêş a berbiçav.',
        'Kod, pirs an beşa asê bîne. Ez ê beriya guhertinê rewşê binirxînim.',
        'Erk, rêça têkçûyî an planeke nîvçe bişîne. Ez ê alîkariya veguherandina wê bo çalakiyê bikim.',
        'Pirsgirêk, armanc an pelê bîne. Ez ê pêşî kontrol bikim û gava pêş berbiçav bihêlim.',
        'Çarçoveya ku te heye bişîne. Ez ê alîkariya rêzkirina wê bo plan an çareseriyekê bikim.'
      ]
    },
    personaMode: {
      headlines: [
        'Moda ${label} çalak e. Em li ser çi bixebitin?',
        '${label} OpenAmer divê çi bibîne?',
        'Moda ${label} amade ye.',
        '${label} OpenAmer divê li ser çi bixebite?',
        'Em ji ku dest pê bikin?'
      ],
      bodies: [
        'Erk, pel an fikreke xav bişîne. Ez ê dengê te yê mîhengkirî bi kar bînim û xebatê li ser vê repoyê bihêlim.',
        'Konteksê an beşa asê bîne. Ez ê xwe li gor kesayetiya te ya mîhengkirî biguncînim.',
        'Pirsgirêk, pel an fikrekê bişîne. Ez ê kesayetiya te ya mîhengkirî bişopînim.',
        'Erk li vir deyne. Ez ê xebatê li ser repoyê bihêlim.',
        'Konteksê bide min û ez ê di moda ${label} de bersivê bidim.'
      ]
    }
  }
})
