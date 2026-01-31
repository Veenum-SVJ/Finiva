import React from 'react';

interface MobileMoneyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    helpText?: string;
}

export const MobileMoneyInput: React.FC<MobileMoneyInputProps> = ({ label, helpText, className, ...props }) => {
    return (
        <div className="relative group">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {label}
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-500 dark:text-slate-400 font-semibold">₦</span>
                </div>
                <input
                    className={`block w-full pl-10 pr-4 py-3.5 bg-white dark:bg-card border border-gray-200 dark:border-gray-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-primary transition-all shadow-sm text-base ${className}`}
                    inputMode="decimal"
                    placeholder="0.00"
                    type="number"
                    {...props}
                />
            </div>
            {helpText && (
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {helpText}
                </p>
            )}
        </div>
    );
};
