import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  calculatePIT,
  calculateCIT,
  calculateVAT,
  calculateWHT,
  calculateCGT,
  formatNaira,
} from '@/utils/taxCalculations';
import { saveCalculation } from '@/utils/storage';
import { WHT_PAYMENT_TYPES, type TaxCalculationResult, type UserProfile } from '@/types/tax';

// Icons
// Icons

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState<TaxCalculationResult | null>(null);

  useEffect(() => {
    const data = location.state as Record<string, unknown>;
    if (!data || !data.profile || !data.state) {
      navigate('/');
      return;
    }

    const profile = data.profile as UserProfile;
    const state = data.state as string;
    let totalTax = 0;

    const calculationResult: TaxCalculationResult = {
      profile,
      state: state as never,
      totalTaxLiability: 0,
      calculatedAt: new Date().toISOString(),
    };

    // Calculate PIT for employees and self-employed
    if (profile === 'employee' && data.employee) {
      const empData = data.employee as Record<string, number>;
      const pitResult = calculatePIT(
        {
          annualSalary: empData.annualSalary,
          allowances: empData.allowances,
          bonuses: empData.bonuses,
          pensionContributions: empData.pensionContributions,
          nhf: empData.nhf,
          nhis: empData.nhis,
        },
        true
      );
      calculationResult.pit = pitResult;
      totalTax += pitResult.totalTax;
    } else if (profile === 'self-employed' && data.selfEmployed) {
      const selfData = data.selfEmployed as Record<string, number>;
      const pitResult = calculatePIT(
        {
          grossRevenue: selfData.grossRevenue,
          businessExpenses: selfData.businessExpenses,
          nhf: selfData.nhf,
          nhis: selfData.nhis,
          pension: selfData.pension,
        },
        false
      );
      calculationResult.pit = pitResult;
      totalTax += pitResult.totalTax;
    }

    // Calculate CIT for businesses and corporations
    if ((profile === 'small-business' || profile === 'corporation') && data.business) {
      const bizData = data.business as Record<string, number>;
      const citResult = calculateCIT({
        totalRevenue: bizData.totalRevenue,
        costOfSales: bizData.costOfSales,
        operatingExpenses: bizData.operatingExpenses,
        capitalSpending: bizData.capitalSpending,
        assetSales: bizData.assetSales,
        debtInterest: bizData.debtInterest,
        vatCollected: bizData.vatCollected,
        vatPaid: bizData.vatPaid,
      });
      calculationResult.cit = citResult;
      totalTax += citResult.totalTax;

      // Calculate VAT
      const vatResult = calculateVAT(bizData.vatCollected, bizData.vatPaid);
      calculationResult.vat = vatResult;
      // Note: VAT is usually separate from Income Tax liability in summary, but adding here for 'Total' or handling separately
      // For this display, we might want to keep IT and VAT somewhat distinct or sum them. 
      // The design shows "Total Tax Payable", likely inclusive if it's a holistic summary.
      if (vatResult.netVAT > 0) {
        totalTax += vatResult.netVAT;
      }
    }

    // Calculate WHT
    if (data.wht && Array.isArray(data.wht)) {
      const whtResults = data.wht.map((entry: Record<string, unknown>) => {
        const paymentType = WHT_PAYMENT_TYPES.find((t) => t.value === entry.paymentType);
        return calculateWHT(
          {
            paymentType: entry.paymentType as string,
            amount: entry.amount as number,
          },
          paymentType?.rate || 5
        );
      });
      calculationResult.wht = whtResults;
      totalTax += whtResults.reduce((sum, wht) => sum + wht.whtAmount, 0);
    }

    // Calculate CGT
    if (data.cgt) {
      const cgtData = data.cgt as Record<string, number>;
      const cgtResult = calculateCGT({
        assetPurchasePrice: cgtData.assetPurchasePrice,
        assetSalePrice: cgtData.assetSalePrice,
        improvementCosts: cgtData.improvementCosts,
      });
      calculationResult.cgt = cgtResult;
      totalTax += cgtResult.cgtAmount;
    }

    calculationResult.totalTaxLiability = totalTax;
    setResult(calculationResult);

    // Auto-save
    saveCalculation(calculationResult);

  }, [location.state, navigate]);

  if (!result) return null;

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col">
      <div className="relative flex-1 w-full max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark overflow-x-hidden pb-32">

        {/* Header */}
        <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between border-b border-gray-200 dark:border-white/5">
          <button
            onClick={() => navigate('/calculator')}
            className="flex size-10 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-900 dark:text-white text-[24px]">arrow_back</span>
          </button>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Tax Summary</h2>
          <div className="flex w-12 items-center justify-end absolute right-4">
            <button className="text-primary text-base font-bold leading-normal tracking-[0.015em] shrink-0 hover:text-primary/80 transition-colors">
              Export
            </button>
          </div>
        </div>

        {/* Main Summary Card */}
        <div className="p-4 w-full">
          <div className="flex flex-col items-stretch justify-center rounded-2xl shadow-lg bg-gradient-to-br from-primary to-[#004d2e] overflow-hidden relative">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="flex w-full grow flex-col items-stretch justify-center gap-1 p-6 z-10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Assessment</p>
                <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium text-white">
                  Generated
                </span>
              </div>
              <div className="flex flex-col gap-1 my-2">
                <p className="text-white/70 text-sm">Total Tax Payable</p>
                <h1 className="text-white text-4xl font-extrabold tracking-tight leading-none">
                  {formatNaira(result.totalTaxLiability)}
                </h1>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-white/60 text-xs font-normal">State</p>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-white/80 text-[16px]">location_on</span>
                    <p className="text-white text-base font-bold">{result.state || 'Not set'}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-white/60 text-xs font-normal">Profile</p>
                  <p className="text-white text-base font-bold capitalize">{(result.profile || 'employee').replace('-', ' ')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Income & Reliefs (PIT) */}
        {result.pit && (
          <div>
            <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-5 pb-3 pt-2">Income & Reliefs</h3>
            <div className="mx-4 overflow-hidden rounded-xl bg-white dark:bg-card border border-gray-200 dark:border-white/5">
              <div className="divide-y divide-gray-200 dark:divide-white/5">
                <div className="flex justify-between items-center gap-x-6 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <div>
                    <p className="text-slate-600 dark:text-text-secondary text-sm font-medium">Gross Income</p>
                    <p className="text-[10px] text-slate-400 dark:text-text-secondary/60 mt-0.5">Total earnings</p>
                  </div>
                  <p className="text-slate-900 dark:text-white text-base font-semibold text-right tabular-nums">
                    {formatNaira(result.pit.grossIncome)}
                  </p>
                </div>
                <div className="flex justify-between items-center gap-x-6 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <div>
                    <p className="text-slate-600 dark:text-text-secondary text-sm font-medium">Consolidated Relief</p>
                    <p className="text-[10px] text-slate-400 dark:text-text-secondary/60 mt-0.5">20% + ₦200k</p>
                  </div>
                  <p className="text-green-600 dark:text-green-400 text-base font-normal text-right tabular-nums">
                    - {formatNaira(result.pit.cra.totalCRA)}
                  </p>
                </div>
                {result.pit.totalDeductions - result.pit.cra.totalCRA > 0 && (
                  <div className="flex justify-between items-center gap-x-6 p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <div>
                      <p className="text-slate-600 dark:text-text-secondary text-sm font-medium">Other Reliefs</p>
                      <p className="text-[10px] text-slate-400 dark:text-text-secondary/60 mt-0.5">Pension, NHF, etc</p>
                    </div>
                    <p className="text-green-600 dark:text-green-400 text-base font-normal text-right tabular-nums">
                      - {formatNaira(result.pit.totalDeductions - result.pit.cra.totalCRA)}
                    </p>
                  </div>
                )}
              </div>
              <div className="bg-primary/10 p-4 flex justify-between items-center border-t border-gray-200 dark:border-white/5">
                <p className="text-primary text-sm font-bold uppercase tracking-wider">Chargeable Income</p>
                <p className="text-slate-900 dark:text-white text-lg font-bold tabular-nums">
                  {formatNaira(result.pit.taxableIncome)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tax Breakdown (PIT) */}
        {result.pit && (
          <div className="mt-6">
            <div className="flex items-center justify-between px-5 pb-3 pt-2">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Tax Breakdown</h3>
              <span className="material-symbols-outlined text-slate-500 dark:text-text-secondary cursor-pointer hover:text-slate-900 dark:hover:text-white text-[20px]">info</span>
            </div>
            <div className="mx-4 rounded-xl bg-white dark:bg-card border border-gray-200 dark:border-white/5 overflow-hidden">
              <div className="grid grid-cols-12 gap-2 p-3 bg-gray-50 dark:bg-white/5 text-[10px] uppercase font-bold text-slate-500 dark:text-text-secondary tracking-wider border-b border-gray-200 dark:border-white/5">
                <div className="col-span-6">Tax Band</div>
                <div className="col-span-2 text-center">Rate</div>
                <div className="col-span-4 text-right">Tax</div>
              </div>
              <div className="flex flex-col divide-y divide-gray-200 dark:divide-white/5">
                {result.pit.taxBands.map((band, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 p-4 items-center">
                    <div className="col-span-6">
                      <p className="text-slate-900 dark:text-white text-sm font-medium">
                        {band.max ? `Next ${formatNaira(band.max - band.min)}` : 'Balance'}
                      </p>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="inline-flex items-center rounded bg-gray-100 dark:bg-white/5 px-2 py-1 text-xs font-medium text-slate-600 dark:text-text-secondary ring-1 ring-inset ring-gray-200 dark:ring-white/10">
                        {band.rate}%
                      </span>
                    </div>
                    <div className="col-span-4 text-right">
                      <p className="text-slate-900 dark:text-white text-sm tabular-nums">{formatNaira(band.amount)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VAT Position (Business) */}
        {result.vat && (
          <div className="mt-6">
            <div className="flex items-center justify-between px-5 pb-3 pt-2">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">VAT Position</h3>
              <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded">BUSINESS</span>
            </div>
            <div className="mx-4 overflow-hidden rounded-xl bg-white dark:bg-card border border-gray-200 dark:border-white/5">
              <div className="flex justify-between gap-x-6 px-4 py-3 border-b border-gray-200 dark:border-white/5">
                <p className="text-slate-600 dark:text-text-secondary text-sm font-normal">Total Sales</p>
                <p className="text-slate-900 dark:text-white text-sm font-normal text-right tabular-nums">
                  {formatNaira(result.cit?.totalRevenue || 0)}
                </p>
              </div>
              <div className="flex flex-col gap-0">
                <div className="flex justify-between items-center gap-x-6 px-4 py-3 border-b border-gray-200 dark:border-white/5 bg-gray-50/[0.5] dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-red-500 dark:text-red-400 text-[16px]">arrow_outward</span>
                    <p className="text-slate-600 dark:text-text-secondary text-sm">Output VAT</p>
                  </div>
                  <p className="text-slate-900 dark:text-white text-sm font-medium text-right tabular-nums">{formatNaira(result.vat.outputVAT)}</p>
                </div>
                <div className="flex justify-between items-center gap-x-6 px-4 py-3 border-b border-gray-200 dark:border-white/5 bg-gray-50/[0.5] dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[16px]">arrow_downward</span>
                    <p className="text-slate-600 dark:text-text-secondary text-sm">Input VAT</p>
                  </div>
                  <p className="text-slate-900 dark:text-white text-sm font-medium text-right tabular-nums">- {formatNaira(result.vat.inputVAT)}</p>
                </div>
              </div>
              <div className="bg-primary/5 p-4 flex justify-between items-center">
                <p className="text-slate-900 dark:text-white text-sm font-bold">Net VAT Payable</p>
                <p className="text-slate-900 dark:text-white text-base font-bold tabular-nums">{formatNaira(result.vat.netVAT)}</p>
              </div>
            </div>
          </div>
        )}

        <div className="h-8"></div>

        {/* Buttons */}
        <div className="w-full p-4 mb-4">
          <div className="flex gap-4 max-w-md mx-auto">
            <button
              onClick={async () => {
                if (navigator.share) {
                  try {
                    await navigator.share({
                      title: 'Tax Calculation Summary',
                      text: `My tax calculation: ${formatNaira(result.totalTaxLiability)} total tax payable for ${result.state} as ${result.profile}.`,
                      url: window.location.href,
                    });
                  } catch (err) {
                    console.log('Share cancelled');
                  }
                } else {
                  // Fallback: copy to clipboard
                  const text = `Tax Summary\n\nTotal Tax Payable: ${formatNaira(result.totalTaxLiability)}\nState: ${result.state}\nProfile: ${result.profile}\n\nCalculated with Finiva Tax Calculator`;
                  navigator.clipboard.writeText(text);
                  alert('Summary copied to clipboard!');
                }
              }}
              className="flex-1 bg-white dark:bg-card hover:bg-gray-50 dark:hover:bg-white/10 text-slate-900 dark:text-white font-bold py-3 px-4 rounded-xl border border-gray-200 dark:border-white/10 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">share</span>
              Share
            </button>
            <button
              onClick={() => {
                // Generate a simple text-based summary for download
                const content = `
FINIVA TAX CALCULATION SUMMARY
================================

Generated: ${new Date().toLocaleDateString()}

TOTAL TAX PAYABLE: ${formatNaira(result.totalTaxLiability)}

Details:
- State: ${result.state}
- Profile: ${result.profile?.replace('-', ' ')}

${result.pit ? `PERSONAL INCOME TAX (PIT)
- Gross Income: ${formatNaira(result.pit.grossIncome)}
- Total Deductions: ${formatNaira(result.pit.totalDeductions)}
- Taxable Income: ${formatNaira(result.pit.taxableIncome)}
- Tax Amount: ${formatNaira(result.pit.totalTax)}
` : ''}
${result.cit ? `CORPORATE INCOME TAX (CIT)
- Total Revenue: ${formatNaira(result.cit.totalRevenue)}
- Taxable Profit: ${formatNaira(result.cit.taxableProfit)}
- Tax Amount: ${formatNaira(result.cit.totalTax)}
` : ''}
${result.vat ? `VALUE ADDED TAX (VAT)
- Output VAT: ${formatNaira(result.vat.outputVAT)}
- Input VAT: ${formatNaira(result.vat.inputVAT)}
- Net VAT: ${formatNaira(result.vat.netVAT)}
` : ''}
================================
Calculated with Finiva Tax Calculator
                `.trim();

                const blob = new Blob([content], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `tax_summary_${new Date().toISOString().split('T')[0]}.txt`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
              }}
              className="flex-[2] bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(0,135,81,0.3)] transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              Download PDF
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-200 dark:border-white/5 z-50">
        <div className="flex justify-between items-center px-2 py-3 pb-6">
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
          <button className="flex flex-col items-center gap-1 p-2 min-w-[60px] text-gray-400 dark:text-gray-500 hover:text-primary dark:hover:text-primary transition-colors" onClick={() => navigate('/education')}>
            <span className="material-symbols-outlined text-[24px]">school</span>
            <span className="text-[10px] font-medium">Resources</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
