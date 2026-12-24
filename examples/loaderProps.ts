/** Each loader's numeric props and their defaults, read from `src` by vite.config.mjs. */
declare const __LOADER_DEFAULTS__: Record<string, Record<string, number>>;
const defaults = __LOADER_DEFAULTS__;

export interface SpinnerSettings {
  color: string;
  scale: number;
  speed: number;
}

/** A loader's size props scaled by `scale`; `sizeProps(name, 1)` are its defaults. */
export function sizeProps(name: string, scale: number): Record<string, number> {
  return Object.fromEntries(
    Object.entries(defaults[name] ?? {}).map(([prop, value]) => [
      prop,
      // A count, not a size.
      prop === "barCount" ? value : Math.max(1, Math.round(value * scale)),
    ])
  );
}

/** The JSX a user would paste, omitting anything left at its default. */
export function buildSnippet(
  name: string,
  { color, scale, speed }: SpinnerSettings,
  sizes = sizeProps(name, scale)
): string {
  const props = [`color="${color}"`];
  const defaultSizes = sizeProps(name, 1);

  for (const [prop, value] of Object.entries(sizes)) {
    if (value !== defaultSizes[prop]) {
      props.push(`${prop}={${value}}`);
    }
  }

  if (speed !== 1) {
    props.push(`speedMultiplier={${speed}}`);
  }

  const jsx =
    props.length > 1 ? `<${name}\n  ${props.join("\n  ")}\n/>` : `<${name} ${props[0]} />`;

  return `import { ${name} } from "react-spinners";\n\n${jsx}`;
}
