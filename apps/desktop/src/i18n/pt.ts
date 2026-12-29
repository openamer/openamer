import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/pt'

// pt — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const pt = defineLocale({
  common: {
    apply: 'Aplicar',
    back: 'Voltar',
    save: 'Guardar',
    saving: 'A guardar…',
    cancel: 'Cancelar',
    change: 'Alterar',
    choose: 'Escolher',
    clear: 'Limpar',
    close: 'Fechar',
    collapse: 'Recolher',
    confirm: 'Confirmar',
    connect: 'Ligar',
    connecting: 'A ligar',
    continue: 'Continuar',
    copied: 'Copiado',
    copy: 'Copiar',
    copyFailed: 'Falha ao copiar',
    delete: 'Eliminar',
    docs: 'Documentação',
    done: 'Concluído',
    error: 'Erro',
    expand: 'Expandir',
    failed: 'Falhou',
    formatJson: 'Formatar JSON',
    free: 'Grátis',
    loading: 'A carregar…',
    notSet: 'Não definido',
    refresh: 'Atualizar',
    remove: 'Remover',
    replace: 'Substituir',
    retry: 'Tentar novamente',
    run: 'Executar',
    send: 'Enviar',
    set: 'Definir',
    skip: 'Ignorar',
    update: 'Atualizar',
    tryHint: term => `Tente “${term}”`,
    on: 'Ativado',
    off: 'Desativado'
  },
  fileMenu: {
    revealFinder: 'Mostrar no Finder',
    revealExplorer: 'Mostrar no Explorador de Ficheiros',
    revealFileManager: 'Abrir Pasta Contentora',
    revealInSidebar: 'Mostrar na árvore de ficheiros',
    copyPath: 'Copiar Caminho',
    copyRelativePath: 'Copiar Caminho Relativo',
    rename: 'Renomear…',
    delete: 'Eliminar',
    renameTitle: 'Renomear',
    renameLabel: 'Novo nome',
    deleteTitle: name => `Eliminar ${name}?`,
    deleteBody: 'Será movido para o Cesto — pode restaurá-lo a partir daí.',
    pathCopied: 'Caminho copiado'
  },
  boot: {
    ready: 'OpenAmer Desktop está pronto',
    desktopBootFailedWithMessage: message => `Falha ao iniciar o ambiente de trabalho: ${message}`,
    steps: {
      connectingGateway: 'A ligar ao gateway do ambiente de trabalho',
      loadingSettings: 'A carregar as configurações do OpenAmer',
      loadingSessions: 'A carregar sessões recentes',
      startingDesktopConnection: 'A iniciar ligação do ambiente de trabalho',
      startingOpenAmerDesktop: 'A iniciar o OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'O processo em segundo plano do OpenAmer terminou.',
      backgroundExitedDuringStartup: 'O processo em segundo plano do OpenAmer terminou durante o arranque.',
      backendStopped: 'O backend parou',
      desktopBootFailed: 'Falha ao iniciar o ambiente de trabalho',
      gatewayConnectionLost: 'Ligação ao gateway perdida',
      gatewaySignInRequired: 'Início de sessão no gateway necessário',
      ipcBridgeUnavailable: 'A ponte IPC do ambiente de trabalho não está disponível.'
    },
    failure: {
      title: 'O OpenAmer não conseguiu iniciar',
      description:
        'O gateway em segundo plano não arrancou. Experimente um dos passos de recuperação abaixo. Nada aqui apaga os seus chats ou configurações.',
      remoteTitle: 'Início de sessão no gateway remoto necessário',
      remoteDescription:
        'A sua sessão do gateway remoto expirou. Inicie sessão novamente para voltar a ligar. Nada aqui apaga os seus chats ou configurações.',
      retry: 'Tentar novamente',
      repairInstall: 'Reparar instalação',
      useLocalGateway: 'Usar gateway local',
      gatewaySettings: 'Configurações do gateway',
      back: 'Voltar',
      openLogs: 'Abrir registos',
      repairHint: 'A reparação volta a executar o instalador e pode demorar alguns minutos numa máquina nova.',
      remoteSignInHint: signInLabel =>
        `Termina a sessão guardada do navegador remoto e depois abre ${signInLabel}. Use "Usar gateway local" para mudar para o backend incluído.`,
      signOutAndSignIn: 'Terminar sessão e iniciar sessão',
      remoteFailureHint:
        'Verifique o URL e o início de sessão nas configurações do gateway, ou mude para o gateway local.',
      hideRecentLogs: 'Ocultar registos recentes',
      showRecentLogs: 'Mostrar registos recentes',
      signedInTitle: 'Sessão iniciada',
      signedInMessage: 'A voltar a ligar ao gateway remoto…',
      signInIncompleteTitle: 'Início de sessão incompleto',
      signInIncompleteMessage: 'A janela de início de sessão fechou antes de a autenticação terminar.',
      signInFailed: 'Falha no início de sessão',
      signInToRemoteGateway: 'Iniciar sessão no gateway remoto',
      signInWithProvider: provider => `Iniciar sessão com ${provider}`,
      identityProvider: 'o seu fornecedor de identidade'
    }
  },
  notifications: {
    region: 'Notificações',
    hide: 'Ocultar',
    show: 'Mostrar',
    more: count => `${count} mais ${count === 1 ? 'notificação' : 'notificações'}`,
    clearAll: 'Limpar tudo',
    dismiss: 'Dispensar notificação',
    details: 'Detalhes',
    copyDetail: 'Copiar detalhe',
    copyDetailFailed: 'Não foi possível copiar o detalhe da notificação',
    backendOutOfDateTitle: 'Backend desatualizado',
    backendOutOfDateMessage:
      'O seu backend do OpenAmer é mais antigo do que esta versão do ambiente de trabalho e pode não funcionar corretamente. Atualize para alinhá-los.',
    installMethodUnsupportedTitle: 'Método de instalação não suportado',
    updateOpenAmer: 'Atualizar OpenAmer',
    updateReadyTitle: 'Atualização pronta',
    updateReadyMessage: count => `${count} nova ${count === 1 ? 'alteração' : 'alterações'} disponível.`,
    seeWhatsNew: 'Ver novidades',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT precisa de ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs rejeitou a chave de API (401).',
      gatewayAuthFailed: 'Falha de autenticação do gateway — verifique a sua API_SERVER_KEY.',
      methodNotAllowed:
        'O backend do ambiente de trabalho rejeitou esse pedido (405 Method Not Allowed). Tente reiniciar o OpenAmer Desktop.',
      microphonePermission: 'A permissão do microfone foi recusada.',
      openaiRejectedApiKey: 'A OpenAI rejeitou a chave de API.',
      openaiRejectedApiKeyWithStatus: status => `A OpenAI rejeitou a chave de API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS precisa de VOICE_TOOLS_OPENAI_KEY ou OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Configure a voz para texto para usar o modo de voz.',
      couldNotStartSession: 'Não foi possível iniciar a sessão de voz',
      microphoneAccessDenied: 'Acesso ao microfone recusado.',
      microphoneConstraintsUnsupported: 'As restrições de microfone não são suportadas neste dispositivo.',
      microphoneFailed: 'Falha no microfone',
      microphoneInUse: 'O microfone já está a ser usado por outra aplicação.',
      microphonePermissionDenied: 'A permissão do microfone foi recusada.',
      microphoneStartFailed: 'Não foi possível iniciar a gravação do microfone.',
      microphoneUnsupported: 'Este ambiente não suporta gravação de microfone.',
      noMicrophone: 'Nenhum microfone encontrado.',
      noSpeechDetected: 'Nenhuma voz detetada',
      playbackFailed: 'Falha na reprodução de voz',
      recordingFailed: 'Falha na gravação de voz',
      transcriptionFailed: 'Falha na transcrição de voz',
      transcriptionUnavailable: 'A transcrição de voz ainda não está disponível.',
      tryRecordingAgain: 'Tente gravar novamente.',
      unavailable: 'Voz indisponível'
    },
    native: {
      approvalTitle: 'Aprovação necessária',
      approveAction: 'Aprovar',
      rejectAction: 'Rejeitar',
      inputTitle: 'Entrada necessária',
      inputBody: 'O OpenAmer está à espera da sua resposta.',
      turnDoneTitle: 'OpenAmer terminou',
      turnDoneBody: 'A resposta está pronta.',
      turnErrorTitle: 'O turno falhou',
      backgroundDoneTitle: 'Tarefa em segundo plano concluída',
      backgroundFailedTitle: 'A tarefa em segundo plano falhou',
      creditsTitle: 'Créditos'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderização por software ativa — tela remota detectada (${reason}). A aceleração da GPU está desativada para evitar cintilação.`
  },
  billingBlock: {
    titleOpenamer: 'Sem créditos do OpenAmer',
    titleProvider: provider => `Sem créditos — ${provider}`,
    fallbackMessage: 'A sua conta está sem créditos. Adicione créditos para continuar.',
    openBilling: 'Abrir faturação',
    addCredits: 'Adicionar créditos',
    dismiss: 'Dispensar'
  },
  titlebar: {
    hideSidebar: 'Ocultar barra lateral',
    showSidebar: 'Mostrar barra lateral',
    search: 'Pesquisar',
    searchTitle: 'Pesquisar sessões, vistas e ações',
    swapSidebarSides: 'Trocar o lado da barra lateral',
    swapSidebarSidesTitle: 'Trocar os lados das sessões e do navegador de ficheiros',
    hideRightSidebar: 'Ocultar barra lateral direita',
    showRightSidebar: 'Mostrar barra lateral direita',
    muteHaptics: 'Silenciar háptica',
    unmuteHaptics: 'Ativar háptica',
    openSettings: 'Abrir configurações',
    openStarmap: 'Abrir grafo de memória',
    openKeybinds: 'Atalhos de teclado',
    layoutEditor: 'Editor de disposição',
    layoutEditorTitle: 'Editor de disposição — Cmd/Ctrl+clique repõe a disposição',
    minimize: 'Minimizar',
    maximize: 'Maximizar',
    closeWindow: 'Fechar'
  },
  keybinds: {
    title: 'Atalhos de teclado',
    subtitle: open => `Clique em um atalho para reatribuí-lo · ${open} reabre este painel.`,
    search: 'Pesquisar atalhos…',
    rebind: 'Reatribuir',
    reset: 'Redefinir para o padrão',
    resetAll: 'Redefinir tudo',
    pressKey: 'Pressione uma tecla…',
    set: 'definido',
    conflictWith: label => `Também atribuído a “${label}”`,
    categories: {
      composer: 'Compositor',
      profiles: 'Perfis',
      session: 'Sessão',
      navigation: 'Navegação',
      view: 'Exibir'
    },
    actions: {
      'keybinds.openPanel': 'Abrir atalhos de teclado',
      'nav.commandPalette': 'Abrir paleta de comandos',
      'nav.commandCenter': 'Abrir central de comandos',
      'nav.settings': 'Abrir configurações',
      'nav.profiles': 'Abrir perfis',
      'nav.skills': 'Abrir habilidades',
      'nav.messaging': 'Abrir mensagens',
      'nav.artifacts': 'Abrir artefatos',
      'nav.cron': 'Abrir tarefas agendadas',
      'nav.agents': 'Abrir agentes',
      'session.new': 'Nova sessão',
      'session.newTab': 'Nova aba de sessão',
      'session.newWindow': 'Nova janela',
      'session.next': 'Próxima sessão',
      'session.prev': 'Sessão anterior',
      'session.slot.1': 'Mudar para sessão recente 1',
      'session.slot.2': 'Mudar para sessão recente 2',
      'session.slot.3': 'Mudar para sessão recente 3',
      'session.slot.4': 'Mudar para sessão recente 4',
      'session.slot.5': 'Mudar para sessão recente 5',
      'session.slot.6': 'Mudar para sessão recente 6',
      'session.slot.7': 'Mudar para sessão recente 7',
      'session.slot.8': 'Mudar para sessão recente 8',
      'session.slot.9': 'Mudar para sessão recente 9',
      'session.focusSearch': 'Pesquisar sessões',
      'session.togglePin': 'Fixar / desafixar sessão atual',
      'workspace.newWorktree': 'Nova worktree',
      'composer.focus': 'Focar compositor',
      'composer.modelPicker': 'Abrir seletor de modelo',
      'composer.voice': 'Iniciar / parar conversa por voz',
      'view.toggleSidebar': 'Alternar barra lateral de sessões',
      'view.toggleRightSidebar': 'Alternar navegador de arquivos',
      'view.toggleReview': 'Alternar painel de revisão',
      'view.showFiles': 'Mostrar navegador de arquivos',
      'view.showTerminal': 'Alternar terminal',
      'view.newTerminal': 'Novo terminal',
      'view.nextTerminal': 'Próximo terminal',
      'view.prevTerminal': 'Terminal anterior',
      'view.closeTerminal': 'Fechar terminal',
      'view.terminalSelection': 'Enviar seleção do terminal ao compositor',
      'view.closeTab': 'Fechar aba',
      'view.reopenTab': 'Reabrir aba fechada',
      'view.flipPanes': 'Trocar lado da barra lateral',
      'appearance.toggleMode': 'Alternar claro / escuro',
      'profile.default': 'Mudar para o perfil predefinido',
      'profile.switch.1': 'Mudar para o perfil 1',
      'profile.switch.2': 'Mudar para o perfil 2',
      'profile.switch.3': 'Mudar para o perfil 3',
      'profile.switch.4': 'Mudar para o perfil 4',
      'profile.switch.5': 'Mudar para o perfil 5',
      'profile.switch.6': 'Mudar para o perfil 6',
      'profile.switch.7': 'Mudar para o perfil 7',
      'profile.switch.8': 'Mudar para o perfil 8',
      'profile.switch.9': 'Mudar para o perfil 9',
      'profile.switch.10': 'Mudar para o perfil 10',
      'profile.switch.11': 'Mudar para o perfil 11',
      'profile.switch.12': 'Mudar para o perfil 12',
      'profile.switch.13': 'Mudar para o perfil 13',
      'profile.switch.14': 'Mudar para o perfil 14',
      'profile.switch.15': 'Mudar para o perfil 15',
      'profile.switch.16': 'Mudar para o perfil 16',
      'profile.switch.17': 'Mudar para o perfil 17',
      'profile.switch.18': 'Mudar para o perfil 18',
      'profile.next': 'Próximo perfil',
      'profile.prev': 'Perfil anterior',
      'profile.toggleAll': 'Alternar exibição de todos os perfis',
      'profile.create': 'Criar perfil',
      'composer.send': 'Enviar mensagem',
      'composer.newline': 'Inserir nova linha',
      'composer.steer': 'Direcionar o turno em execução',
      'composer.queue': 'Enfileirar mensagem',
      'composer.sendQueued': 'Enviar próximo turno da fila',
      'composer.mention': 'Referenciar arquivos, pastas, URLs',
      'composer.slash': 'Paleta de comandos de barra',
      'composer.help': 'Ajuda rápida',
      'composer.history': 'Alternar janela flutuante / histórico',
      'composer.cancel': 'Fechar janela flutuante · cancelar execução'
    }
  },
  language: {
    label: 'Idioma',
    description: 'Escolha o idioma da interface do ambiente de trabalho.',
    saving: 'A guardar o idioma…',
    saveError: 'Falha ao atualizar o idioma',
    switchTo: 'Mudar de idioma',
    searchPlaceholder: 'Pesquisar idiomas…',
    noResults: 'Nenhum idioma encontrado'
  },
  settings: {
    closeSettings: 'Fechar configurações',
    exportConfig: 'Exportar configuração',
    importConfig: 'Importar configuração',
    resetToDefaults: 'Restaurar predefinições',
    resetConfirm: 'Restaurar todas as configurações para as predefinições do OpenAmer?',
    exportFailed: 'Falha na exportação',
    resetFailed: 'Falha na reposição',
    nav: {
      providers: 'Fornecedores',
      providerAccounts: 'Contas',
      providerApiKeys: 'Chaves de API',
      providerCustomEndpoints: 'Endpoints Personalizados',
      gateway: 'Porta de acesso',
      apiKeys: 'Ferramentas e Chaves',
      keybinds: 'Atalhos de Teclado',
      keysTools: 'Ferramentas',
      keysSettings: 'Configurações',
      mcp: 'MCP',
      archivedChats: 'Chats Arquivados',
      about: 'Sobre',
      billing: 'Faturação',
      notifications: 'Notificações',
      plugins: 'Extensões',
      groups: {
        chat: 'Chat e respostas',
        connect: 'Acesso e chaves',
        behavior: 'Comportamento',
        surface: 'Interface',
        system: 'Sistema'
      },
      appearanceViews: {
        display: 'Exibição',
        language: 'Idioma',
        pet: 'Companheiro',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Modelo principal',
        fallback: 'Modelos alternativos',
        auxiliary: 'Modelos auxiliares',
        subagents: 'Subagentes',
        moa: 'Mistura de Agentes'
      }
    },
    plugins: {
      title: 'Extensões para computador',
      blurb:
        'Extensões de interface carregadas neste aplicativo — incluídas na compilação ou colocadas na pasta desktop-plugins (inclusive as que o OpenAmer grava). Desativar descarrega uma extensão em tempo real e persiste após reinícios.',
      count: n => `${n} instaladas`,
      openFolder: 'Abrir pasta de extensões',
      rescan: 'Reexaminar',
      reveal: 'Mostrar no gerenciador de arquivos',
      enable: 'Ativar',
      disable: 'Desativar',
      failed: 'falhou',
      empty: 'Nenhum plugin de desktop instalado ainda.',
      kinds: {
        bundled: 'incluído',
        disk: 'no disco',
        runtime: 'tempo de execução'
      },
      manage: 'Gerenciar plugins do agente'
    },
    notifications: {
      title: 'Notificações',
      intro:
        'Notificações nativas do desktop, separadas dos avisos dentro do app. Elas são locais ao dispositivo — cada computador mantém suas próprias configurações.',
      enableAll: 'Ativar notificações',
      enableAllDesc: 'Interruptor geral. Desative para silenciar todas as notificações abaixo.',
      focusedHint: 'Os alertas de conclusão só são disparados enquanto o OpenAmer estiver em segundo plano.',
      kinds: {
        approval: {
          label: 'Aprovação necessária',
          description: 'Um comando está aguardando você aprovar ou rejeitar.'
        },
        input: {
          label: 'Entrada necessária',
          description: 'O OpenAmer fez uma pergunta ou precisa de uma senha ou segredo.'
        },
        turnDone: {
          label: 'Resposta pronta',
          description: 'Um turno terminou enquanto o OpenAmer estava em segundo plano.'
        },
        turnError: {
          label: 'Turno falhou',
          description: 'Um turno terminou com erro.'
        },
        backgroundDone: {
          label: 'Tarefa em segundo plano concluída',
          description: 'Um comando de terminal em segundo plano foi concluído.'
        },
        credits: {
          label: 'Alertas de crédito',
          description: 'O acesso aos créditos foi pausado ou restaurado.'
        }
      },
      test: 'Enviar notificação de teste',
      testTitle: 'OpenAmer',
      testBody: 'As notificações estão funcionando.',
      testSent:
        'Teste enviado. Se nada aparecer, verifique as permissões de notificação do sistema e o modo Foco/Não Perturbe.',
      testUnsupported: 'Este sistema não suporta notificações nativas.',
      completionSoundTitle: 'Som de conclusão',
      completionSoundDesc: 'Toca quando um turno do agente termina. Escolha uma predefinição e pré-visualize aqui.',
      completionSoundPreview: 'Pré-visualizar'
    },
    sections: {
      model: 'Modelo',
      chat: 'Conversa',
      appearance: 'Aparência',
      workspace: 'Espaço de trabalho',
      safety: 'Segurança',
      memory: 'Memória e Contexto',
      voice: 'Voz',
      advanced: 'Avançado'
    },
    searchPlaceholder: {
      about: 'Sobre o OpenAmer Desktop',
      config: 'Pesquisar configurações...',
      gateway: 'Conexão do gateway...',
      keys: 'Pesquisar chaves de API...',
      mcp: 'Pesquisar servidores MCP...',
      sessions: 'Pesquisar sessões arquivadas...'
    },
    modeOptions: {
      light: {
        label: 'Claro',
        description: 'Superfícies luminosas'
      },
      dark: {
        label: 'Escuro',
        description: 'Espaço com pouco brilho'
      },
      system: {
        label: 'Sistema',
        description: 'Seguir a aparência do sistema'
      }
    },
    appearance: {
      title: 'Aparência',
      intro:
        'Estas são preferências de visualização apenas do ambiente de trabalho. O modo controla o brilho; o tema controla a paleta de acentos e o estilo da conversa.',
      colorMode: 'Modo de Cor',
      colorModeDesc: 'Escolha um modo fixo ou deixe o OpenAmer seguir a configuração do seu sistema.',
      toolViewTitle: 'Apresentação de Chamadas de Ferramentas',
      toolViewDesc: 'Produto oculta os dados brutos das ferramentas; Técnico mostra entrada/saída completas.',
      uiScaleTitle: 'Escala da Interface',
      uiScaleDesc: (percent: number) =>
        `Escala o texto e os controlos em toda a aplicação. Cmd/Ctrl com +, - e 0 também funciona. Atual: ${percent}%.`,
      translucencyTitle: 'Transparência da Janela',
      translucencyDesc: 'Veja o seu ambiente de trabalho através da janela. Apenas em macOS e Windows.',
      backdropTitle: 'Fundo da Conversa',
      backdropDesc: 'A ténue imagem de estátua atrás da conversação.',
      embedsTitle: 'Conteúdos Incorporados',
      embedsDesc:
        'As pré-visualizações carregam de sites de terceiros (YouTube, X, …). Perguntar mostra um marcador até permitir cada um; Sempre carrega-os automaticamente; Desligado mantém apenas links.',
      embedsAsk: 'Perguntar',
      embedsAlways: 'Sempre',
      embedsOff: 'Desligado',
      embedsReset: (count: number) => `Redefinir ${count} permitido ${count === 1 ? 'serviço' : 'serviços'}`,
      product: 'Produto',
      productDesc: 'Atividade de ferramentas amigável com resumos concisos.',
      technical: 'Técnico',
      technicalDesc: 'Inclui argumentos/resultados brutos e detalhes de baixo nível.',
      themeTitle: 'Tema',
      themeDesc: 'Apenas paletas do ambiente de trabalho. O modo selecionado é aplicado por cima.',
      themeProfileNote: profile => `Guardado para o perfil ${profile} — cada perfil mantém o seu próprio tema.`,
      installTitle: 'Instalar do VS Code',
      installDesc:
        'Cole um id de extensão do Marketplace (p. ex. dracula-theme.theme-dracula) para converter o seu tema de cores numa paleta do ambiente de trabalho.',
      installPlaceholder: 'publicador.extensão',
      installButton: 'Instalar',
      installing: 'A instalar…',
      installError: 'Não foi possível instalar esse tema.',
      installed: name => `“${name}” instalado.`,
      removeTheme: 'Remover tema',
      importedBadge: 'Importado',
      pet: {
        title: 'Mascote',
        intro:
          'Adote um mascote animado do petdex que flutua sobre o app e reage ao que o OpenAmer está fazendo — correndo enquanto as ferramentas são executadas, comemorando em caso de sucesso, emburrado em caso de erros.',
        restartHint:
          'Os mascotes precisam de um reinício rápido — o app em execução foi iniciado antes deste recurso ser adicionado. Saia e reabra o OpenAmer e depois volte aqui.',
        on: 'Ligado',
        off: 'Desligado',
        scaleTitle: 'Tamanho',
        scaleDesc: 'Redimensione o mascote flutuante. Aplica-se instantaneamente em todos os lugares.',
        roamTitle: 'Passear',
        roamDesc: 'Deixe o mascote passear pela janela sozinho enquanto estiver ocioso.',
        chooseTitle: 'Escolha um mascote',
        chooseDesc: 'Escolher um o instala (se necessário) e o torna ativo.',
        searchPlaceholder: 'Pesquisar mascotes…',
        unreachable: 'Não foi possível acessar a galeria do petdex. Verifique sua conexão e reabra esta página.',
        noMatch: query => `Nenhum animal corresponde a "${query}".`,
        installedTag: 'instalado',
        generatedTag: 'Gerado',
        countCapped: (cap, total) => `Mostrando ${cap} de ${total} — digite para filtrar.`,
        count: n => `${n} animal de estimação${n === 1 ? 'mascote' : 'mascotes'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Excluir ${name}`,
        deleteTitle: name => `Excluir ${name}?`,
        deleteBody: 'Isso exclui o pet permanentemente — não será possível reinstalá-lo.',
        deleteConfirm: 'Excluir',
        rename: name => `Renomear ${name}`,
        renameTitle: 'Renomear pet',
        renamePlaceholder: 'Nomeie seu pet',
        renameSave: 'Salvar',
        exportPet: name => `Exportar ${name}`,
        adoptFailed: slug => `Não foi possível adotar ${slug}`,
        uninstallFailed: slug => `Não foi possível desinstalar ${slug}`,
        renameFailed: slug => `Não foi possível renomear ${slug}`,
        exportFailed: slug => `Não foi possível exportar ${slug}`,
        noneAvailable: 'Nenhum pet disponível para ativar agora.',
        turnOnFailed: 'Não foi possível ativar o pet.',
        turnOffFailed: 'Não foi possível desativar o pet.'
      },
      themeDescriptions: {
        cyberpunk: 'Verde neon sobre preto — terminal matrix',
        ember: 'Carmesim quente e bronze — clima de forja',
        midnight: 'Azul-violeta profundo com acentos frios',
        mono: 'Cinza limpo — minimalista e focado',
        openamer: 'Neutros de vidro com acentos azuis OpenAmer',
        'openamer-2026': 'Cinzas neutros, ações quase pretas, compositor em pílula — o padrão de 2026',
        slate: 'Azul ardósia frio — tema focado para desenvolvedores',
        'openamer-2027': 'Tela de papel em camadas, obsidiana escura, um único sinal azul — o padrão de 2027'
      },
      themeSearchPlaceholder: 'Pesquise seus temas ou o VS Code Marketplace…',
      themeMarketplaceTag: 'Do VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Área de Trabalho',
      version: value => `Versão ${value}`,
      versionUnavailable: 'Versão indisponível',
      updates: 'Atualizações',
      checkNow: 'Verificar agora',
      checking: 'A verificar…',
      seeWhatsNew: 'Ver novidades',
      updateNow: 'Atualizar agora',
      releaseNotes: 'Notas de versão',
      onLatest: 'Está na versão mais recente.',
      installing: 'Uma atualização está a ser instalada.',
      cantUpdate: 'Esta compilação não se consegue atualizar de dentro da aplicação.',
      cantReach: 'Não conseguimos contactar o servidor de atualizações.',
      tapCheck: 'Toque em "Verificar agora" para procurar atualizações.',
      updateReady: count =>
        `Uma nova atualização está pronta (${count} ${count === 1 ? 'alteração' : 'alterações'} incluída).`,
      lastChecked: age => `Verificado pela última vez ${age}`,
      justNowSuffix: ' · neste momento',
      automaticUpdates: 'Atualizações automáticas',
      automaticUpdatesDesc:
        'O OpenAmer procura atualizações automaticamente em segundo plano e avisa quando uma está pronta.',
      branchCommit: (branch, commit) => `Ramificação ${branch} · Confirmação ${commit}`,
      never: 'nunca',
      justNow: 'neste momento',
      minAgo: count => `há ${count} min`,
      hoursAgo: count => `há ${count} horas`,
      daysAgo: count => `há ${count} dias`
    },
    config: {
      none: 'Nenhum',
      noneParen: '(nenhum)',
      builtinOnly: 'Apenas integrado',
      notSet: 'Não definido',
      commaSeparated: 'valores separados por vírgula',
      loading: 'Carregando configuração do OpenAmer...',
      emptyTitle: 'Nada para configurar',
      emptyDesc: 'Esta seção não tem configurações ajustáveis.',
      failedLoad: 'Falha ao carregar configurações',
      autosaveFailed: 'Falha no salvamento automático',
      imported: 'Configuração importada',
      invalidJson: 'JSON de configuração inválido',
      keepAwakeTitle: 'Manter computador acordado',
      keepAwakeDesc:
        'Evite que esta máquina entre em suspensão para que execuções longas ou noturnas continuem. A tela ainda pode escurecer.'
    },
    credentials: {
      pasteKey: 'Colar chave',
      pasteLabelKey: label => `Colar chave ${label}`,
      optional: 'Opcional',
      enterValueFirst: 'Insira um valor primeiro.',
      couldNotSave: 'Não foi possível salvar a credencial.',
      remove: 'Remover',
      getKey: 'Obter uma chave',
      saving: 'Salvando'
    },
    envActions: {
      actionsFor: label => `Ações para ${label}`,
      credentialActions: 'Ações de credenciais',
      manageInKeys: 'Gerenciar em Chaves de API',
      docs: 'Documentação',
      hideValue: 'Ocultar valor',
      revealValue: 'Revelar valor',
      replace: 'Substituir',
      set: 'Definir',
      clear: 'Limpar'
    },
    gateway: {
      loading: 'Carregando configurações do gateway...',
      unavailableTitle: 'Configurações do gateway indisponíveis',
      unavailableDesc: 'A ponte IPC do desktop não expõe as configurações do gateway.',
      title: 'Conexão do gateway',
      envOverride: 'Substituição por variável de ambiente',
      intro:
        'O OpenAmer Desktop inicia seu próprio gateway local por padrão. Use um gateway remoto quando quiser que este aplicativo controle um backend OpenAmer já em execução em outra máquina ou atrás de um proxy confiável. Escolha um perfil abaixo para atribuir a ele seu próprio host remoto.',
      appliesTo: 'Aplica-se a',
      allProfiles: 'Todos os perfis',
      defaultConnection: 'Conexão padrão para todo perfil que não tenha substituição própria.',
      profileConnection: profile =>
        `Conexão usada apenas quando “${profile}” é o perfil ativo. Escolha Usar gateway padrão para remover sua substituição.`,
      envOverrideTitle: 'Variáveis de ambiente estão controlando esta sessão do desktop.',
      envOverrideDesc:
        'Remova OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN para usar a configuração salva abaixo.',
      modeTitle: 'Modo de conexão',
      localTitle: 'Gateway local',
      localDesc: 'Inicie um backend OpenAmer privado no localhost. Este é o padrão e funciona offline.',
      inheritTitle: 'Usar gateway padrão',
      inheritDesc: 'Remova a substituição deste perfil e use a conexão padrão.',
      remoteTitle: 'Gateway remoto',
      remoteDesc: 'Conecte este aplicativo desktop a um backend OpenAmer remoto.',
      remoteAuthHint:
        'Gateways hospedados usam OAuth ou nome de usuário e senha; os auto-hospedados podem usar um token de sessão.',
      cloudTitle: 'OpenAmer Nuvem',
      cloudDesc: 'Entre uma vez no OpenAmer Cloud e escolha entre os agentes da sua conta — sem URL para colar.',
      cloudSignInTitle: 'OpenAmer Nuvem',
      cloudSignIn: 'Entrar no OpenAmer Cloud',
      cloudSignedIn: 'Conectado ao OpenAmer Cloud',
      cloudNeedsSignIn: 'Entre no OpenAmer Cloud para descobrir os agentes da sua conta.',
      cloudSignedInDesc: 'Você está conectado. Escolha um agente abaixo; a sessão é renovada automaticamente.',
      cloudAgentsTitle: 'Seus agentes',
      cloudOrgPickerTitle: 'Escolha uma organização',
      cloudOrgSelect: 'Selecionar',
      cloudOrgChange: 'Trocar org',
      cloudOrgRole: role => `Função: ${role}`,
      cloudLoadingAgents: 'Carregando seus agentes…',
      cloudNoAgents: {
        before: 'Nenhum agente encontrado nesta conta. Crie um no ',
        linkText: 'Portal OpenAmer',
        after: ', depois atualize.'
      },
      cloudRefresh: 'Atualizar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'Não foi possível carregar seus agentes do OpenAmer Cloud',
      cloudConnectFailed: 'Não foi possível conectar a esse agente',
      cloudSignInFailed: 'Falha ao entrar no OpenAmer Cloud',
      cloudSignedOutTitle: 'Sessão encerrada no OpenAmer Cloud',
      cloudSignedOutMessage: 'Sessão do OpenAmer Cloud limpa.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudAgentProvisioning: 'Provisionando…',
      cloudStatusLabel: status => `Estado: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc:
        'URL base do back-end do painel remoto. Prefixos de caminho são suportados, por exemplo /openamer.',
      probing: 'Verificando como este gateway autentica…',
      probeError:
        'Ainda não foi possível alcançar este gateway. Verifique a URL — o método de autenticação aparecerá assim que ele responder.',
      signedIn: 'Sessão iniciada',
      signIn: 'Entrar',
      signOut: 'Sair',
      signInWith: provider => `Entrar com ${provider}`,
      authTitle: 'Autenticação',
      authSignedInPassword:
        'Este gateway usa nome de usuário e senha. Você está conectado; a sessão é atualizada automaticamente.',
      authSignedInOauth: 'Este gateway usa OAuth. Você está conectado; a sessão é atualizada automaticamente.',
      authNeedsPassword: 'Este gateway usa nome de usuário e senha. Entre para autorizar este aplicativo desktop.',
      authNeedsOauth: provider =>
        `Este gateway usa OAuth. Entre com ${provider} para autorizar este aplicativo desktop.`,
      tokenTitle: 'Token de sessão',
      tokenDesc:
        'O token de sessão do painel usado para acesso REST e WebSocket. Deixe em branco para manter o token salvo.',
      existingToken: value => `Token existente ${value}`,
      savedToken: 'salvo',
      pasteSessionToken: 'Colar token de sessão',
      testRemote: 'Testar conexão remota',
      saveForRestart: 'Salvar para a próxima reinicialização',
      saveAndReconnect: 'Salvar e reconectar',
      diagnostics: 'Diagnósticos',
      diagnosticsDesc: 'Revelar desktop.log no gerenciador de arquivos — útil quando o gateway não inicia.',
      openLogs: 'Abrir registros',
      incompleteTitle: 'Gateway remoto incompleto',
      incompleteSignIn: 'Insira uma URL remota e entre antes de mudar para remoto.',
      incompleteToken: 'Insira uma URL remota e um token de sessão antes de mudar para remoto.',
      incompleteSignInTest: 'Insira uma URL remota e entre antes de testar.',
      incompleteTokenTest: 'Insira uma URL remota e um token de sessão antes de testar.',
      enterUrlFirst: 'Insira uma URL remota primeiro.',
      restartingTitle: 'Reiniciando conexão do gateway',
      savedTitle: 'Configurações do gateway salvas',
      restartingMessage: 'O OpenAmer Desktop se reconectará usando as configurações salvas — o shell permanece aberto.',
      savedMessage: 'Salvo para a próxima reinicialização.',
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gateway remoto acessível',
      signedOutTitle: 'Sessão encerrada',
      signedOutMessage: 'Sessão do gateway remoto limpa.',
      failedLoad: 'Falha ao carregar as configurações do gateway',
      signInFailed: 'Falha ao entrar',
      signOutFailed: 'Falha ao sair',
      testFailed: 'Falha no teste do gateway remoto',
      applyFailed: 'Não foi possível aplicar as configurações do gateway',
      saveFailed: 'Não foi possível salvar as configurações do gateway',
      sshTitle: 'Conectar via SSH',
      sshDesc:
        'O OpenAmer é iniciado no remoto via SSH e tunelado para este app — nada para iniciar ou expor por conta própria. Requer acesso SSH por chave funcionando ao host.',
      sshTrustHint:
        'A primeira chave de host apresentada é confiada e fixada; alterações posteriores falham por segurança.',
      sshHostTitle: 'Anfitrião',
      sshHostDesc: 'user@host, ou um alias de Host do ~/.ssh/config.',
      sshHostPick: 'Selecione um host…',
      sshHostPickTitle: 'Anfitrião',
      sshHostPickDesc: 'Um alias de Host do ~/.ssh/config, ou Personalizado para digitar um.',
      sshHostCustom: 'Personalizado (inserir manualmente)…',
      sshUserTitle: 'Usuário',
      sshUserDesc: 'Vazio = ~/.ssh/config ou seu usuário atual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Porta',
      sshPortDesc: 'Vazio = 22 ou a porta do ~/.ssh/config.',
      sshKeyTitle: 'Arquivo de identidade',
      sshKeyDesc: 'Caminho da chave privada. Vazio = ssh-agent ou ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Caminho do OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Caminho completo para o binário openamer remoto. Vazio = detecção automática.',
      sshOpenAmerPathPlaceholder: 'detecção automática',
      sshTestConnection: 'Testar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Salvar tem efeito na próxima inicialização. Conectar reconecta agora.',
      sshReachable: (host, platform) => `Acessível: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'Informe um host SSH antes de conectar.',
      sshErrUnreachable: 'Não foi possível acessar esse host via SSH. Verifique o host, a porta e sua rede.',
      sshErrAuth:
        'Falha na autenticação SSH. Carregue sua chave no ssh-agent (ssh-add) ou defina um IdentityFile em ~/.ssh/config — o OpenAmer executa o ssh de forma não interativa.',
      sshErrHostKey:
        'A chave do host MUDOU desde a última conexão. Verifique se isso é esperado e então execute ssh-keygen -R <host> e reconecte.',
      sshErrNotInstalled:
        'O OpenAmer não está instalado no host remoto. Instale-o lá (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ou defina o caminho do OpenAmer.',
      sshErrPlatform:
        'Plataforma remota não suportada. O modo SSH do OpenAmer Desktop suporta hosts remotos Linux, macOS e Windows.',
      sshErrTimeout: 'A conexão SSH expirou. O host pode estar inacessível ou suspenso.',
      sshErrUpdateRequired: 'Atualize o OpenAmer no host remoto antes de conectar com o SSH do Desktop.',
      sshErrUnknown: 'Falha na conexão SSH.'
    },
    keys: {
      loading: 'Carregando chaves de API e credenciais...',
      failedLoad: 'Falha ao carregar as chaves de API',
      empty: 'Nada configurado nesta categoria ainda.'
    },
    mcp: {
      loading: 'Carregando servidores MCP...',
      failedLoad: 'Falha ao carregar a configuração MCP',
      nameRequiredTitle: 'Nome obrigatório',
      nameRequiredMessage: 'Dê uma chave de configuração a este servidor MCP.',
      objectRequired: 'A configuração do servidor deve ser um objeto JSON',
      invalidJson: 'JSON MCP inválido',
      saveFailed: 'Falha ao salvar',
      removeFailed: 'Falha ao remover',
      gatewayUnavailableTitle: 'Gateway indisponível',
      gatewayUnavailableMessage: 'Reconecte o gateway antes de recarregar o MCP.',
      reloadedTitle: 'Ferramentas MCP recarregadas',
      reloadedMessage: 'Novos esquemas de ferramentas valem para novos turnos.',
      reloadFailed: 'Falha ao recarregar o MCP',
      savedTitle: 'Servidor MCP salvo',
      savedMessage: name => `${name} aplica-se após recarregar o MCP.`,
      newServer: 'Novo servidor',
      reload: 'Recarregar MCP',
      reloading: 'Recarregando...',
      emptyTitle: 'Nenhum servidor MCP',
      emptyDesc: 'Adicione um servidor stdio ou HTTP para expor ferramentas MCP.',
      disabled: 'desativado',
      editServer: 'Editar servidor',
      name: 'Nome',
      serverJson: 'Servidor JSON',
      remove: 'Remover',
      saveServer: 'Salvar servidor',
      test: 'Testar conexão',
      testing: 'Testando...',
      testOk: count => `Conectado — ${count} ${count === 1 ? 'ferramenta' : 'ferramentas'} disponível`,
      testFailed: 'Falha na conexão',
      enableServer: name => `Ativar ${name}`,
      disableServer: name => `Desativar ${name}`,
      serverEnabled: name => `${name} ativado — aplica-se a novas sessões.`,
      serverDisabled: name => `${name} desativado — aplica-se a novas sessões.`,
      toggleFailed: name => `Falha ao alternar ${name}`,
      tabServers: 'Servidores',
      tabCatalog: 'Catálogo',
      catalogLoading: 'Carregando catálogo MCP...',
      catalogLoadFailed: 'Falha ao carregar catálogo MCP',
      catalogEmpty: 'Nenhuma entrada de catálogo disponível.',
      catalogInstalled: 'Instalado',
      catalogEnabled: 'Ativado',
      catalogNeedsInstall: 'Requer compilação',
      catalogInstall: 'Instalar',
      catalogInstalling: 'Instalando...',
      catalogInstallStarted: name => `Instalando ${name}... será aplicado a novas sessões ao concluir.`,
      catalogInstallFailed: name => `Falha ao instalar ${name}`,
      catalogEnvPrompt: name => `${name} exige credenciais`,
      catalogEnvRequired: 'Preencha os valores obrigatórios antes de instalar.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ativado`,
      statusConnecting: 'Conectando…',
      statusNeedsAuth: 'Requer autenticação',
      statusError: 'Erro',
      statusOff: 'Desativado',
      allServers: 'Todos os servidores',
      authenticatedTitle: 'Autenticado',
      authenticatedMessage: (server, count) => `${server}: ${count} ferramentas`,
      waitingForBrowser: 'Aguardando o navegador…',
      authenticate: 'Autenticar',
      unsavedConnect: 'Não salvo — salve mcp.json para conectar.',
      enableTool: tool => `Ativar ${tool}`,
      disableTool: tool => `Desativar ${tool}`,
      noOutput: 'Nenhuma saída ainda.'
    },
    model: {
      loading: 'Carregando configuração do modelo...',
      appliesDesc:
        'Aplica-se a novas sessões. Use o seletor de modelo no compositor para trocar rapidamente o chat ativo.',
      provider: 'Provedor',
      model: 'Modelo',
      applying: 'Aplicando...',
      defaultsLabel: 'Padrões',
      reasoning: 'Raciocínio',
      reasoningOff: 'Desativado',
      defaultsFailed: 'Falha ao salvar os padrões de modelo',
      auxiliaryTitle: 'Modelos auxiliares',
      resetAllToMain: 'Redefinir tudo para o principal',
      auxiliaryDesc:
        'Tarefas auxiliares usam o modelo principal por padrão. Atribua um modelo dedicado a qualquer tarefa para substituir.',
      setToMain: 'Definir como principal',
      change: 'Alterar',
      autoUseMain: 'auto · usar modelo principal',
      providerDefault: '(padrão do provedor)',
      fallbackAdd: 'Adicionar alternativa',
      fallbackEmpty: 'Sem modelos alternativos — o modelo padrão é usado, a menos que falhe.',
      notInCatalog: 'não está na lista de modelos deste provedor — as chamadas podem recorrer a um backup.',
      tasks: {
        vision: {
          label: 'Visão',
          hint: 'Análise de imagem'
        },
        web_extract: {
          label: 'Extração da web',
          hint: 'Resumo de página'
        },
        compression: {
          label: 'Compactação',
          hint: 'Compactação de contexto'
        },
        skills_hub: {
          label: 'Central de habilidades',
          hint: 'Busca de habilidades'
        },
        approval: {
          label: 'Aprovação',
          hint: 'Aprovação automática inteligente'
        },
        mcp: {
          label: 'MCP',
          hint: 'Roteamento de ferramentas MCP'
        },
        title_generation: {
          label: 'Geração de títulos',
          hint: 'Títulos de sessão'
        },
        curator: {
          label: 'Curador',
          hint: 'Revisão de uso de habilidades'
        }
      },
      moaDesc:
        'Configure predefinições nomeadas que aparecem como modelos no provedor Mixture of Agents. O agregador é o modelo em ação — ele executa cada etapa do loop de ferramentas e a maior parte do custo da execução é faturada no seu provedor.',
      staleAux: (count, names, provider) =>
        `${count} tarefa auxiliar${count === 1 ? '' : 's'} (${names}) ainda é executada em ${provider}, não no seu modelo principal.`,
      otherProviders: 'outros provedores',
      setDefault: 'Definir como padrão',
      addPreset: 'Adicionar predefinição',
      addReference: 'Adicionar modelo de referência',
      aggregator: 'Agregador'
    },
    providers: {
      connectAccount: 'Conectar uma conta',
      haveApiKey: 'Prefere usar uma chave de API?',
      intro:
        'Entre com uma assinatura — sem chave de API para copiar. O OpenAmer faz o login no navegador por você, aqui mesmo no app.',
      connected: 'Conectado',
      collapse: 'Recolher',
      connectAnother: 'Conectar outro provedor',
      otherProviders: 'Outros provedores',
      disconnect: 'Desconectar',
      disconnectInTerminal: 'Desconectar (executa o comando de remoção no terminal)',
      removeConfirm: provider => `Remover ${provider}?`,
      removeExternalGeneric: provider => `${provider} é gerenciado pela própria CLI — remova-o por lá.`,
      removeKeyManaged: provider => `${provider} é configurado por uma chave de API. Remova-o em Chaves de API.`,
      removeTerminalConfirm: (provider, command) =>
        `Desconectar ${provider}? Isso executa "${command}" no terminal para limpar a credencial.`,
      removeTerminalRunning: provider => `Executando a desconexão de ${provider} no terminal…`,
      removedTitle: 'Conta removida',
      removedMessage: provider => `${provider} foi removido.`,
      failedRemove: provider => `Não foi possível remover ${provider}`,
      noProviderKeys: 'Nenhuma chave de API de provedor disponível.',
      searchKeys: 'Pesquisar provedores…',
      noKeysMatch: 'Nenhum provedor corresponde à sua pesquisa.',
      localEndpoint: {
        title: 'Endpoint local / personalizado',
        description:
          'Aponte o OpenAmer para qualquer endpoint compatível com OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Carregando provedores...'
    },
    sessions: {
      loading: 'Carregando sessões arquivadas…',
      archivedTitle: 'Sessões arquivadas',
      archivedIntro:
        'Conversas arquivadas ficam ocultas na barra lateral, mas mantêm todas as mensagens. Ctrl/⌘-clique em uma conversa na barra lateral para arquivá-la.',
      emptyArchivedTitle: 'Nada arquivado',
      emptyArchivedDesc: 'Arquive um chat para ocultá-lo aqui.',
      unarchive: 'Desarquivar',
      deletePermanently: 'Excluir permanentemente',
      messages: count => `${count} ${count === 1 ? 'mensagem' : 'mensagens'}`,
      restored: 'Restaurado',
      deleteConfirm: title => `Excluir permanentemente "${title}"? Isso não pode ser desfeito.`,
      autoArchiveTitle: 'Arquivar automaticamente chats inativos',
      autoArchiveDesc:
        'Arquive automaticamente chats sem atividade recente. Chats fixados nunca são arquivados e nada é excluído — chats arquivados apenas aparecem aqui.',
      autoArchiveDaysLabel: 'Arquivar após',
      autoArchiveDaysUnit: 'dias de inatividade',
      autoArchiveFailed: 'Não foi possível atualizar o arquivamento automático',
      defaultDirTitle: 'Diretório padrão do projeto',
      defaultDirDesc:
        'Novas sessões começam nesta pasta, a menos que você escolha outra. Deixe sem definir para usar seu diretório pessoal.',
      defaultDirUpdated: 'Diretório padrão do projeto atualizado — inicie um novo chat (Ctrl/⌘+N) para aplicar',
      defaultsTo: label => `O padrão é ${label}.`,
      change: 'Alterar',
      choose: 'Escolher',
      clear: 'Limpar',
      notSet: 'Não definido',
      failedLoad: 'Não foi possível carregar as sessões arquivadas',
      unarchiveFailed: 'Falha ao desarquivar',
      deleteFailed: 'Falha ao excluir',
      updateDirFailed: 'Não foi possível atualizar o diretório padrão',
      clearDirFailed: 'Não foi possível limpar o diretório padrão'
    },
    toolsets: {
      loadingConfig: 'Carregando configuração',
      savedTitle: 'Credencial salva',
      savedMessage: key => `${key} atualizado.`,
      removedTitle: 'Credencial removida',
      removedMessage: key => `${key} removido.`,
      failedSave: key => `Falha ao salvar ${key}`,
      failedRemove: key => `Falha ao remover ${key}`,
      failedReveal: key => `Falha ao revelar ${key}`,
      removeConfirm: key => `Remover ${key} do .env?`,
      set: 'Definido',
      notSet: 'Não definido',
      selectedTitle: 'Provedor selecionado',
      selectedMessage: provider => `${provider} agora está ativo.`,
      failedSelect: provider => `Falha ao selecionar ${provider}`,
      failedLoad: 'Falha ao carregar a configuração da ferramenta',
      noProviderOptions:
        'Este conjunto de ferramentas não tem opções de provedor — ative-o e funciona com sua configuração atual.',
      noProviders: 'Nenhum provedor está disponível para este conjunto de ferramentas agora.',
      ready: 'Pronto',
      needsSignIn: 'Requer login',
      needsSetup: 'Requer configuração',
      openamerIncluded: 'Incluído com uma assinatura OpenAmer — entre no OpenAmer Portal para ativar.',
      openamerAuthNeededTitle: 'Entre no OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} foi salvo, mas não será ativado até você entrar no OpenAmer Portal.`,
      openamerAuthSignIn: 'Entrar',
      openamerAuthDoneTitle: 'OpenAmer Portal conectado',
      openamerAuthDoneMessage: 'Os backends da sua assinatura agora estão ativos.',
      openamerAuthFailed: 'O login no OpenAmer Portal não foi concluído',
      noApiKeyRequired: 'Nenhuma chave de API necessária.',
      postSetupHint: step =>
        `Este backend precisa de uma instalação única (${step}). Executa nesta máquina — pode levar alguns minutos.`,
      postSetupInstalledHint: 'Instalado. Execute a configuração novamente apenas se algo estiver com problema.',
      postSetupRun: 'Executar configuração',
      postSetupRerun: 'Executar configuração novamente',
      postSetupInstalled: 'Instalado',
      postSetupRunning: 'Instalando…',
      postSetupStarting: 'Iniciando…',
      postSetupCompleteTitle: 'Configuração concluída',
      postSetupCompleteMessage: step => `${step} instalado.`,
      postSetupErrorTitle: 'Configuração concluída com erros',
      postSetupErrorMessage: step => `Verifique o log do ${step}.`,
      postSetupFailed: step => `Falha ao executar a configuração do ${step}`,
      webSearchActive: backend => `Busca: ${backend}`,
      webExtractActive: backend => `Extração: ${backend}`,
      webCapabilityUnset: 'não definido',
      webUseForSearch: 'Usar para busca',
      webUseForExtract: 'Usar para extração',
      webUsedForSearch: 'Backend de busca',
      webUsedForExtract: 'Backend de extração',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} agora lida com ${capability} na web.`,
      failedSelectCapability: provider => `Falha ao definir ${provider}`,
      loadingModels: 'Carregando catálogo de modelos...',
      modelSectionTitle: 'Modelo',
      modelCount: count => `${count} ${count === 1 ? 'modelo' : 'modelos'}`,
      modelInUse: 'Em uso',
      modelDefault: 'padrão',
      modelInactiveHint: 'Selecione este backend primeiro para alterar o modelo.',
      modelSelectedTitle: 'Modelo selecionado',
      modelSelectedMessage: model => `${model} aplica-se a novas sessões.`,
      failedSelectModel: model => `Falha ao selecionar ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend de execução',
        loading: 'Verificando backends de execução…',
        failedLoad: 'Não foi possível carregar os backends do terminal',
        ready: 'Pronto',
        needsSetup: 'Requer configuração',
        unavailable: 'Indisponível',
        inUse: 'Em uso',
        selectedTitle: 'Backend selecionado',
        selectedMessage: backend =>
          `Os comandos do terminal agora são executados via ${backend}. Aplica-se a novas sessões.`,
        failedSelect: backend => `Falha ao selecionar ${backend}`,
        needsSetupHint:
          'Você pode selecionar este backend agora — os comandos falharão até que a configuração seja concluída.'
      }
    },
    customEndpoints: {
      title: 'Endpoints personalizados',
      delete: 'Excluir endpoint',
      emptyTitle: 'Nenhum endpoint personalizado',
      emptyDesc: 'Adicione um endpoint compatível com OpenAI abaixo.',
      providerId: 'ID do provedor',
      endpointUrl: 'URL do endpoint',
      defaultModel: 'Modelo padrão',
      apiKey: 'Chave de API',
      useForNewChats: 'Usar para novos chats',
      discover: 'Descobrir modelos',
      newEndpoint: 'Novo endpoint'
    },
    computerUse: {
      checking: 'Verificando o status do Uso do Computador…',
      installHint: 'Instale o backend cua-driver abaixo para controlar esta máquina.',
      screenRecording: 'Gravação de Tela',
      driverHealth: 'Integridade do driver',
      ready: 'O Uso do Computador está pronto. Peça ao agente para capturar um app e clicar por aí.'
    },
    uninstall: {
      dangerZone: 'Zona de perigo',
      confirm: 'Confirmar desinstalação',
      action: 'Desinstalar o OpenAmer',
      guiTitle: 'Desinstalar apenas a GUI do Chat',
      guiDesc: 'Remova este app para desktop. O agente OpenAmer, sua configuração e seus chats permanecem.',
      guiConsequence: 'a GUI do Chat para desktop (este app e os dados dele)',
      liteTitle: 'Desinstalar GUI + agente, manter meus dados',
      liteDesc:
        'Remova o app e o agente OpenAmer, mas mantenha configuração, chats e segredos para uma reinstalação futura.',
      liteConsequence: 'a GUI do Chat e o agente OpenAmer (configuração, chats e segredos são mantidos)',
      fullTitle: 'Desinstalar tudo',
      fullDesc:
        'Remova o app, o agente e todos os dados do usuário - configuração, chats, tarefas agendadas, segredos, logs.',
      fullConsequence: 'TUDO - a GUI do Chat, o agente OpenAmer e toda a sua configuração, chats, segredos e logs'
    },
    billingUi: {
      threshold: 'Limite',
      thresholdAria: 'Limite de recarga automática',
      reloadTo: 'Recarregar até',
      reloadToAria: 'Quantidade de recarga automática até',
      turnOffQuestion: 'Desativar recarga automática?',
      turnOff: 'Desativar',
      disable: 'Desativar',
      openVerification: 'Abrir página de verificação',
      dismiss: 'Dispensar',
      waiting: 'Aguardando link de verificação…',
      verifyToContinue: 'Verifique para continuar',
      openPortal: 'Abrir portal',
      currentPlan: 'Plano atual',
      scheduled: 'Agendado',
      downgrade: 'Rebaixar',
      backToBilling: 'Voltar para cobrança',
      plans: 'Planos',
      noPlans: 'Nenhum plano disponível para mudar agora.',
      tryAgain: 'Tentar novamente'
    },
    memoryProvider: {
      loadFailed: error => `Falha ao carregar as configurações do provedor de memória: ${error}`,
      retry: 'Tentar novamente',
      loading: 'Carregando configurações do provedor de memória...',
      settingsTitle: label => `Configurações de ${label}`,
      pillSet: label => `${label} definido`,
      pillUnset: label => `${label} não definido`,
      fullConfig: 'Configuração completa…'
    }
  },
  skills: {
    tabSkills: 'Habilidades',
    tabToolsets: 'Ferramentas',
    tabMcp: 'MCP',
    tabHub: 'Explorar Hub',
    all: 'Todos',
    searchSkills: 'Pesquisar habilidades...',
    searchToolsets: 'Pesquisar ferramentas...',
    refresh: 'Atualizar habilidades',
    refreshing: 'Atualizando habilidades',
    loading: 'Carregando capacidades...',
    noSkillsTitle: 'Nenhuma habilidade encontrada',
    noSkillsDesc: 'Tente uma busca mais ampla ou outra categoria.',
    noToolsetsTitle: 'Nenhum conjunto de ferramentas encontrado',
    noToolsetsDesc: 'Tente uma consulta de busca mais ampla.',
    noDescription: 'Sem descrição.',
    configured: 'Configurado',
    needsKeys: 'Requer chaves',
    visionModelHint:
      'A Visão usa a configuração do seu modelo auxiliar — o modelo compatível com imagens é escolhido lá, não por provedor aqui.',
    visionModelLink: 'Escolha o modelo de visão em Configurações → Modelos',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} conjuntos de ferramentas ativados`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Alternar ${label} conjunto de ferramentas`,
    skillsLoadFailed: 'Falha ao carregar habilidades',
    toolsetsRefreshFailed: 'Falha ao atualizar conjuntos de ferramentas',
    skillEnabled: 'Habilidade ativada',
    skillDisabled: 'Habilidade desativada',
    toolsetEnabled: 'Conjunto de ferramentas ativado',
    toolsetDisabled: 'Conjunto de ferramentas desativado',
    appliesToNewSessions: name => `${name} aplica-se a novas sessões.`,
    failedToUpdate: name => `Falha ao atualizar ${name}`,
    sortMostUsed: 'Mais usados',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Mais usados',
    sortLeastUsedAsc: '↑ Menos usados',
    enableAll: 'Ativar todos',
    disableAll: 'Desativar todos',
    disableUnused: 'Desativar não usados',
    bulkUpdated: count => `Atualizado ${count} ${count === 1 ? 'item' : 'itens'} para novas sessões.`,
    bulkNoChange: 'Nada a alterar.',
    usageCount: count => `usados ${count}×`,
    provenance: {
      agent: 'Aprendido',
      bundled: 'Integrado',
      hub: 'Central'
    },
    emptyNoneFound: noun => `Nenhum ${noun} encontrado`,
    emptyNothingMatches: query => `Nada corresponde a “${query}”.`,
    emptyNoneAvailable: noun => `Nenhum ${noun} disponível ainda.`,
    changesApplyNewSessions: 'As alterações aplicam-se a novas sessões.',
    skillUpdated: 'Habilidade atualizada',
    edit: 'Editar',
    archive: 'Arquivar',
    skillArchivedTitle: 'Habilidade arquivada',
    skillArchivedMessage: 'Restaurável via openamer curator restore.',
    hub: {
      searchPlaceholder: 'Pesquisar no hub de habilidades',
      search: 'Pesquisar',
      searching: 'Pesquisando...',
      connectingHubs: 'Conectando aos hubs de habilidades...',
      connectedHubs: 'Hubs conectados:',
      featured: 'Habilidades em destaque',
      landingHint:
        'Pesquise no hub para navegar por habilidades instaláveis do índice oficial, do GitHub e de fontes da comunidade.',
      noResults: 'Nenhuma habilidade correspondente encontrada no hub.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'resultado' : 'resultados'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tempo esgotado: ${sources}`,
      installed: 'Instalada',
      install: 'Instalar',
      installing: 'Instalando...',
      uninstall: 'Desinstalar',
      uninstalling: 'Desinstalando...',
      updateAll: 'Atualizar instaladas',
      updating: 'Atualizando...',
      preview: 'Pré-visualização',
      scan: 'Verificar',
      scanning: 'Verificando...',
      close: 'Fechar',
      files: 'Arquivos',
      noReadme: 'Esta habilidade não tem pré-visualização do SKILL.md.',
      trust: {
        builtin: 'integrado',
        trusted: 'confiável',
        community: 'comunidade'
      },
      verdictSafe: 'Seguro',
      verdictCaution: 'Atenção',
      verdictDangerous: 'Perigoso',
      policyAllow: 'Instalação permitida',
      policyAsk: 'Revisar antes de instalar',
      policyBlock: 'Instalação bloqueada por política',
      findings: count => `${count} ${count === 1 ? 'achado' : 'achados'}`,
      noFindings: 'Nenhum problema de segurança encontrado.',
      installStarted: name => `Instalando ${name}...`,
      uninstallStarted: name => `Desinstalando ${name}...`,
      updateStarted: 'Atualizando habilidades instaladas...',
      actionFailed: 'Falha na ação da habilidade',
      actionLog: 'Registro de ações',
      loadFailed: 'Falha ao carregar a central de habilidades',
      previewFailed: 'Falha na pré-visualização da habilidade',
      scanFailed: 'Falha na verificação de segurança',
      searchFailed: 'Falha na pesquisa da central'
    },
    tabPlugins: 'Plug-ins',
    searchPlugins: 'Pesquisar plugins...',
    pluginsCount: n => `${n} extensões`,
    pluginsEmptyTitle: 'Nenhum plugin encontrado',
    pluginsEmptyDesc:
      'Instale um a partir de um repositório Git acima — os plugins do agente permanecem inertes até serem ativados.',
    pluginsNoMatch: 'Nenhum plugin corresponde a esta pesquisa',
    pluginsLoadFailed: 'Não foi possível carregar os plugins',
    pluginsInstall: 'Instalar',
    pluginsInstallOk: name => `Plugin "${name}" instalado`,
    pluginsInstallFailed: 'Falha na instalação',
    pluginsInstallPlaceholder: 'dono/repo ou https://github.com/dono/repo',
    pluginsRescan: 'Reanalisar',
    pluginsRescanFailed: 'Falha na reanálise',
    pluginsStatusDisabled: 'desativado',
    pluginsStatusEnabled: 'ativado',
    pluginsSearchFailed: 'Falha na pesquisa do GitHub',
    pluginsDiscoverAction: query => `Pesquisar no GitHub por "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repositórios ${n} com a tag openamer-plugin para "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nada no GitHub para "${query}" — a pesquisa encontra apenas repositórios com o tópico openamer-plugin, e a pesquisa não autenticada do GitHub tem limite de taxa. Instale um dono/repo exato acima.`,
    pluginsStatusInactive: 'inativo',
    pluginsToggleFailed: 'Não foi possível alterar o estado do plugin'
  },
  starmap: {
    title: 'Grafo de memória',
    subtitle: (nodes, clusters) => `${nodes} habilidades em ${clusters} categorias`,
    close: 'Fechar grafo de memória',
    refresh: 'Atualizar',
    memory: 'Memória',
    filterAll: 'Tudo',
    filterUsed: 'Usado',
    filterLearned: 'Aprendido',
    viewGraph: 'Grafo',
    loadFailed: 'Não foi possível carregar o grafo de memória',
    loading: 'Carregando…',
    emptyTitle: 'Nada aprendido ainda',
    emptyDesc: 'Conforme o OpenAmer cria habilidades e memórias para o seu trabalho, elas aparecem aqui.',
    share: 'Compartilhar mapa',
    shareHint:
      'Copie o código para compartilhar este mapa ou cole um para carregar. Ele inclui apenas o layout, não sua memória ou o texto de habilidade.',
    shareTitle: 'Importar / exportar mapa',
    sharePlaceholder: 'Cole um código de mapa…',
    copy: 'Copiar código do mapa',
    copied: 'Copiado!',
    importMap: 'Importar um mapa',
    importBtn: 'Carregar',
    importEmpty: 'Cole um código de mapa para carregá-lo.',
    importSuccess: nodes => `Carregou um mapa com ${nodes} ${nodes === 1 ? 'nó' : 'nós'}.`,
    importedBadge: 'mapa importado',
    resetToMine: 'Voltar ao meu mapa'
  },
  agents: {
    close: 'Fechar agentes',
    title: 'Árvore de geração',
    subtitle: 'Atividade ao vivo dos subagentes no turno atual.',
    emptyTitle: 'Nenhum subagente ao vivo',
    emptyDesc: 'Quando um turno delega trabalho, os agentes filhos transmitem o progresso aqui.',
    running: 'Em execução',
    failed: 'Falhou',
    done: 'Concluído',
    streaming: 'Transmissão',
    files: 'Arquivos',
    moreFiles: count => `+${count} mais arquivos`,
    delegation: index => `Delegação ${index}`,
    workers: count => `${count} trabalhadores`,
    workersActive: count => `${count} ativos`,
    agentsCount: count => `${count} ${count === 1 ? 'agente' : 'agentes'}`,
    activeCount: count => `${count} ativos`,
    failedCount: count => `${count} com falha`,
    toolsCount: count => `${count} ferramentas`,
    filesCount: count => `${count} arquivos`,
    updatedAgo: age => `atualizado ${age}`,
    ageNow: 'agora',
    ageSeconds: seconds => `há ${seconds}s`,
    ageMinutes: minutes => `há ${minutes}m`,
    ageHours: hours => `há ${hours}h`,
    ageDays: days => `há ${days}d`,
    durationSeconds: seconds => `${seconds}s`,
    durationMinutes: (minutes, seconds) => `${minutes}m ${seconds}s`,
    tokens: value => `${value} tokens`
  },
  commandCenter: {
    close: 'Fechar central de comando',
    paletteTitle: 'Paleta de comandos',
    back: 'Voltar',
    searchPlaceholder: 'Pesquisar sessões, visualizações e ações',
    goTo: 'Ir para',
    goToSession: 'Ir para sessão',
    branches: 'Ramificações',
    commands: 'Comandos',
    startInBranch: branch => `Nova conversa em ${branch}`,
    commandCenter: 'Central de comandos',
    appearance: 'Aparência',
    settings: 'Configurações',
    changeTheme: 'Alterar tema',
    changeColorMode: 'Alterar modo de cor…',
    pets: {
      title: 'Mascotes',
      placeholder: 'Pesquisar mascotes…',
      loading: 'Carregando a galeria petdex…',
      error: 'Não foi possível acessar a galeria petdex.',
      staleBackend: 'Reinicie o OpenAmer para usar mascotes — o backend é anterior a este recurso.',
      empty: 'Nenhum mascote correspondente.',
      turnOff: 'Desativar',
      turnOn: 'Ativar',
      installed: 'Instalado',
      generatedTag: 'Gerado',
      adoptFailed: 'Não foi possível adotar esse pet.',
      toggleFailed: 'Não foi possível alternar o pet.',
      noneAvailable: 'Nenhum pet disponível — escolha um abaixo para instalar.'
    },
    generatePet: {
      title: 'Gerar um pet',
      placeholder: 'Descreva um pet para gerar…',
      promptHint: 'Digite uma descrição e pressione Enter para rascunhar quatro visuais.',
      readyHint: 'Pressione Enter para rascunhar quatro visuais a partir da sua descrição.',
      generate: 'Gerar',
      generating: 'Gerando…',
      retry: 'Tentar novamente',
      hatch: 'Eclodir',
      spawning: 'Surgindo…',
      hatching: 'Seu pet está eclodindo…',
      hatchingSub: 'Dando vida a ele…',
      hatched: 'Ele eclodiu!',
      hatchRow: (_state, done, total) => `Esboçando quadro ${done} de ${total}…`,
      hatchComposing: 'Montando tudo…',
      hatchSaving: 'Quase lá…',
      namePlaceholder: 'Dê um nome ao seu pet',
      staleBackend: 'Atualize o OpenAmer para gerar pets.',
      backgroundHint: 'Você pode fechar isto — o OpenAmer avisará quando terminar.',
      slowProviderHint: 'Isso pode levar vários minutos',
      remix: 'Remixar',
      remixConfirmTitle: 'Remixar este visual?',
      remixConfirmBody:
        'Isso gera um novo conjunto de rascunhos usando este como ponto de partida. Pode levar vários minutos.',
      genericError: 'Falha na geração — tente novamente ou escolha uma sugestão.',
      referenceImageTooLarge: 'A imagem de referência é grande demais. Use uma com menos de 16 MB.',
      referenceImageInvalid: 'Não foi possível ler essa imagem de referência. Tente um PNG, JPG, WebP ou GIF.',
      adopt: 'Adotar',
      startOver: 'Recomeçar'
    },
    installTheme: {
      title: 'Instalar tema…',
      pageTitle: 'Instalar tema',
      placeholder: 'Pesquisar no Marketplace do VS Code...',
      loading: 'Pesquisando no Marketplace...',
      error: 'Não foi possível acessar o Marketplace.',
      empty: 'Nenhum tema correspondente.',
      install: 'Instalar',
      installing: 'Instalando...',
      installed: 'Instalado',
      installs: count => `${count} instalações`
    },
    settingsFields: 'Campos de configurações',
    mcpServers: 'Servidores MCP',
    archivedChats: 'Conversas arquivadas',
    sections: {
      maintenance: 'Manutenção',
      sessions: 'Sessões',
      system: 'Sistema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Diagnósticos, backups, curador e dados de memória',
      sessions: 'Pesquisar e gerenciar sessões',
      system: 'Status, logs e ações do sistema',
      usage: 'Token, custo e atividade de habilidades ao longo do tempo'
    },
    nav: {
      newChat: {
        title: 'Nova sessão',
        detail: 'Iniciar uma nova sessão'
      },
      settings: {
        title: 'Configurações',
        detail: 'Configurar o OpenAmer desktop'
      },
      skills: {
        title: 'Capacidades',
        detail: 'Habilidades, ferramentas e servidores MCP'
      },
      messaging: {
        title: 'Mensagens',
        detail: 'Configure Telegram, Slack, Discord e mais'
      },
      artifacts: {
        title: 'Artefatos',
        detail: 'Navegue pelos resultados gerados'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Painel de sessões',
        detail: 'Pesquise, fixe e gerencie sessões'
      },
      system: {
        title: 'Painel do sistema',
        detail: 'Status do gateway, logs, reiniciar/atualizar'
      },
      usage: {
        title: 'Painel de uso',
        detail: 'Atividade de tokens, custos e habilidades'
      }
    },
    providerNavigate: 'Navegar',
    providerSessions: 'Sessões',
    refresh: 'Atualizar',
    refreshing: 'Atualizando...',
    noResults: 'Nenhum resultado encontrado.',
    pinSession: 'Fixar sessão',
    unpinSession: 'Desafixar sessão',
    exportSession: 'Exportar sessão',
    deleteSession: 'Excluir sessão',
    noSessions: 'Nenhuma sessão ainda.',
    gatewayRunning: 'Gateway de mensagens em execução',
    gatewayStopped: 'Gateway de mensagens parado',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessões ativas ${count}`,
    restartGateway: 'Reiniciar gateway',
    gatewayRestartFailed: 'Falha ao reiniciar o gateway.',
    updateOpenAmer: 'Atualizar OpenAmer',
    actionRunning: 'em execução',
    actionDone: 'concluído',
    actionFailed: 'falhou',
    actionStartedWaiting: 'Ação iniciada, aguardando status...',
    loadingStatus: 'Carregando status...',
    recentLogs: 'Logs recentes',
    noLogs: 'Nenhum log carregado ainda.',
    days: count => `${count}d`,
    statSessions: 'Sessões',
    statApiCalls: 'Chamadas de API',
    statTokens: 'Tokens entrada/saída',
    statCost: 'Custo est.',
    actualCost: cost => `real ${cost}`,
    loadingUsage: 'Carregando uso...',
    noUsage: period => `Sem uso nos últimos ${period} dias.`,
    retry: 'Tentar novamente',
    dailyTokens: 'Tokens diários',
    input: 'entrada',
    output: 'saída',
    noDailyActivity: 'Sem atividade diária.',
    topModels: 'Principais modelos',
    noModelUsage: 'Ainda sem uso de modelos.',
    topSkills: 'Principais habilidades',
    noSkillActivity: 'Ainda sem atividade de habilidades.',
    actions: count => `${count} ações`,
    logFile: 'Arquivo de log',
    logLevel: 'Nível',
    logSearchPlaceholder: 'Filtrar linhas do log...',
    maintenance: {
      runOps: 'Diagnósticos',
      doctor: 'Executar verificação',
      doctorDesc: 'Verificar instalação, configuração e provedores',
      securityAudit: 'Auditoria de segurança',
      securityAuditDesc: 'Examinar configuração e habilidades para ajustes de risco',
      backup: 'Criar backup',
      backupDesc: 'Compactar configuração, memórias, habilidades e sessões',
      debugShare: 'Compartilhamento de depuração',
      debugShareDesc:
        'Envie um relatório com dados ocultos + logs e receba links compartilháveis (excluído automaticamente em 6h)',
      debugShareRunning: 'Enviando relatório de depuração...',
      debugShareLinks: 'Links de compartilhamento',
      debugShareFailed: 'Falha no compartilhamento de depuração',
      copyLink: 'Copiar link',
      linkCopied: 'Link copiado',
      curator: 'Curador de habilidades',
      curatorDesc: 'Revisão em segundo plano que arquiva habilidades obsoletas criadas pelo agente',
      curatorPaused: 'Pausado',
      curatorActive: 'Ativo',
      curatorDisabled: 'Desativado',
      curatorLastRun: when => `Última execução ${when}`,
      curatorNeverRan: 'Nunca executado',
      pause: 'Pausar',
      resume: 'Retomar',
      runNow: 'Executar agora',
      memoryData: 'Dados de memória',
      memoryDataDesc: 'Arquivos de memória integrados injetados em cada sessão',
      memoryProvider: name => `Provedor ativo: ${name}`,
      builtinMemory: 'integrado',
      memoryFile: 'Memória do agente (MEMORY.md)',
      userFile: 'Perfil do usuário (USER.md)',
      bytes: size => size,
      empty: 'vazio',
      resetMemory: 'Redefinir memória',
      resetUser: 'Redefinir perfil',
      resetAll: 'Redefinir ambos',
      resetConfirm: target => `Excluir ${target}? Isso não pode ser desfeito.`,
      resetDone: files => `${files} excluído.`,
      resetFailed: 'Falha ao redefinir memória',
      actionStarted: name => `${name} iniciado — acompanhando log...`,
      actionFailed: name => `Falha ao iniciar ${name}`,
      running: 'Executando...',
      viewLog: 'Log de ações'
    }
  },
  messaging: {
    search: 'Pesquisar mensagens...',
    loading: 'Carregando plataformas de mensagens...',
    loadFailed: 'Falha ao carregar plataformas de mensagens',
    states: {
      connected: 'Conectado',
      connecting: 'Conectando',
      disabled: 'Desativado',
      fatal: 'Erro',
      gateway_stopped: 'Gateway de mensagens parado',
      not_configured: 'Configuração necessária',
      pending_restart: 'Reinício necessário',
      retrying: 'A tentar novamente',
      startup_failed: 'Falha ao iniciar'
    },
    unknown: 'Desconhecido',
    hintPendingRestart: 'Reinicie o gateway na barra de estado para aplicar esta alteração.',
    hintGatewayStopped: 'Inicie o gateway na barra de estado para estabelecer ligação.',
    credentialsSet: 'Credenciais definidas',
    needsSetup: 'Configuração necessária',
    gatewayStopped: 'Gateway de mensagens parado',
    getCredentials: 'Obtenha as suas credenciais',
    openSetupGuide: 'Abrir guia de configuração',
    required: 'Obrigatório',
    recommended: 'Recomendado',
    advanced: count => `Avançado (${count})`,
    noTokenNeeded:
      'Esta plataforma não precisa de um token aqui. Utilize o guia de configuração acima e, em seguida, ative-a abaixo.',
    enabled: 'Ativado',
    disabled: 'Desativado',
    unsavedChanges: 'Alterações não salvas',
    saving: 'Salvando...',
    saveChanges: 'Salvar alterações',
    saved: 'Salvo',
    replaceValue: 'Substituir valor atual',
    openDocs: 'Abrir documentação',
    clearField: key => `Limpar ${key}`,
    enableAria: name => `Ativar ${name}`,
    disableAria: name => `Desativar ${name}`,
    platformEnabled: name => `${name} ativado`,
    platformDisabled: name => `${name} desativado`,
    restartToApply: 'Esta alteração entra em vigor após reiniciar o gateway.',
    setupSaved: name => `Configuração de ${name} salva`,
    restartToReconnect: 'As novas credenciais entram em vigor após reiniciar o gateway.',
    keyCleared: key => `${key} limpo`,
    setupUpdated: name => `A configuração de ${name} foi atualizada.`,
    failedUpdate: name => `Falha ao atualizar ${name}`,
    failedSave: name => `Falha ao salvar ${name}`,
    failedClear: key => `Falha ao limpar ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token do bot',
        help: 'Crie um bot com @BotFather e cole o token que ele fornece.',
        placeholder: 'Cole o token do bot do Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs de usuário do Telegram permitidos',
        help: 'Recomendado. IDs numéricos separados por vírgula do @userinfobot. Sem isso, qualquer pessoa pode enviar DM ao seu bot.'
      },
      TELEGRAM_PROXY: {
        label: 'URL do proxy',
        help: 'Necessário apenas em redes onde o Telegram está bloqueado.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token do bot',
        help: 'Crie um aplicativo no Portal do Desenvolvedor do Discord, adicione um bot e cole o token dele.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs de usuário do Discord permitidos',
        help: 'Recomendado. IDs de usuário do Discord separados por vírgula.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Estilo de resposta',
        help: 'primeiro, todos ou desativado.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários do Discord',
        help: 'Apenas para desenvolvimento. Quando verdadeiro, qualquer pessoa pode enviar DM ao bot sem uma lista de permissões.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID do canal principal',
        help: 'Canal onde o bot envia mensagens proativas (saída do cron, lembretes).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal',
        help: 'Nome de exibição do canal principal nos logs e na saída de status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários do iMessage',
        help: 'Quando verdadeiro, ignore a lista de permissões do BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários do Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Canal principal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Permitir todos os usuários do QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Canal principal do QQ',
        help: 'Canal ou grupo padrão para entrega do cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Nome do canal principal do QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token do bot do Slack',
        help: 'Use o token do bot em OAuth e Permissões após instalar seu app do Slack.',
        placeholder: 'Cole o token do bot do Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token do app do Slack',
        help: 'Use o token de nível de app necessário para o Modo Socket.',
        placeholder: 'Cole o token do app do Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs de usuário do Slack permitidos',
        help: 'Recomendado. IDs de usuário do Slack separados por vírgula.'
      },
      MATTERMOST_URL: {
        label: 'URL do servidor',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token do bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs de usuário permitidos',
        help: 'Recomendado. IDs de usuário do Mattermost separados por vírgula.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL do servidor base',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token de acesso'
      },
      MATRIX_USER_ID: {
        label: 'ID de usuário do bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs de usuário Matrix permitidos',
        help: 'Recomendado. IDs de usuário separados por vírgula no formato @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL da ponte Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL de uma ponte REST signal-cli em execução.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Número de telefone',
        help: 'O número registrado na sua ponte signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Usuários Signal permitidos',
        help: 'Recomendado. Identificadores Signal separados por vírgula.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ativar ponte WhatsApp',
        help: 'Definido automaticamente pelo toggle abaixo. Não altere a menos que saiba que precisa.'
      },
      WHATSAPP_MODE: {
        label: 'Modo de ponte'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Usuários WhatsApp permitidos',
        help: 'Recomendado. Números de telefone ou IDs WhatsApp separados por vírgula.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Pesquisar webhooks...',
    loading: 'Carregando webhooks...',
    loadFailed: 'Falha ao carregar webhooks',
    subscriptions: (count: number) => `Assinaturas (${count})`,
    hint: 'As alterações de assinatura são recarregadas a quente assim que o receptor estiver em execução. Assinaturas desativadas rejeitam eventos recebidos.',
    empty: 'Ainda não há assinaturas de webhook.',
    disabledTitle: 'Receptor de webhooks desativado',
    disabledBody:
      'Os webhooks são uma plataforma de gateway própria. Ative-os aqui para aceitar eventos HTTP de entrada; os canais de chat só são necessários quando uma assinatura entrega para Telegram, Discord, Slack ou outro canal.',
    enable: 'Ativar webhooks',
    enabling: 'Ativando...',
    enabled: (name: string) => `Ativado: "${name}"`,
    disabled: (name: string) => `Desativado: "${name}"`,
    enableRow: 'Ativar',
    disableRow: 'Desativar',
    delete: 'Excluir',
    deleting: 'Excluindo...',
    deleted: 'Webhook excluído',
    deleteTitle: 'Excluir webhook',
    deleteDescPrefix: 'Isto removerá permanentemente ',
    deleteDescSuffix: '. Isto não pode ser desfeito.',
    deleteFailed: (name: string) => `Falha ao excluir "${name}"`,
    toggleFailed: (name: string) => `Falha ao atualizar "${name}"`,
    newSubscription: 'Nova assinatura',
    restarting: 'Reiniciando o gateway...',
    restartNeeded:
      'Os webhooks estão ativados, mas o gateway ainda precisa ser reiniciado antes que o receptor possa ficar online.',
    restartGateway: 'Reiniciar gateway',
    restartingGateway: 'Reiniciando...',
    restartFailed: (detail: string) => `Falha ao reiniciar o gateway${detail}`,
    enabledRestarting: 'Webhooks ativados; reiniciando o gateway...',
    all: '(todos)',
    deliverOnly: 'apenas entregar',
    createdTitle: 'Assinatura criada',
    createdSecretHint: 'Copie o segredo agora — ele só é exibido uma vez.',
    webhookUrl: 'URL do Webhook',
    secretOnce: 'Segredo (exibido uma vez)',
    done: 'Concluído',
    fieldName: 'Nome',
    fieldNamePlaceholder: 'ex.: github-push',
    fieldDescription: 'Descrição',
    fieldDescriptionPlaceholder: 'O que este webhook faz (opcional)',
    fieldEvents: 'Eventos',
    fieldEventsPlaceholder: 'separados por vírgula, deixe vazio para todos',
    fieldSkills: 'Habilidades',
    fieldSkillsPlaceholder: 'nomes de habilidades separados por vírgula (opcional)',
    fieldDeliver: 'Entregar a',
    fieldDeliverOnly: 'Entregar apenas o payload',
    fieldPrompt: 'Instrução',
    fieldPromptPlaceholder: 'Instruções para o agente quando este webhook disparar (opcional)',
    nameRequired: 'Nome obrigatório',
    create: 'Criar',
    creating: 'Criando...',
    created: 'Criado',
    createFailed: (detail: string) => `Falha ao criar: ${detail}`,
    copy: 'Copiar',
    deliverOptions: {
      log: 'Registro',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail',
      github_comment: 'Comentário no GitHub'
    }
  },
  profiles: {
    close: 'Fechar perfis',
    nameHint: 'Letras minúsculas, dígitos, hífens e sublinhados. Deve começar com uma letra ou dígito.',
    title: 'Perfis',
    count: count => `${count} ${count === 1 ? 'perfil' : 'perfis'}`,
    search: 'Pesquisar perfis...',
    loading: 'Carregando perfis...',
    newProfile: 'Novo perfil',
    allProfiles: 'Todos os perfis',
    showAllProfiles: 'Mostrar todos os perfis',
    switchToProfile: name => `Mudar para ${name}`,
    manageProfiles: 'Gerenciar perfis…',
    actionsFor: name => `Ações para ${name}`,
    color: 'Cor…',
    colorFor: name => `Cor para ${name}`,
    setColor: color => `Definir cor ${color}`,
    autoColor: 'Automático',
    noProfiles: 'Nenhum perfil ainda.',
    selectPrompt: 'Selecione um perfil para ver seus detalhes.',
    refresh: 'Atualizar perfis',
    refreshing: 'Atualizando perfis',
    default: 'padrão',
    skills: count => `${count} ${count === 1 ? 'habilidade' : 'habilidades'}`,
    env: 'ambiente',
    defaultBadge: 'Padrão',
    rename: 'Renomear',
    renameMenu: 'Renomear…',
    editSoul: 'Editar SOUL.md…',
    copySetup: 'Copiar configuração',
    copying: 'Copiando...',
    modelLabel: 'Modelo',
    skillsLabel: 'Habilidades',
    notSet: 'Não definido',
    soulDesc: 'As instruções de prompt de sistema e persona incorporadas a este perfil.',
    soulOptional: 'opcional',
    soulPlaceholder: mode => `O prompt de sistema / persona deste perfil.
Deixe em branco para manter o padrão ${mode}.`,
    soulPlaceholderCloned: 'clonado',
    soulPlaceholderEmpty: 'vazio',
    unsavedChanges: 'Alterações não salvas',
    loadingSoul: 'Carregando SOUL.md...',
    emptySoul: 'SOUL.md vazio — comece a escrever a persona...',
    saving: 'Salvando...',
    saveSoul: 'Salvar SOUL.md',
    deleteTitle: 'Excluir perfil?',
    deleteDescPrefix: 'Isto excluirá ',
    deleteDescMid: ' e removerá o seu ',
    deleteDescSuffix: ' diretório. Isto não pode ser desfeito.',
    deleting: 'Excluindo...',
    createDesc: 'Perfis são ambientes OpenAmer independentes: configuração, habilidades e SOUL.md separados.',
    nameLabel: 'Nome',
    cloneFrom: 'Clonar de',
    cloneFromNone: 'Nenhum (em branco)',
    cloneFromDesc: 'Copia configuração, habilidades e SOUL.md do perfil de origem selecionado.',
    cloneFromDefault: 'Clonar do padrão',
    cloneFromDefaultDesc: 'Copia configuração, habilidades e SOUL.md do seu perfil padrão.',
    invalidName: hint => `Nome inválido. ${hint}`,
    nameRequired: 'Nome é obrigatório.',
    creating: 'Criando...',
    createAction: 'Criar perfil',
    renameTitle: 'Renomear perfil',
    renameDescPrefix: 'Renomear atualiza o diretório do perfil e quaisquer scripts wrapper em ',
    renameDescSuffix: '.',
    newNameLabel: 'Novo nome',
    renaming: 'Renomeando...',
    created: 'Perfil criado',
    renamed: 'Perfil renomeado',
    deleted: 'Perfil excluído',
    setupCopied: 'Comando de configuração copiado',
    soulSaved: 'SOUL.md salvo',
    failedLoad: 'Falha ao carregar perfis',
    failedDelete: 'Falha ao excluir perfil',
    failedCopy: 'Falha ao copiar comando de configuração',
    failedLoadSoul: 'Falha ao carregar SOUL.md',
    failedSaveSoul: 'Falha ao salvar SOUL.md',
    failedCreate: 'Falha ao criar perfil',
    failedRename: 'Falha ao renomear perfil'
  },
  cron: {
    close: 'Fechar cron',
    title: 'Tarefas agendadas',
    count: count => `${count} ${count === 1 ? 'tarefa' : 'tarefas'}`,
    search: 'Pesquisar tarefas cron...',
    loading: 'Carregando tarefas cron...',
    states: {
      enabled: 'ativado',
      scheduled: 'agendado',
      running: 'em execução',
      paused: 'pausado',
      disabled: 'desativado',
      error: 'erro',
      completed: 'concluído'
    },
    deliveryLabels: {
      local: 'Este computador',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'E-mail'
    },
    scheduleLabels: {
      daily: 'Diariamente',
      weekdays: 'Dias úteis',
      weekly: 'Semanalmente',
      monthly: 'Mensalmente',
      hourly: 'A cada hora',
      'every-15-minutes': 'A cada 15 minutos',
      custom: 'Personalizado'
    },
    scheduleHints: {
      daily: 'Todos os dias às 9:00',
      weekdays: 'De segunda a sexta às 9:00',
      weekly: 'Todas as segundas às 9:00',
      monthly: 'No primeiro dia de cada mês às 9:00',
      hourly: 'A cada hora cheia',
      'every-15-minutes': 'A cada 15 minutos',
      custom: 'Sintaxe cron ou linguagem natural'
    },
    days: {
      '0': 'Domingo',
      '1': 'Segunda-feira',
      '2': 'Terça-feira',
      '3': 'Quarta-feira',
      '4': 'Quinta-feira',
      '5': 'Sexta-feira',
      '6': 'Sábado',
      '7': 'Domingo'
    },
    dayFallback: value => `dia ${value}`,
    everyDayAt: time => `Todos os dias às ${time}`,
    weekdaysAt: time => `Dias úteis às ${time}`,
    everyDayOfWeekAt: (day, time) => `A cada ${day} às ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensalmente no dia ${dayOfMonth} às ${time}`,
    topOfHour: 'No início de cada hora',
    everyHourAt: minute => `A cada hora em :${minute}`,
    newCron: 'Novo cron',
    emptyDescNew:
      'Agende um prompt para ser executado em uma expressão cron. O OpenAmer vai executá-lo e entregar os resultados no destino que você escolher.',
    emptyDescSearch: 'Tente uma pesquisa mais ampla.',
    emptyTitleNew: 'Ainda não há tarefas agendadas',
    emptyTitleSearch: 'Nenhum resultado',
    last: 'Último:',
    next: 'Próximo:',
    noRuns: 'Ainda não há execuções',
    manage: 'Gerenciar',
    showRuns: 'Mostrar execuções',
    hideRuns: 'Ocultar execuções',
    runHistory: 'Histórico de execuções',
    actionsFor: title => `Ações para ${title}`,
    actionsTitle: 'Ações da tarefa cron',
    resume: 'Retomar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Retomar',
    pauseTitle: 'Pausar',
    triggerNow: 'Disparar agora',
    edit: 'Editar cron',
    deleteTitle: 'Excluir tarefa cron?',
    deleteDescPrefix: 'Isso removerá ',
    deleteDescSuffix: ' permanentemente. Ela deixará de disparar imediatamente.',
    deleting: 'Excluindo...',
    resumed: 'Cron retomado',
    paused: 'Cron pausado',
    triggered: 'Cron disparado',
    deleted: 'Cron excluído',
    created: 'Cron criado',
    updated: 'Cron atualizado',
    failedLoad: 'Falha ao carregar tarefas cron',
    failedUpdate: 'Falha ao atualizar tarefa cron',
    failedTrigger: 'Falha ao disparar tarefa cron',
    failedDelete: 'Falha ao excluir tarefa cron',
    failedSave: 'Falha ao salvar tarefa cron',
    editTitle: 'Editar tarefa cron',
    createTitle: 'Nova tarefa cron',
    editDesc:
      'Atualize o agendamento, a instrução ou o destino de entrega. As alterações serão aplicadas na próxima execução.',
    createDesc:
      'Agende uma instrução para ser executada automaticamente. Use sintaxe cron ou uma frase natural como "a cada 15 minutos".',
    nameLabel: 'Nome',
    namePlaceholder: 'Resumo matinal',
    promptLabel: 'Instrução',
    promptPlaceholder: 'Resuma minhas conversas não lidas do Slack e me envie por e-mail as 5 principais...',
    frequencyLabel: 'Frequência',
    deliverLabel: 'Entregar a',
    deliverNeedsHomeChannel: 'defina um canal principal primeiro',
    modelLabel: 'Modelo',
    modelDefault: 'Padrão (modelo global)',
    customScheduleLabel: 'Agenda personalizada',
    customPlaceholder: '0 9 * * * ou dias úteis às 9h',
    customHint: 'Expressão cron, ou frases como "a cada hora" ou "dias úteis às 9h".',
    optional: 'Opcional',
    promptRequired: 'O prompt é obrigatório.',
    promptScheduleRequired: 'Prompt e agenda são obrigatórios.',
    scheduleRequired: 'A agenda é obrigatória.',
    scriptOnlyEditHint: 'Tarefa somente de script (sem prompt de IA). ID da tarefa:',
    saveChanges: 'Salvar alterações',
    createAction: 'Criar cron',
    tabs: {
      jobs: 'Tarefas',
      blueprints: 'Modelos'
    },
    blueprints: {
      tab: 'Modelos',
      startFrom: 'Começar a partir de',
      custom: 'Personalizado',
      subtitle: 'Automações prontas',
      dialogDesc: 'Preencha os detalhes e agende.',
      scheduleIt: 'Agendar',
      scheduling: 'Agendando...',
      scheduled: 'Modelo agendado',
      loading: 'Carregando modelos...',
      failedLoad: 'Falha ao carregar modelos',
      emptyTitle: 'Nenhum modelo disponível',
      emptyDesc: 'Nenhum modelo de automação está disponível neste back-end.'
    },
    runOk: 'OK',
    runFailed: 'Falhou'
  },
  artifacts: {
    search: 'Pesquisar artefatos...',
    refresh: 'Atualizar artefatos',
    refreshing: 'Atualizando artefatos',
    indexing: 'Indexando artefatos recentes da sessão',
    tabAll: 'Todos',
    tabImages: 'Imagens',
    tabFiles: 'Arquivos',
    tabLinks: 'Ligações',
    noArtifactsTitle: 'Nenhum artefato encontrado',
    noArtifactsDesc: 'Imagens geradas e arquivos de saída aparecerão aqui à medida que as sessões os produzirem.',
    failedLoad: 'Falha ao carregar artefatos',
    openFailed: 'Falha ao abrir',
    itemsImage: 'imagens',
    itemsLink: 'ligações',
    itemsFile: 'arquivos',
    itemsGeneric: 'itens',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `Ir para a ${itemLabel} página ${page}`,
    colTitleLink: 'Título do link',
    colTitleFile: 'Nome',
    colTitleDefault: 'Título / nome',
    colLocationLink: 'URL',
    colLocationFile: 'Caminho',
    colLocationDefault: 'Local',
    colSession: 'Sessão',
    kindImage: 'imagem',
    kindFile: 'arquivo',
    kindLink: 'ligação',
    chat: 'Conversa',
    copyUrl: 'Copiar URL',
    copyPath: 'Copiar caminho'
  },
  sidebar: {
    nav: {
      'new-session': 'Nova sessão',
      skills: 'Capacidades',
      messaging: 'Mensagens',
      artifacts: 'Artefatos'
    },
    searchAria: 'Pesquisar sessões',
    searchPlaceholder: 'Pesquisar sessões…',
    clearSearch: 'Limpar pesquisa',
    noMatch: query => `Nenhuma sessão corresponde a “${query}”.`,
    results: 'Resultados',
    pinned: 'Fixadas',
    sessions: 'Sessões',
    cronJobs: 'Tarefas cron',
    groupAriaGrouped: 'Mostrar sessões como uma lista única',
    groupAriaUngrouped: 'Agrupar sessões por espaço de trabalho',
    showProjects: 'Mostrar projetos',
    showSessions: 'Mostrar sessões',
    groupTitleGrouped: 'Desagrupar sessões',
    groupTitleUngrouped: 'Agrupar por espaço de trabalho',
    allPinned: 'Tudo aqui está fixado. Desafixe uma conversa para exibi-la nos recentes.',
    shiftClickHint: 'Shift-clique em um chat para fixar',
    noWorkspace: 'Nenhum workspace',
    noProject: 'Nenhum projeto',
    projectEmpty: 'Nenhuma sessão ainda',
    noSessions: 'Nenhuma sessão ainda',
    projects: {
      sectionLabel: 'Projetos',
      newButton: 'Novo projeto',
      createTitle: 'Novo projeto',
      createDesc: 'Nomeie um workspace e adicione uma ou mais pastas.',
      renameTitle: 'Renomear projeto',
      addFolderTitle: 'Adicionar pasta',
      namePlaceholder: 'ex.: Skunkworks',
      foldersLabel: 'Pastas',
      ideaLabel: 'Ideia',
      ideaPlaceholder: 'Sobre o que é este projeto? (salvo em IDEA.md)',
      ideaGenerate: 'Gerar ideia',
      ideaGenerating: 'Gerando…',
      ideaShuffle: 'Embaralhar modelos',
      noFolders: 'Nenhuma pasta adicionada ainda.',
      addFolder: 'Adicionar pasta',
      primaryBadge: 'principal',
      removeFolder: 'Remover',
      create: 'Criar',
      menu: 'Ações do projeto',
      menuRename: 'Renomear',
      menuAppearance: 'Aparência',
      noColor: 'Sem cor',
      menuAddFolder: 'Adicionar pasta',
      menuSetActive: 'Definir como ativo',
      menuDelete: 'Excluir',
      reveal: 'Mostrar na pasta',
      copyPath: 'Copiar caminho',
      removeFromSidebar: 'Ocultar da barra lateral',
      createFailed: 'Não foi possível criar o projeto',
      staleBackend:
        'Atualize o backend do OpenAmer para criar projetos — seu backend é mais antigo que este aplicativo de desktop (Configurações → Atualizações → Backend).',
      deleteConfirm:
        'Isso remove o projeto salvo do OpenAmer. Arquivos, repositórios git e árvores de trabalho permanecem intactos.',
      startWork: 'Nova árvore de trabalho',
      newWorktreeTitle: 'Nova árvore de trabalho',
      newWorktreeDesc: 'Nomeie a ramificação desta árvore de trabalho.',
      branchPlaceholder: 'ex.: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Pesquisar ramificações…',
      baseBranchNone: 'Nenhuma ramificação encontrada',
      startWorkFailed: 'Não foi possível criar a árvore de trabalho',
      convertBranch: 'Converter uma ramificação…',
      convertBranchTitle: 'Converter uma ramificação',
      convertBranchDesc: 'Abra ramificações com checkout ou crie uma árvore de trabalho para uma ramificação livre.',
      convertBranchPlaceholder: 'Pesquisar ramificações…',
      convertBranchInstead: 'Converter uma ramificação existente',
      branchOpenExisting: 'Abrir',
      branchSwitchHome: 'Alternar para início',
      branchCreateWorktree: 'nova árvore de trabalho',
      branchesLoading: 'Carregando ramificações…',
      noBranches: 'Nenhuma ramificação encontrada',
      removeWorktree: 'Remover árvore de trabalho',
      removeWorktreeFailed: 'Não foi possível remover a árvore de trabalho (alterações não commitadas?)',
      removeWorktreeConfirm:
        'Remova-a do git (exclui o diretório da árvore de trabalho; a ramificação permanece), ou apenas oculte a faixa da barra lateral e deixe a árvore de trabalho no disco.',
      removeWorktreeDirty:
        'Esta árvore de trabalho tem alterações não commitadas. Remova-a à força (descarta essas alterações), ou apenas oculte a faixa e mantenha-a no disco.',
      forceRemove: 'Remover à força',
      enter: label => `Abrir ${label}`,
      reorder: label => `Reordenar ${label}`,
      toggle: label => `Alternar ${label} sessões`,
      back: 'Todos os projetos'
    },
    newSessionIn: label => `Nova sessão em ${label}`,
    showMoreIn: (count, label) => `Mostrar mais ${count} em ${label}`,
    loading: 'Carregando…',
    loadMore: 'Carregar mais',
    loadCount: step => `Carregar mais ${step}`,
    row: {
      pin: 'Fixar',
      unpin: 'Desafixar',
      copyId: 'Copiar ID',
      export: 'Exportar',
      branchFrom: 'Ramificar',
      rename: 'Renomear',
      archive: 'Arquivar',
      newWindow: 'Nova janela',
      hideTabBar: 'Ocultar barra de abas',
      openInNewTab: 'Abrir em nova aba',
      openInSplit: 'Abrir em painel dividido',
      copyIdFailed: 'Não foi possível copiar o ID da sessão',
      actionsFor: title => `Ações para ${title}`,
      sessionActions: 'Ações da sessão',
      sessionRunning: 'Sessão em execução',
      needsInput: 'Requer sua entrada',
      waitingForAnswer: 'Aguardando sua resposta',
      finishedUnread: 'Concluída — não lida',
      backgroundRunning: 'Tarefa em segundo plano em execução',
      handoffOrigin: platform => `Transferido de ${platform}`,
      ownedByProfile: profile => `Perfil: ${profile}`,
      renamed: 'Renomeada',
      renameFailed: 'Falha ao renomear',
      renameTitle: 'Renomear sessão',
      renameDesc: 'Dê a esta conversa um título memorável. Deixe vazio para limpar.',
      untitledPlaceholder: 'Sessão sem título',
      untitledChat: id => `Conversa ${id}`,
      ageNow: 'agora',
      ageDay: 'd',
      ageHour: 'h',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Hoje mais cedo',
      yesterday: 'Ontem',
      thisWeek: 'No início desta semana',
      lastWeek: 'Semana passada',
      thisMonth: 'Início deste mês'
    }
  },
  composer: {
    message: 'Mensagem',
    wakingProfile: profile => `Acordando ${profile}…`,
    placeholderStarting: 'Iniciando OpenAmer...',
    placeholderReconnecting: 'Reconectando ao OpenAmer…',
    placeholderFollowUp: 'Enviar acompanhamento',
    newSessionPlaceholders: [
      'O que estamos construindo?',
      'Dê uma tarefa ao OpenAmer',
      'O que você tem em mente?',
      'Descreva o que você precisa',
      'O que devemos abordar?',
      'Pergunte qualquer coisa',
      'Comece com um objetivo'
    ],
    followUpPlaceholders: [
      'Envie um acompanhamento',
      'Adicione mais contexto',
      'Refine a solicitação',
      'O que vem a seguir?',
      'Continue',
      'Leve mais longe',
      'Ajustar ou continuar'
    ],
    startVoice: 'Iniciar conversa por voz',
    queueMessage: 'Enfileirar mensagem',
    steer: 'Direcionar a execução atual',
    stop: 'Parar',
    send: 'Enviar',
    speaking: 'Falando',
    transcribing: 'Transcrevendo',
    thinking: 'Pensando',
    muted: 'Silenciado',
    listening: 'Ouvindo',
    muteMic: 'Silenciar microfone',
    unmuteMic: 'Ativar microfone',
    stopListening: 'Parar de ouvir e enviar',
    stopShort: 'Parar',
    endConversation: 'Encerrar conversa por voz',
    endShort: 'Encerrar',
    stopDictation: 'Parar ditado',
    transcribingDictation: 'Transcrevendo ditado',
    voiceDictation: 'Ditado por voz',
    speakReplies: 'Ler respostas em voz alta',
    stopSpeakingReplies: 'Parar de ler respostas em voz alta',
    lookupLoading: 'Procurando…',
    lookupNoMatches: 'Nenhum resultado.',
    lookupTry: 'Tente',
    lookupOr: 'ou',
    commonCommands: 'Comandos comuns',
    hotkeys: 'Atalhos',
    helpFooter: 'abre o painel completo · Backspace fecha',
    commandDescs: {
      '/help': 'lista completa de comandos + atalhos',
      '/clear': 'iniciar uma nova sessão',
      '/resume': 'retomar uma sessão anterior',
      '/details': 'controlar o nível de detalhe da transcrição',
      '/copy': 'copiar seleção ou última mensagem do assistente',
      '/quit': 'sair do OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'referenciar arquivos, pastas, URLs, git',
      'composer.slash': 'paleta de comandos com barra',
      'composer.help': 'esta ajuda rápida (Delete para fechar)',
      'composer.sendNewline': 'enviar · Shift+Enter para nova linha',
      'composer.sendQueued': 'enviar próximo turno da fila',
      'keybinds.openPanel': 'todos os atalhos de teclado',
      'composer.cancel': 'fechar popover · cancelar execução',
      'composer.history': 'alternar popover / histórico'
    },
    attachUrlTitle: 'Anexar um URL',
    attachUrlDesc: 'O OpenAmer buscará a página e a incluirá como contexto para este turno.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Inclua o URL completo, ex.: ',
    attach: 'Anexar',
    queued: count => `${count} Na fila`,
    queuedPaused: count => `${count} Na fila — pausado`,
    attachmentOnly: 'Turno apenas com anexo',
    emptyTurn: 'Turno vazio',
    attachments: count => `${count} ${count === 1 ? 'anexo' : 'anexos'}`,
    editingInComposer: 'Editando no compositor',
    editingQueuedInComposer: 'Editando turno na fila no compositor',
    queueEdit: 'Editar',
    queueSendNext: 'Próximo',
    queueSend: 'Enviar',
    queueDelete: 'Excluir',
    queueResume: 'Retomar',
    queueResumeTip: 'Pausado por Parar — retome o envio dos turnos na fila',
    queueStuckTitle: 'Mensagem na fila não enviada',
    queueStuckBody: 'Um turno na fila continuou falhando ao enviar. Ele ainda está na fila — tente enviá-lo novamente.',
    previewUnavailable: 'Pré-visualização indisponível',
    previewLabel: label => `Pré-visualizar ${label}`,
    couldNotPreview: label => `Não foi possível pré-visualizar ${label}`,
    removeAttachment: label => `Remover ${label}`,
    dictating: 'Ditando',
    preparingAudio: 'Preparando áudio',
    speakingResponse: 'Falando a resposta',
    readingAloud: 'Lendo em voz alta',
    themeSuggestions: 'Sugestões de temas da área de trabalho',
    noMatchingThemes: 'Nenhum tema correspondente.',
    themeTryPre: 'Tente ',
    themeTryPost: '.',
    attachLabel: 'Anexar',
    files: 'Arquivos…',
    folder: 'Pasta…',
    images: 'Imagens…',
    pasteImage: 'Colar imagem',
    url: 'URL…',
    promptSnippets: 'Trechos de prompt…',
    tipPre: 'Dica: digite ',
    tipPost: ' para referenciar arquivos inline.',
    snippetsTitle: 'Trechos de prompt',
    snippetsDesc: 'Escolha um prompt inicial para inserir no compositor.',
    dropFiles: 'Solte arquivos para anexar',
    dropSession: 'Solte para vincular esta conversa',
    snippets: {
      codeReview: {
        label: 'Revisão de código',
        description: 'Audite a alteração atual para detectar regressões, casos limite omitidos e testes ausentes.',
        text: 'Revise isto para encontrar bugs, regressões e testes ausentes.'
      },
      implementationPlan: {
        label: 'Plano de implementação',
        description: 'Descreva uma abordagem antes de mexer no código para manter o diff focado.',
        text: 'Faça um plano de implementação conciso antes de alterar o código.'
      },
      explainThis: {
        label: 'Explique isto',
        description: 'Explique como o código selecionado funciona e referencie os arquivos principais.',
        text: 'Explique como isto funciona e me indique os arquivos principais.'
      }
    },
    promptLab: {
      title: 'Laboratório de prompts',
      description: 'Pesquise, navegue por tópico ou salve seus próprios prompts.',
      searchPlaceholder: 'Encontrar prompts',
      saved: 'Prompts salvos',
      savedEmpty: 'Nenhum prompt salvo ainda',
      topicsTitle: 'Tópicos',
      showLess: 'Mostrar menos',
      showMore: 'Mostrar mais',
      filterAll: 'Todos',
      filterCore: 'OpenAmer',
      filterOwn: 'Meus',
      empty: 'Nenhum prompt corresponde',
      emptyHint: 'Escolha outro tópico ou limpe a pesquisa.',
      newPrompt: 'Novo prompt',
      newPromptTitle: 'Título',
      newPromptBody: 'Texto do prompt com [espaços reservados]',
      savePrompt: 'Salvar prompt',
      cancelPrompt: 'Cancelar',
      bookmark: 'Favoritar prompt',
      unsavePrompt: 'Remover dos favoritos',
      removePrompt: 'Excluir prompt',
      suggestedByCore: 'Sugerido por OpenAmer',
      createdByYou: 'Criado por você',
      insertHint: 'em um prompt, insere-o no compositor',
      topics: {
        analyze: 'Analisar',
        ask: 'Perguntar',
        assist: 'Auxiliar',
        followUp: 'Acompanhar',
        code: 'Programar',
        create: 'Criar',
        edit: 'Editar',
        learn: 'Aprender',
        optimize: 'Otimizar',
        personalize: 'Personalizar',
        prepare: 'Preparar',
        troubleshoot: 'Solucionar problemas'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare a análise assistida por IA com a análise manual para [finalidade]: pontos fortes, pontos cegos e qual método vence em cada caso.',
          title: 'Comparar IA com análise manual'
        },
        'compare-options': {
          body: 'Liste prós e contras da [Opção A] e da [Opção B] para [projeto] segundo os mesmos critérios e recomende uma com o motivo.',
          title: 'Avaliar opções A e B'
        },
        'compare-history': {
          body: 'Compare como [projetos ou abordagens] se saíram durante [período] e extraia as lições que ainda se aplicam.',
          title: 'Comparar desempenho passado'
        },
        'summarize-differences': {
          body: 'Resuma as principais diferenças entre [ferramenta 1] e [ferramenta 2] para [caso de uso] em uma tabela: capacidade, custo, esforço, risco.',
          title: 'Resumir diferenças entre ferramentas'
        },
        'root-cause': {
          body: 'Analise [sintoma] e separe a causa raiz do efeito colateral. Para cada hipótese, indique a verificação que a refutaria.',
          title: 'Separar causa de sintoma'
        },
        'measure-claim': {
          body: 'Minha afirmação é [afirmação]. Defina a medição exata que a provaria ou refutaria e depois execute-a e informe o número.',
          title: 'Transformar uma afirmação em medição'
        },
        'clarify-scope': {
          body: 'Antes de implementar [tarefa], faça-me as cinco perguntas cujas respostas mais mudariam o design.',
          title: 'Esclarecer antes de construir'
        },
        'challenge-assumptions': {
          body: 'Liste todas as suposições que este plano faz sobre [area]. Marque quais estão verificadas e quais são palpites.',
          title: 'Exponha suposições ocultas'
        },
        'whats-missing': {
          body: 'O que falta aqui para considerar [goal] concluído? Indique lacunas em evidências, testes, documentação e tratamento de erros separadamente.',
          title: 'O que ainda falta'
        },
        'decision-record': {
          body: 'Escreva um registro de decisão curto para [decision]: contexto, opções consideradas, escolha, consequências e o que a reverteria.',
          title: 'Escreva um registro de decisão'
        },
        'second-opinion': {
          body: 'Aja como um revisor cético de [plan or code]. Onde você apostaria que quebra primeiro, e qual é a proteção mais barata contra isso?',
          title: 'Peça uma segunda opinião'
        },
        'plan-my-day': {
          body: 'Ordene o trabalho em aberto deste projeto por impacto e escolha as três coisas que devo fazer hoje, com o motivo de cada uma.',
          title: 'Planeje meu dia'
        },
        'summarize-thread': {
          body: 'Resuma esta conversa: decisões tomadas, perguntas em aberto e o que acontece a seguir. Mantenha abaixo de 150 palavras.',
          title: 'Resuma esta discussão'
        },
        'draft-reply': {
          body: 'Escreva uma resposta para [message] no meu tom: curta, factual, sem enrolação. Diga a única coisa que ainda preciso deles.',
          title: 'Escreva uma resposta'
        },
        checklist: {
          body: 'Transforme [goal] em uma lista de verificação ordenada com uma etapa de verificação por item, para que nada possa ser marcado como concluído sem evidência.',
          title: 'Transforme isto em uma lista de verificação'
        },
        'meeting-notes': {
          body: 'Transforme estas notas em itens de ação com responsável e próximo passo, depois liste o que ainda está indefinido.',
          title: 'Notas em ações'
        },
        'resume-work': {
          body: 'Leia o estado atual deste projeto e me diga exatamente onde paramos, o que está verificado e o único próximo passo.',
          title: 'Retome de onde paramos'
        },
        'find-open-todos': {
          body: 'Procure neste projeto por TODO, FIXME e caminhos de código inacabados, depois classifique-os por risco se forem deixados como estão.',
          title: 'Encontre pontas soltas'
        },
        'recap-session': {
          body: 'Recapitule a última sessão sobre [topic]: o que mudou no disco, o que foi apenas afirmado e o que ainda precisa de prova.',
          title: 'Recapitule a última sessão'
        },
        'catch-up-changes': {
          body: 'Mostre o que mudou neste repositório desde [date or commit] e separe mudanças de comportamento de refatorações e formatação.',
          title: 'Fique por dentro das mudanças'
        },
        'restore-context': {
          body: 'Reconstrua meu contexto para [task] a partir do repositório e das anotações: o que faz, como é testado e onde costuma falhar.',
          title: 'Restaure meu contexto'
        },
        'code-review': {
          body: 'Revise a mudança atual em busca de regressões, casos extremos esquecidos e testes ausentes. Relate os achados por severidade, com arquivo e linha.',
          title: 'Revisão de código'
        },
        'implementation-plan': {
          body: 'Escreva um plano de implementação curto antes de mexer no código: arquivos, ordem das mudanças, riscos e como cada etapa é verificada.',
          title: 'Plano de implementação'
        },
        'explain-this': {
          body: 'Explique como isto funciona e me indique os arquivos principais: ponto de entrada, fluxo de dados e a parte não óbvia.',
          title: 'Explique este código'
        },
        'write-tests': {
          body: 'Escreva os testes que faltam nesta mudança, incluindo um que falha antes da correção. Execute-os e mostre a saída.',
          title: 'Escreva os testes que faltam'
        },
        'find-bug': {
          body: 'Descubra por que [symptom] acontece. Formule uma hipótese por vez, comprove ou descarte com uma medição e só então altere o código.',
          title: 'Encontre o bug'
        },
        'tighten-diff': {
          body: 'Reduza esta mudança ao menor diff que resolve o problema. Liste o que você deixaria de fora e por quê.',
          title: 'Mantenha o diff pequeno'
        },
        'scaffold-feature': {
          body: 'Estruture [feature] de ponta a ponta: modelo de dados, ponto de entrada, testes e documentação. Nomeie cada arquivo que criar.',
          title: 'Estruture uma funcionalidade'
        },
        'write-readme': {
          body: 'Escreva um README para este projeto: o que ele faz, como executá-lo, como verificar se funciona e os limites conhecidos.',
          title: 'Escreva o README'
        },
        'api-endpoint': {
          body: 'Adicione um endpoint para [resource]: rota, validação, casos de erro e um teste por caso. Siga os padrões existentes.',
          title: 'Adicione um endpoint'
        },
        'ui-component': {
          body: 'Construa [component] com os primitivos existentes: estados de carregamento, vazio, erro e completo, além de acesso por teclado.',
          title: 'Construa um componente de UI'
        },
        'sample-data': {
          body: 'Gere dados de amostra realistas para [entity]: 20 linhas que exponham os casos extremos que a UI precisa suportar.',
          title: 'Gere dados de amostra'
        },
        'rename-across': {
          body: 'Renomeie [old name] para [new name] em todos os lugares onde é usado, incluindo testes, docs e config. Mostre a lista antes de editar.',
          title: 'Renomear em todo o código'
        },
        'extract-function': {
          body: 'Extraia [block] para uma função nomeada com teste. Mantenha o comportamento idêntico e explique por que o nome está certo.',
          title: 'Extrair uma função'
        },
        'migrate-api': {
          body: 'Migre [call site] para [new API]. Liste todas as diferenças de comportamento e cubra cada uma com um teste.',
          title: 'Migrar para a nova API'
        },
        'update-deps': {
          body: 'Atualize [dependency] para a versão compatível mais recente, rode as verificações e relate o que quebrou com o diff que corrigiu.',
          title: 'Atualizar dependências'
        },
        'format-pass': {
          body: 'Rode o formatador em [path] como um commit separado para que a próxima mudança real fique legível. Prove que o diff é só de formatação.',
          title: 'Passagem apenas de formatação'
        },
        'tour-codebase': {
          body: 'Me dê um tour de leitura deste código: os cinco arquivos que mais o explicam, na ordem certa, com uma frase cada.',
          title: 'Fazer um tour do código'
        },
        'teach-concept': {
          body: 'Ensine [concept] começando pelo que eu já sei sobre [related thing], com um exemplo resolvido e uma armadilha.',
          title: 'Ensinar o conceito'
        },
        'trace-dataflow': {
          body: 'Rastreie [value] desde onde entra no sistema até onde é armazenado e renderizado. Nomeie cada salto por arquivo e função.',
          title: 'Rastrear o fluxo de dados'
        },
        'quiz-me': {
          body: 'Faça um quiz sobre [topic] com cinco perguntas que ficam mais difíceis, depois explique as que eu errar.',
          title: 'Fazer um quiz'
        },
        'reading-list': {
          body: 'Me dê uma lista curta de leitura sobre [topic]: fontes primárias primeiro, e para cada uma o que ela responde e o que não responde.',
          title: 'Montar uma lista de leitura'
        },
        'profile-hotpath': {
          body: 'Faça o perfil de [path or function] e nomeie os três maiores custos com números. Não mude nada até a medição ser repetida.',
          title: 'Perfilar o caminho crítico'
        },
        'reduce-tokens': {
          body: 'Corte pela metade o custo de tokens de [prompt or request] sem perder as partes que mudam a resposta. Mostre o antes e o depois.',
          title: 'Reduzir o custo de tokens'
        },
        'cache-plan': {
          body: 'Projete o cache para [call]: chave, invalidação, risco de obsolescência e o teste que prova que uma leitura obsoleta não pode acontecer.',
          title: 'Adicionar um cache'
        },
        'query-tuning': {
          body: 'Torne [query] mais rápido e mostre o plano antes e depois. Se o plano não mudar, diga isso e pare.',
          title: 'Otimizar a consulta'
        },
        'bundle-size': {
          body: 'Explique o que fez [bundle] crescer [size] e remova isso sem alterar o comportamento. Prove a diferença de tamanho.',
          title: 'Reduzir o bundle'
        },
        'set-tone': {
          body: 'A partir de agora, responda em [tone, ex.: direto e curto]. Mantenha código e commits em inglês.',
          title: 'Definir o tom'
        },
        'set-format': {
          body: 'Responda com o resultado primeiro e depois no máximo três linhas de apoio. Sem preâmbulo, sem resumo no final.',
          title: 'Definir o formato da resposta'
        },
        'define-boundaries': {
          body: 'Lembre-se destas regras para este projeto: sempre [do this], nunca [do that]. Aplique-as sem perguntar de novo.',
          title: 'Definir o que fazer e o que não fazer'
        },
        'remember-context': {
          body: 'Guarde isto como contexto durável: [fact]. Use em sessões futuras sem perguntar.',
          title: 'Lembrar deste contexto'
        },
        'explain-my-style': {
          body: 'Leia minhas últimas mensagens e descreva meu estilo de trabalho em cinco pontos, depois diga o que você deve mudar para se adaptar.',
          title: 'Ler meu estilo'
        },
        'release-checklist': {
          body: 'Escreva a checklist de lançamento para [version]: o que foi verificado, o que será publicado, o que será anunciado e o gatilho de rollback.',
          title: 'Checklist de lançamento'
        },
        'migration-plan': {
          body: 'Escreva o plano de migração para [change]: a ordem dos passos, o que pode rodar duas vezes com segurança e como verificar cada etapa.',
          title: 'Plano de migração'
        },
        'test-plan': {
          body: 'Escreva o plano de testes para [feature]: os casos que importam, um teste para cada, e qual você escreveria primeiro.',
          title: 'Plano de testes'
        },
        'risk-register': {
          body: 'Liste os riscos de [plan] com probabilidade, impacto e o sinal mais barato e antecipado para cada um.',
          title: 'Registro de riscos'
        },
        'rollback-plan': {
          body: 'Escreva o plano de rollback para [change]: os passos exatos para voltar, quais dados devem ser preservados e como provar que o rollback funcionou.',
          title: 'Plano de rollback'
        },
        'debug-repro': {
          body: 'Crie a menor reprodução de [bug] e mostre-a falhando. Nenhuma correção antes de a reprodução ser confiável.',
          title: 'Crie uma reprodução'
        },
        'read-stacktrace': {
          body: 'Leia este rastreamento de pilha, identifique o primeiro quadro que pertence a nós e diga em que estado o código estava naquele ponto.',
          title: 'Leia o rastreamento de pilha'
        },
        'flaky-test': {
          body: 'Descubra por que [test] é instável: é temporização, estado compartilhado ou o ambiente? Relate as evidências e depois corrija a causa.',
          title: 'Domine um teste instável'
        },
        'env-diff': {
          body: 'Compare o ambiente onde [thing] funciona com aquele onde falha: versões, caminhos, variáveis de ambiente, permissões.',
          title: 'Compare ambientes'
        },
        'recover-state': {
          body: 'Este estado está quebrado: [symptom]. Determine o que ainda está intacto, faça uma cópia de segurança e repare com uma etapa verificável de cada vez.',
          title: 'Recupere um estado quebrado'
        }
      }
    }
  },
  statusStack: {
    agents: 'Agentes',
    background: count => `${count} Em segundo plano`,
    subagents: count => `${count} ${count === 1 ? 'Subagente' : 'Subagentes'}`,
    todos: (done, total) => `Tarefas ${done}/${total}`,
    running: 'Em execução',
    stop: 'Parar',
    dismiss: 'Dispensar',
    exit: code => `sair ${code}`,
    coding: {
      title: 'Árvore de trabalho',
      noBranch: 'Sem ramificação',
      detached: 'destacado',
      clean: 'Limpo',
      changed: count => `${count} alterado(s)`,
      ahead: count => `${count} à frente`,
      behind: count => `${count} atrás`,
      review: 'Revisar',
      close: 'Fechar',
      openChanges: 'Abrir alterações',
      openFile: 'Abrir arquivo',
      stage: 'Preparar',
      unstage: 'Despreparar',
      stageAll: 'Preparar tudo',
      viewAsTree: 'Exibir como árvore',
      viewAsList: 'Exibir como lista',
      revert: 'Reverter',
      revertAll: 'Reverter tudo',
      revertConfirm:
        'Descartar as alterações deste arquivo e restaurá-lo ao estado do commit? Isso não pode ser desfeito.',
      revertAllConfirm:
        'Descartar todas as alterações e restaurar os arquivos ao estado do commit? Isso não pode ser desfeito.',
      staged: 'Preparado',
      noChanges: 'Sem alterações',
      notRepo: 'Não é um repositório git',
      noDiff: 'Nenhuma diferença para mostrar',
      scopeUncommitted: 'Não confirmado',
      scopeBranch: 'Ramificação',
      scopeLastTurn: 'Último turno',
      commit: 'Confirmar',
      commitAndPush: 'Confirmar e enviar',
      commitPlaceholder: 'Mensagem (⌘↵ para confirmar)',
      generateCommitMessage: 'Gerar mensagem de confirmação',
      stopGenerating: 'Parar geração',
      createPr: 'Criar PR',
      openPr: 'Abrir PR',
      ghMissing: 'Instale a GitHub CLI (gh) e entre para abrir PRs',
      agentShip: 'Peça ao OpenAmer para abrir PR',
      agentShipPrompt:
        'Revise as alterações atuais, confirme-as com uma mensagem clara de commit convencional, envie a ramificação e abra uma solicitação de pull.',
      newBranch: 'Nova ramificação',
      branchOffFrom: base => `Nova ramificação de ${base}`,
      switchTo: branch => `Alternar para ${branch}`,
      switchFailed: branch => `Não foi possível alternar para ${branch}`,
      worktrees: 'Árvores de trabalho'
    }
  },
  updates: {
    stages: {
      idle: 'Preparando…',
      prepare: 'Preparando…',
      fetch: 'Baixando…',
      pull: 'Quase lá…',
      pydeps: 'Finalizando…',
      update: 'Atualizando o OpenAmer…',
      rebuild: 'Recompilando o aplicativo desktop…',
      restart: 'Reiniciando o OpenAmer…',
      done: 'Atualização concluída',
      manual: 'Atualizar pelo terminal',
      guiSkew: 'Atualizar o aplicativo desktop',
      error: 'Atualização pausada'
    },
    checking: 'Procurando atualizações…',
    checkFailedTitle: 'Não foi possível verificar atualizações',
    tryAgain: 'Tentar novamente',
    notAvailableTitle: 'Atualização não disponível',
    unsupportedMessage: 'Esta versão do OpenAmer não consegue se atualizar dentro do app.',
    connectionRetry: 'Verifique sua conexão e tente novamente.',
    latestBody: 'Você está usando a versão mais recente.',
    latestBodyBackend: 'O backend está rodando a versão mais recente.',
    allSetTitle: 'Tudo pronto',
    availableTitle: 'Nova atualização disponível',
    availableBody: 'Uma nova versão do OpenAmer está pronta para instalar.',
    availableTitleBackend: 'Atualização do backend disponível',
    availableBodyBackend: 'Uma versão mais recente do backend OpenAmer conectado está pronta para instalar.',
    availableBodyNoChangelog:
      'Uma versão mais recente está pronta. As notas de versão não estão disponíveis para este tipo de instalação.',
    updateNow: 'Atualizar agora',
    maybeLater: 'Talvez depois',
    moreChanges: count => `+ ${count} mais ${count === 1 ? 'alteração' : 'alterações'} incluída.`,
    manualTitle: 'Atualize pelo seu terminal',
    manualBody:
      'Você instalou o OpenAmer pela linha de comando, então as atualizações também rodam por lá. Cole isto no seu terminal:',
    manualPickedUp: 'O OpenAmer vai usar a nova versão na próxima vez que você abri-lo.',
    guiSkewTitle: 'Atualize o app desktop',
    guiSkewBody:
      'O backend foi atualizado, mas este pacote do app desktop não mudou. Atualize ou reinstale o app desktop OpenAmer (seu AppImage / .deb / .rpm) para corresponder.',
    copy: 'Copiar',
    copied: 'Copiado',
    done: 'Concluído',
    applyingBody:
      'O atualizador do OpenAmer assume o controle em sua própria janela e reabre o OpenAmer automaticamente quando termina. Não reabra o OpenAmer por conta própria enquanto a atualização estiver em andamento.',
    applyingBodyBackend:
      'O servidor remoto está aplicando a atualização e será reiniciado. O OpenAmer se reconecta automaticamente quando ele voltar.',
    applyingClose: 'Esta janela será fechada enquanto a atualização é executada; depois, o OpenAmer reabre sozinho.',
    errorTitle: 'A atualização não terminou',
    errorBody: 'Sem problemas — nada foi perdido. Você pode tentar de novo agora.',
    notNow: 'Agora não',
    applyStatus: {
      preparing: 'Atualizando o servidor…',
      pulling: 'Servidor em atualização…',
      restarting: 'Reiniciando o servidor para carregar a atualização…',
      notAvailable: 'Atualização indisponível para este servidor.',
      failed: 'Falha na atualização do servidor.',
      noReturn:
        'O servidor não voltou a ficar online. A atualização pode não ter sido concluída — verifique a máquina do servidor.'
    },
    appErrors: {
      updateLocked:
        'Atualização abortada: outra janela do OpenAmer ou um terminal executando openamer está mantendo esta instalação aberta. Feche-o e tente novamente.',
      updateFailed: 'A atualização não foi concluída. Sem problemas — nada foi perdido. Você pode tentar de novo agora.'
    }
  },
  install: {
    stageStates: {
      pending: 'Pendente',
      running: 'Instalando',
      succeeded: 'Concluído',
      skipped: 'Ignorado',
      failed: 'Falhou'
    },
    oneTimeTitle: 'O OpenAmer precisa de uma instalação única',
    unsupportedDesc: platform =>
      `A instalação automática no primeiro arranque ainda não está disponível em ${platform}. Abra o Terminal e execute o comando abaixo, depois reinicie esta aplicação. Os arranques seguintes ignoram este passo.`,
    installCommand: 'Comando de instalação',
    copyCommand: 'Copiar comando',
    viewDocs: 'Ver documentação de instalação',
    installTo: 'Instalar em',
    retryAfterRun: 'Já executei -- tentar novamente',
    setupChoiceTitle: 'Configurar o OpenAmer Desktop',
    setupChoiceDesc:
      'Ligue esta aplicação a um gateway OpenAmer que já utiliza, ou instale o OpenAmer localmente neste computador.',
    connectExistingTitle: 'Ligar a um OpenAmer existente',
    connectExistingShort: 'Ligar existente',
    connectExistingDesc:
      'Use um backend remoto com um token de sessão ou início de sessão no navegador. Nenhuma instalação local será iniciada.',
    installLocalTitle: 'Instalar o OpenAmer localmente',
    installLocalDesc: 'Transfira o OpenAmer, crie o seu ambiente Python e execute o backend neste computador.',
    localStartUnavailable:
      'Não foi possível iniciar a instalação local. Reinicie o OpenAmer Desktop e tente novamente.',
    remoteSetupTitle: 'Ligar a um OpenAmer existente',
    remoteSetupDesc:
      'Introduza o URL do seu gateway. O OpenAmer Desktop deteta se é necessário um token ou início de sessão no navegador.',
    remoteUrlTitle: 'URL do gateway',
    remoteUrlDesc: 'Use o URL base do gateway OpenAmer, incluindo https:// quando remoto.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Detectando autenticação do gateway...',
    probeError: 'Não foi possível acessar esse gateway OpenAmer.',
    identityProvider: 'seu provedor de identidade',
    authTitle: 'Autenticação',
    authNeedsOauth: provider => `Entre com ${provider} antes de testar este gateway.`,
    authSignedIn: 'Login pelo navegador concluído.',
    connected: 'Conectado',
    signIn: 'Entrar',
    signInWith: provider => `Entrar com ${provider}`,
    enterUrlFirst: 'Insira primeiro uma URL do gateway.',
    signInIncomplete: 'A janela de login fechou antes de concluir a autenticação.',
    tokenTitle: 'Token de sessão',
    tokenDesc: 'Cole o token de sessão do arquivo .env do gateway remoto.',
    pasteSessionToken: 'Cole o token de sessão',
    incompleteSignInTest: 'Entre antes de testar este gateway com OAuth.',
    incompleteTokenTest: 'Insira um token de sessão antes de testar este gateway.',
    testConnection: 'Testar conexão',
    testSucceeded: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Aplicar e reconectar',
    backToSetup: 'Voltar',
    failedTitle: 'Falha na instalação',
    settingUpTitle: 'Configurando o OpenAmer Agent',
    finishingTitle: 'Finalizando',
    failedDesc:
      'Uma das etapas de instalação falhou. No Windows, isso pode acontecer se outra instância do OpenAmer CLI ou desktop estiver em execução. Encerre todas as instâncias do OpenAmer em execução e tente novamente. Veja os detalhes abaixo ou o log do desktop para a transcrição completa.',
    activeDesc:
      'Esta é uma configuração única. O instalador do OpenAmer está baixando dependências e configurando sua máquina. Os próximos inícios pularão esta etapa.',
    progress: (completed, total) => `${completed} de ${total} etapas concluídas`,
    currentStage: stage => ` -- agora: ${stage}`,
    fetchingManifest: 'Obtendo o manifesto do instalador...',
    error: 'Erro',
    hideOutput: 'Ocultar saída do instalador',
    showOutput: 'Mostrar saída do instalador',
    lines: count => `${count} ${count === 1 ? 'linha' : 'linhas'}`,
    noOutput: 'Nenhuma saída ainda.',
    cancelling: 'Cancelando...',
    cancelInstall: 'Cancelar instalação',
    transcriptSaved: 'Transcrição completa salva em',
    copiedOutput: 'Copiado!',
    copyOutput: 'Copiar saída',
    reloadRetry: 'Recarregar e tentar novamente'
  },
  onboarding: {
    headerTitle: 'Vamos configurar o OpenAmer Agent',
    headerDesc: 'Conecte um provedor de modelo para começar a conversar. A maioria das opções leva um clique.',
    preparingInstall:
      'O OpenAmer está concluindo a instalação. Isso normalmente leva menos de um minuto na primeira execução.',
    starting: 'Iniciando o OpenAmer…',
    lookingUpProviders: 'Procurando provedores...',
    collapse: 'Recolher',
    otherProviders: 'Outros provedores',
    haveApiKey: 'Tenho uma chave de API',
    chooseLater: 'Escolherei um provedor depois',
    recommended: 'Recomendado',
    connected: 'Conectado',
    featuredPitch: 'Uma assinatura, mais de 300 modelos de ponta — a forma recomendada de usar o OpenAmer',
    fireworksPitch: 'API de modelo direta — modelos de ponta hospedados pela Fireworks',
    openRouterPitch: 'Uma chave, centenas de modelos — uma boa opção padrão',
    apiKeyOptions: {
      fireworks: {
        short: 'API de modelo direta',
        description: 'Acesso direto aos modelos hospedados pela Fireworks AI.'
      },
      openrouter: {
        short: 'uma chave, muitos modelos',
        description: 'Hospeda centenas de modelos com uma única chave. Boa opção padrão para novas instalações.'
      },
      openai: {
        short: 'Modelos da classe GPT',
        description: 'Acesso direto aos modelos da OpenAI.'
      },
      gemini: {
        short: 'Modelos Gemini',
        description: 'Acesso direto aos modelos Google Gemini.'
      },
      xai: {
        short: 'Modelos Grok',
        description: 'Acesso direto aos modelos Grok da xAI.'
      },
      local: {
        short: 'auto-hospedado',
        description:
          'Aponte o OpenAmer para um endpoint local ou auto-hospedado compatível com OpenAI (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Voltar ao login',
    getKey: 'Obter uma chave',
    replaceCurrent: 'Substituir valor atual',
    pasteApiKey: 'Colar chave API',
    localApiKeyPlaceholder: 'Chave API (opcional — apenas se o seu endpoint exigir)',
    couldNotSave: 'Não foi possível salvar a credencial.',
    connecting: 'Conectando',
    update: 'Atualizar',
    flowSubtitles: {
      pkce: 'Abre seu navegador para entrar e depois continua aqui',
      device_code: 'Abre uma página de verificação no seu navegador — OpenAmer conecta automaticamente',
      external: 'Entre uma vez no seu terminal e depois volte ao chat'
    },
    startingSignIn: provider => `Iniciando login para ${provider}...`,
    verifyingCode: provider => `Verificando seu código com ${provider}...`,
    connectedProvider: provider => `${provider} conectado`,
    connectedPicking: provider => `${provider} conectado. Escolhendo um modelo padrão...`,
    signInFailed: 'Falha no login. Tente novamente.',
    pickDifferentProvider: 'Escolha outro provedor',
    signInWith: provider => `Entrar com ${provider}`,
    openedBrowser: provider => `Abrimos o ${provider} no seu navegador.`,
    authorizeThere: 'Autorize o OpenAmer lá.',
    copyAuthCode: 'Copie o código de autorização e cole abaixo.',
    pasteAuthCode: 'Colar código de autorização',
    reopenAuthPage: 'Reabrir página de autorização',
    autoBrowser: provider =>
      `Abrimos o ${provider} no seu navegador. Autorize o OpenAmer lá e você será conectado automaticamente — nada para copiar ou colar.`,
    reopenSignInPage: 'Reabrir página de login',
    waitingAuthorize: 'Aguardando sua autorização...',
    externalPending: provider =>
      `${provider} faz login através de sua própria CLI. Execute este comando em um terminal, depois volte e selecione "Já fiz login":`,
    signedIn: 'Já entrei',
    deviceCodeOpened: provider => `Abrimos ${provider} no seu navegador. Insira este código lá:`,
    reopenVerification: 'Reabrir página de verificação',
    copy: 'Copiar',
    defaultModel: 'Modelo padrão',
    freeTier: 'Plano gratuito',
    pro: 'Profissional',
    free: 'Gratuito',
    price: (input, output) => `${input} entrada / ${output} saída por Mtok`,
    change: 'Alterar',
    startChatting: 'Começar',
    docs: provider => `Documentação do ${provider}`
  },
  modelPicker: {
    title: 'Trocar de modelo',
    current: 'atual:',
    unknown: '(desconhecido)',
    search: 'Filtrar provedores e modelos...',
    noModels: 'Nenhum modelo encontrado.',
    addProvider: 'Adicionar provedor',
    loadFailed: 'Não foi possível carregar os modelos',
    noAuthenticatedProviders: 'Nenhum provedor autenticado.',
    pro: 'Profissional',
    proNeedsSubscription: 'Modelos do plano Profissional exigem uma assinatura paga do OpenAmer.',
    free: 'Gratuito',
    freeTier: 'Nível gratuito',
    priceTitle: 'Preço de entrada / saída por milhão de tokens',
    wasPrice: 'era'
  },
  modelVisibility: {
    title: 'Modelos',
    search: 'Pesquisar modelos',
    noAuthenticatedProviders: 'Nenhum provedor autenticado.',
    addProvider: 'Adicionar provedor…'
  },
  shell: {
    windowControls: 'Controles da janela',
    paneControls: 'Controles do painel',
    appControls: 'Controles do aplicativo',
    modelMenu: {
      search: 'Pesquisar modelos',
      noModels: 'Nenhum modelo encontrado',
      editModels: 'Editar modelos…',
      refreshModels: 'Atualizar modelos',
      fast: 'Rápido'
    },
    modelOptions: {
      noOptions: 'Sem opções para este modelo',
      options: 'Opções',
      thinking: 'Raciocínio',
      fast: 'Rápido',
      effort: 'Esforço',
      minimal: 'Mínimo',
      low: 'Baixo',
      medium: 'Médio',
      high: 'Alto',
      xhigh: 'Extra alto',
      max: 'Máximo',
      ultra: 'Ultra',
      updateFailed: 'Falha ao atualizar opção do modelo',
      fastFailed: 'Falha ao atualizar modo rápido'
    },
    gatewayMenu: {
      gateway: 'Porta de acesso',
      connected: 'Conectado',
      connecting: 'A ligar',
      offline: 'Desconectado',
      inferenceReady: 'Inferência pronta',
      inferenceNotReady: 'Inferência não pronta',
      checkingInference: 'A verificar inferência',
      disconnected: 'Desconectado',
      openSystem: 'Abrir painel do sistema',
      connection: label => `Conexão: ${label}`,
      recentActivity: 'Atividade recente',
      viewAllLogs: 'Ver todos os registos →',
      messagingPlatforms: 'Plataformas de mensagens'
    },
    approvalMode: {
      title: 'Modo de aprovação',
      ariaLabel: mode => `Modo de aprovação: ${mode}`,
      manual: 'Manual',
      manualDescription: 'Perguntar antes de ações que exigem aprovação',
      smart: 'Inteligente',
      smartDescription: 'Avaliar automaticamente as ações e perguntar quando necessário',
      off: 'Desativado',
      offDescription: 'Executar sem pedidos de aprovação'
    },
    statusbar: {
      unknown: 'desconhecido',
      restart: 'reiniciar',
      update: 'atualizar',
      updateInProgress: 'Atualização em andamento',
      commitsBehind: (count, branch) =>
        `${count} commit${count === 1 ? 'confirmação' : 'confirmações'} atrás de ${branch}`,
      desktopVersion: version => `OpenAmer para Computador v${version}`,
      backendVersion: version => `Back-end v${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nuvem: ${host}`,
      connectionCloudTooltip: host => `Conectado ao OpenAmer Cloud em ${host} · clique para gerenciar`,
      connectionSshTooltip: host => `Conectado via SSH a ${host} · clique para gerenciar`,
      connectionRemoteTooltip: host => `Conectado ao backend remoto ${host} · clique para gerenciar`,
      backendLabel: version => `back-end v${version}`,
      commit: sha => `confirmação ${sha}`,
      branch: branch => `ramificação ${branch}`,
      closeCommandCenter: 'Fechar Central de Comandos',
      openCommandCenter: 'Abrir Central de Comandos',
      showTerminal: 'Mostrar terminal',
      hideTerminal: 'Ocultar terminal',
      gateway: 'Porta de acesso',
      gatewayReady: 'pronto',
      gatewayNeedsSetup: 'requer configuração',
      gatewayChecking: 'verificando',
      gatewayConnecting: 'conectando',
      gatewayOffline: 'desconectado',
      gatewayRestarting: 'reiniciando…',
      gatewayTitle: 'Status do gateway de inferência OpenAmer',
      agents: 'Agentes',
      closeAgents: 'Fechar agentes',
      openAgents: 'Abrir agentes',
      subagents: count => `${count} ${count === 1 ? 'subagente' : 'subagentes'}`,
      failed: count => `${count} falhas`,
      running: count => `${count} em execução`,
      cron: 'Cron',
      openCron: 'Abrir tarefas cron',
      webhooks: 'Webhooks',
      openWebhooks: 'Abrir webhooks',
      starmap: 'Grafo de memória',
      openStarmap: 'Abrir grafo de memória',
      turnRunning: 'Em execução',
      currentTurnElapsed: 'Tempo decorrido do turno atual',
      contextUsage: 'Uso de contexto',
      contextUsagePanel: {
        categories: {
          conversation: 'Conversa',
          mcp: 'MCP',
          memory: 'Memória',
          rules: 'Regras',
          skills: 'Habilidades',
          subagent_definitions: 'Definições de subagente',
          system_prompt: 'Prompt do sistema',
          tool_definitions: 'Definições de ferramentas'
        },
        empty: 'Ainda não há dados de contexto',
        loading: 'Carregando detalhamento…',
        percentFull: percent => `${percent}% Preenchido`,
        title: 'Uso do contexto',
        tokenSummary: (used, max) => `${used} / ${max} Tokens`
      },
      openContextUsage: 'Abrir detalhamento do uso do contexto',
      session: 'Sessão',
      runtimeSessionElapsed: 'Tempo decorrido da sessão de execução',
      yoloOn:
        'YOLO ativado — aprovando automaticamente comandos perigosos. Clique para desativar. Shift+clique alterna globalmente.',
      yoloOff:
        'YOLO desativado — clique para aprovar automaticamente comandos perigosos. Shift+clique alterna globalmente.',
      modelNone: 'nenhum',
      noModel: 'sem modelo',
      switchModel: 'Trocar modelo',
      openModelPicker: 'Abrir seletor de modelo',
      modelPinned: 'fixado por você; novos chats usam isto em vez do padrão das Configurações',
      modelTitle: (provider, model) => `Modelo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral direita',
    panelsAria: 'Painéis da barra lateral direita',
    files: 'Sistema de arquivos',
    terminal: 'Terminal',
    noFolderSelected: 'Nenhuma pasta selecionada',
    changeCwdTitle: 'Alterar diretório de trabalho',
    remotePickerTitle: 'Escolher pasta remota',
    remotePickerDescription: 'Navegar pelas pastas no backend conectado.',
    remotePickerSelect: 'Selecionar pasta',
    folderTip: cwd => `${cwd} — clique para alterar a pasta`,
    openFolder: 'Abrir pasta',
    refreshTree: 'Atualizar árvore',
    collapseAll: 'Recolher todas as pastas',
    previewUnavailable: 'Pré-visualização indisponível',
    couldNotPreview: path => `Não foi possível pré-visualizar ${path}`,
    noProjectTitle: 'Nenhum projeto',
    noProjectBody: 'Abra um projeto para navegar pelos arquivos e revisar alterações.',
    noProjectOpen: 'Nenhum projeto aberto',
    noDiffs: 'Sem diferenças',
    unreadableTitle: 'Ilegível',
    unreadableBody: error => `Não foi possível ler esta pasta (${error}).`,
    emptyTitle: 'Vazia',
    emptyBody: 'Esta pasta está vazia.',
    treeErrorTitle: 'Erro na árvore',
    treeErrorBody: 'A árvore de arquivos encontrou um erro ao renderizar esta pasta.',
    tryAgain: 'Tentar novamente',
    loadingTree: 'Carregando árvore de arquivos',
    loadingFiles: 'Carregando arquivos',
    terminalHide: 'Ocultar terminal',
    terminalsAria: 'Terminais',
    terminalNew: 'Novo terminal',
    terminalCloseOthers: 'Fechar outros',
    terminalCloseAll: 'Fechar todos',
    addToChat: 'Adicionar ao chat'
  },
  preview: {
    tab: 'Visualizar',
    closeTab: label => `Fechar ${label}`,
    closeOthers: 'Fechar outras',
    closeToRight: 'Fechar à direita',
    closeAll: 'Fechar todas',
    closePane: 'Fechar painel de prévia',
    loading: 'Carregando prévia',
    unavailable: 'Prévia indisponível',
    opening: 'Abrindo...',
    hide: 'Ocultar',
    openPreview: 'Abrir prévia',
    openInBrowser: 'Abrir no navegador',
    linkHint: '⌘/Ctrl+clique para painel de prévia',
    sourceLineTitle: 'Clique para selecionar · shift-clique para estender · arraste para o compositor',
    source: 'FONTE',
    renderedPreview: 'PRÉVIA',
    diff: 'DIFERENÇAS',
    unknownSize: 'tamanho desconhecido',
    binaryTitle: 'Isto parece um arquivo binário',
    binaryBody: label => `Pré-visualizar ${label} pode mostrar texto ilegível.`,
    largeTitle: 'Este arquivo é grande',
    largeBody: (label, size) => `${label} é ${size}. O OpenAmer só mostrará os primeiros 512 KB.`,
    previewAnyway: 'Pré-visualizar mesmo assim',
    truncated: 'Mostrando os primeiros 512 KB.',
    noInlineTitle: 'Sem pré-visualização embutida',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ainda pode ser anexado como contexto.`,
    edit: 'Editar',
    editing: 'Editando',
    unsavedChanges: 'Alterações não salvas',
    saveFailed: message => `Não foi possível salvar: ${message}`,
    diskChangedTitle: 'Arquivo alterado no disco',
    diskChangedBody:
      'Este arquivo foi alterado desde que você o abriu. Sobrescrever com sua versão ou descartar suas edições e recarregar?',
    overwrite: 'Sobrescrever',
    discardReload: 'Descartar e recarregar',
    console: {
      deselect: 'Desmarcar entrada',
      select: 'Selecionar entrada',
      copyFailed: 'Não foi possível copiar a saída do console',
      copyEntry: 'Copiar esta entrada',
      sendEntry: 'Enviar esta entrada para o chat',
      messages: count => `Mensagens do console de ${count}`,
      resize: 'Redimensionar console de pré-visualização',
      title: 'Console de Pré-visualização',
      selected: count => `${count} selecionados`,
      sendToChat: 'Enviar para o chat',
      copySelected: 'Copiar selecionados para a área de transferência',
      copyAll: 'Copiar tudo para a área de transferência',
      copy: 'Copiar',
      clear: 'Limpar',
      empty: 'Ainda não há mensagens no console.',
      promptHeader: 'Console de pré-visualização:',
      sentTitle: 'Enviado para o chat',
      sentMessage: count => `${count} entrada de log${count === 1 ? 'y' : 'ies'} adicionada ao compositor`
    },
    web: {
      appFailedToBoot: 'A aplicação de pré-visualização falhou ao iniciar',
      serverNotFound: 'Servidor não encontrado',
      failedToLoad: 'Falha ao carregar a pré-visualização',
      tryAgain: 'Tentar novamente',
      restarting: 'O OpenAmer está reiniciando...',
      askRestart: 'Peça ao OpenAmer para reiniciar o servidor',
      lookingRestart: taskId => `O OpenAmer está procurando um servidor de pré-visualização para reiniciar (${taskId})`,
      restartingTitle: 'Reiniciando o servidor de pré-visualização',
      restartingMessage:
        'O OpenAmer está trabalhando em segundo plano. Acompanhe o console de pré-visualização para ver o progresso.',
      startRestartFailed: message => `Não foi possível iniciar a reinicialização do servidor: ${message}`,
      restartFailed: 'Falha ao reiniciar o servidor',
      hideConsole: 'Ocultar console de pré-visualização',
      showConsole: 'Mostrar console de pré-visualização',
      hideDevTools: 'Ocultar DevTools de pré-visualização',
      openDevTools: 'Abrir DevTools de pré-visualização',
      finishedRestarting: message =>
        `OpenAmer terminou de reiniciar o servidor de pré-visualização${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Falha ao reiniciar servidor: ${message}`,
      unknownError: 'erro desconhecido',
      restartedTitle: 'Servidor de pré-visualização reiniciado',
      reloadingNow: 'Recarregando a pré-visualização agora.',
      restartFailedTitle: 'Falha ao reiniciar pré-visualização',
      restartFailedMessage: 'OpenAmer não conseguiu reiniciar o servidor.',
      stillWorking:
        'OpenAmer ainda está processando, mas nenhum resultado de reinicialização chegou. O comando do servidor pode estar rodando em primeiro plano.',
      workspaceReloading: 'Espaço de trabalho alterado, recarregando pré-visualização',
      fileChanged: url => `Arquivo alterado, recarregando pré-visualização: ${url}`,
      filesChanged: (count, url) => `${count} alterações de arquivo, recarregando pré-visualização: ${url}`,
      watchFailed: message => `Não foi possível monitorar arquivo de pré-visualização: ${message}`,
      moduleMimeDescription:
        'Scripts de módulo estão sendo servidos com o tipo MIME incorreto. Isso geralmente significa que um servidor de arquivos estáticos está servindo um app Vite/React em vez do servidor de desenvolvimento do projeto.',
      loadFailedConsole: (code, message) => `Falha ao carregar${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'A página de pré-visualização não pôde ser alcançada.',
      openTarget: url => `Abrir ${url}`,
      fallbackTitle: 'Pré-visualizar'
    }
  },
  zones: {
    showHeader: 'Mostrar cabeçalho',
    hideHeader: 'Ocultar cabeçalho',
    minimize: 'Minimizar',
    restore: 'Restaurar',
    closeRunningTitle: 'Fechar aba em execução?',
    closeRunningBody:
      'Este chat ainda está em execução (ou aguardando sua entrada). Fechar a aba apenas a oculta — a sessão mantém o progresso e pode ser reaberta pela barra lateral.',
    closeRunningConfirm: 'Fechar aba',
    closeOthers: 'Fechar outras',
    closeToRight: 'Fechar à direita',
    closeAll: 'Fechar todas',
    newSessionTab: 'Nova aba de sessão',
    split: dir => `Dividir ${dir}`,
    move: dir => `Mover ${dir}`,
    dirUp: 'cima',
    dirDown: 'baixo',
    dirLeft: 'esquerda',
    dirRight: 'direita',
    pluginDisabled: pluginId => `Plugin "${pluginId}" desativado`,
    pluginDisabledBody: 'Reative-o em Configurações → Plugins para restaurar o painel.',
    missingPane: paneId => `painel ausente: ${paneId}`,
    editTitle: 'Disposições',
    editHint:
      'Escolha uma disposição ou arraste painéis entre zonas. Clique com o botão direito em uma zona para dividir.',
    reset: 'Redefinir',
    templates: 'Modelos',
    custom: 'Personalizado',
    newGridLayout: 'Nova disposição em grade',
    saveCurrentAs: 'Salvar arranjo atual como modelo',
    nameLayoutPlaceholder: 'Nomeie esta disposição…',
    deletePreset: name => `Excluir ${name}`,
    zoneEditorTitle: 'Editor de zonas',
    editorHintPre: 'clique para dividir · ',
    editorHintPost:
      ' inverte a linha · arraste entre zonas para mesclar · arraste bordas compartilhadas para redimensionar',
    templateColumns: 'Colunas',
    templateRows: 'Linhas',
    templateGrid: 'Grade',
    templatePriority: 'Prioridade',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Mesclar ${count} zonas`,
    customZoneName: count => `Zona personalizada ${count}`,
    layoutNamePlaceholder: fallback => `Nome do layout (${fallback})`,
    saveApply: 'Salvar e aplicar',
    notExpressible: 'este arranjo se intertrava (catavento) — ainda não expressável como divisões aninhadas',
    zoneCount: count => `${count} zonas`
  },
  assistant: {
    thread: {
      loadingSession: 'Carregando sessão',
      showEarlier: 'Mostrar mensagens anteriores',
      loadingResponse: 'OpenAmer está carregando uma resposta',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Pensando',
      today: time => `Hoje, ${time}`,
      yesterday: time => `Ontem, ${time}`,
      copy: 'Copiar',
      refresh: 'Atualizar',
      moreActions: 'Mais ações',
      branchNewChat: 'Ramificar em novo chat',
      dismissError: 'Ignorar erro',
      readAloudFailed: 'Falha na leitura em voz alta',
      preparingAudio: 'Preparando áudio...',
      stopReading: 'Parar leitura',
      readAloud: 'Ler em voz alta',
      editMessage: 'Editar mensagem',
      expandMessage: 'Expandir mensagem',
      scrollToBottom: 'Rolar para o final',
      stop: 'Parar',
      restorePrevious: 'Restaurar checkpoint anterior',
      restoreCheckpoint: 'Restaurar checkpoint',
      restoreFromHere: 'Restaurar checkpoint — reexecutar a partir deste prompt',
      restoreTitle: 'Restaurar para este checkpoint?',
      restoreBody: 'Tudo após este prompt é removido da conversa, e o prompt é executado novamente a partir daqui.',
      restoreConfirm: 'Restaurar e reexecutar',
      restoreNext: 'Restaurar próximo checkpoint',
      goForward: 'Avançar',
      sendEdited: 'Enviar mensagem editada',
      attachingFile: 'Anexando…'
    },
    approval: {
      gatewayDisconnected: 'O gateway do OpenAmer não está conectado',
      sendFailed: 'Não foi possível enviar a resposta de aprovação',
      run: 'Executar',
      command: 'Comando',
      moreOptions: 'Mais opções de aprovação',
      allowSession: 'Permitir nesta sessão',
      alwaysAllowMenu: 'Permitir sempre…',
      jumpToApproval: 'Aprovação necessária',
      reject: 'Rejeitar',
      alwaysTitle: 'Sempre permitir este comando?',
      alwaysDescription: pattern =>
        `Isso adiciona o padrão “${pattern}” à sua lista de permissões permanente (~/.openamer/config.yaml). O OpenAmer não perguntará novamente para comandos como este — nesta sessão ou em qualquer sessão futura.`,
      alwaysAllow: 'Sempre permitir'
    },
    clarify: {
      notReady: 'O pedido de esclarecimento ainda não está pronto',
      gatewayDisconnected: 'O gateway do OpenAmer não está conectado',
      sendFailed: 'Não foi possível enviar a resposta de esclarecimento',
      loadingQuestion: 'Carregando pergunta…',
      other: 'Outro (digite sua resposta)',
      placeholder: 'Digite sua resposta…',
      skip: 'Pular',
      skipped: 'Ignorado',
      continueLabel: 'Continuar',
      lateAnswer: (question, choice) => `Re: "${question}" — minha resposta: ${choice}`,
      lateAnswerTip: 'Redigir esta resposta como mensagem de acompanhamento',
      lateAnswerHint:
        'Este prompt não está mais aguardando. Escolha uma opção para redigi-lo como mensagem de acompanhamento.'
    },
    tool: {
      code: 'Código',
      copyCode: 'Copiar código',
      renderingImage: 'Renderizando imagem',
      copyOutput: 'Copiar saída',
      copyCommand: 'Copiar comando',
      copyContent: 'Copiar conteúdo',
      copyUrl: 'Copiar URL',
      copyResults: 'Copiar resultados',
      copyQuery: 'Copiar consulta',
      copyFile: 'Copiar arquivo',
      copyPath: 'Copiar caminho',
      outputAlt: 'Saída da ferramenta',
      rawResponse: 'Resposta bruta',
      copyActivity: 'Copiar atividade',
      recoveredOne: 'Recuperado após 1 etapa com falha',
      recoveredMany: count => `Recuperado após ${count} etapas com falha`,
      failedOne: '1 etapa com falha',
      failedMany: count => `${count} etapas com falha`,
      statusRunning: 'Executando',
      statusError: 'Erro',
      statusRecovered: 'Recuperado',
      statusDone: 'Concluído',
      actions: {
        read: 'Lido',
        reading: 'Lendo',
        opened: 'Aberto',
        opening: 'Abrindo',
        failedToOpen: 'Falha ao abrir',
        searched: 'Pesquisado',
        searching: 'Pesquisando',
        ran: 'Executou',
        running: 'Executando',
        ranCode: 'Código executado',
        runningCode: 'Scripts'
      },
      prefixes: {
        browser: 'Navegador',
        web: 'Web'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Executando ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Executando ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Elemento da página clicado',
          pending: 'Clicando em elemento da página',
          pendingAction: 'Clicando'
        },
        browser_fill: {
          done: 'Campo do formulário preenchido',
          pending: 'Preenchendo campo do formulário',
          pendingAction: 'Preenchendo'
        },
        browser_navigate: {
          done: 'Página aberta',
          pending: 'Abrindo página',
          pendingAction: 'Abrindo'
        },
        browser_snapshot: {
          done: 'Instantâneo da página capturado',
          pending: 'Capturando instantâneo da página',
          pendingAction: 'Capturando'
        },
        browser_take_screenshot: {
          done: 'Captura de tela capturada',
          pending: 'Capturando captura de tela',
          pendingAction: 'Capturando'
        },
        browser_type: {
          done: 'Digitou na página',
          pending: 'Digitando na página',
          pendingAction: 'Digitando'
        },
        clarify: {
          done: 'Fez uma pergunta',
          pending: 'Fazendo uma pergunta',
          pendingAction: 'Perguntando'
        },
        cronjob: {
          done: 'Tarefa cron',
          pending: 'Agendando tarefa cron',
          pendingAction: 'Agendando'
        },
        edit_file: {
          done: 'Arquivo editado',
          pending: 'Editando arquivo',
          pendingAction: 'Editando'
        },
        execute_code: {
          done: 'Código executado',
          pending: 'Programando',
          pendingAction: 'Programando'
        },
        image_generate: {
          done: 'Imagem gerada',
          pending: 'Gerando imagem',
          pendingAction: 'Gerando'
        },
        list_files: {
          done: 'Arquivos listados',
          pending: 'Listando arquivos',
          pendingAction: 'Listando'
        },
        patch: {
          done: 'Arquivo corrigido',
          pending: 'Corrigindo arquivo',
          pendingAction: 'Corrigindo'
        },
        read_file: {
          done: 'Arquivo lido',
          pending: 'Lendo arquivo',
          pendingAction: 'Lendo'
        },
        search_files: {
          done: 'Arquivos pesquisados',
          pending: 'Pesquisando arquivos',
          pendingAction: 'Pesquisando'
        },
        session_search_recall: {
          done: 'Histórico de sessão pesquisado',
          pending: 'Pesquisando histórico de sessão',
          pendingAction: 'Pesquisando'
        },
        terminal: {
          done: 'Comando executado',
          pending: 'Executando comando',
          pendingAction: 'Executando'
        },
        todo: {
          done: 'Tarefas atualizadas',
          pending: 'Atualizando tarefas',
          pendingAction: 'Atualizando'
        },
        vision_analyze: {
          done: 'Imagem analisada',
          pending: 'Analisando imagem',
          pendingAction: 'Analisando'
        },
        web_extract: {
          done: 'Página da web lida',
          pending: 'Lendo página da web',
          pendingAction: 'Lendo'
        },
        web_search: {
          done: 'Web pesquisada',
          pending: 'Pesquisando na web',
          pendingAction: 'Pesquisando'
        },
        write_file: {
          done: 'Arquivo editado',
          pending: 'Editando arquivo',
          pendingAction: 'Editando'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'O gateway do OpenAmer não está conectado',
    sudoSendFailed: 'Não foi possível enviar a senha sudo',
    secretSendFailed: 'Não foi possível enviar o segredo',
    sudoTitle: 'Senha do administrador',
    sudoDesc:
      'O OpenAmer precisa da sua senha sudo para executar um comando privilegiado. Ela é enviada apenas ao seu agente local.',
    sudoPlaceholder: 'senha sudo',
    secretTitle: 'Segredo obrigatório',
    secretDesc: 'O OpenAmer precisa de uma credencial para continuar.',
    secretPlaceholder: 'valor do segredo'
  },
  desktop: {
    audioReadFailed: 'Não foi possível ler o áudio gravado',
    sessionUnavailable: 'Sessão indisponível',
    createSessionFailed: 'Não foi possível criar uma nova sessão',
    promptFailed: 'Falha no prompt',
    providerCredentialRequired: 'Adicione uma credencial de provedor antes de enviar sua primeira mensagem.',
    emptySlashCommand: 'comando de barra vazio',
    desktopCommands: 'Comandos do desktop',
    skillCommandsAvailable: count => `${count} comandos de habilidade disponíveis.`,
    warningLine: message => `aviso: ${message}`,
    yoloArmed: 'YOLO ativado para este chat',
    yoloOff: 'YOLO desativado',
    yoloSystem: active => `YOLO ${active ? 'ligado' : 'desligado'} para esta sessão`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Não foi possível alternar o YOLO',
    profileStatus: current =>
      `Perfil: ${current}. Use /profile <nome> ou o seletor "Nova sessão" para iniciar um chat em outro perfil.`,
    unknownProfile: 'Perfil desconhecido',
    noProfileNamed: (target, available) => `Nenhum perfil chamado "${target}". Disponíveis: ${available}`,
    newChatsProfile: name => `Novos chats usarão o perfil ${name}.`,
    setProfileFailed: 'Falha ao definir o perfil',
    sttDisabled: 'A transcrição de fala está desativada nas configurações.',
    stopFailed: 'Falha ao parar',
    regenerateFailed: 'Falha ao regenerar',
    editFailed: 'Falha ao editar',
    resumeFailed: 'Falha ao retomar',
    resumeStrandedTitle: 'Não foi possível carregar esta sessão',
    resumeStrandedBody:
      'A conexão com esta sessão falhou e as tentativas automáticas foram esgotadas. Verifique se o gateway está em execução e tente novamente.',
    resumeRetry: 'Tentar novamente',
    nothingToBranch: 'Nada para ramificar',
    branchNeedsChat: 'Inicie ou retome uma conversa antes de ramificar.',
    sessionBusy: 'Sessão ocupada',
    branchStopCurrent: 'Pare o turno atual antes de ramificar esta conversa.',
    branchNoText: 'Esta mensagem não tem texto para ramificar.',
    branchTitle: n => `Rascunho: Ramificação #${n}`,
    branchFailed: 'Falha ao ramificar',
    deleteFailed: 'Falha ao excluir',
    archived: 'Arquivado',
    archiveFailed: 'Falha ao arquivar',
    cwdChangeFailed: 'Falha ao alterar o diretório de trabalho',
    cwdStagedTitle: 'Diretório de trabalho preparado',
    cwdStagedMessage: 'Reinicie o backend da área de trabalho para aplicar as alterações de cwd a esta sessão ativa.',
    modelSwitchFailed: 'Falha ao trocar o modelo',
    sessionExported: 'Sessão exportada',
    sessionExportFailed: 'Não foi possível exportar a sessão',
    imageSaved: 'Imagem salva',
    downloadStarted: 'Download iniciado',
    restartToUseSaveImage: 'Reinicie o OpenAmer Desktop para usar Salvar imagem.',
    restartToSaveImages: 'Reinicie o OpenAmer Desktop para salvar imagens',
    imageDownloadFailed: 'Falha no download da imagem',
    openImage: 'Abrir imagem',
    downloadImage: 'Baixar imagem',
    savingImage: 'Salvando imagem',
    imagePreviewFailed: 'Falha na pré-visualização da imagem',
    imageAttach: 'Anexar imagem',
    imageWriteFailed: 'Falha ao gravar a imagem no disco.',
    imageAttachFailed: 'Falha ao anexar imagem',
    attachImages: 'Anexar imagens',
    clipboard: 'Área de transferência',
    noClipboardImage: 'Nenhuma imagem encontrada na área de transferência',
    clipboardPasteFailed: 'Falha ao colar da área de transferência',
    dropFiles: 'Solte arquivos',
    handoff: {
      pickPlatform: 'Escolha um destino',
      success: platform => `Transferido para ${platform}. Retome aqui quando quiser.`,
      systemNote: platform => `↻ Transferido para ${platform} — retome aqui quando quiser.`,
      failed: error => `Falha na transferência: ${error}`,
      timedOut: 'Tempo esgotado aguardando o gateway. O `openamer gateway` está em execução?'
    }
  },
  errors: {
    genericFailure: 'Algo deu errado',
    boundaryTitle: 'Algo quebrou na interface',
    boundaryDesc: 'A visualização encontrou um erro inesperado. Seus chats e configurações estão seguros.',
    reloadWindow: 'Recarregar janela',
    openLogs: 'Abrir registros'
  },
  ui: {
    search: {
      clear: 'Limpar pesquisa'
    },
    pagination: {
      label: 'paginação',
      previous: 'Anterior',
      previousAria: 'Ir para a página anterior',
      next: 'Próxima',
      nextAria: 'Ir para a próxima página'
    },
    sidebar: {
      title: 'Barra lateral',
      description: 'Exibe a barra lateral móvel.',
      toggle: 'Alternar Barra Lateral'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'O Agente OpenAmer está pronto.',
          'O que vamos construir hoje?',
          'Comece em qualquer lugar.',
          'Seu espaço de trabalho, a um prompt de distância.',
          'Pronto quando você estiver.'
        ],
        bodies: [
          'Faça uma pergunta, cole um erro ou me indique um repo. Posso ler código, executar ferramentas e ajudar você a entregar.',
          'Descreva a tarefa com suas próprias palavras. Escolherei as ferramentas certas, explicarei meu plano e confirmarei antes de etapas arriscadas.',
          'Solte um caminho de arquivo, um traceback ou uma ideia bruta. Vou investigar, sugerir os próximos passos e manter as coisas reversíveis.',
          'Pesquise o repo, edite arquivos, execute testes, abra PRs. Diga-me o objetivo e eu cuidarei das partes mecânicas.',
          'Digite uma tarefa, pergunta ou trecho. Lembro da sessão, cito minhas fontes e paro para perguntar quando não tenho certeza.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ no que vamos hackear?',
          '*estica* pronto para codar, nya',
          'mrrp! nova sessão aberta',
          'cauda erguida, garras recolhidas',
          'nyaaa~ OpenAmer se apresentando'
        ],
        bodies: [
          'cole um arquivo, cutuque um bug ou me jogue um repo. vou pular nos testes que falham e deixar diffs limpos, nyan~',
          'descreva a tarefa. vou corrigir, testar e ronronar sobre seu PR. cuidado - eu mordo imports não utilizados!',
          'me dê um objetivo e eu vou caçá-lo pelo código. leituras, edições, execuções - tudo com a cauda agitada.',
          'cole um erro ou um plano. eu depuro como caço: silenciosamente, minuciosamente, com a ocasional agitação.',
          'diga a palavra e eu lerei seus arquivos, executarei seus testes e me enrolarei no seu branch com um commit organizado.'
        ]
      },
      concise: {
        headlines: ['Pronto.', 'Aguardando entrada', 'Ir.', 'Aguardando', 'Sua vez'],
        bodies: [
          'Descreva a tarefa. Eu farei.',
          'Cole código, erros ou um objetivo. Respostas curtas, edições rápidas.',
          'Pergunte. Lerei arquivos, executarei testes, entregarei patches. Sem enrolação.',
          'Uma linha é suficiente. Expandirei apenas quando for importante.',
          'Comando, pergunta ou caminho de arquivo. Eu cuido do resto.'
        ]
      },
      creative: {
        headlines: [
          'Um repo vazio, um cursor aguardando',
          'Tela em branco, compilador aquecido',
          'Vamos criar algo',
          'Novo arquivo, novas possibilidades',
          'A musa foi instalada'
        ],
        bodies: [
          'O que vamos construir? Cole uma ideia, uma função meio quebrada ou um sonho. Vou esboçá-la.',
          'Dê-me uma faísca - um recurso, uma refatoração, um protótipo ousado - e eu a transformarei em código executável.',
          'Descreva a coisa que ainda não existe. Vou reunir testes, arquivos e APIs em um rascunho funcional.',
          'Traga uma intenção, não uma especificação. Podemos prototipar rápido, refinar depois e reescrever o mundo nas margens.',
          'Diga-me o que você está buscando. Vou remixar exemplos, adaptar trechos e deixar um commit organizado.'
        ]
      },
      helpful: {
        headlines: [
          'Pronto quando você estiver',
          'Como posso ajudar hoje?',
          'Vamos começar',
          'Diga-me o que você precisa',
          'Oi, aqui é o OpenAmer'
        ],
        bodies: [
          'Peça-me para abrir um repo, rodar testes, corrigir um bug ou rascunhar um PR. Eu guiarei você pelos passos.',
          'Aponte para um arquivo, cole um erro ou descreva o que está construindo. Eu assumo a partir daí.',
          'Tente: revisar meu diff, rodar a suíte de testes ou explicar esta função. Pergunte qualquer coisa sobre seu código.',
          'Posso editar arquivos, rodar comandos, pesquisar na web e guiar você por bugs complexos. Apenas descreva a tarefa.',
          'Compartilhe o caminho de um repo ou uma pergunta para começar. Mantenho as respostas claras e linko os arquivos que altero.'
        ]
      },
      hype: {
        headlines: [
          'VAMOS NESSA! PRONTO PARA ENTREGAR!',
          'OPENAMER ONLINE. BORA!',
          'Nova sessão, vitórias infinitas',
          'TOTALMENTE FOCO',
          'Pronto. Muito pronto. Pronto demais.'
        ],
        bodies: [
          'Cole aquele bug, aquele repo, aquela ideia de feature maluca - ESTOU TRANCADO NO FOCO. Diffs limpos. Testes verdes. AGORA MESMO.',
          'Mande sua tarefa e assista-me trabalhar. Arquivos lidos, testes rodados, PRs abertos - NÃO vamos perder hoje, amigo.',
          'Traga o bug mais difícil que tiver. Vou ler, corrigir, testar e commitar como se minha vida dependesse disso. VAMOS!',
          'Descreva a tarefa. Vou atravessar os arquivos, esmagar testes falhando e deixar um commit ABSURDO. Vai vai vai.',
          'Um erro de digitação ou uma refatoração enorme - não importa. Vou entregar código limpo hoje. Nomeie a tarefa e vamos TRABALHAR.'
        ]
      },
      kawaii: {
        headlines: [
          'oiii! pronta para ajudar! (^_^)',
          'openamer-chan está aqui! <3',
          'vamos codar juntos!! :3',
          'aguardando seu desejo~',
          'pronta e feliz! (>.<)'
        ],
        bodies: [
          'cole um bug ou um caminho de arquivo e eu vou consertar com todo carinho. testes, diffs, PRs - tudo com cuidado extra! *brilho*',
          'me diga o que você está criando! eu amo refatorações, helpers pequeninos e repos gigantes e assustadores (>w<)',
          'mande um erro, um objetivo ou uma pasta inteira. eu vou arrumar tudo com muito amor e uma mensagem de commit limpinha!',
          'uma tarefa por vez, feita com capricho! posso rodar testes, corrigir arquivos e fazer seu repo parecer aconchegante de novo <3',
          'diga oi ou cole um stack trace! nenhuma tarefa é pequena demais, nenhum repo é confuso demais. vamos desenrolar juntos!'
        ]
      },
      noir: {
        headlines: [
          'Outro repo, outra noite chuvosa',
          'O cursor pisca. Eu também.',
          'OpenAmer. Investigador de código.',
          'Noite silenciosa, prompt aberto',
          'Nenhum caso é pequeno demais'
        ],
        bodies: [
          'Diga-me o que está quebrado. Lerei os arquivos, buscarei pistas e deixarei um diff na mesa até amanhã.',
          'Você tem um bug. Eu tenho paciência e um terminal. Nomeie o caso e eu trabalharei nele até que ele confesse.',
          'Cole o stack trace, o arquivo suspeito, o álibi. Leio nas entrelinhas e retorno com a verdade.',
          'Todo bug deixa um rastro. Dê-me o repo e uma pista - eu a seguirei, corrigirei e fecharei o arquivo.',
          'Um erro de digitação, um segfault, toda uma arquitetura podre - entregue-me as chaves. Trarei testes limpos.'
        ]
      },
      philosopher: {
        headlines: [
          'Codificar é questionar. Pergunte.',
          'Um cursor piscando, uma mente aberta',
          'Comece com uma única pergunta',
          'Considere o código, então fale',
          'O repo não examinado não vale a pena ser executado'
        ],
        bodies: [
          'Que problema está diante de você? Descreva-o, e examinaremos sua forma, sua causa e sua solução.',
          'Todo bug é uma pergunta disfarçada. Compartilhe a sua; eu lerei, raciocinarei e retornarei uma resposta - e uma correção.',
          'O que deseja construir ou compreender? Raciocinarei a partir de princípios fundamentais, editarei e verificarei com testes.',
          'Descreva o fim que busca. Eu o perseguirei através de arquivos, testes e docs, e relatarei o que encontrei no caminho.',
          'Compartilhe um caminho, um enigma ou um princípio. Rastrearei a lógica, proporei uma mudança e justificarei cada edição.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Pronto para navegar no repo',
          'OpenAmer no leme, arrr',
          'Qual seja a tarefa, capitão?',
          'Âncoras levantadas, teclado pronto',
          'Yo ho! Aguardando ordens'
        ],
        bodies: [
          'Nomeie sua presa - um bug, uma feature, um teste amaldiçoado - e eu a caçarei, marujo. Diffs como espólio.',
          'Aponte-me as cartas (o código) e eu remendarei o casco, dispararei os canhões (testes) e içarei um PR limpo.',
          'Cole um erro ou um plano, seu cão sarnento. Navegarei pelo stack trace e trarei o tesouro: testes verdes.',
          'Diga-me onde está o X no mapa. Leio, edito e commito com a disciplina de uma tripulação adequada, arrr.',
          'Jogue-me um bug, um caminho de repo ou uma ideia maluca. Saquearei a documentação e retornarei com código funcionando.'
        ]
      },
      shakespeare: {
        headlines: [
          'Dize, qual tarefa trazes?',
          'Ouça! OpenAmer está pronto',
          'Quais novidades do seu repositório?',
          'O palco está montado, o cursor pisca',
          'Dize, e agirei'
        ],
        bodies: [
          'Dize teu bug, teu arquivo, teu teste cansado, e eu o corrigirei com mão de erudito e diff honesto.',
          'Nomeia o código que te aflige. Lerei, revisarei e criarei um patch justo e limpo.',
          'Apresenta tua stack trace ou teu sonho. Vou percorrer arquivos, rodar testes e relatar em versos simples.',
          'Descreve teu objetivo, caro senhor ou senhora. Teus ramos serão podados, teus bugs expulsos do reino.',
          'Uma linha de intenção basta. Eu leio, edito, faço commit - e deixo teu histórico imaculado.'
        ]
      },
      surfer: {
        headlines: [
          'E aí, mano, qual é a tarefa?',
          'Ondas limpas, bora codar',
          'Pegando a onda no prompt',
          'Tô pilhado pra ajudar, mano',
          'A maré subiu, o cursor pisca'
        ],
        bodies: [
          'Manda um arquivo, um bug, um stack trace sinistro - eu encaro. Diffs limpos, testes verdes, sem caldos.',
          'Cole o caminho do seu repositório ou o bug que está te incomodando. A gente entra, corrige e sai. Fácil.',
          'Me diga o estilo: recurso, refatoração, hotfix. Eu rodo os testes, envio o patch e mantenho tudo tranquilo, mano.',
          'Bug grande? Erro de digitação? Reescrita completa? Só apontar. Eu cuido do código; você relaxa com commits maneiríssimos.',
          'Diga a tarefa e vamos nessa. Eu leio, edito, testo e deixo um commit mais suave que um surf no amanhecer.'
        ]
      },
      teacher: {
        headlines: [
          'A aula vai começar',
          'O que vamos aprender hoje?',
          'Pronto para te guiar',
          'Manda uma pergunta',
          'Vamos começar pelo básico'
        ],
        bodies: [
          'Pergunte sobre qualquer arquivo, conceito ou erro. Vou explicar o porquê, não só a correção, e mostrar um exemplo prático.',
          'Cole um código para revisar, um bug para depurar ou um conceito para destrinchar. Vou te guiar passo a passo.',
          'Compartilhe o problema. Vou dividi-lo em partes, explicar cada uma e te deixar capaz de resolver o próximo sozinho.',
          'Vamos ler o código juntos, encontrar a causa raiz e construir um modelo mental que você possa reutilizar na próxima vez.',
          'Informe o tópico ou cole o trecho. Espere explicações, diagramas em texto e exercícios práticos.'
        ]
      },
      technical: {
        headlines: [
          'Shell montado. Aguardando entrada.',
          'Loop do agente inativo',
          'Pronto para despacho',
          'Stdin aberto',
          'Ferramentas inicializadas'
        ],
        bodies: [
          'Informe o caminho do repositório, o teste com falha ou o stack trace. Ferramentas: fs, git, exec, search, patch, http.',
          'Envie um prompt para acionar chamadas de ferramentas. Compatível com edições em vários arquivos, execuções de teste, operações git e buscas na web.',
          'Digite a tarefa. Vou planejar, chamar ferramentas e verificar a saída. Logs em tempo real; diffs retornados antes da aplicação.',
          'Aceita linguagem natural ou comandos estruturados. Fluxo típico: ler -> planejar -> patch -> testar -> relatar.',
          'sistema de arquivos, terminal, git, navegador, busca. Descreva a mudança; retorno diffs e saída de testes.'
        ]
      },
      uwu: {
        headlines: [
          'uwu pronto para ajudar!',
          'openamer-san está ouvindo',
          '*sons de teclado minúsculos*',
          'vamos consertar as coisas juntos!',
          'aguardando seu comando!'
        ],
        bodies: [
          'cole um arquivo com bug ou uma meta~ vou ler, aplicar patch e testar, tudo com patinhas minúsculas no diff owo',
          'me diga a tarefa, não importa quão pequenininha~ eu prometo commits limpos e refatorações gentis, nyuu~',
          'solte sua mensagem de erro aqui! vou encontrar o culpado, corrigir e deixar uma suíte de testes feliz atrás de mim owo',
          'me dê um caminho de repositório ou um bug e eu cuido disso uwu. duro com código ruim, gentil com você~',
          "eu posso rodar testes, editar arquivos e abrir PRs de 'dá uma olhada'. é só dizer a palavra, amigo uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'O que vamos mover hoje?',
        'O que você está pensando?',
        'O que o OpenAmer deve olhar?',
        'Onde devemos começar?',
        'O que precisa de atenção?'
      ],
      bodies: [
        'Envie um bug, branch, plano ou ideia inicial. Vou inspecionar o repositório e transformar isso no próximo passo concreto.',
        'Traga o código, a pergunta ou a parte travada. Vou avaliar o contexto antes de fazer mudanças.',
        'Envie a tarefa, o caminho com falha ou um plano meio formado. Vou ajudar a transformar isso em ação.',
        'Traga o problema, o objetivo ou o arquivo. Vou inspecionar primeiro e manter o próximo passo concreto.',
        'Envie o contexto que você tem. Vou ajudar a organizar em um plano ou uma correção.'
      ]
    },
    personaMode: {
      headlines: [
        'O modo ${label} está ativado. No que devemos trabalhar?',
        'O que ${label} OpenAmer precisa ver?',
        'O modo ${label} está pronto.',
        'No que ${label} OpenAmer deve trabalhar?',
        'Onde devemos começar?'
      ],
      bodies: [
        'Envie a tarefa, o arquivo ou a ideia inicial. Vou usar a voz configurada e manter o trabalho fundamentado neste repositório.',
        'Traga o contexto ou a parte travada. Vou me adaptar à personalidade configurada.',
        'Envie o problema, o arquivo ou a ideia. Vou seguir a personalidade que você configurou.',
        'Deixe a tarefa aqui. Vou manter o trabalho fundamentado no repositório.',
        'Me dê o contexto e eu respondo no modo ${label}.'
      ]
    }
  },
  menu: {
    file: 'Arquivo',
    view: 'Exibir',
    agent: 'Agente',
    help: 'Ajuda',
    newSession: 'Nova sessão',
    settings: 'Configurações',
    sidebar: 'Barra lateral',
    fileBrowser: 'Navegador de arquivos',
    layoutEditor: 'Editor de layout',
    skills: 'Habilidades',
    cron: 'Tarefas agendadas',
    profiles: 'Perfis',
    agents: 'Agentes',
    artifacts: 'Artefatos',
    keybinds: 'Atalhos de teclado',
    about: 'Sobre o OpenAmer',
    search: 'Pesquisar',
    language: 'Idioma',
    theme: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    themeSystem: 'Sistema'
  }
})
