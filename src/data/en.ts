import type { Json } from "@/components/Resposta";
import type { Categoria } from "./stack";

export const perfilEn = {
  cargo: ".NET Back-end Developer",
  cidade: "Curitiba, Brazil",
  curriculo: "/miguel-de-carlo-gomes-cv-en.pdf",
  resumo:
    "I build APIs with C# and .NET and enjoy delivering features end to end, from database to UI. Today I intern at BNE, working on MoveOn, the company's internal people management platform.",
};

export const experienciaEn = {
  cargo: "Back-end Development Intern",
  empresa: "BNE (Banco Nacional de Empregos)",
  programa: "Escola de TI BNE",
  periodo: "Jun 2026 – present",
};

export const rotasApiEn: { caminho: string; corpo: Json }[] = [
  {
    caminho: "/miguel",
    corpo: {
      name: "Miguel de Carlo Gomes",
      role: ".NET Back-end Developer",
      city: "Curitiba, Brazil",
      internship: "BNE, Escola de TI",
      degree: "Systems Analysis & Dev at UTP, 3rd semester",
      available: true,
    },
  },
  {
    caminho: "/miguel/stack",
    corpo: {
      backend: ["C#", ".NET", "ASP.NET Core", "EF Core", "Dapper", "Node.js"],
      database: ["SQL Server", "PostgreSQL"],
      frontend: ["Next.js", "React", "TypeScript"],
      testing: ["xUnit", "Testcontainers"],
      tools: ["Git", "Docker", "Azure DevOps", "GitHub Actions"],
    },
  },
  {
    caminho: "/miguel/now",
    corpo: {
      workingOn: "MoveOn, people management at BNE",
      building: "Bardie, social bar game app",
      pullRequests: 211,
      focus: "growing stronger in .NET back-end",
    },
  },
];

export const categoriasEn: Record<Categoria, string> = {
  "Back-end": "Back-end",
  "Banco de dados": "Databases",
  "Front-end": "Front-end",
  Ferramentas: "Tools",
};

type ProjetoTraducao = {
  tipo: string;
  periodo: string;
  resumo: string;
  problema: string;
  solucao: string[];
  destaquesTecnicos: string[];
  links?: string[];
  areas?: { titulo: string; itens: string[] }[];
  observacao?: string;
};

