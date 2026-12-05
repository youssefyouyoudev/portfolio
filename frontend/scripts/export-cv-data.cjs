const fs=require('fs'),path=require('path'),vm=require('vm'),ts=require('typescript');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'lib/data.ts'),'utf8');
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
const cvExports={};vm.runInNewContext(code,{exports:cvExports,require:id=>id.startsWith('@/')?require(path.join(root,id.slice(2))):require(id)});
fs.writeFileSync(process.argv[2],JSON.stringify({profile:cvExports.profile,skills:cvExports.skills,experiences:cvExports.experiences},null,2));
