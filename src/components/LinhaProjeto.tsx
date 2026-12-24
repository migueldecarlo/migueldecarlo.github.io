"use client";

import Link from "next/link";
import { useIdioma } from "@/components/Idioma";
import { projetosEn } from "@/data/en";
import type { Projeto } from "@/data/projetos";
import { tecnologia } from "@/data/stack";
import { IconeTec } from "./IconeTec";

/** Projeto como uma linha larga e clicável, com o nome grande e a stack em ícones. */
export function LinhaProjeto({ p }: { p: Projeto }) {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const tr = en ? projetosEn[p.slug] : undefined;

  return (
    <li className="border-t border-linha">
      <Link href={`/projetos/${p.slug}/`} className="group grid grid-cols-1 gap-4 py-8 md:grid-cols-[1fr_1.3fr] md:gap-10">
        <div className="flex items-start gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.logo} alt="" width={64} height={64} className="mt-1 h-14 w-14 shrink-0 rounded-2xl md:h-16 md:w-16" />
          <div className="min-w-0">
            <p className="text-sm text-suave">{tr?.tipo ?? p.tipo}</p>
            <h3 className="titulo mt-2 text-4xl break-words transition-colors group-hover:text-destaque md:text-5xl">{p.nome}</h3>
          </div>
        </div>
        <div className="md:pt-7">
          <p className="max-w-xl text-lg">{tr?.resumo ?? p.resumo}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {p.stack.slice(0, 6).map((s) => {
              const t = tecnologia(s);
              return t ? <span key={s} title={t.nome}><IconeTec tec={t} tamanho={30} /></span> : null;
            })}
            <span className="ml-2 text-sm font-medium text-destaque underline-offset-4 group-hover:underline">
              {en ? "View project" : "Ver o projeto"}
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