export const projetosEn: Record<string, ProjetoTraducao> = {
  "expense-tracker": {
    tipo: "Personal project · API",
    periodo: "Dec 2026",
    resumo: "Expense tracking REST API in C# and .NET: transactions, monthly budgets, and reports, with tests, Docker, and CI.",
    problema:
      "The code I write at my internship belongs to the company and can't be shown. I wanted a public C# and .NET project that shows the stack job posts ask for: API, database, tests, Docker, and CI. The theme is personal expense tracking.",
    solucao: [
      "Categories, expenses, and income, with filters by date range, category, and type, plus paging.",
      "Monthly budget per category: the report shows the balance and warns when spending passes 80% or goes over the limit.",
      "Month-by-month yearly summary and a ranking of the categories that spent the most in a period.",
      "16 endpoints, with errors in the standard ProblemDetails format and interactive docs (OpenAPI and Scalar).",
    ],
    destaquesTecnicos: [
      "ASP.NET Core Web API on .NET 10 with Entity Framework Core and SQL Server, in layers: controllers, services with the business rules, and data access.",
      "LINQ queries with GroupBy and filters, which EF Core turns into a GROUP BY in the database.",
      "T-SQL stored procedure (CTE, RANK, and SUM OVER), created by an EF Core migration and called with Dapper. The README explains when to use each one.",
      "42 xUnit tests: unit tests and integration tests that start the API with WebApplicationFactory against a real SQL Server in a container (Testcontainers).",
      "Dockerfile and docker compose (API and SQL Server with one command), and GitHub Actions that runs the tests, publishes the image to ghcr.io, and the docs to GitHub Pages.",
    ],
    links: ["Source code", "API docs"],
    observacao:
      "To try it, run docker compose up --build and open localhost:8080. The published docs show every endpoint. Built with Claude Code as a pair-programming partner.",
  },
  bardie: {
    tipo: "Personal project · app",
    periodo: "Dec 2026 – present",
    resumo: "Competitive night-out game: check in at a real bar, join the evening match, and score points for what you do there.",
    problema:
      "Going out to a bar with friends doesn't have a scoreboard. Bardie turns the night into a game: check in at a real bar, join that night's match, and earn points through pool, darts, card games, karaoke, and meeting people.",
    solucao: [
      "Nightly match: GPS-verified check-in, live leaderboard, activity feed, and MVP voting.",
      "Private rooms for birthdays or house hangouts, with invite by code, link, or QR.",
      "Planned nights out: friends pick up to 5 bars, vote, and the poll closes automatically before heading out.",
      "Crews (recurring friend groups with their own scoreboard), feed, stories, chat, blocking, and reporting.",
      "Responsible drinking tools: drink limits nobody can override and a quick help alert to your group.",
    ],
    destaquesTecnicos: [
      "Node.js and Hono API with 22 modules and 170+ endpoints in clean layers (routes → Zod validation → service → repository), with auth and rate limiting enforced on every new route.",
      "PostgreSQL on Supabase with PostGIS for GPS distance verification, bar venues sourced from OpenStreetMap, and Row-Level Security (RLS) across every table.",
      "Database-scheduled jobs (pg_cron) that open and close matches, tally MVP votes, and compute rankings automatically.",
      "77 automated tests (API and app), including an end-to-end simulation of a full night out via API, plus database policy tests running in an in-memory Postgres (PGlite).",
      "Expo and React Native app installable as a PWA on iOS and Android, with GitHub Actions CI and Vercel deployment.",
    ],
    links: ["Open app", "Demo repository"],
    observacao:
      "Currently in testing with friends (6 people in the first round). The public repo shows the real project structure; the full source code lives in a private repo that I'm happy to walk through in a call. Built with Claude Code as a pair-programming partner.",
  },
  moveon: {
    tipo: "Internship at BNE · internal system",
    periodo: "Jun 2026 – present",
    resumo: "BNE's internal people management platform: employees, teams, org chart, and HR analytics.",
    problema:
      "HR needs clear visibility into who belongs to each team, reporting lines, hires and offboarding, and key metrics like turnover. MoveOn brings all of that into a single platform.",
    solucao: [
      "I own features end to end: database model, API rules, and UI, with code review on every pull request. Below is how I built the main parts.",
    ],
    areas: [
      {
        titulo: "Org chart",
        itens: [
          "The API builds the tree with EF Core: each person's superior is resolved by priority (direct leader, manager, team manager).",
          "Before responding, it walks the reporting chain with a HashSet to cut cycles and returns only nodes and edges.",
          "In the UI, React Flow draws and Dagre positions. Layout is recomputed only when the structure changes and, above 150 nodes, only what is visible gets rendered.",
          "The camera frames the team you open, with zoom and duration based on how far away it is.",
        ],
      },
      {
        titulo: "CSV import",
        itens: [
          "I built the preview step: the API validates CPF (Brazilian tax ID), team, leader, and duplicates (in the database and in the file itself) before saving.",
          "Lookup tables are loaded into in-memory dictionaries, so there isn't one database query per row.",
          "Saving uses a transaction with savepoints: an error rolls back only its own row. Leaders that appear further down the file are linked at the end.",
        ],
      },
      {
        titulo: "Turnover and dashboard",
        itens: [
          "Endpoint that calculates the exit rate within 90 days and from 91 to 180, over total hires.",
          "LINQ groupings by role, level, reason, and month, with filters by business unit, team, and contract.",
          "The HR dashboard queried the database several times for each month (N+1). I replaced that with a few AsNoTracking queries.",
        ],
      },
      {
        titulo: "Errors, security, and tests",
        itens: [
          "A single place translates EF Core and SQL Server exceptions (foreign key, duplicate, deadlock) into HTTP status codes and per-field messages.",
          "Rate limiting on login, CORS with explicit origins, and role-based permissions.",
          "40+ xUnit tests covering imports, errors, permissions, and contract rules.",
          "500 error on the team list: EF Core was tracking leaders from other teams. Fixed with AsNoTracking and an AutoMapper change.",
        ],
      },
      {
        titulo: "Contracts and history",
        itens: [
          "Rehiring reactivates the same record and saves a movement with team, role, and leader before and after. The timeline is built from those records.",
          "Contractor benefits per yearly cycle: the API finds the cycle from the usage date and rejects repeated or out-of-period use.",
          "Contractor agreements and amendments, with renewal alerts.",
        ],
      },
      {
        titulo: "Other deliveries",
        itens: [
          "Integration API for other systems, with paging and fetching only what changed since the last sync.",
          "HR Admin role with its own permissions, and management of parameter tables with deactivation and a trash bin.",
          "Global search, HR alerts, exports, and bulk actions.",
        ],
      },
    ],
    destaquesTecnicos: [
      "ASP.NET Core 8 API with Entity Framework Core and SQL Server; Next.js UI with React Query.",
      "Rules live in the API (hierarchy, turnover, contract cycles). The UI receives the finished result and only displays it.",
      "Read-only queries use AsNoTracking, so EF Core doesn't track what won't be saved.",
      "Teamwork with Scrum, code review, and a develop → main flow in Azure DevOps.",
    ],
    observacao: "Internal system: source code and screenshots are private. This page covers only the features and my contributions.",
  },
  snackpay: {
    tipo: "Internship at BNE · internal system · team project",
    periodo: "Jun 2026 – Oct 2026",
    resumo: "Self-service snack fridge for BNE employees: people identify themselves by face on a tablet, pay via Pix, and the system tracks inventory.",
    problema:
      "Employees buy snacks at the office, so the company needed an effortless way to identify buyers, collect payments, and track stock. With SnackPay, people identify themselves, pick snacks, and pay via Pix while admins monitor inventory, users, and statements.",
    solucao: [
      "Team project built at Escola de TI BNE, including the facial recognition. My part was connecting the biometrics to the company's central login, building the face enrollment screen, and working on the Pix checkout flow.",
    ],
    areas: [
      {
        titulo: "Facial recognition in SnackPay",
        itens: [
          "Built as a team. In the ASP.NET Core API, I connected face enrollment and face login to the company's central login.",
          "The browser turns the face into a vector of 1,024 numbers, and the API looks for the closest enrolled match.",
          "I built the face enrollment screen in Next.js, the endpoint that tells whether a person already has a face enrolled, and tuned the similarity threshold.",
          "I migrated existing users to the central login with read-only access to the old database.",
        ],
      },
      {
        titulo: "Pix checkout",
        itens: [
          "User sync ran inside the purchase transaction, and a failure there made SQL Server abort everything. I moved it to before the transaction.",
          "Old purchases and statements still show up: the API links the old account to the new one by email.",
          "A single checkout flow in the UI, always under the signed-in user.",
        ],
      },
      {
        titulo: "Tablet and deployment",
        itens: [
          "Self-service tablet screen, built with the team.",
          "API and Pix configured through environment variables, plus changes to the Kubernetes (AKS) deployment.",
        ],
      },
    ],
    destaquesTecnicos: [
      "ASP.NET Core 8 API with Entity Framework Core and SQL Server; Next.js UI with React Query, React Hook Form, and Zod.",
      "Only purchase data goes into the purchase transaction. Everything else runs first, so an outside failure doesn't cancel the order.",
      "Teamwork with code review on every Azure DevOps pull request and containerized deployment on Kubernetes.",
    ],
    observacao: "Internal team project from Escola de TI BNE: source code and UI screenshots are private. This page summarizes the features and my part.",
  },
  portfolio: {
    tipo: "Personal project · website",
    periodo: "Dec 2026",
    resumo: "This portfolio: every technology and project from my GitHub README has its own dedicated page.",
    problema:
      "A GitHub README shows your stack as icons, but doesn't explain what each tool does or where you actually used it. Recruiters need real context in seconds.",
    solucao: [
      "Every icon on my GitHub profile README links directly to its page here, explaining what it is, how I use it, and which projects rely on it.",
      "Contributions page generated from my repositories and pull requests using counts only — no company code exposed.",
    ],
    destaquesTecnicos: [
      "Next.js with static export, automatically deployed to GitHub Pages on every push.",
      "A Node.js script aggregates Git, GitHub, and Azure DevOps data to build contribution stats and the activity calendar.",
    ],
    links: ["Source code"],
  },
};

