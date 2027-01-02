import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login.data';

test.describe('Pulpit tests', () => {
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

  test('Correct payment test', async ({ page }) => {
    //This test have problems
    //Arrange
    const transferAmount = '150';
    const transferTitle = 'test';

    //Act
    await page.locator('#widget_1_transfer_receiver').selectOption('2');
    await page.locator('#widget_1_transfer_amount').fill(transferAmount);
    await page.locator('#widget_1_transfer_title').fill(transferTitle);
    await page.getByRole('button', { name: 'wykonaj' }).click();
    await page.getByTestId('close-button').click();

    //Assert
    await expect(page.locator('#show_messages')).toBeVisible();
    await expect(page.locator('#show_messages')).toHaveText(
      `Przelew wykonany! Chuck Demobankowy - ${transferAmount},00PLN - ${transferTitle}`,
    );
  });

  test('Successful mobile top-up', async ({ page }) => {
    //Arrange
    const topUpAmount = '50';
    const topUpReceiver = '500 xxx xxx';

    //Act
    await page.locator('#widget_1_topup_receiver').selectOption(topUpReceiver);
    await page.locator('#widget_1_topup_amount').fill(topUpAmount);
    await page
      .getByRole('checkbox', { name: 'zapoznałem się z regulaminem' })
      .check();
    await page.getByRole('button', { name: 'doładuj telefon' }).click();

    //Assert
    await expect(page.locator('#show_messages')).toBeVisible();
    await expect(page.locator('#show_messages')).toHaveText(
      `Doładowanie wykonane! ${topUpAmount},00PLN na numer ${topUpReceiver}`,
    );
  });

  test('Correct balance agter successful mobile top-up', async ({ page }) => {
    //Arrange
    const topUpAmount = '50';
    const topUpReceiver = '500 xxx xxx';
    const initialBalance = await page.locator('#money_value').innerText();
    const expectedBalance = Number(initialBalance) - Number(topUpAmount);

    //Act
    await page.locator('#widget_1_topup_receiver').selectOption(topUpReceiver);
    await page.locator('#widget_1_topup_amount').fill(topUpAmount);
    await page
      .getByRole('checkbox', { name: 'zapoznałem się z regulaminem' })
      .check();
    await page.getByRole('button', { name: 'doładuj telefon' }).click();

    //Assert
    await expect(page.locator('#money_value')).toBeVisible();
    await expect(page.locator('#money_value')).toHaveText(`${expectedBalance}`);
  });
});
