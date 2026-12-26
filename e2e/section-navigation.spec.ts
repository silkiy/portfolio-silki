import { test, expect } from "@playwright/test";

test("the ID scene stays inside the hero while navigating to work and back", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const canvas = page.locator("canvas");
    await expect(canvas).toHaveAttribute("data-scene-settled", "true");
    await canvas.evaluate((node) => {
      node.dataset.persistence = "original";
    });
    await page
      .getByRole("link", { name: "Selected work", exact: true })
      .click();
    await expect(canvas).toHaveAttribute("data-persistence", "original");
    await expect
      .poll(() =>
        canvas.evaluate((node) => node.getBoundingClientRect().bottom),
      )
      .toBeLessThan(100);
    await page.locator("#work-tani-cerdas").scrollIntoViewIfNeeded();
    expect(
      await canvas.evaluate((node) => node.getBoundingClientRect().bottom),
    ).toBeLessThan(0);
    await page.screenshot({
      path: `artifacts/redesign/integrated-gallery-${width}.png`,
    });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(canvas).toHaveAttribute("data-scene-settled", "true");
    await expect(
      page.getByRole("group", { name: "Interactive WS ID card", exact: true }),
    ).toBeInViewport();
    await expect(canvas).toHaveAttribute("data-persistence", "original");
  }
});

test("section links align content directly below the fixed navigation", async ({
  page,
}) => {
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    await page.emulateMedia({ reducedMotion });
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      for (const [label, id] of [
        ["Work", "projects"],
        ["About", "resume"],
        ["Contact", "contact"],
      ]) {
        if (width < 760)
          await page.getByRole("button", { name: "Menu", exact: true }).click();
        const nav =
          width < 760
            ? page.getByRole("navigation", {
                name: "Mobile navigation",
                exact: true,
              })
            : page.getByRole("navigation", {
                name: "Main navigation",
                exact: true,
              });
        await nav.getByRole("link", { name: label, exact: true }).click();
        await expect
          .poll(() =>
            page.evaluate((target) => {
              const section = document.getElementById(target)!;
              const header = document.querySelector(".site-header")!;
              if (target === "contact") {
                const title = document
                  .getElementById("contact-title")!
                  .getBoundingClientRect();
                return Math.max(
                  0,
                  header.getBoundingClientRect().bottom - title.top,
                  title.bottom - window.innerHeight,
                );
              }
              return Math.abs(
                section.getBoundingClientRect().top -
                  header.getBoundingClientRect().bottom,
              );
            }, id),
          )
          .toBeLessThanOrEqual(2);
      }
      await page.goto("/blog");
      if (width < 760)
        await page.getByRole("button", { name: "Menu", exact: true }).click();
      await page
        .getByRole("navigation", {
          name: width < 760 ? "Mobile navigation" : "Main navigation",
          exact: true,
        })
        .getByRole("link", { name: "Work", exact: true })
        .click();
      await expect
        .poll(() =>
          page
            .locator("#projects")
            .evaluate((section) =>
              Math.abs(
                section.getBoundingClientRect().top -
                  document
                    .querySelector(".site-header")!
                    .getBoundingClientRect().bottom,
              ),
            ),
        )
        .toBeLessThanOrEqual(2);
      await page.goto("/#projects");
      if (reducedMotion === "no-preference") {
        await expect(page.locator("canvas")).toHaveCount(1);
        await expect(page.locator("canvas")).not.toBeInViewport();
      }
      await expect
        .poll(() =>
          page
            .locator("#projects")
            .evaluate((section) =>
              Math.abs(
                section.getBoundingClientRect().top -
                  document
                    .querySelector(".site-header")!
                    .getBoundingClientRect().bottom,
              ),
            ),
        )
        .toBeLessThanOrEqual(2);
    }
  }
});
