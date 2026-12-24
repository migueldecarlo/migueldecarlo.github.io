"use client";

import Link from "next/link";
import { ContribuicoesAoVivo } from "@/components/ContribuicoesAoVivo";
import { EntregasEstagio } from "@/components/EntregasEstagio";
import { IconeTec } from "@/components/IconeTec";
import { useIdioma } from "@/components/Idioma";
import { LinhaProjeto } from "@/components/LinhaProjeto";
import { Resposta } from "@/components/Resposta";
import { categoriasEn, experienciaEn, perfilEn, projetosEn, rotasApiEn } from "@/data/en";
import { experiencia, perfil, rotasApi } from "@/data/perfil";
import { projeto, projetos } from "@/data/projetos";
import { categorias, stack } from "@/data/stack";

export default function Inicio() {
  const { idioma } = useIdioma();
  const en = idioma === "en";
  const areasDe = (slug: string) => (en ? projetosEn[slug]?.areas : undefined) ?? projeto(slug)?.areas ?? [];
  // As 5 áreas principais do MoveOn e a biometria do SnackPay. As páginas dos projetos têm a lista completa.
  const entregas = [...areasDe("moveon").slice(0, 5), ...areasDe("snackpay").slice(0, 1)];
  const exp = en ? experienciaEn : experiencia;

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      {/* Topo: quem eu sou + a "API" que responde sobre mim */}
      <section className="grid items-center gap-12 pt-10 pb-20 md:pt-16 lg:grid-cols-[1fr_500px] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <a href={perfil.github} className="shrink-0 rounded-full ring-4 ring-destaque-fundo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={perfil.avatar} alt={en ? `Photo of ${perfil.nome}` : `Foto de ${perfil.nome}`} width={56} height={56} className="h-14 w-14 rounded-full" />
            </a>
            <p className="text-suave">
              {en ? `Hi, I’m Miguel. Based in ${perfilEn.cidade}.` : `Olá, eu sou o Miguel. Moro em ${perfil.cidade}.`}
            </p>
          </div>
          <h1 className="titulo mt-7 text-[clamp(3rem,7vw,5.6rem)]">
            {en ? (
              <>
                .NET back&#8209;end developer
              </>
            ) : (
              <>
                Desenvolvedor back&#8209;end .NET
              </>
            )}
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-relaxed text-suave">{en ? perfilEn.resumo : perfil.resumo}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projetos/" className="rounded-full bg-botao px-6 py-3 font-medium text-white hover:bg-destaque hover:text-papel">
              {en ? "View projects" : "Ver projetos"}
            </Link>
            <a href={perfil.linkedin} className="rounded-full border border-linha bg-cartao px-6 py-3 font-medium hover:border-tinta">LinkedIn</a>
            <a href={perfil.github} className="rounded-full border border-linha bg-cartao px-6 py-3 font-medium hover:border-tinta">GitHub</a>
          </div>
        </div>
        <Resposta rotas={en ? rotasApiEn : rotasApi} />
      </section>

      {/* O estágio: como eu fiz as entregas principais */}
      {entregas.length > 0 && (
        <section className="rounded-[28px] bg-cartao px-6 py-12 md:px-12 lg:-mx-6 lg:pt-14 lg:pb-8 xl:-mx-14">
          <div className="grid gap-10 lg:grid-cols-[290px_1fr] lg:gap-14">
            <div>
              <h2 className="titulo text-4xl md:text-5xl">{en ? "What I do in my internship" : "O que eu faço no estágio"}</h2>
              <p className="mt-5 text-suave">
                {en
                  ? `${exp.cargo} at ${exp.empresa}, through ${exp.programa}, ${exp.periodo}.`
                  : `${exp.cargo} no ${exp.empresa}, pela ${exp.programa}, de ${exp.periodo}.`}
              </p>
              <p className="mt-4">
                {en ? (
                  <>
                    I build the API of <strong>MoveOn</strong>, the company’s people management system, with C#, ASP.NET Core, EF Core, and SQL Server, plus its Next.js screens.
                  </>
                ) : (
                  <>
                    Desenvolvo a API do <strong>MoveOn</strong>, o sistema de gestão de pessoas da empresa, com C#, ASP.NET Core, EF Core e SQL Server, e as telas em Next.js.
                  </>
                )}
              </p>
              <Link href="/projetos/moveon/" className="mt-6 inline-block font-medium text-destaque underline underline-offset-4 hover:text-tinta">
                {en ? "See the MoveOn page" : "Ver a página do MoveOn"}
              </Link>
            </div>
            <EntregasEstagio
              areas={entregas}
              rotulo={en ? "What I built in my internship" : "O que eu fiz no estágio"}
              dica={en ? "Scroll for more" : "Role para ver mais"}
            />
          </div>
        </section>
      )}

      {/* Projetos */}
      <section className="pt-24">
        <h2 className="titulo text-4xl md:text-5xl">{en ? "Projects" : "Projetos"}</h2>
        <ul className="mt-8">
          {projetos.map((p) => <LinhaProjeto key={p.slug} p={p} />)}
        </ul>
      </section>

      {/* Stack */}
      <section className="pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="titulo text-4xl md:text-5xl">Stack</h2>
          <Link href="/stack/" className="font-medium text-destaque underline underline-offset-4 hover:text-tinta">
            {en ? "How I use each one" : "O que eu faço com cada uma"}
          </Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((c) => (
            <div key={c}>
              <h3 className="font-semibold">{en ? categoriasEn[c] : c}</h3>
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
        <h2 className="titulo text-4xl md:text-5xl">{en ? "Contributions" : "Contribuições"}</h2>
        <p className="mt-4 max-w-2xl text-suave">
          {en
            ? "Internship and personal projects combined. Each square is a day — the brighter it is, the more contributions."
            : "Estágio e projetos pessoais juntos. Cada quadrado é um dia, e quanto mais claro, mais contribuições."}
        </p>
        <div className="mt-8">
          <ContribuicoesAoVivo />
        </div>
        <Link href="/contribuicoes/" className="mt-5 inline-block font-medium text-destaque underline underline-offset-4 hover:text-tinta">
          {en ? "See by project and by month" : "Ver por projeto e por mês"}
        </Link>
      </section>
    </div>
  );
}
