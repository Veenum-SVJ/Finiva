# Nigerian Tax Calculator App Requirements Document

## 1. Product Overview
The app helps Nigerian citizens and businesses understand their tax obligations under the Nigeria Tax Act 2025. It guides users through income entry, applies the 2025 tax rules administered by the Nigeria Revenue Service (NRS), and shows detailed breakdowns for each tax type. It supports all taxpayer categories and covers federal and state taxes. It uses clear language and explains each result with legal references.

## 2. User Segments
- Employees\n- Self employed workers
- Small business owners and SMEs
- Corporations
- Citizens with little tax knowledge

## 3. Problem Statement
Many Nigerians do not understand the new 2025 tax rules. They risk wrong payments. They need a tool that shows accurate tax amounts for their profile. They need clear explanations that match the new laws.

## 4. Core Use Cases
- You enter income. You see tax owed.\n- You select your profile. You see only fields that fit your case.
- You check what each tax band takes from your income.
- You view legal notes that match each rule.
- You view all results on screen.
- You compare old vs new regime results.
- You explore tax planning options.

## 5. Key Features
\n### 5.1 User Profile Setup
- Simple onboarding flow
- User selects one profile:\n  - Employee
  - Self employed
  - Small business owner or SME
  - Corporation\n- The app loads the right input template

### 5.2 Income and Expense Entry
\n**Unified Earnings Calculation System:**
\nThe system provides a flexible earnings input module that supports three calculation modes. Users select one mode per earnings entry, and the system automatically computes equivalents for the other two periods.

**Calculation Modes:**
\n- **Annual Mode:**
  - User Input Field: Total Annual Amount
  - Auto-Calculation: Monthly = Annual / 12 and Daily = Annual / 365 (or 366 for leap years)
\n- **Monthly Mode:**
  - User Input Field: Fixed Monthly Amount
  - Auto-Calculation: Annual = Monthly × 12 and Daily = (Monthly × 12) / 365

- **Daily Mode:**
  - User Input Field 1: Daily Rate
  - User Input Field 2: Number of Days applicable
  - Auto-Calculation: Annual = Daily Rate × Number of Days × (12 / Period in Months)

**UI Component Requirements:**
- Dropdown menu to select calculation mode (Annual, Monthly, Daily)
- Input fields that dynamically change based on selected mode
- Clear, locked display showing calculated annual total for each entry
- Summary section aggregating annual totals from all earnings entries to show Grand Total Annual Earnings
- Data validation for all numerical inputs
- Helper text or tooltips explaining conversion logic
- Appropriate rounding to two decimal places for currency display
- Backend maintains precision even if displayed figures are rounded

**Employee fields:**
- Gross salary (using unified earnings calculation system)
- Allowances\n- Bonuses
- Pension contributions (8 percent)\n- NHF (2.5 percent)
- NHIS\n- Annual rent
- Taxable benefits

**Self employed fields:**
- Net income after expenses (using unified earnings calculation system)
- Annual rent
- NHF
- NHIS
- Pension\n\n**Small business and SME fields:**
- Total revenue (using unified earnings calculation system)
- Business expenses
- Capital spending
- Asset value
- VAT collected (output VAT)\n- VAT paid (input VAT)

**Corporation fields:**
- Total revenue (using unified earnings calculation system)
- Cost of sales
- Operating expenses
- Capital spending
- Asset sales
- Debt interest
- VAT collected\n- VAT paid
- Global turnover (for large groups)

### 5.3 Tax Engine\n
**Personal Income Tax (PIT):**
- Exempt first ₦800,000\n- Apply progressive bands:
  - 15 percent\n  - 18 percent
  - 21 percent
  - 23 percent
  - 25 percent
- Apply rent relief at 20 percent of rent capped at ₦500,000
- Apply pension, NHF and NHIS deductions
- Show taxable income
- Show tax in each band
- Show PAYE monthly and yearly
- Show net pay
\n**Corporate Income Tax (CIT):**
- 30 percent on profit
- 4 percent Development Levy on profit
- Apply small business exemption:\n  - Revenue under ₦50 to ₦100 million
  - Assets under ₦250 million
  - If qualified: CIT, CGT and Development Levy are zero
- Apply full loss carry forward rules
- Old minimum tax is removed

**VAT:**
- 7.5 percent on output
- Full input credit on goods and services
- Show VAT payable or refundable
\n**Withholding Tax (WHT):**
- Standard rates by payment type
- 5 percent for common services
- User enters payment type (rents, service fees, dividends)
- Show WHT owed

**Capital Gains Tax (CGT):**
- 30 percent on gains for individuals and companies
- Exempt for small businesses meeting criteria
- Show gain and tax\n
**Stamp Duty:**
- ₦1,000 on contracts
- User enters contract details
\n**Global Minimum Tax:**
- For large groups with global turnover triggering threshold
- 15 percent global minimum tax
- Compute top ups

