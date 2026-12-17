import type { Metadata } from "next";
import Link from "next/link";
import { IconeTec } from "@/components/IconeTec";
import { Secao } from "@/components/Secao";
import { categorias, stack } from "@/data/stack";

export const metadata: Metadata = { title: "Stack" };

export default function PaginaStack() {
  return (
    <Secao rotulo="// stack" titulo="Tecnologias que eu uso">
      <p className="-mt-3 mb-10 max-w-2xl text-suave">
        Cada tecnologia tem uma página explicando o que ela é, como eu uso no dia a dia e em quais projetos. Só entra aqui o que eu uso de verdade.
      </p>
      <div className="space-y-10">
        {categorias.map((c) => (
          <div key={c}>
            <h2 className="mb-3 font-mono text-xs tracking-wide text-apagado uppercase">{c}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {stack.filter((t) => t.categoria === c).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/stack/${t.slug}`}
                    className="group flex h-full gap-4 rounded-xl border border-borda bg-superficie p-4 transition hover:border-[var(--c)]"
                    style={{ "--c": `${t.cor}99` } as React.CSSProperties}
                  >
                    <IconeTec tec={t} tamanho={44} />
                    <div>
                      <p className="font-semibold">{t.nome} <span className="text-apagado transition group-hover:text-texto">→</span></p>
                      <p className="mt-1 line-clamp-2 text-sm text-suave">{t.oQueE}</p>
                      <p className="mt-2 font-mono text-[11px] text-apagado">desde {t.desde}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Secao>
  );
}
