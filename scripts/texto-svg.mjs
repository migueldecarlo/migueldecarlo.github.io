// Converte texto em <path> com as fontes do site, para que SVGs mostrados no GitHub
// (que não deixa carregar fontes) fiquem com a mesma tipografia do portfólio.
import { readFileSync } from "node:fs";
import opentype from "opentype.js";

const pasta = new URL("../node_modules/@fontsource/", import.meta.url);
function carregar(caminho) {
  const b = readFileSync(new URL(caminho, pasta));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}

export const fonte = {
  titulo: carregar("bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff"),
  tituloMedio: carregar("bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff"),
  texto: carregar("instrument-sans/files/instrument-sans-latin-400-normal.woff"),
  textoMedio: carregar("instrument-sans/files/instrument-sans-latin-500-normal.woff"),
  textoForte: carregar("instrument-sans/files/instrument-sans-latin-600-normal.woff"),
  mono: carregar("jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"),
};

/** Largura do texto em pixels. `espaco` é o espaçamento entre letras em em (ex.: -0.03). */
export const largura = (f, t, tam, espaco = 0) => f.getAdvanceWidth(t, tam, { letterSpacing: espaco });

/** Um <path> com o texto desenhado. `ancora`: "start", "middle" ou "end". */
export function texto(f, t, x, y, tam, cor, { espaco = 0, ancora = "start" } = {}) {
  const w = largura(f, t, tam, espaco);
  const x0 = ancora === "middle" ? x - w / 2 : ancora === "end" ? x - w : x;
  const d = f.getPath(t, x0, y, tam, { letterSpacing: espaco }).toPathData(2);
  return `<path fill="${cor}" d="${d}"/>`;
}

/** Quebra um texto em linhas que cabem na largura dada. */
export function quebrar(f, t, tam, max) {
  const linhas = [];
  let atual = "";
  for (const palavra of t.split(" ")) {
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (largura(f, teste, tam) > max && atual) {
      linhas.push(atual);
      atual = palavra;
    } else atual = teste;
  }
  if (atual) linhas.push(atual);
  return linhas;
}
