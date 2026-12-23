export function keyframes(loaderName: string, frames: string, suffix: string) {
  return { name: `react-spinners-${loaderName}-${suffix}`, frames };
}

export type Animation = ReturnType<typeof keyframes>;

export function createAnimationSheet(nonce?: string) {
  const currentFrames = new Map<string, string>();
  let element: HTMLStyleElement | undefined;

  function insert({ name, frames }: Animation) {
    if (!element || !document.head.contains(element)) {
      element = document.createElement("style");
      if (nonce) element.nonce = nonce;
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

  return { nonce, insert, remove: () => element?.remove() };
}
