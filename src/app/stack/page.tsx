import type { Metadata } from "next";
import Link from "next/link";
import { IconeTec } from "@/components/IconeTec";
import { ancoraCategoria, categorias, stack } from "@/data/stack";

export const metadata: Metadata = { title: "Stack" };

export default function PaginaStack() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h1 className="titulo text-6xl md:text-8xl">Stack</h1>
      <p className="mt-6 max-w-2xl text-xl text-suave">
        Só entra aqui o que eu uso de verdade. Cada tecnologia tem uma página explicando o que ela é, como eu uso e em quais projetos.
      </p>
      <div className="mt-14 space-y-16">
        {categorias.map((c) => (
          <section key={c} id={ancoraCategoria(c)} className="scroll-mt-24 grid gap-6 border-t border-linha pt-8 md:grid-cols-[220px_1fr]">
            <h2 className="titulo text-3xl">{c}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {stack.filter((t) => t.categoria === c).map((t) => (
                <li key={t.slug}>
                  <Link href={`/stack/${t.slug}/`} className="group flex h-full gap-4 rounded-2xl bg-cartao p-5 ring-1 ring-transparent hover:ring-destaque">
                    <IconeTec tec={t} tamanho={48} />
                    <div className="min-w-0">
                      <p className="text-lg font-semibold group-hover:text-destaque">{t.nome}</p>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-suave">{t.oQueE}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
