import { test, expect } from '@playwright/test';

test('Login success test', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.fill('input[placeholder="Username"]', 'admin');
  await page.fill('input[placeholder="Password"]', 'admin123');

  await page.click('button');

  await expect(page.locator('p')).toHaveText('Login Successful');
});