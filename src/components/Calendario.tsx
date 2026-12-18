import { nivel, semanas } from "@/lib/contribuicoes";

const CORES = ["#2a1c1d", "#6b1a24", "#a3202f", "#e03346", "#ff9ea2"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Calendário de contribuições, um quadrado por dia, nos tons de vermelho do site. */
export function Calendario({ dias, de, ate }: { dias: Record<string, number>; de: string; ate: string }) {
  const cols = semanas(dias, de, ate);
  // Rótulo do mês só na primeira semana em que ele aparece.
  const mesDa = (i: number) => cols[i]?.find((c) => !c.fora)?.data.slice(5, 7) ?? "";
  const rotulos = cols.map((_, i) => {
    const mes = mesDa(i);
    return mes && mes !== mesDa(i - 1) ? MESES[Number(mes) - 1] : "";
  });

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
            <span className="leading-[14px]">seg</span>
            <span />
            <span className="leading-[14px]">qua</span>
            <span />
            <span className="leading-[14px]">sex</span>
            <span />
          </div>
          {cols.map((semana, i) => (
            <div key={i} className="flex flex-col gap-1">
              {semana.map((c) => (
                <span
                  key={c.data}
                  title={c.fora ? undefined : `${c.total} ${c.total === 1 ? "contribuição" : "contribuições"} em ${c.data.split("-").reverse().join("/")}`}
                  className="h-3.5 w-3.5 rounded-[3px]"
                  style={{ background: c.fora ? "transparent" : CORES[nivel(c.total)] }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-end gap-1 text-xs text-suave">
          menos
          {CORES.map((cor) => <span key={cor} className="h-3 w-3 rounded-[3px]" style={{ background: cor }} />)}
          mais
        </div>
      </div>
      <figcaption className="sr-only">Calendário de contribuições por dia</figcaption>
    </figure>
  );
}
