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

export function createAnimation(loaderName: string, frames: string, suffix: string) {
  const animation = keyframes(loaderName, frames, suffix);
  if (typeof document !== "undefined") defaultSheet.insert(animation);
  return animation.name;
}
