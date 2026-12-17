// Busca o calendário de contribuições do GitHub numa API pública e gratuita
// (github-contributions-api.jogruber.de), que lê o mesmo gráfico do perfil, incluindo as contribuições privadas.
// Grava src/data/github.json, que é o ponto de partida do site antes do navegador buscar os dados ao vivo.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const USUARIO = "migueldecarlogomes";
export const URL_API = `https://github-contributions-api.jogruber.de/v4/${USUARIO}`;

/** { "aaaa-mm-dd": contribuições } só com os dias que tiveram alguma. Se a API falhar, usa o último arquivo salvo. */
export async function buscarGithub(raiz) {
  const arquivo = join(raiz, "src/data/github.json");
  try {
    const resp = await fetch(URL_API);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const { contributions } = await resp.json();
    const hoje = new Date().toISOString().slice(0, 10);
    const dias = Object.fromEntries(contributions.filter((c) => c.count > 0 && c.date <= hoje).map((c) => [c.date, c.count]));
    writeFileSync(arquivo, JSON.stringify({ atualizadoEm: hoje, dias }, null, 2) + "\n");
    console.log(`✓ GitHub: ${Object.values(dias).reduce((a, b) => a + b, 0)} contribuições`);
    return dias;
  } catch (erro) {
    console.warn(`! API do GitHub indisponível (${erro.message}), usando src/data/github.json`);
    return JSON.parse(readFileSync(arquivo, "utf8")).dias;
  }
}
