
import React from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
    selectedLanguage: Language;
    onSelectLanguage: (language: Language) => void;
    disabled?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
    selectedLanguage,
    onSelectLanguage,
    disabled = false,
}) => {
    const languages = [Language.TypeScript, Language.Java];

    return (
        <div className="flex space-x-2 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
            {languages.map((lang) => (
                <button
                    key={lang}
                    onClick={() => onSelectLanguage(lang)}
                    disabled={disabled}
                    className={`w-full text-center px-4 py-2 rounded-md text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900
            ${selectedLanguage === lang
                    ? 'bg-white dark:bg-primary-600 text-primary-600 dark:text-white shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/50'
                }
            ${disabled ? 'cursor-not-allowed opacity-50' : ''}
            `}
                >
                    {lang}
                </button>
            ))}
        </div>
    );
};
