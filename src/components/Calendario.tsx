import { nivel, semanas } from "@/lib/contribuicoes";

const CORES = ["#151b23", "#033a16", "#196c2e", "#2ea043", "#56d364"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Calendário de contribuições (um quadrado por dia), no estilo do GitHub. */
export function Calendario({ dias, de, ate }: { dias: Record<string, number>; de: string; ate: string }) {
  const cols = semanas(dias, de, ate);
  // Rótulo do mês só na primeira semana em que ele aparece.
  const mesDa = (i: number) => cols[i]?.find((c) => !c.fora)?.data.slice(5, 7) ?? "";
  const rotulos = cols.map((_, i) => {
    const mes = mesDa(i);
    return mes && mes !== mesDa(i - 1) ? MESES[Number(mes) - 1] : "";
  });

  return (
    <figure className="overflow-x-auto">
      <div className="inline-flex flex-col gap-1">
        <div className="flex gap-[3px] pl-8 text-xs text-texto" aria-hidden>
          {rotulos.map((r, i) => (
            <span key={i} className="w-[11px] overflow-visible whitespace-nowrap">{r}</span>
          ))}
        </div>
        <div className="flex gap-[3px]">
          <div className="mr-1 grid w-7 grid-rows-7 gap-[3px] text-xs text-texto" aria-hidden>
            <span />
            <span className="leading-[11px]">seg</span>
            <span />
            <span className="leading-[11px]">qua</span>
            <span />
            <span className="leading-[11px]">sex</span>
            <span />
          </div>
          {cols.map((semana, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {semana.map((c) => (
                <span
                  key={c.data}
                  title={c.fora ? undefined : `${c.total} commit${c.total === 1 ? "" : "s"} em ${c.data.split("-").reverse().join("/")}`}
                  className="h-[11px] w-[11px] rounded-[2px] outline outline-1 -outline-offset-1 outline-white/5"
                  style={{ background: c.fora ? "transparent" : CORES[nivel(c.total)], outlineColor: c.fora ? "transparent" : undefined }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-end gap-1 text-xs text-suave">
          Menos
          {CORES.map((cor) => (
            <span key={cor} className="h-[11px] w-[11px] rounded-[2px]" style={{ background: cor }} />
          ))}
          Mais
        </div>
      </div>
      <figcaption className="sr-only">Calendário de commits por dia</figcaption>
    </figure>
  );
}
