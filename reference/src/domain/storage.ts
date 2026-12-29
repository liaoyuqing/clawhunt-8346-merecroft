import type { StoredResult } from '../types';

export const RESULT_KEY = 'merecroft-result';

function getStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readRawResult(): unknown {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(RESULT_KEY);
    if (raw === null) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export function hasRawResult(): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    return storage.getItem(RESULT_KEY) !== null;
  } catch {
    return false;
  }
}

export function writeStoredResult(result: StoredResult): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(RESULT_KEY, JSON.stringify(result));
    return true;
  } catch {
    return false;
  }
}

export function clearStoredResult(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(RESULT_KEY);
  } catch {
    // Storage can be unavailable in private mode; ignoring keeps the quiz usable.
  }
}
