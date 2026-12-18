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
  const ficha = [
    { rotulo: "Tipo", valor: p.tipo },
    { rotulo: "Período", valor: p.periodo },
    { rotulo: "Código", valor: p.visibilidade === "Público" ? "Aberto" : p.visibilidade === "Privado" ? "Privado, com repositório demonstrativo" : "Interno da empresa" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8">
      <Link href="/projetos/" className="text-suave hover:text-destaque">Todos os projetos</Link>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.logo} alt={`Logo do ${p.nome}`} width={96} height={96} className="h-20 w-20 rounded-3xl md:h-24 md:w-24" />
        <h1 className="titulo min-w-0 text-[clamp(2.6rem,8vw,6.5rem)] break-words">{p.nome}</h1>
      </div>
      <p className="mt-6 max-w-3xl text-2xl leading-snug">{p.resumo}</p>

      <dl className="mt-10 grid gap-6 border-y border-linha py-6 sm:grid-cols-3">
        {ficha.map((f) => (
          <div key={f.rotulo}>
            <dt className="text-sm text-suave">{f.rotulo}</dt>
            <dd className="mt-1 font-medium">{f.valor}</dd>
          </div>
        ))}
      </dl>
      {p.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} className="rounded-full bg-botao px-6 py-3 font-medium text-white hover:bg-destaque hover:text-papel">{l.rotulo}</a>
          ))}
        </div>
      )}

      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_300px]">
        <article className="max-w-[68ch] text-lg leading-relaxed">
          {p.observacao && <p className="rounded-2xl bg-destaque-fundo px-5 py-4 text-base">{p.observacao}</p>}

          <h2 className="titulo mt-12 text-3xl">O problema</h2>
          <p className="mt-4">{p.problema}</p>

          <h2 className="titulo mt-12 text-3xl">O que eu construí</h2>
          {p.areas ? (
            <>
              <p className="mt-4">{p.solucao[0]}</p>
              {p.areas.map((a) => (
                <section key={a.titulo} className="mt-8">
                  <h3 className="text-xl font-semibold">{a.titulo}</h3>
                  <ul className="lista mt-3">{a.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                </section>
              ))}
            </>
          ) : (
            <ul className="lista mt-4">{p.solucao.map((s) => <li key={s}>{s}</li>)}</ul>
          )}

          <h2 className="titulo mt-12 text-3xl">Decisões técnicas</h2>
          <ul className="lista mt-4">{p.destaquesTecnicos.map((s) => <li key={s}>{s}</li>)}</ul>
        </article>

        <aside className="space-y-10 lg:sticky lg:top-8 lg:self-start">
          <section>
            <h2 className="font-semibold">Feito com</h2>
            <ul className="mt-4 space-y-3">
              {p.stack.map((s) => {
                const t = tecnologia(s);
                return t ? (
                  <li key={s}>
                    <Link href={`/stack/${s}/`} className="flex items-center gap-3 hover:text-destaque">
                      <IconeTec tec={t} tamanho={30} /> {t.nome}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </section>

          {contrib && contrib.commits + contrib.prs > 0 && (
            <section className="rounded-2xl bg-cartao p-5">
              <h2 className="font-semibold">Minhas contribuições</h2>
              <p className="mt-3 flex gap-6">
                <span><strong className="titulo block text-4xl">{contrib.commits}</strong><span className="text-sm text-suave">commits</span></span>
                {contrib.prs > 0 && <span><strong className="titulo block text-4xl">{contrib.prs}</strong><span className="text-sm text-suave">pull requests</span></span>}
              </p>
              {Object.keys(contrib.porMes).length > 1 && <div className="mt-6"><Barras valores={contrib.porMes} unidade="Commits" /></div>}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
