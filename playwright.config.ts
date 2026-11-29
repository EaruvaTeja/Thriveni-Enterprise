import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  forbidOnly: !!process.env.CI,
  workers: 1,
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
