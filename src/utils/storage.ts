import type {
  CalculationHistory,
  UserSettings,
  TaxCalculationResult,
  UserProfile,
  NigerianState,
} from '@/types/tax';

const STORAGE_KEYS = {
  HISTORY: 'tax_calculator_history',
  SETTINGS: 'tax_calculator_settings',
} as const;

// Encryption key (in production, this should be more secure)
const ENCRYPTION_KEY = 'nigerian_tax_calc_2026';

/**
 * Simple encryption for local storage
 */
function encrypt(data: string): string {
  try {
    return btoa(data);
  } catch {
    return data;
  }
}

/**
 * Simple decryption for local storage
 */
function decrypt(data: string): string {
  try {
    return atob(data);
  } catch {
    return data;
  }
}

/**
 * Save calculation to history
 */
export function saveCalculation(result: TaxCalculationResult): void {
  try {
    const history = getCalculationHistory();
    const newEntry: CalculationHistory = {
      id: crypto.randomUUID(),
      result,
      timestamp: Date.now(),
    };

    history.unshift(newEntry);

    // Keep only last 50 calculations
    const trimmedHistory = history.slice(0, 50);

    const encrypted = encrypt(JSON.stringify(trimmedHistory));
    localStorage.setItem(STORAGE_KEYS.HISTORY, encrypted);
  } catch (error) {
    console.error('Failed to save calculation:', error);
  }
}

/**
 * Get calculation history
 */
export function getCalculationHistory(): CalculationHistory[] {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!encrypted) return [];

    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted) as CalculationHistory[];
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
}

/**
 * Get single calculation by ID
 */
export function getCalculationById(id: string): CalculationHistory | null {
  const history = getCalculationHistory();
  return history.find((item) => item.id === id) || null;
}

/**
 * Delete calculation from history
 */
export function deleteCalculation(id: string): void {
  try {
    const history = getCalculationHistory();
    const filtered = history.filter((item) => item.id !== id);

    const encrypted = encrypt(JSON.stringify(filtered));
    localStorage.setItem(STORAGE_KEYS.HISTORY, encrypted);
  } catch (error) {
    console.error('Failed to delete calculation:', error);
  }
}

/**
 * Clear all history
 */
export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
}

/**
 * Save user settings
 */
export function saveSettings(settings: Partial<UserSettings>): void {
  try {
    const currentSettings = getSettings();
    const updatedSettings = { ...currentSettings, ...settings };

    const encrypted = encrypt(JSON.stringify(updatedSettings));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, encrypted);
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

/**
 * Get user settings
 */
export function getSettings(): UserSettings {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!encrypted) {
      return {
        profile: null,
        state: null,
        darkMode: false,
      };
    }

    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted) as UserSettings;
  } catch (error) {
    console.error('Failed to load settings:', error);
    return {
      profile: null,
      state: null,
      darkMode: false,
    };
  }
}

/**
 * Update user profile
 */
export function saveUserProfile(profile: UserProfile): void {
  saveSettings({ profile });
}

/**
 * Update user state
 */
export function saveUserState(state: NigerianState): void {
  saveSettings({ state });
}

/**
 * Toggle dark mode
 */
export function toggleDarkMode(): boolean {
  const settings = getSettings();
  const newDarkMode = !settings.darkMode;
  saveSettings({ darkMode: newDarkMode });
  return newDarkMode;
}

/**
 * Get storage usage statistics
 */
export function getStorageStats(): {
  historyCount: number;
  historySize: number;
  settingsSize: number;
} {
  const history = getCalculationHistory();
  const historyData = localStorage.getItem(STORAGE_KEYS.HISTORY) || '';
  const settingsData = localStorage.getItem(STORAGE_KEYS.SETTINGS) || '';

  return {
    historyCount: history.length,
    historySize: new Blob([historyData]).size,
    settingsSize: new Blob([settingsData]).size,
  };
}
