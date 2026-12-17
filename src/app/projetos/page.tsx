import type { Metadata } from "next";
import { CartaoProjeto } from "@/components/CartaoProjeto";
import { Secao } from "@/components/Secao";
import { projetos } from "@/data/projetos";

export const metadata: Metadata = { title: "Projetos" };

export default function PaginaProjetos() {
  return (
    <Secao rotulo="// projetos" titulo="Projetos">
      <p className="-mt-3 mb-8 max-w-2xl text-suave">
        O que eu construí no estágio e por conta própria: o problema, o que eu fiz e as decisões técnicas.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {projetos.map((p) => <CartaoProjeto key={p.slug} p={p} />)}
      </div>
    </Secao>
  );
}
