import type { Json } from "@/components/Resposta";

export const perfil = {
  nome: "Miguel de Carlo Gomes",
  usuario: "migueldecarlogomes",
  avatar: "https://avatars.githubusercontent.com/migueldecarlogomes?s=460",
  cargo: "Desenvolvedor Back-end .NET",
  cidade: "Curitiba, PR",
  email: "migueldecarlogomes22@gmail.com",
  github: "https://github.com/migueldecarlogomes",
  linkedin: "https://www.linkedin.com/in/migueldecarlogomes",
  curriculo: "/miguel-de-carlo-gomes-cv.pdf",
  resumo:
    "Desenvolvo APIs em C# e .NET e gosto de entregar a funcionalidade inteira, do banco até a tela. Hoje faço estágio no BNE, onde trabalho no MoveOn, o sistema interno de gestão de pessoas.",
  inicioEstagio: "2026-06-01",
};

export const experiencia = {
  cargo: "Estagiário de Desenvolvimento Back-end",
  empresa: "BNE, Banco Nacional de Empregos",
  programa: "Escola de TI BNE",
  periodo: "jun. 2026 até hoje",
};

// O que a "API" do topo da página responde. Só fatos confirmados.
export const rotasApi: { caminho: string; corpo: Json }[] = [
  {
    caminho: "/miguel",
    corpo: {
      nome: "Miguel de Carlo Gomes",
      cargo: "Desenvolvedor Back-end .NET",
      cidade: "Curitiba, PR",
      estagio: "BNE, Escola de TI",
      faculdade: "ADS na UTP, 3º período",
      disponivel: true,
    },
  },
  {
    caminho: "/miguel/stack",
    corpo: {
      backend: ["C#", ".NET", "ASP.NET Core", "EF Core", "Dapper", "Node.js"],
      banco: ["SQL Server", "PostgreSQL"],
      frontend: ["Next.js", "React", "TypeScript"],
      testes: ["xUnit", "Testcontainers"],
      ferramentas: ["Git", "Docker", "Azure DevOps", "GitHub Actions"],
    },
  },
  {
    caminho: "/miguel/agora",
    corpo: {
      trabalhando: "MoveOn, gestão de pessoas do BNE",
      construindo: "Bardie, app de jogo social em bares",
      pullRequests: 211,
      foco: "me consolidar no back-end .NET",
    },
  },
];