**State and Local Taxes:**
- User selects state\n- App shows state based rules
- Show land use charges
- Show local property taxes
- Clarify PIT remittance to state of residence

### 5.4 Output Screen
- Show summary:\n  - Total tax owed\n  - Each tax type with its own line
- Show how each band worked
- Show reliefs\n- Show deductions
- Show VAT net position
- Show legal notes under each item
- Show state tax notes when needed
- Include charts or tables for breakdown

### 5.5 Legal References
- Each rule shows a short note:\n  - Tax band source from Nigeria Tax Act 2025
  - Relief source\n  - Corporate levy source
  - VAT input rules
  - NRS administration notes
- User taps a note to read more
- No external links\n- Everything stays inside the app

### 5.6 Multi Tax Support
- Users can add modules for:\n  - VAT
  - CIT
  - WHT\n  - CGT
  - Stamp duty
- VAT uses output minus input at 7.5 percent
- WHT modules estimate withholding on rents, service fees or dividends
\n### 5.7 Scenario Comparison
- Users can view old vs new regime results
- Compare tax amounts under previous laws vs 2025 rules
- Show differences clearly
\n### 5.8 Tax Planning
- App highlights legal ways to lower tax:\n  - Pension contributions
  - Rent relief
  - NHF and NHIS deductions
- Show impact of each option

### 5.9 History\n- User views past calculations
- Stored locally
- User opens old results
- User starts a new session without losing old data

### 5.10 Filing Reminders
- User sees reminders for filing dates:\n  - Annual PIT returns
  - Quarterly CIT filings
  - VAT filing dates
- Reminders stay inside the app
- Can sync to calendar

### 5.11 Education Section
- Short pages:\n  - How PIT works under 2025 rules
  - How CIT works\n  - How VAT works\n  - How WHT works\n  - How PAYE works
  - Income rules for residents
- Simple language
- No long texts
- Include glossary
- Include help page with summaries of 2025 rules

### 5.12 Language Support
- Labels are clear with tooltips for rules like pension limits
- Support major local languages
\n### 5.13 Offline and Online Use
- Calculations work offline
- Online mode fetches updated rules when needed
\n## 6. Non Features
- No export\n- No PDF\n- No paid tier
- No login required
\n## 7. Functional Requirements

### 7.1 Input Validation\n- Check numeric input\n- Reject invalid entries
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
- No cloud sync
- Encrypt storage\n
### 7.4 Performance
- All calculations run on device
- No delay\n- No internet needed for the core flow
\n### 7.5 Security
- Store all data on device
- Encrypt storage
- Do not ask for personal identifiers
\n### 7.6 Data Management
- Users save profiles and past calculations
- Users can print or share summaries
\n## 8. Design Requirements
- Clean layout
- Labels above fields
- Short text
- No icons that distract
- High contrast
- Clear section breaks
- Simple buttons
- Tooltips for complex rules
- Reference uploaded UI folder for visual design specifications and component styles

## 9. Legal Compliance
- Follow Nigeria Tax Act 2025
- Follow Nigeria Revenue Service Act 2025
- Reference professional summaries from Mercans, Deloitte, Baker Tilly and similar sources
- Include e filing and e invoicing guidance
- Include Ombud system information

## 10. App Flow and Interaction Design

### 10.1 Splash Screen
- Short logo fade animation
- Light motion on entry
- Clean white background with app logo centered
- Use soft rounded shapes
- Slow fade in animation
- Minimal text
- Follow UI specifications from uploaded folder

### 10.2 Onboarding Flow
\n**Screen 1:**
- Short text introduction
- One Continue button at bottom
- Soft slide in animation
- Simple layout with large readable text
- Calm color palette
- Avoid clutter\n- Follow UI specifications from uploaded folder
\n**Screen 2 - Profile Selection:**
- Four selection cards:\n  - Employee
  - Self employed
  - Small business\n  - Corporation
- Each card has simple icon and title
- Equal spacing between cards
- Cards scale up when tapped
- Light background with thin dividers
- Follow UI specifications from uploaded folder

**Screen 3 - State Selection:**
- Clean dropdown with simple arrow icon
- Dropdown items fade in when opened
- All items readable
- Proceed button slides up from bottom
- Avoid busy visuals
- Follow UI specifications from uploaded folder

### 10.3 Home Screen
- Four large buttons in grid layout:\n  - Start calculation
  - View past results
  - Tax education
  - Settings
- Simple icons for each button
- Subtle shadows on buttons
- Small scale up effect on tap
- Minimal page design
- Follow UI specifications from uploaded folder

### 10.4 Calculation Flow
\n**Step 1 - Income Type Screen:**
- Unified earnings calculation module appears first
- Dropdown to select calculation mode (Annual, Monthly, Daily)
- Input fields dynamically change based on mode selection
- Clear display of calculated annual total\n- Fields appear one by one with fade animation
- Simple labels above fields
- Clean numeric keypad for number entry
- Short hints without long explanations
- Continue button disabled until all required fields filled
- Follow UI specifications from uploaded folder

