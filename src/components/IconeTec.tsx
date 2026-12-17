import type { Tecnologia } from "@/data/stack";

// Ícone "monograma": quadrado com a sigla na cor da tecnologia. Não depende de imagens externas.
export function IconeTec({ tec, tamanho = 40 }: { tec: Tecnologia; tamanho?: number }) {
  const fonte = tec.sigla.length > 3 ? tamanho * 0.26 : tec.sigla.length > 2 ? tamanho * 0.3 : tamanho * 0.38;
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-md border font-mono font-bold"
      style={{
        width: tamanho,
        height: tamanho,
        fontSize: fonte,
        color: tec.cor,
        borderColor: `${tec.cor}55`,
        background: `linear-gradient(145deg, ${tec.cor}26, ${tec.cor}0a)`,
      }}
    >
      {tec.sigla}
    </span>
  );
}
