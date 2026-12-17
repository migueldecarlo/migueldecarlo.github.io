import { perfil } from "@/data/perfil";

export function Rodape() {
  return (
    <footer className="mx-auto mt-10 w-full max-w-[1280px] px-4 pb-10 md:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-borda pt-8 text-xs text-suave">
        <span>© 2026 {perfil.nome} · feito com Next.js e publicado no GitHub Pages</span>
        <ul className="flex gap-6">
          <li><a className="hover:text-link hover:underline" href={perfil.linkedin}>LinkedIn</a></li>
          <li><a className="hover:text-link hover:underline" href={perfil.github}>GitHub</a></li>
          <li><a className="hover:text-link hover:underline" href={`mailto:${perfil.email}`}>E-mail</a></li>
          <li><a className="hover:text-link hover:underline" href={perfil.curriculo}>Currículo</a></li>
        </ul>
      </div>
    </footer>
  );
}
