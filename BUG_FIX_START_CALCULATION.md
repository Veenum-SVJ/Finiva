# Bug Fix: Start Calculation Button Not Working

## Problem
The "Start Calculation" button on the HomeScreen was not working properly. Users were unable to proceed to the calculator after completing onboarding, or the page would appear blank/redirect back.

## Root Causes

### Issue 1: Storage Key Mismatch
The OnboardingFlow and SettingsPage were saving user profile and state directly to localStorage using custom keys (`user_profile` and `user_state`), but the CalculatorPage was trying to read them using the storage utility which uses a different key structure (`tax_calculator_settings`).

### Issue 2: Redirect Loop
The CalculatorPage was checking for profile/state and redirecting to `/home` if they weren't set, which prevented users from accessing the calculator at all.

### Issue 3: No Inline Selection
The CalculatorPage had no UI for selecting profile and state, making it impossible to use the calculator if the onboarding data wasn't properly saved.

## Solution

### 1. Updated OnboardingFlow.tsx
- Added import for `saveUserProfile` and `saveUserState` from storage utility
- Changed `handleContinueFromStep2` to use `saveUserProfile(selectedProfile)` instead of direct localStorage
- Changed `handleComplete` to use `saveUserState(selectedState)` instead of direct localStorage
- Added proper TypeScript typing for `NigerianState`

### 2. Updated SettingsPage.tsx
- Added import for `getSettings` and `saveUserState` from storage utility
- Changed state loading to use `getSettings()` instead of direct localStorage access
- Changed `handleStateChange` to use `saveUserState()` instead of direct localStorage

### 3. Updated CalculatorPage.tsx (Major Changes)
- **Removed redirect logic** - No longer redirects when profile/state are missing
- **Added inline profile/state selection** - Users can now select their profile and state directly on the calculator page
- **Added handlers** - `handleProfileChange` and `handleStateChange` that save to storage utility
- **Added selection UI** - New card at the top with dropdowns for profile and state
- **Added validation alert** - Shows message when profile/state are not selected
- **Removed early return** - Removed `if (!profile) return null;` check that was blocking the page
- **Updated imports** - Added `NIGERIAN_STATES`, `NigerianState`, `saveUserProfile`, `saveUserState`
- **Changed back button** - Now navigates to `/home` instead of `/`

## Files Modified
- `/workspace/app-8p15z78cs45d/src/pages/OnboardingFlow.tsx`
- `/workspace/app-8p15z78cs45d/src/pages/SettingsPage.tsx`
- `/workspace/app-8p15z78cs45d/src/pages/CalculatorPage.tsx`

## User Experience Improvements

### Before
1. User completes onboarding
2. Clicks "Start Calculation"
3. Page redirects back or shows nothing
4. User is stuck and cannot calculate taxes

### After
1. User completes onboarding (profile/state saved automatically)
2. Clicks "Start Calculation"
3. Calculator page loads with profile/state pre-selected
4. If profile/state not set, user can select them inline
5. User can change profile/state anytime on the calculator page
6. User proceeds to enter data and calculate taxes

## Testing Recommendations
1. ✅ Clear localStorage and test full onboarding flow
2. ✅ Complete onboarding and verify calculator opens with pre-selected values
3. ✅ Skip onboarding and go directly to calculator - verify inline selection works
4. ✅ Change profile/state in calculator and verify it saves
5. ✅ Change state in settings and verify it persists in calculator
6. ✅ Verify all calculations work correctly with saved profile/state

## Technical Details

### Storage Structure
The app uses a centralized storage utility (`src/utils/storage.ts`) that:
- Stores settings under key `tax_calculator_settings`
- Encrypts data using base64 encoding
- Provides type-safe functions for saving/loading settings

### Settings Object Structure
```typescript
interface UserSettings {
  profile: UserProfile | null;
  state: NigerianState | null;
  darkMode: boolean;
}
```

### Storage Functions Used
- `getSettings()`: Returns current user settings
- `saveUserProfile(profile)`: Saves user profile to settings
- `saveUserState(state)`: Saves user state to settings

### New CalculatorPage Features
- **Inline Selection**: Profile and state can be selected directly on the calculator page
- **Auto-save**: Changes to profile/state are automatically saved to storage
- **Validation**: Alert shown when profile/state are not selected
- **Persistence**: Selected values persist across page refreshes
- **Flexibility**: Users can change profile/state anytime without going back to settings

## Prevention
To prevent similar issues in the future:
1. ✅ Always use storage utility functions instead of direct localStorage access
2. ✅ Use TypeScript types to ensure type safety
3. ✅ Test the complete user flow from onboarding to feature usage
4. ✅ Provide inline selection UI for critical user inputs
5. ✅ Avoid redirect loops - show selection UI instead of redirecting
6. ✅ Document storage keys and structure in code comments
