import { expect, test } from "@playwright/test";

test("skills render from the portfolio API response", async ({ page }) => {
  await page.route("**/api/skills", (route) =>
    route.fulfill({
      json: {
        success: true,
        data: [{ id: "skill-category-1", category: "Frontend", icon: "", items: ["Neon-backed React"], order: 1 }],
      },
    }),
  );

  await page.goto("/skills");
  await expect(page.getByRole("button", { name: "Neon-backed React" })).toBeVisible();
});

test("skills keep backup content visible without showing API errors to visitors", async ({ page }) => {
  await page.route("**/api/skills", (route) => {
    return route.fulfill({
      status: 503,
      json: { success: false, msg: "Skills are temporarily unavailable." },
    });
  });

  await page.goto("/skills");
  await expect(page.getByRole("button", { name: "React" })).toBeVisible();
  await expect(page.getByText(/Showing local backup data/)).toHaveCount(0);
  await expect(page.getByText(/Live data unavailable/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Retry skills" })).toHaveCount(0);
});

test("public pages show local backup content when portfolio APIs are unavailable", async ({ page }) => {
  await page.route("**/api/**", (route) =>
    route.fulfill({
      status: 503,
      json: { success: false, msg: "Portfolio service unavailable." },
    }),
  );

  const pages = [
    { path: "/", content: "making something work better than it did yesterday" },
    { path: "/about", content: "Central University of Karnataka" },
    { path: "/education", content: "Central University of Karnataka" },
    { path: "/skills", content: "React" },
    { path: "/experience", content: "Emmes Group" },
    { path: "/experience/emmes-group", content: "Software Engineer Intern" },
    { path: "/projects", content: "Resume Screening System" },
    { path: "/projects/resume-screening-system", content: "Resume Screening System" },
    { path: "/certifications", content: "Machine Learning and Deep Learning" },
    { path: "/achievements", content: "Model accuracy" },
    { path: "/resume", content: "React" },
  ];

  for (const { path, content } of pages) {
    await page.goto(path);
    await expect(page.getByText(content, { exact: false }).first()).toBeVisible();
    await expect(page.getByText(/Showing local backup data|Live data unavailable/)).toHaveCount(0);
  }
});

test("experience imagery falls back when a Neon asset is unavailable", async ({ page }) => {
  await page.route("**/api/internships", (route) =>
    route.fulfill({
      json: {
        success: true,
        data: [{
          id: "experience-1",
          company: "Emmes Group",
          role: "Engineer",
          period: "Current",
          description: "Experience description",
          logo: "/uploads/missing-logo.jpg",
          points: [],
          skills: [],
          certificate: "",
          order: 1,
        }],
      },
    }),
  );
  await page.route("**/uploads/missing-logo.jpg", (route) => route.fulfill({ status: 404 }));

  await page.goto("/experience");
  const image = page.locator('a[href="/experience/experience-1"] img');
  await expect(image).toHaveAttribute("src", "/images/emmes-logo.jpg");
  await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement ? element.naturalWidth : 0)).toBeGreaterThan(0);
});

test("contact form posts to the Neon-backed messages API", async ({ page }) => {
  let postedPayload: unknown;
  await page.route("**/api/messages", async (route) => {
    postedPayload = route.request().postDataJSON();
    await route.fulfill({
      status: 201,
      json: { success: true, msg: "Message sent successfully!" },
    });
  });

  await page.goto("/contact");
  const message = page.getByLabel("What's on your mind?");
  await expect(message).toHaveAttribute("maxlength", "500");
  await page.getByLabel("Your name").fill("A. Recruiter");
  await page.getByLabel("Email address").fill("recruiter@example.com");
  await message.fill("Let's talk.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("status")).toContainText("Message sent successfully!");
  expect(postedPayload).toEqual({
    name: "A. Recruiter",
    email: "recruiter@example.com",
    message: "Let's talk.",
  });
});

test("the existing admin dashboard still redirects unauthenticated visitors", async ({ page }) => {
  await page.route("**/api/auth/check", (route) =>
    route.fulfill({
      status: 401,
      json: { success: false, msg: "Unauthorized" },
    }),
  );

  await page.goto("/admin/dashboard");
  await expect(page).toHaveURL(/\/admin$/);
});

test("admin login password visibility can be toggled without clearing the value", async ({ page }) => {
  await page.goto("/admin");

  const password = page.getByRole("textbox", { name: "Password" });
  await password.fill("portfolio-test-password");
  await expect(password).toHaveAttribute("type", "password");

  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).toHaveValue("portfolio-test-password");

  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");
  await expect(password).toHaveValue("portfolio-test-password");
});
