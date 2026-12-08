import { test as setup, expect } from '@playwright/test';

const authfile = 'playwright/auth/auth.json';

setup('auth setup', async ({ page }) => {

    await page.goto('/member/login/');

    await expect(page.locator('#ulogin')).toBeVisible();

    await page.locator('#ulogin').fill(process.env.LOGINUSERNAME);
    await page.locator('#upass').fill(process.env.LOGINPASSWORD);

    await page.locator('#sub_logbtn').click();

    await expect(page).toHaveURL(/member\/myhome/, {
        timeout: 15000
    });

    await page.context().storageState({ path: authfile });

});