import { nomeMes } from "@/lib/contribuicoes";

/** Gráfico de barras simples por mês, sem biblioteca. */
export function Barras({ valores, cor = "#a78bfa", unidade }: { valores: Record<string, number>; cor?: string; unidade: string }) {
  const entradas = Object.entries(valores).sort(([a], [b]) => a.localeCompare(b));
  const max = Math.max(1, ...entradas.map(([, v]) => v));
  return (
    <div className="flex h-44 items-end gap-2 sm:gap-3" role="img" aria-label={`${unidade} por mês: ${entradas.map(([m, v]) => `${nomeMes(m)} ${v}`).join(", ")}`}>
      {entradas.map(([mes, v]) => (
        <div key={mes} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="font-mono text-[11px] text-suave">{v}</span>
          <div
            className="w-full max-w-12 rounded-t-[4px]"
            style={{ height: `${Math.max(3, (v / max) * 100)}%`, background: `linear-gradient(to top, ${cor}55, ${cor})` }}
          />
          <span className="font-mono text-[10px] text-apagado">{nomeMes(mes)}</span>
        </div>
      ))}
    </div>
  );
}
