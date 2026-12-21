// Cada projeto vira uma página em /projetos/<slug>, no estilo de página de repositório.

export type Projeto = {
  slug: string;
  nome: string;
  logo: string; // em public/projetos
  visibilidade: "Público" | "Privado" | "Interno";
  tipo: string;
  periodo: string;
  resumo: string; // uma linha, como a descrição de um repositório
  topicos: string[];
  problema: string;
  solucao: string[];
  destaquesTecnicos: string[];
  stack: string[]; // slugs de src/data/stack.ts (o primeiro é a "linguagem principal")
  links: { rotulo: string; url: string }[];
  areas?: { titulo: string; itens: string[] }[]; // entregas agrupadas por área
  observacao?: string;
  contribuicoes?: string; // id em src/data/contribuicoes.json
};

export const projetos: Projeto[] = [
  {
    slug: "expense-tracker",
    nome: "Expense Tracker API",
    logo: "/projetos/expense-tracker.svg",
    visibilidade: "Público",
    tipo: "Projeto pessoal · API",
    periodo: "dez. 2026",
    resumo: "API REST de controle de gastos em C# e .NET: lançamentos, orçamento do mês e relatórios, com testes, Docker e CI.",
    topicos: ["csharp", "dotnet", "aspnet-core", "ef-core", "sql-server", "dapper", "xunit", "docker"],
    problema:
      "O código que escrevo no estágio é da empresa e não pode ser mostrado. Eu queria um projeto público em C# e .NET que mostrasse a stack que as vagas pedem: API, banco, testes, Docker e CI. O tema é um controle de gastos pessoais.",
    solucao: [
      "Cadastro de categorias, gastos e receitas, com filtro por período, categoria e tipo, e paginação.",
      "Orçamento por categoria no mês: o relatório mostra o saldo e avisa quando o gasto passa de 80% ou estoura o limite.",
      "Resumo do ano mês a mês e ranking das categorias que mais gastaram num período.",
      "16 endpoints, com erros no formato padrão ProblemDetails e documentação interativa (OpenAPI e Scalar).",
    ],
    destaquesTecnicos: [
      "ASP.NET Core Web API em .NET 10 com Entity Framework Core e SQL Server, em camadas: controllers, services com as regras e acesso ao banco.",
      "Consultas em LINQ com GroupBy e filtros, que o EF Core transforma em GROUP BY no banco.",
      "Stored procedure em T-SQL (CTE, RANK e SUM OVER), criada por migration do EF Core e chamada com Dapper. O README explica quando usar cada um.",
      "42 testes com xUnit: de unidade e de integração, que sobem a API com WebApplicationFactory contra um SQL Server real em container (Testcontainers).",
      "Dockerfile e docker compose (API e SQL Server com um comando) e GitHub Actions que roda os testes, publica a imagem no ghcr.io e a documentação no GitHub Pages.",
    ],
    stack: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "github-actions", "git", "claude-code"],
    links: [
      { rotulo: "Código", url: "https://github.com/migueldecarlogomes/expense-tracker-api" },
      { rotulo: "Documentação da API", url: "https://migueldecarlogomes.github.io/expense-tracker-api/" },
    ],
    observacao:
      "Para testar, basta rodar docker compose up --build e abrir localhost:8080. A documentação publicada mostra todos os endpoints. Desenvolvido com o Claude Code como par de programação.",
  },
  {
    slug: "bardie",
    nome: "Bardie",
    logo: "/projetos/bardie.png",
    visibilidade: "Privado",
    tipo: "Projeto pessoal · app",
    periodo: "dez. 2026 – atual",
    resumo: "Jogo competitivo de rolê: check-in num bar de verdade, partida da noite e pontos pelo que você faz lá.",
    topicos: ["nodejs", "hono", "typescript", "postgresql", "postgis", "supabase", "react-native", "expo"],
    problema:
      "Sair para o bar com os amigos não tem placar. A ideia do Bardie é transformar a noite num jogo: você faz check-in num bar real, entra na partida daquela noite e pontua com sinuca, dardo, truco, karaokê e conhecendo gente.",
    solucao: [
      "Partida da noite: check-in confirmado pelo GPS, placar ao vivo, feed do que está rolando e votação do MVP.",
      "Salas privadas para aniversário ou rolê em casa, com convite por código, link ou QR.",
      "Rolê marcado: a turma escolhe até 5 bares, vota e a votação fecha sozinha antes do rolê.",
      "Bandos (grupos fixos de amigos com placar próprio), feed, stories, chat, bloquear e denunciar.",
      "Cuidado com a saúde: limites de bebida que ninguém desliga e pedido de ajuda para a galera.",
    ],
    destaquesTecnicos: [
      "API em Node.js e Hono com 22 módulos e mais de 170 rotas, em camadas (rotas → validação com Zod → service → repository), com login e limite de pedidos valendo para toda rota nova.",
      "Postgres no Supabase com PostGIS para checar a distância do GPS até o bar, bares vindos do OpenStreetMap e regras de acesso por linha (RLS) em todas as tabelas.",
      "Tarefas agendadas no próprio banco (pg_cron) que abrem e fecham partidas, apuram o MVP e calculam o ranking.",
      "77 testes automáticos (API e app), incluindo um que joga uma noite inteira pela API, e testes das regras do banco num Postgres em memória (PGlite).",
      "App em Expo e React Native instalável pelo navegador no iPhone e no Android (PWA), com integração contínua no GitHub Actions e deploy na Vercel.",
    ],
    stack: ["nodejs", "typescript", "postgresql", "react-native", "github-actions", "git", "claude-code"],
    links: [
      { rotulo: "Abrir o app", url: "https://bardie-mu.vercel.app" },
      { rotulo: "Repositório demonstrativo", url: "https://github.com/migueldecarlogomes/Bardie" },
    ],
    observacao:
      "Em teste com amigos (a primeira rodada teve 6 pessoas). O repositório público mostra a estrutura real do projeto; o código-fonte fica num repositório privado e eu mostro numa conversa. Desenvolvido com o Claude Code como par de programação.",
    contribuicoes: "bardie",
  },
  {
    slug: "moveon",
    nome: "MoveOn",
    logo: "/projetos/moveon.png",
    visibilidade: "Interno",
    tipo: "Estágio no BNE · sistema interno",
    periodo: "jun. 2026 – atual",
    resumo: "Plataforma interna de gestão de pessoas do BNE: colaboradores, equipes, organograma e indicadores de RH.",
    topicos: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs"],
    problema:
      "O RH precisa saber quem está em qual equipe, quem lidera quem, quem entrou e quem saiu, e acompanhar indicadores como o turnover. O MoveOn junta tudo isso num lugar só.",
    solucao: [
      "Entrego funcionalidades de ponta a ponta, da API até a tela, com code review em cada pull request. Os números de commits e PRs ficam no quadro “Minhas contribuições”, sempre atualizados.",
    ],
    areas: [
      {
        titulo: "Organograma e equipes",
        itens: [
          "Organograma interativo: hierarquia de líderes e equipes montada na API, sem deixar ninguém virar chefe do próprio chefe, com fotos, zoom e filtro por unidade de negócio.",
          "Gestão de lideranças: líder em várias equipes, frentes de liderança por time e diferença entre líder direto e líder de equipe.",
          "Gerenciador de lideranças da equipe e redesign da tela de equipes.",
          "Animação de expandir e recolher o organograma, com zoom suave e otimização de performance.",
          "Criação automática de equipes e vínculo de equipes por unidade de negócio.",
        ],
      },
      {
        titulo: "Cadastro e importação de colaboradores",
        itens: [
          "Importação em lote por planilha CSV, com prévia antes de salvar, leitura dinâmica das colunas e checagem de duplicados.",
          "Carga histórica de desligados e de readmitidos.",
          "Username automático a partir do e-mail ou do nome, validação de cidades e estados e e-mail pessoal do colaborador.",
          "Escala e modelo de trabalho, ajuda de custo e tempo de casa na lista de colaboradores.",
          "Telas de cadastro e edição (CRUD), perfil do colaborador e lista com rolagem infinita e gerenciador de colunas.",
        ],
      },
      {
        titulo: "Vida contratual",
        itens: [
          "Fluxo de readmissão com linha do tempo interativa do histórico contratual.",
          "Aba de gestão contratual e edição de dados contratuais sem precisar gerar movimentação.",
          "Centro de custo e vantagens para prestadores PJ, com regra não acumulativa, ciclo pela data de uso e alerta de quem está sem data de início.",
        ],
      },
      {
        titulo: "Indicadores de RH",
        itens: [
          "Dashboard de turnover, com a taxa de saídas nos primeiros 90 a 180 dias e filtros por contrato, iniciativa e mês de admissão.",
          "Indicadores de saídas e painel de saúde da base de dados.",
          "Busca global, alertas para o RH, exportações e ações em lote.",
          "Modernização visual do sistema, com ajustes de layout no modo escuro.",
        ],
      },
      {
        titulo: "Administração e segurança",
        itens: [
          "Perfil Admin RH com permissões próprias e ocultação das contas administrativas nas telas do dia a dia.",
          "Tela de administração de parâmetros (tabelas de domínio) com inativação e lixeira do admin.",
          "API de integração externa, padronização das mensagens de erro e reforço de segurança da API.",
          "Correção de bugs em produção: erros 500, chaves estrangeiras, datas fora do limite no SQL Server e registro do token JWT.",
        ],
      },
    ],
    destaquesTecnicos: [
      "Funcionalidades entregues de ponta a ponta: endpoint em ASP.NET Core, modelo no Entity Framework Core e tela em Next.js.",
      "Correção de bugs reais, como erros 500 na listagem de equipes e problemas de chave estrangeira e de data no SQL Server.",
      "Trabalho em time com Scrum, code review e fluxo develop → main no Azure DevOps.",
    ],
    stack: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs", "typescript", "azure-devops", "rider"],
    links: [],
    observacao: "Sistema interno: o código e as telas não são públicos. Aqui estão só as funcionalidades e o que eu fiz.",
    contribuicoes: "moveon",
  },
  {
    slug: "snackpay",
    nome: "SnackPay",
    logo: "/projetos/snackpay.png",
    visibilidade: "Interno",
    tipo: "Estágio no BNE · sistema interno · em equipe",
    periodo: "jun. 2026 – out. 2026",
    resumo: "Geladeira de lanches de autoatendimento dos colaboradores do BNE: a pessoa se identifica pelo rosto num tablet, paga por Pix e o estoque é controlado pelo sistema.",
    topicos: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs"],
    problema:
      "Os colaboradores compram lanches dentro da empresa, e alguém precisava saber quem comprou, receber o pagamento e cuidar do estoque. No SnackPay a pessoa se identifica, escolhe o lanche e paga por Pix, e o administrador acompanha estoque, usuários e extrato.",
    solucao: [
      "Projeto feito em equipe na Escola de TI BNE. Desenvolvi o reconhecimento facial junto com o time e também trabalhei na API e na tela do login e do fluxo de compra.",
    ],
    areas: [
      {
        titulo: "Login e reconhecimento facial",
        itens: [
          "Integração do login e do cadastro da biometria facial com o sistema de login central da empresa, com migração segura dos usuários que já existiam.",
          "Criação automática do usuário no primeiro acesso e recuperação de senha sincronizada com o login central.",
          "Aviso para cadastrar o rosto, menu que muda conforme o perfil da pessoa e ajuste da precisão do reconhecimento facial.",
        ],
      },
      {
        titulo: "Compras e Pix",
        itens: [
          "Fluxo de compra unificado na tela, sempre ligado ao usuário que está logado.",
          "Correções na compra por Pix: chave estrangeira ao iniciar a compra e a sincronização do usuário tirada de dentro da transação, para o SQL Server não abortar a compra.",
          "Compras e extrato sincronizados com os novos IDs de usuário e com as contas antigas, pelo e-mail.",
          "Mensagens de erro tratadas com segurança no carrinho.",
        ],
      },
      {
        titulo: "Tablet e publicação",
        itens: [
          "Tela do tablet de autoatendimento.",
          "Configuração por variáveis de ambiente da API e do Pix, e endereço da API descoberto pelo domínio.",
          "Ajustes na publicação em Kubernetes (AKS), logoff e remoção do login com Google.",
        ],
      },
    ],
    destaquesTecnicos: [
      "API em ASP.NET Core 8 com Entity Framework Core e SQL Server; tela em Next.js com React Query, React Hook Form e Zod.",
      "Reconhecimento facial no navegador, com o cadastro da biometria guardado pela API.",
      "Cuidado com transações no banco: o que não faz parte da compra fica fora da transação.",
      "Trabalho em equipe com code review em cada pull request no Azure DevOps e publicação em contêiner no Kubernetes.",
    ],
    stack: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs", "react", "typescript", "azure-devops"],
    links: [],
    observacao: "Sistema interno feito em equipe na Escola de TI BNE: o código e as telas não são públicos. Aqui estão só as funcionalidades e a minha parte.",
    contribuicoes: "snackpay",
  },
  {
    slug: "portfolio",
    nome: "migueldecarlogomes.github.io",
    logo: "/projetos/portfolio.svg?v=2",
    visibilidade: "Público",
    tipo: "Projeto pessoal · site",
    periodo: "dez. 2026",
    resumo: "Este portfólio: cada tecnologia e cada projeto do meu README têm a própria página.",
    topicos: ["portfolio", "nextjs", "typescript", "github-pages"],
    problema:
      "Um README de GitHub mostra a stack em ícones, mas não explica o que cada tecnologia é nem onde ela foi usada. Quem recruta precisa de contexto em poucos segundos.",
    solucao: [
      "Cada ícone do README do meu perfil abre a página daquela tecnologia aqui, com o que ela é, como eu uso e em quais projetos.",
      "Página de contribuições gerada a partir dos meus repositórios e pull requests, só com números, sem expor código da empresa.",
    ],
    destaquesTecnicos: [
      "Next.js com exportação estática, publicado no GitHub Pages a cada push.",
      "Um script em Node lê o Git, o GitHub e o Azure DevOps e gera os dados e o calendário de contribuições.",
    ],
    stack: ["nextjs", "typescript", "react", "nodejs", "github-actions"],
    links: [{ rotulo: "Código", url: "https://github.com/migueldecarlogomes/migueldecarlogomes.github.io" }],
  },
];

export const projeto = (slug: string) => projetos.find((p) => p.slug === slug);
