import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSettings } from '@/utils/storage';
import { type UserProfile, type NigerianState } from '@/types/tax';
import { MobileMoneyInput } from '@/components/ui/mobile-money-input';
import { Input } from '@/components/ui/input';

// Icons
// Icons
// Icons

export default function CalculatorPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [state, setState] = useState<NigerianState | null>(null);

  // Employee/Self-employed fields
  const [incomeFrequency, setIncomeFrequency] = useState<'Annual' | 'Monthly' | 'Daily'>('Annual');
  const [workDays, setWorkDays] = useState('20');
  const [annualSalary, setAnnualSalary] = useState('');
  const [allowances, setAllowances] = useState('');
  const [bonuses, setBonuses] = useState('');
  const [grossRevenue, setGrossRevenue] = useState('');
  const [businessExpenses, setBusinessExpenses] = useState('');
  const [pensionContributions, setPensionContributions] = useState('');
  const [nhf, setNhf] = useState('');
  const [nhis, setNhis] = useState('');

  // Business/Corporation fields
  const [totalRevenue, setTotalRevenue] = useState('');
  const [costOfSales, setCostOfSales] = useState('');
  const [operatingExpenses, setOperatingExpenses] = useState('');
  const [capitalSpending, setCapitalSpending] = useState('');
  const [assetSales, setAssetSales] = useState('');
  const [vatCollected, setVatCollected] = useState('');
  const [vatPaid, setVatPaid] = useState('');
  const [totalAssets, setTotalAssets] = useState('');

  useEffect(() => {
    const settings = getSettings();
    if (settings.profile) setProfile(settings.profile);
    if (settings.state) setState(settings.state);
  }, []);

  const getAnnualizedValue = (val: string) => {
    const num = Number.parseFloat(val) || 0;
    if (incomeFrequency === 'Monthly') return num * 12;
    if (incomeFrequency === 'Daily') return num * (Number.parseFloat(workDays) || 20) * 12;
    return num;
  };

  const handleCalculate = () => {
    const data: Record<string, unknown> = {
      profile,
      state,
    };

    if (profile === 'employee') {
      data.employee = {
        annualSalary: getAnnualizedValue(annualSalary),
        allowances: Number.parseFloat(allowances) || 0, // Usually annual
        bonuses: Number.parseFloat(bonuses) || 0, // Usually annual
        pensionContributions: Number.parseFloat(pensionContributions) || 0,
        nhf: Number.parseFloat(nhf) || 0,
        nhis: Number.parseFloat(nhis) || 0,
      };
    } else if (profile === 'self-employed') {
      data.selfEmployed = {
        grossRevenue: getAnnualizedValue(grossRevenue),
        businessExpenses: Number.parseFloat(businessExpenses) || 0,
        nhf: Number.parseFloat(nhf) || 0,
        nhis: Number.parseFloat(nhis) || 0,
        pension: Number.parseFloat(pensionContributions) || 0,
      };
    } else if (profile === 'small-business' || profile === 'corporation') {
      data.business = {
        totalRevenue: getAnnualizedValue(totalRevenue),
        costOfSales: getAnnualizedValue(costOfSales),
        operatingExpenses: getAnnualizedValue(operatingExpenses),
        capitalSpending: Number.parseFloat(capitalSpending) || 0,
        assetSales: Number.parseFloat(assetSales) || 0,
        vatCollected: getAnnualizedValue(vatCollected),
        vatPaid: getAnnualizedValue(vatPaid),
        totalAssets: Number.parseFloat(totalAssets) || 0,
      };
    }

    navigate('/results', { state: data });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col antialiased selection:bg-primary/30">

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto w-full">
          <button
            onClick={() => navigate('/state')}
            className="flex items-center justify-center p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-slate-900 dark:text-white group"
          >
            <span className="material-symbols-outlined text-2xl group-active:scale-95 transition-transform">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-10">Income Details</h1>
        </div>
      </header>

      <main className="flex-1 w-full max-w-lg mx-auto flex flex-col px-4 pt-4 pb-44">
        <div className="mb-6">
          <p className="text-slate-600 dark:text-gray-400 text-base leading-relaxed">
            Enter your income details below. We'll use this to calculate your tax liability accurately according to Nigerian tax laws.
          </p>
        </div>

        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>

          {/* Employee Fields */}
          {profile === 'employee' && (
            <>
              <section className="space-y-4">
                <div className="flex flex-col gap-4 pb-2 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                      <h3 className="text-lg font-bold">Earnings</h3>
                    </div>

                    {/* Frequency Toggle */}
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                      {(['Annual', 'Monthly', 'Daily'] as const).map((freq) => (
                        <button
                          key={freq}
                          onClick={() => setIncomeFrequency(freq)}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${incomeFrequency === freq
                            ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                            }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Days Worked Input */}
                  {incomeFrequency === 'Daily' && (
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                        Days Worked per Month
                      </label>
                      <Input
                        type="number"
                        value={workDays}
                        onChange={(e) => setWorkDays(e.target.value)}
                        className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 h-10"
                        placeholder="20"
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        Default: 20 days (5 days/week × 4 weeks)
                      </p>
                    </div>
                  )}
                </div>

                <MobileMoneyInput
                  label={`${incomeFrequency} Gross Salary`}
                  value={annualSalary}
                  onChange={(e) => setAnnualSalary(e.target.value)}
                />

                <MobileMoneyInput
                  label="Total Allowances"
                  value={allowances}
                  onChange={(e) => setAllowances(e.target.value)}
                  helpText="Includes Transport, Housing, and Meal allowances."
                />

                <MobileMoneyInput
                  label="Bonuses & Commissions"
                  value={bonuses}
                  onChange={(e) => setBonuses(e.target.value)}
                />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700 pt-4">
                  <span className="material-symbols-outlined text-primary">trending_down</span>
                  <h3 className="text-lg font-bold">Deductions & Expenses</h3>
                </div>

                <MobileMoneyInput
                  label="Pension Contribution"
                  value={pensionContributions}
                  onChange={(e) => setPensionContributions(e.target.value)}
                  helpText="Typically 8% of Basic + Housing + Transport."
                />

                <MobileMoneyInput
                  label="NHF (National Housing Fund)"
                  value={nhf}
                  onChange={(e) => setNhf(e.target.value)}
                  helpText="Max 2.5% of basic salary."
                />

                <MobileMoneyInput
                  label="NHIS (Health Insurance)"
                  value={nhis}
                  onChange={(e) => setNhis(e.target.value)}
                />
              </section>
            </>
          )}

          {/* Self-Employed Fields (Reusing layout structure) */}
          {profile === 'self-employed' && (
            <>
              <section className="space-y-4">
                <div className="flex flex-col gap-4 pb-2 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                      <h3 className="text-lg font-bold">Business Income</h3>
                    </div>

                    {/* Frequency Toggle */}
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                      {(['Annual', 'Monthly', 'Daily'] as const).map((freq) => (
                        <button
                          key={freq}
                          onClick={() => setIncomeFrequency(freq)}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${incomeFrequency === freq
                            ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                            }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Days Worked Input */}
                  {incomeFrequency === 'Daily' && (
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                        Days Worked per Month
                      </label>
                      <Input
                        type="number"
                        value={workDays}
                        onChange={(e) => setWorkDays(e.target.value)}
                        className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 h-10"
                        placeholder="20"
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        Default: 20 days (5 days/week × 4 weeks)
                      </p>
                    </div>
                  )}
                </div>
                <MobileMoneyInput
                  label={`${incomeFrequency} Gross Revenue`}
                  value={grossRevenue}
                  onChange={(e) => setGrossRevenue(e.target.value)}
                  helpText="Total income before expenses."
                />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700 pt-4">
                  <span className="material-symbols-outlined text-primary">trending_down</span>
                  <h3 className="text-lg font-bold">Expenses & Deductions</h3>
                </div>

                <MobileMoneyInput
                  label="Business Expenses"
                  value={businessExpenses}
                  onChange={(e) => setBusinessExpenses(e.target.value)}
                />
                <MobileMoneyInput
                  label="Pension Contribution"
                  value={pensionContributions}
                  onChange={(e) => setPensionContributions(e.target.value)}
                />
                <MobileMoneyInput
                  label="NHF"
                  value={nhf}
                  onChange={(e) => setNhf(e.target.value)}
                />
                <MobileMoneyInput
                  label="NHIS"
                  value={nhis}
                  onChange={(e) => setNhis(e.target.value)}
                />
              </section>
            </>
          )}

          {/* Business/Corporation Fields */}
          {(profile === 'small-business' || profile === 'corporation') && (
            <>
              <section className="space-y-4">
                <div className="flex flex-col gap-4 pb-2 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">storefront</span>
                      <h3 className="text-lg font-bold">Business Financials</h3>
                    </div>

                    {/* Frequency Toggle */}
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                      {(['Annual', 'Monthly', 'Daily'] as const).map((freq) => (
                        <button
                          key={freq}
                          onClick={() => setIncomeFrequency(freq)}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${incomeFrequency === freq
                            ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                            }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Days Worked Input */}
                  {incomeFrequency === 'Daily' && (
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                        Business Days per Month
                      </label>
                      <Input
                        type="number"
                        value={workDays}
                        onChange={(e) => setWorkDays(e.target.value)}
                        className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 h-10"
                        placeholder="22"
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        Default: 22 days (standard business month)
                      </p>
                    </div>
                  )}
                </div>

                <MobileMoneyInput
                  label={`${incomeFrequency} Total Revenue`}
                  value={totalRevenue}
                  onChange={(e) => setTotalRevenue(e.target.value)}
                />
                <MobileMoneyInput
                  label={`${incomeFrequency} Cost of Sales`}
                  value={costOfSales}
                  onChange={(e) => setCostOfSales(e.target.value)}
                />
                <MobileMoneyInput
                  label={`${incomeFrequency} Operating Expenses`}
                  value={operatingExpenses}
                  onChange={(e) => setOperatingExpenses(e.target.value)}
                />
                <MobileMoneyInput
                  label="Total Assets"
                  value={totalAssets}
                  onChange={(e) => setTotalAssets(e.target.value)}
                  helpText="Required for small business exemption check."
                />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700 pt-4">
                  <span className="material-symbols-outlined text-primary">payments</span>
                  <h3 className="text-lg font-bold">Other Financials</h3>
                </div>
                <MobileMoneyInput
                  label="Capital Spending"
                  value={capitalSpending}
                  onChange={(e) => setCapitalSpending(e.target.value)}
                  helpText="One-time capital expenditures (not annualized)."
                />
                <MobileMoneyInput
                  label="Asset Sales"
                  value={assetSales}
                  onChange={(e) => setAssetSales(e.target.value)}
                  helpText="Proceeds from asset sales (not annualized)."
                />
                <MobileMoneyInput
                  label={`${incomeFrequency} VAT Collected`}
                  value={vatCollected}
                  onChange={(e) => setVatCollected(e.target.value)}
                />
                <MobileMoneyInput
                  label={`${incomeFrequency} VAT Paid`}
                  value={vatPaid}
                  onChange={(e) => setVatPaid(e.target.value)}
                />
              </section>
            </>
          )}

        </form>
      </main>

      {/* Fixed Bottom Action: Calculate */}
      <div className="fixed bottom-[85px] left-0 right-0 p-4 z-20 pointer-events-none">
        <div className="max-w-lg mx-auto">
          <button
            onClick={handleCalculate}
            className="w-full pointer-events-auto flex items-center justify-center gap-2 bg-primary hover:bg-[#006e42] text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-primary/25 active:scale-[0.98] transition-all text-base"
          >
            <span>Calculate Tax Liability</span>
            <span className="material-symbols-outlined text-xl">calculate</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-border pb-safe pt-2 px-2 flex justify-between items-center z-20">
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/home')}>
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-primary transition-colors" onClick={() => { }}>
          <span className="material-symbols-outlined text-[24px] fill-1">calculate</span>
          <span className="text-[10px] font-bold">Tax</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/history')}>
          <span className="material-symbols-outlined text-[24px]">history</span>
          <span className="text-[10px] font-medium">History</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/reminders')}>
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <span className="text-[10px] font-medium">Reminders</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/education')}>
          <span className="material-symbols-outlined text-[24px]">school</span>
          <span className="text-[10px] font-medium">Resources</span>
        </button>
      </nav>

    </div>
  );
}
