"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Idioma = "pt" | "en";

type ContextoIdioma = {
  idioma: Idioma;
  setIdioma: (novo: Idioma) => void;
};

const CHAVE = "portfolio-idioma";
const ouvintes = new Set<() => void>();
let cacheCliente: Idioma | null = null;

function lerIdiomaCliente(): Idioma {
  if (cacheCliente) return cacheCliente;
  try {
    const daUrl = new URLSearchParams(window.location.search).get("lang");
    if (daUrl === "en" || daUrl === "pt") {
      cacheCliente = daUrl;
      window.localStorage.setItem(CHAVE, daUrl);
      return daUrl;
    }
    const salvo = window.localStorage.getItem(CHAVE);
    if (salvo === "en" || salvo === "pt") {
      cacheCliente = salvo;
      return salvo;
    }
  } catch {
    // localStorage indisponível
  }
  cacheCliente = "pt";
  return "pt";
}

function assinar(callback: () => void) {
  ouvintes.add(callback);
  const aoMudarStorage = (e: StorageEvent) => {
    if (e.key === CHAVE && (e.newValue === "en" || e.newValue === "pt")) {
      cacheCliente = e.newValue;
      callback();
    }
  };
  window.addEventListener("storage", aoMudarStorage);
  return () => {
    ouvintes.delete(callback);
    window.removeEventListener("storage", aoMudarStorage);
  };
}

function alterarIdioma(novo: Idioma) {
  cacheCliente = novo;
  try {
    window.localStorage.setItem(CHAVE, novo);
  } catch {
    // ignora erro de armazenamento
  }
  for (const fn of ouvintes) fn();
}

const IdiomaContext = createContext<ContextoIdioma>({
  idioma: "pt",
  setIdioma: alterarIdioma,
});

export function IdiomaProvider({ children }: { children: React.ReactNode }) {
  const idioma = useSyncExternalStore<Idioma>(assinar, lerIdiomaCliente, () => "pt");

  useEffect(() => {
    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
  }, [idioma]);

  return <IdiomaContext.Provider value={{ idioma, setIdioma: alterarIdioma }}>{children}</IdiomaContext.Provider>;
}

export const useIdioma = () => useContext(IdiomaContext);
