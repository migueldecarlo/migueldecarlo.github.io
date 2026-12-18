"use client";

import { useState } from "react";
import { useIdioma } from "@/components/Idioma";

export type Json = string | number | boolean | Json[] | { [k: string]: Json };

/** Pinta um valor JSON com cores de sintaxe, indentado com 2 espaços. */
function Valor({ v, nivel }: { v: Json; nivel: number }) {
  const pad = "  ".repeat(nivel + 1);
  const fim = "  ".repeat(nivel);
  if (typeof v === "string") return <span className="text-[#b9f5c8]">&quot;{v}&quot;</span>;
  if (typeof v === "number" || typeof v === "boolean") return <span className="text-[#ffc387]">{String(v)}</span>;
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x === "string") && v.join("").length < 44)
      return <>[{v.map((x, i) => <span key={i}>{i > 0 && ", "}<Valor v={x} nivel={nivel + 1} /></span>)}]</>;
    return (
      <>
        [{"\n"}
        {v.map((x, i) => (
          <span key={i}>{pad}<Valor v={x} nivel={nivel + 1} />{i < v.length - 1 && ","}{"\n"}</span>
        ))}
        {fim}]
      </>
    );
  }
  const chaves = Object.entries(v);
  return (
    <>
      {"{\n"}
      {chaves.map(([k, x], i) => (
        <span key={k}>
          {pad}<span className="text-[#ffb3b5]">&quot;{k}&quot;</span>: <Valor v={x} nivel={nivel + 1} />{i < chaves.length - 1 && ","}{"\n"}
        </span>
      ))}
      {fim}{"}"}
    </>
  );
}

/** Uma "API" de mentira com três rotas que descrevem quem eu sou. */
export function Resposta({ rotas }: { rotas: { caminho: string; corpo: Json }[] }) {
  const { idioma } = useIdioma();
  const [atual, setAtual] = useState(0);
  const rota = rotas[atual] ?? rotas[0];
  return (
    <div className="overflow-hidden rounded-2xl bg-noite ring-1 ring-linha text-[13.5px] text-[#f3e5e5] shadow-[0_30px_80px_-30px_rgb(215_38_61/0.4)]">
      <div role="tablist" aria-label={idioma === "en" ? "Routes" : "Rotas"} className="flex flex-wrap gap-1 border-b border-white/10 p-2">
        {rotas.map((r, i) => (
          <button
            key={r.caminho}
            role="tab"
            aria-selected={i === atual}
            onClick={() => setAtual(i)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-[12.5px] transition-colors ${i === atual ? "bg-botao text-white" : "text-[#b8a4a5] hover:bg-cartao/5 hover:text-white"}`}
          >
            <span className="opacity-70">GET</span> {r.caminho}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 px-5 pt-4 font-mono text-xs text-[#b8a4a5]">
        <span className="h-2 w-2 rounded-full bg-[#5ee08a]" aria-hidden /> 200 OK
      </div>
      <pre key={rota.caminho} className="animate-[aparecer_.35s_ease-out] overflow-x-auto px-5 pt-3 pb-6 font-mono leading-relaxed">
        <code><Valor v={rota.corpo} nivel={0} /></code>
      </pre>
      <style>{`@keyframes aparecer{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
