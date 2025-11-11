import { test, expect, chromium } from '@playwright/test';

test('slowmotion test', async () => {
  const browser = await chromium.launch({
    slowMo: 500,
    headless: false
  });

  const context = await browser.newContext({
    recordVideo: { dir: 'videos/', size: { width: 800, height: 600 } }
  });

  const page = await context.newPage();
  await page.goto('https://staging.engagemo.ai/signup');

  await page.getByRole('textbox', { name: 'Your Name' }).fill('rozia');
  await page.locator('div').filter({ hasText: /^Select your roleTeacherStudent$/ }).getByRole('combobox').selectOption('teacher:Teacher');
  await page.getByLabel('Country').selectOption('Albania');
  await page.getByRole('textbox', { name: 'School Name' }).fill('abc school');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@yopmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@1234')
  await page.getByRole('button', { name: 'Sign up' }).click();
    await context.close();
});
  