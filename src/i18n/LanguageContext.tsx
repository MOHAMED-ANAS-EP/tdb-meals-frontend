import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  type Language,
  type Translations,
} from './translations';

export const LANGUAGE_STORAGE_KEY = 'tdb_meals_lang';

const VALID_LANGUAGES = new Set<string>(LANGUAGE_OPTIONS.map((opt) => opt.code));

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && VALID_LANGUAGES.has(stored)) {
      return stored as Language;
    }
  } catch (err) {
    console.warn('Could not read saved language preference:', err);
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(loadInitialLanguage);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch (err) {
      console.warn('Could not persist language preference:', err);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback keeps standalone component tests working without extra boilerplate
    return {
      language: 'en',
      setLanguage: () => undefined,
      t: TRANSLATIONS.en,
    };
  }
  return context;
}
