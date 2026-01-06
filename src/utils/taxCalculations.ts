import type {
  EmployeeInput,
  SelfEmployedInput,
  BusinessInput,
  WHTInput,
  CGTInput,
  PITResult,
  CITResult,
  VATResult,
  WHTResult,
  CGTResult,
  TaxBand,
} from '@/types/tax';

// 2025 Nigerian Tax Act - Personal Income Tax Bands
const PIT_BANDS = [
  { min: 0, max: 800000, rate: 0 }, // First 800,000 exempt
  { min: 800000, max: 1500000, rate: 15 },
  { min: 1500000, max: 3000000, rate: 18 },
  { min: 3000000, max: 5000000, rate: 21 },
  { min: 5000000, max: 10000000, rate: 23 },
  { min: 10000000, max: null, rate: 25 },
];

// Corporate tax rates (2025 Tax Act)
const CORPORATE_TAX_RATE = 30; // 30%
const DEVELOPMENT_LEVY_RATE = 4; // 4% on profit
const SMALL_BUSINESS_REVENUE_THRESHOLD = 50000000; // 50 million NGN (can be up to 100M)
const SMALL_BUSINESS_ASSETS_THRESHOLD = 250000000; // 250 million NGN
const GLOBAL_MINIMUM_TAX_RATE = 15; // 15% for large groups

// VAT rate
const VAT_RATE = 7.5; // 7.5%

// CGT rate (2025 Tax Act)
const CGT_RATE = 30; // 30%
const CGT_THRESHOLD = 0; // No threshold, all gains taxable

// Consolidated Relief Allowance (CRA) - Official PAYE Formula
const CRA_FIXED_AMOUNT = 200000; // Fixed ₦200,000
const CRA_PERCENTAGE = 20; // 20% of Annual Gross Income

// Rent relief (2025 Tax Act)
const RENT_RELIEF_RATE = 20; // 20% of annual rent
const RENT_RELIEF_CAP = 500000; // Maximum ₦500,000 relief

// Standard contribution rates (2025 Tax Act)
const PENSION_RATE = 8; // 8% of basic salary
const NHF_RATE = 2.5; // 2.5% of basic salary

// Stamp duty
const STAMP_DUTY_STANDARD = 1000; // ₦1,000 on contracts

/**
 * Calculate Personal Income Tax (PIT) for employees and self-employed
 * Updated for 2025 Tax Act with proper CRA calculation
 */
export function calculatePIT(
  input: EmployeeInput | SelfEmployedInput,
  isEmployee: boolean
): PITResult {
  // Calculate gross income
  let grossIncome = 0;
  if (isEmployee) {
    const empInput = input as EmployeeInput;
    grossIncome = empInput.annualSalary + empInput.allowances + empInput.bonuses;
  } else {
    const selfInput = input as SelfEmployedInput;
    grossIncome = selfInput.grossRevenue - selfInput.businessExpenses;
  }

  // Calculate Consolidated Relief Allowance (CRA) - Official PAYE Formula
  // CRA = ₦200,000 + (20% of Annual Gross Income)
  const craPercentageAmount = (grossIncome * CRA_PERCENTAGE) / 100;
  const totalCRA = CRA_FIXED_AMOUNT + craPercentageAmount;

  // Calculate additional reliefs
  const pensionRelief = isEmployee 
    ? (input as EmployeeInput).pensionContributions || 0 
    : (input as SelfEmployedInput).pension || 0;
  const nhfRelief = input.nhf || 0;
  const nhisRelief = input.nhis || 0;
  
  // Rent relief with 2025 Act cap of ₦500,000
  const calculatedRentRelief = (input.annualRent || 0) * (RENT_RELIEF_RATE / 100);
  const rentRelief = Math.min(calculatedRentRelief, RENT_RELIEF_CAP);
  const rentCapped = calculatedRentRelief > RENT_RELIEF_CAP;

  // Total deductions = CRA + Other Reliefs
  const totalDeductions = totalCRA + pensionRelief + nhfRelief + nhisRelief + rentRelief;
  const taxableIncome = Math.max(0, grossIncome - totalDeductions);

  // Calculate tax by bands
  const taxBands: TaxBand[] = [];
  let totalTax = 0;
  let remainingIncome = taxableIncome;

  for (const band of PIT_BANDS) {
    if (remainingIncome <= 0) break;

    const bandMin = band.min;
    const bandMax = band.max || Number.POSITIVE_INFINITY;
    const bandWidth = bandMax - bandMin;

    const taxableInBand = Math.min(remainingIncome, bandWidth);
    const taxAmount = (taxableInBand * band.rate) / 100;

    if (taxableInBand > 0) {
      taxBands.push({
        min: bandMin,
        max: band.max,
        rate: band.rate,
        amount: taxAmount,
      });

      totalTax += taxAmount;
      remainingIncome -= taxableInBand;
    }
  }

  // Calculate monthly PAYE and net pay for employees
  const monthlyTax = totalTax / 12;
  const monthlyGross = grossIncome / 12;
  const monthlyDeductions = totalDeductions / 12;
  const monthlyNetPay = monthlyGross - monthlyDeductions - monthlyTax;

  // Generate tax planning tips
  const taxPlanningTips: string[] = [];
  
  if (pensionRelief < grossIncome * 0.08) {
    taxPlanningTips.push('Consider increasing pension contributions to 8% of salary for maximum relief');
  }
  
  if (nhfRelief === 0) {
    taxPlanningTips.push('NHF contributions (2.5% of salary) are fully tax-deductible');
  }
  
  if (nhisRelief === 0) {
    taxPlanningTips.push('NHIS contributions are fully tax-deductible');
  }
  
  if (input.annualRent && rentCapped) {
    taxPlanningTips.push('Your rent relief has been capped at ₦500,000 under the 2025 Tax Act');
  } else if (input.annualRent && rentRelief === 0) {
    taxPlanningTips.push('Claim 20% of your annual rent (up to ₦500,000) as tax relief');
  }

  if (taxableIncome > 800000 && totalDeductions < grossIncome * 0.15) {
    taxPlanningTips.push('Maximize allowable deductions to reduce your taxable income');
  }

  return {
    grossIncome,
    totalDeductions,
    taxableIncome,
    taxBands,
    totalTax,
    monthlyTax,
    monthlyNetPay,
    cra: {
      fixedAmount: CRA_FIXED_AMOUNT,
      percentageAmount: craPercentageAmount,
      totalCRA,
    },
    reliefs: {
      pension: pensionRelief,
      nhf: nhfRelief,
      nhis: nhisRelief,
      rent: rentRelief,
      rentCapped,
    },
    taxPlanningTips,
  };
}

