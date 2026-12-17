# Portfólio — Miguel de Carlo Gomes

Site: **https://migueldecarlogomes.github.io**

Portfólio ligado ao [README do meu perfil do GitHub](https://github.com/migueldecarlogomes): cada badge de tecnologia de lá abre a página dela aqui, com o que ela é, como eu uso e em quais projetos.

## Páginas

| Rota | O que tem |
|---|---|
| `/` | Quem eu sou, o que faço hoje, projetos, stack e calendário de contribuições |
| `/stack/<tecnologia>/` | O que é a tecnologia, como eu uso e onde usei |
| `/projetos/<projeto>/` | Problema, o que eu construí, decisões técnicas e contribuições |
| `/contribuicoes/` | Commits por dia, PRs por mês e contribuições por projeto |

## Stack

Next.js 16 (exportação estática), React 19, TypeScript e Tailwind CSS 4. Publicado no GitHub Pages pelo workflow `.github/workflows/deploy.yml` a cada push na `main`.

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera o site estático em out/
```

## Onde mudar o conteúdo

- `src/data/perfil.ts` — nome, cargo, resumo, links e experiência
- `src/data/stack.ts` — tecnologias (o `slug` de cada uma é usado nos links do README do perfil)
- `src/data/projetos.ts` — projetos
- `public/miguel-de-carlo-gomes-cv.pdf` — currículo

## Atualizando as contribuições

```bash
cp scripts/config.exemplo.json scripts/config.local.json   # preencha uma vez
node scripts/gerar-contribuicoes.mjs
```

O script lê o Git dos repositórios locais, os repositórios públicos do GitHub (`gh`) e os pull requests do Azure DevOps (`az`), e grava em `src/data/contribuicoes.json` **só contagens por dia e por projeto**. Nenhuma mensagem de commit, título de PR ou código vai para o repositório. O `config.local.json` fica fora do Git.
