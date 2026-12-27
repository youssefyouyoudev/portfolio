const {chromium}=require('../../frontend/node_modules/playwright'),fs=require('fs'),dir=__dirname+'/'+process.argv[2];
(async()=>{fs.mkdirSync(dir,{recursive:true});const b=await chromium.launch(),rows=[];
for(const locale of ['/','/fr','/ar'])for(const theme of ['light','dark'])for(const width of [320,390,768,1024,1440,1920]){
const c=await b.newContext({viewport:{width,height:900},colorScheme:theme,reducedMotion:'reduce'}),p=await c.newPage();
await p.goto(process.argv[3]+locale);await p.evaluate(t=>{localStorage.setItem('theme',t);localStorage.setItem('yy-analytics-consent','declined')},theme);await p.reload();await p.evaluate(()=>document.fonts.ready);
rows.push([locale,theme,width,await p.evaluate(()=>[document.documentElement.dir,document.documentElement.className,document.documentElement.scrollWidth-innerWidth])]);
if([390,1440].includes(width))await p.screenshot({path:dir+'/'+(locale.slice(1)||'en')+'-'+theme+width+'.webp',type:'webp'});await c.close()}
fs.writeFileSync(dir+'/matrix.json',JSON.stringify(rows));console.log(rows.filter(r=>r[3][2]>1));await b.close()})().catch(e=>{console.error(e);process.exit(1)})
