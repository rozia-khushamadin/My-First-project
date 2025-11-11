import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/login.js';


test('login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.login('tomsmith', 'SuperSecretPassword!');
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();
});

     // await page.goto('https://the-internet.herokuapp.com/login');
     // await page.pause();
     // await page.getByLabel('Username').click();
     // await page.getByLabel('Username').fill('tomsmith');
     // await page.getByLabel('Password').click();
     // await page.getByLabel('Password').fill('SuperSecretPassword!');
     // await page.getByRole('button', { name: 'Login' }).click();
     // await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
     // await expect(page.getByText('You logged into a secure area!')).toBeVisible();