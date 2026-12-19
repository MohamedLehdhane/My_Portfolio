"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { en } from "./en";
import { fr } from "./fr";
import type { TranslationShape } from "./types";

export type Language = "en" | "fr";
export type Dictionary = TranslationShape<typeof en>;

const STORAGE_KEY = "portfolio-language";

type LanguageContextValue = {
  language: Language;
  dictionary: Dictionary;
  ready: boolean;
  setLanguage: (language: Language) => void;
  formatDate: (
    date: string | Date,
    options: Intl.DateTimeFormatOptions,
  ) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

type LanguageSnapshot = {
  language: Language;
  ready: boolean;
};

const serverSnapshot: LanguageSnapshot = { language: "en", ready: false };
let currentLanguage: Language = "en";
let currentSnapshot = serverSnapshot;
const listeners = new Set<() => void>();

function getSnapshot() {
  if (!currentSnapshot.ready) {
    try {
      const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
      if (savedLanguage === "en" || savedLanguage === "fr") {
        currentLanguage = savedLanguage;
      }
    } catch (error) {
      console.warn("Could not read the saved language preference.", error);
    }

    currentSnapshot = { language: currentLanguage, ready: true };
  }

  return currentSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", handleStorageChange);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  currentLanguage = event.newValue === "fr" ? "fr" : "en";
  currentSnapshot = { language: currentLanguage, ready: true };
  listeners.forEach(listener => listener());
}

function updateLanguage(language: Language) {
  currentLanguage = language;
  currentSnapshot = { language, ready: true };
  listeners.forEach(listener => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { language, ready } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => serverSnapshot,
  );

  const setLanguage = useCallback((nextLanguage: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch (error) {
      console.warn("Could not save the language preference.", error);
    }
    updateLanguage(nextLanguage);
  }, []);

  const dictionary = language === "fr" ? fr : en;
  const locale = language === "fr" ? "fr-FR" : "en-US";

  const formatDate = useCallback(
    (date: string | Date, options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, options).format(new Date(date)),
    [locale],
  );

  useEffect(() => {
    document.documentElement.lang = language;

    const updateMetadata = () => {
      if (document.title !== dictionary.metadata.title) {
        document.title = dictionary.metadata.title;
      }
      const description = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (description?.content !== dictionary.metadata.description) {
        description?.setAttribute("content", dictionary.metadata.description);
      }
    };

    updateMetadata();

    const observer = new MutationObserver(updateMetadata);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["content"],
    });

    return () => observer.disconnect();
  }, [dictionary, language]);

  const value = useMemo(
    () => ({ language, dictionary, ready, setLanguage, formatDate }),
    [dictionary, formatDate, language, ready, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      <div style={{ visibility: ready ? "visible" : "hidden" }}>{children}</div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
