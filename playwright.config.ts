import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  forbidOnly: !!process.env.CI,
  // F5 CI fix: GitHub's job stopped at its 20-minute limit with one worker (run 47836193635). Two workers in CI
  // shorten the end-to-end step; locally it stays at one, so a single run still reads in order.
  workers: process.env.CI ? 2 : 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  // F15: the test build turns the enquiry popup on (NEXT_PUBLIC_POPUP_ENABLED). Every test starts with the popup
  // marked as already shown, so it never interrupts the other tests; tests/e2e/popup.spec.ts clears that mark.
  use: { baseURL: 'http://localhost:3100', storageState: 'tests/helpers/popup-shown-storage.json' },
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
    // Set through Playwright's env option, not a POSIX inline assignment: Playwright runs the
    // command with the OS shell, and cmd.exe on Windows does not accept VAR=value commands.
    env: { NEXT_PUBLIC_POPUP_ENABLED: 'true' },
    url: 'http://localhost:3100',
    reuseExistingServer: false,
    timeout: 240_000,
  },
})
