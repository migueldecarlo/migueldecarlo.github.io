import type { Metadata } from "next";
import Link from "next/link";
import { Barras } from "@/components/Barras";
import { Calendario } from "@/components/Calendario";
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
    { valor: maiorSequencia(dias), rotulo: "dias seguidos, meu recorde" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h1 className="titulo text-6xl md:text-8xl">Contribuições</h1>
      <p className="mt-6 max-w-2xl text-xl text-suave">
        Tudo o que eu commitei desde junho de 2026, no estágio e nos meus projetos. Atualizado em {geradoEm.split("-").reverse().join("/")}.
      </p>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {numeros.map((n) => (
          <div key={n.rotulo} className="flex flex-col border-t-2 border-tinta pt-3">
            <dt className="text-sm text-suave">{n.rotulo}</dt>
            <dd className="titulo order-first text-5xl md:text-6xl">{n.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 rounded-[28px] bg-cartao p-6 md:p-8">
        <Calendario dias={dias} de="2026-06-01" ate={geradoEm} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[28px] bg-cartao p-6 md:p-8">
          <h2 className="font-semibold">Commits por mês</h2>
          <div className="mt-6"><Barras valores={commitsPorMes()} unidade="Commits" /></div>
        </section>
        <section className="rounded-[28px] bg-cartao p-6 md:p-8">
          <h2 className="font-semibold">Pull requests por mês no estágio</h2>
          <div className="mt-6"><Barras valores={prsPorMes} cor="#b3a0ff" unidade="Pull requests" /></div>
        </section>
      </div>

      <section className="pt-20">
        <h2 className="titulo text-4xl">Por projeto</h2>
        <ul className="mt-8">
          {lista.map((l) => (
            <li key={l.id} className="grid gap-3 border-t border-linha py-5 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-10">
              <div className="flex items-baseline justify-between gap-3">
                {l.href ? <Link href={l.href} className="text-lg font-semibold hover:text-violeta">{l.nome}</Link> : <span className="text-lg font-semibold">{l.nome}</span>}
                <span className="text-sm whitespace-nowrap text-suave">
                  {l.commits > 0 && `${l.commits} commits`}{l.commits > 0 && l.prs > 0 && ", "}{l.prs > 0 && `${l.prs} PRs`}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-papel-2">
                <div className="h-full rounded-full bg-botao" style={{ width: `${((l.commits + l.prs) / maxTotal) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 max-w-2xl text-sm leading-relaxed text-suave">
        Os números vêm de um script que lê o Git dos meus repositórios, o GitHub e os pull requests do Azure DevOps. Ele guarda só contagens por dia e por projeto: nenhuma mensagem de commit, título de PR ou código da empresa sai do meu computador.
      </p>
    </div>
  );
}
