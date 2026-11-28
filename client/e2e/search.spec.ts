import { expect, test } from "@playwright/test";

test("public page readers use GraphQL before REST", async ({ page }) => {
  let restRequested = false;
  await page.route("**/graphql", (route) =>
    route.fulfill({
      json: {
        data: {
          skills: [{ id: "graphql-skill", category: "Frontend", icon: "", items: ["GraphQL React"], order: 1 }],
        },
      },
    }),
  );
  await page.route("**/api/skills", (route) => {
    restRequested = true;
    return route.fulfill({
      json: { success: true, data: [{ id: "rest-skill", category: "Frontend", icon: "", items: ["REST React"], order: 1 }] },
    });
  });

  await page.goto("/skills");
  await expect(page.getByRole("button", { name: "GraphQL React" })).toBeVisible();
  expect(restRequested).toBe(false);
});

test("the header search opens routed GraphQL results", async ({ page }) => {
  await page.route("**/graphql", (route) => {
    const body = route.request().postDataJSON() as { query?: string };
    if (body.query?.includes("PortfolioSearch")) {
      return route.fulfill({
        json: {
          data: {
            search: [{
              type: "Project",
              title: "GraphQL Search",
              desc: "A searchable portfolio project.",
              link: "/projects/graphql-search",
            }],
          },
        },
      });
    }

    return route.abort();
  });

  await page.goto("/projects");
  await page.getByLabel("Search portfolio").fill("GraphQL");
  await page.getByLabel("Search portfolio").press("Enter");

  await expect(page).toHaveURL(/\/search\?q=GraphQL$/);
  await expect(page.getByRole("link", { name: /GraphQL Search/ })).toBeVisible();
  await expect(page.getByText("1 result for “GraphQL”")).toBeVisible();
});

test("search falls back to public REST records when GraphQL is unavailable", async ({ page }) => {
  await page.route("**/graphql", (route) => route.abort());
  await page.route("**/api/home", (route) =>
    route.fulfill({ json: { success: true, data: null } }),
  );
  await page.route("**/api/projects", (route) =>
    route.fulfill({
      json: {
        success: true,
        data: [{
          id: "rest-project",
          title: "GraphQL Search",
          description: "Search restored through REST.",
          image: "",
          tech: ["GraphQL"],
          skills: "",
          githubUrl: "",
          liveUrl: "",
          order: 1,
        }],
      },
    }),
  );
  await page.route("**/api/skills", (route) =>
    route.fulfill({ json: { success: true, data: [] } }),
  );
  await page.route("**/api/education", (route) =>
    route.fulfill({ json: { success: true, data: [] } }),
  );
  await page.route("**/api/internships", (route) =>
    route.fulfill({ json: { success: true, data: [] } }),
  );
  await page.route("**/api/certifications", (route) =>
    route.fulfill({ json: { success: true, data: { certifications: [], achievements: [] } } }),
  );

  await page.goto("/search?q=GraphQL");
  await expect(page.getByText("GraphQL search is unavailable; showing results from the REST backup.")).toBeVisible();
  await expect(page.getByRole("link", { name: /GraphQL Search/ })).toBeVisible();
});

test("search uses bundled content when both remote APIs are unavailable", async ({ page }) => {
  await page.route("**/graphql", (route) => route.abort());
  await page.route("**/api/**", (route) =>
    route.fulfill({
      status: 503,
      json: { success: false, msg: "Portfolio service unavailable." },
    }),
  );

  await page.goto("/search?q=React");
  await expect(page.getByText("Remote search is unavailable; showing saved portfolio content.")).toBeVisible();
  await expect(page.getByRole("link", { name: /React/ })).toBeVisible();
});
