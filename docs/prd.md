# Nigerian Tax Calculator App Requirements Document

## 1. Product Overview
The app helps Nigerian citizens and businesses understand their tax obligations under the Nigeria Tax Act 2025. It guides users through income entry, applies the 2025 tax rules administered by the Nigeria Revenue Service (NRS), and shows detailed breakdowns for each tax type. It supports all taxpayer categories and covers federal and state taxes. It uses clear language and explains each result with legal references.

## 2. User Segments
- Employees
- Self employed workers\n- Small business owners and SMEs
- Corporations
- Citizens with little tax knowledge
\n## 3. Problem Statement\nMany Nigerians do not understand the new 2025 tax rules. They risk wrong payments. They need a tool that shows accurate tax amounts for their profile. They need clear explanations that match the new laws.

## 4. Core Use Cases
- You enter income. You see tax owed.
- You select your profile. You see only fields that fit your case.
- You check what each tax band takes from your income.
- You view legal notes that match each rule.
- You view all results on screen.
- You compare old vs new regime results.
- You explore tax planning options.

## 5. Key Features

### 5.1 User Profile Setup\n- Simple onboarding flow\n- User selects one profile:\n  - Employee
  - Self employed
  - Small business owner or SME
  - Corporation
- The app loads the right input template

### 5.2 Income and Expense Entry

**Employee fields:**
- Gross salary
- Allowances
- Bonuses
- Pension contributions (8 percent)
- NHF (2.5 percent)
- NHIS\n- Annual rent
- Taxable benefits

**Self employed fields:**
- Net income after expenses
- Annual rent
- NHF
- NHIS
- Pension

**Small business and SME fields:**
- Total revenue
- Business expenses\n- Capital spending
- Asset value
- VAT collected (output VAT)
- VAT paid (input VAT)
\n**Corporation fields:**
- Total revenue
- Cost of sales
- Operating expenses
- Capital spending
- Asset sales\n- Debt interest
- VAT collected
- VAT paid
- Global turnover (for large groups)

### 5.3 Tax Engine\n
**Personal Income Tax (PIT):**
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

**Corporate Income Tax (CIT):**\n- 30 percent on profit
- 4 percent Development Levy on profit
- Apply small business exemption:
  - Revenue under ₦50 to ₦100 million
  - Assets under ₦250 million
  - If qualified: CIT, CGT and Development Levy are zero
- Apply full loss carry forward rules
- Old minimum tax is removed
\n**VAT:**
- 7.5 percent on output
- Full input credit on goods and services
- Show VAT payable or refundable

**Withholding Tax (WHT):**
- Standard rates by payment type
- 5 percent for common services\n- User enters payment type (rents, service fees, dividends)\n- Show WHT owed\n
**Capital Gains Tax (CGT):**
- 30 percent on gains for individuals and companies
- Exempt for small businesses meeting criteria
- Show gain and tax

**Stamp Duty:**
- ₦1,000 on contracts
- User enters contract details

**Global Minimum Tax:**
- For large groups with global turnover triggering threshold\n- 15 percent global minimum tax
- Compute top ups

**State and Local Taxes:**
- User selects state
- App shows state based rules
- Show land use charges
- Show local property taxes
- Clarify PIT remittance to state of residence\n
### 5.4 Output Screen
- Show summary:
  - Total tax owed
  - Each tax type with its own line
- Show how each band worked
- Show reliefs
- Show deductions\n- Show VAT net position\n- Show legal notes under each item
- Show state tax notes when needed
- Include charts or tables for breakdown

### 5.5 Legal References
- Each rule shows a short note:\n  - Tax band source from Nigeria Tax Act 2025
  - Relief source
  - Corporate levy source
  - VAT input rules
  - NRS administration notes
- User taps a note to read more
- No external links
- Everything stays inside the app

### 5.6 Multi Tax Support
- Users can add modules for:
  - VAT
  - CIT
  - WHT
  - CGT
  - Stamp duty\n- VAT uses output minus input at 7.5 percent\n- WHT modules estimate withholding on rents, service fees or dividends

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
- User views past calculations
- Stored locally
- User opens old results
- User starts a new session without losing old data

### 5.10 Filing Reminders
- User sees reminders for filing dates:
  - Annual PIT returns
  - Quarterly CIT filings
  - VAT filing dates
- Reminders stay inside the app
- Can sync to calendar\n
### 5.11 Education Section
- Short pages:
  - How PIT works under 2025 rules
  - How CIT works
  - How VAT works
  - How WHT works
  - How PAYE works\n  - Income rules for residents\n- Simple language
- No long texts
- Include glossary
- Include help page with summaries of 2025 rules\n
### 5.12 Language Support
- Labels are clear with tooltips for rules like pension limits
- Support major local languages

### 5.13 Offline and Online Use\n- Calculations work offline
- Online mode fetches updated rules when needed

## 6. Non Features
- No export
- No PDF
- No paid tier
- No login required

## 7. Functional Requirements

### 7.1 Input Validation
- Check numeric input\n- Reject invalid entries
- Guide user with short prompts\n- No empty fields for required data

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
\n### 7.5 Security
- Store all data on device
- Encrypt storage
- Do not ask for personal identifiers

### 7.6 Data Management
- Users save profiles and past calculations
- Users can print or share summaries\n
## 8. Design Requirements
- Clean layout
- Labels above fields
- Short text
- No icons that distract
- High contrast
- Clear section breaks
- Simple buttons
- Tooltips for complex rules

