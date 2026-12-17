import Link from "next/link";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { stack } from "@/data/stack";
import { Abas } from "./Abas";
import { IcoDownload } from "./Icones";

export function Cabecalho() {
  return (
    <header className="border-b border-borda bg-topo">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-borda font-mono text-xs text-texto">~/</span>
          {perfil.usuario}
        </Link>
        <a
          href={perfil.curriculo}
          className="flex items-center gap-2 rounded-md border border-borda bg-superficie-2 px-3 py-1.5 text-sm font-medium hover:bg-[#262c36]"
        >
          <IcoDownload className="text-suave" /> Currículo
        </a>
      </div>
      <div className="mx-auto max-w-[1280px] px-4 pb-2 md:px-6 lg:px-8">
        <Abas projetos={projetos.length} tecnologias={stack.length} />
      </div>
    </header>
  );
}
