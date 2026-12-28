import { test, expect, type Page } from "@playwright/test";

type Command = [string, string, Record<string,string>];

// Inspect real browser requests, replacing Google and the CRM before any fixture leaves the browser.
async function capture(page: Page) {
  const commands: Command[] = [];
  const loaders: string[] = [];
  const leaks: string[] = [];
  await page.route(/^https:\/\/(?:[^/]+\.)?(?:google-analytics|analytics\.google|doubleclick)\.(?:com|net)\//, r => {
    leaks.push(new URL(r.request().url()).hostname);
    return r.abort();
  });
  // When GA is absent, observe the application's provider-independent hook instead.
  // The fixture endpoint exists only in this Playwright context.
  await page.addInitScript(()=>{
    if (window !== window.top) return;
    const w=window as Window & { plausible?:(event:string,options:{props:Record<string,string>})=>void };
    w.plausible=(event,options)=>{
      if (!document.querySelector('iframe[src="/analytics/frame.html"]')) {
        void fetch("/analytics/test-sink",{method:"POST",body:JSON.stringify(["event",event,options.props])});
      }
    };
  });
  await page.route("**/analytics/test-sink", r => {
    commands.push(r.request().postDataJSON());
    return r.fulfill({ status: 204 });
  });
  await page.route("https://www.googletagmanager.com/**", r => {
    loaders.push(new URL(r.request().url()).pathname);
    return r.fulfill({
      contentType: "application/javascript",
      body: [
        "const report = c => fetch('/analytics/test-sink', {method:'POST', body:JSON.stringify(Array.from(c))});",
        "window.dataLayer.forEach(report);",
        "window.dataLayer.push = function(c){report(c);return Array.prototype.push.call(this,c)};",
      ].join("\n")
    });
  });
  const events = (name:string) => commands.filter(c => c[0] === "event" && c[1] === name);
  return { commands, events, loaders, leaks };
}

async function disabled(page:Page,loaders:string[]) {
  await expect(page.locator(".yy-consent-banner,[data-measurement=off]")).toHaveCount(1);
  if (!await page.locator("[data-measurement=off]").count()) return false;
  await page.locator("footer [data-consent=manage]").press("Enter");
  await expect(page.locator("[data-measurement=off]")).toBeVisible();
  await expect(page.locator("dialog.yy-cookie-dialog input")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.locator('iframe[src="/analytics/frame.html"]')).toHaveCount(0);
  expect(loaders).toEqual([]);
  expect(await page.evaluate(()=>sessionStorage.getItem("yy-campaign-session"))).toBeNull();
  return true;
}

test("Expired consent cannot initiate collection",async ({page})=>{
  const {commands,loaders}=await capture(page);
  await page.addInitScript(()=>{
    localStorage.setItem("yy-analytics-consent","accepted");
    localStorage.setItem("yy-analytics-decided",String(Date.now() - 151*86400000));
    sessionStorage.setItem("yy-campaign-session","obsolete");
  });
  await page.goto("/pricing");
  await expect.poll(()=>page.evaluate(()=>localStorage.getItem("yy-analytics-consent"))).toBeNull();
  expect(await page.evaluate(()=>sessionStorage.getItem("yy-campaign-session"))).toBeNull();
  expect(commands).toEqual([]);
  expect(loaders).toEqual([]);
});

test("Service, case study, primary CTA and contact events omit personal destinations", async ({page},info)=>{
  const { commands, events, loaders, leaks } = await capture(page);
  await page.goto("/services/custom-software-development");
  if(await disabled(page,loaders)) return;
  await page.locator("[data-consent=accept]").click();
  await expect.poll(()=>events("service_view").length).toBe(1);
  await page.goto("/fr/projects/erplus");
  await expect.poll(()=>events("case_study_view").length).toBe(1);
  await page.goto("/");
  await expect.poll(()=>events("page_view").length).toBe(3);
  const channels = ["email","telephone","whatsapp","linkedin","github","instagram","tiktok"];
  await page.evaluate(()=>document.addEventListener("click",e=>e.preventDefault(),true));
  for(const channel of channels) await page.locator('footer [data-contact-channel="'+channel+'"]').first().click();
  await page.locator('[data-analytics-event="project_cta_click"]').press("Enter");
  await expect.poll(()=>events("project_cta_click").length).toBe(1);
  for(const channel of channels) expect(events(channel+"_clicked")).toHaveLength(1);
  expect(events("page_view")).toHaveLength(3);
  expect(JSON.stringify(commands)).not.toMatch(/mailto:|tel:|wa\.me|212610|@|\?text=/);
  expect(leaks).toEqual([]);
  await info.attach("contact-network-fixture",{body:JSON.stringify({loaders,events:commands.filter(c=>c[0]==="event"),leaks}),contentType:"application/json"});
});

