import type { Metadata } from "next";
import Link from "next/link";
import { Barras } from "@/components/Barras";
import { Calendario } from "@/components/Calendario";
import { PaginaPerfil } from "@/components/Perfil";
import { projeto } from "@/data/projetos";
import { commitsPorMes, contribuicoes, maiorSequencia, projetosContrib } from "@/lib/contribuicoes";

export const metadata: Metadata = { title: "Contribuições" };

const NOMES: Record<string, string> = { "bne-outros": "Outros sistemas internos do BNE" };

export default function PaginaContribuicoes() {
  const { totais, dias, prsPorMes, geradoEm } = contribuicoes;

  // Projetos sem página própria (exercícios e projetos de estudo) viram uma linha só.
  const agrupado: Record<string, { commits: number; prs: number }> = {};
  for (const [id, c] of Object.entries(projetosContrib)) {
    const chave = projeto(id) || NOMES[id] ? id : "estudos";
    agrupado[chave] ??= { commits: 0, prs: 0 };
    agrupado[chave].commits += c.commits;
    agrupado[chave].prs += c.prs;
  }
  const lista = Object.entries(agrupado)
    .map(([id, c]) => {
      const p = projeto(id);
      return { id, nome: p?.nome ?? NOMES[id] ?? "Projetos de estudo", href: p ? `/projetos/${p.slug}/` : undefined, ...c };
    })
    .sort((a, b) => b.commits + b.prs - (a.commits + a.prs));
  const maxTotal = Math.max(...lista.map((l) => l.commits + l.prs));

  const numeros = [
    { valor: totais.commits, rotulo: "commits" },
    { valor: totais.prs, rotulo: "pull requests no estágio" },
    { valor: totais.diasAtivos, rotulo: "dias com commit" },
    { valor: maiorSequencia(dias), rotulo: "dias seguidos (recorde)" },
  ];

  return (
    <PaginaPerfil>
      <h2 className="mb-2 text-base">
        {totais.commits} commits desde jun. 2026
        <span className="ml-2 text-sm font-normal text-suave">atualizado em {geradoEm.split("-").reverse().join("/")}</span>
      </h2>
      <div className="rounded-md border border-borda p-4">
        <Calendario dias={dias} de="2026-06-01" ate={geradoEm} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {numeros.map((n) => (
          <div key={n.rotulo} className="flex flex-col rounded-md border border-borda px-4 py-3">
            <dt className="text-xs text-suave">{n.rotulo}</dt>
            <dd className="order-first text-2xl font-semibold">{n.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="rounded-md border border-borda p-4">
          <h3 className="mb-4 text-sm font-semibold">Commits por mês</h3>
          <Barras valores={commitsPorMes()} unidade="Commits" />
        </section>
        <section className="rounded-md border border-borda p-4">
          <h3 className="mb-4 text-sm font-semibold">Pull requests por mês (estágio)</h3>
          <Barras valores={prsPorMes} cor="#4493f8" unidade="Pull requests" />
        </section>
      </div>

      <section className="mt-6">
        <h3 className="mb-2 text-base font-semibold">Por projeto</h3>
        <ul className="divide-y divide-borda rounded-md border border-borda">
          {lista.map((l) => (
            <li key={l.id} className="px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                {l.href ? <Link href={l.href} className="font-semibold text-link hover:underline">{l.nome}</Link> : <span className="font-semibold">{l.nome}</span>}
                <span className="text-xs text-suave">
                  {l.commits > 0 && `${l.commits} commits`}{l.commits > 0 && l.prs > 0 && " · "}{l.prs > 0 && `${l.prs} PRs`}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-superficie-2">
                <div className="h-full rounded-full bg-verde-claro" style={{ width: `${((l.commits + l.prs) / maxTotal) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-xs leading-relaxed text-suave">
        Os números vêm de um script que lê o Git dos meus repositórios, o GitHub e os pull requests do Azure DevOps. Ele guarda só contagens por dia e por projeto: nenhuma mensagem de commit, título de PR ou código da empresa sai do meu computador.
      </p>
    </PaginaPerfil>
  );
}
