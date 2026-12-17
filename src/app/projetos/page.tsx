import type { Metadata } from "next";
import { LinhaRepo } from "@/components/CartaoRepo";
import { PaginaPerfil } from "@/components/Perfil";
import { projetos } from "@/data/projetos";

export const metadata: Metadata = { title: "Projetos" };

export default function PaginaProjetos() {
  return (
    <PaginaPerfil>
      <p className="border-b border-borda pb-4 text-suave">
        O que eu construí no estágio e por conta própria. Clique num projeto para ver o problema, o que eu fiz e as decisões técnicas.
      </p>
      <ul>
        {projetos.map((p) => <LinhaRepo key={p.slug} p={p} />)}
      </ul>
    </PaginaPerfil>
  );
}