for (const locale of ["en","fr","ar"]) {
  test("Reject, manage and withdraw analytics with the keyboard in "+locale, async ({page},info) => {
    const { commands, events, loaders, leaks } = await capture(page);
    const path = (locale==="en" ? "" : "/"+locale) + "/pricing?utm_source=partner";
    await page.goto(path);
    if (await disabled(page,loaders)) {
      await expect(page.locator("dialog.yy-cookie-dialog")).toHaveAttribute("lang",locale);
      return;
    }
    const manage = page.locator("footer [data-consent=manage]");
    const dialog = page.locator("dialog.yy-cookie-dialog");
    const frame = page.locator('iframe[src="/analytics/frame.html"]');
    const banner = page.locator(".yy-consent-banner");
    await expect(banner).toHaveAttribute("lang",locale);
    await expect(banner).toHaveAttribute("dir",locale==="ar"?"rtl":"ltr");
    await banner.locator("[data-consent=manage]").press("Enter");
    await expect(dialog.getByRole("checkbox")).not.toBeChecked();
    await page.keyboard.press("Escape");
    await banner.locator("[data-consent=reject]").press("Enter");
    await page.reload();
    await manage.press("Enter");
    await expect(dialog.getByRole("checkbox")).not.toBeChecked();
    await expect(frame).toHaveCount(0);
    expect(loaders).toEqual([]);
    expect(await page.evaluate(()=>sessionStorage.getItem("yy-campaign-session"))).toBeNull();
    await dialog.getByRole("checkbox").press("Space");
    await dialog.locator("[data-consent=save]").press("Enter");
    await expect.poll(()=>events("pricing_view").length).toBe(1);
    const hasProvider = !!(await frame.count());
    await page.evaluate(()=>{
      document.cookie="_ga_sample=test; Path=/";
      window.dispatchEvent(new Event("yy-consent"));
      window.dispatchEvent(new Event("yy-consent"));
    });
    await manage.press("Enter");
    await dialog.locator("[data-consent=withdraw]").press("Enter");
    await expect(frame).toHaveCount(0);
    await page.evaluate(()=>{
      const link = document.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
      link?.addEventListener("click",e=>e.preventDefault(),{once:true});
      link?.click();
    });
    await page.reload();
    await manage.press("Enter");
    await expect(dialog.getByRole("checkbox")).not.toBeChecked();
    expect(await page.evaluate(()=>[localStorage.getItem("yy-analytics-consent"),sessionStorage.getItem("yy-campaign-session"),document.cookie.includes("_ga_sample=")])).toEqual(["declined",null,false]);
    expect(loaders).toEqual(hasProvider ? ["/gtag/js"] : []);
    expect(events("page_view")).toHaveLength(1);
    expect(events("pricing_view")).toHaveLength(1);
    expect(events("email_clicked")).toHaveLength(0);
    expect(leaks).toEqual([]);
    expect(JSON.stringify(commands)).not.toContain("utm_source");
    await info.attach("consent-network-fixture",{body:JSON.stringify({loaders,events:commands.filter(c=>c[0]==="event"),leaks}),contentType:"application/json"});
  });
}

test("First and last touch survive navigation, one confirmed conversion follows a retry", async ({page},info) => {
  const {commands,events,loaders,leaks}=await capture(page);
  const submissions: {attribution:unknown}[]=[];
  await page.route("**/api/contact",r=>{
    submissions.push(r.request().postDataJSON());
    return r.fulfill({status:submissions.length===1?503:201,json:{}});
  });
  await page.goto("/pricing?market=EUR&utm_source=partner&utm_medium=email&utm_campaign=launch&utm_term=solution&utm_content=button",{referer:"https://source.example.test/hidden?private=yes"});
  const off=await disabled(page,loaders);
  if(!off) await page.locator("[data-consent=accept]").click();
  if(!off) await expect.poll(()=>events("page_view").length).toBe(1);
  await page.goto("/start-project?utm_source=agency&utm_campaign=invalid%20value");
  const form=page.locator(".yy-form");
  const submit=form.locator("button[type=submit]");
  await form.locator("[name=message]").fill("Private request for weekly reporting.");
  await submit.click();
  await submit.click();
  await submit.click();
  if(!off) await expect.poll(()=>events("inquiry_error").length).toBe(1);
  await form.locator("[name=name]").fill("Private QA");
  await form.locator("[name=email]").fill("fixture@example.test");
  await form.locator("[name=privacy_acknowledged]").check();
  await submit.click();
  await expect(form.getByRole("alert")).toBeVisible();
  if(!off) await expect.poll(()=>events("inquiry_error").length).toBe(2);
  expect(events("generate_lead")).toHaveLength(0);
  await submit.click();
  await expect(page.locator(".yy-success")).toBeVisible();
  if(off) {
    expect(submissions).toHaveLength(2);
    expect(submissions[0]).not.toHaveProperty("attribution");
    expect(submissions[1]).not.toHaveProperty("attribution");
    expect(commands).toEqual([]);
    expect(loaders).toEqual([]);
    return;
  }
  await expect.poll(()=>events("generate_lead").length).toBe(1);
  expect(events("inquiry_started")).toHaveLength(1);
  expect(events("page_view")).toHaveLength(2);
  expect(submissions).toHaveLength(2);
  expect(submissions[0]).toEqual(submissions[1]);
  expect(submissions[0].attribution).toMatchObject({
    first_touch:{landing_page:"/pricing",referrer:"https://source.example.test",utm_source:"partner",utm_medium:"email",utm_campaign:"launch",utm_term:"solution",utm_content:"button"},
    last_touch:{landing_page:"/start-project",utm_source:"agency"}
  });
  expect(JSON.stringify(submissions[0].attribution)).not.toMatch(/private|hidden|invalid/i);
  expect(JSON.stringify(commands)).not.toMatch(/private|hidden|example\.test|utm_|market=|@|weekly reporting|partner|agency/i);
  expect(leaks).toEqual([]);
  await info.attach("inquiry-network-fixture",{body:JSON.stringify({loaders,events:commands.filter(c=>c[0]==="event"),leaks}),contentType:"application/json"});
});
