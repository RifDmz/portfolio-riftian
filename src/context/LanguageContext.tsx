import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'id';
    const saved = window.localStorage.getItem('portfolio_lang');
    return saved === 'en' ? 'en' : 'id';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggleLang = () => setLangState((prev) => (prev === 'id' ? 'en' : 'id'));
  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
};
