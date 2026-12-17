// Cada projeto vira uma página em /projetos/<slug>.

export type Projeto = {
  slug: string;
  nome: string;
  tipo: string;
  periodo: string;
  cor: string;
  resumo: string; // uma linha para o card
  problema: string;
  solucao: string[];
  destaquesTecnicos: string[];
  stack: string[]; // slugs de src/data/stack.ts
  links: { rotulo: string; url: string }[];
  observacao?: string;
  contribuicoes?: string; // id em src/data/contribuicoes.json
};

export const projetos: Projeto[] = [
  {
    slug: "bardie",
    nome: "Bardie",
    tipo: "Projeto pessoal · app",
    periodo: "dez. 2026 – atual",
    cor: "#f5b942",
    resumo: "Jogo competitivo de rolê: check-in num bar de verdade, partida da noite e pontos pelo que você faz lá.",
    problema:
      "Sair para o bar com os amigos não tem placar. A ideia do Bardie é transformar a noite num jogo: você faz check-in num bar real, entra na partida daquela noite e pontua com sinuca, dardo, truco, karaokê e conhecendo gente.",
    solucao: [
      "App em Expo e React Native que roda no Android (APK) e no navegador do iPhone, com câmera e GPS funcionando na web.",
      "API própria em Node.js e Hono com 22 módulos e quase 200 endpoints: partidas, bares, jogos, rankings, feed, amizades, chat e moderação.",
      "Busca de bares por distância com PostGIS e dados do OpenStreetMap, num raio de até 60 km de Curitiba.",
      "Partidas públicas que abrem e fecham sozinhas pelo horário de cada bar, com tarefas agendadas no próprio banco (pg_cron).",
      "Fotos enviadas para o Cloudinary e versão web publicada na Vercel.",
    ],
    destaquesTecnicos: [
      "API em camadas (rotas → validação com Zod → service → repository), com login, limite de pedidos e limite de tamanho aplicados a toda rota nova por padrão.",
      "Mais de 50 testes da API com o test runner nativo do Node, usando um acesso ao banco falso injetado na aplicação.",
      "Segurança nas regras do banco: cada tabela tem regras de acesso por linha (RLS), então o app nunca precisa de uma chave secreta.",
      "Todas as migrações e permissões do banco são testadas num Postgres em memória (PGlite) a cada envio.",
      "Integração contínua no GitHub Actions: tipos, lint, formatação, testes e build.",
      "Dois ambientes separados (produção e testes), cada um com seu banco, e cópia de segurança automática.",
    ],
    stack: ["nodejs", "typescript", "postgresql", "react-native", "github-actions", "git", "claude-code"],
    links: [{ rotulo: "Abrir o app", url: "https://bardie-mu.vercel.app" }],
    observacao: "Já testado com 6 pessoas. O código ainda é privado e vai ser aberto em breve.",
    contribuicoes: "bardie",
  },
  {
    slug: "moveon",
    nome: "MoveOn",
    tipo: "Estágio no BNE · sistema interno",
    periodo: "ago. 2026 – atual",
    cor: "#a78bfa",
    resumo: "Plataforma interna de gestão de pessoas do BNE: colaboradores, equipes, organograma e indicadores de RH.",
    problema:
      "O RH precisa saber quem está em qual equipe, quem lidera quem, quem entrou e quem saiu, e acompanhar indicadores como o turnover. O MoveOn centraliza isso num só lugar.",
    solucao: [
      "Organograma: árvore hierárquica montada na API, com líder direto, unidades de negócio e prevenção de ciclos (ninguém pode ser chefe do próprio chefe), e uma tela interativa com zoom e fotos.",
      "Importação em lote via CSV: pré-visualização antes de salvar, validação de duplicados e carga de desligados e readmitidos.",
      "Turnover: cálculo e dashboard, incluindo a taxa de turnover precoce (saídas entre 90 e 180 dias).",
      "Readmissão com linha do tempo do histórico contratual, centro de custo, vantagens PJ e perfil de permissão Admin RH.",
    ],
    destaquesTecnicos: [
      "Funcionalidades entregues de ponta a ponta: endpoint em ASP.NET Core, modelo no Entity Framework Core e tela em Next.js.",
      "Correções de falhas reais: erro 500 por tracking do EF Core, violação de chave estrangeira e overflow de data no SQL Server.",
      "Trabalho em time com Scrum, code review e fluxo develop → main no Azure DevOps.",
    ],
    stack: ["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server", "nextjs", "react", "typescript", "azure-devops", "rider"],
    links: [],
    observacao: "Sistema interno: o código e as telas não são públicos. Aqui estão só as funcionalidades e o que eu fiz.",
    contribuicoes: "moveon",
  },
  {
    slug: "publicar-azure",
    nome: "publicar-azure",
    tipo: "Open source · Agent Skill",
    periodo: "dez. 2026",
    cor: "#0078d4",
    resumo: "Skill para agentes de IA que publica código no Azure DevOps de ponta a ponta com um pedido só.",
    problema:
      "Subir uma entrega no Azure DevOps tem muitos passos repetidos: branch, commit, push, task na sprint, pull request com revisores, work item e a mensagem para o time. É fácil esquecer um.",
    solucao: [
      "Você diz \"suba um PR\" e o agente revisa, cria a branch, o commit, a task e o pull request, e devolve a mensagem pronta para o chat do time.",
      "Na primeira vez, lê o histórico do seu Azure DevOps, deduz o padrão do time e confirma com você.",
      "Também faz o merge da develop para a main, sempre deixando a conclusão para o revisor.",
    ],
    destaquesTecnicos: [
      "Funciona com Claude Code, GitHub Copilot, Cursor, Codex e outros agentes.",
      "Não é presa a uma empresa: o padrão vem do histórico de cada time.",
    ],
    stack: ["azure-devops", "git", "claude-code"],
    links: [{ rotulo: "Ver no GitHub", url: "https://github.com/migueldecarlogomes/publicar-azure-skill" }],
    contribuicoes: "publicar-azure-skill",
  },
  {
    slug: "portfolio",
    nome: "Este portfólio",
    tipo: "Projeto pessoal · site",
    periodo: "dez. 2026",
    cor: "#ededef",
    resumo: "Portfólio ligado ao README do GitHub: cada tecnologia e cada projeto têm a própria página.",
    problema:
      "Um README de GitHub mostra a stack em badges, mas não explica o que cada tecnologia é nem onde ela foi usada. Um recrutador precisa de contexto em poucos segundos.",
    solucao: [
      "Cada badge do README do GitHub abre a página daquela tecnologia aqui, com o que ela é, como eu uso e em quais projetos.",
      "Página de contribuições gerada a partir dos meus repositórios e pull requests, com só números, sem expor código da empresa.",
    ],
    destaquesTecnicos: [
      "Next.js com geração estática: o site inteiro vira HTML no build.",
      "Os dados de contribuição vêm de um script que lê git, GitHub e Azure DevOps e guarda só contagens.",
    ],
    stack: ["nextjs", "typescript", "react"],
    links: [{ rotulo: "Código no GitHub", url: "https://github.com/migueldecarlogomes/migueldecarlogomes.github.io" }],
  },
];

export const projeto = (slug: string) => projetos.find((p) => p.slug === slug);
