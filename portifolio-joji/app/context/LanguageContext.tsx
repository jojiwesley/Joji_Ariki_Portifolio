"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  LOCALES,
  translations,
  type Locale,
  type Translations,
} from "../i18n/translations";

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = "portfolio-locale";
const DEFAULT_LOCALE: Locale = "pt";

let currentLocale: Locale | null = null;
const listeners = new Set<() => void>();

function isValidLocale(value: string | null): value is Locale {
  return value === "pt" || value === "en" || value === "es";
}

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  const navLang = window.navigator.language.toLowerCase();
  if (navLang.startsWith("es")) return "es";
  if (navLang.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  if (currentLocale === null) {
    currentLocale = detectInitialLocale();
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

function updateLocale(next: Locale) {
  if (currentLocale === next) return;
  currentLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
  listeners.forEach((listener) => listener());
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: updateLocale,
  t: translations[DEFAULT_LOCALE],
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const meta = LOCALES.find((item) => item.code === locale);
    document.documentElement.lang = meta?.htmlLang ?? "pt-BR";
    document.title = translations[locale].meta.title;
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale: updateLocale,
        t: translations[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
