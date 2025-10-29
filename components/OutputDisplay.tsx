import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { ClipboardIcon, CheckIcon, CodeIcon, WarningIcon, TrashIcon } from './Icons';
import { Spinner } from './ui/Spinner';

interface OutputDisplayProps {
    code: string;
    isLoading: boolean;
    error: string | null;
    language: Language;
    onClear: () => void;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ code, isLoading, error, language, onClear }) => {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (isCopied) {
            const timer = setTimeout(() => setIsCopied(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [isCopied]);

    const handleCopy = () => {
        if (code) {
            navigator.clipboard.writeText(code);
            setIsCopied(true);
        }
    };

    const languageClass = language === Language.TypeScript ? 'language-typescript' : 'language-java';

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center text-center h-full">
                    <Spinner />
                    <p className="mt-4 text-lg font-medium text-slate-600 dark:text-slate-400">
            Analyzing URL and generating code...
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
            This might take a moment.
                    </p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="relative flex flex-col items-center justify-center text-center h-full p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <button
                        onClick={onClear}
                        className="absolute top-2 right-2 p-1.5 bg-red-100/50 hover:bg-red-200/70 rounded-md text-red-600 hover:text-red-800 dark:bg-red-900/30 dark:hover:bg-red-900/60 dark:text-red-400 dark:hover:text-red-200 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label="Clear error"
                    >
                        <TrashIcon className="w-5 h-5" />
                    </button>
                    <WarningIcon className="w-12 h-12 text-red-500 dark:text-red-400"/>
                    <p className="mt-4 text-lg font-semibold text-red-700 dark:text-red-300">
                        An Error Occurred
                    </p>
                    <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                        {error}
                    </p>
                </div>
            );
        }

        if (!code) {
            return (
                <div className="flex flex-col items-center justify-center text-center h-full">
                    <CodeIcon className="w-12 h-12 text-slate-400 dark:text-slate-500" />
                    <p className="mt-4 text-lg font-medium text-slate-600 dark:text-slate-400">
            Your generated code will appear here.
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
        Fill in the details and click &quot;Generate POM&quot;.
                    </p>
                </div>
            );
        }

        return (
            <div className="relative h-full">
                <div className="absolute top-3 right-3 flex items-center space-x-2">
                    <button
                        onClick={handleCopy}
                        className="p-2 bg-slate-700/50 hover:bg-slate-600/70 rounded-md text-slate-300 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="Copy code"
                    >
                        {isCopied ? (
                            <CheckIcon className="w-5 h-5 text-green-400" />
                        ) : (
                            <ClipboardIcon className="w-5 h-5" />
                        )}
                    </button>
                    <button
                        onClick={onClear}
                        className="p-2 bg-slate-700/50 hover:bg-slate-600/70 rounded-md text-slate-300 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="Clear code"
                    >
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
                <pre className="h-full w-full overflow-auto rounded-md p-4 bg-slate-900 text-sm !m-0">
                    <code className={languageClass}>{code}</code>
                </pre>
            </div>
        );
    };

    return (
        <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 min-h-[calc(100vh-14rem)] lg:h-full flex flex-col">
            <div className="flex-grow p-1">
                {renderContent()}
            </div>
        </div>
    );
};

export default OutputDisplay;
