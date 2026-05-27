export interface RequisitoFuncional {
  id: string;
  titulo: string;
  descricao: string;
  prioridade: 'Alta' | 'Média' | 'Baixa';
}

export interface RequisitoNaoFuncional {
  id: string;
  categoria: string;
  descricao: string;
}

export interface RegraDeNegocio {
  id: string;
  titulo: string;
  descricao: string;
}

export interface Ator {
  nome: string;
  tipo: 'Primário' | 'Secundário';
  descricao: string;
}

export interface CasoDeUso {
  id: string;
  nome: string;
  ator: string;
  descricao: string;
  preCondicao: string;
  posCondicao: string;
}

export interface SugestaoTela {
  nome: string;
  descricao: string;
  componentes: string[];
}

export interface DocumentacaoTecnica {
  requisitosFuncionais: RequisitoFuncional[];
  requisitosNaoFuncionais: RequisitoNaoFuncional[];
  regrasDeNegocio: RegraDeNegocio[];
  atores: Ator[];
  casosDeUso: CasoDeUso[];
  sugestoesDeTelas: SugestaoTela[];
}

export const mockDocumentacao: DocumentacaoTecnica = {
  requisitosFuncionais: [
    {
      id: 'RF01',
      titulo: 'Cadastro de Clientes',
      descricao: 'O sistema deve permitir o cadastro completo de clientes com nome, telefone, e-mail e histórico de atendimentos.',
      prioridade: 'Alta',
    },
    {
      id: 'RF02',
      titulo: 'Agendamento de Horários',
      descricao: 'O cliente deve poder agendar horários disponíveis escolhendo o barbeiro, serviço e data/hora desejada.',
      prioridade: 'Alta',
    },
    {
      id: 'RF03',
      titulo: 'Gestão de Serviços',
      descricao: 'O administrador deve poder cadastrar, editar e remover serviços oferecidos pela barbearia com nome, duração e preço.',
      prioridade: 'Alta',
    },
    {
      id: 'RF04',
      titulo: 'Cancelamento e Reagendamento',
      descricao: 'O cliente deve poder cancelar ou reagendar um compromisso com no mínimo 2 horas de antecedência.',
      prioridade: 'Média',
    },
    {
      id: 'RF05',
      titulo: 'Notificações por WhatsApp/E-mail',
      descricao: 'O sistema deve enviar confirmações e lembretes automáticos de agendamento 24h e 1h antes do horário marcado.',
      prioridade: 'Média',
    },
    {
      id: 'RF06',
      titulo: 'Painel do Barbeiro',
      descricao: 'Cada barbeiro deve ter acesso a uma visão diária e semanal de sua agenda com status de cada atendimento.',
      prioridade: 'Alta',
    },
    {
      id: 'RF07',
      titulo: 'Relatórios Financeiros',
      descricao: 'O administrador deve poder visualizar relatórios de faturamento por período, por barbeiro e por serviço.',
      prioridade: 'Baixa',
    },
    {
      id: 'RF08',
      titulo: 'Avaliação de Atendimento',
      descricao: 'Após o atendimento, o cliente deve poder avaliar o barbeiro com uma nota de 1 a 5 e deixar um comentário.',
      prioridade: 'Baixa',
    },
  ],

  requisitosNaoFuncionais: [
    {
      id: 'RNF01',
      categoria: 'Desempenho',
      descricao: 'O sistema deve responder a qualquer requisição em no máximo 2 segundos sob carga normal de até 500 usuários simultâneos.',
    },
    {
      id: 'RNF02',
      categoria: 'Disponibilidade',
      descricao: 'O sistema deve ter disponibilidade mínima de 99,5% (uptime), com janelas de manutenção programadas fora do horário de pico.',
    },
    {
      id: 'RNF03',
      categoria: 'Segurança',
      descricao: 'Todas as senhas devem ser armazenadas com hash bcrypt. A comunicação deve ser exclusivamente via HTTPS/TLS.',
    },
    {
      id: 'RNF04',
      categoria: 'Usabilidade',
      descricao: 'A interface deve ser responsiva e acessível em dispositivos móveis (mobile-first), com score mínimo de 85 no Lighthouse.',
    },
    {
      id: 'RNF05',
      categoria: 'Escalabilidade',
      descricao: 'A arquitetura deve suportar a expansão para múltiplas unidades da barbearia sem necessidade de refatoração estrutural.',
    },
    {
      id: 'RNF06',
      categoria: 'LGPD',
      descricao: 'O sistema deve estar em conformidade com a LGPD, permitindo que o cliente solicite a exclusão ou exportação de seus dados.',
    },
  ],

  regrasDeNegocio: [
    {
      id: 'RN01',
      titulo: 'Janela de Cancelamento',
      descricao: 'Agendamentos só podem ser cancelados com antecedência mínima de 2 horas. Cancelamentos tardios geram um alerta no histórico do cliente.',
    },
    {
      id: 'RN02',
      titulo: 'Limite de Agendamentos Simultâneos',
      descricao: 'Um barbeiro não pode ter dois agendamentos com sobreposição de horário. O intervalo mínimo entre atendimentos é de 10 minutos.',
    },
    {
      id: 'RN03',
      titulo: 'Horário de Funcionamento',
      descricao: 'Agendamentos só podem ser realizados dentro do horário de funcionamento da unidade (configurável pelo administrador).',
    },
    {
      id: 'RN04',
      titulo: 'Pagamento Antecipado Opcional',
      descricao: 'O administrador pode ativar a exigência de pagamento antecipado (sinal) para clientes com histórico de não comparecimento.',
    },
    {
      id: 'RN05',
      titulo: 'Fila de Espera',
      descricao: 'Quando todos os horários de um barbeiro estiverem ocupados, o cliente pode entrar na fila de espera e será notificado em caso de cancelamento.',
    },
    {
      id: 'RN06',
      titulo: 'Bloqueio por Inadimplência',
      descricao: 'Clientes com 3 ou mais no-shows consecutivos ficam bloqueados para novos agendamentos online até regularização com o estabelecimento.',
    },
  ],

  atores: [
    {
      nome: 'Cliente',
      tipo: 'Primário',
      descricao: 'Pessoa física que utiliza o app para agendar, cancelar e gerenciar seus atendimentos na barbearia.',
    },
    {
      nome: 'Barbeiro',
      tipo: 'Primário',
      descricao: 'Profissional que visualiza sua agenda, confirma atendimentos e registra a conclusão dos serviços prestados.',
    },
    {
      nome: 'Administrador',
      tipo: 'Primário',
      descricao: 'Gestor da barbearia responsável por configurar serviços, barbeiros, horários, relatórios e parâmetros do sistema.',
    },
    {
      nome: 'Sistema de Notificações',
      tipo: 'Secundário',
      descricao: 'Serviço externo (ex: Twilio, SendGrid) que envia lembretes e confirmações via WhatsApp e e-mail de forma automatizada.',
    },
    {
      nome: 'Gateway de Pagamento',
      tipo: 'Secundário',
      descricao: 'Serviço externo (ex: Stripe, Mercado Pago) responsável por processar pagamentos antecipados e emitir comprovantes.',
    },
  ],

  casosDeUso: [
    {
      id: 'UC01',
      nome: 'Realizar Agendamento',
      ator: 'Cliente',
      descricao: 'O cliente seleciona o serviço desejado, escolhe o barbeiro e um horário disponível no calendário e confirma o agendamento.',
      preCondicao: 'Cliente autenticado no sistema com cadastro completo.',
      posCondicao: 'Agendamento registrado e notificação de confirmação enviada ao cliente e ao barbeiro.',
    },
    {
      id: 'UC02',
      nome: 'Cancelar Agendamento',
      ator: 'Cliente / Barbeiro',
      descricao: 'O ator seleciona um agendamento ativo e solicita o cancelamento, que é processado caso respeite a regra de antecedência mínima.',
      preCondicao: 'Existência de um agendamento ativo com mais de 2 horas de antecedência.',
      posCondicao: 'Agendamento cancelado, horário liberado na agenda e clientes em fila de espera notificados.',
    },
    {
      id: 'UC03',
      nome: 'Gerenciar Catálogo de Serviços',
      ator: 'Administrador',
      descricao: 'O administrador acessa o painel de gestão para adicionar, editar preços/duração ou desativar serviços do catálogo da barbearia.',
      preCondicao: 'Usuário com perfil Administrador autenticado.',
      posCondicao: 'Catálogo atualizado e imediatamente refletido na tela de agendamento do cliente.',
    },
    {
      id: 'UC04',
      nome: 'Visualizar Agenda Diária',
      ator: 'Barbeiro',
      descricao: 'O barbeiro acessa seu painel pessoal para visualizar todos os agendamentos do dia com horário, nome do cliente e serviço.',
      preCondicao: 'Usuário com perfil Barbeiro autenticado.',
      posCondicao: 'Agenda exibida em formato de linha do tempo com indicação de status (pendente, em andamento, concluído).',
    },
    {
      id: 'UC05',
      nome: 'Gerar Relatório de Faturamento',
      ator: 'Administrador',
      descricao: 'O administrador define um período de datas e gera um relatório consolidado com total de atendimentos, receita bruta e detalhamento por barbeiro.',
      preCondicao: 'Existência de atendimentos concluídos no período selecionado.',
      posCondicao: 'Relatório gerado e disponível para exportação em PDF ou CSV.',
    },
    {
      id: 'UC06',
      nome: 'Avaliar Atendimento',
      ator: 'Cliente',
      descricao: 'Após a conclusão do serviço, o cliente recebe uma notificação e pode atribuir uma nota (1-5) e um comentário ao atendimento recebido.',
      preCondicao: 'Atendimento marcado como "Concluído" pelo barbeiro.',
      posCondicao: 'Avaliação registrada e média do barbeiro atualizada no sistema.',
    },
  ],

  sugestoesDeTelas: [
    {
      nome: 'Tela de Agendamento (Cliente)',
      descricao: 'Fluxo principal do cliente para criar um novo agendamento de forma intuitiva e rápida.',
      componentes: [
        'Seletor de serviço com cards visuais (ícone, nome, duração, preço)',
        'Carrossel de seleção de barbeiro com foto e avaliação média',
        'Calendário interativo com dias disponíveis destacados',
        'Grade de horários disponíveis no dia selecionado',
        'Resumo do pedido antes da confirmação final',
        'Botão "Confirmar Agendamento" com feedback visual de sucesso',
      ],
    },
    {
      nome: 'Dashboard do Administrador',
      descricao: 'Painel central com visão gerencial do negócio em tempo real para tomada de decisão.',
      componentes: [
        'Cards de KPIs: agendamentos do dia, receita do mês, taxa de ocupação, NPS',
        'Gráfico de barras: faturamento por barbeiro (últimos 30 dias)',
        'Gráfico de linha: tendência de agendamentos (últimos 12 meses)',
        'Tabela de próximos agendamentos do dia com status e ações rápidas',
        'Lista de alertas: cancelamentos recentes e clientes bloqueados',
        'Botão de acesso rápido: "+ Novo Agendamento Manual"',
      ],
    },
    {
      nome: 'Agenda do Barbeiro',
      descricao: 'Visão cronológica personalizada da agenda de trabalho do barbeiro para o dia ou semana.',
      componentes: [
        'Seletor de visualização: Dia / Semana',
        'Linha do tempo com blocos de horário por atendimento',
        'Card de atendimento: nome do cliente, serviço, duração e status (chip colorido)',
        'Botão "Iniciar Atendimento" e "Concluir Atendimento" em cada card',
        'Indicador de horários livres entre os blocos',
        'Acesso rápido ao histórico e contato do cliente via WhatsApp',
      ],
    },
    {
      nome: 'Perfil e Histórico do Cliente',
      descricao: 'Área pessoal do cliente para gerenciar seus dados, preferências e visualizar seus atendimentos.',
      componentes: [
        'Foto de perfil, nome, telefone e e-mail com opção de edição',
        'Lista de agendamentos futuros com ação de cancelar/reagendar',
        'Histórico de atendimentos passados com serviço e barbeiro',
        'Seção de avaliações realizadas pelo cliente',
        'Opção de notificações: ativar/desativar lembretes por WhatsApp e e-mail',
        'Link para solicitar exclusão de dados (conformidade LGPD)',
      ],
    },
    {
      nome: 'Catálogo de Serviços (Admin)',
      descricao: 'Tela de gestão completa dos serviços oferecidos pela barbearia.',
      componentes: [
        'Grid de cards dos serviços cadastrados com foto, nome, preço e duração',
        'Badge de status: Ativo / Inativo',
        'Modal de criação/edição: nome, descrição, preço, duração e imagem',
        'Toggle para ativar/desativar serviço sem excluir',
        'Campo de busca e filtro por categoria',
        'Botão "Reordenar" para definir a ordem de exibição no app',
      ],
    },
    {
      nome: 'Tela de Login / Onboarding',
      descricao: 'Primeira experiência do usuário: autenticação e apresentação da plataforma.',
      componentes: [
        'Logo e slogan da barbearia (personalizável pelo admin)',
        'Campos de e-mail e senha com validação em tempo real',
        'Botão "Entrar" e link "Esqueci minha senha"',
        'Link "Criar conta" redirecionando para formulário de cadastro',
        'Carrossel de onboarding para novos usuários (3 telas com benefícios)',
        'Login social opcional (Google / Apple) — expansão futura',
      ],
    },
  ],
};
