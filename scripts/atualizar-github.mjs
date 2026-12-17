// Roda na automação de deploy, todo dia: busca o calendário do GitHub e redesenha public/contribuicoes.svg.
// Os commits do estágio (Azure DevOps) não mudam aqui: eles vêm do script local gerar-contribuicoes.mjs.
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buscarGithub } from "./dados-github.mjs";

await buscarGithub(join(dirname(fileURLToPath(import.meta.url)), ".."));
await import("./gerar-svgs.mjs");