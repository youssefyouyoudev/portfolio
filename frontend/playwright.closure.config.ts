import {defineConfig} from "@playwright/test";
export default defineConfig({
  testDir: "./tests", testMatch: /closure-(browser|analytics)\.spec\.ts/,
  workers: 3, retries: 0, timeout: 60000,
  outputDir: "test-results-closure",
  projects: (["chromium","firefox","webkit"] as const).map(browserName=>({name:browserName,use:{browserName}})),
  use: {baseURL:process.env.PLAYWRIGHT_BASE_URL??"http://127.0.0.1:3155", reducedMotion:"reduce", serviceWorkers:"block"},
});
