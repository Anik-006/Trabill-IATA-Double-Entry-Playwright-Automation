import {test,expect, chromium} from '@playwright/test';

export default async()=>{
   const browser = await chromium.launch();
   const context = await browser.newContext();
   const page = await context.newPage();

  await page.goto('https://iata-double-entry.trabill.biz/login');
  await page.getByRole('textbox', { name: 'Enter your username' }).click();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('dev');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('dev360');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await expect(page).toHaveURL('https://iata-double-entry.trabill.biz/');
  
   await context.storageState({ path: 'auth.json'});



   await browser.close();
}
