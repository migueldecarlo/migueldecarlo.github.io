import dados from "@/data/contribuicoes.json";

export type Contribuicoes = typeof dados;
export const contribuicoes = dados;

type ProjetoContrib = { commits: number; prs: number; porMes: Record<string, number> };
export const projetosContrib = dados.projetos as Record<string, ProjetoContrib>;

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export const nomeMes = (aaaaMm: string) => {
  const [a, m] = aaaaMm.split("-").map(Number);
  return `${MESES[m - 1]}/${String(a).slice(2)}`;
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
