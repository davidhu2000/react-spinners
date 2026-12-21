"use client";

import * as React from "react";
import { Animation, createAnimationSheet } from "./animation";

const defaultSheet = createAnimationSheet();
const useStyleEffect =
  React.useInsertionEffect ??
  (typeof window === "undefined" ? React.useEffect : React.useLayoutEffect);

function useSheetAnimations(loading: boolean, ...animations: Animation[]) {
  useStyleEffect(() => {
    if (loading) animations.forEach(defaultSheet.insert);
  });
}

// React 16.0–16.7 can still render loaders without hooks.
function insertLegacyAnimations(loading: boolean, ...animations: Animation[]) {
  if (loading && typeof document !== "undefined") animations.forEach(defaultSheet.insert);
}

export const useAnimations =
  typeof React.useContext === "function" ? useSheetAnimations : insertLegacyAnimations;
