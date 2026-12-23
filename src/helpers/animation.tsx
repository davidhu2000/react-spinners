export function createAnimation(loaderName: string, frames: string, suffix: string) {
  const name = `react-spinners-${loaderName}-${suffix}`;
  return { name, css: `@keyframes ${name} { ${frames} }` };
}

type Animation = ReturnType<typeof createAnimation>;

export function Keyframes({ animations }: { animations: Animation[] }) {
  return <style>{animations.map(({ css }) => css).join("")}</style>;
}
