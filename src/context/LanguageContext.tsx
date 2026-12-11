import React, {createContext, useContext, useEffect, useState} from 'react';

export type Language = 'ar' | 'fr';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (ar: string, fr: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'icosium_lang';

function getInitialLanguage(): Language {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'ar';
}

export function LanguageProvider({children}: {children: React.ReactNode}) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, next);
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, [lang]);

  const t = (ar: string, fr: string) => (lang === 'ar' ? ar : fr);

  return (
    <LanguageContext.Provider value={{lang, setLang, t, isRtl: lang === 'ar'}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