type TecnologiaTraducao = {
  desde: string;
  oQueE: string;
  comoUso: string[];
};

export const stackEn: Record<string, TecnologiaTraducao> = {
  csharp: {
    desde: "Jun 2026",
    oQueE:
      "C# is Microsoft's strongly typed, object-oriented programming language. It's the core language of the .NET ecosystem, widely used for enterprise systems, APIs, and games.",
    comoUso: [
      "My daily driver at my internship: business rules, services, and controllers for the MoveOn API.",
      "Write domain validations such as org-chart cycle prevention and duplicate detection during bulk imports.",
      "Started with desk-checking exercises and the Marmitech API before joining the internship.",
      "In Expense Tracker API, a public project of mine, I wrote the budget and report rules and the xUnit tests.",
    ],
  },
  dotnet: {
    desde: "Jun 2026",
    oQueE:
      ".NET is Microsoft's platform for running C# applications. It provides the runtime, libraries, and tooling to build APIs, web apps, background services, and more.",
    comoUso: [
      "Work with .NET 8 on the MoveOn API.",
      "Use dependency injection to organize services such as People Analytics and JWT handling.",
      "Use ecosystem libraries like AutoMapper (mapping between entities and DTOs) and CsvHelper (parsing CSV spreadsheets).",
      "Expense Tracker API runs on .NET 10, with dependency injection, Dapper, and tests with xUnit and Testcontainers.",
    ],
  },
  "aspnet-core": {
    desde: "Jun 2026",
    oQueE:
      "ASP.NET Core is the .NET framework for building web APIs and applications. It handles HTTP requests, runs middlewares (auth, error handling), and routes traffic to the right controller.",
    comoUso: [
      "Build REST endpoints for MoveOn: employees, teams, org chart, bulk imports, turnover, and rehires.",
      "Work with JWT authentication and role-based permissions (Master, Admin, HR Admin).",
      "Centralized API error handling: EF Core and SQL Server exceptions become HTTP status codes and per-field messages.",
      "In Expense Tracker API, I built 16 endpoints with controllers, input validation, ProblemDetails errors, and OpenAPI docs.",
    ],
  },
  "entity-framework": {
    desde: "Jun 2026",
    oQueE:
      "Entity Framework Core is an ORM: it maps C# classes to database tables and translates LINQ queries into SQL so code interacts with the database without hand-writing SQL everywhere.",
    comoUso: [
      "Model MoveOn entities and relationships (employees, teams, direct managers, business units, contract history).",
      "Replaced the dashboard's several queries per month (N+1) with a few AsNoTracking queries, and fixed a 500 error caused by tracking on the team list.",
      "Resolved foreign key violations when unlinking managers from teams.",
      "In Expense Tracker API, I use migrations and LINQ queries with GroupBy and filters, which EF Core turns into a GROUP BY in the database.",
    ],
  },
  nodejs: {
    desde: "Dec 2026",
    oQueE:
      "Node.js is the runtime for running JavaScript (and TypeScript) on the server outside the browser. It's widely used for APIs, automation scripts, and CLI tools.",
    comoUso: [
      "Bardie's API runs on Node.js 24 with TypeScript and Hono: 22 modules and 170+ routes.",
      "Structure every module in layers: routes, Zod validation (schema), business logic (service), and database access (repository).",
      "Every authenticated route runs through auth, per-user rate limiting, and request body size middlewares.",
      "Database access is injected into the API, allowing 52 API tests to run against a fake DB using Node's native test runner.",
      "In production, the same API runs as a serverless function on Vercel; I also write Node scripts such as venue opening-hours importers.",
    ],
  },
  "sql-server": {
    desde: "Jun 2026",
    oQueE:
      "SQL Server is Microsoft's relational database management system. It stores structured data across related tables and answers queries in SQL.",
    comoUso: [
      "Powers MoveOn: employees, teams, role changes, and contract history.",
      "Fixed a SqlDateTime overflow bug during bulk imports of offboarded employees.",
      "Maintain referential integrity when creating, transferring, and offboarding employees.",
      "In Expense Tracker API, I wrote a T-SQL stored procedure (CTE, RANK, and SUM OVER), created by a migration and called with Dapper.",
    ],
  },
  postgresql: {
    desde: "Dec 2026",
    oQueE:
      "PostgreSQL is a powerful open-source relational database known for reliability and rich extensions like PostGIS for geospatial queries.",
    comoUso: [
      "Powers Bardie, hosted on Supabase.",
      "Use Row-Level Security (RLS) policies so every user can only read and modify authorized data.",
      "Use PostGIS to query nearby bars by GPS distance and pg_cron to automatically open and close scheduled matches.",
      "Run migration and policy tests in an in-memory Postgres (PGlite) on every push.",
    ],
  },
  nextjs: {
    desde: "Jun 2026",
    oQueE:
      "Next.js is a React framework for building websites and web apps with file-based routing, server rendering, and static site generation.",
    comoUso: [
      "MoveOn's front-end is built with Next.js: I built screens for the interactive org chart, bulk import, and turnover dashboard.",
      "This portfolio is also built with Next.js and exported as a static site.",
    ],
  },
  react: {
    desde: "Jun 2026",
    oQueE:
      "React is a library for building UIs out of reusable components that automatically re-render whenever their data changes.",
    comoUso: [
      "Built React screens in MoveOn: interactive org chart, bulk import with live preview, and employee profile with contract timeline.",
      "In Bardie, the entire app is built in React Native using the same component patterns.",
    ],
  },
  typescript: {
    desde: "Jun 2026",
    oQueE:
      "TypeScript adds static types to JavaScript, catching bugs like passing the wrong data shape before the code even runs.",
    comoUso: [
      "Used across MoveOn's front-end, Bardie's app and API, and this portfolio.",
      "In Bardie, strict type-checking runs on every push via GitHub Actions.",
    ],
  },
  "react-native": {
    desde: "Dec 2026",
    oQueE:
      "React Native is a framework for building mobile apps with React. With Expo, one codebase targets Android, iOS, and the web.",
    comoUso: [
      "Bardie is built with Expo and React Native, integrating navigation, camera, GPS, and photo uploads.",
      "The web build needs to feel great on iPhone, so I fine-tune scrolling, zoom behavior, and mobile browser transitions.",
    ],
  },
  "azure-devops": {
    desde: "Jun 2026",
    oQueE:
      "Azure DevOps is Microsoft's platform for software teams: task boards (Boards), Git repositories (Repos), pull requests, and CI/CD pipelines.",
    comoUso: [
      "Track Scrum sprints on Boards and link every deliverable to a work item.",
      "Completed 200+ pull requests following code reviews and a develop → main branch workflow.",
    ],
  },
  git: {
    desde: "Jun 2026",
    oQueE:
      "Git is the version control system that tracks code history and lets teams collaborate safely on the same codebase.",
    comoUso: [
      "Follow a develop → main branching workflow at my internship and on Bardie.",
      "Use structured commit prefixes by type and layer, such as FEAT[BE] and FIX[FE].",
      "I keep Expense Tracker API public on GitHub, with commit history and CI.",
    ],
  },
  "github-actions": {
    desde: "Dec 2026",
    oQueE:
      "GitHub Actions automates workflows on every push — running tests, linting, and builds as continuous integration (CI).",
    comoUso: [
      "In Bardie, every push runs type-checking, linting, formatting checks, database tests, and the web build.",
      "A separate scheduled workflow backs up the database automatically.",
      "In Expense Tracker API, every push runs the tests against SQL Server in a container, publishes the Docker image to ghcr.io, and the docs to GitHub Pages.",
    ],
  },
  "claude-code": {
    desde: "Jun 2026",
    oQueE:
      "Claude Code is an AI coding agent that operates directly in the terminal and repository — reading code, proposing edits, and running commands.",
    comoUso: [
      "Use it as a pair programmer and tutor: on Bardie, every change comes with an explanation of how it works, the underlying concept, and why it was chosen.",
      "Author custom skills to automate repetitive tasks in my daily workflow.",
    ],
  },
  rider: {
    desde: "Jun 2026",
    oQueE: "Rider is JetBrains' IDE for .NET — editor, debugger, test runner, and refactoring tools in one place.",
    comoUso: ["Where I write and debug the MoveOn API every day."],
  },
};
