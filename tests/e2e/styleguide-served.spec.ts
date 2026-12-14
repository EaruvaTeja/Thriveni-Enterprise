import { expect, test } from '@playwright/test'

// F21 (E-A16). controls.spec.ts is protected, and it skips its styleguide check on any 404. This test makes sure
// the test build really serves /styleguide, so that skip cannot hide a page that has gone missing.
test('the test build serves the styleguide page the other tests use', async ({ request }) => {
  const response = await request.get('/styleguide')
  expect(response.status()).toBe(200)
})
