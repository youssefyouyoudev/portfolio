import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for(const prefix of ["","/fr","/ar"]){
 test("Pilot, quote and consent "+(prefix||"en"),async({page})=>{
  await page.addInitScript(()=>{if(window!==window.top)return;localStorage.setItem("yy-analytics-decided",String(Date.now()));localStorage.setItem("yy-analytics-consent","declined")});
  await page.goto(prefix+"/projects/talibconnect");
  await expect(page.locator("html")).toHaveAttribute("dir",prefix==="/ar"?"rtl":"ltr");
  await expect(page.locator('a[href="https://talibconnect.ma/"]').first()).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",new RegExp(prefix+"/projects/talibconnect$"));
  expect(await page.locator('script[type="application/ld+json"]').evaluateAll(es=>es.map(e=>JSON.parse(e.textContent!)))).not.toHaveLength(0);
  expect((await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze()).violations.map(v=>v.id)).toEqual([]);
  await page.goto(prefix+"/contact");const title=await page.title();
  await page.goto(prefix+"/start-project");expect(await page.title()).not.toEqual(title);
  await page.goto(prefix||"/");const cta=page.locator('[data-analytics-event="project_cta_click"]');
  await cta.focus();await expect(cta).toBeFocused();
  await page.evaluate(()=>{
    const w=window as Window & {plausible?:(e:string)=>void};
    w.plausible=(e)=>{if(e==="project_cta_click")document.body.dataset.testCta=String(Number(document.body.dataset.testCta??0)+1)};
    document.addEventListener("click",e=>{if((e.target as Element).closest("a"))e.preventDefault()},true);
  });
  await cta.press("Enter");expect(await page.locator("body").getAttribute("data-test-cta")).toBeNull();
  await page.route(/google-analytics|googletagmanager|plausible\.io/,r=>r.abort());
  await page.locator("footer [data-consent=manage]").click();
  if (await page.locator("[data-measurement=off]").count()) {
    await expect(page.locator("[data-measurement=off]")).toBeVisible();
    await expect(page.locator("dialog.yy-cookie-dialog input[type=checkbox]")).toHaveCount(0);
    return;
  }
  await page.locator("dialog.yy-cookie-dialog input[type=checkbox]").check();
  await page.locator("[data-consent=save]").click();
  await cta.press("Enter");await expect(page.locator("body")).toHaveAttribute("data-test-cta","1");
 });
}
