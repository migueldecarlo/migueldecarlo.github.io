import Link from "next/link";
import { Caixa } from "@/components/Caixa";
import { Calendario } from "@/components/Calendario";
import { CartaoRepo } from "@/components/CartaoRepo";
import { IconeTec } from "@/components/IconeTec";
import { PaginaPerfil } from "@/components/Perfil";
import { experiencia, perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { categorias, stack } from "@/data/stack";
import { contribuicoes } from "@/lib/contribuicoes";

export default function Inicio() {
  const { totais, geradoEm, dias } = contribuicoes;
  return (
    <PaginaPerfil>
      <Caixa
        titulo={<><span className="font-normal text-suave">{perfil.usuario} /</span> README.md</>}
        className="mt-0"
      >
        <div className="markdown">
          <h2>Olá, eu sou o Miguel 👋</h2>
          <p>
            <strong>{perfil.cargo}</strong> · {perfil.momento} · {perfil.cidade}
          </p>
          <p>{perfil.resumo}</p>

          <h3>O que eu faço no estágio</h3>
          <p className="text-suave">
            {experiencia.cargo} · {experiencia.empresa} · {experiencia.periodo}
          </p>
          <ul>
            {experiencia.entregas.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p>
            Veja mais na página do <Link href="/projetos/moveon/">MoveOn</Link>.
          </p>

          <h3>Stack</h3>
          <p className="text-suave">Clique num ícone para ver o que a tecnologia é, como eu uso e em quais projetos.</p>
          <div className="space-y-3">
            {categorias.map((c) => (
              <div key={c} className="flex flex-wrap items-center gap-2">
                <span className="w-32 shrink-0 text-xs font-semibold tracking-wide text-suave uppercase">{c}</span>
                {stack.filter((t) => t.categoria === c).map((t) => (
                  <Link key={t.slug} href={`/stack/${t.slug}/`} title={t.nome} className="transition hover:-translate-y-0.5">
                    <IconeTec tec={t} tamanho={44} />
                    <span className="sr-only">{t.nome}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Caixa>

      <h2 className="mt-6 mb-2 text-base">Projetos fixados</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projetos.map((p) => <CartaoRepo key={p.slug} p={p} />)}
      </div>

      <h2 className="mt-6 mb-2 text-base">
        {totais.commits} commits desde jun. 2026
        <span className="ml-2 text-sm font-normal text-suave">estágio + projetos pessoais</span>
      </h2>
      <div className="rounded-md border border-borda p-4">
        <Calendario dias={dias} de="2026-06-01" ate={geradoEm} />
        <p className="mt-3 text-xs text-suave">
          <Link href="/contribuicoes/" className="text-link hover:underline">Ver as contribuições por projeto e por mês</Link>
        </p>
      </div>
    </PaginaPerfil>
  );
}
