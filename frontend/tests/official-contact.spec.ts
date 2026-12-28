import {test,expect} from "@playwright/test";
import contact from "../content/professional-contact.json";

test("CV download remains a real PDF link without JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});const page=await context.newPage();await page.goto('/cv-download');
 const link=page.getByRole('link',{name:'Download Professional Profile (PDF)',exact:true});await expect(link).toHaveAttribute('href','/cv/youssef-youyou-professional-profile-en.pdf');
 const response=await context.request.get('/cv/youssef-youyou-cv.pdf');expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('application/pdf');expect((await response.body()).subarray(0,4).toString()).toBe('%PDF');await context.close();
});

test("official contact anchors and entity identities are available without JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,baseURL});const page=await context.newPage();
 for(const prefix of ["","/fr","/ar"]){for(const path of ["/","/about","/contact"]){
  await page.goto(prefix+(path==="/"?"":path)||"/");
  for(const profile of contact.profiles){const link=page.locator(`a[data-contact-channel="${profile.id}"]`).first();await expect(link).toBeVisible();await expect(link).toHaveAttribute("href",profile.url);}
  await expect(page.locator('a[href="tel:+212610090070"]').first()).toBeVisible();
  await expect(page.locator(`a[href="mailto:${contact.email}"]`).first()).toBeVisible();
  const whatsapp=page.locator('a[data-contact-channel="whatsapp"]').first();const href=await whatsapp.getAttribute("href");expect(href).toContain(contact.whatsapp.url);expect(new URL(href!).searchParams.get("text")).toBe(contact.whatsapp.messages[prefix==="/fr"?"fr":prefix==="/ar"?"ar":"en"]);
  const nodes=await page.locator('script[type="application/ld+json"]').evaluateAll(scripts=>scripts.flatMap(s=>{const data=JSON.parse(s.textContent??"null");return Array.isArray(data)?data:[data];}));
  for(const type of ["Person","Organization"]){const entity=nodes.find(n=>n["@type"]===type);expect(entity.sameAs).toEqual(contact.profiles.map(p=>p.url));expect(entity.telephone).toBe(contact.telephone);expect(entity["@id"]).toBe(contact.website+"#"+(type==="Person"?"person":"business"));}
 }}
 await page.goto("/cv");for(const profile of contact.profiles)await expect(page.locator(`a[data-contact-channel="${profile.id}"]`).first()).toBeVisible();
 await context.close();
});

test("contact-channel analytics respects consent and excludes addresses, numbers and prefilled messages",async({page})=>{
 await page.route('https://www.googletagmanager.com/**',r=>r.fulfill({status:200,contentType:'application/javascript',body:'/* QA only */'}));
 await page.addInitScript(()=>{if(window!==window.top)return;localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem('yy-analytics-consent','declined');const w=window as unknown as {events:unknown[];plausible:(name:string,options:unknown)=>void};w.events=[];w.plausible=(name,options)=>w.events.push({name,options});document.addEventListener('click',event=>{if((event.target as Element).closest('a[data-contact-channel]'))event.preventDefault();});});
 await page.goto('/contact');
 for(const channel of ['email','telephone','whatsapp','linkedin','github','instagram','tiktok'])await page.locator(`a[data-contact-channel="${channel}"]`).first().click();
 expect(await page.evaluate(()=>(window as unknown as {events:unknown[]}).events)).toEqual([]);
 if (await page.locator("[data-measurement=off]").count()) {
   await expect(page.locator('iframe[src="/analytics/frame.html"]')).toHaveCount(0);
   return;
 }
 await page.evaluate(()=>{localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem('yy-analytics-consent','accepted');window.dispatchEvent(new Event('yy-consent'));});
 for(const channel of ['email','telephone','whatsapp','linkedin','github','instagram','tiktok'])await page.locator(`a[data-contact-channel="${channel}"]`).first().click();
 const events=await page.evaluate(()=>(window as unknown as {events:{name:string}[]}).events);expect(events.map(e=>e.name)).toEqual(['page_view','email_clicked','telephone_clicked','whatsapp_clicked','linkedin_clicked','github_clicked','instagram_clicked','tiktok_clicked']);
 const payload=JSON.stringify(events);for(const forbidden of [contact.email,'212610090070',...Object.values(contact.whatsapp.messages),'mailto:','wa.me'])expect(payload).not.toContain(forbidden);
});
