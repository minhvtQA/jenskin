import { test, expect } from '@playwright/test';

test('should login successfully and save state', async ({ page, context }) => {
    await page.goto('http://localhost/opencart/upload/index.php?route=account/login');
    await page.fill('input#username', 'daica7xoai@gmail.com');
    await page.fill('input#password', '123123');
    await page.click("input[value='Login']");
    //await expect(page).toHaveURL('http://localhost/opencart/upload/'); // Kiểm tra đã login thành công

    // Lưu lại trạng thái đăng nhập
    await context.storageState({ path: 'auth.json' });
});