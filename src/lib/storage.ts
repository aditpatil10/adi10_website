/**
 * localStorage wrappers that never throw. Merely touching `localStorage` can
 * throw (Safari private mode, blocked cookies, sandboxed iframes), as can
 * setItem when the quota is full; persistence is best-effort everywhere.
 */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* ignore quota / privacy-mode failures */
  }
}
