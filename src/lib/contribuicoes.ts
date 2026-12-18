import dados from "@/data/contribuicoes.json";
import github from "@/data/github.json";

export type Contribuicoes = typeof dados;
export const contribuicoes = dados;

type ProjetoContrib = { commits: number; prs: number; porMes: Record<string, number> };
export const projetosContrib = dados.projetos as Record<string, ProjetoContrib>;

const MESES_PT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const nomeMes = (aaaaMm: string, idioma: "pt" | "en" = "pt") => {
  const [a, m] = aaaaMm.split("-").map(Number);
  const meses = idioma === "en" ? MESES_EN : MESES_PT;
  return `${meses[m - 1]}/${String(a).slice(2)}`;
};

const iso = (d: Date) => d.toISOString().slice(0, 10);

export type Celula = { data: string; total: number; fora: boolean };

/** Semanas (colunas de domingo a sábado) entre `de` e `ate`, no estilo do gráfico do GitHub. */
export function semanas(dias: Record<string, number>, de: string, ate: string): Celula[][] {
  const inicio = new Date(`${de}T00:00:00Z`);
  inicio.setUTCDate(inicio.getUTCDate() - inicio.getUTCDay());
  const fim = new Date(`${ate}T00:00:00Z`);
  const resultado: Celula[][] = [];
  for (let d = new Date(inicio); d <= fim; ) {
    const semana: Celula[] = [];
    for (let i = 0; i < 7; i++) {
      const data = iso(d);
      semana.push({ data, total: dias[data] ?? 0, fora: data < de || data > ate });
      d.setUTCDate(d.getUTCDate() + 1);
    }
    resultado.push(semana);
  }
  return resultado;
}

export const nivel = (n: number) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);

export function totalNoPeriodo(porMes: Record<string, number>) {
  return Object.values(porMes).reduce((a, b) => a + b, 0);
}

/** Sequência mais longa de dias seguidos com pelo menos 1 commit. */
export function maiorSequencia(dias: Record<string, number>) {
  const datas = Object.keys(dias).filter((d) => dias[d] > 0).sort();
  let melhor = 0;
  let atual = 0;
  let anterior: Date | null = null;
  for (const d of datas) {
    const data = new Date(`${d}T00:00:00Z`);
    atual = anterior && (data.getTime() - anterior.getTime()) / 86_400_000 === 1 ? atual + 1 : 1;
    melhor = Math.max(melhor, atual);
    anterior = data;
  }
  return melhor;
}

/** Commits por mês somando todos os projetos. */
export function commitsPorMes() {
  const meses: Record<string, number> = {};
  for (const [data, n] of Object.entries(dados.dias as Record<string, number>)) {
    const m = data.slice(0, 7);
    meses[m] = (meses[m] ?? 0) + n;
  }
  return meses;
}

// ---------- Contribuições ao vivo ----------
// O calendário junta duas fontes: o gráfico do GitHub (API pública e gratuita, lida no navegador a cada visita)
// e os commits do estágio, que ficam no Azure DevOps e vêm do script local (só contagens por dia).

export const URL_API_GITHUB = "https://github-contributions-api.jogruber.de/v4/migueldecarlogomes?y=last";
export const diasEstagio = (dados as { diasEstagio?: Record<string, number> }).diasEstagio ?? {};
export const githubNoBuild = github as { atualizadoEm: string; dias: Record<string, number> };

export function juntar(...fontes: Record<string, number>[]) {
  const total: Record<string, number> = {};
  for (const f of fontes) for (const [d, n] of Object.entries(f)) total[d] = (total[d] ?? 0) + n;
  return total;
}

const somarDias = (data: string, n: number) => {
  const d = new Date(`${data}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};

/** Números do quadro: últimos 12 meses, dias ativos, sequência atual e recorde. */
export function resumo(dias: Record<string, number>, hoje: string) {
  const umAno = somarDias(hoje, -364);
  const ativos = Object.keys(dias).filter((d) => dias[d] > 0 && d >= umAno && d <= hoje).sort();
  const total = ativos.reduce((s, d) => s + dias[d], 0);
  // A sequência atual não quebra só porque hoje ainda não teve commit.
  let atual = 0;
  for (let d = (dias[hoje] ?? 0) > 0 ? hoje : somarDias(hoje, -1); (dias[d] ?? 0) > 0; d = somarDias(d, -1)) atual++;
  // O calendário começa no mês da primeira contribuição (no máximo 12 meses atrás).
  const de = ativos.length ? `${ativos[0].slice(0, 7)}-01` > umAno ? `${ativos[0].slice(0, 7)}-01` : umAno : umAno;
  return { total, diasAtivos: ativos.length, atual, recorde: maiorSequencia(dias), de };
}