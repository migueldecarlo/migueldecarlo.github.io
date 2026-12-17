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
// Repositórios do Azure que contam como MoveOn; o resto vira "outros sistemas do BNE".
const REPOS_AZURE_MOVEON = config.azure.reposQueContamComoMoveOn;
// Repositórios públicos do GitHub que não entram (exercícios, privados e o próprio README de perfil).
const IGNORAR_GITHUB = config.ignorarNoGithub;
const rodar = (cmd) => execSync(cmd, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
const tentar = (fn, rotulo) => {
  try { return fn(); } catch { console.warn(`! pulando ${rotulo}`); return null; }
};

const dias = {}; // "aaaa-mm-dd" -> commits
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
    const id = REPOS_AZURE_MOVEON.includes(pr.repository.name) ? "moveon" : "bne-outros";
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
  prsPorMes: Object.fromEntries(Object.entries(prsPorMes).sort()),
  projetos,
};

const destino = join(raiz, "src/data/contribuicoes.json");
mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, JSON.stringify(resultado, null, 2) + "\n");
console.log(`\nSalvo em ${destino}: ${totalCommits} commits, ${prsTotal} PRs.`);

// Calendário 2D em SVG (estilo GitHub, tema escuro) para o README do perfil: public/contribuicoes.svg
const DESDE = "2026-06-01";
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const CORES = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const nivel = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);
const iso = (d) => d.toISOString().slice(0, 10);
const hoje = resultado.geradoEm;
const inicio = new Date(`${DESDE}T00:00:00Z`);
inicio.setUTCDate(inicio.getUTCDate() - inicio.getUTCDay());
const fim = new Date(`${hoje}T00:00:00Z`);

const CEL = 11, GAP = 3, PASSO = CEL + GAP, ESQ = 34, TOPO = 52;
let celulas = "", rotulos = "", col = 0, mesAnterior = -1;
for (let d = new Date(inicio); d <= fim; col++) {
  for (let lin = 0; lin < 7; lin++, d.setUTCDate(d.getUTCDate() + 1)) {
    const data = iso(d);
    if (data < DESDE || data > hoje) continue;
    const mes = d.getUTCMonth();
    if (mes !== mesAnterior && lin === 0 || (mesAnterior === -1)) {
      rotulos += `<text x="${ESQ + col * PASSO}" y="${TOPO - 8}" class="r">${MESES[mes]}</text>`;
      mesAnterior = mes;
    }
    const n = dias[data] ?? 0;
    celulas += `<rect x="${ESQ + col * PASSO}" y="${TOPO + lin * PASSO}" width="${CEL}" height="${CEL}" rx="2" fill="${CORES[nivel(n)]}"><title>${n} commit${n === 1 ? "" : "s"} em ${data.split("-").reverse().join("/")}</title></rect>`;
  }
}
const largura = Math.max(ESQ + col * PASSO + 16, 420);
const altura = TOPO + 7 * PASSO + 34;
const mesDesde = `${MESES[Number(DESDE.slice(5, 7)) - 1]}. ${DESDE.slice(0, 4)}`;
const legenda = CORES.map((c, i) => `<rect x="${largura - 16 - 28 - (5 - i) * PASSO}" y="${altura - 22}" width="${CEL}" height="${CEL}" rx="2" fill="${c}"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">
<style>text{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}.r{font-size:10px;fill:#7d8590}.t{font-size:13px;fill:#e6edf3;font-weight:600}.s{font-size:11px;fill:#7d8590}</style>
<rect x="0.5" y="0.5" width="${largura - 1}" height="${altura - 1}" rx="8" fill="#0d1117" stroke="#30363d"/>
<text x="16" y="24" class="t">${totalCommits} commits desde ${mesDesde}</text>
<text x="${largura - 16}" y="24" class="s" text-anchor="end">estágio + projetos pessoais</text>
${rotulos}
<text x="8" y="${TOPO + 1 * PASSO + 9}" class="r">seg</text><text x="8" y="${TOPO + 3 * PASSO + 9}" class="r">qua</text><text x="8" y="${TOPO + 5 * PASSO + 9}" class="r">sex</text>
${celulas}
<text x="${largura - 16 - 28 - 5 * PASSO - 6}" y="${altura - 13}" class="r" text-anchor="end">menos</text>${legenda}<text x="${largura - 16}" y="${altura - 13}" class="r" text-anchor="end">mais</text>
</svg>
`;
writeFileSync(join(raiz, "public/contribuicoes.svg"), svg);
console.log("Calendário salvo em public/contribuicoes.svg");
