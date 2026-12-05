import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import packages from '../content/service-packages.json';

test('seven scope guides are localized, accessible and crawlable without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,javaScriptEnabled:false});const page=await context.newPage();
 for(const locale of ['en','fr','ar'] as const){await page.goto((locale==='en'?'':'/'+locale)+'/pricing');await expect(page.locator('.yy-package-scope')).toHaveCount(7);
  for(const p of packages.packages){const details=page.locator('.yy-package-scope').filter({has:page.locator('summary',{hasText:p.locales[locale].name})});await details.locator('summary').click();await expect(details.locator('dd')).toHaveCount(5);await expect(details.getByRole('link')).toHaveAttribute('href',new RegExp(`package=${p.id}$`));await expect(details).toContainText(p.locales[locale].acceptance);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }await context.close();
});
test('requested package reaches the existing inquiry payload without introducing payment or price trust',async({page})=>{
 let payload:Record<string,unknown>={};await page.route('**/api/contact',route=>{payload=route.request().postDataJSON();return route.fulfill({status:201,contentType:'application/json',body:'{}'});});
 await page.goto('/pricing');const details=page.locator('.yy-package-scope').filter({has:page.locator('summary',{hasText:'ERP and CRM development'})});await details.locator('summary').click();await details.getByRole('link').click();await expect(page.locator('[name="project_type"]')).toHaveValue('Internal tool');await expect(page.locator('[data-requested-package="erp-crm"]')).toBeVisible();
 await page.locator('[name="message"]').fill('Synthetic QA: one customer follow-up workflow with role-based access.');await page.getByRole('button',{name:'Continue',exact:true}).click();await page.getByRole('button',{name:'Continue',exact:true}).click();await page.locator('[name="name"]').fill('Synthetic owner QA');await page.locator('[name="email"]').fill('qa@example.test');await page.locator('[name="privacy_acknowledged"]').check();await page.locator('button[type="submit"]').click();await expect(page.locator('.yy-success')).toBeVisible();expect(payload.estimate_summary).toContain('Requested package: erp-crm');expect(payload.project_type).toBe('Internal tool');expect(payload).not.toHaveProperty('payment_status');expect(payload).not.toHaveProperty('amount');
 await page.goto('/start-project/custom-software?package=unapproved-price-1');await expect(page.locator('[data-requested-package]')).toHaveCount(0);
});
test('expanded package terms fit 320px and meet automated WCAG AA in each locale',async({page})=>{
 for(const locale of ['en','fr','ar']){await page.setViewportSize({width:320,height:900});await page.goto((locale==='en'?'':'/'+locale)+'/pricing');for(const summary of await page.locator('.yy-package-scope summary').all())await summary.click();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(results.violations).toEqual([]);}
});
