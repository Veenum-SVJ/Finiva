# Nigerian Tax Calculator App Requirements Document
\n## 1. Product Overview\nThe app helps Nigerian citizens and businesses understand their tax obligations under the Nigeria Tax Act 2025. It guides users through income entry, applies the 2025 tax rules administered by the Nigeria Revenue Service (NRS), and shows detailed breakdowns for each tax type. It supports all taxpayer categories and covers federal and state taxes. It uses clear language and explains each result with legal references.

## 2. User Segments
- Employees
- Self employed workers
- Small business owners and SMEs
- Corporations
- Citizens with little tax knowledge

## 3. Problem Statement
Many Nigerians do not understand the new 2025 tax rules. They risk wrong payments. They need a tool that shows accurate tax amounts for their profile. They need clear explanations that match the new laws.

## 4. Core Use Cases
- You enter income. You see tax owed.
- You select your profile. You see only fields that fit your case.
- You check what each tax band takes from your income.
- You view legal notes that match each rule.
- You view all results on screen.
- You compare old vs new regime results.
- You explore tax planning options.

## 5. Key Features
\n### 5.1 User Profile Setup
- Simple onboarding flow
- User selects one profile:
  - Employee\n  - Self employed
  - Small business owner or SME
  - Corporation\n- The app loads the right input template

### 5.2 Income and Expense Entry

**Employee fields:**
- Gross salary
- Allowances
- Bonuses
- Pension contributions (8 percent)
- NHF (2.5 percent)
- NHIS\n- Annual rent\n- Taxable benefits

**Self employed fields:**
- Net income after expenses
- Annual rent
- NHF\n- NHIS
- Pension

**Small business and SME fields:**
- Total revenue
- Business expenses
- Capital spending
- Asset value
- VAT collected (output VAT)
- VAT paid (input VAT)

**Corporation fields:**
- Total revenue
- Cost of sales
- Operating expenses
- Capital spending
- Asset sales
- Debt interest
- VAT collected
- VAT paid\n- Global turnover (for large groups)

### 5.3 Tax Engine
\n**Personal Income Tax (PIT):**
- Exempt first ₦800,000
- Apply progressive bands:
  - 15 percent
  - 18 percent
  - 21 percent
  - 23 percent
  - 25 percent
- Apply rent relief at 20 percent of rent capped at ₦500,000
- Apply pension, NHF and NHIS deductions
- Show taxable income
- Show tax in each band
- Show PAYE monthly and yearly
- Show net pay

**Corporate Income Tax (CIT):**
- 30 percent on profit
- 4 percent Development Levy on profit
- Apply small business exemption:\n  - Revenue under ₦50 to ₦100 million\n  - Assets under ₦250 million
  - If qualified: CIT, CGT and Development Levy are zero
- Apply full loss carry forward rules
- Old minimum tax is removed

**VAT:**
- 7.5 percent on output
- Full input credit on goods and services
- Show VAT payable or refundable

**Withholding Tax (WHT):**
- Standard rates by payment type
- 5 percent for common services
- User enters payment type (rents, service fees, dividends)
- Show WHT owed

**Capital Gains Tax (CGT):**
- 30 percent on gains for individuals and companies
- Exempt for small businesses meeting criteria
- Show gain and tax

**Stamp Duty:**
- ₦1,000 on contracts
- User enters contract details
\n**Global Minimum Tax:**
- For large groups with global turnover triggering threshold
- 15 percent global minimum tax
- Compute top ups

**State and Local Taxes:**
- User selects state
- App shows state based rules
- Show land use charges
- Show local property taxes
- Clarify PIT remittance to state of residence

### 5.4 Output Screen
- Show summary:
  - Total tax owed
  - Each tax type with its own line
- Show how each band worked
- Show reliefs
- Show deductions
- Show VAT net position
- Show legal notes under each item
- Show state tax notes when needed
- Include charts or tables for breakdown

### 5.5 Legal References
- Each rule shows a short note:
  - Tax band source from Nigeria Tax Act 2025
  - Relief source
  - Corporate levy source
  - VAT input rules
  - NRS administration notes
- User taps a note to read more
- No external links
- Everything stays inside the app

### 5.6 Multi Tax Support
- Users can add modules for:\n  - VAT
  - CIT
  - WHT
  - CGT\n  - Stamp duty
- VAT uses output minus input at 7.5 percent
- WHT modules estimate withholding on rents, service fees or dividends\n
### 5.7 Scenario Comparison
- Users can view old vs new regime results
- Compare tax amounts under previous laws vs 2025 rules
- Show differences clearly

### 5.8 Tax Planning
- App highlights legal ways to lower tax:
  - Pension contributions
  - Rent relief
  - NHF and NHIS deductions
- Show impact of each option

### 5.9 History
- User views past calculations\n- Stored locally
- User opens old results
- User starts a new session without losing old data

### 5.10 Filing Reminders
- User sees reminders for filing dates:
  - Annual PIT returns
  - Quarterly CIT filings
  - VAT filing dates
- Reminders stay inside the app
- Can sync to calendar

### 5.11 Education Section\n- Short pages:
  - How PIT works under 2025 rules
  - How CIT works\n  - How VAT works\n  - How WHT works\n  - How PAYE works
  - Income rules for residents
- Simple language
- No long texts
- Include glossary\n- Include help page with summaries of 2025 rules
\n### 5.12 Language Support
- Labels are clear with tooltips for rules like pension limits
- Support major local languages

### 5.13 Offline and Online Use
- Calculations work offline
- Online mode fetches updated rules when needed

## 6. Non Features
- No export
- No PDF\n- No paid tier
- No login required

## 7. Functional Requirements

### 7.1 Input Validation
- Check numeric input
- Reject invalid entries
- Guide user with short prompts
- No empty fields for required data

### 7.2 Calc Engine Rules
- Load correct rules by profile
- Apply tax bands in order
- Apply reliefs before tax
- Apply corporate rules after expenses
- Store rules in a single source file for easy updates
- Rates must be editable

### 7.3 Local Storage
- Store user profile
- Store past results
- Store settings
- No cloud sync\n- Encrypt storage

### 7.4 Performance
- All calculations run on device
- No delay
- No internet needed for the core flow

### 7.5 Security
- Store all data on device
- Encrypt storage
- Do not ask for personal identifiers

### 7.6 Data Management
- Users save profiles and past calculations
- Users can print or share summaries\n\n## 8. Design Requirements\n- Clean layout
- Labels above fields
- Short text\n- No icons that distract\n- High contrast
- Clear section breaks
- Simple buttons\n- Tooltips for complex rules

## 9. Legal Compliance
- Follow Nigeria Tax Act 2025
- Follow Nigeria Revenue Service Act 2025
- Reference professional summaries from Mercans, Deloitte, Baker Tilly and similar sources
- Include e filing and e invoicing guidance
- Include Ombud system information