import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { NIGERIAN_STATES, type UserProfile, type NigerianState } from '@/types/tax';
import { saveUserProfile, saveUserState, getSettings } from '@/utils/storage';
import { Calculator, Users, Building2, Briefcase } from 'lucide-react';

const PROFILE_OPTIONS = [
  {
    value: 'employee' as UserProfile,
    label: 'Employee',
    description: 'Salaried workers with PAYE deductions',
    icon: Users,
  },
  {
    value: 'self-employed' as UserProfile,
    label: 'Self Employed',
    description: 'Freelancers and independent contractors',
    icon: Briefcase,
  },
  {
    value: 'small-business' as UserProfile,
    label: 'Small Business',
    description: 'Small business owners and entrepreneurs',
    icon: Building2,
  },
  {
    value: 'corporation' as UserProfile,
    label: 'Corporation',
    description: 'Registered companies and corporations',
    icon: Building2,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [selectedState, setSelectedState] = useState<NigerianState | null>(null);

  useEffect(() => {
    const settings = getSettings();
    if (settings.profile) setSelectedProfile(settings.profile);
    if (settings.state) setSelectedState(settings.state);
  }, []);

  const handleContinue = () => {
    if (selectedProfile && selectedState) {
      saveUserProfile(selectedProfile);
      saveUserState(selectedState);
      navigate('/calculator');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Calculator className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Nigerian Tax Calculator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your tax obligations accurately with the Nigeria Tax Act 2025 rules.
            Get detailed breakdowns for personal income tax, corporate tax, VAT, and more.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Updated for the 2025 tax reforms administered by the Nigeria Revenue Service (NRS)
          </p>
        </div>

        {/* Profile Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Select Your Profile</CardTitle>
            <CardDescription>
              Choose the profile that best describes your tax situation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROFILE_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedProfile(option.value)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedProfile === option.value
                        ? 'border-primary bg-accent'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {option.label}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {option.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* State Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Select Your State</CardTitle>
            <CardDescription>
              Choose your state of residence for state-specific tax information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={selectedState || undefined}
              onValueChange={(value) => setSelectedState(value as NigerianState)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select your state" />
              </SelectTrigger>
              <SelectContent>
                {NIGERIAN_STATES.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Continue Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleContinue}
            disabled={!selectedProfile || !selectedState}
            className="px-8"
          >
            Continue to Calculator
          </Button>
        </div>

        {/* Quick Links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/history')}>
            <CardHeader>
              <CardTitle className="text-lg">View History</CardTitle>
              <CardDescription>
                Access your past calculations
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/education')}>
            <CardHeader>
              <CardTitle className="text-lg">Learn About Taxes</CardTitle>
              <CardDescription>
                Understand Nigerian tax system
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/reminders')}>
            <CardHeader>
              <CardTitle className="text-lg">Filing Reminders</CardTitle>
              <CardDescription>
                Important tax deadlines
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}
