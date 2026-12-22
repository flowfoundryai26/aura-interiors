import { defineConfig } from "@playwright/test";
const baseURL = process.env.TEST_ORIGIN || "http://localhost:4311";
export default defineConfig({
  testDir: "tests",
  timeout: 60000,
  expect: { timeout: 6000 },
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    reducedMotion: "reduce",
    trace: "off",
  },
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: true,
  },
  projects: [
    ["phone", 390, 844],
    ["tablet", 768, 1024],
    ["desktop", 1440, 900],
  ].map(([name, width, height]) => ({
    name: String(name),
    use: {
      viewport: { width: Number(width), height: Number(height) },
      hasTouch: name !== "desktop",
      isMobile: name !== "desktop",
    },
  })),
});
