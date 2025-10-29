import React, { useState, useCallback, useEffect } from 'react';
import { Language, GenerationOptions } from './types';
import { generatePom } from './services/geminiService';
import ConfigPanel from './components/ConfigPanel';
import OutputDisplay from './components/OutputDisplay';
import { GithubIcon, SparklesIcon } from './components/Icons';

// FIX: Removed React.FC type annotation to allow for better type inference by TypeScript, resolving a cascade of scope-related errors.
const App = () => {
    const [options, setOptions] = useState<Omit<GenerationOptions, 'url'>>(() => {
        const defaultOptions = {
            language: Language.TypeScript,
            includeActions: true,
            includeDynamicLocators: false,
            ignoreSections: '',
        };
        try {
            const savedStateJSON = localStorage.getItem('pomGeneratorState');
            if (savedStateJSON) {
                const savedOptions = JSON.parse(savedStateJSON).options;
                // merge with defaults to ensure all keys are present if the saved format changes
                return { ...defaultOptions, ...savedOptions };
            }
        } catch (e) {
            console.error('Could not load options from localStorage', e);
        }
        return defaultOptions;
    });

    const [url, setUrl] = useState<string>(() => {
        try {
            const savedStateJSON = localStorage.getItem('pomGeneratorState');
            if (savedStateJSON) {
                return JSON.parse(savedStateJSON).url || '';
            }
        } catch (e) {
            console.error('Could not load URL from localStorage', e);
        }
        return '';
    });
  
    const [generatedCode, setGeneratedCode] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Save state to localStorage whenever url or options change
    useEffect(() => {
        try {
            const stateToSave = JSON.stringify({ url, options });
            localStorage.setItem('pomGeneratorState', stateToSave);
        } catch (e) {
            console.error('Could not save state to localStorage', e);
        }
    }, [url, options]);


    const handleGenerate = useCallback(async () => {
        if (!url) {
            setError('Please enter a URL to generate the Page Object Model.');
            return;
        }
        setError(null);
        setIsLoading(true);
        setGeneratedCode('');

        try {
            const fullOptions: GenerationOptions = { url, ...options };
            const code = await generatePom(fullOptions);
            setGeneratedCode(code);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'An unknown error occurred. Please check the console.'
            );
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [url, options]);

    const handleClear = useCallback(() => {
        setGeneratedCode('');
        setError(null);
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
            <header className="bg-white/75 dark:bg-slate-900/75 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <SparklesIcon className="w-8 h-8 text-primary-500" />
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Smart POM Generator
                        </h1>
                    </div>
                    <a
                        href="https://github.com/google/generative-ai-docs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
                        aria-label="GitHub Repository"
                    >
                        <GithubIcon className="w-6 h-6" />
                    </a>
                </div>
            </header>

            <main className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
                    <div className="lg:pr-4">
                        <ConfigPanel
                            url={url}
                            setUrl={setUrl}
                            options={options}
                            setOptions={setOptions}
                            isLoading={isLoading}
                            onGenerate={handleGenerate}
                        />
                    </div>
                    <div className="mt-8 lg:mt-0 lg:pl-4">
                        <OutputDisplay
                            code={generatedCode}
                            isLoading={isLoading}
                            error={error}
                            language={options.language}
                            onClear={handleClear}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
