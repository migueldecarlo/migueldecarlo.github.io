"use client";

import { useIdioma } from "@/components/Idioma";
import { LinhaProjeto } from "@/components/LinhaProjeto";
import { projetos } from "@/data/projetos";

export function ConteudoProjetos() {
  const { idioma } = useIdioma();
  const en = idioma === "en";

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h1 className="titulo text-6xl md:text-8xl">{en ? "Projects" : "Projetos"}</h1>
      <p className="mt-6 max-w-2xl text-xl text-suave">
        {en
          ? "What I’ve built during my internship and on my own. Each page breaks down the problem, what I shipped, and the technical decisions behind it."
          : "O que eu construí no estágio e por conta própria. Em cada um explico o problema, o que eu fiz e as decisões técnicas."}
      </p>
      <ul className="mt-12">
        {projetos.map((p) => <LinhaProjeto key={p.slug} p={p} />)}
      </ul>
    </div>
  );
}
