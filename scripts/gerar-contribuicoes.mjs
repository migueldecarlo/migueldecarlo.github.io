// Gera src/data/contribuicoes.json com CONTAGENS de commits e pull requests.
// Nenhuma mensagem de commit, título de PR ou código entra no arquivo: só números por dia e por projeto.
//
// Como rodar (da raiz do portfólio):
//   1. Copie scripts/config.exemplo.json para scripts/config.local.json e preencha (esse arquivo não vai para o Git).
//   2. node scripts/gerar-contribuicoes.mjs
// Precisa de: git, gh (logado) e az (logado com a extensão azure-devops) — o que faltar é pulado.

import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const arquivoConfig = join(raiz, "scripts/config.local.json");
if (!existsSync(arquivoConfig)) {
  console.error("Crie scripts/config.local.json a partir de scripts/config.exemplo.json.");
  process.exit(1);
}
const config = JSON.parse(readFileSync(arquivoConfig, "utf8").replace(/^\uFEFF/, ""));

const AUTOR = config.autor; // filtro de autor do git, sem diferenciar maiúsculas
const GITHUB_USUARIO = config.githubUsuario;
const AZURE_ORG = config.azure.org;
const AZURE_EMAIL = config.azure.email;
const AZURE_PROJETOS = config.azure.projetos;
// Repositórios locais (privados ou da empresa). Cada um soma no projeto indicado.
const REPOS_LOCAIS = config.reposLocais;
// Repositórios do Azure de cada projeto da empresa (ex.: { "moveon": ["MoveOn-API"] }); o resto vira "outros sistemas do BNE".
const REPOS_AZURE_PROJETO = config.azure.reposPorProjeto ?? { moveon: config.azure.reposQueContamComoMoveOn ?? [] };
const PROJETOS_EMPRESA = Object.keys(REPOS_AZURE_PROJETO);
// Repositórios públicos do GitHub que não entram (exercícios, privados e o próprio README de perfil).
const IGNORAR_GITHUB = config.ignorarNoGithub;
const rodar = (cmd) => execSync(cmd, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
const tentar = (fn, rotulo) => {
  try { return fn(); } catch { console.warn(`! pulando ${rotulo}`); return null; }
};

const dias = {}; // "aaaa-mm-dd" -> commits
const diasEstagio = {}; // só os commits que não estão no GitHub (repositórios da empresa no Azure)
const projetos = {}; // id -> { commits, prs, porDia }
const somar = (obj, chave, n = 1) => { obj[chave] = (obj[chave] ?? 0) + n; };
const projeto = (id) => (projetos[id] ??= { commits: 0, prs: 0, porMes: {} });

function contarCommit(id, data) {
  somar(dias, data);
  const p = projeto(id);
  p.commits++;
  somar(p.porMes, data.slice(0, 7));
}

// 1. Repositórios locais
for (const { projeto: id, caminho } of REPOS_LOCAIS) {
  if (!existsSync(join(caminho, ".git"))) { console.warn(`! sem repositório em ${caminho}`); continue; }
  const saida = tentar(() => rodar(`git -C "${caminho}" log --all --no-merges -i --author="${AUTOR}" --format=%ad --date=short`), caminho);
  if (!saida) continue;
  const datas = saida.split(/\r?\n/).filter(Boolean);
  datas.forEach((d) => contarCommit(id, d));
  if (PROJETOS_EMPRESA.includes(id)) datas.forEach((d) => somar(diasEstagio, d));
  console.log(`✓ ${caminho}: ${datas.length} commits`);
}

// 2. Repositórios públicos do GitHub
const repos = tentar(() => JSON.parse(rodar(`gh api "user/repos?affiliation=owner&per_page=100"`)), "GitHub") ?? [];
for (const r of repos) {
  if (r.fork || IGNORAR_GITHUB.includes(r.name)) continue;
  const saida = tentar(
    () => rodar(`gh api --paginate "repos/${GITHUB_USUARIO}/${r.name}/commits?author=${GITHUB_USUARIO}&per_page=100" --jq ".[].commit.author.date"`),
    r.name,
  );
  if (!saida) continue;
  const datas = saida.split(/\r?\n/).filter(Boolean).map((d) => d.slice(0, 10));
  datas.forEach((d) => contarCommit(r.name, d));
  console.log(`✓ github/${r.name}: ${datas.length} commits`);
}

// 3. Pull requests no Azure DevOps (só contagens)
const prsPorMes = {};
let prsTotal = 0;
for (const proj of AZURE_PROJETOS) {
  const lista = tentar(
    () => JSON.parse(rodar(`az repos pr list --org ${AZURE_ORG} --project "${proj}" --creator ${AZURE_EMAIL} --status completed --top 2000 -o json`)),
    `Azure ${proj}`,
  );
  if (!lista) continue;
  for (const pr of lista) {
    const id = PROJETOS_EMPRESA.find((p) => REPOS_AZURE_PROJETO[p].includes(pr.repository.name)) ?? "bne-outros";
    projeto(id).prs++;
    somar(prsPorMes, pr.creationDate.slice(0, 7));
    prsTotal++;
  }
  console.log(`✓ Azure ${proj}: ${lista.length} PRs`);
}

const totalCommits = Object.values(dias).reduce((a, b) => a + b, 0);
const resultado = {
  geradoEm: new Date().toISOString().slice(0, 10),
  totais: { commits: totalCommits, prs: prsTotal, diasAtivos: Object.keys(dias).length },
  dias: Object.fromEntries(Object.entries(dias).sort()),
  diasEstagio: Object.fromEntries(Object.entries(diasEstagio).sort()),
  prsPorMes: Object.fromEntries(Object.entries(prsPorMes).sort()),
  projetos,
};

const destino = join(raiz, "src/data/contribuicoes.json");
mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, JSON.stringify(resultado, null, 2) + "\n");
console.log(`\nSalvo em ${destino}: ${totalCommits} commits, ${prsTotal} PRs.`);

// Atualiza o GitHub e desenha o calendário (public/contribuicoes.svg) com os números novos.
await import("./atualizar-github.mjs");
