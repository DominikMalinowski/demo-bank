import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';

test.describe('Payment tests', () => {
  test.beforeEach(async ({ page }) => {
    //Arrange
    const url = 'https://demo-bank.vercel.app/';
    await page.goto(url);

    const userId = loginData.userId;
    const userPassword = loginData.userPassword;

    //Act
    await page.goto(url);
    await page.getByTestId('login-input').fill(userId);
    await page.getByTestId('password-input').fill(userPassword);
    await page.getByTestId('login-button').click();
  });

  test('Simple payment', async ({ page }) => {
    //Arrange
    const formAmount = '100';
    const transferReceiver = 'placeholder';
    const receiverAccount = '12 3456 7891 2345 6789 1234 5678';
    const paymentTitle = 'przelew środkówaaa';

    //Act
    await page.getByRole('link', { name: 'płatności' }).click();
    await page.getByTestId('transfer_receiver').fill(transferReceiver);
    await page.getByTestId('form_amount').fill(formAmount);
    await page.getByTestId('form_account_to').fill(receiverAccount);
    await page.getByTestId('form_title').fill(paymentTitle);
    await page.getByRole('button', { name: 'wykonaj przelew' }).click();
    await page.getByTestId('close-button').click();

    //Assert
    await expect(page.locator('#show_messages')).toBeVisible();
    await expect(page.locator('#show_messages')).toHaveText(
      `Przelew wykonany! ${formAmount},00PLN dla ${transferReceiver}`,
    );
  });
});
