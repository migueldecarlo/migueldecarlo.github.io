import { nivel, semanas } from "@/lib/contribuicoes";

const CORES = ["#18181b", "#3b2f63", "#5b45a6", "#8167e0", "#b9a6ff"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Calendário de contribuições (um quadrado por dia), parecido com o do GitHub. */
export function Calendario({ dias, de, ate }: { dias: Record<string, number>; de: string; ate: string }) {
  const cols = semanas(dias, de, ate);
  const rotulos = cols.map((s, i) => {
    const primeiro = s.find((c) => c.data.endsWith("-01") || (i === 0 && !c.fora));
    return primeiro ? MESES[Number(primeiro.data.slice(5, 7)) - 1] : "";
  });

  return (
    <figure className="overflow-x-auto pb-2">
      <div className="inline-flex flex-col gap-1.5">
        <div className="flex gap-[3px] pl-7 font-mono text-[10px] text-apagado" aria-hidden>
          {rotulos.map((r, i) => (
            <span key={i} className="w-[13px] overflow-visible whitespace-nowrap">{r}</span>
          ))}
        </div>
        <div className="flex gap-[3px]">
          <div className="mr-1 flex w-6 flex-col justify-between py-[1px] font-mono text-[10px] text-apagado" aria-hidden>
            <span>dom</span><span>qua</span><span>sáb</span>
          </div>
          {cols.map((semana, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {semana.map((c) => (
                <span
                  key={c.data}
                  title={c.fora ? undefined : `${c.total} commit${c.total === 1 ? "" : "s"} em ${c.data.split("-").reverse().join("/")}`}
                  className="h-[13px] w-[13px] rounded-[3px]"
                  style={{ background: c.fora ? "transparent" : CORES[nivel(c.total)] }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end gap-1 font-mono text-[10px] text-apagado">
          menos
          {CORES.map((cor) => (
            <span key={cor} className="h-[11px] w-[11px] rounded-[3px]" style={{ background: cor }} />
          ))}
          mais
        </div>
      </div>
      <figcaption className="sr-only">Calendário de commits por dia</figcaption>
    </figure>
  );
}
