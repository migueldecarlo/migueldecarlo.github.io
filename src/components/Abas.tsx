"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IcoGrafico, IcoLivro, IcoPacote, IcoRepo } from "./Icones";

type Aba = { href: string; rotulo: string; icone: React.ReactNode; contador?: number };

/** Abas de navegação do perfil, com a aba atual sublinhada. */
export function Abas({ projetos, tecnologias }: { projetos: number; tecnologias: number }) {
  const caminho = usePathname();
  const abas: Aba[] = [
    { href: "/", rotulo: "Visão geral", icone: <IcoLivro /> },
    { href: "/projetos/", rotulo: "Projetos", icone: <IcoRepo />, contador: projetos },
    { href: "/stack/", rotulo: "Stack", icone: <IcoPacote />, contador: tecnologias },
    { href: "/contribuicoes/", rotulo: "Contribuições", icone: <IcoGrafico /> },
  ];
  const ativa = (href: string) => (href === "/" ? caminho === "/" : caminho.startsWith(href.replace(/\/$/, "")));

  return (
    <nav aria-label="Seções" className="overflow-x-auto overflow-y-hidden [scrollbar-width:none]">
      <ul className="flex gap-2">
        {abas.map((a) => (
          <li key={a.href}>
            <Link
              href={a.href}
              aria-current={ativa(a.href) ? "page" : undefined}
              className={`relative flex items-center gap-2 rounded-md px-2 py-1.5 whitespace-nowrap text-texto hover:bg-superficie-2 ${
                ativa(a.href) ? "font-semibold after:absolute after:inset-x-0 after:-bottom-[9px] after:h-0.5 after:rounded after:bg-laranja" : ""
              }`}
            >
              <span className="text-suave">{a.icone}</span>
              {a.rotulo}
              {a.contador !== undefined && (
                <span className="rounded-full bg-superficie-2 px-1.5 text-xs leading-[18px] font-medium">{a.contador}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