/**
 * Calculate Corporate Income Tax (CIT)
 * Updated for 2025 Tax Act with new exemption thresholds
 */
export function calculateCIT(input: BusinessInput): CITResult {
  const totalRevenue = input.totalRevenue;
  const totalExpenses =
    input.costOfSales +
    input.operatingExpenses +
    input.debtInterest;

  const taxableProfit = Math.max(0, totalRevenue - totalExpenses);

  // Check if small business exemption applies (2025 Tax Act)
  // Revenue < ₦50-100M AND Assets < ₦250M = No CIT, No CGT, No Development Levy
  const totalAssets = input.totalAssets || 0;
  const qualifiesForExemption = 
    totalRevenue < SMALL_BUSINESS_REVENUE_THRESHOLD && 
    totalAssets < SMALL_BUSINESS_ASSETS_THRESHOLD;
  
  const isSmallBusiness = totalRevenue < SMALL_BUSINESS_REVENUE_THRESHOLD;

  let corporateTax = 0;
  let developmentLevy = 0;
  let globalMinimumTax = 0;
  let globalMinimumTopUp = 0;

  if (!qualifiesForExemption && taxableProfit > 0) {
    corporateTax = (taxableProfit * CORPORATE_TAX_RATE) / 100;
    developmentLevy = (taxableProfit * DEVELOPMENT_LEVY_RATE) / 100;
  }

  // Check for global minimum tax (15% for large groups)
  if (input.isGlobalGroup && input.globalRevenue) {
    const effectiveTaxRate = totalRevenue > 0 ? ((corporateTax + developmentLevy) / taxableProfit) * 100 : 0;
    if (effectiveTaxRate < GLOBAL_MINIMUM_TAX_RATE) {
      globalMinimumTax = (taxableProfit * GLOBAL_MINIMUM_TAX_RATE) / 100;
      globalMinimumTopUp = globalMinimumTax - (corporateTax + developmentLevy);
    }
  }

  const totalTax = corporateTax + developmentLevy + globalMinimumTopUp;

  return {
    totalRevenue,
    totalExpenses,
    taxableProfit,
    corporateTax,
    developmentLevy,
    totalTax,
    isSmallBusiness,
    qualifiesForExemption,
    globalMinimumTax,
    globalMinimumTopUp,
  };
}

/**
 * Calculate Value Added Tax (VAT)
 */
export function calculateVAT(outputValue: number, inputValue: number): VATResult {
  const outputVAT = (outputValue * VAT_RATE) / 100;
  const inputVAT = (inputValue * VAT_RATE) / 100;
  const netVAT = outputVAT - inputVAT;

  return {
    outputVAT,
    inputVAT,
    netVAT,
    isRefundable: netVAT < 0,
  };
}

/**
 * Calculate Withholding Tax (WHT)
 */
export function calculateWHT(input: WHTInput, rate: number): WHTResult {
  const whtAmount = (input.amount * rate) / 100;

  return {
    paymentType: input.paymentType,
    amount: input.amount,
    rate,
    whtAmount,
  };
}

/**
 * Calculate Capital Gains Tax (CGT)
 */
export function calculateCGT(input: CGTInput): CGTResult {
  const purchasePrice = input.assetPurchasePrice;
  const salePrice = input.assetSalePrice;
  const improvements = input.improvementCosts || 0;

  const capitalGain = Math.max(0, salePrice - purchasePrice - improvements);
  const isExempt = capitalGain <= CGT_THRESHOLD;
  const cgtAmount = isExempt ? 0 : (capitalGain * CGT_RATE) / 100;

  return {
    purchasePrice,
    salePrice,
    improvements,
    capitalGain,
    cgtAmount,
    isExempt,
  };
}

/**
 * Format currency in Nigerian Naira
 */
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}

/**
 * Get tax band label
 */
export function getTaxBandLabel(min: number, max: number | null): string {
  if (max === null) {
    return `Above ${formatNaira(min)}`;
  }
  return `${formatNaira(min)} - ${formatNaira(max)}`;
}

/**
 * Calculate stamp duty on contracts (2025 Tax Act)
 */
export function calculateStampDuty(): number {
  return STAMP_DUTY_STANDARD;
}

/**
 * Get standard pension contribution (8% of basic salary)
 */
export function calculateStandardPension(basicSalary: number): number {
  return (basicSalary * PENSION_RATE) / 100;
}

/**
 * Get standard NHF contribution (2.5% of basic salary)
 */
export function calculateStandardNHF(basicSalary: number): number {
  return (basicSalary * NHF_RATE) / 100;
}
