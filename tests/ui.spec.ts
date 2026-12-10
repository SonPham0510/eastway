import { expect, test, type Page } from "@playwright/test";

function attachErrorCollectors(page: Page) {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on("pageerror", (err) => pageErrors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (text.includes("_next/webpack-hmr")) return;
    consoleErrors.push(text);
  });
  page.on("requestfailed", (req) => {
    if (req.url().includes("_next/webpack-hmr")) return;
    failedRequests.push(`${req.url()} (${req.failure()?.errorText ?? "failed"})`);
  });

  return { pageErrors, consoleErrors, failedRequests };
}

async function scrollThroughPage(page: Page) {
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("img"));
    for (const img of imgs) {
      img.scrollIntoView({ behavior: "instant", block: "center" });
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll("img")).every(
      (img) => img.complete && img.naturalWidth > 0
    )
  );
}

test.describe("Eastway landing page UI", () => {
  test("renders cleanly with loaded images and zero horizontal overflow", async ({
    page,
  }) => {
    const errors = attachErrorCollectors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await scrollThroughPage(page);

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    expect(brokenImages).toEqual([]);

    expect(errors.pageErrors).toEqual([]);
    expect(errors.consoleErrors).toEqual([]);
    expect(errors.failedRequests).toEqual([]);
  });

  test("header navigation and menus are accessible", async ({
    page,
    viewport,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const isDesktop = (viewport?.width ?? 1440) >= 1024;

    if (isDesktop) {
      const locationLink = page
        .locator('header nav[aria-label="Main"] a', { hasText: "Location" })
        .first();
      const dropdownItem = page.locator(
        'header nav[aria-label="Main"] a',
        { hasText: "Sea freight hubs" }
      );

      await expect(dropdownItem).not.toBeVisible();
      await locationLink.focus();
      await expect(dropdownItem).toBeVisible();

      await page.keyboard.press("Escape");
      await expect(dropdownItem).not.toBeVisible();
    } else {
      const mobileNav = page.locator("#mobile-nav");
      const menuButton = page.locator('header button[aria-controls="mobile-nav"]');

      await expect(mobileNav).toBeHidden();
      await menuButton.click();
      await expect(mobileNav).toBeVisible();
      await expect(menuButton).toHaveAttribute("aria-expanded", "true");

      await page.keyboard.press("Escape");
      await expect(mobileNav).toBeHidden();
      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("GlobalReach hub labels do not collide on mobile", async ({
    page,
    viewport,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const isMobile = (viewport?.width ?? 1440) < 640;
    const mobileHubList = page.locator('#strength ul[aria-label="Key logistics hubs"]');

    if (isMobile) {
      await expect(mobileHubList).toBeVisible();
      await expect(mobileHubList.locator("li")).toHaveCount(4);
    } else {
      await expect(mobileHubList).toBeHidden();
    }
  });

  test("FAQ accordion opens and closes items", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const firstButton = page.locator("#faq-button-0");
    const secondButton = page.locator("#faq-button-1");
    const firstPanel = page.locator("#faq-panel-0");
    const secondPanel = page.locator("#faq-panel-1");

    await expect(firstButton).toHaveAttribute("aria-expanded", "true");
    await expect(firstPanel).toBeVisible();
    await expect(secondPanel).toBeHidden();

    await secondButton.click();
    await expect(secondButton).toHaveAttribute("aria-expanded", "true");
    await expect(secondPanel).toBeVisible();
    await expect(firstPanel).toBeHidden();

    await secondButton.click();
    await expect(secondButton).toHaveAttribute("aria-expanded", "false");
    await expect(secondPanel).toBeHidden();
  });

  test("Quote form validates, submits, keeps entered details, and clears confirmation on edit", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const form = page.locator("#quote form");
    await form.locator("label", { hasText: "Air" }).click();
    await form.locator('input[name="name"]').fill("Duy Pham");
    await form.locator('input[name="email"]').fill("duy@eastway.com");
    await form.locator('input[name="origin"]').fill("Ho Chi Minh City, VN");
    await form.locator('input[name="destination"]').fill("Rotterdam, NL");
    await form.locator('textarea[name="details"]').fill("2 pallets electronics");
    await form.locator('button[type="submit"]').click();

    const status = form.locator('[aria-live="polite"]');
    await expect(status).toContainText("specialist will reply");
    await expect(form.locator('input[name="name"]')).toHaveValue("Duy Pham");

    await form.locator('input[name="name"]').fill("Second inquiry");
    await expect(status).toHaveText("");
  });
});

test.describe("Eastway locations page UI", () => {
  test("highlights active Location nav link and filters locations via search", async ({
    page,
    viewport,
  }) => {
    const errors = attachErrorCollectors(page);
    await page.goto("/location", { waitUntil: "networkidle" });
    await scrollThroughPage(page);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const isDesktop = (viewport?.width ?? 1440) >= 1024;
    if (isDesktop) {
      await expect(
        page.locator('header nav[aria-label="Main"] a[aria-current="page"]')
      ).toHaveText("Location");
    } else {
      await page.locator('header button[aria-controls="mobile-nav"]').click();
      await expect(
        page.locator('#mobile-nav a[aria-current="page"]')
      ).toHaveText("Location");
      await page.locator('header button[aria-controls="mobile-nav"]').click();
    }

    const cards = page.locator("main article");
    await expect(cards).toHaveCount(3);

    const searchInput = page.locator("#location-search");
    await searchInput.fill("Rotterdam");
    await page.locator('form[role="search"] button[type="submit"]').click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Gateway offices");
    await expect(page.locator('main [role="status"]')).toContainText(
      'Showing 1 of 3 location groups for “Rotterdam”'
    );

    if (isDesktop) {
      await page
        .locator('header nav[aria-label="Main"] a', { hasText: "Location" })
        .first()
        .hover();
      await page
        .locator('header nav[aria-label="Main"] a', { hasText: "Air cargo stations" })
        .click();
      await expect(cards).toHaveCount(3);
      await expect(page.locator("#air")).toBeVisible();
    }

    await searchInput.fill("bonded warehousing");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Warehouse network");

    await searchInput.fill("no-such-port-xyz");
    await expect(cards).toHaveCount(0);
    await expect(page.getByText("No matching locations found")).toBeVisible();

    await page.getByRole("button", { name: "Show all locations" }).click();
    await expect(cards).toHaveCount(3);

    expect(errors.pageErrors).toEqual([]);
    expect(errors.consoleErrors).toEqual([]);
    expect(errors.failedRequests).toEqual([]);
  });
});
