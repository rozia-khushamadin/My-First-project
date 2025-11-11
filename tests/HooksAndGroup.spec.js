import { test, expect, chromium } from '@playwright/test'


test.beforeEach('login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test.afterAll(async ()=> {
 await browser.close();

});
test('homepage', async ({ page }) => {

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="continue-shopping"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

});
test('logout', async ({page }) => {
//     const element = page.locator('//button[text()="Login"]');
// await element.click();

    await page.getBypath ('/html/body/div[1]/div[2]/div/header/div/div/div[2]/div[4]/div').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
});


