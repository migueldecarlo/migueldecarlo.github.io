import type { Metadata } from "next";
import Link from "next/link";
import { Barras } from "@/components/Barras";
import { Calendario } from "@/components/Calendario";
import { Secao } from "@/components/Secao";
import { projeto } from "@/data/projetos";
import { commitsPorMes, contribuicoes, maiorSequencia, projetosContrib } from "@/lib/contribuicoes";

export const metadata: Metadata = { title: "Contribuições" };

const NOMES: Record<string, string> = { "bne-outros": "Outros sistemas internos do BNE" };

export default function PaginaContribuicoes() {
  const { totais, dias, prsPorMes, geradoEm } = contribuicoes;
  // Projetos sem página própria (exercícios e projetos de estudo do GitHub) viram uma linha só.
  const agrupado: Record<string, { commits: number; prs: number }> = {};
  for (const [id, c] of Object.entries(projetosContrib)) {
    const chave = projeto(id === "publicar-azure-skill" ? "publicar-azure" : id) || NOMES[id] ? id : "estudos";
    agrupado[chave] ??= { commits: 0, prs: 0 };
    agrupado[chave].commits += c.commits;
    agrupado[chave].prs += c.prs;
  }
  const lista = Object.entries(agrupado)
    .map(([id, c]) => {
      const p = projeto(id === "publicar-azure-skill" ? "publicar-azure" : id);
      const nome = p?.nome ?? NOMES[id] ?? "Projetos de estudo (GitHub)";
      return { id, nome, href: p ? `/projetos/${p.slug}` : undefined, cor: p?.cor ?? "#71717a", ...c };
    })
    .sort((a, b) => b.commits + b.prs - (a.commits + a.prs));
  const maxTotal = Math.max(...lista.map((l) => l.commits + l.prs));

  const cartoes = [
    { valor: totais.prs, rotulo: "pull requests concluídos" },
    { valor: totais.commits, rotulo: "commits" },
    { valor: totais.diasAtivos, rotulo: "dias com commit" },
    { valor: maiorSequencia(dias), rotulo: "dias seguidos (recorde)" },
  ];

  return (
    <>
      <Secao rotulo="// contribuições" titulo="O que eu venho entregando">
        <p className="-mt-3 mb-8 max-w-2xl text-suave">
          Números tirados dos repositórios em que eu trabalho: os do estágio no Azure DevOps e os meus no GitHub. Atualizado em {geradoEm.split("-").reverse().join("/")}.
        </p>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-borda bg-borda md:grid-cols-4">
          {cartoes.map((c) => (
            <div key={c.rotulo} className="flex flex-col bg-superficie px-5 py-4">
              <dt className="text-sm text-suave">{c.rotulo}</dt>
              <dd className="order-first font-mono text-3xl font-bold">{c.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 rounded-xl border border-borda bg-superficie p-5">
          <h2 className="mb-4 font-mono text-xs text-apagado">{"// commits por dia"}</h2>
          <Calendario dias={dias} de="2026-06-01" ate={geradoEm} />
        </div>
      </Secao>

      <section className="mx-auto grid max-w-5xl gap-6 px-5 pb-14 md:grid-cols-2">
        <div className="rounded-xl border border-borda bg-superficie p-5">
          <h2 className="mb-5 font-mono text-xs text-apagado">{"// pull requests por mês (estágio)"}</h2>
          <Barras valores={prsPorMes} unidade="Pull requests" />
        </div>
        <div className="rounded-xl border border-borda bg-superficie p-5">
          <h2 className="mb-5 font-mono text-xs text-apagado">{"// commits por mês (todos os projetos)"}</h2>
          <Barras valores={commitsPorMes()} cor="#7dd3fc" unidade="Commits" />
        </div>
      </section>

      <Secao rotulo="// por projeto" titulo="Onde foi cada contribuição">
        <ul className="space-y-2.5">
          {lista.map((l) => {
            const linha = (
              <>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{l.nome}</span>
                  <span className="font-mono text-xs text-suave">
                    {l.commits > 0 && `${l.commits} commits`}{l.commits > 0 && l.prs > 0 && " · "}{l.prs > 0 && `${l.prs} PRs`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-superficie-2">
                  <div className="h-full rounded-full" style={{ width: `${((l.commits + l.prs) / maxTotal) * 100}%`, background: l.cor }} />
                </div>
              </>
            );
            return (
              <li key={l.id}>
                {l.href ? (
                  <Link href={l.href} className="block rounded-lg border border-borda bg-superficie p-3.5 transition hover:border-acento">{linha}</Link>
                ) : (
                  <div className="rounded-lg border border-borda bg-superficie p-3.5">{linha}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 rounded-xl border border-dashed border-borda p-5 text-sm leading-relaxed text-suave">
          <h2 className="font-mono text-xs text-apagado">{"// como esses números são gerados"}</h2>
          <p className="mt-2">
            Um script (<code className="font-mono text-texto">scripts/gerar-contribuicoes.mjs</code>) lê o histórico do Git dos repositórios, os meus repositórios públicos no GitHub e os pull requests concluídos no Azure DevOps.
            Ele guarda <strong className="text-texto">só contagens por dia e por projeto</strong>: nenhuma mensagem de commit, título de PR ou código da empresa sai do meu computador.
            Exercícios de faculdade e merges automáticos não entram na conta.
          </p>
        </div>
      </Secao>
    </>
  );
}
