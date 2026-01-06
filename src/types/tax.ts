// User profile types
export type UserProfile = 'employee' | 'self-employed' | 'small-business' | 'corporation';

// Nigerian states
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
] as const;

export type NigerianState = typeof NIGERIAN_STATES[number];

// Employee input data
export interface EmployeeInput {
  annualSalary: number;
  allowances: number;
  bonuses: number;
  pensionContributions: number;
  nhf: number;
  nhis: number;
  annualRent: number;
}

// Self-employed input data
export interface SelfEmployedInput {
  grossRevenue: number;
  businessExpenses: number;
  annualRent: number;
  nhf: number;
  nhis: number;
  pension: number;
}

// Business input data
export interface BusinessInput {
  totalRevenue: number;
  costOfSales: number;
  operatingExpenses: number;
  capitalSpending: number;
  assetSales: number;
  debtInterest: number;
  vatCollected: number;
  vatPaid: number;
  totalAssets?: number; // For small business exemption check
  isGlobalGroup?: boolean; // For global minimum tax
  globalRevenue?: number; // For global minimum tax
}

// WHT payment types
export const WHT_PAYMENT_TYPES = [
  { value: 'professional-services', label: 'Professional Services', rate: 5 },
  { value: 'consultancy', label: 'Consultancy', rate: 5 },
  { value: 'technical-services', label: 'Technical Services', rate: 5 },
  { value: 'management-services', label: 'Management Services', rate: 5 },
  { value: 'rent', label: 'Rent', rate: 10 },
  { value: 'dividend', label: 'Dividend', rate: 10 },
  { value: 'interest', label: 'Interest', rate: 10 },
  { value: 'royalty', label: 'Royalty', rate: 10 },
  { value: 'construction', label: 'Construction', rate: 5 },
  { value: 'contract', label: 'Contract', rate: 5 },
] as const;

export interface WHTInput {
  paymentType: string;
  amount: number;
}

// CGT input data
export interface CGTInput {
  assetPurchasePrice: number;
  assetSalePrice: number;
  improvementCosts: number;
}

// Tax band structure
export interface TaxBand {
  min: number;
  max: number | null;
  rate: number;
  amount: number;
}

// Personal Income Tax calculation result
export interface PITResult {
  grossIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  taxBands: TaxBand[];
  totalTax: number;
  monthlyTax: number; // For PAYE
  monthlyNetPay: number; // For employees
  cra: {
    fixedAmount: number; // Fixed ₦200,000
    percentageAmount: number; // 20% of gross income
    totalCRA: number; // Total CRA
  };
  reliefs: {
    pension: number;
    nhf: number;
    nhis: number;
    rent: number;
    rentCapped: boolean; // If rent relief was capped at ₦500k
  };
  taxPlanningTips: string[]; // Suggestions to reduce tax
}

// Corporate Income Tax calculation result
export interface CITResult {
  totalRevenue: number;
  totalExpenses: number;
  taxableProfit: number;
  corporateTax: number;
  developmentLevy: number;
  totalTax: number;
  isSmallBusiness: boolean;
  qualifiesForExemption: boolean;
  globalMinimumTax?: number;
  globalMinimumTopUp?: number;
}

// VAT calculation result
export interface VATResult {
  outputVAT: number;
  inputVAT: number;
  netVAT: number;
  isRefundable: boolean;
}

// WHT calculation result
export interface WHTResult {
  paymentType: string;
  amount: number;
  rate: number;
  whtAmount: number;
}

// CGT calculation result
export interface CGTResult {
  purchasePrice: number;
  salePrice: number;
  improvements: number;
  capitalGain: number;
  cgtAmount: number;
  isExempt: boolean;
}

// Complete tax calculation result
export interface TaxCalculationResult {
  profile: UserProfile;
  state: NigerianState;
  pit?: PITResult;
  cit?: CITResult;
  vat?: VATResult;
  wht?: WHTResult[];
  cgt?: CGTResult;
  totalTaxLiability: number;
  calculatedAt: string;
}

// Calculation history item
export interface CalculationHistory {
  id: string;
  result: TaxCalculationResult;
  timestamp: number;
}

// User settings
export interface UserSettings {
  profile: UserProfile | null;
  state: NigerianState | null;
  darkMode: boolean;
}

// Filing reminder
export interface FilingReminder {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  category: 'pit' | 'cit' | 'vat' | 'wht' | 'general';
  isRecurring: boolean;
}

// Legal reference
export interface LegalReference {
  title: string;
  description: string;
  source: string;
  section?: string;
}
