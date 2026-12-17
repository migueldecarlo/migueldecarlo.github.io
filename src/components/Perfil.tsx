import type { ReactNode } from "react";
import { perfil } from "@/data/perfil";
import { IcoDownload, IcoEmail, IcoEmpresa, IcoLink, IcoLocal } from "./Icones";

/** Coluna da esquerda com foto, nome e contatos, como numa página de perfil. */
function BarraLateral() {
  const itens: { icone: ReactNode; conteudo: ReactNode }[] = [
    { icone: <IcoEmpresa />, conteudo: perfil.empresa },
    { icone: <IcoLocal />, conteudo: perfil.cidade },
    { icone: <IcoEmail />, conteudo: <a className="hover:text-link hover:underline" href={`mailto:${perfil.email}`}>{perfil.email}</a> },
    { icone: <IcoLink />, conteudo: <a className="hover:text-link hover:underline" href={perfil.linkedin}>linkedin.com/in/{perfil.usuario}</a> },
    { icone: <IcoLink />, conteudo: <a className="hover:text-link hover:underline" href={perfil.github}>github.com/{perfil.usuario}</a> },
  ];
  return (
    <aside className="md:-mt-8">
      <div className="flex items-center gap-4 md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={perfil.avatar}
          alt={`Foto de ${perfil.nome}`}
          width={296}
          height={296}
          className="relative z-10 h-20 w-20 rounded-full border border-borda md:h-auto md:w-full"
        />
        <div className="md:mt-4">
          <h1 className="text-2xl leading-tight font-semibold">{perfil.nome}</h1>
          <p className="text-xl font-light text-suave">{perfil.usuario}</p>
        </div>
      </div>
      <p className="mt-4 text-base">{perfil.bio}</p>
      <a
        href={perfil.curriculo}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-borda bg-superficie-2 py-1.5 font-medium hover:bg-[#262c36]"
      >
        <IcoDownload className="text-suave" /> Baixar currículo
      </a>
      <ul className="mt-4 space-y-1.5">
        {itens.map((i, n) => (
          <li key={n} className="flex items-center gap-2">
            <span className="text-suave">{i.icone}</span>
            <span className="truncate">{i.conteudo}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Molde das páginas do perfil: barra lateral + conteúdo. */
export function PaginaPerfil({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-[1280px] gap-6 px-4 pt-6 md:grid-cols-[256px_1fr] md:px-6 lg:grid-cols-[296px_1fr] lg:gap-8 lg:px-8">
      <BarraLateral />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
