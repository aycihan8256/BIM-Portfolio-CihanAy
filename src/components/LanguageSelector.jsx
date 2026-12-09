import { useLanguage } from "../i18n/useLanguage";

export default function LanguageSelector({ className = "" }) {
  const { lang, setLang, supportedLanguages, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full border border-black/15 px-2 py-1 dark:border-white/20 ${className}`}
    >
      {supportedLanguages.map((code, index) => {
        const active = lang === code;

        return (
          <div key={code} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="px-1 text-[9px] text-black/25 dark:text-white/25"
              >
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={active}
              className={`px-1.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "text-[#4d9ab8] dark:text-[#5ba8c5]"
                  : "text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white"
              }`}
            >
              {code.toUpperCase()}
            </button>
          </div>
        );
      })}
    </div>
  );
}
