import { test, expect } from "@playwright/test";

test("the mobile card accepts touch drag and leaves vertical panning available", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 440, height: 956 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect(canvas).toHaveAttribute("data-scene-settled", "true");
  const stage = page.getByRole("group", {
    name: "Interactive WS ID card",
    exact: true,
  });
  await expect(stage).toHaveCSS("touch-action", "pan-y");
  const box = (await stage.boundingBox())!;
  const initial = Number(await canvas.getAttribute("data-card-yaw"));
  const session = await context.newCDPSession(page);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: box.x + box.width * 0.4, y: box.y + box.height * 0.5 }],
  });
  for (let step = 1; step <= 12; step++)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        {
          x: box.x + box.width * (0.4 + step * 0.025),
          y: box.y + box.height * 0.5,
        },
      ],
    });
  await expect
    .poll(async () =>
      Math.abs(Number(await canvas.getAttribute("data-card-yaw")) - initial),
    )
    .toBeGreaterThan(0.2);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(canvas).toHaveAttribute("data-scene-settled", "true");
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: box.x + box.width * 0.5, y: box.y + box.height * 0.5 }],
  });
  for (let step = 1; step <= 10; step++)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        { x: box.x + box.width * 0.5, y: box.y + box.height * 0.5 - step * 16 },
      ],
    });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(40);
  await context.close();
});
