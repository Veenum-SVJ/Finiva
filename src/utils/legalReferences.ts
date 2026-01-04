import type { LegalReference, FilingReminder } from '@/types/tax';

/**
 * Legal references for Nigerian tax laws (2025 Tax Act)
 */
export const LEGAL_REFERENCES: Record<string, LegalReference> = {
  // Personal Income Tax
  PIT_EXEMPTION: {
    title: 'First ₦800,000 Exemption',
    description:
      'The first ₦800,000 of annual income is exempt from personal income tax under the Nigeria Tax Act 2025.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 3(1)',
  },
  PIT_BANDS: {
    title: 'Progressive Tax Bands',
    description:
      'Income above ₦800,000 is taxed progressively at rates of 15%, 18%, 21%, 23%, and 25% depending on income level.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 4',
  },
  PENSION_RELIEF: {
    title: 'Pension Contribution Relief',
    description:
      'Contributions to approved pension schemes (standard rate 8% of basic salary) are fully deductible from gross income before tax calculation.',
    source: 'Pension Reform Act 2014 & Nigeria Tax Act 2025',
    section: 'Section 4(2)',
  },
  NHF_RELIEF: {
    title: 'National Housing Fund Relief',
    description:
      'Contributions to the National Housing Fund (NHF) at 2.5% of basic salary are fully tax-deductible.',
    source: 'National Housing Fund Act & Nigeria Tax Act 2025',
    section: 'Section 2',
  },
  NHIS_RELIEF: {
    title: 'Health Insurance Relief',
    description:
      'Contributions to the National Health Insurance Scheme (NHIS) are fully deductible from taxable income.',
    source: 'National Health Insurance Scheme Act & Nigeria Tax Act 2025',
    section: 'Section 7',
  },
  RENT_RELIEF: {
    title: 'Rent Relief with Cap',
    description:
      '20% of annual rent paid is allowed as a relief against taxable income, capped at a maximum of ₦500,000 under the 2025 reforms.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 33(1)(c)',
  },

  // Corporate Income Tax
  CIT_RATE: {
    title: 'Corporate Tax Rate',
    description:
      'Companies are taxed at 30% on their taxable profits under the Nigeria Tax Act 2025.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 40',
  },
  DEVELOPMENT_LEVY: {
    title: 'Development Levy',
    description:
      'A 4% development levy is charged on taxable profits in addition to corporate income tax.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 40A',
  },
  SMALL_BUSINESS_EXEMPTION: {
    title: 'Small Business Exemption (2025 Reforms)',
    description:
      'Businesses with annual turnover below ₦50-100 million AND total assets below ₦250 million are exempt from corporate income tax, capital gains tax, and development levy.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 23A',
  },
  MINIMUM_TAX_REMOVED: {
    title: 'Minimum Tax Abolished',
    description:
      'The old minimum tax requirement has been removed under the 2025 reforms, simplifying compliance for businesses.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 33',
  },
  GLOBAL_MINIMUM_TAX: {
    title: 'Global Minimum Tax (15%)',
    description:
      'Large multinational groups are subject to a 15% global minimum tax. If the effective tax rate is below 15%, a top-up tax applies.',
    source: 'Nigeria Tax Act 2025 & OECD Pillar Two',
    section: 'Section 40B',
  },
  LOSS_CARRYFORWARD: {
    title: 'Loss Carry Forward',
    description:
      'Business losses can be carried forward indefinitely to offset future profits.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 31',
  },

  // VAT
  VAT_RATE: {
    title: 'VAT Rate',
    description:
      'Value Added Tax is charged at 7.5% on taxable goods and services.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 4',
  },
  VAT_INPUT_CREDIT: {
    title: 'Full Input VAT Credit',
    description:
      'Businesses can claim full credit for VAT paid on inputs (both goods and services) against VAT collected on outputs under the 2025 reforms.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 10',
  },
  VAT_REFUND: {
    title: 'VAT Refund',
    description:
      'When input VAT exceeds output VAT, the excess is refundable to the taxpayer.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 11',
  },

  // Withholding Tax
  WHT_SERVICES: {
    title: 'WHT on Services',
    description:
      'Withholding tax at 5% applies to payments for professional, consultancy, technical, and management services.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 69',
  },
  WHT_RENT: {
    title: 'WHT on Rent',
    description:
      'Withholding tax at 10% applies to rental payments.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 69',
  },
  WHT_DIVIDEND: {
    title: 'WHT on Dividends',
    description:
      'Withholding tax at 10% applies to dividend payments.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 80',
  },

  // Capital Gains Tax
  CGT_RATE: {
    title: 'Capital Gains Tax Rate',
    description:
      'Capital gains from disposal of assets are taxed at 30% under the Nigeria Tax Act 2025.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 2',
  },
  CGT_COMPUTATION: {
    title: 'CGT Computation',
    description:
      'Capital gain is computed as sale price minus purchase price and improvement costs.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 3',
  },
  CGT_EXEMPTION: {
    title: 'CGT Exemption for Small Businesses',
    description:
      'Small businesses qualifying for the exemption (revenue < ₦50-100M, assets < ₦250M) pay no capital gains tax.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 23A',
  },

  // Stamp Duty
  STAMP_DUTY: {
    title: 'Stamp Duty on Contracts',
    description:
      'Standard stamp duty of ₦1,000 applies to contracts and agreements.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 89',
  },

  // Administration
  NRS_ESTABLISHMENT: {
    title: 'Nigeria Revenue Service (NRS)',
    description:
      'The Federal Inland Revenue Service (FIRS) has been renamed to Nigeria Revenue Service (NRS) under the Nigeria Revenue Service Act 2025.',
    source: 'Nigeria Revenue Service Act 2025',
    section: 'Section 1',
  },
  E_FILING: {
    title: 'Digital Tax Tools',
    description:
      'The 2025 reforms introduce mandatory e-filing, e-invoicing, and an Ombudsman system for taxpayer support and dispute resolution.',
    source: 'Nigeria Tax Act 2025',
    section: 'Section 95',
  },
};

