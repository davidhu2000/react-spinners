import { expect, test, type Page } from "@playwright/test";
import { version } from "react";
import { loaderCount } from "./Gallery";

let problems: string[];

test.beforeEach(({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type())) problems.push(message.text());
  });
});

async function expectEveryLoaderToAnimate(page: Page) {
  const loaders = page.locator("[data-loader]");
  await expect(loaders).toHaveCount(loaderCount);
  await expect
    .poll(() =>
      loaders.evaluateAll((elements) =>
        elements
          .filter((element) => element.getAnimations({ subtree: true }).length === 0)
          .map((element) => element.getAttribute("data-loader"))
      )
    )
    .toEqual([]);
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("server-rendered loaders animate", async ({ page }) => {
    await page.goto("/server");
    await expectEveryLoaderToAnimate(page);
  });
});

for (const [name, path] of [
  ["hydrated", "/hydrate"],
  ["client-rendered", "/client"],
  ["Shadow DOM", "/shadow"],
]) {
  test(`${name} loaders animate without warnings`, async ({ page }) => {
    await page.goto(path);
    await expectEveryLoaderToAnimate(page);
    expect(problems).toEqual([]);
  });
}

test("loaders animate in a streamed Suspense fallback", async ({ page }) => {
  test.skip(parseInt(version) < 18, "React 18 added streaming with Suspense");
  // The response stays open, as it would while the real content is loading.
  await page.goto("/stream", { waitUntil: "commit" });
  await expectEveryLoaderToAnimate(page);
});
