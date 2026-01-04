# Bug Fix: Start Calculation Button Not Working

## Problem
The "Start Calculation" button on the HomeScreen was not working properly. Users were unable to proceed to the calculator after completing onboarding.

## Root Cause
The OnboardingFlow and SettingsPage were saving user profile and state directly to localStorage using custom keys (`user_profile` and `user_state`), but the CalculatorPage was trying to read them using the storage utility which uses a different key structure (`tax_calculator_settings`).

This mismatch caused the CalculatorPage to think the user hadn't completed setup, leading to a redirect loop.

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

### 3. Updated CalculatorPage.tsx
- Changed redirect destination from `/` to `/home` when profile/state is missing
- This prevents redirect to splash screen and instead takes user back to home menu

## Files Modified
- `/workspace/app-8p15z78cs45d/src/pages/OnboardingFlow.tsx`
- `/workspace/app-8p15z78cs45d/src/pages/SettingsPage.tsx`
- `/workspace/app-8p15z78cs45d/src/pages/CalculatorPage.tsx`

## Testing Recommendations
1. Clear localStorage and test full onboarding flow
2. Complete onboarding and verify calculator opens
3. Change state in settings and verify it persists
4. Verify all calculations work correctly with saved profile/state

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

## Prevention
To prevent similar issues in the future:
1. Always use storage utility functions instead of direct localStorage access
2. Use TypeScript types to ensure type safety
3. Test the complete user flow from onboarding to feature usage
4. Document storage keys and structure in code comments
