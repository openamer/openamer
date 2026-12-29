import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// km — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const km = defineLocale({
  common: {
    apply: 'អនុវត្ត',
    back: 'ត្រឡប់',
    save: 'រក្សា',
    saving: 'កំពុងរក្សា…',
    cancel: 'បោះបង់',
    change: 'ប្តូរ',
    choose: 'ជ្រើសរើស',
    clear: 'សម្អាត',
    close: 'បិទ',
    collapse: 'បង្រួម',
    confirm: 'បញ្ជាក់',
    connect: 'ភ្ជាប់',
    connecting: 'កំពុងភ្ជាប់',
    continue: 'បន្ត',
    copied: 'បានចម្លង',
    copy: 'ចម្លង',
    copyFailed: 'ចម្លងមិនបានជោគជ័យ',
    delete: 'លុប',
    docs: 'ឯកសារ',
    done: 'រួចរាល់',
    error: 'កំហុស',
    expand: 'ពង្រីក',
    failed: 'បរាជ័យ',
    formatJson: 'ប្រកប់ JSON',
    free: 'ឥតគិតថ្លៃ',
    loading: 'កំពុងផ្ទុក…',
    notSet: 'មិនបានកំណត់',
    refresh: 'ផ្លាស់ប្តូរឡើងវិញ',
    remove: 'ដកចេញ',
    replace: 'ជំនួស',
    retry: 'ព្យាយាមម្តងទៀត',
    run: 'ដំណើរការ',
    send: 'ផ្ញើ',
    set: 'កំណត់',
    skip: 'រំលង',
    update: 'ធ្វើបច្ចុប្បវើកិច្ច',
    on: 'បើក',
    off: 'បិទ',
    tryHint: term => `សាកល្បង “${term}”`
  },
  fileMenu: {
    revealFinder: 'បង្ហាញក្នុង Finder',
    revealExplorer: 'បង្ហាញក្នុង File Explorer',
    revealFileManager: 'បើកថតដែលមាន',
    revealInSidebar: 'បង្ហាញក្នុងដែល',
    copyPath: 'ចម្លងផ្លូវ',
    copyRelativePath: 'ចម្លងផ្លូវសម្រាប់',
    rename: 'ប្ដាញឡើងមានឈ្មោះ…',
    delete: 'លុប',
    renameTitle: 'ប្ដាញឡើងមានឈ្មោះ',
    renameLabel: 'ឈ្មោះថ្មី',
    deleteBody: 'វានឹងត្រូវបានផ្លាស់ទីទៅប្រព័ន្ធចូលដ្ឋាន — អ្នកអាចស្តារវាពីទីនោះ។',
    pathCopied: 'ផ្លូវត្រូវបានចម្លង',
    deleteTitle: name => `លុប ${name} ទេ?`
  },
  boot: {
    ready: 'OpenAmer Desktop រួចរាល់',
    steps: {
      connectingGateway: 'កំពុងភ្ជាប់ផ្លូវដែលផ្ទាល់',
      loadingSettings: 'កំពុងផ្ទុកការកំណត់ OpenAmer',
      loadingSessions: 'កំពុងផ្ទុកវគ្គសម្ភាពីថ្ងៃមុន',
      startingDesktopConnection: 'កំពុងចាប់ផ្ដើមការតាមដាប់ដែលផ្ទាល់',
      startingOpenAmerDesktop: 'កំពុងចាប់ផ្ដើម OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'ដំណើរការផ្ទៃក្រោយ OpenAmer បានបញ្ចប់។',
      backgroundExitedDuringStartup: 'ដំណើរការផ្ទៃក្រោយ OpenAmer បានបញ្ចប់កំឡុងចាប់ផ្ដើម។',
      backendStopped: 'ម៉ាស៊ីនខាងក្រោយបានឈប់',
      desktopBootFailed: 'ការចាប់ផ្ដើមដែលផ្ទាល់បានបរាជ័យ',
      gatewayConnectionLost: 'បាត់ការតភ្ជាប់ទៅផ្នាក់',
      gatewaySignInRequired: 'ត្រូវចូលក្នុងផ្នាក់',
      ipcBridgeUnavailable: 'ស្ពាន IPC សម្រាប់កុំព្យាបាលមិនអាចប្រើបាន។'
    },
    failure: {
      title: 'OpenAmer មិនអាចចាប់ផ្តើមបាន',
      description:
        'ផ្នាក់ផ្ទៃក្រោយមិនបានដំឡើងឡើង។ សូមសាកល្បងវិធីស្តារសង្គ្រោះណាមួយខាងក្រោម។ ការនេះមិនលុបដំឡើងការជជែកឬការកំណត់របស់អ្នកទេ។',
      remoteTitle: 'ត្រូវចូលក្នុងផ្នាក់ចម្ងាយ',
      remoteDescription:
        'សម័យផ្នាក់ចម្ងាយរបស់អ្នកបានផុតកំណត់។ សូមចូលម្តងទៀតដើម្បីតភ្ជាប់ឡើងវិញ។ ការនេះមិនលុបដំឡើងការជជែកឬការកំណត់របស់អ្នកទេ។',
      retry: 'សាកល្បងម្តងទៀត',
      repairInstall: 'កែល្បងការដំឡើង',
      useLocalGateway: 'ប្រើផ្នាក់ក្នុងមូលដ្ឋាន',
      gatewaySettings: 'ការកំណត់ផ្នាក់',
      back: 'ត្រឡប់ក្រោយ',
      openLogs: 'បើកកំណត់ចំណត់',
      repairHint: 'ការកែល្បងការដំឡើងនឹងដំឡើងកម្មវិធីត្រឡប់ឡើងវិញ ហើយអាចបញ្ចប់ច្រើននាទីនៅលើម៉ាស៊ីនថ្មី។',
      signOutAndSignIn: 'ចាកចេញ ហើយចូលវិញ',
      remoteFailureHint: 'ពិនិត្យ URL ផ្នាក់ និងចូលក្នុងក្រោមការកំណត់ផ្នាក់ ឬប្តូរទៅប្រើផ្នាក់ក្នុងមូលដ្ឋាន។',
      hideRecentLogs: 'លាក់កំណត់ចំណត់ថ្មីៗ',
      showRecentLogs: 'បង្ហាញកំណត់ចំណត់ថ្មីៗ',
      signedInTitle: 'បានចូល',
      signedInMessage: 'កំពុងតភ្ជាប់ទៅផ្នាក់ចម្ងាយឡើងវិញ…',
      signInIncompleteTitle: 'ការចូលបានមិនពេញលេញ',
      signInIncompleteMessage: 'ប្រអប់ចូលបានបិទទៅមុនពេលការផ្ទៀងផ្ទាត់ត្រូវបានបញ្ចប់។',
      signInFailed: 'ការចូលបានមិនសម្រេច',
      signInToRemoteGateway: 'ចូលទៅផ្ទ្រកម្មវេសាយាមាន',
      identityProvider: 'អ្នកផ្តល់អត្តសញ្ញាណរបស់អ្នក',
      remoteSignInHint: signInLabel =>
        `ចាកចេញពី session browser ចម្ងាយដែលបានរក្សាទុក រួចបើក ${signInLabel}។ ប្រើ local gateway ដើម្បីប្តូរទៅកាន់ bundled backend ជំនួសវិញ។`,
      signInWithProvider: provider => `ចូលប្រើជាមួយ ${provider}`
    },
    desktopBootFailedWithMessage: message => `ការបូត Desktop បរាជ័យ: ${message}`
  },
  notifications: {
    region: 'ការជូនដំណឹង',
    hide: 'លាក់',
    show: 'បង្ហាញ',
    clearAll: 'សម្អាតទាំងអស់',
    dismiss: 'បោះបង់ការជូនដំណឹង',
    details: 'ព័ត៌មានលម្អិត',
    copyDetail: 'ចម្លងព័ត៌មានលម្អិត',
    copyDetailFailed: 'មិនអាចចម្លងព័ត៌មានលម្អិតនៃការជូនដំណឹងបានទេ',
    backendOutOfDateTitle: 'ប្រព័ន្ធក្រោយការបានបុព្វថ្ងៃ',
    backendOutOfDateMessage:
      'ប្រព័ន្ធក្រោយការ OpenAmer របស់អ្នកមានអាយុចាស់ជាងកម្មវិធីកុំព្រោះបានបង្កើតនៅលើកុំព្រោះ ហើយអាចមិនដំណើរការត្រឹមត្រូវ។ សូមធ្វើបច្ចុប្បន្នភាពដើម្បីឱ្យពាក្យគ្នាគ្នា។',
    installMethodUnsupportedTitle: 'វិធីដំឡើងមិនត្រូវបានគាំទ្រ',
    updateOpenAmer: 'ធ្វើបច្ចុប្បន្នភាព OpenAmer',
    updateReadyTitle: 'បច្ចុប្បន្នភាពរួចរាល់',
    seeWhatsNew: 'មើលថាតើមានអ្វីថ្មី',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ត្រូវការ ELEVENLABS_API_KEY។',
      elevenLabsRejectedKey: 'ElevenLabs បានបដិសេធគន្លោះ API (401)។',
      gatewayAuthFailed: 'ការផ្ទៀងផ្ទាត់ Gateway បានបរាជ័យ — ពិនិត្យ `API_SERVER_KEY`។',
      methodNotAllowed:
        'មជ្ឈមណ្ឌលដែលប្រព័ន្ធតាមបានបដិសេធសំណើនេះ (405 Method Not Allowed)។ ព្យាយាមចាប់ផ្ដើមវិញ OpenAmer Desktop។',
      microphonePermission: 'សិទ្ធិប្រើម៉៉ាឃ្បុក្រង់ត្រូវបានបដិសេធ។',
      openaiRejectedApiKey: 'OpenAI បានបដិសេធគន្លោះ API។',
      openaiTtsNeedsKey: 'OpenAI TTS ត្រូវការ `VOICE_TOOLS_OPENAI_KEY` ឬ `OPENAI_API_KEY`។',
      openaiRejectedApiKeyWithStatus: status => `OpenAI បានបដិសេធ API key (${status} invalid_api_key)។`
    },
    voice: {
      configureSpeechToText: 'កំណត់ការបង្កើតអត្ថបទទៅជារបៀបសំឡេង។',
      couldNotStartSession: 'មិនអាចចាប់ផ្តើមវគ្គសំឡេងបានទេ',
      microphoneAccessDenied: 'សិទ្ធិចូលប្រើម៉៉ាឃ្បុក្រង់ត្រូវបានបដិសេធ។',
      microphoneConstraintsUnsupported: 'ឧបមារម៉៉ាឃ្បុក្រង់មិនត្រូវបានគាំទ្រដោយឧបករណ៍នេះទេ។',
      microphoneFailed: 'ម៉៉ាឃ្បុក្រង់បានបរាជ័យ',
      microphoneInUse: 'ម៉៉ាឃ្បុក្រង់កំពុងត្រូវបានប្រើដោយកម្មវិធីផ្សេងទៀត។',
      microphonePermissionDenied: 'សិទ្ធិប្រើម៉៉ាឃ្បុក្រង់ត្រូវបានបដិសេធ។',
      microphoneStartFailed: 'មិនអាចចាប់ផ្តើមការថតសំឡេងម៉៉ាឃ្បុក្រង់បានទេ។',
      microphoneUnsupported: 'បរិស្ថាននេះមិនគាំទ្រការថតសំឡេងម៉៉ាឃ្បុក្រង់ទេ។',
      noMicrophone: 'រកមិនឃើញម៉៉ាឃ្បុក្រង់ទេ។',
      noSpeechDetected: 'រកមិនឃើញសំឡេងទេ',
      playbackFailed: 'ការចាក់សំឡេងបានបរាជ័យ',
      recordingFailed: 'ការថតសំឡេងបានបរាជ័យ',
      transcriptionFailed: 'ការបង្កើតអត្ថបទសំឡេងបានបរាជ័យ',
      transcriptionUnavailable: 'មិនទាន់មានអំឡុងសំឡេងជាអក្សរ',
      tryRecordingAgain: 'សូមព្យាយាមថ្មីម្តងទៀត',
      unavailable: 'សំឡេងមិនអាចប្រើបាន'
    },
    native: {
      approvalTitle: 'ត្រូវការការអនុម័ត',
      approveAction: 'អនុម័ត',
      rejectAction: 'បដិសេធ',
      inputTitle: 'ត្រូវការទិន្នន័យ',
      inputBody: 'OpenAmer កំពុងរង់ចាំចម្រាប់ការឆ្លើយតបរបស់អ្នក',
      turnDoneTitle: 'OpenAmer បានបញ្ចប់',
      turnDoneBody: 'ការឆ្លើយតបរួចរាល់។',
      turnErrorTitle: 'ការបង្កើតមិនបានសម្រេច',
      backgroundDoneTitle: 'ការងារខាងក្រោយបានបញ្ចប់',
      backgroundFailedTitle: 'ការងារខាងក្រោយបានបរាជ័យ',
      creditsTitle: 'កន្លោះ'
    },
    more: count => `${count} បន្ថែមទៀត ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `មានការផ្លាស់ប្ដូរថ្មី ${count}${count === 1 ? '' : 's'}។`
  },
  billingBlock: {
    titleOpenamer: 'កន្លោះ OpenAmer អស់',
    fallbackMessage: 'គណនីរបស់អ្នកអស់កន្លោះ។ បន្ថែមកន្លោះ ដើម្បីបន្ត។',
    openBilling: 'បើកការចុចគិតថ្លៃ',
    addCredits: 'បន្ថែមកន្លោះ',
    dismiss: 'បោះបង់',
    titleProvider: provider => `អស់ Credits — ${provider}`
  },
  titlebar: {
    hideSidebar: 'លាក់របាឆ្នោត',
    showSidebar: 'បង្ហាញរបាយចំណោះ',
    search: 'ស្វែងរក',
    searchTitle: 'ស្វែងរកសម័យ ទស្ទង់ និងសកម្មភាព',
    swapSidebarSides: 'ប្តូរខាងរបាយចំណោះ',
    swapSidebarSidesTitle: 'ប្តូរខាងសម័យ និងកម្មវិធីរកឃើញឯកសារ',
    hideRightSidebar: 'លាក់របាយចំណោះសាទាំង',
    showRightSidebar: 'បង្ហាញរបាយចំណោះសាទាំង',
    muteHaptics: 'បិទសម្លាប់ច្ដាយ',
    unmuteHaptics: 'បើកសម្លាប់ច្ដាយ',
    openSettings: 'បើកការកំណត់',
    openStarmap: 'បើកគំនិតទស្ទាន់ចិត្ត',
    openKeybinds: 'ផ្លូវកាត់ក្តារចុច',
    layoutEditor: 'កម្មវិធីរៀបចំផ្ទាំង',
    layoutEditorTitle: 'កម្មវិធីកែសម្រួល Layout — ចុច ⌘-click ដើម្បីកំណត់ layout ឡើងវិញ',
    minimize: 'បង្រួម',
    maximize: 'ពង្រីក',
    closeWindow: 'បិទ'
  },
  keybinds: {
    title: 'ផ្លូវកាត់ក្តារចុច',
    search: 'ស្វែងរកផ្លូវកាត់…',
    rebind: 'កំណត់ម៉ឺក្ដីឡើងវិញ',
    reset: 'កំណត់ជាលំនាំដើម',
    resetAll: 'កំណត់ទាំងអស់',
    pressKey: 'ចុចគ្រឿងចុច…',
    set: 'កំណត់',
    categories: {
      composer: 'អ្នកបង្កើត',
      profiles: 'ប្រវត្តិ',
      session: 'សម័យ',
      navigation: 'ការរុកដើរ',
      view: 'មើល'
    },
    actions: {
      'keybinds.openPanel': 'បើកផ្លូវកាត់កំណត់ក្តារចុច',
      'nav.commandPalette': 'បើកកាត់ពាយ៉ាមួយ',
      'nav.commandCenter': 'បើកមជ្ឈមណ្ឌលមាតិ',
      'nav.settings': 'បើកការកំណត់',
      'nav.profiles': 'បើកប្រវត្តិ',
      'nav.skills': 'បើកជំនាញ',
      'nav.messaging': 'បើកសារ',
      'nav.artifacts': 'បើកផលិតផល',
      'nav.cron': 'បើកការងារកំណត់តាមកាលវិភាគ',
      'nav.agents': 'បើកភ្នាក់ការ',
      'session.new': 'សម័យថ្មី',
      'session.newTab': 'ផ្ទាំងសម័យថ្មី',
      'session.newWindow': 'វីនដៅថ្មី',
      'session.next': 'សម័យបន្ទាប់',
      'session.prev': 'សម័យមុន',
      'session.slot.1': 'ប្ដូរទៅសម័យថ្មី 1',
      'session.slot.2': 'ប្ដូរទៅសម័យថ្មី 2',
      'session.slot.3': 'ប្ដូរទៅសម័យថ្មី 3',
      'session.slot.4': 'ប្ដូរទៅសម័យថ្មី 4',
      'session.slot.5': 'ប្ដូរទៅសម័យថ្មី 5',
      'session.slot.6': 'ប្ដូរទៅសម័យថ្មី 6',
      'session.slot.7': 'ប្ដូរទៅសម័យថ្មី 7',
      'session.slot.8': 'ប្ដូរទៅសម័យថ្មី 8',
      'session.slot.9': 'ប្ដូរទៅសម័យថ្មី 9',
      'session.focusSearch': 'ស្វែងរកសម័យ',
      'session.togglePin': 'ម៉្ដាត / ដកសម័យបច្ចុប្បន្ន',
      'workspace.newWorktree': 'បង្កើតការងារថ្មី',
      'composer.focus': 'ផ្តោតលើកន្លែងបញ្ចូល',
      'composer.modelPicker': 'បើកជ្រើសរើសគំរូម៉ូឌលើ',
      'composer.voice': 'ចាប់ផ្តើម / បញ្ឈប់សន្ទនាជាសំឡេង',
      'view.toggleSidebar': 'បិទ / បើករបាតចុះសម័យ',
      'view.toggleRightSidebar': 'បិទ / បើកកម្មវិធីរកឃើញឯកសារ',
      'view.toggleReview': 'បិទ / បើកផ្ទាំងមើលឡើងវិញ',
      'view.showFiles': 'បង្ហាញកម្មវិធីរកឃើញឯកសារ',
      'view.showTerminal': 'ប្ដូរស្ថាប់ការងារ',
      'view.newTerminal': 'ស្ថាប់ការងារថ្មី',
      'view.nextTerminal': 'ស្ថាប់ការងារបន្ទាប់',
      'view.prevTerminal': 'ស្ថាប់ការងារមុន',
      'view.closeTerminal': 'បិទស្ថាប់ការងារ',
      'view.terminalSelection': 'ផ្ញើការជ្រើសរើសស្ថាប់ការងារទៅកម្មវិធីបញ្ចូល',
      'view.closeTab': 'បិទផ្ទាំង',
      'view.reopenTab': 'បើកផ្ទាំងដែលបានបិទម្ដងទៀត',
      'view.flipPanes': 'ប្ដូរចំហៀងស្ថាប់សម្រាប់',
      'appearance.toggleMode': 'ប្ដូរពន្លឺ/ងងឹត',
      'profile.default': 'ប្ដូរទៅប្រូស្ហាយលំនាំ',
      'profile.switch.1': 'ប្ដូរទៅប្រូស្ហាយ 1',
      'profile.switch.2': 'ប្ដូរទៅប្រូស្ហាយ 2',
      'profile.switch.3': 'ប្ដូរទៅប្រូស្ហាយ 3',
      'profile.switch.4': 'ប្ដូរទៅប្រូស្ហាយ 4',
      'profile.switch.5': 'ប្ដូរទៅប្រូស្ហាយ 5',
      'profile.switch.6': 'ប្ដូរទៅប្រូស្ហាយ 6',
      'profile.switch.7': 'ប្ដូរទៅប្រូស្ហាយ 7',
      'profile.switch.8': 'ប្ដូរទៅប្រូស្ហាយ 8',
      'profile.switch.9': 'ប្ដូរទៅប្រូស្ហាយ 9',
      'profile.switch.10': 'ប្ដូរទៅប្រវត្តិរូប 10',
      'profile.switch.11': 'ប្ដូរទៅប្រវត្តិរូប 11',
      'profile.switch.12': 'ប្ដូរទៅប្រវត្តិរូប 12',
      'profile.switch.13': 'ប្ដូរទៅប្រវត្តិរូប 13',
      'profile.switch.14': 'ប្ដូរទៅប្រវត្តិរូប 14',
      'profile.switch.15': 'ប្ដូរទៅប្រវត្តិរូប 15',
      'profile.switch.16': 'ប្ដូរទៅប្រវត្តិរូប 16',
      'profile.switch.17': 'ប្ដូរទៅប្រវត្តិរូប 17',
      'profile.switch.18': 'ប្ដូរទៅប្រវត្តិរូប 18',
      'profile.next': 'ប្រវត្តិរូបបន្ទាប់',
      'profile.prev': 'ប្រវត្តិរូបមុន',
      'profile.toggleAll': 'បញ្ឈប់/បើកមើលប្រវត្តិរូបទាំងអស់',
      'profile.create': 'បង្កើតប្រវត្តិរូប',
      'composer.send': 'ផ្ញើសារ',
      'composer.newline': 'បញ្ចូលបន្ទាត់ថ្មី',
      'composer.steer': 'ដឹកនាំវាករកំពុងដំណើរការ',
      'composer.queue': 'ដាក់សារក្នុងបញ្ជី',
      'composer.sendQueued': 'ផ្ញើជំនាន់បញ្ជីបន្ទាប់',
      'composer.mention': 'ឯកសារយោង ថត់ និង URL',
      'composer.slash': 'ផ្ទាំងពាក្យបញ្ជាមានស្លាក',
      'composer.help': 'ជំនួយរហូស',
      'composer.history': 'ប្ដូរផ្ទាំងលេខ / ប្រវត្តិ',
      'composer.cancel': 'បិទផ្ទាំងលេខ · បោះបង់ការដំណើរការ'
    },
    subtitle: open => `ចុច shortcut ដើម្បីកំណត់ឡើងវិញ · ${open} បើក panel នេះឡើងវិញ។`,
    conflictWith: label => `ក៏ត្រូវបានកំណត់ទៅ “${label}” ផងដែរ`
  },
  language: {
    label: 'ភាសា',
    description: 'ជ្រើសរើសភាសាសម្រាប់ផ្ទៃកម្មវិធីកុំព្យារសាស្ត្រ។',
    saving: 'កំពុងរក្សាទុកភាសា…',
    saveError: 'ការធ្វើបច្ចុប្បន្នភាសាមិនបានសម្រេច',
    switchTo: 'ប្ដូរភាសា',
    searchPlaceholder: 'ស្វែងរកភាសា…',
    noResults: 'រកមិនឃើញភាសាទេ'
  },
  settings: {
    closeSettings: 'បិទការកំណត់',
    exportConfig: 'នាំចេញការកំណត់',
    importConfig: 'នាំចូលការកំណត់',
    resetToDefaults: 'កំណត់ឡើងទំនួយវិញ',
    resetConfirm: 'កំណត់ការក្រោយឡើងទំនួយទាំងអស់ទៅលំនាំដើម OpenAmer វិញឬទេ?',
    exportFailed: 'ការនាំចេញមិនបានសម្រេច',
    resetFailed: 'ការកំណត់ឡើងទំនួយវិញមិនបានសម្រេច',
    nav: {
      providers: 'អ្នកផ្តល់សេវា',
      providerAccounts: 'គណនី',
      providerApiKeys: 'គ្រឿងកាត API',
      providerCustomEndpoints: 'ចំណុចចុងផ្ទាល់ខ្លួន',
      gateway: 'ម៉ាយហ្គីវេ',
      apiKeys: 'ឧបកប្រយ្បាយ និងគន្លឹះ',
      keybinds: 'ផ្លូវកាត់ក្តារចុច',
      keysTools: 'ឧបកប្រយ្បាយ',
      keysSettings: 'ការកំណត់',
      archivedChats: 'ជម្រើសបានរក្សាទុក',
      about: 'អំពី',
      billing: 'ការគិតថ្លៃ',
      notifications: 'ការជូនដំណឹង',
      plugins: 'កម្មវិធីបន្ថែម',
      mcp: 'MCP',
      groups: {
        chat: 'ការជជែក និងចម្លើយ',
        connect: 'ការចូលប្រើ និងសោ',
        behavior: 'ឥរិយាបថ',
        surface: 'ចំណុចប្រទាក់',
        system: 'ប្រព័ន្ធ'
      },
      appearanceViews: {
        display: 'ការបង្ហាញ',
        language: 'ភាសា',
        pet: 'ដៃគូ',
        theme: 'ស្បែក'
      },
      modelViews: {
        main: 'ម៉ូដែលមេ',
        fallback: 'ម៉ូដែលបម្រុង',
        auxiliary: 'ម៉ូដែលជំនួយ',
        subagents: 'ភ្នាក់ងាររង',
        moa: 'ការលាយភ្នាក់ងារ'
      }
    },
    plugins: {
      title: 'កម្មវិធីបន្ថែមលើកុំព្យាបទាត់',
      blurb:
        'ការបង្ហាញវេសន្តិតមុខទៅក្នុងកម្មវិធីនេះ — រួមបញ្ចូលជាមួយការបង្កើត ឬដាក់ក្នុងថត `desktop-plugins` (រួមទាំងកម្មវិធីបន្ថែមដែល OpenAmer បង្កើត)។ ការបិទ នឹងផ្ទុកកម្មវិធីបន្ថែមចេញភ្លាម ហើយនៅតែក្នុងការចាប់ផ្ដើមឡើងវិញ។',
      openFolder: 'បើកថតកម្មវិធីបន្ថែម',
      rescan: 'ស្កែសមើលឡើងវិញ',
      reveal: 'បង្ហាញក្នុងកម្មវិធីគ្រប់គ្រប់ឯកសារ',
      enable: 'បើក',
      disable: 'បិទ',
      failed: 'សម្រេចមិនបាន',
      empty: 'មិនទាន់មានកម្មវិធីបន្ថែមសម្រាប់កុំព្យូប្រព័ន្ធឡេក',
      kinds: {
        bundled: 'បានភ្ជាប់មកជាមួយ',
        disk: 'នៅលើថ្នាក់',
        runtime: 'ពេលកម្មវិធីដំណើរការ'
      },
      count: n => `បានដំឡើង ${n}`,
      manage: 'គ្រប់គ្រងកម្មវិធីជំនួយភ្នាក់ងារ'
    },
    notifications: {
      title: 'ការជូនដំណឹង',
      intro:
        'ការជូនដំណឹងសាធារណៈនៃកុំព្យូប្រព័ន្ធឡេក ដាច់ពី toast ក្នុងកម្មវិធី។ ទាំងនេះជាកម្មវិធីក្នុងមូលដ្ឋាន — មានកុំព្យូប្រព័ន្ធឡេកនីមួយៗរក្សាការកំណត់ផ្ទាល់ខ្លួន។',
      enableAll: 'បើកការជូនដំណឹង',
      enableAllDesc: 'ការបិទចំនាំមក្រុម។ បិទវាដើម្បីសម្ងាត់ការជូនដំណឹងទាំងអស់ខាងក្រោម។',
      focusedHint: 'ការជូនដំណឹងពេលបញ្ចប់មានតែកើតឡើងពេល OpenAmer ស្ថិតនៅផ្ទៃខាងក្រោម។',
      kinds: {
        approval: {
          label: 'ត្រូវការអនុម័ត',
          description: 'ពាក្យបញ្ជាមួយកំពុងរង់ចាំឱ្យអ្នកអនុម័ត ឬបដិសេធ។'
        },
        input: {
          label: 'ត្រូវការទិន្នន័យ',
          description: 'OpenAmer បានសួរសំណួរ ឬត្រូវការពាក្យសម្ងាត់ ឬអស្នាក់សម្ងាត់។'
        },
        turnDone: {
          label: 'ការឆ្លើយតបរួចរាល់',
          description: 'ជំពូកបានបញ្ចប់ពេល OpenAmer ស្ថិតនៅផ្ទៃខាងក្រោម។'
        },
        turnError: {
          label: 'ជំពូកបានបរាជ័យ',
          description: 'ជំពូកបានបញ្ចប់ដោយកំហុស។'
        },
        backgroundDone: {
          label: 'ការងារផ្ទៃខាងក្រោមបានបញ្ចប់',
          description: 'ពាក្យបញ្ជាសាកល្បងក្នុងផ្ទៃខាងក្រោយបានបញ្ចប់។'
        },
        credits: {
          label: 'ការជូនដំណឹងថ្លឹៀង',
          description: 'ការចូលប្រើឥណទានត្រូវបានផ្អាក ឬបានស្ដារឡើងវិញ។'
        }
      },
      test: 'ផ្ញើការជូនដំណឹងសាកល្បង',
      testTitle: 'OpenAmer',
      testBody: 'ការជូនដំណឹងកំពុងដំណើរការ។',
      testSent:
        'បានផ្ញើការសាកល្បង។ ប្រសិនបើមិនមានអ្វីបង្ហាញ សូមពិនិត្យសិទ្ធិការជូនដំណឹងនៃ OS និង Focus/Do Not Disturb។',
      testUnsupported: 'ប្រព័ន្ធនេះមិនគាំទ្រការជូនដំណឹងផ្លូវកាត់។',
      completionSoundTitle: 'សំឡេងបញ្ចប់',
      completionSoundDesc: 'លេងនៅពេលវាងរបស់ភ្នែកការងារចប្រុងចាំ។ ជ្រើសរើសសំឡេងដែលបានកំណត់ និងសាកល្បងវានៅទីនេះ។',
      completionSoundPreview: 'សាកល្បង'
    },
    sections: {
      model: 'ម៉ូឌឹល',
      chat: 'ជជែក',
      appearance: 'រូបសំណាយ',
      workspace: 'កន្លែងការងារ',
      safety: 'សុវត្ថិភាព',
      memory: 'ម៉េម៉ូរី និងបរិស្ថាន្វ',
      voice: 'សំឡេង',
      advanced: 'កម្រិត�advanced'
    },
    searchPlaceholder: {
      about: 'អំពី OpenAmer Desktop',
      config: 'ស្វែងរកការកំណត់...',
      gateway: 'ការតភ្ជាប់ Gateway...',
      keys: 'ស្វែងរកលេខសម្គាល់ API...',
      mcp: 'ស្វែងរកម៉ាស៊ីន MCP...',
      sessions: 'ស្វែងរកសម័យដែលបានរក្សាកាន់...'
    },
    modeOptions: {
      light: {
        label: 'ភ្លឺ',
        description: 'ផ្ទៃកម្មវិធីពន្លឺភាព'
      },
      dark: {
        label: 'ងងឹត',
        description: 'កន្លែងធ្វើការដែលមានភ្លឺភាពតិច'
      },
      system: {
        label: 'ប្រព័ន្ធ',
        description: 'តាមការរួមមានរបស់ OS'
      }
    },
    appearance: {
      title: 'រូបរាង',
      intro:
        'ទាំងនេះជាចម្បងនៃការកំណត់បង្ហាញតែនៅផ្ទៃកម្មវិធី។ របៀបគ្រប់គ្រងពន្លឺ; ម៉ែមគ្រប់គ្រងក្រឡាពណ៌ពិន្ទី និងរូបរាងផ្ទៃជម្រើសជម្រើស។',
      colorMode: 'របៀបពណ៌',
      colorModeDesc: 'ជ្រើសរបៀបថ្នាក់ ឬឲ្យ OpenAmer តាមការកំណត់ប្រព័ន្ធរបស់អ្នក។',
      toolViewTitle: 'ការបង្ហាញការហៅឧបករណ៍',
      toolViewDesc: 'ផលិតផធលាក់ទិន្នន័យឧបករណ៍ដាក់; បច្ចេកទេស្តែបង្ហាញពាក្យចូល និងលទ្ធផលពេញលេញ។',
      uiScaleTitle: 'មាត្រដ្ឋាន UI',
      translucencyTitle: 'ភាពចូលចូលរបស់ផ្ទៃកម្មវិធី',
      translucencyDesc: 'ឃើញផ្ទៃកម្មវិធីរបស់អ្នកតាមរយៈផ្ទៃកម្មវិធីទាំងមូល។ macOS និង Windows តែប៉ុណ្ណោះ។',
      backdropTitle: 'ផ្ទៃខាងក្រោយជម្រើសជាទំនាក់',
      backdropDesc: 'រូបភាពស្តែងព្រួញចុងក្រោយការសន្ទនា។',
      embedsTitle: 'ការបង្កប់ក្នុងតាម',
      embedsDesc:
        'បង្ហាញជាមុនសម្រាប់ផ្ទាំងសំបុត្រពីគេហទីកម្មភាពទីកន្លែង (YouTube, X, …)។ Ask បង្ហាញកន្លែងកត់សិនរហូតដល់អ្នកអនុញ្ញាតឱ្យមានតាមទីនេះ; Always ផ្ទាំងទាំងអស់ត្រូវបានផ្ទាំងដោយស្វ័យដោយមិនបាច់សួរ; Off រក្សាតំណភ្ជាប់ធម្មតា។',
      embedsAsk: 'សួរ',
      embedsAlways: 'ទាំងអស់',
      embedsOff: 'បិទ',
      product: 'ផលិតផល',
      productDesc: 'សកម្មភាពឧបកបដោយសមាជិនប្រយោគងសង្ខេប។',
      technical: 'បច្ចេកវិទ្យា',
      technicalDesc: 'បង្ហាញអារម្មណ៍ឧបកប/លទ្ធផលពិតនិងព័ត៌មានកម្រិតទាប។',
      themeTitle: 'ម៉ោន',
      themeDesc: 'មានតែក្រឡប់ផ្ទាំងកុំព្រោះ។ របៀបដែលបានជ្រើសរើសត្រូវបានអនុវត្តលើវា។',
      installTitle: 'ដំឡើងពី VS Code',
      installDesc:
        'បិទភ្ជាប់អារម្មណ៍ម៉ោនពី Marketplace (ឧទាហរណ៍ dracula-theme.theme-dracula) ដើម្បីបង្កើតម៉ោនក្រឡប់ផ្ទាំងកុំព្រោះ។',
      installButton: 'ដំឡើង',
      installing: 'កំពុងដំឡើង…',
      installError: 'មិនអាចដំឡើងម៉ោននេះបានទេ។',
      removeTheme: 'ដកចេញម៉ោន',
      importedBadge: 'បាននាំចូល',
      pet: {
        title: 'សត្វចិញ្ចឹម',
        turnOnFailed: 'មិនអាចបើកសត្វចិនំបាន។',
        turnOffFailed: 'មិនអាចបិទសត្វចិនំបាន។',
        intro:
          'ប្រើម៉ាស៉ាក់ petdex ជីវចម្លោះ ដែលហូរលើកម្មវិធី ហើយឆ្លើយតបទៅនឹងអ្វីៗដែល OpenAmer កំពុងធ្វើ — រត់ពេលឧបកប្រយោជន៍ដំណើរការ ប្រគ្រាហ្ស់ពេលជាទូរស័ព័ និងខកខាន់ពេលមានកំហុស។',
        restartHint:
          'សត្វចិញ្ចឹមត្រូវការចាប់ផ្ដើមឡើងវិញ — កម្មវិធីដែលកំពុងរត់បានចាប់ផ្ដើមមុនពេលបន្ថែមមុខង្គលនេះ។ ចាកចេញ ហើយបើក OpenAmer ម្តងទៀត រួចត្រឡប់មកទីនេះ។',
        on: 'បើក',
        off: 'បិទ',
        scaleTitle: 'ទំហំ',
        scaleDesc: 'ប្ដីរទំហំម៉ាស៉ាក់ហូរទៅ។ អនុវត្តភ្លាមៗគ្រប់ទីកន្លែង។',
        roamTitle: 'ទស្សនា',
        roamDesc: 'ឲ្យសត្វចិញ្ចឹមទស្សនាក្នុងប្រទេសក្រុងដោយឯកឯងពេលគ្មានការងារ។',
        chooseTitle: 'ជ្រើសរើសសត្វចិញ្ចឹម',
        chooseDesc: 'ការជ្រើសរើសធ្វើឱ្យដំឡើង (ប្រសិនបើចាំបាច់) និងធ្វើឱ្យវាសកម្ម។',
        searchPlaceholder: 'ស្វែងរកសត្វចិញ្ចឹម…',
        unreachable: 'មិនអាចចូលប្រព័ន្ធរូបភាព petdex បានទេ។ ពិនិត្យការតភ្ជាប់ ហើយបើកទំព័រនេះម្តងទៀត។',
        installedTag: 'បានដំឡើង',
        generatedTag: 'បានបង្កើត',
        deleteBody: 'វានឹងលុបសត្វចិញ្ចឹមនេះជាអចិត្តនៅរៀបសិន — មិនអាចដំឡើងម្តងទៀតបានទេ។',
        deleteConfirm: 'លុប',
        renameTitle: 'ប្ដីរឈ្មោះសត្វចិញ្ចឹម',
        renamePlaceholder: 'ដាក់ឈ្មោះសត្វចិញ្ចឹមរបស់អ្នក',
        renameSave: 'រក្សាទុក',
        noneAvailable: 'មិនមានសត្វចិញ្ចឹមដែលអាចបើកប្រព័ន្ធបច្ច័យនៅឥឡូវនេះទេ។',
        noMatch: query => `មិនមានសត្វចិញ្ចឹមណាមួយត្រូវនឹង "${query}" ទេ។`,
        countCapped: (cap, total) => `បង្ហាញ ${cap} នៃ ${total} — វាយអត្ថបទដើម្បីកំណត់ឱ្យកាន់តែចង្អៀត។`,
        count: n => `សត្វចិញ្ចឹម ${n}${n === 1 ? '' : 's'}។`,
        uninstall: name => `លុបកម្មវិធី ${name}`,
        delete: name => `លុប ${name}`,
        deleteTitle: name => `លុប ${name} ទេ?`,
        rename: name => `ប្តូរឈ្មោះ ${name}`,
        exportPet: name => `នាំចេញ ${name}`,
        adoptFailed: slug => `មិនអាចទទួលយក ${slug} បានទេ`,
        uninstallFailed: slug => `មិនអាចលុបកម្មវិធី ${slug} បានទេ`,
        renameFailed: slug => `មិនអាចប្តូរឈ្មោះ ${slug} បានទេ`,
        exportFailed: slug => `មិនអាចនាំចេញ ${slug} បានទេ`
      },
      uiScaleDesc: (percent: number) =>
        `ពង្រីក/បង្រួមអត្ថបទ និង controls ក្នុងកម្មវិធីទាំងមូល។ Cmd/Ctrl ជាមួយ +, - និង 0 ក៏អាចប្រើបានដែរ។ បច្ចុប្បន្ន: ${percent}%។`,
      embedsReset: (count: number) => `អនុញ្ញាតឱ្យកំណត់ ${count} ឡើងវិញ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `បានរក្សាទុកសម្រាប់ profile ${profile} — profile នីមួយៗរក្សាទុក theme ផ្ទាល់ខ្លួន។`,
      installPlaceholder: 'អ្នកបោះពុម្ព.ផ្នែកបន្ថែម',
      installed: name => `បានដំឡើង “${name}”។`,
      themeDescriptions: {
        cyberpunk: 'បៃតងនេអុងលើខ្មៅ — ស្ថានីយម៉ាទ្រីស',
        ember: 'ក្រហមក្រម៉ៅ និងសំរិទ្ធ — អារម្មណ៍រោងដាក់ដែក',
        midnight: 'ខៀវស្វាយជ្រៅជាមួយពណ៌បន្ថែមត្រជាក់',
        mono: 'ពណ៌ប្រផេះស្អាត — សាមញ្ញ និងផ្តោត',
        openamer: 'ពណ៌អព្យាក្រឹតបែបកញ្ចក់ជាមួយពណ៌ខៀវបន្ថែមរបស់ OpenAmer',
        'openamer-2026': 'ប្រាក់បំពាក់ពណ៌ក្រុង សកម្មភាពជាកៅជាងខ្មៅ តួស្តូបគ្រាប់ថ្នាក់ — ស្តង់ដារឆ្នាំ 2026',
        slate: 'ខៀវស្លាយត្នោត — ប្រភពប្រទេសសម្រាប់អ្នកអភិវឌ្ឍន៍',
        'openamer-2027': 'ផ្ទៃក្រដាសមានស្រទាប់ៗ ពណ៌ងងឹតដូចអុបស៊ីឌាន សញ្ញាពណ៌ខៀវមួយ — ស្តង់ដារឆ្នាំ 2027'
      },
      themeSearchPlaceholder: 'ស្វែងរកប្រភពប្រទេសរបស់អ្នក ឬ VS Code Marketplace…',
      themeMarketplaceTag: 'ពី VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer កម្មវិធីកុំព្យាបាយ',
      versionUnavailable: 'មិនអាចស្គាល់កំណែបាន',
      updates: 'ការធ្វើបច្ចុប្បន្នភាព',
      checkNow: 'ពាក់ឥឡូវ',
      checking: 'កំពុងពាក់…',
      seeWhatsNew: 'មើលថាម្តេចដែលថ្មី',
      updateNow: 'ធ្វើបច្ចុប្បន្នភាពឥឡូវ',
      releaseNotes: 'កំណត់ចំណាំការផ្សាយ',
      onLatest: 'អ្នកបានប្រើកំណែចុស្លាស់ថ្មីបំផុតហើយ។',
      installing: 'ការធ្វើបច្ចុប្បន្នភាពកំពុងដំឡើង។',
      cantUpdate: 'កម្មវិធីមួយនេះមិនអាចធ្វើបច្ចុប្បន្នភាពដោយខ្លួនឯងនៅក្នុងកម្មវិធីទេ។',
      cantReach: 'យើងមិនអាចត្រាទ់ម៉ាស៊ីនមេរបច្ចុប្បន្នភាពបាន។',
      tapCheck: 'ចុច «ពាក់ឥឡូវ» ដើម្បីស្វែងការធ្វើបច្ចុប្បន្នភាព។',
      justNowSuffix: '· ឥឡូវនេះ',
      automaticUpdates: 'ការធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ',
      automaticUpdatesDesc: 'OpenAmer ពាក់កំណែបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ ហើយជម្រាបជូនពេលមានកំណែថ្មី។',
      never: 'មិនដែល',
      justNow: 'ឥឡូវនេះ',
      version: value => `កំណែ ${value}`,
      updateReady: count => `មានបច្ចុប្បន្នភាពថ្មីរួចរាល់ (រួមមានការផ្លាស់ប្តូរ ${count}${count === 1 ? '' : 's'})។`,
      lastChecked: age => `បានត្រួតពិនិត្យចុងក្រោយ ${age}`,
      branchCommit: (branch, commit) => `សាខា ${branch} · ការបញ្ជូនកំណែ ${commit}`,
      minAgo: count => `${count} នាទីមុន`,
      hoursAgo: count => `${count} ម៉ោងមុន`,
      daysAgo: count => `${count} ថ្ងៃមុន`
    },
    config: {
      none: 'គ្មាន',
      noneParen: '(គ្មាន)',
      builtinOnly: 'សំខាន់សង្ខេបប៉ុណ្ណោះ',
      notSet: 'មិនទាន់កំណត់',
      commaSeparated: 'តម្លៃបំបែកដោយសញ្ញាក្បៀស',
      loading: 'កំពុងផ្ទុកការច្រោះ OpenAmer...',
      emptyTitle: 'គ្មានអ្វីត្រូវច្រោះ',
      emptyDesc: 'ផ្នែកនេះគ្មានការកែសម្រួល។',
      failedLoad: 'ការច្រោះបរាជ័យលើករណាន់',
      autosaveFailed: 'ការរក្សាទុកស្វ័យបរាជ័យលើករណាន់',
      imported: 'បាននាំចូលការច្រោះ',
      invalidJson: 'JSON ការច្រោះមិនត្រឹមត្រូវ',
      keepAwakeTitle: 'រក្សាកុំថ្នាក់គ្រួសដើម្បីដោយគ្មាន',
      keepAwakeDesc: 'រារាំងកុំថ្នាក់គ្រួសដើម្បីដោយគ្មាន ដើម្បីឱ្យការដំណើររស់រាយបន្តវែង។ អេក្រង់នៅតែអាចងងឹតបាន។'
    },
    credentials: {
      pasteKey: 'បិទភ្លឺកូដ',
      optional: 'ស្រេចចិត្ត',
      enterValueFirst: 'សូមបញ្ចូលតម្លៃជាមុនៗ។',
      couldNotSave: 'មិនអាចរក្សាទុកសញ្ញាសម្ងាត់។',
      remove: 'ដកចេញ',
      getKey: 'យកកូដ',
      saving: 'កំពុងរក្សាទុក',
      pasteLabelKey: label => `បិទភ្ជាប់ key ${label}`
    },
    envActions: {
      credentialActions: 'សកម្មភាពសម្ងាត់',
      manageInKeys: 'គ្រប់គ្រងនៅ API Keys',
      docs: 'ឯកសារ',
      hideValue: 'លាក់តម្លៃ',
      revealValue: 'បង្ហាញតម្លៃ',
      replace: 'ជំនួស',
      set: 'កំណត់',
      clear: 'សម្អាត',
      actionsFor: label => `សកម្មភាពសម្រាប់ ${label}`
    },
    gateway: {
      loading: 'កំពុងផ្ទុកការកំណត់ Gateway...',
      unavailableTitle: 'មិនអាចបានការកំណត់ Gateway',
      unavailableDesc: 'ស្ពាន IPC របស់ Desktop មិនផ្តល់ការកំណត់ Gateway។',
      title: 'ការតភ្ជាប់ Gateway',
      envOverride: 'ការកំណត់ពី env',
      intro:
        'OpenAmer Desktop ចាប់ផ្តើមដោយខ្លួនឯងជាតម្រុង Gateway ក្នុងមូលដ្ឋាន។ ប្រើ Gateway ពីចម្ងាយ នៅពេលចង់ឱ្យកម្មវិធីនេះគ្រប់គ្រង OpenAmer backend ដែលកំពុងដំណើរការនៅម៉ាស៊ីនផ្សេងទៀ ឬនៅពីរំលើ Proxy ដែលអានខួរទុកចិត្ត។ ជ្រើសរើស Profile ខាងក្រោម ដើម្បីផ្តល់ Host ពីចម្ងាយផ្ទាល់ខ្លួនឯង។',
      appliesTo: 'អនុវត្តចំពោះ',
      allProfiles: 'ប្រវត្តិរូបទាំងអស់',
      defaultConnection: 'ការតភ្ជាប់លំនាំដោយស្មោះ សម្រាប់គ្រប់ Profile ដែលគ្មានការកំណត់ផ្ទាល់ខ្លួនឯង។',
      envOverrideTitle: 'អថ្ឃីតាមបរិយាកាសបរិយាកាសកំពុងគ្រប់គ្រងសម័យ Desktop នេះ។',
      envOverrideDesc:
        'ដក OPENAMER_DESKTOP_REMOTE_URL និង OPENAMER_DESKTOP_REMOTE_TOKEN ដើម្បីប្រើការកំណត់ដែលបានរក្សាទុកខាងក្រោម។',
      modeTitle: 'របៀបតភ្ជាប់',
      localTitle: 'ហ្វ្រីវេកន្លែង',
      localDesc: 'ចាប់ផ្តើងម៉ាឃិនខាងក្រោយ OpenAmer ឯកជននៅ localhost។ នេះជាលម្អដើម ហើយដំណើរការក្រៅបណ្តាញ។',
      inheritTitle: 'ប្រើហ្វ្រីវេលម្អដើម',
      inheritDesc: 'ដកការកំណត់ជំនួសរបស់ប្រវត្តិនេះ ហើយប្រើតភ្ជាប់លម្អដើម។',
      remoteTitle: 'ហ្វ្រីវេចម្ងាយ',
      remoteDesc: 'តភ្ជាប់ស្រាក់កម្មនេះទៅម៉ាឃិនខាងក្រោយ OpenAmer ចម្ងាយ។',
      remoteAuthHint:
        'ហ្វ្រីវេដែលផ្តល់ដោយអភិបាលប្រើ OAuth ឬឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់។ ហ្វ្រីវេដែលទទួលម៉ាឃិនខាងក្រោយដោយខ្លួនឯង អាចប្រើនិមាត្រសម័យ។',
      cloudDesc: 'ចូល OpenAmer Cloud ម្ដង ហើយជ្រើសរើសក្រុមការងារក្នុងគណនីរបស់អ្នក — មិនចាំបាច់ដាក់ URL។',
      cloudSignIn: 'ចូល OpenAmer Cloud',
      cloudSignedIn: 'បានចូលទៅ OpenAmer Cloud',
      cloudNeedsSignIn: 'ចូលទៅ OpenAmer Cloud ដើម្បីស្វែងរកក្រុមការងារក្នុងគណនីរបស់អ្នក។',
      cloudSignedInDesc: 'អ្នកបានចូល។ ជ្រើសរើសក្រុមការងារខាងក្រោម។ សម័យនឹងផ្លាស់ប្ដូរដោយស្វថ្វិកម្ម។',
      cloudAgentsTitle: 'ក្រុមការងាររបស់អ្នក',
      cloudOrgPickerTitle: 'ជ្រើសរើសអង្គកម្ម',
      cloudOrgSelect: 'ជ្រើសរើស',
      cloudOrgChange: 'ប្ដូរអង្គកម្ម',
      cloudLoadingAgents: 'កំពុងផ្ទុកក្រុមការងាររបស់អ្នក…',
      cloudNoAgents: {
        before: 'រកមិនឃើញមនុស្សណា នៅក្នុងគណនីនេះ។ បង្កើតមួយនៅក្នុង',
        linkText: 'ផ្ទាំង OpenAmer',
        after: 'បន្ទាប់មកផ្លាស់ប្ដូរ។'
      },
      cloudRefresh: 'ផ្លាស់ប្ដូរ',
      cloudConnect: 'ភ្ជាប់',
      cloudConnecting: 'កំពុងភ្ជាប់…',
      cloudDiscoverFailed: 'មិនអាចផ្ទុកមនុស្ស OpenAmer Cloud របស់អ្នកបានទេ',
      cloudConnectFailed: 'មិនអាចភ្ជាប់មនុស្សនោះបានទេ',
      cloudSignInFailed: 'ការចូល OpenAmer Cloud មិនបានសម្រេច',
      cloudSignedOutTitle: 'បានចាកចេញពី OpenAmer Cloud',
      cloudSignedOutMessage: 'បានលុបសកម្មភាព OpenAmer Cloud។',
      cloudConnectedTitle: 'បានភ្ជាប់',
      cloudConnectedPill: 'បានភ្ជាប់',
      cloudAgentProvisioning: 'កំពុងផ្តល់បន្ថែម…',
      remoteUrlTitle: 'អធ្ងន័រយូរ',
      remoteUrlDesc: 'អធ្ងន័រមូលដ្ឋានសម្រាប់ផ្ទាំងគ្រប់គ្រងយូរ។ អាចប្រើបុព្វាក្រោមផ្លូវ ឧទាហរូន /openamer។',
      probing: 'កំពុងពិនិត្យថាតើហ្វ្រវែនេះផ្ទៀងផ្ទាត់យ៉ាងណា…',
      probeError: 'មិនទាន់អាចទៅដល់ហ្វ្រវែនេះបានទេ។ ពិនិត្យអធ្ងន័រ — វិធីផ្ទៀងផ្ទាត់នឹងបង្ហាញបន្ទាប់ពេលវាឆ្លើយតប។',
      signedIn: 'បានចូល',
      signIn: 'ចូល',
      signOut: 'ចាកចេញ',
      authTitle: 'ការផ្ទៀងផ្ទាត់',
      authSignedInPassword:
        'ហ្វ្រីវេនេះប្រើឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់។ អ្នកបានចូល ហើយសម័យនឹងផ្ទាត់ស្វាគមន៍ដោយស្វិតច្រើន។',
      authSignedInOauth: 'ហ្វ្រីវេនេះប្រើ OAuth។ អ្នកបានចូល ហើយសម័យនឹងផ្ទាត់ស្វាគមន៍ដោយស្វិតច្រើន។',
      authNeedsPassword: 'ហ្វ្រីវេនេះប្រើឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់។ ចូល ដើម្បីអនុញ្ញាតកម្មវិធីកុំព្យាបាលនេះ។',
      tokenTitle: 'និមិត្តសញ្ញាសម័យ',
      tokenDesc:
        'និមិត្តសញ្ញាសម័យសម្រាប់ផ្ទាំងគ្រប់គ្រង ដែលប្រើសម្រាប់ REST និង WebSocket។ ទុកទទេ ដើម្បីរក្សាទុកនិមិត្តសញ្ញាដែលបានរក្សាទុក។',
      savedToken: 'បានរក្សាទុក',
      pasteSessionToken: 'បិទភ្ជាប់និមិត្តសញ្ញាសម័យ',
      testRemote: 'សាកល្បងចម្ងាយ',
      saveForRestart: 'រក្សាទុកសម្រាប់ការចាប់ផ្ដើមបន្ទាប់',
      saveAndReconnect: 'រក្សាទុក និងតភ្ជាប់ឡើងវិញ',
      diagnostics: 'ការវិនិច្ឆ័យ',
      diagnosticsDesc:
        'បង្ហាញ desktop.log ក្នុងកម្មវិធីគ្រប់គ្រងឯកសាររបស់អ្នក — មានប្រយោជន៍ពេលហ្វ្រីវេមិនអាចចាប់ផ្ដើមបាន។',
      openLogs: 'បើកកំណត់ត្រា',
      incompleteTitle: 'ហ្វ្រីវេចម្ងាយមិនពេញលេញ',
      incompleteSignIn: 'បញ្ចូល URL ចម្ងាយ និងចូល មុនពេលផ្លាស់ទៅចម្ងាយ។',
      incompleteToken: 'បញ្ចូល URL ចម្ងាយ និងនិមិត្តសញ្ញាសម័យ មុនពេលផ្លាស់ទៅចម្ងាយ។',
      incompleteSignInTest: 'បញ្ចូល URL ចម្ងាយ និងចូល មុនពេលសាកល្បង។',
      incompleteTokenTest: 'បញ្ចូល URL ចម្ងាយ និងនិមិត្តសញ្ញាសម័យ មុនពេលសាកល្បង។',
      enterUrlFirst: 'បញ្ចូល URL ជួងមុន។',
      restartingTitle: 'កំពុងចាប់ផ្ដារឡើងវិញនៃការតភ្ជាប់ Gateway',
      savedTitle: 'បានរក្សាទុកការកំណត់ Gateway ហើយ',
      restartingMessage: 'OpenAmer Desktop នឹងតភ្ជាប់ម្តងទៀតដោយប្រើការកំណត់ដែលបានរក្សាទុក — shell នឹងបន្តបើក។',
      savedMessage: 'បានរក្សាទុកសម្រាប់ការចាប់ផ្ដារឡើងលើកត្រូវទៀត។',
      reachableTitle: 'អាចចូលប្រើ Gateway ជួងបានហើយ',
      signedOutTitle: 'បានចាកចេញ',
      signedOutMessage: 'បានសម្អាតសម័យ Gateway ជួង។',
      failedLoad: 'ការផ្ទុកការកំណត់ Gateway បរាជ័យ',
      signInFailed: 'ការចូលប្រើបរាជ័យ',
      signOutFailed: 'ការចាកចេញបរាជ័យ',
      testFailed: 'ការសាកល្បង Gateway ជួងបរាជ័យ',
      applyFailed: 'មិនអាចអនុវត្តការកំណត់ Gateway បានទេ',
      saveFailed: 'មិនអាចរក្សាទុកការកំណត់ Gateway បានទេ',
      sshTitle: 'តភ្ជាប់តាម SSH',
      sshDesc:
        'OpenAmer ត្រូវបានបើកនៅជួងតាម SSH ហើយប្រូលទៅកម្មវិធីនេះ — មិនត្រូវចាប់ផ្ដារ ឬបង្ហាញខ្លួនអ្នកឡើយ។ ត្រូវការសិទ្ធិ SSH ដោយផ្អែកដែលដំណើរការជាមួយម៉ាស៊ីនប៉ាណ។',
      sshTrustHint:
        'ម៉ាស៊ីនដែលផ្តល់ជាលើកដំបូងត្រូវបានទុកចិត្ត និងខួរចែករក្សាទុក — ការផ្លាស់ប្ដូរក្រោយកាន់នោះនឹងបរាជ័យ។',
      sshHostTitle: 'ម៉ាស៊ីន',
      sshHostDesc: 'user@host, ឬឈ្មោះម៉ាស៊ីនមួយពី ~/.ssh/config។',
      sshHostPick: 'ជ្រើសរើសម៉ាស៊ីន…',
      sshHostPickTitle: 'ម៉ាស៊ីន',
      sshHostPickDesc: 'ម៉ាស៊ីនមកពី ~/.ssh/config ឬជម្រើសតាមតម្រូវដើម្បីសរសេរដោយដៃ។',
      sshHostCustom: 'តាមតម្រូវ (សរសេរដោយដៃ)…',
      sshUserTitle: 'អ្នកប្រើប្រាស់',
      sshUserDesc: 'ទុកទទេ = ~/.ssh/config ឬអ្នកប្រើប្រាស់បច្ចុប្បន្ន។',
      sshUserPlaceholder: 'មកពី ~/.ssh/config',
      sshPortTitle: 'ច្រក',
      sshPortDesc: 'ទុកទទេ = 22 ឬច្រកក្នុង ~/.ssh/config។',
      sshKeyTitle: 'ឯកសារអត្តសញ្ញាណ',
      sshKeyDesc: 'ផ្លូវកូនឯកសារឯកជន។ ទុកទទេ = ssh-agent ឬ ~/.ssh/config។',
      sshOpenAmerPathTitle: 'ផ្លូវ OpenAmer (ស្រេចចិត្ត)',
      sshOpenAmerPathDesc: 'ផ្លូវពេញទៅកម្មវិធី openamer នៅម៉ាស៊ីនឆ្ងាយ។ ទុកទទេ = ស្វាគរដោយស្វាស់។',
      sshOpenAmerPathPlaceholder: 'ស្វាគរដោយស្វាស់',
      sshTestConnection: 'សាកល្បង SSH',
      sshConnect: 'តភ្ជាប់',
      sshButtonsHint: 'ការរក្សាទុកនឹងអនុម័តនៅការចាប់ផ្តើងបន្ទាប់។ ការតភ្ជាប់ឡើងវិញធ្វើឡើងឥឡូវនេះ។',
      sshIncompleteHost: 'សូមបញ្ចូលម៉ាស៊ីន SSH មុនពេលតភ្ជាប់។',
      sshErrUnreachable: 'មិនអាចទទួលម៉ាស៊ីននោះតាម SSH បានទេ។ សូមពិនិត្យម៉ាស៊ីន ច្រក និងបណ្ដាញរបស់អ្នក។',
      sshErrAuth:
        'ការផ្ទៀងផ្ទាត់ SSH បរាជ័យបាន។ សូមផ្ទុកកូនសម្គាល់របស់អ្នកទៅក្នុង ssh-agent (ssh-add) ឬកំណត់ IdentityFile ក្នុង ~/.ssh/config — OpenAmer ដំណើរការ ssh ដោយមិនប្រកាសសួរតប។',
      sshErrHostKey:
        'កូនសម្គាល់ម៉ាស៊ីនបានប្តូរប្តូរចង់ពីពេលអ្នកតភ្ជាប់ចុងក្រោយ។ សូមផ្ទៀងផ្ទាត់ថានេះជាការរំពឹងទុក រួចម្តងនឹងរត់ ssh-keygen -R <host> ហើយតភ្ជាប់ឡើងវិញ។',
      sshErrNotInstalled:
        'OpenAmer មិនបានដំឡើងនៅម៉ាស៊ីនកម្មង់។ ដំឡើងវានៅទីនោះ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ឬកំណត់ផ្លូវ OpenAmer។',
      sshErrPlatform:
        'កម្មវិធីកម្មារកម្មដោយមិនគាំទ្រ។ របៀប SSH នៃ OpenAmer Desktop គាំទ្រម៉ាស៊ីនកម្មង់ Linux, macOS និង Windows។',
      sshErrTimeout: 'ការតភ្ជាប់ SSH បានផុតកំណត់ពេល។ ម៉ាស៊ីនកម្មង់អាចមិនអាចចូលប្រើ ឬកំពុងដល់។',
      sshErrUpdateRequired: 'ធ្វើបច្ចុប្បន្នភាព OpenAmer នៅម៉ាស៊ីនកម្មង់ មុននឹងភ្ជាប់ដោយ Desktop SSH។',
      sshErrUnknown: 'ការតភ្ជាប់ SSH បានបរាជ័យ។',
      profileConnection: profile =>
        `ការភ្ជាប់ត្រូវបានប្រើតែពេល “${profile}” ជា profile ដែលកំពុងដំណើរការ។ ជ្រើសរើស Use default gateway ដើម្បីលុបការកំណត់លើសនេះ។`,
      cloudTitle: 'ក្លោដ OpenAmer',
      cloudSignInTitle: 'ក្លោដ OpenAmer',
      cloudOrgRole: role => `តួនាទី: ${role}`,
      cloudConnectedTo: name => `បានភ្ជាប់ទៅ ${name}។`,
      cloudStatusLabel: status => `ស្ថានភាព៖ ${status}`,
      signInWith: provider => `ចូលប្រើជាមួយ ${provider}`,
      authNeedsOauth: provider =>
        `Gateway នេះប្រើ OAuth។ ចូលប្រើជាមួយ ${provider} ដើម្បីផ្តល់សិទ្ធិឱ្យកម្មវិធី desktop នេះ។`,
      existingToken: value => `Token ដែលមាន ${value}`,
      connectedTo: (baseUrl, version) => `បានភ្ជាប់ទៅ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `អាចចូលទៅបាន: ${host} (${platform}) — រកឃើញ OpenAmer`
    },
    keys: {
      loading: 'កំពុងផ្ទុកច្រកមាន API និងពាក្យសម្ងាត់...',
      failedLoad: 'ការផ្ទុកច្រកមាន API បានបរាជ័យ',
      empty: 'មិនទាន់មានអ្វីត្រូវបានកំណត់ក្នុងប្រភេទនេះទេ។'
    },
    mcp: {
      loading: 'កំពុងផ្ទុកម៉ាស៊ីនមេរ MCP...',
      failedLoad: 'ការកំណត់ MCP បានបរាជ័យក្នុងការផ្ទុក',
      nameRequiredTitle: 'ត្រូវមានឈ្មោះ',
      nameRequiredMessage: 'ផ្តល់គន្លឹះកំណត់សម្រាប់ម៉ាស៊ីនមេរ MCP នេះ។',
      objectRequired: 'ការកំណត់ម៉ាស៊ីនមេរ ត្រូវតែជា JSON object',
      invalidJson: 'JSON មិនត្រឹមត្រូវសម្រាប់ MCP',
      saveFailed: 'ការរក្សាទុកបានបរាជ័យ',
      removeFailed: 'ការដកចេញបានបរាជ័យ',
      gatewayUnavailableTitle: 'ម៉ាស៊ីនមេរ Gateway មិនអាចប្រើបាន',
      gatewayUnavailableMessage: 'តភ្ជាប់ម៉ាស៊ីនមេរ Gateway មកវិញ មុននឹងផ្ទុក MCP ឡើងវិញ។',
      reloadedTitle: 'ឧបក្រហ្មត្រ MCP ត្រូវបានផ្ទុកឡើងវិញ',
      reloadedMessage: 'គំរូឧបក្រហ្មត្រថ្មីនីមួយៗ នឹងអនុវត្តចាំងលើវគ្រាស់ថ្មី។',
      reloadFailed: 'ការផ្ទុក MCP មិនបានសម្រេច',
      savedTitle: 'បានរក្សាទុកម៉ាស៊ីនមេរ MCP',
      newServer: 'ម៉ាស៊ីនមេរថ្មី',
      reload: 'ផ្ទុក MCP ឡើងវិញ',
      reloading: 'កំពុងផ្ទុកឡើងវិញ...',
      emptyTitle: 'គ្មានម៉ាស៊ីនមេរ MCP',
      emptyDesc: 'បន្ថែមម៉ាស៊ីនមេរ stdio ឬ HTTP ដើម្បីផ្តល់ឧបកប្រតិការ MCP។',
      disabled: 'បានបិទ',
      editServer: 'កែសម្រួលម៉ាស៊ីនមេរ',
      name: 'ឈ្មោះ',
      serverJson: 'JSON ម៉ាស៊ីនមេរ',
      remove: 'ដកចេញ',
      saveServer: 'រក្សាទុកម៉ាស៊ីនមេរ',
      test: 'សាកល្បងការតភ្ជាប់',
      testing: 'កំពុងសាកល្បង...',
      testFailed: 'ការតភ្ជាប់មិនបានសម្រេច',
      tabServers: 'ម៉ាស៊ីនមេរ',
      tabCatalog: 'បញ្ជី',
      catalogLoading: 'កំពុងផ្ទុកបញ្ជី MCP...',
      catalogLoadFailed: 'ការផ្ទុកបញ្ជី MCP មិនបានសម្រេច',
      catalogEmpty: 'មិនមានបញ្ជីសម្រាប់មានទិន្នន័យ។',
      catalogInstalled: 'បានដំឡើង',
      catalogEnabled: 'បានបើក',
      catalogNeedsInstall: 'ត្រូវបង្កើត',
      catalogInstall: 'ដំឡើង',
      catalogInstalling: 'កំពុងដំឡើង...',
      catalogEnvRequired: 'សូមបំពេញតម្លៃចាំបាច់មុននឹងដំឡើង។',
      statusConnecting: 'កំពុងភ្ជាប់…',
      statusNeedsAuth: 'ត្រូវការផ្ទៀងផ្ទាត់',
      statusError: 'កំហុស',
      statusOff: 'បិទ',
      allServers: 'ម៉ាស៊ីនមេទាំងអស់',
      authenticatedTitle: 'បានផ្ទៀងផ្ទាត់',
      waitingForBrowser: 'កំពុងរង់ចាំកម្មវិធីរុករក...',
      authenticate: 'ផ្ទៀងផ្ទាត់',
      unsavedConnect: 'មិនទាន់រក្សាទុក — រក្សាទុក mcp.json ដើម្បីភ្ជាប់។',
      noOutput: 'មិនទាន់មានលទ្ធផល។',
      savedMessage: name => `${name} មានប្រសិទ្ធភាពបន្ទាប់ពីផ្ទុក MCP ឡើងវិញ។`,
      testOk: count => `បានភ្ជាប់ — មានឧបករណ៍ ${count}${count === 1 ? '' : 's'}`,
      enableServer: name => `បើក ${name}`,
      disableServer: name => `បិទ ${name}`,
      serverEnabled: name => `បានបើក ${name} — មានប្រសិទ្ធភាពចំពោះសម័យថ្មី។`,
      serverDisabled: name => `បានបិទ ${name} — មានប្រសិទ្ធភាពចំពោះសម័យថ្មី។`,
      toggleFailed: name => `ការប្តូរស្ថានភាព ${name} បរាជ័យ`,
      catalogInstallStarted: name => `កំពុងដំឡើង ${name}... នឹងអនុវត្តចំពោះ session ថ្មីៗពេលរួចរាល់។`,
      catalogInstallFailed: name => `ការដំឡើង ${name} បរាជ័យ`,
      catalogEnvPrompt: name => `${name} ត្រូវការព័ត៌មានសម្គាល់អត្តសញ្ញាណ`,
      capabilitySummary: (tools, prompts, resources) =>
        `បានបើក ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      authenticatedMessage: (server, count) => `${server}៖ ឧបករណ៍ ${count}`,
      enableTool: tool => `បើក ${tool}`,
      disableTool: tool => `បិទ ${tool}`
    },
    model: {
      loading: 'កំពុងផ្ទុកការច្រោះម៉ូដែល...',
      appliesDesc:
        'អនុវត្តចំពោះវគ្គថ្មីៗ ប្រើការជ្រើសរើសម៉ូដែលនៅក្នុងកម្មវិធីបង្កើតសារ ដើម្បីប្តូរសជ្គាប់ជុតាភាពជូនសន្ទនាដែលកំពុងប្រើ។',
      provider: 'អ្នកផ្តល់សេវា',
      model: 'ម៉ូឌែល',
      applying: 'កំពុងអនុវត្ត...',
      defaultsLabel: 'លំនាំដើម',
      reasoning: 'តម្រាប់ចិត្ត',
      reasoningOff: 'បិទ',
      defaultsFailed: 'មិនបានរក្សាទុកលំនាំដើមម៉ូឌែលទេ',
      auxiliaryTitle: 'ម៉ូឌែលជំនួយ',
      resetAllToMain: 'កំណត់ឡើងវិញទាំងអស់ទៅម៉ូឌែលមូលដ្ឋាន',
      auxiliaryDesc:
        'ការងារជំនួយត្រូវបានដំណើរការនៅលើម៉ូឌែលមូលដ្ឋានតាមលំនាំដើម។ កំណត់ម៉ូឌែលដែលបានយកចិត្តសម្រាប់ការងារណាមួយ ដើម្បីបង្ហាញចំណួរបរិស្ថារ។',
      setToMain: 'កំណត់ទៅម៉ូឌែលមូលដ្ឋាន',
      change: 'ផ្លាស់ប្តូរ',
      autoUseMain: 'ស្វ័យប្រវត្តិ · ប្រើម៉ូឌែលមូលដ្ឋាន',
      providerDefault: '(លំនាំដើមរបស់អ្នកផ្តល់សេវា)',
      fallbackAdd: 'បន្ថែមម៉ូឌែលបម្រុង',
      fallbackEmpty: 'មិនមានម៉ូឌែលបម្រុង — ម៉ូឌែលលំនាំដើមត្រូវបានប្រើ លុះត្រាវាចូលចិត្ត។',
      notInCatalog: 'មិនស្ថិតក្នុងបញ្ជីម៉ូឌែលរបស់អ្នកផ្តល់សេវាទេ — ការហៅអាចបន្តប្រើម៉ូឌែលបម្រុង។',
      tasks: {
        vision: {
          label: 'ចក្រមង្គល',
          hint: 'វិាល័យរូបភាព'
        },
        web_extract: {
          label: 'ស្រាវជាតិពីគេហទំព័រ',
          hint: 'សេចក្តីសង្ខេបទំព័រ'
        },
        compression: {
          label: 'កាត់បង្ហាញ',
          hint: 'បង្រំសង្វាក់ទិន្នន័យ'
        },
        skills_hub: {
          label: 'មជ្ឈមណ្ឌលជំនាញ',
          hint: 'ស្វែងជំនាញ'
        },
        approval: {
          label: 'ការអនុម័ត',
          hint: 'អនុម័តស្វ័យដោយឆ្លាត'
        },
        mcp: {
          hint: 'ការផ្លូវឧបកប់ MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'បង្កើតចំណង',
          hint: 'ចំណងវគ្គ'
        },
        curator: {
          label: 'អ្នកថែទាំ',
          hint: 'ការពិនិត្យការប្រើជំនាញ'
        }
      },
      moaDesc:
        'រៀបចំប្រភពដែលមានឈ្មោះ ដែលបង្ហាញជាម៉ូឌល្បងក្រោមផ្លាំង Mixture of Agents។ អ្នកបង្រួមគឺជាម៉ូឌល្បងដែលធ្វើការ — វាដំណើរការជាដំណើរការនៃរង្វែលឧបករណ៍ ហើយថ្លាក់ចំណាយភាគធំបំផុតត្រូវបានគិតទៅផ្លាំងរបស់វា។',
      staleAux: (count, names, provider) =>
        `${count} កិច្ចការជំនួយ${count === 1 ? '' : 's'} (${names}) នៅតែដំណើរការនៅលើ ${provider} មិនមែនជាម៉ូដែលមេរបស់អ្នកទេ។`,
      otherProviders: 'ផ្លាំងផ្សេងទៀត',
      setDefault: 'កំណត់ជាលំនាំដើម',
      addPreset: 'បន្ថែមប្រភព',
      addReference: 'បន្ថែមម៉ូឌល្បងយោងយើង',
      aggregator: 'អ្នកបង្រួម'
    },
    providers: {
      connectAccount: 'ភ្ជាប់គណនី',
      haveApiKey: 'មាន API key ជំនួសម្នោះទេ?',
      intro:
        'ចូលជាមួយការសម្គាល់ — មិនចាំបាច់ API key ដើម្បីចម្លង។ OpenAmer ដំណើរការចូលក្នុងម៉ាហ្វ្មប៊្រាហ់សម្រាប់អ្នក នៅទីនេះក្នុងកម្មវិធី។',
      connected: 'បានភ្ជាប់',
      collapse: 'បង្រួម',
      connectAnother: 'ភ្ជាប់ផ្តាំងផ្សេងទៀត',
      otherProviders: 'ផ្តាំងផ្សេងទៀត',
      disconnect: 'ផ្អាកភ្ជាប់',
      disconnectInTerminal: 'ផ្តាច់ទូល (ដំណើរការពារពន្ធនាព្រះក្រឹតិនៅក្នុង Terminal)',
      removedTitle: 'គណនីត្រូវបានលុប',
      noProviderKeys: 'គន្លឹះ API របស់អ្នកផ្តល់មិនទាន់មាន។',
      searchKeys: 'ស្វែងរកអ្នកផ្តល់…',
      noKeysMatch: 'អ្នកផ្តល់ណាមួយមិនត្រូវនឹងការស្វែងរករបស់អ្នកទេ។',
      localEndpoint: {
        title: 'ចំណុចបញ្ចប់មូលដ្ឋាន / ផ្ទាល់ខ្លួន',
        description:
          'ប្រាប់ OpenAmer ឱ្យចង្សំទៅចំណុចបញ្ចប់ណាមួយដែលស្របជា OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ជាដូច្នេះ)។'
      },
      loading: 'កំពុងផ្ទុកអ្នកផ្តល់...',
      removeConfirm: provider => `លុប ${provider} ទេ?`,
      removeExternalGeneric: provider => `${provider} ត្រូវបានគ្រប់គ្រងដោយ CLI របស់វាផ្ទាល់ — សូមលុបវានៅទីនោះ។`,
      removeKeyManaged: provider => `${provider} ត្រូវបានកំណត់រចនាសម្ព័ន្ធតាមសោ API។ សូមលុបវាចេញពីសោ API។`,
      removeTerminalConfirm: (provider, command) =>
        `ផ្តាច់ការភ្ជាប់ ${provider} ទេ? វានឹងដំណើរការ "${command}" ក្នុង terminal ដើម្បីលុប credential។`,
      removeTerminalRunning: provider => `កំពុងដំណើរការការផ្តាច់ ${provider} ក្នុង terminal…`,
      removedMessage: provider => `បានលុប ${provider}។`,
      failedRemove: provider => `មិនអាចលុប ${provider} បានទេ`
    },
    sessions: {
      loading: 'កំពុងផ្ទុកសម័យបានរក្សាការក្នុងប័ណ្ណី…',
      archivedTitle: 'សម័យបានរក្សាការក្នុងប័ណ្ណី',
      emptyArchivedTitle: 'គ្មានអ្វីត្រូវបានរក្សាការក្នុងប័ណ្ណី',
      emptyArchivedDesc: 'រក្សាការក្នុងប័ណ្ណីជម្រាបជទាន់ ដើម្បីលាក់វានៅទីនេះ។',
      unarchive: 'ដកចេញពីប័ណ្ណីរក្សាការ',
      deletePermanently: 'លុបជាអស្មត្រ',
      restored: 'បានស្ដាសឡើងវិញ',
      autoArchiveTitle: 'រក្សាការក្នុងប័ណ្ណីជម្រាបជទាន់មិនសកម្មដោយស្វ័យប្រវត្តិ',
      autoArchiveDesc:
        'រក្សាការក្នុងប័ណ្ណីជម្រាបជទាន់ដែលអ្នកមិនបានចូលចិត្តប្រើប្រាស់ម្ដាលមិនសកម្ម។ ជម្រាបជទាន់ដែលបានកម្មោរតែមិនត្រូវបានរក្សាការក្នុងប័ណ្ណីទេ ហើយគ្មានអ្វីត្រូវបានលុប — ជម្រាបជទាន់ដែលបានរក្សាការក្នុងប័ណ្ណីគ្រាន់តែផ្លាស់ទីមកទីនេះ។',
      autoArchiveDaysLabel: 'រក្សាការក្នុងប័ណ្ណីបន្ទាប់ពី',
      autoArchiveDaysUnit: 'ថ្ងៃនៃអំឡរសកម្ម',
      autoArchiveFailed: 'មិនអាចធ្វើបច្ចុប្បន្នភាពអត្ថបទស្វ័យប្រគល្អបានទេ',
      defaultDirTitle: 'ថត គម្រោងលំនាំដើម',
      defaultDirDesc: 'ចុចថ្មីចាប់ផ្ដើមនៅក្នុងថតនេះ លុះត្រាលើកទៀត។ ទុកឱ្យមិនកំណត់ ដើម្បីប្រើថតផ្ទះរបស់អ្នក។',
      change: 'ផ្លាស់ប្ដូរ',
      choose: 'ជ្រើសរើស',
      clear: 'សម្អាត',
      notSet: 'មិនបានកំណត់',
      failedLoad: 'មិនអាចផ្ទុកសម័យដែលបានរក្សាទុកក្នុងប្រព័ន្ធបានទេ',
      unarchiveFailed: 'ការដោះចេញពីប្រព័ន្ធបានបរាជ័យ',
      deleteFailed: 'ការលុបបានបរាជ័យ',
      updateDirFailed: 'មិនអាចធ្វើបច្ចុប្បន្នភាពថតលំនាំដើមបានទេ',
      clearDirFailed: 'មិនអាចសម្អាតថតលំនាំដើមបានទេ',
      archivedIntro:
        'ការជជែកដែលបានប័ណ្ណទុកត្រូវបានលាក់ពី sidebar ប៉ុន្តែរក្សារាល់សារទាំងអស់។ ចុច Ctrl/⌘-click លើការជជែកក្នុង sidebar ដើម្បីប័ណ្ណទុកវា។',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `លុប "${title}" ជាអចិន្ត្រៃយ៍ទេ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។`,
      defaultDirUpdated:
        'ថតឯកសារ project ដើមត្រូវបានធ្វើបច្ចុប្បន្នភាព — ចាប់ផ្តើមការជជែកថ្មី (Ctrl/⌘+N) ដើម្បីឱ្យវាមានប្រសិទ្ធភាព',
      defaultsTo: label => `កំណត់លំនាំទៅ ${label}។`
    },
    toolsets: {
      loadingConfig: 'កំពុងផ្ទុកការកំណត់',
      savedTitle: 'បានរក្សាទុកសញ្ញាសម្គាល់',
      removedTitle: 'បានដកចេញសញ្ញាសម្គាល់',
      set: 'កំណត់',
      notSet: 'មិនបានកំណត់',
      selectedTitle: 'បានជ្រើសរើសម៉្ងនៅ',
      failedLoad: 'មិនអាចផ្ទុកការកំណត់ឧបករណ៍បានទេ',
      noProviderOptions:
        'ឧបករណ៍នេះមិនមានជម្រើសអ្នកផ្តល់សេវា — បើកវា ហើយវានឹងដំណើរការជាមួយការរៀបចំបច្ចេកទេសបច្ចុប្បន្នរបស់អ្នក។',
      noProviders: 'ហាន់មិនមានអ្នកផ្តល់សេវាសម្រាប់ឧបករណ៍នេះទេ។',
      ready: 'រួចរាល់',
      needsSignIn: 'ត្រូវចូលប្រព័ន្ធ',
      needsSetup: 'ត្រូវរៀបចំ',
      openamerIncluded: 'រួមមានជាមួយការសម្ភាសន៍ OpenAmer — ចូលទៅ OpenAmer Portal ដើម្បីធ្វើឱ្យសកម្ម។',
      openamerAuthNeededTitle: 'ចូលទៅ OpenAmer Portal',
      openamerAuthSignIn: 'ចូលប្រព័ន្ធ',
      openamerAuthDoneTitle: 'បានតាម OpenAmer Portal',
      openamerAuthDoneMessage: 'ប្រព័ន្ធផ្នែកខាងក្រោយនៃការសម្ភាសន៍របស់អ្នកកំពុងសកម្ម។',
      openamerAuthFailed: 'ការចូលប្រព័ន្ធតាម OpenAmer Portal មិនបានបញ្ចប់',
      noApiKeyRequired: 'មិនត្រូវការគន្លឹះ API។',
      postSetupInstalledHint: 'បានដំឡើង។ ដំណើរការរៀបចំម្តងទៀត បើវាមានបញ្ហាខូច។',
      postSetupRun: 'ដំណើរការរៀបចំ',
      postSetupRerun: 'ដំណើរការរៀបចំម្តងទៀត',
      postSetupInstalled: 'បានដំឡើង',
      postSetupRunning: 'កំពុងដំឡើង…',
      postSetupStarting: 'កំពុងចាប់ផ្តើម…',
      postSetupCompleteTitle: 'ការរៀបចំបានបញ្ចប់',
      postSetupErrorTitle: 'ការរៀបចំបានបញ្ចប់ដោយកំហុស',
      webCapabilityUnset: 'មិនបានកំណត់',
      webUseForSearch: 'ប្រើសម្រាប់ស្វែងរក',
      webUseForExtract: 'ប្រើសម្រាប់ដកស្រង់',
      webUsedForSearch: 'ម៉ាស៊ីនខាងក្រោយសម្រាប់ស្វែងរក',
      webUsedForExtract: 'ម៉ាស៊ីនខាងក្រោយសម្រាប់ដកស្រង់',
      loadingModels: 'កំពុងផ្ទុកកាតាលូគម៉ូឌល…',
      modelSectionTitle: 'ម៉ូឌល',
      modelInUse: 'កំពុងប្រើ',
      modelDefault: 'លំនាំដើម',
      modelInactiveHint: 'ជ្រើសរើសម៉ាស៊ីនខាងក្រោយនេះជាមុនសិន ដើម្បីប្តូរម៉ូឌលរបស់វា។',
      modelSelectedTitle: 'បានជ្រើសរើសម៉ូឌល',
      terminalBackend: {
        sectionTitle: 'ម៉ាស៊ីនខាងក្រោយសម្រាប់បង្ហាញ',
        loading: 'កំពុងពិនិត្យម៉ាស៊ីនខាងក្រោយសម្រាប់បង្ហាញ…',
        failedLoad: 'មិនអាចផ្ទុកម៉ាស៊ីនខាងក្រោយសម្រាប់ស្តេមីនាល់បានទេ',
        ready: 'រួចរាល់',
        needsSetup: 'ត្រូវការរៀបចំ',
        unavailable: 'មិនអាចប្រើបាន',
        inUse: 'កំពុងប្រើ',
        selectedTitle: 'បានជ្រើសរើសម៉ាស៊ីនខាងក្រោយ',
        needsSetupHint: 'អ្នកអាចជ្រើសរើសម៉ាស៊ីនខាងក្រោយនេះឥឡូវនេះ — ពាក្យបញ្ជានឹងបរាជ័យរហូតដល់ការរៀបចំបានបញ្ចប់។',
        selectedMessage: backend => `ពាក្យបញ្ជា Terminal ឥឡូវនេះដំណើរការតាមរយៈ ${backend}។ ប្រើសម្រាប់ session ថ្មីៗ។`,
        failedSelect: backend => `ការជ្រើសរើស ${backend} បានបរាជ័យ`
      },
      savedMessage: key => `បានធ្វើបច្ចុប្បន្នភាព ${key}។`,
      removedMessage: key => `បានលុប ${key}។`,
      failedSave: key => `ការរក្សាទុក ${key} បរាជ័យ`,
      failedRemove: key => `ការលុប ${key} បរាជ័យ`,
      failedReveal: key => `ការបង្ហាញ ${key} បរាជ័យ`,
      removeConfirm: key => `លុប ${key} ចេញពី .env ទេ?`,
      selectedMessage: provider => `ឥឡូវ ${provider} សកម្មហើយ។`,
      failedSelect: provider => `ការជ្រើសរើស ${provider} បរាជ័យ`,
      openamerAuthNeededMessage: provider =>
        `បានរក្សាទុក ${provider} ប៉ុន្តែវានឹងមិនសកម្មទេ រហូតដល់អ្នកចូលទៅវិបផតថល OpenAmer។`,
      postSetupHint: step =>
        `Backend នេះត្រូវការការដំឡើងតែម្តង (${step})។ ដំណើរការលើម៉ាស៊ីននេះ — អាចចំណាយពេលប៉ុន្មាននាទី។`,
      postSetupCompleteMessage: step => `បានដំឡើង ${step}។`,
      postSetupErrorMessage: step => `ពិនិត្យមើលកំណត់ហេតុ ${step}។`,
      postSetupFailed: step => `ការដំណើរការការដំឡើង ${step} បានបរាជ័យ`,
      webSearchActive: backend => `ស្វែងរក៖ ${backend}`,
      webExtractActive: backend => `ស្រង់ចេញ: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `ឥឡូវ ${provider} គ្រប់គ្រង ${capability} លើបណ្ដាញ។`,
      failedSelectCapability: provider => `ការកំណត់ ${provider} បានបរាជ័យ`,
      modelCount: count => `${count} ម៉ូដែល${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} អនុវត្តចំពោះសម័យថ្មី។`,
      failedSelectModel: model => `ការជ្រើសរើស ${model} បានបរាជ័យ`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'ចំណុចបញ្ចប់ផ្ទាល់ខ្លួន',
      delete: 'លុបចំណុចបញ្ចប់',
      emptyTitle: 'គ្មានចំណុចបញ្ចប់ផ្ទាល់ខ្លួន',
      emptyDesc: 'បន្ថែមចំណុចបញ្ចប់ដែលត្រូវគ្នានឹង OpenAI ខាងក្រោម។',
      providerId: 'លេខសម្គាល់អ្នកផ្តល់សេវា',
      endpointUrl: 'ចំណុចបញ្ចប់ URL',
      defaultModel: 'ម៉ូដែលលំនាំដើម',
      apiKey: 'សោ API',
      useForNewChats: 'ប្រើសម្រាប់ការជជែកថ្មី',
      discover: 'ស្វែងរកម៉ូឌែល',
      newEndpoint: 'ចំណុចចុងថ្មី'
    },
    computerUse: {
      checking: 'កំពុងពិនិត្យស្ថានភាព Computer Use…',
      installHint: 'ដំឡើង backend នៃ cua-driver ខាងក្រោម ដើម្បីគ្រប់គ្រងម៉ាស៊ីននេះ។',
      screenRecording: 'ការថតស្ការ',
      driverHealth: 'ស្ថានភាពនៃ driver',
      ready: 'Computer Use រួចរាល់។ សុំឱ្យ agent ថតកម្មវិធី និងចុចជាមួយ។'
    },
    uninstall: {
      dangerZone: 'តំបន់គ្រោះថ្នាក់',
      confirm: 'បញ្ជាក់ការដៀ់ចេញ',
      action: 'ដៀ់ចេញ OpenAmer',
      guiTitle: 'ដៀ់ចេញតែ Chat GUI',
      guiDesc: 'ដកកម្មវិធី desktop នេះ។ agent នៃ OpenAmer, config និង chats របស់អ្នកទាំងអស់នៅតែ។',
      guiConsequence: 'Chat GUI លើ desktop (កម្មវិធីនេះ និងទិន្នន័យរបស់វា)',
      liteTitle: 'ដៀ់ចេញ GUI + agent ហើយរក្សាទិន្នន័យរបស់ខ្ញុំ',
      liteDesc:
        'ដកកម្មវិធី និង agent នៃ OpenAmer ប៉ុន្តែរក្សា config, chats និង secrets សម្រាប់ការដំឡើងឡើងវិញនៅពេលអនាគត។',
      liteConsequence: 'Chat GUI និង agent នៃ OpenAmer (config, chats និង secrets ត្រូវបានរក្សា)',
      fullTitle: 'ដៀ់ចេញទាំងអស់',
      fullDesc: 'ដកកម្មវិធី, agent និងទិន្នន័យអ្នកទាំងអស់ - config, chats, ការងារកម្មវិធីដែលបានកំណត់, secrets, logs។',
      fullConsequence: 'ទាំងអស់ - Chat GUI, agent នៃ OpenAmer និង config, chats, secrets និង logs ទាំងអស់របស់អ្នក'
    },
    billingUi: {
      threshold: 'កម្រិតពន្ធ',
      thresholdAria: 'កម្រិតពន្ធសម្រាប់ការបំពេញដោយស្វ័យប្រវត្តិ',
      reloadTo: 'ផ្តល់វិញទៅ',
      reloadToAria: 'ចំនួនផ្តល់វិញសម្រាប់ការបំពេញដោយស្វ័យប្រវត្តិ',
      turnOffQuestion: 'បិទការបំពេញដោយស្វ័យប្រវត្តិ?',
      turnOff: 'បិទ',
      disable: 'បិទដំណើរការ',
      openVerification: 'បើកទំព័រផ្ទៀងផ្ទាត់',
      dismiss: 'បិទ',
      waiting: 'កំពុងរង់ចាំតំណផ្ទៀងផ្ទាត់…',
      verifyToContinue: 'ផ្ទៀងផ្ទាត់ដើម្បីបន្ត',
      openPortal: 'បើកផតថល',
      currentPlan: 'គម្រោងបច្ចុប្បន្ន',
      scheduled: 'បានកំណត់ពេល',
      downgrade: 'បន្ថយកម្រិត',
      backToBilling: 'ត្រឡប់ទៅវិក្កយបត្រ',
      plans: 'គម្រោង',
      noPlans: 'គ្មានគម្រោងណាមួយអាចផ្លាស់ប្តូរបាននៅពេលនេះទេ។',
      tryAgain: 'ព្យាយាមម្តងទៀត'
    },
    memoryProvider: {
      loadFailed: error => `ផ្ទុកការកំណត់អ្នកផ្តល់សេវាអង្គចងចាំបានបរាជ័យ៖ ${error}`,
      retry: 'ព្យាយាមម្តងទៀត',
      loading: 'កំពុងផ្ទុកការកំណត់អ្នកផ្តល់សេវាអង្គចងចាំ...',
      settingsTitle: label => `ការកំណត់ ${label}`,
      pillSet: label => `${label} បានកំណត់`,
      pillUnset: label => `${label} មិនបានកំណត់`,
      fullConfig: 'ការកំណត់រចនាសម្ព័ន្ធពេញលេញ…'
    }
  },
  skills: {
    tabSkills: 'ជំនាញ',
    tabToolsets: 'ឧបករណ៍',
    tabHub: 'ស្វែងរកម៉ាស៊ីន',
    all: 'ទាំងអស់',
    searchSkills: 'ស្វែងជំនាញ...',
    searchToolsets: 'ស្វែងឧបករណ៍...',
    refresh: 'ផ្លាស់កន្លោះជំនាញ',
    refreshing: 'កំពុងផ្លាស់កន្លោះជំនាញ',
    loading: 'កំពុងផ្ទុកសមត្បភាព...',
    noSkillsTitle: 'រកមិនឃើញជំនាញទេ',
    noSkillsDesc: 'សាកល្បងស្វែងរកជាទូទៅជាង ឬប្រើប្រភេទផ្សេងទៀត។',
    noToolsetsTitle: 'រកមិនឃើញសំណុកឧបករណ៍ទេ',
    noToolsetsDesc: 'សាកល្បងស្វែងរកជាទូទៅជាង។',
    noDescription: 'គ្មានការពិពណ៌នា។',
    configured: 'បានកំណត់',
    needsKeys: 'ត្រូវការកូញ',
    visionModelHint:
      'ការវាស់ចិត្តប្រើការកំណត់ម៉ូដែលជំនួយ — ម៉ូដែលអាចមើលរូបភាពត្រូវបានជ្រើសរើសនៅទីនេះ មិនមែនតាមអ្នកផ្តល់សេវានៅទីនេះទេ។',
    visionModelLink: 'ជ្រើសរើសម៉ូដែលវាស់ចិត្តនៅ ការកំណត់ → ម៉ូដែល',
    skillsLoadFailed: 'ជំនាញបរាជ័យក្នុងការផ្ទុក',
    toolsetsRefreshFailed: 'ឈុត្តឧបករណ៍មិនបានផ្លាស់ប្តូរទេ',
    skillEnabled: 'ជំនាញត្រូវបានបើក',
    skillDisabled: 'ជំនាញត្រូវបានបិទ',
    toolsetEnabled: 'ឈុត្តឧបករណ៍ត្រូវបានបើក',
    toolsetDisabled: 'ឈុត្តឧបករណ៍ត្រូវបានបិទ',
    sortMostUsed: 'ប្រើញឹងបំផុត',
    sortAlpha: 'អ–អ',
    sortMostUsedDesc: '↓ ប្រើញឹងបំផុត',
    sortLeastUsedAsc: '↑ ប្រើតិចបំផុត',
    enableAll: 'បើកទាំងអស់',
    disableAll: 'បិទទាំងអស់',
    disableUnused: 'បិទទាំងអស់ដែលមិនបានប្រើ',
    bulkNoChange: 'គ្មានអ្វីត្រូវផ្លាស់ប្តូរទេ។',
    provenance: {
      agent: 'បានរៀន',
      bundled: 'បានបង្កប់ក្នុង',
      hub: 'មជ្ឈមណ្ឌល'
    },
    changesApplyNewSessions: 'ការផ្លាស់ប្តូរត្រូវបានអនុវត្តចំពោះសម័យថ្មីៗ។',
    skillUpdated: 'ជំនាញត្រូវបានធ្វើបច្ចុប្បន្នភាព',
    edit: 'កែសម្រួល',
    archive: 'ផ្លាស់ទី',
    skillArchivedTitle: 'ជំនាញ់ត្រូវបានរក្សាទុកក្នុងប័ណ្ណសាកល្បង',
    skillArchivedMessage: 'អាចស្ដារឡើងវិញតាម openamer curator restore។',
    hub: {
      searchPlaceholder: 'ស្វែងកណ្តាលជំនាញ់',
      search: 'ស្វែង',
      searching: 'កំពុងស្វែង...',
      connectingHubs: 'កំពុងតភ្ជាក់ទៅកណ្តាលជំនាញ់...',
      connectedHubs: 'កណ្តាលដែលបានតភ្ជាក់៖',
      featured: 'ជំនាញ់លេចធ្ងន់',
      landingHint: 'ស្វែងកណ្តាលជំនាញ់ដើម្បីរកមើលជំនាញ់ដែលអាចដំឡើងពីសន្ទនាធិបតូស្រុយ ហុកុ និងមូលដ្ឋានបសុគ្គម។',
      noResults: 'រកមិនឃើញជំនាញ់ណាស់ចូលក្នុងកណ្តាល។',
      installed: 'បានដំឡើង',
      install: 'ដំឡើង',
      installing: 'កំពុងដំឡើង...',
      uninstall: 'ដកចេញ',
      uninstalling: 'កំពុងដកចេញ...',
      updateAll: 'ធ្វើបច្ចុប្បន្នភាពជំនាញ់ដែលបានដំឡើង',
      updating: 'កំពុងធ្វើបច្ចុប្បន្នភាព...',
      preview: 'មើលជាមុន',
      scan: 'ស្កេន',
      scanning: 'កំពុងស្កេន...',
      close: 'បិទ',
      files: 'ឯកសារ',
      noReadme: 'ជំនាញនេះមិនមានការមើលជាមុននៃ SKILL.md។',
      trust: {
        builtin: 'បានបញ្ចូលក្នុង',
        trusted: 'ទុកចិត្ត',
        community: 'សហគមន៍'
      },
      verdictSafe: 'សុវត្ថិភាព',
      verdictCaution: 'ប្រុងប្រយ័ត្ន',
      verdictDangerous: 'គ្រោះថ្នាក់',
      policyAllow: 'អនុញ្ញាតឱ្យដំឡើង',
      policyAsk: 'ពិនិត្យមុនពេលដំឡើង',
      policyBlock: 'ការដំឡើងត្រូវបានរារាំងដោយគោលការណ៍',
      noFindings: 'គ្មានរករការសុវត្ថិភាព។',
      updateStarted: 'កំពុងធ្វើបច្ចុប្បន្នភាពជំនាញដែលបានដំឡើង...',
      actionFailed: 'សកម្មភាពជំនាញបរាជ័យ',
      actionLog: 'កំណត់ត្រាសកម្មភាព',
      loadFailed: 'ការផ្ទុកមជ្ឈមណ្ឌលជំនាញបរាជ័យ',
      previewFailed: 'ការមើលជំនាញបរាជ័យ',
      scanFailed: 'ការស្កេរសុវត្ថិភាពបរាជ័យ',
      searchFailed: 'ការស្វែងរកមជ្ឈមណ្ឌលបរាជ័យ',
      resultCount: (count, ms) => `លទ្ធផល ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `អស់ពេលកំណត់: ${sources}`,
      findings: count => `ការរកឃើញ ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `កំពុងដំឡើង ${name}...`,
      uninstallStarted: name => `កំពុងលុប ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `បានបើកសំណុំឧបករណ៍ ${enabled}/${total}`,
    configureToolset: label => `កំណត់រចនាសម្ព័ន្ធ ${label}`,
    toggleToolset: label => `ប្តូរឧបករណ៍ ${label}`,
    appliesToNewSessions: name => `${name} អនុវត្តចំពោះសម័យថ្មី។`,
    failedToUpdate: name => `ការធ្វើបច្ចុប្បន្នភាព ${name} បានបរាជ័យ`,
    bulkUpdated: count => `បានធ្វើបច្ចុប្បន្នភាព ${count} ${count === 1 ? 'item' : 'items'} សម្រាប់សម័យថ្មី។`,
    usageCount: count => `ប្រើប្រាស់ ${count} ដង`,
    emptyNoneFound: noun => `រកមិនឃើញ ${noun}`,
    emptyNothingMatches: query => `គ្មានអ្វីដែលត្រូវនឹង “${query}” ទេ។`,
    emptyNoneAvailable: noun => `មិនទាន់មាន ${noun}  available ទេ។`,
    tabPlugins: 'កម្មវិធីជំនួយ',
    searchPlugins: 'ស្វែងរកកម្មវិធីជំនួយ...',
    pluginsCount: n => `${n} កម្មវិធីបន្ថែម`,
    pluginsEmptyTitle: 'រកមិនឃើញកម្មវិធីជំនួយ',
    pluginsEmptyDesc: 'ដំឡើងមួយពីឃ្លាំង Git ខាងលើ — កម្មវិធីជំនួយភ្នាក់ងារត្រូវនៅស្ងប់ស្ងាត់រហូតដល់បានបើក។',
    pluginsNoMatch: 'មិនមានកម្មវិធីជំនួយដែលផ្គូផ្គងស្វែងរកនេះ',
    pluginsLoadFailed: 'មិនអាចផ្ទុកកម្មវិធីជំនួយបាន',
    pluginsInstall: 'ដំឡើង',
    pluginsInstallOk: name => `កម្មវិធីជំនួយ "${name}" ត្រូវបានដំឡើង`,
    pluginsInstallFailed: 'ការដំឡើងបរាជ័យ',
    pluginsInstallPlaceholder: 'ម្ចាស់/repo ឬ https://github.com/owner/repo',
    pluginsRescan: 'ស្ដារ\u200Bឡើងវិញ',
    pluginsRescanFailed: 'ការស្ដារ\u200Bឡើងវិញបរាជ័យ',
    pluginsStatusDisabled: 'បានបិទ',
    pluginsStatusEnabled: 'បានបើក',
    pluginsSearchFailed: 'ការស្វែងរក GitHub បរាជ័យ',
    pluginsDiscoverAction: query => `ស្វែងរក GitHub សម្រាប់ "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ឃ្លាំងដែលបានដាក់ស្លាក openamer-plugin សម្រាប់ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `គ្មានអ្វីនៅ GitHub សម្រាប់ "${query}" — ស្វែងរកតែរកឃើញឃ្លាំងដែលមានប្រធានបទ openamer-plugin ប៉ុណ្ណោះ ហើយការស្វែងរក GitHub ដោយមិនមានការផ្ទៀងផ្ទាត់មានកំណត់អត្រា។ ដំឡើង owner/repo ពិតប្រាកដខាងលើជំនួស។`,
    pluginsStatusInactive: 'មិនសកម្ម',
    pluginsToggleFailed: 'មិនអាចផ្លាស់ប្តូរព័ត៌មានស្ថានភាពកម្មវិធីជំនួយបាន'
  },
  starmap: {
    title: 'ក្រាត់ភាពស្មារត្រ',
    close: 'បិទក្រាត់ភាពស្មារត្រ',
    refresh: 'ផ្ទាស់ឡើងវិញ',
    memory: 'ភាពស្មារត្រ',
    filterAll: 'ទាំងអស់',
    filterUsed: 'បានប្រើ',
    filterLearned: 'បានរៀន',
    viewGraph: 'ក្រាត់',
    loadFailed: 'មិនអាចផ្ទុកក្រាត់ភាពស្មារត្របាន',
    loading: 'កំពុងផ្ទុក…',
    emptyTitle: 'មិនទាន់មានអ្វីត្រូវបានរៀន',
    emptyDesc: 'នៅពេល OpenAmer បង្កើតជំនាញ និងភាពស្មារត្រសម្រាប់ការងាររបស់អ្នក ពួកគេនឹងបង្ហាញនៅទីនេះ។',
    share: 'ចែករំលែកផែនទី',
    shareHint:
      'ចម្លងកូដដើម្បីចែករំលែកផែនទីនេះ ឬបិទភ្ជាប់កូដមួយដើម្បីផ្ទុក។ វាមានតែប្រកាសកម្ម មិនមានភាពស្មារត្រ ឬអត្ថបទជំនាញរបស់អ្នកទេ។',
    shareTitle: 'នាំចូល / បង្ហាញផែនទី',
    sharePlaceholder: 'បិទភ្ជាប់កូដផែនទី…',
    copy: 'ចម្លងកូដផែនទី',
    copied: 'បានចម្លង!',
    importMap: 'នាំចូលផែនទី',
    importBtn: 'ផ្ទុក',
    importEmpty: 'បិទភ្ជាប់លេខកូដផែនទីដើម្បីផ្ទុកវា។',
    importedBadge: 'ផែនទីដើមត្រូវបាននាំចូល',
    resetToMine: 'ត្រឡប់ទៅផែនទីរបស់ខ្ញុំ',
    subtitle: (nodes, clusters) => `ជំនាញ ${nodes} ក្នុង ${clusters} ប្រភេទ`,
    importSuccess: nodes => `បានផ្ទុកផែនទីជាមួយ ${nodes} ${nodes === 1 ? 'node' : 'nodes'}។`
  },
  agents: {
    close: 'បិទភ្ជួនកម្ម',
    title: 'បង្កើតដើមកម្ពុជា',
    subtitle: 'សកម្មភាពភ្ជួនកម្មផ្នែកសម្រាប់វាល្បន្តនេះ។',
    emptyTitle: 'គ្មានភ្ជួនកម្មផ្នែកសម្រាប់',
    emptyDesc: 'នៅពេលវាល្បន្តណ៏ប្រគល់ការងារ ភ្ជួនកម្មកូននឹងផ្ទាប់ផ្តូងវឌ្ឍនភាពនៅទីនេះ។',
    running: 'កំពុងដំណើរការ',
    failed: 'បរាជ័យ',
    done: 'បានបញ្ចប់',
    streaming: 'កំពុងចែកចាយ',
    files: 'ឯកសារ',
    ageNow: 'ឥឡូវនេះ',
    moreFiles: count => `ឯកសារ ${count} ទៀត`,
    delegation: index => `ការផ្ទេរសិទ្ធិ ${index}`,
    workers: count => `កម្មករ ${count}`,
    workersActive: count => `សកម្ម ${count}`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `សកម្ម ${count}`,
    failedCount: count => `បរាជ័យ ${count}`,
    toolsCount: count => `ឧបករណ៍ ${count}`,
    filesCount: count => `ឯកសារ ${count}`,
    updatedAgo: age => `បានធ្វើបច្ចុប្បន្នភាព ${age}`,
    ageSeconds: seconds => `${seconds} វិនាទីមុន`,
    ageMinutes: minutes => `${minutes} នាទីមុន`,
    ageHours: hours => `${hours} ម៉ោងមុន`,
    ageDays: days => `${days} ថ្ងៃមុន`,
    durationSeconds: seconds => `${seconds} វិនាទី`,
    durationMinutes: (minutes, seconds) => `${minutes} នាទី ${seconds} វិនាទី`,
    tokens: value => `${value} ថូខិន`
  },
  commandCenter: {
    close: 'បិទមជ្ដាន់ពាក្យកាត់',
    paletteTitle: 'ផែនំពាក្យកាត់',
    back: 'ត្រឡប់ក្រោយ',
    searchPlaceholder: 'ស្វែងរកម៉ែស៊ីន ទិស្សន៍ និងសកម្មភាព',
    goTo: 'ទៅចូល',
    goToSession: 'ទៅចូលម៉ែស៊ីន',
    branches: 'សាខា',
    commands: 'ពារ់ការណ៍',
    commandCenter: 'មជ្ឈមណ្ឌលពារ់',
    appearance: 'រាងរបប',
    settings: 'ការកំណត់',
    changeTheme: 'ប្តូរម៉ាទីតម្រូវ',
    changeColorMode: 'ប្តូររបៀបពណ៌…',
    pets: {
      title: 'សត្វចិញ្ចឹម',
      placeholder: 'ស្វែងរកសត្វចិញ្ចឹម…',
      loading: 'កំពុងផ្ទុកបទពិស្ព័ន្ធ petdex…',
      error: 'មិនអាចចូលប្រព័ន្ធបទពិស្ព័ន្ធ petdex។',
      staleBackend: 'ចាប់ផ្តើម OpenAmer ដើម្បីប្រើសត្វចិញ្ចឹម — ផ្នែកខាងក្រោយមាននៅមុនមុខគម្រស់នេះ។',
      empty: 'ស្វែងរកមិនឃើញសត្វចិញ្ចឹមត្រូវគ្នា។',
      turnOff: 'បិទ',
      turnOn: 'បើក',
      installed: 'បានដំឡើង',
      generatedTag: 'បានបង្កើត',
      adoptFailed: 'មិនអាចទទួលយកសត្វចិញ្ចឹមនេះបានទេ។',
      toggleFailed: 'មិនអាចបើកឬបិទសត្វចិញ្ចឹមបានទេ។',
      noneAvailable: 'គ្មានសត្វចិញ្ចឹមដែលអាចប្រើបាន — ជ្រើសរើសមួយខាងក្រោមដើម្បីដំឡើង។'
    },
    generatePet: {
      title: 'បង្កើតសត្វទាហាន',
      placeholder: 'ពិពណ៌នាសត្វទាហានដើម្បីបង្កើត…',
      promptHint: 'សរសេរការពិពណ៌នា រួចចុច Enter ដើម្បីបង្កើតរូបរាង ៤យ៉ាង។',
      readyHint: 'ចុច Enter ដើម្បីបង្កើតរូបរាង ៤យ៉ាងពីការពិពណ៌នារបស់អ្នក។',
      generate: 'បង្កើត',
      generating: 'កំពុងបង្កើត…',
      retry: 'សាកល្បងម្តងទៀត',
      hatch: 'ពុកព្រិល័យ',
      spawning: 'កំពុងបង្កើត…',
      hatching: 'កំពុងពុកព្រិល័យសត្វទាហានរបស់អ្នក…',
      hatchingSub: 'កំពុងធ្វើឱ្យវាមានជីវិត…',
      hatched: 'វាពុកព្រិល័យរួចហើយ!',
      hatchComposing: 'កំពុងបង្កើតផ្នែកផ្សំ…',
      hatchSaving: 'ជិតរួចហើយ…',
      namePlaceholder: 'ដាក់ឈ្មោះសត្វទាហានរបស់អ្នក',
      staleBackend: 'ធ្វើបច្ចុប្បន្នភាព OpenAmer ដើម្បីបង្កើតសត្វទាហាន។',
      backgroundHint: 'អ្នកអាចបិទនេះបាន — OpenAmer នឹងជម្រាបជូនពេលវាបានរួចរាល់។',
      slowProviderHint: 'នេះអាចចូលរាល់ពេលច្រើននាទី',
      remix: 'កែលម្អ',
      remixConfirmTitle: 'កែលម្អរូបរាងនេះ?',
      remixConfirmBody: 'វាបង្កើតកំណត់ព្រាងថ្មីៗដោយប្រើនេះជាចុងធ្ងន់។ វាអាចត្រូវការពេលច្រើននាទី។',
      genericError: 'ការបង្កើតបានបរាជ័យ — ព្យាយាមម្តងទៀត ឬជ្រើសរើសសេចក្តីណែនាំ។',
      referenceImageTooLarge: 'រូបភាពយោងក្រូចឺពន្យល់ពេក។ ប្រើរូបភាពក្រោម 16 MB។',
      referenceImageInvalid: 'មិនអាចអានរូបភាពយោងក្រូចឺនេះបានទេ។ សាកល្បង PNG, JPG, WebP ឬ GIF។',
      adopt: 'ទទួល',
      startOver: 'ចាប់ផ្តើមឡើងវិញ',
      hatchRow: (_state, done, total) => `កំពុងគូស frame ${done} នៃ ${total}…`
    },
    installTheme: {
      title: 'ដំឡើងប្រភព…',
      pageTitle: 'ដំឡើងប្រភព',
      placeholder: 'ស្វែងរកក្នុងផ្សារ VS Code...',
      loading: 'កំពុងស្វែងរកក្នុងផ្សារ...',
      error: 'មិនអាចភ្ជាប់ផ្សារបានទេ។',
      empty: 'គ្មានប្រភពណាស្គាល់។',
      install: 'ដំឡើង',
      installing: 'កំពុងដំឡើង...',
      installed: 'បានដំឡើង',
      installs: count => `ការដំឡើង ${count} ដង`
    },
    settingsFields: 'វាលកំណត់',
    mcpServers: 'ម៉ាស៊ីន MCP',
    archivedChats: 'ជម្រែបត្រាក់ដែលបានរក្សាទុក',
    sections: {
      maintenance: 'ការថែទារ',
      sessions: 'វគ្គល',
      system: 'ប្រព័ន្ធ',
      usage: 'ការប្រើប្រាស់'
    },
    sectionDescriptions: {
      maintenance: 'ស្ថានភាព ការបម្រុងទុក អ្នកថែរក្សា និងទិន្នន័យអ្នកចេត្តសម្រាប់',
      sessions: 'ស្វែង និងគ្រប់គ្រងសម័យ',
      system: 'ស្ថានភាព កំណត់ហេតុផ្លូវ និងសកម្មភាពប្រព័ន្ធ',
      usage: 'សកម្មភាពនៃថូខិត ថ្លៃដង និងជំនាញតាមពេលវេលា'
    },
    nav: {
      newChat: {
        title: 'សម័យថ្មី',
        detail: 'ចាប់ផ្ដើមសម័យថ្មី'
      },
      settings: {
        title: 'ការកំណត់',
        detail: 'កំណត់កម្មវិធី OpenAmer លើកុំព្យារយ៉ាត'
      },
      skills: {
        title: 'សមត្រឡប់',
        detail: 'ជំនាញ ឧបករណ៍ និងម៉ាស៊ីនមេហ្វូ MCP'
      },
      messaging: {
        title: 'សារ',
        detail: 'រៀបចំ Telegram, Slack, Discord និងផ្សេងៗ'
      },
      artifacts: {
        title: 'សំណង់ចំនួន',
        detail: 'រុកចម្លងផលិតផលដែលបានបង្កើត'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ផ្ទាំងសម័យ',
        detail: 'ស្វែង កំពុង និងគ្រប់គ្រងសម័យ'
      },
      system: {
        title: 'ផ្ទាំងប្រព័ន្ធ',
        detail: 'ស្ថានភាព កំណត់ហេតុផ្លូវ និងចាប់ផ្ដើមឡើងវិញ/ធ្វើបច្ចុប្បន្នភាពនៃ Gateway'
      },
      usage: {
        title: 'ផ្ទាំងប្រើប្រាស់',
        detail: 'សកខ្លាំង Token ការចំណាយ និងជំនាញ'
      }
    },
    providerNavigate: 'រំពុក',
    providerSessions: 'សម័យ',
    refresh: 'ផ្ទុកឡើងវិញ',
    refreshing: 'កំពុងផ្ទុកឡើងវិញ...',
    noResults: 'រកមិនឃើញលទ្ធផលណាស់។',
    pinSession: 'កំពុងខុសសម័យ',
    unpinSession: 'ដកខុសសម័យ',
    exportSession: 'នាំចេញសម័យ',
    deleteSession: 'លុបសម័យ',
    noSessions: 'មិនទាន់មានសម័យទេ។',
    gatewayRunning: 'ម៉េស៊ីង Gateway កំពុងដំណើរការ',
    gatewayStopped: 'ម៉េស៊ីង Gateway បានឈប់',
    restartGateway: 'ចាប់ផ្ដើម Gateway ឡើងវិញ',
    gatewayRestartFailed: 'ការចាប់ផ្ដើម Gateway ឡើងវិញបរាជ័យ។',
    updateOpenAmer: 'ធ្វើបច្ចុប្បន្នភាព OpenAmer',
    actionRunning: 'កំពុងដំណើរការ',
    actionDone: 'បានបញ្ចប់',
    actionFailed: 'បរាជ័យ',
    actionStartedWaiting: 'សកម្មភាពបានចាប់ផ្ដើម ដោយរង់ចាំស្ថាន្ត...',
    loadingStatus: 'កំពុងផ្ទុកស្ថាន្ត...',
    recentLogs: 'កំណត់ត្រាថ្មីៗ',
    noLogs: 'មិនទាន់មានកំណត់ត្រាផ្ទុកទេ។',
    statSessions: 'សម័យ',
    statApiCalls: 'ការហ្វ្រាក់ API',
    statTokens: 'ថូនមួយចូល/ចេញ',
    statCost: 'ថ្លៃប៉ាន់ត្រឹម',
    loadingUsage: 'កំពុងផ្ទុកការប្រើប្រាស់...',
    retry: 'ព្យាយាមម្ដងទៀត',
    dailyTokens: 'ថូនមួយប្រចាំថ្ងៃ',
    input: 'ចូល',
    output: 'ចេញ',
    noDailyActivity: 'មិនមានសកម្មភាពប្រចាំថ្ងៃទេ។',
    topModels: 'ម៉ូឌេលដែលបានប្រើច្រើនបំផុត',
    noModelUsage: 'មិនទាន់មានការប្រើម៉ូឌេលទេ។',
    topSkills: 'ជំនាញដែលបានប្រើច្រើនបំផុត',
    noSkillActivity: 'មិនទាន់មានសកម្មភាពជំនាញទេ។',
    logFile: 'ឯកសារកំណត់ត្រា',
    logLevel: 'កម្រិត',
    maintenance: {
      curatorNeverRan: 'មិនធ្វើដំណើរទេ',
      pause: 'ផ្អាក',
      resume: 'បន្ត',
      runNow: 'ដំណើរឥឡូវនេះ',
      memoryData: 'ទិន្នន័យម្លាំង',
      memoryDataDesc: 'ឯកសារឯកខាស្រោះទិន្នន័យស្មានចំណុចត្រូវបានចូលក្នុងគ្រប់ការប្រើប្រាស់',
      builtinMemory: 'ឯកខាស្រោះ',
      memoryFile: 'ទិន្នន័យភ្នំកម្ម (MEMORY.md)',
      userFile: 'ប្រវត្តិអ្នកប្រើប្រាស់ (USER.md)',
      empty: 'ទទេ',
      resetMemory: 'កំណត់ទិន្នន័យឡើងវិញ',
      resetUser: 'កំណត់ប្រវត្តិអ្នកប្រើប្រាស់ឡើងវិញ',
      resetAll: 'កំណត់ទិន្នន័យ និងប្រវត្តិអ្នកប្រើប្រាស់ឡើងវិញ',
      resetFailed: 'ការកំណត់ទិន្នន័យឡើងវិញមិនបានសម្រេច',
      running: 'កំពុងដំណើរ...',
      viewLog: 'កំណត់ត្រាសកម្ម',
      runOps: 'ស្ថានភាពវាស់',
      doctor: 'ដំណើរការពិនិត្យ',
      doctorDesc: 'ពិនិត្យសុខភាពនៃការដំឡើង ការកំណត់ និងអ្នកផ្តល់',
      securityAudit: 'សវ្វាសន្តិភាព',
      securityAuditDesc: 'ស្វែងរកការកំណត់ដែលមានហានិភ័ត',
      backup: 'បង្កើតបម្រុងទុក',
      backupDesc: 'បង្ហាន config, memories, skills និង sessions ក្នុងឯកសារ zip',
      debugShare: 'ចែករំលែកដំណើរការបញ្ហា',
      debugShareDesc:
        'ផ្ទុកឡើងរបាយការណ៍ដែលបានកែសម្រួល និងកំណត់ចំណាំ ដើម្បីទទួលតំណដែលអាចចែករំលែក (លុបដោយស្វ័យក្នុង 6 ម៉ោង)',
      debugShareRunning: 'កំពុងផ្ទុកឡើងរបាយការណ៍បញ្ហា...',
      debugShareLinks: 'តំណចែករំលែក',
      debugShareFailed: 'ការចែករំលែកបញ្ហាបានបរាជ័យ',
      copyLink: 'ចម្លងតំណ',
      linkCopied: 'បានចម្លងតំណហើយ',
      curator: 'អ្នកថែរក្សាជំនាញ',
      curatorDesc: 'ការពិនិត្យផ្ទៃដែលអាចកម្មវិធីជំនាញដែលចាស់ដែលបានបង្កើតដោយភ្នៀប',
      curatorPaused: 'បានផ្អាក',
      curatorActive: 'សកម្ម',
      curatorDisabled: 'បានបិទ',
      curatorLastRun: when => `ដំណើរការចុងក្រោយ ${when}`,
      memoryProvider: name => `អ្នកផ្តល់សេវាកម្មសកម្ម: ${name}`,
      bytes: size => size,
      resetConfirm: target => `លុប ${target}? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។`,
      resetDone: files => `បានលុប ${files} រួចរាល់។`,
      actionStarted: name => `${name} បានចាប់ផ្តើម — កំពុងតាមដានកំណត់ហេតុ...`,
      actionFailed: name => `${name} មិនអាចចាប់ផ្តើមបាន`
    },
    logSearchPlaceholder: 'ច្រោះប្រាក់សំបុត្រកំណត់ចំណាំ...',
    startInBranch: branch => `ការសន្ទនាថ្មីនៅក្នុង ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Session កំពុងដំណើរការ ${count}`,
    days: count => `${count} ថ្ងៃ`,
    actualCost: cost => `ជាក់ស្តែង ${cost}`,
    noUsage: period => `មិនមានការប្រើប្រាស់ក្នុងរយៈពេល ${period} ថ្ងៃចុងក្រោយនេះទេ។`,
    actions: count => `សកម្មភាព ${count}`
  },
  messaging: {
    search: 'ស្វែងរកសារមន្ត...',
    loading: 'កំពុងផ្ទុកវេទិកាសារមន្ត...',
    loadFailed: 'មិនបានផ្ទុកវេទិកាសារមន្ត',
    states: {
      connected: 'បានតភ្ជាប់',
      connecting: 'កំពុងតភ្ជាប់',
      disabled: 'បានបិទ',
      fatal: 'កំហុស',
      gateway_stopped: 'ម៉ះសាស្ត្រសារដ្ឋានបានឈប់',
      not_configured: 'ត្រូវកំណត់',
      pending_restart: 'ត្រូវចាប់ផ្ដើមឡើងវិញ',
      retrying: 'កំពុងព្យាយាមម្តងទៀត',
      startup_failed: 'ការចាប់ផ្ដើមមិនបានសម្រេច'
    },
    unknown: 'មិនស្គាល់',
    hintPendingRestart: 'ចាប់ផ្ដើមម៉ះសាស្ត្រសារដ្ឋានឡើងវិញពីរបារស្ថានភាព ដើម្បីអនុវត្តការផ្លាស់ប្ដូរនេះ។',
    hintGatewayStopped: 'ចាប់ផ្ដើមម៉ះសាស្ត្រសារដ្ឋានពីរបារស្ថានភាព ដើម្បីតភ្ជាប់។',
    credentialsSet: 'បានកំណត់សិទ្ធិចូលប្រើ',
    needsSetup: 'ត្រូវកំណត់',
    gatewayStopped: 'ម៉ះសាស្ត្រសារដ្ឋានបានឈប់',
    getCredentials: 'ទទួលការសិទ្ធិចូលប្រើ',
    openSetupGuide: 'បើកមគ្ប់ដំណើរកំណត់',
    required: 'ត្រូវការ',
    recommended: 'ណែនាំ',
    noTokenNeeded: 'ស្ថាប័ននេះមិនត្រូវការ token នៅទីនេះ។ ប្រើមគ្ប់ដំណើរកំណត់ខាងលើ រួចបើកវាខាងក្រោម។',
    enabled: 'បានបើក',
    disabled: 'បានបិទ',
    unsavedChanges: 'ការផ្លាស់ប្តូរមិនទាន់រក្សាទុក',
    saving: 'កំពុងរក្សាទុក...',
    saveChanges: 'រក្សាទុកការផ្លាស់ប្តូរ',
    saved: 'បានរក្សាទុក',
    replaceValue: 'ជំនួសតម្លៃបច្ចុប្បន្ន',
    openDocs: 'បើកឯកសារ',
    restartToApply:
      'ការផ្លាស់ប្តូរនេះនឹងមានឥទ្ធិសម្រាប់ប្រសិទ្ធិប្រាប់ចាប់ផ្តើមម្តងទៀតបន្ទាប់ពីការចាប់ផ្តើមម៉ាស៊ីនផ្លូវឡើងវិញ។',
    restartToReconnect:
      'ពាក្យសម្ងាត់ថ្មីនឹងមានឥទ្ធិសម្រាប់ប្រសិទ្ធិប្រាប់ចាប់ផ្តើមម្តងទៀតបន្ទាប់ពីការចាប់ផ្តើមម៉ាស៊ីនផ្លូវឡើងវិញ។',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'និមិត្ត Bot',
        help: 'បង្កើត bot ជាមួយ @BotFather រួចវាយតម្លៃដែលវាផ្តល់ឱ្យអ្នក។',
        placeholder: 'បិទភ្ជាប់និមិត្ត bot របស់ Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'លេខអ្នកប្រើ Telegram ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ លេខអ្នកប្រើជាលេខដែលបំបែកដោយសញ្ញាពណ៌ ពី @userinfobot។ បើកទាំងអស់គ្នាអាចផ្ញើ DM ទៅ bot របស់អ្នក។'
      },
      TELEGRAM_PROXY: {
        label: 'អាសយដ្ឋាន Proxy',
        help: 'ត្រូវការតែនៅលើប្រព័ន្ធដែល Telegram ត្រូវបានបិទ។'
      },
      DISCORD_BOT_TOKEN: {
        label: 'និមិត្ត Bot',
        help: 'បង្កើតកម្មវិធីនៅផ្ទាំងអ្នកអភិវឌ្ឍន៍ Discord បន្ថែម bot រួចវាយតម្លៃរបស់វា។'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'លេខអ្នកប្រើ Discord ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ លេខអ្នកប្រើ Discord ដែលបំបែកដោយសញ្ញាពណ៌។'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ទម្រង់សម្រាប់ឆ្លើយ',
        help: 'ដំបូង, ទាំងអស់, ឬបិទ។'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'អនុញ្ញាតអ្នកប្រើ Discord ទាំងអស់',
        help: 'តែនៅក្នុងការអភិវឌ្ឍន៍។ ពេលបើក, អ្នកណាម្នាក់អាចផ្ញើសារឯកជាមួយប៉ូតដោយមិនត្រូវមានបញ្ជីអនុញ្ញាត។'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'លេខសម្គាល់ឆ្នាំកម្មកន្លែងដើម',
        help: 'ឆ្នាំកម្មដែលប៉ូតផ្ញើសារជាមុនការ (លទ្ធផល cron, ការរំលឹក)។'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ឈ្មោះឆ្នាំកម្មកន្លែងដើម',
        help: 'ឈ្មោះបង្ហាញសម្រាប់ឆ្នាំកម្មកន្លែងដើមនៅក្នុងកំណត់ត្រា និងលទ្ធផលស្ថានភាព។'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'អនុញ្ញាតអ្នកប្រើ iMessage ទាំងអស់',
        help: 'ពេលបើក, រំលងបញ្ជីអនុញ្ញាត BlueBubbles។'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'អនុញ្ញាតអ្នកប្រើ Mattermost ទាំងអស់'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ឆ្នាំកម្មដើម'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'អនុញ្ញាតអ្នកប្រើ QQ ទាំងអស់'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'ឆ្នាំកម្មដើម QQ',
        help: 'ឆ្នាំកម្មឬក្រុមលំនាំដើមសម្រាប់ការផ្ញើតាម cron។'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'ឈ្មោះឆ្នាំកម្មកន្លែងដើម QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'និមិត្តប៉ូត Slack',
        help: 'ប្រើនិមិត្តប៉ូតពី OAuth & Permissions បន្ទាប់ពីដំឡើងកម្មវិធី Slack របស់អ្នក។',
        placeholder: 'បិទភ្ជាប់និមិត្តប៉ូត Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'និមិត្តកម្មវិធី Slack',
        help: 'ប្រើនិម័តកម្រិតកម្មវិធីដែលត្រូវបានសម្រាប់ Socket Mode។',
        placeholder: 'បិទភ្ជាប់ Slack app token'
      },
      SIGNAL_ACCOUNT: {
        help: 'លេខដែលបានចុះឈ្មោះជាមួយស្ពាទ់ signal-cli។',
        label: 'លេខទូរស័ព្ទ'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'អ្នកប្រើ Signal ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ អត្តសញ្ញា Signal ដែលបំបែកដោយសញ្ញាក្បៀស។'
      },
      WHATSAPP_ENABLED: {
        label: 'បើកស្ពាទ់ WhatsApp',
        help: 'កំណត់ដោយស្លាក់ខាងក្រោម។ កុំប៉ះបោះ លុះត្រាថ្នាក់ត្រូវនឹងវា។'
      },
      WHATSAPP_MODE: {
        label: 'របៀបស្ពាទ់'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'អ្នកប្រើ WhatsApp ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ លេខទូរស័ព្ទ ឬអត្តសញ្ញា WhatsApp ដែលបំបែកដោយសញ្ញាក្បៀស។'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ Slack user IDs បំបែកដោយសញ្ញាក្បៀស។'
      },
      MATTERMOST_URL: {
        label: 'URL ម៉ាស៊ីន',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User IDs ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ Mattermost user IDs បំបែកដោយសញ្ញាក្បៀស។'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'អាសយដ្ឋានម៉ាស៊ីនមេដើម'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user IDs ដែលអនុញ្ញាត',
        help: 'ណែនាំ។ User IDs បំបែកដោយសញ្ញាក្បៀស ក្នុងទម្រង់ @user:server។'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL នៃ signal-cli REST bridge ដែលកំពុងដំណើរការ។',
        label: 'URL ស្ពានស៊ីញ៉ាល់'
      },
      MATTERMOST_TOKEN: {
        label: 'ថូខឹនបូត'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ថូខឹនចូលប្រើ'
      },
      MATRIX_USER_ID: {
        label: 'លេខសម្គាល់អ្នកប្រើបូត',
        placeholder: '@openamer:example.org'
      }
    },
    advanced: count => `កម្រិតខ្ពស់ (${count})`,
    clearField: key => `សម្អាត ${key}`,
    enableAria: name => `បើកដំណើរការ ${name}`,
    disableAria: name => `បិទដំណើរការ ${name}`,
    platformEnabled: name => `បានបើក ${name}`,
    platformDisabled: name => `បានបិទ ${name}`,
    setupSaved: name => `បានរក្សាទុកការកំណត់ ${name}`,
    keyCleared: key => `បានសម្អាត ${key}`,
    setupUpdated: name => `បានធ្វើបច្ចុប្បន្នភាពការកំណត់ ${name}។`,
    failedUpdate: name => `ការធ្វើបច្ចុប្បន្នភាព ${name} បានបរាជ័យ`,
    failedSave: name => `ការរក្សាទុក ${name} បានបរាជ័យ`,
    failedClear: key => `ការសម្អាត ${key} បានបរាជ័យ`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ស្វែងរកវើក្វ...',
    loading: 'កំពុងផ្ទុកវើក្វ...',
    loadFailed: 'បរាជ័យផ្ទុកវើក្វ',
    hint: 'ការផ្លាស់ប្ដូរសម្ភាសន៍នឹងផ្ទុកឡើងវិញដោយស្វ័យបន្ត នៅពេលអ្នកទទួលកំពុងដំណើរការ។ សម្ភាសន៍ដែលបានបិទ នឹងបដិសេធកម្មចូលមក។',
    empty: 'មិនទាន់មានសម្ភាសន៍វើក្វទេ។',
    disabledTitle: 'អ្នកទទួលវើក្វបានបិទ',
    disabledBody:
      'វើក្វជាវេទិកស្ពាទ់ផ្ទាល់ខ្លួន។ បើកវានៅទីនេះ ដើម្បីទទួលកម្មវិធី HTTP ចូលមក។ ក្រុមជុទាវ ត្រូវតែបានប្រើនៅពេលសម្ភាសន៍បញ្ជូនទៅ Telegram, Discord, Slack ឬក្រុមជុទាវផ្សេងៗ។',
    enable: 'បើកវើក្វ',
    enabling: 'កំពុងបើក...',
    enableRow: 'បើក',
    disableRow: 'បិទ',
    delete: 'លុប',
    deleting: 'កំពុងលុប...',
    deleted: 'បានលុប Webhook',
    deleteTitle: 'លុប Webhook',
    deleteDescPrefix: 'វានឹងដកចេញដោយអស់ជានិច្ច',
    deleteDescSuffix: '. សម្មាស់មិនអាចត្រឡប់វិញបានទេ។',
    newSubscription: 'ការជាក់សម្ភាពថ្មី',
    restarting: 'កំពុងចាប់ផ្ដើម Gateway...',
    restartNeeded: 'Webhooks ត្រូវបានបើក ប៉ុន្តែ Gateway ត្រូវតែចាប់ផ្ដើមម្តងទៀត មុនពេលអ្នកទទួលអាចដំណើរការ។',
    restartGateway: 'ចាប់ផ្ដើម Gateway ឡើងវិញ',
    restartingGateway: 'កំពុងចាប់ផ្ដើមឡើងវិញ...',
    enabledRestarting: 'បានបើក Webhooks; កំពុងចាប់ផ្ដើម Gateway ឡើងវិញ...',
    all: '(ទាំងអស់)',
    deliverOnly: 'ប្រគល់តែប៉ុណ្ណោះ',
    createdTitle: 'បានបង្កើតការជាក់សម្ភាព',
    createdSecretHint: 'ចម្លងសម្ងាត់ឥឡូវនេះ — វាត្រូវបានបង្ហាញតែមួយដងប៉ុណ្ណោះ។',
    webhookUrl: 'URL របស់ Webhook',
    secretOnce: 'សម្ងាត់ (បង្ហាញតែមួយដង)',
    done: 'រួចរាល់',
    fieldName: 'ឈ្មោះ',
    fieldNamePlaceholder: 'ឧ. សម្រភឹម github-push',
    fieldDescription: 'ការពិពណ៌នា',
    fieldDescriptionPlaceholder: 'អ្វីដែល webhook នេះធ្វើ (មានជម្រើស)',
    fieldEvents: 'ព្រឹត្តិការណ៍',
    fieldEventsPlaceholder: 'បំបែកដោយសញ្ញាក្បៀស ទុកទទេដើម្បីជ្រើសរើសទាំងអស់',
    fieldSkills: 'ជំនាញ',
    fieldSkillsPlaceholder: 'បំបែកដោយសញ្ញាក្បៀស ឈ្មោះជំនាញ (មានជម្រើស)',
    fieldDeliver: 'ផ្ញើទៅ',
    fieldDeliverOnly: 'ផ្ញើតែទិន្នន័យ',
    fieldPrompt: 'ប្រាស់',
    fieldPromptPlaceholder: 'ការណែនាំសម្រាប់ម៉ាស៊ីននាពេល webhook នេះធ្វើដំណើរ (មានជម្រើស)',
    nameRequired: 'ត្រូវមានឈ្មោះ',
    create: 'បង្កើត',
    creating: 'កំពុងបង្កើត...',
    created: 'បានបង្កើត',
    copy: 'ចម្លង',
    deliverOptions: {
      log: 'កំណត់ចុច',
      email: 'អ៊ីមែល',
      github_comment: 'មតិយោបល់ GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `ការជាវ (${count})`,
    enabled: (name: string) => `បានបើក៖ "${name}"`,
    disabled: (name: string) => `បានបិទ៖ "${name}"`,
    deleteFailed: (name: string) => `ការលុប "${name}" បានបរាជ័យ`,
    toggleFailed: (name: string) => `ការធ្វើបច្ចុប្បន្នភាព "${name}" បានបរាជ័យ`,
    restartFailed: (detail: string) => `ការចាប់ផ្តើម Gateway ឡើងវិញបានបរាជ័យ ${detail}`,
    createFailed: (detail: string) => `ការបង្កើតបានបរាជ័យ: ${detail}`
  },
  profiles: {
    close: 'បិទម្រោះ',
    nameHint: 'អក្សរតូច ខ្ទង់ សញ្ញា និងសម្គាល់មុន។ ត្រូវចាប់ផ្ដើមដោយអក្សរ ឬខ្ទង់។',
    title: 'ម្រោះ',
    search: 'ស្វែងម្រោះ...',
    loading: 'កំពុងផ្ទុកម្រោះ...',
    newProfile: 'ម្រោះថ្មី',
    allProfiles: 'ម្រោះទាំងអស់',
    showAllProfiles: 'បង្ហាញម្រោះទាំងអស់',
    manageProfiles: 'គ្រប់គ្រងម្រោះ…',
    color: 'ពណ៌…',
    autoColor: 'ស្វិតចិត្ត',
    noProfiles: 'មិនទាន់មានម្រោះទេ។',
    selectPrompt: 'ជ្រើសរើសម្រោះដើម្បីមើលព័ត៌មានលម្អក្នុងវិធី។',
    refresh: 'ផ្ទុកម្រោះឡើងវិញ',
    refreshing: 'កំពុងផ្ទុកម្រោះឡើងវិញ',
    default: 'លំនាំដើម',
    env: 'បរិយោជន៍',
    defaultBadge: 'លំនាំដើម',
    rename: 'ប្តូរឈ្មោះ',
    renameMenu: 'ប្ដូរឈ្មោះ…',
    editSoul: 'កែសម្រួល SOUL.md…',
    copySetup: 'ចម្លងការដំឡើង',
    copying: 'កំពុងចម្លង...',
    modelLabel: 'ម៉ូដែល',
    skillsLabel: 'ជំនាញ',
    notSet: 'មិនបានកំណត់',
    soulDesc: 'ការណែនាំប្រព័ន្ធ និងទស្សន៍យានិរូបដែលបានបញ្ចូលក្នុងប្រវត្តិរូបនេះ។',
    soulOptional: '� optional',
    soulPlaceholderCloned: 'បានចម្លង',
    soulPlaceholderEmpty: 'ទទេ',
    unsavedChanges: 'ការផ្លាស់ប្ដូរមិនទាន់រក្សាទុក',
    loadingSoul: 'កំពុងផ្ទុក SOUL.md...',
    emptySoul: 'SOUL.md ទទេ — ចាប់ផ្ដើមសរសេរទស្សន៍យានិរូប...',
    saving: 'កំពុងរក្សាទុក...',
    saveSoul: 'រក្សាទុក SOUL.md',
    deleteTitle: 'លុបប្រវត្តិរូប?',
    deleteDescPrefix: 'វានឹងលុប',
    deleteDescMid: 'ហើយដកចេញ',
    deleteDescSuffix: 'ថត។ ស្ថាប័ននេះមិនអាចត្រឡប់វិញបាន។',
    soulSaved: 'បានរក្សាទុក SOUL.md',
    failedLoad: 'បរាជ័យក្នុងការផ្ទុកប្រវត្តិរូប',
    failedDelete: 'បរាជ័យក្នុងការលុបប្រវត្តិរូប',
    failedCopy: 'បរាជ័យក្នុងការចម្លងពាក្យការដំឡើង',
    failedLoadSoul: 'បរាជ័យក្នុងការផ្ទុក SOUL.md',
    failedSaveSoul: 'បរាជ័យក្នុងការរក្សាទុក SOUL.md',
    failedCreate: 'បរាជ័យក្នុងការបង្កើតប្រវត្តិរូប',
    failedRename: 'បរាជ័យក្នុងការប្តូរឈ្មោះប្រវត្តិរូប',
    deleting: 'កំពុងលុប...',
    createDesc: 'ប្រូហ្វហ្លីគឺជាបរិយាកាស OpenAmer ឯករាជ្យ៖ ការកំណត់ ជំនាញ និង SOUL.md បែបាស់ពីគ្នា។',
    nameLabel: 'ឈ្មោះ',
    cloneFrom: 'ចម្លងពី',
    cloneFromNone: 'គ្មាន (ទទេ)',
    cloneFromDesc: 'ចម្លងការកំណត់ ជំនាញ និង SOUL.md ពីប្រូហ្វហ្លីប្រភពដែលបានជ្រើសរើស។',
    cloneFromDefault: 'ចម្លងពីលំនាំដើម',
    cloneFromDefaultDesc: 'ចម្លងការកំណត់ ជំនាញ និង SOUL.md ពីប្រូហ្វហ្លីលំនាំដើមរបស់អ្នក។',
    nameRequired: 'ត្រូវមានឈ្មោះ។',
    creating: 'កំពុងបង្កើត...',
    createAction: 'បង្កើតប្រូហ្វហ្លី',
    renameTitle: 'ប្តូរឈ្មោះប្រូហ្វហ្លី',
    renameDescPrefix: 'ការប្តូរឈ្មោះធ្វើបច្ចុប្បន្នភាពលើថតឺទ្រីប្រូហ្វហ្លី និងស្ក្រីរបបស្លាក់ទាំងអស់នៅ',
    renameDescSuffix: '។',
    newNameLabel: 'ឈ្មោះថ្មី',
    renaming: 'កំពុងប្តូរឈ្មោះ...',
    created: 'បានបង្កើតប្រូហ្វហ្លី',
    renamed: 'បានប្តូរឈ្មោះប្រូហ្វហ្លី',
    deleted: 'បានលុបប្រូហ្វហ្លី',
    setupCopied: 'បានចម្លងពាក្យបញ្ជាកំណត់រួចរាល់',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `ប្តូរទៅ ${name}`,
    actionsFor: name => `សកម្មភាពសម្រាប់ ${name}`,
    colorFor: name => `ពណ៌សម្រាប់ ${name}`,
    setColor: color => `កំណត់ពណ៌ ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ការណែនាំប្រព័ន្ធ / បុគ្គលិកលក្ខណៈសម្រាប់ប្រវត្តិរូបនេះ។
ទុកឱ្យទទេ ដើម្បីរក្សាតម្លៃលំនាំដើមរបស់ ${mode}។`,
    invalidName: hint => `ឈ្មោះមិនត្រឹមត្រូវ។ ${hint}`
  },
  cron: {
    close: 'បិទ cron',
    title: 'ការងារកម្មដែលបានកំណត់',
    search: 'ស្វែងរកការងារកម្ម cron...',
    loading: 'កំពុងផ្ទុកការងារកម្ម cron...',
    states: {
      enabled: 'បានបើក',
      scheduled: 'បានកំណត់',
      running: 'កំពុងដំណើរ',
      paused: 'ផ្អាក',
      disabled: 'បានបង្ហាន',
      error: 'កំហុស',
      completed: 'បានបញ្ចប់'
    },
    deliveryLabels: {
      local: 'ដេស់ធ្យូនេះ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'អ៊ីមែល'
    },
    scheduleLabels: {
      daily: 'ប្រចាំថ្ងៃ',
      weekdays: 'ថ្ងៃចន្ទ–សុក្រ',
      weekly: 'ប្រចាំសប្តាហ៍',
      monthly: 'ប្រចាំខែ',
      hourly: 'រាល់ម៉ោង',
      'every-15-minutes': 'រាល់ 15 នាទី',
      custom: 'តាមតម្រូវ'
    },
    scheduleHints: {
      daily: 'រាល់ថ្ងៃម៉ោង 9:00 AM',
      weekdays: 'ថ្ងៃចន្ទ ដល់ថ្ងៃសុក្រ ម៉ោង 9:00 AM',
      weekly: 'រាល់ថ្ងៃចន្ទ ម៉ោង 9:00 AM',
      monthly: 'ថ្ងៃទីមួយនៃខែនីមួយៗ ម៉ោង 9:00 AM',
      hourly: 'នៅចុចនៃម៉ោងនីមួយៗ',
      'every-15-minutes': 'រាល់ 15 នាទី',
      custom: 'វាក្សា Cron ឬភាសាធម្មតា'
    },
    days: {
      '0': 'ថ្ងៃអាទិត្យ',
      '1': 'ថ្ងៃចន្ទ',
      '2': 'អង្គារ',
      '3': 'ពុក',
      '4': 'ព្រហស្បតិ៍',
      '5': 'សុក្រ',
      '6': 'សៅរ៍',
      '7': 'អាទិត្យ'
    },
    topOfHour: 'នៅចុន្លោមម៉ោងនីមួយៗ',
    newCron: 'កាល់គ្រុនថ្មី',
    emptyDescNew: 'កំណត់កាលវិភាគម្តងតាមកាល់គ្រុន។ OpenAmer នឹងដំណើរការវា ហើយផ្ដល់លទ្ធផលទៅដល់ទិសដៅដែលអ្នកជ្រើសរើស។',
    emptyDescSearch: 'សាកល្បងស្វែងងារទូទៅជាងនេះ។',
    emptyTitleNew: 'មិនទាន់មានការងារតាមកាលវិភាគទេ',
    emptyTitleSearch: 'មិនមានលទ្ធផលដែលត្រូវបាន',
    last: 'ចុងដែលមិនមែន៖',
    next: 'បន្ទាប់បំផុត៖',
    noRuns: 'មិនទាន់មានការដំណើរការទេ',
    manage: 'គ្រប់គ្រង',
    showRuns: 'បង្ហាញការដំណើរការ',
    hideRuns: 'លាក់ការដំណើរការ',
    runHistory: 'ប្រវត្តិការដំណើរការ',
    actionsTitle: 'សកម្មភាពការងារកាល់គ្រុន',
    resume: 'បន្តការងារក្រូន',
    pause: 'ផ្អាកការងារក្រូន',
    resumeTitle: 'បន្ត',
    pauseTitle: 'ផ្អាក',
    triggerNow: 'ធ្វើឱ្យឥឡូវនេះ',
    edit: 'កែសម្រួលការងារក្រូន',
    deleteTitle: 'លុបការងារក្រូន?',
    deleteDescPrefix: 'វានឹងលុប',
    deleteDescSuffix: 'ដោយអស់រ៉ាប់រាល់។ វានឹងឈប់ធ្វើការភ្លាមៗ។',
    deleting: 'កំពុងលុប...',
    resumed: 'ការងារក្រូនបានបន្តវិញ',
    paused: 'ការងារក្រូនត្រូវបានផ្អាក',
    triggered: 'ការងារក្រូនត្រូវបានធ្វើឱ្យ',
    deleted: 'ការងារក្រូនត្រូវបានលុប',
    created: 'ការងារក្រូនត្រូវបានបង្កើត',
    updated: 'ការងារក្រូនត្រូវបានធ្វើបច្ចុប្បន្នភាព',
    failedLoad: 'មិនបានចុះផ្ទាល់ការងារក្រូន',
    failedUpdate: 'មិនបានធ្វើបច្ចុប្បន្នភាពការងារក្រូន',
    failedTrigger: 'មិនបានធ្វើឱ្យការងារក្រូន',
    failedDelete: 'មិនបានលុបការងារក្រូន',
    failedSave: 'បរាជ័យរក្សាកាលវិភាគមិនបាន',
    editTitle: 'កែសម្រួលកាលវិភាគ',
    createTitle: 'កាលវិភាគថ្មី',
    editDesc: 'ធ្វើបច្ចុប្បន្នភាពកាលវិភាគ បញ្ជាស្នើ ឬគោលដៅការផ្ញើ។ ការផ្លាស់ប្តូរនឹងអនុវត្តនៅការដំណើរថ្មីបំផុត។',
    createDesc: 'កំណត់កាលវិភាគបញ្ជាស្នើដើម្បីដំណើរដោយស្វ័យប្រសេង។ ប្រើវាក្បឿង Cron ឬឃ្លាក់ធម្មតាដូច "រៀងរាល់ 15 នាទី"។',
    nameLabel: 'ឈ្មោះ',
    namePlaceholder: 'សេចក្តីពន្យល់ព្រឹក',
    promptLabel: 'បញ្ជាស្នើ',
    promptPlaceholder: 'សង្ខេបស្រី Slack ដែលមិនទាន់អាន ហើយផ្ញើអ៊ីមែលកំណត់ដំបូង 5 មកឱ្យខ្ញុំ...',
    frequencyLabel: 'ភាពប្រចាំការ',
    deliverLabel: 'ផ្ញើទៅ',
    deliverNeedsHomeChannel: 'កំណត់ឆ្នាំងគោកដំបូងសិន',
    modelLabel: 'ម៉ូដែល',
    modelDefault: 'លំនាំដើម (ម៉ូដែលកូលាល់)',
    customScheduleLabel: 'កាលវិភាគតាមតម្រូវ',
    customPlaceholder: '0 9 * * * ឬ ថ្ងៃធ្វើការម៉ោង 9',
    customHint: 'កាលវិភាគ Cron ឬឃ្លាក់ដូច "រៀងរាល់ម៉ោង" ឬ "ថ្ងៃធ្វើការម៉ោង 9"។',
    optional: 'ជម្រើស',
    promptRequired: 'ត្រូវមានបញ្ជាស្នើ។',
    promptScheduleRequired: 'ត្រូវមានបញ្ជាស្នើ និងកាលវិភាគ។',
    scheduleRequired: 'ត្រូវតែកំណត់កាលវិភាគ។',
    scriptOnlyEditHint: 'ជីវកម្មតែស្គ្រីបៗ (គ្មានការណែនាំ AI)។ លេខជីវកម្ម៖',
    saveChanges: 'រក្សាការផ្លាស់ប្តូរ',
    createAction: 'បង្កើត cron',
    tabs: {
      jobs: 'ជីវកម្ម',
      blueprints: 'គំរូ'
    },
    blueprints: {
      tab: 'គំរូ',
      startFrom: 'ចាប់ផ្តើមពី',
      custom: 'តាមតម្រូវ',
      subtitle: 'សាវកម្មត្រៀមរង',
      dialogDesc: 'បំពេញព័ត៌មានលម្អិត និងកំណត់កាលវិភាគ។',
      scheduleIt: 'កំណត់កាលវិភាគ',
      scheduling: 'កំពុងកំណត់កាលវិភាគ...',
      scheduled: 'គំរូត្រូវបានកំណត់កាលវិភាគ',
      loading: 'កំពុងផ្ទុកគំរូ...',
      failedLoad: 'បរាជ័យក្នុងការផ្ទុកគំរូ',
      emptyTitle: 'គ្មានគំរូទំនេរ',
      emptyDesc: 'មិនមានគំរូសាវកម្មទំនេរនៅលើ backend នេះទេ។'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ថ្ងៃទី ${value}`,
    everyDayAt: time => `រៀងរាល់ថ្ងៃនៅម៉ោង ${time}`,
    weekdaysAt: time => `ថ្ងៃធ្វើការនៅម៉ោង ${time}`,
    everyDayOfWeekAt: (day, time) => `រៀងរាល់ ${day} នៅម៉ោង ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ប្រចាំខែនៅថ្ងៃទី ${dayOfMonth} ម៉ោង ${time}`,
    everyHourAt: minute => `រៀងរាល់ម៉ោងនៅនាទី :${minute}`,
    actionsFor: title => `សកម្មភាពសម្រាប់ ${title}`,
    runOk: 'យល់ព្រម',
    runFailed: 'បរាជ័យ'
  },
  artifacts: {
    refreshing: 'កំពុងផ្ទុកផល្តិកឡើយវិញ',
    indexing: 'កំពុង� indexing ផល្តិកសម័យថ្មី',
    tabAll: 'ទាំងអស់',
    tabImages: 'រូបភាព',
    tabFiles: 'ឯកសារ',
    tabLinks: 'តំណ',
    noArtifactsTitle: 'រកមិនឃើញផល្តិកទេ',
    noArtifactsDesc: 'រូបភាពបង្កើត និងលទ្ធផលឯកសារនឹងបង្ហាញនៅទីនេះ ពេលសម័យបង្កើតព្រះណាង។',
    failedLoad: 'ផល្តិកបរាជ័យមិនបាន',
    openFailed: 'បើកមិនបាន',
    itemsImage: 'រូបភាព',
    itemsLink: 'តំណ',
    itemsFile: 'ឯកសារ',
    itemsGeneric: 'ធាតុ',
    zero: '០',
    colTitleLink: 'ចំណងជើងតំណ',
    colTitleFile: 'ឈ្មោះ',
    colTitleDefault: 'ចំណងជើង / ឈ្មោះ',
    colLocationLink: 'អាសយដ្ឋាន',
    colLocationFile: 'ផ្លែទ្រី',
    search: 'ស្វែងរកសម្ភាធំ...',
    refresh: 'ផ្ទុកសម្ភាធំឡើងវិញ',
    colLocationDefault: 'ទីតាំង',
    colSession: 'សម័យ',
    kindImage: 'រូបភាព',
    kindFile: 'ឯកសារ',
    kindLink: 'តំណ',
    chat: 'ជម្រាបសន្តន៍',
    copyUrl: 'ចម្លង URL',
    copyPath: 'ចម្លងផ្លូវ',
    rangeOf: (start, end, total) => `${start}-${end} នៃ ${total}`,
    goToPage: (itemLabel, page) => `ទៅកាន់ ${itemLabel} ទំព័រ ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'សម័យថ្មី',
      skills: 'សមត្រភាព',
      messaging: 'ការផ្ញើសារ',
      artifacts: 'សម្ភាសន៍បង្កើត'
    },
    searchAria: 'ស្វែងរកសម័យ',
    searchPlaceholder: 'ស្វែងរកសម័យ…',
    clearSearch: 'សម្អាតការស្វែងរក',
    results: 'លទ្ធផល',
    pinned: 'បានកទៅ',
    sessions: 'សម័យទាំងអស់',
    cronJobs: 'ការងារ Cron',
    groupAriaGrouped: 'បង្ហាញសម័យជាបញ្ជីតែមួយ',
    groupAriaUngrouped: 'ដក្រុមសម័យតាមកន្លែងធ្វើការ',
    showProjects: 'បង្ហាញគម្រោង',
    showSessions: 'បង្ហាញសម័យ',
    groupTitleGrouped: 'ដកការដក្រុមសម័យ',
    groupTitleUngrouped: 'ដកឡើងតាមកន្លែងធ្វើការ',
    allPinned: 'ទាំងអស់នៅទីនេះត្រូវបានកំណត់។ ដកកំណត់ជម្រាបដើម្បីបង្ហាញវាក្នុងការថ្មីៗ។',
    shiftClickHint: 'ចុច Shift លើជម្រាបដើម្បីកំណត់',
    noWorkspace: 'គ្មានកន្លែងធ្វើការ',
    noProject: 'គ្មានគម្រោង',
    projectEmpty: 'គ្មានសម័យទេ',
    noSessions: 'គ្មានសម័យទេ',
    projects: {
      sectionLabel: 'គម្រោង',
      newButton: 'គម្រោងថ្មី',
      createTitle: 'គម្រោងថ្មី',
      createDesc: 'ដាក់ឈ្មោះកន្លែងធ្វើការ និងបន្ថែមថតមួយ ឬច្រើន។',
      renameTitle: 'ប្ដូរឈ្មោះគម្រោង',
      addFolderTitle: 'បន្ថែមថត',
      namePlaceholder: 'ឧ. ស្កុងក្រុងវីរ',
      foldersLabel: 'ថត',
      ideaLabel: 'គំនិត',
      ideaPlaceholder: 'គម្រោះគម្រោះអំពីមូលនេះគឺអ្វី? (បានរក្សាទុកក្នុង IDEA.md)',
      ideaGenerate: 'បង្កើតគំនិត',
      ideaGenerating: 'កំពុងបង្កើត…',
      ideaShuffle: 'ច្រុះគំរូស',
      noFolders: 'មិនទាន់មានថតបន្ទាន់ឡើយទេ។',
      addFolder: 'បន្ថែមថត',
      primaryBadge: 'សមាជាធដ្ឋាន',
      removeFolder: 'ដកចេញ',
      create: 'បង្កើត',
      menu: 'សកម្មភាពគម្រោះ',
      menuRename: 'ប្ដូរឈ្មោះ',
      menuAppearance: 'រូបរាង',
      noColor: 'គ្មានពណ៌',
      menuAddFolder: 'បន្ថែមថត',
      menuSetActive: 'កំណត់ជាសកម្ម',
      menuDelete: 'លុប',
      reveal: 'បង្ហាញក្នុងថត',
      copyPath: 'ចម្លងផ្លូវ',
      removeFromSidebar: 'លាក់ពីរបាតដែល',
      createFailed: 'មិនអាចបង្កើតគម្រោះបានទេ',
      staleBackend:
        'ធ្វើបច្ចុប្បន្នភាព backend នៃ OpenAmer ដើម្បីបង្កើតគម្រោះ — backend របស់អ្នកមានចម្ណុចជាង desktop app នេះ (ការកំណត់ → ការបច្ចុប្បន្នភាព → Backend)',
      deleteConfirm: 'វានឹងយកគម្រោះដែលបានរក្សាទុកចេញពី OpenAmer។ ឯកសារ ឃ្លាំង git និង worktree នៅស្ថានាពេលដែរ។',
      startWork: 'worktree ថ្មី',
      newWorktreeTitle: 'worktree ថ្មី',
      newWorktreeDesc: 'ដាក់ឈ្មោះសាខាសម្រាប់ worktree នេះ។',
      branchPlaceholder: 'ឧ. my-feature',
      baseBranchPlaceholder: 'ស្វែងរកសាខា…',
      baseBranchNone: 'រកមិនឃើញសាខាទេ',
      startWorkFailed: 'មិនអាចបង្កើត worktree បានទេ',
      convertBranch: 'បង្កើតសាខា…',
      convertBranchTitle: 'បង្កើតសាខា',
      convertBranchDesc: 'បើកសាខាដែលបាន checkout ឬបង្កើត worktree សម្រាប់សាខាទំនោរ។',
      convertBranchPlaceholder: 'ស្វែងរកសាខា…',
      convertBranchInstead: 'បង្កើតសាខាដែលមានស្រាប់',
      branchOpenExisting: 'បើក',
      branchSwitchHome: 'ប្តូរទៅទំព័រដើម',
      branchCreateWorktree: 'worktree ថ្មី',
      branchesLoading: 'កំពុងផ្ទុកសាខា…',
      noBranches: 'រកមិនឃើញសាខាទេ',
      removeWorktree: 'ដកចេញ worktree',
      removeWorktreeFailed: 'មិនអាចដកចេញដំណើរការបាន (មានការផ្លាស់ប្តូរមិនបានរក្សាក្នុងនោះ?)',
      removeWorktreeConfirm: 'ដកចេញវាពី git (លុបផ្ទាំងដំណើរការ; សាខានៅតែ) ឬលាក់ផ្ទាំងខាងស៊ីឌារ ហើយទុកដំណើរការនៅលើថានំ',
      removeWorktreeDirty:
        'ដំណើរការនេះមានការផ្លាស់ប្តូរមិនបានរក្សាក្នុង។ ដកចេញដោយបង្ខំ (បោះចោលការផ្លាស់ប្តូរទាំងនោះ) ឬលាក់ផ្ទាំងខាងស៊ីឌារ ហើយទុកវានៅលើថានំ',
      forceRemove: 'ដកចេញដោយបង្ខំ',
      back: 'គម្រោះទាំងអស់',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `បើក ${label}`,
      reorder: label => `រៀបលំដាប់ ${label} ឡើងវិញ`,
      toggle: label => `បង្ហាញឬលាក់សម័យ ${label}`
    },
    loading: 'កំពុងផ្ទុក…',
    loadMore: 'ផ្ទុកបន្ថែម',
    row: {
      pin: 'ម្លាប់ចូល',
      unpin: 'ដកម្លាប់ចូល',
      copyId: 'ចម្លង ID',
      export: 'នាំចេញ',
      branchFrom: 'សាខា',
      rename: 'ប្តូរឈ្មោះ',
      archive: 'បរិក្សាទុក',
      newWindow: 'ផ្ទាំងថ្មី',
      hideTabBar: 'លាក់របាតផ្ទាំង',
      openInNewTab: 'បើកក្នុងផ្ទាំងថ្មី',
      openInSplit: 'បើកក្នុងការបែងចែក',
      copyIdFailed: 'មិនអាចចម្លង ID វគ្រាសបាន',
      sessionActions: 'សកម្មភាពវគ្រាស',
      sessionRunning: 'សម័យកំពុងបានដំណើរការ',
      needsInput: 'ត្រូវការទូទាត់ពីអ្នក',
      waitingForAnswer: 'កំពុងរង់ចាំចម្លើយរបស់អ្នក',
      finishedUnread: 'បានបញ្ចប់ — មិនទាន់អាន',
      backgroundRunning: 'កិច្ចការផ្ទៃក្នុងកំពុងដំណើរការ',
      renamed: 'បានប្ដូរឈ្មោះ',
      renameFailed: 'ការប្ដូរឈ្មោះបរាជ័យ',
      renameTitle: 'ប្ដូរឈ្មោះសម័យ',
      renameDesc: 'ផ្តល់ចំណងជើងដ៏ងាយយល់ដល់ជួលនេះ។ ទុកឱ្យទទេ ដើម្បីសម្អាត។',
      untitledPlaceholder: 'សម័យគ្មានចំណងជើង',
      ageNow: 'ឥឡូវនេះ',
      ageDay: 'ដង់',
      ageHour: 'ម៉ោង',
      ageMin: 'នាទី',
      actionsFor: title => `សកម្មភាពសម្រាប់ ${title}`,
      handoffOrigin: platform => `បានផ្ទេរពី ${platform}`,
      ownedByProfile: profile => `កម្រងព័ត៌មាន៖ ${profile}`,
      untitledChat: id => `ជជែក ${id}`
    },
    dateDivider: {
      today: 'នៅមុននេះថ្ងៃនេះ',
      yesterday: 'ម្សិលមិញ',
      thisWeek: 'នៅមុនសប្តាហ៍នេះ',
      lastWeek: 'សប្តាហ៍មុន',
      thisMonth: 'នៅមុនខែនេះ'
    },
    noMatch: query => `គ្មានសម័យណាត្រូវនឹង “${query}” ទេ។`,
    newSessionIn: label => `សម័យថ្មីក្នុង ${label}`,
    showMoreIn: (count, label) => `បង្ហាញ ${count} បន្ថែមក្នុង ${label}`,
    loadCount: step => `ផ្ទុក ${step} បន្ថែម`
  },
  composer: {
    message: 'សារ',
    placeholderStarting: 'ចាប់ផ្ដើម OpenAmer...',
    placeholderReconnecting: 'កំពុងភ្ជាស្តាត់មកទៅ OpenAmer…',
    placeholderFollowUp: 'ផ្ញើសារបន្ត',
    startVoice: 'ចាប់ផ្ដើមសន្ទនាជាសំឡេង',
    queueMessage: 'បញ្ជូនសារក្រោយ',
    steer: 'ណែនាំដំណើរបច្ចុប្បន្ន',
    stop: 'ឈប់',
    send: 'ផ្ញើ',
    speaking: 'កំពុងនិយាយ',
    transcribing: 'កំពុងចម្លងអក្សរ',
    thinking: 'កំពុងគិត',
    muted: 'សំឡេងបានបិទ',
    listening: 'កំពុងស្តាប់',
    muteMic: 'បិទម៉ែតស្តាប់ភ្នែក',
    unmuteMic: 'បើកម៉ែតស្តាប់ភ្នែក',
    stopListening: 'ឈប់ស្តាប់ និងផ្ញើ',
    stopShort: 'ឈប់',
    endConversation: 'បញ្ចប់សន្ទនាជាសំឡេង',
    endShort: 'បញ្ចប់',
    stopDictation: 'ឈប់កំណត់ពាក្យ',
    transcribingDictation: 'កំពុងកត់ត្រាតាមការបញ្ជាទំនង',
    voiceDictation: 'ការបញ្ជាទំនងដោយសំឡេង',
    speakReplies: 'អានចម្លើយឱ្យចាស់',
    stopSpeakingReplies: 'ឈប់អានចម្លើយឱ្យចាស់',
    lookupLoading: 'កំពុងស្វែង…',
    lookupNoMatches: 'គ្មានចម្លើយណាស់។',
    lookupTry: 'សាកល្បង',
    lookupOr: 'ឬ',
    commonCommands: 'ពាក្យបញ្ជាទូទៅ',
    hotkeys: 'គ្រឿងកាត់',
    helpFooter: 'បើកផ្ទាំងពេញ · backspace បិទ',
    commandDescs: {
      '/help': 'បញ្ជីពាក្យបញ្ជា + គ្រឿងកាត់ទាំងអស់',
      '/clear': 'ចាប់ផ្ដើមសម័យថ្មី',
      '/resume': 'បន្តសម័យមុន',
      '/details': 'គ្រប់គ្រងកម្រិតលម្អិតសរសេរ',
      '/copy': 'ចម្លងការជ្រើសរើស ឬសារជម្រាបចុង្រៀមចុងសិក្សា',
      '/quit': 'ចាកចេញពី OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'ឯកសារយោង ថត់ ថត់ដាក់ និង git',
      'composer.slash': 'ផ្ទាំងពាក្យបញ្ជាមានស្រែក',
      'composer.help': 'ជំនួយរហូសនេះ (delete ដើម្បីបិទ)',
      'composer.sendNewline': 'ផ្ញើ · Shift+Enter សម្រាប់បន្ទាត់ថ្មី',
      'composer.sendQueued': 'ផ្ញើវាល្បងក្នុងកាត់ជាក់បន្ទាត់ក្រោយ',
      'keybinds.openPanel': 'ផ្លូវកាត់គ្រប់ម៉ឺឌាត',
      'composer.cancel': 'បិទផ្ទាំងលើ · បោះបង់ការដំណើរការ',
      'composer.history': 'ប្ដូរផ្ទាំងលើ / ប្រវត្តិឡើងវិញ'
    },
    attachUrlTitle: 'ភ្ជាប់ URL',
    attachUrlDesc: '`OpenAmer` នឹងផ្អែកទំព័រ ហើយរួមបញ្ចូលវាជាប្រយ័ត្នសម្រាប់វាល្បងនេះ។',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'រួមបញ្ចូល URL ទាំងអស់ ឧទាហរណ៍៖',
    attach: 'ភ្ជាប់',
    attachmentOnly: 'វាល្បងមានឯកឧទាហរណ៍ភ្ជាប់តែប៉ុណ្ណោះ',
    emptyTurn: 'វាល្បងទទេ',
    editingInComposer: 'កំពុងកែសម្រួលក្នុងកម្មវិធីចម្ពោក',
    editingQueuedInComposer: 'កំពុងកែសម្រួលវាល្បងក្នុងកាត់ជាក់ក្នុងកម្មវិធីចម្ពោក',
    queueEdit: 'កែសម្រួល',
    queueSendNext: 'បន្ទាត់ក្រោយ',
    queueSend: 'ផ្ញើ',
    queueDelete: 'លុប',
    queueResume: 'បន្ត',
    queueResumeTip: 'បានផ្អាកដោយការឈប់ — បន្តផ្ញើវាល្បងក្នុងកាត់ជាក់',
    queueStuckTitle: 'សារក្នុងការជាន់មិនបានផ្ញើ',
    queueStuckBody:
      'ជួនដែលបាននៅក្នុងការជាន់បានបរាជ័យក្នុងការផ្ញើម្តងហើយ។ វានៅតែក្នុងការជាន់ — សូមព្យាយាមផ្ញើវាម្តងទៀត។',
    previewUnavailable: 'មិនអាចមើលជាមុនបាន',
    dictating: 'កំពុងបញ្ចេញពាក្យ',
    preparingAudio: 'កំពុងរៀបចំសំឡេង',
    speakingResponse: 'កំពុងនិយាយ',
    readingAloud: 'កំពុងអានខ្លាំង',
    themeSuggestions: 'ការណែនាំប្រភេទស្រុកសម្រាប់កុំព្យាទ័រ',
    noMatchingThemes: 'មិនមានប្រភេទស្រុកដែលត្រូវគ្រ។',
    themeTryPre: 'សូមសន្និដ្ឋាន',
    themeTryPost: '.',
    attachLabel: 'ភ្ជាប់',
    files: 'ឯកសារ…',
    folder: 'ថត…',
    images: 'រូបភាព…',
    pasteImage: 'បិទភ្ជាប់រូបភាព',
    promptSnippets: 'អំណិតពាក្យណែនាំ…',
    tipPre: 'គន្លឹះ៖ វាយ',
    tipPost: 'ដើម្បីយោងលើឯកសារនៅក្នុងអត្ថបទ។',
    snippetsTitle: 'ប្រភពពាក្យណែនាំ',
    snippetsDesc: 'ជ្រើសរើសពាក្យណែនាំដែលបានផ្តល់ជាដើម្បីដាក់ក្នុងកន្លែងសរសេរ',
    dropFiles: 'ព្យាក់ឯកសារដើម្បីភ្ជាស្មែក',
    dropSession: 'ព្យាក់ដើម្បីភ្ជាស្មែកនេះ',
    snippets: {
      codeReview: {
        label: 'ការពិនិត្យកូដ',
        description:
          'សវ្ដាក់ការផ្លាស់ប្ដូរបច្ចុប្បន្នសម្រាប់ការថយក្រោយ ករណីពិសោធន៍ដែលបានទុកចោល និងការសាកល្បងដែលបានខ្សោយ',
        text: 'សូមពិនិត្យវាសម្រាប់កំហុស ការថយក្រោយ និងការសាកល្បងដែលបានខ្សោយ'
      },
      implementationPlan: {
        label: 'ផែនការអនុវត្តកម្ម',
        description: 'គ្រោះផ្លូវអនុវត្តកម្មមុនពេលកែកូដ ដើម្បីឱ្យការផ្លាស់ប្ដូរនៅត្រឹមតែច្បាញ់',
        text: 'សូមគ្រោះផែនការអនុវត្តកម្មសង្ខេបមុនពេលកែកូដ'
      },
      explainThis: {
        label: 'ពន្យល់វា',
        description: 'ពន្យល់ពីរបៀបការដំណើរការកូដដែលបានជ្រើសរើស និងផ្តាស់ទៅឯកសារគ្រឿង',
        text: 'សូមពន្យល់ពីរបៀបការដំណើរការនេះ និងចង់ឱ្យខ្ញុំចូលមើលឯកសារគ្រឿង'
      }
    },
    wakingProfile: profile => `កំពុងបើក ${profile}…`,
    newSessionPlaceholders: [
      'យើងកំពុងកសាងអ្វី?',
      'ផ្តល់ភារកិច្ចដល់ OpenAmer',
      'អ្វីដែលអ្នកកំពុងគិត?',
      'ពិពណ៌នាអ្វីដែលអ្នកត្រូវការ',
      'យើងគួរតែដោះស្រាយអ្វី?',
      'សួរអ្វីៗ',
      'ចាប់ផ្តើមជាមួយគោលបំណង'
    ],
    followUpPlaceholders: [
      'ផ្ញើការតាមដាន',
      'បន្ថែមបរិបទបន្ថែម',
      'កែលម្អសំណើ',
      'អ្វីទៅបន្ទាប់?',
      'បន្តវា',
      'បង្កើនវាបន្ថែម',
      'កែសម្រួលឬបន្ត'
    ],
    queued: count => `${count} ក្នុងជួរ`,
    queuedPaused: count => `${count} ក្នុងជួរ — ផ្អាក`,
    attachments: count => `${count} ឯកសារភ្ជាប់${count === 1 ? '' : 's'}`,
    previewLabel: label => `មើលជាមុន ${label}`,
    couldNotPreview: label => `មិនអាចមើលជាមុន ${label} បាន`,
    removeAttachment: label => `លុប ${label}`,
    url: 'អាសយដ្ឋាន…',
    promptLab: {
      title: 'មន្ទីរពិសោធន៍ព្រីម',
      description: 'ស្វែងរក រកមើលតាមប្រធានបទ ឬរក្សាទុកព្រីមផ្ទាល់ខ្លួនរបស់អ្នក។',
      searchPlaceholder: 'ស្វែងរកព្រីម',
      saved: 'ព្រីមដែលបានរក្សាទុក',
      savedEmpty: 'មិនទាន់មានព្រីមដែលបានរក្សាទុក',
      topicsTitle: 'ប្រធានបទ',
      showLess: 'បង្ហាញតិច',
      showMore: 'បង្ហាញច្រើន',
      filterAll: 'ទាំងអស់',
      filterCore: 'OpenAmer',
      filterOwn: 'របស់ខ្ញុំ',
      empty: 'គ្មានព្រីមដែលត្រូវគ្នា',
      emptyHint: 'ជ្រើសរើសប្រធានបទផ្សេង ឬសម្អាតការស្វែងរក។',
      newPrompt: 'ព្រីមថ្មី',
      newPromptTitle: 'ចំណងជើង',
      newPromptBody: 'អត្ថបទព្រីមជាមួយ [កន្លែងជំនួស]',
      savePrompt: 'រក្សាទុកព្រីម',
      cancelPrompt: 'បោះបង់',
      bookmark: 'ដាក់ចំណាំព្រីម',
      unsavePrompt: 'ដកចំណាំ',
      removePrompt: 'លុបព្រីម',
      suggestedByCore: 'បានស្នើដោយ OpenAmer',
      createdByYou: 'បង្កើតដោយអ្នក',
      insertHint: 'លើព្រីម បញ្ចូលវាទៅក្នុងប្រអប់សរសេរ',
      topics: {
        analyze: 'វិភាគ',
        ask: 'សួរ',
        assist: 'ជួយ',
        followUp: 'តាមដាន',
        code: 'កូដ',
        create: 'បង្កើត',
        edit: 'កែសម្រួល',
        learn: 'សិក្សា',
        optimize: 'បង្កើនប្រសិទ្ធភាព',
        personalize: 'កំណត់ផ្ទាល់ខ្លួន',
        prepare: 'រៀបចំ',
        troubleshoot: 'ដោះស្រាយបញ្ហា'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'ប្រៀបធៀបការវិភាគដែលជួយដោយ AI ជាមួយនឹងការវិភាគដោយដៃសម្រាប់ [គោលបំណង]៖ ចំណុចខ្លាំង, ចំណុចខ្វះខាត និងវិធីសាស្ត្រមួយណាដែលឈ្នះសម្រាប់ករណីនីមួយៗ។',
          title: 'ប្រៀបធៀប AI ជាមួយនឹងការវិភាគដោយដៃ'
        },
        'compare-options': {
          body: 'រាយបញ្ជីគុណសម្បត្តិ និងគុណវិបត្តិនៃ [ជម្រើស A] និង [ជម្រើស B] សម្រាប់ [គម្រោង] ធៀបនឹងលក្ខណៈវិនិច្ឆ័យដូចគ្នា រួចណែនាំជម្រើសមួយជាមួយនឹងហេតុផល។',
          title: 'ថ្លឹងជម្រើស A និង B'
        },
        'compare-history': {
          body: 'ប្រៀបធៀបពីរបៀបដែល [គម្រោង ឬវិធីសាស្ត្រ] ដំណើរការក្នុងអំឡុងពេល [ចន្លោះពេល] និងដកស្រង់មេរៀនដែលនៅតែអាចយកមកប្រើប្រាស់បាន។',
          title: 'ប្រៀបធៀបលទ្ធផលកន្លងមក'
        },
        'summarize-differences': {
          body: 'សង្ខេបភាពខុសគ្នាគន្លឹះរវាង [ឧបករណ៍ 1] និង [ឧបករណ៍ 2] សម្រាប់ [ករណីប្រើប្រាស់] ក្នុងតារាង៖ សមត្ថភាព, តម្លៃ, ការខិតខំប្រឹងប្រែង, ហានិភ័យ។',
          title: 'សង្ខេបភាពខុសគ្នានៃឧបករណ៍'
        },
        'root-cause': {
          body: 'វិភាគ [រោគសញ្ញា] និងបែងចែកមូលហេតុចម្បងចេញពីផលប៉ះពាល់បន្ទាប់បន្សំ។ សម្រាប់សម្មតិកម្មនីមួយៗ ចូរប្រាប់ពីការត្រួតពិនិត្យដែលនឹងបញ្ជាក់ថាវាខុស។',
          title: 'បែងចែកមូលហេតុចេញពីរោគសញ្ញា'
        },
        'measure-claim': {
          body: 'ការអះអាងរបស់ខ្ញុំគឺ [ការអះអាង]។ កំណត់ការវាស់វែងច្បាស់លាស់ដែលនឹងបញ្ជាក់ថាវាត្រូវ ឬខុស រួចដំណើរការវា និងរាយការណ៍លេខលទ្ធផល។',
          title: 'បំប្លែងការអះអាងទៅជាការវាស់វែង'
        },
        'clarify-scope': {
          body: 'មុនពេលអ្នកអនុវត្ត [ភារកិច្ច] ចូរសួរខ្ញុំនូវសំណួរចំនួនប្រាំ ដែលចម្លើយនឹងផ្លាស់ប្តូរការរចនាបំផុត។',
          title: 'បញ្ជាក់ឱ្យច្បាស់មុនពេលបង្កើត'
        },
        'challenge-assumptions': {
          body: 'រាយបញ្ជីរាល់សម្មតិកម្មដែលផែនការនេះធ្វើឡើងអំពី [ផ្នែក]។ កំណត់ថាចំណុចណាដែលត្រូវបានផ្ទៀងផ្ទាត់ និងចំណុចណាដែលគ្រាន់តែជាការស្មាន។',
          title: 'បង្ហាញសម្មតិកម្មដែលលាក់កំបាំង'
        },
        'whats-missing': {
          body: 'តើមានអ្វីបាត់នៅទីនេះដើម្បីហៅថា [គោលដៅ] ត្រូវបានបញ្ចប់? បែងចែកចន្លោះប្រហោងនៃភស្តុតាង, ការធ្វើតេស្ត, ឯកសារ និងការគ្រប់គ្រងកំហុសឱ្យដាច់ពីគ្នា។',
          title: 'តើមានអ្វីដែលនៅតែបាត់'
        },
        'decision-record': {
          body: 'សរសេរកំណត់ត្រាសម្រេចចិត្តខ្លីមួយសម្រាប់ [ការសម្រេចចិត្ត]៖ បរិបទ, ជម្រើសដែលបានពិចារណា, ការជ្រើសរើស, ផលវិបាក និងអ្វីដែលនឹងធ្វើឱ្យការសម្រេចចិត្តនេះត្រូវប្តូរវិញ។',
          title: 'សរសេរកំណត់ត្រាសម្រេចចិត្ត'
        },
        'second-opinion': {
          body: 'ដើរតួជាអ្នកត្រួតពិនិត្យដែលសង្ស័យលើ [ផែនការ ឬកូដ]។ តើអ្នកគិតថាវាជួបបញ្ហានៅត្រង់ណាដំបូងគេ ហើយតើវិធីការពារដែលថោកបំផុតសម្រាប់បញ្ហានោះគឺជាអ្វី?',
          title: 'សុំមតិយោបល់ទីពីរ'
        },
        'plan-my-day': {
          body: 'តម្រៀបការងារដែលនៅសេសសល់ក្នុងគម្រោងនេះតាមឥទ្ធិពល និងជ្រើសរើសបីយ៉ាងដែលខ្ញុំគួរធ្វើនៅថ្ងៃនេះ ជាមួយនឹងហេតុផលសម្រាប់ចំណុចនីមួយៗ។',
          title: 'រៀបចំផែនការថ្ងៃរបស់ខ្ញុំ'
        },
        'summarize-thread': {
          body: 'សង្ខេបការសន្ទនានេះ៖ ការសម្រេចចិត្តដែលបានធ្វើ, សំណួរដែលនៅសេសសល់ និងអ្វីដែលនឹងកើតឡើងបន្ទាប់។ រក្សាវាឱ្យតិចជាង ១៥០ ពាក្យ។',
          title: 'សង្ខេបខ្សែសន្ទនានេះ'
        },
        'draft-reply': {
          body: 'ព្រាងការឆ្លើយតបទៅ [សារ] តាមបែបសំឡេងរបស់ខ្ញុំ៖ ខ្លី, ផ្អែកលើការពិត, គ្មានពាក្យឥតប្រយោជន៍។ ប្រាប់ពីអ្វីមួយដែលខ្ញុំនៅតែត្រូវការពីពួកគេ។',
          title: 'ព្រាងការឆ្លើយតប'
        },
        checklist: {
          body: 'បំប្លែង [គោលដៅ] ទៅជាបញ្ជីត្រួតពិនិត្យដែលមានលំដាប់លំដោយ ជាមួយនឹងជំហានផ្ទៀងផ្ទាត់សម្រាប់ធាតុនីមួយៗ ដើម្បីកុំឱ្យមានអ្វីត្រូវបានកត់សម្គាល់ថាបញ្ចប់ដោយគ្មានភស្តុតាង។',
          title: 'បំប្លែងនេះទៅជាបញ្ជីត្រួតពិនិត្យ'
        },
        'meeting-notes': {
          body: 'បំប្លែងកំណត់ត្រាទាំងនេះទៅជាធាតុសកម្មភាព ជាមួយនឹងអ្នកទទួលខុសត្រូវ និងជំហានបន្ទាប់ រួចរាយបញ្ជីអ្វីដែលនៅមិនទាន់សម្រេចចិត្ត។',
          title: 'បំប្លែងកំណត់ត្រាទៅជាសកម្មភាព'
        },
        'resume-work': {
          body: 'អានស្ថានភាពបច្ចុប្បន្ននៃគម្រោងនេះ ហើយប្រាប់ខ្ញុំឱ្យច្បាស់ថា យើងបានឈប់ត្រង់ណា, អ្វីដែលត្រូវបានផ្ទៀងផ្ទាត់ និងជំហានបន្ទាប់តែមួយគត់។',
          title: 'បន្តពីកន្លែងដែលយើងបានឈប់'
        },
        'find-open-todos': {
          body: 'ស្វែងរក TODO, FIXME និងផ្លូវកូដដែលមិនទាន់បញ្ចប់ក្នុងគម្រោងនេះ រួចតម្រៀបវាទៅតាមហានិភ័យប្រសិនបើទុកចោល។',
          title: 'ស្វែងរកចំណុចដែលមិនទាន់បញ្ចប់'
        },
        'recap-session': {
          body: 'សង្ខេបវគ្គចុងក្រោយលើ [ប្រធានបទ]៖ អ្វីដែលបានផ្លាស់ប្តូរក្នុង disk, អ្វីដែលគ្រាន់តែជាការអះអាង និងអ្វីដែលនៅតែត្រូវការភស្តុតាង។',
          title: 'សង្ខេបវគ្គចុងក្រោយ'
        },
        'catch-up-changes': {
          body: 'បង្ហាញខ្ញុំនូវអ្វីដែលបានផ្លាស់ប្តូរក្នុង repo នេះចាប់តាំងពី [កាលបរិច្ឆេទ ឬ commit] និងបែងចែកការផ្លាស់ប្តូរឥរិយាបថចេញពីការកែសម្រួលរចនាសម្ព័ន្ធ (refactors) និងការរៀបចំទម្រង់ (formatting)។',
          title: 'តាមដានការផ្លាស់ប្តូរ'
        },
        'restore-context': {
          body: 'បង្កើតបរិបទរបស់ខ្ញុំឡើងវិញសម្រាប់ [ភារកិច្ច] ពី repo និងកំណត់ត្រា៖ តើវាធ្វើអ្វី, របៀបដែលវាត្រូវបានធ្វើតេស្ត និងកន្លែងដែលវាច្រើនតែមានបញ្ហា។',
          title: 'ស្តារបរិបទរបស់ខ្ញុំ'
        },
        'code-review': {
          body: 'ត្រួតពិនិត្យការផ្លាស់ប្តូរបច្ចុប្បន្នសម្រាប់ regression, ករណីពិសេសដែលត្រូវបានបោះបង់ និងការធ្វើតេស្តដែលបាត់។ រាយការណ៍ការរកឃើញតាមកម្រិតធ្ងន់ធ្ងរ ជាមួយនឹងឯកសារ និងជួរដេក។',
          title: 'ត្រួតពិនិត្យកូដ'
        },
        'implementation-plan': {
          body: 'សរសេរផែនការអនុវត្តខ្លីមួយមុនពេលប៉ះកូដ៖ ឯកសារ, លំដាប់នៃការផ្លាស់ប្តូរ, ហានិភ័យ និងរបៀបដែលជំហាននីមួយៗត្រូវបានផ្ទៀងផ្ទាត់។',
          title: 'ផែនការអនុវត្ត'
        },
        'explain-this': {
          body: 'ពន្យល់ពីរបៀបដែលវាដំណើរការ និងបង្ហាញខ្ញុំនូវឯកសារគន្លឹះ៖ ចំណុចចាប់ផ្តើម, លំហូរទិន្នន័យ និងផ្នែកដែលមិនសូវច្បាស់។',
          title: 'ពន្យល់កូដនេះ'
        },
        'write-tests': {
          body: 'សរសេរ\u200B ការធ្វើតេស្តដែលខ្វះ, រួមមានមួយដែលបរាជ័យមុនជួសជុល។ រត់ហើយបង្ហាញលទ្ធផល។',
          title: 'សរសេរ\u200B ការធ្វើតេស្តខ្វះ'
        },
        'find-bug': {
          body: 'ស្វែងរកហេតុផលនៃ [symptom]។ បង្កើតសំណើមួយៗ, បញ្ជាក់ឬបដិសេធដោយវាស់, បន្ទាប់មកប្តូរកូដ។',
          title: 'ស្វែងរកកំហុស'
        },
        'tighten-diff': {
          body: 'កាត់បន្ថយការផ្លាស់ប្តូរនេះទៅកំណែតូចបំផុតដែលដោះស្រាយបញ្ហា។ បញ្ជីអ្វីដែលអ្នកនឹងលុប និងហេតុផល។',
          title: 'រក្សាកំណែតូច'
        },
        'scaffold-feature': {
          body: 'រៀបចំ [feature] ពីចុងដល់ចុង: ម៉ូដែលទិន្នន័យ, ចំណុចចូល, តេស្ត និងឯកសារ។ ឈ្មោះឯកសារ\u200Bទាំងអស់ដែលអ្នកបង្កើត។',
          title: 'រៀបចំមុខងារ'
        },
        'write-readme': {
          body: 'សរសេរ README សម្រាប់គម្រោងនេះ: អ្វីដែលវាធ្វើ, របៀបដំណើរការ, របៀបបញ្ជាក់ថាអាចដំណើរការ, និងកំណត់ដែនដែលបានដឹង។',
          title: 'សរសេរ README'
        },
        'api-endpoint': {
          body: 'បន្ថែមចំណុចចុងសម្រាប់ [resource]: ផ្លូវ, ការត្រួតពិនិត្យ, ករណីកំហុស និងតេស្តមួយសម្រាប់ករណី។ តាមរយៈលំនាំដែលមាន។',
          title: 'បន្ថែមចំណុចចុង'
        },
        'ui-component': {
          body: 'សាងសង់ [component] ជាមួយឧបករណ៍មានស្រាប់: ស្ថានភាពសម្រាប់ផ្ទុក, ទទេ, កំហុស និងពេញ, បន្ថែមការចូលប្រើក្តារចុច។',
          title: 'សាងសង់មុខងារ UI'
        },
        'sample-data': {
          body: 'បង្កើតទិន្នន័យគំរូពិតប្រាកដសម្រាប់ [entity]: 20 ជួរដែលបង្ហាញករណីកម្រិតដែល UI ត្រូវតែរស់រាន។',
          title: 'បង្កើតទិន្នន័យគំរូ'
        },
        'rename-across': {
          body: 'ប្តូរឈ្មោះ [old name] ទៅ [new name] នៅគ្រប់ទីកន្លែងដែលប្រើ, រួមមានតេស្ត,ឯកសារ និងកំណត់ត្រា។ បង្ហាញបញ្ជីមុនកែប្រែ។',
          title: 'ប្តូរឈ្មោះទូទាំងកូដ'
        },
        'extract-function': {
          body: 'ដកស្រង់ [block] ទៅជាអនុគមន៍ដែលមានឈ្មោះ ជាមួយការសាកល្បង។ រក្សាឥរិយាបថឱ្យដូចគ្នា ហើយពន្យល់ថាហេតុអ្វីឈ្មោះនេះត្រឹមត្រូវ។',
          title: 'ដកមុខងារ'
        },
        'migrate-api': {
          body: 'ផ្លាស់ទី [call site] ទៅ [new API]។ បញ្ជីភាពខុសគ្នា និងគ្រប់គ្រងមួយៗជាមួយតេស្ត។',
          title: 'ផ្លាស់ទីទៅ API ថ្មី'
        },
        'update-deps': {
          body: 'ធ្វើបច្ចុប្បន្នភាព [dependency] ទៅកំណែថ្មីបំផុតដែលអាចប្រើបាន, រត់ការត្រួតពិនិត្យ, ហើយរាយការណ៍អ្វីដែលខូចជាមួយ diff ដែលជួសជុល។',
          title: 'ធ្វើបច្ចុប្បន្នភាពអាស្រ័យ'
        },
        'format-pass': {
          body: 'ដំណើរការ formatter នៅលើ [path] ជា commit ដាច់ដោយឡែក ដើម្បីឱ្យការផ្លាស់ប្តូរពិតប្រាកដបន្ទាប់អាចអានបាន។ បញ្ជាក់ថា diff គឺជាការកំណត់ទម្រង់តែប៉ុណ្ណោះ។',
          title: 'ការត្រួតពិនិត្យតែ formatter'
        },
        'tour-codebase': {
          body: 'នាំខ្ញុំដើរមើល codebase នេះ៖ ឯកសារចំនួនប្រាំដែលពន្យល់ពីវាបានច្រើនបំផុត តាមលំដាប់លំដោយត្រឹមត្រូវ ដោយមានមួយប្រយោគសម្រាប់ឯកសារនីមួយៗ។',
          title: 'ដើរមើល codebase'
        },
        'teach-concept': {
          body: 'បង្រៀនខ្ញុំអំពី [concept] ដោយចាប់ផ្តើមពីអ្វីដែលខ្ញុំបានដឹងរួចហើយអំពី [related thing] ជាមួយនឹងឧទាហរណ៍អនុវត្តមួយ និងចំណុចគួរប្រយ័ត្នមួយ។',
          title: 'បង្រៀនខ្ញុំអំពី concept'
        },
        'trace-dataflow': {
          body: 'តាមដាន [value] ចាប់ពីកន្លែងដែលវាចូលក្នុងប្រព័ន្ធ រហូតដល់កន្លែងដែលវាត្រូវបានរក្សាទុក និងបង្ហាញ។ ដាក់ឈ្មោះជំហាននីមួយៗតាមឯកសារ និង function។',
          title: 'តាមដានលំហូរទិន្នន័យ'
        },
        'quiz-me': {
          body: 'សាកសួរខ្ញុំអំពី [topic] ជាមួយនឹងសំណួរចំនួនប្រាំដែលកាន់តែពិបាក រួចពន្យល់សំណួរដែលខ្ញុំឆ្លើយខុស។',
          title: 'សាកសួរខ្ញុំ'
        },
        'reading-list': {
          body: 'ផ្តល់បញ្ជីអានខ្លីៗអំពី [topic]៖ ប្រភពចម្បងជាមុន សម្រាប់នីមួយៗបញ្ជាក់ពីអ្វីដែលវាឆ្លើយ និងអ្វីដែលវាមិនបានឆ្លើយ។',
          title: 'រៀបចំបញ្ជីអាន'
        },
        'profile-hotpath': {
          body: 'វិភាគ Profile [path or function] និងដាក់ឈ្មោះចំណាយខ្ពស់បំផុតបីជាមួយនឹងលេខ។ កុំផ្លាស់ប្តូរអ្វីទាំងអស់ រហូតដល់ការវាស់វែងត្រូវបានធ្វើឡើងម្តងទៀត។',
          title: 'វិភាគ hot path'
        },
        'reduce-tokens': {
          body: 'កាត់បន្ថយថ្លៃ token នៃ [prompt or request] ឱ្យនៅពាក់កណ្តាល ដោយមិនបាត់បង់ផ្នែកដែលផ្លាស់ប្តូរចម្លើយ។ បង្ហាញលទ្ធផលមុន និងក្រោយ។',
          title: 'កាត់បន្ថយថ្លៃ token'
        },
        'cache-plan': {
          body: 'រចនា cache សម្រាប់ [call]៖ key, ការលុបចោល (invalidation),ហានិភ័យនៃទិន្នន័យហួសកំណត់ (staleness) និងការធ្វើតេស្តដែលបញ្ជាក់ថាការអានទិន្នន័យហួសកំណត់មិនអាចកើតឡើង។',
          title: 'បន្ថែម cache'
        },
        'query-tuning': {
          body: 'ធ្វើឱ្យ [query] លឿនជាងមុន និងបង្ហាញគម្រោង (plan) មុន និងក្រោយ។ ប្រសិនបើគម្រោងមិនផ្លាស់ប្តូរ សូមប្រាប់ និងបញ្ឈប់។',
          title: 'កែសម្រួល query'
        },
        'bundle-size': {
          body: 'ពន្យល់ពីអ្វីដែលធ្វើឱ្យ [bundle] កើនឡើង [size] និងលុបវាចេញដោយមិនផ្លាស់ប្តូរឥរិយាបថ។ បញ្ជាក់ពីភាពខុសគ្នានៃទំហំ។',
          title: 'បង្រួម bundle'
        },
        'set-tone': {
          body: 'ចាប់ពីពេលនេះតទៅ សូមឆ្លើយក្នុង [tone, e.g. blunt and short]។ រក្សាកូដ និង commit ជាភាសាអង់គ្លេស។',
          title: 'កំណត់សម្លេងនៃការឆ្លើយ'
        },
        'set-format': {
          body: 'ឆ្លើយដោយលទ្ធផលមុនគេ រួចបន្ទាប់មកមានបន្ទាត់គាំទ្រយ៉ាងច្រើនបំផុតបី។ មិនបាច់មានសេចក្តីផ្តើម និងមិនបាច់មានសេចក្តីសង្ខេបនៅខាងចុង។',
          title: 'កំណត់ទ្រង់ទ្រាយចម្លើយ'
        },
        'define-boundaries': {
          body: 'ចងចាំច្បាប់ទាំងនេះសម្រាប់គម្រោងនេះ: តែងតែ [do this] មិនធ្វើ [do that]។ អនុវត្តដោយមិនសួរឡើងវិញ។',
          title: 'កំណត់អ្វីដែលធ្វើ និងអ្វីដែលមិនធ្វើ'
        },
        'remember-context': {
          body: 'រក្សាទុកនេះជាបរិបទឋិតថេរ៖ [fact]។ ប្រើវាក្នុងវគ្គសន្ទនាអនាគតដោយមិនចាំបាច់សួរ។',
          title: 'ចងចាំបរិបទនេះ'
        },
        'explain-my-style': {
          body: 'អានសារ\u200Bចុងក្រោយរបស់ខ្ញុំ ហើយពិពណ៌នាបែបបទការងាររបស់ខ្ញុំជាចំនួនប្រាំចំណុច បន្ទាប់មកប្រាប់ខ្ញុំថាតើអ្នកគួរតែប្តូរអ្វីដើម្បីសម្របសម្រួល។',
          title: 'អានរបៀបរបស់ខ្ញុំ'
        },
        'release-checklist': {
          body: 'សរសេរ\u200Bបញ្ជីពិនិត្យចេញផ្សាយសម្រាប់ [version]៖ តើអ្វីត្រូវបានផ្ទៀងផ្ទាត់, តើអ្វីបានចេញ, តើអ្វីបានប្រកាស, និងការដកហូតត្រឡប់។',
          title: 'បញ្ជីពិនិត្យចេញផ្សាយ'
        },
        'migration-plan': {
          body: 'សរសេរ\u200Bផែនការផ្លាស់ប្តូរសម្រាប់ [change]៖ លំដាប់ជំហាន, តើអ្វីដំណើរការដង្វីងដោយសុវត្ថិភាព, និងរបៀបផ្ទៀងផ្ទាត់ជំហាននីមួយៗ។',
          title: 'ផែនការផ្លាស់ប្តូរ'
        },
        'test-plan': {
          body: 'សរសេរ\u200Bផែនការទេស្តសម្រាប់ [feature]៖ ករណីដែលមានសារៈសំខាន់, តេស្តមួយក្នុងមួយ, និងតេស្តណាដែលអ្នកនឹងសរសេរមុន។',
          title: 'ផែនការទេស្ត'
        },
        'risk-register': {
          body: 'រាយបញ្ជីហានិភ័យនៃ [plan] ជាមួយនឹងសក្តានុពល, ផលប៉ះពាល់ និងសញ្ញាថ្លៃបំផុតដំបូងសម្រាប់មួយៗ។',
          title: 'កំណត់ហេតុហានិភ័យ'
        },
        'rollback-plan': {
          body: 'សរសេរ\u200Bផែនការដកហូតត្រឡប់សម្រាប់ [change]៖ ជំហានត្រឡប់ច្បាស់, តើទិន្នន័យណាដែលត្រូវរក្សាទុក, និងរបៀបបញ្ជាក់ថាដកហូតបានដំណើរការ។',
          title: 'ផែនការដកហូតត្រឡប់'
        },
        'debug-repro': {
          body: 'បង្កើតការបង្ហាញកំហុសតូចបំផុតសម្រាប់ [bug] ហើយបង្ហាញវាដែលបរាជ័យ។ មិនមានការជួសជុលមុនពេលការបង្ហាញមានភាពទុកចិត្ត។',
          title: 'បង្កើតការបង្ហាញ'
        },
        'read-stacktrace': {
          body: 'អានស្ពានត្រួតពិនិត្យនេះ, ឈ្មោះស៊ុមដំបូងដែលស្ថិតក្នុងក្រុមរបស់យើង, ហើយប្រាប់ថាកូដមានស្ថានភាពដូចម្តេចនៅពេលនោះ។',
          title: 'អានស្ពានត្រួតពិនិត្យ'
        },
        'flaky-test': {
          body: 'ស្វែងរកហេតុផលដែល [test] មិនថេរ: តើវាជាពេលវេលា, ស្ថានភាពចែករំលែក ឬបរិស្ថាន? រាយការណ៍ភស្តុតាង, បន្ទាប់មកជួសជុលហេតុផល។',
          title: 'គ្រប់គ្រងតេស្តមិនថេរ'
        },
        'env-diff': {
          body: 'ប្រៀបធៀបបរិស្ថានដែល [thing] ដំណើរការជាមួយនឹងបរិស្ថានដែលវាបរាជ័យ: កំណែ, ផ្លូវ, អថេរបរិស្ថាន, អនុញ្ញាត។',
          title: 'ប្រៀបធៀបបរិស្ថាន'
        },
        'recover-state': {
          body: 'ស្ថានភាពនេះខូច៖ [រោគសញ្ញា]។ កំណត់អ្វីដែលនៅដដែល បម្រុងទុកវា បន្ទាប់មកជួសជុលម្តងមួយជំហានដែលអាចផ្ទៀងផ្ទាត់បាន។',
          title: 'សង្គ្រោះស្ថានភាពដែលខូច'
        }
      }
    }
  },
  statusStack: {
    agents: 'ភ្នៀបរិក្ឌា',
    running: 'កំពុងដំណើរការ',
    stop: 'ឈប់',
    dismiss: 'បោះចេញ',
    coding: {
      title: 'ដើម្បីការងារ',
      noBranch: 'គ្មានសម្គាល់',
      detached: 'បានផ្តាច់ឡើង',
      clean: 'សម្អាត',
      review: 'ពិនិត្យ',
      close: 'បិទ',
      openChanges: 'បើកការផ្លាស់ប្ដូរ',
      openFile: 'បើកឯកសារ',
      stage: 'ត្រៀមបញ្ជូន',
      unstage: 'ដកចេញពីការត្រៀមបញ្ជូន',
      stageAll: 'ត្រៀមបញ្ជូនទាំងអស់',
      viewAsTree: 'មើលជាដើមធំ',
      viewAsList: 'មើលជាបញ្ជី',
      revert: 'ត្រឡប់វិញ',
      revertAll: 'ត្រឡប់វិញទាំងអស់',
      revertConfirm: 'បោះចោលការផ្លាស់ប្ដូរឯកសារនេះ ហើយស្ថានភាពវាទៅស្ថានភាពដែលបានបញ្ជូន? មិនអាចត្រឡប់វិញបានទេ។',
      revertAllConfirm: 'បោះចោលការផ្លាស់ប្ដូរទាំងអស់ ហើយស្ថានភាពឯកសារទៅស្ថានភាពដែលបានបញ្ជូន? មិនអាចត្រឡប់វិញបានទេ។',
      staged: 'បានត្រៀមបញ្ជូន',
      noChanges: 'គ្មានការផ្លាស់ប្ដូរ',
      notRepo: 'មិនមែនជាប្រព័ន្ធកម្មវិធី Git',
      noDiff: 'គ្មានភាពខុសគ្នាដើម្បីបង្ហាញ',
      scopeUncommitted: 'មិនទាន់បញ្ជូន',
      scopeBranch: 'សាខា',
      scopeLastTurn: 'វីដីបន្ទាប់មក',
      commit: 'បញ្ជូន',
      commitAndPush: 'បញ្ជូន និងផ្ញើ',
      generateCommitMessage: 'បង្កើតសារបញ្ជូន',
      stopGenerating: 'ឈប់បង្កើត',
      createPr: 'បង្កើត PR',
      openPr: 'បើក PR',
      ghMissing: 'ដំឡើង GitHub CLI (gh) ហើយចូលគណនីដើម្បីបើក PR',
      agentShip: 'ស្នើឱ្យ OpenAmer បើក PR',
      agentShipPrompt:
        'ពិនិត្យការផ្លាស់ប្តូរបច្ចុប្បន្ន បញ្ជូនជាមួយសារបញ្ជូន conventional-commit ដ៏ច្បាស់ល្អ ផ្ញើសាខា ហើយបើក pull request។',
      newBranch: 'សាខាថ្មី',
      worktrees: 'ដំណើរការ',
      changed: count => `${count} បានផ្លាស់ប្តូរ`,
      ahead: count => `${count} នាំមុខ`,
      behind: count => `${count} នៅពីក្រោយ`,
      commitPlaceholder: 'សារ (⌘↵ ដើម្បីបញ្ជូន)',
      branchOffFrom: base => `សាខាថ្មីពី ${base}`,
      switchTo: branch => `ប្តូរទៅ ${branch}`,
      switchFailed: branch => `មិនអាចប្តូរទៅ ${branch} បាន`
    },
    background: count => `${count} ផ្ទៃខាងក្រោយ`,
    subagents: count => `${count} ភ្នាក់ងាររង${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ភារកិច្ច ${done}/${total}`,
    exit: code => `ចាកចេញ ${code}`
  },
  updates: {
    stages: {
      idle: 'កំពុងរៀបចំ…',
      prepare: 'កំពុងរៀបចំ…',
      fetch: 'កំពុងទាញយក…',
      pull: 'ជិតរួចហើយ…',
      pydeps: 'កំពុងបញ្ចប់…',
      update: 'កំពុងបច្ចុប្បន្ន OpenAmer…',
      rebuild: 'កំពុងសាងឡើងកម្មវិធីកុំព្យារទំនិក…',
      restart: 'កំពុងចាប់ផ្តើម OpenAmer…',
      done: 'បានធ្វើបច្ចុប្បន្នភាព',
      manual: 'ធ្វើបច្ចុប្បន្នភាពពីស្ថាប័នរបស់អ្នក',
      guiSkew: 'ធ្វើបច្ចុប្បន្នភាពកម្មវិធីកុំព្យា',
      error: 'បានផ្អាកការធ្វើបច្ចុប្បន្នភាព'
    },
    checking: 'កំពុងស្វែងរកការធ្វើបច្ចុប្បន្នភាព…',
    checkFailedTitle: 'មិនអាចស្វែងរកការធ្វើបច្ចុប្បន្នភាពបានទេ',
    tryAgain: 'ព្យាយាមម្តងទៀត',
    notAvailableTitle: 'មិនមានការធ្វើបច្ចុប្បន្នភាពទេ',
    unsupportedMessage: 'កំណែនេះនៃ OpenAmer មិនអាចធ្វើបច្ចុប្បន្នភាពខ្លួនឯងពីក្នុងកម្មវិធីបានទេ។',
    connectionRetry: 'ពិនិត្យការតភ្ជាប់របស់អ្នក ហើយព្យាយាមម្តងទៀត។',
    latestBody: 'អ្នកកំពុងប្រើកំណែថ្មីបំផុត។',
    latestBodyBackend: 'ម៉ាហ្វិនកំពុងប្រើកំណែថ្មីបំផុត។',
    allSetTitle: 'អ្នករួចរាល់ហើយ',
    availableTitle: 'មានការធ្វើបច្ចុប្បន្នភាពថ្មី',
    availableBody: 'កំណែថ្មីនៃ OpenAmer រួចរាល់សម្រាប់ដំឡើង។',
    availableTitleBackend: 'មានការធ្វើបច្ចុប្បន្នភាពសម្រាប់ម៉ាហ្វិន',
    availableBodyBackend: 'កំណែថ្មីនៃម៉ាហ្វិន OpenAmer ដែលបានតភ្ជាប់រួចរាល់សម្រាប់ដំឡើង។',
    availableBodyNoChangelog: 'កំណែថ្មីរួចរាល់។ កំណត់ចំណាំងចេញនៃការដំឡើងនេះមិនទាន់មានទេ។',
    updateNow: 'ធ្វើបច្ចុប្បន្នភាពឥឡូវនេះ',
    applyStatus: {
      noReturn: 'មិនបានប្រើប្រាស់ទំព័រ។ ការធ្វើបច្ចុប្បន្នភាពអាចមិនបានបញ្ចប់ — ពិនិត្យម៉ែងមិន។',
      preparing: 'កំពុងធ្វើបច្ចុប្បន្នភាពម៉ាឃិន…',
      pulling: 'ម៉ាឃិនកំពុងធ្វើបច្ចុប្បន្នភាព…',
      restarting: 'ម៉ាឃិនកំពុងចាប់ផ្ដើងឡើងវិញ ដើម្បីផ្ទុកការធ្វើបច្ចុប្បន្នភាព…',
      notAvailable: 'មិនមានការធ្វើបច្ចុប្បន្នភាពសម្រាប់ម៉ាឃិននេះទេ។',
      failed: 'ការធ្វើបច្ចុប្បន្នភាពម៉ាឃិនបានបរាជ័យ។'
    },
    appErrors: {
      updateLocked:
        'ការធ្វើបច្ចុប្បន្នភាពត្រូវបានបោះបង់៖ វីនដៅ OpenAmer ផ្សេងទៀត ឬស្ថាប័នដែលកំពុងដំណើរការ openamer កំពុងបើកការដំឡើងនេះ។ បិទវីនដៅ ហើយព្យាយាមម្តងទៀត។',
      updateFailed:
        'ការធ្វើបច្ចុប្បន្នភាពមិនបានបញ្ចប់។ មិនអាចរំលោះទេ — គ្មានអ្វីបានបាត់ឡើង។ អ្នកអាចព្យាយាមម្តងទៀតឥឡូវនេះ។'
    },
    maybeLater: 'ប្រហែលវេលាយក្រោយ',
    manualTitle: 'ធ្វើបច្ចុប្បន្នភាពពីធីម៉ីនាល របស់អ្នក',
    manualBody:
      'អ្នកបានដំឡើង OpenAmer តាមពាក្យកម្មទេ ដូច្នេះការធ្វើបច្ចុប្បន្នភាពក៏ដំណើរការនៅទីនេះដែរ។ បិទភ្ជាប់វាក្នុងធីម៉ីនាលរបស់អ្នក៖',
    manualPickedUp: 'OpenAmer នឹងទាក់ទងជំនិត្រថ្មីនៅពេលបើកវាលើកទីឡើងបន្ទាប់បន្ទាប់។',
    guiSkewTitle: 'ធ្វើបច្ចុប្បន្នភាពកម្មវិធីស៊េក្រប្រទ័រ',
    guiSkewBody:
      'ម៉ាឃិនបានបច្ចុប្បន្នភាព ប៉ុន្តែកម្មវិធីស៊េក្រប្រទ័រនេះមិនត្រូវបានប្ដូរទេ។ ធ្វើបច្ចុប្បន្នភាព ឬដំឡើងម្តងទៀតកម្មវិធីស៊េក្រប្រទ័រ OpenAmer (AppImage / .deb / .rpm របស់អ្នក) ដើម្បីឱ្យស្មើនឹងម៉ាឃិន។',
    copy: 'ចម្លង',
    copied: 'បានចម្លង',
    done: 'បានរួច',
    applyingBody:
      'ឧបកប្រព័ន្ធបច្ចុប្បន្នភាពនៃ OpenAmer នឹងទទួលការគ្រប់គ្រងនៅក្នុងប្រអប់ផ្ទាំងផ្ទាល់ខ្នួស ហើយបើក OpenAmer វិញដោយស្វ័យប្រវត្តិពេលរួចរាល់។ សូមកុំបើក OpenAmer ដោយខ្លួនឯងឡើយខណៈវាកំពុងធ្វើបច្ចុប្បន្នភាព។',
    applyingBodyBackend:
      'ម៉ាឃិនទ្រង់ក្រោយកំពុងអនុវត្តការធ្វើបច្ចុប្បន្នភាព នឹងចាប់ផ្ដើងឡើងវិញ។ OpenAmer នឹងតាស់មកភ្ជាប់ដោយស្វ័យប្រវត្តិ នៅពេលម៉ាឃិនមានក្រោយវិញ។',
    applyingClose: 'ប្រអប់ផ្ទាំងនេះនឹងបិទនៅពេលការធ្វើបច្ចុប្បន្នភាពកំពុងដំណើរការ រួចជាក់ OpenAmer នឹងបើកវិញដោយខ្លួនឯង។',
    errorTitle: 'ការធ្វើបច្ចុប្បន្នភាពមិនបានបញ្ចប់',
    errorBody: 'មិនចាំបាច់ទេ — គ្មានអ្វីបានបាត់ទេ។ អ្នកអាចព្យាយាមម្តងទៀតឥឡូវនេះ។',
    notNow: 'មិនមែនឥឡូវនេះ',
    moreChanges: count => `+ ${count} ការផ្លាស់ប្តូរបន្ថែម${count === 1 ? '' : 's'} រួមបញ្ចូល។`
  },
  install: {
    stageStates: {
      pending: 'កំពុងរង់ចាំ',
      running: 'កំពុងដំឡើង',
      succeeded: 'បានបញ្ចប់',
      skipped: 'បានរំលង',
      failed: 'បរាជ័យ'
    },
    oneTimeTitle: 'OpenAmer ត្រូវការការដំឡើងមួយដង',
    installCommand: 'ពាក្យគ្រប់គ្រឿងដំឡើង',
    copyCommand: 'ពាក្យគ្រប់គ្រឿងចម្លង',
    viewDocs: 'មើលឯកសារដំឡើង',
    installTo: 'នឹងដំឡើងទៅ',
    retryAfterRun: 'ខ្ញុំបានដំណើរការវា — ព្យាយាមម្តងទៀត',
    setupChoiceTitle: 'ដំឡើង OpenAmer Desktop',
    setupChoiceDesc: 'ភ្ជាប់កម្មវិធីនេះទៅច្រក OpenAmer gateway ដែលអ្នកកំពុងដំណើរការ ឬដំឡើង OpenAmer នៅលើម៉ែរនេះ។',
    connectExistingTitle: 'ភ្ជាប់ទៅ OpenAmer ដែលមាន',
    connectExistingShort: 'ភ្ជាប់ទៅប្រព័ន្ធដែលមាន',
    connectExistingDesc:
      'ប្រើមិន្នប្រព័ន្ធផ្ទៃក្រៅជាមួយសញ្ញាសម្គាល់សម័យ ឬចូលតាមកម្មវិធីរុករក។ ការដំឡើងនៅមូលដ្ឋាននឹងមិនចាប់ផ្តើម។',
    installLocalTitle: 'ដំឡើង OpenAmer នៅមូលដ្ឋាន',
    incompleteTokenTest: 'បញ្ចូលនិមិតូសម្ងាត់ម៉ោនមុនពេលសាកល្បងហ្វាងមេនេ៉។',
    testConnection: 'សាកល្បងការតភ្ជាប់',
    applyRemote: 'អនុវត្តន៍ និងតភ្ជាប់ឡើងវិញ',
    backToSetup: 'ត្រឡប់ក្រោយ',
    failedTitle: 'ការដំឡើងបរាជ័យ',
    settingUpTitle: 'កំពុងរៀបចំ OpenAmer Agent',
    finishingTitle: 'កំពុងបញ្ចប់',
    failedDesc:
      'មួយក្នុងជំហានការដំឡើងបរាជ័យ។ នៅលើ Windows វាអាចកើតឡើងបើមាន OpenAmer CLI ឬកម្មវិធីដែលកំពុងដំឡើងដំឡើងផ្សេងទៀតកំពុងដំណើរការ។ សូមបញ្ឈប់ដំណើរការ OpenAmer ទាំងអស់ រួចសាកល្បងម្តងទៀត។ សូមពិនិត្យព័ត៌មានខាងក្រោម ឬកំណត់កំណត់កម្មវិធីតាមរដ្ឋានសម្រាប់អត្ថបទពេញ។',
    activeDesc:
      'នេះជាការរៀបចំម្តងតែ។ អ្នកដំឡើង OpenAmer កំពុងទាញយកកម្មវិធីចាំង និងរៀបចំម៉ោនរបស់អ្នក។ ការចាប់ផ្តើងនាពីរួចនេះនឹងរំលងជំហាននេះ។',
    fetchingManifest: 'កំពុងទាញយកបញ្ជីអ្នកដំឡើង...',
    error: 'កំហុស',
    hideOutput: 'លាក់លទ្ធផ្លូវអ្នកដំឡើង',
    showOutput: 'បង្ហាញលទ្ធផ្លូវអ្នកដំឡើង',
    noOutput: 'មិនទាន់មានលទ្ធផ្លូវ។',
    cancelling: 'កំពុងបោះបង់...',
    cancelInstall: 'បោះបង់ការដំឡើង',
    transcriptSaved: 'អត្ថបទពេញត្រូវបានរក្សាទុកនៅ',
    copiedOutput: 'បានចម្លងរួចហើយ!',
    copyOutput: 'ចម្លងលទ្ធផ្លូវ',
    reloadRetry: 'ផ្ទុកឡើងវិញ និងសាកល្បងម្តងទៀត',
    installLocalDesc: 'ទាញយក OpenAmer បង្កើតបរិយ័ព្យ Python ហើយដំណើរការ backend នៅម៉ាស៊ីននេះ។',
    localStartUnavailable:
      'ការដំឡើងក្នុងម៉ាស៊ីនមិនអាចចាប់ផ្តើមបាន។ ចាប់ផ្តើម OpenAmer Desktop ម្តងទៀត ហើយព្យាយាមម្តងទៀត។',
    remoteSetupTitle: 'ភ្ជាក់ទៅ OpenAmer ដែលមាន',
    remoteSetupDesc:
      'បញ្ចូល URL ម៉ាស៊ីនច្រករបស់អ្នក។ OpenAmer Desktop នឹងរកឃើញថាតើត្រូវប្រើនិមិត្តសញ្ញា ឬចូលតាមកម្មវិធីអ្នកសាក់រោគ។',
    remoteUrlTitle: 'URL ម៉ាស៊ីនច្រក',
    remoteUrlDesc: 'ប្រើ URL មូលដ្ឋានរបស់ម៉ាស៊ីនច្រក OpenAmer រួមមាន https:// ពេលប្រើពីចម្ងាយ។',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'កំពុងរកឃើញការផ្ទៀងផ្ទាត់ម៉ាស៊ីនច្រក...',
    probeError: 'មិនអាចភ្ជាក់ទៅម៉ាស៊ីនច្រក OpenAmer នោះបានទេ។',
    identityProvider: 'ការផ្តល់អត្តសញ្ញាផ្ទាល់ខ្លួនរបស់អ្នក',
    authTitle: 'ការផ្ទៀងផ្ទាត់',
    authSignedIn: 'បានបញ្ចប់ការចូលតាមកម្មវិធីអ្នកសាក់រោគ។',
    connected: 'បានភ្ជាក់',
    signIn: 'ចូល',
    enterUrlFirst: 'សូមបញ្ចូល URL ម៉ាស៊ីនច្រកជាមុនសិន។',
    signInIncomplete: 'វ៉ាងចូលបានបិទមុនពេលការផ្ទៀងផ្ទាត់បានបញ្ចប់។',
    tokenTitle: 'និមិត្តសញ្ញាសម្រាប់សម័យ',
    tokenDesc: 'បិទភ្ជាក់និមិត្តសញ្ញាសម្រាប់សម័យពីឯកសារ .env របស់ម៉ាស៊ីនច្រកពីចម្ងាយ។',
    pasteSessionToken: 'បិទភ្ជាក់និមិត្តសញ្ញាសម្រាប់សម័យ',
    incompleteSignInTest: 'សូមចូលមុនពេលសាកល្បងម៉ាស៊ីនច្រកដែលការពារដោយ OAuth។',
    unsupportedDesc: platform =>
      `ការដំឡើងដោយស្វ័យប្រវត្តិដំបូងមិនមាននៅលើ ${platform} នៅឡើយទេ។ បើក Terminal ហើយរត់ពាក្យបញ្ជាខាងក្រោម បន្ទាប់មកដំណើរការទៅលើកម្មវិធីនេះឡើងវិញ។ ការបើកឡើងបន្ទាប់នឹងរំលងជំហាននេះ។`,
    authNeedsOauth: provider => `ចុះឈ្មោះជាមួយ ${provider} មុនពេលសាកល្បងផ្លូវចូលនេះ។`,
    signInWith: provider => `ចុះឈ្មោះជាមួយ ${provider}`,
    testSucceeded: (baseUrl, version) => `ភ្ជាប់ទៅ ${baseUrl}${version ? ` (${version})` : ''}`,
    progress: (completed, total) => `${completed} នៃ ${total} ជំហានបានបញ្ចប់`,
    currentStage: stage => ` -- ឥឡូវ: ${stage}`,
    lines: count => `${count} បន្ទាត់${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'សូមរៀបចំ OpenAmer Agent',
    headerDesc: 'ភ្ជាស់អ្នកផ្តល់ម៉ូឌែលដើម្បីចាប់ផ្តើមជជែក។ ជម្រើសភាគច្រើនត្រូវចុចតែមួយដង។',
    preparingInstall: 'OpenAmer កំពុងបញ្ចប់ការដំឡើង។ ជាទូទៅវាច្រើនប៉ុណ្ណោះនៅការប្រើដំបូងដង។',
    starting: 'កំពុងចាប់ផ្តើម OpenAmer…',
    lookingUpProviders: 'កំពុងស្វែងរកអ្នកផ្តល់…',
    collapse: 'បង្រួម',
    otherProviders: 'អ្នកផ្តល់ផ្សេងទៀត',
    haveApiKey: 'ខ្ញុំមានកូនិ API',
    chooseLater: 'ខ្ញុំនឹងជ្រើសរើសអ្នកផ្តល់នៅពេលក្រោយ',
    recommended: 'ណែនាំ',
    connected: 'បានភ្ជាស់',
    featuredPitch: 'ការរង់ការរួមមួយ ម៉ូឌែលទំនិញ្ញាច់ ៣០០+ — វិធីណែនាំសម្រាប់ប្រើ OpenAmer',
    fireworksPitch: 'ផ្ទាល់ API ម៉ូឌែល — ម៉ូឌែលទំនិញ្ញាច់ដែលផ្ទាល់ដោយ Fireworks',
    openRouterPitch: 'កូនិមួយ ម៉ូឌែលរាប់សរុប — ជម្រើសលំនាំដ៏សមស្រប',
    apiKeyOptions: {
      fireworks: {
        short: 'ផ្ទាល់ API ម៉ូឌែល',
        description: 'ចូលម៉ូឌែលដោយផ្ទាល់ដែលផ្ទាល់ដោយ Fireworks AI។'
      },
      openrouter: {
        short: 'កូនិមួយ ម៉ូឌែលច្រើន',
        description: 'ផ្តល់ម៉ូឌែលរាប់សរុបដោយកូនិតែមួយ។ លំនាំសម្រាប់ការដំឡើងថ្មី។'
      },
      openai: {
        short: 'ម៉ូឌែលកម្រិត GPT',
        description: 'ចូលម៉ូឌែល OpenAI ដោយផ្ទាល់។'
      },
      gemini: {
        short: 'ម៉ូដែល Gemini',
        description: 'ចូលប្រើម៉ូដែល Google Gemini ដោយផ្ទាល់។'
      },
      xai: {
        short: 'ម៉ូដែល Grok',
        description: 'ចូលប្រើម៉ូដែល xAI Grok ដោយផ្ទាល់។'
      },
      local: {
        short: 'បង្កើតដោយខ្លួន',
        description:
          'បង្រែពីត្រឹម OpenAmer ទៅចុច OpenAI-compatible ក្នុងមូលដ្ឋាន ឬបង្កើតដោយខ្លួន (vLLM, llama.cpp, Ollama, ជាដូច្នេះ)។'
      }
    },
    copyAuthCode: 'ចម្លងលេខកូដផ្តល់សិទ្ធិ រួចបិទភ្ជាប់ខាងក្រោម។',
    pasteAuthCode: 'បិទភ្ជាប់លេខកូដផ្តល់សិទ្ធិ',
    reopenAuthPage: 'បើកទំព័រផ្តល់សិទ្ធិម្តងទៀត',
    reopenSignInPage: 'បើកទំព័រចូលម្តងទៀត',
    waitingAuthorize: 'រង់ចាំអ្នកផ្តល់សិទ្ធិ...',
    signedIn: 'ខ្ញុំបានចូល',
    reopenVerification: 'បើកទំព័រផ្ទៀងផ្ទាត់ម្តងទៀត',
    copy: 'ចម្លង',
    defaultModel: 'ម៉ូដលំនាំដើម',
    freeTier: 'កម្រិតឥតគិតថ្លៃ',
    pro: 'ជម្រើស',
    free: 'ឥតគិតថ្លៃ',
    change: 'ប្តូរ',
    startChatting: 'ចាប់ផ្តើម',
    backToSignIn: 'ត្រឡប់ទៅកាន់ការចូលប្រើ',
    getKey: 'យកសម្គាល់',
    replaceCurrent: 'ជំនួសតម្លៃបច្ចុប្បន្ន',
    pasteApiKey: 'បិទភ្ជាប់សម្គាល់ API',
    localApiKeyPlaceholder: 'សម្គាល់ API (ម្រេច — ប្រសិនបើចុចប្រព័ន្ធរបស់អ្នកត្រូវការ)',
    couldNotSave: 'មិនអាចរក្សាទុកសញ្ញាសម្គាល់បាន។',
    connecting: 'កំពុងភ្ជាប់',
    update: 'ធ្វើបច្ចុប្បន្នភាព',
    flowSubtitles: {
      pkce: 'បើកកម្មវិធីរុករករបស់អ្នកដើម្បីចូលប្រើ រួចបន្តនៅទីនេះ',
      device_code: 'បើកទំព័រផ្ទៀងផ្ទាត់ក្នុងកម្មវិធីរុករករបស់អ្នក — OpenAmer ភ្ជាប់ដោយស្វ័យប្រវត្តិ',
      external: 'ចូលប្រើម្ដងនៅក្នុងស្ថ្រីអ្នក រួចត្រឡប់មកដើម្បីជជែក'
    },
    signInFailed: 'ការចូលប្រើបរាជ័យ។ សូមព្យាយាមម្តងទៀត។',
    pickDifferentProvider: 'ជ្រើសរើសម៉្យាងផ្សេងទៀត',
    authorizeThere: 'ផ្តល់សិទ្ធិឱ្យ OpenAmer នៅទីនេះ។',
    startingSignIn: provider => `កំពុងចាប់ផ្តើមចុះឈ្មោះសម្រាប់ ${provider}...`,
    verifyingCode: provider => `កំពុងផ្ទៀងផ្ទាត់កូដរបស់អ្នកជាមួយ ${provider}...`,
    connectedProvider: provider => `បានភ្ជាប់ ${provider}`,
    connectedPicking: provider => `បានភ្ជាប់ ${provider}។ កំពុងជ្រើសរើសម៉ូដែលលំនាំដើម...`,
    signInWith: provider => `ចុះឈ្មោះជាមួយ ${provider}`,
    openedBrowser: provider => `យើងបានបើក ${provider} នៅក្នុងកម្មវិធីរុករករបស់អ្នក។`,
    autoBrowser: provider =>
      `យើងបានបើក ${provider} នៅក្នុងកម្មវិធីរុករករបស់អ្នក។ អនុញ្ញាត OpenAmer នៅទីនោះ ហើយអ្នកនឹងភ្ជាប់ដោយស្វ័យប្រវត្តិ — មិនមានអ្វីត្រូវចម្លងឬបិទភ្ជាប់។`,
    externalPending: provider =>
      `${provider} ចូលគណនីតាមរយៈ CLI ផ្ទាល់ខ្លួន។ ដំណើរការពាក្យបញ្ជានេះក្នុងស្ថានីយ រួចត្រឡប់មកជ្រើស «ខ្ញុំបានចូលគណនីហើយ»៖`,
    deviceCodeOpened: provider => `យើងបានបើក ${provider} នៅក្នុងកម្មវិធីរុករករបស់អ្នក។ បញ្ចូលកូដនេះនៅទីនោះ៖`,
    price: (input, output) => `${input} ចូល / ${output} ចេញ ក្នុងមួយ Mtok`,
    docs: provider => `ឯកសារ ${provider}`
  },
  modelPicker: {
    title: 'ប្តូរម៉ូដ',
    current: 'បច្ចុប្បន្ន៖',
    unknown: '(មិនស្គាល់)',
    search: 'ច្រោះអ្នកផ្តល់សេវា និងម៉ូដ...',
    noModels: 'រកមិនឃើញម៉ូដទេ។',
    addProvider: 'បន្ថែមអ្នកផ្តល់សេវា',
    loadFailed: 'មិនអាចផ្ទុកម៉ាស៊ីនបាន',
    noAuthenticatedProviders: 'មិនមានអ្នកផ្តល់សេវាដែលបានផ្ទៀងផ្ទាត។',
    pro: 'ជម្មិត',
    proNeedsSubscription: 'ម៉ាស៊ីនជម្មិតត្រូវការកាត់សង់ OpenAmer ដែលបានបង់ប្រាក់។',
    free: 'ឥតគិតថ្លៃ',
    freeTier: 'កម្រិតឥតគិតថ្លៃ',
    priceTitle: 'តម្លៃបញ្ចូល / បង្ហាញក្នុងមួយលានថ្ងៃ',
    wasPrice: 'ត្រូវបាន'
  },
  modelVisibility: {
    title: 'ម៉ាស៊ីន',
    search: 'ស្វែងរកម៉ាស៊ីន',
    noAuthenticatedProviders: 'មិនមានអ្នកផ្តល់សេវាដែលបានផ្ទៀងផ្ទាត។',
    addProvider: 'បន្ថែមអ្នកផ្តល់សេវា…'
  },
  shell: {
    windowControls: 'ការត្រួតពិនិត្យវីនដោ',
    paneControls: 'ការត្រួតពិនិត្យផ្ទាំង',
    appControls: 'ការត្រួតពិនិត្យកម្មវិធី',
    modelMenu: {
      search: 'ស្វែងរកម៉ាស៊ីន',
      noModels: 'រកមិនឃើញម៉ាស៊ីន',
      editModels: 'កែសម្រួលម៉ាស៊ីន…',
      refreshModels: 'ផ្ទាក់ម៉ាស៊ីនឡើងវិញ',
      fast: 'លឿន'
    },
    modelOptions: {
      noOptions: 'គ្មានជម្រើសសម្រាប់ម៉ូដឺលនេះ',
      options: 'ជម្រើស',
      thinking: 'កំពុងគិត',
      fast: 'លឿន',
      effort: 'កម្រិតការខិតឡើង',
      minimal: 'អប្បបរមា',
      low: 'ទាប',
      medium: 'មធ្យម',
      high: 'ខ្ពស់',
      xhigh: 'ខ្ពស់ខាងក្រោម',
      max: 'អតិបរមា',
      ultra: 'អស្ឆាម',
      updateFailed: 'បរាជ័យក្នុងការផ្លាស់ប្តូរជម្រើសម៉ូដឺល',
      fastFailed: 'បរាជ័យក្នុងការផ្លាស់ប្តូររបៀបលឿន'
    },
    gatewayMenu: {
      gateway: 'ផ្ទ្រង់ហ្មែា',
      connected: 'បានតែភ្ជាប់',
      connecting: 'កំពុងភ្ជាប់',
      offline: 'ក្រៅអំឡុង',
      inferenceReady: 'ត្រៀមសម្រាប់សេន្យោសាន្ត',
      inferenceNotReady: 'មិនទាន់ត្រៀមសម្រាប់សេន្យោសាន្ត',
      checkingInference: 'កំពុងត្រួតពិនិត្យការវាស់ស្មាន',
      disconnected: 'បានផ្ដាច់គ្រាប់',
      openSystem: 'បើកផ្ទាំងប្រព័ន្ធ',
      recentActivity: 'សកម្មភាពថ្មីៗ',
      viewAllLogs: 'មើលកំណត់ត្រាទាំងអស់ →',
      messagingPlatforms: 'វេទិការផ្សាយោគ',
      connection: label => `ការតភ្ជាប់: ${label}`
    },
    approvalMode: {
      title: 'របៀបអនុម័ត',
      manual: 'ដោយដៃ',
      manualDescription: 'សួរមុនពេលធ្វើសកម្មភាពដែលត្រូវការអនុម័ត',
      smart: 'ឆ្លាតវៃ',
      smartDescription: 'វាស់ស្មានសកម្មភាពដោយស្វ័យប្រវត្តិ និងសួរពេលចាំបាច់',
      off: 'បិទ',
      offDescription: 'ដំណើរការដោយមិនមានការស្នើសុំអនុម័ត',
      ariaLabel: mode => `របៀបអនុម័ត: ${mode}`
    },
    statusbar: {
      unknown: 'មិនស្គាល់',
      restart: 'ចាប់ផ្ដើមឡើងវិញ',
      update: 'ធ្វើបច្ចុប្បន្នភាព',
      updateInProgress: 'កំពុងធ្វើបច្ចុប្បន្នភាព',
      closeCommandCenter: 'បិទមជ្ឈមណ្ឌលពាក្យបញ្ជា',
      openCommandCenter: 'បើកមជ្ឈមណ្ឌលពាក្យបញ្ជា',
      showTerminal: 'បង្ហាញផ្ទាំងពហុ',
      hideTerminal: 'លាក់ធំដេរមុន',
      gateway: 'ផ្ទាំងកូនក្រោះ',
      gatewayReady: 'រួចរាល់',
      gatewayNeedsSetup: 'ត្រូវកំណត់',
      gatewayChecking: 'កំពុងពិនិត្យ',
      gatewayConnecting: 'កំពុងតភ្ជាប់',
      gatewayOffline: 'ក្រៅអំឡុង',
      gatewayRestarting: 'កំពុងចាប់ផ្ដើមឡើងវិញ…',
      gatewayTitle: 'ស្ថានភាពផ្ទាំងវិនិច្ឆ័យ OpenAmer',
      agents: 'ភ្នៀស',
      closeAgents: 'បិទភ្នៀស',
      openAgents: 'បើកភ្នៀស',
      cron: 'កាល់កំណត់ពេល',
      openCron: 'បើកកាល់កំណត់ពេល',
      webhooks: 'វ៉ាវហែត',
      openWebhooks: 'បើកវ៉ាវហែត',
      starmap: 'ក្រាហ្វមេស្សិលមេស្សិល',
      openStarmap: 'បើកក្រាហ្វមេស្សិលមេស្សិល',
      turnRunning: 'កំពុងដំណើរ',
      currentTurnElapsed: 'រយៈពេលវាល់ដំណើរបច្ចុប្បន្ន',
      contextUsage: 'ការប្រើប្រាស់ទិន្នន័យ',
      contextUsagePanel: {
        categories: {
          conversation: 'ការសន្ទនា',
          memory: 'អង្គភេព',
          rules: 'ច្បាប់',
          skills: 'ជំនាញ',
          subagent_definitions: 'ការកំណត់អនុគ្រោះ',
          system_prompt: 'ពាក្យបញ្ជាប្រព័ន្ធ',
          tool_definitions: 'ការកំណត់ឧបកប្រុង',
          mcp: 'MCP'
        },
        empty: 'មិនទាន់មានទិន្នន័យបរិបរមាទេ',
        loading: 'កំពុងផ្ទុកព័ត៌មានបរិបរមា…',
        title: 'ការប្រើប្រាស់ទិន្នន័យ',
        percentFull: percent => `${percent}% ពេញ`,
        tokenSummary: (used, max) => `${used} / ${max} តូខេន`
      },
      openContextUsage: 'បើកព័ត៌មានបរិបរមាការបំបែក',
      session: 'សម័យ',
      runtimeSessionElapsed: 'រយៈពេលសម័យដំណើរការ',
      yoloOn: 'YOLO បើក — បានអនុម័តពាក្យបញ្ជាគ្រោះដោយស្វ័យប្រវត្តិ។ ចុចដើម្បីបិទ។ Shift+click ប្ដូរវាជាទូទៅ។',
      yoloOff: 'YOLO បិទ — ចុចដើម្បីអនុម័តពាក្យបញ្ជាគ្រោះដោយស្វ័យប្រវត្តិ។ Shift+click ប្ដូរវាជាទូទៅ។',
      modelNone: 'គ្មាន',
      noModel: 'គ្មានម៉ូដែល',
      switchModel: 'ប្ដូរម៉ូដែល',
      openModelPicker: 'បើកជម្រើសម៉ូឌែល',
      modelPinned: 'បានកំពុងដាក់ដោយអ្នក; ជម្រើសថ្មីៗនឹងប្រើវាជំនួសការកំណត់លំនាំដើម',
      commitsBehind: (count, branch) => `${count} ការកត់ត្រា${count === 1 ? '' : 's'} នៅពីក្រោយ ${branch}`,
      desktopVersion: version => `OpenAmer ផ្ទៃតុ v${version}`,
      backendVersion: version => `ផ្នែកក្រោយ v${version}`,
      clientLabel: version => `ម៉ាស៊ីនអតិថិជន v${version}`,
      connectionSsh: host => `SSH៖ ${host}`,
      connectionRemote: host => `ឆ្ងាយ: ${host}`,
      connectionCloud: host => `ពពក: ${host}`,
      connectionCloudTooltip: host => `បានភ្ជាប់ទៅ OpenAmer Cloud នៅ ${host} · ចុចដើម្បីគ្រប់គ្រង`,
      connectionSshTooltip: host => `បានភ្ជាប់តាម SSH ទៅ ${host} · ចុចដើម្បីគ្រប់គ្រង`,
      connectionRemoteTooltip: host => `បានភ្ជាប់ទៅ backend ឆ្ងាយ ${host} · ចុចដើម្បីគ្រប់គ្រង`,
      backendLabel: version => `ផ្នែកក្រោយ v${version}`,
      commit: sha => `ខមមីត ${sha}`,
      branch: branch => `សាខា ${branch}`,
      subagents: count => `${count} ភ្នាក់ងាររង${count === 1 ? '' : 's'}`,
      failed: count => `${count} បរាជ័យ`,
      running: count => `${count} កំពុងដំណើរការ`,
      modelTitle: (provider, model) => `ម៉ូដែល · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'សប្តាត់សាខាស្តាំ',
    panelsAria: 'ផ្ទាំងសប្តាត់សាខាស្តាំ',
    files: 'ប្រព័ន្ធឯកសារ',
    terminal: 'ស្ថានីយ',
    noFolderSelected: 'មិនទាន់បានជ្រើសរើស',
    changeCwdTitle: 'ផ្លាស់ប្តូរថត',
    remotePickerTitle: 'ជ្រើសរើសថតនៅចម្ងាយ',
    remotePickerDescription: 'រុកមើលថតនៅម៉ាស៊ីនបង្កប់ដែលបានតភ្ជាប់។',
    remotePickerSelect: 'ជ្រើសរើសថត',
    openFolder: 'បើកថត',
    refreshTree: 'ផ្ទុកដំឡើងមើលកម្ពូស',
    collapseAll: 'បង្រួមថតទាំងអស់',
    previewUnavailable: 'មិនអាចមើលជាមុន',
    noProjectTitle: 'គ្មានគម្រោះ',
    noProjectBody: 'បើកគម្រោះ ដើម្បីរុកមើលឯកសារ និងពិនិត្យការផ្លាស់ប្តូរ។',
    noProjectOpen: 'គ្មានគម្រោះបើក',
    noDiffs: 'គ្មានភាពខុសគ្នា',
    unreadableTitle: 'មិនអានបាន',
    emptyTitle: 'ទទេ',
    emptyBody: 'ថតក្រង់នេះទទេ។',
    treeErrorTitle: 'កំហុសមាត្រដ្ឋាន',
    treeErrorBody: 'មាត្រដ្ឋានឯកសារជួបកំហុសពេលបង្ហាញថតក្រង់នេះ។',
    tryAgain: 'ព្យាយាមម្ដងទៀត',
    loadingTree: 'កំពុងផ្ទុកមាត្រដ្ឋានឯកសារ',
    loadingFiles: 'កំពុងផ្ទុកឯកសារ',
    terminalHide: 'លាក់ផ្ទាំង�-terminal',
    terminalsAria: 'ផ្ទាំង-terminal',
    terminalNew: 'ផ្ទាំង-terminalថ្មី',
    terminalCloseOthers: 'បិទផ្ទាំង-terminalផ្សេងទៀត',
    terminalCloseAll: 'បិទផ្ទាំង-terminalទាំងអស់',
    addToChat: 'បញ្ចូលទៅក្នុងជម្រើសសន្ទនា',
    folderTip: cwd => `${cwd} — ចុចដើម្បីប្តូរថត`,
    couldNotPreview: path => `មិនអាចមើលមុន ${path}`,
    unreadableBody: error => `មិនអាចអានថតនេះ (${error}).`
  },
  preview: {
    tab: 'មើលជាមុន',
    closeOthers: 'បិទផ្ទាំងផ្សេងទៀត',
    closeToRight: 'បិទទៅខាងស្តាំ',
    closeAll: 'បិទទាំងអស់',
    closePane: 'បិទផ្ទាំងមើលជាមុន',
    loading: 'កំពុងផ្ទុកការមើលជាមុន',
    unavailable: 'មិនអាចមើលជាមុនបានទេ',
    openInBrowser: 'បើកក្នុងកម្មវិធីរុករក',
    sourceLineTitle: 'ចុចដើម្បីជ្រើស · shift-ចុចដើម្បីបន្ថែម · អូសទៅកម្មវិធីសរសេរ',
    source: 'ប្រភព',
    renderedPreview: 'មើលមុន',
    diff: 'ប្រៀបធៀប',
    unknownSize: 'ទំហំមិនស្គាល់',
    binaryTitle: 'វាមើលទៅដូចជា\u200Bឯកសារប៊ីណេរ៉េ',
    largeTitle: 'ឯកសារនេះធំ',
    previewAnyway: 'មើលមុនទោះបីដែរ',
    truncated: 'បង្ហាញ 512 KB ដំបូង',
    noInlineTitle: 'មិនមានមើលមុនក្នុងខ្សែ',
    edit: 'កែសម្រួល',
    editing: 'កំពុងកែសម្រួល',
    unsavedChanges: 'ការផ្លាស់ប្តូរដែលមិនបានរក្សាទុក',
    diskChangedTitle: 'ឯកសារប្តូរនៅលើថាស',
    diskChangedBody:
      'ឯកសារនេះបានផ្លាស់ប្តូរពីពេលដែលអ្នកបើកវា។ តើអ្នកចង់បដិសេធវាជាមួយកំណែរបស់អ្នក ឬបោះបង់ការកែសម្រួលរបស់អ្នក និងផ្ទុកឡើងវិញ?',
    overwrite: 'បដិសេធ',
    discardReload: 'បោះបង់ & ផ្ទុកឡើងវិញ',
    console: {
      deselect: 'ដកជ្រើសធាតុ',
      select: 'ជ្រើសធាតុ',
      copyFailed: 'មិនអាចចម្លងលទ្ធផលកុងសូល',
      copyEntry: 'ចម្លងធាតុនេះ',
      sendEntry: 'ផ្ញើធាតុនេះទៅជជែក',
      messages: count => `${count} សារកុងសូល`,
      resize: 'ប្តូរពង្រីកកុងសូលមើលមុន',
      title: 'កុងសូលមើលមុន',
      selected: count => `${count} បានជ្រើសរើស`,
      sendToChat: 'ផ្ញើទៅជជែក',
      copySelected: 'ចម្លងដែលបានជ្រើសទៅក្ដារចម្លង',
      copyAll: 'ចម្លងទាំងអស់ទៅក្ដារចម្លង',
      copy: 'ចម្លង',
      clear: 'សម្អាត',
      empty: 'មិនមានសារ\u200Bកុងសូលទេនៅឡើយ',
      promptHeader: 'កុងសូលមើលមុន:',
      sentTitle: 'បានផ្ញើទៅជជែក',
      sentMessage: count => `${count} ធាតុកំណត់ផ្លូវ${count === 1 ? 'y' : 'ies'} ត្រូវបានបញ្ចូលទៅកម្មវិធីបង្កើត`
    },
    closeTab: label => `បិទ ${label}`,
    opening: 'កំពុងបើក...',
    hide: 'លាក់',
    openPreview: 'បើកមើលមុន',
    linkHint: '⌘/Ctrl-ចុចសម្រាប់ផ្ទាំងមើលមុន',
    binaryBody: label => `ការមើលមុន ${label} អាចបង្ហាញអត្ថបទមិនអាចអានបាន`,
    largeBody: (label, size) => `${label} គឺជា ${size}។ OpenAmer នឹងបង្ហាញតែ 512 KB ដំបូង។`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} នៅតែអាចភ្ជាប់ជាបរិបទបាន។`,
    saveFailed: message => `មិនអាចរក្សាទុក: ${message}`,
    web: {
      appFailedToBoot: 'កម្មវិធីមើលមុនបរាជ័យក្នុងការចាប់ផ្តើម',
      serverNotFound: 'មិនបានរកឃើញម៉ាស៊ីនបម្រើ',
      failedToLoad: 'មើលមុនបរាជ័យក្នុងការទាញយក',
      tryAgain: 'សាកល្បងម្ដងទៀត',
      restarting: 'OpenAmer កំពុងចាប់ផ្តើមឡើងវិញ...',
      askRestart: 'ស្នើ OpenAmer ចាប់ផ្តើមម៉ាស៊ីនបម្រើឡើងវិញ',
      lookingRestart: taskId => `OpenAmer កំពុងស្វែងរកម៉ាស៊ីនបម្រើមើលមុនដើម្បីចាប់ផ្តើមឡើងវិញ (${taskId})`,
      restartingTitle: 'កំពុងចាប់ផ្តើមម៉ាស៊ីនបម្រើមើលមុនឡើងវិញ',
      restartingMessage: 'OpenAmer កំពុងដំណើរការនៅផ្ទៃខាងក្រោយ។ តាមដានកុងសូលមើលមុនសម្រាប់ការបន្ត',
      startRestartFailed: message => `មិនអាចចាប់ផ្តើមការចាប់ផ្តើមម៉ាស៊ីនបម្រើឡើងវិញ: ${message}`,
      restartFailed: 'ការចាប់ផ្តើមម៉ាស៊ីនមេឡើងវិញបានបរាជ័យ',
      hideConsole: 'លាក់កុងសូលមើលជាមុន',
      showConsole: 'បង្ហាញកុងសូលមើលជាមុន',
      hideDevTools: 'លាក់ឧបករណ៍អភិវឌ្ឍន៍មើលជាមុន',
      openDevTools: 'បើកឧបករណ៍អភិវឌ្ឍន៍មើលជាមុន',
      finishedRestarting: message =>
        `OpenAmer បានបញ្ចប់ការចាប់ផ្តើមម៉ាស៊ីនមេមើលជាមុនឡើងវិញ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ការចាប់ផ្តើមម៉ាស៊ីនមេឡើងវិញបានបរាជ័យ៖ ${message}`,
      unknownError: 'កំហុសមិនស្គាល់',
      restartedTitle: 'ម៉ាស៊ីនមេមើលជាមុនបានចាប់ផ្តើមឡើងវិញ',
      reloadingNow: 'កំពុងផ្ទុកការមើលជាមុនឡើងវិញឥឡូវនេះ។',
      restartFailedTitle: 'ការចាប់ផ្តើមការមើលជាមុនឡើងវិញបានបរាជ័យ',
      restartFailedMessage: 'OpenAmer មិនអាចចាប់ផ្តើមម៉ាស៊ីនមេឡើងវិញបានទេ។',
      stillWorking:
        'OpenAmer នៅតែដំណើរការ ប៉ុន្តែគ្មានលទ្ធផលការទាញយកឡើងវិញមកទេ។ ពាក្យបញ្ជាសេវាកម្មអាចកំពុងដំណើរការនៅផ្ទាំងមុខ។',
      workspaceReloading: 'កន្លែងការងារ\u200Bបានផ្លាស់ប្តូរ កំពុងផ្ទុកមើលជាមុនឡើងវិញ',
      fileChanged: url => `ឯកសារ\u200Bបានផ្លាស់ប្តូរ កំពុងផ្ទុកមើលជាមុនឡើងវិញ: ${url}`,
      filesChanged: (count, url) => `${count} ការផ្លាស់ប្តូរ\u200Bឯកសារ, កំពុងផ្ទុកមើលជាមុនឡើងវិញ: ${url}`,
      watchFailed: message => `មិនអាចមើលឯកសារ\u200Bមើលជាមុនបានទេ: ${message}`,
      moduleMimeDescription:
        'ស្គ្រីបម៉ូឌុលកំពុងត្រូវបានបម្រើជាមួយ MIME ប្រភេទខុស។ វាមានន័យថា សេវាកម្មឯកសារកំណត់ថេកំពុងបម្រើកម្មវិធី Vite/React ជំនួសសេវាកម្មអភិវឌ្ឍន៍គម្រោង។',
      loadFailedConsole: (code, message) => `បរាជ័យក្នុងការទាញយក ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'មិនអាចចូលដំណើរការបទទំព័រមើលជាមុនបានទេ។',
      openTarget: url => `បើក ${url}`,
      fallbackTitle: 'មើលជាមុន'
    }
  },
  assistant: {
    approval: {
      gatewayDisconnected: 'ម៉ាយ៉េ OpenAmer មិនបានភ្ជាប់',
      sendFailed: 'មិនអាចផ្ញើចម្លើយអនុញ្ញាតបាន',
      run: 'ដំណើរការ',
      command: 'ពាក្យកើត',
      moreOptions: 'ជម្រើសអនុញ្ញាតបន្ថែម',
      allowSession: 'អនុញ្ញាតសម័យនេះ',
      alwaysAllowMenu: 'អនុញ្ញាតជានិចរាប់…',
      jumpToApproval: 'ត្រូវការការអនុញ្ញាត',
      reject: 'បដិសេធ',
      alwaysTitle: 'តើត្រូវអនុញ្ញាតពាក្យកើតនេះជានិចរាប់ទេ?',
      alwaysAllow: 'អនុញ្ញាតជានិចរាប់',
      alwaysDescription: pattern =>
        `នេះនឹងបន្ថែមគំរូ “${pattern}” ទៅក្នុងបញ្ជីអនុញ្ញាតអចិន្ត្រៃយ៍របស់អ្នក (~/.openamer/config.yaml)។ OpenAmer នឹងមិនសួរម្តងទៀតសម្រាប់ពាក្យបញ្ជាបែបនេះទេ — ក្នុង session នេះ ឬ session ណាមួយនាពេលអនាគត។`
    },
    clarify: {
      notReady: 'សំណើស្អាតមិនទាន់រួចរាល់ទេ',
      gatewayDisconnected: 'ម៉ាយ៉េ OpenAmer មិនបានភ្ជាប់',
      sendFailed: 'មិនអាចផ្ញើចម្លើយស្អាតបាន',
      loadingQuestion: 'កំពុងផ្ទុកសំណួរ…',
      other: 'ផ្សេងទៀត (សរស�បច្ឆេទារបទរបស់អ្នក)',
      placeholder: 'សរសេនចម្លើយរបស់អ្នក…',
      skip: 'រំលង',
      skipped: 'បានរំលង',
      continueLabel: 'បន្ត',
      lateAnswer: (question, choice) => `Re: "${question}" — ចម្លើយរបស់ខ្ញុំ៖ ${choice}`,
      lateAnswerTip: 'ព្រាងចម្លើយនេះជាសារបន្ត',
      lateAnswerHint: 'Prompt នេះលែងរង់ចាំទៀតហើយ។ ជ្រើសរើសជម្រើសមួយដើម្បីព្រាងវាជាសារបន្ត។'
    },
    tool: {
      titles: {
        session_search_recall: {
          done: 'បានស្វែងរកប្រវត្តិសម័យ',
          pending: 'កំពុងស្វែងរកប្រវត្តិសម័យ',
          pendingAction: 'កំពុងស្វែង'
        },
        terminal: {
          done: 'បានដំណើរការពាក្យបញ្ជា',
          pending: 'កំពុងដំណើរការពាក្យបញ្ជា',
          pendingAction: 'កំពុងបង្កើត'
        },
        todo: {
          done: 'បានធ្វើបច្ចុប្បន្នភាពបញ្ជីការងារ',
          pending: 'កំពុងធ្វើបច្ចុប្បន្នភាពបញ្ជីការងារ',
          pendingAction: 'កំពុងធ្វើបច្ចុប្បន្នភាព'
        },
        vision_analyze: {
          done: 'បានវិភាគរូបភាព',
          pending: 'កំពុងវិភាគរូបភាព',
          pendingAction: 'កំពុងវិភាគ'
        },
        web_extract: {
          done: 'បានអានទំព័របំពុងត្រូវ',
          pending: 'កំពុងអានទំព័របំពុងត្រូវ',
          pendingAction: 'កំពុងអាន'
        },
        web_search: {
          done: 'បានស្វែងរកលើវែហទំព័រ',
          pending: 'កំពុងស្វែងរកលើវែហទំព័រ',
          pendingAction: 'កំពុងស្វែង'
        },
        write_file: {
          done: 'បានកែសម្រួលឯកសារ',
          pending: 'កំពុងកែសម្រួលឯកសារ',
          pendingAction: 'ស្រម្រើ'
        },
        execute_code: {
          pending: 'សិរិទេរ',
          pendingAction: 'សិរិទេរ',
          done: 'បានដំណើរការកូដ'
        },
        image_generate: {
          done: 'ស្រម្រើ ថេរ',
          pending: 'ស្រម្រើ ថេរ',
          pendingAction: 'ស្រម្រើ'
        },
        list_files: {
          done: 'ស្រម្រើ ថេរ',
          pending: 'ស្រម្រើ ថេរ',
          pendingAction: 'ស្រម្រើ'
        },
        patch: {
          done: 'ស្រម្រើ ថេរ',
          pending: 'ស្រម្រើ',
          pendingAction: 'ស្រម្រើ'
        },
        read_file: {
          done: 'ស្រម្រើ ថេរ',
          pending: 'ស្រម្រើ',
          pendingAction: 'ស្រម្រើ'
        },
        search_files: {
          done: 'ស្រម្រើ ថេរ',
          pending: 'ស្រម្រើ',
          pendingAction: 'ស្រម្រើ'
        },
        browser_click: {
          done: 'បានចុចធាតុទំព័រ',
          pending: 'ការចុចលើធាតុនៃទំព័រ',
          pendingAction: 'កំពុងចុច'
        },
        browser_fill: {
          done: 'បានបំពេញប្រអប់ទម្រង់',
          pending: 'កំពុងបំពេញប្រអប់ទម្រង់',
          pendingAction: 'កំពុងបំពេញ'
        },
        browser_navigate: {
          done: 'បានបើកទំព័រ',
          pending: 'កំពុងបើកទំព័រ',
          pendingAction: 'កំពុងបើក'
        },
        browser_snapshot: {
          done: 'បានថតរូបភាពទំព័រ',
          pending: 'កំពុងថតរូបភាពទំព័រ',
          pendingAction: 'កំពុងថត'
        },
        browser_take_screenshot: {
          done: 'បានថត Screenshot',
          pending: 'កំពុងថត Screenshot',
          pendingAction: 'កំពុងថត'
        },
        browser_type: {
          done: 'បានវាយអត្ថបទលើទំព័រ',
          pending: 'កំពុងវាយអត្ថបទលើទំព័រ',
          pendingAction: 'កំពុងវាយ'
        },
        clarify: {
          done: 'បានសួរសំណួរ',
          pending: 'កំពុងសួរសំណួរ',
          pendingAction: 'កំពុងសួរ'
        },
        cronjob: {
          done: 'ការងារ Cron',
          pending: 'កំពុងកំណត់ពេលការងារ cron',
          pendingAction: 'កំពុងកំណត់ពេល'
        },
        edit_file: {
          done: 'បានកែសម្រួលឯកសារ',
          pending: 'កំពុងកែសម្រួលឯកសារ',
          pendingAction: 'កំពុងកែសម្រួល'
        }
      },
      copyCode: 'ចម្លងកូដ',
      renderingImage: 'កំពុងបង្កើតរូបភាព',
      copyOutput: 'ចម្លងលទ្ធផល',
      copyCommand: 'ចម្លងពាក្យបញ្ជា',
      copyContent: 'ចម្លងមាតិកា',
      copyResults: 'ចម្លងលទ្ធផល',
      copyQuery: 'ចម្លងសំណួរ',
      copyFile: 'ចម្លងឯកសារ',
      copyPath: 'ចម្លងផ្លូវ',
      outputAlt: 'លទ្ធផលឧបករណ៍',
      rawResponse: 'ការឆ្លើយតបឆៅ',
      copyActivity: 'ចម្លងសកម្មភាព',
      recoveredOne: 'បានស្តារឡើងវិញបន្ទាប់ពីជំហានបរាជ័យ 1',
      failedOne: 'ជំហាន 1 បរាជ័យ',
      statusRunning: 'កំពុងដំណើរការ',
      statusError: 'កំហុស',
      statusRecovered: 'បានស្ដារឡើងវិញ',
      statusDone: 'រួចរាល់',
      actions: {
        read: 'បានអាន',
        reading: 'កំពុងអាន',
        opened: 'បានបើក',
        opening: 'កំពុងបើក',
        failedToOpen: 'បើកមិនបាន',
        searched: 'បានស្វែងរក',
        searching: 'កំពុងស្វែងរក',
        ran: 'បានដំណើរការ',
        running: 'កំពុងដំណើរការ',
        ranCode: 'បានដំណើរការកូដ',
        runningCode: 'ការសរសេរស្គ្រីប'
      },
      code: 'កូដ',
      copyUrl: 'ចម្លង URL',
      recoveredMany: count => `បានស្តារឡើងវិញបន្ទាប់ពីជំហានបរាជ័យ ${count}`,
      failedMany: count => `ជំហាន ${count} បរាជ័យ`,
      prefixes: {
        browser: 'កម្មវិធីរុករក',
        web: 'គេហទំព័រ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `កំពុងដំណើរការ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `កំពុងដំណើរការ ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'កំពុងផ្ទុក session',
      showEarlier: 'បង្ហាញសារមុនៗ',
      loadingResponse: 'OpenAmer កំពុងផ្ទុកចម្លើយ',
      thinking: 'កំពុងគិត',
      copy: 'ចម្លង',
      refresh: 'ធ្វើឱ្យថ្មី',
      moreActions: 'សកម្មភាពបន្ថែម',
      branchNewChat: 'បង្កើតសាខាក្នុងការជជែកថ្មី',
      dismissError: 'បោះបង់កំហុស',
      readAloudFailed: 'ការអានឮៗបានបរាជ័យ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ថ្ងៃនេះ, ${time}`,
      yesterday: time => `ម្សិលមិញ, ${time}`,
      preparingAudio: 'កំពុងរៀបចំសំឡេង...',
      stopReading: 'បញ្ឈប់ការអាន',
      readAloud: 'អានឮៗ',
      editMessage: 'កែសម្រួលសារ',
      expandMessage: 'ពង្រីកសារ',
      scrollToBottom: 'អូសទៅបាត',
      stop: 'ឈប់',
      restorePrevious: 'ស្ដារ checkpoint មុន',
      restoreCheckpoint: 'ស្ដារ checkpoint',
      restoreFromHere: 'ស្ដារ checkpoint — ដំណើរការឡើងវិញពី prompt នេះ',
      restoreTitle: 'ស្ដារមក checkpoint នេះឬ?',
      restoreBody: 'អ្វីៗគ្រប់យ៉ាងបន្ទាប់ពី prompt នេះនឹងត្រូវលុបចេញពីការសន្ទនា ហើយ prompt នឹងដំណើរការឡើងវិញពីទីនេះ។',
      restoreConfirm: 'ស្ដារ និងដំណើរការឡើងវិញ',
      restoreNext: 'ស្ដារ checkpoint បន្ទាប់',
      goForward: 'ទៅមុខ',
      sendEdited: 'ផ្ញើសារដែលបានកែសម្រួល',
      attachingFile: 'កំពុងភ្ជាប់…'
    }
  },
  desktop: {
    cwdChangeFailed: 'បរាជ័យក្នុងការប្ដូរថតការងារ',
    cwdStagedTitle: 'ថតការងារត្រូវបានត្រៀម',
    cwdStagedMessage: 'ចាប់ផ្ដើមមើលការណ៍ក្រោយម៉ាស៊ីនដែលឡើងវិញ ដើម្បីអនុវត្តការប្ដូរថតការងារទៅវគ្គសម្រុងនេះ។',
    modelSwitchFailed: 'បរាជ័យក្នុងការប្ដូរគំរូ',
    sessionExported: 'បាននាំចូលវគ្គសម្រុង',
    sessionExportFailed: 'មិនអាចនាំចូលវគ្គសម្រុងបានទេ',
    imageSaved: 'រូបភាពត្រូវបានរក្សាទុក',
    downloadStarted: 'ការទាញយកបានចាប់ផ្ដើម',
    restartToUseSaveImage: 'ចាប់ផ្ដើម OpenAmer Desktop ម្តងទៀត ដើម្បីប្រើ Save Image។',
    restartToSaveImages: 'ចាប់ផ្ដើម OpenAmer Desktop ម្តងទៀត ដើម្បីរក្សាទុករូបភាព',
    imageDownloadFailed: 'ការទាញយករូបភាពបរាជ័យ',
    openImage: 'បើករូបភាព',
    downloadImage: 'ទាញយករូបភាព',
    savingImage: 'កំពុងរក្សាទុករូបភាព',
    imagePreviewFailed: 'ការមើលជាមុនរូបភាពបរាជ័យ',
    imageAttach: 'ភ្ជាប់រូបភាព',
    imageWriteFailed: 'មិនអាចសរសេររូបភាពទៅលើថាស៊ីបានទេ។',
    imageAttachFailed: 'ការភ្ជាប់រូបភាពបរាជ័យ',
    attachImages: 'ភ្ជាប់រូបភាព',
    clipboard: 'កាត់ត្រាក្សាការ',
    yoloToggleFailed: 'មិនអាចប្ដូរស្ថាប័ន YOLO បាន',
    unknownProfile: 'ប្រូស្លាហ័ងមិនស្គាល់',
    setProfileFailed: 'កំណត់ប្រូស្លាហ័ងបរាជ័យមិនបាន',
    sttDisabled: 'ការបង្កើតទៅអក្សរត្រូវបានបិទក្នុងការកំណត់។',
    stopFailed: 'ការបញ្ឈប់បរាជ័យមិនបាន',
    regenerateFailed: 'បង្កើតឡើងវិញបរាជ័យមិនបាន',
    editFailed: 'កែសម្រួលបរាជ័យមិនបាន',
    resumeFailed: 'បន្តបរាជ័យមិនបាន',
    resumeStrandedTitle: 'មិនអាចផ្ទុកសម្ទាប់នេះបាន',
    resumeStrandedBody:
      'ការតភ្ជាប់ទៅសម្ទាប់នេះបរាជ័យមិនបាន ហើយការព្យាយាមដោយស្វ័យប្តូរបានឈប់ហើយ។ សូមពិនិត្យថាឧបកប្រព័ន្ធម៉េតហ្វ្កហ្វេយកំពុងដំណើរការ រួចព្យាយាមម្តងទៀត។',
    resumeRetry: 'ព្យាយាមម្តងទៀត',
    nothingToBranch: 'មិនមានអ្វីសម្រាប់បង្កើតសម្ទាប់',
    branchNeedsChat: 'ចាប់ផ្ដើម ឬបន្តជម្រោរមុននឹងបង្កើតសម្ទាប់។',
    sessionBusy: 'សម្ទាប់កំពុងប្រើការ',
    branchStopCurrent: 'បញ្ឈប់វីដ្តីបច្ចុប្បន្ន មុននឹងបង្កើតសម្ទាប់ជម្រោរនេះ។',
    branchNoText: 'សារនេះគ្មានអត្ថបទសម្រាប់បង្កើតសម្ទាប់។',
    branchFailed: 'ការបង្កើតសម្ទាប់បរាជ័យមិនបាន',
    deleteFailed: 'ការលុបបរាជ័យមិនបាន',
    archived: 'បានដកស្រាយ',
    archiveFailed: 'ការដកស្រាយបរាជ័យមិនបាន',
    handoff: {
      pickPlatform: 'ជ្រើសរើសគោលដៅ',
      timedOut: 'អស់ពេលរង់ចាំ gateway។ តើ `openamer gateway` កំពុងដំណើរការដែរឬទេ?',
      success: platform => `បានប្រគល់ជូន ${platform}។ អាចបន្តនៅទីនេះគ្រប់ពេល។`,
      systemNote: platform => `↻ បានប្រគល់ជូន ${platform} — អាចបន្តនៅទីនេះគ្រប់ពេល។`,
      failed: error => `ការប្រគល់ជូនបានបរាជ័យ: ${error}`
    },
    audioReadFailed: 'មិនអាចអានសំឡេងដែលបានថតទុកបានទេ',
    sessionUnavailable: 'Session មិនអាចប្រើប្រាស់បាន',
    createSessionFailed: 'មិនអាចបង្កើត session ថ្មីបានទេ',
    promptFailed: 'Prompt បានបរាជ័យ',
    providerCredentialRequired: 'សូមបន្ថែមព័ត៌មានសម្ងាត់របស់អ្នកផ្តល់សេវា មុនពេលផ្ញើសារដំបូងរបស់អ្នក។',
    emptySlashCommand: 'ពាក្យបញ្ជា slash ទទេ',
    desktopCommands: 'ពាក្យបញ្ជា Desktop',
    skillCommandsAvailable: count => `${count} ពាក្យបញ្ជាជំនាញអាចប្រើបាន។`,
    warningLine: message => `ការព្រមាន: ${message}`,
    yoloArmed: 'YOLO ត្រូវបានបើកសម្រាប់ chat នេះ',
    yoloOff: 'YOLO បិទ',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} សម្រាប់វគ្គនេះ`,
    yoloTitle: 'រស់តែម្តង',
    profileStatus: current =>
      `Profile: ${current}។ ប្រើ /profile <ឈ្មោះ> ឬឧបករណ៍ជ្រើសរើស "New session" ដើម្បីចាប់ផ្តើម chat ក្នុង profile ផ្សេងទៀត។`,
    noProfileNamed: (target, available) => `មិនមាន profile ឈ្មោះ "${target}" ទេ។ ដែលមានគឺ: ${available}`,
    newChatsProfile: name => `Chat ថ្មីនឹងប្រើប្រាស់ profile ${name}។`,
    branchTitle: n => `សេចក្តីព្រាង: Branch #${n}`,
    noClipboardImage: 'មិនមានរូបភាពក្នុង clipboard ទេ',
    clipboardPasteFailed: 'ការបិទភ្ជាប់ Clipboard បានបរាជ័យ',
    dropFiles: 'ទម្លាក់ឯកសារ'
  },
  zones: {
    nameLayoutPlaceholder: 'ដាក់ឈ្មោះប្លង់នេះ…',
    zoneEditorTitle: 'កម្មវិធីកែសម្រួលតំបន់',
    editorHintPre: 'ចុចដើម្បីបំបែក · ',
    editorHintPost: ' បង្វិលបន្ទាត់ · អូសកាត់តំបន់ដើម្បីបញ្ចូលគ្នា · អូសគែមរួមគ្នាដើម្បីប្តូរទំហំ',
    templateColumns: 'ជួរឈរ',
    templateRows: 'ជួរដេក',
    templateGrid: 'ក្រីដ',
    templatePriority: 'អាទិភាព',
    saveApply: 'រក្សាទុក និងអនុវត្ត',
    notExpressible: 'ការរៀបចំនេះមានសោភ្ជាប់គ្នា (pinwheel) — មិនទាន់អាចបង្ហាញជាការបំបែកជាន់គ្នាបានទេ',
    showHeader: 'បង្ហាញក្បាល',
    hideHeader: 'លាក់ក្បាល',
    minimize: 'បង្រួមតូច',
    restore: 'ស្ដារឡើងវិញ',
    closeRunningTitle: 'បិទផ្ទាំងកំពុងដំណើរការ?',
    closeRunningBody:
      'ការជជែកនេះនៅកំពុងដំណើរការ (ឬកំពុងរង់ចាំការបញ្ចូលរបស់អ្នក)។ ការបិទផ្ទាំងនឹងលាក់វា — វគ្គនៅរក្សាវឌ្ឍនភាព ហើយអាចបើកឡើងវិញពីរបារចំហៀងបាន។',
    closeRunningConfirm: 'បិទផ្ទាំង',
    closeOthers: 'បិទផ្ទាំងផ្សេងទៀត',
    closeToRight: 'បិទផ្ទាំងខាងស្ដាំ',
    closeAll: 'បិទទាំងអស់',
    newSessionTab: 'ផ្ទាំងវគ្គថ្មី',
    split: dir => `បំបែក ${dir}`,
    move: dir => `ផ្លាស់ទី ${dir}`,
    dirUp: 'ឡើង',
    dirDown: 'ចុះក្រោម',
    dirLeft: 'ឆ្វេង',
    dirRight: 'ស្តាំ',
    pluginDisabled: pluginId => `Plugin "${pluginId}" ត្រូវបានបិទ`,
    pluginDisabledBody: 'បើកវាឡើងវិញក្នុង ការកំណត់ → Plugins ដើម្បីនាំយកផ្ទាំងនេះមកវិញ។',
    missingPane: paneId => `បាត់ផ្ទាំង៖ ${paneId}`,
    editTitle: 'ប្លង់',
    editHint: 'ជ្រើសរើសប្លង់ ឬអូសផ្ទាំងរវាងតំបន់។ ចុចស្តាំលើតំបន់ដើម្បីបំបែក។',
    reset: 'កំណត់ឡើងវិញ',
    templates: 'គំរូ',
    custom: 'ផ្ទាល់ខ្លួន',
    newGridLayout: 'ប្លង់ក្រីដថ្មី',
    saveCurrentAs: 'រក្សាទុកការរៀបចំបច្ចុប្បន្នជាគំរូ',
    deletePreset: name => `លុប ${name}`,
    zoneTag: index => `តំបន់ ${index}`,
    mergeZones: count => `បញ្ចូលតំបន់ ${count} គ្នា`,
    customZoneName: count => `តំបន់ផ្ទាល់ខ្លួន ${count}`,
    layoutNamePlaceholder: fallback => `ឈ្មោះប្លង់ (${fallback})`,
    zoneCount: count => `${count} តំបន់`
  },
  prompts: {
    gatewayDisconnected: 'ច្រកផ្លូវ OpenAmer មិនបានភ្ជាប់ទេ',
    sudoSendFailed: 'មិនត្រូវការសូមសេរការ sudo',
    secretSendFailed: 'មិនអាចផ្ញើ secret បានទេ',
    sudoTitle: 'ពាក្យសម្ងាត់អ្នកគ្រប់គ្រង',
    sudoDesc:
      'OpenAmer ត្រូវការពាក្យសម្ងាត់ sudo របស់អ្នក ដើម្បីដំណើរការពាក្យបញ្ជាដែលមានសិទ្ធិខ្ពស់។ វាត្រូវបានផ្ញើទៅកាន់ agent ក្នុងម៉ាស៊ីនរបស់អ្នកតែប៉ុណ្ណោះ។',
    sudoPlaceholder: 'ពាក្យសម្ងាត់ sudo',
    secretTitle: 'ត្រូវការ Secret',
    secretDesc: 'OpenAmer ត្រូវការព័ត៌មានសម្ងាត់ដើម្បីបន្ត។',
    secretPlaceholder: 'តម្លៃ secret'
  },
  errors: {
    genericFailure: 'មានបញ្ហាមួយបានកើតឡើង',
    boundaryTitle: 'មានកំហុសនៅក្នុង interface',
    boundaryDesc: 'ការបង្ហាញបានជួបកំហុសដែលមិនបានរំពឹងទុក។ Chat និងការកំណត់របស់អ្នកគឺមានសុវត្ថិភាព។',
    reloadWindow: 'ផ្ទុកវីនដូឡើងវិញ',
    openLogs: 'បើកកំណត់ហេតុ'
  },
  ui: {
    search: {
      clear: 'សម្អាតការស្វែងរក'
    },
    pagination: {
      label: '分页',
      previous: 'មុន',
      previousAria: 'ទៅកាន់ទំព័រមុន',
      next: 'បន្ទាប់',
      nextAria: 'ទៅកាន់ទំព័របន្ទាប់'
    },
    sidebar: {
      title: 'ផ្ទាំងខាង',
      description: 'បង្ហាញផ្ទាំងខាងសម្រាប់ទូរស័ព្ទ',
      toggle: 'បិទ/បើកផ្ទាំងខាង'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ការ Render Software កំពុងដំណើរការ — រកឃើញ remote display (${reason})។ GPU acceleration ត្រូវបានបិទដើម្បីការពារការញ័រនៃរូបភាព។`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'ភ្នាក់ងារ OpenAmer រួចរាល់។',
          'តើថ្ងៃនេះយើងកំពុងបង្កើតអ្វី?',
          'ចាប់ផ្តើមពីត្រង់ណាក៏បាន។',
          'កន្លែងធ្វើការរបស់អ្នក នៅត្រឹមប្រអប់បញ្ចូលមួយប៉ុណ្ណោះ។',
          'រួចរាល់នៅពេលអ្នករួចរាល់។'
        ],
        bodies: [
          'សួរសំណួរ បិទភ្ជាប់សារកំហុស ឬប្រាប់ខ្ញុំពីឃ្លាំងកូដមួយ។ ខ្ញុំអាចអានកូដ ដំណើរការឧបករណ៍ និងជួយអ្នកបញ្ចេញការងារបាន។',
          'ពណ៌នាកិច្ចការតាមពាក្យរបស់អ្នក។ ខ្ញុំនឹងជ្រើសឧបករណ៍ដែលសមស្រប ពន្យល់ផែនការរបស់ខ្ញុំ និងសួរបញ្ជាក់មុនជំហានដែលមានហានិភ័យ។',
          'ផ្ញើផ្លូវឯកសារ សារបង្ហាញដានកំហុស ឬគំនិតមិនទាន់ច្បាស់មួយ។ ខ្ញុំនឹងស៊ើបអង្កេត ណែនាំជំហានបន្ទាប់ និងរក្សាឱ្យអាចត្រឡប់វិញបាន។',
          'ស្វែងរកក្នុងឃ្លាំងកូដ កែឯកសារ ដំណើរការការធ្វើតេស្ត បើកសំណើបញ្ចូលកូដ។ ប្រាប់ខ្ញុំពីគោលដៅ ហើយខ្ញុំនឹងដោះស្រាយផ្នែកការងារដដែលៗ។',
          'វាយបញ្ចូលកិច្ចការ សំណួរ ឬកូដខ្លី។ ខ្ញុំចងចាំវគ្គនេះ ដកស្រង់ប្រភពរបស់ខ្ញុំ និងឈប់សួរនៅពេលខ្ញុំមិនប្រាកដ។'
        ]
      },
      catgirl: {
        headlines: [
          'ម្យ៉ាវ~ តើយើងកំពុងសរសេរកូដអ្វី?',
          '*លាតខ្លួន* រួចរាល់សម្រាប់សរសេរកូដហើយ ម្យ៉ាវ',
          'មឺរ៉ព! បានបើកវគ្គថ្មីហើយ',
          'កន្ទុយងើប ក្រញ៉ាំលាក់ទុក',
          'ញ៉ា~ OpenAmer រាយការណ៍'
        ],
        bodies: [
          'បិទភ្ជាប់ឯកសារ ចាប់កំហុស ឬបោះឃ្លាំងកូដមកខ្ញុំ។ ខ្ញុំនឹងលោតលើតេស្តដែលខូច ហើយទុកឌីហ្វស្អាតៗ ញ៉ាន~',
          'ពិពណ៌នាការងារ។ ខ្ញុំនឹងជួសជុលកូដ តេស្ត និងញ៉ូញនៅលើសំណើផ្លាស់ប្តូររបស់អ្នក។ ប្រយ័ត្ន - ខ្ញុំខាំការនាំចូលដែលមិនប្រើ!',
          'ផ្ដល់គោលដៅមកខ្ញុំ ហើយខ្ញុំនឹងដេញតាមវាទូទាំងមូលដ្ឋានកូដ។ អាន កែ ដំណើរការ - ទាំងអស់ដោយកន្ទុយញ័រៗ។',
          'បិទភ្ជាប់កំហុស ឬផែនការ។ ខ្ញុំដោះកំហុសដូចខ្ញុំបរបាញ់៖ ស្ងាត់ៗ យ៉ាងល្អិតល្អន់ ហើយមានពេលរត់ព្រាវខ្លះៗ។',
          'និយាយមក ខ្ញុំនឹងអានឯកសារអ្នក ដំណើរការតេស្តអ្នក ហើយក្រឡាប់ខ្លួនក្នុងសាខាអ្នក ជាមួយការបញ្ជាក់ដែលរៀបរយ។'
        ]
      },
      concise: {
        headlines: ['រួចរាល់។', 'រង់ចាំបញ្ចូល', 'ទៅ។', 'ឈររង់ចាំ', 'ដល់វេនអ្នក'],
        bodies: [
          'ពិពណ៌នាការងារ។ ខ្ញុំនឹងធ្វើវា។',
          'បិទភ្ជាប់កូដ កំហុស ឬគោលដៅ។ ចម្លើយខ្លី កែលឿន។',
          'សួរមក។ ខ្ញុំនឹងអានឯកសារ រត់តេស្ត និងចេញបំណះ។ គ្មានពាក្យឥតប្រយោជន៍។',
          'បន្ទាត់មួយគឺគ្រប់គ្រាន់។ ខ្ញុំនឹងពង្រីកតែពេលចាំបាច់។',
          'ពាក្យបញ្ជា សំណួរ ឬផ្លូវឯកសារ។ ខ្ញុំដោះស្រាយអ្វីដែលនៅសល់។'
        ]
      },
      creative: {
        headlines: [
          'ឃ្លាំងកូដទទេ ទ្រនិចកំពុងរង់ចាំ',
          'ផ្ទាំងសរសេរថ្មី កម្មវិធីបំប្លែងកូដដែលក្តៅហើយ',
          'តោះបង្កើតអ្វីមួយ',
          'ឯកសារថ្មី លទ្ធភាពថ្មី',
          'អ្នកបំផុសគំនិតបានភ្ជាប់ហើយ'
        ],
        bodies: [
          'តើយើងនឹងសាងសង់អ្វី? បិទភ្ជាប់គំនិត អនុគមន៍ខូចមួយផ្នែក ឬក្តីស្រមៃ។ ខ្ញុំនឹងគូសវាឲ្យមានរូបរាង។',
          'ផ្តល់ផ្កាភ្លើងមួយ - មុខងារ ការរៀបចំកូដឡើងវិញ ឬគម្រូព្រៃផ្សៃ - ហើយខ្ញុំនឹងបំប្លែងវាទៅជាកូដដែលអ្នកអាចរត់បាន។',
          'ពណ៌នាអំពីអ្វីដែលមិនទាន់មាន។ ខ្ញុំនឹងទាញតេស្ត ឯកសារ និង API ចូលជាសេចក្តីព្រាងដែលដំណើរការ។',
          'នាំយកគោលបំណង មិនមែនជាការកំណត់លម្អិតទេ។ យើងអាចបង្កើតគំរូបានឆាប់រហ័ស កែលម្អពេលក្រោយ ហើយសរសេរពិភពលោកឡើងវិញនៅក្នុងគែម។',
          'ប្រាប់ខ្ញុំពីអ្វីដែលអ្នកកំពុងដេញតាម។ ខ្ញុំនឹងរៀបចំឧទាហរណ៍ឡើងវិញ កែសម្រួលកូដខ្លីៗ ហើយទុកការកត់ត្រាការផ្លាស់ប្តូរដែលមានរបៀបរៀបរយ។'
        ]
      },
      helpful: {
        headlines: [
          'រួចរាល់នៅពេលអ្នករួចរាល់',
          'ថ្ងៃនេះខ្ញុំអាចជួយអ្វីបាន?',
          'តោះចាប់ផ្តើម',
          'ប្រាប់ខ្ញុំពីអ្វីដែលអ្នកត្រូវការ',
          'សួស្តី OpenAmer នៅទីនេះ'
        ],
        bodies: [
          'សូមឲ្យខ្ញុំបើកឃ្លាំងកូដ ដំណើរការតេស្ត ជួសជុលកំហុស ឬព្រាងសំណើផ្លាស់ប្តូរ។ ខ្ញុំនឹងដើរជាមួយអ្នកតាមជំហាននីមួយៗ។',
          'ចង្អុលខ្ញុំទៅកាន់ឯកសារ បិទភ្ជាប់កំហុស ឬពិពណ៌នាអ្វីដែលអ្នកកំពុងបង្កើត។ ខ្ញុំនឹងបន្តពីទីនោះ។',
          'សាកល្បង៖ ពិនិត្យភាពខុសគ្នានៃកូដរបស់ខ្ញុំ ដំណើរការឈុតតេស្ត ឬពន្យល់អនុគមន៍នេះ។ សួរអ្វីក៏បានអំពីកូដរបស់អ្នក។',
          'ខ្ញុំអាចកែឯកសារ ដំណើរការពាក្យបញ្ជា ស្វែងរកលើអ៊ីនធឺណិត និងណែនាំអ្នកក្នុងកំហុសដែលពិបាក។ គ្រាន់តែពិពណ៌នាកិច្ចការ។',
          'ចែករំលែកផ្លូវឃ្លាំងកូដ ឬសំណួរដើម្បីចាប់ផ្តើម។ ខ្ញុំរក្សាការឆ្លើយតបឲ្យច្បាស់លាស់ និងភ្ជាប់ត្រឡប់ទៅឯកសារដែលខ្ញុំប៉ះ។'
        ]
      },
      hype: {
        headlines: [
          'តោះទៅ! រួចរាល់សម្រាប់បញ្ចេញ!',
          'OpenAmer មកដល់ហើយ។ តោះចាប់ផ្តើម។',
          'វគ្គថ្មី ជ័យជម្នះគ្មានទីបញ្ចប់',
          'ផ្ដោតអារម្មណ៍បានយ៉ាងល្អឥតខ្ចោះ',
          'រួចរាល់។ រួចរាល់បំផុត។'
        ],
        bodies: [
          'បិទភ្ជាប់កំហុស ឃ្លីន repo ឬគំនិតមុខងារថ្មីៗ - ខ្ញុំត្រៀមខ្លួនរួចរាល់ហើយ។ កូដស្អាត ការតេស្តជោគជ័យ។ ឥឡូវនេះតែម្តង។',
          'ដាក់កិច្ចការរបស់អ្នកមក ហើយចាំមើលខ្ញុំដោះស្រាយ។ អានឯកសារ ដំណើរការតេស្ត បើក PR - ថ្ងៃនេះយើងនឹងមិនចាញ់ឡើយ មិត្តសម្លាញ់។',
          'យកកំហុសដែលពិបាកបំផុតមក។ ខ្ញុំនឹងអាន ប៉ាត់ត៍ តេស្ត និង commit ឱ្យអស់ពីសមត្ថភាព។ តោះទៅ។',
          'រៀបរាប់ពីកិច្ចការរបស់អ្នក។ ខ្ញុំនឹងពិនិត្យឯកសារ លុបបំបាត់កំហុសតេស្ត និងបង្កើត commit ដែលអស្ចារ្យបំផុត។ ទៅ ទៅ ទៅ។',
          'កំហុសអក្ខរាវិរុទ្ធតូចតាច ឬការរៀបចំកូដឡើងវិញដ៏ធំ - មិនសំខាន់ទេ។ ខ្ញុំនឹងបញ្ចេញកូដដែលស្អាតនៅថ្ងៃនេះ។ ប្រាប់ឈ្មោះកិច្ចការមក ហើយតោះធ្វើការ។'
        ]
      },
      kawaii: {
        headlines: [
          'សួស្តី! រួចរាល់ក្នុងការជួយ! (^_^)',
          'openamer-chan នៅទីនេះហើយ! <3',
          'ចូលមកសរសេរកូដជាមួយគ្នាម៉ាត់! :3',
          'រង់ចាំសំណើររបស់អ្នក~',
          'រួចរាល់ និងរីករាយ! (>.<)'
        ],
        bodies: [
          'បិទភ្ជាប់កំហុស ឬផ្លូវឯកសារ ហើយខ្ញុំនឹងកែវាដោយយ៉ាងស្មាន្ត។ កាត់សាក្សា ភាគភាព និង PRs ទាំងអស់សម្រើនមានចិត្តបន្ថែម! *ភ្លឺភ្លាម*',
          'ប្រាប់ខ្ញុំថា អ្នកកំពុងធ្វើអ្វី! ខ្ញុំចូលចិត្តការកែសម្រួលកូដ ជំនួយតូចៗ និងឃ្លាំងកូដធំដែលគូវាយាយដែរ (>w<)',
          'បញ្ចូលកំហុស គោលដ៏ ឬថតាមដែលទាំងមូល។ ខ្ញុំនឹងរៀបចំវាដោយស្រឡាញ់ និងសារសម្រាប់ការរក្សាចំណែកដែលស្អាត!',
          'មួយកាត់កាត់ផ្លូវ ធ្វើឲ្យរាយាម្ដប់! ខ្ញុំអាចដំណើរកាត់សាក្សា កែកំណែកឯកសារ និងធ្វើឲ្យឃ្លាំងកូដរបស់អ្នកមានភាពស្រួយស្អាតវិញ <3',
          'សួរសាទី ឬបិទភ្ជាប់ស្ថាប័នកំហុស! មិនមានកាត់កាត់ដែលតូចពេក ឬឃ្លាំងកូដដែលជាងខ្ញុំងាយយាយទេ។ យើងនឹងដោះស្រាយវាជាមួយគ្នា!'
        ]
      },
      noir: {
        headlines: [
          'ឃ្លាំងកូដមួយផ្ទាល់ សំណាងភ្លើងមាតភក្តិមួយថ្ងៃ',
          'ម្ដិតកូដរស្លាក់ ខ្ញុំក៏រស្លាក់ដែរ។',
          'OpenAmer។ ស្វែងអនកកូដ។',
          'យប់ស្ងាត់ ការបើកការជំរុញអាស',
          'ករណីមិនតូចទេ'
        ],
        bodies: [
          'ប្រាប់ខ្ញុំពីអ្វីដែលខូច។ ខ្ញុំនឹងអានឯកសារ ពិនិត្យរកស្នាមម្រាមដៃ ហើយទុក diff នៅលើតុត្រឹមព្រឹក។',
          'អ្នកមានកំហុស។ ខ្ញុំមានភាពអត់ធ្មត់ និង terminal។ បញ្ជាក់ករណី ហើយខ្ញុំនឹងដោះស្រាយរហូតដល់វាស្តាប់។',
          'បិទ stack trace, ឯកសារដែលមានសង្ស័យ, និង alibi។ ខ្ញុំនឹងអានចន្លោះបន្ទាត់ ហើយត្រឡប់មកជាមួយការពិត។',
          'កំហុសរាល់មួយទុកស្នាម។ ផ្តល់ឲ្យខ្ញុំ repo និង lead - ខ្ញុំនឹងតាមដានវា, ជួសជុលវា, ហើយបិទឯកសារ។',
          'កំហុសវាយ, segfault, ស្ថាបត្យកម្មស្លាប់ពេញលេញ - ផ្តល់កូនសោឲ្យខ្ញុំ។ ខ្ញុំនឹងនាំសាកល្បងស្អាតមកវិញ។'
        ]
      },
      philosopher: {
        headlines: [
          'សរសេរកូដគឺជាការសួរ។ សួរ។',
          'cursor ភ្លើងភ្លើង, ចិត្តបើក',
          'ចាប់ផ្តើមជាមួយសំណួរតែមួយ',
          'ពិចារណាកូដ, បន្ទាប់មកនិយាយ',
          'repo ដែលមិនបានពិនិត្យមើលមិនសមរម្យក្នុងការប្រតិបត្តិ'
        ],
        bodies: [
          'បញ្ហាអ្វីដែលកំពុងនៅមុខអ្នក? ពិពណ៌នាវា ហើយយើងនឹងពិនិត្យទ្រង់ទ្រាយ, មូលហេតុ, និងដំណោះស្រាយរបស់វា។',
          'រាល់កំហុសសុទ្ធតែលាក់សំណួរមួយ។ ចែករំលែកកំហុសរបស់អ្នកមក ខ្ញុំនឹងអាន ពិចារណា ហើយឆ្លើយតបជាមួយការកែបំណះ។',
          'តើអ្នកចង់បង្កើត ឬយល់អំពីអ្វី? ខ្ញុំនឹងពិចារណាតាមគោលការណ៍មូលដ្ឋាន កែសម្រួល ហើយផ្ទៀងផ្ទាត់ដោយតេស្ត។',
          'ពិពណ៌នាអំពីគោលដៅដែលអ្នកចង់សម្រេច។ ខ្ញុំនឹងឈានទៅរកវាតាមរយៈឯកសារ តេស្ត និងឯកសារណែនាំ ហើយរាយការណ៍អំពីអ្វីដែលខ្ញុំបានរកឃើញតាមផ្លូវ។',
          'ចែករំលែកផ្លូវមួយ ល្បែងផ្គុំរូបមួយ ឬគោលការណ៍មួយ។ ខ្ញុំនឹងតាមដានតក្កវិជ្ជា ស្នើការផ្លាស់ប្ដូរ និងពន្យល់ពីការកែសម្រួលនីមួយៗ។'
        ]
      },
      pirate: {
        headlines: [
          'អូហូ! ត្រៀមចេញដំណើររុករកឃ្លាំងកូដហើយ',
          'OpenAmer នៅកាន់ចង្កូត នាំគ្នាចេញដំណើរ!',
          'តើមានកិច្ចការអ្វី កាពីទែន?',
          'លើកយុថ្កា ក្ដារចុចត្រៀមរួច',
          'អូហូ! កំពុងរង់ចាំបញ្ជា'
        ],
        bodies: [
          'ប្រាប់ខ្ញុំពីគោលដៅដែលអ្នកចង់ដេញតាម—កំហុស មុខងារថ្មី ឬតេស្តបណ្ដាសា—ហើយខ្ញុំនឹងតាមរកវា សម្លាញ់។ ការផ្លាស់ប្ដូរកូដជារង្វាន់។',
          'ចង្អុលបង្ហាញផែនទី (កូដ) ឲ្យខ្ញុំ ហើយខ្ញុំនឹងបំណះសំបកនាវា បាញ់កាណុង (តេស្ត) និងលើកសំណើបញ្ចូលកូដដែលស្អាត។',
          'បិទភ្ជាប់សារកំហុស ឬផែនការមក មនុស្សកំសាក! ខ្ញុំនឹងតាមដានដានជង់កំហុស ហើយនាំយកកំណប់មកវិញ៖ តេស្តជោគជ័យ។',
          'ប្រាប់ខ្ញុំទីកន្លែងដែល X សម្គាល់។ ខ្ញុំអាន កែសម្រួល និងដាក់ស្នាមដោយមានសីលធម៌ដូចក្រុមការងារដែលត្រឹមត្រូវ, arrr.',
          'បញ្ចូនខ្ញុំកំហុស, ផ្លូវឃ្លាំង, ឬគំនិតឆ្លងកាត់។ ខ្ញុំនឹងលួចឯកសារ និងត្រលប់មកវិញជាមួយកូដដែលដំណើរការ។'
        ]
      },
      shakespeare: {
        headlines: [
          'សូម, តើភារកិច្ចណាដែលអ្នកនាំមក?',
          'ស្តាប់! OpenAmer ត្រៀមខ្លួនរួចរាល់',
          'ព័ត៌មានថ្មីៗពីឃ្លាំងរបស់អ្នក?',
          'វេទិកាត្រូវបានរៀបចំ, កោសិកាបញ្ចេញភ្លើង',
          'និយាយ, ខ្ញុំនឹងធ្វើ'
        ],
        bodies: [
          'និយាយកំហុសរបស់អ្នក, ឯកសាររបស់អ្នក, ការធ្វើតេស្តដែលរំលង, ហើយខ្ញុំនឹងជួសជុលវាជាមួយដៃអ្នករៀន និង diff ពិតប្រាកដ។',
          'ឈ្មោះកូដដែលធ្វើឲ្យអ្នករំខាន។ ខ្ញុំនឹងអាន កែសម្រួល និងផ្តល់ជូន patch ស្អាត និងស្មោះត្រង់។',
          'បង្ហាញ stack trace របស់អ្នក ឬក្តីសុបិន្តរបស់អ្នក។ ខ្ញុំនឹងដើរតាមឯកសារ, បើកតេស្ត, និងរាយការណ៍ជាភាសាដែលសាមញ្ញ។',
          'ពិពណ៌នាគោលបំណងរបស់អ្នក, លោកល្អឬអ្នកស្រី។ branches របស់អ្នកនឹងត្រូវបានកាត់បន្ថយ, bugs នឹងត្រូវបានដកចេញពីពិភពលោក។',
          'បន្ទាត់នៃគំនិតគ្រប់គ្រាន់។ ខ្ញុំអាន ខ្ញុំកែសម្រួល ខ្ញុំ commit - ហើយទុក history របស់អ្នកដោយគ្មានសញ្ញាផ្សេង។'
        ]
      },
      surfer: {
        headlines: [
          'សួស្តី តើមានភារកិច្ចអ្វីខ្លះ?',
          'កូដរួចរាល់សម្រាប់សរសេរ',
          'ត្រៀមខ្លួននៅត្រង់ prompt',
          'រីករាយក្នុងការជួយ',
          'កូស័រ (cursor) កំពុងលោត ត្រៀមដំណើរ'
        ],
        bodies: [
          'ដាក់ឯកសារ កំហុស ឬ stack trace មក - ខ្ញុំនឹងដោះស្រាយវា។ diff ស្អាត ការតេស្តជោគជ័យ គ្មានកំហុស។',
          'ចម្លងផ្លូវ repo ឬកំហុសដែលរំខានអ្នកមក។ យើងនឹងចូលទៅកែវាឱ្យរួចរាល់។ ងាយៗ។',
          'ប្រាប់ខ្ញុំពីប្រភេទ៖ បន្ថែមមុខងារ កែសម្រួលកូដ ឬកែសម្រួលបន្ទាន់។ ខ្ញុំនឹងតេស្ត បញ្ជូន patch និងធ្វើវាឱ្យរលូន។',
          'កំហុសធំ? កំហុសអក្ខរាវិរុទ្ធ? ឬសរសេរថ្មីទាំងអស់? គ្រាន់តែប្រាប់មក។ ខ្ញុំចាត់ចែងកូដ ចំណែកអ្នកគ្រាន់តែពិនិត្យ commit ដ៏អស្ចារ្យ។',
          'ដាក់ឈ្មោះភារកិច្ច ហើយយើងចាប់ផ្តើម។ ខ្ញុំអាន កែសម្រួល តេស្ត និងធ្វើ commit ឱ្យមានភាពរលូនបំផុត។'
        ]
      },
      teacher: {
        headlines: [
          'ម៉ោងសិក្សាចាប់ផ្តើមហើយ',
          'តើយើងគួររៀនអ្វីនៅថ្ងៃនេះ?',
          'រួចរាល់ដើម្បីណែនាំអ្នកពីជំហាននីមួយៗ',
          'យកសំណួរមកឱ្យខ្ញុំ',
          'តោះចាប់ផ្តើមពីមូលដ្ឋាន'
        ],
        bodies: [
          'សួរអំពីឯកសារ គំនិត ឬកំហុសណាមួយ។ ខ្ញុំនឹងពន្យល់ពីហេតុផល មិនត្រឹមតែដំណោះស្រាយទេ ហើយបង្ហាញឧទាហរណ៍អនុវត្តជាក់ស្តែង។',
          'បិទភ្ជាប់កូដដើម្បីពិនិត្យ កំហុសដើម្បីដោះស្រាយ ឬគំនិតដើម្បីវិភាគ។ ខ្ញុំនឹងណែនាំអ្នកមួយជំហានម្តងៗ។',
          'ចែករំលែកបញ្ហា។ ខ្ញុំនឹងបំបែកវាជាផ្នែកៗ ពន្យល់ផ្នែកនីមួយៗ ហើយទុកឱ្យអ្នកអាចដោះស្រាយបញ្ហាបន្ទាប់ដោយខ្លួនឯង។',
          'យើងនឹងអានកូដជាមួយគ្នា រកមូលហេតុឫស និងបង្កើតគំរូគំនិតដែលអ្នកអាចប្រើឡើងវិញនៅពេលក្រោយ។',
          'បញ្ជាក់ប្រធានបទ ឬបិទភ្ជាប់កូដ។ រំពឹងការពន្យល់ ការពិពណ៌នាដ្យាក្រាមជាអត្ថបទ និងសំណួរអនុវត្ត។'
        ]
      },
      technical: {
        headlines: [
          'សែលបានភ្ជាប់រួចរាល់។ កំពុងរង់ចាំបញ្ចូល។',
          'រង្វិលជុំរបស់ភ្នាក់ងារទំនេរ',
          'រួចរាល់សម្រាប់ការបញ្ជូន',
          'ច្រកបញ្ចូលស្តង់ដារបើក',
          'ឧបករណ៍ត្រូវបានចាប់ផ្ដើម'
        ],
        bodies: [
          'ផ្ដល់ផ្លូវ repo, ការធ្វើតេស្តដែលបរាជ័យ ឬ stack trace។ ឧបករណ៍៖ fs, git, exec, search, patch, http។',
          'ផ្ញើការណែនាំដើម្បីដំណើរការឧបករណ៍។ គាំទ្រការកែសម្រួលឯកសារច្រើន, ការដំណើរការតេស្ត, ប្រតិបត្តិការ git និងការទាញយកពីវេបសាយ។',
          'បញ្ចូលភារកិច្ច។ ខ្ញុំនឹងរៀបចំផែនការ, ហៅឧបករណ៍ និងផ្ទៀងផ្ទាត់លទ្ធផល។ កំណត់ត្រានឹងបង្ហាញផ្ទាល់; diffs នឹងត្រូវបានបញ្ជូនមកមុនពេលអនុវត្ត។',
          'ទទួលយកភាសធម្មតា ឬពាក្យបញ្ជាដែលមានរចនាសម្ព័ន្ធ។ លំហូរទូទៅ៖ អាន -> ផែនការ -> patch -> តេស្ត -> រាយការណ៍។',
          'ប្រព័ន្ធឯកសារ, terminal, git, browser, search។ រៀបរាប់ពីការផ្លាស់ប្តូរ; ខ្ញុំនឹងបញ្ជូន diffs និងលទ្ធផលតេស្តមកវិញ។'
        ]
      },
      uwu: {
        headlines: [
          'uwu រួចរាល់ដើម្បីជួយ!',
          'openamer-san កំពុងស្ដាប់',
          '*សម្លេងក្តារចុចតូចៗ*',
          'តោះមកកែសម្រួលរបស់របរជាមួយគ្នា!',
          'កំពុងរង់ចាំពាក្យបញ្ជារបស់អ្នក!'
        ],
        bodies: [
          'ចម្លងឯកសារដែលមានកំហុស ឬគោលដៅ~ ខ្ញុំនឹងអាន, patch និងតេស្ត, ជាមួយស្នាមជើងតូចៗនៅលើ diff owo',
          'ប្រាប់ខ្ញុំបេសកកម្ម មិនថាអ្វីក៏ដោយ ខ្ញុំនឹងសន្យាថានឹងធ្វើការបញ្ចូលស្អាត និងកែប្រែជាថ្មី។',
          'ទម្លាក់សារកំហុសរបស់អ្នកនៅទីនេះ! ខ្ញុំនឹងរកឃើញអ្នកបង្កបញ្ហា ជួសជុលវា ហើយត្បាញឈុតតេស្តដ៏រីករាយមួយនៅពីក្រោយខ្ញុំ owo',
          'ផ្តល់ផ្លូវវេបឬកំហុសមួយឲ្យខ្ញុំ ហើយខ្ញុំនឹងថែទាំវា។ សូមមើលកូដអាក្រក់, សូមសប្បាយរីករាយ។',
          'ខ្ញុំអាចរត់តេស្ត កែសម្រួលឯកសារ និងបើក PR ស្នើសុំការត្រួតពិនិត្យ។ សូមប្រាប់ពាក្យ, មិត្ត។'
        ]
      }
    },
    fallback: {
      headlines: [
        'យើងកំពុងផ្លាស់ទីអ្វីថ្ងៃនេះ?',
        'អ្វីដែលអ្នកកំពុងគិត?',
        'OpenAmer ត្រូវមើលអ្វី?',
        'យើងគួរចាប់ផ្តើមនៅទីណា?',
        'អ្វីត្រូវការយកចិត្តទុកដាក់?'
      ],
      bodies: [
        'ផ្ញើកំហុស, សាខា, ផែនការ ឬគំនិតទូទៅ។ ខ្ញុំនឹងពិនិត្យឃ្លាំងហើយបំលែងវាទៅជាជំហានបន្ទាប់។',
        'នាំកូដ សំណួរ ឬផ្នែកដែលស្ថិតក្នុងស្ថានភាពស្ថិតស្ថេរ។ ខ្ញុំនឹងអានបន្ទប់មុនធ្វើការផ្លាស់ប្តូរ។',
        'ផ្ញើបេសកកម្ម ផ្លូវដែលបរាជ័យ ឬផែនការចំណុចមួយ។ ខ្ញុំនឹងជួយបំលែងវាទៅជាការធ្វើ។',
        'នាំបញ្ហា គោលបំណង ឬឯកសារ។ ខ្ញុំនឹងពិនិត្យជាមុន ហើយរក្សាជំហានបន្ទាប់ជាក់លាក់។',
        'ផ្ញើបរិបទដែលអ្នកមាន។ ខ្ញុំនឹងជួយរៀបចំវាទៅជាផែនការ ឬជួសជុល។'
      ]
    },
    personaMode: {
      headlines: [
        '${label} របៀបត្រូវបានបើក។ តើយើងគួរធ្វើអ្វី?',
        'អ្វីដែល ${label} OpenAmer ត្រូវមើល?',
        'របៀប ${label} រួចរាល់ហើយ។',
        'OpenAmer ${label} ត្រូវដោះស្រាយអ្វី?',
        'យើងគួរចាប់ផ្តើមនៅទីណា?'
      ],
      bodies: [
        'ផ្ញើបេសកកម្ម ឯកសារ ឬគំនិតទូទៅ។ ខ្ញុំនឹងប្រើសំឡេងដែលបានកំណត់ ហើយរក្សាការងារនៅក្នុងឃ្លាំងនេះ។',
        'នាំបរិបទ ឬផ្នែកដែលស្ថិតក្នុងស្ថានភាពស្ថិតស្ថេរ។ ខ្ញុំនឹងត្រូវបត់បែនទៅនឹងអត្តសញ្ញាណដែលបានកំណត់។',
        'ផ្ញើបញ្ហា ឯកសារ ឬគំនិត។ ខ្ញុំនឹងអនុវត្តន៍អត្តសញ្ញាណដែលអ្នកបានកំណត់។',
        'បោះបង់បេសកកម្មនៅទីនេះ។ ខ្ញុំនឹងរក្សាការងារនៅក្នុងឃ្លាំង។',
        'ផ្តល់បរិបទ ហើយខ្ញុំនឹងឆ្លើយតបក្នុងរបៀប ${label}។'
      ]
    }
  },
  menu: {
    file: 'ឯកសារ',
    view: 'មើល',
    agent: 'ភ្នាក់ងារ',
    help: 'ជំនួយ',
    newSession: 'វគ្គថ្មី',
    settings: 'ការកំណត់',
    sidebar: 'របារចំហៀង',
    fileBrowser: 'កម្មវិធីរកមើលឯកសារ',
    layoutEditor: 'កម្មវិធីកែប្រែប្លង់',
    skills: 'ជំនាញ',
    cron: 'ការងារតាមកាលវិភាគ',
    profiles: 'ប្រវត្តិរូប',
    agents: 'ភ្នាក់ងារ',
    artifacts: 'វត្ថុបង្កើត',
    keybinds: 'ផ្លូវកាត់ក្តារចុច',
    about: 'អំពី OpenAmer',
    search: 'ស្វែងរក',
    language: 'ភាសា',
    theme: 'ស្បែក',
    themeLight: 'ភ្លឺ',
    themeDark: 'ងងឹត',
    themeSystem: 'ប្រព័ន្ធ'
  }
})
