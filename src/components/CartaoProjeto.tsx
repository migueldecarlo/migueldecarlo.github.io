import Link from "next/link";
import type { Projeto } from "@/data/projetos";
import { tecnologia } from "@/data/stack";

export function CartaoProjeto({ p }: { p: Projeto }) {
  return (
    <Link
      href={`/projetos/${p.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-borda bg-superficie p-5 transition hover:-translate-y-0.5 hover:border-[var(--cor)]"
      style={{ "--cor": `${p.cor}88` } as React.CSSProperties}
    >
      <span className="absolute inset-x-0 top-0 h-px opacity-70" style={{ background: `linear-gradient(90deg, transparent, ${p.cor}, transparent)` }} />
      <p className="font-mono text-[11px] text-apagado">{p.tipo} · {p.periodo}</p>
      <h3 className="mt-2 text-lg font-semibold">
        {p.nome} <span className="inline-block text-apagado transition group-hover:translate-x-0.5 group-hover:text-texto">→</span>
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-suave">{p.resumo}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.slice(0, 5).map((s) => {
          const t = tecnologia(s);
          return t ? (
            <li key={s} className="rounded border border-borda px-1.5 py-0.5 font-mono text-[11px]" style={{ color: t.cor }}>
              {t.nome}
            </li>
          ) : null;
        })}
      </ul>
    </Link>
  );
}
