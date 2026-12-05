import {test,expect} from "@playwright/test";

test("public content and contact fallback work with JavaScript disabled",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});
 const page=await context.newPage();
 for(const [path,lang,dir] of [["/","en","ltr"],["/fr","fr","ltr"],["/ar","ar","rtl"],["/ar/projects/erplus","ar","rtl"],["/start-project","en","ltr"]]){
  const response=await page.goto(path);expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang",lang);
  await expect(page.locator("html")).toHaveAttribute("dir",dir);
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.locator("a:visible[href]").count()).toBeGreaterThan(10);
 }
 await expect(page.locator(".yy-form a[href='mailto:contact@youssefyouyou.com']")).toBeVisible();
 expect(await page.locator(".yy-form button:visible").count()).toBe(0);
 await context.close();
});

test("raw public HTML exposes headings and absolute metadata without a script reveal",async({request})=>{
 for(const path of ["/","/fr","/ar","/services","/projects/erplus","/start-project","/fr/start-project","/projects/digital-archiving-system"]){
  const response=await request.get(path);const html=await response.text();
  expect(response.status()).toBe(200);expect(html).toContain("<h1");
  expect(html).not.toMatch(/<div hidden[^>]*id="S:0"/);
  expect(html).not.toMatch(/(?:property="og:[^"]+"|name="twitter:[^"]+")[^>]*content="http:\/\/localhost/);
  expect(html).toMatch(/rel="canonical" href="https:\/\/www\.youssefyouyou\.com(?:\/|"|\?)/);expect(response.headers()["x-powered-by"]).toBeUndefined();
 }
});
