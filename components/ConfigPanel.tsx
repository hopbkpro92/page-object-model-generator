
import React from 'react';
import { GenerationOptions } from '../types';
import { LanguageSelector } from './LanguageSelector';
import { Checkbox } from './ui/Checkbox';
import { SparklesIcon } from './Icons';

interface ConfigPanelProps {
    url: string;
    setUrl: (url: string) => void;
    options: Omit<GenerationOptions, 'url'>;
    setOptions: (options: Omit<GenerationOptions, 'url'>) => void;
    isLoading: boolean;
    onGenerate: () => void;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({
    url,
    setUrl,
    options,
    setOptions,
    isLoading,
    onGenerate,
}) => {
    return (
        <div className="bg-white dark:bg-slate-800/50 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 h-full flex flex-col">
            <div className="space-y-6 flex-grow">
                <div>
                    <label
                        htmlFor="url"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    >
            Enter URL
                    </label>
                    <input
                        type="url"
                        id="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <p className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Language
                    </p>
                    <LanguageSelector
                        selectedLanguage={options.language}
                        onSelectLanguage={(lang) => setOptions({ ...options, language: lang })}
                        disabled={isLoading}
                    />
                    
                </div>

                <div className="space-y-4">
                    <Checkbox
                        id="include-actions"
                        label="Include Page Actions/Methods"
                        description="Generate methods like enterUsername(), clickLogin()"
                        checked={options.includeActions}
                        onChange={(checked) => setOptions({ ...options, includeActions: checked })}
                        disabled={isLoading}
                    />
                    <Checkbox
                        id="include-dynamic-locators"
                        label="Include Dynamic/Parameterized Locators"
                        description="Generate methods like getRowByText(String text)"
                        checked={options.includeDynamicLocators}
                        onChange={(checked) => setOptions({ ...options, includeDynamicLocators: checked })}
                        disabled={isLoading}
                    />
                </div>

                <div>
                    <label
                        htmlFor="ignore-sections"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                    >
            Ignore Sections (CSS Selectors)
                    </label>
                    <textarea
                        id="ignore-sections"
                        rows={3}
                        value={options.ignoreSections}
                        onChange={(e) => setOptions({ ...options, ignoreSections: e.target.value })}
                        placeholder="e.g., #main-header, .footer, nav"
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                        disabled={isLoading}
                    />
                </div>
            </div>
            <div className="mt-8">
                <button
                    onClick={onGenerate}
                    disabled={isLoading || !url}
                    className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                >
                    {isLoading ? (
                        'Generating...'
                    ) : (
                        <>
                            <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />
                            Generate POM
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ConfigPanel;
