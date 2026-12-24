// Cada tecnologia vira uma página em /stack/<slug>.
// Os badges do README do GitHub apontam para essas páginas, então não troque um slug sem atualizar o README.

export type Categoria = "Back-end" | "Banco de dados" | "Front-end" | "Ferramentas";

export type Tecnologia = {
  slug: string;
  nome: string;
  sigla: string; // o que aparece no ícone
  cor: string; // cor da marca, usada como acento da página
  categoria: Categoria;
  desde: string; // quando comecei a usar (mês/ano)
  oQueE: string; // explicação simples, para quem não é da área
  comoUso: string[]; // o que eu faço de verdade com ela
  projetos: string[]; // slugs de src/data/projetos.ts
};

export const stack: Tecnologia[] = [
  {
    slug: "csharp",
    nome: "C#",
    sigla: "C#",
    cor: "#a179dc",
    categoria: "Back-end",
    desde: "jun. 2026",
    oQueE:
      "C# é uma linguagem de programação da Microsoft, fortemente tipada e orientada a objetos. É a linguagem principal do ecossistema .NET e muito usada em sistemas corporativos, APIs e jogos.",
    comoUso: [
      "É a linguagem do meu dia a dia no estágio: regras de negócio, serviços e controllers da API do MoveOn.",
      "Escrevo validações de domínio, como a prevenção de ciclos na hierarquia do organograma e a detecção de duplicados na importação em lote.",
      "Comecei com exercícios de teste de mesa e com a API do Marmitech antes do estágio.",
      "No Expense Tracker API, um projeto público meu, escrevi as regras de orçamento e de relatórios e os testes em xUnit.",
    ],
    projetos: ["expense-tracker", "moveon"],
  },
  {
    slug: "dotnet",
    nome: ".NET",
    sigla: ".NET",
    cor: "#7b61ff",
    categoria: "Back-end",
    desde: "jun. 2026",
    oQueE:
      ".NET é a plataforma da Microsoft para rodar aplicações escritas em C#. Ela traz o runtime, as bibliotecas e as ferramentas para criar APIs, sites, serviços e apps.",
    comoUso: [
      "Trabalho com .NET 8 na API do MoveOn.",
      "Uso injeção de dependência para organizar serviços, como o de People Analytics e o de JWT.",
      "Uso bibliotecas do ecossistema como AutoMapper (conversão entre entidades e DTOs) e CsvHelper (leitura de planilhas CSV).",
      "O Expense Tracker API é em .NET 10, com injeção de dependência, Dapper e testes com xUnit e Testcontainers.",
    ],
    projetos: ["expense-tracker", "moveon"],
  },
  {
    slug: "aspnet-core",
    nome: "ASP.NET Core",
    sigla: "API",
    cor: "#5c2d91",
    categoria: "Back-end",
    desde: "jun. 2026",
    oQueE:
      "ASP.NET Core é o framework do .NET para construir APIs e aplicações web. Ele recebe as requisições HTTP, passa pelos middlewares (autenticação, erros) e entrega para o controller certo.",
    comoUso: [
      "Desenvolvo endpoints REST do MoveOn: colaboradores, equipes, organograma, importação em lote, turnover e readmissão.",
      "Trabalho com autenticação JWT e perfis de permissão (Master, Admin, Admin RH).",
      "Centralizei o tratamento de erros da API: exceções do EF Core e do SQL Server viram status HTTP e mensagem por campo.",
      "No Expense Tracker API, fiz 16 endpoints com controllers, validação dos dados, erros em ProblemDetails e documentação OpenAPI.",
    ],
    projetos: ["expense-tracker", "moveon"],
  },
  {
    slug: "entity-framework",
    nome: "Entity Framework Core",
    sigla: "EF",
    cor: "#68217a",
    categoria: "Back-end",
    desde: "jun. 2026",
    oQueE:
      "Entity Framework Core é um ORM: ele traduz classes C# em tabelas do banco e consultas LINQ em SQL, para que o código fale com o banco sem escrever SQL à mão o tempo todo.",
    comoUso: [
      "Modelo entidades e relacionamentos do MoveOn (colaborador, equipe, líder direto, unidade de negócio, histórico contratual).",
      "Troquei as várias consultas por mês do dashboard (N+1) por poucas consultas com AsNoTracking, e corrigi um erro 500 causado por tracking na lista de equipes.",
      "Resolvi violações de chave estrangeira ao desvincular líderes de equipes.",
      "No Expense Tracker API, uso migrations e consultas LINQ com GroupBy e filtros, que o EF Core transforma em GROUP BY no banco.",
    ],
    projetos: ["expense-tracker", "moveon"],
  },
  {
    slug: "nodejs",
    nome: "Node.js",
    sigla: "node",
    cor: "#5fa04e",
    categoria: "Back-end",
    desde: "dez. 2026",
    oQueE:
      "Node.js é o ambiente que roda JavaScript (e TypeScript) fora do navegador, no servidor. É muito usado para APIs, scripts e ferramentas de linha de comando.",
    comoUso: [
      "A API do Bardie é em Node.js 24 com TypeScript e o framework Hono: são 22 módulos e mais de 170 rotas.",
      "Organizo cada módulo em camadas: rotas, validação com Zod (schema), regras de negócio (service) e acesso ao banco (repository).",
      "Toda rota depois do login passa por middlewares de autenticação, limite de pedidos por pessoa e limite de tamanho do corpo.",
      "O acesso ao banco é injetado na API, então os 52 testes da API rodam com um banco falso usando o test runner nativo do Node.",
      "Em produção, a mesma API roda como função serverless na Vercel; também escrevo scripts em Node, como a importação de horários dos bares.",
    ],
    projetos: ["bardie"],
  },
  {
    slug: "sql-server",
    nome: "SQL Server",
    sigla: "SQL",
    cor: "#cc2927",
    categoria: "Banco de dados",
    desde: "jun. 2026",
    oQueE:
      "SQL Server é o banco de dados relacional da Microsoft. Guarda os dados em tabelas ligadas por chaves e responde consultas em SQL.",
    comoUso: [
      "É o banco do MoveOn: colaboradores, equipes, movimentações e histórico contratual.",
      "Corrigi um overflow de data (SqlDateTime) na importação em lote de desligados.",
      "Trato integridade entre tabelas na hora de criar, mover e desligar colaboradores.",
      "No Expense Tracker API, escrevi uma stored procedure em T-SQL (CTE, RANK e SUM OVER), criada por migration e chamada com Dapper.",
    ],
    projetos: ["expense-tracker", "moveon"],
  },
  {
    slug: "postgresql",
    nome: "PostgreSQL",
    sigla: "PG",
    cor: "#4f8cc9",
    categoria: "Banco de dados",
    desde: "dez. 2026",
    oQueE:
      "PostgreSQL é um banco de dados relacional open source, conhecido pela robustez e pelas extensões, como o PostGIS para dados geográficos.",
    comoUso: [
      "É o banco do Bardie, hospedado no Supabase.",
      "Uso regras de acesso por linha (RLS) para que cada usuário só veja e altere o que pode.",
      "Uso PostGIS para buscar bares por distância e pg_cron para abrir e fechar partidas sozinhas pelo horário.",
      "Testo as migrações e as regras do banco num Postgres em memória (PGlite) a cada envio.",
    ],
    projetos: ["bardie"],
  },
  {
    slug: "nextjs",
    nome: "Next.js",
    sigla: "N",
    cor: "#ededef",
    categoria: "Front-end",
    desde: "jun. 2026",
    oQueE:
      "Next.js é um framework de React para criar sites e aplicações web, com rotas por pastas, renderização no servidor e geração de páginas estáticas.",
    comoUso: [
      "O front-end do MoveOn é em Next.js: fiz as telas do organograma interativo, do cadastro em lote e do dashboard de turnover.",
      "Este portfólio também é em Next.js, gerado como site estático.",
    ],
    projetos: ["moveon", "portfolio"],
  },
  {
    slug: "react",
    nome: "React",
    sigla: "⚛",
    cor: "#61dafb",
    categoria: "Front-end",
    desde: "jun. 2026",
    oQueE:
      "React é uma biblioteca para construir interfaces a partir de componentes: pedaços de tela que recebem dados e se atualizam sozinhos quando esses dados mudam.",
    comoUso: [
      "Telas do MoveOn em React: organograma interativo, cadastro em lote com pré-visualização e perfil com linha do tempo contratual.",
      "No Bardie, o app inteiro é em React Native, que usa os mesmos conceitos.",
    ],
    projetos: ["moveon", "bardie"],
  },
  {
    slug: "typescript",
    nome: "TypeScript",
    sigla: "TS",
    cor: "#3178c6",
    categoria: "Front-end",
    desde: "jun. 2026",
    oQueE:
      "TypeScript é JavaScript com tipos. Os tipos pegam erros antes de o código rodar, como chamar uma função com o dado errado.",
    comoUso: [
      "Front-end do MoveOn, app e API do Bardie, e este portfólio.",
      "No Bardie, a checagem de tipos roda a cada envio no GitHub Actions.",
    ],
    projetos: ["bardie", "moveon", "portfolio"],
  },
  {
    slug: "react-native",
    nome: "React Native",
    sigla: "RN",
    cor: "#61dafb",
    categoria: "Front-end",
    desde: "dez. 2026",
    oQueE:
      "React Native é um framework para criar apps de celular com React. Com o Expo, o mesmo código roda no Android, no iPhone e no navegador.",
    comoUso: [
      "O Bardie é feito em Expo e React Native, com navegação, câmera, GPS e upload de fotos.",
      "A versão web precisa funcionar bem no iPhone, então cuido de detalhes como rolagem, zoom e transições no navegador.",
    ],
    projetos: ["bardie"],
  },
  {
    slug: "azure-devops",
    nome: "Azure DevOps",
    sigla: "AZ",
    cor: "#0078d4",
    categoria: "Ferramentas",
    desde: "jun. 2026",
    oQueE:
      "Azure DevOps é a plataforma da Microsoft para times de software: quadro de tarefas (Boards), repositórios Git (Repos), pull requests e pipelines de build e deploy.",
    comoUso: [
      "Acompanho as sprints em Scrum pelo Boards e vinculo cada entrega a uma task.",
      "Já concluí mais de 200 pull requests, com code review e fluxo develop → main.",
    ],
    projetos: ["moveon"],
  },
  {
    slug: "git",
    nome: "Git",
    sigla: "git",
    cor: "#f05032",
    categoria: "Ferramentas",
    desde: "jun. 2026",
    oQueE:
      "Git é o sistema de controle de versão que guarda o histórico de cada mudança no código e permite que várias pessoas trabalhem no mesmo projeto sem se atropelar.",
    comoUso: [
      "Uso o fluxo develop → main no estágio e no Bardie.",
      "Sigo um padrão de mensagens de commit por tipo e camada, como FEAT[BE] e FIX[FE].",
      "Mantenho o Expense Tracker API público no GitHub, com histórico de commits e CI.",
    ],
    projetos: ["expense-tracker", "moveon", "bardie"],
  },
  {
    slug: "github-actions",
    nome: "GitHub Actions",
    sigla: "CI",
    cor: "#2088ff",
    categoria: "Ferramentas",
    desde: "dez. 2026",
    oQueE:
      "GitHub Actions roda tarefas automáticas no GitHub a cada envio de código, como testes e build. É a chamada integração contínua (CI).",
    comoUso: [
      "No Bardie, cada envio roda checagem de tipos, lint, formatação, testes do banco e o build da versão web.",
      "Outro workflow faz a cópia de segurança do banco.",
      "No Expense Tracker API, cada envio roda os testes com SQL Server em container, publica a imagem Docker no ghcr.io e a documentação no GitHub Pages.",
    ],
    projetos: ["expense-tracker", "bardie"],
  },
  {
    slug: "claude-code",
    nome: "Claude Code",
    sigla: "AI",
    cor: "#de7356",
    categoria: "Ferramentas",
    desde: "jun. 2026",
    oQueE:
      "Claude Code é um agente de IA para programação que trabalha direto no terminal e no repositório: lê o código, propõe mudanças e roda comandos.",
    comoUso: [
      "Uso como par de programação e como professor: no Bardie, cada mudança vem com a explicação de como funciona, o conceito por trás e o porquê da escolha.",
      "Crio skills próprias para automatizar tarefas repetidas do meu fluxo de trabalho.",
    ],
    projetos: ["expense-tracker", "bardie"],
  },
  {
    slug: "rider",
    nome: "JetBrains Rider",
    sigla: "RD",
    cor: "#dd1265",
    categoria: "Ferramentas",
    desde: "jun. 2026",
    oQueE: "Rider é a IDE da JetBrains para .NET: editor, depurador, testes e refatoração num lugar só.",
    comoUso: ["É onde desenvolvo e depuro a API do MoveOn no dia a dia."],
    projetos: ["moveon"],
  },
];

export const categorias: Categoria[] = ["Back-end", "Banco de dados", "Front-end", "Ferramentas"];

export const tecnologia = (slug: string) => stack.find((t) => t.slug === slug);

/** Âncora de cada categoria na página /stack/ (ex.: "Banco de dados" → "banco-de-dados"), usada pelo README. */
export const ancoraCategoria = (c: string) =>
  c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