/**
 * Filing reminders for 2026
 */
export const FILING_REMINDERS: FilingReminder[] = [
  {
    id: '1',
    title: 'Personal Income Tax Returns',
    description: 'Annual PIT returns must be filed by March 31st for the previous tax year.',
    dueDate: '2026-03-31',
    category: 'pit',
    isRecurring: true,
  },
  {
    id: '2',
    title: 'Corporate Income Tax Returns',
    description: 'Companies must file annual tax returns within 6 months of financial year end.',
    dueDate: '2026-06-30',
    category: 'cit',
    isRecurring: true,
  },
  {
    id: '3',
    title: 'VAT Returns - January',
    description: 'Monthly VAT returns must be filed by the 21st of the following month.',
    dueDate: '2026-02-21',
    category: 'vat',
    isRecurring: true,
  },
  {
    id: '4',
    title: 'VAT Returns - February',
    description: 'Monthly VAT returns must be filed by the 21st of the following month.',
    dueDate: '2026-03-21',
    category: 'vat',
    isRecurring: true,
  },
  {
    id: '5',
    title: 'VAT Returns - March',
    description: 'Monthly VAT returns must be filed by the 21st of the following month.',
    dueDate: '2026-04-21',
    category: 'vat',
    isRecurring: true,
  },
  {
    id: '6',
    title: 'WHT Remittance - Monthly',
    description: 'Withholding tax must be remitted within 21 days of deduction.',
    dueDate: '2026-02-21',
    category: 'wht',
    isRecurring: true,
  },
  {
    id: '7',
    title: 'Annual Tax Clearance Certificate',
    description: 'Obtain your Tax Clearance Certificate for the current year.',
    dueDate: '2026-03-31',
    category: 'general',
    isRecurring: true,
  },
  {
    id: '8',
    title: 'Development Levy Payment',
    description: 'Companies must pay the 4% development levy along with corporate tax.',
    dueDate: '2026-06-30',
    category: 'cit',
    isRecurring: true,
  },
];

/**
 * State-specific tax information
 */
export const STATE_TAX_INFO: Record<string, string> = {
  Lagos:
    'Lagos State charges Land Use Charge annually. Rates vary by property location and use.',
  FCT: 'FCT charges Ground Rent and other property-related levies. Contact FCT-IRS for details.',
  'Rivers':
    'Rivers State has specific provisions for oil and gas sector taxation. Consult Rivers State Board of Internal Revenue.',
  Kano: 'Kano State applies local government levies on businesses. Register with Kano State Internal Revenue Service.',
  Default:
    'Your state may have additional local taxes and levies. Contact your State Internal Revenue Service for details.',
};

/**
 * Get state-specific tax information
 */
export function getStateTaxInfo(state: string): string {
  return STATE_TAX_INFO[state] || STATE_TAX_INFO.Default;
}

/**
 * Get legal reference by key
 */
export function getLegalReference(key: string): LegalReference | null {
  return LEGAL_REFERENCES[key] || null;
}

/**
 * Get upcoming reminders (next 90 days)
 */
export function getUpcomingReminders(): FilingReminder[] {
  const now = new Date();
  const ninetyDaysLater = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  return FILING_REMINDERS.filter((reminder) => {
    const dueDate = new Date(reminder.dueDate);
    return dueDate >= now && dueDate <= ninetyDaysLater;
  }).sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
}
