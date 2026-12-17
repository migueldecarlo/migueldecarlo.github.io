import type { MetadataRoute } from "next";
import { projetos } from "@/data/projetos";
import { stack } from "@/data/stack";

export const dynamic = "force-static";

const SITE = "https://migueldecarlogomes.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const caminhos = [
    "/",
    "/projetos/",
    "/stack/",
    "/contribuicoes/",
    ...projetos.map((p) => `/projetos/${p.slug}/`),
    ...stack.map((t) => `/stack/${t.slug}/`),
  ];
  return caminhos.map((c) => ({ url: `${SITE}${c}` }));
}