import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync } from "node:fs";
const shots=process.env.PLAYWRIGHT_SCREENSHOT_DIR??"../docs/rebrand/screenshots";
test.beforeAll(()=>mkdirSync(shots,{recursive:true}));
test.beforeEach(async({page})=>{
  // Browser QA never sends a message to the public API or an external mailbox.
  await page.route("**/api/contact",route=>route.fulfill({status:201,contentType:"application/json",body:'{"message":"Saved in QA sandbox"}'}));
  await page.route("**/api/chatbot/**",route=>route.fulfill({status:200,contentType:"application/json",body:'{"enabled":false}'}));
});
test("approved hero, main CTAs and honest proof",async({page})=>{
  await page.goto("/");await expect(page.getByRole("heading",{level:1})).toContainText("Complex problems. Exceptional software.");
  await expect(page.locator(".signature canvas")).toBeAttached();
  await expect(page.locator(".signature img")).toHaveCount(0);
  await expect(page.locator(".yy-founder-image img")).toHaveAttribute("src",/founder-original.png/);
  await expect(page.getByRole("link",{name:"Start a project"}).first()).toHaveAttribute("href","/start-project");
  await expect(page.locator("main")).not.toContainText(/30\+|10\+ happy|100% satisfaction|Hire Me/);
  expect(await page.locator(".yy-work-card").count()).toBeGreaterThanOrEqual(3);
});
test("responsive layouts preserve the hero without horizontal overflow",async({page})=>{
  for(const width of [320,375,390,430,768,1024,1280,1440,1920]){
    await page.setViewportSize({width,height:1000});await page.goto("/");
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}px horizontal overflow`).toBeTruthy();
    const hero=await page.locator(".scenery:visible").boundingBox();expect(hero?.height).toBeGreaterThan(200);
  }
});
test("desktop and mobile theme screenshots and persistence",async({page})=>{
  for(const theme of ["light","dark"]){
    await page.addInitScript(t=>{localStorage.setItem("theme",t);localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","declined");},theme);
    for(const [label,width]of [["desktop",1440],["mobile",390]] as const){
      await page.setViewportSize({width,height:1000});await page.goto("/");await page.evaluate(()=>document.fonts.ready);
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));
      await page.screenshot({path:`${shots}/${label}-${theme}-homepage.png`,fullPage:true});
    }
  }
  await page.getByRole("button",{name:"Switch color theme"}).click();await expect(page.locator("html")).toHaveClass(/light/);
  expect(await page.evaluate(()=>localStorage.getItem("theme"))).toBe("light");
});
test("mobile navigation opens, closes with Escape and restores focus",async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto("/");const button=page.locator(".yy-menu-toggle");await button.click();await expect(button).toHaveAttribute("aria-expanded","true");await page.keyboard.press("Escape");await expect(button).toHaveAttribute("aria-expanded","false");await expect(button).toBeFocused();
});
test("French and Arabic homepages and contact flows are localized",async({page})=>{
  for(const [locale,heading,dir]of [["fr","Problèmes complexes.","ltr"],["ar","برمجيات","rtl"]]){
    await page.goto(`/${locale}`);await expect(page.getByRole("heading",{level:1})).toContainText(heading);await expect(page.locator("html")).toHaveAttribute("lang",locale);await expect(page.locator(".yy-site:visible")).toHaveAttribute("dir",dir);await page.screenshot({path:`${shots}/${locale}-homepage.png`,fullPage:true});
    await page.goto(`/${locale}/start-project`);const form=page.locator("form:visible");await expect(form).toHaveCount(1);await expect(form.locator('textarea[name="message"]')).toBeVisible();
  }
});
test("inquiry validates, preserves steps and submits the compatible API contract",async({page})=>{
  let payload:Record<string,unknown>|undefined;
  await page.route("**/api/contact",async route=>{payload=route.request().postDataJSON();await route.fulfill({status:201,contentType:"application/json",body:'{"message":"Saved"}'});});
  await page.goto("/start-project?service=Automation&utm_source=qa");await expect(page.locator('[name="project_type"]')).toHaveValue("Automation");
  await page.getByRole("button",{name:"Continue",exact:true}).click();await expect(page.locator('[name="message"]')).toBeVisible();
  await page.locator('[name="message"]').fill("We want to automate our recurring inventory reports.");await page.getByRole("button",{name:"Continue",exact:true}).click();
  await page.getByRole("button",{name:"Back",exact:true}).click();await expect(page.locator('[name="message"]')).toHaveValue("We want to automate our recurring inventory reports.");await page.getByRole("button",{name:"Continue",exact:true}).click();await page.getByRole("button",{name:"Continue",exact:true}).click();
  await page.locator('[name="name"]').fill("QA Owner");await page.locator('[name="email"]').fill("owner@example.com");await page.locator('[name="privacy_acknowledged"]').check();await page.screenshot({path:`${shots}/inquiry-form.png`,fullPage:true});await page.getByRole("button",{name:"Send inquiry"}).click();await expect(page.getByRole("status")).toContainText("saved");
  expect(payload?.project_type).toBe("Automation");expect(payload?.budget_range).toBe("Not sure yet");expect(payload?.privacy_acknowledged).toBe(true);expect(payload).not.toHaveProperty("attribution");
});
test("inquiry failure retains information and shows an accessible error",async({page})=>{
 await page.route("**/api/contact",r=>r.fulfill({status:503,contentType:"application/json",body:'{}'}));await page.goto("/contact");await page.locator('[name="message"]').fill("We need a clear and reliable business website.");await page.getByRole("button",{name:"Continue",exact:true}).click();await page.getByRole("button",{name:"Continue",exact:true}).click();await page.locator('[name="name"]').fill("QA Owner");await page.locator('[name="email"]').fill("owner@example.com");await page.locator('[name="privacy_acknowledged"]').check();await page.getByRole("button",{name:"Send inquiry"}).click();await expect(page.locator("form [role=alert]")).toBeVisible();await expect(page.locator('[name="email"]')).toHaveValue("owner@example.com");
});
test("commercial routes and original URLs remain available",async({page})=>{
 for(const path of ["/services","/services/business-website-development","/services/laravel-developer-morocco","/projects/erplus","/pricing","/about","/contact","/free-website-audit","/for-agencies","/cv","/fr/developpeur-web-nador","/ar/web-developer-nador"]){const res=await page.goto(path);expect(res?.status(),path).toBe(200);await expect(page.getByRole("heading",{level:1})).toBeVisible();}
 for(const [name,path]of [["service","/services/custom-software-development"],["case-study","/projects/erplus"],["pricing","/pricing"],["admin-lead-pipeline","/admin/leads"]]){await page.goto(path);await page.screenshot({path:`${shots}/${name}.png`,fullPage:true});}
});
test("metadata, alternates, sitemap and private indexing",async({page,request})=>{
 await page.goto("/fr");await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",/\/fr\/?$/);await expect(page.locator('link[hreflang="ar"]')).toHaveAttribute("href",/\/ar\/?$/);
 await page.goto("/admin/leads");await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
 const sitemap=await request.get("/sitemap.xml");expect(sitemap.ok()).toBeTruthy();expect(await sitemap.text()).toContain("/projects/erplus");
});
test("HTTP requests redirect to HTTPS and preserve the requested path",async({request})=>{
 const base=new URL(process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3100");
 const url=new URL('/pricing?release_check=https',base);url.protocol="http:";
 const response=await request.get(url.toString(),{maxRedirects:0,headers:base.hostname==="127.0.0.1"?{"X-Forwarded-Proto":"http","Host":"www.youssefyouyou.com"}:{}});
 expect(response.status()).toBe(308);const location=new URL(response.headers().location);expect(location.protocol).toBe("https:");expect(location.hostname).toBe("www.youssefyouyou.com");expect(location.pathname).toBe("/pricing");expect(location.searchParams.get("release_check")).toBe("https");
});
test("market choice persists between pricing and the scope planner",async({page})=>{
 await page.goto("/pricing");await page.getByRole("combobox",{name:"Market and currency"}).selectOption("USD");await expect(page.locator('.yy-market select')).toHaveValue("USD");await page.goto("/project-estimate");expect(await page.evaluate(()=>localStorage.getItem("yy-market"))).toBe("USD");await expect(page.getByRole("combobox",{name:"Price book",exact:true})).toHaveValue("USD");
});
test("WCAG AA automated checks on both home themes and inquiry",async({page})=>{
 for(const theme of ["light","dark"]){await page.addInitScript(t=>localStorage.setItem("theme",t),theme);await page.goto("/");const result=await new AxeBuilder({page}).include(".yy-site").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);}
 await page.goto("/contact");const result=await new AxeBuilder({page}).include(".yy-site").withTags(["wcag2a","wcag2aa"]).analyze();expect(result.violations.map(v=>v.id)).toEqual([]);
});
test("admin pipeline renders and updates against a private QA fixture",async({page})=>{
 const lead={id:1,name:"QA Fixture — not a real prospect",email:"fixture@example.com",company:"Local QA only",project_type:"B2B website",message:"Synthetic inquiry used only to verify this rendered admin interface.",status:"new",currency:"MAD",estimated_value:"4500.00",activities:[{id:1,type:"created",created_at:"2026-12-03T10:00:00Z",details:{to:"new"}}]};
 await page.addInitScript(()=>localStorage.setItem("portfolio_admin_token","qa-fixture-token"));
 await page.route("**/api/admin/leads**",async route=>{const url=new URL(route.request().url());const body=url.pathname.endsWith("/report")?{by_status:{new:1},won_rate:0,pipeline_by_currency:[{currency:"MAD",total:"4500.00"}]}:url.pathname.endsWith("/1")?route.request().method()==="PATCH"?Object.assign(lead,route.request().postDataJSON()):lead:{data:[lead],last_page:1};await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify(body)});});
 await page.goto("/admin/leads");await page.getByRole("button",{name:/QA Fixture/}).click();await page.locator('select[name="status"]').selectOption("qualified");await page.getByRole("button",{name:"Save lead"}).click();await expect(page.locator('select[name="status"]')).toHaveValue("qualified");await page.screenshot({path:`${shots}/admin-lead-pipeline-qa-fixture.png`,fullPage:true});
});
