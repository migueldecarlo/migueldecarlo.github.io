"use client";

import { useIdioma } from "@/components/Idioma";
import { nomeMes } from "@/lib/contribuicoes";

/** Gráfico de barras simples por mês, sem biblioteca. */
export function Barras({ valores, cor = "#e03346", unidade }: { valores: Record<string, number>; cor?: string; unidade: string }) {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const entradas = Object.entries(valores).sort(([a], [b]) => a.localeCompare(b));
  const max = Math.max(1, ...entradas.map(([, v]) => v));
  return (
    <div
      className="flex h-44 items-end gap-2 sm:gap-3"
      role="img"
      aria-label={`${unidade} ${en ? "per month" : "por mês"}: ${entradas.map(([m, v]) => `${nomeMes(m, idioma)} ${v}`).join(", ")}`}
    >
      {entradas.map(([mes, v]) => (
        <div key={mes} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-sm font-medium">{v}</span>
          <div className="w-full max-w-12 rounded-t-md" style={{ height: `${Math.max(3, (v / max) * 100)}%`, background: cor }} />
          <span className="text-xs text-suave">{nomeMes(mes, idioma)}</span>
        </div>
      ))}
    </div>
  );
}
