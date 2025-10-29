import { test, expect } from '@playwright/test';

test.describe('Playwright Sample Test', () => {
    test('should open example.com and check title', async ({ page }) => {
        await page.goto('https://example.com');
        await expect(page).toHaveTitle(/Example Domain/);
    });

    test('should have a visible heading', async ({ page }) => {
        await page.goto('https://example.com');
        const heading = page.locator('h1');
        await expect(heading).toBeVisible();
        await expect(heading).toHaveText('Example Domain');
    });
});
