import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { NIGERIAN_STATES, type NigerianState } from '@/types/tax';
import { saveUserState, getSettings } from '@/utils/storage';
import { ThemedIcon } from '@/components/common/ThemedIcon';

import ReminderIconLight from '@/assets/icons/unblurimageai_Reminder_White-removebg-preview.png';
import ReminderIconDark from '@/assets/icons/unblurimageai_Reminder_dark-removebg-preview.png';
import CalculateIconLight from '@/assets/icons/Calculate_White-removebg-preview.png';
import CalculateIconDark from '@/assets/icons/unblurimageai_Calculate_dark-removebg-preview.png';

const POPULAR_STATES: NigerianState[] = ['Lagos', 'FCT', 'Rivers'];

export default function StatePage() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedState, setSelectedState] = useState<NigerianState | null>(() => {
        const settings = getSettings();
        return settings.state || null;
    });

    const filteredStates = useMemo(() => {
        return NIGERIAN_STATES.filter(state =>
            !POPULAR_STATES.includes(state) &&
            state.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleConfirm = () => {
        if (selectedState) {
            saveUserState(selectedState);
            navigate('/calculator');
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased overflow-x-hidden min-h-screen flex flex-col">
            <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
                {/* Header */}
                <header className="sticky top-0 z-20 flex items-center justify-between p-4 bg-background-light dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                    <button
                        onClick={() => navigate('/')}
                        className="flex size-10 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-card transition-colors"
                    >
                        <span className="material-symbols-outlined text-slate-900 dark:text-white text-[24px]">arrow_back</span>
                    </button>
                    <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Select Your State</h2>
                </header>

                <main className="flex-1 flex flex-col p-4 pb-44">
                    <div className="mb-6">
                        <h1 className="text-2xl md:text-[28px] font-bold leading-tight mb-2">Where are you located?</h1>
                        <p className="text-slate-500 dark:text-gray-400 text-base font-normal leading-normal">
                            Select your state of residence or business operation to calculate accurate taxes.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="mb-6 sticky top-[72px] z-10 bg-background-light dark:bg-background-dark py-1">
                        <label className="relative flex items-center w-full h-12 rounded-xl bg-white dark:bg-card border border-gray-200 dark:border-gray-700 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden shadow-sm">
                            <div className="flex items-center justify-center pl-4 pr-2 text-gray-400">
                                <span className="material-symbols-outlined text-[24px]">search</span>
                            </div>
                            <input
                                className="w-full h-full bg-transparent border-none text-base text-slate-900 dark:text-white placeholder:text-gray-400 focus:ring-0 focus:outline-none"
                                placeholder="Search for a state..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </label>
                    </div>

                    {/* Use Location Button */}
                    <button className="flex items-center gap-4 w-full p-4 mb-8 bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 active:bg-primary/30 rounded-xl transition-all border border-transparent hover:border-primary/30 group">
                        <div className="flex items-center justify-center size-10 rounded-full bg-primary text-white shrink-0 shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined text-[20px]">my_location</span>
                        </div>
                        <div className="flex flex-col items-start flex-1">
                            <span className="text-primary font-semibold text-base">Use my current location</span>
                            <span className="text-primary/70 text-sm">Detects automatically</span>
                        </div>
                        <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform text-[20px]">arrow_forward_ios</span>
                    </button>

                    {/* Popular States */}
                    <div className="mb-6">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 px-1">Popular Locations</h3>
                        <div className="flex flex-col gap-2">
                            {POPULAR_STATES.map(state => (
                                <label key={state} className={`relative flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${selectedState === state
                                    ? 'bg-white dark:bg-card border-2 border-primary shadow-md'
                                    : 'bg-white dark:bg-card border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                    }`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`size-6 rounded-full flex items-center justify-center ${selectedState === state ? 'bg-primary text-white' : 'border-2 border-gray-300 dark:border-gray-500'
                                            }`}>
                                            {selectedState === state && <span className="material-symbols-outlined text-[16px]">check</span>}
                                        </div>
                                        <span className="text-base font-semibold text-slate-900 dark:text-white">{state}</span>
                                    </div>
                                    <input
                                        type="radio"
                                        name="state"
                                        className="hidden"
                                        value={state}
                                        checked={selectedState === state}
                                        onChange={() => setSelectedState(state)}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* All States */}
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 px-1">All States</h3>
                        <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-card rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
                            {filteredStates.map(state => (
                                <label key={state} className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <span className="text-base font-normal text-slate-900 dark:text-gray-200">{state}</span>
                                    <div className={`size-5 rounded-full border ${selectedState === state ? 'bg-primary border-primary' : 'border-gray-300 dark:border-gray-500'}`}></div>
                                    <input
                                        type="radio"
                                        name="state"
                                        className="hidden"
                                        value={state}
                                        checked={selectedState === state}
                                        onChange={() => setSelectedState(state)}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mt-6 text-sm text-gray-500 pb-8">
                        Is your state missing? <a className="text-primary hover:underline" href="#">Contact support</a>
                    </div>
                </main>

                {/* Bottom Actions */}
                <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 pb-safe">
                    <div className="px-4 pt-3 pb-2 border-b border-gray-200/50 dark:border-gray-700/50">
                        <button
                            onClick={handleConfirm}
                            disabled={!selectedState}
                            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-[#006e42] text-white font-bold text-lg h-12 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                            Confirm Selection
                        </button>
                    </div>

                    <nav className="flex items-center justify-around px-2 py-2">
                        <button className="flex flex-col items-center gap-1 p-2 w-16 text-gray-400 dark:text-gray-500 hover:text-slate-900 dark:hover:text-gray-300 transition-colors" onClick={() => navigate('/')}>
                            <span className="material-symbols-outlined text-[24px]">home</span>
                            <span className="text-[10px] font-semibold">Home</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 w-16 text-primary transition-colors" onClick={() => navigate('/calculator')}>
                            <div className="w-[24px] h-[24px]">
                                { /* Needs Calculate Icon. Using Material Symbol fallback or Image if available. code.html uses material symbol 'calculate' */}
                                <ThemedIcon lightSrc={CalculateIconLight} darkSrc={CalculateIconDark} alt="Tax" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-[10px] font-medium">Tax</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 w-16 text-gray-400 dark:text-gray-500 hover:text-slate-900 dark:hover:text-gray-300 transition-colors relative" onClick={() => navigate('/reminders')}>
                            <div className="w-[24px] h-[24px] relative">
                                <ThemedIcon lightSrc={ReminderIconLight} darkSrc={ReminderIconDark} alt="Reminders" className="w-full h-full object-contain" />
                                <span className="absolute -top-0.5 -right-0.5 size-2 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
                            </div>
                            <span className="text-[10px] font-medium">Reminders</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 p-2 w-16 text-gray-400 dark:text-gray-500 hover:text-slate-900 dark:hover:text-gray-300 transition-colors" onClick={() => navigate('/settings')}>
                            <span className="material-symbols-outlined text-[24px]">settings</span>
                            <span className="text-[10px] font-medium">Settings</span>
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
}
