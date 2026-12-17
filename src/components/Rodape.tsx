import { perfil } from "@/data/perfil";

export function Rodape() {
  return (
    <footer id="contato" className="border-t border-borda/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-apagado">{"// contato"}</p>
          <p className="mt-2 text-lg font-semibold">Vamos conversar?</p>
          <a href={`mailto:${perfil.email}`} className="mt-1 inline-block text-suave underline decoration-borda underline-offset-4 hover:text-acento">
            {perfil.email}
          </a>
        </div>
        <ul className="flex flex-wrap gap-2 font-mono text-[13px]">
          <li><a className="rounded border border-borda px-3 py-1.5 text-suave hover:border-acento hover:text-texto" href={perfil.linkedin}>LinkedIn ↗</a></li>
          <li><a className="rounded border border-borda px-3 py-1.5 text-suave hover:border-acento hover:text-texto" href={perfil.github}>GitHub ↗</a></li>
          <li><a className="rounded border border-borda px-3 py-1.5 text-suave hover:border-acento hover:text-texto" href={perfil.curriculo}>Currículo (PDF) ↓</a></li>
        </ul>
      </div>
      <p className="pb-8 text-center font-mono text-[11px] text-apagado">{perfil.nome} · {perfil.cidade} · feito com Next.js</p>
    </footer>
  );
}
