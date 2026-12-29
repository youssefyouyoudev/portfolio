// Run from repository root against two reachable origins, then manually inspect the images.
const fs=require("node:fs"), path=require("node:path");
const {chromium}=require("../../frontend/node_modules/playwright");
const sharp=require("../../frontend/node_modules/sharp");
const report=[];
(async()=>{
 const browser=await chromium.launch();
 try {
  for(const [lang,width,theme] of [["en",1440,"light"],["fr",768,"dark"],["ar",390,"dark"]]){
   const pair=[];
   for(const [i,origin] of process.argv.slice(2,4).entries()){
    const ctx=await browser.newContext({reducedMotion:"reduce",viewport:{width,height:900}});
    const p=await ctx.newPage();
    await p.addInitScript(t=>{localStorage.setItem("theme",t)},theme);
    const directory=path.join(__dirname,"evidence",i===0?"baseline":"candidate");
    fs.mkdirSync(directory,{recursive:true});
    const id=lang+"-"+theme+"-"+width;
    await p.goto(origin+(lang==="en"?"/":"/"+lang));
    await p.waitForLoadState("networkidle");
    await p.evaluate(()=>document.fonts.ready);
    const rect=await p.locator("h1").first().boundingBox();
    const img=await p.screenshot({animations:"disabled"});
    await sharp(img).webp({quality:85}).toFile(path.join(directory,id+".webp"));
    pair.push({rect,pixels:await sharp(img).removeAlpha().raw().toBuffer()});
    await ctx.close();
   }
   const [a,b]=pair;
   let changes=0;
   for(let j=0;j<a.pixels.length;j+=3) if(Math.max(...[0,1,2].map(k=>Math.abs(a.pixels[j+k]-b.pixels[j+k])))>25)changes++;
   report.push({lang,width,theme,changedPixelPercent:100*changes/(width*900),before:a.rect,after:b.rect});
  }
  fs.writeFileSync(path.join(__dirname,"evidence/visual-diff.json"),JSON.stringify(report,null,2));
  console.log(report.map(r=>[r.lang,r.changedPixelPercent,r.before.height,r.after.height]));
 } finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
