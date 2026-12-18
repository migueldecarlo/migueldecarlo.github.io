import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Cabecalho } from "@/components/Cabecalho";
import { IdiomaProvider } from "@/components/Idioma";
import { Rodape } from "@/components/Rodape";
import { perfil } from "@/data/perfil";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: { default: `${perfil.nome}, ${perfil.cargo}`, template: `%s | ${perfil.nome}` },
  description: perfil.resumo,
  metadataBase: new URL("https://migueldecarlogomes.github.io"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: perfil.nome,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${perfil.nome}, ${perfil.cargo}` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <IdiomaProvider>
          <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-destaque focus:px-3 focus:py-2 focus:text-white">
            Pular para o conteúdo
          </a>
          <Cabecalho />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <Rodape />
        </IdiomaProvider>
      </body>
    </html>
  );
}
