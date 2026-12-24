export function defineKeyframes(id: string, frames: string) {
  const name = `react-spinners-${id}`;
  return { name, css: `@keyframes ${name} { ${frames} }` };
}

type Animation = ReturnType<typeof defineKeyframes>;

export function Keyframes({ animations }: { animations: Animation[] }) {
  // React 19 uses href and precedence to share one <style> between identical spinners.
  return (
    <style href={animations.map(({ name }) => name).join("-")} precedence="react-spinners">
      {animations.map(({ css }) => css).join("")}
    </style>
  );
}
