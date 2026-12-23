import { useEffect, useLayoutEffect, useState, type ReactElement } from "react";
import { createAnimationSheet, keyframes, type Animation } from "./animation";

const sheet = createAnimationSheet();
const useStyleEffect = typeof document === "undefined" ? useEffect : useLayoutEffect;

function AnimationStyles({ animations }: { animations: Animation[] }) {
  const [mounted, setMounted] = useState(false);

  useStyleEffect(() => {
    animations.forEach(sheet.insert);
    setMounted(true);
  }, [animations]);

  // A streamed Suspense fallback can be visible without ever mounting on the client.
  if (mounted) return null;

  return (
    <style>
      {animations.map(({ name, frames }) => `@keyframes ${name} { ${frames} }`).join("")}
    </style>
  );
}

export type Keyframes = (frames: string, suffix: string) => string;

export function createLoader<Props extends { loading?: boolean }>(
  name: string,
  render: (props: Props, animate: Keyframes) => ReactElement
) {
  function Loader({ loading = true, ...props }: Props) {
    if (!loading) return null;

    const animations: Animation[] = [];
    const element = render(props as Props, (frames, suffix) => {
      const animation = keyframes(name, frames, suffix);
      animations.push(animation);
      return animation.name;
    });

    return (
      <>
        {element}
        <AnimationStyles animations={animations} />
      </>
    );
  }

  Loader.displayName = name;
  return Loader;
}
