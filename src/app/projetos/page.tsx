import type { Metadata } from "next";
import { LinhaProjeto } from "@/components/LinhaProjeto";
import { projetos } from "@/data/projetos";

export const metadata: Metadata = { title: "Projetos" };

export default function PaginaProjetos() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
      <h1 className="titulo text-6xl md:text-8xl">Projetos</h1>
      <p className="mt-6 max-w-2xl text-xl text-suave">
        O que eu construí no estágio e por conta própria. Em cada um explico o problema, o que eu fiz e as decisões técnicas.
      </p>
      <ul className="mt-12">
        {projetos.map((p) => <LinhaProjeto key={p.slug} p={p} />)}
      </ul>
    </div>
  );
}
