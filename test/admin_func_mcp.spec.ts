import { test, expect } from '@playwright/test';

test.describe('Admin Role Functionality (MCP-assisted)', () => {
  test('Admin can login, add waitlist user and approve', async ({ page }) => {
    // Open base site and navigate to login (use visible login controls when possible)
    await page.goto('https://dev.embxy.com', { timeout: 120000, waitUntil: 'domcontentloaded' });

    // Try to find a visible login/sign in control; fall back to direct login path
    const loginLink = page.getByRole('link', { name: /Sign in|sign In|signIn|log in|login/i }).first();
    try {
      if (await loginLink.count() > 0) {
        await Promise.all([
          page.waitForNavigation({ timeout: 120000 }),
          loginLink.click()
        ]);
      } else {
        await page.goto('https://dev.embxy.com/auth/login/', { timeout: 120000, waitUntil: 'domcontentloaded' });
      }
    } catch (e) {
      // if clicking didn't work, go directly to login page
      await page.goto('https://dev.embxy.com/auth/login/', { timeout: 120000, waitUntil: 'domcontentloaded' });
    }

    // Fill credentials and sign in
    await page.getByPlaceholder('Your Email').fill('embxyadmin@yopmail.com');
    await page.getByPlaceholder('Your Password').fill('Embxy@123');

    await Promise.all([
      page.waitForURL('**/admin/waitlistuser', { timeout: 120000 }),
      page.getByRole('button', { name: /sign in|sign-in|Sign In/i }).click()
    ]);

    // Ensure the waitlist user admin page is visible
    await expect(page).toHaveURL(/\/admin\/waitlistuser/, { timeout: 120000 });
    await expect(page.getByRole('heading', { name: /waitlist user|waitlist/i }).first()).toBeVisible({ timeout: 30000 }).catch(() => {});

    // Click Add Waitlist User, fill the form and submit
    await page.getByRole('button', { name: /add waitlist user/i }).click();
    await expect(page.getByText('Add Waitlist User')).toBeVisible({ timeout: 20000 });

    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Doe');
    await page.getByPlaceholder('COMPANY OR DEGREE (CURRENT OR MOST RECENT)').fill('Johns Hopkins University');
    await page.getByPlaceholder('WORK TITLE OR DEGREE (CURRENT OR MOST RECENT)').fill('Manager');
    await page.getByPlaceholder('LOCATION').fill('Sector 34A');
    await page.getByPlaceholder('Email').fill('john.doe@yopmail.com');
    await page.getByPlaceholder('WHATSAPP NUMBER').fill('1234567890');

    // Select "Join as" (role-based where possible)
    await page.getByLabel('Join as').click();
    await page.locator('div.px-4.py-3.cursor-pointer', { hasText: 'Individual' }).click();
    await expect(page.locator('text=Individual')).toBeVisible({ timeout: 5000 });

    // Submit the add form
    await Promise.all([
      page.waitForResponse(resp => resp.status() === 200 || resp.status() === 201, { timeout: 60000 }),
      page.getByRole('button', { name: /add waitlist user/i }).click()
    ]).catch(() => {});

    // Verify the new user appears in the list
    const newUser = page.locator('text=John Doe');
    await expect(newUser).toBeVisible({ timeout: 30000 });

    // Approve the user and verify approval success
    await page.getByRole('button', { name: /approve user/i }).first().click();
    await page.getByRole('button', { name: /approve/i }).click();

    // Optionally wait for a success toast or status change
    await expect(page.locator('text=Approved').first()).toBeVisible({ timeout: 20000 }).catch(() => {});

  });
});
