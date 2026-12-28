import {test,expect} from "@playwright/test";

test("analytics never initializes on private admin or URLs containing personal data",async({page})=>{
 const requested:string[]=[];await page.addInitScript(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","accepted")});await page.route("https://www.googletagmanager.com/**",route=>{requested.push(route.request().url());return route.fulfill({status:200,contentType:"application/javascript",body:"/* isolated analytics test */"});});
 for(const path of ["/admin/leads","/pricing?email=private@example.test","/pricing?phone=212600000000"]){await page.goto(path);await page.waitForTimeout(200);expect(await page.evaluate(()=>(window as unknown as {dataLayer?:unknown[]}).dataLayer??[])).toEqual([]);}
 expect(requested).toEqual([]);
});

test("consented analytics config and custom events exclude query strings and private referrers",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","accepted")});await page.route("https://www.googletagmanager.com/**",r=>r.fulfill({status:200,contentType:"application/javascript",body:"/* provider requests intercepted for QA */"}));
 await page.goto("/pricing?market=EUR&utm_source=qa");
 if (await page.locator("[data-measurement=off]").count()) {
   await expect(page.locator('iframe[src="/analytics/frame.html"]')).toHaveCount(0);
   return;
 }
 const events=async()=>await page.frame({url:/\/analytics\/frame\.html$/})?.evaluate(()=>(window as unknown as {dataLayer?:IArguments[]}).dataLayer?.map(command=>Array.from(command)))??[];
 await expect.poll(async()=>(await events()).some(x=>x[0]==="config")).toBeTruthy();
 const queue=await events();const config=queue.find(x=>x[0]==="config")?.[2] as Record<string,unknown>;
 expect(config.page_location).toMatch(/\/pricing$/);expect(JSON.stringify(queue)).not.toContain("utm_source");expect(JSON.stringify(queue)).not.toContain("market=EUR");
 await page.evaluate(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","declined");window.dispatchEvent(new Event("yy-consent"));});
 expect(await page.evaluate(()=>Object.entries(window as unknown as Record<string,unknown>).some(([key,value])=>key.startsWith("ga-disable-")&&value===true))).toBeTruthy();
});

test("HTTPS apex and public HTTP redirect once to the fixed canonical host preserving locale and query",async({request})=>{
 const base=process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3100";
 for(const [host,protocol] of [["youssefyouyou.com","https"],["youssefyouyou.com","http"],["www.youssefyouyou.com","http"]]){
  const response=await request.get(base+"/fr/pricing?market=EUR&utm_source=qa",{maxRedirects:0,headers:{Host:host,"X-Forwarded-Proto":protocol}});
  expect(response.status()).toBe(308);expect(response.headers().location).toBe("https://www.youssefyouyou.com/fr/pricing?market=EUR&utm_source=qa");
 }
 const canonical=await request.get(base+"/fr/pricing",{maxRedirects:0,headers:{Host:"www.youssefyouyou.com","X-Forwarded-Proto":"https"}});expect(canonical.status()).toBe(200);
 const local=await request.get(base+"/brand/yy-light.webp",{maxRedirects:0,headers:{"X-Forwarded-Proto":"http"}});expect(local.status()).toBe(200);
});
