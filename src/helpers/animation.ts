import { useEffect, useLayoutEffect } from "react";

export function keyframes(loaderName: string, frames: string, suffix: string) {
  return { name: `react-spinners-${loaderName}-${suffix}`, frames };
}

export type Animation = ReturnType<typeof keyframes>;

export function createAnimationSheet() {
  const currentFrames = new Map<string, string>();
  let element: HTMLStyleElement | undefined;

  function insert({ name, frames }: Animation) {
    if (!element || !document.head.contains(element)) {
      element = document.createElement("style");
      // Chromium needs a matching selector to start animations on already-painted SSR markup.
      element.textContent = '[style*="react-spinners-"] {}';
      document.head.appendChild(element);
      currentFrames.clear();
    }

    const sheet = element.sheet;
    if (!sheet || currentFrames.get(name) === frames) return;

    if (currentFrames.has(name)) {
      for (let i = sheet.cssRules.length - 1; i >= 0; i--) {
        if ((sheet.cssRules[i] as CSSKeyframesRule).name === name) {
          sheet.deleteRule(i);
          break;
        }
      }
    }

    sheet.insertRule(`@keyframes ${name} { ${frames} }`, sheet.cssRules.length);
    currentFrames.set(name, frames);
  }

  return { insert };
}

const defaultSheet = createAnimationSheet();
const useStyleEffect = typeof document === "undefined" ? useEffect : useLayoutEffect;

// A streamed Suspense fallback can be visible without ever mounting on the client.
export function createAnimation(loaderName: string, frames: string, suffix: string) {
  const animation = keyframes(loaderName, frames, suffix);
  if (typeof document !== "undefined" && document.head) defaultSheet.insert(animation);
  return animation;
}

export function useAnimations(loading: boolean, ...animations: Animation[]) {
  // During document hydration recovery, React can replace the head before layout.
  useStyleEffect(() => {
    if (loading) animations.forEach(defaultSheet.insert);
  });
}
