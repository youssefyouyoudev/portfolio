import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import content from '../content/consultancy-profile.json';

test('consultancy profiles and downloads are localized, crawlable and retain legacy paths',async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,javaScriptEnabled:false});const page=await context.newPage();
 for(const locale of ['en','fr','ar'] as const){const prefix=locale==='en'?'':`/${locale}`;
  for(const suffix of ['/cv','/cv-download']){const response=await page.goto(prefix+suffix);expect(response?.status()).toBe(200);await expect(page.locator('main h1')).toHaveCount(1);await expect(page.locator('html')).toHaveAttribute('lang',locale);
   await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',`https://www.youssefyouyou.com${prefix}${suffix}`);
   await expect(page.locator('main')).not.toContainText(/Download CV|Hire Me|hiring summary|full.time employment|job opportunities|Education|Diplomas/i);
   await expect(page.getByRole('link',{name:content[locale].download+' (PDF)',exact:true})).toHaveAttribute('href',`/cv/youssef-youyou-professional-profile-${locale}.pdf`);
   for(const l of ['en','fr','ar'])expect(await page.locator(`link[rel=alternate][hreflang="${l}"]`).count()).toBe(1);
  }
  await page.goto(prefix+'/cv');for(const heading of [content[locale].servicesTitle,content[locale].modelsTitle,content[locale].experienceTitle])await expect(page.getByRole('heading',{name:heading,exact:true})).toBeVisible();
  for(const label of content[locale].languages)await expect(page.locator('main')).toContainText(label);
 }
 for(const file of ['youssef-youyou-cv.pdf',...['en','fr','ar'].map(l=>`youssef-youyou-professional-profile-${l}.pdf`)]){const r=await context.request.get('/cv/'+file);expect(r.status()).toBe(200);expect(r.headers()['content-type']).toContain('application/pdf');expect((await r.body()).subarray(0,4).toString()).toBe('%PDF');}
 await context.close();
});
test('professional profile remains accessible and fits mobile layouts in all languages and themes',async({page})=>{
 for(const locale of ['en','fr','ar'])for(const theme of ['light','dark']){await page.addInitScript(t=>localStorage.setItem('theme',t),theme);await page.setViewportSize({width:320,height:850});await page.goto((locale==='en'?'':`/${locale}`)+'/cv');await page.evaluate(t=>document.documentElement.classList.toggle('dark',t==='dark'),theme);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(results.violations).toEqual([]);
 }
});
test('optional legacy download counter never replaces the selected language or blocks the PDF',async({browser,baseURL})=>{
 for(const locale of ['fr','ar'] as const){const context=await browser.newContext({baseURL}),page=await context.newPage();await page.route('**/api/cv-download',r=>r.fulfill({status:locale==='fr'?201:503,contentType:'application/json',body:JSON.stringify({download_url:'/cv/retired.pdf'})}));await page.route('**/cv/*.pdf',r=>r.fulfill({status:200,contentType:'text/html',body:'Synthetic PDF navigation target'}));await page.goto(`/${locale}/cv-download`);
 const counter=page.waitForRequest('**/api/cv-download'),pdf=page.waitForRequest(`**/cv/youssef-youyou-professional-profile-${locale}.pdf`);await page.getByRole('link',{name:content[locale].download+' (PDF)',exact:true}).click();expect((await counter).postDataJSON().source).toBe(`professional-profile-${locale}`);expect((await pdf).url()).toContain(`professional-profile-${locale}.pdf`);await context.close();}
});
