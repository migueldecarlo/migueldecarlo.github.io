"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { perfil } from "@/data/perfil";

const links = [
  { href: "/projetos/", rotulo: "Projetos" },
  { href: "/stack/", rotulo: "Stack" },
  { href: "/contribuicoes/", rotulo: "Contribuições" },
];

export function Cabecalho() {
  const pathname = usePathname();
  const naHome = pathname === "/" || pathname === "";

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      {naHome ? (
        <a href={perfil.github} title="Voltar para o GitHub" className="titulo text-2xl transition hover:opacity-85">
          Miguel<span className="text-destaque">.</span>
        </a>
      ) : (
        <Link href="/" title="Voltar para o início" className="titulo text-2xl transition hover:opacity-85">
          Miguel<span className="text-destaque">.</span>
        </Link>
      )}
      <nav aria-label="Principal" className="flex items-center gap-1 text-[15px] sm:gap-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 text-suave hover:bg-papel-2 hover:text-tinta sm:block">
            {l.rotulo}
          </Link>
        ))}
        <a href={perfil.curriculo} className="rounded-full bg-tinta px-4 py-1.5 font-medium text-papel hover:bg-destaque">
          Currículo
        </a>
      </nav>
    </header>
  );
}
