# Nigerian Tax Calculator

A comprehensive tax calculation application for Nigerian citizens and businesses. Calculate your tax obligations accurately using the Nigeria Tax Act 2025 rules administered by the Nigeria Revenue Service (NRS).

## Features

### 🎯 User Profiles
- **Employee**: Salaried workers with PAYE deductions
- **Self-Employed**: Freelancers and independent contractors
- **Small Business**: Small business owners and entrepreneurs
- **Corporation**: Registered companies and corporations

### 💰 Tax Calculations
- **Personal Income Tax (PIT)**: Progressive tax bands with first ₦800,000 exempt
- **Corporate Income Tax (CIT)**: 30% corporate tax + 4% development levy
- **Value Added Tax (VAT)**: 7.5% with full input tax credit on goods and services
- **Withholding Tax (WHT)**: Various rates by payment type
- **Capital Gains Tax (CGT)**: 30% on capital gains
- **Global Minimum Tax**: 15% for large multinational groups

### 📊 Tax Features
- Detailed breakdown by tax type
- Tax band calculations with monthly PAYE for employees
- Relief calculations (Pension 8%, NHF 2.5%, NHIS, Rent capped at ₦500k)
- Small business exemption (revenue < ₦50-100M AND assets < ₦250M)
- VAT refund calculations with full input credit
- State-specific tax information
- Tax planning tips and suggestions

### 📚 Additional Features
- **History**: View and manage past calculations (stored locally with encryption)
- **Education**: Learn about Nigerian tax system and 2025 reforms
- **Reminders**: Important filing deadlines and dates
- **Settings**: Theme toggle, animations control, state selection
- **Legal References**: Tax law sources from Nigeria Tax Act 2025

### ✨ App Flow & Animations
- **Splash Screen**: Smooth logo fade-in animation on app launch
- **Onboarding**: 3-step guided setup with profile and state selection
- **Home Screen**: 4-button menu with scale animations
- **Calculation Flow**: Progressive disclosure with smooth transitions
- **Results**: Count-up animation for total tax display
- **History**: Slide-in animations for calculation cards
- **Settings**: Theme switching and animation preferences

## 2025 Tax Reforms

### Key Changes
- **Small Business Exemption**: Raised to ₦50-100M revenue + ₦250M assets (no CIT, CGT, or Development Levy)
- **Rent Relief Cap**: Maximum ₦500,000 relief
- **Minimum Tax**: Abolished under 2025 reforms
- **VAT Input Credit**: Full credit on both goods and services
- **Global Minimum Tax**: 15% for large multinational groups
- **Digital Tools**: Mandatory e-filing, e-invoicing, and Ombudsman system
- **NRS**: Federal Inland Revenue Service renamed to Nigeria Revenue Service

## Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Framer Motion** for animations
- **React Router** for navigation
- **Local Storage** for data persistence (encrypted)

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Run linter
pnpm lint
```

## App Flow

### First Launch
1. **Splash Screen** (2 seconds)
   - Logo fade-in animation
   - Automatic navigation to onboarding or home

2. **Onboarding** (First-time users only)
   - **Step 1**: Welcome message with continue button
   - **Step 2**: Profile selection with animated cards
   - **Step 3**: State selection with dropdown
   - Progress indicator at bottom

3. **Home Screen**
   - 4 main menu buttons with hover/tap animations:
     - Start Calculation
     - View Past Results
     - Tax Education
     - Settings

### Calculation Flow
1. Select profile and state (if not set)
2. Enter income/business information
3. Add reliefs and deductions
4. Review inputs
5. View animated results with count-up effect

### Results Display
- Total tax with count-up animation
- Expandable cards for each tax type
- Tax band breakdowns
- Applied reliefs
- Tax planning tips
- Legal references

## Usage Guide

### 1. First Time Setup
On first launch, complete the 3-step onboarding:
- Read welcome message
- Select your taxpayer profile
- Choose your state of residence

### 2. Start Calculation
From home screen, tap "Start Calculation":
- Enter your financial information
- Add applicable reliefs
- Review and calculate

### 3. View Results
Results page shows:
- **Total tax** with animated count-up
- **Monthly PAYE** and net pay (for employees)
- **Tax band** calculations
- **Applied reliefs** with rent cap notification
- **Tax planning tips**
- **Legal references** from Nigeria Tax Act 2025

### 4. Manage History
- View past calculations with slide-in animations
- Tap any card to view full details
- Delete individual calculations
- Clear all history

### 5. Customize Settings
- Change state selection
- Toggle light/dark theme
- Enable/disable animations
- Reset onboarding tutorial

## Tax Rules (2025 Tax Act)

### Personal Income Tax Bands
- First ₦800,000: **0%** (exempt)
- ₦800,001 - ₦1,500,000: **15%**
- ₦1,500,001 - ₦3,000,000: **18%**
- ₦3,000,001 - ₦5,000,000: **21%**
- ₦5,000,001 - ₦10,000,000: **23%**
- Above ₦10,000,000: **25%**

### Corporate Tax
- Standard rate: **30%**
- Development levy: **4%**
- Global minimum tax: **15%** (for large groups)
- Small business exemption: Revenue < ₦50-100M AND Assets < ₦250M
- Old minimum tax: **Abolished**

### VAT
- Standard rate: **7.5%**
- Input tax credit: **Full credit on goods and services**

### Reliefs
- Pension contributions: **8% of basic salary** (fully deductible)
- NHF contributions: **2.5% of basic salary** (fully deductible)
- NHIS contributions: Fully deductible
- Rent relief: 20% of annual rent, **capped at ₦500,000**

### Stamp Duty
- Standard contracts: **₦1,000**

## Data Privacy

- All data is stored locally on your device
- No data is sent to external servers
- Storage is encrypted for security
- No personal identifiers are collected
- You can clear your history at any time

## Filing Deadlines

### Personal Income Tax
- Annual returns: **March 31st**

### Corporate Income Tax
- Annual returns: **6 months after financial year end**

### VAT
- Monthly returns: **21st of following month**

### Withholding Tax
- Monthly remittance: **21 days after deduction**

## Support

For questions about Nigerian tax laws, consult:
- Nigeria Revenue Service (NRS) - formerly FIRS
- Your State Internal Revenue Service
- A qualified tax professional

## License

© 2026 Nigerian Tax Calculator. All rights reserved.

## Disclaimer

This calculator provides estimates based on the Nigeria Tax Act 2025. Results should be verified with official tax authorities. The calculator does not constitute professional tax advice. Consult a qualified tax professional for specific tax situations.
