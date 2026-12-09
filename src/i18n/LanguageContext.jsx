import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./useLanguage";
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  translations,
} from "./translations";

const STORAGE_KEY = "bim-portfolio-lang";

function getInitialLanguage() {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts.
  }

  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  const setLang = (nextLang) => {
    const resolved = SUPPORTED_LANGUAGES.includes(nextLang)
      ? nextLang
      : DEFAULT_LANGUAGE;
    setLangState(resolved);

    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  };

  const t = useMemo(
    () => translations[lang] || translations[DEFAULT_LANGUAGE],
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    if (t?.meta?.title) {
      document.title = t.meta.title;
    }
  }, [lang, t]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      supportedLanguages: SUPPORTED_LANGUAGES,
    }),
    [lang, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
