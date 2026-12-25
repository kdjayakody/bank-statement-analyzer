const STORAGE_KEY = 'bank-statement-analyzer.geminiApiKey';

const readEnvApiKey = (): string => {
  const fromProcess =
    (typeof process !== 'undefined' &&
      (process.env.API_KEY || process.env.GEMINI_API_KEY)) ||
    '';
  return String(fromProcess).trim();
};

export const getStoredApiKey = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
};

export const setStoredApiKey = (apiKey: string): void => {
  localStorage.setItem(STORAGE_KEY, apiKey.trim());
};

export const clearStoredApiKey = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getEnvApiKey = (): string => readEnvApiKey();

export const getApiKey = (): string => getStoredApiKey() || getEnvApiKey();

export const hasApiKey = (): boolean => getApiKey().length > 0;

export const isUsingEnvApiKey = (): boolean =>
  getStoredApiKey().length === 0 && getEnvApiKey().length > 0;
