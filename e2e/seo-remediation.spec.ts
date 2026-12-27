import { test, expect } from "@playwright/test";
import { projectsData } from "../data/projectsData";
import { experienceData } from "../data/experienceData";
import { achievementsData } from "../data/achievementsData";
import { blogData } from "../data/blogData";

test("text sitemap lists the same unique URLs as XML without markup", async ({
  request,
  page,
}) => {
  const textResponse = await request.get("/sitemap.txt");
  expect(textResponse.status()).toBe(200);
  expect(textResponse.headers()["content-type"]).toContain("text/plain");
  const text = await textResponse.text();
  const urls = text.trim().split(/\r?\n/);
  const xmlResponse = await request.get("/sitemap.xml");
  const xmlUrls = await page.evaluate(
    (source) => {
      const document = new DOMParser().parseFromString(
        source,
        "application/xml",
      );
      return [
        ...document.getElementsByTagNameNS(
          "http://www.sitemaps.org/schemas/sitemap/0.9",
          "loc",
        ),
      ].map((loc) => loc.textContent);
    },
    await xmlResponse.text(),
  );
  expect(urls).toEqual(xmlUrls);
  expect(new Set(urls).size).toBe(urls.length);
  for (const url of urls)
    expect(url).toMatch(/^https:\/\/wildansilki\.xyz(?:\/[^\s<>]*)?$/);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain(
    "Sitemap: https://wildansilki.xyz/sitemap.txt",
  );
});

test("sitemap core fields precede image extensions in protocol order", async ({
  request,
  page,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const result = await page.evaluate(
    (source) => {
      const document = new DOMParser().parseFromString(
        source,
        "application/xml",
      );
      const namespace = "http://www.sitemaps.org/schemas/sitemap/0.9";
      const invalid = [
        ...document.getElementsByTagNameNS(namespace, "url"),
      ].flatMap((url) => {
        let extensionSeen = false;
        return [...url.children]
          .filter((child) => {
            if (child.namespaceURI !== namespace) {
              extensionSeen = true;
              return false;
            }
            return extensionSeen;
          })
          .map((child) => child.localName);
      });
      return {
        invalid,
        parseErrors: document.getElementsByTagName("parsererror").length,
      };
    },
    await response.text(),
  );
  expect(result.parseErrors).toBe(0);
  expect(result.invalid).toEqual([]);
});

test("a failed lighting asset retains the readable portrait fallback", async ({
  page,
}) => {
  await page.route("**/3d/ws-room-pmrem-v1.bin.gz", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("group", { name: "WS ID card", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".signature-fallback")).toHaveCSS("opacity", "1");
  await expect(
    page.getByRole("link", { name: "Selected work", exact: true }),
  ).toBeVisible();
});

test("WWW permanently redirects paths and queries to the canonical host", async ({
  request,
}) => {
  const response = await request.get(
    "/projects/tani-cerdas?utm_source=seo-test",
    {
      headers: { host: "www.wildansilki.xyz" },
      maxRedirects: 0,
    },
  );
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(
    "https://wildansilki.xyz/projects/tani-cerdas?utm_source=seo-test",
  );
});

test("sitemap omits unknown modification dates and schema stays page-specific", async ({
  request,
}) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).not.toContain("<lastmod>");
  const getNodes = (html: string) =>
    [
      ...html.matchAll(
        /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
      ),
    ].flatMap((match) => {
      const document = JSON.parse(match[1]);
      return document["@graph"] || [document];
    });
  const homepage = await request.get("/");
  const homeNodes = getNodes(await homepage.text());
  expect(
    homeNodes.filter((node) => node["@type"] === "ProfilePage"),
  ).toHaveLength(1);
  for (const path of [
    "/projects/mit-profiling",
    "/blog/solidity-smart-contract-security",
  ]) {
    const response = await request.get(path);
    const nodes = getNodes(await response.text());
    expect(nodes.some((node) => node["@type"] === "ProfilePage")).toBe(false);
    expect(JSON.stringify(nodes)).not.toContain('"price":"0"');
    expect(
      nodes.some((node) =>
        ["CreativeWork", "BlogPosting"].includes(node["@type"]),
      ),
    ).toBe(true);
  }
});

test("content pages keep concise unique metadata and their canonical URLs", async ({
  request,
  page,
}) => {
  const paths = [
    ...Object.keys(projectsData).map((slug) => `/projects/${slug}`),
    ...Object.keys(experienceData).map((slug) => `/experience/${slug}`),
    ...Object.keys(achievementsData).map((slug) => `/achievements/${slug}`),
    ...Object.keys(blogData).map((slug) => `/blog/${slug}`),
  ];
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const metadata = await page.evaluate((source) => {
      const document = new DOMParser().parseFromString(source, "text/html");
      return {
        title: document.title,
        description: document
          .querySelector('meta[name="description"]')!
          .getAttribute("content")!,
        canonical: document
          .querySelector('link[rel="canonical"]')!
          .getAttribute("href"),
      };
    }, html);
    expect(metadata.title.length).toBeLessThanOrEqual(75);
    expect(metadata.description.length).toBeLessThanOrEqual(180);
    expect(metadata.description.length).toBeGreaterThan(60);
    expect(metadata.title).not.toContain(" , ");
    expect(metadata.canonical).toBe(`https://wildansilki.xyz${path}`);
    titles.add(metadata.title);
    descriptions.add(metadata.description);
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
});
