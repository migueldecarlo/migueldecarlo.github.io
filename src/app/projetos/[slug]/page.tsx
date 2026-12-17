import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Barras } from "@/components/Barras";
import { Caixa, Selo } from "@/components/Caixa";
import { Linguagem } from "@/components/CartaoRepo";
import { IcoCadeado, IcoLink, IcoLivro, IcoRepo } from "@/components/Icones";
import { IconeTec } from "@/components/IconeTec";
import { perfil } from "@/data/perfil";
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
    <div className="mx-auto max-w-[1280px] px-4 pt-6 md:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-2 border-b border-borda pb-4 text-xl">
        {p.visibilidade === "Público" ? <IcoRepo className="text-suave" /> : <IcoCadeado className="text-suave" />}
        <Link href="/projetos/" className="text-link hover:underline">{perfil.usuario}</Link>
        <span className="text-suave">/</span>
        <strong className="font-semibold">{p.nome}</strong>
        <Selo>{p.visibilidade}</Selo>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_296px]">
        <Caixa titulo="README" icone={<IcoLivro />}>
          <div className="markdown">
            <h2>{p.nome}</h2>
            <p>{p.resumo}</p>
            {p.observacao && <blockquote><p>{p.observacao}</p></blockquote>}
            <h3>O problema</h3>
            <p>{p.problema}</p>
            <h3>O que eu construí</h3>
            {p.areas ? <p>{p.solucao[0]}</p> : <ul>{p.solucao.map((s) => <li key={s}>{s}</li>)}</ul>}
            {p.areas?.map((a) => (
              <div key={a.titulo}>
                <p className="!mb-2 font-semibold">{a.titulo}</p>
                <ul>{a.itens.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
            <h3>Decisões técnicas</h3>
            <ul>{p.destaquesTecnicos.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </Caixa>

        <aside className="space-y-6 text-sm">
          <section className="border-b border-borda pb-6">
            <h2 className="mb-3 text-base font-semibold">Sobre</h2>
            <p className="text-base">{p.resumo}</p>
            {p.links.map((l) => (
              <a key={l.url} href={l.url} className="mt-3 flex items-center gap-2 font-semibold text-link hover:underline">
                <IcoLink /> {l.rotulo}
              </a>
            ))}
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.topicos.map((t) => (
                <li key={t} className="rounded-full bg-[#121d2f] px-2.5 text-xs leading-[22px] font-medium text-link">{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-suave">{p.tipo} · {p.periodo}</p>
          </section>

          <section className="border-b border-borda pb-6">
            <h2 className="mb-3 text-base font-semibold">Stack</h2>
            <ul className="space-y-2">
              {p.stack.map((s) => {
                const t = tecnologia(s);
                return t ? (
                  <li key={s}>
                    <Link href={`/stack/${s}/`} className="flex items-center gap-2.5 hover:text-link">
                      <IconeTec tec={t} tamanho={22} /> {t.nome}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </section>

          {contrib && contrib.commits + contrib.prs > 0 && (
            <section>
              <h2 className="mb-3 text-base font-semibold">Minhas contribuições</h2>
              <p>
                <strong>{contrib.commits}</strong> <span className="text-suave">commits</span>
                {contrib.prs > 0 && <> · <strong>{contrib.prs}</strong> <span className="text-suave">pull requests</span></>}
              </p>
              {Object.keys(contrib.porMes).length > 1 && (
                <div className="mt-4"><Barras valores={contrib.porMes} unidade="Commits" /></div>
              )}
            </section>
          )}

          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {p.stack.slice(0, 3).map((s) => <Linguagem key={s} slug={s} />)}
          </div>
        </aside>
      </div>
    </div>
  );
}
