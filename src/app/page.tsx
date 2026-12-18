import Link from "next/link";
import { ContribuicoesAoVivo } from "@/components/ContribuicoesAoVivo";
import { IconeTec } from "@/components/IconeTec";
import { LinhaProjeto } from "@/components/LinhaProjeto";
import { Resposta } from "@/components/Resposta";
import { experiencia, perfil, rotasApi } from "@/data/perfil";
import { projeto, projetos } from "@/data/projetos";
import { categorias, stack } from "@/data/stack";

export default function Inicio() {
  const moveon = projeto("moveon");

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      {/* Topo: quem eu sou + a "API" que responde sobre mim */}
      <section className="grid items-center gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-[1fr_500px] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <a
              href={perfil.github}
              title="Voltar para o GitHub"
              className="shrink-0 rounded-full ring-4 ring-destaque-fundo transition hover:ring-destaque"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={perfil.avatar} alt={`Foto de ${perfil.nome}`} width={56} height={56} className="h-14 w-14 rounded-full" />
            </a>
            <p className="text-suave">Olá, eu sou o Miguel. Moro em {perfil.cidade}.</p>
          </div>
          <h1 className="titulo mt-7 text-[clamp(3rem,7vw,5.6rem)]">
            Desenvolvedor back&#8209;end .NET
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-relaxed text-suave">{perfil.resumo}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projetos/" className="rounded-full bg-botao px-6 py-3 font-medium text-white hover:bg-destaque hover:text-papel">Ver projetos</Link>
            <a href={perfil.linkedin} className="rounded-full border border-linha bg-cartao px-6 py-3 font-medium hover:border-tinta">LinkedIn</a>
            <a href={perfil.github} className="rounded-full border border-linha bg-cartao px-6 py-3 font-medium hover:border-tinta">GitHub</a>
          </div>
        </div>
        <Resposta rotas={rotasApi} />
      </section>

      {/* O estágio, com tudo o que eu entreguei agrupado por área */}
      {moveon?.areas && (
        <section className="rounded-[28px] bg-cartao px-6 py-12 md:px-12 md:py-16">
          <div className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-12">
            <div>
              <h2 className="titulo text-4xl md:text-5xl">O que eu faço no estágio</h2>
              <p className="mt-5 text-suave">
                {experiencia.cargo} no {experiencia.empresa}, pela {experiencia.programa}, de {experiencia.periodo}.
              </p>
              <p className="mt-4">
                Trabalho no <strong>MoveOn</strong>, o sistema de gestão de pessoas da empresa, entregando cada funcionalidade da API em C# até a tela em Next.js.
              </p>
              <Link href="/projetos/moveon/" className="mt-6 inline-block font-medium text-destaque underline underline-offset-4 hover:text-tinta">
                Ver a página do MoveOn
              </Link>
            </div>
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {moveon.areas.map((a) => (
                <div key={a.titulo}>
                  <h3 className="titulo text-2xl">{a.titulo}</h3>
                  <ul className="lista mt-3 text-[15px] leading-relaxed text-suave">
                    {a.itens.slice(0, 3).map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projetos */}
      <section className="pt-24">
        <h2 className="titulo text-4xl md:text-5xl">Projetos</h2>
        <ul className="mt-8">
          {projetos.map((p) => <LinhaProjeto key={p.slug} p={p} />)}
        </ul>
      </section>

      {/* Stack */}
      <section className="pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="titulo text-4xl md:text-5xl">Stack</h2>
          <Link href="/stack/" className="font-medium text-destaque underline underline-offset-4 hover:text-tinta">O que eu faço com cada uma</Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((c) => (
            <div key={c}>
              <h3 className="font-semibold">{c}</h3>
              <ul className="mt-4 space-y-3">
                {stack.filter((t) => t.categoria === c).map((t) => (
                  <li key={t.slug}>
                    <Link href={`/stack/${t.slug}/`} className="flex items-center gap-3 hover:text-destaque">
                      <IconeTec tec={t} tamanho={34} />
                      {t.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contribuições */}
      <section className="pt-24">
        <h2 className="titulo text-4xl md:text-5xl">Contribuições</h2>
        <p className="mt-4 max-w-2xl text-suave">
          Estágio e projetos pessoais juntos. Cada quadrado é um dia, e quanto mais claro, mais contribuições.
        </p>
        <div className="mt-8">
          <ContribuicoesAoVivo />
        </div>
        <Link href="/contribuicoes/" className="mt-5 inline-block font-medium text-destaque underline underline-offset-4 hover:text-tinta">
          Ver por projeto e por mês
        </Link>
      </section>
    </div>
  );
}
