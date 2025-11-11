import {test, expect} from '@playwright/test';

test('New demo test', async ({page, context}) => {
    await page.goto('https://engagemo.ai/signup');
    await page.pause();

  await page.getByRole('textbox', { name: 'Your Name' }).fill('rozia');
  await page.locator('div').filter({ hasText: /^Select your roleTeacherStudent$/ }).getByRole('combobox').selectOption('teacher:Teacher');
  await page.getByLabel('Country').selectOption('Albania');
  await page.getByRole('textbox', { name: 'School Name' }).fill('abc school');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@yopmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@1234')
  await page.getByRole('button', { name: 'Sign up' }).click();
});
test.only('New demo test 2', async ({page, context}) => {
    await page.goto('https://engagemo.ai/login');
    await page.pause();

  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('student@yopmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@12345');
  await page.getByRole('checkbox', { name: 'Keep me logged in' }).click();
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.locator('div').filter({ hasText: /^student$/ }).nth(1).click();
  await page.locator('div').filter({ hasText: /^Logout$/ }).click();
});
