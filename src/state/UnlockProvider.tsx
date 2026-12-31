import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

const PASSCODE = "RecentWork2026";

/** In-memory only — resets to locked on every page reload. */
let unlockedFlag = false;

/** Used outside React (e.g. route resolution) to check the same gate. */
export function isUnlocked(): boolean {
  return unlockedFlag;
}

type UnlockContextValue = {
  unlocked: boolean;
  unlock: (code: string) => boolean;
};

const UnlockContext = createContext<UnlockContextValue | null>(null);

export function UnlockProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);

  const unlock = useCallback((code: string) => {
    const ok = code.trim() === PASSCODE;
    if (ok) {
      unlockedFlag = true;
      setUnlocked(true);
    }
    return ok;
  }, []);

  const value = useMemo(() => ({ unlocked, unlock }), [unlocked, unlock]);

  return <UnlockContext.Provider value={value}>{children}</UnlockContext.Provider>;
}

export function useUnlock(): UnlockContextValue {
  const ctx = useContext(UnlockContext);
  if (!ctx) {
    throw new Error("useUnlock must be used within UnlockProvider");
  }
  return ctx;
}
