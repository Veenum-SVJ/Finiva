import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserProfile } from '@/utils/storage';

type ViewMode = 'Individuals' | 'Businesses';

interface TaxCategory {
  id: string;
  title: string;
  subtitle: string;
  rate: string;
  icon: string;
  iconColor: string;
  badgeColor: string;
  description: string;
  points: string[];
  for: string;
  learnMore: string[];
  relatedProfile: 'employee' | 'self-employed' | 'small-business' | 'corporation';
}

interface DidYouKnowFact {
  id: string;
  category: string;
  icon: string;
  title: string;
  description: string;
  gradient?: boolean;
}

export default function EducationPage() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('Individuals');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedFactId, setExpandedFactId] = useState<string | null>(null);

  const didYouKnowFacts: DidYouKnowFact[] = [
    {
      id: 'deadline',
      category: 'DEADLINE',
      icon: 'calendar_month',
      title: 'PIT returns are due by March 31st of every year.',
      description: 'Personal Income Tax returns must be filed by March 31st. Late filing attracts penalties of ₦50,000 for individuals.',
      gradient: true,
    },
    {
      id: 'exemptions',
      category: 'EXEMPTIONS',
      icon: 'percent',
      title: 'Basic food items like bread and vegetables are 0% VAT.',
      description: 'Essential items including basic foodstuffs, medical supplies, and educational materials are exempt from VAT.',
    },
    {
      id: 'tin',
      category: 'TIN',
      icon: 'fingerprint',
      title: 'Every taxpayer must register for a unique Tax Identification Number.',
      description: 'TIN is required for tax payments and is linked to your BVN. Apply at any FIRS or State IRS office.',
    },
    {
      id: 'penalty',
      category: 'PENALTIES',
      icon: 'warning',
      title: 'Late tax payment attracts 10% penalty plus interest.',
      description: 'In addition to the 10% penalty, an interest of 1.5% per month is charged on outstanding tax liabilities.',
    },
    {
      id: 'relief',
      category: 'RELIEFS',
      icon: 'savings',
      title: 'You can claim up to 20% of income as Consolidated Relief.',
      description: 'The CRA is the higher of ₦200,000 or 1% of gross income, plus 20% of gross income.',
    },
  ];

  const taxCategories: TaxCategory[] = [
    {
      id: 'pit',
      title: 'Personal Income Tax',
      subtitle: 'For Individuals',
      rate: '7% - 24%',
      icon: 'person',
      iconColor: 'text-primary bg-green-100 dark:bg-green-900/30',
      badgeColor: 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30',
      description: 'Tax imposed on income earned by individuals, trustees, and executors. It applies to salary, wages, bonuses, and allowances.',
      points: [
        'Calculated on a graduated scale based on income level.',
        'Includes consolidated relief allowance of roughly 20%.'
      ],
      learnMore: [
        'First ₦300,000 - 7%',
        'Next ₦300,000 - 11%',
        'Next ₦500,000 - 15%',
        'Next ₦500,000 - 19%',
        'Next ₦1,600,000 - 21%',
        'Above ₦3,200,000 - 24%'
      ],
      for: 'Individuals',
      relatedProfile: 'employee',
    },
    {
      id: 'vat',
      title: 'Value Added Tax',
      subtitle: 'Consumption',
      rate: '7.5%',
      icon: 'shopping_bag',
      iconColor: 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30',
      badgeColor: 'text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30',
      description: 'A consumption tax placed on a product whenever value is added at each stage of the supply chain.',
      points: [
        'Charged on goods and services at 7.5%.',
        'Input VAT can be claimed against Output VAT.'
      ],
      learnMore: [
        'Standard rate: 7.5% (increased from 5% in 2020)',
        'Zero-rated: Basic food, medical, educational items',
        'Exempt: Residential rent, financial services',
        'Filing: Monthly, by 21st of following month'
      ],
      for: 'Businesses',
      relatedProfile: 'small-business',
    },
    {
      id: 'cit',
      title: 'Corporate Income Tax',
      subtitle: 'For Companies',
      rate: '0% - 30%',
      icon: 'apartment',
      iconColor: 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30',
      badgeColor: 'text-orange-700 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30',
      description: 'Tax imposed on the profits of registered companies. Small companies (turnover < ₦25m) are exempt.',
      points: [
        '30% for large companies (Turnover > ₦100m).',
        '20% for medium companies (Turnover ₦25m - ₦100m).'
      ],
      learnMore: [
        'Small companies (< ₦25m): 0%',
        'Medium companies (₦25m - ₦100m): 20%',
        'Large companies (> ₦100m): 30%',
        'Filing deadline: 6 months after year-end'
      ],
      for: 'Businesses',
      relatedProfile: 'corporation',
    },
    {
      id: 'wht',
      title: 'Withholding Tax',
      subtitle: 'Advance Payment',
      rate: '5% - 10%',
      icon: 'payments',
      iconColor: 'text-teal-600 dark:text-teal-400 bg-teal-100 dark:bg-teal-900/30',
      badgeColor: 'text-teal-700 dark:text-teal-400 bg-teal-100 dark:bg-teal-900/30',
      description: 'An advance payment of income tax deducted at source from specific transactions (e.g. rent, dividends).',
      points: [
        'It is not a separate tax, but a payment on account.',
        'Can be used as tax credit against annual liability.'
      ],
      learnMore: [
        'Dividends: 10%',
        'Interest: 10%',
        'Rent: 10%',
        'Royalties: 10%',
        'Professional fees: 10% (companies), 5% (individuals)',
        'Contracts/Supplies: 5%'
      ],
      for: 'Both',
      relatedProfile: 'small-business',
    },
    {
      id: 'cgt',
      title: 'Capital Gains Tax',
      subtitle: 'Asset Sales',
      rate: '10%',
      icon: 'trending_up',
      iconColor: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
      badgeColor: 'text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
      description: 'Tax on gains from the disposal of assets including land, buildings, and securities.',
      points: [
        'Flat rate of 10% on chargeable gains.',
        'Rollover relief available for reinvestment.'
      ],
      learnMore: [
        'Applies to: Land, buildings, stocks, shares',
        'Rate: 10% of gains (sale price - cost - improvements)',
        'Exempt: Principal private residence (first ₦50m)',
        'Filing: Part of annual tax return'
      ],
      for: 'Both',
      relatedProfile: 'employee',
    },
  ];

  // Filter categories
  let displayedCategories = taxCategories.filter(cat =>
    cat.for === 'Both' || cat.for === viewMode || (viewMode === 'Individuals' && cat.id === 'vat')
  );

  // Apply search filter
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    displayedCategories = taxCategories.filter(cat =>
      cat.title.toLowerCase().includes(query) ||
      cat.description.toLowerCase().includes(query) ||
      cat.id.toLowerCase().includes(query)
    );
  }

  // Show all or limited
  if (!showAll && !searchQuery) {
    displayedCategories = displayedCategories.slice(0, 3);
  }

  // Navigate to calculator with related profile
  const handleCalculate = (category: TaxCategory) => {
    saveUserProfile(category.relatedProfile);
    navigate('/calculator');
  };

  // Navigate to reminders page with relevant filter
  const handleViewReminders = () => {
    navigate('/reminders');
  };

  // Toggle expanded state
  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col">
      <div className="relative flex-1 w-full max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark overflow-x-hidden pb-32">

        {/* Header */}
        <div className="sticky top-0 z-50 flex flex-col bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center p-4 pb-2 justify-between">
            <button
              onClick={() => navigate('/')}
              className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Tax Knowledge Base</h2>
            <div className="flex w-10 items-center justify-end">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className={`flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors ${showSearch ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-white/10 text-slate-900 dark:text-white'}`}
              >
                <span className="material-symbols-outlined text-[24px]">{showSearch ? 'close' : 'search'}</span>
              </button>
            </div>
          </div>

          {/* Search Input */}
          {showSearch && (
            <div className="px-4 pb-3 animate-fade-in">
              <div className="relative flex w-full items-center rounded-xl h-10 bg-gray-100 dark:bg-slate-800 overflow-hidden transition-all focus-within:ring-2 focus-within:ring-primary/50">
                <div className="absolute left-3 text-gray-500 dark:text-gray-400 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input
                  autoFocus
                  className="w-full h-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 pl-10 pr-4 text-[17px] font-normal focus:ring-0 focus:outline-none"
                  placeholder="Search taxes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Toggle */}
        <div className="flex px-4 py-4 sticky top-[60px] z-40 bg-background-light dark:bg-background-dark">
          <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-gray-200 dark:bg-[#233348] p-1">
            <button
              onClick={() => setViewMode('Individuals')}
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-semibold leading-normal transition-all ${viewMode === 'Individuals' ? 'bg-white dark:bg-card shadow-sm text-primary dark:text-white' : 'text-slate-600 dark:text-[#92a9c9]'}`}
            >
              <span className="truncate">For Individuals</span>
            </button>
            <button
              onClick={() => setViewMode('Businesses')}
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-semibold leading-normal transition-all ${viewMode === 'Businesses' ? 'bg-white dark:bg-card shadow-sm text-primary dark:text-white' : 'text-slate-600 dark:text-[#92a9c9]'}`}
            >
              <span className="truncate">For Businesses</span>
            </button>
          </div>
        </div>

        {/* Did You Know Carousel */}
        <div className="flex flex-col gap-3 pb-6">
          <h2 className="text-slate-900 dark:text-white tracking-tight text-xl font-bold leading-tight px-4 text-left">Did you know?</h2>

          {/* Expanded Fact Modal */}
          {expandedFactId && (
            <div
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in"
              onClick={() => setExpandedFactId(null)}
            >
              <div
                className="bg-white dark:bg-card rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden animate-scale-in"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const fact = didYouKnowFacts.find(f => f.id === expandedFactId);
                  if (!fact) return null;
                  return (
                    <>
                      <div className={`p-6 ${fact.gradient ? 'bg-gradient-to-br from-primary to-[#004d2e]' : 'bg-primary'}`}>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="material-symbols-outlined text-white/80 text-lg">{fact.icon}</span>
                          <span className="text-white/80 text-xs font-bold uppercase tracking-wider">{fact.category}</span>
                        </div>
                        <h3 className="text-white text-xl font-bold leading-tight">{fact.title}</h3>
                      </div>
                      <div className="p-6">
                        <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-4">
                          {fact.description}
                        </p>
                        <div className="flex gap-3">
                          {fact.id === 'deadline' && (
                            <button
                              onClick={() => {
                                setExpandedFactId(null);
                                handleViewReminders();
                              }}
                              className="flex-1 flex items-center justify-center gap-2 h-10 px-4 bg-primary hover:bg-[#006e42] text-white text-sm font-bold rounded-lg transition-colors active:scale-95"
                            >
                              <span className="material-symbols-outlined text-[18px]">notifications</span>
                              View Reminders
                            </button>
                          )}
                          <button
                            onClick={() => setExpandedFactId(null)}
                            className={`flex items-center justify-center gap-2 h-10 px-4 text-sm font-bold rounded-lg transition-colors active:scale-95 ${fact.id === 'deadline' ? 'bg-gray-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' : 'flex-1 bg-primary hover:bg-[#006e42] text-white'}`}
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                            {fact.id === 'deadline' ? 'Close' : 'Got it'}
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          <div className="flex w-full overflow-x-auto no-scrollbar px-4 pb-2 gap-3 snap-x">
            {didYouKnowFacts.map((fact) => (
              <div
                key={fact.id}
                onClick={() => setExpandedFactId(fact.id)}
                className={`snap-center flex flex-col justify-between w-64 h-32 p-4 rounded-xl shadow-lg relative overflow-hidden shrink-0 cursor-pointer transition-all active:scale-95 hover:shadow-xl ${fact.gradient
                  ? 'bg-gradient-to-br from-primary to-[#004d2e]'
                  : 'bg-white dark:bg-card border border-gray-200 dark:border-gray-800'
                  }`}
              >
                <div className="absolute -right-4 -bottom-4 opacity-20">
                  <span className={`material-symbols-outlined text-[100px] ${fact.gradient ? 'text-white' : 'text-primary'}`}>{fact.icon}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-sm ${fact.gradient ? 'text-white/80' : 'text-primary'}`}>
                      {fact.gradient ? 'info' : 'lightbulb'}
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider ${fact.gradient ? 'text-white/80' : 'text-primary'}`}>{fact.category}</span>
                  </div>
                  <span className={`material-symbols-outlined text-[16px] ${fact.gradient ? 'text-white/60' : 'text-gray-400'}`}>open_in_full</span>
                </div>
                <p className={`text-base font-semibold leading-snug z-10 ${fact.gradient ? 'text-white' : 'text-slate-800 dark:text-gray-100'}`}>{fact.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Categories List */}
        <div className="flex flex-col flex-1 pb-6">
          <div className="flex items-center justify-between px-4 pb-3 pt-2">
            <h2 className="text-slate-900 dark:text-white tracking-tight text-xl font-bold leading-tight">
              Tax Categories
              {searchQuery && <span className="text-sm font-normal text-gray-500 ml-2">({displayedCategories.length} results)</span>}
            </h2>
            {!searchQuery && (
              <button
                onClick={() => setShowAll(!showAll)}
                className="text-primary text-sm font-semibold active:scale-95 transition-transform"
              >
                {showAll ? 'Show Less' : 'View All'}
              </button>
            )}
          </div>
          <div className="flex flex-col px-4 gap-4">
            {displayedCategories.map((cat) => (
              <div
                key={cat.id}
                className={`flex flex-col bg-white dark:bg-card rounded-2xl border shadow-sm overflow-hidden transition-all duration-200 ${expandedId === cat.id ? 'border-primary' : 'border-gray-200 dark:border-gray-800 hover:border-primary/50'
                  }`}
              >
                {/* Main card content */}
                <div
                  className="p-5 cursor-pointer"
                  onClick={() => toggleExpand(cat.id)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`size-10 rounded-full flex items-center justify-center ${cat.iconColor}`}>
                        <span className="material-symbols-outlined">{cat.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{cat.title}</h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{cat.subtitle}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${cat.badgeColor}`}>{cat.rate}</span>
                      <span className={`material-symbols-outlined text-gray-400 transition-transform duration-200 ${expandedId === cat.id ? 'rotate-180' : ''}`}>
                        expand_more
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <div className="flex flex-col gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
                    {cat.points.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expanded content */}
                {expandedId === cat.id && (
                  <div className="px-5 pb-5 pt-0 border-t border-gray-100 dark:border-gray-700 animate-fade-in">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-4 mb-3">Rate Details</h4>
                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-3 mb-4">
                      {cat.learnMore.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 py-1.5 border-b border-gray-100 dark:border-gray-700 last:border-0">
                          <span className="material-symbols-outlined text-primary text-[16px]">arrow_right</span>
                          <p className="text-sm text-slate-600 dark:text-slate-300">{detail}</p>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCalculate(cat);
                      }}
                      className="w-full flex items-center justify-center gap-2 h-10 px-4 bg-primary hover:bg-[#006e42] text-white text-sm font-bold rounded-lg transition-colors active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[18px]">calculate</span>
                      Calculate {cat.title}
                    </button>
                  </div>
                )}
              </div>
            ))}

            {displayedCategories.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <span className="material-symbols-outlined text-4xl mb-2 block">search_off</span>
                <p>No results found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>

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
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/reminders')}>
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="text-[10px] font-medium">Reminders</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-primary transition-colors" onClick={() => { }}>
          <span className="material-symbols-outlined text-[24px] fill-1">school</span>
          <span className="text-[10px] font-bold">Resources</span>
        </button>
      </nav>
    </div>
  );
}
