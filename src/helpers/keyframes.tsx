import { useContext } from "react";

import { NonceContext } from "./SpinnersProvider";

interface Animation {
  name: string;
  css: string;
}

export function defineKeyframes(id: string, frames: string): Animation {
  const name = `react-spinners-${id}`;
  return { name, css: `@keyframes ${name} { ${frames} }` };
}

export function Keyframes({ animations }: { animations: Animation[] }) {
  const nonce = useContext(NonceContext);
  const css = animations.map(({ css }) => css).join("");

  // React 19 drops the nonce from shared styles, so each spinner renders its own.
  // Browsers hide the nonce attribute, which React would report as a hydration mismatch.
  if (nonce) {
    return (
      <style nonce={nonce} suppressHydrationWarning>
        {css}
      </style>
    );
  }

  // React 19 uses href and precedence to share one <style> between identical spinners.
  return (
    <style href={animations.map(({ name }) => name).join("-")} precedence="react-spinners">
      {css}
    </style>
  );
}
