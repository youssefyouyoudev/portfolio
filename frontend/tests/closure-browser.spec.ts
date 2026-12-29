import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";

const out=join(process.cwd(),"../docs/commercial-closure/evidence",process.env.CLOSURE_LABEL??"local");
mkdirSync(out,{recursive:true});
const langs=["en","fr","ar"];
async function safe(page:Page) {
  const failures:string[]=[];
  // The unpublished API does not grant cross-origin access to loopback.
  if(!process.env.PLAYWRIGHT_BASE_URL?.startsWith("https://")) {
    // Keep native WebKit HTTP caching & Next navigation. Routing the whole page via
    // Playwright's network interceptor also paused unrelated RSC prefetches.
    await page.addInitScript(()=>{
      const nativeFetch=window.fetch.bind(window);
      window.fetch=(input,init)=>typeof input==="string"&&input.includes("/api/testimonials?locale=")
        ? Promise.resolve(Response.json({data:[]})) : nativeFetch(input,init);
    });
  }
  page.on("requestfailed",r=>{
    const u=new URL(r.url());
    if(u.searchParams.has("_rsc")) console.log("RSC prefetch",u.pathname,r.failure()?.errorText);
  });
  page.on("pageerror",e=>failures.push(e.name+": "+e.message.slice(0,100)));
  page.on("response",r=>{
    if(r.status()>=400 && ["image","stylesheet","script","font","document"].includes(r.request().resourceType()))
      failures.push(r.status()+" "+new URL(r.url()).pathname);
  });
  await page.addInitScript(()=>{
    document.addEventListener("securitypolicyviolation",e=>{
      const tag=e.effectiveDirective+"-"+(e.blockedURI.startsWith("http")?new URL(e.blockedURI).hostname:e.blockedURI);
      const root=document.documentElement;
      if(root) root.dataset.csp=(root.dataset.csp||"")+tag+" ";
    });
  });
  return failures;
}
async function fits(page:Page) {
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),page.url()).toBeLessThanOrEqual(2);
}
async function shot(page:Page,name:string) {
  await page.screenshot({path:join(out,name+".jpg"),type:"jpeg",quality:86,animations:"disabled"});
}
for(const [i,lang] of langs.entries()) for(const theme of ["light","dark"]) for(const [j,width] of [320,390,768,1024,1440,1920].entries()){
  test(`layout ${lang} ${theme} ${width}`,async({page,browserName})=>{
    await page.setViewportSize({width,height:width<768?844:950});
    const errors=await safe(page);
    const pre=i?"/"+lang:"";
    const name=browserName+"-"+lang+"-"+theme+"-"+width;
    await page.goto(pre||"/",{waitUntil:"domcontentloaded"});
    if(browserName==="webkit")await page.waitForLoadState("networkidle");
    await expect(page.locator("html")).toHaveAttribute("dir",i===2?"rtl":"ltr");
    await expect(page.locator(".yy-consent-banner,[data-measurement=off]")).toHaveCount(1);
    await fits(page);
    if(width===390&&theme==="dark"&&i===2) await shot(page,name+"-first");
    if(await page.locator(".yy-consent-banner").count())await page.locator("[data-consent=reject]").press("Enter");
    await expect(page.locator(".yy-consent-banner")).toHaveCount(0);
    if(theme==="light") await page.locator(".yy-theme-toggle:visible").first().click();
    await expect(page.locator("html")).toHaveClass(new RegExp(theme));
    await expect(page.locator(".still").first()).toHaveCSS("opacity","1");
    await expect(page.locator("canvas[data-ready]")).toHaveCount(0);
    await fits(page);
    if((width===1440&&i===0&&theme==="light")||(width===390&&i===2&&theme==="dark")) await shot(page,name);
    if(j===i+1&&theme==="dark"){
      const controls=page.locator(".erplus-controls button");
      for(let idx=0;idx<5;idx++){
        await controls.nth(idx).click();
        await expect(controls.nth(idx)).toHaveAttribute("aria-pressed","true");
        await expect(page.locator(".erplus-current img:visible")).toHaveAttribute("data-loaded","true");
      }
      await fits(page);
    }
    const route=["/guides/erp-vs-excel","/projects/rifimedia","/contact","/pricing","/projects/rifitv","/projects/talibconnect"][j];
    // Let WebKit finish link prefetches before forcing a document navigation.
    if(browserName==="webkit")await page.waitForLoadState("networkidle");
    await page.goto(pre+route,{waitUntil:"domcontentloaded"});
    if(browserName==="webkit")await page.waitForLoadState("networkidle");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("html")).toHaveClass(new RegExp(theme));
    await fits(page);
    if(route.includes("projects")){
      const gallery=page.locator(".yy-product-gallery");
      await expect(page.locator("footer [data-consent=manage]")).toBeAttached();
      await page.waitForLoadState("load");
      await gallery.locator(".yy-gallery-controls button").last().click();
      const img=gallery.locator(".yy-gallery-image img");
      if(route.includes("rifi"))await expect(img).toHaveAttribute("width","390");
      await img.scrollIntoViewIfNeeded();
      await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBeTruthy();
      if((j===1&&i===1&&theme==="light")||(j===4&&i===0&&theme==="dark")) await shot(page,name+"-mobile-proof");
      await gallery.locator(".yy-gallery-image").press("Enter");
      await expect(gallery.locator("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(gallery.locator("dialog")).toBeHidden();
      await fits(page);
    }
    if(j===2) for (const href of ["mailto:","tel:","https://wa.me/"])await expect(page.locator('a[href^="'+href+'"]').first()).toBeAttached();
    if(j===0) {
      await expect(page.locator(".yy-chat-launcher")).toHaveCount(0);
      const open=page.locator('article button[aria-haspopup=dialog]');
      await expect(open).toBeVisible();
      expect(await open.evaluate(e=>getComputedStyle(e).position)).not.toBe("fixed");
      if(i===1&&theme==="light")await shot(page,name+"-guide");
      await open.press("Enter");
      const dialog=page.locator('section[role=dialog]:visible');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator("header button").first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(open).toBeFocused();
      await fits(page);
    }
    expect(errors).toEqual([]);
  });
}

test("Navigation, assistant and security observations",async({page,browserName})=>{
  const errors=await safe(page);
  const hosts=new Set<string>();
  page.on("request",r=>hosts.add(new URL(r.url()).hostname));
  const response=await page.goto("/");
  expect(response?.headers()["content-security-policy-report-only"]).toContain("report-to csp");
  await expect(page.locator(".yy-consent-banner,[data-measurement=off]")).toHaveCount(1);
  if(await page.locator(".yy-consent-banner").count())await page.locator("[data-consent=reject]").press("Enter");
  await page.waitForLoadState("networkidle");
  await page.locator(".language select:visible").first().selectOption("ar");
  await expect(page.locator("html")).toHaveAttribute("dir","rtl");
  await page.waitForLoadState("networkidle");
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
  await page.locator(".yy-chat-launcher").press("Enter");
  await expect(page.locator('[role="dialog"]:visible')).toBeVisible();
  const counts:Record<string,number>={};
  for(const tag of (await page.locator("html").getAttribute("data-csp")??"").split(" ").filter(Boolean)) counts[tag]=(counts[tag]??0)+1;
  const storage=await page.evaluate(()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage)}));
  writeFileSync(join(out,browserName+"-security.json"),JSON.stringify({counts,hosts:[...hosts],storage,errors},null,2));
  expect(errors).toEqual([]);
});
test("No JavaScript, core links and evidence",async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,javaScriptEnabled:false});
  const p=await context.newPage();
  for(const path of ["/","/ar/projects/rifitv","/fr/guides/erp-vs-excel","/start-project"]){
    await p.goto(path);
    await expect(p.locator("h1")).toBeVisible();
    expect(await p.locator("a[href]").count()).toBeGreaterThan(10);
    // Firefox disables font promise resolution in a script-disabled context.
    const box=await p.locator("h1").boundingBox();
    expect(box!.width).toBeLessThanOrEqual(p.viewportSize()!.width);
  }
  await context.close();
});
test("Accessibility of inquiry, choices, evidence and editorial",async({page,browserName})=>{
  const findings=[];
  for(const path of ["/contact","/fr/projects/rifimedia","/ar/guides/erp-vs-excel"]){
    await page.goto(path);
    await expect(page.locator(".yy-consent-banner,[data-measurement=off]")).toHaveCount(1);
    const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    findings.push(...audit.violations.map(v=>({path,id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
  }
  writeFileSync(join(out,browserName+"-axe.json"),JSON.stringify(findings,null,2));
  expect(findings.filter(f=>["serious","critical"].includes(f.impact??""))).toEqual([]);
});
