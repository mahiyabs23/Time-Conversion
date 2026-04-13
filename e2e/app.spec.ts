import { expect, test } from '@playwright/test'

test('renders the timezone conversion page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Time Zone Conversion' })).toBeVisible()
})
