
import React from 'react';

interface CheckboxProps {
    id: string;
    label: string;
    description: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ id, label, description, checked, onChange, disabled }) => {
    return (
        <div className="relative flex items-start">
            <div className="flex h-6 items-center">
                <input
                    id={id}
                    aria-describedby={`${id}-description`}
                    name={id}
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    disabled={disabled}
                    className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-primary-600 focus:ring-primary-600 bg-transparent dark:bg-slate-900 disabled:opacity-50"
                />
            </div>
            <div className="ml-3 text-sm leading-6">
                <label htmlFor={id} className="font-medium text-slate-900 dark:text-slate-100">
                    {label}
                </label>
                <p id={`${id}-description`} className="text-slate-500 dark:text-slate-400">
                    {description}
                </p>
            </div>
        </div>
    );
};
