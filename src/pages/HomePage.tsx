import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { type UserProfile } from '@/types/tax';
import { getSettings, saveUserProfile } from '@/utils/storage';


// Import Icons for Navigation
// Import Icons for Navigation

// Profile Options Data
const PROFILE_OPTIONS = [
  {
    value: 'employee' as UserProfile,
    label: 'Employee',
    description: 'I earn a salary from an employer.',
    icon: 'badge',
  },
  {
    value: 'self-employed' as UserProfile,
    label: 'Self-employed',
    description: 'I am a freelancer or sole trader.',
    icon: 'person_play',
  },
  {
    value: 'small-business' as UserProfile,
    label: 'Small Business',
    description: 'I run a registered SME.',
    icon: 'storefront',
  },
  {
    value: 'corporation' as UserProfile,
    label: 'Corporation',
    description: 'I represent a large company.',
    icon: 'domain',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const settings = getSettings();
    if (settings.profile) setSelectedProfile(settings.profile);
  }, []);

  const handleContinue = () => {
    if (selectedProfile) {
      saveUserProfile(selectedProfile);
      navigate('/state');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased group/design-root selection:bg-primary/30 min-h-screen flex flex-col">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto border-x border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between p-4 pb-2 bg-background-light dark:bg-background-dark sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-white/5 overflow-hidden">
              <img src="/logo.png" alt="Finiva Logo" className="w-6 h-6 object-contain" />
            </div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Finiva</h2>
          </div>
          <button className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 p-2 rounded-full transition-colors">
            <span className="material-symbols-outlined text-[24px]">help</span>
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col px-4 pt-4 pb-8">
          <div className="mb-8 mt-2">
            <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-extrabold leading-[1.15] text-left mb-3">
              Simplified <br />
              <span className="text-primary">Nigerian Taxes</span>
            </h1>
            <p className="text-slate-600 dark:text-muted-foreground text-base font-normal leading-relaxed">
              Let's personalize your experience to give you the most accurate estimates. Which description fits you best?
            </p>
          </div>

          {/* Profile Grid */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            {PROFILE_OPTIONS.map((option) => (
              <div key={option.value} className="relative group cursor-pointer" onClick={() => setSelectedProfile(option.value)}>
                <input
                  type="radio"
                  name="profile"
                  id={`profile-${option.value}`}
                  className="peer sr-only"
                  checked={selectedProfile === option.value}
                  readOnly
                />
                <label
                  htmlFor={`profile-${option.value}`}
                  className={`flex flex-row items-center gap-4 rounded-xl border p-4 transition-all cursor-pointer shadow-sm
                    ${selectedProfile === option.value
                      ? 'border-primary bg-primary/5 dark:bg-primary/10'
                      : 'border-slate-200 dark:border-border bg-white dark:bg-card hover:border-primary/50'
                    }`}
                >
                  <div className={`flex size-12 items-center justify-center rounded-lg shrink-0 transition-colors
                     ${selectedProfile === option.value
                      ? 'bg-primary text-white shadow-sm shadow-primary/30'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 group-hover:text-primary'
                    }`}>
                    <span className="material-symbols-outlined text-[24px]">{option.icon}</span>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight mb-1">{option.label}</h2>
                    <p className="text-slate-600 dark:text-muted-foreground text-sm font-normal leading-normal truncate">
                      {option.description}
                    </p>
                  </div>
                  <div className={`text-primary shrink-0 transition-opacity ${selectedProfile === option.value ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="material-symbols-outlined text-[24px] fill-1">check_circle</span>
                  </div>
                </label>
              </div>
            ))}
          </div>

          <div className="flex-grow"></div>

          {/* Continue Button */}
          <div className="flex flex-col gap-4 mt-auto">
            <button
              onClick={handleContinue}
              disabled={!selectedProfile}
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#006b40] active:scale-[0.98] transition-all shadow-lg shadow-primary/25 ring-offset-2 focus:ring-2 ring-primary ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="truncate">Continue</span>
              <span className="material-symbols-outlined ml-2 text-[20px]">arrow_forward</span>
            </button>
            <a className="text-center text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors py-2" href="#">
              I'm not sure yet, skip for now
            </a>
          </div>
        </main>

        {/* Bottom Navigation */}
        <nav className="sticky bottom-0 z-30 flex w-full items-center justify-between border-t border-slate-200 bg-white px-2 pb-6 pt-4 dark:bg-background-dark dark:border-border">
          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-primary" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-[24px] fill-1">home</span>
            <span className="text-[10px] font-bold">Home</span>
          </button>

          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-slate-400 transition-colors hover:text-primary dark:text-slate-500 dark:hover:text-primary" onClick={() => navigate('/calculator')}>
            <span className="material-symbols-outlined text-[24px]">calculate</span>
            <span className="text-[10px] font-medium">Tax</span>
          </button>

          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-slate-400 transition-colors hover:text-primary dark:text-slate-500 dark:hover:text-primary" onClick={() => navigate('/history')}>
            <span className="material-symbols-outlined text-[24px]">history</span>
            <span className="text-[10px] font-medium">History</span>
          </button>

          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-slate-400 transition-colors hover:text-primary dark:text-slate-500 dark:hover:text-primary" onClick={() => navigate('/reminders')}>
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="text-[10px] font-medium">Reminders</span>
          </button>

          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-slate-400 transition-colors hover:text-primary dark:text-slate-500 dark:hover:text-primary" onClick={() => navigate('/education')}>
            <span className="material-symbols-outlined text-[24px]">school</span>
            <span className="text-[10px] font-medium">Resources</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
