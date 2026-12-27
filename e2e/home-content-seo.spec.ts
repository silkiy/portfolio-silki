import { test, expect } from "@playwright/test";

test("the requested hero projects render and Home returns to the hero across routes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const hero = page.locator("#home");
    for (const name of [
      "Tani Cerdas agricultural data website",
      "MaYPI Platform water management website",
      "MIT Profiling job listings interface",
    ]) {
      const image = hero.getByRole("img", { name, exact: true });
      await expect(image).toBeVisible();
      await expect
        .poll(() =>
          image.evaluate(
            (node: HTMLImageElement) => node.complete && node.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    await expect(hero.locator(".collage-project")).toHaveCount(3);
    await expect(page.locator("#resume .profile-copy")).toContainText(
      "Merkle Innovation",
    );
    await expect(page.locator("#resume .profile-copy")).toContainText("GIBEI");

    const home = async () => {
      if (width < 760)
        await page.getByRole("button", { name: "Menu", exact: true }).click();
      await page
        .getByRole("navigation", {
          name: width < 760 ? "Mobile navigation" : "Main navigation",
          exact: true,
        })
        .getByRole("link", { name: "Home", exact: true })
        .click();
      await expect(page).toHaveURL(/\/#home$/);
      await expect
        .poll(() => page.evaluate(() => window.scrollY))
        .toBeLessThanOrEqual(2);
      await expect(hero.getByRole("heading", { level: 1 })).toBeInViewport();
      if (width < 760) await expect(page.getByRole("dialog")).not.toBeVisible();
    };
    await page.getByRole("link", { name: "Selected work", exact: true }).click();
    await home();
    await page.locator("#resume").scrollIntoViewIfNeeded();
    await home();
    await page.goto("/projects/mit-profiling");
    await home();
  }
});

test("server HTML retains crawlable metadata and navigation structured data", async ({
  request,
}) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"] || "").not.toMatch(/noindex/);
  const html = await response.text();
  expect(html).toContain("<title>Wildan Silki | Software Engineer</title>");
  expect(html).toMatch(
    /<link[^>]+rel="canonical"[^>]+href="https:\/\/wildansilki\.xyz\/?"/,
  );
  expect(html).toMatch(
    /<meta[^>]+name="description"[^>]+content="Software engineer in Indonesia/,
  );
  expect(html).toMatch(/<meta[^>]+name="robots"[^>]+content="index, follow"/);
  expect(html).toContain('property="og:title"');
  expect(html).toContain('name="twitter:card"');
  expect(html).toContain('name="google-site-verification"');
  expect(html.match(/<h1\b/g)).toHaveLength(1);
  const documents = [
    ...html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]));
  const graph = documents.flatMap((document) => document["@graph"] || []);
  const navigation = graph.find(
    (node) => node["@id"] === "https://wildansilki.xyz/#sitenav",
  );
  expect(
    navigation.itemListElement.map((item: { name: string }) => item.name),
  ).toEqual([
    "Home",
    "About",
    "Work",
    "Journal",
    "Contact",
  ]);
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(
    "Sitemap: https://wildansilki.xyz/sitemap.xml",
  );
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const slug of ["tani-cerdas", "maypi-platform", "mit-profiling"]) {
    expect(xml).toContain(`https://wildansilki.xyz/projects/${slug}`);
    const project = await request.get(`/projects/${slug}`);
    expect(project.status()).toBe(200);
    expect(await project.text()).toMatch(
      new RegExp(
        `<link[^>]+rel="canonical"[^>]+href="https://wildansilki.xyz/projects/${slug}"`,
      ),
    );
  }
  expect((await request.get("/google51cdf27750d73bce.html")).status()).toBe(200);
  const missing = await request.get("/projects/not-a-real-project");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("noindex");
});
