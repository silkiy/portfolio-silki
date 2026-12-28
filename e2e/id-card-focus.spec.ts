import { test, expect } from "@playwright/test";

test("card keyboard focus uses a compact hint without outlining the canvas area", async ({
  page,
}) => {
  for (const width of [2560, 1440, 440]) {
    await page.setViewportSize({ width, height: width === 440 ? 956 : 1440 });
    await page.goto("/");
    const canvas = page.locator("canvas");
    await expect(canvas).toHaveAttribute("data-scene-settled", "true");
    const stage = page.getByRole("group", {
      name: "Interactive WS ID card",
      exact: true,
    });
    const hint = stage.locator(".id-card-focus-hint");
    const work = page.getByRole("link", { name: "Selected work", exact: true });

    await work.focus();
    await page.keyboard.press("Tab");
    await expect(stage).toBeFocused();
    await page.screenshot({
      path: `artifacts/redesign/focus/card-keyboard-${width}.png`,
    });
    await expect(stage).toHaveCSS("outline-style", "none");
    await expect(hint).toBeVisible();
    const bounds = (await hint.boundingBox())!;
    expect(bounds.width).toBeLessThanOrEqual(320);
    expect(bounds.height).toBeLessThanOrEqual(70);
    await expect(hint).toHaveCSS("border-top-width", "2px");

    const yaw = Number(await canvas.getAttribute("data-card-yaw"));
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(async () => Number(await canvas.getAttribute("data-card-yaw")))
      .toBeGreaterThan(yaw + 0.08);
    await stage.click();
    await expect(stage).toBeFocused();
    await expect(hint).toBeHidden();
    await expect(stage).toHaveCSS("outline-style", "none");
    await page.screenshot({
      path: `artifacts/redesign/focus/card-pointer-${width}.png`,
    });
    await page.keyboard.press("ArrowLeft");
    await expect(hint).toBeVisible();

    await work.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(
      page.getByRole("link", { name: "About me", exact: true }),
    ).toHaveCSS("outline-style", "solid");
  }
});
