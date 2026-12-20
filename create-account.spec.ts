import { expect, test } from '@playwright/test';
import { loadEnvironmentFile } from './config/environment';
import { AccountPage } from './pages/AccountPage';
import { LoginPage } from './pages/LoginPage';

// story: PO-5 - Create account
// seed: seed.spec.ts

loadEnvironmentFile();

test.describe('Creating Accounts', () => {
  test('Create Account with Required Name', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    if (!username || !password) {
      throw new Error('Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD before running this test.');
    }

    const accountName = `Playwright Account PO-5 ${Date.now()}`;
    const description = 'Created by the PO-5 account creation test';
    const employeeCount = '25';

    // 1. Log in using the authorized credentials supplied by the environment.
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(username, password);
    await expect(loginPage.welcomeHeading).toBeVisible();

    // 2. Navigate to Accounts and open the Create Account form.
    const accountPage = new AccountPage(page);
    await accountPage.openCreateAccountForm();
    await expect(accountPage.accountForm).toBeVisible();
    await expect(accountPage.accountName).toBeVisible();

    // 3. Enter the account details and submit the form.
    await accountPage.createAccount(accountName, description, employeeCount);

    // 4. Verify the Account Details page and submitted values.
    await expect(page).toHaveTitle('Account Details | opentaps CRM');
    const accountId = new URL(page.url()).searchParams.get('partyId');
    expect(accountId, 'The account details URL should include the generated account ID.').toMatch(/^\d+$/);

    await expect(page.getByRole('cell', { name: `${accountName} (${accountId})`, exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: description, exact: true })).toBeVisible();
    await expect(page.getByText(employeeCount, { exact: true })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`[?&]partyId=${accountId}(?:&|$)`));
  });
});
