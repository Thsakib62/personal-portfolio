import { existsSync } from 'node:fs'
import { defineConfig, devices } from '@playwright/test'

// This opt-in configuration exercises the live smoke scenarios against a
// locally served dist build. Cloudflare-only header and 404 checks remain in
// test:preview and are excluded by the separate test:release-local command.
const baseURL = 'http://127.0.0.1:4173/'
process.env.PREVIEW_BASE_URL = baseURL
process.env.RELEASE_LOCAL_SMOKE = '1'

const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
  (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)

export default defineConfig({
  testDir: './preview-tests',
  testMatch: '**/smoke.spec.ts',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  outputDir: 'test-results/release-local',
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 30_000,
  },
  use: {
    baseURL,
    launchOptions: { executablePath },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop-1440',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 1000 },
      },
    },
  ],
})