## 9. Legal Compliance
- Follow Nigeria Tax Act 2025\n- Follow Nigeria Revenue Service Act 2025
- Reference professional summaries from Mercans, Deloitte, Baker Tilly and similar sources
- Include e filing and e invoicing guidance
- Include Ombud system information\n
## 10. App Flow and Interaction Design
\n### 10.1 Splash Screen
- Short logo fade animation
- Light motion on entry\n- Clean white background with app logo centered
- Use soft rounded shapes
- Slow fade in animation
- Minimal text

### 10.2 Onboarding Flow
\n**Screen 1:**
- Short text introduction
- One Continue button at bottom
- Soft slide in animation
- Simple layout with large readable text
- Calm color palette
- Avoid clutter

**Screen 2 - Profile Selection:**
- Four selection cards:\n  - Employee
  - Self employed
  - Small business\n  - Corporation
- Each card has simple icon and title
- Equal spacing between cards
- Cards scale up when tapped
- Light background with thin dividers

**Screen 3 - State Selection:**
- Clean dropdown with simple arrow icon
- Dropdown items fade in when opened
- All items readable
- Proceed button slides up from bottom
- Avoid busy visuals

### 10.3 Home Screen
- Four large buttons in grid layout:\n  - Start calculation
  - View past results
  - Tax education
  - Settings\n- Simple icons for each button
- Subtle shadows on buttons
- Small scale up effect on tap
- Minimal page design

### 10.4 Calculation Flow

**Step 1 - Income Type Screen:**
- Fields appear one by one with fade animation
- Simple labels above fields
- Clean numeric keypad for number entry
- Short hints without long explanations
- Continue button disabled until all required fields filled

**Step 2 - Reliefs and Deductions:**
- Fields for:\n  - Pension
  - NHF
  - NHIS
  - Rent
- Fields slide up as user scrolls
- Vertical form layout with rounded corners
\n**Step 3 - Business Section (conditional):**
- Appears only if needed based on profile
- Collapsible sections with smooth slide animation
- Fields for:
  - Revenue
  - Expenses
  - VAT collected
  - VAT paid
- Icons for each category
- Cards expand when opened
- Subtle border on each card

**Step 4 - Review Inputs:**
- All entries shown in simple stacked cards
- Each card shows summary with small arrow icon to expand
- Blocks animate with small slide\n- Slow vertical slide when expanding details
- Wide spacing between items
- Avoid bright colors\n
**Step 5 - Calculate:**
- Short loading motion for one second
- Circular progress animation
\n### 10.5 Results Screen\n- Total tax displayed at top in bold number
- Number counts up from zero animation
- Section cards for:\n  - Personal income tax
  - Corporate tax
  - VAT
  - WHT
  - CGT
- Each card expands with smooth slide\n- Band breakdown rows slide down
- Reliefs shown with small fade animation
- Legal notes at bottom in small text block
- Thin dividers between sections
- Calm and structured page layout

### 10.6 Education Section
- Short text in blocks
- Small icons for each topic
- Text fades in\n- Cards reveal definitions
- Each block animates with gentle rise
- Short line length
- Avoid heavy colors\n
### 10.7 History Screen
- List of past results in cards
- Each card shows date and summary
- Right arrow icon on cards
- Cards slide in from right
- Tap to open\n- Summary opens with vertical expansion
- Soft shadows on cards
- Neutral backgrounds

### 10.8 Settings Screen
- Simple toggles for:
  - Animations toggle
  - Dark or light theme
- State selection dropdown
- Each row slides slightly when tapped
- Clean layout with spaced rows\n- Buttons animate with slight scale\n\n## 11. Detailed UI/UX Design Prompts

### 11.1 Splash Screen Prompt
Design a clean splash screen with a white background. Place the app logo in the center. Use soft rounded shapes. Add a slow fade in animation. Keep all text minimal.\n
### 11.2 Onboarding Prompt
Create a simple onboarding layout with short copy. Use large readable text. Use one action button at the bottom. Animate transitions with soft slide motions. Use a calm color palette. Avoid clutter.

### 11.3 Profile Selection Prompt
Design four selection cards. Each card has a simple icon and a title. Use equal spacing. When a card is tapped, it scales slightly. Keep background light. Use thin dividers.

### 11.4 State Selection Prompt
Show a clean dropdown. Use a simple arrow icon. When the dropdown opens, animate items with a soft fade. Keep all items readable. Avoid busy visuals.

### 11.5 Home Screen Prompt
Use four large buttons arranged in a grid. Add simple icons for each. Buttons have subtle shadows. On tap, use a small scale up effect. Keep the page minimal.\n
### 11.6 Input Form Prompt
Use a vertical form layout. Labels appear above fields. Fields have rounded corners. Each field fades in as the user scrolls. Use a clean numeric keypad for numbers. Show short hints but avoid long explanations.

### 11.7 Review Screen Prompt
Use stacked cards. Each card shows a summary. Add a small arrow icon to expand details. Use a slow vertical slide when expanding. Keep spacing wide. Avoid bright colors.

### 11.8 Results Prompt
Use a bold number for total tax. Animate with a count up. Show categories in expandable cards. Use thin dividers. Show legal notes in a small text block below. Keep the page calm and structured.\n
### 11.9 VAT and Business Input Prompt
Use collapsible sections. Each section opens with a smooth slide. Show icons for revenue, expenses and VAT. Use a subtle border on each card.\n
### 11.10 History Prompt
List items in cards. Each card shows date and summary. Add a right arrow icon. Cards enter with a slide from the right. Use soft shadows. Keep backgrounds neutral.

### 11.11 Education Prompt
Use short text in blocks. Add small icons. Animate each block with a gentle rise. Keep line length short. Avoid heavy colors.\n
### 11.12 Settings Prompt
Use simple toggles. Each row slides slightly when tapped. Place state selector here too. Use a clean layout with spaced rows.