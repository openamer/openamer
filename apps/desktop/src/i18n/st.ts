import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// st — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const st = defineLocale({
  settings: {
    appearance: {
      pet: {
        intro:
          "Amohela moreme o phatlileng oa petdex o phahang hodima k'a app, o arabela ho lathe OpenAmer a etsa — o matha ha lisebenzi li sebetsa, o ile o thabela ha ho atleha, 'me o nyenyefetsa ha ho lula.",
        restartHint:
          "Pets li hloka restart e ka potlazo — app e sebetsang e qalile pele ho lathe lona mofokolo. Hlakotse 'me u bule OpenAmer, joale o khutlele mona.",
        on: 'Ho khala',
        off: 'Ho khutla',
        scaleTitle: 'Boholo',
        scaleDesc: 'Finyetse moreme o phahang. Ho sebetsa kahare ha ntle ho ena.',
        roamTitle: 'Phuthela',
        roamDesc: 'Lumella pet ho phuthela fenseter ka yona e lebenze ha e sa sebetsa.',
        chooseTitle: 'Khetha pet',
        chooseDesc: "Ho khetha e 'muputsoa ho e keng (ha ho hlokoang) 'me ho e etsa e sebetsang.",
        searchPlaceholder: 'Batla pets…',
        unreachable: "Ha ho kgone ho fihla galer ya petdex. Sheba khoneho ya hao 'me u bulee pege ena.",
        installedTag: 'e keng',
        generatedTag: 'E hokotsoileng',
        deleteBody: 'Sena se hlakola pet ka ho saqhele — e keke ea rekeneng ho e keng.',
        deleteConfirm: 'Hlakola',
        renameTitle: 'Bitsa pet',
        renamePlaceholder: 'Bitsa pet ya hao',
        renameSave: 'Susa',
        noneAvailable: 'Ha ho pet tse neng ho khutliswa ho khala jwale.',
        turnOnFailed: 'Ha ho kgone ho khala pet.',
        turnOffFailed: 'Ha ho kgone ho khutla pet.',
        title: 'Sefate',
        noMatch: query => `Ha ho pet e lumellanang le "${query}".`,
        countCapped: (cap, total) => `Ho bontšoa ${cap} ho ${total} — ngola ho fokotsa.`,
        count: n => `${n} phoofolo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Tloosa ${name}`,
        delete: name => `Tlosa ${name}`,
        deleteTitle: name => `Tlosa ${name}?`,
        rename: name => `Fetola lebitso la ${name}`,
        exportPet: name => `Ntsha ${name}`,
        adoptFailed: slug => `Ho hlolahetse ho amohela ${slug}`,
        uninstallFailed: slug => `Ho hlolahetse ho tloosa ${slug}`,
        renameFailed: slug => `Ho hlolahetse ho fetola lebitso la ${slug}`,
        exportFailed: slug => `Ho hlolahetse ho ntša ${slug}`
      },
      title: 'Ponahalo',
      intro:
        'Tsena ke litlhophiso tsa ponahalo tsa desktop feela. Mode e laola khanya; theme e laola mebala le mokhoa oa ponahalo ea chat.',
      colorMode: 'Mode ea Mebala',
      colorModeDesc: 'Kgetha mode e tšireletseng kapa u lumelle OpenAmer ho latela litlhophiso tsa sistimi ea hau.',
      toolViewTitle: 'Ponahalo ea Tool Call',
      toolViewDesc: 'Product e pata lintlha tsa tool; Technical e bontša kenyo le tsoang ka botlalo.',
      uiScaleTitle: 'Skaala ea UI',
      uiScaleDesc: (percent: number) =>
        `E ntlafatsa mokoa oa mongolo le lisebelisoa app kaofela. Cmd/Ctrl hammoho le +, - le 0 li sebetsa. Ha joale: ${percent}%.`,
      translucencyTitle: 'Ho Bonahala ha Windows',
      translucencyDesc: 'Bona desktop ea hau ka hara window kaofela. macOS le Windows feela.',
      backdropTitle: 'Karolo ea Chat',
      backdropDesc: 'Setšoantšo se fokolang sa setatue ka morao ho puisano.',
      embedsTitle: 'Dikgokagano tse Kgang-kgang',
      embedsDesc:
        'Dithlalosetso tse tletseng li tsoa mafelong a boraro (YouTube, X, …). Ask e bontša sebaka sa nako e seng se tšereng ho fihlela u lumella e ‘ngoe le e ‘ngoe; Always e li kenya ka boiketlo; Off e buluka link feela.',
      embedsAsk: 'Botsa',
      embedsAlways: 'Hamesa',
      embedsOff: 'Vala',
      embedsReset: (count: number) => `Seta bocha ${count} e lumelletsoe ${count === 1 ? 'service' : 'services'}`,
      product: 'Mohlala',
      productDesc: 'Tšebetso ea tool e utloahalang ho motho ka likakaretso tse khutšoane.',
      technical: 'Thekeniki',
      technicalDesc: 'Kenyelletsa lintlha tsa tool le litaba tsa botlalo.',
      themeTitle: 'Motheme',
      themeDesc: 'Libopeho tsa desktop feela. Mode e kgethileng e sebelisoa holimo.',
      themeProfileNote: profile =>
        `E bolokiloe bakeng sa profile ea ${profile} — profile e ‘ngoe le e ‘ngoe e boloka theme ea eona.`,
      installTitle: 'Kena ho tsoa ho VS Code',
      installDesc:
        'Khutlisetsa id ea Marketplace extension (mohlala dracula-theme.theme-dracula) ho fetola mebala ea eona ho ba palette ea desktop.',
      installPlaceholder: 'mophatlalatsi.katoloso',
      installButton: 'Kenya',
      installing: 'Ho kenngoa…',
      installError: 'Ho hlolahetse ho kenya theme eo.',
      installed: name => `Ho kenngiloe “${name}”.`,
      removeTheme: 'Tloosa theme',
      importedBadge: 'E kenngiloe',
      themeDescriptions: {
        cyberpunk: 'Boholoa khanyane ka holimo ho e batso — terminal ea matrix',
        ember: 'Khubeli e khaba le bronze — mokha oa forge',
        midnight: 'Boi-violet e teepele e ntle ka mebala e matlhabane',
        mono: 'Grayscale e hantile — e fokotse le e shebile',
        openamer: "Mebala e ts'oantseng ea khalasi e ntle ka mebala e putsoa ea OpenAmer",
        'openamer-2026': 'Mafu a neutral, hetsi ha haholo holo, komposara ya pilula — tekiso ea 2026',
        slate: 'Slate blue e pholile — theme e shebile ho bopalami',
        'openamer-2027': 'Lapa la papadi lefapanng, obsidian dark, motsoeneng efe — standard ya 2027'
      },
      themeSearchPlaceholder: 'Batlha li-theme tsa hau kapa VS Code Marketplace…',
      themeMarketplaceTag: 'Ho VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Mocha ha e fumaneheng',
      updates: 'Litlhabiso',
      checkNow: 'Sheba joale',
      checking: 'Ho sheba…',
      seeWhatsNew: 'Sheba tse ncha',
      updateNow: 'Phatlalatsa joale',
      releaseNotes: 'Litlhabiso tsa phatlalatso',
      onLatest: 'U na le mofuta o mora kaofela.',
      installing: 'Ho etsaa nako ena khoelo e khahlisang.',
      cantUpdate: "Khuano ena e keke ea e phatlalatsa ka yena ka hare k'a app.",
      cantReach: 'Ha re kgone ho fihla seva ea litlhabiso.',
      tapCheck: 'Tsheba "Sheba joale" ho batla litlhabiso.',
      justNowSuffix: '· jwale ka nako e fetileng ho lathe',
      automaticUpdates: 'Litlhabiso tsa ho itlhela',
      automaticUpdatesDesc: "OpenAmer e batla litlhabiso ka ho itlhela ka moro o ka moro, 'me e k notify ha ho lokile.",
      never: 'bosiu',
      justNow: 'jwale ka nako e fetileng ho lathe',
      heading: 'OpenAmer Deseketopu',
      version: value => `Phetolelo ${value}`,
      updateReady: count => `Update e ncha e lokile (ho kenyelletsa phetoho ${count} ${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Ho hlahloloa haufinyane ${age}`,
      branchCommit: (branch, commit) => `Mola ${branch} · Commit ${commit}`,
      minAgo: count => `metsotso e ${count} e fetileng`,
      hoursAgo: count => `lihora tse ${count} tse fetileng`,
      daysAgo: count => `matsatsi a ${count} a fetileng`
    },
    config: {
      none: 'Ha ho na',
      noneParen: '(ha ho na)',
      builtinOnly: 'Tse entseheng feela',
      notSet: 'Ha se lethoe',
      commaSeparated: 'Linotlelo tse a phatlantshitseng ka koma',
      loading: 'Ho loading lehlakome tsa OpenAmer...',
      emptyTitle: 'Ha ho na seo ho sehlakoma',
      emptyDesc: 'Karolo ena e na le litlhopheng tse ke li suspendisang.',
      failedLoad: 'Ho kaketse ho loading litlhopheng',
      autosaveFailed: 'Ho kaketse ho boloka oona',
      imported: 'Lehlakome le tšenetsoe',
      invalidJson: 'JSON ea lehlakome e sa nepahali',
      keepAwakeTitle: 'Bolokisa kompyutha e phakome',
      keepAwakeDesc:
        'Kenafisa kompyutha ena ho robala hore mesebetsi e telele kapa ea bosiu e se nale ha e sa khutsohe. Tšhimi ea boholo e ka fihlela ea dima.'
    },
    credentials: {
      pasteKey: 'Tlatlosa senkeyi',
      optional: 'Keke',
      enterValueFirst: 'Tlhasea boleng pele.',
      couldNotSave: 'Ho kaketse ho boloka bopaki.',
      remove: 'Tlosa',
      getKey: 'Hwana senkeyi',
      saving: 'Ho boloka',
      pasteLabelKey: label => `Khutlisetsa khia ea ${label}`
    },
    envActions: {
      credentialActions: 'Lipa tsa bopaki',
      manageInKeys: 'Laola ka linotlelo tsa API',
      docs: 'Dokumante',
      hideValue: 'Bula boleng',
      revealValue: 'Bonisa boleng',
      replace: 'Ntilefodisa',
      set: 'Beka',
      clear: 'Hlakola',
      actionsFor: label => `Matsapa bakeng sa ${label}`
    },
    gateway: {
      loading: 'Ho loading litlhopheng tsa seteishen...',
      unavailableTitle: 'Litlhopheng tsa seteishen li a fumaneha',
      unavailableDesc: 'Borokho ba IPC ba desktop ha bo hlahise dipeakanyo tsa gateway.',
      title: 'Kopano ea seteishen',
      envOverride: 'Tlhabelo ya env',
      intro:
        'OpenAmer Desktop e qala seteishen ea hae ea sebele. Use seteishen e hole o ka la sebetsa ka OpenAmer backend e seseng mo mofumeng o mong o kapa ka proxy e tšeptšeng. Khetha mokotlong o ka tlase ho fana ka seteishen ea hae e hole.',
      appliesTo: 'E sebetsa ho',
      allProfiles: 'Mokotlong oohle',
      defaultConnection: 'Kopano ea kwaehlo bakeng sa mokotlong o mong le o mong o nang le ho se etse tlhabelo ea hae.',
      envOverrideTitle: 'Libolotso tsa tikantso li control kopo ena ea desktop.',
      envOverrideDesc:
        'Tlosa OPENAMER_DESKTOP_REMOTE_URL le OPENAMER_DESKTOP_REMOTE_TOKEN ho sebedisa lehlakome le bolokiloeng ka tlase.',
      signIn: 'Kena',
      signOut: 'Tsoa',
      authTitle: 'Netefatso',
      authSignedInPassword:
        'Gateway ena e sebelisa lebitso la mosebedisi le phasewete. O kene; seshene e ntjhafatswa ka boiketsetso.',
      authSignedInOauth: 'Gateway ena e sebelisa OAuth. O kene; seshene e ntjhafatswa ka boiketsetso.',
      authNeedsPassword:
        'Gateway ena e sebelisa lebitso la mosebedisi le phasewete. Kena ho lumella app ena ya desktop.',
      tokenTitle: 'Token ya seshene',
      tokenDesc:
        'Token ya seshene ya dashboard e sebelisoang bakeng sa phihlello ya REST le WebSocket. Tlohela e se na letho ho boloka token e bolokilweng.',
      savedToken: 'e bolokiloe',
      pasteSessionToken: 'Kgomarela token ya seshene',
      testRemote: 'Leka remote',
      saveForRestart: 'Boloka bakeng sa ho qala hape ho tlang',
      saveAndReconnect: 'Boloka le ho hokahanya hape',
      diagnostics: 'Tlhahlobo',
      diagnosticsDesc: 'Bontsha desktop.log ho mookameli wa difaele wa hao — ho thusa ha gateway e hloleha ho qala.',
      openLogs: 'Bula dilog',
      incompleteTitle: 'Gateway ya remote ha e feletse',
      incompleteSignIn: 'Kenya URL ya remote mme o kene pele o fetela ho remote.',
      incompleteToken: 'Kenya URL ya remote le token ya seshene pele o fetela ho remote.',
      incompleteSignInTest: 'Kenya URL ya remote mme o kene pele o leka.',
      incompleteTokenTest: 'Kenya URL ya remote le token ya seshene pele o leka.',
      enterUrlFirst: 'Kenya URL ya remote pele.',
      restartingTitle: 'Khokahano ya gateway e qala hape',
      savedTitle: 'Dipeakanyo tsa gateway di bolokiloe',
      restartingMessage:
        'OpenAmer Desktop e tla hokahana hape e sebedisa dipeakanyo tse bolokilweng — shell e dula e butswe.',
      savedMessage: 'E bolokiloe bakeng sa ho qala hape ho tlang.',
      reachableTitle: 'Gateway ya remote e fihlelleha',
      signedOutTitle: 'O tsoile',
      signedOutMessage: 'Ho hlakotswe seshene ya gateway ya remote.',
      failedLoad: 'Dipeakanyo tsa gateway di hlolehile ho loda.',
      signInFailed: 'Ho kena ho hlolehile',
      signOutFailed: 'Ho tsoa ho hlolehile',
      testFailed: 'Teko ya gateway ya remote e hlolehile',
      applyFailed: 'Ho hlolehile ho sebedisa dipeakanyo tsa gateway',
      saveFailed: 'Ho hlolehile ho boloka dipeakanyo tsa gateway',
      sshTitle: 'Hokahanya ka SSH',
      sshDesc:
        'OpenAmer e qalisoa ho remote ka SSH mme e fetisoa ka tunnel ho app ena — ha ho na letho la ho qala kapa ho itlhahisa. Ho hloka phihlello e sebetsang ya SSH e thehilweng hodima senotlolo ho host.',
      sshTrustHint:
        'Senotlolo sa host sa pele se hlahisitsweng sea tshepwa mme se tsitsisitswe; diphetoho tsa morao di hloleha ka ho kwala.',
      sshHostTitle: 'Moamoheli',
      sshHostDesc: 'user@host, kapa alias ya Moamoheli e tswang ho ~/.ssh/config.',
      sshHostPick: 'Khetha host…',
      sshHostPickDesc: 'Alias ea host e tsoang ho ~/.ssh/config, kapa Ikhethele ho e ngola.',
      sshHostCustom: 'Ikhethele (kenya ka letsoho)…',
      sshUserTitle: 'Mosebedisi',
      sshUserDesc: 'Ha ho letho = ~/.ssh/config kapa mosebedisi oa hao oa hajoale.',
      sshUserPlaceholder: 'ho tsoa ho ~/.ssh/config',
      sshPortDesc: 'Ha ho letho = 22 kapa port ea ~/.ssh/config.',
      sshKeyTitle: 'Faele ea boitsebiso',
      sshKeyDesc: 'Tsela ea senotlolo sa lekunutu. Ha ho letho = ssh-agent kapa ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Tsela ea OpenAmer (ka boikhethelo)',
      sshOpenAmerPathDesc: 'Tsela e felletseng ho binary ea openamer e hole. Ha ho letho = ho lemoha ka boiketsetso.',
      sshOpenAmerPathPlaceholder: 'ho lemoha ka boiketsetso',
      sshTestConnection: 'Leka SSH',
      sshConnect: 'Hokela',
      sshButtonsHint: 'Boloka ho tla sebetsa qalong e latelang. Hokela ho hokela hape hona joale.',
      sshIncompleteHost: 'Kenya host ea SSH pele u hokela.',
      sshErrUnreachable: 'Ha hoa khone ho fihlela host eo ka SSH. Lekola host, port le netweke ea hao.',
      sshErrAuth:
        'Netefatso ea SSH e hlolehile. Kenya senotlolo sa hao ho ssh-agent (ssh-add) kapa beha IdentityFile ho ~/.ssh/config — OpenAmer e tsamaisa ssh ntle le ho kena lipakeng.',
      sshErrHostKey:
        'Senotlolo sa host se FETOHILE ho tloha ha u qetela ho hokela. Netefatsa hore sena se lebelletsoe, ebe u tsamaisa ssh-keygen -R <host> ebe u hokela hape.',
      sshErrNotInstalled:
        'OpenAmer ha e so kenngoe ho host e hole. E kenye moo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kapa beha tsela ea OpenAmer.',
      sshErrPlatform:
        'Sethala sa hole ha se tšehetsoe. Mokhoa oa SSH oa OpenAmer Desktop o tšehetsa Linux, macOS le Windows hosts tsa hole.',
      sshErrTimeout: 'Khokahano ea SSH e felile nako. Host e kanna ea se fihlellehe kapa e robetse.',
      sshErrUpdateRequired: 'Ntlafatsa OpenAmer ho host e hole pele u hokela ka SSH ea Desktop.',
      sshErrUnknown: 'Khokahano ea SSH e hlolehile.',
      profileConnection: profile =>
        `Kopano e sebelisoha feela ha “${profile}” e le profaele e sebetsang. Khetha Sebelisa gateway e le bohlokwa ho tlosa ho felisa.`,
      modeTitle: 'Moelo oa kopano',
      localTitle: 'Gateway ea lehae',
      localDesc: "Qala backend ea private ea OpenAmer ho localhost. Sena ke se le bohlokwa 'me se sebetsa ka offline.",
      inheritTitle: 'Sebelisa gateway e le bohlokwa',
      inheritDesc: "Tlosa ho felisa ha profaele ena 'me sebelisa kopano e le bohlokwa.",
      remoteTitle: 'Gateway ea morao',
      remoteDesc: 'Kopanya shell ea desktop ena le backend ea morao ea OpenAmer.',
      remoteAuthHint:
        'Gateways e le ho hosta li sebelisa OAuth kapa lebitso la mosebedisi le password; li le ho hosta ka boikemisetso li ka sebelisa token ea sehlopha.',
      cloudTitle: 'OpenAmer Leru',
      cloudDesc:
        "Kena kamoo ho le ho OpenAmer Cloud 'me u khethe ho tsoa ho baeti ba ho account ea hau — ha ho URL ho kopiwa.",
      cloudSignInTitle: 'OpenAmer Leru',
      cloudSignIn: 'Kena ho OpenAmer Cloud',
      cloudSignedIn: 'Kena ho OpenAmer Cloud',
      cloudNeedsSignIn: 'Kena ho OpenAmer Cloud ho fumana baeti ba account ea hau.',
      cloudSignedInDesc: 'U se u kena. Khetha baeti ka tlase; sehlopha se ntlafatsa ka boikemisetso.',
      cloudAgentsTitle: 'Baeti ba hau',
      cloudOrgPickerTitle: 'Khetha lenaneo',
      cloudOrgSelect: 'Khetha',
      cloudOrgChange: 'Fetola lenaneo',
      cloudOrgRole: role => `Moelelo: ${role}`,
      cloudLoadingAgents: 'Ho laola baeti ba hau…',
      cloudNoAgents: {
        before: 'Ha ho ba baeti ho account ena. Hlahisa e le ho ',
        linkText: 'Portal ea OpenAmer',
        after: ", 'me u ntlafatse."
      },
      cloudRefresh: 'Ntlafatsa',
      cloudConnect: 'Kopanya',
      cloudConnecting: 'Kopanya…',
      cloudDiscoverFailed: 'Ha e khone ho laola baeti ba hau ba OpenAmer Cloud',
      cloudConnectFailed: 'Ha e khone ho kopanya le baeti eo',
      cloudSignInFailed: 'Kena ho OpenAmer Cloud e hlolehile',
      cloudSignedOutTitle: 'E le e le ho OpenAmer Cloud',
      cloudSignedOutMessage: 'E hlakile sehlopha sa OpenAmer Cloud.',
      cloudConnectedTitle: 'Kopanyetsoe',
      cloudConnectedPill: 'Kopanyetsoe',
      cloudConnectedTo: name => `Kopanyetsoe ho ${name}.`,
      cloudAgentProvisioning: 'Ho fana ka…',
      cloudStatusLabel: status => `Boemo: ${status}`,
      remoteUrlTitle: 'URL ea morao',
      remoteUrlDesc:
        'URL ea base bakeng sa backend ea dashboard ea morao. Prefix tsa tsela li tšehetsa, mohlala /openamer.',
      probing: 'E hlahloba hore gateway ena e netefatsa joang…',
      probeError:
        'Ha e khone ho fihlella gateway ena hohle. Hlahloba URL — mokhoa oa netefatso o tla bontša ha o araba.',
      signedIn: 'Kena',
      signInWith: provider => `Kena ka ${provider}`,
      authNeedsOauth: provider => `Gateway ena e sebelisa OAuth. Kena ka ${provider} ho netefatsa app ea desktop ena.`,
      existingToken: value => `Token e teng ${value}`,
      connectedTo: (baseUrl, version) => `Kopanyetsoe ho ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostPickTitle: 'Moamoheli',
      sshPortTitle: 'Porto',
      sshReachable: (host, platform) => `E fumaneha: ${host} (${platform}) — OpenAmer e fumaneha`
    },
    model: {
      provider: 'Mointhoetsi',
      model: 'Mohlelo',
      applying: 'Ho sebetsa...',
      defaultsLabel: 'Litsea tsa boholo',
      reasoning: 'Kutlisisa',
      reasoningOff: 'Tsohle',
      defaultsFailed: 'Ho e le nehetseng ho boloka litsea tsa boholo tsa mohlelo',
      auxiliaryTitle: 'Lihelo tse khang',
      resetAllToMain: 'Seta bohle ho e ka sehloohong',
      auxiliaryDesc:
        'Mesebetsi e thusang e sebetsa ka mohlelo o ka sehloohong ka boholo. Lebisa mohlelo o iketellihang mesebetsi e mong ho e fetola.',
      setToMain: 'Seta ho e ka sehloohong',
      change: 'Fetola',
      autoUseMain: 'auto · sebenzisa mohlelo o ka sehloohong',
      providerDefault: '(boholo ba mointhoetsi)',
      fallbackAdd: 'Fetola mohlelo o ntle',
      fallbackEmpty: 'Ha ho lihelo tse ling tsa backup — mohlelo o ka sehloohong o sebentswa ntle haeba a hloleha.',
      notInCatalog: 'ha a letho la lihelo tsa mointhoetsi ena — mesebetsi e ka thusa lihelo tse ling.',
      tasks: {
        vision: {
          label: 'Pono',
          hint: 'Tlhokomelo ya lifenseter'
        },
        web_extract: {
          label: 'Nkhapa ea web',
          hint: 'Tlhahloko ya leqephe'
        },
        compression: {
          label: 'Kohomamiso',
          hint: 'Ho hokomana moo e keng'
        },
        skills_hub: {
          label: 'Sehoke sa litsoa',
          hint: 'Batla litsoa'
        },
        approval: {
          label: 'Tumello',
          hint: 'Tumello e bohle boiqo'
        },
        mcp: {
          hint: 'Tlhophelo ya lise tsa MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Tlhahiso ea sehlooho',
          hint: 'Lihlooho tsa diseshene'
        },
        curator: {
          label: 'Tlhokomedi',
          hint: 'Tlhokomelo ya tšebeletso ea litsoa'
        }
      },
      loading: 'Ho laolla litlhophiso tsa mohlala…',
      appliesDesc:
        'E sebetsa ho litšebeletso tse ncha. Sebelisa khetho ea mohlala ho composer ho fetola chat e sebetsang.',
      moaDesc:
        "Hlama li-preset tse tsebang lape tse hlahang joang boemong ba Mixture of Agents. Mofuthi ke model e sebetsang — o matha bohle boemo ba tool loop 'me boholo ba chelete ea run e biletwa ho mofani o hao.",
      staleAux: (count, names, provider) =>
        `${count} thuto e khangellang${count === 1 ? '' : 's'} (${names}) e sa matha ka ${provider}, eseng model ea hao e phalleleng.`,
      otherProviders: 'mofani o mong',
      setDefault: 'Beha e default',
      addPreset: 'Fana preset',
      addReference: 'Fana model ea referense',
      aggregator: 'Mofuthi'
    },
    providers: {
      connectAccount: 'Kopanya akhaonto',
      haveApiKey: 'Na u na le API key?',
      intro:
        "Ngena ka lebalesoa — ha u na le API key ya kopoya. OpenAmer e sebetsa ho ngena ka browser uena, hantle hape k'a phaposing.",
      connected: 'Kopanotsoe',
      collapse: 'Fihlisa',
      connectAnother: 'Kopanya mointhoetsi o mong',
      otherProviders: 'Mointhoetsi e ling',
      disconnect: 'Tlohela kopano',
      disconnectInTerminal: 'Tlohela kopano (e sebetsang le ho laola ho terminal)',
      removeConfirm: provider => `Tlohela ${provider} ?`,
      removeExternalGeneric: provider => `${provider} e laoloa ke CLI ea eona — e tlose moo.`,
      removeKeyManaged: provider =>
        `${provider} e hlophisitsoe ho tsoa ho senotlolo sa API. E tlose ho Linotlolo tsa API.`,
      removeTerminalConfirm: (provider, command) =>
        `Tlohela ${provider}? E sebetsang "${command}" ho terminal ho hlakola thekiso.`,
      removeTerminalRunning: provider => `E sebetsang ${provider} ho tlohela ho terminal….`,
      removedTitle: 'Akaunti e tlohelitsoe',
      removedMessage: provider => `${provider} e tlositsoe.`,
      failedRemove: provider => `Ha e khone ho tlohela ${provider}`,
      noProviderKeys: 'Ha ho likhoutu tsa API tsa moholi tse fumanehang.',
      searchKeys: 'Batla moholi…',
      noKeysMatch: 'Ha ho moholi e lekanang le ho batla ha hau.',
      localEndpoint: {
        title: 'Endpoint ea lehae / ea setsi',
        description:
          'Bontša OpenAmer ho endpoint efe kapa efe e le OpenAI-ehlole (Zyphra, vLLM, llama.cpp, Ollama, joalo-joalo).'
      },
      loading: 'Ho laolla moholi…'
    },
    keys: {
      loading: 'Ho kenya linotlolo tsa API le boitsebiso...',
      failedLoad: 'Linotlolo tsa API li hlolehile ho kenngoa',
      empty: 'Ha ho letho le hlophisitsoeng mokhahlelong ona hajoale.'
    },
    mcp: {
      loading: 'Ho kenya li-server tsa MCP...',
      failedLoad: 'Tlhophiso ea MCP e hlolehile ho kenngoa',
      nameRequiredTitle: 'Lebitso lea hlokahala',
      nameRequiredMessage: 'Fa server ena ea MCP senotlolo sa tlhophiso.',
      objectRequired: 'Tlhophiso ea server e tlameha ho ba JSON object',
      invalidJson: 'JSON ea MCP ha e sebetse',
      saveFailed: 'Ho boloka ho hlolehile',
      removeFailed: 'Ho tlosa ho hlolehile',
      gatewayUnavailableTitle: 'Gateway ha e fumanehe',
      gatewayUnavailableMessage: 'Hokela gateway hape pele u kenya MCP hape.',
      reloadedTitle: 'Lisebelisoa tsa MCP li kenngoe hape',
      reloadedMessage: 'Mafapha a mecha a tsa theknoloji a sebetsoa ho liqhoho tse ncha.',
      reloadFailed: 'Ho reloada MCP ho hlolehile',
      savedTitle: 'Sehlooho sa MCP se bolokiloe',
      savedMessage: name => `${name} e sebetsa ka mor'a ho kenya MCP hape.`,
      newServer: 'Sehlooho se secha',
      reload: 'Reloada MCP',
      reloading: 'Ho reloada…',
      emptyTitle: 'Ha ho sehlolo sa MCP',
      emptyDesc: 'Kenya sehlooho sa stdio kapa HTTP ho bontša theknoloji tsa MCP.',
      disabled: 'e lahlehileng',
      editServer: 'Edita sehlooho',
      name: 'Lebitso',
      serverJson: 'JSON ea sehlooho',
      remove: 'Tlosa',
      saveServer: 'Boloka sehlooho',
      test: 'Leka khabane',
      testing: 'Leka...',
      testOk: count => `E hokahane — ${count} sesebelisoa ${count === 1 ? '' : 's'} se fumanehang`,
      testFailed: 'Khabane e hlolehile',
      enableServer: name => `Etsa ${name}`,
      disableServer: name => `Tlohela ${name}`,
      serverEnabled: name => `${name} e lumelletsoe — e sebetsa ho lishene tse ncha.`,
      serverDisabled: name => `${name} e koetsoe — e sebetsa ho liseshene tse ncha.`,
      toggleFailed: name => `E hlolehile ho fetola ${name}`,
      tabServers: 'Maserver',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Ho laolla katalogo ea MCP...',
      catalogLoadFailed: 'Katalogo ea MCP e hlolehile ho laolla',
      catalogEmpty: 'Ha ho na likhatiso tsa katalogo tse fumanehang.',
      catalogInstalled: 'E lebelletsoeng',
      catalogEnabled: 'E lumelletsoe',
      catalogNeedsInstall: 'E hloka ho haha',
      catalogInstall: 'Kenya',
      catalogInstalling: 'E lebelletse...',
      catalogInstallStarted: name => `E lebelletse ${name}... e tla sebetsa ho litšebeletso tse ncha ha e phethahale.`,
      catalogInstallFailed: name => `E hlolehile ho lebelletsa ${name}`,
      catalogEnvPrompt: name => `${name} e hloka boitsebiso ba ho kena`,
      catalogEnvRequired: 'Leka litlhoko tse hlokahalang pele ho lebelletsa.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} e nolofaditswe`,
      statusConnecting: 'Ho kopanya…',
      statusNeedsAuth: 'E hloka ho netefatsa',
      statusError: 'Phoso',
      statusOff: 'Ha e sebetsa',
      allServers: 'Maserver tsohle',
      authenticatedTitle: 'E netefatšwe',
      authenticatedMessage: (server, count) => `${server}: ${count} disebediswa`,
      waitingForBrowser: 'Ho emela browser…',
      authenticate: 'Netefatsa',
      unsavedConnect: 'Ha e bolokiloe — boloka mcp.json ho kopanya.',
      enableTool: tool => `Etsa ${tool}`,
      disableTool: tool => `Tlohela ${tool}`,
      noOutput: 'Ha ho na phetoho ho tloha hona.'
    },
    toolsets: {
      terminalBackend: {
        selectedTitle: 'Backend e khethiloe',
        needsSetupHint: 'U ka khetha backend ena hona joale — litaelo li tla hloleha ho fihlela tlhophiso e phethiloe.',
        sectionTitle: 'Backend ea ho tsamaisa',
        loading: 'Ho hlahloba backends tsa ho tsamaisa…',
        failedLoad: 'Ha e khone ho laola backends tsa terminal',
        ready: 'E loketse',
        needsSetup: 'E hloka ho hlophisa',
        unavailable: 'Ha ho lekona',
        inUse: 'E sebelisoa',
        selectedMessage: backend =>
          `Litaelo tsa terminal hona joale li tsamaisa ka ${backend}. E sebelisoa lihlophong tse ncha.`,
        failedSelect: backend => `Ho hlola ho khetha ${backend}`
      },
      loadingConfig: 'Ho laola litlhophiso',
      savedTitle: 'Tlhahiso e bolokiloe',
      savedMessage: key => `${key} e ntlafalitsoe.`,
      removedTitle: 'Tlhahiso e tlositsoe',
      removedMessage: key => `${key} e tlositsoe.`,
      failedSave: key => `Ha e khone ho boloka ${key}`,
      failedRemove: key => `Ha e khone ho tlosisa ${key}`,
      failedReveal: key => `Ha e khone ho bontša ${key}`,
      removeConfirm: key => `Tlosisa ${key} ho tloha .env?`,
      set: 'E behiloe',
      notSet: 'Ha e be e leboholi',
      selectedTitle: 'Mongoli o khethiloeng',
      selectedMessage: provider => `${provider} e se e sebetsa.`,
      failedSelect: provider => `Ha e khone ho khetha ${provider}`,
      failedLoad: 'Ho laola litlhophiso tsa theknoloji ha e felile',
      noProviderOptions:
        "Seti sena sa theknoloji ha se na dikhetho tsa mongoli — e lumella 'me e sebetsa le ho hlophisa hohle.",
      noProviders: 'Ha ho mongoli o fumanehang bakeng sa seti sena sa theknoloji hona joale.',
      ready: 'E lokile',
      needsSignIn: 'E hloka ho kena',
      needsSetup: 'E hloka ho hlophisa',
      openamerIncluded: 'E kenyelletsoeng le OpenAmer subscription — kena ho OpenAmer Portal ho e thibela.',
      openamerAuthNeededTitle: 'Kena ho OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} e bolokiloe empa e ke ke ea sebetsa ho fihlela u kena ho OpenAmer Portal.`,
      openamerAuthSignIn: 'Kena',
      openamerAuthDoneTitle: 'OpenAmer Portal e hokahane',
      openamerAuthDoneMessage: 'Backends tsa subscription ea hau li sebetsa hona joale.',
      openamerAuthFailed: 'Kena ho OpenAmer Portal ha e phethahale',
      noApiKeyRequired: 'Ha ho hlokahala phatlalatso ea API.',
      postSetupHint: step =>
        `Backend ena e hloka ho kenya ka nako e le 'ngoe (${step}). E sebetsa ho mochine ena — e ka nka metsotso e meng.`,
      postSetupInstalledHint: 'E kentsoe. E tsenya hape ho hlophisa feela haeba ho na le ntho e felletseng.',
      postSetupRun: 'E tsenya ho hlophisa',
      postSetupRerun: 'E tsenya hape ho hlophisa',
      postSetupInstalled: 'E kentsoe',
      postSetupRunning: 'E kenya…',
      postSetupStarting: 'E qala…',
      postSetupCompleteTitle: 'Ho hlophisa ho phethahale',
      postSetupCompleteMessage: step => `${step} e kentsoe.`,
      postSetupErrorTitle: 'Ho hlophisa ho phethahale ka liphoso',
      postSetupErrorMessage: step => `Sheba log ea ${step}.`,
      postSetupFailed: step => `Ha e khone ho tsamaisa ho hlophisa ${step}`,
      webSearchActive: backend => `Batla: ${backend}`,
      webExtractActive: backend => `Khetho: ${backend}`,
      webCapabilityUnset: 'Ha e be e leboholi',
      webUseForSearch: 'Sebedisa bakeng sa ho batla',
      webUseForExtract: 'Sebedisa bakeng sa ho khetha',
      webUsedForSearch: 'Backend ea ho batla',
      webUsedForExtract: 'Backend ea ho khetha',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} joale e sebetsana le webe ${capability}.`,
      failedSelectCapability: provider => `Ha e khone ho seta ${provider}`,
      loadingModels: 'Ho laola kataloge ea modelo…',
      modelSectionTitle: 'Mofuta',
      modelCount: count => `${count} mofuta${count === 1 ? '' : 's'}`,
      modelInUse: 'E sebelisoang',
      modelDefault: 'ea tlhaho',
      modelInactiveHint: 'Khetha backend ena pele ho fetola modelo ea eona.',
      modelSelectedTitle: 'Modelo e khethiloeng',
      modelSelectedMessage: model => `${model} e sebetsa ho diseshene tse ncha.`,
      failedSelectModel: model => `Ha e khone ho khetha ${model}`
    },
    closeSettings: 'Koala litlhophiso',
    exportConfig: 'Romela tlhophiso kantle',
    importConfig: 'Kenya tlhophiso',
    resetToDefaults: 'Khutlisetsa litlhophisong tsa kamehla',
    resetConfirm: 'Khutlisetsa litlhophiso tsohle ho tsa kamehla tsa OpenAmer?',
    exportFailed: 'Ho romela kantle ho hlolehile',
    resetFailed: 'Ho seta botjha ho hlolehile',
    nav: {
      providers: 'Bafani',
      providerAccounts: 'Diakhaonto',
      providerApiKeys: 'Dinotlolo tsa API',
      providerCustomEndpoints: 'Dintlha tsa ho qetela tse ikgethileng',
      gateway: 'Kgoro',
      apiKeys: 'Disebediswa le Dinotlolo',
      keybinds: 'Dikgaoletso tsa Khiiboto',
      keysTools: 'Disebediswa',
      keysSettings: 'Ditlhophiso',
      mcp: 'MCP',
      archivedChats: 'Meqoqo e Kentsweng Polokelong',
      about: 'Ka',
      billing: 'Tepa',
      notifications: 'Ditsebiso',
      plugins: 'Dipulakani',
      groups: {
        chat: 'Puisano le likarabo',
        connect: 'Phihlello le linotlolo',
        behavior: 'Boitšoaro',
        surface: 'Sebopeho',
        system: 'Tsamaiso'
      },
      appearanceViews: {
        display: 'Pontšo',
        language: 'Puo',
        pet: 'Molekane',
        theme: 'Sekao'
      },
      modelViews: {
        main: 'Mofuta oa mantlha',
        fallback: 'Mefuta ea khutlelo',
        auxiliary: 'Mefuta ea thuso',
        subagents: 'Baemeli ba tlase',
        moa: 'Motsoako oa Baemeli'
      }
    },
    plugins: {
      title: 'Plugins tsa desktop',
      blurb:
        'Likenyelo tsa UI tse kenngileng app ena — li kopanngoe le build, kapa li beiloe folderng ea desktop-plugins (ho kenyelletsa tseo OpenAmer e li ngolang). Ho li khomatsa ho ntša plugin ka nako ea letsatsi ebile ho hlola ho qala hape.',
      count: n => `${n} e kentsweng`,
      openFolder: 'Bula folder ea plugins',
      rescan: 'Hlahloba hape',
      reveal: 'Bonahala molaetsing oa faele',
      enable: 'Matlafatsa',
      disable: 'Ima',
      failed: 'hlotse',
      empty: 'Ha ho plugins tsa desktop tse kenngileng hantle.',
      kinds: {
        bundled: 'li kopanngoe',
        disk: 'disk',
        runtime: 'nako ya ho sebetsa'
      },
      manage: 'Laola plugins tsa agent'
    },
    notifications: {
      title: 'Litsebiso',
      intro:
        'Litsebiso tsa desktop tsa tlhaho, tse fapaneng le litshebiso tsa ka hare ho app. Tsena ke tsa sesebeliso sa lebone — komputase ka’ng le ka’ng e boloka litlhophiso tsa eona.',
      enableAll: 'Enable litsebiso',
      enableAllDesc: 'Swithchi e kholo. Tima sena ho khomatsa litsebiso tsohle tse ka tlase.',
      focusedHint: 'Litsebiso tsa pheletso li sebetsa feela ha OpenAmer e le background.',
      kinds: {
        approval: {
          label: 'Tumelelo e hlokahala',
          description: 'Command e emetse hore u e tumelle kapa u e hane.'
        },
        input: {
          label: 'Kenya lintlha',
          description: 'OpenAmer e botsitse potso kapa e hloka password kapa sephiri.'
        },
        turnDone: {
          label: 'Karabo e lokile',
          description: 'Turn e felitse ha OpenAmer e ne e le background.'
        },
        turnError: {
          label: 'Turn e hlotse',
          description: 'Turn e felitse ka phoso.'
        },
        backgroundDone: {
          label: 'Mosebetsi oa background o felitse',
          description: 'Command ea terminal ea background e pheletse.'
        },
        credits: {
          label: 'Litsebiso tsa credit',
          description: 'Tšebeliso ea credit e khomatsoe kapa e khutlile.'
        }
      },
      test: 'Romela tsebiso ea teko',
      testTitle: 'OpenAmer',
      testBody: 'Litsebiso li sebetsa.',
      testSent:
        'Teko e romelletse. Ha ho se na se hlahang, hlahloba litlhomo tsa tsebiso tsa OS ea hau le Focus/Do Not Disturb.',
      testUnsupported: 'Sistimi ena ha e tšebehe litsebiso tsa tlhaho.',
      completionSoundTitle: 'Molumo oa Pheletso',
      completionSoundDesc: 'O betla ha turn ea agent e fela. Khetha ebe u e shebe here.',
      completionSoundPreview: 'Pono pele'
    },
    sections: {
      model: 'Modela',
      chat: 'Puisano',
      appearance: 'Ponahalo',
      workspace: 'Sebaka sa mosebetsi',
      safety: 'Tšireletso',
      memory: 'Memori & Context',
      voice: 'Lentswe',
      advanced: 'Tse tletseng'
    },
    searchPlaceholder: {
      about: 'Ka OpenAmer Desktop',
      config: 'Batla litlhophiso...',
      gateway: 'Kopano ea Gateway...',
      keys: 'Batla likhi ea Search API...',
      mcp: 'Batla liserba tsa Search MCP...',
      sessions: 'Batla litsela tsa bo-archive...'
    },
    modeOptions: {
      light: {
        label: 'Leseli',
        description: 'Libopeho tsa desktop tse khanyang'
      },
      dark: {
        label: ' Lefifi',
        description: 'Sebaka sa mosebetsi se sa khanyang'
      },
      system: {
        label: 'Sisteme',
        description: 'Latela ponahalo ea OS'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    sessions: {
      loading: 'Ho laolla litšebeletso tse lebelletsoeng…',
      archivedTitle: 'Litšebeletso tse lebelletsoeng',
      archivedIntro:
        'Litšebeletso tse lebelletsoeng li lephale ho sidebar empa li boloka melao eohle ea tsona. Ctrl/⌘-click chat ho sidebar ho lebelletsa.',
      emptyArchivedTitle: 'Ha ho lebelletsoeng',
      emptyArchivedDesc: 'Lebelletsa chat ho lephale hona.',
      unarchive: 'Tlohela lebelletso',
      deletePermanently: 'Hlakola ka ho feletseng',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'E khutlisitswe',
      deleteConfirm: title => `Hlakola ka ho feletseng "${title}"? E ka se khutlisiswe.`,
      autoArchiveTitle: 'Lebelletsa boemo bo secha bo lebelletsoeng bo lefe',
      autoArchiveDesc:
        "Lebelletsa boemo bo secha bo lebelletsoeng bo lefe bo e le bo se ke bo fetoheng. Litšebeletso tse lebelletsoeng ha li lebelletsoeng, 'me ha ho hlakoloa — litšebeletso tse lebelletsoeng li lefe feela.",
      autoArchiveDaysLabel: 'Lebelletsa ka morago',
      autoArchiveDaysUnit: 'litsone tsa ho se sebedisa',
      autoArchiveFailed: 'Ha e khone ho ntlafatsa lebelletso e lefe',
      defaultDirTitle: 'Direkthara ea prohekete ea ho lekana',
      defaultDirDesc:
        'Litšebeletso tse ncha li qala ho folder ena ha u khetha e nngwe. Hlahela ho se khetho ho sebelisa direkthara ea hau ea lehae.',
      defaultDirUpdated:
        'Tlaleho ea projeke ea default e ntlafalitsoe — qala lipotso tse ncha (Ctrl/⌘+N) ho e etsa hore e sebetsa',
      defaultsTo: label => `E ikhethoa ho ${label}.`,
      change: 'Fetola',
      choose: 'Khetha',
      clear: 'Hlakola',
      notSet: 'Ha e be e leboholi',
      failedLoad: 'Ha e khone ho laola litaba tsa ho boloka',
      unarchiveFailed: 'Ho khupha ha e felile',
      deleteFailed: 'Ho hlakola ha e felile',
      updateDirFailed: 'Ha e khone ho ntlafatsa tlaleho ea default',
      clearDirFailed: 'Ha e khone ho hlakola tlaleho ea default'
    },
    customEndpoints: {
      title: 'Lintlha tsa ho qetela tse ikhethileng',
      delete: 'Hlakola ntlha ea ho qetela',
      emptyTitle: 'Ha ho lintlha tsa ho qetela tse ikhethileng',
      emptyDesc: 'Kenya ntlha ea ho qetela e lumellanang le OpenAI ka tlase.',
      providerId: 'ID ea mofani',
      endpointUrl: 'URL ea ntlha ea ho qetela',
      defaultModel: 'Mofuta oa motheo',
      apiKey: 'Senotlolo sa API',
      useForNewChats: 'Sebelisa lipuisanong tse ncha',
      discover: 'Fumana mefuta',
      newEndpoint: 'Ntlha e ncha ea ho hokela'
    },
    computerUse: {
      checking: 'Ho hlahloba boemo ba Tšebeliso ea Khomphutha…',
      installHint: 'Kenya karolo ea morao ea cua-driver ka tlase ho laola mochini ona.',
      screenRecording: 'Ho rekota skrine',
      driverHealth: 'Bophelo ba driver',
      ready: 'Tšebeliso ea Khomphutha e lokile. Kopa moemeli ho tšoara app le ho tobetsa mona le mane.'
    },
    uninstall: {
      dangerZone: 'Sebaka sa kotsi',
      confirm: 'Netefatsa ho tlosa',
      action: 'Tlosa OpenAmer',
      guiTitle: 'Tlosa GUI ea Puisano feela',
      guiDesc: 'Tlosa app ena ea desktop. Moemeli oa OpenAmer, tlhophiso ea hau, le lipuisano kaofela li sala.',
      guiConsequence: 'GUI ea Puisano ea desktop (app ena le data ea eona)',
      liteTitle: 'Tlosa GUI + moemeli, boloka data ea ka',
      liteDesc:
        'Tlosa app le moemeli oa OpenAmer, empa boloka tlhophiso, lipuisano, le liphiri bakeng sa ho kenya hape nakong e tlang.',
      liteConsequence: 'GUI ea Puisano le moemeli oa OpenAmer (tlhophiso, lipuisano, le liphiri li bolokiloe)',
      fullTitle: 'Tlosa tsohle',
      fullDesc:
        'Tlosa app, moemeli, le data eohle ea mosebelisi - tlhophiso, lipuisano, mesebetsi e reriloeng, liphiri, le logs.',
      fullConsequence:
        'TSOHLE - GUI ea Puisano, moemeli oa OpenAmer, le tlhophiso eohle ea hau, lipuisano, liphiri, le logs'
    },
    billingUi: {
      threshold: 'Moeli',
      thresholdAria: 'Moeli oa ho tlatsa ka boiketsetso',
      reloadTo: 'E tlatsetse ho',
      reloadToAria: 'Kakaretso ea ho tlatsa hape ka boiketsetso',
      turnOffQuestion: 'Tima ho tlatsa ka boiketsetso?',
      turnOff: 'Tima',
      disable: 'Khubaza e fune',
      openVerification: 'Bula leqephe la ho netefatsa',
      dismiss: 'Hlohatsa',
      waiting: 'Emang ele link ea ho netefatsa...',
      verifyToContinue: 'Netefatsa ho tsoela',
      openPortal: 'Bula portal',
      currentPlan: 'Kopo ea hajoale',
      scheduled: 'E rereng',
      downgrade: 'Theohela',
      backToBilling: 'Khutlela k lichaba',
      plans: 'Kopo',
      noPlans: 'Ha ho na kopo tse khonehang ho fetolha ho ea ho jaana.',
      tryAgain: 'Leka hape'
    },
    memoryProvider: {
      loadFailed: error => `Ho hlolehile ho loda litlhophiso tsa mofani oa memori: ${error}`,
      retry: 'Leka hape',
      loading: 'Ho loading litsetting tsa mofutsi wa khopori...',
      settingsTitle: label => `Litlhophiso tsa ${label}`,
      pillSet: label => `${label} e behiloe`,
      pillUnset: label => `${label} ha e so behoe`,
      fullConfig: 'Config kaofolo...'
    }
  },
  starmap: {
    title: 'Lerata ea khopamo',
    close: 'Hlohisa lerata ea khopamo',
    refresh: 'Hlobisa hape',
    memory: 'Khopamo',
    filterAll: 'Tsohle',
    filterUsed: 'Sebentseng',
    filterLearned: 'Se ithutileng',
    viewGraph: 'Chifumane',
    loadFailed: 'Ha ho kgone ho lata lerata ea khopamo',
    loading: 'Ho lata…',
    emptyTitle: 'Ha ho letho se ithutileng',
    emptyDesc: 'Ha OpenAmer a etsa mesebetsi le lithuto tsa hao, li tla hape fa kae.',
    share: 'Arolela mapa',
    shareHint:
      'Kopana khodo ho arolela mapa kapa namela e ea ho lata. E na le sebope feela, eseng mongolo oa khopamo kapa lithuto.',
    shareTitle: 'Fana / ntlha mapa',
    sharePlaceholder: 'Namela khodo ea mapa…',
    copy: 'Kopana khodo ea mapa',
    copied: 'E kopantsoe!',
    importMap: 'Fana mapa',
    importBtn: 'Lata',
    importEmpty: 'Namela khodo ea mapa ho e lata.',
    importedBadge: 'mapa e fano',
    resetToMine: 'Khutlela mapeng ea ka',
    subtitle: (nodes, clusters) => `${nodes} lithuto ka ${clusters} makategori`,
    importSuccess: nodes => `Ho load-iloe map e nang le ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Hlohisa li-agent',
    title: 'Setafole sa li-agent',
    subtitle: 'Mosebetsi o mocha oa li-subagent tsa potolo e ncha.',
    emptyTitle: 'Ha ho na li-subagent tse phele',
    emptyDesc: 'Ha potolo e etsa mesebetsi e e delegates, li-agent tsa bana li phafatsa progress ea bona fa kae.',
    running: 'Tsotang',
    failed: 'E hlotsoa',
    done: 'E fihletsoe',
    streaming: 'Ho phahama',
    files: 'Litsobo',
    ageNow: 'joale',
    moreFiles: count => `+${count} lifaele tse ling`,
    delegation: index => `Phethiso ${index}`,
    workers: count => `${count} msebense`,
    workersActive: count => `${count} ho sebetsa`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} e sebetsang`,
    failedCount: count => `${count} e hlolehileng`,
    toolsCount: count => `${count} lisebelisoa`,
    filesCount: count => `${count} lifaele`,
    updatedAgo: age => `e update-iloe ${age}`,
    ageSeconds: seconds => `${seconds} metsotsoana e fetileng`,
    ageMinutes: minutes => `${minutes} metsotso e fetileng`,
    ageHours: hours => `${hours} lihora tse fetileng`,
    ageDays: days => `${days} matsatsi a fetileng`,
    durationSeconds: seconds => `${seconds} metsotsoana`,
    durationMinutes: (minutes, seconds) => `${minutes} metsotso ${seconds} metsotsoana`,
    tokens: value => `${value} ditokene`
  },
  commandCenter: {
    close: 'Hlohisa seteishen sa taolo',
    paletteTitle: 'Palette ya taolo',
    back: 'Khutlela',
    searchPlaceholder: 'Batla lipeti, maqepo le ditso',
    goTo: 'E ya kae',
    goToSession: 'E ya khoele',
    branches: 'Makala',
    commands: 'Litao',
    commandCenter: 'Lebenkele la Litao',
    appearance: 'Bokung',
    settings: 'Seteruso',
    changeTheme: 'Fetola thema',
    changeColorMode: 'Fetola mokhoa wa mekhoo…',
    pets: {
      title: 'Dipet',
      placeholder: 'Batla dipet…',
      loading: 'Ho loading galerij ea petdex…',
      error: 'Ha ho kgone ho fihlela galerij ea petdex.',
      staleBackend: 'Qalisa OpenAmer ho sebetsa le dipet — mokotofella o ne a lehola pele ho tsena.',
      empty: 'Ha ho na le dipet tse se tšoanang.',
      turnOff: 'Khoa',
      turnOn: 'Bula',
      installed: 'Kena keng',
      generatedTag: 'Hetsi',
      adoptFailed: 'Ha ho kgone ho nka pet eo.',
      toggleFailed: 'Ha ho kgone ho fetola pet.',
      noneAvailable: 'Ha ho na le dipet — kha ea e le tlase ho e kenya.'
    },
    generatePet: {
      title: 'Hetsa pet',
      placeholder: 'Tlhalosa pet ho e hetsa…',
      promptHint: 'Ngola tlhaloso, e qare eo o tobetsa Enter ho drafta bokhato bo bofour.',
      readyHint: 'Bua Enter ho drafta bokhato bo bofour ho tlhaloso ya hao.',
      generate: 'Hetsa',
      generating: 'Ho hetsa…',
      retry: 'Leka hape',
      hatch: 'Tsaola',
      spawning: 'Ho tsala…',
      hatching: 'Ho tsaola pet ya hao…',
      hatchingSub: 'Ho e fa bopho…',
      hatched: 'E tsaile!',
      hatchComposing: 'Ho e hlomisa…',
      hatchSaving: 'Hoo re fihlile haufi…',
      namePlaceholder: 'Lebisa pet ya hao',
      staleBackend: 'Ntlafatsa OpenAmer ho hetsa dipet.',
      backgroundHint: 'U ka koala sena — OpenAmer o tla u kgatlisa ha ho fihlela.',
      slowProviderHint: 'Sena se ka nka metsemalo e meng',
      remix: 'Ntsohisa',
      remixConfirmTitle: 'U ka ntsohisa bokhato bo?',
      hatchRow: (_state, done, total) => `Ho thala frame ${done} ho ${total}…`,
      remixConfirmBody:
        'Sena se hlahisa setse se secha sa drafts se sebelisa sena e le tshimoloho. Ho nka metsotso e seng kaofela.',
      genericError: 'Generation e hlola — leka hape kapa khetha tlhahiso.',
      referenceImageTooLarge: 'Setšoantšo sa reference se kholo haholo. Sebelisa se ka tlase ho 16 MB.',
      referenceImageInvalid: 'Ho hlola ho bala setšoantšo seo sa reference. Leka PNG, JPG, WebP, kapa GIF.',
      adopt: 'Ama',
      startOver: 'Qala hape'
    },
    startInBranch: branch => `Puisano e ncha ho ${branch}`,
    installTheme: {
      title: 'Kenya motheme…',
      pageTitle: 'Kenya motheme',
      placeholder: 'Batla VS Code Marketplace...',
      loading: 'Ho batla Marketplace...',
      error: 'Ho hlola ho fihla Marketplace.',
      empty: 'Ha ho na themes tse lumellanang.',
      install: 'Kenya',
      installing: 'Ho install-a...',
      installed: 'E install-iloe',
      installs: count => `${count} dikenyetso`
    },
    settingsFields: 'Mafang a Settings',
    mcpServers: 'Diseribara tsa MCP',
    archivedChats: 'Dipotlo tseo li archived-ileng',
    sections: {
      maintenance: 'Tlhokomelo',
      sessions: 'Diseshene',
      system: 'Sistimi',
      usage: 'Tšebeliso'
    },
    sectionDescriptions: {
      maintenance: 'Diteko tsa boemo, likopi tsa polokelo, mohlokomeli le data ya memori',
      sessions: 'Batla le ho laola diseshene',
      system: 'Boemo, dilaogo le diketso tsa sistimi',
      usage: 'Tokene, ditjeho le tšebetso ya bokgoni ka nako'
    },
    nav: {
      newChat: {
        title: 'Seshene e ncha',
        detail: 'Qala seshene e ncha'
      },
      settings: {
        title: 'Dipeakanyo',
        detail: 'Hlophisa OpenAmer desktopo'
      },
      skills: {
        title: 'Bokgoni',
        detail: 'Bokgoni, didirisiwa le disebara tsa MCP'
      },
      messaging: {
        title: 'Melaetsa',
        detail: 'Hlophisa Telegram, Slack, Discord, le tse ding'
      },
      artifacts: {
        title: 'Dihlahiswa',
        detail: 'Hlahloba dihlahiswa tse hlahisitsweng'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Phanele ya Disheshini',
        detail: 'Batla, khomaretsa, le ho laola disheshini'
      },
      system: {
        title: 'Phanele ya Sistimi',
        detail: 'Boemo ba Gateway, dilogu, qala bocha/ntlafatsa'
      },
      usage: {
        title: 'Phanele ya Tshebediso',
        detail: 'Token, ditjeho, le mosebetsi wa bokgoni'
      }
    },
    providerNavigate: 'Tsamaisa',
    providerSessions: 'Disheshini',
    refresh: 'Ntlafatsa',
    refreshing: 'E ntse e nchafatsa...',
    noResults: 'Ha ho liphetho tse lumellanang tse fumanoeng.',
    pinSession: 'Khomarela seshene',
    unpinSession: 'Tlosa seshene',
    exportSession: 'Ntsha seshene',
    deleteSession: 'Hlakola seshene',
    noSessions: 'Ha ho diseshene hajoale.',
    gatewayRunning: 'Kou ea melaetsa e sebetsa',
    gatewayStopped: 'Kou ea melaetsa e emisitsoe',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Diseshene tse sebetsang ${count}`,
    restartGateway: 'Qala kou ea melaetsa hape',
    gatewayRestartFailed: 'Ho qala kou ea melaetsa hape ho hlolehile.',
    updateOpenAmer: 'Ntlafatsa OpenAmer',
    actionRunning: 'e ntse e sebetsa',
    actionDone: 'e felile',
    actionFailed: 'e hlōlehile',
    actionStartedWaiting: 'Ketso e qalile, e emetse boemo...',
    loadingStatus: 'E ntse e lata boemo...',
    recentLogs: 'Litlaleho tsa morao-rao',
    noLogs: 'Ha ho litlaleho tse kentsoeng hajoale.',
    days: count => `${count} matsatsi`,
    statSessions: 'Lishene',
    statApiCalls: 'Lipitso tsa API',
    statTokens: 'Lithekeni tse kenang/tse tsoang',
    statCost: 'Kakanyo ea litšenyehelo',
    actualCost: cost => `ea sebele ${cost}`,
    loadingUsage: 'Ho lata tšebeliso...',
    noUsage: period => `Ha ho tšebeliso matsatsing a ${period} a ho qetela.`,
    retry: 'Leka hape',
    dailyTokens: 'Ditokeni tsa letsatsi',
    input: 'keno',
    output: 'tlhahiso',
    noDailyActivity: 'Ha ho tšebetso ea letsatsi.',
    topModels: 'Mehlala e holimo',
    noModelUsage: 'Ha ho tšebeliso ea mohlala hajoale.',
    topSkills: 'Litsebo tse holimo',
    noSkillActivity: "Ha ho ts'ebetso ea bokhoni hajoale.",
    actions: count => `${count} liketso`,
    logFile: 'Faele ea logi',
    logLevel: 'Boemo',
    logSearchPlaceholder: 'Sefa mela ea logi...',
    maintenance: {
      runOps: 'Litlhahlobo',
      doctor: 'Matha ngaka',
      doctorDesc: 'Hlahloba bophelo ba ho kengoa, tlhophiso le bafani',
      securityAudit: 'Tlhahlobo ea tšireletso',
      securityAuditDesc: 'Hlahloba tlhophiso le bokhoni bakeng sa litlhophiso tse kotsi',
      backup: 'Theha polokelo',
      backupDesc: 'Kopanya tlhophiso, mehopolo, bokhoni le lishene',
      debugShare: 'Arolelana debug',
      debugShareDesc:
        "Kenya tlaleho e hloekisitsweng + di-log, fumana dikgokahano tse ka arolelanoang (e itlosa ka mor'a lihora tse 6)",
      debugShareRunning: 'Ho kenya tlaleho ya debug...',
      debugShareLinks: 'Arolelana dikgokahano',
      debugShareFailed: 'Ho arolelana debug ho hlolehile',
      copyLink: 'Kopitsa kgokahano',
      linkCopied: 'Kgokahano e kopitsitswe',
      curator: 'Mohlokomeli wa bokgoni',
      curatorDesc: 'Tlhahlobo ya morao e bolokang bokgoni ba khale bo entsweng ke moemeli',
      curatorPaused: 'E emisitswe',
      curatorActive: 'E sebetsa',
      curatorDisabled: 'E timisitswe',
      curatorLastRun: when => `Matsatsi a qetellong ${when}`,
      curatorNeverRan: 'Ha e ise',
      pause: 'Khefutsa',
      resume: 'Tsoela',
      runNow: 'Sebetsa hore joale',
      memoryData: 'Lintlha tsa khopo',
      memoryDataDesc: 'Lifaele tsa khopo tse ha a la sebetsa tse kentse ho seseng saeng saeng',
      memoryProvider: name => `Mofani ea sebetsang: ${name}`,
      builtinMemory: 'tse ha a la sebetsa',
      memoryFile: 'Khopo ya moemong (MEMORY.md)',
      userFile: 'Profile ya mosebelisi (USER.md)',
      bytes: size => size,
      empty: 'se na le letho',
      resetMemory: 'Seta khopo bocha',
      resetUser: 'Seta profile bocha',
      resetAll: 'Seta tse botse bocha',
      resetConfirm: target => `Tlosa ${target}? Sena ha se khonehe ho khutliswa.`,
      resetDone: files => `E tliloe ${files}.`,
      resetFailed: 'Ho seta khopo bocha ho ile ha ka',
      actionStarted: name => `${name} e qalile — e latela rekoto...`,
      actionFailed: name => `${name} e hlolehile ho qala`,
      running: 'E sebetsa...',
      viewLog: 'Lena la ketelo'
    }
  },
  skills: {
    skillArchivedTitle: 'Bohebo bo bolokilwe',
    skillArchivedMessage: 'Ho kgutliswa ka `openamer curator restore`.',
    hub: {
      searchPlaceholder: 'Batla hub ya dithero',
      search: 'Batla',
      searching: 'Ho batla...',
      connectingHubs: 'Ho hokumana le hub ya dithero...',
      connectedHubs: 'Hub tse hokumane:',
      featured: 'Dithero tse tsebangang',
      landingHint:
        'Batla hub ho lehula dithero tse neng li ka installwa ho lethatholo la semmuso, GitHub le mitheng ya sechaba.',
      noResults: 'Ha ho na dithero tse o batlang tse fumanoeng hub.',
      installed: 'Ho installeditse',
      install: 'Installa',
      installing: 'Ho installa...',
      uninstall: 'Fana ho installa',
      uninstalling: 'Ho fana ho installa...',
      updateAll: 'Ntsefatsa tse di installeditse',
      updating: 'Ho ntsefatsa...',
      preview: 'Ponatsha',
      scanning: 'Ho scan...',
      close: 'Koala',
      files: 'Lifiles',
      noReadme: 'Bohebo bong bo na le SKILL.md bo sa bonahaleng.',
      trust: {
        builtin: 'moqolo o ka hare ho',
        trusted: 'o lumelletsweng',
        community: 'sechaba'
      },
      verdictSafe: 'Sireletse',
      verdictCaution: 'Hlokomela',
      verdictDangerous: 'Kotsi',
      policyAllow: 'Ho lumelletswa ho installa',
      policyAsk: 'Hlokomela pele o installa',
      policyBlock: 'Ho thibeditse ho installa ka lenaneo',
      noFindings: 'Ha ho na lintlha tsa polokelo.',
      updateStarted: 'Ho ntsefatsa dithero tse di installeditse...',
      actionFailed: 'Ho etsa bohebo ho ka hokotlo',
      actionLog: "Log ea ts'ebetso",
      loadFailed: 'Hub e hlophohileng ho kgutlisa',
      previewFailed: 'Ponatsha ya bohebo e hlophohileng',
      scanFailed: 'Ho scan ea polokelo ho ka hokotlo',
      searchFailed: 'Ho batla hub ho ka hokotlo',
      resultCount: (count, ms) => `${count} sephetho${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nako e felile: ${sources}`,
      scan: 'Hlahloba',
      findings: count => `${count} phumano${count === 1 ? '' : 's'}`,
      installStarted: name => `Ho install-a ${name}...`,
      uninstallStarted: name => `Ho uninstall-a ${name}...`
    },
    tabSkills: 'Bokhoni',
    tabToolsets: 'Lisebelisoa',
    tabHub: 'Sheba Hub',
    all: 'Tsohle',
    searchSkills: 'Batla bokhoni...',
    searchToolsets: 'Batla lisebelisoa...',
    refresh: 'Nchafatsa bokhoni',
    refreshing: 'Ho nchafatsa bokhoni',
    loading: 'Ho loda bokhoni...',
    noSkillsTitle: 'Ha ho bokhoni bo fumanoeng',
    noSkillsDesc: 'Leka patlisiso e pharaletseng kapa mokhahlelo o mong.',
    noToolsetsTitle: 'Ha ho li-toolset tse fumanoeng',
    noToolsetsDesc: 'Leka potso e pharaletseng ea patlisiso.',
    noDescription: 'Ha ho tlhaloso.',
    configured: 'E hlophisitsoe',
    needsKeys: 'E hloka linotlolo',
    visionModelHint:
      'Vision e sebelisa tlhophiso ea model ea thuso — model e khonang ho sebelisa litšoantšo e khethoa moo, eseng ho mofani ka mong mona.',
    visionModelLink: 'Khetha model ea pono ho Litlhophiso → Mehlala',
    skillsLoadFailed: 'Ho loda bokhoni ho hlolehile',
    toolsetsRefreshFailed: 'Ho nchafatsa li-toolset ho hlolehile',
    skillEnabled: 'Bokhoni bo lumelitsoe',
    skillDisabled: 'Bokhoni bo timisitsoe',
    toolsetEnabled: 'Toolset e lumelitsoe',
    toolsetDisabled: 'Toolset e timisitsoe',
    sortMostUsed: 'E sebelisoang haholo',
    sortMostUsedDesc: '↓ E sebelisoang haholo',
    sortLeastUsedAsc: '↑ E sebelisoang hanyane',
    enableAll: 'Lumella tsohle',
    disableAll: 'Timisa tsohle',
    disableUnused: 'Timisa tse sa sebelisoeng',
    bulkNoChange: 'Ha ho letho le lokelang ho fetoloa.',
    provenance: {
      agent: 'E ithutiloe',
      bundled: 'E hahelitsoe',
      hub: 'Setsi'
    },
    changesApplyNewSessions: 'Liphetoho li sebetsa ho disishini tse ncha.',
    skillUpdated: 'Bokhoni bo nchafalitsoe',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Toolsets "${enabled}/${total}" e sebelisoeng`,
    configureToolset: label => `Setha ${label}`,
    toggleToolset: label => `Tshintsha ${label} setlhopha sa metswalle`,
    appliesToNewSessions: name => `${name} e sebetsa ho diseshene tse ncha.`,
    failedToUpdate: name => `Ho hlola ho update-a ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `E ntlafalitsoe ${count} ${count === 1 ? 'item' : 'items'} bakeng sa diseshene tse ncha.`,
    usageCount: count => `e sebelisitsoe ${count}×`,
    emptyNoneFound: noun => `Ha ho na ${noun} e fumanehang`,
    emptyNothingMatches: query => `Ha ho letho le lumellanang le “${query}”.`,
    emptyNoneAvailable: noun => `Ha ho na ${noun} e lekona hona joale.`,
    edit: 'Lokisa',
    archive: 'Boloka',
    tabPlugins: 'Diplagine',
    searchPlugins: 'Batla plugins...',
    pluginsCount: n => `${n} li-plugin`,
    pluginsEmptyTitle: 'Ha ho na plugins tse fumanehang',
    pluginsEmptyDesc:
      'Kena e le nngwe ho tsoa ho Git repository holimo — plugin tsa agent li lula li sa sebetse ho fihlela li enable-oa.',
    pluginsNoMatch: 'Ha ho na plugin e lumellanang le tlhapuo ena',
    pluginsLoadFailed: 'Ho hlola ho load-a plugins',
    pluginsInstall: 'Kenya',
    pluginsInstallOk: name => `Plugin "${name}" e install-iloe`,
    pluginsInstallFailed: 'Installation e hlola',
    pluginsInstallPlaceholder: 'mong/repo kapa https://github.com/mong/repo',
    pluginsRescan: 'Hlahloba hape',
    pluginsRescanFailed: 'Rescan e hlola',
    pluginsStatusDisabled: 'e khomisitsoe',
    pluginsStatusEnabled: 'e enable-iloe',
    pluginsSearchFailed: 'Tlhapuo ea GitHub e hlola',
    pluginsDiscoverAction: query => `Batla GitHub bakeng sa "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositore e le 'openamer-plugin' bakeng sa "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ha ho na letho GitHub bakeng sa "${query}" — tlhapuo e fumana feela repositories tse nang le topic ea openamer-plugin, 'me tlhapuo ea GitHub e sa netefatsoeng e na le moo e fellang. Install-a mong/repo e nepahetseng holimo.`,
    pluginsStatusInactive: 'ha e sebetse',
    pluginsToggleFailed: 'Ho hlola ho fetola boemo ba plugin'
  },
  webhooks: {
    fieldDescription: 'Kopo',
    fieldDescriptionPlaceholder: 'Kamo webhook ena e etsa (bohle)',
    fieldEvents: 'Lintho',
    fieldEventsPlaceholder: 'A a arohane ka comma, tlahe a lokoe bakeng sa bohle',
    fieldSkills: 'Mabone',
    fieldSkillsPlaceholder: 'Mabone a a arohane ka comma (bohle)',
    fieldDeliver: 'Romela ho',
    fieldDeliverOnly: 'Romela payload feela',
    fieldPrompt: 'Tlhahise',
    fieldPromptPlaceholder: 'Tataiso bakeng sa moemeli ha webhook ena e qala (bohle)',
    nameRequired: 'Lebitiso le lekana',
    create: 'Etsa',
    creating: 'Etsa...',
    created: 'E Etsilwe',
    copy: 'Kopana',
    deliverOptions: {
      log: 'Loga',
      github_comment: 'Comment ka GitHub',
      email: 'Imeile',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    done: 'Ho felile',
    fieldName: 'Lebitso',
    fieldNamePlaceholder: 'mohlala: github-push',
    search: 'Batla webhooks...',
    loading: 'Ho lwala webhooks...',
    loadFailed: 'Webhooks ho ile ha ka ho lwala',
    subscriptions: (count: number) => `Litlamo (${count})`,
    hint: 'Likabelo li fetoha hang-hang ha receiver e sebetsa. Likabelo tse koatlileng li amana liketelo tse tlang.',
    empty: 'Ha ho na le likabelo tsa webhook ho sa keng.',
    disabledTitle: 'Receiver ea webhook koatliloe',
    disabledBody:
      'Webhooks ke platforma ea gateway ea tsona. Ena tsebong ho amana liketelo tse tlang tsa HTTP; likana tsa chat li hlokomela feela ha likabelo li isa Telegram, Discord, Slack, kana kana ea bang.',
    enable: 'Ena webhooks',
    enabling: 'Ho ena...',
    enabled: (name: string) => `E lumelletsoe: "${name}"`,
    disabled: (name: string) => `E thibetsoe: "${name}"`,
    enableRow: 'Ena',
    disableRow: 'Kotla',
    delete: 'Tlosa',
    deleting: 'Ho tlosa...',
    deleted: 'Webhook e tlositsoe',
    deleteTitle: 'Tlosa webhook',
    deleteDescPrefix: 'Sena se tla tlosa ka ho sa pheme ',
    deleteDescSuffix: '. Ha ho khonehang ho boha.',
    deleteFailed: (name: string) => `Ho hlotse ho tlosa "${name}"`,
    toggleFailed: (name: string) => `Ho hlotse ho ntlafatsa "${name}"`,
    newSubscription: 'Kabelo ncha',
    restarting: 'Gateway e qala ho bocha...',
    restartNeeded: 'Webhooks li enetsoe, empa gateway e ntse e hlokomela ho qala bocha pele receiver e ka tla online.',
    restartGateway: 'Qala kgoro bocha',
    restartingGateway: 'E qala bocha...',
    restartFailed: (detail: string) => `Ho qala kgoro bocha ho hlolehile${detail}`,
    enabledRestarting: 'Dihokelo tsa webe li lumelitsoe; kgoro e qala bocha...',
    all: '(kaofela)',
    deliverOnly: 'romela feela',
    createdTitle: 'Ngoliso e entsoe',
    createdSecretHint: 'Kopitsa lekunutu hona joale — le bontšoa hang feela.',
    webhookUrl: 'URL ea hokelo ya webe',
    secretOnce: 'Sephiri (se bontšoa hanngoe)',
    createFailed: (detail: string) => `Ho hlotsoe ho theha: ${detail}`
  },
  profiles: {
    close: 'Bitsa m profiles',
    nameHint: 'Litso tse tlase, dinomoro, li-hyphen le li-underscore. E tlameha qala ka letso kapa nomoro.',
    title: 'M profiles',
    search: 'Batla m profiles...',
    loading: 'Ho loading m profiles...',
    newProfile: 'Profile ncha',
    allProfiles: 'M profiles ohle',
    showAllProfiles: 'Bontsha m profiles ohle',
    manageProfiles: 'Laola m profiles…',
    color: 'Mmala…',
    noProfiles: 'Ha ho na m profile empa.',
    selectPrompt: 'Kha ea profile ho bona lintlha tsa eona.',
    refresh: 'Refresh m profiles',
    refreshing: 'Ho refresh m profiles',
    rename: 'Bitsa lebitiso',
    autoColor: 'Boiketsetso',
    default: 'kamehla',
    env: 'tikoloho',
    defaultBadge: 'Kamehla',
    renameMenu: 'Fetola lebitso…',
    editSoul: 'Fetola SOUL.md…',
    copySetup: 'Kopitsa tlhophiso',
    copying: 'E ntse e kopitsa...',
    modelLabel: 'Mofuta',
    skillsLabel: 'Bokhoni',
    notSet: 'Ha e setoa',
    soulDesc: 'Taelo ea sistimi le litaelo tsa botho tse kentsoeng profaeleng ena.',
    soulOptional: 'ka boikhethelo',
    soulPlaceholderCloned: 'e kopisitsoe',
    soulPlaceholderEmpty: 'e se nang letho',
    unsavedChanges: 'Liphetoho tse sa bolokoang',
    loadingSoul: 'E ntse e lata SOUL.md...',
    emptySoul: 'SOUL.md e se nang letho — qala ho ngola botho...',
    saving: 'E ntse e boloka...',
    saveSoul: 'Boloka SOUL.md',
    deleteTitle: 'Hlakola profaele?',
    deleteDescPrefix: 'Sena se tla hlakola',
    deleteDescMid: 'le ho tlosa',
    deleteDescSuffix: 'foldara. Sena se ke ke sa etsolloa.',
    deleting: 'E ntse e hlakola...',
    createDesc: 'Diprofaele ke tikoloho tse ikemetseng tsa OpenAmer: tlhophiso, bokhoni le SOUL.md tse arohaneng.',
    nameLabel: 'Lebitso',
    cloneFrom: 'Kopitsa ho tsoa',
    cloneFromNone: 'Ha ho letho (e se nang letho)',
    cloneFromDesc: 'E kopitsa tlhophiso, bokhoni le SOUL.md ho tsoa profaeleng ea mohloli e khethiloeng.',
    cloneFromDefault: 'Kopitsa ho tsoa kamehla',
    cloneFromDefaultDesc: 'Kopitsa tlhophiso, bokhoni le SOUL.md ho tsoa profaeleng ea hau ea kamehla.',
    nameRequired: 'Lebitso lea hlokahala.',
    creating: 'Ho etsa...',
    createAction: 'Etsa profaele',
    renameTitle: 'Fetola lebitso la profaele',
    renameDescPrefix: 'Ho fetola lebitso ho ntlafatsa foldara ea profaele le li-script leha e le life tsa wrapper ho',
    renameDescSuffix: '.',
    newNameLabel: 'Lebitso le lecha',
    renaming: 'Ho fetola lebitso...',
    created: 'Profaele e entsoe',
    renamed: 'Lebitso la profaele le fetotsoe',
    deleted: 'Profaele e hlakotsoe',
    setupCopied: 'Taelo ea setup e kopitsoe',
    soulSaved: 'SOUL.md e bolokiloe',
    failedLoad: 'Ho hlotsoe ho kenya liprofaele',
    failedDelete: 'Ho hlotsoe ho hlakola profaele',
    failedCopy: 'Ho hlotsoe ho kopitsa taelo ea setup',
    failedLoadSoul: 'Ho hlotsoe ho kenya SOUL.md',
    failedSaveSoul: 'Ho hlotsoe ho boloka SOUL.md',
    failedCreate: 'Ho hlotsoe ho etsa profaele',
    failedRename: 'Ho hlotsoe ho fetola lebitso la profaele',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Fetela ho ${name}`,
    actionsFor: name => `Diketso tsa ${name}`,
    colorFor: name => `Mmala wa ${name}`,
    setColor: color => `Beha mmala ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Taelo ya sistimi / botho ba profaele ena.
Tlohela e se na letho ho boloka ${mode} ya kamehla.`,
    invalidName: hint => `Lebitso le fosahetseng. ${hint}`
  },
  cron: {
    days: {
      '0': 'Sontaha',
      '1': 'Mantaha',
      '2': 'Latsatsong',
      '3': 'Labone',
      '4': 'Labone',
      '5': 'Tlhatshe',
      '6': 'Mochao',
      '7': 'Sònyay'
    },
    topOfHour: 'Ho qala hora ka nako e mong le e e hodimeng',
    newCron: 'Cron e ncha',
    emptyDescNew:
      'Rela prompt ho tsama le tefiso ea cron. OpenAmer e tla e sebetsa mme a kape liphetho koping e o khethang.',
    emptyDescSearch: 'Leka ho batla ka kopo e phatlalalitsoeng.',
    emptyTitleNew: 'Ha ho na mesebatsi e rerilweng kahoo',
    emptyTitleSearch: 'Ha ho na khoneho',
    last: 'Eo pele:',
    next: 'E latelang:',
    noRuns: 'Ha ho na mesebatsi e entsweng kahoo',
    manage: 'Laola',
    showRuns: 'Bontsha mesebatsi',
    hideRuns: 'Fihla mesebatsi',
    runHistory: 'Histori ea mesebatsi',
    actionsTitle: 'Mesebatsi ea cron',
    resume: 'Tsohela cron',
    pause: 'Emisa cron',
    resumeTitle: 'Tsohela',
    pauseTitle: 'Emisa',
    triggerNow: 'Tsena hore joale',
    edit: 'Fetola cron',
    deleteTitle: 'Moma mosebatsi oa cron?',
    deleteDescPrefix: 'Sena tla tlosa',
    deleteDescSuffix: "ka mor'a pele. O tla ema ho luma hang kaofela.",
    deleting: 'Ho tlakala...',
    resumed: 'Cron e tsotsoe',
    paused: 'Cron e emisitsoe',
    triggered: 'Cron e laetsoe',
    deleted: 'Cron e tlotsoa',
    created: 'Cron e etsulitsoe',
    updated: 'Cron e ntlafatsitsoe',
    failedLoad: 'Ho lebetse ho bula mesebatsi ea cron',
    failedUpdate: 'Ho lebetse ho ntlafatsa mosebatsi oa cron',
    failedTrigger: 'Ho lebetse ho laeta mosebatsi oa cron',
    failedDelete: 'Ho lebetse ho tlosa mosebatsi oa cron',
    blueprints: {
      dialogDesc: 'Kena lintlha hlophisa.',
      scheduleIt: 'Hlophisa',
      scheduling: 'Ho hlophisa',
      scheduled: 'Pale e hlophile',
      loading: 'E batsoa pale',
      failedLoad: 'Ho hlola ho batsoa pale',
      emptyTitle: 'Ha ho pale e fumaneha',
      emptyDesc: 'Ha ho automatiki pale e fumaneha mo backend.',
      tab: 'Meralo',
      startFrom: 'Qala ho tloha',
      custom: 'E ikhethileng',
      subtitle: 'Diautomation tse lokiselitsoeng'
    },
    scheduleLabels: {
      'every-15-minutes': 'Metsotso e 15 e meng le e meng',
      custom: 'E ikhethileng',
      daily: 'Ka letsatsi',
      weekdays: 'Matsatsi a beke',
      weekly: 'Ka beke',
      monthly: 'Ka khoeli',
      hourly: 'Ka hora'
    },
    scheduleHints: {
      daily: 'Letsatsi le leng le le leng ka 9:00 hoseng',
      weekdays: 'Mantaha ho fihla Labohlano ka 9:00 hoseng',
      weekly: 'Mantaha o mong le o mong ka 9:00 hoseng',
      monthly: "Letsatsi la pele la khoeli e 'ngoe le e 'ngoe ka 9:00 hoseng",
      hourly: "Qalong ea hora e 'ngoe le e 'ngoe",
      'every-15-minutes': 'Metsotso e 15 e meng le e meng',
      custom: 'Mokhoa oa Cron kapa puo e tlhaho'
    },
    failedSave: 'Ho hlolehile ho boloka mosebetsi oa cron',
    editTitle: 'Fetola mosebetsi oa cron',
    createTitle: 'Mosebetsi o mocha oa cron',
    editDesc: 'Ntlafatsa kemiso, taelo, kapa sepheo sa ho romela. Liphetoho li tla sebetsa tsamaisong e latelang.',
    createDesc:
      'Bea kemiso ea taelo hore e tsamaee e le ka bo eona. Sebelisa mokhoa oa Cron kapa polelo e tlhaho e kang "metsotso e 15 e meng le e meng".',
    nameLabel: 'Lebitso',
    namePlaceholder: 'Tlhahisoleseding ea hoseng',
    promptLabel: 'Taelo',
    promptPlaceholder:
      'Etsa kakaretso ea likhoele tsa Slack tseo ke sa li balang ebe o nthomella tse 5 tse holimo ka imeile...',
    frequencyLabel: 'Makhetlo',
    deliverLabel: 'Romela ho',
    deliverNeedsHomeChannel: 'beha kanale ea lapeng pele',
    modelLabel: 'Mohlala',
    modelDefault: 'Kamehla (mohlala oa lefatše)',
    customScheduleLabel: 'Kemiso e ikhethileng',
    customPlaceholder: '0 9 * * * kapa matsatsi a beke ka 9 hoseng',
    customHint:
      'Polelo ea Cron, kapa lipoleloana tse kang "hora e \'ngoe le e \'ngoe" kapa "matsatsi a beke ka 9 hoseng".',
    optional: 'Ka boikhethelo',
    promptRequired: 'Taelo ea hlokahala.',
    promptScheduleRequired: 'Taelo le kemiso lia hlokahala.',
    scheduleRequired: 'Kemiso ea hlokahala.',
    scriptOnlyEditHint: 'Mosebetsi oa script feela (ha ho taelo ea AI). ID ea mosebetsi:',
    saveChanges: 'Boloka liphetoho',
    createAction: 'Theha cron',
    tabs: {
      jobs: 'Mesebetsi',
      blueprints: 'Meralo'
    },
    close: 'Koala cron',
    title: 'Mesebetsi e reriloeng',
    search: 'Batla mesebetsi ea cron...',
    loading: 'Ho kenya mesebetsi ea cron...',
    states: {
      enabled: 'e lumelletsoe',
      scheduled: 'e reriloeng',
      running: 'e sebetsa',
      paused: 'e emisitsoe',
      disabled: 'e koetsoe',
      error: 'phoso',
      completed: 'e phethiloe'
    },
    deliveryLabels: {
      local: 'Desktophu ena',
      email: 'Imeile',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `letsatsi ${value}`,
    everyDayAt: time => `Letsatsi le leng le le leng ka ${time}`,
    weekdaysAt: time => `Matsatsi a beke ka ${time}`,
    everyDayOfWeekAt: (day, time) => `Nako e ngoe le e ngoe ea ${day} ka ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Khoeli e ngoe le e ngoe ka letsatsi ${dayOfMonth} ka ${time}`,
    everyHourAt: minute => `Hora e ngoe le e ngoe ka :${minute}`,
    actionsFor: title => `Ditso tsa ${title}`,
    runOk: 'Ho lokile',
    runFailed: 'Ho hlolehile'
  },
  artifacts: {
    refreshing: 'Ho khahlisa lihlahlela',
    indexing: 'Ho lenahetsa lihlahlela tsa nako e fetileng',
    tabAll: 'Tsohle',
    tabImages: 'Litekefo',
    tabFiles: 'Lifiles',
    tabLinks: 'Lihokomelo',
    noArtifactsTitle: 'Ha ho na lihlahlela tse fumotse',
    noArtifactsDesc: 'Litekefo le lihlahlela tse hlahlehetsoang li bona ha litheme li etsa mesebetsi.',
    failedLoad: 'Ho lebetse ho lata lihlahlela',
    openFailed: 'Ho lebetse ho bula',
    itemsImage: 'litekefo',
    itemsLink: 'lihokomelo',
    itemsFile: 'lifiles',
    itemsGeneric: 'lintho',
    zero: '0',
    colTitleLink: 'Sehloh sa khokomelo',
    colTitleFile: 'Lebitso',
    colTitleDefault: 'Sehloh / lebitso',
    colLocationLink: 'URL',
    colLocationFile: 'Tsela',
    colLocationDefault: 'Ntho eo',
    colSession: 'Phetoho',
    kindImage: 'tekefo',
    kindLink: 'khokomelo',
    chat: 'Pente',
    copyUrl: 'Kopisha URL',
    copyPath: 'Kopisha tsela',
    search: 'Ocha dihlahisoa...',
    refresh: 'Nchafatsa dihlahisoa',
    kindFile: 'Fayile',
    rangeOf: (start, end, total) => `${start}-${end} ea ${total}`,
    goToPage: (itemLabel, page) => `Yiya kwa leqhe ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Phetoho ncha',
      skills: 'Mebello',
      messaging: 'Ho isa',
      artifacts: 'Lihlahlela'
    },
    searchAria: 'Ebatla litheme',
    searchPlaceholder: 'Ebatla litheme…',
    clearSearch: 'Hlakola batla',
    results: 'Liphetho',
    pinned: 'Etsieng',
    sessions: 'Litheme',
    cronJobs: 'Mosebatsi oa cron',
    groupAriaGrouped: "Bonts'a letheme",
    row: {
      copyId: 'Kopi ID',
      export: 'Eksporta',
      branchFrom: 'Phatela',
      rename: 'Renama',
      archive: 'Boloka',
      newWindow: 'Fenestere e ncha',
      hideTabBar: 'Fihla tab bar',
      openInNewTab: 'Bula ka leqepha le ncha',
      openInSplit: 'Bula ka karolwana',
      copyIdFailed: 'Kopi ea ID ea sesoana e nele khetheho',
      sessionActions: 'Maqetwa a sesoana',
      sessionRunning: 'Sesooana se sebelisa',
      needsInput: 'E hloka o thuso',
      waitingForAnswer: 'E eme karabo ya hao',
      finishedUnread: 'Feiletse — sa baleleng',
      backgroundRunning: 'Mosebetsi wa morao o sebelisa',
      renamed: 'Kopantswe',
      renameFailed: 'Kopantswe e ile ea khetheho',
      renameTitle: 'Kopantswe sesooana',
      renameDesc: 'Ntse chat ena ka leqepha le lebileng. Siya ke le le le sosiso hore e tloswe.',
      untitledPlaceholder: 'Sesooana sa seipei',
      ageNow: 'jwale',
      ageDay: 'letsatsi',
      ageHour: 'hora',
      ageMin: 'metsotso',
      pin: 'Lakela',
      unpin: 'Tlosa pin',
      actionsFor: title => `Diketso tsa ${title}`,
      handoffOrigin: platform => `Ho fetisitsoe ho tsoa ho ${platform}`,
      ownedByProfile: profile => `Profaele: ${profile}`,
      untitledChat: id => `Puisano ${id}`
    },
    dateDivider: {
      today: 'Kajelo lehono',
      yesterday: 'Kajelo',
      thisWeek: 'Kajelo beke ena',
      lastWeek: 'Beke e fetile',
      thisMonth: 'Kajelo kgwedi ena'
    },
    groupAriaUngrouped: 'Hlophisa sessions ka workspace',
    showProjects: 'Bontsha projects',
    showSessions: 'Bontsha sessions',
    groupTitleGrouped: 'Qeda hlophisa sessions',
    groupTitleUngrouped: 'Hlophisa ka workspace',
    allPinned: 'Lintlha ka here e pinned. Qeda pina chat ho bontsha e recents.',
    shiftClickHint: 'Shift-click chat ho pina',
    noWorkspace: 'Ha ho workspace',
    noProject: 'Ha ho project',
    projectEmpty: 'Ha ho sessions e eile',
    noSessions: 'Ha ho sessions e eile',
    projects: {
      sectionLabel: 'Diprojekete',
      newButton: 'Project e ncha',
      createTitle: 'Project e ncha',
      createDesc: 'Lena workspace kena maphofu a le mongwe kapa ho feta.',
      renameTitle: 'Renama project',
      addFolderTitle: 'Kena folder',
      foldersLabel: 'Maphofu',
      ideaPlaceholder: 'Ke eng project ena? (saved to IDEA.md)',
      ideaGenerate: 'Hlahisa idea',
      ideaGenerating: 'E hlahisa...',
      ideaShuffle: 'Rara templates',
      noFolders: 'Ha ho maphofu a kenoeng',
      addFolder: 'Kena folder',
      removeFolder: 'Tlosa',
      create: 'Hlahisa',
      menu: 'Maqhuba a projeke',
      menuRename: 'Fakela lebitso',
      menuAppearance: 'Sebontsho',
      noColor: 'Fela khutso',
      menuAddFolder: 'Tsenya folder',
      menuSetActive: 'Lokela active',
      menuDelete: 'Hlakola',
      reveal: 'Bontsha folder',
      copyPath: 'Kopela tsela',
      removeFromSidebar: 'Fihla sidebar',
      createFailed: 'Sa kgone ho tlhophisa projeke',
      staleBackend:
        'Nolofatsa OpenAmer backend ho tlhophisa projeke — backend ea hao e khutlile ho feta app ena ea desktop (Lakatse → Ntlafatso → Backend).',
      deleteConfirm:
        'Lenyana ena e felisa projeke e bolokileng ho OpenAmer. Lifaele, git repos, le worktrees li tla Sala le tsona.',
      startWork: 'Worktree e ncha',
      newWorktreeTitle: 'Worktree e ncha',
      newWorktreeDesc: 'Lakela lebitsa la branch ya worktree ena.',
      branchPlaceholder: 'mohl. my-feature',
      baseBranchPlaceholder: 'Lefuta branches…',
      baseBranchNone: 'Fela branch',
      startWorkFailed: 'Sa kgone ho tlhophisa worktree',
      convertBranch: 'Lakela branch…',
      convertBranchTitle: 'Lakela branch',
      convertBranchDesc: 'Bula branch e hlokiloeng, kapa tlhophisa worktree bakeng sa branch e sa tloaeleloeng.',
      convertBranchPlaceholder: 'Lefuta branches…',
      convertBranchInstead: 'Lakela branch e lebang',
      branchOpenExisting: 'Bula',
      branchSwitchHome: 'Lakela home',
      branchCreateWorktree: 'Worktree e ncha',
      branchesLoading: 'Lala branches…',
      noBranches: 'Fela branch',
      removeWorktree: 'Tlosa worktree',
      removeWorktreeFailed: 'Sa kgone ho tlosa worktree (liphetoho tse sa bolokang?)',
      removeWorktreeConfirm:
        'Tlosa e ka git (e felisa directory ya worktree; branch e tla Sala), kapa fela fihla lane ho sidebar e sa tlosa worktree.',
      removeWorktreeDirty:
        'Worktree ena e na le liphetoho tse sa bolokang. Tlosa ka matla (e felisa liphetoho tseo), kapa fela fihla lane e sa tlosa worktree.',
      forceRemove: 'Tlosa ka matla',
      back: 'Projeke kaofela',
      namePlaceholder: 'mohl.: Skunkworks',
      ideaLabel: 'Mohopolo',
      primaryBadge: 'ea mantlha',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Bula ${label}`,
      reorder: label => `Hloha ${label}`,
      toggle: label => `Togola sesione tsa ${label}`
    },
    loading: 'Lala…',
    loadMore: 'Lakela more',
    noMatch: query => `Ha ho na sesione e hlophang “${query}”.`,
    newSessionIn: label => `Sesione ncha ka ${label}`,
    showMoreIn: (count, label) => `Bontsha ${count} e nngwe ka ${label}`,
    loadCount: step => `Kopanya ${step} e nngwe`
  },
  composer: {
    queueStuckTitle: 'Otheka o neng a ema ha o romalwe',
    queueStuckBody: 'Tlheme e neng e lebetse ho roma. E sa ntse e le la queue — leka ho e roma.',
    previewUnavailable: 'Tlhahiso ea bonyana e ha ho fumana',
    dictating: 'Ho ngola ka lentsoe',
    preparingAudio: 'Ho lokisa molumo',
    speakingResponse: 'Ho bua karabo',
    readingAloud: 'Ho bala ka hodima',
    themeSuggestions: 'Litlhelo tsa litheme tsa desktop',
    noMatchingThemes: 'Ha ho litheme tse o motanang.',
    themeTryPre: 'Kena',
    themeTryPost: '.',
    attachLabel: 'Namisa',
    files: 'Lifaile…',
    folder: 'Fole…',
    images: 'Litate…',
    pasteImage: 'Kopanya setate',
    promptSnippets: 'Ditapa tsa prompt…',
    tipPre: 'Tlatsoha: ngata',
    tipPost: 'ho emisa lifaile mo othekeng.',
    snippetsTitle: 'Ditapa tsa prompt',
    snippetsDesc: 'Khetha prompt ea qalong ea ho ka ko sehare.',
    dropFiles: 'Bera lifaile ho li namisa',
    dropSession: 'Bera ho khama lenkele le ena',
    snippets: {
      codeReview: {
        label: 'Tlhophlo ea kodo',
        description: 'Hlola phetoho ea haale ka lintho tse phetolotse, maqolo a hlokotse, le lite tse neng tsa bola.',
        text: 'Ka kopo hloa ena ka lintho tse ngangisang, tse phetolotse, le tse neng tsa bola.'
      },
      implementationPlan: {
        label: 'Plan ya ntlha',
        description: 'Tlhama mokhoa pele u ka amang kobo hore phetoho e lula e focused.',
        text: 'Ka kopo etsa plan ya ntlha ya ntlha pele u ka fetola kobo.'
      },
      explainThis: {
        label: 'Hlalosa ena',
        description: "Fata ka botlalo kobo e khethileng e sebetsa 'me u link lifaile tsa bohlokoa.",
        text: "Ka kopo hlalosa kahoo ena e sebetsa 'me u nto lifaile tsa bohlokoa."
      }
    },
    message: 'Molaetsa',
    placeholderStarting: 'O qala OpenAmer...',
    placeholderReconnecting: 'O boela OpenAmer…',
    placeholderFollowUp: 'Romela follow-up',
    startVoice: 'Qala puisano ya lentle',
    queueMessage: 'Lla molaetsa',
    steer: 'Tlaetsa tshepetso ya hajwane',
    stop: 'Imile',
    send: 'Romela',
    speaking: 'Buising',
    transcribing: 'Ho ngola',
    thinking: 'E nahana',
    muted: 'Koalile',
    listening: 'E tloaelo',
    muteMic: 'Koala moikopotso',
    unmuteMic: 'Ntsha moikopotso',
    stopListening: "Ema ho tloaela 'me o romelle",
    stopShort: 'Ema',
    endConversation: 'Fella kakareng ya mophato',
    endShort: 'Qetella',
    stopDictation: 'Ema ho ngola',
    transcribingDictation: 'Ho ngola khaolo',
    voiceDictation: 'Khaolo ya mophato',
    speakReplies: 'Bala likarabo ka thoko',
    stopSpeakingReplies: 'Ema ho bala likarabo ka thoko',
    lookupLoading: 'E ka…',
    lookupNoMatches: 'Ha ho e lekane.',
    lookupTry: 'Lekelela',
    lookupOr: 'kapa',
    commonCommands: 'Litaelo tse tloaelehileng',
    hotkeys: 'Likhetho tse thateng',
    helpFooter: 'e bula paneli e tletseng · backspace e tlosa',
    commandDescs: {
      '/help': 'lenane la litaelo + likhetho',
      '/clear': 'qala kereke e ncha',
      '/resume': 'tsoela kereke e fetileng',
      '/details': 'laola boikarabelo ba transcript',
      '/copy': 'kopi e khethileng kapa mola oa moradi oa hoqetela',
      '/quit': 'Fihla OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'bonya lifaele, liphoofolo, li-URL, git',
      'composer.slash': 'palette ea litaelo',
      'composer.help': 'thuso e potlana (delete ho tlosa)',
      'composer.sendNewline': 'romella · Shift+Enter bakeng sa newline',
      'composer.sendQueued': 'romella turn e latelang e oelang',
      'keybinds.openPanel': 'likhetho tsohle tsa khutlo',
      'composer.cancel': 'koala popover · cancel run',
      'composer.history': 'pota popover / history'
    },
    attachUrlTitle: 'Kopanya URL',
    attachUrlDesc: "OpenAmer o tla e fumana leqephe 'me o le kenyeng sebaka sa lehlo la hao.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Kenyetsa URL e felletseng, mohl.',
    attach: 'Lakanya',
    attachmentOnly: 'Turn e lekane feela',
    emptyTurn: 'Turn e sa na letho',
    editingInComposer: 'Ho ngola ka composer',
    editingQueuedInComposer: 'Ho ngola turn e emisetsweng ka composer',
    queueEdit: 'Ngola',
    queueSendNext: 'E latelang',
    queueSend: 'Romela',
    queueDelete: 'Tlosa',
    queueResume: 'Tsoela',
    queueResumeTip: 'E kgotsofetsoe ke Stop — tsoela go romela diturn tse emileng',
    url: 'URL...',
    wakingProfile: profile => `Ho tsoha ${profile}…`,
    newSessionPlaceholders: [
      'Re haha eng?',
      'Fa OpenAmer mosebetsi',
      'U nahana ka eng?',
      'Hlalosa seo u se hlokang',
      'Re sebetsa eng?',
      'Botsa eng kapa eng',
      'Qala ka sepheo'
    ],
    followUpPlaceholders: [
      'Romela molaetsa o latelang',
      'Eketsa tlhaloso e eketsehileng',
      'Ntlafatsa kopo',
      'Ke eng e latelang?',
      'Tsoela pele',
      'E sutumelle pele',
      'Lokisa kapa tsoela pele'
    ],
    queued: count => `${count} E emetse`,
    queuedPaused: count => `${count} E emetse — e emisitsoe`,
    attachments: count => `${count} sephutheloana${count === 1 ? '' : 's'}`,
    previewLabel: label => `Ponelopele ${label}`,
    couldNotPreview: label => `Ha ho khonehe ho sheba pele ${label}`,
    removeAttachment: label => `Tlosa ${label}`,
    promptLab: {
      title: 'Lab ea litšusumetso',
      description: 'Batla, hlahloba ka sehlooho, kapa boloka litšusumetso tsa hao.',
      searchPlaceholder: 'Fumana litšusumetso',
      saved: 'Litšusumetso tse bolokiloeng',
      savedEmpty: 'Ha ho litšusumetso tse bolokiloeng hajoale',
      topicsTitle: 'Lihlooho',
      showLess: 'Bontša tse fokolang',
      showMore: 'Bontša tse ngata',
      filterAll: 'Kaofela',
      filterCore: 'OpenAmer',
      filterOwn: 'Tsa ka',
      empty: 'Ha ho litšusumetso tse lumellanang',
      emptyHint: 'Khetha sehlooho se seng kapa hlakola patlisiso.',
      newPrompt: 'Tšusumetso e ncha',
      newPromptTitle: 'Sehlooho',
      newPromptBody: 'Mongolo oa tšusumetso o nang le [libaka tsa ho emela]',
      savePrompt: 'Boloka tšusumetso',
      cancelPrompt: 'Hlakola',
      bookmark: 'Tšoaea tšusumetso',
      unsavePrompt: 'Tlosa letšoao',
      removePrompt: 'Phimola tšusumetso',
      suggestedByCore: 'E sisintsoeng ke OpenAmer',
      createdByYou: 'E entsoeng ke uena',
      insertHint: 'ho tšusumetso ho e kenya sebakeng sa ho ngola',
      topics: {
        analyze: 'Sekaseka',
        ask: 'Botsa',
        assist: 'Thusa',
        followUp: 'Latela',
        code: 'Khoutu',
        create: 'Theha',
        edit: 'Fetola',
        learn: 'Ithuta',
        optimize: 'Ntlafatsa',
        personalize: 'Iketsetse',
        prepare: 'Lokisetsa',
        troubleshoot: 'Rarolla mathata'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Bapisa tlhahlobo e thusoang ke AI le tlhahlobo ea matsoho bakeng sa [purpose]: matla, mefokolo e sa bonoeng, le hore na ke mokhoa ofe o hlolang nyeoeng efe.',
          title: 'Bapisa AI le tlhahlobo ea matsoho'
        },
        'compare-options': {
          body: "Thathamisa melemo le mathata a [Option A] le [Option B] bakeng sa [project] ka litekanyetso tse tšoanang, ebe u khothaletsa e le 'ngoe le lebaka.",
          title: 'Lekanya likhetho A le B'
        },
        'compare-history': {
          body: "Bapisa kamoo [projects or approaches] li sebelitse kateng nakong ea [time range] 'me u ntše lithuto tse ntseng li sebetsa.",
          title: "Bapisa ts'ebetso ea nakong e fetileng"
        },
        'summarize-differences': {
          body: 'Akharetsa liphapang tsa bohlokoa pakeng tsa [tool 1] le [tool 2] bakeng sa [use case] ka tafole: bokhoni, litšenyehelo, boiteko, kotsi.',
          title: 'Akharetsa liphapang tsa lisebelisoa'
        },
        'root-cause': {
          body: "Hlahloba [symptom] 'me u arole sesosa sa motheo ho phello e ka thoko. Bakeng sa khopolo e 'ngoe le e 'ngoe, bolela teko e tla e bontša e le leshano.",
          title: 'Arola sesosa le matšoao'
        },
        'measure-claim': {
          body: "Polelo ea ka ke [claim]. Hlalosa tekanyo e tobileng e tla e paka kapa e bontše hore e fosahetse, ebe u e phetha 'me u tlalehe palo.",
          title: 'Fetola polelo hore e be tekanyo'
        },
        'clarify-scope': {
          body: 'Pele u kenya [task] tšebetsong, mpotse lipotso tse hlano tseo likarabo tsa tsona li ka fetolang moralo haholo.',
          title: 'Hlakisa pele u haha'
        },
        'challenge-assumptions': {
          body: 'Thatohali ea bohle baeletsi tseo qoano e etsang ka [area]. Lebisa tse netiseng le tse e nang leheto.',
          title: 'Bula bilekele tse patilo'
        },
        'whats-missing': {
          body: 'Ke eng e sa hokeng hore re bitsa [goal] ho fetsa? Bolisa likha tsa bopaki, liteko, litokomane le ho sebetsana ha lintho tse foseng ka letsoana.',
          title: 'Ke eng e sa hokeng'
        },
        'decision-record': {
          body: 'Ngola rekoto e khutšoane ea kamefelo ea [decision]: maemo, maphato a neng a ntlhatsoa, khetho, tšusumetso, le seo se ka pholotla.',
          title: 'Ngola rekoto ea kamefelo'
        },
        'second-opinion': {
          body: "Betsa joalo ka moqeqehi o nang le skepticism ea [plan or code]. U ka etsa bet eo e ka robong teng pele, 'me e na e le mokotlo o tlhokomohali o ka ba leqhubi?",
          title: 'Fuya khotso ea bobong'
        },
        'plan-my-day': {
          body: "Hlama mosebetsi o sa pheteng mo khojeng ena ka la tšusumetso, 'me khetha lintho tse tharo tseo ke lokela ho etsa kajeno, kaLebisong la sehlare sa ka.",
          title: 'Rala letsatsi la ka'
        },
        'summarize-thread': {
          body: "Kopanya ena konversatione: lifateko tse neng tse etswe, lipotso tse sa areng, le seo se etsahalang ka mor'a. E bolele ka mantlha a 150.",
          title: 'Kopanya ena thoko'
        },
        'draft-reply': {
          body: "Ngola karabo ea [message] ka lentsoe la ka: e khutšoane, e le facts, ho na le filler. Bolisa ntho e le 'ngole eo ke sa hloke ho bona ho tsona.",
          title: 'Ngola karabo'
        },
        checklist: {
          body: "Fetola [goal] e checklist e hlamileng, ho na le step ea ho netisa ka ntho e 'ngole, hore ho letho ho sa ka bolaa ho fetsa ntle le bopaki.",
          title: 'Fetola ena e checklist'
        },
        'meeting-notes': {
          body: "Fetola lintlha tseo ena li lintho tse neng li etsoa, ho na le mong'a le step e latohang, ebe o bole seo sa sa reng sa etsoa.",
          title: 'Lintlha tseo ena li lintho tse neng li etsoa'
        },
        'resume-work': {
          body: "Bala boemo bojoale ba khojeng ena 'me mpolella hantle hore re eme kae, ho netiseng eng, le step e le 'ngole e latohang.",
          title: 'Tsoela moo re emeng'
        },
        'find-open-todos': {
          body: 'Ebatla khojeng ena TODO, FIXME le litsela tse mofutsoa tse sa pheteng, ebe o li hlama ka kotsi.',
          title: 'Ebatla mafetso a sa pheteng'
        },
        'recap-session': {
          body: 'Kopanya noka ea mafetlo a [topic]: se neng se fetohile disk, se neng se boleloa feela, le seo se sa hloke bopaki.',
          title: 'Kopanya noka ea mafetlo'
        },
        'catch-up-changes': {
          body: "Mpolella se neng se fetohile khojeng ena [repo] tsela [date or commit], 'me a phuthahale liphetoho tsa mesebetsi le tse neng li phuthahetsoa le tse neng li hlomantshitsoa.",
          title: 'Kutlisisa liphetofo'
        },
        'restore-context': {
          body: 'Hahlela taba ea ka bakeng sa [task] ho tsoa ho repo le lintlha: se etsang, tsela eo se hlahloboang ka eona, le moo se hangata se senyehang.',
          title: 'Khutlisa taba ea ka'
        },
        'code-review': {
          body: 'Hlahloba phetofo ea hona joale bakeng sa liphoso, mehlala e hlokang tlhokomelo le liteko tse hlokang. Beha liphello ka boemo ba tsona, hammoho le faila le mola.',
          title: 'Tlhahlobo ea khoutu'
        },
        'implementation-plan': {
          body: 'Ngola moralo o mokhutšane oa tšebetso pele o ama khoutu: lifaela, tatellano ea liphetofo, likotsi, le tsela eo mohato o mong le o mong o netefatsoang ka eona.',
          title: 'Moralo oa tšebetso'
        },
        'explain-this': {
          body: 'Hlalosa hore na sena se sebetsa joang mme u ntlhahise lifaela tsa bohlokoa: ntlha ea qalo, letsela la data, le karolo e sa bonahaleng habonolo.',
          title: 'Hlalosa khoutu ena'
        },
        'write-tests': {
          body: 'Ngola liteko tseo phetofo ena e li hlokang, ho kenyelletsa le eona e seng e hloleha pele ho lokisoa. Li tsamaise mme u bontše liphello.',
          title: 'Ngola liteko tse hlokang'
        },
        'find-bug': {
          body: "Fumana lebaka la hore na [symptom] le etsahala hobane'boang. Bopa tlhahlobo e le 'ngoe ka nako, e netefatse kapa e hlole ka tekolo, mme feela kamora moo u fetole khoutu.",
          title: 'Fumana phoso'
        },
        'tighten-diff': {
          body: 'Fokotsa phetofo ena ho fihlela e ba diff e nyane ka ho fetisisa e rarollang bothata. Thataletsa se nkaang hōle le lebaka la tsona.',
          title: 'Boloka diff e nyane'
        },
        'scaffold-feature': {
          body: "Hahla [feature] ho tloha qalong ho fihlela qetellong: mohlala oa data, ntlha ea qalo, liteko le litokomane. Fana ka lebitso la faila e 'ngoe le e 'ngoe eo u e hlahisang.",
          title: 'Hahla feature'
        },
        'write-readme': {
          body: 'Ngola README bakeng sa projekto ena: se etsang, tsela ea ho e tsamaisa, tsela ea ho netefatsa hore e sebetsa, le litakolo tse tsebahalang.',
          title: 'Ngola README'
        },
        'api-endpoint': {
          body: 'Eketsa endpoint bakeng sa [resource]: route, tlhahlobo, mehlala ea liphoso le tekolo ka morao ao. Latela mekhoa e seng e le teng.',
          title: 'Eketsa endpoint'
        },
        'ui-component': {
          body: 'Hahla [component] ka lisebelisoa tse seng e le teng: boemo ba ho loading, bo a khaa, phoso le bo tletseng, hammoho le phapang ea keyboard.',
          title: 'Hahla component ea UI'
        },
        'sample-data': {
          body: 'Hlahisa data ea mehlala e nang le nnete bakeng sa [entity]: mela ea 20 e bontšang mehlala e hlokang tlhokomelo eo UI e lokelang ho e mamella.',
          title: 'Hlahisa data ea mehlala'
        },
        'rename-across': {
          body: 'Fetola [old name] ho [new name] khafetsa moo e sebelisoang, ho kenyeletsoa lipatlisiso, litlhaloso le config. Bontša lelokeho pele ho lokisa.',
          title: 'Fetola khafetsa ho codebase.'
        },
        'extract-function': {
          body: "Khetha [block] ho function e lebitsoeng le lipatlisiso. Boloka boiphihlelo bo le bo le 'ngoe 'me bolele ka hobane lebitso le le nepahetseng.",
          title: 'Khetha function.'
        },
        'migrate-api': {
          body: "Hlela [call site] ho [new API]. Leka phapang eohle ea boiphihlelo 'me u e kopanye le lipatlisiso.",
          title: 'Hlela ho API e ncha.'
        },
        'update-deps': {
          body: "Nqafatsa [dependency] ho boemo bo bocha bo lebohong, phethahatsa liphetoho, 'me u ngolise seo se se lehlakileng ka diff e e lokisitsoeng.",
          title: 'Nqafatsa dependencies.'
        },
        'format-pass': {
          body: 'Phethahatsa formatter ho [path] e le commit e e fapaneng hore phetoho e latelang e be e le bonolo ho o bala. Bontša diff e le formatting feela.',
          title: 'Pass e le formatting feela.'
        },
        'tour-codebase': {
          body: "Nka leeto la ho bala le codebase: difaele tse hlano tse hlalosa haholo, ka tsela e nepahetseng, ka mola o le 'ngoe.",
          title: 'Nka leeto la codebase.'
        },
        'teach-concept': {
          body: "Fetola [concept] ho tloha seo ke se se lebohong ka [related thing], ka mohlala o le 'ngoe o o sebetsang le mohlala o le 'ngoe o o le 'ngoe.",
          title: 'Fetola concept.'
        },
        'trace-dataflow': {
          body: 'Leka [value] ho tloha moo e kenang ho sistimi ho ea moo e bolokilwego le e hlahisitsoeng. Hlalosa hop eohle ka faele le function.',
          title: 'Leka hohala data.'
        },
        'quiz-me': {
          body: "Kopa lipotso tsa [topic] ka lipotso tse hlano tse ekang, 'me u hlalose lipotso tseo ke li lehlang.",
          title: 'Kopa lipotso.'
        },
        'reading-list': {
          body: "Nka lisi e khuts'o ea ho bala ka [topic]: litaba tsa pele, e le e e araba le e e se se araba.",
          title: 'Bua lisi ea ho bala.'
        },
        'profile-hotpath': {
          body: "Phatlalatsa [path or function] 'me u hlalose litšenyehelo tse tharo tsa pele ka palo. Ha u fetole ho fihlela phetoho e e lehlakileng.",
          title: 'Phatlalatsa hot path.'
        },
        'reduce-tokens': {
          body: 'Khetha theko ea token ea [prompt or request] ka haufi ntle le ho lahleheloa karolo e e fetang karabo. Bontša pele le ka morago.',
          title: 'Khetha theko ea token.'
        },
        'cache-plan': {
          body: "Lahla cache bakeng sa [call]: phatlalatso, ho sephutha, risk ea ho se leboha le lipatlisiso tse li bonts'a hore ho se leboha ho se ke ho etsahala.",
          title: 'Fumana kaese'
        },
        'query-tuning': {
          body: "Fumana [query] ho potebela mofuta oo re o bonts'a moralo ka moro. Haeba moralo o sa fetole, bua joalo o eme.",
          title: 'Lula query'
        },
        'bundle-size': {
          body: 'Hlalosa se etseng [bundle] ho holo ka [size] ebe u e tlosa ntle le ho fetola mesebetsi. Proofa phetoho ya boholo.',
          title: 'Fokotseha bundle'
        },
        'set-tone': {
          body: 'Ho tloha hajoale araba ka [tone, e.g. blunt and short]. Boloka khodo le commits ka Seeseme.',
          title: 'Beha tone'
        },
        'set-format': {
          body: 'Araba ka sephetho pele, ebe o lateloe ke mantsheo a mang le a mangata a tšehetsang. Ha ho preamble, ha ho summary qalong.',
          title: 'Beha sebopeho sa karabo'
        },
        'define-boundaries': {
          body: 'Hopola melao ena bakeng sa moro oo: kamehla [do this], esale [do that]. Etsa tsona e sa kope.',
          title: 'Hlalosa ua etsang le ua sa etsang'
        },
        'remember-context': {
          body: 'Boloka ena e le context e tšidurudur: [fact]. E sebedise ka sesesione tsa tšebo e sa kope.',
          title: 'Hopola context ena'
        },
        'explain-my-style': {
          body: 'Bula melao ea ka morao oo mme o hlalose mokhoa oa ka o mosebetsi ka lintho tse hleng, ebe o mpolelle hore uo lokolo ho etsa joalo.',
          title: 'Bula mokhoa oa ka'
        },
        'release-checklist': {
          body: 'Ngola checklist ea release bakeng sa [version]: na ho etsahetseng, na ho romelo, na ho phatlatswa, le trigger ea rollback.',
          title: 'Checklist ea release'
        },
        'migration-plan': {
          body: 'Ngola moralo oa phallo bakeng sa [change]: taelo ea mehato, na ho etsang habeli ka mokotlo, le ho etsa joalo ho hlahlobo boemong bo bong.',
          title: 'Moralo oa phallo'
        },
        'test-plan': {
          body: 'Ngola moralo oa tlhokomelo bakeng sa [feature]: litse tse tlang, test e mong ka e mong, le eo u ka e ngola pele.',
          title: 'Moralo oa tlhokomelo'
        },
        'risk-register': {
          body: 'Lisbatho lithoto tsa [plan] le bokahol, tšusumetso le signale e tlhaseho e e tloholo ka e mong.',
          title: 'Kopano ea lithoto'
        },
        'rollback-plan': {
          body: "Ngola moralo oa rollback bakeng sa [change]: mehato e khahlisetseng ea ho boela, data eo u lokolo ho e boloka, le ho etsa joalo ho bonts'a hore rollback e atlehile.",
          title: 'Moralo oa rollback'
        },
        'debug-repro': {
          body: "Haha mohlala o monyenyane ka ho fetisisa oa ho etsisa [bug] 'me u bontše hore oa hloleha. Ha ho tokiso pele mohlala oa ketsiso o tšepahala.",
          title: 'Haha mohlala oa ketsiso'
        },
        'read-stacktrace': {
          body: "Bala mohala ona oa stack, bolela foreimi ea pele eo e leng ea rona, 'me u bolele hore na khoutu e ne e le boemong bofe ka nako eo.",
          title: 'Bala mohala oa stack'
        },
        'flaky-test': {
          body: 'Fumana hore na hobaneng [test] e sa tsitsa: na ke nako, boemo bo arolelanoang kapa tikoloho? Tlaleha bopaki, ebe u lokisa sesosa.',
          title: 'Laola teko e sa tsitsang'
        },
        'env-diff': {
          body: 'Bapisa tikoloho eo [thing] e sebetsang ho eona le eo e hlolehang ho eona: liphetolelo, litsela, mefuta ea tikoloho, litokelo.',
          title: 'Bapisa tikoloho'
        },
        'recover-state': {
          body: 'Boemo bona bo senyehile: [symptom]. Fumana se ntseng se le teng, etsa khopi ea sona, ebe u lokisa ka mohato o le mong o ka netefatsoang ka nako.',
          title: 'Khutlisa boemo bo senyehileng'
        }
      }
    }
  },
  statusStack: {
    agents: 'Linto',
    running: 'E sebetsa',
    stop: 'Emisa',
    dismiss: 'Hloa',
    coding: {
      title: 'Seseule sa ho sebetsa',
      noBranch: 'Ha ho kgaolo',
      detached: 'e iketletse',
      clean: 'Hloekisa',
      review: 'Kgopela',
      close: 'Koala',
      openChanges: 'Bula dipheto',
      openFile: 'Bula file',
      stage: 'Lakanya',
      unstage: 'Tlosa stage',
      stageAll: 'Lakanya kaofela',
      viewAsTree: 'Bona ka motheo wa tree',
      viewAsList: 'Bona ka list',
      revert: 'Hlakola',
      revertAll: 'Hlakola kaofela',
      revertConfirm: "Tlosa dipheto tsa file ena 'me u e napele khoutong e kileng e akhiloeng? Ke sa kgonehe.",
      revertAllConfirm: "Tlosa dipheto kaofela 'me u napele ditfile khoutong e kileng e akhiloeng? Ke sa kgonehe.",
      staged: 'E lakileng',
      noChanges: 'Ha na dipheto',
      notRepo: 'Haese ke git repository',
      noDiff: 'Ha na diff ya ho bontsha',
      scopeUncommitted: 'E sa akhilweng',
      scopeBranch: 'Lethaga',
      scopeLastTurn: 'Turn ya bofelo',
      commit: 'Komitisa',
      commitAndPush: "Komitisa 'me u romela",
      commitPlaceholder: 'Molaetsa (⌘↵ ho komita)',
      generateCommitMessage: 'Hlahisa molaetsa wa komita',
      stopGenerating: 'Yekela ho hlahisa',
      createPr: 'Etsa PR',
      openPr: 'Bula PR',
      ghMissing: "Kenya GitHub CLI (gh) 'me u kene ho bula li-PR",
      agentShip: 'Kopa OpenAmer ho bula PR',
      agentShipPrompt:
        'Hlahloba liphetoho tsa hajoale, li commit ka molaetsa o hlakileng oa conventional-commit, sututsa lekala, ebe u bula pull request.',
      newBranch: 'Lekala le lecha',
      worktrees: 'Li-worktree',
      changed: count => `${count} e fetohile`,
      ahead: count => `${count} kapele`,
      behind: count => `${count} morao`,
      branchOffFrom: base => `Lekala le lecha ho tloha ${base}`,
      switchTo: branch => `Fetela ho ${branch}`,
      switchFailed: branch => `Akakwazi ho fetolela ho ${branch}`
    },
    background: count => `${count} Semelo`,
    subagents: count => `${count} Moemeli wa tlase${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Mesebetsi ${done}/${total}`,
    exit: code => `tsoa ${code}`
  },
  zones: {
    showHeader: 'Bontša kholo',
    hideHeader: 'Fihla kholo',
    minimize: 'Nyenyefatsa',
    restore: 'Khahlisa',
    closeRunningTitle: 'Koala tafole e sebetsang?',
    closeRunningBody:
      "Thotelo ena e ntse e sebetsa (kapa e emetse ka haeo hao). Koala tafole e ka fihla — thotelo e boloka tsobotso ya hae 'me e ka qalisoa hape ho bohloko.",
    closeRunningConfirm: 'Koala tafole',
    closeOthers: 'Koala tse ding',
    closeToRight: 'Koala ho ea ka ho ja ka moro',
    closeAll: 'Koala tsohle',
    newSessionTab: 'Tafole ncha ea thotelo e ncha',
    dirUp: 'hodima',
    dirDown: 'tlase',
    dirLeft: 'ho ea ka letsoa',
    dirRight: 'ho ea ka moro',
    pluginDisabledBody: 'E-enable boe ba e etsa ka Seting → Plugin ho lula pane e ka hape.',
    editTitle: 'Mothwalemoho',
    editHint: "Khetha mothwalemoho, kapa uhula lipane lipakeng tse ling. Klikha ka ho e letsoa ka ntl'a ho arolahano.",
    reset: 'Khahlisa',
    templates: 'Lipotokelo',
    custom: 'Tla tlhabo',
    newGridLayout: 'Mothwalemoho o mocha o gridi',
    saveCurrentAs: 'Boloka mokotulo oo joalo kwa potokelo',
    nameLayoutPlaceholder: 'Bitsoa mothwalemoho ena…',
    zoneEditorTitle: 'Mong wa likarolo',
    editorHintPre: 'Klikha ho arolahano ·',
    editorHintPost: 'e phutha motha · uhula lipakeng tse ling ho hloga · uhula mahlare a arolang ho e khala boholo',
    templateColumns: 'Likopane',
    templateRows: 'M rowsi',
    templateGrid: 'Gridi',
    templatePriority: 'Bophelo',
    saveApply: 'Boloka & seba',
    notExpressible:
      'mokotulo oo o entlhang (pinwheel) — ha o sa ka sepelwaka ka ho arolahano tse tse khahlolaneng kwa ntle sa ho ja',
    split: dir => `Arola ${dir}`,
    move: dir => `Kutisa ${dir}`,
    pluginDisabled: pluginId => `Plugin "${pluginId}" e khutlile`,
    missingPane: paneId => `pane e hloka: ${paneId}`,
    deletePreset: name => `Hlakola ${name}`,
    zoneTag: index => `Sebaka ${index}`,
    mergeZones: count => `Kopanya libaka tse ${count}`,
    customZoneName: count => `Sebaka se ikhethileng sa ${count}`,
    layoutNamePlaceholder: fallback => `Lebitso la moralo (${fallback})`,
    zoneCount: count => `Libaka tse ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Ho loadisa thotelo',
      showEarlier: 'Bontša melao e e fetileng',
      loadingResponse: 'OpenAmer o ntse o etsa karabo',
      thinking: 'E kgonyana',
      copy: 'Kopana',
      refresh: 'Ncha',
      moreActions: 'Ho etsa haholo',
      branchNewChat: 'Kaba khatelogong secha',
      dismissError: 'Hlohisa phoso',
      readAloudFailed: 'Ho balla ha ka hohle',
      preparingAudio: 'E hlaba molumo...',
      stopReading: 'Yeta ho balla',
      readAloud: 'Bala ka hodima',
      editMessage: 'Fetola mesehleng',
      expandMessage: 'Expanda mesehleng',
      scrollToBottom: 'Scrolla ho ea tlase',
      stop: 'Yeta',
      restorePrevious: 'Khutlisa teboloho e fetileng',
      restoreCheckpoint: 'Khutlisa teboloho',
      restoreFromHere: 'Khutlisa teboloho — phatlalatsa hape ho tloha kopo ena',
      restoreTitle: 'Ho khutlisetsoa ho teboloho ena?',
      restoreBody: 'Kopo e boelang mora ena e tlosoa dialogue, mme kopo e phatlalatswa hape ho tloha moo.',
      restoreConfirm: 'Khutlisa & phatlalatsa hape',
      restoreNext: 'Khutlisa teboloho e latelang',
      goForward: 'Eala hodima',
      sendEdited: 'Romela mesehleng e fetolotsoeng',
      attachingFile: 'Ho khomishana...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Kajeno, ${time}`,
      yesterday: time => `Maobane, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ha e se a ngangisana',
      sendFailed: 'Ha ho kgonege ho romela karabo ea lumellelo',
      run: 'Phatha',
      command: 'Taelo',
      moreOptions: 'Likhetho tse ling tsa lumellelo',
      allowSession: 'Lumella seshene ena',
      alwaysAllowMenu: 'Lumello ka metloha...',
      jumpToApproval: 'Ho hlokomela lumellelo',
      reject: 'Hana',
      alwaysTitle: 'Lumello kamehla taelo ena?',
      alwaysAllow: 'Lumello ka metloha',
      alwaysDescription: pattern =>
        `Sena se eketsa paterone ea “${pattern}” lenaneng la hau la tumello la ka ho sa feleng (~/.openamer/config.yaml). OpenAmer e ke ke ea hlola e botsa bakeng sa litaelo tse kang tsena — sesheneng sena kapa ho se seng se tlang.`
    },
    clarify: {
      notReady: 'Kopo ea ho hlopholetsa ha e itse e lokile',
      gatewayDisconnected: 'OpenAmer gateway ha e se a ngangisana',
      sendFailed: 'Ha ho kgonege ho romela karabo ea ho hlopholetsa',
      loadingQuestion: 'Paloa tsohiso...',
      other: 'E ling (ngola karabo ea hao)',
      placeholder: 'Ngola karabo ea hao...',
      skip: 'Feta',
      skipped: 'E fetiloe',
      continueLabel: 'Tsoela',
      lateAnswerTip: 'Lala answer ka follow-up',
      lateAnswerHint: 'Prompt ha e sa letle, khetha option ya lala',
      lateAnswer: (question, choice) => `Mabapi le: "${question}" — karabo ea ka: ${choice}`
    },
    tool: {
      actions: {
        searching: 'E batlang',
        ran: 'E khile',
        running: 'E runang',
        ranCode: 'E khile moralo',
        runningCode: 'Ho ngola',
        read: 'Bala',
        reading: 'E bala',
        opened: 'E bula',
        opening: 'E bula',
        failedToOpen: 'E ka sa bula',
        searched: 'E batla'
      },
      prefixes: {
        browser: 'Sebetsi sa leboko',
        web: 'Inthanete'
      },
      titles: {
        browser_click: {
          done: 'E khile wa phatla',
          pending: 'O phatla',
          pendingAction: 'E phatlheng'
        },
        browser_fill: {
          done: 'E tlatsile leqepha',
          pending: 'E tlatsang leqepha',
          pendingAction: 'E tlatsang'
        },
        browser_navigate: {
          done: 'E buleile',
          pending: 'E buleheng',
          pendingAction: 'E buleheng'
        },
        browser_snapshot: {
          done: 'E tsamaisile snapshot',
          pending: 'E tsamaisang snapshot',
          pendingAction: 'E tsamaisang'
        },
        browser_take_screenshot: {
          done: 'E tsamaisile screenshot',
          pending: 'E tsamaisang screenshot',
          pendingAction: 'E tsamaisang'
        },
        browser_type: {
          done: 'E ngile ka page',
          pending: 'E ngolang ka page',
          pendingAction: 'E ngolang'
        },
        clarify: {
          done: 'E botsile potlako',
          pending: 'E botsang potlako',
          pendingAction: 'E botsang'
        },
        cronjob: {
          done: 'Mosebetsi wa cron',
          pending: 'E rerelang cron job',
          pendingAction: 'E rerelang'
        },
        edit_file: {
          done: 'E lokile file',
          pending: 'E lokolang file',
          pendingAction: 'E lokolang'
        },
        execute_code: {
          done: 'E khile moralo',
          pending: 'Ho ngola',
          pendingAction: 'Ho ngola'
        },
        image_generate: {
          done: 'E hlahisile setshwantshwa',
          pending: 'E hlahisang setshwantshwa',
          pendingAction: 'E hlahisang'
        },
        list_files: {
          done: 'Lifae tse lihloletseng',
          pending: 'Koahla lifae',
          pendingAction: 'Koahla'
        },
        patch: {
          done: 'Faele e phetotsweng',
          pending: 'Koahla phetotso ya faele',
          pendingAction: 'Phetotso'
        },
        read_file: {
          done: 'Bala faele',
          pending: 'Koahla bala faele',
          pendingAction: 'Koahla'
        },
        search_files: {
          done: 'Lifae tse batlileng',
          pending: 'Koahla lifae tse batlileng',
          pendingAction: 'Koahla'
        },
        session_search_recall: {
          done: 'Batsa history ya session',
          pending: 'Koahla batsa history ya session',
          pendingAction: 'Koahla'
        },
        terminal: {
          done: 'O eketseng command',
          pending: 'Koahla eketsa command',
          pendingAction: 'Koahla'
        },
        todo: {
          done: 'Ditodo tse phetotsweng',
          pending: 'Koahla phetotso ya ditodo',
          pendingAction: 'Koahla phetotso'
        },
        vision_analyze: {
          done: 'Seswantsho se analisitse',
          pending: 'Koahla analisi ya seswantsho',
          pendingAction: 'Koahla analisi'
        },
        web_extract: {
          done: 'Bala wepeji',
          pending: 'Koahla bala wepeji',
          pendingAction: 'Koahla'
        },
        web_search: {
          done: 'Batsa web',
          pending: 'Koahla batsa web',
          pendingAction: 'Koahla'
        },
        write_file: {
          done: 'Faele e phetotsweng',
          pending: 'Koahla phetotso ya faele',
          pendingAction: 'Koahla phetotso'
        }
      },
      code: 'Khode',
      copyCode: 'Kopio khode',
      renderingImage: 'E rendering image',
      copyOutput: 'Kopio output',
      copyCommand: 'Kopio command',
      copyContent: 'Kopio content',
      copyUrl: 'Kopio URL',
      copyResults: 'Kopio results',
      copyQuery: 'Kopio query',
      copyFile: 'Kopio file',
      copyPath: 'Kopio path',
      copyActivity: 'Kopio activity',
      outputAlt: 'Sephetho sa sesebelisoa',
      rawResponse: 'Karabo e tala',
      recoveredOne: 'E tsosolositsoe kamora mohato o le mong o hlolehileng',
      recoveredMany: count => `E tsosolositsoe kamora mehato e ${count} e hlolehileng`,
      failedOne: 'Mohato o le mong o hlolehile',
      failedMany: count => `Mehato e ${count} e hlolehile`,
      statusRunning: 'E ntse e sebetsa',
      statusError: 'Phoso',
      statusRecovered: 'E khutlisitsoe',
      statusDone: 'E entsoe',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `E sebetsa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `E sebetsa ${action.toLowerCase()}`
      }
    }
  },
  rightSidebar: {
    emptyTitle: 'Fula',
    emptyBody: 'Khesefa ena e fotsheha.',
    treeErrorTitle: 'Phofuthi la sefikareng',
    treeErrorBody: 'Sefikareng sa lifaele lefumana le phuthi bokeng sa khata ena.',
    tryAgain: 'Le ka la leha',
    loadingTree: 'Ho pakisa sefikareng sa lifaele',
    loadingFiles: 'Ho pakisa lifaele',
    terminalHide: 'Fihla li-terminal',
    terminalsAria: 'Li-terminal',
    terminalNew: 'Terminal e ncha',
    terminalCloseOthers: 'Vala tse ding',
    terminalCloseAll: 'Vala tsohle',
    addToChat: 'Leka ho chat',
    remotePickerTitle: 'Kgetha folder ya remote',
    remotePickerDescription: 'Hlahloba folder ka backend e kgotleng',
    remotePickerSelect: 'Kgetha folder',
    openFolder: 'Bula folder',
    refreshTree: 'Hlafola sebopeho',
    collapseAll: 'Hlakolla folder tsohle',
    previewUnavailable: 'Ha e bonahala',
    noProjectTitle: 'Ha e le project',
    noProjectBody: 'Bula project ho hlahloba lifile le ho shebna liphetoho.',
    noProjectOpen: 'Ha e le project e bulile',
    noDiffs: 'Ha e le diff',
    unreadableTitle: 'E sa balaang',
    aria: 'Sidebar ea ho ka hoja',
    panelsAria: 'Mapane a sidebar ea ho ka hoja',
    files: 'Faele system',
    terminal: 'Terminali',
    noFolderSelected: 'Gao na folder e khethileng',
    changeCwdTitle: 'Fetola directory ea mosebetsi',
    folderTip: cwd => `${cwd} — Tlanya ho fetola foldara`,
    couldNotPreview: path => `Ha ho khoneha ho sheba ${path}`,
    unreadableBody: error => `Ha ho khoneha ho bala foldara ena (${error}).`
  },
  preview: {
    tab: 'Tlhokomelo',
    closeOthers: 'Vala tse ding',
    closeToRight: 'Vala tse ka ho ea ka la',
    closeAll: 'Vala tsohle',
    closePane: 'Vala pane ya tlhokomelo',
    loading: 'Ho pakisa tlhokomelo',
    unavailable: 'Tlhokomelo e ha ho fumana',
    opening: 'Ho bula...',
    hide: 'Fihla',
    openPreview: 'Bula tlhokomelo',
    openInBrowser: 'Bula ka browser',
    linkHint: '⌘/Ctrl-klik ho bona pane ya tlhokomelo',
    sourceLineTitle: 'Klik ho khetha · shift-klik ho atolohana · hula ho sebakeng sa ho ngola',
    source: 'METSHO',
    renderedPreview: 'TLHOKOMELO',
    diff: 'FUFUTSO',
    unknownSize: 'Boholo bo tsebetsa',
    binaryTitle: 'Lifaile ena e shebile binary',
    largeTitle: 'Lifaile ena e kholo',
    previewAnyway: 'Tlhokomelo le sa tsotlhe',
    truncated: 'Ho bontsha KB tse 512 tsa pele.',
    noInlineTitle: 'Ha ho na tlhokomelo e ka hare',
    edit: 'Fola',
    editing: 'Ho fola',
    unsavedChanges: 'Litsobo tse sa bolokang',
    diskChangedTitle: 'Lifaile e fetohotse ka disk',
    diskChangedBody:
      'Lifaile ena e fetohile mantsiboea a se ka ua e bula. U e qaule ka mofuta wa hao, kapa u latlhele litsobo tsa hao mme u e khutlisetse?',
    overwrite: 'Hlakola',
    discardReload: 'Hlaola le reload',
    console: {
      deselect: 'Hlakolla entry',
      select: 'Kgetha entry',
      copyFailed: 'E kgone ho kopa console output',
      copyEntry: 'Kopa entry ena',
      sendEntry: 'Romela entry ena ho chat',
      resize: 'Hlakola console ya preview',
      title: 'Console ya preview',
      sendToChat: 'Romela ho chat',
      copySelected: 'Kopa khetho ho clipboard',
      copyAll: 'Kopa ka moka ho clipboard',
      copy: 'Kopa',
      clear: 'Hlakola',
      empty: 'Ha e le molaetsa a console',
      promptHeader: 'Console ya preview:',
      sentTitle: 'Romelitse ho chat',
      messages: count => `${count} mesebetsi ya console`,
      selected: count => `${count} e khethiloe`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} e ile ea eketsoa mo composer`
    },
    web: {
      appFailedToBoot: 'App ya preview e kgone ho boot',
      serverNotFound: 'Server e ha e found',
      failedToLoad: 'Preview e kgone ho load',
      tryAgain: 'Leka hape',
      restarting: 'OpenAmer e hula...',
      askRestart: 'Kopa OpenAmer ho restart server',
      restartingTitle: 'Hula preview server',
      restartingMessage: 'OpenAmer e sebetsa morao. Shebna console ya preview bakeng sa progress.',
      restartFailed: 'Server restart e kgone',
      hideConsole: 'Fihla console ya preview',
      showConsole: 'Bonyesa console ya preview',
      hideDevTools: 'Fihla preview DevTools',
      openDevTools: 'Bula preview DevTools',
      unknownError: 'Kgatello e sa tsewang',
      restartedTitle: 'Preview server e tsosolositse',
      reloadingNow: 'Preview e reloading now',
      restartFailedTitle: 'Preview restart e failed',
      restartFailedMessage: 'OpenAmer e ka sa kgone restart server',
      stillWorking: 'OpenAmer e ntse e sebetsa, ha ho result e tlile',
      workspaceReloading: 'Workspace e changed, e reloading preview',
      moduleMimeDescription: 'Module scripts e served with wrong MIME type',
      unreachableDescription: 'Preview page e ka sa fihlewe',
      lookingRestart: taskId => `OpenAmer e batla server ea ho sheba ho qala hape (${taskId})`,
      startRestartFailed: message => `Ha ho khoneha ho qala ho qala hape ha server: ${message}`,
      finishedRestarting: message =>
        `OpenAmer e qetile ho qala hape server ea ho sheba${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ho qala hape ha server ho hlolehile: ${message}`,
      fileChanged: url => `Faele e fetohile, ho load-a hape ho sheba: ${url}`,
      filesChanged: (count, url) => `${count} lintse tsa faele, preview e reloadwa: ${url}`,
      watchFailed: message => `Ha ho khoneha ho beha leihlo faeleng ea ho sheba: ${message}`,
      loadFailedConsole: (code, message) => `Load e hlolehile${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Bula ${url}`,
      fallbackTitle: 'Pono pele'
    },
    closeTab: label => `Koala ${label}`,
    binaryBody: label => `Ho sheba ${label} ho ka bontša taba e ke keng ea baloa.`,
    largeBody: (label, size) => `${label} ke ${size}. OpenAmer e tla bontša feela 512 KB ea pele.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} e ntse e ka hokeloa e le moelelo.`,
    saveFailed: message => `Ha ho khoneha ho boloka: ${message}`
  },
  desktop: {
    yoloToggleFailed: 'Ha ho kgone ho fetola YOLO',
    unknownProfile: 'Profaele e sa tsebisehang',
    setProfileFailed: 'Ho lokana ho seta profaele',
    sttDisabled: 'Mofuatlo o ho bua ho se buletse haese.',
    stopFailed: 'Ho ema ho lokane',
    regenerateFailed: 'Ho hlahloba hape ho lokane',
    editFailed: 'Ho edita ho lokane',
    resumeFailed: 'Ho tsoela ho lokane',
    resumeStrandedTitle: 'Ha ho kgone ho loading seshene ena',
    resumeStrandedBody:
      'Khoneko e sebetsaneng le seshene ena e lokane, mme liteko tsa ho itsoela lia tlohela. Etsahetsa hore gateway e sebetsa, e phele o le phehe.',
    resumeRetry: 'Leka',
    nothingToBranch: 'Ha ho letho le ho arola',
    branchNeedsChat: 'Qala kapa o tsoele chatbot pele o arola.',
    sessionBusy: 'Seshaene e sebetsa',
    branchStopCurrent: 'Ema nako e ngata e sebetsang pele o arola chatbot ena.',
    branchNoText: 'Mesebeng ena e na le seng-txt se ka branching.',
    branchFailed: 'Ho arola ho lokane',
    deleteFailed: 'Ho phalatsa ho lokane',
    archived: 'E sebetse',
    archiveFailed: 'Ho boloka ho lokane',
    cwdChangeFailed: 'Ho fetola directory e sebetsang ho lokane',
    cwdStagedTitle: 'Directory e sebetsang e hlomphiloe',
    cwdStagedMessage: 'Qalisa backend ea desktop bohle ho applya lintlha tsa cwd seshene ena e sebetsang.',
    modelSwitchFailed: 'Ho fetola model e lokane',
    sessionExported: 'Seshaene se exportisitsoe',
    sessionExportFailed: 'Ha ho kgone ho exporta seshene',
    imageSaved: 'Setšeme se bolokilwe',
    downloadStarted: 'Kopano e qalile',
    restartToUseSaveImage: 'Qalisa OpenAmer Desktop ho sebedisa Save Image.',
    restartToSaveImages: 'Qalisa OpenAmer Desktop ho boloka setšeme',
    imageDownloadFailed: 'Kopano ya setšeme e lokane',
    openImage: 'Bula setšeme',
    downloadImage: 'Kopana setšeme',
    savingImage: 'Ho boloka setšeme',
    imagePreviewFailed: 'Tlhaseiso ya setšeme e lokane',
    imageAttach: 'Kopana setšeme',
    imageWriteFailed: 'Ho ngola setšeme diskong ho lokane.',
    imageAttachFailed: 'Kopano ya setšeme e lokane',
    attachImages: 'Kopana ditheme',
    noClipboardImage: 'Ha ho na le našo e fumatshe clipboard',
    clipboardPasteFailed: 'Ho senya clipboard ka nefaila',
    dropFiles: 'Foana lifaele',
    handoff: {
      pickPlatform: 'Khetla moo ho ka fihlelletsoeng',
      timedOut: 'Ho le bile nako ho ema gateway. E se o ntse e matha `openamer gateway`?',
      success: platform => `E fetiselitswe ho ${platform}. Tswela pele mona neng kapa neng.`,
      systemNote: platform => `↻ E fetiselitswe ho ${platform} — tswela pele mona neng kapa neng.`,
      failed: error => `Ho fetisetsa ho hlolehile: ${error}`
    },
    audioReadFailed: 'Ha a kgone ho bala audio e bolokilweng',
    sessionUnavailable: 'Session e haile',
    createSessionFailed: 'Ha a kgone ho theha session e ncha',
    promptFailed: 'Prompt e hlile',
    providerCredentialRequired: 'Kena bohloko ba provider pele o romela molaetsa wa hao wa pele',
    emptySlashCommand: 'slash command e felletseng',
    desktopCommands: 'Litaelo tsa desktop',
    yoloArmed: 'YOLO e lebetse bakeng sa chat ena',
    yoloOff: 'YOLO e timile',
    yoloTitle: 'Uena ke u phela once',
    skillCommandsAvailable: count => ` ${count} litaelo tsa tsebo li teng.`,
    warningLine: message => `temoso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} bakeng sa seshene ena`,
    profileStatus: current =>
      `Profaele: ${current}. Sebelisa /profile <name> kapa khetho ea "Seshene e ncha" ho qala puisano profaeleng e 'ngoe.`,
    noProfileNamed: (target, available) => `Ha ho profaele e bitsoang "${target}". E teng: ${available}`,
    newChatsProfile: name => `Meqoqo e mecha e tla sebelisa profaele ${name}.`,
    branchTitle: n => `Mokwalo wa pele: Lekala #${n}`,
    clipboard: 'Boto ya ho kopitsa'
  },
  errors: {
    genericFailure: 'Ha ho na le ntho e sa lokeng',
    boundaryTitle: 'Ho senyeha haholo tsebang',
    boundaryDesc: 'Ponong ho ka hlaha hore e sa loka. Dipalekano tsa hao le litso tsa hao li sireletse.',
    reloadWindow: 'Khetha window',
    openLogs: 'Bula lipeelo'
  },
  ui: {
    search: {
      clear: 'Hlakola batlo'
    },
    pagination: {
      label: 'Lifaele tse ngata',
      previous: 'Pele',
      previousAria: 'Eya faele e fetileng',
      next: 'E latelang',
      nextAria: 'Eya faele e latelang'
    },
    sidebar: {
      title: 'Mohlakare',
      description: 'E bontša mohlakare wa selefouna.',
      toggle: 'Lula mohlakare'
    }
  },
  install: {
    probeError: 'Ile ya khonehla ho fihla gate ya OpenAmer.',
    identityProvider: 'provider ea bohale ba hao',
    authTitle: 'Khatello',
    authSignedIn: 'Khatello ea browser e felile.',
    connected: 'E hokile',
    signIn: 'Kena',
    enterUrlFirst: 'Ngola URL ea gate pele.',
    signInIncomplete: 'Fenestere ea khatello e koalo pele phaano e felile.',
    tokenTitle: 'Token ea session',
    tokenDesc: 'Kopanya token ea session e tsoang .env file ea remote gateway.',
    pasteSessionToken: 'Kopanya token ea session',
    incompleteSignInTest: 'Kena pele o leke gate ya OAuth.',
    incompleteTokenTest: 'Ngola token ea session pele o leke gate ena.',
    testConnection: 'Lekanya bohokelo',
    applyRemote: 'Aplika e re khokhole',
    backToSetup: 'Khela',
    failedTitle: 'Installation e kile ya kgaotsa.',
    settingUpTitle: 'Ho rala OpenAmer Agent',
    finishingTitle: 'E qetella',
    failedDesc:
      'Ke e mong ea mehla ea install e ile ya kgaotsa. Ka Windows, seno ke ka etsahala ha OpenAmer CLI kapa desktop instance e mong e sebetse. Ema OpenAmer instance e ngeng, ebe o leke. Hlokomela lintlha tlasa kapa desktop log bakeng sa khalefihlo e felile.',
    activeDesc:
      'Ke kakaretso ya nako e le nngwe. OpenAmer installer e tla tsamaisa dependencies e la hao mophato. Ho qala ho tlang, ke tla skip step ena.',
    fetchingManifest: 'E ntshetsa manifest ea installer...',
    error: 'Phoso',
    hideOutput: 'Fihla phello ea installer',
    showOutput: 'Bontsha phello ea installer',
    noOutput: 'Ha ho phello hang.',
    cancelling: 'E hlotsa...',
    cancelInstall: 'Hlola install',
    transcriptSaved: 'Khalefihlo e felile e bolokile ho',
    copiedOutput: 'Kopile!',
    copyOutput: 'Kopela phello',
    reloadRetry: 'Lala bohale ebe o leke',
    stageStates: {
      pending: 'E emisile',
      running: 'E ikatisa',
      succeeded: 'Fetotse',
      skipped: 'E skipile',
      failed: 'E ile'
    },
    oneTimeTitle: 'OpenAmer e hloka install ya once',
    installCommand: 'Command ya install',
    copyCommand: 'Command ya copy',
    viewDocs: 'Bona install docs',
    installTo: 'E install ho',
    retryAfterRun: 'Ke runile yona -- retry',
    setupChoiceTitle: 'Tlisa OpenAmer Desktop',
    setupChoiceDesc:
      'Hokela app ena ho OpenAmer gateway eo u e runang, kapa install OpenAmer ka local ho computer ena.',
    connectExistingTitle: 'Hokela OpenAmer e existing',
    connectExistingShort: 'Hokela eo e existing',
    connectExistingDesc: 'Use remote backend le token ya session kapa browser sign-in. Local install e ka e start.',
    installLocalTitle: 'Install OpenAmer ka local',
    installLocalDesc: 'Download OpenAmer, create Python environment ya yona, kapa run backend ho computer ena.',
    localStartUnavailable: 'Local installation e ka e start. Restart OpenAmer Desktop ebe u leke hano.',
    remoteSetupTitle: 'Hokela OpenAmer e existing',
    remoteSetupDesc: 'Enter gateway URL ya hao. OpenAmer Desktop e tla detect hore e hloka token kapa browser sign-in.',
    remoteUrlDesc: 'Use base URL ya OpenAmer gateway, including https:// ha e remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'E detecta gateway authentication...',
    unsupportedDesc: platform =>
      `Ho kenyaetsoa ea ho qala ea pele ha ho fumaneha ho ${platform}. Bula Terminal mme o runise command e ka tlase, ebe o qala kopo ena hape. Ho qalelo tse latelang tse tla tleta ntle le kopo ena.`,
    remoteUrlTitle: 'URL ea Gateway',
    authNeedsOauth: provider => `Ngena ka ${provider} pele o leka gateway ena.`,
    signInWith: provider => `Ngena ka ${provider}`,
    testSucceeded: (baseUrl, version) => `E hlomotsoe ho ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ho ${total} mehato e phethiloe`,
    currentStage: stage => ` -- hajoale: ${stage}`,
    lines: count => `${count} mola${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ha re u rale OpenAmer Agent',
    headerDesc: 'Hokela provider ea model e qale ho buisana. Mehleng e mengata e hloka click e le nngwe.',
    preparingInstall: 'OpenAmer e qetella install. Ena ke kahare e nngwe ka nako ya pele.',
    starting: 'E qala OpenAmer…',
    lookingUpProviders: 'E batla provider...',
    collapse: 'Fihla',
    otherProviders: 'Provider e meng',
    haveApiKey: 'Ke na le API key',
    chooseLater: 'Ke tla khetha mofani ka morao',
    recommended: 'E kgethile',
    connected: 'E kopile',
    featuredPitch: 'Kgopotso e le nngwe, modela 300+ — kgotla e kgethile ya ho tsamaisa OpenAmer',
    fireworksPitch: 'API ya modela e tobane — modela tse Fireworks',
    openRouterPitch: 'Kgolo e le nngwe, modela makholokho — khetho e kgwele',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modela e tobane',
        description: 'Kgokelo ea modela tse Fireworks AI'
      },
      openrouter: {
        short: 'Kgolo e le nngwe, modela le bang',
        description: 'E amang modela makholokho ka kgolo e le nngwe. Khetho e kgwele'
      },
      openai: {
        short: 'Modela tsa GPT-class',
        description: 'Kgokelo ea modela tse OpenAI'
      },
      gemini: {
        short: 'Modela tsa Gemini',
        description: 'Kgokelo ea modela tse Google Gemini'
      },
      xai: {
        short: 'Modela tsa Grok',
        description: 'Kgokelo ea modela tse xAI Grok'
      },
      local: {
        short: 'I-hostile ka nna',
        description:
          'Ntsho OpenAmer ho endpoint ea local kapa self-hosted OpenAI-compatible (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Boela ho tsena',
    getKey: 'Fumana kgolo',
    replaceCurrent: 'Nkha value ya hajoale',
    pasteApiKey: 'Ganya API key',
    localApiKeyPlaceholder: 'API key (e ikhethile — feela ha endpoint ea hao e e hlokang)',
    couldNotSave: 'E sa kgone ho save credential.',
    connecting: 'E kopile',
    update: 'Ntsho',
    flowSubtitles: {
      pkce: 'E bula browser ea hao ho tsena, ebe e tsoela here',
      device_code: 'E bula page ea verification browser ea hao — OpenAmer e kopile ka bonolo',
      external: 'Tsena once terminal ea hao, ebe u boe chat'
    },
    signInFailed: 'Tsena e sa kgone. Leka hape.',
    pickDifferentProvider: 'Khetha mofani o mong',
    authorizeThere: 'Tumelo OpenAmer moo.',
    copyAuthCode: 'Kopi code ea tumelo ebe u paste ka tlaase.',
    pasteAuthCode: 'Ganya authorization code',
    reopenAuthPage: 'Bula page ea tumelo hape',
    reopenSignInPage: 'Bula page ea tsena hape',
    waitingAuthorize: 'E u emela ho tumelo...',
    signedIn: 'Ke tsene',
    reopenVerification: 'Bula page ea verification hape',
    copy: 'Kopi',
    startingSignIn: provider => `Ho qala ho kena bakeng sa ${provider}...`,
    verifyingCode: provider => `Ho netefatsa khoutu ea hau ka ${provider}...`,
    connectedProvider: provider => `${provider} e hokahane`,
    connectedPicking: provider => `${provider} e hokahane. Ho khetha modela oa kamehla...`,
    signInWith: provider => `Kena ka ${provider}`,
    openedBrowser: provider => `Re butse ${provider} sebatling sa hau.`,
    autoBrowser: provider =>
      `Re butse ${provider} sebatling sa hau. Lumella OpenAmer moo 'me u tla hokahanngoa ka boiketsetso — ha ho letho le lokelang ho kopitsoa kapa ho khomareloa.`,
    externalPending: provider =>
      `${provider} e kena ka CLI ea eona. Matha taelo ena terminaleng, ebe u khutla u khetha "Ke kene":`,
    deviceCodeOpened: provider => `Re butse ${provider} sebatling sa hau. Kenya khoutu ena moo:`,
    defaultModel: 'Modela ea kamehla',
    freeTier: 'Boemo ba mahala',
    pro: 'E tsoetseng pele',
    free: 'Mahala',
    price: (input, output) => `${input} ho kena / ${output} ho tsoa ka Mtok`,
    change: 'Fetola',
    startChatting: 'Qala',
    docs: provider => `${provider} litokomane`
  },
  updates: {
    done: 'Fetotse',
    applyingBody:
      'OpenAmer fetotse e nka sebaka sa lone fensetere ebe e qala OpenAmer ka ikhethelo ha e fetotse. Ka khotso, osa qale OpenAmer uena ha u e ntse u e fetotse.',
    applyingBodyBackend:
      'Morero o ka khotso o be o fetotse, o qala ka ikhethelo. OpenAmer e qala ka ikhethelo ha e fetotse.',
    applyingClose: 'Fensetere ena e tla koalo ha e fetotse, ebe OpenAmer e qala ka ikhethelo.',
    errorTitle: 'Fetotse e sa fetotse',
    errorBody: 'Ha ho tshwanelo — letho le sa lebile. O ka leka hano.',
    notNow: 'Ha hona',
    applyStatus: {
      preparing: 'E fetotse morero…',
      pulling: 'Morero o fetotse…',
      restarting: 'Morero o qala ka ikhethelo ho loada fetotse…',
      notAvailable: 'Fetotse e ha e available bakeng sa morero ona.',
      failed: 'Fetotse ya morero e ile.',
      noReturn: 'Morero o sa ka khotso online. Fetotse e kanna e sa fetotse — nka morero host.'
    },
    appErrors: {
      updateLocked:
        'Fetotse e kanyetso: OpenAmer fensetere e mang kapa terminal e running openamer e hola install. E koalo ebe u leke.',
      updateFailed: 'Fetotse e sa fetotse. Ha ho tshwanelo — letho le sa lebile. O ka leka hano.'
    },
    stages: {
      idle: 'Ho itokisetsa…',
      prepare: 'Ho itokisetsa…',
      fetch: 'Ho theola…',
      pull: 'Ho se ho le haufi…',
      pydeps: 'Ho qetela…',
      update: 'Ho nchafatsa OpenAmer…',
      rebuild: 'Ho haha bocha sesebelisoa sa desktop…',
      restart: 'Ho qala bocha OpenAmer…',
      done: 'Nchafatso e felile',
      manual: 'Nchafatsa ho tsoa terminal ea hau',
      guiSkew: 'Nchafatsa sesebelisoa sa desktop',
      error: 'Nchafatso e emisitsoe'
    },
    checking: 'Ho batla linchafatso…',
    checkFailedTitle: 'Ha hoa khonahala ho hlahloba linchafatso',
    tryAgain: 'Leka hape',
    notAvailableTitle: 'Nchafatso ha e fumanehe',
    unsupportedMessage: 'Mofuta ona oa OpenAmer ha o khone ho itlhafatsa ka hare ho sesebelisoa.',
    connectionRetry: "Hlahloba khokahano ea hau 'me u leke hape.",
    latestBody: 'U sebelisa mofuta oa morao-rao.',
    latestBodyBackend: 'Backend e sebelisa mofuta oa morao-rao.',
    allSetTitle: 'U lokile',
    availableTitle: 'Nchafatso e ncha e fumaneha',
    availableBody: 'Mofuta o mocha oa OpenAmer o loketse ho kenngoa.',
    availableTitleBackend: 'Nchafatso ea backend e fumaneha',
    availableBodyBackend: 'Mofuta o mocha oa backend ea OpenAmer e hokahileng o loketse ho kenngoa.',
    availableBodyNoChangelog:
      'Mofuta o mocha o lokile. Lintlha tsa tokollo ha li fumanehe bakeng sa mofuta ona oa ho kenya.',
    updateNow: 'Nchafatsa hona joale',
    maybeLater: 'Mohlomong hamorao',
    manualTitle: 'Nchafatsa ho tsoa terminal ea hau',
    manualBody:
      'U kentse OpenAmer ho tsoa mola oa taelo, kahoo linchafatso li sebetsa moo hape. Khomaretsa sena terminal ea hau:',
    manualPickedUp: 'OpenAmer e tla fumana mofuta o mocha ha u e qala hape.',
    moreChanges: count => `+ ${count} phetoho e nngwe e${count === 1 ? '' : 's'} e kaholositsoe.`,
    guiSkewTitle: 'Ntlafatsa kopo ea desktop',
    guiSkewBody:
      'Backend e ntlafatsitsoe, empa kopo ena ea desktop ha e chane. Ntlafatsa kapa u khole kopo ea OpenAmer ea desktop (AppImage / .deb / .rpm ea hao) ho e lumelana.',
    copy: 'Kopisha',
    copied: 'E kopisitsoe'
  },
  shell: {
    statusbar: {
      gatewayTitle: 'OpenAmer boemo ba tshepeletso ea kgethehile',
      agents: 'Litho',
      closeAgents: 'Koala litho',
      openAgents: 'Bula litho',
      openCron: 'Bula mosebetsi wa Cron',
      openWebhooks: 'Bula webhooks',
      starmap: 'Graph ea hopola',
      openStarmap: 'Bula graph ea hopola',
      turnRunning: 'E tsamailo',
      currentTurnElapsed: 'Nako e fetile ea turn',
      contextUsage: 'Tšebeliso ea kontekst',
      contextUsagePanel: {
        categories: {
          conversation: 'Diskase',
          memory: 'Hopola',
          rules: 'Melao',
          skills: 'Bokhono',
          subagent_definitions: 'Tlhaloso ea litho tse nnyane',
          system_prompt: 'Kopo ea system',
          tool_definitions: 'Tlhaloso ea lisebelisoa',
          mcp: 'MCP'
        },
        empty: 'Gao na data ea kontekst',
        loading: 'E loadeloe tlhahlobo...',
        title: 'Tšebeliso ea Kontekst',
        percentFull: percent => `${percent}% e tletse`,
        tokenSummary: (used, max) => `${used} / ${max} ditokene`
      },
      openContextUsage: 'Bula tlhahlobo ea tšebeliso ea kontekst',
      session: 'Kopano',
      runtimeSessionElapsed: 'Nako e fetile ea kopano ea runtime',
      yoloOn: 'YOLO e khile — e amantse tsa melao e mpe. Click ho ea khanna. Shift+click e fetola ka bophara.',
      yoloOff: 'YOLO e khanna — click ho amantse melao e mpe. Shift+click e fetola ka bophara.',
      modelNone: 'Gao',
      noModel: 'Gao na model',
      switchModel: 'Fetola model',
      openModelPicker: 'Bula khetho ea model',
      modelPinned: 'o pinyetsoe ke wena; dikopano tse ncha di sebelisa sena ho faphefelo ea Settings',
      unknown: 'Tse tsebeng',
      restart: 'qala hape',
      update: 'ntha',
      updateInProgress: 'Ntlafatso e ntse ho etsahala',
      commitsBehind: (count, branch) => `${count} khomiti ${count === 1 ? '' : 's'} ka morao ho ${branch}`,
      desktopVersion: version => `OpenAmer Deseketopo v${version}`,
      backendVersion: version => `Karolo e ka morao v${version}`,
      clientLabel: version => `mosebedisi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Hōle: ${host}`,
      connectionCloud: host => `Leru: ${host}`,
      connectionCloudTooltip: host => `Khutlile ho OpenAmer Cloud ho ${host} · tobetsa ho tsamaisa`,
      connectionSshTooltip: host => `Khutlile ka SSH ho ${host} · tobetsa ho tsamaisa`,
      connectionRemoteTooltip: host => `Khutlile ho backend ea hōle ${host} · tobetsa ho tsamaisa`,
      backendLabel: version => `mokokotlo v${version}`,
      commit: sha => `komiti ${sha}`,
      branch: branch => `mohla ${branch}`,
      closeCommandCenter: 'Vala Command Center',
      openCommandCenter: 'Opena Command Center',
      showTerminal: 'Bona terminal',
      hideTerminal: 'Bata terminal',
      gateway: 'Kgoro',
      gatewayReady: 'lokile',
      gatewayNeedsSetup: 'e hlokomang setup',
      gatewayChecking: 'ho sheka',
      gatewayConnecting: 'ho kopanya',
      gatewayOffline: 'ho se ka Internet',
      gatewayRestarting: 'Ho qala hape…',
      subagents: count => `${count} motlatsi${count === 1 ? '' : 's'}`,
      failed: count => `${count} e hlolehile`,
      running: count => `${count} e sebetsa`,
      cron: 'Lenaneo la nako',
      webhooks: 'Dihokelo tsa inthanete',
      modelTitle: (provider, model) => `Mofuta · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Litaolo tsa fensetere',
    paneControls: 'Litaolo tsa phane',
    appControls: 'Litaolo tsa sesebelisoa',
    modelMenu: {
      search: 'Batla mefuta',
      noModels: 'Ha ho mefuta e fumanoeng',
      editModels: 'Fetola Mefuta…',
      refreshModels: 'Nchafatsa Mefuta',
      fast: 'Potlako'
    },
    modelOptions: {
      noOptions: 'Ha ho likhetho bakeng sa mofuta ona',
      options: 'Likhetho',
      thinking: 'Ho nahana',
      fast: 'Potlako',
      effort: 'Boiteko',
      minimal: 'Bonyane',
      low: 'Tlase',
      medium: 'Mahareng',
      high: 'Holimo',
      xhigh: 'Holimo haholo',
      max: 'Ho fetisisa',
      ultra: 'Ho feta tsohle',
      updateFailed: 'Ntlafatso ea khetho ea mofuta e hlolehile',
      fastFailed: 'Ntlafatso ea mokhoa o potlakileng e hlolehile'
    },
    gatewayMenu: {
      gateway: 'Kgoro',
      connected: 'Kopanye',
      connecting: 'Ho kopanya',
      offline: 'E sa inthaneteng',
      inferenceReady: 'Tlatsamaiso e lokile',
      inferenceNotReady: 'Tlatsamaiso ha e lokile',
      checkingInference: 'Ho sheka tlatsamaiso',
      disconnected: 'Kopanye ho kgatšuwa',
      openSystem: 'Opena paneli ya sisteme',
      connection: label => `Khutlisano: ${label}`,
      recentActivity: 'Mesebetsi e mecha',
      viewAllLogs: 'Bona loge tsohle →',
      messagingPlatforms: 'Mafokeng a mesebetsi'
    },
    approvalMode: {
      title: 'Mokhoa wa tumello',
      ariaLabel: mode => `Mokhoa oa tumello: ${mode}`,
      manual: 'Ka letsoho',
      manualDescription: 'Botsa pele ho etsaetse tse hlokomang tumello',
      smart: 'Bohlale',
      smartDescription: "Hlahlojoa litso tse ka boholo 'me botsa ha ho hlokomang",
      off: 'Tsoha',
      offDescription: 'Sebetsa ntle le lipotso tsa tumello'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway e sa khone ho hokela',
    sudoSendFailed: 'Sa khotsoa password ea sudo',
    secretSendFailed: 'Sa khotsoa siri',
    sudoTitle: 'Password ea Administrator',
    sudoDesc:
      'OpenAmer o hloka password ea hao ea sudo ho etsa command ea tokelo. E sentsoa feela ho agent ea hao ea lebaka.',
    sudoPlaceholder: 'password ea sudo',
    secretTitle: 'Siri e hlokahala',
    secretDesc: 'OpenAmer o hloka bohloko ba ho tsoela.',
    secretPlaceholder: 'Bohloko ba lekana'
  },
  fileMenu: {
    revealFileManager: 'Bula foldara e nang le eona',
    revealInSidebar: 'Hlahisa sefateng sa difaele',
    copyPath: 'Kopitsa tsela',
    copyRelativePath: 'Kopitsa tsela e lekanyelitsoeng',
    rename: 'Fetola lebitso…',
    delete: 'Hlakola',
    renameTitle: 'Fetola lebitso',
    renameLabel: 'Lebitso le lecha',
    deleteBody: 'E tla fallisetsoa ho Lithōle — u ka e khutlisa ho tloha moo.',
    pathCopied: 'Tsela e kopisitsoe',
    revealFinder: 'Hlaletsa ha Finder',
    revealExplorer: 'Hlaletsa ha File Explorer',
    deleteTitle: name => `Tlala ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop e se e loketse',
    steps: {
      connectingGateway: 'Ho hokela gateway ea desktop e phelang',
      loadingSettings: 'Ho latha litlhophiso tsa OpenAmer',
      loadingSessions: 'Ho latha diseshene tsa morao tjena',
      startingDesktopConnection: 'Ho qala khokahano ea desktop',
      startingOpenAmerDesktop: 'Ho qala OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Ts'ebetso ea morao ea OpenAmer e tsoile.",
      backgroundExitedDuringStartup: "Ts'ebetso ea morao ea OpenAmer e tsoile nakong ea ho qala.",
      backendStopped: 'Backend e emisitsoe',
      desktopBootFailed: 'Ho qala desktop ho hlotsoe',
      gatewayConnectionLost: 'Khokahano le gateway e lahlehile',
      gatewaySignInRequired: 'Ho hlokahala ho kena ho gateway',
      ipcBridgeUnavailable: 'Borokho ba IPC ba desktop ha bo fumanehe.'
    },
    failure: {
      title: 'OpenAmer e hlotsoe ho qala',
      description:
        "Gateway ea morao ha e ka ea hlaha. Leka e 'ngoe ea mehato ea ho hlaphoheloa e ka tlase. Ha ho letho mona le hlakolang lipuisano kapa litlhophiso tsa hau.",
      remoteTitle: 'Ho hlokahala ho kena ho gateway e hole',
      remoteDescription:
        'Seshene sa hau sa gateway e hole se felile. Kena hape ho hokela. Ha ho letho mona le hlakolang lipuisano kapa litlhophiso tsa hau.',
      retry: 'Leka hape',
      repairInstall: 'Lokisa ho instola',
      useLocalGateway: 'Sebelisa gateway ea lehae',
      gatewaySettings: 'Litlhophiso tsa gateway',
      back: 'Morao',
      openLogs: 'Bula lirekoto',
      repairHint: "Ho lokisa ho boela ho tsamaisa installer mme ho ka nka metsotso e 'maloa mochining o mocha.",
      signOutAndSignIn: 'Tsoa & kena',
      remoteFailureHint:
        "Hlahloba URL ea gateway le ho kena tlas'a Litlhophiso tsa gateway, kapa fetolela ho gateway ea lehae.",
      hideRecentLogs: 'Pata lirekoto tsa morao tjena',
      showRecentLogs: 'Bontsha lirekoto tsa morao tjena',
      signedInTitle: 'U kene',
      signedInMessage: 'Ho hokela hape ho gateway e hole…',
      remoteSignInHint: signInLabel =>
        `Ho tsoa seso ea browser ea remote e bolokileng, e lateloe e bula ${signInLabel}. Sebenzisa gateway ea hae ho fetola backend e tleng paketseng.`,
      signInIncompleteTitle: 'Ho tsena ho sa fihlile',
      signInIncompleteMessage: 'Fenseter ea ho tsena e koetse pele ho netefatsa ho qetile.',
      signInFailed: 'Ho tsena ho lokile',
      signInToRemoteGateway: 'Tsena gateway ea remote',
      signInWithProvider: provider => `Tsena ${provider}`,
      identityProvider: 'mofutsi wa hao wa khalekane'
    },
    desktopBootFailedWithMessage: message => `Ho qala desktop ho lokile: ${message}`
  },
  messaging: {
    fieldCopy: {
      DISCORD_BOT_TOKEN: {
        help: 'Theha sesebelisoa ho Discord Developer Portal, kenya bot, ebe u khomaretsa token ea eona.',
        label: 'Tokene ea bot'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Li-ID tsa basebelisi ba Discord tse lumelletsoeng',
        help: 'E khothalletsoa. Li-ID tsa basebelisi ba Discord tse arotsoeng ka khoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Setaele sa karabo',
        help: 'ea pele, tsohle, kapa tima.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Lumella basebelisi bohle ba Discord',
        help: 'Ntlafatso feela. Ha e le true, mang kapa mang a ka DM bot ntle le lenane la tumello.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ea kanale ea lehae',
        help: 'Kanale eo bot e romelang melaetsa e ikemetseng ho eona (tlhahiso ea cron, likhopotso).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Lebitso la kanale ea lehae',
        help: 'Lebitso la pontšo la kanale ea lehae ho logs le tlhahisong ea boemo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Lumella basebelisi bohle ba iMessage',
        help: 'Ha e le true, tlola lenane la tumello la BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Lumella basebelisi bohle ba Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanale ea lehae'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Lumella basebelisi bohle ba QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanale ea lehae ea QQ',
        help: 'Kanale kapa sehlopha sa kamehla bakeng sa phano ea cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Lebitso la kanale ea lehae ea QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ea bot ea Slack',
        help: 'Sebelisa token ea bot ho tsoa ho OAuth & Permissions kamora ho kenya app ea hau ea Slack.',
        placeholder: 'Khomaretsa token ea bot ea Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ea app ea Slack',
        help: 'Sebelisa token ea boemo la app e hlokahalang bakeng sa Socket Mode.',
        placeholder: 'Khomaretsa token ea app ea Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Li-ID tsa basebelisi ba Slack tse lumelletsoeng',
        help: 'E khothalletsoa. Li-ID tsa basebelisi ba Slack tse arotsoeng ka khoma.'
      },
      MATTERMOST_URL: {
        label: 'URL ea seva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ea bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Li-ID tsa basebelisi tse lumelletsoeng',
        help: 'E khothalletsoa. Li-ID tsa basebelisi ba Mattermost tse arotsoeng ka khoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ea seva ea lehae',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ea phihlello'
      },
      MATRIX_USER_ID: {
        label: 'ID ea mosebelisi oa bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Li-ID tsa basebelisi ba Matrix tse lumelletsoeng',
        help: 'E khothalletsoa. Li-ID tsa basebelisi tse arotsoeng ka khoma ka sebopeho sa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ea borokho ba Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge ea signal-cli REST e sebetsang.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokene ea bot',
        help: 'Theha bot le @BotFather, ebe u beha tokene eo e u fang eona.',
        placeholder: 'Beha tokene ea bot ea Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Li-ID tsa basebelisi ba Telegram tse lumelletsoeng',
        help: 'E khothalletsoa. Li-ID tsa linomoro tse arohanngoe ka dikoma tse tsoang ho @userinfobot. Ntle le sena, mang kapa mang a ka romela bot ea hau molaetsa o tobileng.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ea proxy',
        help: "E hlokahala feela ho marang-rang ao Telegram e thibetsoeng ho 'ona."
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomoro ea telefono',
        help: 'Nomoro e ngolisitseng le bridge ea signal-cli ea hao.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Babeli ba Signal ba lumelletsoeng',
        help: 'Keletsoa. Linotlolo tsa Signal tse arohetseng ka comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ena bridge ea WhatsApp',
        help: 'E bewa ka kotlo e tlase. E tlohe feela haeba u tseba hore o e hlokomela.'
      },
      WHATSAPP_MODE: {
        label: 'Mokhoa wa bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Babeli ba WhatsApp ba lumelletsoeng',
        help: 'Keletsoa. Linomoro tsa telefono kapa linotlolo tsa WhatsApp tse arohetseng ka comma.'
      }
    },
    loading: 'E ntse e jara lithala tsa melaetsa...',
    loadFailed: 'Lithala tsa melaetsa li hlotsoe ho jara',
    states: {
      connected: 'E hokahane',
      connecting: 'E ntse e hokahana',
      disabled: 'E koetsoe',
      fatal: 'Phoso',
      gateway_stopped: 'Heke ea melaetsa e emisitsoe',
      not_configured: 'E hloka ho setoa',
      pending_restart: 'Ho hlokahala ho qala bocha',
      retrying: 'E ntse e leka hape',
      startup_failed: 'Ho qala ho hlotsoe'
    },
    unknown: 'Ha e tsejoe',
    hintPendingRestart: 'Qala heke bocha ho tloha bareng ea boemo ho sebelisa phetoho ena.',
    hintGatewayStopped: 'Qala heke ho tloha bareng ea boemo ho hokahana.',
    credentialsSet: 'Boitsebiso ba ho kena bo setiloe',
    needsSetup: 'E hloka ho setoa',
    gatewayStopped: 'Heke ea melaetsa e emisitsoe',
    getCredentials: 'Fumana boitsebiso ba hau ba ho kena',
    openSetupGuide: 'Bula tataiso ea ho seta',
    required: 'Ea hlokahala',
    recommended: 'E khothalletsoa',
    noTokenNeeded:
      'Sethala sena ha se hloke tokene mona. Sebelisa tataiso ea ho seta e ka holimo, ebe u e bulela ka tlase.',
    enabled: 'E bulehile',
    disabled: 'E koetsoe',
    unsavedChanges: 'Liphetoho tse sa bolokiloeng',
    saving: 'E ntse e boloka...',
    saveChanges: 'Boloka liphetoho',
    saved: 'E bolokiloe',
    replaceValue: 'Nkela boleng ba hajoale sebaka',
    openDocs: 'Bula litokomane',
    restartToApply: "Phetoho ena e tla sebetsa ka mor'a ho qala heke bocha.",
    restartToReconnect: "Boitsebiso bo bocha bo tla sebetsa ka mor'a ho qala heke bocha.",
    search: 'Batla mesebetsi...',
    advanced: count => `E phahameng (${count})`,
    clearField: key => `Hlohloletsa ${key}`,
    enableAria: name => `Matlafatsa ${name}`,
    disableAria: name => `Hlakisa ${name}`,
    platformEnabled: name => `${name} e lumelletsoe`,
    platformDisabled: name => `${name} e thibetsoe`,
    setupSaved: name => `Tlhophiso ea ${name} e bolokiloe`,
    keyCleared: key => `${key} e hlakotsoe`,
    setupUpdated: name => `Tlhophiso ea ${name} e ntlafalitsoe.`,
    failedUpdate: name => `Ho hlotse ho ntlafatsa ${name}`,
    failedSave: name => `Ho hlotse ho boloka ${name}`,
    failedClear: key => `Ho hlotse ho hlohloletsa ${key}`,
    platformIntro: {}
  },
  common: {
    apply: 'Sebenzisa',
    back: 'Khutlela',
    save: 'Boloka',
    saving: 'Ho boloka…',
    cancel: 'Khansela',
    change: 'Fetola',
    choose: 'Khetha',
    clear: 'Hlama',
    close: 'Koala',
    collapse: 'Fihla',
    confirm: 'Tiisa',
    connect: 'Hokotanyana',
    connecting: 'Ho hokotanyana',
    continue: 'Tsoela',
    copied: 'Ho kopetswa',
    copy: 'Kopitsa',
    copyFailed: 'Ho kopetsa ho lokile',
    delete: 'Tlala',
    docs: 'Litokomane',
    done: 'Ho fihlile',
    error: 'Phoso',
    expand: 'Phalloha',
    failed: 'Ho lokile',
    formatJson: 'Sebata JSON',
    free: 'Mahala',
    loading: 'Ho pakisa…',
    notSet: 'Ha ho balesetse',
    refresh: 'Khathisa',
    remove: 'Tlosa',
    replace: 'Nka o sebetsa',
    retry: 'Ko leka hape',
    run: 'Mathisa',
    send: 'Roma',
    set: 'Beha',
    skip: 'Tlala',
    update: 'Nchafatsa',
    tryHint: term => `Leka “${term}”`,
    on: 'Ho vula',
    off: 'Ho koala'
  },
  notifications: {
    region: 'Litsebiso',
    hide: 'Fihla',
    show: 'Bontsha',
    more: count => `${count} tse ling ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Hlama tsohle',
    dismiss: 'Koala notification',
    details: 'Litlotso',
    copyDetail: 'Kopeta litlotso',
    copyDetailFailed: 'Ha ho khone ho kopeta litlotso ea notification',
    backendOutOfDateTitle: 'Backend e ka ea khale',
    backendOutOfDateMessage:
      "Backend ea OpenAmer ea hao e ka ea khale ho feta mofolo wa desktop oo mme e ka 'me ntle ha ho sebetsa hantle. Ntlatsa ho ba lehloko.",
    installMethodUnsupportedTitle: 'Mokhoa o tshehetsed oa ho instaloa',
    updateOpenAmer: 'Ntlatsa OpenAmer',
    updateReadyTitle: 'Ntlatsa e loketse',
    updateReadyMessage: count => `Phetoho e ntjha e ${count}${count === 1 ? '' : 's'} e teng.`,
    seeWhatsNew: 'Bona tse ncha',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT e hloka ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs e latile sena ya API (401).',
      gatewayAuthFailed: 'Ho netefatsa gateway ho lokile — hloola API_SERVER_KEY ea hao.',
      methodNotAllowed:
        'Sistimi ya morao ya khomphutha e hanne kopo eo (405 Mokgwa ha o Dumellwe). Leka ho qala OpenAmer ya khomphutha hape.',
      microphonePermission: 'Tumello ya maekrofono e hannwe.',
      openaiRejectedApiKey: 'OpenAI e hanne senotlolo sa API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI e hanne senotlolo sa API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'TTS ea OpenAI e hloka VOICE_TOOLS_OPENAI_KEY kapa OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Hlophisa phetolelo ea puo ho mongolo ho sebelisa mokhoa oa lentsoe.',
      couldNotStartSession: 'Ha ho khonehe ho qala lenaneo la lentsoe',
      microphoneAccessDenied: 'Phihlello ea maekerofounu e hanetsoe.',
      microphoneConstraintsUnsupported: 'Sesebelisoa sena ha se tšehetse litlhoko tsa maekerofounu.',
      microphoneFailed: 'Maekerofounu e hlolehile',
      microphoneInUse: 'Maekerofounu e se e sebelisoa ke sesebelisoa se seng.',
      microphonePermissionDenied: 'Tumello ea maekerofounu e hanetsoe.',
      microphoneStartFailed: 'Ha ho khonehe ho qala ho rekota ka maekerofounu.',
      microphoneUnsupported: "Tikoloho ena ea ts'ebetso ha e tšehetse ho rekota ka maekerofounu.",
      noMicrophone: 'Ha ho maekerofounu e fumanoeng.',
      noSpeechDetected: 'Ha ho puo e fumanoeng',
      playbackFailed: 'Ho bapala lentsoe ho hlolehile',
      recordingFailed: 'Ho rekota lentsoe ho hlolehile',
      transcriptionFailed: 'Ho fetolela lentsoe ho mongolo ho hlolehile',
      transcriptionUnavailable: 'Ho fetolela lentsoe ho mongolo ha ho so fumanehe.',
      tryRecordingAgain: 'Leka ho rekota hape.',
      unavailable: 'Lentsoe ha le fumanehe'
    },
    native: {
      approvalTitle: 'Ho hlokahala tumello',
      approveAction: 'Lumella',
      rejectAction: 'Hana',
      inputTitle: 'Ho hlokahala tlhahiso',
      inputBody: 'OpenAmer e emetse karabo ea hau.',
      turnDoneTitle: 'OpenAmer e qetile',
      turnDoneBody: 'Karabo e lokile.',
      turnErrorTitle: 'Potoloho e hlolehile',
      backgroundDoneTitle: 'Mosebetsi oa ka morao o phethiloe',
      backgroundFailedTitle: 'Mosebetsi oa ka morao o hlolehile',
      creditsTitle: 'Mekitlane'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ho hlahisa litšoantšo ka lenaneo ho sebetsa — ho fumanoe skrine se hole (${reason}). Potlakiso ea GPU e koetsoe ho thibela ho panya ha skrine.`
  },
  billingBlock: {
    titleOpenamer: 'Mekitlane ea OpenAmer e felile',
    titleProvider: provider => `Mekitlane e felile — ${provider}`,
    fallbackMessage: "Mekitlane ea ak'haonte ea hau e felile. Kenya mekitlane ho tsoela pele.",
    openBilling: 'Bula litefiso',
    addCredits: 'Kenya mekitlane',
    dismiss: 'Koala'
  },
  titlebar: {
    hideSidebar: 'Pata phanele e ka thoko',
    showSidebar: 'Bontša phanele e ka thoko',
    search: 'Batla',
    searchTitle: 'Batla linako tsa tšebetso, lipono le liketso',
    swapSidebarSides: 'Fapanyetsana mahlakore a phanele e ka thoko',
    swapSidebarSidesTitle: 'Fapanyetsana mahlakore a linako tsa tšebetso le sebatli sa lifaele',
    hideRightSidebar: 'Pata phanele e ka ho le letona',
    showRightSidebar: 'Bontša phanele e ka ho le letona',
    muteHaptics: 'Tima thothomelo',
    unmuteHaptics: 'Bulela thothomelo',
    openSettings: 'Bula litlhophiso',
    openStarmap: 'Bula kerafo ea memori',
    openKeybinds: 'Likhutšoane tsa khiboto',
    layoutEditor: 'Mohlophisi oa moralo',
    layoutEditorTitle: 'Mohlophisi oa moralo — tobetsa ka ⌘ ho seta moralo bocha',
    minimize: 'Nyenyetsa',
    maximize: 'Hololetsa',
    closeWindow: 'Koala'
  },
  keybinds: {
    title: 'Likhutšoane tsa khiboto',
    subtitle: open => `Tobetsa khuts'oane ho e abela konopo e ncha · ${open} e bula phanele ena hape.`,
    search: 'Batla likhutšoane…',
    rebind: 'Abela konopo e ncha',
    reset: 'Khutlisetsa ho ea kamehla',
    resetAll: 'Seta tsohle bocha',
    pressKey: 'Tobetsa konopo…',
    set: 'seta',
    conflictWith: label => `E boetse e abetswe “${label}”`,
    categories: {
      composer: 'Moqapi',
      profiles: 'Diprofaele',
      session: 'Seboka',
      navigation: 'Ho tsamaya',
      view: 'Ponahalo'
    },
    actions: {
      'keybinds.openPanel': 'Bula dikgaoletso tsa khiboto',
      'nav.commandPalette': 'Bula phalete ya ditaelo',
      'nav.commandCenter': 'Bula setsi sa ditaelo',
      'nav.settings': 'Bula ditlhophiso',
      'nav.profiles': 'Bula diprofaele',
      'nav.skills': 'Bula bokgoni',
      'nav.messaging': 'Bula melaetsa',
      'nav.artifacts': 'Bula dintho tse hlahisitsweng',
      'nav.cron': 'Bula mesebetsi e hlophisitsweng',
      'nav.agents': 'Bula baemedi',
      'session.new': 'Seboka se setjha',
      'session.newTab': 'Thebo e ntjha ya seboka',
      'session.newWindow': 'Fensetere e ntjha',
      'session.next': 'Seboka se latelang',
      'session.prev': 'Seboka se fetileng',
      'session.slot.1': 'Fetela sebokeng sa moraorao sa 1',
      'session.slot.2': 'Fetela sebokeng sa moraorao sa 2',
      'session.slot.3': 'Fetela sebokeng sa moraorao sa 3',
      'session.slot.4': 'Fetela seshening ea morao-rao ea 4',
      'session.slot.5': 'Fetela seshening ea morao-rao ea 5',
      'session.slot.6': 'Fetela seshening ea morao-rao ea 6',
      'session.slot.7': 'Fetela seshening ea morao-rao ea 7',
      'session.slot.8': 'Fetela seshening ea morao-rao ea 8',
      'session.slot.9': 'Fetela seshening ea morao-rao ea 9',
      'session.focusSearch': 'Batla lisesheni',
      'session.togglePin': 'Thakhisa / lokolla sesheni ea hona joale',
      'workspace.newWorktree': 'Sefate se secha sa mosebetsi',
      'composer.focus': 'Tobisa lebokose la ho ngola',
      'composer.modelPicker': 'Bula sekhethi sa mohlala',
      'composer.voice': 'Qala / emisa moqoqo oa lentsoe',
      'view.toggleSidebar': 'Bontša/pata lehlakore la linako',
      'view.toggleRightSidebar': 'Bontša/pata sebatli sa lifaele',
      'view.toggleReview': 'Bontša/pata phanele ea tlhahlobo',
      'view.showFiles': 'Bontša sebatli sa lifaele',
      'view.showTerminal': 'Bontša/pata theminale',
      'view.newTerminal': 'Theminale e ncha',
      'view.nextTerminal': 'Theminale e latelang',
      'view.prevTerminal': 'Theminale e fetileng',
      'view.closeTerminal': 'Koala theminale',
      'view.terminalSelection': 'Romela se khethiloeng theminaleng ho mohlophisi',
      'view.closeTab': 'Koala tebo',
      'view.reopenTab': 'Bula hape tebo e koetsoeng',
      'view.flipPanes': 'Fapanyetsana mahlakore a phanele e ka thoko',
      'appearance.toggleMode': 'Fetola pakeng tsa ponahalo e kganyang le e lefifi',
      'profile.default': 'Fetela profaeleng ya kamehla',
      'profile.switch.1': 'Fetela profaeleng ya 1',
      'profile.switch.2': 'Fetela profaeleng ya 2',
      'profile.switch.3': 'Fetela profaeleng ya 3',
      'profile.switch.4': 'Fetela profaeleng ya 4',
      'profile.switch.5': 'Fetela profaeleng ya 5',
      'profile.switch.6': 'Fetela profaeleng ya 6',
      'profile.switch.7': 'Fetela profaeleng ya 7',
      'profile.switch.8': 'Fetela profaeleng ya 8',
      'profile.switch.9': 'Fetela profaeleng ya 9',
      'profile.switch.10': 'Fetela ho profaele ea 10',
      'profile.switch.11': 'Fetela ho profaele ea 11',
      'profile.switch.12': 'Fetela ho profaele ea 12',
      'profile.switch.13': 'Fetela ho profaele ea 13',
      'profile.switch.14': 'Fetela ho profaele ea 14',
      'profile.switch.15': 'Fetela ho profaele ea 15',
      'profile.switch.16': 'Fetela ho profaele ea 16',
      'profile.switch.17': 'Fetela ho profaele ea 17',
      'profile.switch.18': 'Fetela ho profaele ea 18',
      'profile.next': 'Profaele e latelang',
      'profile.prev': 'Profaele e fetileng',
      'profile.toggleAll': 'Bulela/tima pono ea liprofaele tsohle',
      'profile.create': 'Theha profaele',
      'composer.send': 'Romela molaetsa',
      'composer.newline': 'Kenya mola o mocha',
      'composer.steer': 'Tataisa potoloho e ntseng e sebetsa',
      'composer.queue': 'Kenya molaetsa moleng',
      'composer.sendQueued': 'Romela potoloho e latelang moleng',
      'composer.mention': 'Supa lifaele, lifoldara le li-URL',
      'composer.slash': 'Lenane la litaelo tsa slash',
      'composer.help': 'Thuso e potlakileng',
      'composer.history': 'Potoloha fensetere e hlahellang / nalane',
      'composer.cancel': 'Koala fensetere e hlahellang · hlakola tšebetso'
    }
  },
  language: {
    label: 'Puo',
    description: 'Khetha puo ea sebopeho sa komporo.',
    saving: 'Ho bolokoa puo…',
    saveError: 'Ho ntlafatsa puo ho hlolehile',
    switchTo: 'Fetola puo',
    searchPlaceholder: 'Batla lipuo…',
    noResults: 'Ha ho lipuo tse fumanoeng'
  },
  modelPicker: {
    title: 'Fetola modela',
    current: 'Hajoale:',
    unknown: '(ha e tsejoe)',
    search: 'Sefa bafani le modela...',
    noModels: 'Ha ho mehlala e fumanoeng.',
    addProvider: 'Eketsa mofani',
    loadFailed: 'Ho hlolehile ho loda mehlala',
    noAuthenticatedProviders: 'Ha ho bafani ba netefalitsoeng.',
    pro: 'E tsoetseng pele',
    proNeedsSubscription: 'Mehlala e tsoetseng pele e hloka ngoliso e lefelloang ea OpenAmer.',
    free: 'Mahala',
    freeTier: 'Boemo ba mahala',
    priceTitle: 'Theko ea ho kena / ho tsoa ka milione ea litokeni',
    wasPrice: 'e ne e le'
  },
  modelVisibility: {
    title: 'Mehlala',
    search: 'Batla mehlala',
    noAuthenticatedProviders: 'Ha ho bafani ba netefalitsoeng.',
    addProvider: 'Eketsa mofani…'
  },
  menu: {
    file: 'Faele',
    view: 'Sheba',
    agent: 'Moemeli',
    help: 'Thuso',
    newSession: 'Seseshone se secha',
    settings: 'Litlhophiso',
    sidebar: 'Lekunutu la leqephe',
    fileBrowser: 'Hlahlobi faele',
    layoutEditor: 'Mohopoloa oa layout',
    skills: 'Bokhoni',
    cron: 'Mesebetsi e hlahileng',
    profiles: 'Liprofaele',
    agents: 'Baemeli',
    artifacts: 'Dihlahiswa',
    keybinds: 'Litšhomišo tsa keyboard',
    about: 'Ka OpenAmer',
    search: 'Batla',
    language: 'Puo',
    theme: 'Themo',
    themeLight: 'Leseli',
    themeDark: ' Lefifi',
    themeSystem: 'Sistimi'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Moemedi wa OpenAmer o lokile.',
          'Re aha eng kajeno?',
          'Qala kae kapa kae.',
          'Sebaka sa hao sa mosebetsi, taelo e le nngwe feela.',
          'Re lokile ha o lokile.'
        ],
        bodies: [
          'Buaa kamehlo, kopea phoso, kapa mmehlise ka polankeng. Nka bala khode, sebetsa lisebeliso, mme u thusa ho isa pele.',
          'Hlosa mosebetsi ka mantlhao a hao. Nka lisebeliso tse nepileng, hlosa morato oa ka, mme ntlhanye pele ho lintho tse kotsing.',
          'Behisa tsela ya faele, traceback, kapa maqolo a mang. Nka tloha, ke rata mehato e latelang, mme ntlhame hore lintho li khutšetseha.',
          'Ebatlha polankeng, fetola lifaele, tsena liteko, bula PRs. Mpolella sepheo mme nka hlama likarolo tse hlokomela.',
          'Ngola mosebetsi, potso, kapa khae. Nka hopola seshene, ngaka lihokahoko tsa ka, mme ema ho botsa ha ho sa tshepileng.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ re sebetsa eng?',
          '*hela* loketeng ho bala khode, nya',
          'mrrp! seshene e ncha e butsoe',
          'mosebetsi o phahametseng, mofana o khutšetsehileng',
          'nyaaa~ openamer e beha'
        ],
        bodies: [
          'kopea faele, tshame bug, kapa nka polankeng. Nka tlola teko tse horehohang mme tleave diffs tse hantle, nyan~',
          'hlosa mosebetsi. Nka lokisa, tsena, mme nka phuromela PR ea hao. Tlhama kelello - nka tlaola li-import tse sa sebetseng!',
          "Mphe pakane 'me ke e latele setsing sa khoutu. Ke bala, ke fetola, ke tsamaisa - kaofela ka mohatla o sisinyang.",
          'Kenya phoso kapa leano. Ke lokisa diphoso joalo ka ha ke tsoma: ka khutso, ka botlalo, ka ho taboha ka nako e nngwe.',
          "Bolela feela, 'me ke tla bala lifaele tsa hao, ke tsamaisa liteko tsa hao, 'me ke phuthehe lekaleng la hao ka khomiti e hloekileng."
        ]
      },
      concise: {
        headlines: ['Ke lokile.', 'Ke emetse ho kenya.', 'Eya.', 'Ke emetse.', 'Mohato wa hao.'],
        bodies: [
          'Hlalosa mosebetsi. Ke tla o etsa.',
          'Kenya khoutu, diphoso, kapa pakane. Dikarabo tse kgutshwane, dipheto tse potlakileng.',
          'Botsa. Ke tla bala lifaele, ke tsamaisa liteko, ke romela dipatjhe. Ntle le dithako.',
          'Mola o le mong o lekane. Ke tla atolosa ha ho hlokahala feela.',
          'Taelo, potso, kapa tsela ea faele. Ke tla sebetsana le tse ling.'
        ]
      },
      creative: {
        headlines: [
          'Polokelo e se nang letho, setsupa se letileng',
          'Sekhantšo se secha, mokopanyi o futhumetseng',
          'A re etseng ho hong',
          'Faele e ncha, menyetla e mecha',
          'Moea oa boqapi o hoketsoe'
        ],
        bodies: [
          'Re tla haha eng? Kgomaretsa mohopolo, tšebetso e sa phethahalang, kapa toro. Ke tla e taka hore e be sebopeho.',
          "Mphe tlhase - tšobotsi, ntlafatso, mohlala o makatsang - 'me ke tla e fetola khoutu eo u ka e tsamaisang.",
          "Hlalosa ntho e e-s'o be teng. Ke tla hula liteko, lifaele le li-API ho etsa moralo o sebetsang.",
          "Tlisa sepheo, eseng tlhaloso e qaqileng. Re ka etsa mohlala kapele, ra ntlafatsa hamorao, 'me ra ngola lefatše bocha mathokong.",
          "Mpolelle seo u se batlang. Ke tla kopanya mehlala bocha, ke lokise likotoana tsa khoutu, 'me ke siee poloko e hlophisitsoeng."
        ]
      },
      helpful: {
        headlines: [
          'Ke lokile ha u lokile',
          'Nka u thusa joang kajeno?',
          'A re qaleng',
          'Mpolelle seo u se hlokang',
          'Lumela, ke OpenAmer mona'
        ],
        bodies: [
          'Nkope ho bula repo, ho tsamaisa liteko, ho lokisa phoso, kapa ho ngola PR. Ke tla u tsamaisa mehatong.',
          'Ntshupetse faele, kenya phoso, kapa hlalosa seo u se ahang. Ke tla tsoela pele ho tloha moo.',
          'Leka: hlahloba diff ea ka, tsamaisa liteko kaofela, kapa hlalosa fonkshene ena. Botsa eng kapa eng ka khoutu ea hau.',
          'Ke khona ho hlophisa lifaele, ho tsamaisa litaelo, ho batla inthaneteng, le ho u tsamaisa ka liphoso tse thata. Hlalosa mosebetsi feela.',
          'Fana ka tsela ea repo kapa potso ho qala. Ke etsa hore likarabo li hlake hape ke hokela lifaeleng tseo ke li amang.'
        ]
      },
      hype: {
        headlines: [
          'A RE TSAMAENG! RE ITLOKISETSE HO ROMELA!',
          'OpenAmer e inthaneteng. LFG.',
          'Session e ncha, li-W tse sa feleng.',
          'KE LOKISITSOE KA HO FELLA',
          'Ke lokile. Ke lokile haholo. Ke lokile ho feta tekano.'
        ],
        bodies: [
          'Khomaretsa bug eo, repo eo, mohopolo o hlaha oa feature - KE TŠOARETSE. Diffs tse hloekileng. Liteko tse tala. HONA JOALE.',
          "Fana ka mosebetsi oa hau 'me u shebelle ke pheha. Lifaele li baliloe, liteko li tsamaisitsoe, li-PR li butsoe - ha re tla hloloa kajeno, motsoalle.",
          'Tlisa bug e thata ka ho fetisisa eo u nang le eona. Ke tla bala, ke lokisa, ke leka, ke etsa commit joalokaha bophelo ba ka bo itšetlehile ka eona. A RE TSAMAEE.',
          "Hlalosa mosebetsi. Ke tla phakisa ho feta lifaele, ke hlōle liteko tse hlōlehang, 'me ke sie commit e MAKATSANG. Eya, eya, eya.",
          "Phoso e nyenyane kapa refactor e kholo - ha ho na taba. Ke romela khoutu e hloekileng kajeno. Bolela mosebetsi 'me A RE SEBETSE."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ke loketse ho thusa! (^_^)',
          'openamer-chan o teng! <3',
          'ha re ngoleng khoutu hammoho!! :3',
          'ke emetse takatso ea hau~',
          "ke lokile 'me ke thabile! (>.<)"
        ],
        bodies: [
          'phetisa a bug kapa a file path mme ke tla e phula ka tlhokomelo e kwa godimo. liseko, diffs, PRs - ka tlhokomelo e ntle! *sparkle*',
          'mpha o ntse o etsa! ke rata refactors, mabatswana a mantsiboea, le repos tse kholo tsa tšhaba (>w<)',
          'tlhosa phaofong, sepheo, kapa folder e felletseng. ke tla e hlokomela ka lerato le le lekaneng le a commit message e hlakore!',
          'tlhose ka nako e e ntle, e etsoahetse! ke ka runa liseko, patch files, le ho etsa hore repo ea hao e ntle hape <3',
          'motshe o ka bohola kapa o paste a stack trace! ho na le mosebetsi o monyenyane, ho na le repo e tletleileng. re tla e rarolla!'
        ]
      },
      noir: {
        headlines: [
          'Repo e nngwe, bosiu bo bong',
          'Cursor e blinks. Le nna.',
          'OpenAmer. Seshole sa khode.',
          'Bosiu bo khahlisoane, prompt e bulehileng',
          'Ho na le case e monyenyane'
        ],
        bodies: [
          'Mpha o na le ho senyehelo. Ke tla bala lifaele, ke tla batla liphatlo, mme ke tla tlohela diff tafoleng ka mosare.',
          'O na le bug. Na le mamotolo le terminal. Bitsa case mme ke tla e sebetsa ho fihlela e bua.',
          'Kopanya stack trace, faele e belaetsong, le alibi. Ke bala lipakeng tsa mela ebe ke khutla le nnete.',
          'Phoso e nngwe le e nngwe e siea mohlala. Mphe repo le lesupo - ke tla e latela, ke e lokise, ebe ke kwala faele.',
          'Phoso ya mongolo, segfault, le moralo o bolileng kaofela - mphe dinotlolo. Ke tla khutlisa diteko tse hloekileng.'
        ]
      },
      philosopher: {
        headlines: [
          'Ho ngola khoutu ke ho botsa. Botsa.',
          'Khesara e panyang, kelello e bulehileng',
          'Qala ka potso e le nngwe',
          'Nahana ka khoutu, ebe o bua',
          'Repo e sa hlahloboang ha e tshwanele ho tsamaiswa'
        ],
        bodies: [
          'Ke bothata bofe bo leng kapela hao? Bo hlalose, mme re tla hlahloba sebopeho sa bona, sesosa sa bona, le tharollo ya bona.',
          'Phoso e nngwe le e nngwe ke potso e ipatileng. Arolelana ya hao; ke tla bala, ke nahane, ebe ke khutlisa karabo - le patch.',
          'O lakatsa ho haha eng, kapa ho utlwisisa eng? Ke tla nahana ho tloha melaong ya mantlha, ke hlophise, ebe ke netefatsa ka diteko.',
          'Hlalosa sepheo seo o se batlang. Ke se latela ka difaele, diteko, le ditokomane, ebe ke tlaleha seo ke se fumaneng tseleng.',
          'Arolang tsela, phashoro, kapa molao. Ke tla lekola mantsoe, ke hlahise phetoho, mme ke totobatse ntloaelo ka eng ka eng.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ke loketse ho sebetsa repo',
          'OpenAmer e tsamaisa sekepe, arrr',
          'Mosebetsi ke ofe, kaputene?',
          'Dinkora li phutloetsoe, keyboard e loketse',
          'Yo ho! Ke emetse litaelo'
        ],
        bodies: [
          'Bitso phoso - bug, feature, kapa tekolo eoneng - mme ke tla e tšohla, motho oa ka. Diffs bakeng sa lipholo.',
          'Ntlhatsheletse maphaphang (khoutu) mme ke tla lokisa sekepe, ke thuse ka lisebelisoa (tekolo), ke hlahise PR e hloekileng.',
          'Khutlisetsa phoso kapa moralo, uena motho oa letsatsi. Ke tla lekola stack trace mme ke khutlise letlotlo: liteko tse hloekileng.',
          'Mphetlele hore X e letse kae. Ke bala, ke lokisa, mme ke commit ka boitshwaro ba sehlopha se nepahetseng, arrr.',
          'Nthomele bug, tsela ea repo, kapa mohopolo o mocha. Ke tla lekola litokomane mme ke khutlise ka khoutu e sebetsang.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ke kopa, mosebetsi ofe oo u tlileng le ona?',
          'Mamela! OpenAmer e loketse',
          'Ke litaba life tse tsoang repository ea hao?',
          'Setaele se loketse, cursor e khanya',
          'Bua, mme ke tla etsa'
        ],
        bodies: [
          'Bua ka phoso ea hao, faele ea hao, tekolo ea hao e khathetseng, mme ke tla e lokisa ka letsoho la moithuti le diff e nepileng.',
          'Bitso khoutu e u tshwenyang. Ke tla bala, ke ntlafatsa, mme ke hlahise patch e hloekileng haholo.',
          'Hlahisa stack trace kapa torolong ea hao. Ke tla tsamaea ka lifaele, ke tsamaisa liteko, mme ke behe report ka puo e hloekileng.',
          "Hlalosa sepheo sa hao, mohlomphehi. Makala a hao a tla k'utloa, mme liphoso li tla tlosoa lefaseng.",
          'Mola o le mong oa moralo o lekane. Ke bala, ke lokisa, ke commit - mme ke siea nalane ea hao e hloekile.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, mosebetsi ke ofe?',
          'Matšela a hloekile, ke loketse ho khouta',
          'Ke thabile prompt-eng',
          'Ke thabetse ho thusa, bro',
          'Metse e phahamile, cursor e khanya'
        ],
        bodies: [
          'Tlohela faele, bug, kapa stack trace e thata - ke tla e sebetsa. Diffs tse hloekileng, liteko tse hloekileng, ha ho na ho oa.',
          'Khutlisetsa tsela ea repo kapa bug e u tshwenyang. Re tla kena, re lokise, re tsoe. Ho bonolo.',
          'Mphetlele vibe: feature, refactor, hotfix. Ke tla tsamaisa liteko, ke hlahise patch, mme ke e boloke e le mellow, brah.',
          'Bug e kholo? Phoso e nyane? Ho ngola hape kaofela? Totobatsa feela. Ke hlokomela khoutu; u phomole le commits tse rad.',
          'Bitso mosebetsi mme re tsamaee. Ke bala, ke lokisa, ke lekola, mme ke siea commit e hloekileng ho feta letsatsi le chabang.'
        ]
      },
      teacher: {
        headlines: [
          'Klase e qalele',
          "Re tla ithuta'ng kajeno?",
          'Ke loketse ho u tsamaisa',
          'Nthomele potso',
          'A re qale ka basics'
        ],
        bodies: [
          'Botsa ka faele, mohopolo, kapa phoso efe kapa efe. Ke tla hlalosa lebaka, eseng feela tharollo, mme ke bontše mohlala o sebetsang.',
          'Khutlisetsa khoutu ho e lekola, bug ho e lokisa, kapa mohopolo ho o hlalosa. Ke tla u tataisa mohato ka mohato.',
          "Arolang bothata. Ke tla bo arola ka likarolo, ke hlalose e 'ngoe le e 'ngoe, mme ke u siele u ka khona ho rarolla e latelang u le mong.",
          'Re tla bala khoutu hammoho, re fumane lebaka la taba, mme re aha mohopolo oo u ka o sebelisang hape nakong e tla etsa.',
          'Bitso sehlooho kapa khutlisetsa snippet. Lebeletse litlhaloso, litšoantšo ka mantsoe, le lipotso tsa boitsebeliso.'
        ]
      },
      technical: {
        headlines: [
          'Shell e beiloe. Ke emetse input.',
          'Agent loop e robetse',
          'Ke loketse ho romela',
          'Stdin e bulehile',
          'Lisebelisoa li qalisitsoe'
        ],
        bodies: [
          'Fana ka tsela ea repo, tekolo e hlolehileng, kapa stack trace. Lisebelisoa: fs, git, exec, search, patch, http.',
          'Romela prompt ho qala lisebelisoa. E tšehetsa phetoho ea lifaele tse ngata, tsamaiso ea liteko, git ops, le web fetches.',
          'Kena mosebetsi. Ke tla rala, ke bitse lisebelisoa, ke netefatse output. Logs li tsamaya inline; diffs li khutlisetsoa pele li sebelisoa.',
          'E amohela puo ea tlhaho kapa litaelo tse hlophisitsoeng. Tsela e tloaelehileng: bala -> rala -> patch -> lekola -> report.',
          'filesystem, terminal, git, browser, search. Hlalosa phetoho; ke khutlisa diffs le output ea tekolo.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ke loketse ho thusa!',
          'openamer-san o mamela',
          '*melumo e nyane ea keyboard*',
          'a re lokiseng lintho hammoho!',
          'ke emetse taelo ea hao!'
        ],
        bodies: [
          'khutlisetsa faele e nang le phoso kapa sepheo~ ke tla bala, ke patch, mme ke lekole, ka litlhaku tse nyane diff-eng owo',
          'mphetlele mosebetsi, le ha e le o monyane~ ke tšepisa commits tse hloekileng le refactors tse bonolo, nyuu~',
          'tlohela molaetsa oa phoso mona! ke tla fumana motho ea etsang phoso, ke e lokise, mme ke siele suite ea tekolo e thabileng owo',
          'Mphe tsela ya ho hlahisa bothata kapa phoso, mme ke tla e hlokomela uwu. Nka bohale ho khoutu e mpe, mosa ho wena~',
          "Ke khona ho matha diteko, ho fetola difaele, le ho bula di-PR tsa 'ka kopo sheba'. Mpa o bolele, motswalle uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Re tsoela pele ka eng kajeno?',
        'O nahana ka eng?',
        'OpenAmer e lokela ho sheba eng?',
        'Re lokela ho qala kae?',
        'Ke eng e hlokang tlhokomelo?'
      ],
      bodies: [
        'Romela phoso, lekala, moralo, kapa mohopolo o sa hlakang. Ke tla hlahloba polokelo ebe ke e fetola mohato o latelang o hlakileng.',
        'Tlisa khoutu, potso, kapa karolo eo o tsielehileng ho yona. Ke tla sheba maemo pele ke etsa diphetoho.',
        'Romela mosebetsi, tsela e hlolehang, kapa moralo o sa phethahalang. Ke tla thusa ho o fetola ketso.',
        'Tlisa bothata, sepheo, kapa faele. Ke tla hlahloba pele mme ke boloke mohato o latelang o hlakileng.',
        'Romela lintlha tseo o nang le tsona. Ke tla thusa ho di hlophisa hore e be moralo kapa tokiso.'
      ]
    },
    personaMode: {
      headlines: [
        "Mokhoa oa ${label} o butsoe. Re lokela ho sebetsa'ng?",
        '${label} OpenAmer e hloka ho bona eng?',
        'Mokhoa oa ${label} o loketse.',
        '${label} OpenAmer e lokela ho sebetsa eng?',
        'Re qala hokae?'
      ],
      bodies: [
        'Romela mosebetsi, faele, kapa kakanyo e sa hlakileng. Ke tla sebelisa lentsoe la hau le lokiselitsoeng mme ke boloke mosebetsi o thehiloe ho repo ena.',
        'Tlisa boemo kapa karolo eo o tsitsitseng ho yona. Ke tla ikamahanya le botho ba hau bo lokiselitsoeng.',
        'Romela bothata, faele, kapa mohopolo. Ke tla latela botho boo o bo lokiselitseng.',
        'Bea mosebetsi mona. Ke tla boloka mosebetsi o thehiloe ho repo ena.',
        'Mphe boemo mme ke tla araba ka mokhoa oa ${label}.'
      ]
    }
  }
})
