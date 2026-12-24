"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Area = { titulo: string; itens: string[] };

/**
 * Cartão do estágio: apresentação à esquerda e entregas à direita, duas áreas por vez.
 * Em telas largas o cartão fica preso no meio da tela e a rolagem da página passa os pares;
 * depois do último, a página segue. O CSS (.estagio) decide quando prender; aqui só saem as medidas.
 * No celular, sem JavaScript ou com movimento reduzido, tudo fica aberto.
 */
export function EntregasEstagio({ areas, children }: { areas: Area[]; children: ReactNode }) {
  const trilho = useRef<HTMLDivElement>(null);
  const cartao = useRef<HTMLElement>(null);
  const pagina = useRef<HTMLDivElement>(null);

  const pares = Array.from({ length: Math.ceil(areas.length / 2) }, (_, i) => areas.slice(i * 2, i * 2 + 2));
  const passos = pares.length - 1;

  useEffect(() => {
    const t = trilho.current;
    const c = cartao.current;
    const p = pagina.current;
    if (!t || !c || !p) return;

    let topo = 0;
    let extra = 0;
    const rolar = () => {
      const rolado = Math.min(Math.max(topo - t.getBoundingClientRect().top, 0), extra);
      t.style.setProperty("--rolado", `${rolado}px`);
    };
    const medir = () => {
      topo = Math.max(16, (window.innerHeight - c.offsetHeight) / 2);
      extra = passos * (p.offsetHeight + parseFloat(getComputedStyle(t).getPropertyValue("--vao")));
      t.style.setProperty("--topo", `${topo}px`);
      t.style.setProperty("--extra", `${extra}px`);
      rolar();
    };

    const obs = new ResizeObserver(medir);
    obs.observe(c);
    obs.observe(p);
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", rolar, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("resize", medir);
      window.removeEventListener("scroll", rolar);
    };
  }, [passos]);

  return (
    <div ref={trilho} className="estagio lg:-mx-6 xl:-mx-14">
      <section ref={cartao} className="estagio-cartao rounded-[28px] bg-cartao px-6 py-12 md:px-12 lg:pt-14 lg:pb-12">
        <div className="grid gap-10 lg:grid-cols-[290px_1fr] lg:gap-14">
          <div>{children}</div>
          <div className="estagio-janela grid gap-10">
            {pares.map((par, i) => (
              <div
                key={i}
                ref={i === 0 ? pagina : undefined}
                style={{ "--i": i } as React.CSSProperties}
                className="estagio-pagina grid content-start gap-10 sm:grid-cols-2"
              >
                {par.map((a) => (
                  <div key={a.titulo}>
                    <h3 className="titulo text-2xl">{a.titulo}</h3>
                    <ul className="lista mt-4 text-suave">
                      {a.itens.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <div aria-hidden className="estagio-espaco" />
    </div>
  );
}
