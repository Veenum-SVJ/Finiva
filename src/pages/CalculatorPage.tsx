import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { EarningsInput } from '@/components/ui/earnings-input';
import { getSettings, saveUserProfile, saveUserState } from '@/utils/storage';
import { WHT_PAYMENT_TYPES, NIGERIAN_STATES, type UserProfile, type NigerianState, type WHTInput } from '@/types/tax';
import { ArrowLeft, Plus, Trash2, AlertCircle } from 'lucide-react';

export default function CalculatorPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [state, setState] = useState<NigerianState | null>(null);

  // Handlers for profile and state changes
  const handleProfileChange = (newProfile: UserProfile) => {
    setProfile(newProfile);
    saveUserProfile(newProfile);
  };

  const handleStateChange = (newState: NigerianState) => {
    setState(newState);
    saveUserState(newState);
  };

  // Employee/Self-employed fields
  const [annualSalary, setAnnualSalary] = useState('');
  const [allowances, setAllowances] = useState('');
  const [bonuses, setBonuses] = useState('');
  const [grossRevenue, setGrossRevenue] = useState('');
  const [businessExpenses, setBusinessExpenses] = useState('');
  const [pensionContributions, setPensionContributions] = useState('');
  const [nhf, setNhf] = useState('');
  const [nhis, setNhis] = useState('');
  const [annualRent, setAnnualRent] = useState('');

  // Business/Corporation fields
  const [totalRevenue, setTotalRevenue] = useState('');
  const [costOfSales, setCostOfSales] = useState('');
  const [operatingExpenses, setOperatingExpenses] = useState('');
  const [capitalSpending, setCapitalSpending] = useState('');
  const [assetSales, setAssetSales] = useState('');
  const [debtInterest, setDebtInterest] = useState('');
  const [vatCollected, setVatCollected] = useState('');
  const [vatPaid, setVatPaid] = useState('');
  const [totalAssets, setTotalAssets] = useState('');
  const [isGlobalGroup, setIsGlobalGroup] = useState(false);
  const [globalRevenue, setGlobalRevenue] = useState('');

  // WHT fields
  const [whtEntries, setWhtEntries] = useState<WHTInput[]>([]);

  // CGT fields
  const [includeCGT, setIncludeCGT] = useState(false);
  const [assetPurchasePrice, setAssetPurchasePrice] = useState('');
  const [assetSalePrice, setAssetSalePrice] = useState('');
  const [improvementCosts, setImprovementCosts] = useState('');

  useEffect(() => {
    const settings = getSettings();
    // Load profile and state if available, but don't redirect
    if (settings.profile) setProfile(settings.profile);
    if (settings.state) setState(settings.state);
  }, []);

  const addWHTEntry = () => {
    setWhtEntries([...whtEntries, { paymentType: '', amount: 0 }]);
  };

  const removeWHTEntry = (index: number) => {
    setWhtEntries(whtEntries.filter((_, i) => i !== index));
  };

  const updateWHTEntry = (index: number, field: keyof WHTInput, value: string | number) => {
    const updated = [...whtEntries];
    updated[index] = { ...updated[index], [field]: value };
    setWhtEntries(updated);
  };

  const handleCalculate = () => {
    const data: Record<string, unknown> = {
      profile,
      state,
    };

    if (profile === 'employee') {
      data.employee = {
        annualSalary: Number.parseFloat(annualSalary) || 0,
        allowances: Number.parseFloat(allowances) || 0,
        bonuses: Number.parseFloat(bonuses) || 0,
        pensionContributions: Number.parseFloat(pensionContributions) || 0,
        nhf: Number.parseFloat(nhf) || 0,
        nhis: Number.parseFloat(nhis) || 0,
        annualRent: Number.parseFloat(annualRent) || 0,
      };
    } else if (profile === 'self-employed') {
      data.selfEmployed = {
        grossRevenue: Number.parseFloat(grossRevenue) || 0,
        businessExpenses: Number.parseFloat(businessExpenses) || 0,
        annualRent: Number.parseFloat(annualRent) || 0,
        nhf: Number.parseFloat(nhf) || 0,
        nhis: Number.parseFloat(nhis) || 0,
        pension: Number.parseFloat(pensionContributions) || 0,
      };
    } else if (profile === 'small-business' || profile === 'corporation') {
      data.business = {
        totalRevenue: Number.parseFloat(totalRevenue) || 0,
        costOfSales: Number.parseFloat(costOfSales) || 0,
        operatingExpenses: Number.parseFloat(operatingExpenses) || 0,
        capitalSpending: Number.parseFloat(capitalSpending) || 0,
        assetSales: Number.parseFloat(assetSales) || 0,
        debtInterest: Number.parseFloat(debtInterest) || 0,
        vatCollected: Number.parseFloat(vatCollected) || 0,
        vatPaid: Number.parseFloat(vatPaid) || 0,
        totalAssets: Number.parseFloat(totalAssets) || 0,
        isGlobalGroup: isGlobalGroup,
        globalRevenue: Number.parseFloat(globalRevenue) || 0,
      };
    }

    if (whtEntries.length > 0) {
      data.wht = whtEntries;
    }

    if (includeCGT) {
      data.cgt = {
        assetPurchasePrice: Number.parseFloat(assetPurchasePrice) || 0,
        assetSalePrice: Number.parseFloat(assetSalePrice) || 0,
        improvementCosts: Number.parseFloat(improvementCosts) || 0,
      };
    }

    navigate('/results', { state: data });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate('/home')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Finiva Tax Calculator</h1>
          <p className="text-muted-foreground">
            Enter your information to calculate your tax liability
          </p>
        </div>

        {/* Profile and State Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Select your taxpayer profile and state</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="profile">Taxpayer Profile</Label>
                <Select 
                  value={profile || ''} 
                  onValueChange={(value) => handleProfileChange(value as UserProfile)}
                >
                  <SelectTrigger id="profile">
                    <SelectValue placeholder="Select your profile" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="self-employed">Self Employed</SelectItem>
                    <SelectItem value="small-business">Small Business</SelectItem>
                    <SelectItem value="corporation">Corporation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="state">State of Residence</Label>
                <Select 
                  value={state || ''} 
                  onValueChange={(value) => handleStateChange(value as NigerianState)}
                >
                  <SelectTrigger id="state">
                    <SelectValue placeholder="Select your state" />
                  </SelectTrigger>
                  <SelectContent>
                    {NIGERIAN_STATES.map((stateName) => (
                      <SelectItem key={stateName} value={stateName}>
                        {stateName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {(!profile || !state) && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Please select both your profile and state to continue
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Employee Form */}
        {profile === 'employee' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Income Information</CardTitle>
              <CardDescription>Enter your annual income and deductions with flexible calculation modes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <EarningsInput
                label="Annual Salary"
                value={annualSalary}
                onChange={setAnnualSalary}
                id="annualSalary"
                helpText="Your base salary. Choose annual, monthly, or daily calculation mode."
              />
              
              <Separator />
              
              <EarningsInput
                label="Allowances"
                value={allowances}
                onChange={setAllowances}
                id="allowances"
                helpText="Housing, transport, and other allowances. These are taxable."
              />
              
              <Separator />
              
              <EarningsInput
                label="Bonuses"
                value={bonuses}
                onChange={setBonuses}
                id="bonuses"
                helpText="Annual bonuses, 13th month salary, performance bonuses, etc."
              />
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div>
                  <Label htmlFor="pensionContributions">Pension Contributions (₦)</Label>
                  <Input
                    id="pensionContributions"
                    type="number"
                    value={pensionContributions}
                    onChange={(e) => setPensionContributions(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="nhf">NHF Contributions (₦)</Label>
                  <Input
                    id="nhf"
                    type="number"
                    value={nhf}
                    onChange={(e) => setNhf(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="nhis">NHIS Contributions (₦)</Label>
                  <Input
                    id="nhis"
                    type="number"
                    value={nhis}
                    onChange={(e) => setNhis(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="annualRent">Annual Rent (₦)</Label>
                  <Input
                    id="annualRent"
                    type="number"
                    value={annualRent}
                    onChange={(e) => setAnnualRent(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Self-Employed Form */}
        {profile === 'self-employed' && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Enter your business income and expenses with flexible calculation modes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <EarningsInput
                label="Gross Revenue"
                value={grossRevenue}
                onChange={setGrossRevenue}
                id="grossRevenue"
                helpText="Total income from your business before expenses. Choose annual, monthly, or daily calculation mode."
              />
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessExpenses">Business Expenses (₦)</Label>
                  <Input
                    id="businessExpenses"
                    type="number"
                    value={businessExpenses}
                    onChange={(e) => setBusinessExpenses(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="pensionContributions">Pension Contributions (₦)</Label>
                  <Input
                    id="pensionContributions"
                    type="number"
                    value={pensionContributions}
                    onChange={(e) => setPensionContributions(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="nhf">NHF Contributions (₦)</Label>
                  <Input
                    id="nhf"
                    type="number"
                    value={nhf}
                    onChange={(e) => setNhf(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="nhis">NHIS Contributions (₦)</Label>
                  <Input
                    id="nhis"
                    type="number"
                    value={nhis}
                    onChange={(e) => setNhis(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="annualRent">Annual Rent (₦)</Label>
                  <Input
                    id="annualRent"
                    type="number"
                    value={annualRent}
                    onChange={(e) => setAnnualRent(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Business/Corporation Form */}
        {(profile === 'small-business' || profile === 'corporation') && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Business Financials</CardTitle>
              <CardDescription>Enter your company's financial information with flexible calculation modes (2025 Tax Act)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <AlertDescription>
                  <strong>Small Business Exemption:</strong> If your revenue is below ₦50-100M AND total assets are below ₦250M, 
                  you qualify for exemption from CIT, CGT, and Development Levy under the 2025 reforms.
                </AlertDescription>
              </Alert>
              
              <EarningsInput
                label="Total Revenue"
                value={totalRevenue}
                onChange={setTotalRevenue}
                id="totalRevenue"
                helpText="Total business revenue. Choose annual, monthly, or daily calculation mode."
              />
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="totalAssets">Total Assets (₦)</Label>
                  <Input
                    id="totalAssets"
                    type="number"
                    value={totalAssets}
                    onChange={(e) => setTotalAssets(e.target.value)}
                    placeholder="0.00"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Required for small business exemption check</p>
                </div>
                <div>
                  <Label htmlFor="costOfSales">Cost of Sales (₦)</Label>
                  <Input
                    id="costOfSales"
                    type="number"
                    value={costOfSales}
                    onChange={(e) => setCostOfSales(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="operatingExpenses">Operating Expenses (₦)</Label>
                  <Input
                    id="operatingExpenses"
                    type="number"
                    value={operatingExpenses}
                    onChange={(e) => setOperatingExpenses(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="debtInterest">Debt Interest (₦)</Label>
                  <Input
                    id="debtInterest"
                    type="number"
                    value={debtInterest}
                    onChange={(e) => setDebtInterest(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="capitalSpending">Capital Spending (₦)</Label>
                  <Input
                    id="capitalSpending"
                    type="number"
                    value={capitalSpending}
                    onChange={(e) => setCapitalSpending(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="assetSales">Asset Sales (₦)</Label>
                  <Input
                    id="assetSales"
                    type="number"
                    value={assetSales}
                    onChange={(e) => setAssetSales(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="vatCollected">VAT Collected (₦)</Label>
                  <Input
                    id="vatCollected"
                    type="number"
                    value={vatCollected}
                    onChange={(e) => setVatCollected(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="vatPaid">VAT Paid (₦)</Label>
                  <Input
                    id="vatPaid"
                    type="number"
                    value={vatPaid}
                    onChange={(e) => setVatPaid(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>

              {profile === 'corporation' && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isGlobalGroup"
                        checked={isGlobalGroup}
                        onChange={(e) => setIsGlobalGroup(e.target.checked)}
                        className="w-4 h-4"
                      />
                      <Label htmlFor="isGlobalGroup">Part of multinational group (for 15% global minimum tax)</Label>
                    </div>
                    {isGlobalGroup && (
                      <div>
                        <Label htmlFor="globalRevenue">Global Group Revenue (₦)</Label>
                        <Input
                          id="globalRevenue"
                          type="number"
                          value={globalRevenue}
                          onChange={(e) => setGlobalRevenue(e.target.value)}
                          placeholder="0.00"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          If effective tax rate is below 15%, a top-up tax will apply
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* WHT Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Withholding Tax (Optional)</CardTitle>
            <CardDescription>Add payments subject to withholding tax</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {whtEntries.map((entry, index) => (
              <div key={index} className="flex gap-4 items-end">
                <div className="flex-1">
                  <Label>Payment Type</Label>
                  <Select
                    value={entry.paymentType}
                    onValueChange={(value) => updateWHTEntry(index, 'paymentType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment type" />
                    </SelectTrigger>
                    <SelectContent>
                      {WHT_PAYMENT_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label} ({type.rate}%)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <Label>Amount (₦)</Label>
                  <Input
                    type="number"
                    value={entry.amount || ''}
                    onChange={(e) => updateWHTEntry(index, 'amount', Number.parseFloat(e.target.value) || 0)}
                    placeholder="0.00"
                  />
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeWHTEntry(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" onClick={addWHTEntry}>
              <Plus className="w-4 h-4 mr-2" />
              Add WHT Entry
            </Button>
          </CardContent>
        </Card>

        {/* CGT Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Capital Gains Tax (Optional)</CardTitle>
            <CardDescription>Include if you sold assets during the year</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="includeCGT"
                checked={includeCGT}
                onChange={(e) => setIncludeCGT(e.target.checked)}
                className="w-4 h-4"
              />
              <Label htmlFor="includeCGT">Include Capital Gains Tax calculation</Label>
            </div>
            {includeCGT && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <Label htmlFor="assetPurchasePrice">Purchase Price (₦)</Label>
                  <Input
                    id="assetPurchasePrice"
                    type="number"
                    value={assetPurchasePrice}
                    onChange={(e) => setAssetPurchasePrice(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="assetSalePrice">Sale Price (₦)</Label>
                  <Input
                    id="assetSalePrice"
                    type="number"
                    value={assetSalePrice}
                    onChange={(e) => setAssetSalePrice(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="improvementCosts">Improvement Costs (₦)</Label>
                  <Input
                    id="improvementCosts"
                    type="number"
                    value={improvementCosts}
                    onChange={(e) => setImprovementCosts(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Calculate Button */}
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={() => navigate('/')}>
            Cancel
          </Button>
          <Button size="lg" onClick={handleCalculate} className="px-8">
            Calculate Tax
          </Button>
        </div>
      </div>
    </div>
  );
}
