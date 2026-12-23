export function createAnimation(loaderName: string, frames: string, suffix: string) {
  const name = `react-spinners-${loaderName}-${suffix}`;
  return { name, css: `@keyframes ${name} { ${frames} }` };
}

type Animation = ReturnType<typeof createAnimation>;

export function Keyframes({ animations }: { animations: Animation[] }) {
  // React 19 uses href and precedence to share one <style> between identical spinners.
  return (
    <style href={animations.map(({ name }) => name).join("-")} precedence="react-spinners">
      {animations.map(({ css }) => css).join("")}
    </style>
  );
}
