import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tl — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tl = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'Hindi pa available ang transkripsyon ng boses.',
      tryRecordingAgain: 'Subukang mag-record muli.',
      unavailable: 'Hindi available ang boses',
      configureSpeechToText: 'I-configure ang speech-to-text para magamit ang voice mode.',
      couldNotStartSession: 'Hindi nasimulan ang voice session',
      microphoneAccessDenied: 'Tinanggihan ang access sa mikropono.',
      microphoneConstraintsUnsupported: 'Hindi sinusuportahan ng device na ito ang mga constraint ng mikropono.',
      microphoneFailed: 'Nabigo ang mikropono',
      microphoneInUse: 'Ginagamit na ng ibang app ang mikropono.',
      microphonePermissionDenied: 'Tinanggihan ang pahintulot sa mikropono.',
      microphoneStartFailed: 'Hindi nasimulan ang pag-record ng mikropono.',
      microphoneUnsupported: 'Hindi sinusuportahan ng runtime na ito ang pag-record ng mikropono.',
      noMicrophone: 'Walang nahanap na mikropono.',
      noSpeechDetected: 'Walang natukoy na pagsasalita',
      playbackFailed: 'Nabigo ang pag-play ng boses',
      recordingFailed: 'Nabigo ang pag-record ng boses',
      transcriptionFailed: 'Nabigo ang transkripsyon ng boses'
    },
    native: {
      approvalTitle: 'Kailangan ng pag-apruba',
      approveAction: 'Aprubahan',
      rejectAction: 'Tanggihan',
      inputTitle: 'Kailangan ng input',
      inputBody: 'Naghihintay ang OpenAmer sa iyong sagot.',
      turnDoneTitle: 'Tapos na ang OpenAmer',
      turnDoneBody: 'Handa na ang sagot.',
      turnErrorTitle: 'Nabigo ang turn',
      backgroundDoneTitle: 'Tapos na ang gawain sa background',
      backgroundFailedTitle: 'Nabigo ang gawain sa background',
      creditsTitle: 'Mga kredito'
    },
    region: 'Mga notification',
    hide: 'Itago',
    show: 'Ipakita',
    more: count => `${count} pang ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'I-clear lahat',
    dismiss: 'I-dismiss ang notification',
    details: 'Mga detalye',
    copyDetail: 'Kopyahin ang detalye',
    copyDetailFailed: 'Hindi nakopya ang detalye ng notification',
    backendOutOfDateTitle: 'Luma na ang backend',
    backendOutOfDateMessage:
      'Mas matanda ang backend mo ng OpenAmer kaysa sa desktop build na ito at maaaring hindi ito gumana nang tama. Mag-update para pantayin sila.',
    installMethodUnsupportedTitle: 'Hindi suportadong paraan ng install',
    updateOpenAmer: 'I-update ang OpenAmer',
    updateReadyTitle: 'Handa nang i-update',
    updateReadyMessage: count => `${count} bagong update${count === 1 ? '' : 's'} ang available.`,
    seeWhatsNew: 'Tingnan ang mga bago',
    errors: {
      elevenLabsNeedsKey: 'Kailangan ng ElevenLabs STT ang ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'Tinanggihan ng ElevenLabs ang API key (401).',
      gatewayAuthFailed: 'Nabigo ang authentication sa gateway - tingnan ang API_SERVER_KEY mo.',
      methodNotAllowed:
        'Tinanggihan ng desktop backend ang request na iyon (405 Method Not Allowed). Subukang i-restart ang OpenAmer Desktop.',
      microphonePermission: 'Tinanggihan ang pahintulot sa mikropono.',
      openaiRejectedApiKey: 'Tinanggihan ng OpenAI ang API key.',
      openaiRejectedApiKeyWithStatus: status => `Tinanggihan ng OpenAI ang API key (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'Kailangan ng OpenAI TTS ang VOICE_TOOLS_OPENAI_KEY o OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'Naubos ang mga kredito ng OpenAmer',
    fallbackMessage: 'Naubos na ang mga kredito ng account mo. Magdagdag ng mga kredito para magpatuloy.',
    openBilling: 'Buksan ang billing',
    addCredits: 'Magdagdag ng mga kredito',
    dismiss: 'I-dismiss',
    titleProvider: provider => `Wala nang credits - ${provider}`
  },
  titlebar: {
    hideSidebar: 'Itago ang sidebar',
    showSidebar: 'Ipakita ang sidebar',
    search: 'Maghanap',
    searchTitle: 'Maghanap ng mga session, view, at aksyon',
    swapSidebarSides: 'Pagpalitin ang panig ng sidebar',
    swapSidebarSidesTitle: 'Pagpalitin ang gilid ng sessions at file browser',
    hideRightSidebar: 'Itago ang kanang sidebar',
    showRightSidebar: 'Ipakita ang kanang sidebar',
    muteHaptics: 'I-mute ang haptics',
    unmuteHaptics: 'I-unmute ang haptics',
    openSettings: 'Buksan ang mga setting',
    openStarmap: 'Buksan ang graph ng memorya',
    openKeybinds: 'Mga shortcut sa keyboard',
    layoutEditor: 'Editor ng layout',
    layoutEditorTitle: 'Editor ng layout — nire-reset ng ⌘-click ang layout',
    minimize: 'Paliitin',
    maximize: 'Palakihin',
    closeWindow: 'Isara'
  },
  keybinds: {
    title: 'Mga shortcut sa keyboard',
    search: 'Maghanap ng mga shortcut…',
    rebind: 'I-rebind',
    reset: 'I-reset sa default',
    resetAll: 'I-reset lahat',
    pressKey: 'Pindutin ang isang key…',
    subtitle: open => `I-click ang shortcut para i-rebind ito - muling binubuksan ng ${open} ang panel na ito.`,
    set: 'nakatakda',
    conflictWith: label => `Nakatali rin sa "${label}"`,
    categories: {
      composer: 'Komposer',
      profiles: 'Mga profile',
      session: 'Sesyon',
      navigation: 'Nabigasyon',
      view: 'Tanaw'
    },
    actions: {
      'keybinds.openPanel': 'Buksan ang mga keyboard shortcut',
      'nav.commandPalette': 'Buksan ang command palette',
      'nav.commandCenter': 'Buksan ang command center',
      'nav.settings': 'Buksan ang mga setting',
      'nav.profiles': 'Buksan ang mga profile',
      'nav.skills': 'Buksan ang mga skill',
      'nav.messaging': 'Buksan ang messaging',
      'nav.artifacts': 'Buksan ang mga artifact',
      'nav.cron': 'Buksan ang mga naka-iskedyul na trabaho',
      'nav.agents': 'Buksan ang mga agent',
      'session.new': 'Bagong session',
      'session.newTab': 'Bagong tab ng session',
      'session.newWindow': 'Bagong window',
      'session.next': 'Susunod na session',
      'session.prev': 'Naunang session',
      'session.slot.1': 'Lumipat sa pinakabagong session 1',
      'session.slot.2': 'Lumipat sa pinakabagong session 2',
      'session.slot.3': 'Lumipat sa pinakabagong session 3',
      'session.slot.4': 'Lumipat sa pinakabagong session 4',
      'session.slot.5': 'Lumipat sa pinakabagong session 5',
      'session.slot.6': 'Lumipat sa pinakabagong session 6',
      'session.slot.7': 'Lumipat sa pinakabagong session 7',
      'session.slot.8': 'Lumipat sa pinakabagong session 8',
      'session.slot.9': 'Lumipat sa pinakabagong session 9',
      'session.focusSearch': 'Maghanap ng session',
      'session.togglePin': 'I-pin o i-unpin ang kasalukuyang session',
      'workspace.newWorktree': 'Bagong worktree',
      'composer.focus': 'I-focus ang composer',
      'composer.modelPicker': 'Buksan ang model picker',
      'composer.voice': 'Simulan o ihinto ang voice conversation',
      'view.toggleSidebar': 'I-toggle ang sidebar ng mga session',
      'view.toggleRightSidebar': 'I-toggle ang file browser',
      'view.toggleReview': 'I-toggle ang review pane',
      'view.showFiles': 'Ipakita ang file browser',
      'view.showTerminal': 'I-toggle ang terminal',
      'view.newTerminal': 'Bagong terminal',
      'view.nextTerminal': 'Susunod na terminal',
      'view.prevTerminal': 'Naunang terminal',
      'view.closeTerminal': 'Isara ang terminal',
      'view.terminalSelection': 'Ipadala sa composer ang pinili sa terminal',
      'view.closeTab': 'Isara ang tab',
      'view.reopenTab': 'Buksan muli ang isinarang tab',
      'view.flipPanes': 'Pagpalitin ang gilid ng sidebar',
      'appearance.toggleMode': 'I-toggle ang maliwanag o madilim',
      'profile.default': 'Lumipat sa default na profile',
      'profile.switch.1': 'Lumipat sa profile 1',
      'profile.switch.2': 'Lumipat sa profile 2',
      'profile.switch.3': 'Lumipat sa profile 3',
      'profile.switch.4': 'Lumipat sa profile 4',
      'profile.switch.5': 'Lumipat sa profile 5',
      'profile.switch.6': 'Lumipat sa profile 6',
      'profile.switch.7': 'Lumipat sa profile 7',
      'profile.switch.8': 'Lumipat sa profile 8',
      'profile.switch.9': 'Lumipat sa profile 9',
      'profile.switch.10': 'Lumipat sa profile 10',
      'profile.switch.11': 'Lumipat sa profile 11',
      'profile.switch.12': 'Lumipat sa profile 12',
      'profile.switch.13': 'Lumipat sa profile 13',
      'profile.switch.14': 'Lumipat sa profile 14',
      'profile.switch.15': 'Lumipat sa profile 15',
      'profile.switch.16': 'Lumipat sa profile 16',
      'profile.switch.17': 'Lumipat sa profile 17',
      'profile.switch.18': 'Lumipat sa profile 18',
      'profile.next': 'Susunod na profile',
      'profile.prev': 'Naunang profile',
      'profile.toggleAll': 'I-toggle ang view ng lahat ng profile',
      'profile.create': 'Gumawa ng profile',
      'composer.send': 'Ipadala ang mensahe',
      'composer.newline': 'Maglagay ng bagong linya',
      'composer.steer': 'Gabayan ang tumatakbong turn',
      'composer.queue': 'I-queue ang mensahe',
      'composer.sendQueued': 'Ipadala ang susunod na naka-queue na turn',
      'composer.mention': 'Mag-refer ng file, folder o URL',
      'composer.slash': 'Command palette na may slash',
      'composer.help': 'Mabilisang tulong',
      'composer.history': 'I-cycle ang popover o history',
      'composer.cancel': 'Isara ang popover - kanselahin ang run'
    }
  },
  settings: {
    toolsets: {
      noProviderOptions:
        'Walang mga opsyon ng provider ang toolset na ito — i-enable ito at gagana sa kasalukuyang setup mo.',
      noProviders: 'Walang available na provider para sa toolset na ito ngayon.',
      ready: 'Handa',
      needsSignIn: 'Kailangan mag-sign in',
      needsSetup: 'Kailangan ng setup',
      openamerIncluded: 'Kasama sa isang subscription sa OpenAmer — mag-sign in sa OpenAmer Portal para i-activate.',
      openamerAuthNeededTitle: 'Mag-sign in sa OpenAmer Portal',
      openamerAuthSignIn: 'Mag-sign in',
      openamerAuthDoneTitle: 'Nakakonekta ang OpenAmer Portal',
      openamerAuthDoneMessage: 'Aktibo na ngayon ang mga backend ng subscription mo.',
      openamerAuthFailed: 'Hindi nakumpleto ang sign-in sa OpenAmer Portal.',
      noApiKeyRequired: 'Hindi kailangan ng API key.',
      postSetupInstalledHint: 'Naka-install na. I-re-run ang setup kung may sira lang.',
      postSetupRun: 'I-run ang setup',
      postSetupRerun: 'I-re-run ang setup',
      postSetupInstalled: 'Naka-install',
      postSetupRunning: 'Nag-i-install…',
      postSetupStarting: 'Nagsisimula…',
      postSetupCompleteTitle: 'Kumpleto ang setup',
      postSetupErrorTitle: 'Tapos ang setup na may mga error',
      webCapabilityUnset: 'hindi nakatakda',
      webUseForSearch: 'Gamitin para sa Paghahanap',
      webUseForExtract: 'Gamitin para sa Pag-extract',
      webUsedForSearch: 'Backend ng paghahanap',
      webUsedForExtract: 'Backend ng pag-extract',
      loadingModels: 'Nilo-load ang catalog ng modelo...',
      modelSectionTitle: 'Modelo',
      modelInUse: 'Ginagamit',
      modelInactiveHint: 'Piliin muna ang backend na ito para baguhin ang modelo nito.',
      modelSelectedTitle: 'Napili ang modelo',
      terminalBackend: {
        sectionTitle: 'Backend ng execution',
        loading: 'Sinusuri ang mga execution backend…',
        failedLoad: 'Hindi ma-load ang mga terminal backend',
        ready: 'Handa',
        needsSetup: 'Kailangan ng setup',
        unavailable: 'Hindi available',
        inUse: 'Ginagamit',
        selectedTitle: 'Napili ang backend',
        needsSetupHint:
          'Maaari mo nang piliin ang backend na ito — mabibigo ang mga command hanggang hindi kumpleto ang setup.',
        selectedMessage: backend =>
          `Tumatakbo na ang mga terminal command sa pamamagitan ng ${backend}. Nalalapat sa mga bagong session.`,
        failedSelect: backend => `Nabigong piliin ang ${backend}`
      },
      loadingConfig: 'Nilo-load ang configuration',
      savedTitle: 'Na-save ang credential',
      savedMessage: key => `Na-update ang ${key}.`,
      removedTitle: 'Naalis ang credential',
      removedMessage: key => `Naalis ang ${key}.`,
      failedSave: key => `Nabigong i-save ang ${key}`,
      failedRemove: key => `Nabigong alisin ang ${key}`,
      failedReveal: key => `Nabigong ipakita ang ${key}`,
      removeConfirm: key => `Alisin ang ${key} sa .env?`,
      set: 'Itakda',
      notSet: 'Hindi nakatakda',
      selectedTitle: 'Napili ang provider',
      selectedMessage: provider => `Aktibo na ngayon ang ${provider}.`,
      failedSelect: provider => `Nabigong piliin ang ${provider}`,
      failedLoad: 'Nabigong ma-load ang configuration ng tool',
      openamerAuthNeededMessage: provider =>
        `Naka-save ang ${provider} pero hindi ito magiging aktibo hanggang mag-sign in ka sa OpenAmer Portal.`,
      postSetupHint: step =>
        `Kailangan ng backend na ito ng isang beses na install (${step}). Tumatakbo ito sa makinang ito - maaaring tumagal ng ilang minuto.`,
      postSetupCompleteMessage: step => `Na-install ang ${step}.`,
      postSetupErrorMessage: step => `Tingnan ang log ng ${step}.`,
      postSetupFailed: step => `Nabigong patakbuhin ang setup ng ${step}`,
      webSearchActive: backend => `Paghahanap: ${backend}`,
      webExtractActive: backend => `Pag-extract: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `Ang ${provider} na ang humahawak sa web ${capability}.`,
      failedSelectCapability: provider => `Nabigong itakda ang ${provider}`,
      modelCount: count => `${count} modelo${count === 1 ? '' : 's'}`,
      modelDefault: 'Pamantayan',
      modelSelectedMessage: model => `Nalalapat ang ${model} sa mga bagong session.`,
      failedSelectModel: model => `Nabigong piliin ang ${model}`
    },
    gateway: {
      signOut: 'Mag-sign out',
      authTitle: 'Autentikasyon',
      authSignedInPassword:
        'Gumagamit ang gateway na ito ng username at password. Naka-sign in ka; awtomatikong nagre-refresh ang session.',
      authSignedInOauth:
        'Gumagamit ang gateway na ito ng OAuth. Naka-sign in ka; awtomatikong nagre-refresh ang session.',
      authNeedsPassword:
        'Gumagamit ang gateway na ito ng username at password. Mag-sign in para pahintulutan ang desktop app na ito.',
      tokenTitle: 'Token ng session',
      tokenDesc:
        'Ang token ng session ng dashboard na ginagamit para sa REST at WebSocket access. Iwang blangko para mapanatili ang naka-save na token.',
      savedToken: 'naka-save',
      pasteSessionToken: 'I-paste ang token ng session',
      testRemote: 'Subukan ang remote',
      saveForRestart: 'I-save para sa susunod na restart',
      saveAndReconnect: 'I-save at muling kumonekta',
      diagnostics: 'Mga diagnostic',
      diagnosticsDesc:
        'Ipakita ang desktop.log sa iyong file manager — kapaki-pakinabang kapag nabigo ang gateway na magsimula.',
      openLogs: 'Buksan ang mga log',
      incompleteTitle: 'Hindi kumpleto ang remote gateway',
      incompleteSignIn: 'Maglagay ng remote URL at mag-sign in bago lumipat sa remote.',
      incompleteToken: 'Maglagay ng remote URL at token ng session bago lumipat sa remote.',
      incompleteSignInTest: 'Maglagay ng remote URL at mag-sign in bago subukan.',
      incompleteTokenTest: 'Maglagay ng remote URL at token ng session bago subukan.',
      enterUrlFirst: 'Maglagay muna ng remote URL.',
      restartingTitle: 'Nagre-restart ang koneksyon sa gateway',
      savedTitle: 'Nai-save ang mga setting ng gateway',
      restartingMessage:
        'Muling kokonekta ang OpenAmer Desktop gamit ang naka-save na mga setting — mananatiling bukas ang shell.',
      savedMessage: 'Naka-save para sa susunod na restart.',
      reachableTitle: 'Naabot ang remote gateway',
      signedOutTitle: 'Naka-sign out',
      signedOutMessage: 'Na-clear ang session ng remote gateway.',
      failedLoad: 'Nabigo ang pag-load ng mga setting ng gateway',
      signInFailed: 'Nabigo ang pag-sign in',
      signOutFailed: 'Nabigo ang pag-sign out',
      testFailed: 'Nabigo ang pagsubok sa remote gateway',
      applyFailed: 'Hindi ma-apply ang mga setting ng gateway',
      saveFailed: 'Hindi ma-save ang mga setting ng gateway',
      sshTitle: 'Kumonekta via SSH',
      sshDesc:
        'Ilulunsad ang OpenAmer sa remote sa pamamagitan ng SSH at ite-tunnel sa app na ito — wala kang kailangang simulan o ilantad. Kailangan ng gumaganang key-based SSH access sa host.',
      sshTrustHint:
        'Ang unang ipinakitang host key ay pinagkakatiwalaan at naka-pin; ang mga susunod na pagbabago ay hindi papayagan.',
      sshHostDesc: 'user@host, o isang Host alias mula sa ~/.ssh/config.',
      sshHostPick: 'Pumili ng host…',
      sshHostPickDesc: 'Isang alias ng Host mula sa ~/.ssh/config, o Custom para maglagay ng sarili.',
      sshHostCustom: 'Custom (manu-manong ilagay)…',
      sshUserDesc: 'Blangko = ~/.ssh/config o ang kasalukuyang user mo.',
      sshUserPlaceholder: 'mula sa ~/.ssh/config',
      sshPortDesc: 'Blangko = 22 o ang port sa ~/.ssh/config.',
      sshKeyDesc: 'Path ng private key. Blangko = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Path ng OpenAmer (opsyonal)',
      sshOpenAmerPathDesc: 'Buong path sa remote na openamer binary. Blangko = auto-detect.',
      sshTestConnection: 'Subukan ang SSH',
      sshConnect: 'Kumonekta',
      sshButtonsHint: 'Mag-aapply ang Save sa susunod na launch. Kokonekta muli ang Connect ngayon.',
      sshIncompleteHost: 'Maglagay ng SSH host bago kumonekta.',
      sshErrUnreachable: 'Hindi maabot ang host na iyon sa SSH. Suriin ang host, port, at network mo.',
      sshErrAuth:
        'Nabigo ang pagpapatunay ng SSH. I-load ang key mo sa ssh-agent (ssh-add) o magtakda ng IdentityFile sa ~/.ssh/config — hindi interactive na pinapatakbo ng OpenAmer ang ssh.',
      sshErrHostKey:
        'NAGBAGO ang host key mula noong huli kang kumonekta. I-verify na inaasahan ito, pagkatapos patakbuhin ang ssh-keygen -R <host> at kumonekta muli.',
      sshErrNotInstalled:
        'Hindi naka-install ang OpenAmer sa remote host. I-install doon (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o itakda ang path ng OpenAmer.',
      sshErrPlatform:
        'Hindi suportadong remote platform. Sinusuportahan ng OpenAmer Desktop SSH mode ang Linux, macOS, at Windows na remote host.',
      sshErrTimeout: 'Nag-timeout ang koneksyon sa SSH. Maaaring hindi maabot o tulog ang host.',
      sshErrUpdateRequired: 'I-update ang OpenAmer sa remote host bago kumonekta gamit ang Desktop SSH.',
      sshErrUnknown: 'Nabigo ang koneksyon sa SSH.',
      loading: 'Nilo-load ang mga setting ng gateway...',
      unavailableTitle: 'Hindi available ang mga setting ng gateway',
      unavailableDesc: 'Hindi inilalabas ng IPC bridge ng desktop ang mga setting ng gateway.',
      title: 'Koneksyon sa gateway',
      envOverride: 'override ng env',
      intro:
        'Awtomatikong nagsisimula ang OpenAmer Desktop ng sarili nitong lokal na gateway. Gumamit ng remote gateway kapag gusto mong kontrolin ng app na ito ang tumatakbong OpenAmer backend sa ibang makina o sa likod ng pinagkakatiwalaang proxy. Pumili ng profile sa ibaba para bigyan ito ng sariling remote host.',
      appliesTo: 'Nalalapat sa',
      allProfiles: 'Lahat ng profile',
      defaultConnection: 'Default na koneksyon para sa bawat profile na walang sariling override.',
      profileConnection: profile =>
        `Koneksyong ginagamit lang kapag "${profile}" ang aktibong profile. Piliin ang Gamitin ang default na gateway para alisin ang override nito.`,
      envOverrideTitle: 'Kinokontrol ng environment variable ang desktop session na ito.',
      envOverrideDesc:
        'I-unset ang OPENAMER_DESKTOP_REMOTE_URL at OPENAMER_DESKTOP_REMOTE_TOKEN para magamit ang naka-save na setting sa ibaba.',
      modeTitle: 'Mode ng koneksyon',
      localTitle: 'Lokal na gateway',
      localDesc: 'Magsimula ng pribadong OpenAmer backend sa localhost. Ito ang default at gumagana ito offline.',
      inheritTitle: 'Gamitin ang default na gateway',
      inheritDesc: 'Alisin ang override ng profile na ito at gamitin ang default na koneksyon.',
      remoteTitle: 'Remote na gateway',
      remoteDesc: 'Ikonekta ang desktop shell na ito sa remote na OpenAmer backend.',
      remoteAuthHint:
        'Ang mga hosted gateway ay gumagamit ng OAuth o username at password; ang mga self-hosted ay maaaring gumamit ng session token.',
      cloudTitle: 'OpenAmer Cloud',
      cloudDesc:
        'Mag-sign in nang isang beses sa OpenAmer Cloud at pumili mula sa mga agent sa account mo - walang URL na i-paste.',
      cloudSignInTitle: 'OpenAmer Cloud',
      cloudSignIn: 'Mag-sign in sa OpenAmer Cloud',
      cloudSignedIn: 'Naka-sign in sa OpenAmer Cloud',
      cloudNeedsSignIn: 'Mag-sign in sa OpenAmer Cloud para makita ang mga agent sa account mo.',
      cloudSignedInDesc: 'Naka-sign in ka na. Pumili ng agent sa ibaba; awtomatikong nagre-refresh ang session.',
      cloudAgentsTitle: 'Mga agent mo',
      cloudOrgPickerTitle: 'Pumili ng organisasyon',
      cloudOrgSelect: 'Piliin',
      cloudOrgChange: 'Palitan ang org',
      cloudOrgRole: role => `Papel: ${role}`,
      cloudLoadingAgents: 'Nilo-load ang mga agent mo...',
      cloudNoAgents: {
        before: 'Walang nahanap na agent sa account na ito. Gumawa ng isa sa ',
        linkText: 'Portal ng OpenAmer',
        after: ', pagkatapos ay i-refresh.'
      },
      cloudRefresh: 'I-refresh',
      cloudConnect: 'Kumonekta',
      cloudConnecting: 'Kumokonekta...',
      cloudDiscoverFailed: 'Hindi na-load ang mga agent mo sa OpenAmer Cloud',
      cloudConnectFailed: 'Hindi makakonekta sa agent na iyon',
      cloudSignInFailed: 'Nabigo ang pag-sign in sa OpenAmer Cloud',
      cloudSignedOutTitle: 'Naka-sign out sa OpenAmer Cloud',
      cloudSignedOutMessage: 'Na-clear ang session sa OpenAmer Cloud.',
      cloudConnectedTitle: 'Nakakonekta',
      cloudConnectedPill: 'Nakakonekta',
      cloudConnectedTo: name => `Nakakonekta sa ${name}.`,
      cloudAgentProvisioning: 'Nagpo-provision...',
      cloudStatusLabel: status => `Katayuan: ${status}`,
      remoteUrlTitle: 'Remote na URL',
      remoteUrlDesc: 'Base URL para sa remote dashboard backend. Sinusuportahan ang path prefix, halimbawa /openamer.',
      probing: 'Sinusuri kung paano nag-a-authenticate ang gateway na ito...',
      probeError: 'Hindi pa maabot ang gateway na ito. Tingnan ang URL - lalabas ang paraan ng auth kapag tumugon ito.',
      signedIn: 'Naka-sign in',
      signIn: 'Mag-sign in',
      signInWith: provider => `Mag-sign in gamit ang ${provider}`,
      authNeedsOauth: provider =>
        `Gumagamit ng OAuth ang gateway na ito. Mag-sign in gamit ang ${provider} para bigyan ng pahintulot ang desktop app na ito.`,
      existingToken: value => `Umiiral na token ${value}`,
      connectedTo: (baseUrl, version) => `Nakakonekta sa ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Punong-abala',
      sshHostPickTitle: 'Punong-abala',
      sshUserTitle: 'Gumagamit',
      sshPortTitle: 'Daungan',
      sshKeyTitle: 'File ng identidad',
      sshOpenAmerPathPlaceholder: 'awtomatikong pag-detect',
      sshReachable: (host, platform) => `Naabot: ${host} (${platform}) - nakita ang OpenAmer`
    },
    keys: {
      loading: 'Naglo-load ng mga API key at credential...',
      failedLoad: 'Nabigo ang pag-load ng mga API key',
      empty: 'Wala pang naka-configure sa kategoryang ito.'
    },
    mcp: {
      loading: 'Naglo-load ng mga MCP server...',
      failedLoad: 'Nabigo ang pag-load ng MCP config',
      nameRequiredTitle: 'Kailangan ang pangalan',
      nameRequiredMessage: 'Bigyan ng config key ang MCP server na ito.',
      objectRequired: 'Dapat JSON object ang config ng server',
      invalidJson: 'Di-wastong MCP JSON',
      saveFailed: 'Nabigo ang pag-save',
      removeFailed: 'Nabigo ang pag-alis',
      gatewayUnavailableTitle: 'Hindi available ang gateway',
      gatewayUnavailableMessage: 'Kumonekta muli sa gateway bago i-reload ang MCP.',
      reloadedTitle: 'Na-reload ang MCP tools',
      reloadedMessage: 'Nalalapat ang mga bagong tool schema sa mga bagong turn.',
      reloadFailed: 'Nabigo ang pag-reload ng MCP',
      savedTitle: 'Na-save ang MCP server',
      savedMessage: name => `Nalalapat ang ${name} pagkatapos ng MCP reload.`,
      newServer: 'Bagong server',
      reload: 'I-reload ang MCP',
      reloading: 'Nagre-reload...',
      emptyTitle: 'Walang MCP server',
      emptyDesc: 'Magdagdag ng stdio o HTTP server para maglabas ng MCP tool.',
      disabled: 'naka-disable',
      editServer: 'I-edit ang server',
      name: 'Pangalan',
      serverJson: 'JSON ng server',
      remove: 'Alisin',
      saveServer: 'I-save ang server',
      test: 'Subukan ang koneksyon',
      testing: 'Sinusubukan...',
      testOk: count => `Nakakonekta - ${count} tool${count === 1 ? '' : 's'} ang available`,
      testFailed: 'Nabigo ang koneksyon',
      enableServer: name => `I-enable ang ${name}`,
      disableServer: name => `I-disable ang ${name}`,
      serverEnabled: name => `Naka-enable ang ${name} - nalalapat sa mga bagong session.`,
      serverDisabled: name => `Naka-disable ang ${name} - nalalapat sa mga bagong session.`,
      toggleFailed: name => `Nabigong i-toggle ang ${name}`,
      tabServers: 'Mga server',
      tabCatalog: 'Katalogo',
      catalogLoading: 'Nilo-load ang MCP catalog...',
      catalogLoadFailed: 'Nabigong ma-load ang MCP catalog',
      catalogEmpty: 'Walang available na entry sa catalog.',
      catalogInstalled: 'Naka-install',
      catalogEnabled: 'Naka-enable',
      catalogNeedsInstall: 'Kailangan ng build',
      catalogInstall: 'I-install',
      catalogInstalling: 'Nag-i-install...',
      catalogInstallStarted: name => `Nag-i-install ng ${name}... nalalapat sa mga bagong session kapag tapos na.`,
      catalogInstallFailed: name => `Nabigong i-install ang ${name}`,
      catalogEnvPrompt: name => `Kailangan ng ${name} ng credentials`,
      catalogEnvRequired: 'Punan ang mga kinakailangang value bago mag-install.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ang naka-enable`,
      statusConnecting: 'Kumokonekta...',
      statusNeedsAuth: 'Kailangan ng authentication',
      statusError: 'Kamalian',
      statusOff: 'Naka-off',
      allServers: 'Lahat ng server',
      authenticatedTitle: 'Na-authenticate',
      authenticatedMessage: (server, count) => `${server}: ${count} mga tool`,
      waitingForBrowser: 'Naghihintay sa browser...',
      authenticate: 'I-authenticate',
      unsavedConnect: 'Hindi pa naka-save - i-save ang mcp.json para makakonekta.',
      enableTool: tool => `I-enable ang ${tool}`,
      disableTool: tool => `I-disable ang ${tool}`,
      noOutput: 'Wala pang output.'
    },
    closeSettings: 'Isara ang mga setting',
    exportConfig: 'I-export ang config',
    importConfig: 'I-import ang config',
    resetToDefaults: 'Ibalik sa defaults',
    resetConfirm: 'Ibalik lahat ng setting sa default ng OpenAmer?',
    exportFailed: 'Nabigo ang pag-export',
    resetFailed: 'Nabigo ang pag-reset',
    nav: {
      providers: 'Mga provider',
      providerAccounts: 'Mga account',
      providerApiKeys: 'Mga API key',
      providerCustomEndpoints: 'Mga custom endpoint',
      gateway: 'Tarangkahan',
      apiKeys: 'Mga tool at key',
      keybinds: 'Mga keyboard shortcut',
      keysTools: 'Mga tool',
      keysSettings: 'Mga setting',
      mcp: 'MCP',
      archivedChats: 'Mga naka-archive na chat',
      about: 'Tungkol',
      billing: 'Pagsingil',
      notifications: 'Mga notification',
      plugins: 'Mga plugin',
      groups: {
        chat: 'Chat at mga sagot',
        connect: 'Pag-access at mga susi',
        behavior: 'Pag-uugali',
        surface: 'Itsura',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Pagpapakita',
        language: 'Wika',
        pet: 'Kasama',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Pangunahing modelo',
        fallback: 'Mga reserbang modelo',
        auxiliary: 'Mga pantulong na modelo',
        subagents: 'Mga sub-ahente',
        moa: 'Halo ng mga Ahente'
      }
    },
    plugins: {
      title: 'Mga plugin ng desktop',
      blurb:
        'Mga UI extension na naka-load sa app na ito - kasama sa build, o inilagay sa desktop-plugins folder (kasama ang mga sinusulat ng OpenAmer). Kapag ini-disable, live na ina-unload ang plugin at nananatili ito kahit mag-restart.',
      count: n => `${n} ang naka-install`,
      openFolder: 'Buksan ang folder ng plugin',
      rescan: 'I-rescan',
      reveal: 'Ipakita sa file manager',
      enable: 'I-enable',
      disable: 'I-disable',
      failed: 'nabigo',
      empty: 'Wala pang naka-install na plugin ng desktop.',
      kinds: {
        bundled: 'kasama sa build',
        disk: 'nasa disk',
        runtime: 'Pagpapatakbo'
      },
      manage: 'Pamahalaan ang mga plugin ng agent'
    },
    notifications: {
      title: 'Mga notification',
      intro:
        'Mga native na notification ng desktop, hiwalay sa mga toast sa loob ng app. Lokal sa device ang mga ito - bawat computer ay may sariling setting.',
      enableAll: 'I-enable ang mga notification',
      enableAllDesc: 'Pangunahing switch. Patayin ito para patahimikin ang lahat ng notification sa ibaba.',
      focusedHint: 'Ang mga alerto sa pagkumpleto ay lumalabas lang habang nasa background ang OpenAmer.',
      kinds: {
        approval: {
          label: 'Kailangan ng approval',
          description: 'May command na naghihintay ng approval o pagtanggi mo.'
        },
        input: {
          label: 'Kailangan ng input',
          description: 'May itinanong ang OpenAmer o kailangan nito ng password o secret.'
        },
        turnDone: {
          label: 'Handa na ang sagot',
          description: 'May turn na natapos habang nasa background ang OpenAmer.'
        },
        turnError: {
          label: 'Nabigo ang turn',
          description: 'Natapos ang isang turn na may error.'
        },
        backgroundDone: {
          label: 'Natapos ang background task',
          description: 'May na-background na terminal command na natapos.'
        },
        credits: {
          label: 'Mga alerto sa credits',
          description: 'Naka-pause o naibalik ang access sa credits.'
        }
      },
      test: 'Magpadala ng test notification',
      testTitle: 'OpenAmer',
      testBody: 'Gumagana ang mga notification.',
      testSent:
        'Naipadala ang test. Kung walang lumabas, tingnan ang mga pahintulot sa notification ng OS mo at ang Focus/Do Not Disturb.',
      testUnsupported: 'Hindi sinusuportahan ng system na ito ang native na notification.',
      completionSoundTitle: 'Tunog ng pagkumpleto',
      completionSoundDesc: 'Tumutunog kapag natapos ang isang turn ng agent. Pumili ng preset at i-preview dito.',
      completionSoundPreview: 'I-preview'
    },
    sections: {
      model: 'Modelo',
      chat: 'Usapan',
      appearance: 'Hitsura',
      workspace: 'Puwang ng trabaho',
      safety: 'Kaligtasan',
      memory: 'Memory at Konteksto',
      voice: 'Boses',
      advanced: 'Masulong'
    },
    searchPlaceholder: {
      about: 'Tungkol sa OpenAmer Desktop',
      config: 'Maghanap sa mga setting...',
      gateway: 'Koneksyon sa gateway...',
      keys: 'Maghanap ng API key...',
      mcp: 'Maghanap ng MCP server...',
      sessions: 'Maghanap sa mga naka-archive na session...'
    },
    modeOptions: {
      light: {
        label: 'Maliwanag',
        description: 'Maliwanag na surface ng desktop'
      },
      dark: {
        label: 'Madilim',
        description: 'Workspace na mahina ang glare'
      },
      system: {
        label: 'Sistema',
        description: 'Sundin ang hitsura ng OS'
      }
    },
    appearance: {
      title: 'Hitsura',
      intro:
        'Mga kagustuhan sa display na para sa desktop lang. Ang mode ang kumokontrol sa liwanag; ang theme ang kumokontrol sa accent palette at estilo ng chat surface.',
      colorMode: 'Color mode',
      colorModeDesc: 'Pumili ng fixed na mode o hayaang sundan ng OpenAmer ang setting ng system mo.',
      toolViewTitle: 'Pagpapakita ng tool call',
      toolViewDesc: 'Itinatago ng Product ang raw na tool payload; ipinapakita ng Technical ang buong input/output.',
      uiScaleTitle: 'Scale ng UI',
      uiScaleDesc: (percent: number) =>
        `Sinusukat ang text at control sa buong app. Gumagana rin ang Cmd/Ctrl kasama ang +, - at 0. Kasalukuyan: ${percent}%.`,
      translucencyTitle: 'Translucency ng window',
      translucencyDesc: 'Makita ang desktop mo sa buong window. Sa macOS at Windows lang.',
      backdropTitle: 'Backdrop ng chat',
      backdropDesc: 'Ang malabong larawan ng estatuwa sa likod ng usapan.',
      embedsTitle: 'Inline embed',
      embedsDesc:
        'Naglo-load ang rich preview mula sa third-party site (YouTube, X, ...). Ang Ask ay nagpapakita ng placeholder hanggang payagan mo ang bawat isa; awtomatikong nilo-load ng Always; pinapanatiling plain link ng Off.',
      embedsAsk: 'Itanong',
      embedsAlways: 'Palagi',
      embedsOff: 'Naka-off',
      embedsReset: (count: number) => `I-reset ang ${count} pinapayagang ${count === 1 ? 'service' : 'services'}`,
      product: 'Produkto',
      productDesc: 'Aktibidad ng tool na madaling maintindihan, may maikling buod.',
      technical: 'Teknikal',
      technicalDesc: 'Isama ang raw na tool args/results at low-level na detalye.',
      themeTitle: 'Tema',
      themeDesc: 'Mga palette ng desktop lang. Inilalapat sa ibabaw ang napiling mode.',
      themeProfileNote: profile => `Naka-save para sa profile na ${profile} - bawat profile ay may sariling theme.`,
      installTitle: 'Mag-install mula sa VS Code',
      installDesc:
        'I-paste ang Marketplace extension id (hal. dracula-theme.theme-dracula) para i-convert ang color theme nito sa palette ng desktop.',
      installPlaceholder: 'tagapaglathala.karugtong',
      installButton: 'I-install',
      installing: 'Nag-i-install...',
      installError: 'Hindi na-install ang theme na iyon.',
      installed: name => `Na-install ang "${name}".`,
      removeTheme: 'Alisin ang theme',
      importedBadge: 'Na-import',
      pet: {
        title: 'Alaga',
        intro:
          'Mag-adopt ng animated na petdex mascot na lumulutang sa ibabaw ng app at tumutugon sa ginagawa ng OpenAmer - tumatakbo habang nagpapatakbo ng tool, nagsasaya kapag success, nagtatampo kapag may error.',
        restartHint:
          'Kailangan ng mabilisang restart ng pet - nag-start ang tumatakbong app bago idinagdag ang feature na ito. Isara at buksan muli ang OpenAmer, pagkatapos ay bumalik dito.',
        on: 'Naka-on',
        off: 'Naka-off',
        scaleTitle: 'Laki',
        scaleDesc: 'Baguhin ang laki ng lumulutang na mascot. Agad na nalalapat sa lahat ng lugar.',
        roamTitle: 'Paglibot',
        roamDesc: 'Hayaang maglibot ang pet sa window kapag walang ginagawa.',
        chooseTitle: 'Pumili ng pet',
        chooseDesc: 'Kapag pumili ka, ini-install ito (kung kailangan) at ginagawang aktibo.',
        searchPlaceholder: 'Maghanap ng pet...',
        unreachable: 'Hindi maabot ang petdex gallery. Tingnan ang koneksyon mo at buksan muli ang pahinang ito.',
        noMatch: query => `Walang pet na tugma sa "${query}".`,
        installedTag: 'naka-install',
        generatedTag: 'Ginawa',
        countCapped: (cap, total) => `Ipinapakita ang ${cap} sa ${total} - mag-type para paliitin ito.`,
        count: n => `May ${n} pet${n === 1 ? '' : 's'}.`,
        uninstall: name => `I-uninstall ang ${name}`,
        delete: name => `Burahin ang ${name}`,
        deleteTitle: name => `Burahin ang ${name}?`,
        deleteBody: 'Permanenteng buburahin nito ang pet - hindi na ito ma-i-install muli.',
        deleteConfirm: 'Burahin',
        rename: name => `Palitan ang pangalan ng ${name}`,
        renameTitle: 'Palitan ang pangalan ng pet',
        renamePlaceholder: 'Pangalanan ang pet mo',
        renameSave: 'I-save',
        exportPet: name => `I-export ang ${name}`,
        adoptFailed: slug => `Hindi na-adopt ang ${slug}`,
        uninstallFailed: slug => `Hindi na-uninstall ang ${slug}`,
        renameFailed: slug => `Hindi napalitan ang pangalan ng ${slug}`,
        exportFailed: slug => `Hindi na-export ang ${slug}`,
        noneAvailable: 'Walang available na pet na mai-on ngayon.',
        turnOnFailed: 'Hindi na-on ang pet.',
        turnOffFailed: 'Hindi na-off ang pet.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon berde sa itim — matrix terminal',
        ember: 'Mainit na krimson at bronze — pakiramdam ng forge',
        midnight: 'Malalim na asul-lila na may malamig na accent',
        mono: 'Malinis na grayscale — payak at nakatuon',
        openamer: 'Glass neutral na may asul na accent ng OpenAmer',
        'openamer-2026': 'Neutral na grey, halos-black na mga aksyon, pill composer — ang pamantayan ng 2026',
        slate: 'Cool na slate blue — tema para sa nakatuon na developer',
        'openamer-2027':
          'Patong-patong na papel na canvas, madilim na obsidian, isang asul na signal — ang pamantayan ng 2027'
      },
      themeSearchPlaceholder: 'Maghanap ng iyong mga tema o sa VS Code Marketplace…',
      themeMarketplaceTag: 'Mula sa VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Desktop',
      version: value => `Bersyon ${value}`,
      versionUnavailable: 'Walang bersyon',
      updates: 'Mga update',
      checkNow: 'Suriin ngayon',
      checking: 'Sinusuri...',
      seeWhatsNew: 'Tingnan ang mga bago',
      updateNow: 'I-update ngayon',
      releaseNotes: 'Mga tala ng release',
      onLatest: 'Nasa pinakabagong bersyon ka.',
      installing: 'Kasalukuyang nag-i-install ang isang update.',
      cantUpdate: 'Hindi kayang i-update ng build na ito ang sarili nito mula sa loob ng app.',
      cantReach: 'Hindi namin maabot ang update server.',
      tapCheck: 'I-tap ang "Suriin ngayon" para maghanap ng update.',
      updateReady: count => `Handa na ang bagong update (${count} bagong update${count === 1 ? '' : 's'} ang kasama).`,
      lastChecked: age => `Huling sinuri ${age}`,
      justNowSuffix: ' - ngayon lang',
      automaticUpdates: 'Mga awtomatikong update',
      automaticUpdatesDesc:
        'Awtomatikong naghahanap ng update ang OpenAmer sa background at ipinapaalam sa iyo kapag may handa na.',
      branchCommit: (branch, commit) => `Branch ${branch} - Commit ${commit}`,
      never: 'hindi kailanman',
      justNow: 'ngayon lang',
      minAgo: count => `${count} min ang nakalipas`,
      hoursAgo: count => `${count} oras ang nakalipas`,
      daysAgo: count => `${count} araw ang nakalipas`
    },
    config: {
      none: 'Wala',
      noneParen: '(wala)',
      builtinOnly: 'Built-in lang',
      notSet: 'Hindi nakatakda',
      commaSeparated: 'mga halagang pinaghihiwalay ng kuwit',
      loading: 'Nilo-load ang configuration ng OpenAmer...',
      emptyTitle: 'Walang ma-configure',
      emptyDesc: 'Walang nababagong setting sa seksyong ito.',
      failedLoad: 'Nabigo ang pag-load ng mga setting',
      autosaveFailed: 'Nabigo ang autosave',
      imported: 'Na-import ang config',
      invalidJson: 'Hindi valid ang JSON ng config',
      keepAwakeTitle: 'Panatilihing gising ang computer',
      keepAwakeDesc:
        'Pigilan ang pagtulog ng makinang ito para magpatuloy ang mahahabang run o overnight. Maaari pa ring lumabo ang display.'
    },
    credentials: {
      pasteKey: 'I-paste ang key',
      pasteLabelKey: label => `I-paste ang ${label} key`,
      optional: 'Opsyonal',
      enterValueFirst: 'Maglagay muna ng value.',
      couldNotSave: 'Hindi na-save ang credential.',
      remove: 'Alisin',
      getKey: 'Kumuha ng key',
      saving: 'Sine-save'
    },
    envActions: {
      actionsFor: label => `Mga aksyon para sa ${label}`,
      credentialActions: 'Mga aksyon sa credential',
      manageInKeys: 'Pamahalaan sa API Keys',
      docs: 'Dokumentasyon',
      hideValue: 'Itago ang value',
      revealValue: 'Ipakita ang value',
      replace: 'Palitan',
      set: 'Itakda',
      clear: 'I-clear'
    },
    model: {
      loading: 'Nilo-load ang configuration ng model...',
      appliesDesc:
        'Nalalapat sa mga bagong session. Gamitin ang model picker sa composer para i-hot-swap ang aktibong chat.',
      provider: 'Tagapagbigay',
      model: 'Modelo',
      applying: 'Inilalapat...',
      defaultsLabel: 'Mga default',
      reasoning: 'Pag-iisip',
      reasoningOff: 'Naka-off',
      defaultsFailed: 'Nabigong i-save ang mga default ng model',
      auxiliaryTitle: 'Mga auxiliary model',
      resetAllToMain: 'I-reset lahat sa main',
      auxiliaryDesc:
        'Sa main model tumatakbo ang mga helper task bilang default. Magtalaga ng dedicated na model sa kahit anong task para i-override ito.',
      setToMain: 'Itakda sa main',
      change: 'Palitan',
      autoUseMain: 'auto - gamitin ang main model',
      providerDefault: '(default ng provider)',
      fallbackAdd: 'Magdagdag ng fallback',
      fallbackEmpty: 'Walang fallback model - gagamitin ang default model maliban kung mabigo ito.',
      notInCatalog: 'ay wala sa listahan ng model ng provider na ito - maaaring bumagsak ang mga call sa backup.',
      tasks: {
        vision: {
          label: 'Paningin',
          hint: 'Pagsusuri ng larawan'
        },
        web_extract: {
          label: 'Pag-extract sa web',
          hint: 'Pagbubuod ng pahina'
        },
        compression: {
          label: 'Kompresyon',
          hint: 'Pag-compact ng konteksto'
        },
        skills_hub: {
          label: 'Hub ng skills',
          hint: 'Paghahanap ng skill'
        },
        approval: {
          label: 'Pag-apruba',
          hint: 'Matalinong auto-approve'
        },
        mcp: {
          label: 'MCP',
          hint: 'Routing ng MCP tool'
        },
        title_generation: {
          label: 'Paggawa ng title',
          hint: 'Mga title ng session'
        },
        curator: {
          label: 'Kurator',
          hint: 'Pagsusuri ng paggamit ng skill'
        }
      },
      moaDesc:
        'I-configure ang mga pinangalan na preset na lumilitaw bilang mga modelo sa ilalim ng Mixture of Agents provider. Ang aggregator ang gumagana bilang modelo — pinapatakbo nito ang bawat hakbang ng tool loop at karamihan ng gastos ng run ay nai-bill sa provider nito.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) ay tumatakbo pa rin sa ${provider}, hindi sa iyong pangunahing modelo.`,
      otherProviders: 'iba pang provider',
      setDefault: 'Itakda bilang default',
      addPreset: 'Magdagdag ng preset',
      addReference: 'Magdagdag ng reference model',
      aggregator: 'Tagapag-ipon'
    },
    providers: {
      connectAccount: 'Ikonekta ang account',
      haveApiKey: 'May API key ka na?',
      intro:
        'Mag-sign in gamit ang subscription - walang API key na kokopyahin. Pinapatakbo ng OpenAmer ang browser sign-in para sa iyo, dito mismo sa app.',
      connected: 'Nakakonekta',
      collapse: 'I-collapse',
      connectAnother: 'Ikonekta ang ibang provider',
      otherProviders: 'Ibang provider',
      disconnect: 'Idiskonekta',
      disconnectInTerminal: 'Idiskonekta (pinapatakbo ang removal command sa terminal)',
      removeConfirm: provider => `Alisin ang ${provider}?`,
      removeExternalGeneric: provider => `Pinamamahalaan ang ${provider} ng sarili nitong CLI - alisin ito roon.`,
      removeKeyManaged: provider => `Naka-configure ang ${provider} mula sa API key. Alisin ito sa API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Idiskonekta ang ${provider}? Patakbuhin nito ang "${command}" sa terminal para i-clear ang credential.`,
      removeTerminalRunning: provider => `Pinapatakbo ang disconnect ng ${provider} sa terminal...`,
      removedTitle: 'Naalis ang account',
      removedMessage: provider => `Naalis ang ${provider}.`,
      failedRemove: provider => `Hindi naalis ang ${provider}`,
      noProviderKeys: 'Walang available na API key ng provider.',
      searchKeys: 'Maghanap ng provider...',
      noKeysMatch: 'Walang provider na tugma sa hinahanap mo.',
      localEndpoint: {
        title: 'Lokal / custom endpoint',
        description:
          'Ituro ang OpenAmer sa kahit anong OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, atbp).'
      },
      loading: 'Nilo-load ang mga provider...'
    },
    sessions: {
      loading: 'Nilo-load ang mga naka-archive na session...',
      archivedTitle: 'Mga naka-archive na session',
      archivedIntro:
        'Nakatago ang mga naka-archive na chat sa sidebar pero buo ang lahat ng mensahe nito. I-Ctrl/Cmd-click ang chat sa sidebar para i-archive ito.',
      emptyArchivedTitle: 'Walang naka-archive',
      emptyArchivedDesc: 'I-archive ang isang chat para maitago ito dito.',
      unarchive: 'I-unarchive',
      deletePermanently: 'Burahin nang permanente',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Naibalik',
      deleteConfirm: title => `Permanenteng burahin ang "${title}"? Hindi na ito maibabalik.`,
      autoArchiveTitle: 'Awtomatikong i-archive ang mga lumang chat',
      autoArchiveDesc:
        'Awtomatikong i-archive ang mga chat na hindi mo na nagalaw nang matagal. Hindi kailanman naka-archive ang mga naka-pin na chat, at walang binubura - lumilipat lang dito ang mga naka-archive.',
      autoArchiveDaysLabel: 'I-archive pagkatapos ng',
      autoArchiveDaysUnit: 'araw na walang aktibidad',
      autoArchiveFailed: 'Hindi na-update ang auto-archive',
      defaultDirTitle: 'Default na direktoryo ng proyekto',
      defaultDirDesc:
        'Nagsisimula ang mga bagong session sa folder na ito maliban kung pumili ka ng iba. Iwanang blangko para gamitin ang home directory mo.',
      defaultDirUpdated:
        'Na-update ang default na direktoryo ng proyekto - magsimula ng bagong chat (Ctrl/Cmd+N) para magkabisa ito',
      defaultsTo: label => `Default sa ${label}.`,
      change: 'Palitan',
      choose: 'Pumili',
      clear: 'I-clear',
      notSet: 'Hindi nakatakda',
      failedLoad: 'Hindi na-load ang mga naka-archive na session',
      unarchiveFailed: 'Nabigo ang pag-unarchive',
      deleteFailed: 'Nabigo ang pagbura',
      updateDirFailed: 'Hindi na-update ang default na direktoryo',
      clearDirFailed: 'Hindi na-clear ang default na direktoryo'
    },
    customEndpoints: {
      title: 'Mga pasadyang endpoint',
      delete: 'Burahin ang endpoint',
      emptyTitle: 'Walang pasadyang endpoint',
      emptyDesc: 'Magdagdag ng endpoint na katugma ng OpenAI sa ibaba.',
      providerId: 'ID ng tagapagbigay',
      endpointUrl: 'URL ng endpoint',
      defaultModel: 'Default na modelo',
      apiKey: 'Susi ng API',
      useForNewChats: 'Gamitin para sa mga bagong chat',
      discover: 'Tuklasin ang mga modelo',
      newEndpoint: 'Bagong endpoint'
    },
    computerUse: {
      checking: 'Sinusuri ang status ng Paggamit ng Kompyuter…',
      installHint: 'I-install ang cua-driver backend sa ibaba para makontrol ang makinang ito.',
      screenRecording: 'Pag-record ng Screen',
      driverHealth: 'Kalusugan ng driver',
      ready: 'Handa na ang Paggamit ng Kompyuter. Hilingin sa agent na i-capture ang isang app at mag-click sa paligid.'
    },
    uninstall: {
      dangerZone: 'Mapanganib na sona',
      confirm: 'Kumpirmahin ang pag-uninstall',
      action: 'I-uninstall ang OpenAmer',
      guiTitle: 'I-uninstall ang GUI ng Chat lang',
      guiDesc: 'Alisin ang desktop app na ito. Mananatili ang OpenAmer agent, config, at mga chat mo.',
      guiConsequence: 'ang desktop GUI ng Chat (app na ito at data nito)',
      liteTitle: 'I-uninstall ang GUI + agent, panatilihin ang data ko',
      liteDesc:
        'Alisin ang app at ang OpenAmer agent, pero panatilihin ang config, mga chat, at mga secret para sa susunod na reinstall.',
      liteConsequence: 'ang GUI ng Chat at ang OpenAmer agent (pinanatili ang config, mga chat, at mga secret)',
      fullTitle: 'I-uninstall ang lahat',
      fullDesc:
        'Alisin ang app, ang agent, at lahat ng user data - config, mga chat, naka-iskedyul na job, mga secret, mga log.',
      fullConsequence: 'LAHAT - ang GUI ng Chat, ang OpenAmer agent, at lahat ng config, chat, secret, at log mo'
    },
    billingUi: {
      threshold: 'Hangganan',
      thresholdAria: 'Hangganan ng auto-refill',
      reloadTo: 'I-reload sa',
      reloadToAria: 'Halaga ng reload-to ng auto-refill',
      turnOffQuestion: 'I-off ang auto-refill?',
      turnOff: 'I-off',
      disable: 'I-disable',
      openVerification: 'Buksan ang pahina ng pagpapatunay',
      dismiss: 'Isara',
      waiting: 'Hinihintay ang link ng pagpapatunay…',
      verifyToContinue: 'I-verify para magpatuloy',
      openPortal: 'Buksan ang portal',
      currentPlan: 'Kasalukuyang plano',
      scheduled: 'Naka-iskedyul',
      downgrade: 'I-downgrade',
      backToBilling: 'Bumalik sa billing',
      plans: 'Mga plano',
      noPlans: 'Walang available na planong mapagpapalitan ngayon.',
      tryAgain: 'Subukan muli'
    },
    memoryProvider: {
      loadFailed: error => `Nabigong i-load ang mga setting ng memory provider: ${error}`,
      retry: 'Subukan muli',
      loading: 'Nilo-load ang mga setting ng memory provider...',
      settingsTitle: label => `Mga setting ng ${label}`,
      pillSet: label => `Naka-set ang ${label}`,
      pillUnset: label => `Hindi naka-set ang ${label}`,
      fullConfig: 'Buong config…'
    }
  },
  skills: {
    tabSkills: 'Mga Kasanayan',
    tabToolsets: 'Mga Tool',
    tabHub: 'Mag-browse sa Hub',
    all: 'Lahat',
    searchSkills: 'Maghanap ng mga kasanayan...',
    searchToolsets: 'Maghanap ng mga tool...',
    refresh: 'I-refresh ang mga kasanayan',
    refreshing: 'Nire-refresh ang mga kasanayan',
    loading: 'Nilo-load ang mga kakayahan...',
    noSkillsTitle: 'Walang nahanap na mga kasanayan',
    noSkillsDesc: 'Subukan ang mas malawak na paghahanap o ibang kategorya.',
    noToolsetsTitle: 'Walang nahanap na toolset',
    noToolsetsDesc: 'Subukan ang mas malawak na query sa paghahanap.',
    noDescription: 'Walang paglalarawan.',
    configured: 'Naka-configure',
    needsKeys: 'Kailangan ng mga key',
    visionModelHint:
      'Ginagamit ng Vision ang configuration ng iyong auxiliary model — doon pinipili ang modelong kayang magproseso ng imahe, hindi per-provider dito.',
    visionModelLink: 'Pumili ng vision model sa Mga Setting → Mga Modelo',
    skillsLoadFailed: 'Nabigo ang pag-load ng mga kasanayan',
    toolsetsRefreshFailed: 'Nabigo ang pag-refresh ng mga toolset',
    skillEnabled: 'Naka-enable ang kasanayan',
    skillDisabled: 'Naka-disable ang kasanayan',
    toolsetEnabled: 'Naka-enable ang toolset',
    toolsetDisabled: 'Naka-disable ang toolset',
    sortMostUsed: 'Pinakaginagamit',
    sortMostUsedDesc: '↓ Pinakaginagamit',
    sortLeastUsedAsc: '↑ Pinakamadalang gamitin',
    enableAll: 'I-enable lahat',
    disableAll: 'I-disable lahat',
    disableUnused: 'I-disable ang hindi ginagamit',
    bulkNoChange: 'Walang babaguhin.',
    provenance: {
      agent: 'Natutunan',
      bundled: 'Nakapaloob',
      hub: 'Sentro'
    },
    changesApplyNewSessions: 'Nalalapat ang mga pagbabago sa mga bagong session.',
    skillUpdated: 'Na-update ang kasanayan',
    edit: 'I-edit',
    archive: 'I-archive',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolset ang naka-enable`,
    configureToolset: label => `I-configure ang ${label}`,
    toggleToolset: label => `I-toggle ang toolset na ${label}`,
    appliesToNewSessions: name => `Nalalapat ang ${name} sa mga bagong session.`,
    failedToUpdate: name => `Nabigong i-update ang ${name}`,
    sortAlpha: 'A-Z',
    bulkUpdated: count => `Na-update ang ${count} ${count === 1 ? 'item' : 'items'} para sa mga bagong session.`,
    usageCount: count => `nagamit ${count}x`,
    emptyNoneFound: noun => `Walang nahanap na ${noun}`,
    emptyNothingMatches: query => `Walang tugma sa "${query}".`,
    emptyNoneAvailable: noun => `Wala pang available na ${noun}.`,
    skillArchivedTitle: 'Naka-archive ang skill',
    skillArchivedMessage: 'Maibabalik sa pamamagitan ng openamer curator restore.',
    hub: {
      searchPlaceholder: 'Maghanap sa skill hub',
      search: 'Maghanap',
      searching: 'Naghahanap...',
      connectingHubs: 'Kumokonekta sa mga skill hub...',
      connectedHubs: 'Nakakonektang hub:',
      featured: 'Mga featured na skill',
      landingHint:
        'Maghanap sa hub para tingnan ang mga mai-install na skill mula sa official index, GitHub, at community source.',
      noResults: 'Walang tugmang skill sa hub.',
      resultCount: (count, ms) => `${count} resulta${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nag-time out: ${sources}`,
      installed: 'Naka-install',
      install: 'I-install',
      installing: 'Nag-i-install...',
      uninstall: 'I-uninstall',
      uninstalling: 'Nag-u-uninstall...',
      updateAll: 'I-update ang mga naka-install',
      updating: 'Nag-a-update...',
      preview: 'I-preview',
      scan: 'I-scan',
      scanning: 'Nag-scan...',
      close: 'Isara',
      files: 'Mga file',
      noReadme: 'Walang preview ng SKILL.md ang skill na ito.',
      trust: {
        builtin: 'nakapaloob',
        trusted: 'pinagkakatiwalaan',
        community: 'komunidad'
      },
      verdictSafe: 'Ligtas',
      verdictCaution: 'Mag-ingat',
      verdictDangerous: 'Mapanganib',
      policyAllow: 'Pinapayagan ang install',
      policyAsk: 'Suriin bago mag-install',
      policyBlock: 'Hinaharang ng policy ang install',
      findings: count => `${count} natuklasan${count === 1 ? '' : 's'}`,
      noFindings: 'Walang natuklasang isyu sa seguridad.',
      installStarted: name => `Nag-i-install ng ${name}...`,
      uninstallStarted: name => `Nag-u-uninstall ng ${name}...`,
      updateStarted: 'Ina-update ang mga naka-install na skill...',
      actionFailed: 'Nabigo ang aksyon sa skill',
      actionLog: 'Log ng aksyon',
      loadFailed: 'Nabigong ma-load ang skill hub',
      previewFailed: 'Nabigo ang preview ng skill',
      scanFailed: 'Nabigo ang security scan',
      searchFailed: 'Nabigo ang paghahanap sa hub'
    },
    tabPlugins: 'Mga Plugin',
    searchPlugins: 'Maghanap ng mga plugin...',
    pluginsCount: n => `${n} mga plugin`,
    pluginsEmptyTitle: 'Walang nahanap na plugin',
    pluginsEmptyDesc:
      'Mag-install mula sa isang Git repository sa itaas — mananatiling hindi aktibo ang mga plugin ng agent hanggang sa i-enable.',
    pluginsNoMatch: 'Walang plugin na tumutugma sa paghahanap na ito',
    pluginsLoadFailed: 'Hindi ma-load ang mga plugin',
    pluginsInstall: 'I-install',
    pluginsInstallOk: name => `Naka-install na ang plugin na "${name}"`,
    pluginsInstallFailed: 'Bigo ang pag-install',
    pluginsInstallPlaceholder: 'owner/repo o https://github.com/owner/repo',
    pluginsRescan: 'I-rescan',
    pluginsRescanFailed: 'Bigo ang pag-rescan',
    pluginsStatusDisabled: 'naka-disable',
    pluginsStatusEnabled: 'naka-enable',
    pluginsSearchFailed: 'Bigo ang paghahanap sa GitHub',
    pluginsDiscoverAction: query => `Hanapin sa GitHub ang "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} mga repository na may tag na openamer-plugin para sa "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Walang nahanap sa GitHub para sa "${query}" — ang paghahanap ay nakakahanap lamang ng mga repository na may openamer-plugin topic, at ang hindi authenticated na paghahanap sa GitHub ay may rate limit. Mag-install ng eksaktong owner/repo sa itaas.`,
    pluginsStatusInactive: 'hindi aktibo',
    pluginsToggleFailed: 'Hindi mabago ang estado ng plugin'
  },
  starmap: {
    title: 'Graph ng Memorya',
    close: 'Isara ang graph ng memorya',
    refresh: 'I-refresh',
    memory: 'Memorya',
    filterAll: 'Lahat',
    filterUsed: 'Ginamit',
    filterLearned: 'Natutunan',
    loadFailed: 'Hindi ma-load ang graph ng memorya',
    loading: 'Naglo-load…',
    emptyTitle: 'Wala pang natutunan',
    emptyDesc:
      'Habang bumubuo ang OpenAmer ng mga kasanayan at memorya para sa iyong trabaho, lumalabas ang mga ito dito.',
    share: 'Ibahagi ang mapa',
    shareHint:
      'Kopyahin ang code para ibahagi ang mapang ito, o i-paste ang isa para i-load. Kasama lang ang pagkakaayos, hindi ang memorya o teksto ng kasanayan mo.',
    shareTitle: 'I-import / i-export ang mapa',
    sharePlaceholder: 'I-paste ang code ng mapa…',
    copy: 'Kopyahin ang code ng mapa',
    copied: 'Nakopya!',
    importMap: 'Mag-import ng mapa',
    importBtn: 'I-load',
    importEmpty: 'Mag-paste ng code ng mapa para i-load ito.',
    importedBadge: 'Na-import na mapa',
    resetToMine: 'Bumalik sa aking mapa',
    subtitle: (nodes, clusters) => `${nodes} skill sa ${clusters} kategorya`,
    viewGraph: 'Grap',
    importSuccess: nodes => `Nag-load ng mapa na may ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Isara ang mga agent',
    title: 'Puno ng spawn',
    subtitle: 'Live na aktibidad ng subagent para sa kasalukuyang turn.',
    emptyTitle: 'Walang live na subagent',
    emptyDesc: 'Kapag nagdelegar ng trabaho ang isang turn, dito ini-stream ng mga anak na agent ang progreso nila.',
    running: 'Tumatakbo',
    failed: 'Nabigo',
    done: 'Tapos',
    streaming: 'Nag-stream',
    files: 'Mga file',
    ageNow: 'ngayon',
    moreFiles: count => `+${count} pang file`,
    delegation: index => `Delegasyon ${index}`,
    workers: count => `${count} worker`,
    workersActive: count => `${count} aktibo`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktibo`,
    failedCount: count => `${count} nabigo`,
    toolsCount: count => `${count} tool`,
    filesCount: count => `${count} file`,
    updatedAgo: age => `na-update ${age}`,
    ageSeconds: seconds => `${seconds}s ang nakalipas`,
    ageMinutes: minutes => `${minutes}m ang nakalipas`,
    ageHours: hours => `${hours}h ang nakalipas`,
    ageDays: days => `${days}d ang nakalipas`,
    durationSeconds: seconds => `${seconds} seg`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} seg`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Isara ang sentro ng mga utos',
    paletteTitle: 'Paleta ng mga utos',
    back: 'Bumalik',
    searchPlaceholder: 'Maghanap ng mga sesyon, tanawin, at aksyon',
    goTo: 'Pumunta sa',
    goToSession: 'Pumunta sa sesyon',
    branches: 'Mga Sangay',
    commands: 'Mga Utos',
    commandCenter: 'Sentro ng Utos',
    appearance: 'Hitsura',
    settings: 'Mga Setting',
    changeTheme: 'Palitan ang tema',
    changeColorMode: 'Palitan ang mode ng kulay…',
    pets: {
      title: 'Mga Alaga',
      placeholder: 'Maghanap ng alaga…',
      loading: 'Naglo-load ng galerya ng petdex…',
      error: 'Hindi maabot ang galerya ng petdex.',
      staleBackend: 'I-restart ang OpenAmer para gumamit ng mga alaga — mas nauna ang backend kaysa sa feature na ito.',
      empty: 'Walang tugmang alaga.',
      turnOff: 'I-off',
      turnOn: 'I-on',
      installed: 'Naka-install',
      generatedTag: 'Na-generate',
      adoptFailed: 'Hindi ma-adopt ang alagang iyon.',
      toggleFailed: 'Hindi ma-toggle ang alaga.',
      noneAvailable: 'Walang available na alaga — pumili ng isa sa ibaba para i-install.'
    },
    generatePet: {
      title: 'Gumawa ng alaga',
      placeholder: 'Ilarawan ang alagang gagawin…',
      promptHint: 'Mag-type ng paglalarawan, pagkatapos pindutin ang Enter para mag-draft ng apat na itsura.',
      readyHint: 'Pindutin ang Enter para mag-draft ng apat na itsura mula sa iyong paglalarawan.',
      generate: 'Gumawa',
      generating: 'Gumagawa…',
      retry: 'Subukan muli',
      hatch: 'Pisain',
      spawning: 'Nag-spawn…',
      hatching: 'Pinipisa ang iyong alaga…',
      hatchingSub: 'Binibigyan ito ng buhay…',
      hatched: 'Napisa na!',
      hatchComposing: 'Pinagtatagpi-tagpi…',
      hatchSaving: 'Malapit na…',
      namePlaceholder: 'Pangalanan ang iyong alaga',
      staleBackend: 'I-update ang OpenAmer para makagawa ng mga alaga.',
      backgroundHint: 'Maaari mong isara ito — aabisuhan ka ng OpenAmer kapag tapos na.',
      slowProviderHint: 'Maaaring tumagal ito ng ilang minuto',
      remix: 'I-remix',
      remixConfirmTitle: 'I-remix ang itsurang ito?',
      hatchRow: (_state, done, total) => `Gumuguhit ng frame ${done} ng ${total}...`,
      remixConfirmBody: 'Gagawa ito ng bagong set ng draft gamit ito bilang simula. Maaaring tumagal ng ilang minuto.',
      genericError: 'Nabigo ang paggawa - subukan muli o pumili ng suhestyon.',
      referenceImageTooLarge: 'Masyadong malaki ang reference image. Gumamit ng wala pang 16 MB.',
      referenceImageInvalid: 'Hindi mabasa ang reference image na iyon. Subukan ang PNG, JPG, WebP o GIF.',
      adopt: 'I-adopt',
      startOver: 'Magsimula muli'
    },
    startInBranch: branch => `Bagong usapan sa ${branch}`,
    installTheme: {
      title: 'Mag-install ng theme...',
      pageTitle: 'Mag-install ng theme',
      placeholder: 'Maghanap sa VS Code Marketplace...',
      loading: 'Naghahanap sa Marketplace...',
      error: 'Hindi maabot ang Marketplace.',
      empty: 'Walang tugmang theme.',
      install: 'I-install',
      installing: 'Nag-i-install...',
      installed: 'Naka-install',
      installs: count => `${count} install`
    },
    settingsFields: 'Mga field ng setting',
    mcpServers: 'Mga MCP server',
    archivedChats: 'Mga naka-archive na chat',
    sections: {
      maintenance: 'Pangalaga',
      sessions: 'Mga session',
      system: 'Sistema',
      usage: 'Paggamit'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostics, backup, curator at data ng memory',
      sessions: 'Maghanap at pamahalaan ang mga session',
      system: 'Status, log at mga aksyon sa system',
      usage: 'Token, gastos at aktibidad ng skill sa paglipas ng panahon'
    },
    nav: {
      newChat: {
        title: 'Bagong session',
        detail: 'Magsimula ng bagong session'
      },
      settings: {
        title: 'Mga setting',
        detail: 'I-configure ang OpenAmer desktop'
      },
      skills: {
        title: 'Mga kakayahan',
        detail: 'Mga skill, tool at MCP server'
      },
      messaging: {
        title: 'Mga mensahe',
        detail: 'I-set up ang Telegram, Slack, Discord at iba pa'
      },
      artifacts: {
        title: 'Mga artifact',
        detail: 'Tingnan ang mga nagawang output'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel ng mga session',
        detail: 'Maghanap, i-pin at pamahalaan ang mga session'
      },
      system: {
        title: 'Panel ng system',
        detail: 'Status ng gateway, mga log, restart/update'
      },
      usage: {
        title: 'Panel ng paggamit',
        detail: 'Token, gastos at aktibidad ng skill'
      }
    },
    providerNavigate: 'Pumunta',
    providerSessions: 'Mga session',
    refresh: 'I-refresh',
    refreshing: 'Nagre-refresh...',
    noResults: 'Walang nahanap na tugmang resulta.',
    pinSession: 'I-pin ang session',
    unpinSession: 'I-unpin ang session',
    exportSession: 'I-export ang session',
    deleteSession: 'Burahin ang session',
    noSessions: 'Wala pang session.',
    gatewayRunning: 'Tumatakbo ang messaging gateway',
    gatewayStopped: 'Huminto ang messaging gateway',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} - Aktibong session ${count}`,
    restartGateway: 'I-restart ang gateway',
    gatewayRestartFailed: 'Nabigo ang pag-restart ng gateway.',
    updateOpenAmer: 'I-update ang OpenAmer',
    actionRunning: 'tumatakbo',
    actionDone: 'tapos',
    actionFailed: 'nabigo',
    actionStartedWaiting: 'Nagsimula ang aksyon, naghihintay ng status...',
    loadingStatus: 'Nilo-load ang status...',
    recentLogs: 'Mga kamakailang log',
    noLogs: 'Wala pang naka-load na log.',
    days: count => `${count} araw`,
    statSessions: 'Mga session',
    statApiCalls: 'Mga API call',
    statTokens: 'Token in/out',
    statCost: 'Tantyang gastos',
    actualCost: cost => `aktwal ${cost}`,
    loadingUsage: 'Nilo-load ang paggamit...',
    noUsage: period => `Walang paggamit sa nakaraang ${period} araw.`,
    retry: 'Subukan muli',
    dailyTokens: 'Araw-araw na token',
    input: 'Papasok',
    output: 'Palabas',
    noDailyActivity: 'Walang araw-araw na aktibidad.',
    topModels: 'Nangungunang model',
    noModelUsage: 'Wala pang paggamit ng model.',
    topSkills: 'Nangungunang skill',
    noSkillActivity: 'Wala pang aktibidad ng skill.',
    actions: count => `${count} aksyon`,
    logFile: 'File ng log',
    logLevel: 'Antas',
    logSearchPlaceholder: 'I-filter ang mga linya ng log...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Patakbuhin ang doctor',
      doctorDesc: 'Health-check ng install, config at mga provider',
      securityAudit: 'Audit ng seguridad',
      securityAuditDesc: 'I-scan ang config at mga skill para sa mapanganib na setting',
      backup: 'Gumawa ng backup',
      backupDesc: 'I-zip ang config, memory, skill at session',
      debugShare: 'Ibahagi ang debug',
      debugShareDesc:
        'Mag-upload ng naka-redact na report at log, kumuha ng shareable link (awtomatikong nabubura sa loob ng 6h)',
      debugShareRunning: 'Nag-a-upload ng debug report...',
      debugShareLinks: 'Mga share link',
      debugShareFailed: 'Nabigo ang debug share',
      copyLink: 'Kopyahin ang link',
      linkCopied: 'Nakopya ang link',
      curator: 'Curator ng skill',
      curatorDesc: 'Review sa background na nag-a-archive ng mga lumang skill na ginawa ng agent',
      curatorPaused: 'Naka-pause',
      curatorActive: 'Aktibo',
      curatorDisabled: 'Naka-disable',
      curatorLastRun: when => `Huling run ${when}`,
      curatorNeverRan: 'Hindi pa tumakbo',
      pause: 'I-pause',
      resume: 'Ituloy',
      runNow: 'Patakbuhin ngayon',
      memoryData: 'Data ng memory',
      memoryDataDesc: 'Mga built-in na memory file na ipinapasok sa bawat session',
      memoryProvider: name => `Aktibong provider: ${name}`,
      builtinMemory: 'Nakapaloob',
      memoryFile: 'Memory ng agent (MEMORY.md)',
      userFile: 'Profile ng user (USER.md)',
      bytes: size => size,
      empty: 'walang laman',
      resetMemory: 'I-reset ang memory',
      resetUser: 'I-reset ang profile',
      resetAll: 'I-reset pareho',
      resetConfirm: target => `Burahin ang ${target}? Hindi na ito maibabalik.`,
      resetDone: files => `Nabura ang ${files}.`,
      resetFailed: 'Nabigo ang pag-reset ng memory',
      actionStarted: name => `Nagsimula ang ${name} - sinusundan ang log...`,
      actionFailed: name => `Nabigong magsimula ang ${name}`,
      running: 'Tumatakbo...',
      viewLog: 'Log ng aksyon'
    }
  },
  webhooks: {
    fieldDescription: 'Paglalarawan',
    fieldDescriptionPlaceholder: 'Ano ang ginagawa ng webhook na ito (opsyonal)',
    fieldEvents: 'Mga kaganapan',
    fieldEventsPlaceholder: 'paghiwalayin ng kuwit, iwanang walang laman para sa lahat',
    fieldSkills: 'Mga kasanayan',
    fieldSkillsPlaceholder: 'mga pangalan ng kasanayan na pinaghihiwalay ng kuwit (opsyonal)',
    fieldDeliver: 'Ipadala sa',
    fieldDeliverOnly: 'Ipadala lamang ang payload',
    fieldPrompt: 'Pahiwatig',
    fieldPromptPlaceholder: 'Mga tagubilin para sa agent kapag nag-trigger ang webhook na ito (opsyonal)',
    nameRequired: 'Kailangan ang pangalan',
    create: 'Gumawa',
    creating: 'Gumagawa...',
    created: 'Nagawa',
    copy: 'Kopyahin',
    deliverOptions: {
      log: 'Talaan',
      github_comment: 'Komento sa GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Email'
    },
    search: 'Maghanap ng webhook...',
    loading: 'Nilo-load ang mga webhook...',
    loadFailed: 'Nabigong ma-load ang mga webhook',
    subscriptions: (count: number) => `Mga subscription (${count})`,
    hint: 'Ang mga pagbabago sa subscription ay hot-reload kapag tumatakbo na ang receiver. Tinatanggihan ng mga naka-disable na subscription ang papasok na event.',
    empty: 'Wala pang subscription sa webhook.',
    disabledTitle: 'Naka-disable ang webhook receiver',
    disabledBody:
      'Ang mga webhook ay sariling platform ng gateway. I-enable ang mga ito dito para tumanggap ng papasok na HTTP event; kailangan lang ng chat channel kapag nagdadala ang subscription sa Telegram, Discord, Slack o ibang channel.',
    enable: 'I-enable ang mga webhook',
    enabling: 'Ini-enable...',
    enabled: (name: string) => `Naka-enable: "${name}"`,
    disabled: (name: string) => `Naka-disable: "${name}"`,
    enableRow: 'I-enable',
    disableRow: 'I-disable',
    delete: 'Burahin',
    deleting: 'Binubura...',
    deleted: 'Nabura ang webhook',
    deleteTitle: 'Burahin ang webhook',
    deleteDescPrefix: 'Permanenteng aalisin nito ang ',
    deleteDescSuffix: '. Hindi na ito maibabalik.',
    deleteFailed: (name: string) => `Nabigong burahin ang "${name}"`,
    toggleFailed: (name: string) => `Nabigong i-update ang "${name}"`,
    newSubscription: 'Bagong subscription',
    restarting: 'Nagre-restart ang gateway...',
    restartNeeded:
      'Naka-enable ang mga webhook, pero kailangan pa ring i-restart ang gateway bago maging online ang receiver.',
    restartGateway: 'I-restart ang gateway',
    restartingGateway: 'Nagre-restart...',
    restartFailed: (detail: string) => `Nabigo ang pag-restart ng gateway${detail}`,
    enabledRestarting: 'Naka-enable ang mga webhook; nagre-restart ang gateway...',
    all: '(lahat)',
    deliverOnly: 'deliver lang',
    createdTitle: 'Nagawa ang subscription',
    createdSecretHint: 'Kopyahin agad ang secret - isang beses lang ito ipinapakita.',
    webhookUrl: 'URL ng Webhook',
    secretOnce: 'Secret (isang beses lang ipapakita)',
    done: 'Tapos',
    fieldName: 'Pangalan',
    fieldNamePlaceholder: 'hal. github-push',
    createFailed: (detail: string) => `Nabigong gumawa: ${detail}`
  },
  profiles: {
    close: 'Isara ang mga profile',
    nameHint: 'Mga maliit na titik, digit, hyphen, at underscore. Dapat magsimula sa titik o digit.',
    title: 'Mga profile',
    search: 'Maghanap ng mga profile...',
    loading: 'Naglo-load ng mga profile...',
    newProfile: 'Bagong profile',
    allProfiles: 'Lahat ng profile',
    showAllProfiles: 'Ipakita ang lahat ng profile',
    manageProfiles: 'Pamahalaan ang mga profile…',
    color: 'Kulay…',
    autoColor: 'Awtomatiko',
    noProfiles: 'Wala pang profile.',
    selectPrompt: 'Pumili ng profile para makita ang mga detalye nito.',
    refresh: 'I-refresh ang mga profile',
    refreshing: 'Nagre-refresh ng mga profile',
    default: 'paunang',
    defaultBadge: 'Paunang',
    rename: 'Palitan ang pangalan',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Lumipat sa ${name}`,
    actionsFor: name => `Mga aksyon para sa ${name}`,
    colorFor: name => `Kulay para sa ${name}`,
    setColor: color => `Itakda ang kulay ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'kapaligiran',
    renameMenu: 'Palitan ang pangalan...',
    editSoul: 'I-edit ang SOUL.md...',
    copySetup: 'Kopyahin ang setup',
    copying: 'Kinokopya...',
    modelLabel: 'Modelo',
    skillsLabel: 'Mga skill',
    notSet: 'Hindi nakatakda',
    soulDesc: 'Ang system prompt at mga tagubilin sa persona na naka-bake sa profile na ito.',
    soulOptional: 'opsyonal',
    soulPlaceholder: mode => `Ang system prompt / persona para sa profile na ito.
Iwanang blangko para panatilihin ang default na ${mode}.`,
    soulPlaceholderCloned: 'na-clone',
    soulPlaceholderEmpty: 'walang laman',
    unsavedChanges: 'May hindi pa naka-save na pagbabago',
    loadingSoul: 'Nilo-load ang SOUL.md...',
    emptySoul: 'Walang laman ang SOUL.md - simulan ang pagsulat ng persona...',
    saving: 'Sine-save...',
    saveSoul: 'I-save ang SOUL.md',
    deleteTitle: 'Burahin ang profile?',
    deleteDescPrefix: 'Buburahin nito ang ',
    deleteDescMid: ' at aalisin ang direktoryo nitong ',
    deleteDescSuffix: '. Hindi na ito maibabalik.',
    deleting: 'Binubura...',
    createDesc: 'Ang mga profile ay magkakahiwalay na OpenAmer environment: sariling config, skill at SOUL.md.',
    nameLabel: 'Pangalan',
    cloneFrom: 'I-clone mula sa',
    cloneFromNone: 'Wala (blangko)',
    cloneFromDesc: 'Kinokopya ang config, skill at SOUL.md mula sa piniling source profile.',
    cloneFromDefault: 'I-clone mula sa default',
    cloneFromDefaultDesc: 'Kopyahin ang config, skill at SOUL.md mula sa default profile mo.',
    invalidName: hint => `Hindi valid ang pangalan. ${hint}`,
    nameRequired: 'Kailangan ng pangalan.',
    creating: 'Ginagawa...',
    createAction: 'Gumawa ng profile',
    renameTitle: 'Palitan ang pangalan ng profile',
    renameDescPrefix: 'Ina-update ng pagpapalit ng pangalan ang direktoryo ng profile at anumang wrapper script sa ',
    renameDescSuffix: '.',
    newNameLabel: 'Bagong pangalan',
    renaming: 'Pinapalitan ang pangalan...',
    created: 'Nagawa ang profile',
    renamed: 'Napalitan ang pangalan ng profile',
    deleted: 'Nabura ang profile',
    setupCopied: 'Nakopya ang setup command',
    soulSaved: 'Na-save ang SOUL.md',
    failedLoad: 'Nabigong ma-load ang mga profile',
    failedDelete: 'Nabigong burahin ang profile',
    failedCopy: 'Nabigong kopyahin ang setup command',
    failedLoadSoul: 'Nabigong ma-load ang SOUL.md',
    failedSaveSoul: 'Nabigong i-save ang SOUL.md',
    failedCreate: 'Nabigong gumawa ng profile',
    failedRename: 'Nabigong palitan ang pangalan ng profile'
  },
  statusStack: {
    coding: {
      clean: 'Linisin',
      review: 'Suriin',
      close: 'Isara',
      openChanges: 'Buksan ang mga Pagbabago',
      openFile: 'Buksan ang File',
      stage: 'I-stage',
      unstage: 'I-unstage',
      stageAll: 'I-stage lahat',
      viewAsTree: 'Tingnan bilang tree',
      viewAsList: 'Tingnan bilang listahan',
      revert: 'Ibalik',
      revertAll: 'Ibalik lahat',
      revertConfirm:
        'Itapon ang mga pagbabago sa file na ito at ibalik ito sa na-commit na state? Hindi na ito maibabalik.',
      revertAllConfirm:
        'Itapon ang lahat ng pagbabago at ibalik ang mga file sa na-commit na state? Hindi na ito maibabalik.',
      staged: 'Naka-stage',
      noChanges: 'Walang pagbabago',
      notRepo: 'Hindi isang git repository',
      noDiff: 'Walang diff na maipapakita',
      scopeUncommitted: 'Hindi pa na-commit',
      scopeBranch: 'Sangay',
      scopeLastTurn: 'Huling turn',
      commit: 'I-commit',
      commitAndPush: 'I-commit at I-push',
      commitPlaceholder: 'Mensahe (⌘↵ para i-commit)',
      generateCommitMessage: 'Bumuo ng commit message',
      stopGenerating: 'Itigil ang pagbuo',
      createPr: 'Gumawa ng PR',
      openPr: 'Buksan ang PR',
      ghMissing: 'I-install ang GitHub CLI (gh) at mag-sign in para makapagbukas ng mga PR',
      agentShip: 'Hilingin sa OpenAmer na buksan ang PR',
      agentShipPrompt:
        'Suriin ang kasalukuyang mga pagbabago, i-commit ang mga ito gamit ang malinaw na conventional-commit message, i-push ang sangay, at magbukas ng pull request.',
      newBranch: 'Bagong sangay',
      worktrees: 'Mga worktree',
      title: 'Puno ng trabaho',
      noBranch: 'Walang branch',
      detached: 'nakahiwalay',
      changed: count => `${count} nagbago`,
      ahead: count => `${count} sa unahan`,
      behind: count => `${count} sa likod`,
      branchOffFrom: base => `Bagong branch mula sa ${base}`,
      switchTo: branch => `Lumipat sa ${branch}`,
      switchFailed: branch => `Hindi makalipat sa ${branch}`
    },
    agents: 'Mga agent',
    background: count => `${count} background`,
    subagents: count => `${count} subagent${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Mga gawain ${done}/${total}`,
    running: 'Tumatakbo',
    stop: 'Ihinto',
    dismiss: 'I-dismiss',
    exit: code => `lumabas ${code}`
  },
  updates: {
    stages: {
      idle: 'Naghahanda…',
      prepare: 'Naghahanda…',
      fetch: 'Dina-download…',
      pull: 'Malapit na…',
      pydeps: 'Tinatapos…',
      update: 'Ina-update ang OpenAmer…',
      rebuild: 'Muling binubuo ang desktop app…',
      restart: 'Nagre-restart ng OpenAmer...',
      done: 'Tapos ang update',
      manual: 'Mag-update mula sa terminal mo',
      guiSkew: 'I-update ang desktop app',
      error: 'Naka-pause ang update'
    },
    checking: 'Naghahanap ng update...',
    checkFailedTitle: 'Hindi nasuri ang mga update',
    tryAgain: 'Subukan muli',
    notAvailableTitle: 'Walang available na update',
    unsupportedMessage: 'Hindi kayang i-update ng bersyong ito ng OpenAmer ang sarili nito mula sa loob ng app.',
    connectionRetry: 'Tingnan ang koneksyon mo at subukan muli.',
    latestBody: 'Nasa pinakabagong bersyon ka na.',
    latestBodyBackend: 'Nasa pinakabagong bersyon na ang backend.',
    allSetTitle: 'Ayos na ang lahat',
    availableTitle: 'May bagong update',
    availableBody: 'Handa nang i-install ang bagong bersyon ng OpenAmer.',
    availableTitleBackend: 'May update sa backend',
    availableBodyBackend: 'Handa nang i-install ang mas bagong bersyon ng nakakonektang OpenAmer backend.',
    availableBodyNoChangelog: 'Handa na ang mas bagong bersyon. Walang release notes para sa ganitong uri ng install.',
    updateNow: 'I-update ngayon',
    maybeLater: 'Mamaya na',
    moreChanges: count => `+ ${count} pang pagbabago${count === 1 ? '' : 's'} ang kasama.`,
    manualTitle: 'Mag-update mula sa terminal mo',
    manualBody:
      'Nag-install ka ng OpenAmer mula sa command line, kaya doon din tumatakbo ang mga update. I-paste ito sa terminal mo:',
    manualPickedUp: 'Gagamitin ng OpenAmer ang bagong bersyon sa susunod na paglunsad mo.',
    guiSkewTitle: 'I-update ang desktop app',
    guiSkewBody:
      'Na-update ang backend, pero hindi nagbago ang desktop app package na ito. I-update o i-install muli ang OpenAmer desktop app (ang AppImage / .deb / .rpm mo) para magtugma.',
    copy: 'Kopyahin',
    copied: 'Nakopya',
    done: 'Tapos',
    applyingBody:
      'Kukunin ng OpenAmer updater ang kontrol sa sarili nitong window at awtomatikong bubuksan muli ang OpenAmer kapag tapos na. Huwag mong buksan muli ang OpenAmer habang nag-a-update.',
    applyingBodyBackend:
      'Inilalapat ng remote backend ang update at magre-restart ito. Awtomatikong makakonekta muli ang OpenAmer kapag bumalik na ito.',
    applyingClose:
      'Magsasara ang window na ito habang tumatakbo ang update, pagkatapos ay awtomatikong bubukas muli ang OpenAmer.',
    errorTitle: 'Hindi natapos ang update',
    errorBody: 'Huwag mag-alala - walang nawala. Maaari mong subukan muli ngayon.',
    notNow: 'Hindi ngayon',
    applyStatus: {
      preparing: 'Ina-update ang backend...',
      pulling: 'Nag-a-update ang backend...',
      restarting: 'Nagre-restart ang backend para i-load ang update...',
      notAvailable: 'Walang update para sa backend na ito.',
      failed: 'Nabigo ang update ng backend.',
      noReturn: 'Hindi bumalik online ang backend. Maaaring hindi natapos ang update - tingnan ang backend host.'
    },
    appErrors: {
      updateLocked:
        'Inabort ang update: may ibang OpenAmer window o terminal na tumatakbo ang openamer at hawak ang install na ito. Isara ito at subukan muli.',
      updateFailed: 'Hindi natapos ang update. Huwag mag-alala - walang nawala. Maaari mong subukan muli ngayon.'
    }
  },
  composer: {
    thinking: 'Nag-iisip',
    muted: 'Naka-mute',
    listening: 'Nakikinig',
    muteMic: 'I-mute ang mikropono',
    unmuteMic: 'I-unmute ang mikropono',
    stopListening: 'Itigil ang pakikinig at ipadala',
    stopShort: 'Itigil',
    endConversation: 'Tapusin ang pakikipag-usap sa boses',
    endShort: 'Tapusin',
    stopDictation: 'Itigil ang pagdidikta',
    transcribingDictation: 'Tinitranscribe ang dikta',
    voiceDictation: 'Diktang boses',
    speakReplies: 'Basahin nang malakas ang mga tugon',
    stopSpeakingReplies: 'Itigil ang pagbasa nang malakas sa mga tugon',
    lookupLoading: 'Naghahanap…',
    lookupNoMatches: 'Walang tugma.',
    lookupTry: 'Subukan',
    lookupOr: 'o',
    commonCommands: 'Mga karaniwang utos',
    hotkeys: 'Mga hotkey',
    helpFooter: 'binubuksan ang buong panel · isinasara ng backspace',
    commandDescs: {
      '/help': 'buong listahan ng mga utos + hotkey',
      '/clear': 'magsimula ng bagong session',
      '/resume': 'ipagpatuloy ang dating session',
      '/details': 'kontrolin ang antas ng detalye ng transcript',
      '/copy': 'kopyahin ang seleksyon o huling mensahe ng assistant',
      '/quit': 'lumabas sa OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'sumangguni sa mga file, folder, URL, git',
      'composer.slash': 'paleta ng slash command',
      'composer.help': 'mabilisang tulong na ito (i-delete para isara)',
      'composer.sendNewline': 'ipadala · Shift+Enter para sa bagong linya',
      'composer.sendQueued': 'ipadala ang susunod na naka-queue na turn',
      'keybinds.openPanel': 'lahat ng keyboard shortcut',
      'composer.cancel': 'isara ang popover · kanselahin ang pag-run',
      'composer.history': 'i-cycle ang popover / kasaysayan'
    },
    attachUrlTitle: 'Mag-attach ng URL',
    attachUrlDesc: 'Kukunin ng OpenAmer ang pahina at isasama ito bilang konteksto para sa turn na ito.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Isama ang buong URL, hal.',
    attach: 'I-attach',
    message: 'Mensahe',
    placeholderStarting: 'Sinisimulan ang OpenAmer...',
    placeholderReconnecting: 'Nagre-reconnect sa OpenAmer…',
    placeholderFollowUp: 'Magpadala ng follow-up',
    startVoice: 'Simulan ang pag-uusap sa voice',
    wakingProfile: profile => `Ginising ang ${profile}...`,
    newSessionPlaceholders: [
      'Ano ang gagawin natin?',
      'Bigyan ng gawain ang OpenAmer',
      'Ano ang nasa isip mo?',
      'Ilarawan ang kailangan mo',
      'Ano ang aasikasuhin natin?',
      'Magtanong ng kahit ano',
      'Magsimula sa isang layunin'
    ],
    followUpPlaceholders: [
      'Magpadala ng follow-up',
      'Magdagdag ng konteksto',
      'Pagsamahin ang request',
      'Ano ang susunod?',
      'Ituloy lang',
      'Itulak pa nang kaunti',
      'I-adjust o ituloy'
    ],
    queueMessage: 'I-queue ang mensahe',
    steer: 'Gabayan ang kasalukuyang run',
    stop: 'Ihinto',
    send: 'Ipadala',
    speaking: 'Nagsasalita',
    transcribing: 'Nagta-transcribe',
    queued: count => `${count} naka-queue`,
    queuedPaused: count => `${count} naka-queue - naka-pause`,
    attachmentOnly: 'Turn na may attachment lang',
    emptyTurn: 'Walang laman na turn',
    attachments: count => `${count} kalakip${count === 1 ? '' : 's'}`,
    editingInComposer: 'Ini-edit sa composer',
    editingQueuedInComposer: 'Ini-edit sa composer ang naka-queue na turn',
    queueEdit: 'I-edit',
    queueSendNext: 'Susunod',
    queueSend: 'Ipadala',
    queueDelete: 'Burahin',
    queueResume: 'Ituloy',
    queueResumeTip: 'Naka-pause dahil sa Stop - ituloy ang pagpapadala ng mga naka-queue na turn',
    queueStuckTitle: 'Hindi naipadala ang naka-queue na mensahe',
    queueStuckBody:
      'Paulit-ulit na nabigong maipadala ang isang naka-queue na turn. Nasa queue pa rin ito - subukang ipadala muli.',
    previewUnavailable: 'Walang preview',
    previewLabel: label => `I-preview ang ${label}`,
    couldNotPreview: label => `Hindi na-preview ang ${label}`,
    removeAttachment: label => `Alisin ang ${label}`,
    dictating: 'Nagdidikta',
    preparingAudio: 'Inihahanda ang audio',
    speakingResponse: 'Binabasa ang sagot',
    readingAloud: 'Binabasa nang malakas',
    themeSuggestions: 'Mga suhestiyon sa theme ng desktop',
    noMatchingThemes: 'Walang tugmang theme.',
    themeTryPre: 'Subukan ang ',
    themeTryPost: '.',
    attachLabel: 'Mag-attach',
    files: 'Mga file...',
    folder: 'Folder...',
    images: 'Mga larawan...',
    pasteImage: 'I-paste ang larawan',
    url: 'URL...',
    promptSnippets: 'Mga prompt snippet...',
    tipPre: 'Tip: i-type ang ',
    tipPost: ' para mag-refer ng file sa loob ng text.',
    snippetsTitle: 'Mga prompt snippet',
    snippetsDesc: 'Pumili ng panimulang prompt na ilalagay sa composer.',
    dropFiles: 'I-drop ang mga file para i-attach',
    dropSession: 'I-drop para i-link ang chat na ito',
    snippets: {
      codeReview: {
        label: 'Pagsusuri ng code',
        description: 'Suriin ang kasalukuyang pagbabago para sa regression, nalaktawang edge case at kulang na test.',
        text: 'Pakisuri ito para sa bug, regression at kulang na test.'
      },
      implementationPlan: {
        label: 'Plano sa implementasyon',
        description: 'Magbalangkas ng paraan bago galawin ang code para manatiling focus ang diff.',
        text: 'Pakigawa ng maikling plano sa implementasyon bago baguhin ang code.'
      },
      explainThis: {
        label: 'Ipaliwanag ito',
        description: 'Ipaliwanag kung paano gumagana ang piniling code at ituro ang mahahalagang file.',
        text: 'Pakipaliwanag kung paano ito gumagana at ituro sa akin ang mahahalagang file.'
      }
    },
    promptLab: {
      title: 'Lab ng prompt',
      description: 'Maghanap, mag-browse ayon sa paksa, o i-save ang sarili mong mga prompt.',
      searchPlaceholder: 'Maghanap ng prompt',
      saved: 'Mga naka-save na prompt',
      savedEmpty: 'Wala pang naka-save na prompt',
      topicsTitle: 'Mga paksa',
      showLess: 'Ipakita ang mas kaunti',
      showMore: 'Ipakita ang higit pa',
      filterAll: 'Lahat',
      filterCore: 'OpenAmer',
      filterOwn: 'Akin',
      empty: 'Walang tumutugmang prompt',
      emptyHint: 'Pumili ng ibang paksa o i-clear ang paghahanap.',
      newPrompt: 'Bagong prompt',
      newPromptTitle: 'Pamagat',
      newPromptBody: 'Teksto ng prompt na may [mga placeholder]',
      savePrompt: 'I-save ang prompt',
      cancelPrompt: 'Kanselahin',
      bookmark: 'I-bookmark ang prompt',
      unsavePrompt: 'Alisin ang bookmark',
      removePrompt: 'Burahin ang prompt',
      suggestedByCore: 'Iminungkahi ng OpenAmer',
      createdByYou: 'Ginawa mo',
      insertHint: 'Ang pag-click sa isang prompt ay naglalagay nito sa composer',
      topics: {
        analyze: 'Suriin',
        ask: 'Magtanong',
        assist: 'Tumulong',
        followUp: 'Sundan',
        code: 'Kodiguhin',
        create: 'Gumawa',
        edit: 'Baguhin',
        learn: 'Matuto',
        optimize: 'I-optimisa',
        personalize: 'I-personalisa',
        prepare: 'Maghanda',
        troubleshoot: 'Suriin ang problema'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Ihambing ang pagsusuring tinutulungan ng AI sa manwal na pagsusuri para sa [purpose]: kalakasan, hindi nakikitang puwang, at aling paraan ang nananalo sa aling kaso.',
          title: 'Ihambing ang AI sa manwal na pagsusuri'
        },
        'compare-options': {
          body: 'Ilista ang mga kalamangan at kahinaan ng [Option A] at [Option B] para sa [project] gamit ang parehong pamantayan, pagkatapos ay magrekomenda ng isa kasama ang dahilan.',
          title: 'Timbangin ang mga opsyon A at B'
        },
        'compare-history': {
          body: 'Ihambing ang pagganap ng [projects or approaches] sa [time range] at kunin ang mga aral na naaangkop pa rin.',
          title: 'Ihambing ang nakaraang pagganap'
        },
        'summarize-differences': {
          body: 'Ibuod ang mga pangunahing pagkakaiba ng [tool 1] at [tool 2] para sa [use case] sa isang talahanayan: kakayahan, gastos, pagsisikap, panganib.',
          title: 'Ibuod ang mga pagkakaiba ng tool'
        },
        'root-cause': {
          body: 'Suriin ang [symptom] at ihiwalay ang tunay na dahilan mula sa pangalawang epekto. Para sa bawat palagay, pangalanan ang pagsusuring magpapabulaan dito.',
          title: 'Ihiwalay ang sanhi sa sintomas'
        },
        'measure-claim': {
          body: 'Ang pahayag ko ay [claim]. Tukuyin ang eksaktong pagsukat na magpapatunay o magpapabulaan nito, pagkatapos ay patakbuhin ito at iulat ang numero.',
          title: 'Gawing pagsukat ang isang pahayag'
        },
        'clarify-scope': {
          body: 'Bago mo ipatupad ang [task], itanong sa akin ang limang tanong na ang mga sagot ang pinakamalaki ang maidudulot na pagbabago sa disenyo.',
          title: 'Linawin bago bumuo'
        },
        'challenge-assumptions': {
          body: 'Ilista ang lahat ng pagpapalagay na ginagawa ng planong ito tungkol sa [area]. Markahan kung alin ang beripikado at alin ang hula.',
          title: 'Ilahad ang mga nakatagong pagpapalagay'
        },
        'whats-missing': {
          body: 'Ano ang kulang dito para masabing tapos na ang [goal]? Ilahad nang hiwalay ang mga puwang sa ebidensya, pagsubok, dokumentasyon at paghawak ng error.',
          title: 'Ano pa ang kulang'
        },
        'decision-record': {
          body: 'Magsulat ng maikling talaan ng pasya para sa [decision]: konteksto, mga opsyon na isinaalang-alang, pinili, mga kahihinatnan, at ano ang magpapabaligtad nito.',
          title: 'Magsulat ng talaan ng pasya'
        },
        'second-opinion': {
          body: 'Kumilos bilang mapanuring tagasuri ng [plan or code]. Saan mo hihulaang unang bibigay ito, at ano ang pinakamurang pananggalang doon?',
          title: 'Kumuha ng pangalawang opinyon'
        },
        'plan-my-day': {
          body: 'Pagsunod-sunurin ang bukas na trabaho sa proyektong ito ayon sa epekto at piliin ang tatlong dapat kong gawin ngayon, kasama ang dahilan para sa bawat isa.',
          title: 'Iplano ang araw ko'
        },
        'summarize-thread': {
          body: 'Ibuod ang usapang ito: mga pasyang ginawa, bukas na tanong, at ano ang susunod na mangyayari. Panatilihin ito sa wala pang 150 salita.',
          title: 'Ibuod ang thread na ito'
        },
        'draft-reply': {
          body: 'Gumawa ng draft ng sagot sa [message] sa aking boses: maikli, makatotohanan, walang palamuti. Sabihin ang isang bagay na kailangan ko pa mula sa kanila.',
          title: 'Gumawa ng draft ng sagot'
        },
        checklist: {
          body: 'Gawing nakaayos na tseklist ang [goal] na may hakbang sa pagberipika para sa bawat item, para walang maisasabing tapos nang walang ebidensya.',
          title: 'Gawing tseklist ito'
        },
        'meeting-notes': {
          body: 'Gawing mga gawain na may may-ari at susunod na hakbang ang mga tala na ito, pagkatapos ilista ang hindi pa napagpapasyahan.',
          title: 'Mga tala tungo sa gawain'
        },
        'resume-work': {
          body: 'Basahin ang kasalukuyang estado ng proyektong ito at sabihin nang eksakto kung saan kami tumigil, ano ang beripikado, at ang nag-iisang susunod na hakbang.',
          title: 'Ipagpatuloy kung saan kami tumigil'
        },
        'find-open-todos': {
          body: 'Hanapin sa proyektong ito ang TODO, FIXME at mga kalahating tapos na code path, pagkatapos i-rank ang mga ito ayon sa panganib kung pabayaan.',
          title: 'Hanapin ang mga bukas na dulo'
        },
        'recap-session': {
          body: 'Ibuod ang huling session sa [topic]: ano ang nagbago sa disk, ano ang sinabi lamang, at ano pa ang nangangailangan ng patunay.',
          title: 'Ibuod ang huling session'
        },
        'catch-up-changes': {
          body: 'Ipakita sa akin ang nagbago sa repo na ito mula noong [date or commit] at ihiwalay ang mga pagbabago sa pag-uugali mula sa refactor at formatting.',
          title: 'Catch up sa mga pagbabago'
        },
        'restore-context': {
          body: 'Rebuild ang aking konteksto para sa [task] mula sa repo at mga tala: ano ang ginagawa nito, paano ito sinusuri, at saan ito karaniwang nagkabigo.',
          title: 'Ibalik ang aking konteksto'
        },
        'code-review': {
          body: 'Suriin ang kasalukuyang pagbabago para sa mga regression, nawawalang edge case, at kulang na pagsubok. Iulat ang mga natuklasan ayon sa kalubhaan, kasama ang file at linya.',
          title: 'Pagsusuri ng code'
        },
        'implementation-plan': {
          body: 'Sulat ng maikling plano ng implementasyon bago pumutol ng code: mga file, pagkakasunod ng mga pagbabago, mga panganib, at paano sinusuri ang bawat hakbang.',
          title: 'Plano ng implementasyon'
        },
        'explain-this': {
          body: 'Paliwanag kung paano ito gumagana at ituro ako sa mga pangunahing file: entry point, daloy ng data, at ang hindi halata na bahagi.',
          title: 'Paliwanag ang code na ito'
        },
        'write-tests': {
          body: 'Sulat ang mga pagsubok na kulang sa pagbabagong ito, kasama ang isa na nagpapaligo bago ang ayos. Patakbuhin ang mga ito at ipakita ang output.',
          title: 'Sulat ang mga nawawalang pagsubok'
        },
        'find-bug': {
          body: 'Hanapin kung bakit nangyayari ang [symptom]. Bumuo ng isang hipotesis sa isang beses, patunayan o patayin ito sa pamamagitan ng sukat, at saka lamang baguhin ang code.',
          title: 'Hanapin ang bug'
        },
        'tighten-diff': {
          body: 'Bawasan ang pagbabagong ito sa pinakamalaking diff na lutasin ang problema. Ilista ang mga iaalala mo at bakit.',
          title: 'Dahilan maliit ang diff'
        },
        'scaffold-feature': {
          body: 'Scaffold ng [feature] mula hanggang dulo: modelo ng data, entry point, pagsubok at docs. Pangalanan ang bawat file na gagawin mo.',
          title: 'Scaffold ng isang feature'
        },
        'write-readme': {
          body: 'Sulat ang README para sa proyektong ito: ano ang ginagawa nito, paano ito tatakbuhin, paano masusuri kung gumagana ito, at ang mga kilalang limitasyon.',
          title: 'Sulat ang README'
        },
        'api-endpoint': {
          body: 'Magdagdag ng endpoint para sa [resource]: ruta, pagpapatunay, mga sitwasyon ng error at isang pagsubok bawat sitwasyon. Sundan ang mga umiiral na pattern.',
          title: 'Magdagdag ng endpoint'
        },
        'ui-component': {
          body: 'Gumawa ng [component] gamit ang mga umiiral na primitibo: mga estado para sa loading, walang laman, error at puno, at access gamit ang keyboard.',
          title: 'Gumawa ng UI component'
        },
        'sample-data': {
          body: 'Gumawa ng makatotohanang sample data para sa [entity]: 20 row na naglalantad sa mga edge case na dapat tiyakin ng UI.',
          title: 'Gumawa ng sample data'
        },
        'rename-across': {
          body: 'Palitan ang pangalan ng [old name] sa [new name] sa lahat ng lugar na ginagamit ito, kasama ang mga test, dokumento, at config. Ipakita ang listahan bago mag-edit.',
          title: 'Palitan ang pangalan sa buong codebase'
        },
        'extract-function': {
          body: 'Ilabas ang [block] sa isang function na may pangalan at may test. Panatilih ang parehong pag-uugali at ipaliwanag kung bakit angkop ang pangalan.',
          title: 'Ilabas ang isang function'
        },
        'migrate-api': {
          body: 'Ilipat ang [call site] sa [new API]. Ilista ang lahat ng pagkakaiba sa pag-uugali at saklawin ang bawat isa sa isang test.',
          title: 'Ilipat sa bagong API'
        },
        'update-deps': {
          body: 'I-update ang [dependency] sa pinakabagong compatible na bersyon, patakbuhin ang mga pagsusuri, at iulat ang nasira kasama ang diff na naging ayos.',
          title: 'I-update ang mga dependency'
        },
        'format-pass': {
          body: 'Patakbuhin ang formatter sa [path] bilang hiwalay na commit para mabasa ang susunod na tunay na pagbabago. Ipakita na ang diff ay formatting lamang.',
          title: 'Formatter lamang na pass'
        },
        'tour-codebase': {
          body: 'Bigyan ako ng paglalakbay sa pagbasa ng codebase na ito: ang limang file na pinakamahusay na nagpapaliwanag dito, sa tamang pagkakasunod, at isang pangungusap bawat isa.',
          title: 'Maglakbay sa codebase'
        },
        'teach-concept': {
          body: 'Ituro sa akin ang [concept] mula sa alam ko na tungkol sa [related thing], kasama ang isang halimbawang naisagawa at isang bitag.',
          title: 'Ituro sa akin ang konsepto'
        },
        'trace-dataflow': {
          body: 'Sundan ang [value] mula sa pagpasok nito sa sistema hanggang sa pagtatago at pagpapakita nito. Bilangin ang bawat yugto ayon sa file at function.',
          title: 'Sundan ang daloy ng datos'
        },
        'quiz-me': {
          body: 'Bigyan ako ng pagsusulit sa [topic] na may limang tanong na lalong unti nang mahirap, pagkatapos ay ipaliwanag ang mga hindi ko naibigay.',
          title: 'Bigyan ako ng pagsusulit'
        },
        'reading-list': {
          body: 'Bigyan ako ng maikling listahan ng babasahin sa [topic]: muna ang mga primary source, at sa bawat isa kung ano ang sinasagot nito at kung ano ang hindi.',
          title: 'Pumili ng listahan ng babasahin'
        },
        'profile-hotpath': {
          body: "I-profile ang [path or function] at banggitin ang tatlong pinakamataas na gastos kasama ang mga numero. Huwag baguhin ang anuman hangga't hindi pa na-uulit ang sukat.",
          title: 'I-profile ang hot path'
        },
        'reduce-tokens': {
          body: 'Bawasan ng half ang gastos na token ng [prompt or request] nang hindi nawawala ang mga bahagi na nagbabago ng sagot. Ipakita ang bago at pagkatapos.',
          title: 'Bawasan ang gastos na token'
        },
        'cache-plan': {
          body: 'Disenyoin ang cache para sa [call]: key, invalidation, panganib ng pagiging luma, at ang test na nangangibaduhan na hindi maaaring may baseng pagbasa.',
          title: 'Magdagdag ng cache'
        },
        'query-tuning': {
          body: 'Gawing mas mabilis ang [query] at ipakita ang plano bago at pagkatapos. Kung hindi magbabago ang plano, sabihin ito at tumigil.',
          title: 'Ayusin ang query'
        },
        'bundle-size': {
          body: 'Paliwanag kung ano ang nagpaki-grow ng [bundle] ng [size] at alisin ito nang hindi binabago ang paggana. Ipakita ang pagkakaiba ng laki.',
          title: 'Bawasan ang bundle'
        },
        'set-tone': {
          body: 'Mula ngayon, sumagot sa [tone, e.g. blunt and short]. Panatilihin sa Ingles ang code at commits.',
          title: 'Itakda ang tono'
        },
        'set-format': {
          body: 'Sagotin muna ang resulta, pagkatapos ay hindi hihigit sa tatlong linya ng suporta. Walang paunang salita, walang buod sa dulo.',
          title: 'Itakda ang format ng sagot'
        },
        'define-boundaries': {
          body: 'Tandaan ang mga patakaran na ito para sa proyektong ito: laging [do this], kailanman [do that]. Isagawa ang mga ito nang hindi nagtatanong muli.',
          title: 'Tukoyin ang dapat at hindi dapat'
        },
        'remember-context': {
          body: 'Itabi ito bilang matibay na konteksto: [fact]. Gamitin sa mga susunod na session nang hindi nagtatanong.',
          title: 'Tandaan ang kontekstong ito'
        },
        'explain-my-style': {
          body: 'Basahin ang huling mga mensahe ko at ilarawan ang aking paraan ng paggawa sa limang puntos, pagkatapos ay sabihin mo kung ano ang dapat mong baguhin upang umaangkop ito.',
          title: 'Basahin ang aking estilo'
        },
        'release-checklist': {
          body: 'Isulat ang checklist ng paglabas para sa [version]: ano ang naberipika, ano ang ipinapadala, ano ang ipinapahayag, at ang trigger ng rollback.',
          title: 'Checklist ng paglabas'
        },
        'migration-plan': {
          body: 'Isulat ang plano ng migrasyon para sa [change]: pagkakasunod ng mga hakbang, ano ang ligtas na tumatakbo nang dalawang beses, at paano beripikahin ang bawat yugto.',
          title: 'Plano ng migrasyon'
        },
        'test-plan': {
          body: 'Isulat ang plano ng pagsubok para sa [feature]: ang mga kaso na mahalaga, isang test bawat isa, at alin ang isusulat mo muna.',
          title: 'Plano ng pagsubok'
        },
        'risk-register': {
          body: 'Listahan ang mga panganib ng [plan] kasama ang tsansa, ang epekto, at ang pinakamabuting maagang tanda para sa bawat isa.',
          title: 'Talaan ng panganib'
        },
        'rollback-plan': {
          body: 'Isulat ang plano ng rollback para sa [change]: eksaktong mga hakbang pabalik, anong datos ang dapat pangalagaan, at paano ipapakita na gumana ang rollback.',
          title: 'Plano ng rollback'
        },
        'debug-repro': {
          body: 'Gumawa ng pinakamaliit na reproduction ng [bug] at ipakita na bumabagsak ito. Walang fix bago maging maaasahan ang repro.',
          title: 'Gumawa ng reproduction'
        },
        'read-stacktrace': {
          body: 'Basahin ang stack trace na ito, pangalanan ang unang frame na atin, at sabihin kung anong estado ng code sa puntong iyon.',
          title: 'Basahin ang stack trace'
        },
        'flaky-test': {
          body: 'Alamin kung bakit pabagu-bago ang [test]: timing ba, shared state, o environment? Iulat ang ebidensya, pagkatapos ayusin ang sanhi.',
          title: 'Pigilin ang pabagu-bagong test'
        },
        'env-diff': {
          body: 'Ihambing ang environment kung saan gumagana ang [thing] sa kung saan ito nabibigo: versions, paths, env vars, permissions.',
          title: 'Ihambing ang mga environment'
        },
        'recover-state': {
          body: 'Sira ang estadong ito: [symptom]. Alamin kung ano ang buo pa, i-back up ito, pagkatapos ayusin nang isang hakbang na maaaring i-verify sa isang pagkakataon.',
          title: 'I-recover ang sirang estado'
        }
      }
    }
  },
  desktop: {
    audioReadFailed: 'Hindi mabasa ang na-record na audio',
    sessionUnavailable: 'Hindi available ang session',
    createSessionFailed: 'Hindi makagawa ng bagong session',
    promptFailed: 'Nabigo ang prompt',
    providerCredentialRequired: 'Magdagdag ng kredensyal ng provider bago magpadala ng unang mensahe.',
    emptySlashCommand: 'walang laman ang slash command',
    desktopCommands: 'Mga command sa desktop',
    yoloArmed: 'Naka-arm ang YOLO para sa chat na ito',
    yoloOff: 'Naka-off ang YOLO',
    yoloToggleFailed: 'Hindi ma-toggle ang YOLO',
    unknownProfile: 'Hindi kilalang profile',
    setProfileFailed: 'Nabigo ang pag-set ng profile',
    sttDisabled: 'Naka-disable ang speech-to-text sa settings.',
    stopFailed: 'Nabigo ang paghinto',
    regenerateFailed: 'Nabigo ang pag-regenerate',
    editFailed: 'Nabigo ang pag-edit',
    resumeFailed: 'Nabigo ang pag-resume',
    resumeStrandedTitle: 'Hindi ma-load ang session na ito',
    resumeStrandedBody:
      'Nabigo ang koneksyon sa session na ito at tumigil ang awtomatikong retry. Tingnan kung tumatakbo ang gateway, pagkatapos ay subukan muli.',
    resumeRetry: 'Subukan muli',
    nothingToBranch: 'Walang ma-branch',
    branchNeedsChat: 'Magsimula o mag-resume ng chat bago mag-branch.',
    sessionBusy: 'Busy ang session',
    branchStopCurrent: 'Ihinto ang kasalukuyang turn bago i-branch ang chat na ito.',
    branchNoText: 'Walang text ang mensaheng ito para pagmulan ng branch.',
    branchFailed: 'Nabigo ang branch',
    deleteFailed: 'Nabigo ang pag-delete',
    archived: 'Na-archive',
    archiveFailed: 'Nabigo ang pag-archive',
    cwdChangeFailed: 'Nabigo ang pagbabago ng working directory',
    cwdStagedTitle: 'Naka-stage ang working directory',
    cwdStagedMessage: 'I-restart ang desktop backend para ma-apply ang cwd changes sa active session na ito.',
    modelSwitchFailed: 'Nabigo ang pagpalit ng model',
    sessionExported: 'Na-export ang session',
    sessionExportFailed: 'Hindi ma-export ang session',
    imageSaved: 'Na-save ang image',
    downloadStarted: 'Nagsimula ang download',
    restartToUseSaveImage: 'I-restart ang OpenAmer Desktop para magamit ang Save Image.',
    restartToSaveImages: 'I-restart ang OpenAmer Desktop para mag-save ng mga image.',
    skillCommandsAvailable: count => `${count} command ng skill ang available.`,
    warningLine: message => `babala: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} para sa session na ito`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profile: ${current}. Gamitin ang /profile <name> o ang picker na "Bagong session" para magsimula ng chat sa ibang profile.`,
    noProfileNamed: (target, available) => `Walang profile na tinatawag na "${target}". Available: ${available}`,
    newChatsProfile: name => `Gagamitin ng mga bagong chat ang profile ${name}.`,
    branchTitle: n => `Borador: Sangay #${n}`,
    imageDownloadFailed: 'Nabigong i-download ang larawan',
    openImage: 'Buksan ang larawan',
    downloadImage: 'I-download ang larawan',
    savingImage: 'Sine-save ang larawan',
    imagePreviewFailed: 'Nabigong i-preview ang larawan',
    imageAttach: 'Ilakip ang larawan',
    imageWriteFailed: 'Nabigong isulat ang larawan sa disk.',
    imageAttachFailed: 'Nabigong ilakip ang larawan',
    attachImages: 'Ilakip ang mga larawan',
    clipboard: 'Panghawakan',
    noClipboardImage: 'Walang larawan sa clipboard',
    clipboardPasteFailed: 'Nabigong i-paste mula sa clipboard',
    dropFiles: 'I-drop ang mga file',
    handoff: {
      pickPlatform: 'Pumili ng destinasyon',
      success: platform => `Naipasa sa ${platform}. Maaari kang magpatuloy dito anumang oras.`,
      systemNote: platform => `↻ Naipasa sa ${platform} — maaari kang magpatuloy dito anumang oras.`,
      failed: error => `Nabigo ang pagpapasa: ${error}`,
      timedOut: 'Nag-timeout habang hinihintay ang gateway. Tumatakbo ba ang `openamer gateway`?'
    }
  },
  sidebar: {
    projects: {
      back: 'Lahat ng proyekto',
      sectionLabel: 'Mga proyekto',
      newButton: 'Bagong proyekto',
      createTitle: 'Bagong proyekto',
      createDesc: 'Pangalanan ang workspace at magdagdag ng isa o higit pang folder.',
      renameTitle: 'Palitan ang pangalan ng proyekto',
      addFolderTitle: 'Magdagdag ng folder',
      namePlaceholder: 'hal. Skunkworks',
      foldersLabel: 'Mga folder',
      ideaLabel: 'Ideya',
      ideaPlaceholder: 'Tungkol saan ang proyektong ito? (naka-save sa IDEA.md)',
      ideaGenerate: 'Gumawa ng ideya',
      ideaGenerating: 'Gumagawa...',
      ideaShuffle: 'I-shuffle ang mga template',
      noFolders: 'Wala pang naidagdag na folder.',
      addFolder: 'Magdagdag ng folder',
      primaryBadge: 'pangunahin',
      removeFolder: 'Alisin',
      create: 'Gumawa',
      menu: 'Mga aksyon sa proyekto',
      menuRename: 'Palitan ang pangalan',
      menuAppearance: 'Hitsura',
      noColor: 'Walang kulay',
      menuAddFolder: 'Magdagdag ng folder',
      menuSetActive: 'Itakda bilang aktibo',
      menuDelete: 'Burahin',
      reveal: 'Ipakita sa folder',
      copyPath: 'Kopyahin ang path',
      removeFromSidebar: 'Itago sa sidebar',
      createFailed: 'Hindi nagawa ang proyekto',
      staleBackend:
        'I-update ang OpenAmer backend para makagawa ng proyekto - mas matanda ang backend mo kaysa sa desktop app na ito (Settings - Updates - Backend).',
      deleteConfirm:
        'Inaalis nito ang naka-save na proyekto sa OpenAmer. Hindi nagagalaw ang mga file, git repo at worktree.',
      startWork: 'Bagong worktree',
      newWorktreeTitle: 'Bagong worktree',
      newWorktreeDesc: 'Pangalanan ang branch para sa worktree na ito.',
      branchPlaceholder: 'hal. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Maghanap ng branch...',
      baseBranchNone: 'Walang nahanap na branch',
      startWorkFailed: 'Hindi nagawa ang worktree',
      convertBranch: 'I-convert ang branch...',
      convertBranchTitle: 'I-convert ang isang branch',
      convertBranchDesc: 'Buksan ang mga naka-checkout na branch, o gumawa ng worktree para sa libreng branch.',
      convertBranchPlaceholder: 'Maghanap ng branch...',
      convertBranchInstead: 'I-convert ang umiiral na branch',
      branchOpenExisting: 'bukas',
      branchSwitchHome: 'lumipat sa home',
      branchCreateWorktree: 'bagong worktree',
      branchesLoading: 'Nilo-load ang mga branch...',
      noBranches: 'Walang nahanap na branch',
      removeWorktree: 'Alisin ang worktree',
      removeWorktreeFailed: 'Hindi naalis ang worktree (may hindi pa na-commit na pagbabago?)',
      removeWorktreeConfirm:
        'Alisin ito sa git (binubura ang direktoryo ng worktree; nananatili ang branch), o itago lang ang lane sa sidebar at iwanan ang worktree sa disk.',
      removeWorktreeDirty:
        'May hindi pa na-commit na pagbabago ang worktree na ito. Puwersahang alisin ito (itatapon ang mga pagbabagong iyon), o itago lang ang lane at panatilihin ito sa disk.',
      forceRemove: 'Puwersahang alisin',
      enter: label => `Buksan ang ${label}`,
      reorder: label => `Isaayos muli ang ${label}`,
      toggle: label => `I-toggle ang mga session ng ${label}`
    },
    loading: 'Naglo-load…',
    loadMore: 'Mag-load pa',
    row: {
      pin: 'I-pin',
      unpin: 'I-unpin',
      copyId: 'Kopyahin ID',
      export: 'I-export',
      branchFrom: 'Sanga',
      rename: 'Palitan',
      archive: 'I-archive',
      newWindow: 'Bagong bintana',
      hideTabBar: 'Itago ang tab bar',
      openInNewTab: 'Buksan sa bagong tab',
      openInSplit: 'Buksan sa split',
      copyIdFailed: 'Hindi makopya ang session ID',
      sessionActions: 'Mga aksyon ng session',
      sessionRunning: 'Nagtatrabaho ang session',
      needsInput: 'Kailangan ang iyong input',
      waitingForAnswer: 'Naghihintay ng sagot mo',
      finishedUnread: 'Tapos — hindi nabasa',
      backgroundRunning: 'Nagtatrabaho ang background task',
      renamed: 'Binago ang pangalan',
      renameFailed: 'Nabigo ang pagpalit ng pangalan',
      renameTitle: 'Palitan ang pangalan ng session',
      renameDesc: 'Bigyan ang chat na ito ng memorable na pamagat. Iwanang bakante para burahin.',
      untitledPlaceholder: 'Session na walang pamagat',
      ageNow: 'ngayon',
      actionsFor: title => `Mga aksyon para sa ${title}`,
      handoffOrigin: platform => `Ipinaabot mula sa ${platform}`,
      ownedByProfile: profile => `Propil: ${profile}`,
      untitledChat: id => `Usapan ${id}`,
      ageDay: 'a',
      ageHour: 'o',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Mas maaga ngayong araw',
      yesterday: 'Kahapon',
      thisWeek: 'Mas maaga ngayong linggo',
      lastWeek: 'Nakaraang linggo',
      thisMonth: 'Mas maaga ngayong buwan'
    },
    nav: {
      'new-session': 'Bagong session',
      skills: 'Mga kakayahan',
      messaging: 'Mga mensahe',
      artifacts: 'Mga artifact'
    },
    searchAria: 'Maghanap ng session',
    searchPlaceholder: 'Maghanap ng session...',
    clearSearch: 'I-clear ang paghahanap',
    noMatch: query => `Walang session na tugma sa "${query}".`,
    results: 'Mga resulta',
    pinned: 'Naka-pin',
    sessions: 'Mga session',
    cronJobs: 'Mga cron job',
    groupAriaGrouped: 'Ipakita ang mga session bilang isang listahan',
    groupAriaUngrouped: 'Pangkatin ang mga session ayon sa workspace',
    showProjects: 'Ipakita ang mga proyekto',
    showSessions: 'Ipakita ang mga session',
    groupTitleGrouped: 'I-ungroup ang mga session',
    groupTitleUngrouped: 'Pangkatin ayon sa workspace',
    allPinned: 'Naka-pin lahat ng nasa dito. I-unpin ang isang chat para lumabas ito sa mga kamakailan.',
    shiftClickHint: 'I-Shift-click ang chat para i-pin',
    noWorkspace: 'Walang workspace',
    noProject: 'Walang proyekto',
    projectEmpty: 'Wala pang session',
    noSessions: 'Wala pang session',
    newSessionIn: label => `Bagong session sa ${label}`,
    showMoreIn: (count, label) => `Ipakita ang ${count} pa sa ${label}`,
    loadCount: step => `Mag-load ng ${step} pa`
  },
  common: {
    apply: 'Ilapat',
    back: 'Bumalik',
    save: 'I-save',
    saving: 'Sine-save...',
    cancel: 'Kanselahin',
    change: 'Baguhin',
    choose: 'Pumili',
    clear: 'I-clear',
    close: 'Isara',
    collapse: 'I-collapse',
    confirm: 'Kumpirmahin',
    connect: 'Kumonekta',
    connecting: 'Kumokonekta',
    continue: 'Magpatuloy',
    copied: 'Nakopya',
    copy: 'Kopyahin',
    copyFailed: 'Hindi nakopya',
    delete: 'Burahin',
    docs: 'Dokumentasyon',
    done: 'Tapos na',
    error: 'Kamalian',
    expand: 'I-expand',
    failed: 'Nabigo',
    formatJson: 'I-format ang JSON',
    free: 'Libre',
    loading: 'Naglo-load...',
    notSet: 'Hindi nakatakda',
    refresh: 'I-refresh',
    remove: 'Alisin',
    replace: 'Palitan',
    retry: 'Subukan muli',
    run: 'Patakbuhin',
    send: 'Ipadala',
    set: 'Itakda',
    skip: 'Laktawan',
    update: 'I-update',
    tryHint: term => `Subukan ang "${term}"`,
    on: 'Naka-on',
    off: 'Naka-off'
  },
  fileMenu: {
    revealFinder: 'Ipakita sa Finder',
    revealExplorer: 'Ipakita sa File Explorer',
    revealFileManager: 'Buksan ang folder na naglalaman',
    revealInSidebar: 'Ipakita sa file tree',
    copyPath: 'Kopyahin ang path',
    copyRelativePath: 'Kopyahin ang relative na path',
    rename: 'Palitan ang pangalan...',
    delete: 'Burahin',
    renameTitle: 'Palitan ang pangalan',
    renameLabel: 'Bagong pangalan',
    deleteTitle: name => `Burahin ang ${name}?`,
    deleteBody: 'Ililipat ito sa Trash - maaari mo itong ibalik mula roon.',
    pathCopied: 'Nakopya ang path'
  },
  boot: {
    ready: 'Handa na ang OpenAmer Desktop',
    desktopBootFailedWithMessage: message => `Nabigo ang pag-boot ng desktop: ${message}`,
    steps: {
      connectingGateway: 'Kinokonekta ang live desktop gateway',
      loadingSettings: 'Nilo-load ang mga setting ng OpenAmer',
      loadingSessions: 'Nilo-load ang mga kamakailang session',
      startingDesktopConnection: 'Sinisimulan ang koneksyon ng desktop',
      startingOpenAmerDesktop: 'Sinisimulan ang OpenAmer Desktop...'
    },
    errors: {
      backgroundExited: 'Umalis ang background process ng OpenAmer.',
      backgroundExitedDuringStartup: 'Umalis ang background process ng OpenAmer habang nagsisimula.',
      backendStopped: 'Huminto ang backend',
      desktopBootFailed: 'Nabigo ang pag-boot ng desktop',
      gatewayConnectionLost: 'Nawala ang koneksyon sa gateway',
      gatewaySignInRequired: 'Kailangan ang pag-sign in sa gateway',
      ipcBridgeUnavailable: 'Hindi available ang IPC bridge ng desktop.'
    },
    failure: {
      title: 'Hindi nag-start ang OpenAmer',
      description:
        'Hindi bumangon ang background gateway. Subukan ang isa sa mga hakbang sa pag-recover sa ibaba. Walang buburahin dito sa mga chat o setting mo.',
      remoteTitle: 'Kailangan ang pag-sign in sa remote gateway',
      remoteDescription:
        'Nag-expire na ang session mo sa remote gateway. Mag-sign in muli para makakonekta. Walang buburahin dito sa mga chat o setting mo.',
      retry: 'Subukan muli',
      repairInstall: 'Ayusin ang install',
      useLocalGateway: 'Gamitin ang lokal na gateway',
      gatewaySettings: 'Mga setting ng gateway',
      back: 'Bumalik',
      openLogs: 'Buksan ang mga log',
      repairHint: 'Muling pinapatakbo ng repair ang installer at maaaring tumagal ng ilang minuto sa bagong makina.',
      remoteSignInHint: signInLabel =>
        `Mag-sign out sa naka-save na remote browser session, pagkatapos ay buksan ang ${signInLabel}. Gamitin ang lokal na gateway kung gusto mong lumipat sa bundled backend.`,
      signOutAndSignIn: 'Mag-sign out at mag-sign in',
      remoteFailureHint:
        'Tingnan ang gateway URL at ang pag-sign in sa ilalim ng mga setting ng gateway, o lumipat sa lokal na gateway.',
      hideRecentLogs: 'Itago ang mga kamakailang log',
      showRecentLogs: 'Ipakita ang mga kamakailang log',
      signedInTitle: 'Naka-sign in',
      signedInMessage: 'Kumokonekta muli sa remote gateway...',
      signInIncompleteTitle: 'Hindi natapos ang pag-sign in',
      signInIncompleteMessage: 'Nagsara ang login window bago natapos ang authentication.',
      signInFailed: 'Nabigo ang pag-sign in',
      signInToRemoteGateway: 'Mag-sign in sa remote gateway',
      signInWithProvider: provider => `Mag-sign in gamit ang ${provider}`,
      identityProvider: 'ang identity provider mo'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktibo ang software rendering - natukoy ang remote display (${reason}). Naka-disable ang GPU acceleration para maiwasan ang pagkutitap.`
  },
  language: {
    label: 'Wika',
    description: 'Piliin ang wika para sa interface ng desktop.',
    saving: 'Sine-save ang wika...',
    saveError: 'Nabigo ang pag-update ng wika',
    switchTo: 'Palitan ang wika',
    searchPlaceholder: 'Maghanap ng wika...',
    noResults: 'Walang nahanap na wika'
  },
  messaging: {
    search: 'Maghanap sa messaging...',
    loading: 'Nilo-load ang mga messaging platform...',
    loadFailed: 'Nabigong ma-load ang mga messaging platform',
    states: {
      connected: 'Nakakonekta',
      connecting: 'Kumokonekta',
      disabled: 'Naka-disable',
      fatal: 'Kamalian',
      gateway_stopped: 'Huminto ang messaging gateway',
      not_configured: 'Kailangan ng setup',
      pending_restart: 'Kailangan ng restart',
      retrying: 'Sinusubukan muli',
      startup_failed: 'Nabigo ang pag-start'
    },
    unknown: 'Hindi alam',
    hintPendingRestart: 'I-restart ang gateway mula sa status bar para magkabisa ang pagbabagong ito.',
    hintGatewayStopped: 'Simulan ang gateway mula sa status bar para makakonekta.',
    credentialsSet: 'Nakatakda ang mga credential',
    needsSetup: 'Kailangan ng setup',
    gatewayStopped: 'Huminto ang messaging gateway',
    getCredentials: 'Kunin ang credentials mo',
    openSetupGuide: 'Buksan ang setup guide',
    required: 'Kinakailangan',
    recommended: 'Inirerekomenda',
    advanced: count => `Mas advanced (${count})`,
    noTokenNeeded:
      'Hindi kailangan ng token dito ang platform na ito. Gamitin ang setup guide sa itaas, pagkatapos ay i-enable ito sa ibaba.',
    enabled: 'Naka-enable',
    disabled: 'Naka-disable',
    unsavedChanges: 'May hindi pa naka-save na pagbabago',
    saving: 'Sine-save...',
    saveChanges: 'I-save ang mga pagbabago',
    saved: 'Naka-save',
    replaceValue: 'Palitan ang kasalukuyang value',
    openDocs: 'Buksan ang dokumentasyon',
    clearField: key => `I-clear ang ${key}`,
    enableAria: name => `I-enable ang ${name}`,
    disableAria: name => `I-disable ang ${name}`,
    platformEnabled: name => `Naka-enable ang ${name}`,
    platformDisabled: name => `Naka-disable ang ${name}`,
    restartToApply: 'Magkakabisa ang pagbabagong ito pagkatapos ng restart ng gateway.',
    setupSaved: name => `Na-save ang setup ng ${name}`,
    restartToReconnect: 'Magkakabisa ang bagong credential pagkatapos ng restart ng gateway.',
    keyCleared: key => `Na-clear ang ${key}`,
    setupUpdated: name => `Na-update ang setup ng ${name}.`,
    failedUpdate: name => `Nabigong i-update ang ${name}`,
    failedSave: name => `Nabigong i-save ang ${name}`,
    failedClear: key => `Nabigong i-clear ang ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ng bot',
        help: 'Gumawa ng bot sa @BotFather, pagkatapos ay i-paste ang token na ibibigay nito.',
        placeholder: 'I-paste ang Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Mga pinapayagang Telegram user ID',
        help: 'Inirerekomenda. Mga numeric ID na pinaghihiwalay ng kuwit mula sa @userinfobot. Kung wala ito, kahit sino ay makaka-DM sa bot mo.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ng proxy',
        help: 'Kailangan lang sa mga network na naka-block ang Telegram.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ng bot',
        help: 'Gumawa ng application sa Discord Developer Portal, magdagdag ng bot, pagkatapos ay i-paste ang token nito.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Mga pinapayagang Discord user ID',
        help: 'Inirerekomenda. Mga Discord user ID na pinaghihiwalay ng kuwit.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo ng pag-reply',
        help: 'first, all, o off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Payagan lahat ng Discord user',
        help: 'Para sa development lang. Kapag true, kahit sino ay makaka-DM sa bot nang walang allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ng home channel',
        help: 'Channel kung saan nagpapadala ang bot ng proactive na mensahe (output ng cron, mga paalala).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Pangalan ng home channel',
        help: 'Display name ng home channel sa mga log at output ng status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Payagan lahat ng iMessage user',
        help: 'Kapag true, nilalaktawan ang allowlist ng BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Payagan lahat ng Mattermost user'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Pangunahing channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Payagan lahat ng QQ user'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Pangunahing channel ng QQ',
        help: 'Default na channel o group para sa cron delivery.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Pangalan ng QQ home channel'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ng bot ng Slack',
        help: 'Gamitin ang bot token mula sa OAuth & Permissions pagkatapos i-install ang Slack app mo.',
        placeholder: 'I-paste ang Slack bot token'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ng app ng Slack',
        help: 'Gamitin ang app-level token na kailangan para sa Socket Mode.',
        placeholder: 'I-paste ang Slack app token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Mga pinapayagang Slack user ID',
        help: 'Inirerekomenda. Mga Slack user ID na pinaghihiwalay ng kuwit.'
      },
      MATTERMOST_URL: {
        label: 'URL ng server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ng bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Mga pinapayagang user ID',
        help: 'Inirerekomenda. Mga Mattermost user ID na pinaghihiwalay ng kuwit.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ng homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token sa pag-access'
      },
      MATRIX_USER_ID: {
        label: 'User ID ng bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Mga pinapayagang Matrix user ID',
        help: 'Inirerekomenda. Mga user ID sa format na @user:server, pinaghihiwalay ng kuwit.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ng Signal bridge',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ng tumatakbong signal-cli REST bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Numero ng telepono',
        help: 'Ang numerong nakarehistro sa signal-cli bridge mo.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Mga pinapayagang Signal user',
        help: 'Inirerekomenda. Mga Signal identifier na pinaghihiwalay ng kuwit.'
      },
      WHATSAPP_ENABLED: {
        label: 'I-enable ang WhatsApp bridge',
        help: 'Awtomatikong itinatakda ng toggle sa ibaba. Huwag galawin maliban kung alam mong kailangan mo ito.'
      },
      WHATSAPP_MODE: {
        label: 'Mode ng bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Mga pinapayagang WhatsApp user',
        help: 'Inirerekomenda. Mga numero ng telepono o WhatsApp ID na pinaghihiwalay ng kuwit.'
      }
    },
    platformIntro: {}
  },
  cron: {
    close: 'Isara ang cron',
    title: 'Mga naka-iskedyul na trabaho',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Maghanap ng cron job...',
    loading: 'Nilo-load ang mga cron job...',
    states: {
      enabled: 'naka-enable',
      scheduled: 'naka-iskedyul',
      running: 'tumatakbo',
      paused: 'naka-pause',
      disabled: 'naka-disable',
      error: 'kamalian',
      completed: 'tapos na'
    },
    deliveryLabels: {
      local: 'Ang desktop na ito',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Email'
    },
    scheduleLabels: {
      daily: 'Araw-araw',
      weekdays: 'Mga araw ng trabaho',
      weekly: 'Linggo-linggo',
      monthly: 'Buwan-buwan',
      hourly: 'Oras-oras',
      'every-15-minutes': 'Tuwing 15 minuto',
      custom: 'Pasadya'
    },
    scheduleHints: {
      daily: 'Araw-araw nang 9:00 AM',
      weekdays: 'Lunes hanggang Biyernes nang 9:00 AM',
      weekly: 'Tuwing Lunes nang 9:00 AM',
      monthly: 'Unang araw ng bawat buwan nang 9:00 AM',
      hourly: 'Sa simula ng bawat oras',
      'every-15-minutes': 'Tuwing 15 minuto',
      custom: 'Cron syntax o natural na wika'
    },
    days: {
      '0': 'Linggo',
      '1': 'Lunes',
      '2': 'Martes',
      '3': 'Miyerkules',
      '4': 'Huwebes',
      '5': 'Biyernes',
      '6': 'Sabado',
      '7': 'Linggo'
    },
    dayFallback: value => `araw ${value}`,
    everyDayAt: time => `Araw-araw nang ${time}`,
    weekdaysAt: time => `Mga araw ng trabaho nang ${time}`,
    everyDayOfWeekAt: (day, time) => `Tuwing ${day} nang ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Buwan-buwan sa ika-${dayOfMonth} nang ${time}`,
    topOfHour: 'Sa simula ng bawat oras',
    everyHourAt: minute => `Oras-oras sa :${minute}`,
    newCron: 'Bagong cron',
    emptyDescNew:
      'Mag-iskedyul ng prompt na tatakbo ayon sa cron expression. Patakbuhin ito ng OpenAmer at ipapadala ang resulta sa pinili mong destinasyon.',
    emptyDescSearch: 'Subukan ang mas malawak na paghahanap.',
    emptyTitleNew: 'Wala pang naka-iskedyul na trabaho',
    emptyTitleSearch: 'Walang tugma',
    last: 'Huli:',
    next: 'Susunod:',
    noRuns: 'Wala pang run',
    manage: 'Pamahalaan',
    showRuns: 'Ipakita ang mga run',
    hideRuns: 'Itago ang mga run',
    runHistory: 'Kasaysayan ng run',
    actionsFor: title => `Mga aksyon para sa ${title}`,
    actionsTitle: 'Mga aksyon sa cron job',
    resume: 'Ituloy ang cron',
    pause: 'I-pause ang cron',
    resumeTitle: 'Ituloy',
    pauseTitle: 'I-pause',
    triggerNow: 'I-trigger ngayon',
    edit: 'I-edit ang cron',
    deleteTitle: 'Burahin ang cron job?',
    deleteDescPrefix: 'Permanenteng aalisin nito ang ',
    deleteDescSuffix: '. Agad itong titigil sa pagtakbo.',
    deleting: 'Binubura...',
    resumed: 'Itinuloy ang cron',
    paused: 'Naka-pause ang cron',
    triggered: 'Na-trigger ang cron',
    deleted: 'Nabura ang cron',
    created: 'Nagawa ang cron',
    updated: 'Na-update ang cron',
    failedLoad: 'Nabigong ma-load ang mga cron job',
    failedUpdate: 'Nabigong i-update ang cron job',
    failedTrigger: 'Nabigong i-trigger ang cron job',
    failedDelete: 'Nabigong burahin ang cron job',
    failedSave: 'Nabigong i-save ang cron job',
    editTitle: 'I-edit ang cron job',
    createTitle: 'Bagong cron job',
    editDesc: 'I-update ang iskedyul, prompt o destinasyon ng delivery. Nalalapat ang mga pagbabago sa susunod na run.',
    createDesc:
      'Mag-iskedyul ng prompt na tatakbo nang awtomatiko. Gumamit ng cron syntax o natural na parirala tulad ng "every 15 minutes".',
    nameLabel: 'Pangalan',
    namePlaceholder: 'Buod sa umaga',
    promptLabel: 'Pahiwatig',
    promptPlaceholder: 'I-summarize ang hindi pa nababasang Slack thread ko at i-email sa akin ang top 5...',
    frequencyLabel: 'Dalas',
    deliverLabel: 'Ipadala sa',
    deliverNeedsHomeChannel: 'magtakda muna ng home channel',
    modelLabel: 'Modelo',
    modelDefault: 'Default (global na model)',
    customScheduleLabel: 'Custom na iskedyul',
    customPlaceholder: '0 9 * * * o weekdays at 9am',
    customHint: 'Cron expression, o mga parirala tulad ng "every hour" o "weekdays at 9am".',
    optional: 'Opsyonal',
    promptRequired: 'Kailangan ng prompt.',
    promptScheduleRequired: 'Kailangan ang prompt at iskedyul.',
    scheduleRequired: 'Kailangan ng iskedyul.',
    scriptOnlyEditHint: 'Script-only na job (walang AI prompt). Job id:',
    saveChanges: 'I-save ang mga pagbabago',
    createAction: 'Gumawa ng cron',
    tabs: {
      jobs: 'Mga job',
      blueprints: 'Mga blueprint'
    },
    blueprints: {
      tab: 'Mga blueprint',
      startFrom: 'Magsimula sa',
      custom: 'Pasadya',
      subtitle: 'Mga ready-made na automation',
      dialogDesc: 'Punan ang mga detalye at i-iskedyul ito.',
      scheduleIt: 'I-iskedyul ito',
      scheduling: 'Ini-iskedyul...',
      scheduled: 'Naka-iskedyul ang blueprint',
      loading: 'Nilo-load ang mga blueprint...',
      failedLoad: 'Nabigong ma-load ang mga blueprint',
      emptyTitle: 'Walang available na blueprint',
      emptyDesc: 'Walang available na automation blueprint sa backend na ito.'
    },
    runOk: 'Tama',
    runFailed: 'Nabigo'
  },
  artifacts: {
    search: 'Maghanap ng artifact...',
    refresh: 'I-refresh ang mga artifact',
    refreshing: 'Nagre-refresh ng mga artifact',
    indexing: 'Ini-index ang mga kamakailang artifact ng session',
    tabAll: 'Lahat',
    tabImages: 'Mga larawan',
    tabFiles: 'Mga file',
    tabLinks: 'Mga link',
    noArtifactsTitle: 'Walang nahanap na artifact',
    noArtifactsDesc: 'Lalabas dito ang mga nagawang larawan at file output habang gumagawa ng output ang mga session.',
    failedLoad: 'Nabigong ma-load ang mga artifact',
    openFailed: 'Nabigo ang pagbukas',
    itemsImage: 'larawan',
    itemsLink: 'link',
    itemsFile: 'file',
    itemsGeneric: 'item',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ng ${total}`,
    goToPage: (itemLabel, page) => `Pumunta sa ${itemLabel} na pahina ${page}`,
    colTitleLink: 'Pamagat ng link',
    colTitleFile: 'Pangalan',
    colTitleDefault: 'Pamagat / pangalan',
    colLocationLink: 'URL',
    colLocationFile: 'Landas',
    colLocationDefault: 'Lokasyon',
    colSession: 'Sesyon',
    kindImage: 'larawan',
    kindFile: 'talaksan',
    kindLink: 'kawing',
    chat: 'Usapan',
    copyUrl: 'Kopyahin ang URL',
    copyPath: 'Kopyahin ang path'
  },
  install: {
    stageStates: {
      pending: 'Nakabinbin',
      running: 'Nag-i-install',
      succeeded: 'Tapos',
      skipped: 'Nilaktawan',
      failed: 'Nabigo'
    },
    oneTimeTitle: 'Kailangan ng OpenAmer ng isang beses na install',
    unsupportedDesc: platform =>
      `Wala pang automated na first-launch install sa ${platform}. Buksan ang Terminal at patakbuhin ang command sa ibaba, pagkatapos ay buksan muli ang app na ito. Lalaktawan na ang hakbang na ito sa mga susunod na paglunsad.`,
    installCommand: 'Command ng install',
    copyCommand: 'Kopyahin ang command',
    viewDocs: 'Tingnan ang dokumentasyon ng install',
    installTo: 'I-install sa',
    retryAfterRun: 'Napatakbo ko na -- subukan muli',
    setupChoiceTitle: 'I-set up ang OpenAmer Desktop',
    setupChoiceDesc:
      'Ikonekta ang app na ito sa OpenAmer gateway na tumatakbo na, o mag-install ng OpenAmer nang lokal sa computer na ito.',
    connectExistingTitle: 'Kumonekta sa umiiral na OpenAmer',
    connectExistingShort: 'Kumonekta sa umiiral',
    connectExistingDesc:
      'Gumamit ng remote backend na may session token o browser sign-in. Walang lokal na install na magsisimula.',
    installLocalTitle: 'Mag-install ng OpenAmer nang lokal',
    installLocalDesc:
      'I-download ang OpenAmer, gumawa ng Python environment nito, at patakbuhin ang backend sa computer na ito.',
    localStartUnavailable: 'Hindi nagsimula ang lokal na install. I-restart ang OpenAmer Desktop at subukan muli.',
    remoteSetupTitle: 'Kumonekta sa umiiral na OpenAmer',
    remoteSetupDesc:
      'Ilagay ang gateway URL mo. Tukoyin ng OpenAmer Desktop kung token o browser sign-in ang kailangan.',
    remoteUrlTitle: 'URL ng gateway',
    remoteUrlDesc: 'Gamitin ang base URL ng OpenAmer gateway, kasama ang https:// kapag remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Tinutukoy ang authentication ng gateway...',
    probeError: 'Hindi maabot ang OpenAmer gateway na iyon.',
    identityProvider: 'ang identity provider mo',
    authTitle: 'Pagpapatunay',
    authNeedsOauth: provider => `Mag-sign in gamit ang ${provider} bago subukan ang gateway na ito.`,
    authSignedIn: 'Tapos na ang browser sign-in.',
    connected: 'Nakakonekta',
    signIn: 'Mag-sign in',
    signInWith: provider => `Mag-sign in gamit ang ${provider}`,
    enterUrlFirst: 'Ilagay muna ang gateway URL.',
    signInIncomplete: 'Nagsara ang sign-in window bago natapos ang authentication.',
    tokenTitle: 'Token ng session',
    tokenDesc: 'I-paste ang session token mula sa .env file ng remote gateway.',
    pasteSessionToken: 'I-paste ang session token',
    incompleteSignInTest: 'Mag-sign in bago subukan ang OAuth-gated gateway na ito.',
    incompleteTokenTest: 'Ilagay ang session token bago subukan ang gateway na ito.',
    testConnection: 'Subukan ang koneksyon',
    testSucceeded: (baseUrl, version) => `Nakakonekta sa ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Ilapat at kumonekta muli',
    backToSetup: 'Bumalik',
    failedTitle: 'Nabigo ang installation',
    settingUpTitle: 'Ini-set up ang OpenAmer Agent',
    finishingTitle: 'Tinatapos',
    failedDesc:
      'Nabigo ang isa sa mga hakbang ng install. Sa Windows, maaaring mangyari ito kapag may tumatakbong OpenAmer CLI o desktop instance. Ihinto ang anumang tumatakbong OpenAmer instance, pagkatapos ay subukan muli. Tingnan ang mga detalye sa ibaba o ang desktop log para sa buong transcript.',
    activeDesc:
      'Isang beses lang ang setup na ito. Nagda-download ang installer ng OpenAmer ng mga dependency at kinokonfigure ang makina mo. Lalaktawan na ang hakbang na ito sa mga susunod na paglunsad.',
    progress: (completed, total) => `${completed} sa ${total} hakbang ang tapos`,
    currentStage: stage => ` -- ngayon: ${stage}`,
    fetchingManifest: 'Kinukuha ang installer manifest...',
    error: 'Pagkakamali',
    hideOutput: 'Itago ang output ng installer',
    showOutput: 'Ipakita ang output ng installer',
    lines: count => `${count} linya${count === 1 ? '' : 's'}`,
    noOutput: 'Wala pang output.',
    cancelling: 'Kinakansela...',
    cancelInstall: 'Kanselahin ang install',
    transcriptSaved: 'Naka-save ang buong transcript sa',
    copiedOutput: 'Nakopya!',
    copyOutput: 'Kopyahin ang output',
    reloadRetry: 'I-reload at subukan muli'
  },
  onboarding: {
    headerTitle: 'I-set up ka namin sa OpenAmer Agent',
    headerDesc:
      'Ikonekta ang model provider para makapagsimulang mag-chat. Isang click lang ang karamihan sa mga opsyon.',
    preparingInstall: 'Tinatapos ng OpenAmer ang install. Karaniwang wala pang isang minuto ito sa unang run.',
    starting: 'Sinisimulan ang OpenAmer...',
    lookingUpProviders: 'Hinahanap ang mga provider...',
    collapse: 'I-collapse',
    otherProviders: 'Ibang provider',
    haveApiKey: 'May API key ako',
    chooseLater: 'Pumili na lang ako ng provider mamaya',
    recommended: 'Inirerekomenda',
    connected: 'Nakakonekta',
    featuredPitch: 'Isang subscription, 300+ frontier model - ang inirerekomendang paraan para patakbuhin ang OpenAmer',
    fireworksPitch: 'Direktang model API - mga frontier model na naka-host sa Fireworks',
    openRouterPitch: 'Isang key, daan-daang model - matibay na default',
    apiKeyOptions: {
      fireworks: {
        short: 'direktang model API',
        description: 'Direktang access sa mga model na naka-host ng Fireworks AI.'
      },
      openrouter: {
        short: 'isang key, maraming model',
        description:
          'Naka-host ang daan-daang model sa likod ng isang key. Magandang default para sa mga bagong install.'
      },
      openai: {
        short: 'Mga model na kalibre ng GPT',
        description: 'Direktang access sa mga model ng OpenAI.'
      },
      gemini: {
        short: 'Mga model na Gemini',
        description: 'Direktang access sa mga model ng Google Gemini.'
      },
      xai: {
        short: 'Mga model na Grok',
        description: 'Direktang access sa mga model na Grok ng xAI.'
      },
      local: {
        short: 'sariling-host',
        description:
          'Ituro ang OpenAmer sa lokal o self-hosted na OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, atbp).'
      }
    },
    backToSignIn: 'Bumalik sa pag-sign in',
    getKey: 'Kumuha ng key',
    replaceCurrent: 'Palitan ang kasalukuyang value',
    pasteApiKey: 'I-paste ang API key',
    localApiKeyPlaceholder: 'API key (opsyonal - kung kailangan ito ng endpoint mo)',
    couldNotSave: 'Hindi na-save ang credential.',
    connecting: 'Kumokonekta',
    update: 'I-update',
    flowSubtitles: {
      pkce: 'Binubuksan ang browser mo para mag-sign in, pagkatapos ay magpapatuloy dito',
      device_code: 'Binubuksan ang verification page sa browser mo - awtomatikong kumokonekta ang OpenAmer',
      external: 'Mag-sign in nang isang beses sa terminal mo, pagkatapos ay bumalik para mag-chat'
    },
    startingSignIn: provider => `Sinisimulan ang pag-sign in para sa ${provider}...`,
    verifyingCode: provider => `Bineberipika ang code mo sa ${provider}...`,
    connectedProvider: provider => `Nakakonekta ang ${provider}`,
    connectedPicking: provider => `Nakakonekta ang ${provider}. Pumipili ng default model...`,
    signInFailed: 'Nabigo ang pag-sign in. Subukan muli.',
    pickDifferentProvider: 'Pumili ng ibang provider',
    signInWith: provider => `Mag-sign in gamit ang ${provider}`,
    openedBrowser: provider => `Binuksan namin ang ${provider} sa browser mo.`,
    authorizeThere: 'I-authorize ang OpenAmer doon.',
    copyAuthCode: 'Kopyahin ang authorization code at i-paste sa ibaba.',
    pasteAuthCode: 'I-paste ang authorization code',
    reopenAuthPage: 'Buksan muli ang authorization page',
    autoBrowser: provider =>
      `Binuksan namin ang ${provider} sa browser mo. I-authorize ang OpenAmer doon at awtomatiko kang makakonekta - walang kokopyahin o ipa-paste.`,
    reopenSignInPage: 'Buksan muli ang sign-in page',
    waitingAuthorize: 'Naghihintay ng authorization mo...',
    externalPending: provider =>
      `Nag-sign in ang ${provider} sa pamamagitan ng sarili nitong CLI. Patakbuhin ang command na ito sa terminal, pagkatapos ay bumalik at piliin ang "Naka-sign in na ako":`,
    signedIn: 'Naka-sign in na ako',
    deviceCodeOpened: provider => `Binuksan namin ang ${provider} sa browser mo. Ilagay ito doon:`,
    reopenVerification: 'Buksan muli ang verification page',
    copy: 'Kopyahin',
    defaultModel: 'Default na model',
    freeTier: 'Libreng tier',
    pro: 'Propesyonal',
    free: 'Libre',
    price: (input, output) => `${input} in / ${output} out kada Mtok`,
    change: 'Palitan',
    startChatting: 'Simulan',
    docs: provider => `Dokumentasyon ng ${provider}`
  },
  modelPicker: {
    title: 'Palitan ang model',
    current: 'kasalukuyan:',
    unknown: '(hindi alam)',
    search: 'I-filter ang mga provider at model...',
    noModels: 'Walang nahanap na model.',
    addProvider: 'Magdagdag ng provider',
    loadFailed: 'Hindi na-load ang mga model',
    noAuthenticatedProviders: 'Walang naka-authenticate na provider.',
    pro: 'Propesyonal',
    proNeedsSubscription: 'Kailangan ng bayad na OpenAmer subscription ang mga Pro model.',
    free: 'Libre',
    freeTier: 'Libreng tier',
    priceTitle: 'Presyo ng input / output kada milyong token',
    wasPrice: 'dating'
  },
  modelVisibility: {
    title: 'Mga model',
    search: 'Maghanap ng model',
    noAuthenticatedProviders: 'Walang naka-authenticate na provider.',
    addProvider: 'Magdagdag ng provider...'
  },
  shell: {
    windowControls: 'Mga kontrol ng window',
    paneControls: 'Mga kontrol ng pane',
    appControls: 'Mga kontrol ng app',
    modelMenu: {
      search: 'Maghanap ng model',
      noModels: 'Walang nahanap na model',
      editModels: 'I-edit ang mga model...',
      refreshModels: 'I-refresh ang mga model',
      fast: 'Mabilis'
    },
    modelOptions: {
      noOptions: 'Walang opsyon para sa model na ito',
      options: 'Mga opsyon',
      thinking: 'Pag-iisip',
      fast: 'Mabilis',
      effort: 'Pagsisikap',
      minimal: 'Pinakamaliit',
      low: 'Mababa',
      medium: 'Katamtaman',
      high: 'Mataas',
      xhigh: 'Sobrang taas',
      max: 'Pinakamataas',
      ultra: 'Pinakamalakas',
      updateFailed: 'Nabigo ang pag-update ng opsyon ng model',
      fastFailed: 'Nabigo ang pag-update ng fast mode'
    },
    gatewayMenu: {
      gateway: 'Tarangkahan',
      connected: 'Nakakonekta',
      connecting: 'Kumokonekta',
      offline: 'Naka-offline',
      inferenceReady: 'Handa ang inference',
      inferenceNotReady: 'Hindi pa handa ang inference',
      checkingInference: 'Sinusuri ang inference',
      disconnected: 'Nakadiskonekta',
      openSystem: 'Buksan ang panel ng system',
      connection: label => `Koneksyon: ${label}`,
      recentActivity: 'Kamakailang aktibidad',
      viewAllLogs: 'Tingnan lahat ng log ->',
      messagingPlatforms: 'Mga messaging platform'
    },
    approvalMode: {
      title: 'Mode ng approval',
      ariaLabel: mode => `Mode ng approval: ${mode}`,
      manual: 'Manwal',
      manualDescription: 'Magtanong bago ang mga aksyong kailangan ng approval',
      smart: 'Matalino',
      smartDescription: 'Awtomatikong tinatasa ang mga aksyon at nagtatanong kapag kailangan',
      off: 'Naka-off',
      offDescription: 'Tumakbo nang walang approval prompt'
    },
    statusbar: {
      unknown: 'hindi alam',
      restart: 'i-restart',
      update: 'i-update',
      updateInProgress: 'Kasalukuyang nag-a-update',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ang nasa likod ng ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Backend v${version}`,
      clientLabel: version => `Kliyente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Malayo: ${host}`,
      connectionCloud: host => `Ulap: ${host}`,
      connectionCloudTooltip: host => `Nakakonekta sa OpenAmer Cloud sa ${host} - i-click para pamahalaan`,
      connectionSshTooltip: host => `Nakakonekta sa pamamagitan ng SSH sa ${host} - i-click para pamahalaan`,
      connectionRemoteTooltip: host => `Nakakonekta sa remote backend ${host} - i-click para pamahalaan`,
      backendLabel: version => `backend v${version}`,
      commit: sha => `Commit ${sha}`,
      branch: branch => `Sanga ${branch}`,
      closeCommandCenter: 'Isara ang Command Center',
      openCommandCenter: 'Buksan ang Command Center',
      showTerminal: 'Ipakita ang terminal',
      hideTerminal: 'Itago ang terminal',
      gateway: 'Tawiran',
      gatewayReady: 'handa',
      gatewayNeedsSetup: 'kailangan ng setup',
      gatewayChecking: 'sinusuri',
      gatewayConnecting: 'kumokonekta',
      gatewayOffline: 'naka-offline',
      gatewayRestarting: 'nagre-restart...',
      gatewayTitle: 'Status ng inference gateway ng OpenAmer',
      agents: 'Mga agent',
      closeAgents: 'Isara ang mga agent',
      openAgents: 'Buksan ang mga agent',
      subagents: count => `${count} ahenteng pantulong${count === 1 ? '' : 's'}`,
      failed: count => `${count} nabigo`,
      running: count => `${count} tumatakbo`,
      cron: 'Kron',
      openCron: 'Buksan ang mga cron job',
      webhooks: 'Mga webhook',
      openWebhooks: 'Buksan ang mga webhook',
      starmap: 'Graph ng memory',
      openStarmap: 'Buksan ang graph ng memory',
      turnRunning: 'Tumatakbo',
      currentTurnElapsed: 'Lumipas na oras ng kasalukuyang turn',
      contextUsage: 'Paggamit ng konteksto',
      contextUsagePanel: {
        categories: {
          conversation: 'Usapan',
          mcp: 'MCP',
          memory: 'Tanda',
          rules: 'Mga rule',
          skills: 'Mga skill',
          subagent_definitions: 'Mga depinisyon ng subagent',
          system_prompt: 'Tagubilin ng sistema',
          tool_definitions: 'Mga depinisyon ng tool'
        },
        empty: 'Wala pang data ng konteksto',
        loading: 'Nilo-load ang breakdown...',
        percentFull: percent => `${percent}% puno`,
        title: 'Paggamit ng konteksto',
        tokenSummary: (used, max) => `${used} / ${max} token`
      },
      openContextUsage: 'Buksan ang breakdown ng paggamit ng konteksto',
      session: 'Sesyon',
      runtimeSessionElapsed: 'Lumipas na oras ng runtime session',
      yoloOn:
        'Naka-on ang YOLO - awtomatikong ina-approve ang mapanganib na command. I-click para patayin. Ini-toggle ito ng Shift+click para sa lahat.',
      yoloOff:
        'Naka-off ang YOLO - i-click para awtomatikong i-approve ang mapanganib na command. Ini-toggle ito ng Shift+click para sa lahat.',
      modelNone: 'wala',
      noModel: 'walang model',
      switchModel: 'Palitan ang model',
      openModelPicker: 'Buksan ang model picker',
      modelPinned: 'ikaw ang nag-pin nito; ito ang gagamitin ng mga bagong chat sa halip na ang default sa Settings',
      modelTitle: (provider, model) => `Model - ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} - ${model}`
    }
  },
  rightSidebar: {
    aria: 'Kanang sidebar',
    panelsAria: 'Mga panel ng kanang sidebar',
    files: 'Sistema ng file',
    terminal: 'Konsol',
    noFolderSelected: 'Walang napiling folder',
    changeCwdTitle: 'Palitan ang working directory',
    remotePickerTitle: 'Pumili ng remote folder',
    remotePickerDescription: 'Mag-browse ng mga folder sa nakakonektang backend.',
    remotePickerSelect: 'Piliin ang folder',
    folderTip: cwd => `${cwd} - i-click para palitan ang folder`,
    openFolder: 'Buksan ang folder',
    refreshTree: 'I-refresh ang tree',
    collapseAll: 'I-collapse lahat ng folder',
    previewUnavailable: 'Walang preview',
    couldNotPreview: path => `Hindi na-preview ang ${path}`,
    noProjectTitle: 'Walang proyekto',
    noProjectBody: 'Buksan ang proyekto para tingnan ang mga file nito at suriin ang mga pagbabago.',
    noProjectOpen: 'Walang bukas na proyekto',
    noDiffs: 'Walang diff',
    unreadableTitle: 'Hindi mabasa',
    unreadableBody: error => `Hindi mabasa ang folder na ito (${error}).`,
    emptyTitle: 'Walang laman',
    emptyBody: 'Walang laman ang folder na ito.',
    treeErrorTitle: 'Error sa tree',
    treeErrorBody: 'Nagkaroon ng error ang file tree habang nire-render ang folder na ito.',
    tryAgain: 'Subukan muli',
    loadingTree: 'Nilo-load ang file tree',
    loadingFiles: 'Nilo-load ang mga file',
    terminalHide: 'Itago ang terminal',
    terminalsAria: 'Mga terminal',
    terminalNew: 'Bagong terminal',
    terminalCloseOthers: 'Isara ang iba',
    terminalCloseAll: 'Isara lahat',
    addToChat: 'Idagdag sa chat'
  },
  preview: {
    tab: 'Tingnan',
    closeTab: label => `Isara ang ${label}`,
    closeOthers: 'Isara ang iba',
    closeToRight: 'Isara ang nasa kanan',
    closeAll: 'Isara lahat',
    closePane: 'Isara ang preview pane',
    loading: 'Nilo-load ang preview',
    unavailable: 'Walang preview',
    opening: 'Binubuksan...',
    hide: 'Itago',
    openPreview: 'Buksan ang preview',
    openInBrowser: 'Buksan sa browser',
    linkHint: 'Cmd/Ctrl-click para sa preview pane',
    sourceLineTitle: 'I-click para piliin - i-shift-click para dagdagan - i-drag sa composer',
    source: 'PINAGMULAN',
    renderedPreview: 'TANAW',
    diff: 'PAGKAKAIBAN',
    unknownSize: 'hindi alam ang laki',
    binaryTitle: 'Mukhang binary file ito',
    binaryBody: label => `Maaaring magpakita ng hindi mababasang text ang preview ng ${label}.`,
    largeTitle: 'Malaki ang file na ito',
    largeBody: (label, size) => `Ang ${label} ay ${size}. Ipapakita lang ng OpenAmer ang unang 512 KB.`,
    previewAnyway: 'I-preview pa rin',
    truncated: 'Ipinapakita ang unang 512 KB.',
    noInlineTitle: 'Walang inline preview',
    noInlineBody: mimeType => `Maaari pa ring i-attach bilang konteksto ang ${mimeType || 'This file type'}.`,
    edit: 'I-edit',
    editing: 'Ini-edit',
    unsavedChanges: 'May hindi pa naka-save na pagbabago',
    saveFailed: message => `Hindi na-save: ${message}`,
    diskChangedTitle: 'Nagbago ang file sa disk',
    diskChangedBody:
      'Nagbago ang file na ito mula nang buksan mo. Palitan ito ng bersyon mo, o itapon ang mga edit mo at i-reload?',
    overwrite: 'Palitan',
    discardReload: 'Itapon at i-reload',
    console: {
      deselect: 'I-deselect ang entry',
      select: 'Piliin ang entry',
      copyFailed: 'Hindi nakopya ang output ng console',
      copyEntry: 'Kopyahin ang entry na ito',
      sendEntry: 'Ipadala ang entry na ito sa chat',
      messages: count => `${count} mensahe sa console`,
      resize: 'Baguhin ang laki ng preview console',
      title: 'Console ng preview',
      selected: count => `${count} ang napili`,
      sendToChat: 'Ipadala sa chat',
      copySelected: 'Kopyahin ang napili sa clipboard',
      copyAll: 'Kopyahin lahat sa clipboard',
      copy: 'Kopyahin',
      clear: 'I-clear',
      empty: 'Wala pang mensahe sa console.',
      promptHeader: 'Console ng preview:',
      sentTitle: 'Naipadala sa chat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} ang naidagdag sa composer`
    },
    web: {
      appFailedToBoot: 'Nabigong mag-boot ang preview app',
      serverNotFound: 'Walang nahanap na server',
      failedToLoad: 'Nabigong ma-load ang preview',
      tryAgain: 'Subukan muli',
      restarting: 'Nagre-restart ang OpenAmer...',
      askRestart: 'Hilingin sa OpenAmer na i-restart ang server',
      lookingRestart: taskId => `Naghahanap ang OpenAmer ng preview server na i-restart (${taskId})`,
      restartingTitle: 'Nire-restart ang preview server',
      restartingMessage: 'Tumatakbo ang OpenAmer sa background. Tingnan ang preview console para sa progreso.',
      startRestartFailed: message => `Hindi nasimulan ang pag-restart ng server: ${message}`,
      restartFailed: 'Nabigo ang pag-restart ng server',
      hideConsole: 'Itago ang preview console',
      showConsole: 'Ipakita ang preview console',
      hideDevTools: 'Itago ang preview DevTools',
      openDevTools: 'Buksan ang preview DevTools',
      finishedRestarting: message =>
        `Tapos na ang pag-restart ng preview server ng OpenAmer${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Nabigo ang pag-restart ng server: ${message}`,
      unknownError: 'hindi alam na error',
      restartedTitle: 'Na-restart ang preview server',
      reloadingNow: 'Nire-reload na ang preview.',
      restartFailedTitle: 'Nabigo ang pag-restart ng preview',
      restartFailedMessage: 'Hindi na-restart ng OpenAmer ang server.',
      stillWorking:
        'Tumatakbo pa rin ang OpenAmer, pero wala pang resulta ng restart. Maaaring nasa foreground ang server command.',
      workspaceReloading: 'Nagbago ang workspace, nire-reload ang preview',
      fileChanged: url => `Nagbago ang file, nire-reload ang preview: ${url}`,
      filesChanged: (count, url) => `${count} pagbabago sa file, nire-reload ang preview: ${url}`,
      watchFailed: message => `Hindi na-monitor ang preview file: ${message}`,
      moduleMimeDescription:
        'Ipinapadala ang mga module script na may maling MIME type. Karaniwang ibig sabihin nito ay may static file server na naglilingkod ng Vite/React app sa halip na ang project dev server.',
      loadFailedConsole: (code, message) => `Nabigo ang pag-load${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Hindi maabot ang preview page.',
      openTarget: url => `Buksan ang ${url}`,
      fallbackTitle: 'Silip'
    }
  },
  zones: {
    showHeader: 'Ipakita ang header',
    hideHeader: 'Itago ang header',
    minimize: 'I-minimize',
    restore: 'Ibalik',
    closeRunningTitle: 'Isara ang tumatakbong tab?',
    closeRunningBody:
      'Tumatakbo pa ang chat na ito (o naghihintay ng input mo). Itinatago lang ito ng pagsasara ng tab - nananatili ang progreso ng session at mabubuksan muli ito mula sa sidebar.',
    closeRunningConfirm: 'Isara ang tab',
    closeOthers: 'Isara ang iba',
    closeToRight: 'Isara ang nasa kanan',
    closeAll: 'Isara lahat',
    newSessionTab: 'Bagong tab ng session',
    split: dir => `Hatiin ${dir}`,
    move: dir => `Ilipat ${dir}`,
    dirUp: 'pataas',
    dirDown: 'pababa',
    dirLeft: 'pakaliwa',
    dirRight: 'pakanan',
    pluginDisabled: pluginId => `Naka-disable ang plugin na "${pluginId}"`,
    pluginDisabledBody: 'I-enable muli ito sa Settings - Plugins para bumalik ang pane.',
    missingPane: paneId => `kulang na pane: ${paneId}`,
    editTitle: 'Mga layout',
    editHint: 'Pumili ng layout, o i-drag ang mga pane sa pagitan ng zone. I-right-click ang zone para hatiin.',
    reset: 'I-reset',
    templates: 'Mga template',
    custom: 'Pasadya',
    newGridLayout: 'Bagong grid layout',
    saveCurrentAs: 'I-save ang kasalukuyang ayos bilang template',
    nameLayoutPlaceholder: 'Pangalanan ang layout na ito...',
    deletePreset: name => `Burahin ang ${name}`,
    zoneEditorTitle: 'Editor ng zone',
    editorHintPre: 'i-click para hatiin - ',
    editorHintPost:
      ' ang nagpapalit ng linya - i-drag sa mga zone para pagsamahin - i-drag ang magkabahaging gilid para baguhin ang laki',
    templateColumns: 'Mga kolum',
    templateRows: 'Mga hilera',
    templateGrid: 'Parilya',
    templatePriority: 'Priyoridad',
    zoneTag: index => `sona ${index}`,
    mergeZones: count => `Pagsamahin ang ${count} zone`,
    customZoneName: count => `Custom na ${count}-zone`,
    layoutNamePlaceholder: fallback => `Pangalan ng layout (${fallback})`,
    saveApply: 'I-save at ilapat',
    notExpressible: 'magkaka-interlock ang ayos na ito (pinwheel) - hindi pa ito maipapahayag bilang nested split',
    zoneCount: count => `${count} zone`
  },
  assistant: {
    thread: {
      loadingSession: 'Nilo-load ang session',
      showEarlier: 'Ipakita ang mga naunang mensahe',
      loadingResponse: 'Nilo-load ng OpenAmer ang sagot',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Nag-iisip',
      today: time => `Ngayon, ${time}`,
      yesterday: time => `Kahapon, ${time}`,
      copy: 'Kopyahin',
      refresh: 'I-refresh',
      moreActions: 'Iba pang aksyon',
      branchNewChat: 'Mag-branch sa bagong chat',
      dismissError: 'I-dismiss ang error',
      readAloudFailed: 'Nabigo ang pagbasa nang malakas',
      preparingAudio: 'Inihahanda ang audio...',
      stopReading: 'Ihinto ang pagbasa',
      readAloud: 'Basahin nang malakas',
      editMessage: 'I-edit ang mensahe',
      expandMessage: 'I-expand ang mensahe',
      scrollToBottom: 'Mag-scroll pababa',
      stop: 'Ihinto',
      restorePrevious: 'Ibalik ang naunang checkpoint',
      restoreCheckpoint: 'Ibalik ang checkpoint',
      restoreFromHere: 'Ibalik ang checkpoint - patakbuhin muli mula sa prompt na ito',
      restoreTitle: 'Ibalik sa checkpoint na ito?',
      restoreBody: 'Aalisin sa usapan ang lahat ng sumunod sa prompt na ito, at muling tatakbo ang prompt mula rito.',
      restoreConfirm: 'Ibalik at patakbuhin muli',
      restoreNext: 'Ibalik ang susunod na checkpoint',
      goForward: 'Pumunta sa unahan',
      sendEdited: 'Ipadala ang na-edit na mensahe',
      attachingFile: 'Nag-a-attach...'
    },
    approval: {
      gatewayDisconnected: 'Hindi nakakonekta ang OpenAmer gateway',
      sendFailed: 'Hindi naipadala ang sagot sa approval',
      run: 'Patakbuhin',
      command: 'Utos',
      moreOptions: 'Iba pang opsyon sa approval',
      allowSession: 'Payagan sa session na ito',
      alwaysAllowMenu: 'Palaging payagan...',
      jumpToApproval: 'Kailangan ng approval',
      reject: 'Tanggihan',
      alwaysTitle: 'Palaging payagan ang command na ito?',
      alwaysDescription: pattern =>
        `Idadagdag nito ang pattern na "${pattern}" sa permanenteng allowlist mo (~/.openamer/config.yaml). Hindi na magtatanong muli ang OpenAmer para sa ganitong command - sa session na ito o sa susunod.`,
      alwaysAllow: 'Palaging payagan'
    },
    clarify: {
      notReady: 'Hindi pa handa ang clarify request',
      gatewayDisconnected: 'Hindi nakakonekta ang OpenAmer gateway',
      sendFailed: 'Hindi naipadala ang sagot sa clarify',
      loadingQuestion: 'Nilo-load ang tanong...',
      other: 'Iba pa (i-type ang sagot mo)',
      placeholder: 'I-type ang sagot mo...',
      skip: 'Laktawan',
      skipped: 'Nilaktawan',
      continueLabel: 'Magpatuloy',
      lateAnswer: (question, choice) => `Tungkol sa "${question}" - sagot ko: ${choice}`,
      lateAnswerTip: 'I-draft ang sagot na ito bilang follow-up na mensahe',
      lateAnswerHint:
        'Hindi na naghihintay ang prompt na ito. Pumili ng opsyon para i-draft ito bilang follow-up na mensahe.'
    },
    tool: {
      code: 'Kodigo',
      copyCode: 'Kopyahin ang code',
      renderingImage: 'Nire-render ang larawan',
      copyOutput: 'Kopyahin ang output',
      copyCommand: 'Kopyahin ang command',
      copyContent: 'Kopyahin ang nilalaman',
      copyUrl: 'Kopyahin ang URL',
      copyResults: 'Kopyahin ang mga resulta',
      copyQuery: 'Kopyahin ang query',
      copyFile: 'Kopyahin ang file',
      copyPath: 'Kopyahin ang path',
      outputAlt: 'Output ng tool',
      rawResponse: 'Hilaw na tugon',
      copyActivity: 'Kopyahin ang aktibidad',
      recoveredOne: 'Naka-recover pagkatapos ng 1 failed na hakbang',
      recoveredMany: count => `Naka-recover pagkatapos ng ${count} failed na hakbang`,
      failedOne: '1 hakbang ang nabigo',
      failedMany: count => `${count} hakbang ang nabigo`,
      statusRunning: 'Tumatakbo',
      statusError: 'Kamalian',
      statusRecovered: 'Naka-recover',
      statusDone: 'Tapos',
      actions: {
        read: 'Basahin',
        reading: 'Nagbabasa',
        opened: 'Nabuksan',
        opening: 'Binubuksan',
        failedToOpen: 'Nabigong buksan',
        searched: 'Naghanap',
        searching: 'Naghahanap',
        ran: 'Pinatakbo',
        running: 'Tumatakbo',
        ranCode: 'Pinatakbo ang code',
        runningCode: 'Nag-script'
      },
      prefixes: {
        browser: 'Panginain',
        web: 'Sapot'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Tumatakbo ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Tumatakbo ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Nag-click sa elemento ng pahina',
          pending: 'Nagki-click sa elemento ng pahina',
          pendingAction: 'Nagki-click'
        },
        browser_fill: {
          done: 'Pinuno ang field ng form',
          pending: 'Pinupunan ang field ng form',
          pendingAction: 'Pinupunan'
        },
        browser_navigate: {
          done: 'Nabuksan ang pahina',
          pending: 'Binubuksan ang pahina',
          pendingAction: 'Binubuksan'
        },
        browser_snapshot: {
          done: 'Nakuha ang snapshot ng pahina',
          pending: 'Kinukuha ang snapshot ng pahina',
          pendingAction: 'Kinukuha'
        },
        browser_take_screenshot: {
          done: 'Nakuha ang screenshot',
          pending: 'Kinukuha ang screenshot',
          pendingAction: 'Kinukuha'
        },
        browser_type: {
          done: 'Nag-type sa pahina',
          pending: 'Nagta-type sa pahina',
          pendingAction: 'Nagta-type'
        },
        clarify: {
          done: 'Nagtanong',
          pending: 'Nagtatanong',
          pendingAction: 'Nagtatanong'
        },
        cronjob: {
          done: 'Trabahong Cron',
          pending: 'Nag-iskedyul ng cron job',
          pendingAction: 'Nag-iskedyul'
        },
        edit_file: {
          done: 'Na-edit ang file',
          pending: 'Ine-edit ang file',
          pendingAction: 'Ine-edit'
        },
        execute_code: {
          done: 'Pinatakbo ang code',
          pending: 'Nag-script',
          pendingAction: 'Nag-script'
        },
        image_generate: {
          done: 'Nagenerate ng larawan',
          pending: 'Nagge-generate ng larawan',
          pendingAction: 'Nagge-generate'
        },
        list_files: {
          done: 'Naglista ng mga file',
          pending: 'Naglilista ng mga file',
          pendingAction: 'Naglilista'
        },
        patch: {
          done: 'Na-patch ang file',
          pending: 'Pina-patch ang file',
          pendingAction: 'Pina-patch'
        },
        read_file: {
          done: 'Nabasa ang file',
          pending: 'Binabasa ang file',
          pendingAction: 'Binabasa'
        },
        search_files: {
          done: 'Naghanap sa mga file',
          pending: 'Naghahanap sa mga file',
          pendingAction: 'Naghahanap'
        },
        session_search_recall: {
          done: 'Naghanap sa history ng session',
          pending: 'Naghahanap sa history ng session',
          pendingAction: 'Naghahanap'
        },
        terminal: {
          done: 'Pinatakbo ang command',
          pending: 'Pinapatakbo ang command',
          pendingAction: 'Pinapatakbo'
        },
        todo: {
          done: 'Na-update ang mga gawain',
          pending: 'Ina-update ang mga gawain',
          pendingAction: 'Ina-update'
        },
        vision_analyze: {
          done: 'Sinuri ang larawan',
          pending: 'Sinusuri ang larawan',
          pendingAction: 'Sinusuri'
        },
        web_extract: {
          done: 'Nabasa ang webpage',
          pending: 'Binabasa ang webpage',
          pendingAction: 'Binabasa'
        },
        web_search: {
          done: 'Naghanap sa web',
          pending: 'Naghahanap sa web',
          pendingAction: 'Naghahanap'
        },
        write_file: {
          done: 'Na-edit ang file',
          pending: 'Ine-edit ang file',
          pendingAction: 'Ine-edit'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Hindi konektado ang OpenAmer gateway',
    sudoSendFailed: 'Nabigong ipadala ang sudo password',
    secretSendFailed: 'Nabigong ipadala ang secret',
    sudoTitle: 'Password ng administrator',
    sudoDesc:
      'Kailangan ng OpenAmer ang sudo password mo para magpatakbo ng privileged na command. Ipinapadala lang ito sa local na agent mo.',
    sudoPlaceholder: 'Password ng sudo',
    secretTitle: 'Kailangan ng secret',
    secretDesc: 'Kailangan ng OpenAmer ng credential para magpatuloy.',
    secretPlaceholder: 'halaga ng secret'
  },
  errors: {
    genericFailure: 'May nangyaring mali',
    boundaryTitle: 'May nasira sa interface',
    boundaryDesc: 'Nakaranas ng hindi inaasahang error ang view. Ligtas ang mga chat at setting mo.',
    reloadWindow: 'I-reload ang window',
    openLogs: 'Buksan ang mga log'
  },
  ui: {
    search: {
      clear: 'I-clear ang paghahanap'
    },
    pagination: {
      label: 'Paginasyon',
      previous: 'Nakaraan',
      previousAria: 'Pumunta sa nakaraang pahina',
      next: 'Susunod',
      nextAria: 'Pumunta sa susunod na pahina'
    },
    sidebar: {
      title: 'Gilid na bar',
      description: 'Ipinapakita ang mobile sidebar.',
      toggle: 'I-toggle ang Sidebar'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Handa na ang OpenAmer Agent.',
          'Ano ang bubuuin natin ngayon?',
          'Magsimula kahit saan.',
          'Ang iyong workspace, isang prompt lang ang layo.',
          'Handa na kapag handa ka na.'
        ],
        bodies: [
          'Magtanong, mag-paste ng error, o ituro ako sa isang repo. Kaya kong magbasa ng code, magpatakbo ng mga tool, at tulungan kang mag-ship.',
          'Ilarawan ang gawain sa sarili mong mga salita. Pipiliin ko ang tamang mga tool, ipapaliwanag ang aking plano, at magtatanong bago ang mga mapanganib na hakbang.',
          'Mag-drop ng file path, traceback, o isang rough idea. Iimbestigahan ko, magmumungkahi ng mga susunod na hakbang, at pananatilihing reversible ang mga bagay-bagay.',
          'Hanapin ang repo, i-edit ang mga file, magpatakbo ng mga test, magbukas ng mga PR. Sabihin sa akin ang layunin at ako na ang bahala sa mga mekanikal na bahagi.',
          'Mag-type ng gawain, tanong, o snippet. Naaalala ko ang session, binabanggit ang aking mga source, at humihinto para magtanong kapag hindi ako sigurado.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ano ang i-ha-hack natin?',
          '*nag-uunat* handa nang mag-code, nya',
          'mrrp! bagong session ang binuksan',
          'buntot ay taas, kuko ay nakatago',
          'nyaaa~ nag-uulat ang openamer'
        ],
        bodies: [
          'mag-paste ng file, kalmutin ang bug, o bigyan ako ng repo. lulundag ako sa mga failing test at mag-iiwan ng malinis na diffs, nyan~',
          'ilarawan ang gawain. mag-pa-patch ako, mag-te-test, at mag-pu-purr sa iyong PR. ingat - kinakagat ko ang mga unused import!',
          'bigyan mo ako ng layunin at hahabulin ko ito sa codebase. basa, edit, takbo - lahat nang may kumakawig na buntot.',
          'mag-paste ng error o plano. nag-de-debug ako gaya ng pangangaso: tahimik, masusi, at may paminsan-pansing zoomie.',
          'sabihin mo lang at babasahin ko ang iyong mga file, papatakbuhin ang iyong mga test, at kukulot sa iyong branch na may maayos na commit.'
        ]
      },
      concise: {
        headlines: ['Handa na.', 'Naghihintay ng input', 'Sige.', 'Naka-standby', 'Ikaw naman'],
        bodies: [
          'Ilarawan ang gawain. Gagawin ko ito.',
          'Mag-paste ng code, error, o layunin. Maikling sagot, mabilis na edit.',
          'Magtanong. Babasahin ko ang mga file, papatakbuhin ang mga test, mag-shi-ship ng patches. Walang paligoy-ligoy.',
          'Isang linya ay sapat na. Magpapalawak lang ako kapag mahalaga.',
          'Command, tanong, o file path. Ako na ang bahala sa iba.'
        ]
      },
      creative: {
        headlines: [
          'Isang blankong repo, isang naghihintay na cursor',
          'Sariwang canvas, mainit na compiler',
          'Gumawa tayo ng isang bagay',
          'Bagong file, bagong mga posibilidad',
          'Naka-patch na ang muse'
        ],
        bodies: [
          'Ano ang bubuuin natin? Mag-paste ng ideya, isang half-broken na function, o isang pangarap. Iguguhit ko ito para mabuo.',
          'Bigyan mo ako ng spark - isang feature, isang refactor, isang wild prototype - at gagawin ko itong code na maaari mong patakbuhin.',
          'Ilarawan ang bagay na wala pa. Maglalabas ako ng mga test, file, at API para sa isang working draft.',
          'Magdala ng intensyon, hindi spec. Maaari tayong mag-prototype nang mabilis, mag-refine mamaya, at isulat muli ang mundo sa mga margin.',
          'Sabihin sa akin kung ano ang hinahabol mo. I-re-remix ko ang mga halimbawa, ia-adapt ang mga snippet, at mag-iiwan ng maayos na commit.'
        ]
      },
      helpful: {
        headlines: [
          'Handa na kapag handa ka na',
          'Paano kita matutulungan ngayon?',
          'Simulan na natin',
          'Sabihin mo sa akin ang kailangan mo',
          'Hi, OpenAmer ito'
        ],
        bodies: [
          'Utusan mo akong magbukas ng repo, magpatakbo ng tests, mag-ayos ng bug, o gumawa ng draft ng PR. Gagabayan kita sa mga hakbang.',
          'Ituro mo sa akin ang file, i-paste ang error, o ilarawan ang binubuo mo. Ako na ang bahala mula rito.',
          'Subukan: i-review ang aking diff, patakboin ang test suite, o ipaliwanag ang function na ito. Magtanong ng kahit ano tungkol sa iyong code.',
          'Kaya kong mag-edit ng mga file, magpatakbo ng mga command, mag-search sa web, at gabayan ka sa mga mahihirap na bug. Ilarawan lang ang gawain.',
          'Magbahagi ng repo path o isang tanong para magsimula. Pananatilihin kong malinaw ang mga sagot at maglilink ako pabalik sa mga file na binago ko.'
        ]
      },
      hype: {
        headlines: [
          'TARA NA! HANDA NA I-SHIP!',
          'NAKA-ONLINE ang OPENAMER. LFG.',
          "Bagong session, walang hanggang W's",
          'SADYA TALAGANG NAKAFOCUS',
          'Handa na. Sobrang handa. Masyadong handa.'
        ],
        bodies: [
          "I-paste ang bug na 'yan, ang repo na 'yan, ang wild na feature idea na 'yan - NAKAFOCUS NA AKO. Malinis na diffs. Green tests. NGAYON NA.",
          'Ibigay ang gawain mo at panoorin mo akong gumalaw. Basang files, takbong tests, bukás na PRs - HINDI tayo matatalo ngayon, kaibigan.',
          'Dalhin mo ang pinakamahirap na bug na mayroon ka. Babasahin ko, papatch, itetest, at i-commit na parang nakasalalay dito ang buhay ko. TARA NA.',
          'Ilarawan ang gawain. Bibilisan ko ang pagdaan sa mga file, dudurogin ang mga failing tests, at mag-iiwan ng commit na PANALO. Go go go.',
          'Maliit na typo o malaking refactor - walang problema. Magpapadala ako ng malinis na code ngayon. Pangalanan ang gawain at TRABAHO na tayo.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! handang tumulong! (^_^)',
          'nandito na si openamer-chan! <3',
          'mag-code tayo nang magkasama!! :3',
          'naghihintay sa iyong hiling~',
          'handa at masaya! (>.<)'
        ],
        bodies: [
          'mag-paste ng bug o file path at aayusin ko ito nang napakahinay. tests, diffs, PRs - lahat may extra care! *sparkle*',
          'sabihin mo sa akin kung ano ang ginagawa mo! mahal ko ang mga refactor, maliliit na helper, at malalaki at nakakatakot na repo (>w<)',
          'mag-drop ng error, layunin, o isang buong folder. lilinisin ko ito nang may maraming pagmamahal at malinis na commit message!',
          'isang gawain sa bawat pagkakataon, gagawin nang maayos! kaya kong magpatakbo ng tests, mag-patch ng files, at gawing cozy muli ang repo mo <3',
          'mag-hi o mag-paste ng stack trace! walang gawaing masyadong maliit, walang repo na masyadong magulo. bubuuin natin ito nang magkasama!'
        ]
      },
      noir: {
        headlines: [
          'Isa pang repo, isa pang maulang gabi',
          'Kumukurap ang cursor. Gayundin ako.',
          'OpenAmer. Imbestigador ng Code.',
          'Tahimik na gabi, bukás na prompt',
          'Walang kasong masyadong maliit'
        ],
        bodies: [
          'Sabihin mo sa akin kung ano ang sira. Babasahin ko ang mga file, hahanap ng bakas, at mag-iiwan ng diff sa mesa bago mag-umaga.',
          'Mayroon kang bug. Mayroon akong pasensya at isang terminal. Pangalanan ang kaso at itatrabaho ko ito hanggang sa umamin ito.',
          'I-paste ang stack trace, ang suspect na file, ang alibi. Binabasa ko ang mga nakatago at babalik kasama ang katotohanan.',
          'Bawat bug ay nag-iiwan ng bakas. Ibigay sa akin ang repo at isang lead - susundan ko ito, papatch, at isasara ang file.',
          'Isang typo, isang segfault, isang bulok na arkitektura - ibigay mo sa akin ang mga susi. Magbabalik ako ng malinis na tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Ang mag-code ay ang magtanong. Magtanong ka.',
          'Isang kumukurap na cursor, isang bukás na isipan',
          'Magsimula sa isang simpleng tanong',
          'Isipin ang code, saka magsalita',
          'Ang repo na hindi sinusuri ay hindi sulit patakbuhin'
        ],
        bodies: [
          'Anong problema ang nasa harap mo? Ilarawan ito, at susuriin natin ang anyo nito, ang sanhi, at ang solusyon.',
          'Bawat bug ay isang tanong na nagbabalatkayo. Ibahagi ang sa iyo; babasahin ko, reresonahin, at magbabalik ng sagot - at isang patch.',
          'Ano ang nais mong buuin, o unawain? Magrereson ako mula sa mga basic principles, mag-e-edit, at magbe-verify gamit ang tests.',
          'Ilarawan ang hangganang nais mo. Hahanapin ko ito sa mga file, tests, at docs, at iuulat ang aking nahanap sa daan.',
          'Magbahagi ng path, puzzle, o prinsipyo. Susundan ko ang lohika, magmumungkahi ng pagbabago, at bibigyang-katwiran ang bawat edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Handa nang maglayag sa repo',
          'OpenAmer sa timon, arrr',
          'Ano ang gawain, kapitan?',
          'Taas ang angkla, handa na ang keyboard',
          'Yo ho! Naghihintay ng utos'
        ],
        bodies: [
          'Pangalanan ang iyong target - isang bug, isang feature, isang sumpang test - at hahabulin ko ito, matey. Diffs para sa samsam.',
          'Ituro mo sa akin ang mga mapa (ang code) at papatch-an ko ang katawan ng barko, papaputukin ang mga kanyon (tests), at magtataas ng malinis na PR.',
          'I-paste ang error o plano, ikaw na makati ang balat. Nag-navigate ako sa stack trace at magbabalik ng kayamanan: green tests.',
          'Sabihin mo sa akin kung nasaan ang X. Babasahin ko, i-e-edit, at i-co-commit nang may disiplina ng isang tunay na crew, arrr.',
          'Bato sa akin ang bug, repo path, o wild na ideya. Sasamsamin ko ang mga docs at babalik na may gumaganang code.'
        ]
      },
      shakespeare: {
        headlines: [
          'Isinasamo ko, anong gawain ang iyong dala?',
          'Makinig! Ang OpenAmer ay handa na',
          'Anong balita mula sa iyong repository?',
          'Nakahanda na ang entablado, kumukurap ang cursor',
          'Magsalita ka, at ako ay kikilos'
        ],
        bodies: [
          'Sabihin ang iyong bug, ang iyong file, ang iyong nakakapagod na test, at aayusin ko ito nang may kamay ng iskolar at tapat na diff.',
          'Pangalanan ang code na bumabagabag sa iyo. Babasahin ko, rerebisahin, at gagawa ng patch na pinakamaganda at malinis.',
          'Ipakita ang iyong stack trace o ang iyong pangarap. Tatahakin ko ang mga file, papatakbuhin ang mga test, at mag-uulat sa pinakasimpleng berso.',
          'Ilarawan ang iyong layunin, ginoo o ginang. Ang iyong mga branch ay tatabasin, ang iyong mga bug ay itatapon mula sa kaharian.',
          'Sapat na ang isang linya ng intensyon. Nagbabasa ako, nag-e-edit, nag-co-commit - at iiwan ang iyong history na walang bahid.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, ano ang task?',
          'Malinis ang mga alon, ready na mag-code',
          "Hangin' ten sa prompt",
          'Stoked na tumulong, bro',
          "Tide's up, kumukurap ang cursor"
        ],
        bodies: [
          "Mag-drop ng file, bug, o isang gnarly na stack trace - kakayanin ko 'yan. Malinis na diffs, green tests, walang wipeouts.",
          'I-paste ang repo path o ang bug na nakaka-bum ng mood mo. Papasok tayo, aayusin, at lalabas. Easy lang.',
          'Sabihin ang vibe: feature, refactor, hotfix. Patatakbuhin ko ang tests, ishi-ship ang patch, at pananatilihin itong mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Ituro mo lang. Ako na bahala sa code; chill ka lang sa rad commits.',
          'Pangalanan ang task at tara na. Babasahin ko, i-e-edit, ite-test, at mag-iiwan ng commit na mas smooth pa sa dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Nagsimula na ang klase',
          'Ano ang aaralin natin ngayon?',
          'Handang gabayan ka rito',
          'Bigyan mo ako ng tanong',
          'Magsimula tayo sa basics'
        ],
        bodies: [
          'Magtanong tungkol sa anumang file, konsepto, o error. Ipapaliwanag ko ang dahilan, hindi lang ang fix, at magpapakita ng halimbawa.',
          'I-paste ang code para i-review, bug para i-debug, o konsepto para himayin. Gagabayan kita step by step.',
          'Ibahagi ang problema. Hahatiin ko ito sa mga bahagi, ipapaliwanag ang bawat isa, at iiwan kang kayang lutasin ang susunod nang mag-isa.',
          'Babasahin natin ang code nang magkasama, hahanapin ang root cause, at bubuo ng mental model na magagamit mo sa susunod.',
          'Pangalanan ang paksa o i-paste ang snippet. Asahan ang mga paliwanag, mga diagram sa prosa, at mga practice prompt.'
        ]
      },
      technical: {
        headlines: [
          'Shell mounted. Naghihintay ng input.',
          'Walang ginagawa ang agent loop',
          'Handa na para sa dispatch',
          'Bukas ang stdin',
          'Na-initialize ang mga tool'
        ],
        bodies: [
          'Magbigay ng repo path, failing test, o stack trace. Tools: fs, git, exec, search, patch, http.',
          'Magpadala ng prompt para i-trigger ang tool calls. Suportado ang multi-file edits, test runs, git ops, at web fetches.',
          'Ilagay ang task. Magpaplano ako, tatawag ng tools, at ive-verify ang output. Ang logs ay stream inline; ang diffs ay ibabalik bago i-apply.',
          'Tumatanggap ng natural language o structured commands. Karaniwang flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Ilarawan ang pagbabago; ibabalik ko ang mga diff at test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ready na tumulong!',
          'nakikinig ang openamer-san',
          '*tunog ng maliit na keyboard*',
          'ayusin natin ang mga bagay-bagay togedda!',
          'naghihintay sa iyong command!'
        ],
        bodies: [
          'i-paste ang buggy na fiwe o isang goaw~ babasahin ko, i-papatch, at ite-test, aww may maliliit na pawprints sa diff owo',
          'sabihin ang task, kahit gaano pa kasmall~ promise clean commits at gentle refactors, nyuu~',
          'i-drop ang iyong ewwor message dito! hahanapin ko ang cuwpwit, aayusin ito, at mag-iiwan ng happy test suite owo',
          'bigyan ako ng wepo path o isang buggo at ako na ang bahala rito uwu. gwr sa bad code, mabait sa iyo~',
          'kaya kong mag-run ng tests, mag-edit ng fiwes, at mag-open ng pwease-wook PRs. sabihin lang ang wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ano ang igagalaw natin ngayon?',
        'Ano ang nasa isip mo?',
        'Ano ang dapat tingnan ng OpenAmer?',
        'Saan tayo dapat magsimula?',
        'Ano ang nangangailangan ng atensyon?'
      ],
      bodies: [
        'Magpadala ng bug, branch, plano, o rough idea. I-i-inspect ko ang repo at gagawin itong susunod na konkretong hakbang.',
        'Dalhin ang code, tanong, o bahaging nakabara. Babasahin ko muna ang sitwasyon bago gumawa ng mga pagbabago.',
        'Ipadala ang task, failing path, o half-formed na plano. Tutulungan kitang gawin itong aksyon.',
        'Dalhin ang problema, layunin, o file. I-i-inspect ko muna at pananatilihing konkreto ang susunod na hakbang.',
        'Ipadala ang context na mayroon ka. Tutulungan kitang ayusin ito sa isang plano o fix.'
      ]
    },
    personaMode: {
      headlines: [
        'Naka-on ang ${label} mode. Ano ang gagawin natin?',
        'Ano ang kailangang makita ng ${label} OpenAmer?',
        'Handa na ang ${label} mode.',
        'Ano ang dapat asikasuhin ng ${label} OpenAmer?',
        'Saan tayo magsisimula?'
      ],
      bodies: [
        'Ipadala ang gawain, file, o magaspang na ideya. Gagamitin ko ang naka-configure mong boses at pananatilihing nakabatay sa repo na ito ang gawain.',
        'Dalhin ang konteksto o ang bahaging natigil. Iaangkop ko sa personalidad na na-configure mo.',
        'Ipadala ang problema, talaksan, o ideya. Susundin ko ang personalidad na na-configure mo.',
        'Ilagay ang gawain dito. Pananatilihin kong nakabatay sa repo ang trabaho.',
        'Bigyan mo ako ng konteksto at sasagot ako sa ${label} mode.'
      ]
    }
  },
  menu: {
    file: 'Talaksan',
    view: 'Tingnan',
    agent: 'Ahente',
    help: 'Tulong',
    newSession: 'Bagong sesyon',
    settings: 'Mga setting',
    sidebar: 'Gilid na bar',
    fileBrowser: 'Browser ng talaksan',
    layoutEditor: 'Editor ng layout',
    skills: 'Mga kasanayan',
    cron: 'Mga naka-iskedyul na trabaho',
    profiles: 'Mga profile',
    agents: 'Mga Agent',
    artifacts: 'Mga Artifact',
    keybinds: 'Mga shortcut sa keyboard',
    about: 'Tungkol sa OpenAmer',
    search: 'Maghanap',
    language: 'Wika',
    theme: 'Tema',
    themeLight: 'Maliwanag',
    themeDark: 'Madilim',
    themeSystem: 'Sistema'
  }
})
