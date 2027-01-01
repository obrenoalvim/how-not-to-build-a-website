"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Locale = "en" | "pt";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
}>({ locale: "en", setLocale: () => {} });

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function readLocale(): Locale {
  return window.localStorage.getItem("locale") === "pt" ? "pt" : "en";
}

function setLocale(l: Locale) {
  window.localStorage.setItem("locale", l);
  listeners.forEach((notify) => notify());
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => "en" as Locale);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
