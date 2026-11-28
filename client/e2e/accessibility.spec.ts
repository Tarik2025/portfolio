import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/education",
  "/experience",
  "/internships",
  "/skills",
  "/projects",
  "/certifications",
  "/achievements",
  "/resume",
  "/search",
  "/contact",
];

test("the skip link is keyboard reachable and focuses page content", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator("#main-content")).toBeFocused();
});

test("public pages expose one main landmark and one primary heading", async ({ page }) => {
  for (const route of PUBLIC_ROUTES) {
    await page.goto(route);

    await expect(page.getByRole("main"), `Main landmark on ${route}`).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 }), `Primary heading on ${route}`).toHaveCount(1);
  }
});

test("client-side navigation updates and announces the page, then focuses its content", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("dialog", { name: "Portfolio navigation" }).getByRole("link", { name: "Projects" }).click();

  await expect(page).toHaveTitle("Projects | Shaik Mahammad Tarik | Portfolio");
  await expect(page.getByText("Projects page", { exact: true })).toBeAttached();
  await expect(page.locator("#main-content")).toBeFocused();
});

test("system reduced-motion preference disables enhanced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator('#root > [data-motion="off"]')).toHaveCount(1);
});

test("home page displays the profile photo and Emmes Group logo", async ({ page }) => {
  await page.goto("/");

  const profileImage = page.getByRole("img", { name: "Mahammad Tarik", exact: true });
  const emmesLogo = page.getByRole("img", { name: "Emmes Group logo" });

  await expect(profileImage).toHaveAttribute("src", "/images/Profile.jpg");
  await expect(emmesLogo).toHaveAttribute("src", "/images/emmes-logo.jpg");
  await expect.poll(() => profileImage.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect.poll(() => emmesLogo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});

test("project filters are keyboard operable and expose their selected state", async ({ page }) => {
  await page.goto("/projects");
  const filters = page.getByRole("group", { name: "Filter projects by type" });
  const secondFilter = filters.getByRole("button").nth(1);

  await secondFilter.focus();
  await page.keyboard.press("Space");

  await expect(secondFilter).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/^Showing \d+ projects?$/)).toBeAttached();
});

test("skills page uses clear, professional labels", async ({ page }) => {
  await page.goto("/skills");

  await expect(page.getByRole("heading", { name: "Browse technologies by category" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Interactive skills diagram" })).toBeVisible();
  await expect(page.getByText("Select a skill to view its category.")).toBeVisible();
});

test("skill details dialog uses the active theme colors", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/skills");
  await page.getByRole("button", { name: "TypeScript" }).click();

  const dialog = page.getByRole("dialog", { name: "TypeScript" });
  const contextCard = dialog.getByText("Emmes Group engineering work.").locator("..");
  await expect(dialog).toHaveCSS("background-color", "rgb(234, 244, 255)");
  await expect(dialog).toHaveCSS("color", "rgb(20, 36, 58)");
  await expect(contextCard).toHaveCSS("background-color", "rgba(255, 255, 255, 0.72)");
});

test("contact fields have accessible labels and required validation", async ({ page }) => {
  await page.goto("/contact");

  await expect(page.getByLabel("Your name")).toHaveAttribute("required", "");
  await expect(page.getByLabel("Email address")).toHaveAttribute("type", "email");
  await expect(page.getByLabel("Message")).toHaveAttribute("required", "");
});
