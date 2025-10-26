
import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { TEXTS } from '../constants';

type Language = 'en' | 'kh';
type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  content: typeof TEXTS.en;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');

  const content = useMemo(() => TEXTS[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, content }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
