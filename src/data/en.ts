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
      "I ship features end to end, from API endpoints to Next.js screens, with code review on every pull request. Commit and PR counts are tracked live in the “My contributions” card.",
    ],
    areas: [
      {
        titulo: "Org chart and teams",
        itens: [
          "Interactive org chart: leader and team hierarchy assembled on the API with cycle prevention (nobody can become their own manager's manager), photos, zoom, and business-unit filters.",
          "Leadership management: managers across multiple teams, leadership tracks per team, and distinction between direct manager and team lead.",
          "Team leadership manager and full redesign of the teams screen.",
          "Smooth expand/collapse animations in the org chart with fluid zoom and performance optimizations.",
          "Automatic team creation and linking teams to business units.",
        ],
      },
      {
        titulo: "Employee records and bulk import",
        itens: [
          "Bulk CSV spreadsheet import with preview before saving, dynamic column mapping, and duplicate detection.",
          "Historical data loads for offboarded and rehired employees.",
          "Automatic username generation from email or name, city/state validation, and personal email support.",
          "Work schedule and model, stipend, and tenure shown directly in the employee directory.",
          "Create/edit screens (CRUD), employee profile page, and infinite-scroll directory with customizable columns.",
        ],
      },
      {
        titulo: "Contract lifecycle",
        itens: [
          "Rehire workflow with an interactive timeline of full contract history.",
          "Contract management tab allowing contract edits without generating unnecessary movement records.",
          "Cost centers and benefits for contractors, with non-cumulative rules, usage-date cycles, and alerts for missing start dates.",
        ],
      },
      {
        titulo: "HR analytics",
        itens: [
          "Turnover dashboard tracking early attrition (90–180 days) with filters by contract type, initiative, and hire month.",
          "Offboarding indicators and database health panel.",
          "Global search, HR alerts, exports, and bulk actions.",
          "Visual modernization across the platform, including dark-mode layout fixes.",
        ],
      },
      {
        titulo: "Administration and security",
        itens: [
          "Dedicated HR Admin role with granular permissions and administrative accounts hidden from day-to-day views.",
          "Domain parameter administration screen with soft deactivation and admin trash bin.",
          "External integration API, standardized error responses, and API security hardening.",
          "Production bug fixes: HTTP 500 errors, foreign key violations, out-of-range SQL Server dates, and JWT token registration.",
        ],
      },
    ],
    destaquesTecnicos: [
      "End-to-end feature delivery: ASP.NET Core endpoint, Entity Framework Core model, and Next.js UI.",
      "Real production debugging, including 500 errors in team listings, foreign key constraints, and SQL Server date overflows.",
      "Team collaboration using Scrum, pull request code reviews, and develop → main workflow in Azure DevOps.",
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
      "Team project built during Escola de TI BNE. I built the facial recognition together with the team and also worked on the API and UI for sign-in and the checkout flow.",
    ],
    areas: [
      {
        titulo: "Login and facial recognition",
        itens: [
          "Integrated authentication and facial biometric enrollment with the company's central SSO, safely migrating existing accounts.",
          "Automatic user provisioning on first sign-in and password recovery synced with the central login.",
          "Face-enrollment prompts, role-aware navigation menus, and facial recognition accuracy tuning.",
        ],
      },
      {
        titulo: "Checkout and Pix payments",
        itens: [
          "Unified checkout flow in the UI, always tied to the authenticated user.",
          "Pix checkout fixes: resolved foreign key issues on order creation and moved user sync outside the database transaction so SQL Server wouldn't abort purchases.",
          "Orders and statements reconciled across new user IDs and legacy accounts by email.",
          "Safe error handling and user-friendly messaging in the cart.",
        ],
      },
      {
        titulo: "Tablet kiosk and deployment",
        itens: [
          "Dedicated self-service tablet interface.",
          "Environment-based configuration for API and Pix credentials with domain-based API discovery.",
          "Kubernetes (AKS) deployment adjustments, sign-out flow, and removal of Google login.",
        ],
      },
    ],
    destaquesTecnicos: [
      "ASP.NET Core 8 API with Entity Framework Core and SQL Server; Next.js front-end using React Query, React Hook Form, and Zod.",
      "In-browser facial recognition backed by biometric enrollment stored via the API.",
      "Careful database transaction boundaries: keeping non-purchase side effects outside checkout transactions.",
      "Team workflow with code reviews on every Azure DevOps pull request and containerized Kubernetes deployment.",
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
      "Helped standardize API error responses and harden endpoint security.",
      "In Expense Tracker API, I built 16 endpoints with controllers, input validation, ProblemDetails errors, and OpenAPI docs.",
    ],
  },
  "entity-framework": {
    desde: "Jun 2026",
    oQueE:
      "Entity Framework Core is an ORM: it maps C# classes to database tables and translates LINQ queries into SQL so code interacts with the database without hand-writing SQL everywhere.",
    comoUso: [
      "Model MoveOn entities and relationships (employees, teams, direct managers, business units, contract history).",
      "Fixed a 500 error in team listings by disabling change tracking on read-only queries.",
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
