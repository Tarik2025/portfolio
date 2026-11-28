import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/education",
  "/internships",
  "/skills",
  "/projects",
  "/certifications",
  "/resume",
  "/search",
  "/contact",
];

const RESPONSIVE_VIEWPORTS = [
  { name: "small-mobile", width: 320, height: 568 },
  { name: "compact-mobile", width: 360, height: 800 },
  { name: "mobile", width: 375, height: 812 },
  { name: "large-mobile", width: 390, height: 844 },
  { name: "large-phone", width: 430, height: 932 },
  { name: "tablet-portrait", width: 768, height: 1024 },
  { name: "tablet-landscape", width: 1024, height: 768 },
  { name: "desktop", width: 1280, height: 800 },
  { name: "wide-desktop", width: 1440, height: 900 },
  { name: "ultra-wide", width: 1920, height: 1080 },
];

const HORIZONTAL_OVERFLOW_TOLERANCE_PX = 2;
const LAYOUT_SETTLE_DELAY_MS = 100;

test("home hero keeps the portrait without the circular graphic", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Mahammad Tarik" }).first()).toBeVisible();

  await expect(page.getByRole("group", { name: "Animated engineering systems diagram" })).toHaveCount(0);
});

test("content pages use route-relevant hero images", async ({ page }) => {
  const routeImages = [
    ["/about", "Mahammad Tarik by a lakeside at dusk"],
    ["/skills", "A row of processors in NASA's Discover supercomputer"],
    ["/projects", "A microprocessor on a circuit board with glowing data connections"],
    ["/experience", "Clinical research team collaborating"],
    ["/education", "Central University of Karnataka campus with the Indian flag"],
    ["/certifications", "NPTEL online certificate awarded to Mahammad Tarik"],
    ["/achievements", "Machine learning and deep learning certificate awarded to Mahammad Tarik"],
    ["/resume", "Illustration of a digital resume workspace"],
    ["/contact", "A NASA Deep Space Network radio antenna"],
  ] as const;

  for (const [route, alt] of routeImages) {
    await page.goto(route);
    const image = page.getByRole("img", { name: alt });
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement ? element.naturalWidth : 0)).toBeGreaterThan(0);
  }
});

test("skill planets stay within their assigned galaxy", async ({ page }) => {
  await page.goto("/skills");
  const galaxy = page.getByRole("group", { name: "Skill galaxy" });
  const firstPlanet = galaxy.getByRole("button").first();
  await expect(firstPlanet).toBeVisible();

  for (const viewport of [{ width: 320, height: 800 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(viewport);
    await page.waitForTimeout(LAYOUT_SETTLE_DELAY_MS);
    const galaxyBounds = await galaxy.boundingBox();
    const planetBounds = await Promise.all((await galaxy.getByRole("button").all()).map((planet) => planet.boundingBox()));

    if (!galaxyBounds) throw new Error("Skill galaxy is not visible.");
    for (const bounds of planetBounds) {
      if (!bounds) throw new Error("A skill planet is not visible.");
      expect(bounds.x).toBeGreaterThanOrEqual(galaxyBounds.x);
      expect(bounds.y).toBeGreaterThanOrEqual(galaxyBounds.y);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(galaxyBounds.x + galaxyBounds.width);
      expect(bounds.y + bounds.height).toBeLessThanOrEqual(galaxyBounds.y + galaxyBounds.height);
    }
  }
});

for (const route of PUBLIC_ROUTES) {
  test(`${route} has no horizontal overflow across responsive viewports`, async ({ page }) => {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main")).toBeVisible();

    const overflows: string[] = [];

    for (const viewport of RESPONSIVE_VIEWPORTS) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.waitForTimeout(LAYOUT_SETTLE_DELAY_MS);

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));

      if (dimensions.documentWidth > dimensions.viewportWidth + HORIZONTAL_OVERFLOW_TOLERANCE_PX) {
        overflows.push(
          `${viewport.name} (${viewport.width}x${viewport.height}): ` +
            `${dimensions.documentWidth}px content for ${dimensions.viewportWidth}px viewport`,
        );
      }
    }

    expect(overflows, `Horizontal overflow on ${route}`).toEqual([]);
  });
}
