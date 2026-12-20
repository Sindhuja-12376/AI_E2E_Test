// spec: Playwright_Testing_Skill_Main_and_Reusable_Prompts.md
// seed: seed.spec.ts

import { expect, test } from '@playwright/test';
import { loadEnvironmentFile } from './config/environment';
import { LoginPage } from './pages/LoginPage';

loadEnvironmentFile();

test.describe('Login', () => {
  test('logs in with authorized environment credentials', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    if (!username || !password) {
      throw new Error('Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD before running this test.');
    }

    const loginPage = new LoginPage(page);

    // 1. Navigate to the Leaftaps application.
    await loginPage.open();

    // 2. Enter the authorized username and password and submit the login form.
    await loginPage.login(username, password);

    // 3. Verify the user reaches the authenticated dashboard.
    await expect(loginPage.welcomeHeading).toBeVisible();
    await expect(loginPage.welcomeHeading).toContainText('Welcome');
  });
});
