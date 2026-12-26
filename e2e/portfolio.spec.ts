import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projectsData } from "../data/projectsData";
import { experienceData } from "../data/experienceData";
import { achievementsData } from "../data/achievementsData";
import { blogData } from "../data/blogData";
import { mkdir, writeFile } from "node:fs/promises";

async function openProfileDisclosures(page: import("@playwright/test").Page) {
  for (const name of [
    "More things I have built",
    "Education & credentials",
    "Milestones & recognition",
    "Prefer WhatsApp?",
  ]) {
    const summary = page.locator("summary").filter({ hasText: name });
    if ((await summary.locator("..").getAttribute("open")) === null)
      await summary.click();
  }
}

test("the real WebGL ID card responds to drag, keyboard, reset and pause", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const canvas = page.locator("canvas");
  await expect(canvas).toHaveAttribute("data-scene-settled", "true");
  await expect(page.locator(".signature-fallback")).toHaveCSS("opacity", "0");
  await page.screenshot({ path: "artifacts/redesign/home-desktop.png" });
  const before = await canvas.screenshot();
  const stage = page.getByRole("group", {
    name: "Interactive WS ID card",
    exact: true,
  });
  const bounds = (await stage.boundingBox())!;
  const startYaw = Number(await canvas.getAttribute("data-card-yaw"));
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.75,
    bounds.y + bounds.height * 0.45,
    { steps: 15 },
  );
  await expect
    .poll(async () =>
      Math.abs(Number(await canvas.getAttribute("data-card-yaw")) - startYaw),
    )
    .toBeGreaterThan(0.2);
  await expect(canvas).toHaveAttribute("data-scene-settled", "true");
  const after = await canvas.screenshot();
  expect(after.equals(before)).toBe(false);
  await page.mouse.up();
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect(canvas).toHaveAttribute("data-scene-settled", "true");
  await stage.focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(async () => Number(await canvas.getAttribute("data-card-yaw")))
    .toBeGreaterThan(-0.1);
  await page.getByRole("button", { name: "Pause motion", exact: true }).click();
  await expect(canvas).toHaveCount(1);
  const pausedRotation = await canvas.getAttribute("data-card-yaw");
  await page.mouse.move(
    bounds.x + bounds.width * 0.2,
    bounds.y + bounds.height * 0.5,
  );
  await expect(canvas).toHaveAttribute("data-card-yaw", pausedRotation!);
  await page.getByRole("button", { name: "Reset view", exact: true }).click();
  await expect
    .poll(async () => Number(await canvas.getAttribute("data-card-yaw")))
    .toBeCloseTo(-0.16, 3);
  await expect(
    page.getByRole("button", { name: "Resume motion" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Resume motion" }).click();
  await expect(page.locator("canvas")).toHaveAttribute(
    "data-scene-settled",
    "true",
  );
  expect(errors).toEqual([]);
});

test("layouts reflow at five widths, including opened content", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator("h1")).toBeVisible();
    for (const disclosure of [
      "More things I have built",
      "Education & credentials",
      "Milestones & recognition",
      "Prefer WhatsApp? Write a message.",
    ]) {
      const summary = page.locator("summary").filter({ hasText: disclosure });
      if ((await summary.locator("..").getAttribute("open")) === null)
        await summary.click();
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      1,
    );
    if (width === 390) {
      await page.screenshot({
        path: "artifacts/redesign/home-mobile-full.png",
        fullPage: true,
      });
      await page
        .locator("#projects")
        .screenshot({ path: "artifacts/redesign/work-mobile.png" });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({ path: "artifacts/redesign/home-mobile.png" });
});

