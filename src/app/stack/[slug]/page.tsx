import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CartaoProjeto } from "@/components/CartaoProjeto";
import { IconeTec } from "@/components/IconeTec";
import { projeto } from "@/data/projetos";
import { stack, tecnologia } from "@/data/stack";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stack.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = tecnologia((await params).slug);
  return { title: t?.nome ?? "Tecnologia", description: t?.oQueE };
}

export default async function PaginaTecnologia({ params }: Props) {
  const t = tecnologia((await params).slug);
  if (!t) notFound();

  const usados = t.projetos.map(projeto).filter((p) => p !== undefined);
  const mesmaCategoria = stack.filter((x) => x.categoria === t.categoria && x.slug !== t.slug);

  return (
    <article style={{ "--cor": t.cor } as React.CSSProperties}>
      <header className="relative overflow-hidden border-b border-borda">
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: `radial-gradient(60% 120% at 10% 0%, ${t.cor}55, transparent 70%)` }} aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pt-14 pb-10">
          <Link href="/stack" className="font-mono text-[13px] text-suave hover:text-texto">← stack</Link>
          <div className="mt-6 flex items-center gap-5">
            <IconeTec tec={t} tamanho={72} />
            <div>
              <p className="font-mono text-xs" style={{ color: t.cor }}>{t.categoria} · desde {t.desde}</p>
              <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">{t.nome}</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-[1fr_1.3fr]">
        <section>
          <h2 className="font-mono text-xs text-apagado">{"// o que é"}</h2>
          <p className="mt-3 text-[17px] leading-relaxed">{t.oQueE}</p>
        </section>
        <section>
          <h2 className="font-mono text-xs text-apagado">{"// como eu uso"}</h2>
          <ul className="mt-3 space-y-3">
            {t.comoUso.map((u) => (
              <li key={u} className="flex gap-3 rounded-lg border border-borda bg-superficie p-3.5 text-[15px] leading-relaxed">
                <span className="font-mono" style={{ color: t.cor }}>›</span>
                {u}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {usados.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pb-12">
          <h2 className="mb-4 font-mono text-xs text-apagado">{"// onde eu usei"}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {usados.map((p) => <CartaoProjeto key={p.slug} p={p} />)}
          </div>
        </section>
      )}

      {mesmaCategoria.length > 0 && (
        <nav className="mx-auto max-w-5xl px-5 pb-16" aria-label="Outras tecnologias">
          <h2 className="mb-3 font-mono text-xs text-apagado">{"// também em "}{t.categoria.toLowerCase()}</h2>
          <ul className="flex flex-wrap gap-2">
            {mesmaCategoria.map((x) => (
              <li key={x.slug}>
                <Link href={`/stack/${x.slug}`} className="flex items-center gap-2 rounded-md border border-borda bg-superficie py-1 pr-3 pl-1 text-sm hover:border-acento">
                  <IconeTec tec={x} tamanho={24} /> {x.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
