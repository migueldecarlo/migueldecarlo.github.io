import Link from "next/link";
import type { ReactNode } from "react";

export function Secao({
  rotulo,
  titulo,
  link,
  children,
  id,
}: {
  rotulo: string;
  titulo: string;
  link?: { href: string; texto: string };
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-14">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-acento">{rotulo}</p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-[28px]">{titulo}</h2>
        </div>
        {link && (
          <Link href={link.href} className="shrink-0 font-mono text-[13px] text-suave hover:text-acento">
            {link.texto} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
