import React from 'react';
import { SupportedLanguage } from '../types';
import { SUPPORTED_LANGUAGES } from '../engine/nlp/multilingual';

interface LanguageSelectorProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
}

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  return (
    <div className="flex flex-row gap-2">
      {SUPPORTED_LANGUAGES.map((langConfig) => (
        <button
          key={langConfig.code}
          onClick={() => onLanguageChange(langConfig.code)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1
            ${currentLanguage === langConfig.code 
              ? 'bg-primary-500 text-white' 
              : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
        >
          <span aria-hidden="true">{langConfig.flag}</span>
          {langConfig.label}
        </button>
      ))}
    </div>
  );
}
