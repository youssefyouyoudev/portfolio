import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("yy-analytics-consent", "declined"),
  );
});
test("Lab stays isolated, advances in order and resets", async ({ page }) => {
  const writes: string[] = [];
  await page.route("**/*", (r) => {
    if (r.request().method() === "POST") {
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
  await expect(page.locator(".lid img:visible")).toHaveAttribute(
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
