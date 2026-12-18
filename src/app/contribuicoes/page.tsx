import type { Metadata } from "next";
import { ConteudoContribuicoes } from "./Conteudo";

export const metadata: Metadata = { title: "Contribuições" };

export default function PaginaContribuicoes() {
  return <ConteudoContribuicoes />;
}
