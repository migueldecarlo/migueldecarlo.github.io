import type { ReactNode } from "react";

/** Caixa com borda e cabeçalho, como a do README de um repositório. */
export function Caixa({ titulo, icone, children, className = "" }: { titulo?: ReactNode; icone?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-md border border-borda ${className}`}>
      {titulo && (
        <header className="flex items-center gap-2 border-b border-borda px-4 py-2.5 text-sm font-semibold">
          {icone && <span className="text-suave">{icone}</span>}
          {titulo}
        </header>
      )}
      <div className="p-4 md:p-6">{children}</div>
    </section>
  );
}

/** Selo arredondado (Público, Privado, Interno). */
export function Selo({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-borda px-2 text-xs leading-[18px] font-medium text-suave">{children}</span>;
}
