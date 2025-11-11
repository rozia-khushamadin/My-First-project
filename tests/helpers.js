 // helpers.js
export async function login(page, email, password) {
  await page.goto('https://staging.engagemo.ai/login');
 await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('testing@yopmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Test@12345');
    await page.getByRole('checkbox', { name: 'Keep me logged in' }).click();
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForURL('https://staging.engagemo.ai/home');
  // wait until dashboard appears
  await page.waitForSelector('text=Dashboard');
}

