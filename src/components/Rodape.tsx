"use client";

import Link from "next/link";
import { useIdioma } from "@/components/Idioma";
import { perfilEn } from "@/data/en";
import { perfil } from "@/data/perfil";

export function Rodape() {
  const { idioma } = useIdioma();
  const en = idioma === "en";

  return (
    <footer className="mt-28 border-t border-linha bg-noite text-[#e6d4d5]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:px-8">
        <div>
          <p className="titulo text-4xl text-white md:text-6xl">{en ? "Let’s talk?" : "Vamos conversar?"}</p>
          <p className="mt-5 max-w-md">
            {en
              ? "I’m open to .NET back-end developer opportunities. The fastest way to reach me is by email or LinkedIn."
              : "Estou buscando oportunidades como desenvolvedor back-end .NET. O jeito mais rápido de falar comigo é por e-mail ou pelo LinkedIn."}
          </p>
          <a href={`mailto:${perfil.email}`} className="mt-7 inline-block rounded-full bg-botao px-5 py-2.5 font-medium break-all text-white hover:bg-destaque hover:text-papel">
            {perfil.email}
          </a>
        </div>
        <ul className="grid content-start gap-3 md:justify-items-end">
          <li><a className="hover:text-white" href={perfil.linkedin}>LinkedIn</a></li>
          <li><a className="hover:text-white" href={perfil.github}>GitHub</a></li>
          {en ? (
            <>
              <li><a className="hover:text-white" href={perfilEn.curriculo}>Download resume (PDF)</a></li>
              <li><a className="hover:text-white" href={perfil.curriculo} hrefLang="pt-BR">Currículo em português (PDF)</a></li>
            </>
          ) : (
            <>
              <li><a className="hover:text-white" href={perfil.curriculo}>Baixar currículo (PDF)</a></li>
              <li><a className="hover:text-white" href={perfilEn.curriculo} hrefLang="en">Resume in English (PDF)</a></li>
            </>
          )}
          <li><Link className="hover:text-white" href="/contribuicoes/">{en ? "Contributions" : "Contribuições"}</Link></li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-sm text-[#a39091] md:px-8">
        {en
          ? `© 2026 ${perfil.nome}. Built with Next.js and deployed on GitHub Pages.`
          : `© 2026 ${perfil.nome}. Feito com Next.js e publicado no GitHub Pages.`}
      </p>
    </footer>
  );
}
