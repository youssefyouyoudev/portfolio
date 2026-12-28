import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent", "declined");
  });
});

test("Established social image URL serves the canonical preview image", async ({ request, page }) => {
  const response = await request.get("/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
  const image = await response.body();
  expect(image.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(image.readUInt32BE(16)).toBe(1200);
  expect(image.readUInt32BE(20)).toBe(630);
  await page.goto("/");
  const social = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  expect(social).toMatch(/^https:\/\/www\.youssefyouyou\.com\/opengraph-image/);
});
test("Lab stays isolated, advances in order and resets", async ({ page }) => {
  const writes: string[] = [];
  await page.route("**/*", (r) => {
    if (r.request().method() === "POST") {
      // Edge-injected performance telemetry is unrelated to the isolated Lab.
      // Still abort it; never allow a real application write in this test.
      if (!new URL(r.request().url()).pathname.startsWith("/cdn-cgi/rum"))
        writes.push(r.request().url());
      return r.abort();
    }
    return r.continue();
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const lab = page.locator(".lab");
  await lab.getByRole("button").click();
  await expect(lab.locator("output")).toContainText("6 / 6", { timeout: 9000 });
  await expect(lab.locator("[data-done=true]")).toHaveCount(6);
  await lab.getByRole("button").click();
  await expect(lab.locator("output")).toContainText("0 / 6");
  expect(writes).toEqual([]);
});
test("Approved captures switch with an accessible pressed state", async ({
  page,
}) => {
  await page.goto("/");
  const inventory = page
    .locator(".features")
    .getByRole("button", { name: "Inventory" });
  await inventory.click();
  await expect(inventory).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-erplus-screen] .erplus-current img:visible")).toHaveAttribute(
    "src",
    /inventory-products/,
  );
});
test("Reduced motion and disabled WebGL preserve the sculpture", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.mouse.move(300, 200);
  await expect(page.locator("canvas[data-ready]")).toHaveCount(0);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await page.mouse.move(500, 350);
  await expect(page.locator(".still")).toHaveCSS("opacity", "1");
  await expect(page.locator(".still")).toHaveCSS(
    "background-image",
    /ribbon-still.webp/,
  );
});
test("Locale selector uses published alternates", async ({ page }) => {
  await page.goto("/projects/erplus");
  await page.locator(".language select").selectOption("ar");
  await expect(page).toHaveURL(/ar\/projects\/erplus/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("First paint fetches just the active dark scene and theme switching loads daylight", async ({
  page,
}) => {
  const scenes = new Set<string>();
  page.on("response", (response) => {
    const path = new URL(response.url()).pathname;
    if (/^\/brand\/(dark|light)(768|1536)\.webp$/.test(path) && response.ok())
      scenes.add(path);
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".still")).toHaveCSS("opacity", "1");
  expect([...scenes]).toEqual(["/brand/dark768.webp"]);
  await page.locator(".yy-theme-toggle").click();
  await expect.poll(() => scenes.has("/brand/light768.webp")).toBe(true);
  await expect
    .poll(() =>
      page
        .locator(".scenery")
        .evaluate((el) => getComputedStyle(el, "::before").opacity),
    )
    .toBe("1");
  expect(scenes.size).toBe(2);
});

test("Legacy inquiry choices preserve localized payloads without contacting the CRM", async ({
  page,
}) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route("**/api/contact", (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status: 201, json: { message: "Local fixture" } });
  });
  for (const locale of ["en", "fr", "ar"]) {
    const prefix = locale === "en" ? "" : "/" + locale;
    await page.goto(prefix + "/start-project?service=Automation&market=EUR");
    const form = page.locator(".yy-form");
    await expect(form.locator("[name=project_type]")).toHaveValue("Automation");
    await form
      .locator("[name=message]")
      .fill("Automate a recurring weekly inventory report.");
    for (let i = 0; i < 2; i++)
      await form.locator("button[type=submit]").click();
    await form.locator("[name=name]").fill("Test fixture");
    await form.locator("[name=email]").fill("fixture@example.com");
    await form.locator("[name=privacy_acknowledged]").check();
    await form.locator("button[type=submit]").click();
    await expect(page.locator(".yy-success")).toBeVisible();
    expect(bodies.at(-1)).toMatchObject({
      project_type: "Automation",
      inquiry_kind: "automation",
      market: "EUR",
      preferred_language: locale,
      privacy_acknowledged: true,
    });
  }
  expect(bodies).toHaveLength(3);
  await page.goto("/start-project?service=unrecognized");
  await expect(page.locator("[name=project_type]")).toHaveValue("Other");
  await page.goto("/start-project/website?service=Automation");
  await expect(page.locator("[name=project_type]")).toHaveValue("B2B website");
});

test("Mobile inquiry keeps the brief and retry key after a temporary CRM error", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 864 });
  const attempts: { key: string; payload: Record<string, unknown> }[] = [];
  await page.route("**/api/contact", (route) => {
    const request = route.request();
    attempts.push({
      key: request.headers()["idempotency-key"],
      payload: request.postDataJSON(),
    });
    return route.fulfill({ status: attempts.length === 1 ? 503 : 201, json: {} });
  });
  await page.goto("/start-project/automation?market=EUR&utm_source=localqa");
  const form = page.locator(".yy-form");
  const submit = form.locator('button[type="submit"]');
  const brief = "Route incoming requests to the correct operations team.";
  await form.locator("[name=message]").fill(brief);
  await submit.click();
  await form.locator("[name=current_tools]").fill("Spreadsheets");
  await submit.click();
  await form.locator("[name=name]").fill("Local QA");
  await form.locator("[name=email]").fill("fixture@example.com");
  const consent = form.locator("[name=privacy_acknowledged]");
  await submit.click();
  await expect(consent).toBeFocused();
  expect(attempts).toHaveLength(0);
  await consent.check();
  await submit.click();
  await expect(form.getByRole("alert")).toBeVisible();
  await submit.click();
  await expect(page.locator(".yy-success")).toBeVisible();
  expect(attempts[0].payload).not.toHaveProperty("attribution");
  expect(attempts).toHaveLength(2);
  expect(attempts[0].key).toBeTruthy();
  expect(attempts[1]).toEqual(attempts[0]);
  expect(attempts[0].payload).toMatchObject({
    message: brief,
    project_type: "Automation",
    current_tools: "Spreadsheets",
    market: "EUR",
    privacy_acknowledged: true,

  });
});
