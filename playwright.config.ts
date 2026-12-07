import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  forbidOnly: !!process.env.CI,
  // F5 CI fix: GitHub's job stopped at its 20-minute limit with one worker (run 47836193635). Two workers in CI
  // shorten the end-to-end step; locally it stays at one, so a single run still reads in order.
  workers: process.env.CI ? 2 : 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:3100' },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Same text anti-aliasing for every page in the test browser (grayscale), so the
        // design file and the built site compare the same way on every OS. Test setup only.
        launchOptions: {
          args: ['--disable-lcd-text', '--force-color-profile=srgb', '--font-render-hinting=none'],
        },
      },
    },
  ],
  webServer: {
    command: 'npm run build && npx next start -p 3100',
    url: 'http://localhost:3100',
    reuseExistingServer: false,
    timeout: 240_000,
  },
})
