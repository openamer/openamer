import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/fi'

// fi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fi = defineLocale({
  common: {
    apply: 'Käytä',
    back: 'Takaisin',
    save: 'Tallenna',
    saving: 'Tallennetaan…',
    cancel: 'Peruuta',
    change: 'Muuta',
    choose: 'Valitse',
    clear: 'Tyhjennä',
    close: 'Sulje',
    collapse: 'Tiivistä',
    confirm: 'Vahvista',
    connect: 'Yhdistä',
    connecting: 'Yhdistetään',
    continue: 'Jatka',
    copied: 'Kopioitu',
    copy: 'Kopioi',
    copyFailed: 'Kopiointi epäonnistui',
    delete: 'Poista',
    docs: 'Dokumentaatio',
    done: 'Valmis',
    error: 'Virhe',
    expand: 'Laajenna',
    failed: 'Epäonnistui',
    formatJson: 'Muotoile JSON',
    free: 'Ilmainen',
    loading: 'Ladataan…',
    notSet: 'Ei asetettu',
    refresh: 'Päivitä',
    remove: 'Poista',
    replace: 'Korvaa',
    retry: 'Yritä uudelleen',
    run: 'Suorita',
    send: 'Lähetä',
    set: 'Aseta',
    skip: 'Ohita',
    update: 'Päivitä',
    tryHint: term => `Kokeile: “${term}”`,
    on: 'Päällä',
    off: 'Pois'
  },
  fileMenu: {
    revealFinder: 'Näytä Finderissa',
    revealExplorer: 'Näytä Resurssienhallinnassa',
    revealFileManager: 'Avaa sisältävä kansio',
    revealInSidebar: 'Näytä tiedostopuussa',
    copyPath: 'Kopioi polku',
    copyRelativePath: 'Kopioi suhteellinen polku',
    rename: 'Nimeä uudelleen…',
    delete: 'Poista',
    renameTitle: 'Nimeä uudelleen',
    renameLabel: 'Uusi nimi',
    deleteTitle: name => `Poistetaanko ${name}?`,
    deleteBody: 'Se siirretään Roskakoriin — voit palauttaa sen sieltä.',
    pathCopied: 'Polku kopioitu'
  },
  boot: {
    ready: 'OpenAmer Desktop on valmis',
    desktopBootFailedWithMessage: message => `Työpöydän käynnistys epäonnistui: ${message}`,
    steps: {
      connectingGateway: 'Yhdistetään työpöydän yhdyskäytävään',
      loadingSettings: 'Ladataan OpenAmer-asetuksia',
      loadingSessions: 'Ladataan viimeaikaisia istuntoja',
      startingDesktopConnection: 'Käynnistetään työpöytäyhteyttä',
      startingOpenAmerDesktop: 'Käynnistetään OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmerin taustaprosessi päättyi.',
      backgroundExitedDuringStartup: 'OpenAmerin taustaprosessi päättyi käynnistyksen aikana.',
      backendStopped: 'Taustajärjestelmä pysähtyi',
      desktopBootFailed: 'Työpöydän käynnistys epäonnistui',
      gatewayConnectionLost: 'Yhteys yhdyskäytävään katkesi',
      gatewaySignInRequired: 'Vaaditaan kirjautuminen yhdyskäytävään',
      ipcBridgeUnavailable: 'Työpöydän IPC-silta ei ole käytettävissä.'
    },
    failure: {
      title: 'OpenAmeria ei voitu käynnistää',
      description:
        'Taustayhdyskäytävä ei käynnistynyt. Kokeile jotakin alla olevista palautusvaiheista. Mikään täällä ei poista keskustelujasi tai asetuksiasi.',
      remoteTitle: 'Vaaditaan kirjautuminen etäyhdyskäytävään',
      remoteDescription:
        'Etäyhdyskäytävä-istuntosi vanheni. Kirjaudu uudelleen sisään yhdistääksesi uudelleen. Mikään täällä ei poista keskustelujasi tai asetuksiasi.',
      retry: 'Yritä uudelleen',
      repairInstall: 'Korjaa asennus',
      useLocalGateway: 'Käytä paikallista yhdyskäytävää',
      gatewaySettings: 'Yhdyskäytävän asetukset',
      back: 'Takaisin',
      openLogs: 'Avaa lokit',
      repairHint: 'Korjaus suorittaa asennusohjelman uudelleen ja voi kestää muutaman minuutin uudella koneella.',
      remoteSignInHint: signInLabel =>
        `Kirjautuu ulos tallennetusta etäselainistunnosta ja avaa sitten ${signInLabel}. Käytä "Käytä paikallista yhdyskäytävää" palataksesi mukana toimitettuun taustajärjestelmään.`,
      signOutAndSignIn: 'Kirjaudu ulos ja sisään',
      remoteFailureHint:
        'Tarkista URL ja kirjautuminen yhdyskäytävän asetuksista tai vaihda paikalliseen yhdyskäytävään.',
      hideRecentLogs: 'Piilota viimeaikaiset lokit',
      showRecentLogs: 'Näytä viimeaikaiset lokit',
      signedInTitle: 'Kirjautunut',
      signedInMessage: 'Yhdistetään uudelleen etäyhdyskäytävään…',
      signInIncompleteTitle: 'Kirjautuminen kesken',
      signInIncompleteMessage: 'Kirjautumisikkuna sulkeutui ennen todennuksen päättymistä.',
      signInFailed: 'Kirjautuminen epäonnistui',
      signInToRemoteGateway: 'Kirjaudu etäyhdyskäytävään',
      signInWithProvider: provider => `Kirjaudu ${provider}-tilillä`,
      identityProvider: 'identiteettisi tarjoaja'
    }
  },
  notifications: {
    region: 'Ilmoitukset',
    hide: 'Piilota',
    show: 'Näytä',
    more: count => `${count} lisää ${count === 1 ? 'ilmoitus' : 'ilmoitukset'}`,
    clearAll: 'Tyhjennä kaikki',
    dismiss: 'Hylkää ilmoitus',
    details: 'Tiedot',
    copyDetail: 'Kopioi yksityiskohdat',
    copyDetailFailed: 'Ilmoituksen yksityiskohtia ei voitu kopioida',
    backendOutOfDateTitle: 'Taustajärjestelmä on vanhentunut',
    backendOutOfDateMessage:
      'OpenAmer-taustajärjestelmäsi on vanhempi kuin tämä työpöytäversio eikä välttämättä toimi oikein. Päivitä ne samoiksi.',
    installMethodUnsupportedTitle: 'Ei tuettu asennustapa',
    updateOpenAmer: 'Päivitä OpenAmer',
    updateReadyTitle: 'Päivitys valmis',
    updateReadyMessage: count => `${count} uusi ${count === 1 ? 'muutos' : 'muutokset'} saatavilla.`,
    seeWhatsNew: 'Katso uutuudet',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT vaatii ELEVENLABS_API_KEY-arvon.',
      elevenLabsRejectedKey: 'ElevenLabs hylkäsi API-avaimen (401).',
      gatewayAuthFailed: 'Yhdyskäytävän todennus epäonnistui — tarkista API_SERVER_KEY-arvosi.',
      methodNotAllowed:
        'Työpöydän taustajärjestelmä hylkäsi pyynnön (405 Method Not Allowed). Yritä käynnistää OpenAmer Desktop uudelleen.',
      microphonePermission: 'Mikrofonin käyttöoikeus evättiin.',
      openaiRejectedApiKey: 'OpenAI hylkäsi API-avaimen.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI hylkäsi API-avaimen (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS vaatii VOICE_TOOLS_OPENAI_KEY- tai OPENAI_API_KEY-arvon.'
    },
    voice: {
      configureSpeechToText: 'Määritä puhe tekstiksi -toiminto käyttääksesi äänitilaa.',
      couldNotStartSession: 'Ääniistuntoa ei voitu käynnistää',
      microphoneAccessDenied: 'Mikrofonin käyttö evättiin.',
      microphoneConstraintsUnsupported: 'Mikrofonin rajoituksia ei tueta tällä laitteella.',
      microphoneFailed: 'Mikrofonin virhe',
      microphoneInUse: 'Mikrofonia käyttää jo toinen sovellus.',
      microphonePermissionDenied: 'Mikrofonin käyttöoikeus evättiin.',
      microphoneStartFailed: 'Mikrofonin tallennusta ei voitu käynnistää.',
      microphoneUnsupported: 'Tämä ympäristö ei tue mikrofonin tallennusta.',
      noMicrophone: 'Mikrofonia ei löytynyt.',
      noSpeechDetected: 'Puhta ei havaittu',
      playbackFailed: 'Äänen toisto epäonnistui',
      recordingFailed: 'Äänen tallennus epäonnistui',
      transcriptionFailed: 'Äänen transkriptio epäonnistui',
      transcriptionUnavailable: 'Äänen transkriptio ei ole vielä saatavilla.',
      tryRecordingAgain: 'Yritä tallentaa uudelleen.',
      unavailable: 'Ääni ei ole käytettävissä'
    },
    native: {
      approvalTitle: 'Vaatii hyväksynnän',
      approveAction: 'Hyväksy',
      rejectAction: 'Hylkää',
      inputTitle: 'Vaatii syötteen',
      inputBody: 'OpenAmer odottaa vastaustasi.',
      turnDoneTitle: 'OpenAmer valmistui',
      turnDoneBody: 'Vastaus on valmis.',
      turnErrorTitle: 'Vuoro epäonnistui',
      backgroundDoneTitle: 'Taustatehtävä valmistui',
      backgroundFailedTitle: 'Taustatehtävä epäonnistui',
      creditsTitle: 'Krediitit'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ohjelmistorasterointi käytössä — etä näyttö havaittu (${reason}). GPU-kiihdytys on poistettu käytöstä välkkymisen estämiseksi.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-krediitit loppuivat',
    titleProvider: provider => `Krediitit loppuivat — ${provider}`,
    fallbackMessage: 'Tililläsi ei ole enää krediitejä. Lisää krediittejä jatkaaksesi.',
    openBilling: 'Avaa laskutus',
    addCredits: 'Lisää krediittejä',
    dismiss: 'Hylkää'
  },
  titlebar: {
    hideSidebar: 'Piilota sivupalkki',
    showSidebar: 'Näytä sivupalkki',
    search: 'Hae',
    searchTitle: 'Hae istuntoja, näkymiä ja toimintoja',
    swapSidebarSides: 'Vaihda sivupalkin puolta',
    swapSidebarSidesTitle: 'Vaihda istuntojen ja tiedostoselaimen puolet',
    hideRightSidebar: 'Piilota oikea sivupalkki',
    showRightSidebar: 'Näytä oikea sivupalkki',
    muteHaptics: 'Mykistä haptiikka',
    unmuteHaptics: 'Ota haptiikka käyttöön',
    openSettings: 'Avaa asetukset',
    openStarmap: 'Avaa muistikartta',
    openKeybinds: 'Pikanäppäimet',
    layoutEditor: 'Asettelueditori',
    layoutEditorTitle: 'Asettelueditori — ⌘-klikkaus nollaa asettelun',
    minimize: 'Pienennä',
    maximize: 'Suurenna',
    closeWindow: 'Sulje'
  },
  keybinds: {
    title: 'Näppäinoikotiet',
    subtitle: open => `Napsauta oikotietoa vaihtaaksesi sen · ${open} avaa tämän paneelin uudelleen.`,
    search: 'Hae oikotietoja…',
    rebind: 'Vaihda',
    reset: 'Palauta oletukseksi',
    resetAll: 'Palauta kaikki',
    pressKey: 'Paina näppäintä…',
    set: 'asetettu',
    conflictWith: label => `Sidottu myös ”${label}”`,
    categories: {
      composer: 'Kirjoituskenttä',
      profiles: 'Profiilit',
      session: 'Istunto',
      navigation: 'Navigointi',
      view: 'Näkymä'
    },
    actions: {
      'keybinds.openPanel': 'Avaa näppäinoikotiet',
      'nav.commandPalette': 'Avaa komentorivi',
      'nav.commandCenter': 'Avaa komentojen keskus',
      'nav.settings': 'Avaa asetukset',
      'nav.profiles': 'Avaa profiilit',
      'nav.skills': 'Avaa taidot',
      'nav.messaging': 'Avaa viestit',
      'nav.artifacts': 'Avaa artefaktit',
      'nav.cron': 'Avaa ajastetut työt',
      'nav.agents': 'Avaa agentit',
      'session.new': 'Uusi istunto',
      'session.newTab': 'Uusi istuntovälilehti',
      'session.newWindow': 'Uusi ikkuna',
      'session.next': 'Seuraava istunto',
      'session.prev': 'Edellinen istunto',
      'session.slot.1': 'Vaihda viimeisimpään istuntoon 1',
      'session.slot.2': 'Vaihda viimeisimpään istuntoon 2',
      'session.slot.3': 'Vaihda viimeisimpään istuntoon 3',
      'session.slot.4': 'Vaihda viimeisimpään istuntoon 4',
      'session.slot.5': 'Vaihda viimeisimpään istuntoon 5',
      'session.slot.6': 'Vaihda viimeisimpään istuntoon 6',
      'session.slot.7': 'Vaihda viimeisimpään istuntoon 7',
      'session.slot.8': 'Vaihda viimeisimpään istuntoon 8',
      'session.slot.9': 'Vaihda viimeisimpään istuntoon 9',
      'session.focusSearch': 'Hae istuntoja',
      'session.togglePin': 'Kiinnitä / irrota nykyinen istunto',
      'workspace.newWorktree': 'Uusi työpuu',
      'composer.focus': 'Kohdista kirjoituskenttään',
      'composer.modelPicker': 'Avaa mallivalitsin',
      'composer.voice': 'Aloita / lopeta äänikeskustelu',
      'view.toggleSidebar': 'Näytä / piilota istuntojen sivupalkki',
      'view.toggleRightSidebar': 'Vaihda tiedostoselaimen tila',
      'view.toggleReview': 'Vaihda tarkastuspaneelin tila',
      'view.showFiles': 'Näytä tiedostoselain',
      'view.showTerminal': 'Näytä/piilota pääte',
      'view.newTerminal': 'Uusi pääte',
      'view.nextTerminal': 'Seuraava pääte',
      'view.prevTerminal': 'Edellinen pääte',
      'view.closeTerminal': 'Sulje pääte',
      'view.terminalSelection': 'Lähetä päätteen valinta composerille',
      'view.closeTab': 'Sulje välilehti',
      'view.reopenTab': 'Avaa suljettu välilehti uudelleen',
      'view.flipPanes': 'Vaihda sivupalkin puoli',
      'appearance.toggleMode': 'Vaihda vaalea / tumma',
      'profile.default': 'Vaihda oletusprofiiliin',
      'profile.switch.1': 'Vaihda profiiliin 1',
      'profile.switch.2': 'Vaihda profiiliin 2',
      'profile.switch.3': 'Vaihda profiiliin 3',
      'profile.switch.4': 'Vaihda profiiliin 4',
      'profile.switch.5': 'Vaihda profiiliin 5',
      'profile.switch.6': 'Vaihda profiiliin 6',
      'profile.switch.7': 'Vaihda profiiliin 7',
      'profile.switch.8': 'Vaihda profiiliin 8',
      'profile.switch.9': 'Vaihda profiiliin 9',
      'profile.switch.10': 'Vaihda profiiliin 10',
      'profile.switch.11': 'Vaihda profiiliin 11',
      'profile.switch.12': 'Vaihda profiiliin 12',
      'profile.switch.13': 'Vaihda profiiliin 13',
      'profile.switch.14': 'Vaihda profiiliin 14',
      'profile.switch.15': 'Vaihda profiiliin 15',
      'profile.switch.16': 'Vaihda profiiliin 16',
      'profile.switch.17': 'Vaihda profiiliin 17',
      'profile.switch.18': 'Vaihda profiiliin 18',
      'profile.next': 'Seuraava profiili',
      'profile.prev': 'Edellinen profiili',
      'profile.toggleAll': 'Näytä/piilota kaikkien profiilien näkymä',
      'profile.create': 'Luo profiili',
      'composer.send': 'Lähetä viesti',
      'composer.newline': 'Lisää rivinvaihto',
      'composer.steer': 'Ohjaa käynnissä olevaa vuoroa',
      'composer.queue': 'Lisää viesti jonoon',
      'composer.sendQueued': 'Lähetä seuraava jonossa oleva vuoro',
      'composer.mention': 'Viittaa tiedostoihin, kansioihin, URL-osoitteisiin',
      'composer.slash': 'Kauttaviivakomentojen valikko',
      'composer.help': 'Pikaohje',
      'composer.history': 'Vaihda ponnahdusikkuna / historia',
      'composer.cancel': 'Sulje ponnahdusikkuna · peruuta ajo'
    }
  },
  language: {
    label: 'Kieli',
    description: 'Valitse työpöydän käyttöliittymän kieli.',
    saving: 'Tallennetaan kieltä…',
    saveError: 'Kielen päivittäminen epäonnistui',
    switchTo: 'Vaihda kieltä',
    searchPlaceholder: 'Hae kieliä…',
    noResults: 'Kieliä ei löytynyt'
  },
  settings: {
    closeSettings: 'Sulje asetukset',
    exportConfig: 'Vie asetukset',
    importConfig: 'Tuo asetukset',
    resetToDefaults: 'Palauta oletusarvot',
    resetConfirm: 'Palautetaanko kaikki asetukset OpenAmerin oletusarvoihin?',
    exportFailed: 'Vienti epäonnistui',
    resetFailed: 'Palautus epäonnistui',
    nav: {
      providers: 'Tarjoajat',
      providerAccounts: 'Tilit',
      providerApiKeys: 'API-avaimet',
      providerCustomEndpoints: 'Mukautetut päätepisteet',
      gateway: 'Yhdyskäytävä',
      apiKeys: 'Työkalut ja avaimet',
      keybinds: 'Pikanäppäimet',
      keysTools: 'Työkalut',
      keysSettings: 'Asetukset',
      mcp: 'MCP',
      archivedChats: 'Arkistoidut keskustelut',
      about: 'Tietoja',
      billing: 'Laskutus',
      notifications: 'Ilmoitukset',
      plugins: 'Liitännäiset',
      groups: {
        chat: 'Keskustelu ja vastaukset',
        connect: 'Käyttöoikeudet ja avaimet',
        behavior: 'Käyttäytyminen',
        surface: 'Käyttöliittymä',
        system: 'Järjestelmä'
      },
      appearanceViews: {
        display: 'Näyttö',
        language: 'Kieli',
        pet: 'Kumppani',
        theme: 'Teema'
      },
      modelViews: {
        main: 'Päämalli',
        fallback: 'Varamallit',
        auxiliary: 'Apumallit',
        subagents: 'Aliagentit',
        moa: 'Agenttien yhdistelmä'
      }
    },
    plugins: {
      title: 'Työpöytäliitännäiset',
      blurb:
        'Tähän sovellukseen ladatut käyttöliittymälaajennukset — mukana asennuksessa tai pudotettu desktop-plugins-kansioon (myös OpenAmerin kirjoittamat). Käytöstä poistaminen purkaa liitännäisen lennossa, ja muutos säilyy uudelleenkäynnistysten yli.',
      count: n => `${n} asennettu`,
      openFolder: 'Avaa liitännäiskansio',
      rescan: 'Skannaa uudelleen',
      reveal: 'Näytä tiedostonhallinnassa',
      enable: 'Ota käyttöön',
      disable: 'Poista käytöstä',
      failed: 'epäonnistui',
      empty: 'Työpöytälaajennuksia ei ole vielä asennettu.',
      kinds: {
        bundled: 'mukana toimitettu',
        disk: 'levyllä',
        runtime: 'ajonaika'
      },
      manage: 'Hallitse agentti-lisäosia'
    },
    notifications: {
      title: 'Ilmoitukset',
      intro:
        'Omat työpöytäilmoitukset, erillisinä sovelluksen sisäisistä ilmoituspalkeista. Ne ovat laittekohtaisia — jokainen tietokone säilyttää omat asetuksensa.',
      enableAll: 'Ota ilmoitukset käyttöön',
      enableAllDesc: 'Pääkytkin. Poista tämä käytöstä, niin kaikki alla olevat ilmoitukset mykistyvät.',
      focusedHint: 'Valmistumisilmoitukset näkyvät vain, kun OpenAmer on taustalla.',
      kinds: {
        approval: {
          label: 'Hyväksyntä tarvitaan',
          description: 'Komento odottaa hyväksyntää tai hylkämistä.'
        },
        input: {
          label: 'Syötettä tarvitaan',
          description: 'OpenAmer esitti kysymyksen tai tarvitsee salasanan tai salaisen avaimen.'
        },
        turnDone: {
          label: 'Vastaus valmis',
          description: 'Vuoro päättyi, kun OpenAmer oli taustalla.'
        },
        turnError: {
          label: 'Vuoro epäonnistui',
          description: 'Vuoro päättyi virheeseen.'
        },
        backgroundDone: {
          label: 'Taustatehtävä valmis',
          description: 'Taustalla suoritettu päätekomento valmistui.'
        },
        credits: {
          label: 'Krediittihälytykset',
          description: 'Krediittien käyttö on keskeytetty tai palautettu.'
        }
      },
      test: 'Lähetä testi-ilmoitus',
      testTitle: 'OpenAmer',
      testBody: 'Ilmoitukset toimivat.',
      testSent:
        'Testi lähetetty. Jos mitään ei näy, tarkista käyttöjärjestelmän ilmoitusoikeudet ja Keskittyminen/Älä häiritse.',
      testUnsupported: 'Tämä järjestelmä ei tue natiiveja ilmoituksia.',
      completionSoundTitle: 'Valmistumisääni',
      completionSoundDesc: 'Toistetaan, kun agentin vuoro päättyy. Valitse esiasetus ja esikatsele sitä tässä.',
      completionSoundPreview: 'Esikatsele'
    },
    sections: {
      model: 'Malli',
      chat: 'Keskustelu',
      appearance: 'Ulkoasu',
      workspace: 'Työtila',
      safety: 'Turvallisuus',
      memory: 'Muisti ja konteksti',
      voice: 'Ääni',
      advanced: 'Lisäasetukset'
    },
    searchPlaceholder: {
      about: 'Tietoja OpenAmer Desktopista',
      config: 'Hae asetuksia...',
      gateway: 'Yhdyskäytävän yhteys...',
      keys: 'Hae API-avaimia...',
      mcp: 'Hae MCP-palvelimia...',
      sessions: 'Hae arkistoituja istuntoja...'
    },
    modeOptions: {
      light: {
        label: 'Vaalea',
        description: 'Vaaleat pinnat'
      },
      dark: {
        label: 'Tumma',
        description: 'Vähän häikäisevä työtila'
      },
      system: {
        label: 'Järjestelmä',
        description: 'Noudata järjestelmän ulkoasua'
      }
    },
    appearance: {
      title: 'Ulkoasu',
      intro:
        'Nämä ovat vain työpöydän näyttöasetuksia. Tila ohjaa kirkkautta; teema ohjaa korostuspalettia ja keskustelun tyyliä.',
      colorMode: 'Väritila',
      colorModeDesc: 'Valitse kiinteä tila tai anna OpenAmerin noudattaa järjestelmäasetusta.',
      toolViewTitle: 'Työkalukutsujen näyttö',
      toolViewDesc: 'Tuote piilottaa työkalujen raakadatan; Tekninen näyttää koko syötön/tulosteen.',
      uiScaleTitle: 'Käyttöliittymän skaala',
      uiScaleDesc: (percent: number) =>
        `Skaalaa tekstiä ja ohjaimia koko sovelluksessa. Cmd/Ctrl +, - ja 0 toimii myös. Nykyinen: ${percent} %.`,
      translucencyTitle: 'Ikkunan läpinäkyvyys',
      translucencyDesc: 'Näe työpöytäsi koko ikkunan läpi. Vain macOS ja Windows.',
      backdropTitle: 'Keskustelun tausta',
      backdropDesc: 'Haalea patsaskuva keskustelun takana.',
      embedsTitle: 'Upotetut sisällöt',
      embedsDesc:
        'Rich-esikatselut ladataan kolmansien osapuolten sivustoilta (YouTube, X, …). Kysy näyttää paikkamerkin, kunnes sallit kunkin; Aina lataa ne automaattisesti; Pois pitää pelkät linkit.',
      embedsAsk: 'Kysy',
      embedsAlways: 'Aina',
      embedsOff: 'Pois',
      embedsReset: (count: number) => `Nollaa ${count} sallittu ${count === 1 ? 'palvelu' : 'palvelut'}`,
      product: 'Tuote',
      productDesc: 'Ystävällinen työkalutoiminta tiiviillä yhteenvetoilla.',
      technical: 'Tekninen',
      technicalDesc: 'Sisältää raakat argumentit/tulokset ja matalan tason yksityiskohdat.',
      themeTitle: 'Teema',
      themeDesc: 'Vain työpöytäpaletit. Valittu tila levitetään sen päälle.',
      themeProfileNote: profile => `Tallennettu profiilille ${profile} — jokainen profili säilyttää oman teemansa.`,
      installTitle: 'Asenna VS Codesta',
      installDesc:
        'Liitä Marketplace-laajennuksen tunnus (esim. dracula-theme.theme-dracula) muuntaaksesi sen väriteeman työpöytäpaletiksi.',
      installPlaceholder: 'julkaisija.laajennus',
      installButton: 'Asenna',
      installing: 'Asennetaan…',
      installError: 'Teemaa ei voitu asentaa.',
      installed: name => `Asennettiin “${name}”.`,
      removeTheme: 'Poista teema',
      importedBadge: 'Tuotu',
      pet: {
        title: 'Lemmikki',
        intro:
          'Hanki animoitu petdex-maskotti, joka leijuu sovelluksen päällä ja reagoi OpenAmerin toimintaan — juoksee työkalujen suorituksen aikana, juhlii onnistumisissa ja murehtii virheissä.',
        restartHint:
          'Lemmikit vaativat nopean uudelleenkäynnistyksen — sovellus käynnistettiin ennen tämän ominaisuuden lisäämistä. Sulje ja avaa OpenAmer uudelleen, ja palaa sitten tänne.',
        on: 'Päällä',
        off: 'Poissa',
        scaleTitle: 'Koko',
        scaleDesc: 'Muuta leijuvan maskotin kokoa. Muutos vaikuttaa välittömästi kaikkialla.',
        roamTitle: 'Vaeltelu',
        roamDesc: 'Anna lemmikin vaeltaa ikkunassa itsenäisesti tyhjäkäynnin aikana.',
        chooseTitle: 'Valitse lemmikki',
        chooseDesc: 'Valitseminen asentaa lemmikin (tarvittaessa) ja aktivoi sen.',
        searchPlaceholder: 'Etsi lemmikkejä…',
        unreachable: 'Petdex-galleriaan ei saada yhteyttä. Tarkista yhteys ja avaa tämä sivu uudelleen.',
        noMatch: query => `Ei lemmikkejä, jotka vastaavat hakua "${query}".`,
        installedTag: 'asennettu',
        generatedTag: 'Luotu',
        countCapped: (cap, total) => `Näytetään ${cap} / ${total} — kirjoita rajataksesi tuloksia.`,
        count: n => `${n} ${n === 1 ? 'lemmikki' : 'lemmikit'}.`,
        uninstall: name => `Poista asennus ${name}`,
        delete: name => `Poista ${name}`,
        deleteTitle: name => `Poistetaanko ${name}?`,
        deleteBody: 'Tämä poistaa lemmikin pysyvästi — sitä ei voi asentaa uudelleen.',
        deleteConfirm: 'Poista',
        rename: name => `Nimeä ${name} uudelleen`,
        renameTitle: 'Nimeä lemmikki uudelleen',
        renamePlaceholder: 'Anna lemmikille nimi',
        renameSave: 'Tallenna',
        exportPet: name => `Vie ${name}`,
        adoptFailed: slug => `Lemmikkiä ${slug} ei voitu adoptoida`,
        uninstallFailed: slug => `Kohteen ${slug} asennuksen poisto epäonnistui`,
        renameFailed: slug => `Kohteen ${slug} uudelleennimeäminen epäonnistui`,
        exportFailed: slug => `Kohteen ${slug} vienti epäonnistui`,
        noneAvailable: 'Ei käynnistettäviä lemmikkejä juuri nyt.',
        turnOnFailed: 'Petin päälle kytkeminen epäonnistui.',
        turnOffFailed: 'Petin pois päältä kytkeminen epäonnistui.'
      },
      themeDescriptions: {
        cyberpunk: 'Neonvihreä mustalla — matriisipääte',
        ember: 'Lämmin karmiininpunainen ja pronssi — ahjotunnelma',
        midnight: 'Syvä sinivioletti viileillä korostuksilla',
        mono: 'Puhdas harmaasävy — minimaalinen ja keskittynyt',
        openamer: 'Lasi-tyyliset neutraalit OpenAmerin sinisillä korostuksilla',
        'openamer-2026': 'Neutraaleja harmaita, lähes mustia toimintoja, pilleriä soittaja — 2026:n standardi',
        slate: 'Viileä lohikäärme sininen — keskittynyt kehittäjäteema',
        'openamer-2027': 'Kerroksittainen paperikangas, obsidiaaninmusta, yksi sininen signaali — vuoden 2027 standardi'
      },
      themeSearchPlaceholder: 'Etsi teemat tai VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace -lähteestä'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer-työpöytä',
      version: value => `Versio ${value}`,
      versionUnavailable: 'Versio ei saatavilla',
      updates: 'Päivitykset',
      checkNow: 'Tarkista nyt',
      checking: 'Tarkistetaan…',
      seeWhatsNew: 'Katso uutuudet',
      updateNow: 'Päivitä nyt',
      releaseNotes: 'Julkaisutiedot',
      onLatest: 'Käytät uusinta versiota.',
      installing: 'Päivitystä asennetaan juuri nyt.',
      cantUpdate: 'Tämä kooste ei voi päivittää itseään sovelluksen sisältä.',
      cantReach: 'Emme voineet tavoittaa päivityspalvelinta.',
      tapCheck: 'Napauta "Tarkista nyt" hakeaksesi päivityksiä.',
      updateReady: count => `Uusi päivitys on valmis (${count} ${count === 1 ? 'muutos' : 'muutokset'} mukana).`,
      lastChecked: age => `Viimeksi tarkistettu ${age}`,
      justNowSuffix: ' · juuri nyt',
      automaticUpdates: 'Automaattiset päivitykset',
      automaticUpdatesDesc:
        'OpenAmer tarkistaa päivitykset automaattisesti taustalla ja ilmoittaa, kun sellainen on valmis.',
      branchCommit: (branch, commit) => `Haara ${branch} · Sitoumus ${commit}`,
      never: 'ei koskaan',
      justNow: 'juuri nyt',
      minAgo: count => `${count} min sitten`,
      hoursAgo: count => `${count} tuntia sitten`,
      daysAgo: count => `${count} päivää sitten`
    },
    config: {
      none: 'Ei mitään',
      noneParen: '(ei mitään)',
      builtinOnly: 'Vain sisäänrakennettu',
      notSet: 'Ei asetettu',
      commaSeparated: 'pilkulla erotetut arvot',
      loading: 'Ladataan OpenAmer-asetuksia...',
      emptyTitle: 'Ei määritettäviä asetuksia',
      emptyDesc: 'Tässä osassa ei ole säädettäviä asetuksia.',
      failedLoad: 'Asetusten lataus epäonnistui',
      autosaveFailed: 'Automaattinen tallennus epäonnistui',
      imported: 'Asetukset tuotiin',
      invalidJson: 'Virheellinen asetus-JSON',
      keepAwakeTitle: 'Pidä tietokone hereillä',
      keepAwakeDesc:
        'Estä koneen siirtyminen lepotilaan, jotta pitkät tai yöttäiset ajot jatkuvat. Näyttö voi silti himmetä.'
    },
    credentials: {
      pasteKey: 'Liitä avain',
      pasteLabelKey: label => `Liitä ${label} avain`,
      optional: 'Valinnainen',
      enterValueFirst: 'Syötä ensin arvo.',
      couldNotSave: 'Tunnistetietojen tallennus epäonnistui.',
      remove: 'Poista',
      getKey: 'Hanki avain',
      saving: 'Tallennetaan'
    },
    envActions: {
      actionsFor: label => `Toiminnot kohteelle ${label}`,
      credentialActions: 'Tunnistetietojen toiminnot',
      manageInKeys: 'Hallinnoi API-avaimissa',
      docs: 'Dokumentaatio',
      hideValue: 'Piilota arvo',
      revealValue: 'Näytä arvo',
      replace: 'Korvaa',
      set: 'Aseta',
      clear: 'Tyhjennä'
    },
    gateway: {
      loading: 'Ladataan yhdyskäytävän asetuksia...',
      unavailableTitle: 'Yhdyskäytävän asetukset eivät ole saatavilla',
      unavailableDesc: 'Työpöydän IPC-silta ei tarjoa yhdyskäytävän asetuksia.',
      title: 'Yhdyskäytäväyhteys',
      envOverride: 'Ympäristömuuttujan ohitus',
      intro:
        'OpenAmer Desktop käynnistää oman paikallisen yhdyskäytävän oletuksena. Käytä etäyhdyskäytävää, kun haluat tämän sovelluksen ohjaavan jo käynnissä olevaa OpenAmer-taustaosaa toisella koneella tai luotetun välityspalvelimen takana. Valitse alta profiili, jolle annetaan oma etäisäntä.',
      appliesTo: 'Koskee',
      allProfiles: 'Kaikki profiilit',
      defaultConnection: 'Oletusyhteys jokaiselle profiilille, jolla ei ole omaa ohitusta.',
      profileConnection: profile =>
        `Yhteys, jota käytetään vain, kun “${profile}” on aktiivinen profiili. Valitse Käytä oletusyhdyskäytävää poistaaksesi sen ohituksen.`,
      envOverrideTitle: 'Ympäristömuuttujat ohjaavat tätä työpöytäistuntoa.',
      envOverrideDesc:
        'Tyhjennä OPENAMER_DESKTOP_REMOTE_URL ja OPENAMER_DESKTOP_REMOTE_TOKEN käyttääksesi alla tallennettua asetusta.',
      modeTitle: 'Yhteystila',
      localTitle: 'Paikallinen yhdyskäytävä',
      localDesc: 'Käynnistä yksityinen OpenAmer-taustapalvelu localhostissa. Tämä on oletus ja toimii offline-tilassa.',
      inheritTitle: 'Käytä oletusyhdyskäytävää',
      inheritDesc: 'Poista tämän profiilin ohitus ja käytä oletusyhteyttä.',
      remoteTitle: 'Etäyhdyskäytävä',
      remoteDesc: 'Yhdistä tämä työpöytäkuori etäiseen OpenAmer-taustaosaan.',
      remoteAuthHint:
        'Isännöidyt yhdyskäytävät käyttävät OAuthia tai käyttäjätunnusta ja salasanaa; itse isännöidyt voivat käyttää istuntotunnistetta.',
      cloudTitle: 'OpenAmer-pilvi',
      cloudDesc: 'Kirjaudu kerran OpenAmer Cloudiin ja valitse tilisi agentit — URL-osoitetta ei tarvitse liittää.',
      cloudSignInTitle: 'OpenAmer-pilvi',
      cloudSignIn: 'Kirjaudu OpenAmer Cloudiin',
      cloudSignedIn: 'Kirjauduttu OpenAmer Cloudiin',
      cloudNeedsSignIn: 'Kirjaudu OpenAmer Cloudiin ja löydä tilisi agentit.',
      cloudSignedInDesc: 'Olet kirjautunut sisään. Valitse agentti alta; istunto päivittyy automaattisesti.',
      cloudAgentsTitle: 'Agenttisi',
      cloudOrgPickerTitle: 'Valitse organisaatio',
      cloudOrgSelect: 'Valitse',
      cloudOrgChange: 'Vaihda organisaatio',
      cloudOrgRole: role => `Rooli: ${role}`,
      cloudLoadingAgents: 'Ladataan agenttejasi…',
      cloudNoAgents: {
        before: 'Tältä tililtä ei löytynyt agentteja. Luo agentti ',
        linkText: 'OpenAmer-portaali',
        after: ' ja päivitä sitten.'
      },
      cloudRefresh: 'Päivitä',
      cloudConnect: 'Yhdistä',
      cloudConnecting: 'Yhdistetään…',
      cloudDiscoverFailed: 'OpenAmer Cloud -agenttejasi ei voitu ladata',
      cloudConnectFailed: 'Agenttiin ei saatu yhteyttä',
      cloudSignInFailed: 'OpenAmer Cloud -kirjautuminen epäonnistui',
      cloudSignedOutTitle: 'Kirjauduttu ulos OpenAmer Cloud -palvelusta',
      cloudSignedOutMessage: 'OpenAmer Cloud -istunto tyhjennetty.',
      cloudConnectedTitle: 'Yhdistetty',
      cloudConnectedPill: 'Yhdistetty',
      cloudConnectedTo: name => `Yhdistetty kohteeseen ${name}.`,
      cloudAgentProvisioning: 'Otetaan käyttöön…',
      cloudStatusLabel: status => `Tila: ${status}`,
      remoteUrlTitle: 'Etä-URL',
      remoteUrlDesc:
        'Etähallintapaneelin taustajärjestelmän perus-URL. Polun etuliitteet ovat tuettuja, esimerkiksi /openamer.',
      probing: 'Tarkistetaan, miten tämä yhdyskäytävä todentaa…',
      probeError: 'Yhdyskäytävään ei vielä saatu yhteyttä. Tarkista URL — todennusmenetelmä ilmestyy, kun se vastaa.',
      signedIn: 'Kirjauduttu sisään',
      signIn: 'Kirjaudu sisään',
      signOut: 'Kirjaudu ulos',
      signInWith: provider => `Kirjaudu sisään palvelun ${provider} kautta`,
      authTitle: 'Todennus',
      authSignedInPassword:
        'Tämä yhdyskäytävä käyttää käyttäjätunnusta ja salasanaa. Olet kirjautunut sisään; istunto päivittyy automaattisesti.',
      authSignedInOauth:
        'Tämä yhdyskäytävä käyttää OAuthia. Olet kirjautunut sisään; istunto päivittyy automaattisesti.',
      authNeedsPassword:
        'Tämä yhdyskäytävä käyttää käyttäjätunnusta ja salasanaa. Kirjaudu sisään valtuuttaaksesi tämän työpöytäsovelluksen.',
      authNeedsOauth: provider =>
        `Tämä yhdyskäytävä käyttää OAuthia. Kirjaudu sisään palvelun ${provider} kautta valtuuttaaksesi tämän työpöytäsovelluksen.`,
      tokenTitle: 'Istuntotunnus',
      tokenDesc:
        'REST- ja WebSocket-käyttöön käytettävä hallintapaneelin istuntotunnus. Jätä tyhjäksi säilyttääksesi tallennetun tunnuksen.',
      existingToken: value => `Nykyinen tunnus ${value}`,
      savedToken: 'tallennettu',
      pasteSessionToken: 'Liitä istuntotunnus',
      testRemote: 'Testaa etäyhteys',
      saveForRestart: 'Tallenna seuraavaa käynnistystä varten',
      saveAndReconnect: 'Tallenna ja yhdistä uudelleen',
      diagnostics: 'Diagnostiikka',
      diagnosticsDesc: 'Näytä desktop.log tiedostohallinnassa — hyödyllinen, kun yhdyskäytävä ei käynnisty.',
      openLogs: 'Avaa lokit',
      incompleteTitle: 'Etäyhdyskäytävä puutteellinen',
      incompleteSignIn: 'Anna etä-URL ja kirjaudu sisään ennen etäyhteyteen vaihtamista.',
      incompleteToken: 'Anna etä-URL ja istuntotunnus ennen etäyhteyteen vaihtamista.',
      incompleteSignInTest: 'Anna etä-URL ja kirjaudu sisään ennen testaamista.',
      incompleteTokenTest: 'Anna etä-URL ja istuntotunnus ennen testaamista.',
      enterUrlFirst: 'Anna ensin etä-URL.',
      restartingTitle: 'Yhdyskäytävän yhteys käynnistyy uudelleen',
      savedTitle: 'Yhdyskäytävän asetukset tallennettu',
      restartingMessage: 'OpenAmer Desktop yhdistää uudelleen tallennetuin asetuksin — komentotulkki pysyy auki.',
      savedMessage: 'Tallennettu seuraavaa käynnistystä varten.',
      connectedTo: (baseUrl, version) => `Yhdistetty ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Etäyhdyskäytävä tavoitettavissa',
      signedOutTitle: 'Kirjauduttu ulos',
      signedOutMessage: 'Etäyhdyskäytävän istunto tyhjennetty.',
      failedLoad: 'Yhdyskäytävän asetusten lataus epäonnistui',
      signInFailed: 'Kirjautuminen epäonnistui',
      signOutFailed: 'Uloskirjautuminen epäonnistui',
      testFailed: 'Etäyhdyskäytävän testi epäonnistui',
      applyFailed: 'Yhdyskäytävän asetuksia ei voitu ottaa käyttöön',
      saveFailed: 'Yhdyskäytävän asetuksia ei voitu tallentaa',
      sshTitle: 'Yhdistä SSH:lla',
      sshDesc:
        'OpenAmer käynnistetään etäkoneella SSH:n kautta ja tunneloidaan tähän sovellukseen — sinun ei tarvitse käynnistää tai paljastaa mitään itse. Edellyttää toimivaa avainpohjaista SSH-yhteyttä isäntään.',
      sshTrustHint: 'Ensimmäinen esitetty isäntäavain hyväksytään ja kiinnitetään; myöhemmät muutokset hylätään.',
      sshHostTitle: 'Isäntä',
      sshHostDesc: 'käyttäjä@isäntä tai Host-alias tiedostosta ~/.ssh/config.',
      sshHostPick: 'Valitse isäntä…',
      sshHostPickTitle: 'Isäntä',
      sshHostPickDesc: 'Host-alias tiedostosta ~/.ssh/config tai Mukautettu kirjoittaaksesi sen itse.',
      sshHostCustom: 'Mukautettu (syötä käsin)…',
      sshUserTitle: 'Käyttäjä',
      sshUserDesc: 'Tyhjä = ~/.ssh/config tai nykyinen käyttäjäsi.',
      sshUserPlaceholder: 'tiedostosta ~/.ssh/config',
      sshPortTitle: 'Portti',
      sshPortDesc: 'Tyhjä = 22 tai ~/.ssh/config-tiedoston portti.',
      sshKeyTitle: 'Identiteettitiedosto',
      sshKeyDesc: 'Yksityisen avaimen polku. Tyhjä = ssh-agent tai ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmerin polku (valinnainen)',
      sshOpenAmerPathDesc: 'Etä-OpenAmer-binääritiedoston täysi polku. Tyhjä = automaattinen tunnistus.',
      sshOpenAmerPathPlaceholder: 'Automaattitunnistus',
      sshTestConnection: 'Testaa SSH',
      sshConnect: 'Yhdistä',
      sshButtonsHint: 'Tallennus astuu voimaan seuraavalla käynnistyksellä. Yhdistä yhdistää uudelleen heti.',
      sshReachable: (host, platform) => `Tavoitettavissa: ${host} (${platform}) — OpenAmer löytyi`,
      sshIncompleteHost: 'Anna SSH-isäntä ennen yhdistämistä.',
      sshErrUnreachable: 'Kyseiseen isäntään ei saatu SSH-yhteyttä. Tarkista isäntä, portti ja verkko.',
      sshErrAuth:
        'SSH-todennus epäonnistui. Lataa avaimesi ssh-agenttiin (ssh-add) tai aseta IdentityFile tiedostoon ~/.ssh/config — OpenAmer suorittaa ssh:n ei-interaktiivisesti.',
      sshErrHostKey:
        'Isäntäavain on MUUTTUNUT viime yhdistämisen jälkeen. Varmista, että tämä on odotettua, ja suorita sitten ssh-keygen -R <host> ja yhdistä uudelleen.',
      sshErrNotInstalled:
        'OpenAmeria ei ole asennettu etäisäntään. Asenna se sinne (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) tai aseta OpenAmerin polku.',
      sshErrPlatform: 'Ei-tuettu etäalusta. OpenAmer Desktopin SSH-tila tukee Linux-, macOS- ja Windows-etäisäntiä.',
      sshErrTimeout: 'SSH-yhteys aikakatkaistiin. Isäntä voi olla tavoittamattomissa tai lepotilassa.',
      sshErrUpdateRequired: 'Päivitä etäisännän OpenAmer ennen Desktop SSH -yhteyttä.',
      sshErrUnknown: 'SSH-yhteys epäonnistui.'
    },
    keys: {
      loading: 'Ladataan API-avaimia ja tunnistetietoja...',
      failedLoad: 'API-avainten lataus epäonnistui',
      empty: 'Tähän luokkaan ei ole vielä määritetty mitään.'
    },
    mcp: {
      loading: 'Ladataan MCP-palvelimia...',
      failedLoad: 'MCP-määrityksen lataus epäonnistui',
      nameRequiredTitle: 'Nimi vaaditaan',
      nameRequiredMessage: 'Anna tälle MCP-palvelimelle määritysavain.',
      objectRequired: 'Palvelimen määrityksen on oltava JSON-objekti',
      invalidJson: 'Virheellinen MCP JSON',
      saveFailed: 'Tallennus epäonnistui',
      removeFailed: 'Poistaminen epäonnistui',
      gatewayUnavailableTitle: 'Yhdyskäytävä ei ole käytettävissä',
      gatewayUnavailableMessage: 'Yhdistä yhdyskäytävä uudelleen ennen MCP:n uudelleenlatausta.',
      reloadedTitle: 'MCP-työkalut ladattu uudelleen',
      reloadedMessage: 'Uudet työkaluskeemat tulevat voimaan uusissa vuoroissa.',
      reloadFailed: 'MCP:n uudelleenlataus epäonnistui',
      savedTitle: 'MCP-palvelin tallennettu',
      savedMessage: name => `${name} tulee voimaan MCP:n uudelleenlatauksen jälkeen.`,
      newServer: 'Uusi palvelin',
      reload: 'Lataa MCP uudelleen',
      reloading: 'Ladataan uudelleen...',
      emptyTitle: 'Ei MCP-palvelimia',
      emptyDesc: 'Lisää stdio- tai HTTP-palvelin, jotta MCP-työkalut ovat saatavilla.',
      disabled: 'ei käytössä',
      editServer: 'Muokkaa palvelinta',
      name: 'Nimi',
      serverJson: 'Palvelimen JSON',
      remove: 'Poista',
      saveServer: 'Tallenna palvelin',
      test: 'Testaa yhteys',
      testing: 'Testataan...',
      testOk: count => `Yhdistetty — ${count} ${count === 1 ? 'työkalu' : 'työkalut'} saatavilla`,
      testFailed: 'Yhteys epäonnistui',
      enableServer: name => `Ota ${name} käyttöön`,
      disableServer: name => `Poista ${name} käytöstä`,
      serverEnabled: name => `${name} käytössä — koskee uusia istuntoja.`,
      serverDisabled: name => `${name} poistettu käytöstä — koskee uusia istuntoja.`,
      toggleFailed: name => `Kohteen ${name} tilan vaihto epäonnistui`,
      tabServers: 'Palvelimet',
      tabCatalog: 'Luettelo',
      catalogLoading: 'Ladataan MCP-luetteloa...',
      catalogLoadFailed: 'MCP-luettelon lataus epäonnistui',
      catalogEmpty: 'Luettelossa ei ole merkintöjä.',
      catalogInstalled: 'Asennettu',
      catalogEnabled: 'Käytössä',
      catalogNeedsInstall: 'Vaatii koontamisen',
      catalogInstall: 'Asenna',
      catalogInstalling: 'Asennetaan...',
      catalogInstallStarted: name => `Asennetaan ${name}... koskee uusia istuntoja, kun valmistuu.`,
      catalogInstallFailed: name => `Kohteen ${name} asennus epäonnistui`,
      catalogEnvPrompt: name => `${name} vaatii tunnistetiedot`,
      catalogEnvRequired: 'Täytä vaaditut arvot ennen asennusta.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} käytössä`,
      statusConnecting: 'Yhdistetään…',
      statusNeedsAuth: 'Vaatii todennuksen',
      statusError: 'Virhe',
      statusOff: 'Pois',
      allServers: 'Kaikki palvelimet',
      authenticatedTitle: 'Todennettu',
      authenticatedMessage: (server, count) => `${server}: ${count} työkalua`,
      waitingForBrowser: 'Odotetaan selainta…',
      authenticate: 'Todenna',
      unsavedConnect: 'Tallentamatta — tallenna mcp.json yhdistääksesi.',
      enableTool: tool => `Ota käyttöön ${tool}`,
      disableTool: tool => `Poista käytöstä ${tool}`,
      noOutput: 'Ei vielä tulostetta.'
    },
    model: {
      loading: 'Ladataan mallin kokoonpanoa...',
      appliesDesc:
        'Koskee uusia istuntoja. Vaihda aktiivisen keskustelun malli lennossa viestikentän mallivalitsimella.',
      provider: 'Palveluntarjoaja',
      model: 'Malli',
      applying: 'Otetaan käyttöön...',
      defaultsLabel: 'Oletukset',
      reasoning: 'Päättely',
      reasoningOff: 'Pois',
      defaultsFailed: 'Mallien oletusten tallennus epäonnistui',
      auxiliaryTitle: 'Apumallit',
      resetAllToMain: 'Palauta kaikki päämalliin',
      auxiliaryDesc: 'Aputehtävät käyttävät oletuksena päämallia. Määritä tehtävälle oma malli ohittaaksesi oletuksen.',
      setToMain: 'Aseta päämalliksi',
      change: 'Vaihda',
      autoUseMain: 'automaattinen · käytä päämallia',
      providerDefault: '(palveluntarjoajan oletus)',
      fallbackAdd: 'Lisää varamalli',
      fallbackEmpty: 'Ei varamalleja — oletusmallia käytetään, ellei se epäonnistu.',
      notInCatalog: 'ei ole tämän palveluntarjoajan malliluettelossa — kutsut voivat siirtyä varamalliin.',
      tasks: {
        vision: {
          label: 'Näkö',
          hint: 'Kuva-analyysi'
        },
        web_extract: {
          label: 'Web-uutto',
          hint: 'Sivun tiivistys'
        },
        compression: {
          label: 'Pakkaus',
          hint: 'Kontekstin tiivistäminen'
        },
        skills_hub: {
          label: 'Taitokeskus',
          hint: 'Taitohaku'
        },
        approval: {
          label: 'Hyväksyntä',
          hint: 'Älykäs automaattihyväksyntä'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP-työkalureititys'
        },
        title_generation: {
          label: 'Otsikon luonti',
          hint: 'Istunnon otsikot'
        },
        curator: {
          label: 'Kuraattori',
          hint: 'Taitojen käytön tarkistus'
        }
      },
      moaDesc:
        'Määritä nimettyjä esiasetuksia, jotka näkyvät malleina Agenttien sekoituksen tarjoajan alla. Aggregaattori on toimiva malli - se suorittaa jokaisen työkalun silmukan askeleen ja suurin osa suorituskustannuksista laskutetaan tarjoajalle.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'tehtävä' : 'tehtävät'} (${names}) ajetaan edelleen kohteessa ${provider}, ei päämallissasi.`,
      otherProviders: 'muita tarjoajia',
      setDefault: 'Aseta oletus',
      addPreset: 'Lisää esiasetus',
      addReference: 'Lisää viittausmalli',
      aggregator: 'Aggregaattori'
    },
    providers: {
      connectAccount: 'Yhdistä tili',
      haveApiKey: 'Onko sinulla API-avain?',
      intro:
        'Kirjaudu sisään tilauksella — ei API-avainta kopioitavaksi. OpenAmer hoitaa selaimen kirjautumisen puolestasi tässä sovelluksessa.',
      connected: 'Yhdistetty',
      collapse: 'Kokoa',
      connectAnother: 'Yhdistä toinen palveluntarjoaja',
      otherProviders: 'Muut palveluntarjoajat',
      disconnect: 'Katkaise yhteys',
      disconnectInTerminal: 'Katkaise yhteys (suorittaa poistokomennon terminaalissa)',
      removeConfirm: provider => `Poista ${provider}?`,
      removeExternalGeneric: provider => `${provider} hallitaan omalla CLI:llä — poista se sieltä.`,
      removeKeyManaged: provider => `${provider} määritetään API-avaimella. Poista se API-avaimista.`,
      removeTerminalConfirm: (provider, command) =>
        `Katkaistaanko kohteen ${provider} yhteys? Tämä suorittaa "${command}" terminaalissa tunnistetietojen poistamiseksi.`,
      removeTerminalRunning: provider => `Katkaistaan kohteen ${provider} yhteys terminaalissa…`,
      removedTitle: 'Tili poistettu',
      removedMessage: provider => `${provider} poistettiin.`,
      failedRemove: provider => `Ei voitu poistaa ${provider}`,
      noProviderKeys: 'Tarjoajan API-avaimia ei ole saatavilla.',
      searchKeys: 'Hae tarjoajia…',
      noKeysMatch: 'Hakua vastaavia tarjoajia ei löytynyt.',
      localEndpoint: {
        title: 'Paikallinen / mukautettu päätepiste',
        description:
          'Yhdistä OpenAmer mihin tahansa OpenAI-yhteensopivaan päätepisteeseen (Zyphra, vLLM, llama.cpp, Ollama jne.).'
      },
      loading: 'Ladataan tarjoajia...'
    },
    sessions: {
      loading: 'Ladataan arkistoituja istuntoja…',
      archivedTitle: 'Arkistoidut istunnot',
      archivedIntro:
        'Arkistoidut keskustelut piilotetaan sivupalkista, mutta kaikki viestit säilyvät. Arkistoi keskustelu Ctrl/⌘-napsauttamalla sitä sivupalkissa.',
      emptyArchivedTitle: 'Ei arkistoituja kohteita',
      emptyArchivedDesc: 'Arkistoi keskustelu, niin se piilotetaan tänne.',
      unarchive: 'Poista arkistosta',
      deletePermanently: 'Poista pysyvästi',
      messages: count => `${count} ${count === 1 ? 'viesti' : 'viestit'}`,
      restored: 'Palautettu',
      deleteConfirm: title => `Poistetaanko "${title}" pysyvästi? Tätä ei voi kumota.`,
      autoArchiveTitle: 'Arkistoi vanhentuneet keskustelut automaattisesti',
      autoArchiveDesc:
        'Arkistoi automaattisesti keskustelut, joita et ole käyttänyt vähään aikaan. Kiinnitettyjä keskusteluja ei koskaan arkistoida, eikä mitään poisteta – arkistoidut keskustelut vain siirretään tänne.',
      autoArchiveDaysLabel: 'Arkistoi ajan kuluttua',
      autoArchiveDaysUnit: 'toimettomuuspäiviä',
      autoArchiveFailed: 'Automaattista arkistointia ei voitu päivittää',
      defaultDirTitle: 'Projektin oletushakemisto',
      defaultDirDesc:
        'Uudet istunnot alkavat tässä kansiossa, ellet valitse toista. Jos et aseta tätä, käytetään kotihakemistoasi.',
      defaultDirUpdated:
        'Projektin oletushakemisto päivitetty — aloita uusi keskustelu (Ctrl/⌘+N), jotta muutos tulee voimaan',
      defaultsTo: label => `Oletusarvo on ${label}.`,
      change: 'Vaihda',
      choose: 'Valitse',
      clear: 'Tyhjennä',
      notSet: 'Ei asetettu',
      failedLoad: 'Arkistoituja istuntoja ei voitu ladata',
      unarchiveFailed: 'Arkistosta palauttaminen epäonnistui',
      deleteFailed: 'Poistaminen epäonnistui',
      updateDirFailed: 'Oletushakemistoa ei voitu päivittää',
      clearDirFailed: 'Oletushakemistoa ei voitu tyhjentää'
    },
    toolsets: {
      loadingConfig: 'Ladataan määrityksiä',
      savedTitle: 'Tunnistetieto tallennettu',
      savedMessage: key => `${key} päivitetty.`,
      removedTitle: 'Tunnistetieto poistettu',
      removedMessage: key => `${key} poistettu.`,
      failedSave: key => `Tallennus epäonnistui: ${key}`,
      failedRemove: key => `Poisto epäonnistui: ${key}`,
      failedReveal: key => `Näyttäminen epäonnistui: ${key}`,
      removeConfirm: key => `Poistetaanko ${key} tiedostosta .env?`,
      set: 'Asetettu',
      notSet: 'Ei asetettu',
      selectedTitle: 'Palveluntarjoaja valittu',
      selectedMessage: provider => `${provider} on nyt käytössä.`,
      failedSelect: provider => `Kohteen ${provider} valinta epäonnistui`,
      failedLoad: 'Työkalukokoonpanon lataus epäonnistui',
      noProviderOptions:
        'Tässä työkalusarjassa ei ole palveluntarjoajavalintoja — ota se käyttöön, niin se toimii nykyisellä kokoonpanollasi.',
      noProviders: 'Tälle työkalusarjalle ei ole juuri nyt tarjolla palveluntarjoajia.',
      ready: 'Valmis',
      needsSignIn: 'Vaatii kirjautumisen',
      needsSetup: 'Vaatii asennuksen',
      openamerIncluded: 'Sisältyy OpenAmer-tilaukseen — aktivoi kirjautumalla OpenAmer-portaaliin.',
      openamerAuthNeededTitle: 'Kirjaudu OpenAmer-portaaliin',
      openamerAuthNeededMessage: provider =>
        `${provider} on tallennettu, mutta se ei aktivoidu ennen kuin kirjaudut OpenAmer-portaaliin.`,
      openamerAuthSignIn: 'Kirjaudu',
      openamerAuthDoneTitle: 'OpenAmer-portaali yhdistetty',
      openamerAuthDoneMessage: 'Tilauksesi taustapalvelut ovat nyt käytössä.',
      openamerAuthFailed: 'OpenAmer-portaaliin kirjautuminen ei valmistunut',
      noApiKeyRequired: 'API-avainta ei tarvita.',
      postSetupHint: step =>
        `Tämä taustapalvelu vaatii kertaluonteisen asennuksen (${step}). Toimii tällä koneella — voi kestää muutaman minuutin.`,
      postSetupInstalledHint: 'Asennettu. Suorita asennus uudelleen vain, jos jokin on rikki.',
      postSetupRun: 'Suorita asennus',
      postSetupRerun: 'Suorita asennus uudelleen',
      postSetupInstalled: 'Asennettu',
      postSetupRunning: 'Asennetaan…',
      postSetupStarting: 'Aloitetaan…',
      postSetupCompleteTitle: 'Asennus valmis',
      postSetupCompleteMessage: step => `${step} asennettu.`,
      postSetupErrorTitle: 'Asennus päättyi virheisiin',
      postSetupErrorMessage: step => `Tarkista ${step}-loki.`,
      postSetupFailed: step => `${step}-asennuksen suorittaminen epäonnistui`,
      webSearchActive: backend => `Haku: ${backend}`,
      webExtractActive: backend => `Poiminta: ${backend}`,
      webCapabilityUnset: 'ei asetettu',
      webUseForSearch: 'Käytä haussa',
      webUseForExtract: 'Käytä poiminnassa',
      webUsedForSearch: 'Haun taustajärjestelmä',
      webUsedForExtract: 'Poiminnan taustajärjestelmä',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} hoitaa nyt verkon ${capability}.`,
      failedSelectCapability: provider => `Asettaminen epäonnistui: ${provider}`,
      loadingModels: 'Ladataan malliluetteloa...',
      modelSectionTitle: 'Malli',
      modelCount: count => `${count} ${count === 1 ? 'malli' : 'mallit'}`,
      modelInUse: 'Käytössä',
      modelDefault: 'oletus',
      modelInactiveHint: 'Valitse ensin tämä taustajärjestelmä, jos haluat vaihtaa sen mallin.',
      modelSelectedTitle: 'Malli valittu',
      modelSelectedMessage: model => `${model} koskee uusia istuntoja.`,
      failedSelectModel: model => `Kohteen ${model} valinta epäonnistui`,
      terminalBackend: {
        sectionTitle: 'Suorituksen taustajärjestelmä',
        loading: 'Tarkistetaan suorituksen taustajärjestelmiä…',
        failedLoad: 'Päätetaustajärjestelmiä ei voitu ladata',
        ready: 'Valmis',
        needsSetup: 'Vaatii määrityksen',
        unavailable: 'Ei saatavilla',
        inUse: 'Käytössä',
        selectedTitle: 'Taustajärjestelmä valittu',
        selectedMessage: backend => `Päätekomennot suoritetaan nyt kohteen ${backend} kautta. Koskee uusia istuntoja.`,
        failedSelect: backend => `Kohteen ${backend} valinta epäonnistui`,
        needsSetupHint: 'Voit valita tämän taustajärjestelmän nyt — komennot epäonnistuvat, kunnes määritys on valmis.'
      }
    },
    customEndpoints: {
      title: 'Mukautetut päätepisteet',
      delete: 'Poista päätepiste',
      emptyTitle: 'Ei mukautettuja päätepisteitä',
      emptyDesc: 'Lisää OpenAI-yhteensopiva päätepiste alle.',
      providerId: 'Palveluntarjoajan tunnus',
      endpointUrl: 'Päätepisteen URL',
      defaultModel: 'Oletusmalli',
      apiKey: 'API-avain',
      useForNewChats: 'Käytä uusissa keskusteluissa',
      discover: 'Tutustu malleihin',
      newEndpoint: 'Uusi päätepiste'
    },
    computerUse: {
      checking: 'Tarkistetaan Computer Use -tilaa…',
      installHint: 'Asenna alla oleva cua-driver-taustaosa, jotta tätä konetta voi ohjata.',
      screenRecording: 'Näytön tallennus',
      driverHealth: 'Ajurin tila',
      ready: 'Computer Use on valmis. Pyydä agenttia kaappaamaan sovellus ja klikkailemaan.'
    },
    uninstall: {
      dangerZone: 'Vaaravyöhyke',
      confirm: 'Vahvista asennuksen poisto',
      action: 'Poista OpenAmer',
      guiTitle: 'Poista vain chat-käyttöliittymä',
      guiDesc: 'Poista tämä työpöytäsovellus. OpenAmer-agentti, asetuksesi ja keskustelusi säilyvät.',
      guiConsequence: 'työpöydän chat-käyttöliittymä (tämä sovellus ja sen tiedot)',
      liteTitle: 'Poista käyttöliittymä ja agentti, säilytä tietoni',
      liteDesc:
        'Poista sovellus ja OpenAmer-agentti, mutta säilytä asetukset, keskustelut ja salaisuudet tulevaa uudelleenasennusta varten.',
      liteConsequence: 'chat-käyttöliittymä ja OpenAmer-agentti (asetukset, keskustelut ja salaisuudet säilytetään)',
      fullTitle: 'Poista kaikki',
      fullDesc:
        'Poista sovellus, agentti ja kaikki käyttäjätiedot – asetukset, keskustelut, ajastetut työt, salaisuudet, lokit.',
      fullConsequence:
        'KAIKKI – chat-käyttöliittymä, OpenAmer-agentti sekä kaikki asetuksesi, keskustelusi, salaisuutesi ja lokisi'
    },
    billingUi: {
      threshold: 'Kynnysarvo',
      thresholdAria: 'Automaattisen täydennyksen kynnysarvo',
      reloadTo: 'Täydennä arvoon',
      reloadToAria: 'Automaattisen täydennyksen tavoitemäärä',
      turnOffQuestion: 'Poistetaanko automaattitäyttö käytöstä?',
      turnOff: 'Poista käytöstä',
      disable: 'Poista käytöstä',
      openVerification: 'Avaa vahvistussivu',
      dismiss: 'Hylkää',
      waiting: 'Odotetaan vahvistuslinkkiä…',
      verifyToContinue: 'Vahvista jatkaaksesi',
      openPortal: 'Avaa portaali',
      currentPlan: 'Nykyinen paketti',
      scheduled: 'Ajastettu',
      downgrade: 'Vaihda pienempään',
      backToBilling: 'Takaisin laskutukseen',
      plans: 'Paketit',
      noPlans: 'Vaihdettavia paketteja ei ole juuri nyt saatavilla.',
      tryAgain: 'Yritä uudelleen'
    },
    memoryProvider: {
      loadFailed: error => `Muistipalveluntarjoajan asetusten lataaminen epäonnistui: ${error}`,
      retry: 'Yritä uudelleen',
      loading: 'Ladataan muistipalveluntarjoajan asetuksia...',
      settingsTitle: label => `${label}-asetukset`,
      pillSet: label => `${label} asetettu`,
      pillUnset: label => `${label} ei ole asetettu`,
      fullConfig: 'Täydet asetukset…'
    }
  },
  skills: {
    tabSkills: 'Taidot',
    tabToolsets: 'Työkalut',
    tabMcp: 'MCP',
    tabHub: 'Selaa Hubia',
    all: 'Kaikki',
    searchSkills: 'Hae taitoja...',
    searchToolsets: 'Hae työkaluja...',
    refresh: 'Päivitä taidot',
    refreshing: 'Päivitetään taitoja',
    loading: 'Ladataan ominaisuuksia...',
    noSkillsTitle: 'Taitoja ei löytynyt',
    noSkillsDesc: 'Kokeile laajempaa hakua tai toista luokkaa.',
    noToolsetsTitle: 'Työkalusarjoja ei löytynyt',
    noToolsetsDesc: 'Kokeile laajempaa hakua.',
    noDescription: 'Ei kuvausta.',
    configured: 'Määritetty',
    needsKeys: 'Tarvitsee avaimet',
    visionModelHint:
      'Visio käyttää apumalliasetuksiasi — kuvakykynen malli valitaan siellä, ei tarjoajakohtaisesti täällä.',
    visionModelLink: 'Valitse visiomalli kohdasta Asetukset → Mallit',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} työkalusarjaa käytössä`,
    configureToolset: label => `Määritä ${label}`,
    toggleToolset: label => `Vaihda ${label}-työkalusarja`,
    skillsLoadFailed: 'Taitojen lataus epäonnistui',
    toolsetsRefreshFailed: 'Työkalusarjojen päivitys epäonnistui',
    skillEnabled: 'Taito käytössä',
    skillDisabled: 'Taito poistettu käytöstä',
    toolsetEnabled: 'Työkalusarja käytössä',
    toolsetDisabled: 'Työkalusarja poistettu käytöstä',
    appliesToNewSessions: name => `${name} koskee uusia istuntoja.`,
    failedToUpdate: name => `Kohteen ${name} päivitys epäonnistui`,
    sortMostUsed: 'Eniten käytetyt',
    sortAlpha: 'A–Ö',
    sortMostUsedDesc: '↓ Eniten käytetyt',
    sortLeastUsedAsc: '↑ Vähiten käytetyt',
    enableAll: 'Ota kaikki käyttöön',
    disableAll: 'Poista kaikki käytöstä',
    disableUnused: 'Poista käyttämättömät käytöstä',
    bulkUpdated: count => `Päivitetty ${count} ${count === 1 ? 'kohde' : 'kohteet'} uusia istuntoja varten.`,
    bulkNoChange: 'Ei muutettavaa.',
    usageCount: count => `käytetty ${count}×`,
    provenance: {
      agent: 'Opittu',
      bundled: 'Sisäänrakennettu',
      hub: 'Keskus'
    },
    emptyNoneFound: noun => `Ei löytynyt: ${noun}`,
    emptyNothingMatches: query => `Mikään ei vastaa “${query}”.`,
    emptyNoneAvailable: noun => `${noun} ei ole vielä saatavilla.`,
    changesApplyNewSessions: 'Muutokset tulevat voimaan uusissa istunnoissa.',
    skillUpdated: 'Taito päivitetty',
    edit: 'Muokkaa',
    archive: 'Arkistoi',
    skillArchivedTitle: 'Taito arkistoitu',
    skillArchivedMessage: 'Palautettavissa komennolla openamer curator restore.',
    hub: {
      searchPlaceholder: 'Hae taitokeskuksesta',
      search: 'Hae',
      searching: 'Haetaan...',
      connectingHubs: 'Yhdistetään taitokeskuksiin...',
      connectedHubs: 'Yhdistetyt keskukset:',
      featured: 'Suositellut taidot',
      landingHint: 'Hae keskuksesta asennettavia taitoja virallisesta hakemistosta, GitHubista ja yhteisön lähteistä.',
      noResults: 'Keskuksesta ei löytynyt vastaavia taitoja.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'tulos' : 'tulokset'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Aikakatkaisu: ${sources}`,
      installed: 'Asennettu',
      install: 'Asenna',
      installing: 'Asennetaan...',
      uninstall: 'Poista asennus',
      uninstalling: 'Poistetaan asennusta...',
      updateAll: 'Päivitys asennettu',
      updating: 'Päivitetään...',
      preview: 'Esikatselu',
      scan: 'Skannaa',
      scanning: 'Skannataan...',
      close: 'Sulje',
      files: 'Tiedostot',
      noReadme: 'Tällä taidolla ei ole SKILL.md-esikatselua.',
      trust: {
        builtin: 'sisäänrakennettu',
        trusted: 'luotettu',
        community: 'yhteisö'
      },
      verdictSafe: 'Turvallinen',
      verdictCaution: 'Varoitus',
      verdictDangerous: 'Vaarallinen',
      policyAllow: 'Asennus sallittu',
      policyAsk: 'Tarkista ennen asennusta',
      policyBlock: 'Käytäntö estää asennuksen',
      findings: count => `${count} havainto${count === 1 ? 'löydös' : 'löydökset'}`,
      noFindings: 'Ei tietoturvalöydöksiä.',
      installStarted: name => `Asennetaan ${name}...`,
      uninstallStarted: name => `Poistetaan ${name}...`,
      updateStarted: 'Päivitetään asennettuja taitoja...',
      actionFailed: 'Taitotoiminto epäonnistui',
      actionLog: 'Toimintaloki',
      loadFailed: 'Taitokeskuksen lataus epäonnistui',
      previewFailed: 'Taidon esikatselu epäonnistui',
      scanFailed: 'Tietoturvaskannaus epäonnistui',
      searchFailed: 'Hub-haku epäonnistui'
    },
    tabPlugins: 'Lisäosat',
    searchPlugins: 'Hae lisäosia...',
    pluginsCount: n => `${n} liitännäistä`,
    pluginsEmptyTitle: 'Lisäosia ei löytynyt',
    pluginsEmptyDesc:
      'Asenna yksi yllä olevasta Git-repositoriosta — lisäosat pysyvät passiivisina, kunnes ne otetaan käyttöön.',
    pluginsNoMatch: 'Haku ei tuottanut tuloksia',
    pluginsLoadFailed: 'Lisäosia ei voitu ladata',
    pluginsInstall: 'Asenna',
    pluginsInstallOk: name => `Lisäosa "${name}" asennettu`,
    pluginsInstallFailed: 'Asennus epäonnistui',
    pluginsInstallPlaceholder: 'omistaja/repo tai https://github.com/omistaja/repo',
    pluginsRescan: 'Skannaa uudelleen',
    pluginsRescanFailed: 'Uudelleenskannaus epäonnistui',
    pluginsStatusDisabled: 'poistettu käytöstä',
    pluginsStatusEnabled: 'käytössä',
    pluginsSearchFailed: 'GitHub-haku epäonnistui',
    pluginsDiscoverAction: query => `Hae GitHubista "${query}"`,
    pluginsDiscoverResults: (n, query) =>
      `${n} repositorioa, joissa on tunniste openamer-plugin, hakusanalla "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHubista ei löytynyt mitään haulle "${query}" — haku löytää vain repositoriot, joissa on openamer-plugin-aihetunniste, ja tunnistautumaton GitHub-haku on rajoitettu. Asenna sen sijaan tarkka omistaja/repo ylhäältä.`,
    pluginsStatusInactive: 'ei aktiivinen',
    pluginsToggleFailed: 'Lisäosan tilaa ei voitu muuttaa'
  },
  starmap: {
    title: 'Muistikaavio',
    subtitle: (nodes, clusters) => `${nodes} taitoa ${clusters} kategoriassa`,
    close: 'Sulje muistikaavio',
    refresh: 'Päivitä',
    memory: 'Muisti',
    filterAll: 'Kaikki',
    filterUsed: 'Käytetyt',
    filterLearned: 'Opitut',
    viewGraph: 'Kaavio',
    loadFailed: 'Muistikaaviota ei voitu ladata',
    loading: 'Ladataan…',
    emptyTitle: 'Ei vielä opittuja asioita',
    emptyDesc: 'Kun OpenAmer rakentaa taitoja ja muistoja työtäsi varten, ne näkyvät täällä.',
    share: 'Jaa kartta',
    shareHint:
      'Kopioi koodi jakaaksesi tämän kartan tai liitä koodi ladataksesi sen. Se sisältää vain asettelun, ei muistosi tai taitosi tekstiä.',
    shareTitle: 'Tuo / vie kartta',
    sharePlaceholder: 'Liitä karttakoodi…',
    copy: 'Kopioi karttakoodi',
    copied: 'Kopioitu!',
    importMap: 'Tuo kartta',
    importBtn: 'Lataa',
    importEmpty: 'Liitä karttakoodi ladataksesi sen.',
    importSuccess: nodes => `Ladattiin kartta, jossa on ${nodes} ${nodes === 1 ? 'solmu' : 'solmut'}.`,
    importedBadge: 'tuotu kartta',
    resetToMine: 'Takaisin kartalleni'
  },
  agents: {
    close: 'Sulje agentit',
    title: 'Käynnistyspuu',
    subtitle: 'Ala-agenttien reaaliaikainen toiminta nykyisellä vuorolla.',
    emptyTitle: 'Ei aktiivisia ala-agentteja',
    emptyDesc: 'Kun vuoro siirtää työtä, lapsiagentit striimaavat edistymisensä tähän.',
    running: 'Käynnissä',
    failed: 'Epäonnistui',
    done: 'Valmis',
    streaming: 'Suoratoisto',
    files: 'Tiedostot',
    moreFiles: count => `+${count} tiedostoa lisää`,
    delegation: index => `Delegointi ${index}`,
    workers: count => `${count} työntekijää`,
    workersActive: count => `${count} aktiivista`,
    agentsCount: count => `${count} ${count === 1 ? 'agentti' : 'agentit'}`,
    activeCount: count => `${count} aktiivista`,
    failedCount: count => `${count} epäonnistui`,
    toolsCount: count => `${count} työkalua`,
    filesCount: count => `${count} tiedostoa`,
    updatedAgo: age => `päivitetty ${age}`,
    ageNow: 'nyt',
    ageSeconds: seconds => `${seconds} s sitten`,
    ageMinutes: minutes => `${minutes} min sitten`,
    ageHours: hours => `${hours} t sitten`,
    ageDays: days => `${days} pv sitten`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} s`,
    tokens: value => `${value} tokenia`
  },
  commandCenter: {
    close: 'Sulje komentokeskus',
    paletteTitle: 'Komentopaletti',
    back: 'Takaisin',
    searchPlaceholder: 'Hae istuntoja, näkymiä ja toimintoja',
    goTo: 'Siirry',
    goToSession: 'Siirry istuntoon',
    branches: 'Haarat',
    commands: 'Komennot',
    startInBranch: branch => `Uusi keskustelu kohteessa ${branch}`,
    commandCenter: 'Komentokeskus',
    appearance: 'Ulkoasu',
    settings: 'Asetukset',
    changeTheme: 'Vaihda teema',
    changeColorMode: 'Vaihda väritila…',
    pets: {
      title: 'Lemmikit',
      placeholder: 'Hae lemmikkejä…',
      loading: 'Ladataan petdex-galleriaa…',
      error: 'Petdex-galleriaa ei voitu tavoittaa.',
      staleBackend:
        'Käynnistä OpenAmer uudelleen, jotta voit käyttää lemmikkejä — taustajärjestelmä on tätä ominaisuutta vanhempi.',
      empty: 'Ei vastaavia lemmikkejä.',
      turnOff: 'Poista käytöstä',
      turnOn: 'Kytke päälle',
      installed: 'Asennettu',
      generatedTag: 'Luotu',
      adoptFailed: 'Kyseistä lemmikkiä ei voitu ottaa.',
      toggleFailed: 'Lemmikin tilaa ei voitu vaihtaa.',
      noneAvailable: 'Lemmikkejä ei ole saatavilla — valitse yksi alta asennettavaksi.'
    },
    generatePet: {
      title: 'Luo lemmikki',
      placeholder: 'Kuvaile lemmikki, niin se luodaan…',
      promptHint: 'Kirjoita kuvaus ja paina Enter luonnostellaksesi neljä ulkoasua.',
      readyHint: 'Paina Enter luonnostellaksesi neljä ulkoasua kuvauksestasi.',
      generate: 'Luo',
      generating: 'Luodaan…',
      retry: 'Yritä uudelleen',
      hatch: 'Kuori',
      spawning: 'Syntyy…',
      hatching: 'Lemmikkisi kuoriutuu…',
      hatchingSub: 'Herätetään se henkiin…',
      hatched: 'Se kuoriutui!',
      hatchRow: (_state, done, total) => `Luonnostellaan ruutua ${done} / ${total}…`,
      hatchComposing: 'Kootaan pala palalta…',
      hatchSaving: 'Melkein valmista…',
      namePlaceholder: 'Nimeä lemmikkisi',
      staleBackend: 'Päivitä OpenAmer luodaksesi lemmikkejä.',
      backgroundHint: 'Voit sulkea tämän — OpenAmer ilmoittaa, kun se on valmis.',
      slowProviderHint: 'Tämä voi kestää useita minuutteja',
      remix: 'Remiksaa',
      remixConfirmTitle: 'Remiksataanko tämä ilme?',
      remixConfirmBody: 'Tämä luo uudet luonnokset tämän pohjalta. Siinä voi kestää useita minuutteja.',
      genericError: 'Luonti epäonnistui – yritä uudelleen tai valitse ehdotus.',
      referenceImageTooLarge: 'Viitekuva on liian suuri. Käytä alle 16 MB:n kuvaa.',
      referenceImageInvalid: 'Viitekuvaa ei voitu lukea. Kokeile PNG-, JPG-, WebP- tai GIF-kuvaa.',
      adopt: 'Ota käyttöön',
      startOver: 'Aloita alusta'
    },
    installTheme: {
      title: 'Asenna teema…',
      pageTitle: 'Asenna teema',
      placeholder: 'Hae VS Code Marketplacesta...',
      loading: 'Haetaan Marketplacea...',
      error: 'Marketplaceen ei saatu yhteyttä.',
      empty: 'Ei vastaavia teemoja.',
      install: 'Asenna',
      installing: 'Asennetaan...',
      installed: 'Asennettu',
      installs: count => `${count} asennusta`
    },
    settingsFields: 'Asetuskentät',
    mcpServers: 'MCP-palvelimet',
    archivedChats: 'Arkistoidut keskustelut',
    sections: {
      maintenance: 'Ylläpito',
      sessions: 'Istunnot',
      system: 'Järjestelmä',
      usage: 'Käyttö'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostiikka, varmuuskopiot, kuraattori ja muistidata',
      sessions: 'Hae ja hallinnoi istuntoja',
      system: 'Tila, lokit ja järjestelmätoiminnot',
      usage: 'Tokenien, kustannusten ja taitojen aktiivisuus ajan myötä'
    },
    nav: {
      newChat: {
        title: 'Uusi istunto',
        detail: 'Aloita uusi istunto'
      },
      settings: {
        title: 'Asetukset',
        detail: 'Määritä OpenAmer-työpöytä'
      },
      skills: {
        title: 'Ominaisuudet',
        detail: 'Taidot, työkalut ja MCP-palvelimet'
      },
      messaging: {
        title: 'Viestintä',
        detail: 'Määritä Telegram, Slack, Discord ja muut'
      },
      artifacts: {
        title: 'Tuotokset',
        detail: 'Selaa luotuja tulosteita'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Istuntopaneeli',
        detail: 'Hae, kiinnitä ja hallinnoi istuntoja'
      },
      system: {
        title: 'Järjestelmäpaneeli',
        detail: 'Yhdyskäytävän tila, lokit, uudelleenkäynnistys/päivitys'
      },
      usage: {
        title: 'Käyttöpaneeli',
        detail: 'Tokenien, kustannusten ja taitojen aktiivisuus'
      }
    },
    providerNavigate: 'Siirry',
    providerSessions: 'Istunnot',
    refresh: 'Päivitä',
    refreshing: 'Päivitetään...',
    noResults: 'Ei vastaavia tuloksia.',
    pinSession: 'Kiinnitä istunto',
    unpinSession: 'Poista istunnon kiinnitys',
    exportSession: 'Vie istunto',
    deleteSession: 'Poista istunto',
    noSessions: 'Ei vielä istuntoja.',
    gatewayRunning: 'Viestintäyhdyskäytävä käynnissä',
    gatewayStopped: 'Viestintäyhdyskäytävä pysäytetty',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktiiviset istunnot ${count}`,
    restartGateway: 'Käynnistä yhdyskäytävä uudelleen',
    gatewayRestartFailed: 'Yhdyskäytävän uudelleenkäynnistys epäonnistui.',
    updateOpenAmer: 'Päivitä OpenAmer',
    actionRunning: 'käynnissä',
    actionDone: 'valmis',
    actionFailed: 'epäonnistui',
    actionStartedWaiting: 'Toiminto aloitettu, odotetaan tilaa...',
    loadingStatus: 'Ladataan tilaa...',
    recentLogs: 'Viimeisimmät lokit',
    noLogs: 'Lokeja ei ole vielä ladattu.',
    days: count => `${count}pv`,
    statSessions: 'Istunnot',
    statApiCalls: 'API-kutsut',
    statTokens: 'Tokenit sisään/ulos',
    statCost: 'Arvioitu kustannus',
    actualCost: cost => `todellinen ${cost}`,
    loadingUsage: 'Ladataan käyttöä...',
    noUsage: period => `Ei käyttöä viimeisten ${period} päivän aikana.`,
    retry: 'Yritä uudelleen',
    dailyTokens: 'Päivittäiset tokenit',
    input: 'syöte',
    output: 'tuloste',
    noDailyActivity: 'Ei päivittäistä toimintaa.',
    topModels: 'Suosituimmat mallit',
    noModelUsage: 'Mallien käyttöä ei vielä ole.',
    topSkills: 'Suosituimmat taidot',
    noSkillActivity: 'Ei vielä taitojen käyttöä.',
    actions: count => `${count} toimintoa`,
    logFile: 'Lokitiedosto',
    logLevel: 'Taso',
    logSearchPlaceholder: 'Suodata lokirivejä...',
    maintenance: {
      runOps: 'Diagnostiikka',
      doctor: 'Suorita tarkistus',
      doctorDesc: 'Tarkista asennus, asetukset ja palveluntarjoajat.',
      securityAudit: 'Tietoturvatarkastus',
      securityAuditDesc: 'Skannaa kokoonpano ja taidot riskialttiiden asetusten varalta.',
      backup: 'Luo varmuuskopio',
      backupDesc: 'Pakkaa asetukset, muistot, taidot ja istunnot',
      debugShare: 'Jaa virheenkorjaus',
      debugShareDesc: 'Lataa sensuroitu raportti + lokit, saat jaettavat linkit (poistuu automaattisesti 6 tunnissa)',
      debugShareRunning: 'Ladataan virheenkorjausraporttia...',
      debugShareLinks: 'Jakolinkit',
      debugShareFailed: 'Virheenkorjauksen jakaminen epäonnistui',
      copyLink: 'Kopioi linkki',
      linkCopied: 'Linkki kopioitu',
      curator: 'Taitokuraattori',
      curatorDesc: 'Taustatarkistus, joka arkistoi vanhentuneet agentin luomat taidot',
      curatorPaused: 'Keskeytetty',
      curatorActive: 'Aktiivinen',
      curatorDisabled: 'Ei käytössä',
      curatorLastRun: when => `Viimeisin suoritus ${when}`,
      curatorNeverRan: 'Ei koskaan suoritettu',
      pause: 'Keskeytä',
      resume: 'Jatka',
      runNow: 'Suorita nyt',
      memoryData: 'Muistidata',
      memoryDataDesc: 'Sisäänrakennetut muistitiedostot lisätään jokaiseen istuntoon',
      memoryProvider: name => `Aktiivinen tarjoaja: ${name}`,
      builtinMemory: 'sisäänrakennettu',
      memoryFile: 'Agentin muisti (MEMORY.md)',
      userFile: 'Käyttäjäprofiili (USER.md)',
      bytes: size => size,
      empty: 'tyhjä',
      resetMemory: 'Nollaa muisti',
      resetUser: 'Nollaa profiili',
      resetAll: 'Nollaa molemmat',
      resetConfirm: target => `Poistetaanko ${target}? Tätä ei voi kumota.`,
      resetDone: files => `Poistettu ${files}.`,
      resetFailed: 'Muistin nollaus epäonnistui',
      actionStarted: name => `${name} käynnistetty — seurataan lokia...`,
      actionFailed: name => `${name} ei käynnistynyt`,
      running: 'Käynnissä...',
      viewLog: 'Toimintoloki'
    }
  },
  messaging: {
    search: 'Hae viestintä...',
    loading: 'Ladataan viestintäalustoja...',
    loadFailed: 'Viestintäalustojen lataus epäonnistui',
    states: {
      connected: 'Yhdistetty',
      connecting: 'Yhdistetään',
      disabled: 'Pois käytöstä',
      fatal: 'Virhe',
      gateway_stopped: 'Viestintäyhdyskäytävä pysäytetty',
      not_configured: 'Vaatii määrityksen',
      pending_restart: 'Uudelleenkäynnistys tarvitaan',
      retrying: 'Yritetään uudelleen',
      startup_failed: 'Käynnistys epäonnistui'
    },
    unknown: 'Tuntematon',
    hintPendingRestart: 'Käynnistä yhdyskäytävä uudelleen tilapalkista ottaaksesi tämän muutoksen käyttöön.',
    hintGatewayStopped: 'Käynnistä yhdyskäytävä tilapalkista yhdistääksesi.',
    credentialsSet: 'Tunnistetiedot asetettu',
    needsSetup: 'Vaatii määrityksen',
    gatewayStopped: 'Viestintäyhdyskäytävä pysäytetty',
    getCredentials: 'Hae tunnistetiedot',
    openSetupGuide: 'Avaa määritysopas',
    required: 'Pakollinen',
    recommended: 'Suositeltu',
    advanced: count => `Lisäasetukset (${count})`,
    noTokenNeeded:
      'Tämä alusta ei tarvitse tässä tokenia. Käytä yllä olevaa asennusohjetta ja ota se sitten käyttöön alla.',
    enabled: 'Käytössä',
    disabled: 'Ei käytössä',
    unsavedChanges: 'Tallentamattomia muutoksia',
    saving: 'Tallennetaan...',
    saveChanges: 'Tallenna muutokset',
    saved: 'Tallennettu',
    replaceValue: 'Korvaa nykyinen arvo',
    openDocs: 'Avaa dokumentaatio',
    clearField: key => `Tyhjennä ${key}`,
    enableAria: name => `Ota käyttöön ${name}`,
    disableAria: name => `Poista käytöstä ${name}`,
    platformEnabled: name => `${name} käytössä`,
    platformDisabled: name => `${name} ei käytössä`,
    restartToApply: 'Muutos tulee voimaan gatewayn uudelleenkäynnistyksen jälkeen.',
    setupSaved: name => `${name} asennus tallennettu`,
    restartToReconnect: 'Uudet tunnukset tulevat voimaan gatewayn uudelleenkäynnistyksen jälkeen.',
    keyCleared: key => `${key} tyhjennetty`,
    setupUpdated: name => `${name} asennusta päivitettiin.`,
    failedUpdate: name => `${name} päivittäminen epäonnistui`,
    failedSave: name => `${name} tallentaminen epäonnistui`,
    failedClear: key => `${key} tyhjennys epäonnistui`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Botin tunniste',
        help: 'Luo botti @BotFatherlla ja liitä sitten sen antama tunnus.',
        placeholder: 'Liitä Telegram-botin tunnus'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Sallitut Telegram-käyttäjätunnisteet',
        help: 'Suositeltu. Pilkuilla erotetut numerotunnukset @userinfobotista. Ilman tätä kuka tahansa voi lähettää yksityisviestin botillesi.'
      },
      TELEGRAM_PROXY: {
        label: 'Välityspalvelimen URL',
        help: 'Tarvitaan vain verkoissa, joissa Telegram on estetty.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Botin tunniste',
        help: 'Luo sovellus Discord Developer Portalissa, lisää botti ja liitä sen token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Sallitut Discord-käyttäjätunnukset',
        help: 'Suositeltu. Pilkuilla erotetut Discord-käyttäjätunnukset.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Vastaustyyli',
        help: 'first, all tai off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Salli kaikki Discord-käyttäjät',
        help: 'Vain kehitykseen. Kun true, kuka tahansa voi lähettää yksityisviestin botille ilman sallittujen luetteloa.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Kotikanavan ID',
        help: 'Kanava, jonne botti lähettää proaktiivisia viestejä (cron-tulosteet, muistutukset).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Kotikanavan nimi',
        help: 'Kotikanavan näyttönimi lokeissa ja tilatulosteissa.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Salli kaikki iMessage-käyttäjät',
        help: 'Kun true, ohita BlueBubbles-sallittujen luettelo.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Salli kaikki Mattermost-käyttäjät'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kotikanava'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Salli kaikki QQ-käyttäjät'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-kotikanava',
        help: 'Oletuskanava tai -ryhmä cron-toimituksille.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-kotikanavan nimi'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack-botin tunniste',
        help: 'Käytä botin tokenia OAuth & Permissions -kohdasta Slack-sovelluksen asennuksen jälkeen.',
        placeholder: 'Liitä Slack-botin token'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack-sovelluksen token',
        help: 'Käytä sovellustason tokenia, jota Socket Mode edellyttää.',
        placeholder: 'Liitä Slack-sovelluksen token'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Sallitut Slack-käyttäjätunnisteet',
        help: 'Suositeltu. Pilkuilla erotetut Slack-käyttäjätunnisteet.'
      },
      MATTERMOST_URL: {
        label: 'Palvelimen URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Botin tunniste'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Sallitut käyttäjätunnisteet',
        help: 'Suositeltu. Pilkuilla erotetut Mattermost-käyttäjätunnisteet.'
      },
      MATRIX_HOMESERVER: {
        label: 'Kotipalvelimen URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Käyttöoikeustoken'
      },
      MATRIX_USER_ID: {
        label: 'Botin käyttäjätunniste',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Sallitut Matrix-käyttäjätunnukset',
        help: 'Suositeltu. Pilkuin erotellut käyttäjätunnukset muodossa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-sillan URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Käynnissä olevan signal-cli REST -sillan URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Puhelinnumero',
        help: 'Numero, joka on rekisteröity signal-cli-siltaasi.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Sallitut Signal-käyttäjät',
        help: 'Suositeltu. Pilkuin erotellut Signal-tunnisteet.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ota WhatsApp-silta käyttöön',
        help: 'Asetetaan automaattisesti alla olevalla kytkimellä. Älä koske, ellet tiedä tarvitsevasi sitä.'
      },
      WHATSAPP_MODE: {
        label: 'Siltatila'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Sallitut WhatsApp-käyttäjät',
        help: 'Suositeltu. Pilkuin erotellut puhelinnumerot tai WhatsApp-ID:t.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Hae webhookkeja...',
    loading: 'Ladataan webhookkeja...',
    loadFailed: 'Webhookkien lataus epäonnistui',
    subscriptions: (count: number) => `Tilaukset (${count})`,
    hint: 'Tilausten muutokset päivittyvät lennossa, kun vastaanotin on käynnissä. Pois käytöstä olevat tilaukset hylkäävät saapuvat tapahtumat.',
    empty: 'Ei vielä webhook-tilauksia.',
    disabledTitle: 'Webhook-vastaanotin pois käytöstä',
    disabledBody:
      'Webhookit ovat oma yhdyskäytäväalustansa. Ota ne käyttöön tässä, jotta saapuvat HTTP-tapahtumat hyväksytään; keskustelukanavia tarvitaan vain, kun tilaus toimittaa viestin Telegramiin, Discordiin, Slackiin tai muuhun kanavaan.',
    enable: 'Ota webhookit käyttöön',
    enabling: 'Otetaan käyttöön...',
    enabled: (name: string) => `Käytössä: "${name}"`,
    disabled: (name: string) => `Ei käytössä: "${name}"`,
    enableRow: 'Ota käyttöön',
    disableRow: 'Poista käytöstä',
    delete: 'Poista',
    deleting: 'Poistetaan...',
    deleted: 'Webhook poistettu',
    deleteTitle: 'Poista webhook',
    deleteDescPrefix: 'Tämä poistaa pysyvästi ',
    deleteDescSuffix: '. Tätä ei voi kumota.',
    deleteFailed: (name: string) => `Kohteen "${name}" poistaminen epäonnistui`,
    toggleFailed: (name: string) => `Kohteen "${name}" päivittäminen epäonnistui`,
    newSubscription: 'Uusi tilaus',
    restarting: 'Yhdyskäytävä käynnistyy uudelleen...',
    restartNeeded:
      'Webhookit ovat käytössä, mutta yhdyskäytävä on vielä käynnistettävä uudelleen, ennen kuin vastaanotin voi tulla käyttöön.',
    restartGateway: 'Käynnistä yhdyskäytävä uudelleen',
    restartingGateway: 'Käynnistetään uudelleen...',
    restartFailed: (detail: string) => `Yhdyskäytävän uudelleenkäynnistys epäonnistui${detail}`,
    enabledRestarting: 'Webhookit käytössä; yhdyskäytävää käynnistetään uudelleen...',
    all: '(kaikki)',
    deliverOnly: 'toimita vain',
    createdTitle: 'Tilaus luotu',
    createdSecretHint: 'Kopioi salaisuus nyt — se näytetään vain kerran.',
    webhookUrl: 'Verkkokoukku-URL',
    secretOnce: 'Salaisuus (näytetään kerran)',
    done: 'Valmis',
    fieldName: 'Nimi',
    fieldNamePlaceholder: 'esim. github-push',
    fieldDescription: 'Kuvaus',
    fieldDescriptionPlaceholder: 'Mitä tämä webhook tekee (valinnainen)',
    fieldEvents: 'Tapahtumat',
    fieldEventsPlaceholder: 'pilkkueroteltu, tyhjä tarkoittaa kaikkia',
    fieldSkills: 'Taidot',
    fieldSkillsPlaceholder: 'pilkkuerotellut taitojen nimet (valinnainen)',
    fieldDeliver: 'Toimita kohteeseen',
    fieldDeliverOnly: 'Toimita vain hyötykuorma',
    fieldPrompt: 'Kehote',
    fieldPromptPlaceholder: 'Ohjeet agentille, kun tämä webhook laukeaa (valinnainen)',
    nameRequired: 'Nimi vaaditaan',
    create: 'Luo',
    creating: 'Luodaan...',
    created: 'Luotu',
    createFailed: (detail: string) => `Luominen epäonnistui: ${detail}`,
    copy: 'Kopioi',
    deliverOptions: {
      log: 'Loki',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Sähköposti',
      github_comment: 'GitHub-kommentti'
    }
  },
  profiles: {
    close: 'Sulje profiilit',
    nameHint: 'Pienet kirjaimet, numerot, yhdysmerkit ja alaviivat. On aloitettava kirjaimella tai numerolla.',
    title: 'Profiilit',
    count: count => `${count} ${count === 1 ? 'profiili' : 'profiilit'}`,
    search: 'Hae profiileja...',
    loading: 'Ladataan profiileja...',
    newProfile: 'Uusi profiili',
    allProfiles: 'Kaikki profiilit',
    showAllProfiles: 'Näytä kaikki profiilit',
    switchToProfile: name => `Vaihda profiiliin ${name}`,
    manageProfiles: 'Hallinnoi profiileja…',
    actionsFor: name => `Toiminnot kohteelle ${name}`,
    color: 'Väri…',
    colorFor: name => `Väri kohteelle ${name}`,
    setColor: color => `Aseta väri ${color}`,
    autoColor: 'Automaattinen',
    noProfiles: 'Ei vielä profiileja.',
    selectPrompt: 'Valitse profiili nähdäksesi sen tiedot.',
    refresh: 'Päivitä profiilit',
    refreshing: 'Päivitetään profiileja',
    default: 'oletus',
    skills: count => `${count} ${count === 1 ? 'taito' : 'taidot'}`,
    env: 'ympäristö',
    defaultBadge: 'Oletus',
    rename: 'Nimeä uudelleen',
    renameMenu: 'Nimeä uudelleen…',
    editSoul: 'Muokkaa SOUL.md…',
    copySetup: 'Kopioi asetukset',
    copying: 'Kopioidaan...',
    modelLabel: 'Malli',
    skillsLabel: 'Taidot',
    notSet: 'Ei asetettu',
    soulDesc: 'Profiiliin sisäänrakennettu järjestelmäkehote ja persoonaohjeet.',
    soulOptional: 'valinnainen',
    soulPlaceholder: mode => `Tämän profiilin järjestelmäkehote / persoona.
Jätä tyhjäksi, jos haluat säilyttää ${mode} oletusarvon.`,
    soulPlaceholderCloned: 'kloonattu',
    soulPlaceholderEmpty: 'tyhjä',
    unsavedChanges: 'Tallentamattomat muutokset',
    loadingSoul: 'Ladataan SOUL.md...',
    emptySoul: 'Tyhjä SOUL.md — aloita persoonan kirjoittaminen...',
    saving: 'Tallennetaan...',
    saveSoul: 'Tallenna SOUL.md',
    deleteTitle: 'Poista profiili?',
    deleteDescPrefix: 'Tämä poistaa ',
    deleteDescMid: ' ja poistaa sen ',
    deleteDescSuffix: ' hakemiston. Tätä ei voi kumota.',
    deleting: 'Poistetaan...',
    createDesc: 'Profiilit ovat itsenäisiä OpenAmer-ympäristöjä: erilliset asetukset, taidot ja SOUL.md.',
    nameLabel: 'Nimi',
    cloneFrom: 'Kloonaa kohteesta',
    cloneFromNone: 'Ei mitään (tyhjä)',
    cloneFromDesc: 'Kopioi asetukset, taidot ja SOUL.md valitusta lähdeprofiilista.',
    cloneFromDefault: 'Kloonaa oletuksesta',
    cloneFromDefaultDesc: 'Kopioi asetukset, taidot ja SOUL.md oletusprofiilistasi.',
    invalidName: hint => `Virheellinen nimi. ${hint}`,
    nameRequired: 'Nimi on pakollinen.',
    creating: 'Luodaan...',
    createAction: 'Luo profiili',
    renameTitle: 'Nimeä profiili uudelleen',
    renameDescPrefix: 'Uudelleennimeäminen päivittää profiilikansion ja mahdolliset kääreskriptit kansiossa ',
    renameDescSuffix: '.',
    newNameLabel: 'Uusi nimi',
    renaming: 'Nimetään uudelleen...',
    created: 'Profiili luotu',
    renamed: 'Profiili nimetty uudelleen',
    deleted: 'Profiili poistettu',
    setupCopied: 'Asetuskäsky kopioitu',
    soulSaved: 'SOUL.md tallennettu',
    failedLoad: 'Profiilien lataus epäonnistui',
    failedDelete: 'Profiilin poisto epäonnistui',
    failedCopy: 'Asennuskomennon kopiointi epäonnistui',
    failedLoadSoul: 'SOUL.md:n lataus epäonnistui',
    failedSaveSoul: 'SOUL.md:n tallennus epäonnistui',
    failedCreate: 'Profiilin luonti epäonnistui',
    failedRename: 'Profiilin uudelleennimeäminen epäonnistui'
  },
  cron: {
    close: 'Sulje cron',
    title: 'Ajastetut työt',
    count: count => `${count} ${count === 1 ? 'työ' : 'työt'}`,
    search: 'Hae cron-töitä...',
    loading: 'Ladataan cron-töitä...',
    states: {
      enabled: 'käytössä',
      scheduled: 'ajastettu',
      running: 'käynnissä',
      paused: 'keskeytetty',
      disabled: 'pois käytöstä',
      error: 'virhe',
      completed: 'valmis'
    },
    deliveryLabels: {
      local: 'Tämä työpöytä',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Sähköposti'
    },
    scheduleLabels: {
      daily: 'Päivittäin',
      weekdays: 'Arkisin',
      weekly: 'Viikoittain',
      monthly: 'Kuukausittain',
      hourly: 'Tunneittain',
      'every-15-minutes': '15 minuutin välein',
      custom: 'Mukautettu'
    },
    scheduleHints: {
      daily: 'Joka päivä klo 9:00',
      weekdays: 'Maanantaista perjantaihin klo 9:00',
      weekly: 'Joka maanantai klo 9:00',
      monthly: 'Kuukauden ensimmäinen päivä klo 9:00',
      hourly: 'Jokaisen tunnin alussa',
      'every-15-minutes': '15 minuutin välein',
      custom: 'Cron-syntaksi tai luonnollinen kieli'
    },
    days: {
      '0': 'Sunnuntai',
      '1': 'Maanantai',
      '2': 'Tiistai',
      '3': 'Keskiviikko',
      '4': 'torstai',
      '5': 'perjantai',
      '6': 'lauantai',
      '7': 'sunnuntai'
    },
    dayFallback: value => `päivä ${value}`,
    everyDayAt: time => `Joka päivä klo ${time}`,
    weekdaysAt: time => `Arkisin klo ${time}`,
    everyDayOfWeekAt: (day, time) => `Joka ${day} klo ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kuukausittain päivänä ${dayOfMonth} klo ${time}`,
    topOfHour: 'Jokaisen tunnin alussa',
    everyHourAt: minute => `Joka tunti :${minute}`,
    newCron: 'Uusi cron',
    emptyDescNew:
      'Ajoita kehote cron-lausekkeella. OpenAmer suorittaa sen ja toimittaa tulokset valitsemaasi kohteeseen.',
    emptyDescSearch: 'Kokeile laajempaa hakua.',
    emptyTitleNew: 'Ei vielä ajoitettuja töitä',
    emptyTitleSearch: 'Ei osumia',
    last: 'Viimeisin:',
    next: 'Seuraava:',
    noRuns: 'Ei vielä suorituksia',
    manage: 'Hallitse',
    showRuns: 'Näytä ajot',
    hideRuns: 'Piilota ajot',
    runHistory: 'Ajojen historia',
    actionsFor: title => `Toiminnot kohteelle ${title}`,
    actionsTitle: 'Cron-työn toiminnot',
    resume: 'Jatka cronia',
    pause: 'Keskeytä cron',
    resumeTitle: 'Jatka',
    pauseTitle: 'Keskeytä',
    triggerNow: 'Käynnistä nyt',
    edit: 'Muokkaa cronia',
    deleteTitle: 'Poistetaanko cron-työ?',
    deleteDescPrefix: 'Tämä poistaa ',
    deleteDescSuffix: ' pysyvästi. Se lakkaa laukeamasta heti.',
    deleting: 'Poistetaan...',
    resumed: 'Cron jatkettu',
    paused: 'Cron keskeytetty',
    triggered: 'Cron käynnistetty',
    deleted: 'Cron poistettu',
    created: 'Cron luotu',
    updated: 'Cron päivitetty',
    failedLoad: 'Cron-töiden lataus epäonnistui',
    failedUpdate: 'Cron-työn päivitys epäonnistui',
    failedTrigger: 'Cron-työn käynnistys epäonnistui',
    failedDelete: 'Cron-työn poisto epäonnistui',
    failedSave: 'Cron-työn tallennus epäonnistui',
    editTitle: 'Muokkaa cron-työtä',
    createTitle: 'Uusi cron-työ',
    editDesc: 'Päivitä aikataulu, kehote tai toimituskohde. Muutokset tulevat voimaan seuraavalla suorituskerralla.',
    createDesc:
      'Ajasta kehote suoritettavaksi automaattisesti. Käytä cron-syntaksia tai luonnollista ilmausta, kuten "15 minuutin välein".',
    nameLabel: 'Nimi',
    namePlaceholder: 'Aamukatsaus',
    promptLabel: 'Kehote',
    promptPlaceholder: 'Tee yhteenveto lukemattomista Slack-ketjuistani ja lähetä minulle sähköpostilla 5 tärkeintä...',
    frequencyLabel: 'Toistuvuus',
    deliverLabel: 'Toimituskohde',
    deliverNeedsHomeChannel: 'aseta ensin kotikanava',
    modelLabel: 'Malli',
    modelDefault: 'Oletus (globaali malli)',
    customScheduleLabel: 'Mukautettu aikataulu',
    customPlaceholder: '0 9 * * * tai arkisin klo 9',
    customHint: 'Cron-lauseke tai ilmauksia kuten "joka tunti" tai "arkisin klo 9".',
    optional: 'Valinnainen',
    promptRequired: 'Kehote vaaditaan.',
    promptScheduleRequired: 'Kehote ja aikataulu vaaditaan.',
    scheduleRequired: 'Aikataulu vaaditaan.',
    scriptOnlyEditHint: 'Vain skriptityö (ei AI-kehote). Työn tunnus:',
    saveChanges: 'Tallenna muutokset',
    createAction: 'Luo cron-ajastus',
    tabs: {
      jobs: 'Työt',
      blueprints: 'Mallipohjat'
    },
    blueprints: {
      tab: 'Mallipohjat',
      startFrom: 'Aloita mallipohjasta',
      custom: 'Mukautettu',
      subtitle: 'Valmiit automaatiot',
      dialogDesc: 'Täytä tiedot ja ajasta se.',
      scheduleIt: 'Ajasta se',
      scheduling: 'Ajastetaan...',
      scheduled: 'Mallipohja ajastettu',
      loading: 'Ladataan mallipohjia...',
      failedLoad: 'Suunnitelmien lataaminen epäonnistui',
      emptyTitle: 'Ei suunnitelmia saatavilla',
      emptyDesc: 'Tällä taustapalvelulla ei ole automaatiosuunnitelmia saatavilla.'
    },
    runOk: 'OK',
    runFailed: 'Epäonnistui'
  },
  artifacts: {
    search: 'Hae artefakteja...',
    refresh: 'Päivitä artefaktit',
    refreshing: 'Päivitetään artefakteja',
    indexing: 'Indeksoidaan viimeisimpiä istunnon artefakteja',
    tabAll: 'Kaikki',
    tabImages: 'Kuvat',
    tabFiles: 'Tiedostot',
    tabLinks: 'Linkit',
    noArtifactsTitle: 'Artefakteja ei löytynyt',
    noArtifactsDesc: 'Luodut kuvat ja tiedostotulosteet ilmestyvät tänne, kun istunnot tuottavat niitä.',
    failedLoad: 'Artefaktien lataaminen epäonnistui',
    openFailed: 'Avaaminen epäonnistui',
    itemsImage: 'kuvat',
    itemsLink: 'linkit',
    itemsFile: 'tiedostot',
    itemsGeneric: 'kohteet',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `Siirry ${itemLabel} sivulle ${page}`,
    colTitleLink: 'Linkin otsikko',
    colTitleFile: 'Nimi',
    colTitleDefault: 'Otsikko / nimi',
    colLocationLink: 'URL',
    colLocationFile: 'Polku',
    colLocationDefault: 'Sijainti',
    colSession: 'Istunto',
    kindImage: 'kuva',
    kindFile: 'tiedosto',
    kindLink: 'linkki',
    chat: 'Keskustelu',
    copyUrl: 'Kopioi URL',
    copyPath: 'Kopioi polku'
  },
  sidebar: {
    nav: {
      'new-session': 'Uusi istunto',
      skills: 'Ominaisuudet',
      messaging: 'Viestintä',
      artifacts: 'Artefaktit'
    },
    searchAria: 'Hae istuntoja',
    searchPlaceholder: 'Hae istuntoja…',
    clearSearch: 'Tyhjennä haku',
    noMatch: query => `Ei istuntoja, jotka vastaavat “${query}”.`,
    results: 'Tulokset',
    pinned: 'Kiinnitetyt',
    sessions: 'Istunnot',
    cronJobs: 'Cron-työt',
    groupAriaGrouped: 'Näytä istunnot yhtenä listana',
    groupAriaUngrouped: 'Ryhmittele istunnot työtiloittain',
    showProjects: 'Näytä projektit',
    showSessions: 'Näytä istunnot',
    groupTitleGrouped: 'Pura istuntojen ryhmittely',
    groupTitleUngrouped: 'Ryhmittele työtiloittain',
    allPinned: 'Kaikki täällä on kiinnitetty. Poista keskustelu kiinnityksestä, niin se näkyy viimeisimmissä.',
    shiftClickHint: 'Shift-napsauta keskustelua kiinnittääksesi sen',
    noWorkspace: 'Ei työtilaa',
    noProject: 'Ei projektia',
    projectEmpty: 'Ei vielä istuntoja',
    noSessions: 'Ei vielä istuntoja',
    projects: {
      sectionLabel: 'Projektit',
      newButton: 'Uusi projekti',
      createTitle: 'Uusi projekti',
      createDesc: 'Nimeä työtila ja lisää yksi tai useampi kansio.',
      renameTitle: 'Nimeä projekti uudelleen',
      addFolderTitle: 'Lisää kansio',
      namePlaceholder: 'esim. Skunkworks',
      foldersLabel: 'Kansiot',
      ideaLabel: 'Ajatus',
      ideaPlaceholder: 'Mistä tässä projektissa on kyse? (tallennetaan tiedostoon IDEA.md)',
      ideaGenerate: 'Luo idea',
      ideaGenerating: 'Luodaan…',
      ideaShuffle: 'Sekoita mallipohjat',
      noFolders: 'Kansioita ei ole vielä lisätty.',
      addFolder: 'Lisää kansio',
      primaryBadge: 'ensisijainen',
      removeFolder: 'Poista',
      create: 'Luo',
      menu: 'Projektin toiminnot',
      menuRename: 'Nimeä uudelleen',
      menuAppearance: 'Ulkoasu',
      noColor: 'Ei väriä',
      menuAddFolder: 'Lisää kansio',
      menuSetActive: 'Aseta aktiiviseksi',
      menuDelete: 'Poista',
      reveal: 'Näytä kansiossa',
      copyPath: 'Kopioi polku',
      removeFromSidebar: 'Piilota sivupalkista',
      createFailed: 'Projektin luonti epäonnistui',
      staleBackend:
        'Päivitä OpenAmer-taustaosa projektien luomiseksi — taustaosasi on vanhempi kuin tämä työpöytäsovellus (Asetukset → Päivitykset → Taustaosa).',
      deleteConfirm:
        'Tämä poistaa tallennetun projektin OpenAmerista. Tiedostot, git-repot ja worktreet säilyvät koskemattomina.',
      startWork: 'Uusi worktree',
      newWorktreeTitle: 'Uusi worktree',
      newWorktreeDesc: 'Anna tälle worktreelle haaran nimi.',
      branchPlaceholder: 'esim. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Hae haaroja…',
      baseBranchNone: 'Haaroja ei löytynyt',
      startWorkFailed: 'Worktreen luonti epäonnistui',
      convertBranch: 'Muunna haara…',
      convertBranchTitle: 'Muunna haara',
      convertBranchDesc: 'Avaa käytössä olevat haarat tai luo worktree vapaalle haaralle.',
      convertBranchPlaceholder: 'Hae haaroja…',
      convertBranchInstead: 'Muunna olemassa oleva haara',
      branchOpenExisting: 'Avaa',
      branchSwitchHome: 'vaihda kotiin',
      branchCreateWorktree: 'uusi worktree',
      branchesLoading: 'Ladataan haaroja…',
      noBranches: 'Haaroja ei löytynyt',
      removeWorktree: 'Poista worktree',
      removeWorktreeFailed: 'Worktreen poisto epäonnistui (keskeneräisiä muutoksia?)',
      removeWorktreeConfirm:
        'Poista se gitistä (poistaa worktree-hakemiston; haara säilyy), tai piilota vain kaistale sivupalkista ja jätä worktree levylle.',
      removeWorktreeDirty:
        'Tässä worktreessä on keskeneräisiä muutoksia. Poista se pakotetusti (hylkää muutokset), tai piilota vain kaistale ja säilytä se levyllä.',
      forceRemove: 'Poista pakotetusti',
      enter: label => `Avaa ${label}`,
      reorder: label => `Järjestä ${label}`,
      toggle: label => `Näytä tai piilota ${label} istuntoa`,
      back: 'Kaikki projektit'
    },
    newSessionIn: label => `Uusi istunto kohteessa ${label}`,
    showMoreIn: (count, label) => `Näytä ${count} lisää kohteessa ${label}`,
    loading: 'Ladataan…',
    loadMore: 'Lataa lisää',
    loadCount: step => `Lataa ${step} lisää`,
    row: {
      pin: 'Kiinnitä',
      unpin: 'Poista kiinnitys',
      copyId: 'Kopioi tunniste',
      export: 'Vie',
      branchFrom: 'Haara',
      rename: 'Nimeä uudelleen',
      archive: 'Arkistoi',
      newWindow: 'Uusi ikkuna',
      hideTabBar: 'Piilota välilehtipalkki',
      openInNewTab: 'Avaa uudessa välilehdessä',
      openInSplit: 'Avaa jaetussa näkymässä',
      copyIdFailed: 'Istunnon tunnusta ei voitu kopioida',
      actionsFor: title => `Toiminnot kohteelle ${title}`,
      sessionActions: 'Istunnon toiminnot',
      sessionRunning: 'Istunto käynnissä',
      needsInput: 'Tarvitsee syötteesi',
      waitingForAnswer: 'Odotetaan vastaustasi',
      finishedUnread: 'Valmis — lukematon',
      backgroundRunning: 'Taustatehtävä käynnissä',
      handoffOrigin: platform => `Siirretty kohteesta ${platform}`,
      ownedByProfile: profile => `Profiili: ${profile}`,
      renamed: 'Nimetty uudelleen',
      renameFailed: 'Uudelleennimeäminen epäonnistui',
      renameTitle: 'Nimeä istunto uudelleen',
      renameDesc: 'Anna tälle keskustelulle mieleenpainuva otsikko. Jätä tyhjäksi tyhjentääksesi.',
      untitledPlaceholder: 'Nimetön istunto',
      untitledChat: id => `Keskustelu ${id}`,
      ageNow: 'nyt',
      ageDay: 'pv',
      ageHour: 't',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Aiemmin tänään',
      yesterday: 'Eilen',
      thisWeek: 'Aiemmin tällä viikolla',
      lastWeek: 'Viime viikolla',
      thisMonth: 'Aiemmin tässä kuussa'
    }
  },
  composer: {
    message: 'Viesti',
    wakingProfile: profile => `Herätetään ${profile}…`,
    placeholderStarting: 'Käynnistetään OpenAmer...',
    placeholderReconnecting: 'Yhdistetään uudelleen OpenAmeriin…',
    placeholderFollowUp: 'Lähetä jatkoviesti',
    newSessionPlaceholders: [
      'Mitä rakennamme?',
      'Anna OpenAmerille tehtävä',
      'Mitä mielessäsi on?',
      'Kuvaile tarpeesi',
      'Mihin ryhdymme?',
      'Kysy mitä tahansa',
      'Aloita tavoitteesta'
    ],
    followUpPlaceholders: [
      'Lähetä jatkoviesti',
      'Lisää kontekstia',
      'Tarkenna pyyntöä',
      'Mitä seuraavaksi?',
      'Jatka',
      'Vie pidemmälle',
      'Säädä tai jatka'
    ],
    startVoice: 'Aloita äänikeskustelu',
    queueMessage: 'Jonota viesti',
    steer: 'Ohjaa nykyistä ajoa',
    stop: 'Pysäytä',
    send: 'Lähetä',
    speaking: 'Puhuu',
    transcribing: 'Litteroidaan',
    thinking: 'Ajattelee',
    muted: 'Mykistetty',
    listening: 'Kuuntelee',
    muteMic: 'Mykistä mikrofoni',
    unmuteMic: 'Poista mikrofonin mykistys',
    stopListening: 'Lopeta kuuntelu ja lähetä',
    stopShort: 'Pysäytä',
    endConversation: 'Lopeta äänikeskustelu',
    endShort: 'Päätä',
    stopDictation: 'Lopeta sanelu',
    transcribingDictation: 'Litteroidaan sanelua',
    voiceDictation: 'Äänisanelu',
    speakReplies: 'Lue vastaukset ääneen',
    stopSpeakingReplies: 'Lopeta vastausten lukeminen ääneen',
    lookupLoading: 'Haetaan…',
    lookupNoMatches: 'Ei osumia.',
    lookupTry: 'Kokeile',
    lookupOr: 'tai',
    commonCommands: 'Yleiset komennot',
    hotkeys: 'Pikanäppäimet',
    helpFooter: 'avaa koko paneelin · askelpalautin sulkee',
    commandDescs: {
      '/help': 'täysi luettelo komennoista + pikanäppäimistä',
      '/clear': 'aloita uusi istunto',
      '/resume': 'jatka aiempaa istuntoa',
      '/details': 'säädä keskustelulokin tarkkuustasoa',
      '/copy': 'kopioi valinta tai viimeisin avustajan viesti',
      '/quit': 'poistu OpenAmerista'
    },
    hotkeyDescs: {
      'composer.mention': 'viittaa tiedostoihin, kansioihin, URL-osoitteisiin, gitiin',
      'composer.slash': 'vinoviivakomentovalikko',
      'composer.help': 'tämä pikaohje (sulje Delete-näppäimellä)',
      'composer.sendNewline': 'lähetä · Shift+Enter rivinvaihtoon',
      'composer.sendQueued': 'lähetä seuraava jonossa oleva vuoro',
      'keybinds.openPanel': 'kaikki pikanäppäimet',
      'composer.cancel': 'sulje ponnahdusikkuna · peruuta suoritus',
      'composer.history': 'selaa ponnahdusikkunaa / historiaa'
    },
    attachUrlTitle: 'Liitä URL-osoite',
    attachUrlDesc: 'OpenAmer hakee sivun ja sisällyttää sen tämän vuoron kontekstiin.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Sisällytä koko URL-osoite, esim. ',
    attach: 'Liitä',
    queued: count => `${count} Jonossa`,
    queuedPaused: count => `${count} Jonossa — keskeytetty`,
    attachmentOnly: 'Pelkkä liitevuoro',
    emptyTurn: 'Tyhjä vuoro',
    attachments: count => `${count} ${count === 1 ? 'liite' : 'liitteet'}`,
    editingInComposer: 'Muokataan kirjoituskentässä',
    editingQueuedInComposer: 'Muokataan jonossa olevaa vuoroa kirjoituskentässä',
    queueEdit: 'Muokkaa',
    queueSendNext: 'Seuraava',
    queueSend: 'Lähetä',
    queueDelete: 'Poista',
    queueResume: 'Jatka',
    queueResumeTip: 'Pysäytys keskeytti — jatka jonossa olevien vuorojen lähettämistä',
    queueStuckTitle: 'Jonossa olevaa viestiä ei lähetetty',
    queueStuckBody:
      'Jonossa olevan vuoron lähettäminen epäonnistui toistuvasti. Se on yhä jonossa – yritä lähettää se uudelleen.',
    previewUnavailable: 'Esikatselu ei ole saatavilla',
    previewLabel: label => `Esikatselu ${label}`,
    couldNotPreview: label => `Kohteen ${label} esikatselu ei onnistunut`,
    removeAttachment: label => `Poista ${label}`,
    dictating: 'Sanelu käynnissä',
    preparingAudio: 'Valmistellaan ääntä',
    speakingResponse: 'Puhutaan vastausta',
    readingAloud: 'Luetaan ääneen',
    themeSuggestions: 'Työpöytäteeman ehdotukset',
    noMatchingThemes: 'Ei vastaavia teemoja.',
    themeTryPre: 'Kokeile ',
    themeTryPost: '.',
    attachLabel: 'Liitä',
    files: 'Tiedostot…',
    folder: 'Kansio…',
    images: 'Kuvat…',
    pasteImage: 'Liitä kuva',
    url: 'URL…',
    promptSnippets: 'Kehotepätkät…',
    tipPre: 'Vinkki: kirjoita ',
    tipPost: ' viitataksesi tiedostoihin suoraan.',
    snippetsTitle: 'Kehotepätkät',
    snippetsDesc: 'Valitse aloituskehote lisättäväksi kirjoituskenttään.',
    dropFiles: 'Pudota tiedostot liitettäväksi',
    dropSession: 'Pudota linkittääksesi tämän keskustelun',
    snippets: {
      codeReview: {
        label: 'Koodikatselmointi',
        description:
          'Tarkasta nykyinen muutos regressioiden, pudonneiden reunatapausten ja puuttuvien testien varalta.',
        text: 'Tarkista tämä bugien, regressioiden ja puuttuvien testien varalta.'
      },
      implementationPlan: {
        label: 'Toteutussuunnitelma',
        description: 'Hahmottele lähestymistapa ennen koodiin koskemista, jotta diff pysyy kohdennettuna.',
        text: 'Laadi tiivis toteutussuunnitelma ennen koodin muuttamista.'
      },
      explainThis: {
        label: 'Selitä tämä',
        description: 'Käy läpi, miten valittu koodi toimii, ja linkitä keskeisiin tiedostoihin.',
        text: 'Selitä, miten tämä toimii, ja osoita keskeiset tiedostot.'
      }
    },
    promptLab: {
      title: 'Kehotelaboratorio',
      description: 'Hae, selaa aiheittain tai tallenna omia kehotteitasi.',
      searchPlaceholder: 'Etsi kehotteita',
      saved: 'Tallennetut kehotteet',
      savedEmpty: 'Ei vielä tallennettuja kehotteita',
      topicsTitle: 'Aiheet',
      showLess: 'Näytä vähemmän',
      showMore: 'Näytä lisää',
      filterAll: 'Kaikki',
      filterCore: 'OpenAmer',
      filterOwn: 'Omat',
      empty: 'Ei vastaavia kehotteita',
      emptyHint: 'Valitse toinen aihe tai tyhjennä haku.',
      newPrompt: 'Uusi kehotte',
      newPromptTitle: 'Otsikko',
      newPromptBody: 'Kehoteteksti [paikkamerkeillä]',
      savePrompt: 'Tallenna kehotte',
      cancelPrompt: 'Peruuta',
      bookmark: 'Kirjanmerkki',
      unsavePrompt: 'Poista kirjanmerkki',
      removePrompt: 'Poista kehotte',
      suggestedByCore: 'OpenAmerin ehdotukset',
      createdByYou: 'Omasi',
      insertHint: 'kehotteessa lisää sen kirjoittimeen',
      topics: {
        analyze: 'Analysoi',
        ask: 'Kysy',
        assist: 'Avusta',
        followUp: 'Seuranta',
        code: 'Koodaa',
        create: 'Luo',
        edit: 'Muokkaa',
        learn: 'Opi',
        optimize: 'Optimoi',
        personalize: 'Personoi',
        prepare: 'Valmistele',
        troubleshoot: 'Vianmääritys'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vertaa AI-avusteista analyysia manuaaliseen analyysiin tarkoitukseen [purpose]: vahvuudet, katvealueet ja mikä menetelmä voittaa missäkin tapauksessa.',
          title: 'Vertaa AI:ta manuaaliseen analyysiin'
        },
        'compare-options': {
          body: 'Listaa [Option A]:n ja [Option B]:n hyödyt ja haitat projektille [project] samoilla kriteereillä ja suosittele sitten yhtä perusteluineen.',
          title: 'Punnitse vaihtoehtoja A ja B'
        },
        'compare-history': {
          body: 'Vertaa, miten [projects or approaches] suoriutuivat ajanjaksolla [time range], ja poimi opit, jotka pätevät edelleen.',
          title: 'Vertaa aiempaa suoriutumista'
        },
        'summarize-differences': {
          body: 'Tiivistä [tool 1]:n ja [tool 2]:n keskeiset erot käyttötapaukselle [use case] taulukkoon: kyvykkyys, kustannus, työmäärä, riski.',
          title: 'Tiivistä työkalujen erot'
        },
        'root-cause': {
          body: 'Analysoi [symptom] ja erota juurisyy sivuilmiöstä. Nimeä jokaiselle hypoteesille tarkistus, joka kumoaisi sen.',
          title: 'Erota syy oireesta'
        },
        'measure-claim': {
          body: 'Väitteeni on [claim]. Määritä täsmällinen mittaus, joka todistaisi tai kumoaisi sen, suorita se ja raportoi luku.',
          title: 'Muuta väite mittaukseksi'
        },
        'clarify-scope': {
          body: 'Ennen kuin toteutat [task], kysy minulta viisi kysymystä, joiden vastaukset muuttaisivat suunnittelua eniten.',
          title: 'Selvennä ennen rakentamista'
        },
        'challenge-assumptions': {
          body: 'Listaa kaikki oletukset, joita tämä suunnitelma tekee aiheesta [alue]. Merkitse, mitkä on vahvistettu ja mitkä ovat arvauksia.',
          title: 'Paljasta piilevät oletukset'
        },
        'whats-missing': {
          body: 'Mitä tästä puuttuu, jotta [tavoite] olisi valmis? Nimeä puutteet erikseen todisteissa, testeissä, dokumentaatiossa ja virheenkäsittelyssä.',
          title: 'Mitä vielä puuttuu'
        },
        'decision-record': {
          body: 'Kirjoita lyhyt päätösmerkintä päätöksestä [päätös]: konteksti, harkitut vaihtoehdot, valinta, seuraukset ja mikä sen kumoaisi.',
          title: 'Kirjoita päätösmerkintä'
        },
        'second-opinion': {
          body: 'Toimi skeptisenä arvioijana kohteelle [suunnitelma tai koodi]. Mihin arvioisit sen hajoavan ensin, ja mikä on halvin suoja sitä vastaan?',
          title: 'Hanki toinen mielipide'
        },
        'plan-my-day': {
          body: 'Järjestä tämän projektin avoimet työt vaikutuksen mukaan ja valitse kolme asiaa, jotka minun pitäisi tehdä tänään, perusteluineen.',
          title: 'Suunnittele päiväni'
        },
        'summarize-thread': {
          body: 'Tiivistä tämä keskustelu: tehdyt päätökset, avoimet kysymykset ja mitä seuraavaksi. Pidä alle 150 sanassa.',
          title: 'Tiivistä tämä ketju'
        },
        'draft-reply': {
          body: 'Laadi vastaus viestiin [viesti] minun tyylilläni: lyhyt, asiallinen, ilman täytettä. Nimeä yksi asia, jonka vielä tarvitsen heiltä.',
          title: 'Laadi vastaus'
        },
        checklist: {
          body: 'Muunna [tavoite] järjestetyksi tarkistuslistaksi, jossa jokaisella kohdalla on varmistusvaihe, jotta mitään ei voi merkitä valmiiksi ilman todisteita.',
          title: 'Muunna tämä tarkistuslistaksi'
        },
        'meeting-notes': {
          body: 'Muunna nämä muistiinpanot toimenpiteiksi, joissa on omistaja ja seuraava vaihe, ja listaa sitten vielä avoimet asiat.',
          title: 'Muistiinpanot toimenpiteiksi'
        },
        'resume-work': {
          body: 'Lue tämän projektin nykytila ja kerro tarkalleen, mihin jäimme, mikä on vahvistettu ja mikä on seuraava yksittäinen askel.',
          title: 'Jatka siitä, mihin jäimme'
        },
        'find-open-todos': {
          body: 'Etsi tästä projektista TODO-, FIXME- ja puoliksi valmiit koodipolut ja järjestä ne riskin mukaan, jos ne jätetään ennalleen.',
          title: 'Etsi avoimet päät'
        },
        'recap-session': {
          body: 'Kertaa viime istunto aiheesta [aihe]: mikä muuttui levyllä, mikä oli vain väitetty ja mikä vaatii vielä todisteita.',
          title: 'Kertaa viime istunto'
        },
        'catch-up-changes': {
          body: 'Näytä, mikä tässä repossa on muuttunut [päivämäärä tai commit] jälkeen, ja erottele toimintamuutokset refaktoroinnista ja muotoilusta.',
          title: 'Ota kiinni muutoksista'
        },
        'restore-context': {
          body: 'Rakenna kontekstini tehtävälle [task] uudelleen reposta ja muistiinpanoista: mitä se tekee, miten sitä testataan ja missä se yleensä rikkoo.',
          title: 'Palauta kontekstini'
        },
        'code-review': {
          body: 'Tarkista nykyinen muutos regressioiden, pudonneiden erikoistapauksien ja puuttuvien testien varalta. Raportoi löydöt vakavuusasteen mukaan tiedoston ja rivin kanssa.',
          title: 'Koodikatselmus'
        },
        'implementation-plan': {
          body: 'Kirjoita lyhyt toteutussuunnitelma ennen koodin muokkaamista: tiedostot, muutosten järjestys, riskit ja miten jokainen vaihe varmennetaan.',
          title: 'Toteutussuunnitelma'
        },
        'explain-this': {
          body: 'Selitä, miten tämä toimii, ja osoita tärkeät tiedostot: aloituspiste, datavirta ja se vaikeasti ymmärrettävä osa.',
          title: 'Selitä tämä koodi'
        },
        'write-tests': {
          body: 'Kirjoita tämän muutoksen puuttuvat testit, mukaan lukien yksi, joka epäonnistuu ennen korjausta. Suorita ne ja näytä tuloste.',
          title: 'Kirjoita puuttuvat testit'
        },
        'find-bug': {
          body: 'Etsi, miksi [symptom] tapahtuu. Muodosta yksi hypoteesi kerrallaan, todista tai kaadu se mittauksella ja muuta koodia vasta sitten.',
          title: 'Etsi virhe'
        },
        'tighten-diff': {
          body: 'Pienennä tämä muutos pienimmäksi diffiksi, joka ratkaisee ongelman. Luettele, mitä jätät pois ja miksi.',
          title: 'Pidä diffi pienenä'
        },
        'scaffold-feature': {
          body: 'Rakenna [feature] alusta loppuun: datamalli, aloituspiste, testit ja dokumentaatio. Nimeä jokainen luomasi tiedosto.',
          title: 'Rakenna ominaisuus'
        },
        'write-readme': {
          body: 'Kirjoita tälle projektille README: mitä se tekee, miten se suoritetaan, miten toimivuus varmennetaan ja mitkä ovat tunnetut rajoitteet.',
          title: 'Kirjoita README'
        },
        'api-endpoint': {
          body: 'Lisää päätepiste resurssille [resource]: reitti, validointi, virhetapaukset ja testi jokaista tapausta kohti. Noudata olemassa olevia käytänteitä.',
          title: 'Lisää päätepiste'
        },
        'ui-component': {
          body: 'Rakenna [component] olemassa olevilla peruskomponenteilla: lataus-, tyhjä-, virhe- ja täysi-tilat sekä näppäimistösyöte.',
          title: 'Rakenna käyttöliittymäkomponentti'
        },
        'sample-data': {
          body: 'Luo realistista esimerkkidataa kohteelle [entity]: 20 riviä, jotka paljastavat käyttöliittymän erikoistapaukset.',
          title: 'Luo esimerkkidataa'
        },
        'rename-across': {
          body: 'Nimeä [old name] uudelleen [new name] -nimiseksi kaikkialla, missä sitä käytetään, mukaan lukien testit, dokumentaatio ja konfiguraatio. Näytä lista ennen muokkausta.',
          title: 'Nimeä koko koodipohjassa uudelleen'
        },
        'extract-function': {
          body: 'Nosta [block] omaksi nimetyksi funktioksi ja lisää sille testi. Pidä toiminta ennallaan ja perustele nimi.',
          title: 'Nosta funktioksi'
        },
        'migrate-api': {
          body: 'Siirrä [call site] käyttämään [new API]. Luettele kaikki toimintaerot ja peitä jokainen testillä.',
          title: 'Siirrä uuteen API-rajapintaan'
        },
        'update-deps': {
          body: 'Päivitä [dependency] uusimpaan yhteensopivaan versioon, aja tarkistukset ja raportoi, mikä rikkoutui, sekä esitä korjaava diff.',
          title: 'Päivitä riippuvuudet'
        },
        'format-pass': {
          body: 'Aja formaatti [path] erillisenä committina, jotta seuraava oikea muutos pysyy luettavana. Todista, että diff on pelkkää formaattia.',
          title: 'Pelkkä formaattiaj'
        },
        'tour-codebase': {
          body: 'Anna minulle lukukierros tähän koodipohjaan: viisi tiedostoa, jotka selittävät suurimman osan siitä, oikeassa järjestyksessä, yksi lause kullekin.',
          title: 'Lukukierros koodipohjassa'
        },
        'teach-concept': {
          body: 'Opeta minulle [concept] alkaen siitä, mitä jo tiedän [related thing]-aiheesta, yhdellä lasketulla esimerkillä ja yhdellä ansalla.',
          title: 'Opeta käsite'
        },
        'trace-dataflow': {
          body: 'Jäljitä [value] siitä, missä se tulee järjestelmään, siihen, missä se tallennetaan ja renderöidään. Nimeä jokainen hyppy tiedostolla ja funktiolla.',
          title: 'Jäljitä datan kulku'
        },
        'quiz-me': {
          body: 'Kysy minulta [topic]-aiheeseen viisi kysymystä, jotka vaikeutuvat, ja selitä sitten ne, jotka jään väliin.',
          title: 'Kysy minulta'
        },
        'reading-list': {
          body: 'Anna minulle lyhyt lukulista aiheesta [topic]: ensimmäisinä alkuperäiset lähteet, ja kullekin mitä se vastaa ja mitä se ei vastaa.',
          title: 'Kokoa lukulista'
        },
        'profile-hotpath': {
          body: 'Profiloi [path or function] ja nimeä kolme suurinta kustannusta lukuineen. Älä muuta mitään, ennen kuin mittaus on toistettu.',
          title: 'Profiloi kuuma polku'
        },
        'reduce-tokens': {
          body: 'Puolita [prompt or request]-tokenkustannus menettämättä niitä osia, jotka vaikuttavat vastaukseen. Näytä ennen ja jälkeen.',
          title: 'Pienennä tokenkustannusta'
        },
        'cache-plan': {
          body: 'Suunnittele välimuisti [call]-kutsulle: avain, mitätöinti, vanhentumisriski ja testi, joka todistaa, ettei vanhaa lukua voi tapahtua.',
          title: 'Lisää välimuisti'
        },
        'query-tuning': {
          body: 'Nopeuta [query]-kyselyä ja näytä suunnitelma ennen ja jälkeen. Jos suunnitelma ei muutu, kerro se ja lopeta.',
          title: 'Optimoi kysely'
        },
        'bundle-size': {
          body: 'Selitä miksi [bundle] kasvoi [size] verran ja poista kasvu muuttamatta toimintaa. Todista kokeroikkuusero.',
          title: 'Pienennä bundlea'
        },
        'set-tone': {
          body: 'Tästä lähtien vastaa [tone, e.g. blunt and short] -tyylillä. Pidä koodi ja commitit englanniksi.',
          title: 'Aseta sävy'
        },
        'set-format': {
          body: 'Vastaa ensin tuloksella, sitten enintään kolmella tukevalla rivillä. Ei esipuheita eikä yhteenvetoa lopussa.',
          title: 'Aseta vastausmuoto'
        },
        'define-boundaries': {
          body: 'Muista nämä säännöt tälle projektille: aina [do this], koskaan [do that]. Sovella niitä kysymättä uudelleen.',
          title: 'Määritä, mitä tehdä ja mitä ei tehdä'
        },
        'remember-context': {
          body: 'Tallenna tämä pysyvänä kontekstina: [fact]. Käytä sitä tulevissa istunnoissa kysymättä.',
          title: 'Muista tämä konteksti'
        },
        'explain-my-style': {
          body: 'Lue viimeisimmät viestini ja kuvaile työskentelytyylini viidessä kohdassa, sitten kerro mitä sinun pitäisi muuttaa siihen sopivaksi.',
          title: 'Lue työskentelytyylini'
        },
        'release-checklist': {
          body: 'Kirjoita julkaisun tarkistuslista versiolle [version]: mitä on varmennettu, mitä julkaistaan, mitä tiedotetaan ja mikä on palautuksen käynnistin.',
          title: 'Julkaisun tarkistuslista'
        },
        'migration-plan': {
          body: 'Kirjoita siirtymäsuunnitelma muutokselle [change]: vaiheiden järjestys, mitä voidaan suorittaa turvallisesti kahdesti ja miten jokainen vaihe varmennetaan.',
          title: 'Siirtymäsuunnitelma'
        },
        'test-plan': {
          body: 'Kirjoita testisuunnitelma ominaisuudelle [feature]: olennaiset tapaukset, yksi testi kullekin, ja mikä testi kirjoittaisit ensimmäisenä.',
          title: 'Testisuunnitelma'
        },
        'risk-register': {
          body: 'Luettele suunnitelman [plan] riskit todennäköisyyden, vaikutuksen ja halvimman varhaisen signaalin perusteella.',
          title: 'Riskirekisteri'
        },
        'rollback-plan': {
          body: 'Kirjoita palautussuunnitelma muutokselle [change]: tarkat vaiheet takaisin, mitä dataa on säilytettävä ja miten palautuksen toimivuus todistetaan.',
          title: 'Palautussuunnitelma'
        },
        'debug-repro': {
          body: 'Rakenna [bug]:sta pienin toisto ja näytä sen epäonnistuvan. Älä korjaa ennen kuin toisto on luotettava.',
          title: 'Rakenna toisto'
        },
        'read-stacktrace': {
          body: 'Lue tämä pinojäljitys, nimeä ensimmäinen kehys, joka kuuluu meille, ja kerro, missä tilassa koodi oli siinä kohdassa.',
          title: 'Lue pinojäljitys'
        },
        'flaky-test': {
          body: 'Selvitä, miksi [test] on epävakaa: johtuuko se ajoituksesta, jaetusta tilasta vai ympäristöstä? Raportoi todisteet ja korjaa sitten syy.',
          title: 'Kesytä epävakaa testi'
        },
        'env-diff': {
          body: 'Vertaa ympäristöä, jossa [thing] toimii, siihen, jossa se epäonnistuu: versiot, polut, ympäristömuuttujat, käyttöoikeudet.',
          title: 'Vertaa ympäristöjä'
        },
        'recover-state': {
          body: 'Tämä tila on rikki: [symptom]. Selvitä, mikä on vielä ehjää, varmuuskopioi se ja korjaa sitten yksi todennettava vaihe kerrallaan.',
          title: 'Palauta rikkoutunut tila'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentit',
    background: count => `${count} Tausta`,
    subagents: count => `${count} alagentti${count === 1 ? 'Ala-agentti' : 'Ala-agentit'}`,
    todos: (done, total) => `Tehtävät ${done}/${total}`,
    running: 'Käynnissä',
    stop: 'Pysäytä',
    dismiss: 'Hylkää',
    exit: code => `poistu ${code}`,
    coding: {
      title: 'Työpuu',
      noBranch: 'Ei haaraa',
      detached: 'irrallinen',
      clean: 'Puhdas',
      changed: count => `${count} muutettu`,
      ahead: count => `${count} edellä`,
      behind: count => `${count} jäljessä`,
      review: 'Tarkista',
      close: 'Sulje',
      openChanges: 'Avaa muutokset',
      openFile: 'Avaa tiedosto',
      stage: 'Valmistele',
      unstage: 'Poista valmistelusta',
      stageAll: 'Valmistele kaikki',
      viewAsTree: 'Näytä puuna',
      viewAsList: 'Näytä luettelona',
      revert: 'Palauta',
      revertAll: 'Palauta kaikki',
      revertConfirm:
        'Hylätäänkö tämän tiedoston muutokset ja palautetaanko se viimeksi commitettuun tilaan? Tätä ei voi peruuttaa.',
      revertAllConfirm:
        'Hylätäänkö kaikki muutokset ja palautetaanko tiedostot viimeksi commitettuun tilaan? Tätä ei voi peruuttaa.',
      staged: 'Vaiheistettu',
      noChanges: 'Ei muutoksia',
      notRepo: 'Ei git-repositorio',
      noDiff: 'Ei näytettävää eroa',
      scopeUncommitted: 'Committoimattomat',
      scopeBranch: 'Haara',
      scopeLastTurn: 'Viimeisin vuoro',
      commit: 'Kommitoi',
      commitAndPush: 'Commit & push',
      commitPlaceholder: 'Viesti (⌘↵ committoi)',
      generateCommitMessage: 'Luo commit-viesti',
      stopGenerating: 'Lopeta generointi',
      createPr: 'Luo PR',
      openPr: 'Avaa PR',
      ghMissing: 'Asenna GitHub CLI (gh) ja kirjaudu sisään avataksesi PR:t',
      agentShip: 'Pyydä OpenAmer avaamaan PR',
      agentShipPrompt:
        'Tarkista nykyiset muutokset, commitoi ne selkeällä conventional-commit-viestillä, pushaa haara ja avaa pull request.',
      newBranch: 'Uusi haara',
      branchOffFrom: base => `Uusi haara lähteestä ${base}`,
      switchTo: branch => `Vaihda haaraan ${branch}`,
      switchFailed: branch => `Haaraan ${branch} ei voitu vaihtaa`,
      worktrees: 'Työpuut'
    }
  },
  updates: {
    stages: {
      idle: 'Valmistellaan…',
      prepare: 'Valmistellaan…',
      fetch: 'Ladataan…',
      pull: 'Kohta valmista…',
      pydeps: 'Viimeistellään…',
      update: 'Päivitetään OpenAmer…',
      rebuild: 'Rakennetaan työpöytäsovellus uudelleen…',
      restart: 'Käynnistetään OpenAmer uudelleen…',
      done: 'Päivitys valmis',
      manual: 'Päivitä päätteestä',
      guiSkew: 'Päivitä työpöytäsovellus',
      error: 'Päivitys keskeytetty'
    },
    checking: 'Etsitään päivityksiä…',
    checkFailedTitle: 'Päivityksiä ei voitu tarkistaa',
    tryAgain: 'Yritä uudelleen',
    notAvailableTitle: 'Päivitystä ei saatavilla',
    unsupportedMessage: 'Tämä OpenAmer-versio ei voi päivittää itseään sovelluksen sisältä.',
    connectionRetry: 'Tarkista yhteytesi ja yritä uudelleen.',
    latestBody: 'Käytössäsi on uusin versio.',
    latestBodyBackend: 'Taustajärjestelmässä on uusin versio.',
    allSetTitle: 'Kaikki valmista',
    availableTitle: 'Uusi päivitys saatavilla',
    availableBody: 'Uusi OpenAmer-versio on valmis asennettavaksi.',
    availableTitleBackend: 'Taustajärjestelmän päivitys saatavilla',
    availableBodyBackend: 'Yhdistetyn OpenAmer-taustajärjestelmän uudempi versio on valmis asennettavaksi.',
    availableBodyNoChangelog: 'Uudempi versio on valmis. Julkaisutiedot eivät ole saatavilla tälle asennustyypille.',
    updateNow: 'Päivitä nyt',
    maybeLater: 'Ehkä myöhemmin',
    moreChanges: count => `+ ${count} lisää ${count === 1 ? 'muutos' : 'muutokset'} mukana.`,
    manualTitle: 'Päivitä päätteestä',
    manualBody: 'Asensit OpenAmerin komentoriviltä, joten päivitykset ajetaan myös siellä. Liitä tämä päätteeseen:',
    manualPickedUp: 'OpenAmer ottaa uuden version käyttöön seuraavalla käynnistyskerralla.',
    guiSkewTitle: 'Päivitä työpöytäsovellus',
    guiSkewBody:
      'Taustajärjestelmä päivitettiin, mutta tätä työpöytäsovelluksen pakettia ei muutettu. Päivitä tai asenna OpenAmer-työpöytäsovellus uudelleen (AppImage / .deb / .rpm) vastaamaan sitä.',
    copy: 'Kopioi',
    copied: 'Kopioitu',
    done: 'Valmis',
    applyingBody:
      'OpenAmer-päivitys jatkaa omassa ikkunassaan ja avaa OpenAmerin automaattisesti, kun se on valmis. Älä avaa OpenAmeria itse päivityksen aikana.',
    applyingBodyBackend:
      'Etätaustapalvelu asentaa päivitystä ja käynnistyy uudelleen. OpenAmer yhdistää automaattisesti, kun se on palannut.',
    applyingClose: 'Tämä ikkuna sulkeutuu päivityksen ajaksi, minkä jälkeen OpenAmer avautuu itsestään.',
    errorTitle: 'Päivitys ei valmistunut',
    errorBody: 'Ei hätää — mitään ei menetetty. Voit yrittää uudelleen nyt.',
    notNow: 'Ei nyt',
    applyStatus: {
      preparing: 'Päivitetään taustapalvelua…',
      pulling: 'Taustapalvelu päivittyy…',
      restarting: 'Taustapalvelu käynnistyy uudelleen päivityksen lataamiseksi…',
      notAvailable: 'Päivitys ei ole saatavilla tälle taustapalvelulle.',
      failed: 'Taustapalvelun päivitys epäonnistui.',
      noReturn: 'Taustapalvelu ei palannut verkkoon. Päivitys ei ehkä valmistunut — tarkista taustapalvelun isäntä.'
    },
    appErrors: {
      updateLocked:
        'Päivitys keskeytetty: toinen OpenAmer-ikkuna tai openamer-pääte pitää tämän asennuksen avoinna. Sulje se ja yritä uudelleen.',
      updateFailed: 'Päivitys ei valmistunut. Ei hätää — mitään ei menetetty. Voit yrittää uudelleen nyt.'
    }
  },
  install: {
    stageStates: {
      pending: 'Odottaa',
      running: 'Asennetaan',
      succeeded: 'Valmis',
      skipped: 'Ohitettu',
      failed: 'Epäonnistui'
    },
    oneTimeTitle: 'OpenAmer tarvitsee kertaluonteisen asennuksen',
    unsupportedDesc: platform =>
      `Automaattinen ensikäynnistyksen asennus ei ole vielä saatavilla alustalla ${platform}. Avaa Pääte ja suorita alla oleva komento, käynnistä sitten tämä sovellus uudelleen. Seuraavat käynnistykset ohittavat tämän vaiheen.`,
    installCommand: 'Asennuskomento',
    copyCommand: 'Kopioi komento',
    viewDocs: 'Näytä asennusohjeet',
    installTo: 'Asennetaan kohteeseen',
    retryAfterRun: 'Olen suorittanut sen -- yritä uudelleen',
    setupChoiceTitle: 'Määritä OpenAmer Desktop',
    setupChoiceDesc:
      'Yhdistä tämä sovellus jo käytössä olevaan OpenAmer-yhdyskäytävään tai asenna OpenAmer paikallisesti tälle tietokoneelle.',
    connectExistingTitle: 'Yhdistä olemassa olevaan OpenAmeriin',
    connectExistingShort: 'Yhdistä olemassa oleva',
    connectExistingDesc:
      'Käytä etätaustapalvelua istuntotunnuksella tai selaimen kirjautumisella. Paikallista asennusta ei aloiteta.',
    installLocalTitle: 'Asenna OpenAmer paikallisesti',
    installLocalDesc: 'Lataa OpenAmer, luo sen Python-ympäristö ja suorita taustapalvelu tällä tietokoneella.',
    localStartUnavailable:
      'Paikallista asennusta ei voitu aloittaa. Käynnistä OpenAmer Desktop uudelleen ja yritä uudelleen.',
    remoteSetupTitle: 'Yhdistä olemassa olevaan OpenAmeriin',
    remoteSetupDesc:
      'Anna yhdyskäytävän URL-osoite. OpenAmer Desktop tunnistaa, tarvitaanko tunnus vai selaimen kirjautuminen.',
    remoteUrlTitle: 'Yhdyskäytävän URL',
    remoteUrlDesc: 'Käytä OpenAmer-yhdyskäytävän perus-URL-osoitetta ja sisällytä https://, kun käytät etäyhteyttä.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Tunnistetaan yhdyskäytävän todennus...',
    probeError: 'OpenAmer-yhdyskäytävään ei saatu yhteyttä.',
    identityProvider: 'identiteetintarjoajasi',
    authTitle: 'Todennus',
    authNeedsOauth: provider => `Kirjaudu sisään ${provider} avulla ennen tämän yhdyskäytävän testaamista.`,
    authSignedIn: 'Selaimen sisäänkirjautuminen valmis.',
    connected: 'Yhdistetty',
    signIn: 'Kirjaudu sisään',
    signInWith: provider => `Kirjaudu sisään ${provider} avulla`,
    enterUrlFirst: 'Syötä ensin yhdyskäytävän URL-osoite.',
    signInIncomplete: 'Kirjautumisikkuna suljettiin ennen todennuksen valmistumista.',
    tokenTitle: 'Istuntotunnus',
    tokenDesc: 'Liitä istuntotunnus etäyhdyskäytävän .env-tiedostosta.',
    pasteSessionToken: 'Liitä istuntotunnus',
    incompleteSignInTest: 'Kirjaudu sisään ennen tämän OAuth-suojatun yhdyskäytävän testaamista.',
    incompleteTokenTest: 'Syötä istuntotunnus ennen tämän yhdyskäytävän testaamista.',
    testConnection: 'Testaa yhteys',
    testSucceeded: (baseUrl, version) => `Yhdistetty ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Käytä ja yhdistä uudelleen',
    backToSetup: 'Takaisin',
    failedTitle: 'Asennus epäonnistui',
    settingUpTitle: 'Valmistellaan OpenAmer Agent',
    finishingTitle: 'Viimeistellään',
    failedDesc:
      'Yksi asennusvaiheista epäonnistui. Windowsissa tämä voi tapahtua, jos toinen OpenAmer CLI- tai työpöytäinstanssi on käynnissä. Pysäytä kaikki käynnissä olevat OpenAmer-instanssit ja yritä uudelleen. Tarkista alla olevat tiedot tai työpöytäloki saadaksesi koko lokin.',
    activeDesc:
      'Tämä on kertaluonteinen käyttöönotto. OpenAmer-asentaja lataa riippuvuuksia ja määrittää tietokoneesi. Seuraavat käynnistykset ohittavat tämän vaiheen.',
    progress: (completed, total) => `${completed} / ${total} vaihetta valmiina`,
    currentStage: stage => ` -- nyt: ${stage}`,
    fetchingManifest: 'Haetaan asentajan manifestia...',
    error: 'Virhe',
    hideOutput: 'Piilota asentajan tuloste',
    showOutput: 'Näytä asentajan tuloste',
    lines: count => `${count} ${count === 1 ? 'rivi' : 'rivit'}`,
    noOutput: 'Ei tulostetta vielä.',
    cancelling: 'Peruutetaan...',
    cancelInstall: 'Peruuta asennus',
    transcriptSaved: 'Koko loki tallennettu sijaintiin',
    copiedOutput: 'Kopioitu!',
    copyOutput: 'Kopioi tuloste',
    reloadRetry: 'Lataa uudelleen ja yritä uudelleen'
  },
  onboarding: {
    headerTitle: 'Otetaan OpenAmer Agent käyttöön',
    headerDesc:
      'Yhdistä mallipalveluntarjoaja, niin voit aloittaa keskustelun. Useimmat vaihtoehdot hoituvat yhdellä napsautuksella.',
    preparingInstall:
      'OpenAmer viimeistelee asennusta. Ensimmäisellä käynnistyksellä tämä kestää yleensä alle minuutin.',
    starting: 'Käynnistetään OpenAmer…',
    lookingUpProviders: 'Etsitään palveluntarjoajia...',
    collapse: 'Kutista',
    otherProviders: 'Muut palveluntarjoajat',
    haveApiKey: 'Minulla on API-avain',
    chooseLater: 'Valitsen palveluntarjoajan myöhemmin',
    recommended: 'Suositeltu',
    connected: 'Yhdistetty',
    featuredPitch: 'Yksi tilaus, yli 300 huippumallia — suositeltu tapa käyttää OpenAmeria',
    fireworksPitch: 'Suora mallin API — Fireworksin isännöimät huippumallit',
    openRouterPitch: 'Yksi avain, satoja malleja — hyvä oletusvalinta',
    apiKeyOptions: {
      fireworks: {
        short: 'suora mallin API',
        description: 'Suora pääsy Fireworks AI:n isännöimiin malleihin.'
      },
      openrouter: {
        short: 'yksi avain, monta mallia',
        description: 'Tarjoaa satoja malleja yhden avaimen takana. Hyvä oletusvalinta uusiin asennuksiin.'
      },
      openai: {
        short: 'GPT-luokan mallit',
        description: 'Suora pääsy OpenAI-malleihin.'
      },
      gemini: {
        short: 'Gemini-mallit',
        description: 'Suora pääsy Google Gemini -malleihin.'
      },
      xai: {
        short: 'Grok-mallit',
        description: 'Suora pääsy xAI Grok -malleihin.'
      },
      local: {
        short: 'itse isännöity',
        description:
          'Ohjaa OpenAmer paikalliseen tai itse isännöityyn OpenAI-yhteensopivaan päätepisteeseen (vLLM, llama.cpp, Ollama jne.).'
      }
    },
    backToSignIn: 'Takaisin kirjautumiseen',
    getKey: 'Hanki avain',
    replaceCurrent: 'Korvaa nykyinen arvo',
    pasteApiKey: 'Liitä API-avain',
    localApiKeyPlaceholder: 'API-avain (valinnainen — vain jos päätepisteesi vaatii sen)',
    couldNotSave: 'Tunnistetietoa ei voitu tallentaa.',
    connecting: 'Yhdistetään',
    update: 'Päivitä',
    flowSubtitles: {
      pkce: 'Avaa selaimen kirjautumista varten ja jatkaa sitten täällä',
      device_code: 'Avaa vahvistussivun selaimessa — OpenAmer yhdistää automaattisesti',
      external: 'Kirjaudu kerran päätteessäsi ja palaa sitten keskusteluun'
    },
    startingSignIn: provider => `Aloitetaan kirjautumista ${provider} varten...`,
    verifyingCode: provider => `Vahvistetaan koodiasi ${provider}...`,
    connectedProvider: provider => `${provider} yhdistetty`,
    connectedPicking: provider => `${provider} yhdistetty. Valitaan oletusmallia...`,
    signInFailed: 'Kirjautuminen epäonnistui. Yritä uudelleen.',
    pickDifferentProvider: 'Valitse toinen palveluntarjoaja',
    signInWith: provider => `Kirjaudu sisään: ${provider}`,
    openedBrowser: provider => `Avasimme ${provider} selaimessasi.`,
    authorizeThere: 'Valtuuta OpenAmer siellä.',
    copyAuthCode: 'Kopioi valtuutuskoodi ja liitä se alle.',
    pasteAuthCode: 'Liitä valtuutuskoodi',
    reopenAuthPage: 'Avaa valtuutussivu uudelleen',
    autoBrowser: provider =>
      `Avasimme ${provider} selaimessasi. Valtuuta OpenAmer siellä, niin yhteys muodostetaan automaattisesti — mitään ei tarvitse kopioida tai liittää.`,
    reopenSignInPage: 'Avaa kirjautumissivu uudelleen',
    waitingAuthorize: 'Odotetaan valtuutustasi...',
    externalPending: provider =>
      `${provider} kirjautuu sisään oman CLI-työkalunsa kautta. Suorita tämä komento terminaalissa, palaa sitten takaisin ja valitse "Olen kirjautunut sisään":`,
    signedIn: 'Olen kirjautunut sisään',
    deviceCodeOpened: provider => `Avasimme ${provider} selaimessasi. Syötä tämä koodi siellä:`,
    reopenVerification: 'Avaa vahvistussivu uudelleen',
    copy: 'Kopioi',
    defaultModel: 'Oletusmalli',
    freeTier: 'Ilmainen taso',
    pro: 'Ammattilainen',
    free: 'Ilmainen',
    price: (input, output) => `${input} sisään / ${output} ulos per Mtok`,
    change: 'Vaihda',
    startChatting: 'Aloita',
    docs: provider => `${provider} dokumenttia`
  },
  modelPicker: {
    title: 'Vaihda malli',
    current: 'nykyinen:',
    unknown: '(tuntematon)',
    search: 'Suodata tarjoajat ja mallit...',
    noModels: 'Malleja ei löytynyt.',
    addProvider: 'Lisää tarjoaja',
    loadFailed: 'Malleja ei voitu ladata',
    noAuthenticatedProviders: 'Ei todennettuja tarjoajia.',
    pro: 'Ammattilainen',
    proNeedsSubscription: 'Ammattilaismallit vaativat maksullisen OpenAmer-tilauksen.',
    free: 'Ilmainen',
    freeTier: 'Ilmainen taso',
    priceTitle: 'Syötteen / tulosteen hinta miljoonaa tokenia kohden',
    wasPrice: 'oli'
  },
  modelVisibility: {
    title: 'Mallit',
    search: 'Hae malleja',
    noAuthenticatedProviders: 'Ei todennettuja tarjoajia.',
    addProvider: 'Lisää palveluntarjoaja…'
  },
  shell: {
    windowControls: 'Ikkunan säätimet',
    paneControls: 'Paneelin säätimet',
    appControls: 'Sovelluksen säätimet',
    modelMenu: {
      search: 'Hae malleja',
      noModels: 'Malleja ei löytynyt',
      editModels: 'Muokkaa malleja…',
      refreshModels: 'Päivitä mallit',
      fast: 'Nopea'
    },
    modelOptions: {
      noOptions: 'Ei valintoja tälle mallille',
      options: 'Valinnat',
      thinking: 'Ajattelu',
      fast: 'Nopea',
      effort: 'Vaivannäkö',
      minimal: 'Minimaalinen',
      low: 'Matala',
      medium: 'Keskitaso',
      high: 'Korkea',
      xhigh: 'Erittäin korkea',
      max: 'Maksimi',
      ultra: 'Äärimmäinen',
      updateFailed: 'Malliasetuksen päivitys epäonnistui',
      fastFailed: 'Pikatilan päivitys epäonnistui'
    },
    gatewayMenu: {
      gateway: 'Yhdyskäytävä',
      connected: 'Yhdistetty',
      connecting: 'Yhdistetään',
      offline: 'Yhteydetön',
      inferenceReady: 'Päättely valmis',
      inferenceNotReady: 'Päättely ei ole valmis',
      checkingInference: 'Tarkistetaan päättelyä',
      disconnected: 'Yhteys katkaistu',
      openSystem: 'Avaa järjestelmäpaneeli',
      connection: label => `Yhteys: ${label}`,
      recentActivity: 'Viimeaikainen toiminta',
      viewAllLogs: 'Näytä kaikki lokit →',
      messagingPlatforms: 'Viestintäalustat'
    },
    approvalMode: {
      title: 'Hyväksyntätila',
      ariaLabel: mode => `Hyväksyntätila: ${mode}`,
      manual: 'Manuaalinen',
      manualDescription: 'Kysy ennen toimia, jotka vaativat hyväksynnän',
      smart: 'Älykäs',
      smartDescription: 'Arvioi toiminnot automaattisesti ja kysy tarvittaessa',
      off: 'Pois',
      offDescription: 'Suorita ilman hyväksyntäkehotteita'
    },
    statusbar: {
      unknown: 'tuntematon',
      restart: 'käynnistä uudelleen',
      update: 'päivitä',
      updateInProgress: 'Päivitys käynnissä',
      commitsBehind: (count, branch) =>
        `${count} ${count === 1 ? 'committi' : 'committit'} jäljessä ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Taustaosa v${version}`,
      clientLabel: version => `asiakas v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Etä: ${host}`,
      connectionCloud: host => `Pilvi: ${host}`,
      connectionCloudTooltip: host => `Yhdistetty OpenAmer Cloudiin osoitteessa ${host} · napsauta hallinnoidaksesi`,
      connectionSshTooltip: host => `Yhdistetty SSH:n kautta kohteeseen ${host} · napsauta hallinnoidaksesi`,
      connectionRemoteTooltip: host => `Yhdistetty etätaustajärjestelmään ${host} · napsauta hallinnoidaksesi`,
      backendLabel: version => `taustaosa v${version}`,
      commit: sha => `sitoumus ${sha}`,
      branch: branch => `haara ${branch}`,
      closeCommandCenter: 'Sulje komentokeskus',
      openCommandCenter: 'Avaa komentokeskus',
      showTerminal: 'Näytä pääte',
      hideTerminal: 'Piilota pääte',
      gateway: 'Yhdyskäytävä',
      gatewayReady: 'valmis',
      gatewayNeedsSetup: 'vaatii määrityksen',
      gatewayChecking: 'tarkistetaan',
      gatewayConnecting: 'yhdistetään',
      gatewayOffline: 'yhteydetön',
      gatewayRestarting: 'käynnistetään uudelleen…',
      gatewayTitle: 'OpenAmer-päättelyyhdyskäytävän tila',
      agents: 'Agentit',
      closeAgents: 'Sulje agentit',
      openAgents: 'Avaa agentit',
      subagents: count => `${count} alagentti${count === 1 ? 'ala-agentti' : 'ala-agentit'}`,
      failed: count => `${count} epäonnistui`,
      running: count => `${count} käynnissä`,
      cron: 'Ajastukset',
      openCron: 'Avaa ajastukset',
      webhooks: 'Webhookit',
      openWebhooks: 'Avaa webhookit',
      starmap: 'Muistikaavio',
      openStarmap: 'Avaa muistikaavio',
      turnRunning: 'Käynnissä',
      currentTurnElapsed: 'Vuoron kulunut aika',
      contextUsage: 'Kontekstin käyttö',
      contextUsagePanel: {
        categories: {
          conversation: 'Keskustelu',
          mcp: 'MCP',
          memory: 'Muisti',
          rules: 'Säännöt',
          skills: 'Taidot',
          subagent_definitions: 'Ala-agenttien määritelmät',
          system_prompt: 'Järjestelmäkehote',
          tool_definitions: 'Työkalujen määritelmät'
        },
        empty: 'Ei vielä kontekstitietoja',
        loading: 'Ladataan erittelyä…',
        percentFull: percent => `${percent} % täynnä`,
        title: 'Kontekstin käyttö',
        tokenSummary: (used, max) => `${used} / ${max} tokenia`
      },
      openContextUsage: 'Avaa kontekstin käytön erittely',
      session: 'Istunto',
      runtimeSessionElapsed: 'Ajoistunnon kulunut aika',
      yoloOn:
        'YOLO päällä — hyväksyy vaaralliset komennot automaattisesti. Napsauta sammuttaaksesi. Shift+click vaihtaa sen globaalisti.',
      yoloOff:
        'YOLO pois — napsauta hyväksyäksesi vaaralliset komennot automaattisesti. Shift+click vaihtaa sen globaalisti.',
      modelNone: 'ei mitään',
      noModel: 'ei mallia',
      switchModel: 'Vaihda malli',
      openModelPicker: 'Avaa mallivalitsin',
      modelPinned: 'sinun kiinnittämäsi; uudet keskustelut käyttävät tätä asetusten oletuksen sijaan',
      modelTitle: (provider, model) => `Malli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Oikea sivupalkki',
    panelsAria: 'Oikean sivupalkin paneelit',
    files: 'Tiedostojärjestelmä',
    terminal: 'Pääte',
    noFolderSelected: 'Kansiota ei ole valittu',
    changeCwdTitle: 'Vaihda työhakemisto',
    remotePickerTitle: 'Valitse etäkansio',
    remotePickerDescription: 'Selaa kansioita yhdistetyssä taustapalvelussa.',
    remotePickerSelect: 'Valitse kansio',
    folderTip: cwd => `${cwd} — napsauta vaihtaaksesi kansion`,
    openFolder: 'Avaa kansio',
    refreshTree: 'Päivitä puu',
    collapseAll: 'Kutista kaikki kansiot',
    previewUnavailable: 'Esikatselu ei ole käytettävissä',
    couldNotPreview: path => `Esikatselu ei onnistunut: ${path}`,
    noProjectTitle: 'Ei projektia',
    noProjectBody: 'Avaa projekti selataksesi sen tiedostoja ja tarkastellaksesi muutoksia.',
    noProjectOpen: 'Projektia ei ole avattu',
    noDiffs: 'Ei eroja',
    unreadableTitle: 'Lukukelvoton',
    unreadableBody: error => `Tätä kansiota (${error}) ei voitu lukea.`,
    emptyTitle: 'Tyhjä',
    emptyBody: 'Tämä kansio on tyhjä.',
    treeErrorTitle: 'Puun virhe',
    treeErrorBody: 'Tiedostopuussa tapahtui virhe tätä kansiota näytettäessä.',
    tryAgain: 'Yritä uudelleen',
    loadingTree: 'Ladataan tiedostopuuta',
    loadingFiles: 'Ladataan tiedostoja',
    terminalHide: 'Piilota pääte',
    terminalsAria: 'Päätteet',
    terminalNew: 'Uusi terminaali',
    terminalCloseOthers: 'Sulje muut',
    terminalCloseAll: 'Sulje kaikki',
    addToChat: 'Lisää chattiin'
  },
  preview: {
    tab: 'Esikatselu',
    closeTab: label => `Sulje ${label}`,
    closeOthers: 'Sulje muut',
    closeToRight: 'Sulje oikealla olevat',
    closeAll: 'Sulje kaikki',
    closePane: 'Sulje esikatselupaneeli',
    loading: 'Ladataan esikatselua',
    unavailable: 'Esikatselu ei ole saatavilla',
    opening: 'Avataan...',
    hide: 'Piilota',
    openPreview: 'Avaa esikatselu',
    openInBrowser: 'Avaa selaimessa',
    linkHint: '⌘/Ctrl-napsauta esikatselupaneelia varten',
    sourceLineTitle: 'Napsauta valitaksesi · shift-napsauta laajentaaksesi · vedä viestikenttään',
    source: 'LÄHDE',
    renderedPreview: 'ESIKATSELU',
    diff: 'ERO',
    unknownSize: 'tuntematon koko',
    binaryTitle: 'Tämä vaikuttaa binaarilaiselta tiedostolta',
    binaryBody: label => `Esikatselu ${label} voi näyttää lukukelvotonta tekstiä.`,
    largeTitle: 'Tämä tiedosto on suuri',
    largeBody: (label, size) => `${label} on ${size}. OpenAmer näyttää vain ensimmäiset 512 kt.`,
    previewAnyway: 'Esikatsele silti',
    truncated: 'Näytetään ensimmäiset 512 kt.',
    noInlineTitle: 'Ei inline-esikatselua',
    noInlineBody: mimeType => `${mimeType || 'This file type'} voidaan silti liittää kontekstiksi.`,
    edit: 'Muokkaa',
    editing: 'Muokataan',
    unsavedChanges: 'Tallentamattomia muutoksia',
    saveFailed: message => `Tallennus epäonnistui: ${message}`,
    diskChangedTitle: 'Tiedosto on muuttunut levyllä',
    diskChangedBody:
      'Tämä tiedosto on muuttunut sen jälkeen, kun avasit sen. Korvaanko se versiollasi, hylätäänkö muutoksesi ja ladataanko uudelleen?',
    overwrite: 'Korvaa',
    discardReload: 'Hylkää ja lataa uudelleen',
    console: {
      deselect: 'Poista valinta',
      select: 'Valitse merkintä',
      copyFailed: 'Konsolin tulostetta ei voitu kopioida',
      copyEntry: 'Kopioi tämä merkintä',
      sendEntry: 'Lähetä tämä merkintä chattiin',
      messages: count => `${count} konsoliviestiä`,
      resize: 'Muuta esikatselukonsolin kokoa',
      title: 'Esikatselukonsoli',
      selected: count => `${count} valittu`,
      sendToChat: 'Lähetä chattiin',
      copySelected: 'Kopioi valitut leikepöydälle',
      copyAll: 'Kopioi kaikki leikepöydälle',
      copy: 'Kopioi',
      clear: 'Tyhjennä',
      empty: 'Ei vielä konsoliviestejä.',
      promptHeader: 'Esikatselukonsoli:',
      sentTitle: 'Lähetetty chattiin',
      sentMessage: count => `${count} lokimerkintä${count === 1 ? 'y' : 'ies'} lisätty viestikenttään`
    },
    web: {
      appFailedToBoot: 'Esikatselusovelluksen käynnistys epäonnistui',
      serverNotFound: 'Palvelinta ei löytynyt',
      failedToLoad: 'Esikatselun lataus epäonnistui',
      tryAgain: 'Yritä uudelleen',
      restarting: 'OpenAmer käynnistää uudelleen...',
      askRestart: 'Pyydä OpenAmeria käynnistämään palvelin uudelleen',
      lookingRestart: taskId => `OpenAmer etsii käynnistettävää esikatselupalvelinta (${taskId})`,
      restartingTitle: 'Käynnistetään esikatselupalvelinta uudelleen',
      restartingMessage: 'OpenAmer työskentelee taustalla. Seuraa edistymistä esikatselukonsolista.',
      startRestartFailed: message => `Palvelimen uudelleenkäynnistystä ei voitu aloittaa: ${message}`,
      restartFailed: 'Palvelimen uudelleenkäynnistys epäonnistui',
      hideConsole: 'Piilota esikatselukonsoli',
      showConsole: 'Näytä esikatselukonsoli',
      hideDevTools: 'Piilota esikatselun kehittäjätyökalut',
      openDevTools: 'Avaa esikatselun kehittäjätyökalut',
      finishedRestarting: message =>
        `OpenAmer sai esikatselupalvelimen uudelleenkäynnistyksen valmiiksi${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Palvelimen uudelleenkäynnistys epäonnistui: ${message}`,
      unknownError: 'tuntematon virhe',
      restartedTitle: 'Esikatselupalvelin käynnistettiin uudelleen',
      reloadingNow: 'Ladataan esikatselu uudelleen nyt.',
      restartFailedTitle: 'Esikatselun uudelleenkäynnistys epäonnistui',
      restartFailedMessage: 'OpenAmer ei voinut käynnistää palvelinta uudelleen.',
      stillWorking:
        'OpenAmer työskentelee edelleen, mutta uudelleenkäynnistyksen tulosta ei ole vielä saapunut. Palvelinkomento voi olla käynnissä etualalla.',
      workspaceReloading: 'Työtila muuttui, ladataan esikatselu uudelleen',
      fileChanged: url => `Tiedosto muuttui, ladataan esikatselu uudelleen: ${url}`,
      filesChanged: (count, url) => `${count} tiedostomuutosta, ladataan esikatselu uudelleen: ${url}`,
      watchFailed: message => `Esikatselutiedostoa ei voitu tarkkailla: ${message}`,
      moduleMimeDescription:
        'Moduuliskriptejä tarjoillaan väärällä MIME-tyypillä. Tämä tarkoittaa yleensä, että staattinen tiedostopalvelin tarjoilee Vite/React-sovellusta projektin kehityspalvelimen sijaan.',
      loadFailedConsole: (code, message) => `Lataus epäonnistui${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Esikatselusivua ei voitu tavoittaa.',
      openTarget: url => `Avaa ${url}`,
      fallbackTitle: 'Esikatselu'
    }
  },
  zones: {
    showHeader: 'Näytä otsikko',
    hideHeader: 'Piilota otsikko',
    minimize: 'Minimoi',
    restore: 'Palauta',
    closeRunningTitle: 'Suljetaanko käynnissä oleva välilehti?',
    closeRunningBody:
      'Tämä keskustelu on vielä käynnissä (tai odottaa syötettäsi). Välilehden sulkeminen piilottaa sen — istunnon edistyminen säilyy ja sen voi avata uudelleen sivupalkista.',
    closeRunningConfirm: 'Sulje välilehti',
    closeOthers: 'Sulje muut',
    closeToRight: 'Sulje oikealla olevat',
    closeAll: 'Sulje kaikki',
    newSessionTab: 'Uusi istuntovälilehti',
    split: dir => `Jaa ${dir}`,
    move: dir => `Siirrä ${dir}`,
    dirUp: 'ylös',
    dirDown: 'alas',
    dirLeft: 'vasemmalle',
    dirRight: 'oikealle',
    pluginDisabled: pluginId => `Lisäosa "${pluginId}" poistettu käytöstä`,
    pluginDisabledBody: 'Ota se uudelleen käyttöön Asetukset → Lisäosat palauttaaksesi paneelin.',
    missingPane: paneId => `puuttuva paneeli: ${paneId}`,
    editTitle: 'Asettelut',
    editHint:
      'Valitse asettelu tai raahaa paneeleja vyöhykkeiden välillä. Klikkaa vyöhykettä hiiren oikealla jakaaksesi sen.',
    reset: 'Nollaa',
    templates: 'Mallit',
    custom: 'Mukautettu',
    newGridLayout: 'Uusi ruudukkoasettelu',
    saveCurrentAs: 'Tallenna nykyinen järjestely mallipohjaksi',
    nameLayoutPlaceholder: 'Nimeä tämä asettelu…',
    deletePreset: name => `Poista ${name}`,
    zoneEditorTitle: 'Alueeditori',
    editorHintPre: 'napsauta jakaaksesi · ',
    editorHintPost: ' kääntää viivan · yhdistä vetämällä alueiden yli · muuta kokoa vetämällä jaetuista reunoista',
    templateColumns: 'Sarakkeet',
    templateRows: 'Rivit',
    templateGrid: 'Ruudukko',
    templatePriority: 'Prioriteetti',
    zoneTag: index => `vyöhyke ${index}`,
    mergeZones: count => `Yhdistä ${count} aluetta`,
    customZoneName: count => `Mukautettu ${count}-alue`,
    layoutNamePlaceholder: fallback => `Asettelun nimi (${fallback})`,
    saveApply: 'Tallenna ja käytä',
    notExpressible: 'tämä järjestely limittyy (tuulimylly) — ei vielä ilmaistavissa sisäkkäisinä jakoina',
    zoneCount: count => `${count} vyöhykettä`
  },
  assistant: {
    thread: {
      loadingSession: 'Ladataan istuntoa',
      showEarlier: 'Näytä aiemmat viestit',
      loadingResponse: 'OpenAmer lataa vastausta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Mietitään',
      today: time => `Tänään, ${time}`,
      yesterday: time => `Eilen, ${time}`,
      copy: 'Kopioi',
      refresh: 'Päivitä',
      moreActions: 'Lisää toimintoja',
      branchNewChat: 'Haara uuteen keskusteluun',
      dismissError: 'Sulje virhe',
      readAloudFailed: 'Ääneen lukeminen epäonnistui',
      preparingAudio: 'Valmistellaan ääntä...',
      stopReading: 'Lopeta lukeminen',
      readAloud: 'Lue ääneen',
      editMessage: 'Muokkaa viestiä',
      expandMessage: 'Laajenna viesti',
      scrollToBottom: 'Vieritä loppuun',
      stop: 'Pysäytä',
      restorePrevious: 'Palauta edellinen tarkistuspiste',
      restoreCheckpoint: 'Palauta tarkistuspiste',
      restoreFromHere: 'Palauta tarkistuspiste — suorita uudelleen tästä kehotteesta',
      restoreTitle: 'Palautetaanko tähän tarkistuspisteeseen?',
      restoreBody: 'Kaikki tämän kehotteen jälkeinen poistetaan keskustelusta, ja kehote suoritetaan uudelleen tästä.',
      restoreConfirm: 'Palauta ja suorita uudelleen',
      restoreNext: 'Palauta seuraavaan tarkistuspisteeseen',
      goForward: 'Siirry eteenpäin',
      sendEdited: 'Lähetä muokattu viesti',
      attachingFile: 'Liitetään…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer-yhdyskäytävä ei ole yhteydessä',
      sendFailed: 'Hyväksyntävastausta ei voitu lähettää',
      run: 'Suorita',
      command: 'Komento',
      moreOptions: 'Lisää hyväksyntävaihtoehtoja',
      allowSession: 'Salli tässä istunnossa',
      alwaysAllowMenu: 'Salli aina…',
      jumpToApproval: 'Hyväksyntä tarvitaan',
      reject: 'Hylkää',
      alwaysTitle: 'Sallitaanko tämä komento aina?',
      alwaysDescription: pattern =>
        `Tämä lisää “${pattern}”-kuvion pysyvään sallittujen luetteloosi (~/.openamer/config.yaml). OpenAmer ei kysy enää uudelleen tällaisia komentoja — ei tässä istunnossa eikä missään tulevassa istunnossa.`,
      alwaysAllow: 'Salli aina'
    },
    clarify: {
      notReady: 'Tarkennuspyyntö ei ole vielä valmis',
      gatewayDisconnected: 'OpenAmer-yhdyskäytävä ei ole yhteydessä',
      sendFailed: 'Tarkennusvastausta ei voitu lähettää',
      loadingQuestion: 'Ladataan kysymystä…',
      other: 'Muu (kirjoita vastauksesi)',
      placeholder: 'Kirjoita vastauksesi…',
      skip: 'Ohita',
      skipped: 'Ohitettu',
      continueLabel: 'Jatka',
      lateAnswer: (question, choice) => `Koskee: "${question}" — vastaukseni: ${choice}`,
      lateAnswerTip: 'Laadi tämä vastaus jatkoviestiksi',
      lateAnswerHint: 'Kehote ei ole enää odottamassa. Valitse vaihtoehto, niin laadit sen jatkoviestiksi.'
    },
    tool: {
      code: 'Koodi',
      copyCode: 'Kopioi koodi',
      renderingImage: 'Renderöidään kuvaa',
      copyOutput: 'Kopioi tuloste',
      copyCommand: 'Kopioi komento',
      copyContent: 'Kopioi sisältö',
      copyUrl: 'Kopioi URL',
      copyResults: 'Kopioi tulokset',
      copyQuery: 'Kopioi kysely',
      copyFile: 'Kopioi tiedosto',
      copyPath: 'Kopioi polku',
      outputAlt: 'Työkalun tuloste',
      rawResponse: 'Raaka vastaus',
      copyActivity: 'Kopioi toiminta',
      recoveredOne: 'Palautui 1 epäonnistuneen vaiheen jälkeen',
      recoveredMany: count => `Palautui ${count} epäonnistuneen vaiheen jälkeen`,
      failedOne: '1 vaihe epäonnistui',
      failedMany: count => `${count} vaihetta epäonnistui`,
      statusRunning: 'Käynnissä',
      statusError: 'Virhe',
      statusRecovered: 'Palautunut',
      statusDone: 'Valmis',
      actions: {
        read: 'Luettu',
        reading: 'Luetaan',
        opened: 'Avattu',
        opening: 'Avataan',
        failedToOpen: 'Avaus epäonnistui',
        searched: 'Haettu',
        searching: 'Haetaan',
        ran: 'Suoritettu',
        running: 'Suoritetaan',
        ranCode: 'Koodi suoritettu',
        runningCode: 'Skriptataan'
      },
      prefixes: {
        browser: 'Selain',
        web: 'Verkko'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Suoritetaan ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Suoritetaan ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Sivun elementtiä napsautettu',
          pending: 'Napsautetaan sivun elementtiä',
          pendingAction: 'Napsautetaan'
        },
        browser_fill: {
          done: 'Lomakekenttä täytetty',
          pending: 'Täytetään lomakekenttää',
          pendingAction: 'Täytetään'
        },
        browser_navigate: {
          done: 'Sivu avattu',
          pending: 'Avataan sivua',
          pendingAction: 'Avataan'
        },
        browser_snapshot: {
          done: 'Sivun tilannekuva otettu',
          pending: 'Otetaan sivun tilannekuva',
          pendingAction: 'Otetaan'
        },
        browser_take_screenshot: {
          done: 'Kuvakaappaus otettu',
          pending: 'Otetaan kuvakaappaus',
          pendingAction: 'Nauhoittaa'
        },
        browser_type: {
          done: 'Kirjoitettu sivulle',
          pending: 'Kirjoitetaan sivulle',
          pendingAction: 'Kirjoittaa'
        },
        clarify: {
          done: 'Kysytty kysymys',
          pending: 'Esitetään kysymys',
          pendingAction: 'Kysyy'
        },
        cronjob: {
          done: 'Cron-tehtävä',
          pending: 'Aikataulutetaan cron-tehtävä',
          pendingAction: 'Aikatauluttaa'
        },
        edit_file: {
          done: 'Muokattu tiedosto',
          pending: 'Muokataan tiedostoa',
          pendingAction: 'Muokkaa'
        },
        execute_code: {
          done: 'Suoritettu koodi',
          pending: 'Skriptaus',
          pendingAction: 'Skriptaus'
        },
        image_generate: {
          done: 'Luotu kuva',
          pending: 'Luodaan kuva',
          pendingAction: 'Luoda'
        },
        list_files: {
          done: 'Listatut tiedostot',
          pending: 'Listataan tiedostoja',
          pendingAction: 'Listataan'
        },
        patch: {
          done: 'Paikattu tiedosto',
          pending: 'Paikataan tiedostoa',
          pendingAction: 'Paikkaa'
        },
        read_file: {
          done: 'Tiedosto luettu',
          pending: 'Luetaan tiedostoa',
          pendingAction: 'Luetaan'
        },
        search_files: {
          done: 'Tiedostoja haettu',
          pending: 'Haetaan tiedostoja',
          pendingAction: 'Haetaan'
        },
        session_search_recall: {
          done: 'Istuntohistoria haettu',
          pending: 'Haetaan istuntohistoriaa',
          pendingAction: 'Haetaan'
        },
        terminal: {
          done: 'Komento suoritettu',
          pending: 'Suoritetaan komentoa',
          pendingAction: 'Suoritetaan'
        },
        todo: {
          done: 'Tehtävät päivitetty',
          pending: 'Päivitetään tehtäviä',
          pendingAction: 'Päivitetään'
        },
        vision_analyze: {
          done: 'Kuva analysoitu',
          pending: 'Analysoidaan kuvaa',
          pendingAction: 'Analysoidaan'
        },
        web_extract: {
          done: 'Verkkosivu luettu',
          pending: 'Luetaan verkkosivua',
          pendingAction: 'Luetaan'
        },
        web_search: {
          done: 'Haettu verkosta',
          pending: 'Haetaan verkosta',
          pendingAction: 'Haetaan'
        },
        write_file: {
          done: 'Tiedosto muokattu',
          pending: 'Muokataan tiedostoa',
          pendingAction: 'Muokataan'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-yhdyskäytävä ei ole yhteydessä',
    sudoSendFailed: 'Sudo-salasanan lähetys epäonnistui',
    secretSendFailed: 'Salaisuuden lähetys epäonnistui',
    sudoTitle: 'Järjestelmänvalvojan salasana',
    sudoDesc:
      'OpenAmer tarvitsee sudo-salasanasi suorittaakseen etuoikeutetun komennon. Se lähetetään vain paikalliselle agentillesi.',
    sudoPlaceholder: 'sudo-salasana',
    secretTitle: 'Salaisuus vaaditaan',
    secretDesc: 'OpenAmer tarvitsee tunnistetiedon jatkaakseen.',
    secretPlaceholder: 'salaisuuden arvo'
  },
  desktop: {
    audioReadFailed: 'Tallennettua ääntä ei voitu lukea',
    sessionUnavailable: 'Istunto ei ole saatavilla',
    createSessionFailed: 'Uutta istuntoa ei voitu luoda',
    promptFailed: 'Kehote epäonnistui',
    providerCredentialRequired: 'Lisää palveluntarjoajan tunnistetieto ennen ensimmäisen viestin lähettämistä.',
    emptySlashCommand: 'tyhjä kauttaviivakomento',
    desktopCommands: 'Työpöytäkomennot',
    skillCommandsAvailable: count => `${count} taitokomentoa saatavilla.`,
    warningLine: message => `varoitus: ${message}`,
    yoloArmed: 'YOLO aktivoitu tähän keskusteluun',
    yoloOff: 'YOLO pois',
    yoloSystem: active => `YOLO ${active ? 'päällä' : 'pois'} tälle istunnolle`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLOn tilaa ei voitu vaihtaa',
    profileStatus: current =>
      `Profiili: ${current}. Käytä /profile <name> -komentoa tai "Uusi istunto" -valitsinta aloittaaksesi keskustelun toisessa profiilissa.`,
    unknownProfile: 'Tuntematon profiili',
    noProfileNamed: (target, available) => `Profiilia nimeltä "${target}" ei ole. Saatavilla: ${available}`,
    newChatsProfile: name => `Uudet keskustelut käyttävät profiilia ${name}.`,
    setProfileFailed: 'Profiilin asetus epäonnistui',
    sttDisabled: 'Puheesta tekstiksi -toiminto on poistettu käytöstä asetuksissa.',
    stopFailed: 'Pysäytys epäonnistui',
    regenerateFailed: 'Uudelleenluonti epäonnistui',
    editFailed: 'Muokkaus epäonnistui',
    resumeFailed: 'Jatkaminen epäonnistui',
    resumeStrandedTitle: 'Tätä istuntoa ei voitu ladata',
    resumeStrandedBody:
      'Yhteys tähän istuntoon epäonnistui ja automaattiset uudelleenyritykset loppuivat. Tarkista, että yhdyskäytävä on käynnissä, ja yritä uudelleen.',
    resumeRetry: 'Yritä uudelleen',
    nothingToBranch: 'Ei haarautettavaa',
    branchNeedsChat: 'Aloita tai jatka keskustelua ennen haarauttamista.',
    sessionBusy: 'Istunto varattu',
    branchStopCurrent: 'Pysäytä nykyinen vuoro ennen tämän keskustelun haarauttamista.',
    branchNoText: 'Tässä viestissä ei ole tekstiä, josta haarauttaa.',
    branchTitle: n => `Luonnos: Haara #${n}`,
    branchFailed: 'Haarauttaminen epäonnistui',
    deleteFailed: 'Poisto epäonnistui',
    archived: 'Arkistoitu',
    archiveFailed: 'Arkistointi epäonnistui',
    cwdChangeFailed: 'Työhakemiston vaihto epäonnistui',
    cwdStagedTitle: 'Työhakemisto valmisteltu',
    cwdStagedMessage: 'Käynnistä työpöytätausta uudelleen, jotta cwd-muutokset tulevat voimaan tässä istunnossa.',
    modelSwitchFailed: 'Mallin vaihto epäonnistui',
    sessionExported: 'Istunto viety',
    sessionExportFailed: 'Istuntoa ei voitu viedä',
    imageSaved: 'Kuva tallennettu',
    downloadStarted: 'Lataus aloitettu',
    restartToUseSaveImage: 'Käynnistä OpenAmer Desktop uudelleen, jotta voit käyttää Tallenna kuva -toimintoa.',
    restartToSaveImages: 'Käynnistä OpenAmer Desktop uudelleen, jotta voit tallentaa kuvia',
    imageDownloadFailed: 'Kuvan lataus epäonnistui',
    openImage: 'Avaa kuva',
    downloadImage: 'Lataa kuva',
    savingImage: 'Tallennetaan kuvaa',
    imagePreviewFailed: 'Kuvan esikatselu epäonnistui',
    imageAttach: 'Liitä kuva',
    imageWriteFailed: 'Kuvan kirjoittaminen levylle epäonnistui.',
    imageAttachFailed: 'Kuvan liittäminen epäonnistui',
    attachImages: 'Liitä kuvia',
    clipboard: 'Leikepöytä',
    noClipboardImage: 'Leikepöydästä ei löytynyt kuvaa',
    clipboardPasteFailed: 'Liittäminen epäonnistui',
    dropFiles: 'Raahaa tiedostot',
    handoff: {
      pickPlatform: 'Valitse kohde',
      success: platform => `Siirretty ${platform}. Jatka tästä milloin vain.`,
      systemNote: platform => `↻ Siirretty ${platform} — jatka tästä milloin vain.`,
      failed: error => `Siirto epäonnistui: ${error}`,
      timedOut: 'Yhteys aikakatkesi. Onko `openamer gateway` käynnissä?'
    }
  },
  errors: {
    genericFailure: 'Jotain meni vikaan',
    boundaryTitle: 'Käyttöliittymässä tapahtui virhe',
    boundaryDesc: 'Näkymässä tapahtui odottamaton virhe. Chatit ja asetukset ovat tallessa.',
    reloadWindow: 'Lataa ikkuna uudelleen',
    openLogs: 'Avaa lokit'
  },
  ui: {
    search: {
      clear: 'Tyhjennä haku'
    },
    pagination: {
      label: 'sivutus',
      previous: 'Edellinen',
      previousAria: 'Siirry edelliselle sivulle',
      next: 'Seuraava',
      nextAria: 'Siirry seuraavalle sivulle'
    },
    sidebar: {
      title: 'Sivupalkki',
      description: 'Näyttää mobiilivalikon.',
      toggle: 'Vaihda sivupalkin tila'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent on valmis.',
          'Mitä rakennamme tänään?',
          'Aloita mistä vain.',
          'Työtilasi, yhden kehotteen päässä.',
          'Valmiina kun olet.'
        ],
        bodies: [
          'Kysy kysymys, liitä virhe tai ohjaa minut repositorioon. Osaan lukea koodia, ajaa työkaluja ja auttaa julkaisemisessa.',
          'Kuvaile tehtävä omilla sanoillasi. Valitsen oikeat työkalut, selitän suunnitelmani ja varmistan asian ennen riskialttiita vaiheita.',
          'Anna tiedostopolku, virheloki tai karkea idea. Tutkin asian, ehdotan seuraavia vaiheita ja pidän muutokset peruttavissa.',
          'Hae repositoriosta, muokkaa tiedostoja, aja testejä, avaa PR:iä. Kerro tavoite, niin hoidan mekaaniset osat.',
          'Kirjoita tehtävä, kysymys tai koodinpätkä. Muistan istunnon, viittaan lähteisiini ja pysähdyn kysymään, kun olen epävarma.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ mitä koodataan?',
          '*venyttelee* valmiina koodaamaan, nya',
          'mrrp! uusi istunto aloitettu',
          'häntä pystyssä, kynnet sisään',
          'nyaaa~ OpenAmer raportoi'
        ],
        bodies: [
          'liitä tiedosto, töni bugia tai heitä minulle repo. hyppään epäonnistuneiden testien kimppuun ja jätän puhtaat diffit, nyan~',
          'kuvaile tehtävä. paikkaan, testaan ja kehrään PR:si yli. varo - napsahdan käyttämättömiin importeihin!',
          'anna tavoite ja ajan sen perässä koodikannan läpi. lukuja, muokkauksia, ajoja - kaikki värisevällä hännällä.',
          'liitä virhe tai suunnitelma. debuggaan kuin metsästän: hiljaa, perusteellisesti ja välillä zoomieillä.',
          'sano sana ja luen tiedostosi, ajan testisi ja käpertyn branchiisi siistin commitin kanssa.'
        ]
      },
      concise: {
        headlines: ['Valmis.', 'Odotetaan syötettä', 'Mene.', 'Valmiudessa', 'Sinun vuorosi'],
        bodies: [
          'Kuvaile tehtävä. Minä hoidan sen.',
          'Liitä koodia, virheitä tai tavoite. Lyhyet vastaukset, nopeat muokkaukset.',
          'Kysy. Lue tiedostot, aja testit, julkaise paikkaukset. Ei turhaa tekstiä.',
          'Yksi rivi riittää. Laajennan vain kun on tarpeen.',
          'Käsky, kysymys tai tiedostopolku. Hoidan loput.'
        ]
      },
      creative: {
        headlines: [
          'Tyhjä repo, odottava kursori',
          'Tuore kangas, lämmin kääntäjä',
          'Tehdään jotain',
          'Uusi tiedosto, uudet mahdollisuudet',
          'Muusa on kytketty'
        ],
        bodies: [
          'Mitä rakennamme? Liitä idea, puoliksi rikkinäinen funktio tai unelma. Luonnostelen siitä muodon.',
          'Anna kipinä -ominaisuus, refaktorointi, villi prototyyppi - ja muutän sen koodiksi, jota voit ajaa.',
          'Kuvaile asiaa, jota ei vielä ole olemassa. Vedän testit, tiedostot ja API:t toimivaksi luonnokseksi.',
          'Tuo tarkoitus, älä määrittelyä. Voimme prototyypata nopeasti, hioa myöhemmin ja kirjoittaa maailman uusiksi marginaaleissa.',
          'Kerro mitä tavoittelet. Remixaan esimerkkejä, adaptoin pätkiä ja jätän jälkeeni siistin commitin.'
        ]
      },
      helpful: {
        headlines: [
          'Valmiina kun olet',
          'Kuinka voin auttaa tänään?',
          'Aloitetaan',
          'Kerro, mitä tarvitset',
          'Hei, täällä OpenAmer'
        ],
        bodies: [
          'Pyydä minua avaamaan repo, ajamaan testit, korjaamaan bugi tai luonnostelemaan PR:n. Käyn vaiheet läpi kanssasi.',
          'Osoita tiedosto, liitä virhe tai kuvaile, mitä rakennat. Hoidan loput.',
          'Kokeile: tarkista diffini, aja testipaketti tai selitä tämä funktio. Kysy mitä vain koodistasi.',
          'Voin muokata tiedostoja, ajaa komentoja, hakea verkosta ja auttaa vaikeiden bugien kanssa. Kuvaile vain tehtävä.',
          'Jaa repon polku tai kysymys aloittaaksesi. Pidän vastaukset selkeinä ja linkitän tiedostoihin, joita muokkaan.'
        ]
      },
      hype: {
        headlines: [
          'MENNÄÄN! VALMISTA JULKAISUUN!',
          'OPENAMER LINJOILLA. MENNÄÄN.',
          'Uusi sessio, loputtomia voittoja',
          'TÄYDELLISESTI KESKITTYNYT',
          'Valmis. Niin valmis. Liian valmis.'
        ],
        bodies: [
          'Liitä se bugi, se repo, se villi ominaisuusidea - OLEN VALMIINA. Puhtaat diffit. Vihreät testit. NYT HETI.',
          'Heitä tehtäväsi ja katso kun kokkaan. Tiedostot luettu, testit ajettu, PR:t avattu - emme häviä tänään, ystäväni.',
          'Tuo kaikkein ärsyttävin bugisi. Luen, paikkaan, testaan ja committaan kuin henkini riippuisi siitä. MENNÄÄN.',
          'Kuvaile tehtävä. Suksutaan tiedostojen läpi, murskataan epäonnistuneet testit ja jätetään commit, joka ISKEE. Menoksi.',
          'Pieni kirjoitusvirhe tai valtava refaktorointi - ei väliä. Julkaisen puhdasta koodia tänään. Nimeä tehtävä ja ALKAA TYÖ.'
        ]
      },
      kawaii: {
        headlines: [
          'moiii! valmiina auttamaan! (^_^)',
          'openamer-chan on täällä! <3',
          'koodataan yhdessä!! :3',
          'odotan toivettasi~',
          'valmis ja onnellinen! (>.<)'
        ],
        bodies: [
          'liitä bugi tai tiedostopolku ja korjaan sen tosi varovasti. testit, diffit, PR:t - kaikki ekstrahuolella! *sparkle*',
          'kerro mitä teet! rakastan refaktorointeja, pieniä apureita ja isoja pelottavia repoja (>w<)',
          'heitä virhe, tavoite tai kokonainen kansio. siivoan sen paljon rakkautta ja puhtaalla commit-viestillä!',
          'yksi tehtävä kerrallaan, siististi tehtynä! voin ajaa testit, paikkailla tiedostoja ja tehdä repostasi taas kotoisan <3',
          'sano hei tai liitä stack trace! ei ole liian pientä tehtävää eikä liian sotkuista repoa. selvitetään se yhdessä!'
        ]
      },
      noir: {
        headlines: [
          'Toinen repo, toinen sateinen yö',
          'Kursori vilkkuu. Minäkin.',
          'OpenAmer. Kooditutkija.',
          'Hiljainen yö, avoin kehotte',
          'Ei liian pientä tapausta'
        ],
        bodies: [
          'Kerro mikä on rikki. Luen tiedostot, etsin sormenjälkiä ja jätän diffin pöydälle aamuun mennessä.',
          'Sinulla on bugi. Minulla on kärsivällisyyttä ja terminaali. Nimeä tapaus, ja työstän sitä, kunnes se puhuu.',
          'Liitä stack trace, epäilty tiedosto, alibi. Luen rivien välistä ja palaan totuuden kanssa.',
          'Jokainen bugi jättää jäljen. Anna minulle repo ja vihje - seuraan sitä, paikkaan sen ja suljen tapauksen.',
          'Kirjoitusvirhe, segfault, kokonaan mätä arkkitehtuuri - anna avaimet. Tuon takaisin puhtaat testit.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodata on kysyä. Kysy.',
          'Vilkkuva kursori, avoin mieli',
          'Aloita yhdellä kysymyksellä',
          'Harkitse koodia, puhu sitten',
          'Tarkastelematon repo ei ole ajamisen arvoinen'
        ],
        bodies: [
          'Mikä ongelma on edessäsi? Kuvaile se, ja tutkimme sen muodon, syyn ja ratkaisun.',
          'Jokainen bugi on naamioitu kysymys. Jaa sinun; luen, päättelen ja palautan vastauksen - ja paikan.',
          'Mitä haluat rakentaa tai ymmärtää? Päättelen perusperiaatteista, muokkaan ja varmistan testeillä.',
          'Kuvaile tavoittelemasi lopputulos. Etsin sitä tiedostojen, testien ja dokumentaation kautta ja raportoin löydöksistäni.',
          'Jaa polku, pulma tai periaate. Seuraan logiikkaa, ehdotan muutosta ja perustelen jokaisen muokkauksen.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Valmiina purjehtimaan repon halki',
          'OpenAmer ruorissa, arrr',
          'Mikä on tehtävä, kapteeni?',
          'Ankkurit ylös, näppäimistö valmiina',
          'Yo ho! Odotan käskyjä'
        ],
        bodies: [
          'Nimeä saaliisi - bugi, ominaisuus, kirottu testi - ja metsästän sen, kaveri. Diffit ryöstösaaliiksi.',
          'Osoita merikartat (koodi) ja paikkaan rungon, tulitan tykeillä (testit) ja nostan puhtaan PR:n.',
          'Liitä virhe tai suunnitelma, sinä merirosvo. Navigoin stack tracen läpi ja tuon takaisin aarteen: vihreät testit.',
          'Kerro missä X merkitsee paikan. Luen, muokkaan ja committaan kunnon miehistön kurilla, arrr.',
          'Heitä minulle bugi, repon polku tai villi idea. Ryöstään dokumentaatio ja palaan toimivan koodin kanssa.'
        ]
      },
      shakespeare: {
        headlines: [
          'Sano siis, minkä tehtävän tuot mukanasi?',
          'Kuule! OpenAmer on valmiina.',
          'Mitä uutisia repositoriostasi?',
          'Näyttämö on valmis, kursori vilkkuu.',
          'Puhu, niin minä toimin.'
        ],
        bodies: [
          'Puhu bugisi, tiedostosi ja väsynyt testisi, niin korjaan sen oppineen kädellä ja rehellisellä diffillä.',
          'Nimeä koodi, joka sinua vaivaa. Luen, muokkaan ja teen erittäin siistin patchin.',
          'Esitä pinon jäljitys tai unelmasi. Käyn läpi tiedostot, ajan testit ja raportoin selkeimmällä säkeellä.',
          'Kerro tavoitteesi, hyvä herra tai rouva. Haarasi karsitaan, bugisi karkotetaan valtakunnasta.',
          'Yksi rivi aikomusta riittää. Luen, muokkaan, committaan – ja jätän historiasi tahraamattomaksi.'
        ]
      },
      surfer: {
        headlines: [
          'No hei, mikä homma?',
          'Aallot näyttää puhtailta, valmiina koodaamaan.',
          'Rentoudun kehotteella.',
          'Innoissani auttamassa, bro.',
          'Vuorovesi ylhäällä, kursori vilkkuu.'
        ],
        bodies: [
          'Heitä tiedosto, bugi tai ikävä pinon jäljitys – minä hoidan sen. Siistit diffit, vihreät testit, ei kaatumisia.',
          'Liitä repositorion polku tai sinua vaivaava bugi. Melomme sisään, korjaamme sen ja melomme ulos. Helppoa.',
          'Kerro fiilis: ominaisuus, refaktorointi vai pikakorjaus. Ajan testit, toimitan korjauksen ja pidän menon rennona, bro.',
          'Iso bugi? Pieni kirjoitusvirhe? Koko uudelleenkirjoitus? Osoita vain. Minä hoidan koodin; sinä rentoudut siistien committien parissa.',
          'Nimeä tehtävä, niin lähdetään. Luen, muokkaan, testaan ja jätän commitin, joka on sujuvampi kuin aamun aallot.'
        ]
      },
      teacher: {
        headlines: [
          'Oppitunti on alkanut',
          'Mitä opitaan tänään?',
          'Valmiina opastamaan läpi',
          'Esitä kysymys',
          'Aloitetaan perusteista'
        ],
        bodies: [
          'Kysy mistä tahansa tiedostosta, käsitteestä tai virheestä. Selitän syyn, en vain korjausta, ja näytän esimerkkiratkaisun.',
          'Liitä koodi tarkistettavaksi, bugi debugattavaksi tai käsite purettavaksi. Opastan vaihe vaiheelta.',
          'Kerro ongelma. Pilkon sen osiin, selitän jokaisen osan niin, että osaat ratkaista seuraavan itse.',
          'Luemme koodin yhdessä, löydämme juurisyyn ja rakennamme mentaalimallin, jota voit käyttää seuraavalla kerralla.',
          'Nimeä aihe tai liitä katkelma. Odotettavissa selityksiä, sanallisia kaavioita ja harjoitustehtäviä.'
        ]
      },
      technical: {
        headlines: [
          'Komentotulkki valmiina. Odotetaan syötettä.',
          'Agenttisilmukka valmiustilassa.',
          'Valmiina lähetykseen',
          'Stdin auki',
          'Työkalut alustettu'
        ],
        bodies: [
          'Anna repositorion polku, epäonnistuva testi tai pinon jäljitys. Työkalut: fs, git, exec, search, patch, http.',
          'Lähetä kehote käynnistääksesi työkalukutsut. Tukee monitiedostomuokkauksia, testiajoja, git-toimintoja ja verkkonoutoja.',
          'Anna tehtävä. Suunnittelen, kutsun työkaluja ja varmistan tulosteen. Lokit tulostuvat lennossa; diffit palautetaan ennen soveltamista.',
          'Hyväksyy luonnollisen kielen tai jäsennellyt komennot. Tyypillinen kulku: lue -> suunnittele -> korjaa -> testaa -> raportoi.',
          'tiedostojärjestelmä, pääte, git, selain, haku. Kuvaile muutos; palautan diffit ja testitulosteen.'
        ]
      },
      uwu: {
        headlines: [
          'uwu valmiina auttamaan!',
          'openamer-san kuuntelee',
          '*pientä näppäimistön naputusta*',
          'korjataanpa asiat yhdessä!',
          'Odotan käskyäsi!'
        ],
        bodies: [
          'Liitä buginen tiedosto tai tavoite~ luen, korjaan ja testaan, kaikki pienillä tassunjäljillä diffissä owo',
          'Kerro tehtävä, oli se kuinka pieni tahansa~ lupaan siistit commitit ja lempeät refaktoroinnit, nyuu~',
          'Pudota virheilmoituksesi tähän! Löydän syyllisen, korjaan sen ja jätän taakseni iloisen testisarjan owo',
          'Anna repon polku tai bugi, niin hoidan sen uwu. Ärähdä huonolle koodille, ole lempeä sinulle~',
          'Voin ajaa testit, muokata tiedostoja ja avata siistejä PR:iä. Sano vain sana, ystävä uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Mitä edistämme tänään?',
        'Mitä mielessä?',
        'Mitä OpenAmerin pitäisi katsoa?',
        'Mistä aloitamme?',
        'Mikä vaatii huomiota?'
      ],
      bodies: [
        'Lähetä bugi, haara, suunnitelma tai karkea idea. Tarkistan repon ja teen siitä seuraavan konkreettisen askeleen.',
        'Tuo koodi, kysymys tai kohta, jossa olet jumissa. Selvään tilanteen ennen muutoksia.',
        'Anna tehtävä, epäonnistuva reitti tai keskeneräinen suunnitelma. Autan muuttamaan sen toiminnalliseksi.',
        'Tuo ongelma, tavoite tai tiedosto. Tarkastan ensin ja pidän seuraavan askeleen konkreettisena.',
        'Anna käytettävissä olevat taustatiedot. Autan jäsentämään ne suunnitelmaksi tai ratkaisuksi.'
      ]
    },
    personaMode: {
      headlines: [
        '${label}-tila on päällä. Mitä työstetään?',
        'Mitä ${label} OpenAmer tarvitsee näkemään?',
        '${label}-tila on valmis.',
        'Mitä ${label} OpenAmerin pitäisi käsitellä?',
        'Mistä aloitamme?'
      ],
      bodies: [
        'Anna tehtävä, tiedosto tai alkeellinen idea. Käytän määritettyä puhetyyliä ja pidän työn sidottuna tähän repositorioon.',
        'Tuo taustatiedot tai jumissa oleva kohta. Mukaudun määritettyyn persoonallisuuteen.',
        'Anna ongelma, tiedosto tai idea. Toimin määrittämäsi persoonallisuuden mukaisesti.',
        'Jätä tehtävä tähän. Pidän työn sidottuna tähän repositorioon.',
        'Anna taustatiedot, niin vastaan ${label}-tilassa.'
      ]
    }
  },
  menu: {
    file: 'Tiedosto',
    view: 'Näkymä',
    agent: 'Agentti',
    help: 'Ohje',
    newSession: 'Uusi istunto',
    settings: 'Asetukset',
    sidebar: 'Sivupalkki',
    fileBrowser: 'Tiedostoselain',
    layoutEditor: 'Asettelueditori',
    skills: 'Taidot',
    cron: 'Ajastetut työt',
    profiles: 'Profiilit',
    agents: 'Agentit',
    artifacts: 'Artefaktit',
    keybinds: 'Pikanäppäimet',
    about: 'Tietoja OpenAmerista',
    search: 'Haku',
    language: 'Kieli',
    theme: 'Teema',
    themeLight: 'Vaalea',
    themeDark: 'Tumma',
    themeSystem: 'Järjestelmä'
  }
})
