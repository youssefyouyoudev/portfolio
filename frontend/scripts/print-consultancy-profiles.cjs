const {chromium}=require('@playwright/test'),fs=require('fs'),path=require('path');
(async()=>{const root=path.resolve(__dirname,'../..'),browser=await chromium.launch();try{
 for(const locale of ['en','fr','ar']){const page=await browser.newPage();await page.goto('file:///'+path.join(root,`tmp/pdfs/consultancy/profile-${locale}.html`).replaceAll('\\','/'));await page.evaluate(()=>document.fonts.ready);
 const overflow=await page.locator('.page').evaluateAll(pages=>pages.map(p=>{const footer=p.querySelector('.footer').getBoundingClientRect();return [...p.children].filter(c=>!c.classList.contains('footer')).some(c=>c.getBoundingClientRect().bottom>footer.top-5)}));if(overflow.some(Boolean))throw Error(`${locale} print content overlaps footer: ${overflow}`);
 const target=path.join(root,`frontend/public/cv/youssef-youyou-professional-profile-${locale}.pdf`);await page.pdf({path:target,format:'A4',printBackground:true,preferCSSPageSize:true,tagged:true,outline:true});console.log(JSON.stringify({locale,bytes:fs.statSync(target).size,overflow}));await page.close();}
 fs.copyFileSync(path.join(root,'frontend/public/cv/youssef-youyou-professional-profile-en.pdf'),path.join(root,'frontend/public/cv/youssef-youyou-cv.pdf'));
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
