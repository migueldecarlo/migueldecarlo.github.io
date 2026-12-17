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
      "App em Expo e React Native que roda no Android (APK) e no navegador do iPhone, com câmera e GPS funcionando na web.",
      "API em Node.js e Hono com 22 módulos e quase 200 endpoints: partidas, bares, jogos, rankings, feed, amizades, chat e moderação.",
      "Busca de bares por distância com PostGIS e dados do OpenStreetMap, num raio de até 60 km de Curitiba.",
      "Partidas públicas que abrem e fecham sozinhas pelo horário de cada bar, com tarefas agendadas no próprio banco.",
    ],
    destaquesTecnicos: [
      "API em camadas (rotas → validação com Zod → service → repository), com login, limite de pedidos e limite de tamanho valendo para toda rota nova.",
      "Mais de 50 testes da API com o test runner nativo do Node, usando um banco falso injetado na aplicação.",
      "Regras de acesso por linha (RLS) no Postgres: cada pessoa só lê e altera o que pode.",
      "Integração contínua no GitHub Actions e dois ambientes (produção e testes), cada um com seu banco.",
    ],
    stack: ["nodejs", "typescript", "postgresql", "react-native", "github-actions", "git", "claude-code"],
    links: [
      { rotulo: "Abrir o app", url: "https://bardie-mu.vercel.app" },
      { rotulo: "Repositório demonstrativo", url: "https://github.com/migueldecarlogomes/Bardie" },
    ],
    observacao:
      "Testado com 6 pessoas. O código é privado: a estrutura real do projeto, com as pastas, os nomes dos arquivos e a arquitetura, está no repositório demonstrativo. Desenvolvido com o Claude Code como par de programação.",
    contribuicoes: "bardie",
  },
  {
    slug: "moveon",
    nome: "MoveOn",
    logo: "/projetos/moveon.png",
    visibilidade: "Interno",
    tipo: "Estágio no BNE · sistema interno",
    periodo: "ago. 2026 – atual",
    resumo: "Plataforma interna de gestão de pessoas do BNE: colaboradores, equipes, organograma e indicadores de RH.",
    topicos: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs"],
    problema:
      "O RH precisa saber quem está em qual equipe, quem lidera quem, quem entrou e quem saiu, e acompanhar indicadores como o turnover. O MoveOn junta tudo isso num lugar só.",
    solucao: [
      "Entrego funcionalidades de ponta a ponta, da API até a tela. Desde agosto de 2026 foram 114 commits e 155 pull requests só no MoveOn.",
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
    slug: "portfolio",
    nome: "migueldecarlogomes.github.io",
    logo: "/projetos/portfolio.svg",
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
