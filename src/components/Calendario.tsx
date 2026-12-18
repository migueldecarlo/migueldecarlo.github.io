"use client";

import { useIdioma } from "@/components/Idioma";
import { nivel, semanas } from "@/lib/contribuicoes";

const CORES = ["#2a1c1d", "#6b1a24", "#a3202f", "#e03346", "#ff9ea2"];
const MESES_PT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Calendário de contribuições, um quadrado por dia, nos tons de vermelho do site. */
export function Calendario({ dias, de, ate }: { dias: Record<string, number>; de: string; ate: string }) {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const meses = en ? MESES_EN : MESES_PT;
  const cols = semanas(dias, de, ate);
  // Rótulo do mês só na primeira semana em que ele aparece.
  const mesDa = (i: number) => cols[i]?.find((c) => !c.fora)?.data.slice(5, 7) ?? "";
  const rotulos = cols.map((_, i) => {
    const mes = mesDa(i);
    return mes && mes !== mesDa(i - 1) ? meses[Number(mes) - 1] : "";
  });

  const formatarTooltip = (data: string, total: number) => {
    if (en) {
      const [y, m, d] = data.split("-");
      return `${total} ${total === 1 ? "contribution" : "contributions"} on ${m}/${d}/${y}`;
    }
    return `${total} ${total === 1 ? "contribuição" : "contribuições"} em ${data.split("-").reverse().join("/")}`;
  };

  return (
    <figure className="overflow-x-auto pb-1">
      <div className="inline-flex flex-col gap-1.5">
        <div className="flex gap-1 pl-9 text-xs text-suave" aria-hidden>
          {rotulos.map((r, i) => (
            <span key={i} className="w-3.5 overflow-visible whitespace-nowrap">{r}</span>
          ))}
        </div>
        <div className="flex gap-1">
          <div className="mr-1 grid w-8 grid-rows-7 gap-1 text-xs text-suave" aria-hidden>
            <span />
            <span className="leading-[14px]">{en ? "Mon" : "seg"}</span>
            <span />
            <span className="leading-[14px]">{en ? "Wed" : "qua"}</span>
            <span />
            <span className="leading-[14px]">{en ? "Fri" : "sex"}</span>
            <span />
          </div>
          {cols.map((semana, i) => (
            <div key={i} className="flex flex-col gap-1">
              {semana.map((c) => (
                <span
                  key={c.data}
                  title={c.fora ? undefined : formatarTooltip(c.data, c.total)}
                  className="h-3.5 w-3.5 rounded-[3px]"
                  style={{ background: c.fora ? "transparent" : CORES[nivel(c.total)] }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-end gap-1 text-xs text-suave">
          {en ? "less" : "menos"}
          {CORES.map((cor) => <span key={cor} className="h-3 w-3 rounded-[3px]" style={{ background: cor }} />)}
          {en ? "more" : "mais"}
        </div>
      </div>
      <figcaption className="sr-only">{en ? "Daily contributions calendar" : "Calendário de contribuições por dia"}</figcaption>
    </figure>
  );
}
