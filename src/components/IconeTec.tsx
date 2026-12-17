import type { Tecnologia } from "@/data/stack";

// Ícone de "app" da tecnologia (os mesmos do README do perfil), salvo em public/icones.
export function IconeTec({ tec, tamanho = 40 }: { tec: Tecnologia; tamanho?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/icones/${tec.slug}.svg?v=2`} width={tamanho} height={tamanho} alt="" aria-hidden className="shrink-0 rounded-[23%]" />
  );
}
