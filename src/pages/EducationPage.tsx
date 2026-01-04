import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function EducationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Tax Education</h1>
          </div>
          <p className="text-muted-foreground">
            Learn about the Nigerian tax system and understand your obligations under the Nigeria Tax Act 2025
          </p>
        </div>

        {/* Personal Income Tax */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>2025 Tax Reforms</CardTitle>
            <CardDescription>Key changes under the Nigeria Tax Act 2025</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="overview">
                <AccordionTrigger>What Changed in 2025?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Nigeria overhauled its tax system in 2025 with the Nigeria Tax Act 2025, 
                    replacing multiple older laws and simplifying the tax structure.
                  </p>
                  <p><strong>Key Changes:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Small business exemption threshold raised to ₦50-100M revenue + ₦250M assets</li>
                    <li>Rent relief capped at ₦500,000 maximum</li>
                    <li>Old minimum tax abolished</li>
                    <li>Full VAT input credit on both goods and services</li>
                    <li>15% global minimum tax for large multinational groups</li>
                    <li>Mandatory e-filing and e-invoicing introduced</li>
                    <li>Ombudsman system for taxpayer support</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="nrs">
                <AccordionTrigger>Nigeria Revenue Service (NRS)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    The Federal Inland Revenue Service (FIRS) has been renamed to the Nigeria Revenue Service (NRS) 
                    under the Nigeria Revenue Service Act 2025.
                  </p>
                  <p>
                    The NRS administers federal taxes including CIT, VAT, WHT, and CGT, 
                    while states continue to administer personal income taxes.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="digital">
                <AccordionTrigger>Digital Tax Tools</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>The 2025 reforms introduce modern digital tools:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>E-Filing:</strong> Mandatory electronic filing for all tax returns</li>
                    <li><strong>E-Invoicing:</strong> Digital invoicing system for VAT compliance</li>
                    <li><strong>Ombudsman:</strong> Independent system for dispute resolution and taxpayer support</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Personal Income Tax */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Personal Income Tax (PIT)</CardTitle>
            <CardDescription>Understanding income tax for individuals</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="what-is-pit">
                <AccordionTrigger>What is Personal Income Tax?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Personal Income Tax (PIT) is a tax on income earned by individuals in Nigeria. 
                    It applies to employees, self-employed persons, and anyone earning income within the country.
                  </p>
                  <p>
                    The tax is progressive, meaning higher earners pay a higher percentage of their income in taxes.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="who-pays">
                <AccordionTrigger>Who Must Pay PIT?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>All individuals earning income in Nigeria must pay PIT, including:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Salaried employees</li>
                    <li>Self-employed professionals</li>
                    <li>Business owners</li>
                    <li>Freelancers and contractors</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="tax-bands">
                <AccordionTrigger>2026 Tax Bands</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>The 2026 tax bands are:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>First ₦800,000: 0% (exempt)</li>
                    <li>₦800,001 - ₦1,500,000: 15%</li>
                    <li>₦1,500,001 - ₦3,000,000: 18%</li>
                    <li>₦3,000,001 - ₦5,000,000: 21%</li>
                    <li>₦5,000,001 - ₦10,000,000: 23%</li>
                    <li>Above ₦10,000,000: 25%</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="reliefs">
                <AccordionTrigger>Available Tax Reliefs</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>You can reduce your taxable income through these reliefs:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Pension contributions (fully deductible)</li>
                    <li>National Housing Fund (NHF) contributions</li>
                    <li>National Health Insurance Scheme (NHIS) contributions</li>
                    <li>Rent relief (20% of annual rent paid)</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Corporate Income Tax */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Corporate Income Tax (CIT)</CardTitle>
            <CardDescription>Tax obligations for businesses and corporations</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="what-is-cit">
                <AccordionTrigger>What is Corporate Income Tax?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Corporate Income Tax (CIT) is a tax on the profits of companies operating in Nigeria. 
                    It applies to all registered companies, including limited liability companies and corporations.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="cit-rate">
                <AccordionTrigger>Tax Rates</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>The standard corporate tax rate is 30% of taxable profits.</p>
                  <p>
                    Additionally, a 4% development levy is charged on taxable profits, 
                    bringing the total effective rate to 34%.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="small-business">
                <AccordionTrigger>Small Business Exemption (2025 Reforms)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Under the 2025 reforms, small businesses with annual turnover below ₦50-100 million 
                    AND total assets below ₦250 million are fully exempt from:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Corporate Income Tax (CIT)</li>
                    <li>Capital Gains Tax (CGT)</li>
                    <li>4% Development Levy</li>
                  </ul>
                  <p>
                    <strong>Important:</strong> Both conditions must be met. If either revenue exceeds ₦50-100M 
                    OR assets exceed ₦250M, the exemption does not apply.
                  </p>
                  <p>
                    The old minimum tax requirement has been abolished, simplifying compliance for all businesses.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="deductions">
                <AccordionTrigger>Allowable Deductions</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>Companies can deduct the following from their revenue:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Cost of sales</li>
                    <li>Operating expenses</li>
                    <li>Debt interest payments</li>
                    <li>Depreciation on assets</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* VAT */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Value Added Tax (VAT)</CardTitle>
            <CardDescription>Understanding VAT obligations</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="what-is-vat">
                <AccordionTrigger>What is VAT?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Value Added Tax (VAT) is a consumption tax charged on goods and services. 
                    The current rate is 7.5% in Nigeria.
                  </p>
                  <p>
                    Businesses collect VAT from customers (output VAT) and pay VAT on their purchases (input VAT). 
                    The difference is remitted to the government.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="who-registers">
                <AccordionTrigger>Who Must Register for VAT?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Businesses with annual turnover exceeding ₦25 million must register for VAT. 
                    Voluntary registration is also allowed for smaller businesses.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="vat-filing">
                <AccordionTrigger>Filing and Payment</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    VAT returns must be filed monthly, by the 21st day of the following month. 
                    Payment must accompany the return filing.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="input-credit">
                <AccordionTrigger>Input VAT Credit</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Businesses can claim credit for VAT paid on business inputs. 
                    If input VAT exceeds output VAT, the excess may be refunded or carried forward.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* WHT */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Withholding Tax (WHT)</CardTitle>
            <CardDescription>Tax deducted at source</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="what-is-wht">
                <AccordionTrigger>What is Withholding Tax?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    Withholding Tax (WHT) is tax deducted at source from certain payments. 
                    The payer deducts the tax and remits it to the government on behalf of the recipient.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="wht-rates">
                <AccordionTrigger>Common WHT Rates</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>Standard WHT rates include:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Professional services: 5%</li>
                    <li>Consultancy: 5%</li>
                    <li>Technical services: 5%</li>
                    <li>Rent: 10%</li>
                    <li>Dividends: 10%</li>
                    <li>Interest: 10%</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="wht-credit">
                <AccordionTrigger>WHT as Tax Credit</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-3">
                  <p>
                    WHT deducted from your income can be used as a credit against your final tax liability 
                    when filing your annual tax returns.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="flex justify-center">
          <Button size="lg" onClick={() => navigate('/calculator')}>
            Calculate Your Tax
          </Button>
        </div>
      </div>
    </div>
  );
}
