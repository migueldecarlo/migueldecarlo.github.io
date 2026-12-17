import Link from "next/link";
import type { Projeto } from "@/data/projetos";
import { tecnologia } from "@/data/stack";
import { Selo } from "./Caixa";
import { IcoRepo } from "./Icones";

/** Ponto colorido + nome da tecnologia, como a linguagem de um repositório. */
export function Linguagem({ slug }: { slug: string }) {
  const t = tecnologia(slug);
  if (!t) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-suave">
      <span className="h-3 w-3 rounded-full border border-white/10" style={{ background: t.cor }} />
      {t.nome}
    </span>
  );
}

/** Cartão de projeto no estilo "repositório fixado". */
export function CartaoRepo({ p }: { p: Projeto }) {
  return (
    <article className="flex flex-col rounded-md border border-borda p-4">
      <div className="flex items-center gap-2">
        <IcoRepo className="shrink-0 text-suave" />
        <Link href={`/projetos/${p.slug}/`} className="truncate font-semibold text-link hover:underline">
          {p.nome}
        </Link>
        <Selo>{p.visibilidade}</Selo>
      </div>
      <p className="mt-2 flex-1 text-xs leading-relaxed text-suave">{p.resumo}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        {p.stack.slice(0, 3).map((s) => <Linguagem key={s} slug={s} />)}
      </div>
    </article>
  );
}

/** Linha da lista de projetos, como na aba de repositórios. */
export function LinhaRepo({ p }: { p: Projeto }) {
  return (
    <li className="border-b border-borda py-6">
      <div className="flex items-center gap-2">
        <Link href={`/projetos/${p.slug}/`} className="text-xl font-semibold text-link hover:underline">
          {p.nome}
        </Link>
        <Selo>{p.visibilidade}</Selo>
      </div>
      <p className="mt-1 max-w-3xl text-suave">{p.resumo}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.topicos.map((t) => (
          <li key={t} className="rounded-full bg-[#121d2f] px-2.5 text-xs leading-[22px] font-medium text-link">{t}</li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-suave">
        <Linguagem slug={p.stack[0]} />
        <span>{p.tipo}</span>
        <span>{p.periodo}</span>
      </div>
    </li>
  );
}
