import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync } from "node:fs";

// Production proxy requires the HTTPS ingress signal even on this local HTTP QA listener.
test.use({extraHTTPHeaders:{"x-forwarded-proto":"https"}});

test.beforeAll(()=>mkdirSync("../docs/phase-3/private/regression-screenshots",{recursive:true}));
test.beforeEach(async({page})=>{
  await page.addInitScript(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","declined")});
  await page.route("**/api/contact",route=>route.fulfill({status:201,contentType:"application/json",body:'{"message":"Isolated browser fixture"}'}));
});

test("website review submits in one step with three required fields in every locale",async({page})=>{
  for(const locale of ["en","fr","ar"]){
    let payload:Record<string,unknown>|undefined;
    await page.route("**/api/contact",async route=>{payload=route.request().postDataJSON();await route.fulfill({status:201,contentType:"application/json",body:'{}'});});
    await page.goto(`${locale==="en"?"":"/"+locale}/free-website-audit`);
    const form=page.locator("form:visible");
    await expect(form.locator("[required]")).toHaveCount(3);
    await form.locator('[name="website_url"]').fill("https://example.com");
    await form.locator('[name="email"]').fill("review@example.test");
    await form.locator('[name="privacy_acknowledged"]').check();
    await form.locator('button[type="submit"]').click();
    await expect(page.locator(".yy-success")).toBeVisible();
    expect(payload?.inquiry_kind).toBe("audit");expect(payload?.preferred_language).toBe(locale);
  }
});

test("case study gallery, native dialog and library filters work",async({page})=>{
  await page.goto("/projects/erplus");
  await expect.poll(()=>page.locator(".yy-gallery-image img").evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("button",{name:"Inventory",exact:true}).click();
  await expect(page.locator(".yy-gallery-image img")).toHaveAttribute("src",/inventory-products/);
  await page.getByRole("button",{name:"Enlarge screenshot"}).click();
  await expect(page.locator("dialog")).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator("dialog")).not.toBeVisible();
  await page.goto("/projects");await page.getByRole("button",{name:"Infrastructure",exact:true}).click();
  await expect(page.locator(".yy-library-card")).toHaveCount(1);
  await expect(page.locator(".yy-library-card")).not.toContainText(["ERPlus","RiFiTV"]);
});

test("phase 2 pages preserve responsive layout, localization and accessibility",async({page})=>{
  for(const locale of ["en","fr","ar"]){for(const theme of ["light","dark"]){
    await page.addInitScript(t=>localStorage.setItem("theme",t),theme);
    for(const width of [390,1440]){
      await page.setViewportSize({width,height:900});
      for(const path of ["projects","projects/erplus","projects/telenador","free-website-audit"]){
        await page.goto(`${locale==="en"?"":"/"+locale}/${path}`);
        await expect(page.getByRole("heading",{level:1})).toBeVisible();
        await page.evaluate(()=>document.fonts.ready);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${locale}/${path}/${width}`).toBeTruthy();
        await page.screenshot({path:`../docs/phase-3/private/regression-screenshots/${locale}-${theme}-${width}-${path.replaceAll("/","-")}.png`,fullPage:true});
      }
    }
  }}
  for(const theme of ["light","dark"]){
    await page.addInitScript(t=>localStorage.setItem("theme",t),theme);
    for(const path of ["/projects/erplus","/projects/telenador","/free-website-audit"]){
      await page.goto(path);
      const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa"]).analyze();
      expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),`${theme} ${path}`).toEqual([]);
    }
  }
});
