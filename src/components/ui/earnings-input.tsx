import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type CalculationMode = 'annual' | 'monthly' | 'daily';

interface EarningsInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id: string;
  placeholder?: string;
  helpText?: string;
}

export function EarningsInput({
  label,
  value,
  onChange,
  id,
  placeholder = '0.00',
  helpText,
}: EarningsInputProps) {
  const [mode, setMode] = useState<CalculationMode>('annual');
  const [annualAmount, setAnnualAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [dailyRate, setDailyRate] = useState('');
  const [daysPerMonth, setDaysPerMonth] = useState('22'); // Default working days per month

  // Calculate conversions based on mode
  useEffect(() => {
    let calculated = 0;

    if (mode === 'annual') {
      const annual = parseFloat(annualAmount) || 0;
      calculated = annual;
      setMonthlyAmount((annual / 12).toFixed(2));
      setDailyRate((annual / 365).toFixed(2));
    } else if (mode === 'monthly') {
      const monthly = parseFloat(monthlyAmount) || 0;
      calculated = monthly * 12;
      setAnnualAmount(calculated.toFixed(2));
      setDailyRate((calculated / 365).toFixed(2));
    } else if (mode === 'daily') {
      const daily = parseFloat(dailyRate) || 0;
      const days = parseFloat(daysPerMonth) || 0;
      calculated = daily * days * 12; // Daily rate * days per month * 12 months
      setAnnualAmount(calculated.toFixed(2));
      setMonthlyAmount((calculated / 12).toFixed(2));
    }

    // Update parent component with annual amount
    onChange(calculated.toString());
  }, [mode, annualAmount, monthlyAmount, dailyRate, daysPerMonth, onChange]);

  // Initialize from parent value
  useEffect(() => {
    if (value && !annualAmount && !monthlyAmount && !dailyRate) {
      setAnnualAmount(value);
      setMode('annual');
    }
  }, [value, annualAmount, monthlyAmount, dailyRate]);

  const handleModeChange = (newMode: CalculationMode) => {
    setMode(newMode);
    // Reset other fields when mode changes
    if (newMode === 'annual') {
      setMonthlyAmount('');
      setDailyRate('');
      setDaysPerMonth('22');
    } else if (newMode === 'monthly') {
      setAnnualAmount('');
      setDailyRate('');
      setDaysPerMonth('22');
    } else if (newMode === 'daily') {
      setAnnualAmount('');
      setMonthlyAmount('');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Label htmlFor={id}>{label}</Label>
        {helpText && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">{helpText}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      <div className="space-y-3">
        {/* Mode Selector */}
        <Select value={mode} onValueChange={(value) => handleModeChange(value as CalculationMode)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select calculation mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="annual">Annual Amount</SelectItem>
            <SelectItem value="monthly">Monthly Amount</SelectItem>
            <SelectItem value="daily">Daily Rate</SelectItem>
          </SelectContent>
        </Select>

        {/* Input Fields Based on Mode */}
        <Card className="bg-muted/30">
          <CardContent className="pt-4 space-y-3">
            {mode === 'annual' && (
              <div>
                <Label htmlFor={`${id}-annual`} className="text-sm">
                  Annual Amount (₦)
                </Label>
                <Input
                  id={`${id}-annual`}
                  type="number"
                  value={annualAmount}
                  onChange={(e) => setAnnualAmount(e.target.value)}
                  placeholder={placeholder}
                  className="mt-1"
                />
              </div>
            )}

            {mode === 'monthly' && (
              <div>
                <Label htmlFor={`${id}-monthly`} className="text-sm">
                  Monthly Amount (₦)
                </Label>
                <Input
                  id={`${id}-monthly`}
                  type="number"
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(e.target.value)}
                  placeholder={placeholder}
                  className="mt-1"
                />
              </div>
            )}

            {mode === 'daily' && (
              <div className="space-y-3">
                <div>
                  <Label htmlFor={`${id}-daily-rate`} className="text-sm">
                    Daily Rate (₦)
                  </Label>
                  <Input
                    id={`${id}-daily-rate`}
                    type="number"
                    value={dailyRate}
                    onChange={(e) => setDailyRate(e.target.value)}
                    placeholder={placeholder}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor={`${id}-days`} className="text-sm">
                    Days per Month
                  </Label>
                  <Input
                    id={`${id}-days`}
                    type="number"
                    value={daysPerMonth}
                    onChange={(e) => setDaysPerMonth(e.target.value)}
                    placeholder="22"
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Typical working days per month (e.g., 22 for 5-day work week)
                  </p>
                </div>
              </div>
            )}

            {/* Calculated Values Display */}
            <div className="pt-3 border-t space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Auto-calculated:</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {mode !== 'annual' && (
                  <div>
                    <span className="text-muted-foreground">Annual:</span>
                    <p className="font-semibold">₦{parseFloat(annualAmount || '0').toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                )}
                {mode !== 'monthly' && (
                  <div>
                    <span className="text-muted-foreground">Monthly:</span>
                    <p className="font-semibold">₦{parseFloat(monthlyAmount || '0').toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                )}
                {mode !== 'daily' && (
                  <div>
                    <span className="text-muted-foreground">Daily:</span>
                    <p className="font-semibold">₦{parseFloat(dailyRate || '0').toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conversion Info */}
        <p className="text-xs text-muted-foreground">
          {mode === 'annual' && 'Monthly = Annual ÷ 12 | Daily = Annual ÷ 365'}
          {mode === 'monthly' && 'Annual = Monthly × 12 | Daily = Annual ÷ 365'}
          {mode === 'daily' && 'Annual = Daily Rate × Days per Month × 12'}
        </p>
      </div>
    </div>
  );
}
