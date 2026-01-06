# CRA (Consolidated Relief Allowance) - Quick Reference

## What is CRA?

The Consolidated Relief Allowance (CRA) is a mandatory tax relief under Nigerian PAYE rules that reduces your taxable income.

## Formula

```
CRA = ₦200,000 + (20% × Annual Gross Income)
```

## Components

1. **Fixed Amount**: ₦200,000 (everyone gets this)
2. **Variable Amount**: 20% of your annual gross income
3. **Total CRA**: Sum of both amounts

## How It Works

### Step 1: Calculate Your Gross Income
- Employees: Salary + Allowances + Bonuses
- Self-Employed: Revenue - Business Expenses

### Step 2: Calculate CRA
- Fixed: ₦200,000
- Variable: Gross Income × 20%
- Total: Fixed + Variable

### Step 3: Calculate Taxable Income
- Taxable Income = Gross Income - CRA - Other Reliefs

### Step 4: Apply Tax Bands
- Tax is calculated on the reduced taxable income

## Quick Examples

### Example 1: ₦3M Annual Income
- Gross Income: ₦3,000,000
- Fixed CRA: ₦200,000
- 20% CRA: ₦600,000
- **Total CRA: ₦800,000**
- Taxable Income: ₦2,200,000

### Example 2: ₦6M Annual Income
- Gross Income: ₦6,000,000
- Fixed CRA: ₦200,000
- 20% CRA: ₦1,200,000
- **Total CRA: ₦1,400,000**
- Taxable Income: ₦4,600,000

### Example 3: ₦10M Annual Income
- Gross Income: ₦10,000,000
- Fixed CRA: ₦200,000
- 20% CRA: ₦2,000,000
- **Total CRA: ₦2,200,000**
- Taxable Income: ₦7,800,000

## Key Points

✅ **Automatic**: CRA is automatically calculated for all taxpayers
✅ **Mandatory**: Required under Nigerian PAYE rules
✅ **No Cap**: Unlike rent relief, CRA has no maximum limit
✅ **Universal**: Applies to employees, self-employed, and freelancers
✅ **Significant**: Can save hundreds of thousands in taxes

## In Finiva App

### Where to See CRA

1. **Results Page - Section A**: Detailed breakdown
   - Shows fixed amount (₦200,000)
   - Shows 20% calculation
   - Shows total CRA
   - Displays formula

2. **Results Page - Section B**: Plain-language explanation
   - Explains your CRA benefit
   - Shows before/after taxable income
   - Demonstrates tax savings

3. **Reliefs Summary**: CRA highlighted prominently
   - Shown alongside other reliefs
   - Primary color coding for emphasis

## Tax Savings

The higher your income, the more CRA saves you:

| Gross Income | CRA Amount | Approx. Tax Saved |
|--------------|------------|-------------------|
| ₦1M | ₦400,000 | ₦60,000 |
| ₦3M | ₦800,000 | ₦168,000 |
| ₦6M | ₦1,400,000 | ₦300,000 |
| ₦10M | ₦2,200,000 | ₦506,000 |
| ₦15M | ₦3,200,000 | ₦800,000 |

## Implementation Files

- **Calculation**: `/src/utils/taxCalculations.ts`
- **Types**: `/src/types/tax.ts`
- **Display**: `/src/pages/ResultsPage.tsx`
- **Documentation**: `/CRA_IMPLEMENTATION.md`

## Legal Reference

- **Source**: Nigerian PAYE Rules
- **Formula**: Official CRA calculation
- **Compliance**: 2025 Tax Act
- **Application**: All personal income tax

## Support

For detailed information, see:
- Full documentation: `CRA_IMPLEMENTATION.md`
- Tax calculation code: `src/utils/taxCalculations.ts`
- Results display: `src/pages/ResultsPage.tsx`
