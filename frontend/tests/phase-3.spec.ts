import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {mkdirSync} from "node:fs";
import catalog from "../content/case-studies.json";
test.use({extraHTTPHeaders:{"x-forwarded-proto":"https"}});
test.beforeEach(async({page})=>{await page.route("https://www.googletagmanager.com/**",r=>r.fulfill({status:200,contentType:"application/javascript",body:"/* QA: provider network disabled */"}));await page.route("**/*google-analytics.com/**",r=>r.fulfill({status:204}));await page.addInitScript(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","declined")});});
const slugs=["erplus","ayakantana","youssef-control","invoix","rifimedia","rifitv","telenador"];
test("existing admin edits translated copy and image approval without replacing other project fields",async({page})=>{
 const project={id:1,title:"Demo ERP",slug:"erplus",category:"business",summary:"Summary",business_value:"Value",is_published:true,is_featured:true,sort_order:0,case_study:{commercial:catalog.projects[0]}};let saved:typeof project|undefined;
 await page.addInitScript(()=>localStorage.setItem("portfolio_admin_token","isolated-fixture"));
 await page.route("**/api/admin/**",async route=>{const path=new URL(route.request().url()).pathname;let body:unknown={};if(path.endsWith("/projects/1")&&route.request().method()==="PUT"){saved=route.request().postDataJSON();body=saved;}else if(path.endsWith("/projects"))body={data:[project]};else if(path.endsWith("/dashboard"))body={totals:{},latest_messages:[],latest_blog_posts:[]};else body={data:[]};await route.fulfill({status:200,contentType:"application/json",body:JSON.stringify(body)});});
 await page.goto("/admin");await page.getByRole("button",{name:"Projects",exact:true}).click();await page.getByRole("button",{name:"Edit",exact:true}).click();await page.getByText("FR content",{exact:true}).click();await page.getByRole("textbox",{name:"summary",exact:true}).fill("Résumé revu par le propriétaire.");await page.getByText(/^Gallery \(/).click();await page.getByLabel("Approved for publication",{exact:true}).first().uncheck();await page.getByRole("button",{name:"Save",exact:true}).click();await expect.poll(()=>saved?.case_study.commercial.locales.fr.summary).toBe("Résumé revu par le propriétaire.");expect(saved?.case_study.commercial.gallery[0].publicationApproved).toBe(false);expect(saved?.title).toBe("Demo ERP");
});
test("reduced motion and the 200 percent equivalent layout viewport preserve usable navigation and forms",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.setViewportSize({width:640,height:450});
 for(const route of ["/","/ar/projects/erplus","/pricing","/free-website-audit"]){await page.goto(route);await expect(page.getByRole("heading",{level:1})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();}
});
test("analytics respects consent, suppresses duplicate views and strips contact destinations",async({page})=>{
 await page.addInitScript(()=>{const w=window as typeof window&{events:{name:string;options:unknown}[];plausible:(name:string,options:unknown)=>void};w.events=[];w.plausible=(name,options)=>w.events.push({name,options});});
 await page.goto("/pricing?utm_source=qa");
 expect(await page.evaluate(()=>(window as unknown as {events:unknown[]}).events)).toEqual([]);
 if (await page.locator("[data-measurement=off]").count()) {
   await expect(page.locator('iframe[src="/analytics/frame.html"]')).toHaveCount(0);
   return;
 }
 await page.evaluate(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","accepted");window.dispatchEvent(new Event("yy-consent"));window.dispatchEvent(new Event("yy-consent"));});
 await expect.poll(()=>page.evaluate(()=>(window as unknown as {events:{name:string}[]}).events.filter(e=>e.name==="pricing_view").length)).toBe(1);
 await page.evaluate(()=>{const a=document.createElement("a");a.href="https://wa.me/212600000000?text=private@example.test";a.textContent="WhatsApp";a.onclick=e=>e.preventDefault();document.body.append(a);a.click();a.remove();});
 const events=JSON.stringify(await page.evaluate(()=>(window as unknown as {events:unknown[]}).events));expect(events).toContain("whatsapp");expect(events).not.toContain("212600000000");expect(events).not.toContain("private@example.test");
});
test("all seven actual case studies load complete localized evidence",async({page})=>{
 for(const locale of ["en","fr","ar"]){for(const slug of slugs){const prefix=locale==="en"?"":"/"+locale;const response=await page.goto(`${prefix}/projects/${slug}`);expect(response?.status()).toBe(200);await expect(page.locator(".yy-case-hero h1")).toBeVisible();await expect(page.locator(".yy-case-cover img")).toBeVisible();await expect.poll(()=>page.locator(".yy-case-cover img").evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",new RegExp(`${prefix}/projects/${slug}$`));expect(await page.locator("html").getAttribute("dir")).toBe(locale==="ar"?"rtl":"ltr");await expect(page.locator("article")).not.toContainText("This complete case study is currently available in English");}}
});
test("offers preselect their service and market without new international prices",async({page})=>{
 await page.goto("/pricing?market=EUR");await expect(page.locator(".yy-price")).toHaveCount(11);await expect(page.locator(".yy-price").first()).toHaveText("Custom quotation");for(const price of await page.locator(".yy-price").allTextContents())expect(price).toContain("Custom quotation");
 const card=page.locator("article").filter({has:page.getByRole("heading",{name:"AI & workflow automation",exact:true})});await card.getByRole("link").click();await expect(page.locator('[name="project_type"]')).toHaveValue("Automation");await expect(page.getByRole("combobox",{name:"Market and currency"})).toHaveValue("EUR");
 for(const [name,type] of [["Mobile application","Mobile app"],["Maintenance & support","Maintenance & support"],["Agency development partnership","Agency partnership"]]){await page.goto("/pricing?market=USD");await page.locator("article").filter({has:page.getByRole("heading",{name,exact:true})}).getByRole("link").click();await expect(page.locator('[name="project_type"]')).toHaveValue(type);await expect(page.getByRole("combobox",{name:"Market and currency"})).toHaveValue("USD");}
});
test("review retries reuse a key and preserve the user input after a lost response",async({page})=>{
 const keys:string[]=[];let attempts=0;await page.route("**/api/contact",async route=>{keys.push(route.request().headers()["idempotency-key"]);attempts++;if(attempts===1)await route.abort("failed");else await route.fulfill({status:201,contentType:"application/json",body:'{}'});});await page.goto("/free-website-audit?market=USD");const form=page.locator("form:visible");await form.locator('[name="website_url"]').fill("https://example.com");await form.locator('[name="email"]').fill("owner@example.test");await form.locator('[name="privacy_acknowledged"]').check();await form.locator('button[type="submit"]').click();await expect(form.locator('[role="alert"]')).toBeVisible();await expect(form.locator('[name="email"]')).toHaveValue("owner@example.test");await form.locator('button[type="submit"]').click();await expect(page.locator(".yy-success")).toBeVisible();expect(keys).toHaveLength(2);expect(keys[0]).toMatch(/^[0-9a-f-]{36}$/);expect(keys[1]).toBe(keys[0]);
});
test("critical pages fit 320 to 1920 pixels in both themes and all locales",async({page})=>{
 test.setTimeout(240000);mkdirSync("../docs/phase-3/private/qa-screenshots",{recursive:true});
 for(const locale of ["en","fr","ar"]){for(const theme of ["light","dark"]){await page.addInitScript(t=>localStorage.setItem("theme",t),theme);for(const width of [320,390,768,1024,1440,1920]){await page.setViewportSize({width,height:900});for(const route of ["","/projects","/projects/ayakantana","/pricing","/services/mobile-app-development","/free-website-audit"]){await page.goto(`${locale==="en"?"":"/"+locale}${route||"/"}`);await expect(page.getByRole("heading",{level:1})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${locale}/${theme}/${width}/${route}`).toBeTruthy();if(width===390&&["","/projects/ayakantana"].includes(route))await page.screenshot({path:`../docs/phase-3/private/qa-screenshots/${locale}-${theme}-${route?"aya":"home"}-390.png`,fullPage:true});}}}
 }
});
test("case studies, library, pricing and review meet automated WCAG AA checks",async({page})=>{
 for(const route of ["/projects","/projects/erplus","/ar/projects/ayakantana","/pricing","/services/mobile-app-development","/free-website-audit"]){await page.goto(route);const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();expect(results.violations,route).toEqual([]);}
});
test("case-study modal closes with Escape and returns keyboard focus",async({page})=>{await page.goto("/projects/invoix");const trigger=page.getByRole("button",{name:"Enlarge screenshot"});await trigger.click();await expect(page.locator("dialog")).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator("dialog")).not.toBeVisible();await expect(trigger).toBeFocused();});
