import {test, expect} from '@playwright/test';

test('New demo test', async ({page, context}) => {  
    await page.goto('https://www.saucedemo.com/');
    await page.pause();
// using any object property
    await page.click('id=user-name');
    await page.locator('id=user-name').fill('standard_user');
    //await page.locator(['id=user-name']).fill('secret_sauce');
    // using css selector
    //login button
    await page.locator('#login-button').click();
    //using xpath
    await page.locator('xpath= //input[@name= "password"]').fill('secret_sauce');
    await page.locator('//input[@name= "password"]').fill('secret_sauce34');
    //uding text
    await page.locator('text=Login').click();
    await page.locator(':has-text=("Login")').click();



    




})