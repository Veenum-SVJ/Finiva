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

// 2026 Nigerian Personal Income Tax Bands
const PIT_BANDS = [
  { min: 0, max: 800000, rate: 0 }, // First 800,000 exempt
  { min: 800000, max: 1500000, rate: 15 },
  { min: 1500000, max: 3000000, rate: 18 },
  { min: 3000000, max: 5000000, rate: 21 },
  { min: 5000000, max: 10000000, rate: 23 },
  { min: 10000000, max: null, rate: 25 },
];

// Corporate tax rates
const CORPORATE_TAX_RATE = 30; // 30%
const DEVELOPMENT_LEVY_RATE = 4; // 4% on profit
const SMALL_BUSINESS_THRESHOLD = 25000000; // 25 million NGN

// VAT rate
const VAT_RATE = 7.5; // 7.5%

// CGT rate and threshold
const CGT_RATE = 30; // 30%
const CGT_THRESHOLD = 0; // No threshold, all gains taxable

// Rent relief percentage
const RENT_RELIEF_RATE = 20; // 20% of annual rent

/**
 * Calculate Personal Income Tax (PIT) for employees and self-employed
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

  // Calculate reliefs
  const pensionRelief = isEmployee 
    ? (input as EmployeeInput).pensionContributions || 0 
    : (input as SelfEmployedInput).pension || 0;
  const nhfRelief = input.nhf || 0;
  const nhisRelief = input.nhis || 0;
  const rentRelief = (input.annualRent || 0) * (RENT_RELIEF_RATE / 100);

  const totalDeductions = pensionRelief + nhfRelief + nhisRelief + rentRelief;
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

  return {
    grossIncome,
    totalDeductions,
    taxableIncome,
    taxBands,
    totalTax,
    reliefs: {
      pension: pensionRelief,
      nhf: nhfRelief,
      nhis: nhisRelief,
      rent: rentRelief,
    },
  };
}

/**
 * Calculate Corporate Income Tax (CIT)
 */
export function calculateCIT(input: BusinessInput): CITResult {
  const totalRevenue = input.totalRevenue;
  const totalExpenses =
    input.costOfSales +
    input.operatingExpenses +
    input.debtInterest;

  const taxableProfit = Math.max(0, totalRevenue - totalExpenses);

  // Check if small business exemption applies
  const isSmallBusiness = totalRevenue < SMALL_BUSINESS_THRESHOLD;

  let corporateTax = 0;
  let developmentLevy = 0;

  if (!isSmallBusiness && taxableProfit > 0) {
    corporateTax = (taxableProfit * CORPORATE_TAX_RATE) / 100;
    developmentLevy = (taxableProfit * DEVELOPMENT_LEVY_RATE) / 100;
  }

  const totalTax = corporateTax + developmentLevy;

  return {
    totalRevenue,
    totalExpenses,
    taxableProfit,
    corporateTax,
    developmentLevy,
    totalTax,
    isSmallBusiness,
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