**Step 2 - Reliefs and Deductions:**
- Fields for:\n  - Pension
  - NHF
  - NHIS
  - Rent
- Fields slide up as user scrolls
- Vertical form layout with rounded corners
- Follow UI specifications from uploaded folder
\n**Step 3 - Business Section (conditional):**
- Appears only if needed based on profile\n- Collapsible sections with smooth slide animation
- Fields for:
  - Revenue
  - Expenses
  - VAT collected
  - VAT paid\n- Icons for each category
- Cards expand when opened
- Subtle border on each card
- Follow UI specifications from uploaded folder

**Step 4 - Review Inputs:**
- All entries shown in simple stacked cards
- Each card shows summary with small arrow icon to expand
- Blocks animate with small slide\n- Slow vertical slide when expanding details
- Wide spacing between items
- Avoid bright colors\n- Follow UI specifications from uploaded folder

**Step 5 - Calculate:**
- Short loading motion for one second
- Circular progress animation
- Follow UI specifications from uploaded folder
\n### 10.5 Results Screen
- Total tax displayed at top in bold number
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
- Follow UI specifications from uploaded folder

### 10.6 Education Section
- Short text in blocks
- Small icons for each topic
- Text fades in\n- Cards reveal definitions\n- Each block animates with gentle rise
- Short line length
- Avoid heavy colors\n- Follow UI specifications from uploaded folder

### 10.7 History Screen
- List of past results in cards
- Each card shows date and summary
- Right arrow icon on cards
- Cards slide in from right\n- Tap to open\n- Summary opens with vertical expansion
- Soft shadows on cards
- Neutral backgrounds
- Follow UI specifications from uploaded folder

### 10.8 Settings Screen
- Simple toggles for:
  - Animations toggle
  - Dark or light theme\n- State selection dropdown
- Each row slides slightly when tapped
- Clean layout with spaced rows
- Buttons animate with slight scale\n- Follow UI specifications from uploaded folder

## 11. Detailed UI/UX Design Prompts

### 11.1 Splash Screen Prompt
Design a clean splash screen with a white background. Place the app logo in the center. Use soft rounded shapes. Add a slow fade in animation. Keep all text minimal. Reference uploaded UI folder for design specifications.

### 11.2 Onboarding Prompt
Create a simple onboarding layout with short copy. Use large readable text. Use one action button at the bottom. Animate transitions with soft slide motions. Use a calm color palette. Avoid clutter. Reference uploaded UI folder for design specifications.

### 11.3 Profile Selection Prompt
Design four selection cards. Each card has a simple icon and a title. Use equal spacing. When a card is tapped, it scales slightly. Keep background light. Use thin dividers. Reference uploaded UI folder for design specifications.

### 11.4 State Selection Prompt
Show a clean dropdown. Use a simple arrow icon. When the dropdown opens, animate items with a soft fade. Keep all items readable. Avoid busy visuals. Reference uploaded UI folder for design specifications.

### 11.5 Home Screen Prompt
Use four large buttons arranged in a grid. Add simple icons for each. Buttons have subtle shadows. On tap, use a small scale up effect. Keep the page minimal. Reference uploaded UI folder for design specifications.

### 11.6 Input Form Prompt
Use a vertical form layout. Labels appear above fields. Fields have rounded corners. Each field fades in as the user scrolls. Use a clean numeric keypad for numbers. Show short hints but avoid long explanations. Include unified earnings calculation module with dropdown for mode selection and dynamic input fields. Reference uploaded UI folder for design specifications.\n
### 11.7 Review Screen Prompt
Use stacked cards. Each card shows a summary. Add a small arrow icon to expand details. Use a slow vertical slide when expanding. Keep spacing wide. Avoid bright colors. Reference uploaded UI folder for design specifications.

### 11.8 Results Prompt
Use a bold number for total tax. Animate with a count up. Show categories in expandable cards. Use thin dividers. Show legal notes in a small text block below. Keep the page calm and structured. Reference uploaded UI folder for design specifications.

### 11.9 VAT and Business Input Prompt
Use collapsible sections. Each section opens with a smooth slide. Show icons for revenue, expenses and VAT. Use a subtle border on each card. Reference uploaded UI folder for design specifications.

### 11.10 History Prompt
List items in cards. Each card shows date and summary. Add a right arrow icon. Cards enter with a slide from the right. Use soft shadows. Keep backgrounds neutral. Reference uploaded UI folder for design specifications.

### 11.11 Education Prompt
Use short text in blocks. Add small icons. Animate each block with a gentle rise. Keep line length short. Avoid heavy colors. Reference uploaded UI folder for design specifications.\n
### 11.12 Settings Prompt
Use simple toggles. Each row slides slightly when tapped. Place state selector here too. Use a clean layout with spaced rows. Reference uploaded UI folder for design specifications.

## 12. Reference Files
- UI Design Folder: User will upload folder containing UI specifications and component styles