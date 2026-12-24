// Stands in for react-dom/client on React 16 and 17.
import type { ReactNode } from "react";
import * as ReactDOM from "react-dom";

type Render = (app: ReactNode, container: Element | DocumentFragment) => void;
const { render, hydrate } = ReactDOM as unknown as { render: Render; hydrate: Render };

export function createRoot(container: Element | DocumentFragment) {
  return { render: (app: ReactNode) => render(app, container) };
}

export function hydrateRoot(container: Element, app: ReactNode) {
  hydrate(app, container);
}
