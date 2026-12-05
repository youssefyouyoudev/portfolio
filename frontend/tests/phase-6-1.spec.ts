import {test,expect} from "@playwright/test";
import contact from "../content/professional-contact.json";
test("homepage retains its message with semantic decoration and a real Apple icon",async({page,request})=>{
 await page.goto("/");await expect(page.locator("h1")).toHaveText("Software that moves your business forward.");
 expect(await page.locator("h1").count()).toBe(1);
 const levels=await page.locator("h1,h2,h3,h4,h5,h6").evaluateAll(nodes=>nodes.map(n=>Number(n.tagName.slice(1))));
 expect(levels.every((level,i)=>i===0?level===1:level<=levels[i-1]+1)).toBeTruthy();
 expect(await page.locator(".yy-problem-grid h3").count()).toBe(0);expect(await page.locator(".yy-problem-label").count()).toBe(6);
 expect(await page.locator("strong,b").count()).toBe(0);
 const symbols=page.locator(".yy-symbol");expect(await symbols.count()).toBe(2);
 for(const theme of ["light","dark"]){
  await page.evaluate(dark=>document.documentElement.classList.toggle("dark",dark),theme==="dark");
  for(const symbol of await symbols.all()){await expect(symbol).toHaveAttribute("aria-hidden","true");expect(await symbol.evaluate(e=>getComputedStyle(e).backgroundImage)).toContain(`yy-${theme}.webp`);}
  expect((await request.get(`/_next/image?url=%2Fbrand%2Fyy-${theme}.webp&w=128&q=75`)).status()).toBe(200);
 }
 for(const image of await page.locator("img").all()){expect(await image.getAttribute("alt")).not.toBeNull();expect(await image.getAttribute("alt")).not.toBe("");}
 const icon=page.locator('head link[rel="apple-touch-icon"]');await expect(icon).toHaveAttribute("sizes","180x180");const response=await request.get((await icon.getAttribute("href"))!);expect(response.status()).toBe(200);expect(response.headers()["content-type"]).toContain("image/png");const png=await response.body();expect(png.readUInt32BE(16)).toBe(180);expect(png.readUInt32BE(20)).toBe(180);
 const links=await page.locator('a[href*="?"]').evaluateAll(nodes=>nodes.map(n=>(n as HTMLAnchorElement).getAttribute("href")));expect(links.every(h=>h?.startsWith("mailto:")||h?.startsWith("https://www.linkedin.com/")||h?.startsWith(contact.whatsapp.url+"?text="))).toBeTruthy();
});
test("clean inquiry states preserve service/currency and old query URLs remain compatible",async({page})=>{
 for(const prefix of ["","/fr","/ar"]){
  await page.goto(prefix+"/start-project/automation?market=EUR");await expect(page.locator('[name="project_type"]')).toHaveValue("Automation");await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content",/noindex/);await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href","https://www.youssefyouyou.com"+prefix+"/start-project");
  await page.goto(prefix+"/start-project?service=Automation&market=EUR");await expect(page.locator('[name="project_type"]')).toHaveValue("Automation");
 }
});
