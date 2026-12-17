import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Caixa, Selo } from "@/components/Caixa";
import { CartaoRepo } from "@/components/CartaoRepo";
import { IcoLivro, IcoPacote } from "@/components/Icones";
import { IconeTec } from "@/components/IconeTec";
import { perfil } from "@/data/perfil";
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
    <div className="mx-auto max-w-[1280px] px-4 pt-6 md:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-2 border-b border-borda pb-4 text-xl">
        <IcoPacote className="text-suave" />
        <Link href="/stack/" className="text-link hover:underline">{perfil.usuario}</Link>
        <span className="text-suave">/</span>
        <Link href="/stack/" className="text-link hover:underline">stack</Link>
        <span className="text-suave">/</span>
        <strong className="font-semibold">{t.slug}</strong>
        <Selo>{t.categoria}</Selo>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_296px]">
        <Caixa titulo="README" icone={<IcoLivro />}>
          <div className="markdown">
            <div className="mb-6 flex items-center gap-4">
              <IconeTec tec={t} tamanho={64} />
              <div>
                <h2 className="!m-0 !border-0 !p-0">{t.nome}</h2>
                <p className="!m-0 text-suave">Uso desde {t.desde}</p>
              </div>
            </div>
            <h3>O que é</h3>
            <p>{t.oQueE}</p>
            <h3>Como eu uso</h3>
            <ul>{t.comoUso.map((u) => <li key={u}>{u}</li>)}</ul>
          </div>
        </Caixa>

        <aside className="space-y-6 text-sm">
          {usados.length > 0 && (
            <section className="border-b border-borda pb-6">
              <h2 className="mb-3 text-base font-semibold">Onde eu usei</h2>
              <div className="space-y-3">
                {usados.map((p) => <CartaoRepo key={p.slug} p={p} />)}
              </div>
            </section>
          )}
          {mesmaCategoria.length > 0 && (
            <section>
              <h2 className="mb-3 text-base font-semibold">Também em {t.categoria.toLowerCase()}</h2>
              <ul className="flex flex-wrap gap-2">
                {mesmaCategoria.map((x) => (
                  <li key={x.slug}>
                    <Link href={`/stack/${x.slug}/`} title={x.nome} className="block transition hover:-translate-y-0.5">
                      <IconeTec tec={x} tamanho={40} />
                      <span className="sr-only">{x.nome}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
