"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useIdioma } from "@/components/Idioma";
import { perfilEn } from "@/data/en";
import { perfil } from "@/data/perfil";

const links = [
  { href: "/projetos/", pt: "Projetos", en: "Projects" },
  { href: "/stack/", pt: "Stack", en: "Stack" },
  { href: "/contribuicoes/", pt: "Contribuições", en: "Contributions" },
];

export function Cabecalho() {
  const pathname = usePathname();
  const naHome = pathname === "/" || pathname === "";
  const { idioma, setIdioma } = useIdioma();
  const en = idioma === "en";

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      {naHome ? (
        <a href={perfil.github} className="titulo text-2xl">
          Miguel<span className="text-destaque">.</span>
        </a>
      ) : (
        <Link href="/" className="titulo text-2xl">
          Miguel<span className="text-destaque">.</span>
        </Link>
      )}
      <nav aria-label={en ? "Main navigation" : "Principal"} className="flex items-center gap-1.5 text-[15px] sm:gap-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 text-suave hover:bg-papel-2 hover:text-tinta sm:block">
            {en ? l.en : l.pt}
          </Link>
        ))}
        <div
          role="group"
          aria-label={en ? "Language" : "Idioma"}
          className="flex items-center rounded-full border border-linha bg-cartao p-0.5 text-xs font-medium"
        >
          <button
            type="button"
            onClick={() => setIdioma("pt")}
            aria-pressed={!en}
            className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${!en ? "bg-papel-2 text-tinta" : "text-suave hover:text-tinta"}`}
          >
            PT
          </button>
          <button
            type="button"
            onClick={() => setIdioma("en")}
            aria-pressed={en}
            className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${en ? "bg-papel-2 text-tinta" : "text-suave hover:text-tinta"}`}
          >
            EN
          </button>
        </div>
        <a href={en ? perfilEn.curriculo : perfil.curriculo} className="rounded-full bg-tinta px-4 py-1.5 font-medium text-papel hover:bg-destaque">
          {en ? "Resume" : "Currículo"}
        </a>
      </nav>
    </header>
  );
}
