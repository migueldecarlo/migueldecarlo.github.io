import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projeto, projetos } from "@/data/projetos";
import { ConteudoProjeto } from "./Conteudo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projetos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projeto((await params).slug);
  return { title: p?.nome ?? "Projeto", description: p?.resumo };
}

export default async function PaginaProjeto({ params }: Props) {
  const p = projeto((await params).slug);
  if (!p) notFound();
  return <ConteudoProjeto p={p} />;
}
