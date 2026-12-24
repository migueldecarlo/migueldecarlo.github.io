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
      { rotulo: "Código", url: "https://github.com/migueldecarlo/expense-tracker-api" },
      { rotulo: "Documentação da API", url: "https://migueldecarlo.github.io/expense-tracker-api/" },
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
      { rotulo: "Repositório demonstrativo", url: "https://github.com/migueldecarlo/Bardie" },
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
      "Cuido da funcionalidade inteira: modelo no banco, regra na API e tela, com code review em cada pull request. Abaixo, como fiz as partes principais.",
    ],
    areas: [
      {
        titulo: "Organograma",
        itens: [
          "A API monta a árvore com EF Core: o superior de cada pessoa sai por prioridade (líder direto, gestor, gestor da equipe).",
          "Antes de responder, percorre a cadeia de chefia com um HashSet para cortar ciclos e devolve só nós e arestas.",
          "Na tela, React Flow desenha e Dagre posiciona. O layout só é recalculado quando a estrutura muda e, acima de 150 nós, só o que está visível é renderizado.",
          "A câmera enquadra a equipe aberta, com zoom e duração calculados pela distância até ela.",
        ],
      },
      {
        titulo: "Importação por CSV",
        itens: [
          "Criei a prévia: a API valida CPF, equipe, líder e duplicados (no banco e no próprio arquivo) antes de gravar.",
          "As tabelas de apoio vão para dicionários em memória, sem uma consulta ao banco por linha.",
          "A gravação usa uma transação com savepoint: um erro desfaz só a linha dele. Líderes que aparecem mais abaixo no arquivo são ligados no final.",
        ],
      },
      {
        titulo: "Turnover e dashboard",
        itens: [
          "Endpoint que calcula a taxa de saída em até 90 dias e de 91 a 180, sobre o total de contratados.",
          "Agrupamentos em LINQ por função, nível, motivo e mês, com filtros por unidade, equipe e contrato.",
          "O dashboard de RH consultava o banco várias vezes para cada mês (N+1). Troquei por poucas consultas com AsNoTracking.",
        ],
      },
      {
        titulo: "Erros, segurança e testes",
        itens: [
          "Um único ponto traduz exceções do EF Core e do SQL Server (chave estrangeira, duplicado, deadlock) em status HTTP e mensagem por campo.",
          "Limite de requisições no login, CORS com origens definidas e permissões por perfil.",
          "Mais de 40 testes em xUnit para importação, erros, permissões e regras de contrato.",
          "Erro 500 na lista de equipes: o EF Core rastreava líderes de outras equipes. Resolvi com AsNoTracking e ajuste no AutoMapper.",
        ],
      },
      {
        titulo: "Contratos e histórico",
        itens: [
          "A readmissão reativa o mesmo cadastro e grava uma movimentação com equipe, função e líder de antes e depois. A linha do tempo sai desses registros.",
          "Vantagens de PJ por ciclo anual: a API acha o ciclo pela data de uso e recusa uso repetido ou fora do prazo.",
          "Contratos e aditivos de PJ, com alerta de renovação.",
        ],
      },
      {
        titulo: "Outras entregas",
        itens: [
          "API de integração com outros sistemas, com paginação e busca só do que mudou desde a última sincronização.",
          "Perfil Admin RH com permissões próprias e administração das tabelas de parâmetros, com inativação e lixeira.",
          "Busca global, alertas para o RH, exportações e ações em lote.",
        ],
      },
    ],
    destaquesTecnicos: [
      "API em ASP.NET Core 8 com Entity Framework Core e SQL Server; tela em Next.js com React Query.",
      "As regras ficam na API (hierarquia, turnover, ciclos de contrato). A tela recebe o resultado pronto e cuida só de mostrar.",
      "Consultas só de leitura usam AsNoTracking, para o EF Core não rastrear o que não vai ser salvo.",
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
      "Projeto feito em equipe na Escola de TI BNE, assim como o reconhecimento facial. Minha parte foi ligar a biometria ao login central da empresa, fazer a tela de cadastro do rosto e trabalhar no fluxo de compra por Pix.",
    ],
    areas: [
      {
        titulo: "Reconhecimento facial no SnackPay",
        itens: [
          "Desenvolvido em equipe. Na API em ASP.NET Core, liguei o cadastro e o login pelo rosto ao login central da empresa.",
          "O navegador transforma o rosto num vetor de 1.024 números, e a API procura o cadastro mais próximo.",
          "Fiz a tela de cadastro do rosto em Next.js, o endpoint que diz se a pessoa já tem rosto cadastrado e um ajuste no limite de semelhança.",
          "Migrei os usuários existentes para o login central só com leitura na base antiga.",
        ],
      },
      {
        titulo: "Compra por Pix",
        itens: [
          "A sincronização do usuário rodava dentro da transação da compra, e uma falha nela fazia o SQL Server abortar tudo. Passei para antes da transação.",
          "Compras e extrato antigos continuam aparecendo: a API liga a conta antiga à nova pelo e-mail.",
          "Um só fluxo de compra na tela, sempre no nome de quem está logado.",
        ],
      },
      {
        titulo: "Tablet e publicação",
        itens: [
          "Tela do tablet de autoatendimento, em equipe.",
          "API e Pix configurados por variáveis de ambiente, com ajustes no deploy em Kubernetes (AKS).",
        ],
      },
    ],
    destaquesTecnicos: [
      "API em ASP.NET Core 8 com Entity Framework Core e SQL Server; tela em Next.js com React Query, React Hook Form e Zod.",
      "Na transação da compra entra só o que é da compra. O resto roda antes, para uma falha de fora não cancelar o pedido.",
      "Trabalho em equipe com code review em cada pull request no Azure DevOps e publicação em contêiner no Kubernetes.",
    ],
    stack: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs", "react", "typescript", "azure-devops"],
    links: [],
    observacao: "Sistema interno feito em equipe na Escola de TI BNE: o código e as telas não são públicos. Aqui estão só as funcionalidades e a minha parte.",
    contribuicoes: "snackpay",
  },
  {
    slug: "portfolio",
    nome: "migueldecarlo.github.io",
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
    links: [{ rotulo: "Código", url: "https://github.com/migueldecarlo/migueldecarlo.github.io" }],
  },
];

export const projeto = (slug: string) => projetos.find((p) => p.slug === slug);
