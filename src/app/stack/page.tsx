import type { Metadata } from "next";
import { ConteudoStack } from "./Conteudo";

export const metadata: Metadata = { title: "Stack" };

export default function PaginaStack() {
  return <ConteudoStack />;
}
