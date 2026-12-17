import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Barras } from "@/components/Barras";
import { IconeTec } from "@/components/IconeTec";
import { projeto, projetos } from "@/data/projetos";
import { tecnologia } from "@/data/stack";
import { projetosContrib } from "@/lib/contribuicoes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projeto((await params).slug);
  return { title: p?.nome ?? "Projeto", description: p?.resumo };
}

export default async function PaginaProjeto({ params }: Props) {
  const p = projeto((await params).slug);
  if (!p) notFound();
  const contrib = p.contribuicoes ? projetosContrib[p.contribuicoes] : undefined;

  return (
    <article>
      <header className="relative overflow-hidden border-b border-borda">
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: `radial-gradient(60% 120% at 10% 0%, ${p.cor}55, transparent 70%)` }} aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pt-14 pb-10">
          <Link href="/projetos" className="font-mono text-[13px] text-suave hover:text-texto">← projetos</Link>
          <p className="mt-6 font-mono text-xs" style={{ color: p.cor }}>{p.tipo} · {p.periodo}</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">{p.nome}</h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-suave">{p.resumo}</p>
          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} className="rounded-md bg-texto px-4 py-2 text-sm font-semibold text-black hover:bg-white">
                  {l.rotulo} ↗
                </a>
              ))}
            </div>
          )}
          {p.observacao && <p className="mt-5 font-mono text-xs text-apagado">* {p.observacao}</p>}
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-12 px-5 py-12 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-10">
          <section>
            <h2 className="font-mono text-xs text-apagado">{"// o problema"}</h2>
            <p className="mt-3 text-[17px] leading-relaxed">{p.problema}</p>
          </section>
          <section>
            <h2 className="font-mono text-xs text-apagado">{"// o que eu construí"}</h2>
            <ul className="mt-3 space-y-3">
              {p.solucao.map((s) => (
                <li key={s} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: p.cor }}>›</span>{s}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-mono text-xs text-apagado">{"// decisões técnicas"}</h2>
            <ul className="mt-3 space-y-3">
              {p.destaquesTecnicos.map((s) => (
                <li key={s} className="rounded-lg border border-borda bg-superficie p-3.5 text-[15px] leading-relaxed">{s}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8">
          <section>
            <h2 className="mb-3 font-mono text-xs text-apagado">{"// stack"}</h2>
            <ul className="space-y-2">
              {p.stack.map((s) => {
                const t = tecnologia(s);
                return t ? (
                  <li key={s}>
                    <Link href={`/stack/${s}`} className="flex items-center gap-3 rounded-lg border border-borda bg-superficie p-2 pr-3 text-sm transition hover:border-acento">
                      <IconeTec tec={t} tamanho={30} />
                      <span className="flex-1">{t.nome}</span>
                      <span className="text-apagado">→</span>
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
          {contrib && contrib.commits + contrib.prs > 0 && (
            <section>
              <h2 className="mb-3 font-mono text-xs text-apagado">{"// minhas contribuições"}</h2>
              <div className="rounded-lg border border-borda bg-superficie p-4">
                <p className="font-mono text-sm">
                  <span className="text-2xl font-bold">{contrib.commits}</span> commits
                  {contrib.prs > 0 && <> · <span className="text-2xl font-bold">{contrib.prs}</span> PRs</>}
                </p>
                {Object.keys(contrib.porMes).length > 1 && (
                  <div className="mt-4"><Barras valores={contrib.porMes} cor={p.cor} unidade="Commits" /></div>
                )}
                <Link href="/contribuicoes" className="mt-3 inline-block font-mono text-xs text-suave hover:text-acento">como esses números são gerados →</Link>
              </div>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
