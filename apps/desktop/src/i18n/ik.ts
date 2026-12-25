import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ik — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ik = defineLocale({
  keybinds: {
    set: 'Qasigik',
    categories: {
      composer: 'Qaulluaq-ataat',
      profiles: 'Qanertat',
      session: 'Qaulluaq',
      navigation: 'Navigatsi',
      view: 'Qaulluaq'
    },
    actions: {
      'keybinds.openPanel': 'Amarneq sipteq',
      'nav.commandPalette': 'Amarneq command palette',
      'nav.commandCenter': 'Amarneq command center',
      'nav.settings': 'Amarneq settings',
      'nav.profiles': 'Amarneq profile',
      'nav.skills': 'Amarneq skills',
      'nav.messaging': 'Amarneq messaging',
      'nav.artifacts': 'Amarneq artifacts',
      'nav.cron': 'Amarneq qaulluaq-ataat',
      'nav.agents': 'Amarneq agents',
      'session.new': 'Qaulluaq qasigik',
      'session.newTab': 'Qaulluaq qasigik tab',
      'session.newWindow': 'Qaulluaq qaillu',
      'session.next': 'Qaulluaq-ataat qaulluaq',
      'session.prev': 'Qaulluaq-pisa qaulluaq',
      'session.slot.1': 'Qaulluaq-ataat qaulluaq 1',
      'session.slot.2': 'Qaulluaq-ataat qaulluaq 2',
      'session.slot.3': 'Qaulluaq-ataat qaulluaq 3',
      'session.slot.4': 'Qaulluaq-ataat qaulluaq 4',
      'session.slot.5': 'Qaulluaq-ataat qaulluaq 5',
      'session.slot.6': 'Qaulluaq-ataat qaulluaq 6',
      'session.slot.7': 'Qaulluaq-ataat qaulluaq 7',
      'session.slot.8': 'Qaulluaq-ataat qaulluaq 8',
      'session.slot.9': 'Qaulluaq-ataat qaulluaq 9',
      'session.focusSearch': 'Sipteq qaulluaq',
      'session.togglePin': 'Pin / unpin qanertat qaulluaq',
      'workspace.newWorktree': 'Qaulluaq qaillu-kaat',
      'composer.focus': 'Qaulluaq-ataat',
      'composer.modelPicker': 'Amarneq model picker',
      'composer.voice': 'Qaulluaq / qaulluaq-ataat sipteq',
      'view.toggleSidebar': 'Qaulluaq qaulluaq sipteq',
      'view.toggleRightSidebar': 'Qaulluaq qaillu sipteq',
      'view.toggleReview': 'Qaulluaq qaulluaq sipteq',
      'view.showFiles': 'Qaulluaq qaillu sipteq',
      'view.showTerminal': 'Terminali togglek',
      'view.newTerminal': 'Terminali kurpaut',
      'view.nextTerminal': 'Terminali kinga',
      'view.prevTerminal': 'Terminali nani',
      'view.closeTerminal': 'Terminali qumatek',
      'view.terminalSelection': 'Terminali qaaqqerruat komposrit',
      'view.closeTab': 'Tabi qumatek',
      'view.reopenTab': 'Qumatellria tabi qilaut',
      'view.flipPanes': 'Sidaunrii pakallruut',
      'appearance.toggleMode': 'Qaujaq / qungilaq togglek',
      'profile.default': 'Profili qinnguut',
      'profile.switch.1': 'Profili 1 qinnguut',
      'profile.switch.2': 'Profili 2 qinnguut',
      'profile.switch.3': 'Profili 3 qinnguut',
      'profile.switch.4': 'Profili 4 qinnguut',
      'profile.switch.5': 'Profili 5 qinnguut',
      'profile.switch.6': 'Profili 6 qinnguut',
      'profile.switch.7': 'Profili 7 qinnguut',
      'profile.switch.8': 'Profili 8 qinnguut',
      'profile.switch.9': 'Profili 9 qinnguut',
      'profile.switch.10': 'Profili 10 qinnguut',
      'profile.switch.11': 'Profili 11 qinnguut',
      'profile.switch.12': 'Profili 12 qinnguut',
      'profile.switch.13': 'Profili 13 qinnguut',
      'profile.switch.14': 'Profili 14 qinnguut',
      'profile.switch.15': 'Profili 15 qinnguut',
      'profile.switch.16': 'Profili 16 qinnguut',
      'profile.switch.17': 'Profili 17 qinnguut',
      'profile.switch.18': 'Profili 18 qinnguut',
      'profile.next': 'Profili kinga',
      'profile.prev': 'Profili nani',
      'profile.toggleAll': 'Hamma profili qaana togglek',
      'profile.create': 'Profili kurpaut',
      'composer.send': 'Ilauŋriit nallunriit',
      'composer.newline': 'Avtanaq siuq',
      'composer.steer': 'Iglitchiqaq tuqutaq',
      'composer.queue': 'Tirigpalu ittuq',
      'composer.sendQueued': 'Ağanaq tuqutaq',
      'composer.mention': 'Ilaqat, atniqat, URL-at',
      'composer.slash': 'Ilisaġiġich aasit',
      'composer.help': 'Ikayuqatigeq',
      'composer.history': 'Kaagijaq / ulutich',
      'composer.cancel': 'Akunniq · uqsriq'
    },
    title: 'Kikniq shortcuti',
    search: 'Shortcuti qaaktuq…',
    rebind: 'Shortcuti qinnguutek',
    reset: 'Qinngutek qinnguut',
    resetAll: 'Hamma qinngutek',
    pressKey: 'Kikniq tuaten…',
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  fileMenu: {
    revealFileManager: 'Aglura qaneraq-mi',
    revealInSidebar: 'Qaneraqit-punga',
    copyPath: 'Pati-patinga',
    copyRelativePath: 'Pati-patinga qaneraq-mi',
    rename: 'Qaneraqit-punga…',
    delete: 'Qiqpunga',
    renameTitle: 'Qaneraqit-punga',
    renameLabel: 'Qaneraq-mi',
    deleteBody: 'Tauraqsiqata-mi tauraqsiqata, qaneraqit-punga-mi tauraqsiqata.',
    pathCopied: 'Pati-patinga tauraqsiqata.',
    revealFinder: 'Iñuriurqit in Finder',
    revealExplorer: 'Iñuriurqit in File Explorer',
    deleteTitle: name => `Borrar ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop tauraqsiqata.',
    steps: {
      connectingGateway: 'Qaneraqit-punga qaneraqit-punga-mi tauraqsiqata.',
      startingDesktopConnection: 'Qaneraqit-punga tauraqsiqata.',
      loadingSettings: 'OpenAmer savaaq atquti',
      loadingSessions: 'Atani nagaiyaglut atquti',
      startingOpenAmerDesktop: 'OpenAmer Desktop atquti...'
    },
    errors: {
      backendStopped: 'Qaneraqit-punga-mi tauraqsiqata.',
      desktopBootFailed: 'Qaneraqit-punga tauraqsiqata.',
      gatewayConnectionLost: 'Qaneraqit-punga-mi tauraqsiqata.',
      gatewaySignInRequired: 'Qaneraqit-punga-mi tauraqsiqata.',
      ipcBridgeUnavailable: 'Qaneraqit-punga IPC bridge tauraqsiqata.',
      backgroundExited: 'OpenAmer kakii nagai aqattut.',
      backgroundExitedDuringStartup: 'OpenAmer kakii nagai atqutiup aqattut.'
    },
    failure: {
      description: 'Qaneraqit-punga tauraqsiqata. Qaneraqit-punga-mi tauraqsiqata. Qiqpunga-mi tauraqsiqata.',
      remoteTitle: 'Qaneraqit-punga-mi tauraqsiqata.',
      remoteDescription: 'Qaneraqit-punga-mi tauraqsiqata. Qaneraqit-punga-mi tauraqsiqata. Qiqpunga-mi tauraqsiqata.',
      retry: 'Qaneraqit-punga.',
      repairInstall: 'Qaneraqit-punga tauraqsiqata.',
      useLocalGateway: 'Qaneraqit-punga-mi tauraqsiqata.',
      gatewaySettings: 'Qaneraqit-punga-mi tauraqsiqata.',
      back: 'Qaneraqit-punga.',
      openLogs: 'Qaneraqit-punga tauraqsiqata.',
      repairHint: 'Qaneraqit-punga tauraqsiqata. Qaneraqit-punga-mi tauraqsiqata.',
      signOutAndSignIn: 'Qaneraqit-punga-mi tauraqsiqata.',
      remoteFailureHint:
        'Qaneraqit-punga URL-mi tauraqsiqata. Qaneraqit-punga-mi tauraqsiqata. Qaneraqit-punga-mi tauraqsiqata.',
      hideRecentLogs: 'Qaneraqit-punga tauraqsiqata.',
      showRecentLogs: 'Qaneraqit-punga tauraqsiqata.',
      signedInTitle: 'Qaneraqit-punga-mi tauraqsiqata.',
      signedInMessage: 'Qaneraqit-punga-mi tauraqsiqata…',
      signInIncompleteTitle: 'Qautiqpalliaq qailluq',
      signInIncompleteMessage: 'Qautiqpalliaq qailluq',
      signInFailed: 'Qautiqpalliaq qailluq',
      signInToRemoteGateway: 'Qautiqpalliaq qailluq',
      identityProvider: 'Qautiqpalliaq qailluq',
      title: 'OpenAmer aqattaqqai',
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend incluido.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Fallo de arranque de escritorio: ${message}`
  },
  notifications: {
    region: 'Qautiqpalliaq qailluq',
    hide: 'Qautiqpalliaq qailluq',
    show: 'Qautiqpalliaq qailluq',
    clearAll: 'Qautiqpalliaq qailluq',
    dismiss: 'Qautiqpalliaq qailluq',
    details: 'Qautiqpalliaq qailluq',
    copyDetail: 'Qautiqpalliaq qailluq',
    copyDetailFailed: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq',
    backendOutOfDateTitle: 'Qautiqpalliaq qailluq',
    backendOutOfDateMessage: 'Qautiqpalliaq qailluq OpenAmer qautiqpalliaq qailluq qautiqpalliaq qailluq',
    installMethodUnsupportedTitle: 'Qautiqpalliaq qailluq',
    updateOpenAmer: 'Qautiqpalliaq qailluq OpenAmer',
    updateReadyTitle: 'Qautiqpalliaq qailluq',
    seeWhatsNew: 'Qautiqpalliaq qailluq',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT qautiqpalliaq qailluq ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs qailluq ELEVENLABS_API_KEY (401).',
      gatewayAuthFailed: 'Qautiqpalliaq qailluq — qautiqpalliaq qailluq API_SERVER_KEY.',
      methodNotAllowed:
        'Qautiqpalliaq qailluq qautiqpalliaq qailluq (405 Method Not Allowed). Qautiqpalliaq qailluq OpenAmer Desktop.',
      microphonePermission: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      openaiRejectedApiKey: 'OpenAI qailluq API_KEY.',
      openaiTtsNeedsKey: 'OpenAI TTS qautiqpalliaq qailluq VOICE_TOOLS_OPENAI_KEY or OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      couldNotStartSession: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphoneAccessDenied: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphoneConstraintsUnsupported: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphoneFailed: 'Qautiqpalliaq qailluq qailluq.',
      microphoneInUse: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphonePermissionDenied: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphoneStartFailed: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      microphoneUnsupported: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      noMicrophone: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      noSpeechDetected: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      playbackFailed: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      recordingFailed: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      transcriptionFailed: 'Qautiqpalliaq qailluq qautiqpalliaq qailluq.',
      transcriptionUnavailable: 'Tusaq uqayuktut anguktut atanaqqai.',
      tryRecordingAgain: 'Atani tusaqpiqqauri.',
      unavailable: 'Tusaq atanaqqai'
    },
    more: count => `${count} suli ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nutaaq allaŋŋuqtaq${count === 1 ? '' : 's'} piñaqtuq.`,
    native: {
      approvalTitle: 'Tikitunat',
      approveAction: 'Tikituk',
      rejectAction: 'Tiqtuk',
      inputTitle: 'Taisaq taqtunat',
      inputBody: 'OpenAmer qiqaqugut nanuguuq.',
      turnDoneTitle: 'OpenAmer atqut',
      turnDoneBody: 'Qiqaquq qanru.',
      turnErrorTitle: 'Qaqqaurtuq qiqaqut',
      backgroundDoneTitle: 'Kakii nagai atqut',
      backgroundFailedTitle: 'Kakii nagai qiqaqut',
      creditsTitle: 'Uqakti'
    }
  },
  settings: {
    gateway: {
      modeTitle: 'Qala-sauraq',
      localTitle: 'Qala-pijaaq',
      localDesc: 'Qala-pijaaq-kaanngilaq OpenAmer backend-kaanngilaq qajaqsi, piqsirataat taam-llu.',
      inheritTitle: 'Piqsirataat qala-pijaaq',
      inheritDesc: 'Qala-pijaaq-piirraat-kaanngilaq qaulleraaq, piqsirataat qala-pijaaq-llu.',
      remoteTitle: 'Qala-pijaaq-piirraq',
      remoteDesc: 'Desktop qaulleraq-kaanngilaq qala-pijaaq-piirraq-kaanngilaq OpenAmer backend-kaanngilaq qaulleraq.',
      remoteAuthHint:
        'Piqsirataat qala-pijaaq-piirraq OAuth-kaanngilaq naq pittaliq-llu, piqsirataat-piirraq qala-pijaaq-piirraq pittaliq-kaanngilaq.',
      cloudDesc:
        'OpenAmer Cloud-kaanngilaq pittaliq-kaanngilaq, piqsirataat-llu qala-pijaaq-piirraq-llu taam-llu. URL-kaanngiilaq qaulleraq-llu.',
      cloudSignIn: 'OpenAmer Cloud-kaanngilaq pittaliq',
      cloudSignedIn: 'OpenAmer Cloud-kaanngilaq pittaliq-kaanngiilaq',
      cloudNeedsSignIn: 'OpenAmer Cloud-kaanngilaq pittaliq-kaanngilaq qala-pijaaq-piirraq-llu taam-llu.',
      cloudSignedInDesc: 'Pittaliq-kaanngiilaq. Qala-pijaaq-piirraq-llu taam-llu; pittaliq-kaanngiilaq taam-llu.',
      cloudAgentsTitle: 'Qala-pijaaq-piirraq-llu',
      cloudOrgPickerTitle: 'Taam-llu taam-llu',
      cloudOrgSelect: 'Taam-llu',
      cloudOrgChange: 'Taam-llu taam-llu',
      cloudLoadingAgents: 'Qala-pijaaq-piirraq-llu taam-llu…',
      cloudNoAgents: {
        before: 'Qala-pijaaq-piirraq-llu taam-llu. Taam-llu taam-llu.',
        after: ', taam-llu.',
        linkText: 'OpenAmer Uqausiġvik'
      },
      cloudRefresh: 'Taam-llu',
      cloudConnect: 'Qaulleraq',
      cloudConnecting: 'Qaulleraq-taam-llu…',
      cloudDiscoverFailed: 'Qala-pijaaq-piirraq-llu taam-llu OpenAmer Cloud-kaanngiilaq',
      cloudConnectFailed: 'Qala-pijaaq-piirraq-llu taam-llu taam-llu',
      cloudSignInFailed: 'OpenAmer Cloud pittaliq-kaanngiilaq taam-llu',
      cloudSignedOutTitle: 'OpenAmer Cloud pittaliq-kaanngiilaq',
      cloudSignedOutMessage: 'OpenAmer Cloud pittaliq-kaanngiilaq.',
      cloudConnectedTitle: 'Qaulleraq',
      cloudConnectedPill: 'Qaulleraq',
      cloudAgentProvisioning: 'Taam-llu-taam-llu…',
      remoteUrlTitle: 'Qala-pijaaq-URL',
      remoteUrlDesc:
        'Qala-pijaaq-URL-kaanngilaq qala-pijaaq-piirraq-kaanngilaq backend-kaanngilaq. Path taam-llu-llu taam-llu, /openamer taam-llu.',
      probing: 'Qala-pijaaq-piirraq-kaanngiilaq taam-llu…',
      probeError: 'Qala-pijaaq-piirraq-llu taam-llu taam-llu. URL-kaanngiilaq taam-llu — taam-llu taam-llu taam-llu.',
      signedIn: 'Pittaliq-kaanngiilaq',
      signIn: 'Pittaliq',
      loading: 'Takkuugisiiqaa uqaaġiruġiññik takkuu...',
      unavailableTitle: 'Uqaaġiruġiññik takkuut timiññañaḷaat',
      unavailableDesc: 'IPC uqaaġiruġiññik takkuut allanġimalling.',
      title: 'Uqaaġiruġiññik Iñuġiññinaat',
      envOverride: 'env takkuu',
      intro:
        'OpenAmer Desktop ilaŋaŋa ilagput uqaaġiruġiññik takkuu. Kamaiqqaa OpenAmer takkuaaġisiiqaa kamasiqut atułłuki niipiqłuki uqaaġiruġiññik pigirniñaat tusaqłuki. Uqaaġiruġiññik takkuu kamasiqut tusaquqłuki.',
      appliesTo: 'Takkuuguu',
      allProfiles: 'Tallimat pigirniññik',
      defaultConnection: 'Tallimat pigirniññik takkuu inuuqut ipipaġaġimmak.',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elige Usar puerta de enlace predeterminada para eliminar la anulación.`,
      envOverrideTitle: 'Piquqñiit uqurłutit ugrugit tiksiuq ipaqtuq.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL aam OPENAMER_DESKTOP_REMOTE_TOKEN ugrugit ugrusqaqñik ugrusimaniqaq ugrusiq ugruniqaruniaq.',
      cloudTitle: 'OpenAmer Silla',
      cloudSignInTitle: 'OpenAmer Silla',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Qanuiliq: ${status}`,
      signOut: 'Sivumni',
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authTitle: 'Ugguqsiñiq',
      authSignedInPassword: 'Tiksiuq uqautiġvia uqauti aam siunut ugrugit. Kigutiktuŋa; ipaqtuq tikitqaqnik tiktuq.',
      authSignedInOauth: 'Tiksiuq uqautiġvia OAuth ugrugit. Kigutiktuŋa; ipaqtuq tikitqaqnik tiktuq.',
      authNeedsPassword: 'Tiksiuq uqautiġvia uqauti aam siunut ugrugit. Tiksiuq app ugruqsraqnik kigutik.',
      authNeedsOauth: provider =>
        `Esta puerta de enlace usa OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      tokenTitle: 'Ipaqtuq ugrusi',
      tokenDesc:
        'Dashboard ipaqtuq ugrusi REST aam WebSocket unniaruniaq ugrusi. Ugrusimaniqaq ugruq ugruniqaruniaq ugrunian.',
      existingToken: value => `Token existente ${value}`,
      savedToken: 'Ugrusimaniqaq',
      pasteSessionToken: 'Ipaqtuq ugrusiq utqar',
      testRemote: 'Remote tiktuq',
      saveForRestart: 'Tikitqaqnik ugrusimaniqaq',
      saveAndReconnect: 'Ugrusimaniqaq aam tiktuq',
      diagnostics: 'Isiginruq',
      diagnosticsDesc: 'desktop.log uqautiġvia unniaruniaq ittuq — uqautiġvia tikitqaqnik unniaruniaq uttuq.',
      openLogs: 'Uqautiġvia ittuq',
      incompleteTitle: 'Kipuk niqimak napiqtaq',
      incompleteSignIn: 'Kipuk URL-ii ardakni, kipuk-mut aullaqtuġiññi utiġisaa.',
      incompleteToken: 'Kipuk URL-ii ardakni, kipuk-mut aullaqtuġiññi kayumiaq akissuraqaqa.',
      incompleteSignInTest: 'Kipuk URL-ii ardakni, taqtualinni utiġisaa.',
      incompleteTokenTest: 'Kipuk URL-ii ardakni, taqtualinni kayumiaq akissuraqaqa.',
      enterUrlFirst: 'Aullauru URL-ii ardak.',
      restartingTitle: 'Niqimak uqautiguutaarluni',
      savedTitle: 'Niqimak qitighhutik naġijarijari',
      restartingMessage: 'OpenAmer Desktop qitighhutik save-łuk tuqulaqtuqa — shell-aa uvdluk tuqularuq.',
      savedMessage: 'Aningaqtuq restart-mut naġijarijari.',
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Kipuk niqimak utaamiktuq',
      signedOutTitle: 'Piŋirisi',
      signedOutMessage: 'Kipuk niqimak kayumiaq piŋirisaa.',
      failedLoad: 'Niqimak qitighhutik naġijarijaraunait',
      signInFailed: 'Utiġisaruaq naqaunait',
      signOutFailed: 'Piŋirisaruaq naqaunait',
      testFailed: 'Kipuk niqimak taqtualinri naqaunait',
      applyFailed: 'Niqimak qitighhutik atuqtuġinnaunait',
      saveFailed: 'Niqimak qitighhutik naġijarijaraunait',
      sshTitle: 'SSH-mut tuqulaqtuġi',
      sshDesc:
        'OpenAmer SSH-milu ani-ami sinerluta atuutiqpaituq uummi app-mut suliqaytutiluunaq — atuktaunaituq atunnagunainaituq. Host-mut SSH qilluq ikayurunaituq pitquhaqtuq.',
      sshTrustHint: 'Ipaatulugit ilvik-mut kiguti nakuurruq pinnguutit; allannguqtuq.',
      sshHostTitle: 'Ilvik',
      sshHostDesc: 'user@host, aniglu ~/.ssh/config-mut Host alias.',
      sshHostPick: 'Ilvik udlirluk...',
      sshHostPickTitle: 'Ilvik',
      sshHostPickDesc: '~/.ssh/config-mut Host alias, aniglu Custom-kut tassa uqaqtuq.',
      sshHostCustom: 'Custom (atuartit)...',
      sshUserTitle: 'Inuk',
      sshUserDesc: 'Suluq = ~/.ssh/config aniglu tuktuuniaq inuk.',
      sshUserPlaceholder: '~/.ssh/config-milu',
      sshPortTitle: 'Suli',
      sshPortDesc: 'Suluq = 22 aniglu ~/.ssh/config suli.',
      sshKeyTitle: 'Inuuniaraktuq kigutik',
      sshKeyDesc: 'Kiguti tuqaq tirigusi. Suluq = ssh-agent aniglu ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer tirigusi (takutinainaituq)',
      sshOpenAmerPathDesc: 'Ani-ami openamer binary huta tirigusi. Suluq = sakutinaituq.',
      sshOpenAmerPathPlaceholder: 'sakutinaituq',
      sshTestConnection: 'SSH uqaqta',
      sshConnect: 'Akunisiruk',
      sshButtonsHint: 'Sáivu ukiuni tigumiaqtiġa. Ipagtuutikinuta ittuġaarluni.',
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'Ipagtuutaarluniaq SSH host tigumiaqtiġa.',
      sshErrUnreachable: 'SSH atauttimik host-aarpiñuniaq ipagtuutaarluta. Tigu host, port, pisugniat.',
      sshErrAuth:
        'SSH uqautigunniqtaa. Iḷiġvikpiñuniaq ssh-agent (ssh-add) atauttimik ukiuġaulliuniaq IdentityFile ~/.ssh/config — OpenAmer ssh atautsimik atuqtuġaarluni.',
      sshErrHostKey:
        'Host iḷiġvik nutqaqami ipagtuutaarluni CHANGED. Taakpunga iñauniaqtaa, anga ssh-keygen -R <host> utiġñaatipagtuutinik.',
      sshErrNotInstalled:
        'OpenAmer remote host-aarpiñuniaqtuġaarluni. Taisi ipaqtigijik (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) atauttimik OpenAmer path sáivuġa.',
      sshErrPlatform:
        'Uqautillugu remote platform. OpenAmer Desktop SSH mode Linux, macOS, Windows remote host taisiniuġaarluni.',
      sshErrTimeout: 'SSH ipagtuuniqtaa. Host ipagtuutaarlutaarluni.',
      sshErrUpdateRequired: 'OpenAmer remote host-aarpiñuniaq Desktop SSH ipagtuutaarluniaqiniqin.',
      sshErrUnknown: 'SSH ipagtuuniqtaa.'
    },
    toolsets: {
      terminalBackend: {
        sectionTitle: 'Nunamit backend',
        loading: 'Nunamit backend-tun pisquta…',
        failedLoad: 'Terminal backend-tun nallunriitnrilnguutellrua',
        ready: 'Huum',
        needsSetup: 'Naaqerruat',
        unavailable: 'Naaqerruat',
        inUse: 'Aturruat',
        selectedTitle: 'Nauwaat',
        needsSetupHint: 'Nunamit backend-a nallunriitnrilnguuk; setup-ta nallunriitnrilnguq-llu uunaliutruuq.',
        selectedMessage: backend =>
          `Titiġaqviŋmi tiliġutit pakma ${backend}-kun atuqtauyut. Atuġnaqtuq atuġniġni nutaani.`,
        failedSelect: backend => `${backend} niguarunnaŋitchuq`
      },
      loadingConfig: 'Qanuġijauq uŋġit',
      savedTitle: 'Tuktuġaq kaunġit',
      savedMessage: key => `${key} nutaaguqtauruq.`,
      removedTitle: 'Tuktuġaq aŋaaq',
      removedMessage: key => `${key} piiġtauruq.`,
      failedSave: key => `${key} tutquġnaŋitchuq`,
      failedRemove: key => `${key} piiġnaŋitchuq`,
      failedReveal: key => `${key} saqqummiġnaŋitchuq`,
      removeConfirm: key => `${key} .env-miñ piiġḷugu?`,
      set: 'Silaugiaq',
      notSet: 'Silaugiainnaq',
      selectedTitle: 'Auliuriqsraq',
      selectedMessage: provider => `${provider} pakma atuqtauruq.`,
      failedSelect: provider => `${provider} niġuaġnaqsiñŋitchuq`,
      failedLoad: 'Ukiuniqni taqiunauniaruniaq',
      noProviderOptions: 'Ukiut auliuriqsraq ukiutaunait — ukiutauniaruniaq ulluutit.',
      noProviders: 'Auliuriqsraat auliuriqsramiuq ukiut auliuriqsraq.',
      ready: 'Qanittuq',
      needsSignIn: 'Kimiuniaq',
      needsSetup: 'Silaunauniaq',
      openamerIncluded: 'OpenAmer natsiaqpak auliuriqsraq — OpenAmer Portal kimiugiaq.',
      openamerAuthNeededTitle: 'OpenAmer Portal kimiugiaq',
      openamerAuthNeededMessage: provider =>
        `${provider} tutquumaruq, aglaan atulaitchuq OpenAmer isiqvianut isiġiaġviŋñi.`,
      openamerAuthSignIn: 'Kimiugiaq',
      openamerAuthDoneTitle: 'OpenAmer Portal qaniutaa',
      openamerAuthDoneMessage: 'Auliuriqsraq ulluutit qanittutik.',
      openamerAuthFailed: 'OpenAmer Portal kimiuniaq qanittuunnaq',
      noApiKeyRequired: 'API kii qanuunnaq.',
      postSetupHint: step =>
        `Una tunuani savaktuaq atausiġmi iḷḷiñiaġnaqtuq (${step}). Uvani qaritauyami savaktuq — qavsiñik minitchanik sivisutigiyumaruq.`,
      postSetupInstalledHint: 'Aputiaq. Ilanuutit qimariulli.',
      postSetupRun: 'Silaunauniaq',
      postSetupRerun: 'Ilanuutit silaunauniaq',
      postSetupInstalled: 'Aputiaq',
      postSetupRunning: 'Paunerpanik...',
      postSetupStarting: 'Ilisarpanik...',
      postSetupCompleteTitle: 'Paunerpaniqaq',
      postSetupCompleteMessage: step => `${step} iḷḷiñiqsuq.`,
      postSetupErrorTitle: 'Paunerpaniqaq ilaarlutiinullu',
      postSetupErrorMessage: step => `${step} titiqqautai takulugit.`,
      postSetupFailed: step => `${step} iḷḷiñiaġniŋa aullaqtitnaqsiñŋitchuq`,
      webSearchActive: backend => `Pakak: ${backend}`,
      webExtractActive: backend => `Anillak: ${backend}`,
      webCapabilityUnset: 'sivuniruq',
      webUseForSearch: 'Qaniriulluunrit',
      webUseForExtract: 'Alaqtaaulluunrit',
      webUsedForSearch: 'Qanirit backend',
      webUsedForExtract: 'Alaqtaat backend',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider}-m paqitaaŋa qaritauyat ikayuutaanni ${capability}.`,
      failedSelectCapability: provider => `${provider} iḷḷiñaqsiñŋitchuq`,
      loadingModels: 'Model katalugu iqqiqaarullugu...',
      modelSectionTitle: 'Uuktuut',
      modelCount: count => `${count} uuktuut${count === 1 ? '' : 's'}`,
      modelInUse: 'Ullunrit',
      modelDefault: 'ilanrat',
      modelInactiveHint: 'Ilanrat tikiraarluniq modela allanritqaarluniq tusaarluniq.',
      modelSelectedTitle: 'Model allanritqaq',
      modelSelectedMessage: model => `${model} atuġnaqtuq atuġniġni nutaani.`,
      failedSelectModel: model => `${model} niguarunnaŋitchuq`
    },
    closeSettings: 'Sivunga niqqurlugu',
    exportConfig: 'Agglugi tigumiaq',
    importConfig: 'Agglugi uttuaq',
    resetToDefaults: 'Niggikkitugu',
    resetConfirm: 'Iḷaumiaqutat tamana OpenAmer aullaanigut utiqłuraa?',
    exportFailed: 'Isrutaa suli',
    resetFailed: 'Utiqłuraa suli',
    nav: {
      providers: 'Isrutimik',
      providerAccounts: 'Ilagutiit',
      providerApiKeys: 'API uqait',
      providerCustomEndpoints: 'Uqauyiulutik nuqqiq',
      gateway: 'Qillisa',
      apiKeys: 'Asinnguat & Uqait',
      keybinds: 'Qaunngat qulaq',
      keysTools: 'Asinnguat',
      keysSettings: 'Iḷaumiaqutat',
      mcp: 'MCP',
      archivedChats: 'Qanuit isruulutik',
      about: 'Peŋŋivik',
      billing: 'Tollugut',
      notifications: 'Tuŋuvik',
      plugins: 'Iḷaqutiit',
      groups: {
        chat: 'Qalluunat & akatit',
        connect: 'Aaqqiit & qimiqtiit',
        behavior: 'Tiggiq',
        surface: 'Qauqit',
        system: 'Sivunniq'
      },
      appearanceViews: {
        display: 'Taqiq',
        language: 'Uvvaq',
        pet: 'Qanulliq',
        theme: 'Aaqqiit'
      },
      modelViews: {
        main: 'Sivunniq model',
        fallback: 'Aaqqiit model',
        auxiliary: 'Aaqqiit model',
        subagents: 'Sivunniq qauqit',
        moa: 'Model qauqit'
      }
    },
    plugins: {
      title: 'Tasiqqat iḷaqutiit',
      blurb:
        'UI iḷaqutiit tamana app aqutaqtuŋŋulutik — umiaqutiit tiguniaqtuŋŋulutik, imaa desktop-plugins katiqqataat qanuutigaa nuqqiviknik tukiktuŋŋulutik (OpenAmer isrutigaa imaa tuŋuqaaq). Qanuutigaa aniaqtuŋŋuqaa iḷaqutik siniruulutik, isruuqaaq tukiktuŋŋuqaaq.',
      count: n => `${n} ikkunŋaruq`,
      openFolder: 'Iḷaqutiit katiqqataat aqutaqturaa',
      rescan: 'Akisikḷu tigumiik',
      reveal: 'Akisikḷu kaagami katillaa',
      enable: 'Uaaqqisa',
      disable: 'Uaqiit̂aa',
      failed: 'akiqsuq̂aa',
      empty: 'Angutit kisaqikpat. `Quppat kingaq̂ kigumiaqlu allait.',
      kinds: {
        bundled: 'Qulipuaqtuq',
        disk: 'Kaagamin',
        runtime: 'tiempo de ejecución'
      },
      manage: 'Agent plugins atqaqatigi'
    },
    notifications: {
      title: 'Uqaqtuqtuq',
      intro:
        'Uqaqtuqtuq atuqtuaqatigiinneq, imappummi uqaqtuqtuq atuqtuq. `Qakikisarniaqatigiinnia tukisigtuq — kisumiaq takkusut tagiippaa.',
      enableAll: 'Uqaqtuqtuq uaaqqisa',
      enableAllDesc: 'Uqaaqqisa. `Quppat atuqtuq uqaqtuqtuq tigumiai.',
      focusedHint: 'Qatami uqaqtuqtuq `Ukiuqaqmi `OpenAmer ataasi malunnut.',
      kinds: {
        approval: {
          label: 'Tuuqqaisiviaqtuq',
          description: 'Tuuqqaisiviaqtuq kigumiaqatigiinneq `Ukiuqaqmi allait.'
        },
        input: {
          label: 'Ilaqasiviaqtuq',
          description: '`OpenAmer uqaaq tigumiait̂aa kigumiaqatigiinneq kuumiktuq.'
        },
        turnDone: {
          label: 'Tuuqqaqtuq utaqqivugit',
          description: 'Tuuqqait `Ukiuqaqmi allait.'
        },
        turnError: {
          label: 'Tuuqqait akisimariaqtuq',
          description: 'Turn akkamik erneq utiqallineq.'
        },
        backgroundDone: {
          label: 'Iñukiarniaraq taquqartineq.',
          description: 'Kiviuq atuak qungutitaq utiqallineq.'
        },
        credits: {
          label: 'Nigiani tassartut.',
          description: 'Nigani aullartuq uqausianguruni.'
        }
      },
      test: 'Naamangniat paasineq akkineq.',
      testTitle: 'OpenAmer',
      testBody: 'Nisaartut atuak tikitut.',
      testSent: 'Akkitnartineq. Uqausisaq nipiugut, nigini kisngiñiutni tuquutaallu Unuqaqni niuppiunrit.',
      testUnsupported: 'Sikumiaq unupiqaq nisaartut atuak ulluniutiniq.',
      completionSoundTitle: 'Atuak Tugaaq.',
      completionSoundDesc: 'Turn akkamik erneq utiqalluq. Atuaq atuak tugganialutik.',
      completionSoundPreview: 'Tugganialutik.'
    },
    sections: {
      model: 'Uqausiak.',
      chat: 'Atuak.',
      appearance: 'Qungniq.',
      workspace: 'Iñukiarniaq.',
      safety: 'Pilivik.',
      memory: 'Quñiñiġniq & Uqausiak.',
      voice: 'Nisaq.',
      advanced: 'Iñukiq.'
    },
    searchPlaceholder: {
      about: 'OpenAmer Aŋutiñiut esluguak',
      config: 'Nipaat sulusruk...',
      gateway: 'Gateway uqsiruq...',
      keys: 'API kiiyuŋ aniunaarit niusi...',
      mcp: 'MCP uqsiruŋ niusi...',
      sessions: 'Taniutit niusi...'
    },
    modeOptions: {
      light: {
        label: 'Kupkuaq',
        description: 'Kupkuaq mikiqqaaruit'
      },
      dark: {
        label: 'Ubluk',
        description: 'Ubluk mikiqqaaruit'
      },
      system: {
        label: 'Sisipa',
        description: 'Sisipa naalaktu'
      }
    },
    appearance: {
      title: 'Mikiqqaaruit',
      intro: 'Aŋutiñiut mikiqqaaruitut. Kuugaaq atuqaaq kupkuaaruit; mikiqqaaruit atuqaaq niġisa.',
      colorMode: 'Kupkuaq Aŋutik',
      colorModeDesc: 'Tuuqautik mikiqqaaruit tamut niyuqaukuta OpenAmer sisipa uqikka.',
      toolViewTitle: 'Uqtaitut Mikiqqaaruit',
      toolViewDesc: 'Product uqtaitut tukkuaq; sisipa uqikka unikkaaq aŋutik.',
      uiScaleTitle: 'UI Kiikkua',
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      translucencyTitle: 'Uiya Kupkuaaruit',
      translucencyDesc: 'Iñupiat siuneriġisivikput tigumiaqpat. macOS imminu Windows-kku.',
      backdropTitle: 'Katugamut Ullutaq',
      backdropDesc: 'Pupanqaq uqautiruat uqaqaqpalluq.',
      embedsTitle: 'Igluqaġikput',
      embedsDesc:
        'Uqayuqatigun uqayuqauyumi qanuġisivikput sivunpiŋirnik (YouTube, X, ...). Ask-imi ilagivinġikput una; Always-imi atugagauruni; Off-imi uqauniaqtugaa.',
      embedsAsk: 'Preguntar',
      embedsAlways: 'Siempre',
      embedsOff: 'Desactivado',
      embedsReset: (count: number) => `Utiqtit ${count} aŋiqtauŋaruat ${count === 1 ? 'service' : 'services'}`,
      product: 'Producto',
      productDesc: 'Iñutuuqtaq utuqhatuqqauyuni iputinik uqayuqatigun.',
      technical: 'Técnico',
      technicalDesc: 'Uqauyumiqatigiññik imminu uqauyuqartutinik iḷuutinik uqaŋmi.',
      themeTitle: 'Tema',
      themeDesc: 'Desktop piqpalugni. Iḷaŋŋauyaq uqautiruq tautuktuŋa.',
      themeProfileNote: profile => `Guardado para el perfil ${profile} — cada perfil mantiene su propio tema.`,
      installTitle: 'VS Code-mi Isi',
      installDesc:
        'Marketplace isiliuni (nuliagat dracula-theme.theme-dracula) uqaunik nuliuniariumi iñupialuqaq uqtuġisivikni.',
      installPlaceholder: 'saqqiqtitchiri.ilaliussaq',
      installButton: 'Isi',
      installing: 'Isigisagaa...',
      installError: 'Una theme isiruŋnaqtuŋnaq.',
      installed: name => `Instalado “${name}”.`,
      removeTheme: 'Theme Kippaa',
      importedBadge: 'Siunnaaniqtuq',
      pet: {
        title: 'Siku',
        intro:
          'Ukkuqtaak petdex-i atuuttuaq imminiq ilagut tukilikni taqukaa — qanuqtuq tools tamana qanuqtuq, qaujilutaq naniq, naniqtuq ilagut.',
        restartHint:
          'Siku iglurtaa nalliaruq restart — app tamana qanuqtuq feature tauna uingaruaa. Quit kisiuliuktuk OpenAmer, qanirtungnittuk page tauna.',
        on: 'Activado',
        off: 'Desactivado',
        scaleTitle: 'Nani',
        scaleDesc: 'Mascot tauna naniq resiziktuq. Naniq app tamana qanuqtuq.',
        roamTitle: 'Qanirtuk',
        roamDesc: 'Siku tauna tuvunga qanuqtuq window tamana naniq.',
        chooseTitle: 'Siku taakka',
        chooseDesc: 'Akkuqtuq install (naniqtuq) qanuqtuq active.',
        searchPlaceholder: 'Siku sikuuk...',
        unreachable: 'Petdex gallery tamana atuktuq. Connection taakka check kisiuliuktuk page tauna.',
        noMatch: query => `Ninguna mascota coincide con "${query}".`,
        installedTag: 'instalado',
        generatedTag: 'Generado',
        countCapped: (cap, total) => `Mostrando ${cap} de ${total} — escribe para filtrar.`,
        count: n => `${n} qimmiuraq${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Borrar ${name}`,
        deleteTitle: name => `Borrar ${name}?`,
        deleteBody: 'Tauna siku tauna delete kisumiqtuq — reinstall taakka ilagut.',
        deleteConfirm: 'Borrar',
        rename: name => `Renombrar ${name}`,
        renameTitle: 'Siku rename',
        renamePlaceholder: 'Siku taakka name',
        renameSave: 'Aivaut',
        exportPet: name => `${name} annissuŋ`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`,
        noneAvailable: 'Iña pet aivautniaqtaqtuq aŋuktuq.',
        turnOnFailed: 'Pet aivauttuinaqtuq.',
        turnOffFailed: 'Pet tuquttuinaqtuq.'
      },
      themeDescriptions: {
        cyberpunk: 'Neon green black-uni — matrix terminal',
        ember: 'Warm crimson bronze-uni — forge vibes',
        midnight: 'Deep blue-violet cool accent-kaq-uni',
        mono: 'Clean grayscale — minimal focused-uni',
        openamer: 'Glass neutral-kaq OpenAmer blue accent-kaq-uni',
        'openamer-2026': 'Neutral greys, near-black actions, pill composer — 2026 quliqiaq',
        slate: 'Cool slate blue — developer theme'
      },
      themeSearchPlaceholder: 'Themes-ik qavaniq VS Code Marketplace-mik...',
      themeMarketplaceTag: 'VS Code Marketplace-mik'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Savaktarfik',
      version: value => `Iḷusiq ${value}`,
      versionUnavailable: 'Version aivautniaqtaqtuq',
      updates: 'Aiviuyuq',
      checkNow: 'Aivaut aŋuktuq',
      checking: 'Aivaut...',
      seeWhatsNew: 'Tigumiaq aniruqtaq',
      updateNow: 'Aiviut aŋuktuq',
      releaseNotes: 'Aiviuyuq tigumiaq',
      onLatest: 'Version aniruqtaq.',
      installing: 'Aiviut aivauttaqtuq nanuq.',
      cantUpdate: 'Nanuq aivauttuinaqtuq ittuami app.',
      cantReach: 'Iña Server pivuqtuinaqtuq.',
      tapCheck: 'Tuqut "Aivaut aŋuktuq" aivaut.',
      updateReady: count => `Una nueva actualización está lista (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      justNowSuffix: '· nanuqtaq',
      automaticUpdates: 'Aiviuyuq ikpiuraqtaq',
      automaticUpdatesDesc:
        'OpenAmer aiviuyuq aŋuktuq nanuqtaq aivautnaqtuq, tigumiaq aniruqtaq aivauttaqtaq ilisimait.',
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      never: 'umatchamiglu',
      justNow: 'niruktitqup',
      minAgo: count => `${count} minutsit qaangiqtut`,
      hoursAgo: count => `${count} ikaarrait qaangiqtut`,
      daysAgo: count => `${count} uv lut qaangiqtut`
    },
    config: {
      none: "tuk'ut",
      noneParen: "(tuk'ut)",
      builtinOnly: 'Qelluniat tuqutin',
      notSet: 'Nelliaqaniklu',
      commaSeparated: "tuk'aqturugluglutit nauqat",
      loading: 'OpenAmer iḷaganiataaq niqitiktuq...',
      emptyTitle: "Tuk'ut iḷaganiataaq",
      emptyDesc: "Uqaqin nelliaqanik iḷaganiataaq tuk'ut.",
      failedLoad: 'Iḷaganiataaq niqitikluglu',
      autosaveFailed: 'Kaivalliaqanik tuqutin niklu',
      imported: 'Iḷaganiataaq tuqupti',
      invalidJson: 'Iḷaganiataaq JSON ulluaklu',
      keepAwakeTitle: 'Katiyuaq kaunagluglu',
      keepAwakeDesc:
        'Katiyuaq kaunaglugtuq utiqauniaqtuaq niqutitkuan uqaqaitun. Katiyuaq anaruniaqtuaq tuqutin ulluakluglu.'
    },
    credentials: {
      pasteKey: 'Kaivalliaqanik uqaqat',
      pasteLabelKey: label => `Pegar clave ${label}`,
      optional: 'Tuqutin',
      enterValueFirst: 'Nauqat tuqutin niruktitquq.',
      couldNotSave: 'Kaivalliaqanik uqaqat tuquptilu.',
      remove: 'Sanniqu',
      getKey: 'Ilaqsiru Ilaqsirua',
      saving: 'Takkuugisiiqaa'
    },
    envActions: {
      actionsFor: label => `Acciones para ${label}`,
      credentialActions: 'Pingaġiiñaat makpigik',
      manageInKeys: 'Sanniquruuu API Ilaqsirua',
      docs: 'Tagiihat',
      hideValue: 'Iññigigaat Pingaġiit',
      revealValue: 'Sikkaat Pingaġiit',
      replace: 'Takkuu',
      set: 'Siññaġik',
      clear: 'Sanniqu'
    },
    keys: {
      loading: 'API keys and credentials utiñaqtuġaarluni...',
      failedLoad: 'API keys utiñaqtuġaarluta',
      empty: 'Taakpunga category-aarpiñuniaq utiñaqtuġaarluta.'
    },
    mcp: {
      loading: 'MCP servers utiñaqtuġaarluni...',
      failedLoad: 'MCP config utiñaqtuġaarluta',
      nameRequiredTitle: 'Name atuqtuġaagaa',
      nameRequiredMessage: 'MCP server-at config key sáivuġa.',
      objectRequired: 'Server config JSON object atautsimik atuqtuġaagaa',
      invalidJson: 'MCP JSON atuqtuġaarluta',
      saveFailed: 'Sáivuġaarluta',
      removeFailed: 'Naksriar saku',
      gatewayUnavailableTitle: 'Gateway tai',
      gatewayUnavailableMessage: 'MCP unumarlugu anigumut gateway qanuunniaralu.',
      reloadedTitle: 'MCP savut sikuaqut',
      reloadedMessage: 'Sukkuan savut tuggut nutaan utirutaat tuggun.',
      reloadFailed: 'MCP unumarlaramik saku',
      savedTitle: 'MCP server piqsikuq',
      savedMessage: name => `${name} atuutiliġniaqtuq MCP suli aullaqtinneqqippat.`,
      newServer: 'Sukkuan server',
      reload: 'MCP unumaru',
      reloading: 'Unumarlunga...',
      emptyTitle: 'MCP server tai',
      emptyDesc: 'stdio atu HTTP server ullumi, MCP savut tuguartugu.',
      disabled: 'tuqsuait',
      editServer: 'Server tuksanu',
      name: 'Siku',
      serverJson: 'JSON del servidor',
      remove: 'Nak',
      saveServer: 'Server piqsik',
      test: 'Qanuriluta unuksrauniaq',
      testing: 'Unuksrauniaruni...',
      testOk: count => `Conectado — ${count} herramienta${count === 1 ? '' : 's'} disponible`,
      testFailed: 'Sikumik unniaġinartuq',
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} atuqtiliq — atuutiliġniaqtuq nutaanik aullaqtirutini.`,
      serverDisabled: name => `${name} atuqtailiq — atuutiliġniaqtuq nutaanik aullaqtirutini.`,
      toggleFailed: name => `Error al alternar ${name}`,
      tabServers: 'Uqatit',
      tabCatalog: 'Ukkuaraa',
      catalogLoading: 'MCP ukkuaraa paniarunnartuq...',
      catalogLoadFailed: 'MCP ukkuaraa paniarmiit',
      catalogEmpty: 'Ukkuaraa atuġiñniksaitchuuq.',
      catalogInstalled: 'Paniarumiinaq',
      catalogEnabled: 'Piulaqtuq',
      catalogNeedsInstall: 'Kaktukhutaqtuq',
      catalogInstall: 'Panikkuk',
      catalogInstalling: 'Paniarunnartuq...',
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name} ilisarnautinik piqaqtuksaq`,
      catalogEnvRequired: 'Paniarmiñiuk atuġiñniksaq iḷiunartuq.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} atuqtitauruq`,
      statusConnecting: 'Sikumik unniaġunnartuq...',
      statusNeedsAuth: 'Kautakniktaginaqtuq',
      statusError: 'Kikkut',
      statusOff: 'Naktuk',
      allServers: 'Uqatit atutlugit',
      authenticatedTitle: 'Kautakniktaginartuq',
      authenticatedMessage: (server, count) => `${server}: ${count} sanautit`,
      waitingForBrowser: 'Browser aglaaqaummiartuq...',
      authenticate: 'Kautakniktaguk',
      unsavedConnect: 'Sikuqaaqtaq — mcp.json-ii ilaġiniaruk, ilaaniikkun.',
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`,
      noOutput: 'Ikayuutaq unaamik paasai.'
    },
    model: {
      loading: 'Modela uqautigun atuġaaq...',
      appliesDesc: 'Qaqqataagunani uqautigaaq. Composer-mani modela avivikni qaiġutauniaġivik uqausiġuğaaq.',
      provider: 'ipaġnagvigun',
      model: 'modela',
      applying: 'Uqautigaaq...',
      defaultsLabel: 'Anuġautigut',
      reasoning: 'Taikñaġnik',
      reasoningOff: 'Nutqaq',
      defaultsFailed: 'Modela anuġautigut ilaġiniarunnait',
      auxiliaryTitle: 'Avankat modelat',
      resetAllToMain: 'Allanik tuvuġaġmut tuġaaq',
      auxiliaryDesc:
        'Ikayuutaq atuqayut anuġautigunni tuvuġaġuk modelamut atuġaaq. Atuqanmut uumak modela tuġayuk, uqautigunauyaaq.',
      setToMain: 'Tuvuġaġmut tuġaaq',
      change: 'Suliġaaq',
      autoUseMain: 'ikkajuġaaq · tuvuġaġuk modela',
      providerDefault: '(ipaġnagvigun anuġautigun)',
      fallbackAdd: 'Kangnaġuġvik ilaġiniq',
      fallbackEmpty: 'Kangnaġuġvik modelat paasai — anuġautigun modela atuġaaq, nutqaqtuita.',
      notInCatalog: 'provider-ayuñ modeliñ iḷitpiññiña — tuquqtaarutaq backup-mik tuquqtaarutaq.',
      tasks: {
        vision: {
          label: 'Siiḷutaq',
          hint: 'Suliñiñ uqayutin'
        },
        web_extract: {
          label: 'Iñuunait uqayutin',
          hint: 'Page-ñ uqayutin'
        },
        compression: {
          label: 'Uqayutaun',
          hint: 'Uqayutaun'
        },
        skills_hub: {
          label: 'Skills piqsiñiñ',
          hint: 'Skills-taqaq'
        },
        approval: {
          label: 'Kinaagluniñ',
          hint: 'Smart-kinaagluniñ'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP utuqutin'
        },
        title_generation: {
          label: 'Uqayuqiñ',
          hint: 'Session-ut uqayuqat'
        },
        curator: {
          label: 'Tugutilik',
          hint: 'Skills-ut tupiqsariñ'
        }
      },
      moaDesc:
        'Mixture of Agents provider-mi model-itut quliqiaqtuq presets-ik qanulliqtuq. Aggregator-a model-itut qanulliqtuq - tool loop-mi qavaniqtuq, quliqiaqtuq run cost-ik.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) ${provider}-mi qavaniqtuq, main model-mik ittuq.`,
      otherProviders: 'ataraq providers',
      setDefault: 'Default-ik qanulliqtuq',
      addPreset: 'Preset-ik qanulliqtuq',
      addReference: 'Reference model-ik qanulliqtuq',
      aggregator: 'Katitqi'
    },
    providers: {
      connectAccount: 'Account-at kiktuun',
      haveApiKey: 'API key-mik kiktuunaqa?',
      intro:
        'Subscription-mik kiktuunaq — API key-mik nakkaun. OpenAmer browser-kiktuutin tuquqtaarutaq, app-mi unaaqa.',
      connected: 'Kiktuutaq',
      collapse: 'Kuiguk',
      connectAnother: 'Pillugit qaqqat una',
      otherProviders: 'Qaqqat uit',
      disconnect: 'Ukit',
      disconnectInTerminal: 'Ukit (ilimut qungisuummi piugik)',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} aŋalataruq iŋmi CLI-miñ — tavranŋa piiġuŋ.`,
      removeKeyManaged: provider => `${provider} API matuŋautaanik iḷiqsugaq. API Matuŋautiniñ piiġuŋ.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar las credenciales.`,
      removeTerminalRunning: provider => `${provider} aviksiġniŋa titiġviŋmi aullaqtitauruq…`,
      removedTitle: 'Akaunti kikiqtiqtiarit',
      removedMessage: provider => `${provider} piiġtauruq.`,
      failedRemove: provider => `${provider} piiġnaŋitchuq`,
      noProviderKeys: 'Qaqqat API unikaujaqartut una.',
      searchKeys: 'Qaqqatnik ujukhuit...',
      noKeysMatch: 'Qaqqat una ujukhiunniittut.',
      localEndpoint: {
        title: 'Qimughut / sivunniq kugjut',
        description: 'OpenAmer ukiutquqlaagik OpenAI-unermik ingerunat (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Qaqqat kikisimaniqqut...'
    },
    sessions: {
      loading: 'Inuut qimughut ukiatik...',
      archivedTitle: 'Inuut qimughut ukiatik',
      archivedIntro:
        'Inuut qimughut ukiatik isumakhiagik ingerunnak niagianik taamna; kisimaniqqut. Ctrl/⌘-ujjuk inuut ukiatik ingerunnut kikisimaniarluta.',
      emptyArchivedTitle: 'Inuut ukiatik unaqtiqtiarit',
      emptyArchivedDesc: 'Inuut ukiutqugik ingerunnut.',
      unarchive: 'Kikisimaarluta',
      deletePermanently: 'Mittutik kituktug',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kikisimaarit',
      deleteConfirm: title => `"${title}" ataramik piiġḷugu? Una utiqtitchaġnaŋitchuq.`,
      autoArchiveTitle: 'Nuliġviit qayumaniġiit uksaarqiñiktuq',
      autoArchiveDesc:
        'Nuliġviit qayumaniġiit uksaarqiññaqtuq. Ututut nuliġviit auksaaramikkaunġikkuit, imaak aŋaumikkaunġitugu — auksaarniqit nuliġviit uvak aullaqtuq.',
      autoArchiveDaysLabel: 'Auksaarpiñiktuq',
      autoArchiveDaysUnit: 'ukiut qayumaniġi',
      autoArchiveFailed: 'Auksaarqiñiktuq tukkiqaunġit',
      defaultDirTitle: 'Iluviait iluviaat unaqtaq',
      defaultDirDesc:
        'Tikkuġi nuliġviit uvak iluviaat aullaqtuq, maksauk aŋauniñaqtut. Qanuġijauqaunġit tukki, iluviait iluviaait uvangaq.',
      defaultDirUpdated: 'Iluviait iluviaat unaqtaq tukkiit — tikkuġi nuliġvik (Ctrl/⌘+N) qaunġipñiktuq',
      defaultsTo: label => `${label} atuqtauvaniktuq.`,
      change: 'Tukki',
      choose: 'Sivu',
      clear: 'Nakaaq',
      notSet: 'Qanuġijauqaunġit',
      failedLoad: 'Auksaarniqit nuliġviit uŋġitqaunġit',
      unarchiveFailed: 'Auksaaramikkaunġit',
      deleteFailed: 'Nakaaqaunġit',
      updateDirFailed: 'Iluviait iluviaat unaqtaq tukkiqaunġit',
      clearDirFailed: 'Iluviait iluviaat unaqtaq nakaaqaunġit'
    },
    customEndpoints: {
      title: 'Aaqqiit endpoints',
      delete: 'Endpoint aqqiit',
      emptyTitle: 'Endpoint aqqiit',
      emptyDesc: 'OpenAI-compatible endpoint aaqqiit.',
      providerId: 'Tuglautaaq ID',
      endpointUrl: 'Iñiq URL',
      defaultModel: 'Nakuuġnaq Model',
      apiKey: 'API paŋa',
      useForNewChats: 'Qalluunat sivunniq',
      discover: 'Modelit tanrukuhaa',
      newEndpoint: 'Endpoint nutaaq'
    },
    computerUse: {
      checking: 'Computer Use status-kaa qilautellrua…',
      installHint: 'Cua-driver backend-kaq install-kaq machines-kaq calaaqellrua.',
      screenRecording: 'Screen-kaq takulellrua',
      driverHealth: 'Driver-kaq siit-kaa',
      ready: 'Computer Use ready-kaq. Agent-kaq app-kaq capture-kaq aturluku click-kaq calaaqellrua.'
    },
    uninstall: {
      dangerZone: 'Nallunrilnguut zone',
      confirm: 'Uninstall-kaq confirm-kaq',
      action: 'OpenAmer uninstall-kaq',
      guiTitle: 'Chat GUI-lluunani uninstall-kaq',
      guiDesc: 'Desktop app-kaq remove-kaq. OpenAmer agent-kaq, config-kaq, chats-kaq tamarmeng pilruq.',
      guiConsequence: 'desktop Chat GUI (app-kaq data-kaa-llu)',
      liteTitle: 'GUI + agent uninstall-kaq, data-kaq pilruq',
      liteDesc: "App-kaq OpenAmer agent-kaq remove-kaq, wal'uku config, chats, secrets pilruq reinstall-kaq.",
      liteConsequence: 'Chat GUI-kaq OpenAmer agent-kaq (config, chats, secrets pilruq)',
      fullTitle: 'Tamarmeng uninstall-kaq',
      fullDesc: 'App-kaq, agent-kaq, user data tamarmeng remove-kaq - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'TAMARMEK - Chat GUI, OpenAmer agent, config, chats, secrets, logs tamarmeng'
    },
    billingUi: {
      threshold: 'Qitiq',
      thresholdAria: 'Aŋayuqaaq ilaliġvik qitiq',
      reloadTo: 'Reload-kaq',
      reloadToAria: 'Auto-refill reload-kaq amount',
      turnOffQuestion: 'Auto-refill-kaq off-kaq?',
      turnOff: 'Off-kaq',
      disable: 'Ailluni',
      openVerification: 'Verification page-mun ilali',
      dismiss: 'Aiggun',
      waiting: 'Verification link-kaq wait-kaq…',
      verifyToContinue: 'Continue-kaq verification-kaq',
      openPortal: 'Portal ilali',
      currentPlan: 'Plan-kaq kingorna',
      scheduled: 'Ailali',
      downgrade: 'Plan-kaq ailluni',
      backToBilling: 'Billing-mun utega',
      plans: 'Plan-kaq',
      noPlans: 'Maqqi plan-kaq tunluku-gaq change-kaq-gaq tunluki.',
      tryAgain: 'Aalluni qailluni'
    },
    memoryProvider: {
      loadFailed: error => `Qauyimaġniq tuglautaaq naġġuġutit atqaiġuŋitchut: ${error}`,
      retry: 'Aalluni',
      loading: 'Memory provider settings-kaq load-kaq…',
      settingsTitle: label => `${label} naqitaqsit`,
      pillSet: label => `${label} naqitaqtaq`,
      pillUnset: label => `${label} naqitaqtaŋitchuq`,
      fullConfig: 'Config-kaq full-kaq…'
    }
  },
  skills: {
    tabSkills: 'Ilaliuat',
    tabToolsets: 'Nunamit',
    tabHub: 'Hub pisquta',
    all: 'Aklasi',
    searchSkills: 'Ilaliuatun pisquta…',
    searchToolsets: 'Nunamitun pisquta…',
    refresh: 'Ilaliuat piqquta',
    refreshing: 'Ilaliuat piqquta',
    loading: 'Ilaliuat nunii…',
    noSkillsTitle: 'Ilaliuat-unatek pisquta',
    noSkillsDesc: 'Ungaak atuq ylluni ylluni pisquta ylluni tamarmeng qaqquta.',
    noToolsetsTitle: 'Nunamit-unatek pisquta',
    noToolsetsDesc: 'Ungaak atuq ylluni pisquta.',
    noDescription: 'Naaqerruat.',
    configured: 'Nauwaat',
    needsKeys: 'Apiḷaḷat-unatek',
    visionModelHint:
      'Vision nunii-ta auxiliary model configuration-ki pitqaquta — image-capable model-ka ataat here, per-provider-ki-llu.',
    visionModelLink: 'Settings → Models-ki vision model-a qaaqquta',
    skillsLoadFailed: 'Ilaliuat nallunriitnrilnguutellrua',
    toolsetsRefreshFailed: 'Nunamit piqqunrilnguutellrua',
    skillEnabled: 'Ilaliuaq aturruat',
    skillDisabled: 'Ilaliuaq qaunrilnguutellrua',
    toolsetEnabled: 'Nunamit aturruat',
    toolsetDisabled: 'Nunamit qaunrilnguutellrua',
    sortMostUsed: 'Aklasi aturaq',
    sortMostUsedDesc: '↓ Aklasi aturaq',
    sortLeastUsedAsc: '↑ Aklasi aturaq-llu nallunait',
    enableAll: 'Aklasi aturruat',
    disableAll: 'Aklasi qaunrilnguutellrua',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} savautit katitikkat ikitkauyut`,
    configureToolset: label => `Iḷuaqsaġuŋ ${label}`,
    toggleToolset: label => `Ikittaġuŋ/qamittaġuŋ ${label} savautit katitaŋat`,
    appliesToNewSessions: name => `${name} atuġnaqtuq atuġniġni nutaani.`,
    failedToUpdate: name => `${name} nutaanġuqtirunnaŋitchuq`,
    sortAlpha: 'A-miñ Z-mun',
    disableUnused: 'Ullunniaqtaaritluunaq',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} nutaanġuqtitkauq atuġniġnun nutaanun.`,
    bulkNoChange: 'Allanit atuqaarlutaqtuq.',
    usageCount: count => `atuqtauruq ${count}×`,
    provenance: {
      agent: 'Iqqiqaarlutaq',
      bundled: 'Ilanruat',
      hub: 'Katimmavik'
    },
    emptyNoneFound: noun => `${noun} naninngitchuq`,
    emptyNothingMatches: query => `Sunauvvaunniiñ “${query}”-mun nalaunġitchuq.`,
    emptyNoneAvailable: noun => `${noun} suli piqangitchuq.`,
    changesApplyNewSessions: 'Siiḷipuŋmi nutaat qaamasuŋalu.',
    skillUpdated: 'Ublaaqtuŋa sulaqiñaqtuŋa.',
    edit: 'Allait',
    archive: 'Ublaaq',
    skillArchivedTitle: 'Ublaaqtuŋa ublaqtuŋa.',
    skillArchivedMessage: 'openamer curator restore-niittuŋa.',
    hub: {
      searchPlaceholder: 'Ublaaqtaat qaamalu sikutaat.',
      search: 'Katiq',
      searching: 'Katiqtuq...',
      connectingHubs: 'Ublaaqtaat qaamalu kipluŋa...',
      connectedHubs: 'Kipluŋa qaamalu:',
      featured: 'Sulaaqataat ublaaqtaat',
      landingHint: 'Qaamalu sikutaat naalagiyunniit ublaaqtaat ilisimaniinnani GitHub-mani, qaamalu inuugniaġunnani.',
      noResults: 'Qaamalu ublaaqtaat aatlugait.',
      resultCount: (count, ms) => `${count} nanisaq${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Piviksraq nunguttuq: ${sources}`,
      installed: 'Sikutaqtuŋa',
      install: 'Siku',
      installing: 'Sikuituq...',
      uninstall: 'Nakku',
      uninstalling: 'Nakkuituq...',
      updateAll: 'Sikutaqtuŋa sulaqiñaqtuŋa.',
      updating: 'Atuqtaartut...',
      preview: 'Quliurit',
      scan: 'Tutusiga',
      scanning: 'Tutusijut...',
      close: 'Apiglu',
      files: 'Sikuat',
      noReadme: 'Unikaniarniqaq SKILL.md quliurit tiinniinaqpait.',
      trust: {
        builtin: 'Ukiugaaq',
        trusted: 'Sikuq',
        community: 'Iglagiat'
      },
      verdictSafe: 'Aanniq',
      verdictCaution: 'Piqujaaq',
      verdictDangerous: 'Piujararaan',
      policyAllow: 'Atuqtaartuinni aglaaq',
      policyAsk: 'Atuqtaartuinni quliurit',
      policyBlock: 'Ukiugaarnirmat atuqtaartuinni tukkuglu',
      findings: count => `${count} nanisaq${count === 1 ? '' : 's'}`,
      noFindings: 'Nukiuraanupaq ittuqtiinnaqpait.',
      installStarted: name => `Iḷḷigaa ${name}...`,
      uninstallStarted: name => `Piiġaa ${name}...`,
      updateStarted: 'Atuqtaartut unikaniagiat atuqtaarturit...',
      actionFailed: 'Unikaniarniqtuinni tukkuinni piuujararaaqqittuq',
      actionLog: 'Tukkuinni ukiutaaq',
      loadFailed: 'Skill hub ulakpaktulugani ulagtiiqmani',
      previewFailed: 'Skill taqrumiaqan ulagtiiqmani',
      scanFailed: 'Sikunnialik scan ulagtiiqmani',
      searchFailed: 'Hub usriq ulagtiiqmani'
    },
    tabPlugins: 'Plugin-at',
    searchPlugins: 'Plugins suarneq...',
    pluginsCount: n => `${n} ilaliutit`,
    pluginsEmptyTitle: 'Plugins-ŋunani',
    pluginsEmptyDesc: 'Plugins-ŋunani',
    pluginsNoMatch: 'Waten plugin-ka qaillun aturluku',
    pluginsLoadFailed: 'Plugin-ka load-nerrukan',
    pluginsInstall: 'Install-a',
    pluginsInstallOk: name => `Plugin "${name}" ittuq`,
    pluginsInstallFailed: 'Install-nerrukan',
    pluginsInstallPlaceholder: 'owner/repo ualiq https://github.com/owner/repo',
    pluginsRescan: 'Rescan-a',
    pluginsRescanFailed: 'Rescan-nerrukan',
    pluginsStatusDisabled: 'Aturrukan',
    pluginsStatusEnabled: 'Qilrukan',
    pluginsSearchFailed: 'GitHub search-nerrukan',
    pluginsDiscoverAction: query => `GitHub-mi "${query}" aivigivut`,
    pluginsDiscoverResults: (n, query) => `${n} piqputit taaggaaqtut openamer-plugin-mik "${query}"-mun`,
    pluginsDiscoverEmpty: query =>
      `GitHub-mi "${query}" ittuq-aq — aivigivut openamer-plugin topic-at ittuq, GitHub aivigivut rate limited. Owner/repo-mik ittuq-aq install-igivut.`,
    pluginsStatusInactive: 'atitit',
    pluginsToggleFailed: 'Plugin state-mik aivigivut'
  },
  preview: {
    largeTitle: 'Kunun fili pułruq.',
    previewAnyway: 'Nauwan pisquta.',
    truncated: '512 KB tammaun nunguun.',
    noInlineTitle: 'In-line preview nunguun.',
    edit: 'Allak',
    editing: 'Allaraq',
    unsavedChanges: 'Waten-llu qilruuq.',
    diskChangedTitle: 'Fili disk-mi allrakkaa.',
    diskChangedBody: 'Ima fili-kaq allrakkaa. Kina version-im itqun, discards-llu qiluni reload-aq?',
    overwrite: 'Qiluni',
    discardReload: 'Qiluni & tunriluni',
    console: {
      deselect: 'Entry-kaq nunguni',
      select: 'Entry-kaq sali',
      copyFailed: 'Console output-kaq copy-nallruuq.',
      copyEntry: 'Kina entry-kaq copy.',
      sendEntry: 'Kina entry-kaq chat-una yuit.',
      resize: 'Preview console-kaq allrak.',
      title: 'Nauwa Console',
      sendToChat: 'Chat-una yuit.',
      copySelected: 'Selected-kaq clipboard-un copy.',
      copyAll: 'Tamarmeng clipboard-un copy.',
      clear: 'Pimpiyaa',
      empty: 'Console message-t pisquta nunguun.',
      promptHeader: 'Nauwa Console:',
      sentTitle: 'Chat-una yuitruuq.',
      messages: count => `${count} console apuniit`,
      selected: count => `${count} toqhatchuaq`,
      copy: 'Copyaq',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} ikneqafiga composer-munani`
    },
    web: {
      appFailedToBoot: 'Preview app boot-nallruuq.',
      serverNotFound: 'Server-kaq nauwaaqellruuq.',
      failedToLoad: 'Preview load-nallruuq.',
      tryAgain: 'Aksaa',
      restarting: 'OpenAmer tunrakkaa...',
      askRestart: 'OpenAmer-una server tunrakkellruuq.',
      restartingTitle: 'Preview server tunrakkaa.',
      restartingMessage: 'OpenAmer background-i taquta. Progress-kaq preview console-una nauwaa.',
      restartFailed: 'Server tunrakkanallruuq.',
      hideConsole: 'Nauwa Console killi.',
      showConsole: 'Nauwa Console nunguni.',
      hideDevTools: 'Nauwa DevTools killi.',
      openDevTools: 'Nauwa DevTools aiguni.',
      unknownError: 'Miannguut error.',
      lookingRestart: taskId => `OpenAmer preview server-mik qasirnituq (${taskId})`,
      startRestartFailed: message => `Server qasirnituq qasirnituq: ${message}`,
      finishedRestarting: message => `OpenAmer preview server-mik qasirnituq${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server qasirnituq qasirnituq: ${message}`,
      restartedTitle: 'Preview server qasirnituq',
      reloadingNow: 'Preview qasirnituq.',
      restartFailedTitle: 'Preview qasirnituq qasirnituq',
      restartFailedMessage: 'OpenAmer server-mik qasirnituq qasirnituq.',
      stillWorking: 'OpenAmer qauyutsiqtuq, uaqtuq qasirnituq. Server command foreground-mi qauyutsiqtuq.',
      workspaceReloading: 'Workspace qauyutsiqtuq, preview qasirnituq',
      fileChanged: url => `File qauyutsiqtuq, preview qasirnituq: ${url}`,
      filesChanged: (count, url) => `${count} file allrakqellrua, preview-ka kangru-lluku: ${url}`,
      watchFailed: message => `Preview file qauyutsiqtuq qasirnituq: ${message}`,
      moduleMimeDescription:
        'Module scripts MIME type-mik qauyutsiqtuq. Static file server Vite/React app-mik qauyutsiqtuq project dev server-mik qauyutsiqtuq.',
      loadFailedConsole: (code, message) => `Load qasirnituq${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Preview page-muu qasirnituq.',
      openTarget: url => `Aatchu ${url}`,
      fallbackTitle: 'Qauyautigun'
    },
    tab: 'Nallun',
    closeTab: label => `Maltaq ${label}`,
    closeOthers: 'Maltaq ellamtaat',
    closeToRight: 'Maltaq kiimi',
    closeAll: 'Maltaq tamallik',
    closePane: 'Maltaq nallun ilaani',
    loading: 'Nallun aiggluku',
    unavailable: 'Nallun naaqerru',
    opening: 'Kaffaaqut...',
    hide: 'Hamaaq',
    openPreview: 'Qauqiqiaqtuq',
    openInBrowser: 'Browser-mi qauqiqiaqtuq',
    linkHint: '⌘/Ctrl-click qauqiqiaqtuq',
    sourceLineTitle: 'Click-iaq qanilluqtut · shift-click qanilluqtut · drag composer-mu',
    source: 'TUPALIAQ',
    renderedPreview: 'QAUQIQIAQ',
    diff: 'KIVIAQ',
    unknownSize: 'ataqiaq qauqiqtuq',
    binaryTitle: 'Binary file-aq qauqiqtuq',
    binaryBody: label => `Previewing ${label} qauqiqtuq unreadable text.`,
    largeBody: (label, size) => `${label} ${size}. OpenAmer 512 KB-mi qauqiqtuq.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} suli context-nguġlugu ilaanniġlugu atuġnaqtuq.`,
    saveFailed: message => `Saviqtuq: ${message}`
  },
  assistant: {
    tool: {
      actions: {
        ranCode: 'Code kallruqtaa',
        runningCode: 'Script pialellria',
        searching: 'Qiniqniq',
        ran: 'Savaaqsimaaq',
        running: 'Savaaqtuq',
        read: 'Siiqtuq',
        reading: 'Siiqtuaq',
        opened: 'Qaaqtaa',
        opening: 'Qaaqtuq',
        failedToOpen: 'Qaaqsiichuunrilku',
        searched: 'Qilautellruuq'
      },
      prefixes: {
        browser: 'Browser-artuun',
        web: 'Web-aruqta'
      },
      titles: {
        browser_click: {
          done: 'Page element clicktaa',
          pending: 'Page element clickellria',
          pendingAction: 'Clickellria'
        },
        browser_fill: {
          done: 'Form field filltaa',
          pending: 'Form field fillellria',
          pendingAction: 'Fillellria'
        },
        browser_navigate: {
          done: 'Page opentaa',
          pending: 'Page openellria',
          pendingAction: 'Openellria'
        },
        browser_snapshot: {
          done: 'Page snapshot capturetaa',
          pending: 'Page snapshot captureellria',
          pendingAction: 'Captureellria'
        },
        browser_take_screenshot: {
          done: 'Screenshot capturetaa',
          pending: 'Screenshot captureellria',
          pendingAction: 'Captureellria'
        },
        browser_type: {
          done: 'Page typetaa',
          pending: 'Page typeellria',
          pendingAction: 'Typeellria'
        },
        clarify: {
          done: 'Question asktaa',
          pending: 'Question askellria',
          pendingAction: 'Askellria'
        },
        cronjob: {
          pending: 'Cron job scheduleellria',
          pendingAction: 'Scheduleellria',
          done: 'Cron savaq'
        },
        edit_file: {
          done: 'File edittaa',
          pending: 'File editellria',
          pendingAction: 'Editellria'
        },
        execute_code: {
          done: 'Code kallruqtaa',
          pending: 'Script pialellria',
          pendingAction: 'Script pialellria'
        },
        image_generate: {
          done: 'Image generatetaa',
          pending: 'Image generateellria',
          pendingAction: 'Generateellria'
        },
        list_files: {
          done: 'Files listtaa',
          pending: 'Files listellria',
          pendingAction: 'Listellria'
        },
        patch: {
          done: 'Fiilaq patchaqsimaaq',
          pending: 'Fiilam patchaqniŋa',
          pendingAction: 'Patchaqniq'
        },
        read_file: {
          done: 'Fiilaq naqitqaa',
          pending: 'Fiilam naqitniŋa',
          pendingAction: 'Naqitniq'
        },
        search_files: {
          done: 'Fiilat qiniqsimaut',
          pending: 'Fiilat qiniqniŋa',
          pendingAction: 'Qiniqniq'
        },
        session_search_recall: {
          done: 'Sisina quliaqtuat qiniqsimaaq',
          pending: 'Sisina quliaqtuat qiniqniŋa',
          pendingAction: 'Qiniqniq'
        },
        terminal: {
          done: 'Komand savaaqsimaaq',
          pending: 'Komand savaaqtuq',
          pendingAction: 'Savaaqtuq'
        },
        todo: {
          done: 'Tudut nutaaġsimaut',
          pending: 'Tudut nutaaġniŋa',
          pendingAction: 'Nutaaġniq'
        },
        vision_analyze: {
          done: 'Asugruaq analysiġsimaaq',
          pending: 'Asugruam analysiġniŋa',
          pendingAction: 'Analysiġniq'
        },
        web_extract: {
          done: 'Ueb-paij naqitqaa',
          pending: 'Ueb-paij naqitniŋa',
          pendingAction: 'Naqitniq'
        },
        web_search: {
          done: 'Ueb qiniqsimaaq',
          pending: 'Ueb qiniqniŋa',
          pendingAction: 'Qiniqniq'
        },
        write_file: {
          done: 'Fiilaq edit-aqsimaaq',
          pending: 'Fiilam edit-aqniŋa',
          pendingAction: 'Edit-aqniq'
        }
      },
      code: 'Koodii',
      copyCode: 'Koodii assilillugu',
      renderingImage: 'Asigaa saniuma',
      copyOutput: 'Aniaġaa assilillugu',
      copyCommand: 'Tiliuġut assilillugu',
      copyContent: 'Imaġaa assilillugu',
      copyUrl: 'URL assilillugu',
      copyResults: 'Kisitchiġiñiq assilillugu',
      copyQuery: 'Apeqqutaq assilillugu',
      copyFile: 'Fiili assilillugu',
      copyPath: 'Aqqut naunaq',
      outputAlt: 'Saviaksram aniqtaa',
      rawResponse: 'Nagru kiu',
      copyActivity: 'Savaktuaq naunaq',
      recoveredOne: 'Utiiqtuaq atausiq tikku aŋusimaitchum kinguni',
      recoveredMany: count => `Utiiqtuaq ${count} tikku aŋusimaitchum kinguni`,
      failedOne: 'Atausiq tikku aŋusimaitchuq',
      failedMany: count => `${count} tikku aŋusimaitchuq`,
      statusRunning: 'Savaqtuq',
      statusError: 'Piyuktuq',
      statusRecovered: 'Utiiqtuaq',
      statusDone: 'Naammaktuq',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Yaqutaquk ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Yaqutaquk ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'tallur session',
      showEarlier: 'tallur tallur tallur',
      loadingResponse: 'OpenAmer tallur tallur',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Sinniaq',
      today: time => `Unani, ${time}`,
      yesterday: time => `Yestere, ${time}`,
      copy: 'Kopy',
      refresh: 'Yokhaŋ',
      moreActions: "Yuat'ungrilka",
      branchNewChat: 'Nutaraunrilka qanruti',
      dismissError: "Yaqut'ellrua",
      readAloudFailed: 'Yauraitellrua yamekallrua',
      preparingAudio: 'Yuaraitellrua...',
      stopReading: "Yauraitellrua yaget'ellrua",
      readAloud: 'Yauraitellrua',
      editMessage: 'Taqiqsi',
      expandMessage: 'Aaqqiuraq',
      scrollToBottom: 'Aniqiaq qatutit',
      stop: 'Aaqqiuraq',
      restorePrevious: 'Uvayuq qatutit',
      restoreCheckpoint: 'Uvayuq qatutit',
      restoreFromHere: 'Uvayuq qatutit — qatutit qatutit',
      restoreTitle: 'Uvayuq qatutit?',
      restoreBody: 'Taqiqsi qatutit qatutit, qatutit qatutit.',
      restoreConfirm: 'Uvayuq & qatutit',
      restoreNext: 'Uvayuq qatutit',
      goForward: 'Aniqiaq',
      sendEdited: 'Nallunriaq allrakhaa nallunriit',
      attachingFile: "Ilali'qa…"
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway una taqellruuq',
      sendFailed: 'Naaqerru nallunriaq nallunriitruuq',
      run: 'Pissu',
      command: 'Kalleq',
      moreOptions: 'Naaqerru atqamun ilali',
      allowSession: 'Naaqerru kina',
      alwaysAllowMenu: "Naaqerru sua'p…",
      jumpToApproval: 'Naaqerru piqnaq',
      reject: 'Qilru',
      alwaysTitle: "Kalleq kina sua'p naaqerru?",
      alwaysDescription: pattern =>
        `Uuna ${pattern} pattern-im ~/.openamer/config.yaml-muu. OpenAmer qanruqtuq qanruyutitut — qanruyutitut qanruyutitut.`,
      alwaysAllow: 'Qanruti-llu qaaquta'
    },
    clarify: {
      notReady: 'Clarify request-llu qilaut',
      gatewayDisconnected: 'OpenAmer gateway-llu qaaquta-llu tunlukuq',
      sendFailed: 'Clarify response-llu qaayagaqellruuq',
      loadingQuestion: 'Question-llu allrak-llu qilaut…',
      other: 'Haan (naaqerruuten)',
      placeholder: 'Naaqerruuten…',
      skip: 'Yaqulleq',
      skipped: 'Yaqullruuq',
      continueLabel: 'Ilali',
      lateAnswer: (question, choice) => `Re: "${question}" — uani-llu nangneqsua: ${choice}`,
      lateAnswerTip: 'Tamatum una kiñiqtuġuk talġiġuinnaq',
      lateAnswerHint: 'Una aperiḷḷiaq utaqqijunnaġuq. Piḷḷaġuŋ una kiñiqtuġuk talġiġuinnaq.'
    }
  },
  desktop: {
    sessionUnavailable: 'Session-lu unuunrua',
    createSessionFailed: 'Maa session amalerrua',
    promptFailed: 'Prompt nallunrua',
    providerCredentialRequired: 'Provider credential-llu aiyagaq, tuaaten chat-llu first message-llu aiyagalerruagaq.',
    emptySlashCommand: 'Slash command-llu manruuq',
    desktopCommands: 'Desktop-llu command-llu',
    yoloArmed: 'YOLO taam chat-llu-mi akulautrua',
    yoloOff: 'YOLO aigruq',
    yoloToggleFailed: 'YOLO allrakun atigruqunrilkuq',
    unknownProfile: 'Profile suma qaajuqunrilkuq',
    setProfileFailed: 'Profile-lu allrutaamunrilkuq',
    sttDisabled: 'Speech-to-text-lu settings-llu-mi allrakunrilkuq.',
    stopFailed: 'Stop nallunrua',
    regenerateFailed: 'Regenerate nallunrua',
    editFailed: 'Edit nallunrua',
    resumeFailed: 'Resume nallunrua',
    resumeStrandedTitle: 'Taam session-llu load allrakunrilkuq',
    resumeStrandedBody:
      'Taam session-llu connection-llu nallunrua, automatic retry-llu nallunrua. Gateway-llu qaillun, tuaaten try again.',
    resumeRetry: 'Try again',
    nothingToBranch: 'Branch-nrilkuq',
    branchNeedsChat: 'Chat-llu alerrlukuqunrilkuq, tuaaten branch.',
    branchStopCurrent: 'Taam chat branch-llu, tuaaten current turn-llu stop.',
    branchNoText: 'Taam message-llu text-llu branch-nrilkunrit.',
    branchFailed: 'Branch nallunrua',
    deleteFailed: 'Delete nallunrua',
    archived: 'Archive-nrua',
    archiveFailed: 'Archive allrakunrilkuq',
    cwdChangeFailed: 'Working directory allrakun atigruqunrilkuq',
    cwdStagedTitle: 'Working directory staged-nrua',
    cwdStagedMessage: 'OpenAmer Desktop-llu restart-kellrua, taam active session-llu cwd change-llu apply-llu.',
    modelSwitchFailed: 'Model allrakun atigruqunrilkuq',
    sessionExported: 'Session export-nrua',
    sessionExportFailed: 'Session export allrakunrilkuq',
    imageSaved: 'Sikuŋa save-nrua',
    downloadStarted: 'Download alerrua',
    restartToUseSaveImage: 'OpenAmer Desktop-llu restart-kellrua, Save Image-llu aturlukuq.',
    restartToSaveImages: 'OpenAmer Desktop-llu restart-kellrua, sikuŋan save-llu.',
    imageDownloadFailed: 'Sikuŋa download nallunrua',
    audioReadFailed: 'Aaqqiaqtuq qitutit',
    skillCommandsAvailable: count => `${count} skill-ik ataqiqtuq`,
    warningLine: message => `qaujimajutuq: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} qitutit`,
    yoloTitle: 'YOLO',
    profileStatus: current => `Profile: ${current}. /profile <atqaq> imaq "New session" ataqiqtuq`,
    noProfileNamed: (target, available) => `Profile "${target}" ittuq. Ataqiqtuq: ${available}`,
    newChatsProfile: name => `New chats profile ${name} ataqiqtuq`,
    sessionBusy: 'Session qitutit',
    branchTitle: n => `Allaŋa: Iḷagiññaq #${n}`,
    openImage: 'Aŋalatchiaq ummuġi',
    downloadImage: 'Aŋalatchiaq aaqqi',
    savingImage: 'Aŋalatchiaq piġaiññaq',
    imagePreviewFailed: 'Aŋalatchiaq qauġaqtuq aflaġtuq',
    imageAttach: 'Aŋalatchiaq ilali',
    imageWriteFailed: 'Aŋalatchiaq diskiŋmun titiraq aflaġtuq.',
    imageAttachFailed: 'Aŋalatchiaq ilali aflaġtuq',
    attachImages: 'Aŋalatchiat ilalit',
    clipboard: 'Klippipuut',
    noClipboardImage: 'Klippipuumi aŋalatchiaq piyauŋitluni',
    clipboardPasteFailed: 'Klippipuumit ilali aflaġtuq',
    dropFiles: "Neq'aqaaŋ nuniiqtuat",
    handoff: {
      pickPlatform: 'Naaqerrua nallunrit',
      success: platform => `${platform}-mun tunuuyaq. Uvani qakugu aqqitqivik.`,
      systemNote: platform => `↻ ${platform}-mi aalliaqtuq — qanuqpunniqutik aalliaqtuq.`,
      failed: error => `Aalliaqtuq qanulliaq: ${error}`,
      timedOut: 'Gateway-mun wait-aqellrua. `openamer gateway` qanrutet?'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway ilaŋitchuq',
    sudoSendFailed: 'Sudo paasuaq aġlaġisimaitchuq',
    secretSendFailed: 'Sikrit aġlaġisimaitchuq',
    sudoTitle: 'Administrator paasuaq',
    sudoDesc:
      'OpenAmer aqtuqtuq sudo paasuaq atuġlugu aqtuvak komand savaaqtittinġaġlugu. Local agent-nun kisimi aġlaġtaasuq.',
    sudoPlaceholder: 'sudo paasuaq',
    secretTitle: 'Iglunnuaq piqqusaq piqqusaq',
    secretDesc: 'OpenAmer credential-ik piqqusaq piqqusaq',
    secretPlaceholder: 'iglunnuaq ataqiq'
  },
  common: {
    apply: 'Haktug',
    back: 'Taivik',
    save: 'Kaivik',
    saving: 'Kaivir...',
    cancel: 'Agtat',
    change: 'Aultu',
    choose: 'Taimar',
    clear: 'Anuq',
    close: 'Isri',
    collapse: 'Ispik',
    confirm: 'Taqqur',
    connect: 'Atautchi',
    connecting: 'Atautchir...',
    continue: 'Aturlu',
    copied: 'Kaivigtuq',
    copy: 'Uqsu',
    copyFailed: 'Kaivik pigiqtuq',
    delete: 'Aqsaaq',
    docs: 'Tusaquk',
    done: 'Kaskaaq',
    error: 'Suliq',
    expand: 'Uqsiurqi',
    failed: 'Pugusitaq',
    formatJson: 'Tunusait JSON',
    free: 'Taŋatapkaq',
    loading: 'Uniksiuni...',
    notSet: 'Aŋmiktitnaq',
    refresh: 'Tautiurqi',
    remove: 'Kautqi',
    replace: 'Atukauriq',
    retry: 'Tapatmiqsriq',
    run: 'Pisaq',
    send: 'Iñurqi',
    set: 'Aŋmiktit',
    skip: 'Kuiqat',
    update: 'Uqsiuniaq',
    tryHint: term => `Prueba “${term}”`,
    on: 'Iñu',
    off: 'Kajña'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo — pantalla remota detectada (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer qanruutit turaqquq',
    titleProvider: provider => `Sin créditos — ${provider}`,
    fallbackMessage: 'Qanisaqutin qanruutit turaqquq. Qanruutit kiaqutin.',
    openBilling: 'Qanruut kiaquti',
    addCredits: 'Qanruutit kiaqutin',
    dismiss: 'Mianiq'
  },
  titlebar: {
    hideSidebar: 'Nani kellu',
    showSidebar: 'Nani iku',
    search: 'Nunami',
    searchTitle: 'Nunami kiluami, ikuami, tuqutami',
    swapSidebarSides: 'Nani tuquruti',
    swapSidebarSidesTitle: 'Kiluami mak nunami tuquruti',
    hideRightSidebar: 'Nani naa kellu',
    showRightSidebar: 'Nani naa iku',
    muteHaptics: 'Tiiqniq kellu',
    unmuteHaptics: 'Tiiqniq iku',
    openSettings: 'Suliat kiaquti',
    openStarmap: 'Tunumtu tuqupat kiaquti',
    openKeybinds: 'Qanru anu tuqutat',
    layoutEditor: 'Tikurpat tuqurpat',
    layoutEditorTitle: 'Tikurpat tuqurpat — ⌘-click tikurpat tuquruti',
    minimize: 'Iñuqluku',
    maximize: 'Yuarrluku',
    closeWindow: 'Wattiqa'
  },
  language: {
    label: 'Uqartuq',
    description: 'Uqartua ilisaġiġiuvaat taatkaa ittuunnaq.',
    saving: 'Uqartua savakkaa...',
    saveError: 'Uqartua auliuraq',
    switchTo: 'Uqartua taaqqiḷḷugu',
    searchPlaceholder: 'Uqartut tigumiaq...',
    noResults: 'Uqartuq nanuqlutaq'
  },
  starmap: {
    title: 'Savut aġġuvak',
    subtitle: (nodes, clusters) => `${nodes} ayuġniġich ${clusters} aviktuġniġni`,
    close: 'Savut aġġuvak iñaquq',
    refresh: 'Quyaquq',
    memory: 'Savut',
    filterAll: 'Allaguq',
    filterUsed: 'Takuniun',
    filterLearned: 'Iḷakiniun',
    viewGraph: 'Aġġuvak',
    loadFailed: 'Savut aġġuvak ulakpaktuġiññaqtuq',
    loading: 'Ulakpaktuġini...',
    emptyTitle: 'Iḷakiniun aniqañaqtuq',
    emptyDesc: 'OpenAmer tigumiaqatni ilaklugit savuġlugit, aniqañaituŋ ilakniññaqtuq.',
    share: 'Aġġuvak ikayuquq',
    shareHint:
      'Ilanġun kaṅaqtuq ikayuquq aġġuvak, ilanġun ulakpaktuquq. Alaguq layout, savut ilanu skill uqausiitniñaq.',
    shareTitle: 'Aġġuvak kaṅaqtuq / aŋayuquq',
    sharePlaceholder: 'Aġġuvak ilanġun kaṅiññaqtuq...',
    copy: 'Kuuviaqpak niraq',
    copied: 'Niraaq!',
    importMap: 'Kuuviaqpak kisimani',
    importBtn: 'Apai',
    importEmpty: 'Kuuviaqpak suluunniq ilisimañiuvit.',
    importSuccess: nodes => `Nunaŋŋuaq aŋmaqtauruq ${nodes} ${nodes === 1 ? 'node' : 'nodes'}-nik.`,
    importedBadge: 'kisimani kuuviaqpak',
    resetToMine: 'Niratkaugatku kuuviapamut'
  },
  agents: {
    close: 'Ilisimat ulluikartut',
    title: 'Suliit kikiktut',
    subtitle: 'Iñuk suunniit ittuulutaq ulluikartait.',
    emptyTitle: 'Iñugut ulluikarait',
    emptyDesc: 'Kisimaiñik kaapiniqit ilisimañniit, isuliak kuupiat ulluikartait.',
    running: 'Tuqutaq',
    failed: 'Tuguaqtaq',
    done: 'Hikaruq',
    streaming: 'Qasuramiutaq',
    files: 'Kinaunniit',
    moreFiles: count => `+${count} allat titiqqat`,
    delegation: index => `Suliaksriñiq ${index}`,
    workers: count => `${count} savaqtit`,
    workersActive: count => `${count} savaqtut`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} savaqtut`,
    failedCount: count => `${count} iluatchinngitsut`,
    toolsCount: count => `${count} savagutit`,
    filesCount: count => `${count} titiqqat`,
    updatedAgo: age => `nutaanġuqtaq ${age}`,
    ageNow: 'aktik',
    ageSeconds: seconds => `${seconds} sikaanit qaangiqtut`,
    ageMinutes: minutes => `${minutes} minutsit qaangiqtut`,
    ageHours: hours => `${hours} ikaagat sivuani`,
    ageDays: days => `${days} uvlut sivuani`,
    durationSeconds: seconds => `${seconds} sikuntit`,
    durationMinutes: (minutes, seconds) => `${minutes} minutsit ${seconds} sikuntit`,
    tokens: value => `${value} taiguġautit`
  },
  commandCenter: {
    close: 'Ilisimañnayuq kanqata',
    paletteTitle: 'Kaapiniq suliiktaaunniq',
    back: 'Utiġin',
    searchPlaceholder: 'Qiniġin atuġniġnik, qiñiġviŋnik, suli savaaksranik',
    goTo: 'Aullaq uvuŋa',
    goToSession: 'Aullaq atuġniġmun',
    branches: 'Avalat',
    commands: 'Tiliuġutit',
    startInBranch: branch => `Uqaluqatigiigñiq nutaaq ${branch}mi`,
    commandCenter: 'Tiliuġvik',
    appearance: 'Isikkua',
    settings: 'Iḷuaqhautit',
    changeTheme: 'Simmiḷugu isikkua',
    changeColorMode: 'Simmiḷugu qalipaatiŋa…',
    pets: {
      title: 'Niġrutit',
      placeholder: 'Pakallugit niġrutit…',
      loading: 'Usiḷiqsuq niġrutit assiŋich…',
      error: 'Niġrutit assiŋich tikitḷaitchut.',
      staleBackend: 'OpenAmer aullaqtikkivsiuŋ niġrutinik atuġukkuvsi — tunuani suliñiq nutauŋitchuq.',
      empty: 'Niġrutinik nalaumaruani naluqtuq.',
      turnOff: 'Qamitḷugu',
      turnOn: 'Ikitchiḷugu',
      installed: 'Iḷiruaq',
      generatedTag: 'Saqqiḷḷaq',
      adoptFailed: 'Taamna quŋaq pigiliġniaġumiñaitchuq.',
      toggleFailed: 'Quŋaq ikitchiḷugulu qamillugulu allanġuġumiñaitchuq.',
      noneAvailable: 'Quŋat piqañŋitchut — ataanni ataamik iḷisaksramik niruġiñ.'
    },
    generatePet: {
      title: 'Quŋamik saqqitchi',
      placeholder: 'Saqqitaksraq quŋaq uqautigiñ…',
      promptHint: 'Uqautchimik aglagiñ, aasii Enter tuuġlugu sisamanik tautuŋnik savaġiñ.',
      readyHint: 'Enter tuuġlugu uqautchivich malillugit sisamanik tautuŋnik savaġiñ.',
      generate: 'Saqqitchi',
      generating: 'Saqqitchiruq…',
      retry: 'Uuktuatqiḷḷagu',
      hatch: 'Anitillugu',
      spawning: 'Saġġiqsiruq…',
      hatching: 'Niġrutiñ anitillugu…',
      hatchingSub: 'Iñuġuqtillugu…',
      hatched: 'Aniruq!',
      hatchRow: (_state, done, total) => `Titiġauyaq ${done} ${total}-nit titiġauyaġaa…`,
      hatchComposing: 'Atauttimuuruġaa…',
      hatchSaving: 'Iñiqsaaġniqsuq…',
      namePlaceholder: 'Niġrutiñ atiqturuk',
      staleBackend: 'OpenAmer nutaanġuqtillugu niġrutinik saġġiqsiyumaguvit.',
      backgroundHint: 'Una umiksinnaġiñ — OpenAmer tuyuġumagaa iñiqpat.',
      slowProviderHint: 'Minutinik qavsinik sivisuuŋuŋnaġaqtuq',
      remix: 'Nutaanuġuqtiruk',
      remixConfirmTitle: 'Una isiqnaġnia nutaanuġuqtiruk?',
      remixConfirmBody:
        'Una aullaqniġmun aturlugu nutaanik uuktuutinik piḷiuġniaqtuq. Minutinik qavsinik sivisuuŋuŋnaġaqtuq.',
      genericError: 'Piḷiuġniq iluatsinngitchuq — uuktutqiguk uvvaluunniin iḷaannik piksaġanik aivvuq.',
      referenceImageTooLarge: 'Tautuktitaksraq piksraq aŋivallaktuq. 16 MB-mi mikitluktuamik atuġuŋ.',
      referenceImageInvalid: 'Taamna tautuktitaksraq piksraq agliqiŋitkaa. PNG, JPG, WebP, uvvaluunniin GIF uuktuġuŋ.',
      adopt: 'Atuġuŋ',
      startOver: 'Aullaqtitqiguk'
    },
    installTheme: {
      title: 'Isiqnaġniq iḷḷiuŋ…',
      pageTitle: 'Isiqnaġniq iḷḷiuŋ',
      placeholder: 'VS Code Niuvvaaviani pakak...',
      loading: 'Niuviġñiaġviŋmi qiniġniq...',
      error: 'Niuviġñiaġvik tikitḷaiññiqsuq.',
      empty: 'Nalaumaruamik isikkulgit piitchut.',
      install: 'Iḷḷiuġu',
      installing: 'Iḷḷiuriniq...',
      installed: 'Iḷḷiuruaq',
      installs: count => `${count} iḷḷiuġniġich`
    },
    settingsFields: 'Atuqtaurat iñiqsaġviŋich',
    mcpServers: 'MCP kivgaqtuutit',
    archivedChats: 'Tutquumauruat uqaqatigiigñiġich',
    sections: {
      maintenance: 'Qaunagniq',
      sessions: 'Katimaġniġich',
      system: 'Aaqqissuussaq',
      usage: 'Atuġniq'
    },
    sectionDescriptions: {
      maintenance: 'Isivġuusiat, paammautit, aŋalatchi, suli itqaumaniġmun naasautit',
      sessions: 'Pakiġḷugich aŋalaullugich katimanich',
      system: 'Qanuinniq, aglaich, suli aaqqissuussap savaaksraŋi',
      usage: 'Kisitchuutit, akit, suli ayuiññiġich atuġniŋat piviksrami'
    },
    nav: {
      newChat: {
        title: 'Katimaniq nutaaq',
        detail: 'Aullaqtillagu katimaniq nutaaq'
      },
      settings: {
        title: 'Aaqqiksuutit',
        detail: 'Aaqqiksuġu OpenAmer qaritauyami'
      },
      skills: {
        title: 'Pisinnautit',
        detail: 'Ayuiññiġich, sakkuich, suli MCP ikayuqtit'
      },
      messaging: {
        title: 'Tuhaqatigiigñiq',
        detail: 'Telegram, Slack, Discord suli allat piḷḷugiñ'
      },
      artifacts: {
        title: 'Savaaqat',
        detail: 'Savaaġiruat qiniġlugit'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Katimat saqqaat',
        detail: 'Katimat qiniġlugit, nipitillugit suli aulallugit'
      },
      system: {
        title: 'Aulattirautip saqqaa',
        detail: 'Iseriam qanuiliḷha, aglaat, aullaqtitqigñiq/nutaaġuqtitniq'
      },
      usage: {
        title: 'Atuġniġum saqqaa',
        detail: 'Kisitchuutit, aki suli ayuġitḷaġniġum atuġnia'
      }
    },
    providerNavigate: 'Ingiġra',
    providerSessions: 'Katimat',
    refresh: 'Nutaannguqtiġu',
    refreshing: 'Nutaannguqtiġiruq...',
    noResults: 'Naammaktuat paqitinnaitchut.',
    pinSession: 'Savakniq nipitirru',
    unpinSession: 'Savakniq nipituiġu',
    exportSession: 'Savakniq anitillugu',
    deleteSession: 'Atuineq piiġuŋ',
    noSessions: 'Atuiniq suli itchuq.',
    gatewayRunning: 'Tuyuutinik isaarvik suliuqtuq',
    gatewayStopped: 'Tuyuutinik isaarvik nutqaqtuq',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Atuinerit suliuqtut ${count}`,
    restartGateway: 'Isaarvik aullaqtitqigguŋ',
    gatewayRestartFailed: 'Isaarvik aullaqtitqiksaitchuq.',
    updateOpenAmer: 'OpenAmer nutaaġuġuŋ',
    actionRunning: 'suliuqtuq',
    actionDone: 'iniqtuq',
    actionFailed: 'iluatsiksaitchuq',
    actionStartedWaiting: 'Suliaksraq aullaqtiqtuq, qanuiliurniŋanik utaqqiruq...',
    loadingStatus: 'Qanuinniq isiqtitchigaa...',
    recentLogs: 'Kingulliit aglaat',
    noLogs: 'Aglaat suli isiqtitaunngitsut.',
    days: count => `${count}uvlu`,
    statSessions: 'Atuġniġich',
    statApiCalls: 'API qaitquutait',
    statTokens: 'Kisitchuutit isiqtut/aniyut',
    statCost: 'Akia nalauttaaq',
    actualCost: cost => `Iḷumun ${cost}`,
    loadingUsage: 'Atuġniq isiqtitchigaa...',
    noUsage: period => `Atuġniq piitchuq kingulliq ${period} uvłuni.`,
    retry: 'Uuktuatqiḷḷugu',
    dailyTokens: 'Ubluq tamaat nalunaaqutit',
    input: 'isiqtuat',
    output: 'aniqtuat',
    noDailyActivity: 'Ublumi suliat piitchut.',
    topModels: 'Atuqtauŋuniqsuat uuktuutit',
    noModelUsage: 'Uuktuutit suli atuqtaunngitchut.',
    topSkills: 'Atuqtauŋuniqsuat ayuġit',
    noSkillActivity: 'Ayuġit suli atuqtaunngitchut.',
    actions: count => `${count} suliat`,
    logFile: 'Titiqqautit tutquumaviat',
    logLevel: 'Qaffasissusaa',
    logSearchPlaceholder: 'Titiqqautit tukiliŋich immikkoortiġḷugich...',
    maintenance: {
      runOps: 'Iḷitchuġniq',
      doctor: 'Iḷitchuġniq aullaqtillagu',
      doctorDesc: 'Iḷitchuġilugich ikkussaq, aaqqiksuutit, suliḷiqtitsirillu',
      securityAudit: 'Qayagiyaksranik iḷitchuġniq',
      securityAuditDesc: 'Iḷitchuġilugich aaqqiksuutit ayuiñiġichlu navianaqtuanik',
      backup: 'Piqataaġmik savaġin',
      backupDesc: 'Aaqqiksuutit, itqaumassuutit, ayuiñiġich, atuġniġichlu mikigliḷugich',
      debugShare: 'Ihuaqhaġniġmik aviktuq',
      debugShareDesc:
        'Nassiḷḷugu uqautchiġun ilaani piiġausimaruamik aglausimaniglu, aviktuaksranik paġlagviñik pisillutin (piiaġniaqtut 6 ikaarnit)',
      debugShareRunning: 'Ihuaqhaġniġmun uqautchiġun nassiġaa...',
      debugShareLinks: 'Aviktuaksrat paġlagvit',
      debugShareFailed: 'Ihuaqhaġniġmik aviktuq iluatsinngitchuq',
      copyLink: 'Atassun ajjiliuġuŋ',
      linkCopied: 'Atassun ajjiliuġaa',
      curator: 'Ayuiññiġich kamajiŋat',
      curatorDesc: 'Tunuanun qimerġuniq toqqorsiruq nutqallanik ikayuqtim savaŋinik ayuiññiġnik',
      curatorPaused: 'Nutqallaktuq',
      curatorActive: 'Aullaġaruq',
      curatorDisabled: 'Atuqtaaksraunngittuq',
      curatorLastRun: when => `Aqulliġmik aullaġniq ${when}`,
      curatorNeverRan: 'Aullaġniksuŋaitchuq',
      pause: 'Nutqallaktiguk',
      resume: 'Aullaqtitqiguk',
      runNow: 'Aullaqtiguŋ pakma',
      memoryData: 'Itqaumaniġmun paqittat',
      memoryDataDesc: 'Iluani ittut itqaumaniġmun tutquumaviŋit ilaurraqtut atuġniq tamaat',
      memoryProvider: name => `Atuqtauruq tunisisu: ${name}`,
      builtinMemory: 'iluani ittuq',
      memoryFile: 'Ikayuutiliŋŋuap itqaumaniŋa (MEMORY.md)',
      userFile: 'Atuqtip ilisarautaa (USER.md)',
      bytes: size => size,
      empty: 'imaqaitchuq',
      resetMemory: 'Itqaumaniq nutaan aullaqtilli',
      resetUser: 'Ilisarautaq nutaan aullaqtilli',
      resetAll: 'Tamarmik nutaan aullaqtillik',
      resetConfirm: target => `Piiġu ${target}? Una utiqtitchaġnaġaitchuq.`,
      resetDone: files => `Piiqtaq ${files}.`,
      resetFailed: 'Itqaumaniġmik nutaanġiḷḷiġiniq iluatsinngitchuq',
      actionStarted: name => `${name} aullaqtuq — aglaŋich malikkaġait...`,
      actionFailed: name => `${name} aullaġniŋa iluatsinngitchuq`,
      running: 'Aullaġaqtuq...',
      viewLog: 'Suliat aglaŋich'
    }
  },
  messaging: {
    search: 'Tuhaqtitchiniq pakaklugu...',
    loading: 'Tuhaqtitchiviich usiliqsuġait...',
    loadFailed: 'Tuhaqtitchiviich usiliqsuġniŋat iluatsinngitchuq',
    states: {
      connected: 'Atiruq',
      connecting: 'Atiliqsuq',
      disabled: 'Atuġunnaqtitaunngittuq',
      fatal: 'Kinniq',
      gateway_stopped: 'Tuyuutinut paaŋa nutqaqtuq',
      not_configured: 'Aaqqiksuġaksraq',
      pending_restart: 'Aullaqtitqigñiq piqaqtuksraq',
      retrying: 'Uuktuaqtuq suli',
      startup_failed: 'Aullaqtitchiñiq iluatsinngitchuq'
    },
    unknown: 'Nalunaqtuq',
    hintPendingRestart: 'Aullaqtitqigguŋ paaŋa killisimautinit una asiḷḷuġniq atuliqtinniarlugu.',
    hintGatewayStopped: 'Aullaqtitchiŋ paaŋamik killisimautinit atatilauruŋ.',
    credentialsSet: 'Ilisarnautit iḷiyauŋarut',
    needsSetup: 'Aaqqiksuġaksraq',
    gatewayStopped: 'Tuyuutinut paaŋa nutqaqtuq',
    getCredentials: 'Ilisarnautitin pigiñ',
    openSetupGuide: 'Aŋmaq ihuaqhainissamut ilitsersuut',
    required: 'Piqaqtuksraq',
    recommended: 'Atuqqunaqtuq',
    advanced: count => `Sivumuktaq (${count})`,
    noTokenNeeded:
      'Una atuġvik nalunaitkutaqaqtuksraunngitchuq uvani. Atuqtuq ilitsersuut qulaani, aasiiḷḷi atuqtillagu ataani.',
    enabled: 'Atuqtitaq',
    disabled: 'Atuqtitaunngittuq',
    unsavedChanges: 'Tutquġniġitchuat allaŋŋuqtat',
    saving: 'Tutquġaa...',
    saveChanges: 'Tutquġlugich allaŋŋuqtat',
    saved: 'Tutquġniqsuq',
    replaceValue: 'Taarserlugu pakma aktilaŋa',
    openDocs: 'Aŋmaġlugit ilitsersuutit',
    clearField: key => `Piiġuŋ ${key}`,
    enableAria: name => `Atuutiliġuŋ ${name}`,
    disableAria: name => `Atuġunnaŋaiġuŋ ${name}`,
    platformEnabled: name => `${name} atuutiliqtuq`,
    platformDisabled: name => `${name} atuġunnaŋaiqtuq`,
    restartToApply: 'Una asiḷḷiq atuutiliġumauq isaaġvik aullaqtitqikpan.',
    setupSaved: name => `${name} aaqqiksuutaa tutquġniqsuq`,
    restartToReconnect: 'Isiqsissutit nutaat atuutiliġumaurut isaaġvik aullaqtitqikpan.',
    keyCleared: key => `${key} piiġniqsuq`,
    setupUpdated: name => `${name} aaqqiksuutaa nutaġuqtitniqsuq.`,
    failedUpdate: name => `${name} nutaġuqtitḷaŋiññiqsuq`,
    failedSave: name => `${name} tutquqsinnaŋitchuq`,
    failedClear: key => `${key} piiqsinnaŋitchuq`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Qarasaasiami kivgam isiġutaa',
        help: '@BotFather aturlugu qarasaasiami kivgamik piliuġiñ, aasii isiġun tunikkaŋa maŋŋa ilillugu.',
        placeholder: 'Telegram-mi kivgam isiġutaa maŋŋa iliḷḷugu'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram-mi atuqtit aŋiqtauŋaruat ilisaġnautaat',
        help: 'Atuqunaqtuq. @userinfobot-miñ naasautinik ilisaġnautit, «,» atorlugu avissaartillugit. Taamna piñŋitpat, kia payaqtuġumaguni kivgaich titiraġviigisinnaġaa.'
      },
      TELEGRAM_PROXY: {
        label: 'Akunniliuttam URL-ŋa',
        help: 'Atuġnaqtuq Telegram atuġnaisaruani qarasaasiat ataqatigiigviiññi kisiḷḷaani.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Qarasaasiami kivgam isiġutaa',
        help: 'Discord-mi savaqtit isiqtaviani qarasaasiami atuġaksramik piliuġiñ, kivgamik ilasiḷḷutin, aasii isiġutaa maŋŋa ilillugu.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord-mi atuqtit aŋiqtauŋaruat ilisaġnautaat',
        help: 'Atuqqunaqtuq. Discord atuqtit ID-ŋat, comma-nik avissaŋaruat.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kiuttautit qanusiutilaat',
        help: 'sivulliq, tamaita, suliunniġumi.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord atuqtit tamaita akuġikkit',
        help: 'Savaaksranik sivunmuktautiniñmun kisiimi. Ilumuuġumi, kinaapayaaq bot-mun tuyuqłuni tuyuġutinik akuġiyauŋaruat atiŋich aglaat iḷaunġitchuġlu.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Aŋiḷġaġmi tuyuġviup ID-ŋa',
        help: 'Tuyuġvik bot tuyuġviqaqtaa sivulliġñi tuyuġutinik (cron-miñ aniruat, itqaqsaaġutit).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Aŋiḷġaġmi tuyuġviup atiŋa',
        help: 'Aŋiḷġaġmi tuyuġviup atiŋa takupkaqtauyuk aglaŋani suli qanusiliŋani.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage atuqtit tamaita akuġikkit',
        help: 'Ilumuuġumi, BlueBubbles-mi akuġiyauŋaruat atiŋich aglaat qaaŋiġḷugu.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost atuqtit tamaita akuġikkit'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Aŋiġñi tuyuġvik'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Akuqtuġlugit tamaita QQ-mik atuisut'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ aŋiġñi tuyuġvia',
        help: 'Sivulliulluni atuġaksraq tuyuġvik katimaruatchluunniit cron tuyuġutaanut.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ aŋiġñi tuyuġviata atiŋa'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack savautim nalunaaqutaa',
        help: 'Atuġuŋ savautim nalunaaqutaa OAuth-mit suli akuqtuġniġñiñ, Slack savautiksran ikkuaqtuqqaaqługu.',
        placeholder: 'Nipitin Slack savautim nalunaaqutaa'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack savautiksram nalunaaqutaa',
        help: 'Atuġuŋ savautiksram nalunaaqutaa Socket atuliqsaġniġanut piqaqtuksraq.',
        placeholder: 'Nipitin Slack savautiksram nalunaaqutaa'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Akuqtat Slack-mik atuisut nalunaitkutait',
        help: 'Piqasiñiqsuq. Slack atuqti ID-ŋit commakun avgunġitchut.'
      },
      MATTERMOST_URL: {
        label: 'Serverim URL-a',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot tokeni'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Atkiqsuat atuqti ID-ŋit',
        help: 'Piqasiñiqsuq. Mattermost atuqti ID-ŋit commakun avgunġitchut.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserverim URL-a',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Atuġnaġniq token'
      },
      MATRIX_USER_ID: {
        label: 'Bot atuqti ID-a',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Atkiqsuat Matrix atuqti ID-ŋit',
        help: 'Atuqqunaqtuq. Atuqtiit ID-ŋi @user:server iḷusiqaqtillugit, kammaliġlugit avissaaktillugit.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ikaġviŋata URL-ŋa',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Ingerlasruġaqtuam signal-cli REST ikaġviŋata URL-ŋa.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Sivayautim naasautaa',
        help: 'Naasautaa nalunaarsimaruq signal-cli ikaġviŋni.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal atuqtiŋit aŋiqtauhimaruat',
        help: 'Atuqqunaqtuq. Signal ilisarit kammaliġlugit avissaaktillugit.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ikaġvia atuqtillagu',
        help: 'Ataani ikitchautim iliḷḷagaa. Allanŋuqtinnagu piqaqtariaqaqtuq nalunngikkukku.'
      },
      WHATSAPP_MODE: {
        label: 'Ikaġviŋ atuġusiŋa'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp atuqtiŋit aŋiqtauhimaruat',
        help: 'Atuqqunaqtuq. Sivayautit kisitchisaŋich WhatsApp ID-ŋichlu kaviqqiḷḷugich avissaartillugit.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Ikiaqqivikkut tuyuġniġich pakakkich...',
    loading: 'Ikiaqqivikkut tuyuġniġich tiguaġai...',
    loadFailed: 'Ikiaqqivikkut tuyuġniġich tigusinnaŋitchai',
    subscriptions: (count: number) => `Atiliuġniġich (${count})`,
    hint: 'Atiliuġniġich allanniat iñiqtaurautiginiat tigusiruaq aullaġniŋagun. Atiliuġniġich atuutinġitchuat tikitchuat pisuniġich itiqtitŋitchait.',
    empty: 'Ikiaqqivikkut tuyuġniġnun atiliuġniġich suli piitchut.',
    disabledTitle: 'Ikiaqqivikkut tuyuġniġich tigusiruat atuutinġitchuq',
    disabledBody:
      'Ikiaqqivikkut tuyuġniġich iŋmiŋnik itiqviqaqtut. Mauna atuutiliqtikkich tikitchuat HTTP pisuniġich tigusukkupkich; uqaqatigiigviich atuuġniaqtut atiliuġniq Telegram, Discord, Slack, allanulluunniit tuyuqqan kisiŋŋa.',
    enable: 'Ikiaqqivikkut tuyuġniġich atuutiliqtikkich',
    enabling: 'Atuutiliqtitkaa...',
    enabled: (name: string) => `Atuutiliqtuq: "${name}"`,
    disabled: (name: string) => `Atuqtitaunngitchuq: "${name}"`,
    enableRow: 'Atuqtillagu',
    disableRow: 'Atuqtinġillagu',
    delete: 'Piiġu',
    deleting: 'Piiġaa...',
    deleted: 'Qarasaasiakkut tuyuġun piiġniqsuq',
    deleteTitle: 'Qarasaasiakkut tuyuġun piiġu',
    deleteDescPrefix: 'Una piiġñiaġaa isulittumik ',
    deleteDescSuffix: '. Utiqtitchaġnaitchuq.',
    deleteFailed: (name: string) => `"${name}" piiġaġniaġniq iluatsinngitchuq`,
    toggleFailed: (name: string) => `"${name}" nutaanŋuqtitniaġniq iluatsinngitchuq`,
    newSubscription: 'Nutaaq atiliuġniq',
    restarting: 'Iserġvik aullaqtitqiḷiqsuq...',
    restartNeeded:
      'Ikiaqtuġviup atassutai atuġnaqsiḷḷutik, aglaan iserġvik aullaqtitqitchaġniaqtuq tigusiruaq atassutiliġuŋnaqsitinnagu.',
    restartGateway: 'Aullaqtitqiḷḷugu iserġvik',
    restartingGateway: 'Aullaqtitqiḷiqsuq...',
    restartFailed: (detail: string) => `Iserġviup aullaqtitqinniŋa iluitchuq${detail}`,
    enabledRestarting: 'Ikiaqtuġviup atassutai atuġnaqsiḷḷutik; iserġvik aullaqtitqiḷiqsuq...',
    all: '(iluqaisa)',
    deliverOnly: 'tuyuutiłługu kisiat',
    createdTitle: 'Atiq aglaŋniq iniqtuq',
    createdSecretHint: 'Iḷisimatinnġisaq agliḷḷugu pakma — atausiaq kisiat takupkaġniaqtuq.',
    webhookUrl: 'Ikiaqtuġviup atassutaa URL',
    secretOnce: 'Iḷisimatinnġisaq (atausiaq takupkaġniaqtuq)',
    done: 'Iniqtuq',
    fieldName: 'Atiq',
    fieldNamePlaceholder: 'suuġlu github-push',
    fieldDescription: 'Unipkaaq',
    fieldDescriptionPlaceholder: 'Ikiaqqiviŋmi tuyuutip sułiġausia (piumaguvich)',
    fieldEvents: 'Pisut',
    fieldEventsPlaceholder: '«,»-kun aviktuġlugit, imaitchuŋalugu tamatkunuŋa',
    fieldSkills: 'Ayuŋŋiġñiġich',
    fieldSkillsPlaceholder: 'ayuŋŋiġñiġich atqi «,»-kun aviktuġlugit (piumaguvich)',
    fieldDeliver: 'Tuyuutiguk ukunuŋa',
    fieldDeliverOnly: 'Tuyuġaksraq kisiat tuyuutiguk',
    fieldPrompt: 'Tilisaut',
    fieldPromptPlaceholder: 'Agent-mik instructions webhook-mi (optional)',
    nameRequired: 'Ateq piraq',
    create: 'Nutaaqti',
    creating: 'Nutaaqtuaq...',
    created: 'Nutaaqtuq',
    createFailed: (detail: string) => `Nutaaqtuq piñatchiq: ${detail}`,
    copy: 'Kuniiq',
    deliverOptions: {
      log: 'Nauwa',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Atqaq',
      github_comment: 'GitHub atqaq'
    }
  },
  profiles: {
    close: 'Profiles-mik qattigivut',
    nameHint: 'Lowercase letters, digits, hyphens, underscores. Letter ualiq digit-mik qalluqtut.',
    title: 'Kuniiqtut',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Profiles-mik aivigivut...',
    loading: 'Profiles load-autuaq...',
    newProfile: 'Nutaaq profile',
    allProfiles: 'Profile-t amma',
    showAllProfiles: 'Profile-t amma naaq',
    switchToProfile: name => `Switch ${name}-mun`,
    manageProfiles: 'Profiles manage-autit…',
    actionsFor: name => `Actions ${name}-mun`,
    color: 'Qaanga…',
    colorFor: name => `Qaanga ${name}-mun`,
    setColor: color => `Qaanga ${color} set-autit`,
    autoColor: 'Nalautchiaq',
    noProfiles: 'Profile-t iñuuniaqtut.',
    selectPrompt: 'Profile naaq details-mun naalaktuq.',
    refresh: 'Profiles refresh-autit',
    refreshing: 'Profiles refresh-autuaq',
    default: 'naunġa',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'avatinġa',
    defaultBadge: 'Naunġa',
    rename: 'Ataaq siñik',
    renameMenu: 'Ataaq siñik…',
    editSoul: 'SOUL.md edit-autit…',
    copySetup: 'Setup copy-autit',
    copying: 'Copy-autuaq...',
    modelLabel: 'Sii',
    skillsLabel: 'Siiñi',
    notSet: 'Set-autuaq',
    soulDesc: 'System prompt naama persona instructions profile-mun baked.',
    soulOptional: 'iliqsiñ',
    soulPlaceholder: mode => `System prompt / persona profile-mun.
Blank aullaq ${mode} default-mun.`,
    soulPlaceholderCloned: 'copy-autuq',
    soulPlaceholderEmpty: 'iñuuniaq',
    unsavedChanges: 'Save-autuaq changes',
    loadingSoul: 'SOUL.md load-autuaq...',
    emptySoul: 'Iñuuniaq SOUL.md — persona writing aullaq...',
    saving: 'Save-autuaq...',
    saveSoul: 'SOUL.md save-autit',
    deleteTitle: 'Profile delete-autit?',
    deleteDescPrefix: 'Uvva delete-autuaq ',
    deleteDescMid: ' naama remove-autuaq its ',
    deleteDescSuffix: ' directory. Uvva undo-autuaq piñatchiq.',
    deleting: 'Delete-autuaq...',
    createDesc: 'Profiles OpenAmer environments independent: config, skills, naama SOUL.md separate.',
    nameLabel: 'Ataaq',
    cloneFrom: 'Copy from',
    cloneFromNone: 'Iñuuniaq (blank)',
    cloneFromDesc: 'Config, skills, naama SOUL.md copy-autuaq selected source profile-mun.',
    cloneFromDefault: 'Nallunait default-kan',
    cloneFromDefaultDesc: 'Nallunait config, skills, SOUL.md-llu default profili-kan.',
    invalidName: hint => `Atuqaq aalluunniq. ${hint}`,
    nameRequired: 'Atqa pisquta.',
    creating: 'Qallunait...',
    createAction: 'Qallunait profili',
    renameTitle: 'Atqa allrakunrit profili',
    renameDescPrefix: 'Atqa allrakunrit-ki profili qanrutani wrapper script-llu in ',
    renameDescSuffix: '.',
    newNameLabel: 'Atqa allrakunrilngu',
    renaming: 'Atqa allrakunrit...',
    created: 'Profili qallunrilngu',
    renamed: 'Profili atqa allrakunrilngu',
    deleted: 'Profili nallunritngu',
    setupCopied: 'Setup command nallunailngu',
    soulSaved: 'SOUL.md savilngu',
    failedLoad: 'Profili load-llu wichqerrluku',
    failedDelete: 'Profili nallunrit-llu wichqerrluku',
    failedCopy: 'Setup command nallunait-llu wichqerrluku',
    failedLoadSoul: 'SOUL.md load-llu wichqerrluku',
    failedSaveSoul: 'SOUL.md save-llu wichqerrluku',
    failedCreate: 'Profili qallunait-llu wichqerrluku',
    failedRename: 'Profili atqa allrakunrit-llu wichqerrluku'
  },
  cron: {
    close: 'Cron matanrrua',
    title: 'Pataallriit job-llu',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron job-llu search...',
    loading: 'Cron job-llu load-lu...',
    states: {
      enabled: 'allrakunrilngu',
      scheduled: 'pataallrilngu',
      running: 'run-lu',
      paused: 'pausit',
      disabled: 'allrakunritngu',
      error: 'wichqerrluku',
      completed: 'tammat'
    },
    deliveryLabels: {
      local: 'Uani desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Pallaa',
      weekdays: 'Pallaa-llu',
      weekly: 'Arrua',
      monthly: 'Qaallaa',
      hourly: 'Aallaa',
      'every-15-minutes': '15 tupiqtut',
      custom: 'Ilaliuraq'
    },
    scheduleHints: {
      daily: 'Pallaa 9:00 AM-ki',
      weekdays: 'Aallaa-kan Aallruaquq-kmun 9:00 AM-ki',
      weekly: 'Aallaa 9:00 AM-ki',
      monthly: 'Qaallaa-llu sallirmeng pallaa 9:00 AM-ki',
      hourly: 'Aallaa-llu aallaa qaallruani',
      'every-15-minutes': '15 tupiqtut',
      custom: 'Cron syntax-llu allrakunrilngu ayuqta'
    },
    days: {
      '0': 'Sapaat',
      '1': 'Aallaa',
      '2': 'Aallruaq',
      '3': 'Aallruaqaq',
      '4': 'Aallruaqaat',
      '5': 'Aallruaquq',
      '6': 'Aallruaquluku',
      '7': 'Sapaat'
    },
    dayFallback: value => `uvluk ${value}`,
    everyDayAt: time => `Every day ${time}-mi`,
    weekdaysAt: time => `Weekdays ${time}-mi`,
    everyDayOfWeekAt: (day, time) => `Every ${day} ${time}-mi`,
    monthlyOnDayAt: (dayOfMonth, time) => `Monthly day ${dayOfMonth} ${time}-mi`,
    topOfHour: 'Upiarniq qatitut',
    everyHourAt: minute => `Upiarniq :${minute} qatitut`,
    newCron: 'Upirnaq cron',
    emptyDescNew:
      'Cron expression-mik prompt-imik qatitut. OpenAmer qatitut run-iġuq, results-ik qatitut destination-imik pick-iġuq.',
    emptyDescSearch: 'Broader search query-mik try-liġuq.',
    emptyTitleNew: 'Suli savaŋat pilaaktuat ittuŋitchut.',
    emptyTitleSearch: 'Atuŋitchut.',
    last: 'Kingulleq:',
    next: 'Tulleq:',
    noRuns: 'Suli aqsaanir̃at ittuŋitchut.',
    manage: 'Aqallak',
    showRuns: 'Aqsaanir̃at takuġitkik.',
    hideRuns: 'Aqsaanir̃at iñuġitkik.',
    runHistory: 'Aqsaanir̃at uqalimaaqtuat.',
    actionsFor: title => `Aqtuutit ${title}-mun.`,
    actionsTitle: 'Cron suliaq atuutit',
    resume: 'Cron aallaktitchi',
    pause: 'Cron nutqaqtitchi',
    resumeTitle: 'Aallaktitchi',
    pauseTitle: 'Nutqaqtitchi',
    triggerNow: 'Maŋŋa aallaktitchi',
    edit: 'Cron allanaitchi',
    deleteTitle: 'Cron suliaq piŋitchi?',
    deleteDescPrefix: 'Una piŋitchi ',
    deleteDescSuffix: ' aqqunġitchuq. Maŋŋa nutqaqtitchuq.',
    deleting: 'Piŋitchisaaq...',
    resumed: 'Cron aallaktitchuq',
    paused: 'Cron qanutqisimaruq',
    triggered: 'Cron aullaqtitauq',
    deleted: 'Cron piiqtauq',
    created: 'Cron savvauq',
    updated: 'Cron nutagtitauq',
    failedLoad: 'Cron savaat atuġiaq nakuuŋitchuq',
    failedUpdate: 'Cron savaaq nutagtitaiḷḷa nakuuŋitchuq',
    failedTrigger: 'Cron savaaq aullaqtitaiḷḷa nakuuŋitchuq',
    failedDelete: 'Cron savaaq piiqaiḷḷa nakuuŋitchuq',
    failedSave: 'Cron savaaq ilitchuġiaq nakuuŋitchuq',
    editTitle: 'Cron savaaq alliġai',
    createTitle: 'Cron savaaq nutaaq',
    editDesc: "Nallruyaga pilguaqtut, kigruun, wall'uku yugtun. Nallruyaget mangaluku panyun.",
    createDesc: 'Pilguaqa kigruun panyun autqaten. Cron syntax-aq wall\'ukuun, wall\'ikun "15 minutaq ellrian".',
    nameLabel: 'Atqa',
    namePlaceholder: 'Uunriluku qaaqtun',
    promptLabel: 'Kigruun',
    promptPlaceholder: 'Naaqerrua nallunrilnguut Slack-ut thread-ut, email-ut nallruyaga top 5-ut...',
    frequencyLabel: 'Panyaraq',
    deliverLabel: "Wall'uku yugtun",
    deliverNeedsHomeChannel: 'Home channel-aq qaqqiutkellruuten.',
    modelLabel: 'Sukamun',
    modelDefault: 'Ilalii (global sukamun)',
    customScheduleLabel: 'Pilguaq atqanrilnguut',
    customPlaceholder: '0 9 * * * illuya sapaatellriit 9ni',
    customHint: 'Cron expression, wall\'upi "taqullraa" wall\'upi "sapaatellriit 9ni"-mi.',
    optional: 'Naaqerrua',
    promptRequired: 'Prompt-llu pitallrua.',
    promptScheduleRequired: "Prompt wall'upi Schedule-llu pitallruat.",
    scheduleRequired: 'Schedule-llu pitallrua.',
    scriptOnlyEditHint: 'Script-llu-llu pikquta (AI prompt-llu-llu). Job id:',
    saveChanges: 'Allamkellrua',
    createAction: 'Cron piqquta',
    tabs: {
      jobs: 'Pikqutai',
      blueprints: 'Sapaallriit'
    },
    blueprints: {
      tab: 'Sapaallriit',
      startFrom: 'Aullaġvik',
      custom: 'Kastam',
      subtitle: 'Aŋuunialaat avtomatikkat',
      dialogDesc: 'Ilangit ilaliugit, piiyaaġit.',
      scheduleIt: 'Piiyaaġit',
      scheduling: 'Piiyaaġniaqtuq...',
      scheduled: 'Piiyaaq piiyaaġtaa',
      loading: 'Bluprintit tusaaġniq...',
      failedLoad: 'Bluprintit tusaaġsimaitchut',
      emptyTitle: 'Bluprintit atuġnaitchut',
      emptyDesc: 'Avtomatikkaq bluprintit atuġnaitchut una backend-mi.'
    }
  },
  artifacts: {
    search: 'Savaġaat nayumniaġit...',
    refresh: 'Savaġat nutagisaaġit',
    refreshing: 'Savaġat nutagisaaqtaqtut',
    indexing: 'Uŋallait katimavim savaġat index-aŋit',
    tabAll: 'Tamaat',
    tabImages: 'Assit',
    tabFiles: 'Fiilat',
    tabLinks: 'Aglautit',
    noArtifactsTitle: 'Savaġat nayuŋŋitait',
    noArtifactsDesc: 'Savaŋŋuaqtaat assit fiilatlu iḷautit uvani naappaktut katimavik savaaġataqtillu.',
    failedLoad: 'Savaġat ikkaiŋŋitait',
    openFailed: 'Aŋmaġniq naammaktuŋitchuq',
    itemsImage: 'Assit',
    itemsLink: 'linkit',
    itemsFile: 'filit',
    itemsGeneric: 'itemit',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ${total}-mi`,
    goToPage: (itemLabel, page) => `${itemLabel} aqquqqaqtaqqaq ${page} qaqqutit`,
    colTitleLink: 'Linki titlu',
    colTitleFile: 'Atqa',
    colTitleDefault: 'Titlu / atqa',
    colLocationLink: 'URL',
    colLocationFile: 'Pati',
    colLocationDefault: 'Nunam',
    colSession: 'Katimmaun',
    kindImage: 'Aŋatkuq',
    kindFile: 'Aglaq',
    kindLink: 'Ilaliutaan',
    chat: 'Qaniqatigiik',
    copyUrl: 'URL paqit',
    copyPath: 'Aqqut paqit'
  },
  sidebar: {
    nav: {
      'new-session': 'Nutaaq katimmaun',
      skills: 'Piqaqtuat',
      messaging: 'Qaniqatigiit',
      artifacts: 'Savaqtuat'
    },
    searchAria: 'Qinir katimmautit',
    searchPlaceholder: 'Qaqqiit sessiiŋ…',
    clearSearch: 'Qaqerruu qaqqiit',
    noMatch: query => `“${query}” qanullaqtuq.`,
    results: 'Taqutai',
    pinned: 'Takulruuq',
    sessions: 'Sessiiŋ',
    cronJobs: 'Cron suuŋat',
    groupAriaGrouped: 'Sessiiŋat tunliluguun ilali',
    groupAriaUngrouped: 'Sessiiŋat workspace-ki ilali',
    showProjects: 'Ilali projektaat',
    showSessions: 'Ilali sessiiŋat',
    groupTitleGrouped: 'Sessiiŋat tunlilik-kiŋa ilali',
    groupTitleUngrouped: 'Savvikkun iḷagiiksaq',
    allPinned: 'Tamaani tamatuma piŋŋuqtuaq. Qanimik piŋŋuqtuaq qililugu qanittuat-kun takutsiługu.',
    shiftClickHint: 'Shift-klik qanimik piŋŋuqtługu',
    noWorkspace: 'Savvik ittuq',
    noProject: 'Suliaksraq ittuq',
    projectEmpty: 'Qaniutit ittut',
    noSessions: 'Qaniutit ittut',
    projects: {
      sectionLabel: 'Suliaksrat',
      newButton: 'Suliaksraq nutaaq',
      createTitle: 'Suliaksraq nutaaq',
      createDesc: 'Savvik atiqługu, atausiq allalu folder-it ilagilgit.',
      renameTitle: 'Suliaksraq atiq nutaaq',
      addFolderTitle: 'Aŋuġi iḷaq',
      namePlaceholder: 'Aŋalatchiaq, Skunkworks',
      foldersLabel: 'Iḷaqat',
      ideaLabel: 'Isuma',
      ideaPlaceholder: 'Suuq una suli? (IDEA.md-mun savaksraq)',
      ideaGenerate: 'Isuma piġġi',
      ideaGenerating: 'Piġġisaaq…',
      ideaShuffle: 'Timplaatit qalipkai',
      noFolders: 'Iḷaqat suli aŋuġinġitchat.',
      addFolder: 'Aŋuġi iḷaq',
      primaryBadge: 'Suŋaaq',
      removeFolder: 'Piiq',
      create: 'Pilittuq',
      menu: 'Project aqquqqaat',
      menuRename: 'Ateqtaqtuq',
      menuAppearance: 'Igliniq',
      noColor: 'Aaqqiaqtuq',
      menuAddFolder: 'Folder pilittuq',
      menuSetActive: 'Active qauqtuq',
      menuDelete: 'Aaqqiaqtuq',
      reveal: 'Folder qauqtuq',
      copyPath: 'Path copy-tuq',
      removeFromSidebar: 'Sidebar qaqqutit',
      createFailed: 'Project pilittuq qanullaqtuq',
      staleBackend:
        'OpenAmer backend update-tuq project pilittuq — backend-i qanullaqtuq desktop app-mi (Settings → Updates → Backend).',
      deleteConfirm: 'OpenAmer-mi project aaqqiaqtuq. Files, git repos, and worktrees qanullaqtuq.',
      startWork: 'Nutaaq worktree',
      newWorktreeTitle: 'Nutaaq worktree',
      newWorktreeDesc: 'Branch ateqtaqtuq worktree-mi.',
      branchPlaceholder: 'naami my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branch qauqtuq…',
      baseBranchNone: 'Branch qanullaqtuq',
      startWorkFailed: 'Worktree pilittuq qanullaqtuq',
      convertBranch: 'Branch convert-tuq…',
      convertBranchTitle: 'Branch convert-tuq',
      convertBranchDesc: 'Checked-out branches qauqtuq, worktree pilittuq free branch-mi.',
      convertBranchPlaceholder: 'Branch qauqtuq…',
      convertBranchInstead: 'Existing branch convert-tuq',
      branchOpenExisting: 'aqquqtuq',
      branchSwitchHome: 'home switch-tuq',
      branchCreateWorktree: 'nutaaq worktree',
      branchesLoading: 'Branch loading…',
      noBranches: 'Branch qanullaqtuq',
      removeWorktree: 'Worktree aaqqiaqtuq',
      removeWorktreeFailed: 'Worktree aaqqiaqtuq qanullaqtuq (uncommitted changes?)',
      removeWorktreeConfirm:
        'Git-mi aaqqiaqtuq (worktree directory aaqqiaqtuq; branch qanullaqtuq), sidebar qaqqutit worktree disk-mi qanullaqtuq.',
      removeWorktreeDirty:
        'Worktree uncommitted changes. Force-remove-tuq (changes aaqqiaqtuq), sidebar qaqqutit disk-mi qanullaqtuq.',
      forceRemove: 'Piniq nutqut',
      enter: label => `Qiniq ${label}`,
      reorder: label => `Atuq ${label}`,
      toggle: label => `Atuq ${label} kaivgiit`,
      back: 'Tamat sulit'
    },
    newSessionIn: label => `New session ${label}-mi`,
    showMoreIn: (count, label) => `Show ${count} more ${label}-mi`,
    loading: 'Qiniq…',
    loadMore: 'Qiniq atausiq',
    loadCount: step => `Qiniq ${step} atausiq`,
    row: {
      pin: 'Kivliq',
      unpin: 'Nutqut kivliq',
      copyId: 'Atuq ID',
      export: 'Aullaqti',
      branchFrom: 'Quliaq',
      rename: 'Atiq',
      archive: 'Anutiq',
      newWindow: 'Nutaaq qiniq',
      hideTabBar: 'Nutqut tab bar',
      openInNewTab: 'Qiniq nutaaq tab-mi',
      openInSplit: 'Qiniq pakak-mi',
      copyIdFailed: 'Session ID copy-tuq qanullaqtuq',
      actionsFor: title => `Actions ${title}-mi`,
      sessionActions: 'Kaivgiq piniit',
      sessionRunning: 'Sessiun takrua',
      needsInput: 'Niiñun ilaqutun',
      waitingForAnswer: 'Niiñun aipaaqtun',
      finishedUnread: 'Tamma — ilaliqatellrua',
      backgroundRunning: 'Taquyuaq takrua',
      handoffOrigin: platform => `${platform}-mun tunluku`,
      ownedByProfile: profile => `Aipaaq: ${profile}`,
      renamed: 'Atqaqluku',
      renameFailed: 'Atqaqluku nalunrilku',
      renameTitle: 'Sessiun atqaqluku',
      renameDesc: 'Uwa chali-mun atqaq piqqutaqun. Ilaliqellrua nallun ilaqutun.',
      untitledPlaceholder: 'Sessiun atqaaŋa',
      untitledChat: id => `Qaaqtun ${id}`,
      ageNow: 'Aimaa',
      ageDay: 'p',
      ageHour: 'taaq',
      ageMin: 'minuut'
    },
    dateDivider: {
      today: 'Aimaa wichaa',
      yesterday: 'Iŋnaq',
      thisWeek: 'Aimaa sapaa',
      lastWeek: 'Sapaa wichaa',
      thisMonth: 'Aimaa napaaqta'
    }
  },
  composer: {
    message: 'Kallun',
    wakingProfile: profile => `${profile} qiqiqtuq…`,
    placeholderStarting: 'OpenAmer aullaqtuq...',
    placeholderReconnecting: 'OpenAmer-mun atautchimuktuq…',
    placeholderFollowUp: 'Apiqsruut kingulliñ tuniġlugu',
    newSessionPlaceholders: [
      'Suna sanasugut?',
      'OpenAmer-mun suliaq tuniġlugu',
      'Suna isumagiviuk?',
      'Pisuktiġñiq naunaġlugu',
      'Suna sulliġsugut?',
      'Apiqsruun sunaulliaq',
      'Aŋuŋnaq atuġlugu aullaġlugu'
    ],
    followUpPlaceholders: [
      'Kingulliñ apiqsruut tuniġlugu',
      'Iḷisautiḷaġniq allat iḷaġlugu',
      'Apiqquq naġġaġlugu',
      'Sunuva?',
      'Aŋayuġlugu',
      'Sivunġaġlugu',
      'Naġġaġlugu vai aŋayuġlugu'
    ],
    startVoice: 'Niġiq qaniq aullaġlugu',
    queueMessage: 'Tuġġaaq tummaġlugu',
    steer: 'Aqaqtuġlugu maŋŋu aqpat',
    stop: 'Tutqik',
    send: 'Tuniġlugu',
    speaking: 'Qaniqsuq',
    transcribing: 'Allaġlugu',
    thinking: 'Saanuni',
    muted: 'Quleq',
    listening: 'Tunluku',
    muteMic: 'Mikrofoonun quleq',
    unmuteMic: 'Mikrofoonun quleq-kaq',
    stopListening: 'Tunlukun nallun-llu aigartuq',
    stopShort: 'Nallun',
    endConversation: 'Qanrutiit nallun',
    endShort: 'Nallun',
    stopDictation: 'Qanrutellriin nallun',
    transcribingDictation: 'Qanrutellriit naaqerru',
    voiceDictation: 'Qanrutellrii',
    speakReplies: 'Atiqtaqtaqtaqtaq',
    stopSpeakingReplies: 'Atiqtaqtaqtaq aqquq',
    lookupLoading: 'Aivigtuq…',
    lookupNoMatches: 'Taqquqtaqtuq.',
    lookupTry: 'Igiqtuq',
    lookupOr: 'ama',
    commonCommands: 'Qatitut qaujimajut',
    hotkeys: 'Qaujimajut qaujiqtuq',
    helpFooter: 'panik qatitut · backspace aqquq',
    commandDescs: {
      '/help': 'qatitut qaujimajut + hotkeys',
      '/clear': 'uqiutaqtuq',
      '/resume': 'uqiutaqtuq qaujimajut',
      '/details': 'qaujimajut qaujiqtuq',
      '/copy': 'copy qaujimajut',
      '/quit': 'aullaq OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'files, folders, urls, git',
      'composer.slash': 'slash piaqtuat',
      'composer.help': 'qaujimajut (delete aqquq)',
      'composer.sendNewline': 'send · Shift+Enter newline',
      'composer.sendQueued': 'nailguq kinguliq',
      'keybinds.openPanel': 'keyboard shortcuts',
      'composer.cancel': 'pakkuq popover · nakuuruq run',
      'composer.history': 'aullaq popover / unipchaaq'
    },
    attachUrlTitle: 'URL qatitut',
    attachUrlDesc: 'OpenAmer page qaujimajut qatitut.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL qatitut, e.g. ',
    attach: 'Sulliq',
    queued: count => `${count} Utoqqaġtuq`,
    queuedPaused: count => `${count} Nunam iluani — nallunrit`,
    attachmentOnly: 'Sulliq-atausiq',
    emptyTurn: 'Iḷḷugu atausiq',
    attachments: count => `${count} ilaliqruq${count === 1 ? '' : 's'}`,
    editingInComposer: 'Siḷḷiq composer-mi',
    editingQueuedInComposer: 'Siḷḷiq kinguliq atausiq composer-mi',
    queueEdit: 'Siḷḷiq',
    queueSendNext: 'Kinguliq',
    queueSend: 'Nailguq',
    queueDelete: 'Nalliq',
    queueResume: 'Utquq',
    queueResumeTip: 'Sitchuq Stop-mun — utquq nailguq kinguliq atausriit',
    queueStuckTitle: 'Kinguliq uqausriq nailguqnagu',
    queueStuckBody: 'Kinguliq atausiq nailguqnagu. Una kinguliq-mi — pisuk nailguq atausriq.',
    previewUnavailable: 'Qiaqtuqnagu',
    previewLabel: label => `Nallunriit ${label}`,
    couldNotPreview: label => `Preview ${label} qaujimajut`,
    removeAttachment: label => `Aullaq ${label}`,
    dictating: 'Uqautchiqsuq',
    preparingAudio: 'Piquksraq audio',
    speakingResponse: 'Uqautchiqsuq uqausriq',
    readingAloud: 'Uqautchiqsuq',
    themeSuggestions: 'Desktop theme pisuk',
    noMatchingThemes: 'Piqqusriitnagu theme.',
    themeTryPre: 'Pisuk ',
    themeTryPost: '.',
    attachLabel: 'Sulliq',
    files: 'Naasautit…',
    folder: 'Iḷisaq…',
    images: 'Qiniqtit…',
    pasteImage: 'Sulliq qiniqtaq',
    url: 'URL…',
    promptSnippets: 'Sura niqsait…',
    tipPre: 'Pisuk: qiaqtuq ',
    tipPost: ' sulliq naasautit.',
    snippetsTitle: 'Sura niqsait',
    snippetsDesc: 'Piliq starter prompt sulliq composer-mi.',
    dropFiles: 'Fiila niqaaqamun ilaliqaaqamun.',
    dropSession: 'Niqaaq ta chat kuna ilaliqaaqamun.',
    snippets: {
      codeReview: {
        label: 'Kode qaaliqaaq',
        description: 'Kayurruq payaqta qaaliqaaqamun regressions-llu, edge cases dropped-llu, tests missing-llu.',
        text: 'Ilaaqtu kuna qaaliqaaqamun bugs-llu, regressions-llu, tests missing-llu.'
      },
      implementationPlan: {
        label: 'Payaq sura',
        description: 'Nalunaiqsruq suraġaich piqługu code-mun diff-at qanuqłuni.',
        text: 'Nalunaiqsruq qanuq code suraġaich piqługu.'
      },
      explainThis: {
        label: 'Qanuqłuni una',
        description: 'Pisruk code-mun qanuq sivuniqsuq suli ilaak key files-mun.',
        text: 'Qanuqłuni una qanuq sivuniqsuq suli naggaq key files-mun.'
      }
    },
    promptLab: {
      title: 'Prompt-nun ilaliyvik',
      description: "Qooŋit, saim-kun nallun, wall'ŋuŋ prompt-nun ilaliyqtut.",
      searchPlaceholder: 'Prompt-nun qooŋit',
      saved: 'Prompt-nun waliit',
      savedEmpty: 'Prompt-nun waliit ilaliyqaqtun',
      topicsTitle: 'Saim-nun',
      showLess: 'Waqłuku nallun',
      showMore: 'Taqqun nallun',
      filterAll: 'Tamaani',
      filterCore: 'OpenAmer',
      filterOwn: 'Wanngaliq',
      empty: "Prompt-nun mat'ŋuqtun",
      emptyHint: "Saim aleqsagun ilaliyqtun wall'ŋuŋ qooŋit-nun qallun.",
      newPrompt: 'Prompt nutaaq',
      newPromptTitle: 'Waqłuku',
      newPromptBody: 'Prompt-nun titirni [placeholders]-nun ilaliyqtun',
      savePrompt: 'Prompt-nun waliit',
      cancelPrompt: 'Waqłuku',
      bookmark: 'Prompt-nun bookmark-nun ilaliyqtun',
      unsavePrompt: 'Bookmark-nun qallun',
      removePrompt: 'Prompt-nun qallun',
      suggestedByCore: 'OpenAmer-nun qununat',
      createdByYou: 'Nunan ilaliyqtun',
      insertHint: 'prompt ilaliyqaqtun composer-nun ilaliyqtun',
      topics: {
        analyze: 'Ilaliyqtun',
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
        troubleshoot: 'Troubleshoot'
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
          body: '[area] qavalliaqtaqtuq qavalliaqtuq. Qanulliq qanulliq qanulliq qanulliq.',
          title: 'Qavalliaqtuq qanulliq'
        },
        'whats-missing': {
          body: '[goal] qanulliq qanulliq? Qanulliq qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'decision-record': {
          body: '[decision] qanulliq qanulliq: qanulliq, qanulliq, qanulliq, qanulliq, qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'second-opinion': {
          body: '[plan or code] qanulliq qanulliq. Qanulliq qanulliq, qanulliq qanulliq?',
          title: 'Qanulliq qanulliq'
        },
        'plan-my-day': {
          body: 'Qanulliq qanulliq qanulliq qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'summarize-thread': {
          body: 'Qanulliq qanulliq: qanulliq, qanulliq, qanulliq. 150 qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'draft-reply': {
          body: '[message] qanulliq qanulliq: qanulliq, qanulliq, qanulliq. Qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        checklist: {
          body: '[goal] qanulliq qanulliq qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'meeting-notes': {
          body: 'Qanulliq qanulliq qanulliq qanulliq, qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'resume-work': {
          body: 'Qanulliq qanulliq qanulliq qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'find-open-todos': {
          body: 'Qanulliq qanulliq TODO, FIXME qanulliq, qanulliq qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'recap-session': {
          body: '[topic] qanulliq qanulliq: qanulliq, qanulliq, qanulliq.',
          title: 'Qanulliq qanulliq'
        },
        'catch-up-changes': {
          body: 'Qanulliq qanulliq [date or commit] qanulliq qanulliq.',
          title: 'Alianniqtaġutik'
        },
        'restore-context': {
          body: 'Aġayunniq [task] repo-mik notes-mik: qaujisarniq, qaujisarniq qaujisarniq, imaluu qanruqtaġutik.',
          title: 'Aġayunniq qaujisarniq'
        },
        'code-review': {
          body: 'Qaujisarniq qaujisarniq, qaujisarniq qaujisarniq, imaluu qaujisarniq qaujisarniq. Qaujisarniq qaujisarniq, file-mik line-mik.',
          title: 'Code review'
        },
        'implementation-plan': {
          body: 'Implementation plan qaujisarniq: files, order of changes, risks, imaluu qaujisarniq qaujisarniq.',
          title: 'Implementation plan'
        },
        'explain-this': {
          body: 'Qaujisarniq qaujisarniq: entry point, data flow, imaluu qaujisarniq qaujisarniq.',
          title: 'Explain this code'
        },
        'write-tests': {
          body: 'Qaujisarniq qaujisarniq, imaluu qaujisarniq qaujisarniq. Qaujisarniq qaujisarniq.',
          title: 'Write the missing tests'
        },
        'find-bug': {
          body: 'Qaujisarniq [symptom]. Hypothesis qaujisarniq, qaujisarniq qaujisarniq, imaluu qaujisarniq qaujisarniq.',
          title: 'Find the bug'
        },
        'tighten-diff': {
          body: 'Diff qaujisarniq qaujisarniq. Qaujisarniq qaujisarniq.',
          title: 'Keep the diff small'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature]: data model, entry point, tests imaluu docs. File-mik qaujisarniq.',
          title: 'Scaffold a feature'
        },
        'write-readme': {
          body: 'README qaujisarniq: qaujisarniq, qaujisarniq, qaujisarniq, imaluu qaujisarniq.',
          title: 'Write the README'
        },
        'api-endpoint': {
          body: 'Endpoint qaujisarniq [resource]: route, validation, error cases imaluu qaujisarniq. Qaujisarniq qaujisarniq.',
          title: 'Add an endpoint'
        },
        'ui-component': {
          body: 'Build [component]: states for loading, empty, error imaluu full, imaluu keyboard access.',
          title: 'Build a UI component'
        },
        'sample-data': {
          body: 'Sample data qaujisarniq [entity]: 20 rows qaujisarniq.',
          title: 'Generate sample data'
        },
        'rename-across': {
          body: 'Qalliq [old name] [new name] allami, test, doc, config-llu. List-llu unuaq.',
          title: 'Qalliq allami codebase-llu.'
        },
        'extract-function': {
          body: 'Extract [block] a function-llu, test-llu. Behaviours-llu equal, name-llu why correct.',
          title: 'Extract a function-llu.'
        },
        'migrate-api': {
          body: 'Migrate [call site] to [new API]. List all behaviours difference, test each.',
          title: 'Migrate to new API.'
        },
        'update-deps': {
          body: 'Update [dependency] to newest compatible version, run checks, report what broke with diff that fixed.',
          title: 'Update dependencies.'
        },
        'format-pass': {
          body: 'Run formatter on [path] as separate commit, next real change readable. Prove diff formatting only.',
          title: 'Formatter-only pass.'
        },
        'tour-codebase': {
          body: 'Give me reading tour of codebase: five files explain most, right order, one sentence each.',
          title: 'Tour codebase.'
        },
        'teach-concept': {
          body: 'Teach me [concept] from what I know about [related thing], one example, one trap.',
          title: 'Teach me concept.'
        },
        'trace-dataflow': {
          body: 'Trace [value] from entry to storage and render. Name each hop file and function.',
          title: 'Trace data flow.'
        },
        'quiz-me': {
          body: 'Quiz me on [topic] five questions harder, explain missed.',
          title: 'Quiz me.'
        },
        'reading-list': {
          body: 'Give me short reading list on [topic]: primary sources first, each answer and omission.',
          title: 'Curate reading list.'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] top three costs numbers. Change nothing until repeat.',
          title: 'Profile hot path.'
        },
        'reduce-tokens': {
          body: 'Cut token cost of [prompt or request] half, keep answer parts. Show before after.',
          title: 'Reduce token cost.'
        },
        'cache-plan': {
          body: 'Design cache for [call]: key, invalidation, staleness risk, test prove stale read impossible.',
          title: 'Cache-illu'
        },
        'query-tuning': {
          body: 'Query-m [query] qanruqtuq, plan-im qanruqtuq qanruqtuq. Plan-im qanruqtuq, qanruqtuq qanruqtuq.',
          title: 'Query-m qanruqtuq'
        },
        'bundle-size': {
          body: 'Bundle-im [bundle] [size] qanruqtuq, qanruqtuq qanruqtuq. Size-im qanruqtuq.',
          title: 'Bundle-m qanruqtuq'
        },
        'set-tone': {
          body: 'Qanruqtuq [tone, e.g. blunt and short]. Code-im commits-im English-im.',
          title: 'Tone-m qanruqtuq'
        },
        'set-format': {
          body: 'Result-im qanruqtuq, three supporting lines. Preamble-im, summary-im.',
          title: 'Answer format-im qanruqtuq'
        },
        'define-boundaries': {
          body: 'Project-im rules: [do this], [do that]. Qanruqtuq.',
          title: 'Do and do not qanruqtuq'
        },
        'remember-context': {
          body: 'Durable context: [fact]. Future sessions-im qanruqtuq.',
          title: 'Context-im qanruqtuq'
        },
        'explain-my-style': {
          body: 'Messages-im qanruqtuq, working style five points, qanruqtuq.',
          title: 'Style-im qanruqtuq'
        },
        'release-checklist': {
          body: 'Release checklist [version]: verified, ships, announced, rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Migration plan [change]: steps, runs twice safely, verify stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Test plan [feature]: cases, one test, first write.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'Risks [plan]: likelihood, impact, early signal.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Rollback plan [change]: steps back, data preserved, prove rollback.',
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
        }
      }
    }
  },
  statusStack: {
    agents: 'Suraġaat',
    background: count => `${count} Qavvaq`,
    subagents: count => `${count} Suraġauraq${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Savaktiit ${done}/${total}`,
    running: 'Sivuniqtuq',
    stop: 'Sitchuq',
    dismiss: 'Nutqaq',
    exit: code => `Aniguk ${code}`,
    coding: {
      title: 'Suliaksraq naaq',
      noBranch: 'Amiqanngitchuq',
      detached: 'Ilaliqanngitchuq',
      clean: 'Nakuu',
      changed: count => `${count} allanngortut`,
      ahead: count => `${count} sivungani`,
      behind: count => `${count} kinguni`,
      review: 'Qimirrui',
      close: 'Matuk',
      openChanges: 'Aatchak allanngortut',
      openFile: 'Aatchak fiila',
      stage: 'Iḷaġi',
      unstage: 'Iḷaġitai',
      stageAll: 'Tamarmik iḷaġi',
      viewAsTree: 'Napaqtun takuġit',
      viewAsList: 'Atuġaatun takuġit',
      revert: 'Utiiŋŋit',
      revertAll: 'Tamarmik utiiŋŋit',
      revertConfirm: 'Una fiilap allannguutai nukhit, atanniqsimaruŋmun utiiŋŋit? Una utiiŋŋitaiḷḷa.',
      revertAllConfirm: 'Tamarmik allannguutit nukhit, fiilat atanniqsimaruŋmun utiiŋŋit? Una utiiŋŋitaiḷḷa.',
      staged: 'Iḷaġniqsaq',
      noChanges: 'Allannguutit piŋitchut',
      notRepo: 'Una Git-mun atuġnaġitḷa',
      noDiff: 'Allannguut takunnaqtuŋŋitqat',
      scopeUncommitted: 'Savaqsimanngitqat',
      scopeBranch: 'Ikarriq',
      scopeLastTurn: 'Kingulleq aŋŋiq',
      commit: 'Savaqsi',
      commitAndPush: 'Savaqsi & Agla',
      commitPlaceholder: 'Uqautchiaq (⌘↵ savaqsi)',
      generateCommitMessage: 'Savaqsi uqautchiaq piqagi',
      stopGenerating: 'Piqaqsran tukuaq',
      createPr: 'PR piqagi',
      openPr: 'PR amiq',
      ghMissing: 'GitHub CLI (gh) instal, PR amiqsran naitaġaq',
      agentShip: 'OpenAmer-mi PR-mik qulittaqniq',
      agentShipPrompt:
        'Kiniqtaqtuq qaujisarniq, commit-mik qulittaqniq, branch-mik push-niq, pull request-mik qulittaqniq.',
      newBranch: 'Branch-llu nutaaq',
      branchOffFrom: base => `${base}-mik new branch`,
      switchTo: branch => `${branch}-mit nutaaqquta`,
      switchFailed: branch => `Switch-niq ${branch}-mik ittuq`,
      worktrees: 'Worktree-llu'
    }
  },
  updates: {
    stages: {
      idle: 'Sikuqtuq…',
      prepare: 'Sikuqtuq…',
      fetch: 'Download-tuq…',
      pull: 'Sikuqtuq…',
      pydeps: 'Paliqtuq…',
      update: 'OpenAmer update-tuq…',
      rebuild: 'Desktop app-mik rebuild-tuq…',
      restart: 'OpenAmer restart-tuq…',
      done: 'Update paliqtuq',
      manual: 'Terminal-mik update-niq',
      guiSkew: 'Desktop app-mik update-niq',
      error: 'Update naliqtuq'
    },
    checking: 'Update-mik qaujisarniq…',
    checkFailedTitle: 'Update-mik qaujisarniq ittuq',
    tryAgain: 'Qulittaqniq',
    notAvailableTitle: 'Update ittuq',
    unsupportedMessage: 'OpenAmer version-a app-mik update-niq ittuq.',
    connectionRetry: 'Connection-mik qaujisarniq, qulittaqniq.',
    latestBody: 'Latest version-mik ittuq.',
    latestBodyBackend: 'Backend latest version-mik ittuq.',
    allSetTitle: 'Paliqtuq',
    availableTitle: 'New update ittuq',
    availableBody: 'OpenAmer new version-a install-niq ittuq.',
    availableTitleBackend: 'Backend update ittuq',
    availableBodyBackend: 'OpenAmer backend new version-a install-niq ittuq.',
    availableBodyNoChangelog: 'New version ittuq. Release notes ittuq.',
    updateNow: 'Update-i',
    maybeLater: 'Later',
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} ittuq.`,
    manualTitle: 'Terminal-mik update-niq',
    manualBody: 'OpenAmer command line-mik install-niq, update-niq terminal-mik. Paste-niq:',
    manualPickedUp: 'OpenAmer new version-mik qulittaqniq launch-niq.',
    guiSkewTitle: 'Desktop app-mik update-niq',
    guiSkewBody:
      'Backend update-tuq, desktop app package change-niq ittuq. Update OpenAmer desktop app (AppImage / .deb / .rpm).',
    copy: 'Koppi',
    copied: 'Aaqqiaqtuq',
    done: 'Taqqiqtuq',
    applyingBody:
      'OpenAmer updater window-mik qulittaqniq, OpenAmer automatically restart-tuq. OpenAmer-mik qulittaqniq update-tuq.',
    applyingBodyBackend: 'Remote backend update-tuq, restart-tuq. OpenAmer automatically reconnect-tuq.',
    applyingClose: 'Window-a close-tuq update-tuq, OpenAmer automatically reopen-tuq.',
    errorTitle: 'Update paliqtuq',
    errorBody: 'No worries — nothing was lost. Qulittaqniq.',
    notNow: 'Ima unalii.',
    applyStatus: {
      preparing: 'Backend-ka allrakun-lua…',
      pulling: 'Backend-ka allrakun-lua…',
      restarting: 'Backend restarting update-mik…',
      notAvailable: 'Update ittuq backend-mik.',
      failed: 'Backend allrakun-ga pilirrua-lua.',
      noReturn: 'Backend online ittuq. Update paliqtuq — check backend host.'
    },
    appErrors: {
      updateLocked: 'Update aborted: another OpenAmer window or terminal openamer ittuq. Close-niq, retry.',
      updateFailed: 'Update paliqtuq. No worries — nothing was lost. Qulittaqniq.'
    }
  },
  install: {
    stageStates: {
      pending: 'Suraaqqin',
      running: 'Install-llu',
      succeeded: 'Waten',
      skipped: "Atla'ellrua",
      failed: 'Sallunrilnguut'
    },
    oneTimeTitle: "OpenAmer-mun aturaqellrua kipaa'ellrua",
    unsupportedDesc: platform =>
      `First-launch automated install isn't available on ${platform} yet. Open Terminal and run the command below, then relaunch this app. Subsequent launches will skip this step.`,
    installCommand: "Aipaa'ellrua command",
    copyCommand: 'Command-llu copy',
    viewDocs: "Aipaa'ellrua docs view",
    installTo: 'Nallunrit',
    retryAfterRun: 'Nallunruat — takruq',
    setupChoiceTitle: 'OpenAmer Desktop nallunruat',
    setupChoiceDesc:
      'Ima app-llu nallunrilnguut OpenAmer gateway-llu, imalu nallunrilnguut OpenAmer-llu ima computer-llu.',
    connectExistingTitle: 'Nallunrilnguut OpenAmer-llu',
    connectExistingShort: 'Nallunrilnguut',
    connectExistingDesc:
      "Remote backend-llu session token wall' browser sign-in wall' aturaqellriit. Nunii nallunrilnguut.",
    installLocalTitle: 'OpenAmer-llu nallunrilnguut',
    installLocalDesc:
      'OpenAmer-llu aiggluku, Python environment-llu nallunruat, backend-llu ima computer-llu nallunruat.',
    localStartUnavailable: 'Nallunrilnguut nallunruat. OpenAmer Desktop-llu takruq nallunruat, takruq.',
    remoteSetupTitle: 'Nallunrilnguut OpenAmer-llu',
    remoteSetupDesc:
      "Gateway URL-llu igarruat. OpenAmer Desktop-llu nallunruat token wall' browser sign-in wall' aturaqellrii.",
    remoteUrlTitle: 'Aŋŋutit URL-a',
    remoteUrlDesc: 'Atuġit OpenAmer aŋŋutit URL-a tumma, https:// ilaliugu ungasikku.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Aŋŋutit ilitchuriaksaq naulaitchaaq...',
    probeError: 'OpenAmer aŋŋutit taapkuat tikitchuq nayuq.',
    identityProvider: 'iñuugaan tuniġaa',
    authTitle: 'Ilitchuriaksaq',
    authNeedsOauth: provider => `Israġit ${provider}-gun aŋŋutit una naulaitchaaq suli.`,
    authSignedIn: 'Browser israġniq naaġaa.',
    connected: 'Ilaġisimaaq',
    signIn: 'Israġit',
    signInWith: provider => `Israġit ${provider}-gun`,
    enterUrlFirst: 'Ilaannautip tikkuaviup aqqutaa siullermik islassiuk.',
    signInIncomplete: 'Atsiorfissamut iserfiaq isissutissaq naammatsinngitsoq matuvoq.',
    tokenTitle: 'Isissutissap nalunaaqqutaa',
    tokenDesc: 'Isissutissap nalunaaqqutaa avinngarusimasumi gateway-mi .env-miit assilillugu ikkussiuk.',
    pasteSessionToken: 'Isissutissap nalunaaqqutaa ikkussiuk',
    incompleteSignInTest: 'OAuth-imut isissutissamik piumasaqartumut gateway-mut misiliinnginnermi atsiorsimassaatit.',
    incompleteTokenTest: 'Gateway-mut misiliinnginnermi isissutissap nalunaaqqutaa islassiuk.',
    testConnection: 'Attaveqaat misiliguk',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-mut attaveqarpoq.`,
    applyRemote: 'Atuutilersiguk attaveqaqqillutillu',
    backToSetup: 'Uterit',
    failedTitle: 'Ikkussineq iluatsinngilaq',
    settingUpTitle: 'OpenAmer Agent setup-ŋa',
    finishingTitle: 'Iluani waten-ŋa',
    failedDesc:
      "Install-ŋat iluani tapviat allrakunrilugu. Windows-ŋun, OpenAmer CLI wall'ku desktop-ŋun allrakunrilugu, una ugraluku. OpenAmer iluani uqutaillugu, una iluani aturluku. Details-ŋat una ataani nallunrilugu wall'ku desktop log-ŋun, transcript-ŋun nallunrilugu.",
    activeDesc:
      'Una ataani aturluku. OpenAmer installer-ŋa dependencies-ŋat download-ŋa, machine-ŋun configure-ŋa. Una iluani aturluku, una skip-ŋa.',
    progress: (completed, total) => `${completed} ng ${total} tukuk`,
    currentStage: stage => ` -- ittaq: ${stage}`,
    fetchingManifest: 'Installer manifest-ŋa fetch-ŋa...',
    error: 'Alatnaq',
    hideOutput: 'Installer output-ŋa ilaliq-ŋa',
    showOutput: 'Installer output-ŋa qil-ŋa',
    lines: count => `${count} ilaaq${count === 1 ? '' : 's'}`,
    noOutput: 'Output-ŋat sua-i-ŋun ilaliq-ŋa.',
    cancelling: 'Aaqqiaqtuq...',
    cancelInstall: 'Aaqqiaqtuq install',
    transcriptSaved: 'Taqqiqtuq full transcript',
    copiedOutput: 'Kapiqtuq!',
    copyOutput: 'Kapiq output',
    reloadRetry: 'Aaqqiaqtuq imaluq'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent aaqqiaqtuq',
    headerDesc: 'Model provider-imik qanruqtuq. Aaqqiaqtuq qatitut.',
    preparingInstall: 'OpenAmer install aaqqiaqtuq. Minutaq qatitut.',
    starting: 'OpenAmer qalluarniq...',
    lookingUpProviders: 'Provider-imik qimmirniq...',
    collapse: 'Aaqqiaqtuq',
    otherProviders: 'Suna provider-t',
    haveApiKey: 'API key-a nallrua',
    chooseLater: 'Provider-a kingqerrluku',
    recommended: 'Qannguaq',
    connected: 'Qallrutet',
    featuredPitch: "Sua'niq subscription, 300+ frontier model-t — OpenAmer-ni qanrutelluku qannguaq",
    fireworksPitch: 'Model API toqaq — Fireworks-ni qanrutelluku frontier model-t',
    openRouterPitch: "Sua'niq key, model-t pui'pui' — qannguaq nallun ayuq",
    apiKeyOptions: {
      fireworks: {
        short: 'model API toqaq',
        description: 'Fireworks AI-ni qanrutelluku model-t-ni toqaq nallrungqellrua.'
      },
      openrouter: {
        short: "sua'niq key, model-t pui'pui'",
        description:
          "Sua'niq key-ni qanrutelluku model-t pui'pui' qanrutelluku. Nutaraq installs-t qannguaq nallun ayuq."
      },
      openai: {
        short: 'GPT-klassan moŋŋat',
        description: 'OpenAI moŋŋan nalluni naunani.'
      },
      gemini: {
        short: 'Gemini moŋŋat',
        description: 'Google Gemini moŋŋan nalluni naunani.'
      },
      xai: {
        short: 'Grok moŋŋat',
        description: 'xAI Grok moŋŋan nalluni naunani.'
      },
      local: {
        short: 'nunamkellrua',
        description:
          'OpenAmer nalluni nunamkellruan OpenAI-nallun moŋŋan (vLLM, llama.cpp, Ollama, etc.) nalluni naunani.'
      }
    },
    backToSignIn: 'Ulaunani sign in-ni.',
    getKey: 'Kii naunani.',
    replaceCurrent: 'Nalluni kii',
    pasteApiKey: 'API kii nalluni',
    localApiKeyPlaceholder: 'API-muunaqtuq (piumaguvin — endpoint-ivit ataaŋŋaisimappat kisian)',
    couldNotSave: 'Credential-mik annaasivigijaunngilaq.',
    connecting: 'Attaqtuq',
    update: 'Nutaaq',
    flowSubtitles: {
      pkce: 'Browser-vit ammaqtuq atauttimi isiqquplutit, taava maani nangillugu',
      device_code: 'Browser-vit verification-mik quviaqtuq ammaqtuq — OpenAmer atauttimi attaveqtuq',
      external: 'Terminal-vit ataasiinnaq isiqqugavit, taava chat-mut utiqtuq'
    },
    startingSignIn: provider => `Isiaqqunmi aallartitaq ${provider}...`,
    verifyingCode: provider => `Code-vit nalunaqtuq ${provider}-mik...`,
    connectedProvider: provider => `${provider} attaveqtuq`,
    connectedPicking: provider => `${provider} attaveqtuq. Model-ivik aalajangersaġiŋ...`,
    signInFailed: 'Isiaqqunmi ajunngilaq. Utiqilluni misiliguk.',
    pickDifferentProvider: 'Alla tuniyaaq atuqqaġit',
    signInWith: provider => `${provider}-kun isiq`,
    openedBrowser: provider => `${provider} quppagviŋmi mataġmigut.`,
    authorizeThere: 'OpenAmer uumi atuqqaġit.',
    copyAuthCode: 'Atuqqaġutim code-a kopiġit, ataani ikkit.',
    pasteAuthCode: 'Atuqqaġutim code-a ikkit',
    reopenAuthPage: 'Atuqqaġutim makpiġaa ataqqi mataġit',
    autoBrowser: provider =>
      `${provider} quppagviŋmi mataġmigut. OpenAmer uumi atuqqaġit, nalliŋŋuaq ilaagutin — kopiġiŋŋitun ikkiiŋŋitun.`,
    reopenSignInPage: 'Isiqtim makpiġaa ataqqi mataġit',
    waitingAuthorize: 'Utuqqaġivutin atuqqaġiññiaġapta...',
    externalPending: provider =>
      `${provider} nammi CLI-kun isiqtuq. Una command terminal-mi aŋalatiġit, tava qaaqit, "Isiqsuaq" atuqqaġit:`,
    signedIn: 'Isiqsuaq',
    deviceCodeOpened: provider => `Qiñiġutiŋmi ${provider} matuaġa. Una allak tavra iserli:`,
    reopenVerification: 'Naunġaġniq makpiġaaq matuaġi',
    copy: 'Piiqsiruq',
    defaultModel: 'Atuġnaġisaaq model',
    freeTier: 'Akipġuq quli',
    pro: 'Savaaqtuq',
    free: 'Akipġuq',
    price: (input, output) => `${input} iser / ${output} anit Mtok-mik`,
    change: 'Alliġi',
    startChatting: 'Aullaġi',
    docs: provider => `${provider} naaqsruutit`
  },
  modelPicker: {
    title: 'Model alliġi',
    current: 'ittaq:',
    unknown: '(uunnanuun)',
    search: 'Sikuqtuq providers-ik imaluuq models-ik...',
    noModels: 'Models-ik qanullaq.',
    addProvider: 'Provider aqqigivuq',
    loadFailed: 'Models-ik aqqigivuttuq',
    noAuthenticatedProviders: 'Authenticated providers-ik qanullaq.',
    pro: 'Suliqaq',
    proNeedsSubscription: 'Pro models-ik OpenAmer subscription-ik aqqigivuq.',
    free: 'Nalunnaq',
    freeTier: 'Nalunnaq niuvirvik',
    priceTitle: 'Input / Output aqquq million tokens-ik',
    wasPrice: 'uunnanuun'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Models-ik qanullaq',
    noAuthenticatedProviders: 'Authenticated providers-ik qanullaq.',
    addProvider: 'Provider aqqigivuq…'
  },
  shell: {
    windowControls: 'Qaŋŋaq atautchiqutit',
    paneControls: 'Tallimik atautchiqutit',
    appControls: 'App atautchiqutit',
    modelMenu: {
      search: 'Models-ik qanullaq',
      noModels: 'Models-ik qanullaq',
      editModels: 'Models-ik aqqigivuq…',
      refreshModels: 'Models-ik qaqqiqtuq',
      fast: 'Makittuq'
    },
    modelOptions: {
      noOptions: 'Model-ik qanullaq',
      options: 'Nalgutit',
      thinking: 'Iñuuniaqtuq',
      fast: 'Makittuq',
      effort: 'Aŋuniallak',
      minimal: 'Mikittuq',
      low: 'Kiiññaq',
      medium: 'Aqpaich',
      high: 'Qimmiq',
      xhigh: 'Qimmiq atausiq',
      max: 'Quliŋŋuaq',
      ultra: 'Quliqpaaq',
      updateFailed: 'Malliġutik nutaaqsruq nakuuruq',
      fastFailed: 'Makittuq nutaaqsruq nakuuruq'
    },
    gatewayMenu: {
      gateway: 'Aŋmaġvik',
      connected: 'Atausriqsuq',
      connecting: 'Atausriqtuq',
      offline: 'Iḷaŋitchuq',
      inferenceReady: 'Nalunnaqsiññaqtuq',
      inferenceNotReady: 'Nalunnaqsiññaqtuq kuma',
      checkingInference: 'Nalunnaqsiññaq siññivik',
      disconnected: 'Atausriqsuq kuma',
      openSystem: 'System panelivik aullaq',
      connection: label => `Atausriq: ${label}`,
      recentActivity: 'Ukiuniqsruq savaqatigiik',
      viewAllLogs: 'Qaiñiq tamanna logit →',
      messagingPlatforms: 'Uqautchiq nuna'
    },
    approvalMode: {
      title: 'Tallimaniq nuna',
      ariaLabel: mode => `Tallimaniq nuna: ${mode}`,
      manual: "Atqa'asiq",
      manualDescription: 'Apqut tallimaniq piqtuq savaqatigiik',
      smart: 'Naaqerqellruuten',
      smartDescription: 'Automatically savaqatigiik nalunnaqsiññaq apqut piqtuq',
      off: 'Kumiq',
      offDescription: 'Pisruq tallimaniq apqutit piññaq'
    },
    statusbar: {
      unknown: 'nalaunnaq',
      restart: 'nutaaqpisruq',
      update: 'nutaaqsruq',
      updateInProgress: 'Nutaaqsruq savaqatigiññaqtuq',
      commitsBehind: (count, branch) => `${count} allanaitchuan${count === 1 ? '' : 's'} tuniq ${branch}`,
      desktopVersion: version => `OpenAmer Kallunriŋa v${version}`,
      backendVersion: version => `Nallunriŋa v${version}`,
      clientLabel: version => `tuaten v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Qikiqtaq: ${host}`,
      connectionCloud: host => `Siiġŋa: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-muu qasirnituq ${host} · tikuqtuq qauyutsiqtuq`,
      connectionSshTooltip: host => `SSH-mi qasirnituq ${host} · tikuqtuq qauyutsiqtuq`,
      connectionRemoteTooltip: host => `Remote backend-muu qasirnituq ${host} · tikuqtuq qauyutsiqtuq`,
      backendLabel: version => `nallunriŋa v${version}`,
      commit: sha => `taiñiqtaa ${sha}`,
      branch: branch => `ŋaŋŋaq ${branch}`,
      closeCommandCenter: 'Alleqatuq quyruq',
      openCommandCenter: 'Alleqatuq kaqruq',
      showTerminal: 'Qilpaktuq naqruq',
      hideTerminal: 'Qilpaktuq quyruq',
      gateway: 'Aigartuaq',
      gatewayReady: 'Naqrutet',
      gatewayNeedsSetup: 'Ilali',
      gatewayChecking: 'Naqarruq',
      gatewayConnecting: 'Kaqriq',
      gatewayOffline: 'Aigartuq',
      gatewayRestarting: 'Aqqaļuġnaq…',
      gatewayTitle: 'OpenAmer inference gateway-ko status-a',
      agents: 'Agent',
      closeAgents: 'Malleq agent',
      openAgents: 'Kaikaq agent',
      subagents: count => `${count} ikayuqti${count === 1 ? '' : 's'}`,
      failed: count => `${count} nakuuŋitchuq`,
      running: count => `${count} aqsraqtuq`,
      cron: 'Cron',
      openCron: 'Kaikaq cron job',
      webhooks: 'Web-katchiit',
      openWebhooks: 'Kaikaq webhooks',
      starmap: 'Naaqun graph',
      openStarmap: "Naaqerkat neq'elriaq siva",
      turnRunning: 'Ayagtelluku',
      currentTurnElapsed: "Kingu mun pini'ran",
      contextUsage: 'Ilaqut aturaqelluku',
      contextUsagePanel: {
        categories: {
          conversation: 'Qalluniq',
          mcp: 'MCP',
          memory: "Neq'elriaq",
          rules: 'Maligtaat',
          skills: 'Maligtaalluut',
          subagent_definitions: 'Ilalii maligtaat',
          system_prompt: 'Qilanaaq suraq',
          tool_definitions: 'Ilalii suraqat'
        },
        empty: 'Context data suli qanngitchuq',
        loading: 'Breakdown uuktuqpaktuq…',
        percentFull: percent => `${percent}% Ilumuuq`,
        title: 'Context atuġaġniq',
        tokenSummary: (used, max) => `${used} / ${max} Token-it`
      },
      openContextUsage: 'Context atuġaġniq breakdown amiḷḷa',
      session: 'Sessiaq',
      runtimeSessionElapsed: 'Runtime sessiaq aqqaaqtuq',
      yoloOn:
        'YOLO atuġnaqtuq — sakpalliġnaqtuq command-it auto-approve-ai. Off-aaġlugu click. Shift+click tamatmanun toggle-aqtuq.',
      yoloOff:
        'YOLO atuġnaġitchuq — click-ługu sakpalliġnaqtuq command-it auto-approve-ai. Shift+click tamatmanun toggle-aqtuq.',
      modelNone: 'qanngitchuq',
      noModel: 'model qanngitchuq',
      switchModel: 'Modeli allamtaa',
      openModelPicker: 'Modeli pickeri nunguutaa',
      modelPinned: 'Naaqerruateng; nutaaq chatet nallunrit nallunrilkut',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Nuniiqtut iluani',
    panelsAria: 'Nuniiqtut iluani panelet',
    files: 'File systemi',
    terminal: 'Terminali',
    noFolderSelected: 'Folderi nallunrilkuq',
    changeCwdTitle: 'Nuniiqsaq allamtaa',
    remotePickerTitle: 'Qaunrit folderi allamtaa',
    remotePickerDescription: 'Backend-imi iluani sikuqerluku.',
    remotePickerSelect: 'Ilua nauwa',
    folderTip: cwd => `${cwd} — naaqsivik allannguġlugu klik`,
    openFolder: 'Ilua nallunrilku',
    refreshTree: 'Naaqerruut nutaraqelluku',
    collapseAll: 'Ilua tamarmeng qullunrilkuni',
    previewUnavailable: 'Sikuqerlua nauwaatellrua',
    couldNotPreview: path => `${path} qauyutsiqtuq qasirnituq`,
    noProjectTitle: 'Maligtaq nallunrilkua',
    noProjectBody: 'Maligtaq nallunrilkuni, kalikat sikuqerluten allraklukunrilnguten.',
    noProjectOpen: 'Maligtaq nallunrilkua',
    noDiffs: 'Allraklukunrilnguut',
    unreadableTitle: 'Naaqsruġnaġitlhaq',
    unreadableBody: error => `Naaqsruġnaġitlhaq una quppaq (${error}).`,
    emptyTitle: 'Imaiq',
    emptyBody: 'Una quppaq imaiq.',
    treeErrorTitle: 'Napaaqtuq naluġniq',
    treeErrorBody: 'Faiłat napaaqtuq naluġniq una quppaq takuġługu.',
    tryAgain: 'Ammasraġutigik',
    loadingTree: 'Faiłat napaaqtuq iḷaliñaqtuq',
    loadingFiles: 'Faiłat iḷaliñaqtut',
    terminalHide: 'Taminal israġik',
    terminalsAria: 'Taminalit',
    terminalNew: 'Taminal nutaaq',
    terminalCloseOthers: 'Maltaq ellamtaat',
    terminalCloseAll: 'Maltaq tamallik',
    addToChat: 'Qaaqqut qallunmi'
  },
  zones: {
    showHeader: 'Header qauyutsiqtuq',
    hideHeader: 'Header qasirnituq',
    minimize: 'Mikigi',
    restore: 'Utiqti',
    closeRunningTitle: 'Running tab qasirnituq?',
    closeRunningBody: 'Chat qauyutsiqtuq. Tab qasirnituq — session qauyutsiqtuq sidebar-mik qasirnituq.',
    closeRunningConfirm: 'Tab sapaġi',
    closeOthers: 'Allat sapaġina',
    closeToRight: 'Talliġñaaq sapaġina',
    closeAll: 'Tamarmik sapaġina',
    newSessionTab: 'Naaqerruatellrua aipaan',
    split: dir => `mamallrua ${dir}`,
    move: dir => `nutarrluku ${dir}`,
    dirUp: 'sillu',
    dirDown: 'qallaa',
    dirLeft: 'aqqalu',
    dirRight: 'mannaktuq',
    pluginDisabled: pluginId => `plug-in "${pluginId}" akneqafiga`,
    pluginDisabledBody: 'Settings → Plugins-mi qauyutsiqtuq.',
    missingPane: paneId => `pu'urruq pane: ${paneId}`,
    editTitle: 'Ilaliurraat',
    editHint: 'Layout qauyutsiqtuq, panes zones-mi qauyutsiqtuq. Right-click zone split.',
    reset: 'Huuqaq',
    templates: 'Qaqqiqqat',
    custom: 'Nallunait',
    newGridLayout: 'Noqairrun qaqqiqqa',
    saveCurrentAs: 'Nallruuq nallunait noqairrun qaqqiqqa',
    nameLayoutPlaceholder: 'Nallunait noqairrun atqa…',
    deletePreset: name => `pikneqa ${name}`,
    zoneEditorTitle: 'Noqairrun qaqqiqqa',
    editorHintPre: 'tikuqtuq split · ',
    editorHintPost: ' unnalaq noqairrun · noqairrun ilaliuq to qaqilleq · noqairrun ilaliuq to qaqqiqqa',
    templateColumns: 'Sisqat',
    templateRows: 'Iiqat',
    templateGrid: 'qalliq',
    templatePriority: 'tusaq',
    zoneTag: index => `qalliq ${index}`,
    mergeZones: count => `tallur ${count} qalliq`,
    customZoneName: count => `tallur ${count}-qalliq`,
    layoutNamePlaceholder: fallback => `qalliq tusaq (${fallback})`,
    saveApply: 'tallur & tallur',
    notExpressible: 'qalliqtallur (pinwheel) — nunat nunat',
    zoneCount: count => `${count} qalliq`
  },
  errors: {
    genericFailure: 'Qaillun',
    boundaryTitle: 'Interface-mun taqellrua',
    boundaryDesc: 'View-mun unexpected error qaillun. Chats-llu settings-llu nallunrit.',
    reloadWindow: 'Window-a tunluk',
    openLogs: 'Logs-aq open'
  },
  ui: {
    search: {
      clear: 'Qilaut-kan qilaut'
    },
    pagination: {
      label: 'Makpiġaatigun',
      previous: 'Sivua',
      previousAria: 'Sivuani nunii-ranun',
      next: 'Kingua',
      nextAria: 'Kinguani nunii-ranun'
    },
    sidebar: {
      title: 'Aitquta',
      description: 'Aitquta-llu taana tunluku.',
      toggle: 'Aitquta-llu pillruq'
    }
  },
  menu: {
    file: 'Qaqit',
    view: 'Taqiq',
    agent: 'Aaqqiuraaq',
    help: 'Iguuqi',
    newSession: 'Aaqqiuraqtuq',
    settings: 'Aaqqiuraat',
    sidebar: 'Qimiqtaq',
    fileBrowser: 'Qaqit aqqiuraaq',
    layoutEditor: 'Aaqqiuraqtuq',
    skills: 'Iliuqtaat',
    cron: 'Aaqqiuraat',
    profiles: 'Aaqqiuraat',
    agents: 'Ilaliit',
    artifacts: 'Ilaliin',
    keybinds: 'Kaaqutai kungutai',
    about: 'OpenAmer-ñun',
    search: 'Yuarutun',
    language: 'Yugtun',
    theme: 'Nallun',
    themeLight: 'Qaaqtun',
    themeDark: 'Qiltaq',
    themeSystem: 'Nalluniit'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ready-aaqaaq.',
          'Tumaa qanuq ittuq?',
          'Qanuqpunniqutik aalliaqtuq.',
          'Kapiqtuq, qanuqpunniqutik.',
          'Aalliaqtuq.'
        ],
        bodies: [
          'Apaatit, qanulliaqit, uaqatit. Code-nik qiviuqtuq, tools-nik aalliaqtuq, shipping-nik ikiliuqtuq.',
          'Qanuqpunniqutik qanuq ittuq. Tools-nik piiqtuq, plan-nik qiviuqtuq, risky steps-nik ikiliuqtuq.',
          'File path, traceback, uaqatit. Investigate-tuq, next steps-nik qiviuqtuq, reversible-nik ikiliuqtuq.',
          'Repo-nik search-tuq, files-nik edit-tuq, tests-nik run-tuq, PRs-nik open-tuq. Goal-nik qiviuqtuq, mechanical parts-nik ikiliuqtuq.',
          'Task, question, snippet. Session-nik qiviuqtuq, sources-nik cite-tuq, unsure-mi apaatit.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tumaa qanuq hacking-tuq?',
          '*stretches* qallun codeg-lua, nya',
          'mrrp! nutaaq session openqellria',
          'kunuu up, kigru tunlleq',
          'nyaaa~ OpenAmer reportallria'
        ],
        bodies: [
          'file pasteqellka, bug-lu aturluku, repo-llu ununneqellka. failing test-luun pounceqellka, clean diff-luun ununneqellka, nyan~',
          'task-lu qanrutellka. patch, test, PR-luun purr-llu qanrutellka. careful - unused import-luun niplyaqqa!',
          'goal-lu ununneqellka, codebase-luun chase-llu. read, edit, run - tamarmeng twitchy kunuu-lu.',
          'error-llu plan-llu pasteqellka. hunt-llu debug-llu: qaillun, thorough, zoomie-llu.',
          'speak-llu, file-luun read-llu, test-luun run-llu, branch-luun curl up, tidy commit-llu.'
        ]
      },
      concise: {
        headlines: ['Qallun.', 'Input-luun waitellria', 'Ayagaqellka.', 'Ulluunniq', 'Tikiq'],
        bodies: [
          'Piqatiq. Qauyutit.',
          'Koda, qauyutit, uviaq. Qalluunnat, qattut.',
          'Aputiq. File-it qauyutit, test-it run-it, patch-it ship-it. Qattut.',
          'Uqutit qattut. Qauyutit qattut.',
          'Command, aputiq, file path. Qauyutit.'
        ]
      },
      creative: {
        headlines: [
          'Blank repo, cursor uviaq',
          'Canvas qattut, compiler uviaq',
          'Piqatiq',
          'File qattut, uviaq',
          'Muse patch-it'
        ],
        bodies: [
          "Qanuq pilruarru? Iḷuġaaq, ilaquyruq-llu pilruarru, wall'ooq. I'anga pilruarru.",
          "Sparks-llu nallunritellruuten — feature-llu, refactor-llu, wild prototype-llu — I'anga code-llu pilruarru, igarruq-llu.",
          "Nallunritellruuten, piqaaŋuut-llu. I'anga test-llu, file-llu, API-llu piqamta pilruarru.",
          'Pilruarru-llu nallunritellruuten, spec-llu-llu. Nunguqsugut prototype-llu pilruarru, qanrutellruuten, allrakku nallunritellruuten.',
          "Qanuq qilruaran nallunritellruuten. I'anga example-llu qilruarru, snippet-llu pilruarru, commit-llu nallunritellruuten."
        ]
      },
      helpful: {
        headlines: [
          'Nallunriitkellruuten',
          'Qanuq ikayunrilnguut tema?',
          'Nunguqsugut',
          'Qanuq pisqutan nallunritellruuten',
          'Qauyagaa, OpenAmer-llu una'
        ],
        bodies: [
          'Nauwaq-llu igarluku, test-llu igarluku, bug-llu pisquta, PR-llu pilruarru. Nallunritellruuten nunguqsugut.',
          'File-llu nallunritellruuten, error-llu iḷuġaaq, qanuq pilruaran nallunritellruuten. Nallunritellruuten.',
          "Suraq: nunii diff-ka, test suite-ka, wall'ukuq taaqellra. Kinaun iluani aperi.",
          "Niiwi files-ka allrakun, commands-ka allrakun, web-ka allrakun, wall'ukuq bugs-ka sallunani. Task-ka tunluki.",
          "Repo path-ka wall'ukun taaqellra. Reply-ka allrakun sallunani, files-ka nallrakun link-ka."
        ]
      },
      hype: {
        headlines: [
          'TAAQAA! SHIP-ERTAQAA!',
          'OPENAMER QARĠUQTUAQ. LFG.',
          'Session-ka allrakun, W-tun iluani',
          'TAMALLRAKUQ DIALED IN',
          'Suraq. Suraq-llu. Suraq-llu-llu.'
        ],
        bodies: [
          "Bug-ka, repo-ka, feature idea-ka tunluki - TAMALLRAKUQ LOCKED IN. Diff-tun clean. Test-tun green. HUK'AM.",
          'Task-ka tunluki, nallrakun. Files read-ka, tests run-ka, PR-tun open-ka - tena takuq aturluku, friend.',
          'Bug-ka nallrakun iluani nangiqellrua. Read-ka, patch-ka, test-ka, commit-ka niiwi. TAAQAA.',
          'Task-ka tunluki. Files-ka niiwi, failing tests-ka niiwi, commit-ka SLAPS. Yaa yai yai.',
          "Sillaliq wanngitchaaq wall'ukuq refactor - qaillun. Una singuq kayan nallun. Kalleq atqa, taaq ilaqut."
        ]
      },
      kawaii: {
        headlines: [
          'Hiii! Qailluni ilaqut! (^_^)',
          'openamer-chan una here! <3',
          'Taa kayan kattuut!! :3',
          'Sila wish aturruun~',
          'Qailluni quyaqaaq! (>.<)'
        ],
        bodies: [
          "Bug wall'iqaq path wall'iqaq paste-lluni, una ilali. Tests, diffs, PRs - kattuut care! *sparkle*",
          "Qaillun qanuq pilirtuq! Refactors, wall'ukut helper-llu, wall'ukut scary repo-llu quyaqaaq (>w<)",
          "Sillaliq, goal, wall'ukut folder-llu aigun. Una quyaqaaq love-llu singuq commit message-llu tidy-lluni!",
          'Kalleq atqa at aaten, singuq! Tests run-lluni, file-llu patch-lluni, repo-llu cozy-lluni qaillun <3',
          "Hi qauyaq wall'iqaq stack trace paste-lluni! Kalleq wanngitchaaq, repo tangled-llu wanngitchaaq. Taa kattuut untangle-lluni!"
        ]
      },
      noir: {
        headlines: [
          'Allrak repo, allrak sanaaq unni',
          'Cursor qimiqtuq. Naama qimiqtuq.',
          'OpenAmer. Code qisunniqti.',
          'Qiaqtuq qilaaq, open prompt',
          'Taqqiqtuq qisunniq'
        ],
        bodies: [
          'Taqqiqtuq qisunniq. File-niq qisunniq, qisunniq qisunniq, diff-niq qisunniq.',
          'Bug-niq. Patience-niq terminal-niq. Case-niq qisunniq.',
          'Stack trace, suspect file, alibi. Qisunniq qisunniq truth-niq.',
          'Bug-niq trail-niq. Repo-niq lead-niq - patch-niq, close file.',
          'Typo, segfault, architecture - keys-niq. Clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Code-niq inquire-niq. Ask.',
          'Blinking cursor, open mind',
          'Single question-niq',
          'Kootaq qauyutik, qimigutqutik',
          'Aaqqiaqtuq qauyutik qauyutunniqtuq'
        ],
        bodies: [
          'Qauyutik qauyutunniqtuq? Qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq.',
          'Qauyutik qauyutunniqtuq. Qauyutik qauyutunniqtuq; qauyutik qauyutunniqtuq - qauyutik qauyutunniqtuq.',
          'Qauyutik qauyutunniqtuq? Qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq.',
          'Qauyutik qauyutunniqtuq. Qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq.',
          'Qauyutik qauyutunniqtuq. Qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq.'
        ]
      },
      pirate: {
        headlines: [
          'Aaqqiaqtuq! Qauyutik qauyutunniqtuq',
          'OpenAmer qauyutik qauyutunniqtuq',
          'Qauyutik qauyutunniqtuq?',
          'Qauyutik qauyutunniqtuq, qauyutik qauyutunniqtuq',
          'Qauyutik qauyutunniqtuq'
        ],
        bodies: [
          'Aaqqiuraqtuqtuq - qitutaq, ataqquaq, uaqtuq - aaqqiuraqtuqtuq. Diffs aaqqiuraqtuq.',
          'Kodaqtuq aaqqiuraqtuq, tests aaqqiuraqtuq, PR aaqqiuraqtuq.',
          'Error-imik uaqtuqimik qanulliq. Stack trace aaqqiuraqtuq, green tests aaqqiuraqtuq.',
          'X-imik qanulliq. Kodaqtuq, aaqqiuraqtuq, commit-tuq.',
          'Bug-imik, repo path-imik, uaqtuqimik qanulliq. Docs aaqqiuraqtuq, kodaqtuq aaqqiuraqtuq.'
        ]
      },
      shakespeare: {
        headlines: [
          'Qanulliq, qanuq aaqqiuraqtuq?',
          'Hark! OpenAmer qanulliq',
          'Repository-mi qanuq?',
          'Cursor qanulliq',
          'Qanulliq, aaqqiuraqtuq'
        ],
        bodies: [
          'Bug-imik, file-imik, test-imik qanulliq, aaqqiuraqtuq diff-imik.',
          'Kodaqtuq aaqqiuraqtuq. Read, revise, patch aaqqiuraqtuq.',
          'Sivkigiaq stack trace-nga, anngaq-nga. Qanuq file-nga, test-nga, report-nga plainest verse-nga.',
          'Sivkigiaq aim-nga, qanuq branch-nga. Qanuq bug-nga, qanuq realm-nga.',
          'Line-nga intent-nga. Qanuq read-nga, edit-nga, commit-nga - qanuq history-nga unblemished-nga.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, task-nga?',
          'Waves clean-nga, ready-nga code-nga.',
          "Hangin' ten at prompt-nga.",
          'Help-nga, bro.',
          'Tide-nga up-nga, cursor-nga blinking-nga.'
        ],
        bodies: [
          'Drop file-nga, bug-nga, stack trace-nga - Qanuq ride-nga out-nga. Clean diff-nga, green test-nga, no wipeout-nga.',
          'Paste repo path-nga or bug-nga bumming-nga. Qanuq paddle-nga in-nga, fix-nga, paddle-nga out-nga. Easy-nga.',
          'Tell me vibe-nga: feature-nga, refactor-nga, hotfix-nga. Qanuq run test-nga, ship patch-nga, keep mellow-nga, brah.',
          'Big bug-nga? Little typo-nga? Whole rewrite-nga? Just point-nga. Qanuq handle code-nga; you chill-nga rad commit-nga.',
          'Task-mik atiqłutin, tavraŋniaqtuġikput. Atuġikka, allannguġikka, misigikka, commit-llu uvlup qaummataŋani siḷġaqtuq taamna qimakkiga.'
        ]
      },
      teacher: {
        headlines: [
          'Class aallartuq',
          'Uvlumi suna ilinniuġumaviuŋ?',
          'Tavraŋniaġikkit',
          'Aperġiḷiŋa',
          'Aallaaġikput tunngaviŋnit'
        ],
        bodies: [
          'Sumik file-mik, suvalummigluunniit, suvalummigluunniit aperiŋa. Suna pillugu taamna ilisaġiga, aaqqiġutinnaġaan piḷuguunniit pinnagu, misigisimaruamik malġuġutaġlugu.',
          'Code-mik misissuiḷḷugu, bug-mik aaqqisuiḷḷugu, suvalummigluunniit paasisuiḷḷugu nassiutġiŋa. Pisuŋaġlugu ilisaġikkit.',
          'Piqatiġiŋa. Piqutigaat avguġikka, tamaita ilisaġikka, tulliani kisimi aaqqiḷḷugu pisinnaanġitit.',
          'Code-a atautchimuġlugik atuġikput, piguataq isuaġikput, isumami ilisaġikput atautchimi atullaġuta.',
          'Topic-mik atiqtuŋ, snippet-migluunniit nassiutġiŋa. Ilisaġun, oqaasiŋmi diagram-ŋat, misigiuġutillu ilisaġikka.'
        ]
      },
      technical: {
        headlines: ['Shell ikuqtuq. Tusaayumaruŋa.', 'Agent loop manruumaq', 'Yuaqaaq', 'Stdin kaaq', 'Nunam inirruq'],
        bodies: [
          "Repo path, failing test, wall'uku stack trace nallunriitellru. Nunam: fs, git, exec, search, patch, http.",
          'Prompt nallunriitellru nunam aturluki. Nunam: multi-file edits, test runs, git ops, web fetches.',
          'Task nallunritellru. Plan, nunam aturluki, output nallunriitellru. Logs inline; diffs pre-apply nallunritellru.',
          "Natural language wall'uku structured commands aipaa. read -> plan -> patch -> test -> report.",
          "filesystem, terminal, git, browser, search. Change nallunriitellru; diffs wall'uku test output nallunritellru."
        ]
      },
      uwu: {
        headlines: [
          'uwu hewp-llu!',
          'openamer-san wistening-llu',
          '*keyboard uunruuq*',
          'Ilisimaglugich piqpaglugich savak!',
          'Pisrugniaqtuq pisruq-mun!'
        ],
        bodies: [
          'Akiliq buggy file-mik goal-miklu~ tusraaqtuq, patch-aaqtuq, test-aaqtuq, diff-mun mikiliurat pawprints-llu owo',
          'Uqaq task-mun, mikiliqsuq~ nakuuqtuaq clean commits-llu naglik refactors-llu nyuu~',
          'Qai error uqaq-mun! Tusraaqtuq culprit-mik, piqsaaqtuq, ulluqtuaq quvianaq test suite-mik owo',
          'Akkiliq repo path-mik bug-miklu ilisimaglugu uwu. Grr piqsaaq code-mun, nagliktin~',
          'Test-llu run-aaqtuq, file-llu edit-aaqtuq, PR-llu qai-aaqtuq. Uqaq uqaq-mun, ilagi uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Suna uvva suliqsrugut?',
        'Suna isruma?',
        'Suna OpenAmer tusraaqtuq?',
        'Nami suliqsrugut?',
        'Suna pisrugniaqtuq?'
      ],
      bodies: [
        'Bug, branch, plan, qanruq. Repo-m qimiqtuq, qanruqtuq.',
        'Code, aappaq, qanruq. Qimiqtuq, qanruqtuq.',
        'Task, qanruq, plan. Qanruqtuq.',
        'Problem, goal, file. Qimiqtuq, qanruqtuq.',
        'Context. Plan-m qanruqtuq.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode-im aaqqiaqtuq. Qanruqtuq?',
        '${label} OpenAmer qimiqtuq?',
        '${label} mode-im aaqqiaqtuq.',
        '${label} OpenAmer qanruqtuq?',
        'Taqqiqtuq?'
      ],
      bodies: [
        'Task, file, qanruq. Voice-m qanruqtuq, repo-m aaqqiaqtuq.',
        'Context, qanruq. Personality-m aaqqiaqtuq.',
        'Problem, file, allamta-llu tunluku. Nunan-llu nangerrluku-llu tunluku.',
        'Una-llu tunluku. Nunan-llu repo-mun tunluku.',
        'Qanuqtuuq tunisivik, uvanga ${label}-mi kiulluġa.'
      ]
    }
  }
})
