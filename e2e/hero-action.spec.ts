import { test, expect } from "@playwright/test";

test("hero work link responds to a real viewport click, repeated hash and keyboard", async ({
  page,
}) => {
  for (const width of [440, 2560]) {
    await page.setViewportSize({ width, height: 956 });
    await page.goto("/");
    await expect(page.locator("canvas")).toHaveAttribute(
      "data-scene-settled",
      "true",
    );
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page
        .locator("#home")
        .evaluate((node) => node.getBoundingClientRect().height),
    ).toBeGreaterThanOrEqual(955);
    expect(
      await page
        .locator("#resume")
        .evaluate((node) => node.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(955);
    await page.getByRole("link", { name: "About me", exact: true }).click();
    await expect
      .poll(() =>
        page
          .locator("#resume")
          .evaluate((node) =>
            Math.abs(
              node.getBoundingClientRect().top -
                document.querySelector(".site-header")!.getBoundingClientRect()
                  .bottom,
            ),
          ),
      )
      .toBeLessThan(2);
    for (let attempt = 0; attempt < 2; attempt++) {
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      const rect = await page
        .getByRole("link", { name: "Selected work", exact: true })
        .boundingBox();
      expect(rect!.y + rect!.height).toBeLessThan(956);
      await page.mouse.click(
        rect!.x + rect!.width / 2,
        rect!.y + rect!.height / 2,
      );
      await expect(page).toHaveURL(/#projects$/);
      await expect
        .poll(() =>
          page
            .locator("#projects")
            .evaluate((node) =>
              Math.abs(
                node.getBoundingClientRect().top -
                  document
                    .querySelector(".site-header")!
                    .getBoundingClientRect().bottom,
              ),
            ),
        )
        .toBeLessThan(2);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page
      .getByRole("link", { name: "Selected work", exact: true })
      .focus();
    await page.keyboard.press("Enter");
    await expect
      .poll(() =>
        page
          .locator("#projects")
          .evaluate((node) =>
            Math.abs(
              node.getBoundingClientRect().top -
                document.querySelector(".site-header")!.getBoundingClientRect()
                  .bottom,
            ),
          ),
      )
      .toBeLessThan(2);
  }
});
