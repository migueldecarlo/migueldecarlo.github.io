"use client";

import { useEffect, useState } from "react";
import { diasEstagio, githubNoBuild, juntar, resumo, URL_API_GITHUB } from "@/lib/contribuicoes";
import { Calendario } from "./Calendario";

type Estado = { dias: Record<string, number>; hoje: string; aoVivo: boolean };

const hojeLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const formatar = (n: number) => n.toLocaleString("pt-BR");

/**
 * Calendário de contribuições que se atualiza sozinho: abre com os dados do último deploy (o site é
 * publicado de novo todo dia) e, no navegador, busca o GitHub ao vivo e soma os commits do estágio.
 */
export function ContribuicoesAoVivo({ numeros = false }: { numeros?: boolean }) {
  const [estado, setEstado] = useState<Estado>({
    dias: juntar(githubNoBuild.dias, diasEstagio),
    hoje: githubNoBuild.atualizadoEm,
    aoVivo: false,
  });

  useEffect(() => {
    const controle = new AbortController();
    fetch(URL_API_GITHUB, { signal: controle.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(({ contributions }: { contributions: { date: string; count: number }[] }) => {
        const hoje = hojeLocal();
        const dias = Object.fromEntries(contributions.filter((c) => c.count > 0 && c.date <= hoje).map((c) => [c.date, c.count]));
        setEstado({ dias: juntar(dias, diasEstagio), hoje, aoVivo: true });
      })
      .catch(() => {}); // sem internet ou API fora: fica com os dados do deploy
    return () => controle.abort();
  }, []);

  const r = resumo(estado.dias, estado.hoje);
  const pilulas = [
    { valor: formatar(r.total), rotulo: "contribuições no último ano" },
    { valor: `${r.atual} ${r.atual === 1 ? "dia" : "dias"}`, rotulo: "sequência atual" },
    { valor: `${r.recorde} dias`, rotulo: "recorde seguido" },
  ];

  return (
    <div>
      {numeros ? (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {[...pilulas, { valor: formatar(r.diasAtivos), rotulo: "dias com contribuição" }].map((p) => (
            <div key={p.rotulo} className="flex flex-col border-t-2 border-tinta pt-3">
              <dt className="text-sm text-suave">{p.rotulo}</dt>
              <dd className="titulo order-first text-5xl tabular-nums md:text-6xl">{p.valor}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {pilulas.map((p) => (
            <li key={p.rotulo} className="rounded-full border border-linha bg-papel-2 px-4 py-2 text-sm">
              <strong className="font-semibold tabular-nums text-tinta">{p.valor}</strong>{" "}
              <span className="text-suave">{p.rotulo}</span>
            </li>
          ))}
        </ul>
      )}

      <div className={`${numeros ? "mt-12" : "mt-6"} rounded-[28px] bg-cartao p-6 md:p-8`}>
        <Calendario dias={estado.dias} de={r.de} ate={estado.hoje} />
        <p className="mt-4 flex items-center gap-2 text-xs text-suave" aria-live="polite">
          <span
            className={`h-2 w-2 rounded-full ${estado.aoVivo ? "bg-[#5ee08a]" : "bg-suave"}`}
            aria-hidden
          />
          {estado.aoVivo
            ? "Ao vivo: dados do GitHub agora, somados aos commits do estágio no Azure DevOps."
            : `Atualizado em ${estado.hoje.split("-").reverse().join("/")}.`}
        </p>
      </div>
    </div>
  );
}
