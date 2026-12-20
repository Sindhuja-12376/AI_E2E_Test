import { Locator, Page } from '@playwright/test';

export class AccountPage {
  readonly page: Page;
  readonly createAccountLink: Locator;
  readonly accountForm: Locator;
  readonly accountName: Locator;
  readonly description: Locator;
  readonly employeeCount: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createAccountLink = page.getByRole('link', { name: 'Create Account' });
    this.accountForm = page.locator('#createAccountForm');
    this.accountName = page.locator('#accountName');
    this.description = page.locator('#createAccountForm textarea[name="description"]');
    this.employeeCount = page.locator('#numberEmployees');
    this.submitButton = page.locator('#createAccountForm input[type="submit"]');
  }

  async openCreateAccountForm(): Promise<void> {
    await this.page.getByRole('link', { name: 'CRM/SFA' }).click();
    await this.page.getByRole('link', { name: 'Accounts' }).click();
    await this.createAccountLink.click();
  }

  async createAccount(accountName: string, description: string, employeeCount: string): Promise<void> {
    await this.accountName.fill(accountName);
    await this.description.fill(description);
    await this.employeeCount.fill(employeeCount);
    await this.submitButton.click();
  }
}
