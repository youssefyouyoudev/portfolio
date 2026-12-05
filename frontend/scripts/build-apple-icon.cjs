// Exact approved mark derivative: resize/contain only; no logo geometry or color edits.
const sharp=require('sharp');const path=require('path');
const root=path.resolve(__dirname,'..');
(async()=>{const mark=await sharp(path.join(root,'public/brand/yy-email-mark.png')).resize(140,140,{fit:'inside'}).toBuffer();await sharp({create:{width:180,height:180,channels:3,background:'#00100d'}}).composite([{input:mark,gravity:'centre'}]).png().toFile(path.join(root,'public/apple-touch-icon.png'));console.log('Created 180x180 Apple icon from the approved YY mark.');})();
