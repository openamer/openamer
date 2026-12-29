import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ml — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ml = defineLocale({
  settings: {
    model: {
      model: 'മോഡൽ',
      applying: 'പ്രയോഗിക്കുന്നു...',
      defaultsLabel: 'ഡിഫോൾട്ടുകൾ',
      reasoning: 'റീസണിംഗ്',
      reasoningOff: 'ഓഫ്',
      defaultsFailed: 'മോഡൽ ഡിഫോൾട്ടുകൾ സേവ് ചെയ്യാനായില്ല',
      auxiliaryTitle: 'സഹായ മോഡലുകൾ',
      resetAllToMain: 'എല്ലാം പ്രധാന മോഡലിലേക്ക് പുനഃസജ്ജമാക്കുക',
      auxiliaryDesc:
        'സഹായ ജോലികൾ സ്ഥിരസ്ഥിതിയായി പ്രധാന മോഡലിൽ പ്രവർത്തിക്കും. ഓവർറൈഡ് ചെയ്യാൻ ഏതെങ്കിലും ജോലിക്ക് പ്രത്യേക മോഡൽ നൽകുക.',
      setToMain: 'പ്രധാന മോഡലിലേക്ക് സജ്ജമാക്കുക',
      change: 'മാറ്റുക',
      autoUseMain: 'ഓട്ടോ · പ്രധാന മോഡൽ ഉപയോഗിക്കുക',
      providerDefault: '(പ്രൊവൈഡർ ഡിഫോൾട്ട്)',
      fallbackAdd: 'ഫാൾബാക്ക് ചേർക്കുക',
      fallbackEmpty: 'ഫാൾബാക്ക് മോഡലുകളില്ല — അത് പരാജയപ്പെടാത്ത പക്ഷം ഡിഫോൾട്ട് മോഡൽ ഉപയോഗിക്കും.',
      notInCatalog: 'ഈ പ്രൊവൈഡറുടെ മോഡൽ ലിസ്റ്റിൽ ഇതില്ല — കോളുകൾ ബാക്കപ്പിലേക്ക് പോയേക്കാം.',
      tasks: {
        vision: {
          label: 'വിഷൻ',
          hint: 'ചിത്ര വിശകലനം'
        },
        web_extract: {
          label: 'വെബ് എക്സ്ട്രാക്ട്',
          hint: 'പേജ് സംഗ്രഹം'
        },
        compression: {
          label: 'കംപ്രഷൻ',
          hint: 'കോൺടെക്സ്റ്റ് ചുരുക്കൽ'
        },
        skills_hub: {
          label: 'സ്കിൽ ഹബ്',
          hint: 'സ്കിൽ തിരയൽ'
        },
        approval: {
          label: 'അനുമതി',
          hint: 'സ്മാർട്ട് ഓട്ടോ-അനുമതി'
        },
        mcp: {
          hint: 'MCP ടൂൾ റൂട്ടിംഗ്',
          label: 'MCP'
        },
        title_generation: {
          label: 'ശീർഷക നിർമ്മാണം',
          hint: 'സെഷൻ ശീർഷകങ്ങൾ'
        },
        curator: {
          label: 'ക്യൂറേറ്റർ',
          hint: 'സ്കിൽ ഉപയോഗ അവലോകനം'
        }
      },
      loading: 'മോഡൽ കോൺഫിഗറേഷൻ ലോഡ് ചെയ്യുന്നു...',
      appliesDesc:
        'പുതിയ സെഷനുകളിൽ ബാധകമാകും. നിലവിലെ ചാറ്റിന്റെ മോഡൽ ഉടൻ മാറ്റാൻ സന്ദേശ രചനാഭാഗത്തിലെ മോഡൽ തിരഞ്ഞെടുപ്പ് ഉപയോഗിക്കുക.',
      provider: 'ദാതാവ്',
      moaDesc:
        'Mixture of Agents പ്രോവൈഡറിലേക്ക് മോഡലുകളായി കാണിക്കുന്ന പേരുകളുള്ള പ്രിസെറ്റുകൾ ക്രമീകരിക്കുക. ആഗ്രിഗേറ്റർ ആണ് പ്രവർത്തിക്കുന്ന മോഡൽ - ടൂൾ ലൂപ്പിലെ ഓരോ ഘട്ടവും അത് ഓടിക്കുന്നു, റണ്നിലെ മിക്കപ്പോഴും ചെലവും അതിന്റെ പ്രോവൈഡറിന് ബിൽ ചെയ്യുന്നു.',
      staleAux: (count, names, provider) =>
        `${count} സഹായ ടാസ്ക്${count === 1 ? '' : 's'} (${names}) യുടെ ${provider} ലാണ് തുടരുന്നത്, നിങ്ങളുടെ പ്രധാന മോഡലിൽ അല്ല.`,
      otherProviders: 'മറ്റ് പ്രോവൈഡറുകൾ',
      setDefault: 'ഡിഫോൾട്ടായി സജ്ജറ്റ് ചെയ്യുക',
      addPreset: 'പ്രിസെറ്റ് ചേർക്കുക',
      addReference: 'റഫറൻസ് മോഡൽ ചേർക്കുക',
      aggregator: 'ആഗ്രിഗേറ്റർ'
    },
    providers: {
      connectAccount: 'ഒരു അക്കൗണ്ട് ബന്ധിപ്പിക്കുക',
      haveApiKey: 'പകരം API കീ ഉണ്ടോ?',
      intro:
        'സബ്സ്ക്രിപ്ഷൻ ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക — പകർത്താൻ API കീ ഇല്ല. OpenAmer നിങ്ങൾക്കായി ബ്രൗസർ സൈൻ-ഇൻ ഇവിടെ ആപ്പിൽത്തന്നെ നടത്തും.',
      connected: 'ബന്ധിപ്പിച്ചു',
      collapse: 'ചുരുക്കുക',
      connectAnother: 'മറ്റൊരു പ്രൊവൈഡർ ബന്ധിപ്പിക്കുക',
      otherProviders: 'മറ്റ് പ്രൊവൈഡർമാർ',
      disconnect: 'ബന്ധം വിച്ഛേദിക്കുക',
      disconnectInTerminal: 'വിച്ഛേദിക്കുക (ടെർമിനലിൽ നീക്കംചെയ്യൽ കമാൻഡ് പ്രവർത്തിപ്പിക്കുന്നു)',
      removedTitle: 'അക്കൗണ്ട് നീക്കംചെയ്തു',
      noProviderKeys: 'പ്രൊവൈഡർ API കീകൾ ലഭ്യമല്ല.',
      searchKeys: 'പ്രൊവൈഡർമാരെ തിരയുക…',
      noKeysMatch: 'നിങ്ങളുടെ തിരയലുമായി പൊരുത്തപ്പെടുന്ന പ്രൊവൈഡർമാരില്ല.',
      localEndpoint: {
        title: 'പ്രാദേശിക / ഇഷ്ടാനുസൃത എൻഡ്പോയിന്റ്',
        description:
          'OpenAmer-നെ OpenAI-യുമായി പൊരുത്തപ്പെടുന്ന ഏതെങ്കിലും എൻഡ്പോയിന്റിലേക്ക് ചൂണ്ടിക്കാണിക്കുക (Zyphra, vLLM, llama.cpp, Ollama, മുതലായവ).'
      },
      loading: 'പ്രൊവൈഡർമാരെ ലോഡ് ചെയ്യുന്നു...',
      removeConfirm: provider => `${provider} നീക്കം ചെയ്യണോ?`,
      removeExternalGeneric: provider =>
        `${provider} അതിന്റെ സ്വന്തം CLI വഴിയാണ് നിയന്ത്രിക്കുന്നത് — അവിടെ നിന്ന് നീക്കം ചെയ്യുക.`,
      removeKeyManaged: provider =>
        `${provider} ഒരു API കീ ഉപയോഗിച്ചാണ് സജ്ജീകരിച്ചിരിക്കുന്നത്. API കീകളിൽ നിന്ന് അത് നീക്കം ചെയ്യുക.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} വിച്ഛേദിക്കണോ? പ്രവേശനവിവരം മായ്‌ക്കാൻ ഇത് ടെർമിനലിൽ "${command}" പ്രവർത്തിപ്പിക്കും.`,
      removeTerminalRunning: provider => `ടെർമിനലിൽ ${provider} വിച്ഛേദിക്കൽ പ്രവർത്തിപ്പിക്കുന്നു…`,
      removedMessage: provider => `${provider} നീക്കം ചെയ്തു.`,
      failedRemove: provider => `${provider} നീക്കം ചെയ്യാനായില്ല`
    },
    closeSettings: 'ക്രമീകരണങ്ങൾ അടയ്ക്കുക',
    exportConfig: 'കോൺഫിഗ് എക്സ്പോർട്ട് ചെയ്യുക',
    importConfig: 'കോൺഫിഗ് ഇമ്പോർട്ട് ചെയ്യുക',
    resetToDefaults: 'ഡിഫോൾട്ടുകളിലേക്ക് പുനഃസജ്ജമാക്കുക',
    resetConfirm: 'എല്ലാ ക്രമീകരണങ്ങളും OpenAmer ഡിഫോൾട്ടുകളിലേക്ക് പുനഃസജ്ജമാക്കണോ?',
    exportFailed: 'എക്സ്പോർട്ട് പരാജയപ്പെട്ടു',
    resetFailed: 'റീസെറ്റ് പരാജയപ്പെട്ടു',
    nav: {
      providers: 'പ്രൊവൈഡർമാർ',
      providerAccounts: 'അക്കൗണ്ടുകൾ',
      providerApiKeys: 'API കീകൾ',
      providerCustomEndpoints: 'കസ്റ്റം എൻഡ്പോയിന്റുകൾ',
      gateway: 'ഗേറ്റ്വേ',
      apiKeys: 'ടൂളുകളും കീകളും',
      keybinds: 'കീബോർഡ് കുറുക്കുവഴികൾ',
      keysTools: 'ടൂളുകൾ',
      keysSettings: 'ക്രമീകരണങ്ങൾ',
      archivedChats: 'ആർക്കൈവ് ചെയ്ത ചാറ്റുകൾ',
      about: 'കുറിച്ച്',
      billing: 'ബില്ലിംഗ്',
      notifications: 'അറിയിപ്പുകൾ',
      plugins: 'പ്ലഗിനുകൾ',
      mcp: 'MCP',
      groups: {
        chat: 'ചാറ്റും ഉത്തരങ്ങളും',
        connect: 'ആക്സസും കീകളും',
        behavior: 'പെരുമാറ്റം',
        surface: 'ഇന്റർഫേസ്',
        system: 'സിസ്റ്റം'
      },
      appearanceViews: {
        display: 'ഡിസ്പ്ലേ',
        language: 'ഭാഷ',
        pet: 'കൂട്ടാളി',
        theme: 'തീം'
      },
      modelViews: {
        main: 'പ്രധാന മോഡൽ',
        fallback: 'ഫോൾബാക്ക് മോഡലുകൾ',
        auxiliary: 'സഹായ മോഡലുകൾ',
        subagents: 'സബ്എജന്റുകൾ',
        moa: 'ഏജന്റുകളുടെ മിശ്രിതം'
      }
    },
    plugins: {
      title: 'ഡെസ്ക്ടോപ്പ് പ്ലഗിനുകൾ',
      blurb:
        'ഈ ആപ്പിൽ ലോഡ് ചെയ്ത UI എക്സ്റ്റൻഷനുകൾ — ബിൽഡിനൊപ്പം ബണ്ടിൽ ചെയ്തതോ, desktop-plugins ഫോൾഡറിലേക്ക് ഇട്ടതോ (OpenAmer എഴുതുന്നവ ഉൾപ്പെടെ). പ്ലഗിൻ പ്രവർത്തനരഹിതമാക്കിയാൽ അത് തത്സമയം അൺലോഡ് ചെയ്യും, പുനരാരംഭങ്ങളിലും നിലനിൽക്കും.',
      openFolder: 'പ്ലഗിൻ ഫോൾഡർ തുറക്കുക',
      rescan: 'വീണ്ടും സ്കാൻ ചെയ്യുക',
      reveal: 'ഫയൽ മാനേജറിൽ കാണിക്കുക',
      enable: 'പ്രവർത്തനക്ഷമമാക്കുക',
      disable: 'പ്രവർത്തനരഹിതമാക്കുക',
      failed: 'പരാജയപ്പെട്ടു',
      empty: 'ഇതുവരെ ഡെസ്ക്ടോപ്പ് പ്ലഗിനുകൾ ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ല.',
      kinds: {
        bundled: 'ബണ്ടിൽ ചെയ്തത്',
        disk: 'ഡിസ്കിൽ',
        runtime: 'റൺടൈം'
      },
      count: n => `${n} ഇൻസ്റ്റാൾ ചെയ്തു`,
      manage: 'ഏജന്റ് പ്ലഗിനുകൾ നിയന്ത്രിക്കുക'
    },
    notifications: {
      title: 'അറിയിപ്പുകൾ',
      intro:
        'ഇൻ-ആപ്പ് ടോസ്റ്റുകളിൽ നിന്ന് വേറിട്ട, നേറ്റീവ് ഡെസ്ക്ടോപ്പ് അറിയിപ്പുകൾ. ഇവ ഉപകരണത്തിന് പ്രാദേശികമാണ് — ഓരോ കമ്പ്യൂട്ടറും അതിന്റെ സ്വന്തം ക്രമീകരണങ്ങൾ സൂക്ഷിക്കുന്നു.',
      enableAll: 'അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കുക',
      enableAllDesc: 'മാസ്റ്റർ സ്വിച്ച്. ചുവടെയുള്ള എല്ലാ അറിയിപ്പുകളും നിശ്ശബ്ദമാക്കാൻ ഇത് ഓഫ് ചെയ്യുക.',
      focusedHint: 'OpenAmer പിന്നണിയിൽ ഇരിക്കുമ്പോൾ മാത്രമേ പൂർത്തീകരണ അലേർട്ടുകൾ വരുന്നത്.',
      kinds: {
        approval: {
          label: 'അംഗീകാരം ആവശ്യമാണ്',
          description: 'അംഗീകരിക്കാനോ നിരസിക്കാനോ ഒരു കമാൻഡ് കാത്തിരിക്കുന്നു.'
        },
        input: {
          label: 'ഇൻപുട്ട് ആവശ്യമാണ്',
          description: 'OpenAmer ഒരു ചോദ്യം ചോദിച്ചു, അല്ലെങ്കിൽ ഒരു പാസ്വേഡോ രഹസ്യമോ ആവശ്യമുണ്ട്.'
        },
        turnDone: {
          label: 'പ്രതികരണം തയ്യാറാണ്',
          description: 'OpenAmer പിന്നണിയിൽ ഇരിക്കുമ്പോൾ ഒരു ടേൺ പൂർത്തിയായി.'
        },
        turnError: {
          label: 'ടേൺ പരാജയപ്പെട്ടു',
          description: 'ഒരു ടേൺ പിശകോടെ അവസാനിച്ചു.'
        },
        backgroundDone: {
          label: 'പിന്നണി ടാസ്ക് പൂർത്തിയായി',
          description: 'പിന്നണിയിലേക്ക് മാറ്റിയ ഒരു ടെർമിനൽ കമാൻഡ് പൂർത്തിയായി.'
        },
        credits: {
          label: 'ക്രെഡിറ്റ് അലേർട്ടുകൾ',
          description: 'ക്രെഡിറ്റ് ആക്സസ് താൽക്കാലികമായി നിർത്തി അല്ലെങ്കിൽ പുനഃസ്ഥാപിച്ചു.'
        }
      },
      test: 'ടെസ്റ്റ് അറിയിപ്പ് അയയ്ക്കുക',
      testTitle: 'OpenAmer',
      testBody: 'അറിയിപ്പുകൾ പ്രവർത്തിക്കുന്നു.',
      testSent:
        'ടെസ്റ്റ് അയച്ചു. ഒന്നും കാണുന്നില്ലെങ്കിൽ, നിങ്ങളുടെ OS അറിയിപ്പ് അനുമതികളും ഫോക്കസ്/ഡു നോട്ട് ഡിസ്റ്റർബും പരിശോധിക്കുക.',
      testUnsupported: 'ഈ സിസ്റ്റം നേറ്റീവ് അറിയിപ്പുകൾ പിന്തുണയ്ക്കുന്നില്ല.',
      completionSoundTitle: 'പൂർത്തീകരണ ശബ്ദം',
      completionSoundDesc:
        'ഒരു ഏജന്റ് ടേൺ പൂർത്തിയാകുമ്പോൾ കളിക്കും. ഒരു പ്രീസെറ്റ് തിരഞ്ഞെടുത്ത് ഇവിടെ പ്രിവ്യൂ ചെയ്യുക.',
      completionSoundPreview: 'പ്രിവ്യൂ'
    },
    sections: {
      model: 'മോഡൽ',
      chat: 'ചാറ്റ്',
      appearance: 'രൂപം',
      workspace: 'വർക്ക്സ്പേസ്',
      safety: 'സുരക്ഷ',
      memory: 'മെമ്മറിയും സന്ദർഭവും',
      voice: 'ശബ്ദം',
      advanced: 'വിപുലമായവ'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop-നെക്കുറിച്ച്',
      config: 'ക്രമീകരണങ്ങൾ തിരയുക...',
      gateway: 'ഗേറ്റ്വേ കണക്ഷൻ...',
      keys: 'API കീകൾ തിരയുക...',
      mcp: 'MCP സെർവറുകൾ തിരയുക...',
      sessions: 'ആർക്കൈവ് ചെയ്ത സെഷനുകൾ തിരയുക...'
    },
    modeOptions: {
      light: {
        label: 'ലൈറ്റ്',
        description: 'തെളിച്ചമുള്ള ഡെസ്ക്ടോപ്പ് പ്രതലങ്ങൾ'
      },
      dark: {
        label: 'ഡാർക്ക്',
        description: 'കുറഞ്ഞ തിളക്കമുള്ള വർക്ക്സ്പേസ്'
      },
      system: {
        label: 'സിസ്റ്റം',
        description: 'OS രൂപം പിന്തുടരുക'
      }
    },
    appearance: {
      title: 'രൂപം',
      intro:
        'ഇവ ഡെസ്ക്ടോപ്പിന് മാത്രമുള്ള ഡിസ്പ്ലേ മുൻഗണനകളാണ്. മോഡ് തെളിച്ചം നിയന്ത്രിക്കുന്നു; തീം ആക്സന്റ് പാലറ്റും ചാറ്റ് പ്രതല സ്റ്റൈലിംഗും നിയന്ത്രിക്കുന്നു.',
      colorMode: 'നിറ മോഡ്',
      colorModeDesc: 'ഒരു നിശ്ചിത മോഡ് തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ OpenAmer നിങ്ങളുടെ സിസ്റ്റം ക്രമീകരണം പിന്തുടരട്ടെ.',
      toolViewTitle: 'ടൂൾ കോൾ ഡിസ്പ്ലേ',
      toolViewDesc:
        'പ്രൊഡക്ട് അസംസ്കൃത ടൂൾ പേലോഡുകൾ മറയ്ക്കുന്നു; ടെക്നിക്കൽ പൂർണ്ണ ഇൻപുട്ട്/ഔട്ട്പുട്ട് കാണിക്കുന്നു.',
      uiScaleTitle: 'UI സ്കെയിൽ',
      translucencyTitle: 'വിൻഡോ സുതാര്യത',
      translucencyDesc: 'മുഴുവൻ വിൻഡോയിലൂടെയും നിങ്ങളുടെ ഡെസ്ക്ടോപ്പ് കാണുക. macOS, Windows എന്നിവയിൽ മാത്രം.',
      backdropTitle: 'ചാറ്റ് പശ്ചാത്തലം',
      backdropDesc: 'സംഭാഷണത്തിന് പിന്നിലെ മങ്ങിയ പ്രതിമാ ചിത്രം.',
      embedsTitle: 'ഇൻലൈൻ എംബെഡുകൾ',
      embedsDesc:
        'മൂന്നാംകക്ഷി സൈറ്റുകളിൽ നിന്ന് (YouTube, X, …) സമ്പന്ന പ്രിവ്യൂകൾ ലോഡ് ചെയ്യുന്നു. ചോദിക്കുക ഓരോന്നിനും അനുവദിക്കുന്നതുവരെ പ്ലേസ്ഹോൾഡർ കാണിക്കും; എപ്പോഴും അവ സ്വയമേവ ലോഡ് ചെയ്യും; ഓഫ് സാധാരണ ലിങ്കുകൾ നിലനിർത്തും.',
      embedsAsk: 'ചോദിക്കുക',
      embedsAlways: 'എപ്പോഴും',
      embedsOff: 'ഓഫ്',
      product: 'പ്രൊഡക്ട്',
      productDesc: 'സംക്ഷിപ്ത സാരാംശങ്ങളോടെ മനുഷ്യസൗഹൃദ ടൂൾ പ്രവർത്തനം.',
      technical: 'ടെക്നിക്കൽ',
      technicalDesc: 'അസംസ്കൃത ടൂൾ ആർഗുമെന്റുകൾ/ഫലങ്ങളും താഴ്ന്ന നിലയിലുള്ള വിശദാംശങ്ങളും ഉൾപ്പെടുത്തുക.',
      themeTitle: 'തീം',
      themeDesc: 'ഡെസ്ക്ടോപ്പ് പാലറ്റുകൾ മാത്രം. തിരഞ്ഞെടുത്ത മോഡ് മുകളിൽ പ്രയോഗിക്കുന്നു.',
      installTitle: 'VS Code-ൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യുക',
      installDesc:
        'അതിന്റെ നിറ തീം ഡെസ്ക്ടോപ്പ് പാലറ്റിലേക്ക് പരിവർത്തനം ചെയ്യാൻ ഒരു Marketplace എക്സ്റ്റൻഷൻ ഐഡി (ഉദാ. dracula-theme.theme-dracula) പേസ്റ്റ് ചെയ്യുക.',
      installButton: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
      installing: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നു…',
      installError: 'ആ തീം ഇൻസ്റ്റാൾ ചെയ്യാനായില്ല.',
      removeTheme: 'തീം നീക്കം ചെയ്യുക',
      importedBadge: 'ഇമ്പോർട്ട് ചെയ്തത്',
      pet: {
        title: 'പെറ്റ്',
        intro:
          'OpenAmer ചെയ്യുന്ന കാര്യങ്ങളോട് പ്രതികരിക്കുന്ന ഒരു അനിമേറ്റഡ് പെറ്റ്ഡെക്സ് മസ്കറ്റിനെ ദത്തെടുക്കൂ — ടൂളുകൾ പ്രവർത്തിക്കുമ്പോൾ ഓടുകയും, വിജയത്തിൽ ആഘോഷിക്കുകയും, പിശകുകളിൽ സങ്കടപ്പെടുകയും ചെയ്യും.',
        restartHint:
          'പെറ്റുകൾക്ക് ഒരു ക്വിക്ക് റീസ്റ്റാർട്ട് ആവശ്യമാണ് — ഈ ഫീച്ചർ ചേർക്കുന്നതിന് മുമ്പാണ് ആപ്പ് ആരംഭിച്ചത്. OpenAmer ക്വിറ്റ് ചെയ്ത് വീണ്ടും തുറന്ന ശേഷം ഇവിടെ വരിക.',
        on: 'ഓൺ',
        off: 'ഓഫ്',
        scaleTitle: 'വലിപ്പം',
        scaleDesc: 'ഫ്ലോട്ടിംഗ് മസ്കറ്റിന്റെ വലിപ്പം മാറ്റുക. ഇത് എല്ലായിടത്തും ഉടൻ പ്രയോഗിക്കപ്പെടും.',
        roamTitle: 'റോം',
        roamDesc: 'ആപ്പ് ഉപയോഗിക്കാത്ത സമയത്ത് പെറ്റിനെ വിൻഡോയിലൂടെ സ്വതന്ത്രമായി നടക്കാൻ അനുവദിക്കുക.',
        chooseTitle: 'ഒരു പെറ്റിനെ തിരഞ്ഞെടുക്കുക',
        chooseDesc: 'ഒന്നിനെ തിരഞ്ഞെടുക്കുന്നത് അത് ഇൻസ്റ്റാൾ ചെയ്യുകയും (ആവശ്യമെങ്കിൽ) സജീവമാക്കുകയും ചെയ്യും.',
        searchPlaceholder: 'പെറ്റുകളെ തിരയുക...',
        unreachable:
          'പെറ്റ്ഡെക്സ് ഗാലറിയെ ബന്ധിപ്പിക്കാൻ കഴിഞ്ഞില്ല. നിങ്ങളുടെ കണക്ഷൻ പരിശോധിച്ച് ഈ പേജ് വീണ്ടും തുറക്കുക.',
        noMatch: query => `"${query}" എന്നതിനോട് യോജിക്കുന്ന പെറ്റുകൾ ഇല്ല.`,
        installedTag: 'ഇൻസ്റ്റാൾ ചെയ്തു',
        generatedTag: 'ജനറേറ്റ് ചെയ്തു',
        countCapped: (cap, total) => `${cap} / ${total} കാണിക്കുന്നു — ചുരുക്കാൻ ടൈപ്പ് ചെയ്യുക.`,
        count: n => `${n} വളർത്തുമൃഗം${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} അൺഇൻസ്റ്റാൾ ചെയ്യുക`,
        delete: name => `${name} നീക്കം ചെയ്യുക`,
        deleteTitle: name => `${name} നീക്കം ചെയ്യണോ?`,
        deleteBody: 'ഇത് പെറ്റിനെ ശാശ്വതമായി നീക്കം ചെയ്യുന്നു — ഇത് വീണ്ടും ഇൻസ്റ്റാൾ ചെയ്യാൻ കഴിയില്ല.',
        deleteConfirm: 'നീക്കം ചെയ്യുക',
        rename: name => `${name} പുനർനാമകരണം ചെയ്യുക`,
        renameTitle: 'പെറ്റിന്റെ പേര് മാറ്റുക',
        renamePlaceholder: 'നിങ്ങളുടെ പെറ്റിന് പേരിടുക',
        renameSave: 'സേവ് ചെയ്യുക',
        exportPet: name => `${name} കയറ്റുമതി ചെയ്യുക`,
        adoptFailed: slug => `${slug}-നെ ദത്തെടുക്കാൻ കഴിഞ്ഞില്ല`,
        uninstallFailed: slug => `${slug} അൺഇൻസ്റ്റാൾ ചെയ്യാൻ കഴിഞ്ഞില്ല`,
        renameFailed: slug => `${slug}-ന്റെ പേര് മാറ്റാൻ കഴിഞ്ഞില്ല`,
        exportFailed: slug => `${slug} എക്സ്പോർട്ട് ചെയ്യാൻ കഴിഞ്ഞില്ല`,
        noneAvailable: 'ഇപ്പോൾ ഓൺ ചെയ്യാൻ പെറ്റുകൾ ലഭ്യമല്ല.',
        turnOnFailed: 'പെറ്റിനെ ഓൺ ചെയ്യാൻ കഴിഞ്ഞില്ല.',
        turnOffFailed: 'പെറ്റിനെ ഓഫ് ചെയ്യാൻ കഴിഞ്ഞില്ല.'
      },
      uiScaleDesc: (percent: number) =>
        `ആപ്പിലുടനീളമുള്ള ടെക്സ്റ്റും കൺട്രോളുകളും സ്കെയിൽ ചെയ്യുന്നു. Cmd/Ctrl കൂടെ +, - കൂടാതെ 0 എന്നിവയും പ്രവർത്തിക്കും. നിലവിൽ: ${percent}%.`,
      embedsReset: (count: number) => `${count} അനുവദിച്ച ${count === 1 ? 'service' : 'services'} പുനഃസജ്ജമാക്കുക`,
      themeProfileNote: profile =>
        `${profile} പ്രൊഫൈലിനായി സേവ് ചെയ്തു — ഓരോ പ്രൊഫൈലിനും അതിന്റേതായ തീം ഉണ്ടായിരിക്കും.`,
      installPlaceholder: 'പ്രസാധകൻ.വിപുലീകരണം',
      installed: name => `“${name}” ഇൻസ്റ്റാൾ ചെയ്തു.`,
      themeDescriptions: {
        cyberpunk: 'കറുപ്പിൽ നിയോൺ പച്ച — മാട്രിക്സ് ടെർമിനൽ',
        ember: 'ഊഷ്മളമായ കടുംചുവപ്പും വെങ്കലവും — ഫോർജ് ഭാവം',
        midnight: 'തണുത്ത ആക്സന്റുകളുള്ള ആഴത്തിലുള്ള നീല-വയലറ്റ്',
        mono: 'വൃത്തിയുള്ള ഗ്രേസ്കെയിൽ — ലളിതവും കേന്ദ്രീകൃതവും',
        openamer: 'OpenAmer നീല ആക്സന്റുകളുള്ള ഗ്ലാസ് ന്യൂട്രലുകൾ',
        'openamer-2026': 'ന്യൂട്രൽ ഗ്രെയ്സ്, ഏകദേശം കറുത്ത ആക്ഷനുകൾ, പിൽ കോംപോസർ — 2026 നിലവിധാനം',
        slate: 'തണുപ്പിന്റെ സ്ലേറ്റ് നീലം — ഫോക്കസ് ചെയ്ത ഡെവലപ്പർ തീം',
        'openamer-2027': 'പാളികളുള്ള പേപ്പർ കാൻവാസ്, ഒബ്സിഡിയൻ ഇരുണ്ടത്, ഒരു നീല സിഗ്നൽ — 2027-ലെ മാനദണ്ഡം'
      },
      themeSearchPlaceholder: 'നിങ്ങളുടെ തീംസോ അല്ലെങ്കിൽ VS Code Marketplace എന്നിവ തിരയുക…',
      themeMarketplaceTag: 'VS Code Marketplace-ൽ നിന്ന്'
    },
    gateway: {
      modeTitle: 'കണക്ഷൻ മോഡ്',
      localTitle: 'ലോക്കൽ ഗേറ്റ്‌വേ',
      localDesc:
        'localhost-ൽ ഒരു സ്വകാര്യ OpenAmer ബാക്ക്എൻഡ് ആരംഭിക്കുക. ഇതാണ് സ്വതവേയുള്ളത്, ഓഫ്‌ലൈനായി പ്രവർത്തിക്കും.',
      inheritTitle: 'സ്വതവേയുള്ള ഗേറ്റ്‌വേ ഉപയോഗിക്കുക',
      inheritDesc: 'ഈ പ്രൊഫൈലിന്റെ ഓവർറൈഡ് നീക്കം ചെയ്ത് സ്വതവേയുള്ള കണക്ഷൻ ഉപയോഗിക്കുക.',
      remoteTitle: 'റിമോട്ട് ഗേറ്റ്‌വേ',
      remoteDesc: 'ഈ ഡെസ്ക്ടോപ്പ് ഷെൽ ഒരു റിമോട്ട് OpenAmer ബാക്ക്എൻഡുമായി ബന്ധിപ്പിക്കുക.',
      remoteAuthHint:
        'ഹോസ്റ്റ് ചെയ്ത ഗേറ്റ്‌വേകൾ OAuth അല്ലെങ്കിൽ ഉപയോക്തൃനാമവും പാസ്‌വേഡും ഉപയോഗിക്കുന്നു; സ്വയം ഹോസ്റ്റ് ചെയ്തവ സെഷൻ ടോക്കൺ ഉപയോഗിച്ചേക്കാം.',
      cloudDesc:
        'OpenAmer Cloud-ൽ ഒരിക്കൽ സൈൻ ഇൻ ചെയ്ത് നിങ്ങളുടെ അക്കൗണ്ടിലെ ഏജന്റുകളിൽ നിന്ന് തിരഞ്ഞെടുക്കുക — പേസ്റ്റ് ചെയ്യാൻ URL ആവശ്യമില്ല.',
      cloudSignIn: 'OpenAmer Cloud-ൽ സൈൻ ഇൻ ചെയ്യുക',
      cloudSignedIn: 'OpenAmer Cloud-ൽ സൈൻ ഇൻ ചെയ്‌തു',
      cloudNeedsSignIn: 'നിങ്ങളുടെ അക്കൗണ്ടിലെ ഏജന്റുകൾ കണ്ടെത്താൻ OpenAmer Cloud-ൽ സൈൻ ഇൻ ചെയ്യുക.',
      cloudSignedInDesc:
        'നിങ്ങൾ സൈൻ ഇൻ ചെയ്‌തിരിക്കുന്നു. താഴെയുള്ള ഒരു ഏജന്റ് തിരഞ്ഞെടുക്കുക; സെഷൻ സ്വയമേവ പുതുക്കും.',
      cloudAgentsTitle: 'നിങ്ങളുടെ ഏജന്റുകൾ',
      cloudOrgPickerTitle: 'ഒരു ഓർഗനൈസേഷൻ തിരഞ്ഞെടുക്കുക',
      cloudOrgSelect: 'തിരഞ്ഞെടുക്കുക',
      cloudOrgChange: 'ഓർഗ് മാറ്റുക',
      cloudLoadingAgents: 'നിങ്ങളുടെ ഏജന്റുകൾ ലോഡ് ചെയ്യുന്നു…',
      cloudNoAgents: {
        before: 'ഈ അക്കൗണ്ടിൽ ഏജന്റുകളൊന്നും കണ്ടെത്തിയില്ല. ഇതിൽ ഒന്ന് സൃഷ്ടിക്കുക:',
        linkText: 'OpenAmer പോർട്ടൽ',
        after: ', തുടർന്ന് പുതുക്കുക.'
      },
      cloudRefresh: 'പുതുക്കുക',
      cloudConnect: 'ബന്ധിപ്പിക്കുക',
      cloudConnecting: 'ബന്ധിപ്പിക്കുന്നു…',
      cloudDiscoverFailed: 'നിങ്ങളുടെ OpenAmer Cloud ഏജന്റുകൾ ലോഡ് ചെയ്യാനായില്ല',
      cloudConnectFailed: 'ആ ഏജന്റുമായി ബന്ധിപ്പിക്കാനായില്ല',
      cloudSignInFailed: 'OpenAmer Cloud സൈൻ-ഇൻ പരാജയപ്പെട്ടു',
      cloudSignedOutTitle: 'OpenAmer Cloud-ൽ നിന്ന് സൈൻ ഔട്ട് ചെയ്‌തു',
      cloudSignedOutMessage: 'OpenAmer Cloud സെഷൻ മായ്‌ച്ചു.',
      cloudConnectedTitle: 'ബന്ധിപ്പിച്ചു',
      cloudConnectedPill: 'ബന്ധിപ്പിച്ചു',
      cloudAgentProvisioning: 'പ്രൊവിഷൻ ചെയ്യുന്നു…',
      remoteUrlTitle: 'റിമോട്ട് URL',
      remoteUrlDesc:
        'റിമോട്ട് ഡാഷ്‌ബോർഡ് ബാക്ക്എൻഡിനുള്ള ബേസ് URL. പാത്ത് പ്രിഫിക്സുകൾ പിന്തുണയ്ക്കുന്നു, ഉദാഹരണത്തിന് /openamer.',
      probing: 'ഈ ഗേറ്റ്‌വേ എങ്ങനെ ആഥന്റിക്കേറ്റ് ചെയ്യുന്നുവെന്ന് പരിശോധിക്കുന്നു…',
      probeError: 'ഈ ഗേറ്റ്‌വേയിൽ ഇതുവരെ എത്താനായില്ല. URL പരിശോധിക്കുക — അത് പ്രതികരിച്ചാൽ ഓത് മെത്തേഡ് ദൃശ്യമാകും.',
      signedIn: 'സൈൻ ഇൻ ചെയ്‌തു',
      signIn: 'സൈൻ ഇൻ ചെയ്യുക',
      loading: 'ഗേറ്റ്വേ സെറ്റിംഗുകൾ ലോഡ് ചെയ്യുന്നു...',
      unavailableTitle: 'ഗേറ്റ്വേ സെറ്റിംഗുകൾ ലഭ്യമല്ല',
      unavailableDesc: 'ഡെസ്ക്ടോപ്പ് IPC ബ്രിഡ്ജ് ഗേറ്റ്വേ സെറ്റിംഗുകൾ വെളിപ്പെടുത്തുന്നില്ല.',
      title: 'ഗേറ്റ്വേ കണക്ഷൻ',
      envOverride: 'env ഓവർറൈഡ്',
      intro:
        'OpenAmer Desktop സ്വതവേ അതിന്റെ സ്വന്തം ലോക്കൽ ഗേറ്റ്വേ ആരംഭിക്കുന്നു. മറ്റൊരു മെഷീനിൽ അല്ലെങ്കിൽ വിശ്വസ്ത പ്രോക്സിക്ക് പിന്നിൽ ഇതിനകം പ്രവർത്തിക്കുന്ന OpenAmer ബാക്ക്എൻഡ് നിയന്ത്രിക്കാൻ ഈ ആപ്പിനെ വേണമെങ്കിൽ റിമോട്ട് ഗേറ്റ്വേ ഉപയോഗിക്കുക. അതിന് സ്വന്തം റിമോട്ട് ഹോസ്റ്റ് നൽകാൻ താഴെ ഒരു പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക.',
      appliesTo: 'ബാധകം',
      allProfiles: 'എല്ലാ പ്രൊഫൈലുകളും',
      defaultConnection: 'സ്വന്തം ഓവർറൈഡ് ഇല്ലാത്ത ഓരോ പ്രൊഫൈലിനുമുള്ള സ്വതവേയുള്ള കണക്ഷൻ.',
      envOverrideTitle: 'എൻവയോൺമെന്റ് വേരിയബിളുകൾ ഈ ഡെസ്ക്ടോപ്പ് സെഷൻ നിയന്ത്രിക്കുന്നു.',
      envOverrideDesc:
        'താഴെയുള്ള സേവ് ചെയ്ത ക്രമീകരണം ഉപയോഗിക്കാൻ OPENAMER_DESKTOP_REMOTE_URL, OPENAMER_DESKTOP_REMOTE_TOKEN എന്നിവ അൺസെറ്റ് ചെയ്യുക.',
      profileConnection: profile =>
        `“${profile}” സജീവ പ്രൊഫൈൽ ആയിരിക്കുമ്പോൾ മാത്രം ഈ കണക്ഷൻ ഉപയോഗിക്കും. അതിന്റെ മറികടക്കൽ ക്രമീകരണം നീക്കാൻ ഡിഫോൾട്ട് ഗേറ്റ്‌വേ ഉപയോഗിക്കുക തിരഞ്ഞെടുക്കുക.`,
      cloudTitle: 'OpenAmer ക്ലൗഡ്',
      cloudSignInTitle: 'OpenAmer ക്ലൗഡ്',
      cloudOrgRole: role => `പങ്ക്: ${role}`,
      cloudConnectedTo: name => `${name} എന്നതിലേക്ക് ബന്ധിപ്പിച്ചു.`,
      cloudStatusLabel: status => `നില: ${status}`,
      signOut: 'സൈൻ അൗട്ട്',
      signInWith: provider => `${provider} ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക`,
      authTitle: 'പ്രമാണീകരണം',
      authSignedInPassword:
        'ഈ ഗേറ്റ്വേ ഉപയോക്തൃനാമവും പാസ്വേഡും ഉപയോഗിക്കുന്നു. നിങ്ങൾ സൈൻ ഇൻ ചെയ്തിട്ടുണ്ട്; സെഷൻ സ്വയമേ പുതുക്കുന്നു.',
      authSignedInOauth: 'ഈ ഗേറ്റ്വേ OAuth ഉപയോഗിക്കുന്നു. നിങ്ങൾ സൈൻ ഇൻ ചെയ്തിട്ടുണ്ട്; സെഷൻ സ്വയമേ പുതുക്കുന്നു.',
      authNeedsPassword:
        'ഈ ഗേറ്റ്വേ ഉപയോക്തൃനാമവും പാസ്വേഡും ഉപയോഗിക്കുന്നു. ഈ ഡെസ്ക്‌ടോപ്പ് ആപ്പ് അധികാരപ്പെടുത്താൻ സൈൻ ഇൻ ചെയ്യുക.',
      authNeedsOauth: provider =>
        `ഈ ഗേറ്റ്‌വേ OAuth ഉപയോഗിക്കുന്നു. ഈ ഡെസ്‌ക്‌ടോപ്പ് ആപ്പിന് അനുമതി നൽകാൻ ${provider} ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.`,
      tokenTitle: 'സെഷൻ ടോക്കൺ',
      tokenDesc:
        'REST WebSocket ആക്സസിനായി ഉപയോഗിക്കുന്ന ഡാഷ്ബോർഡ് സെഷൻ ടോക്കൺ. സേവ് ചെയ്ത ടോക്കൺ നിലനിർത്താൻ ഒഴിവാക്കുക.',
      existingToken: value => `നിലവിലുള്ള ടോക്കൺ ${value}`,
      savedToken: 'സേവ് ചെയ്തു',
      pasteSessionToken: 'സെഷൻ ടോക്കൺ പേസ്റ്റ് ചെയ്യുക',
      testRemote: 'റിമോട്ട് പരിശോധിക്കുക',
      saveForRestart: 'അടുത്ത റീസ്റ്റാർട്ടിനായി സേവ് ചെയ്യുക',
      saveAndReconnect: 'സേവ് ചെയ്ത് വീണ്ടും കണക്റ്റ് ചെയ്യുക',
      diagnostics: 'ഡയഗ്നോസ്റ്റിക്സ്',
      diagnosticsDesc:
        'നിങ്ങളുടെ ഫയൽ മാനേജറിൽ desktop.log കാണിക്കുക — ഗേറ്റ്വേ ആരംഭിക്കാൻ പരാജയപ്പെടുമ്പോൾ ഉപകാരപ്രദമാണ്.',
      openLogs: 'ലോഗുകൾ തുറക്കുക',
      incompleteTitle: 'റിമോട്ട് ഗേറ്റ്വേ അപൂർണ്ണം',
      incompleteSignIn: 'റിമോട്ടിലേക്ക് മാറുന്നതിന് മുമ്പ് ഒരു റിമോട്ട് URL നൽകുകയും സൈൻ ഇൻ ചെയ്യുകയും ചെയ്യുക.',
      incompleteToken: 'റിമോട്ടിലേക്ക് മാറുന്നതിന് മുമ്പ് ഒരു റിമോട്ട് URL, സെഷൻ ടോക്കൺ എന്നിവ നൽകുക.',
      incompleteSignInTest: 'പരിശോധിക്കുന്നതിന് മുമ്പ് ദൂര URL നൽകി സൈൻ ഇൻ ചെയ്യുക.',
      incompleteTokenTest: 'പരിശോolicfixes',
      enterUrlFirst: 'URL',
      restartingTitle: 'ഗ遗漏',
      savedTitle: 'ഗ遗漏',
      restartingMessage: 'OpenAmer',
      savedMessage: 'സ遗漏',
      connectedTo: (baseUrl, version) =>
        `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} എന്നതിലേക്ക് ബന്ധിപ്പിച്ചു`,
      reachableTitle: 'ദ遗漏',
      signedOutTitle: 'സ遗漏',
      signedOutMessage: 'ദ遗漏',
      failedLoad: 'ഗ遗漏',
      signInFailed: 'സ遗漏',
      signOutFailed: 'സ遗漏',
      testFailed: 'ദ遗漏',
      applyFailed: 'ഗ遗漏',
      saveFailed: 'ഗ遗漏',
      sshTitle: 'SSH വഴി',
      sshDesc: 'OpenAmer',
      sshTrustHint: 'ആ遗漏',
      sshHostTitle: 'ഹ遗漏',
      sshHostDesc: 'user@host, അല്ലെങ്കിൽ ~/.ssh/config-ൽ നിന്നുള്ള ഒരു Host alias.',
      sshHostPick: 'ഒരു ഹോസ്റ്റ് തിരഞ്ഞെടുക്കുക…',
      sshHostPickTitle: 'ഹോസ്റ്റ്',
      sshHostPickDesc:
        '~/.ssh/config-ൽ നിന്നുള്ള ഒരു Host alias, അല്ലെങ്കിൽ സ്വയം ടൈപ്പ് ചെയ്യാൻ Custom തിരഞ്ഞെടുക്കുക.',
      sshHostCustom: 'Custom (സ്വയം നൽകുക)…',
      sshUserTitle: 'ഉപയോക്താവ്',
      sshUserDesc: 'ശൂന്യമായി വിട്ടാൽ = ~/.ssh/config അല്ലെങ്കിൽ നിങ്ങളുടെ നിലവിലെ ഉപയോക്താവ്.',
      sshUserPlaceholder: '~/.ssh/config-ൽ നിന്ന്',
      sshPortTitle: 'പോർട്ട്',
      sshPortDesc: 'ശൂന്യമായി വിട്ടാൽ = 22 അല്ലെങ്കിൽ ~/.ssh/config പോർട്ട്.',
      sshKeyTitle: 'ഐഡന്റിറ്റി ഫയൽ',
      sshKeyDesc: 'പ്രൈവറ്റ് കീ പാത്ത്. ശൂന്യമായി വിട്ടാൽ = ssh-agent അല്ലെങ്കിൽ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer പാത്ത് (ഓപ്ഷണൽ)',
      sshOpenAmerPathDesc: 'റിമോട്ട് openamer ബൈനറിയുടെ പൂർണ്ണ പാത്ത്. ശൂന്യമായി വിട്ടാൽ = ഓട്ടോ-ഡിറ്റക്റ്റ്.',
      sshOpenAmerPathPlaceholder: 'ഓട്ടോ-ഡിറ്റക്റ്റ്',
      sshTestConnection: 'SSH പരിശോധിക്കുക',
      sshConnect: 'இணை',
      sshButtonsHint: 'സേവ് ചെയ്താൽ അടുത്ത തവണ ലോഞ്ച് ചെയ്യുമ്പോൾ ബാധകമാകും. Connect ഇപ്പോൾ തന്നെ പുനഃബന്ധിപ്പിക്കും.',
      sshReachable: (host, platform) => `ലഭ്യമാണ്: ${host} (${platform}) — OpenAmer കണ്ടെത്തി`,
      sshIncompleteHost: 'കണക്ട് ചെയ്യുന്നതിന് മുൻപ് ഒരു SSH ഹോസ്റ്റ് നൽകുക.',
      sshErrUnreachable:
        'SSH വഴി ആ ഹോസ്റ്റിനെ ബന്ധിപ്പിക്കാൻ കഴിഞ്ഞില്ല. ഹോസ്റ്റ്, പോർട്ട്, നിങ്ങളുടെ നെറ്റ്‌വർക്ക് എന്നിവ പരിശോധിക്കുക.',
      sshErrAuth:
        'SSH ധ്യ언_partitioned failed. ssh-agent-ലേക്ക് (ssh-add) നിങ്ങളുടെ കീ ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ ~/.ssh/config-ൽ IdentityFile സെറ്റ് ചെയ്യുക — OpenAmer ssh ഇന്ററാക്ടീവായി അല്ലാതെ പ്രവർത്തിപ്പിക്കുന്നു.',
      sshErrHostKey:
        'നിങ്ങൾ അവസാനം കണക്റ്റ് ചെയ്തതിനു ശേഷം ഹോസ്റ്റ് കീ മാറിയിരിക്കുന്നു. ഇത് പ്രതീക്ഷിച്ചതാണെന്ന് പരിശോധിച്ച്, ssh-keygen -R <host> പ്രവർത്തിപ്പിച്ച് വീണ്ടും കണക്റ്റ് ചെയ്യുക.',
      sshErrNotInstalled:
        'OpenAmer ദൂര ഹോസ്റ്റിൽ ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ല. അവിടെ ഇൻസ്റ്റാൾ ചെയ്യുക (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) അല്ലെങ്കിൽ OpenAmer പാത സെറ്റ് ചെയ്യുക.',
      sshErrPlatform:
        'പിന്തുണയില്ലാത്ത ദൂര പ്ലാറ്റ്ഫോം. OpenAmer Desktop SSH മോഡ് Linux, macOS, Windows ദൂര ഹോസ്റ്റുകൾ പിന്തുണയ്ക്കുന്നു.',
      sshErrTimeout: 'SSH കണക്ഷൻ ടൈംഔട്ട് ചെയ്തു. ഹോസ്റ്റ് ലഭ്യമല്ലാത്തതോ ഉറങ്ങുന്നതോ ആയിരിക്കാം.',
      sshErrUpdateRequired:
        'ഡെസ്ക്ടോപ്പ് SSH ഉപയോഗിച്ച് കണക്റ്റ് ചെയ്യുന്നതിന് മുമ്പ് ദൂര ഹോസ്റ്റിൽ OpenAmer അപ്ഡേറ്റ് ചെയ്യുക.',
      sshErrUnknown: 'SSH കണക്ഷൻ പരാജയപ്പെട്ടു.'
    },
    config: {
      none: 'ഒന്നുമില്ല',
      noneParen: '(ഒന്നുമില്ല)',
      builtinOnly: 'ഇൻബിൽറ്റ് മാത്രം',
      notSet: 'സെറ്റ് ചെയ്തിട്ടില്ല',
      commaSeparated: 'കോമ-വേർതിരിച്ച മൂല്യങ്ങൾ',
      loading: 'OpenAmer കോൺഫിഗറേഷൻ ലോഡ് ചെയ്യുന്നു...',
      emptyTitle: 'കോൺഫിഗർ ചെയ്യാൻ ഒന്നുമില്ല',
      emptyDesc: 'ഈ വിഭാഗത്തിൽ ക്രമീകരിക്കാവുന്ന സെറ്റിംഗുകളില്ല.',
      failedLoad: 'സെറ്റിംഗുകൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      autosaveFailed: 'ഓട്ടോസേവ് പരാജയപ്പെട്ടു',
      imported: 'കോൺഫിഗ് ഇംപോർട്ട് ചെയ്തു',
      invalidJson: 'അസാധുവായ കോൺഫിഗ് JSON',
      keepAwakeTitle: 'കമ്പ്യൂട്ടർ ഉണർന്നിരിക്കാൻ',
      keepAwakeDesc:
        'ദീർഘനേരം അല്ലെങ്കിൽ രാത്രി മുഴുവൻ റണ്ണുകൾ തുടരാൻ ഈ മെഷീൻ സ്ലീപ്പ് ആകാതിരിക്കാൻ. ഡിസ്പ്ലേ ഇപ്പോഴും മങ്ങാം.'
    },
    credentials: {
      pasteKey: 'കീ പേസ്റ്റ് ചെയ്യുക',
      optional: 'ഓപ്ഷണൽ',
      enterValueFirst: 'ആദ്യം ഒരു മൂല്യം നൽകുക.',
      couldNotSave: 'ക്രെഡൻഷ്യൽ സേവ് ചെയ്യാനായില്ല.',
      remove: 'നീക്കം ചെയ്യുക',
      getKey: 'ഒരു കീ നേടുക',
      saving: 'സേവ് ചെയ്യുന്നു',
      pasteLabelKey: label => `${label} കീ ഒട്ടിക്കുക`
    },
    envActions: {
      credentialActions: 'ക്രെഡൻഷ്യൽ പ്രവർത്തനങ്ങൾ',
      manageInKeys: 'API Keys-ൽ മാനേജ് ചെയ്യുക',
      docs: 'ഡോക്സ്',
      hideValue: 'മൂല്യം മറയ്ക്കുക',
      revealValue: 'മൂല്യം കാണിക്കുക',
      replace: 'മാറ്റിസ്ഥാപിക്കുക',
      set: 'സെറ്റ് ചെയ്യുക',
      clear: 'മായ്ക്കുക',
      actionsFor: label => `${label} എന്നതിനുള്ള പ്രവർത്തനങ്ങൾ`
    },
    toolsets: {
      failedLoad: 'ടൂൾ കോൺഫിഗറേഷൻ ലോഡ് ചെയ്യാനായില്ല',
      noProviderOptions:
        'ഈ ടൂൾസെറ്റിന് പ്രൊവൈഡർ ഓപ്ഷനുകളില്ല — ഇത് പ്രവർത്തനക്ഷമമാക്കിയാൽ നിലവിലെ സെറ്റപ്പിൽ പ്രവർത്തിക്കും.',
      noProviders: 'ഈ ടൂൾസെറ്റിന് ഇപ്പോൾ പ്രൊവൈഡർമാർ ലഭ്യമല്ല.',
      ready: 'തയ്യാർ',
      needsSignIn: 'സൈൻ-ഇൻ ആവശ്യം',
      needsSetup: 'സെറ്റപ്പ് ആവശ്യം',
      openamerIncluded: 'OpenAmer സബ്സ്ക്രിപ്ഷനിൽ ഉൾപ്പെടുന്നു — സജീവമാക്കാൻ OpenAmer Portal-ൽ സൈൻ ഇൻ ചെയ്യുക.',
      openamerAuthNeededTitle: 'OpenAmer Portal-ൽ സൈൻ ഇൻ ചെയ്യുക',
      openamerAuthSignIn: 'സൈൻ ഇൻ',
      openamerAuthDoneTitle: 'OpenAmer Portal കണക്റ്റ് ചെയ്തു',
      openamerAuthDoneMessage: 'നിങ്ങളുടെ സബ്സ്ക്രിപ്ഷൻ ബാക്ക്എൻഡുകൾ ഇപ്പോൾ സജീവമാണ്.',
      openamerAuthFailed: 'OpenAmer Portal സൈൻ-ഇൻ പൂർത്തിയായില്ല',
      noApiKeyRequired: 'API കീ ആവശ്യമില്ല.',
      postSetupInstalledHint:
        'ഇൻസ്റ്റാൾ ചെയ്തു. എന്തെങ്കിലും തകരാറുണ്ടെങ്കിൽ മാത്രം സെറ്റപ്പ് വീണ്ടും പ്രവർത്തിപ്പിക്കുക.',
      postSetupRun: 'സെറ്റപ്പ് പ്രവർത്തിപ്പിക്കുക',
      postSetupRerun: 'സെറ്റപ്പ് വീണ്ടും പ്രവർത്തിപ്പിക്കുക',
      postSetupInstalled: 'ഇൻസ്റ്റാൾ ചെയ്തു',
      postSetupRunning: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നു…',
      postSetupStarting: 'ആരംഭിക്കുന്നു…',
      postSetupCompleteTitle: 'സെറ്റപ്പ് പൂർത്തിയായി',
      postSetupErrorTitle: 'സെറ്റപ്പ് പിശകുകളോടെ പൂർത്തിയായി',
      webCapabilityUnset: 'സെറ്റ് ചെയ്തിട്ടില്ല',
      webUseForSearch: 'തിരയലിനായി ഉപയോഗിക്കുക',
      webUseForExtract: 'എക്സ്ട്രാക്റ്റിനായി ഉപയോഗിക്കുക',
      webUsedForSearch: 'തിരയൽ ബാക്ക്എൻഡ്',
      webUsedForExtract: 'എക്സ്ട്രാക്റ്റ് ബാക്ക്എൻഡ്',
      loadingModels: 'മോഡൽ കാറ്റലോഗ് ലോഡ് ചെയ്യുന്നു...',
      modelSectionTitle: 'മോഡൽ',
      modelInUse: 'ഉപയോഗത്തിൽ',
      modelDefault: 'സ്ഥിരസ്ഥിതി',
      modelInactiveHint: 'ഇതിന്റെ മോഡൽ മാറ്റാൻ ആദ്യം ഈ ബാക്ക്എൻഡ് തിരഞ്ഞെടുക്കുക.',
      modelSelectedTitle: 'മോഡൽ തിരഞ്ഞെടുത്തു',
      terminalBackend: {
        sectionTitle: 'എക്സിക്യൂഷൻ ബാക്ക്എൻഡ്',
        loading: 'എക്സിക്യൂഷൻ ബാക്ക്എൻഡുകൾ പരിശോധിക്കുന്നു…',
        failedLoad: 'ടെർമിനൽ ബാക്ക്എൻഡുകൾ ലോഡ് ചെയ്യാനായില്ല',
        ready: 'തയ്യാർ',
        needsSetup: 'സെറ്റപ്പ് ആവശ്യം',
        unavailable: 'ലഭ്യമല്ല',
        inUse: 'ഉപയോഗത്തിൽ',
        selectedTitle: 'ബാക്ക്എൻഡ് തിരഞ്ഞെടുത്തു',
        needsSetupHint: 'ഈ ബാക്ക്എൻഡ് ഇപ്പോൾ തിരഞ്ഞെടുക്കാം — സെറ്റപ്പ് പൂർത്തിയാകുന്നതുവരെ കമാൻഡുകൾ പരാജയപ്പെടും.',
        selectedMessage: backend =>
          `ടെർമിനൽ കമാൻഡുകൾ ഇപ്പോൾ ${backend} വഴി പ്രവർത്തിക്കുന്നു. പുതിയ സെഷനുകൾക്ക് ബാധകമാണ്.`,
        failedSelect: backend => `${backend} തിരഞ്ഞെടുക്കാനായില്ല`
      },
      loadingConfig: 'കോൺഫിഗറേഷൻ ലോഡ് ചെയ്യുന്നു',
      savedTitle: 'ക്രെഡൻഷ്യൽ സംരക്ഷിച്ചു',
      removedTitle: 'ക്രെഡൻഷ്യൽ നീക്കംചെയ്തു',
      set: 'സെറ്റ് ചെയ്യുക',
      notSet: 'സെറ്റ് ചെയ്തിട്ടില്ല',
      selectedTitle: 'പ്രൊവൈഡർ തിരഞ്ഞെടുത്തു',
      savedMessage: key => `${key} പുതുക്കി.`,
      removedMessage: key => `${key} നീക്കം ചെയ്തു.`,
      failedSave: key => `${key} സംരക്ഷിക്കാനായില്ല`,
      failedRemove: key => `${key} നീക്കം ചെയ്യാനായില്ല`,
      failedReveal: key => `${key} കാണിക്കാനായില്ല`,
      removeConfirm: key => `.env-ൽ നിന്ന് ${key} നീക്കം ചെയ്യണോ?`,
      selectedMessage: provider => `${provider} ഇപ്പോൾ സജീവമാണ്.`,
      failedSelect: provider => `${provider} തിരഞ്ഞെടുക്കാനായില്ല`,
      openamerAuthNeededMessage: provider =>
        `${provider} സംരക്ഷിച്ചു, പക്ഷേ OpenAmer പോർട്ടലിൽ പ്രവേശിക്കുന്നതുവരെ സജീവമാകില്ല.`,
      postSetupHint: step =>
        `ഈ ബാക്കെൻഡിന് ഒറ്റത്തവണ ഇൻസ്റ്റാളേഷൻ (${step}) ആവശ്യമാണ്. ഈ കമ്പ്യൂട്ടറിൽ പ്രവർത്തിക്കും — കുറച്ച് മിനിറ്റുകൾ എടുത്തേക്കാം.`,
      postSetupCompleteMessage: step => `${step} ഇൻസ്റ്റാൾ ചെയ്തു.`,
      postSetupErrorMessage: step => `${step} ലോഗ് പരിശോധിക്കുക.`,
      postSetupFailed: step => `${step} സജ്ജീകരണം പ്രവർത്തിപ്പിക്കാനായില്ല`,
      webSearchActive: backend => `തിരയുക: ${backend}`,
      webExtractActive: backend => `വേർതിരിച്ചെടുക്കുക: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} ഇപ്പോൾ വെബ് ${capability} കൈകാര്യം ചെയ്യുന്നു.`,
      failedSelectCapability: provider => `${provider} സജ്ജമാക്കാനായില്ല`,
      modelCount: count => `${count} മോഡൽ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} പുതിയ സെഷനുകൾക്ക് ബാധകമാണ്.`,
      failedSelectModel: model => `${model} തിരഞ്ഞെടുക്കാനായില്ല`
    },
    sessions: {
      loading: 'ആർക്കൈവ് ചെയ്ത സെഷനുകൾ ലോഡ് ചെയ്യുന്നു…',
      archivedTitle: 'ആർക്കൈവ് ചെയ്ത സെഷനുകൾ',
      archivedIntro:
        'ആർക്കൈവ് ചെയ്ത ചാറ്റുകൾ സൈഡ്ബാറിൽ മറയ്ക്കപ്പെടുന്നു, പക്ഷേ അവയുടെ എല്ലാ സന്ദേശങ്ങളും നിലനിർത്തുന്നു. ആർക്കൈവ് ചെയ്യാൻ സൈഡ്ബാറിലെ ഒരു ചാറ്റിൽ Ctrl/⌘-click ചെയ്യുക.',
      emptyArchivedTitle: 'ഒന്നും ആർക്കൈവ് ചെയ്തിട്ടില്ല',
      emptyArchivedDesc: 'ഇവിടെ മറയ്ക്കാൻ ഒരു ചാറ്റ് ആർക്കൈവ് ചെയ്യുക.',
      unarchive: 'ആർക്കൈവിൽ നിന്ന് പുറത്തെടുക്കുക',
      deletePermanently: 'ശാശ്വതമായി ഇല്ലാതാക്കുക',
      restored: 'പുനഃസ്ഥാപിച്ചു',
      autoArchiveTitle: 'നിഷ്ക്രിയ ചാറ്റുകൾ സ്വയമേ ആർക്കൈവ് ചെയ്യുക',
      autoArchiveDesc:
        'കുറച്ചുകാലമായി തൊട്ടിട്ടില്ലാത്ത ചാറ്റുകൾ സ്വയമേവ ആർക്കൈവ് ചെയ്യുക. പിൻ ചെയ്ത ചാറ്റുകൾ ഒരിക്കലും ആർക്കൈവ് ചെയ്യപ്പെടുന്നില്ല, ഒന്നും ഇല്ലാതാക്കപ്പെടുന്നുമില്ല — ആർക്കൈവ് ചെയ്ത ചാറ്റുകൾ ഇവിടേക്ക് മാത്രം നീങ്ങുന്നു.',
      autoArchiveDaysLabel: 'ഇതിനുശേഷം ആർക്കൈവ് ചെയ്യുക',
      autoArchiveDaysUnit: 'നിഷ്ക്രിയതയുടെ ദിവസങ്ങൾ',
      autoArchiveFailed: 'സ്വയമേയുള്ള ആർക്കൈവ് അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
      defaultDirTitle: 'ഡിഫോൾട്ട് പ്രോജക്റ്റ് ഡയറക്ടറി',
      defaultDirDesc:
        'നിങ്ങൾ മറ്റൊന്ന് തിരഞ്ഞെടുക്കുന്നില്ലെങ്കിൽ പുതിയ സെഷനുകൾ ഈ ഫോൾഡറിൽ ആരംഭിക്കും. നിങ്ങളുടെ ഹോം ഡയറക്ടറി ഉപയോഗിക്കാൻ ഇത് സെറ്റ് ചെയ്യാതെ വിടുക.',
      defaultDirUpdated:
        'ഡിഫോൾട്ട് പ്രോജക്റ്റ് ഡയറക്ടറി അപ്ഡേറ്റ് ചെയ്തു — പ്രാബല്യത്തിൽ വരാൻ പുതിയ ചാറ്റ് (Ctrl/⌘+N) ആരംഭിക്കുക',
      change: 'മാറ്റുക',
      choose: 'തിരഞ്ഞെടുക്കുക',
      clear: 'മായ്ക്കുക',
      notSet: 'സെറ്റ് ചെയ്തിട്ടില്ല',
      failedLoad: 'ആർക്കൈവ് ചെയ്ത സെഷനുകൾ ലോഡ് ചെയ്യാനായില്ല',
      unarchiveFailed: 'ആർക്കൈവിൽ നിന്ന് പുറത്തെടുക്കൽ പരാജയപ്പെട്ടു',
      deleteFailed: 'ഇല്ലാതാക്കൽ പരാജയപ്പെട്ടു',
      updateDirFailed: 'ഡിഫോൾട്ട് ഡയറക്ടറി അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
      clearDirFailed: 'ഡിഫോൾട്ട് ഡയറക്ടറി മായ്ക്കാനായില്ല',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ശാശ്വതമായി ഇല്ലാതാക്കണോ? ഇത് പഴയപടിയാക്കാനാവില്ല.`,
      defaultsTo: label => `സ്ഥിരമൂല്യം ${label} ആണ്.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ഡെസ്‌ക്‌ടോപ്പ്',
      version: value => `പതിപ്പ് ${value}`,
      versionUnavailable: 'വർഷൻ ലഭ്യമല്ല',
      updates: 'പുതുക്കലുകൾ',
      checkNow: 'ഇപ്പോൾ പരിശോധിക്കുക',
      checking: 'പരിശോധിച്ച് കൊണ്ടിരിക്കുന്നു...',
      seeWhatsNew: 'പുതുക്കലുകൾ കാണുക',
      updateNow: 'ഇപ്പോൾ അപ്‌ഡേറ്റ് ചെയ്യുക',
      releaseNotes: 'റിലീസ് നോട്ട്സ്',
      onLatest: 'നിങ്ങൾ ഏറ്റവും പുതിയ വേർഷനിലാണ്.',
      installing: 'ഒരു അപ്‌ഡേറ്റ് ഇപ്പോൾ ഇൻസ്റ്റാൾ ചെയ്യപ്പെടുന്നു.',
      cantUpdate: 'ഈ ബിൽഡിന് ആപ്പിനുള്ളിൽ നിന്ന് സ്വയം അപ്‌ഡേറ്റ് ചെയ്യാൻ കഴിയില്ല.',
      cantReach: 'അപ്‌ഡേറ്റ് സെർവറുമായി ബന്ധിപ്പിക്കാൻ കഴിഞ്ഞില്ല.',
      tapCheck: 'അപ്‌ഡേറ്റുകൾക്കായി "ഇപ്പോൾ പരിശോധിക്കുക" ക്ലിക്ക് ചെയ്യുക.',
      updateReady: count => `പുതിയ പുതുക്കൽ തയ്യാറാണ് (${count} മാറ്റം${count === 1 ? '' : 's'} ഉൾപ്പെടുന്നു).`,
      lastChecked: age => `അവസാനം പരിശോധിച്ചത് ${age}`,
      justNowSuffix: ' · ഇപ്പോൾത്തന്നെ',
      automaticUpdates: 'സ്വയമേവയുള്ള പുതുക്കലുകൾ',
      automaticUpdatesDesc:
        'OpenAmer പശ്ചാത്തലത്തിൽ അപ്‌ഡേറ്റുകൾ സ്വയമേവ പരിശോധിക്കുകയും ലഭ്യമാകുമ്പോൾ നിങ്ങളെ അറിയിക്കുകയും ചെയ്യുന്നു.',
      branchCommit: (branch, commit) => `ശാഖ ${branch} · കമ്മിറ്റ് ${commit}`,
      never: 'ഒരിക്കലുമില്ല',
      justNow: 'ഇപ്പോൾ',
      minAgo: count => `${count} മിനിറ്റ് മുമ്പ്`,
      hoursAgo: count => `${count} മണിക്കൂർ മുമ്പ്`,
      daysAgo: count => `${count} ദിവസം മുമ്പ്`
    },
    keys: {
      loading: 'API കീകളും ക്രെഡൻഷ്യലുകളും ലോഡ് ചെയ്യുന്നു...',
      failedLoad: 'API കീകൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      empty: 'ഈ വിഭാഗത്തിൽ ഇതുവരെ ഒന്നും കോൺഫിഗർ ചെയ്തിട്ടില്ല.'
    },
    mcp: {
      loading: 'MCP സെർവറുകൾ ലോഡ് ചെയ്യുന്നു...',
      failedLoad: 'MCP കോൺഫിഗ് ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      nameRequiredTitle: 'പേര് ആവശ്യമാണ്',
      nameRequiredMessage: 'ഈ MCP സെർവറിന് ഒരു കോൺഫിഗ് കീ നൽകുക.',
      objectRequired: 'സെർവർ കോൺഫിഗ് ഒരു JSON ഓബ്ജക്റ്റ് ആയിരിക്കണം',
      invalidJson: 'അസാധുവായ MCP JSON',
      saveFailed: 'സേവ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      removeFailed: 'നീക്കം ചെയ്യാൻ പരാജയപ്പെട്ടു',
      gatewayUnavailableTitle: 'ഗേറ്റ്വേ ലഭ്യമല്ല',
      gatewayUnavailableMessage: 'MCP റീലോഡ് ചെയ്യുന്നതിന് മുമ്പ് ഗേറ്റ്വേ വീണ്ടും കണക്റ്റ് ചെയ്യുക.',
      reloadedTitle: 'MCP ടൂളുകൾ റീലോഡ് ചെയ്തു',
      reloadedMessage: 'പുതിയ ടൂൾ സ്കീമുകൾ പുതിയ ടേൺസുകൾക്ക് ബാധകമാകും.',
      reloadFailed: 'MCP റീലോഡ് പരാജയപ്പെട്ടു',
      savedTitle: 'MCP സെർവർ സേവ് ചെയ്തു',
      savedMessage: name => `MCP വീണ്ടും ലോഡ് ചെയ്തശേഷം ${name} ബാധകമാകും.`,
      newServer: 'പുതിയ സെർവർ',
      reload: 'MCP റീലോഡ് ചെയ്യുക',
      reloading: 'റീലോഡ് ചെയ്യുന്നു...',
      emptyTitle: 'MCP സെർവറുകൾ ഇല്ല',
      emptyDesc: 'MCP ടൂളുകൾ എക്സ്പോസ് ചെയ്യാൻ stdio അല്ലെങ്കിൽ HTTP സെർവർ ചേർക്കുക.',
      disabled: 'അപ്രാപ്തമാക്കി',
      editServer: 'സെർവർ എഡിറ്റ് ചെയ്യുക',
      name: 'പേര്',
      serverJson: 'സെർവർ JSON',
      remove: 'നീക്കം ചെയ്യുക',
      saveServer: 'സെർവർ സേവ് ചെയ്യുക',
      test: 'കണക്ഷൻ പരിശോധിക്കുക',
      testing: 'പരിശോധിക്കുന്നു...',
      testOk: count => `ബന്ധിപ്പിച്ചു — ${count} ഉപകരണം${count === 1 ? '' : 's'} ലഭ്യമാണ്`,
      testFailed: 'കണക്ഷൻ പരാജയപ്പെട്ടു',
      enableServer: name => `${name} പ്രവർത്തനക്ഷമമാക്കുക`,
      disableServer: name => `${name} പ്രവർത്തനരഹിതമാക്കുക`,
      serverEnabled: name => `${name} പ്രവർത്തനക്ഷമമാക്കി — പുതിയ സെഷനുകൾക്ക് ബാധകം.`,
      serverDisabled: name => `${name} പ്രവർത്തനരഹിതമാക്കി — പുതിയ സെഷനുകൾക്ക് ബാധകം.`,
      toggleFailed: name => `${name} മാറ്റാൻ കഴിഞ്ഞില്ല`,
      tabServers: 'സെർവറുകൾ',
      tabCatalog: 'കാറ്റലോഗ്',
      catalogLoading: 'MCP കാറ്റലോഗ് ലോഡ് ചെയ്യുന്നു...',
      catalogLoadFailed: 'MCP കാറ്റലോഗ് ലോഡ് ചെയ്യാൻ പരാശ്രമിച്ചപ്പോൾ പരാശ്രമം',
      catalogEmpty: 'കാറ്റലോഗ് എൻട്രികൾ ലഭ്യമല്ല.',
      catalogInstalled: 'ഇൻസ്റ്റാൾ ചെയ്തു',
      catalogEnabled: 'പ്രവർത്തനക്ഷമം',
      catalogNeedsInstall: 'ബിൽഡ് ആവശ്യമാണ്',
      catalogInstall: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
      catalogInstalling: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നു...',
      catalogInstallStarted: name => `${name} ഇൻസ്റ്റാൾ ചെയ്യുന്നു... പൂർത്തിയായാൽ പുതിയ സെഷനുകളിൽ ബാധകമാകും.`,
      catalogInstallFailed: name => `${name} ഇൻസ്റ്റാൾ ചെയ്യാൻ കഴിഞ്ഞില്ല`,
      catalogEnvPrompt: name => `${name} ഉപയോഗിക്കാൻ പ്രാമാണീകരണ വിവരങ്ങൾ ആവശ്യമാണ്`,
      catalogEnvRequired: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നതിന് മുമ്പ് ആവശ്യമായ മൂല്യങ്ങൾ നൽകുക.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} പ്രവർത്തനക്ഷമമാക്കി`,
      statusConnecting: 'ബന്ധിപ്പിക്കുന്നു…',
      statusNeedsAuth: 'അംഗീകാരം ആവശ്യമാണ്',
      statusError: 'പിശക്',
      statusOff: 'ഓഫ്',
      allServers: 'എല്ലാ സെർവറുകളും',
      authenticatedTitle: 'അംഗീകരിച്ചു',
      authenticatedMessage: (server, count) => `${server}: ${count} ഉപകരണങ്ങൾ`,
      waitingForBrowser: 'ബ്രൗസറിനായി കാത്തിരിക്കുന്നു…',
      authenticate: 'അംഗീകരിക്കുക',
      unsavedConnect: 'സേവ് ചെയ്തിട്ടില്ല — ബന്ധിപ്പിക്കാൻ mcp.json സേവ് ചെയ്യുക.',
      enableTool: tool => `${tool} പ്രവർത്തനക്ഷമമാക്കുക`,
      disableTool: tool => `${tool} പ്രവർത്തനരഹിതമാക്കുക`,
      noOutput: 'ഇതുവരെ ഔട്ട്പുട്ട് ഇല്ല.'
    },
    customEndpoints: {
      title: 'ഇഷ്ടാനുസൃത എൻഡ്‌പോയിന്റുകൾ',
      delete: 'എൻഡ്‌പോയിന്റ് നീക്കം ചെയ്യുക',
      emptyTitle: 'ഇഷ്ടാനുസൃത എൻഡ്‌പോയിന്റുകൾ ഇല്ല',
      emptyDesc: 'താഴെ OpenAI-അനുയോജ്യമായ എൻഡ്‌പോയിന്റ് ചേർക്കുക.',
      providerId: 'പ്രൊവൈഡർ ഐഡി',
      endpointUrl: 'എൻഡ്‌പോയിന്റ് URL',
      defaultModel: 'ഡീഫോൾട്ട് മോഡൽ',
      apiKey: 'API കീ',
      useForNewChats: 'പുതിയ ചാറ്റുകൾക്ക് ഉപയോഗിക്കുക',
      discover: 'മോഡലുകൾ കണ്ടെത്തുക',
      newEndpoint: 'പുതിയ എൻഡ്പോയിന്റ്'
    },
    computerUse: {
      checking: 'കമ്പ്യൂട്ടർ ഉപയോഗ നില പരിശോധിക്കുന്നു…',
      installHint: 'ഈ യന്ത്രം നിയന്ത്രിക്കാൻ താഴെ cua-driver ബാക്ക്എൻഡ് ഇൻസ്റ്റാൾ ചെയ്യുക.',
      screenRecording: 'സ്ക്രീൻ റെക്കോർഡിംഗ്',
      driverHealth: 'ഡ്രൈവർ ആരോഗ്യ',
      ready: 'കമ്പ്യൂട്ടർ ഉപയോഗം തയ്യാറാണ്. ഏജന്റിനെ ഒരു ആപ്പ് പിടിക്കാൻ ആവശ്യപ്പെടുക, ചുറ്റും ക്ലിക്കുചെയ്യുക.'
    },
    uninstall: {
      dangerZone: 'അപകട മേഖല',
      confirm: 'അൺഇൻസ്റ്റാൾ സ്ഥിരീകരിക്കുക',
      action: 'OpenAmer അൺഇൻസ്റ്റാൾ ചെയ്യുക',
      guiTitle: 'Chat GUI മാത്രം അൺഇൻസ്റ്റാൾ ചെയ്യുക',
      guiDesc: 'ഈ ഡെസ്ക്ടോപ്പ് ആപ്പ് നീക്കം ചെയ്യുക. OpenAmer ഏജന്റ്, നിങ്ങളുടെ കോൺഫിഗ്, ചാറ്റുകൾ എല്ലാം നിലനിൽക്കും.',
      guiConsequence: 'ഡെസ്ക്ടോപ്പ് Chat GUI (ഈ ആപ്പ് അതിന്റെ ഡാറ്റ)',
      liteTitle: 'GUI + ഏജന്റ് അൺഇൻസ്റ്റാൾ ചെയ്യുക, എന്റെ ഡാറ്റ നിലനിർത്തുക',
      liteDesc:
        'ആപ്പ്, OpenAmer ഏജന്റ് നീക്കം ചെയ്യുക, പക്ഷേ കോൺഫിഗ്, ചാറ്റുകൾ, രഹസ്യങ്ങൾ ഭാവി പുനഃസ്ഥാപനത്തിനായി നിലനിർത്തുക',
      liteConsequence: 'Chat GUI, OpenAmer ഏജന്റ് (കോൺഫിഗ്, ചാറ്റുകൾ, രഹസ്യങ്ങൾ നിലനിർത്തുന്നു)',
      fullTitle: 'എല്ലാം അൺഇൻസ്റ്റാൾ ചെയ്യുക',
      fullDesc:
        'ആപ്പ്, ഏജന്റ്, എല്ലാ ഉപയോക്തൃ ഡാറ്റ - കോൺഫിഗ്, ചാറ്റുകൾ, ഷെഡ്യൂൾ ചെയ്ത ജോലികൾ, രഹസ്യങ്ങൾ, ലോഗുകൾ നീക്കം ചെയ്യുക',
      fullConsequence: 'എല്ലാം - Chat GUI, OpenAmer ഏജന്റ്, നിങ്ങളുടെ കോൺഫിഗ്, ചാറ്റുകൾ, രഹസ്യങ്ങൾ, ലോഗുകൾ'
    },
    billingUi: {
      threshold: 'പരിധി',
      thresholdAria: 'ഓട്ടോ-റിഫിൽ പരിധി',
      reloadTo: 'റീലോഡ് ചെയ്യുക',
      reloadToAria: 'ഓട്ടോ-റിഫിൽ റീലോഡ്-ടു തുക',
      turnOffQuestion: 'ഓട്ടോ-റിഫിൽ ഓഫ് ചെയ്യണോ?',
      turnOff: 'ഓഫ് ചെയ്യുക',
      disable: 'പ്രവർത്തനരഹിതമാക്കുക',
      openVerification: 'സ്ഥിരീകരണ പേജ് തുറക്കുക',
      dismiss: 'ഒഴിവാക്കുക',
      waiting: 'സ്ഥിരീകരണ ലിങ്കിനായി കാത്തിരിക്കുന്നു…',
      verifyToContinue: 'തുടരാൻ സ്ഥിരീകരിക്കുക',
      openPortal: 'പോർട്ടൽ തുറക്കുക',
      currentPlan: 'നിലവിലെ പ്ലാൻ',
      scheduled: 'ഷെഡ്യൂൾ ചെയ്തത്',
      downgrade: 'ഡൗൺഗ്രേഡ് ചെയ്യുക',
      backToBilling: 'ബില്ലിംഗിലേക്ക് മടങ്ങുക',
      plans: 'പ്ലാനുകൾ',
      noPlans: 'ഇപ്പോൾ മാറാൻ പ്ലാനുകളൊന്നും ലഭ്യമല്ല.',
      tryAgain: 'വീണ്ടും ശ്രമിക്കുക'
    },
    memoryProvider: {
      loadFailed: error => `മെമ്മറി പ്രൊവൈഡർ ക്രമീകരണങ്ങൾ ലോഡ് ചെയ്യാനായില്ല: ${error}`,
      retry: 'വീണ്ടും ശ്രമിക്കുക',
      loading: 'മെമ്മറി പ്രൊവൈഡർ ക്രമീകരണങ്ങൾ ലോഡ് ചെയ്യുന്നു...',
      settingsTitle: label => `${label} ക്രമീകരണങ്ങൾ`,
      pillSet: label => `${label} സെറ്റ് ചെയ്തു`,
      pillUnset: label => `${label} സെറ്റ് ചെയ്തിട്ടില്ല`,
      fullConfig: 'പൂർണ്ണ കോൺഫിഗ്…'
    }
  },
  messaging: {
    states: {
      connecting: 'ബന്ധിപ്പിക്കുന്നു',
      disabled: 'പ്രവർത്തനരഹിതം',
      fatal: 'പിശക്',
      gateway_stopped: 'മെസേജിംഗ് ഗേറ്റ്വേ നിർത്തി',
      not_configured: 'സെറ്റപ്പ് ആവശ്യം',
      pending_restart: 'റീസ്റ്റാർട്ട് ആവശ്യം',
      retrying: 'വീണ്ടും ശ്രമിക്കുന്നു',
      startup_failed: 'സ്റ്റാർട്ടപ്പ് പരാജയപ്പെട്ടു',
      connected: 'ബന്ധിപ്പിച്ചു'
    },
    unknown: 'അജ്ഞാതം',
    hintPendingRestart: 'ഈ മാറ്റം പ്രയോഗിക്കാൻ സ്റ്റാറ്റസ് ബാറിൽ നിന്ന് ഗേറ്റ്വേ റീസ്റ്റാർട്ട് ചെയ്യുക.',
    hintGatewayStopped: 'കണക്ട് ചെയ്യാൻ സ്റ്റാറ്റസ് ബാറിൽ നിന്ന് ഗേറ്റ്വേ ആരംഭിക്കുക.',
    credentialsSet: 'ക്രെഡൻഷ്യലുകൾ സെറ്റ് ചെയ്തു',
    needsSetup: 'സെറ്റപ്പ് ആവശ്യം',
    gatewayStopped: 'മെസേജിംഗ് ഗേറ്റ്വേ നിർത്തി',
    getCredentials: 'നിങ്ങളുടെ ക്രെഡൻഷ്യലുകൾ നേടുക',
    openSetupGuide: 'സെറ്റപ്പ് ഗൈഡ് തുറക്കുക',
    required: 'ആവശ്യമാണ്',
    recommended: 'ശുപാർശ ചെയ്യുന്നു',
    noTokenNeeded:
      'ഈ പ്ലാറ്റ്ഫോമിന് ഇവിടെ ടോക്കൺ ആവശ്യമില്ല. മുകളിലെ സെറ്റപ്പ് ഗൈഡ് ഉപയോഗിച്ച്, താഴെ ഇത് പ്രവർത്തനക്ഷമമാക്കുക.',
    enabled: 'പ്രവർത്തനക്ഷമം',
    disabled: 'പ്രവർത്തനരഹിതം',
    unsavedChanges: 'സംരക്ഷിക്കാത്ത മാറ്റങ്ങൾ',
    saving: 'സംരക്ഷിക്കുന്നു...',
    saveChanges: 'മാറ്റങ്ങൾ സംരക്ഷിക്കുക',
    saved: 'സംരക്ഷിച്ചു',
    replaceValue: 'നിലവിലെ മൂല്യം മാറ്റിസ്ഥാപിക്കുക',
    openDocs: 'ഡോക്സ് തുറക്കുക',
    restartToApply: 'ഗേറ്റ്വേ റീസ്റ്റാർട്ട് ചെയ്തതിന് ശേഷം ഈ മാറ്റം പ്രാബല്യത്തിൽ വരും.',
    restartToReconnect: 'ഗേറ്റ്വേ റീസ്റ്റാർട്ട് ചെയ്തതിന് ശേഷം പുതിയ ക്രെഡൻഷ്യലുകൾ പ്രാബല്യത്തിൽ വരും.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ബോട്ട് ടോക്കൺ',
        help: '@BotFather ഉപയോഗിച്ച് ഒരു ബോട്ട് സൃഷ്ടിച്ച്, അത് നൽകുന്ന ടോക്കൺ പേസ്റ്റ് ചെയ്യുക.',
        placeholder: 'Telegram ബോട്ട് ടോക്കൺ പേസ്റ്റ് ചെയ്യുക'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'അനുവദിച്ച Telegram ഉപയോക്തൃ ഐഡികൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. @userinfobot-ൽ നിന്നുള്ള കോമയാൽ വേർതിരിച്ച സംഖ്യാ ഐഡികൾ. ഇതില്ലാതെ, ആർക്കും നിങ്ങളുടെ ബോട്ടിന് നേരിട്ട് സന്ദേശം അയയ്ക്കാം.'
      },
      TELEGRAM_PROXY: {
        label: 'പ്രോക്സി URL',
        help: 'Telegram തടഞ്ഞിരിക്കുന്ന നെറ്റ്വർക്കുകളിൽ മാത്രം ആവശ്യമാണ്.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ബോട്ട് ടോക്കൺ',
        help: 'Discord Developer Portal-ൽ ഒരു ആപ്ലിക്കേഷൻ സൃഷ്ടിച്ച്, ഒരു ബോട്ട് ചേർത്ത്, അതിന്റെ ടോക്കൺ പേസ്റ്റ് ചെയ്യുക.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'അനുവദിച്ച Discord ഉപയോക്തൃ ഐഡികൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. കോമയാൽ വേർതിരിച്ച Discord ഉപയോക്തൃ ഐഡികൾ.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'മറുപടി ശൈലി',
        help: 'ആദ്യത്തേത്, എല്ലാം, അല്ലെങ്കിൽ ഓഫ്.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'എല്ലാ ഡിസ്കോർഡ് ഉപയോക്താക്കളെയും അനുവദിക്കുക',
        help: 'വികസനത്തിന് മാത്രം. പ്രവർത്തനക്ഷമമാക്കിയാൽ, അനുവദനീയരുടെ പട്ടികയിലില്ലാത്തവർക്കും ബോട്ടിന് നേരിട്ട് സന്ദേശമയയ്ക്കാം.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'പ്രധാന ചാനൽ ഐഡി',
        help: 'ബോട്ട് സ്വമേധയാ സന്ദേശങ്ങൾ അയയ്ക്കുന്ന ചാനൽ (ക്രോൺ ഫലങ്ങൾ, ഓർമ്മപ്പെടുത്തലുകൾ).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ഹോം ചാനലിന്റെ പേര്',
        help: 'ലോഗുകളിലും സ്റ്റാറ്റസ് ഔട്ട്പുട്ടിലും കാണിക്കാനുള്ള ഹോം ചാനലിന്റെ പേര്.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'എല്ലാ ഐമെസേജ് ഉപയോക്താക്കളെയും അനുവദിക്കുക',
        help: 'ശരിയെങ്കിൽ, ബ്ലൂബബിൾസിന്റെ അനുവദനീയ പട്ടിക ഒഴിവാക്കുക.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'എല്ലാ മാറ്റർമോസ്റ്റ് ഉപയോക്താക്കളെയും അനുവദിക്കുക'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ഹോം ചാനൽ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'എല്ലാ QQ ഉപയോക്താക്കളെയും അനുവദിക്കുക'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ഹോം ചാനൽ',
        help: 'ക്രോൺ സന്ദേശങ്ങൾ അയയ്ക്കാനുള്ള ഡിഫോൾട്ട് ചാനൽ അല്ലെങ്കിൽ ഗ്രൂപ്പ്.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ഹോം ചാനലിന്റെ പേര്'
      },
      SLACK_BOT_TOKEN: {
        label: 'സ്ലാക്ക് ബോട്ട് ടോക്കൺ',
        help: 'നിങ്ങളുടെ Slack ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്ത ശേഷം OAuth & Permissions-ൽ നിന്നുള്ള ബോട്ട് ടോക്കൺ ഉപയോഗിക്കുക.',
        placeholder: 'Slack ബോട്ട് ടോക്കൺ പേസ്റ്റ് ചെയ്യുക'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ആപ്പ് ടോക്കൺ',
        help: 'Socket Mode-ന് ആവശ്യമായ ആപ്പ്-ലെവൽ ടോക്കൺ ഉപയോഗിക്കുക.',
        placeholder: 'Slack ആപ്പ് ടോക്കൺ പേസ്റ്റ് ചെയ്യുക'
      },
      SLACK_ALLOWED_USERS: {
        label: 'അനുവദനീയമായ Slack ഉപയോക്താവ് ഐഡികൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. കോമ ഉപയോഗിച്ച് വേർതിരിച്ച Slack ഉപയോക്താവ് ഐഡികൾ.'
      },
      MATTERMOST_URL: {
        label: 'സെർവർ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ബോട്ട് ടോക്കൺ'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'അനുവദനീയമായ ഉപയോക്താവ് ഐഡികൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. കോമ ഉപയോഗിച്ച് വേർതിരിച്ച Mattermost ഉപയോക്താവ് ഐഡികൾ.'
      },
      MATRIX_HOMESERVER: {
        label: 'ഹോംസെർവർ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ആക്സസ് ടോക്കൺ'
      },
      MATRIX_USER_ID: {
        label: 'ബോട്ട് ഉപയോക്താവ് ഐഡി',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'അനുവദനീയമായ Matrix ഉപയോക്താവ് ഐഡികൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. @user:server ഫോർമാറ്റിൽ കോമ ഉപയോഗിച്ച് വേർതിരിച്ച ഉപയോക്താവ് ഐഡികൾ.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ബ്രിഡ്ജ് URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'രൺ ചെയ്യുന്ന signal-cli REST ബ്രിഡ്ജിന്റെ URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ഫോൺ നമ്പർ',
        help: 'നിങ്ങളുടെ signal-cli ബ്രിഡ്ജിൽ രജിസ്റ്റർ ചെയ്ത നമ്പർ.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'അനുവദനീയമായ Signal ഉപയോക്താക്കൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. കോമ ഉപയോഗിച്ച് വേർതിരിച്ച Signal ഐഡന്റിഫയറുകൾ.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ബ്രിഡ്ജ് പ്രവർത്തനക്ഷമമാക്കുക',
        help: 'താഴെയുള്ള ടോഗിൾ വഴി സ്വയമേവ ക്രമീകരിക്കും. നിങ്ങൾക്ക് ആവശ്യമാണെന്ന് ഉറപ്പില്ലെങ്കിൽ മാറ്റം വരുത്തരുത്.'
      },
      WHATSAPP_MODE: {
        label: 'ബ്രിഡ്ജ് മോഡ്'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'അനുവദനീയമായ WhatsApp ഉപയോക്താക്കൾ',
        help: 'ശുപാർശ ചെയ്യുന്നു. കോമ ഉപയോഗിച്ച് വേർതിരിച്ച ഫോൺ നമ്പറുകൾ അല്ലെങ്കിൽ WhatsApp ഐഡികൾ.'
      }
    },
    search: 'സന്ദേശങ്ങൾ തിരയുക...',
    loading: 'സന്ദേശമയയ്ക്കൽ പ്ലാറ്റ്‌ഫോമുകൾ ലോഡുചെയ്യുന്നു...',
    loadFailed: 'സന്ദേശമയയ്ക്കൽ പ്ലാറ്റ്‌ഫോമുകൾ ലോഡുചെയ്യാനായില്ല',
    advanced: count => `വിപുലമായത് (${count})`,
    clearField: key => `${key} മായ്‌ക്കുക`,
    enableAria: name => `${name} പ്രവർത്തനക്ഷമമാക്കുക`,
    disableAria: name => `${name} പ്രവർത്തനരഹിതമാക്കുക`,
    platformEnabled: name => `${name} പ്രവർത്തനക്ഷമമാക്കി`,
    platformDisabled: name => `${name} പ്രവർത്തനരഹിതമാക്കി`,
    setupSaved: name => `${name} സജ്ജീകരണം സംരക്ഷിച്ചു`,
    keyCleared: key => `${key} മായ്ച്ചു`,
    setupUpdated: name => `${name} സജ്ജീകരണം പുതുക്കി.`,
    failedUpdate: name => `${name} പുതുക്കാനായില്ല`,
    failedSave: name => `${name} സംരക്ഷിക്കാനായില്ല`,
    failedClear: key => `${key} മായ്ക്കാനായില്ല`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'പേരുമാറ്റുക…',
    editSoul: 'SOUL.md എഡിറ്റ് ചെയ്യുക…',
    copySetup: 'സെറ്റപ്പ് പകർത്തുക',
    copying: 'പകർത്തുന്നു...',
    modelLabel: 'മോഡൽ',
    skillsLabel: 'സ്കിൽസ്',
    notSet: 'സെറ്റ് ചെയ്തിട്ടില്ല',
    soulDesc: 'ഈ പ്രൊഫൈലിൽ ഉൾച്ചേർത്ത സിസ്റ്റം പ്രോംപ്റ്റും പെർസോണ നിർദ്ദേശങ്ങളും.',
    soulOptional: 'നിർബന്ധമല്ല',
    soulPlaceholderCloned: 'ക്ലോണ് ചെയ്തത്',
    soulPlaceholderEmpty: 'ശൂന്യം',
    unsavedChanges: 'സേവ് ചെയ്യാത്ത മാറ്റങ്ങൾ',
    loadingSoul: 'SOUL.md ലോഡ് ചെയ്യുന്നു...',
    emptySoul: 'ശൂന്യമായ SOUL.md — പെർസോണ എഴുതിത്തുടങ്ങുക...',
    saving: 'സേവ് ചെയ്യുന്നു...',
    saveSoul: 'SOUL.md സേവ് ചെയ്യുക',
    deleteTitle: 'പ്രൊഫൈൽ ഇല്ലാതാക്കണോ?',
    deleteDescPrefix: 'ഇത് ഇല്ലാതാക്കും',
    deleteDescMid: 'കൂടാതെ അതിന്റെ',
    deleteDescSuffix: 'ഡയറക്ടറി നീക്കം ചെയ്യും. ഇത് പഴയപടിയാക്കാനാകില്ല.',
    deleting: 'ഇല്ലാതാക്കുന്നു...',
    createDesc: 'പ്രൊഫൈലുകൾ സ്വതന്ത്ര OpenAmer എൻവയോൺമെന്റുകളാണ്: വേറിട്ട കോൺഫിഗ്, സ്കിൽസ്, SOUL.md.',
    nameLabel: 'പേര്',
    cloneFrom: 'ക്ലോൺ ചെയ്യേണ്ട ഉറവിടം',
    cloneFromNone: 'ഒന്നുമില്ല (ശൂന്യം)',
    cloneFromDesc: 'തിരഞ്ഞെടുത്ത സ്രോതസ്സ് പ്രൊഫൈലിൽ നിന്ന് കോൺഫിഗ്, സ്കിൽസ്, SOUL.md എന്നിവ പകർത്തുന്നു.',
    cloneFromDefault: 'സ്ഥിരസ്ഥിതിയിൽ നിന്ന് ക്ലോൺ ചെയ്യുക',
    cloneFromDefaultDesc: 'നിങ്ങളുടെ സ്ഥിരസ്ഥിതി പ്രൊഫൈലിൽ നിന്ന് കോൺഫിഗ്, സ്കിൽസ്, SOUL.md എന്നിവ പകർത്തുന്നു.',
    nameRequired: 'പേര് നിർബന്ധമാണ്.',
    creating: 'സൃഷ്ടിക്കുന്നു...',
    createAction: 'പ്രൊഫൈൽ സൃഷ്ടിക്കുക',
    renameTitle: 'പ്രൊഫൈൽ പേരുമാറ്റുക',
    renameDescPrefix: 'പേരുമാറ്റുന്നത് പ്രൊഫൈൽ ഡയറക്ടറിയും അതിലെ ഏതെങ്കിലും റാപ്പർ സ്ക്രിപ്റ്റുകളും പുതുക്കുന്നു',
    renameDescSuffix: '.',
    newNameLabel: 'പുതിയ പേര്',
    renaming: 'പേരുമാറ്റുന്നു...',
    created: 'പ്രൊഫൈൽ സൃഷ്ടിച്ചു',
    renamed: 'പ്രൊഫൈൽ പേരുമാറ്റി',
    deleted: 'പ്രൊഫൈൽ ഇല്ലാതാക്കി',
    setupCopied: 'സെറ്റപ്പ് കമാൻഡ് പകർത്തി',
    rename: 'പേര് മാറ്റുക',
    soulSaved: 'SOUL.md സംരക്ഷിച്ചു',
    failedLoad: 'പ്രൊഫൈലുകൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    failedDelete: 'പ്രൊഫൈൽ ഇല്ലാതാക്കാൻ പരാജയപ്പെട്ടു',
    failedCopy: 'സജ്ജീകരണ കമാൻഡ് പകർത്താൻ പരാജയപ്പെട്ടു',
    failedLoadSoul: 'SOUL.md ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    failedSaveSoul: 'SOUL.md സംരക്ഷിക്കാൻ പരാജയപ്പെട്ടു',
    failedCreate: 'പ്രൊഫൈൽ സൃഷ്ടിക്കാൻ പരാജയപ്പെട്ടു',
    failedRename: 'പ്രൊഫൈൽ പുനർനാമകരണം പരാജയപ്പെട്ടു',
    close: 'പ്രൊഫൈലുകൾ അടയ്ക്കുക',
    nameHint: 'ചെറിയ അക്ഷരങ്ങൾ, അക്കങ്ങൾ, ഹൈഫനുകൾ, അടിവരകൾ. ആദ്യം അക്ഷരമോ അക്കമോ ആയിരിക്കണം.',
    title: 'പ്രൊഫൈലുകൾ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'പ്രൊഫൈലുകൾ തിരയുക...',
    loading: 'പ്രൊഫൈലുകൾ ലോഡ് ചെയ്യുന്നു...',
    newProfile: 'പുതിയ പ്രൊഫൈൽ',
    allProfiles: 'എല്ലാ പ്രൊഫൈലുകളും',
    showAllProfiles: 'എല്ലാ പ്രൊഫൈലുകളും കാണിക്കുക',
    switchToProfile: name => `${name}-ലേക്ക് മാറുക`,
    manageProfiles: 'പ്രൊഫൈലുകൾ നിയന്ത്രിക്കുക…',
    actionsFor: name => `${name}-നായുള്ള പ്രവർത്തനങ്ങൾ`,
    color: 'നിറം…',
    colorFor: name => `${name}-നായുള്ള നിറം`,
    setColor: color => `നിറം നിശ്ചയിക്കുക ${color}`,
    autoColor: 'ഓട്ടോ',
    noProfiles: 'ഇതുവരെ പ്രൊഫൈലുകളില്ല.',
    selectPrompt: 'വിശദാംശങ്ങൾ കാണാൻ ഒരു പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക.',
    refresh: 'പ്രൊഫൈലുകൾ പുതുക്കുക',
    refreshing: 'പ്രൊഫൈലുകൾ പുതുക്കുന്നു',
    default: 'ഡിഫോൾട്ട',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'പരിസ്ഥിതി',
    defaultBadge: 'ഡിഫോൾട്ട',
    soulPlaceholder: mode =>
      `ഈ പ്രൊഫൈലിനായുള്ള സിസ്റ്റം പ്രോംപ്റ്റ് / പേഴ്സണ. ${mode} ഡിഫോൾട്ട് നിലനിർത്താൻ ഇത് ശൂന്യമായി വിടുക.`,
    invalidName: hint => `അസാധുവായ പേര്. ${hint}`
  },
  sidebar: {
    row: {
      sessionRunning: 'സെഷൻ പ്രവർത്തിക്കുന്നു',
      needsInput: 'നിങ്ങളുടെ ഇൻപുട്ട് വേണം',
      waitingForAnswer: 'നിങ്ങളുടെ ഉത്തരത്തിനായി കാത്തിരിക്കുന്നു',
      finishedUnread: 'പൂർത്തിയായി — വായിച്ചിട്ടില്ല',
      backgroundRunning: 'പശ്ചാത്തല ടാസ്ക് പ്രവർത്തിക്കുന്നു',
      renamed: 'പേരുമാറ്റി',
      renameFailed: 'പേരുമാറ്റം പരാജയപ്പെട്ടു',
      renameTitle: 'സെഷന്റെ പേരുമാറ്റുക',
      renameDesc: 'ഈ ചാറ്റിന് ഓർമ്മയിൽ നിൽക്കുന്ന ശീർഷകം നൽകുക. മായ്ക്കാൻ ശൂന്യമായി വിടുക.',
      untitledPlaceholder: 'തലക്കെട്ടില്ലാത്ത സെഷൻ',
      ageNow: 'ഇപ്പോൾ',
      ageDay: 'ദിവസം',
      ageHour: 'മണിക്കൂർ',
      ageMin: 'മിനിറ്റ്',
      pin: 'പിൻ ചെയ്യുക',
      unpin: 'അൺപിൻ ചെയ്യുക',
      copyId: 'ID പകർത്തുക',
      export: 'എക്സ്പോർട്ട് ചെയ്യുക',
      branchFrom: 'ബ്രാഞ്ച്',
      rename: 'പേരുമാറ്റുക',
      archive: 'ആർക്കൈവ് ചെയ്യുക',
      newWindow: 'പുതിയ വിൻഡോ',
      hideTabBar: 'ടാബ് ബാർ മറയ്ക്കുക',
      openInNewTab: 'പുതിയ ടാബിൽ തുറക്കുക',
      openInSplit: 'സ്പ്ലിറ്റിൽ തുറക്കുക',
      copyIdFailed: 'സെഷൻ ID പകർത്താനായില്ല',
      actionsFor: title => `${title}-നായുള്ള പ്രവർത്തനങ്ങൾ`,
      sessionActions: 'സെഷൻ പ്രവർത്തനങ്ങൾ',
      handoffOrigin: platform => `${platform}-ൽ നിന്ന് കൈമാറി`,
      ownedByProfile: profile => `പ്രൊഫൈൽ: ${profile}`,
      untitledChat: id => `ചാറ്റ് ${id}`
    },
    dateDivider: {
      today: 'ഇന്ന് നേരത്തെ',
      yesterday: 'ഇന്നലെ',
      thisWeek: 'ഈ ആഴ്ച നേരത്തെ',
      lastWeek: 'കഴിഞ്ഞ ആഴ്ച',
      thisMonth: 'ഈ മാസം നേരത്തെ'
    },
    projects: {
      createFailed: 'പ്രോജക്ട് സൃഷ്ടിക്കാനായില്ല',
      staleBackend:
        'പ്രോജക്ടുകൾ സൃഷ്ടിക്കാൻ OpenAmer ബാക്കെൻഡ് അപ്ഡേറ്റ് ചെയ്യുക — ഈ ഡെസ്ക്ടോപ്പ് ആപ്പിനേക്കാൾ പഴയതാണ് നിങ്ങളുടെ ബാക്കെൻഡ് (ക്രമീകരണങ്ങൾ → അപ്ഡേറ്റുകൾ → ബാക്കെൻഡ്).',
      deleteConfirm:
        'ഇത് സേവ് ചെയ്ത പ്രോജക്ട് OpenAmer-ൽ നിന്ന് നീക്കം ചെയ്യും. ഫയലുകൾ, git റിപ്പോകൾ, വർക്ക്ട്രീകൾ എന്നിവ മാറ്റമില്ലാതെ തുടരും.',
      startWork: 'പുതിയ വർക്ക്ട്രീ',
      newWorktreeTitle: 'പുതിയ വർക്ക്ട്രീ',
      newWorktreeDesc: 'ഈ വർക്ക്ട്രീയുടെ ബ്രാഞ്ചിന് പേര് നൽകുക.',
      branchPlaceholder: 'ഉദാ. my-feature',
      baseBranchPlaceholder: 'ബ്രാഞ്ചുകൾ തിരയുക…',
      baseBranchNone: 'ബ്രാഞ്ചുകളൊന്നും കണ്ടെത്തിയില്ല',
      startWorkFailed: 'വർക്ക്ട്രീ സൃഷ്ടിക്കാനായില്ല',
      convertBranch: 'ഒരു ബ്രാഞ്ച് പരിവർത്തനം ചെയ്യുക…',
      convertBranchTitle: 'ഒരു ബ്രാഞ്ച് പരിവർത്തനം ചെയ്യുക',
      convertBranchDesc:
        'ചെക്കൗട്ട് ചെയ്ത ബ്രാഞ്ചുകൾ തുറക്കുക, അല്ലെങ്കിൽ സ്വതന്ത്ര ബ്രാഞ്ചിനായി ഒരു വർക്ക്ട്രീ സൃഷ്ടിക്കുക.',
      convertBranchPlaceholder: 'ബ്രാഞ്ചുകൾ തിരയുക…',
      convertBranchInstead: 'നിലവിലുള്ള ബ്രാഞ്ച് പരിവർത്തനം ചെയ്യുക',
      branchOpenExisting: 'തുറക്കുക',
      branchSwitchHome: 'ഹോം മാറ്റുക',
      branchCreateWorktree: 'പുതിയ വർക്ക്ട്രീ',
      branchesLoading: 'ബ്രാഞ്ചുകൾ ലോഡ് ചെയ്യുന്നു…',
      noBranches: 'ബ്രാഞ്ചുകളൊന്നും കണ്ടെത്തിയില്ല',
      removeWorktree: 'വർക്ക്ട്രീ നീക്കം ചെയ്യുക',
      removeWorktreeFailed: 'വർക്ക്ട്രീ നീക്കം ചെയ്യാനായില്ല (കമ്മിറ്റ് ചെയ്യാത്ത മാറ്റങ്ങൾ?)',
      removeWorktreeConfirm:
        'ഇത് git-ൽ നിന്ന് നീക്കം ചെയ്യുക (വർക്ക്ട്രീ ഡയറക്ടറി ഇല്ലാതാക്കും; ബ്രാഞ്ച് തുടരും), അല്ലെങ്കിൽ സൈഡ്ബാറിൽ നിന്ന് ലെയിൻ മറയ്ക്കുകയും വർക്ക്ട്രീ ഡിസ്കിൽ വിടുകയും ചെയ്യുക.',
      removeWorktreeDirty:
        'ഈ വർക്ക്ട്രീയിൽ കമ്മിറ്റ് ചെയ്യാത്ത മാറ്റങ്ങളുണ്ട്. നിർബന്ധിതമായി നീക്കം ചെയ്യുക (ആ മാറ്റങ്ങൾ ഒഴിവാക്കും), അല്ലെങ്കിൽ ലെയിൻ മറച്ച് ഡിസ്കിൽ നിലനിർത്തുക.',
      forceRemove: 'നിർബന്ധിതമായി നീക്കുക',
      back: 'എല്ലാ പ്രോജക്ടുകളും',
      sectionLabel: 'പ്രോജക്റ്റുകൾ',
      newButton: 'പുതിയ പ്രോജക്റ്റ്',
      createTitle: 'പുതിയ പ്രോജക്റ്റ്',
      createDesc: 'ഒരു വർക്സ്പെയ്സിന് പേര് നൽകുക, ഒന്നോ അതിലധികമോ ഫോൾഡറുകൾ ചേർക്കുക.',
      renameTitle: 'പ്രോജക്റ്റിന്റെ പേര് മാറ്റുക',
      addFolderTitle: 'ഫോൾഡർ ചേർക്കുക',
      namePlaceholder: 'ഉദാ. Skunkworks',
      foldersLabel: 'ഫോൾഡറുകൾ',
      ideaLabel: 'ആശയം',
      ideaPlaceholder: 'ഈ പ്രോജക്റ്റ് എന്തിനെക്കുറിച്ചാണ്? (IDEA.md-ൽ സേവ് ചെയ്യുന്നു)',
      ideaGenerate: 'ആശയം സൃഷ്ടിക്കുക',
      ideaGenerating: 'സൃഷ്ടിക്കുന്നു…',
      ideaShuffle: 'ടെംപ്ലേറ്റുകൾ ഷഫിൾ ചെയ്യുക',
      noFolders: 'ഇതുവരെ ഫോൾഡറുകൾ ചേർത്തിട്ടില്ല.',
      addFolder: 'ഫോൾഡർ ചേർക്കുക',
      primaryBadge: 'പ്രാഥമിക',
      removeFolder: 'നീക്കം ചെയ്യുക',
      create: 'സൃഷ്ടിക്കുക',
      menu: 'പ്രോജക്റ്റ് പ്രവർത്തനങ്ങൾ',
      menuRename: 'പേരുമാറ്റുക',
      menuAppearance: 'ദൃശ്യരൂപം',
      noColor: 'നിറമില്ല',
      menuAddFolder: 'ഫോൾഡർ ചേർക്കുക',
      menuSetActive: 'സജീവമാക്കുക',
      menuDelete: 'ഇല്ലാതാക്കുക',
      reveal: 'ഫോൾഡറിൽ കാണിക്കുക',
      copyPath: 'പാത പകർത്തുക',
      removeFromSidebar: 'സൈഡ്ബാറിൽ നിന്ന് മറയ്ക്കുക',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} തുറക്കുക`,
      reorder: label => `${label} പുനർക്രമീകരിക്കുക`,
      toggle: label => `${label} സെഷനുകൾ ടോഗിൾ ചെയ്യുക`
    },
    loading: 'ലോഡ് ചെയ്യുന്നു…',
    loadMore: 'കൂടുതൽ ലോഡ് ചെയ്യുക',
    nav: {
      'new-session': 'പുതിയ സെഷൻ',
      skills: 'കഴിവുകൾ',
      messaging: 'സന്ദേശമയയ്ക്കൽ',
      artifacts: 'ആർട്ടിഫാക്ടുകൾ'
    },
    searchAria: 'സെഷനുകൾ തിരയുക',
    searchPlaceholder: 'സെഷനുകൾ തിരയുക…',
    clearSearch: 'തിരയൽ മായ്ക്കുക',
    results: 'ഫലങ്ങൾ',
    pinned: 'പിൻ ചെയ്തത്',
    sessions: 'സെഷനുകൾ',
    cronJobs: 'ക്രോൺ ജോബുകൾ',
    noMatch: query => `"${query}" എന്നതിനോട് പൊരുത്തപ്പെടുന്ന സെഷനുകളില്ല.`,
    groupAriaGrouped: 'സെഷനുകൾ ഒരു ലിസ്റ്റായി കാണിക്കുക',
    groupAriaUngrouped: 'വർക്സ്പെയ്സനുസരണം സെഷനുകൾ ഗ്രൂപ്പ് ചെയ്യുക',
    showProjects: 'പ്രോജക്റ്റുകൾ കാണിക്കുക',
    showSessions: 'സെഷനുകൾ കാണിക്കുക',
    groupTitleGrouped: 'സെഷനുകൾ അൺഗ്രൂപ്പ് ചെയ്യുക',
    groupTitleUngrouped: 'വർക്സ്പെയ്സനുസരണം ഗ്രൂപ്പ് ചെയ്യുക',
    allPinned: 'ഇവിടെയുള്ള എല്ലാം പിൻ ചെയ്തിരിക്കുന്നു. ചാറ്റ് അൺപിൻ ചെയ്താൽ പുതിയവയിൽ കാണാം.',
    shiftClickHint: 'പിൻ ചെയ്യാൻ ചാറ്റിൽ Shift-ക്ലിക്ക് ചെയ്യുക',
    noWorkspace: 'വർക്സ്പെയ്സ് ഇല്ല',
    noProject: 'പ്രോജക്റ്റ് ഇല്ല',
    projectEmpty: 'സെഷനുകൾ ഇല്ല',
    noSessions: 'സെഷനുകൾ ഇല്ല',
    newSessionIn: label => `${label}-ൽ പുതിയ സെഷൻ`,
    showMoreIn: (count, label) => `${count} ${label}-ൽ കൂടുതൽ കാണിക്കുക`,
    loadCount: step => `${step} കൂടുതൽ ലോഡ് ചെയ്യുക`
  },
  composer: {
    message: 'സന്ദേശം',
    placeholderStarting: 'OpenAmer ആരംഭിക്കുന്നു...',
    placeholderReconnecting: 'OpenAmer-ലേക്ക് വീണ്ടും കണക്റ്റ് ചെയ്യുന്നു…',
    placeholderFollowUp: 'ഫോളോ-അപ്പ് അയയ്ക്കുക',
    startVoice: 'വോയ്സ് സംഭാഷണം ആരംഭിക്കുക',
    queueMessage: 'സന്ദേശം ക്യൂവിൽ ചേർക്കുക',
    steer: 'നിലവിലെ റൺ നിയന്ത്രിക്കുക',
    stop: 'നിർത്തുക',
    send: 'അയയ്ക്കുക',
    speaking: 'സംസാരിക്കുന്നു',
    transcribing: 'ട്രാൻസ്ക്രൈബ് ചെയ്യുന്നു',
    thinking: 'ചിന്തിക്കുന്നു',
    muted: 'നിശബ്ദം',
    listening: 'കേൾക്കുന്നു',
    muteMic: 'മൈക്രോഫോൺ നിശബ്ദമാക്കുക',
    unmuteMic: 'മൈക്രോഫോൺ അൺമ്യൂട്ട് ചെയ്യുക',
    stopListening: 'കേൾക്കുന്നത് നിർത്തി അയയ്ക്കുക',
    stopShort: 'നിർത്തുക',
    endConversation: 'വോയ്സ് സംഭാഷണം അവസാനിപ്പിക്കുക',
    endShort: 'അവസാനിപ്പിക്കുക',
    stopDictation: 'ഡിക്ടേഷൻ നിർത്തുക',
    queueResumeTip: 'Stop ഉപയോഗിച്ച് താൽക്കാലികമായി നിർത്തി — ക്യൂവിലുള്ള ടേണുകൾ അയയ്ക്കുന്നത് തുടരുക',
    queueStuckTitle: 'ക്യൂവിലുള്ള സന്ദേശം അയച്ചില്ല',
    queueStuckBody:
      'ക്യൂവിലുള്ള ഒരു ടേൺ വീണ്ടും വീണ്ടും അയയ്ക്കാൻ പരാജയപ്പെട്ടു. അത് ഇപ്പോഴും ക്യൂവിലുണ്ട് — വീണ്ടും അയയ്ക്കാൻ ശ്രമിക്കുക.',
    previewUnavailable: 'പ്രിവ്യൂ ലഭ്യമല്ല',
    dictating: 'ഡിക്ടേറ്റ് ചെയ്യുന്നു',
    preparingAudio: 'ഓഡിയോ തയ്യാറാക്കുന്നു',
    speakingResponse: 'പ്രതികരണം സംസാരിക്കുന്നു',
    readingAloud: 'ഉറക്കെ വായിക്കുന്നു',
    themeSuggestions: 'ഡെസ്ക്ടോപ്പ് തീം നിർദ്ദേശങ്ങൾ',
    noMatchingThemes: 'പൊരുത്തപ്പെടുന്ന തീമുകളില്ല.',
    themeTryPre: 'ശ്രമിക്കുക',
    themeTryPost: '.',
    attachLabel: 'അറ്റാച്ച് ചെയ്യുക',
    files: 'ഫയലുകൾ…',
    folder: 'ഫോൾഡർ…',
    images: 'ചിത്രങ്ങൾ…',
    pasteImage: 'ചിത്രം പേസ്റ്റ് ചെയ്യുക',
    promptSnippets: 'പ്രോംപ്റ്റ് സ്നിപ്പെറ്റുകൾ…',
    tipPre: 'നുറുങ്ങ്: ടൈപ്പ് ചെയ്യുക',
    tipPost: 'ഫയലുകൾ ഇൻലൈൻ ആയി റഫർ ചെയ്യാൻ.',
    snippetsTitle: 'പ്രോംപ്റ്റ് സ്നിപ്പെറ്റുകൾ',
    snippetsDesc: 'കമ്പോസറിലേക്ക് ഇടാൻ ഒരു സ്റ്റാർട്ടർ പ്രോംപ്റ്റ് തിരഞ്ഞെടുക്കുക.',
    dropFiles: 'അറ്റാച്ച് ചെയ്യാൻ ഫയലുകൾ ഇടുക',
    dropSession: 'ഈ ചാറ്റ് ലിങ്ക് ചെയ്യാൻ ഇടുക',
    snippets: {
      codeReview: {
        label: 'കോഡ് അവലോകനം',
        description:
          'നിലവിലെ മാറ്റം റിഗ്രഷനുകൾ, വിട്ടുപോയ എഡ്ജ് കേസുകൾ, കാണാതായ ടെസ്റ്റുകൾ എന്നിവയ്ക്കായി പരിശോധിക്കുക.',
        text: 'ഇത് ബഗുകൾ, റിഗ്രഷനുകൾ, കാണാതായ ടെസ്റ്റുകൾ എന്നിവയ്ക്കായി അവലോകനം ചെയ്യുക.'
      },
      implementationPlan: {
        label: 'ഇംപ്ലിമെന്റേഷൻ പ്ലാൻ',
        description: 'കോഡ് തൊടുന്നതിന് മുമ്പ് ഒരു സമീപനം രൂപരേഖപ്പെടുത്തുക, അങ്ങനെ ഡിഫ് ഫോക്കസ് ചെയ്ത് നിലനിൽക്കും.',
        text: 'കോഡ് മാറ്റുന്നതിന് മുമ്പ് സംക്ഷിപ്തമായ ഒരു ഇംപ്ലിമെന്റേഷൻ പ്ലാൻ തയ്യാറാക്കുക.'
      },
      explainThis: {
        label: 'ഇത് വിശദീകരിക്കുക',
        description:
          'തിരഞ്ഞെടുത്ത കോഡ് എങ്ങനെ പ്രവർത്തിക്കുന്നുവെന്ന് വിശദീകരിച്ച് പ്രധാന ഫയലുകളിലേക്ക് ലിങ്ക് ചെയ്യുക.',
        text: 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നുവെന്ന് വിശദീകരിച്ച് പ്രധാന ഫയലുകൾ ചൂണ്ടിക്കാണിക്കുക.'
      }
    },
    wakingProfile: profile => `${profile} ഉണർത്തുന്നു…`,
    newSessionPlaceholders: [
      'നമ്മൾ എന്താണ് നിർമ്മിക്കുന്നത്?',
      'OpenAmer-ന് ഒരു ടാസ്ക് നൽകുക',
      'നിങ്ങളുടെ മനസ്സിൽ എന്താണ്?',
      'നിങ്ങൾക്ക് എന്താണ് വേണ്ടതെന്ന് വിവരിക്കുക',
      'നമ്മൾ എന്താണ് കൈകാര്യം ചെയ്യേണ്ടത്?',
      'എന്തും ചോദിക്കുക',
      'ഒരു ലക്ഷ്യത്തോടെ ആരംഭിക്കുക'
    ],
    followUpPlaceholders: [
      'തുടർചോദ്യങ്ങൾ അയക്കുക',
      'കൂടുതൽ വിവരങ്ങൾ ചേർക്കുക',
      'അഭ്യർത്ഥന പരിഷ്കരിക്കുക',
      'അടുത്തത് എന്താണ്?',
      'തുടരുക',
      'കൂടുതൽ മുന്നോട്ട് കൊണ്ടുപോവുക',
      'ക്രമീകരിക്കുക അല്ലെങ്കിൽ തുടരുക'
    ],
    transcribingDictation: 'ഡിക്ടേഷൻ ലിപഞ്ചെയ്യുന്നു',
    voiceDictation: 'ശബ്ദ ലിപഞ്ചെയ്യൽ',
    speakReplies: 'മറുപടികൾ ഉച്ചത്തിൽ വായിക്കുക',
    stopSpeakingReplies: 'മറുപടികൾ ഉച്ചത്തിൽ വായിക്കുന്നത് നിർത്തുക',
    lookupLoading: 'തിരയുന്നു…',
    lookupNoMatches: 'പൊരുത്തങ്ങൾ ഇല്ല.',
    lookupTry: 'ശ്രമിക്കുക',
    lookupOr: 'അല്ലെങ്കിൽ',
    commonCommands: 'സാധാരണ കമാൻഡുകൾ',
    hotkeys: 'ഹോട്ട്കീകൾ',
    helpFooter: 'പൂർണ്ണ പാനൽ തുറക്കുന്നു · backspace അടയ്ക്കുന്നു',
    commandDescs: {
      '/help': 'കമാൻഡുകളുടെയും ഹോട്ട്കീകളുടെയും പൂർണ്ണ പട്ടിക',
      '/clear': 'പുതിയ സെഷൻ ആരംഭിക്കുക',
      '/resume': 'മുൻ സെഷൻ പുനരാരംഭിക്കുക',
      '/details': 'ട്രാൻസ്ക്രിപ്റ്റ് വിശദാംശ നില നിയന്ത്രിക്കുക',
      '/copy': 'സിലെക്ഷൻ അല്ലെങ്കിൽ അവസാന അസിസ്റ്റന്റ് സന്ദേശം പകർത്തുക',
      '/quit': 'OpenAmer-ൽ നിന്ന് പുറത്തുകടക്കുക'
    },
    hotkeyDescs: {
      'composer.mention': 'റഫറൻസ് ഫൈലുകൾ, ഫോൾഡറുകൾ, URLs, git',
      'composer.slash': 'സ്ലാഷ് കമാൻഡ് പാലറ്റ്',
      'composer.help': 'ഈ ക്വിക്ക് സഹായം (delete അടയ്ക്കാൻ)',
      'composer.sendNewline': 'അയയ്ക്കുക · Shift+Enter പുതിയ വരിക്ക്',
      'composer.sendQueued': 'അടുത്ത ക്യൂ ചെയ്ത ടേൺ അയയ്ക്കുക',
      'keybinds.openPanel': 'എല്ലാ കീബോർഡ് ഷോർട്ട്കട്ടുകളും',
      'composer.cancel': 'പോപ്പോവർ അടയ്ക്കുക · റൺ റദ്ദാക്കുക',
      'composer.history': 'പോപ്പോവർ / ചരിത്രം ചക്രം ചെയ്യുക'
    },
    attachUrlTitle: 'ഒരു URL ചേർക്കുക',
    attachUrlDesc: 'OpenAmer പേജ് ശേഖരിക്കുകയും ഈ ഘട്ടത്തിനായുള്ള സന്ദർഭമായി ഉൾപ്പെടുത്തുകയും ചെയ്യും.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'പൂർണ്ണമായ URL ഉൾപ്പെടുത്തുക, ഉദാഹരണത്തിന് ',
    attach: 'ചേർക്കുക',
    queued: count => `${count} ക്യൂവിൽ`,
    queuedPaused: count => `${count} ക്യൂവിൽ — താൽക്കാലികമായി നിർത്തി`,
    attachmentOnly: 'അറ്റാച്ച്‌മെന്റ് മാത്രമുള്ള ഘട്ടം',
    emptyTurn: 'ശൂന്യമായ ഘട്ടം',
    attachments: count => `${count} അറ്റാച്ച്‌മെന്റ്${count === 1 ? '' : 's'}`,
    editingInComposer: 'കമ്പോസറിൽ എഡിറ്റ് ചെയ്യുന്നു',
    editingQueuedInComposer: 'കമ്പോസറിൽ ക്യൂ ചെയ്ത ഘട്ടം എഡിറ്റ് ചെയ്യുന്നു',
    queueEdit: 'എഡിറ്റ് ചെയ്യുക',
    queueSendNext: 'അടുത്തത്',
    queueSend: 'അയക്കുക',
    queueDelete: 'വിളിച്ചു കളയുക',
    queueResume: 'പുനരാരംഭിക്കുക',
    previewLabel: label => `${label} പ്രിവ്യൂ കാണുക`,
    couldNotPreview: label => `${label} പ്രിവ്യൂ ചെയ്യാൻ കഴിഞ്ഞില്ല`,
    removeAttachment: label => `${label} നീക്കം ചെയ്യുക`,
    url: 'വെബ് വിലാസം…',
    promptLab: {
      title: 'പ്രോംപ്റ്റ് ലാബ്',
      description: 'തിരയുക, വിഷയം അനുസരിച്ച് കാണുക, അല്ലെങ്കിൽ നിങ്ങളുടെ പ്രോംപ്റ്റുകൾ സേവ് ചെയ്യുക.',
      searchPlaceholder: 'പ്രോംപ്റ്റുകൾ കണ്ടെത്തുക',
      saved: 'സേവ് ചെയ്ത പ്രോംപ്റ്റുകൾ',
      savedEmpty: 'ഇതുവരെ സേവ് ചെയ്ത പ്രോംപ്റ്റുകളില്ല',
      topicsTitle: 'വിഷയങ്ങൾ',
      showLess: 'കുറച്ച് കാണിക്കുക',
      showMore: 'കൂടുതൽ കാണിക്കുക',
      filterAll: 'എല്ലാം',
      filterCore: 'OpenAmer',
      filterOwn: 'എന്റെത്',
      empty: 'പ്രോംപ്റ്റുകളൊന്നും പൊരുത്തപ്പെടുന്നില്ല',
      emptyHint: 'മറ്റൊരു വിഷയം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ തിരയൽ മായ്ക്കുക.',
      newPrompt: 'പുതിയ പ്രോംപ്റ്റ്',
      newPromptTitle: 'ശീർഷകം',
      newPromptBody: '[പ്ലേസ്ഹോൾഡറുകൾ] ഉള്ള പ്രോംപ്റ്റ് ടെക്സ്റ്റ്',
      savePrompt: 'പ്രോംപ്റ്റ് സേവ് ചെയ്യുക',
      cancelPrompt: 'റദ്ദാക്കുക',
      bookmark: 'പ്രോംപ്റ്റ് ബുക്ക്മാർക്ക് ചെയ്യുക',
      unsavePrompt: 'ബുക്ക്മാർക്ക് നീക്കുക',
      removePrompt: 'പ്രോംപ്റ്റ് ഇല്ലാതാക്കുക',
      suggestedByCore: 'OpenAmer നിർദ്ദേശിച്ചത്',
      createdByYou: 'നിങ്ങൾ സൃഷ്ടിച്ചത്',
      insertHint: 'ഒരു പ്രോംപ്റ്റിൽ ഇത് കമ്പോസറിൽ ചേർക്കുന്നു',
      topics: {
        analyze: 'വിശകലനം ചെയ്യുക',
        ask: 'വ്യാഖ്യാനം',
        assist: 'സഹായിക്കുക',
        followUp: 'പിന്നീട് ചോദിക്കുക',
        code: 'കോഡ്',
        create: 'സൃഷ്ടിക്കുക',
        edit: 'തിരുത്തുക',
        learn: 'ഓളം കേൾക്കുക',
        optimize: 'ഓപ്റ്റിമൈസ്',
        personalize: 'വ്യക്തിഗതീകരിക്കുക',
        prepare: 'തैय്യാക്കുക',
        troubleshoot: 'തിരിച്ചടി'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'അസിസ്റ്റന്റ്-സഹിതമായ വിശ্লേഷണം guide manual വിശ്ലേഷണം [പരിഹാരം]: ശക്തികൾ, അശ്രദ്ധാത്മക വിഷയങ്ങൾ, ഏത് രീതിയും ഏത് കേസിന് വിജയമാണെന്ന് തിരിച്ചറിയുക',
          title: 'AI-സഹിതമേയും guide manual-വുമായുള്ള താരതമ്യം'
        },
        'compare-options': {
          body: '[Option A] and [Option B] [project] എതിരേ [ക്രീറ്റീരിയ] അടിസ്ഥാനമാക്കി പ്രോസും കോൺസും പട്ടികപ്പെടുത്തി, അതിനുശേഷം ഏതെങ്കിലും ഒരു പ്രോഫ recommender one with the reason.',
          title: 'A, B ഓപ്ഷനുകൾ തൂക്കിനോക്കുക'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] മുൻപ് നടന്ന പ്രവർത്തനങ്ങൾ എങ്ങനെ താരതമ്യം ചെയ്യുകയും ഇപ്പോഴും പ്രയോഗിക്കാവുന്ന പാഠങ്ങൾ ഏറ്റെടുക്കുക',
          title: 'പഴയ പ്രവർത്തനങ്ങൾ താരതമ്യം ചെയ്യുക'
        },
        'summarize-differences': {
          body: '[tool 1] and [tool 2] [use case] ഉപയോഗം വേണ്ടി [capability], [cost], [effort], [risk] എന്നിവയുടെ അടിസ്ഥാനത്തിൽ ഒരു ടേബിൾ രൂപത്തിൽ പ്രധാന വ്യത്യങ്ങൾ സംക്ഷേപിക്കുക',
          title: 'ടൂളുകൾ വ്യത്യങ്ങൾ സംക്ഷേപിക്കുക'
        },
        'root-cause': {
          body: '[symptom] വിശകലനം ചെയ്യുക root cause side effect മുതൽ വ്യത്യേകമായി തിരിച്ചറിയുക. എല്ലാ ഗൂഢരൂപം പേര് നൽകി, അത് തെളിയിക്കാൻ ഏറ്റവും കൂടുതൽ ചെയ്യേണ്ട പരിശോധന എന്ന് പേര് നൽകുക',
          title: 'ലക്ഷണം ലക്ഷണമേയും വിഭജിക്കുക'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'കേൾക്കൽ മേറ്റർ മാറ്റം'
        },
        'clarify-scope': {
          body: '[task] മുൻപ്, ഏറ്റവും ഡിസൈൻ മാറ്റം വരുത്താൻ ഞാൻ ചോദിക്കേണ്ട അഞ്ച് ചോദ്യങ്ങൾ എനിക്കൂ',
          title: 'നിർമാണം മുമ്പ് വ്യക്തമാക്കുക'
        },
        'challenge-assumptions': {
          body: 'ഈ പദ്ധതിയുടെ [പ്രദേശം] സംബന്ധിച്ച എല്ലാ അനുമാനങ്ങളും പട്ടികപ്പെടുത്തുക. ഏത് സ്ഥിരീകരിച്ചതും ഏത് അനുമാനമാണെന്നും അടയാളപ്പെടുത്തുക.',
          title: 'മറഞ്ഞിരിക്കുന്ന അനുമാനങ്ങൾ വെളിപ്പെടുത്തുക'
        },
        'whats-missing': {
          body: '[ലക്ഷ്യം] പൂർത്തിയായി എന്ന് വിളിക്കാൻ ഇവിടെ എന്താണ് കുറവുള്ളത്? തെളിവുകൾ, പരീക്ഷണങ്ങൾ, രേഖകൾ, പിശക് കൈകാര്യം എന്നിവയിലെ വിടവുകൾ വേർതിരിച്ച് പറയുക.',
          title: 'ഇനിയും എന്താണ് കുറവുള്ളത്'
        },
        'decision-record': {
          body: '[തീരുമാനം] സംബന്ധിച്ച ഒരു ചുരുക്കം തീരുമാന രേഖ എഴുതുക: പശ്ചാത്തലം, പരിഗണിച്ച ഓപ്ഷനുകൾ, തിരഞ്ഞെടുപ്പ്, ഫലങ്ങൾ, അതിനെ മറിച്ചിടാൻ എന്ത് ചെയ്യും.',
          title: 'ഒരു തീരുമാന രേഖ എഴുതുക'
        },
        'second-opinion': {
          body: '[പദ്ധതി അല്ലെങ്കിൽ കോഡ്] ന്റെ സംശയാസ്പദമായ നിരീക്ഷകനായി പ്രവർത്തിക്കുക. ആദ്യം എവിടെ തകരുമെന്ന് നിങ്ങൾ കരുതുന്നു, അതിനെതിരെ ഏറ്റവും ചെലവുകുറഞ്ഞ സംരക്ഷണം എന്താണ്?',
          title: 'രണ്ടാമത്തെ അഭിപ്രായം നേടുക'
        },
        'plan-my-day': {
          body: 'ഈ പദ്ധതിയിലെ തുറന്ന ജോലികളെ സ്വാധീനപ്രകാരം ക്രമീകരിച്ച് ഇന്ന് ചെയ്യേണ്ട മൂന്ന് കാര്യങ്ങൾ തിരഞ്ഞെടുക്കുക, ഓരോന്നിന്റെയും കാരണം സഹിതം.',
          title: 'എന്റെ ദിവസം പദ്ധതിയിടുക'
        },
        'summarize-thread': {
          body: 'ഈ സംഭാഷണം സംക്ഷേപിക്കുക: എടുത്ത തീരുമാനങ്ങൾ, തുറന്ന ചോദ്യങ്ങൾ, അടുത്തത് എന്താണ്. 150 വാക്കുകൾക്കുള്ളിൽ സൂക്ഷിക്കുക.',
          title: 'ഈ ത്രെഡ് സംക്ഷേപിക്കുക'
        },
        'draft-reply': {
          body: '[സന്ദേശം] ന് എന്റെ ശബ്ദത്തിൽ ഒരു മറുപടി തയ്യാറാക്കുക: ചുരുക്കം, വസ്തുതാപരമായ, നിറയ്ക്കൽ ഇല്ല. അവരിൽ നിന്ന് എനിക്ക് ഇപ്പോഴും ആവശ്യമുള്ള ഒരു കാര്യം പറയുക.',
          title: 'ഒരു മറുപടി തയ്യാറാക്കുക'
        },
        checklist: {
          body: '[ലക്ഷ്യം] ഒരു ക്രമീകരിച്ച ചെക്ക്ലിസ്റ്റായി മാറ്റുക, ഓരോ ഇനത്തിനും സ്ഥിരീകരണ ഘട്ടം ഉൾപ്പെടുത്തി, തെളിവില്ലാതെ ഒന്നും പൂർത്തിയായി എന്ന് അടയാളപ്പെടുത്താൻ കഴിയില്ല.',
          title: 'ഇത് ഒരു ചെക്ക്ലിസ്റ്റായി മാറ്റുക'
        },
        'meeting-notes': {
          body: 'ഈ കുറിപ്പുകൾ ഉടമയും അടുത്ത ചുവടും ഉള്ള പ്രവർത്തന ഇനങ്ങളാക്കി മാറ്റി, ഇപ്പോഴും തീരുമാനിക്കാത്തതെന്തെന്ന് പട്ടികപ്പെടുത്തുക.',
          title: 'കുറിപ്പുകൾ പ്രവർത്തനങ്ങളാക്കി'
        },
        'resume-work': {
          body: 'ഈ പദ്ധതിയുടെ നിലവിലെ നില വായിച്ച് നാം എവിടെ നിർത്തി, എന്താണ് സ്ഥിരീകരിച്ചത്, അടുത്ത ഏക ചുവട് എന്താണെന്ന് കൃത്യമായി പറയുക.',
          title: 'നാം നിർത്തിയിടത്ത് നിന്ന് പുനരാരംഭിക്കുക'
        },
        'find-open-todos': {
          body: 'ഈ പദ്ധതിയിൽ TODO, FIXME, പകുതി പൂർത്തിയായ കോഡ് പാതകൾ അന്വേഷിച്ച്, അവയെ അവഗണിച്ചാൽ ഉണ്ടാകുന്ന അപകടം അനുസരിച്ച് ക്രമീകരിക്കുക.',
          title: 'തുറന്ന അവസാനങ്ങൾ കണ്ടെത്തുക'
        },
        'recap-session': {
          body: '[വിഷയം] സംബന്ധിച്ച അവസാന സെഷൻ സംക്ഷേപിക്കുക: ഡിസ്കിൽ എന്താണ് മാറിയത്, എന്താണ് വെറും അവകാശപ്പെട്ടത്, എന്താണ് ഇപ്പോഴും തെളിവ് ആവശ്യമുള്ളത്.',
          title: 'അവസാന സെഷൻ സംക്ഷേപിക്കുക'
        },
        'catch-up-changes': {
          body: 'ഈ റിപ്പോയിൽ [തീയതി അല്ലെങ്കിൽ കമ്മിറ്റ്] മുതൽ എന്താണ് മാറിയതെന്ന് കാണിക്കുക, പെരുമാറ്റ മാറ്റങ്ങൾ, പുനർസംഘടന, ഫോർമാറ്റിംഗ് എന്നിവ വേർതിരിക്കുക.',
          title: 'മാറ്റങ്ങൾ പിന്തുടരുക'
        },
        'restore-context': {
          body: 'റിപ്പോസിറ്ററിയിലും കുറിപ്പുകളിലും നിന്ന് [task] നുള്ള എന്റെ കോൺടെക്സ്റ്റ് പുനർനിർമ്മിക്കുക: അത് എന്താണ് ചെയ്യുന്നത്, എങ്ങനെ ടെസ്റ്റ് ചെയ്യപ്പെടുന്നു, സാധാരണ എവിടെ തകരാറുകൾ ഉണ്ടാകുന്നു.',
          title: 'എന്റെ കോൺടെക്സ്റ്റ് പുനഃസ്ഥാപിക്കുക'
        },
        'code-review': {
          body: 'റിഗ്രഷനുകൾ, ഒഴിവാക്കിയ എഡ്ജ് കേസുകൾ, നഷ്ടപ്പെട്ട ടെസ്റ്റുകൾ എന്നിവയ്ക്കായി നിലവിലെ മാറ്റം പരിശോധിക്കുക. ഗുരുത്വം അനുസരിച്ച് കണ്ടെത്തലുകൾ ഫയൽ, ലൈൻ എന്നിവയോടെ റിപ്പോർട്ട് ചെയ്യുക.',
          title: 'കോഡ് റിവ്യൂ'
        },
        'implementation-plan': {
          body: 'കോഡ് സ്പർശിക്കുന്നതിന് മുമ്പ് ഒരു ചുരുങ്ങിയ നടപ്പാക്കൽ പദ്ധതി എഴുതുക: ഫയലുകൾ, മാറ്റങ്ങളുടെ ക്രമം, അപകടങ്ങൾ, ഓരോ ഘട്ടവും എങ്ങനെ സ്ഥിരീകരിക്കപ്പെടുന്നു.',
          title: 'നടപ്പാക്കൽ പദ്ധതി'
        },
        'explain-this': {
          body: 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് വിശദീകരിക്കുക, പ്രധാന ഫയലുകൾ സൂചിപ്പിക്കുക: എൻട്രി പോയിന്റ്, ഡാറ്റാ പ്രവാഹം, അന്യമായ ഭാഗം.',
          title: 'ഈ കോഡ് വിശദീകരിക്കുക'
        },
        'write-tests': {
          body: 'ഈ മാറ്റം നഷ്ടപ്പെട്ട ടെസ്റ്റുകൾ എഴുതുക, പരിഹാരത്തിന് മുമ്പ് പരാജയപ്പെടുന്ന ഒരു ടെസ്റ്റ് ഉൾപ്പെടെ. അവ പ്രവർത്തിപ്പിച്ച് ഔട്ട്പുട്ട് കാണിക്കുക.',
          title: 'നഷ്ടപ്പെട്ട ടെസ്റ്റുകൾ എഴുതുക'
        },
        'find-bug': {
          body: '[symptom] എന്തുകൊണ്ട് സംഭവിക്കുന്നു എന്ന് കണ്ടെത്തുക. ഓരോ സമയത്തും ഒരു ഹിപോത്തസിസ് രൂപപ്പെടുത്തുക, അളവിലൂടെ തെളിയിക്കുകയോ ഇല്ലാതാക്കുകയോ ചെയ്യുക, പിന്നെ മാത്രമേ കോഡ് മാറ്റൂ.',
          title: 'ബഗ് കണ്ടെത്തുക'
        },
        'tighten-diff': {
          body: 'പ്രശ്നം പരിഹരിക്കുന്ന ഏറ്റവും ചെറിയ ഡിഫിലേക്ക് ഈ മാറ്റം കുറയ്ക്കുക. ഒഴിവാക്കുന്നവയും അതിന്റെ കാരണംയും പട്ടികപ്പെടുത്തുക.',
          title: 'ഡിഫ് ചെറുതാക്കുക'
        },
        'scaffold-feature': {
          body: '[feature] എന്റു-ടു-എൻഡ് സ്കാഫോൾഡ് ചെയ്യുക: ഡാറ്റ മോഡൽ, എൻട്രി പോയിന്റ്, ടെസ്റ്റുകൾ, ഡോക്സ്. നിങ്ങൾ സൃഷ്ടിക്കുന്ന ഓരോ ഫയലും പേരിടുക.',
          title: 'ഒരു ഫീച്ചർ സ്കാഫോൾഡ് ചെയ്യുക'
        },
        'write-readme': {
          body: 'ഈ പ്രോജക്റ്റിനായി ഒരു README എഴുതുക: അത് എന്താണ് ചെയ്യുന്നത്, എങ്ങനെ പ്രവർത്തിപ്പിക്കാം, എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് സ്ഥിരീകരിക്കാം, അറിയപ്പെടുന്ന പരിധികൾ.',
          title: 'README എഴുതുക'
        },
        'api-endpoint': {
          body: '[resource] നുള്ള ഒരു എൻഡ്പോയിന്റ് ചേർക്കുക: റൂട്ടിംഗ്, സാധൂകരണം, പിശക് കേസുകൾ, ഓരോ കേസിനും ഒരു ടെസ്റ്റ്. നിലവിലുള്ള മാതൃകകൾ പിന്തുടരുക.',
          title: 'എൻഡ്പോയിന്റ് ചേർക്കുക'
        },
        'ui-component': {
          body: 'നിലവിലുള്ള പ്രിമിറ്റീവുകൾ ഉപയോഗിച്ച് [component] നിർമ്മിക്കുക: ലോഡിംഗ്, ശൂന്യം, പിശക്, പൂർണ്ണം എന്നീ നിലകൾ, കൂടാതെ കീബോർഡ് ആക്സസ്.',
          title: 'ഒരു UI ഘടകം നിർമ്മിക്കുക'
        },
        'sample-data': {
          body: '[entity] നുള്ള യാഥാർത്ഥ്യപരമായ സാമ്പിൾ ഡാറ്റ സൃഷ്ടിക്കുക: UI നിലനിൽക്കേണ്ട എഡ്ജ് കേസുകൾ വെളിപ്പെടുത്തുന്ന 20 വരികൾ.',
          title: 'സാമ്പിൾ ഡാറ്റ സൃഷ്ടിക്കുക'
        },
        'rename-across': {
          body: 'എല്ലാ സ്ഥലങ്ങളിലും [old name] നെ [new name] ആയി പുനർനാമകരണം ചെയ്യുക, ടെസ്റ്റുകൾ, ഡോക്സ്, കോൺഫിഗ് എന്നിവ ഉൾപ്പെടെ. എഡിറ്റിംഗിന് മുമ്പ് പട്ടിക കാണിക്കുക.',
          title: 'കോഡ്‌ബേസിൽ മുഴുവൻ പുനർനാമകരണം ചെയ്യുക'
        },
        'extract-function': {
          body: '[block] നെ ഒരു പേരിട്ട ഫംഗ്ഷനായി എക്സ്ട്രാക്റ്റ് ചെയ്യുക, ടെസ്റ്റ് സഹിതം. പെരുമാറ്റം അതേപോലെ നിലനിർത്തുക, പേരിന്റെ ശരിത്വം പറയുക.',
          title: 'ഒരു ഫംഗ്ഷൻ എക്സ്ട്രാക്റ്റ് ചെയ്യുക'
        },
        'migrate-api': {
          body: '[call site] നെ [new API] ലേക്ക് മാറ്റുക. എല്ലാ പെരുമാറ്റ വ്യത്യാസങ്ങളും പട്ടികപ്പെടുത്തുക, ഓരോന്നും ടെസ്റ്റോടെ ഉൾപ്പെടുത്തുക.',
          title: 'പുതിയ API ലേക്ക് മാറ്റുക'
        },
        'update-deps': {
          body: '[dependency] നെ ഏറ്റവും പുതിയ അനുയോജ്യ പതിപ്പിലേക്ക് അപ്ഡേറ്റ് ചെയ്യുക, പരിശോധനകൾ നടത്തുക, പരിഹരിച്ച ഡിഫ് ഉപയോഗിച്ച് തകരാറുകൾ റിപ്പോർട്ട് ചെയ്യുക.',
          title: 'ഡിപ്പൻഡൻസികൾ അപ്ഡേറ്റ് ചെയ്യുക'
        },
        'format-pass': {
          body: '[path] ൽ ഫോർമാറ്റർ പ്രവർത്തിപ്പിക്കുക, ഒരു വേർതിരിച്ച കമ്മിറ്റായി, അതുവഴി അടുത്ത യഥാർത്ഥ മാറ്റം വായിക്കാൻ കഴിയുന്ന വിധം. ഡിഫ് ഫോർമാറ്റിംഗ് മാത്രമാണെന്ന് തെളിയിക്കുക.',
          title: 'ഫോർമാറ്റർ-മാത്രം പാസ്'
        },
        'tour-codebase': {
          body: 'ഈ കോഡ്‌ബേസിന്റെ വായനാ ടൂർ നൽകുക: അതിന്റെ ഭൂരിഭാഗം വിശദീകരിക്കുന്ന അഞ്ച് ഫയലുകൾ, ശരിയായ ക്രമത്തിൽ, ഓരോന്നും ഒരു വാക്യത്തിൽ.',
          title: 'കോഡ്‌ബേസ് ടൂർ ചെയ്യുക'
        },
        'teach-concept': {
          body: '[concept] എന്നത് എനിക്ക് [related thing] സംബന്ധിച്ചുള്ള അറിവ് അടിസ്ഥാനമാക്കി പഠിപ്പിക്കുക, ഒരു പ്രവർത്തന ഉദാഹരണവും ഒരു കുടുക്കും സഹിതം.',
          title: 'ആ ആശയം പഠിപ്പിക്കുക'
        },
        'trace-dataflow': {
          body: '[value] സിസ്റ്റത്തിൽ പ്രവേശിക്കുന്നതിൽ നിന്ന് സംഭരിക്കുകയും റെൻഡർ ചെയ്യുകയും ചെയ്യുന്നവരെ ട്രേസ് ചെയ്യുക. ഓരോ ഹോപ്പും ഫയൽ, ഫംഗ്ഷൻ എന്നിവയാൽ പേരിടുക.',
          title: 'ഡാറ്റാ ഫ്ലോ ട്രേസ് ചെയ്യുക'
        },
        'quiz-me': {
          body: '[topic] സംബന്ധിച്ച് അഞ്ചു ചോദ്യങ്ങളുള്ള ക്വിസ് നൽകുക, ക്രമേണ ബുദ്ധിമുട്ട് വർദ്ധിപ്പിച്ച്, ഞാൻ മറന്നവ വിശദീകരിക്കുക.',
          title: 'ക്വിസ് ചെയ്യുക'
        },
        'reading-list': {
          body: '[topic] സംബന്ധിച്ച ഒരു ചുരുങ്ങിയ വായനാ പട്ടിക നൽകുക: പ്രാഥമിക സ്രോതസ്സുകൾ ആദ്യം, ഓരോന്നും എന്ത് ഉത്തരം നൽകുന്നു, എന്ത് നൽകുന്നില്ല എന്ന്.',
          title: 'വായനാ പട്ടിക ക്രമീകരിക്കുക'
        },
        'profile-hotpath': {
          body: '[path or function] പ്രൊഫൈൽ ചെയ്യുക, മുകളിൽ മൂന്ന് ചെലവുകൾ നമ്പറുകളോടെ പേരിടുക. അളവ് വീണ്ടും ആവർത്തിക്കുന്നതുവരെ ഒന്നും മാറ്റരുത്.',
          title: 'ഹോട്ട് പാത പ്രൊഫൈൽ ചെയ്യുക'
        },
        'reduce-tokens': {
          body: '[prompt or request] ന്റെ ടോക്കൺ ചെലവ് പകുതിയായി കുറയ്ക്കുക, ഉത്തരത്തെ മാറ്റുന്ന ഭാഗങ്ങൾ നഷ്ടപ്പെടുത്താതെ. മുൻപും ശേഷവും കാണിക്കുക.',
          title: 'ടോക്കൺ ചെലവ് കുറയ്ക്കുക'
        },
        'cache-plan': {
          body: '[call] നുള്ള ക്യാഷ് രൂപകൽപ്പന ചെയ്യുക: കീ, അസാധുവാക്കൽ, പഴയതാകാനുള്ള അപകടം, പഴയ വായന നടക്കില്ലെന്ന് തെളിയിക്കുന്ന ടെസ്റ്റ്.',
          title: 'കാഷ് ചേർക്കുക'
        },
        'query-tuning': {
          body: '[query] വേഗത്തിലാക്കുക, മുൻപും ശേഷവും പ്ലാൻ കാണിക്കുക. പ്ലാൻ മാറുന്നില്ലെങ്കിൽ, അതു പറയുക, നിർത്തുക.',
          title: 'ക്വറി ക്രമീകരിക്കുക'
        },
        'bundle-size': {
          body: '[bundle] [size] വളർന്നതിന്റെ കാരണം വിശദീകരിക്കുക, പെരുമാറ്റം മാറ്റാതെ അതിനെ നീക്കം ചെയ്യുക. വലുപ്പ വ്യത്യാസം തെളിയിക്കുക.',
          title: 'ബണ്ടിൽ ചുരുക്കുക'
        },
        'set-tone': {
          body: 'ഇനി മുതൽ [tone, e.g. blunt and short] ൽ ഉത്തരം നൽകുക. കോഡും കമ്മിറ്റുകളും ഇംഗ്ലീഷിൽ സൂക്ഷിക്കുക.',
          title: 'ടോൺ സജ്ജമാക്കുക'
        },
        'set-format': {
          body: 'ഫലം ആദ്യം നൽകുക, തുടർന്ന് പരമാവധി മൂന്ന് പിന്തുണ വരികൾ. മുൻകൂർ വാചകം ഇല്ല, അവസാനത്തിൽ സംഗ്രഹം ഇല്ല.',
          title: 'ഉത്തരം ഫോർമാറ്റ് സജ്ജമാക്കുക'
        },
        'define-boundaries': {
          body: 'ഈ പ്രോജക്റ്റിനുള്ള ഈ നിയമങ്ങൾ ഓർക്കുക: എല്ലായ്പ്പോഴും [do this], ഒരിക്കലും [do that] ചെയ്യരുത്. വീണ്ടും ചോദിക്കാതെ അവ പ്രയോഗിക്കുക.',
          title: 'ചെയ്യുക, ചെയ്യരുത് നിർവചിക്കുക'
        },
        'remember-context': {
          body: 'ഇത് സ്ഥിരമായ കോൺടെക്സ്റ്റായി സൂക്ഷിക്കുക: [fact]. ഭാവി സെഷനുകളിൽ ചോദിക്കാതെ ഉപയോഗിക്കുക.',
          title: 'ഈ കോൺടെക്സ്റ്റ് ഓർക്കുക'
        },
        'explain-my-style': {
          body: 'എന്റെ അവസാന സന്ദേശങ്ങൾ വായിച്ച് എന്റെ പ്രവർത്തന ശൈലി അഞ്ചു പോയിന്റുകളിൽ വിവരിക്കുക, തുടർന്ന് അതിനനുസരിച്ച് നിങ്ങൾ എന്ത് മാറ്റണം എന്ന് പറയുക.',
          title: 'എന്റെ ശൈലി വായിക്കുക'
        },
        'release-checklist': {
          body: '[version] നുള്ള റിലീസ് ചെക്ക്ലിസ്റ്റ് എഴുതുക: എന്താണ് സ്ഥിരീകരിച്ചത്, എന്താണ് ഷിപ്പ് ചെയ്തത്, എന്താണ് പ്രഖ്യാപിച്ചത്, റോള്ബാക്ക് ട്രിഗർ.',
          title: 'റിലീസ് ചെക്ക്ലിസ്റ്റ്'
        },
        'migration-plan': {
          body: '[change] നുള്ള മൈഗ്രേഷൻ പ്ലാൻ എഴുതുക: ഘട്ടങ്ങളുടെ ക്രമം, സുരക്ഷിതമായി രണ്ടുതവണ പ്രവർത്തിക്കുന്നതെന്ത്, ഓരോ ഘട്ടവും എങ്ങനെ സ്ഥിരീകരിക്കാം.',
          title: 'മൈഗ്രേഷൻ പ്ലാൻ'
        },
        'test-plan': {
          body: '[feature] നുള്ള ടെസ്റ്റ് പ്ലാൻ എഴുതുക: പ്രധാനപ്പെട്ട കേസുകൾ, ഓരോന്നും ഒരു ടെസ്റ്റ്, ആദ്യം ഏത് എഴുതും.',
          title: 'ടെസ്റ്റ് പ്ലാൻ'
        },
        'risk-register': {
          body: '[plan] ന്റെ അപകടങ്ങൾ സാധ്യത, സ്വാധീനം, ഓരോന്നിനും ഏറ്റവും കുറഞ്ഞ പ്രാരംഭ സൂചന എന്നിവയോടെ പട്ടികപ്പെടുത്തുക.',
          title: 'റിസ്ക് രജിസ്റ്റർ'
        },
        'rollback-plan': {
          body: '[change] നുള്ള റോള്ബാക്ക് പ്ലാൻ എഴുതുക: കൃത്യമായ പടികൾ, സംരക്ഷിക്കേണ്ട ഡാറ്റ, റോള്ബാക്ക് പ്രവർത്തിച്ചതെന്ന് തെളിയിക്കുന്ന വിധം.',
          title: 'റോള്ബാക്ക് പ്ലാൻ'
        },
        'debug-repro': {
          body: '[bug] ന്റെ ഏറ്റവും ചെറിയ പുനരുത്ഥാനം നിർമ്മിച്ച് അത് പരാജയപ്പെടുന്നത് കാണിക്കുക. പുനരുത്ഥാനം വിശ്വസനീയമാകുന്നതിന് മുമ്പ് പരിഹാരം ഇല്ല.',
          title: 'ഒരു പുനരുത്ഥാനം നിർമ്മിക്കുക'
        },
        'read-stacktrace': {
          body: 'ഈ സ്റ്റാക്ക് ട്രേസ് വായിക്കുക, ഞങ്ങളുടെത് ആദ്യ ഫ്രെയിം പേരിടുക, അപ്പോൾ കോഡിന്റെ അവസ്ഥ എന്തായിരുന്നു എന്ന് പറയുക.',
          title: 'സ്റ്റാക്ക് ട്രേസ് വായിക്കുക'
        },
        'flaky-test': {
          body: '[test] അസ്ഥിരമായിരിക്കുന്നതിന്റെ കാരണം കണ്ടെത്തുക: സമയമാണോ, പങ്കിടുന്ന സ്റ്റേറ്റാണോ, അല്ലെങ്കിൽ പരിസരണമാണോ? തെളിവ് റിപ്പോർട്ട് ചെയ്ത്, പിന്നെ കാരണം പരിഹരിക്കുക.',
          title: 'അസ്ഥിരമായ ടെസ്റ്റിനെ കൽപ്പിക്കുക'
        },
        'env-diff': {
          body: '[thing] പ്രവർത്തിക്കുന്ന പരിസരണവും അത് പരാജയപ്പെടുന്ന പരിസരണവും താരതമ്യം ചെയ്യുക: വേർഷനുകൾ, പാത്തുകൾ, എൻവി വാരിയബിൾസ്, അനുമതികൾ.',
          title: 'പരിസരണങ്ങൾ താരതമ്യം ചെയ്യുക'
        },
        'recover-state': {
          body: 'ഈ സ്റ്റേറ്റ് തെറ്റാണ്: [symptom]. ഇപ്പോഴും ശരിയായിരിക്കുന്നത് എന്താണെന്ന് കണ്ടെത്തുക, അതിന് ബാക്കപ്പ് എടുക്കുക, പിന്നെ ഓരോ പരിശോധിക്കാവുന്ന ചുവടിയായി ഒന്നാണ്ടാണ്ടായി പരിഹരിക്കുക.',
          title: 'തെറ്റായ സ്റ്റേറ്റ് പുനരുവാക്കുക'
        }
      }
    }
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'ഇൻഫറൻസ് പരിശോധിക്കുന്നു',
      disconnected: 'വിച്ഛേദിച്ചു',
      openSystem: 'സിസ്റ്റം പാനൽ തുറക്കുക',
      recentActivity: 'സമീപകാല പ്രവർത്തനം',
      viewAllLogs: 'എല്ലാ ലോഗുകളും കാണുക →',
      messagingPlatforms: 'സന്ദേശ പ്ലാറ്റ്ഫോമുകൾ',
      gateway: 'ഗേറ്റ്വേ',
      connected: 'ബന്ധിപ്പിച്ചു',
      connecting: 'ബന്ധിപ്പിക്കുന്നു',
      offline: 'ഓഫ്ലൈൻ',
      inferenceReady: 'ഇൻഫറൻസ് തയ്യാറാണ്',
      inferenceNotReady: 'ഇൻഫറൻസ് തയ്യാറല്ല',
      connection: label => `കണക്ഷൻ: ${label}`
    },
    approvalMode: {
      title: 'അനുമതി മോഡ്',
      manual: 'മാനുവൽ',
      manualDescription: 'അനുമതി ആവശ്യമായ പ്രവർത്തനങ്ങൾക്ക് മുമ്പ് ചോദിക്കുക',
      smart: 'സ്മാർട്ട്',
      smartDescription: 'പ്രവർത്തനങ്ങൾ സ്വയം വിലയിരുത്തി ആവശ്യമുള്ളപ്പോൾ ചോദിക്കുക',
      off: 'ഓഫ്',
      offDescription: 'അനുമതി പ്രോംപ്റ്റുകളില്ലാതെ പ്രവർത്തിപ്പിക്കുക',
      ariaLabel: mode => `അനുമതി രീതി: ${mode}`
    },
    statusbar: {
      unknown: 'അജ്ഞാതം',
      restart: 'പുനരാരംഭിക്കുക',
      update: 'അപ്ഡേറ്റ്',
      updateInProgress: 'അപ്ഡേറ്റ് പുരോഗതിയിലാണ്',
      closeCommandCenter: 'കമാൻഡ് സെന്റർ അടയ്ക്കുക',
      openCommandCenter: 'കമാൻഡ് സെന്റർ തുറക്കുക',
      showTerminal: 'ടെർമിനൽ കാണിക്കുക',
      hideTerminal: 'ടെർമിനൽ മറയ്ക്കുക',
      gateway: 'ഗേറ്റ്വേ',
      gatewayReady: 'തയ്യാർ',
      gatewayNeedsSetup: 'സെറ്റപ്പ് ആവശ്യമാണ്',
      gatewayChecking: 'പരിശോധിക്കുന്നു',
      gatewayConnecting: 'കണക്ട് ചെയ്യുന്നു',
      gatewayOffline: 'ഓഫ്ലൈൻ',
      gatewayRestarting: 'പുനരാരംഭിക്കുന്നു…',
      gatewayTitle: 'OpenAmer ഇൻഫറൻസ് ഗേറ്റ്വേ നില',
      agents: 'ഏജന്റുകൾ',
      closeAgents: 'ഏജന്റുകൾ അടയ്ക്കുക',
      openAgents: 'ഏജന്റുകൾ തുറക്കുക',
      cron: 'ക്രോൺ',
      openCron: 'ക്രോൺ ജോലികൾ തുറക്കുക',
      webhooks: 'വെബ്ഹുക്കുകൾ',
      openWebhooks: 'വെബ്ഹുക്കുകൾ തുറക്കുക',
      starmap: 'മെമ്മറി ഗ്രാഫ്',
      openStarmap: 'മെമ്മറി ഗ്രാഫ് തുറക്കുക',
      turnRunning: 'പ്രവർത്തിക്കുന്നു',
      currentTurnElapsed: 'നിലവിലെ ടേൺ കഴിഞ്ഞ സമയം',
      commitsBehind: (count, branch) => `${count} കമ്മിറ്റ്${count === 1 ? '' : 's'} പിന്നിലാണ് ${branch}-നെക്കാൾ`,
      desktopVersion: version => `OpenAmer ഡെസ്‌ക്‌ടോപ്പ് പതിപ്പ് ${version}`,
      backendVersion: version => `ബാക്കെൻഡ് പതിപ്പ് ${version}`,
      clientLabel: version => `ക്ലയന്റ് പതിപ്പ് ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `വിദൂരം: ${host}`,
      connectionCloud: host => `ക്ലൗഡ്: ${host}`,
      connectionCloudTooltip: host =>
        `${host} എന്നതിലെ OpenAmer ക്ലൗഡുമായി ബന്ധിപ്പിച്ചു · നിയന്ത്രിക്കാൻ ക്ലിക്ക് ചെയ്യുക`,
      connectionSshTooltip: host => `SSH വഴി ${host} എന്നതിലേക്ക് ബന്ധിപ്പിച്ചു · നിയന്ത്രിക്കാൻ ക്ലിക്ക് ചെയ്യുക`,
      connectionRemoteTooltip: host =>
        `വിദൂര ബാക്കെൻഡ് ${host} എന്നതിലേക്ക് ബന്ധിപ്പിച്ചു · നിയന്ത്രിക്കാൻ ക്ലിക്ക് ചെയ്യുക`,
      backendLabel: version => `ബാക്കെൻഡ് പതിപ്പ് ${version}`,
      commit: sha => `കമ്മിറ്റ് ${sha}`,
      branch: branch => `ശാഖ ${branch}`,
      subagents: count => `${count} ഉപഏജന്റ്${count === 1 ? '' : 's'}`,
      failed: count => `${count} പരാജയപ്പെട്ടു`,
      running: count => `${count} പ്രവർത്തിക്കുന്നു`,
      contextUsage: 'സന്ദർഭ ഉപയോഗം',
      contextUsagePanel: {
        categories: {
          conversation: 'സംഭാഷണം',
          mcp: 'MCP',
          memory: 'മെമ്മറി',
          rules: 'നിയമങ്ങൾ',
          skills: 'കഴിവുകൾ',
          subagent_definitions: 'ഉപഏജന്റ് നിർവചനങ്ങൾ',
          system_prompt: 'സിസ്റ്റം പ്രോംപ്റ്റ്',
          tool_definitions: 'ഉപകരണ നിർവചനങ്ങൾ'
        },
        empty: 'സന്ദർഭ ഡാറ്റ ഇതുവരെ ഇല്ല',
        loading: 'ബ്രേക്ഡൗൺ ലോഡ് ചെയ്യുന്നു…',
        percentFull: percent => `${percent}% നിറഞ്ഞു`,
        title: 'സന്ദർഭ ഉപയോഗം',
        tokenSummary: (used, max) => `${used} / ${max} ടോക്കണുകൾ`
      },
      openContextUsage: 'സന്ദർഭ ഉപയോഗ വിഭജനം തുറക്കുക',
      session: 'സെഷൻ',
      runtimeSessionElapsed: 'റൺടൈം സെഷൻ കഴിഞ്ഞു',
      yoloOn:
        'YOLO ഓൺ — അപകടകരമായ കമാൻഡുകൾ സ്വയം അംഗീകരിക്കുന്നു. ഓഫ് ചെയ്യാൻ ക്ലിക്ക് ചെയ്യുക. Shift+click അത് ആഗോളമായി ടോഗിൾ ചെയ്യുന്നു.',
      yoloOff:
        'YOLO ഓഫ് — അപകടകരമായ കമാൻഡുകൾ സ്വയം അംഗീകരിക്കാൻ ക്ലിക്ക് ചെയ്യുക. Shift+click അത് ആഗോളമായി ടോഗിൾ ചെയ്യുന്നു.',
      modelNone: 'ഒന്നുമില്ല',
      noModel: 'മോഡൽ ഇല്ല',
      switchModel: 'മോഡൽ മാറ്റുക',
      openModelPicker: 'മോഡൽ പിക്കർ തുറക്കുക',
      modelPinned: 'നിങ്ങൾ പിൻ ചെയ്തത്; പുതിയ ചാറ്റുകൾ സെറ്റിംഗ്സ് ഡിഫോൾട്ടിന് പകരം ഇത് ഉപയോഗിക്കുന്നു',
      modelTitle: (provider, model) => `മോഡൽ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'വിൻഡോ നിയന്ത്രണങ്ങൾ',
    paneControls: 'പെയിൻ നിയന്ത്രണങ്ങൾ',
    appControls: 'ആപ്പ് നിയന്ത്രണങ്ങൾ',
    modelMenu: {
      search: 'മോഡലുകൾ തിരയുക',
      noModels: 'മോഡലുകളൊന്നും കണ്ടെത്തിയില്ല',
      editModels: 'മോഡലുകൾ തിരുത്തുക…',
      refreshModels: 'മോഡലുകൾ പുതുക്കുക',
      fast: 'വേഗം'
    },
    modelOptions: {
      noOptions: 'ഈ മോഡലിന് ഓപ്ഷനുകളില്ല',
      options: 'ഓപ്ഷനുകൾ',
      thinking: 'ചിന്തനം',
      fast: 'വേഗം',
      effort: 'പരിശ്രമം',
      minimal: 'അതികുറഞ്ഞത്',
      low: 'കുറവ്',
      medium: 'ഇടത്തരം',
      high: 'ഉയർന്നത്',
      xhigh: 'അധിക ഉയർന്നത്',
      max: 'പരമാവധി',
      ultra: 'അൾട്രാ',
      updateFailed: 'മോഡൽ ഓപ്ഷൻ അപ്ഡേറ്റ് പരാജയപ്പെട്ടു',
      fastFailed: 'വേഗ മോഡ് അപ്ഡേറ്റ് പരാജയപ്പെട്ടു'
    }
  },
  assistant: {
    tool: {
      titles: {
        session_search_recall: {
          done: 'സെഷൻ ചരിത്രം തിരഞ്ഞു',
          pending: 'സെഷൻ ചരിത്രം തിരയുന്നു',
          pendingAction: 'തിരയുന്നു'
        },
        terminal: {
          done: 'കമാൻഡ് പ്രവർത്തിപ്പിച്ചു',
          pending: 'കമാൻഡ് പ്രവർത്തിപ്പിക്കുന്നു',
          pendingAction: 'പ്രവർത്തിക്കുന്നു'
        },
        todo: {
          done: 'ടൂഡോകൾ അപ്ഡേറ്റ് ചെയ്തു',
          pending: 'ടൂഡോകൾ അപ്ഡേറ്റ് ചെയ്യുന്നു',
          pendingAction: 'അപ്ഡേറ്റ് ചെയ്യുന്നു'
        },
        vision_analyze: {
          done: 'ചിത്രം വിശകലനം ചെയ്തു',
          pending: 'ചിത്രം വിശകലനം ചെയ്യുന്നു',
          pendingAction: 'വിശകലനം ചെയ്യുന്നു'
        },
        web_extract: {
          done: 'വെബ്‌പേജ് വായിച്ചു',
          pending: 'വെബ്‌പേജ് വായിക്കുന്നു',
          pendingAction: 'വായിക്കുന്നു'
        },
        web_search: {
          done: 'വെബ് തിരഞ്ഞു',
          pending: 'വെബ് തിരയുന്നു',
          pendingAction: 'തിരയുന്നു'
        },
        write_file: {
          done: 'ഫയൽ എഡിറ്റ് ചെയ്തു',
          pending: 'ഫയൽ എഡിറ്റ് ചെയ്യുന്നു',
          pendingAction: 'എഡിറ്റ് ചെയ്യുന്നു'
        },
        browser_click: {
          done: 'പേജ് ഘടകം ക്ലിക്കുചെയ്തു',
          pending: 'പേജ് ഘടകം ക്ലിക്കുചെയ്യുന്നു',
          pendingAction: 'ക്ലിക്കുചെയ്യുന്നു'
        },
        browser_fill: {
          done: 'ഫോം ഫീൽഡ് പൂരിപ്പിച്ചു',
          pending: 'ഫോം ഫീൽഡ് പൂരിപ്പിക്കുന്നു',
          pendingAction: 'പൂരിപ്പിക്കുന്നു'
        },
        search_files: {
          pendingAction: 'തിരയുന്നു',
          done: 'ഫയലുകൾ തിരഞ്ഞു',
          pending: 'ഫയലുകൾ തിരയുന്നു'
        },
        browser_navigate: {
          done: 'പേജ് തുറന്നു',
          pending: 'പേജ് തുറക്കുന്നു',
          pendingAction: 'തുറക്കുന്നു'
        },
        browser_snapshot: {
          done: 'പേജ് സ്നാപ്പ്ഷോട്ട് എടുത്തു',
          pending: 'പേജ് സ്നാപ്പ്ഷോട്ട് എടുക്കുന്നു',
          pendingAction: 'എടുക്കുന്നു'
        },
        browser_take_screenshot: {
          done: 'സ്ക്രീൻഷോട്ട് എടുത്തു',
          pending: 'സ്ക്രീൻഷോട്ട് എടുക്കുന്നു',
          pendingAction: 'എടുക്കുന്നു'
        },
        browser_type: {
          done: 'പേജിൽ ടൈപ്പ് ചെയ്തു',
          pending: 'പേജിൽ ടൈപ്പ് ചെയ്യുന്നു',
          pendingAction: 'ടൈപ്പ് ചെയ്യുന്നു'
        },
        clarify: {
          done: 'ഒരു ചോദ്യം ചോദിച്ചു',
          pending: 'ഒരു ചോദ്യം ചോദിക്കുന്നു',
          pendingAction: 'ചോദിക്കുന്നു'
        },
        cronjob: {
          done: 'ക്രോൺ ജോബ്',
          pending: 'Cron job ഷെഡ്യൂൾ ചെയ്യുന്നു',
          pendingAction: 'ഷെഡ്യൂൾ ചെയ്യുന്നു'
        },
        edit_file: {
          done: 'ഫയൽ എഡിറ്റ് ചെയ്തു',
          pending: 'ഫയൽ എഡിറ്റ് ചെയ്യുന്നു',
          pendingAction: 'എഡിറ്റ് ചെയ്യുന്നു'
        },
        execute_code: {
          done: 'കോഡ് പ്രവർത്തിപ്പിച്ചു',
          pending: 'സ്ക്രിപ്റ്റിംഗ്',
          pendingAction: 'സ്ക്രിപ്റ്റിംഗ്'
        },
        image_generate: {
          done: 'ചിത്രം നിർമ്മിച്ചു',
          pending: 'ചിത്രം നിർമ്മിക്കുന്നു',
          pendingAction: 'നിർമ്മിക്കുന്നു'
        },
        list_files: {
          done: 'ഫയലുകൾ ലിസ്റ്റ് ചെയ്തു',
          pending: 'ഫയലുകൾ ലിസ്റ്റ് ചെയ്യുന്നു',
          pendingAction: 'ലിസ്റ്റ് ചെയ്യുന്നു'
        },
        patch: {
          done: 'ഫയൽ പാച്ച് ചെയ്തു',
          pending: 'ഫയൽ പാച്ച് ചെയ്യുന്നു',
          pendingAction: 'പാച്ച് ചെയ്യുന്നു'
        },
        read_file: {
          done: 'ഫയൽ വായിച്ചു',
          pending: 'ഫയൽ വായിക്കുന്നു',
          pendingAction: 'വായിക്കുന്നു'
        }
      },
      code: 'കോഡ്',
      copyCode: 'കോഡ് പകർത്തുക',
      renderingImage: 'ചിത്രം റെൻഡർ ചെയ്യുന്നു',
      copyOutput: 'ഔട്ട്പുട്ട് പകർത്തുക',
      copyCommand: 'കമാൻഡ് പകർത്തുക',
      copyContent: 'ഉള്ളടക്കം പകർത്തുക',
      copyUrl: 'URL പകർത്തുക',
      copyResults: 'ഫലങ്ങൾ പകർത്തുക',
      copyQuery: 'ക്വറി പകർത്തുക',
      copyFile: 'ഫയൽ പകർത്തുക',
      copyPath: 'പാത പകർത്തുക',
      outputAlt: 'ഉപകരണ ഔട്ട്പുട്ട്',
      rawResponse: 'റോ പ്രതികരണം',
      copyActivity: 'പ്രവർത്തനം പകർത്തുക',
      recoveredOne: '1 പരാജയപ്പെട്ട ഘട്ടത്തിന് ശേഷം വീണ്ടെടുത്തു',
      failedOne: '1 ഘട്ടം പരാജയപ്പെട്ടു',
      statusRunning: 'നടത്തുന്നു',
      statusError: 'പിശക്',
      statusRecovered: 'വീണ്ടെടുത്തു',
      statusDone: 'പൂർത്തിയായി',
      actions: {
        read: 'വായിച്ചു',
        reading: 'വായിക്കുന്നു',
        opened: 'തുറന്നു',
        opening: 'തുറക്കുന്നു',
        failedToOpen: 'തുറക്കാൻ പരാജയപ്പെട്ടു',
        searched: 'തിരഞ്ഞെടുത്തു',
        searching: 'തിരയുന്നു',
        ran: 'നടത്തിയിരിക്കുന്നു',
        running: 'നടത്തുന്നു',
        ranCode: 'കോഡ് നടപ്പാക്കി',
        runningCode: 'സ്ക്രിപ്റ്റിംഗ്'
      },
      prefixes: {
        browser: 'ബ്രൗസർ',
        web: 'വെബ്'
      },
      recoveredMany: count => `${count} പരാജയപ്പെട്ട ഘട്ടങ്ങൾക്ക് ശേഷം വീണ്ടെടുത്തു`,
      failedMany: count => `${count} ഘട്ടങ്ങൾ പരാജയപ്പെട്ടു`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) =>
          `${prefix.toLowerCase()} ${action.toLowerCase()} പ്രവർത്തിപ്പിക്കുന്നു`,
        runningTool: action => `${action.toLowerCase()} പ്രവർത്തിപ്പിക്കുന്നു`
      }
    },
    clarify: {
      continueLabel: 'തുടരുക',
      lateAnswerTip: 'തുടർ സന്ദേശമായി കരട് തയ്യാറാക്കുക',
      lateAnswerHint: 'ഈ പ്രോംപ്റ്റ് ഇനി കാത്തിരിക്കില്ല. തുടർ സന്ദേശമായി കരട് തയ്യാറാക്കാൻ ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക.',
      notReady: 'Clarify റിക്വസ്റ്റ് തയ്യാറായിട്ടില്ല',
      gatewayDisconnected: 'OpenAmer ഗേറ്റ്‌വേ കണക്റ്റ് ചെയ്തിട്ടില്ല',
      sendFailed: 'Clarify റെസ്‌പോൺസ് അയക്കാൻ കഴിഞ്ഞില്ല',
      loadingQuestion: 'ചോദ്യം ലോഡ് ചെയ്യുന്നു…',
      other: 'മറ്റുള്ളവ (നിങ്ങളുടെ ഉത്തരം ടൈപ്പ് ചെയ്യുക)',
      placeholder: 'നിങ്ങളുടെ ഉത്തരം ടൈപ്പ് ചെയ്യുക…',
      skip: 'Skip ചെയ്യുക',
      skipped: 'Skip ചെയ്തു',
      lateAnswer: (question, choice) => `Re: "${question}" — എന്റെ ഉത്തരം: ${choice}`
    },
    thread: {
      loadingSession: 'സെഷൻ ലോഡ് ചെയ്യുന്നു',
      showEarlier: 'മുൻ സന്ദേശങ്ങൾ കാണിക്കുക',
      loadingResponse: 'OpenAmer ഒരു പ്രതികരണം ലോഡ് ചെയ്യുന്നു',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ചിന്തിക്കുന്നു',
      today: time => `ഇന്ന്, ${time}`,
      yesterday: time => `ഇന്നലെ, ${time}`,
      copy: 'പകർത്തുക',
      refresh: 'പുതുക്കുക',
      moreActions: 'കൂടുതൽ പ്രവർത്തനങ്ങൾ',
      branchNewChat: 'പുതിയ ചാറ്റിൽ ബ്രാഞ്ച് ചെയ്യുക',
      dismissError: 'പിശക് ഒഴിവാക്കുക',
      readAloudFailed: 'വായിച്ചുകേൾക്കൽ പരാജയപ്പെട്ടു',
      preparingAudio: 'ഓഡിയോ തയ്യാറാക്കുന്നു...',
      stopReading: 'വായന നിർത്തുക',
      readAloud: 'ഉറക്കെ വായിക്കുക',
      editMessage: 'സന്ദേശം തിരുത്തുക',
      expandMessage: 'സന്ദേശം വികസിപ്പിക്കുക',
      scrollToBottom: 'അടിയിലേക്ക് സ്ക്രോൾ ചെയ്യുക',
      stop: 'നിർത്തുക',
      restorePrevious: 'മുൻ ചെക്ക്പോയിന്റ് പുനഃസ്ഥാപിക്കുക',
      restoreCheckpoint: 'ചെക്ക്പോയിന്റ് പുനഃസ്ഥാപിക്കുക',
      restoreFromHere: 'ചെക്ക്പോയിന്റ് പുനഃസ്ഥാപിക്കുക — ഈ പ്രോംപ്റ്റിൽ നിന്ന് വീണ്ടും പ്രവർത്തിപ്പിക്കുക',
      restoreTitle: 'ഈ ചെക്ക്പോയിന്റിലേക്ക് പുനഃസ്ഥാപിക്കണോ?',
      restoreBody:
        'ഈ പ്രോംപ്റ്റിന് ശേഷമുള്ള എല്ലാം സംഭാഷണത്തിൽ നിന്ന് നീക്കം ചെയ്യും, തുടർന്ന് ഈ പ്രോംപ്റ്റ് ഇവിടെ നിന്ന് വീണ്ടും പ്രവർത്തിക്കും.',
      restoreConfirm: 'പുനഃസ്ഥാപിച്ച് വീണ്ടും പ്രവർത്തിപ്പിക്കുക',
      restoreNext: 'അടുത്ത ചെക്ക്പോയിന്റ് പുനഃസ്ഥാപിക്കുക',
      goForward: 'മുന്നോട്ട് പോകുക',
      sendEdited: 'തിരുത്തിയ സന്ദേശം അയയ്ക്കുക',
      attachingFile: 'അറ്റാച്ച് ചെയ്യുന്നു…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ഗേറ്റ്വേ കണക്റ്റ് ചെയ്തിട്ടില്ല',
      sendFailed: 'അനുമതി പ്രതികരണം അയയ്ക്കാനായില്ല',
      run: 'പ്രവർത്തിപ്പിക്കുക',
      command: 'കമാൻഡ്',
      moreOptions: 'കൂടുതൽ അനുമതി ഓപ്ഷനുകൾ',
      allowSession: 'ഈ സെഷൻ അനുവദിക്കുക',
      alwaysAllowMenu: 'എപ്പോഴും അനുവദിക്കുക…',
      jumpToApproval: 'അനുമതി ആവശ്യമാണ്',
      reject: 'നിരസിക്കുക',
      alwaysTitle: 'ഈ കമാൻഡ് എപ്പോഴും അനുവദിക്കണോ?',
      alwaysDescription: pattern =>
        `ഇത് “${pattern}” പാറ്റേണിനെ നിങ്ങളുടെ സ്ഥിരമായ അലോലിസ്റ്റിലേക്ക് (~/.openamer/config.yaml) ചേർക്കുന്നു. OpenAmer ഇനി ഈ സെഷനിലോ ഭാവിയിലോ ഇത്തരത്തിലുള്ള കമാൻഡുകൾക്കായി വീണ്ടും ചോദിക്കില്ല.`,
      alwaysAllow: 'എപ്പോഴും അനുവദിക്കുക'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ഗേറ്റ്‌വേ കണക്ട് ചെയ്തിട്ടില്ല',
    sudoSendFailed: 'sudo പാസ്‌വേർഡ് അയയ്ക്കാനായില്ല',
    secretSendFailed: 'രഹസ്യം അയയ്ക്കാനായില്ല',
    sudoTitle: 'അഡ്മിനിസ്ട്രേറ്റർ പാസ്‌വേർഡ്',
    sudoDesc:
      'പ്രിവിലേജുള്ള കമാൻഡ് പ്രവർത്തിപ്പിക്കാൻ OpenAmer-ന് നിങ്ങളുടെ sudo പാസ്‌വേർഡ് ആവശ്യമാണ്. അത് നിങ്ങളുടെ ലോക്കൽ ഏജന്റിലേക്ക് മാത്രമാണ് അയയ്ക്കുന്നത്.',
    sudoPlaceholder: 'sudo പാസ്‌വേർഡ്',
    secretTitle: 'രഹസ്യം ആവശ്യമാണ്',
    secretDesc: 'തുടരാൻ OpenAmer-ന് ഒരു ക്രെഡൻഷ്യൽ ആവശ്യമാണ്.',
    secretPlaceholder: 'രഹസ്യ മൂല്യം'
  },
  desktop: {
    audioReadFailed: 'റെക്കോർഡ് ചെയ്ത ഓഡിയോ വായിക്കാനായില്ല',
    sessionUnavailable: 'സെഷൻ ലഭ്യമല്ല',
    createSessionFailed: 'പുതിയ സെഷൻ സൃഷ്ടിക്കാനായില്ല',
    promptFailed: 'പ്രോംപ്റ്റ് പരാജയപ്പെട്ടു',
    providerCredentialRequired: 'ആദ്യ സന്ദേശം അയയ്ക്കുന്നതിന് മുമ്പ് ഒരു പ്രൊവൈഡർ ക്രെഡൻഷ്യൽ ചേർക്കുക.',
    emptySlashCommand: 'ശൂന്യമായ സ്ലാഷ് കമാൻഡ്',
    desktopCommands: 'ഡെസ്ക്ടോപ്പ് കമാൻഡുകൾ',
    yoloArmed: 'ഈ ചാറ്റിനായി YOLO സജ്ജമാക്കി',
    yoloOff: 'YOLO ഓഫ്',
    yoloToggleFailed: 'YOLO ടോഗിൾ ചെയ്യാനായില്ല',
    unknownProfile: 'അജ്ഞാത പ്രൊഫൈൽ',
    setProfileFailed: 'പ്രൊഫൈൽ സെറ്റ് ചെയ്യാനായില്ല',
    sttDisabled: 'ക്രമീകരണങ്ങളിൽ സ്പീച്ച്-ടു-ടെക്സ്റ്റ് പ്രവർത്തനരഹിതമാണ്.',
    stopFailed: 'നിർത്താനായില്ല',
    regenerateFailed: 'വീണ്ടും സൃഷ്ടിക്കാനായില്ല',
    editFailed: 'തിരുത്താനായില്ല',
    resumeFailed: 'പുനരാരംഭിക്കാനായില്ല',
    resumeStrandedTitle: 'ഈ സെഷൻ ലോഡ് ചെയ്യാനായില്ല',
    resumeStrandedBody:
      'ഈ സെഷനിലേക്കുള്ള കണക്ഷൻ പരാജയപ്പെട്ടു, സ്വയമേവയുള്ള വീണ്ടും ശ്രമങ്ങൾ അവസാനിച്ചു. ഗേറ്റ്വേ പ്രവർത്തിക്കുന്നുണ്ടെന്ന് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.',
    resumeRetry: 'വീണ്ടും ശ്രമിക്കുക',
    nothingToBranch: 'ബ്രാഞ്ച് ചെയ്യാൻ ഒന്നുമില്ല',
    branchNeedsChat: 'ബ്രാഞ്ച് ചെയ്യുന്നതിന് മുമ്പ് ഒരു ചാറ്റ് ആരംഭിക്കുകയോ പുനരാരംഭിക്കുകയോ ചെയ്യുക.',
    sessionBusy: 'സെഷൻ തിരക്കിലാണ്',
    branchStopCurrent: 'ഈ ചാറ്റ് ബ്രാഞ്ച് ചെയ്യുന്നതിന് മുമ്പ് നിലവിലെ ടേൺ നിർത്തുക.',
    branchNoText: 'ഈ സന്ദേശത്തിൽ ബ്രാഞ്ച് ചെയ്യാൻ ടെക്സ്റ്റ് ഇല്ല.',
    branchFailed: 'ബ്രാഞ്ച് ചെയ്യാനായില്ല',
    deleteFailed: 'ഇല്ലാതാക്കാനായില്ല',
    archived: 'ആർക്കൈവ് ചെയ്തു',
    archiveFailed: 'ആർക്കൈവ് ചെയ്യാനായില്ല',
    cwdChangeFailed: 'വർക്കിംഗ് ഡയറക്ടറി മാറ്റാനായില്ല',
    cwdStagedTitle: 'വർക്കിംഗ് ഡയറക്ടറി സ്റ്റേജ് ചെയ്തു',
    cwdStagedMessage: 'ഈ സജീവ സെഷനിൽ cwd മാറ്റങ്ങൾ പ്രയോഗിക്കാൻ ഡെസ്ക്ടോപ്പ് ബാക്കെൻഡ് പുനരാരംഭിക്കുക.',
    modelSwitchFailed: 'മോഡൽ മാറ്റാനായില്ല',
    sessionExported: 'സെഷൻ എക്സ്പോർട്ട് ചെയ്തു',
    sessionExportFailed: 'സെഷൻ എക്സ്പോർട്ട് ചെയ്യാനായില്ല',
    imageSaved: 'ചിത്രം സേവ് ചെയ്തു',
    downloadStarted: 'ഡൗൺലോഡ് ആരംഭിച്ചു',
    restartToUseSaveImage: 'ഇമേജ് സേവ് ചെയ്യുക എന്നത് ഉപയോഗിക്കാൻ OpenAmer Desktop പുനരാരംഭിക്കുക.',
    restartToSaveImages: 'ചിത്രങ്ങൾ സേവ് ചെയ്യാൻ OpenAmer Desktop പുനരാരംഭിക്കുക',
    imageDownloadFailed: 'ചിത്രം ഡൗൺലോഡ് ചെയ്യാനായില്ല',
    openImage: 'ചിത്രം തുറക്കുക',
    downloadImage: 'ചിത്രം ഡൗൺലോഡ് ചെയ്യുക',
    savingImage: 'ചിത്രം സേവ് ചെയ്യുന്നു',
    imagePreviewFailed: 'ചിത്ര പ്രിവ്യൂ ചെയ്യാനായില്ല',
    imageAttach: 'ചിത്രം അറ്റാച്ച് ചെയ്യുക',
    imageWriteFailed: 'ഡിസ്കിലേക്ക് ചിത്രം എഴുതാനായില്ല.',
    imageAttachFailed: 'ചിത്രം അറ്റാച്ച് ചെയ്യാനായില്ല',
    skillCommandsAvailable: count => `${count} സ്കിൽ കമാൻഡുകൾ ലഭ്യമാണ്.`,
    warningLine: message => `മുന്നറിയിപ്പ്: ${message}`,
    yoloSystem: active => `ഈ സെഷനായി YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `പ്രൊഫൈൽ: ${current}. മറ്റൊരു പ്രൊഫൈലിൽ ചാറ്റ് തുടങ്ങാൻ /profile <name> അല്ലെങ്കിൽ "New session" പിക്കർ ഉപയോഗിക്കുക.`,
    noProfileNamed: (target, available) => `"${target}" എന്ന പേരിൽ പ്രൊഫൈലില്ല. ലഭ്യമായവ: ${available}`,
    newChatsProfile: name => `പുതിയ ചാറ്റുകൾ ${name} പ്രൊഫൈൽ ഉപയോഗിക്കും.`,
    branchTitle: n => `കരട്: ബ്രാഞ്ച് #${n}`,
    attachImages: 'ചിത്രങ്ങൾ അറ്റാച്ച് ചെയ്യുക',
    clipboard: 'ക്ലിപ്പ്ബോർഡ്',
    noClipboardImage: 'ക്ലിപ്പ്ബോർഡിൽ ചിത്രം കണ്ടെത്തിയില്ല',
    clipboardPasteFailed: 'ക്ലിപ്പ്ബോർഡ് പേസ്റ്റ് പരാജയപ്പെട്ടു',
    dropFiles: 'ഫയലുകൾ വലിച്ചിടുക',
    handoff: {
      pickPlatform: 'ഒരു ലക്ഷ്യസ്ഥാനം തിരഞ്ഞെടുക്കുക',
      success: platform => `${platform}-ലേക്ക് കൈമാറി. എപ്പോൾ വേണമെങ്കിലും ഇവിടെ തുടരാം.`,
      systemNote: platform => `↻ ${platform}-ലേക്ക് കൈമാറി — എപ്പോൾ വേണമെങ്കിലും ഇവിടെ തുടരാം.`,
      failed: error => `കൈമാറ്റം പരാജയപ്പെട്ടു: ${error}`,
      timedOut: 'ഗേറ്റ്വേയ്ക്കായി കാത്തിരുന്നത് സമയപരിധി കഴിഞ്ഞു. `openamer gateway` പ്രവർത്തിക്കുന്നുണ്ടോ?'
    }
  },
  commandCenter: {
    goToSession: 'സെഷനിലേക്ക് പോകുക',
    branches: 'ശാഖകൾ',
    commands: 'കമാൻഡുകൾ',
    commandCenter: 'കമാൻഡ് സെന്റർ',
    appearance: 'ദൃശ്യം',
    settings: 'ക്രമീകരണങ്ങൾ',
    changeTheme: 'തീം മാറ്റുക',
    changeColorMode: 'നിറ മോഡ് മാറ്റുക…',
    pets: {
      title: 'മൃഗങ്ങൾ',
      placeholder: 'മൃഗങ്ങൾ തിരയുക…',
      loading: 'പെറ്റ്‌ഡെക്സ് ഗാലറി ലോഡുചെയ്യുന്നു…',
      error: 'പെറ്റ്‌ഡെക്സ് ഗാലറിയിലേക്ക് എത്താൻ കഴിഞ്ഞില്ല.',
      staleBackend: 'മൃഗങ്ങൾ ഉപയോഗിക്കാൻ OpenAmer വീണ്ടും ആരംഭിക്കുക — ബാക്ക്എൻഡ് ഈ സവിശേഷതയ്ക്ക് മുമ്പ് നിലവിലുണ്ട്.',
      empty: 'ഒത്തുപോകുന്ന മൃഗങ്ങളില്ല.',
      turnOff: 'ഓഫ് ചെയ്യുക',
      turnOn: 'ഓൺ ചെയ്യുക',
      installed: 'ഇൻസ്റ്റാൾ ചെയ്തു',
      generatedTag: 'സൃഷ്ടിച്ചു',
      adoptFailed: 'ആ മൃഗത്തെ സ്വീകരിക്കാൻ കഴിഞ്ഞില്ല.',
      toggleFailed: 'മൃഗം മാറ്റാൻ കഴിഞ്ഞില്ല.',
      noneAvailable: 'മൃഗങ്ങൾ ലഭ്യമല്ല — താഴെ ഒന്നിനെ തിരഞ്ഞെടുക്കി ഇൻസ്റ്റാൾ ചെയ്യുക.'
    },
    generatePet: {
      title: 'മൃഗം സൃഷ്ടിക്കുക',
      placeholder: 'മൃഗം സൃഷ്ടിക്കാൻ വിവരണം നൽകുക…',
      promptHint: 'വിവരണം ടൈപ്പ് ചെയ്യുക, തുടർന്ന് Enter അമർത്തി നാല് രൂപങ്ങൾ തയ്യാറാക്കുക.',
      readyHint: 'വിവരണത്തിൽ നിന്ന് നാല് രൂപങ്ങൾ തയ്യാറാക്കാൻ Enter അമർത്തുക.',
      generate: 'സൃഷ്ടിക്കുക',
      generating: 'സൃഷ്ടിക്കുന്നു…',
      retry: 'വീണ്ടും ശ്രമിക്കുക',
      hatch: 'മുട്ട പൊട്ടിക്കുക',
      spawning: 'ജനിക്കുന്നു…',
      hatching: 'നിങ്ങളുടെ മൃഗം മുട്ട പൊട്ടിക്കുന്നു…',
      hatchingSub: 'ജീവിതം നൽകുന്നു…',
      hatched: 'അത് പൊട്ടിച്ചു!',
      hatchComposing: 'ഒന്നിച്ചു ചേർക്കുന്നു…',
      hatchSaving: 'കുറച്ച് കൂടി…',
      namePlaceholder: 'മൃഗത്തിന് പേര് നൽകുക',
      staleBackend: 'മൃഗങ്ങൾ സൃഷ്ടിക്കാൻ OpenAmer അപ്ഡേറ്റ് ചെയ്യുക.',
      backgroundHint: 'ഇത് അടയ്ക്കാം — OpenAmer പൂർത്തിയായപ്പോൾ അറിയിക്കും.',
      slowProviderHint: 'ഇത് ചില മിനിറ്റുകൾ എടുക്കാം',
      remix: 'റീമിക്സ്',
      hatchRow: (_state, done, total) => `ഫ്രെയിം ${done} of ${total} സ്കെച്ചിംഗ് ചെയ്യുന്നു…`,
      remixConfirmTitle: 'ഈ ലുക്ക് റീമിക്സ് ചെയ്യണോ?',
      remixConfirmBody:
        'ഇത് ഈ ഒന്നിനെ തുടക്കമാക്കി പുതിയ ഡ്രാഫ്റ്റുകളുടെ ഒരു സെറ്റ് സൃഷ്ടിക്കും. ഇതിന് കുറച്ച് മിനിറ്റുകൾ എടുക്കാം.',
      genericError: 'ജനറേഷൻ പരാജയപ്പെട്ടു — പുനഃ്രമിക്കുക അല്ലെങ്കിൽ ഒരു നിർദ്ദേശം തിരഞ്ഞെടുക്കുക.',
      referenceImageTooLarge: 'റഫറൻസ് ചിത്രം വളരെ വലുതാണ്. 16 MB-യ്ക്ക് താഴെയുള്ളത് ഉപയോഗിക്കുക.',
      referenceImageInvalid: 'അത് റഫറൻസ് ചിത്രം വായിക്കാൻ കഴിഞ്ഞില്ല. PNG, JPG, WebP, അല്ലെങ്കിൽ GIF ശ്രമിക്കുക.',
      adopt: 'സ്വീകരിക്കുക',
      startOver: 'പുനഃആരംഭിക്കുക'
    },
    sectionEntries: {
      system: {
        detail: 'ഗേറ്റ്‌വേ നില, ലോഗുകൾ, പുനരാരംഭിക്കുക/അപ്ഡേറ്റ്',
        title: 'സിസ്റ്റം പാനൽ'
      },
      usage: {
        title: 'ഉപയോഗ പാനൽ',
        detail: 'ടോക്കൺ, ചെലവ്, കഴിവ് പ്രവർത്തനം'
      },
      sessions: {
        title: 'സെഷൻ പാനൽ',
        detail: 'സെഷനുകൾ തിരയുക, പിൻ ചെയ്യുക, നിയന്ത്രിക്കുക'
      }
    },
    providerNavigate: 'നാവിഗേറ്റ്',
    providerSessions: 'സെഷനുകൾ',
    refresh: 'പുതുക്കുക',
    refreshing: 'പുതുക്കുന്നു...',
    noResults: 'ഒത്തുപോകുന്ന ഫലങ്ങൾ കണ്ടെത്തിയില്ല.',
    pinSession: 'സെഷൻ പിന് ചെയ്യുക',
    unpinSession: 'സെഷൻ അൺപിന് ചെയ്യുക',
    exportSession: 'സെഷൻ എക്സ്പോർട്ട് ചെയ്യുക',
    deleteSession: 'സെഷൻ ഇല്ലാതാക്കുക',
    noSessions: 'ഇനിയും സെഷനുകൾ ഇല്ല.',
    gatewayRunning: 'മേസേജിംഗ് ഗേറ്റ്‌വേ പ്രവർത്തിക്കുന്നു',
    gatewayStopped: 'മേസേജിംഗ് ഗേറ്റ്‌വേ നിർത്തി',
    restartGateway: 'ഗേറ്റ്‌വേ പുനരാരംഭിക്കുക',
    gatewayRestartFailed: 'ഗേറ്റ്‌വേ പുനരാരംഭിക്കൽ പരാജയപ്പെട്ടു.',
    updateOpenAmer: 'OpenAmer അപ്ഡേറ്റ് ചെയ്യുക',
    actionRunning: 'പ്രവർത്തിക്കുന്നു',
    actionDone: 'പൂർത്തിയായി',
    actionFailed: 'പരാജയപ്പെട്ടു',
    actionStartedWaiting: 'പ്രവർത്തനം ആരംഭിച്ചു, നില കാത്തിരിക്കുന്നു...',
    loadingStatus: 'നില ലോഡുചെയ്യുന്നു...',
    recentLogs: 'സമീപകാല ലോഗുകൾ',
    noLogs: 'ഇനിയും ലോഗുകൾ ലോഡുചെയ്തിട്ടില്ല.',
    statSessions: 'സെഷനുകൾ',
    statApiCalls: 'API കോളുകൾ',
    statTokens: 'ടോക്കണുകൾ ഇൻ/ഔട്ട്',
    statCost: 'ഏകദേശം ചെലവ്',
    loadingUsage: 'ഉപയോഗം ലോഡുചെയ്യുന്നു...',
    retry: 'വീണ്ടും ശ്രമിക്കുക',
    dailyTokens: 'ദൈനംദിന ടോക്കണുകൾ',
    input: 'ഇൻപുട്ട്',
    output: 'ഔട്ട്പുട്ട്',
    noDailyActivity: 'ഇനിയും ദൈനംദിന പ്രവർത്തനം ഇല്ല.',
    topModels: 'മികച്ച മോഡലുകൾ',
    noModelUsage: 'ഇനിയും മോഡൽ ഉപയോഗം ഇല്ല.',
    topSkills: 'മികച്ച കഴിവുകൾ',
    noSkillActivity: 'ഇനിയും കഴിവ് പ്രവർത്തനം ഇല്ല.',
    logFile: 'ലോഗ് ഫയൽ',
    close: 'കമാൻഡ് സെന്റർ അടയ്ക്കുക',
    paletteTitle: 'കമാൻഡ് പാലറ്റ്',
    back: 'തിരികെ',
    searchPlaceholder: 'സെഷനുകൾ, വ്യൂകൾ, പ്രവർത്തനങ്ങൾ തിരയുക',
    goTo: 'പോകുക',
    startInBranch: branch => `${branch}-ൽ പുതിയ സംഭാഷണം`,
    installTheme: {
      title: 'തീം ഇൻസ്റ്റാൾ ചെയ്യുക…',
      pageTitle: 'തീം ഇൻസ്റ്റാൾ ചെയ്യുക',
      placeholder: 'VS Code മാർക്കറ്റ്പ്ലേസിൽ തിരയുക...',
      loading: 'മാർക്കറ്റ്പ്ലേസ് തിരയുന്നു...',
      error: 'മാർക്കറ്റ്പ്ലേസിൽ എത്താൻ കഴിഞ്ഞില്ല.',
      empty: 'പൊരുത്തപ്പെടുന്ന തീമുകൾ ഇല്ല.',
      install: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
      installing: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നു...',
      installed: 'ഇൻസ്റ്റാൾ ചെയ്തു',
      installs: count => `${count} ഇൻസ്റ്റാളുകൾ`
    },
    settingsFields: 'സെറ്റിംഗ്സ് ഫീൽഡുകൾ',
    mcpServers: 'MCP സെർവറുകൾ',
    archivedChats: 'ആർക്കൈവ് ചെയ്ത ചാറ്റുകൾ',
    sections: {
      maintenance: 'പരിപാലനം',
      sessions: 'സെഷനുകൾ',
      system: 'സിസ്റ്റം',
      usage: 'ഉപയോഗം'
    },
    sectionDescriptions: {
      maintenance: 'ഡയഗ്നോസ്റ്റിക്സ്, ബാക്കപ്പുകൾ, ക്യൂറേറ്റർ, മെമ്മറി ഡാറ്റ',
      sessions: 'സെഷനുകൾ തിരയുകയും നിയന്ത്രിക്കുകയും ചെയ്യുക',
      system: 'സ്ഥിതി, ലോഗുകൾ, സിസ്റ്റം പ്രവർത്തനങ്ങൾ',
      usage: 'ടോക്കൺ, ചെലവ്, കഴിവ് പ്രവർത്തനം കാലക്രമത്തിൽ'
    },
    nav: {
      newChat: {
        title: 'പുതിയ സെഷൻ',
        detail: 'പുതിയ സെഷൻ തുടങ്ങുക'
      },
      settings: {
        title: 'ക്രമീകരണങ്ങൾ',
        detail: 'OpenAmer ഡെസ്ക്ടോപ്പ് കോൺഫിഗർ ചെയ്യുക'
      },
      skills: {
        title: 'കഴിവുകൾ',
        detail: 'കഴിവുകൾ, ഉപകരണങ്ങൾ, MCP സെർവറുകൾ'
      },
      messaging: {
        title: 'മെസ്സേജിംഗ്',
        detail: 'ടെലിഗ്രാം, സ്ലാക്ക്, ഡിസ്കോർഡ് എന്നിവയും കൂടുതൽ സജ്ജമാക്കുക'
      },
      artifacts: {
        title: 'ആർട്ടിഫാക്റ്റുകൾ',
        detail: 'ജനറേറ്റ് ചെയ്ത ഔട്ട്പുട്ടുകൾ ബ്രൗസ് ചെയ്യുക'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · സജീവ സെഷനുകൾ ${count}`,
    days: count => `${count} ദിവസം`,
    actualCost: cost => `യഥാർത്ഥം ${cost}`,
    noUsage: period => `കഴിഞ്ഞ ${period} ദിവസങ്ങളിൽ ഉപയോഗമില്ല.`,
    actions: count => `${count} പ്രവർത്തനങ്ങൾ`,
    logLevel: 'ലെവൽ',
    logSearchPlaceholder: 'ലോഗ് വരികൾ ഫിൽട്ടർ ചെയ്യുക...',
    maintenance: {
      runOps: 'ഡയഗ്നോസ്റ്റിക്സ്',
      doctor: 'ഡോക്ടർ പ്രവർത്തിപ്പിക്കുക',
      doctorDesc: 'ഇൻസ്റ്റാൾ, കോൺഫിഗ്, പ്രൊവൈഡറുകൾ ആരോഗ്യപരിശോധന ചെയ്യുക',
      securityAudit: 'സുരക്ഷാ ഓഡിറ്റ്',
      securityAuditDesc: 'അപകടകരമായ ക്രമീകരണങ്ങൾക്കായി കോൺഫിഗ്, സ്കിലുകൾ സ്കാൻ ചെയ്യുക',
      backup: 'ബാക്കപ്പ് സൃഷ്ടിക്കുക',
      backupDesc: 'കോൺഫിഗ്, മെമ്മറികൾ, സ്കിലുകൾ, സെഷനുകൾ എന്നിവ zip ചെയ്യുക',
      debugShare: 'ഡീബഗ് ഷെയർ',
      debugShareDesc:
        'സെൻസർ ചെയ്ത റിപ്പോർട്ട് + ലോഗുകൾ അപ്ലോഡ് ചെയ്യുക, പങ്കിടാവുന്ന ലിങ്കുകൾ നേടുക (6 മണിക്കൂറിൽ സ്വയം ഇല്ലാതാകും)',
      debugShareRunning: 'ഡീബഗ് റിപ്പോർട്ട് അപ്ലോഡ് ചെയ്യുന്നു...',
      debugShareLinks: 'ഷെയർ ലിങ്കുകൾ',
      debugShareFailed: 'ഡീബഗ് ഷെയർ പരാജയപ്പെട്ടു',
      copyLink: 'ലിങ്ക് പകർത്തുക',
      linkCopied: 'ലിങ്ക് പകർത്തി',
      curator: 'സ്കിൽ ക്യൂറേറ്റർ',
      curatorDesc: 'പഴയ ഏജന്റ് സൃഷ്ടിച്ച സ്കിലുകൾ ആർക്കൈവ് ചെയ്യുന്ന പശ്ചാത്തല അവലോകനം',
      curatorPaused: 'നിർത്തിവച്ചു',
      curatorActive: 'സജീവം',
      curatorDisabled: 'അപ്രാപ്തമാക്കി',
      curatorLastRun: when => `അവസാനം പ്രവർത്തിപ്പിച്ചത് ${when}`,
      curatorNeverRan: 'ഒരിക്കലും പ്രവർത്തിച്ചിട്ടില്ല',
      pause: 'നിർത്തുക',
      resume: 'തുടരുക',
      runNow: 'ഇപ്പോൾ പ്രവർത്തിപ്പിക്കുക',
      memoryData: 'മെമ്മറി ഡാറ്റ',
      memoryDataDesc: 'ഓരോ സെഷനിലും ചേർക്കുന്ന അന്തർനിർമ്മിത മെമ്മറി ഫൈലുകൾ',
      memoryProvider: name => `സജീവ ദാതാവ്: ${name}`,
      builtinMemory: 'അന്തർനിർമ്മിതം',
      memoryFile: 'ഏജന്റ് മെമ്മറി (MEMORY.md)',
      userFile: 'ഉപയോക്തൃ പ്രൊഫൈൽ (USER.md)',
      bytes: size => size,
      empty: 'ശൂന്യം',
      resetMemory: 'മെമ്മറി റീസെറ്റ് ചെയ്യുക',
      resetUser: 'പ്രൊഫൈൽ റീസെറ്റ് ചെയ്യുക',
      resetAll: 'രണ്ടും റീസെറ്റ് ചെയ്യുക',
      resetConfirm: target => `${target} ഇല്ലാതാക്കണോ? ഇത് പഴയപടിയാക്കാനാവില്ല.`,
      resetDone: files => `${files} ഇല്ലാതാക്കി.`,
      resetFailed: 'മെമ്മറി റീസെറ്റ് പരാജയപ്പെട്ടു',
      actionStarted: name => `${name} ആരംഭിച്ചു — ലോഗ് പിന്തുടരുന്നു...`,
      actionFailed: name => `${name} ആരംഭിക്കാനായില്ല`,
      running: 'പ്രവർത്തിക്കുന്നു...',
      viewLog: 'പ്രവർത്തി ലോഗ്'
    }
  },
  cron: {
    close: 'ക്രോൺ അടയ്ക്കുക',
    title: 'ഷെഡ്യൂൾ ചെയ്ത ജോബുകൾ',
    search: 'ക്രോൺ ജോബുകൾ തിരയുക...',
    loading: 'ക്രോൺ ജോബുകൾ ലോഡ് ചെയ്യുന്നു...',
    states: {
      enabled: 'സജീവം',
      scheduled: 'ഷെഡ്യൂൾ ചെയ്തു',
      running: 'നടപ്പിലാക്കുന്നു',
      paused: 'താൽക്കാലികമായി നിർത്തി',
      disabled: 'നിഷ്ക്രിയം',
      error: 'പിശക്',
      completed: 'പൂർത്തിയായി'
    },
    deliveryLabels: {
      local: 'ഈ ഡെസ്ക്ടോപ്പ്',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ഇമെയിൽ'
    },
    scheduleLabels: {
      daily: 'ദൈനംദിനം',
      weekdays: 'വാരദിവസങ്ങൾ',
      weekly: 'ആഴ്ചതോറും',
      monthly: 'മാസംതോറും',
      hourly: 'മണിക്കൂറിൽ',
      'every-15-minutes': 'ഓരോ 15 മിനിറ്റിലും',
      custom: 'ഇഷ്ടാനുസൃതം'
    },
    scheduleHints: {
      daily: 'ഓരോ ദിവസവും രാവിലെ 9:00',
      weekdays: 'തിങ്കളാഴ്ച മുതൽ വെള്ളിയാഴ്ച വരെ രാവിലെ 9:00',
      weekly: 'ഓരോ തിങ്കളാഴ്ച രാവിലെ 9:00',
      monthly: 'ഓരോ മാസത്തിന്റെ ആദ്യ ദിവസം രാവിലെ 9:00',
      hourly: 'ഓരോ മണിക്കൂറിന്റെ ആരംഭത്തിൽ',
      'every-15-minutes': 'ഓരോ 15 മിനിറ്റിലും',
      custom: 'ക്രോൺ സിന്റാക്സ് അല്ലെങ്കിൽ സ്വാഭാവിക ഭാഷ'
    },
    days: {
      '0': 'ഞായർ',
      '1': 'തിങ്കൾ',
      '2': 'ചൊവ്വ',
      '3': 'ബുധൻ',
      '4': 'വ്യാഴം',
      '5': 'വെള്ളി',
      '6': 'ശനി',
      '7': 'ഞായർ'
    },
    topOfHour: 'ഓരോ മണിക്കൂറിന്റെ മുകളിൽ',
    newCron: 'പുതിയ ക്രോൺ',
    emptyDescNew:
      'ഒരു ക്രോൺ എക്സ്പ്രഷനിൽ പ്രോംപ്‌റ്റ് പ്രവർത്തിപ്പിക്കാൻ ഷെഡ്യൂൾ ചെയ്യുക. OpenAmer അത് പ്രവർത്തിപ്പിക്കുകയും നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന ലക്ഷ്യസ്ഥാനത്തേക്ക് ഫലങ്ങൾ എത്തിക്കുകയും ചെയ്യും.',
    emptyDescSearch: 'വ്യാപകമായ തിരയൽ ചോദ്യം ശ്രമിക്കുക.',
    emptyTitleNew: 'ഇനിയും ഷെഡ്യൂൾ ചെയ്ത ജോലികൾ ഇല്ല',
    emptyTitleSearch: 'മാച്ചുകൾ ഇല്ല',
    last: 'അവസാന:',
    next: 'അടുത്ത:',
    noRuns: 'ഇനിയും പ്രവർത്തനങ്ങൾ ഇല്ല',
    manage: 'നിർവഹിക്കുക',
    showRuns: 'പ്രവർത്തനങ്ങൾ കാണിക്കുക',
    hideRuns: 'പ്രവർത്തനങ്ങൾ മറയ്ക്കുക',
    runHistory: 'പ്രവർത്തന ചരിത്രം',
    actionsTitle: 'ക്രോൺ ജോബ് പ്രവർത്തനങ്ങൾ',
    resume: 'ക്രോൺ പുനരാരംഭിക്കുക',
    pause: 'ക്രോൺ ഇടവേള',
    resumeTitle: 'പുനരാരംഭിക്കുക',
    pauseTitle: 'ഇടവേള',
    triggerNow: 'ഇപ്പോൾ ട്രിഗർ ചെയ്യുക',
    edit: 'ക്രോൺ തിരുത്തുക',
    deleteTitle: 'ക്രോൺ ജോബ് ഇല്ലാതാക്കണോ?',
    deleteDescPrefix: 'ഇത് നീക്കം ചെയ്യും',
    deleteDescSuffix: 'സ്ഥിരമായി. ഇത് ഉടൻ പ്രവർത്തനം നിർത്തും.',
    deleting: 'ഇല്ലാതാക്കുന്നു...',
    resumed: 'ക്രോൺ പുനരാരംഭിച്ചു',
    paused: 'ക്രോൺ ഇടവേള',
    triggered: 'ക്രോൺ ട്രിഗർ ചെയ്തു',
    deleted: 'ക്രോൺ ഇല്ലാതാക്കി',
    created: 'ക്രോൺ സൃഷ്ടിച്ചു',
    updated: 'ക്രോൺ അപ്ഡേറ്റ് ചെയ്തു',
    failedLoad: 'ക്രോൺ ജോലികൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    failedUpdate: 'ക്രോൺ ജോബ് അപ്ഡേറ്റ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    failedTrigger: 'ക്രോൺ ജോബ് ട്രിഗർ ചെയ്യാൻ പരാജയപ്പെട്ടു',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ദിവസം ${value}`,
    everyDayAt: time => `എല്ലാ ദിവസവും ${time}-ന്`,
    weekdaysAt: time => `പ്രവൃത്തിദിവസങ്ങളിൽ ${time}-ന്`,
    everyDayOfWeekAt: (day, time) => `എല്ലാ ${day}-നും ${time}-ന്`,
    monthlyOnDayAt: (dayOfMonth, time) => `മാസത്തിൽ ${dayOfMonth}ാം തീയതി ${time}-ന്`,
    everyHourAt: minute => `എല്ലാ മണിക്കൂറിലും :${minute}-ന്`,
    actionsFor: title => `${title}-നായുള്ള പ്രവർത്തനങ്ങൾ`,
    failedDelete: 'ക്രോൺ ജോബ് ഇല്ലാതാക്കാൻ പരാജയപ്പെട്ടു',
    failedSave: 'ക്രോൺ ജോബ് സേവ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    editTitle: 'ക്രോൺ ജോബ് എഡിറ്റ് ചെയ്യുക',
    createTitle: 'പുതിയ ക്രോൺ ജോബ്',
    editDesc: 'ഷെഡ്യൂൾ, പ്രോംപ്റ്റ് അല്ലെങ്കിൽ ഡലിവറി ടാർഗറ്റ് അപ്ഡേറ്റ് ചെയ്യുക. മാറ്റങ്ങൾ അടുത്ത റണിൽ പ്രയോഗിക്കും.',
    createDesc:
      'സ്വയമേ പ്രവർത്തിക്കാൻ ഒരു പ്രോംപ്റ്റ് ഷെഡ്യൂൾ ചെയ്യുക. ക്രോൺ സിൻടാക്സ് അല്ലെങ്കിൽ "എല്ലാ 15 മിനിറ്റിനും" പോലുള്ള സ്വാഭാവിക വാചകം ഉപയോഗിക്കുക.',
    nameLabel: 'പേര്',
    namePlaceholder: 'രാവിലത്തെ സംഗ്രഹം',
    promptLabel: 'പ്രോംപ്റ്റ്',
    promptPlaceholder: 'എന്റെ വായിക്കാത്ത Slack ത്രെഡുകൾ സംഗ്രഹിച്ച് മികച്ച 5 എനിക്ക് ഇമെയിൽ ചെയ്യുക...',
    frequencyLabel: 'ആവൃത്തി',
    deliverLabel: 'എത്തിക്കേണ്ടത്',
    deliverNeedsHomeChannel: 'ആദ്യം ഒരു ഹോം ചാനൽ സജ്ജമാക്കുക',
    modelLabel: 'മോഡൽ',
    modelDefault: 'ഡിഫോൾട്ട് (ഗ്ലോബൽ മോഡൽ)',
    customScheduleLabel: 'ഇഷ്ടാനുസാരം ഷെഡ്യൂൾ',
    customPlaceholder: '0 9 * * * അല്ലെങ്കിൽ ആഴ്ചയിലെ ദിവസങ്ങളിൽ രാവിലെ 9 മണിക്ക്',
    customHint:
      'Cron expression, അല്ലെങ്കിൽ "ഓരോ മണിക്കൂറും" അല്ലെങ്കിൽ "ആഴ്ചയിലെ ദിവസങ്ങളിൽ രാവിലെ 9 മണിക്ക്" പോലുള്ള വാചകങ്ങൾ.',
    optional: 'ഐച്ഛികം',
    promptRequired: 'പ്രോംപ്റ്റ് ആവശ്യമാണ്.',
    promptScheduleRequired: 'പ്രോംപ്റ്റും ഷെഡ്യൂളും ആവശ്യമാണ്.',
    scheduleRequired: 'ഷെഡ്യൂൾ ആവശ്യമാണ്.',
    scriptOnlyEditHint: 'സ്ക്രിപ്റ്റ്-മാത്രം ജോബ് (AI പ്രോംപ്റ്റ് ഇല്ല). ജോബ് ഐഡി:',
    saveChanges: 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക',
    createAction: 'cron` സൃഷ്ടിക്കുക',
    tabs: {
      jobs: 'ജോലികൾ',
      blueprints: 'ബ്ലൂപ്രിന്റുകൾ'
    },
    blueprints: {
      tab: 'ബ്ലൂപ്രിന്റുകൾ',
      startFrom: 'ഇവിടെ നിന്ന് തുടങ്ങുക',
      custom: 'ഇഷ്ടാനുസരണം',
      subtitle: 'സജ്ജമായ ഓട്ടോമേഷനുകൾ',
      dialogDesc: 'വിശദാംശങ്ങൾ നൽകി ഷെഡ്യൂൾ ചെയ്യുക.',
      scheduleIt: 'ഷെഡ്യൂൾ ചെയ്യുക',
      scheduling: 'ഷെഡ്യൂൾ ചെയ്യുന്നു...',
      scheduled: 'ബ്ലൂപ്രിന്റ് ഷെഡ്യൂൾ ചെയ്തു',
      loading: 'ബ്ലൂപ്രിന്റുകൾ ലോഡ് ചെയ്യുന്നു...',
      failedLoad: 'ബ്ലൂപ്രിന്റുകൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      emptyTitle: 'ബ്ലൂപ്രിന്റുകൾ ലഭ്യമല്ല',
      emptyDesc: 'ഈ ബാക്കെൻഡിൽ ഓട്ടോമേഷൻ ബ്ലൂപ്രിന്റുകൾ ലഭ്യമല്ല.'
    },
    runOk: 'ശരി',
    runFailed: 'പരാജയപ്പെട്ടു'
  },
  common: {
    apply: 'പ്രയോഗിക്കുക',
    back: 'പിന്നോട്ട്',
    save: 'സംരക്ഷിക്കുക',
    saving: 'സംരക്ഷിക്കുന്നു…',
    cancel: 'റദ്ദാക്കുക',
    change: 'മാറ്റുക',
    choose: 'തിരഞ്ഞെടുക്കുക',
    clear: 'മായ്ക്കുക',
    close: 'അടയ്ക്കുക',
    collapse: 'ചുരുക്കുക',
    confirm: 'സ്ഥിരീകരിക്കുക',
    connect: 'ബന്ധിപ്പിക്കുക',
    connecting: 'ബന്ധിപ്പിക്കുന്നു',
    continue: 'തുടരുക',
    copied: 'പകർത്തി',
    copy: 'പകർത്തുക',
    copyFailed: 'പകർത്തൽ പരാജയപ്പെട്ടു',
    delete: 'ഇല്ലാതാക്കുക',
    docs: 'രേഖകൾ',
    done: 'പൂർത്തിയായി',
    error: 'പിശക്',
    expand: 'വികസിപ്പിക്കുക',
    failed: 'പരാജയപ്പെട്ടു',
    formatJson: 'JSON ഫോർമാറ്റ് ചെയ്യുക',
    free: 'സൗജന്യം',
    loading: 'ലോഡ് ചെയ്യുന്നു…',
    notSet: 'സജ്ജീകരിച്ചിട്ടില്ല',
    refresh: 'പുതുക്കുക',
    remove: 'നീക്കം ചെയ്യുക',
    replace: 'മാറ്റിസ്ഥാപിക്കുക',
    retry: 'വീണ്ടും ശ്രമിക്കുക',
    run: 'പ്രവർത്തിപ്പിക്കുക',
    send: 'അയയ്ക്കുക',
    set: 'സജ്ജീകരിക്കുക',
    skip: 'ഒഴിവാക്കുക',
    update: 'അപ്ഡേറ്റ് ചെയ്യുക',
    on: 'ഓൺ',
    off: 'ഓഫ്',
    tryHint: term => `“${term}” പരീക്ഷിക്കുക`
  },
  fileMenu: {
    revealFinder: 'Finder-ൽ കാണിക്കുക',
    revealExplorer: 'File Explorer-ൽ കാണിക്കുക',
    revealFileManager: 'ഉൾക്കൊള്ളുന്ന ഫോൾഡർ തുറക്കുക',
    revealInSidebar: 'ഫയൽ ട്രീയിൽ കാണിക്കുക',
    copyPath: 'പാത്ത് പകർത്തുക',
    copyRelativePath: 'ആപേക്ഷിക പാത്ത് പകർത്തുക',
    rename: 'പേരുമാറ്റുക…',
    delete: 'ഇല്ലാതാക്കുക',
    renameTitle: 'പേരുമാറ്റുക',
    renameLabel: 'പുതിയ പേര്',
    deleteBody: 'ഇത് ട്രാഷിലേക്ക് നീക്കും — അവിടെ നിന്ന് പുനഃസ്ഥാപിക്കാം.',
    pathCopied: 'പാത്ത് പകർത്തി',
    deleteTitle: name => `${name} നീക്കം ചെയ്യണോ?`
  },
  boot: {
    ready: 'OpenAmer Desktop തയ്യാറാണ്',
    steps: {
      connectingGateway: 'ലൈവ് ഡെസ്ക്ടോപ്പ് ഗേറ്റ്വേയിലേക്ക് കണക്റ്റ് ചെയ്യുന്നു',
      loadingSettings: 'OpenAmer ക്രമീകരണങ്ങൾ ലോഡ് ചെയ്യുന്നു',
      loadingSessions: 'സമീപകാല സെഷനുകൾ ലോഡ് ചെയ്യുന്നു',
      startingDesktopConnection: 'ഡെസ്ക്ടോപ്പ് കണക്ഷൻ ആരംഭിക്കുന്നു',
      startingOpenAmerDesktop: 'OpenAmer Desktop ആരംഭിക്കുന്നു…'
    },
    errors: {
      backgroundExited: 'OpenAmer പശ്ചാത്തല പ്രക്രിയ അവസാനിച്ചു.',
      backgroundExitedDuringStartup: 'സ്റ്റാർട്ടപ്പിനിടെ OpenAmer പശ്ചാത്തല പ്രക്രിയ അവസാനിച്ചു.',
      backendStopped: 'ബാക്കെൻഡ് നിലച്ചു',
      desktopBootFailed: 'ഡെസ്ക്ടോപ്പ് ബൂട്ട് പരാജയപ്പെട്ടു',
      gatewayConnectionLost: 'ഗേറ്റ്വേയിലേക്കുള്ള കണക്ഷൻ നഷ്ടമായി',
      gatewaySignInRequired: 'ഗേറ്റ്വേ സൈൻ-ഇൻ ആവശ്യമാണ്',
      ipcBridgeUnavailable: 'ഡെസ്ക്ടോപ്പ് IPC ബ്രിഡ്ജ് ലഭ്യമല്ല.'
    },
    failure: {
      title: 'OpenAmer ആരംഭിക്കാനായില്ല',
      description:
        'പശ്ചാത്തല ഗേറ്റ്വേ ഉയർന്നുവന്നില്ല. താഴെയുള്ള വീണ്ടെടുക്കൽ ഘട്ടങ്ങളിലൊന്ന് പരീക്ഷിക്കുക. ഇവിടെ ഒന്നും നിങ്ങളുടെ ചാറ്റുകളോ ക്രമീകരണങ്ങളോ ഇല്ലാതാക്കുന്നില്ല.',
      remoteTitle: 'റിമോട്ട് ഗേറ്റ്വേ സൈൻ-ഇൻ ആവശ്യമാണ്',
      remoteDescription:
        'നിങ്ങളുടെ റിമോട്ട് ഗേറ്റ്വേ സെഷൻ കാലഹരണപ്പെട്ടു. വീണ്ടും കണക്റ്റ് ചെയ്യാൻ വീണ്ടും സൈൻ ഇൻ ചെയ്യുക. ഇവിടെ ഒന്നും നിങ്ങളുടെ ചാറ്റുകളോ ക്രമീകരണങ്ങളോ ഇല്ലാതാക്കുന്നില്ല.',
      retry: 'വീണ്ടും ശ്രമിക്കുക',
      repairInstall: 'ഇൻസ്റ്റാൾ നന്നാക്കുക',
      useLocalGateway: 'ലോക്കൽ ഗേറ്റ്വേ ഉപയോഗിക്കുക',
      gatewaySettings: 'ഗേറ്റ്വേ ക്രമീകരണങ്ങൾ',
      back: 'പിന്നോട്ട്',
      openLogs: 'ലോഗുകൾ തുറക്കുക',
      repairHint:
        'നന്നാക്കൽ ഇൻസ്റ്റാളർ വീണ്ടും പ്രവർത്തിപ്പിക്കുന്നു, പുതിയ മെഷീനിൽ ഇതിന് കുറച്ച് മിനിറ്റുകൾ എടുത്തേക്കാം.',
      signOutAndSignIn: 'സൈൻ ഔട്ട് & സൈൻ ഇൻ',
      remoteFailureHint:
        'ഗേറ്റ്വേ ക്രമീകരണങ്ങളിൽ ഗേറ്റ്വേ URL-ഉം സൈൻ-ഇന്നും പരിശോധിക്കുക, അല്ലെങ്കിൽ ലോക്കൽ ഗേറ്റ്വേയിലേക്ക് മാറുക.',
      hideRecentLogs: 'സമീപകാല ലോഗുകൾ മറയ്ക്കുക',
      showRecentLogs: 'സമീപകാല ലോഗുകൾ കാണിക്കുക',
      signedInTitle: 'സൈൻ ഇൻ ചെയ്തു',
      signedInMessage: 'റിമോട്ട് ഗേറ്റ്വേയിലേക്ക് വീണ്ടും കണക്റ്റ് ചെയ്യുന്നു…',
      signInIncompleteTitle: 'സൈൻ-ഇൻ അപൂർണ്ണം',
      signInIncompleteMessage: 'പ്രാമാണീകരണം പൂർത്തിയാകുന്നതിന് മുമ്പ് ലോഗിൻ വിൻഡോ അടച്ചു.',
      signInFailed: 'സൈൻ-ഇൻ പരാജയപ്പെട്ടു',
      signInToRemoteGateway: 'റിമോട്ട് ഗേറ്റ്വേയിൽ സൈൻ ഇൻ ചെയ്യുക',
      identityProvider: 'നിങ്ങളുടെ ഐഡന്റിറ്റി പ്രൊവൈഡർ',
      remoteSignInHint: signInLabel =>
        `സേവ് ചെയ്ത റിമോട്ട് ബ്രൗസർ സെഷനിൽ നിന്ന് സൈൻ ഔട്ട് ചെയ്ത് ${signInLabel} തുറക്കുന്നു. ബണ്ടിൽ ചെയ്ത ബാക്കെൻഡിലേക്ക് മാറാൻ ലോക്കൽ ഗേറ്റ്‌വേ ഉപയോഗിക്കുക.`,
      signInWithProvider: provider => `${provider} ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക`
    },
    desktopBootFailedWithMessage: message => `ഡെസ്ക്ടോപ്പ് ബൂട്ട് പരാജയപ്പെട്ടു: ${message}`
  },
  notifications: {
    voice: {
      transcriptionUnavailable: 'വോയ്സ് ട്രാൻസ്ക്രിപ്ഷൻ ഇപ്പോൾ ലഭ്യമല്ല.',
      tryRecordingAgain: 'വീണ്ടും റെക്കോർഡ് ചെയ്യാൻ ശ്രമിക്കുക.',
      unavailable: 'വോയ്സ് ലഭ്യമല്ല',
      configureSpeechToText: 'വോയ്സ് മോഡ് ഉപയോഗിക്കാൻ സ്പീച്ച്-ടു-ടെക്സ്റ്റ് കോൺഫിഗർ ചെയ്യുക.',
      couldNotStartSession: 'വോയ്സ് സെഷൻ ആരംഭിക്കാനായില്ല',
      microphoneAccessDenied: 'മൈക്രോഫോൺ ആക്സസ് നിരസിച്ചു.',
      microphoneConstraintsUnsupported: 'ഈ ഉപകരണം മൈക്രോഫോൺ നിയന്ത്രണങ്ങളെ പിന്തുണയ്ക്കുന്നില്ല.',
      microphoneFailed: 'മൈക്രോഫോൺ പരാജയപ്പെട്ടു',
      microphoneInUse: 'മൈക്രോഫോൺ മറ്റൊരു ആപ്പ് ഉപയോഗിക്കുന്നു.',
      microphonePermissionDenied: 'മൈക്രോഫോൺ അനുമതി നിരസിച്ചു.',
      microphoneStartFailed: 'മൈക്രോഫോൺ റെക്കോർഡിംഗ് ആരംഭിക്കാനായില്ല.',
      microphoneUnsupported: 'ഈ റൺടൈം മൈക്രോഫോൺ റെക്കോർഡിംഗ് പിന്തുണയ്ക്കുന്നില്ല.',
      noMicrophone: 'മൈക്രോഫോൺ കണ്ടെത്തിയില്ല.',
      noSpeechDetected: 'സംസാരം കണ്ടെത്തിയില്ല',
      playbackFailed: 'വോയ്സ് പ്ലേബാക്ക് പരാജയപ്പെട്ടു',
      recordingFailed: 'വോയ്സ് റെക്കോർഡിംഗ് പരാജയപ്പെട്ടു',
      transcriptionFailed: 'വോയ്സ് ട്രാൻസ്ക്രിപ്ഷൻ പരാജയപ്പെട്ടു'
    },
    native: {
      approvalTitle: 'അനുമതി ആവശ്യമാണ്',
      approveAction: 'അനുവദിക്കുക',
      rejectAction: 'നിരസിക്കുക',
      inputTitle: 'ഇൻപുട്ട് ആവശ്യമാണ്',
      inputBody: 'OpenAmer നിങ്ങളുടെ പ്രതികരണത്തിനായി കാത്തിരിക്കുന്നു.',
      turnDoneTitle: 'OpenAmer പൂർത്തിയായി',
      turnDoneBody: 'പ്രതികരണം തയ്യാറാണ്.',
      turnErrorTitle: 'ടേൺ പരാജയപ്പെട്ടു',
      backgroundDoneTitle: 'പശ്ചാത്തല ടാസ്ക് പൂർത്തിയായി',
      backgroundFailedTitle: 'പശ്ചാത്തല ടാസ്ക് പരാജയപ്പെട്ടു',
      creditsTitle: 'ക്രെഡിറ്റുകൾ'
    },
    region: 'അറിയിപ്പുകൾ',
    hide: 'മറയ്ക്കുക',
    show: 'കാണിക്കുക',
    clearAll: 'എല്ലാം മായ്ക്കുക',
    dismiss: 'അറിയിപ്പ് തള്ളുക',
    details: 'വിശദാംശങ്ങൾ',
    copyDetail: 'വിശദാംശം പകർത്തുക',
    copyDetailFailed: 'അറിയിപ്പ് വിശദാംശം പകർത്താനായില്ല',
    backendOutOfDateTitle: 'ബാക്ക്എൻഡ് കാലഹരണപ്പെട്ടതാണ്',
    backendOutOfDateMessage:
      'നിങ്ങളുടെ OpenAmer ബാക്ക്എൻഡ് ഈ ഡെസ്ക്ടോപ്പ് ബിൽഡിനേക്കാൾ പഴയതാണ്, ശരിയായി പ്രവർത്തിച്ചേക്കില്ല. അവ യോജിപ്പിക്കാൻ അപ്ഡേറ്റ് ചെയ്യുക.',
    installMethodUnsupportedTitle: 'പിന്തുണയില്ലാത്ത ഇൻസ്റ്റാൾ രീതി',
    updateOpenAmer: 'OpenAmer അപ്ഡേറ്റ് ചെയ്യുക',
    updateReadyTitle: 'അപ്ഡേറ്റ് തയ്യാറാണ്',
    seeWhatsNew: 'പുതിയതെന്തെന്ന് കാണുക',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-ക്ക് ELEVENLABS_API_KEY ആവശ്യമാണ്.',
      elevenLabsRejectedKey: 'ElevenLabs API കീ നിരസിച്ചു (401).',
      gatewayAuthFailed: 'ഗേറ്റ്വേ പ്രാമാണീകരണം പരാജയപ്പെട്ടു — നിങ്ങളുടെ API_SERVER_KEY പരിശോധിക്കുക.',
      methodNotAllowed:
        'ഡെസ്ക്ടോപ്പ് ബാക്ക്എൻഡ് ആ അഭ്യർത്ഥന നിരസിച്ചു (405 Method Not Allowed). OpenAmer Desktop റീസ്റ്റാർട്ട് ചെയ്ത് നോക്കുക.',
      microphonePermission: 'മൈക്രോഫോൺ അനുമതി നിരസിച്ചു.',
      openaiRejectedApiKey: 'OpenAI API കീ നിരസിച്ചു.',
      openaiTtsNeedsKey: 'OpenAI TTS-ക്ക് VOICE_TOOLS_OPENAI_KEY അല്ലെങ്കിൽ OPENAI_API_KEY ആവശ്യമാണ്.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API കീ നിരസിച്ചു (${status} invalid_api_key).`
    },
    more: count => `${count} കൂടി ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} പുതിയ മാറ്റം${count === 1 ? '' : 's'} ലഭ്യമാണ്.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ക്രെഡിറ്റുകൾ തീർന്നു',
    fallbackMessage: 'നിങ്ങളുടെ അക്കൗണ്ടിൽ ക്രെഡിറ്റുകൾ തീർന്നു. തുടരാൻ ക്രെഡിറ്റുകൾ ചേർക്കുക.',
    openBilling: 'ബില്ലിംഗ് തുറക്കുക',
    addCredits: 'ക്രെഡിറ്റുകൾ ചേർക്കുക',
    dismiss: 'ഒഴിവാക്കുക',
    titleProvider: provider => `ക്രെഡിറ്റുകൾ തീർന്നു — ${provider}`
  },
  titlebar: {
    hideSidebar: 'സൈഡ്ബാർ മറയ്ക്കുക',
    showSidebar: 'സൈഡ്ബാർ കാണിക്കുക',
    search: 'തിരയുക',
    searchTitle: 'സെഷനുകൾ, കാഴ്ചകൾ, പ്രവർത്തനങ്ങൾ എന്നിവ തിരയുക',
    swapSidebarSides: 'സൈഡ്ബാർ വശങ്ങൾ മാറ്റുക',
    swapSidebarSidesTitle: 'സെഷനുകളുടെയും ഫയൽ ബ്രൗസറിന്റെയും വശങ്ങൾ മാറ്റുക',
    hideRightSidebar: 'വലത് സൈഡ്ബാർ മറയ്ക്കുക',
    showRightSidebar: 'വലത് സൈഡ്ബാർ കാണിക്കുക',
    muteHaptics: 'ഹാപ്റ്റിക്സ് നിശബ്ദമാക്കുക',
    unmuteHaptics: 'ഹാപ്റ്റിക്സ് അൺമ്യൂട്ട് ചെയ്യുക',
    openSettings: 'ക്രമീകരണങ്ങൾ തുറക്കുക',
    openStarmap: 'മെമ്മറി ഗ്രാഫ് തുറക്കുക',
    openKeybinds: 'കീബോർഡ് കുറുക്കുവഴികൾ',
    layoutEditor: 'ലേയൗട്ട് എഡിറ്റർ',
    layoutEditorTitle: 'ലേയൗട്ട് എഡിറ്റർ — ⌘-click ലേയൗട്ട് പുനഃസജ്ജമാക്കുന്നു',
    minimize: 'ചെറുതാക്കുക',
    maximize: 'വലുതാക്കുക',
    closeWindow: 'അടയ്ക്കുക'
  },
  keybinds: {
    title: 'കീബോർഡ് കുറുക്കുവഴികൾ',
    search: 'കുറുക്കുവഴികൾ തിരയുക…',
    rebind: 'വീണ്ടും ബൈൻഡ് ചെയ്യുക',
    reset: 'സ്വതവേയുള്ളതിലേക്ക് പുനഃസജ്ജമാക്കുക',
    resetAll: 'എല്ലാം പുനഃസജ്ജമാക്കുക',
    pressKey: 'ഒരു കീ അമർത്തുക…',
    actions: {
      'view.showTerminal': 'ടെർമിനൽ ടോഗിൾ ചെയ്യുക',
      'view.newTerminal': 'പുതിയ ടെർമിനൽ',
      'view.nextTerminal': 'അടുത്ത ടെർമിനൽ',
      'view.prevTerminal': 'മുൻ ടെർമിനൽ',
      'view.closeTerminal': 'ടെർമിനൽ അടയ്ക്കുക',
      'view.terminalSelection': 'ടെർമിനൽ തിരഞ്ഞെടുപ്പ് കമ്പോസറിലേക്ക് അയയ്ക്കുക',
      'view.closeTab': 'ടാബ് അടയ്ക്കുക',
      'view.reopenTab': 'അടച്ച ടാബ് വീണ്ടും തുറക്കുക',
      'view.flipPanes': 'സൈഡ്ബാർ വശങ്ങൾ മാറ്റുക',
      'appearance.toggleMode': 'ലൈറ്റ് / ഡാർക്ക് ടോഗിൾ ചെയ്യുക',
      'profile.default': 'സ്വതേയുള്ള പ്രൊഫൈലിലേക്ക് മാറുക',
      'profile.switch.1': 'പ്രൊഫൈൽ 1-ലേക്ക് മാറുക',
      'profile.switch.2': 'പ്രൊഫൈൽ 2-ലേക്ക് മാറുക',
      'profile.switch.3': 'പ്രൊഫൈൽ 3-ലേക്ക് മാറുക',
      'profile.switch.4': 'പ്രൊഫൈൽ 4-ലേക്ക് മാറുക',
      'profile.switch.5': 'പ്രൊഫൈൽ 5-ലേക്ക് മാറുക',
      'profile.switch.6': 'പ്രൊഫൈൽ 6-ലേക്ക് മാറുക',
      'profile.switch.7': 'പ്രൊഫൈൽ 7-ലേക്ക് മാറുക',
      'profile.switch.8': 'പ്രൊഫൈൽ 8-ലേക്ക് മാറുക',
      'profile.switch.9': 'പ്രൊഫൈൽ 9-ലേക്ക് മാറുക',
      'profile.switch.10': 'പ്രൊഫൈൽ 10-ലേക്ക് മാറുക',
      'profile.switch.11': 'പ്രൊഫൈൽ 11-ലേക്ക് മാറുക',
      'profile.switch.12': 'പ്രൊഫൈൽ 12-ലേക്ക് മാറുക',
      'profile.switch.13': 'പ്രൊഫൈൽ 13-ലേക്ക് മാറുക',
      'profile.switch.14': 'പ്രൊഫൈൽ 14-ലേക്ക് മാറുക',
      'profile.switch.15': 'പ്രൊഫൈൽ 15-ലേക്ക് മാറുക',
      'profile.switch.16': 'പ്രൊഫൈൽ 16-ലേക്ക് മാറുക',
      'profile.switch.17': 'പ്രൊഫൈൽ 17-ലേക്ക് മാറുക',
      'profile.switch.18': 'പ്രൊഫൈൽ 18-ലേക്ക് മാറുക',
      'profile.next': 'അടുത്ത പ്രൊഫൈൽ',
      'profile.prev': 'മുൻ പ്രൊഫൈൽ',
      'profile.toggleAll': 'എല്ലാ പ്രൊഫൈലുകളുടെയും കാഴ്ച ടോഗിൾ ചെയ്യുക',
      'profile.create': 'പ്രൊഫൈൽ സൃഷ്ടിക്കുക',
      'composer.send': 'സന്ദേശം അയയ്ക്കുക',
      'composer.newline': 'പുതിയ വരി ചേർക്കുക',
      'composer.steer': 'പ്രവർത്തിക്കുന്ന ടേൺ നിയന്ത്രിക്കുക',
      'composer.queue': 'സന്ദേശം ക്യൂവിൽ ചേർക്കുക',
      'composer.sendQueued': 'ക്യൂവിലുള്ള അടുത്ത ടേൺ അയയ്ക്കുക',
      'composer.mention': 'ഫയലുകൾ, ഫോൾഡറുകൾ, URL-കൾ റഫർ ചെയ്യുക',
      'composer.slash': 'സ്ലാഷ് കമാൻഡ് പാലറ്റ്',
      'keybinds.openPanel': 'കീബോർഡ് കുറുക്കുവഴികൾ തുറക്കുക',
      'nav.commandPalette': 'കമാൻഡ് പാലറ്റ് തുറക്കുക',
      'nav.commandCenter': 'കമാൻഡ് സെന്റർ തുറക്കുക',
      'nav.settings': 'ക്രമീകരണങ്ങൾ തുറക്കുക',
      'nav.profiles': 'പ്രൊഫൈലുകൾ തുറക്കുക',
      'nav.skills': 'നൈപുണികൾ തുറക്കുക',
      'nav.messaging': 'സന്ദേശമയക്കൽ തുറക്കുക',
      'nav.artifacts': 'ആർട്ടിഫാക്ടുകൾ തുറക്കുക',
      'nav.cron': 'ഷെഡ്യൂൾ ചെയ്ത ജോലികൾ തുറക്കുക',
      'nav.agents': 'ഏജന്റുകൾ തുറക്കുക',
      'session.new': 'പുതിയ സെഷൻ',
      'session.newTab': 'പുതിയ സെഷൻ ടാബ്',
      'session.newWindow': 'പുതിയ വിൻഡോ',
      'session.next': 'അടുത്ത സെഷൻ',
      'session.prev': 'മുമ്പത്തെ സെഷൻ',
      'session.slot.1': 'സമീപകാല സെഷൻ 1-ലേക്ക് മാറുക',
      'session.slot.2': 'സമീപകാല സെഷൻ 2-ലേക്ക് മാറുക',
      'session.slot.3': 'സമീപകാല സെഷൻ 3-ലേക്ക് മാറുക',
      'session.slot.4': 'സമീപകാല സെഷൻ 4-ലേക്ക് മാറുക',
      'session.slot.5': 'സമീപകാല സെഷൻ 5-ലേക്ക് മാറുക',
      'session.slot.6': 'സമീപകാല സെഷൻ 6-ലേക്ക് മാറുക',
      'session.slot.7': 'സമീപകാല സെഷൻ 7-ലേക്ക് മാറുക',
      'session.slot.8': 'സമീപകാല സെഷൻ 8-ലേക്ക് മാറുക',
      'session.slot.9': 'സമീപകാല സെഷൻ 9-ലേക്ക് മാറുക',
      'session.focusSearch': 'സെഷനുകൾ തിരയുക',
      'session.togglePin': 'നിലവിലെ സെഷൻ പിൻ / അൺപിൻ ചെയ്യുക',
      'workspace.newWorktree': 'പുതിയ വർക്ക്ട്രീ',
      'composer.focus': 'കമ്പോസറിൽ ഫോക്കസ് ചെയ്യുക',
      'composer.modelPicker': 'മോഡൽ പിക്കർ തുറക്കുക',
      'composer.voice': 'വോയ്സ് സംഭാഷണം ആരംഭിക്കുക / നിർത്തുക',
      'view.toggleSidebar': 'സെഷൻ സൈഡ്ബാർ ടോഗിൾ ചെയ്യുക',
      'view.toggleRightSidebar': 'ഫയൽ ബ്രൗസർ ടോഗിൾ ചെയ്യുക',
      'view.toggleReview': 'റിവ്യൂ പേൻ ടോഗിൾ ചെയ്യുക',
      'view.showFiles': 'ഫയൽ ബ്രൗസർ കാണിക്കുക',
      'composer.help': 'വേഗ സഹായം',
      'composer.history': 'പോപ്പോവർ / ചരിത്രം ചാക്രികമാക്കുക',
      'composer.cancel': 'പോപ്പോവർ അടയ്ക്കുക · റൺ റദ്ദാക്കുക'
    },
    set: 'സെറ്റ്',
    categories: {
      composer: 'കമ്പോസർ',
      profiles: 'പ്രൊഫൈലുകൾ',
      session: 'സെഷൻ',
      navigation: 'നാവിഗേഷൻ',
      view: 'കാഴ്ച'
    },
    subtitle: open => `റീബൈൻഡ് ചെയ്യാൻ ഒരു ഷോർട്ട്കട്ടിൽ ക്ലിക്ക് ചെയ്യുക · ${open} ഈ പാനൽ വീണ്ടും തുറക്കുന്നു.`,
    conflictWith: label => `“${label}” ലും ലഭ്യമാണ്`
  },
  language: {
    label: 'ഭാഷ',
    description: 'ഡെസ്ക്ടോപ്പ് ഇന്റർഫേസിനുള്ള ഭാഷ തിരഞ്ഞെടുക്കുക.',
    saving: 'ഭാഷ സംരക്ഷിക്കുന്നു…',
    saveError: 'ഭാഷ അപ്ഡേറ്റ് പരാജയപ്പെട്ടു',
    switchTo: 'ഭാഷ മാറ്റുക',
    searchPlaceholder: 'ഭാഷകൾ തിരയുക…',
    noResults: 'ഭാഷകളൊന്നും കണ്ടെത്തിയില്ല'
  },
  skills: {
    tabSkills: 'നൈപുണ്യങ്ങൾ',
    tabToolsets: 'ഉപകരണങ്ങൾ',
    tabHub: 'ഹബ് ബ്രൗസ് ചെയ്യുക',
    all: 'എല്ലാം',
    searchSkills: 'നൈപുണ്യങ്ങൾ തിരയുക...',
    searchToolsets: 'ഉപകരണങ്ങൾ തിരയുക...',
    refresh: 'നൈപുണ്യങ്ങൾ പുതുക്കുക',
    refreshing: 'നൈപുണ്യങ്ങൾ പുതുക്കുന്നു',
    loading: 'കഴിവുകൾ ലോഡ് ചെയ്യുന്നു...',
    noSkillsTitle: 'നൈപുണ്യങ്ങളൊന്നും കണ്ടെത്തിയില്ല',
    noSkillsDesc: 'കൂടുതൽ വിശാലമായ തിരയൽ അല്ലെങ്കിൽ മറ്റൊരു വിഭാഗം പരീക്ഷിക്കുക.',
    noToolsetsTitle: 'ഉപകരണ സെറ്റുകളൊന്നും കണ്ടെത്തിയില്ല',
    noToolsetsDesc: 'കൂടുതൽ വിശാലമായ തിരയൽ ക്വറി പരീക്ഷിക്കുക.',
    noDescription: 'വിവരണമില്ല.',
    configured: 'കോൺഫിഗർ ചെയ്തു',
    needsKeys: 'കീകൾ ആവശ്യം',
    visionModelHint:
      'വിഷൻ നിങ്ങളുടെ സഹായക മോഡൽ കോൺഫിഗറേഷൻ ഉപയോഗിക്കുന്നു — ചിത്രം കൈകാര്യം ചെയ്യാൻ കഴിയുന്ന മോഡൽ അവിടെയാണ് തിരഞ്ഞെടുക്കുന്നത്, ഇവിടെ ഓരോ പ്രൊവൈഡറിനും അല്ല.',
    visionModelLink: 'ക്രമീകരണങ്ങൾ → മോഡലുകളിൽ വിഷൻ മോഡൽ തിരഞ്ഞെടുക്കുക',
    skillsLoadFailed: 'നൈപുണ്യങ്ങൾ ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
    toolsetsRefreshFailed: 'ഉപകരണ സെറ്റുകൾ പുതുക്കാൻ പരാജയപ്പെട്ടു',
    skillEnabled: 'നൈപുണ്യം പ്രവർത്തനക്ഷമമാക്കി',
    skillDisabled: 'നൈപുണ്യം പ്രവർത്തനരഹിതമാക്കി',
    toolsetEnabled: 'ഉപകരണ സെറ്റ് പ്രവർത്തനക്ഷമമാക്കി',
    toolsetDisabled: 'ഉപകരണ സെറ്റ് പ്രവർത്തനരഹിതമാക്കി',
    sortMostUsed: 'ഏറ്റവും ഉപയോഗിച്ചത്',
    sortMostUsedDesc: '↓ ഏറ്റവും ഉപയോഗിച്ചത്',
    sortLeastUsedAsc: '↑ ഏറ്റവും കുറച്ച് ഉപയോഗിച്ചത്',
    enableAll: 'എല്ലാം പ്രവർത്തനക്ഷമമാക്കുക',
    disableAll: 'എല്ലാം പ്രവർത്തനരഹിതമാക്കുക',
    disableUnused: 'ഉപയോഗിക്കാത്തവ പ്രവർത്തനരഹിതമാക്കുക',
    bulkNoChange: 'മാറ്റാൻ ഒന്നുമില്ല.',
    provenance: {
      agent: 'പഠിച്ചത്',
      bundled: 'അന്തർനിർമ്മിതം',
      hub: 'ഹബ്'
    },
    changesApplyNewSessions: 'മാറ്റങ്ങൾ പുതിയ സെഷനുകളിൽ പ്രാബല്യത്തിൽ വരും.',
    skillUpdated: 'നൈപുണ്യം അപ്ഡേറ്റ് ചെയ്തു',
    edit: 'തിരുത്തുക',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ടൂൾസെറ്റുകൾ പ്രവർത്തനക്ഷമമാണ്`,
    configureToolset: label => `${label} ക്രമീകരിക്കുക`,
    toggleToolset: label => `${label} ടൂൾസെറ്റ് പ്രവർത്തനക്ഷമമാക്കുക അല്ലെങ്കിൽ പ്രവർത്തനരഹിതമാക്കുക`,
    appliesToNewSessions: name => `${name} പുതിയ സെഷനുകൾക്ക് ബാധകമാണ്.`,
    failedToUpdate: name => `${name} പുതുക്കാനായില്ല`,
    sortAlpha: 'എ–സെഡ്',
    bulkUpdated: count => `പുതിയ സെഷനുകൾക്കായി ${count} ${count === 1 ? 'item' : 'items'} പുതുക്കി.`,
    usageCount: count => `${count} തവണ ഉപയോഗിച്ചു`,
    emptyNoneFound: noun => `${noun} കണ്ടെത്തിയില്ല`,
    emptyNothingMatches: query => `“${query}” എന്നതിനോട് ഒന്നും പൊരുത്തപ്പെടുന്നില്ല.`,
    emptyNoneAvailable: noun => `${noun} ഇതുവരെ ലഭ്യമല്ല.`,
    archive: 'ആർക്കൈവ്',
    skillArchivedTitle: 'വൈദഗ്ധ്യം ആർക്കൈവ് ചെയ്തു',
    skillArchivedMessage: 'OpenAmer ക്യൂറേറ്റർ റിസ്റ്റോർ വഴി പുനഃസ്ഥാപിക്കാം.',
    hub: {
      searchPlaceholder: 'വൈദഗ്ധ്യ കേന്ദ്രത്തിൽ തിരയുക',
      search: 'തിരയുക',
      searching: 'തിരയുന്നു...',
      connectingHubs: 'നൈപുണ്യ കേന്ദ്രങ്ങളിലേക്ക് ബന്ധിപ്പിക്കുന്നു...',
      connectedHubs: 'ബന്ധിപ്പിച്ച കേന്ദ്രങ്ങൾ:',
      featured: 'തിരഞ്ഞെടുത്ത നൈപുണ്യങ്ങൾ',
      landingHint:
        'ഔദ്യോഗിക സൂചിക, ഗിറ്റ്ഹബ്, കമ്മ്യൂണിറ്റി ഉറവിടങ്ങൾ എന്നിവയിൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യാവുന്ന നൈപുണ്യങ്ങൾ കണ്ടെത്താൻ കേന്ദ്രത്തിൽ തിരയുക.',
      noResults: 'പൊരുത്തപ്പെടുന്ന നൈപുണ്യങ്ങൾ കേന്ദ്രത്തിൽ കണ്ടെത്തിയില്ല.',
      resultCount: (count, ms) => `${count} ഫലം${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `സമയപരിധി കഴിഞ്ഞു: ${sources}`,
      installed: 'ഇൻസ്റ്റാൾ ചെയ്തു',
      install: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
      installing: 'ഇൻസ്റ്റാൾ ചെയ്യുന്നു...',
      uninstall: 'അൺഇൻസ്റ്റാൾ ചെയ്യുക',
      uninstalling: 'അൺഇൻസ്റ്റാൾ ചെയ്യുന്നു...',
      updateAll: 'അപ്ഡേറ്റ് ഇൻസ്റ്റാൾ ചെയ്തു',
      updating: 'അപ്ഡേറ്റ് ചെയ്യുന്നു...',
      preview: 'പ്രിവ്യൂ',
      scan: 'സ്കാൻ',
      scanning: 'സ്കാൻ ചെയ്യുന്നു...',
      close: 'അടയ്ക്കുക',
      files: 'ഫൈലുകൾ',
      noReadme: 'ഈ സ്കില്ലിന് SKILL.md പ്രിവ്യൂ ഇല്ല.',
      trust: {
        builtin: 'അന്തർനിർമ്മിതം',
        trusted: 'വിശ്വസ്തം',
        community: 'കമ്മ്യൂണിറ്റി'
      },
      verdictSafe: 'സുരക്ഷിതം',
      verdictCaution: 'ശ്രദ്ധ',
      verdictDangerous: 'അപകടകരം',
      policyAllow: 'ഇൻസ്റ്റാൾ അനുവദിച്ചിരിക്കുന്നു',
      policyAsk: 'ഇൻസ്റ്റാളിന് മുമ്പ് അവലോകനം ചെയ്യുക',
      policyBlock: 'നയം ഇൻസ്റ്റാൾ തടയുന്നു',
      findings: count => `${count} കണ്ടെത്തൽ${count === 1 ? '' : 's'}`,
      noFindings: 'സുരക്ഷാ കണ്ടെത്തലുകൾ ഇല്ല.',
      installStarted: name => `${name} ഇൻസ്റ്റാൾ ചെയ്യുന്നു...`,
      uninstallStarted: name => `${name} അൺഇൻസ്റ്റാൾ ചെയ്യുന്നു...`,
      updateStarted: 'ഇൻസ്റ്റാൾ ചെയ്ത സ്കിലുകൾ അപ്ഡേറ്റ് ചെയ്യുന്നു...',
      actionFailed: 'സ്കിൽ പ്രവർത്തി പരാജയപ്പെട്ടു',
      actionLog: 'പ്രവർത്തി ലോഗ്',
      loadFailed: 'സ്കിൽ ഹബ് ലോഡ് ചെയ്യാൻ പരാജയപ്പെട്ടു',
      previewFailed: 'സ്കിൽ പ്രിവ്യൂ പരാജയപ്പെട്ടു',
      scanFailed: 'സുരക്ഷാ സ്കാൻ പരാജയപ്പെട്ടു',
      searchFailed: 'ഹബ് തിരയൽ പരാജയപ്പെട്ടു'
    },
    tabPlugins: 'പ്ലഗിനുകൾ',
    searchPlugins: 'പ്ലഗിനുകൾ തിരയുക...',
    pluginsCount: n => `${n} പ്ലഗിനുകൾ`,
    pluginsEmptyTitle: 'പ്ലഗിനുകളൊന്നും കണ്ടെത്തിയില്ല',
    pluginsEmptyDesc:
      'മുകളിലുള്ള ഒരു Git റിപ്പോസിറ്ററിയിൽ നിന്ന് ഒന്ന് ഇൻസ്റ്റാൾ ചെയ്യുക — എനേബിൾ ചെയ്യുന്നത് വരെ ഏജന്റ് പ്ലഗിനുകൾ നിഷ്ക്രിയമായിരിക്കും.',
    pluginsNoMatch: 'ഈ തിരയലുമായി പൊരുത്തപ്പെടുന്ന പ്ലഗിനുകളില്ല',
    pluginsLoadFailed: 'പ്ലഗിനുകൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല',
    pluginsInstall: 'ഇൻസ്റ്റാൾ ചെയ്യുക',
    pluginsInstallOk: name => `പ്ലഗിൻ "${name}" ഇൻസ്റ്റാൾ ചെയ്തു`,
    pluginsInstallFailed: 'ഇൻസ്റ്റാളേഷൻ പരാജയപ്പെട്ടു',
    pluginsInstallPlaceholder: 'owner/repo അല്ലെങ്കിൽ https://github.com/owner/repo',
    pluginsRescan: 'വീണ്ടും സ്കാൻ ചെയ്യുക',
    pluginsRescanFailed: 'വീണ്ടും സ്കാൻ ചെയ്യുന്നത് പരാജയപ്പെട്ടു',
    pluginsStatusDisabled: 'ഡിസേബിൾ ചെയ്തു',
    pluginsStatusEnabled: 'എനേബിൾ ചെയ്തു',
    pluginsSearchFailed: 'GitHub തിരച്ചിൽ പരാജയപ്പെട്ടു',
    pluginsDiscoverAction: query => `"${query}"ക്കായി GitHub-ൽ തിരയുക`,
    pluginsDiscoverResults: (n, query) =>
      `${n} റിപ്പോസിറ്ററികൾ "${query}" എന്നതിന് openamer-plugin ടേഗ് ചെയ്തിട്ടുള്ളവ`,
    pluginsDiscoverEmpty: query =>
      `"${query}"ക്കായി GitHub-ൽ ഒന്നും കണ്ടെത്തിയില്ല — openamer-plugin ടോപ്പിക് ഉള്ള റിപ്പോസിറ്ററികൾ മാത്രമേ ഈ തിരച്ചിലിൽ ലഭിക്കൂ, കൂടാതെ ഓതന്റിക്കേറ്റ് ചെയ്യാത്ത GitHub തിരച്ചിലുകൾക്ക് പരിധിയുണ്ട്. പകരം കൃത്യമായ owner/repo മുകളിൽ നൽകി ഇൻസ്റ്റാൾ ചെയ്യുക.`,
    pluginsStatusInactive: 'നിഷ്ക്രിയം',
    pluginsToggleFailed: 'പ്ലഗിൻ സ്റ്റേറ്റ് മാറ്റാൻ കഴിഞ്ഞില്ല'
  },
  artifacts: {
    refresh: 'ആർട്ടിഫാക്ടുകൾ പുതുക്കുക',
    refreshing: 'ആർട്ടിഫാക്ടുകൾ പുതുക്കുന്നു',
    indexing: 'സമീപകാല സെഷൻ ആർട്ടിഫാക്ടുകൾ ഇൻഡക്സ് ചെയ്യുന്നു',
    tabAll: 'എല്ലാം',
    tabImages: 'ചിത്രങ്ങൾ',
    tabFiles: 'ഫയലുകൾ',
    tabLinks: 'ലിങ്കുകൾ',
    noArtifactsTitle: 'ആർട്ടിഫാക്ടുകളൊന്നും കണ്ടെത്തിയില്ല',
    noArtifactsDesc: 'ജനറേറ്റ് ചെയ്ത ചിത്രങ്ങളും ഫയൽ ഔട്ട്പുട്ടുകളും സെഷനുകൾ നിർമ്മിക്കുമ്പോൾ ഇവിടെ കാണാം.',
    failedLoad: 'ആർട്ടിഫാക്ടുകൾ ലോഡ് ചെയ്യാനായില്ല',
    openFailed: 'തുറക്കാനായില്ല',
    itemsImage: 'ചിത്രങ്ങൾ',
    itemsLink: 'ലിങ്കുകൾ',
    itemsFile: 'ഫയലുകൾ',
    itemsGeneric: 'ഇനങ്ങൾ',
    zero: '൦',
    colTitleLink: 'ലിങ്ക് ശീർഷകം',
    colTitleFile: 'പേര്',
    colTitleDefault: 'ശീർഷകം / പേര്',
    colLocationLink: 'URL',
    colLocationFile: 'പാത',
    colLocationDefault: 'സ്ഥാനം',
    colSession: 'സെഷൻ',
    kindImage: 'ചിത്രം',
    kindFile: 'ഫയൽ',
    kindLink: 'ലിങ്ക്',
    chat: 'ചാറ്റ്',
    copyUrl: 'URL പകർത്തുക',
    copyPath: 'പാത പകർത്തുക',
    search: 'ആർട്ടിഫാക്റ്റുകൾ തിരയുക...',
    rangeOf: (start, end, total) => `${start}-${end} എന്നതിൽ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} പേജ് ${page}-ലേക്ക് പോകുക`
  },
  statusStack: {
    agents: 'ഏജന്റുകൾ',
    running: 'പ്രവർത്തിക്കുന്നു',
    stop: 'നിർത്തുക',
    dismiss: 'ഒഴിവാക്കുക',
    coding: {
      title: 'വർക്കിംഗ് ട്രീ',
      noBranch: 'ബ്രാഞ്ച് ഇല്ല',
      detached: 'വേർപെടുത്തിയത്',
      clean: 'മാറ്റങ്ങളില്ല',
      changed: count => `${count} മാറ്റി`,
      ahead: count => `${count} മുന്നിൽ`,
      behind: count => `${count} പിന്നിൽ`,
      review: 'അവലോകനം',
      close: 'അടയ്ക്കുക',
      openChanges: 'മാറ്റങ്ങൾ തുറക്കുക',
      openFile: 'ഫയൽ തുറക്കുക',
      stage: 'സ്റ്റേജ് ചെയ്യുക',
      unstage: 'സ്റ്റേജിൽ നിന്ന് നീക്കുക',
      stageAll: 'എല്ലാം സ്റ്റേജ് ചെയ്യുക',
      viewAsTree: 'ട്രീയായി കാണുക',
      viewAsList: 'പട്ടികയായി കാണുക',
      revert: 'പഴയ നിലയിലാക്കുക',
      revertAll: 'എല്ലാം പഴയ നിലയിലാക്കുക',
      revertConfirm:
        'ഈ ഫയലിലെ മാറ്റങ്ങൾ ഉപേക്ഷിച്ച് കമ്മിറ്റ് ചെയ്ത നിലയിലേക്ക് പുനഃസ്ഥാപിക്കണോ? ഇത് പഴയപടിയാക്കാനാവില്ല.',
      revertAllConfirm:
        'എല്ലാ മാറ്റങ്ങളും ഉപേക്ഷിച്ച് ഫയലുകൾ കമ്മിറ്റ് ചെയ്ത നിലയിലേക്ക് പുനഃസ്ഥാപിക്കണോ? ഇത് പഴയപടിയാക്കാനാവില്ല.',
      staged: 'സ്റ്റേജ് ചെയ്തത്',
      noChanges: 'മാറ്റങ്ങളില്ല',
      notRepo: 'ഗിറ്റ് ശേഖരമല്ല',
      noDiff: 'കാണിക്കാൻ വ്യത്യാസങ്ങളില്ല',
      scopeUncommitted: 'കമ്മിറ്റ് ചെയ്യാത്തത്',
      scopeBranch: 'ശാഖ',
      scopeLastTurn: 'അവസാന ഘട്ടം',
      commit: 'കമ്മിറ്റ് ചെയ്യുക',
      commitAndPush: 'കമ്മിറ്റ് ചെയ്ത് പുഷ് ചെയ്യുക',
      commitPlaceholder: 'സന്ദേശം (കമ്മിറ്റ് ചെയ്യാൻ ⌘↵)',
      generateCommitMessage: 'കമ്മിറ്റ് സന്ദേശം സൃഷ്ടിക്കുക',
      stopGenerating: 'സൃഷ്ടിക്കുന്നത് നിർത്തുക',
      createPr: 'PR സൃഷ്ടിക്കുക',
      openPr: 'PR തുറക്കുക',
      ghMissing: 'GitHub CLI (gh) ഇൻസ്റ്റാൾ ചെയ്ത് PR-കൾ തുറക്കാൻ സൈൻ ഇൻ ചെയ്യുക',
      agentShip: 'PR തുറക്കാൻ OpenAmer-നോട് ആവശ്യപ്പെടുക',
      agentShipPrompt:
        'നിലവിലെ മാറ്റങ്ങൾ പരിശോധിക്കുക, വ്യക്തമായ conventional-commit സന്ദേശത്തോടെ അവ കമ്മിറ്റ് ചെയ്യുക, ബ്രാഞ്ച് പുഷ് ചെയ്യുക, ഒരു പുൾ റിക്വസ്റ്റ് തുറക്കുക.',
      newBranch: 'പുതിയ ബ്രാഞ്ച്',
      branchOffFrom: base => `${base}-ൽ നിന്നുള്ള പുതിയ ബ്രാഞ്ച്`,
      switchTo: branch => `${branch}-ലേക്ക് മാറുക`,
      switchFailed: branch => `${branch}-ലേക്ക് മാറാൻ കഴിഞ്ഞില്ല`,
      worktrees: 'വർക്ക്‌ട്രീകൾ'
    },
    background: count => `${count} പശ്ചാത്തലം`,
    subagents: count => `${count} ഉപഏജന്റ്${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ജോലികൾ ${done}/${total}`,
    exit: code => `പുറത്തുകടക്കുക ${code}`
  },
  modelPicker: {
    addProvider: 'പ്രൊവൈഡർ ചേർക്കുക',
    loadFailed: 'മോഡലുകൾ ലോഡ് ചെയ്യാനായില്ല',
    noAuthenticatedProviders: 'ഓതന്റിക്കേറ്റ് ചെയ്ത പ്രൊവൈഡർമാരില്ല.',
    pro: 'പ്രോ',
    proNeedsSubscription: 'പ്രോ മോഡലുകൾക്ക് പണമടച്ച OpenAmer സബ്സ്ക്രിപ്ഷൻ ആവശ്യമാണ്.',
    free: 'സൗജന്യം',
    freeTier: 'സൗജന്യ ടയർ',
    priceTitle: 'ഓരോ മില്യൺ ടോക്കണിനുമുള്ള ഇൻപുട്ട് / ഔട്ട്പുട്ട് വില',
    wasPrice: 'ആയിരുന്നു',
    title: 'മോഡൽ മാറ്റുക',
    current: 'നിലവിൽ:',
    unknown: '(അജ്ഞാതം)',
    search: 'പ്രൊവൈഡർമാരും മോഡലുകളും ഫിൽട്ടർ ചെയ്യുക...',
    noModels: 'മോഡലുകൾ കണ്ടെത്തിയില്ല.'
  },
  modelVisibility: {
    title: 'മോഡലുകൾ',
    search: 'മോഡലുകൾ തിരയുക',
    noAuthenticatedProviders: 'ഓതന്റിക്കേറ്റ് ചെയ്ത പ്രൊവൈഡർമാരില്ല.',
    addProvider: 'പ്രൊവൈഡർ ചേർക്കുക…'
  },
  rightSidebar: {
    unreadableTitle: 'വായിക്കാൻ കഴിയില്ല',
    emptyTitle: 'ശൂന്യം',
    emptyBody: 'ഈ ഫോൾഡർ ശൂന്യമാണ്.',
    treeErrorTitle: 'ട്രീ പിശക്',
    treeErrorBody: 'ഈ ഫോൾഡർ റെൻഡർ ചെയ്യുമ്പോൾ ഫയൽ ട്രീയിൽ പിശക് സംഭവിച്ചു.',
    tryAgain: 'വീണ്ടും ശ്രമിക്കുക',
    loadingTree: 'ഫയൽ ട്രീ ലോഡ് ചെയ്യുന്നു',
    loadingFiles: 'ഫയലുകൾ ലോഡ് ചെയ്യുന്നു',
    terminalHide: 'ടെർമിനൽ മറയ്ക്കുക',
    terminalsAria: 'ടെർമിനലുകൾ',
    terminalNew: 'പുതിയ ടെർമിനൽ',
    terminalCloseOthers: 'മറ്റുള്ളവ അടയ്ക്കുക',
    terminalCloseAll: 'എല്ലാം അടയ്ക്കുക',
    addToChat: 'ചാറ്റിലേക്ക് ചേർക്കുക',
    aria: 'വല്യ സൈഡ്ബാർ',
    panelsAria: 'വല്യ സൈഡ്ബാർ പാനലുകൾ',
    files: 'ഫൈൽ സിസ്റ്റം',
    terminal: 'ടർമിനൽ',
    noFolderSelected: 'ഫോൾഡർ തിരഞ്ഞെടുത്തിട്ടില്ല',
    changeCwdTitle: 'പ്രവർത്തന ഡയറക്ടറി മാറ്റുക',
    remotePickerTitle: 'വിദൂര ഫോൾഡർ തിരഞ്ഞെടുക്കുക',
    remotePickerDescription: 'ബന്ധിപ്പിച്ച ബാക്കെൻഡിലെ ഫോൾഡറുകൾ കാണുക.',
    remotePickerSelect: 'ഫോൾഡർ തിരഞ്ഞെടുക്കുക',
    folderTip: cwd => `${cwd} — ഫോൾഡർ മാറ്റാൻ ക്ലിക്ക് ചെയ്യുക`,
    openFolder: 'ഫോൾഡർ തുറക്കുക',
    refreshTree: 'ട്രീ പുതുക്കുക',
    collapseAll: 'എല്ലാ ഫോൾഡറുകളും ചുരുക്കുക',
    previewUnavailable: 'പ്രിവ്യൂ ലഭ്യമല്ല',
    couldNotPreview: path => `${path} പ്രിവ്യൂ ചെയ്യാനായില്ല`,
    noProjectTitle: 'പ്രോജക്റ്റില്ല',
    noProjectBody: 'ഫയലുകൾ കാണാനും മാറ്റങ്ങൾ അവലോകനം ചെയ്യാനും ഒരു പ്രോജക്റ്റ് തുറക്കുക.',
    noProjectOpen: 'പ്രോജക്റ്റൊന്നും തുറന്നിട്ടില്ല',
    noDiffs: 'വ്യത്യാസങ്ങളില്ല',
    unreadableBody: error => `ഈ ഫോൾഡർ വായിക്കാനായില്ല (${error}).`
  },
  preview: {
    tab: 'പ്രിവ്യൂ',
    closeOthers: 'മറ്റുള്ളവ അടയ്ക്കുക',
    closeToRight: 'വലതുവശത്തുള്ളവ അടയ്ക്കുക',
    closeAll: 'എല്ലാം അടയ്ക്കുക',
    closePane: 'പ്രിവ്യൂ പാനൽ അടയ്ക്കുക',
    loading: 'പ്രിവ്യൂ ലോഡ് ചെയ്യുന്നു',
    unavailable: 'പ്രിവ്യൂ ലഭ്യമല്ല',
    opening: 'തുറക്കുന്നു...',
    hide: 'മറയ്ക്കുക',
    openPreview: 'പ്രിവ്യൂ തുറക്കുക',
    openInBrowser: 'ബ്രൗസറിൽ തുറക്കുക',
    linkHint: 'പ്രിവ്യൂ പാനലിനായി ⌘/Ctrl-click ചെയ്യുക',
    sourceLineTitle: 'തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക · നീട്ടാൻ shift-click ചെയ്യുക · കമ്പോസറിലേക്ക് വലിച്ചിടുക',
    source: 'ഉറവിടം',
    renderedPreview: 'പ്രിവ്യൂ',
    diff: 'വ്യത്യാസം',
    unknownSize: 'അജ്ഞാത വലിപ്പം',
    binaryTitle: 'ഇത് ബൈനറി ഫയൽ പോലെ തോന്നുന്നു',
    largeTitle: 'ഈ ഫയൽ വലുതാണ്',
    previewAnyway: 'എങ്കിലും പ്രിവ്യൂ ചെയ്യുക',
    truncated: 'ആദ്യ 512 KB കാണിക്കുന്നു.',
    noInlineTitle: 'ഇൻലൈൻ പ്രിവ്യൂ ഇല്ല',
    edit: 'തിരുത്തുക',
    editing: 'തിരുത്തുന്നു',
    unsavedChanges: 'സംരക്ഷിക്കാത്ത മാറ്റങ്ങൾ',
    diskChangedTitle: 'ഡിസ്കിൽ ഫയൽ മാറി',
    closeTab: label => `${label} അടയ്ക്കുക`,
    binaryBody: label => `${label} പ്രിവ്യൂ ചെയ്യുമ്പോൾ വായിക്കാനാകാത്ത ടെക്സ്റ്റ് കണ്ടേക്കാം.`,
    largeBody: (label, size) => `${label} എന്നത് ${size} ആണ്. OpenAmer ആദ്യത്തെ 512 കെബി മാത്രം കാണിക്കും.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ഇപ്പോഴും സന്ദർഭമായി അറ്റാച്ച് ചെയ്യാം.`,
    saveFailed: message => `സംരക്ഷിക്കാനായില്ല: ${message}`,
    diskChangedBody:
      'നിങ്ങൾ തുറന്നതിനുശേഷം ഈ ഫയൽ മാറിയിട്ടുണ്ട്. നിങ്ങളുടെ പതിപ്പ് ഉപയോഗിച്ച് തിരുത്തിയെഴുതണോ, അതോ നിങ്ങളുടെ മാറ്റങ്ങൾ ഉപേക്ഷിച്ച് വീണ്ടും ലോഡ് ചെയ്യണോ?',
    overwrite: 'തിരുത്തിയെഴുതുക',
    discardReload: 'ഉപേക്ഷിച്ച് വീണ്ടും ലോഡ് ചെയ്യുക',
    console: {
      deselect: 'ഇനത്തിന്റെ തിരഞ്ഞെടുപ്പ് നീക്കുക',
      select: 'ഇനം തിരഞ്ഞെടുക്കുക',
      copyFailed: 'കൺസോൾ ഔട്ട്പുട്ട് പകർത്താനായില്ല',
      copyEntry: 'ഈ ഇനം പകർത്തുക',
      sendEntry: 'ഈ ഇനം ചാറ്റിലേക്ക് അയയ്ക്കുക',
      messages: count => `${count} കൺസോൾ സന്ദേശങ്ങൾ`,
      resize: 'പ്രിവ്യൂ കൺസോളിന്റെ വലുപ്പം മാറ്റുക',
      title: 'പ്രിവ്യൂ കൺസോൾ',
      selected: count => `${count} തിരഞ്ഞെടുത്തു`,
      sendToChat: 'ചാറ്റിലേക്ക് അയയ്ക്കുക',
      copySelected: 'തിരഞ്ഞെടുത്തത് ക്ലിപ്പ്ബോർഡിലേക്ക് പകർത്തുക',
      copyAll: 'എല്ലാം ക്ലിപ്പ്ബോർഡിലേക്ക് പകർത്തുക',
      copy: 'പകർത്തുക',
      clear: 'മായ്ക്കുക',
      empty: 'കൺസോൾ സന്ദേശങ്ങളൊന്നും ഇതുവരെ ഇല്ല.',
      promptHeader: 'പ്രിവ്യൂ കൺസോൾ:',
      sentTitle: 'ചാറ്റിലേക്ക് അയച്ചു',
      sentMessage: count => `${count} ലോഗ് എൻട്രി${count === 1 ? 'y' : 'ies'} സന്ദേശരചനാഭാഗത്ത് ചേർത്തു`
    },
    web: {
      appFailedToBoot: 'ആപ്പിന്റെ പ്രിവ്യൂ ആരംഭിക്കാനായില്ല',
      serverNotFound: 'സെർവർ കണ്ടെത്തിയില്ല',
      failedToLoad: 'പ്രിവ്യൂ ലോഡ് ചെയ്യാനായില്ല',
      tryAgain: 'വീണ്ടും ശ്രമിക്കുക',
      restarting: 'OpenAmer പുനരാരംഭിക്കുന്നു...',
      askRestart: 'സെർവർ പുനരാരംഭിക്കാൻ OpenAmer-നോട് ആവശ്യപ്പെടുക',
      lookingRestart: taskId => `പുനരാരംഭിക്കാൻ OpenAmer ഒരു പ്രിവ്യൂ സെർവർ തിരയുന്നു (${taskId})`,
      restartingTitle: 'പ്രിവ്യൂ സെർവർ പുനരാരംഭിക്കുന്നു',
      restartingMessage: 'OpenAmer പശ്ചാത്തലത്തിൽ പ്രവർത്തിക്കുന്നു. പുരോഗതി അറിയാൻ പ്രിവ്യൂ കൺസോൾ നോക്കുക.',
      startRestartFailed: message => `സെർവർ പുനരാരംഭിക്കൽ തുടങ്ങാനായില്ല: ${message}`,
      restartFailed: 'സെർവർ പുനരാരംഭിക്കാനായില്ല',
      hideConsole: 'പ്രിവ്യൂ കൺസോൾ മറയ്ക്കുക',
      showConsole: 'പ്രിവ്യൂ കൺസോൾ കാണിക്കുക',
      hideDevTools: 'പ്രിവ്യൂ വികസന ഉപകരണങ്ങൾ മറയ്ക്കുക',
      openDevTools: 'പ്രിവ്യൂ വികസന ഉപകരണങ്ങൾ തുറക്കുക',
      finishedRestarting: message => `OpenAmer പ്രിവ്യൂ സെർവർ പുനരാരംഭിച്ചു${message ? `: ${message}` : ''}`,
      failedRestarting: message => `സെർവർ പുനരാരംഭിക്കാനായില്ല: ${message}`,
      unknownError: 'അജ്ഞാത പിശക്',
      restartedTitle: 'പ്രിവ്യൂ സെർവർ പുനരാരംഭിച്ചു',
      reloadingNow: 'പ്രിവ്യൂ ഇപ്പോൾ വീണ്ടും ലോഡ് ചെയ്യുന്നു.',
      restartFailedTitle: 'പ്രിവ്യൂ പുനരാരംഭിക്കാനായില്ല',
      restartFailedMessage: 'OpenAmer-ന് സെർവർ പുനരാരംഭിക്കാനായില്ല.',
      stillWorking:
        'OpenAmer ഇപ്പോഴും പ്രവർത്തിക്കുന്നു, പക്ഷേ പുനരാരംഭിച്ചതിന്റെ ഫലം ഇതുവരെ ലഭിച്ചിട്ടില്ല. സെർവർ കമാൻഡ് മുൻനിരയിൽ പ്രവർത്തിക്കുകയാകാം.',
      workspaceReloading: 'പ്രവർത്തനസ്ഥലം മാറി, പ്രിവ്യൂ വീണ്ടും ലോഡ് ചെയ്യുന്നു',
      fileChanged: url => `ഫയൽ മാറി, പ്രിവ്യൂ റീലോഡ് ചെയ്യുന്നു: ${url}`,
      filesChanged: (count, url) => `${count} ഫയൽ മാറ്റങ്ങൾ, പ്രിവ്യൂ വീണ്ടും ലോഡ് ചെയ്യുന്നു: ${url}`,
      watchFailed: message => `പ്രിവ്യൂ ഫയൽ നിരീക്ഷിക്കാൻ കഴിഞ്ഞില്ല: ${message}`,
      moduleMimeDescription:
        'മോഡ്യൂൾ സ്ക്രിപ്റ്റുകൾ തെറ്റായ MIME ടൈപ്പിലാണ് നൽകുന്നത്. സാധാരണയായി ഒരു സ്റ്റാറ്റിക് ഫയൽ സെർവർ പ്രോജക്റ്റ് ഡെവ് സെർവറിന് പകരം Vite/React ആപ്പ് നൽകുന്നു എന്നാണ് ഇതിനർത്ഥം.',
      loadFailedConsole: (code, message) => `ലോഡ് പരാജയപ്പെട്ടു${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'പ്രിവ്യൂ പേജ് ലഭ്യമായില്ല.',
      openTarget: url => `Open ${url} തുറക്കുക`,
      fallbackTitle: 'പ്രിവ്യൂ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `സോഫ്റ്റ്‌വെയർ റെൻഡറിംഗ് സജീവമാണ് — റിമോട്ട് ഡിസ്‌പ്ലേ കണ്ടെത്തി (${reason}). ഫ്ലിക്കറിംഗ് ഒഴിവാക്കാൻ GPU ആക്സിലറേഷൻ പ്രവർത്തനരഹിതമാക്കി.`
  },
  starmap: {
    title: 'മെമ്മറി ഗ്രാഫ്',
    subtitle: (nodes, clusters) => `${nodes} നൈപുണ്യങ്ങൾ ${clusters} വിഭാഗങ്ങളിലായി`,
    close: 'മെമ്മറി ഗ്രാഫ് അടയ്ക്കുക',
    refresh: 'പുതുക്കുക',
    memory: 'മെമ്മറി',
    filterAll: 'എല്ലാം',
    filterUsed: 'ഉപയോഗിച്ചത്',
    filterLearned: 'പഠിച്ചത്',
    viewGraph: 'ഗ്രാഫ്',
    loadFailed: 'മെമ്മറി ഗ്രാഫ് ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല',
    loading: 'ലോഡ് ചെയ്യുന്നു…',
    emptyTitle: 'ഇതുവരെ ഒന്നും പഠിച്ചിട്ടില്ല',
    emptyDesc: 'OpenAmer നിങ്ങളുടെ ജോലിക്കായി സ്കിലുകളും മെമ്മറികളും നിർമ്മിക്കുമ്പോൾ, അവ ഇവിടെ പ്രത്യക്ഷപ്പെടും.',
    share: 'മാപ്പ് പങ്കിടുക',
    shareHint:
      'ഈ മാപ്പ് പങ്കിടാൻ കോഡ് പകർത്തുക, അല്ലെങ്കിൽ ലോഡ് ചെയ്യാൻ ഒന്ന് പേസ്റ്റ് ചെയ്യുക. ഇതിൽ ലേഔട്ട് മാത്രമേ ഉള്ളൂ; നിങ്ങളുടെ മെമ്മറി അല്ലെങ്കിൽ സ്കിൽ ടെക്സ്റ്റ് അല്ല.',
    shareTitle: 'മാപ്പ് ഇറക്കുമതി / കയറ്റുമതി',
    sharePlaceholder: 'ഒരു മാപ്പ് കോഡ് പേസ്റ്റ് ചെയ്യുക…',
    copy: 'മാപ്പ് കോഡ് പകർത്തുക',
    copied: 'പകർത്തി!',
    importMap: 'മാപ്പ് ഇറക്കുമതി ചെയ്യുക',
    importBtn: 'ലോഡ് ചെയ്യുക',
    importEmpty: 'ലോഡ് ചെയ്യാൻ ഒരു മാപ്പ് കോഡ് പേസ്റ്റ് ചെയ്യുക.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ഉള്ള മാപ്പ് ലോഡ് ചെയ്തു.`,
    importedBadge: 'ഇറക്കുമതി ചെയ്ത മാപ്പ്',
    resetToMine: 'എന്റെ മാപ്പിലേക്ക് തിരികെ'
  },
  agents: {
    close: 'ഏജന്റുകൾ അടയ്ക്കുക',
    title: 'സ്പോൺ ട്രീ',
    subtitle: 'നിലവിലെ ടേ bikes',
    emptyTitle: 'തത്സമയ ഉപഏജന്റുകൾ ഇല്ല',
    emptyDesc: 'ഒരു ടേ bikes ഏജന്റുകൾ പുരോഗതി ഇവിടെ സ്ട്രീം ചെയ്യുന്നു.',
    running: 'പ്രവർത്തിക്കുന്നു',
    failed: 'പരാജയപ്പെട്ടു',
    done: 'ചെയ്തു',
    streaming: 'സ്ട്രീമിംഗ്',
    files: 'ഫൈലുകൾ',
    moreFiles: count => `+${count} ഫയലുകൾ കൂടി`,
    delegation: index => `ചുമതല കൈമാറ്റം ${index}`,
    workers: count => `${count} പ്രവർത്തകർ`,
    workersActive: count => `${count} സജീവം`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} സജീവം`,
    failedCount: count => `${count} പരാജയപ്പെട്ടു`,
    toolsCount: count => `${count} ഉപകരണങ്ങൾ`,
    filesCount: count => `${count} ഫയലുകൾ`,
    updatedAgo: age => `പുതുക്കിയത് ${age}`,
    ageNow: 'ഇപ്പോൾ',
    ageSeconds: seconds => `${seconds} സെക്കൻഡ് മുമ്പ്`,
    ageMinutes: minutes => `${minutes} മിനിറ്റ് മുമ്പ്`,
    ageHours: hours => `${hours} മണിക്കൂർ മുമ്പ്`,
    ageDays: days => `${days} ദിവസം മുമ്പ്`,
    durationSeconds: seconds => `${seconds} സെക്കൻഡ്`,
    durationMinutes: (minutes, seconds) => `${minutes} മിനിറ്റ് ${seconds} സെക്കൻഡ്`,
    tokens: value => `${value} ടോക്കണുകൾ`
  },
  webhooks: {
    search: 'വെബ് ഹുക്കുകൾ തിരയുക...',
    loading: 'വെബ് ഹുക്കുകൾ ലോഡ് ചെയ്യുന്നു...',
    loadFailed: 'വെബ് ഹുക്കുകൾ ലോഡ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു',
    subscriptions: (count: number) => `സബ്സ്ക്രിപ്ഷനുകൾ (${count})`,
    hint: 'റിസീവർ പ്രവർത്തിച്ചു തുടങ്ങുമ്പോൾ സബ്സ്ക്രിപ്ഷൻ മാറ്റങ്ങൾ ഹോട്ട്-റീലോഡ് ചെയ്യും. ഡിസേബിൾ ചെയ്ത സബ്സ്ക്രിപ്ഷനുകൾ ഇൻകമിംഗ് ഇവന്റുകളെ നിരസിക്കും.',
    empty: 'വെബ് ഹുക്ക് സബ്സ്ക്രിപ്ഷനുകൾ ഒന്നും തന്നെ ഇല്ല.',
    disabledTitle: 'വെബ് ഹുക്ക് റിസീവർ ഡിസേബിൾ ചെയ്തു',
    disabledBody:
      'വെബ് ഹുക്കുകൾ അവയുടെ സ്വന്തം ഗേറ്റ്‌വേ പ്ലാറ്റ്‌ഫോമാണ്. ഇൻകമിംഗ് HTTP ഇവന്റുകൾ സ്വീകരിക്കുന്നതിന് അവ ഇവിടെ പ്രവർത്തനക്ഷമമാക്കുക; സബ്സ്ക്രിപ്ഷൻ ടെലിഗ്രാം, ഡിസ്‌കോർഡ്, സ്ലാക്ക് അല്ലെങ്കിൽ മറ്റൊരു ചാനലിലേക്ക് ഡെലിവർ ചെയ്യുമ്പോഴാണ് ചാറ്റ് ചാനലുകൾ ആവശ്യമായി വരുന്നത്.',
    enable: 'വെബ് ഹുക്കുകൾ പ്രവർത്തനക്ഷമമാക്കുക',
    enabling: 'പ്രവർത്തനക്ഷമമാക്കുന്നു...',
    enabled: (name: string) => `പ്രവർത്തനക്ഷമമാക്കി: "${name}"`,
    disabled: (name: string) => `പ്രവർത്തനരഹിതമാക്കി: "${name}"`,
    enableRow: 'പ്രവർത്തനക്ഷമമാക്കുക',
    disableRow: 'നിർത്തുക',
    delete: 'വിളിച്ചു കളയുക',
    deleting: 'വിളിച്ചു കളയുന്നു...',
    deleted: 'വെബ്ഹൂക്ക് ഇല്ലാതാക്കി',
    deleteTitle: 'വെബ്ഹൂക്ക് ഇല്ലാതാക്കുക',
    deleteDescPrefix: 'ഇത് ശാശ്വതമായി നീക്കം ചെയ്യും',
    deleteDescSuffix: '. ഇത് പിന്നീട് തിരികെ കൊണ്ടുവരാൻ കഴിയില്ല.',
    deleteFailed: (name: string) => `"${name}" ഒഴിവാക്കുന്നതിൽ പരാജയപ്പെട്ടു`,
    toggleFailed: (name: string) => `"${name}" പുതുക്കുന്നതിൽ പരാജയപ്പെട്ടു`,
    newSubscription: 'പുതിയ സബ്സ്ക്രിപ്ഷൻ',
    restarting: 'ഗേറ്റ്വേ പുനഃപ്രവർത്തിപ്പിക്കുന്നു...',
    restartNeeded:
      'വെബ്ഹൂക്കുകൾ പ്രവർത്തനസജ്ജമാണ്, പക്ഷേ റിസീവർ ഓൺലൈനാകുന്നതിന് മുമ്പ് ഗേറ്റ്വേ പുനഃപ്രവർത്തിപ്പിക്കേordsതുണ്ട്.',
    restartGateway: 'ഗേറ്റ്വേ പുനഃപ്രവർത്തിപ്പിക്കുക',
    restartingGateway: 'പുനഃപ്രവർത്തിപ്പിക്കുന്നു...',
    restartFailed: (detail: string) => `ഗേറ്റ്‌വേ റീസ്റ്റാർട്ട് പരാജയപ്പെട്ടു${detail}`,
    enabledRestarting: 'വെബ്ഹൂക്കുകൾ പ്രവർത്തനസജ്ജം; ഗേറ്റ്വേ പുനഃപ്രവർത്തിപ്പിക്കുന്നു...',
    all: '(എല്ലാം)',
    deliverOnly: 'മാത്രം കൈമാറുക',
    createdTitle: 'സബ്സ്ക്രിപ്ഷൻ സൃഷ്ടിച്ചു',
    createdSecretHint: 'രഹസ്യം ഇപ്പോൾ പകർത്തുക — അത് ഒരു തവണ മാത്രമേ കാണിക്കൂ.',
    webhookUrl: 'വെബ്ഹൂക്ക് URL',
    secretOnce: 'രഹസ്യം (ഒരു തവണ കാണിക്കുന്നു)',
    done: 'പൂർത്തിയായി',
    fieldName: 'പേര്',
    fieldNamePlaceholder: 'ഉദാ. github-push',
    fieldDescription: 'വിവരണം',
    fieldDescriptionPlaceholder: 'ഈ വെബ്ഹുක් എന്ത് ചെയ്യുന്നു (ഐച്ഛികം)',
    fieldEvents: 'ഇവന്റുകൾ',
    fieldEventsPlaceholder: 'കോമയാൽ വേർതിരിച്ചത്, എല്ലാം വേണ്ടെങ്കിൽ ഒഴിവാക്കുക',
    fieldSkills: 'നൈപുണ്യങ്ങൾ',
    fieldSkillsPlaceholder: 'കോമയാൽ വേർതിരിച്ച നൈപുണ്യ നാമങ്ങൾ (ഐച്ഛികം)',
    fieldDeliver: 'എത്തിക്കേണ്ടത്',
    fieldDeliverOnly: 'പേലോഡ് മാത്രം എത്തിക്കുക',
    fieldPrompt: 'പ്രോംപ്റ്റ്',
    fieldPromptPlaceholder: 'ഈ വെബ്ഹുක් പ്രവർത്തിക്കുമ്പോൾ ഏജന്റിനുള്ള നിർദ്ദേശങ്ങൾ (ഐച്ഛികം)',
    nameRequired: 'പേര് ആവശ്യമാണ്',
    create: 'സൃഷ്ടിക്കുക',
    creating: 'സൃഷ്ടിക്കുന്നു...',
    created: 'സൃഷ്ടിച്ചു',
    createFailed: (detail: string) => `സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു: ${detail}`,
    copy: 'പകർത്തുക',
    deliverOptions: {
      log: 'ലോഗ്',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ഇമെയിൽ',
      github_comment: 'GitHub അഭിപ്രായം'
    }
  },
  updates: {
    stages: {
      idle: 'തയ്യാറെടുക്കുന്നു…',
      prepare: 'തയ്യാറെടുക്കുന്നു…',
      fetch: 'ഡൗൺലോഡ് ചെയ്യുന്നു…',
      pull: 'ഏതാണ്ട് പൂർത്തിയായി…',
      pydeps: 'പൂർത്തിയാക്കുന്നു…',
      update: 'OpenAmer അപ്‌ഡേറ്റ് ചെയ്യുന്നു…',
      rebuild: 'ഡെസ്ക്ടോപ്പ് ആപ്പ് പുനർനിർമ്മിക്കുന്നു…',
      restart: 'OpenAmer പുനരാരംഭിക്കുന്നു…',
      done: 'അപ്‌ഡേറ്റ് പൂർത്തിയായി',
      manual: 'നിങ്ങളുടെ ടെർമിനലിൽ നിന്ന് അപ്‌ഡേറ്റ് ചെയ്യുക',
      guiSkew: 'ഡെസ്ക്ടോപ്പ് ആപ്പ് അപ്‌ഡേറ്റ് ചെയ്യുക',
      error: 'അപ്‌ഡേറ്റ് താൽക്കാലികമായി നിർത്തി'
    },
    checking: 'അപ്‌ഡേറ്റുകൾക്കായി തിരയുന്നു…',
    checkFailedTitle: 'അപ്ഡേറ്റുകൾ പരിശോധിക്കാൻ കഴിഞ്ഞില്ല',
    tryAgain: 'വീണ്ടും ശ്രമിക്കുക',
    notAvailableTitle: 'അപ്ഡേറ്റ് ലഭ്യമല്ല',
    unsupportedMessage: 'OpenAmer ഈ പേഴ്സ്യൻ ആപ്പിനുള്ളിൽ നിന്ന് സ്വയം അപ്ഡേറ്റ് ചെയ്യാൻ കഴിയില്ല.',
    connectionRetry: 'നിങ്ങളുടെ കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.',
    latestBody: 'നിങ്ങൾ ഏറ്റവും പുതിയ പേഴ്സ്യൻ ഉപയോഗിക്കുന്നു.',
    latestBodyBackend: 'ബാക്കെൻഡ് ഏറ്റവും പുതിയ പേഴ്സ്യൻ പ്രവർത്തിപ്പിക്കുന്നു.',
    allSetTitle: 'എല്ലാം തയ്യാറാണ്',
    availableTitle: 'പുതിയ അപ്ഡേറ്റ് ലഭ്യമാണ്',
    availableBody: 'OpenAmer ന്റെ പുതിയ പേഴ്സ്യൻ ഇൻസ്റ്റാൾ ചെയ്യാൻ തയ്യാറാണ്.',
    availableTitleBackend: 'ബാക്കെൻഡ് അപ്ഡേറ്റ് ലഭ്യമാണ്',
    availableBodyBackend: 'ബന്ധിപ്പിച്ചിരിക്കുന്ന OpenAmer ബാക്കെൻഡിന്റെ പുതിയ പേഴ്സ്യൻ ഇൻസ്റ്റാൾ ചെയ്യാൻ തയ്യാറാണ്.',
    availableBodyNoChangelog: 'പുതിയ പേഴ്സ്യൻ തയ്യാറാണ്. ഈ ഇൻസ്റ്റാൾ തരത്തിന് റിലീസ് കുറിപ്പുകൾ ലഭ്യമല്ല.',
    updateNow: 'ഇപ്പോൾ അപ്ഡേറ്റ് ചെയ്യുക',
    maybeLater: 'പിന്നീട്',
    moreChanges: count => `+ ${count} കൂടുതൽ മാറ്റം${count === 1 ? '' : 's'} ഉൾപ്പെടുത്തിയിട്ടുണ്ട്.`,
    manualTitle: 'നിങ്ങളുടെ ടർമിനലിൽ നിന്ന് അപ്ഡേറ്റ് ചെയ്യുക',
    manualBody:
      'നിങ്ങൾ OpenAmer കമാൻഡ് ലൈനിൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്തതിനാൽ അപ്ഡേറ്റുകൾ അവിടെയും പ്രവർത്തിക്കും. ഇത് നിങ്ങളുടെ ടർമിനലിൽ പേസ്റ്റ് ചെയ്യുക:',
    manualPickedUp: 'OpenAmer അടുത്ത തവണ നിങ്ങൾ അത് തുറക്കുമ്പോൾ പുതിയ പേഴ്സ്യൻ ഉപയോഗിക്കും.',
    guiSkewTitle: 'ഡെസ്ക്‌ടോപ്പ് ആപ്പ് അപ്ഡേറ്റ് ചെയ്യുക',
    guiSkewBody:
      'ബാക്കെൻഡ് അപ്ഡേറ്റ് ചെയ്തു, പക്ഷേ ഈ ഡെസ്ക്‌ടോപ്പ് ആപ്പ് പാക്കേജ് മാറ്റിയിട്ടില്ല. പൊരുത്തപ്പെടാൻ OpenAmer ഡെസ്ക്‌ടോപ്പ് ആപ്പ് (നിങ്ങളുടെ AppImage / .deb / .rpm) അപ്ഡേറ്റ് ചെയ്യുക അല്ലെങ്കിൽ വീണ്ടും ഇൻസ്റ്റാൾ ചെയ്യുക.',
    copy: 'പകർത്തുക',
    copied: 'പകർത്തി',
    done: 'പൂർത്തിയായി',
    applyingBody:
      'OpenAmer അപ്ഡേറ്റർ അതിന്റെ സ്വന്തം വിൻഡോയിൽ പ്രവർത്തിക്കുകയും അപ്ഡേറ്റ് പൂർത്തിയാകുമ്പോൾ OpenAmer സ്വയമേ വീണ്ടും തുറക്കുകയും ചെയ്യും. അപ്ഡേറ്റ് നടക്കുമ്പോൾ OpenAmer നിങ്ങൾ സ്വയം വീണ്ടും തുറക്കരുത്.',
    applyingBodyBackend:
      'ദൂര backend അപ്ഡേറ്റ് പ്രയോഗിക്കുകയും പുനഃപ്രാരംഭിക്കുകയും ചെയ്യും. backend തിരിച്ചെത്തുമ്പോൾ OpenAmer സ്വയമേ വീണ്ടും ബന്ധിക്കും.',
    applyingClose:
      'അപ്ഡേറ്റ് നടക്കുമ്പോൾ ഈ വിൻഡോ അടയ്ക്കപ്പെടുകയും പിന്നീട് OpenAmer സ്വയമേ വീണ്ടും തുറക്കുകയും ചെയ്യും.',
    errorTitle: 'അപ്ഡേറ്റ് പൂർത്തിയായില്ല',
    errorBody: 'വിഷമിക്കേണ്ട — ഒന്നും നഷ്ടപ്പെട്ടിട്ടില്ല. നിങ്ങൾക്ക് ഇപ്പോൾ വീണ്ടും ശ്രമിക്കാം.',
    notNow: 'ഇപ്പോൾ വേണ്ട',
    applyStatus: {
      preparing: 'backend അപ്ഡേറ്റ് ചെയ്യുന്നു…',
      pulling: 'backend അപ്ഡേറ്റ് ചെയ്യുന്നു…',
      restarting: 'അപ്ഡേറ്റ് ലോഡ് ചെയ്യാൻ backend പുനഃപ്രാരംഭിക്കുന്നു…',
      notAvailable: 'ഈ backend-യ്ക്ക് അപ്ഡേറ്റ് ലഭ്യമല്ല.',
      failed: 'backend അപ്ഡേറ്റ് പരാജയപ്പെട്ടു.',
      noReturn: 'backend വീണ്ടും ഓൺലൈനിൽ വന്നില്ല. അപ്ഡേറ്റ് പൂർണ്ണമായിട്ടില്ല — backend ഹോസ്റ്റ് പരിശോധിക്കുക.'
    },
    appErrors: {
      updateLocked:
        'അപ്ഡേറ്റ് നിർത്തി: OpenAmer-യുടെ മറ്റൊരു വിൻഡോയോ openamer പ്രവർത്തിക്കുന്ന ടർമിനലോ ഈ സ്ഥാപനം തുറന്നുപിടിച്ചിരിക്കുന്നു. അത് അടച്ച് വീണ്ടും ശ്രമിക്കുക.',
      updateFailed:
        'അപ്ഡേറ്റ് പൂർത്തിയായില്ല. വിഷമിക്കേണ്ട — ഒന്നും നഷ്ടപ്പെട്ടിട്ടില്ല. നിങ്ങൾക്ക് ഇപ്പോൾ വീണ്ടും ശ്രമിക്കാം.'
    }
  },
  install: {
    stageStates: {
      pending: 'ബാക്കിയുള്ള',
      running: 'സ്ഥാപിക്കുന്നു',
      succeeded: 'പൂർത്തിയായി',
      skipped: 'തള്ളിക്കളഞ്ഞു',
      failed: 'പരാജയപ്പെട്ടു'
    },
    oneTimeTitle: 'OpenAmer-ന് ഒരു തവണ ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതുണ്ട്',
    unsupportedDesc: platform =>
      `${platform}-ൽ ഓട്ടോമേറ്റഡ് ഫസ്റ്റ്-ലോഞ്ച് ഇൻസ്റ്റാൾ ലഭ്യമല്ല. ടെർമിനൽ തുറന്ന് താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക, തുടർന്ന് ഈ ആപ്പ് വീണ്ടും ലോഞ്ച് ചെയ്യുക. തുടർന്നുള്ള ലോഞ്ചുകളിൽ ഈ ഘട്ടം ഒഴിവാക്കപ്പെടും.`,
    installCommand: 'ഇൻസ്റ്റാൾ കമാൻഡ്',
    copyCommand: 'കമാൻഡ് കോപ്പി ചെയ്യുക',
    viewDocs: 'ഇൻസ്റ്റാൾ ഡോക്യുമെന്റുകൾ കാണുക',
    installTo: 'ഇൻസ്റ്റാൾ ചെയ്യപ്പെടുന്നത്',
    retryAfterRun: 'ഞാൻ ഇത് പ്രവർത്തിപ്പിച്ചു -- വീണ്ടും ശ്രമിക്കുക',
    setupChoiceTitle: 'OpenAmer ഡെസ്ക്ടോപ്പ് സജ്ജമാക്കുക',
    setupChoiceDesc:
      'നിങ്ങൾ നിലവിൽ ഉപയോഗിക്കുന്ന OpenAmer ഗേറ്റ്‌വേയുമായി ഈ ആപ്പിനെ ബന്ധിപ്പിക്കുക, അല്ലെങ്കിൽ ഈ കമ്പ്യൂട്ടറിൽ OpenAmer ലോക്കലായി ഇൻസ്റ്റാൾ ചെയ്യുക.',
    connectExistingTitle: 'നിലവിലുള്ള OpenAmer-മായി ബന്ധിപ്പിക്കുക',
    connectExistingShort: 'നിലവിലുള്ളത് ബന്ധിപ്പിക്കുക',
    connectExistingDesc:
      'സെഷൻ ടോക്കൺ അല്ലെങ്കിൽ ബ്രൗസർ സൈൻ-ഇൻ ഉപയോഗിച്ച് ഒരു റിമോട്ട് ബാക്കെൻഡ് ഉപയോഗിക്കുക. ലോക്കൽ ഇൻസ്റ്റാളേഷൻ ആരംഭിക്കില്ല.',
    installLocalTitle: 'OpenAmer ലോക്കലായി ഇൻസ്റ്റാൾ ചെയ്യുക',
    installLocalDesc:
      'OpenAmer ഡൗൺലോഡ് ചെയ്യുക, അതിന്റെ പൈത്തൺ എൻവയോൺമെന്റ് സൃഷ്ടിക്കുക, ഈ കമ്പ്യൂട്ടറിൽ ബാക്കെൻഡ് പ്രവർത്തിപ്പിക്കുക.',
    localStartUnavailable:
      'ലോക്കൽ ഇൻസ്റ്റാളേഷൻ ആരംഭിക്കാൻ കഴിഞ്ഞില്ല. OpenAmer ഡെസ്ക്ടോപ്പ് പുനരാരംഭിച്ച് വീണ്ടും ശ്രമിക്കുക.',
    remoteSetupTitle: 'നിലവിലുള്ള OpenAmer-മായി ബന്ധിപ്പിക്കുക',
    remoteSetupDesc:
      'നിങ്ങളുടെ ഗേറ്റ്‌വേ URL നൽകുക. ടോക്കണോ ബ്രൗസർ സൈൻ-ഇന്നോ ആവശ്യമുണ്ടോ എന്ന് OpenAmer ഡെസ്ക്ടോപ്പ് കണ്ടെത്തും.',
    remoteUrlTitle: 'ഗേറ്റ്‌വേ URL',
    remoteUrlDesc: 'OpenAmer ഗേറ്റ്‌വേയുടെ ബേസ് URL ഉപയോഗിക്കുക, റിമോട്ട് ആണെങ്കിൽ https:// ഉൾപ്പെടുത്തുക.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ഗേറ്റ്വേ പ്രമాణീകരണം കണ്ടെത്തുന്നു...',
    probeError: 'അ Memory OpenAmer ഗേറ്റ്വേ Memory Memory',
    identityProvider: 'നിങ്ങളുടെ Memory Memory Memory',
    authTitle: 'Memory Memory',
    authNeedsOauth: provider => `ഈ ഗേറ്റ്‌വേ പരിശോധിക്കുന്നതിന് മുൻപ് ${provider} ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.`,
    authSignedIn: 'Memory Memory Memory Memory Memory',
    connected: 'Memory Memory',
    signIn: 'Memory Memory',
    signInWith: provider => `${provider} ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക`,
    enterUrlFirst: 'Memory Memory Memory URL Memory Memory',
    signInIncomplete: 'Memory Memory Memory Memory Memory Memory Memory Memory Memory',
    tokenTitle: 'Memory Memory Memory',
    tokenDesc: 'Memory Memory Memory Memory Memory Memory .env Memory Memory Memory',
    pasteSessionToken: 'Memory Memory Memory Memory',
    incompleteSignInTest: 'Memory Memory Memory OAuth Memory Memory Memory Memory',
    incompleteTokenTest: 'Memory Memory Memory Memory Memory Memory Memory Memory',
    testConnection: 'Memory Memory Memory',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-മായി ബന്ധിപ്പിച്ചു.`,
    applyRemote: 'Memory Memory Memory Memory',
    backToSetup: 'Memory Memory',
    failedTitle: 'Memory Memory Memory',
    settingUpTitle: 'OpenAmer Agent Memory Memory',
    finishingTitle: 'Memory Memory',
    failedDesc:
      'ഇൻസ്റ്റാളേഷൻ ഘട്ടങ്ങളിലൊന്ന് പരാജയപ്പെട്ടു. വിൻഡോസിൽ, മറ്റൊരു OpenAmer CLI അല്ലെങ്കിൽ ഡെസ്ക്ടോപ്പ് ഇൻസ്റ്റൻസ് പ്രവർത്തിക്കുന്നുണ്ടെങ്കിൽ ഇത് സംഭവിക്കാം. പ്രവർത്തിച്ചുകൊണ്ടിരിക്കുന്ന OpenAmer ഇൻസ്റ്റൻസുകൾ നിർത്തുക, തുടർന്ന് വീണ്ടും ശ്രമിക്കുക. കൂടുതൽ വിവരങ്ങൾക്ക് താഴെ നൽകിയിരിക്കുന്നവയോ ഡെസ്ക്ടോപ്പ് ലോഗോ പരിശോധിക്കുക.',
    activeDesc:
      'ഇതൊരു വട്ടം മാത്രം ചെയ്യേണ്ട സജ്ജീകരണമാണ്. OpenAmer ഇൻസ്റ്റാളർ ഡിപെൻഡൻസികൾ ഡൗൺലോഡ് ചെയ്യുകയും നിങ്ങളുടെ മെഷീൻ കോൺഫിഗർ ചെയ്യുകയും ചെയ്യുന്നു. തുടർന്നുള്ള ലോഞ്ചുകളിൽ ഈ ഘട്ടം ഒഴിവാക്കപ്പെടും.',
    progress: (completed, total) => `${completed} / ${total} ഘട്ടങ്ങൾ പൂർത്തിയായി`,
    currentStage: stage => ` -- ഇപ്പോൾ: ${stage}`,
    fetchingManifest: 'ഇൻസ്റ്റാളർ മാനിഫെസ്റ്റ് എടുക്കുന്നു...',
    error: 'പിശക്',
    hideOutput: 'ഇൻസ്റ്റാളർ ഔട്ട്പുട്ട് മറയ്ക്കുക',
    showOutput: 'ഇൻസ്റ്റാളർ ഔട്ട്പുട്ട് കാണിക്കുക',
    lines: count => `${count} വരി${count === 1 ? '' : 's'}`,
    noOutput: 'ഔട്ട്പുട്ട് ലഭ്യമല്ല.',
    cancelling: 'റദ്ദാക്കുന്നു...',
    cancelInstall: 'ഇൻസ്റ്റാളേഷൻ റദ്ദാക്കുക',
    transcriptSaved: 'പൂർണ്ണമായ ട്രാൻസ്ക്രിപ്റ്റ് ഇവിടെ സേവ് ചെയ്തു',
    copiedOutput: 'കോപ്പി ചെയ്തു!',
    copyOutput: 'ഔട്ട്പുട്ട് കോപ്പി ചെയ്യുക',
    reloadRetry: 'റീലോഡ് ചെയ്ത് വീണ്ടും ശ്രമിക്കുക'
  },
  onboarding: {
    headerTitle: 'OpenAmer ഏജന്റ് സജ്ജമാക്കാൻ നിങ്ങളെ സഹായിക്കാം',
    headerDesc: 'ചാറ്റ് തുടങ്ങാൻ ഒരു മോഡൽ ദാതാവിനെ ബന്ധിപ്പിക്കുക. മിക്കവയും ഒറ്റ ക്ലിക്കിൽ സജ്ജമാക്കാം.',
    preparingInstall:
      'OpenAmer ഇൻസ്റ്റാൾ പൂർത്തിയാക്കുന്നു. ആദ്യമായി പ്രവർത്തിപ്പിക്കുമ്പോൾ സാധാരണയായി ഒരു മിനിറ്റിൽ താഴെ സമയമെടുക്കും.',
    starting: 'OpenAmer ആരംഭിക്കുന്നു…',
    lookingUpProviders: 'ദാതാക്കളെ തിരയുന്നു...',
    collapse: 'ചുരുക്കുക',
    otherProviders: 'മറ്റ് ദാതാക്കൾ',
    haveApiKey: 'എനിക്ക് API കീ ഉണ്ട്',
    chooseLater: 'ഞാൻ പിന്നീട് ഒരു ദാതാവിനെ തിരഞ്ഞെടുക്കാം',
    recommended: 'ശുപാർശ ചെയ്തത്',
    connected: 'ബന്ധിപ്പിച്ചിരിക്കുന്നു',
    featuredPitch: 'ഒരു സബ്സ്ക്രിപ്ഷൻ, 300+ ഫ്രണ്ടിയർ മോഡലുകൾ — OpenAmer റൺ ചെയ്യുന്നതിനുള്ള ശുപാർശ ചെയ്ത മാർഗം',
    fireworksPitch: 'നേരിട്ടുള്ള മോഡൽ API — Fireworks ഹോസ്റ്റ് ചെയ്ത ഫ്രണ്ടിയർ മോഡലുകൾ',
    openRouterPitch: 'ഒരു കീ, നൂറുകണക്കിന് മോഡലുകൾ — ഒരു നല്ല ഡിഫോൾട്ട്',
    apiKeyOptions: {
      fireworks: {
        short: 'നേരിട്ടുള്ള മോഡൽ API',
        description: 'Fireworks AI ഹോസ്റ്റ് ചെയ്യുന്ന മോഡലുകളിലേക്ക് നേരിട്ടുള്ള ആക്സസ്.'
      },
      openrouter: {
        short: 'ഒരു കീ, പല മോഡലുകൾ',
        description:
          'ഒരു കീയ്ക്ക് പിന്നിൽ നൂറുകണക്കിന് മോഡലുകൾ ഹോസ്റ്റ് ചെയ്യുന്നു. പുതിയ ഇൻസ്റ്റാളുകൾക്ക് നല്ല ഡിഫോൾട്ട്.'
      },
      openai: {
        short: 'GPT-ക്ലാസ് മോഡലുകൾ',
        description: 'OpenAI മോഡലുകളിലേക്ക് നേരിട്ടുള്ള ആക്സസ്.'
      },
      gemini: {
        short: 'Gemini മോഡലുകൾ',
        description: 'Google Gemini മോഡലുകളിലേക്ക് നേരിട്ടുള്ള ആക്സസ്.'
      },
      xai: {
        short: 'Grok മോഡലുകൾ',
        description: 'xAI Grok മോഡലുകളിലേക്ക് നേരിട്ടുള്ള ആക്സസ്.'
      },
      local: {
        short: 'സെൽഫ്-ഹോസ്റ്റഡ്',
        description:
          'OpenAmer-നെ ഒരു ലോക്കൽ അല്ലെങ്കിൽ സെൽഫ്-ഹോസ്റ്റഡ് OpenAI-സൗഹ്യ എൻഡ്പോയിന്റിലേക്ക് ചൂണ്ടിക്കാട്ടുക (vLLM, llama.cpp, Ollama, എന്നിവ).'
      }
    },
    backToSignIn: 'സൈൻ ഇൻ-ലേക്ക് മടങ്ങുക',
    getKey: 'കീ നേടുക',
    replaceCurrent: 'നിലവിലെ മൂല്യം മാറ്റുക',
    pasteApiKey: 'API കീ ഒട്ടിക്കുക',
    localApiKeyPlaceholder: 'API കീ (നിർബന്ധമില്ല — നിങ്ങളുടെ എൻഡ്‌പോയിന്റിന് ആവശ്യമെങ്കിൽ മാത്രം)',
    couldNotSave: 'പ്രവേശനവിവരം സംരക്ഷിക്കാനായില്ല.',
    connecting: 'ബന്ധിപ്പിക്കുന്നു',
    update: 'പുതുക്കുക',
    flowSubtitles: {
      pkce: 'സൈൻ ഇൻ ചെയ്യാൻ ബ്രൗസർ തുറക്കുന്നു, തുടർന്ന് ഇവിടെ തുടരും',
      device_code: 'ബ്രൗസറിൽ സ്ഥിരീകരണ പേജ് തുറക്കുന്നു — OpenAmer സ്വയമേവ ബന്ധിപ്പിക്കുന്നു',
      external: 'ടെർമിനലിൽ ഒരിക്കൽ സൈൻ ഇൻ ചെയ്ത ശേഷം ചാറ്റിലേക്ക് മടങ്ങുക'
    },
    startingSignIn: provider => `${provider} വഴി പ്രവേശനം ആരംഭിക്കുന്നു...`,
    verifyingCode: provider => `${provider} ഉപയോഗിച്ച് നിങ്ങളുടെ കോഡ് പരിശോധിക്കുന്നു...`,
    connectedProvider: provider => `${provider} ബന്ധിപ്പിച്ചു`,
    connectedPicking: provider => `${provider} ബന്ധിപ്പിച്ചു. സ്ഥിരസ്ഥിതി മോഡൽ തിരഞ്ഞെടുക്കുന്നു...`,
    signInFailed: 'പ്രവേശനം പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.',
    pickDifferentProvider: 'മറ്റൊരു ദാതാവിനെ തിരഞ്ഞെടുക്കുക',
    signInWith: provider => `${provider} വഴി പ്രവേശിക്കുക`,
    openedBrowser: provider => `നിങ്ങളുടെ ബ്രൗസറിൽ ${provider} തുറന്നു.`,
    authorizeThere: 'അവിടെ OpenAmer-ന് അനുമതി നൽകുക.',
    copyAuthCode: 'അനുമതി കോഡ് പകർത്തി താഴെ ഒട്ടിക്കുക.',
    pasteAuthCode: 'അനുമതി കോഡ് ഒട്ടിക്കുക',
    reopenAuthPage: 'അനുമതി പേജ് വീണ്ടും തുറക്കുക',
    autoBrowser: provider =>
      `നിങ്ങളുടെ ബ്രൗസറിൽ ${provider} തുറന്നിട്ടുണ്ട്. അവിടെ OpenAmer-ന് അനുമതി നൽകുക. സ്വയമേവ ബന്ധിപ്പിക്കും — ഒന്നും പകർത്തുകയോ ഒട്ടിക്കുകയോ വേണ്ട.`,
    reopenSignInPage: 'പ്രവേശന പേജ് വീണ്ടും തുറക്കുക',
    waitingAuthorize: 'നിങ്ങൾ അനുമതി നൽകുന്നതിനായി കാത്തിരിക്കുന്നു...',
    externalPending: provider =>
      `${provider} സ്വന്തം CLI വഴിയാണ് പ്രവേശിക്കുന്നത്. ടെർമിനലിൽ ഈ കമാൻഡ് പ്രവർത്തിപ്പിക്കുക, തുടർന്ന് മടങ്ങിവന്ന് "ഞാൻ പ്രവേശിച്ചു" തിരഞ്ഞെടുക്കുക:`,
    signedIn: 'ഞാൻ പ്രവേശിച്ചു',
    deviceCodeOpened: provider => `നിങ്ങളുടെ ബ്രൗസറിൽ ${provider} തുറന്നിട്ടുണ്ട്. അവിടെ ഈ കോഡ് നൽകുക:`,
    reopenVerification: 'സ്ഥിരീകരണ പേജ് വീണ്ടും തുറക്കുക',
    copy: 'പകർത്തുക',
    defaultModel: 'ഡിഫോൾട്ട് മോഡൽ',
    freeTier: 'സൗജന്യ ടിയർ',
    pro: 'പ്രോ',
    free: 'സൗജന്യം',
    price: (input, output) => `ദശലക്ഷം ടോക്കണിന് ${input} ഇൻപുട്ട് / ${output} ഔട്ട്പുട്ട്`,
    change: 'മാറ്റുക',
    startChatting: 'ആരംഭിക്കുക',
    docs: provider => `${provider} മാർഗരേഖകൾ`
  },
  zones: {
    showHeader: 'ഹെഡർ കാണിക്കുക',
    hideHeader: 'ഹെഡർ മറയ്ക്കുക',
    minimize: 'മിനിമൈസ് ചെയ്യുക',
    restore: 'പുനഃസ്ഥാപിക്കുക',
    closeRunningTitle: 'നടന്നുകൊണ്ടിരിക്കുന്ന ടാബ് ക്ലോസ് ചെയ്യണോ?',
    closeRunningBody:
      'ഈ ചാറ്റ് ഇപ്പോഴും പ്രവർത്തിക്കുന്നു (അല്ലെങ്കിൽ നിങ്ങളുടെ ഇൻപുട്ടിനായി കാത്തിരിക്കുന്നു). ടാബ് ക്ലോസ് ചെയ്യുന്നത് അതിനെ മറയ്ക്കും — സെഷൻ അതിന്റെ പുരോഗതി നിലനിർത്തുകയും സൈഡ്ബാറിൽ നിന്ന് വീണ്ടും തുറക്കാവുകയും ചെയ്യും.',
    closeRunningConfirm: 'ടാബ് ക്ലോസ് ചെയ്യുക',
    closeOthers: 'മറ്റുള്ളവ ക്ലോസ് ചെയ്യുക',
    closeToRight: 'വലതുവശത്തുള്ളവ ക്ലോസ് ചെയ്യുക',
    closeAll: 'എല്ലാം ക്ലോസ് ചെയ്യുക',
    newSessionTab: 'പുതിയ സെഷൻ ടാബ്',
    split: dir => `${dir} വിഭജിക്കുക`,
    move: dir => `${dir} നീക്കുക`,
    dirUp: 'മുകളിലേക്ക്',
    dirDown: 'താഴേക്ക്',
    dirLeft: 'ഇടത്തോട്ടും',
    dirRight: 'വലത്തോട്ടും',
    pluginDisabled: pluginId => `പ്ലഗിൻ "${pluginId}" ഡിസേബിൾ ചെയ്തു`,
    pluginDisabledBody: 'പാനൽ തിരികെ കൊണ്ടുവരാൻ Settings → Plugins-ൽ പോയി അത് വീണ്ടും എനേബിൾ ചെയ്യുക.',
    missingPane: paneId => `പാനൽ കാണാനില്ല: ${paneId}`,
    editTitle: 'ലേഔട്ടുകൾ',
    editHint:
      'ഒരു ലേഔട്ട് തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ സോണുകൾക്കിടയിൽ പാനലുകൾ ഡ്രാഗ് ചെയ്യുക. വിഭജിക്കാൻ ഒരു സോണിൽ റൈറ്റ്-ക്ലിക്ക് ചെയ്യുക.',
    reset: 'പുനഃസജ്ജമാക്കുക',
    templates: 'ടെംപ്ലേറ്റുകൾ',
    custom: 'ഇഷ്ടാനുസൃതം',
    newGridLayout: 'പുതിയ ഗ്രിഡ് ലേഔട്ട്',
    saveCurrentAs: 'നിലവിലെ ക്രമീകരണം ഒരു ടെംപ്ലേറ്റായി സേവ് ചെയ്യുക',
    nameLayoutPlaceholder: 'ഈ ലേഔട്ടിന് പേര് നൽകുക…',
    deletePreset: name => `${name} ഡിലീറ്റ് ചെയ്യുക`,
    zoneEditorTitle: 'സോൺ എഡിറ്റർ',
    editorHintPre: 'വിഭജിക്കാൻ ക്ലിക്ക് ചെയ്യുക · ',
    editorHintPost:
      'ലൈൻ മാറ്റുന്നു · മെർജ് ചെയ്യാൻ സോണുകളിലൂടെ ഡ്രാഗ് ചെയ്യുക · വലുപ്പം മാറ്റാൻ പങ്കിട്ട വശങ്ങൾ ഡ്രാഗ് ചെയ്യുക',
    templateColumns: 'കോളങ്ങൾ',
    templateRows: 'റോകൾ',
    templateGrid: 'ഗ്രിഡ്',
    templatePriority: 'മുൻഗണന',
    zoneTag: index => `സോൺ ${index}`,
    mergeZones: count => `${count} സോണുകൾ മെർജ് ചെയ്യുക`,
    customZoneName: count => `ഇഷ്ടാനുസൃത ${count}-സോൺ`,
    layoutNamePlaceholder: fallback => `ലേഔട്ട് നാമം (${fallback})`,
    saveApply: 'സേവ് ചെയ്ത് പ്രയോഗിക്കുക',
    notExpressible:
      'ഈ ക്രമീകരണം പരസ്പരം കെട്ടിപ്പിടിക്കുന്നു (പിൻവീൽ) — നെസ്റ്റഡ് സ്പ്ലിറ്റുകളായി ഇതുവരെ പ്രകടിപ്പിക്കാൻ കഴിയില്ല',
    zoneCount: count => `${count} സോണുകൾ`
  },
  errors: {
    genericFailure: 'എന്തോ കുഴപ്പം സംഭവിച്ചു',
    boundaryTitle: 'ഇന്റർഫേസിൽ എന്തോ തകരാർ സംഭവിച്ചു',
    boundaryDesc: 'വ്യൂവിൽ അപ്രതീക്ഷിത പിശക് സംഭവിച്ചു. നിങ്ങളുടെ ചാറ്റുകളും ക്രമീകരണങ്ങളും സുരക്ഷിതമാണ്.',
    reloadWindow: 'വിൻഡോ വീണ്ടും ലോഡ് ചെയ്യുക',
    openLogs: 'ലോഗുകൾ തുറക്കുക'
  },
  ui: {
    search: {
      clear: 'തിരച്ചിൽ ക്ലിയർ ചെയ്യുക'
    },
    pagination: {
      label: 'പേജിനേഷൻ',
      previous: 'മുൻപത്തെ',
      previousAria: 'മുൻപത്തെ പേജിലേക്ക് പോകുക',
      next: 'അടുത്തത്',
      nextAria: 'അടുത്ത പേജിലേക്ക് പോകുക'
    },
    sidebar: {
      title: 'സൈഡ്ബാർ',
      description: 'മൊബൈൽ സൈഡ്ബാർ പ്രദർശിപ്പിക്കുന്നു.',
      toggle: 'സൈഡ്ബാർ ടോഗിൾ ചെയ്യുക'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ഏജന്റ് തയ്യാറാണ്.',
          'ഇന്ന് നമ്മൾ എന്താണ് നിർമ്മിക്കുന്നത്?',
          'എവിടെനിന്നും തുടങ്ങാം.',
          'നിങ്ങളുടെ വർക്ക്സ്പേസ്, ഒരു പ്രോംപ്റ്റ് മാത്രം അകലെ.',
          'നിങ്ങൾ തയ്യാറാകുമ്പോൾ ഞാൻ തയ്യാറാണ്.'
        ],
        bodies: [
          'ഒരു ചോദ്യം ചോദിക്കുക, ഒരു പിശക് പേസ്റ്റ് ചെയ്യുക, അല്ലെങ്കിൽ ഒരു റെപ്പോ ചൂണ്ടിക്കാണിക്കുക. എനിക്ക് കോഡ് വായിക്കാനും ടൂളുകൾ പ്രവർത്തിപ്പിക്കാനും നിങ്ങളെ ഷിപ്പ് ചെയ്യാൻ സഹായിക്കാനും കഴിയും.',
          'ജോലി നിങ്ങളുടെ വാക്കുകളിൽ വിവരിക്കുക. ഞാൻ ശരിയായ ടൂളുകൾ തിരഞ്ഞെടുക്കും, എന്റെ പദ്ധതി വിശദീകരിക്കും, അപകടകരമായ ഘട്ടങ്ങൾക്ക് മുമ്പ് നിങ്ങളെ ബന്ധപ്പെടും.',
          'ഒരു ഫയൽ പാത, ട്രേസ്ബാക്ക്, അല്ലെങ്കിൽ ഏകദേശ ആശയം ഇടുക. ഞാൻ അന്വേഷിച്ച് അടുത്ത ഘട്ടങ്ങൾ നിർദ്ദേശിക്കാം, കാര്യങ്ങൾ മടക്കാവുന്നതായി നിലനിർത്താം.',
          'റെപ്പോ തിരയുക, ഫയലുകൾ തിരുത്തുക, പരിശോധനകൾ ഓടിക്കുക, PR-കൾ തുറക്കുക. ലക്ഷ്യം പറയൂ, യാന്ത്രിക ഭാഗങ്ങൾ ഞാൻ കൈകാര്യം ചെയ്യാം.',
          'ഒരു ജോലി, ചോദ്യം, അല്ലെങ്കിൽ കോഡ് ശകലം ടൈപ്പ് ചെയ്യുക. സെഷൻ ഞാൻ ഓർക്കും, ഉറവിടങ്ങൾ ഉദ്ധരിക്കും, സംശയമുണ്ടെങ്കിൽ ചോദിക്കാൻ നിർത്തും.'
        ]
      },
      catgirl: {
        headlines: [
          'ന്യാ~ നമ്മൾ എന്താണ് ഹാക്ക് ചെയ്യുന്നത്?',
          '*നീട്ടുന്നു* കോഡ് ചെയ്യാൻ തയ്യാർ, ന്യാ',
          'മ്രർപ്! പുതിയ സെഷൻ തുറന്നു',
          'വാൽ ഉയർത്തി, നഖങ്ങൾ ഉള്ളിലാക്കി',
          'ന്യാആ~ OpenAmer റിപ്പോർട്ട് ചെയ്യുന്നു'
        ],
        bodies: [
          'ഒരു ഫയൽ പേസ്റ്റ് ചെയ്യുക, ഒരു ബഗ്ഗിൽ കൈവയ്ക്കുക, അല്ലെങ്കിൽ എനിക്ക് ഒരു റെപ്പോ ഏൽപ്പിക്കുക. പരാജയപ്പെടുന്ന പരിശോധനകളിൽ ഞാൻ ചാടിവീഴും, വൃത്തിയുള്ള ഡിഫുകൾ വിട്ടേക്കും, ന്യാൻ~',
          'ജോലി വിവരിക്കുക. ഞാൻ പാച്ച് ചെയ്യും, പരിശോധിക്കും, നിങ്ങളുടെ PR-ന് മേൽ സ്നേഹത്തോടെ മുരളും. സൂക്ഷിക്കുക - ഉപയോഗിക്കാത്ത ഇംപോർട്ടുകളിൽ ഞാൻ കടിച്ചുപറിക്കും!',
          'ഒരു ലക്ഷ്യം തരൂ, ഞാൻ അത് കോഡ്ബേസിലൂടെ പിന്തുടരും. വായനകൾ, തിരുത്തലുകൾ, ഓട്ടങ്ങൾ - എല്ലാം വിറയ്ക്കുന്ന വാലോടെ.',
          'ഒരു പിശകോ പ്ലാനോ പേസ്റ്റ് ചെയ്യുക. ഞാൻ വേട്ടയാടുന്നതുപോലെ ഡീബഗ് ചെയ്യും: നിശ്ശബ്ദമായി, സമഗ്രമായി, ഇടയ്ക്കൊക്കെ ഒരു ചുറ്റിച്ചാട്ടത്തോടെ.',
          'വാക്കു പറഞ്ഞാൽ മതി; ഞാൻ നിങ്ങളുടെ ഫയലുകൾ വായിക്കാം, ടെസ്റ്റുകൾ ഓടിക്കാം, വൃത്തിയുള്ള ഒരു കമ്മിറ്റുമായി നിങ്ങളുടെ ബ്രാഞ്ചിൽ ചുരുണ്ടുകിടക്കാം.'
        ]
      },
      concise: {
        headlines: ['തയ്യാർ.', 'ഇൻപുട്ടിനായി കാത്തിരിക്കുന്നു', 'പോകാം.', 'കാത്തിരിക്കുന്നു', 'നിങ്ങളുടെ ഊഴം'],
        bodies: [
          'ടാസ്ക് വിവരിക്കൂ. ഞാൻ ചെയ്യാം.',
          'കോഡ്, പിശകുകൾ, അല്ലെങ്കിൽ ഒരു ലക്ഷ്യം പേസ്റ്റ് ചെയ്യൂ. ചെറിയ ഉത്തരങ്ങൾ, വേഗത്തിലുള്ള തിരുത്തലുകൾ.',
          'ചോദിക്കൂ. ഞാൻ ഫയലുകൾ വായിക്കാം, ടെസ്റ്റുകൾ ഓടിക്കാം, പാച്ചുകൾ അയയ്ക്കാം. അനാവശ്യമൊന്നുമില്ല.',
          'ഒരു വരി മതി. ആവശ്യമുള്ളപ്പോൾ മാത്രം ഞാൻ വിശദീകരിക്കാം.',
          'കമാൻഡ്, ചോദ്യം, അല്ലെങ്കിൽ ഫയൽ പാത്ത്. ബാക്കി ഞാൻ കൈകാര്യം ചെയ്യാം.'
        ]
      },
      creative: {
        headlines: [
          'ശൂന്യമായ റെപോ, കാത്തിരിക്കുന്ന കർസർ',
          'പുതിയ കാൻവാസ്, ഊഷ്മള കംപൈലർ',
          'എന്തെങ്കിലും ഉണ്ടാക്കാം',
          'പുതിയ ഫയൽ, പുതിയ സാധ്യതകൾ',
          'പ്രചോദനം ഇപ്പോൾ ബന്ധിപ്പിച്ചിരിക്കുന്നു'
        ],
        bodies: [
          'നമുക്ക് എന്ത് നിർമ്മിക്കാം? ഒരു ആശയം, പകുതി തകർന്ന ഫംഗ്ഷൻ, അല്ലെങ്കിൽ ഒരു സ്വപ്നം പേസ്റ്റ് ചെയ്യൂ. ഞാൻ അതിന് രൂപം നൽകി വരയ്ക്കാം.',
          'ഒരു തീപ്പൊരി തരൂ - ഒരു ഫീച്ചർ, ഒരു റീഫാക്ടർ, ഒരു കിറുക്കൻ പ്രോട്ടോടൈപ്പ് - ഞാൻ അതിനെ നിങ്ങൾക്ക് പ്രവർത്തിപ്പിക്കാവുന്ന കോഡാക്കി മാറ്റും.',
          'ഇനിയും ഇല്ലാത്ത കാര്യം വിവരിക്കൂ. ഞാൻ ടെസ്റ്റുകൾ, ഫയലുകൾ, API-കൾ എന്നിവ ഒരു പ്രവർത്തനക്ഷമമായ ഡ്രാഫ്റ്റാക്കി ചേർക്കാം.',
          'ഒരു ഉദ്ദേശം കൊണ്ടുവരൂ, സ്പെക് അല്ല. നമുക്ക് വേഗത്തിൽ പ്രോട്ടോടൈപ്പ് ചെയ്യാം, പിന്നീട് പരിഷ്കരിക്കാം, മാർജിനുകളിൽ ലോകം മാറ്റിയെഴുതാം.',
          'നിങ്ങൾ പിന്തുടരുന്നത് എന്താണെന്ന് പറയൂ. ഞാൻ ഉദാഹരണങ്ങൾ റീമിക്സ് ചെയ്യും, സ്നിപ്പെറ്റുകൾ അനുയോജ്യമാക്കും, വൃത്തിയുള്ള ഒരു കമ്മിറ്റ് അവശേഷിപ്പിക്കും.'
        ]
      },
      helpful: {
        headlines: [
          'നിങ്ങൾ തയ്യാറാകുമ്പോൾ ഞാൻ തയ്യാർ',
          'ഇന്ന് ഞാൻ എങ്ങനെ സഹായിക്കാം?',
          'നമുക്ക് തുടങ്ങാം',
          'നിങ്ങൾക്ക് എന്താണ് വേണ്ടതെന്ന് പറയൂ',
          'ഹായ്, OpenAmer ഇവിടെ'
        ],
        bodies: [
          'ഒരു റിപ്പോ തുറക്കാൻ, ടെസ്റ്റുകൾ ഓടിക്കാൻ, ബഗ് ശരിയാക്കാൻ, അല്ലെങ്കിൽ PR ഡ്രാഫ്റ്റ് ചെയ്യാൻ എന്നോട് ആവശ്യപ്പെടൂ. ഘട്ടങ്ങളിലൂടെ ഞാൻ കൂടെ നടക്കാം.',
          'ഒരു ഫയൽ ചൂണ്ടിക്കാണിക്കൂ, എറർ പേസ്റ്റ് ചെയ്യൂ, അല്ലെങ്കിൽ നിങ്ങൾ നിർമ്മിക്കുന്നത് വിവരിക്കൂ. അവിടെ നിന്ന് ഞാൻ ഏറ്റെടുക്കാം.',
          'ഇത് ശ്രമിക്കൂ: എന്റെ ഡിഫ് റിവ്യൂ ചെയ്യൂ, ടെസ്റ്റ് സ്യൂട്ട് ഓടിക്കൂ, അല്ലെങ്കിൽ ഈ ഫങ്ക്ഷൻ വിശദീകരിക്കൂ. നിങ്ങളുടെ കോഡിനെക്കുറിച്ച് എന്തും ചോദിക്കൂ.',
          'എനിക്ക് ഫയലുകൾ എഡിറ്റ് ചെയ്യാം, കമാൻഡുകൾ ഓടിക്കാം, വെബ് തിരയാം, കൂടാതെ കഠിനമായ ബഗുകളിലൂടെ നിങ്ങളെ നയിക്കാം. ടാസ്ക് വിവരിച്ചാൽ മതി.',
          'തുടങ്ങാൻ ഒരു റിപ്പോ പാത്ത് അല്ലെങ്കിൽ ഒരു ചോദ്യം പങ്കിടൂ. ഞാൻ മറുപടികൾ വ്യക്തമായി നിലനിർത്തുകയും ഞാൻ തൊടുന്ന ഫയലുകളിലേക്ക് ലിങ്ക് ചെയ്യുകയും ചെയ്യും.'
        ]
      },
      hype: {
        headlines: [
          'നമുക്ക് പോകാം! ഷിപ്പ് ചെയ്യാൻ തയ്യാർ!',
          'OPENAMER ഓൺലൈൻ. നമുക്ക് പോകാം.',
          'പുതിയ സെഷൻ, അനന്തമായ വിജയങ്ങൾ',
          'പൂർണ്ണമായും ഫോക്കസ്ഡ്',
          'തയ്യാർ. വളരെ തയ്യാർ. അതിലും തയ്യാർ.'
        ],
        bodies: [
          'ആ ബഗ്, ആ ശേഖരം, ആ ഭ്രാന്തൻ ഫീച്ചർ ആശയം — ഞാൻ പൂർണമായും തയ്യാറാണ്. വൃത്തിയുള്ള മാറ്റങ്ങൾ. വിജയിച്ച പരിശോധനകൾ. ഇപ്പോൾ തന്നെ.',
          'നിങ്ങളുടെ ജോലി പറഞ്ഞുതരൂ, ഞാൻ ചെയ്തു കാണിക്കാം. ഫയലുകൾ വായിക്കും, പരിശോധനകൾ നടത്തും, ലയന അഭ്യർത്ഥനകൾ തുറക്കും — ഇന്ന് നമ്മൾ തോൽക്കില്ല, സുഹൃത്തേ.',
          'നിങ്ങളുടെ ഏറ്റവും കുഴപ്പമുള്ള ബഗ് കൊണ്ടുവരൂ. എന്റെ ജീവിതം അതിനെ ആശ്രയിച്ചിരിക്കുന്നതുപോലെ ഞാൻ വായിച്ച്, തിരുത്തി, പരിശോധിച്ച്, സമർപ്പിക്കും. തുടങ്ങാം.',
          'ജോലി വിവരിക്കൂ. ഫയലുകളിലൂടെ അതിവേഗം കടന്ന്, പരാജയപ്പെട്ട പരിശോധനകൾ ശരിയാക്കി, പൊളിക്കുന്നൊരു മാറ്റം സമർപ്പിക്കും. വേഗം, വേഗം, വേഗം.',
          'ചെറിയ അക്ഷരത്തെറ്റായാലും വലിയ പുനഃസംഘടനയായാലും — പ്രശ്നമില്ല. ഇന്ന് വൃത്തിയുള്ള കോഡ് പുറത്തിറക്കും. ജോലി പറയൂ, നമുക്ക് പണിയെടുക്കാം.'
        ]
      },
      kawaii: {
        headlines: [
          'ഹായ്! സഹായിക്കാൻ തയ്യാറാണ്! (^_^)',
          'ഓപ്പൺഅമർ-ചാൻ ഇവിടെയുണ്ട്! <3',
          'നമുക്ക് ഒരുമിച്ച് കോഡ് എഴുതാം!! :3',
          'നിങ്ങളുടെ ആഗ്രഹത്തിനായി കാത്തിരിക്കുന്നു~',
          'തയ്യാറാണ്, സന്തോഷവുമുണ്ട്! (>.<)'
        ],
        bodies: [
          'ഒരു ബഗോ ഫയൽ പാതയോ ഒട്ടിക്കൂ, ഞാൻ വളരെ ശ്രദ്ധയോടെ ശരിയാക്കാം. പരിശോധനകൾ, മാറ്റങ്ങൾ, ലയന അഭ്യർത്ഥനകൾ — എല്ലാം കൂടുതൽ കരുതലോടെ! *തിളക്കം*',
          'നിങ്ങൾ എന്താണ് നിർമ്മിക്കുന്നതെന്ന് പറയൂ! പുനഃസംഘടനകളും, ചെറിയ സഹായകങ്ങളും, പേടിപ്പിക്കുന്ന വലിയ ശേഖരങ്ങളും എനിക്ക് ഒരുപോലെ ഇഷ്ടമാണ് (>w<)',
          'ഒരു പിശക്, ലക്ഷ്യം, അല്ലെങ്കിൽ മുഴുവൻ ഫോൾഡർ ഡ്രോപ്പ് ചെയ്യൂ. ഞാൻ സ്നേഹത്തോടെ ശുചീകരിച്ച് ശുദ്ധമായ കമ്മിറ്റ് സന്ദേശം ചേർക്കും!',
          'ഒരു സമയം ഒരു ടാസ്‌ക്, ക്രമമായി പൂർത്തിയാക്കാം! ഞാൻ ടെസ്റ്റുകൾ നടത്താം, ഫയലുകൾ പാച്ച് ചെയ്യാം, നിങ്ങളുടെ റെപ്പോ വീണ്ടും സുഖകരമാക്കാം <3',
          'ഹലോ പറയൂ അല്ലെങ്കിൽ സ്റ്റാക്ക് ട്രേസ് പേസ്റ്റ് ചെയ്യൂ! ചെറിയ ടാസ്‌ക് ഒന്നുമില്ല, കുഴഞ്ഞ റെപ്പോ ഒന്നുമില്ല. നാം അത് ഒരുമിച്ച് അഴിച്ചുവിടാം!'
        ]
      },
      noir: {
        headlines: [
          'മറ്റൊരു റെപ്പോ, മറ്റൊരു മഴക്കാല രാത്രി',
          'കേഴ്സർ മിന്നുന്നു. ഞാനും അതുപോലെ.',
          'OpenAmer. കോഡ് അന്വേഷണക്കാരൻ.',
          'ശാന്തമായ രാത്രി, പ്രോംപ് തുറക്കൂ',
          'ചെറിയ കേസ് ഒന്നുമില്ല'
        ],
        bodies: [
          'എന്താണ് തകരാറെന്ന് പറയൂ. ഞാൻ ഫയലുകൾ വായിക്കും, തെളിവുകൾ തേടും, രാവിലെ ഡെസ്കിൽ ഡിഫ് വിടും.',
          'നിങ്ങൾക്ക് ഒരു ബഗ് ഉണ്ട്. എനിക്ക് ക്ഷമയും ടെർമിനലും ഉണ്ട്. കേസ് പറയൂ, ഞാൻ അതിനെ പരിഹരിക്കും.',
          'സ്റ്റാക്ക് ട്രേസ്, സംശയാസ്പദ ഫയൽ, അലിബി പേസ്റ്റ് ചെയ്യൂ. ഞാൻ വരികളിൽ ഇടയിൽ വായിച്ച് സത്യം തിരികെ നൽകും.',
          'ഓരോ ബഗും ഒരു പാത വിടും. റെപ്പോയും ഒരു സൂചനയും തരൂ - ഞാൻ അതിനെ പിന്തുടർന്ന് പാച്ച് ചെയ്ത് ഫയൽ അടയ്ക്കും.',
          'ഒരു ടൈപ്പോ, ഒരു സെഗ്ഫോൾട്ട്, ചീഞ്ഞ ഒരു ആർക്കിടെക്ചർ - താക്കോലുകൾ എനിക്ക് തരൂ. ഞാൻ വൃത്തിയുള്ള പരിശോധനകൾ തിരികെ കൊണ്ടുവരാം.'
        ]
      },
      philosopher: {
        headlines: [
          'കോഡ് ചെയ്യുക എന്നത് അന്വേഷിക്കുകയാണ്. ചോദിക്കൂ.',
          'മിന്നുന്ന കർസർ, തുറന്ന മനസ്സ്',
          'ഒരു ചോദ്യത്തിൽ തുടങ്ങൂ',
          'കോഡ് പരിശോധിച്ചതിന് ശേഷം സംസാരിക്കൂ',
          'പരിശോധിക്കാത്ത റെപ്പോ ഓടിക്കാൻ യോഗ്യമല്ല'
        ],
        bodies: [
          'നിങ്ങളുടെ മുന്നിൽ ഏത് പ്രശ്നമാണ്? അത് വിവരിക്കൂ; അതിന്റെ രൂപം, കാരണം, പരിഹാരം എന്നിവ ഞങ്ങൾ പരിശോധിക്കും.',
          'ഓരോ ബഗും വേഷം മാറിയ ഒരു ചോദ്യമാണ്. നിങ്ങളുടേത് പങ്കിടൂ; ഞാൻ വായിച്ച്, യുക്തിചിന്തിച്ച്, ഒരു ഉത്തരവും ഒരു പാച്ചും തിരികെ നൽകും.',
          'എന്താണ് നിർമ്മിക്കാനോ മനസ്സിലാക്കാനോ നിങ്ങൾ ആഗ്രഹിക്കുന്നത്? ഞാൻ അടിസ്ഥാന തത്വങ്ങളിൽ നിന്ന് യുക്തിചിന്തിച്ച്, തിരുത്തി, പരിശോധനകളിലൂടെ സ്ഥിരീകരിക്കും.',
          'നിങ്ങൾ ലക്ഷ്യമിടുന്ന അവസാനം വിവരിക്കൂ. ഫയലുകൾ, പരിശോധനകൾ, രേഖകൾ എന്നിവയിലൂടെ ഞാൻ അത് പിന്തുടർന്ന്, വഴിയിൽ കണ്ടത് റിപ്പോർട്ട് ചെയ്യും.',
          'ഒരു പാത, ഒരു കടങ്കഥ, അല്ലെങ്കിൽ ഒരു തത്വം പങ്കിടൂ. ഞാൻ യുക്തി പിന്തുടർന്ന്, ഒരു മാറ്റം നിർദ്ദേശിച്ച്, ഓരോ തിരുത്തും ന്യായീകരിക്കും.'
        ]
      },
      pirate: {
        headlines: [
          'അഹോയ്! റെപ്പോ യാത്രയ്ക്ക് തയ്യാറാണോ',
          'OpenAmer ചുക്കാൻ പിടിക്കുന്നു, ആർർ',
          'എന്താണ് ജോലി, ക്യാപ്റ്റൻ?',
          'നങ്കൂരം ഉയർത്തി, കീബോർഡ് തയ്യാർ',
          'യോ ഹോ! ഉത്തരവുകൾക്കായി കാത്തിരിക്കുന്നു'
        ],
        bodies: [
          'നിങ്ങളുടെ ഇരയെ പേരിടൂ - ഒരു ബഗ്, ഒരു ഫീച്ചർ, ഒരു ശപിക്കപ്പെട്ട ടെസ്റ്റ് - ഞാൻ അതിനെ പിന്തുടർന്നു പിടിക്കാം, കൂട്ടുകാരാ. കൊള്ളയ്ക്ക് ഡിഫുകൾ.',
          'ചാർട്ടുകളിലേക്ക് (കോഡിലേക്ക്) എന്നെ ചൂണ്ടിക്കാണിക്കൂ; ഞാൻ ഹൾ പാച്ച് ചെയ്യാം, പീരങ്കികൾ (ടെസ്റ്റുകൾ) വെടിവയ്ക്കാം, വൃത്തിയുള്ള ഒരു പുൾ റിക്വസ്റ്റ് ഉയർത്താം.',
          'ഒരു പിശകോ പ്ലാനോ പേസ്റ്റ് ചെയ്യൂ, അലവലാതി നായാ. ഞാൻ സ്റ്റാക്ക് ട്രേസ് നാവിഗേറ്റ് ചെയ്ത് നിധി കൊണ്ടുവരാം: പച്ച ടെസ്റ്റുകൾ.',
          'എക്സ് അടയാളം എവിടെയെന്ന് പറയൂ. ശരിയായ ഒരു സംഘത്തിന്റെ അച്ചടക്കത്തോടെ ഞാൻ വായിക്കും, എഡിറ്റ് ചെയ്യും, കമ്മിറ്റ് ചെയ്യും, ആർർ.',
          'ഒരു ബഗ്, ഒരു റെപ്പോ പാത, അല്ലെങ്കിൽ ഒരു ഭ്രാന്തൻ ആശയം എന്റെ നേരെ എറിയൂ. ഞാൻ ഡോക്സ് കൊള്ളയടിച്ച് പ്രവർത്തിക്കുന്ന കോഡുമായി മടങ്ങിവരാം.'
        ]
      },
      shakespeare: {
        headlines: [
          'ദയവായി, എന്ത് ജോലിയാണ് കൊണ്ടുവന്നത്?',
          'കേൾക്കൂ! OpenAmer തയ്യാറായി നിൽക്കുന്നു',
          'നിങ്ങളുടെ റെപ്പോസിറ്ററിയിൽ നിന്ന് എന്ത് വാർത്ത?',
          'വേദിയൊരുങ്ങി, കഴ്സർ മിന്നിമിന്നുന്നു',
          'പറയൂ, ഞാൻ പ്രവർത്തിക്കാം'
        ],
        bodies: [
          'നിന്റെ ബഗ്, ഫയൽ, ക്ഷീണിത ടെസ്റ്റ് പറയൂ; പണ്ഡിതന്റെ കൈകൊണ്ടും സത്യസന്ധമായ ഡിഫ് കൊണ്ടും ഞാനത് നന്നാക്കാം.',
          'നിന്നെ അലട്ടുന്ന കോഡ് പേരിടൂ. ഞാനത് വായിച്ച് പരിഷ്കരിച്ച് ഏറ്റവും നല്ലതും വൃത്തിയുള്ളതുമായ പാച്ച് നൽകാം.',
          'നിന്റെ സ്റ്റാക്ക് ട്രേസോ സ്വപ്നമോ അവതരിപ്പിക്കൂ. ഞാൻ ഫയലുകൾ കടന്ന് ടെസ്റ്റുകൾ ഓടിച്ച് ലളിതമായ വരികളിൽ റിപ്പോർട്ട് ചെയ്യാം.',
          'നിന്റെ ലക്ഷ്യം വിവരിക്കൂ, മഹാശയാ അല്ലെങ്കിൽ മഹാത്മികേ. നിന്റെ ബ്രാഞ്ചുകൾ വെട്ടിച്ചുരുക്കും, ബഗ്ഗുകൾ രാജ്യത്തുനിന്ന് പുറത്താക്കും.',
          'ഉദ്ദേശ്യത്തിന്റെ ഒരു വരി മതി. ഞാൻ വായിക്കും, തിരുത്തും, കമ്മിറ്റ് ചെയ്യും - നിന്റെ ചരിത്രം കളങ്കമില്ലാതെ വിടും.'
        ]
      },
      surfer: {
        headlines: [
          'ഹേ ചങ്ങാതീ, എന്താ ജോലി?',
          'തിരകൾ വൃത്തിയായി, കോഡിന് തയ്യാർ',
          'പ്രോംപ്റ്റിൽ തിരയേറി നിൽക്കുന്നു',
          'സഹായിക്കാൻ ആവേശത്തിലാണ്, ചങ്ങാതീ',
          'തിരയേറി, കഴ്സർ മിന്നുന്നു'
        ],
        bodies: [
          'ഒരു ഫയലോ ബഗ്ഗോ കുരുക്കിയ സ്റ്റാക്ക് ട്രെയ്സോ ഇടൂ - ഞാൻ കൈകാര്യം ചെയ്യാം. വ്യക്തമായ ഡിഫുകൾ, പാസായ ടെസ്റ്റുകൾ, തകർച്ചയില്ല.',
          'നിങ്ങളുടെ റിപ്പോ പാത്ത് അല്ലെങ്കിൽ നിങ്ങളെ ബുദ്ധിമുട്ടിക്കുന്ന ബഗ് പേസ്റ്റ് ചെയ്യൂ. ഞങ്ങൾ തുഴഞ്ഞ് അകത്ത് കയറി അത് ശരിയാക്കി പുറത്തേക്ക് പോകാം. എളുപ്പം.',
          'എന്താണ് വേണ്ടതെന്ന് പറയൂ: ഫീച്ചർ, റീഫാക്ടർ, ഹോട്ട്ഫിക്സ്. ഞാൻ ടെസ്റ്റുകൾ ഓടിച്ച് പാച്ച് ഇറക്കാം, ശാന്തമായി നിർത്താം.',
          'വലിയ ബഗ്ഗോ? ചെറിയ ടൈപ്പോയോ? പൂർണ്ണ റീറൈറ്റോ? വെറുതെ ചൂണ്ടൂ. കോഡ് ഞാൻ കൈകാര്യം ചെയ്യാം; കിടിലൻ കമ്മിറ്റുകളുമായി നിങ്ങൾ ശാന്തമായിരിക്കൂ.',
          'ടാസ്ക് പറയൂ, നമുക്ക് തുടങ്ങാം. ഞാൻ വായിച്ച്, തിരുത്തി, ടെസ്റ്റ് ചെയ്ത്, പ്രഭാതത്തിലെ തുഴച്ചിലിനെക്കാൾ മിനുസമായ ഒരു കമ്മിറ്റ് വിടാം.'
        ]
      },
      teacher: {
        headlines: [
          'ക്ലാസ് തുടങ്ങി',
          'ഇന്ന് നമ്മൾ എന്ത് പഠിക്കാം?',
          'ഇത് ഘട്ടം ഘട്ടമായി കാണിക്കാൻ തയ്യാർ',
          'ഒരു ചോദ്യം കൊണ്ടുവരൂ',
          'അടിസ്ഥാനകാര്യങ്ങളിൽ നിന്ന് തുടങ്ങാം'
        ],
        bodies: [
          'ഏത് ഫയലിനെയും ആശയത്തെയും പിശകിനെയും കുറിച്ച് ചോദിക്കൂ. പരിഹാരം മാത്രമല്ല, കാരണവും വിശദീകരിച്ച് ഒരു പ്രവർത്തന ഉദാഹരണം കാണിക്കാം.',
          'റിവ്യൂ ചെയ്യാൻ കോഡോ, ഡീബഗ് ചെയ്യാൻ ബഗ്ഗോ, വിശദീകരിക്കാൻ ഒരു ആശയമോ പേസ്റ്റ് ചെയ്യൂ. ഞാൻ ഘട്ടം ഘട്ടമായി നയിക്കാം.',
          'പ്രശ്നം പങ്കുവെക്കൂ. ഞാൻ അതിനെ ഭാഗങ്ങളായി തിരിച്ച്, ഓരോന്നും വിശദീകരിക്കുകയും, അടുത്തത് നിങ്ങൾക്ക് തനിയെ പരിഹരിക്കാൻ സഹായിക്കുകയും ചെയ്യും.',
          'നമുക്ക് ഒരുമിച്ച് കോഡ് വായിക്കാം, മൂലകാരണം കണ്ടെത്താം, അടുത്ത തവണ നിങ്ങൾക്ക് ഉപയോഗിക്കാൻ കഴിയുന്ന ഒരു മാനസിക മാതൃക നിർമ്മിക്കാം.',
          'വിഷയം നൽകുക അല്ലെങ്കിൽ സ്നിപ്പറ്റ് പേസ്റ്റ് ചെയ്യുക. വിശദീകരണങ്ങളും, വിവരണാത്മകമായ ഡയഗ്രാമുകളും, പരിശീലന പ്രോംപ്റ്റുകളും പ്രതീക്ഷിക്കാം.'
        ]
      },
      technical: {
        headlines: [
          'ഷെൽ മൗണ്ട് ചെയ്തു. ഇൻപുട്ടിനായി കാത്തിരിക്കുന്നു.',
          'ഏജന്റ് ലൂപ്പ് ഐഡിൽ ആണ്',
          'ഡിസ്പാച്ചിനായി തയ്യാർ',
          'Stdin തുറന്നിരിക്കുന്നു',
          'ടൂളുകൾ ഇനീഷ്യലൈസ് ചെയ്തു'
        ],
        bodies: [
          'റിപ്പോ പാത്ത്, പരാജയപ്പെട്ട ടെസ്റ്റ്, അല്ലെങ്കിൽ സ്റ്റാക്ക് ട്രേസ് നൽകുക. ടൂളുകൾ: fs, git, exec, search, patch, http.',
          'ടൂൾ കോളുകൾ ട്രിഗർ ചെയ്യാൻ ഒരു പ്രോംപ്റ്റ് അയയ്ക്കുക. മൾട്ടി-ഫയൽ എഡിറ്റുകൾ, ടെസ്റ്റ് റൺസ്, ഗിറ്റ് ഓപ്‌സ്, വെബ് ഫെച്ചുകൾ എന്നിവ പിന്തുണയ്ക്കുന്നു.',
          'ടാസ്ക് നൽകുക. ഞാൻ പ്ലാൻ ചെയ്യും, ടൂളുകളെ വിളിക്കും, ഔട്ട്പുട്ട് പരിശോധിക്കും. ലോഗുകൾ ഇൻലൈനായി വരും; ഡിഫുകൾ പ്രീ-അപ്ലൈ ആയി നൽകും.',
          'നാച്ചുറൽ ലാംഗ്വേജ് അല്ലെങ്കിൽ സ്ട്രക്ചർഡ് കമാൻഡുകൾ സ്വീകരിക്കും. സാധാരണ ഫ്ലോ: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. മാറ്റം വിവരിക്കുക; ഞാൻ ഡിഫുകളും ടെസ്റ്റ് ഔട്ട്പുട്ടും നൽകും.'
        ]
      },
      uwu: {
        headlines: [
          'uwu സഹായിക്കാൻ തയ്യാറാണ്!',
          'openamer-san ശ്രദ്ധിക്കുന്നു',
          '*ചെറിയ കീബോർഡ് ശബ്ദങ്ങൾ*',
          'നമുക്ക് ഒരുമിച്ച് കാര്യങ്ങൾ ശരിയാക്കാം!',
          'നിങ്ങളുടെ കമാൻഡിനായി കാത്തിരിക്കുന്നു!'
        ],
        bodies: [
          'ബഗ്ഗുള്ള ഒരു ഫയലോ ലക്ഷ്യമോ പേസ്റ്റ് ചെയ്യൂ~ ഞാൻ അത് വായിച്ച്, പാച്ച് ചെയ്ത്, ടെസ്റ്റ് ചെയ്യും, ഡിഫിൽ ചെറിയ പാദമുദ്രകൾക്കൊപ്പം owo',
          'ടാസ്ക് പറയൂ, അത് എത്ര ചെറുതാണെങ്കിലും~ ക്ലീൻ കമ്മിറ്റുകളും ജെന്റിൽ റിഫാക്റ്ററുകളും ഞാൻ വാഗ്ദാനം ചെയ്യുന്നു, nyuu~',
          'നിങ്ങളുടെ എറർ മെസ്സേജ് ഇവിടെ ഇടൂ! ഞാൻ കുറ്റവാളിയെ കണ്ടെത്തി, അത് പരിഹരിച്ച്, സന്തോഷകരമായ ഒരു ടെസ്റ്റ് സ്യൂട്ട് ബാക്കിവെക്കും owo',
          'ഒരു റിപ്പോ പാത്തോ ബഗ്ഗോ നൽകൂ, ഞാൻ അത് നോക്കിക്കൊള്ളാം uwu. മോശം കോഡിനോട് കണിശമായും നിങ്ങളോട് ദയയായും~',
          'എനിക്ക് ടെസ്റ്റുകൾ റൺ ചെയ്യാനും, ഫയലുകൾ എഡിറ്റ് ചെയ്യാനും, പ്ലീസ്-ലുക്ക് PR-കൾ തുറക്കാനും കഴിയും. ഒരു വാക്ക് പറഞ്ഞാൽ മതി, ഫ്രണ്ട് uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'നമ്മൾ ഇന്ന് എന്താണ് മാറ്റുന്നത്?',
        'നിങ്ങളുടെ മനസ്സിൽ എന്താണ്?',
        'OpenAmer എന്ത് നോക്കണം?',
        'നമ്മൾ എവിടെ നിന്ന് തുടങ്ങണം?',
        'എന്തിനാണ് ശ്രദ്ധ വേണ്ടത്?'
      ],
      bodies: [
        'ഒരു ബഗ്, ബ്രാഞ്ച്, പ്ലാൻ, അല്ലെങ്കിൽ ഏകദേശമായ ഒരു ആശയം അയയ്ക്കുക. ഞാൻ റിപ്പോ പരിശോധിക്കുകയും അതിനെ അടുത്ത കൃത്യമായ ഘട്ടമാക്കി മാറ്റുകയും ചെയ്യും.',
        'കോഡ്, ചോദ്യം, അല്ലെങ്കിൽ തടസ്സപ്പെട്ട ഭാഗം നൽകുക. മാറ്റങ്ങൾ വരുത്തുന്നതിന് മുൻപ് ഞാൻ സാഹചര്യം മനസ്സിലാക്കും.',
        'ടാസ്ക്, പരാജയപ്പെട്ട പാത്ത്, അല്ലെങ്കിൽ അപൂർണ്ണമായ പ്ലാൻ അയയ്ക്കുക. അതിനെ പ്രവർത്തനമാക്കി മാറ്റാൻ ഞാൻ സഹായിക്കാം.',
        'പ്രശ്നം, ലക്ഷ്യം, അല്ലെങ്കിൽ ഫയൽ നൽകുക. ഞാൻ ആദ്യം പരിശോധിക്കുകയും അടുത്ത ഘട്ടം കൃത്യമായി നിലനിർത്തുകയും ചെയ്യും.',
        'നിങ്ങളുടെ പക്കലുള്ള കോൺടെക്സ്റ്റ് അയയ്ക്കുക. അതിനെ ഒരു പ്ലാനായോ പരിഹാരമായോ മാറ്റാൻ ഞാൻ സഹായിക്കാം.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} മോഡ് പ്രവർത്തനക്ഷമമാണ്. നമ്മൾ എന്തിൽ പ്രവർത്തിക്കണം?',
        '${label} OpenAmer എന്ത് കാണണം?',
        '${label} മോഡ് തയ്യാറാണ്.',
        '${label} OpenAmer എന്ത് കൈകാര്യം ചെയ്യണം?',
        'നമ്മൾ എവിടെ നിന്ന് തുടങ്ങണം?'
      ],
      bodies: [
        'ടാസ്ക്, ഫയൽ, അല്ലെങ്കിൽ ഏകദേശമായ ഒരു ആശയം അയയ്ക്കുക. നിങ്ങളുടെ കോൺഫിഗർ ചെയ്ത വോയിസ് ഞാൻ ഉപയോഗിക്കും, ജോലി ഈ റിപ്പോയിൽ തന്നെ നിലനിർത്തും.',
        'കോൺടെക്സ്റ്റോ തടസ്സപ്പെട്ട ഭാഗമോ നൽകുക. നിങ്ങളുടെ കോൺഫിഗർ ചെയ്ത പേഴ്സണാലിറ്റിക്ക് അനുസരിച്ച് ഞാൻ മാറും.',
        'പ്രശ്നം, ഫയൽ, അല്ലെങ്കിൽ ആശയം അയയ്ക്കുക. നിങ്ങൾ കോൺഫിഗർ ചെയ്ത പേഴ്സണാലിറ്റി ഞാൻ പിന്തുടരും.',
        'ടാസ്ക് ഇവിടെ നൽകുക. ജോലി റിപ്പോയിൽ തന്നെ നിലനിർത്തും.',
        'എനിക്ക് കോൺടെക്സ്റ്റ് നൽകുക, ഞാൻ ${label} മോഡിൽ മറുപടി നൽകാം.'
      ]
    }
  },
  menu: {
    file: 'ഫയൽ',
    view: 'കാഴ്ച',
    agent: 'ഏജന്റ്',
    help: 'സഹായം',
    newSession: 'പുതിയ സെഷൻ',
    settings: 'ക്രമീകരണങ്ങൾ',
    sidebar: 'സൈഡ്ബാർ',
    fileBrowser: 'ഫയൽ ബ്രൗസർ',
    layoutEditor: 'ലേഔട്ട് എഡിറ്റർ',
    skills: 'കഴിവുകൾ',
    cron: 'ഷെഡ്യൂൾ ചെയ്ത ജോലികൾ',
    profiles: 'പ്രൊഫൈലുകൾ',
    agents: 'ഏജന്റുകൾ',
    artifacts: 'ആർട്ടിഫാക്ടുകൾ',
    keybinds: 'കീബോർഡ് കുറുക്കുവഴികൾ',
    about: 'OpenAmer-നെ കുറിച്ച്',
    search: 'തിരയുക',
    language: 'ഭാഷ',
    theme: 'തീം',
    themeLight: 'ലൈറ്റ്',
    themeDark: 'ഡാർക്ക്',
    themeSystem: 'സിസ്റ്റം'
  }
})
