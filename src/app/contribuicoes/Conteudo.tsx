"use client";

import Link from "next/link";
import { Barras } from "@/components/Barras";
import { ContribuicoesAoVivo } from "@/components/ContribuicoesAoVivo";
import { useIdioma } from "@/components/Idioma";
import { projeto } from "@/data/projetos";
import { commitsPorMes, contribuicoes, projetosContrib } from "@/lib/contribuicoes";

const NOMES_PT: Record<string, string> = { "bne-outros": "Outros sistemas internos do BNE" };
const NOMES_EN: Record<string, string> = { "bne-outros": "Other internal BNE systems" };

export function ConteudoContribuicoes() {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const nomes = en ? NOMES_EN : NOMES_PT;
  const { totais, prsPorMes, geradoEm } = contribuicoes;

  // Projetos sem página própria (exercícios e projetos de estudo) viram uma linha só.
  const agrupado: Record<string, { commits: number; prs: number }> = {};
  for (const [id, c] of Object.entries(projetosContrib)) {
    const chave = projeto(id) || NOMES_PT[id] ? id : "estudos";
    agrupado[chave] ??= { commits: 0, prs: 0 };
    agrupado[chave].commits += c.commits;
    agrupado[chave].prs += c.prs;
  }
  const lista = Object.entries(agrupado)
    .map(([id, c]) => {
      const p = projeto(id);
      return {
        id,
        nome: p?.nome ?? nomes[id] ?? (en ? "Study projects" : "Projetos de estudo"),
        href: p ? `/projetos/${p.slug}/` : undefined,
        ...c,
      };
    })
    .sort((a, b) => b.commits + b.prs - (a.commits + a.prs));
  const maxTotal = Math.max(...lista.map((l) => l.commits + l.prs));

  const dataFormatada = en
    ? `${geradoEm.slice(5, 7)}/${geradoEm.slice(8, 10)}/${geradoEm.slice(0, 4)}`
    : geradoEm.split("-").reverse().join("/");

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h1 className="titulo text-6xl md:text-8xl">{en ? "Contributions" : "Contribuições"}</h1>
      <p className="mt-6 max-w-2xl text-xl text-suave">
        {en
          ? "Everything I ship across my internship and personal projects, one square per day. The calendar updates automatically."
          : "Tudo o que eu faço no estágio e nos meus projetos, num quadrado por dia. O calendário se atualiza sozinho."}
      </p>

      <div className="mt-12">
        <ContribuicoesAoVivo numeros />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[28px] bg-cartao p-6 md:p-8">
          <h2 className="font-semibold">{en ? "Commits per month" : "Commits por mês"}</h2>
          <div className="mt-6"><Barras valores={commitsPorMes()} unidade="Commits" /></div>
        </section>
        <section className="rounded-[28px] bg-cartao p-6 md:p-8">
          <h2 className="font-semibold">{en ? "Internship pull requests per month" : "Pull requests por mês no estágio"}</h2>
          <div className="mt-6"><Barras valores={prsPorMes} cor="#ff9ea2" unidade="Pull requests" /></div>
        </section>
      </div>

      <section className="pt-20">
        <h2 className="titulo text-4xl">{en ? "By project" : "Por projeto"}</h2>
        <p className="mt-3 text-suave">
          {en
            ? `${totais.commits} commits and ${totais.prs} internship pull requests, counted through ${dataFormatada}.`
            : `${totais.commits} commits e ${totais.prs} pull requests no estágio, contados até ${dataFormatada}.`}
        </p>
        <ul className="mt-8">
          {lista.map((l) => (
            <li key={l.id} className="grid gap-3 border-t border-linha py-5 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-10">
              <div className="flex items-baseline justify-between gap-3">
                {l.href ? <Link href={l.href} className="text-lg font-semibold hover:text-destaque">{l.nome}</Link> : <span className="text-lg font-semibold">{l.nome}</span>}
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
        {en
          ? "The calendar pulls live GitHub activity via a public API and adds internship commits. Monthly and per-project totals come from a local script that reads my Git repos and Azure DevOps pull requests — saving counts only, so no commit message, PR title, or company code ever leaves my machine."
          : "O calendário lê o meu GitHub ao vivo, por uma API pública, e soma os commits do estágio. Os números por projeto e por mês vêm de um script que lê o Git dos meus repositórios e os pull requests do Azure DevOps. Ele guarda só contagens: nenhuma mensagem de commit, título de PR ou código da empresa sai do meu computador."}
      </p>
    </div>
  );
}
