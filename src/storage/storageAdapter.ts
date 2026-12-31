import {
  addUidsToBitset,
  clearUidsFromBitset,
  countBitsInBitset,
  mergeBase64Bitsets,
} from '../utils/bitset';

const DB_NAME = 'farra_storage_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';

export const STORAGE_KEYS = {
  PLAYED_BITSET: 'farra:v1:played_bitset',
  ACTIVE_MATCH: 'farra:v1:active_match',
  PREFERENCES: 'farra:v1:preferences',
} as const;

export interface UserPreferences {
  muted: boolean;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  muted: false,
};

function openIndexedDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);

  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGet(key: string): Promise<string | null> {
  const db = await openIndexedDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSet(key: string, value: string): Promise<boolean> {
  const db = await openIndexedDb();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbDelete(key: string): Promise<boolean> {
  const db = await openIndexedDb();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

/**
 * Resilient storage adapter:
 * - Primary: window.localStorage wrapped in try/catch
 * - Automatic fallback: IndexedDB when QuotaExceededError / SecurityError / unavailability occurs
 * - In-memory mirror guarantees zero runtime exceptions in restricted contexts
 */
export class ResilientStorageAdapter {
  private memoryCache = new Map<string, string>();
  private lastBackend: 'localStorage' | 'indexedDB' | 'memory' = 'localStorage';

  get activeBackend(): 'localStorage' | 'indexedDB' | 'memory' {
    return this.lastBackend;
  }

  getItemSync(key: string): string | null {
    try {
      if (typeof localStorage !== 'undefined') {
        const val = localStorage.getItem(key);
        if (val !== null) {
          this.memoryCache.set(key, val);
          return val;
        }
      }
    } catch {
      // Fall through to memory cache
    }
    return this.memoryCache.get(key) ?? null;
  }

  async getItem(key: string): Promise<string | null> {
    try {
      if (typeof localStorage !== 'undefined') {
        const val = localStorage.getItem(key);
        if (val !== null) {
          this.memoryCache.set(key, val);
          this.lastBackend = 'localStorage';
          return val;
        }
      }
    } catch {
      // Fall through to IndexedDB
    }

    const fromIdb = await idbGet(key);
    if (fromIdb !== null) {
      this.memoryCache.set(key, fromIdb);
      this.lastBackend = 'indexedDB';
      return fromIdb;
    }

    return this.memoryCache.get(key) ?? null;
  }

  async setItem(key: string, value: string): Promise<'localStorage' | 'indexedDB' | 'memory'> {
    this.memoryCache.set(key, value);

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
        this.lastBackend = 'localStorage';
        return 'localStorage';
      }
    } catch {
      // QuotaExceededError or SecurityError -> seamlessly fall back to IndexedDB
    }

    const savedIdb = await idbSet(key, value);
    if (savedIdb) {
      this.lastBackend = 'indexedDB';
      return 'indexedDB';
    }

    this.lastBackend = 'memory';
    return 'memory';
  }

  async removeItem(key: string): Promise<void> {
    this.memoryCache.delete(key);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch {
      // Ignore
    }
    await idbDelete(key);
  }

  // --- Played Questions Bitset ---

  async loadPlayedBitset(): Promise<string> {
    return (await this.getItem(STORAGE_KEYS.PLAYED_BITSET)) ?? '';
  }

  async savePlayedBitset(base64Bitset: string): Promise<void> {
    await this.setItem(STORAGE_KEYS.PLAYED_BITSET, base64Bitset);
  }

  async markUidsPlayed(uids: Iterable<number>): Promise<string> {
    const current = await this.loadPlayedBitset();
    const updated = addUidsToBitset(current, uids);
    await this.savePlayedBitset(updated);
    return updated;
  }

  async clearCategoryPlayedUids(uids: Iterable<number>): Promise<string> {
    const current = await this.loadPlayedBitset();
    const updated = clearUidsFromBitset(current, uids);
    await this.savePlayedBitset(updated);
    return updated;
  }

  // --- Active Match Zero-Loss Auto-Save ---

  async saveActiveMatch<T>(state: T): Promise<void> {
    try {
      const serialized = JSON.stringify(state);
      await this.setItem(STORAGE_KEYS.ACTIVE_MATCH, serialized);
    } catch {
      // Ignore unserializable edge case
    }
  }

  async loadActiveMatch<T>(): Promise<T | null> {
    const raw = await this.getItem(STORAGE_KEYS.ACTIVE_MATCH);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  async clearActiveMatch(): Promise<void> {
    await this.removeItem(STORAGE_KEYS.ACTIVE_MATCH);
  }

  // --- Preferences ---

  loadPreferencesSync(): UserPreferences {
    const raw = this.getItemSync(STORAGE_KEYS.PREFERENCES);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    try {
      const parsed = JSON.parse(raw) as Partial<UserPreferences>;
      return {
        muted: Boolean(parsed.muted),
      };
    } catch {
      return { ...DEFAULT_PREFERENCES };
    }
  }

  async savePreferences(prefs: UserPreferences): Promise<void> {
    await this.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(prefs));
  }
}

export const storageAdapter = new ResilientStorageAdapter();

// --- Compact Sync Code Export / Import (Phone <-> TV Transfer) ---

const SYNC_PREFIX = 'FARRA1:';

export interface SyncImportResult {
  ok: boolean;
  bitset: string;
  playedCount: number;
  errorAr?: string;
}

/**
 * Generates a compact sync string (prefix + Base64 bitset) for phone-to-TV history transfer.
 */
export function exportHistorySyncCode(playedBitset: string): string {
  const clean = playedBitset.trim();
  return `${SYNC_PREFIX}${clean}`;
}

/**
 * Parses and validates an imported sync code, optionally merging with local played history.
 */
export function importHistorySyncCode(
  syncCode: string,
  existingBitset = '',
  mode: 'merge' | 'replace' = 'merge',
): SyncImportResult {
  const trimmed = syncCode.trim();
  if (!trimmed.startsWith(SYNC_PREFIX)) {
    return {
      ok: false,
      bitset: existingBitset,
      playedCount: countBitsInBitset(existingBitset),
      errorAr: 'رمز المزامنة غير صالح. يجب أن يبدأ بـ FARRA1:',
    };
  }

  const payload = trimmed.slice(SYNC_PREFIX.length).trim();
  if (payload && !/^[A-Za-z0-9+/=]+$/.test(payload)) {
    return {
      ok: false,
      bitset: existingBitset,
      playedCount: countBitsInBitset(existingBitset),
      errorAr: 'رمز المزامنة يحتوي على أحرف غير صالحة.',
    };
  }

  const nextBitset = mode === 'merge' ? mergeBase64Bitsets(existingBitset, payload) : payload;
  return {
    ok: true,
    bitset: nextBitset,
    playedCount: countBitsInBitset(nextBitset),
  };
}