test("mobile menu traps focus, closes on Escape, restores focus and navigates", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  const dialog = page.getByRole("dialog", { name: "Navigation", exact: true });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Shift+Tab");
  expect(
    await dialog.evaluate((element) =>
      element.contains(document.activeElement),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(menu).toBeFocused();
  await menu.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(menu).toBeFocused();
  for (const [label, hash] of [
    ["Work", "projects"],
    ["About", "resume"],
    ["Contact", "contact"],
  ]) {
    await menu.click();
    await dialog.getByRole("link", { name: label, exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page).toHaveURL(new RegExp(`#${hash}$`));
  }
  await menu.click();
  await dialog.getByRole("link", { name: "Journal", exact: true }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.locator("h1")).toHaveText("The journal.");
});

test("reduced motion, unavailable WebGL and disabled JavaScript retain readable content", async ({
  browser,
}) => {
  const reduced = await browser.newContext({ reducedMotion: "reduce" });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto("/");
  await expect(reducedPage.locator("canvas")).toHaveCount(0);
  await expect(
    reducedPage.getByRole("button", { name: "Reduced motion" }),
  ).toBeDisabled();
  await expect(reducedPage.locator(".signature-fallback")).toHaveCSS(
    "opacity",
    "1",
  );
  await reduced.close();

  const unsupported = await browser.newContext();
  await unsupported.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type.includes("webgl")) return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  const fallbackPage = await unsupported.newPage();
  await fallbackPage.goto("/");
  await expect(
    fallbackPage.getByRole("button", { name: "Static view" }),
  ).toBeDisabled();
  await expect(fallbackPage.locator("canvas")).toHaveCount(0);
  await expect(fallbackPage.locator("h1")).toBeVisible();
  await unsupported.close();

  const noScript = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const staticPage = await noScript.newPage();
  await staticPage.goto("/");
  await expect(staticPage.locator("h1")).toBeVisible();
  await staticPage.getByRole("link", { name: "Work", exact: true }).click();
  await expect(staticPage).toHaveURL(/#projects$/);
  await staticPage
    .locator("summary")
    .filter({ hasText: "More things I have built" })
    .click();
  await expect(staticPage.locator(".project-index-list")).toBeVisible();
  await staticPage
    .locator("summary")
    .filter({ hasText: "Prefer WhatsApp?" })
    .click();
  await expect(
    staticPage.getByRole("link", { name: "Open WhatsApp", exact: true }),
  ).toHaveAttribute("href", "https://wa.me/6281232522276");
  await expect(staticPage.locator(".contact-form")).not.toBeVisible();
  await noScript.close();
});

test("all existing content routes respond and representative reading pages work", async ({
  page,
  request,
}) => {
  test.setTimeout(180000);
  const groups = {
    projects: projectsData,
    experience: experienceData,
    achievements: achievementsData,
    blog: blogData,
  };
  for (const [prefix, records] of Object.entries(groups)) {
    for (const slug of Object.keys(records)) {
      const response = await request.get(`/${prefix}/${slug}`);
      expect(response.status(), `${prefix}/${slug}`).toBe(200);
      expect(await response.text()).toContain("editorial-header");
    }
  }
  await page.goto("/projects/resolume-ffgl-plugins");
  await expect(page.locator("h1")).toHaveText("Resolume FFGL Plugins");
  await expect(page.locator(".editorial-hero img")).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  await expect(page.locator(".editorial-hero img")).toHaveAttribute(
    "loading",
    "eager",
  );
  await page.screenshot({ path: "artifacts/redesign/project-desktop.png" });
  await page
    .getByRole("link", { name: "All work", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await page.goto("/blog");
  await page.locator(".journal-index-entry").first().click();
  await expect(page.locator(".editorial-header h1")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 900 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBeLessThanOrEqual(1);
  await page.goto("/this-page-does-not-exist");
  await expect(page.locator("h1")).toContainText("detour");
  await page
    .getByRole("link", { name: "Back to the portfolio", exact: true })
    .click();
  await expect(page).toHaveURL(/\/$/);
});

test("the lazy activity feed has loading, empty, error and retry states", async ({
  page,
}) => {
  let calls = 0;
  await page.route("**/api/github-events", async (route) => {
    calls += 1;
    if (calls === 1)
      await route.fulfill({ status: 503, json: { success: false } });
    else await route.fulfill({ json: { success: true, events: [] } });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(calls).toBe(0);
  await page
    .locator("summary")
    .filter({ hasText: "Recent GitHub activity" })
    .click();
  await expect(
    page.getByText("GitHub activity could not be loaded."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try again", exact: true }).click();
  await expect(
    page.getByText("No recent public activity to show.", { exact: false }),
  ).toBeVisible();
});

test("contact validation and the WhatsApp composer perform their stated actions", async ({
  page,
  context,
}) => {
  await context.route("https://wa.me/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Outbound destination captured by the browser test</title>",
    }),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact");
  await page.locator("summary").filter({ hasText: "Prefer WhatsApp?" }).click();
  await page.getByRole("button", { name: "Continue to WhatsApp" }).click();
  await expect(page.locator("#contact-name")).toBeFocused();
  await page
    .getByLabel("Your name", { exact: true })
    .fill("Portfolio preview test");
  await page
    .getByLabel("Your email", { exact: true })
    .fill("preview@example.com");
  await page
    .getByLabel("Subject", { exact: true })
    .fill("Browser verification");
  await page
    .getByLabel("Message", { exact: true })
    .fill("This is a local browser test. No message is sent.");
  const popupPromise = context.waitForEvent("page");
  await page.getByRole("button", { name: "Continue to WhatsApp" }).click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  expect(popup.url()).toContain("https://wa.me/6281232522276?text=");
  expect(decodeURIComponent(popup.url())).toContain(
    "This is a local browser test.",
  );
  await expect(page.getByRole("status")).toContainText("Message ready.");
  await popup.close();
});

test("the homepage and shared article shell pass automated accessibility checks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const home = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(home.violations).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/resolume-ffgl-plugins");
  const detail = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(detail.violations).toEqual([]);
});

test("every homepage link has a recorded browser click and destination", async ({
  page,
  context,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await context.route(
    /^https:\/\/(github\.com|www\.linkedin\.com|www\.instagram\.com|drive\.google\.com)\//,
    (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<title>External destination captured by local test</title>",
      }),
  );
  await context.addInitScript(() => {
    document.addEventListener(
      "click",
      (event) => {
        const link = (event.target as Element).closest("a");
        if (link?.getAttribute("href")?.startsWith("mailto:")) {
          event.preventDefault();
          document.documentElement.dataset.mailDestination =
            link.getAttribute("href")!;
        }
      },
      true,
    );
  });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await openProfileDisclosures(page);
  const entries = await page
    .locator("a[href]")
    .evaluateAll((links) =>
      links.map((link, index) => ({
        index,
        href: link.getAttribute("href")!,
        text: link.getAttribute("aria-label") || link.textContent?.trim() || "",
        visible:
          link.checkVisibility() &&
          !link.closest("dialog") &&
          !link.classList.contains("skip-link"),
      })),
    )
    .then((items) => items.filter((item) => item.visible));
  const inventory: { label: string; destination: string; result: string }[] =
    [];
  for (const entry of entries) {
    await page.goto("/");
    await openProfileDisclosures(page);
    const link = page.locator("a[href]").nth(entry.index);
    if (entry.href.startsWith("https://")) {
      const opened = context.waitForEvent("page");
      await link.click();
      const popup = await opened;
      await popup.waitForLoadState();
      expect(popup.url()).toBe(new URL(entry.href).href);
      await popup.close();
      inventory.push({
        label: entry.text,
        destination: entry.href,
        result:
          "Clicked; requested destination intercepted by the local test, no remote service contacted",
      });
    } else if (entry.href.startsWith("mailto:")) {
      await link.click();
      await expect(page.locator("html")).toHaveAttribute(
        "data-mail-destination",
        entry.href,
      );
      inventory.push({
        label: entry.text,
        destination: entry.href,
        result:
          "Clicked; mailto destination captured, OS mail application not launched",
      });
    } else {
      await link.click();
      const expected = new URL(entry.href, "http://localhost:3000");
      await expect
        .poll(() => new URL(page.url()).pathname + new URL(page.url()).hash)
        .toBe(expected.pathname + expected.hash);
      inventory.push({
        label: entry.text,
        destination: entry.href,
        result: "Clicked; actual local page or anchor opened",
      });
    }
  }
  await mkdir("artifacts/redesign", { recursive: true });
  await writeFile(
    "artifacts/redesign/click-inventory.json",
    JSON.stringify(inventory, null, 2),
  );
  expect(inventory.length).toBeGreaterThan(25);
});

test("text remains inside the page when enlarged to 200 percent", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    if (width <= 760) {
      const copyOverlap = await page.evaluate(() => {
        const name = document
          .querySelector(".id-hero-copy h1")!
          .getBoundingClientRect();
        const introduction = document
          .querySelector(".id-hero-copy p")!
          .getBoundingClientRect();
        return (
          Math.max(
            0,
            Math.min(name.right, introduction.right) -
              Math.max(name.left, introduction.left),
          ) *
          Math.max(
            0,
            Math.min(name.bottom, introduction.bottom) -
              Math.max(name.top, introduction.top),
          )
        );
      });
      expect(
        copyOverlap,
        "enlarged hero text must not overlap",
      ).toBeLessThanOrEqual(1);
      const fieldGap = await page.evaluate(
        () =>
          document.querySelector(".id-hero-links")!.getBoundingClientRect()
            .top -
          document.querySelector(".id-hero-copy p")!.getBoundingClientRect()
            .bottom,
      );
      expect(
        fieldGap,
        "enlarged copy must stay above the hero controls",
      ).toBeGreaterThanOrEqual(0);
    }
    await openProfileDisclosures(page);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `200% text at ${width}px`).toBeLessThanOrEqual(1);
    await expect(page.locator("h1")).toBeVisible();
  }
});
