# Flexible Earnings Calculation - Quick Reference

## What Was Built

A comprehensive earnings input system with three calculation modes that automatically converts between annual, monthly, and daily amounts.

## Three Calculation Modes

### 1. Annual Mode
- Input: Annual amount
- Auto-calculates: Monthly (÷12) and Daily (÷365)

### 2. Monthly Mode
- Input: Monthly amount
- Auto-calculates: Annual (×12) and Daily (Annual÷365)

### 3. Daily Mode
- Input: Daily rate + Days per month
- Auto-calculates: Annual (Daily × Days × 12) and Monthly (Annual÷12)
- Default: 22 working days per month

## Where It's Used

### Employee Profile
- Annual Salary
- Allowances
- Bonuses

### Self-Employed Profile
- Gross Revenue

### Small Business / Corporation Profile
- Total Revenue

## Key Features

✅ Mode selector dropdown
✅ Dynamic input fields
✅ Real-time auto-calculations
✅ Formatted currency display (₦)
✅ Conversion formulas shown
✅ Tooltip help text
✅ Responsive design
✅ Maintains precision for tax calculations

## User Flow

1. Select calculation mode (Annual/Monthly/Daily)
2. Enter amount(s)
3. View auto-calculated values
4. Annual value automatically used for tax calculation

## Technical Details

**Component**: `EarningsInput` (`/src/components/ui/earnings-input.tsx`)
**Integration**: `CalculatorPage.tsx`
**Output**: Always returns annual amount to parent component
**Precision**: 2 decimal places for display, full precision for calculations

## Example Usage

```tsx
<EarningsInput
  label="Annual Salary"
  value={annualSalary}
  onChange={setAnnualSalary}
  id="annualSalary"
  helpText="Your base salary. Choose annual, monthly, or daily calculation mode."
/>
```

## Benefits

- **Flexibility**: Input earnings in preferred format
- **Accuracy**: Automatic calculations reduce errors
- **Transparency**: See all conversions immediately
- **Education**: Understand period relationships
- **Convenience**: No external calculator needed

## Quality Assurance

✅ All lint checks pass
✅ TypeScript type safety
✅ Responsive design
✅ Accessibility compliant
✅ Comprehensive documentation

## Files

- **New**: `/src/components/ui/earnings-input.tsx`
- **Modified**: `/src/pages/CalculatorPage.tsx`
- **Documentation**: `/EARNINGS_CALCULATION_FEATURE.md`
