/**
 * Safe browser storage helpers for harmless demo preferences and study progress.
 * Security rule: Never persist passwords, auth tokens, or raw uploaded document contents.
 */

const PREFIX = 'learnmate_demo_v1_';

export function loadLocalState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveLocalState<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing failures gracefully
  }
}

export function removeLocalState(key: string): void {
  try {
    window.localStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    // Ignore errors gracefully
  }
}
