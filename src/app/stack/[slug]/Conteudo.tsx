"use client";

import Link from "next/link";
import { IconeTec } from "@/components/IconeTec";
import { useIdioma } from "@/components/Idioma";
import { LinhaProjeto } from "@/components/LinhaProjeto";
import { categoriasEn, stackEn } from "@/data/en";
import { projeto } from "@/data/projetos";
import { stack, type Tecnologia } from "@/data/stack";

export function ConteudoTecnologia({ t }: { t: Tecnologia }) {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const tr = en ? stackEn[t.slug] : undefined;

  const usados = t.projetos.map(projeto).filter((p) => p !== undefined);
  const vizinhas = stack.filter((x) => x.categoria === t.categoria && x.slug !== t.slug);
  const categoriaLabel = en ? categoriasEn[t.categoria] : t.categoria;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8">
      <Link href="/stack/" className="text-suave hover:text-destaque">
        {en ? "Full stack" : "Toda a stack"}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-6">
        <IconeTec tec={t} tamanho={96} />
        <div>
          <h1 className="titulo text-6xl md:text-8xl">{t.nome}</h1>
          <p className="mt-3 text-suave">
            {en ? `${categoriaLabel}, using since ${tr?.desde ?? t.desde}` : `${categoriaLabel}, uso desde ${t.desde}`}
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <section>
          <h2 className="titulo text-3xl">{en ? "What it is" : "O que é"}</h2>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">{tr?.oQueE ?? t.oQueE}</p>
        </section>
        <section>
          <h2 className="titulo text-3xl">{en ? "How I use it" : "Como eu uso"}</h2>
          <ul className="lista mt-4 max-w-[60ch] text-lg leading-relaxed">
            {(tr?.comoUso ?? t.comoUso).map((u) => <li key={u}>{u}</li>)}
          </ul>
        </section>
      </div>

      {usados.length > 0 && (
        <section className="pt-20">
          <h2 className="titulo text-3xl">{en ? "Where I used it" : "Onde eu usei"}</h2>
          <ul className="mt-6">{usados.map((p) => <LinhaProjeto key={p.slug} p={p} />)}</ul>
        </section>
      )}

      {vizinhas.length > 0 && (
        <section className="pt-16">
          <h2 className="font-semibold">
            {en ? `Also in ${categoriaLabel.toLowerCase()}` : `Também em ${categoriaLabel.toLowerCase()}`}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {vizinhas.map((x) => (
              <li key={x.slug}>
                <Link href={`/stack/${x.slug}/`} className="flex items-center gap-2 rounded-full bg-cartao py-1.5 pr-4 pl-1.5 hover:text-destaque">
                  <IconeTec tec={x} tamanho={28} /> {x.nome}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
