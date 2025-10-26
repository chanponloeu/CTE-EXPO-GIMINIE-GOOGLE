
import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'kh' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center justify-center w-20 h-9 rounded-full bg-neutral-200 p-1 transition-colors duration-300 ease-in-out"
    >
      <span className={`flex-1 text-center text-sm font-semibold rounded-full p-1 transition-all duration-300 ${lang === 'en' ? 'bg-white text-primary shadow' : 'text-neutral-600'}`}>
        EN
      </span>
      <span className={`flex-1 text-center text-sm font-semibold rounded-full p-1 transition-all duration-300 ${lang === 'kh' ? 'bg-white text-primary shadow' : 'text-neutral-600'}`}>
        KH
      </span>
    </button>
  );
};

export default LanguageSwitcher;
