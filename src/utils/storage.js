const STORAGE_KEY = 'budget-tracker-transactions';
const CURRENCY_KEY = 'budget-tracker-currency';

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // localStorage unavailable (e.g. private browsing quota exceeded)
  }
}

export function loadCurrency() {
  try {
    return localStorage.getItem(CURRENCY_KEY) || 'USD';
  } catch {
    return 'USD';
  }
}

export function saveCurrency(currency) {
  try {
    localStorage.setItem(CURRENCY_KEY, currency);
  } catch {
    // ignore
  }
}
