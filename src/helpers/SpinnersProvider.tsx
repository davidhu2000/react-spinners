"use client";

import * as React from "react";
import { Animation, createAnimationSheet } from "./animation";

const defaultSheet = createAnimationSheet();
const SheetContext = React.createContext?.(defaultSheet);
const useStyleEffect =
  React.useInsertionEffect ??
  (typeof window === "undefined" ? React.useEffect : React.useLayoutEffect);

export function SpinnersProvider({
  container,
  nonce,
  children,
}: {
  container?: HTMLElement | ShadowRoot;
  nonce?: string;
  children: React.ReactNode;
}) {
  const sheet = React.useMemo(() => createAnimationSheet(nonce, container), [nonce, container]);
  useStyleEffect(() => sheet.remove, [sheet]);
  return <SheetContext.Provider value={sheet}>{children}</SheetContext.Provider>;
}

function useSheetAnimations(loading: boolean, ...animations: Animation[]) {
  const sheet = React.useContext(SheetContext);
  useStyleEffect(() => {
    if (loading) animations.forEach(sheet.insert);
  });
}

// React 16.0–16.7 can still render loaders without a provider.
function insertLegacyAnimations(loading: boolean, ...animations: Animation[]) {
  if (loading && typeof document !== "undefined") animations.forEach(defaultSheet.insert);
}

export const useAnimations =
  typeof React.useContext === "function" ? useSheetAnimations : insertLegacyAnimations;
