"use client";

import { createContext, useEffect, useLayoutEffect, useMemo, type ReactNode } from "react";
import { createAnimationSheet } from "./animation";

export const SheetContext = createContext(createAnimationSheet());
export const useStyleEffect = typeof document === "undefined" ? useEffect : useLayoutEffect;

export function SpinnersProvider({ nonce, children }: { nonce: string; children: ReactNode }) {
  const sheet = useMemo(() => createAnimationSheet(nonce), [nonce]);
  useStyleEffect(() => sheet.remove, [sheet]);

  return <SheetContext.Provider value={sheet}>{children}</SheetContext.Provider>;
}
