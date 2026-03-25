import { test, expect } from '@playwright/test';

test('Admin Role Functionality', async ({ page }) => {
    await page.goto('https://dev.embxy.com/', { timeout: 120000, waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');

    await page.getByRole('link', { name: 'JOIN INVITE LIST', exact: true }).click();

    await expect(page).toHaveURL('https://dev.embxy.com/join-waitlist');
    await expect(page.getByAltText('BE INVITED')).toBeVisible();

    await page.getByLabel('First Name').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Email').fill('john.doe@yopmail.com');
    await page.getByPlaceholder('WHATSAPP NUMBER').fill('1234567890');

    await page.getByRole('button', { name: 'NEXT' }).click();

    await page.getByPlaceholder('LOCATION').fill('Sector 34A');
    await page.getByPlaceholder('WORK TITLE OR DEGREE (CURRENT OR MOST RECENT)').fill('Manager');
    await page.getByPlaceholder('COMPANY OR DEGREE (CURRENT OR MOST RECENT)').fill('Johns Hopkins University');
    
    await page.getByRole('button', { name: 'Select...' }).click();
    await page.locator('div.px-4.py-3.cursor-pointer', { hasText: 'Individual' }).click();
    await expect(page.locator('text=Individual')).toBeVisible({ timeout: 5000 });

    await page.getByRole('textbox', { name: 'Enter few words here' }).fill('I am interested in joining the waitlist to stay updated on the latest news and opportunities related to EMBXY. I believe that being part of this community will provide valuable insights and connections in the industry. I am eager to learn more about the platform and contribute to its growth.');
    
    
    await page.locator('.w-\\[24px\\]').click();
    
    await page.getByRole('button', { name: 'Next' }).click();   

   




    // await expect(page).toHaveURL('https://dev.embxy.com/dashboard');




});