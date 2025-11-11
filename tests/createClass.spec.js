import { test, expect } from '@playwright/test';
import { time } from 'console';
import { setTimeout } from 'timers';

test('login page should allow user to sign in', async ({ page }) => {
  await page.goto('https://staging.engagemo.ai/login');

  // Fill in email
  await page.getByRole('textbox', { name: 'Email' }).fill('testing@yopmail.com');
  // Fill in password
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@12345');
  // Click 'Keep me logged in' checkbox
  await page.getByRole('checkbox', { name: 'Keep me logged in' }).check();
  // Click 'Sign in' button
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Wait for navigation to home page
  await page.waitForURL('https://staging.engagemo.ai/home');
  // Assert that user is redirected to home page
  await expect(page).toHaveURL('https://staging.engagemo.ai/home');
  await timeout(5000);
  await page.locator ('xpath=/html/body/div[1]/div[2]/div/header/div/div/div[2]/div[4]/div').click();
  timeout(2000);
 // await page.getByText('Logout').click();



});