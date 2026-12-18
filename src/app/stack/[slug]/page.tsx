import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { stack, tecnologia } from "@/data/stack";
import { ConteudoTecnologia } from "./Conteudo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stack.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = tecnologia((await params).slug);
  return { title: t?.nome ?? "Tecnologia", description: t?.oQueE };
}

export default async function PaginaTecnologia({ params }: Props) {
  const t = tecnologia((await params).slug);
  if (!t) notFound();
  return <ConteudoTecnologia t={t} />;
}
