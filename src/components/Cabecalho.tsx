import Link from "next/link";
import { perfil } from "@/data/perfil";

const links = [
  { href: "/projetos", rotulo: "projetos" },
  { href: "/stack", rotulo: "stack" },
  { href: "/contribuicoes", rotulo: "contribuições" },
];

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-40 border-b border-borda/70 bg-fundo/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5" aria-label="Principal">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-acento">~/</span>miguel
        </Link>
        <ul className="flex items-center gap-1 font-mono text-[13px] sm:gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded px-2 py-1.5 text-suave transition hover:bg-superficie-2 hover:text-texto">
                {l.rotulo}
              </Link>
            </li>
          ))}
          <li className="hidden sm:block">
            <a
              href={perfil.curriculo}
              className="ml-1 rounded border border-borda px-2.5 py-1.5 text-texto transition hover:border-acento hover:text-acento"
            >
              currículo ↓
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
