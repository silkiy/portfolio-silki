import { test, expect } from "@playwright/test";

test("About precedes Work and the paused card stays clear of the profile", async ({
  page,
}) => {
  for (const width of [2560, 440]) {
    await page.setViewportSize({ width, height: 956 });
    await page.goto("/");
    const canvas = page.locator("canvas");
    await expect(canvas).toHaveAttribute("data-scene-settled", "true");
    await page
      .getByRole("button", { name: "Pause motion", exact: true })
      .click();
    const rotation = await canvas.getAttribute("data-card-yaw");
    await page
      .getByRole("link", { name: "Selected work", exact: true })
      .click();
    await expect(canvas).toHaveAttribute("data-card-yaw", rotation!);
    await page
      .locator("#resume")
      .evaluate((node) => node.scrollIntoView({ behavior: "instant" }));
    await expect
      .poll(() =>
        canvas.evaluate((node) => node.getBoundingClientRect().bottom),
      )
      .toBeLessThan(145);
    expect(
      await page.evaluate(
        () =>
          document.getElementById("resume")!.offsetTop <
          document.getElementById("projects")!.offsetTop,
      ),
    ).toBe(true);
    await page
      .locator(".profile-portrait img")
      .evaluate((node: HTMLImageElement) => node.decode());
    await page.screenshot({
      path: `artifacts/redesign/qa-about-fixed-${width}.png`,
    });
    // Repeated navigation to the current hash must work after manual scrolling.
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
