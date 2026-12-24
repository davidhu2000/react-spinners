// @vitest-environment node

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import * as Loaders from "../loaders";

it.each(Object.entries(Loaders))("renders %s with its keyframes on the server", (name, Loader) => {
  expect(renderToStaticMarkup(createElement(Loader))).toContain(
    `@keyframes react-spinners-${name}-`
  );
});
