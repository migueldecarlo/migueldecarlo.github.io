import Link from "next/link";
import { Calendario } from "@/components/Calendario";
import { CartaoProjeto } from "@/components/CartaoProjeto";
import { IconeTec } from "@/components/IconeTec";
import { Secao } from "@/components/Secao";
import { experiencia, perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { categorias, stack } from "@/data/stack";
import { contribuicoes } from "@/lib/contribuicoes";

function mesesDesde(inicio: string, ate: string) {
  const [a1, m1] = inicio.split("-").map(Number);
  const [a2, m2] = ate.split("-").map(Number);
  return (a2 - a1) * 12 + (m2 - m1);
}

export default function Inicio() {
  const { totais, geradoEm, dias } = contribuicoes;
  const numeros = [
    { valor: totais.prs, rotulo: "pull requests concluídos no estágio" },
    { valor: totais.commits, rotulo: "commits nos meus projetos" },
    { valor: mesesDesde(perfil.inicioEstagio, geradoEm), rotulo: "meses de estágio no BNE" },
  ];

  return (
    <>
      {/* Topo: em 10 segundos, quem é, o que faz, qual stack e onde clicar */}
      <section className="relative overflow-hidden">
        <div className="grade pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-14 sm:pt-28">
          <p className="font-mono text-[13px] text-apagado">
            <span className="text-acento">miguel@curitiba</span>:<span className="text-suave">~</span>$ whoami
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{perfil.nome}</h1>
          <p className="cursor mt-3 font-mono text-lg text-acento sm:text-xl">{perfil.cargo}</p>
          <p className="mt-1 font-mono text-sm text-suave">{perfil.momento}</p>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-suave">{perfil.resumo}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack principal">
            {["csharp", "dotnet", "aspnet-core", "entity-framework", "sql-server"].map((s) => {
              const t = stack.find((x) => x.slug === s)!;
              return (
                <li key={s}>
                  <Link href={`/stack/${s}`} className="flex items-center gap-2 rounded-md border border-borda bg-superficie py-1 pr-3 pl-1 text-sm transition hover:border-acento">
                    <IconeTec tec={t} tamanho={26} /> {t.nome}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projetos" className="rounded-md bg-acento px-4 py-2.5 text-sm font-semibold text-black transition hover:brightness-110">
              Ver projetos
            </Link>
            <a href={perfil.curriculo} className="rounded-md border border-borda px-4 py-2.5 text-sm font-medium transition hover:border-acento">
              Baixar currículo
            </a>
            <a href={perfil.linkedin} className="rounded-md px-3 py-2.5 text-sm text-suave transition hover:text-texto">LinkedIn ↗</a>
            <a href={perfil.github} className="rounded-md px-3 py-2.5 text-sm text-suave transition hover:text-texto">GitHub ↗</a>
          </div>

          <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-borda bg-borda sm:grid-cols-3">
            {numeros.map((n) => (
              <div key={n.rotulo} className="bg-superficie px-5 py-4">
                <dt className="text-sm text-suave">{n.rotulo}</dt>
                <dd className="order-first font-mono text-3xl font-bold">{n.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Secao rotulo="// experiência" titulo="O que eu faço hoje">
        <article className="rounded-xl border border-borda bg-superficie p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold">{experiencia.cargo}</h3>
            <span className="font-mono text-xs text-apagado">{experiencia.periodo}</span>
          </div>
          <p className="text-sm text-suave">{experiencia.empresa} · {experiencia.programa}</p>
          <p className="mt-4 text-sm text-suave">
            Trabalho no <Link href="/projetos/moveon" className="text-texto underline decoration-acento/60 underline-offset-4 hover:text-acento">MoveOn</Link>, a plataforma interna de gestão de pessoas, entregando funcionalidades da API ao front-end. Algumas delas:
          </p>
          <ul className="mt-3 space-y-2">
            {experiencia.entregas.map((e) => (
              <li key={e} className="flex gap-3 text-sm leading-relaxed">
                <span className="mt-0.5 font-mono text-acento">›</span>
                {e}
              </li>
            ))}
          </ul>
        </article>
      </Secao>

      <Secao rotulo="// projetos" titulo="Projetos em destaque" link={{ href: "/projetos", texto: "todos" }}>
        <div className="grid gap-4 md:grid-cols-3">
          {projetos.filter((p) => p.slug !== "portfolio").map((p) => (
            <CartaoProjeto key={p.slug} p={p} />
          ))}
        </div>
      </Secao>

      <Secao rotulo="// stack" titulo="Com o que eu trabalho" link={{ href: "/stack", texto: "detalhes" }}>
        <div className="grid gap-6 sm:grid-cols-2">
          {categorias.map((c) => (
            <div key={c}>
              <h3 className="mb-2 font-mono text-xs tracking-wide text-apagado uppercase">{c}</h3>
              <ul className="flex flex-wrap gap-2">
                {stack.filter((t) => t.categoria === c).map((t) => (
                  <li key={t.slug}>
                    <Link href={`/stack/${t.slug}`} className="flex items-center gap-2 rounded-md border border-borda bg-superficie py-1 pr-3 pl-1 text-sm transition hover:border-[var(--c)]" style={{ "--c": t.cor } as React.CSSProperties}>
                      <IconeTec tec={t} tamanho={24} /> {t.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Secao>

      <Secao rotulo="// contribuições" titulo="Ritmo de trabalho" link={{ href: "/contribuicoes", texto: "ver tudo" }}>
        <div className="rounded-xl border border-borda bg-superficie p-5">
          <Calendario dias={dias} de="2026-06-01" ate={geradoEm} />
          <p className="mt-3 text-sm text-suave">
            {totais.commits} commits em {totais.diasAtivos} dias ativos, somando o estágio e os projetos pessoais.
          </p>
        </div>
      </Secao>
    </>
  );
}
