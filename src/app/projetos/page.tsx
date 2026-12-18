import type { Metadata } from "next";
import { ConteudoProjetos } from "./Conteudo";

export const metadata: Metadata = { title: "Projetos" };

export default function PaginaProjetos() {
  return <ConteudoProjetos />;
}
