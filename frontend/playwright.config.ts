import { defineConfig } from "@playwright/test";
export default defineConfig({testDir:"./tests",timeout:60000,fullyParallel:false,workers:1,use:{baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3100",browserName:"chromium",headless:true},reporter:[["list"],["json",{outputFile:"../docs/rebrand/browser-results.json"}]],outputDir:"test-results"});
