# Flexible Earnings Calculation Feature

## Overview
Implemented a comprehensive earnings calculation system that supports three distinct calculation modes (Annual, Monthly, Daily) with automatic conversions between all periods. This feature enhances the Finiva tax calculator by allowing users to input earnings in their preferred format.

## Core Features

### 1. Three Calculation Modes

#### Annual Mode
- **User Input**: Total Annual Amount (₦)
- **Auto-Calculations**:
  - Monthly = Annual ÷ 12
  - Daily = Annual ÷ 365
- **Use Case**: Users who know their yearly salary or total annual income

#### Monthly Mode
- **User Input**: Fixed Monthly Amount (₦)
- **Auto-Calculations**:
  - Annual = Monthly × 12
  - Daily = (Monthly × 12) ÷ 365
- **Use Case**: Users who receive fixed monthly payments

#### Daily Mode
- **User Inputs**:
  1. Daily Rate (₦)
  2. Days per Month (number)
- **Auto-Calculations**:
  - Annual = Daily Rate × Days per Month × 12
  - Monthly = Annual ÷ 12
- **Use Case**: Freelancers, contractors, or workers with daily rates
- **Default**: 22 working days per month (5-day work week)

### 2. Component Architecture

#### EarningsInput Component
**Location**: `/src/components/ui/earnings-input.tsx`

**Props**:
```typescript
interface EarningsInputProps {
  label: string;           // Display label for the input
  value: string;           // Current annual value (controlled)
  onChange: (value: string) => void;  // Callback with annual value
  id: string;              // Unique identifier
  placeholder?: string;    // Optional placeholder text
  helpText?: string;       // Optional tooltip help text
}
```

**Features**:
- Mode selector dropdown
- Dynamic input fields based on selected mode
- Real-time auto-calculation display
- Formatted currency display (₦ with 2 decimal places)
- Conversion formula display
- Tooltip with help text
- Responsive design

### 3. Integration Points

The EarningsInput component is integrated into:

#### Employee Profile
- **Annual Salary**: Base salary with flexible input modes
- **Allowances**: Housing, transport, and other taxable allowances
- **Bonuses**: Annual bonuses, 13th month salary, performance bonuses

#### Self-Employed Profile
- **Gross Revenue**: Total business income before expenses

#### Small Business / Corporation Profile
- **Total Revenue**: Total business revenue

### 4. User Experience Flow

1. **Select Calculation Mode**
   - User clicks dropdown to choose: Annual, Monthly, or Daily
   - Input fields update dynamically based on selection

2. **Enter Amount(s)**
   - Annual Mode: Enter single annual amount
   - Monthly Mode: Enter single monthly amount
   - Daily Mode: Enter daily rate + days per month

3. **View Auto-Calculations**
   - System automatically calculates other periods
   - Displays formatted values in real-time
   - Shows conversion formula at bottom

4. **Submit for Tax Calculation**
   - Annual value is automatically passed to parent component
   - All tax calculations use the annual amount
   - Maintains precision in backend calculations

## Technical Implementation

### Conversion Logic

```typescript
// Annual to Monthly and Daily
const monthly = annual / 12;
const daily = annual / 365;

// Monthly to Annual and Daily
const annual = monthly * 12;
const daily = (monthly * 12) / 365;

// Daily to Annual and Monthly
const annual = dailyRate * daysPerMonth * 12;
const monthly = annual / 12;
```

### Precision Handling
- **Display**: Rounded to 2 decimal places for currency
- **Calculations**: Full precision maintained in backend
- **Storage**: Annual amount stored as string to preserve precision
- **Formatting**: Uses `toLocaleString('en-NG')` for Nigerian currency format

### State Management
```typescript
const [mode, setMode] = useState<CalculationMode>('annual');
const [annualAmount, setAnnualAmount] = useState('');
const [monthlyAmount, setMonthlyAmount] = useState('');
const [dailyRate, setDailyRate] = useState('');
const [daysPerMonth, setDaysPerMonth] = useState('22');
```

### Auto-Calculation Effect
```typescript
useEffect(() => {
  // Calculate based on current mode
  // Update other period values
  // Pass annual value to parent
}, [mode, annualAmount, monthlyAmount, dailyRate, daysPerMonth, onChange]);
```

## UI/UX Design

### Visual Hierarchy
1. **Label with Help Icon**: Clear field identification with tooltip
2. **Mode Selector**: Prominent dropdown for calculation mode
3. **Input Card**: Highlighted area for active inputs
4. **Auto-Calculated Values**: Secondary display showing conversions
5. **Formula Display**: Educational text showing conversion logic

### Responsive Design
- **Desktop**: Full-width layout with side-by-side displays
- **Mobile**: Stacked layout with clear separation
- **Touch-Friendly**: Large tap targets for mobile users

### Accessibility
- Proper label associations
- Keyboard navigation support
- Screen reader friendly
- Clear visual feedback
- Tooltip help text

## Data Validation

### Input Validation
- **Type**: Number inputs only
- **Range**: Positive values only (enforced by type="number")
- **Format**: Decimal support for precise amounts
- **Required**: Fields must have values for calculation

### Error Prevention
- Default values provided (e.g., 22 days per month)
- Clear placeholder text
- Immediate visual feedback
- Conversion formulas displayed

## Use Cases & Examples

