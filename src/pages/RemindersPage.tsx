import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { FILING_REMINDERS } from '@/utils/legalReferences';
import type { FilingReminder } from '@/types/tax';
import { saveUserProfile } from '@/utils/storage';

type FilterType = 'All' | 'Business' | 'Individual' | 'History';

export default function RemindersPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [reminders, setReminders] = useState<FilingReminder[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, this might fetch from an API or filter properly
    // For now, we use the static list from legalReferences
    const all = [...FILING_REMINDERS];
    // Sort by nearest due date
    all.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
    setReminders(all);
  }, []);

  const filteredReminders = reminders.filter(r => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'History') return false; // Placeholder for past reminders
    // Mapping our simple categories to the filter
    // category can be 'pit', 'vat', 'cit', 'wht'
    if (activeFilter === 'Business') return ['cit', 'vat', 'wht'].includes(r.category);
    if (activeFilter === 'Individual') return ['pit'].includes(r.category);
    return true;
  });

  const nextDeadline = filteredReminders.length > 0 ? filteredReminders[0] : null;
  const otherReminders = filteredReminders.length > 1 ? filteredReminders.slice(1) : [];

  const getMonthAbbr = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('default', { month: 'short' });
  };

  const DayNumber = (dateStr: string) => {
    return new Date(dateStr).getDate();
  };

  const getDaysLeft = (dueDate: string) => {
    const diff = new Date(dueDate).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 3600 * 24));
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due today';
    return `${days} days left`;
  };

  // Navigate to calculator with pre-filled profile based on reminder category
  const handlePrepareFiling = (reminder: FilingReminder) => {
    // Map category to profile type and save it
    const profileMap: Record<string, string> = {
      'pit': 'employee',
      'vat': 'small-business',
      'cit': 'corporation',
      'wht': 'small-business',
    };
    const profile = profileMap[reminder.category] || 'employee';
    saveUserProfile(profile as 'employee' | 'self-employed' | 'small-business' | 'corporation');
    navigate('/calculator');
  };

  // Generate and download .ics calendar file
  const handleAddToCalendar = (reminder: FilingReminder) => {
    const dueDate = new Date(reminder.dueDate);
    const startDate = dueDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    // Set reminder for 1 day before
    const reminderDate = new Date(dueDate.getTime() - 24 * 60 * 60 * 1000);
    const reminderTrigger = reminderDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Finiva Tax Calculator//EN
BEGIN:VEVENT
UID:${reminder.id}@finiva.app
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART;VALUE=DATE:${dueDate.toISOString().split('T')[0].replace(/-/g, '')}
SUMMARY:${reminder.title} - Tax Filing Deadline
DESCRIPTION:${reminder.description}. Late filing may attract penalties.
CATEGORIES:TAX,DEADLINE
BEGIN:VALARM
TRIGGER:-P1D
ACTION:DISPLAY
DESCRIPTION:Tax filing deadline tomorrow: ${reminder.title}
END:VALARM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${reminder.title.replace(/\s+/g, '_')}_reminder.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Toggle expanded state for a reminder
  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col transition-colors duration-200">
      <div className="relative flex-1 w-full max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark overflow-x-hidden pb-32">

        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 border-b border-gray-200 dark:border-gray-800">
          <button
            onClick={() => navigate('/')}
            className="mr-3 text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h2 className="text-gray-900 dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1">Tax Reminders</h2>
          <div className="flex items-center justify-end gap-3">
            <button className="flex items-center justify-center rounded-full w-10 h-10 bg-transparent hover:bg-black/5 dark:hover:bg-white/10 text-gray-900 dark:text-white transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </header>

        {/* Filters */}
        <div className="w-full overflow-x-auto no-scrollbar px-4 py-2 sticky top-[60px] z-40 bg-background-light dark:bg-background-dark">
          <div className="flex gap-3 min-w-max">
            {['All', 'Business', 'Individual', 'History'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as FilterType)}
                className={`flex h-9 items-center justify-center px-5 rounded-full font-medium text-sm shadow-sm transition-transform active:scale-95 border ${activeFilter === filter
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white dark:bg-[#1a3826] text-gray-700 dark:text-white border-gray-200 dark:border-transparent'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Next Deadline - Urgent */}
        {nextDeadline && (
          <section className="mt-4">
            <div className="flex items-center justify-between px-4 pb-3 pt-2">
              <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight">Next Deadline</h2>
              <span className="text-xs font-bold text-red-600 bg-red-100 dark:bg-red-500/20 dark:text-red-400 px-2 py-1 rounded">URGENT</span>
            </div>
            <div className="px-4">
              <div className="flex flex-col rounded-xl shadow-sm bg-white dark:bg-card border border-gray-100 dark:border-gray-800 overflow-hidden">
                {/* Hero Image Section */}
                <div className="relative w-full h-32 bg-gradient-to-br from-primary to-[#004d2e]">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                  {/* Abstract decoration if needed */}
                  <div className="absolute right-4 top-4 opacity-20">
                    <span className="material-symbols-outlined text-6xl text-white">calendar_clock</span>
                  </div>
                  <div className="absolute bottom-3 left-4 text-white z-10">
                    <p className="text-sm font-medium opacity-90">{nextDeadline.category === 'pit' ? 'State IRS' : 'FIRS'}</p>
                    <h3 className="text-xl font-bold">{nextDeadline.title}</h3>
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary dark:text-green-400 font-bold">
                        <span className="material-symbols-outlined text-[20px]">calendar_clock</span>
                        <span>{getDaysLeft(nextDeadline.dueDate)}</span>
                      </div>
                      <p className="text-gray-600 dark:text-[#a5c0b0] text-sm leading-relaxed max-w-[95%]">
                        {nextDeadline.description}. Late filing may attract penalties.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
                    <button
                      onClick={() => handlePrepareFiling(nextDeadline)}
                      className="flex-1 flex items-center justify-center gap-2 h-10 px-4 bg-primary hover:bg-[#006e42] text-white text-sm font-bold rounded-lg transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[18px]">edit_document</span>
                      Prepare Filing
                    </button>
                    <button
                      onClick={() => handleAddToCalendar(nextDeadline)}
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#1a3826] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#20452f] transition-colors active:scale-95"
                      title="Add to Calendar"
                    >
                      <span className="material-symbols-outlined text-[20px]">calendar_add_on</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Upcoming List */}
        <section className="mt-8">
          <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight px-4 pb-4">Upcoming</h2>
          <div className="flex flex-col gap-3 px-4">
            {otherReminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`flex flex-col rounded-xl bg-white dark:bg-card shadow-sm border transition-all cursor-pointer ${expandedId === reminder.id
                    ? 'border-primary'
                    : 'border-gray-100 dark:border-gray-800 hover:border-primary/30'
                  }`}
              >
                {/* Main row - always visible */}
                <div
                  className="flex items-center gap-4 p-4"
                  onClick={() => toggleExpand(reminder.id)}
                >
                  <div className="flex flex-col items-center justify-center shrink-0 w-14 h-14 rounded-lg bg-green-50 dark:bg-green-500/10 text-primary dark:text-green-400 border border-green-100 dark:border-green-500/20">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{getMonthAbbr(reminder.dueDate)}</span>
                    <span className="text-xl font-bold leading-none">{DayNumber(reminder.dueDate)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-gray-900 dark:text-white font-bold text-base truncate">{reminder.title}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ml-2 ${getDaysLeft(reminder.dueDate).includes('days left') && parseInt(getDaysLeft(reminder.dueDate)) < 14
                        ? 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-500/10'
                        : 'text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5'
                        }`}>
                        {getDaysLeft(reminder.dueDate)}
                      </span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm truncate">{reminder.category.toUpperCase()} · {reminder.category === 'pit' ? 'State IRS' : 'FIRS'}</p>
                  </div>
                  <div className={`text-gray-400 transition-transform duration-200 ${expandedId === reminder.id ? 'rotate-90' : ''}`}>
                    <span className="material-symbols-outlined">chevron_right</span>
                  </div>
                </div>

                {/* Expanded details */}
                {expandedId === reminder.id && (
                  <div className="px-4 pb-4 pt-0 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mt-3 mb-4">
                      {reminder.description}. Late filing may attract penalties under Nigerian tax law.
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrepareFiling(reminder);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 h-9 px-4 bg-primary hover:bg-[#006e42] text-white text-sm font-bold rounded-lg transition-colors active:scale-95"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit_document</span>
                        Prepare Filing
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCalendar(reminder);
                        }}
                        className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 dark:bg-[#1a3826] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#20452f] transition-colors active:scale-95"
                        title="Add to Calendar"
                      >
                        <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {otherReminders.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>No other upcoming reminders in this category.</p>
              </div>
            )}
          </div>
        </section>

      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-border pb-safe pt-2 px-2 flex justify-between items-center z-20">
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/home')}>
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/calculator')}>
          <span className="material-symbols-outlined text-[24px]">calculate</span>
          <span className="text-[10px] font-medium">Tax</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/history')}>
          <span className="material-symbols-outlined text-[24px]">history</span>
          <span className="text-[10px] font-medium">History</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-primary transition-colors" onClick={() => { }}>
          <span className="material-symbols-outlined text-[24px] fill-1">notifications</span>
          <span className="text-[10px] font-bold">Reminders</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/education')}>
          <span className="material-symbols-outlined text-[24px]">school</span>
          <span className="text-[10px] font-medium">Resources</span>
        </button>
      </nav>
    </div>
  );
}
