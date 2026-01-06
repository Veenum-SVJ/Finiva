import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CountUp } from '@/components/ui/count-up';
import {
  calculatePIT,
  calculateCIT,
  calculateVAT,
  calculateWHT,
  calculateCGT,
  formatNaira,
  getTaxBandLabel,
} from '@/utils/taxCalculations';
import { saveCalculation } from '@/utils/storage';
import { LEGAL_REFERENCES, getStateTaxInfo } from '@/utils/legalReferences';
import { WHT_PAYMENT_TYPES, type TaxCalculationResult, type UserProfile } from '@/types/tax';
import { ArrowLeft, Info, Save, CheckCircle2 } from 'lucide-react';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState<TaxCalculationResult | null>(null);
  const [saved, setSaved] = useState(false);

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
          annualRent: empData.annualRent,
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
          annualRent: selfData.annualRent,
          nhf: selfData.nhf,
          nhis: selfData.nhis,
          pension: selfData.pension,
          pensionContributions: 0,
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
  }, [location.state, navigate]);

  const handleSave = () => {
    if (result) {
      saveCalculation(result);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  if (!result) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => navigate('/calculator')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Calculator
          </Button>
          <Button onClick={handleSave} disabled={saved}>
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Calculation
              </>
            )}
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Tax Calculation Results</h1>
          <p className="text-muted-foreground">
            Calculated on {new Date(result.calculatedAt).toLocaleDateString('en-NG', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Total Tax Summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="mb-8 border-primary">
            <CardHeader>
              <CardTitle className="text-2xl">Total Tax Liability</CardTitle>
              <CardDescription>Your total tax obligation for the year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">
                ₦<CountUp value={result.totalTaxLiability} duration={2} decimals={2} />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Personal Income Tax */}
        {result.pit && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Personal Income Tax (PIT)</CardTitle>
              <CardDescription>Breakdown of your personal income tax with CRA calculation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Section A: Tax Calculation Breakdown */}
              <div>
                <h3 className="text-lg font-bold mb-4 text-primary">A. Tax Calculation Breakdown</h3>
                
                {/* Step 1: Annual Gross Income */}
                <div className="mb-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Step 1: Annual Gross Income</p>
                  <p className="text-2xl font-bold">{formatNaira(result.pit.grossIncome)}</p>
                </div>

                {/* Step 2: Consolidated Relief Allowance (CRA) Calculation */}
                <div className="mb-4 p-4 bg-primary/5 border-2 border-primary/20 rounded-lg">
                  <p className="text-sm font-bold text-primary mb-3">Step 2: Consolidated Relief Allowance (CRA) Calculation</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">• Fixed Relief:</p>
                      <p className="font-semibold">{formatNaira(result.pit.cra.fixedAmount)}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">• 20% of Gross Income:</p>
                      <p className="font-semibold">{formatNaira(result.pit.cra.percentageAmount)}</p>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between items-center bg-primary/10 p-2 rounded">
                      <p className="font-bold text-primary">Total CRA:</p>
                      <p className="text-xl font-bold text-primary">{formatNaira(result.pit.cra.totalCRA)}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 italic">
                    Formula: CRA = ₦200,000 + (20% × Gross Income)
                  </p>
                </div>

                {/* Step 3: Other Reliefs (if any) */}
                {(result.pit.reliefs.pension > 0 || result.pit.reliefs.nhf > 0 || 
                  result.pit.reliefs.nhis > 0 || result.pit.reliefs.rent > 0) && (
                  <div className="mb-4 p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium text-muted-foreground mb-3">Additional Reliefs Applied:</p>
                    <div className="space-y-2 ml-4">
                      {result.pit.reliefs.pension > 0 && (
                        <div className="flex justify-between items-center">
                          <p className="text-sm">• Pension Contributions:</p>
                          <p className="font-semibold">{formatNaira(result.pit.reliefs.pension)}</p>
                        </div>
                      )}
                      {result.pit.reliefs.nhf > 0 && (
                        <div className="flex justify-between items-center">
                          <p className="text-sm">• NHF Contributions:</p>
                          <p className="font-semibold">{formatNaira(result.pit.reliefs.nhf)}</p>
                        </div>
                      )}
                      {result.pit.reliefs.nhis > 0 && (
                        <div className="flex justify-between items-center">
                          <p className="text-sm">• NHIS Contributions:</p>
                          <p className="font-semibold">{formatNaira(result.pit.reliefs.nhis)}</p>
                        </div>
                      )}
                      {result.pit.reliefs.rent > 0 && (
                        <div className="flex justify-between items-center">
                          <p className="text-sm">• Rent Relief (20% of rent, max ₦500k):</p>
                          <p className="font-semibold">{formatNaira(result.pit.reliefs.rent)}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Taxable Income */}
                <div className="mb-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Step 3: Taxable Income</p>
                  <p className="text-sm text-muted-foreground mb-2">
                    (Gross Income - Total Deductions)
                  </p>
                  <p className="text-2xl font-bold text-primary">{formatNaira(result.pit.taxableIncome)}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Total Deductions: {formatNaira(result.pit.totalDeductions)}
                  </p>
                </div>

                {/* Step 5: Tax Payable */}
                <div className="p-4 bg-primary/10 border-2 border-primary rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Step 4: Tax Payable</p>
                  <p className="text-3xl font-bold text-primary">{formatNaira(result.pit.totalTax)}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Monthly PAYE: {formatNaira(result.pit.monthlyTax)}
                  </p>
                </div>
              </div>

              <Separator />

              {/* Section B: User Explanation */}
              <div className="p-4 bg-accent/50 rounded-lg border-l-4 border-primary">
                <h3 className="text-lg font-bold mb-3 text-primary">B. Understanding Your CRA Benefit</h3>
                <p className="text-sm leading-relaxed">
                  Your <strong>Consolidated Relief Allowance (CRA)</strong> of{' '}
                  <strong className="text-primary">{formatNaira(result.pit.cra.totalCRA)}</strong> has been 
                  deducted from your gross income. This reduces your taxable income from{' '}
                  <strong>{formatNaira(result.pit.grossIncome)}</strong> to{' '}
                  <strong className="text-primary">{formatNaira(result.pit.taxableIncome)}</strong>, 
                  thereby lowering your overall tax liability.
                </p>
                <p className="text-xs text-muted-foreground mt-3 italic">
                  The CRA is a mandatory relief under Nigerian PAYE rules, calculated as ₦200,000 plus 20% of your annual gross income.
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Net Pay</p>
                  <p className="text-lg font-semibold">{formatNaira(result.pit.monthlyNetPay)}</p>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">Tax Bands Applied</h4>
                <div className="space-y-2">
                  {result.pit.taxBands.map((band, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">{getTaxBandLabel(band.min, band.max)}</p>
                        <p className="text-sm text-muted-foreground">Rate: {band.rate}%</p>
                      </div>
                      <p className="font-semibold">{formatNaira(band.amount)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">Reliefs Summary</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground">CRA (Consolidated Relief)</p>
                    <p className="font-bold text-primary">{formatNaira(result.pit.cra.totalCRA)}</p>
                  </div>
                  {result.pit.reliefs.pension > 0 && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Pension</p>
                      <p className="font-semibold">{formatNaira(result.pit.reliefs.pension)}</p>
                    </div>
                  )}
                  {result.pit.reliefs.nhf > 0 && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">NHF</p>
                      <p className="font-semibold">{formatNaira(result.pit.reliefs.nhf)}</p>
                    </div>
                  )}
                  {result.pit.reliefs.nhis > 0 && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">NHIS</p>
                      <p className="font-semibold">{formatNaira(result.pit.reliefs.nhis)}</p>
                    </div>
                  )}
                  {result.pit.reliefs.rent > 0 && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Rent Relief {result.pit.reliefs.rentCapped && '(Capped)'}
                      </p>
                      <p className="font-semibold">{formatNaira(result.pit.reliefs.rent)}</p>
                      {result.pit.reliefs.rentCapped && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Capped at ₦500,000 (2025 Tax Act)
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {result.pit.taxPlanningTips && result.pit.taxPlanningTips.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-3">💡 Tax Planning Tips</h4>
                    <div className="space-y-2">
                      {result.pit.taxPlanningTips.map((tip, index) => (
                        <Alert key={index}>
                          <AlertDescription>{tip}</AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <Accordion type="single" collapsible>
                <AccordionItem value="legal">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Legal References
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-semibold">{LEGAL_REFERENCES.PIT_EXEMPTION.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {LEGAL_REFERENCES.PIT_EXEMPTION.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {LEGAL_REFERENCES.PIT_EXEMPTION.source} - {LEGAL_REFERENCES.PIT_EXEMPTION.section}
                      </p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-semibold">{LEGAL_REFERENCES.PIT_BANDS.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {LEGAL_REFERENCES.PIT_BANDS.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {LEGAL_REFERENCES.PIT_BANDS.source} - {LEGAL_REFERENCES.PIT_BANDS.section}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        )}

        {/* Corporate Income Tax */}
        {result.cit && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Corporate Income Tax (CIT)</CardTitle>
              <CardDescription>Breakdown of your corporate tax liability (2025 Tax Act)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.cit.qualifiesForExemption && (
                <Alert>
                  <AlertDescription>
                    <strong>✓ Small Business Exemption Applies</strong><br />
                    Your business qualifies for full exemption from CIT, CGT, and Development Levy under the 2025 Tax Act 
                    (revenue below ₦50-100M AND assets below ₦250M).
                  </AlertDescription>
                </Alert>
              )}

              {!result.cit.qualifiesForExemption && result.cit.isSmallBusiness && (
                <Alert>
                  <AlertDescription>
                    <strong>Note:</strong> Your revenue is below ₦50M, but you may not qualify for full exemption 
                    if your total assets exceed ₦250M. Both conditions must be met.
                  </AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cit.totalRevenue)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Expenses</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cit.totalExpenses)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Taxable Profit</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cit.taxableProfit)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Corporate Tax (30%)</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cit.corporateTax)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Development Levy (4%)</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cit.developmentLevy)}</p>
                </div>
                {result.cit.globalMinimumTopUp && result.cit.globalMinimumTopUp > 0 && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">Global Minimum Tax (15%)</p>
                      <p className="text-lg font-semibold">{formatNaira(result.cit.globalMinimumTax || 0)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Top-Up Tax</p>
                      <p className="text-lg font-semibold text-destructive">{formatNaira(result.cit.globalMinimumTopUp)}</p>
                    </div>
                  </>
                )}
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Total CIT</p>
                  <p className="text-2xl font-bold text-primary">{formatNaira(result.cit.totalTax)}</p>
                </div>
              </div>

              {result.cit.globalMinimumTopUp && result.cit.globalMinimumTopUp > 0 && (
                <Alert>
                  <AlertDescription>
                    <strong>Global Minimum Tax Applied:</strong> As part of a multinational group, 
                    your effective tax rate was below 15%. A top-up tax of {formatNaira(result.cit.globalMinimumTopUp)} 
                    has been applied to meet the global minimum standard.
                  </AlertDescription>
                </Alert>
              )}

              <Accordion type="single" collapsible>
                <AccordionItem value="legal">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Legal References
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-semibold">{LEGAL_REFERENCES.CIT_RATE.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {LEGAL_REFERENCES.CIT_RATE.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {LEGAL_REFERENCES.CIT_RATE.source} - {LEGAL_REFERENCES.CIT_RATE.section}
                      </p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-semibold">{LEGAL_REFERENCES.DEVELOPMENT_LEVY.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {LEGAL_REFERENCES.DEVELOPMENT_LEVY.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {LEGAL_REFERENCES.DEVELOPMENT_LEVY.source} - {LEGAL_REFERENCES.DEVELOPMENT_LEVY.section}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        )}

        {/* VAT */}
        {result.vat && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Value Added Tax (VAT)</CardTitle>
              <CardDescription>Your VAT position for the period</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Output VAT</p>
                  <p className="text-lg font-semibold">{formatNaira(result.vat.outputVAT)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Input VAT</p>
                  <p className="text-lg font-semibold">{formatNaira(result.vat.inputVAT)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Net VAT</p>
                  <p className="text-lg font-semibold text-primary">{formatNaira(Math.abs(result.vat.netVAT))}</p>
                </div>
              </div>

              {result.vat.isRefundable ? (
                <Alert>
                  <AlertDescription>
                    Your input VAT exceeds output VAT. You may be eligible for a refund of {formatNaira(Math.abs(result.vat.netVAT))}.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert>
                  <AlertDescription>
                    You owe {formatNaira(result.vat.netVAT)} in VAT for this period.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        )}

        {/* WHT */}
        {result.wht && result.wht.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Withholding Tax (WHT)</CardTitle>
              <CardDescription>WHT deductions on payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.wht.map((wht, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{wht.paymentType}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatNaira(wht.amount)} @ {wht.rate}%
                      </p>
                    </div>
                    <p className="font-semibold">{formatNaira(wht.whtAmount)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* CGT */}
        {result.cgt && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Capital Gains Tax (CGT)</CardTitle>
              <CardDescription>Tax on capital gains from asset disposal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Purchase Price</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cgt.purchasePrice)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sale Price</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cgt.salePrice)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Improvements</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cgt.improvements)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Capital Gain</p>
                  <p className="text-lg font-semibold">{formatNaira(result.cgt.capitalGain)}</p>
                </div>
              </div>

              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-muted-foreground">CGT Due (30%)</p>
                <p className="text-2xl font-bold text-primary">{formatNaira(result.cgt.cgtAmount)}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* State Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>State-Specific Information</CardTitle>
            <CardDescription>{result.state} State</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <Info className="w-4 h-4" />
              <AlertDescription>{getStateTaxInfo(result.state)}</AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={() => navigate('/calculator')}>
            New Calculation
          </Button>
          <Button onClick={() => navigate('/history')}>
            View History
          </Button>
        </div>
      </div>
    </div>
  );
}
