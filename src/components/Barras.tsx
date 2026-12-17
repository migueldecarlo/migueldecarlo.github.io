import { nomeMes } from "@/lib/contribuicoes";

/** Gráfico de barras simples por mês, sem biblioteca. */
export function Barras({ valores, cor = "#2ea043", unidade }: { valores: Record<string, number>; cor?: string; unidade: string }) {
  const entradas = Object.entries(valores).sort(([a], [b]) => a.localeCompare(b));
  const max = Math.max(1, ...entradas.map(([, v]) => v));
  return (
    <div className="flex h-40 items-end gap-2 sm:gap-3" role="img" aria-label={`${unidade} por mês: ${entradas.map(([m, v]) => `${nomeMes(m)} ${v}`).join(", ")}`}>
      {entradas.map(([mes, v]) => (
        <div key={mes} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <span className="text-xs text-suave">{v}</span>
          <div className="w-full max-w-10 rounded-t-[3px]" style={{ height: `${Math.max(3, (v / max) * 100)}%`, background: cor }} />
          <span className="text-xs text-suave">{nomeMes(mes)}</span>
        </div>
      ))}
    </div>
  );
}
