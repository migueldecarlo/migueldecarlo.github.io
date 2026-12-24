// Gera as imagens SVG com a identidade do portfólio (tema escuro, Bricolage Grotesque + Instrument Sans):
//   - public/contribuicoes.svg: calendário de commits, a partir de src/data/contribuicoes.json
//   - as peças do README do perfil (banner, botões, títulos, cartões), se receber a pasta de destino:
//       node scripts/gerar-svgs.mjs ../migueldecarlo/assets
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { fonte, largura, quebrar, texto } from "./texto-svg.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const C = {
  fundo: "#100c0d",
  cartao: "#181213",
  linha: "#302223",
  texto: "#f6eeee",
  suave: "#bba7a8",
  destaque: "#ff6b70",
  botao: "#d7263d",
  chave: "#ffb3b5",
  string: "#b9f5c8",
  verde: "#5ee08a",
};
const svg = (w, h, corpo, titulo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${titulo}</title>${corpo}</svg>\n`;
const r = (n) => Math.round(n * 10) / 10;

// ---------- Calendário de contribuições ----------
// GitHub (src/data/github.json, atualizado todo dia pela automação de deploy) + commits do estágio no Azure.
const dados = JSON.parse(readFileSync(join(raiz, "src/data/contribuicoes.json"), "utf8"));
{
  const github = JSON.parse(readFileSync(join(raiz, "src/data/github.json"), "utf8"));
  const dias = { ...github.dias };
  for (const [d, n] of Object.entries(dados.diasEstagio ?? {})) dias[d] = (dias[d] ?? 0) + n;
  const hoje = github.atualizadoEm;
  const mais = (data, n) => { const d = new Date(`${data}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const umAno = mais(hoje, -364);
  const ativos = Object.keys(dias).filter((d) => dias[d] > 0 && d >= umAno && d <= hoje).sort();
  const total = ativos.reduce((s, d) => s + dias[d], 0);
  let atual = 0;
  for (let d = (dias[hoje] ?? 0) > 0 ? hoje : mais(hoje, -1); (dias[d] ?? 0) > 0; d = mais(d, -1)) atual++;
  const primeiroMes = ativos.length ? `${ativos[0].slice(0, 7)}-01` : umAno;
  const DESDE = primeiroMes > umAno ? primeiroMes : umAno;

  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const CORES = ["#2a1c1d", "#6b1a24", "#a3202f", "#e03346", "#ff9ea2"];
  const nivel = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);
  const inicio = new Date(`${DESDE}T00:00:00Z`);
  inicio.setUTCDate(inicio.getUTCDate() - inicio.getUTCDay());
  const fim = new Date(`${hoje}T00:00:00Z`);
  const TOPO = 112, W = 840;
  const nCols = Math.ceil((fim - inicio) / 864e5 / 7) + 1;
  const PASSO = Math.min(26, Math.floor((W - 92) / nCols)), GAP = 4, CEL = PASSO - GAP;
  const ESQ = Math.round(64 + (W - 92 - nCols * PASSO) / 2);

  let celulas = "", rotulos = "", col = 0, mesAnterior = -1;
  for (const d = new Date(inicio); d <= fim; col++) {
    for (let lin = 0; lin < 7; lin++, d.setUTCDate(d.getUTCDate() + 1)) {
      const data = d.toISOString().slice(0, 10);
      if (data < DESDE || data > hoje) continue;
      const mes = d.getUTCMonth();
      if (mes !== mesAnterior) {
        rotulos += texto(fonte.texto, MESES[mes], ESQ + col * PASSO, TOPO - 10, 12, C.suave);
        mesAnterior = mes;
      }
      const n = dias[data] ?? 0;
      celulas += `<rect x="${ESQ + col * PASSO}" y="${TOPO + lin * PASSO}" width="${CEL}" height="${CEL}" rx="3" fill="${CORES[nivel(n)]}"/>`;
    }
  }
  const H = TOPO + 7 * PASSO + 52;
  const dia = (t, lin) => texto(fonte.texto, t, ESQ - 36, TOPO + lin * PASSO + CEL / 2 + 4, 12, C.suave);

  // Abinhas com os números: a primeira cheia (o total), as outras com contorno.
  const fmt = (n) => n.toLocaleString("pt-BR");
  const abas = [
    [fmt(total), " contribuições no último ano", true],
    [`${atual} ${atual === 1 ? "dia" : "dias"}`, " seguidos agora", false],
    [fmt(ativos.length), " dias com contribuição", false],
  ];
  let abasSvg = "", x = 28;
  for (const [num, rot, cheia] of abas) {
    const wNum = largura(fonte.titulo, num, 17), w = r(wNum + largura(fonte.texto, rot, 14) + 32);
    abasSvg +=
      `<rect x="${r(x)}" y="26" width="${w}" height="40" rx="20" fill="${cheia ? C.botao : C.fundo}" stroke="${cheia ? C.botao : C.linha}" stroke-width="1.5"/>` +
      texto(fonte.titulo, num, x + 16, 52, 17, "#ffffff") +
      texto(fonte.texto, rot, x + 16 + wNum, 51, 14, cheia ? "#ffe1e2" : C.suave);
    x += w + 10;
  }
  const [a, m, dd] = hoje.split("-");
  let legenda = texto(fonte.texto, `atualizado sozinho todo dia  •  ${dd}/${m}/${a}`, 28, H - 24, 12, C.suave);
  legenda += texto(fonte.texto, "menos", W - 50 - 5 * 17 - 8, H - 24, 12, C.suave, { ancora: "end" });
  CORES.forEach((c, i) => (legenda += `<rect x="${W - 50 - (5 - i) * 17}" y="${H - 35}" width="13" height="13" rx="3" fill="${c}"/>`));
  legenda += texto(fonte.texto, "mais", W - 46, H - 24, 12, C.suave);
  const corpo =
    `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="${C.cartao}" stroke="${C.linha}"/>` +
    abasSvg + rotulos + dia("seg", 1) + dia("qua", 3) + dia("sex", 5) + celulas + legenda;
  writeFileSync(join(raiz, "public/contribuicoes.svg"), svg(W, H, corpo, `${total} contribuições no último ano`));
  console.log(`Calendário salvo em public/contribuicoes.svg (${total} no último ano, ${atual} dias seguidos)`);
}
// ---------- Peças do README do perfil ----------
const destino = process.argv[2] && resolve(process.argv[2]);
if (destino) {
  const salvar = (nome, conteudo) => {
    const arq = join(destino, nome);
    mkdirSync(dirname(arq), { recursive: true });
    writeFileSync(arq, conteudo);
    console.log("  " + nome);
  };

  // Banner com nome, cargo e foto
  {
    const W = 840, H = 250;
    // Sem foto (ela já aparece no avatar do perfil): no lugar, um trecho de C# com o que eu faço.
    const T = 15, LH = 25, X0 = 532, Y0 = 82;
    const tokens = [
      [["var ", "#ffb3b5"], ["miguel", C.texto], [" = ", C.suave], ["new ", "#ffb3b5"], ["Dev", "#5ee0c8"], ["()", C.suave]],
      [["{", C.suave]],
      [["  Stack", C.texto], [" = ", C.suave], ["\".NET\"", C.string], [",", C.suave]],
      [["  Banco", C.texto], [" = ", C.suave], ["\"SQL Server\"", C.string], [",", C.suave]],
      [["  Aprendendo", C.texto], [" = ", C.suave], ["true", "#ffb86b"]],
      [["};", C.suave]],
    ];
    let codigo = `<rect x="${X0 - 24}" y="34" width="${W - X0 - 10}" height="182" rx="18" fill="${C.fundo}" stroke="${C.linha}"/>`;
    [0, 1, 2].forEach((i) => (codigo += `<circle cx="${X0 - 6 + i * 16}" cy="54" r="4.5" fill="${["#ff6b8a", "#ffb86b", "#5ee08a"][i]}" opacity=".85"/>`));
    tokens.forEach((linha, i) => {
      let x = X0;
      for (const [s, cor] of linha) { codigo += texto(fonte.mono, s, x, Y0 + i * LH, T, cor); x += largura(fonte.mono, s, T); }
    });
    const corpo =
      `<defs><radialGradient id="g" cx=".85" cy=".5" r=".6"><stop offset="0" stop-color="#d7263d" stop-opacity=".35"/><stop offset="1" stop-color="#d7263d" stop-opacity="0"/></radialGradient></defs>` +
      `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="24" fill="${C.cartao}" stroke="${C.linha}"/>` +
      `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="24" fill="url(#g)"/>` +
      texto(fonte.textoMedio, "Olá, eu sou o", 44, 70, 18, C.suave) +
      texto(fonte.titulo, "Miguel de Carlo Gomes", 42, 120, 40, C.texto, { espaco: -0.035 }) +
      texto(fonte.tituloMedio, "Desenvolvedor back-end .NET", 44, 160, 24, C.destaque, { espaco: -0.02 }) +
      texto(fonte.texto, "Estagiário no BNE  •  ADS na UTP  •  Curitiba", 44, 200, 15, C.suave) +
      codigo;
    salvar("banner.svg", svg(W, H, corpo, "Miguel de Carlo Gomes, desenvolvedor back-end .NET"));
  }

  // Botões
  const botao = (nome, rotulo, cheio) => {
    const tam = 16, w = r(largura(fonte.textoForte, rotulo, tam) + 52), h = 46;
    const corpo =
      `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${(h - 2) / 2}" fill="${cheio ? C.botao : C.cartao}" stroke="${cheio ? C.botao : C.linha}" stroke-width="1.5"/>` +
      texto(fonte.textoForte, rotulo, w / 2, 29, tam, cheio ? "#ffffff" : C.texto, { ancora: "middle" });
    salvar(`botoes/${nome}.svg`, svg(w, h, corpo, rotulo));
  };
  botao("portfolio", "Ver meu portfólio", true);
  botao("linkedin", "LinkedIn", false);
  botao("curriculo", "Currículo", false);
  botao("email", "E-mail", false);

  // Títulos das seções
  for (const [nome, rotulo] of [["stack", "Stack"], ["projetos", "Projetos"], ["contribuicoes", "Contribuições"], ["agora", "Agora"]]) {
    const W = 840, H = 46;
    const fim = 22 + largura(fonte.titulo, rotulo, 32, -0.03);
    const corpo =
      `<rect x="2" y="15" width="12" height="12" rx="3" fill="${C.botao}"/>` +
      texto(fonte.titulo, rotulo, 24, 33, 32, C.texto, { espaco: -0.03 }) +
      `<line x1="${r(fim + 20)}" y1="22" x2="${W - 2}" y2="22" stroke="${C.linha}" stroke-width="1.5"/>`;
    salvar(`titulos/${nome}.svg`, svg(W, H, corpo, rotulo));
  }

  // Rótulos das categorias da stack
  for (const [nome, rotulo] of [["backend", "Back-end"], ["banco", "Banco de dados"], ["frontend", "Front-end"], ["ferramentas", "Ferramentas"]]) {
    const tam = 14, w = r(largura(fonte.textoForte, rotulo, tam) + 30), h = 30;
    const corpo =
      `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${(h - 1) / 2}" fill="${C.cartao}" stroke="${C.linha}"/>` +
      texto(fonte.textoForte, rotulo, w / 2, 20, tam, C.suave, { ancora: "middle" });
    salvar(`rotulos/${nome}.svg`, svg(w, h, corpo, rotulo));
  }

  // Cartões de projeto, em duas colunas no README. A folga transparente vai só no lado de dentro (e em cima e embaixo),
  // para separar os cartões sem desalinhar as bordas de fora.
  const FOLGA = 6;
  const cartao = (nome, coluna, { logo, tipo, titulo, descricao, techs }) => {
    const img = readFileSync(join(raiz, "public", logo)).toString("base64");
    const W = 412 - FOLGA, H = 206;
    const linhas = quebrar(fonte.texto, descricao, 15, W - 56).slice(0, 2);
    let x = 28, chips = "";
    for (const [t, cor] of techs) {
      chips += `<circle cx="${r(x + 5)}" cy="175" r="5" fill="${cor}"/>` + texto(fonte.textoMedio, t, x + 15, 180, 13, C.suave);
      x += 15 + largura(fonte.textoMedio, t, 13) + 18;
    }
    const corpo =
      `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="${C.cartao}" stroke="${C.linha}"/>` +
      `<clipPath id="l${nome}"><rect x="28" y="28" width="56" height="56" rx="14"/></clipPath>` +
      `<image href="data:image/png;base64,${img}" x="28" y="28" width="56" height="56" clip-path="url(#l${nome})"/>` +
      texto(fonte.textoMedio, tipo, 100, 48, 13, C.destaque) +
      texto(fonte.titulo, titulo, 99, 80, 30, C.texto, { espaco: -0.03 }) +
      linhas.map((l, i) => texto(fonte.texto, l, 28, 120 + i * 21, 15, "#e6d4d5")).join("") +
      chips;
    const dx = coluna === "direita" ? FOLGA : 0;
    salvar(`projetos/${nome}.svg`, svg(W + FOLGA, H + 2 * FOLGA, `<g transform="translate(${dx} ${FOLGA})">${corpo}</g>`, `${titulo}: ${descricao}`));
  };
  cartao("expense-tracker", "esquerda", {
    logo: "projetos/expense-tracker.png",
    tipo: "Projeto pessoal · público",
    titulo: "Expense Tracker API",
    descricao: "API de controle de gastos com testes xUnit, stored procedure com Dapper, Docker e CI.",
    techs: [["C#", "#a179dc"], ["ASP.NET Core", "#7b61ff"], ["SQL Server", "#cc2927"]],
  });
  cartao("bardie", "direita", {
    logo: "projetos/bardie.png",
    tipo: "Projeto pessoal",
    titulo: "Bardie",
    descricao: "Jogo de rolê: check-in num bar de verdade, partida da noite e pontos pelo que você faz lá.",
    techs: [["Node.js", "#5fa04e"], ["TypeScript", "#3178c6"], ["PostgreSQL", "#4169e1"]],
  });
  cartao("moveon", "esquerda", {
    logo: "projetos/moveon.png",
    tipo: "Estágio no BNE",
    titulo: "MoveOn",
    descricao: "Gestão de pessoas: organograma, importação em lote, turnover e readmissão, da API até a tela.",
    techs: [["C#", "#a179dc"], ["ASP.NET Core", "#7b61ff"], ["SQL Server", "#cc2927"]],
  });
  cartao("snackpay", "direita", {
    logo: "projetos/snackpay.png",
    tipo: "Estágio no BNE · em equipe",
    titulo: "SnackPay",
    descricao: "Lanchonete de autoatendimento: compra com Pix e reconhecimento facial num tablet.",
    techs: [["C#", "#a179dc"], ["ASP.NET Core", "#7b61ff"], ["Next.js", "#e6e6e6"]],
  });

  // "Agora", no formato da resposta de API do site
  {
    const W = 840;
    const campos = [
      ["trabalhando", "MoveOn, gestão de pessoas do BNE"],
      ["construindo", "Bardie, app de jogo social em bares"],
      ["estudando", "ADS na UTP, 3º período"],
      ["foco", "me consolidar no back-end .NET"],
    ];
    const T = 15, L = 26, y0 = 96, H = y0 + (campos.length + 1) * L + 30;
    let json = texto(fonte.mono, "{", 32, y0, T, C.texto);
    campos.forEach(([k, v], i) => {
      const y = y0 + (i + 1) * L;
      const chave = `"${k}"`;
      let x = 32 + largura(fonte.mono, "  ", T);
      json += texto(fonte.mono, chave, x, y, T, C.chave);
      json += texto(fonte.mono, ":", x + largura(fonte.mono, chave, T), y, T, C.texto);
      x += largura(fonte.mono, chave + ": ", T);
      json += texto(fonte.mono, `"${v}"${i < campos.length - 1 ? "," : ""}`, x, y, T, C.string);
    });
    json += texto(fonte.mono, "}", 32, y0 + (campos.length + 1) * L, T, C.texto);
    const metodo = "GET /miguel/agora";
    const wChip = largura(fonte.mono, metodo, 14) + 28;
    const corpo =
      `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="${C.cartao}" stroke="${C.linha}"/>` +
      `<rect x="20" y="20" width="${r(wChip)}" height="34" rx="9" fill="${C.botao}"/>` +
      texto(fonte.mono, metodo, 34, 42, 14, "#ffffff") +
      `<circle cx="${r(wChip + 44)}" cy="37" r="5" fill="${C.verde}"/>` +
      texto(fonte.mono, "200 OK", wChip + 56, 42, 13, C.suave) +
      json;
    salvar("agora.svg", svg(W, H, corpo, "Agora: estágio no MoveOn, construindo o Bardie, ADS na UTP, foco em back-end .NET"));
  }
}