### Example 1: Employee with Monthly Salary
**Scenario**: Employee receives ₦500,000 per month
- Select "Monthly Amount" mode
- Enter: 500,000
- Auto-calculated:
  - Annual: ₦6,000,000.00
  - Daily: ₦16,438.36

### Example 2: Freelancer with Daily Rate
**Scenario**: Freelancer charges ₦50,000 per day, works 20 days/month
- Select "Daily Rate" mode
- Enter Daily Rate: 50,000
- Enter Days per Month: 20
- Auto-calculated:
  - Annual: ₦12,000,000.00
  - Monthly: ₦1,000,000.00

### Example 3: Business Owner with Annual Revenue
**Scenario**: Business generates ₦25,000,000 annually
- Select "Annual Amount" mode
- Enter: 25,000,000
- Auto-calculated:
  - Monthly: ₦2,083,333.33
  - Daily: ₦68,493.15

## Benefits

### For Users
1. **Flexibility**: Enter earnings in most convenient format
2. **Transparency**: See all period conversions immediately
3. **Accuracy**: Automatic calculations reduce manual errors
4. **Education**: Learn how annual/monthly/daily relate
5. **Convenience**: No need for external calculators

### For Tax Calculation
1. **Consistency**: All calculations use annual amounts
2. **Precision**: Full precision maintained in backend
3. **Validation**: Ensures valid numeric inputs
4. **Integration**: Seamless with existing tax engine

## Files Modified

1. **New Component**: `/src/components/ui/earnings-input.tsx`
   - Complete earnings input component with mode selection
   - Auto-calculation logic
   - Responsive UI with tooltips

2. **Updated**: `/src/pages/CalculatorPage.tsx`
   - Integrated EarningsInput for Employee profile (salary, allowances, bonuses)
   - Integrated EarningsInput for Self-Employed profile (gross revenue)
   - Integrated EarningsInput for Business/Corporation profile (total revenue)
   - Added Separator components for visual clarity
   - Updated descriptions to mention flexible calculation modes

## Testing Recommendations

### Functional Testing
- ✅ Test all three modes (Annual, Monthly, Daily)
- ✅ Verify auto-calculations are accurate
- ✅ Test mode switching with existing values
- ✅ Verify annual value passed to parent component
- ✅ Test with various numeric inputs (integers, decimals)
- ✅ Test edge cases (zero, very large numbers)

### UI Testing
- ✅ Verify responsive design on mobile/desktop
- ✅ Test tooltip display and content
- ✅ Verify currency formatting
- ✅ Test keyboard navigation
- ✅ Verify visual feedback on interactions

### Integration Testing
- ✅ Verify tax calculations use correct annual amounts
- ✅ Test with all user profiles (Employee, Self-Employed, Business, Corporation)
- ✅ Verify results page shows correct calculations
- ✅ Test save/load functionality with history

## Future Enhancements

### Potential Improvements
1. **Leap Year Support**: Adjust daily calculations for leap years (366 days)
2. **Custom Work Patterns**: Allow custom annual working days
3. **Multiple Currencies**: Support for other currencies beyond Naira
4. **Preset Templates**: Common work patterns (5-day week, 6-day week, etc.)
5. **Calculation History**: Show previous mode selections
6. **Bulk Import**: Import multiple earnings entries from CSV
7. **Comparison View**: Side-by-side comparison of different scenarios

### Advanced Features
1. **Hourly Rate Mode**: Add hourly rate calculation option
2. **Weekly Mode**: Add weekly calculation mode
3. **Quarterly Mode**: Add quarterly calculation mode
4. **Variable Rates**: Support for varying rates throughout the year
5. **Seasonal Adjustments**: Handle seasonal business patterns

## Conversion Formula Reference

### Standard Conversions
```
Annual to Monthly: Annual ÷ 12
Annual to Daily: Annual ÷ 365
Monthly to Annual: Monthly × 12
Monthly to Daily: (Monthly × 12) ÷ 365
Daily to Annual: Daily Rate × Days per Month × 12
Daily to Monthly: (Daily Rate × Days per Month × 12) ÷ 12
```

### Working Days Assumptions
- **Default**: 22 working days per month
- **Basis**: 5-day work week (Monday-Friday)
- **Calculation**: ~52 weeks × 5 days ÷ 12 months ≈ 22 days
- **Customizable**: Users can adjust based on actual work pattern

## Quality Assurance

- ✅ All lint checks pass
- ✅ TypeScript type safety enforced
- ✅ Component is reusable and maintainable
- ✅ Proper error handling
- ✅ Responsive design implemented
- ✅ Accessibility standards met
- ✅ Documentation complete

## Support & Maintenance

### Common Issues
1. **Rounding Differences**: Display shows rounded values, calculations use full precision
2. **Mode Switching**: Previous values are cleared when switching modes
3. **Default Values**: Daily mode defaults to 22 days per month

### Troubleshooting
- If calculations seem incorrect, verify the selected mode
- Check that days per month is set correctly for daily mode
- Ensure numeric inputs don't have non-numeric characters
- Verify annual value is being passed to parent component

## Conclusion

The Flexible Earnings Calculation feature significantly enhances the Finiva tax calculator by providing users with multiple ways to input their earnings data. The automatic conversions and clear visual feedback make tax calculation more accessible and user-friendly, while maintaining the precision required for accurate tax computations.
