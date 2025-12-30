# Nigerian Tax Calculator App Requirements Document

## 1. Product Overview
The app helps Nigerian citizens and businesses understand their tax obligations. It guides users through income entry, applies the 2026 tax rules, and shows detailed breakdowns for each tax type. It supports all taxpayer categories and covers federal and state taxes. It uses clear language and explains each result with legal references.

## 2. User Segments\n- Employees
- Self employed workers\n- Small business owners
- Corporations
- Citizens with little tax knowledge

## 3. Problem Statement
Many Nigerians do not understand new tax rules. They risk wrong payments. They need a tool that shows accurate tax amounts for their profile. They need clear explanations that match the new laws.

## 4. Core Use Cases
- You enter income. You see tax owed.
- You select your profile. You see only fields that fit your case.
- You check what each tax band takes from your income.
- You view legal notes that match each rule.
- You view all results on screen.

## 5. Key Features
\n### 5.1 User Profile Setup
- Simple onboarding flow
- User selects one profile:\n  - Employee
  - Self employed
  - Small business
  - Corporation
- The app loads the right input template\n
### 5.2 Income and Expense Entry
\n**Employee fields:**
- Annual salary
- Allowances
- Bonuses
- Pension contributions\n- NHF
- NHIS
- Annual rent\n
**Self employed fields:**
- Gross revenue
- Business expenses
- Annual rent
- NHF
- NHIS
- Pension

**Small business and corporation fields:**
- Total revenue
- Cost of sales\n- Operating expenses
- Capital spending
- Asset sales
- Debt interest
- VAT collected
- VAT paid

### 5.3 Tax Engine

**Personal income tax:**
- Exempt first 800000
- Apply new bands:\n  - 15 percent\n  - 18 percent\n  - 21 percent\n  - 23 percent\n  - 25 percent\n- Apply rent relief
- Apply pension, NHF and NHIS deductions
- Show taxable income
- Show tax in each band

**Corporate tax:**
- 30 percent on profit
- 4 percent development levy on profit\n- Apply small business exemption when turnover is low
- Apply full loss carry forward rules
\n**VAT:**
- 7.5 percent on output
- Credit full input
- Show VAT payable or refundable

**WHT:**
- Fixed rates by payment type
- 5 percent for many services
- User enters payment type
- Show WHT owed

**CGT:**
- Apply new rules
- Apply 30 percent on gains if user meets threshold
- Show gain and tax
\n### 5.4 Output Screen
- Show summary:\n  - Total tax owed\n  - Each tax type with its own line
- Show how each band worked
- Show reliefs
- Show deductions
- Show VAT net position
- Show legal notes under each item
- Show state tax notes when needed

### 5.5 Legal References\n- Each rule shows a short note:\n  - Tax band source
  - Relief source
  - Corporate levy source
  - VAT input rules
- User taps a note to read more
- No external links
- Everything stays inside the app

### 5.6 State Selection
- User selects state
- App shows state based rules
- App shows land use charge guidance
- App shows any local charges that matter

### 5.7 History
- User views past calculations
- Stored locally
- User opens old results
- User starts a new session without losing old data

### 5.8 Reminders
- User sees reminders for filing dates:\n  - Annual returns
  - Corporate filings
  - VAT dates
- Reminders stay inside the app

### 5.9 Education Section
- Short pages:\n  - How PIT works\n  - How CIT works\n  - How VAT works\n  - How WHT works\n- Simple language
- No long texts

## 6. Non Features
- No export
- No PDF
- No paid tier
- No login required

## 7. Functional Requirements

### 7.1 Input Validation
- Check numeric input
- Reject invalid entries
- Guide user with short prompts
- No empty fields for required data
\n### 7.2 Calc Engine Rules
- Load correct rules by profile
- Apply tax bands in order
- Apply reliefs before tax
- Apply corporate rules after expenses
- Store rules in a single source file for easy updates\n
### 7.3 Local Storage
- Store user profile
- Store past results\n- Store settings
- No cloud sync

### 7.4 Performance
- All calculations run on device
- No delay
- No internet needed for the core flow

### 7.5 Security\n- Store all data on device\n- Encrypt storage
- Do not ask for personal identifiers\n
## 8. Design Requirements
- Clean layout
- Labels above fields
- Short text
- No icons that distract
- High contrast
- Clear section breaks
- Simple buttons