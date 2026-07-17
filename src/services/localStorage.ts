import type { ActivitySession, ActivitySettings } from "../types/session";

export const STORAGE_KEYS = {
  settings: "vita-card:settings",
  session: "vita-card:session",
  favorites: "vita-card:favorites"
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export function readJson<T>(key: StorageKey, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    if (!value) return fallback;
    return JSON.parse(value) as T;
  } catch {
    window.localStorage.removeItem(key);
    return fallback;
  }
}

export function writeJson<T>(key: StorageKey, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error("本地存储空间不可用，请清理浏览器缓存后重试。");
  }
}

export function loadSettings(fallback: ActivitySettings): ActivitySettings {
  return readJson<ActivitySettings>(STORAGE_KEYS.settings, fallback);
}

export function saveSettings(settings: ActivitySettings): void {
  writeJson(STORAGE_KEYS.settings, settings);
}

export function loadSession(): ActivitySession | null {
  return readJson<ActivitySession | null>(STORAGE_KEYS.session, null);
}

export function saveSession(session: ActivitySession): void {
  writeJson(STORAGE_KEYS.session, session);
}

export function clearSession(): void {
  window.localStorage.removeItem(STORAGE_KEYS.session);
}

export function loadFavorites(): string[] {
  const ids = readJson<string[]>(STORAGE_KEYS.favorites, []);
  return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
}

export function saveFavorites(ids: string[]): void {
  writeJson(STORAGE_KEYS.favorites, Array.from(new Set(ids)));
}
