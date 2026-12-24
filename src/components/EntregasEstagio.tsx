"use client";

import { useEffect, useRef, useState } from "react";

type Area = { titulo: string; itens: string[] };

/**
 * Entregas do estágio, duas áreas por vez. Em telas largas a caixa tem a altura do primeiro par
 * e o resto aparece rolando dentro dela; no celular tudo fica aberto, sem rolagem dentro de rolagem.
 */
export function EntregasEstagio({ areas, rotulo, dica }: { areas: Area[]; rotulo: string; dica: string }) {
  const primeiro = useRef<HTMLDivElement>(null);
  const [altura, setAltura] = useState<number>();
  const [fim, setFim] = useState(false);

  useEffect(() => {
    const el = primeiro.current;
    if (!el) return;
    const obs = new ResizeObserver(() => setAltura(el.offsetHeight));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const pares = Array.from({ length: Math.ceil(areas.length / 2) }, (_, i) => areas.slice(i * 2, i * 2 + 2));

  return (
    <div className="relative">
      <div
        role="region"
        aria-label={rotulo}
        tabIndex={0}
        onScroll={(e) => {
          const { scrollTop, clientHeight, scrollHeight } = e.currentTarget;
          setFim(scrollTop + clientHeight >= scrollHeight - 8);
        }}
        style={{ "--altura": altura ? `${altura}px` : "30rem" } as React.CSSProperties}
        className="rolagem lg:h-(--altura) lg:snap-y lg:snap-proximity lg:overflow-y-auto lg:pr-6"
      >
        {pares.map((par, i) => (
          <div
            key={i}
            ref={i === 0 ? primeiro : undefined}
            className="grid gap-x-10 gap-y-10 pb-10 sm:grid-cols-2 lg:snap-start"
          >
            {par.map((a) => (
              <div key={a.titulo}>
                <h3 className="titulo text-2xl">{a.titulo}</h3>
                <ul className="lista mt-4 text-suave">
                  {a.itens.slice(0, 3).map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 items-end justify-center bg-linear-to-t from-cartao to-transparent text-sm text-suave transition-opacity lg:flex ${fim ? "opacity-0" : ""}`}
      >
        {dica}
      </p>
    </div>
  );
}
