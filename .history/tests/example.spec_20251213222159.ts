import { test, expect } from '@playwright/test';

test('should login successfully and save state', async ({ page, context }) => {
    await page.goto('google.com');
    
});