import { test, expect } from '@playwright/test';

test.describe('Login tests', () => {
  const url = 'https://demo-bank.vercel.app/';

  test('Correct credentials login', async ({ page }) => {
    //Arrange
    const userId = 'test0001';
    const userPassword = 'placehol';
    const expectedUserName = 'Jan Demobankowy';

    //Act
    await page.goto(url);
    await page.getByTestId('login-input').fill(userId);
    await page.getByTestId('password-input').fill(userPassword);
    await page.getByTestId('login-button').click();

    //Assert
    await expect(page.getByTestId('user-name')).toHaveText(expectedUserName);
  });

  test('Incorrect username login', async ({ page }) => {
    //Arrange
    const userId = 'test02';
    const expectedError = 'identyfikator ma min. 8 znaków';

    //Act
    await page.goto(url);
    await page.getByTestId('login-input').fill(userId);
    await page.getByTestId('login-input').blur();

    //Assert
    await expect(page.getByTestId('error-login-id')).toHaveText(expectedError);
  });

  test('Incorrect password login', async ({ page }) => {
    //Arrange
    const userId = 'test0003';
    const userPassword = '123';
    const expectedError = 'hasło ma min. 8 znaków';

    //Act
    await page.goto(url);
    await page.getByTestId('login-input').fill(userId);
    await page.getByTestId('password-input').fill(userPassword);
    await page.getByTestId('password-input').blur();

    //Assert
    await expect(page.getByTestId('error-login-password')).toHaveText(
      expectedError,
    );
  });
});
