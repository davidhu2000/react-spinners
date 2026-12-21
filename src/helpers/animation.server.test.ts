// @vitest-environment node

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import * as Loaders from "../loaders";

it.each(Object.entries(Loaders))(
  "renders %s with animation names on the server",
  (name, Loader) => {
    expect(renderToStaticMarkup(createElement(Loader))).toContain(`react-spinners-${name}-`);
  }
);
