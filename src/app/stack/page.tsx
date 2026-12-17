import type { Metadata } from "next";
import Link from "next/link";
import { IconeTec } from "@/components/IconeTec";
import { PaginaPerfil } from "@/components/Perfil";
import { categorias, stack } from "@/data/stack";

export const metadata: Metadata = { title: "Stack" };

export default function PaginaStack() {
  return (
    <PaginaPerfil>
      <p className="border-b border-borda pb-4 text-suave">
        Cada tecnologia tem uma página explicando o que ela é, como eu uso no dia a dia e em quais projetos. Só entra aqui o que eu uso de verdade.
      </p>
      <div className="mt-6 space-y-8">
        {categorias.map((c) => (
          <section key={c}>
            <h2 className="mb-3 text-base font-semibold">{c}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {stack.filter((t) => t.categoria === c).map((t) => (
                <li key={t.slug}>
                  <Link href={`/stack/${t.slug}/`} className="group flex h-full gap-4 rounded-md border border-borda p-4 hover:border-[#656c76]">
                    <IconeTec tec={t} tamanho={48} />
                    <div className="min-w-0">
                      <p className="font-semibold text-link group-hover:underline">{t.nome}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-suave">{t.oQueE}</p>
                      <p className="mt-2 text-xs text-suave">desde {t.desde}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PaginaPerfil>
  );
}
